import { describe, expect, it } from "vitest";

import {
  clearRecentFiles,
  getRecentFiles,
  RECENT_FILES_MAX_REPOS,
  RECENT_FILES_PER_REPO,
  recordRecentFile,
  repoKeyOf,
  type RecentFilesArea,
} from "../../src/shared/recent-files";

function memoryArea(): RecentFilesArea & { data: Map<string, unknown> } {
  const data = new Map<string, unknown>();
  return {
    data,
    get: async (keys) => (data.has(keys) ? { [keys]: data.get(keys) } : undefined),
    set: async (items) => {
      for (const [key, value] of Object.entries(items)) data.set(key, value);
    },
  };
}

describe("recent files store", () => {
  it("records visits newest-first without duplicates", async () => {
    const area = memoryArea();
    const key = repoKeyOf("github.com", "octocat", "hello-world");
    await recordRecentFile(area, key, "src/a.ts", 100);
    await recordRecentFile(area, key, "src/b.ts", 200);
    await recordRecentFile(area, key, "src/a.ts", 300);
    const entries = await getRecentFiles(area, key);
    expect(entries.map((entry) => entry.path)).toEqual(["src/a.ts", "src/b.ts"]);
    expect(entries[0]?.at).toBe(300);
  });

  it("keeps at most 10 files per repository", async () => {
    const area = memoryArea();
    const key = repoKeyOf("github.com", "octocat", "hello-world");
    for (let index = 0; index < 15; index++) {
      await recordRecentFile(area, key, `file${index}.ts`, index);
    }
    const entries = await getRecentFiles(area, key);
    expect(entries).toHaveLength(RECENT_FILES_PER_REPO);
    expect(entries[0]?.path).toBe("file14.ts");
    expect(entries.at(-1)?.path).toBe("file5.ts");
  });

  it("keeps at most 20 repositories, evicting the stalest", async () => {
    const area = memoryArea();
    for (let index = 0; index < RECENT_FILES_MAX_REPOS; index++) {
      await recordRecentFile(area, `github.com/o/r${index}`, "a.ts", index);
    }
    await recordRecentFile(area, "github.com/o/new", "a.ts", 1000);
    const stored = area.data.get("recentFiles") as Record<string, unknown>;
    const keys = Object.keys(stored);
    expect(keys).toHaveLength(RECENT_FILES_MAX_REPOS);
    expect(keys).toContain("github.com/o/new");
    expect(keys).not.toContain("github.com/o/r0");
  });

  it("clears every repository", async () => {
    const area = memoryArea();
    await recordRecentFile(area, "github.com/o/r1", "a.ts", 1);
    await recordRecentFile(area, "github.com/o/r2", "b.ts", 2);
    await clearRecentFiles(area);
    expect(await getRecentFiles(area, "github.com/o/r1")).toEqual([]);
    expect(await getRecentFiles(area, "github.com/o/r2")).toEqual([]);
  });

  it("tolerates corrupted stored shapes", async () => {
    const area = memoryArea();
    await area.set({ recentFiles: { "github.com/o/r1": "not-a-list" } });
    expect(await getRecentFiles(area, "github.com/o/r1")).toEqual([]);
    await area.set({ recentFiles: undefined });
    expect(await getRecentFiles(area, "github.com/o/r1")).toEqual([]);
  });
});
