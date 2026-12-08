import type { Feature, FeatureContext } from "../route-lifecycle.js";
import { getRepositoryName } from "../github/dom-adapter.js";
import { loadSettings, saveSettingsPatch, subscribeToSettings } from "../settings-reader.js";
import { sendRequest } from "../../shared/messages.js";
import { createSidebarShell, SIDEBAR_HOST_ID, type SidebarShell } from "../sidebar/shell.js";
import { installShortcut } from "../sidebar/shortcuts.js";

let shell: SidebarShell | null = null;
let removeShortcut: (() => void) | null = null;
let removeSettingsSubscription: (() => void) | null = null;
const shellWaiters: Array<(value: SidebarShell) => void> = [];

export function whenSidebarShell(): Promise<SidebarShell> {
  if (shell) return Promise.resolve(shell);
  return new Promise((resolve) => {
    shellWaiters.push(resolve);
  });
}

function getShell(): SidebarShell {
  if (shell) return shell;
  shell = createSidebarShell({
    initialWidth: 320,
    initialOpen: true,
    onWidthChange: (width) => {
      void saveSettingsPatch({ sidebarWidth: width });
    },
    onToggle: (open) => {
      void saveSettingsPatch({ sidebarOpen: open });
    },
  });
  document.body?.append(shell.host);
  for (const resolve of shellWaiters.splice(0)) resolve(shell);
  return shell;
}

function isContextInvalidated(message: string): boolean {
  return (
    message.includes("Extension context invalidated") ||
    message.includes("receiving end does not exist") ||
    message.includes("message port closed")
  );
}

async function updateHeader(ctx: FeatureContext, activeShell: SidebarShell): Promise<void> {
  const repo = getRepositoryName();
  activeShell.setHeader(repo === "unknown" ? ctx.route.identity.repo : repo, null);
  const [refResult, statusResult] = await Promise.all([
    sendRequest({
      type: "RESOLVE_REF",
      host: ctx.route.identity.host,
      owner: ctx.route.identity.owner,
      repo: ctx.route.identity.repo,
      refText: ctx.route.refText,
    }),
    sendRequest({ type: "GET_STATUS" }),
  ]);
  if (ctx.signal.aborted) return;
  if (refResult.ok && refResult.value) {
    activeShell.setHeader(
      repo === "unknown" ? ctx.route.identity.repo : repo,
      refResult.value.name,
    );
  }
  if (statusResult.ok) {
    const status = statusResult.value;
    const rate = status.rateLimit;
    activeShell.setIndicators({
      authText: status.tokenConfigured ? "token" : "public",
      rateLimitText:
        rate && rate.limit !== null && rate.remaining !== null
          ? `API ${rate.remaining}/${rate.limit}`
          : null,
    });
  } else if (isContextInvalidated(statusResult.error.message)) {
    cleanupOrphans();
  }
}

function cleanupOrphans(): void {
  document.querySelectorAll(`[id="${SIDEBAR_HOST_ID}"]`).forEach((node) => node.remove());
  shell = null;
}

async function mountSidebar(ctx: FeatureContext): Promise<void> {
  const settings = await loadSettings();
  if (ctx.signal.aborted) return;
  if (!settings.sidebarEnabled) {
    if (shell) {
      shell.dispose();
      shell = null;
    }
    return;
  }
  const activeShell = getShell();
  activeShell.setWidth(settings.sidebarWidth, { persist: false });
  activeShell.setOpen(settings.sidebarOpen);
  activeShell.setState("loading", "Loading repository information…");
  if (!removeShortcut) {
    removeShortcut = installShortcut(settings.keyboardShortcuts.toggleSidebar, () => {
      shell?.toggle();
      shell?.announce(shell.isOpen() ? "Sidebar opened" : "Sidebar closed");
    });
  }
  if (!removeSettingsSubscription) {
    removeSettingsSubscription = subscribeToSettings((next) => {
      if (!shell) return;
      shell.setWidth(next.sidebarWidth, { persist: false });
      shell.setOpen(next.sidebarOpen);
      if (!next.sidebarEnabled) {
        shell.dispose();
        shell = null;
        removeShortcut?.();
        removeShortcut = null;
      }
    });
  }
  await updateHeader(ctx, activeShell);
  if (ctx.signal.aborted) return;
  activeShell.setState("empty", "Repository tree is not loaded yet.");
  activeShell.announce("Sidebar ready");
}

export function getSidebarShell(): SidebarShell | null {
  return shell;
}

export const sidebarFeature: Feature = {
  id: "sidebar-shell",
  isApplicable(route) {
    return (
      route.kind === "repo-root" ||
      route.kind === "tree" ||
      route.kind === "blob" ||
      route.kind === "pull-request"
    );
  },
  mount(ctx) {
    void mountSidebar(ctx);
    ctx.signal.addEventListener("abort", () => {
      if (shell && !document.body?.contains(shell.host)) {
        shell = null;
      }
    });
  },
};
