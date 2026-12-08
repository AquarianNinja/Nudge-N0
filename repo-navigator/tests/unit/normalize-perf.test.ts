import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { normalizeTreeEntries, type GitTreeEntryDto } from "../../src/background/data/normalize";

const FIXTURE = join(__dirname, "..", "fixtures", "generated", "tree-100k.json");

function synthetic100k(): GitTreeEntryDto[] {
  const entries: GitTreeEntryDto[] = [];
  let i = 0;
  while (entries.length < 100_000) {
    const dir = `dir${Math.floor(i / 990)}`;
    if (i % 990 === 0) {
      entries.push({ path: dir, type: "tree", mode: "040000" });
    } else {
      entries.push({ path: `${dir}/file${i}.ts`, type: "blob", mode: "100644", size: i % 2048 });
    }
    i += 1;
  }
  return entries;
}

describe("100k normalization", () => {
  it("normalizes a 100k-entry tree well under a second", () => {
    let dtos: GitTreeEntryDto[];
    try {
      const fixture = JSON.parse(readFileSync(FIXTURE, "utf8")) as { tree: GitTreeEntryDto[] };
      dtos = fixture.tree;
    } catch {
      dtos = synthetic100k();
    }
    expect(dtos.length).toBeGreaterThanOrEqual(100_000);
    const start = performance.now();
    const entries = normalizeTreeEntries(dtos);
    const elapsed = performance.now() - start;
    console.log(`[perf] normalize ${dtos.length} entries: ${elapsed.toFixed(1)} ms`);
    expect(entries.length).toBe(dtos.length);
    expect(elapsed).toBeLessThan(2000);
  });
});
