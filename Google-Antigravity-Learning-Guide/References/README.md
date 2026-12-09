<p align="center">
  <img src="../assets/banners/references.svg" width="100%" alt="References: sources, versions and verification status.">
</p>

<p align="center">
  <a href="../Troubleshooting/README.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Troubleshooting"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="Source-Register.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Source register"></a>
  <br>
  <sub>Previous: <a href="../Troubleshooting/README.md">Troubleshooting</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="Source-Register.md">Source register</a></sub>
</p>

# References

The research record behind this guide: versions, verification status and every source.

## Research record

Research date: December 8, 2026.

1. Primary sources first: the antigravity.google docs (Quickstart, Plans, Permissions, Terminal sandbox, Settings, Rules, Plugins, Customization discovery, Learn pages), the unified changelog, the download page and the official blog (launch Nov 18, 2025; Antigravity 2.0 May 19, 2026; Gemini 4 Neon Nov 18, 2026; plan changes).
2. Official Google Codelabs, especially “Getting Started with Antigravity IDE”, which contains the most current official IDE screenshots.
3. Official Git (git-scm.com) and Node.js release pages.
4. Community and third-party sources (Google AI Developers Forum, Mete Atamel’s blog, news coverage, YouTube). These were used only to corroborate or to flag gaps, never as the sole basis for a feature claim.
5. A verification sub-pass on YouTube metadata and the CLI version. YouTube rate-limited the fetches, so no video durations or chapter timestamps could be verified. They are marked “not verified” rather than invented.

## Versions checked

| Component | Version | Released | Evidence |
|---|---|---|---|
| Antigravity IDE (standalone) — primary track | v2.10.0 | Dec 4, 2026 | Official changelog and download page |
| Antigravity App (“Antigravity 2.0”) | v2.39.0 | Dec 8, 2026 | Official changelog (“Latest”) and download page |
| Antigravity CLI (`agy`) | v1.5.26 (most likely current) — the download page still shows v1.5.16 (Nov 24, 2026) | Dec 8, 2026 | v1.5.26 is listed in CHANGELOG.md of github.com/google-antigravity/antigravity-cli (for example, it adds HTTP MCP server support (`mcpCapabilities.http`) to `agy acp` in its default single-process mode). The danielbodart/antigravity-cli Nix flake released “Antigravity CLI 1.5.26 (build 5842117080252416)” on Dec 8, and Havoptic reports v1.5.26 released Dec 8, 2026. The official docs index lags — conflict noted |
| IDE extensions | VS Code v1.14.0; Visual Studio v1.0.261130.0 (Dec 1, 2026); JetBrains v1.5.0; Zed v1.5.0; Xcode v1.5.0; Eclipse v1.2.0 | — | Official download page |
| Antigravity SDK (Python) | v0.1.24 (latest in changelog index) | — | Official changelog |
| Git for Windows | 2.56.1(2) | Nov 30, 2026 | git-scm.com |
| Node.js | 26.14.0 LTS (“Lithium”); security releases announced for on/after Dec 9, 2026 | Nov 30, 2026 | nodejs.org |

## Verified platform lineup

| Product | What it is | Status |
|---|---|---|
| **Antigravity IDE** | The original VS Code-derived editor, launched Nov 18, 2025. It was relaunched as a separate product at the 2.0 launch, with version numbering restarted at 2.0.1 | Officially supported; actively updated (2.6.0 Oct 26 → 2.10.0 Dec 4) |
| **Antigravity App (2.0)** | A standalone, agent-first desktop “command center” with “no IDE”, launched at Google I/O on May 19, 2026 | Officially supported; near-daily releases |
| **Antigravity CLI (`agy`)** | A terminal agent written in Go that replaced Gemini CLI for consumer plans | Officially supported |
| **IDE extensions** | Antigravity agent inside VS Code, Visual Studio, JetBrains, Android Studio, Zed, Xcode, Eclipse, and other editors via ACP | Officially supported (some Enterprise support in Preview) |
| **Antigravity SDK** | The download page calls it “the official Python SDK” (some third-party articles claim TS/Go too — unverified) | Officially supported |
| **Managed Agents (Gemini API)** | Hosted agent execution, announced at I/O 2026 | Officially announced; out of scope for beginners |

