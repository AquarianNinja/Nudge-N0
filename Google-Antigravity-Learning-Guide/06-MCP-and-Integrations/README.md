<p align="center">
  <img src="../assets/banners/module-06.svg" width="100%" alt="Module 06: MCP and Integrations. Phase 5 Extensions, plus MCP.">
</p>

<p align="center">
  <a href="../05-Prompt-Engineering/README.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Module 05: Prompt Engineering"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="../07-Application-Development/README.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Module 07: Application Development"></a>
  <br>
  <sub>Previous: <a href="../05-Prompt-Engineering/README.md">Module 05: Prompt Engineering</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="../07-Application-Development/README.md">Module 07: Application Development</a></sub>
</p>

# Module 06: MCP and Integrations

Add capabilities carefully: extensions in the IDE, MCP connections for agents, and the plugin system behind Antigravity.

<p><img src="../assets/icons/badge-level-intermediate.svg" alt="Intermediate level" height="20"> <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> <kbd>3 lessons + 1 cross-listed</kbd> <kbd>≈3 hours</kbd> <kbd>Phase 5 and P6-L06</kbd></p>

> [!NOTE]
> Phase 5 is recommended rather than essential. The 90-day plan schedules it in week 8, next to Phase 6, and its first lesson needs only P2-L06.

```mermaid
flowchart TD
  AG["Antigravity"] --> EXT["Extensions in the IDE"]
  AG --> MCP["MCP servers"]
  AG --> PL["Plugins"]
  PL --> PB["Bundle skills, MCP servers, custom agents, rules, hooks and sidecars"]
  AG --> MA["MCP Apps: App only"]
  AG --> ACP["ACP via agy acp: CLI"]
  AG --> SDK["Python SDK"]
```

## Part 1: Extensions in the IDE

