import type { PullRequestFile, ResolvedRef, TreeResponse, WorkerStatus } from "./models.js";

/** Cache footprint reported to the options page; no stored payload content. */
export interface CacheUsageSummary {
  bytes: number;
  treeEntries: number;
}
import type { Result } from "./result.js";
import { isSerializedError, type SerializedError } from "./errors.js";

/**
 * Typed request/response union (spec/01). Runtime-validated on both sides;
 * the worker accepts only its own extension's contexts (checked via sender).
 */
export type Request =
  | ResolveRefRequest
  | GetRepositoryTreeRequest
  | GetDirectoryTreeRequest
  | GetPullRequestFilesRequest
  | GetStatusRequest
  | ClearCacheRequest
  | GetCacheUsageRequest
  | ValidateTokenRequest
  | SaveTokenRequest
  | DeleteTokenRequest;

export interface ResolveRefRequest {
  type: "RESOLVE_REF";
  host: string;
  owner: string;
  repo: string;
  /** Raw ref text from the route; null means "no ref in the URL". */
  refText: string | null;
}

export interface GetRepositoryTreeRequest {
  type: "GET_REPOSITORY_TREE";
  host: string;
  owner: string;
  repo: string;
  refText: string | null;
}

export interface GetDirectoryTreeRequest {
  type: "GET_DIRECTORY_TREE";
  host: string;
  owner: string;
  repo: string;
  ref: ResolvedRef;
  treeSha: string;
}

export interface GetPullRequestFilesRequest {
  type: "GET_PULL_REQUEST_FILES";
  host: string;
  owner: string;
  repo: string;
  pullNumber: number;
}

export interface GetStatusRequest {
  type: "GET_STATUS";
}

export interface ClearCacheRequest {
  type: "CLEAR_CACHE";
}

export interface GetCacheUsageRequest {
  type: "GET_CACHE_USAGE";
}

export interface ValidateTokenRequest {
  type: "VALIDATE_TOKEN";
  host: string;
  token: string;
}

export interface SaveTokenRequest {
  type: "SAVE_TOKEN";
  token: string;
}

export interface DeleteTokenRequest {
  type: "DELETE_TOKEN";
}

/** Payloads use domain types; failures use the serialized error taxonomy. */
export type ResponseOf<T extends Request> = T extends ResolveRefRequest
  ? Result<ResolvedRef | null, SerializedError>
  : T extends GetRepositoryTreeRequest
    ? Result<TreeResponse, SerializedError>
    : T extends GetDirectoryTreeRequest
      ? Result<TreeResponse, SerializedError>
      : T extends GetPullRequestFilesRequest
        ? Result<{ files: PullRequestFile[]; truncated: boolean }, SerializedError>
        : T extends GetStatusRequest
          ? Result<WorkerStatus, SerializedError>
          : T extends ClearCacheRequest
            ? Result<true, SerializedError>
            : T extends GetCacheUsageRequest
              ? Result<CacheUsageSummary, SerializedError>
              : T extends ValidateTokenRequest
                ? Result<{ valid: boolean }, SerializedError>
                : T extends SaveTokenRequest
                  ? Result<{ credentialSlotId: string }, SerializedError>
                  : T extends DeleteTokenRequest
                    ? Result<true, SerializedError>
                    : never;

export const REQUEST_TYPES = [
  "RESOLVE_REF",
  "GET_REPOSITORY_TREE",
  "GET_DIRECTORY_TREE",
  "GET_PULL_REQUEST_FILES",
  "GET_STATUS",
  "CLEAR_CACHE",
  "GET_CACHE_USAGE",
  "VALIDATE_TOKEN",
  "SAVE_TOKEN",
  "DELETE_TOKEN",
] as const;

export type RequestType = (typeof REQUEST_TYPES)[number];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.length > 0;
}

function isOptionalSha(value: unknown): value is string {
  return typeof value === "string" && /^[0-9a-f]{7,40}$/.test(value);
}

function isTokenCandidate(value: unknown): value is string {
  return typeof value === "string" && /^[A-Za-z0-9_.]{20,255}$/.test(value);
}

