# Changewise: Claude Code rules

Product: Manifest V3 Chrome extension. Single purpose: "help users understand and act on GitHub pull requests and issues." Spec: `docs/spec/*.md`. Decisions: `docs/decisions.md`. Acceptance: `docs/acceptance.md`.

## Session protocol
- One prompt file = one session. Do ONLY that step.
- Read only the files the step lists, plus this file. Never read `README.md`, `START_HERE.md`, `research/` or other prompts unless the step lists them.
- Before work: read the last 10 lines of `docs/progress.md`.
- After each task: run the step's proving command; commit (`feat|fix|chore(scope): …`); append one line to `docs/progress.md` (date | step | task | result).
- When a proving command passes an acceptance item, mark it Pass with the date in `docs/acceptance.md`.
- Quiet output: `npm test -- --reporter=dot`, `npx playwright test --reporter=line`. Never paste full logs; show only the failing part.
- The project path may contain spaces: always quote paths in shell commands and npm scripts.
- No subagents. Replies of 5 lines at most unless the step says otherwise. Stop at the end of the step.
- Done = the proving command passed in this session. Never claim done otherwise.

## Non-negotiable rules
1. **Clean room:** never read, quote or imitate other extensions' source. Product docs only.
2. **Verify before use:** every GitHub endpoint, Chrome API, permission or provider API needs a row in `docs/api.md` or `docs/permissions.md` with an official-doc URL and date. If it can't be verified, stop and ask. Never invent APIs or fields.
3. **Token boundary:** the GitHub token and AI keys live in extension-origin IndexedDB, read only by the service worker and the options page. Content scripts and the side panel never receive them. A lint rule forbids `src/content` and `src/sidepanel` from importing `src/background`.
4. **AI data flow:** the default provider is none or on-device. Sending repository data to a remote provider needs a per-provider consent record; private repositories need a separate consent. Show a "Local / On-device / Sent to X" badge.
5. **Prompt injection:** repository text is untrusted data inside delimited blocks. Tools are read-only GET requests for the same owner/repo only. Output must validate against a JSON schema; drop uncited claims; render as text (strip links, images, HTML); never eval or execute model output.
6. **Minimal permissions:** only those in `docs/permissions.md`. AI hosts only through `optional_host_permissions`.
7. No remote code, no eval, no remotely loaded scripts, no obfuscation.
8. **Human approval before ANY write to GitHub** (preview, explicit click, optional permission). Version 1 has no writes.
9. Typed, runtime-validated `chrome.runtime` messages only.
10. GitHub DOM selectors live only in `src/content/dom-adapter.ts`, each with a fallback.
11. **Dependencies:** dev dependencies are fine. A runtime dependency needs a line in `docs/decisions.md` (name, license, reason) and must be bundled, never loaded from a CDN. Prefer MIT, BSD or Apache-2.0.
