# P05 · Storage layer

Follow the session protocol in CLAUDE.md.
Read: `spec/02-storage-and-token.md`, `docs/decisions.md` (D3, D4, D10).

1. Settings store over `chrome.storage.local`: get and set with defaults and migration, plus an `onChanged` subscription helper usable from content scripts.
2. Token store per D4 in `src/background/auth/`. The options page may import it; content code can't, because of the lint rule. Saving generates a new `credentialSlotId`; deleting purges credential-scoped data.
3. `TreeCache` over IndexedDB in `src/background/cache/`: content-addressed tree records, the `ref → SHA` map with timestamps and a freshness window, a size budget with LRU eviction, clear all and clear per repository, credential-slot tagging, schema migration, one transaction per write.
4. A `chrome.storage` mock and `fake-indexeddb` for tests. Unit tests for each behavior above, including eviction order and the purge on token delete.

Done when: `typecheck`, `lint` and `test` pass.
