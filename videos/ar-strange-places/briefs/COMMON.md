# COMMON — every planner/builder of ar-strange-places reads this (Arabic · AZTIKA night look · 551.32 s + 5 s CTA tail)

- THE PLAN: videos/ar-strange-places/plan.md. Spine = THE GLOBE (shared GlobeBoard: a night Earth on the stage that turns
  to each new place, a pin drops, the gold route grows, the cracked RULE TABLET clips onto the pin; a black «؟» pin waits in
  the empty Pacific from the hook). Motifs: the RULE TABLET (expectation in the narrator's words → cracks → the truth) ·
  "seen from above" · the meteor myth struck ✖ twice (Wahbah, then the Eye).
- Look/motion/sound = the reference «وش أغلى شيء في الكون؟» (docs/kit/night.md, references/universe-claude/RECIPE.md,
  MOTION.md, SOUND.md). Night kit only, never white mode. Arabic on screen only (digits 123 fine, NO Latin letters — the
  script writes Natron / Dallol / Tethys / Nemo in Latin: on screen ALWAYS ناترون · دالول · تيثس · نيمو).
- Numbers EXACTLY as spoken; approximations keep their word («تقريبًا 2 كيلومتر», «حوالي 250 متر»); ranges in words.
- Text sizes: free text ≥ 56 px, pills ≥ 34 px (names/labels ≥ 48), key line 120–150 px, one gold key word per headline.
  Nothing over the key object. Check a `--phone` sheet.
- AZTIKA on the globe / reveals / reactions; OFF in the place stories (faceless StoryPerson cast acts them).
- Plates: PlateWorld look="natural" (public/ar-strange-places/bg/<name>.jpg): always a camera move + PlateFx + Claude's
  overlays, held 5–10 s, reused for later shots of the same place. Never a plate alone. The plates are DUSK/NIGHT
  (indigo-violet sky) — they match the night look.
- Owner gave full autonomy (2026-12-01: "you are the director… I leave you in charge"): decide, don't ask. Quality first.

## Names on screen (Arabic letters, spelled exactly like this)
فوّهة الوعبة · الوعبة · الطائف · السعودية · تركمانستان · السوفييت · الحفرة المشتعلة · بحيرة ناترون · تنزانيا · الفلامنغو الصغير ·
سقطرى · اليمن · المحيط الهندي · شجرة دم الأخوين · المصريين · اليونان · الرومان · دالول · إثيوبيا · وادي الحيتان · القاهرة ·
الفيوم · تيثس · شمال أفريقيا · عين الصحراء · موريتانيا · الصحراء الكبرى · نقطة نيمو · المحيط الهادئ · محطة الفضاء الدولية ·
الرياض · الدمام.

## Cast (faceless StoryPerson; ONE identifying detail + name pill only when named). New types = a wrapper in shared/.
- Driver (C02): man + ghutra, gold rim, in/next to the white SUV. Old-time locals «الناس» (C02): arabMan/arabWoman.
- Soviet drilling team (C03): engineer + hardhat + overalls (red-orange rim — the 1971 side); one with a torch/flare.
- Tourists (C03, C11): StoryCrowd / man+woman with phones, cyan rim.
- Photographer (C04): man + safari hat + vest + the photo-camera art/prop, gold rim.
- Ancient Egyptians / Greeks / Romans (C05): pharaoh-era man (nemes-less, simple headband), Greek (laurel/robe), Roman
  (helmet/robe) — three small figures with a red resin jar each.
- Scientists (C06): scientist + labcoat + glasses, cyan rim; one with a sampling flask.
- Astronauts (C08, C09, C10): kit Astronaut / StoryPerson astronaut, gold rim.
- The lone viewer at Point Nemo (C01, C09–C11): a tiny man on a small yellow life raft — "you".

## Shared pieces (src/videos/ar-strange-places/shared/, import from '../shared'); props in each file header
GlobeBoard · RuleTablet · EarthSlice · WhaleSkeleton · DragonTree · NemoPoint. Test page: Gallery "strange".

## Art (public/ar-strange-places/el/<name>.png, aspect ratios in public/ar-strange-places/art.json; filled after ingest)
New: white-desert-suv · wahbah-crater-tile · flaming-meteor · drilling-derrick · darvaza-fire-tile · salt-crystals ·
stone-flamingo · lesser-flamingo · flamingo-chick-nest · photo-camera · spotted-hyena · natron-lake-tile · dragon-blood-tree ·
red-resin-jar · socotra-chameleon · striped-land-snail · dallol-pools-tile · car-battery · whale-fossil · ancient-whale ·
city-bus · eye-of-sahara-tile · old-satellite · cargo-spacecraft · microscope · alien-water-planet · yellow-life-raft ·
pacific-ocean-tile · falling-spacecraft · flamingo-flock.
Library: space-station · astronaut · skyscraper · planet-earth · rocket.
Plates (bg/): desert-highway · wahbah-rim · karakum-rig-1971 · darvaza-night · natron-lake · natron-nest-flats ·
socotra-coast · socotra-plateau · dallol-pools · wadi-hitan · tethys-sea · richat-ground · point-nemo-ocean · spacecraft-seabed.
If a file is missing when you build, use the shot's "fallback" and say so in your report.

## Known mistakes (docs/BUILDER.md; they cost ~⅓ of the fix rounds before)
1. Phone size: labels/pills/names ≥ 48 px, nothing under 34 px; look at a `--phone` sheet before reporting.
2. The host is never over a story element; change his spot in the shot's "host" or take him off.
3. Only spoken numbers on screen. A count may tick but never HOLD an unspoken value. Derived numbers only with the spoken
   words shown + a gate-ok.json entry. No conversions, no researched numbers (no crater depth in floors other than «80 دور»,
   no Darvaza width in metres, no year for "the seventies" other than the word «السبعينات»).
4. Ranges / digit pairs in words, never «digit–digit» in Arabic.
5. No English/Latin inside images or text.
6. Sound gains stay 1.0 in sfx/Cxx.json (0.8 slams; lower only for ambience).
7. Risers are rare: only before the chapter's ONE biggest reveal.
8. Natron: dead birds are shown as chalky stone statues (the art), never gore. Spacecraft fall without explosions near people.
