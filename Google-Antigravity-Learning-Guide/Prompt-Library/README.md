<p align="center">
  <img src="../assets/banners/prompt-library.svg" width="100%" alt="Prompt library: prompts from the research plus labelled starter templates.">
</p>

<p align="center">
  <a href="../Projects/README.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Project workbook"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="../Cheat-Sheets/README.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Cheat sheets"></a>
  <br>
  <sub>Previous: <a href="../Projects/README.md">Project workbook</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="../Cheat-Sheets/README.md">Cheat sheets</a></sub>
</p>

# Prompt library

Ready-to-copy prompts. Section A comes straight from the research. Section B holds starter templates written for this guide and clearly labelled; they rely only on behaviour the research documents — `@` context, plans, diffs, walkthroughs and undo.

## How to use these prompts

- Copy a prompt, then replace everything in `<angle brackets>`.
- Attach files or folders with `@` in the Agent panel.
- Read the implementation plan before you click **Proceed**, review every diff, and use **Undo changes up to this point** when needed.

## Section A: prompts from the research

### A1. Read-only workspace check

From the Lesson P0-L01 exercise.

```text
List the files in this workspace and tell me the absolute and relative path of user-story.md. Do not modify anything.
```

### A2. Ask your tutor for the next lesson

From the session handover summary.

```text
Teach lesson [ID] using the 20-part structure; stop and ask before proceeding.
```

### A3. Report your status after a lesson

From the end of Lesson P0-L01.

```text
Status for [lesson ID]: understood / completed the exercise / hit an error.
Exact error text (if any):
```

## Section B: starter templates

<img src="../assets/icons/badge-src-authored.svg" alt="Authored for this guide" height="20"> Written for this guide, not taken from official Google material. Test them and adapt them.

### B1. Understand an existing repository (read-only)

**Use it when:** Before you change anything in a project you did not write.

```text
Explain this project to me as a business analyst.
Scope: @<folder>
1. What does the application do, in plain language?
2. Which folders and files matter most, and why?
3. How do I run it locally?
Constraints: read only. Do not modify, create or delete any file, and do not run any commands.
```

**How to check the result:** Compare the answer with the files in Explorer; nothing should appear under Changes.

### B2. Plan a feature from a user story

**Use it when:** Turning a user story into work the agent can do.

```text
User story: As a <role>, I want <capability> so that <benefit>.
Acceptance criteria:
- Given <context>, when <action>, then <result>.
Scope: only the files needed for this story; list them in the plan.
Constraints: keep existing behaviour unchanged; add no new dependencies without asking me.
Verification: produce an implementation plan first and wait for my comments before changing any file.
```

**How to check the result:** Read the implementation plan; comment and resubmit until every criterion is covered, then click Proceed.

### B3. Turn acceptance criteria into tests

**Use it when:** Making “done” checkable.

```text
Turn these acceptance criteria into automated tests: <paste criteria>
Scope: create or update test files only; do not change application code.
Verification: run the tests, show me the results, and list any criterion you could not test and why.
```

**How to check the result:** Every criterion maps to a test or a stated reason.

### B4. Change something without breaking anything else

**Use it when:** Enhancements to working software.

```text
Change: <describe the change>.
Before editing, list the existing features that could be affected.
Constraints: modify only <files>; preserve all other behaviour.
Verification: afterwards, re-run the existing tests (or describe how to check each affected feature) and summarise what you verified in the walkthrough.
```

**How to check the result:** Review each diff; use Undo changes up to this point if anything outside scope changed.

### B5. Debug with full error context

**Use it when:** Any error message.

```text
Problem: <what I expected> versus <what happened>.
Exact error text: <paste>
Where I saw it: <Terminal | Problems | Output | browser console>
Explain the likely cause in plain language first. Then propose the smallest fix as a plan and wait for my approval.
```

**How to check the result:** The explanation names a cause you can check before any file changes.

### B6. Review the agent’s own changes

**Use it when:** Before you accept a batch of changes.

```text
Review the changes you just made. For each changed file: what changed, why, and any risk to existing behaviour.
Flag anything outside the agreed scope. Do not make further changes.
```

**How to check the result:** The list matches what Changes shows.

### B7. Security sweep for secrets and client data

**Use it when:** Before every push to GitHub.

```text
Check this workspace for secrets or sensitive data: passwords, API keys, tokens, or real client or employer information.
Report file paths and line numbers only. Do not print the secret values and do not modify any file.
```

**How to check the result:** Nothing is changed; you fix findings yourself.

### B8. Explain code to a business analyst

**Use it when:** Reading AI-generated code (Lesson P8-L08).

```text
Explain @<file> to a business analyst: its purpose, inputs, outputs and business rules. Avoid jargon, and define any technical term you must use.
```

**How to check the result:** You can restate the business rules in your own words.

### B9. End-of-session handover

**Use it when:** Closing a session you will continue later.

```text
Summarise this session using this template so I can continue in a new conversation:
<paste the session handover summary template>
```

**How to check the result:** Paste the result at the start of your next conversation.

## Prompt checklist

- [ ] Scope stated, with files attached using `@`
- [ ] Constraints stated: what must not change
- [ ] Verification stated: plan first, tests, walkthrough
- [ ] Questions end with “Do not modify anything.”
- [ ] Errors pasted exactly, with where you saw them
- [ ] Plans and diffs reviewed before accepting

<p align="center">
  <a href="../Projects/README.md"><img src="../assets/icons/nav-previous.svg" height="40" alt="Previous: Project workbook"></a>
  <a href="../Guide.md"><img src="../assets/icons/nav-home.svg" height="40" alt="Home: Learning Command Center"></a>
  <a href="../Cheat-Sheets/README.md"><img src="../assets/icons/nav-next.svg" height="40" alt="Next: Cheat sheets"></a>
  <br>
  <sub>Previous: <a href="../Projects/README.md">Project workbook</a> &nbsp;&nbsp;|&nbsp;&nbsp; Home: <a href="../Guide.md">Learning Command Center</a> &nbsp;&nbsp;|&nbsp;&nbsp; Next: <a href="../Cheat-Sheets/README.md">Cheat sheets</a></sub>
</p>
