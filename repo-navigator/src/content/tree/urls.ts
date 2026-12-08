import type { RepositoryIdentity } from "../../shared/models.js";

function encodeSegments(path: string): string {
  return path
    .split("/")
    .filter((segment) => segment.length > 0)
    .map((segment) => encodeURIComponent(segment))
    .join("/");
}

/**
 * Builds GitHub URLs from validated parts with per-segment encoding. The
 * origin is fixed, so no URL-scheme injection is possible.
 */
export function treeUrl(identity: RepositoryIdentity, refName: string, path: string): string {
  return `https://github.com/${encodeURIComponent(identity.owner)}/${encodeURIComponent(
    identity.repo,
  )}/tree/${encodeSegments(refName)}/${encodeSegments(path)}`;
}

export function blobUrl(identity: RepositoryIdentity, refName: string, path: string): string {
  return `https://github.com/${encodeURIComponent(identity.owner)}/${encodeURIComponent(
    identity.repo,
  )}/blob/${encodeSegments(refName)}/${encodeSegments(path)}`;
}

export function subtreeUrl(identity: RepositoryIdentity, refName: string, path: string): string {
  return path === ""
    ? `https://github.com/${encodeURIComponent(identity.owner)}/${encodeURIComponent(
        identity.repo,
      )}/tree/${encodeSegments(refName)}`
    : treeUrl(identity, refName, path);
}

/** The file path on a blob route: the URL ref text minus the resolved ref. */
export function currentFilePath(refText: string, refName: string): string | null {
  if (refText === refName) return null;
  if (refText.startsWith(`${refName}/`)) return refText.slice(refName.length + 1);
  return null;
}
