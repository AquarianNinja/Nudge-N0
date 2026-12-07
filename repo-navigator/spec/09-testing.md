# Testing

- **Unit:** route parsing; slash refs; ref resolution; tree normalization; truncated → lazy; lazy merge; search; icon resolution; rate-limit headers; retry and backoff; settings migrations; cache eviction; message validation; URL building and validation; token redaction.
- **API fixtures:** complete tree; truncated tree; empty repository; submodule; symlink (if documented); paginated PR files; renamed and removed PR files; 401; 403; 404; 429 with `Retry-After`; exhausted limit; 500/502 then success; malformed JSON.
- **Lifecycle:** root → folder → file; file → another branch; back/forward; repository → PR → repository; 50 navigations leave one sidebar and no duplicate handlers; large subtree replacement; theme switch without reload; start on an already-open file page; extension reload with a tab open (the orphan cleans up).
- **E2E:** Playwright with Chromium and `dist/` loaded per Playwright's extension docs; fixture strategy per D9; large trees (100k+ entries) from a generator script, never pasted.
- **Accessibility:** keyboard-only traversal, focus restoration, ARIA state, reduced motion, contrast where practical.
- **Security:** `<script>` in file names; HTML entities in repository names; `javascript:` URLs; cross-host token selection; the token never in logs or diagnostics; a content-script context can't read the token; spoofed messages rejected.
- **Live GitHub:** optional smoke tests only, unauthenticated, rate-limit aware, never required in CI. No real token in CI, ever.
- **Fixtures:** minimal synthetic HTML and JSON written for this repository, never copies of GitHub pages.