- **Where they come from:** community sources say the IDE pulls extensions only from **Open VSX**, the open-source registry maintained by the Eclipse Foundation, by default. <img src="../assets/icons/badge-src-community.svg" alt="Community source" height="20"> This was not found in the official docs.
- **Opening the Extensions view:** `Ctrl+Shift+X`, inherited from VS Code and confirmed by the community.
- **During onboarding:** the research’s advice on the Extensions screen is to install only what you need.
- **Known problem:** extension downloads can fail; a forum thread discusses 429 errors ([R21 · Forum: “Unable to download extensions”](https://discuss.ai.google.dev/t/unable-to-download-extensions/146201)).

> [!CAUTION]
> The forum’s Marketplace URL workaround is a third-party workaround and may conflict with Microsoft’s terms.

What the lessons cover: P5-L01, when not to install; P5-L02, a beginner pack for Markdown, formatting, linting and Git visualisation; P5-L03, an advanced pack for API testing, databases and security (after P8-L04). The research names these categories, not specific extensions — they are chosen and checked when those lessons are taught.

## Part 2: MCP

MCP (Model Context Protocol) is an open standard that lets an AI agent use outside tools and data through “MCP servers”. <sub><img src="../assets/icons/badge-src-authored.svg" alt="Authored for this guide" height="20"> Plain-language definition.</sub>

- MCP is documented for the IDE, and the official IDE codelab ([R4 · Getting Started with Antigravity IDE](https://codelabs.developers.google.com/getting-started-agy-ide)) covers it.
- Lesson P6-L06 (recommended) teaches MCP and GitHub MCP, plus tool permissions.
- CLI v1.5.26 adds HTTP MCP server support to `agy acp` in its default single-process mode.

## Part 3: The plugin system and other integration points

> [!NOTE]
> This part draws on the earlier Antigravity platform study in the same research session (December 8, 2026). Each row links its source. These are advanced, mostly App and CLI features.

| Integration point | What it does | Key facts | Surface | Source |
|---|---|---|---|---|
| **Plugins** | Bundle skills, MCP servers, custom agents, rules, hooks and sidecars | `plugin.json`; validate with `agy plugin validate --strict`; install from a GitHub URL or a local folder | Local plugins (`.agents/plugins/`) documented for the IDE | [link](https://antigravity.google/docs/build-plugins/) |
| **Marketplace** | Distribution of plugins | Official (`antigravity-plugins-official`) and partner (`antigravity-plugins-partners`) catalogs; listing via an interest form | App feature | [link](https://antigravity.google/docs/plugins/) |
| **Hooks** | Run shell commands on SessionStart, PreToolUse, PostToolUse, PreInvocation, PostInvocation and Stop | JSON on stdin includes `conversationId`, `transcriptPath`, `modelName`; only the `"command"` type; default timeout 30 s; can block tools | Not confirmed for the IDE | [link](https://antigravity.google/docs/hooks/) |
| **Sidecars** | Managed background processes and cron | `sidecar.json`; disabled until enabled in `config.json`; `agentapi new-conversation` / `send-message` | App only | [link](https://antigravity.google/docs/sidecars/) |
| **MCP Apps** | Interactive HTML panels for MCP tools | App v2.34.0+; inline, `aux_pane`, `global` full page and `file` viewers; the CLI gets text only | App feature | [link](https://antigravity.google/docs/mcp-apps/) |
| **Custom agents** | Role definitions | Markdown + YAML; tools, skills, model, permissions; run as main agent or subagent | App + CLI (not confirmed for the IDE) | [link](https://antigravity.google/blog/introducing-custom-agents/) |
| **Python SDK** | Build your own agents on the harness | 10 lifecycle hooks, triggers, `BudgetConfig`, OpenTelemetry spans, per-trajectory usage | SDK | [link](https://antigravity.google/docs/sdk/reference/) |
| **ACP** | Third-party front ends | `agy acp`; explicitly allowed by the Dec 1, 2026 terms | CLI | [link](https://startupfortune.com/googles-new-antigravity-terms-say-a-violation-wont-touch-your-google-account/) |

## Part 4: Rules for third-party tools

The Antigravity terms were rewritten on December 1, 2026.

**Allowed**

- Running the unmodified Antigravity harness through ACP
- Calling it as a tool or subagent
- Headless CLI use

**Not allowed**

- Using Antigravity OAuth tokens inside third-party software
- Modifying or bypassing the runtime, or turning it into a raw model proxy
- Sharing, pooling or reselling entitlements

Breaking the terms can suspend your Antigravity access, with an appeal path to re-enable it, without affecting your wider Google account. Sources: [Startup Fortune](https://startupfortune.com/googles-new-antigravity-terms-say-a-violation-wont-touch-your-google-account/) and [MLQ](https://mlq.ai/news/googles-new-antigravity-terms-limit-bans-to-the-app-not-google-accounts/).

## Lesson plan

### Phase 5 Extensions

3 lessons, about 3 hours.

| Lesson | What you will learn | Needs first | Difficulty | Priority | Resources |
|---|---|---|---|---|---|
| **P5-L01** | Extensions & Open VSX; when not to install | P2-L06 | ★★☆☆ | <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> | [R21](https://discuss.ai.google.dev/t/unable-to-download-extensions/146201) |
| **P5-L02** | Beginner pack (Markdown, formatting, linting, Git visualisation) | P5-L01 | ★★☆☆ | <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> | — |
| **P5-L03** | Advanced pack (API testing, DB, security) | P8-L04 | ★★★☆ | <img src="../assets/icons/badge-tag-optional.svg" alt="Optional (advanced)" height="20"> | — |

### Cross-listed from Phase 6

| Lesson | What you will learn | Needs first | Difficulty | Priority | Resources |
|---|---|---|---|---|---|
| **P6-L06** | MCP & GitHub MCP; tool permissions — [deep dive in Module 06](README.md) | P6-L03 | ★★★☆ | <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> | [R4](https://codelabs.developers.google.com/getting-started-agy-ide) |

<sub>Difficulty is the research’s one-to-four star scale (★☆☆☆ easiest). Priority: <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="18"> must learn, <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="18"> worth learning, <img src="../assets/icons/badge-tag-optional.svg" alt="Optional (advanced)" height="18"> advanced and optional. “Needs first” lists the prerequisite lesson. Resource IDs (R1–R21) open the source directly; R3, the changelog, applies to every lesson.</sub>

## Resources for this module

- <img src="../assets/icons/badge-src-community.svg" alt="Community source" height="18"> [R21 · Forum: “Unable to download extensions”](https://discuss.ai.google.dev/t/unable-to-download-extensions/146201) — Google AI Developers Forum (community). Real-world extension troubleshooting. The Marketplace URL workaround is a third-party workaround and may conflict with Microsoft’s terms.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R12 · Plugins](https://antigravity.google/docs/plugins/) · [Workflows→skills](https://antigravity.google/docs/migration/workflows-to-skills/) — Google. Correct, current file locations.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R4 · Getting Started with Antigravity IDE](https://codelabs.developers.google.com/getting-started-agy-ide) — Google Codelabs. Best official hands-on IDE walkthrough with screenshots. Workflows section is legacy (now skills).

## Before you move on

- [ ] I know where IDE extensions come from and when not to install one.
- [ ] I can explain what an MCP server is.
- [ ] I know which integration points exist only in the App or the CLI.
- [ ] I know what the December 1, 2026 terms allow and forbid.

<p align="center">
  <a href="../05-Prompt-Engineering/README.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Module 05: Prompt Engineering"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="../07-Application-Development/README.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Module 07: Application Development"></a>
  <br>
  <sub>Previous: <a href="../05-Prompt-Engineering/README.md">Module 05: Prompt Engineering</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="../07-Application-Development/README.md">Module 07: Application Development</a></sub>
</p>
