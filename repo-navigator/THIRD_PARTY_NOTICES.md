# Third-party notices

## Bundled code

The extension ZIP ships **no third-party runtime code**. `package.json` declares no runtime dependencies; everything in `dist/` is built from this repository's own source, including all icons and styles, which are original works.

## Build and test tooling (not bundled; licenses verified from each installed package's manifest, 2026-12-08)

| Package                             | License    | Use                            |
| ----------------------------------- | ---------- | ------------------------------ |
| typescript                          | Apache-2.0 | Compiler                       |
| esbuild                             | MIT        | Bundler                        |
| eslint, typescript-eslint, prettier | MIT        | Linting and formatting         |
| vitest                              | MIT        | Unit/integration test runner   |
| @playwright/test                    | Apache-2.0 | E2E test runner                |
| @axe-core/playwright                | MPL-2.0    | Accessibility checks in E2E    |
| happy-dom                           | MIT        | DOM environment for unit tests |
| fake-indexeddb                      | Apache-2.0 | IndexedDB for unit tests       |
| @types/chrome, @types/node          | MIT        | Type definitions               |

Development-time only: none of these are distributed in the extension ZIP. MPL-2.0 applies to the library as used during testing and does not affect this project's licensing.

## Data sources at development time

GitHub REST API facts were verified against docs.github.com and the published OpenAPI document; Chrome extension platform facts against developer.chrome.com; Playwright behavior against playwright.dev. URLs and dates are recorded per fact in `docs/api.md` and `docs/permissions.md`.

## This project's license

MIT — see `LICENSE`. Not affiliated with, endorsed by, or sponsored by GitHub.
