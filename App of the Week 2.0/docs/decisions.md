# Decisions

Defaults. Confirm or edit them at Gate A (after P01). Record any later change here with a reason.

| ID | Decision | Default |
|---|---|---|
| D1 | Name | Changewise (working name; run a trademark check before publishing) |
| D2 | UI | Side panel first; one small optional button on GitHub pages |
| D3 | Language and build | TypeScript strict, esbuild, plain DOM |
| D4 | Storage | Settings in `chrome.storage.local`; secrets in extension-origin IndexedDB |
| D5 | AI tiering | T0 always; T1 Chrome built-in AI on when available; T2 your own key off until you opt in per provider; private repositories need an extra consent; Ollama and WebLLM deferred |
| D6 | GitHub Models and Copilot | GitHub Models not used (retired); Copilot handoff only |
| D7 | Writes to GitHub | None in v1 |
| D8 | Token | Optional read-only fine-grained token; public repositories work without one |
| D9 | Persona default | Asked on first run; Junior mode gives hints first |
| D10 | Minimum Chrome | 138 |
| D11 | License | MIT |
| D12 | Telemetry | None |
| D13 | P16 task-prompt builder and P17 agentic gatherer | Built behind a setting, off by default |

## Runtime dependencies
Name · license · reason. Added by Claude Code under CLAUDE.md rule 11.

## Questions for Gate A
Added by P01.
