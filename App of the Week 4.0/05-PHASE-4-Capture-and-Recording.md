[Paste the Standard Preamble here, then the text below.]

PHASE 4: CAPTURE AND RECORDING SESSIONS. Tasks T-4.1 to T-4.9. Services:
CS-04, CS-14. Depends on: Phase 3 (T-3.1, T-3.3 for T-4.9). Requirements:
APP01-F024, APP07-F018, APP01-F058, APP07-F016, APP01-F055, APP01-F055.1,
APP16-F001, APP02-F039, APP01-F059, APP01-F061, APP01-F061.1, APP01-F062,
APP07-F023, APP13-F001.

YOUR TASKS:
1. T-4.1 RecordingSession engine and channel model (APP01-F024, APP07-F018,
   APP01-F058). One session model for every capture source: phone, iPad,
   desktop, web, watch, phone-as-mic channels, bot, import (X-12). Online
   call capture supports all four R1 methods: speaker capture, meeting bot
   hook, desktop app, import afterwards. One meeting per account; other
   devices join as microphone channels with the join-or-separate prompt.
   Several phones in one room each feed a separate channel for later
   multichannel merge (APP01-F020).
2. T-4.2 Consent Gate service (CS-14, APP07-F016). No audio captured before
   required consent (X-16). Rule A by default; standing consent (Rule C)
   implemented but disabled until legal approval. Consent never assumed from
   templates, past meetings or relationships; post-recording confirmation
   never substitutes; recording consent distinct from biometric consent.
3. T-4.3 Mobile quick start, Live Activities, context-preserving retry
   (APP01-F055, APP01-F055.1). Action Button, Back Tap, AssistiveTouch,
   Shortcuts via App Intents with guided onboarding. Explicit start, visible
   indicator, elapsed time, pause/resume/stop. Live Activity on Lock Screen
   and Dynamic Island. Handles calls, mic conflicts, storage and permission
   changes; never assumes call-audio capture. Retry keeps template, mode and
   configuration; never bypasses consent; no duplicate sessions; clear reason
   when retry is unavailable. Android equivalent priority left to OQ-29.
4. T-4.4 Desktop capture with meeting detection (APP16-F001). Detects
   Zoom/Teams/Meet calls and prompts "Meeting detected: Record?"; never
   silent auto-recording; links to the calendar event when Phase 12 exists.
5. T-4.5 Browser microphone recording in the owner web app (APP02-F039).
   Microphone-only, microphone choice, permission recovery guidance;
   online-call warning pointing to desktop app, bot or speakerphone; consent
   per the Gate; saves to the personal cloud library; Local Only clearly
   unavailable on the web.
6. T-4.6 Apple Watch remote control and bookmarks (APP01-F059). Start, pause,
   stop; tap-to-bookmark timestamped markers stored as Anchor entities (X-06)
   that link into notes. Watch recording itself (APP01-F059.1) is Should
   Have: hook only.
7. T-4.7 Feedback, sound meter, forgot-to-stop safeguards (APP01-F061,
   APP01-F061.1, APP01-F062). Event-specific sounds and haptics, profiles
   Silent / Haptics Only / Sounds Only / Sounds + Haptics, feedback only
   after confirmed state change, never suppressing OS indicators. Live sound
   meter on every platform; silence alert in the first seconds with switch
   microphone / check permissions / continue; never stops recording
   automatically. "Still recording?" prompt after long silence or calendar
   end time; automatic stop only without response; always saves.
8. T-4.8 Resume a saved meeting (APP07-F023). Resumed meeting counts as the
   active recording; consent re-checked on resume; duration limit per
   session; regeneration through the budget check; gaps marked; speaker
   names carry forward under the never-guess rule; resume window a
   configurable placeholder (OQ-43).
9. T-4.9 Photo moments (APP13-F001). User-taken photos pinned to the
   timestamp as Anchors with OCR text, searchable, covered by redaction
   lineage.

DO NOT BUILD: Watch recording (APP01-F059.1), template-based start
(APP01-F057), in-call add-ons (APP11-F003), ambient capture (APP14-F001,
legal-gated Should), phone-call capture (APP05-F004, excluded), meeting video
(APP02-F006, excluded).

SWARM: per the Standard Preamble. SA-4 is critical here: interrupted flows,
mic conflicts, permission revocation mid-recording, crash during capture,
resume edge cases. SA-1 verifies no capture path bypasses the Consent Gate.
