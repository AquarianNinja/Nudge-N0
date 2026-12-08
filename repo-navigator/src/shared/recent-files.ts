/**
 * Recent files per repository (spec/06): local-only, bounded, clearable.
 * Stored under one chrome.storage.local key as `{ repoKey: [{path, at}] }`;
 * the storage area is injectable so unit tests use an in-memory mock.
 */
export interface RecentFileEntry {
  path: string;
  at: number;
}

export interface RecentFilesArea {
  get(keys: string): Promise<Record<string, unknown> | undefined>;
  set(items: Record<string, unknown>): Promise<void>;
}

export const RECENT_FILES_KEY = "recentFiles";
export const RECENT_FILES_PER_REPO = 10;
export const RECENT_FILES_MAX_REPOS = 20;

export function repoKeyOf(host: string, owner: string, repo: string): string {
  return `${host}/${owner}/${repo}`;
}

function isEntryList(value: unknown): value is RecentFileEntry[] {
  return (
    Array.isArray(value) &&
    value.every(
      (entry) =>
        typeof entry === "object" &&
        entry !== null &&
        typeof (entry as RecentFileEntry).path === "string" &&
        typeof (entry as RecentFileEntry).at === "number",
    )
  );
}

export async function getRecentFiles(
  area: RecentFilesArea,
  repoKey: string,
): Promise<RecentFileEntry[]> {
  const stored = await area.get(RECENT_FILES_KEY);
  const entry = stored?.[RECENT_FILES_KEY] as Record<string, unknown> | undefined;
  const list = entry?.[repoKey];
  return isEntryList(list) ? list : [];
}

/** Moves `path` to the front for this repo, applying both bounds. */
export async function recordRecentFile(
  area: RecentFilesArea,
  repoKey: string,
  path: string,
  now: number = Date.now(),
): Promise<RecentFileEntry[]> {
  const stored = (await area.get(RECENT_FILES_KEY))?.[RECENT_FILES_KEY] as
    Record<string, unknown> | undefined;
  const all = (stored && typeof stored === "object" ? { ...stored } : {}) as Record<
    string,
    unknown
  >;
  const previous = isEntryList(all[repoKey]) ? (all[repoKey] as RecentFileEntry[]) : [];
  const next: RecentFileEntry[] = [
    { path, at: now },
    ...previous.filter((entry) => entry.path !== path),
  ].slice(0, RECENT_FILES_PER_REPO);
  all[repoKey] = next;

  const repoKeys = Object.keys(all);
  if (repoKeys.length > RECENT_FILES_MAX_REPOS) {
    const ranked = repoKeys
      .map((key) => {
        const list = isEntryList(all[key]) ? (all[key] as RecentFileEntry[]) : [];
        return { key, newest: list[0]?.at ?? 0 };
      })
      .sort((a, b) => b.newest - a.newest);
    for (const evicted of ranked.slice(RECENT_FILES_MAX_REPOS)) delete all[evicted.key];
  }

  await area.set({ [RECENT_FILES_KEY]: all });
  return next;
}

export async function clearRecentFiles(area: RecentFilesArea): Promise<void> {
  await area.set({ [RECENT_FILES_KEY]: {} });
}

/** Default area for browser contexts; null where chrome.storage is absent. */
export function defaultRecentFilesArea(): RecentFilesArea | null {
  if (typeof chrome === "undefined" || !chrome.storage?.local) return null;
  return {
    get: (keys) =>
      (chrome.storage.local.get as (keys: string) => Promise<Record<string, unknown>>)(keys),
    set: (items) => chrome.storage.local.set(items),
  };
}
