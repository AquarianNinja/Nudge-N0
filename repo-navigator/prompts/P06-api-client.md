# P06 · GitHub API client core

Follow the session protocol in CLAUDE.md.
Read: `spec/03-github-data.md` (Errors and rate limits, Authentication, GitHub Enterprise), `docs/api.md`, `docs/decisions.md` (D9, D11).

1. `src/background/api/github-client.ts`: per-host base URL and credential lookup, an API-origin allowlist, request building with the documented headers, `Authorization` only for the matching host. In the E2E build only, the test API base from P03 replaces the GitHub origin.
2. Response handling: map statuses to the error taxonomy; parse rate-limit headers into a per-host model; honor `Retry-After` or the reset time; bounded backoff with jitter only where the docs allow; pause the host's queue while limited.
3. `request-coalescer.ts` (identical in-flight requests share one fetch) and a concurrency limiter.
4. A redaction helper used by every log and diagnostic path (the `Authorization` header and token-like strings).
5. Tests with a mocked `fetch`: 200, 401, 403 (rate-limited and forbidden), 404, 409, 422, 429 with `Retry-After`, an exhausted limit, 500/502 then success, malformed JSON, coalescing, the concurrency cap, redaction.

Done when: `typecheck`, `lint` and `test` pass.
