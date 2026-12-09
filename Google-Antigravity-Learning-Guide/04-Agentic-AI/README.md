<p align="center">
  <img src="../assets/banners/module-04.svg" width="100%" alt="Module 04: Agentic AI. Phase 6 Agents.">
</p>

<p align="center">
  <a href="../03-Git-and-GitHub/README.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Module 03: Git and GitHub"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="../05-Prompt-Engineering/README.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Module 05: Prompt Engineering"></a>
  <br>
  <sub>Previous: <a href="../03-Git-and-GitHub/README.md">Module 03: Git and GitHub</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="../05-Prompt-Engineering/README.md">Module 05: Prompt Engineering</a></sub>
</p>

# Module 04: Agentic AI

How Antigravity’s agent plans, changes and checks work — and how you stay in control of it.

<p><img src="../assets/icons/badge-level-intermediate.svg" alt="Intermediate level" height="20"> <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> <kbd>8 lessons</kbd> <kbd>≈12 hours</kbd> <kbd>Phase 6 Agents</kbd></p>

## The agent loop in the IDE

```mermaid
flowchart TD
  A["You: prompt with scope, constraints, verification"] --> B["Agent reads context and rules"]
  B --> C["Implementation plan artifact"]
  C -->|"Comment and resubmit"| C
  C -->|"Proceed"| D["Task list"]
  D --> E["Code changes as diffs"]
  E -->|"Review changes: Accept or Reject"| F["Terminal commands, approved per your policy"]
  F --> G["Browser verification"]
  G --> H["Walkthrough artifact"]
  H -->|"Not happy"| I["Undo changes up to this point"]
  H -->|"Happy"| J["You commit with Git"]
```

1. You write a prompt that states the scope, the constraints and how the result will be verified.
2. The agent reads the context and your rules.
3. It produces an implementation plan. Comment and resubmit until it is right, then click **Proceed**.
4. It writes a task list and makes code changes, shown as diffs.
5. You review the changes and **Accept** or **Reject** them.
6. Terminal commands run with approval, according to your permission policy.
7. The agent verifies in the browser and writes a walkthrough.
8. Not happy? **Undo changes up to this point**. Happy? Commit with Git.

## Give the agent standing instructions

