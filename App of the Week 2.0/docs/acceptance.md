# Acceptance criteria

Status is filled in as steps pass: `Pass (date)`, `Fail` or `Manual`.

| ID | Criterion | Proving check | Status |
|---|---|---|---|
| A1 | Builds with zero TypeScript errors | `npm run typecheck && npm run build` | |
| A2 | Manifest permissions match the ledger | `npm run verify:package` | |
| A3 | Content scripts can't access the token | unit: token-boundary, plus lint | |
| A4 | Invalid messages are rejected | unit: messages | |
| A5 | Rate-limit headers honored; backoff works | unit: github-client | |
| A6 | A checkpoint is saved and restored | e2e: checkpoint | |
| A7 | After a force-push fixture, files are badged new / changed / unchanged / rebase-only | e2e: interdiff | |
| A8 | The triage card shows every rule item | unit and e2e: triage | |
| A9 | Review comments become a checklist; nit and blocking found by rule | unit: classifier | |
| A10 | Pre-flight lists unresolved blocking items and failing checks | e2e: preflight | |
| A11 | Decoder output is validated; uncited items are dropped | unit: schema-cite | |
| A12 | An injection fixture doesn't change behavior; a banner is shown | unit and e2e: injection | |
| A13 | Tools refuse another owner or repository | unit: same-repo guard | |
| A14 | No remote provider call without consent; private repositories need extra consent | unit: consent | |
| A15 | Model output is rendered as text only | unit: sanitizer | |
| A16 | The status view computes done / blocked / next without AI | unit: status | |
| A17 | The AI-unavailable state explains the reason | e2e: ai-unavailable | |
| A18 | The panel is fully keyboard-operable | e2e: keyboard accessibility | |
| A19 | Disabled modules make zero requests | e2e: module-toggle | |
| A20 | The package has no test flags, tokens or eval | `npm run verify:package` | |
