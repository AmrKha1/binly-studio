# Lessons learned (append 1–5 short lines after every video)


⚑ **USAGE RUN on Arabic video #2** (owner 2026-11-28, Max plan): ALL Opus 5.5 medium — director, every builder and
every fix, no Sonnet; record each chapter + time + limit pauses in videos/<slug>/builders.md (docs/MODEL-TEST.md); at
delivery report the numbers and the OWNER decides about Sonnet (PIPELINE step 8 reminder). Remove this line once decided.

**ARABIC VIDEOS FINISHED: 6** (ar-costly-mistakes 2026-11-17, ar-biggest-heists 2026-11-29, ar-lost-treasures 2026-11-30, ar-strange-places 2026-12-03, ar-weird-brain 2026-12-05, ar-weird-brain-v2 2026-12-11) (raise it after each final render; the full-video review pass stays full until 3 — PIPELINE "SMART REVIEW")
> Lessons before 2026-10-20 were written for the OLD style (cream paper, Fraunces/Inter caps, music, small labels).
> Where one contradicts PLAYBOOK / RETENTION / BUILDER, the docs win — lines marked (old style) are history only.

- (seed) Sync reveals ~0.1–0.25 s BEFORE the stressed word; exactly on the word reads late.
- (seed) Contact sheets with 20 tiles catch most layout problems; use `--times` around transitions.
- (seed) Keep chapters 60–120 s; longer chapters make builders run out of attention, shorter ones multiply overhead.

- (kit) GeoMap is the heaviest component (~2 s/frame locally, ~0.7 s in the cloud): one map per shot, keep map shots short (≤ 12 s) and avoid maps inside contact sheets with many tiles.
- (test) Sonnet builders produce good chapters from concrete briefs (≈8 min, ≈200k tokens each in their own context). Concrete beat lists with exact cue words are what makes this work.
- (test) Contact sheets render each tile as a separate still (tools/sheet.mjs) — SVG ids would collide otherwise.
- (superseded 2026-10-20) Text sizes: see PLAYBOOK owner prefs (key ≥ 72 · read ≥ 48 · secondary ≥ 36 · credits 26).

## ar-lost-treasures (2026-11-30) — Arabic video #3
- THUMBNAIL (owner 2026-12-01): the owner used C (amber panel «500 مليون $» → Peacock Throne «مليارات» → dark domed library «؟»), made by ONE Flow 16:9 prompt that writes the Arabic words itself — prompt + why in references/thumbnails/README.md. Beat the director's pick B: saturated distinct colours + single beautiful objects + a simple mystery object.
- A recording can miss whole script sections: the transcript's paragraph list showed the jump (P40 → P45) with continuous word times. Always diff the script's paragraphs against transcript.md before planning; give the owner the exact text to record. A re-recorded file can be ONE section only — check its transcript before splitting it by pauses.
- `new-video --force` deletes the video folder on a gate WARN/FAIL: back up plan/art/briefs first (or pass --vo-ok when the warning was already approved).
- PodiumGame with long spoken ranges: pills collided on every board. Fixed in the kit: pills placed in rank order, moved up on any overlap with a pill OR an object, rank ≥ 3 hidden (recap too). Verify one board still per chapter.
- The compiler EMBEDS board.json into Cxx.tsx — re-run compile-shots for every chapter after any board edit.
- Flow sometimes returns a video file (.bin/Matroska) for an image scene — regenerate that one in a separate "-fix" project and add it with `art.mjs add`.

