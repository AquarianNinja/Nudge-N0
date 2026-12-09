<p align="center">
  <img src="../assets/banners/troubleshooting.svg" width="100%" alt="Troubleshooting: the decision tree and every known issue from the research.">
</p>

<p align="center">
  <a href="../Cheat-Sheets/README.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Cheat sheets"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="../References/README.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: References"></a>
  <br>
  <sub>Previous: <a href="../Cheat-Sheets/README.md">Cheat sheets</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="../References/README.md">References</a></sub>
</p>

# Troubleshooting

Investigate first, then ask the agent with full context.

## The decision tree

```mermaid
flowchart TD
  S["Something is wrong"] --> Q1{"Error message visible?"}
  Q1 -->|"No"| R1["Check Terminal, Problems, Output and the browser console"]
  Q1 -->|"Yes"| Q2{"Where?"}
  Q2 -->|"Terminal at install"| N["Dependency or npm: check versions, re-install"]
  Q2 -->|"Terminal at start"| P["Port in use, env var missing or wrong folder"]
  Q2 -->|"Browser"| B["Runtime, network or API error"]
  Q2 -->|"Git"| G["Run git status: which branch? any conflict?"]
  Q2 -->|"Agent"| A["Quota? Permission denied? Context too long: new conversation plus summary"]
  N & P & B & G & A --> V["Fix, re-run, verify, commit"]
```

## Known issues from the research

| What you see | Likely cause | What to do | Source |
|---|---|---|---|
| “Cannot find path” in PowerShell | You are in a different folder than you think | Run `Get-Location`, then use a full path | Lesson P0-L01 |
| The terminal opens in the wrong folder | The workspace was opened at the wrong level | Reopen the workspace, then open a new terminal | Lesson P0-L01 |
| The Agent panel is missing | The panel is hidden | Click **Toggle Agent** or press `Ctrl+L` | Lesson P0-L01 |
| Sign-in fails or times out on a work laptop | A corporate proxy | App v2.39.0 fixed Windows sign-in ignoring proxy settings; no IDE fix is documented, so involve IT | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="20"> changelog |
| The agent asks before every terminal command | OS-level sandboxing on Windows needs Windows 11 24H2+ | Expected on Windows 10 and older Windows 11 builds; safer for a beginner, though slower | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="20"> docs |
| Extension downloads fail | Download errors, including 429 responses, discussed on the forum | See R21; avoid the Marketplace URL workaround, which may conflict with Microsoft’s terms | <img src="../assets/icons/badge-src-community.svg" alt="Community source" height="20"> forum |
| Very little quota | A Workspace (employer) account gets only a limited starter quota | Use a personal Google Account | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="20"> docs |
| Quota runs out mid-week | The free tier refreshes weekly | Wait for the refresh; paid plans refresh every 5 hours | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="20"> docs |
| The agent struggles in a long conversation | The context is too long | Start a new conversation with a summary | Decision tree |
| A tutorial shows menus you cannot find | The tutorial is outdated | See the list below, then check the changelog | Research |
| CLI version numbers disagree | The download page lags behind | v1.5.26 per the CLI changelog and mirrors | Research |
| Custom agents are missing in the IDE | Not confirmed for the IDE | Use the App or the CLI | Research |
| Permission presets differ from a tutorial | v2.39.0 merged Default into Request Review | Follow the current presets | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="20"> changelog |

## When a tutorial does not match your screen

- Wikipedia’s “Google Antigravity” infobox lists “2.31.0 (Antigravity 2.0) / November 9, 2026” and “2.6.0 (Antigravity IDE) / October 26, 2026”, and its body says the IDE’s most recent release was in August 2026. This is out of date against the official changelog (App v2.39.0, IDE v2.10.0).
- The original 2025 codelab “Getting Started with Google Antigravity” and the official launch video describe a single app with Editor + Agent Manager in “preview”. Since May 19, 2026 the App and the IDE are separate downloads.
- The official IDE codelab still teaches Workflows (`.agents/workflows/`). The docs now describe workflows as deprecated in favour of Skills (skills take precedence when both exist).
- Tutorials that show four App permission presets (Request Review, Default, Auto, Turbo) are outdated as of App v2.39.0, which merged Default into Request Review.
- Model names in older videos (Gemini 3 Pro, 3.5 Flash, Claude Sonnet 4.5) no longer match current pickers (Gemini 4 Hydrogen/Neon/Carbon/Argon; Claude Opus/Sonnet 5.5 on paid plans).
- “Secure Mode” (Dec 2025) was renamed “strict mode” (Feb 2026).

## Giving the agent useful error context

- Paste the exact error text and say where you saw it: Terminal, Problems, Output or the browser console.
- Select the output and press `Ctrl+L`, or use **Send to Agent** from the Problems panel.
- If the conversation has become very long, start a new conversation with a short summary.
- Templates: [B5 Debug with full error context](../Prompt-Library/README.md#b5-debug-with-full-error-context).

## Getting help

- Run **Antigravity: Download Logs for Support** to collect diagnostics.
- The Google AI Developers Forum is the community place for problems; [R21 · Forum: “Unable to download extensions”](https://discuss.ai.google.dev/t/unable-to-download-extensions/146201) is an example thread.

<p align="center">
  <a href="../Cheat-Sheets/README.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Cheat sheets"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="../References/README.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: References"></a>
  <br>
  <sub>Previous: <a href="../Cheat-Sheets/README.md">Cheat sheets</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="../References/README.md">References</a></sub>
</p>
