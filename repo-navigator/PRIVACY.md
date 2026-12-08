# Privacy

Repo Navigator for GitHub collects no personal information and has no backend. There is no account, no analytics, no telemetry, no tracking, and no remote code.

## What is stored, and where

| Data                                                  | Location                                                            | Purpose                                                                                           |
| ----------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Settings (sidebar open/width, shortcuts, preferences) | `chrome.storage.local` (extension area)                             | Restore your preferences                                                                          |
| Optional GitHub personal-access token                 | IndexedDB in the extension origin (not readable by content scripts) | Higher GitHub API rate limits when you choose to sign in                                          |
| Repository tree cache                                 | IndexedDB in the extension origin                                   | Faster reloads; bounded, evicts least-recently-used                                               |
| Recent files                                          | `chrome.storage.local`                                              | The recent-files feature; per repository, bounded (10 per repository, 20 repositories), clearable |

Everything stays on your machine. Uninstalling the extension removes all of it. The options page shows current cache usage and has a **Clear cache** button.

## What is sent, and to whom

- Repository metadata requests (refs, git trees, pull-request files, a rate-limit check when validating a token) go only to `https://api.github.com`, the documented GitHub REST API.
- If you saved a token, it is sent to `https://api.github.com` only, as an `Authorization` header, by the extension's service worker. Content scripts cannot read it (enforced by design and by automated tests).
- If you did not save a token, requests are unauthenticated.
- The extension never sends your browsing history, page content, or stored data anywhere else, and never contacts any other host.

## Chrome Web Store data-use disclosures

- Does not collect or use personal data; does not sell data to third parties; does not use data for unrelated purposes, creditworthiness or lending.
- The GitHub token is user-provided credentials stored locally for the single purpose of authenticating GitHub API requests the user initiates.
- Host permission is limited to `https://api.github.com/*`; content-script injection is limited to `https://github.com/*`.

Questions or concerns: open an issue or see `SECURITY.md` for private reporting.
