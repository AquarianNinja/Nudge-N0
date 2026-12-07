# FIX · one reported problem

Follow the session protocol in CLAUDE.md.
The problem is described in my message.

1. Read `docs/module-map.md`, then locate the code with Grep.
2. Reproduce the problem with a failing test first (unit or fixture E2E) where practical. If it comes from live GitHub markup, update the DOM adapter and add a minimal synthetic fixture that mirrors the new structure.
3. Fix it minimally. Run the affected tests, then `npm test`.
4. Commit (`fix: ...`), add a log line to `docs/progress.md`, and reply in at most 3 lines: cause, fix, and how I can re-check it in Chrome.
