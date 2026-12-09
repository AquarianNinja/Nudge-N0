<p align="center">
  <img src="assets/banners/hero-guide.svg" width="100%" alt="Learning Command Center: paths, roadmap, modules, schedules, lessons and resources in one place.">
</p>

# Learning Command Center

<p align="center">
  <kbd><a href="#overview">Overview</a></kbd>&nbsp;
  <kbd><a href="#learning-paths">Paths</a></kbd>&nbsp;
  <kbd><a href="#roadmap">Roadmap</a></kbd>&nbsp;
  <kbd><a href="#modules">Modules</a></kbd>&nbsp;
  <kbd><a href="#schedules">Schedules</a></kbd>&nbsp;
  <kbd><a href="#lesson-index">Lessons</a></kbd>&nbsp;
  <kbd><a href="#resource-library">Resources</a></kbd>&nbsp;
  <kbd><a href="#toolkit">Toolkit</a></kbd>
</p>

## Overview

> [!TIP]
> **Bottom line.** Use the Google Antigravity IDE as your main tool on Windows. At about 10–11 hours a week you can realistically become an independent builder of simple-to-moderate web apps in about 90 days (≈135–140 hours). Full “product engineer” mastery of all 12 phases and 7 projects takes about 230 hours, or 5–6 months.

| Topic | Details |
|---|---|
| Research date | December 8, 2026 |
| Primary surface | Antigravity IDE v2.10.0 (Dec 4, 2026) |
| Also covered | App v2.39.0 (Dec 8, 2026); CLI `agy` v1.5.26 — conflicts with the download page (v1.5.16) |
| Operating system | Windows 10 (64-bit) or later; x64 and ARM64 installers |
| Size | 13 phases, 83 lessons, 7 projects |
| Effort | ≈218–230 hours in total |
| Plan | Designed for the free tier with a personal Google Account |

**Which surface to learn.** The IDE (v2.10.0, December 4, 2026) is the right primary surface for someone who wants to understand and supervise code. It is a VS Code-based editor with an Agent side panel, artifacts, Tab completion and a still-present (but scheduled-for-removal) Agent Manager. The standalone App (v2.39.0, released on the research date) and the CLI `agy` are separate products. Several headline features (custom agents, /swarm, /teamwork, permission presets, forking, personal API keys, the sidebar redesign) are documented for the App and/or CLI, not the IDE.

**What the free tier gives you.** The free tier is enough for this curriculum. It includes a weekly-refreshed quota, Gemini 4 Hydrogen, unlimited Tab completions and “all product features”. Gemini 4 Neon/Carbon, Orchestrator (Neon), 5-hour quota refreshes and AI-credit overages need paid Google AI Pro or Ultra. Use a personal Google Account: Workspace (employer) accounts get only a limited “starter quota”.

**How to start.** Install the IDE, Git for Windows 2.56.1, and later Node.js 26 LTS (after the December 9, 2026 security release). Keep every exercise in a personal sandbox folder and a personal GitHub repository. Then begin Lesson P0-L01.

## Learning paths

<p align="center">
  <a href="#beginner-path"><img src="assets/icons/path-beginner.svg" width="250" alt="Beginner path: 30-day foundation sprint, about 43 hours. Phases 0 to 3. Git lessons P4-L01 to P4-L03. Outcome: your first commit"></a>
  <a href="#intermediate-path"><img src="assets/icons/path-intermediate.svg" width="250" alt="Intermediate path: 60-day builder, about 86 hours in total. Rest of Phase 4, Phases 5 to 7. Project 1: portfolio site. Outcome: agents under rules"></a>
  <a href="#advanced-path"><img src="assets/icons/path-advanced.svg" width="250" alt="Advanced path: 90-day independent builder, about 138 hours in total. Phases 8 to 10, Projects 2–3. Then Projects 4–7 and P12. Outcome: build, debug, deploy"></a>
</p>

Each path builds on the one before it. Colour means level everywhere in this guide: <img src="assets/icons/badge-level-beginner.svg" alt="Beginner level" height="20"> <img src="assets/icons/badge-level-intermediate.svg" alt="Intermediate level" height="20"> <img src="assets/icons/badge-level-advanced.svg" alt="Advanced level" height="20">

### Beginner path

**30-day foundation sprint, about 43 hours.** Scope: Phases 0, 1, 2 and 3, plus Git lessons P4-L01 to P4-L03.

- Modules: [01 Getting Started](01-Getting-Started/README.md), [02 Interface Mastery](02-Interface-Mastery/README.md), and the first three lessons of [03 Git and GitHub](03-Git-and-GitHub/README.md).
- Outcome promised by the plan: you can navigate the IDE, use PowerShell safely, read an agent plan, and make your first commit.

### Intermediate path

**60-day builder, about 86 hours in total.** Adds the rest of Phase 4, Phases 5, 6 and 7, and Project 1.

- Modules: [03 Git and GitHub](03-Git-and-GitHub/README.md), [04 Agentic AI](04-Agentic-AI/README.md), [05 Prompt Engineering](05-Prompt-Engineering/README.md), [06 MCP and Integrations](06-MCP-and-Integrations/README.md), and Project 1 in the [Project workbook](Projects/README.md).
- Outcome: you publish a portfolio site to GitHub, supervise agents with rules, and use a prompt library.

### Advanced path

**90-day independent builder, about 138 hours in total.** Adds Phases 8, 9 and 10, and Projects 2–3.

