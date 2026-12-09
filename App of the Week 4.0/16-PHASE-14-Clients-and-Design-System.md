[Paste the Standard Preamble here, then the text below.]

PHASE 14: CLIENT APPLICATIONS AND DESIGN SYSTEM. Tasks T-14.1 to T-14.3.
Service: CS-21. T-14.1 starts right after Phase 0 and runs in parallel with
everything; T-14.2 follows T-4.1; T-14.3 is the final parity sweep.

YOUR TASKS:
1. T-14.1 Design system: shared tokens and components, premium native
   direction, light/dark, accessibility per the approved X-23 default
   (WCAG 2.2 AA). Consumed by every client; no client defines its own
   styles.
2. T-14.2 Client shells and navigation for all seven clients: iPhone,
   iPad (first-class optimised), Android, Mac/Windows desktop (full app:
   transcribe, notes, library), owner web app, read-only recipient web
   viewer, Apple Watch (remote control and bookmarks). Each client
   consumes the shared service layer; no client duplicates service logic.
3. T-14.3 Client feature completion and parity verification against the
   approved parity matrix (X-18 proposed default: all R1 features on
   iPhone, iPad, Android, desktop and owner web, except CLI, meeting
   detection and window-name reading desktop-only; keyboard iPhone-only;
   watch = remote and bookmarks; Local Only not on web; recipients use the
   viewer). Every R1 feature reachable on each platform per the matrix.

DO NOT BUILD: Watch recording (APP01-F059.1), Wear OS (OQ-30), floating
notepad (APP07-F024.1), platform features outside the parity matrix.

SWARM: per the Standard Preamble, with SA-2 and SA-3 running per client and
per screen; SA-5 verifies no client bypasses services with local
reimplementations; SA-6 checks the parity matrix item by item.
