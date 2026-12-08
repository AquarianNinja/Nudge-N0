# App of the Week 2.0: Changewise

**Changewise** is a privacy-first Chrome extension that helps people understand and act on GitHub pull requests and issues: what changed since you last looked, what you're being asked to do, and what's left to finish.

This repository is the complete **build kit**: the research behind the idea, the specification, and 21 small build prompts that let Claude Code build the extension one step at a time. Claude Code writes the extension's source code as you run the prompts.

| Where to go | Link |
|---|---|
| Set up and run the build | [START_HERE.md](START_HERE.md) |
| Rules Claude Code follows | [CLAUDE.md](CLAUDE.md) |
| First build step | [prompts/P00.md](prompts/P00.md) |
| Why this product | [research/02-four-persona-report.md](research/02-four-persona-report.md) |

## Contents
- [Why this exists](#why-this-exists)
- [Who it is for](#who-it-is-for)
- [What the extension does](#what-the-extension-does)
- [Privacy and safety](#privacy-and-safety)
- [Quick start](#quick-start)
- [Build steps](#build-steps)
- [Build flow](#build-flow)
- [Specification](#specification)
- [Project records](#project-records)
- [Research](#research)
- [Folder structure](#folder-structure)
- [License](#license)

## Why this exists
- **Re-review breaks after a rebase.** GitHub's "changes since last review" fails when a branch is rebased or force-pushed, so reviewers re-read whole pull requests. Developers have reported this from 2022 through November 2026.
- **Review load keeps climbing.** GitHub's Octoverse 2026 says more than 40% of pull requests are agent-generated.
- **Review comments confuse newcomers.** A 2025 study of 466,000 code-change-request comments found that 24% led to author confusion.
- **Status is buried in diffs.** Non-technical teammates can't tell from a pull request whether work is done or blocked.
- **Too many extensions.** Covering all of this today takes several GitHub extensions, which have documented conflicts with each other. Changewise does it in one, with modules you can switch off.

Evidence and sources are in [research/](research/).

## Who it is for

| Persona | What Changewise gives them |
|---|---|
| 🔍 Reviewer | What changed since your last review, even after a rebase or force-push |
| 🧭 Maintainer | A triage card for large and AI- or agent-authored pull requests, before you read a line |
| 🌱 Junior engineer | A plain-language task card for a manager's request, review comments as a checklist, a "ready to re-request review?" check, and hints before answers |
| 📋 Non-technical stakeholder | Done / blocked / next without reading a diff, plain-language summaries and a jargon glossary |

## What the extension does

| Module | What it does | AI |
|---|---|---|
| Checkpoints and interdiff | Remembers what you reviewed and shows only what changed since, even after a force-push | None |
| Changed-files panel | Marks each file new, changed, unchanged or likely rebase-only; copy path and permalink | None |
| Triage card | Size, tests, workflow and lockfile changes, owned paths, bot or agent author | None |
| Request Decoder | Turns an issue or review into a task card: the ask, acceptance criteria, candidate files, steps and questions to ask, each point citing its source | On-device by default |
| Review checklist | Sorts review comments into blocking, nit, question and suggestion, and checks you're ready to re-request review | Rules first; AI only for unlabeled comments |
| Status view and glossary | Done / blocked / next, plus 60+ terms explained in plain language | Optional summary |

Built behind a setting and off by default: a task-prompt builder for your own coding agent (P16) and a read-only agentic context gatherer (P17).

## Privacy and safety
- No server, no account, no telemetry. Public repositories work without a token.
- AI runs on-device with Chrome's built-in AI by default. Your own API key is used only after you opt in, with a separate opt-in for private repositories.
- Every AI statement must cite a comment, file or line; uncited statements are dropped.
- Repository text is treated as untrusted input, and AI tools are read-only and limited to the current repository.
- Version 1 never posts anything to GitHub.
- Clean room: no other extension's source code is used.

## Quick start
1. Install Git, Node.js (current LTS), Chrome 138 or later, and Claude Code.
2. Clone this repository and open a terminal in the kit folder. If it's the `App of the Week 2.0` folder, quote the name because it contains spaces: `cd "App of the Week 2.0"`.
3. Run `claude`, type `/clear`, then send `Run prompts/P00.md`.
4. Run one step per session. The full guide is in [START_HERE.md](START_HERE.md).

## Build steps
Claude Code stops twice for you: **Gate A** after P01 (you review the decisions) and **Gate B** after P07 (you test the extension in Chrome).

| Step | Prompt | What it builds | Model |
|---|---|---|---|
| P00 | [Scaffold](prompts/P00.md) | Project skeleton, build and test tooling | Sonnet |
| P01 | [Verify and decide](prompts/P01.md) | Checks every API in official docs and proposes decision changes. 🚦 **Gate A** | Opus |
| P02 | [Core plumbing](prompts/P02.md) | Messages, settings, secret store, token field | Sonnet |
| P03 | [GitHub client](prompts/P03.md) | Caching, rate limits, pagination | Sonnet |
| P04 | [Page detection](prompts/P04.md) | Pull-request and issue URL parser, DOM adapter, side-panel opening | Sonnet |
| P05 | [Panel shell](prompts/P05.md) | End-to-end test harness, side-panel tabs, module switches | Sonnet |
| P06 | [Checkpoints](prompts/P06.md) | Save and restore what you reviewed | Sonnet |
| P07 | [Interdiff and files panel](prompts/P07.md) | Changes since your checkpoint, with badges. 🚦 **Gate B** | Sonnet |
| P08 | [Triage card](prompts/P08.md) | Size, tests, workflows, owners, bot authors | Sonnet |
| P09 | [Review checklist](prompts/P09.md) | Comments sorted by severity; "ready to re-request review?" check | Sonnet |
| P10 | [Status and glossary](prompts/P10.md) | Done / blocked / next; 60+ plain-language terms | Sonnet |
| P11 | [AI router](prompts/P11.md) | On-device AI, consent records, test provider | Opus |
| P12 | [Safety layer](prompts/P12.md) | Citations, sanitizer, prompt-injection defenses | Opus |
| P13 | [Request Decoder](prompts/P13.md) | Task card with Junior, Non-technical and Expert modes | Sonnet |
| P14 | [AI in status and checklist](prompts/P14.md) | Plain-language summary; AI guesses for unlabeled comments | Sonnet |
| P15 | [Your own AI provider](prompts/P15.md) | Anthropic, OpenAI, Gemini and OpenRouter, with consent | Sonnet |
| P16 | [Task-prompt builder](prompts/P16.md) | Copy-ready prompt for your coding agent (off by default) | Sonnet |
| P17 | [Agentic gatherer](prompts/P17.md) | Read-only tool loop (off by default) | Opus |
| P18 | [Hardening](prompts/P18.md) | Performance, accessibility, error states | Sonnet |
| P19 | [Package and store documents](prompts/P19.md) | Package checks, ZIP, privacy and listing texts | Sonnet |
| P20 | [Release candidate](prompts/P20.md) | Full test run and acceptance table | Sonnet |

**Utility prompts**

| When | Prompt |
|---|---|
| You hit a usage limit mid-step | [RESUME.md](prompts/RESUME.md) |
| You want to stop safely | [CHECKPOINT.md](prompts/CHECKPOINT.md) |
| You found a bug | [FIX.md](prompts/FIX.md) |

## Build flow

```mermaid
flowchart TD
    subgraph S1["Foundation"]
        P00["P00 Scaffold"] --> P01["P01 Verify and decide"]
    end
    P01 --> GA{{"Gate A: you review the decisions"}}
    subgraph S2["Re-review core"]
        P02["P02 Core plumbing"] --> P03["P03 GitHub client"] --> P04["P04 Page detection"] --> P05["P05 Panel shell"] --> P06["P06 Checkpoints"] --> P07["P07 Interdiff and files panel"]
    end
    GA --> P02
    P07 --> GB{{"Gate B: you test in Chrome"}}
    subgraph S3["Helpers without AI"]
        P08["P08 Triage card"] --> P09["P09 Review checklist"] --> P10["P10 Status and glossary"]
    end
    GB --> P08
    subgraph S4["AI layer"]
        P11["P11 AI router"] --> P12["P12 Safety layer"] --> P13["P13 Request Decoder"] --> P14["P14 AI in status and checklist"] --> P15["P15 Your own AI provider"] --> P16["P16 Task-prompt builder"] --> P17["P17 Agentic gatherer"]
    end
    P10 --> P11
    subgraph S5["Release"]
        P18["P18 Hardening"] --> P19["P19 Package and store documents"] --> P20["P20 Release candidate"]
    end
    P17 --> P18
```

## Specification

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

| File | Purpose | Updated by |
|---|---|---|
| [decisions.md](docs/decisions.md) | Default decisions D1 to D13; questions for Gate A | You at Gate A; P01 |
| [progress.md](docs/progress.md) | One line per completed task | Every step |
| [api.md](docs/api.md) | Every API checked against official docs | P01 and later steps |
| [permissions.md](docs/permissions.md) | Every permission with its reason | P01 and later steps |
| [acceptance.md](docs/acceptance.md) | Acceptance criteria A1 to A20 with status | Every step |
| [manual-test.md](docs/manual-test.md) | 16 checks to run in real Chrome | You at Gate B and after P20 |

## Research

| Report | Summary |
|---|---|
| [01-market-gap-report.md](research/01-market-gap-report.md) | Round 1: the gap is re-review after force-push and local triage, not another file-tree extension |
| [02-four-persona-report.md](research/02-four-persona-report.md) | Round 2 (current): adds junior engineers and non-technical stakeholders, the AI design and the one-extension plan |

## Folder structure

```text
App of the Week 2.0/
├── README.md            ← you are here
├── START_HERE.md        ← guide for running the build
├── CLAUDE.md            ← rules Claude Code follows
├── LICENSE
├── .gitignore
├── docs/
│   ├── spec/            ← 10 specification files
│   ├── decisions.md
│   ├── progress.md
│   ├── api.md
│   ├── permissions.md
│   ├── acceptance.md
│   └── manual-test.md
├── prompts/             ← P00 to P20, plus RESUME, CHECKPOINT and FIX
└── research/            ← two research reports
```

Claude Code adds `src/`, `tests/` and the build output as you run the steps.

## License
MIT, as set in decision D11. See [LICENSE](LICENSE). If you change the license at Gate A, update the LICENSE file too.

Changewise is an independent project and is not affiliated with or endorsed by GitHub.
