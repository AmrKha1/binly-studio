# PLANNER task — write the brief + shot list of your chapters (ar-strange-places)
You are a planner for the director. You write TEXT only (no chapter code, no renders except the reference sheets you look at).

Read, in this order (docs, not source):
1. videos/ar-strange-places/plan.md (the story, spine, motifs, per-chapter direction) · briefs/COMMON.md · briefs/SHARED.md
   (the 6 shared pieces being built right now — use them by name) · globe.json (the stations, rules).
2. .claude/skills/make-video/PIPELINE.md steps 2 / 2b (brief + shot-list rules: beat rule, signature shots, host beats,
   sound plan, devices, plates, phone sizes) · docs/EXAMPLE-BRIEF.md · references/universe-claude/RECIPE.md ·
   references/universe-claude/CHAPTERS.md · docs/kit/night.md (templates + pieces).
3. FORMAT examples (copy their shape exactly): videos/ar-lost-treasures/briefs/C02.md and videos/ar-lost-treasures/shots/C02.json
   (custom shots with note/beats/host/flow/fallback/device/in/out). Compiler format: header of tools/compile-shots.mjs.
4. For each chapter: its matched reference chapter (chapters.json "ref" → CHAPTERS.md → look at the contact sheet
   references/universe-claude/shots/shots-NN.jpg; optionally `node tools/watch.mjs strip universe-claude --at <s> --span 4`).

Timing: `node tools/transcript.mjs --from a --to b` (sentence starts) and `node tools/cue.mjs "phrase"` / `--range a b`
(exact word times). NEVER read words.json. Use the current clock (chapters.json); the director shifts times later if the
voice changes. Cue visible changes ~0.1–0.25 s BEFORE the stressed word.

Write for each chapter Cxx:
- videos/ar-strange-places/briefs/Cxx.md (≤ 450 words): title line with time range + ref; Flow line; Purpose + palette;
  Host line (AZTIKA beats); the numbered shot list (one line per shot with time range + what we see), and every ★ SIGNATURE
  shot with its hero brief (STAGING · CAMERA · ACTION on words · PAYOFF · DONE WHEN).
- videos/ar-strange-places/shots/Cxx.json: every shot (mostly custom; night templates HeroShot/HeadlineShot/StoryShot/
  TwistShot/MysteryShot where they fit; the globe visits are CUSTOM shots using GlobeBoard with device "stage"), with
  start, device, mode, size, note (concrete: pieces, art names, exact Arabic text, sizes ≥ 48 for pills, cue times), beats,
  host beats, flow/fallback for plate shots, "in" on the first shot, "out" on the last, "spoken" on big counts,
  "signature": true + "idea" on ★ shots, "ok" where you accept a plan-check flag on purpose.
- sfx: list the story sounds per shot in the brief (cue word + kind); the builder writes sfx/Cxx.json.

Rules you must keep: every sentence gets a visible change on its cue word; shots average ≤ 5 s (hook ≤ 3 s); a globe
(stage) visit at the end of every place chapter where the pin drops and the RuleTablet cracks → flies to the pin (report
the exact pin-drop and crack times — the director writes them into globe.json); numbers exactly as spoken; NO Latin
letters on screen; plates held 5–10 s with Claude animation on top; AZTIKA off in the place stories, on at the globe and
reactions; never a plain text card.
Then run `node tools/plan-check.mjs <Cxx>` for each of your chapters and fix (or "ok") every flag.

Report back (≤ 200 words): per chapter shot count + avg length, signature shots, pin-drop/crack times, new art you wish
existed (the director decides), anything you decided yourself, plan-check result.
