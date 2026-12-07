# P09 · Content runtime: routes and lifecycle

Follow the session protocol in CLAUDE.md.
Read: `spec/01-architecture.md` (Content runtime), `spec/03-github-data.md` (the supported-routes line), `spec/09-testing.md` (the Lifecycle line).

1. `src/content/github/route-parser.ts`: URL and page context to `RouteContext` and `routeKey` for repository root, tree, blob, commit and pull request. Ref text stays unresolved here; the worker resolves it.
2. `src/content/github/dom-adapter.ts`: only the lookups needed now (page ref hints, the main content container), each falling back to "unknown".
3. `RouteLifecycleManager` and `FeatureRegistry` as specified: one `AbortSignal` per mount, remount only on a `routeKey` change, one debounced observer.
4. Orphan handling after the extension is reloaded or updated.
5. Fixture pages that simulate client-side navigation (`pushState` plus DOM replacement). E2E: root to folder to file; back and forward; repository to PR to repository; 50 navigations give one mount per route and no duplicate handlers; startup on an already-open file page; extension reload with the tab open (if Playwright can't do this, mark it Needs manual check).

Done when: the unit checks and `test:e2e` pass.
