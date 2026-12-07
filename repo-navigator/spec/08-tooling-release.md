# Tooling, repository, release

## Toolchain
TypeScript strict, ESM; a Node LTS version pinned in `.nvmrc`, `engines` and CI; npm with a committed lockfile; build per D1; ESLint, Prettier, Vitest, Playwright.
The build writes `dist/` (load unpacked). The manifest comes from `src/manifest.ts` with the version from `package.json`. Production builds contain no test hooks, localhost hosts, remote code or inline source maps.

## Scripts (exact names)
`dev`, `build`, `typecheck`, `lint`, `format:check`, `test`, `test:e2e`, `package`, `verify:package`.
`package` creates a Web Store ZIP of runtime files only. `verify:package` checks the ZIP and manifest against `docs/permissions.md` and fails on localhost or development hosts, test-only flags, or GitHub token patterns (`ghp_`, `github_pat_`).

## CI and release (GitHub Actions)
On push and PR: `npm ci`, format check, lint, typecheck, unit and integration tests, build, `verify:package`, Playwright E2E (virtual display if needed). On version tags: every check, build, ZIP attached to a GitHub Release. Dependabot for npm and Actions. No Web Store publishing automation; no secrets.

## Repository files
README.md, LICENSE (MIT unless a dependency requires otherwise; verify), THIRD_PARTY_NOTICES.md, PRIVACY.md, SECURITY.md, CONTRIBUTING.md (with the commit convention), CODE_OF_CONDUCT.md, CHANGELOG.md, issue and PR templates, `.gitignore`, editor and formatter config. Badges only for workflows that exist.

## Docs (concise, no padding)
- README: what it does, screenshot placeholder, install, dev build, load unpacked, tests, production build, package, permissions summary, auth and privacy model, contributing, clean-room statement, attribution.
- `docs/architecture.md` (as built): components, route lifecycle, message flow, tree retrieval and large-repository fallback sequences, cache, token boundary, degraded modes, future GitHub App notes.
- `docs/clean-room.md`: implemented independently from a written specification and official documentation; no competitor source, assets or branding were consulted or used; Octotree's public repository is old, limited source and current Octotree is proprietary; third-party items are listed in THIRD_PARTY_NOTICES.md.
- `docs/publishing.md` (Web Store checklist): final name; original icons and screenshots; single-purpose description; permission justifications; privacy policy URL; data-use disclosures including the token; support, homepage and source URLs; version bump; production ZIP; no secrets in source maps; no development hosts; no extra permissions; third-party licenses; manual test on the latest stable Chrome; policy review; store assets; works signed out; works without a token on public repositories; uninstall and reinstall; no implied GitHub affiliation; a suggested repository description and topics; decide whether `spec/`, `prompts/` and `START_HERE.md` stay in the public repository.
