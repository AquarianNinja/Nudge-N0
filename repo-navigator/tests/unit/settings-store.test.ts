import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  getSettings,
  onSettingsChanged,
  setSettings,
} from "../../src/background/storage/settings-store";
import { DEFAULT_SETTINGS } from "../../src/shared/settings";
import { installChromeStorageMock, type StorageLike } from "../mocks/chrome-storage-mock";

let storage: StorageLike;

beforeEach(() => {
  storage = installChromeStorageMock();
});

afterEach(() => {
  delete (globalThis as { chrome?: unknown }).chrome;
});

describe("settings store", () => {
  it("returns defaults when nothing is stored", async () => {
    expect(await getSettings()).toEqual(DEFAULT_SETTINGS);
  });

  it("migrates a stored legacy object", async () => {
    storage.__data.set("settings", { schemaVersion: 0, sidebarWidth: 400, compactRows: true });
    const settings = await getSettings();
    expect(settings.sidebarWidth).toBe(400);
    expect(settings.compactRows).toBe(true);
    expect(settings.schemaVersion).toBe(DEFAULT_SETTINGS.schemaVersion);
  });

  it("sets a patch and persists it", async () => {
    const next = await setSettings({ compactRows: true, sidebarWidth: 500 });
    expect(next.compactRows).toBe(true);
    expect(next.sidebarWidth).toBe(500);
    expect(storage.__data.get("settings")).toMatchObject({ compactRows: true, sidebarWidth: 500 });
    expect(await getSettings()).toEqual(next);
  });

  it("clamps invalid patches", async () => {
    const next = await setSettings({ sidebarWidth: 99999 });
    expect(next.sidebarWidth).toBe(640);
  });

  it("notifies subscribers on local changes and supports unsubscribe", async () => {
    const callback = vi.fn();
    const unsubscribe = onSettingsChanged(callback);
    await setSettings({ showDotFiles: false });
    expect(callback).toHaveBeenCalledTimes(1);
    const settings = callback.mock.calls[0]?.[0];
    expect(settings?.showDotFiles).toBe(false);
    unsubscribe();
    await setSettings({ showDotFiles: true });
    expect(callback).toHaveBeenCalledTimes(1);
  });

  it("ignores non-local area changes", async () => {
    const callback = vi.fn();
    onSettingsChanged(callback);
    storage.__emit("sync", { settings: { oldValue: null, newValue: {} } });
    expect(callback).not.toHaveBeenCalled();
  });
});
