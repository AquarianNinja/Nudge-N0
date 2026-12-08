import { describe, expect, it, vi } from "vitest";

import { RateLimitController } from "../../src/background/api/rate-limit-controller";
import { TreeCache } from "../../src/background/cache/tree-cache";
import { PullRequestFiles } from "../../src/background/data/pr-files";
import { RefResolver } from "../../src/background/data/ref-resolver";
import { TreeLoader } from "../../src/background/data/tree-loader";
import { handleMessage, type WorkerDeps } from "../../src/background/router";
import { IDBFactory } from "fake-indexeddb";

const EXTENSION_ID = "ext-1234";

function makeDeps(overrides: Partial<WorkerDeps> = {}): WorkerDeps {
  return {
    resolver: {
      resolve: vi.fn().mockResolvedValue({ ok: true, value: null }),
    } as unknown as RefResolver,
    treeLoader: {
      getRepositoryTree: vi.fn().mockResolvedValue({ ok: true, value: { entries: [] } }),
    } as unknown as TreeLoader,
    prFiles: {
      get: vi.fn().mockResolvedValue({ ok: true, value: { files: [], truncated: false } }),
    } as unknown as PullRequestFiles,
    cache: {
      clearAll: vi.fn().mockResolvedValue(undefined),
      usage: vi.fn().mockResolvedValue({ bytes: 2048, treeEntries: 2 }),
    } as unknown as TreeCache,
    rateLimit: new RateLimitController(),
    hasToken: vi.fn().mockResolvedValue(false),
    validateToken: vi.fn().mockResolvedValue({ ok: true, value: { valid: true } }),
    saveToken: vi.fn().mockResolvedValue({ credentialSlotId: "slot-1" }),
    deleteToken: vi.fn().mockResolvedValue(undefined),
    ...overrides,
  };
}

const OPTIONS_SENDER = {
  id: EXTENSION_ID,
  url: `chrome-extension://${EXTENSION_ID}/options/options.html`,
};
const CONTENT_SENDER = {
  id: EXTENSION_ID,
  url: "https://github.com/octocat/hello-world",
  origin: "https://github.com",
};