- Modules: [07 Application Development](07-Application-Development/README.md), the [Project workbook](Projects/README.md), then [08 Advanced Workflows](08-Advanced-Workflows/README.md).
- Outcome: you can build, debug and deploy a small app with CI. Projects 4–7 and Phase 12 continue afterwards (about 90 hours, roughly 9 more weeks).

## Roadmap

<p align="center">
  <img src="assets/diagrams/learning-roadmap.svg" width="100%" alt="Learning roadmap: 13 phases in recommended order with hours and lesson counts; Project 1 starts after Phase 4.">
</p>

<p align="center">
  <img src="assets/diagrams/skill-progression.svg" width="100%" alt="Skill progression map: beginner, intermediate and advanced lanes with the skills and outcome of each plan.">
</p>

<details>
<summary><b>The roadmap as a Mermaid diagram (from the research)</b></summary>

```mermaid
flowchart LR
  P0["P0 Foundations"] --> P1["P1 Setup"] --> P2["P2 Interface"] --> P3["P3 Terminal"]
  P3 --> P4["P4 Git and GitHub"] --> P5["P5 Extensions"] --> P6["P6 Agents"]
  P6 --> P7["P7 Prompting"] --> P8["P8 App Dev"] --> P9["P9 Debugging"]
  P9 --> P10["P10 Deploy and Security"] --> P11["P11 Projects 1-7"] --> P12["P12 Product Engineering"]
  P4 -.->|"Project 1"| P11
```

</details>

| Phase | Core content | Priority | Module |
|---|---|---|---|
| **P0** Foundations | Files/paths, apps & client-server, APIs/JSON, databases, frameworks/dependencies, runtimes (Node, Python), localhost/ports, env vars & API keys, dev/test/prod, builds, IDE/terminal/shell, Git vs GitHub; terminology dictionary | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="18"> | [01](01-Getting-Started/README.md) |
| **P1** Setup | Install, sign-in, updates, folder structure, workspaces, Git config, model choice and quotas, permissions/sandbox, browser allowlist, privacy | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="18"> <sub>E (settings encyclopedia: R)</sub> | [01](01-Getting-Started/README.md) |
| **P2** Interface | Editor, Explorer, Agent panel, artifacts, diff review, terminal, Source Control, Search, Command Palette, Problems/Output, status bar, Settings, shortcuts, Agent Manager (legacy) | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="18"> | [02](02-Interface-Mastery/README.md) |
| **P3** Terminal | PowerShell vs CMD vs Git Bash, navigation, files, versions, running/stopping servers, exit codes, ports, env vars | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="18"> | [02](02-Interface-Mastery/README.md) |
| **P4** Git & GitHub | Status → stage → commit → push/pull, branches, PRs, conflicts, stash/restore/revert, tags/releases; forks (R); rebase/orphan branches (A) | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="18"> <img src="assets/icons/badge-tag-recommended.svg" alt="Recommended" height="18"> <img src="assets/icons/badge-tag-optional.svg" alt="Optional (advanced)" height="18"> | [03](03-Git-and-GitHub/README.md) |
| **P5** Extensions | Open VSX, beginner pack vs advanced pack | <img src="assets/icons/badge-tag-recommended.svg" alt="Recommended" height="18"> | [06](06-MCP-and-Integrations/README.md) |
| **P6** Agents | Conversations, plans/artifacts, rules (`AGENTS.md`, `.agents/rules/`), skills, MCP (GitHub MCP), context and quotas, recovery; App for parallel agents (R); custom agents/swarms (A, App/CLI) | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="18"> <img src="assets/icons/badge-tag-recommended.svg" alt="Recommended" height="18"> <img src="assets/icons/badge-tag-optional.svg" alt="Optional (advanced)" height="18"> | [04](04-Agentic-AI/README.md) |
| **P7** Prompting | Requirements → tasks, user stories → behaviours, acceptance criteria → tests, prompt library | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="18"> | [05](05-Prompt-Engineering/README.md) |
| **P8** App Dev | HTML/CSS/JS → TypeScript + React → backend/API → database → auth → testing/accessibility | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="18"> <img src="assets/icons/badge-tag-recommended.svg" alt="Recommended" height="18"> | [07](07-Application-Development/README.md) |
| **P9** Debugging | Error reading, decision tree, giving agents error context | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="18"> | [07](07-Application-Development/README.md) |
| **P10** Deploy & Security | GitHub Pages → Vercel/Netlify/Firebase, CI with GitHub Actions, secrets, rollback, costs | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="18"> <img src="assets/icons/badge-tag-recommended.svg" alt="Recommended" height="18"> | [07](07-Application-Development/README.md) |
| **P11** Projects | 7 progressive projects | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="18"> <img src="assets/icons/badge-tag-recommended.svg" alt="Recommended" height="18"> <img src="assets/icons/badge-tag-optional.svg" alt="Optional (advanced)" height="18"> <sub>E (1–3), R (4–5), A (6–7)</sub> | [Projects](Projects/README.md) |
| **P12** Product Eng. | Lifecycle playbook | <img src="assets/icons/badge-tag-recommended.svg" alt="Recommended" height="18"> | [08](08-Advanced-Workflows/README.md) |

## Modules

