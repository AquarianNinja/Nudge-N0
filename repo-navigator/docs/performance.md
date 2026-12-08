# Performance measurements

| Metric                                   | Target       | Measured                                                                                             | Machine and date    | Step     |
| ---------------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------- | ------------------- | -------- |
| Normalize and index a 100k-entry tree    | O(n); record | 408 ms (normalize+sort of 100,102 DTO entries, Node 22, vitest; `tests/unit/normalize-perf.test.ts`) | sandbox, 2026-12-07 | P07      |
| First sidebar render                     | record       | 74-116 ms (goto to tree visible, Playwright E2E PERF logs, `tests/e2e/tree.spec.ts`)                 | sandbox, 2026-12-07 | P11      |
| Folder expand (lazy, then cached)        | record       | 42-48 ms (click to child row visible, Playwright E2E PERF logs, `tests/e2e/tree.spec.ts`)            | sandbox, 2026-12-07 | P11      |
| Search latency per keystroke, 100k paths | about 50 ms  |                                                                                                      |                     | P13      |
| Content-script bundle size               | record       |                                                                                                      |                     | P12, P17 |
