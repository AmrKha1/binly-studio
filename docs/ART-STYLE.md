# Generated art style (Flow / Nano Banana) — owner-approved look, 2026-10-21

Flow is a SUPPORTER, not the base: every video is complete with code-built scenes; Flow upgrades ≤ 12 chosen images.

Every generated image (background plates, element sheets, host costumes) uses the blocks below WORD FOR WORD.
The owner rejected a warm, yellow, moody result ("the colours are yellow and the atmosphere…"). The target is the
**clean, flat, evenly lit cartoon look**: easy on the eyes, neutral colours, crisp lines.

More owner-approved references (other channels, the look we aim for): docs/art/references/.
Approved example: docs/art/approved-background.jpg (use it as the reference image for new plates). Rejected:
docs/art/rejected-yellow.jpg (warm, yellow, light beams, painterly) — never this.

## Model (owner, 2026-10-21)
Always generate with **model: "Nano Banana 2 Lite"** and **max_credits: 0** (images must stay free; Flow skips any
image that would cost credits). Never use another model unless the owner says so.

## Image model ORDER (owner 2026-11-11 — every Flow image, objects and backgrounds; all are 0 credits)
1. **Nano Banana 2.1** — the DEFAULT (the newest; omit `model`). Owner 2026-11-11: 2.1 is the default, not Pro.
2. **Nano Banana Pro** — only when the owner asks for it (`"model": "Nano Banana Pro"`).
3. When speed matters more (a big batch, a quick redo) → **Nano Banana 2 Lite** (very fast, still high quality).
Never a video model for plates/objects; keep `max_credits: 0`.

## STYLE block (append to every prompt)
> Clean flat 2D cartoon illustration in the style of a modern animated explainer video. Crisp uniform black outlines on
> everything, flat colour fills with only very light simple cel shading, no texture, no grain, no painterly brushwork.
> Bright, even, neutral daylight: no colour grading, no warm or yellow or sepia tint, no orange glow, no light beams,
> no god rays, no dust, no haze, no vignette, no dramatic shadows. Natural balanced colours: clean off-white and light
> beige walls, natural wood browns, a few clear accent colours (deep red, emerald green, royal blue, gold) used
> sparingly. Soft, slightly muted colours, never over-saturated, never neon or candy-bright. Gentle soft gradients in
> skies and soft simple shading on large surfaces are fine. Polished, clean and calm. Clear readable shapes, tidy
> uncluttered composition, large readable forms (it will be watched on a phone).

## BACKGROUND block (scene plates)
> Wide 16:9 eye-level view of <PLACE>, symmetrical or calm composition, a clear open area in the <centre/lower middle>
> where characters and objects will be placed later. The scene is EMPTY: no people, no characters, no animals, no text,
> no letters, no signs, no logos, no watermark.

## ELEMENT SHEET block (cut-out objects)
> An asset sheet of 6 separate objects arranged in 2 rows of 3, in this order (left to right, top row first): <LIST>.
> Generous empty white space between them, no object touching or overlapping another, each shown whole and front-facing,
> each enclosed by a closed black outline. Background: plain pure flat white everywhere, no floor, no shadows, no
> scenery, no text, no labels, no numbers.

## Rules
- Never write "warm", "golden hour", "sunset", "cinematic lighting", "moody", "atmospheric" or "dramatic light" in a
  prompt — they cause the yellow look. Use the time of day only when the story needs it, still with flat even colours.
- Dark or night scenes only when the story is there (a dungeon, a battlefield at night, hell): same flat style, just
  darker flat colours.
- No text inside generated images (all words come from the kit). No nudity. Real people/events that the story presents
  as real → real archival images, not generated ones.
- Review every plate on a contact sheet before use; regenerate (free) any that drift yellow, textured or busy.

