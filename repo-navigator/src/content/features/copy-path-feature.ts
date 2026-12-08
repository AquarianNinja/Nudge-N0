/**
 * Copy repository-relative path (spec/06). Clipboard writes happen inside the
 * click gesture through navigator.clipboard (no clipboard permission) and the
 * outcome is announced through the sidebar's aria-live region.
 */
import type { Feature, FeatureContext } from "../route-lifecycle.js";
import { el } from "../dom.js";
import { whenTreeReady } from "./tree-feature.js";
import { getSidebarShell } from "./sidebar-feature.js";

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

async function mountCopyPath(ctx: FeatureContext): Promise<void> {
  const handle = await whenTreeReady(ctx.signal);
  if (!handle || !handle.filePath) return;
  const path = handle.filePath;

  const button = el(
    "button",
    {
      type: "button",
      "data-testid": "copy-path",
      onclick: () => {
        void (async () => {
          const ok = await copyText(path);
          getSidebarShell()?.announce(ok ? `Copied path ${path}` : "Couldn't copy the path");
        })();
      },
    },
    ["Copy path"],
  );
  handle.toolbar.append(button);
  if (ctx.signal.aborted) button.remove();
}

export const copyPathFeature: Feature = {
  id: "copy-path",
  isApplicable(route) {
    return route.kind === "blob";
  },
  mount(ctx) {
    void mountCopyPath(ctx);
  },
};
