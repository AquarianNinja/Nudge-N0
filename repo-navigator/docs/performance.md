# Performance measurements

| Metric                                   | Target       | Measured | Machine and date | Step     |
| ---------------------------------------- | ------------ | -------- | ---------------- | -------- |
| Normalize and index a 100k-entry tree    | O(n); record |          |                  | P07      |
| First sidebar render                     | record       |          |                  | P11      |
| Folder expand (lazy, then cached)        | record       |          |                  | P11      |
| Search latency per keystroke, 100k paths | about 50 ms  |          |                  | P13      |
| Content-script bundle size               | record       |          |                  | P12, P17 |
