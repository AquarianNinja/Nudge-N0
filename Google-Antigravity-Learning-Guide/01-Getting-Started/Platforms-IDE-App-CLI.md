<p align="center">
  <img src="../assets/banners/module-01.svg" width="100%" alt="Module 01: Getting Started.">
</p>

<p align="center">
  <a href="README.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Module 01: Getting Started"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="Windows-Setup.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Windows setup"></a>
  <br>
  <sub>Previous: <a href="README.md">Module 01: Getting Started</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="Windows-Setup.md">Windows setup</a></sub>
</p>

# Which Antigravity should I use?

Google uses the name Antigravity for several separate products. This page tells them apart, so you always know which instructions apply to you.

<p align="center">
  <img src="../assets/diagrams/surfaces-ide-app-cli.svg" width="100%" alt="One name, three products: the IDE is the primary track for weeks 1 to 8, the App is added in Phase 6, the CLI is advanced and optional.">
</p>

> [!TIP]
> Weeks 1–8 use the IDE only. Add the App in Phase 6 for parallel agents. The CLI is advanced/optional.

## The Antigravity family

| Product | What it is | Status |
|---|---|---|
| **Antigravity IDE** | The original VS Code-derived editor, launched Nov 18, 2025. It was relaunched as a separate product at the 2.0 launch, with version numbering restarted at 2.0.1 | Officially supported; actively updated (2.6.0 Oct 26 → 2.10.0 Dec 4) |
| **Antigravity App (2.0)** | A standalone, agent-first desktop “command center” with “no IDE”, launched at Google I/O on May 19, 2026 | Officially supported; near-daily releases |
| **Antigravity CLI (`agy`)** | A terminal agent written in Go that replaced Gemini CLI for consumer plans | Officially supported |
| **IDE extensions** | Antigravity agent inside VS Code, Visual Studio, JetBrains, Android Studio, Zed, Xcode, Eclipse, and other editors via ACP | Officially supported (some Enterprise support in Preview) |
| **Antigravity SDK** | The download page calls it “the official Python SDK” (some third-party articles claim TS/Go too — unverified) | Officially supported |
| **Managed Agents (Gemini API)** | Hosted agent execution, announced at I/O 2026 | Officially announced; out of scope for beginners |

## The IDE, the App and the CLI compared

|  | <img src="../assets/icons/badge-surface-ide.svg" alt="IDE" height="20"> IDE, your main tool | <img src="../assets/icons/badge-surface-app.svg" alt="App" height="20"> App | <img src="../assets/icons/badge-surface-cli.svg" alt="CLI" height="20"> CLI |
|---|---|---|---|
| **Mental model** | Code editor + agent side panel | Agent command center; “there is no IDE” | Agent in a terminal window |
| **You see code?** | Yes — full editor, diffs, Explorer, terminal, Problems panel | Partially (Review pane, embedded terminal) | Text diffs only |
| **Install (Windows)** | Standalone installer from antigravity.google/download | `.exe` (x64/ARM64) | PowerShell `irm https://antigravity.google/cli/install.ps1 \| iex` |
| **Windows minimum** | Windows 10 (64-bit)+ | Windows 10 (64-bit) or Windows 11 | Windows (PowerShell or CMD installer) |
| **Extensions** | Yes (Open VSX, per community sources) | Plugins/Marketplace | Plugins |
| **Permission controls** | Terminal Command Auto Execution; Enable Terminal Sandboxing | Request Review (default) / Auto / Turbo | Shift+Tab cycles default/accept-edits/auto/plan |
| **Custom agents, /swarm, /teamwork** | Not confirmed | Yes | Yes |
| **Forking, personal Gemini API key, status sidebar** | Not documented | Yes (v2.39.0) | API key via `GEMINI_API_KEY`; fork over ACP |
| **Best beginner use** | Learning, reading and supervising code; Git; debugging | Non-coding tasks, parallel/background agents, scheduled automations (Phase 6+) | Scripting and headless runs (Phase 6+, advanced) |

## Which one should I open?

```mermaid
flowchart TD
  Q["What do you want to do?"] --> A["Learn, read and supervise code, use Git, debug"]
  Q --> B["Run parallel or background agents, or scheduled automations"]
  Q --> C["Script agents or run them headless"]
  A --> IDE["Antigravity IDE: weeks 1 to 8"]
  B --> APP["Antigravity App: from Phase 6"]
  C --> CLI["Antigravity CLI: advanced and optional"]
```

## Do not confuse Antigravity with

