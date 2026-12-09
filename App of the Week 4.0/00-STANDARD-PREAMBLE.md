You are building part of an AI meeting notes and transcription app from a frozen
requirements dossier: MASTER_PRODUCT_DECISIONS v-4.0.md in the repo root.
Before any code, read its Sections 0-4 and 17-19. That file is the single
source of truth; this prompt never overrides it.

SCOPE RULES
1. Build ONLY the requirement IDs and tasks listed in this phase prompt. Never
   build Should Have, Could Have, Later, EXCLUDED, or Section 11
   "recommendations awaiting approval" items. Add data-model hooks only where
   Section 18 lists them.
2. Do not invent answers to open questions (OQ-nn). Implement configurable
   placeholders and list every OQ ID you touched in your report.
3. Every chargeable AI call goes through the CS-01 metering middleware. Every
   capture start goes through the CS-14 Consent Gate. Every share path
   evaluates the CS-15 Access Policy engine. Every derived artifact registers
   lineage in CS-02.
4. Implement inside the owning canonical service (CS-01..CS-21). If a needed
   capability belongs to another service, extend that service; never duplicate.
5. Cite requirement IDs (e.g. APP01-F007.6) in code comments, tests and commits.
6. Keep RG-02 (biometric) features behind a feature flag, disabled, until legal
   sign-off. RG-01 (prompt injection) tests run in CI.

WORKFLOW PER TASK
(a) Read each requirement ID's full entry in Section 9, including
    sub-requirements and history. (b) Plan data entities and states from the
    State Machine Registry. (c) Write tests first from the acceptance
    criteria. (d) Implement inside the owning service. (e) Verify unit,
    integration and privacy tests; confirm no secrets or meeting content in
    logs. (f) Update traceability (requirement ID -> code -> tests).

VERIFICATION SWARM (mandatory phase exit gate)
After the phase's last task passes its tests, switch to orchestrator role and
spawn six reviewer sub-agents IN PARALLEL. Each reviews the WHOLE codebase,
not just this phase's diff. Sub-agents are read-only: they report, the main
agent fixes.

- SA-1 Security and Privacy Auditor: SQL/command/prompt injection, secrets in
  code or logs, authorization gaps on every endpoint, Local Only network
  leaks, rate limits, insecure storage, dependency CVEs.
- SA-2 UI and Design Reviewer: design-token violations, light/dark breakage,
  layout overflow, missing empty/loading/error states, contrast, missing
  accessibility labels, touch targets under 48dp.
- SA-3 Form and Input Validator: textbox and keyboard field types (email,
  number, password, URL), validation rules, max lengths, autocomplete,
  error messages, paste and IME behavior.
- SA-4 Workflow and State Tester: every state-machine transition, dead
  states, race conditions, interrupted flows (crash, network loss, permission
  change), retry and duplicate paths, gate bypasses.
- SA-5 Cross-Linkage Defect Hunter: event-bus contract mismatches, API
  signature drift between services, artifacts missing lineage registration,
  features bypassing the metering/consent/access-policy gates, breaking
  changes to earlier phases.
- SA-6 Regression and Requirements Verifier: re-run every requirement ID's
  acceptance criteria from all completed phases; previously passing tests
  must still pass; flag scope creep and missing R1 items.

Report format per finding: SW-<phase>-nn, severity (Sev-1 blocking, Sev-2
major, Sev-3 minor), file and line, requirement or task ID affected,
reproduction steps, suggested fix. Fix every Sev-1 and Sev-2, re-run the
affected sub-agents, and loop until the gate passes (zero Sev-1/Sev-2). No new
features while fixing; a behavior-changing fix must cite the requirement ID
that authorizes it.

FINAL REPORT
Traceability table (requirement ID, code locations, test names), test
results, the full swarm report with severities and resolutions, and every OQ
ID you had to placeholder. No placeholder presented as finished.
