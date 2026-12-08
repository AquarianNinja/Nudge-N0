import { describe, expect, it } from "vitest";

import {
  buildTree,
  findNode,
  flattenVisible,
  markLazy,
  mergeLazyChildren,
} from "../../src/content/tree/view-model.js";
import {
  blameUrl,
  blobUrl,
  currentFilePath,
  historyUrl,
  rawUrl,
  treeUrl,
} from "../../src/content/tree/urls.js";
import type { TreeEntry } from "../../src/shared/models.js";

const entries: TreeEntry[] = [
  { path: "README.md", type: "file", size: 12 },
  { path: "src", type: "directory", sha: "t1" },
  { path: "src/app.ts", type: "file", size: 100 },
  { path: "src/deep/nested.txt", type: "file", size: 5 },
  { path: ".github", type: "directory", sha: "t2" },
  { path: ".github/workflows/ci.yml", type: "file", size: 30 },
];

describe("tree view model", () => {
  it("builds a sorted hierarchy with directories first", () => {
    const root = buildTree(entries);
    expect(root.children.map((node) => node.name)).toEqual([".github", "src", "README.md"]);
    const src = root.children[1];
    expect(src?.kind).toBe("directory");
    if (src?.kind === "directory") {
      expect(src.treeSha).toBe("t1");
      expect(src.children.map((node) => node.name)).toEqual(["deep", "app.ts"]);
    }
  });

  it("flattens only visible expanded nodes", () => {
    const root = buildTree(entries);
    const collapsed = flattenVisible(root, { showDotFiles: true, expanded: new Set() });
    expect(collapsed.map((row) => row.node.path)).toEqual([".github", "src", "README.md"]);

    const expanded = flattenVisible(root, {
      showDotFiles: true,
      expanded: new Set(["src"]),
    });
    expect(expanded.map((row) => row.node.path)).toEqual([
      ".github",
      "src",
      "src/deep",
      "src/app.ts",
      "README.md",
    ]);
    const srcRow = expanded[1];
    expect(srcRow?.level).toBe(1);
    expect(srcRow?.posInSet).toBe(2);
    expect(srcRow?.setSize).toBe(3);
    const appRow = expanded[2];
    expect(appRow?.level).toBe(2);
  });

  it("hides dot files when the setting says so", () => {
    const root = buildTree(entries);
    const rows = flattenVisible(root, { showDotFiles: false, expanded: new Set() });
    expect(rows.map((row) => row.node.path)).toEqual(["src", "README.md"]);
  });

  it("marks directories lazy in lazy mode and merges loaded children", () => {
    const root = buildTree([{ path: "docs", type: "directory", sha: "d1" }]);
    markLazy(root, new Set());
    const docs = findNode(root, "docs");
    expect(docs?.kind === "directory" && docs.lazy).toBe(true);

    const merged = mergeLazyChildren(
      root,
      "docs",
      [
        { path: "guide.md", type: "file", size: 40 },
        { path: "images", type: "directory", sha: "d2" },
      ],
      true,
    );
    expect(merged).toBe(true);
    const guide = findNode(root, "docs/guide.md");
    expect(guide?.kind).toBe("file");
    const images = findNode(root, "docs/images");
    expect(images?.kind === "directory" && images.lazy).toBe(true);
  });
});

describe("tree URLs", () => {
  const identity = { host: "github.com", owner: "octocat", repo: "hello-world" };

  it("encodes each path segment separately", () => {
    expect(treeUrl(identity, "main", "src/app.ts")).toBe(
      "https://github.com/octocat/hello-world/tree/main/src/app.ts",
    );
    expect(blobUrl(identity, "feature/x", "docs/a b.md")).toBe(
      "https://github.com/octocat/hello-world/blob/feature/x/docs/a%20b.md",
    );
    expect(treeUrl(identity, "main", "weird#?%.md")).toBe(
      "https://github.com/octocat/hello-world/tree/main/weird%23%3F%25.md",
    );
    expect(blobUrl(identity, "main", "\u00fcber/файл.txt")).toBe(
      "https://github.com/octocat/hello-world/blob/main/%C3%BCber/%D1%84%D0%B0%D0%B9%D0%BB.txt",
    );
  });

  it("keeps leading-dot names intact", () => {
    expect(blobUrl(identity, "main", ".github/workflows/ci.yml")).toBe(
      "https://github.com/octocat/hello-world/blob/main/.github/workflows/ci.yml",
    );
  });

  it("builds raw, blame, and history URLs with the same encoding rules", () => {
    expect(rawUrl(identity, "main", "src/app.ts")).toBe(
      "https://github.com/octocat/hello-world/raw/main/src/app.ts",
    );
    expect(blameUrl(identity, "feature/x", "docs/a b.md")).toBe(
      "https://github.com/octocat/hello-world/blame/feature/x/docs/a%20b.md",
    );
    expect(historyUrl(identity, "main", "weird#?%.md")).toBe(
      "https://github.com/octocat/hello-world/commits/main/weird%23%3F%25.md",
    );
    expect(rawUrl(identity, "7fd1a60b01f91b314f59955a4e4d4e80d8edf11d", "README")).toBe(
      "https://github.com/octocat/hello-world/raw/7fd1a60b01f91b314f59955a4e4d4e80d8edf11d/README",
    );
  });

  it("extracts the current file path from the URL ref text", () => {
    expect(currentFilePath("main/README.md", "main")).toBe("README.md");
    expect(currentFilePath("feature/x/src/app.ts", "feature/x")).toBe("src/app.ts");
    expect(currentFilePath("main", "main")).toBeNull();
    expect(currentFilePath("mainly/README.md", "main")).toBeNull();
  });
});