<p align="center">
  <a href="01-Getting-Started/README.md"><img src="assets/icons/card-01.svg" width="504" alt="Module 01, Getting Started: Phase 0 Foundations, Phase 1 Setup. 15 lessons, about 18 hours. Beginner level."></a>
  <a href="02-Interface-Mastery/README.md"><img src="assets/icons/card-02.svg" width="250" alt="Module 02, Interface Mastery: Phase 2 Interface, Phase 3 Terminal. 14 lessons, about 19 hours. Beginner level."></a>
  <br>
  <a href="03-Git-and-GitHub/README.md"><img src="assets/icons/card-03.svg" width="250" alt="Module 03, Git and GitHub: Phase 4 Git and GitHub. 10 lessons, about 16 hours. Intermediate level."></a>
  <a href="04-Agentic-AI/README.md"><img src="assets/icons/card-04.svg" width="250" alt="Module 04, Agentic AI: Phase 6 Agents. 8 lessons, about 12 hours. Intermediate level."></a>
  <a href="05-Prompt-Engineering/README.md"><img src="assets/icons/card-05.svg" width="250" alt="Module 05, Prompt Engineering: Phase 7 Prompting. 5 lessons, about 8 hours. Intermediate level."></a>
  <br>
  <a href="06-MCP-and-Integrations/README.md"><img src="assets/icons/card-06.svg" width="250" alt="Module 06, MCP and Integrations: Phase 5 Extensions, plus MCP. 3 lessons, about 3 hours. Intermediate level."></a>
  <a href="07-Application-Development/README.md"><img src="assets/icons/card-07.svg" width="504" alt="Module 07, Application Development: Phases 8, 9 and 10. 18 lessons, about 36 hours. Advanced level."></a>
  <br>
  <a href="08-Advanced-Workflows/README.md"><img src="assets/icons/card-08.svg" width="504" alt="Module 08, Advanced Workflows: App, CLI and Phase 12. 3 lessons, about 6 hours. Advanced level."></a>
  <a href="Projects/README.md"><img src="assets/icons/card-projects.svg" width="250" alt="Project workbook: seven progressive projects, about 100 hours, from portfolio site to your own product."></a>
</p>

| Module | Phases | Lessons | Hours | Level |
|---|---|---|---|---|
| [01 Getting Started](01-Getting-Started/README.md) | P0, P1 | 15 | ≈18 | <img src="assets/icons/badge-level-beginner.svg" alt="Beginner level" height="18"> |
| [02 Interface Mastery](02-Interface-Mastery/README.md) | P2, P3 | 14 | ≈19 | <img src="assets/icons/badge-level-beginner.svg" alt="Beginner level" height="18"> |
| [03 Git and GitHub](03-Git-and-GitHub/README.md) | P4 | 10 | ≈16 | <img src="assets/icons/badge-level-intermediate.svg" alt="Intermediate level" height="18"> |
| [04 Agentic AI](04-Agentic-AI/README.md) | P6 | 8 | ≈12 | <img src="assets/icons/badge-level-intermediate.svg" alt="Intermediate level" height="18"> |
| [05 Prompt Engineering](05-Prompt-Engineering/README.md) | P7 | 5 | ≈8 | <img src="assets/icons/badge-level-intermediate.svg" alt="Intermediate level" height="18"> |
| [06 MCP and Integrations](06-MCP-and-Integrations/README.md) | P5 | 3 | ≈3 | <img src="assets/icons/badge-level-intermediate.svg" alt="Intermediate level" height="18"> |
| [07 Application Development](07-Application-Development/README.md) | P8, P9, P10 | 18 | ≈36 | <img src="assets/icons/badge-level-advanced.svg" alt="Advanced level" height="18"> |
| [08 Advanced Workflows](08-Advanced-Workflows/README.md) | P12 | 3 | ≈6 | <img src="assets/icons/badge-level-advanced.svg" alt="Advanced level" height="18"> |
| [Project workbook](Projects/README.md) | P11 | 7 | ≈100 | <img src="assets/icons/badge-level-intermediate.svg" alt="Intermediate level" height="18"> <img src="assets/icons/badge-level-advanced.svg" alt="Advanced level" height="18"> |

> [!NOTE]
> Modules follow the research’s prerequisite order. Phase 5 (extensions) lives in Module 06 but is scheduled in week 8 next to Phase 6, and its first lesson needs only P2-L06. The projects have their own workbook because Project 1 already starts in week 9.

## Schedules

Pace assumed by the research: ≈10.5 h/week: 1 h per weekday + 2–3 h per weekend day.

| Plan | Name | Hours | Scope | Outcome |
|---|---|---|---|---|
| 30 days | Foundation sprint | ~43 | P0, P1, P2, P3; P4 L01–L03 | You can navigate the IDE, use PowerShell safely, read an agent plan, and make your first commit |
| 60 days | Builder | ~86 | + rest of P4, P5, P6, P7; Project 1 | You publish a portfolio site to GitHub, supervise agents with rules, and use a prompt library |
| 90 days | Independent builder | ~138 | + P8, P9, P10; Projects 2–3 | You can build, debug and deploy a small app with CI. Projects 4–7 and P12 continue afterwards (~90 h, about 9 more weeks) |

<p align="center">
  <img src="assets/diagrams/schedule-13-weeks.svg" width="100%" alt="The 90-day plan week by week, with day 30, 60 and 90 markers.">
</p>

<details>
<summary><b>The same plan as a week-by-week list</b></summary>

- **W1–2:** P0
- **W3:** P1
- **W4:** P2 + P3 start
- **W5:** P3 + P4
- **W6–7:** P4
- **W8:** P5 + P6
- **W9:** P6 + P7 + Project 1
- **W10–11:** P8
- **W12:** P9
- **W13:** P10 + Projects 2–3 (spill-over expected)

</details>

**Other paces.** At 5 h/week, double every timeline (90-day scope ≈ 6.5 months). At 15 h/week, the 90-day scope takes about 9 weeks. At 20 h/week it takes about 7 weeks, and full mastery about 11–12 weeks.