# NIGHT LOOK — AZTIKA (Arabic) hero objects (owner 2026-11-08: copy the model video, references/universe-claude)
The blocks above are the ENGLISH white-mode look. Arabic videos (lang "ar", or plan.json "look":"night") use the blocks
below instead — `tools/art.mjs prompts` switches automatically. **Every Flow image is downloaded at the 2K upscale (`download_quality: "upscaled"`, owner 2026-12-02): the video is rendered at real 2560×1440.** Worlds (sky, map, city, room…) are built in code
(kit/night-worlds); generated art is for the HERO OBJECTS the story is about (diamond, crown, palace, painting, capsule,
money pile, land plot, car, ship…) — the glowing centrepiece of a shot. The glow, rays and sparkles are added in code
(kit/night-fx HeroObject), never painted into the image. Measured references: crown + diamonds 2:28, money pile + land
tile 3:33, palace 6:16, antimatter capsule 10:18.

## NIGHT STYLE block
> Polished, highly detailed cartoon illustration in the style of a premium mobile-game item icon or collectible sticker.
> Bold clean dark outline around the whole object and its main parts, rich saturated jewel-like colours, smooth soft
> shading with depth and volume, bright glossy specular highlights, sparkling gems and shiny metal where they belong,
> crisp tiny details. Lit evenly from the front-top, no cast shadow. Clean, premium, eye-catching, readable on a phone.

## NIGHT HERO SHEET block
> An asset sheet of 6 separate hero objects arranged in 2 rows of 3, in this order (left to right, top row first): <LIST>.
> Each object is shown whole, front-facing or as a three-quarter isometric view, centred in its cell, large, with
> generous empty white space around it, no object touching or overlapping another, each enclosed by a thick closed dark
> outline. No frames, boxes, cards, borders or grid lines around or between the objects; sparkles stay inside the object. Only items described as a "tile" are shown as a small floating isometric diorama tile (a square of
> ground with its edge cut like a cake slice); planets, rocks and every other object float free with no base or ground. Background: plain pure flat white everywhere, no floor, no shadows, no glow, no light rays, no
> sparkles in the background, no scenery, no text, no labels, no numbers, no logos, no watermark.

## HOW MANY BACKGROUNDS (owner 2026-12-09 — PIPELINE step 1b)
AT MOST 5, like video #1 (ar-costly-mistakes, the owner's best Arabic video): 4–5 key plates — the hook, the story's
main places, the climax — each made for that scene, never over 25 % of the screen time. Claude's night worlds (board,
stages, rays, code-built places) carry the rest. (The 2026-11-28 rule "every real place gets a plate, 10–14" is cancelled.)

## THE VIDEO #1 WAY — a background is a SUPPORTER, building the scene is the work (owner 2026-12-09; a guide)
Measured on ar-costly-mistakes: 7 background shots, 25 s of 13 min (about 3 % of the screen). Each painted background
was a short "WHERE + WHEN" opener (about 2–5 s): a slow camera push, light PlateFx (dust, smoke, confetti), a YearBadge
counting to the year (2026 → 1986), sometimes a place pill («قناة السويس») — then the story moved straight into
Claude-built scenes. The other ~97 % was BUILT: story scenes with StoryPeople + hero objects acting the event out (37 %),
counts (12 %), compares (8 %), timelines (6 %), the board (5 %), reveals (5 %), mysteries, maps, gauges. So: plan the
built scenes first (that is where the effort and the identity go); give a background only to the moments that need a
real "you are here", keep it short, and never let a painted background become the main stage of a chapter.

