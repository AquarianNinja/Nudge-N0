import { chromeStorageArea } from "../chrome-area.js";

export interface TreeUiState {
  expanded: string[];
  scrollTop: number;
  updatedAt: number;
}

const STATE_KEY = "treeUiState";
const MAX_ENTRIES = 20;

type StoredState = Record<string, TreeUiState>;

export async function loadTreeUiState(key: string): Promise<TreeUiState | null> {
  if (!chromeStorageArea) return null;
  const stored = await chromeStorageArea.get(STATE_KEY);
  const state = stored?.[STATE_KEY] as StoredState | undefined;
  return state?.[key] ?? null;
}

export async function saveTreeUiState(
  key: string,
  state: { expanded: string[]; scrollTop: number },
): Promise<void> {
  if (!chromeStorageArea) return;
  const stored = await chromeStorageArea.get(STATE_KEY);
  const entries = (stored?.[STATE_KEY] as StoredState | undefined) ?? {};
  const next: StoredState = {
    ...entries,
    [key]: { ...state, updatedAt: Date.now() },
  };
  const keys = Object.keys(next);
  if (keys.length > MAX_ENTRIES) {
    keys
      .sort((a, b) => (next[a]?.updatedAt ?? 0) - (next[b]?.updatedAt ?? 0))
      .slice(0, keys.length - MAX_ENTRIES)
      .forEach((stale) => delete next[stale]);
  }
  await chromeStorageArea.set({ [STATE_KEY]: next });
}
