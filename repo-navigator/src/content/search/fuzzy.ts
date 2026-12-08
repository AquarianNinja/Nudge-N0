/**
 * Own fuzzy matcher: scores file names above paths and returns the match
 * ranges (index pairs into the searched text) for highlighting.
 */
export interface FuzzyMatch {
  score: number;
  /** [start, end) ranges into the searched text. */
  ranges: Array<[number, number]>;
  /** Which candidate text produced the ranges. */
  field: "name" | "path";
}

const NAME_WEIGHT = 100;
const PATH_WEIGHT = 40;
const CONSECUTIVE_BONUS = 12;
const WORD_START_BONUS = 10;
const GAP_PENALTY = 2;
const LEADING_EDGE_BONUS = 6;

export interface FuzzyCandidate {
  name: string;
  path: string;
  lowerName: string;
  lowerPath: string;
}

function isWordStart(text: string, index: number): boolean {
  if (index === 0) return true;
  const previous = text[index - 1];
  return (
    previous === "/" || previous === "." || previous === "-" || previous === "_" || previous === " "
  );
}

/** Single-pass score without allocation; ranks large candidate sets cheaply. */
function scoreScan(query: string, text: string): number | null {
  let score = query.length;
  let cursor = 0;
  let previous = -2;
  let first = -1;
  let last = -1;
  for (let position = 0; position < query.length; position++) {
    const found = text.indexOf(query.charAt(position), cursor);
    if (found === -1) return null;
    if (isWordStart(text, found)) score += WORD_START_BONUS;
    if (found === 0) score += LEADING_EDGE_BONUS;
    if (found === previous + 1) score += CONSECUTIVE_BONUS;
    previous = found;
    if (first === -1) first = found;
    last = found;
    cursor = found + 1;
  }
  score -= GAP_PENALTY * Math.max(0, last - first - query.length);
  return score;
}

/** Greedy left-to-right subsequence match; deterministic, no backtracking. */
function matchText(query: string, text: string): Array<[number, number]> | null {
  const ranges: Array<[number, number]> = [];
  let cursor = 0;
  for (const char of query) {
    const found = text.indexOf(char, cursor);
    if (found === -1) return null;
    const lastRange = ranges[ranges.length - 1];
    if (lastRange && lastRange[1] === found) {
      lastRange[1] = found + 1;
    } else {
      ranges.push([found, found + 1]);
    }
    cursor = found + 1;
  }
  return ranges;
}

function scoreRanges(ranges: Array<[number, number]>, text: string, queryLength: number): number {
  let score = queryLength;
  for (const [start, end] of ranges) {
    if (isWordStart(text, start)) score += WORD_START_BONUS;
    if (start === 0) score += LEADING_EDGE_BONUS;
    if (end - start > 1) score += CONSECUTIVE_BONUS * (end - start - 1);
  }
  const first = ranges[0]?.[0] ?? 0;
  const last = ranges[ranges.length - 1]?.[1] ?? 0;
  score -= GAP_PENALTY * Math.max(0, last - first - queryLength);
  return score;
}

/**
 * Scores without allocating match ranges; used to rank large candidate sets
 * cheaply before ranges are materialized for the visible results only.
 */
export function bestScore(
  rawQuery: string,
  candidate: FuzzyCandidate,
): { score: number; field: "name" | "path" } | null {
  const query = rawQuery.trim().toLowerCase();
  if (query.length === 0) return null;
  const nameScore = scoreScan(query, candidate.lowerName);
  if (nameScore !== null) return { score: NAME_WEIGHT + nameScore, field: "name" };
  const pathScore = scoreScan(query, candidate.lowerPath);
  if (pathScore !== null) return { score: PATH_WEIGHT + pathScore, field: "path" };
  return null;
}

/**
 * Matches the query against the file name first (higher weight) and the full
 * path second; returns null when nothing matches.
 */
export function fuzzyMatch(rawQuery: string, candidate: FuzzyCandidate): FuzzyMatch | null {
  const query = rawQuery.trim().toLowerCase();
  if (query.length === 0) return null;
  const nameRanges = matchText(query, candidate.lowerName);
  if (nameRanges) {
    return {
      score: NAME_WEIGHT + scoreRanges(nameRanges, candidate.lowerName, query.length),
      ranges: nameRanges,
      field: "name",
    };
  }
  const pathRanges = matchText(query, candidate.lowerPath);
  if (pathRanges) {
    return {
      score: PATH_WEIGHT + scoreRanges(pathRanges, candidate.lowerPath, query.length),
      ranges: pathRanges,
      field: "path",
    };
  }
  return null;
}