## Lead-by-lead verification

<details>
<summary><b>Open the verification table</b></summary>

| Lead | Verdict | In the IDE? |
|---|---|---|
| App v2.39.0 (Dec 8): forking, personal Gemini API keys, status-grouped sidebar | Confirmed (plus Settings Search and the consolidated Request Review preset) | App only |
| Opt-in context/quota indicator (v2.38.0) | Confirmed as an App release item (“context quota indicator”) | App only. The CLI has `/context`, `/usage` |
| Custom agents (`.agents/agents/`, user-global `~/.gemini/config/agents/`), announced Aug 12, 2026 | Confirmed (App + CLI). Google said IDE support was “coming shortly”. Mete Atamel (atamel.dev, Aug 20, 2026) wrote that custom agents were then supported only in the App and the CLI, with no IDE support yet | Not confirmed for the IDE |
| /swarm, /teamwork, /boost, /goal, /schedule | Docs list all five under “App and CLI”. The official IDE codelab shows /goal, /schedule, /grill-me and /learn in the IDE slash menu | /goal, /schedule: shown in the IDE codelab (conflict with docs). /swarm, /teamwork, /boost: not confirmed in IDE |
| Orchestrator pairing Gemini 4 Neon (planner) + Hydrogen (executor), Nov 18, 2026 | Confirmed; paid Pro/Ultra only. The blog names App, CLI and “IDE extensions” — not the standalone IDE | Unconfirmed in the IDE — check the model picker |
| Hooks, plugins/marketplace, skills, rules, MCP/MCP Apps, sidecars | All documented. Rules, skills, MCP and local plugins (`.agents/plugins/`) are documented for the IDE. MCP Apps and the Marketplace are App features | Partial |
| Permission modes Request Review / Auto / Turbo + terminal sandbox | Confirmed for the App (Auto on Windows from v2.26.0, personal accounts, sandbox required). The IDE uses older controls: a “Terminal Command Auto Execution” setting, an “Enable Terminal Sandboxing” toggle and an onboarding choice of “Review-driven development” | Different controls |
| Terms revised Dec 1, 2026 (OAuth tokens) | Confirmed. AFeng Blog (Dec 1, 2026) reports that Google rewrote Section 6 of antigravity.google/terms (last-modified 01 Dec 2026 02:52:21 GMT), announced on X by Google DeepMind’s Varun Mohan. The new clause (a) bans using Antigravity-issued entitlements or credentials, such as OAuth tokens, directly inside third-party software outside the official Antigravity runtime; unmodified wrappers are allowed. Breaking the terms can suspend your Antigravity access (with an appeal path to re-enable it) without affecting your wider Google account | All |
| IDE uses Open VSX for extensions | Corroborated by community sources only: a Google AI Developers Forum thread; a Medium guide by @agurindapalli (says the IDE pulls extensions only from Open VSX by default); the AntigravityLab migration guide (describes Open VSX as the open-source registry maintained by the Eclipse Foundation). Not found in official Antigravity docs | IDE |
| Insiders “PixelBots”, “Inbox mode” | Not in official docs — will not be taught | — |

</details>

## Outdated or conflicting sources

- Wikipedia’s “Google Antigravity” infobox lists “2.31.0 (Antigravity 2.0) / November 9, 2026” and “2.6.0 (Antigravity IDE) / October 26, 2026”, and its body says the IDE’s most recent release was in August 2026. This is out of date against the official changelog (App v2.39.0, IDE v2.10.0).
- The original 2025 codelab “Getting Started with Google Antigravity” and the official launch video describe a single app with Editor + Agent Manager in “preview”. Since May 19, 2026 the App and the IDE are separate downloads.
- The official IDE codelab still teaches Workflows (`.agents/workflows/`). The docs now describe workflows as deprecated in favour of Skills (skills take precedence when both exist).
- Tutorials that show four App permission presets (Request Review, Default, Auto, Turbo) are outdated as of App v2.39.0, which merged Default into Request Review.
- Model names in older videos (Gemini 3 Pro, 3.5 Flash, Claude Sonnet 4.5) no longer match current pickers (Gemini 4 Hydrogen/Neon/Carbon/Argon; Claude Opus/Sonnet 5.5 on paid plans).
- “Secure Mode” (Dec 2025) was renamed “strict mode” (Feb 2026).

