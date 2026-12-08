import type { IncomingMessage, ServerResponse } from "node:http";
import http from "node:http";

export interface MockApi {
  url: string;
  close(): Promise<void>;
}

type Handler = (req: IncomingMessage, res: ServerResponse, body: string) => void;

const routes: { method: string; pattern: RegExp; handler: Handler }[] = [];

export function route(method: string, pattern: RegExp, handler: Handler): void {
  routes.push({ method, pattern, handler });
}

const LAZY_COMMIT_SHA = "cccccccccccccccccccccccccccccccccccccccc";
const LAZY_TREE_SHA = "d1d1d1d1d1d1d1d1d1d1d1d1d1d1d1d1d1d1d1d1";
const DOCS_TREE_SHA = "d2d2d2d2d2d2d2d2d2d2d2d2d2d2d2d2d2d2d2d2";

/**
 * Token validation (docs/api.md): one `GET /rate_limit`. Only the fixed
 * E2E credential authenticates; any other Bearer token is a 401.
 */
const E2E_GOOD_TOKEN = "good_token_good_token_good_token";
export { E2E_GOOD_TOKEN };
export const E2E_BAD_TOKEN = "bad_token_bad_token_bad_token";

route("GET", /^\/rate_limit$/, (req, res) => {
  const auth = req.headers.authorization ?? "";
  if (auth !== `Bearer ${E2E_GOOD_TOKEN}`) {
    res.writeHead(401, { "content-type": "application/json" });
    res.end(JSON.stringify({ message: "Bad credentials" }));
    return;
  }
  res.writeHead(200, {
    "content-type": "application/json",
    "x-ratelimit-limit": "5000",
    "x-ratelimit-remaining": "4999",
    "x-ratelimit-reset": "4102444800",
  });
  res.end(
    JSON.stringify({
      resources: {
        core: { limit: 5000, remaining: 4999, reset: 4102444800, used: 1 },
      },
      rate: { limit: 5000, remaining: 4999, reset: 4102444800, used: 1 },
    }),
  );
});

/** Repo-specific routes must be registered before the generic ones. */
route("GET", /^\/repos\/octocat\/lazy-repo$/, (_req, res) => {
  res.writeHead(200, { "content-type": "application/json" });
  res.end(
    JSON.stringify({
      default_branch: "main",
      full_name: "octocat/lazy-repo",
      private: false,
    }),
  );
});

route("GET", /^\/repos\/octocat\/lazy-repo\/git\/matching-refs\/heads\/.+$/, (_req, res) => {
  res.writeHead(200, { "content-type": "application/json" });
  res.end(
    JSON.stringify([{ ref: "refs/heads/main", object: { sha: LAZY_COMMIT_SHA, type: "commit" } }]),
  );
});

route(
  "GET",
  new RegExp(`^/repos/octocat/lazy-repo/git/commits/${LAZY_COMMIT_SHA}$`),
  (_req, res) => {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ sha: LAZY_COMMIT_SHA, tree: { sha: LAZY_TREE_SHA } }));
  },
);

route("GET", new RegExp(`^/repos/octocat/lazy-repo/git/trees/${LAZY_TREE_SHA}$`), (_req, res) => {
  res.writeHead(200, { "content-type": "application/json" });
  res.end(
    JSON.stringify({
      sha: LAZY_TREE_SHA,
      truncated: true,
      tree: [
        { path: "docs", mode: "040000", type: "tree", sha: DOCS_TREE_SHA },
        { path: "README.md", mode: "100644", type: "blob", sha: "b1", size: 12 },
      ],
    }),
  );
});

route("GET", new RegExp(`^/repos/octocat/lazy-repo/git/trees/${DOCS_TREE_SHA}$`), (_req, res) => {
  res.writeHead(200, { "content-type": "application/json" });
  res.end(
    JSON.stringify({
      sha: DOCS_TREE_SHA,
      truncated: false,
      tree: [
        { path: "guide.md", mode: "100644", type: "blob", sha: "d3", size: 40 },
        { path: "images", mode: "040000", type: "tree", sha: "d4" },
      ],
    }),
  );
});

route("GET", new RegExp(`^/repos/octocat/lazy-repo/git/trees/d4$`), (_req, res) => {
  res.writeHead(200, { "content-type": "application/json" });
  res.end(
    JSON.stringify({
      sha: "d4",
      truncated: false,
      tree: [{ path: "logo.png", mode: "100644", type: "blob", sha: "d5", size: 300 }],
    }),
  );
});

/** Deterministic repository metadata for fixture repositories. */
route("GET", /^\/repos\/([^/]+)\/([^/]+)$/, (_req, res) => {
  res.writeHead(200, { "content-type": "application/json" });
  res.end(
    JSON.stringify({
      default_branch: "main",
      full_name: "octocat/hello-world",
      private: false,
    }),
  );
});

const COMMIT_SHA = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
const TREE_SHA = "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb";

