import { beforeEach, describe, expect, it } from "vitest";

import { IDBFactory } from "fake-indexeddb";

import type { TreeResponse } from "../../src/shared/models";
import {
  REF_FRESHNESS_MS,
  TreeCache,
  isRefFresh,
  treeCacheKey,
} from "../../src/background/cache/tree-cache";

function makeResponse(name: string, entries: number): TreeResponse {
  return {
    mode: "complete",
    treeSha: "abc1234",
    ref: { kind: "branch", name, commitSha: "def5678", treeSha: "abc1234" },
    entries: Array.from({ length: entries }, (_, i) => ({
      path: `dir${i}/file${i}.ts`,
      type: "file" as const,
    })),
  };
}

function makeCache(budgetBytes: number, now?: () => number): TreeCache {
  return new TreeCache(
    () => budgetBytes,
    now ? { idbFactory: new IDBFactory(), now } : { idbFactory: new IDBFactory() },
  );
}

const SLOT_A = "slot-aaaa";

beforeEach(() => {
  new IDBFactory();
});

describe("tree cache", () => {
  it("round-trips a tree record content-addressed by host/owner/repo/treeSha/schema", async () => {
    const cache = makeCache(1024 * 1024);
    const response = makeResponse("main", 3);
    await cache.putTree({
      host: "github.com",
      owner: "octocat",
      repo: "hello-world",
      treeSha: "abc1234",
      credentialSlotId: SLOT_A,
      response,
    });
    const record = await cache.getTree("github.com", "octocat", "hello-world", "abc1234");
    expect(record).not.toBeNull();
    expect(record?.cacheKey).toBe(treeCacheKey("github.com", "octocat", "hello-world", "abc1234"));
    expect(record?.schemaVersion).toBe(1);
    expect(record?.response.entries).toHaveLength(3);
    expect(record?.credentialSlotId).toBe(SLOT_A);
    const other = await cache.getTree("github.com", "octocat", "other-repo", "abc1234");
    expect(other).toBeNull();
  });

  it("evicts least-recently-used trees over the budget", async () => {
    let clock = 1000;
    const cache = makeCache(1200, () => clock);
    for (let i = 0; i < 3; i++) {
      await cache.putTree({
        host: "github.com",
        owner: "octocat",
        repo: "repo",
        treeSha: `sha${i}`,
        credentialSlotId: null,
        response: makeResponse("main", 5),
      });
      clock += 10;
    }
    let usage = await cache.usage();
    expect(usage.treeEntries).toBe(3);

    clock += 10;
    await cache.getTree("github.com", "octocat", "repo", "sha0");

    clock += 10;
    await cache.putTree({
      host: "github.com",
      owner: "octocat",
      repo: "repo",
      treeSha: "sha3",
      credentialSlotId: null,
      response: makeResponse("main", 5),
    });

    usage = await cache.usage();
    expect(usage.treeEntries).toBeLessThan(4);
    const touched = await cache.getTree("github.com", "octocat", "repo", "sha0");
    const evicted = await cache.getTree("github.com", "octocat", "repo", "sha1");
    expect(touched).not.toBeNull();
    expect(evicted).toBeNull();
  });

  it("stores and refreshes ref entries with timestamps", async () => {
    let clock = 5000;
    const cache = makeCache(1024 * 1024, () => clock);
    await cache.putRef(
      "github.com",
      "octocat",
      "hello-world",
      "feature/foo",
      { kind: "branch", name: "feature/foo", commitSha: "aaaaaaa", treeSha: "bbbbbbb" },
      SLOT_A,
    );
    const fresh = await cache.getRef("github.com", "octocat", "hello-world", "feature/foo");
    expect(fresh).not.toBeNull();
    expect(fresh?.commitSha).toBe("aaaaaaa");
    expect(fresh?.credentialSlotId).toBe(SLOT_A);
    clock += REF_FRESHNESS_MS + 1;
    const entry = await cache.getRef("github.com", "octocat", "hello-world", "feature/foo");
    expect(entry).not.toBeNull();
    expect(isRefFresh(entry as NonNullable<typeof entry>, clock)).toBe(false);
    expect(isRefFresh(entry as NonNullable<typeof entry>, clock - REF_FRESHNESS_MS - 2)).toBe(true);
  });

  it("clears a single repository and everything", async () => {
    const cache = makeCache(1024 * 1024);
    await cache.putTree({
      host: "github.com",
      owner: "octocat",
      repo: "repo-a",
      treeSha: "sha1",
      credentialSlotId: null,
      response: makeResponse("main", 1),
    });
    await cache.putTree({
      host: "github.com",
      owner: "octocat",
      repo: "repo-b",
      treeSha: "sha2",
      credentialSlotId: null,
      response: makeResponse("main", 1),
    });
    await cache.putRef(
      "github.com",
      "octocat",
      "repo-a",
      "main",
      { kind: "branch", name: "main", commitSha: "c", treeSha: "t" },
      null,
    );

    await cache.clearRepository("github.com", "octocat", "repo-a");
    expect(await cache.getTree("github.com", "octocat", "repo-a", "sha1")).toBeNull();
    expect(await cache.getRef("github.com", "octocat", "repo-a", "main")).toBeNull();
    expect(await cache.getTree("github.com", "octocat", "repo-b", "sha2")).not.toBeNull();

    await cache.clearAll();
    expect((await cache.usage()).treeEntries).toBe(0);
    expect(await cache.getTree("github.com", "octocat", "repo-b", "sha2")).toBeNull();
  });

  it("purges entries tagged with a credential slot", async () => {
    const cache = makeCache(1024 * 1024);
    await cache.putTree({
      host: "github.com",
      owner: "octocat",
      repo: "repo",
      treeSha: "sha-private",
      credentialSlotId: SLOT_A,
      response: makeResponse("main", 1),
    });
    await cache.putTree({
      host: "github.com",
      owner: "octocat",
      repo: "repo",
      treeSha: "sha-public",
      credentialSlotId: null,
      response: makeResponse("main", 1),
    });
    await cache.putRef(
      "github.com",
      "octocat",
      "repo",
      "main",
      { kind: "branch", name: "main", commitSha: "c", treeSha: "t" },
      SLOT_A,
    );

    await cache.purgeCredentialSlot(SLOT_A);
    expect(await cache.getTree("github.com", "octocat", "repo", "sha-private")).toBeNull();
    expect(await cache.getTree("github.com", "octocat", "repo", "sha-public")).not.toBeNull();
    expect(await cache.getRef("github.com", "octocat", "repo", "main")).toBeNull();
  });
});
