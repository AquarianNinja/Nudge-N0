import { beforeEach, describe, expect, it, vi } from "vitest";

import { IDBFactory } from "fake-indexeddb";

import { GitHubClient } from "../../src/background/api/github-client";
import { TreeCache } from "../../src/background/cache/tree-cache";
import { normalizeTreeEntries } from "../../src/background/data/normalize";
import { PullRequestFiles, toPullRequestFile } from "../../src/background/data/pr-files";
import { RefResolver } from "../../src/background/data/ref-resolver";
import { TreeLoader } from "../../src/background/data/tree-loader";
import type { ResolvedRef } from "../../src/shared/models";

beforeEach(() => {
  new IDBFactory();
});

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json",
      "x-ratelimit-limit": "5000",
      "x-ratelimit-remaining": "4999",
      "x-ratelimit-reset": "4102444800",
    },
  });
}

function makeClient(responses: Map<string, unknown>): { client: GitHubClient; calls: string[] } {
  const calls: string[] = [];
  const fetchMock = vi.fn((url: string | URL) => {
    const path = String(url).replace("https://api.github.com", "");
    calls.push(path);
    const body = responses.get(path);
    if (body === undefined) {
      return Promise.resolve(
        new Response(JSON.stringify({ message: "Not Found" }), { status: 404 }),
      );
    }
    if (typeof body === "number") return Promise.resolve(new Response("", { status: body }));
    return Promise.resolve(jsonResponse(body));
  });
  const client = new GitHubClient({ fetchImpl: fetchMock as unknown as typeof fetch });
  return { client, calls };
}

function makeCache(): TreeCache {
  return new TreeCache(() => 512 * 1024 * 1024, { idbFactory: new IDBFactory() });
}

const COMMIT_SHA = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
const TREE_SHA = "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb";

function refResponses(): Map<string, unknown> {
  return new Map<string, unknown>([
    [
      "/repos/octocat/hello-world/git/matching-refs/heads/feature/foo",
      [
        { ref: "refs/heads/feature/foo", object: { sha: COMMIT_SHA, type: "commit" } },
        {
          ref: "refs/heads/feature/foo/bar",
          object: { sha: "c1c1c1c1c1c1c1c1c1c1c1c1c1c1c1c1c1c1c1c1", type: "commit" },
        },
      ],
    ],
    [
      "/repos/octocat/hello-world/git/commits/" + COMMIT_SHA,
      { sha: COMMIT_SHA, tree: { sha: TREE_SHA } },
    ],
  ]);
}

