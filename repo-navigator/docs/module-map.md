# Module map

One line per key module: `path` · purpose and main exports. Update it in the step that creates or changes the module.

- `src/manifest.ts` · manifest source of truth; `buildManifest(version)` emits the baseline MV3 manifest
- `src/shared/brand.ts` · every brand-like string (`BRAND`) so renaming is one edit
- `src/content/bootstrap.ts` · content-script entry point; no visible effect yet
- `src/background/service-worker.ts` · module service worker; answers `PING`
- `src/options/options.html` · options-page shell (placeholder until P15)
- `scripts/build.mjs` · esbuild pipeline: IIFE content bundle, ESM worker/options bundles, `dist/manifest.json` from `src/manifest.ts`
