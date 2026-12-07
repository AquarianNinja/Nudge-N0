# P07 · GitHub data: refs, trees, pull-request files

Follow the session protocol in CLAUDE.md.
Read: `spec/03-github-data.md` (Routes and refs, Tree loading), `docs/api.md`, `docs/decisions.md` (D5), `spec/09-testing.md` (the API fixtures line).

1. Ref resolution per D5: candidates from the route segments, prefix lookup, longest segment-boundary match, default branch from repository metadata, then ref to commit SHA to root tree SHA, cached in the `TreeCache` ref map. Unit tests for every ref case listed in the spec.
2. Tree loading: recursive request, then O(n) normalization from DTOs to domain types with deterministic ordering; `truncated` switches to lazy mode; non-recursive directory loads; subtree caching by tree SHA; submodule and symlink entries.
3. Pull-request files: every page; statuses including renamed with the previous path; additions and deletions; a partial-coverage flag if a documented maximum is reached.
4. `scripts/gen-tree-fixture.mjs`: writes a 100,000-entry tree and a truncated response to `tests/fixtures/generated/` (git-ignored).
5. Fixture tests: complete, truncated, empty repository, submodule, symlink (if documented), paginated PR files with renamed and removed files. Record the 100k normalize time in `docs/performance.md`.

Done when: `typecheck`, `lint` and `test` pass.