- **VS Code**: Microsoft’s editor that the IDE is derived from.
- **Gemini CLI**: the predecessor that `agy` replaced for consumers.
- **Cursor**: a competing product.
- **Claude Code**: a competing product.

## External tools you will need

- **Git for Windows**: version control.
- **Google Chrome**: the codelab requires it for the browser agent.
- **A GitHub account**: hosting your repositories.
- **Node.js (later)**: JavaScript tooling from Phase 8.

## Versions this guide is checked against

Research date: December 8, 2026.

| Component | Version | Released | Evidence |
|---|---|---|---|
| Antigravity IDE (standalone) — primary track | v2.10.0 | Dec 4, 2026 | Official changelog and download page |
| Antigravity App (“Antigravity 2.0”) | v2.39.0 | Dec 8, 2026 | Official changelog (“Latest”) and download page |
| Antigravity CLI (`agy`) | v1.5.26 (most likely current) — the download page still shows v1.5.16 (Nov 24, 2026) | Dec 8, 2026 | v1.5.26 is listed in CHANGELOG.md of github.com/google-antigravity/antigravity-cli (for example, it adds HTTP MCP server support (`mcpCapabilities.http`) to `agy acp` in its default single-process mode). The danielbodart/antigravity-cli Nix flake released “Antigravity CLI 1.5.26 (build 5842117080252416)” on Dec 8, and Havoptic reports v1.5.26 released Dec 8, 2026. The official docs index lags — conflict noted |
| IDE extensions | VS Code v1.14.0; Visual Studio v1.0.261130.0 (Dec 1, 2026); JetBrains v1.5.0; Zed v1.5.0; Xcode v1.5.0; Eclipse v1.2.0 | — | Official download page |
| Antigravity SDK (Python) | v0.1.24 (latest in changelog index) | — | Official changelog |
| Git for Windows | 2.56.1(2) | Nov 30, 2026 | git-scm.com |
| Node.js | 26.14.0 LTS (“Lithium”); security releases announced for on/after Dec 9, 2026 | Nov 30, 2026 | nodejs.org |

## Features the IDE does not have (yet)

| Feature | Where it exists | IDE status |
|---|---|---|
| Custom agents | App and CLI | Not confirmed for the IDE; Google said IDE support was “coming shortly” |
| /swarm, /teamwork, /boost | App and CLI | Not confirmed in the IDE |
| /goal, /schedule | Docs list them under “App and CLI” | Shown in the IDE slash menu by the official IDE codelab: a conflict, so check your own IDE |
| Permission presets (Request Review, Auto, Turbo) | App | The IDE uses Terminal Command Auto Execution, Enable Terminal Sandboxing and the Review-driven development choice |
| Forking, personal Gemini API keys, status-grouped sidebar | App v2.39.0 | Not documented for the IDE |
| Context quota indicator | App v2.38.0; the CLI has `/context` and `/usage` | Not documented for the IDE |
| MCP Apps and the plugin Marketplace | App | Rules, skills, MCP and local plugins are documented for the IDE |
| Orchestrator (Neon plans, Hydrogen executes) | App, CLI and IDE extensions; paid plans | Unconfirmed in the standalone IDE: check the model picker |

## Why older tutorials look different

- Wikipedia’s “Google Antigravity” infobox lists “2.31.0 (Antigravity 2.0) / November 9, 2026” and “2.6.0 (Antigravity IDE) / October 26, 2026”, and its body says the IDE’s most recent release was in August 2026. This is out of date against the official changelog (App v2.39.0, IDE v2.10.0).
- The original 2025 codelab “Getting Started with Google Antigravity” and the official launch video describe a single app with Editor + Agent Manager in “preview”. Since May 19, 2026 the App and the IDE are separate downloads.
- The official IDE codelab still teaches Workflows (`.agents/workflows/`). The docs now describe workflows as deprecated in favour of Skills (skills take precedence when both exist).
- Tutorials that show four App permission presets (Request Review, Default, Auto, Turbo) are outdated as of App v2.39.0, which merged Default into Request Review.
- Model names in older videos (Gemini 3 Pro, 3.5 Flash, Claude Sonnet 4.5) no longer match current pickers (Gemini 4 Hydrogen/Neon/Carbon/Argon; Claude Opus/Sonnet 5.5 on paid plans).
- “Secure Mode” (Dec 2025) was renamed “strict mode” (Feb 2026).

<p align="center">
  <a href="README.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Module 01: Getting Started"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="Windows-Setup.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Windows setup"></a>
  <br>
  <sub>Previous: <a href="README.md">Module 01: Getting Started</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="Windows-Setup.md">Windows setup</a></sub>
</p>
