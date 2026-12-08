import { describe, expect, it, vi } from "vitest";

import { ConcurrencyLimiter } from "../../src/background/api/concurrency-limiter";
import { GITHUB_API_ORIGIN, GitHubClient } from "../../src/background/api/github-client";
import { RateLimitController } from "../../src/background/api/rate-limit-controller";
import { redactError, redactHeaders, redactText } from "../../src/background/api/redact";

function jsonResponse(
  status: number,
  body: unknown = {},
  headers: Record<string, string> = {},
): Response {
  return new Response(typeof body === "string" ? body : JSON.stringify(body), {
    status,
    headers,
  });
}

function headerResponse(status: number, headers: Record<string, string>): Response {
  return new Response("", { status, headers });
}

const BASE_HEADERS = {
  "x-ratelimit-limit": "5000",
  "x-ratelimit-remaining": "4999",
  "x-ratelimit-reset": "4102444800",
};

function makeClient(
  responses: Response[],
  deps: Partial<ConstructorParameters<typeof GitHubClient>[0]> = {},
): { client: GitHubClient; fetchMock: ReturnType<typeof vi.fn> } {
  const queue = [...responses];
  const fetchMock = vi.fn(() => {
    const next = queue.shift();
    if (!next) return Promise.reject(new Error("no queued response"));
    return Promise.resolve(next);
  });
  const client = new GitHubClient({
    fetchImpl: fetchMock as unknown as typeof fetch,
    sleep: () => Promise.resolve(),
    jitter: (ms) => ms,
    ...deps,
  });
  return { client, fetchMock };
}

const DESC = { host: "github.com", path: "/repos/octocat/hello-world" };

