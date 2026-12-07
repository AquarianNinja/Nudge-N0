/**
 * The only module that knows GitHub selectors or page attributes. Every
 * lookup has a fallback and returns "unknown" (or null) instead of throwing.
 */

const OWNER_SELECTORS = [
  '[data-fixture="repo-owner"]',
  'a[data-hovercard-type="user"][href^="/"]',
  "#repo-name-pjax a",
  'strong[itemprop="author"] a',
];

const REPO_SELECTORS = [
  '[data-fixture="repo-name"]',
  'strong[itemprop="name"] a',
  "#repo-name-pjax strong a",
  '[data-testid="repo-name"]',
];

const REF_HINT_SELECTORS = [
  '[data-fixture="ref-hint"]',
  '[data-hotkey="w"] span',
  'summary[role="button"][aria-haspopup="true"] span',
];

function firstText(selectors: string[]): string | null {
  for (const selector of selectors) {
    const element = document.querySelector(selector);
    const text = element?.textContent?.trim();
    if (text) return text;
  }
  return null;
}

export function getOwnerName(): string {
  return firstText(OWNER_SELECTORS) ?? "unknown";
}

export function getRepositoryName(): string {
  return firstText(REPO_SELECTORS) ?? "unknown";
}

/** A page-provided ref hint, when GitHub exposes one. Null when absent. */
export function getRefHint(): string | null {
  return firstText(REF_HINT_SELECTORS);
}

export function getMainContentContainer(): HTMLElement {
  return document.querySelector("main") ?? document.body ?? document.documentElement;
}
