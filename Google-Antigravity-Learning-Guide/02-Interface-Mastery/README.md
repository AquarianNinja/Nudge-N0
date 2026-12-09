<p align="center">
  <img src="../assets/banners/module-02.svg" width="100%" alt="Module 02: Interface Mastery. Phase 2 Interface, Phase 3 Terminal.">
</p>

<p align="center">
  <a href="../01-Getting-Started/Lesson-P0-L01.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Lesson P0-L01"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="../03-Git-and-GitHub/README.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Module 03: Git and GitHub"></a>
  <br>
  <sub>Previous: <a href="../01-Getting-Started/Lesson-P0-L01.md">Lesson P0-L01</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="../03-Git-and-GitHub/README.md">Module 03: Git and GitHub</a></sub>
</p>

# Module 02: Interface Mastery

Find your way around the Antigravity IDE and its terminal: where the agent lives, how to review its work, and how to run your first commands safely.

<p><img src="../assets/icons/badge-level-beginner.svg" alt="Beginner level" height="20"> <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> <kbd>14 lessons</kbd> <kbd>≈19 hours</kbd> <kbd>Phase 2 Interface, Phase 3 Terminal</kbd></p>

## The IDE at a glance

<p align="center">
  <img src="../assets/illustrations/ide-layout-annotated.svg" width="100%" alt="Illustrative Antigravity IDE layout with seven numbered areas; not an official screenshot.">
</p>
<p align="center"><img src="../assets/icons/badge-src-illustrative.svg" alt="Illustrative" height="20"> <sub>Drawn from the research’s description of the IDE; the arrangement of the activity bar and side bar is inherited from VS Code.</sub></p>

| # | Area | What it holds, per the research |
|---|---|---|
| 1 | Title bar | Menus, the **Toggle Agent** button, account and update controls |
| 2 | Activity bar | Icons that switch the side bar (inherited from VS Code; illustrative) |
| 3 | Side bar | Explorer, Search, Source Control, Extensions |
| 4 | Editor area | Tabs, code and diffs |
| 5 | Panel | Terminal, Problems and Output |
| 6 | Agent panel (right) | The conversation, `@` and `/`, the model picker, the microphone, and the Changes, Terminal, Artifacts and Browser icons above the message box |
| 7 | Status bar | Branch and errors; **Antigravity Settings** at the bottom right |

