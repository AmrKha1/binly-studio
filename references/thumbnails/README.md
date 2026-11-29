# Thumbnail references — THE target for every AZTIKA thumbnail (owner 2026-11-29)

The owner picked these 3 thumbnails as the model. Every Arabic video's thumbnail is made LIKE them.
(Status: in use since ar-biggest-heists — see "How it is made" below.)

| file | what it shows |
|---|---|
| `thumb-ref-01-billion-trillion-infinity.jpg` | مليار (Mona Lisa) → تيرليون (Earth) → ∞ (a glowing atom capsule in a gloved hand) |
| `thumb-ref-02-billionaire-trillionaire-hidden.jpg` | ملياردير (a famous face, illustrated) → تيرليونير (cracked Roman bust) → a BLURRED/PIXELATED word over a dark mystery figure glowing gold |
| `thumb-ref-03-1b-25b-990b.jpg` | ⃁1B (Mona Lisa) → ⃁25B (space shuttle launch) → ⃁990B (map of Italy) |

## The pattern (what they all share)
1. **Three tall panels side by side**, split by thin white gaps — a LADDER read right-to-left/left-to-right: each
   panel is bigger than the last. The thumbnail IS the video's game (the escalation), at a glance.
2. **One huge icon per panel**, filling it edge to edge — instantly recognisable (Mona Lisa, Earth, a shuttle, a bust).
   No small objects, no scenes, no clutter, no host.
3. **One word or number on top of each panel** — giant, heavy, WHITE with a dark outline/shadow, centred. 1 word max
   (مليار · تيرليون · ⃁25B). Nothing else written anywhere.
4. **Each panel its own strong background colour** (sky blue · red rays · deep space · teal sea · black) — high
   saturation, high contrast; the three panels never share a colour.
5. **The last panel is the mystery** — the curiosity gap: ∞, a pixelated word, a dark silhouette with a gold glow.
   The viewer clicks to learn what beats the first two.
6. **Illustrated, polished, glossy** (painterly or clean flat vector) — never a raw photo, never a screenshot of the video.
7. Readable as a phone-size tile (≈ 320 px wide): three shapes + three words, nothing more.

## Ideas for applying it
e.g. ar-biggest-heists: «26 مليون» gold bars → «مليار» cash truck / the handwritten note → mystery panel (pixelated
word over the glowing cuneiform tablet or an empty museum case). Icons can come from the video's own art
(videos/<slug>/el/, art library) or a new Flow image (docs/ART-STYLE.md; Flow never writes text — words are added in code).

## How it is made (first used: ar-biggest-heists, 2026-11-29)
1. Flow (free Nano Banana images, 9:16, 2 variants each): one prompt per panel — one huge subject filling the lower
   ¾, open top ¼ for the word, its own strong background colour, "polished glossy YouTube thumbnail illustration,
   clean bold dark outlines, rich cel shading, high contrast", "a clean image with no writing anywhere".
2. Pick the best variant → public/<slug>/thumb/*.jpg → videos/<slug>/thumbnail.json (`full: true` panels, `word`,
   `mystery` for the last) → render with `src/thumb/Thumb3.tsx` (command in its header) → youtube/thumbnail-A.jpg.
3. Make a version B for YouTube's "Test & compare" (A/B Testing button in the upload Details).
