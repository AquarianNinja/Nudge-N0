import type {
  DirectoryNode,
  FileNode,
  SymlinkNode,
  SubmoduleNode,
  TreeEntry,
  TreeNode,
} from "../../shared/models.js";
import { isGeneratedPath } from "../../shared/generated-paths.js";

export type TreeKind = "directory" | "file" | "submodule" | "symlink";

export interface FlatRow {
  node: TreeNode;
  depth: number;
  /** 1-based level for aria-level. */
  level: number;
  /** Total siblings (for aria-setsize). */
  setSize: number;
  /** 1-based sibling index (for aria-posinset). */
  posInSet: number;
  hasChildren: boolean;
  expanded: boolean;
}

export function buildTree(entries: TreeEntry[]): DirectoryNode {
  const root: DirectoryNode = { kind: "directory", name: "", path: "", children: [], lazy: false };
  const directories = new Map<string, DirectoryNode>([["", root]]);

  const ensureDirectory = (path: string): DirectoryNode => {
    const existing = directories.get(path);
    if (existing) return existing;
    const slash = path.lastIndexOf("/");
    const parentPath = slash === -1 ? "" : path.slice(0, slash);
    const name = slash === -1 ? path : path.slice(slash + 1);
    const parent = ensureDirectory(parentPath);
    const node: DirectoryNode = { kind: "directory", name, path, children: [], lazy: false };
    parent.children.push(node);
    directories.set(path, node);
    return node;
  };

  for (const entry of entries) {
    const slash = entry.path.lastIndexOf("/");
    const parentPath = slash === -1 ? "" : entry.path.slice(0, slash);
    const name = slash === -1 ? entry.path : entry.path.slice(slash + 1);
    const parent = ensureDirectory(parentPath);
    if (entry.type === "directory") {
      const node = ensureDirectory(entry.path);
      if (entry.sha) node.treeSha = entry.sha;
      continue;
    }
    let node: FileNode | SubmoduleNode | SymlinkNode;
    if (entry.type === "submodule") {
      node = { kind: "submodule", name, path: entry.path, url: entry.url ?? null };
    } else if (entry.type === "symlink") {
      node = { kind: "symlink", name, path: entry.path, target: null };
    } else {
      node = { kind: "file", name, path: entry.path, size: entry.size ?? null };
    }
    parent.children.push(node);
  }

  sortTree(root);
  return root;
}

function sortTree(node: DirectoryNode): void {
  node.children.sort((a, b) => {
    if (a.kind !== b.kind) {
      if (a.kind === "directory") return -1;
      if (b.kind === "directory") return 1;
    }
    return a.name.localeCompare(b.name, undefined, { sensitivity: "base" });
  });
  for (const child of node.children) {
    if (child.kind === "directory") sortTree(child);
  }
}

function isVisible(node: TreeNode, showDotFiles: boolean): boolean {
  return showDotFiles || !node.name.startsWith(".");
}

export function flattenVisible(
  root: DirectoryNode,
  options: { showDotFiles: boolean; expanded: Set<string>; hideGenerated?: boolean },
): FlatRow[] {
  const rows: FlatRow[] = [];
  const walk = (node: DirectoryNode, depth: number, level: number): void => {
    const visibleChildren = node.children.filter(
      (child) =>
        isVisible(child, options.showDotFiles) &&
        !(options.hideGenerated && isGeneratedPath(child.path)),
    );
    for (let i = 0; i < visibleChildren.length; i++) {
      const child: TreeNode = visibleChildren[i]!;
      const expanded = child.kind === "directory" && options.expanded.has(child.path);
      rows.push({
        node: child,
        depth,
        level,
        setSize: visibleChildren.length,
        posInSet: i + 1,
        hasChildren: child.kind === "directory",
        expanded,
      });
      if (expanded) walk(child, depth + 1, level + 1);
    }
  };
  walk(root, 0, 1);
  return rows;
}

export function findNode(root: DirectoryNode, path: string): TreeNode | null {
  if (path === "") return root;
  let current: DirectoryNode = root;
  const segments = path.split("/");
  for (let i = 0; i < segments.length; i++) {
    const child = current.children.find((candidate) => candidate.name === segments[i]);
    if (!child) return null;
    if (i === segments.length - 1) return child;
    if (child.kind !== "directory") return null;
    current = child;
  }
  return current;
}

/** Replaces a lazy directory's children with freshly loaded entries. */
export function mergeLazyChildren(
  root: DirectoryNode,
  directoryPath: string,
  entries: TreeEntry[],
  lazyMode: boolean,
): boolean {
  const node = findNode(root, directoryPath);
  if (!node || node.kind !== "directory") return false;
  const ensureDirectory = (path: string): DirectoryNode => {
    const existing = findNodeIn(node, path);
    if (existing) return existing;
    const slash = path.lastIndexOf("/");
    const parentPath = slash === -1 ? directoryPath : path.slice(0, slash);
    const name = slash === -1 ? path : path.slice(slash + 1);
    const parent = ensureDirectory(parentPath);
    const created: DirectoryNode = { kind: "directory", name, path, children: [], lazy: false };
    parent.children.push(created);
    return created;
  };
  for (const entry of entries) {
    const childPath = directoryPath === "" ? entry.path : `${directoryPath}/${entry.path}`;
    const slash = entry.path.lastIndexOf("/");
    const name = slash === -1 ? entry.path : entry.path.slice(slash + 1);
    if (entry.type === "directory") {
      const dir = ensureDirectory(childPath);
      if (entry.sha) dir.treeSha = entry.sha;
      dir.lazy = lazyMode;
      continue;
    }
    if (entry.type === "submodule") {
      node.children.push({ kind: "submodule", name, path: childPath, url: entry.url ?? null });
    } else if (entry.type === "symlink") {
      node.children.push({ kind: "symlink", name, path: childPath, target: null });
    } else {
      node.children.push({ kind: "file", name, path: childPath, size: entry.size ?? null });
    }
  }
  node.lazy = false;
  sortTree(node);
  return true;
}

function findNodeIn(start: DirectoryNode, path: string): DirectoryNode | null {
  if (path === start.path) return start;
  let current: DirectoryNode = start;
  const relative = path === "" ? [] : path.replace(`${start.path}/`, "").split("/");
  for (const segment of relative) {
    const child = current.children.find(
      (candidate) => candidate.name === segment && candidate.kind === "directory",
    );
    if (!child || child.kind !== "directory") return null;
    current = child;
  }
  return current;
}

/** Marks every directory lazy (used when the root tree arrives in lazy mode). */
export function markLazy(root: DirectoryNode, exceptPaths: Set<string>): void {
  const walk = (node: DirectoryNode): void => {
    for (const child of node.children) {
      if (child.kind !== "directory") continue;
      if (!exceptPaths.has(child.path)) {
        child.lazy = true;
        continue;
      }
      walk(child);
    }
  };
  walk(root);
}
