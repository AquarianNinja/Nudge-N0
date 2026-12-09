You are building part of an AI meeting notes and transcription app from a
frozen requirements dossier: MASTER_PRODUCT_DECISIONS v-4.0.md in the repo
root. Before any code, read its Sections 0-4 and 17-19. That file is the
single source of truth.

PHASE 1: ENGINEERING FOUNDATION. Tasks T-1.1 to T-1.4. Services: CS-01,
CS-14, CS-20, CS-21. Depends on: the Phase 0 decisions (stack, hosting
region, approved X-rules). Requirements covered: APP01-F068 (Part 1).

YOUR TASKS:
1. T-1.1 Repository, CI/CD, environments, secrets management (APP01-F068
   Part 1). Reproducible builds for all chosen clients and the backend.
   Automated secret scan in CI. App-owned provider keys never ship in
   distributed apps; backend secrets management in place.
2. T-1.2 Shared service layer, event bus, feature flags, release-gate
   framework. RG-01 and RG-02 exist as enforceable, testable gates. Any
   feature can ship dark behind a flag.
3. T-1.3 Observability and privacy-safe logging (service CS-14). An automated
   test proves logs never contain audio, transcripts, notes, names or keys.
4. T-1.4 Notification service with dedupe and privacy-safe previews (X-17),
   and one scheduler/digest engine for reports, briefings and alerts (X-03).

DO NOT BUILD: any feature logic beyond these four infrastructure pieces; no
third-party analytics by default (APP01-F066 is Could Have); no accounts,
plans or billing yet.

VERIFICATION SWARM (mandatory phase exit gate): after T-1.4, spawn six
read-only reviewer sub-agents IN PARALLEL over the whole codebase.
- SA-1 Security and Privacy Auditor: secrets scan coverage, CI pipeline
  hardening, dependency CVEs, logging redaction proof.
- SA-2 UI and Design Reviewer: only where any UI exists (CI dashboards,
  sample screens); otherwise report N/A with justification.
- SA-3 Form and Input Validator: configuration and settings surfaces only;
  otherwise N/A.
- SA-4 Workflow and State Tester: event-bus delivery guarantees (at-least
  once, ordering), flag and gate enforcement paths, retry behavior.
- SA-5 Cross-Linkage Defect Hunter: service boundaries match CS-01, CS-14,
  CS-20, CS-21 ownership; no business logic leaked into infrastructure.
- SA-6 Regression and Requirements Verifier: APP01-F068 Part 1 acceptance
  criteria pass; nothing from later phases implemented.

Report format per finding: SW-P1-nn, severity (Sev-1 blocking, Sev-2 major,
Sev-3 minor), file and line, requirement or task ID affected, reproduction,
suggested fix. Fix every Sev-1 and Sev-2, re-run the affected sub-agents, and
loop until zero Sev-1/Sev-2 remain. No new features while fixing.

FINAL REPORT: traceability table (requirement ID, code locations, test
names), test results, full swarm report with resolutions, and every OQ ID you
had to placeholder (expect OQ-35 to need a placeholder later, not here).