## Kit backlog
- (ar-lost-treasures) LostTag needs an amber/gold stamp tone (C01 used a CSS override). NGauge/Lineup labels are 38–42 px (< 48 phone rule) → builders redrew them in 4 chapters; raise in the kit. StoryPerson: a `sit` pose (C07 clipped legs on the raft). Promote StoryCast types (ApronPerson, TsarPerson, PalaceStaff, MughalEmperor, PersianShah, Albuquerque, AbbasidCaliph, Scholar, MongolRider + HorseShape), Royals (EmpressZita, HabsburgEmperor), CardCase, SayBubble, FlipKey, Chain to the kit. Sound: whoosh/sparkle/slam phone peaks ~1–2 dB hot, several minor kinds 2–3 dB quiet (preview QA).
- (ar-biggest-heists) StairGame twist Flash is drawn INSIDE the camera transform → move it to screen space. Sound: `card` cue gain ≈ −8 dB, `slam`/`powerup`/`sparkle` −2 dB (phone peaks < 10 dB under the voice in the final QA).
- See docs/ASSETS.md (catalog of reusable pieces from past videos).
- Collage with many prints + two-line credits fills the board; prefer ≤ 4 prints when every print has label + long credit.
- Gallery tiles are rendered at 25%; check text sizes on full-res stills (`node tools/still.mjs`), not on the catalog sheet.

## medieval-bathing (2026-10-15)
- (owner) NO image with any nudity, not even croppable (bath art, Adam/Eve, flagellants, Dürer syphilis sheet, near-nude patients) → animate those scenes; also check every caption is literally true (a "Rue des Étuves" sign turned out to be Lagny, not Paris).
- (owner) Don't open the live preview; review with contact sheets. (The owner style check was retired 2026-10-21 — self-check instead.)
- Builders default Tags/labels to ~26 px → unreadable at 1080p; put "Tags ≥ 48, Kickers ≥ 36, inside SAFE, in clear space" in every brief (raised 2026-10-20).
- Kit hat 'scholar' renders as a modern mortarboard — use 'hood'/'beret'/'coif' for medieval scholars.
- One shared builder (opus) for 4 motif pieces first, then chapters: worked well; a 4-chapter usage-limit pause was recovered with SendMessage, nothing lost.
- upload-pack's auto logline may invent numbers ("150 years") and captions keep ASR slips — always proofread description.md + captions.srt against the script.

