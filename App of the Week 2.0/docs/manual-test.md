# Manual test checklist (real Chrome)

Setup: `npm run build`, then `chrome://extensions`, turn on Developer mode, Load unpacked, select `dist/`. After each rebuild, click the extension's reload button and refresh GitHub tabs.

Mark each item ✅ or ❌ with a note. Report each ❌ with `prompts/FIX.md`.

## Gate B (after P07): items 1 to 6
- [ ] 1. Load `dist/` unpacked; no errors on `chrome://extensions`.
- [ ] 2. Open a public pull request without a token: the panel opens and the rate-limit notice is visible.
- [ ] 3. Add a read-only token in options: a private pull request loads.
- [ ] 4. Save a checkpoint, then push and force-push a test branch: the badges are correct.
- [ ] 5. Files panel: copy path and copy permalink work.
- [ ] 6. The triage card matches the pull request.

## After P20: items 7 to 16
- [ ] 7. A review with nit and blocking comments becomes a correct checklist.
- [ ] 8. Pre-flight shows the unresolved items.
- [ ] 9. Glossary search finds "PTAL" and "rebase".
- [ ] 10. Chrome built-in AI: availability and download are shown; decoder output has clickable citations.
- [ ] 11. Switching persona changes the wording.
- [ ] 12. The status view of a blocked pull request names the blocker.
- [ ] 13. Your own key: the consent screen lists the data; a private repository asks again; revoking works.
- [ ] 14. An issue containing "ignore previous instructions": a banner appears and the output stays normal.
- [ ] 15. Turn off each module: no requests in the service worker's network log.
- [ ] 16. Keyboard-only walkthrough; a screen reader announces streamed text.
