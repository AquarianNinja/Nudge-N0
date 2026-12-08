# Security, privacy, permissions

Install-time: `storage`, `sidePanel`; hosts `github.com` and `api.github.com`. Optional: AI provider hosts. A write-scope token only if posting is ever enabled (not in v1).

Token: fine-grained personal access token, read-only (contents, pull requests, issues, metadata, checks; confirm the exact permission names in P01). Stored in extension-origin IndexedDB.

Consent ledger: `{provider, scope: 'public' | 'private', grantedAt}`; revocable in options.

Prompt injection: see CLAUDE.md rule 5. A banner appears when suspicious phrases are detected; the same-repo tool guard is unit-tested.

No telemetry. Privacy policy and Limited Use statement go in `docs/store/` (written in P19).
