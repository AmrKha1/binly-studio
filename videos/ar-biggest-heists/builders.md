# builders — ar-biggest-heists (USAGE RUN, docs/MODEL-TEST.md)
| ch | model | score | fix rounds | gate real issues (round 1) | build time |
|---|---|---|---|---|---|
| shared | opus | ok | 0 | – | 22:00 → 22:32 |
| C01 | opus | 4 | 1 | yes (fixed by builder) | 22:32 → 23:07 |
| C02 | opus | 4 | 1 | 0 | 22:32 → 22:59 |
| C03 | opus | 4 | 1 | 0 | 22:32 → 22:56 |
| C04 | opus | 4 | 1 | 0 | 22:59 → 23:24 |
| C05 | opus | 3 | 1 (accepted) | yes (fixed by builder) | 23:02 → 23:26 |
| C06 | opus | 4 | 0 | yes (fixed by builder) | 23:17 → 23:44 |
| C07 | opus | 4 | 0 | 0 | 23:26 → 23:47 |
| C08 | opus | 4 | 1 | yes (fixed by builder) | 23:37 → 00:05 |
| C09 | opus | 4 | 1 | 0 | 23:44 → 00:14 (accepted) |
| C10 | opus | 3 | 1 | yes (fixed by builder) | 23:47 → 00:11 (accepted) |

Gate round 1 raised 70 flags in all: most were false positives or accepted; the real ones were fixed centrally in the
kit (board price pills overlapping, LootMeter pill spacing, sfx gains) + builder fixes in C01, C05, C06, C08, C10
(exact count per chapter was not logged). Round 2: 8 flags, all false positives. Round 3: GO.

Averages: score 3.8 · fix rounds 0.8 · chapters with real gate issues 5/10.
Wall clock: ingest 2026-11-28 21:18 → all chapters built 00:14 (≈ 2 h 15 for shared + 10 chapters, 3 builders at a time)
→ final render done 2026-11-29 ≈ 03:20 (cloud 52 min) · total ≈ 6 h incl. the Flow connector repair.

## Usage-limit pauses
none (Max plan).
