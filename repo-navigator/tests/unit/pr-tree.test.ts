import { describe, expect, it } from "vitest";
import { buildPrTree } from "../../src/content/pr/view-model.js";
import type { PullRequestFile } from "../../src/shared/models.js";

const files: PullRequestFile[] = [
  { path: "src/app.ts", status: "modified", additions: 10, deletions: 2 },
  { path: "src/new-feature.ts", status: "added", additions: 40, deletions: 0 },
  { path: "src/legacy.ts", status: "removed", additions: 0, deletions: 25 },
  {
    path: "docs/guide.md",
    status: "renamed",
    previousPath: "docs/old-guide.md",
    additions: 5,
    deletions: 5,
  },
  { path: "README.md", status: "modified", additions: 3, deletions: 1 },
];

describe("buildPrTree", () => {
  it("builds a directory hierarchy with files under folders", () => {
    const tree = buildPrTree(files);
    const names = tree.root.children.map((child) => child.name);
    expect(names.slice(0, 2)).toEqual(["docs", "src"]);
    expect(names).toContain("README.md");
  });

  it("accumulates folder totals from descendant files", () => {
    const tree = buildPrTree(files);
    const src = tree.root.children.find((child) => child.name === "src");
    if (!src || src.kind !== "directory") throw new Error("missing src folder");
    expect(src.fileCount).toBe(3);
    expect(src.additions).toBe(50);
    expect(src.deletions).toBe(27);

    const docs = tree.root.children.find((child) => child.name === "docs");
    if (!docs || docs.kind !== "directory") throw new Error("missing docs folder");
    expect(docs.fileCount).toBe(1);
  });

  it("computes repository totals", () => {
    const tree = buildPrTree(files);
    expect(tree.totals).toEqual({ files: 5, additions: 58, deletions: 33 });
  });

  it("keeps removed files in the hierarchy with their status", () => {
    const tree = buildPrTree(files);
    const src = tree.root.children.find((child) => child.name === "src");
    if (!src || src.kind !== "directory") throw new Error("missing src folder");
    const removed = src.children.find((child) => child.name === "legacy.ts");
    expect(removed?.kind).toBe("file");
    if (removed && removed.kind === "file") {
      expect(removed.status).toBe("removed");
      expect(removed.deletions).toBe(25);
    }
  });

  it("preserves the previous path for renames", () => {
    const tree = buildPrTree(files);
    const docs = tree.root.children.find((child) => child.name === "docs");
    if (!docs || docs.kind !== "directory") throw new Error("missing docs folder");
    const renamed = docs.children[0];
    expect(renamed?.kind).toBe("file");
    if (renamed && renamed.kind === "file") {
      expect(renamed.status).toBe("renamed");
      expect(renamed.previousPath).toBe("docs/old-guide.md");
    }
  });

  it("handles an empty file list", () => {
    const tree = buildPrTree([]);
    expect(tree.root.children).toEqual([]);
    expect(tree.totals).toEqual({ files: 0, additions: 0, deletions: 0 });
  });
});