| Mechanism | Where it lives | Surface | Status |
|---|---|---|---|
| Rules | `AGENTS.md`, `.agents/rules/`, global rules | <img src="../assets/icons/badge-surface-ide.svg" alt="IDE" height="20"> documented | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="20"> |
| Skills | See the official docs ([R12 · Plugins](https://antigravity.google/docs/plugins/)) | <img src="../assets/icons/badge-surface-ide.svg" alt="IDE" height="20"> documented | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="20"> |
| Workflows (legacy) | `.agents/workflows/` | Still taught by the official IDE codelab | <img src="../assets/icons/badge-src-outdated.svg" alt="Outdated" height="20"> deprecated in favour of skills; skills take precedence when both exist |
| Local plugins | `.agents/plugins/` | <img src="../assets/icons/badge-surface-ide.svg" alt="IDE" height="20"> documented | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="20"> |
| Custom agents | `.agents/agents/` (project) and `~/.gemini/config/agents/` (user) | <img src="../assets/icons/badge-surface-app.svg" alt="App" height="20"> <img src="../assets/icons/badge-surface-cli.svg" alt="CLI" height="20"> | Not confirmed for the IDE |

## Slash commands

| Command | Where documented | In the IDE? |
|---|---|---|
| /goal, /schedule | Docs: App and CLI | Shown in the IDE slash menu by the official IDE codelab (conflict) |
| /grill-me, /learn | Official IDE codelab | Yes, per the codelab |
| /swarm, /teamwork, /boost | Docs: App and CLI | Not confirmed |

## Permissions and safety

|  | <img src="../assets/icons/badge-surface-ide.svg" alt="IDE" height="20"> IDE | <img src="../assets/icons/badge-surface-app.svg" alt="App" height="20"> App | <img src="../assets/icons/badge-surface-cli.svg" alt="CLI" height="20"> CLI |
|---|---|---|---|
| **Controls** | Terminal Command Auto Execution; Enable Terminal Sandboxing; the onboarding choice Review-driven development | Request Review (default), Auto, Turbo | Shift+Tab cycles default, accept-edits, auto and plan |
| **Notes** | On Windows 10 or older Windows 11 builds, expect a prompt before every terminal command | Auto on Windows from v2.26.0, personal accounts, sandbox required; v2.39.0 merged Default into Request Review | — |

> [!NOTE]
> OS-level terminal sandboxing on Windows uses process security environments on Windows 11 24H2+. On Windows 10 or older Windows 11 builds, expect the agent to ask before every terminal command. That is safer for a beginner, though slower.

## Models, quotas and context

- **Free tier:** Gemini 4 Hydrogen, a weekly-refreshed quota and unlimited Tab completions.
- **Paid plans (Google AI Pro and Ultra):** Gemini 4 Neon and Carbon, refreshes every 5 hours, Orchestrator (Neon) and AI-credit overages.
- **Watching usage:** the App has an opt-in context quota indicator (v2.38.0) and the CLI has `/context` and `/usage`. The research found no IDE equivalent documented.
- Free-tier weekly quota limits may stretch agent-heavy weeks.
- Context windows, tokens and task decomposition are Lesson P6-L04.

## Keep continuity between sessions

Lesson P6-L05 covers continuity: requirement documents, a decision log and progress tracker files kept in your project. Attach them with `@` when you start a conversation, and use the [session handover summary](../START-HERE.md#session-handover-summary) between conversations.

## Several agents at once

Lesson P6-L07 (recommended) covers parallel agents that do not overwrite each other’s work, using branches or worktrees. The App is where parallel agents run, from Phase 6. See [Module 08](../08-Advanced-Workflows/README.md).

## Lesson plan

### Phase 6 Agents

8 lessons, about 12 hours.

| Lesson | What you will learn | Needs first | Difficulty | Priority | Resources |
|---|---|---|---|---|---|
| **P6-L01** | Agents vs chatbots; agent loop | P2-L03 | ★☆☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R11](https://antigravity.google/docs/learn/prompting/) |
| **P6-L02** | Rules: `AGENTS.md`, `.agents/rules/`, global rules | P6-L01 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R4](https://codelabs.developers.google.com/getting-started-agy-ide) [R10](https://antigravity.google/docs/rules/) |
| **P6-L03** | Skills (and legacy workflows) | P6-L02 | ★★★☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R4](https://codelabs.developers.google.com/getting-started-agy-ide) [R12](https://antigravity.google/docs/plugins/) |
| **P6-L04** | Context windows, tokens, quotas; task decomposition | P6-L01 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R4](https://codelabs.developers.google.com/getting-started-agy-ide) [R11](https://antigravity.google/docs/learn/prompting/) |
| **P6-L05** | Continuity: requirement docs, decision log, progress tracker files | P6-L02 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R4](https://codelabs.developers.google.com/getting-started-agy-ide) [R10](https://antigravity.google/docs/rules/) |
| **P6-L06** | MCP & GitHub MCP; tool permissions — [deep dive in Module 06](../06-MCP-and-Integrations/README.md) | P6-L03 | ★★★☆ | <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> | [R4](https://codelabs.developers.google.com/getting-started-agy-ide) |
| **P6-L07** | Parallel agents without overwriting (branches/worktrees; App) — [deep dive in Module 08](../08-Advanced-Workflows/README.md) | P4-L05 | ★★★☆ | <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> | — |
| **P6-L08** | Custom agents, hooks, plugins, /swarm (App/CLI) — [deep dive in Module 08](../08-Advanced-Workflows/README.md) | P6-L07 | ★★★★ | <img src="../assets/icons/badge-tag-optional.svg" alt="Optional (advanced)" height="20"> | [R12](https://antigravity.google/docs/plugins/) [R20](https://atamel.dev/posts/2026/08-20_where_agy_agents/) |

<sub>Difficulty is the research’s one-to-four star scale (★☆☆☆ easiest). Priority: <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="18"> must learn, <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="18"> worth learning, <img src="../assets/icons/badge-tag-optional.svg" alt="Optional (advanced)" height="18"> advanced and optional. “Needs first” lists the prerequisite lesson. Resource IDs (R1–R21) open the source directly; R3, the changelog, applies to every lesson.</sub>

## Resources for this module

- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R4 · Getting Started with Antigravity IDE](https://codelabs.developers.google.com/getting-started-agy-ide) — Google Codelabs. Best official hands-on IDE walkthrough with screenshots. Workflows section is legacy (now skills).
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R10 · Rules](https://antigravity.google/docs/rules/) · [Customization discovery](https://antigravity.google/docs/customization-discovery/) — Google. Persistent project instructions.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R11 · Learn: Prompting](https://antigravity.google/docs/learn/prompting/) · [How agents work](https://antigravity.google/docs/learn/how-agents-work/) · [Verification & guardrails](https://antigravity.google/docs/learn/verification-and-guardrails/) — Google. Official teaching material, ideal for BAs.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R12 · Plugins](https://antigravity.google/docs/plugins/) · [Workflows→skills](https://antigravity.google/docs/migration/workflows-to-skills/) — Google. Correct, current file locations.
- <img src="../assets/icons/badge-src-community.svg" alt="Community source" height="18"> [R20 · “Where does Antigravity look for Agents?”](https://atamel.dev/posts/2026/08-20_where_agy_agents/) — Mete Atamel (Google DevRel, personal blog). Clear file-location map. Its IDE-support statement may be outdated — re-check.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R7 · Plans](https://antigravity.google/docs/plans/) — Google. What is free vs paid.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R14 · Gemini 4 Neon in Google Antigravity](https://antigravity.google/blog/gemini-4-neon-in-google-antigravity/) — Google. Model selection context.

## Before you move on

- [ ] I can describe each step of the agent loop.
- [ ] My project has an `AGENTS.md` or a rule in `.agents/rules/`.
- [ ] I know which permission controls my IDE uses.
- [ ] I keep a decision log and a progress tracker for continuity.

<p align="center">
  <a href="../03-Git-and-GitHub/README.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Module 03: Git and GitHub"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="../05-Prompt-Engineering/README.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Module 05: Prompt Engineering"></a>
  <br>
  <sub>Previous: <a href="../03-Git-and-GitHub/README.md">Module 03: Git and GitHub</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="../05-Prompt-Engineering/README.md">Module 05: Prompt Engineering</a></sub>
</p>
