# Repo Navigator for GitHub

A clean-room Manifest V3 Chrome extension that adds an IDE-like repository navigator to github.com: file tree, local search, semantic file icons, and pull-request changed files.

Status: in development (see `docs/progress.md`).

## Build and load unpacked

```sh
npm ci
npm run build
```

Then in Chrome: open `chrome://extensions`, enable **Developer mode**, click **Load unpacked**, and select the `dist/` directory.

## Tests

```sh
npm test        # unit and integration tests (Vitest)
npm run test:e2e
```

## Scripts

`dev` · `build` · `typecheck` · `lint` · `format:check` · `test` · `test:e2e` · `package` · `verify:package`

## Documentation

- `docs/progress.md` — build status
- `docs/decisions.md` — design decisions D1–D12
- `docs/api.md` — verified GitHub API facts
- `docs/permissions.md` — every manifest entry, justified
