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
