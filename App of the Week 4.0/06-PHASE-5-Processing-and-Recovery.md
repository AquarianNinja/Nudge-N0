[Paste the Standard Preamble here, then the text below.]

PHASE 5: PROCESSING RELIABILITY AND RECOVERY. Tasks T-5.1 to T-5.3. Service:
CS-05. Depends on: Phase 3 (T-3.2 registry, T-1.4 notifications). Requirements:
APP01-F007, APP01-F007.1, APP01-F007.2, APP01-F007.3, APP01-F007.5,
APP01-F007.4, APP01-F007.6.

YOUR TASKS:
1. T-5.1 Processing Center, background queue, progress and ETA (APP01-F007,
   F007.1, F007.2). Continuous save; survives processing failure and crashes;
   retry from history. New recordings start while earlier meetings process;
   active recording has priority. Each meeting keeps its own audio,
   transcript, speakers, templates, dictionary and destinations; never
   combined. Central Processing Activity view with prioritize, pause, resume,
   retry. Honest states: Calculating Estimate, Waiting to Start, Estimate
   Unavailable; no countdown when paused or interrupted; 100% only when
   genuinely complete; Transcript Ready vs AI Notes Ready distinguished;
   Saved locally and Waiting for connection states; no duplicate dashboards
   with APP07-F022.
2. T-5.2 Offline upload and actionable diagnostics (APP01-F007.3, F007.5).
   Records offline; local audio kept until upload confirmed. Upload
   preferences: Wi-Fi Only (recommended), Wi-Fi and Mobile Data, Manual Only;
   large-file, metered and roaming controls. Statuses: Saved Offline, Waiting
   for Connection, Queued, Uploading, Uploaded, Paused, Upload Failed.
   Specific failure reasons with guidance (offline, VPN/proxy/firewall, slow
   connection, recoverable generation failure); automatic retries at
   increasing intervals; Retry reuses the existing upload, never duplicates;
   final too-short / no-meaningful-audio states without a Retry button.
3. T-5.3 Crash recovery and Recovery and Continuity Center (APP01-F007.4,
   F007.6). Recoverable audio kept; recovery notice on reopen;
   restore/review/save/discard per F060. Completed processing never repeated;
   duplicate cloud charges avoided. Microphone NEVER reactivated
   automatically after crash, force-close, reboot or power loss. Short
   interruptions: auto-resume only in the same authorised session with valid
   consent and available microphone; conservative user-adjustable threshold
   (OQ-51); gaps marked; manual Pause/Stop never overridden. Long
   interruptions: ask to continue, save or end; never shown as continuous.
   Web "Leave page?" warning during upload or browser recording. Completed
   sections, notes and MindNote nodes kept; edited notes never replaced by
   recovered drafts; retries never promised free. No duplicate bots or
   sessions on reconnect; deleted content never restored from stale queues.

EXIT CRITERION: it is provably impossible to lose a recording through any
failure path; SA-4 must try to break this and fail.

SWARM: per the Standard Preamble. SA-4 owns chaos scenarios here; SA-5
verifies every state used comes from the registry and that processing events
flow through the Phase 1 event bus and notification service.
