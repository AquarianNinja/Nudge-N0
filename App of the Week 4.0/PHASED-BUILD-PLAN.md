---
name: "phased-agent-build-plan"
title: "Phased Build Plan for AI Coding Agents (CKPT-008)"
type: "text/markdown"
---

# Phased Build Plan for AI Coding Agents

**Source of truth:** `MASTER_PRODUCT_DECISIONS v-4.0.md` (CKPT-008). This plan repackages the dossier's own 71-task build guide (PART B, Section 20) into 16 self-contained phases that AI coding agents (Antigravity, Claude Code, Cursor, Codex) can each complete in one or more focused sessions, with every R1 requirement built exactly as specified.

**Why phased this way:** one agent engagement cannot build 137 R1 items across 7 clients (risk R-01). The dossier itself recommends a slice (X-24): each phase is small enough to verify, ordered so nothing is built before its dependencies, and every phase carries traceable requirement IDs.

---

## 1. How to run this plan

1. **One phase per agent engagement.** Paste the Universal Protocol (Section 2) plus the phase's detail block (Section 4) into the agent. The agent must read the master file's Sections 0-4 and 17-19 first. Within the engagement the main agent works as an orchestrator: it develops the phase, then runs the Verification Swarm (Section 2.1) over the whole codebase before the phase can close.
2. **Never skip ahead.** A phase may start only when every phase it depends on is complete and its BLOCK items are resolved.
3. **The master file wins.** If this plan and the dossier ever conflict, the dossier wins. Update this plan, never the dossier's IDs.
4. **Traceability.** Requirement IDs go in code comments, tests and commit messages (e.g. `APP01-F007.6`). Each phase ends with an updated traceability record (requirement ID → code → tests).
5. **Definition of Done (every phase):** acceptance criteria pass automated tests; the Verification Swarm gate passes (zero Sev-1 and Sev-2 findings); accessibility and light/dark themes honored; no silent data loss; lineage registered for derived artifacts; consent, access policy, Local Only and logging rules verified; no placeholder presented as finished.
6. **Machine check:** the master file's Section 20.8 JSON is the machine-readable plan; agents can parse it to validate task order.

### Execution order at a glance

| Phase | Name | Tasks | R1 reqs | Depends on | Can run in parallel with |
|---|---|---|---|---|---|
| P0 | Decision Gate | T-0.1 to T-0.4 | 0 (human) | none | P0 starts alone |
| P1 | Engineering Foundation | T-1.1 to T-1.4 | 1 | P0 | - |
| P2 | Identity, Entitlement, Metering, BYOK | T-2.1 to T-2.4 (T-2.5 late) | 7 | P1 | P3, P14.1 |
| P3 | Data Core, Versioning, Lineage, Storage | T-3.1 to T-3.5 | 8 | P1 | P2 |
| P4 | Capture and Recording Sessions | T-4.1 to T-4.9 | 13 | P3 | P5.1, P11.1, P12.1, P13.1 |
| P5 | Processing Reliability and Recovery | T-5.1 to T-5.3 | 7 | P3 + T-1.4 | P4 |
| P6 | Media Pipeline and Transcription | T-6.1 to T-6.5 | 12 | P5 + P0 spike | P7 after T-6.3 |
| P7 | Speaker Identity | T-7.1 to T-7.3 | 16 | P6 | P8 |
| P8 | Text Processing Pipeline | T-8.1 to T-8.3 | 11 | P6 (T-6.3) | P7 |
| P9 | AI Generation Engine | T-9.1 to T-9.8 | 13 | P8 + P10.1 | P10 |
| P10 | Knowledge, Search, Action Center, MCP | T-10.1 to T-10.3 | 5 | P6 + P11.1 | P9 |
| P11 | Sharing, Export, Deletion, Redaction | T-11.1 to T-11.6 + T-2.5 | 25 | P3 | P4, P12.1 |
| P12 | Calendar, Bot, Scheduler, Dev Tools | T-12.1 to T-12.5 | 16 | P2 + P4 | late waves |
| P13 | Personal Notes, Keyboard, Team Chat | T-13.1 to T-13.3 | 4 | P8 + P9.8 | P10-P12 |
| P14 | Clients and Design System | T-14.1 to T-14.3 | 0 (enabling) | P0 + most phases | T-14.1 very early |
| P15 | Quality, Release Gates, Launch | T-15.1 to T-15.4 | 0 (gates) | P14.3 | alone, last |

