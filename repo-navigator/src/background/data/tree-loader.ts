import { serializeError, type SerializedError } from "../../shared/errors.js";
import type { ResolvedRef, TreeResponse } from "../../shared/models.js";
import { err, ok, type Result } from "../../shared/result.js";
import type { GitHubClient } from "../api/github-client.js";
import type { TreeCache } from "../cache/tree-cache.js";
import { buildTreeResponse, type GitTreeResponseDto } from "./normalize.js";
import { RefResolver } from "./ref-resolver.js";

export interface TreeLoaderDeps {
  getCredentialSlotId?: () => Promise<string | null>;
}

export class TreeLoader {
  private readonly resolver: RefResolver;
  private readonly deps: TreeLoaderDeps;

  constructor(
    private readonly client: GitHubClient,
    private readonly cache: TreeCache,
    deps: TreeLoaderDeps = {},
  ) {
    this.deps = deps;
    this.resolver = new RefResolver(client, cache, deps);
  }

  async getRepositoryTree(
    host: string,
    owner: string,
    repo: string,
    refText: string | null,
  ): Promise<Result<TreeResponse, SerializedError>> {
    const resolved = await this.resolver.resolve(host, owner, repo, refText);
    if (!resolved.ok) return err(resolved.error);
    if (!resolved.value) {
      return err(
        serializeError("not_found_or_no_access", "couldn't determine the branch from the URL"),
      );
    }
    return this.getTreeBySha(host, owner, repo, resolved.value, resolved.value.treeSha, true);
  }

  async getDirectoryTree(
    host: string,
    owner: string,
    repo: string,
    ref: ResolvedRef,
    treeSha: string,
  ): Promise<Result<TreeResponse, SerializedError>> {
    return this.getTreeBySha(host, owner, repo, ref, treeSha, false);
  }

  private async getTreeBySha(
    host: string,
    owner: string,
    repo: string,
    ref: ResolvedRef,
    treeSha: string,
    recursive: boolean,
  ): Promise<Result<TreeResponse, SerializedError>> {
    const cached = await this.cache.getTree(host, owner, repo, treeSha);
    if (cached) return ok(cached.response);
    const query = recursive ? "?recursive=1" : "";
    const response = await this.client.getJson({
      host,
      path: `/repos/${owner}/${repo}/git/trees/${treeSha}${query}`,
    });
    if (!response.ok) return err(response.error);
    const dto = response.value.data as GitTreeResponseDto;
    if (typeof dto.sha !== "string" || !Array.isArray(dto.tree)) {
      return err(serializeError("malformed_response", "tree response has an unexpected shape"));
    }
    const treeResponse = buildTreeResponse(dto, ref);
    await this.cache.putTree({
      host,
      owner,
      repo,
      treeSha,
      credentialSlotId: (await this.deps.getCredentialSlotId?.()) ?? null,
      response: treeResponse,
    });
    return ok(treeResponse);
  }
}
