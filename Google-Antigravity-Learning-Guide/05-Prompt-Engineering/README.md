<p align="center">
  <img src="../assets/banners/module-05.svg" width="100%" alt="Module 05: Prompt Engineering. Phase 7 Prompting.">
</p>

<p align="center">
  <a href="../04-Agentic-AI/README.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Module 04: Agentic AI"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="../06-MCP-and-Integrations/README.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Module 06: MCP and Integrations"></a>
  <br>
  <sub>Previous: <a href="../04-Agentic-AI/README.md">Module 04: Agentic AI</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="../06-MCP-and-Integrations/README.md">Module 06: MCP and Integrations</a></sub>
</p>

# Module 05: Prompt Engineering

Turn your business-analysis skills into instructions an agent can follow — and that you can check.

<p><img src="../assets/icons/badge-level-intermediate.svg" alt="Intermediate level" height="20"> <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> <kbd>5 lessons</kbd> <kbd>≈8 hours</kbd> <kbd>Phase 7 Prompting</kbd></p>

## Your business-analysis skills are the advantage

```mermaid
flowchart LR
  R["Requirements"] --> T["Technical tasks"]
  U["User stories"] --> B["App behaviours"]
  A["Acceptance criteria"] --> X["Tests"]
  X --> G["Regression guarding"]
  T --> L["Your prompt library"]
  B --> L
  G --> L
```

The research’s Phase 7 turns requirements into tasks, user stories into behaviours and acceptance criteria into tests, guards against regressions, and ends with your own prompt library.

## Anatomy of a good agent prompt

The research’s agent loop starts with a prompt that states the **scope**, the **constraints** and the **verification**.

| Part | What to write | Example |
|---|---|---|
| Scope | Which feature or files; attach them with `@` | “Only change @lesson-01/notes.md.” |
| Constraints | What must not change | “Do not modify any other file.” |
| Verification | How you will check the result | “Show me the implementation plan before changing anything.” |

<sub><img src="../assets/icons/badge-src-authored.svg" alt="Authored for this guide" height="20"> The examples were written for this guide.</sub>

For questions where nothing should change, end with **“Do not modify anything.”** — a habit from Lesson P0-L01.

## Weak versus strong

<img src="../assets/icons/badge-src-authored.svg" alt="Authored for this guide" height="20">

```text
Weak:   Fix my app.

Strong: The Save button on the task form does nothing.
        Scope: @src/TaskForm.tsx only.
        Constraints: do not change any other file; keep existing behaviour.
        Verification: explain the cause first, then show me an implementation
        plan and wait for my approval before changing anything.
```

## Giving the agent an error

- Paste the **exact error text** and say **where you saw it**: Terminal, Problems, Output or the browser console.
- Select the output and press `Ctrl+L`, or use **Send to Agent** from the Problems panel.
- If the conversation has grown very long, start a new conversation with a short summary.

## Lesson plan

### Phase 7 Prompting

5 lessons, about 8 hours.

| Lesson | What you will learn | Needs first | Difficulty | Priority | Resources |
|---|---|---|---|---|---|
| **P7-L01** | BA artefacts → agent instructions | P6-L02 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R11](https://antigravity.google/docs/learn/prompting/) |
| **P7-L02** | Acceptance criteria → tests; regression guarding | P7-L01 | ★★★☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R11](https://antigravity.google/docs/learn/prompting/) |
| **P7-L03** | Prompts: understand repo, build, enhance, refactor | P7-L01 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R11](https://antigravity.google/docs/learn/prompting/) |
| **P7-L04** | Prompts: debug, review, security, performance | P7-L03 | ★★★☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R11](https://antigravity.google/docs/learn/prompting/) |
| **P7-L05** | Personal prompt library | P7-L04 | ★★☆☆ | <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="20"> | [R11](https://antigravity.google/docs/learn/prompting/) |

<sub>Difficulty is the research’s one-to-four star scale (★☆☆☆ easiest). Priority: <img src="../assets/icons/badge-tag-essential.svg" alt="Essential" height="18"> must learn, <img src="../assets/icons/badge-tag-recommended.svg" alt="Recommended" height="18"> worth learning, <img src="../assets/icons/badge-tag-optional.svg" alt="Optional (advanced)" height="18"> advanced and optional. “Needs first” lists the prerequisite lesson. Resource IDs (R1–R21) open the source directly; R3, the changelog, applies to every lesson.</sub>

## Resources for this module

- <img src="../assets/icons/badge-src-official.svg" alt="Official source" height="18"> [R11 · Learn: Prompting](https://antigravity.google/docs/learn/prompting/) · [How agents work](https://antigravity.google/docs/learn/how-agents-work/) · [Verification & guardrails](https://antigravity.google/docs/learn/verification-and-guardrails/) — Google. Official teaching material, ideal for BAs.

## Build your own library

The [Prompt library](../Prompt-Library/README.md) holds the prompts from the research, plus starter templates for every situation above.

## Before you move on

- [ ] My prompts state scope, constraints and verification.
- [ ] I can turn a user story with acceptance criteria into a prompt.
- [ ] I paste exact error text and say where I saw it.
- [ ] I started my own prompt library.

<p align="center">
  <a href="../04-Agentic-AI/README.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Module 04: Agentic AI"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="../06-MCP-and-Integrations/README.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Module 06: MCP and Integrations"></a>
  <br>
  <sub>Previous: <a href="../04-Agentic-AI/README.md">Module 04: Agentic AI</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="../06-MCP-and-Integrations/README.md">Module 06: MCP and Integrations</a></sub>
</p>
