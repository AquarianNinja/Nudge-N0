import { serializeError, type SerializedError } from "../shared/errors.js";
import type { Result } from "../shared/result.js";
import type { WorkerStatus } from "../shared/models.js";
import { validateRequest, type CacheUsageSummary } from "../shared/messages.js";
import type { PullRequestFiles } from "./data/pr-files.js";
import type { RefResolver } from "./data/ref-resolver.js";
import type { TreeLoader } from "./data/tree-loader.js";
import type { RateLimitController, HostRateSnapshot } from "./api/rate-limit-controller.js";
import type { TreeCache } from "./cache/tree-cache.js";

export interface WorkerDeps {
  resolver: RefResolver;
  treeLoader: TreeLoader;
  prFiles: PullRequestFiles;
  cache: TreeCache;
  rateLimit: RateLimitController;
  hasToken: () => Promise<boolean>;
  validateToken: (
    host: string,
    token: string,
  ) => Promise<Result<{ valid: boolean }, SerializedError>>;
  saveToken: (token: string) => Promise<{ credentialSlotId: string }>;
  deleteToken: () => Promise<void>;
  now?: () => number;
}

export type ResponseEnvelope = { ok: true; value: unknown } | { ok: false; error: SerializedError };

export interface MessageSenderLike {
  id?: string;
  url?: string;
  origin?: string;
}

/**
 * Token operations are restricted to the extension's own pages (options):
 * content scripts run inside github.com frames, where `sender.url` is the
 * page URL, so they can never invoke token storage or validation.
 */
function isExtensionPageSender(sender: MessageSenderLike, extensionId: string): boolean {
  if (sender.origin === `chrome-extension://${extensionId}`) return true;
  return (
    typeof sender.url === "string" && sender.url.startsWith(`chrome-extension://${extensionId}/`)
  );
}

function statusFromSnapshot(snapshot: HostRateSnapshot): WorkerStatus["rateLimit"] {
  if (
    snapshot.limit === null &&
    snapshot.remaining === null &&
    snapshot.resetAtEpochSeconds === null
  ) {
    return null;
  }
  return {
    limit: snapshot.limit,
    remaining: snapshot.remaining,
    resetAtEpochSeconds: snapshot.resetAtEpochSeconds,
  };
}

/**
 * Validates shape and sender, dispatches to data services, and always
 * resolves to a Result envelope. Handlers are idempotent and re-read state
 * from storage, so a worker restart between messages is safe.
 */
export async function handleMessage(
  deps: WorkerDeps,
  request: unknown,
  sender: MessageSenderLike,
  extensionId: string,
): Promise<ResponseEnvelope> {
  if (sender.id !== extensionId) {
    return { ok: false, error: serializeError("validation", "message from another extension") };
  }
  const parsed = validateRequest(request);
  if (!parsed) {
    return { ok: false, error: serializeError("validation", "unknown or malformed request type") };
  }
  try {
    switch (parsed.type) {
      case "RESOLVE_REF": {
        const result = await deps.resolver.resolve(
          parsed.host,
          parsed.owner,
          parsed.repo,
          parsed.refText,
        );
        return result;
      }
      case "GET_REPOSITORY_TREE": {
        const result = await deps.treeLoader.getRepositoryTree(
          parsed.host,
          parsed.owner,
          parsed.repo,
          parsed.refText,
        );
        return result;
      }
      case "GET_DIRECTORY_TREE": {
        const result = await deps.treeLoader.getDirectoryTree(
          parsed.host,
          parsed.owner,
          parsed.repo,
          parsed.ref,
          parsed.treeSha,
        );
        return result;
      }
      case "GET_PULL_REQUEST_FILES": {
        const result = await deps.prFiles.get(
          parsed.host,
          parsed.owner,
          parsed.repo,
          parsed.pullNumber,
        );
        return result;
      }
      case "GET_STATUS": {
        const snapshot = deps.rateLimit.snapshot("github.com", deps.now?.() ?? Date.now());
        const status: WorkerStatus = {
          rateLimit: statusFromSnapshot(snapshot),
          tokenConfigured: await deps.hasToken(),
        };
        return { ok: true, value: status };
      }
      case "CLEAR_CACHE": {
        await deps.cache.clearAll();
        return { ok: true, value: true };
      }
      case "GET_CACHE_USAGE": {
        const usage = await deps.cache.usage();
        const summary: CacheUsageSummary = {
          bytes: usage.bytes,
          treeEntries: usage.treeEntries,
        };
        return { ok: true, value: summary };
      }
      case "VALIDATE_TOKEN":
      case "SAVE_TOKEN":
      case "DELETE_TOKEN": {
        if (!isExtensionPageSender(sender, extensionId)) {
          return {
            ok: false,
            error: serializeError("validation", "token operations are limited to extension pages"),
          };
        }
        if (parsed.type === "VALIDATE_TOKEN") {
          return await deps.validateToken(parsed.host, parsed.token);
        }
        if (parsed.type === "SAVE_TOKEN") {
          const stored = await deps.saveToken(parsed.token);
          return { ok: true, value: { credentialSlotId: stored.credentialSlotId } };
        }
        await deps.deleteToken();
        return { ok: true, value: true };
      }
      default: {
        return { ok: false, error: serializeError("validation", "unsupported request type") };
      }
    }
  } catch (cause) {
    return {
      ok: false,
      error: serializeError("server", cause instanceof Error ? cause.message : "worker error"),
    };
  }
}