## Resource library

<p align="center">
  <a href="https://antigravity.google/download"><img src="../assets/icons/res-r1.svg" width="186" alt="R1: Download page. The only safe installer source Opens the source."></a>
  <a href="https://antigravity.google/docs/getting-started/"><img src="../assets/icons/res-r2.svg" width="186" alt="R2: Get started. Requirements, updates and IDE navigation Opens the source."></a>
  <a href="https://antigravity.google/docs/changelog/"><img src="../assets/icons/res-r3.svg" width="186" alt="R3: Changelog. Check it before trusting any tutorial Opens the source."></a>
  <a href="https://codelabs.developers.google.com/getting-started-agy-ide"><img src="../assets/icons/res-r4.svg" width="186" alt="R4: IDE codelab. Hands-on IDE walkthrough with screenshots Opens the source."></a>
  <br>
  <a href="https://antigravity.google/docs/plans/"><img src="../assets/icons/res-r7.svg" width="186" alt="R7: Plans. What is free and what is paid Opens the source."></a>
  <a href="https://antigravity.google/docs/permissions/"><img src="../assets/icons/res-r8.svg" width="186" alt="R8: Permissions. App presets and IDE auto-execution options Opens the source."></a>
  <a href="https://antigravity.google/docs/learn/prompting/"><img src="../assets/icons/res-r11.svg" width="186" alt="R11: Learn: Prompting. Official teaching pages, ideal for BAs Opens the source."></a>
  <a href="https://git-scm.com/install/windows"><img src="../assets/icons/res-r16.svg" width="186" alt="R16: Git for Windows. Official installer, build 2.56.1(2) Opens the source."></a>
</p>

