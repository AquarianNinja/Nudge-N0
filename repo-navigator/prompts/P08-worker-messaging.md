# P08 · Service-worker messaging

Follow the session protocol in CLAUDE.md.
Read: `spec/01-architecture.md` (Responsibilities, Messages), `docs/decisions.md` (D12).

1. A message router in `service-worker.ts`: validates shape and sender (this extension only); dispatches `RESOLVE_REF`, `GET_REPOSITORY_TREE`, `GET_DIRECTORY_TREE`, `GET_PULL_REQUEST_FILES`, `GET_STATUS` and `CLEAR_CACHE`; always returns a `Result`; never returns credentials.
2. Restart safety: no correctness-critical globals, idempotent handlers, state re-read from storage when the worker wakes.
3. Unit tests: an unknown type is rejected, a foreign sender is rejected, `GET_STATUS` exposes only the rate limit and "token configured".
4. E2E against the mock API: from a fixture page, the content script requests a repository tree through the real worker and receives it.

Done when: the unit checks and `test:e2e` pass.