### R1a / R1b slice (recommended, needs your approval as X-24)

- **R1a, the core product** (Phases P0-P11, P13.1-P13.2, P14): capture → transcription → speakers → text → AI notes → search → sharing → export. A complete, shippable meeting-notes product on its own.
- **R1b, the agent layer** (T-12.2, T-12.3, T-12.4, T-10.3, T-12.5, T-13.3): meeting bot, delegation, booking scheduler, MCP, CLI, Team Chat and NanoBots.
- Shipping R1a first matches the dossier's own gating: the bot, scheduler, chat and MCP depend on the widest set of earlier services and carry the most external approvals (OQ-16, OQ-55, platform bot policies).

---

## 2. Universal Protocol (paste at the top of every phase prompt)

```text
You are building part of an AI meeting notes and transcription app from a frozen
requirements dossier. Read MASTER_PRODUCT_DECISIONS v-4.0.md, Sections 0-4 and
17-19, before any code.

Rules:
1. Build ONLY the requirement IDs and tasks listed in this phase. Never build
   Should Have, Could Have, Later, EXCLUDED, or "AI recommendations awaiting
   approval" items. If a later item needs a data-model hook, add the hook only,
   never the feature.
2. Do not invent answers to open questions (OQ-nn). Implement configurable
   placeholders and list the OQ IDs you touched in your report.
3. Every chargeable AI call goes through the CS-01 metering middleware. Every
   capture start goes through the CS-14 Consent Gate. Every share path
   evaluates the CS-15 Access Policy engine. Every derived artifact registers
   lineage in CS-02.
4. Implement inside the owning canonical service (CS-01..CS-21). If a needed
   capability belongs to another service, extend that service; never duplicate.
5. Cite requirement IDs (e.g. APP01-F007.6) in code comments, tests and commits.
6. Keep RG-02 (biometric) features behind a feature flag, disabled, until legal
   sign-off. RG-01 (prompt injection) tests run in CI.
7. Workflow per task: load each requirement's full Section 9 entry; plan data
   entities and states from the State Machine Registry; write tests first;
   implement; verify unit + integration + privacy tests; confirm no secrets or
   meeting content in logs; update traceability; report what was built, tests
   passed, and open questions raised.
8. Done means: acceptance criteria pass; no silent data loss; recovery paths
   tested; docs updated; no placeholder presented as finished.
9. After the phase's last task, switch to orchestrator role and run the
   Verification Swarm (Section 2.1 of the build plan) over the WHOLE codebase:
   spawn the reviewer sub-agents in parallel, triage and fix their findings,
   and re-run the swarm until the gate passes. Never report the phase complete
   before the swarm gate passes.
```

### 2.1 Verification Swarm (runs at the end of every phase, inside the same agent)

After the phase's last task passes its own unit and integration tests, the main agent switches to **orchestrator role** and spawns a swarm of parallel reviewer sub-agents. Each sub-agent reviews the **whole codebase**, not just the phase's diff, because the most expensive defects hide in cross-phase wiring and regressions in earlier phases.

**Sub-agent roster (spawn in parallel, one per lens):**

| Sub-agent | Lens | What it hunts |
|---|---|---|
| SA-1 Security and Privacy Auditor | cybersecurity | SQL/command/prompt injection, secrets in code or logs, authorization gaps on every endpoint, Local Only network leaks, missing rate limits, insecure storage, unsafe deserialization, dependency CVEs |
| SA-2 UI and Design Reviewer | visual design | design-token violations, light/dark theme breakage, layout overflow and truncation, spacing and alignment drift, missing empty/loading/error states, contrast failures, missing accessibility labels, touch targets under 48dp, icon misuse |
| SA-3 Form and Input Validator | field types | wrong textbox and keyboard types (email vs number vs password vs URL), missing or wrong validation rules, max lengths, autocomplete attributes, error message quality, paste behavior, IME and autocorrect corruption, clipboard handling |
| SA-4 Workflow and State Tester | behavior | every State Machine Registry transition, unreachable or dead states, race conditions, interrupted flows (crash, network loss, permission change, app kill), retry and duplicate paths, forgot-to-stop and recovery cases, consent and budget gates bypassed by unusual orderings |
| SA-5 Cross-Linkage Defect Hunter | integration | cross-phase wiring: event-bus contract mismatches, API signature drift between services, derived artifacts missing lineage registration, a feature calling an AI provider directly instead of the metering middleware, stale imports, breaking changes to earlier phases, sharing paths that skip the Access Policy engine |
| SA-6 Regression and Requirements Verifier | traceability and scope | re-runs every requirement ID's acceptance criteria from all completed phases; previously passing tests must still pass; flags scope creep (any Should/Could/Later/Excluded item implemented) and missing items (any R1 ID without code and tests) |

