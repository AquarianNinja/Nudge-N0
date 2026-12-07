# P04 · Shared core

Follow the session protocol in CLAUDE.md.
Read: `spec/01-architecture.md` (Messages), `spec/03-github-data.md` (the error taxonomy line only), `spec/04-sidebar-tree.md` (Domain model), `spec/06-options-modules.md` (the settings list), `docs/decisions.md` (D3, D12).

1. `src/shared/models.ts`: the domain types from the spec. No API DTOs here.
2. `src/shared/result.ts` and `src/shared/errors.ts`: a `Result` type and the error taxonomy (`rate_limited` carries `resetAt`).
3. `src/shared/messages.ts`: the request/response union, hand-written runtime validators (no validation library), and a send helper with a timeout and one retry when the worker restarted.
4. `src/shared/settings.ts`: typed defaults, `schemaVersion`, a migration function, validation of stored values.
5. Unit tests: validators accept good messages and reject malformed or unknown ones; migrations; defaults.

Done when: `typecheck`, `lint` and `test` pass.
