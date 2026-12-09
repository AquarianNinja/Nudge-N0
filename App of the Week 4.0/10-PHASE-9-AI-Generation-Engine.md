[Paste the Standard Preamble here, then the text below.]

PHASE 9: AI GENERATION ENGINE. Tasks T-9.1 to T-9.8. Services: CS-10, CS-14,
CS-20. Depends on: Phase 8 (T-9.1 needs T-2.3 from Phase 2), Phase 3 (T-3.1,
T-3.3), and T-10.1 (Phase 10a) for T-9.7 and T-9.8. Requirements: APP01-F048,
APP01-F039, APP01-F039.1, APP01-F039.2, APP01-F022, APP07-F042, APP07-F048,
APP07-F045, UF-01, UF-01.1, UF-01.2, APP13-F002, APP06-F002, APP12-F001.

YOUR TASKS:
1. T-9.1 Prompt-injection guard and evidence linking (APP01-F048,
   release-blocking RG-01). Defence in depth against direct and indirect
   injection; all meeting and external content untrusted; enforcement
   outside the AI model; input screening, suspicious-instruction detection,
   output validation, least privilege, server-side authorisation. Meeting
   content can never trigger emails, sharing, uploads, deletion,
   integrations, credential disclosure or security changes. Suspicious
   statements kept in transcript when relevant, never executed. Regression
   tests for spoken, document, impersonation, multilingual, hidden-content,
   tool-request and leakage attacks plus false-positive measurement. Never
   claims complete immunity.
2. T-9.2 Template and Prompt Library (APP01-F039, F039.1, F039.2). Typed
   items (X-08): note, MindNote, report, scorecard section. Each template
   bundles AI instructions, sections, models, clean-up mode, tone, Local
   Only defaults. Built-ins: Executive Summary, Detailed Meeting Minutes,
   Action Items, Business Requirements, Technical Discussions, Client
   Meeting Notes, Decision Logs, Custom. Create, edit, duplicate, rename,
   organise, enable, disable, delete; per-template sections, custom prompts,
   detail level, style, output format, structured extraction. Global default
   with per-meeting override; preview before generation; several note
   formats from one transcript without re-transcription. Extract decisions,
   actions, owners, deadlines, risks, dependencies, assumptions, unanswered
   questions; mark anything not established; link notes to transcript
   segments via timestamps; no fabrication. In-progress generation keeps its
   template version; editing or deleting a template never affects past
   notes; switching shows a cost estimate and creates a new version
   (F039.1). Scorecard section type grades meeting coverage with
   evidence-linked results; NO person performance scoring (F039.2).
3. T-9.3 Notes generation, regeneration, publish, official vs personal
   summary, safe links (APP01-F022, APP07-F042, APP07-F048). Automatic after
   transcription or manual; regeneration; editable output; processing
   status; transcript kept separately; budget-aware automatic generation
   (auto within approved budget, pause above it). Official summaries NEVER
   use My Thoughts; optional owner-only Private Personal Summary from
   selected My Thoughts kept in Office Diary; personal interpretations
   marked separately from facts. Full real URL shown before opening any
   link; confirmation in shared and web-viewer notes; nothing opens
   automatically.
4. T-9.4 Meeting titles (APP07-F045). Priority user > calendar > AI >
   date/time; AI title auto-applied ONLY when blank, otherwise suggestions;
   styles and preferences respect Custom Dictionary terms; on-device for
   Local Only; never sent to cloud just for a title.
5. T-9.5 MindNote with Pins and Discussion Evolution (UF-01, UF-01.1,
   UF-01.2). Automatic generation that never invents; interactive map
   (layouts, themes, full screen); audio-linked nodes; MindNote Timeline;
   Mind Map / Timeline / Evidence Explorer views; topic relationships
   (stated vs suggested); templates; Custom Dictionary support; speaker
   filters; search linked to APP07-F047; non-destructive editing;
   action/question nodes linking to the Action Center; private owner
   annotations; export (PDF, PNG, SVG, Markdown, editable mind-map) and
   presentation; sharing private by default, read-only; deletion within
   APP01-F060.2; cost transparency; Local Only on-device. Pins: pin/unpin
   nodes, My Pins section with jump to node, transcript and audio; private
   notes, labels, categories; survive layout changes and regeneration;
   owner-only; stored as Anchors. Discussion Evolution: Decision Evolution
   core view (proposal -> alternatives -> objections -> clarifications ->
   decision, with evidence; "unresolved" never invented) plus the enhanced
   Topic Evolution view as a Should-tier hook.
6. T-9.6 Infographics and scorecards (APP13-F002, APP06-F002). One-tap
   static, shareable one-page visual summary (decisions, timeline, owners);
   exported via the export service; no person scoring anywhere.
7. T-9.7 Multi-meeting and recurring reports (APP12-F001). Report builder:
   meetings by date, client, project, series, tag plus report templates;
   cited, saved, exportable; recurring schedules; R1 delivery in-app and
   email; budget check per run; private by default; never ranks or scores
   people; one shared engine with the scheduler (X-03).
8. T-9.8 Shared drafting service and Retrieval and Answer service
   (enabling). Audience-aware permission filter (X-10) on top of T-10.1's
   index; reused by the Action Center, NanoBots, recipients, MCP and later
   Ask AI.

DO NOT BUILD: Ask AI screens (APP07-F044), Live Copilot (APP03-F002),
automatic template selection (APP01-F045), advanced template settings
(APP01-F044), meeting context for the AI (APP01-F043), backup model
(APP01-F009), Skills library (APP04-F004.1), Recipes (APP05-F001), personal
AI memory (APP13-F003). The shared drafting service exists because APP01-F052
needs it, not because F051 ships.

SWARM: per the Standard Preamble. SA-1 runs the full APP01-F048 regression
suite and adds novel attacks; SA-5 verifies every generation call passes
metering, evidence links resolve through lineage, and templates version
correctly; SA-6 confirms no person scoring anywhere and that official
summaries never read My Thoughts.
