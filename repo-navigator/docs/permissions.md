# Manifest entries and Chrome APIs (verified)

`verify:package` fails if the manifest contains an entry without a row here.

Checked dates: 2026-12-07 (live fetches of developer.chrome.com and playwright.dev).

| Manifest entry or API | Needed by | Why a narrower option isn't enough | Doc URL | Checked |
|---|---|---|---|---|
| `permissions: ["storage"]` | Settings store (D3) | Only permission the storage API needs; no narrower alternative exists | https://developer.chrome.com/docs/extensions/reference/api/storage (live fetch) | 2026-12-07 |
| `host_permissions: ["https://api.github.com/*"]` | Service-worker GitHub fetches (D11) | Chrome docs: host permissions are the mechanism that allows `fetch()` from the extension service worker and pages. GitHub's API also supports CORS (`Access-Control-Allow-Origin: *`, rate-limit/ETag headers exposed), so a CORS-only path exists, but the host permission avoids preflight/Authorization-header dependence and is the documented approach. Restricted to exactly the API origin; no wildcards. | https://developer.chrome.com/docs/extensions/develop/concepts/declare-permissions (live fetch); https://docs.github.com/en/rest/using-the-rest-api/getting-started-with-the-rest-api (live) | 2026-12-07 |
| `content_scripts: [{ matches: ["https://github.com/*"] }]` | Sidebar on github.com | Declared injection needs no extra permission; matches only the product's single host | https://developer.chrome.com/docs/extensions/develop/concepts/declare-permissions (live fetch) | 2026-12-07 |
| `chrome.storage.local` | Settings + onChanged (D3) | `local` is by default exposed to content scripts (`setAccessLevel()` can restrict it); 10 MB quota. Settings only — never credentials. | https://developer.chrome.com/docs/extensions/reference/api/storage (live fetch) | 2026-12-07 |
| `chrome.storage.local.setAccessLevel({ accessLevel: "TRUSTED_CONTEXTS" })` | D4 alternative if token ever had to live in `storage.local` | `TRUSTED_CONTEXTS` restricts the area to extension-origin contexts; available since Chrome 102. Not used by the D4 default (IndexedDB), recorded as the verified fallback. | https://developer.chrome.com/docs/extensions/reference/api/storage (live fetch) | 2026-12-07 |
| IndexedDB in the extension origin (no permission needed) | Token store + tree cache (D4) | Chrome docs: content scripts **share web storage (including IndexedDB) with the host page**, while service workers and extension pages use the extension's own origin — so an IndexedDB DB created under the extension origin is unreachable from content scripts. Service workers support IndexedDB. | https://developer.chrome.com/docs/extensions/reference/api/storage (live fetch: "Content scripts share storage with the host page"; "Web Storage API is not available for extension service workers" → IndexedDB is the SW-persistent option) | 2026-12-07 |
| MV3 module service worker (`background.service_worker`) | All GitHub requests, token handling | Chrome may terminate the SW after ~30 s inactivity (or a >5-min single request); incoming events revive it; globals are lost — correctness must not depend on in-memory state; persist to `browser.storage` or IndexedDB. | https://developer.chrome.com/docs/extensions/develop/concepts/service-workers/lifecycle (live fetch) | 2026-12-07 |
| `chrome.runtime.sendMessage` (no permission needed) | Typed request/response messaging (D12) | Core runtime messaging; sender validation via `MessageSender.id` | Standard runtime API docs | 2026-12-07 (behavior; long-standing stable API) |

## Tooling facts (Playwright, build)

| Fact | Used for | Doc URL | Checked |
|---|---|---|---|
| Extensions load only in Chromium **persistent context** with `--disable-extensions-except` + `--load-extension` args | E2E harness (P03, D9) | https://playwright.dev/docs/chrome-extensions (live fetch) | 2026-12-07 |
| Headless extension testing works via `channel: 'chromium'` | CI E2E without a display | https://playwright.dev/docs/chrome-extensions (live fetch) | 2026-12-07 |
| MV3 service worker reachable via `context.serviceWorkers()` / `waitForEvent('serviceworker')`; extension id parsed from the worker URL | Smoke tests, options-page tests | https://playwright.dev/docs/chrome-extensions (live fetch) | 2026-12-07 |
| Playwright keeps the same Worker object across MV3 SW idle suspension (~30 s); in-flight `evaluate()` at suspension throws "Service worker restarted" | E2E retry handling in the send helper | https://playwright.dev/docs/chrome-extensions (live fetch) | 2026-12-07 |