### Effort by phase

| Phase | Lessons | Hours |
|---|---|---|
| P0 Foundations | 8 | 10 |
| P1 Setup | 7 | 8 |
| P2 Interface | 7 | 9 |
| P3 Terminal | 7 | 10 |
| P4 Git & GitHub | 10 | 16 |
| P5 Extensions | 3 | 3 |
| P6 Agents | 8 | 12 |
| P7 Prompting | 5 | 8 |
| P8 App Dev | 8 | 16 |
| P9 Debugging | 4 | 8 |
| P10 Deploy & Security | 6 | 12 |
| P11 Projects | 7 | 100 (6/8/12/12/20/12/30) |
| P12 Product Eng. | 3 | 6 |
| **Total** | **83** | **≈218–230** |

Estimates include hands-on practice and an allowance of roughly 20–30% for troubleshooting. Free-tier weekly quota limits may stretch agent-heavy weeks.

## Lesson index

<sub>Difficulty is the research’s one-to-four star scale (★☆☆☆ easiest). Priority: <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="18"> must learn, <img src="assets/icons/badge-tag-recommended.svg" alt="Recommended" height="18"> worth learning, <img src="assets/icons/badge-tag-optional.svg" alt="Optional (advanced)" height="18"> advanced and optional. “Needs first” lists the prerequisite lesson. Resource IDs (R1–R21) open the source directly; R3, the changelog, applies to every lesson.</sub>

<details>
<summary><b>Phase 0 Foundations</b>: 8 lessons, about 10 hours</summary>

Lives in [Module 01 Getting Started](01-Getting-Started/README.md).

