[Paste the Standard Preamble here, then the text below.]

PHASE 8: TEXT PROCESSING PIPELINE. Tasks T-8.1 to T-8.3. Service: CS-09.
Depends on: Phase 6 (T-6.3; can run parallel with Phase 7). Requirements:
APP01-F011, APP01-F026, APP01-F027, APP01-F033, APP01-F028, APP01-F029,
APP01-F030, APP01-F031, APP01-F034, APP01-F035, APP01-F036.

YOUR TASKS:
1. T-8.1 Dictionary, categories, limits, personal learning (APP01-F011,
   F026, F027, F033). Settings > Dictionary with vocabulary categories, each
   with a toggle; about 15 industry categories at launch (Insurance, IT,
   Financial Services, Legal, Medical named; full list configurable). AI/ML
   learning from transcripts refines recorded and live transcription;
   personal in R1, team-wide later (F067 hook); Local Only meetings share
   learned words only, never transcripts. Custom dictionary fed by
   categories and learned words for cloud models. Limit handling: never drop
   terms silently; rank for live mode (attendee names first, then most
   used); indicator when terms did not fit; full list for the post-meeting
   cloud pass.
2. T-8.2 Replacement pipeline (APP01-F028, F029, F030, F031). Personal rules
   only; several variants per rule; Advanced mode inside Custom Dictionary
   with Simple Mode and Advanced Regex Mode, dynamic replacements, case
   sensitivity, whole-word matching, rule priorities, conflict detection,
   live preview, undo, pattern validation, safe execution limits, per-rule
   on/off; originals preserved. Default timing: after transcription, before
   AI; optional after-AI stage with preview and undo; each stage on/off
   independently; correction history; reprocessing and note regeneration
   when rules change; replacements must not change factual meaning (OQ-19
   placeholder test).
3. T-8.3 Clean-up modes, tone, smart paragraphs (APP01-F034, F035, F036).
   Modes Verbatim, Standard, Professional, on-device, reusing the F004
   summary model; filler removal, punctuation, capitals, grammar,
   restructuring, paragraphing, terminology. Global default with per-meeting
   override; originals, versions, before/after comparison, undo, editing,
   regeneration. Never fabricates or silently alters intent, terms, figures,
   dates, commitments or decisions; if on-device capability is insufficient,
   say so; never silently falls back to cloud. Clean-up tone as a separate
   setting (OQ-22 placeholder for the interaction). Smart paragraphs: new
   paragraph at each speaker change; about 45 words or 4 sentences within
   monologues.

DO NOT BUILD: spoken punctuation commands (APP01-F037), rule and dictionary
import/export (APP01-F079), vocabulary hints research (APP01-F032).

SWARM: per the Standard Preamble. SA-1 fuzzes the regex engine for
catastrophic backtracking and injection through replacement rules; SA-4
tests the pre/post-AI staging orderings and undo chains; SA-6 verifies
meaning-preservation tests exist even with the OQ-19 placeholder.
