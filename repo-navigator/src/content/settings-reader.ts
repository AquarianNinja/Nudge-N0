import { chromeStorageArea } from "./chrome-area.js";
import {
  DEFAULT_SETTINGS,
  migrateSettings,
  type Settings,
  SETTINGS_SCHEMA_VERSION,
} from "../shared/settings.js";

const SETTINGS_KEY = "settings";

export function loadSettings(): Promise<Settings> {
  if (!chromeStorageArea) return Promise.resolve(structuredClone(DEFAULT_SETTINGS));
  return chromeStorageArea
    .get(SETTINGS_KEY)
    .then((stored) => migrateSettings(stored?.[SETTINGS_KEY]));
}

export function saveSettingsPatch(patch: Partial<Settings>): Promise<Settings> {
  return loadSettings().then((current) => {
    const merged = migrateSettings({
      ...current,
      ...patch,
      schemaVersion: SETTINGS_SCHEMA_VERSION,
    });
    if (!chromeStorageArea) return merged;
    return chromeStorageArea.set({ [SETTINGS_KEY]: merged }).then(() => merged);
  });
}

export function subscribeToSettings(listener: (settings: Settings) => void): () => void {
  const onChanged = chrome.storage?.onChanged;
  if (!onChanged) return () => undefined;
  const handler = (
    changes: Record<string, chrome.storage.StorageChange>,
    areaName: string,
  ): void => {
    if (areaName !== "local" || !changes[SETTINGS_KEY]) return;
    listener(migrateSettings(changes[SETTINGS_KEY].newValue));
  };
  onChanged.addListener(handler);
  return () => onChanged.removeListener(handler);
}
