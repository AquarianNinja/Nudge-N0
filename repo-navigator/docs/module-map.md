# Module map

One line per key module: `path` · purpose and main exports. Update it in the step that creates or changes the module.

- `src/manifest.ts` · manifest source of truth; `buildManifest(version)` emits the baseline MV3 manifest
- `src/shared/brand.ts` · every brand-like string (`BRAND`) so renaming is one edit
- `src/content/bootstrap.ts` · content-script entry point; no visible effect yet
- `src/background/service-worker.ts` · module service worker; answers `PING`
- `src/options/options.html` · options-page shell (placeholder until P15)
- `scripts/build.mjs` · esbuild pipeline: IIFE content bundle, ESM worker/options bundles, `dist/manifest.json` from `src/manifest.ts`; `--e2e` sets the mock-API base, `--production` erases it
- `src/background/api/api-base.ts` · `resolveTestApiBase()` — test-only API origin from the build define (D9)
- `tests/e2e/fixtures.ts` · persistent Chromium context with `dist/` loaded, github.com fixture interception, mock API startup, extension id
- `tests/e2e/mock-api.ts` · local mock GitHub API server (extensible route table)
- `tests/e2e/smoke.spec.ts` · extension loads, worker answers `PING`, content script runs on a fixture page
- `scripts/verify-package.mjs` · production build + forbidden-string scan (test flag, dev hosts, token patterns)
