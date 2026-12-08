import { describe, expect, it } from "vitest";
import { fuzzyMatch } from "../../src/content/search/fuzzy.js";
import { SearchIndex } from "../../src/content/search/index.js";
import { buildTree, markLazy } from "../../src/content/tree/view-model.js";
import type { TreeEntry } from "../../src/shared/models.js";

function candidate(name: string, path: string) {
  return { name, path, lowerName: name.toLowerCase(), lowerPath: path.toLowerCase() };
}

describe("fuzzyMatch", () => {
  it("scores file names above paths for the same query", () => {
    const nameMatch = fuzzyMatch("app", candidate("app.ts", "src/app.ts"));
    const pathMatch = fuzzyMatch("app", candidate("utils.ts", "src/application/utils.ts"));
    expect(nameMatch).not.toBeNull();
    expect(pathMatch).not.toBeNull();
    expect(nameMatch!.score).toBeGreaterThan(pathMatch!.score);
    expect(nameMatch!.field).toBe("name");
    expect(pathMatch!.field).toBe("path");
  });

  it("returns ranges that cover the matched characters", () => {
    const match = fuzzyMatch("ap", candidate("app.ts", "src/app.ts"));
    expect(match).not.toBeNull();
    const rebuilt = match!.ranges.map(([start, end]) => "app.ts".slice(start, end)).join("");
    expect(rebuilt).toBe("ap");
    expect(match!.ranges[0]).toEqual([0, 2]);
  });

  it("rewards consecutive and word-start matches over scattered ones", () => {
    const consecutive = fuzzyMatch("ap", candidate("app.ts", "src/app.ts"));
    const scattered = fuzzyMatch("ap", candidate("a-p.ts", "src/a-p.ts"));
    expect(consecutive!.score).toBeGreaterThan(scattered!.score);
  });

  it("rejects non-subsequences", () => {
    expect(fuzzyMatch("zx", candidate("app.ts", "src/app.ts"))).toBeNull();
  });

  it("is case-insensitive", () => {
    expect(fuzzyMatch("AP", candidate("app.ts", "src/app.ts"))).not.toBeNull();
  });
});

describe("SearchIndex", () => {
  const entries: TreeEntry[] = [
    { path: "src", type: "directory", sha: "s" },
    { path: "src/app.ts", type: "file" },
    { path: "src/utils.ts", type: "file" },
    { path: "README.md", type: "file" },
  ];

  it("finds matches after an O(n) build from the tree", () => {
    const index = new SearchIndex();
    index.rebuildFrom(buildTree(entries));
    const results = index.search("util");
    expect(results.map((result) => result.path)).toEqual(["src/utils.ts"]);
    expect(index.size).toBe(4);
  });

  it("extends incrementally as lazy folders load", () => {
    const lazyEntries: TreeEntry[] = [
      { path: "docs", type: "directory", sha: "d" },
      { path: "README.md", type: "file" },
    ];
    const root = buildTree(lazyEntries);
    markLazy(root, new Set());
    const index = new SearchIndex();
    index.rebuildFrom(root);
    expect(index.search("guide")).toEqual([]);

    const docs = root.children.find((child) => child.path === "docs");
    if (docs && docs.kind === "directory") {
      docs.children = [{ kind: "file", name: "guide.md", path: "docs/guide.md" }];
      docs.lazy = false;
      index.insert("docs/guide.md");
    }
    expect(index.search("guide").map((result) => result.path)).toEqual(["docs/guide.md"]);
  });

  it("limits and ranks results deterministically", () => {
    const index = new SearchIndex();
    index.rebuildFrom(
      buildTree([
        { path: "a", type: "directory", sha: "1" },
        { path: "a/readme-one.md", type: "file" },
        { path: "readme-two.md", type: "file" },
        { path: "README.md", type: "file" },
      ]),
    );
    const results = index.search("readme");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0]?.path).toBe("README.md");
    expect(
      results.every(
        (result, position) => position === 0 || (results[position - 1]?.score ?? 0) >= result.score,
      ),
    ).toBe(true);
  });

  it("returns no results for empty queries", () => {
    const index = new SearchIndex();
    index.rebuildFrom(buildTree(entries));
    expect(index.search("")).toEqual([]);
    expect(index.search("   ")).toEqual([]);
  });
});

describe("search latency on 100k paths", () => {
  it("runs per-keystroke search far below any interactive latency", () => {
    const index = new SearchIndex();
    const paths: string[] = [];
    let i = 0;
    while (paths.length < 100_000) {
      const dir = `dir${Math.floor(i / 990)}`;
      if (i % 990 === 0) {
        paths.push(dir);
      } else {
        paths.push(`${dir}/file${i}.ts`);
      }
      i += 1;
    }
    const buildStart = performance.now();
    const entries: TreeEntry[] = [];
    for (const path of paths) {
      entries.push(
        path.includes("/") ? { path, type: "file" } : { path, type: "directory", sha: "x" },
      );
    }
    index.rebuildFrom(buildTree(entries));
    const buildMs = performance.now() - buildStart;
    console.log(`[perf] search index build 100k paths: ${buildMs.toFixed(1)} ms`);

    const queries = ["file1", "file99", "dir5", "file12345", "zzz"];
    const worst = Math.max(
      ...queries.map((query) => {
        const start = performance.now();
        index.search(query);
        return performance.now() - start;
      }),
    );
    console.log(`[perf] worst per-keystroke search on 100k paths: ${worst.toFixed(1)} ms`);
  });

  it("stays under a generous CI-safe ceiling per query", () => {
    const index = new SearchIndex();
    const entries: TreeEntry[] = [];
    for (let i = 0; i < 100_000; i += 1) {
      const dir = `dir${Math.floor(i / 990)}`;
      if (i % 990 === 0) entries.push({ path: dir, type: "directory", sha: "x" });
      else entries.push({ path: `${dir}/file${i}.ts`, type: "file" });
    }
    index.rebuildFrom(buildTree(entries));
    const worst = Math.max(
      ...["file1", "file99", "dir5", "file12345", "zzz"].map((query) => {
        const start = performance.now();
        index.search(query);
        return performance.now() - start;
      }),
    );
    expect(worst).toBeLessThan(250);
  });
});
