<div align="center">
<sub><b>NUDGE N0 &nbsp; / &nbsp; APP OF THE WEEK 2.0</b></sub>
<h1>CHANGEWISE</h1>
<h3>Understand the change. Know the next step.</h3>
<p>A privacy-first Chrome extension designed to help reviewers, maintainers, junior engineers and non-technical stakeholders understand and act on GitHub pull requests and issues.</p>
<p><b>Research-backed product blueprint &nbsp;·&nbsp; Step-by-step Claude Code build kit</b></p>
<p>
  <a href="#project-status"><img alt="Project: Build kit" src="https://img.shields.io/badge/Project-Build%20kit-D97706?style=for-the-badge"></a>
  <a href="#specification"><img alt="Chrome: MV3" src="https://img.shields.io/badge/Chrome-MV3-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white"></a>
  <a href="#privacy-and-safety"><img alt="Default: Local first" src="https://img.shields.io/badge/Default-Local%20first-0D9488?style=for-the-badge"></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-6366F1?style=for-the-badge"></a>
</p>
<p>
  <a href="START_HERE.md"><img alt="Start: Build guide" src="https://img.shields.io/badge/Start-Build%20guide-6366F1?style=for-the-badge"></a>
  <a href="prompts/P00.md"><img alt="Run: P00 Scaffold" src="https://img.shields.io/badge/Run-P00%20Scaffold-0D9488?style=for-the-badge"></a>
  <a href="docs/spec/01-product.md"><img alt="Read: Product spec" src="https://img.shields.io/badge/Read-Product%20spec-2563EB?style=for-the-badge"></a>
  <a href="#research"><img alt="Review: Research" src="https://img.shields.io/badge/Review-Research-9333EA?style=for-the-badge"></a>
</p>
</div>

---

## Mission control

<p align="center">
  <a href="#what-the-extension-does"><img alt="Explore: Overview" src="https://img.shields.io/badge/Explore-Overview-6366F1?style=for-the-badge"></a>
  <a href="#who-it-is-for"><img alt="Explore: Personas" src="https://img.shields.io/badge/Explore-Personas-0D9488?style=for-the-badge"></a>
  <a href="#build-flow"><img alt="Explore: Build Roadmap" src="https://img.shields.io/badge/Explore-Build%20Roadmap-2563EB?style=for-the-badge"></a>
  <a href="#build-steps"><img alt="Explore: Prompt Library" src="https://img.shields.io/badge/Explore-Prompt%20Library-7C3AED?style=for-the-badge"></a>
  <a href="#specification"><img alt="Explore: Specifications" src="https://img.shields.io/badge/Explore-Specifications-B45309?style=for-the-badge"></a>
  <a href="#privacy-and-safety"><img alt="Explore: Safety" src="https://img.shields.io/badge/Explore-Safety-0F766E?style=for-the-badge"></a>
  <a href="#research"><img alt="Explore: Research" src="https://img.shields.io/badge/Explore-Research-BE185D?style=for-the-badge"></a>
  <a href="#project-records"><img alt="Explore: Project Records" src="https://img.shields.io/badge/Explore-Project%20Records-475569?style=for-the-badge"></a>
</p>

<table>
  <tr>
    <td align="center" width="25%"><h2>21</h2><b><a href="#build-steps">Build prompts</a></b><br><sub>P00–P20 · one session each</sub></td>
    <td align="center" width="25%"><h2>5</h2><b><a href="#build-flow">Build phases</a></b><br><sub>Foundation to release</sub></td>
    <td align="center" width="25%"><h2>2</h2><b><a href="#approval-gates">Human approval gates</a></b><br><sub>After P01 and P07</sub></td>
    <td align="center" width="25%"><h2>4</h2><b><a href="#who-it-is-for">User personas</a></b><br><sub>One extension, four perspectives</sub></td>
  </tr>
  <tr>
    <td align="center"><h2>10</h2><b><a href="#specification">Specifications</a></b><br><sub>Product to testing</sub></td>
    <td align="center"><h2>20</h2><b><a href="docs/acceptance.md">Acceptance checks</a></b><br><sub>A1–A20 · not yet verified</sub></td>
    <td align="center"><h2>16</h2><b><a href="docs/manual-test.md">Manual tests</a></b><br><sub>Real Chrome walkthrough</sub></td>
    <td align="center"><h2>2</h2><b><a href="#research">Research reports</a></b><br><sub>Market gap and four-persona plan</sub></td>
  </tr>
</table>

> [!IMPORTANT]
> **This is the build kit, not a finished or published extension.** The supplied snapshot contains 47 files of research, specifications, records and prompts; it does not contain extension source code, a built `dist/` package or completed test results. Claude Code creates those as the prompts are executed. The name Changewise is a working name (see [D1](docs/decisions.md)).

<details>
<summary><b>Full navigation · jump to any section</b></summary>

