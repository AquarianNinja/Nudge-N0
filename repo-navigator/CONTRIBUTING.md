# Contributing

Thanks for helping improve Repo Navigator for GitHub.

## Development setup

Requirements: Node.js 22 (`.nvmrc` pins the version) and npm.

```sh
npm ci
npm run build     # writes dist/
npm run dev       # watch mode
```

Load `dist/` via `chrome://extensions` → **Developer mode** → **Load unpacked**.

## The gate (run before every PR)

```sh
npm run format:check
npm run lint -- --quiet
npm run typecheck
npm test
npm run package && npm run verify:package
npm run test:e2e
```

CI (`.github/workflows/ci.yml`) runs exactly this on every push and PR.

## Commit convention

[Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `test:`, `docs:`, `chore:`, `refactor:`. Keep commits focused; the changelog is written from them.

## Ground rules

- **Clean-room.** Never copy UI, code, icons or copy from other GitHub-tree extensions. All assets and text are original.
- **Verify before use.** New GitHub endpoints, Chrome APIs, manifest keys or permissions need a row with a doc URL in `docs/api.md` or `docs/permissions.md`. Anything unverifiable goes in `docs/progress.md` under "Unverified" instead of being guessed.
- **Permissions are baseline.** `storage` + `https://api.github.com/*` + a content script on `https://github.com/*`. Proposals that add permissions or `web_accessible_resources` need explicit maintainer approval.
- **Token boundary.** The token never leaves privileged storage + service worker. Never log it, render it, or put it in page-accessible storage.
- GitHub selectors live only in `src/content/github/dom-adapter.ts`, each with a fallback and a fixture test.
- No new runtime dependencies; dev dependencies are fine (list new ones in `docs/progress.md`).

## Pull requests

`.github/PULL_REQUEST_TEMPLATE.md` lists the gate as a checklist. Keep PRs small; describe behavior changes and any spec deviations.

## Reporting bugs and security issues

Bugs: `.github/ISSUE_TEMPLATE/bug_report.md`. Security: `SECURITY.md` (private reporting only).
