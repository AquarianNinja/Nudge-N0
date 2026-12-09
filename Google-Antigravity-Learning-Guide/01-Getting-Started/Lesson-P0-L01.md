<p align="center">
  <img src="../assets/banners/module-01.svg" width="100%" alt="Module 01: Getting Started.">
</p>

<p align="center">
  <a href="Windows-Setup.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Windows setup"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="../02-Interface-Mastery/README.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Module 02: Interface Mastery"></a>
  <br>
  <sub>Previous: <a href="Windows-Setup.md">Windows setup</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="../02-Interface-Mastery/README.md">Module 02: Interface Mastery</a></sub>
</p>

# Lesson P0-L01: Files, folders and paths, and your first workspace

<p><img src="../assets/icons/badge-level-beginner.svg" alt="Beginner level" height="20"> <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> <kbd>Difficulty ★☆☆☆</kbd> <kbd>Needs first: none</kbd> <kbd>Phase 0</kbd></p>

> [!NOTE]
> This is the one lesson the research wrote in full. It follows the curriculum’s 20-part lesson structure.

### 1. What you are going to learn

What files, folders and paths are; the difference between absolute and relative paths; and how to create a safe learning folder and open it as a *workspace* in the Antigravity IDE.

### 2. Why it matters

An AI agent only sees and changes what is inside the folder you open. Opening the wrong folder — for example your whole Documents folder, or a client project — is the most common beginner risk.

### 3. In plain words

A **file** is one document (`notes.md`). A **folder**, also called a *directory*, is a container for files and other folders. A **path** is the address of a file. A **workspace** is the folder you tell Antigravity to work in.

### 4. A business analogy

Think of a SharePoint site. The site is the workspace, libraries are folders, and documents are files. A full URL to a document is an *absolute path*. “Go to the Requirements library, then the v2 folder”, from where you already are, is a *relative path*.

### 5. The technical explanation

On Windows an absolute path starts at a drive: `C:\Users\Asha\AntigravityAcademy\lesson-01\notes.md`. A relative path starts from the **current working directory** (the folder your terminal is “standing in”): `lesson-01\notes.md`, or `..\` for “one folder up”. Windows uses `\`; macOS and Linux use `/` and start at `/` (for example `/Users/asha/...`). The shortcut `~` means your home folder in Git Bash, macOS and Linux, and PowerShell also accepts `~`.

### 6. Visual

```mermaid
flowchart TD
  C["C:#92;"] --> U["Users"] --> Y["#lt;you#gt;"] --> A["AntigravityAcademy (workspace root)"]
  A --> L1["lesson-01"] --> N["notes.md"]
  A --> L2["lesson-02"]
