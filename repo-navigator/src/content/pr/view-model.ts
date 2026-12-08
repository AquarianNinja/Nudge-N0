import type { PullRequestFile, PullRequestFileStatus } from "../../shared/models.js";

export interface PrFileRow {
  kind: "file";
  path: string;
  name: string;
  status: PullRequestFileStatus;
  additions: number;
  deletions: number;
  previousPath: string | null;
}

export interface PrDirRow {
  kind: "directory";
  path: string;
  name: string;
  children: PrRow[];
  additions: number;
  deletions: number;
  fileCount: number;
}

export type PrRow = PrFileRow | PrDirRow;

export interface PrTree {
  root: PrDirRow;
  totals: { files: number; additions: number; deletions: number };
}

function nameOf(path: string): string {
  return path.slice(path.lastIndexOf("/") + 1);
}

function compareRows(a: PrRow, b: PrRow): number {
  if (a.kind !== b.kind) return a.kind === "directory" ? -1 : 1;
  return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
}

/**
 * Builds a directory hierarchy from the flat PR file list, accumulating
 * additions/deletions/file counts into every ancestor folder.
 */
export function buildPrTree(files: PullRequestFile[]): PrTree {
  const root: PrDirRow = {
    kind: "directory",
    path: "",
    name: "",
    children: [],
    additions: 0,
    deletions: 0,
    fileCount: 0,
  };

  const ensureDir = (path: string): PrDirRow => {
    if (path === "") return root;
    const existing = root.children.find(
      (child) => child.kind === "directory" && child.path === path,
    );
    if (existing && existing.kind === "directory") return existing;
    const slash = path.lastIndexOf("/");
    const parent = ensureDir(slash === -1 ? "" : path.slice(0, slash));
    const dir: PrDirRow = {
      kind: "directory",
      path,
      name: nameOf(path),
      children: [],
      additions: 0,
      deletions: 0,
      fileCount: 0,
    };
    parent.children.push(dir);
    return dir;
  };

  for (const file of files) {
    const slash = file.path.lastIndexOf("/");
    const parent = ensureDir(slash === -1 ? "" : file.path.slice(0, slash));
    parent.children.push({
      kind: "file",
      path: file.path,
      name: nameOf(file.path),
      status: file.status,
      additions: file.additions,
      deletions: file.deletions,
      previousPath: file.previousPath ?? null,
    });
  }

  const rollup = (dir: PrDirRow): void => {
    for (const child of dir.children) {
      if (child.kind === "directory") {
        rollup(child);
        dir.additions += child.additions;
        dir.deletions += child.deletions;
        dir.fileCount += child.fileCount;
      } else {
        dir.additions += child.additions;
        dir.deletions += child.deletions;
        dir.fileCount += 1;
      }
    }
    dir.children.sort(compareRows);
  };
  rollup(root);

  return {
    root,
    totals: {
      files: root.fileCount,
      additions: root.additions,
      deletions: root.deletions,
    },
  };
}
