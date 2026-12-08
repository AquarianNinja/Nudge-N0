/**
 * Recent files per repository (spec/06): local-only, bounded, clearable from
 * the options page. Blob visits are recorded; the list renders above the
 * tree area and links back to the files.
 */
import type { Feature, FeatureContext } from "../route-lifecycle.js";
import { el } from "../dom.js";
import { whenTreeReady } from "./tree-feature.js";
import { getSidebarShell } from "./sidebar-feature.js";
import { blobUrl } from "../tree/urls.js";
import { loadSettings } from "../settings-reader.js";
import {
  defaultRecentFilesArea,
  getRecentFiles,
  recordRecentFile,
  repoKeyOf,
  type RecentFileEntry,
} from "../../shared/recent-files.js";

const MAX_LIST_ITEMS = 10;

function renderList(
  container: HTMLElement,
  entries: RecentFileEntry[],
  refName: string,
  identity: Parameters<typeof blobUrl>[0],
): void {
  container.replaceChildren();
  if (entries.length === 0) return;
  const heading = el("div", { class: "recent-heading" }, ["Recent files"]);
  const list = el("ul", { class: "recent-list", "data-testid": "recent-files" });
  list.setAttribute("aria-label", "Recently viewed files");
  for (const entry of entries.slice(0, MAX_LIST_ITEMS)) {
    const item = el("li", {});
    const anchor = el(
      "a",
      {
        href: blobUrl(identity, refName, entry.path),
        "data-path": entry.path,
      },
      [entry.path],
    );
    item.append(anchor);
    list.append(item);
  }
  container.append(heading, list);
}

async function mountRecentFiles(ctx: FeatureContext): Promise<void> {
  const settings = await loadSettings();
  if (ctx.signal.aborted || !settings.recentFilesEnabled) return;
  const area = defaultRecentFilesArea();
  if (!area) return;
  const { identity } = ctx.route;
  const repoKey = repoKeyOf(identity.host, identity.owner, identity.repo);

  const handle = await whenTreeReady(ctx.signal);
  if (!handle) return;

  if (handle.filePath) {
    await recordRecentFile(area, repoKey, handle.filePath);
  }
  const entries = await getRecentFiles(area, repoKey);
  if (ctx.signal.aborted) return;

  const container = el("div", { class: "recent-files" });
  renderList(container, entries, handle.ref.name, identity);
  getSidebarShell()?.contentRoot.append(container);
  if (ctx.signal.aborted) container.remove();
}

export const recentFilesFeature: Feature = {
  id: "recent-files",
  isApplicable(route) {
    return route.kind === "repo-root" || route.kind === "tree" || route.kind === "blob";
  },
  mount(ctx) {
    void mountRecentFiles(ctx);
  },
};
