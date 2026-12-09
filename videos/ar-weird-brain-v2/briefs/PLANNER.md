# PLANNER task — write the brief + shot list of your chapters (ar-weird-brain-v2)
You are a planner for the director. You write TEXT only (no chapter code, no renders except the sheets you look at).

Read, in this order (docs, not source):
1. videos/ar-weird-brain-v2/briefs/COMMON.md (the v2 rules — WHY v2 exists) · videos/ar-weird-brain-v2/plan.md (shapes table,
   built places, the 5 plates) · videos/ar-weird-brain/plan.md (the story beats, signatures) · briefs/SHARED.md ·
   videos/ar-weird-brain-v2/board.json (times mapped from v1 — pin each to its word).
2. v1's brief + shot list of your chapters (videos/ar-weird-brain/briefs/Cxx.md, shots/Cxx.json) — the IDEAS that worked
   (signatures, mind machines, jokes). Keep the good ideas; RE-PLAN: new times (this voice), BUILT places instead of
   plates (only the 5 plates in COMMON exist), the chapter's SHAPE, people-stories instead of diagrams.
3. .claude/skills/make-video/PIPELINE.md steps 2 / 2b (brief + shot-list rules) · references/universe-claude/RECIPE.md
   (§3 hook, §4 chapter + VARY THE SHAPE, §6 ending + A SHORT ENDING) · docs/ART-STYLE.md "THE VIDEO #1 WAY" ·
   docs/kit/night.md (templates + pieces, RoomWorld/LabWorld/NightCity/StoryTable/StoryCrowd).
4. FORMAT: copy the shape of videos/ar-weird-brain/briefs/C04.md and shots/C04.json exactly (compiler header:
   tools/compile-shots.mjs).

Timing: `node tools/transcript.mjs --from a --to b` and `node tools/cue.mjs "phrase"` / `--range a b`. NEVER read words.json.
Cue visible changes ~0.1–0.25 s BEFORE the stressed word. The VOICE is the truth (the new recording may differ from v1).

Write for each chapter Cxx:
- videos/ar-weird-brain-v2/briefs/Cxx.md (≤ 450 words): title line with time range + ref + **SHAPE**; Flow line (which of
  the 5 plates, if any, as a 2–5 s opener); Purpose + palette; Host line; the numbered shot list (one line per shot: time
  range + what we see, naming the BUILT place's pieces and hero objects); every ★ SIGNATURE shot with its hero brief
  (STAGING · CAMERA · ACTION on words · PAYOFF · DONE WHEN); story sounds per shot.
- videos/ar-weird-brain-v2/shots/Cxx.json: every shot with start, device, mode, size, note (concrete: pieces, art names,
  exact Arabic text, sizes, cue times), beats, host beats (board shots: spot smallRight; joins inside one continuous camera
  → "in": {"kind": "cut"} + "drift": false), flow/fallback for the plate openers only, "in" on the first shot, "out" on the
  last, "spoken" on big counts, "signature": true + "idea" on ★ shots, "ok" where you accept a plan-check flag on purpose.

Rules: every sentence gets a visible change on its cue word; shots average ≤ 5 s (hook ≤ 3 s, ≤ 5.5 s after minute 7);
a BrainBoard (stage) visit at the END of every phenomenon chapter where its icon snaps + the red «خلل؟» tag (report the
exact snap time); numbers exactly as spoken; NO Latin letters; AZTIKA off in mini-stories; never a plain text card; the
first element of every shot visible within 0.3 s; the SAFETY rule is absolute.
Then run `node tools/plan-check.mjs <Cxx>` for each chapter and fix (or "ok") every flag (it now flags > 5 plates in art/plan.json — v2 has 0 new, fine).

Report back (≤ 200 words): per chapter shape + shot count + avg length, signature shots, socket snap times, BUILT places +
objects used (and any object you wish existed), anything you decided yourself, plan-check result.
