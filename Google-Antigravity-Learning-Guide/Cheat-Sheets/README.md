<p align="center">
  <img src="../assets/banners/cheat-sheets.svg" width="100%" alt="Cheat sheets: shortcuts, commands and Git actions on one page.">
</p>

<p align="center">
  <a href="../Prompt-Library/README.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Prompt library"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="../Troubleshooting/README.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Troubleshooting"></a>
  <br>
  <sub>Previous: <a href="../Prompt-Library/README.md">Prompt library</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="../Troubleshooting/README.md">Troubleshooting</a></sub>
</p>

# Cheat sheets

Everything you reach for daily, on one page.

## IDE shortcuts and actions

| Action | How | Source |
|---|---|---|
| Focus Agent panel / add selection as context | `Ctrl+L` | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> Official docs |
| New conversation | `Ctrl+Shift+L` | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> Official docs |
| Show/hide Agent panel | Toggle Agent (title bar) | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> Official docs |
| Add file/folder/terminal as context | type `@` in the message box | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> Official codelab |
| Commands | type `/` (e.g. /goal, /schedule, /grill-me, /learn) | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> Official codelab |
| Send with Ctrl+Enter (Enter = new line) | Optional setting, v2.10.0 | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> Official changelog |
| Shortcut scheme | Settings → Shortcuts: VS Code Default or AGY Style (v2.9.0) | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> Official changelog |
| Diagnostics for support | “Antigravity: Download Logs for Support” | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> Official changelog |
| New terminal | Terminal → New Terminal | <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> Official codelab |
| Extensions view | `Ctrl+Shift+X` | <img src="../assets/icons/badge-src-community.svg" alt="Community source" height="18"> VS Code-inherited; community-confirmed |
| Command Palette | `Ctrl+Shift+P` | <img src="../assets/icons/badge-src-not-verified.svg" alt="Not verified" height="18"> VS Code-inherited; verify |

## Terminal: PowerShell and Git Bash

From Lesson P0-L01. All of these are read-only or create-only.

| PowerShell | Alias | Git Bash | Risk |
|---|---|---|---|
| `Get-Location` | `pwd` | `pwd` | Read-only |
| `Set-Location $HOME\AntigravityAcademy` | `cd` | `cd ~/AntigravityAcademy` | Read-only |
| `Get-ChildItem` | `ls`, `dir` | `ls` | Read-only |
| `New-Item -ItemType Directory -Name lesson-01b` | `mkdir` | `mkdir lesson-01b` | Create-only |
| `New-Item -ItemType File -Path .\lesson-01b\hello.md` | — | `touch lesson-01b/hello.md` | Create-only |
| `Get-Content .\lesson-01\notes.md` | `cat` | `cat lesson-01/notes.md` | Read-only |

## Git: in the IDE or in the terminal

| Task | In the IDE | In the terminal |
|---|---|---|
| Open project | Open a local folder | `cd C:\Users\<you>\AntigravityAcademy\proj` |
| See changes | Source Control view | `git status` |
| Stage / commit | “+” then Commit | `git add file` · `git commit -m "msg"` |
| Push | Sync/Push | `git push` |
| New branch | Branch picker in status bar | `git switch -c feature-x` |
| Ask agent about an error | Select output → Ctrl+L, or Problems → Send to Agent | — |
| Undo agent work | “Undo changes up to this point” | `git restore file` (uncommitted) |

## Where to look when something goes wrong

From the research’s decision tree:

| If it happens… | Look here first |
|---|---|
| When something installs or starts | The terminal output |
| In your code | The Problems panel |
| In a tool or extension | The Output panel |
| In the running web page | The browser console |
| In Git | `git status`: which branch, and is there a conflict? |
| In the agent | Quota, a denied permission, or a conversation that has grown too long |

## Versions at a glance

| Product | Version checked |
|---|---|
| Antigravity IDE | v2.10.0 (Dec 4, 2026) |
| Antigravity App | v2.39.0 (Dec 8, 2026) |
| Antigravity CLI | v1.5.26 (download page: v1.5.16) |
| Git for Windows | 2.56.1(2) (Nov 30, 2026) |
| Node.js | 26.14.0 LTS; use a build released on or after Dec 9, 2026 |

## Plans at a glance

| Capability | Free / Google AI Plus | Google AI Pro | Google AI Ultra |
|---|---|---|---|
| **Agent quota** | “Meaningful”, refreshed weekly | High; refreshed every 5 hours up to a weekly limit | Highest; refreshed every 5 hours |
| **Models** | Gemini 4 Hydrogen | + Gemini 4 Neon, Carbon; paid third-party models | Full frontier + partner models |
| **Tab completions** | Unlimited | Unlimited | Unlimited |
| **Orchestrator (Neon)** | No | Yes | Yes |
| **AI credit overages** | No | Yes | Yes |

<p align="center">
  <a href="../Prompt-Library/README.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Prompt library"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="../Troubleshooting/README.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Troubleshooting"></a>
  <br>
  <sub>Previous: <a href="../Prompt-Library/README.md">Prompt library</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="../Troubleshooting/README.md">Troubleshooting</a></sub>
</p>
