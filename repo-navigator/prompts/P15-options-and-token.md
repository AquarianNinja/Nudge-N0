# P15 · Options page and token handling

Follow the session protocol in CLAUDE.md.
Read: `spec/06-options-modules.md` (Options page), `spec/03-github-data.md` (Authentication), `spec/02-storage-and-token.md` (Token boundary), `docs/api.md` (the token validation and permission rows).

1. Options sections and controls bound to the settings store; changes apply live in open tabs.
2. Token: enter, validate (one documented request through the worker), save (new `credentialSlotId`), delete (purges credential-scoped cache). Never shown back. A plain-language explanation, the exact permissions from `docs/api.md`, and a link to GitHub's guide.
3. Cache size and Clear cache (via `CLEAR_CACHE`); the diagnostics toggle (local console only, redacted).
4. Accessible labels, keyboard operation, visible focus.
5. Tests: unit tests for form logic; E2E: a changed setting updates an open fixture tab without reload; token save and delete against the mock API; settings survive a worker restart (mark Needs manual check if Playwright can't restart the worker).

Done when: the unit checks and `test:e2e` pass.
