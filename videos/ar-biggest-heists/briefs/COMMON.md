# COMMON — every brief/builder of ar-biggest-heists reads this (Arabic · AZTIKA night look · 640.03 s)

- THE PLAN: videos/ar-biggest-heists/plan.md (StairGame spine; motifs: the CASE FILE + LootMeter «رجع؟», the EMPTY FRAME).
- Look/motion/sound = the reference «وش أغلى شيء في الكون؟» (docs/kit/night.md, references/universe-claude/RECIPE.md,
  MOTION.md, SOUND.md). Night kit only, never white mode. Arabic on screen only (digits 123 fine, NO Latin letters, not even
  "FBI"/"DNA"). Numbers EXACTLY as spoken (ranges in words).
- Text sizes: free text ≥ 56 px, pills ≥ 34 px (names/labels ≥ 48), key line 120–150 px, one gold key word per headline.
  Nothing over the key object. Check a `--phone` sheet.
- AZTIKA on the board / reveals / reactions; OFF in the mini-stories (the StoryPerson faceless cast acts them).
- Plates: PlateWorld look="natural" (bg/<name>.jpg): always a camera move + PlateFx + Claude's overlays, held 5–10 s, reused
  for later shots of the same place. Never a plate alone.

## Names on screen (Arabic letters, spelled exactly like this)
لندن · هيثرو · البرازيل · فورتاليزا · أنتويرب · بلجيكا · ليوناردو نوتاربارتولو · باريس · اللوفر · بوسطن ·
متحف إيزابيلا ستيوارت غاردنر · رامبرانت · فيرمير · بغداد · قصي · صدام حسين · البنك المركزي العراقي · بايبت · دبي ·
إف بي آي · كوريا الشمالية · المتحف العراقي · بلاد الرافدين · دجلة · الفرات · دي إن إيه.

## Cast (faceless StoryPerson; ONE identifying detail + name pill)
- **Robber** (shared/Robber.tsx): black balaclava with an eye slit, dark jumper, gloves, rim red #FF5A6A. Heathrow ×6, Antwerp crew.
- Brazil diggers: worker + cap + overalls (gold rim), carrying dirt. Fake garden-shop staff = the same people.
- Notarbartolo: businessman + fedora + grey beard, gold rim (the "merchant"). Landowner: farmer (straw hat), angry.
- Louvre crew: worker + hardhat + vest (hi-vis yellow) ×2. Police: police (cyan rim).
- Gardner: 2 fake police (police role, RED rim: the fakes) · the night guard (man, cap, cyan rim) · Isabella (woman, gown,
  bun, gold rim) for the will.
- Qusay: officer (green uniform, beret), gold rim + name pill «قصي». Bank staff: banker ×2–3 (cyan rim), loading money.
- Bybit staff: programmer (cyan rim) · hackers: hacker (red rim). Museum looters: man ×N (StoryCrowd or 3–5 people, red rim).

## Shared pieces (src/videos/ar-biggest-heists/shared/, import from '../shared'); props in each file header
CaseFile (+ LootMeter) · EmptyFrame · GoldMelt · TunnelSlice · SecurityRings (+ ComboDial) · LadderTruck · Robber.
Test page: Gallery "heists".

## Art (public/ar-biggest-heists/el/<name>.png, aspect ratios in public/ar-biggest-heists/art.json; filled after ingest)
New: melting-crucible · gold-ring-necklace · plain-gold-bar · artificial-grass-roll · dirt-wheelbarrow · cash-bales ·
safe-deposit-box · combination-dial · bitten-sandwich · cctv-camera · loose-diamonds · office-key · empress-crown ·
royal-necklace · lift-truck · escape-scooter · glass-showcase · broken-crown · empty-gold-frame · storm-painting · police-hat ·
handwritten-order · cash-truck · dollar-stack · cold-wallet · glowing-key · crypto-coin-blue · cuneiform-tablet · winged-bull ·
warka-vase. Library: gold-bars · giant-diamond · vault-door · money-pile · money-bundles · crypto-vault · server-tower ·
bank-building · malware-file · alarm-light · magnifier.
Plates (bg/): heathrow-warehouse · melting-workshop · fortaleza-street · fortaleza-tunnel · antwerp-district · antwerp-vault ·
louvre-morning · louvre-gallery · gardner-courtyard · gardner-dutch-room · baghdad-bank-dawn · dubai-night · mesopotamia-uruk ·
iraq-museum-hall. If a file is missing when you build, use the shot's "fallback" and say so in your report.

## The board (videos/ar-biggest-heists/board.json; the DIRECTOR edits it, planners REPORT their entry)
StairGame, stairs rise right → left, summit «؟» from the hook. Step labels = the chapter's spoken value:
heathrow «26 مليون £» (gold-bars) · fortaleza «70 مليون $» (cash-bales) · antwerp «أكثر من 100 مليون $» (giant-diamond) ·
louvre «100 مليون $» (empress-crown) · gardner «500 مليون $» (empty-gold-frame) · baghdad «مليار $» (cash-truck) ·
bybit «مليار ونص $» (crypto-coin-blue) · museum «15 ألف قطعة» (cuneiform-tablet; twist: takes the SUMMIT, gold, «الأكبر»).

## Known mistakes (docs/BUILDER.md; they cost ~⅓ of the fix rounds in video #1)
1. Phone size: labels/pills/names ≥ 48 px, nothing under 34 px; look at a `--phone` sheet before reporting.
2. The host is never over a story element; change his spot in the shot's "host" or take him off.
3. Only spoken numbers on screen. A count may tick but never HOLD an unspoken value. Derived numbers only with the spoken
   words shown + a gate-ok.json entry. No conversions, no researched numbers. «18 مارس» + «بعد 13 سنة» → 2003 is SPOKEN.
4. Ranges / digit pairs in words (never «digit–digit» in Arabic).
5. No English/Latin inside images or text.
6. Sound gains stay 1.0 in sfx/Cxx.json (0.8 slams; lower only for ambience).
7. Risers are rare: only before the chapter's ONE biggest reveal.

## Director edits after planning (2026-11-28)
Shots whose note starts with "DIRECTOR: NO painted plate" use the code world named there (plate budget ≤ 25 %). Shots marked "(not a ★ signature any more…)" keep their brief detail. Signatures (8): C01 S11 · C02 S13 · C03 S8 · C04 S14 · C06 S10 · C07 S5 · C09 S9 · C10 S3.

## Art status (director, after the ART CHECK)
- In public/ar-biggest-heists/el: all COMMON items + library gold-bars, giant-diamond, vault-door, money-pile, money-bundles, golden-hourglass, bank-building (ar values in public/ar-biggest-heists/art.json).
- NEVER use: gold-ring-necklace (white hole inside the chain) → use GoldMelt's ringArt/necklaceArt draws.
- handwritten-order: NEVER use the image (it looks like English handwriting). C07 S5 and C01 S5 draw the order IN CODE: cream paper, abstract ink strokes that write themselves (no letters, no fake Arabic), a gold signature flourish.
- mesopotamia-uruk plate: EXISTS now (bg/mesopotamia-uruk.jpg, excellent: ziggurat between two rivers at sunset).
- Plates (bg/): all other 13 exist and look excellent — use them exactly as the shots say (PlateWorld look="natural", camera move + PlateFx + overlays).
