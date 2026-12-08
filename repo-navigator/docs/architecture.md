# Architecture (as built)

## Components

| Layer           | Modules                                    | Notes                                                                                                                                                                                                                                                                                                     |
| --------------- | ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shared core     | `src/shared/*`                             | Domain models, `Result`, 9-code error taxonomy, typed request union with hand-written validators, settings schema (migrations + clamping), brand                                                                                                                                                          |
| Storage         | `src/shared/storage/*`                     | Settings store over `chrome.storage.local` (+`onChanged`); token store over **extension-origin** IndexedDB with credential-slot generation/purge; TreeCache over IndexedDB (content-addressed trees, ref map with 10-min freshness, LRU eviction, per-repo/slot purge)                                    |
| API client      | `src/background/api/*`                     | `GitHubClient` (per-host base URL, documented headers, `Authorization` only for the matching host), `RateLimitController` (per-host pause while limited), bounded 500/502/503 retry, `RequestCoalescer`, `ConcurrencyLimiter`, redaction helpers                                                          |
| Data            | `src/background/data/*`                    | `RefResolver` (candidate prefixes longest-first, matching-refs heads/tags, segment-boundary match, annotated-tag peel, SHA resolution, default-branch fallback, ref cache); `TreeLoader` (recursive → `truncated` → lazy subtrees); `PullRequestFiles` (pagination, documented 3000-file max → truncated) |
| Worker          | `src/background/service-worker.ts`, router | Module service worker; sender-validated router (`chrome.runtime.id`), six request handlers, always returns `Result`, token material never in responses; stateless across suspensions                                                                                                                      |
| Content runtime | `src/content/*`                            | Route parser (root/tree/blob/commit/pull → `RouteContext`), `dom-adapter` (the only place with GitHub selectors, each with fallback), `RouteLifecycleManager` (one `AbortSignal` per mount, remount on `routeKey` change, one debounced observer, `pagehide` dispose), bootstrap with orphan cleanup      |
| Features        | `src/content/features/*`                   | Sidebar shell (shadow root, Primer custom properties), tree view (windowed renderer, lazy states, keyboard), icons, search (`SearchIndex`, own fuzzy matcher, palette), PR tree, file modules (reveal, copy path/permalink, raw/blame/history, recent files)                                              |
| Options         | `src/options/*`                            | Nine spec sections bound to the settings store with live updates; token validate/save/delete through the worker; cache usage + clear                                                                                                                                                                      |

## Route lifecycle

1. Content script runs at `document_idle`; a marker dataset prevents double injection, and a stale-marker cleanup handles `chrome.runtime.reload()` orphans.
2. The route parser builds a `RouteContext` + `routeKey` from the URL; `dom-adapter` supplies fixture hints/fallbacks only.
3. `RouteLifecycleManager` compares `routeKey`s on navigation-driven events; a changed key aborts the previous mount's `AbortSignal`, disposes features, and remounts.
4. One debounced observer per mount watches for GitHub's pushState soft navigation; `pagehide` always disposes.

## Message flow

Content → `chrome.runtime.sendMessage` (no permission) → worker router → sender check (`MessageSender.id === chrome.runtime.id`) → `validateRequest` → handler → `Result`-shaped response. Token operations (`VALIDATE_TOKEN`, `SAVE_TOKEN`, `DELETE_TOKEN`, `CLEAR_CACHE`) are additionally restricted to extension-page senders, so content scripts can never invoke them. Timeout is 15 s with one retry for known service-worker restarts.

## Tree retrieval (complete repository)

`RESOLVE_REF` → ref cache or `RefResolver` chain → `GET /repos/{owner}/{repo}/git/trees/{sha}?recursive=1`. If `truncated: false`, entries are normalized to `TreeNode`s and cached. `GET_DIRECTORY_TREE` is served from TreeCache when fresh (10-min ref-map freshness), else refetched; the ref cache is keyed by repository + credential slot.

## Tree retrieval (large-repository fallback)

If the recursive response arrives `truncated: true`, the root tree is marked incomplete and collapsed; expanding a folder issues a non-recursive subtree request for that folder's sha and merges results into the view model. Search over such a tree reports coverage ("Searching N loaded folders, not the whole repository") instead of implying completeness.

## Cache

IndexedDB (extension origin), two stores: content-addressed trees (keyed by tree sha) and a ref map (repo/slot → { ref, sha, fetchedAt }). Budget comes from settings; eviction removes least-recently-used repositories in one transaction; saving/deleting a token purges credential-scoped entries; the options page can clear everything.

## Token boundary

Options page (trusted extension page) → `SAVE_TOKEN` → worker writes extension-origin IndexedDB (content scripts share web storage with the host page, so this DB is unreachable from them) → worker reads per request and sends `Authorization` only to the configured API origin. Token requests are extension-page-only; responses never contain token material; logs/diagnostics are redacted; the token is never rendered back.

## Degraded modes

- Signed out: unauthenticated API (documented 60 req/h core limit); the status indicator shows the rate state and the client pauses when limited instead of storming.
- 5xx: bounded retry (500/502/503) then a typed error with retry action in the sidebar.
- No network / API error: sidebar shows a loading/empty/error `aria-live` state with retry; search still works over whatever is loaded.
- Lazy (truncated) trees: per-folder fetches, coverage notice in search and a partial-coverage notice in PR trees at the documented 3000-file max.

## Future GitHub App notes

A GitHub App/OAuth flow would remove the raw-PAT tradeoff but requires an OAuth client, token refresh, and more permissions; the current design deliberately avoids any extension-owned server. The storage layer isolates tokens behind `TokenStore`, so swapping the credential backend is a contained change.
