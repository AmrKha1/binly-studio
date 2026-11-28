# plan — «أكبر السرقات في التاريخ» (ar-biggest-heists · 10:40 · AZTIKA night look)

**Logline:** we climb a ladder of the biggest heists in history, each one bigger than the last: melted gold, a tunnel
under a garden shop, a bitten sandwich, a dropped crown, empty frames, a handwritten order and a hack that took 30 minutes.
At the top is a theft that took no dollar at all: the Iraqi Museum, where humanity's memory was stolen.

**The question:** what is the biggest theft in history? **Open loops:** (1) the summit «؟», "a theft that can't be counted in
dollars… it'll bother you more than all of them" (hook → paid off in C10); (2) "remember the date: 18 March" (C06 → C07).

**Game device = StairGame (the spine):** "نطلع سلّم أكبر السرقات، درجة درجة" is said word for word. Stairs rise RIGHT → LEFT,
and a gold «؟» waits on the summit from the hook. Each heist takes its step with its loot (hero art) and the spoken value. The
rule breaks at the end: the museum's step carries «15 ألف قطعة» (not dollars) and still takes the SUMMIT (twist).

**This video's own identity (not the last video's bill):**
- **Motif 1: THE CASE FILE «ملف القضية» + "did it come back?"** Every heist ends on a case file that slaps onto its step.
  It has a red/green stamp («انمسكوا» · «ما انحلّت») and a **LootMeter** that shows how much came back vs vanished, using
  spoken numbers only (Fortaleza 164 مليون → 20 مليون back · Baghdad 650 مليون found, 350 مليون gone · Antwerp/Gardner/Louvre:
  «للحين ما رجع»). The ending pays this off: gold is recast, money reprinted, crypto traced, Qusay's dollars found… the
  museum's tablet has NO backup. The meter breaks: «ما لها نسخة».
- **Motif 2: THE EMPTY FRAME «الإطار الفاضي».** It opens the hook (frames waiting 30+ years), is the Gardner payoff, and returns in
  the climax: the museum's display cases empty out into glowing EMPTY OUTLINES of the lost pieces.

**Visual thesis:** a night heist game. Every step is a crime scene you can walk into: a painted plate of the real place,
with faceless robbers acting it out and the loot glowing.

## Spine (times after timing)
C01 hook: four teaser images (sandwich · empty frames · handwritten paper · 30-minute clock) → stairs + summit «؟» →
note "values at the time". C02 Heathrow 1983: gold, melted, bought back twice, the "curse". C03 Fortaleza 2005: the
tunnel under the turf shop. C04 Antwerp 2003: 10 layers vs one sandwich. C05 Louvre 2025: a ladder truck, «دقايق» in broad
daylight, the dropped crown. C06 Gardner 1990: fake police, empty frames, a 10 M reward → «18 مارس». C07 Baghdad bank 2003:
a handwritten note, 3 trucks, a billion. C08 Bybit 2025: no trucks, no paper: 1.5 billion in 30 min, a state behind it →
turn: "the biggest took no dollar". C09 Iraqi Museum: the cradle of writing, 48 hours, 15 thousand pieces (twist → SUMMIT).
C10 recap row → "what comes back vs what doesn't" → thesis "سرقت ذاكرة البشر" → CTA.

## New shared pieces (src/videos/ar-biggest-heists/shared/): 6
1. **CaseFile**: the motif. A manila night file card: tab with place + year, a stamp (red/green, press), an optional loot
   photo slot (hero art), a **LootMeter** strip (stolen vs back, two spoken labels, fills on its word), and it flies to a point
   (its stair step). Dials: place, year, stamp{text, tone, at}, art, meter{total, back, labels, at}, fly{at,x,y,s}, out.
2. **EmptyFrame**: an ornate gold museum frame on a wall; the painting inside (art src) can FADE/LIFT OUT, leaving a dark
   empty canvas + a faint ghost outline; a museum label plate under it. Dials: src, empty 0..1, w, h, ghost, label, glow.
