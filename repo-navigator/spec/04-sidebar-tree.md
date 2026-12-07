# Sidebar, tree, keyboard, accessibility, theming, performance

## Sidebar and tree UI
- A shadow root isolates styles in both directions.
- Docks without covering GitHub's controls (test several page types and narrow widths); resizable; width and open state persisted.
- Expanded folders and scroll position persist per repository and ref across full page loads.
- Rows are real `<a>` elements with real GitHub URLs. A plain click works whether GitHub navigates client-side or does a full load; Cmd/Ctrl-click, Shift-click and middle-click stay native.
- Header: repository and resolved ref, plus unobtrusive lazy-mode, rate-limit and auth indicators.
- Current file highlighted; reveal action; optional auto-reveal.
- Loading, empty, error-with-retry and partial-coverage states are visible and announced.
- Expanding one folder never re-renders the whole tree. Virtualize per D6 and record measurements.
- No `innerHTML` for repository-controlled content.

## Domain model
`RepositoryIdentity`, `ResolvedRef`, `TreeEntry`, `TreeNode`, `DirectoryNode`, `FileNode`, `SubmoduleNode`, `PullRequestFile`, `RouteContext`. Keep API DTOs, domain types and view models separate.

## Keyboard
GitHub has its own single-key shortcuts: check GitHub's shortcut docs and avoid collisions. Configurable, modifier-based defaults. Ignore shortcuts while focus is in an input, textarea, contenteditable region or code editor.

## Accessibility (a release criterion)
- `tree`/`treeitem` with `aria-expanded`, `aria-selected` where appropriate, and `aria-level`, `aria-setsize`, `aria-posinset` on every rendered row (required with virtualization).
- Roving tabindex; Up/Down move; Right expands or enters; Left collapses or goes to the parent; Home/End; Enter activates; type-ahead.
- Visible focus; state never shown by color alone; contrast in every theme; usable at 200% zoom; `prefers-reduced-motion`; focus restored when search or dialogs close; loading and errors announced.
- Automated checks (axe in Playwright) plus keyboard-only E2E.

## Theming
GitHub's theme can differ from the OS theme, so `prefers-color-scheme` alone is wrong. Use GitHub/Primer CSS custom properties where present (they inherit into the shadow root) with the extension's own fallbacks; follow theme switches without reload; stay readable if the variables disappear.

## Performance (record in docs/performance.md)
Measure: normalize + index for a 100k-entry synthetic tree; first sidebar render; folder-expand latency; per-keystroke search latency; content-script bundle size.
Rules: one debounced, scoped observer; no full-document traversal per mutation; batched DOM reads and writes; O(n) normalization; no full re-render on expand; no requests on scroll; stale work cancelled; no network icon loads.
