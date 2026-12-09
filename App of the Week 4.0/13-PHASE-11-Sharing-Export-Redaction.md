[Paste the Standard Preamble here, then the text below.]

PHASE 11: SHARING, DATA RIGHTS, EXPORT, DELETION AND REDACTION. Tasks T-11.1
to T-11.6, plus T-2.5 from Phase 2. Services: CS-15, CS-16, CS-14, CS-01.
Depends on: Phase 3, Phase 9 (T-9.3 for exports), Phase 6 (T-6.2, T-6.5 for
redaction). T-11.1 must complete before Phase 10's T-10.2/T-10.3.
Requirements: APP07-F031, F032, F032.1, F033, F033.1, F033.2, APP08-F002,
APP07-F035, F035.1, APP02-F022, APP01-F023, F023.1-F023.4, APP02-F024,
APP01-F060, F060.1, F060.2, APP05-F003, F003.1, APP02-F035, APP02-F037,
APP02-F036.

YOUR TASKS:
1. T-11.1 Access Policy engine, invitations, links, passwords, mobile share
   sheet (CS-15). One policy engine evaluated by every sharing path (X-11).
   Default visibility: Only people invited; public link opt-in, summary
   only, anonymous, disable-able (APP07-F031). Per-part control (audio,
   transcript, summary, notes, actions): sharing one part never exposes
   another; per-recipient selection; public links never expose transcript,
   audio, detailed notes or private speaker info. Identity detail by access
   level (F032.1): emails and photos only for transcript-level readers.
   Invitations: internal and external recipients with External Recipient
   indicator; recipients without accounts must register and sign in; per-
   recipient parts; review before sending; nothing sent without explicit
   confirmation. Access review and revocation (F033.1): central view, modify
   without re-inviting, revoke individuals or groups, optional expiry, link
   rotation never expands audience, deleting the meeting stops links. Mobile
   share sheet (F033.2): swipe-to-share, participant chips, Add All
   Participants (reviewable), pasted lists; nothing sent until confirmed.
   Password-protected links (APP08-F002): optional on public and invitation
   links, wrong-attempt limits, works with expiry and rotation, never
   unlocks more than summary-only on public links.
2. T-11.2 Recipient web viewer, recipient notes, private AI chats
   (APP07-F035, F035.1, APP02-F022). Read-only web viewer plus in-app
   viewing with identical permissions; recipients sign in; latest PUBLISHED
   version only; new private parts never auto-visible. Recipients write
   private notes into their own My Thoughts linked to the shared meeting;
   removed after online-confirmed revocation; optional view-online-only.
   Owner's AI chats never shown to recipients; recipients' chats private.
3. T-11.3 Export and render service, Copy All, bookmark digest, full account
   archive (CS-16, APP01-F023 and sub-requirements, APP02-F024). Audio: MP3,
   WAV, M4A, FLAC plus original. Transcript: PDF, DOCX, TXT, Markdown, CSV,
   JSON (speakers, timestamps, channels), SRT, VTT; original or corrected;
   name/timestamp options; sections; XLSX with A timestamp, B speaker,
   C words, D actions (OQ-15 placeholder). Notes: PDF, DOCX, TXT, Markdown,
   HTML with template structure preserved. Complete package as ZIP with
   customisable naming; previews; saved preferences. Copy All quick action;
   no "(You)" labels by default. Copy as Markdown (F023.1): consistent
   headed order, choose parts, "Include My Thoughts" owner-only, OFF by
   default. Copy shortcuts (F023.2). Full account archive (F023.3): ZIP with
   START-HERE.html, Archive-Manifest.json, Export-Report.pdf, folders 01-13;
   owner's own content only; folder 06 included by default; voice profiles
   as consent records only, no fingerprints. Bookmark digest (F023.4):
   optional Key moments section from Bookmarks, off by default for shared
   exports. Export FREE on every plan.
4. T-11.4 Discard, Recently Discarded, deletion lifecycle (APP01-F060,
   F060.1, F060.2). Mandatory confirmation; Recently Discarded with
   configurable 7-day default; permanent deletion with second confirmation.
   Short-recording Keep/Discard prompt; typed My Thoughts preserved. Content
   inventory before deletion: only artifacts that exist, "Not Created"
   shown, counts and sizes; My Thoughts kept and unlinked by default;
   meeting-owned MindNotes deleted/recovered with the meeting; removed from
   search, Action Center and AI retrieval; shared links revoked on entering
   Recently Discarded; meeting-derived voice examples removed with
   disclosure; restored meetings return private without reinstating revoked
   access; bulk deletion with combined impact review; legal holds respected.
5. T-11.5 Redaction Studio and AI suggestions (CS-14, APP05-F003, F003.1).
   Five stages: Select Content, Refine Audio Range, Review Impact,
   Authorise, Review Status; nothing applied by closing or swiping. Waveform
   editor with precise handles; silence replaces audio; timeline preserved.
   Reason categories; Impact Preview across all versions, audio, notes,
   MindNote, AI chats, search, NanoBots, Action Center, recipients, voice
   examples, sync, exports. Before/After preview; biometric or secure
   confirmation, never a swipe alone; never triggered by transcript text,
   chat or NanoBots. Immediate protection, then redaction of ALL versions
   (explicit exception to preserve-originals rules). Statuses per the
   registry; privacy-safe audit that never stores removed content; restored
   meetings cannot bring back redacted passages; Local Only on-device;
   premium native design on iPhone, iPad multi-panel, Android, desktop and
   web. AI suggestions optional and switchable (credentials, IDs, financial
   details), marked unconfirmed, never delete automatically.
6. T-11.6 Training opt-in and provider data rules (APP02-F035, APP02-F037).
   Opt-in only, OFF by default on every plan; Team/Enterprise never;
   contributions limited to de-identified feedback and corrections, no
   audio, voices or biometric data; Local Only and regulated accounts always
   excluded. Pro: zero/minimal-retention providers with contractual
   no-training terms; "Where your data goes" page; BYOK notice.
7. T-2.5 Account closure (APP02-F036, from Phase 2). Cancelling never
   deletes data; export-everything prompt (F023.3); 30-day grace with
   restore; shared links, MCP and calendar revoked immediately; voice
   profiles deleted immediately; permanent deletion incl. backups within a
   stated configurable period; completion confirmation.

DO NOT BUILD: organisation sharing policy tiers (APP07-F030), recipients
asking AI (APP05-F005), Slack/Teams delivery (APP01-F042 later parts).

SWARM: per the Standard Preamble. SA-1 treats every share path as an attack
surface: link rotation, expired links, revoked recipients, password
brute-force, redaction completeness; SA-5 verifies deletion and redaction
propagation through the lineage graph end to end.