describe("worker router", () => {
  it("rejects a foreign sender", async () => {
    const deps = makeDeps();
    const response = await handleMessage(
      deps,
      { type: "GET_STATUS" },
      { id: "other-extension" },
      EXTENSION_ID,
    );
    expect(response.ok).toBe(false);
    expect(!response.ok && response.error.code).toBe("validation");
  });

  it("rejects an unknown request type", async () => {
    const deps = makeDeps();
    const response = await handleMessage(
      deps,
      { type: "STEAL_TOKEN" },
      { id: EXTENSION_ID },
      EXTENSION_ID,
    );
    expect(response.ok).toBe(false);
    expect(!response.ok && response.error.code).toBe("validation");
  });

  it("exposes only the rate limit and tokenConfigured on GET_STATUS", async () => {
    const rateLimit = new RateLimitController();
    const headers = new Headers({
      "x-ratelimit-limit": "5000",
      "x-ratelimit-remaining": "4321",
      "x-ratelimit-reset": "4102444800",
    });
    rateLimit.updateFromResponse("github.com", 200, headers, 1000);
    const deps = makeDeps({ rateLimit, hasToken: vi.fn().mockResolvedValue(true) });
    const response = await handleMessage(
      deps,
      { type: "GET_STATUS" },
      { id: EXTENSION_ID },
      EXTENSION_ID,
    );
    expect(response.ok).toBe(true);
    if (response.ok) {
      expect(response.value).toEqual({
        rateLimit: { limit: 5000, remaining: 4321, resetAtEpochSeconds: 4102444800 },
        tokenConfigured: true,
      });
    }
  });

  it("returns a null rate limit before any headers are seen", async () => {
    const deps = makeDeps();
    const response = await handleMessage(
      deps,
      { type: "GET_STATUS" },
      { id: EXTENSION_ID },
      EXTENSION_ID,
    );
    expect(response.ok && response.value).toEqual({ rateLimit: null, tokenConfigured: false });
  });

  it("dispatches RESOLVE_REF to the resolver", async () => {
    const resolver = {
      resolve: vi.fn().mockResolvedValue({ ok: true, value: { kind: "branch" } }),
    };
    const deps = makeDeps({ resolver: resolver as unknown as RefResolver });
    const response = await handleMessage(
      deps,
      { type: "RESOLVE_REF", host: "github.com", owner: "o", repo: "r", refText: "main" },
      { id: EXTENSION_ID },
      EXTENSION_ID,
    );
    expect(resolver.resolve).toHaveBeenCalledWith("github.com", "o", "r", "main");
    expect(response.ok && response.value).toEqual({ kind: "branch" });
  });

  it("clears the whole cache on CLEAR_CACHE", async () => {
    const cache = { clearAll: vi.fn().mockResolvedValue(undefined) };
    const deps = makeDeps({ cache: cache as unknown as TreeCache });
    const response = await handleMessage(
      deps,
      { type: "CLEAR_CACHE" },
      { id: EXTENSION_ID },
      EXTENSION_ID,
    );
    expect(cache.clearAll).toHaveBeenCalledTimes(1);
    expect(response.ok && response.value).toBe(true);
  });

  it("converts a handler throw into a Result envelope", async () => {
    const resolver = { resolve: vi.fn().mockRejectedValue(new Error("boom")) };
    const deps = makeDeps({ resolver: resolver as unknown as RefResolver });
    const response = await handleMessage(
      deps,
      { type: "RESOLVE_REF", host: "github.com", owner: "o", repo: "r", refText: null },
      { id: EXTENSION_ID },
      EXTENSION_ID,
    );
    expect(response.ok).toBe(false);
    expect(!response.ok && response.error.code).toBe("server");
  });

  it("never exposes token material through any handler", async () => {
    new IDBFactory();
    const deps = makeDeps();
    for (const request of [
      { type: "GET_STATUS" },
      { type: "CLEAR_CACHE" },
      { type: "GET_REPOSITORY_TREE", host: "github.com", owner: "o", repo: "r", refText: null },
    ]) {
      const response = await handleMessage(deps, request, { id: EXTENSION_ID }, EXTENSION_ID);
      const json = JSON.stringify(response);
      expect(json).not.toMatch(/ghp_|github_pat_|authorization/i);
    }
  });

  it("reports cache usage on GET_CACHE_USAGE", async () => {
    const deps = makeDeps();
    const response = await handleMessage(
      deps,
      { type: "GET_CACHE_USAGE" },
      { id: EXTENSION_ID },
      EXTENSION_ID,
    );
    expect(response.ok && response.value).toEqual({ bytes: 2048, treeEntries: 2 });
  });

  it("allows token operations from the options page and returns no token material", async () => {
    const deps = makeDeps({
      saveToken: vi.fn().mockResolvedValue({ credentialSlotId: "slot-42" }),
    });
    const validate = await handleMessage(
      deps,
      { type: "VALIDATE_TOKEN", host: "github.com", token: "ghp_validtokenvalue1234567890" },
      OPTIONS_SENDER,
      EXTENSION_ID,
    );
    expect(validate.ok && validate.value).toEqual({ valid: true });
    const save = await handleMessage(
      deps,
      { type: "SAVE_TOKEN", token: "ghp_validtokenvalue1234567890" },
      OPTIONS_SENDER,
      EXTENSION_ID,
    );
    expect(save.ok && save.value).toEqual({ credentialSlotId: "slot-42" });
    expect(JSON.stringify(save)).not.toContain("ghp_validtokenvalue1234567890");
    const remove = await handleMessage(
      deps,
      { type: "DELETE_TOKEN" },
      OPTIONS_SENDER,
      EXTENSION_ID,
    );
    expect(remove.ok && remove.value).toBe(true);
    expect(deps.deleteToken).toHaveBeenCalledTimes(1);
  });

  it("rejects token operations from content scripts and unknown senders", async () => {
    const deps = makeDeps();
    for (const sender of [CONTENT_SENDER, { id: EXTENSION_ID }, { id: "other" }, {}]) {
      for (const request of [
        { type: "VALIDATE_TOKEN", host: "github.com", token: "ghp_validtokenvalue1234567890" },
        { type: "SAVE_TOKEN", token: "ghp_validtokenvalue1234567890" },
        { type: "DELETE_TOKEN" },
      ]) {
        const response = await handleMessage(deps, request, sender, EXTENSION_ID);
        expect(response.ok).toBe(false);
        expect(!response.ok && response.error.code).toBe("validation");
        expect(deps.saveToken).not.toHaveBeenCalled();
        expect(deps.deleteToken).not.toHaveBeenCalled();
      }
    }
  });

  it("maps a 401 validation to valid:false instead of an error", async () => {
    const deps = makeDeps({
      validateToken: vi.fn().mockResolvedValue({ ok: true, value: { valid: false } }),
    });
    const response = await handleMessage(
      deps,
      { type: "VALIDATE_TOKEN", host: "github.com", token: "ghp_expiredtokenvalue123456" },
      OPTIONS_SENDER,
      EXTENSION_ID,
    );
    expect(response.ok && response.value).toEqual({ valid: false });
  });
});
