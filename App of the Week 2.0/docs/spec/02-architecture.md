# Architecture

- `src/background` (MV3 module service worker): GitHub client, AI router, consent, storage, message handlers.
- `src/sidepanel`: the UI (plain DOM).
- `src/content`: page detection and `dom-adapter.ts` only. Minimal injection: an optional "Open Changewise" button.
- `src/options`: token, AI providers, consents, module toggles.
- `src/shared`: types, message schemas (hand-written validators), `glossary.json`.

Modules register `{id, title, appliesTo: 'pr' | 'issue' | 'both', render(ctx)}`. Disabled modules make no API calls.

Build: esbuild (content script as IIFE; service worker, side panel and options as ESM). TypeScript strict.
