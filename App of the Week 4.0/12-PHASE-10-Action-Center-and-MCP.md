[Paste the Standard Preamble here, then the text below.]

PHASE 10 (remainder): ACTION CENTER AND MCP. Tasks T-10.2, T-10.3. Services:
CS-12, CS-11. Depends on: Phase 9 (T-9.8) and Phase 11 task T-11.1 (Access
Policy engine). Requirements: APP01-F052, APP01-F077, APP01-F077.1.

YOUR TASKS:
1. T-10.2 Unified AI Action and Follow-Up Center (APP01-F052 core). One
   center for personally attended, bot-attended and imported meetings. My
   Attention Required: questions to me, clarifications, approvals, actions;
   mentions never become accepted commitments. Categories: Questions for Me,
   Clarifications Required, Pending Decisions, Approval Requests, Assigned
   Actions, Suggested Follow-Ups, Draft Responses. Statuses: Needs Review,
   Pending Response, Draft Prepared, Answered, Completed, Dismissed,
   Awaiting Clarification. Evidence links (meeting, excerpt, speaker,
   timestamp, audio); filters by meeting, client, project, source, priority,
   due date, status. AI drafting via the shared drafting service; always
   editable, never sent automatically; owners and decisions protected per
   APP01-F017.2; Personal Follow-Up Briefing; AI prioritisation labelled
   separately from stated urgency.
2. T-10.3 MCP server, read-only, with guided connection (APP01-F077,
   F077.1). Read-only MCP server, OFF by default; granular permissions; no
   raw audio by default; OAuth for remote; per-request identity and
   permission checks; access history; Local Only never exposed remotely.
   Optional upcoming-calendar-events resource, OFF by default. Guided
   connection: in-app step-by-step setup, "Test connection", connected AI
   tools list with one-tap disconnect; setup guides for Claude, ChatGPT,
   Gemini, Cursor.

DO NOT BUILD: external execution from the Action Center (email sending,
Jira, scheduling: Could Have), "Send email to..." (APP02-F023), AI on
selected sections (APP01-F051), organisation-admin MCP switch (team release).

SWARM: per the Standard Preamble. SA-1 attacks the MCP surface first:
read-only enforcement, permission escalation, prompt injection via meeting
content reaching AI tools; SA-5 verifies draft responses never auto-send.