describe("github client response handling", () => {
  it("parses a 200 and records rate headers", async () => {
    const { client } = makeClient([jsonResponse(200, { default_branch: "main" }, BASE_HEADERS)]);
    const result = await client.getJson(DESC);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.status).toBe(200);
      expect(result.value.data).toEqual({ default_branch: "main" });
    }
  });

  it("maps 401 to auth_required", async () => {
    const { client } = makeClient([
      jsonResponse(401, { message: "Bad credentials" }, BASE_HEADERS),
    ]);
    const result = await client.getJson(DESC);
    expect(!result.ok && result.error.code).toBe("auth_required");
  });

  it("maps a plain 403 to forbidden", async () => {
    const { client } = makeClient([jsonResponse(403, { message: "no access" }, BASE_HEADERS)]);
    const result = await client.getJson(DESC);
    expect(!result.ok && result.error.code).toBe("forbidden");
  });

  it("maps 403 with an exhausted limit to rate_limited and pauses the host", async () => {
    const rateLimit = new RateLimitController();
    const { client, fetchMock } = makeClient(
      [
        headerResponse(403, {
          "x-ratelimit-limit": "60",
          "x-ratelimit-remaining": "0",
          "x-ratelimit-reset": "4102444800",
        }),
        jsonResponse(200, { ok: true }, BASE_HEADERS),
      ],
      { rateLimit },
    );
    const limited = await client.getJson(DESC);
    expect(!limited.ok && limited.error.code).toBe("rate_limited");
    expect(!limited.ok && limited.error.resetAt).toBe("2100-01-01T00:00:00.000Z");

    const paused = await client.getJson(DESC);
    expect(!paused.ok && paused.error.code).toBe("rate_limited");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("maps 404 to not_found_or_no_access with the calm message", async () => {
    const { client } = makeClient([jsonResponse(404, { message: "Not Found" }, BASE_HEADERS)]);
    const result = await client.getJson(DESC);
    expect(!result.ok && result.error.code).toBe("not_found_or_no_access");
    expect(!result.ok && result.error.message).toContain("may require authentication");
  });

  it("maps 409 to conflict", async () => {
    const { client } = makeClient([jsonResponse(409, { message: "empty" }, BASE_HEADERS)]);
    const result = await client.getJson(DESC);
    expect(!result.ok && result.error.code).toBe("conflict");
  });

  it("maps 422 to validation", async () => {
    const { client } = makeClient([jsonResponse(422, { message: "bad" }, BASE_HEADERS)]);
    const result = await client.getJson(DESC);
    expect(!result.ok && result.error.code).toBe("validation");
  });

  it("maps 429 with Retry-After to rate_limited with retryAfterSeconds", async () => {
    const { client } = makeClient([
      headerResponse(429, { "retry-after": "30", "x-ratelimit-remaining": "10" }),
    ]);
    const result = await client.getJson(DESC);
    expect(!result.ok && result.error.code).toBe("rate_limited");
    expect(!result.ok && result.error.retryAfterSeconds).toBe(30);
  });

  it("retries 500 then succeeds", async () => {
    const { client, fetchMock } = makeClient([
      headerResponse(500, {}),
      headerResponse(502, {}),
      jsonResponse(200, { ok: true }, BASE_HEADERS),
    ]);
    const result = await client.getJson(DESC);
    expect(result.ok).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it("gives up after bounded server retries", async () => {
    const { client, fetchMock } = makeClient([
      headerResponse(500, {}),
      headerResponse(500, {}),
      headerResponse(500, {}),
      headerResponse(500, {}),
    ]);
    const result = await client.getJson(DESC);
    expect(!result.ok && result.error.code).toBe("server");
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it("maps invalid JSON on 200 to malformed_response", async () => {
    const { client } = makeClient([
      new Response("{not json", { status: 200, headers: BASE_HEADERS }),
    ]);
    const result = await client.getJson(DESC);
    expect(!result.ok && result.error.code).toBe("malformed_response");
  });

  it("maps a fetch rejection to network", async () => {
    const fetchMock = vi.fn(() => Promise.reject(new TypeError("Failed to fetch")));
    const client = new GitHubClient({ fetchImpl: fetchMock as unknown as typeof fetch });
    const result = await client.getJson(DESC);
    expect(!result.ok && result.error.code).toBe("network");
  });
});

describe("github client request building", () => {
  it("sends documented headers and no Authorization without a token", async () => {
    const { client, fetchMock } = makeClient([jsonResponse(200, {}, BASE_HEADERS)]);
    await client.getJson(DESC);
    const init = fetchMock.mock.calls[0]?.[1] as RequestInit;
    const headers = init.headers as Record<string, string>;
    expect(headers.Accept).toBe("application/vnd.github+json");
    expect(headers["X-GitHub-Api-Version"]).toBe("2022-11-28");
    expect(headers.Authorization).toBeUndefined();
    expect(fetchMock.mock.calls[0]?.[0]).toBe(`${GITHUB_API_ORIGIN}/repos/octocat/hello-world`);
  });

  it("sends Authorization only for the matching host", async () => {
    const { client, fetchMock } = makeClient(
      [jsonResponse(200, {}, BASE_HEADERS), jsonResponse(200, {}, BASE_HEADERS)],
      {
        getToken: async () => ({ host: "github.com", token: "ghp_secret" }),
      },
    );
    await client.getJson({ host: "github.com", path: "/a" });
    await client.getJson({ host: "ghe.example.com", path: "/a" });
    const first = (fetchMock.mock.calls[0]?.[1] as RequestInit).headers as Record<string, string>;
    const second = (fetchMock.mock.calls[1]?.[1] as RequestInit).headers as Record<string, string>;
    expect(first.Authorization).toBe("Bearer ghp_secret");
    expect(second.Authorization).toBeUndefined();
  });

  it("validates a candidate token with one GET /rate_limit using that token", async () => {
    const { client, fetchMock } = makeClient(
      [jsonResponse(200, { resources: { core: { remaining: 4999 } } }, BASE_HEADERS)],
      { getToken: async () => ({ host: "github.com", token: "ghp_stored" }) },
    );
    const result = await client.validateToken("github.com", "github_pat_candidate");
    expect(result.ok).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0]?.[0]).toBe(`${GITHUB_API_ORIGIN}/rate_limit`);
    const init = fetchMock.mock.calls[0]?.[1] as RequestInit;
    const headers = init.headers as Record<string, string>;
    expect(headers.Authorization).toBe("Bearer github_pat_candidate");
  });

  it("validates against the GitHub Enterprise host with that host's base URL", async () => {
    const { client, fetchMock } = makeClient([jsonResponse(200, {}, BASE_HEADERS)]);
    const result = await client.validateToken("ghe.example.com", "ghp_enterprisetoken123456");
    expect(result.ok).toBe(true);
    expect(fetchMock.mock.calls[0]?.[0]).toBe("https://ghe.example.com/api/v3/rate_limit");
    const init = fetchMock.mock.calls[0]?.[1] as RequestInit;
    expect((init.headers as Record<string, string>).Authorization).toBe(
      "Bearer ghp_enterprisetoken123456",
    );
  });

  it("maps a rejected candidate token to auth_required", async () => {
    const { client } = makeClient([jsonResponse(401, { message: "Bad credentials" })]);
    const result = await client.validateToken("github.com", "github_pat_candidate");
    expect(!result.ok && result.error.code).toBe("auth_required");
  });

  it("never coalesces validation across different candidate tokens", async () => {
    const { client, fetchMock } = makeClient([
      jsonResponse(200, { first: true }, BASE_HEADERS),
      jsonResponse(401, { message: "Bad credentials" }),
    ]);
    await Promise.all([
      client.validateToken("github.com", "github_pat_candidate_one"),
      client.validateToken("github.com", "github_pat_candidate_two"),
    ]);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});

describe("coalescer and limiter", () => {
  it("shares one fetch for identical in-flight requests", async () => {
    const { client, fetchMock } = makeClient([jsonResponse(200, { n: 1 }, BASE_HEADERS)]);
    const [a, b] = await Promise.all([
      client.getJson(DESC),
      client.getJson({ host: "github.com", path: "/repos/octocat/hello-world" }),
    ]);
    expect(a.ok).toBe(true);
    expect(b.ok).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("does not coalesce different paths", async () => {
    const { client, fetchMock } = makeClient([
      jsonResponse(200, { a: 1 }, BASE_HEADERS),
      jsonResponse(200, { b: 2 }, BASE_HEADERS),
    ]);
    await Promise.all([
      client.getJson({ host: "github.com", path: "/a" }),
      client.getJson({ host: "github.com", path: "/b" }),
    ]);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("caps concurrent fetches", async () => {
    let active = 0;
    let peak = 0;
    const fetchMock = vi.fn(() => {
      active += 1;
      peak = Math.max(peak, active);
      return new Promise((resolve) =>
        setTimeout(() => {
          active -= 1;
          resolve(jsonResponse(200, {}, BASE_HEADERS));
        }, 5),
      );
    });
    const limiter = new ConcurrencyLimiter(2);
    const client = new GitHubClient({
      fetchImpl: fetchMock as unknown as typeof fetch,
      limiter,
    });
    await Promise.all(
      Array.from({ length: 5 }, (_, i) => client.getJson({ host: "github.com", path: `/p${i}` })),
    );
    expect(peak).toBe(2);
    expect(fetchMock).toHaveBeenCalledTimes(5);
  });
});

describe("redaction", () => {
  it("redacts token-like strings in text", () => {
    expect(redactText("failed for ghp_abc123DEF and github_pat_XYZ_123")).toBe(
      "failed for [redacted] and [redacted]",
    );
  });

  it("redacts the Authorization header and token-like values", () => {
    const redacted = redactHeaders({
      Authorization: "Bearer ghp_abc123",
      Accept: "application/vnd.github+json",
    });
    expect(redacted.Authorization).toBe("[redacted]");
    expect(redacted.Accept).toBe("application/vnd.github+json");
  });

  it("redacts nested error objects", () => {
    const redacted = redactError({ message: "token ghp_zzz leaked", authorization: "Bearer x" });
    expect(redacted).toEqual({ message: "token [redacted] leaked", authorization: "[redacted]" });
  });
});
