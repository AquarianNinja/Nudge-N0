# P11 · Tree view

Follow the session protocol in CLAUDE.md.
Read: `spec/04-sidebar-tree.md`, `docs/decisions.md` (D6), `docs/manual-test-checklist.md` (sections A to C).

1. View model: flatten the visible nodes of the domain tree; expand and collapse without rebuilding everything; lazy folders call `GET_DIRECTORY_TREE` with per-folder loading, error and retry.
2. Virtualized rendering per D6. Rows are real anchors with GitHub URLs built with per-segment encoding; modifier and middle clicks stay native.
3. ARIA tree and keyboard model: roving tabindex, arrows, Home/End, Enter, type-ahead, and `aria-level`, `aria-setsize`, `aria-posinset` on rendered rows.
4. Current-file highlight, the reveal action and the auto-reveal setting; expansion and scroll position persisted per repository and ref across full loads; the dot-file setting; the lazy-mode banner.
5. Tests: unit (view model, URL encoding); E2E (a complete tree renders, a lazy folder expands, keyboard-only traversal, reveal); an axe check. Record first-render and expand timings in `docs/performance.md`.
6. Adjust sections A to C of the checklist if the UI differs from them.

Gate: end your reply by asking me to run sections A to C of `docs/manual-test-checklist.md` in real Chrome, then wait. I will report problems one at a time with `prompts/FIX.md`.
