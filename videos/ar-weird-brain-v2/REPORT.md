# REPORT — شرح لكل شعور غريب يصير في مخك v2 (ar-weird-brain-v2 · AZTIKA · 2026-12-11)

**Upload file:** `videos/ar-weird-brain-v2/output/ar-weird-brain-v2.mp4`
- 2560×1440 60 fps, drawn at real 2K, H.264 High CRF 12.
- 2.13 GB, 13:12 (voice 13:00 + a 12 s end-screen hold).
- Downloaded once; the size is verified (2,133,023,897 bytes = QA's 2133.0 MB) and it decodes to the last second.

**Shorts:** `output/ar-weird-brain-v2-short-1/2/3.mp4` (door effect · phantom vibration · déjà vu), 1080×1920 60 fps.

**YouTube text:** `youtube/` contains:
- `description-top.md`
- `chapters-seo.txt` (re-timed)
- `tags.txt`, `hashtags.txt`
- `sources.md` (12 real studies)
- `short-1/2/3.json`
- `captions.srt` (175)
- `seo.md`
- `CHECKLIST.md`

## Why v2
The same script, re-recorded in 13 parts, and made **THE VIDEO #1 WAY** (owner 2026-12-10, like ar-costly-mistakes): a
painted background is a short "where + when" SUPPORTER (at most 5), and BUILDING THE SCENE is the work. The new Studio
rules were applied for the first time:
- the first frame is the promise;
- varied chapter shapes (FULL / PUNCH / QUIZ / TRY-IT);
- studies told with people;
- a short ending with the right half free for YouTube's end screen (12 s hold).

## v1 → v2
| | v1 (ar-weird-brain) | v2 |
|---|---|---|
| painted backgrounds | 14, as stages | 5, as openers (balcony, living room, hall, bedroom, bridge) |
| scenes | plates + animation | BUILT: dollhouse, café, aisle, library, hospital, showroom, mall, labs, classroom, karaoke, bridge… |
| first frame | a small back view on a balcony | the glowing cracked brain + «؟» (the promise) |
| chapter shapes | one shape ×10 | FULL ×6 · PUNCH ×2 · QUIZ ×2 · TRY-IT ×1 |
| shots / average | 183 / 4.3 s | 221 / 3.5 s |
| cuts per minute | 1.2 | 2.6 (reference 1–3.5) |
| render-gate round 1 | 145 items | 28 items |
| ending | 5 s CTA tail | 12 s CTA hold, right half free for YouTube's end screen |
| file | 2.57 GB | 2.13 GB |

## QA (final master)
- **Loudness and sync:** −14.01 LUFS, −1.43 dBTP; voice in sync (0 ms, correlation 0.997); 11/11 YouTube spec checks.
- **Picture:** no black, frozen or near-empty frames.
- **Motion:** inside the reference on every measure:

  | Measure | This video |
  |---|---|
  | Cuts per minute | 2.6 |
  | Sweeps per minute | 3 |
  | Still frames | 39.9 % |
  | Median change | 0.22 |
  | Sudden starts per minute | 2.1 |

- **Sound:** 32 effects/min, no quiet stretch.
- **Checks before rendering:** plan-check PASS (221 shots); sync-check clean; render gate GO in 3 rounds (accepted items with reasons in `gate-ok.json`).
- **Safety:** the call-of-the-void chapter was checked frame by frame. He always steps back, nobody leans, lies down or falls near an edge, and the thinker is upright.

## Usage (all Opus 5.5)
| | Tokens |
|---|---|
| Planners: 3 × ~280 k | ≈ 0.83 M |
| Builders: 12 chapters, 210–335 k each, including fix rounds | ≈ 3.5 M |
| Fixers | ≈ 0.23 M |
| **Total (builders, planners, fixers)** | **≈ 4.6 M** |

v1 used ≈ 3.8 M and had no separate planning pass in this session. Building scenes costs more than placing plates.

## Honest limitations
- **Flow art:** the 18 new hero objects (fridge, café table, shelf, traffic light, sofa…) were never generated. Flow answered "no 16:9 option for the current mode/model". Every scene uses its code-drawn fallback. The art swaps in by name if the files land and the video is re-rendered.
- **Timing tool:** in this recording `cue.mjs` times ran 0.15–0.5 s early against the real audio. The planners corrected for it (cue + 0.3 s, key beats measured), but the tool itself should be checked.
- **Sound calibration:** kit-wide (ding/sparkle/correct 2–3 dB under the reference target); unchanged from past videos.
- **Thumbnail:** not made (the owner's choice).
- **Day road (C10):** the mind's "day road" keeps a daylight sky on purpose (the day-vs-night idea).

## For /improve-studio (promote to the kit)
Built-place sets made for v2:

| Chapter | Pieces |
|---|---|
| C02 | House (cut-away dollhouse), Cabinet (drawer lock), camK/toScr |
| C03 | CafeSet / Counter / RoundTable / Cup, BedroomSet, NameCapsule, ThoughtCloud, SitPerson |
| C04 | Aisle (supermarket), NightLab |
| C05 | LibrarySet / DeskLamp / BookStack / LongTable / ReaderRow, HeadWindow |
| C06 | NightRoom, Street, CityTop, CarKey lens |
| C07 | MallRoom / ShopFront, RingTimer + QuizCard (the QUIZ shape) |
| C08 | the TRY-IT metronome + bead ring, Armchair |
| C09 | LayoutBox, NewRoom, HallSet, SitPatient |
| C10 | washer pieces, MemCard, LabRoom, ScanMonitor |
| C11 | BridgeWorld, Thinker on a stool, Friend |
| C12 | BoardWorld, camAtK, Puppeteers |
