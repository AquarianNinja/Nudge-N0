/**
 * Domain types (spec/04). API DTOs live in background code and never here.
 */

export interface RepositoryIdentity {
  host: string;
  owner: string;
  repo: string;
}

export interface ResolvedRef {
  kind: "branch" | "tag" | "sha";
  /** Display name: branch/tag name, or the SHA itself. */
  name: string;
  commitSha: string;
  treeSha: string;
}

export type TreeEntryType = "file" | "directory" | "submodule" | "symlink";

export interface TreeEntry {
  path: string;
  type: TreeEntryType;
  /** Git object SHA; present for directories (needed for lazy loads). */
  sha?: string;
  size?: number | null;
  /** Submodule URL, when known. */
  url?: string | null;
}

export interface DirectoryNode {
  kind: "directory";
  name: string;
  path: string;
  children: TreeNode[];
  /** Subtree SHA for lazy loading; absent when unknown. */
  treeSha?: string;
  /** True when this directory's children are not loaded yet. */
  lazy: boolean;
}

export interface FileNode {
  kind: "file";
  name: string;
  path: string;
  size?: number | null;
}

export interface SubmoduleNode {
  kind: "submodule";
  name: string;
  path: string;
  url?: string | null;
}

export interface SymlinkNode {
  kind: "symlink";
  name: string;
  path: string;
  /** Target path the symlink points at, when known. */
  target?: string | null;
}

export type TreeNode = DirectoryNode | FileNode | SubmoduleNode | SymlinkNode;

export type PullRequestFileStatus =
  "added" | "removed" | "modified" | "renamed" | "copied" | "changed" | "unchanged";

export interface PullRequestFile {
  path: string;
  /** For renames and copies: the previous path. */
  previousPath?: string | null;
  status: PullRequestFileStatus;
  additions: number;
  deletions: number;
}

export type RouteKind = "repo-root" | "tree" | "blob" | "commit" | "pull-request";

export interface RouteContext {
  /** Stable identity for remount decisions (host/owner/repo/kind/ref/path). */
  routeKey: string;
  kind: RouteKind;
  identity: RepositoryIdentity;
  /** Raw ref text from the URL; unresolved. Null when the route has no ref. */
  refText: string | null;
  /** Blob path for file routes. */
  filePath: string | null;
  /** Pull-request number for PR routes. */
  pullNumber: number | null;
}

/** Tree payload returned by the worker. */
export interface TreeResponse {
  mode: "complete" | "lazy";
  treeSha: string;
  ref: ResolvedRef;
  entries: TreeEntry[];
}

/** Rate-limit status the worker may expose to untrusted contexts. */
export interface WorkerStatus {
  rateLimit: {
    limit: number | null;
    remaining: number | null;
    /** UTC epoch seconds, from the documented header. */
    resetAtEpochSeconds: number | null;
  } | null;
  tokenConfigured: boolean;
}