**Swarm rules:**

1. Sub-agents run in parallel, read-only: they report defects, they never edit code. The main agent owns every fix.
2. Report format per finding: `SW-<phase>-nn` ID, severity (Sev-1 blocking, Sev-2 major, Sev-3 minor), file and line, requirement or task ID affected, reproduction steps, suggested fix.
3. The main agent triages all findings, fixes every Sev-1 and Sev-2, then re-runs the affected sub-agents. Loop until zero Sev-1 and Sev-2 remain and the Sev-3 list is accepted or fixed.
4. **Swarm gate:** a phase closes only when the gate passes. The swarm report is attached to the phase report, and SA-6's traceability table updates the running requirement-to-code-to-tests record.
5. No new features may be added while fixing swarm findings; a fix that changes behavior must cite the requirement ID that authorizes it.
6. On P15 the swarm graduates into the release campaign: SA-1 deepens into the RG-01 penetration test (T-15.1) and SA-4 into the end-to-end campaign (T-15.3); SA-2, SA-3 and SA-5 cover all seven clients against the parity matrix (X-18).

---

## 3. Phase dependency map

```mermaid
flowchart TD
  P0["P0 Decision Gate"] --> P1["P1 Engineering Foundation"]
  P1 --> P2["P2 Identity and Metering"]
  P1 --> P3["P3 Data Core and Storage"]
  P3 --> P4["P4 Capture and Recording"]
  P3 --> P5["P5 Processing and Recovery"]
  P2 --> P6["P6 Transcription"]
  P5 --> P6
  P6 --> P7["P7 Speaker Identity"]
  P6 --> P8["P8 Text Processing"]
  P8 --> P9["P9 AI Generation Engine"]
  P6 --> P10["P10 Search, Actions, MCP"]
  P3 --> P11["P11 Sharing, Export, Redaction"]
  P2 --> P12["P12 Calendar, Bot, Scheduler"]
  P4 --> P12
  P9 --> P13["P13 Notes Store, Keyboard, Chat"]
  P9 --> P14["P14 Clients and Design System"]
  P14 --> P15["P15 Gates and Launch"]
  P7 --> P15
  P10 --> P15
  P11 --> P15
  P12 --> P15
  P13 --> P15
```

---

## 4. Phase details

### P0 · Decision Gate (human decisions, no product code)

**Tasks:** T-0.1 (approve consolidation rules X-01..X-24), T-0.2 (choose technology stack and hosting region, answers OQ-57), T-0.3 (on-device model spike: bundled speech, summary and diarization models, answers OQ-01 and OQ-02 with measured benchmarks), T-0.4 (legal workstreams: CF-03 recording consent, RG-02 biometrics, booking payments OQ-55, server audio retention OQ-36).

**Why first:** every later phase is stack-agnostic until T-0.2 passes; BLOCK items X-18 to X-23 must be answered here.

**Exit criteria:** RULE items approved or changed; BLOCK items answered or owned with dates; stack documented per client and backend; benchmark results recorded; legal owners and timelines set.

**Agent role:** T-0.3 is the only agent-executable task here (build and run the benchmark harness). T-0.1, T-0.2, T-0.4 are product-owner decisions the agent can only prepare materials for.

---

### P1 · Engineering Foundation (CS-01, CS-14, CS-20, CS-21)

