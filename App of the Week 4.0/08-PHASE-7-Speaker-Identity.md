[Paste the Standard Preamble here, then the text below.]

PHASE 7: SPEAKER IDENTITY. Tasks T-7.1 to T-7.3. Service: CS-08. Depends on:
Phase 6 (T-6.3), T-1.2 flags for T-7.3. Requirements: APP01-F016, APP01-F018,
APP01-F017, APP01-F017.1, APP01-F017.2, APP07-F002, APP07-F003, APP07-F003.1,
APP07-F004, APP07-F006, APP07-F008, APP07-F009, APP07-F010, APP07-F011,
APP07-F014, APP07-F012.

YOUR TASKS:
1. T-7.1 Diarization engines, local and online (APP01-F016, APP01-F018).
   Both engines available in R1; online engine uses provider-native speaker
   labels where available.
2. T-7.2 Identity Resolution service and all naming sources (the rest except
   F012). Precedence (X-14): Manual > consented recognition > meeting-window
   names > high-confidence clues > Speaker N. Unresolved speakers always stay
   "Speaker N"; never guess (APP07-F004). Renames: scope choice (this line
   only, or everywhere), instant propagation through transcript, notes and
   action-owner display while respecting user edits (APP01-F017.1). Stable
   internal speaker IDs; renames change display labels only and never
   reassign actions, deadlines, decisions or facts; ownership changes only
   via the separate user-authorised reassignment workflow (APP01-F017.2,
   feeding Phase 9's Action Center work); correction history and audit.
   Desktop live names from the meeting window with the macOS Accessibility
   permission and the Windows OQ-37 placeholder; fallback to Speaker N
   (risk R-07). Contact matching on-device, governed by APP07-F010: contacts
   only with explicit revocable permission; contact match is evidence, never
   proof; contact-only names never shown, stored, synced or exported as
   shared labels; no leaks via summaries, exports, search, notifications,
   integrations or MCP; contacts never sent to cloud AI; export-time prompt
   (OQ-39 placeholder); automated privacy tests. Speaker names from
   conversation clues with confidence assessment, people-mentioned vs
   speaking distinction, automatic application only above the OQ-38
   threshold, otherwise suggestions with a review screen; corrections
   propagate without changing substance. Split and merge speakers saved as
   tracked edits, re-analysis follows Local Only. Situation matrix
   (APP07-F014): desktop online call = live window names refined after;
   in-person phone = Speaker N live plus consented matches; uncertain =
   Speaker N live, suggestions after. Identity warning in transcript view
   and before export or share (APP07-F011).
3. T-7.3 Consent-based cross-meeting recognition behind the RG-02 flag
   (APP07-F012). Build fully, ship DISABLED: consent-based enrolment of
   returning speakers via speaker embeddings with stable IDs; incremental
   learning from verified examples only with versions and rollback; no
   training of shared models; Speaker Profile Management; calibrated
   thresholds, uncertain stays unknown; review/confirm/reject/merge/correct;
   biometric data encrypted, local-first, separate from shared records;
   deletion and withdrawal; Speaker Recognition and Learning settings
   section.

DO NOT BUILD: invitee matching (APP07-F003.2, Should), manual names
surviving reprocessing as a feature (APP07-F007: first-release rule is that
renamed versions keep names, new cloud versions start automatic), editor
renames in shared meetings (APP07-F013, later), You/Them labels (APP07-F001,
excluded), any accent conversion (APP09-F002, excluded).

SWARM: per the Standard Preamble. SA-1 runs the APP07-F010 automated privacy
tests and hunts contact-name leaks across every surface; SA-4 tests the
precedence rule against conflicting sources; SA-6 confirms F012 ships
disabled behind the RG-02 gate.
