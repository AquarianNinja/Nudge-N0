# P17 · Security, accessibility and performance hardening

Follow the session protocol in CLAUDE.md.
Read: `spec/07-security-privacy-permissions.md`, `spec/09-testing.md` (the Security and Accessibility lines), `spec/04-sidebar-tree.md` (Performance), `docs/performance.md`.

1. `docs/security.md`: one table row per threat in the spec (risk, mitigation, test).
2. Security tests: `<script>` in file names, HTML entities in repository names, `javascript:` URLs rejected, cross-host token selection, the token never in logs or diagnostics, a content-script context can't read the token (E2E), spoofed messages rejected.
3. Accessibility: axe on the sidebar, search, PR tree and options page in light and dark; reduced motion; 200% zoom where automatable.
4. Performance: fill every row of `docs/performance.md`; fix anything over budget or record why.
5. Fix findings, one commit per fix.

Done when: the unit checks and `test:e2e` pass.
