# REPORT — ar-biggest-heists «أكبر السرقات في التاريخ» (2026-11-29)

**Deliverables**
- Long video: `output/ar-biggest-heists.mp4` — 2560×1440, 60 fps, H.264 High, 14.4 Mb/s, CRF 17, 1188 MB, 10:45 (640 s voice + 5 s tail).
- Hook Short #1 (Baghdad, 400.3–455.95 s + freeze on the «وينه؟» stamp): `output/ar-biggest-heists-short-1.mp4`.
- Upload: `youtube/UPLOAD.md` (title, Arabic description with 18 sources, tags, hashtags), `captions.srt` (148, Arabic only), `seo.md`.

**QA (final render, measured)**
- Loudness −14.01 LUFS, true peak −1.43 dBTP ✓ · voice offset 0.0 ms, correlation 0.998 ✓ · 11/11 YouTube spec checks ✓.
- No static holds ≥ 4 s, no black, no near-empty frames. Motion inside the reference range on every measure
  (cuts 1.9/min, sweeps 2.9/min, still 36 %, flow 0.25, sudden starts 1.2/min).
- Sound density 32/min, hook 28/min, 0 quiet stretches > 3.6 s.
- All 8 contact sheets reviewed; dark scenes checked in the real file (no banding).
- Accepted warnings (no re-render): 9 cue kinds sit 2–4 dB quieter than target (words win); `card` (5 cues) sits
  10 dB louder than target but still 14 dB under the voice; `sparkle`/`powerup`/`slam` peak 8.3–9.1 dB under the voice
  on a phone (rule ≥ 10). Kit fix logged in LESSONS (card/slam gains).
- Short: the freeze holds the «وينه؟» frame (holdAt 454.9) so the voice can finish over it; the blurred background
  behind the frame shows the next shot's colours during the freeze (barely visible).

**Facts — where sources differ (narration kept as recorded)**
- Fortaleza: most sources ≈ 160 M reais; the voice says «حوالي 164».
- Baghdad: 18 or 19 March 2003 depending on the source (the voice: 18).
- Iraq Museum: 10–15 thousand objects depending on the count (the voice: 15 ألف).
- Louvre: AP reports 4 main suspects, 7 arrests in total (the screen shows «4 متهمين» as spoken).

**Process**: voice gate PASS · plan-check PASS (148 shots, 8 signatures) · sync 2 WEAK (accepted) · render gate GO
round 3 · one final render, no re-render. Flow connector repaired mid-production (Google renamed "Agent" → "Flow Agent";
official update 770e001). Usage run numbers: builders.md (avg score 3.8, fix rounds 0.8, no limit pauses).
