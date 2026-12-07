# Decisions

Defaults chosen up front to save session time. P01 marks each one Confirmed, or Changed with a reason. Any later change needs a reason here; ask first if it affects architecture, scope or security.

**D1 Build tool.** esbuild driven by `scripts/build.mjs`: the content script as an IIFE bundle, the service worker as an ES module, the options page as HTML plus a bundle, and `dist/manifest.json` written from `src/manifest.ts`. Why: three entry types with the fewest moving parts. Status: Confirmed (2026-12-07); tooling choice, no doc dependency.

**D2 UI.** Plain TypeScript and DOM APIs with a tiny element helper; no UI framework. Status: Confirmed (2026-12-07).

**D3 Settings storage.** `chrome.storage.local`. Content scripts read it directly and follow `storage.onChanged`. Status: Confirmed (2026-12-07): Chrome docs verify `storage.local` is exposed to content scripts by default and all extension contexts (including content scripts) can use the Storage API and `onChanged`.

**D4 Token storage.** IndexedDB in the extension's origin, used only by the service worker and the options page. A content script's IndexedDB belongs to the page's origin, so it can't reach the token. Alternative if P01's facts say otherwise: `storage.local` restricted to trusted contexts with `setAccessLevel()`, with settings served to content scripts by message. Either way, a test proves a content-script context can't read the token. Status: Confirmed (2026-12-07): Chrome docs verify content scripts share web storage (IndexedDB included) with the host page, while extension pages/service workers use the extension origin; the `setAccessLevel` fallback is also verified (Chrome 102+, `TRUSTED_CONTEXTS`) and recorded in docs/permissions.md.

**D5 Ref resolution.** Page-exposed ref (opportunistic), then a documented endpoint that lists refs by prefix with the longest segment-boundary match, then cache. No `main`/`master` fallback. Status: Confirmed (2026-12-07): `GET /repos/{owner}/{repo}/git/matching-refs/{ref}` exists and returns prefix matches, but the documented behavior is not segment-aware (`feature` matches `featureA`), so client-side longest segment-boundary matching stays mandatory, exactly as D5 specifies.

**D6 Tree rendering.** A flat list of visible rows with a fixed row height and custom windowing; no library. Status: Confirmed (2026-12-07).

**D7 Icons.** Original SVG path data in TypeScript, rendered with `createElementNS`; no `web_accessible_resources`. Status: Confirmed (2026-12-07).

**D8 Shortcuts.** A page-level keydown handler with configurable, modifier-based defaults picked after checking GitHub's shortcut docs; ignored while focus is in a text field or editor. Status: Confirmed (2026-12-07); the GitHub-shortcut-collision check is page behavior — concrete check deferred to P10/P11, and it lands in the manual checklist if not verifiable.

**D9 E2E.** Playwright with a persistent Chromium context and `dist/` loaded. Requests to `https://github.com/*` are intercepted and served from synthetic fixtures; a test-only build flag points the worker at a local mock API; `verify:package` proves the flag is absent from production builds. Fallback: a test-only manifest plus a local fixture server, equally stripped. Status: Confirmed (2026-12-07): Playwright docs verify persistent-context loading, headless support via `channel: 'chromium'`, and service-worker access. Route interception of extension worker requests remains the one implementation risk; the P03 timebox and fallback stand.

**D10 Test tooling.** Vitest with happy-dom for DOM units, `fake-indexeddb` for storage, `@axe-core/playwright` for accessibility. Dev dependencies only. Status: Confirmed (2026-12-07).

**D11 api.github.com host permission.** Include `https://api.github.com/*`. P01 checks whether GitHub's documented CORS support makes it unnecessary; if so, propose removing it. Status: Confirmed (2026-12-07), permission kept: Chrome docs name host permissions as the mechanism allowing `fetch()` from the extension service worker; GitHub's CORS support (`Access-Control-Allow-Origin: *`, rate-limit/ETag headers exposed) is recorded, so a CORS-only variant is possible, but the host permission avoids preflight/Authorization dependence and matches the documented mechanism. Scoped to exactly `https://api.github.com/*`.

**D12 Messaging.** `chrome.runtime.sendMessage` request/response with runtime validation; no long-lived ports. Status: Confirmed (2026-12-07).
