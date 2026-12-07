# Progress

Keep this file under about 100 lines: overwrite "Now" and keep only the last 15 log lines.

## Now
- Step: P01, done — awaiting user approval (gate)
- Next action: user approves docs/decisions.md; then run prompts/P02-scaffold.md
- Failing checks: none

## Steps
| Step | Title | Status | Last commit |
|---|---|---|---|
| P01 | Verify facts and lock decisions | done (gate: approval) | docs: verified facts and decisions |
| P02 | Scaffold and build pipeline | todo | |
| P03 | E2E harness and smoke test | todo | |
| P04 | Shared core | todo | |
| P05 | Storage layer | todo | |
| P06 | API client core | todo | |
| P07 | GitHub data: refs, trees, PR files | todo | |
| P08 | Service-worker messaging | todo | |
| P09 | Content runtime | todo | |
| P10 | Sidebar shell | todo | |
| P11 | Tree view | todo | |
| P12 | Icons | todo | |
| P13 | Search | todo | |
| P14 | PR changed-files tree | todo | |
| P15 | Options page and token | todo | |
| P16 | Feature modules | todo | |
| P17 | Hardening | todo | |
| P18 | Packaging and CI | todo | |
| P19 | Docs, acceptance, final report | todo | |
| P20 | Optional filter | todo | |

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
(none yet)

## Log
- 2026-12-07 · P01 · verified Git Trees/refs/PR files/rate limits/token validation/CORS (docs.github.com live + OpenAPI), Chrome storage/IndexedDB/SW lifecycle/host permissions, Playwright extension loading; D1–D12 Confirmed, D11 kept with evidence
