# Security policy

## Reporting a vulnerability

Please report security problems privately: use GitHub's **Report a vulnerability** under the repository's _Security_ tab (private security advisory), or contact the maintainers directly if you cannot use it. Do not open a public issue for anything you believe is exploitable.

Include what you found, how to reproduce it, and the impact. You will get an initial response within 7 days, and a fix or mitigation plan within 30 days for accepted reports. We credit reporters in the changelog unless they prefer otherwise.

## Scope

- The extension's permission and token model (see `docs/security.md` for the threat model as built).
- Anything that would let a web page, content script, or GitHub-controlled content read the token, execute code, or exfiltrate data.

Out of scope: vulnerabilities in github.com itself (report to GitHub's Bug Bounty), in the GitHub REST API, or requiring a malicious extension with equivalent permissions.

## Supported versions

Only the latest tagged release and `main` receive security fixes.

## Design invariants (violations of these are vulnerabilities)

- The GitHub token lives only in extension-origin IndexedDB, is read only by the service worker, and is only ever sent to the configured API origin.
- Content scripts can never obtain the raw token, by message or by readable storage.
- Repository-controlled strings are never rendered as HTML (`innerHTML` with untrusted input), never passed to `eval`, and external links are scheme-guarded.
- No remote code, analytics or telemetry.
