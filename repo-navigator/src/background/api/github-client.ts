import { serializeError, type SerializedError } from "../../shared/errors.js";
import type { Result } from "../../shared/result.js";
import { err, ok } from "../../shared/result.js";
import { resolveTestApiBase } from "./api-base.js";
import { ConcurrencyLimiter } from "./concurrency-limiter.js";
import { RateLimitController } from "./rate-limit-controller.js";
import { RequestCoalescer } from "./request-coalescer.js";

export const GITHUB_API_ORIGIN = "https://api.github.com";
const API_VERSION = "2022-11-28";
const MAX_SERVER_RETRIES = 2;
const SERVER_RETRY_BASE_MS = 100;

export interface ApiSuccess {
  status: number;
  etag: string | null;
  data: unknown;
}

export interface GitHubToken {
  host: string;
  token: string;
}

export interface GitHubClientDeps {
  fetchImpl?: typeof fetch;
  getToken?: () => Promise<GitHubToken | null>;
  rateLimit?: RateLimitController;
  coalescer?: RequestCoalescer;
  limiter?: ConcurrencyLimiter;
  now?: () => number;
  sleep?: (ms: number) => Promise<void>;
  jitter?: (ms: number) => number;
}

export interface RequestDescriptor {
  host: string;
  path: string;
  coalesceKey?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function rateExtra(
  status: number | null,
  resetAtEpochSeconds: number | null,
  retryAfterSeconds: number | null,
): { httpStatus?: number; resetAt?: string; retryAfterSeconds?: number } {
  return {
    ...(status !== null ? { httpStatus: status } : {}),
    ...(resetAtEpochSeconds !== null
      ? { resetAt: new Date(resetAtEpochSeconds * 1000).toISOString() }
      : {}),
    ...(retryAfterSeconds !== null ? { retryAfterSeconds } : {}),
  };
}

export class GitHubClient {
  private readonly fetchImpl: typeof fetch;
  private readonly getToken: () => Promise<GitHubToken | null>;
  private readonly rateLimit: RateLimitController;
  private readonly coalescer: RequestCoalescer;
  private readonly limiter: ConcurrencyLimiter;
  private readonly now: () => number;
  private readonly sleep: (ms: number) => Promise<void>;
  private readonly jitter: (ms: number) => number;

  constructor(deps: GitHubClientDeps = {}) {
    this.fetchImpl = deps.fetchImpl ?? fetch.bind(globalThis);
    this.getToken = deps.getToken ?? (async () => null);
    this.rateLimit = deps.rateLimit ?? new RateLimitController();
    this.coalescer = deps.coalescer ?? new RequestCoalescer();
    this.limiter = deps.limiter ?? new ConcurrencyLimiter(4);
    this.now = deps.now ?? Date.now;
    this.sleep = deps.sleep ?? ((ms) => new Promise((resolve) => setTimeout(resolve, ms)));
    this.jitter = deps.jitter ?? ((ms) => ms);
  }

  private baseOrigin(host: string): string {
    const testBase = resolveTestApiBase();
    if (testBase && host === "github.com") return testBase;
    if (host === "github.com") return GITHUB_API_ORIGIN;
    return `https://${host}/api/v3`;
  }

  private async execute(
    desc: RequestDescriptor,
    tokenOverride?: GitHubToken,
  ): Promise<Result<ApiSuccess, SerializedError>> {
    const now = this.now();
    const pausedForMs = this.rateLimit.pausedForMs(desc.host, now);
    if (pausedForMs > 0) {
      const snapshot = this.rateLimit.snapshot(desc.host, now);
      return err(
        serializeError(
          "rate_limited",
          "rate limit active for this host",
          rateExtra(null, snapshot.resetAtEpochSeconds, Math.ceil(pausedForMs / 1000)),
        ),
      );
    }

    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": API_VERSION,
    };
    const token = tokenOverride ?? (await this.getToken());
    if (token && token.host === desc.host) {
      headers.Authorization = `Bearer ${token.token}`;
    }

