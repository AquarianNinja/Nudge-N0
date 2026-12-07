import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "tests", "fixtures", "generated");
mkdirSync(outDir, { recursive: true });

const TOTAL = 100_000;
const sha = (i) => (BigInt(i) * 0x9e3779b97f4a7c15n).toString(16).padStart(40, "0").slice(0, 40);

function buildEntries(count, { sizes = false } = {}) {
  const entries = [];
  let fileIndex = 0;
  for (let d = 0; fileIndex < count; d++) {
    for (let s = 0; s < 10 && fileIndex < count; s++) {
      const dirPath = `dir${String(d).padStart(3, "0")}/sub${s}`;
      entries.push({
        path: dirPath,
        mode: "040000",
        type: "tree",
        sha: sha(entries.length + 1),
        url: `https://api.github.com/repos/octocat/hello-world/git/trees/${sha(entries.length + 1)}`,
      });
      for (let f = 0; f < 990 && fileIndex < count; f++) {
        fileIndex += 1;
        const entry = {
          path: `${dirPath}/file${String(f).padStart(4, "0")}.ts`,
          mode: "100644",
          type: "blob",
          sha: sha(fileIndex),
          url: `https://api.github.com/repos/octocat/hello-world/git/blobs/${sha(fileIndex)}`,
        };
        if (sizes) entry.size = 100 + (fileIndex % 1000);
        entries.push(entry);
      }
    }
  }
  return entries;
}

const complete = {
  sha: sha(1),
  url: "https://api.github.com/repos/octocat/hello-world/git/trees/x",
  tree: buildEntries(TOTAL, { sizes: true }),
  truncated: false,
};
writeFileSync(join(outDir, "tree-100k.json"), JSON.stringify(complete));

const truncated = {
  sha: sha(2),
  url: "https://api.github.com/repos/octocat/hello-world/git/trees/y",
  tree: buildEntries(TOTAL),
  truncated: true,
};
writeFileSync(join(outDir, "tree-100k-truncated.json"), JSON.stringify(truncated));

console.log(`wrote ${complete.tree.length} entries to ${outDir}`);