describe("ref resolution (D5)", () => {
  it("resolves a slashed branch via matching-refs with segment-boundary matching", async () => {
    const { client, calls } = makeClient(refResponses());
    const resolver = new RefResolver(client, makeCache());
    const result = await resolver.resolve("github.com", "octocat", "hello-world", "feature/foo");
    expect(result.ok).toBe(true);
    if (result.ok && result.value) {
      expect(result.value.kind).toBe("branch");
      expect(result.value.name).toBe("feature/foo");
      expect(result.value.commitSha).toBe(COMMIT_SHA);
      expect(result.value.treeSha).toBe(TREE_SHA);
    }
    expect(calls.some((path) => path.includes("matching-refs/heads/feature/foo"))).toBe(true);
  });

  it("prefers the exact ref over refs that merely extend the candidate", async () => {
    const { client } = makeClient(refResponses());
    const resolver = new RefResolver(client, makeCache());
    const result = await resolver.resolve("github.com", "octocat", "hello-world", "feature/foo");
    expect(result.ok && result.value?.name).toBe("feature/foo");
  });

  it("ignores prefix-only matches like featureA", async () => {
    const responses = new Map<string, unknown>([
      [
        "/repos/octocat/hello-world/git/matching-refs/heads/feature",
        [
          { ref: "refs/heads/featureA", object: { sha: COMMIT_SHA, type: "commit" } },
          { ref: "refs/heads/featureB", object: { sha: COMMIT_SHA, type: "commit" } },
        ],
      ],
      ["/repos/octocat/hello-world/git/matching-refs/tags/feature", []],
    ]);
    const { client } = makeClient(responses);
    const resolver = new RefResolver(client, makeCache());
    const result = await resolver.resolve("github.com", "octocat", "hello-world", "feature");
    expect(result.ok && result.value).toBeNull();
  });

  it("resolves tags and peels annotated tags to commits", async () => {
    const responses = new Map<string, unknown>([
      ["/repos/octocat/hello-world/git/matching-refs/heads/v1", []],
      [
        "/repos/octocat/hello-world/git/matching-refs/tags/v1",
        [
          {
            ref: "refs/tags/v1",
            object: { sha: "dddddddddddddddddddddddddddddddddddddddd", type: "tag" },
          },
        ],
      ],
      [
        "/repos/octocat/hello-world/git/tags/dddddddddddddddddddddddddddddddddddddddd",
        { object: { sha: COMMIT_SHA, type: "commit" } },
      ],
      [
        "/repos/octocat/hello-world/git/commits/" + COMMIT_SHA,
        { sha: COMMIT_SHA, tree: { sha: TREE_SHA } },
      ],
    ]);
    const { client } = makeClient(responses);
    const resolver = new RefResolver(client, makeCache());
    const result = await resolver.resolve("github.com", "octocat", "hello-world", "v1");
    expect(result.ok && result.value?.kind).toBe("tag");
    expect(result.ok && result.value?.name).toBe("v1");
    expect(result.ok && result.value?.treeSha).toBe(TREE_SHA);
  });

  it("resolves full and short SHAs through the commit endpoint", async () => {
    const { client } = makeClient(
      new Map([
        [
          "/repos/octocat/hello-world/git/commits/" + COMMIT_SHA,
          { sha: COMMIT_SHA, tree: { sha: TREE_SHA } },
        ],
        [
          "/repos/octocat/hello-world/git/commits/aaaaaaa",
          { sha: COMMIT_SHA, tree: { sha: TREE_SHA } },
        ],
      ]),
    );
    const resolver = new RefResolver(client, makeCache());
    const full = await resolver.resolve("github.com", "octocat", "hello-world", COMMIT_SHA);
    const short = await resolver.resolve("github.com", "octocat", "hello-world", "aaaaaaa");
    expect(full.ok && full.value?.kind).toBe("sha");
    expect(short.ok && short.value?.kind).toBe("sha");
    expect(full.ok && full.value?.treeSha).toBe(TREE_SHA);
  });

  it("returns null (no guess) when a path-shaped ref matches nothing", async () => {
    const { client } = makeClient(new Map());
    const resolver = new RefResolver(client, makeCache());
    const result = await resolver.resolve("github.com", "octocat", "hello-world", "src/app/thing");
    expect(result.ok && result.value).toBeNull();
  });

  it("decodes percent-encoded ref text", async () => {
    const responses = refResponses();
    const { client, calls } = makeClient(responses);
    const resolver = new RefResolver(client, makeCache());
    const result = await resolver.resolve("github.com", "octocat", "hello-world", "feature%2Ffoo");
    expect(result.ok && result.value?.name).toBe("feature/foo");
    expect(calls.some((path) => path.includes("matching-refs/heads/feature/foo"))).toBe(true);
  });

  it("falls back to the default branch when the route has no ref", async () => {
    const responses = new Map<string, unknown>([
      ["/repos/octocat/hello-world", { default_branch: "trunk" }],
      [
        "/repos/octocat/hello-world/git/matching-refs/heads/trunk",
        [{ ref: "refs/heads/trunk", object: { sha: COMMIT_SHA, type: "commit" } }],
      ],
      ["/repos/octocat/hello-world/git/matching-refs/tags/trunk", []],
      [
        "/repos/octocat/hello-world/git/commits/" + COMMIT_SHA,
        { sha: COMMIT_SHA, tree: { sha: TREE_SHA } },
      ],
    ]);
    const { client } = makeClient(responses);
    const resolver = new RefResolver(client, makeCache());
    const result = await resolver.resolve("github.com", "octocat", "hello-world", null);
    expect(result.ok && result.value?.name).toBe("trunk");
  });

  it("serves a fresh cached ref without network calls", async () => {
    const cache = makeCache();
    await cache.putRef(
      "github.com",
      "octocat",
      "hello-world",
      "feature/foo",
      { kind: "branch", name: "feature/foo", commitSha: COMMIT_SHA, treeSha: TREE_SHA },
      null,
    );
    const { client, calls } = makeClient(new Map());
    const resolver = new RefResolver(client, cache);
    const result = await resolver.resolve("github.com", "octocat", "hello-world", "feature/foo");
    expect(result.ok && result.value?.treeSha).toBe(TREE_SHA);
    expect(calls).toHaveLength(0);
  });
});

