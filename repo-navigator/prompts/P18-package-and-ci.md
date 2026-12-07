# P18 · Packaging, CI and release

Follow the session protocol in CLAUDE.md.
Read: `spec/08-tooling-release.md` (Scripts, CI and release), `docs/permissions.md`.

1. `package`: production build, then a ZIP of runtime files only in `artifacts/`, with no source maps in the ZIP.
2. Final `verify:package`: every manifest entry has a row in `docs/permissions.md`; no localhost or development hosts; no test flags; no token-like strings (`ghp_`, `github_pat_`); runtime files only.
3. `.github/workflows/ci.yml` (push and PR; every check including E2E, with a virtual display if needed) and `release.yml` (version tags: checks, build, ZIP attached to a GitHub Release); Dependabot for npm and Actions; issue and PR templates.
4. Parse the workflow YAML locally. CI itself stays Needs manual check until the repository is pushed.

Done when: `package`, `verify:package` and the unit checks pass.
