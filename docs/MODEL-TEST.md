# USAGE RUN — all Opus on the Max plan (owner 2026-11-28)
Setup: director (main session) = Opus 5.5 medium · every builder and every fix = Opus 5.5 medium · no Sonnet.
Run on the SECOND Arabic video (the one after ar-costly-mistakes). The goal is to measure time, effort and usage on the
Max plan. Afterwards the OWNER decides whether Sonnet comes back for some chapters — the director only reports.
(History: a Sonnet split was planned 2026-11-16 for the Pro plan's limits; dropped by the owner 2026-11-28 for quality.)

## Sheet score (director, at the first review of each chapter, before any fix) — 1 to 5
5 = would fit inside the reference video as is · 4 = small fixes only (sizes, positions) · 3 = one real problem
(a weak signature, an empty/crowded moment) · 2 = several real problems · 1 = rebuild.

## How to record (in `videos/<slug>/builders.md`)
At each chapter's first review add one row:
`| Cxx | model | score | fix rounds | gate real issues (round 1) | build time (start → reported) |`
Plus a log of every usage-limit pause: `date time · 5-hour or weekly · what was running · resumed at`.

## Report to the owner at delivery
Total build days and hours · number of chapters · averages (score, fix rounds, gate issues) vs the baseline below ·
every limit pause (5-hour / weekly) · how much of the weekly limit the video used, if the app shows it. Then ask: stay
all Opus, or bring Sonnet back for the simple chapters?

## Baseline — Arabic video #1 `ar-costly-mistakes` (Pro plan, every builder Opus 5.5; scores given at first review)
| ch | model | score | fix rounds | gate real issues |
|---|---|---|---|---|
| C01 hook | opus | 4 | 1 | 0 |
| C02 | opus | 4 | 0 | 1 (host over a card) |
| C03 | opus | 4 | 0 | 1 (host over landfill) |
| C04 | opus | 4 | 1 | 0 |
| C05 | opus | 4 | 1 | 3 (host, bundles over heads, gavel) |
| C06 | opus | 4 | 0 | 0 |
| C07 | opus | 5 | 0 | 1 (host over tower) |
| C08 | opus | 4 | 1 | 1 (unspoken year 2008) |
| C09 | opus | 4 | 1 | 1 (label on label) |
| C10 climax | opus | 4 | 1 | 1 (crowded lineup) |
| C11 | opus | 4 | 1 | 2 (unspoken year 1876, door over head) |
| C12 ending | opus | 3 | 1 | 1 (recap pills doubled) |
Averages: score 4.0 · fix rounds 0.67 · gate real issues 1.0 per chapter · usage-limit pauses in the build: 3 (Pro).

## Run — Arabic video #2 `ar-biggest-heists` (Max plan, all Opus 5.5 medium) — 2026-11-29
10 chapters + shared pieces · avg score 3.8 (baseline 4.0) · fix rounds 0.8 (baseline 0.67) · chapters with real gate
issues 5/10 (counts not logged per chapter; most round-1 flags were kit-level, fixed centrally) · usage-limit pauses: 0
(baseline 3 on Pro) · builds ≈ 2 h 15 wall clock (3 builders at a time) · ingest → final render ≈ 6 h.
OWNER DECISION: pending (asked at delivery).
