# REPORT — شرح لكل شعور غريب يصير في مخك (ar-weird-brain · AZTIKA · 2026-12-05)

**Upload file:** `videos/ar-weird-brain/output/ar-weird-brain.mp4`
- Format: 2560×1440 60 fps, drawn at real 2K (the first real-2K render, the owner's trial), H.264 High CRF 12.
- Size and length: 2.57 GB, 13:07 (voice 13:02 + 5 s like/subscribe tail).
- Downloaded once, size-verified (2,572,027,749 bytes = the QA's 2572.0 MB), decodes to the last second.

**Shorts:** `output/ar-weird-brain-short-1/2/3.mp4`, 1080×1920 60 fps.
1. The door effect, 38 s.
2. The phantom vibration, 30 s.
3. Déjà vu, 25 s.

**YouTube text:**
- `youtube/description-top.md` and `youtube/chapters-seo.txt`: SEO-checked, no warnings.
- `youtube/tags.txt` (15 tags, 436 chars) and `youtube/hashtags.txt`.
- `youtube/short-1/2/3.json` (one per Short).
- `youtube/captions.srt` (174 captions).
- `youtube/seo.md`.
- `youtube/CHECKLIST.md`.

## The video
**Question and spine:** one question, «مخي خربان؟» ("is my brain broken?"), on one spine: THE BRAIN BOARD.
- **The board:** a glowing brain with 10 numbered sockets.
- **Each chapter:** ends with its icon snapping into a socket under a red «خلل؟» ("a fault?") tag.
- **The open loop:** socket 10 is padlocked from the hook (the "jump" whisper on a balcony) until chapter 11.
- **The thesis, seen:** at the end all ten red tags flip at once to «يحميك» ("it protects you") or «يوفر طاقته» ("it saves its energy").
- **The tease:** gold puppet strings drop onto the brain for the next video.

**Motifs:**
- INSIDE YOUR HEAD: "you" lives each moment in a painted place → the camera dives into his head → the mechanism acted out as a machine.
- The «خلل؟» tag that flips to the brain's real reason.
- Memory as a TV series.

**Chapters:**
- Hook: the call of the void, safe version (he steps back).
- 10 phenomena: the door effect · tip of the tongue · the stuck song · phantom vibration · Baader-Meinhof · the feeling of being watched · semantic satiation · déjà vu · night embarrassment · the call of the void.
- Ending.

**New pieces and art:**
- 6 new shared pieces (registered in docs/ASSETS.md): BrainBoard, YouPerson + HeadPortal, MindWorld + NeuronPath, SignalGate, GlitchTag, MemoryReel.
- 8 signature moments.
- 15 Flow plates and 26 Flow objects, every one art-checked.
- One new code-made sound, `buzz` (phone vibration), now in library/sfx for every video.

## QA (final master)
- **Loudness and sync:** −14.01 LUFS, −1.48 dBTP; voice in sync (offset 0 ms, correlation 0.998); 11/11 YouTube spec checks.
- **Picture:** no black, frozen or near-empty frames.
- **Motion:** inside the reference on every measure:

  | Measure | This video |
  |---|---|
  | Cuts per minute | 1.2 |
  | Sweeps per minute | 3.1 |
  | Still frames | 42.9 % |
  | Median change | 0.2 |
  | Sudden starts per minute | 1.5 |

- **Sound:** 32 effects/min (hook 33), no quiet stretch.
- **Checks before rendering:**
  - Sync-check: PASS, all 200 sentences.
  - Render gate: GO in 3 rounds.
  - Accepted gate items have their reasons in `gate-ok.json`. Most are the board by design: tags on sockets, the camera pushing past the edge, 10 tags on screen.
- **Sensitive words:** none in the voice. The hook and chapter 11 follow the safety rule:
  - he always steps back;
  - nobody falls, leans or lies near an edge;
  - «نط» is only a red whisper that the gold reflex answers;
  - the advice line gets a warm two-person scene.

## Real-2K trial (owner 2026-12-02)
- **Render time:** 1 h 56 m in the cloud for 13:07, about 2× a 1080p render.
- **File size:** 2.57 GB at 25.8 Mb/s, the largest master so far (past 1440p masters were 1.2–2.2 GB).
- **Sharpness:** no stretched-1080p softness; text and line art are drawn at full 2K.
- **Download:** it started very slowly from GitHub (0.1–0.4 MB/s on a single connection), then finished quickly. If that's a problem next time, I can download it in several parallel pieces that can be resumed (tested in principle; not added to the Studio yet).

## Usage (all Opus 5.5)
| | Tokens |
|---|---|
| Builders: shared pieces + 12 chapters + 1 fixer | ≈ 3.8 M |
| One chapter build | 250–300 k |
| One fix round (on top of the build) | +5–20 k |

- The full builder table is in `builders.md`.
- One shared-pieces builder lost about an hour waiting on 4 preview scripts that never exited. That's fixed for good: the render helper closes itself, and `sheet.mjs --gallery` exists.
- **Owner decision pending (memory: all Opus until this report):** move chapter builders to Sonnet to save about half the builder cost, or keep Opus for quality?

## Fixed during review (the real issues found)
- **Empty starts after dives:** C02, C03, C04, C06 had empty stages for 1–3 s → rule sent to every builder.
- **Black screens:** in C02, a plain SVG `<image>` loaded late → `<Img>`.
- **Busy stretches:** C10's "busy" day road was empty.
- **The thesis read small:** C12 → finished «…خلل» and made «يحميك / يوفر طاقته» big.
- **C11 safety:** the sleeping thinker no longer lies flat near the railing, and a Latin "z" was removed.
- **AZTIKA:**
  - he covered the brain on every board visit → smallRight;
  - he covered socket 1 in the ending → off during the recap and flip.
- **Missing art:** 4 pieces were missing from the video folder (approved late) → copied.
- **Sound levels:** 19 story sounds were turned down → back to 1.0.
- **Git:** the shared pieces were never committed (the cloud would have failed) → committed before rendering.

## Honest limitations
- **Sound calibration (kit-wide, same as past videos):** ding/ping/tick/door etc. sit 2–4 dB under the reference target, and sparkle is a little loud on a phone (for /improve-studio).
- **Thumbnail: not made yet (owner: later).** `publish-checklist` will warn until a `youtube/thumbnail*.jpg` exists. Sources: 12 real studies with DOI/publisher links in `youtube/sources.md` (metadata checked via Crossref), already in the description.
- **Small things left as they are:**
  - C05's chip label sits near the right edge for 4 s.
  - C08's tally count uses strokes, not digits.
  - The hook's ghost sockets don't show the full empty arc of 10 at first: the board draws them at «تسعة».
- **Short checks:** the Shorts' "starts mid-sentence" WARN is a rounding quirk in `short.mjs check`. The subtitles do start on the first word («قاعد», «جالس»، «تدخل»). The stray title word «الباب» was removed from Short 1's subtitles by hand.
- **Docs:** PIPELINE.md step 7b still says "ONE Short", while docs/SHORTS.md (newer) plans several → the owner decides about the doc fix.

## For /improve-studio (promote to the kit)
- **Helpers:**

  | Chapter | Helpers |
  |---|---|
  | C01 | YouBack, HeadGlass |
  | C02 | Cabinet, viewAt/plateXf (overlays locked to a moving plate) |
  | C03 | SitPerson, ThoughtCloud |
  | C04 | MindStage (one-camera mind world), Ear, Tongue, Jaw, NoteRing |
  | C05 | Buzz, Ripple |
  | C06 | CarImg (repaint art by CSS filter) |
  | C07 | GazeLine, FaceCard, TapeFx |
  | C09 | Plan (animated floor plan) |
  | C10 | the washing machine, Flame |
  | C11 | GoldRunner, Friend |
  | C12 | BoardWorld, camAtK, Puppeteers |

- **Tool gaps:**
  - check.mjs's language guard missed a 1-letter Latin "z" in GlowText.
  - `art.mjs add` doesn't cut a JPG out of its white background, and `art.mjs ingest` overwrote a library name (open-door; the old one was kept as ornate-door).
  - Art approved after `use` isn't copied.
  - Board shots default the host to sideLeft, which covers the brain.
