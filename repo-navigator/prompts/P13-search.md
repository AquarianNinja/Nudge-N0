# P13 · Search

Follow the session protocol in CLAUDE.md.
Read: `spec/05-icons-search-pr.md` (Search), `spec/04-sidebar-tree.md` (Keyboard, Accessibility).

1. An index built in O(n) from the loaded tree and extended incrementally as lazy folders load.
2. Your own fuzzy matcher: weights file names above paths and returns match ranges.
3. UI: a sticky sidebar field and a compact palette on a configurable shortcut; arrows and Enter; Escape restores focus; ranges highlighted with text nodes or `<mark>`; the lazy coverage notice.
4. Tests: ranking and ranges; coverage text; keyboard E2E; no network requests while searching. Measure per-keystroke latency on 100,000 paths and record it.

Done when: the unit checks and `test:e2e` pass.
