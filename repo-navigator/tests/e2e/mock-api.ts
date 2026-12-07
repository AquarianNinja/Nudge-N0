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
