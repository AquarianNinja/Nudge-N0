/**
 * Copy permalink (spec/06): a blob URL pinned to the resolved commit SHA
 * (URL form verified in docs/api.md, 2026-12-08). The commit SHA comes from
 * the tree the tree-feature already resolved; no extra request is made.
 */
import type { Feature, FeatureContext } from "../route-lifecycle.js";
import { el } from "../dom.js";
import { whenTreeReady } from "./tree-feature.js";
import { getSidebarShell } from "./sidebar-feature.js";
import { blobUrl } from "../tree/urls.js";

async function mountPermalink(ctx: FeatureContext): Promise<void> {
  const handle = await whenTreeReady(ctx.signal);
  if (!handle || !handle.filePath) return;
  const commitSha = handle.ref.commitSha;
  if (!commitSha) return;
  const permalink = blobUrl(handle.identity, commitSha, handle.filePath);

  const button = el(
    "button",
    {
      type: "button",
      "data-testid": "copy-permalink",
      onclick: () => {
        void (async () => {
          try {
            await navigator.clipboard.writeText(permalink);
            getSidebarShell()?.announce("Copied commit-pinned permalink");
          } catch {
            getSidebarShell()?.announce("Couldn't copy the permalink");
          }
        })();
      },
    },
    ["Copy permalink"],
  );
  handle.toolbar.append(button);
  if (ctx.signal.aborted) button.remove();
}

export const permalinkFeature: Feature = {
  id: "copy-permalink",
  isApplicable(route) {
    return route.kind === "blob";
  },
  mount(ctx) {
    void mountPermalink(ctx);
  },
};
