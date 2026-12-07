import { serializeError, type SerializedError } from "../../shared/errors.js";
import type { ResolvedRef } from "../../shared/models.js";
import { err, ok, type Result } from "../../shared/result.js";
import type { TreeCache } from "../cache/tree-cache.js";
import { isRefFresh } from "../cache/tree-cache.js";
import type { GitHubClient } from "../api/github-client.js";

const FULL_SHA = /^[0-9a-f]{40}$/;
const SHORT_SHA = /^[0-9a-f]{7,39}$/;

export interface RefResolverDeps {
  getCredentialSlotId?: () => Promise<string | null>;
  now?: () => number;
}

export interface CommitDto {
  sha: string;
  tree?: { sha?: string };
}

export interface GitRefDto {
  ref?: string;
  object?: { sha?: string; type?: string };
}

export interface TagDto {
  object?: { sha?: string; type?: string };
}

export interface RepoDto {
  default_branch?: string;
}

function segmentsOf(refText: string): string[] {
  let decoded = refText;
  try {
    decoded = decodeURIComponent(refText);
  } catch {
    decoded = refText;
  }
  return decoded.split("/").filter((segment) => segment.length > 0);
}

function candidatePrefixes(segments: string[]): string[] {
  const candidates: string[] = [];
  for (let end = segments.length; end >= 1; end--) {
    candidates.push(segments.slice(0, end).join("/"));
  }
  return candidates;
}

function pickRefName(names: string[], candidate: string): string | null {
  const exact = names.find((name) => name === candidate);
  if (exact) return exact;
  const prefix = `${candidate}/`;
  const extending = names.filter((name) => name.startsWith(prefix));
  if (extending.length === 0) return null;
  return extending.reduce((shortest, name) => (name.length < shortest.length ? name : shortest));
}

export class RefResolver {
  constructor(
    private readonly client: GitHubClient,
    private readonly cache: TreeCache,
    private readonly deps: RefResolverDeps = {},
  ) {}

  async resolve(
    host: string,
    owner: string,
    repo: string,
    refText: string | null,
  ): Promise<Result<ResolvedRef | null, SerializedError>> {
    if (refText === null || refText.length === 0) {
      return this.resolveDefaultBranch(host, owner, repo);
    }
    if (FULL_SHA.test(refText) || SHORT_SHA.test(refText)) {
      return this.resolveSha(host, owner, repo, refText);
    }
    return this.resolveRefText(host, owner, repo, refText);
  }

  private async resolveDefaultBranch(
    host: string,
    owner: string,
    repo: string,
  ): Promise<Result<ResolvedRef | null, SerializedError>> {
    const cached = await this.cache.getRef(host, owner, repo, "");
    if (cached && isRefFresh(cached, this.deps.now?.() ?? Date.now())) {
      return ok({
        kind: cached.kind,
        name: cached.name,
        commitSha: cached.commitSha,
        treeSha: cached.treeSha,
      });
    }
    const repoResult = await this.client.getJson({ host, path: `/repos/${owner}/${repo}` });
    if (!repoResult.ok) return err(repoResult.error);
    const repoDto = repoResult.value.data as RepoDto;
    const branch = repoDto.default_branch;
    if (typeof branch !== "string" || branch.length === 0) {
      return err(
        serializeError("not_found_or_no_access", "couldn't determine the branch from the URL"),
      );
    }
    const resolved = await this.resolveRefText(host, owner, repo, branch);
    if (resolved.ok && resolved.value) {
      await this.cache.putRef(host, owner, repo, "", resolved.value, await this.slot());
    }
    return resolved;
  }

  private async resolveSha(
    host: string,
    owner: string,
    repo: string,
    sha: string,
  ): Promise<Result<ResolvedRef | null, SerializedError>> {
    const cached = await this.cache.getRef(host, owner, repo, sha);
    if (cached && isRefFresh(cached, this.deps.now?.() ?? Date.now())) {
      return ok({
        kind: cached.kind,
        name: cached.name,
        commitSha: cached.commitSha,
        treeSha: cached.treeSha,
      });
    }
    const commit = await this.commitToTree(host, owner, repo, sha);
    if (!commit.ok) return err(commit.error);
    const resolved: ResolvedRef = {
      kind: "sha",
      name: sha.slice(0, 7),
      commitSha: sha,
      treeSha: commit.value,
    };
    await this.cache.putRef(host, owner, repo, sha, resolved, await this.slot());
    return ok(resolved);
  }

