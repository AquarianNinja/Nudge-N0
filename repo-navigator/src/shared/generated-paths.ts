import type { DirectoryNode, TreeNode } from "./models.js";

/**
 * Built-in generated/vendor path patterns (spec/00 stretch, P20). Fixed list,
 * off by default; user-defined patterns are explicitly out of scope.
 */
const GENERATED_DIRECTORIES = new Set(["node_modules", "vendor", "dist", "build"]);

const GENERATED_FILE_NAMES = new Set([
  "package-lock.json",
  "npm-shrinkwrap.json",
  "yarn.lock",
  "pnpm-lock.yaml",
  "composer.lock",
  "Gemfile.lock",
  "poetry.lock",
  "Cargo.lock",
]);

const GENERATED_FILE_SUFFIXES = [".min.js", ".min.css"];

export function isGeneratedPath(path: string): boolean {
  const segments = path.split("/");
  for (const segment of segments) {
    if (GENERATED_DIRECTORIES.has(segment)) return true;
  }
  const name = segments[segments.length - 1] ?? "";
  if (GENERATED_FILE_NAMES.has(name)) return true;
  return GENERATED_FILE_SUFFIXES.some((suffix) => name.endsWith(suffix));
}

/**
 * Counts hidden top-level entries in the loaded tree: an entry that matches
 * counts once and its children are not descended into (they are hidden with
 * it). Children of visible directories are walked normally, so lazily loaded
 * folders contribute what has been loaded so far.
 */
export function countGeneratedPaths(root: DirectoryNode): number {
  let count = 0;
  const walk = (node: DirectoryNode | TreeNode): void => {
    const children = node.kind === "directory" ? node.children : [];
    for (const child of children) {
      if (isGeneratedPath(child.path)) {
        count += 1;
        continue;
      }
      if (child.kind === "directory") walk(child);
    }
  };
  walk(root);
  return count;
}