See the real interface in the [official editor screenshot](https://antigravity.google/assets/image/docs/editor-open-agent-manager.png) (hosted by Google) and in the screenshots of the [official IDE codelab](https://codelabs.developers.google.com/getting-started-agy-ide).

## Everyday actions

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

## Working with the Agent panel

- **Context:** type `@` in the message box to add a file, folder or terminal as context.
- **Commands:** type `/`. The official IDE codelab shows /goal, /schedule, /grill-me and /learn.
- **Models:** the free tier includes Gemini 4 Hydrogen; Gemini 4 Neon and Carbon need a paid plan.
- **Focus and new conversations:** `Ctrl+L` focuses the Agent panel and adds the selection as context; `Ctrl+Shift+L` starts a new conversation.

> [!NOTE]
> The docs list /goal and /schedule under “App and CLI”, while the official IDE codelab shows them in the IDE. Check your own slash menu.

## Artifacts and reviewing changes

```mermaid
flowchart LR
  P["Implementation plan"] -->|"Proceed"| T["Task list"]
  P -->|"Comment and resubmit"| P
  T --> D["Code changes as diffs"]
  D -->|"Accept or Reject"| W["Walkthrough"]
  W -->|"Not happy"| U["Undo changes up to this point"]
```

| Artifact or control | What you do with it |
|---|---|
| Implementation plan | Read it; comment and resubmit, or click **Proceed** |
| Task list | Follow the agent’s progress |
| Code changes (diffs) | Review the changes, then **Accept** or **Reject** |
| Walkthrough | Check what was done and verified |
| Undo changes up to this point | Roll back the agent’s work when you are not happy |

The full agent loop, including terminal approvals and browser checks, is in [Module 04](../04-Agentic-AI/README.md).

## Panels: Terminal, Problems and Output

- Open a terminal with **Terminal → New Terminal**.
- To ask the agent about an error, select the output and press `Ctrl+L`, or use **Send to Agent** from the Problems panel.
- To collect diagnostics for support, run the command **Antigravity: Download Logs for Support**.

## Agent Manager (legacy)

> [!WARNING]
> Google has announced it will remove the Agent Manager from the IDE “in an upcoming release”. Lesson P2-L07 is therefore recommended rather than essential. The standalone App is the agent-first alternative ([R13 · Introducing Google Antigravity 2.0](https://antigravity.google/blog/introducing-google-antigravity-2/)).

## The terminal

Phase 3 assumes you have never used a terminal. You will meet the terminal, PowerShell, Command Prompt (CMD), Bash and Git Bash, and the first lesson starts with “which shell am I in?”. Your first commands come from Lesson P0-L01:

| PowerShell | Alias | Git Bash | Risk |
|---|---|---|---|
| `Get-Location` | `pwd` | `pwd` | Read-only |
| `Set-Location $HOME\AntigravityAcademy` | `cd` | `cd ~/AntigravityAcademy` | Read-only |
| `Get-ChildItem` | `ls`, `dir` | `ls` | Read-only |
| `New-Item -ItemType Directory -Name lesson-01b` | `mkdir` | `mkdir lesson-01b` | Create-only |
| `New-Item -ItemType File -Path .\lesson-01b\hello.md` | — | `touch lesson-01b/hello.md` | Create-only |
| `Get-Content .\lesson-01\notes.md` | `cat` | `cat lesson-01/notes.md` | Read-only |

> [!CAUTION]
> Lesson P3-L07 covers destructive-command awareness. Until you reach it, practise only the read-only and create-only commands shown here.

## Lesson plan

### Phase 2 Interface

7 lessons, about 9 hours.

| Lesson | What you will learn | Needs first | Difficulty | Priority | Resources |
|---|---|---|---|---|---|
| **P2-L01** | Interface tour & navigation map | P1-L03 | ★☆☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R2](https://antigravity.google/docs/getting-started/) |
| **P2-L02** | Agent panel: conversations, @ context, / commands, models | P2-L01 | ★☆☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R4](https://codelabs.developers.google.com/getting-started-agy-ide) |
| **P2-L03** | Artifacts: plan, task list, walkthrough, comments | P2-L02 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R4](https://codelabs.developers.google.com/getting-started-agy-ide) |
| **P2-L04** | Reviewing diffs: Accept/Reject, Undo up to this point | P2-L03 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R4](https://codelabs.developers.google.com/getting-started-agy-ide) |
| **P2-L05** | Terminal, Problems, Output panels; “Send to Agent” | P2-L01 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P2-L06** | Source Control, Search, Command Palette, shortcuts scheme | P2-L01 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P2-L07** | Agent Manager (legacy) vs App; browser agent | P2-L03 | ★★☆☆ | <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> | [R5](https://codelabs.developers.google.com/getting-started-google-antigravity) [R13](https://antigravity.google/blog/introducing-google-antigravity-2/) |

### Phase 3 Terminal

7 lessons, about 10 hours.

| Lesson | What you will learn | Needs first | Difficulty | Priority | Resources |
|---|---|---|---|---|---|
| **P3-L01** | Terminal, PowerShell, CMD, Bash, Git Bash; which shell am I in? | P2-L05 | ★☆☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P3-L02** | Navigate & list (`cd`, `ls`, `pwd`) | P3-L01 | ★☆☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P3-L03** | Create, read, copy, move, rename files | P3-L02 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P3-L04** | Versions, installing packages, running scripts | P3-L03 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P3-L05** | Dev servers, stopping processes, ports | P3-L04 | ★★★☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P3-L06** | Errors, exit codes, flags & arguments | P3-L04 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P3-L07** | Env vars safely; destructive-command awareness | P3-L06 | ★★★☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |

<sub>Difficulty is the research’s one-to-four star scale (★☆☆☆ easiest). Priority: <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="18"> must learn, <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="18"> worth learning, <img src="../assets/icons/badge-tag-optional.svg" alt="Optional (advanced)" height="18"> advanced and optional. “Needs first” lists the prerequisite lesson. Resource IDs (R1–R21) open the source directly; R3, the changelog, applies to every lesson.</sub>

## Resources for this module

- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R2 · Get started](https://antigravity.google/docs/getting-started/) — Google. Official IDE requirements, update flow, Ctrl+L screenshot.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R4 · Getting Started with Antigravity IDE](https://codelabs.developers.google.com/getting-started-agy-ide) — Google Codelabs. Best official hands-on IDE walkthrough with screenshots. Workflows section is legacy (now skills).
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R5 · Getting Started with Google Antigravity](https://codelabs.developers.google.com/getting-started-google-antigravity) — Google Codelabs. Explains App vs IDE vs CLI. The `?hl=en` older variant is 2025 “preview” content — outdated.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R13 · Introducing Google Antigravity 2.0](https://antigravity.google/blog/introducing-google-antigravity-2/) — Google. Explains why the IDE and App split.
- <img src="../assets/icons/badge-src-not-verified.svg" alt="Not verified" height="18"> [Y2: Google Antigravity Tutorial for Beginners](https://www.youtube.com/watch?v=1Q5sWISByuw) (third-party): IDE, building an app and adding features. Check model names and menus against R4.
- <img src="../assets/icons/badge-src-not-verified.svg" alt="Not verified" height="18"> [Y3: Google Antigravity IDE Tutorial for Beginners](https://www.youtube.com/watch?v=LroJ8KEiTo4) (third-party): IDE editor and Agent Manager; that section will age out when Google removes the Agent Manager from the IDE.

## Before you move on

- [ ] I can point to the Agent panel, the editor, the panel and the status bar.
- [ ] I can add a file as context with `@` and start a new conversation.
- [ ] I know how to accept, reject or undo the agent’s changes.
- [ ] I can open a terminal and run `Get-Location`.

<p align="center">
  <a href="../01-Getting-Started/Lesson-P0-L01.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Lesson P0-L01"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="../03-Git-and-GitHub/README.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Module 03: Git and GitHub"></a>
  <br>
  <sub>Previous: <a href="../01-Getting-Started/Lesson-P0-L01.md">Lesson P0-L01</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="../03-Git-and-GitHub/README.md">Module 03: Git and GitHub</a></sub>
</p>