/** Validates an inbound message as one of the known requests; null if invalid. */
export function validateRequest(value: unknown): Request | null {
  if (!isRecord(value) || typeof value.type !== "string") return null;
  const type = value.type as RequestType;
  switch (type) {
    case "RESOLVE_REF":
    case "GET_REPOSITORY_TREE":
      if (
        !isNonEmptyString(value.host) ||
        !isNonEmptyString(value.owner) ||
        !isNonEmptyString(value.repo)
      ) {
        return null;
      }
      if (value.refText !== null && typeof value.refText !== "string") return null;
      return type === "RESOLVE_REF"
        ? {
            type: "RESOLVE_REF",
            host: value.host,
            owner: value.owner,
            repo: value.repo,
            refText: value.refText,
          }
        : {
            type: "GET_REPOSITORY_TREE",
            host: value.host,
            owner: value.owner,
            repo: value.repo,
            refText: value.refText,
          };
    case "GET_DIRECTORY_TREE": {
      if (
        !isNonEmptyString(value.host) ||
        !isNonEmptyString(value.owner) ||
        !isNonEmptyString(value.repo) ||
        !isNonEmptyString(value.treeSha) ||
        !isRecord(value.ref)
      ) {
        return null;
      }
      const ref = value.ref;
      if (
        !isNonEmptyString(ref.name) ||
        !isOptionalSha(ref.commitSha) ||
        !isOptionalSha(ref.treeSha) ||
        (ref.kind !== "branch" && ref.kind !== "tag" && ref.kind !== "sha")
      ) {
        return null;
      }
      return {
        type: "GET_DIRECTORY_TREE",
        host: value.host,
        owner: value.owner,
        repo: value.repo,
        treeSha: value.treeSha,
        ref: { kind: ref.kind, name: ref.name, commitSha: ref.commitSha, treeSha: ref.treeSha },
      };
    }
    case "GET_PULL_REQUEST_FILES":
      if (
        !isNonEmptyString(value.host) ||
        !isNonEmptyString(value.owner) ||
        !isNonEmptyString(value.repo) ||
        typeof value.pullNumber !== "number" ||
        !Number.isInteger(value.pullNumber) ||
        value.pullNumber <= 0
      ) {
        return null;
      }
      return {
        type: "GET_PULL_REQUEST_FILES",
        host: value.host,
        owner: value.owner,
        repo: value.repo,
        pullNumber: value.pullNumber,
      };
    case "GET_STATUS":
      return { type: "GET_STATUS" };
    case "CLEAR_CACHE":
      return { type: "CLEAR_CACHE" };
    case "GET_CACHE_USAGE":
      return { type: "GET_CACHE_USAGE" };
    case "VALIDATE_TOKEN":
      if (!isNonEmptyString(value.host) || !isTokenCandidate(value.token)) return null;
      return { type: "VALIDATE_TOKEN", host: value.host, token: value.token };
    case "SAVE_TOKEN":
      if (!isTokenCandidate(value.token)) return null;
      return { type: "SAVE_TOKEN", token: value.token };
    case "DELETE_TOKEN":
      return { type: "DELETE_TOKEN" };
    default:
      return null;
  }
}

/**
 * Send helper (content side): a timeout plus one retry when the worker
 * restarted mid-request. Always resolves to a Result; never throws.
 */
export async function sendRequest<T extends Request>(
  request: T,
  options?: { timeoutMs?: number },
): Promise<ResponseOf<T>> {
  const timeoutMs = options?.timeoutMs ?? 15_000;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await withTimeout(chrome.runtime.sendMessage(request), timeoutMs);
      if (isSerializedError((response as { error?: unknown } | null)?.error)) {
        return response as ResponseOf<T>;
      }
      return response as ResponseOf<T>;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      const workerRestarted =
        message.includes("message port closed") ||
        message.includes("Extension context invalidated") ||
        message.includes("receiving end does not exist");
      if (attempt === 0 && workerRestarted) {
        await new Promise((resolve) => setTimeout(resolve, 250));
        continue;
      }
      return {
        ok: false,
        error: { code: "network", message: `worker unavailable: ${message}` },
      } as ResponseOf<T>;
    }
  }
  return {
    ok: false,
    error: { code: "network", message: "worker unavailable" },
  } as ResponseOf<T>;
}

function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("message timeout")), timeoutMs);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}
