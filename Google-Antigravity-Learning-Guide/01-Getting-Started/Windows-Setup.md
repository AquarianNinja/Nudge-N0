<p align="center">
  <img src="../assets/banners/module-01.svg" width="100%" alt="Module 01: Getting Started.">
</p>

<p align="center">
  <a href="Platforms-IDE-App-CLI.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Which Antigravity should I use?"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="Lesson-P0-L01.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Lesson P0-L01"></a>
  <br>
  <sub>Previous: <a href="Platforms-IDE-App-CLI.md">Which Antigravity should I use?</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="Lesson-P0-L01.md">Lesson P0-L01</a></sub>
</p>

# Windows setup

Everything to install and decide before your first lesson, checked against the research of December 8, 2026.

## Check your PC

- Windows 10 (64-bit) or later; separate **x64** and **ARM64** installers. Check *Settings > System > About > System type* to see which you need.
- macOS 12 (Monterey)+ for the IDE (the App needs macOS 13+). Linux needs glibc ≥ 2.28 and glibcxx ≥ 3.4.25 (Ubuntu 20+, Debian 10+, Fedora 36+, RHEL 8+).
- Google publishes **no minimum RAM, CPU or disk figures**. Treat unofficial hardware lists with suspicion.
- An internet connection, a personal Google Account and Chrome (for browser-agent features).

> [!NOTE]
> OS-level terminal sandboxing on Windows uses process security environments on Windows 11 24H2+. On Windows 10 or older Windows 11 builds, expect the agent to ask before every terminal command. That is safer for a beginner, though slower.

## Install and onboard the IDE

```mermaid
flowchart LR
  S1["1 Download from antigravity.google"] --> S2["2 Install and sign in"]
  S2 --> S3["3 Choose review-driven development"]
  S3 --> S4["4 Extensions and command line"]
  S4 --> S5["5 Skip plugins for now"]
  S5 --> S6["6 Updates"]
```

1. **Download.** Download from **antigravity.google/download** only (check the domain is exactly `antigravity.google`). Choose *Antigravity IDE (standalone)* → x64 or ARM64.
2. **Run the installer and sign in.** When the codelab’s welcome screen appears, sign in with your **personal** Google Account and pick a theme.
3. **Choose how the agent works.** At “how do you want to use the agent”, choose **Review-driven development**. This screen also sets the terminal execution, review and JavaScript execution policies.
4. **Extensions and command line.** On the Extensions and `agy-ide` command-line screen, install only what you need.
5. **Plugins.** On the Plugins screen, skip for now.
6. **Updates.** The IDE downloads updates in the background and shows **Restart to Update** (a system-wide Windows install shows **Install Update**).

> [!WARNING]
> Download only from `antigravity.google/download`, and check that the address is exactly `antigravity.google`.

## Supporting software

| Tool | When | Why | Priority |
|---|---|---|---|
| Git for Windows 2.56.1 | Before Phase 4 (install in Phase 1) | Version control. Includes Git Bash | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="18"> |
| Google Chrome | Phase 1 | Browser agent / testing | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="18"> |
| Node.js 26 LTS (install a build released on/after Dec 9, 2026) | Phase 8 | Runs JavaScript tooling (npm) for the recommended React/TypeScript stack | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="18"> <sub>from Phase 8</sub> |
| Python | Only if you take the optional Python track | The IDE codelab examples use Python/Flask | <img src="../assets/icons/badge-tag-optional.svg" alt="Optional (advanced)" height="18"> |
| Antigravity CLI | Phase 6+ | Terminal agent | <img src="../assets/icons/badge-tag-optional.svg" alt="Optional (advanced)" height="18"> |

Git install options: the official installer from git-scm.com, or `winget install --id Git.Git -e --source winget`. Note that the winget package is not maintained by the Git for Windows project.

```powershell
winget install --id Git.Git -e --source winget
```

## Choose your plan

| Capability | Free / Google AI Plus | Google AI Pro (paid) | Google AI Ultra (paid) |
|---|---|---|---|
| **Agent quota** | “Meaningful”, refreshed weekly | High; refreshed every 5 hours up to a weekly limit | Highest; refreshed every 5 hours |
| **Models** | Gemini 4 Hydrogen | + Gemini 4 Neon, Carbon; paid third-party models | Full frontier + partner models |
| **Tab completions** | Unlimited | Unlimited | Unlimited |
| **Orchestrator (Neon)** | No | Yes | Yes |
| **AI credit overages** | No | Yes | Yes |

Google states that usage limits “are subject to modification”. Pro is described as a $20/month plan in Google’s plan-change blog. Confirm current prices on the pricing page before buying. This curriculum is designed to be completed on the free tier.

## Work laptop? Read this first

> [!IMPORTANT]
> The research recommends a personal device for this course.

- **Prefer a personal device.** If you must use a work laptop, ask IT first. Installers, winget and especially the CLI’s `irm … | iex` script may be blocked by software-install or PowerShell policies, and some installs need admin rights.
- **Proxies/firewalls:** sign-in can time out behind corporate proxies. Google fixed exactly this in the *App* (v2.39.0: Windows sign-in ignored OS proxy settings). No equivalent IDE fix is documented, so involve IT rather than changing network settings yourself.
- **Accounts:** a Workspace (employer) login only gets a limited “Antigravity Starter Quota”, which cannot be upgraded through Workspace. Use a personal Google Account and a personal GitHub account.
- **Data:** never open employer or client repositories or documents in learning workspaces. Agents read whatever is in the open folder.
- Avoid OneDrive-synced folders for projects. Use `C:\Users\<you>\AntigravityAcademy\`.

## Create your learning folder

The research recommends a dedicated folder outside OneDrive: `C:\Users\<you>\AntigravityAcademy\`. You create it step by step in [Lesson P0-L01](Lesson-P0-L01.md).

## Sources for this page

- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R1 · Download](https://antigravity.google/download) — Google. The only safe installer source.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R2 · Get started](https://antigravity.google/docs/getting-started/) — Google. Official IDE requirements, update flow, Ctrl+L screenshot.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R4 · Getting Started with Antigravity IDE](https://codelabs.developers.google.com/getting-started-agy-ide) — Google Codelabs. Best official hands-on IDE walkthrough with screenshots. Workflows section is legacy (now skills).
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R7 · Plans](https://antigravity.google/docs/plans/) — Google. What is free vs paid.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R15 · Pricing](https://antigravity.google/pricing/) — Google. Confirm prices before buying.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R16 · Git for Windows](https://git-scm.com/install/windows) — Git project. Official installer.
- <img src="../assets/icons/badge-src-not-verified.svg" alt="Not verified" height="18"> [Y4: How to Download & Install Google Antigravity IDE in 2026](https://www.youtube.com/watch?v=XIJO_grI5Ms) (third-party video). Use it with R2; installer screens may differ.

<p align="center">
  <a href="Platforms-IDE-App-CLI.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Which Antigravity should I use?"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="Lesson-P0-L01.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Lesson P0-L01"></a>
  <br>
  <sub>Previous: <a href="Platforms-IDE-App-CLI.md">Which Antigravity should I use?</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="Lesson-P0-L01.md">Lesson P0-L01</a></sub>
</p>
