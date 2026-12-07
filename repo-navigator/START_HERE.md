# Start here (for you, not for Claude Code)

This kit splits the build into 19 steps plus one optional step. Each step is sized for one Claude Code session and loads only the spec files it needs. Claude Code commits after every task, so hitting a usage limit costs you at most part of one step.

## One-time setup

1. Unzip the kit. You get a `repo-navigator` folder: that is your project. `CLAUDE.md` must stay at its top level.
2. Open a terminal in `repo-navigator` and run `claude`.
3. Run `/model` and pick the model suggested for the step (table below).

## Running a step

1. Start clean: type `/clear` (or open a new session).
2. Send one line, for example: `Run prompts/P01-verify-and-decide.md`
   Type the bare path. Don't put `@` in front of it; that loads extra context.
3. Wait for the short summary (5 lines at most). Answer anything listed as an open question, then go to the next step.

If a step is too big for the usage you have left, split it: `Run prompts/P07-github-data.md, tasks 1 to 2 only.` Run the rest in the next session.

## Usage limits

- Check `/usage` before the larger steps (marked L).
- To stop safely before you hit a limit: `Run prompts/CHECKPOINT.md`
- After hitting a limit: wait for the reset, start a fresh session (not the old, long one) and send `Run prompts/RESUME.md`. It continues from the last commit and the note in `docs/progress.md`.

## Gates (Claude Code stops and waits for you)

- **After P01:** read `docs/decisions.md`. Reply `approved`, or say what to change.
- **After P11:** run `npm run build`, load `dist/` in Chrome (chrome://extensions, Developer mode, Load unpacked) and work through sections A to C of `docs/manual-test-checklist.md`. For each problem: `/clear`, then `Run prompts/FIX.md. Problem: <one problem in a sentence>`
- Sections D to H of the checklist become testable after P14, P15 and P17. Run them before P19.

## Steps

| Step | What it builds | Model | Size |
|---|---|---|---|
| P01 | Verify API facts, lock decisions (gate) | Strongest, or `opusplan` if offered | M |
| P02 | Scaffold and build pipeline | Sonnet | S |
| P03 | E2E test harness and smoke test | Sonnet | M |
| P04 | Shared types, errors, messages, settings schema | Sonnet | S |
| P05 | Storage: settings, token store, tree cache | Sonnet | M |
| P06 | GitHub API client core | Sonnet | M |
| P07 | Refs, trees, pull-request data | Sonnet | L |
| P08 | Service-worker messaging | Sonnet | S |
| P09 | Content runtime: routes and lifecycle | Sonnet | M |
| P10 | Sidebar shell | Sonnet | M |
| P11 | Tree view (gate: manual test) | Sonnet | L |
| P12 | Icons | Sonnet | M |
| P13 | Search | Sonnet | L |
| P14 | Pull-request changed-files tree | Sonnet | M |
| P15 | Options page and token handling | Sonnet | M |
| P16 | Copy path, permalink, raw/blame/history, recent files | Sonnet | S |
| P17 | Security, accessibility, performance hardening | Sonnet (strongest if stuck) | L |
| P18 | Packaging, CI, release workflow | Sonnet | S |
| P19 | Docs, acceptance sign-off, final report | Sonnet | M |
| P20 | Optional: hide generated/vendor paths | Sonnet | S |

Sizes are rough guesses. Utility prompts: `RESUME.md`, `CHECKPOINT.md`, `FIX.md`.

## Two reminders

- Don't give Claude Code the original research report. It describes Octotree's internals, and keeping those out of Claude Code's context is what makes the clean-room claim credible. Everything it needs is in `spec/`.
- `prompts/`, `spec/` and this file are build tooling. Before publishing, decide whether they stay in the public repository (the spec doubles as clean-room evidence) or go. `docs/publishing.md` will remind you.