## NIGHT BACKGROUND block — "painted history plates" (worlds are code-built; plates are for REAL PLACES)
Use a plate when the story stands in a real, recognisable place the code worlds can't show (the Roman Forum, Abbasid
Baghdad, Tenochtitlan on its lake, the Great Wall, Constantinople's walls). Idea from the second reference
(references/empires-flow): ONE plate per place, used as a short "where + when" opener (THE VIDEO #1 WAY above). Plan it as
`{"kind":"bg","name":"rome-forum","place":"the Roman Forum with the Colosseum behind it","open":"lower middle"}`, show it with
`<PlateWorld src={`${slug}/bg/rome-forum.jpg`} …/>` (kit/night-places: slow camera move + night grade + vignette),
then StoryPeople / pills / HeroObjects on top.
> Wide 16:9 view of <PLACE> at night or dusk in the same polished cartoon style, deep indigo-violet sky, calm composition,
> a clear open area in the <centre/lower middle> where objects and the host will be placed later. EMPTY: no people, no
> characters, no animals, no text, no letters, no signs, no logos, no watermark.

## SCENE PLATE block — bright story backgrounds (owner 2026-11-11: an ADDITION, a helper layer — never the standard)
Like the creator's other videos (a 1945 harbour celebration, a palace corridor with guards, snowy Vienna 1909, a 1914
car factory): a full, rich, warm illustrated SCENE behind a story moment, with Claude's animation on top (camera move,
PlateFx particles, YearBadge, WordPop headline, StoryPeople, pills, objects). Planned in the shot list as
`"flow": "plate"` + `"fallback"` (the night-kit world used when Flow is missing); ≤ 25 % of the video. Shown with
`<PlateWorld look="natural" …/>` + `<PlateFx kind=…/>` (kit/night-places). One plate per place, a short opener (THE
VIDEO #1 WAY above), then the built scenes take over. Name: `{"kind":"bg","name":"vienna-1909","place":"…","era":"…","open":"lower middle"}`.
**Made for THIS video (owner 2026-11-11):** every plate is written from this video's plan — its exact place, era, moment,
time of day and mood, and the open area its animation needs. No generic pre-made background sets.
> Wide 16:9 illustrated scene of <PLACE, ERA, MOMENT>, warm cinematic lighting, soft volumetric light and glow, rich
> detail, vibrant but harmonious colours, polished flat-shaded cartoon illustration with clean outlines and gentle
> gradients, period-accurate clothes, vehicles and architecture, depth with a soft-focus background, a calm clear area in the
> <lower middle / centre> where text and objects will be placed later. Any people are generic cartoon figures in the
> background and middle ground (no real, recognisable person). No text, no letters, no numbers, no signs, no logos, no
> flags with writing, no watermark.

## AZTIKA POSE SHEET (new host poses — owner 2026-11-10: "4 poses in the same sheet")
New AZTIKA poses are made 4 per sheet (16:9, Nano Banana Pro, 0 credits) with reference_images = 2 existing poses
(public/_hosts/aztika/full-present.png + full-thinking.png), so every pose stays on-model and the sheet is consistent.
Prompt: "A character pose sheet: FOUR separate full-body drawings of the exact same cartoon character from the reference
images, in one row, evenly spaced with wide white space, not touching, same size, whole from headdress to sandals" + the
full AZTIKA description + the 4 poses + "plain pure flat white background, no floor, no shadow, no frames, no text".
Cut out WITHOUT --holes (his face is white): `node tools/cutout.mjs sheet.jpeg --out <dir> --names full-a,full-b,…`, check
with art-check, copy into public/_hosts/aztika/, then `node tools/host-manifest.mjs`. Name full-body poses full-*.
Waist-up poses: add `--head 0.62` (the face fills more of the figure). If two figures touch (feathers) the cut-out finds 3
instead of 4: crop the sheet into 4 strips at the emptiest columns and cut each strip (2026-11-10).

## Night rules
- Background removal + ART CHECK gate (tools/art-check.mjs, run by `art.mjs ingest`): look at review.jpg every time;
  flagged items never go into a video until regenerated or approved by eye. Avoid what white-background removal can't
  separate: white smoke, steam, clouds or sparkles touching the object (they get eaten) — ask for them inside the object
  or not at all.
- One hero object per shot, big (35–55 % of the frame height), on a code-built world, with HeroObject glow in its own
  colour (gold for money/crowns, cyan for science/diamonds, violet for energy/mystery, green for land/nature).
- Real people → faceless story characters with ONE identifying detail (kit/night-worlds StoryPerson) — a real face that
  truly matters → NightPortrait (free-licence photo). Real objects/places/art → illustrated hero art. (docs/PLAYBOOK.md "ARABIC IMAGES")
- Review every sheet on a contact sheet; regenerate (free) anything flat, muddy, textured or with painted glow.
