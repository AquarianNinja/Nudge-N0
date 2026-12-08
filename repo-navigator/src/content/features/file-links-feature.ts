/**
 * Open raw, blame, or history on GitHub (spec/06): verified URL forms only
 * (docs/api.md, checked 2026-12-08). Regular links so they open in a new tab
 * without any additional permission.
 */
import type { Feature, FeatureContext } from "../route-lifecycle.js";
import { el } from "../dom.js";
import { whenTreeReady } from "./tree-feature.js";
import { blameUrl, historyUrl, rawUrl } from "../tree/urls.js";

async function mountFileLinks(ctx: FeatureContext): Promise<void> {
  const handle = await whenTreeReady(ctx.signal);
  if (!handle || !handle.filePath) return;
  const { identity, filePath } = handle;
  const refName = handle.ref.name;

  const link = (view: string, href: string): HTMLAnchorElement =>
    el(
      "a",
      {
        href,
        target: "_blank",
        rel: "noreferrer noopener",
        "data-testid": `open-${view}`,
      },
      [view.charAt(0).toUpperCase() + view.slice(1)],
    ) as HTMLAnchorElement;

  const container = el("span", { class: "file-links" });
  container.append(
    link("raw", rawUrl(identity, refName, filePath)),
    link("blame", blameUrl(identity, refName, filePath)),
    link("history", historyUrl(identity, refName, filePath)),
  );
  handle.toolbar.append(container);
  if (ctx.signal.aborted) container.remove();
}

export const fileLinksFeature: Feature = {
  id: "raw-blame-history",
  isApplicable(route) {
    return route.kind === "blob";
  },
  mount(ctx) {
    void mountFileLinks(ctx);
  },
};
