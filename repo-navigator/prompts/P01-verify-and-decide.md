# P01 · Verify facts and lock decisions (no application code)

Follow the session protocol in CLAUDE.md.
Read: `docs/decisions.md`, `docs/api.md`, `docs/permissions.md`, `spec/02-storage-and-token.md`, `spec/03-github-data.md`, `spec/07-security-privacy-permissions.md`.

1. `git init` and commit the seed files: `chore: seed spec and plan`.
2. Verify these facts in official docs. Use one targeted WebFetch per page that asks only for the facts listed, 15 fetches at most. Anything still unclear goes under Unverified.
   a. Git Trees: the recursive option, the `truncated` flag, current size limits, entry `type` and `mode` values (including submodules and symlinks).
   b. Refs: resolving a branch, tag or SHA to a commit and its root tree SHA; whether an endpoint lists refs by prefix; where `default_branch` comes from; the status for an empty repository.
   c. Pull-request files: pagination and page size, any maximum file count, `status` values including renamed and the previous-filename field.
   d. Rate limits: header names, `Retry-After` and reset guidance, secondary limits, conditional requests and how `304` responses count; CORS support and exposed headers (for D11).
   e. Fine-grained tokens: the minimum read-only permission for each endpoint above; the cheapest documented way to validate a token.
   f. Chrome: which storage areas content scripts can read and what `setAccessLevel()` supports (areas, minimum Chrome version); which origin's IndexedDB a content script uses compared with the service worker and options page; the MV3 service-worker lifecycle; `host_permissions` and cross-origin fetch from the worker.
   g. Playwright: loading an unpacked MV3 extension, reaching its service worker, headless support.
3. Record results compactly: one row per endpoint in `docs/api.md`; one row per manifest entry or Chrome API in `docs/permissions.md`; Playwright facts in its Tooling table.
4. Mark each decision D1 to D12 Confirmed, or Changed with a one-line reason. If the facts behind D4 differ from the spec, propose the alternative.
5. Commit: `docs: verified facts and decisions`.

Gate: reply in at most 10 lines instead of 5: changed decisions and why, unverified items, anything in `spec/` you would change. Then wait for my approval.