3. **GoldMelt**: gold bars WITH a serial-number strip (drawn digits-free marks «###» → never real digits) go into a crucible,
   glow, pour as a stream into plain moulds → plain bars → rings/necklaces. Dials: p stages, n bars, output (bars|rings).
4. **TunnelSlice**: a cross-section: the street above (shop left, bank right) and the tunnel being dug underneath,
   lights + AC duct popping on, a length Measure «78 متر», dirt carried up into the shop. Dials: dig 0..1, lights, ac, measure.
5. **SecurityRings**: the vault at the centre of 10 concentric glowing rings (camera, heat, radar, lock icons) that light up
   one by one with a counter «10 طبقات», plus a **ComboDial** spinning with «100 مليون احتمال». Rings can "pass" (go
   green) without breaking = he walked in. Dials: rings lit, passed, dial spin, counter.
6. **LadderTruck**: a furniture truck with a lift ladder that EXTENDS diagonally up to a first-floor window of a façade
   (plate), a platform riding up with 2 faceless workers, then two scooters speeding off. Dials: extend, ride, window cut, scooters.
Everything else = kit: StairGame, StoryPerson cast, night-ui (laptop, wallet drain, alert, transfer), worlds, NightMap,
CountNumber, Newspapers, Lineup, NTimeline, YearBadge, MarkPill, QuoteCard (none needed) + Flow plates/objects.

## Signature moments (7)
1. hook: four mysteries orbit the summit «؟» (sandwich · empty frame · handwritten paper · clock «نص ساعة»).
2. C02: gold bars melt and come out as wedding rings on people's hands: «لابسين دليل الجريمة».
3. C03: the TunnelSlice: three months of digging under the street, the AC switches on: "more comfortable than some homes".
4. C04: 10 security rings light up… then a bitten salami sandwich drops onto the case file: DNA → «Notarbartolo».
5. C06: the empty gold frame: the painting lifts out, the frame STAYS, today, in the same place.
6. C07: the handwritten order, signed, and three trucks swallowing a billion before sunrise.
7. C09/C10: the museum's cases empty into glowing outlines; the LootMeter cracks: «ما لها نسخة احتياطية» → the summit.

## Retention map
A re-hook at every chapter start (the bridge line: "but someone decided to dig" / "a smarter plan" / "minutes" / "they
still don't know who" / "18 March" / "without trucks" / "took no dollar"). The board returns every ≤ 120 s. The world/plate changes
every chapter: Heathrow orange floodlight night · Brazil warm street → brown tunnel · Antwerp cold blue vault · Paris
golden morning · Boston moonlit red room · Baghdad pre-dawn blue · Dubai neon screens (night-ui) · Uruk sunset → museum
warm spotlights → dark broken hall. Near-silence before: «ذهب.» (C02), the sandwich DNA (C04), «ورقة بخط اليد» (C07),
«مليار ونص» (C08), «15 ألف قطعة» (C09), the thesis line (C10).

## Sound
No music. Kit sounds + story cues: alarm bell, shutter slam (C02) · furnace roar, pour hiss, ring ding (C02) · digging
thuds, AC hum click (C03) · lock clicks, dial ticks, camera beep (C04) · hydraulic whine, glass smash, scooter zoom, crown
clang (C05) · doorbell buzz, clock ticks 81 min (C06) · truck engines, paper rustle, distant sirens before the war (C07) ·
keyboard, glitch, alarm, coins draining (C08) · glass shatters, stone thud, wind in the empty hall (C09).

## Flow (helper, aim 12–18 % of the screen, ≤ 25 %), fallbacks
14 plates (heathrow-warehouse · melting-workshop · fortaleza-street · fortaleza-tunnel · antwerp-district · antwerp-vault ·
louvre-morning · louvre-gallery · gardner-courtyard · gardner-dutch-room · baghdad-bank-dawn · dubai-night · mesopotamia-uruk
· iraq-museum-hall), each a 5–10 s moment with animation on top → fallback: NightCity / RoomWorld / SunsetWorld / MineWorld /
CloudWorld. 5 object sheets (30 hero objects) + library (gold-bars, giant-diamond, vault-door, money-pile, money-bundles,
crypto-vault, server-tower, bank-building, malware-file, alarm-light) → fallback: HeroObject draws (documentArt, coinArt).