| Lesson | What you will learn | Needs first | Difficulty | Priority | Resources |
|---|---|---|---|---|---|
| **P0-L01** | Files, folders & paths + your first workspace — [full lesson](01-Getting-Started/Lesson-P0-L01.md) | none | ★☆☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P0-L02** | How apps & websites work (client-server) | P0-L01 | ★☆☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P0-L03** | APIs, REST & JSON | P0-L02 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P0-L04** | Databases, schemas, tables | P0-L02 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P0-L05** | Code, languages, frontend/backend/full-stack, frameworks & dependencies | P0-L02 | ★☆☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P0-L06** | Runtimes: Node/npm, Python/venv; localhost & ports | P0-L05 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P0-L07** | Env vars, API keys, dev/test/prod, builds & deployment | P0-L06 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P0-L08** | IDE vs terminal vs shell vs CLI; Git vs GitHub; dictionary | P0-L01 | ★☆☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R5](https://codelabs.developers.google.com/getting-started-google-antigravity) |

</details>

<details>
<summary><b>Phase 1 Setup</b>: 7 lessons, about 8 hours</summary>

Lives in [Module 01 Getting Started](01-Getting-Started/README.md).

| Lesson | What you will learn | Needs first | Difficulty | Priority | Resources |
|---|---|---|---|---|---|
| **P1-L01** | Install & sign in (IDE), updates, x64/ARM64 | P0-L08 | ★☆☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R1](https://antigravity.google/download) [R2](https://antigravity.google/docs/getting-started/) |
| **P1-L02** | Install Git for Windows + Chrome; verify versions | P1-L01 | ★☆☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R16](https://git-scm.com/install/windows) |
| **P1-L03** | Folder structure, workspaces, opening projects | P1-L01 | ★☆☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P1-L04** | Git identity & GitHub connection check | P1-L02 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R18](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) |
| **P1-L05** | Models, quotas, plan tiers | P1-L01 | ★☆☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R7](https://antigravity.google/docs/plans/) [R14](https://antigravity.google/blog/gemini-4-neon-in-google-antigravity/) [R15](https://antigravity.google/pricing/) |
| **P1-L06** | Agent permissions, terminal auto-execution, sandbox, browser allow/denylist | P1-L05 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R4](https://codelabs.developers.google.com/getting-started-agy-ide) [R8](https://antigravity.google/docs/permissions/) |
| **P1-L07** | Settings encyclopedia (default/recommended/advanced) | P1-L06 | ★★☆☆ | <img src="assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> | [R9](https://antigravity.google/docs/settings/) |

</details>

<details>
<summary><b>Phase 2 Interface</b>: 7 lessons, about 9 hours</summary>

Lives in [Module 02 Interface Mastery](02-Interface-Mastery/README.md).

| Lesson | What you will learn | Needs first | Difficulty | Priority | Resources |
|---|---|---|---|---|---|
| **P2-L01** | Interface tour & navigation map | P1-L03 | ★☆☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R2](https://antigravity.google/docs/getting-started/) |
| **P2-L02** | Agent panel: conversations, @ context, / commands, models | P2-L01 | ★☆☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R4](https://codelabs.developers.google.com/getting-started-agy-ide) |
| **P2-L03** | Artifacts: plan, task list, walkthrough, comments | P2-L02 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R4](https://codelabs.developers.google.com/getting-started-agy-ide) |
| **P2-L04** | Reviewing diffs: Accept/Reject, Undo up to this point | P2-L03 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R4](https://codelabs.developers.google.com/getting-started-agy-ide) |
| **P2-L05** | Terminal, Problems, Output panels; “Send to Agent” | P2-L01 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P2-L06** | Source Control, Search, Command Palette, shortcuts scheme | P2-L01 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P2-L07** | Agent Manager (legacy) vs App; browser agent | P2-L03 | ★★☆☆ | <img src="assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> | [R5](https://codelabs.developers.google.com/getting-started-google-antigravity) [R13](https://antigravity.google/blog/introducing-google-antigravity-2/) |

</details>

<details>
<summary><b>Phase 3 Terminal</b>: 7 lessons, about 10 hours</summary>

Lives in [Module 02 Interface Mastery](02-Interface-Mastery/README.md).

| Lesson | What you will learn | Needs first | Difficulty | Priority | Resources |
|---|---|---|---|---|---|
| **P3-L01** | Terminal, PowerShell, CMD, Bash, Git Bash; which shell am I in? | P2-L05 | ★☆☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P3-L02** | Navigate & list (`cd`, `ls`, `pwd`) | P3-L01 | ★☆☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P3-L03** | Create, read, copy, move, rename files | P3-L02 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P3-L04** | Versions, installing packages, running scripts | P3-L03 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P3-L05** | Dev servers, stopping processes, ports | P3-L04 | ★★★☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P3-L06** | Errors, exit codes, flags & arguments | P3-L04 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P3-L07** | Env vars safely; destructive-command awareness | P3-L06 | ★★★☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |

</details>

<details>
<summary><b>Phase 4 Git & GitHub</b>: 10 lessons, about 16 hours</summary>

Lives in [Module 03 Git and GitHub](03-Git-and-GitHub/README.md).

| Lesson | What you will learn | Needs first | Difficulty | Priority | Resources |
|---|---|---|---|---|---|
| **P4-L01** | Git mental model (working dir → staging → repo → GitHub) | P3-L02 | ★☆☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R17](https://git-scm.com/book/en/v2) [R18](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) |
| **P4-L02** | Sandbox repo: init/clone, status, first commit (UI + CLI) | P4-L01 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R17](https://git-scm.com/book/en/v2) [R18](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) |
| **P4-L03** | Commit messages, .gitignore, README/Markdown | P4-L02 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R17](https://git-scm.com/book/en/v2) [R18](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) |
| **P4-L04** | Push, pull, fetch; remotes & tracking | P4-L03 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R17](https://git-scm.com/book/en/v2) [R18](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) |
| **P4-L05** | Branches: create, switch, publish, compare | P4-L04 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R17](https://git-scm.com/book/en/v2) [R18](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) |
| **P4-L06** | Pull requests on GitHub; merge; delete branch safely | P4-L05 | ★★★☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R17](https://git-scm.com/book/en/v2) [R18](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) |
| **P4-L07** | Merge conflicts | P4-L06 | ★★★☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R17](https://git-scm.com/book/en/v2) [R18](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) |
| **P4-L08** | Stash, restore, revert; recovering work | P4-L07 | ★★★☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R17](https://git-scm.com/book/en/v2) [R18](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) |
| **P4-L09** | Forks/upstream, tags & releases, Issues | P4-L06 | ★★★☆ | <img src="assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> | [R17](https://git-scm.com/book/en/v2) [R18](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) |
| **P4-L10** | Reset vs revert vs rebase; orphan branches; force-push dangers | P4-L08 | ★★★★ | <img src="assets/icons/badge-tag-optional.svg" alt="Optional (advanced)" height="20"> | [R17](https://git-scm.com/book/en/v2) [R18](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) |

</details>

<details>
<summary><b>Phase 5 Extensions</b>: 3 lessons, about 3 hours</summary>

Lives in [Module 06 MCP and Integrations](06-MCP-and-Integrations/README.md).

| Lesson | What you will learn | Needs first | Difficulty | Priority | Resources |
|---|---|---|---|---|---|
| **P5-L01** | Extensions & Open VSX; when not to install | P2-L06 | ★★☆☆ | <img src="assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> | [R21](https://discuss.ai.google.dev/t/unable-to-download-extensions/146201) |
| **P5-L02** | Beginner pack (Markdown, formatting, linting, Git visualisation) | P5-L01 | ★★☆☆ | <img src="assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> | — |
| **P5-L03** | Advanced pack (API testing, DB, security) | P8-L04 | ★★★☆ | <img src="assets/icons/badge-tag-optional.svg" alt="Optional (advanced)" height="20"> | — |

</details>

<details>
<summary><b>Phase 6 Agents</b>: 8 lessons, about 12 hours</summary>

Lives in [Module 04 Agentic AI](04-Agentic-AI/README.md).

| Lesson | What you will learn | Needs first | Difficulty | Priority | Resources |
|---|---|---|---|---|---|
| **P6-L01** | Agents vs chatbots; agent loop | P2-L03 | ★☆☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R11](https://antigravity.google/docs/learn/prompting/) |
| **P6-L02** | Rules: `AGENTS.md`, `.agents/rules/`, global rules | P6-L01 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R4](https://codelabs.developers.google.com/getting-started-agy-ide) [R10](https://antigravity.google/docs/rules/) |
| **P6-L03** | Skills (and legacy workflows) | P6-L02 | ★★★☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R4](https://codelabs.developers.google.com/getting-started-agy-ide) [R12](https://antigravity.google/docs/plugins/) |
| **P6-L04** | Context windows, tokens, quotas; task decomposition | P6-L01 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R4](https://codelabs.developers.google.com/getting-started-agy-ide) [R11](https://antigravity.google/docs/learn/prompting/) |
| **P6-L05** | Continuity: requirement docs, decision log, progress tracker files | P6-L02 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R4](https://codelabs.developers.google.com/getting-started-agy-ide) [R10](https://antigravity.google/docs/rules/) |
| **P6-L06** | MCP & GitHub MCP; tool permissions — [deep dive in Module 06](06-MCP-and-Integrations/README.md) | P6-L03 | ★★★☆ | <img src="assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> | [R4](https://codelabs.developers.google.com/getting-started-agy-ide) |
| **P6-L07** | Parallel agents without overwriting (branches/worktrees; App) — [deep dive in Module 08](08-Advanced-Workflows/README.md) | P4-L05 | ★★★☆ | <img src="assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> | — |
| **P6-L08** | Custom agents, hooks, plugins, /swarm (App/CLI) — [deep dive in Module 08](08-Advanced-Workflows/README.md) | P6-L07 | ★★★★ | <img src="assets/icons/badge-tag-optional.svg" alt="Optional (advanced)" height="20"> | [R12](https://antigravity.google/docs/plugins/) [R20](https://atamel.dev/posts/2026/08-20_where_agy_agents/) |

</details>

<details>
<summary><b>Phase 7 Prompting</b>: 5 lessons, about 8 hours</summary>

Lives in [Module 05 Prompt Engineering](05-Prompt-Engineering/README.md).

| Lesson | What you will learn | Needs first | Difficulty | Priority | Resources |
|---|---|---|---|---|---|
| **P7-L01** | BA artefacts → agent instructions | P6-L02 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R11](https://antigravity.google/docs/learn/prompting/) |
| **P7-L02** | Acceptance criteria → tests; regression guarding | P7-L01 | ★★★☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R11](https://antigravity.google/docs/learn/prompting/) |
| **P7-L03** | Prompts: understand repo, build, enhance, refactor | P7-L01 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R11](https://antigravity.google/docs/learn/prompting/) |
| **P7-L04** | Prompts: debug, review, security, performance | P7-L03 | ★★★☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R11](https://antigravity.google/docs/learn/prompting/) |
| **P7-L05** | Personal prompt library | P7-L04 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R11](https://antigravity.google/docs/learn/prompting/) |

</details>

<details>
<summary><b>Phase 8 App Dev</b>: 8 lessons, about 16 hours</summary>

Lives in [Module 07 Application Development](07-Application-Development/README.md).

| Lesson | What you will learn | Needs first | Difficulty | Priority | Resources |
|---|---|---|---|---|---|
| **P8-L01** | HTML, CSS, JavaScript | P7-L03 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R6](https://codelabs.developers.google.cn/building-with-google-antigravity) [R19](https://nodejs.org/en/blog) |
| **P8-L02** | TypeScript & React (Vite) | P8-L01 | ★★★☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R6](https://codelabs.developers.google.cn/building-with-google-antigravity) |
| **P8-L03** | UI components, responsive & accessible design | P8-L02 | ★★★☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R6](https://codelabs.developers.google.cn/building-with-google-antigravity) |
| **P8-L04** | Backend & APIs | P8-L02 | ★★★☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R6](https://codelabs.developers.google.cn/building-with-google-antigravity) |
| **P8-L05** | Databases | P8-L04 | ★★★☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R6](https://codelabs.developers.google.cn/building-with-google-antigravity) |
| **P8-L06** | Authentication & roles | P8-L05 | ★★★★ | <img src="assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> | [R6](https://codelabs.developers.google.cn/building-with-google-antigravity) |
| **P8-L07** | Testing, logging, error handling | P8-L04 | ★★★☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R6](https://codelabs.developers.google.cn/building-with-google-antigravity) |
| **P8-L08** | Reading AI-generated code | P8-L02 | ★★★☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R6](https://codelabs.developers.google.cn/building-with-google-antigravity) |

</details>

<details>
<summary><b>Phase 9 Debugging</b>: 4 lessons, about 8 hours</summary>

Lives in [Module 07 Application Development](07-Application-Development/README.md).

| Lesson | What you will learn | Needs first | Difficulty | Priority | Resources |
|---|---|---|---|---|---|
| **P9-L01** | Reading errors; the decision tree | P8-L07 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P9-L02** | npm/build/runtime/browser-console errors | P9-L01 | ★★★☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P9-L03** | Git, port, env-var, path errors | P9-L01 | ★★★☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P9-L04** | Agent failures, quota limits; error-context prompts | P9-L01 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |

</details>

<details>
<summary><b>Phase 10 Deploy & Security</b>: 6 lessons, about 12 hours</summary>

Lives in [Module 07 Application Development](07-Application-Development/README.md).

| Lesson | What you will learn | Needs first | Difficulty | Priority | Resources |
|---|---|---|---|---|---|
| **P10-L01** | Dev vs prod builds; hosting options compared | P9-L02 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P10-L02** | GitHub Pages deployment | P10-L01 | ★★☆☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P10-L03** | Vercel / Netlify / Firebase | P10-L02 | ★★★☆ | <img src="assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> | — |
| **P10-L04** | GitHub Actions CI | P10-L02 | ★★★☆ | <img src="assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> | — |
| **P10-L05** | Secrets, API keys, privacy; protecting client data | P10-L01 | ★★★☆ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P10-L06** | Domains/DNS/HTTPS, monitoring, rollback, costs | P10-L03 | ★★★☆ | <img src="assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> | — |

</details>

<details>
<summary><b>Phases 11 and 12</b>: projects and product engineering, listed as the research groups them</summary>

| Lesson | What you will learn | Needs first | Difficulty | Priority | Where |
|---|---|---|---|---|---|
| **P11-PR1…PR7** | Projects 1–7 (portfolio → open-source enhancement → own product) | per phase | ★★→★★★★ | <img src="assets/icons/badge-tag-essential.svg" alt="Essential" height="18"> <img src="assets/icons/badge-tag-recommended.svg" alt="Recommended" height="18"> <img src="assets/icons/badge-tag-optional.svg" alt="Optional (advanced)" height="18"> | [Project workbook](Projects/README.md) |
| **P12-L01…L03** | Lifecycle, playbook, continuous improvement | P11-PR5 | ★★★★ | <img src="assets/icons/badge-tag-recommended.svg" alt="Recommended" height="18"> | [Module 08](08-Advanced-Workflows/README.md) |

</details>

## Resource library

<p align="center">
  <a href="https://antigravity.google/download"><img src="assets/icons/res-r1.svg" width="186" alt="R1: Download page. The only safe installer source Opens the source."></a>
  <a href="https://antigravity.google/docs/getting-started/"><img src="assets/icons/res-r2.svg" width="186" alt="R2: Get started. Requirements, updates and IDE navigation Opens the source."></a>
  <a href="https://antigravity.google/docs/changelog/"><img src="assets/icons/res-r3.svg" width="186" alt="R3: Changelog. Check it before trusting any tutorial Opens the source."></a>
  <a href="https://codelabs.developers.google.com/getting-started-agy-ide"><img src="assets/icons/res-r4.svg" width="186" alt="R4: IDE codelab. Hands-on IDE walkthrough with screenshots Opens the source."></a>
  <br>
  <a href="https://antigravity.google/docs/plans/"><img src="assets/icons/res-r7.svg" width="186" alt="R7: Plans. What is free and what is paid Opens the source."></a>
  <a href="https://antigravity.google/docs/permissions/"><img src="assets/icons/res-r8.svg" width="186" alt="R8: Permissions. App presets and IDE auto-execution options Opens the source."></a>
  <a href="https://antigravity.google/docs/learn/prompting/"><img src="assets/icons/res-r11.svg" width="186" alt="R11: Learn: Prompting. Official teaching pages, ideal for BAs Opens the source."></a>
  <a href="https://git-scm.com/install/windows"><img src="assets/icons/res-r16.svg" width="186" alt="R16: Git for Windows. Official installer, build 2.56.1(2) Opens the source."></a>
</p>

| ID | Resource | Publisher | Source | Lessons |
|---|---|---|---|---|
| **R1** | [Download](https://antigravity.google/download) | Google | <img src="assets/icons/badge-src-official.svg" alt="Official source" height="18"> | P1-L01 |
| **R2** | [Get started](https://antigravity.google/docs/getting-started/) | Google | <img src="assets/icons/badge-src-official.svg" alt="Official source" height="18"> | P1-L01, P2-L01 |
| **R3** | [Changelog](https://antigravity.google/docs/changelog/) | Google | <img src="assets/icons/badge-src-official.svg" alt="Official source" height="18"> | all |
| **R4** | [Getting Started with Antigravity IDE](https://codelabs.developers.google.com/getting-started-agy-ide) | Google Codelabs | <img src="assets/icons/badge-src-official.svg" alt="Official source" height="18"> | P1-L06, P2-L02–L04, P6-L02–L06 |
| **R5** | [Getting Started with Google Antigravity](https://codelabs.developers.google.com/getting-started-google-antigravity) | Google Codelabs | <img src="assets/icons/badge-src-official.svg" alt="Official source" height="18"> | P0-L08, P2-L07 |
| **R6** | [Building with Google Antigravity](https://codelabs.developers.google.cn/building-with-google-antigravity) | Google Codelabs | <img src="assets/icons/badge-src-official.svg" alt="Official source" height="18"> | P8, P11 |
| **R7** | [Plans](https://antigravity.google/docs/plans/) | Google | <img src="assets/icons/badge-src-official.svg" alt="Official source" height="18"> | P1-L05 |
| **R8** | [Permissions](https://antigravity.google/docs/permissions/) | Google | <img src="assets/icons/badge-src-official.svg" alt="Official source" height="18"> | P1-L06 |
| **R9** | [Settings](https://antigravity.google/docs/settings/) | Google | <img src="assets/icons/badge-src-official.svg" alt="Official source" height="18"> | P1-L07 |
| **R10** | [Rules](https://antigravity.google/docs/rules/) | Google | <img src="assets/icons/badge-src-official.svg" alt="Official source" height="18"> | P6-L02, P6-L05 |
| **R11** | [Learn: Prompting](https://antigravity.google/docs/learn/prompting/) | Google | <img src="assets/icons/badge-src-official.svg" alt="Official source" height="18"> | P6-L01, P6-L04, P7 |
| **R12** | [Plugins](https://antigravity.google/docs/plugins/) | Google | <img src="assets/icons/badge-src-official.svg" alt="Official source" height="18"> | P6-L03, P6-L08 |
| **R13** | [Introducing Google Antigravity 2.0](https://antigravity.google/blog/introducing-google-antigravity-2/) | Google | <img src="assets/icons/badge-src-official.svg" alt="Official source" height="18"> | P2-L07 |
| **R14** | [Gemini 4 Neon in Google Antigravity](https://antigravity.google/blog/gemini-4-neon-in-google-antigravity/) | Google | <img src="assets/icons/badge-src-official.svg" alt="Official source" height="18"> | P1-L05 |
| **R15** | [Pricing](https://antigravity.google/pricing/) | Google | <img src="assets/icons/badge-src-official.svg" alt="Official source" height="18"> | P1-L05 |
| **R16** | [Git for Windows](https://git-scm.com/install/windows) | Git project | <img src="assets/icons/badge-src-official.svg" alt="Official source" height="18"> | P1-L02 |
| **R17** | [Pro Git book (not re-checked this session)](https://git-scm.com/book/en/v2) | Git project | <img src="assets/icons/badge-src-official.svg" alt="Official source" height="18"> | P4 |
| **R18** | [GitHub Docs: Set up Git (not re-checked this session)](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) | GitHub | <img src="assets/icons/badge-src-official.svg" alt="Official source" height="18"> | P1-L04, P4 |
| **R19** | [Node.js blog/releases](https://nodejs.org/en/blog) | OpenJS | <img src="assets/icons/badge-src-official.svg" alt="Official source" height="18"> | P8-L01 |
| **R20** | [“Where does Antigravity look for Agents?”](https://atamel.dev/posts/2026/08-20_where_agy_agents/) | Mete Atamel (Google DevRel, personal blog) | <img src="assets/icons/badge-src-community.svg" alt="Community source" height="18"> | P6-L08 |
| **R21** | [Forum: “Unable to download extensions”](https://discuss.ai.google.dev/t/unable-to-download-extensions/146201) | Google AI Developers Forum (community) | <img src="assets/icons/badge-src-community.svg" alt="Community source" height="18"> | P5-L01 |

Dates, difficulty, prerequisites and the reason to use each resource are in [References](References/README.md#resource-library).

### Videos

| ID | Video | Shows | Status |
|---|---|---|---|
| **Y1** | [“Learn the basics of Google Antigravity” (official @googleantigravity)](https://www.youtube.com/watch?v=nTOVIGsqCuY) | 2025 launch UI (Editor + Agent Manager in one app) | <img src="assets/icons/badge-src-outdated.svg" alt="Outdated" height="18"> Outdated: its description points to a newer 2.0 guide. Use it for concepts only |
| **Y2** | [“Google Antigravity Tutorial for Beginners” (third-party)](https://www.youtube.com/watch?v=1Q5sWISByuw) | IDE: build app, add features | <img src="assets/icons/badge-src-not-verified.svg" alt="Not verified" height="18"> Unverified date; check model names/menus against R4 |
| **Y3** | [“Google Antigravity IDE Tutorial for Beginners” (third-party; creator says “5-minute”)](https://www.youtube.com/watch?v=LroJ8KEiTo4) | IDE Editor + Agent Manager | <img src="assets/icons/badge-src-not-verified.svg" alt="Not verified" height="18"> Agent Manager section will age out when Google removes it from the IDE |
| **Y4** | [“How to Download & Install Google Antigravity IDE in 2026” (third-party)](https://www.youtube.com/watch?v=XIJO_grI5Ms) | IDE install | <img src="assets/icons/badge-src-not-verified.svg" alt="Not verified" height="18"> Use with R2. Installer screens may differ |
| **Y5** | [“How to Use Google Antigravity for Beginners (2026)” (third-party)](https://www.youtube.com/watch?v=Ha_5JD1cMJw) | Likely the App (“create your first project”) | <img src="assets/icons/badge-src-not-verified.svg" alt="Not verified" height="18"> Not for the IDE track |

> [!WARNING]
> YouTube durations, chapters and upload dates could not be verified during the research, because YouTube blocked the automated checks. Check each video’s page before relying on it.

## Toolkit

| Tool | Use it for |
|---|---|
| [Prompt library](Prompt-Library/README.md) | Prompts from the research, plus labelled starter templates |
| [Cheat sheets](Cheat-Sheets/README.md) | Shortcuts, PowerShell and Git commands on one page |
| [Troubleshooting](Troubleshooting/README.md) | The decision tree and every known issue from the research |
| [Project workbook](Projects/README.md) | The seven projects, their hours and when they start |
| [References](References/README.md) | Versions, verification status and every source |
| [GitHub upload guide](GITHUB-UPLOAD-GUIDE.md) | Publishing and maintaining this guide on GitHub |
| [Validation report](VALIDATION-REPORT.md) | What was checked before packaging, and what could not be |

### Templates

The [progress tracker](START-HERE.md#progress-tracker) and the [session handover summary](START-HERE.md#session-handover-summary) are on the Start here page, ready to copy.

## Known limitations

- Antigravity ships near-daily (four App releases between Dec 3 and Dec 8). Re-check the changelog whenever a screen doesn’t match, and update the “validated against” line in your tracker.
- IDE-specific documentation is thinner than App documentation. Where docs and the codelab disagree (slash commands, workflows vs skills), this curriculum labels the conflict and asks you to verify in your own IDE.
- Google has announced it will remove the Agent Manager from the IDE “in an upcoming release”. Lessons depending on it are tagged R, not E.
- The CLI version conflict (download page v1.5.16 vs changelog/mirrors v1.5.26) is unresolved on official pages.
- No YouTube durations, chapters or dates could be verified in this session. They will be verified when each lesson is taught.
- Open VSX as the IDE’s default extension registry is corroborated only by third-party sources (a Medium guide by @agurindapalli, the AntigravityLab migration guide, a Google AI Developers Forum thread), not by official documentation.

Packaging checks and their limits are in the [validation report](VALIDATION-REPORT.md).

<p align="center">
  <a href="START-HERE.md"><img src="assets/icons/nav-previous.svg" height="40" alt="Previous: Start here"></a>
  <a href="Guide.md"><img src="assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="01-Getting-Started/README.md"><img src="assets/icons/nav-next.svg" height="40" alt="Next: Module 01: Getting Started"></a>
  <br>
  <sub>Previous: <a href="START-HERE.md">Start here</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="01-Getting-Started/README.md">Module 01: Getting Started</a></sub>
</p>
