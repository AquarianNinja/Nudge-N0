# P10 · Sidebar shell

Follow the session protocol in CLAUDE.md.
Read: `spec/04-sidebar-tree.md` (Sidebar and tree UI, Keyboard, Theming), `docs/decisions.md` (D2, D8).

1. A sidebar feature module: shadow-root host; docking that offsets page content without covering GitHub's controls; open and collapse; a resize handle that works with pointer and keyboard; width and open state persisted through settings.
2. Header: repository and resolved ref (via `RESOLVE_REF`); indicators for lazy mode, rate limit and auth (via `GET_STATUS`).
3. States: loading, empty, error with retry, partial coverage, each announced through an `aria-live` region.
4. Theming with Primer custom properties and the extension's own fallbacks; follows theme changes without reload.
5. The toggle shortcut per D8, ignored while typing.
6. E2E: exactly one sidebar; toggle; resize persists across reload; theme switch; usable at a narrow width.

Done when: the unit checks and `test:e2e` pass.
