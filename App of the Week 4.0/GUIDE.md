<div align="center">

# 🏆 App of the Week 4.0

### AI Meeting Notes & Transcription App · Agentic Build System

**Ready-to-paste prompts for Antigravity, Claude Code, Cursor and Codex**

![Phases](https://img.shields.io/badge/Build_Phases-16-4A90D9?style=for-the-badge)
![Requirements](https://img.shields.io/badge/R1_Requirements-137-7C4DFF?style=for-the-badge)
![Swarm](https://img.shields.io/badge/Verification_Sub--Agents-6-00B8A9?style=for-the-badge)
![Source](https://img.shields.io/badge/Source_Truth-CKPT--008-F5A623?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Ready_to_Build-2ECC71?style=for-the-badge)

</div>

---

## 🚀 What this is

Every prompt needed to build the complete **AI Meeting Notes and Transcription App** defined in `MASTER_PRODUCT_DECISIONS v-4.0.md` (CKPT-008), broken into **16 gated phases**. Each phase is one engagement with your AI coding agent: the agent builds the phase, then a **swarm of six reviewer sub-agents** audits the whole codebase before the phase may close.

> 📌 **Single source of truth:** `MASTER_PRODUCT_DECISIONS v-4.0.md` must sit in the repository root before any phase starts. Every prompt enforces the R1-only scope, traceable requirement IDs, and the four mandatory gates (metering, consent, access policy, lineage).

---

## 📖 How to run a phase

1. 📥 Put `MASTER_PRODUCT_DECISIONS v-4.0.md` in the repo root.
2. 📋 Open [`00-STANDARD-PREAMBLE.md`](./00-STANDARD-PREAMBLE.md) and copy it.
3. 📄 Open the phase file below and copy it. **Exception:** [`02-PHASE-1-Engineering-Foundation.md`](./02-PHASE-1-Engineering-Foundation.md) is self-contained, paste it alone.
4. 🤖 Paste both into the agent as **one message**.
5. 🛡 Wait for the Verification Swarm gate: zero Sev-1 and Sev-2 findings.
6. ✅ Review the swarm report and traceability table yourself before starting the next phase.

> ⚠️ **Never skip ahead.** A phase may start only when every phase it depends on is complete.

---

## 🗂 Prompt index

| # | File | Phase | What it builds | Needs before it |
|---|---|---|---|---|
| 00 | [Standard Preamble](./00-STANDARD-PREAMBLE.md) | all | Scope rules, workflow, the six-agent swarm | - |
| 01 | [Phase 0 · Decision Gate](./01-PHASE-0-Decision-Gate.md) | P0 | On-device model benchmark spike, decision briefs for you | nothing |
| 02 | [Phase 1 · Engineering Foundation](./02-PHASE-1-Engineering-Foundation.md) | P1 | Repo, CI/CD, secrets, flags, gates, logging, notifications, scheduler | P0 |
| 03 | [Phase 2 · Identity & Metering](./03-PHASE-2-Identity-Entitlement-Metering-BYOK.md) | P2 | Accounts, plans, credits, budgets, BYOK keys, web vault | P1 |
| 04 | [Phase 3 · Data Core & Storage](./04-PHASE-3-Data-Core-Versioning-Storage.md) | P3 | Canonical model, versioning, state registry, lineage, sync, Local Only | P1 |
| 05 | [Phase 4 · Capture & Recording](./05-PHASE-4-Capture-and-Recording.md) | P4 | RecordingSession engine, consent gate, quick start, watch, resume, photos | P3 |
| 06 | [Phase 5 · Processing & Recovery](./06-PHASE-5-Processing-and-Recovery.md) | P5 | Background processing, offline upload, crash recovery, continuity center | P3 |
| 07 | [Phase 6 · Media & Transcription](./07-PHASE-6-Media-and-Transcription.md) | P6 | Import, large media, enhancement, transcription, multichannel, editor | P5 + P0 spike |
| 08 | [Phase 7 · Speaker Identity](./08-PHASE-7-Speaker-Identity.md) | P7 | Diarization, naming precedence, contact privacy, biometrics (flagged) | P6 |
| 09 | [Phase 8 · Text Processing](./09-PHASE-8-Text-Processing.md) | P8 | Dictionary, replacements, clean-up modes, smart paragraphs | P6 |
| 10 | [Phase 9 · AI Generation Engine](./10-PHASE-9-AI-Generation-Engine.md) | P9 | Injection guard, templates, notes, MindNote, infographics, reports | P8 + 10a |
| 11 | [Phase 10a · Knowledge Index](./11-PHASE-10a-Knowledge-Index-Search.md) | P10a | Library-wide search, source filters, saved passages | P3 + P6 |
| 12 | [Phase 10 · Action Center & MCP](./12-PHASE-10-Action-Center-and-MCP.md) | P10 | Unified Action Center, read-only MCP server | P9 + T-11.1 |
| 13 | [Phase 11 · Sharing & Data Rights](./13-PHASE-11-Sharing-Export-Redaction.md) | P11 | Access policy, invitations, viewer, export, deletion, redaction, closure | P3 + P9 |
| 14 | [Phase 12 · Calendar, Bot, Scheduler](./14-PHASE-12-Calendar-Bot-Scheduler.md) | P12 | Calendar, 5-platform bot, booking scheduler, CLI, deeplinks | P2 + P4 + P10 |
| 15 | [Phase 13 · Personal Notes & Chat](./15-PHASE-13-Personal-Notes-Team-Chat.md) | P13 | Office Diary, iPhone keyboard, Team Chat, NanoBots | P8 + P9 |
| 16 | [Phase 14 · Clients & Design System](./16-PHASE-14-Clients-and-Design-System.md) | P14 | Design system and all 7 clients with parity verification | P0 + P4 |
| 17 | [Phase 15 · Quality & Launch](./17-PHASE-15-Quality-Release-Gates.md) | P15 | RG-01 pen test, RG-02 sign-off, full test campaign, launch | everything |
| 📘 | [Phased Build Plan](./PHASED-BUILD-PLAN.md) | ref | The full plan behind these prompts: phases, criteria, R1a/R1b slice | - |

---

## 🧭 Execution order

```mermaid
flowchart TD
  P0["🏆 P0 Decision Gate"] --> P1["🧱 P1 Foundation"]
  P1 --> P2["👤 P2 Identity & Metering"]
  P1 --> P3["🗄 P3 Data Core & Storage"]
  P3 --> P4["🎙 P4 Capture & Recording"]
  P3 --> P5["♻️ P5 Processing & Recovery"]
  P2 --> P6["📝 P6 Transcription"]
  P5 --> P6
  P6 --> P7["🗣 P7 Speaker Identity"]
  P6 --> P8["✏️ P8 Text Processing"]
  P8 --> P10a["🔍 P10a Knowledge Index"]
  P10a --> P9["🤖 P9 AI Generation Engine"]
  P3 --> P11["🔐 P11 Sharing & Redaction"]
  P11 --> P10["🎯 P10 Action Center & MCP"]
  P9 --> P10
  P2 --> P12["📅 P12 Calendar, Bot, Scheduler"]
  P4 --> P12
  P9 --> P13["📓 P13 Notes, Keyboard, Chat"]
  P9 --> P14["📱 P14 Clients & Design System"]
  P14 --> P15["🚦 P15 Gates & Launch"]
  P7 --> P15
  P10 --> P15
  P11 --> P15
  P12 --> P15
  P13 --> P15
```

> 💡 **Tip:** T-14.1 (design system) starts right after P0 and runs in parallel with everything. T-11.1 must finish before Phase 10, and Phase 10a before Phase 9's last two tasks. The order diagram already reflects this.

---

## 🛡 The Verification Swarm

Every phase ends the same way: the main agent stops coding, switches to orchestrator, and spawns six read-only reviewers over the **whole codebase**.

| Agent | Lens | Hunts |
|---|---|---|
| 🔴 **SA-1** | Security & Privacy | Injection, secrets in logs, authz gaps, Local Only leaks, CVEs |
| 🎨 **SA-2** | UI & Design | Token violations, light/dark, overflow, contrast, a11y labels, touch targets |
| ⌨️ **SA-3** | Form & Input | Field types, validation, max lengths, paste and IME behavior |
| 🔁 **SA-4** | Workflow & States | Dead states, race conditions, interrupted flows, gate bypasses |
| 🔗 **SA-5** | Cross-Linkage | Contract drift, missing lineage, bypassed metering/consent/policy, regressions |
| ✅ **SA-6** | Traceability & Scope | Every requirement re-tested, scope creep flagged, 137/137 R1 coverage |

> 🚦 **The gate:** findings are `SW-<phase>-nn` with severity. The agent fixes every Sev-1 and Sev-2, re-runs the affected reviewers, and loops until clean. On Phase 15 the swarm becomes the release campaign: the RG-01 penetration test and the end-to-end audit.

---

## 🔒 Non-negotiable rules (encoded in every prompt)

- 🚫 **R1 only.** Should Have, Could Have, Later, EXCLUDED and Section 11 recommendations are never built; hooks only where Section 18 allows.
- ❓ **Open questions stay open.** OQ-nn items become configurable placeholders, never invented answers.
- 💳 **Metering, consent, policy, lineage.** Every chargeable AI call, every capture, every share, every derived artifact passes its central gate.
- 🧬 **Traceability.** Requirement IDs like `APP01-F007.6` appear in code, tests and commits.
- 🔐 **Gated features ship dark.** RG-02 biometrics stay flag-disabled until legal sign-off; RG-01 tests run in CI.
- 📭 **No placeholder dressed as done.** Every phase report lists what is real and what is stubbed.

---

## 📦 R1a / R1b slice (recommended)

| Slice | Contents | Outcome |
|---|---|---|
| **R1a** | P0-P11, P13.1-13.2, P14 | Complete, shippable meeting-notes product |
| **R1b** | T-12.2, T-12.3, T-12.4, T-10.3, T-12.5, T-13.3 | Bot, scheduler, booking, MCP, CLI, Team Chat, NanoBots |

Each prompt already marks the tasks that move if you approve the slice (item X-24 of the master file).

---

<div align="center">

**Supersedes nothing, overrides everything. When in doubt, the master file wins.**

*Generated from MASTER_PRODUCT_DECISIONS v-4.0 (CKPT-008) · Build plan and prompt pack by Vibe*

</div>
