# Performance measurements

| Metric                                   | Target       | Measured                                                                                                                                                      | Machine and date    | Step |
| ---------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | ---- |
| Normalize and index a 100k-entry tree    | O(n); record | 408 ms (normalize+sort of 100,102 DTO entries, Node 22, vitest; `tests/unit/normalize-perf.test.ts`)                                                          | sandbox, 2026-12-07 | P07  |
| First sidebar render                     | record       | 74-116 ms (goto to tree visible, Playwright E2E PERF logs, `tests/e2e/tree.spec.ts`)                                                                          | sandbox, 2026-12-07 | P11  |
| Folder expand (lazy, then cached)        | record       | 42-48 ms (click to child row visible, Playwright E2E PERF logs, `tests/e2e/tree.spec.ts`)                                                                     | sandbox, 2026-12-07 | P11  |
| Search latency per keystroke, 100k paths | about 50 ms  | 33.8 ms worst of 5 queries (index build 430 ms; Node 22, vitest, `tests/unit/search.test.ts`; earlier runs 30-47 ms)                                          | sandbox, 2026-12-08 | P13  |
| Content-script bundle size               | record       | 59.1 KB (dist/content/content-script.js, production esbuild, `node scripts/build.mjs --production`; 39.2 KB at P12, grew with search + PR tree + P16 modules) | sandbox, 2026-12-08 | P17  |
