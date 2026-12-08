import { sendRequest } from "../shared/messages.js";
import type { RouteContext } from "../shared/models.js";
import { getRefHint, getRepositoryName } from "./github/dom-adapter.js";
import { FeatureRegistry, RouteLifecycleManager, type Feature } from "./route-lifecycle.js";
import { sidebarFeature } from "./features/sidebar-feature.js";
import { treeFeature } from "./features/tree-feature.js";
import { prFeature } from "./features/pr-feature.js";
import { revealFeature } from "./features/reveal-feature.js";
import { copyPathFeature } from "./features/copy-path-feature.js";
import { permalinkFeature } from "./features/permalink-feature.js";
import { fileLinksFeature } from "./features/file-links-feature.js";
import { recentFilesFeature } from "./features/recent-files-feature.js";

export {};

async function main(): Promise<void> {
  const registry = new FeatureRegistry();
  registry.register(sidebarFeature);
  registry.register(treeFeature);
  registry.register(revealFeature);
  registry.register(copyPathFeature);
  registry.register(permalinkFeature);
  registry.register(fileLinksFeature);
  registry.register(recentFilesFeature);
  registry.register(prFeature);
  registry.register(treeStatusFeature);
  const manager = new RouteLifecycleManager(registry);
  let mountCount = 0;
  manager.onRouteChange((route: RouteContext) => {
    mountCount += 1;
    document.documentElement.dataset.repoNavigatorRoute = route.routeKey;
    document.documentElement.dataset.repoNavigatorMounts = String(mountCount);
  });
  manager.start();

  window.addEventListener("pagehide", () => manager.dispose(), { once: true });
}

const treeStatusFeature: Feature = {
  id: "fixture-tree-status",
  isApplicable(route) {
    return route.kind === "repo-root" || route.kind === "tree" || route.kind === "blob";
  },
  mount(ctx) {
    void fetchTree(ctx);
  },
};

async function fetchTree(ctx: { route: RouteContext; signal: AbortSignal }): Promise<void> {
  const [owner, repo] = getRepositoryName().split("/");
  if (!owner || !repo || owner === "unknown") return;
  const refHint = getRefHint();
  const response = await sendRequest({
    type: "GET_REPOSITORY_TREE",
    host: "github.com",
    owner,
    repo,
    refText: refHint && refHint !== "unknown" ? refHint : null,
  });
  if (ctx.signal.aborted) return;
  if (!response.ok && isContextInvalidated(response.error.message)) {
    cleanupOrphanedUi();
    return;
  }
  document.documentElement.dataset.repoNavigatorTree = response.ok
    ? `ok:${response.value.entries.length}`
    : `error-${response.error.code}`;
}

function isContextInvalidated(message: string): boolean {
  return (
    message.includes("Extension context invalidated") ||
    message.includes("receiving end does not exist") ||
    message.includes("message port closed")
  );
}

/** After the extension reloads or updates, old content scripts lose their connection: remove their traces. */
function cleanupOrphanedUi(): void {
  const root = document.documentElement;
  delete root.dataset.repoNavigatorRoute;
  delete root.dataset.repoNavigatorTree;
  document.querySelectorAll('[data-repo-navigator-ui="sidebar"]').forEach((node) => node.remove());
}

const root = document.documentElement;
if (root instanceof HTMLElement && !root.dataset.repoNavigatorContentScript) {
  root.dataset.repoNavigatorContentScript = "loaded";
  void main();
}
