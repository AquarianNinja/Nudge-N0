<p align="center">
  <img src="../assets/banners/module-01.svg" width="100%" alt="Module 01: Getting Started. Phase 0 Foundations, Phase 1 Setup.">
</p>

<p align="center">
  <a href="../Guide.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Learning Command Center"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="Platforms-IDE-App-CLI.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Which Antigravity should I use?"></a>
  <br>
  <sub>Previous: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="Platforms-IDE-App-CLI.md">Which Antigravity should I use?</a></sub>
</p>

# Module 01: Getting Started

Learn the technical basics in plain language, pick the right Antigravity product, install everything safely on Windows, and finish your first full lesson.

<p><img src="../assets/icons/badge-level-beginner.svg" alt="Beginner level" height="20"> <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> <kbd>15 lessons</kbd> <kbd>≈18 hours</kbd> <kbd>Phase 0 Foundations, Phase 1 Setup</kbd></p>

## In this module

| Step | Page | What you get |
|---|---|---|
| 1 | [Which Antigravity should I use?](Platforms-IDE-App-CLI.md) | The IDE, App and CLI compared; versions; features the IDE does not have |
| 2 | [Windows setup](Windows-Setup.md) | Requirements, installation, plan tiers and advice for work laptops |
| 3 | [Lesson P0-L01](Lesson-P0-L01.md) | Files, folders, paths and your first workspace: the full 20-part lesson |

> [!TIP]
> The research’s starting advice: install the IDE and Git for Windows first, then begin Lesson P0-L01. Node.js comes later, from Phase 8. The Phase 1 lessons then explain every setup choice in depth.

## What you will learn

**Phase 0, Foundations** <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20">: Files/paths, apps & client-server, APIs/JSON, databases, frameworks/dependencies, runtimes (Node, Python), localhost/ports, env vars & API keys, dev/test/prod, builds, IDE/terminal/shell, Git vs GitHub; terminology dictionary.

**Phase 1, Setup** <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20">, with the settings encyclopedia <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20">: Install, sign-in, updates, folder structure, workspaces, Git config, model choice and quotas, permissions/sandbox, browser allowlist, privacy.

## Setup choices named in the research

| Setting or choice | Where | What the research says | Source |
|---|---|---|---|
| How the agent works | Onboarding question “how do you want to use the agent” | Choose **Review-driven development**. The same screen sets the terminal execution, review and JavaScript execution policies | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="20"> codelab |
| Terminal Command Auto Execution | IDE settings | One of the IDE’s older permission controls (the App uses presets instead); taught in P1-L06 | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="20"> docs |
| Enable Terminal Sandboxing | IDE settings (toggle) | OS-level sandboxing; on Windows it uses process security environments on Windows 11 24H2+ | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="20"> docs |
| Send with Ctrl+Enter | Optional setting (v2.10.0) | Enter then adds a new line | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="20"> changelog |
| Shortcut scheme | Settings → Shortcuts (v2.9.0) | VS Code Default or AGY Style | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="20"> changelog |
| Trusting a folder | Prompt when opening a folder, if shown | Trust only folders you created yourself | Lesson P0-L01 |
| Antigravity Settings | Bottom right of the window | Entry point to Antigravity’s own settings | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="20"> docs |
| Updates | Background download | **Restart to Update**; a system-wide Windows install shows **Install Update** | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="20"> docs |

## Lesson plan

### Phase 0 Foundations

8 lessons, about 10 hours.

