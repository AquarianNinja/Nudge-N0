<p align="center">
  <img src="../assets/banners/module-07.svg" width="100%" alt="Module 07: Application Development. Phases 8, 9 and 10.">
</p>

<p align="center">
  <a href="../06-MCP-and-Integrations/README.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Module 06: MCP and Integrations"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="../08-Advanced-Workflows/README.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Module 08: Advanced Workflows"></a>
  <br>
  <sub>Previous: <a href="../06-MCP-and-Integrations/README.md">Module 06: MCP and Integrations</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="../08-Advanced-Workflows/README.md">Module 08: Advanced Workflows</a></sub>
</p>

# Module 07: Application Development

Build real web applications, debug them methodically, then deploy and secure them.

<p><img src="../assets/icons/badge-level-advanced.svg" alt="Advanced level" height="20"> <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> <kbd>18 lessons</kbd> <kbd>≈36 hours</kbd> <kbd>Phases 8, 9 and 10</kbd></p>

```mermaid
flowchart LR
  subgraph BUILD["Phase 8: Build"]
    B1["HTML, CSS, JS"] --> B2["TypeScript and React"] --> B3["Backend and APIs"] --> B4["Databases"] --> B5["Auth and roles"]
  end
  subgraph DEBUG["Phase 9: Debug"]
    D1["Read the error"] --> D2["Follow the decision tree"]
  end
  subgraph SHIP["Phase 10: Deploy and secure"]
    S1["GitHub Pages"] --> S2["Vercel, Netlify or Firebase"] --> S3["GitHub Actions CI"]
  end
  BUILD --> DEBUG --> SHIP
```

## The recommended stack

- The research’s order: HTML, CSS and JavaScript → TypeScript and React → backend and APIs → database → authentication → testing and accessibility.
- Lesson P8-L02 uses TypeScript and React with Vite, run by Node.js 26 LTS. Install a Node.js build released on or after December 9, 2026.
- Python is optional: the IDE codelab examples use Python and Flask.
- Learn one coherent stack first; alternatives come later.

## Phase 8: Build

8 lessons, about 16 hours.

| Lesson | What you will learn | Needs first | Difficulty | Priority | Resources |
|---|---|---|---|---|---|
| **P8-L01** | HTML, CSS, JavaScript | P7-L03 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R6](https://codelabs.developers.google.cn/building-with-google-antigravity) [R19](https://nodejs.org/en/blog) |
| **P8-L02** | TypeScript & React (Vite) | P8-L01 | ★★★☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R6](https://codelabs.developers.google.cn/building-with-google-antigravity) |
| **P8-L03** | UI components, responsive & accessible design | P8-L02 | ★★★☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R6](https://codelabs.developers.google.cn/building-with-google-antigravity) |
| **P8-L04** | Backend & APIs | P8-L02 | ★★★☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R6](https://codelabs.developers.google.cn/building-with-google-antigravity) |
| **P8-L05** | Databases | P8-L04 | ★★★☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R6](https://codelabs.developers.google.cn/building-with-google-antigravity) |
| **P8-L06** | Authentication & roles | P8-L05 | ★★★★ | <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> | [R6](https://codelabs.developers.google.cn/building-with-google-antigravity) |
| **P8-L07** | Testing, logging, error handling | P8-L04 | ★★★☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R6](https://codelabs.developers.google.cn/building-with-google-antigravity) |
| **P8-L08** | Reading AI-generated code | P8-L02 | ★★★☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R6](https://codelabs.developers.google.cn/building-with-google-antigravity) |

> [!TIP]
> Lesson P8-L08 teaches you to read AI-generated code you did not write — the core of supervising an agent.

## Phase 9: Debug

4 lessons, about 8 hours.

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

| Lesson | What you will learn | Needs first | Difficulty | Priority | Resources |
|---|---|---|---|---|---|
| **P9-L01** | Reading errors; the decision tree | P8-L07 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P9-L02** | npm/build/runtime/browser-console errors | P9-L01 | ★★★☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P9-L03** | Git, port, env-var, path errors | P9-L01 | ★★★☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P9-L04** | Agent failures, quota limits; error-context prompts | P9-L01 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |

More fixes are in [Troubleshooting](../Troubleshooting/README.md).

## Phase 10: Deploy and secure

6 lessons, about 12 hours.

- GitHub Pages comes first (essential), then Vercel, Netlify or Firebase, and continuous integration with GitHub Actions (recommended).
- Secrets, API keys, privacy and protecting client data are essential (P10-L05).
- Domains, DNS, HTTPS, monitoring, rollback and costs follow (P10-L06).

| Lesson | What you will learn | Needs first | Difficulty | Priority | Resources |
|---|---|---|---|---|---|
| **P10-L01** | Dev vs prod builds; hosting options compared | P9-L02 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P10-L02** | GitHub Pages deployment | P10-L01 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P10-L03** | Vercel / Netlify / Firebase | P10-L02 | ★★★☆ | <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> | — |
| **P10-L04** | GitHub Actions CI | P10-L02 | ★★★☆ | <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> | — |
| **P10-L05** | Secrets, API keys, privacy; protecting client data | P10-L01 | ★★★☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | — |
| **P10-L06** | Domains/DNS/HTTPS, monitoring, rollback, costs | P10-L03 | ★★★☆ | <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="20"> | — |

<sub>Difficulty is the research’s one-to-four star scale (★☆☆☆ easiest). Priority: <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="18"> must learn, <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="18"> worth learning, <img src="../assets/icons/badge-tag-optional.svg" alt="Optional (advanced)" height="18"> advanced and optional. “Needs first” lists the prerequisite lesson. Resource IDs (R1–R21) open the source directly; R3, the changelog, applies to every lesson.</sub>

## Security habits from the research

- Never place employer or client files, passwords or API keys in learning folders.
- Agents read whatever is in the open folder, so keep workspaces small and fictional.
- Use personal Google and GitHub accounts.

## Resources for this module

- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R6 · Building with Google Antigravity](https://codelabs.developers.google.cn/building-with-google-antigravity) — Google Codelabs. Bridge into projects.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R19 · Node.js blog/releases](https://nodejs.org/en/blog) — OpenJS. Choose the LTS build released after the Dec 9 security fix.
- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R3 · Changelog](https://antigravity.google/docs/changelog/) — Google. Check here before trusting any tutorial.

## Before you move on

- [ ] I can name what each layer of the stack does.
- [ ] I can read an AI-generated file and explain it.
- [ ] I follow the decision tree before asking the agent to fix something.
- [ ] I deployed a small site to GitHub Pages without exposing secrets.

<p align="center">
  <a href="../06-MCP-and-Integrations/README.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Module 06: MCP and Integrations"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="../08-Advanced-Workflows/README.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Module 08: Advanced Workflows"></a>
  <br>
  <sub>Previous: <a href="../06-MCP-and-Integrations/README.md">Module 06: MCP and Integrations</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="../08-Advanced-Workflows/README.md">Module 08: Advanced Workflows</a></sub>
</p>
