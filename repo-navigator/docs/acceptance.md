# Acceptance criteria

Status: Pass · Fail · Needs manual check. Evidence is a test file, a command, or a checklist item.

| #   | Criterion                                                                         | Planned verification                              | Evidence                    | Status |
| --- | --------------------------------------------------------------------------------- | ------------------------------------------------- | --------------------------- | ------ |
| 1   | Chrome loads the production directory as a valid MV3 extension                    | E2E smoke (P03); manual A                         |                             |        |
| 2   | A public repository shows exactly one sidebar                                     | E2E (P10); manual A                               |                             |        |
| 3   | The tree comes from documented API data, not page scraping                        | fixture tests (P07); review (P19)                 |                             |        |
| 4   | A complete recursive tree renders correctly                                       | E2E (P11)                                         |                             |        |
| 5   | `truncated: true` gives lazy loading; partial data never shown as complete        | fixture tests (P07); E2E (P11); manual C          |                             |        |
| 6   | A branch with slashes resolves correctly                                          | unit (P07); manual B                              |                             |        |
| 7   | Client-side navigation remounts features correctly                                | lifecycle E2E (P09)                               | tests/e2e/lifecycle.spec.ts | Pass   |
| 8   | Repeated navigation doesn't multiply observers, listeners or UI                   | 50-navigation E2E (P09)                           | tests/e2e/lifecycle.spec.ts | Pass   |
| 9   | Search runs locally on available tree data                                        | unit and no-network E2E (P13)                     |                             |        |
| 10  | Search reports incomplete coverage in lazy mode                                   | unit and E2E (P13)                                |                             |        |
| 11  | The current file can be revealed in the tree                                      | E2E (P11)                                         |                             |        |
| 12  | Keyboard-only users can operate the tree                                          | E2E and axe (P11, P17); manual F                  |                             |        |
| 13  | Light and dark themes stay readable                                               | E2E theme switch (P10); manual F                  |                             |        |
| 14  | PR hierarchy works with paginated fixture responses                               | fixture and E2E (P14)                             |                             |        |
| 15  | Public repositories work without a token                                          | E2E (P08, P11); manual A                          |                             |        |
| 16  | The token stays in privileged storage and worker logic                            | lint rule (P02); unit (P05); security tests (P17) |                             |        |
| 17  | A content script can't obtain the raw token, by message or by readable storage    | security E2E (P17)                                |                             |        |
| 18  | The token is never logged                                                         | redaction unit tests (P06); security tests (P17)  |                             |        |
| 19  | Rate limiting is handled without request storms                                   | fixture tests (P06); manual H                     |                             |        |
| 20  | Settings survive worker termination and browser restart                           | E2E (P15); manual                                 |                             |        |
| 21  | The cache is bounded and clearable                                                | unit (P05); options E2E (P15)                     |                             |        |
| 22  | Unit, integration and E2E tests pass                                              | clean-state run (P19)                             |                             |        |
| 23  | `npm run build` succeeds from a clean `npm ci`                                    | clean-state run (P19)                             |                             |        |
| 24  | `npm run package` produces a Web Store-ready ZIP                                  | `verify:package` (P18)                            |                             |        |
| 25  | The manifest contains no unexplained permission                                   | `verify:package` (P18)                            |                             |        |
| 26  | PRIVACY, SECURITY, THIRD_PARTY_NOTICES and clean-room docs exist and are accurate | review (P19)                                      |                             |        |
| 27  | No competitor branding, assets or source were copied                              | review (P19); `docs/clean-room.md`                |                             |        |
| 28  | Third-party material has verified licensing and attribution                       | license check (P19)                               |                             |        |
| 29  | CI passes in GitHub Actions                                                       | Needs manual check until pushed (P18)             |                             |        |
| 30  | The README lets a new contributor build, test and load the extension              | clean-state walkthrough (P19)                     |                             |        |