    const url = `${this.baseOrigin(desc.host)}${desc.path}`;
    let lastError: SerializedError | null = null;
    for (let attempt = 0; attempt <= MAX_SERVER_RETRIES; attempt++) {
      let response: Response;
      try {
        response = await this.limiter.run(() => this.fetchImpl(url, { headers, method: "GET" }));
      } catch (cause) {
        return err(
          serializeError("network", cause instanceof Error ? cause.message : "network error"),
        );
      }

      this.rateLimit.updateFromResponse(desc.host, response.status, response.headers, this.now());

      if (this.isRateLimited(response.status, response.headers)) {
        const snapshot = this.rateLimit.snapshot(desc.host, this.now());
        return err(
          serializeError(
            "rate_limited",
            "rate limited by host",
            rateExtra(
              response.status,
              snapshot.resetAtEpochSeconds,
              snapshot.pausedForMs > 0 ? Math.ceil(snapshot.pausedForMs / 1000) : null,
            ),
          ),
        );
      }

      if (response.status >= 200 && response.status < 300) {
        let data: unknown;
        try {
          const text = await response.text();
          data = text.length === 0 ? null : (JSON.parse(text) as unknown);
        } catch {
          return err(
            serializeError("malformed_response", "response body was not valid JSON", {
              httpStatus: response.status,
            }),
          );
        }
        if (response.status !== 304 && !isRecord(data) && !Array.isArray(data)) {
          return err(
            serializeError("malformed_response", "unexpected response shape", {
              httpStatus: response.status,
            }),
          );
        }
        return ok({ status: response.status, etag: response.headers.get("etag"), data });
      }
      if (response.status === 304) {
        return ok({ status: 304, etag: response.headers.get("etag"), data: null });
      }

      lastError = this.mapStatusError(response.status);
      if (!(response.status >= 500 && response.status <= 503)) return err(lastError);
      if (attempt < MAX_SERVER_RETRIES) {
        await this.sleep(this.jitter(SERVER_RETRY_BASE_MS * 2 ** attempt));
      }
    }
    return err(lastError ?? serializeError("server", "request failed"));
  }

  private isRateLimited(status: number, headers: Headers): boolean {
    if (status === 429) return true;
    if (status === 403) {
      if (headers.get("retry-after") !== null) return true;
      return headers.get("x-ratelimit-remaining") === "0";
    }
    return false;
  }

  private mapStatusError(status: number): SerializedError {
    switch (status) {
      case 401:
        return serializeError("auth_required", "authentication required or token invalid", {
          httpStatus: status,
        });
      case 403:
        return serializeError("forbidden", "access denied for the current credentials", {
          httpStatus: status,
        });
      case 404:
        return serializeError(
          "not_found_or_no_access",
          "not found, or the repository may require authentication or additional token access",
          { httpStatus: status },
        );
      case 409:
        return serializeError("conflict", "conflict (for example an empty repository)", {
          httpStatus: status,
        });
      case 422:
        return serializeError("validation", "request rejected as invalid", { httpStatus: status });
      default:
        return serializeError("server", `server error (${status})`, { httpStatus: status });
    }
  }

  async getJson(desc: RequestDescriptor): Promise<Result<ApiSuccess, SerializedError>> {
    return this.coalescer.run(desc.coalesceKey ?? `GET ${desc.host} ${desc.path}`, () =>
      this.execute(desc),
    );
  }

  /**
   * Token validation (docs/api.md): one `GET /rate_limit` with the candidate
   * token. Bypasses the coalescer so responses for different candidate tokens
   * are never shared, and ignores the stored token entirely. A 200 proves the
   * token authenticates; 401 maps to a non-valid result for the caller.
   */
  async validateToken(host: string, token: string): Promise<Result<ApiSuccess, SerializedError>> {
    return this.execute({ host, path: "/rate_limit" }, { host, token });
  }
}