  private async resolveRefText(
    host: string,
    owner: string,
    repo: string,
    refText: string,
  ): Promise<Result<ResolvedRef | null, SerializedError>> {
    const cached = await this.cache.getRef(host, owner, repo, refText);
    if (cached && isRefFresh(cached, this.deps.now?.() ?? Date.now())) {
      return ok({
        kind: cached.kind,
        name: cached.name,
        commitSha: cached.commitSha,
        treeSha: cached.treeSha,
      });
    }
    const segments = segmentsOf(refText);
    for (const candidate of candidatePrefixes(segments)) {
      for (const namespace of ["heads", "tags"] as const) {
        const encoded = candidate
          .split("/")
          .map((segment) => encodeURIComponent(segment))
          .join("/");
        const refs = await this.client.getJson({
          host,
          path: `/repos/${owner}/${repo}/git/matching-refs/${namespace}/${encoded}`,
        });
        if (!refs.ok) {
          if (refs.error.code === "not_found_or_no_access") continue;
          return err(refs.error);
        }
        const list = Array.isArray(refs.value.data) ? (refs.value.data as GitRefDto[]) : [];
        const names = list
          .map((entry) =>
            typeof entry.ref === "string" ? entry.ref.replace(`refs/${namespace}/`, "") : "",
          )
          .filter((name) => name.length > 0);
        const refName = pickRefName(names, candidate);
        if (!refName) continue;
        const matched = list.find(
          (entry) =>
            typeof entry.ref === "string" &&
            entry.ref.replace(`refs/${namespace}/`, "") === refName,
        );
        const objectSha = matched?.object?.sha;
        const objectType = matched?.object?.type;
        if (typeof objectSha !== "string" || objectSha.length === 0) continue;
        const commitSha = await this.peelToCommit(host, owner, repo, objectSha, objectType);
        if (!commitSha.ok) return err(commitSha.error);
        const tree = await this.commitToTree(host, owner, repo, commitSha.value);
        if (!tree.ok) return err(tree.error);
        const resolved: ResolvedRef = {
          kind: namespace === "heads" ? "branch" : "tag",
          name: refName,
          commitSha: commitSha.value,
          treeSha: tree.value,
        };
        await this.cache.putRef(host, owner, repo, refText, resolved, await this.slot());
        return ok(resolved);
      }
    }
    return ok(null);
  }

  private async peelToCommit(
    host: string,
    owner: string,
    repo: string,
    sha: string,
    type: string | undefined,
  ): Promise<Result<string, SerializedError>> {
    if (type === "commit") return ok(sha);
    if (type === "tag") {
      const tag = await this.client.getJson({
        host,
        path: `/repos/${owner}/${repo}/git/tags/${sha}`,
      });
      if (!tag.ok) return err(tag.error);
      const tagDto = tag.value.data as TagDto;
      if (tagDto.object?.type === "commit" && typeof tagDto.object.sha === "string") {
        return ok(tagDto.object.sha);
      }
      return err(serializeError("malformed_response", "tag does not point at a commit"));
    }
    return err(
      serializeError("malformed_response", `unexpected ref object type (${type ?? "unknown"})`),
    );
  }

  private async commitToTree(
    host: string,
    owner: string,
    repo: string,
    commitSha: string,
  ): Promise<Result<string, SerializedError>> {
    const commit = await this.client.getJson({
      host,
      path: `/repos/${owner}/${repo}/git/commits/${commitSha}`,
    });
    if (!commit.ok) return err(commit.error);
    const dto = commit.value.data as CommitDto;
    const treeSha = dto.tree?.sha;
    if (typeof treeSha !== "string" || treeSha.length === 0) {
      return err(serializeError("malformed_response", "commit response has no tree SHA"));
    }
    return ok(treeSha);
  }

  private async slot(): Promise<string | null> {
    return (await this.deps.getCredentialSlotId?.()) ?? null;
  }
}
