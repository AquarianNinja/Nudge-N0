import type { ResolvedRef, TreeEntry, TreeResponse } from "../../shared/models.js";

export interface GitTreeEntryDto {
  path: string;
  type: string;
  sha?: string;
  size?: number;
  mode?: string;
  url?: string;
}

export interface GitTreeResponseDto {
  sha: string;
  tree: GitTreeEntryDto[];
  truncated?: boolean;
  url?: string;
}

const TYPE_RANK: Record<TreeEntry["type"], number> = {
  directory: 0,
  file: 1,
  submodule: 2,
  symlink: 3,
};

export function dtoEntryType(dto: GitTreeEntryDto): TreeEntry["type"] | null {
  if (dto.type === "tree") return "directory";
  if (dto.type === "commit") return "submodule";
  if (dto.type === "blob") {
    if (dto.mode === "120000") return "symlink";
    if (dto.mode === "160000") return "submodule";
    return "file";
  }
  return null;
}

/** O(n) DTO → domain normalization with deterministic ordering: folders first, then case-insensitive natural order. */
export function normalizeTreeEntries(dtos: GitTreeEntryDto[]): TreeEntry[] {
  const entries: TreeEntry[] = [];
  for (const dto of dtos) {
    const type = dtoEntryType(dto);
    if (!type) continue;
    entries.push({
      path: dto.path,
      type,
      ...(dto.sha !== undefined ? { sha: dto.sha } : {}),
      ...(dto.size !== undefined && type === "file" ? { size: dto.size } : {}),
      ...(dto.url !== undefined ? { url: dto.url } : {}),
    });
  }
  entries.sort((a, b) => {
    const rank = TYPE_RANK[a.type] - TYPE_RANK[b.type];
    if (rank !== 0) return rank;
    return naturalCompare(a.path, b.path);
  });
  return entries;
}

export function naturalCompare(a: string, b: string): number {
  return a.localeCompare(b, "en", { numeric: true, sensitivity: "base" });
}

export function buildTreeResponse(dto: GitTreeResponseDto, ref: ResolvedRef): TreeResponse {
  return {
    mode: dto.truncated === true ? "lazy" : "complete",
    treeSha: dto.sha,
    ref,
    entries: normalizeTreeEntries(dto.tree),
  };
}
