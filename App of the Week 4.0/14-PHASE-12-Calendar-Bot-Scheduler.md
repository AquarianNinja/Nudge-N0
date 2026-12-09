[Paste the Standard Preamble here, then the text below.]

PHASE 12: CALENDAR, BOT, SCHEDULER AND DEVELOPER TOOLS. Tasks T-12.1 to
T-12.5. Services: CS-13, CS-19. Depends on: Phase 2 (T-2.1, T-2.3), Phase 4
(T-4.2), Phase 10 (T-10.2), Phase 11 (T-11.3 for T-12.5), T-1.4.
Requirements: APP07-F017, F017.1, F017.2, F017.4, APP02-F011, APP07-F052,
APP02-F002, F004, F005, F007, F008, F009, F012, APP10-F003, APP01-F076,
APP01-F078.

YOUR TASKS:
1. T-12.1 Calendar service (APP07-F017, F017.1, APP02-F011, APP07-F052).
   Read/write; link a recording to its calendar event at start (meetings
   starting within 5 minutes or in progress, or New meeting); expired
   calendar banner only, one-tap Reconnect, no proactive health checks;
   recording notice in calendar invites, explicit action per meeting or a
   user-enabled default, organiser-owned meetings only, legal-approved
   default wording, calendar write permission requested only when first
   enabled.
2. T-12.2 Bot platform for five meeting services (APP02-F002, F004, F005,
   F007, F008, F009, F012). Zoom, Google Meet, Microsoft Teams, Webex,
   GoToMeeting at launch. Auto-join OFF by default; scopes: all, only
   meetings I organise, only internal, keyword matches; per-meeting
   override; skips declined/skipped occurrences, no link, expired calendar,
   insufficient credits or budget; where consent is required and no
   legally approved standing consent exists, the bot does not join without
   confirmation; bot posts a recording notice in the meeting chat on
   joining. Smart meeting-link detection: real links prioritised, passcodes
   read from invite text, allow-list only, non-meeting links rejected with
   reason, user can override. Custom bot name: free text up to 50
   characters, no forced AI marker. Leaving rules: 60 s after everyone
   leaves, 15 min if nobody joins, 18 min in waiting room, 10 min with only
   bots after 20 min; every exit saves; reasons shown; "Leave now" button.
   Credit hold before joining via the plan engine, 60 min reservation if
   unknown; never interrupted mid-meeting; time beyond reservation becomes
   an approved pending charge or on-device processing. One bot per meeting
   per account, default max 3 concurrent via the plan engine; device-plus-
   bot prompt per APP07-F018. Bots record audio only, never video.
3. T-12.3 Bot Meeting Management, delegation, briefings, alerts
   (APP07-F017.2, F017.4). Upcoming list (today + 4 days) with per-meeting
   actions (Send bot, Record here). Bot Center statuses: scheduled,
   joining, waiting, recording, processing, completed, failed, cancelled.
   Conflict awareness suggests bot coverage; a clash never authorises the
   bot by itself. Manual delegation and Paste Meeting Link for meetings not
   on the calendar. Pre-meeting delegation instructions guide focus without
   authorising action. My Absence Briefing and Questions for Me feeding the
   Action Center. Bot never votes, approves, commits or speaks for the
   user. Failure alerts with specific causes (not admitted, organisation
   blocks bots, invalid link, insufficient credits, expired calendar,
   unsupported platform); push plus optional email; one alert per meeting
   per cause within 30 minutes.
4. T-12.4 Booking scheduler, advanced (APP10-F003). Booking pages showing
   free/busy only; spam limits; calendar write requested when enabled.
   Video links: user's personal link by default plus automatic
   Zoom/Meet/Teams link creation where connected. Advanced at launch:
   durations, working hours, buffers, minimum notice, daily limits, time
   zones, reschedule/cancel, multiple meeting types, custom questions,
   reminders, approval or payment steps. Booking payments separate from
   app subscription billing; payment provider behind the OQ-55
   placeholder; reminders behind OQ-56. Booked meetings can carry the
   recording notice and be marked for the bot (consent per APP02-F002).
5. T-12.5 CLI, deeplinks, built-in document exports (CS-19, APP01-F076,
   APP01-F078). CLI in Settings > Advanced Settings > Developer Tools, OFF
   by default; when off, no CLI operations possible; shares services with
   the desktop UI; secrets never in arguments, history or logs; approvals
   for consequential actions; Windows and macOS. Deeplinks: navigation
   links Must Have (F078.1); action links always confirmed (F078.2, Should
   Have: hook only). Google Docs export uses the narrow "only files this
   app creates" permission.

DO NOT BUILD: Lock Screen widget (APP07-F017.3), automatic output
destinations (APP01-F042), email assistant (APP11-F001), Slack/Teams
(APP04-F005), in-call add-ons (APP11-F003).

SWARM: per the Standard Preamble. SA-1 attacks bot join flows, calendar
token storage, CLI argument handling and booking pages; SA-4 tests bot
leaving rules, credit holds and alert dedupe; SA-6 confirms the bot never
acts beyond the recording notice.
