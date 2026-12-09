[Paste the Standard Preamble here, then the text below.]

PHASE 2: IDENTITY, ENTITLEMENT, METERING AND BYOK. Tasks T-2.1 to T-2.4
(T-2.5 executes later, inside Phase 11). Service: CS-01. Depends on:
Phase 1. Requirements: APP01-F070, APP01-F071, APP01-F071.1, APP07-F022,
APP01-F005, APP01-F068.

YOUR TASKS:
1. T-2.1 Accounts, sign-in, sessions, offline session policy (APP01-F070).
   Account always required, no guest mode. Offline use through retained
   sessions with the OQ-35 validity as a configurable placeholder. An account
   never enables uploads or sharing by itself.
2. T-2.2 Plans, entitlement engine, metering, credits (APP01-F071,
   APP01-F071.1). Free, Pro and BYOK at launch. No hard-coded prices: pricing
   comes from configuration. Buy once, unlocked on every platform; seat
   removal ends access everywhere. Bot concurrency default of 3 is controlled
   by this engine (APP02-F012 hook).
3. T-2.3 Metering and Authorization middleware with usage estimator and
   budgets (APP07-F022). Every chargeable AI call passes this middleware
   (X-15). Estimates before chargeable work; global, per-meeting and
   per-template budgets, separate for Pro and BYOK; tokens, minutes, credits
   and money never interchangeable; active recordings never interrupted for
   cost; no automatic purchases or overages.
4. T-2.4 BYOK keys: device secure storage (Keychain, Keystore, OS credential
   protection) and the encrypted server-side web vault (APP01-F005,
   APP01-F068). Keys never in plaintext, logs or browser storage; vault
   usable only by the owner's signed-in sessions (risk R-12); rotation,
   expiry, revocation, audit without secrets; OAuth and short-lived tokens
   preferred. Encrypted key sync is Part 2, Should Have: hook only.

DO NOT BUILD: team seat management (APP01-F072), admin feature access
(APP07-F015), in-app support form (APP01-F074), AI help assistant
(APP01-F075), private usage statistics (APP01-F066): all later. Account
closure (APP02-F036 / T-2.5) waits for Phase 11.

SWARM: per the Standard Preamble. SA-1 pays special attention to key storage
and the web vault; SA-4 to entitlement timing and budget check orderings
(OQ-26 placeholder); SA-6 confirms APP07-F022's estimator exists before any
chargeable work.
