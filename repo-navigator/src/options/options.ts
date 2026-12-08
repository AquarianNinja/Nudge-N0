/**
 * Options-page entry point (spec/06). Binds controls to the settings store,
 * performs token validate/save/delete through the worker with extension-page
 * sender rights, and shows cache usage. The token is never rendered back.
 */
import { sendRequest } from "../shared/messages.js";
import type { Settings } from "../shared/settings.js";
import { getSettings, setSettings } from "../background/storage/settings-store.js";
import {
  buildSettingsPatch,
  cacheBytesToMb,
  describeCacheUsage,
  isValidTokenInput,
  tokenResultMessage,
  type OptionsFormValues,
} from "./form.js";
import { clearRecentFiles, defaultRecentFilesArea } from "../shared/recent-files.js";

function byId<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!(element instanceof HTMLElement)) throw new Error(`missing #${id}`);
  return element as T;
}

function readForm(): OptionsFormValues {
  const checkbox = (id: string): boolean => byId<HTMLInputElement>(id).checked;
  const value = (id: string): string => byId<HTMLInputElement>(id).value;
  return {
    sidebarEnabled: checkbox("sidebar-enabled"),
    sidebarWidth: value("sidebar-width"),
    autoRevealCurrentFile: checkbox("auto-reveal"),
    compactRows: checkbox("compact-rows"),
    showDotFiles: checkbox("show-dot-files"),
    hideGeneratedPaths: checkbox("hide-generated-paths"),
    prChangedFilesTree: checkbox("pr-changed-files"),
    toggleSidebar: value("shortcut-toggle"),
    openSearch: value("shortcut-search"),
    revealCurrentFile: value("shortcut-reveal"),
    cacheSizeMb: value("cache-size"),
    debugDiagnostics: checkbox("debug-diagnostics"),
  };
}

function fillForm(settings: Settings): void {
  const checkbox = (id: string, checked: boolean): void => {
    byId<HTMLInputElement>(id).checked = checked;
  };
  checkbox("sidebar-enabled", settings.sidebarEnabled);
  byId<HTMLInputElement>("sidebar-width").value = String(settings.sidebarWidth);
  checkbox("auto-reveal", settings.autoRevealCurrentFile);
  checkbox("compact-rows", settings.compactRows);
  checkbox("show-dot-files", settings.showDotFiles);
  checkbox("hide-generated-paths", settings.hideGeneratedPaths);
  checkbox("pr-changed-files", settings.prChangedFilesTree);
  byId<HTMLInputElement>("shortcut-toggle").value = settings.keyboardShortcuts.toggleSidebar;
  byId<HTMLInputElement>("shortcut-search").value = settings.keyboardShortcuts.openSearch;
  byId<HTMLInputElement>("shortcut-reveal").value = settings.keyboardShortcuts.revealCurrentFile;
  byId<HTMLSelectElement>("icon-theme").value = settings.iconTheme;
  byId<HTMLSelectElement>("cache-size").value = cacheBytesToMb(settings.cacheSizeBytes);
  checkbox("debug-diagnostics", settings.debugDiagnostics);
}

async function cacheUsageText(): Promise<string> {
  const usage = await sendRequest({ type: "GET_CACHE_USAGE" });
  if (usage.ok) return describeCacheUsage(usage.value);
  return `Cache usage unavailable: ${usage.error.message}`;
}

async function refreshCacheStatus(): Promise<void> {
  setStatus("cache-status", await cacheUsageText());
}

async function onSaveSettings(): Promise<void> {
  const current = await getSettings();
  const patch = buildSettingsPatch(current, readForm());
  if (Object.keys(patch).length === 0) return;
  await setSettings(patch);
}

function wireSettings(): void {
  const inputs = Array.from(
    document.querySelectorAll<HTMLInputElement | HTMLSelectElement>(
      "input[data-testid], select[data-testid]",
    ),
  );
  for (const input of inputs) {
    input.addEventListener("change", () => {
      void onSaveSettings();
    });
  }
}

function setStatus(id: string, message: string): void {
  byId<HTMLElement>(id).textContent = message;
}

function wireTokenButtons(): void {
  const tokenInput = byId<HTMLInputElement>("token-input");

  byId<HTMLButtonElement>("token-validate").addEventListener("click", () => {
    void (async () => {
      const token = tokenInput.value;
      if (!isValidTokenInput(token)) {
        setStatus("token-status", "Enter a token of at least 20 characters (letters, digits, _).");
        return;
      }
      setStatus("token-status", "Validating…");
      const result = await sendRequest({ type: "VALIDATE_TOKEN", host: "github.com", token });
      if (result.ok) {
        setStatus("token-status", tokenResultMessage(result.value.valid));
      } else {
        setStatus("token-status", `Validation failed: ${result.error.message}`);
      }
    })();
  });

  byId<HTMLButtonElement>("token-save").addEventListener("click", () => {
    void (async () => {
      const token = tokenInput.value;
      if (!isValidTokenInput(token)) {
        setStatus("token-status", "Enter a token of at least 20 characters (letters, digits, _).");
        return;
      }
      const result = await sendRequest({ type: "SAVE_TOKEN", token });
      if (result.ok) {
        tokenInput.value = "";
        setStatus("token-status", "Token saved. It will not be shown again.");
      } else {
        setStatus("token-status", `Saving failed: ${result.error.message}`);
      }
    })();
  });

  byId<HTMLButtonElement>("token-delete").addEventListener("click", () => {
    void (async () => {
      const result = await sendRequest({ type: "DELETE_TOKEN" });
      if (result.ok) {
        tokenInput.value = "";
        setStatus("token-status", "Token deleted, and its cached data was removed.");
      } else {
        setStatus("token-status", `Deleting failed: ${result.error.message}`);
      }
    })();
  });
}

function wireCacheButtons(): void {
  byId<HTMLButtonElement>("cache-clear").addEventListener("click", () => {
    void (async () => {
      const result = await sendRequest({ type: "CLEAR_CACHE" });
      const usage = await cacheUsageText();
      if (result.ok) {
        setStatus("cache-status", `Cache cleared. ${usage}`);
      } else {
        setStatus("cache-status", `Clearing failed: ${result.error.message} ${usage}`);
      }
    })();
  });
}

function wireRecentFilesButton(): void {
  byId<HTMLButtonElement>("recent-clear").addEventListener("click", () => {
    void (async () => {
      const area = defaultRecentFilesArea();
      if (!area) return;
      await clearRecentFiles(area);
      setStatus("cache-status", "Recent files cleared.");
    })();
  });
}

function start(): void {
  void (async () => {
    fillForm(await getSettings());
  })();
  wireSettings();
  wireTokenButtons();
  wireCacheButtons();
  wireRecentFilesButton();
  void refreshCacheStatus();
}

start();
