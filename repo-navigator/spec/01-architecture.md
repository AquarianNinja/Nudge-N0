# Architecture

```text
github.com page
  └─ Content script (never holds credentials)
       RouteLifecycleManager · FeatureRegistry · GitHub DOM adapter
       Sidebar UI · Tree renderer · Search · Feature modules
            │ typed, runtime-validated chrome.runtime messages
            ▼
MV3 service worker (owns credentials and every GitHub API call)
       GitHubApiClient · Auth · Request coalescer · Concurrency limiter
       Rate-limit controller · Tree cache · API-origin allowlist
            └─ https://api.github.com (Enterprise origins later, user-approved only)

Options page: General · Tree · Search · Icons · Keyboard · Pull requests ·
              Authentication · Privacy · Diagnostics
```

## Responsibilities
- **Content script:** identifies routes, reads the page context it needs, observes navigation and DOM replacement, mounts and unmounts UI, and messages the worker. Never holds or requests the token.
- **Service worker:** every GitHub request, auth headers, the API-origin allowlist, coalescing, the concurrency cap, rate limits, caching and message validation. Chrome may terminate it at any moment, so correctness never depends on in-memory state; memory maps are only an optimization.
- **Options page:** settings UI and the only place a token is entered or removed.

## Content runtime
`RouteLifecycleManager`:
- runs on the initial page, including when the extension starts on an already-open GitHub page;
- normalizes the URL and page context into a `RouteContext` with a stable `routeKey`;
- detects navigation from redundant signals: `popstate`, `hashchange`, Navigation API events (only if a test shows they fire for GitHub's client-side navigation in a content script), and one debounced, narrowly scoped `MutationObserver`. It re-checks `location.href` whenever any signal fires. GitHub's own events are optional accelerators;
- remounts only when `routeKey` changes, disposing old features (via `AbortSignal`) before mounting new ones;
- keeps exactly one sidebar, one listener set and one lifecycle observer however many navigations happen;
- survives back/forward and large DOM replacement.

`FeatureRegistry`: each feature declares `id`, a default setting, `isApplicable(route)` and `mount(ctx)`, where `ctx` carries an `AbortSignal`, plus cleanup. Features never add global observers.

DOM adapter (`src/content/github/dom-adapter.ts`): the only module that knows GitHub selectors or attributes. Every lookup has a fallback and returns "unknown" instead of throwing. No page-JS monkey-patching or page-world injection without a decision record.

Orphaned scripts: after the extension reloads or updates, old content scripts lose their connection. Detect that and remove their UI cleanly; a new instance never creates a second sidebar.

## Messages (`src/shared/messages.ts`)
- One typed request/response union: `RESOLVE_REF`, `GET_REPOSITORY_TREE`, `GET_DIRECTORY_TREE`, `GET_PULL_REQUEST_FILES`, `GET_STATUS` (rate limit and a "token configured" boolean only), `CLEAR_CACHE`.
- Runtime validation on both sides. The worker accepts only this extension's own contexts (check the sender) and rejects unknown types.
- Responses are `Result` values using the error taxonomy in spec/03. No exception crosses the boundary, and no response contains a credential.
- The content side drops responses for stale routes and retries once if the worker restarted mid-request.

## Source layout (approximate)
```text
src/background/  service-worker.ts · api/ (github-client, rate-limit, request-coalescer) · auth/ · cache/
src/content/     bootstrap.ts · route-lifecycle.ts · github/ (route-parser, dom-adapter) · features/ · ui/
src/icons/       resolver.ts · themes/
src/options/
src/shared/      brand · messages · models · settings · result · errors
src/manifest.ts
tests/           unit/ · integration/ · e2e/ · fixtures/
scripts/         build, fixture generators, verify-package
```
