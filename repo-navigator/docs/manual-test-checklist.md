# Manual test checklist (real Chrome, live GitHub)

Setup: `npm run build`, then chrome://extensions, turn on Developer mode, Load unpacked, select `dist/`. After each rebuild, click the extension's reload button and refresh your GitHub tabs.
Mark each line ✅, ❌ with a note, or ➖ (not built yet or not applicable). Report each ❌ with `prompts/FIX.md`.

## A. Small public repository, signed out of GitHub, no token (after P11)

- [ ] Exactly one sidebar appears, and the toggle shortcut works.
- [ ] Resize the sidebar and reload: the width is kept.
- [ ] Root, then a folder, then a file through the sidebar; Back and Forward work.
- [ ] The current file is highlighted; "reveal current file" works after navigating with GitHub's own links.
- [ ] Ctrl/Cmd-click opens a new tab; middle-click works; GitHub's own shortcuts still work.

## B. A branch whose name contains "/" (after P11)

- [ ] Open a file on that branch: the header shows the full branch name and the tree matches the branch.

## C. A very large public repository (after P11)

- [ ] Lazy mode is announced; folders load on expand with a loading state; errors offer a retry.
- [ ] Scrolling stays smooth and makes no API requests (DevTools, Network tab, filter `api.github.com`).

## D. A pull request with many changed files (after P14)

- [ ] The changed-files tree shows each status as text (not only color) and +/− counts.
- [ ] Clicking a file jumps to its diff, or opens the files view as a fallback.

## E. A private repository with a fine-grained token (after P15, optional)

- [ ] Without a token, the message says access may require authentication (not "doesn't exist").
- [ ] With a token, the tree loads; deleting the token removes access and cached data.

## F. Themes and accessibility (after P17)

- [ ] Switch GitHub's theme (light, dark, a high-contrast option) without reloading: everything stays readable.
- [ ] Keyboard only: Tab into the tree, arrows, Home/End, Enter; search opens, and Escape returns focus.
- [ ] At 200% browser zoom the sidebar is still usable.

## G. Resilience (after P17)

- [ ] Disable and re-enable the extension with a GitHub tab open, then refresh: one sidebar.
- [ ] Reload the extension while a tab is open: the old sidebar disappears or goes inert; a refresh brings back exactly one.

## H. Rate limits (after P17, optional)

- [ ] Signed out with no token, browse many pages quickly: a calm rate-limit status appears and the Network tab shows no burst of retries.
