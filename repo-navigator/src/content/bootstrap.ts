import { sendRequest } from "../shared/messages.js";

/**
 * Content-script entry point. No visible effect yet (P09/P10 mount the UI).
 * Must never import from src/background (enforced by ESLint).
 */
export {};

if (document.documentElement instanceof HTMLElement) {
  document.documentElement.dataset.repoNavigatorContentScript = "loaded";
  void requestTreeForFixturePage();
}

async function requestTreeForFixturePage(): Promise<void> {
  const repoEl = document.querySelector('[data-fixture="repo-name"]');
  const refEl = document.querySelector('[data-fixture="ref-hint"]');
  if (!(repoEl instanceof HTMLElement) || !repoEl.textContent) return;
  const [owner, repo] = repoEl.textContent.split("/");
  if (!owner || !repo) return;
  const refHint = refEl instanceof HTMLElement ? refEl.textContent : null;
  const response = await sendRequest({
    type: "GET_REPOSITORY_TREE",
    host: "github.com",
    owner,
    repo,
    refText: refHint || null,
  });
  document.documentElement.dataset.repoNavigatorTree = response.ok
    ? `ok:${response.value.entries.length}`
    : `error-${response.error.code}`;
}
