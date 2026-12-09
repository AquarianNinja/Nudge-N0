[Paste the Standard Preamble here, then the text below.]

PHASE 3: DATA CORE, VERSIONING, LINEAGE, STORAGE AND SYNC. Tasks T-3.1 to
T-3.5. Services: CS-02, CS-03. Depends on: Phase 1 (can run in parallel with
Phase 2). Requirements: APP01-F008, APP01-F025, APP01-F025.1, APP07-F043,
APP01-F067, APP01-F067.1, APP01-F004, APP02-F015.

YOUR TASKS:
1. T-3.1 Canonical data model and Artifact Versioning service (CS-02).
   Entities per Section 18: Meeting, RecordingSession, Channel, Artifact,
   Version, Anchor, Person, Client/Project. One versioning service for
   transcripts, notes, templates, MindNotes, audio and voice profiles (X-09).
   Re-transcription with another model creates a new version (APP01-F008).
   Meeting recordings, imports, transcripts and notes are exempt from
   personal history retention (APP01-F025, F025.1). Non-destructive notes
   editing and regeneration with versions, comparison and restore
   (APP07-F043, resolves OQ-13).
2. T-3.2 State Machine Registry (CS-02). One machine per domain: Recording,
   Processing, Upload, Sync, Recovery, Deletion, Redaction, Bot, Action,
   Invitation, Enhancement (X-05, OQ-42). All UI labels derive from the
   registry; no feature defines its own status strings.
3. T-3.3 Artifact Lineage Graph (CS-02). Every derived artifact records its
   sources (X-13). A propagation job can enumerate all descendants of a
   meeting or a passage.
4. T-3.4 Storage, personal cloud library, Local Only enforcement (CS-03,
   APP01-F067 core safeguards, APP01-F067.1, APP01-F004). Offline-first,
   encrypted, conflict resolution, no silent overwrites. Opted-in meetings
   (never Local Only) stored in the account and visible on web, desktop and
   mobile. Local Only Mode lives in Settings with an expandable capability
   list, defaults overridable per meeting, no admin lock; requires an
   on-device summary model placeholder (OQ-02). A network test proves Local
   Only meetings never leave the device.
5. T-3.5 Live update delivery (APP02-F015). Silent refresh for owners and
   recipients that waits while the user has unsaved edits.

DO NOT BUILD: advanced sync schedules (APP01-F069, Should: modes and statuses
exist only as registry hooks), verifiable Local Only proof or data residency
(APP16-F002/F003, Could), team workspace sharing.

SWARM: per the Standard Preamble. SA-1 targets the Local Only network
guarantee and sync encryption; SA-4 exercises every registry machine's
transitions and conflict resolution; SA-5 verifies lineage registration is
structurally unavoidable for new artifacts.
