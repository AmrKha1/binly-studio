# STATUS — ar-strange-places (Arabic · AZTIKA) — updated 2026-12-01
Owner: full autonomy ("you are the director… I leave you in charge"). Flow connected.
## BLOCKER (owner)
- input 2.wav was a byte-identical COPY of 1.wav → hook plays twice (28.52–56.59), Al-Wahbah section missing (C02 slot).
  Needs the real Al-Wahbah recording as 2.wav. Also not recorded: the recap paragraph before Point Nemo (optional).
  When it arrives: back up plan/briefs/shots/art/globe.json (new-video --force deletes the folder!), rebuild the voice,
  then shift every time after 28.17 by Δ = new part-2 length − 28.07 s (shots/*.json, sfx, globe.json, chapters.json).
## Done
- voice gate PASS + locked (current, with the duplicate) · timing ready · chapters.json (10, C02 = Wahbah slot) · scaffold
- plan.md, briefs/COMMON.md, SHARED.md, PLANNER.md, globe.json
- Flow: 19 images queued (project art-ar-strange-places, 14 plates + 5 sheets) → ingest when done
## State (2026-12-02 night)
- C01 + C03–C10 BUILT, reviewed, accepted. sync-check clean (all flags = the C02 duplicate slot), sfx density 32/min (QUIET only in C02 slot), layout scan OK on 0–28 and 56.7–556 after fixes (GlobeBoard keep-out fade added). check.mjs PASS.
- BLOCKED ONLY ON: the real Al-Wahbah recording (2.wav). Then: procedure below → plan+build C02 → render gate → preview → final.
## Done since
- planners done: briefs + shots C01, C03–C10 (127 shots, 8 signatures), plan-check PASS except HOOK (C02 slot empty)
- art ingested (14 plates + 28 objects; salt-crystals refused, flock missing, alien planet = Earth → kit Planet) · compile-shots done
- globe.json pin/crack times set for darvaza..nemo
## Next
- review chapters (sheet + --phone) · C02 when the Al-Wahbah recording arrives (then shift Δ) · sync/sfx density · render gate

## Polish list (after the gate)
- C01 S1/S3: top-down raft reads like a round icon/coin — more raft-like (oval tube, ripples, man larger)
- C05 S11 «ما تلقاها إلا هنا» pill crowds the 95% row; S13 red ✖ sits on the «سقطرى» pill (layout scan)
- C06 S13: water drop + sprout icons small (~60 px) — enlarge to ~150 px so the ✔/✖ reads on phones; S16 whale bones small (~300 px)
- C07 S5 start (≈335.0–335.6): empty sunset dune before the whale drops — whale visible from the first frame

## WHEN THE REAL PART 2 (Al-Wahbah) ARRIVES — exact procedure
1. Back up: copy videos/ar-strange-places → .cache/backup-ar-strange-places (plan, briefs, shots, sfx, art, globe.json…) AND
   src/videos/ar-strange-places (new-video --force deletes the video folder).
2. Put the 11 parts back in input/VO (vo-parts/ has them) with the NEW 2.wav; run new-video --slug ar-strange-places --force
   (voice gate + timing); restore the backup files (NOT voiceover/timing/vo-gate/video.json/chapters.json).
3. Δ = (new part-2 start of part 3) − 56.94 = (new prepared part-2 length) − 28.07 s (read voiceover.prep.json marks).
4. node videos/ar-strange-places/shift-times.mjs <Δ>  (shifts shots/sfx/globe/chapters + every time literal inside each
   chapter's window in C03–C10.custom.tsx) → set C02 end = C03 start in chapters.json → compile-shots + scaffold →
   check.mjs → sync-check C03 + spot sheets.
5. Plan C02 (planner, PLANNER.md + plan.md "C02 Al-Wahbah") → build → set globe.json wahbah times → recompile all.
