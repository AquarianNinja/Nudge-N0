import type { DirectoryNode, TreeNode } from "../../shared/models.js";
import { bestScore, fuzzyMatch, type FuzzyCandidate } from "./fuzzy.js";

export interface SearchResult {
  path: string;
  name: string;
  score: number;
  /** Ranges into `text` for highlighting. */
  ranges: Array<[number, number]>;
  /** The text the ranges refer to (name when matched there, else path). */
  text: string;
}

const MAX_RESULTS = 50;

/**
 * Flat in-memory index over loaded paths. Built in O(n) from the tree and
 * extended incrementally as lazy folders load; searching never touches the
 * network.
 */
export class SearchIndex {
  private readonly entries = new Map<string, FuzzyCandidate>();
  private readonly exclude: (path: string) => boolean;

  constructor(exclude: (path: string) => boolean = () => false) {
    this.exclude = exclude;
  }

  /** O(n) walk of the loaded tree. */
  rebuildFrom(root: DirectoryNode): void {
    this.entries.clear();
    const walk = (node: TreeNode): void => {
      if (node.path.length > 0 && this.exclude(node.path)) return;
      if (node.path.length > 0) this.insert(node.path);
      if (node.kind === "directory") for (const child of node.children) walk(child);
    };
    walk(root);
  }

  insert(path: string): void {
    if (this.exclude(path)) return;
    if (this.entries.has(path)) return;
    const name = path.slice(path.lastIndexOf("/") + 1);
    this.entries.set(path, {
      path,
      name,
      lowerName: name.toLowerCase(),
      lowerPath: path.toLowerCase(),
    });
  }

  get size(): number {
    return this.entries.size;
  }

  search(query: string, limit = MAX_RESULTS): SearchResult[] {
    const trimmed = query.trim().toLowerCase();
    if (trimmed.length === 0) return [];

    // Rank without allocating ranges; only the visible results get ranges.
    const top: Array<{ score: number; candidate: FuzzyCandidate }> = [];
    let worst = Number.NEGATIVE_INFINITY;
    for (const candidate of this.entries.values()) {
      const scored = bestScore(trimmed, candidate);
      if (!scored) continue;
      if (top.length < limit) {
        top.push({ score: scored.score, candidate });
        if (top.length === limit) {
          worst = Math.min(...top.map((entry) => entry.score));
        }
        continue;
      }
      if (scored.score > worst) {
        let minEntry: { score: number; candidate: FuzzyCandidate } | null = null;
        let minIndex = -1;
        for (let position = 0; position < top.length; position++) {
          const entry = top[position];
          if (entry && (minEntry === null || entry.score < minEntry.score)) {
            minEntry = entry;
            minIndex = position;
          }
        }
        if (minEntry && minIndex >= 0) {
          top[minIndex] = { score: scored.score, candidate };
          worst = Math.min(...top.map((entry) => entry.score));
        }
      }
    }

    const results: SearchResult[] = [];
    for (const { candidate } of top) {
      const match = fuzzyMatch(trimmed, candidate);
      if (!match) continue;
      results.push({
        path: candidate.path,
        name: candidate.name,
        score: match.score,
        ranges: match.ranges,
        text: match.field === "name" ? candidate.name : candidate.path,
      });
    }
    results.sort(
      (a, b) => b.score - a.score || a.path.length - b.path.length || (a.path < b.path ? -1 : 1),
    );
    return results.slice(0, limit);
  }
}