describe("tree loading", () => {
  const REF: ResolvedRef = {
    kind: "branch",
    name: "main",
    commitSha: COMMIT_SHA,
    treeSha: TREE_SHA,
  };

  it("loads a complete recursive tree and caches it by tree SHA", async () => {
    const responses = new Map<string, unknown>([
      ["/repos/octocat/hello-world", { default_branch: "main" }],
      [
        "/repos/octocat/hello-world/git/matching-refs/heads/main",
        [{ ref: "refs/heads/main", object: { sha: COMMIT_SHA, type: "commit" } }],
      ],
      ["/repos/octocat/hello-world/git/matching-refs/tags/main", []],
      [
        "/repos/octocat/hello-world/git/commits/" + COMMIT_SHA,
        { sha: COMMIT_SHA, tree: { sha: TREE_SHA } },
      ],
      [
        `/repos/octocat/hello-world/git/trees/${TREE_SHA}?recursive=1`,
        {
          sha: TREE_SHA,
          truncated: false,
          tree: [
            { path: "src", type: "tree", mode: "040000", sha: "t1" },
            { path: "README.md", type: "blob", mode: "100644", sha: "b1", size: 12 },
            { path: "src/app.ts", type: "blob", mode: "100644", sha: "b2", size: 100 },
            { path: "vendor/lib", type: "commit", mode: "160000", sha: "s1" },
            { path: "link", type: "blob", mode: "120000", sha: "l1" },
          ],
        },
      ],
    ]);
    const cache = makeCache();
    const { client, calls } = makeClient(responses);
    const loader = new TreeLoader(client, cache);
    const result = await loader.getRepositoryTree("github.com", "octocat", "hello-world", null);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.mode).toBe("complete");
      const types = result.value.entries.map((entry) => `${entry.type}:${entry.path}`);
      expect(types[0]).toBe("directory:src");
      expect(types).toContain("file:README.md");
      expect(types).toContain("file:src/app.ts");
      expect(types).toContain("submodule:vendor/lib");
      expect(types).toContain("symlink:link");
    }
    expect(calls).toHaveLength(4);

    const again = await loader.getRepositoryTree("github.com", "octocat", "hello-world", null);
    expect(again.ok).toBe(true);
    expect(calls).toHaveLength(4);
  });

  it("switches to lazy mode when the recursive response is truncated", async () => {
    const responses = new Map<string, unknown>([
      ["/repos/octocat/hello-world", { default_branch: "main" }],
      [
        "/repos/octocat/hello-world/git/matching-refs/heads/main",
        [{ ref: "refs/heads/main", object: { sha: COMMIT_SHA, type: "commit" } }],
      ],
      ["/repos/octocat/hello-world/git/matching-refs/tags/main", []],
      [
        "/repos/octocat/hello-world/git/commits/" + COMMIT_SHA,
        { sha: COMMIT_SHA, tree: { sha: TREE_SHA } },
      ],
      [
        `/repos/octocat/hello-world/git/trees/${TREE_SHA}?recursive=1`,
        {
          sha: TREE_SHA,
          truncated: true,
          tree: [{ path: "big", type: "tree", mode: "040000", sha: "t1" }],
        },
      ],
      [
        "/repos/octocat/hello-world/git/trees/t1",
        {
          sha: "t1",
          truncated: false,
          tree: [{ path: "big/file.ts", type: "blob", mode: "100644", sha: "b1", size: 5 }],
        },
      ],
    ]);
    const { client, calls } = makeClient(responses);
    const loader = new TreeLoader(client, makeCache());
    const root = await loader.getRepositoryTree("github.com", "octocat", "hello-world", null);
    expect(root.ok && root.value.mode).toBe("lazy");
    const subtree = await loader.getDirectoryTree(
      "github.com",
      "octocat",
      "hello-world",
      REF,
      "t1",
    );
    expect(subtree.ok && subtree.value.mode).toBe("complete");
    expect(subtree.ok && subtree.value.entries[0]?.path).toBe("big/file.ts");
    expect(
      calls.filter((path) => path.startsWith("/repos/octocat/hello-world/git/trees")),
    ).toHaveLength(2);
  });

  it("maps empty-repository 409 to conflict", async () => {
    const responses = new Map<string, unknown>([["/repos/octocat/hello-world", 409]]);
    const { client } = makeClient(responses);
    const loader = new TreeLoader(client, makeCache());
    const result = await loader.getRepositoryTree("github.com", "octocat", "hello-world", null);
    expect(!result.ok && result.error.code).toBe("conflict");
  });

  it("returns the couldn't-determine-branch error when no ref matches", async () => {
    const responses = new Map<string, unknown>([
      ["/repos/octocat/hello-world", { default_branch: "main" }],
      ["/repos/octocat/hello-world/git/matching-refs/heads/main", []],
      ["/repos/octocat/hello-world/git/matching-refs/tags/main", []],
    ]);
    const { client } = makeClient(responses);
    const loader = new TreeLoader(client, makeCache());
    const result = await loader.getRepositoryTree("github.com", "octocat", "hello-world", "main");
    expect(!result.ok && result.error.message).toContain("couldn't determine the branch");
  });
});

