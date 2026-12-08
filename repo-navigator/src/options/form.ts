/**
 * Pure options-form logic (spec/06): parsing, clamping, and patch building
 * with no DOM or extension-API access, so it is directly unit-testable.
 */
import {
  CACHE_SIZE_MAX,
  CACHE_SIZE_MIN,
  DEFAULT_SETTINGS,
  SIDEBAR_WIDTH_MAX,
  SIDEBAR_WIDTH_MIN,
  type Settings,
} from "../shared/settings.js";

export interface OptionsFormValues {
  sidebarEnabled: boolean;
  sidebarWidth: string;
  autoRevealCurrentFile: boolean;
  compactRows: boolean;
  showDotFiles: boolean;
  hideGeneratedPaths: boolean;
  prChangedFilesTree: boolean;
  toggleSidebar: string;
  openSearch: string;
  revealCurrentFile: string;
  cacheSizeMb: string;
  debugDiagnostics: boolean;
}

export function clampSidebarWidth(raw: string): number {
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed)) return DEFAULT_SETTINGS.sidebarWidth;
  return Math.min(SIDEBAR_WIDTH_MAX, Math.max(SIDEBAR_WIDTH_MIN, parsed));
}

export function parseCacheSizeMb(raw: string): number {
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed) || parsed <= 0) return DEFAULT_SETTINGS.cacheSizeBytes;
  const bytes = parsed * 1024 * 1024;
  return Math.min(CACHE_SIZE_MAX, Math.max(CACHE_SIZE_MIN, bytes));
}

export function cacheBytesToMb(bytes: number): string {
  return String(Math.round(bytes / (1024 * 1024)));
}

export function normalizeShortcut(raw: string): string | null {
  const trimmed = raw.trim();
  if (trimmed.length === 0 || trimmed.length > 64) return null;
  return trimmed;
}

export function isValidTokenInput(raw: string): boolean {
  return /^[A-Za-z0-9_]{20,255}$/.test(raw);
}

export function tokenResultMessage(valid: boolean): string {
  return valid
    ? "Token verified: GitHub accepted it. Nothing is shown back and it is not saved yet."
    : "GitHub rejected this token (401). Check that it is complete and still active.";
}

export function describeCacheUsage(usage: { bytes: number; treeEntries: number }): string {
  return `Cache usage: ${formatBytes(usage.bytes)} across ${usage.treeEntries} ${
    usage.treeEntries === 1 ? "entry" : "entries"
  }.`;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** Builds a validated settings patch from raw form values; unmodified keys are omitted. */
export function buildSettingsPatch(current: Settings, form: OptionsFormValues): Partial<Settings> {
  const patch: Partial<Settings> = {};
  if (form.sidebarEnabled !== current.sidebarEnabled) patch.sidebarEnabled = form.sidebarEnabled;
  const width = clampSidebarWidth(form.sidebarWidth);
  if (width !== current.sidebarWidth) patch.sidebarWidth = width;
  if (form.autoRevealCurrentFile !== current.autoRevealCurrentFile) {
    patch.autoRevealCurrentFile = form.autoRevealCurrentFile;
  }
  if (form.compactRows !== current.compactRows) patch.compactRows = form.compactRows;
  if (form.showDotFiles !== current.showDotFiles) patch.showDotFiles = form.showDotFiles;
  if (form.hideGeneratedPaths !== current.hideGeneratedPaths) {
    patch.hideGeneratedPaths = form.hideGeneratedPaths;
  }
  if (form.prChangedFilesTree !== current.prChangedFilesTree) {
    patch.prChangedFilesTree = form.prChangedFilesTree;
  }
  const shortcuts: Partial<Settings["keyboardShortcuts"]> = {};
  const toggleSidebar = normalizeShortcut(form.toggleSidebar);
  if (toggleSidebar && toggleSidebar !== current.keyboardShortcuts.toggleSidebar) {
    shortcuts.toggleSidebar = toggleSidebar;
  }
  const openSearch = normalizeShortcut(form.openSearch);
  if (openSearch && openSearch !== current.keyboardShortcuts.openSearch) {
    shortcuts.openSearch = openSearch;
  }
  const revealCurrentFile = normalizeShortcut(form.revealCurrentFile);
  if (revealCurrentFile && revealCurrentFile !== current.keyboardShortcuts.revealCurrentFile) {
    shortcuts.revealCurrentFile = revealCurrentFile;
  }
  if (Object.keys(shortcuts).length > 0) {
    patch.keyboardShortcuts = { ...current.keyboardShortcuts, ...shortcuts };
  }
  const cacheSizeBytes = parseCacheSizeMb(form.cacheSizeMb);
  if (cacheSizeBytes !== current.cacheSizeBytes) patch.cacheSizeBytes = cacheSizeBytes;
  if (form.debugDiagnostics !== current.debugDiagnostics) {
    patch.debugDiagnostics = form.debugDiagnostics;
  }
  return patch;
}