| Lesson | What you will learn | Needs first | Difficulty | Priority | Resources |
|---|---|---|---|---|---|
| **P0-L01** | Files, folders & paths + your first workspace — [full lesson](Lesson-P0-L01.md) | none | ★☆☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P0-L02** | How apps & websites work (client-server) | P0-L01 | ★☆☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P0-L03** | APIs, REST & JSON | P0-L02 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P0-L04** | Databases, schemas, tables | P0-L02 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P0-L05** | Code, languages, frontend/backend/full-stack, frameworks & dependencies | P0-L02 | ★☆☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P0-L06** | Runtimes: Node/npm, Python/venv; localhost & ports | P0-L05 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P0-L07** | Env vars, API keys, dev/test/prod, builds & deployment | P0-L06 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P0-L08** | IDE vs terminal vs shell vs CLI; Git vs GitHub; dictionary | P0-L01 | ★☆☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R5](https://codelabs.developers.google.com/getting-started-google-antigravity) |

### Phase 1 Setup

7 lessons, about 8 hours.

| Lesson | What you will learn | Needs first | Difficulty | Priority | Resources |
|---|---|---|---|---|---|
| **P1-L01** | Install & sign in (IDE), updates, x64/ARM64 | P0-L08 | ★☆☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R1](https://antigravity.google/download) [R2](https://antigravity.google/docs/getting-started/) |
| **P1-L02** | Install Git for Windows + Chrome; verify versions | P1-L01 | ★☆☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R16](https://git-scm.com/install/windows) |
| **P1-L03** | Folder structure, workspaces, opening projects | P1-L01 | ★☆☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P1-L04** | Git identity & GitHub connection check | P1-L02 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R18](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) |
| **P1-L05** | Models, quotas, plan tiers | P1-L01 | ★☆☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R7](https://antigravity.google/docs/plans/) [R14](https://antigravity.google/blog/gemini-4-neon-in-google-antigravity/) [R15](https://antigravity.google/pricing/) |
| **P1-L06** | Agent permissions, terminal auto-execution, sandbox, browser allow/denylist | P1-L05 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R4](https://codelabs.developers.google.com/getting-started-agy-ide) [R8](https://antigravity.google/docs/permissions/) |
| **P1-L07** | Settings encyclopedia (default/recommended/advanced) | P1-L06 | ★★☆☆ | <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> | [R9](https://antigravity.google/docs/settings/) |

<sub>Difficulty is the research’s one-to-four star scale (★☆☆☆ easiest). Priority: <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="18"> must learn, <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="18"> worth learning, <img src="../assets/icons/badge-tag-optional.svg" alt="Optional (advanced)" height="18"> advanced and optional. “Needs first” lists the prerequisite lesson. Resource IDs (R1–R21) open the source directly; R3, the changelog, applies to every lesson.</sub>

## Resources for this module

- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R1 · Download](https://antigravity.google/download) — Google. The only safe installer source.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R2 · Get started](https://antigravity.google/docs/getting-started/) — Google. Official IDE requirements, update flow, Ctrl+L screenshot.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R4 · Getting Started with Antigravity IDE](https://codelabs.developers.google.com/getting-started-agy-ide) — Google Codelabs. Best official hands-on IDE walkthrough with screenshots. Workflows section is legacy (now skills).
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R5 · Getting Started with Google Antigravity](https://codelabs.developers.google.com/getting-started-google-antigravity) — Google Codelabs. Explains App vs IDE vs CLI. The `?hl=en` older variant is 2025 “preview” content — outdated.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R7 · Plans](https://antigravity.google/docs/plans/) — Google. What is free vs paid.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R8 · Permissions](https://antigravity.google/docs/permissions/) · [Terminal sandbox](https://antigravity.google/docs/sandbox/) — Google. Explains presets (App) and IDE auto-execution options.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R9 · Settings](https://antigravity.google/docs/settings/) — Google. Basis for the settings encyclopedia.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R14 · Gemini 4 Neon in Google Antigravity](https://antigravity.google/blog/gemini-4-neon-in-google-antigravity/) — Google. Model selection context.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R15 · Pricing](https://antigravity.google/pricing/) — Google. Confirm prices before buying.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R16 · Git for Windows](https://git-scm.com/install/windows) — Git project. Official installer.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R18 · GitHub Docs: Set up Git](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) — GitHub. Official GitHub guidance.

## Before you move on

- [ ] I can explain why this guide uses the IDE, and what the App and the CLI are for.
- [ ] The IDE is installed and I signed in with a personal Google Account.
- [ ] I chose Review-driven development during onboarding.
- [ ] Git for Windows and Chrome are installed.
- [ ] I completed Lesson P0-L01 and recorded it in my progress tracker.

<p align="center">
  <a href="../Guide.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Learning Command Center"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="Platforms-IDE-App-CLI.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Which Antigravity should I use?"></a>
  <br>
  <sub>Previous: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="Platforms-IDE-App-CLI.md">Which Antigravity should I use?</a></sub>
</p>
