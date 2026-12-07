# P19 · Docs, acceptance and final report

Follow the session protocol in CLAUDE.md.
Read: `spec/00-product.md`, `spec/08-tooling-release.md` (Repository files, Docs), `spec/07-security-privacy-permissions.md` (Privacy), `docs/acceptance.md`.

1. Concise docs, no padding: README, PRIVACY.md, SECURITY.md (how to report a problem), CONTRIBUTING.md, CODE_OF_CONDUCT.md (adopt a standard code by reference and link it instead of pasting it), CHANGELOG.md, THIRD_PARTY_NOTICES.md (from the licenses of what is actually bundled), `docs/architecture.md` (as built, at most 150 lines), `docs/clean-room.md`, `docs/publishing.md`.
2. Clean-state run: remove `node_modules` and `dist`, then `npm ci`, `build`, `typecheck`, `lint`, `test`, `test:e2e`, `package`, `verify:package`.
3. Fill in `docs/acceptance.md`: evidence (test file or command) and status for all 30 criteria.
4. Final report in at most 40 lines instead of 5: architecture summary; features; permissions with rationale; endpoints (point to `docs/api.md`); security summary; third-party licenses; commands and results; artifact path; known limitations; deferred features; Web Store checklist status; manual checks still open.

Done when: the clean-state run passes and every criterion has a status.