## Kit backlog (medieval-bathing)
- ListShot layout='column' + kicker → kicker overlaps the title (template bug; worked around by dropping kickers).
- (old style) `BathSign` (hanging sign + bath emblem + lantern) was rebuilt in C01/C02/C05/C06/C07 → promote to kit/env.
- HeroTub clip ids derive from seed+x+y → two instances at the same spot collide; use a per-instance id.
- tools/sheet.mjs now uses a per-run tiles folder (parallel builders used to overwrite each other's tiles).
- tools/compile-shots.mjs now compiles archival templates (KenBurnsShot, AnnotatedImageShot, MontageShot, …).
- (polish, kit) Text "vibrating in place" = breathe's micro rotation/zoom noise + hinted text rendering → glyphs snapped differently every frame. Fixed in kit/stage.tsx: breathe is translation-only and Stage uses text-rendering: geometricPrecision. Measure, don't guess: render consecutive frames (tools/still.mjs) and compare text vs shape centroids.
- (kit) Remaining text "vibration" = Skia snaps axis-aligned glyph baselines to whole pixels (1 px sawtooth vs shapes on slow drifts). Fixed in Stage: constant 0.1° tilt on text/foreignObject.ktext. Measure with tools/jitter-test.mjs (--kit / --at / --mp4); a snap shows as ~1 px residuals.
- (polish, owner) Bath scenes: a figure is either a bather IN a tub (head + shoulders only) or a standing person fully in front of / behind the tub — never drawn behind a tub front with legs showing below it ("people wearing barrels").
- (old style) (polish, owner) A plain parchment + 2 small icons in the hook read as "cheap" → rebuilt as archive shelf → illuminated manuscript with two painted miniatures. Hook beats need a place, depth and light.

## inner-voice (2026-10-16)
- ASR can silently drop a cold open (here 0–7.4 s: cue.mjs times were wrong, transcript started mid-hook). Check the first words with `cue.mjs --range 0 10` + an RMS loudness map of the WAV; time the hook by hand; add the missing lines to captions.srt.
- Builders still default to 25–30 px labels and small elements in big empty frames; a COMMON.md brief per video (visual language + "verify text on full-res stills" + no-shimmer rule) cut fix rounds. Kit NameTag sub is fixed 22 px → use a big local name plate.
- QA "near-empty" warnings were real: templates/cards entering ~1 s late on blank paper. Set template `at` ≤ shot start + 0.2 s; custom shots must have content on their first frame.
- Text jitter verified on the cloud mp4 with tools/jitter-test.mjs --mp4 (0.22–0.28 px residual on a drifting card vs 0.6–0.94 px snap before). Long-term option: text as vector outlines + lint against raw <text>.
- (owner) Every on-screen text rock-steady — in PLAYBOOK owner prefs.

## Kit backlog (inner-voice)
- (old style) `NightRoom` (shared/NightRoom.tsx: night room, window city, flat lights behind the figure) was copied into 3 chapters before being shared → promote with DecoderRig.
- (old style) C02 `Street` walkers + `MiniBubble` (crack dial) and C03 `Bub` (bubble holding child shapes, solid/dashed) are reusable.
- Kit StudyCard / NameTag / Photo credit text sizes too small for 1080p (22 px) → add a size dial.
- (inner-voice polish) sync-check samples ~0.8 s after the sentence start: a beat placed on the stressed word 1–2 s in still reads "WEAK" — check those on a sheet before "fixing" again. Moving a card's entrance onto its word can re-create an empty lead-in: keep a real element on screen from the shot's first frame.

## Mobile audit (2026-10-20)
- (owner) Visuals felt small on phones. Audit of medieval-bathing + inner-voice at real phone size: 40 px bullets ≈ 8 pt
  (upright phone), 26 px kickers ≈ 5 pt, diagram labels unreadable; many frames ⅔ empty (one card left, rows reserving
  slots for later items, a figure in a corner). Full-frame photos + 80 px+ headlines held up.
- Research: TV ≈ 35% of YouTube watch time, phones ≈ 30%, computers ≈ 30% (Digital i 2025) → design for BOTH small phones
  and TVs. Legibility = 16–22 arc-min character height → 1080p sizes: key ≥ 72, read ≥ 48, secondary ≥ 36, credits 26.
- New: TYPE scale in kit/theme, kit defaults raised, `sheet.mjs --phone`, check.mjs warns on text < 36 px.

## White mode + elegant glow (2026-10-20)
- (owner) Both channels: clean white background (not cream), gold glowing key word/number, glowing rounded pills
  (GlowPill = Tag default), hero objects with Halo + a few Sparkles. Dark only for naturally dark scenes. Elegant, never neon.
- Glow on a WHITE page: a white glow is invisible — use coloured halos (lavender/gold) + soft lifted shadows (GLOW.soft).

## ar-costly-mistakes (2026-11-16) — Arabic video #1
- Known mistakes that cost ~⅓ of the fix rounds (now rules in PIPELINE "KNOWN-MISTAKES RULES"): labels too small for phones, AZTIKA over story elements, unspoken numbers (derived years, rolling digits), RTL-flipped ranges, English text inside generated art, builders turning story sound gains down (median 0.6 → effects 2–4 dB under target).
- All builders ran Opus (the default inherited it) → 3 usage-limit pauses, ~44 % of a weekly Pro budget for one video. Model test on Arabic video #2 (docs/MODEL-TEST.md).
- Held for later (one experiment at a time): fewer planners (2 instead of 4, sharing COMMON.md) — test after the model test is decided.
- Tools fixed: cue.mjs dropped every Arabic letter; sfx density cap opened quiet holes (now thins bursts only); plan-check read object "in" wrong.
- Short + captions: ASR can lump the first ~0.8 s into one time with junk words (here the whole hook paragraph at 0.80 s) → the Short's first subtitle showed a wrong word. Check `shorts/short-1.json` words before 1 s and the first captions cue; fix from the script + an RMS map of the first second.
- upload-pack: the logline came from plan.md in ENGLISH and captions kept ASR doubled numbers («6.3 مليار و 300 مليون») — always proofread description + captions against the script (Arabic only on an Arabic channel).
- The local audio-only mix (merge-sfx + make-audio + sound-qa) reproduced the cloud QA sound table exactly → sound can be verified before rendering (proposal: render-gate step, owner decides).
- Short ending: a Short cut exactly on a chapter boundary freezes on the next chapter's StripeWipe (3.5 s of yellow stripes). New `holdAt` in short-1.json (src/short/Short.tsx): the picture holds a clean frame before the wipe while the voice finishes. Always check the freeze frame on a still before the Short render.
- (owner, by ear) 39 long risers in one video felt "everywhere and a bad feeling". Now the default for every video: risers play only when they build into a hit (merge-sfx riser rule, story risers first, ≥ 45 s apart → ~8–9 per 13 min) at 22 dB under the voice (sound-ref OWNER_KIND, calibrated on this video: measured 22.0). Only the riser family changed — every other effect keeps its level. A video can pick its own moments with score.json kindOnly.

## ar-biggest-heists (2026-11-29)
- The CASE FILE (CaseFile + LootMeter «رجع؟») closing every heist gave the ladder a repeatable payoff; cheap to reuse for any "list of cases" video.
- Flow breaks when Google renames UI: check the connector upstream first (GTAI-1/flow-mcp) — the fix was already there; stale connector processes keep old code until stopped.
- Flow sometimes returns a different scene (perfume bottle for scene-13) — always check each download before ingest; never accept fake Arabic script in art (draw writing in code).
- ASR can drop the first seconds of the voice (0–7.7 s here): hand-time the hook and add the missing lines to captions.srt.
- Short: when the story ends on a chapter wipe, use `holdAt` to freeze the last good frame while the voice finishes.
- (reverted 2026-11-30) A lighter master (higher CRF) was tried on ar-biggest-heists; the owner wants the CRF 12 master — never raise the CRF.

## ar-strange-places (2026-12-03)
- A recorded part can be a byte-copy of another (2.wav = 1.wav): check part durations/hashes at ingest. A late re-recorded part was absorbed WITHOUT rebuilding chapters: every absolute time in a `const T = {…}` table + a two-delta shift script (videos/ar-strange-places/shift-times.mjs) + recompile → 0 weak on sync-check.
- A GLOBE as the game board (GlobeBoard: pins, route, rule-tablet chips) + one motif object (the cracked RuleTablet: expectation → crack → truth) gave a 7-place list one spine; reusable for any "places" video.
- QA "near-empty" caught a camera move that slid a background layer OFF screen (C06 deep-ocean dive): any translated background must still cover the frame at both ends of the move — check both end stills.
- (owner 2026-12-03, limited internet) cloud.mjs render now downloads ONLY the QA report; `node tools/cloud.mjs fetch <slug>` downloads the video only when it is the final upload. Never download a master that will be replaced (v1 + a failed retry wasted ~4 GB here).
- Shorts: a Short that starts on a chapter's spoken title opens on the StripeWipe (first frame = yellow stripes) and the subtitles carry the word before `from` → start on the first real sentence after the title and drop words with s < from; check first + freeze frames on preview stills before rendering.

- (owner 2026-12-03) The YouTube description's first 2 paragraphs are for SEARCH, not a copy of the narration: ① ALWAYS the strongest SEO (keyword first + topic + what the viewer learns), ② every place + country named, no spoiler → `youtube/description-top.md` (seo-pack checks it); chapter names searchable (`youtube/chapters-seo.txt`); reviewed tags in `youtube/tags.txt` (autocomplete dragged in a video-game tag here).

## ar-weird-brain (2026-12-05) — psychology, image-poor
- An image-poor topic (10 phenomena) held by ONE motif: OUTSIDE (YouPerson in a painted everyday plate) → HeadPortal dive → INSIDE (MindWorld: the mechanism as a machine) → back out; plus a numbered BrainBoard with a red «خلل؟» tag per chapter that ALL flip at the end = the thesis seen. Reusable for any "N things your body/brain does" video.
- EMPTY ARRIVALS were the #1 review finding (C02–C06): the first element of every shot visible within 0.3 s, especially right after a dive or on a new sentence — put it in every builder prompt.
- Board host: AZTIKA at sideLeft covers a central board hero; default board visits to smallRight, and OFF while every socket matters (recap / flip). Changing a spot between neighbouring shots trips plan-check's "moves again" — keep the same corner across a chapter join.
- Big Flow plates inside SVG: a plain `<image>` can render BLACK in a still (late load) → use Remotion `<Img>` (HTML layer / foreignObject).
- Commit by FOLDER, not by file list: the shared/ pieces were never committed until the gate (the cloud renders from git). Run `git status` before the first cloud render.
- Art approved AFTER `art.mjs use` is not in public/<slug>/ (4 pieces silently fell back to code drawings) → re-run `use` after every approve; `art.mjs add` on a JPG keeps the white background (cut with tools/cutout.mjs first); `ingest` can overwrite a library name.
- A preview script that never calls done() keeps node alive forever → render.mjs now closes its browser 90 s after the last still; builders use `sheet.mjs --gallery <page>` for shared pieces.
- Real 2K (2560×1440 drawn) for 13:07: 1 h 56 m cloud render, 2.57 GB at 25.8 Mb/s; GitHub's artifact download can crawl at 0.1–0.4 MB/s on one connection before speeding up.
- Shorts: 3 per video (docs/SHORTS.md) — PIPELINE 7b still says one. Word timings run ~0.2 s early: cut `from`/`audioTo` in the MEASURED silence (silencedetect −60 dB), then drop a stray title word from shorts/short-N.json by hand.

- (owner 2026-12-09) BACKGROUNDS BACK TO VIDEO #1: at most 5 painted backgrounds per video (ar-costly-mistakes had 5 and is the best). The 2026-11-28 "every real place gets one, 10–14" rule (videos 2–5 had 14–17) is cancelled in PIPELINE 1b, ART-STYLE, RECIPE and plan-check (which now flags > 5). HOW (a guide, ART-STYLE "THE VIDEO #1 WAY"): a background is a SUPPORTER — a 2–5 s "where + when" opener — and the built scenes are the work (video #1: 3 % backgrounds, 97 % built).
- (2026-12-10) YouTube colour/brightness checked (docs/research/youtube-colour.md): our masters already match YouTube's spec (BT.709 limited, 25.8 Mb/s), are slightly brighter than the reference, show no banding after a VP9 re-encode, and the white-on-pill text stays crisp → no grading change; keep the current settings.

## ar-weird-brain-v2 (2026-12-11) — the same script, made THE VIDEO #1 WAY
- ≤ 5 plates as 2–5 s openers + BUILT places (dollhouse, café, aisle, library, mall, labs…) read as well as paintings and
  are fully animatable; the hook is the exception where a plate carries the feeling (the balcony's HEIGHT — the built
  balcony looked flat).
- Built rooms drift to DAY looks (cream walls, blue-sky windows) — tell builders up front: indigo walls, night windows,
  warm lamp pools, nobody half-cut at the frame edge (also during pushes).
- Varied shapes (FULL/PUNCH/QUIZ/TRY-IT) + studies told with people: 221 shots, 2.6 cuts/min (v1 1.2); render-gate round 1
  dropped from 145 items to 28.
- cue.mjs ran 0.15–0.5 s EARLY on this recording: planners used cue + 0.3 s and measured key beats with silencedetect.
- A Short must not open on a board/title: when a chapter's first story shot dissolves in after the spoken title, cut it
  in right at the title's end (C05 S2 → 218.95, cut) so the Short starting on the first story word opens on the story.
