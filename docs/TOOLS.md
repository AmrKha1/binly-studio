# What's installed — use these directly (don't search for alternatives)
Everything below is installed, tested and wired into the Studio. Prefer it. Only install something new if a real need
isn't covered: npm packages → pin the exact version, check the licence, note it here; system programs (Python, Blender,
full ffmpeg, …) → ask the user first. Never use network resources at render time.

## This PC (Windows 10, i5-3340 4 cores, ~14 GB RAM, Intel HD graphics — slow)
- **Node.js 24 + npm**, **Git**, **GitHub CLI `gh`** (logged in as AmrKha1, `workflow` scope) — on PATH; if a shell can't find
  git/gh, prepend `C:\Program Files\Git\cmd;C:\Program Files\GitHub CLI`.
- **Remotion 4.0.534** (React video) + its own headless Chrome — local use: stills, contact sheets, live preview only.
- **ffmpeg / ffprobe (limited, bundled)**: `node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe` / `ffprobe.exe`
  (`tools/lib/sys.mjs` exports `FFMPEG`, `FFPROBE`). Can decode audio → 16-bit WAV, probe files, encode AAC/MP4.
  Cannot: raw-PCM pipes, `null` output, many filters (tile, drawtext, entropy). Anything heavier runs in the cloud.
- **NOT installed (by design):** Python, Blender, full ffmpeg, GPU 3D. Final renders never run locally.
- PowerShell blocks `npm`/`npx` scripts → use `node tools/…`, `npx.cmd`, or the Bash tool.

