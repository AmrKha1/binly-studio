# plan — «أغرب الأماكن على الأرض» (ar-strange-places · AZTIKA night look)

**Logline:** رحلة لأغرب الأماكن على كوكبنا، وكل مكان يكسر قاعدة: حفرة في نص الصحراء فتحتها المويه، نار توقعوا تطفى بعد كم أسبوع وصارت أكثر من 50 سنة، بحيرة تحوّل الطيور لحجر، جزيرة كأنها كوكب ثاني، مويه ما فيها شي حي، حيتان لها رِجُول في قلب الصحراء، وعين ضخمة ما يبان شكلها إلا من فوق… وفي الآخر المكان اللي أقرب ناس لك فيه مو على الأرض.
**Logline (en, director):** a journey across the strangest places on our planet, each one breaking a bigger rule of how Earth should
work: a desert crater opened by WATER, a fire that was meant to last weeks and burns for 50 years, a lake that kills yet is
the safest nursery, an island of life found nowhere else, coloured pools where life refuses to live, whales with legs in
the Sahara, an eye you can only see from space — and at the end, a point in the ocean where the nearest humans are above
your head, in space.

**The question:** what is the strangest place on Earth? **Open loops:** (1) the hook: "there is a place where the nearest
people aren't on Earth at all" → «؟» pin waiting in the empty ocean on the globe from 0:15 → paid off in Point Nemo
(C09–C10). (2) C02 "for years people thought a meteor did it" → C08 "remember Al-Wahbah? same story" (the Eye of the
Sahara). Small loops in every chapter (each bridge line is a tease: "fire did something stranger", "a place nature made,
far harsher", "the scientists found NO life at all").

**Game device = THE GLOBE (GlobeBoard — RECIPE §2 "places → a map that fills").** The home stage is a night Earth on the
GridFloor stage, turning to each new station: the gold route draws from the last pin, a glowing PIN drops with the place's
icon (crater, fire, flamingo, tree, pools, whale, eye) and its name pill, and the broken RULE tablet clips onto it. From
the hook a black «؟» pin waits in the empty Pacific, on the far side. The last two videos climbed a StairGame and a
PodiumGame — a turning globe is new for the channel and is exactly what this story is (a journey). Recap (the script's own
"let's step back"): the globe spins once with all 7 pins lit + the route; then it turns to the empty ocean → the «؟» pin.
Twist: the camera pulls up from the pin… past the clouds… to the ISS: the nearest people.

**This video's own identity:**
- **Motif 1 — THE RULE TABLET «القاعدة».** Every place breaks a rule. A glowing stone tablet carries the EXPECTATION in
  the narrator's own words (e.g. «كم أسبوع», «وين ما لقينا مويه… لقينا حياة», «أخطر بحيرة»); on the chapter's punchline it
  CRACKS (gold light through the cracks, rock chips, thump) and flips to the truth («أكثر من 50 سنة», «ما فيها حياة»,
  «أأْمَن مكان»). Each cracked tablet flies to its pin on the globe. Every rule is bigger than the last (the script's own
  promise) — the tablets grow in size/glow as we go.
- **Motif 2 — "seen from above".** The Eye of the Sahara and Point Nemo are both understood only from high above; the
  globe itself is the "from above" view. The hook ends looking DOWN from the ISS; C08 rises from rocks to orbit; the ending
  rises one last time and looks down at the tiny human.
- **Motif 3 — the meteor myth.** A flaming meteor streaks at a crater and is struck ✖ (C02); in C08 the same meteor comes
  again at the Eye… and is struck again — the callback the script makes («وتذكر الوعبة؟ نفس السالفة»).

**Visual thesis:** a night "explorer's globe": every stop is a painted plate of the real place (Flow) with Claude's
animation acting the strange thing out (cross-sections, counters, faceless explorers), a hero object of the place, then
back to the turning globe where the pin lights and the rule cracks.

## New shared pieces (src/videos/ar-strange-places/shared/): 6
1. **GlobeBoard** — the spine: kit Earth on the stage + orthographic pins at lon/lat, turn-to-station (eased), gold route
   arcs between pins, pin drop with an icon disc + name pill, a cracked-tablet chip on the pin, the «؟» ocean pin, recap
   spin with all pins, `pullUp` (camera rises toward orbit). Its own camera (no drift).
2. **RuleTablet** — the motif: a glowing stone tablet (night look, gold rim) with a rule line; `crackAt` (cracks spread,
   light leaks, chips fly, thump) → `flipAt` (turns to the truth side, gold) → `flyTo` (shrinks onto a pin).
3. **EarthSlice** — ground cross-section (desert surface, rock strata, groundwater, magma; kinds: steam explosion that
   opens a crater [Wahbah], gas pocket + collapsing rig [Darvaza], sea level over the desert [Tethys, whale valley],
   eroded dome rings [Eye]). Dials: water, magma, blast, crater, sea, layers.
4. **WhaleSkeleton** — code-drawn fossil whale (side view, ribs/vertebrae) with tiny hind legs (`legs` 0→1 highlight),
   `flesh` 0→1 (bones → the living ancient whale silhouette swimming), length Measure slot.
5. **DragonTree** — code-drawn dragon blood tree (umbrella crown, thick forked trunk); `cutAt` (a cut mark) → `bleed`
   (dark red sap runs and drips); `age` pill slot.
6. **NemoPoint** — the ending device: an endless top-down ocean with a tiny figure on a raft at the point, distance rings
   expanding to the three nearest specks of land («2,688 كيلو»), a depth line (4 كيلو), and the UP line to the ISS
   («400 كيلو») — the two lines side by side so "closer to space" is SEEN; ISS passes overhead; spacecraft fall into it.
Reuse: kit Earth/ISS/Astronaut/SpaceWorld/NightMap/CalendarCard/Lineup/NBars/Magnifier/Measure/StoryPerson/PlateWorld;
library space-station, astronaut, skyscraper.

## Signature moments (8)
1. C01: a tiny figure alone in an endless dark ocean; the camera rises… and rises… until the ISS glides overhead —
   «أقرب بشر لك… في الفضاء».
2. C02: an 80-floor tower lowered into the Wahbah crater — its top never comes out.
3. C02: EarthSlice — hot rock meets groundwater → steam blast opens the crater; meteor myth struck ✖. «اللي فتح هالحفرة كانت المويه».
4. C03: «كم أسبوع» — a tear-off calendar over the burning crater counts weeks… then years… past 50; the tablet cracks.
5. C04: the "stone bird" photo — then the photographer's hand places the dead bird on the rock (myth caught); then the
   predators stop at the caustic water while the flamingo chicks sit safe.
6. C05: the dragon blood tree is cut and bleeds; then the island fades and whole species fade with it.
7. C07: the desert floods with the ancient sea: a car drives on the sand while a whale swims above it; the skeleton grows legs.
8. C10: the ISS will end at Point Nemo — the station that held the nearest people falls into the same point.

## Retention map
Re-hook at every chapter start (the script's bridge lines are all teases). Globe returns after every place (≤ 110 s).
Palette per chapter: Arabian desert noon white-salt · Karakum night fire orange · Natron blood red / flamingo pink ·
Socotra green-violet alien · Dallol acid yellow-green · Fayoum sand → deep Tethys blue · Sahara ochre → orbit black ·
Pacific deep navy → space. Near-silence before: «المويه» (C02), «أكثر من 50 سنة» (C03), «أأْمَن مكان» (C04), «ما فيها شي
حي» (C06), «كان عنده رِجُول» (C07), «من الفضاء» (C08), «فوق راسك» (C10), the thesis line (C11).

## ⚠ Voiceover status (2026-12-01)
The owner's 2.wav is a byte-for-byte COPY of 1.wav → the hook+bridge plays twice (28.52–56.59) and the Al-Wahbah section
is missing. The script's recap paragraph («طيب، خلنا نرجع خطوة…» → «بس آخر مكان، يكسر شي أكبر من كل هذا») was not
recorded either. Times below are the CURRENT clock; when the real part 2 arrives, every time after 28.17 shifts by one
constant Δ = (new part 2 length − 28.07 s) — tools shift the shot JSONs. C02 (Al-Wahbah) is planned from the script and
timed when the recording exists. C01 (part 1, 0–28.17) never moves.

## Spine (chapters.json; current clock)
C01 0–28.17 hook: Point Nemo tease (the lone raft → up to the ISS) → the globe + the «؟» pin → "every place breaks a
bigger rule" (the first tablet) → the road ahead → "the first stop is very close to us" (the globe turns to Arabia).
C02 Al-Wahbah (slot): desert drive → the ground vanishes → 2 km / 250 m / an 80-floor tower that doesn't poke out → the
white salt floor «مو ثلج» → 250 km from Taif → the meteor myth ✖ → EarthSlice steam blast → "in one of the driest places…
WATER opened it" → top 100 geological sites → pin 1; bridge: "fire did something stranger".
C03 56.59–115.74 Darvaza: 1971 rig → collapse → gas → "light it, a few weeks" → CalendarCard weeks → years «أكثر من 50 سنة»
(tablet cracks) → a football field wide, day and night, glow seen from afar → the rig still under the fire → still burning
→ tourists → pin 2; bridge: "made by man… now nature, far harsher".
C04 115.74–189.83 Natron: the viral "stone birds" photo → red lake, caustic like strong cleaners, 60° → salts preserve →
the photographer staged them (myth caught) → ¾ of the lesser flamingos are born here → predators can't cross → «أخطر
بحيرة… أأْمَن مكان» → pin 3; bridge: "the opposite: full of life".
C05 189.83–252.82 Socotra: an island hundreds of km from the Yemeni mainland, "another planet" → the umbrella tree → cut
it, it bleeds → 1000 years → Egyptians, Greeks, Romans → 825 plants / 37 % · reptiles 90 % · land snails 95 % (bars) →
"if the island vanished, whole kinds of life vanish" → pin 4; bridge: "where scientists found NO life".
C06 252.82–318.08 Dallol: 100 m below sea level and sinking, 45° even in winter → colours like spilled paint → boiling,
salty, acid stronger than battery acid → "wherever we found water, we found life" (deep sea, vents) → 2019: microbes around,
the pools themselves: no life (tablet cracks) → water on another planet ≠ life → «أحلى مكان بالألوان… رفضته الحياة» → pin 5.
C07 318.08–382.87 Whale Valley: 150 km SW of Cairo, Fayoum, no sea, no river → whale skeletons, 400+, up to 15 m (longer than
a bus) → 40 million years ago the Tethys sea → whales swam where cars drive → ★ the skeletons have LEGS → World Heritage 2005
→ "the desert was a sea floor… the whale had legs" → pin 6; bridge: "you have to leave the Earth to understand the next".
C08 382.87–440.18 Eye of the Sahara: Mauritania, rings within rings like an eye looking at the sky → 40 km, half an hour by
car → standing next to it: just rocks → only from above (★ pull-up to orbit) → astronauts' landmark → "remember Al-Wahbah?"
meteor myth ✖ again → an old dome eroded into rings → "clearer from space than standing on it" → pin 7.
C09 440.18–524.26 Point Nemo: the globe spins past every pin (silent recap) to the empty Pacific → the «؟» pin becomes Nemo →
farthest from any land, 4 km deep → 2,688 km → more than 1.5× Riyadh–Cairo → «نيمو… ولا أحد» → ★ the twist: the ISS at
400 km = Riyadh–Dammam → nearest humans above your head → closer to space than to any human → the spacecraft cemetery since
the seventies, hundreds on the seabed → the last one: the ISS itself → ★ the same station ends here.
C10 524.26–551.32 thesis + CTA: fire that won't die, water without life, whales in the desert (the tablets fly past) → maybe
the strangest place shows how small we are → "your nearest neighbours may be in the sky" (the raft, the ISS overhead, pull
up to the whole globe with 8 pins) → CtaShot (like/subscribe) → «في أمان الله» — the video ends on the CtaShot.

## Sound
No music. Kit sounds + story cues: car on gravel, wind (C02) · rig machinery, ground collapse rumble, gas hiss, fire roar,
crowd murmur (C03) · camera shutter, water lap, flamingo calls, hyena growl (C04) · waves, knife cut, drip (C05) · bubbling,
sizzle (C06) · underwater ambience, whale call, car pass (C07) · wind, radio beep (C08) · ocean waves, ISS shimmer, re-entry
whoosh, splash (C09) · soft wind, warm shimmer (C10).
