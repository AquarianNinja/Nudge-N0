<p align="center">
  <img src="assets/banners/upload-guide.svg" width="100%" alt="Publish this guide on GitHub: upload, commit, then check every link and image.">
</p>

<p align="center">
  <a href="README.md"><img src="assets/icons/nav-previous.svg" height="40" alt="Previous: Repository home"></a>
  <a href="Guide.md"><img src="assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="START-HERE.md"><img src="assets/icons/nav-next.svg" height="40" alt="Next: Start here"></a>
  <br>
  <sub>Previous: <a href="README.md">Repository home</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="START-HERE.md">Start here</a></sub>
</p>

# Publish this guide on GitHub

Put the whole package into a GitHub repository, check that every link and picture works, and keep it up to date — no coding needed.

> [!IMPORTANT]
> These steps describe GitHub’s website and Windows File Explorer from general knowledge. They are not part of the Antigravity research and were not re-checked live while building this package. If a button name differs slightly, choose the closest match.

<p align="center">
  <img src="assets/illustrations/github-upload-flow.svg" width="100%" alt="Illustrative flow of ten steps to publish the guide on GitHub.">
</p>

## Before you start

- The package contains **92 files** in **17 folders**. The largest file is **Guide.md (46 KB)**, far below GitHub’s browser upload limit.
- It has no hidden files and no empty folders, so nothing is lost on the way.
- Decide where the guide will live:

```mermaid
flowchart TD
  Q{"Where should the guide live?"} -->|"Its own new repository (recommended)"| N["Upload the folder contents to the repository root"]
  Q -->|"Inside an existing repository"| E["Upload the whole folder, so it stays self-contained"]
  N --> R["README.md becomes the repository home page"]
  E --> L["Links still work; open the folder to see README.md"]
```

## Step 1: Download and extract the ZIP

1. Download **Google-Antigravity-Learning-Guide.zip**.
2. In File Explorer, right-click the ZIP and choose **Extract All…**, pick a location, then click **Extract**.
3. Open the extracted folder **Google-Antigravity-Learning-Guide**.

> **You should see:** README.md, Guide.md, START-HERE.md, GITHUB-UPLOAD-GUIDE.md, VALIDATION-REPORT.md and the folders `assets`, `01-Getting-Started` to `08-Advanced-Workflows`, `Projects`, `Prompt-Library`, `Cheat-Sheets`, `Troubleshooting` and `References`. If you only see one folder with the same name, open it.

## Step 2: Sign in to GitHub

