# Storage, cache and the token boundary

## Settings
Typed defaults in `src/shared/settings.ts`, a `schemaVersion` and migrations; changes apply live in open tabs without reload. Storage area per decision D3. Never `storage.sync` for anything credential-related.

## Tree cache
IndexedDB in the extension's origin, behind a mockable `TreeCache` interface.
- Content-addressed tree data, keyed by `host + owner + repo + treeSha + schemaVersion`.
- A separate small `ref → commit/tree SHA` map with timestamps and a short freshness window.
- Configurable size budget, LRU eviction, clear all, clear per repository, schema migration, one transaction per write (a terminated worker can't leave a corrupt entry).
- Partitioned by host and credential: saving a token generates a random `credentialSlotId`; entries fetched with that token carry it; removing or replacing the token purges them. Never derive an identifier from the token itself.

## Token boundary
- Entered only in the options page, read only by the service worker, sent only to the configured API origin as an `Authorization` header.
- Content scripts must not be able to read it. `chrome.storage.local` is readable from content scripts by default, hence decision D4.
- Never in the DOM, URLs or query strings, `CustomEvent`/`postMessage`, page storage, logs, error messages, diagnostics, source maps or fixtures. Diagnostic helpers redact `Authorization`.
- Enforced structurally: a lint rule stops `src/content/**` from importing `src/background/**`.
- Removing the token clears credential-scoped cache entries and status.
