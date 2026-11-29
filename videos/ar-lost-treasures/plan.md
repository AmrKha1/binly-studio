# plan — «أغلى الأشياء اللي ضاعت في التاريخ» (ar-lost-treasures · 11:41 · AZTIKA night look)

**Logline:** a walk up a podium of the most expensive things humanity ever LOST — each one pricier than the last: an egg
one step from the furnace, a diamond hiding in a cardboard suitcase, a room of amber that vanished, a hard drive under a
mountain of rubbish, a throne worth two Taj Mahals, two ships of treasure, and hundreds of billions in forgotten Bitcoin.
At the top: a thing with no price at all — Baghdad's House of Wisdom, the knowledge thrown into the Tigris.

**The question:** what is the most expensive thing ever lost? **Open loops:** (1) the hook: "one thing was lost, and
however much we search… it will never come back" (summit «؟» from the hook → paid off in C10 «ضاع قريب منا… في بغداد»);
(2) C05: "remember Howells?" → C09 "he's not alone" (lost Bitcoin). Small loops inside chapters ("وش كان فيه؟", "وش سووا؟").

**Game device = PodiumGame (the reference's own spine).** "وكل ما نمشي، الرقم بيكبر" = the leaderboard grows every
chapter; the champion steps aside for each newcomer; ×N brackets on the big jumps (San José → lost Bitcoin). The last two
videos climbed a StairGame — this one goes back to the reference's podium so it does not feel like a repeat. The rule
breaks at the end: Baghdad has NO number («ما أحد قدر يحط لها سعر») and still takes the gold podium (twist, «الأغلى»).

**This video's own identity:**
- **Motif 1 — THE LOST TAG «بطاقة مفقودات».** A big brown luggage tag on a string: what was lost + the year + a STATUS stamp
  that changes: «ضايعة» (red) → «رجعت ✔» (green) / «لقيناها… بس» (cyan) / «يمكن» (gold) / «ما ترجع ✖» (red). Every
  chapter ends with its tag stamped and clipped to the contender's podium. The ending recap re-reads the tags in a row (the
  script's own recap: egg returned · diamond returned · ship found · Howells maybe) → the Baghdad tag can't be stamped:
  the ink runs off it.
- **Motif 2 — THE SEARCH LIGHT.** Lost things live in the dark: a torch/searchlight beam sweeps a dark stage and FINDS
  each item (glint → reveal). In C10 the beam sweeps the black Tigris… and finds nothing.
- **Motif 3 — "it was information".** The thesis: Howells' key «51 حرف ورقم», Satoshi's wallet, Baghdad's books — a glowing
  line of digits and ● dots (no Latin letters on screen) that returns in C05, C09 and the ending.

**Visual thesis:** a night "lost & found" game: every lost thing is found by a searchlight in a dark painted place, then
climbs the podium with its tag. History chapters = painted plates of the real places + faceless cast acting it out.

## Spine (chapters; times in chapters.json)
C01 hook: four teasers (egg over the flames · diamond in a cardboard suitcase · a ship nobody may touch · a drive under
rubbish) → "one thing will never return" (summit «؟») → the road map → "it starts with YOU": 2.5 days a year searching for
keys/phone/remote → "imagine it's an egg worth 33 million". C02 the scrap-gold man & the Fabergé egg (33 M; 7 eggs still
missing). C03 the Florentine diamond: «فرنكين» → Habsburgs → 100 years of theories → a cardboard suitcase in a Canadian bank.
C04 the Amber Room: covered with wallpaper, 36 h, 27 crates, Königsberg burns → 142 → 500 M; maybe Russia burned it.
C05 "no shape at all": Howells' hard drive, 8000 Bitcoin, 1 in 900 million, ≈ 620 M. C06 the Peacock Throne: twice the Taj
Mahal "just to sit" → Nader Shah → vanished; the Taj still stands. C07 Flor de la Mar: it raided OUR coasts (Qurayyat,
Muscat, Khor Fakkan, Hormuz), Malacca's gold, sank; Albuquerque on a raft; 2.6 B. C08 the San José: found at 600 m,
17–20 B, nobody may touch it. C09 lost Bitcoin: 2.3–3.7 M coins, Satoshi, 180–285 B (×N). C10 Baghdad's House of Wisdom,
1258, the Tigris black with ink → no price → the gold podium (twist). C11 recap of the tags → gold waits, ink doesn't →
"the most expensive lost thing was always information" → CTA.

## New shared pieces (src/videos/ar-lost-treasures/shared/): 5
1. **LostTag** — the motif: luggage tag (cardboard brown, metal eyelet, string), title line, year pill, a stamp slot whose
   text/tone can CHANGE (stamp → restamp), optional small art; swings on its string; flies to a point (the podium).
2. **SearchBeam** — a torch/searchlight cone sweeping a dark scene (path of keyframes), dust in the light, darkness
   elsewhere (radial mask), a glint where it finds the object; `find` time → the object lights up.
3. **KeyString** — a glowing capsule of digits + ● dots typing on (count = 51), can fly into a bag, shatter into dots, or
   go grey/«ضاع»; no Latin letters.
4. **NightScale** — a big golden balance scale in the night look (hero finish), pans hold art; tilts on `weigh` times
   (two Taj Mahals vs one throne; egg's metal price vs its true price).
5. **InkRiver** — over the Tigris plate: books fall in and dissolve, ink clouds spread until the water is black; the
   searchlight finds nothing.
Reuse: LandfillSlice (ar-costly-mistakes) for Howells, GoldMelt crucible (ar-biggest-heists) for the egg's furnace,
PodiumGame/HeroObject/NightMap/YearBadge/NGauge/MassGrid/Newspapers/Lineup/Bubble from the kit, StoryPerson cast (new
types drawn by builders: tsar, Mughal emperor, Persian shah, Portuguese captain, Mongol rider, Abbasid scholar).

## Signature moments (8)
1. C01: the four teasers lit one by one by the searchlight, then a fifth outline crumbles to dust «ما راح يرجع أبد».
2. C02: the egg on the scale over the furnace — «500 $» vs «33 مليون $»; the screen photo matches the egg.
3. C03: «فرنكين» → the cardboard suitcase opens in the vault and the yellow diamond lights the room.
4. C04: plain wallpaper rolls down over the glowing amber walls — "the 8th wonder… with wallpaper".
5. C05: the 51-character key flies into a rubbish bag and sinks into the landfill; the wallet value keeps ticking.
6. C06: NightScale — two Taj Mahals on one pan, the Peacock Throne on the other: «عشان تقعد».
7. C08: four claimants' bubbles around the San José chest: found… and nobody may touch it.
8. C10: books fall into the Tigris, the river turns black; the searchlight finds nothing → Baghdad takes the gold podium.

## Retention map
A re-hook at every chapter start (each bridge line in the script is a turn: "how do you lose a whole room?", "what's next
has no shape", "someone took it by the sword", "the story gets closer to us", "the answer is in another ship", "Howells is
not alone", "it was lost near us… in Baghdad"). Board returns every ≤ 120 s. Palette per chapter: market dusk · Russian
gold · medieval mist + Vienna winter grey · amber orange → Königsberg fire red · rainy Welsh grey-green · Mughal marble
pink · Gulf sunset → storm blue-black · Caribbean smoke → deep-sea navy · Bitcoin cyan night-ui · Abbasid lamp gold →
ink black. Near-silence before: «33 مليون» (C02), «شنطة كرتون» (C03), «بورق جدران» (C04), «مفتاح» (C05), «مرتين» (C06),
«كله راح» (C07), «ومحد قادر يلمسها» (C08), «في بغداد» (C09→C10), the thesis line (C11).

## Sound
No music. Kit sounds + story cues: market chatter, furnace roar, keyboard (C02) · sword clash far, 2 coin clinks, vault
creak, suitcase latch (C03) · paper rolling, crates hammered, fire & bombs (C04) · rain, bin lorry, gulls, court gavel (C05)
· palace ambience, sabre, crowd (C06) · cannon, waves, thunder, wood cracking (C07) · battle cannons, sonar ping, deep hum
(C08) · glitch, lock (C09) · page turns, horses, splash, flowing water (C10).

## Flow (helper, aim 12–18 %, ≤ 25 %), fallbacks
17 plates (antique-market · scrap-gold-shop · battlefield-dusk · habsburg-palace · amber-room · konigsberg-burning ·
wales-landfill · taj-mahal-dawn · mughal-throne-hall · delhi-1739 · khorfakkan-1507 · malacca-palace · sumatra-storm ·
caribbean-battle-1708 · deep-sea-wreck · house-of-wisdom · tigris-1258) → fallback: DayWorld / RoomWorld / SunsetWorld /
NightCity / WarWorld / CloudWorld / NightMap. 5 sheets (30 objects) + library (hard-drive, trash-bag, bitcoin-coin,
bitcoin-pile, landfill-tile, melting-crucible, old-book, loose-diamonds, glowing-key, gold-bars, money-pile, vault-door)
→ fallback: HeroObject draws (coinArt, documentArt, driveArt).
