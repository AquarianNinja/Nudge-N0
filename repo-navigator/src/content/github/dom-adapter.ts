/**
 * The only module that knows GitHub selectors or page attributes. Every
 * lookup has a fallback and returns "unknown" (or null) instead of throwing.
 */

import type { RepositoryIdentity } from "../../shared/models.js";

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

/** The PR's files view — the reliable fallback destination for a diff click. */
export function pullRequestFilesUrl(identity: RepositoryIdentity, pullNumber: number): string {
  return `https://${identity.host}/${identity.owner}/${identity.repo}/pull/${pullNumber}/files`;
}

/**
 * Native per-file diff anchor on the files view. The exact anchor format is
 * page behavior (a hash of the file path); when it cannot be computed the
 * files view itself is the fallback, per spec/05.
 */
export async function pullRequestDiffUrl(
  identity: RepositoryIdentity,
  pullNumber: number,
  filePath: string,
): Promise<string> {
  const filesUrl = pullRequestFilesUrl(identity, pullNumber);
  try {
    if (typeof crypto === "undefined" || !crypto.subtle) return filesUrl;
    const data = new TextEncoder().encode(filePath);
    const digest = await crypto.subtle.digest("SHA-256", data);
    const bytes = new Uint8Array(digest);
    let binary = "";
    for (const byte of bytes) binary += String.fromCharCode(byte);
    const base64 = btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    return `${filesUrl}#diff-${base64}`;
  } catch {
    return filesUrl;
  }
}
