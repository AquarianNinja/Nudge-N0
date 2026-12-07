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
- `src/shared/models.ts` · domain types: RepositoryIdentity, ResolvedRef, TreeEntry/TreeNode, PullRequestFile, RouteContext, TreeResponse, WorkerStatus
- `src/shared/result.ts` · `Result<T, E>` union with `ok`/`err`/`isOk`/`isErr`
- `src/shared/errors.ts` · error taxonomy (9 codes), `SerializedError`, `serializeError`, `isSerializedError`
- `src/shared/messages.ts` · typed request union, `validateRequest`, `sendRequest` (15s timeout + restart retry), `ResponseOf` mapping
- `src/shared/settings.ts` · settings schema v1, `DEFAULT_SETTINGS`, `migrateSettings` (per-key fallback + clamping), payload validators
- `tests/unit/shared-core.test.ts` · unit tests for validators, error taxonomy, result helpers, settings migration
- `src/background/storage/settings-store.ts` · settings get/set/migrate over `chrome.storage.local` (D3) + `onSettingsChanged` subscription
- `src/background/auth/token-store.ts` · token in extension-origin IndexedDB (D4); `credentialSlotId` on save, purge callback on replace/delete
- `src/background/cache/tree-cache.ts` · IndexedDB TreeCache: content-addressed trees, ref→SHA map with freshness window, LRU eviction, per-repo/credential-slot purge
- `tests/mocks/chrome-storage-mock.ts` · in-memory `chrome.storage.local` + `onChanged` mock for unit tests
- `src/background/api/github-client.ts` · GitHubClient: per-host base URL (GHE + E2E swap), documented headers, host-matched Authorization, status→error mapping, bounded server retry
- `src/background/api/rate-limit-controller.ts` · per-host rate state from documented headers; pause-while-limited snapshots
- `src/background/api/request-coalescer.ts` · identical in-flight requests share one fetch
- `src/background/api/concurrency-limiter.ts` · bounded concurrent request queue
- `src/background/api/redact.ts` · redactText/redactHeaders/redactError for every log and diagnostic path
- `src/background/data/normalize.ts` · Git Trees DTO → domain normalization, folders-first natural ordering, truncated→lazy TreeResponse
- `src/background/data/ref-resolver.ts` · D5 resolution: candidate prefixes, matching-refs heads/tags, segment-boundary matching, tag peel, SHA refs, default-branch fallback, ref cache
- `src/background/data/tree-loader.ts` · recursive root tree + non-recursive directory loads, tree-cache integration
- `src/background/data/pr-files.ts` · PR files pagination with documented 3000 max → truncated flag
- `scripts/gen-tree-fixture.mjs` · writes 100k-entry complete + truncated tree fixtures to tests/fixtures/generated/ (git-ignored)
- `src/background/router.ts` · message router: sender + shape validation, 6 handlers, always Result, no credentials in responses
- `tests/e2e/tree-fetch.spec.ts` · content script → worker → mock API tree fetch; GET_STATUS envelope shape
