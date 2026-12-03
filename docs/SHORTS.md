# SHORTS — how every Short hooks, holds, and sends viewers to the full video (owner 2026-12-02)

Every Short has three jobs, and each one needs its own rule below:
**STOP the scroll** (first 2 s) → **HOLD to the end** (one whole story, no dead seconds) → **SEND to the full video**
(it stops on an open question that only the long video answers). Shorts and long videos have separate watch histories on
YouTube now, so nothing sends a Short viewer to the long video except the Short itself + the "Related video" link.
Checked by `node tools/short.mjs check` (OK / WARN / LOOK per Short) — run it after `make`, fix every WARN.

## 1 · Pick the stories
Score each mini-story of the long video, best first:
- **Stranger test** — someone who never saw the channel gets the strange turn in ONE sentence ("he bought a gold egg to
  melt it… it was a Russian Tsar's"). No turn = no Short.
- **Whole on its own** — setup → turn → an OPEN QUESTION, with no context from other chapters.
- **A natural place to stop** — the narrator's own question («طيب، كيف انمسكوا؟») or the line just before the answer
  («…للحين ما أحد يعرف وينه»). The answer stays in the long video.
- **Teased in the long video's hook** (best) — a viewer who taps "Related video" hears the thread in the first seconds
  (YouTube's own advice: the long video pays the Short's hook off early). `check` says LOOK when it is not.
- **Never** the long video's final twist / last reveal (that is the reason to watch it to the end), and never two Shorts
  from the same story.

## 2 · The cut
- **Start** on the sentence that names the PLACE (+ time when it has one): «بغداد، 18 مارس 2003.» «أنتويرب، بلجيكا.» —
  never a bridge line from the previous story, never a title card (owner 2026-11-29). A full sentence.
- **End** on a full sentence — the open question / the last line before the answer.
- **Sound:** when the next sentence follows at once, `--audioTo` = the middle of the silence after the last word (measure
  it: ffmpeg astats RMS in 20 ms steps — the voice is cut at < −60 dB); the subtitles then stop at the last full sentence.
- **Picture:** `--to` a few frames later when a better picture comes right after the words (the crown close-up after
  «…تاج إمبراطورة فرنسا»), `--holdAt` an earlier moment when a wipe / transition starts before the end.
- **Length follows the story** (owner 2026-11-21) — usually 30–60 s; never cut a story to hit a length.

## 3 · The title on top (the first-second hook — pinned the whole Short)
Two lines: **white = the situation with ONE concrete fact** (a number, a place, an object) · **gold = the turn / the
promise, WITHOUT the answer**. «أكبر سرقة بنك في التاريخ / بورقة وحدة!» · «خزنة بعشر طبقات أمان / وطيّحهم شي ما
تتوقعه!» · «اشتراها عشان يصهرها / وطلعت مو أي بيضة». Numbers exactly as spoken, Arabic only, no violent words. Lines
auto-shrink to fit, but short lines stay big: aim ≤ ~24 characters each.

## 4 · The frames that matter (look at them: `node tools/short.mjs preview --id N --at "0.2,<end>,<end+2>"`)
- **First frame (0.2 s):** a strong picture — never a fade, an empty board or a half wipe.
- **Freeze frame:** the picture OF the open question (the robber in the forest under «كيف انمسكوا؟», the case file with
  «وينه؟»), then the outro voice + the red pill «الفيديو الكامل في القناة».

**Render once (owner 2026-12-03, limited internet):** `short.mjs render` downloads the finished Short (~60 MB) — run it
only after `check` and the preview stills (local, no internet) are right, so the Short that comes down is the one that
gets published. Never render/download a Short again just to look at it.

## 5 · Publishing (youtube/CHECKLIST.md writes the text)
- **SEO text per Short (owner 2026-12-03, same rule as the long video):** write `youtube/short-N.json`
  `{title, top, hashtags, tags}` — **title** = the story's SEARCHED name (place + country) + the curiosity, ≤ 100 chars
  («فوهة الوعبة في السعودية: حفرة عرضها 2 كيلومتر… والسبب مو اللي تتوقعه!») · **top** = paragraph 1 ALWAYS the strongest
  SEO (place + country + what it is + its known name, the words people type), paragraph 2 the hook + the Short's open
  question — never the narration (5 words in a row are flagged), never the answer · 3 topic **hashtags** (the tool adds
  #shorts + the channel tag) · **tags** = the story's search phrases + spellings. `publish-checklist` checks them.
- YouTube title = the curiosity + the story's name people search; description = the first line of the story + the
  Short's open question + «القصة كاملة في الفيديو الكامل على القناة 👆» + #shorts and 2 topic hashtags.
- **Related video = the long video** (every Short). Post AFTER the long video, the strongest Short first, one every
  1–2 days, evening Saudi time.

## Lessons from the test (ar-biggest-heists Short 3, 2026-12-02)
A long gold title line ran off both edges → titles now auto-fit · the next sentence's first word leaked into the
subtitles at the cut → `audioTo` keeps subtitles to the last full sentence · the speech recogniser wrote «Antwerp» in
Latin → `make` turns Latin names into their Arabic spelling (youtube/seo.json names) and `check` flags any Latin left.
