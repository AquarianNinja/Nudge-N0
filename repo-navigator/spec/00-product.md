# Product

**Repo Navigator for GitHub** (working name). Keep the name and every brand-like string in `src/shared/brand.ts` so renaming is one edit.

Single purpose, as the Chrome Web Store will see it: faster navigation of GitHub repositories and pull requests. Every feature serves it.

Priorities: correctness, then security, accessibility and graceful degradation, and only then feature count.

Don't fight GitHub: augment it, never take it over. Real links stay real links, modifier-clicks and Back behave natively, and if the extension fails, GitHub works exactly as before.

## MVP
- Sidebar on repository pages: open/collapse, resizable, width and open state remembered.
- File tree from documented GitHub API data: one recursive load; folder-by-folder lazy loading when GitHub truncates the response.
- Branch, tag and commit awareness, including branch names that contain `/`.
- Current-file highlight, an auto-reveal option and a manual "reveal current file" action.
- Local fuzzy file and path search that reports its coverage honestly.
- Full keyboard operation with correct ARIA tree semantics.
- Public repositories without a token; private ones with an optional fine-grained personal access token.
- GitHub light, dark and high-contrast themes followed automatically.
- One original lightweight icon theme behind an `IconResolver`.
- Pull-request changed-files tree.
- Helpers: copy path, copy permalink, recent files, raw/blame/history links (verified URL forms only).
- Options page; bounded, clearable cache.
- Works across GitHub's client-side navigation and full page loads.
- Stretch, only after every acceptance criterion passes: a "hide generated/vendor paths" filter, off by default.

## Deferred (don't build; keep the design open)
GitHub Enterprise (the API client is host-parameterized now), the Material icon theme, PR review filters and "unreviewed" state, import/dependency links, bookmarks, command palette, multi-repository history, symbol search, user-defined ignore patterns, non-GitHub hosts, side-panel mode, left/right placement.

## Non-goals
Recreating GitHub's file or diff viewer; scraping GitHub pages to build trees; analytics, telemetry, crash reporting, ads or remote configuration; OAuth or GitHub App flows; replacing GitHub's layout; piles of small DOM tweaks.
