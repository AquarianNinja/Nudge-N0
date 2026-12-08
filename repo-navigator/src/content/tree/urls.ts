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

/**
 * File views verified in docs/api.md (2026-12-08): raw, blame, and history
 * use the same `{view}/{ref}/{path}` shape as blob URLs.
 */
function fileViewUrl(
  identity: RepositoryIdentity,
  refName: string,
  path: string,
  view: "raw" | "blame" | "commits",
): string {
  return `https://github.com/${encodeURIComponent(identity.owner)}/${encodeURIComponent(
    identity.repo,
  )}/${view}/${encodeSegments(refName)}/${encodeSegments(path)}`;
}

export function rawUrl(identity: RepositoryIdentity, refName: string, path: string): string {
  return fileViewUrl(identity, refName, path, "raw");
}

export function blameUrl(identity: RepositoryIdentity, refName: string, path: string): string {
  return fileViewUrl(identity, refName, path, "blame");
}

export function historyUrl(identity: RepositoryIdentity, refName: string, path: string): string {
  return fileViewUrl(identity, refName, path, "commits");
}

/**
 * URL-scheme injection guard (spec/07): API-provided URLs (for example
 * submodule links) are used only when they are https: on github.com; anything
 * else (javascript:, data:, http:, another host) falls back to the built URL.
 */
export function safeExternalUrl(candidate: string, fallback: string): string {
  try {
    const url = new URL(candidate);
    if (url.protocol === "https:" && url.hostname === "github.com") return url.href;
  } catch {
    /* fall through to the fallback */
  }
  return fallback;
}

/** The file path on a blob route: the URL ref text minus the resolved ref. */
export function currentFilePath(refText: string, refName: string): string | null {
  if (refText === refName) return null;
  if (refText.startsWith(`${refName}/`)) return refText.slice(refName.length + 1);
  return null;
}
