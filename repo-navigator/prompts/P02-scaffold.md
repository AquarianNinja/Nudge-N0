# P02 · Scaffold and build pipeline

Follow the session protocol in CLAUDE.md.
Read: `docs/decisions.md` (D1, D2, D10, D11), `spec/08-tooling-release.md` (Toolchain, Scripts), `spec/07-security-privacy-permissions.md` (Manifest baseline), `spec/01-architecture.md` (Source layout).

1. `package.json` (private, `"type": "module"`, `engines`), `.nvmrc` (the Node version installed here, if it is an LTS release), strict `tsconfig.json`, ESLint flat config, Prettier, Vitest config, `.editorconfig`. Dev dependencies only.
2. Build per D1: `src/manifest.ts` to `dist/manifest.json` (version from `package.json`, baseline permissions only), the content-script bundle, the module service worker, the options page. Brand strings in `src/shared/brand.ts`.
3. Minimal entry points: a content script with no visible effect, a service worker that answers a `PING` message, an options-page placeholder.
4. Scripts with the exact names in CLAUDE.md. `test:e2e`, `package` and `verify:package` may print TODO and exit 0 until P03 and P18. Add an ESLint rule that forbids `src/content/**` from importing `src/background/**`.
5. `LICENSE` (MIT) and a README skeleton: title, one-line purpose, build and load-unpacked steps.
6. One trivial unit test. Start `docs/module-map.md`.

Done when: `npm ci`, `build`, `typecheck`, `lint` and `test` pass from a clean state, and `dist/manifest.json` contains only the baseline entries.
