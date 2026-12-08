import { isSerializedError, type SerializedError } from "./errors.js";
import type { PullRequestFileStatus, ResolvedRef } from "./models.js";

/**
 * Settings (spec/06). Typed defaults, a schemaVersion, migrations, and
 * validation of stored values. Never holds credentials (D3/D4).
 */
export interface KeyboardShortcuts {
  toggleSidebar: string;
  openSearch: string;
  revealCurrentFile: string;
}

export interface Settings {
  schemaVersion: number;
  sidebarEnabled: boolean;
  /** Sidebar width in px, bounded on read. */
  sidebarWidth: number;
  /** Whether the sidebar is open on the current repository. */
  sidebarOpen: boolean;
  autoRevealCurrentFile: boolean;
  /** Only the original theme exists (P12); the Material theme is deferred. */
  iconTheme: "default";
  compactRows: boolean;
  showDotFiles: boolean;
  prChangedFilesTree: boolean;
  /** Recent-files module (spec/06): local, bounded, clearable. */
  recentFilesEnabled: boolean;
  /** Hide generated/vendor paths in the tree and search (P20); off by default. */
  hideGeneratedPaths: boolean;
  keyboardShortcuts: KeyboardShortcuts;
  /** Tree-cache budget in bytes; the cache enforces it (P05). */
  cacheSizeBytes: number;
  debugDiagnostics: boolean;
}

export const SETTINGS_SCHEMA_VERSION = 2;

export const SIDEBAR_WIDTH_MIN = 180;
export const SIDEBAR_WIDTH_MAX = 640;
export const CACHE_SIZE_MIN = 16 * 1024 * 1024;
export const CACHE_SIZE_MAX = 512 * 1024 * 1024;

export const DEFAULT_SETTINGS: Settings = {
  schemaVersion: SETTINGS_SCHEMA_VERSION,
  sidebarEnabled: true,
  sidebarWidth: 320,
  sidebarOpen: true,
  autoRevealCurrentFile: true,
  iconTheme: "default",
  compactRows: false,
  showDotFiles: true,
  prChangedFilesTree: true,
  recentFilesEnabled: true,
  hideGeneratedPaths: false,
  keyboardShortcuts: {
    toggleSidebar: "Ctrl+Shift+E",
    openSearch: "Ctrl+Shift+P",
    revealCurrentFile: "Ctrl+Shift+R",
  },
  cacheSizeBytes: 128 * 1024 * 1024,
  debugDiagnostics: false,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function asBoolean(value: unknown, fallback: boolean): boolean {
  return typeof value === "boolean" ? value : fallback;
}

function asBoundedNumber(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

function asShortcut(value: unknown, fallback: string): string {
  return typeof value === "string" && value.length > 0 && value.length <= 64 ? value : fallback;
}

/**
 * Migrates and validates a stored settings object. Unknown or invalid values
 * fall back to defaults per key; the result always satisfies Settings.
 */
export function migrateSettings(stored: unknown): Settings {
  if (!isRecord(stored)) {
    return structuredClone(DEFAULT_SETTINGS);
  }
  const storedVersion = typeof stored.schemaVersion === "number" ? stored.schemaVersion : 0;
  if (storedVersion > SETTINGS_SCHEMA_VERSION) {
    return structuredClone(DEFAULT_SETTINGS);
  }
  const shortcuts = isRecord(stored.keyboardShortcuts) ? stored.keyboardShortcuts : {};
  const iconTheme = stored.iconTheme === "default" ? "default" : DEFAULT_SETTINGS.iconTheme;
  return {
    schemaVersion: SETTINGS_SCHEMA_VERSION,
    sidebarEnabled: asBoolean(stored.sidebarEnabled, DEFAULT_SETTINGS.sidebarEnabled),
    sidebarWidth: asBoundedNumber(
      stored.sidebarWidth,
      SIDEBAR_WIDTH_MIN,
      SIDEBAR_WIDTH_MAX,
      DEFAULT_SETTINGS.sidebarWidth,
    ),
    sidebarOpen: asBoolean(stored.sidebarOpen, DEFAULT_SETTINGS.sidebarOpen),
    autoRevealCurrentFile: asBoolean(
      stored.autoRevealCurrentFile,
      DEFAULT_SETTINGS.autoRevealCurrentFile,
    ),
    iconTheme,
    compactRows: asBoolean(stored.compactRows, DEFAULT_SETTINGS.compactRows),
    showDotFiles: asBoolean(stored.showDotFiles, DEFAULT_SETTINGS.showDotFiles),
    prChangedFilesTree: asBoolean(stored.prChangedFilesTree, DEFAULT_SETTINGS.prChangedFilesTree),
    recentFilesEnabled: asBoolean(stored.recentFilesEnabled, DEFAULT_SETTINGS.recentFilesEnabled),
    hideGeneratedPaths: asBoolean(stored.hideGeneratedPaths, DEFAULT_SETTINGS.hideGeneratedPaths),
    keyboardShortcuts: {
      toggleSidebar: asShortcut(
        shortcuts.toggleSidebar,
        DEFAULT_SETTINGS.keyboardShortcuts.toggleSidebar,
      ),
      openSearch: asShortcut(shortcuts.openSearch, DEFAULT_SETTINGS.keyboardShortcuts.openSearch),
      revealCurrentFile: asShortcut(
        shortcuts.revealCurrentFile,
        DEFAULT_SETTINGS.keyboardShortcuts.revealCurrentFile,
      ),
    },
    cacheSizeBytes: asBoundedNumber(
      stored.cacheSizeBytes,
      CACHE_SIZE_MIN,
      CACHE_SIZE_MAX,
      DEFAULT_SETTINGS.cacheSizeBytes,
    ),
    debugDiagnostics: asBoolean(stored.debugDiagnostics, DEFAULT_SETTINGS.debugDiagnostics),
  };
}

/** --- Response payload validators (the content side validates what it receives). --- */

export function isResolvedRef(value: unknown): value is ResolvedRef {
  if (!isRecord(value)) return false;
  return (
    (value.kind === "branch" || value.kind === "tag" || value.kind === "sha") &&
    typeof value.name === "string" &&
    typeof value.commitSha === "string" &&
    typeof value.treeSha === "string"
  );
}

export function isResultEnvelope(value: unknown): value is { ok: boolean } {
  return isRecord(value) && typeof value.ok === "boolean";
}

export function isFailureEnvelope(value: unknown): value is { ok: false; error: SerializedError } {
  return (
    isResultEnvelope(value) &&
    value.ok === false &&
    isSerializedError((value as { error?: unknown }).error)
  );
}

export function isPullRequestFileStatus(value: unknown): value is PullRequestFileStatus {
  return (
    value === "added" ||
    value === "removed" ||
    value === "modified" ||
    value === "renamed" ||
    value === "copied" ||
    value === "changed" ||
    value === "unchanged"
  );
}
