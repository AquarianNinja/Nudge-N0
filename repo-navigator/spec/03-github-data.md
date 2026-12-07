# GitHub data: refs, trees, errors, authentication

## Routes and refs
Supported routes: repository root, directory (`tree`), file (`blob`), commit pages where a tree makes sense, pull requests.

Refs can contain `/`, so `/tree/feature/foo/src/app.ts` can't be split by position. Resolve in this order:
1. Ref information the page exposes (opportunistic, via the DOM adapter).
2. Documented API resolution within budget. Unauthenticated budgets are small (60 requests per hour per IP when this was researched; read live values from headers). Prefer one request that lists refs by prefix, if documented, and take the longest ref that matches at a segment boundary, over one request per candidate.
3. Cache per repository.
4. Still ambiguous: show a non-blocking "couldn't determine the branch" state. Never guess and never hard-code `main` or `master`; the default branch comes from repository metadata when the route has no ref.

Then ref → commit SHA → root tree SHA via documented endpoints.
Test refs: `feature/foo`, `release/2026/q4`, tags, full and short SHAs, a ref that looks like a path, a path segment that looks like a ref, percent-encoded characters.

## Tree loading
Normal: root tree SHA → one recursive Git Trees request → O(n) normalization into an index.
Large: recursive responses are capped (100,000 entries and 7 MB when researched; confirm) and flagged `truncated: true`. Then:
1. switch that tree to lazy mode and say so in the UI;
2. never present truncated data as complete: load each directory, root first, with a non-recursive request for its tree SHA when expanded;
3. cache each subtree by tree SHA;
4. show per-folder loading, error and retry states.

Files, directories, submodules and symlinks follow the Git Trees docs (verify `type`/`mode` values). Read `.gitmodules` only when a submodule's URL is needed. Ordering: folders first, then case-insensitive natural order. Dot files follow the setting.

## Errors and rate limits
- Rate-limit state comes from documented headers; the UI shows header values, never hard-coded limits.
- On 403/429: honor `Retry-After`, else the documented reset time; pause that host's queue; bounded exponential backoff with jitter only where the docs allow; a calm UI status, no retry loops.
- Coalesce identical in-flight requests, cap concurrency, never poll, never request on scroll, drop stale work after navigation.
- Consider conditional requests (`ETag`/`If-None-Match`) for ref resolution; check how 304s count.
- A 404 can mean "no access": say "This repository may require authentication or additional token access", never "doesn't exist".
- Error taxonomy: `auth_required`, `forbidden`, `not_found_or_no_access`, `rate_limited` (with `resetAt`), `conflict` (for example an empty repository; status per the docs), `validation`, `server`, `network`, `malformed_response`.

## Authentication
- Public repositories need no token.
- An optional fine-grained token via the options page, explained plainly: it's a credential; optional for public repositories; needed for private ones or higher limits; stored only on this device; how to delete it.
- `docs/api.md` lists the minimum read-only permission per endpoint (verified); the options page shows exactly those and links GitHub's fine-grained token guide.
- Validate a new token with one cheap documented request; never log or echo it.
- No OAuth or GitHub App flow and no client secrets. A future GitHub App design is notes only.

## GitHub Enterprise (deferred; design notes)
The API client takes a per-host base URL and per-host credentials now. Later, with approval: the user adds an HTTPS origin; validate it (non-HTTPS only for localhost fixtures); request that exact optional host permission from the options page on a user gesture; take the REST base path from current GitHub Enterprise Server docs; never send one host's credentials to another; removal revokes the permission and purges the data. Injecting the content script on such a host needs runtime registration; check the API and permission, because that is when `scripting` becomes justified.