```

### 7. Where to find things

- **Windows File Explorer** → `C:\Users\<you>`
- **Antigravity IDE** → open a local folder → the **Explorer** side bar
- **Terminal** → **New Terminal**

<p align="center">
  <img src="../assets/illustrations/ide-layout-annotated.svg" width="100%" alt="Illustrative Antigravity IDE layout with seven numbered areas; not an official screenshot.">
</p>
<p align="center"><img src="../assets/icons/badge-src-illustrative.svg" alt="Illustrative" height="18"> <sub>The IDE’s areas, drawn from the research’s description. Details are in <a href="../02-Interface-Mastery/README.md">Module 02</a>.</sub></p>

### 8. Step by step in the interface

1. Open **File Explorer** and go to `C:\Users\<you>`. Avoid OneDrive-synced Documents or Desktop folders.
2. Right-click → **New** → **Folder** and name it `AntigravityAcademy`. Inside it, create `lesson-01`.
   > **You should see:** `C:\Users\<you>\AntigravityAcademy\lesson-01`
3. Click the address bar in File Explorer. The absolute path appears; copy it into a notes file for reference.
4. Launch the **Antigravity IDE** and open a local folder. This is the codelab’s first step; in VS Code-derived editors it is in the **File** menu as *Open Folder…*. Select `AntigravityAcademy`.
   > **You should see:** the folder name at the top of the Explorer side bar, and the Agent panel on the right. If the panel is hidden, click **Toggle Agent** or press `Ctrl+L`.
5. If you are asked whether you trust the folder’s authors, choose to trust **only** folders you created yourself.
6. In Explorer, hover over the folder name, use the **New File** icon to create `lesson-01\notes.md`, type “My first workspace”, and save with `Ctrl+S`.

### 9. The same in the terminal (PowerShell)

Open **Terminal → New Terminal**, then run:

```powershell
Get-Location
Set-Location $HOME\AntigravityAcademy
Get-ChildItem
New-Item -ItemType Directory -Name lesson-01b
New-Item -ItemType File -Path .\lesson-01b\hello.md
Get-Content .\lesson-01\notes.md
```

<details>
<summary><b>Git Bash equivalents</b></summary>

```bash
pwd
cd ~/AntigravityAcademy
ls
mkdir lesson-01b
touch lesson-01b/hello.md
cat lesson-01/notes.md
```

</details>

### 10. What each command does

| PowerShell command | Alias | What it does | Git Bash | Risk |
|---|---|---|---|---|
| `Get-Location` | `pwd` | Shows the current working directory | `pwd` | Read-only |
| `Set-Location $HOME\AntigravityAcademy` | `cd` | Moves into a folder; `$HOME` means your user folder | `cd ~/AntigravityAcademy` | Read-only |
| `Get-ChildItem` | `ls`, `dir` | Lists what is inside the current folder | `ls` | Read-only |
| `New-Item -ItemType Directory -Name lesson-01b` | `mkdir` | Creates a folder | `mkdir lesson-01b` | Create-only |
| `New-Item -ItemType File -Path .\lesson-01b\hello.md` | — | Creates an empty file | `touch lesson-01b/hello.md` | Create-only |
| `Get-Content .\lesson-01\notes.md` | `cat` | Prints a file’s text | `cat lesson-01/notes.md` | Read-only |

All of these commands are **read-only or create-only**, so they are safe to practise.

### 11. Expected output

`Get-Location` prints a “Path” header followed by `C:\Users\<you>\AntigravityAcademy`. `Get-ChildItem` lists `lesson-01` and `lesson-01b`, with “Mode” values starting with `d` (directory). The new files appear in the IDE Explorer automatically.

### 12. Official documentation

- [R2 · Get started](https://antigravity.google/docs/getting-started/): IDE navigation.
- [R4 · Getting Started with Antigravity IDE](https://codelabs.developers.google.com/getting-started-agy-ide): section 4, “Antigravity IDE Interface”.

### 13. Video

No verified video covers file paths for this exact IDE version. <img src="../assets/icons/badge-src-not-verified.svg" alt="Not verified" height="18"> [Y4](https://www.youtube.com/watch?v=XIJO_grI5Ms), an IDE install walkthrough, is optional context; check its upload date and interface first.

### 14. Exercise

Create `lesson-01\requirements\` and write `user-story.md` with a fictional story (“As a café owner I want…”). Then ask the agent in the Agent panel:

```text
List the files in this workspace and tell me the absolute and relative path of user-story.md. Do not modify anything.
```

Compare the agent’s answer with your own.

### 15. Common mistakes

- Opening `C:\Users\<you>` or Documents as the workspace — too broad.
- Spaces or special characters in folder names; use `kebab-case`.
- Confusing the terminal’s current folder with the folder open in Explorer.
- Saving inside OneDrive.

### 16. Troubleshooting

- **“Cannot find path”:** run `Get-Location` to check where you are, then use a full path.
- **The terminal opens in the wrong folder:** reopen the workspace, then open a new terminal.
- **The Agent panel is missing:** click **Toggle Agent** or press `Ctrl+L`.
- **Sign-in fails on a work laptop:** see the [work laptop advice](Windows-Setup.md#work-laptop-read-this-first).

### 17. Security

Only open folders that contain fictional data. Never place employer or client files, passwords or API keys in `AntigravityAcademy`. Adding “Do not modify anything” to questions is a habit worth keeping.

### 18. Knowledge check

1. Is `..\lesson-02` absolute or relative?
2. What does the agent see when you open `AntigravityAcademy`?
3. Which command shows your current folder in PowerShell?
4. Why avoid opening your whole user folder?

<details>
<summary><b>Check your answers</b></summary>

1. **Relative.** It starts from your current folder; an absolute path starts at a drive such as `C:\` (part 5).
2. **Only what is inside `AntigravityAcademy`.** An agent only sees and changes what is inside the folder you open (part 2).
3. **`Get-Location`**, alias `pwd` (part 10).
4. **It is too broad.** The agent would see everything in it, including things that do not belong in a learning workspace (parts 2 and 15).

<sub>Answers are taken from this lesson’s own text.</sub>

</details>

### 19. Summary

Files live in folders. Paths are addresses: absolute paths start from the drive, relative paths start from where you stand. The workspace defines the agent’s world, so keep it small, personal and fictional.

### 20. Cheat sheet

| Do this | PowerShell | Git Bash |
|---|---|---|
| Where am I? | `Get-Location` | `pwd` |
| Move into a folder | `Set-Location` | `cd` |
| List contents | `Get-ChildItem` | `ls` |
| Make a folder | `New-Item -ItemType Directory` | `mkdir` |
| Make a file | `New-Item -ItemType File` | `touch` |
| Read a file | `Get-Content` | `cat` |

In the IDE: `Ctrl+L` opens the Agent panel, **Toggle Agent** shows or hides it, and **Terminal → New Terminal** opens a terminal.

## Before Lesson P0-L02

Have you understood this, completed the exercise, or hit an error? Reply to your tutor with your status, and paste the exact error text if there is one. Record the lesson in your [progress tracker](../START-HERE.md#progress-tracker).

<p align="center">
  <a href="Windows-Setup.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Windows setup"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="../02-Interface-Mastery/README.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Module 02: Interface Mastery"></a>
  <br>
  <sub>Previous: <a href="Windows-Setup.md">Windows setup</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="../02-Interface-Mastery/README.md">Module 02: Interface Mastery</a></sub>
</p>
