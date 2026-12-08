# Repo Navigator for GitHub

A clean-room Manifest V3 Chrome extension that adds an IDE-like repository navigator to github.com: a file tree with semantic icons, local fuzzy search, and a pull-request changed-files tree.

![screenshot placeholder — add a screenshot of the sidebar on a github.com repository](docs/screenshot-placeholder.png)

- Works signed-out on public repositories (unauthenticated GitHub API, 60 req/h core limit).
- Optional filter that hides generated and vendor paths (`node_modules/`, `vendor/`, `dist/`, `build/`, `*.min.js`/`*.min.css`, lockfiles) from the tree and search; off by default, toggled in the options page, with a visible hidden-count notice.
- Optional personal-access token for higher rate limits; the token never leaves the extension's privileged storage except toward `api.github.com`.
- No analytics, no telemetry, no remote code. All requests go to `https://api.github.com`.

## Install (prebuilt, no build step)

The latest production build is committed to this repository:

1. Download [`repo-navigator/artifacts/repo-navigator-for-github-v0.1.0.zip`](https://github.com/AquarianNinja/Nudge-N0/raw/main/repo-navigator/artifacts/repo-navigator-for-github-v0.1.0.zip).
2. Unzip it; the folder contains `manifest.json` plus the runtime files.
3. In Chrome: open `chrome://extensions`, enable **Developer mode**, click **Load unpacked**, and select the unzipped folder.

Alternatively, load `repo-navigator/dist/` from a repository checkout the same way.

## Install (from source)

```sh
npm ci
npm run build
```

Then in Chrome: open `chrome://extensions`, enable **Developer mode**, click **Load unpacked**, and select the `dist/` directory.

## Development build

```sh
npm run dev      # esbuild watch; reload the extension after changes
```

Type checking and linting: `npm run typecheck`, `npm run lint`, `npm run format:check`.

## Tests

```sh
npm test         # unit and integration tests (Vitest)
npm run test:e2e # Playwright E2E against github.com fixtures (builds for E2E first)
```

## Production build and package

```sh
npm run build           # production dist/ (no test hooks, no source maps)
npm run package         # production build + Web Store ZIP in artifacts/
npm run verify:package  # rebuilds and proves: runtime files only, every manifest entry justified in docs/permissions.md, no dev hosts, no test flags, no token-like strings; validates the ZIP against dist/ when one exists
```

## Permissions summary

| Permission                                 | Why                                                                    |
| ------------------------------------------ | ---------------------------------------------------------------------- |
| `storage`                                  | Settings (sidebar state, width, preferences) in `chrome.storage.local` |
| `https://api.github.com/*` host permission | Lets the service worker call the documented GitHub REST API            |
| Content script on `https://github.com/*`   | Mounts the sidebar on repository and pull-request pages                |

Every manifest entry is justified with a doc URL in [`docs/permissions.md`](docs/permissions.md); `verify:package` fails if the manifest drifts from that table.

## Authentication and privacy model

The optional token is entered only on the options page, stored only in the extension origin's IndexedDB (unreachable from content scripts), read only by the service worker, and sent only to `api.github.com` as an `Authorization` header. It is never rendered back, never logged, never written to page storage or the DOM. Details: [`PRIVACY.md`](PRIVACY.md), [`docs/security.md`](docs/security.md).

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md). Commits follow [Conventional Commits](https://www.conventionalcommits.org/).

## Clean-room statement

This extension was implemented independently from a written specification and official documentation. No competitor source, assets or branding were consulted or used; see [`docs/clean-room.md`](docs/clean-room.md). Third-party items are listed in [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md). Not affiliated with GitHub.

## CI

![CI](https://github.com/AquarianNinja/Nudge-N0/actions/workflows/ci.yml/badge.svg)
