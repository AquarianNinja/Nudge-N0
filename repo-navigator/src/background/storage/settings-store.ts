import { migrateSettings, type Settings } from "../../shared/settings.js";

const SETTINGS_KEY = "settings";

type ChangeCallback = (settings: Settings) => void;

function readLocal(): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    chrome.storage.local.get(null, (items) => {
      const error = chrome.runtime.lastError;
      if (error) reject(new Error(error.message));
      else resolve(items as Record<string, unknown>);
    });
  });
}

function writeLocal(key: string, value: Settings): Promise<void> {
  return new Promise((resolve, reject) => {
    chrome.storage.local.set({ [key]: value }, () => {
      const error = chrome.runtime.lastError;
      if (error) reject(new Error(error.message));
      else resolve();
    });
  });
}

export async function getSettings(): Promise<Settings> {
  const items = await readLocal();
  return migrateSettings(items[SETTINGS_KEY]);
}

export async function setSettings(patch: Partial<Settings>): Promise<Settings> {
  const current = await getSettings();
  const next = migrateSettings({ ...current, ...patch, schemaVersion: current.schemaVersion });
  await writeLocal(SETTINGS_KEY, next);
  return next;
}

export function onSettingsChanged(callback: ChangeCallback): () => void {
  const listener = (
    changes: Record<string, chrome.storage.StorageChange>,
    areaName: string,
  ): void => {
    if (areaName !== "local") return;
    const change = changes[SETTINGS_KEY];
    if (!change) return;
    callback(migrateSettings(change.newValue));
  };
  chrome.storage.onChanged.addListener(listener);
  return () => chrome.storage.onChanged.removeListener(listener);
}