**Tasks and requirements:**
- T-1.1 Repository, CI/CD, environments, secrets management (`APP01-F068` part 1). Reproducible builds for all clients and backend; automated secret scan; app-owned provider keys never in distributed apps.
- T-1.2 Shared service layer, event bus, feature flags, release-gate framework. RG-01 and RG-02 exist as enforceable, testable gates; features can ship dark.
- T-1.3 Observability and privacy-safe logging. Automated test proves logs never contain audio, transcripts, notes, names or keys.
- T-1.4 Notification service (dedupe, privacy-safe previews, X-17) and scheduler/digest engine (X-03, one engine for reports, briefings, alerts).

**Build guardrails:** no feature logic beyond the four infrastructure pieces; no third-party analytics by default (APP01-F066 is Could Have).

---

### P2 · Identity, Entitlement, Metering and BYOK (CS-01)

**Tasks and requirements:**
- T-2.1 Accounts, sign-in, sessions, offline session policy (`APP01-F070`). Account always required, no guest mode; offline sessions per OQ-35 placeholder; an account never enables uploads or sharing by itself.
- T-2.2 Plans, entitlement engine, metering, credits (`APP01-F071`, `APP01-F071.1`). Free, Pro and BYOK at launch; no hard-coded prices; buy once, unlocked on every platform; bot concurrency default 3 controlled here.
- T-2.3 Metering and Authorization middleware with usage estimator and budgets (`APP07-F022`). Every chargeable AI call passes this middleware (X-15); estimates before chargeable work; tokens, minutes, credits and money never interchangeable; active recordings never interrupted for cost.
- T-2.4 BYOK keys: device secure storage (Keychain/Keystore) and encrypted server-side web vault (`APP01-F005`, `APP01-F068`). Keys never in plaintext, logs or browser storage; vault usable only by the owner's signed-in sessions (risk R-12).
- T-2.5 Account closure with export prompt and 30-day grace (`APP02-F036`). Schedule late: depends on T-3.3, T-11.3, T-11.4. Cancelling never deletes data; links, MCP and calendar revoked and voice profiles deleted immediately on closure.

**Build guardrails:** no team seat management (APP01-F072, Should), no admin feature access (APP07-F015, Should), no in-app support form (APP01-F074, Should); support contact URL only.

---

### P3 · Data Core, Versioning, Lineage, Storage and Sync (CS-02, CS-03)

**Tasks and requirements:**
- T-3.1 Canonical data model and Artifact Versioning service (`APP01-F008`, `APP01-F025`, `APP01-F025.1`, `APP07-F043`). One versioning service for transcripts, notes, templates, MindNotes, audio and voice profiles (X-09); meetings exempt from personal history retention; re-transcription produces versions.
- T-3.2 State Machine Registry. One machine per domain (Recording, Processing, Upload, Sync, Recovery, Deletion, Redaction, Bot, Action, Invitation, Enhancement), resolving X-05 and OQ-42; all UI labels derive from the registry.
- T-3.3 Artifact Lineage Graph. Every derived artifact records its sources (X-13); a propagation job can enumerate all descendants of a meeting or passage.
- T-3.4 Storage, personal cloud library, Local Only enforcement (`APP01-F067` core safeguards, `APP01-F067.1`, `APP01-F004`). Opted-in (never Local Only) meetings visible on web, desktop and mobile; offline queues, conflict detection, no silent overwrites; a network test proves Local Only meetings never leave the device.
- T-3.5 Live update delivery (`APP02-F015`). Silent refresh that waits while the user has unsaved edits.

**Build guardrails:** no advanced sync schedules (APP01-F069, Should); no verifiable-privacy proof or residency choice (APP16-F002/F003, Could).

---

### P4 · Capture and Recording Sessions (CS-04, CS-14, CS-21)

