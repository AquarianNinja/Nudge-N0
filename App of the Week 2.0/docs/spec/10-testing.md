# Testing

- **Units:** Vitest with happy-dom and fake-indexeddb.
- **E2E:** Playwright persistent Chromium context loading `dist/`; synthetic GitHub-shaped fixtures served locally; a test-only `MOCK_API` flag stripped from production (`verify:package` checks).
- **AI tests:** a FakeProvider returning fixture JSON, including malicious-injection fixtures and uncited claims.
- **Required suites:** message validation, token boundary, rate-limit backoff, checkpoint classification, interdiff, triage rules, comment classifier rules, schema and citation validator, sanitizer, same-repo guard, consent gating.
