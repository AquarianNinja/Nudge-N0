import { describe, expect, it } from "vitest";

import {
  buildSettingsPatch,
  cacheBytesToMb,
  clampSidebarWidth,
  describeCacheUsage,
  formatBytes,
  isValidTokenInput,
  normalizeShortcut,
  parseCacheSizeMb,
  tokenResultMessage,
  type OptionsFormValues,
} from "../../src/options/form";
import { DEFAULT_SETTINGS, SIDEBAR_WIDTH_MAX, SIDEBAR_WIDTH_MIN } from "../../src/shared/settings";
import { CACHE_SIZE_MAX, CACHE_SIZE_MIN } from "../../src/shared/settings";

function formValues(overrides: Partial<OptionsFormValues> = {}): OptionsFormValues {
  return {
    sidebarEnabled: DEFAULT_SETTINGS.sidebarEnabled,
    sidebarWidth: String(DEFAULT_SETTINGS.sidebarWidth),
    autoRevealCurrentFile: DEFAULT_SETTINGS.autoRevealCurrentFile,
    compactRows: DEFAULT_SETTINGS.compactRows,
    showDotFiles: DEFAULT_SETTINGS.showDotFiles,
    hideGeneratedPaths: DEFAULT_SETTINGS.hideGeneratedPaths,
    prChangedFilesTree: DEFAULT_SETTINGS.prChangedFilesTree,
    toggleSidebar: DEFAULT_SETTINGS.keyboardShortcuts.toggleSidebar,
    openSearch: DEFAULT_SETTINGS.keyboardShortcuts.openSearch,
    revealCurrentFile: DEFAULT_SETTINGS.keyboardShortcuts.revealCurrentFile,
    cacheSizeMb: cacheBytesToMb(DEFAULT_SETTINGS.cacheSizeBytes),
    debugDiagnostics: DEFAULT_SETTINGS.debugDiagnostics,
    ...overrides,
  };
}

describe("options form logic", () => {
  it("clamps the sidebar width into the documented bounds", () => {
    expect(clampSidebarWidth("320")).toBe(320);
    expect(clampSidebarWidth("10")).toBe(SIDEBAR_WIDTH_MIN);
    expect(clampSidebarWidth("99999")).toBe(SIDEBAR_WIDTH_MAX);
    expect(clampSidebarWidth("not-a-number")).toBe(DEFAULT_SETTINGS.sidebarWidth);
  });

  it("clamps the cache size into the documented bounds", () => {
    expect(parseCacheSizeMb("128")).toBe(128 * 1024 * 1024);
    expect(parseCacheSizeMb("1")).toBe(CACHE_SIZE_MIN);
    expect(parseCacheSizeMb("4096")).toBe(CACHE_SIZE_MAX);
    expect(parseCacheSizeMb("bogus")).toBe(DEFAULT_SETTINGS.cacheSizeBytes);
  });

  it("normalizes shortcuts and rejects empty or oversized values", () => {
    expect(normalizeShortcut("  Ctrl+Shift+E ")).toBe("Ctrl+Shift+E");
    expect(normalizeShortcut("   ")).toBeNull();
    expect(normalizeShortcut("x".repeat(65))).toBeNull();
  });

  it("accepts realistic GitHub token shapes and rejects junk", () => {
    expect(isValidTokenInput("ghp_1234567890abcdefABCDEF")).toBe(true);
    expect(isValidTokenInput("github_pat_11AAAAAAA0_abcdef1234567890abcdef1234567890abc")).toBe(
      true,
    );
    expect(isValidTokenInput("short")).toBe(false);
    expect(isValidTokenInput("has spaces in it 12345")).toBe(false);
    expect(isValidTokenInput("")).toBe(false);
  });

  it("emits an empty patch when the form matches current settings", () => {
    const patch = buildSettingsPatch(DEFAULT_SETTINGS, formValues());
    expect(patch).toEqual({});
  });

  it("builds a patch only for changed keys", () => {
    const patch = buildSettingsPatch(
      DEFAULT_SETTINGS,
      formValues({ compactRows: true, sidebarWidth: "500", openSearch: "Ctrl+Shift+K" }),
    );
    expect(patch).toEqual({
      compactRows: true,
      sidebarWidth: 500,
      keyboardShortcuts: {
        ...DEFAULT_SETTINGS.keyboardShortcuts,
        openSearch: "Ctrl+Shift+K",
      },
    });
  });

  it("keeps the current shortcut when the field is blank", () => {
    const patch = buildSettingsPatch(DEFAULT_SETTINGS, formValues({ toggleSidebar: "  " }));
    expect(patch).toEqual({});
  });

  it("formats usage and token results in plain language", () => {
    expect(formatBytes(512)).toBe("512 B");
    expect(formatBytes(2048)).toBe("2.0 KB");
    expect(formatBytes(3 * 1024 * 1024)).toBe("3.0 MB");
    expect(describeCacheUsage({ bytes: 2048, treeEntries: 2 })).toBe(
      "Cache usage: 2.0 KB across 2 entries.",
    );
    expect(describeCacheUsage({ bytes: 0, treeEntries: 0 })).toBe(
      "Cache usage: 0 B across 0 entries.",
    );
    expect(tokenResultMessage(true)).toContain("verified");
    expect(tokenResultMessage(false)).toContain("rejected");
  });
});