**Tasks and requirements:**
- T-4.1 RecordingSession engine and channel model (`APP01-F024`, `APP07-F018`, `APP01-F058`). One session model for every capture source (X-12); one meeting per account, extra devices join as channels; several phones in one room feed multichannel transcription.
- T-4.2 Consent Gate service (`APP07-F016`). No audio captured before required consent (X-16); standing consent disabled until legal approval; consent kept distinct from biometric consent.
- T-4.3 Mobile quick start, Live Activities, context-preserving retry (`APP01-F055`, `APP01-F055.1`). Action Button, Back Tap, AssistiveTouch, Shortcuts after consent; retry keeps template and configuration; never duplicates sessions.
- T-4.4 Desktop capture with system audio and meeting detection (`APP16-F001`). Detected calls prompt "Record?", never silent auto-recording.
- T-4.5 Browser microphone recording in the owner web app (`APP02-F039`). Microphone-only; online-call warning; Local Only clearly unavailable on the web.
- T-4.6 Apple Watch remote control and bookmarks (`APP01-F059`). Bookmarks stored as Anchor entities (X-06); watch records audio only in the later APP01-F059.1.
- T-4.7 Feedback, sound meter, forgot-to-stop safeguards (`APP01-F061`, `APP01-F061.1`, `APP01-F062`). Live meter on every platform; silence alert never stops recording automatically.
- T-4.8 Resume a saved meeting (`APP07-F023`). Consent re-checked on resume; gaps marked; budget check on regeneration.
- T-4.9 Photo moments (`APP13-F001`). Photos as Anchors with OCR text; covered by redaction lineage.

**Build guardrails:** no Watch recording (APP01-F059.1), no template-based start (APP01-F057), no in-call add-ons (APP11-F003), no ambient buffer (APP14-F001, legal-gated Should).

---

### P5 · Processing Reliability and Recovery (CS-05)

**Tasks and requirements:**
- T-5.1 Processing Center, background queue, progress and ETA (`APP01-F007`, `APP01-F007.1`, `APP01-F007.2`). Back-to-back meetings never wait; honest states (Calculating Estimate, Waiting to Start, Estimate Unavailable); 100% only when genuinely complete; Transcript Ready vs AI Notes Ready distinguished.
- T-5.2 Offline upload and actionable diagnostics (`APP01-F007.3`, `APP01-F007.5`). Wi-Fi Only default; resumable uploads from verified progress; retry never duplicates; final "too short / no meaningful audio" states without a Retry button.
- T-5.3 Crash recovery and Recovery and Continuity Center (`APP01-F007.4`, `APP01-F007.6`). Microphone never reactivated automatically after crash or reboot; short vs long interruption rules; web "Leave page?" warning; no duplicate bots or sessions on reconnect.

**Exit criterion:** it is provably impossible to lose a recording through any failure path.

---

### P6 · Media Pipeline and Transcription (CS-06, CS-07)

**Tasks and requirements:**
- T-6.1 Import, large media, batch, Migration Studio (`APP01-F014`, `APP01-F015`, `APP02-F033`, `APP07-F051`). One recording in, one meeting out; automatic sections at natural pauses never shown as separate meetings; 5 GB/20 GB/50 GB configurable targets; Otter and Granola migration first, duplicate-safe.
- T-6.2 Audio Enhancement Part A (`APP09-F001`). Original always kept; enhanced versions labelled; smart transcription-source choice; Before/After comparison and Audio Quality Report.
- T-6.3 Transcription orchestrator (`APP01-F001`, `APP01-F002`, `APP01-F006`, `APP01-F010`, `APP01-F012`). Model catalogue with accuracy and speed ratings; per-meeting on-device or cloud choice (C-07); live transcript kept as its own version; models preloaded.
- T-6.4 Transcript versions and multichannel merge (`APP01-F020`). Per-channel transcription merged into one chronological transcript with channel IDs and global timestamps.
- T-6.5 Transcript editor with tracked edits (`APP01-F021`). Edits create tracked versions; originals preserved. (Low-confidence review, APP01-F021.1, is Should Have: hook only.)

**Build guardrails:** no downloadable extra on-device models (APP01-F003, Should: one bundled model only), no human-verified transcripts (APP15-F001), no multilingual transcription beyond storing the language field (C-09).

---

### P7 · Speaker Identity (CS-08)

**Tasks and requirements:**
- T-7.1 Diarization engines, local and online (`APP01-F016`, `APP01-F018`). Provider-native labels used where available.
- T-7.2 Identity Resolution service and all naming sources (`APP01-F017`, `F017.1`, `F017.2`, `APP07-F002`, `F003`, `F003.1`, `F004`, `F006`, `F008`, `F009`, `F010`, `F011`, `F014`). Precedence: Manual > consented recognition > meeting-window names > high-confidence clues > Speaker N (X-14). Unresolved speakers always stay "Speaker N". Renames relabel display text only, never reassign actions; reassignment is a separate authorised workflow. Contact names owner-only, never exported or synced as shared labels.
- T-7.3 Consent-based cross-meeting recognition behind the RG-02 flag (`APP07-F012`). Build fully, ship disabled: consent-based enrolment, stable IDs, encrypted local-first embeddings, review/confirm/reject/merge, deletion and withdrawal.

