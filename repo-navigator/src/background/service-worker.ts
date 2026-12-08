import { GitHubClient } from "./api/github-client.js";
import { RateLimitController } from "./api/rate-limit-controller.js";
import { TokenStore } from "./auth/token-store.js";
import { TreeCache } from "./cache/tree-cache.js";
import { PullRequestFiles } from "./data/pr-files.js";
import { RefResolver } from "./data/ref-resolver.js";
import { TreeLoader } from "./data/tree-loader.js";
import { getSettings } from "./storage/settings-store.js";
import { ok, type Result } from "../shared/result.js";
import type { SerializedError } from "../shared/errors.js";
import { handleMessage, type WorkerDeps } from "./router.js";

interface PingRequest {
  type: "PING";
}

const rateLimit = new RateLimitController();
const cache = new TreeCache(async () => (await getSettings()).cacheSizeBytes);
const tokenStore = new TokenStore((slotId) => cache.purgeCredentialSlot(slotId));

const getToken = async (): Promise<{ host: string; token: string } | null> => {
  const stored = await tokenStore.get();
  return stored ? { host: "github.com", token: stored.token } : null;
};
const getCredentialSlotId = async (): Promise<string | null> => {
  const stored = await tokenStore.get();
  return stored?.credentialSlotId ?? null;
};

const client = new GitHubClient({ getToken });
const resolver = new RefResolver(client, cache, { getCredentialSlotId });
const treeLoader = new TreeLoader(client, cache, { getCredentialSlotId });
const prFiles = new PullRequestFiles(client);

const validateToken = async (
  host: string,
  token: string,
): Promise<Result<{ valid: boolean }, SerializedError>> => {
  const result = await client.validateToken(host, token);
  if (result.ok) return ok({ valid: true });
  if (result.error.code === "auth_required" || result.error.code === "forbidden") {
    return ok({ valid: false });
  }
  return { ok: false, error: result.error };
};

const deps: WorkerDeps = {
  resolver,
  treeLoader,
  prFiles,
  cache,
  rateLimit,
  hasToken: () => tokenStore.has(),
  validateToken,
  saveToken: async (token) => {
    const stored = await tokenStore.save(token);
    return { credentialSlotId: stored.credentialSlotId };
  },
  deleteToken: () => tokenStore.delete(),
};

chrome.runtime.onMessage.addListener((request: unknown, sender, sendResponse) => {
  const req = request as PingRequest | undefined;
  if (req?.type === "PING") {
    sendResponse({ ok: true, from: "service-worker" });
    return;
  }
  handleMessage(deps, request, sender, chrome.runtime.id).then(sendResponse);
  return true;
});
