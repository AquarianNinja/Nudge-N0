<p align="center">
  <img src="../assets/banners/module-03.svg" width="100%" alt="Module 03: Git and GitHub. Phase 4 Git and GitHub.">
</p>

<p align="center">
  <a href="../02-Interface-Mastery/README.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Module 02: Interface Mastery"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="../04-Agentic-AI/README.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Module 04: Agentic AI"></a>
  <br>
  <sub>Previous: <a href="../02-Interface-Mastery/README.md">Module 02: Interface Mastery</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="../04-Agentic-AI/README.md">Module 04: Agentic AI</a></sub>
</p>

# Module 03: Git and GitHub

Save every version of your work, share it on GitHub, and recover safely when something goes wrong.

<p><img src="../assets/icons/badge-level-intermediate.svg" alt="Intermediate level" height="20"> <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> <kbd>10 lessons</kbd> <kbd>≈16 hours</kbd> <kbd>Phase 4 Git and GitHub</kbd></p>

> [!NOTE]
> Lessons P4-L01 to P4-L03 belong to the beginner path (the 30-day plan); the rest join in the 60-day plan.

## How a change travels

<p align="center">
  <img src="../assets/diagrams/git-four-zones.svg" width="100%" alt="How a change travels: working directory, staging area, local repository and GitHub, with git add, commit, push, fetch and pull.">
</p>

<details>
<summary><b>The same flow as a Mermaid diagram (from the research)</b></summary>

```mermaid
flowchart LR
  WD["Working directory: your edited files"] -->|"git add, or Stage +"| ST["Staging area"]
  ST -->|"git commit, or Commit"| LOC["Local repository: commit history"]
  LOC -->|"git push, or Sync"| GH[("GitHub remote origin")]
  GH -->|"git fetch"| LOC
  GH -->|"git pull = fetch + merge"| WD
```

</details>

## Words you will meet

| Word | Plain meaning |
|---|---|
| Working directory | Your edited files |
| Staging area | The changes you have picked for your next commit |
| Commit | A saved snapshot in your local history (`git commit`, or **Commit** in the IDE) |
| Local repository | The commit history on your PC |
| Remote, origin | The copy on GitHub; `origin` is its usual name |
| Push | Send your commits to GitHub (`git push`, or **Sync/Push**) |
| Fetch | Copy new commits from GitHub without changing your files |
| Pull | Fetch plus merge into your files |
| Branch | A separate line of work, for example `feature-x` |
| Pull request | A GitHub page that proposes merging one branch into another, where the changes are reviewed |
| Merge conflict | Two changes touched the same lines, so Git needs you to choose |

<sub><img src="../assets/icons/badge-src-authored.svg" alt="Authored for this guide" height="20"> Plain-language definitions written for this guide; the first rows restate the research’s Git flow.</sub>

## Do it in the IDE or in the terminal

| Task | In the IDE | In the terminal |
|---|---|---|
| See changes | Source Control view | `git status` |
| Stage / commit | “+” then Commit | `git add file` · `git commit -m "msg"` |
| Push | Sync/Push | `git push` |
| New branch | Branch picker in status bar | `git switch -c feature-x` |
| Undo agent work | “Undo changes up to this point” | `git restore file` (uncommitted) |

## Safe practice

- Use a personal sandbox repository for every exercise — never an employer or client repository.
- Check `git status` and the active branch (shown in the status bar) before important operations.
- Force-pushing, rewriting shared history and destructive resets are taught only in P4-L10, an advanced and optional lesson. Avoid them until then.

## Project 1 starts after this module

> [!TIP]
> The roadmap links Phase 4 to Project 1: a portfolio site you publish on GitHub, scheduled in week 9 alongside Phases 6 and 7. See the [Project workbook](../Projects/README.md).

## Lesson plan

### Phase 4 Git and GitHub

10 lessons, about 16 hours.

| Lesson | What you will learn | Needs first | Difficulty | Priority | Resources |
|---|---|---|---|---|---|
| **P4-L01** | Git mental model (working dir → staging → repo → GitHub) | P3-L02 | ★☆☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R17](https://git-scm.com/book/en/v2) [R18](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) |
| **P4-L02** | Sandbox repo: init/clone, status, first commit (UI + CLI) | P4-L01 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R17](https://git-scm.com/book/en/v2) [R18](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) |
| **P4-L03** | Commit messages, .gitignore, README/Markdown | P4-L02 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R17](https://git-scm.com/book/en/v2) [R18](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) |
| **P4-L04** | Push, pull, fetch; remotes & tracking | P4-L03 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R17](https://git-scm.com/book/en/v2) [R18](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) |
| **P4-L05** | Branches: create, switch, publish, compare | P4-L04 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R17](https://git-scm.com/book/en/v2) [R18](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) |
| **P4-L06** | Pull requests on GitHub; merge; delete branch safely | P4-L05 | ★★★☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R17](https://git-scm.com/book/en/v2) [R18](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) |
| **P4-L07** | Merge conflicts | P4-L06 | ★★★☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R17](https://git-scm.com/book/en/v2) [R18](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) |
| **P4-L08** | Stash, restore, revert; recovering work | P4-L07 | ★★★☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R17](https://git-scm.com/book/en/v2) [R18](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) |
| **P4-L09** | Forks/upstream, tags & releases, Issues | P4-L06 | ★★★☆ | <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> | [R17](https://git-scm.com/book/en/v2) [R18](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) |
| **P4-L10** | Reset vs revert vs rebase; orphan branches; force-push dangers | P4-L08 | ★★★★ | <img src="../assets/icons/badge-tag-optional.svg" alt="Optional (advanced)" height="20"> | [R17](https://git-scm.com/book/en/v2) [R18](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) |

<sub>Difficulty is the research’s one-to-four star scale (★☆☆☆ easiest). Priority: <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="18"> must learn, <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="18"> worth learning, <img src="../assets/icons/badge-tag-optional.svg" alt="Optional (advanced)" height="18"> advanced and optional. “Needs first” lists the prerequisite lesson. Resource IDs (R1–R21) open the source directly; R3, the changelog, applies to every lesson.</sub>

## Resources for this module

- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R16 · Git for Windows](https://git-scm.com/install/windows) — Git project. Official installer.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R17 · Pro Git book](https://git-scm.com/book/en/v2) — Git project. Authoritative free book.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R18 · GitHub Docs: Set up Git](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git) — GitHub. Official GitHub guidance.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R3 · Changelog](https://antigravity.google/docs/changelog/) — Google. Check here before trusting any tutorial.

## Before you move on

- [ ] I can explain where a change is after `git add`, `git commit` and `git push`.
- [ ] I made my first commit in a personal sandbox repository.
- [ ] I know the difference between fetch and pull.
- [ ] I check `git status` and the branch before important operations.

<p align="center">
  <a href="../02-Interface-Mastery/README.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Module 02: Interface Mastery"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="../04-Agentic-AI/README.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Module 04: Agentic AI"></a>
  <br>
  <sub>Previous: <a href="../02-Interface-Mastery/README.md">Module 02: Interface Mastery</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="../04-Agentic-AI/README.md">Module 04: Agentic AI</a></sub>
</p>
