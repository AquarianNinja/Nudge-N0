# P03 · E2E harness and smoke test

Follow the session protocol in CLAUDE.md.
Read: `docs/decisions.md` (D9), `docs/permissions.md` (Tooling table), `spec/09-testing.md`.

1. Install `@playwright/test` and Chromium only. A shared fixture launches a persistent Chromium context with `dist/` loaded, as the verified Playwright docs describe, and exposes the service worker and extension ID.
2. Fixture pages in `tests/fixtures/pages/`: minimal synthetic GitHub-shaped HTML for a repository root and a file page, served by intercepting `https://github.com/*`.
3. Test-only API base: a build flag that only the E2E build sets, pointing the worker at a tiny local mock API server that later steps extend. The production build must not contain it.
4. Smoke test: the extension loads, the worker answers `PING`, and the content script runs on the fixture page (for example by setting a data attribute on `<html>`).
5. First `verify:package`: build for production and assert that the test-flag string and `localhost` don't appear in `dist/`.

Timebox: if interception doesn't reach the extension after two attempts, switch to D9's fallback (test-only manifest plus a local fixture server), update D9, and continue.
Done when: `test:e2e`, `verify:package` and the unit checks pass.
