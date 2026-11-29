# STATUS — ar-biggest-heists «أكبر السرقات في التاريخ» (640.03 s)
Owner present (2026-11-28 evening). USAGE RUN (Arabic video #2): all Opus medium; log in builders.md.

## Done
- Voice gate PASS, locked (11 parts, 659.28 → 640.03 s).
- plan.md, briefs/COMMON.md, art/plan.json (14 plates + 5 sheets) + art/prompts.json/md.
- Flow: project art-ar-biggest-heists opened by the owner, but EVERY job failed (connector waits for an 'Agent' button
  that Flow's page no longer shows) → queue cancelled, 0 credits. Fallback = code versions. Manual option: owner pastes
  art/prompts.md into Flow by hand → files in input/ → `node tools/art.mjs ingest ar-biggest-heists --dir input`.

## Next
- cloud timing → chapters.json + board.json (cue times) → planners write briefs + shots → plan-check → STOP 1

## 2026-11-28 ~21:50
- Flow connector FIXED locally: Flow renamed the button "Agent" → "Flow Agent"; patched C:\Users\amrou\flow-mcp\src\flow.ts
  (2 lines, regex /^(Flow )?Agent$/) + rebuilt dist. Needs an MCP reconnect of "flow" (owner: /mcp → flow → Reconnect),
  then flow_new_project + flow_retry / one flow_generate of the 19 prompts (scene numbering 01–19 as art/plan.json order).
- Timing done (640.03 s). Hook: ASR dropped 0–7.7 s; hand-timed: 0.00 «ساندويتش نصّه مأكول», 1.81 «طيّح…», 4.43 «وإطارات…», 7.76 «تنتظر».
- chapters.json: 10 chapters + scaffold. 4 planners (Opus) running: C01–03 · C04–05 · C06–07 · C08–10.
- Flow connector updated to official 770e001 (owner OK'd, safety-checked); old processes still running old code → owner to stop them (▷ command), then I reconnect.
- PLANNED: C06 (17 shots, sig S10 empty frame, board gardner at 361.50, ×2 tease S16 394.62/395.52) · C07 (15 shots, sig S5 handwritten order, board baghdad at 436.48). plan-check PASS both.
- FLOW WORKS (after owner stopped old processes; connector auto-restarted on 770e001). 19 images queued (scene-01..19, plan.json order); scene-01 heathrow-warehouse = excellent.
- PLANNED: C01 (14, sig S11, summitAt 21.14, hook times estimated → check strip) · C02 (19, sig S13 rings, heathrow 59.10) · C03 (17, sig S8 tunnel, fortaleza 177.30) · C04 (18, sigs S4 rings + S14 sandwich, antwerp 226.94) · C05 (15, sig S4 ladder truck, louvre 305.72). board.json drafted (bybit/museum/recap times pending; src/ar fixed after ingest).
- OPEN: plan-check whole video says plates 30 % > 25 % → trim after C08–C10 arrive.
- plan-check PASS (148 shots, 8 sigs, plates ~24%%). tail 5 set. → STOP 1 sent to owner.
- 22:00 owner: GO + full autonomy ("you are the director"). compile-shots done (14 template / 134 custom). Shared-pieces builder started.
- 22:32 art ingested (28 pass + crucible approved; gold-ring-necklace banned; uruk + handwritten-order regenerating in Flow project art-ar-biggest-heists-fix). Shared pieces accepted. Builders C01 C02 C03 started.
- 22:56 C03 built, score 4, fix round 1 sent (host off S6, S13 night street bigger/brighter, S12 pile). KIT: stairCamT zoom adapts per step (≤1.45×) for bigger board objects — verify on a board sheet.
- 22:59 C02 built score 4, fix sent (#### marks → engraved, S18 pill). C04 builder started.
- 23:02 C02 ACCEPTED after fix. C05 started.
- 23:03 C03 ACCEPTED.
- 23:07 C01 built score 4, fix round sent (S11 bigger, S12, S10 framing, S5 ink, S2 robbers).
- 23:17 C01 ACCEPTED after fix. C06 started (C04, C05 building).
- 23:24 C04 built score 4, fix sent (forest S12-13, moon/headline, S7 crop).
- 23:26 C05 built score 3, fix sent (code façade/hall too cheap, S13 empty, casefile art). C07 started.
- 23:28 C04 ACCEPTED after fix. Running: C05 fix, C06, C07. Next: C08 when a slot frees.
- 23:37 C05 ACCEPTED after fix. LootMeter PILL 48→64 (phone). C08 started.
- 23:44 C06 ACCEPTED (score 4, no fix). TODO kit StairGame: older price pills overlap / row off right edge → fix centrally after builds. C09 started.
- 23:47 C07 ACCEPTED (score 4). KIT: StairGame pills tiered (champ gold, runner-up white, older grey staggered). C10 started; C08 C09 building.
- 00:05 C08 built score 4, fix sent (rolling digits → ؟, NK map). TODO: board host spot overlaps the gold summit pillar (check in gate layout scan).
- 00:11 C10 built score 3, fix sent (S2 empty tiles, S5 thesis clean+big). KIT TODO: StairGame twist Flash inside camera transform (draw outside).
- 00:12 C08 ACCEPTED after fix. Waiting: C09 build, C10 fix.
- 00:14 C09 built score 4, small fix sent (host off S9, StrikeSwap size). sfx-scan: LOW hook 29/min (floor 30), QUIET 10:31–10:39 (CTA area) → fix after C10. OWNER asked about file size → proposed CRF 12→17 for the YouTube master (keep 1440p60); waiting answer.
- 00:22 OWNER: YouTube master 1440p60 CRF 17 (was 12) — changed in tools/cloud/youtube.mjs + CLAUDE.md. C09 + C10 fixes done (review next).
- 00:22 ALL 10 CHAPTERS ACCEPTED. Next: sync-check (bg), sfx QUIET 10:31–10:39 + hook LOW, render gate, C01 preview.
- 00:50 sync-check: 195 sentences, 0 frozen, 2 WEAK accepted (beats land on key words: 18.21 «يختفي», 120.34 «فورتاليزا»). VMAF test: CRF12 96.9 / CRF17 96.1 / CRF17 slow 96.1. Render gate round 1 started.
- 01:14 GATE round 1: 70 flags. Fixed centrally: StairGame older pills fade out (recap shows all; pills={false} prop), LootMeter pill spacing, sfx gains → 1.0 (C02 C05 C07 C09). gate-ok.json written (spelling prefixes, YearBadge labels, WEAK×2, hook LOW, CTA custom, stamp on bar, repeated spoken words). Builder fixes sent: C01 (headline gap), C03 (tunnel label), C05 (label over workers), C06 (3 items). PENDING send: C08 (469–471 pill off edge), C10 (recap: StairGame pills={false} + crowding 594–604).
- 01:19 all round-1 fixes in (C01 C05 C06 C08 C10; C03 false positive accepted). Gate round 2 started.
- 01:46 gate round 2: 8 flags, all false positives/deliberate (checked on sheet) → gate-ok. Round 3 started.
- 01:54 OWNER AWAY: full autonomy — finish everything (gate → C01 preview self-check → final render → QA → upload pack incl. title «أكبر السرقات في التاريخ… وأكبرها في بلد عربي» (owner idea, fixed), real sources, tags, hashtags → hook Short). No stops.
- Short candidates (owner): Baghdad bank C07 (400.5–455.9, «بغداد، 18 مارس 2003…» → «…ما أحد يعرف وينه»), Boston C06 (335.2→«ولا أحد تكلم» ~388), Antwerp C04 (sandwich). Start inside the story with place+time; not the opening.
- OWNER: Short #1 = BAGHDAD (C07, «بغداد، 18 مارس 2003…» → «…ما أحد يعرف وينه»), made right after the final render; Boston/Antwerp only as extra if clearly as strong.
- 02:16 GATE ✅ GO (round 3). C01 preview render (cloud, 0.5) started.
- 02:25 C01 preview QA: motion all in reference range, -14 LUFS, sync 0.999; per-kind sfx deltas noisy on 38 s (slam/powerup 1–2 dB over phone rule) → judge on full render. FINAL RENDER started (Arabic default 1440p, CRF 17).
- Sources researched → youtube/sources.md (18 links). Honest notes for REPORT: Fortaleza sources say ~160 M reais (VO «حوالي 164»); Baghdad date 18 vs 19 March differs by source (VO 18, note dated 3/19); Iraq Museum count 10k–15k by source (VO «حوالي 15 ألف»); Louvre "4 main suspects" per AP (7 arrested total); NK 2025 = 2.02 B (Chainalysis) → Bybit 1.5 B ≈ 74 % ✓ «ثلاث أرباع».

## 2026-11-29 — DELIVERY
- FINAL RENDER done (run 46206283099, 52 min): output/ar-biggest-heists.mp4, 1440p60 CRF 17, 1188 MB, −14.01 LUFS / −1.43 dBTP, sync 0.998, 11/11 YouTube checks. 8 sheets reviewed, dark frames clean. Sound warnings accepted (REPORT.md); no re-render.
- Hook Short #1 Baghdad (400.3–455.95, holdAt 454.9 «وينه؟»): cloud render started → output/ar-biggest-heists-short-1.mp4.
- upload-pack + seo-pack done; youtube/UPLOAD.md = final paste-ready (title, description + 18 sources, tags, hashtags). captions.srt: added the dropped 0–7.7 s lines, Latin names → Arabic.
- REPORT.md, LESSONS (counter → 2), ASSETS, builders.md, MODEL-TEST done. OPEN: owner's answer "all Opus or Sonnet back?" ; owner confirms the title.
- Short #1 DONE: output/ar-biggest-heists-short-1.mp4 — 1080×1920 60, 59.1 s, −14.11 LUFS / −1.46 dBTP, frames checked (start, middle, freeze on «وينه؟»). 1080p copy: owner stopped it (partial file left in output/, awaiting decision).
- Owner: keep 1440p only → partial 1080p file deleted. Delivery complete.
- Short #2 Louvre (owner's pick): 278.6–313.05, audioTo 312.70 (new short.mjs option: sound stops in the silence after «فرنسا», picture runs on to the crown close-up) → output/ar-biggest-heists-short-2.mp4, 37.9 s, −14.12 LUFS / −1.49 dBTP, frames + audio cut checked.
- THUMBNAILS (owner style, references/thumbnails): Flow panels in public/ar-biggest-heists/thumb/ → youtube/thumbnail-A.jpg (crown 100 مليون · coin مليار ونص · Baghdad museum tablet, pixelated word) + thumbnail-B.jpg (crown · Baghdad cash truck مليار · coin مليار ونص). Owner rejected the Lamassu statue.
