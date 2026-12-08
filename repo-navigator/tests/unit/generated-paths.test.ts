import { describe, expect, it } from "vitest";
import type { TreeEntry } from "../../src/shared/models";
import { countGeneratedPaths, isGeneratedPath } from "../../src/shared/generated-paths";
import { buildTree, flattenVisible } from "../../src/content/tree/view-model";
import { SearchIndex } from "../../src/content/search/index";
import { DEFAULT_SETTINGS, migrateSettings } from "../../src/shared/settings";

const ENTRIES: TreeEntry[] = [
  { path: "src", type: "directory", sha: "t1" },
  { path: "src/app.ts", type: "file", sha: "b1", size: 10 },
  { path: "node_modules", type: "directory", sha: "t2" },
  { path: "node_modules/left-pad", type: "directory", sha: "t3" },
  { path: "node_modules/left-pad/index.js", type: "file", sha: "b2", size: 20 },
  { path: "dist", type: "directory", sha: "t4" },
  { path: "dist/bundle.min.js", type: "file", sha: "b3", size: 30 },
  { path: "vendor", type: "directory", sha: "t5" },
  { path: "vendor/autoload.php", type: "file", sha: "b4", size: 40 },
  { path: "package-lock.json", type: "file", sha: "b5", size: 50 },
  { path: "README.md", type: "file", sha: "b6", size: 60 },
];

describe("isGeneratedPath", () => {
  it("matches generated directories anywhere in the path", () => {
    expect(isGeneratedPath("node_modules/left-pad/index.js")).toBe(true);
    expect(isGeneratedPath("packages/app/dist/bundle.js")).toBe(true);
    expect(isGeneratedPath("build/output.txt")).toBe(true);
    expect(isGeneratedPath("vendor/autoload.php")).toBe(true);
  });

  it("does not match similar-but-different segments", () => {
    expect(isGeneratedPath("src/distribution/keep.ts")).toBe(false);
    expect(isGeneratedPath("src/builder/main.ts")).toBe(false);
    expect(isGeneratedPath("vendors/list.md")).toBe(false);
    expect(isGeneratedPath("node_modules-backup/keep.ts")).toBe(false);
  });

  it("matches lockfiles by name", () => {
    expect(isGeneratedPath("package-lock.json")).toBe(true);
    expect(isGeneratedPath("npm-shrinkwrap.json")).toBe(true);
    expect(isGeneratedPath("yarn.lock")).toBe(true);
    expect(isGeneratedPath("pnpm-lock.yaml")).toBe(true);
    expect(isGeneratedPath("composer.lock")).toBe(true);
    expect(isGeneratedPath("Gemfile.lock")).toBe(true);
    expect(isGeneratedPath("poetry.lock")).toBe(true);
    expect(isGeneratedPath("Cargo.lock")).toBe(true);
    expect(isGeneratedPath("yarn.lock.bak")).toBe(false);
  });

  it("matches minified bundles by suffix", () => {
    expect(isGeneratedPath("bundle.min.js")).toBe(true);
    expect(isGeneratedPath("assets/app.min.css")).toBe(true);
    expect(isGeneratedPath("src/app.js")).toBe(false);
  });

  it("never matches the root or ordinary source", () => {
    expect(isGeneratedPath("")).toBe(false);
    expect(isGeneratedPath("src/app.ts")).toBe(false);
    expect(isGeneratedPath("README.md")).toBe(false);
  });
});

describe("tree filter", () => {
  it("hides generated entries and renumbers visible siblings", () => {
    const root = buildTree(ENTRIES);
    const rows = flattenVisible(root, {
      showDotFiles: true,
      expanded: new Set(),
      hideGenerated: true,
    });
    const paths = rows.map((row) => row.node.path);
    expect(paths).toEqual(["src", "README.md"]);
    expect(rows.find((row) => row.node.path === "src")?.setSize).toBe(2);
    expect(rows.find((row) => row.node.path === "src")?.posInSet).toBe(1);
    expect(rows.find((row) => row.node.path === "README.md")?.posInSet).toBe(2);
  });

  it("shows everything when the filter is off", () => {
    const root = buildTree(ENTRIES);
    const rows = flattenVisible(root, {
      showDotFiles: true,
      expanded: new Set(),
      hideGenerated: false,
    });
    expect(rows.some((row) => row.node.path === "node_modules")).toBe(true);
    expect(rows.some((row) => row.node.path === "package-lock.json")).toBe(true);
  });

  it("counts hidden top-level entries without descending into them", () => {
    const root = buildTree(ENTRIES);
    expect(countGeneratedPaths(root)).toBe(4);
  });

  it("counts zero for a tree without generated paths", () => {
    const root = buildTree([
      { path: "src", type: "directory", sha: "t1" },
      { path: "src/app.ts", type: "file", sha: "b1" },
    ]);
    expect(countGeneratedPaths(root)).toBe(0);
  });
});

describe("search index filter", () => {
  it("skips generated paths at build and insert time when enabled", () => {
    const root = buildTree(ENTRIES);
    const filtered = new SearchIndex(isGeneratedPath);
    filtered.rebuildFrom(root);
    expect(filtered.size).toBe(3);
    expect(filtered.search("left-pad")).toEqual([]);
    expect(filtered.search("app").some((result) => result.path === "src/app.ts")).toBe(true);

    filtered.insert("node_modules/new.js");
    expect(filtered.search("new")).toEqual([]);

    const unfiltered = new SearchIndex();
    unfiltered.rebuildFrom(root);
    expect(unfiltered.size).toBe(ENTRIES.length);
    expect(unfiltered.search("left-pad").length).toBeGreaterThan(0);
  });
});

describe("settings", () => {
  it("defaults hideGeneratedPaths to off and preserves an stored on value", () => {
    expect(migrateSettings({}).hideGeneratedPaths).toBe(false);
    expect(DEFAULT_SETTINGS.hideGeneratedPaths).toBe(false);
    expect(migrateSettings({ hideGeneratedPaths: true }).hideGeneratedPaths).toBe(true);
    expect(migrateSettings({ hideGeneratedPaths: "yes" }).hideGeneratedPaths).toBe(false);
  });
});