route("GET", /^\/repos\/([^/]+)\/([^/]+)\/git\/matching-refs\/heads\/([^/]+)$/, (_req, res) => {
  res.writeHead(200, { "content-type": "application/json" });
  res.end(
    JSON.stringify([{ ref: "refs/heads/main", object: { sha: COMMIT_SHA, type: "commit" } }]),
  );
});

route("GET", /^\/repos\/([^/]+)\/([^/]+)\/git\/matching-refs\/tags\/.+$/, (_req, res) => {
  res.writeHead(200, { "content-type": "application/json" });
  res.end(JSON.stringify([]));
});

route("GET", new RegExp(`^/repos/[^/]+/[^/]+/git/commits/${COMMIT_SHA}$`), (_req, res) => {
  res.writeHead(200, { "content-type": "application/json" });
  res.end(JSON.stringify({ sha: COMMIT_SHA, tree: { sha: TREE_SHA } }));
});

/**
 * Hostile-name repository (P17): file names that look like markup must render
 * as inert text in the sidebar. Repo-specific route, so it must precede the
 * generic tree route.
 */
const EVIL_NAMES = ["<img src=x onerror=window.__pwned=1>.ts", "&<>\"'.md", "<script>alert(1).txt"];

route("GET", new RegExp(`^/repos/octocat/evil/git/trees/${TREE_SHA}$`), (_req, res) => {
  res.writeHead(200, { "content-type": "application/json" });
  res.end(
    JSON.stringify({
      sha: TREE_SHA,
      truncated: false,
      tree: EVIL_NAMES.map((name, index) => ({
        path: name,
        mode: "100644",
        type: "blob",
        sha: `e${index}`,
        size: 10,
      })),
    }),
  );
});

route("GET", new RegExp(`^/repos/[^/]+/[^/]+/git/trees/${TREE_SHA}$`), (_req, res) => {
  res.writeHead(200, { "content-type": "application/json" });
  res.end(
    JSON.stringify({
      sha: TREE_SHA,
      truncated: false,
      tree: [
        { path: "src", mode: "040000", type: "tree", sha: "t1" },
        { path: "README.md", mode: "100644", type: "blob", sha: "b1", size: 12 },
        { path: "src/app.ts", mode: "100644", type: "blob", sha: "b2", size: 100 },
      ],
    }),
  );
});

/** Pull-request changed files: PR 42 (small, all statuses) and PR 43 (truncated). */
const PR42_FILES = [
  { filename: "src/app.ts", status: "modified", additions: 10, deletions: 2 },
  { filename: "src/new-feature.ts", status: "added", additions: 40, deletions: 0 },
  { filename: "src/legacy.ts", status: "removed", additions: 0, deletions: 25 },
  {
    filename: "docs/guide.md",
    status: "renamed",
    previous_filename: "docs/old-guide.md",
    additions: 5,
    deletions: 5,
  },
  { filename: "README.md", status: "modified", additions: 3, deletions: 1 },
];

const PR43_FILES = Array.from({ length: 3000 }, (_unused, index) => ({
  filename: `dir${Math.floor(index / 50)}/file${index}.ts`,
  status: "modified",
  additions: 1,
  deletions: 1,
}));

function servePrFiles(
  res: ServerResponse,
  allFiles: typeof PR42_FILES,
  req: IncomingMessage,
): void {
  const url = new URL(req.url ?? "/", "http://127.0.0.1");
  const page = Math.max(1, Number.parseInt(url.searchParams.get("page") ?? "1", 10) || 1);
  const perPage = Math.max(
    1,
    Number.parseInt(url.searchParams.get("per_page") ?? "100", 10) || 100,
  );
  const slice = allFiles.slice((page - 1) * perPage, page * perPage);
  const headers: Record<string, string | number> = { "content-type": "application/json" };
  if (page * perPage < allFiles.length) {
    headers.Link = `<${url.pathname}?per_page=${perPage}&page=${page + 1}>; rel="next"`;
  }
  res.writeHead(200, headers);
  res.end(JSON.stringify(slice));
}

route("GET", /^\/repos\/octocat\/hello-world\/pulls\/42\/files$/, (req, res) => {
  servePrFiles(res, PR42_FILES, req);
});

route("GET", /^\/repos\/octocat\/hello-world\/pulls\/43\/files$/, (req, res) => {
  servePrFiles(res, PR43_FILES, req);
});

export async function startMockApi(port = 4545): Promise<MockApi> {
  const server = http.createServer((req, res) => {
    const chunks: Buffer[] = [];
    req.on("data", (chunk: Buffer) => chunks.push(chunk));
    req.on("end", () => {
      const body = Buffer.concat(chunks).toString("utf8");
      const url = new URL(req.url ?? "/", `http://127.0.0.1:${port}`);
      for (const r of routes) {
        if (r.method === req.method && r.pattern.test(url.pathname)) {
          r.handler(req, res, body);
          return;
        }
      }
      res.writeHead(404, { "content-type": "application/json" });
      res.end(JSON.stringify({ message: "mock-api: no route" }));
    });
  });
  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, "127.0.0.1", () => resolve());
  });
  return {
    url: `http://127.0.0.1:${port}`,
    close: () =>
      new Promise<void>((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()));
      }),
  };
}
