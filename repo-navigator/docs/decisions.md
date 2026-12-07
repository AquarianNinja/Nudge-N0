# Decisions

Defaults chosen up front to save session time. P01 marks each one Confirmed, or Changed with a reason. Any later change needs a reason here; ask first if it affects architecture, scope or security.

**D1 Build tool.** esbuild driven by `scripts/build.mjs`: the content script as an IIFE bundle, the service worker as an ES module, the options page as HTML plus a bundle, and `dist/manifest.json` written from `src/manifest.ts`. Why: three entry types with the fewest moving parts. Status: Default.

**D2 UI.** Plain TypeScript and DOM APIs with a tiny element helper; no UI framework. Status: Default.

**D3 Settings storage.** `chrome.storage.local`. Content scripts read it directly and follow `storage.onChanged`. Status: Default.

**D4 Token storage.** IndexedDB in the extension's origin, used only by the service worker and the options page. A content script's IndexedDB belongs to the page's origin, so it can't reach the token. Alternative if P01's facts say otherwise: `storage.local` restricted to trusted contexts with `setAccessLevel()`, with settings served to content scripts by message. Either way, a test proves a content-script context can't read the token. Status: Default.

**D5 Ref resolution.** Page-exposed ref (opportunistic), then a documented endpoint that lists refs by prefix with the longest segment-boundary match, then cache. No `main`/`master` fallback. Status: Default.

**D6 Tree rendering.** A flat list of visible rows with a fixed row height and custom windowing; no library. Status: Default.

**D7 Icons.** Original SVG path data in TypeScript, rendered with `createElementNS`; no `web_accessible_resources`. Status: Default.

**D8 Shortcuts.** A page-level keydown handler with configurable, modifier-based defaults picked after checking GitHub's shortcut docs; ignored while focus is in a text field or editor. Status: Default.

**D9 E2E.** Playwright with a persistent Chromium context and `dist/` loaded. Requests to `https://github.com/*` are intercepted and served from synthetic fixtures; a test-only build flag points the worker at a local mock API; `verify:package` proves the flag is absent from production builds. Fallback: a test-only manifest plus a local fixture server, equally stripped. Status: Default.

**D10 Test tooling.** Vitest with happy-dom for DOM units, `fake-indexeddb` for storage, `@axe-core/playwright` for accessibility. Dev dependencies only. Status: Default.

**D11 api.github.com host permission.** Include `https://api.github.com/*`. P01 checks whether GitHub's documented CORS support makes it unnecessary; if so, propose removing it. Status: Default.

**D12 Messaging.** `chrome.runtime.sendMessage` request/response with runtime validation; no long-lived ports. Status: Default.