| ID | Resource | Publisher | Date | Difficulty | Topic | Prerequisite | Source | Why use it | Lessons |
|---|---|---|---|---|---|---|---|---|---|
| **R1** | [Download](https://antigravity.google/download) | Google | Checked Dec 8, 2026 | ★☆☆☆ | Install, versions | none | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> | The only safe installer source | P1-L01 |
| **R2** | [Get started](https://antigravity.google/docs/getting-started/) | Google | Current (references App 2.39.0) | ★☆☆☆ | Install, IDE navigation, shortcuts | R1 | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> | Official IDE requirements, update flow, Ctrl+L screenshot | P1-L01, P2-L01 |
| **R3** | [Changelog](https://antigravity.google/docs/changelog/) | Google | Continuously updated | ★★☆☆ | Per-surface releases | none | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> | Check here before trusting any tutorial | all |
| **R4** | [Getting Started with Antigravity IDE](https://codelabs.developers.google.com/getting-started-agy-ide) | Google Codelabs | Undated; 2.0-era | ★☆☆☆ | Onboarding, agent panel, artifacts, rules, MCP, skills | R1 | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> | Best official hands-on IDE walkthrough with screenshots. Workflows section is legacy (now skills) | P1-L06, P2-L02–L04, P6-L02–L06 |
| **R5** | [Getting Started with Google Antigravity](https://codelabs.developers.google.com/getting-started-google-antigravity) | Google Codelabs | Updated for 2.0 | ★☆☆☆ | Platform overview | none | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> | Explains App vs IDE vs CLI. The `?hl=en` older variant is 2025 “preview” content — outdated | P0-L08, P2-L07 |
| **R6** | [Building with Google Antigravity](https://codelabs.developers.google.cn/building-with-google-antigravity) | Google Codelabs | Undated | ★★★☆ | Full-stack builds, tests | R4 | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> | Bridge into projects | P8, P11 |
| **R7** | [Plans](https://antigravity.google/docs/plans/) | Google | Current | ★☆☆☆ | Quotas, tiers, BYO key | none | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> | What is free vs paid | P1-L05 |
| **R8** | [Permissions](https://antigravity.google/docs/permissions/); [Terminal sandbox](https://antigravity.google/docs/sandbox/) | Google | Current | ★★☆☆ | Safety controls | P1-L01 | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> | Explains presets (App) and IDE auto-execution options | P1-L06 |
| **R9** | [Settings](https://antigravity.google/docs/settings/) | Google | Current | ★★☆☆ | Settings per surface | P1-L06 | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> | Basis for the settings encyclopedia | P1-L07 |
| **R10** | [Rules](https://antigravity.google/docs/rules/); [Customization discovery](https://antigravity.google/docs/customization-discovery/) | Google | Current | ★★☆☆ | `AGENTS.md`, `.agents/` | P6-L01 | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> | Persistent project instructions | P6-L02, P6-L05 |
| **R11** | [Learn: Prompting](https://antigravity.google/docs/learn/prompting/); [How agents work](https://antigravity.google/docs/learn/how-agents-work/); [Verification & guardrails](https://antigravity.google/docs/learn/verification-and-guardrails/) | Google | Current | ★★☆☆ | Agent fundamentals | P2-L03 | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> | Official teaching material, ideal for BAs | P6-L01, P6-L04, P7 |
| **R12** | [Plugins](https://antigravity.google/docs/plugins/); [Workflows→skills](https://antigravity.google/docs/migration/workflows-to-skills/) | Google | Current | ★★★☆ | Plugins, skills | R10 | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> | Correct, current file locations | P6-L03, P6-L08 |
| **R13** | [Introducing Google Antigravity 2.0](https://antigravity.google/blog/introducing-google-antigravity-2/) | Google | May 19, 2026 | ★☆☆☆ | App vs IDE; Agent Manager removal plan | none | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> | Explains why the IDE and App split | P2-L07 |
| **R14** | [Gemini 4 Neon in Google Antigravity](https://antigravity.google/blog/gemini-4-neon-in-google-antigravity/) | Google | Nov 18, 2026 | ★★☆☆ | Models, Orchestrator (paid) | R7 | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> | Model selection context | P1-L05 |
| **R15** | [Pricing](https://antigravity.google/pricing/) | Google | Current | ★☆☆☆ | Costs | none | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> | Confirm prices before buying | P1-L05 |
| **R16** | [Git for Windows](https://git-scm.com/install/windows) | Git project | Build 2.56.1(2), Nov 30, 2026 | ★☆☆☆ | Install Git | none | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> | Official installer | P1-L02 |
| **R17** | [Pro Git book (not re-checked this session)](https://git-scm.com/book/en/v2) | Git project | Ongoing | ★★☆☆ | Git concepts | P4-L01 | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> | Authoritative free book | P4 |
| **R18** | [GitHub Docs: Set up Git (not re-checked this session)](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) | GitHub | Ongoing | ★☆☆☆ | Git/GitHub setup | none | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> | Official GitHub guidance | P1-L04, P4 |
| **R19** | [Node.js blog/releases](https://nodejs.org/en/blog) | OpenJS | Dec 2026 | ★★☆☆ | Runtime | P0-L06 | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> | Choose the LTS build released after the Dec 9 security fix | P8-L01 |
| **R20** | [“Where does Antigravity look for Agents?”](https://atamel.dev/posts/2026/08-20_where_agy_agents/) | Mete Atamel (Google DevRel, personal blog) | Aug 20, 2026 | ★★★☆ | Custom agents | R10 | <img src="../assets/icons/badge-src-community.svg" alt="Community source" height="18"> | Clear file-location map. Its IDE-support statement may be outdated — re-check | P6-L08 |
| **R21** | [Forum: “Unable to download extensions”](https://discuss.ai.google.dev/t/unable-to-download-extensions/146201) | Google AI Developers Forum (community) | Undated | ★★☆☆ | Open VSX, 429 errors | P5-L01 | <img src="../assets/icons/badge-src-community.svg" alt="Community source" height="18"> | Real-world extension troubleshooting. The Marketplace URL workaround is a third-party workaround and may conflict with Microsoft’s terms | P5-L01 |

Free unless stated otherwise. Dates are as published, or “continuously updated (checked Dec 8, 2026)”.

## Videos

| ID | Video | Shows | Status |
|---|---|---|---|
| **Y1** | [“Learn the basics of Google Antigravity” (official @googleantigravity)](https://www.youtube.com/watch?v=nTOVIGsqCuY) | 2025 launch UI (Editor + Agent Manager in one app) | <img src="../assets/icons/badge-src-outdated.svg" alt="Outdated" height="18"> Outdated: its description points to a newer 2.0 guide. Use it for concepts only |
| **Y2** | [“Google Antigravity Tutorial for Beginners” (third-party)](https://www.youtube.com/watch?v=1Q5sWISByuw) | IDE: build app, add features | <img src="../assets/icons/badge-src-not-verified.svg" alt="Not verified" height="18"> Unverified date; check model names/menus against R4 |
| **Y3** | [“Google Antigravity IDE Tutorial for Beginners” (third-party; creator says “5-minute”)](https://www.youtube.com/watch?v=LroJ8KEiTo4) | IDE Editor + Agent Manager | <img src="../assets/icons/badge-src-not-verified.svg" alt="Not verified" height="18"> Agent Manager section will age out when Google removes it from the IDE |
| **Y4** | [“How to Download & Install Google Antigravity IDE in 2026” (third-party)](https://www.youtube.com/watch?v=XIJO_grI5Ms) | IDE install | <img src="../assets/icons/badge-src-not-verified.svg" alt="Not verified" height="18"> Use with R2. Installer screens may differ |
| **Y5** | [“How to Use Google Antigravity for Beginners (2026)” (third-party)](https://www.youtube.com/watch?v=Ha_5JD1cMJw) | Likely the App (“create your first project”) | <img src="../assets/icons/badge-src-not-verified.svg" alt="Not verified" height="18"> Not for the IDE track |

## Caveats

- Antigravity ships near-daily (four App releases between Dec 3 and Dec 8). Re-check the changelog whenever a screen doesn’t match, and update the “validated against” line in your tracker.
- IDE-specific documentation is thinner than App documentation. Where docs and the codelab disagree (slash commands, workflows vs skills), this curriculum labels the conflict and asks you to verify in your own IDE.
- Google has announced it will remove the Agent Manager from the IDE “in an upcoming release”. Lessons depending on it are tagged R, not E.
- The CLI version conflict (download page v1.5.16 vs changelog/mirrors v1.5.26) is unresolved on official pages.
- No YouTube durations, chapters or dates could be verified in this session. They will be verified when each lesson is taught.
- Open VSX as the IDE’s default extension registry is corroborated only by third-party sources (a Medium guide by @agurindapalli, the AntigravityLab migration guide, a Google AI Developers Forum thread), not by official documentation.

## About this package

- The learning content comes from the Google Antigravity curriculum research dated December 8, 2026.
- Modules 06 and 08 also use verified facts from the earlier Antigravity platform study in the same research session; each such fact links its source.
- Long quotations from third-party sources are paraphrased, with the source linked.
- Items written for this guide carry the <img src="../assets/icons/badge-src-authored.svg" alt="Authored for this guide" height="20"> badge; illustrations carry the <img src="../assets/icons/badge-src-illustrative.svg" alt="Illustrative" height="20"> badge.
- The GitHub upload steps come from general knowledge, not from the research.
- Every link used in the research is listed in the [Source register](Source-Register.md).

<p align="center">
  <a href="../Troubleshooting/README.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Troubleshooting"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="Source-Register.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Source register"></a>
  <br>
  <sub>Previous: <a href="../Troubleshooting/README.md">Troubleshooting</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="Source-Register.md">Source register</a></sub>
</p>
