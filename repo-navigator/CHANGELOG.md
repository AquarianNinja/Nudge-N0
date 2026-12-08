# Changelog

All notable changes to this project are documented here. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-12-08

First feature-complete build of the extension.

### Added

- IDE-like file-tree sidebar on github.com repository, blob, and pull-request pages, with keyboard operation, resizable and collapsible layout, and light/dark theme support that follows GitHub's theme.
- Recursive repository trees from the documented GitHub REST API (`GET /repos/{owner}/{repo}/git/trees/{tree_sha}?recursive=1`), with lazy loading for truncated responses and a bounded IndexedDB tree cache.
- Branch/tag resolution across `owner:branch`, `branch`, and SHA-like forms, with segment-boundary matching for branches containing slashes.
- Local fuzzy search over loaded tree paths (sidebar field plus `Ctrl+Shift+P` palette), with a coverage notice in lazy mode; never issues network requests while typing.
- Original 16×16 semantic file and folder icon theme (44 keys).
- Pull-request changed-files tree from `GET /repos/{owner}/{repo}/pulls/{n}/files` with pagination, per-file status badges, folder rollups, and links to the native diff.
- File feature modules: reveal current file, copy repository-relative path, copy commit-pinned permalink, links to raw/blame/history, and per-repository recent files (bounded, clearable).
- Options page: all preferences with live updates, GitHub token validate/save/delete (validated against `GET /rate_limit`, stored only in extension-origin IndexedDB), cache usage with a clear button, and diagnostics.
- Security hardening: scheme-guarded external URLs, inert text-node rendering for all repository-controlled strings, token redaction in logs, page-world isolation of `chrome.runtime`, and extension-page-only token operations.
- Packaging and CI: `package` (Web Store ZIP), final `verify:package` (manifest↔`docs/permissions.md` cross-check, forbidden-string scan, ZIP↔`dist/` equality), GitHub Actions CI and tag-driven release workflow, Dependabot, issue and PR templates.

[Unreleased]: https://github.com/AquarianNinja/Nudge-N0/compare/main...HEAD
[0.1.0]: https://github.com/AquarianNinja/Nudge-N0/releases/tag/v0.1.0
