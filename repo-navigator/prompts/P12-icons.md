# P12 · Icons

Follow the session protocol in CLAUDE.md.
Read: `spec/05-icons-search-pr.md` (Icons), `docs/decisions.md` (D7).

1. `src/icons/resolver.ts`: a pure `IconResolver` driven by mapping tables (extensions, exact file names, folder names, path patterns such as tests and CI).
2. An original lightweight theme: simple geometric SVG glyphs drawn for this repository and a small palette with sufficient contrast in light and dark; roughly 40 to 60 keys covering the families in the spec.
3. A renderer using `createElementNS` with `aria-hidden="true"`, wired into the tree rows.
4. Unit tests: dotfiles, multi-dot names such as `.d.ts` and `.test.ts`, case-insensitivity, unknown types. Record the content-script bundle size in `docs/performance.md`.

Done when: the unit checks and `test:e2e` pass.
