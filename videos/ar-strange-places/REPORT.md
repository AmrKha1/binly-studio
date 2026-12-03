# REPORT — أغرب الأماكن على الأرض (ar-strange-places · AZTIKA · 2026-12-03)

**Upload file:** `videos/ar-strange-places/output/ar-strange-places.mp4` — 2560×1440 60 fps, drawn at real 2K (not a
stretched 1080p), H.264 High CRF 12, 2.08 GB, 10:31 (voice 10:26 + 5 s end-screen tail).
**Shorts:** `output/ar-strange-places-short-1/2/3.mp4` (Darvaza · Natron · Al-Wahbah), 1080×1920 60 fps.
**YouTube text:** `youtube/seo.md` (titles, description, tags, hashtags), `youtube/captions.srt`, `youtube/CHECKLIST.md`.

## The video
11 chapters on one spine: a night GLOBE on the stage. Every place drops a pin, the gold route grows and a cracked RULE
TABLET (what you'd expect → crack → the truth) clips onto it. Order: hook (Point Nemo raft → the nearest people are in
space) · فوّهة الوعبة · الحفرة المشتعلة · بحيرة نيترون · سقطرى · دالول · وادي الحيتان · عين الصحراء · recap · نقطة نيمو · ending.
8 signature shots. New shared pieces (registered in docs/ASSETS.md): GlobeBoard, RuleTablet, EarthSlice, WhaleSkeleton,
DragonTree, NemoPoint. 14 Flow plates (dusk/night) + ~30 Flow objects. Night look, no real faces, no gore (Natron's
birds are stone statues).

## QA (final master)
- −14.0 LUFS integrated, −1.4 dBTP; voice in sync (offset 0 ms, correlation 0.997); 11/11 YouTube spec checks.
- No black, frozen or near-empty frames. Motion inside the reference on every measure: 1.9 cuts/min · 3 sweeps/min ·
  42.5 % still frames · 0.2 median change · 0.7 sudden starts/min. Sound density 33 effects/min, no quiet stretch.
- Render gate: GO in 3 rounds (layout flags reviewed and accepted with reasons in gate-ok.json).
- Sensitive words: «الجثث» (3:24) muted in the mix, masked in captions, the on-screen pill says «تحفظ الطيور».
- Fixed after the first full render: an empty 0.8 s at 5:30 (the deep-ocean layer slid off screen).

## Honest limitations
- Kit-wide sound calibration: ding/ping/glass/water/tick sit 2–5 dB under the reference target; slam and sparkle are a
  little loud on a phone speaker (for /improve-studio, not changed mid-video).
- Description SOURCES lines are placeholders: the script had no source links — fill them before publishing.
- ~4 GB of download wasted (v1 master + a failed retry) → fixed for good: `cloud.mjs render` now downloads only the QA.
- Optional polish not done: C01 top-down raft reads a bit like a coin; C06 drop/sprout icons and whale bones small;
  C07 S5 opens on an empty dune for a moment; C02 S7 has quiet beats at 52.8–54.2 s.

## Usage (all Opus 5.5 medium — owner decides about Sonnet)
12 builder runs (shared + 11 chapters), average score 3.9/5, 12 fix rounds in total (C05 0 · C01/C11 2 · the rest 1).
Voice: re-ingested once (part 2 was a copy of part 1; Al-Wahbah + the recap recorded on day 2) — times shifted by
script, no chapter rebuilt. Renders: 1 hook preview + 2 full renders (one discarded) + 3 Shorts.

## Fact-check against sources (2026-12-03, youtube/sources.md)
Confirmed: Al-Wahbah 2 km / 250 m / steam explosion / ~1 million years / IUGS top-100 geoheritage · Darvaza 1971, lit to
burn off quickly, still burning 50+ years · Natron up to 60 °C, ~75 % of lesser flamingos, ammonia-like alkalinity, the
photographer posed the birds · Socotra 825 plants, 37 % / 90 % / 95 % (UNESCO) · Dallol 2019 study: no life in the pools
· Wadi Al-Hitan UNESCO 2005, hind legs, ~40 million years, hundreds of skeletons (sources say 500+), Basilosaurus 15–18 m
· Eye of the Sahara ~40 km, astronaut landmark since Gemini, eroded dome · Point Nemo 2,688 km, ISS ~400 km.
Soft spots (in the voice, cannot change): Dallol «حتى في الشتاء… تتعدى 45 درجة» — sources give 46.7 °C as the HOTTEST
month's average high, not winter · Al-Wahbah «شمال شرق الطائف» — sources say north / north-north-east (~250 km by road)
· Darvaza's 1971 date is the common account (Soviet records are incomplete) · the Dallol finding was disputed by
another 2019 study.
