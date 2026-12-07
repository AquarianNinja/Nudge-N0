# P16 · Feature modules

Follow the session protocol in CLAUDE.md.
Read: `spec/06-options-modules.md` (Feature modules), `docs/api.md` (URL forms table).

1. Verify the URL forms for a commit-pinned permalink, raw, blame and history: GitHub's docs first, otherwise the link GitHub itself renders on a public page, one fetch each at most. Record the source and date in `docs/api.md`, and leave out any link you can't verify.
2. Modules: copy repository-relative path, copy permalink, raw/blame/history links, recent files per repository (local, bounded, clearable from options). Make "reveal current file" a module if it isn't one yet.
3. Clipboard through `navigator.clipboard` inside a user gesture, with the result announced through `aria-live`.
4. Tests: URL builders (encoding, slash refs) and recent-files bounds; E2E for copy path with clipboard permission granted to the test context.

Done when: the unit checks and `test:e2e` pass.
