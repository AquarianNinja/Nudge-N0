# Icons, search, pull requests

## Icons
- `IconResolver` is a pure function: basename, extension, relative path, `isDirectory`, known config file names, optional parent folder → semantic icon key. No DOM knowledge.
- A renderer maps keys to the active theme's assets.
- One original lightweight theme drawn for this repository: folder closed and open plus a few special folders (`.github`, `src`, `test`, `docs`), a generic file, and the families: major languages, web, data and config formats, docs, images, archives, lockfiles, licenses, readmes, tests, CI, containers.
- Bundled per D7; never fetched; no `web_accessible_resources`.
- Decorative icons are `aria-hidden="true"`; colors keep contrast in every theme.
- The Material theme is deferred and needs approval (MIT `vscode-material-icon-theme`: pin a version, keep notices, transform at build time, imply no endorsement).

## Search
- Local fuzzy matching over loaded file names and paths; nothing leaves the browser.
- A sticky field in the sidebar and a compact palette on a configurable shortcut; arrows and Enter; Escape closes and restores focus.
- Matches highlighted with text nodes or `<mark>`, readable by screen readers.
- Index built in O(n) on load, extended as lazy folders load.
- In lazy mode, state coverage plainly ("Searching 42 loaded folders, not the whole repository"); never imply completeness.
- Target: about 50 ms per keystroke on 100,000 paths on a typical laptop; measure and record.

## Pull requests
- Changed files from the documented pull-request files endpoint, all pages.
- A directory hierarchy with each file's status (added, modified, removed, renamed with its previous path), additions and deletions, and folder totals.
- If the docs state a maximum file count, show a partial-coverage notice when a PR exceeds it.
- Clicking a file opens its native diff. The diff anchor format is page behavior: keep it in the DOM adapter with a fallback (the PR's files view) and a fixture test.
- No invented "reviewed" state, no diff rendering, no polling (refresh on navigation or via a manual control).