- [Mission control](#mission-control) · [Why this exists](#why-this-exists) · [Who it is for](#who-it-is-for)
- [What the extension does](#what-the-extension-does) · [Architecture](#architecture) · [Privacy and safety](#privacy-and-safety)
- [Quick start](#quick-start) · [Build flow](#build-flow) · [Approval gates](#approval-gates) · [Build steps](#build-steps)
- [Usage-limit recovery](#usage-limit-recovery) · [Specification](#specification) · [Project records](#project-records)
- [Research](#research) · [Project status](#project-status) · [Folder structure](#folder-structure) · [License](#license)

</details>

---

## Why this exists

The two supplied research reports identify a gap in **understanding and acting on GitHub changes**, rather than another repository navigation or file-icon extension.

<table>
  <tr>
    <td valign="top" width="50%">
      <h3>01 · Re-review friction</h3>
      Rebases and force-pushes can make it difficult to isolate what changed after a review. Reviewers may have to inspect the same files again.
      <br><br><a href="research/01-market-gap-report.md#2-top-developer-pain-points-ranked-with-evidence">Read the market evidence</a>
    </td>
    <td valign="top" width="50%">
      <h3>02 · Review overload</h3>
      Large and agent-authored pull requests create more context to assess before a maintainer can focus their review.
      <br><br><a href="docs/spec/05-triage.md">Explore triage rules</a>
    </td>
  </tr>
  <tr>
    <td valign="top">
      <h3>03 · Unclear requests</h3>
      Junior engineers need to translate issue descriptions and review feedback into actionable work, without losing the learning experience.
      <br><br><a href="research/02-four-persona-report.md">Read the persona research</a>
    </td>
    <td valign="top">
      <h3>04 · Invisible progress</h3>
      Non-technical stakeholders need to know what is done, blocked or next without having to read a code diff.
      <br><br><a href="prompts/P10.md">Explore the status module</a>
    </td>
  </tr>
</table>

The original research also flags conflicts between separate GitHub extensions. The proposed solution is one extension with independently switchable modules. Research claims, dates and external evidence are documented in [Round 1](research/01-market-gap-report.md) and [Round 2](research/02-four-persona-report.md); this README summarizes those reports, rather than independently re-verifying their external sources.

## Who it is for

<table>
  <tr>
    <td valign="top" width="50%">
      <a href="docs/spec/04-rereview.md"><img alt="01: Reviewer" src="https://img.shields.io/badge/01-Reviewer-6366F1?style=for-the-badge"></a>
      <h3>Review what actually changed</h3>
      <b>Problem:</b> repeated reviews after rebase or force-push.<br><br>
      <b>Planned experience:</b> saved checkpoints, local interdiff, and file-level change classifications.<br><br>
      <a href="prompts/P06.md">P06 Checkpoints</a> · <a href="prompts/P07.md">P07 Interdiff</a>
    </td>
    <td valign="top" width="50%">
      <a href="docs/spec/05-triage.md"><img alt="02: Maintainer" src="https://img.shields.io/badge/02-Maintainer-0D9488?style=for-the-badge"></a>
      <h3>Triage before opening a diff</h3>
      <b>Problem:</b> large, complex or agent-authored pull requests.<br><br>
      <b>Planned experience:</b> size, tests, workflow changes, lockfiles, ownership, author and checks summary.<br><br>
      <a href="prompts/P08.md">P08 Triage</a> · <a href="prompts/P09.md">P09 Review checklist</a>
    </td>
  </tr>
  <tr>
    <td valign="top">
      <a href="docs/spec/06-ai.md"><img alt="03: Junior engineer" src="https://img.shields.io/badge/03-Junior%20engineer-2563EB?style=for-the-badge"></a>
      <h3>Understand the ask and learn</h3>
      <b>Problem:</b> unclear acceptance criteria, review jargon and next steps.<br><br>
      <b>Planned experience:</b> cited task cards, review checklists, hints first, candidate files and a pre-flight check.<br><br>
      <a href="prompts/P13.md">P13 Request Decoder</a> · <a href="prompts/P10.md">P10 Glossary</a>
    </td>
    <td valign="top">
      <a href="docs/spec/01-product.md"><img alt="04: Stakeholder" src="https://img.shields.io/badge/04-Stakeholder-9333EA?style=for-the-badge"></a>
      <h3>Know what is done or blocked</h3>
      <b>Problem:</b> technical status is buried inside reviews and diffs.<br><br>
      <b>Planned experience:</b> done / blocked / next, plain-language summaries and jargon explanations.<br><br>
      <a href="prompts/P10.md">P10 Status</a> · <a href="prompts/P14.md">P14 AI summary</a>
    </td>
  </tr>
</table>

## What the extension does

### Planned side-panel experience

<table>
  <tr>
    <th width="25%"><a href="prompts/P08.md">Overview</a></th>
    <th width="25%"><a href="prompts/P07.md">Changes</a></th>
    <th width="25%"><a href="prompts/P13.md">Requests</a></th>
    <th width="25%"><a href="prompts/P10.md">Learn</a></th>
  </tr>
  <tr>
    <td valign="top"><b>Status &amp; triage</b><br><br>Done / blocked / next<br>Risk signals<br>Checks and ownership</td>
    <td valign="top"><b>Re-review</b><br><br>Save checkpoint<br>Compare changes<br>Copy path or permalink</td>
    <td valign="top"><b>Actionable work</b><br><br>Request Decoder<br>Review checklist<br>Pre-flight readiness</td>
    <td valign="top"><b>Glossary</b><br><br>60+ planned terms<br>Search explanations<br>Plain-language learning</td>
  </tr>
  <tr>
    <td colspan="4" align="center"><sub>Persona switch · Module toggles · Local / On-device / Sent to X badges</sub></td>
  </tr>
</table>

<sub>Conceptual representation of the four tabs in <a href="docs/spec/07-ui.md">the UI specification</a>; not an implemented screenshot.</sub>

### Feature map

| Module | Planned capability | AI behavior | Build prompts |
| :--- | :--- | :--- | :--- |
| Checkpoint & interdiff | Remember reviewed files; compare against a saved checkpoint even after a force-push. | Deterministic | [P06](prompts/P06.md) · [P07](prompts/P07.md) |
| Changed-files panel | Classify new, changed, unchanged, removed or likely rebase-only; copy paths and permalinks. | Deterministic | [P07](prompts/P07.md) |
| Triage card | Assess size, tests, workflow changes, lockfiles, generated paths, CODEOWNERS, authors and checks. | Deterministic | [P08](prompts/P08.md) |
| Review checklist & pre-flight | Classify blocking, nit, question and suggestion; surface unresolved blockers and failing checks. | Rules first; optional AI for unlabeled comments | [P09](prompts/P09.md) · [P14](prompts/P14.md) |
| Status view & glossary | Compute done / blocked / next; explain 60+ terms. | Deterministic status; optional AI summary | [P10](prompts/P10.md) · [P14](prompts/P14.md) |
| Request Decoder | Cited ask, why, acceptance criteria, candidate files, steps, glossary, questions and confidence. | On-device when available; opt-in BYOK | [P13](prompts/P13.md) |
| Task-prompt builder | Copy a validated, cited task prompt for your own coding agent; Copilot handoff. | Off by default; v1.1 roadmap | [P16](prompts/P16.md) |
| Agentic context gatherer | Bounded read-only same-repo tool loop, BYOK providers only. | Off by default; v1.2 roadmap | [P17](prompts/P17.md) |

```mermaid
flowchart LR
    A["GitHub pull request / issue"] --> B["Read and classify"]
    B --> C["Overview: status and triage"]
    B --> D["Changes: checkpoint and interdiff"]
    B --> E["Requests: checklist and decoder"]
    B --> F["Learn: glossary"]
    C --> G["Understand the next action"]
    D --> G
    E --> G
    F --> G
    classDef input fill:#312e81,stroke:#818cf8,color:#fff;
    classDef local fill:#115e59,stroke:#2dd4bf,color:#fff;
    classDef feature fill:#1e3a8a,stroke:#60a5fa,color:#fff;
    classDef result fill:#581c87,stroke:#c084fc,color:#fff;
    class A input;
    class B local;
    class C,D,E,F feature;
    class G result;
```

**Scope boundaries:** no repository tree, file-icon replacement, CI auto-fix, server, telemetry or GitHub posting in v1. Each planned module can be switched off; disabled modules make no API calls. See [product specification](docs/spec/01-product.md).

---

## Architecture

### Browser-first design

```mermaid
flowchart TD
    G["GitHub pages"] --> C["Content script: detect PR / issue"]
    C -->|"Validated messages"| B["MV3 service worker"]
    P["Side panel: four tabs"] <-->|"Validated messages"| B
    O["Options: consent and settings"] <--> B
    B <-->|"Read-only requests"| API["GitHub API"]
    B <--> S["Extension-origin IndexedDB"]
    B <--> L["Chrome local settings"]
    B --> A["AI router"]
    A --> T0["T0: deterministic, no AI"]
    A --> T1["T1: built-in Chrome AI"]
    A --> T2["T2: BYOK, consent required"]
    classDef source fill:#334155,stroke:#94a3b8,color:#fff;
    classDef worker fill:#312e81,stroke:#818cf8,color:#fff;
    classDef local fill:#115e59,stroke:#2dd4bf,color:#fff;
    classDef ai fill:#1e3a8a,stroke:#60a5fa,color:#fff;
    classDef remote fill:#78350f,stroke:#fbbf24,color:#fff;
    class G,C,P,O,API source;
    class B,A worker;
    class S,L,T0 local;
    class T1 ai;
    class T2 remote;
```

<p align="center">
  <a href="docs/spec/02-architecture.md"><img alt="Language: TypeScript strict" src="https://img.shields.io/badge/Language-TypeScript%20strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white"></a>
  <a href="docs/spec/09-tooling.md"><img alt="Build: esbuild" src="https://img.shields.io/badge/Build-esbuild-B45309?style=for-the-badge"></a>
  <a href="docs/spec/10-testing.md"><img alt="Tests: Vitest" src="https://img.shields.io/badge/Tests-Vitest-0D9488?style=for-the-badge&logo=vitest&logoColor=white"></a>
  <a href="docs/spec/10-testing.md"><img alt="E2E: Playwright" src="https://img.shields.io/badge/E2E-Playwright-2563EB?style=for-the-badge"></a>
</p>

The proposed architecture is side-panel first, plain DOM, with a Manifest V3 service worker handling GitHub requests, caching, consent, AI routing and secrets. Content scripts handle page detection and the isolated DOM adapter; they and the side panel never receive tokens or provider keys. See [architecture](docs/spec/02-architecture.md), [GitHub data](docs/spec/03-github-data.md) and [security](docs/spec/08-security.md).

## Privacy and safety

<table>
  <tr>
    <td valign="top" width="33%">
      <a href="docs/spec/06-ai.md"><img alt="T0: No AI" src="https://img.shields.io/badge/T0-No%20AI-0D9488?style=for-the-badge"></a>
      <h3>Deterministic</h3>
      Checkpoints, file comparisons, triage and status work without AI. Public repositories do not require a token.
    </td>
    <td valign="top" width="33%">
      <a href="docs/spec/06-ai.md"><img alt="T1: On-device" src="https://img.shields.io/badge/T1-On--device-2563EB?style=for-the-badge"></a>
      <h3>Chrome built-in AI</h3>
      Default AI tier when available. Check device availability, show download progress, and create sessions after user action.
    </td>
    <td valign="top" width="33%">
      <a href="prompts/P15.md"><img alt="T2: Opt-in BYOK" src="https://img.shields.io/badge/T2-Opt--in%20BYOK-B45309?style=for-the-badge"></a>
      <h3>Remote AI</h3>
      Anthropic, OpenAI, Gemini or OpenRouter only after provider-specific consent. Additional consent is required for private repositories.
    </td>
  </tr>
</table>

| Control | Planned safeguard |
| :--- | :--- |
| Data minimization | No application server, account or telemetry; minimal verified permissions |
| Secrets | Extension-origin IndexedDB; keys isolated from side panel and content scripts |
| Evidence | Validate structured AI output and drop uncited claims |
| Injection resistance | Treat repository text as untrusted; delimit source blocks; sanitize output to text |
| Tool boundary | Same-owner/repo, allowlisted read-only GET endpoints; at most six steps for the optional agentic gatherer |
| User control | Revocable consent, optional provider host permissions, daily BYOK cost cap and abort |
| GitHub writes | None in v1; no autonomous posting or execution |
| Clean-room development | No copying or inspecting other extensions' source code |

**Read:** [Security specification](docs/spec/08-security.md) · [AI specification](docs/spec/06-ai.md) · [Claude Code rules](CLAUDE.md) · [Permissions ledger](docs/permissions.md).

---

## Quick start

<p>
  <a href="START_HERE.md"><img alt="Step 01: Open setup guide" src="https://img.shields.io/badge/Step%2001-Open%20setup%20guide-6366F1?style=for-the-badge"></a>
  <a href="CLAUDE.md"><img alt="Step 02: Read build rules" src="https://img.shields.io/badge/Step%2002-Read%20build%20rules-2563EB?style=for-the-badge"></a>
  <a href="prompts/P00.md"><img alt="Step 03: Run P00" src="https://img.shields.io/badge/Step%2003-Run%20P00-0D9488?style=for-the-badge"></a>
</p>

### Before you start

| Required | Purpose |
| :--- | :--- |
| Git | Clone the repository and commit incremental work |
| Node.js (current LTS) | Build and test the extension |
| Chrome 138+ | Target Chrome version in the supplied specification |
| Claude Code | Signed-in coding agent to run each build prompt |
| Optional credentials | Read-only fine-grained GitHub token for private repos; optional AI provider keys |

For hardware requirements for built-in Chrome AI, see [START_HERE.md](START_HERE.md). If on-device AI is unavailable, deterministic features are designed to remain usable. P01 must verify APIs and permissions before they are used.

Clone the repository if you do not already have it locally:

```bash
git clone https://github.com/AquarianNinja/Nudge-N0.git
cd "Nudge-N0/App of the Week 2.0"
claude
```

If you are already in the local `Nudge-N0` repository, use `cd "App of the Week 2.0"` instead. If you extracted the ZIP, open a terminal inside the extracted kit folder and run `claude`.

Inside Claude Code, start a fresh session, select the model with `/model`, and send:

```text
Run prompts/P00.md
```

Use `/clear` between steps; use one prompt file per session. Send the bare path, not `@prompts/...`. Follow the [session protocol](CLAUDE.md#session-protocol): execute only the current step, run proving commands, commit, record progress, then stop. Do not run the entire sequence in a single session.

## Build flow

```mermaid
flowchart TD
    S1["01 FOUNDATION · P00–P01"] --> GA{"GATE A · approve decisions"}
    GA -->|"Approved"| S2["02 RE-REVIEW CORE · P02–P07"]
    S2 --> GB{"GATE B · Chrome test"}
    GB -->|"Review findings"| S3["03 DETERMINISTIC HELPERS · P08–P10"]
    S3 --> S4["04 AI LAYER · P11–P17"]
    S4 --> S5["05 RELEASE · P18–P20"]
    S5 --> M["Final manual tests · review release candidate"]
    classDef foundation fill:#312e81,stroke:#818cf8,color:#fff;
    classDef core fill:#1e3a8a,stroke:#60a5fa,color:#fff;
    classDef helpers fill:#115e59,stroke:#2dd4bf,color:#fff;
    classDef ai fill:#581c87,stroke:#c084fc,color:#fff;
    classDef gate fill:#78350f,stroke:#fbbf24,color:#fff;
    classDef release fill:#14532d,stroke:#86efac,color:#fff;
    class S1 foundation;
    class S2 core;
    class S3 helpers;
    class S4 ai;
    class GA,GB gate;
    class S5,M release;
```

| Phase | Steps | Deliverable | Navigation |
| :--- | :---: | :--- | :--- |
| <a href="#phase-01-foundation"><img alt="01: Foundation" src="https://img.shields.io/badge/01-Foundation-6366F1?style=flat-square"></a> | 2 | Scaffold, API verification, decision review | [P00–P01](#phase-01-foundation) |
| <a href="#phase-02-re-review-core"><img alt="02: Re-review core" src="https://img.shields.io/badge/02-Re--review%20core-2563EB?style=flat-square"></a> | 6 | GitHub data, panel, checkpoints and interdiff | [P02–P07](#phase-02-re-review-core) |
| <a href="#phase-03-deterministic-helpers"><img alt="03: Helpers" src="https://img.shields.io/badge/03-Helpers-0D9488?style=flat-square"></a> | 3 | Triage, review checklist, status and glossary | [P08–P10](#phase-03-deterministic-helpers) |
| <a href="#phase-04-ai-layer"><img alt="04: AI layer" src="https://img.shields.io/badge/04-AI%20layer-9333EA?style=flat-square"></a> | 7 | AI router, safety, decoder, provider options and gated agentic features | [P11–P17](#phase-04-ai-layer) |
| <a href="#phase-05-release"><img alt="05: Release" src="https://img.shields.io/badge/05-Release-15803D?style=flat-square"></a> | 3 | Hardening, packaging, store documents, release candidate | [P18–P20](#phase-05-release) |

## Approval gates

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="prompts/P01.md"><img alt="Gate A: After P01" src="https://img.shields.io/badge/Gate%20A-After%20P01-B45309?style=for-the-badge"></a>
      <h3>Approve the engineering decisions</h3>
      <ol>
        <li>Review <a href="docs/decisions.md">D1–D13 and Gate A questions</a>.</li>
        <li>Check <a href="docs/api.md">API</a> and <a href="docs/permissions.md">permission</a> ledgers for BLOCKED items.</li>
        <li>Reply <code>approved</code> or explain the required changes.</li>
      </ol>
      <b>Stop before P02 until approval is given.</b>
    </td>
    <td width="50%" valign="top">
      <a href="prompts/P07.md"><img alt="Gate B: After P07" src="https://img.shields.io/badge/Gate%20B-After%20P07-B45309?style=for-the-badge"></a>
      <h3>Validate re-review in Chrome</h3>
      <ol>
        <li>Run <code>npm run build</code>.</li>
        <li>Open <code>chrome://extensions</code>, enable Developer mode, load unpacked <code>dist/</code>.</li>
        <li>Review <a href="docs/manual-test.md">manual items 1–6</a>, and report findings.</li>
      </ol>
      <b>Pause before continuing the build.</b>
    </td>
  </tr>
</table>

> [!NOTE]
> **Sequencing issue in the supplied kit:** Gate B asks for manual checks 1–6 after P07, but check 6 requires the triage card, which P08 builds. Confirm with the project owner whether to defer that check until P08; do not record it as passed before the feature exists. The original prompts and manual test file remain unchanged.

## Build steps

<p>
  <a href="#build-steps"><img alt="Sonnet: 17 steps" src="https://img.shields.io/badge/Sonnet-17%20steps-0D9488?style=for-the-badge"></a>
  <a href="#build-steps"><img alt="Opus: 4 steps" src="https://img.shields.io/badge/Opus-4%20steps-9333EA?style=for-the-badge"></a>
  <a href="CLAUDE.md"><img alt="Mode: One prompt per session" src="https://img.shields.io/badge/Mode-One%20prompt%20per%20session-475569?style=for-the-badge"></a>
</p>

Click any prompt below to open its complete instructions. Model assignments are preserved from the supplied files. Select Opus only for P01, P11, P12 and P17 as the kit recommends.

### Phase 01 Foundation

<img alt="Phase 01: 2 prompts" src="https://img.shields.io/badge/Phase%2001-2%20prompts-6366F1?style=flat-square">

Establish the project and verify the assumptions.

| Step | Open prompt | What it builds | Model | Exit check |
| :--- | :--- | :--- | :--- | :--- |
| [P00](prompts/P00.md) | [Scaffold](prompts/P00.md) | Project skeleton, build and test tooling | <img alt="Model: Sonnet" src="https://img.shields.io/badge/Model-Sonnet-0D9488?style=flat-square"> | `npm run typecheck && npm test` pass. |
| [P01](prompts/P01.md) | [Verify and decide](prompts/P01.md) | Checks every API in official docs and proposes decision changes. 🚦 **Gate A** | <img alt="Model: Opus" src="https://img.shields.io/badge/Model-Opus-9333EA?style=flat-square"> | every API and permission named in the spec has a ledger row. |

**Gate A:** [review the decisions and verified API ledger](#approval-gates) before P02.

### Phase 02 Re-review core

<img alt="Phase 02: 6 prompts" src="https://img.shields.io/badge/Phase%2002-6%20prompts-2563EB?style=flat-square">

Build the deterministic GitHub and re-review engine.

| Step | Open prompt | What it builds | Model | Exit check |
| :--- | :--- | :--- | :--- | :--- |
| [P02](prompts/P02.md) | [Core plumbing](prompts/P02.md) | Messages, settings, secret store, token field | <img alt="Model: Sonnet" src="https://img.shields.io/badge/Model-Sonnet-0D9488?style=flat-square"> | `npm run lint && npm test` pass; A3 and A4 marked Pass. |
| [P03](prompts/P03.md) | [GitHub client](prompts/P03.md) | Caching, rate limits, pagination | <img alt="Model: Sonnet" src="https://img.shields.io/badge/Model-Sonnet-0D9488?style=flat-square"> | `npm test` passes; A5 marked Pass. |
| [P04](prompts/P04.md) | [Page detection](prompts/P04.md) | Pull-request and issue URL parser, DOM adapter, side-panel opening | <img alt="Model: Sonnet" src="https://img.shields.io/badge/Model-Sonnet-0D9488?style=flat-square"> | `npm test` passes. |
| [P05](prompts/P05.md) | [Panel shell](prompts/P05.md) | End-to-end test harness, side-panel tabs, module switches | <img alt="Model: Sonnet" src="https://img.shields.io/badge/Model-Sonnet-0D9488?style=flat-square"> | `npm test && npm run e2e` pass. |
| [P06](prompts/P06.md) | [Checkpoints](prompts/P06.md) | Save and restore what you reviewed | <img alt="Model: Sonnet" src="https://img.shields.io/badge/Model-Sonnet-0D9488?style=flat-square"> | A6 passes and is marked. |
| [P07](prompts/P07.md) | [Interdiff and files panel](prompts/P07.md) | Changes since your checkpoint, with badges. 🚦 **Gate B** | <img alt="Model: Sonnet" src="https://img.shields.io/badge/Model-Sonnet-0D9488?style=flat-square"> | A7 passes and is marked. |

**Gate B:** [manual Chrome test and findings](#approval-gates) before P08. See the sequencing note above.

### Phase 03 Deterministic helpers

<img alt="Phase 03: 3 prompts" src="https://img.shields.io/badge/Phase%2003-3%20prompts-0D9488?style=flat-square">

Turn reviews into practical, non-AI work signals.

| Step | Open prompt | What it builds | Model | Exit check |
| :--- | :--- | :--- | :--- | :--- |
| [P08](prompts/P08.md) | [Triage card](prompts/P08.md) | Size, tests, workflows, owners, bot authors | <img alt="Model: Sonnet" src="https://img.shields.io/badge/Model-Sonnet-0D9488?style=flat-square"> | A8 passes and is marked. |
| [P09](prompts/P09.md) | [Review checklist](prompts/P09.md) | Comments sorted by severity; "ready to re-request review?" check | <img alt="Model: Sonnet" src="https://img.shields.io/badge/Model-Sonnet-0D9488?style=flat-square"> | A9 and A10 pass and are marked. |
| [P10](prompts/P10.md) | [Status and glossary](prompts/P10.md) | Done / blocked / next; 60+ plain-language terms | <img alt="Model: Sonnet" src="https://img.shields.io/badge/Model-Sonnet-0D9488?style=flat-square"> | A16 passes and is marked. |

### Phase 04 AI layer

<img alt="Phase 04: 7 prompts" src="https://img.shields.io/badge/Phase%2004-7%20prompts-9333EA?style=flat-square">

Add optional, cited and consent-aware AI assistance.

| Step | Open prompt | What it builds | Model | Exit check |
| :--- | :--- | :--- | :--- | :--- |
| [P11](prompts/P11.md) | [AI router](prompts/P11.md) | On-device AI, consent records, test provider | <img alt="Model: Opus" src="https://img.shields.io/badge/Model-Opus-9333EA?style=flat-square"> | A14 and A17 pass and are marked. |
| [P12](prompts/P12.md) | [Safety layer](prompts/P12.md) | Citations, sanitizer, prompt-injection defenses | <img alt="Model: Opus" src="https://img.shields.io/badge/Model-Opus-9333EA?style=flat-square"> | A11, A12, A13 and A15 pass and are marked. |
| [P13](prompts/P13.md) | [Request Decoder](prompts/P13.md) | Task card with Junior, Non-technical and Expert modes | <img alt="Model: Sonnet" src="https://img.shields.io/badge/Model-Sonnet-0D9488?style=flat-square"> | the decoder E2E passes. |
| [P14](prompts/P14.md) | [AI in status and checklist](prompts/P14.md) | Plain-language summary; AI guesses for unlabeled comments | <img alt="Model: Sonnet" src="https://img.shields.io/badge/Model-Sonnet-0D9488?style=flat-square"> | `npm test` passes. |
| [P15](prompts/P15.md) | [Your own AI provider](prompts/P15.md) | Anthropic, OpenAI, Gemini and OpenRouter, with consent | <img alt="Model: Sonnet" src="https://img.shields.io/badge/Model-Sonnet-0D9488?style=flat-square"> | the extended A14 tests pass. |
| [P16](prompts/P16.md) | [Task-prompt builder](prompts/P16.md) | Copy-ready prompt for your coding agent (off by default) | <img alt="Model: Sonnet" src="https://img.shields.io/badge/Model-Sonnet-0D9488?style=flat-square"> | `npm test` passes. |
| [P17](prompts/P17.md) | [Agentic gatherer](prompts/P17.md) | Read-only tool loop (off by default) | <img alt="Model: Opus" src="https://img.shields.io/badge/Model-Opus-9333EA?style=flat-square"> | A12 and A13 still pass with the agent switched on. |

**Roadmap flags:** P16 (v1.1) and P17 (v1.2) are explicitly off by default. They are included in the build sequence without changing v1's no-write policy.

### Phase 05 Release

<img alt="Phase 05: 3 prompts" src="https://img.shields.io/badge/Phase%2005-3%20prompts-15803D?style=flat-square">

Harden, package and verify the release candidate.

| Step | Open prompt | What it builds | Model | Exit check |
| :--- | :--- | :--- | :--- | :--- |
| [P18](prompts/P18.md) | [Hardening](prompts/P18.md) | Performance, accessibility, error states | <img alt="Model: Sonnet" src="https://img.shields.io/badge/Model-Sonnet-0D9488?style=flat-square"> | A18 and all suites pass. |
| [P19](prompts/P19.md) | [Package and store documents](prompts/P19.md) | Package checks, ZIP, privacy and listing texts | <img alt="Model: Sonnet" src="https://img.shields.io/badge/Model-Sonnet-0D9488?style=flat-square"> | A2 and A20 pass and are marked. |
| [P20](prompts/P20.md) | [Release candidate](prompts/P20.md) | Full test run and acceptance table | <img alt="Model: Sonnet" src="https://img.shields.io/badge/Model-Sonnet-0D9488?style=flat-square"> | all automated checks pass. |

## Usage-limit recovery

<table>
  <tr>
    <td width="33%" valign="top">
      <a href="prompts/RESUME.md"><img alt="Recover: RESUME" src="https://img.shields.io/badge/Recover-RESUME-2563EB?style=for-the-badge"></a>
      <h3>Usage limit or interruption</h3>
      Resume the unfinished task from the last commits and progress ledger, without discarding completed work.<br><br><code>Run prompts/RESUME.md</code>
    </td>
    <td width="33%" valign="top">
      <a href="prompts/CHECKPOINT.md"><img alt="Pause: CHECKPOINT" src="https://img.shields.io/badge/Pause-CHECKPOINT-B45309?style=for-the-badge"></a>
      <h3>Stop safely</h3>
      Compile, commit a checkpoint and record unfinished work before stopping.<br><br><code>Run prompts/CHECKPOINT.md</code>
    </td>
    <td width="33%" valign="top">
      <a href="prompts/FIX.md"><img alt="Repair: FIX" src="https://img.shields.io/badge/Repair-FIX-BE185D?style=for-the-badge"></a>
      <h3>Resolve one defect</h3>
      Reproduce, fix minimally, run the relevant tests and log the result.<br><br><code>Run prompts/FIX.md</code> + bug description
    </td>
  </tr>
</table>

**Usage management:** check `/usage` before P07, P09, P12, P13 and P17. If a step is too large, split tasks within that step (for example `Run prompts/P13.md, tasks 1 to 2 only.`); resume the remaining tasks in the next session. Never skip a gate or mark an unverified check as passed. See [START_HERE.md](START_HERE.md#usage-limits).

---

## Specification

The ten files below form the product and engineering contract. The build prompts tell Claude Code which specific files to read.

| File | What it defines |
|---|---|
| [01-product.md](docs/spec/01-product.md) | Personas, modules, non-goals, success measures |
| [02-architecture.md](docs/spec/02-architecture.md) | Service worker, side panel, content script, options, build |
| [03-github-data.md](docs/spec/03-github-data.md) | GitHub endpoints, caching, rate limits, pagination |
| [04-rereview.md](docs/spec/04-rereview.md) | Checkpoints, file classification, force-push detection |
| [05-triage.md](docs/spec/05-triage.md) | Triage card rules |
| [06-ai.md](docs/spec/06-ai.md) | AI tiers, context packing, output schema, persona prompts, budgets |
| [07-ui.md](docs/spec/07-ui.md) | Side-panel tabs, accessibility, states |
| [08-security.md](docs/spec/08-security.md) | Permissions, token, consent records, prompt injection |
| [09-tooling.md](docs/spec/09-tooling.md) | npm scripts, package checks, release |
| [10-testing.md](docs/spec/10-testing.md) | Unit, end-to-end and AI test approach |

## Project records

<table>
  <tr>
    <td width="50%" valign="top"><h3><a href="docs/decisions.md">Decision register</a></h3>13 default decisions; confirm or amend at Gate A.<br><br><sub>Owner: you at Gate A, with P01</sub></td>
    <td width="50%" valign="top"><h3><a href="docs/progress.md">Progress ledger</a></h3>One dated entry per task with proving command and result.<br><br><sub>Updated after every task</sub></td>
  </tr>
  <tr>
    <td valign="top"><h3><a href="docs/api.md">API verification</a></h3>Official documentation link, verification date and limits for every API.<br><br><sub>Updated in P01 and later steps</sub></td>
    <td valign="top"><h3><a href="docs/permissions.md">Permissions ledger</a></h3>Install-time versus optional permissions, purpose and source.<br><br><sub>Updated in P01 and later steps</sub></td>
  </tr>
  <tr>
    <td valign="top"><h3><a href="docs/acceptance.md">Acceptance matrix</a></h3>20 criteria A1–A20 with proving checks and dated status.<br><br><sub>Updated when checks are proven</sub></td>
    <td valign="top"><h3><a href="docs/manual-test.md">Manual QA checklist</a></h3>16 real-Chrome checks at Gate B and after P20.<br><br><sub>Owner: you, the person running the build</sub></td>
  </tr>
</table>

<details>
<summary><b>Open the acceptance coverage index · A1–A20</b></summary>

| ID | Acceptance criterion | Proving check | Supplied snapshot |
| :--- | :--- | :--- | :--- |
| A1 | Builds with zero TypeScript errors | `npm run typecheck && npm run build` | Not recorded |
| A2 | Manifest permissions match the ledger | `npm run verify:package` | Not recorded |
| A3 | Content scripts can't access the token | unit: token-boundary, plus lint | Not recorded |
| A4 | Invalid messages are rejected | unit: messages | Not recorded |
| A5 | Rate-limit headers honored; backoff works | unit: github-client | Not recorded |
| A6 | A checkpoint is saved and restored | e2e: checkpoint | Not recorded |
| A7 | After a force-push fixture, files are badged new / changed / unchanged / rebase-only | e2e: interdiff | Not recorded |
| A8 | The triage card shows every rule item | unit and e2e: triage | Not recorded |
| A9 | Review comments become a checklist; nit and blocking found by rule | unit: classifier | Not recorded |
| A10 | Pre-flight lists unresolved blocking items and failing checks | e2e: preflight | Not recorded |
| A11 | Decoder output is validated; uncited items are dropped | unit: schema-cite | Not recorded |
| A12 | An injection fixture doesn't change behavior; a banner is shown | unit and e2e: injection | Not recorded |
| A13 | Tools refuse another owner or repository | unit: same-repo guard | Not recorded |
| A14 | No remote provider call without consent; private repositories need extra consent | unit: consent | Not recorded |
| A15 | Model output is rendered as text only | unit: sanitizer | Not recorded |
| A16 | The status view computes done / blocked / next without AI | unit: status | Not recorded |
| A17 | The AI-unavailable state explains the reason | e2e: ai-unavailable | Not recorded |
| A18 | The panel is fully keyboard-operable | e2e: keyboard accessibility | Not recorded |
| A19 | Disabled modules make zero requests | e2e: module-toggle | Not recorded |
| A20 | The package has no test flags, tokens or eval | `npm run verify:package` | Not recorded |

The table reflects the supplied ZIP only. For live status, always use [the acceptance ledger](docs/acceptance.md).

</details>

## Research

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="research/01-market-gap-report.md"><img alt="Round 01: Market gap" src="https://img.shields.io/badge/Round%2001-Market%20gap-6366F1?style=for-the-badge"></a>
      <h3>Re-review, not navigation</h3>
      Ranked pain points, existing-extension coverage, opportunity scoring, feasibility, privacy, launch considerations and open risks.<br><br><b>Product direction:</b> re-review after force-push and deterministic triage, rather than duplicating file trees.<br><br>
      <a href="research/01-market-gap-report.md">Open complete report</a> · <a href="research/01-market-gap-report.md#sources">Sources</a>
    </td>
    <td width="50%" valign="top">
      <a href="research/02-four-persona-report.md"><img alt="Round 02: Four personas" src="https://img.shields.io/badge/Round%2002-Four%20personas-0D9488?style=for-the-badge"></a>
      <h3>One companion, four perspectives</h3>
      Updated positioning, persona pains, AI and agentic options, three-tier AI architecture, opportunity scoring, policy and rollout considerations.<br><br><b>Product direction:</b> extend re-review and triage with junior coaching and plain-language stakeholder status.<br><br>
      <a href="research/02-four-persona-report.md">Open complete report</a> · <a href="research/02-four-persona-report.md#sources">Sources</a>
    </td>
  </tr>
</table>

These reports are for human product review. To preserve the clean-room and context-budget rules, Claude Code should read only the specification and other files explicitly named by each prompt, plus the files required by [CLAUDE.md](CLAUDE.md).

---

## Project status

<p>
  <a href="docs/progress.md"><img alt="Snapshot: Pre-build" src="https://img.shields.io/badge/Snapshot-Pre--build-D97706?style=for-the-badge"></a>
  <a href="docs/acceptance.md"><img alt="Acceptance: 0 of 20 recorded" src="https://img.shields.io/badge/Acceptance-0%20of%2020%20recorded-475569?style=for-the-badge"></a>
  <a href="docs/manual-test.md"><img alt="Manual tests: 0 of 16 marked" src="https://img.shields.io/badge/Manual%20tests-0%20of%2016%20marked-475569?style=for-the-badge"></a>
</p>

| Evidence in the supplied ZIP | Status |
| :--- | :--- |
| Research and specifications | Present |
| P00–P20 and three utility prompts | Present |
| Decisions | 13 defaults; Gate A questions to be added by P01 |
| API / permission verification | Ledger templates; no verification entries |
| Progress | Example line only; no recorded implementation tasks |
| Acceptance and manual tests | No results recorded in the supplied snapshot |
| Extension source / package / store documents | Not present; generated by the build steps |

These are snapshot observations, not a live progress tracker. Consult [progress](docs/progress.md), [acceptance](docs/acceptance.md) and [manual QA](docs/manual-test.md) as the build proceeds.

### Release checklist

After P18–P20, review the production package checks, automated acceptance results and manual items 7–16 (plus any unresolved earlier checks). P19 is intended to generate `docs/store/` with privacy policy, Limited Use statement, store listing and IT-admin guidance. Follow [the publishing instructions](START_HERE.md#after-the-build); publishing requires your review and is not performed by this README.

## Folder structure

```text
App of the Week 2.0/
├── README.md                 Visual project dashboard
├── START_HERE.md             Human build guide
├── CLAUDE.md                 Coding agent rules
├── LICENSE                   MIT
├── .gitignore
├── research/                 2 research reports
│   ├── 01-market-gap-report.md
│   └── 02-four-persona-report.md
├── docs/                     16 project documents
│   ├── spec/                 10 specifications
│   ├── decisions.md
│   ├── progress.md
│   ├── api.md
│   ├── permissions.md
│   ├── acceptance.md
│   └── manual-test.md
└── prompts/                  24 prompt files
    ├── P00.md … P20.md       21 sequential build steps
    ├── RESUME.md
    ├── CHECKPOINT.md
    └── FIX.md
```

| Folder / file | Explore |
| :--- | :--- |
| `prompts/` | [Open all 24 prompt files](prompts/) |
| `docs/` | [Open specifications and project records](docs/) |
| `docs/spec/` | [Open the 10 specification files](docs/spec/) |
| `research/` | [Open both research reports](research/) |
| `START_HERE.md` | [Setup, model selection, gates and troubleshooting](START_HERE.md) |
| `CLAUDE.md` | [Session protocol and non-negotiable rules](CLAUDE.md) |
| `.gitignore` | [Repository ignore rules](.gitignore) |

During the build, Claude Code adds `src/`, `tests/`, build configuration and output. These paths are intentionally not linked until they exist in the kit.

## License

[MIT License](LICENSE), the default in decision D11. If the license changes at Gate A, update the license file too. Changewise is an independent project and is not affiliated with or endorsed by GitHub.

---

<div align="center">
<b>CHANGEWISE &nbsp; · &nbsp; APP OF THE WEEK 2.0</b>
<a href="#mission-control"><img alt="Return: Mission control" src="https://img.shields.io/badge/Return-Mission%20control-6366F1?style=for-the-badge"></a>
<a href="START_HERE.md"><img alt="Next: Start here" src="https://img.shields.io/badge/Next-Start%20here-0D9488?style=for-the-badge"></a>
</div>
