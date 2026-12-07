# RESUME · continue an interrupted step

Follow the session protocol in CLAUDE.md.

1. Read `docs/progress.md`. Run `git status --short` and `git log --oneline -8`.
2. Find the step in progress and its next task. Read that step's prompt file and only the files it lists.
3. Don't redo committed tasks. If there are uncommitted changes, run `typecheck` and the affected tests: finish the change if it's close, otherwise commit it as WIP and note what's left.
4. Continue from the next task to the end of that step, then finish as the protocol says.
