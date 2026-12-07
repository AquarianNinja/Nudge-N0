# Progress

Keep this file under about 100 lines: overwrite "Now" and keep only the last 15 log lines.

## Now

- Step: P07, done
- Next action: run prompts/P08-worker-messaging.md
- Failing checks: none

## Steps

| Step | Title                              | Status                | Last commit                        |
| ---- | ---------------------------------- | --------------------- | ---------------------------------- |
| P01  | Verify facts and lock decisions    | done (gate: approval) | docs: verified facts and decisions |
| P02  | Scaffold and build pipeline        | done                  | chore: scaffold build pipeline     |
| P03  | E2E harness and smoke test         | done                  | test: e2e harness and smoke test   |
| P04  | Shared core                        | done                  | feat: shared core                  |
| P05  | Storage layer                      | done                  | feat: storage layer                |
| P06  | API client core                    | done                  | feat: api client core              |
| P07  | GitHub data: refs, trees, PR files | done                  | feat: refs, trees, PR files        |
| P08  | Service-worker messaging           | todo                  |                                    |
| P09  | Content runtime                    | todo                  |                                    |
| P10  | Sidebar shell                      | todo                  |                                    |
| P11  | Tree view                          | todo                  |                                    |
| P12  | Icons                              | todo                  |                                    |
| P13  | Search                             | todo                  |                                    |
| P14  | PR changed-files tree              | todo                  |                                    |
| P15  | Options page and token             | todo                  |                                    |
| P16  | Feature modules                    | todo                  |                                    |
| P17  | Hardening                          | todo                  |                                    |
| P18  | Packaging and CI                   | todo                  |                                    |
| P19  | Docs, acceptance, final report     | todo                  |                                    |
| P20  | Optional filter                    | todo                  |                                    |

Status values: todo · in progress (task n) · done · blocked (reason)

## Deviations from spec

(none yet)

## Unverified

- github.com URL forms for permalink/raw/blame/history and the PR diff anchor (page behavior; deliberately deferred to P16/P14, links omitted if unverifiable there)
- GitHub's own single-key shortcut list (page behavior; collision check deferred to P10/P11)
- Playwright route interception of requests made by the extension service worker (D9 primary path; fallback defined)

## Open questions for the user

- Gate after P01: approval of D1–D12 and the two spec notes below

## Dev dependencies

- typescript, esbuild, eslint + typescript-eslint, prettier, vitest, happy-dom, @types/chrome (P02)
- @playwright/test + Chromium, @types/node (P03)
- fake-indexeddb (P05)

## Log

- 2026-12-07 · P01 · verified Git Trees/refs/PR files/rate limits/token validation/CORS (docs.github.com live + OpenAPI), Chrome storage/IndexedDB/SW lifecycle/host permissions, Playwright extension loading; D1–D12 Confirmed, D11 kept with evidence
- 2026-12-07 · P02 · scaffold: strict TS + esbuild (D1), baseline manifest from src/manifest.ts, brand module, 9 npm scripts, content→background import lint rule, MIT LICENSE, trivial test; build/typecheck/lint/test/format:check green
- 2026-12-07 · P03 · Playwright persistent-context harness (D9 primary path works), github.com fixture interception, --e2e mock-API build flag, PING smoke test, first verify:package; sandbox note: Chromium system libs installed user-locally (LD_LIBRARY_PATH in fixture)
- 2026-12-07 · P04 · shared core: domain models, Result, error taxonomy (9 codes), typed request union with hand-written validators + sendRequest (15s timeout, restart retry), settings schema v1 with migration + clamping; 17 unit tests green
- 2026-12-07 · P05 · storage: settings store over chrome.storage.local with onChanged subscription; token store in extension-origin IndexedDB (D4) with credentialSlotId generation + purge hook; TreeCache over IndexedDB (content-addressed trees, ref map with 10-min freshness, LRU eviction in one tx, per-repo/slot purge, IDB schema migration); chrome.storage mock + fake-indexeddb; 33 unit tests green
- 2026-12-07 · P06 · api client: GitHubClient (per-host base URL + E2E base swap, documented headers, Authorization only for matching host), status→taxonomy mapping (403-vs-rate-limit via headers), RateLimitController (per-host, pause while limited), bounded 500/502/503 retry, RequestCoalescer, ConcurrencyLimiter, redaction helpers; 53 unit tests green
- 2026-12-07 · P07 · data: RefResolver (D5: candidate prefixes longest-first, matching-refs heads/tags, segment-boundary match, annotated-tag peel, SHA resolution, default-branch fallback, fresh ref cache), TreeLoader (recursive + truncated→lazy + non-recursive subtrees, tree cache), PullRequestFiles (pagination + 3000 documented max → truncated), gen-tree-fixture.mjs (100k entries); 71 unit tests green; normalize 100k = 408 ms recorded in docs/performance.md; verified GET git/commits/{sha} → tree.sha (docs/api.md row)