Go to [github.com](https://github.com/) and sign in. Your account already exists.

## Step 3: Create a repository, or open an existing one

**New repository (recommended)**

1. Open [github.com/new](https://github.com/new), or click **+** at the top right and choose **New repository**.
2. Name it, for example `google-antigravity-learning-guide`.
3. Choose **Private** (only you can see it) or **Public** (anyone can read it).
4. Leave the option to add a README switched off: the package brings its own. If you already added one, uploading the package’s README.md replaces it.
5. Click **Create repository**.

**Existing repository**

Open it, then decide: upload into the root (your current README.md will be replaced) or upload the whole guide folder so it stays separate (recommended).

## Step 4: Open the upload page

- **Empty new repository:** in the *Quick setup* box, click the link **uploading an existing file**.
- **Repository that already has files:** click **Add file**, then **Upload files**.
- **Into a subfolder of an existing repository:** open that folder first, then **Add file** → **Upload files**.

## Step 5: Upload everything, keeping the folders

<p align="center">
  <img src="assets/illustrations/github-select-contents.svg" width="100%" alt="Illustrative comparison: drag the contents of the folder for a new repository; dragging the outer folder nests everything one level deeper.">
</p>

1. In File Explorer, open the extracted **Google-Antigravity-Learning-Guide** folder.
2. Press **Ctrl+A** to select everything inside it.
3. Drag the selection onto GitHub’s upload area. Drag and drop keeps the folders; the *choose your files* button picks individual files, so use dragging.
4. Wait until the list of files stops growing.

For an existing repository where the guide should stay separate, drag the **Google-Antigravity-Learning-Guide** folder itself instead.

## Step 6: Commit the changes

1. Scroll down to **Commit changes**.
2. Type a message, for example `Add Google Antigravity learning guide`.
3. Keep **Commit directly to the main branch** selected.
4. Click **Commit changes** and wait for the repository page to load.

## Step 7: Open README.md and Guide.md

- The repository home page shows **README.md** automatically, because it sits at the root.
- Click **Guide.md** to open the Learning Command Center.

## Step 8: Check navigation, pictures and links

- [ ] Banners, cards and badges appear on README.md and Guide.md.
- [ ] Module cards open their module pages.
- [ ] Previous, Home and Next work at the top and bottom of every page.
- [ ] The tab links at the top of Guide.md jump to their sections.
- [ ] Mermaid diagrams appear as diagrams, not as code.
- [ ] Sections marked with a small triangle expand when clicked.
- [ ] External links open the original sources.
- [ ] Optional: switch GitHub between light and dark themes (your profile picture → **Settings** → **Appearance**) and look again. Graphics carry their own dark glass background, so they read in both.

The [validation report](VALIDATION-REPORT.md) lists every check that was run before packaging.

## Step 9: Update a module later

- **Edit in the browser:** open the file, click the pencil icon (**Edit this file**), make the change, click **Commit changes…**, type a message and confirm.
- **Replace a file:** open the folder that holds it, click **Add file** → **Upload files**, drag in the new version with exactly the same name, then commit. GitHub replaces the old file.
- **Use Google Antigravity:** see the last section of this page.

## Step 10: Recover a previous version

GitHub keeps every commit, so nothing you commit is lost.

1. Open the file and click **History**.
2. Open the commit from before the change and view the file as it was then.
3. Copy that content, open the current file, edit, paste, and commit with a message such as `Restore Guide.md`.

With Git, `git revert <commit-id>` creates a new commit that undoes an earlier one without rewriting history (Lesson P4-L08). Avoid force-pushing and destructive resets on shared history (Lesson P4-L10).

## Using Google Antigravity instead of the website

You need Git for Windows (Lesson P1-L02) and your Git identity set up (Lesson P1-L04).

```mermaid
flowchart LR
  A["Create an empty repository on GitHub"] --> B["Clone it to your PC"]
  B --> C["Copy the guide files into it"]
  C --> D["Open the folder in the Antigravity IDE"]
  D --> E["Stage, commit, then push"]
```

1. Create an empty repository on GitHub (Step 3) and copy its **HTTPS** address.
2. Clone it in PowerShell. `git clone` is a standard Git command:

```powershell
Set-Location $HOME\AntigravityAcademy
git clone https://github.com/<your-username>/<repository-name>.git
```

3. In File Explorer, copy everything **inside** the extracted guide folder into the cloned folder.
4. In the Antigravity IDE, open the cloned folder as a local folder.
5. In the **Source Control** view, click **+** to stage the changes, type a message, click **Commit**, then **Sync/Push**. The terminal equivalent:

```powershell
git status
git add .
git commit -m "Add Google Antigravity learning guide"
git push
```

6. If a GitHub sign-in window appears, complete it in your browser.

<img src="assets/icons/badge-src-authored.svg" alt="Authored for this guide" height="18"> You can also ask the agent to do it while you approve each step:

```text
Run git status, then stage all files, commit with the message "Add Google Antigravity learning guide" and push to origin. Show me each command and wait for my approval before running it.
```

## Troubleshooting

| What you see | Likely cause | What to do |
|---|---|---|
| Banners, cards or badges do not appear | The `assets` folder is missing or sits at a different level from README.md | Open the repository root: `assets` must sit next to README.md. Upload the `assets` folder again if needed |
| The repository home page shows no README | The outer folder was dragged, so everything sits one level deeper | For a new repository, the simplest fix is to create a fresh repository and upload the folder contents (Step 5) |
| A link opens a page saying the file was not found | A file or folder name was changed | Keep the original names exactly; links are case-sensitive |
| A diagram shows as code instead of a picture | The code block lost its `mermaid` label during an edit | Make sure the block starts with three backticks followed by `mermaid` |
| GitHub says there are too many files | The browser upload batch is too large | Upload in two rounds: first the `assets` folder, then everything else |
| A push from Antigravity is rejected | GitHub has a commit you do not have locally (for example a README created on the website) | Run `git pull`, then `git push` again |

<p align="center">
  <a href="README.md"><img src="assets/icons/nav-previous.svg" height="40" alt="Previous: Repository home"></a>
  <a href="Guide.md"><img src="assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="START-HERE.md"><img src="assets/icons/nav-next.svg" height="40" alt="Next: Start here"></a>
  <br>
  <sub>Previous: <a href="README.md">Repository home</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="START-HERE.md">Start here</a></sub>
</p>
