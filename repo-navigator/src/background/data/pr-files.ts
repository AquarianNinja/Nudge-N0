import { serializeError, type SerializedError } from "../../shared/errors.js";
import type { PullRequestFile, PullRequestFileStatus } from "../../shared/models.js";
import { err, ok, type Result } from "../../shared/result.js";
import type { GitHubClient } from "../api/github-client.js";

const PAGE_SIZE = 100;
const DOCUMENTED_MAX_FILES = 3000;

const STATUSES: readonly PullRequestFileStatus[] = [
  "added",
  "removed",
  "modified",
  "renamed",
  "copied",
  "changed",
  "unchanged",
];

export interface PullRequestFileDto {
  sha?: string;
  filename?: string;
  previous_filename?: string;
  status?: string;
  additions?: number;
  deletions?: number;
}

export function toPullRequestFile(dto: PullRequestFileDto): PullRequestFile | null {
  if (typeof dto.filename !== "string" || dto.filename.length === 0) return null;
  const status = STATUSES.find((candidate) => candidate === dto.status);
  if (!status) return null;
  return {
    path: dto.filename,
    ...(dto.previous_filename !== undefined ? { previousPath: dto.previous_filename } : {}),
    status,
    additions: typeof dto.additions === "number" ? dto.additions : 0,
    deletions: typeof dto.deletions === "number" ? dto.deletions : 0,
  };
}

export class PullRequestFiles {
  constructor(private readonly client: GitHubClient) {}

  async get(
    host: string,
    owner: string,
    repo: string,
    pullNumber: number,
  ): Promise<Result<{ files: PullRequestFile[]; truncated: boolean }, SerializedError>> {
    const files: PullRequestFile[] = [];
    let truncated = false;
    for (let page = 1; ; page++) {
      const response = await this.client.getJson({
        host,
        path: `/repos/${owner}/${repo}/pulls/${pullNumber}/files?per_page=${PAGE_SIZE}&page=${page}`,
      });
      if (!response.ok) return err(response.error);
      const dtos = Array.isArray(response.value.data)
        ? (response.value.data as PullRequestFileDto[])
        : null;
      if (!dtos) {
        return err(serializeError("malformed_response", "PR files response was not an array"));
      }
      for (const dto of dtos) {
        const mapped = toPullRequestFile(dto);
        if (mapped) files.push(mapped);
      }
      if (files.length >= DOCUMENTED_MAX_FILES) {
        files.length = DOCUMENTED_MAX_FILES;
        truncated = true;
        break;
      }
      if (dtos.length < PAGE_SIZE) break;
    }
    return ok({ files, truncated });
  }
}