**Exit criteria:** identity warning appears in transcript view and before export or share; the RG-02 gate blocks production enablement until legal sign-off (T-15.2).

---

### P8 · Text Processing Pipeline (CS-09)

**Tasks and requirements:**
- T-8.1 Dictionary, categories, limits, personal learning (`APP01-F011`, `APP01-F026`, `APP01-F027`, `APP01-F033`). About 15 industry categories; terms ranked for live mode (attendee names first), never dropped silently; learning is personal in R1.
- T-8.2 Replacement pipeline (`APP01-F028`, `APP01-F029`, `APP01-F030`, `APP01-F031`). Simple and regex modes with safe execution limits; default timing after transcription, before AI; optional after-AI stage with preview and undo; correction history.
- T-8.3 Clean-up modes, tone, smart paragraphs (`APP01-F034`, `APP01-F035`, `APP01-F036`). Verbatim, Standard, Professional on-device; never fabricates or silently alters figures, dates or commitments; never silently falls back to cloud; new paragraph per speaker change and about 45 words or 4 sentences within monologues.

**Build guardrails:** no spoken punctuation (APP01-F037), no rule import/export (APP01-F079), both Should Have.

---

### P9 · AI Generation Engine (CS-10, CS-14, CS-20)

**Tasks and requirements:**
- T-9.1 Prompt-injection guard and evidence linking (`APP01-F048`, release-blocking RG-01). All meeting and external content untrusted; enforcement outside the model; meeting content can never trigger emails, sharing, uploads, deletion, integrations, credential disclosure or security changes; full attack regression suite in CI.
- T-9.2 Template and Prompt Library (`APP01-F039`, `APP01-F039.1`, `APP01-F039.2`). Typed items (note, MindNote, report, scorecard section) per X-08; eight built-in templates; in-progress generation keeps its template version; editing a template never affects past notes; scorecards grade meeting coverage only, never people.
- T-9.3 Notes generation, regeneration, publish, official vs personal summary, safe links (`APP01-F022`, `APP07-F042`, `APP07-F048`). Official summaries never use My Thoughts; drafts never shown to recipients; full real URL shown before opening.
- T-9.4 Meeting titles (`APP07-F045`). Priority user > calendar > AI > date/time; AI title auto-applied only when blank.
- T-9.5 MindNote with Pins and Discussion Evolution (`UF-01`, `UF-01.1`, `UF-01.2`). Every node evidence-linked; pins as Anchors; Decision Evolution view; never invents unresolved decisions.
- T-9.6 Infographics and scorecards (`APP13-F002`, `APP06-F002`). One-tap shareable visual summary; no person scoring anywhere.
- T-9.7 Multi-meeting and recurring reports (`APP12-F001`). Shared scheduler engine (X-03); budget check per run; R1 delivery in-app and email.
- T-9.8 Shared drafting service and Retrieval and Answer service (enabling). Audience-aware permission filter (X-10) reused by Action Center, NanoBots, recipients, MCP.

**Build guardrails:** no Ask AI screens (APP07-F044, Should), no Live Copilot (APP03-F002), no automatic template selection (APP01-F045), no meeting context for the AI (APP01-F043), no backup model (APP01-F009), no personal AI memory (APP13-F003).

---

### P10 · Knowledge, Search, Action Center and MCP (CS-11, CS-12)

**Tasks and requirements:**
- T-10.1 Knowledge index and search (`APP07-F047`, `APP02-F020`). In-meeting and library-wide keyword search, free, no AI credits; jump to audio; Source filter (Phone, Desktop, Bot, Watch, Imported file, Migrated, Shared with me); Topic History Timeline; Saved passages; Local Only searched on-device only; owner-only My Thoughts search separate.
- T-10.2 Unified AI Action and Follow-Up Center (`APP01-F052` core). My Attention Required; categories and statuses per the dossier; evidence links (meeting, excerpt, speaker, timestamp, audio); AI drafting always editable, never sent automatically; mentions never become commitments.
- T-10.3 MCP server, read-only, with guided connection (`APP01-F077`, `APP01-F077.1`). Off by default; granular permissions; no raw audio by default; Local Only never exposed remotely; setup guides for Claude, ChatGPT, Gemini, Cursor.