## The cloud (GitHub Actions, free, repo AmrKha1/binly-studio)
- `node tools/cloud.mjs analyze <slug>` → Ubuntu runner, Python 3.12 + **faster-whisper** transcription + script alignment.
- `node tools/cloud.mjs render <slug>` → parallel chunked Remotion render, **full ffmpeg** (concat, audio mix, QA filters),
  music/SFX generation, QA report + contact sheets. Downloads ONLY the QA report; the video stays in the cloud until
  `node tools/cloud.mjs fetch <slug>` — only for the final version (owner 2026-12-03: never download a version we won't use). Large media lives in GitHub **release** assets (`vo-<slug>`).

## npm libraries in the project (import directly)
- `remotion` (core), `@remotion/cli|bundler|renderer` (tools use them)
- `@remotion/layout-utils` — `measureText`, `fitText`, `fillTextBox`: exact text widths / fit text to a box
- `@remotion/paths` — `evolvePath` (draw a path on), `interpolatePath` (morph shapes), `getLength`, `getPointAtLength`,
  `getTangentAtLength` (move objects along a path), `parsePath`, `scalePath`, `translatePath`
- `@remotion/shapes` — `makeCircle|Rect|Triangle|Star|Polygon|Pie|Ellipse` (+ React components) for crisp geometric shapes
- `@remotion/noise` — `noise2D/3D/4D(seed, x, y…)` smooth deterministic noise for organic motion (complements `noise1` in kit/anim)
- `@remotion/media-utils`, `@remotion/captions`, `@remotion/paths` (already present)
- `d3-geo`, `topojson-client`, `world-atlas` (maps/globe — used by kit/geo and kit/depth)
- Fonts: `@fontsource/poppins` (English, all text) · `@fontsource/baloo-bhaijaan-2` + `@fontsource/marhey` (Arabic) ·
  Caveat (rare hand notes); Fraunces/Inter only as fallbacks
- Canvas and SVG are native in Remotion's Chrome — no install needed. Three.js/Lottie/anime.js are deliberately NOT used
  (slow without GPU, off-style, or not frame-deterministic).

## The Studio's own tools (see CLAUDE.md commands table) and kit (docs/KIT.md)
Kit: stage/camera/shots, text, cards, diagrams, data, icons (64), env, people, science, geo, depth (globe/isometric/spheres),
photo + archival image templates, 12+ shot templates, fx, music/SFX engine (code-generated, copyright-free).
Images: `tools/photo.mjs` (Wikimedia Commons, free licences only, credits automatic).
Silhouettes: `tools/silhouette.mjs` (PhyloPic organism shapes → shared library `src/assets/silhouettes`, recolourable via `Silhouette`).

## Reference videos (the look we aim for) — `tools/watch.mjs`
The owner's model videos live in `references/<name>/` (the .mp4 stays local/git-ignored; all learned material is committed).
Read `references/<name>/STUDY.md` first (the director's analysis), then `report.md` (pace/colour/sound numbers),
`overview/min-NN.jpg` (frame every 3 s) and `shots/shots-NN.jpg` (every shot). To look closer: `watch.mjs sheet <ref> --from a --to b`,
`strip <ref> --at t` (dense frames = how a move animates), `frames <ref> --at t` (full res), `audio <ref> --from a --to b`
(loudness + words = the sound rhythm), `transcript <ref>`. New reference: `watch.mjs ingest <file> --as <name>` then `transcribe <name>`.

## Voiceover prep + delivery loudness (owner 2026-11-08)
`tools/vo-prep.mjs` (run by new-video): parts → equal loudness (ITU-R BS.1770 LUFS, one gain per part) → joined in number
order with exactly 0.35 s room tone between parts → pauses > 0.23 s inside parts → 0.19 s → `videos/<slug>/voiceover.wav` (48 kHz 24-bit, −20 LUFS) + `.prep.json` report. The cloud
render masters the final mix to −14 LUFS / −1 dBTP (two-pass loudnorm, linear) and checks the delivered file.
`tools/vo-check.mjs` (run by new-video right after vo-prep) = the voice gate: 16 independent checks (loudness whole +
per part, peaks/clipping, DC, pauses, joins, cuts in silence, clicks at edits + anywhere, start/end, over-trim, noise
floor, mains hum, clipping in the original parts, even delivery) → vo-check.md; FAIL stops, WARN needs `--vo-ok`. Strict trim (2026-11-10): no pause over 0.23 s, trimmed pauses 0.19–0.23 s (vo-prep re-measures its own result on the gate's 10 ms grid and re-trims). A pass writes the lock `videos/<slug>/vo-gate.json` (tools/lib/vo-gate.mjs); plan-check, compile-shots and cloud analyze/render stop (exit 3) without it or if the voiceover changed.

## YouTube master (owner 2026-11-08)
Chunks render near-lossless (`--color-space=bt709 --jpeg-quality=100 --crf=12`), then assemble encodes ONCE to YouTube's
upload spec (tools/cloud/youtube.mjs, support.google.com/youtube/answer/1722171): MP4, H.264 High, yuv420p, BT.709
tagged, CFR 60, closed GOP 0.5 s, 2 B-frames, CRF 12 VBR + aq-mode 3 (no banding in dark gradients), AAC-LC 384k 48 kHz
stereo, faststart, audio −14 LUFS / −1 dBTP. The QA report lists every spec check. `cloud.mjs render <slug>` =
the 2560×1440 master DRAWN at real 2K (owner 2026-12-02 — no stretching; YouTube gives 1440p+ its better codecs). `tools/youtube-export.mjs` does
the same for any existing file. This PC also has a FULL ffmpeg on PATH (winget Gyan.FFmpeg 9.0.2) — the export tool uses it.

## Optional, outside the Studio
- **Google Flow** via the `flow` MCP server (spare Google account) — AI-generated images/clips. Off-style for the main video;
  possible use: thumbnails/background plates. Stills free, video clips cost credits — always ask the user before spending.
  Installed 2026-11-08 after a security review: **GTAI-1/flow-mcp** pinned at commit `1d17b7b` in `C:/Users/amrou/flow-mcp`
  (npm ci --ignore-scripts, all 193 deps from registry.npmjs.org, no install scripts; talks only to flow.google.com,
  huggingface.co, Google APIs; panel bound to 127.0.0.1). Registered user-scope in ~/.claude.json as `flow` (backup:
  ~/.claude.json.backup-before-flow-2026-11-08). Its Chrome uses its OWN profile (~/.flow-mcp/chrome-profile) — sign in
  there by hand with the SPARE Google account (`node dist/login.js` in that folder); while that Chrome is open its
  debugging port 9333 is reachable by programs on this PC only. Update = review the new commits first, then git pull,
  npm ci --ignore-scripts, npm run build. Tools: flow_status, flow_generate, flow_wait, flow_download, flow_agent_images …

## Art check gate — tools/art-check.mjs (2026-11-10)
Every generated object is cut out of its white sheet by tools/cutout.mjs (`--holes` for objects: card frames drawn by the
model are removed, enclosed white gaps like trophy handles opened; characters never use --holes because of AZTIKA's white
face), then checked: HOLE · FRINGE · SPECKS · CUT · SMALL. `art.mjs ingest` runs it and writes videos/<slug>/art/review.jpg
(night sky + magenta). Flagged items are refused by `art.mjs use` until regenerated or `art.mjs approve <name>` after looking.
Standalone: `node tools/art-check.mjs <folder|png…> [--sheet out.jpg]` (exit 2 when anything is flagged).

## Sound effects measured like the reference (2026-11-10)
**HOOK SHORT** (owner 2026-11-12): `node tools/short.mjs make --from a --to b --title "white line|gold line" [--id 1] [--freeze 3.5]` → `preview [--at 1,6,12]` (local stills) → `render` (src/short/Short.tsx in the cloud via .github/workflows/short.yml, props + spoken words SEALED; the sound = the long video's master + library/vo/short-outro.* over the freeze, −14 LUFS) → `videos/<slug>/output/<slug>-short-<id>.mp4`. Subtitles are a Shorts-only exception (long videos: no subtitles).
**LAYOUT SCAN** (owner 2026-11-11: no overlapping things): `node tools/layout-scan.mjs [--from s --to s] [--stills]` plays the active video in the render browser WITHOUT pictures and reads the real box of every tagged piece (kit/stage `lb()`: text · object · head · host · bubble; src/probe/LayoutProbe) → TEXT ON TEXT · OVER A FACE · OVER THE HERO · OFF THE EDGE · TOO CROWDED · SAME WORDS TWICE (a pill repeating a headline word) (clashes ≥ 2 s; joins and fades ignored). Part of the Render Gate. New kit pieces that show text, a face or a hero object must carry `{...lb(role, id)}`.
**MOTION CHECK** (owner 2026-11-11: "no harsh animation"): `node tools/motion-check.mjs <video.mp4> [--from s --to s]` measures a rendered video like the reference (hard cuts, full-frame sweeps, stillness, sudden starts) against the reference's own full range; it runs in every Arabic cloud render's QA report.
**SOUND LAB** (owner 2026-11-11): `node tools/audio/sfx-lab.mjs` designs 4 code-made versions per sound type → `samples/sfx-lab/` · `--page --vo <voiceover> --at 2` builds `samples/sfx-lab/index.html` (each version alone, level-matched, and under 5 s of voice at the −19 standard; "now" = today's sound if captured as `<type>/now.wav`) · `--install pop:2,boom:1+4` copies the owner's picks into `library/sfx/<kind>-N.wav` (the mixer then uses them, rotating between picks).
`node tools/audio/sfx-finish.mjs <in> <out.flac> --type shimmer|ding|riser|hit` gives a new real sound the reference's finish
(soft bloom, rounded top, room tail; riser dry, shimmer airy) — SOUND.md §4 (owner kept the code-made shimmer/riser/ding: test any new sound against them by ear first).
`node tools/audio/sound-qa.mjs <vo> <sfx.wav> <cues.json> <outDir> [--words w.json]` = the render's sound check (levels per kind vs the
reference, full range + phone speaker, density) — runs by itself in Arabic renders → QA report. Targets: tools/lib/sound-ref.mjs.
Density B (owner pick, Arabic): `node tools/sfx-scan.mjs` prints SOUND DENSITY (QUIET > 3.6 s with no sound · LOW < 24/min ·
hook < 30/min); the render (merge-sfx) caps at 34 per 60 s and drops sounds after the last word — tools/lib/sfx-density.mjs.
`node tools/watch.mjs separate <ref>` splits a reference's audio in the cloud (Demucs 4.1.0 htdemucs_ft, pinned; sealed:
encrypted both ways, upload deleted) → `.cache/ref/<ref>/stems/voice.flac + fx.flac` (local only). `node tools/ref-sfx.mjs
<ref> [--list --from a --to b]` lists every audible effect (leak of the voice removed per band; typed from its sound;
level = ear-weighted loudest 10 ms vs the narrator's speech level) → references/universe-claude/SOUND.md is the result.
ONE ruler: `tools/lib/ear-level.mjs` (24 kHz, exact 10 ms frames) — ref-sfx measures with it and `tools/audio/make-audio.mjs`
sets our cues with it (`SFX_MODEL=reference`, automatic for Arabic renders via render.yml; per-type targets REF_TARGET +
calibration REF_FIX). Check a mix: `ref-sfx <ref> --voice v.wav --fx stems/sfx.wav --out <dir> --cues sfx.json` → per
kind median dB under the voice (calibrated 2026-11-10: every kind within ±0.3 dB of the reference).

## Render gate (2026-11-11)
`node tools/render-gate.mjs --reviewed "what you looked at"` — the last step before ANY render: voice lock · check.mjs ·
phone text · plan-check · sync-check (WEAK / FROZEN / BLANK) · sound density · every on-screen number was spoken · words one
letter off a spoken word (misspelled names) · every file the code uses exists. Accept a deliberate flag in
videos/<slug>/gate-ok.json. GO → videos/<slug>/render-gate.json (fingerprint of the video); `cloud.mjs render` refuses
without it (tools/lib/render-gate-lock.mjs).

## Publish checklist — tools/publish-checklist.mjs (2026-12-02)
`node tools/publish-checklist.mjs [--slug s] [--title "chosen title"]` — run LAST (after upload-pack, seo-pack, sources.md, the thumbnails and the Shorts). Writes `videos/<slug>/youtube/CHECKLIST.md`: the owner's YouTube Studio steps in order, with every text ready to paste (title, description with `youtube/sources.md` replacing the placeholders, tags, Shorts' titles/descriptions) and warnings to fix first. Finds a renamed master (biggest non-Short .mp4 in output/).

## Sensitive-word censor — tools/censor.mjs (2026-12-02)
List: `library/censor-words.json` (regex on the normalised word after و/ف، ب/ل/ك/س، ال; `root` = the meaning letters; mode `part` mutes from the root's 2nd letter to its end, `whole` the whole word; `pad` 0.03 s). `node tools/censor.mjs` → `videos/<slug>/censor.json` (report with the words, stays on this PC, git-ignored) + `censor-mute.json` (times only → the cloud: `tools/cloud/assemble.mjs` mutes the voice with 8 ms ramps). `upload-pack` captions and `short.mjs make` subtitles mask the same letters. The render gate runs it and FAILS words written on screen. `--test "…"` checks the list, `--skip 412` keeps a word, `--add 312.5-312.9` mutes an extra window.
The same list keeps the YouTube TEXT clean: `seo-pack` never puts a listed word in a title, tag, hashtag or description line (and flags a chapter title that has one); `upload-pack` warns about one in description.md. سرقة-type words are not on the list: they stay allowed.
The same list keeps the YouTube TEXT clean: `seo-pack` never puts a listed word in a title, tag, hashtag or description line (and flags a chapter title that has one); `upload-pack` warns about one in description.md. سرقة-type words are not on the list — they stay allowed.

## YouTube SEO pack — tools/seo-pack.mjs (2026-11-29)
`node tools/seo-pack.mjs [--slug s]` — run AFTER upload-pack (it reuses `youtube/chapters.txt`). Writes
`videos/<slug>/youtube/seo.md` (ready to paste) + `seo.json` (all research). Arabic video → Arabic only (no Latin letters);
English → English only.
- **Keyword research = real search data:** YouTube's public autocomplete (no key; ~80 polite requests, 0.35 s apart, generic
  User-Agent, nothing personal sent; cached 7 days in `.cache/seo/` so a re-run sends none; `--fresh` refetches). Seeds:
  the video title, its short form, the chapter titles, the story names (Latin names in script.txt are matched to their
  Arabic spelling in the transcript: Heathrow → هيثرو) + the alphabet trick on the 2 shortest seeds. Ranked by how often and
  how early a phrase shows up, weighted by how much of it is this video's own vocabulary (off-topic suggestions sink).
- **Titles:** 5 options built only from spoken phrases + searched keywords, each checked: ≤ 60 characters (counted),
  every number exactly as in the transcript, no words that give away the ending (the chapters the plan ties to the
  twist/summit/climax — words and word pairs that only appear there), keyword near the start. `--titles "a|b|c"` checks
  your own titles the same way (listed first; the best clean one is recommended). `--spoiler "w,w"` adds ending words.
- **Description:** hook line + keyword line (what search and "show more" read), a short paragraph, the chapters,
  SOURCES placeholders (never invented — fill them), the CTA and the best 3 hashtags. **Tags:** ≤ 15, ≤ 500 characters
  (spelled as people type them + the written spelling); when search data is thin, filled from the video's own words
  (the report says how many). **Hashtags:** exactly 5, best 3 first, channel tag last (#ازتيكا / #ODDESTORY).
- Limits: the built titles follow the ladder/list format (Arabic videos); for other formats it may build fewer than 5:
  write better ones and check them with `--titles`. Search data for new topics can be thin (ar-costly-mistakes).
