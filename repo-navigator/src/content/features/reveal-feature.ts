/**
 * Reveal current file (spec/06 feature modules): own id, predicate, mount,
 * and cleanup. Auto-reveals the current blob, exposes the toolbar button,
 * and installs the configurable shortcut.
 */
import type { Feature, FeatureContext } from "../route-lifecycle.js";
import { el } from "../dom.js";
import { whenTreeReady } from "./tree-feature.js";
import { whenSidebarShell } from "./sidebar-feature.js";
import { installShortcut } from "../sidebar/shortcuts.js";
import { loadSettings } from "../settings-reader.js";

async function mountReveal(ctx: FeatureContext): Promise<void> {
  const handle = await whenTreeReady(ctx.signal);
  if (!handle) return;
  const shell = await whenSidebarShell();
  if (!shell || ctx.signal.aborted) return;

  const settings = await loadSettings();
  if (ctx.signal.aborted) return;

  handle.toolbar.append(
    el(
      "button",
      {
        type: "button",
        "data-testid": "reveal-current-file",
        onclick: () => {
          const current = handle.highlightedPath();
          if (current) handle.reveal(current, true);
        },
      },
      ["Reveal current file"],
    ),
  );

  if (settings.autoRevealCurrentFile && handle.filePath) {
    handle.reveal(handle.filePath, false);
  }

  const removeShortcut = installShortcut(settings.keyboardShortcuts.revealCurrentFile, () => {
    const current = handle.highlightedPath();
    if (current) handle.reveal(current, true);
    else shell.announce("No file is selected in the tree");
  });
  ctx.signal.addEventListener("abort", removeShortcut, { once: true });
}

export const revealFeature: Feature = {
  id: "reveal-current-file",
  isApplicable(route) {
    return route.kind === "blob";
  },
  mount(ctx) {
    void mountReveal(ctx);
  },
};
