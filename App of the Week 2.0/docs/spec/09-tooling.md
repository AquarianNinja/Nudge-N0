# Tooling and release

npm scripts: `build`, `watch`, `lint`, `typecheck`, `test`, `e2e`, `verify:package`, `zip`.

`verify:package`: manifest permissions match the list in `docs/permissions.md`; no `eval(`, no remote `<script>`, no test or mock flags, no token-like strings (`ghp_`, `github_pat_`, `sk-`); prints a bundle-size report.

Release: version bump, CHANGELOG, ZIP of `dist/`, store listing in `docs/store/listing.md`.
