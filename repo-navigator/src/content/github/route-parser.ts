import type { RouteContext, RouteKind } from "../../shared/models.js";

function routeKeyOf(kind: RouteKind, identity: string, rest: string): string {
  return rest.length > 0 ? `${kind}:${identity}/${rest}` : `${kind}:${identity}`;
}

/**
 * Parses a github.com URL into a RouteContext. Ref text stays unresolved:
 * the worker resolves it per D5. Returns null for unsupported routes.
 */
export function parseRoute(url: URL): RouteContext | null {
  if (url.hostname !== "github.com") return null;
  const segments = url.pathname.split("/").filter((segment) => segment.length > 0);
  if (segments.length < 2) return null;
  const [owner, repo, third, ...rest] = segments;
  if (!owner || !repo) return null;
  const identity = { host: "github.com", owner, repo };
  const identityKey = `${owner}/${repo}`;

  if (third === undefined) {
    return {
      routeKey: routeKeyOf("repo-root", identityKey, ""),
      kind: "repo-root",
      identity,
      refText: null,
      filePath: null,
      pullNumber: null,
    };
  }

  switch (third) {
    case "tree":
    case "blob": {
      const tail = rest.filter((segment) => segment.length > 0);
      if (tail.length === 0) return null;
      const kind: RouteKind = third === "tree" ? "tree" : "blob";
      const refText = tail.map((segment) => safeDecode(segment)).join("/");
      return {
        routeKey: routeKeyOf(kind, identityKey, tail.join("/")),
        kind,
        identity,
        refText,
        filePath: null,
        pullNumber: null,
      };
    }
    case "commit": {
      const sha = rest[0];
      if (!sha) return null;
      return {
        routeKey: routeKeyOf("commit", identityKey, sha),
        kind: "commit",
        identity,
        refText: safeDecode(sha),
        filePath: null,
        pullNumber: null,
      };
    }
    case "pull": {
      const number = Number(rest[0]);
      if (!Number.isInteger(number) || number <= 0) return null;
      return {
        routeKey: routeKeyOf("pull-request", identityKey, rest.join("/")),
        kind: "pull-request",
        identity,
        refText: null,
        filePath: null,
        pullNumber: number,
      };
    }
    default:
      return null;
  }
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}
