# Web Store publishing checklist

Work through this in order before submitting. Nothing here is automated; the store review is manual.

## Version and artifact

- [ ] Bump `repo-navigator/package.json` `version` (the manifest takes it from there).
- [ ] `npm run package` → fresh production build + `artifacts/repo-navigator-for-github-v<version>.zip`.
- [ ] `npm run verify:package` passes with the ZIP present (runtime files only, no source maps, no dev hosts, no test flags, no token-like strings, manifest matches `docs/permissions.md`).

## Listing

- [ ] Final name: "Repo Navigator for GitHub" (or confirm the final choice).
- [ ] Store description: single-purpose (navigate github.com repositories), no keyword stuffing, no implied GitHub affiliation or endorsement.
- [ ] Original icons at all required sizes and at least one original screenshot of the sidebar in use (replace `docs/screenshot-placeholder.png`).
- [ ] Support URL, homepage URL, and source-code URL (this repository).

## Permissions and justifications

- [ ] Manifest contains exactly: `storage`, `https://api.github.com/*`, content script on `https://github.com/*`, `options_page`. Nothing more; `verify:package` enforces the table.
- [ ] Permission justifications ready, from `docs/permissions.md` (each row cites official docs).

## Privacy

- [ ] Privacy policy URL points at `PRIVACY.md` (rendered on GitHub).
- [ ] Data-use disclosures completed: no collection/sale/unrelated use; GitHub token disclosed as locally-stored user credentials used only for GitHub API authentication.

## Legal

- [ ] `LICENSE` (MIT) present.
- [ ] `THIRD_PARTY_NOTICES.md` accurate — currently: no third-party code bundled; dev-tool licenses verified.
- [ ] `docs/clean-room.md` statement reviewed.

## Quality gates

- [ ] Full gate green from a clean `npm ci` (CI does this on every push).
- [ ] Manual test on the latest stable Chrome, signed in and signed out (see `docs/manual-test-checklist.md`).
- [ ] Works signed out on public repositories; works without a token; token save/validate/delete works from the options page.
- [ ] Uninstall → reinstall: settings/cache reset cleanly, no stale sidebar.

## Open repository decision (maintainer)

- [ ] Decide whether `spec/`, `prompts/`, and `START_HERE.md` remain in the public repository or are removed before/after the first public tag. They document the development process; keeping them is fine but they are not part of the shipped ZIP either way (the ZIP contains `dist/` only).

## Suggested repository description and topics

> A clean-room Manifest V3 Chrome extension that adds an IDE-like file-tree navigator with search, icons, and pull-request changed files to github.com.

Topics: `chrome-extension`, `github`, `browser-extension`, `developer-tools`, `manifest-v3`, `file-tree`, `clean-room`.