**Build guardrails:** no conversation analytics (APP04-F002), no People/Companies pages (APP05-F002), no unified search beyond meetings (APP11-F002), no public API (APP03-F003, excluded).

---

### P11 · Sharing, Data Rights, Export, Deletion and Redaction (CS-15, CS-16, CS-14, CS-01)

**Tasks and requirements:**
- T-11.1 Access Policy engine, invitations, links, passwords, mobile share sheet (`APP07-F031`, `F032`, `F032.1`, `F033`, `F033.1`, `F033.2`, `APP08-F002`). Every sharing path evaluates one policy (X-11); default Only people invited; public links anonymous and summary-only, password optional; per-part and per-recipient control; external recipients must register and sign in.
- T-11.2 Recipient web viewer, recipient notes, private AI chats (`APP07-F035`, `APP07-F035.1`, `APP02-F022`). Recipients see published versions only; owner chats never shown; revocation removes access after online confirmation.
- T-11.3 Export and render service, Copy All, bookmark digest, full account archive (`APP01-F023`, `F023.1` to `F023.4`, `APP02-F024`). Audio MP3/WAV/M4A/FLAC + original; transcript PDF/DOCX/TXT/Markdown/CSV/JSON/SRT/VTT + XLSX; export free on every plan; archive folders 01-13 with START-HERE.html; My Thoughts excluded except the owner archive.
- T-11.4 Discard, Recently Discarded, deletion lifecycle (`APP01-F060`, `F060.1`, `F060.2`). 7-day configurable retention; content inventory before deletion; deletion propagates through the lineage graph; shared links revoked; restored meetings return private.
- T-11.5 Redaction Studio and AI suggestions (`APP05-F003`, `APP05-F003.1`). Five-stage flow; audio silence replaces range; redaction reaches every version and derived artifact; verified before 100%; premium native design on all platforms.
- T-11.6 Training opt-in and provider data rules (`APP02-F035`, `APP02-F037`). Off by default on every plan; zero/minimal-retention providers with no-training terms; "Where your data goes" page.
- T-2.5 Account closure (from P2) completes here once T-11.3 and T-11.4 exist.

---

### P12 · Calendar, Bot, Scheduler and Developer Tools (CS-13, CS-19)

**Tasks and requirements:**
- T-12.1 Calendar service (`APP07-F017`, `APP07-F017.1`, `APP02-F011`, `APP07-F052`). Read/write; link recording to its event at start; expired-calendar banner with one-tap reconnect; recording-notice wording in invites, write permission requested only when first enabled.
- T-12.2 Bot platform for five meeting services (`APP02-F002`, `F004`, `F005`, `F007`, `F008`, `F009`, `F012`). Zoom, Google Meet, Teams, Webex, GoToMeeting; auto-join OFF by default with scope rules; recording notice posted in chat on joining; leaving rules; credit hold before joining; one bot per meeting, max 3 concurrent via the plan engine; audio only, never video.
- T-12.3 Bot Meeting Management, delegation, briefings, alerts (`APP07-F017.2`, `APP07-F017.4`). Upcoming list (today + 4 days); Bot Center statuses; My Absence Briefing and Questions for Me feeding the Action Center; bot never votes, approves, commits or speaks for the user; one alert per cause within 30 minutes.
- T-12.4 Booking scheduler, advanced (`APP10-F003`). Free/busy-only pages; video-link creation; advanced rules at launch; payments separate from subscription billing, OQ-55 must be resolved first.
- T-12.5 CLI, deeplinks, built-in document exports (`APP01-F076`, `APP01-F078`). CLI off by default, secrets never in arguments; navigation deeplinks Must Have, action links always confirmed (APP01-F078.2, Should: hook only).

**Dependencies:** T-12.2 needs T-4.2 and T-2.3; T-12.3 needs T-12.2, T-10.2, T-1.4; T-12.5 needs T-11.3. In the R1a/R1b slice, T-12.2 to T-12.5 and T-10.3 move to R1b.

