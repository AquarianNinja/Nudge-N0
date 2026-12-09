<p align="center">
  <img src="../assets/banners/module-08.svg" width="100%" alt="Module 08: Advanced Workflows. App, CLI and Phase 12.">
</p>

<p align="center">
  <a href="../07-Application-Development/README.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Module 07: Application Development"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="../Projects/README.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Project workbook"></a>
  <br>
  <sub>Previous: <a href="../07-Application-Development/README.md">Module 07: Application Development</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="../Projects/README.md">Project workbook</a></sub>
</p>

# Module 08: Advanced Workflows

When you outgrow one agent in one editor: the App, the CLI, multi-agent teams, automation building blocks — and the product lifecycle that ties them together.

<p><img src="../assets/icons/badge-level-advanced.svg" alt="Advanced level" height="20"> <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> <kbd>3 lessons + 2 cross-listed</kbd> <kbd>≈6 hours</kbd> <kbd>Phase 12, P6-L07, P6-L08</kbd></p>

## When to go beyond the IDE

> [!TIP]
> Weeks 1–8 use the IDE only. Add the App in Phase 6 for parallel agents. The CLI is advanced/optional.

| Lesson | What you will learn | Needs first | Difficulty | Priority | Resources |
|---|---|---|---|---|---|
| **P6-L07** | Parallel agents without overwriting (branches/worktrees; App) — [deep dive in Module 08](README.md) | P4-L05 | ★★★☆ | <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> | — |
| **P6-L08** | Custom agents, hooks, plugins, /swarm (App/CLI) — [deep dive in Module 08](README.md) | P6-L07 | ★★★★ | <img src="../assets/icons/badge-tag-optional.svg" alt="Optional (advanced)" height="20"> | [R12](https://antigravity.google/docs/plugins/) [R20](https://atamel.dev/posts/2026/08-20_where_agy_agents/) |

## The Antigravity App

- A standalone, agent-first desktop “command center” with no IDE, launched at Google I/O on May 19, 2026, with near-daily releases ([R13 · Introducing Google Antigravity 2.0](https://antigravity.google/blog/introducing-google-antigravity-2/)).
- The latest release in the research, **v2.39.0 (December 8, 2026)**, brought:

- Conversation forking
- Personal Gemini API keys
- A redesigned sidebar that groups conversations by status
- Settings Search
- A consolidated Request Review permission preset (Default merged into it)
- A fix for Windows sign-in ignoring operating-system proxy settings

- Permission presets: Request Review (default), Auto and Turbo. Auto works on Windows from v2.26.0 for personal accounts, with the sandbox required.
- An opt-in context quota indicator arrived in v2.38.0.

## The Antigravity CLI

- A terminal agent written in Go that replaced Gemini CLI for consumer plans.
- Install on Windows from PowerShell:

```powershell
irm https://antigravity.google/cli/install.ps1 | iex
```

> [!WARNING]
> This command downloads and runs a script in one step. Run it only on a personal device, and only from `antigravity.google`. Work laptops may block it.

- **Shift+Tab** cycles the permission modes: default, accept-edits, auto and plan.
- `/context` and `/usage` show context and usage.
- Use your own key through `GEMINI_API_KEY`, and fork conversations over ACP.
- Version: v1.5.26 is most likely current; the download page still shows v1.5.16.

## Multi-agent features in the App and the CLI

### Custom agents

- Markdown files with YAML settings: tools, skills, model and permissions (`permissionMode`, `commandExecutionPolicy`). An agent can run as the main agent or as a subagent.
- Project agents in `.agents/agents/` reach every teammate who checks out the repository; personal ones live in `~/.gemini/config/agents/`.
- Not confirmed for the IDE.

### /swarm

- A coordinator works with named workers, a verifier and a monitor on a shared board.
- Member states are Active, Waiting and Killed; the pane has Board, Members and Graph tabs.
- The docs warn that /swarm uses quota much faster than a single conversation, and quota-paused members do not restart automatically.
- The monitor posts only if every member goes quiet.

```mermaid
sequenceDiagram
  participant U as You
  participant C as Coordinator
  participant W as Workers
  participant V as Verifier
  participant M as Monitor
  U->>C: /swarm task
  C->>W: Public briefs on the board
  W->>V: Diff summaries
  V->>W: Problems found
  W->>V: Fixes
  M-->>C: Posts only if everyone goes quiet
  V->>C: Sign-off
  C->>U: Result
```

### /teamwork

- A Phase 1 scoping interview produces a prompt artifact that you approve.
- A Sentinel oversees a Project Orchestrator that sets milestones.
- Explorers are read-only; Workers own files exclusively; Critic, Challenger and Auditor act as gates; a Success Auditor signs off before results are presented to you.
- /teamwork is listed for paid plans.

```mermaid
flowchart LR
  G["Your teamwork goal"] --> P1["Scoping interview"]
  P1 --> PA["Prompt artifact, approved by you"]
  PA --> S["Sentinel"]
  S --> PO["Project Orchestrator: milestones"]
  PO --> E["Explorers: read-only"]
  PO --> W["Workers: exclusive file ownership"]
  W --> GT["Critic, Challenger, Auditor"]
  GT --> PO
  PO --> SA["Success Auditor"]
  SA --> D["Presented to you"]
```

### /boost and Orchestrator

- **/boost** is listed for the App and the CLI; the research has no further detail on it.
- **Orchestrator** pairs Gemini 4 Neon, which plans, with Hydrogen, which executes (since November 18, 2026). It needs a paid Pro or Ultra plan.

## Automation building blocks

- **Hooks** run shell commands on six events: SessionStart, PreToolUse, PostToolUse, PreInvocation, PostInvocation and Stop. They receive JSON that includes the conversation ID, the transcript path and the model name; only command-type hooks exist; the default timeout is 30 seconds; and they can block tools. Treat hook data as sensitive.
- **Sidecars** are managed background processes and cron jobs in the App. They stay off until you enable them in `config.json`.
- **/schedule** timers are conversation-scoped.
- Plugins, the Marketplace, MCP Apps and the SDK are compared in [Module 06](../06-MCP-and-Integrations/README.md#part-3-the-plugin-system-and-other-integration-points).

## Watch your quota

> [!WARNING]
> The docs say /swarm uses quota much faster than a single conversation, and quota-paused members do not restart automatically. GitHub issue #1890 on google-antigravity/antigravity-cli measured custom agents at 4.001x quota per token on CLI 1.5.17 versus 1.00x on 1.5.16, and a repository collaborator closed it as intentional. One Gemini Enterprise Plus tester saw no 4x across six runs on 1.5.20 (Sharkly, Nov 30, 2026).

## Not available: features you may read about

> [!CAUTION]
> Hidden features found in Insiders builds are not available functionality, and this guide does not teach them.

| Name | What was reported | Source |
|---|---|---|
| **PixelBots** | Named pixel-art agent avatars, Personal/Team Agents sidebar sections and an “Agent emotes” setting spotted in Insiders builds by TestingCatalog (Dec 6–7, 2026). Google has confirmed none of it and it is not in v2.39.0. | [link](https://www.testingcatalog.com/google-is-working-on-pixelbots-new-ai-agents-for-antigravity/) |
| **Inbox mode** | An Inbox/Resolved view for agent threads reported in Insiders builds (TestingCatalog, Nov 22, 2026). | [link](https://www.testingcatalog.com/google-prepares-new-inbox-mode-for-antigravity-sidebar/) |

## Phase 12: Product engineering

Your curriculum brief defines the lifecycle you will run end to end:

```mermaid
flowchart TB
  subgraph PLAN["Plan"]
    direction LR
    I["Business idea"] --> MR["Market research"] --> RQ["Requirements"] --> PD["Product design"] --> AR["Architecture"]
  end
  subgraph BUILD["Build"]
    direction LR
    DV["Development"] --> VC["Version control"] --> TS["Testing"] --> SR["Security review"]
  end
  subgraph RUN["Run"]
    direction LR
    DP["Deployment"] --> MO["Monitoring"] --> MT["Maintenance"] --> CE["Continuous enhancements"]
  end
  AR --> DV
  SR --> DP
```

| Lesson | What you will learn | Needs first | Difficulty | Priority |
|---|---|---|---|---|
| **P12-L01…L03** | Lifecycle, playbook, continuous improvement | P11-PR5 | ★★★★ | <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="18"> |

Phase 12 starts after Project 5 (the research’s prerequisite P11-PR5). See the [Project workbook](../Projects/README.md).

<sub>Difficulty is the research’s one-to-four star scale (★☆☆☆ easiest). Priority: <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="18"> must learn, <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="18"> worth learning, <img src="../assets/icons/badge-tag-optional.svg" alt="Optional (advanced)" height="18"> advanced and optional. “Needs first” lists the prerequisite lesson. Resource IDs (R1–R21) open the source directly; R3, the changelog, applies to every lesson.</sub>

## Resources for this module

- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R13 · Introducing Google Antigravity 2.0](https://antigravity.google/blog/introducing-google-antigravity-2/) — Google. Explains why the IDE and App split.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R12 · Plugins](https://antigravity.google/docs/plugins/) · [Workflows→skills](https://antigravity.google/docs/migration/workflows-to-skills/) — Google. Correct, current file locations.
- <img src="../assets/icons/badge-src-community.svg" alt="Community source" height="18"> [R20 · “Where does Antigravity look for Agents?”](https://atamel.dev/posts/2026/08-20_where_agy_agents/) — Mete Atamel (Google DevRel, personal blog). Clear file-location map. Its IDE-support statement may be outdated — re-check.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R14 · Gemini 4 Neon in Google Antigravity](https://antigravity.google/blog/gemini-4-neon-in-google-antigravity/) — Google. Model selection context.

**From the earlier platform study:**

- [Hooks](https://antigravity.google/docs/hooks/), [Sidecars](https://antigravity.google/docs/sidecars/), [MCP Apps](https://antigravity.google/docs/mcp-apps/), [Build plugins](https://antigravity.google/docs/build-plugins/) — official docs
- [Swarm](https://antigravity.google/docs/swarm/), [Teamwork](https://antigravity.google/docs/teamwork/), [Schedule command](https://antigravity.google/docs/commands/schedule/) — official docs
- [Introducing custom agents](https://antigravity.google/blog/introducing-custom-agents/) — official blog
- [SDK reference](https://antigravity.google/docs/sdk/reference/), [SDK lifecycle](https://antigravity.google/docs/sdk/lifecycle/), [SDK observability](https://antigravity.google/docs/sdk/observability/) — official docs
- [Antigravity 2.39 coverage](https://www.chromegeek.com/antigravity-2-39-update/) — third-party news
- [Custom-agent quota report](https://sharkly.ai/blog/antigravity-acp-quota-custom-agent/) — third-party blog

## Before you move on

- [ ] I know when to use the App or the CLI instead of the IDE.
- [ ] I can describe how /swarm and /teamwork organise agents.
- [ ] I watch quota before starting multi-agent work.
- [ ] I can map my own product idea onto the lifecycle.

<p align="center">
  <a href="../07-Application-Development/README.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Module 07: Application Development"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="../Projects/README.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Project workbook"></a>
  <br>
  <sub>Previous: <a href="../07-Application-Development/README.md">Module 07: Application Development</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="../Projects/README.md">Project workbook</a></sub>
</p>