describe("normalization ordering", () => {
  it("orders folders first, then case-insensitive natural order", () => {
    const entries = normalizeTreeEntries([
      { path: "a10/b.ts", type: "blob", mode: "100644" },
      { path: "A2/b.ts", type: "blob", mode: "100644" },
      { path: "zebra", type: "tree", mode: "040000" },
      { path: "a9/b.ts", type: "blob", mode: "100644" },
    ]);
    expect(entries.map((entry) => entry.path)).toEqual(["zebra", "A2/b.ts", "a9/b.ts", "a10/b.ts"]);
  });
});

describe("pull-request files", () => {
  it("paginates every page and maps statuses including renames", async () => {
    const filler = Array.from({ length: 94 }, (_, i) => ({
      filename: `filler${i}.ts`,
      status: "modified",
      additions: 1,
      deletions: 0,
    }));
    const page1 = [
      { filename: "src/new.ts", status: "added", additions: 10, deletions: 0 },
      {
        filename: "src/moved.ts",
        previous_filename: "src/old.ts",
        status: "renamed",
        additions: 2,
        deletions: 2,
      },
      { filename: "src/gone.ts", status: "removed", additions: 0, deletions: 30 },
      {
        filename: "src/copied.ts",
        previous_filename: "src/orig.ts",
        status: "copied",
        additions: 1,
        deletions: 0,
      },
      { filename: "src/touched.ts", status: "changed", additions: 4, deletions: 4 },
      { filename: "src/same.ts", status: "unchanged", additions: 0, deletions: 0 },
      ...filler,
    ];
    const page2 = [{ filename: "src/last.ts", status: "modified", additions: 5, deletions: 1 }];
    const responses = new Map<string, unknown>([
      ["/repos/octocat/hello-world/pulls/7/files?per_page=100&page=1", page1],
      ["/repos/octocat/hello-world/pulls/7/files?per_page=100&page=2", page2],
    ]);
    const { client, calls } = makeClient(responses);
    const pr = new PullRequestFiles(client);
    const result = await pr.get("github.com", "octocat", "hello-world", 7);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.files).toHaveLength(101);
      expect(result.value.truncated).toBe(false);
      const renamed = result.value.files.find((file) => file.status === "renamed");
      expect(renamed?.previousPath).toBe("src/old.ts");
      const copied = result.value.files.find((file) => file.status === "copied");
      expect(copied?.previousPath).toBe("src/orig.ts");
    }
    expect(calls).toHaveLength(2);
  });

  it("flags partial coverage at the documented 3000-file maximum", async () => {
    const fullPage = Array.from({ length: 100 }, (_, i) => ({
      filename: `f${i}.ts`,
      status: "modified",
      additions: 1,
      deletions: 0,
    }));
    const responses = new Map<string, unknown>();
    for (let page = 1; page <= 31; page++) {
      responses.set(`/repos/octocat/hello-world/pulls/9/files?per_page=100&page=${page}`, fullPage);
    }
    const { client } = makeClient(responses);
    const pr = new PullRequestFiles(client);
    const result = await pr.get("github.com", "octocat", "hello-world", 9);
    expect(result.ok && result.value.truncated).toBe(true);
    expect(result.ok && result.value.files).toHaveLength(3000);
  });

  it("drops DTO entries with unknown status or missing filename", () => {
    expect(toPullRequestFile({ filename: "a.ts", status: "weird" })).toBeNull();
    expect(toPullRequestFile({ status: "added" })).toBeNull();
    expect(
      toPullRequestFile({ filename: "b.ts", status: "modified", additions: 1, deletions: 2 }),
    ).toEqual({
      path: "b.ts",
      status: "modified",
      additions: 1,
      deletions: 2,
    });
  });
});