---

### P13 · Personal Notes, Keyboard, Team Chat and NanoBots (CS-17, CS-18)

**Tasks and requirements:**
- T-13.1 Office Diary personal notes store and My Thoughts (`APP07-F024`). One store for all personal content (X-07); typing and dictation; linked to meetings with timestamps; private by default, never auto-included in shared notes, summaries or exports; resolves X-04 scope after you approve it.
- T-13.2 iPhone system keyboard with smart spacing (`APP01-F053`, `APP01-F038`). Full Access required; secure fields use the system keyboard; Android dictation button and clipboard fallback are Should Have hooks only.
- T-13.3 Team Chat (DMs, groups, Meeting Rooms) and NanoBots (`UF-02` R1 core). Email-based connections; nine NanoBots reusing CS-10/11/12 engines; respond only when DM'd or @mentioned; reveal only what the whole audience may see; actions flow into the Action Center only; no workspaces or channels in R1.

---

### P14 · Client Applications and Design System (CS-21)

**Tasks (enabling, no exclusive requirements):**
- T-14.1 Design system: tokens and shared components, premium native direction, light/dark, accessibility target per X-23 (proposed WCAG 2.2 AA). Start this in Wave 2, right after the stack is chosen; it runs in parallel with everything.
- T-14.2 Client shells and navigation for all seven clients: iPhone, iPad (first-class optimised), Android, Mac/Windows desktop, owner web app, read-only recipient web viewer, Apple Watch.
- T-14.3 Client feature completion and parity verification against the approved parity matrix (X-18, proposed default: everything everywhere except desktop-only CLI, meeting detection and window-name reading; iPhone-only keyboard; watch = remote and bookmarks; Local Only not on web).

**Rule:** no client duplicates service logic; every client consumes the shared service layer. Each client can be its own agent engagement per feature area once shells exist.

---

### P15 · Quality, Release Gates and Launch (CS-14, CS-08, CS-21)

**Tasks:**
- T-15.1 RG-01 prompt-injection regression and penetration testing. Release blocked until passed.
- T-15.2 RG-02 biometric legal sign-off and enablement. Biometric features stay disabled until sign-off; without sign-off, an explicit product-scope decision by you is required.
- T-15.3 End-to-end, accessibility, performance, security and privacy test campaign. Every one of the 137 R1 items has passing acceptance tests, verified against the traceability matrix in Section 20.7.
- T-15.4 Launch readiness: store submissions, support URL, documentation. All gates green; open BLOCK items closed.

---

## 5. Per-phase prompt template

For each phase, assemble the agent prompt like this:

```text
[Universal Protocol from Section 2]

PHASE: <phase ID and name>
TASKS: <task IDs, e.g. T-4.1, T-4.2>
REQUIREMENT IDS: <IDs from the phase section above>
OWNING SERVICES: <CS IDs>
DEPENDENCIES (must be complete): <phases/tasks>
DO NOT BUILD: <the guardrail list from the phase section>

For each task: read every requirement ID's full entry in Section 9 of the
master file (including sub-requirements and history), then follow workflow
steps 1-8.

When all tasks are done: switch to orchestrator role and run the Verification
Swarm (Section 2.1) over the whole codebase with all six sub-agents in
parallel. Triage and fix every Sev-1 and Sev-2 finding, re-run the affected
sub-agents, and loop until the swarm gate passes.

Finish with: traceability table (requirement ID, code locations, test names),
test results, the full swarm report with severities and resolutions, and any
OQ IDs you had to placeholder.
```

## 6. Standing checkpoints for you (the product owner)

| When | What you decide |
|---|---|
| Before P1 | Approve X-01..X-24 rules, including the R1a/R1b slice, Office Diary scope (X-04), parity matrix (X-18) and status-vocabulary unification (X-05) |
| Before P2 | Stack, hosting region, no hard-coded prices confirmed |
| Before P6 | Bundled on-device models from the T-0.3 spike |
| Before P12.2/12.4 | Bot platform approvals (OQ-16), payment provider and countries (OQ-55) |
| Before P15 | RG-02 legal sign-off, RG-01 pen-test results, remaining open OQs |