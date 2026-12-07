# Security, privacy, permissions

## Manifest baseline
- `permissions`: `storage`
- `host_permissions`: `https://api.github.com/*` per decision D11
- Content script: `https://github.com/*`
- MV3 module service worker; options page

Not allowed without a shipped feature that needs it and the user's approval: `tabs`, `history`, `cookies`, `webRequest`, `downloads`, `clipboardRead`, `clipboardWrite`, `scripting`, `<all_urls>`, broad optional host patterns, `web_accessible_resources`.
`docs/permissions.md` explains every manifest entry; `verify:package` fails on anything unexplained.

## Threat model (docs/security.md)
Hostile repository or file names and contents; XSS through file names; unsafe `innerHTML`; URL-scheme injection (`javascript:`); token exfiltration; compromised page JavaScript; spoofed messages; malicious Enterprise host input; cache poisoning and cross-account leakage; dependency and supply-chain risk.

## Rules
`textContent` for repository strings; URLs built from validated parts with per-segment encoding (spaces, `#`, `?`, `%`, Unicode, leading dots); navigation only to expected HTTPS origins; never execute repository content; no `eval` or `new Function`; Chrome's default MV3 content security policy; validated message shapes and senders; cache and credentials partitioned by host and credential slot; credential state cleared on token removal; secrets redacted from errors; token rules in spec/02.

## Privacy
No analytics, ads, tracking, telemetry, crash reporting, browsing-history collection or remote configuration. PRIVACY.md states exactly: what is stored locally; what is sent to GitHub and when the token is used; that no third party receives data; how to delete local data; how Enterprise host data will be handled once supported. Web Store disclosures must match behavior.
