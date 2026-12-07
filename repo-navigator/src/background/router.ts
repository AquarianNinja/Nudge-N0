import { serializeError, type SerializedError } from "../shared/errors.js";
import type { WorkerStatus } from "../shared/models.js";
import { validateRequest } from "../shared/messages.js";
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
  now?: () => number;
}

export type ResponseEnvelope = { ok: true; value: unknown } | { ok: false; error: SerializedError };

export interface MessageSenderLike {
  id?: string;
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
