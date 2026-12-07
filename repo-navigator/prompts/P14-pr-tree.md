# P14 · Pull-request changed-files tree

Follow the session protocol in CLAUDE.md.
Read: `spec/05-icons-search-pr.md` (Pull requests), `docs/api.md` (the pull-request files row).

1. On pull-request routes, mount a PR-mode tree fed by `GET_PULL_REQUEST_FILES`.
2. Hierarchy with each status shown as text plus icon (never color alone), the previous path for renames, +/− counts, folder totals, and the partial-coverage notice.
3. Clicking a file opens its native diff through a DOM-adapter function, falling back to the PR's files view.
4. A manual refresh control; no polling.
5. Tests: unit (hierarchy, totals); fixture E2E with paginated responses including renamed and removed files. Adjust checklist section D if needed.

Done when: the unit checks and `test:e2e` pass.
