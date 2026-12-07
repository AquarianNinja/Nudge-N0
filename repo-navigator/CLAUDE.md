# Repo Navigator for GitHub

Clean-room Manifest V3 Chrome extension that adds an IDE-like repository navigator to github.com. Requirements live in `spec/`, status in `docs/progress.md`, decisions in `docs/decisions.md`, the code map in `docs/module-map.md`.

## Session protocol (the usage budget is tight)

1. One step per session. Read the prompt file I name, `docs/progress.md`, and only the files that prompt lists. Don't read other prompts, `START_HERE.md`, or spec files the prompt doesn't list.
2. Mark the step "in progress" in `docs/progress.md` before writing code.
3. Do the prompt's numbered tasks in order. Commit after each one (Conventional Commits; WIP commits are fine). Never push.
4. Find code through `docs/module-map.md`, then Grep/Glob, then line ranges. Don't read whole directories, lockfiles, `dist/` or large fixtures. Add one line to the module map for each new key module.
5. Run long commands as `mkdir -p .logs; <cmd> > .logs/out.log 2>&1; echo "exit=$?"; tail -n 40 .logs/out.log`. Use quiet reporters (Vitest and Playwright `dot`, `eslint --quiet`). Run `eslint --fix` and `prettier --write` before fixing style by hand. While iterating, run only the affected tests; run the full checks once at the end of the step.
6. No subagents. No code walkthroughs in chat; comment code only where it isn't obvious. Don't re-fetch docs already recorded in `docs/api.md` or `docs/permissions.md`.
7. If something isn't covered by `spec/` or `docs/decisions.md`, choose the simplest option consistent with them, note it under Deviations in `docs/progress.md`, and carry on. Stop to ask only for the "Ask first" items below.
8. If a step grows past its scope, stop at a clean commit and write the exact next task in `docs/progress.md`.
9. Finish: exit checks pass, then update `docs/progress.md` (status, last commit, next step, one log line), then reply in at most 5 lines (what was built; checks run and results; decisions or deviations; unverified items; next prompt), then stop. Never start the next step.

## Non-negotiable rules

- **Clean-room.** Never open, clone, fetch or read the source, styles or assets of Octotree, Gitako, Refined GitHub, OctoLinker, GitHub File Icons, Material Icons for GitHub or similar extensions. All UI text, CSS and icons are original. Test fixtures are synthetic, never copies of GitHub pages.
- **Verify before use.** Check every GitHub endpoint, Chrome API, manifest key, permission and Playwright extension feature in official docs (docs.github.com, developer.chrome.com, playwright.dev). Record the URL, date and facts relied on in `docs/api.md` or `docs/permissions.md`. Never invent APIs, page events, URL formats or permissions. If something can't be verified, use an adapter with a TODO or leave it out, and list it under Unverified. Official docs beat the spec; log the deviation.
- **Token.** Entered only in the options page, read only by the service worker, sent only to the configured API origin. Content scripts must not be able to read it. Never in the DOM, URLs, page events, page storage, logs, errors, diagnostics or fixtures. No real token or other secret anywhere in the repository or CI.
- **Permissions.** Baseline in `spec/07-security-privacy-permissions.md`. Anything more needs my approval.
- No remote code, analytics or telemetry. No `innerHTML` with repository-controlled strings. No `eval`.
- GitHub selectors and page attributes live only in `src/content/github/dom-adapter.ts`, each with a fallback and a fixture test.
- **Ask first** before: adding a runtime dependency (dev dependencies are fine; list them in `docs/progress.md`); adding permissions or `web_accessible_resources`; adding third-party assets; deviating from the spec's architecture, scope or security model; anything needing accounts, credentials, or network access beyond official docs and package or browser installs.
- **Done** means the proving command ran in this session and passed. Anything only checkable in real Chrome on live GitHub goes into `docs/manual-test-checklist.md` as Needs manual check.

## Commands (created in P02; keep these names)

`npm run build` · `dev` · `typecheck` · `lint` · `format:check` · `test` · `test:e2e` · `package` · `verify:package`
