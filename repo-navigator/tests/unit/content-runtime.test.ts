import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  getMainContentContainer,
  getOwnerName,
  getRefHint,
  getRepositoryName,
} from "../../src/content/github/dom-adapter";
import { parseRoute } from "../../src/content/github/route-parser";
import { FeatureRegistry, RouteLifecycleManager } from "../../src/content/route-lifecycle";

function routeOf(path: string) {
  return parseRoute(new URL(`https://github.com${path}`));
}

describe("route parser", () => {
  it("parses a repository root", () => {
    expect(routeOf("/octocat/hello-world")).toMatchObject({
      kind: "repo-root",
      identity: { host: "github.com", owner: "octocat", repo: "hello-world" },
      refText: null,
    });
  });

  it("parses tree and blob routes with unresolved ref text", () => {
    const tree = routeOf("/octocat/hello-world/tree/feature/foo/src/app.ts");
    expect(tree?.kind).toBe("tree");
    expect(tree?.refText).toBe("feature/foo/src/app.ts");
    const blob = routeOf("/octocat/hello-world/blob/main/README.md");
    expect(blob?.kind).toBe("blob");
    expect(blob?.refText).toBe("main/README.md");
  });

  it("parses commit routes", () => {
    expect(routeOf("/octocat/hello-world/commit/abc123")).toMatchObject({
      kind: "commit",
      refText: "abc123",
    });
  });

  it("parses pull-request routes", () => {
    expect(routeOf("/octocat/hello-world/pull/42")).toMatchObject({
      kind: "pull-request",
      pullNumber: 42,
      refText: null,
    });
  });

  it("returns null for unsupported routes and other hosts", () => {
    expect(routeOf("/octocat/hello-world/wiki")).toBeNull();
    expect(routeOf("/")).toBeNull();
    expect(parseRoute(new URL("https://example.com/octocat/hello-world"))).toBeNull();
  });

  it("decodes percent-encoded path segments", () => {
    expect(routeOf("/octocat/hello-world/tree/feature%2Ffoo/README.md")?.refText).toBe(
      "feature/foo/README.md",
    );
  });

  it("builds a stable routeKey that changes when the route changes", () => {
    const a = routeOf("/octocat/hello-world/tree/main/src");
    const b = routeOf("/octocat/hello-world/tree/main/src");
    const c = routeOf("/octocat/hello-world/tree/main/lib");
    expect(a?.routeKey).toBe(b?.routeKey);
    expect(a?.routeKey).not.toBe(c?.routeKey);
  });
});

describe("dom adapter", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  it("returns unknown when no selectors match", () => {
    expect(getOwnerName()).toBe("unknown");
    expect(getRepositoryName()).toBe("unknown");
    expect(getRefHint()).toBeNull();
  });

  it("reads fixture hints", () => {
    document.body.innerHTML = `
      <span data-fixture="repo-name">octocat/hello-world</span>
      <span data-fixture="ref-hint">main</span>`;
    expect(getRepositoryName()).toBe("octocat/hello-world");
    expect(getRefHint()).toBe("main");
    expect(getMainContentContainer().tagName).toBe("BODY");
  });
});

describe("route lifecycle", () => {
  function makeManager(hrefState: { value: string }, mounts: string[]) {
    const registry = new FeatureRegistry();
    registry.register({
      id: "counter",
      isApplicable: () => true,
      mount: ({ route, signal }) => {
        mounts.push(route.routeKey);
        signal.addEventListener("abort", () => mounts.push(`abort:${route.routeKey}`));
      },
    });
    const observerTargets: Node[] = [];
    const manager = new RouteLifecycleManager(registry, {
      href: () => hrefState.value,
      observe: (target) => observerTargets.push(target),
    });
    return { manager, observerTargets };
  }

  it("mounts once per distinct routeKey and aborts the previous mount", async () => {
    vi.useFakeTimers();
    const href = { value: "https://github.com/octocat/hello-world" };
    const mounts: string[] = [];
    const { manager } = makeManager(href, mounts);
    manager.start();
    expect(mounts).toEqual(["repo-root:octocat/hello-world"]);

    href.value = "https://github.com/octocat/hello-world/tree/main/src";
    window.dispatchEvent(new Event("popstate"));
    await vi.advanceTimersByTimeAsync(150);
    expect(mounts).toEqual([
      "repo-root:octocat/hello-world",
      "abort:repo-root:octocat/hello-world",
      "tree:octocat/hello-world/main/src",
    ]);

    href.value = "https://github.com/octocat/hello-world/tree/main/src";
    window.dispatchEvent(new Event("popstate"));
    await vi.advanceTimersByTimeAsync(150);
    expect(mounts).toHaveLength(3);

    href.value = "https://github.com/octocat/hello-world/blob/main/README.md";
    window.dispatchEvent(new Event("popstate"));
    await vi.advanceTimersByTimeAsync(150);
    expect(mounts).toHaveLength(5);
    vi.useRealTimers();
  });

  it("keeps exactly one observer across many navigations", async () => {
    vi.useFakeTimers();
    const href = { value: "https://github.com/octocat/hello-world" };
    const mounts: string[] = [];
    const { manager, observerTargets } = makeManager(href, mounts);
    manager.start();
    for (let i = 0; i < 20; i++) {
      href.value = `https://github.com/octocat/hello-world/tree/main/dir${i}`;
      window.dispatchEvent(new Event("popstate"));
      await vi.advanceTimersByTimeAsync(150);
    }
    expect(observerTargets).toHaveLength(1);
    const mountKeys = mounts.filter((entry) => !entry.startsWith("abort:"));
    expect(mountKeys).toHaveLength(21);
    vi.useRealTimers();
  });

  it("supports startup on an already-open route", () => {
    const href = { value: "https://github.com/octocat/hello-world/blob/main/README.md" };
    const mounts: string[] = [];
    const { manager } = makeManager(href, mounts);
    manager.start();
    expect(mounts).toEqual(["blob:octocat/hello-world/main/README.md"]);
  });
});
