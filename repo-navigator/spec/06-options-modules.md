# Options page and feature modules

## Options page
Sections: General, Tree, Search, Icons, Keyboard, Pull requests, Authentication, Privacy, Diagnostics.
Settings: sidebar enabled; sidebar width; auto-reveal current file; icon theme; compact rows; show dot files; PR changed-files tree; keyboard shortcuts; cache size and Clear cache; optional token (enter, validate, delete; never shown back); debug diagnostics (off by default, local console only, redacted).
Accessible labels, keyboard operation, plain-language explanations.

## Feature modules
Each has an id, a default setting, an applicability predicate, mount and cleanup, and its own tests.
- Reveal current file.
- Copy repository-relative path.
- Copy permalink: a blob URL pinned to the resolved commit SHA (verify the URL form).
- Open raw, blame or history on GitHub (verified URL forms only).
- Recent files per repository (local, bounded, clearable).
- PR changed-files tree.

Clipboard writes use `navigator.clipboard` inside a user gesture (no clipboard permission) and announce the result through `aria-live`.
