// Custom shots for C02 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
import React from 'react';
import {GlowText, NightSky} from '../../../kit/night';

// S1 — PLACEHOLDER (custom shot, not built yet): BOARD — the title: NightSky + GridFloor wide + BrainBoard, the camera on socket 1 (RIGHT end, zoom 1.35, as C01 left it). ≈33.48 «تأثير» soc
export const S1: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S1" />
    <GlowText text={"BOARD — the title: NightSky + GridFloor "} x={960} y={540} size={56} id="pht-C02-S1" />
  </>
);

// S2 — PLACEHOLDER (custom shot, not built yet): PlateWorld natural bg/living-room-door.jpg (warm evening living room, the doorway to the kitchen on the right) + PlateFx dust (soft motes), 
export const S2: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S2" />
    <GlowText text={"PlateWorld natural bg/living-room-door.j"} x={960} y={540} size={56} id="pht-C02-S2" />
  </>
);

// S3 — PLACEHOLDER (custom shot, not built yet): PlateWorld natural bg/kitchen-inside.jpg (fridge left, drawers centre, ceiling lamp) + soft fridge-hum ambience. YouPerson just inside (h≈52
export const S3: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S3" />
    <GlowText text={"PlateWorld natural bg/kitchen-inside.jpg"} x={960} y={540} size={56} id="pht-C02-S3" />
  </>
);

// S4 — PLACEHOLDER (custom shot, not built yet): back on bg/living-room-door.jpg: ≈45.29 «ترجع للصالة» he walks back in through the doorway (walk, right → left); ≈45.95 «مقهور» a small dark
export const S4: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S4" />
    <GlowText text={"back on bg/living-room-door.jpg: ≈45.29 "} x={960} y={540} size={56} id="pht-C02-S4" />
  </>
);

// S5 — PLACEHOLDER (custom shot, not built yet): dark teal lab stage (ScienceWorld + HoloRing). A scientist (StoryPerson scientist, labcoat, glasses, cyan rim, h≈440) rises at x≈1250, three
export const S5: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S5" />
    <GlowText text={"dark teal lab stage (ScienceWorld + Holo"} x={960} y={540} size={56} id="pht-C02-S5" />
  </>
);

// S6 — PLACEHOLDER (custom shot, not built yet): THE JOKE SLAM — amber Rays: the open-door (art, h≈540, glow #FFB547) SLAMS into the centre under the flash (thump + boom); the scientist (sm
export const S6: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S6" />
    <GlowText text={"THE JOKE SLAM — amber Rays: the open-doo"} x={960} y={540} size={56} id="pht-C02-S6" />
  </>
);

// S7 — PLACEHOLDER (custom shot, not built yet): THE SCIENTIST — dark violet stage, a Spotlight from above. Gabriel Radvansky = StoryPerson scientist (labcoat, glasses, cyan rim, h≈480, x≈1
export const S7: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S7" />
    <GlowText text={"THE SCIENTIST — dark violet stage, a Spo"} x={960} y={540} size={56} id="pht-C02-S7" />
  </>
);

// S8 — PLACEHOLDER (custom shot, not built yet): THE EXPERIMENT — ≈57.75 «سوى تجارب» the camera pulls back from him: a glowing top-down floor plan (cyan DashedFrame rooms, 4 rooms linked by
export const S8: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S8" />
    <GlowText text={"THE EXPERIMENT — ≈57.75 «سوى تجارب» the "} x={960} y={540} size={56} id="pht-C02-S8" />
  </>
);

// S9 — PLACEHOLDER (custom shot, not built yet): close on a volunteer (StoryPerson woman, cyan rim, h≈560) in a doorway carrying a small closed box; ≈64.40 «فجأة» a red quiz bell rings over
export const S9: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S9" />
    <GlowText text={"close on a volunteer (StoryPerson woman,"} x={960} y={540} size={56} id="pht-C02-S9" />
  </>
);

// S10 — PLACEHOLDER (custom shot, not built yet): THE RESULT — dark violet stage, two lanes of EXACTLY the same length stacked: TOP lane has a door in the middle, BOTTOM lane is one long roo
export const S10: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S10" />
    <GlowText text={"THE RESULT — dark violet stage, two lane"} x={960} y={540} size={56} id="pht-C02-S10" />
  </>
);

// S11 — PLACEHOLDER (custom shot, not built yet): OUTSIDE → IN: bg/kitchen-inside.jpg, close on YouPerson scratching his head; ≈72.50 «ليش؟» a gold «؟» pops; ≈72.85 HeadPortal (at 72.85, dur
export const S11: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S11" />
    <GlowText text={"OUTSIDE → IN: bg/kitchen-inside.jpg, clo"} x={960} y={540} size={56} id="pht-C02-S11" />
  </>
);

// S12 — PLACEHOLDER (custom shot, not built yet): inside the MindWorld: ≈76.45 «يقطّعه» snip! snip! — the long strip is cut (scissor flash + snip ×2) and the pieces become glossy EPISODE scr
export const S12: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S12" />
    <GlowText text={"inside the MindWorld: ≈76.45 «يقطّعه» sn"} x={960} y={540} size={56} id="pht-C02-S12" />
  </>
);

// S13 — PLACEHOLDER (custom shot, not built yet): ★ SIGNATURE (brief). The camera pushes into the «الصالة» episode (fills ~70 % of the frame, gold rim, film-strip edge below): inside, YouPer
export const S13: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S13" />
    <GlowText text={"★ SIGNATURE (brief). The camera pushes i"} x={960} y={540} size={56} id="pht-C02-S13" />
  </>
);

// S14 — PLACEHOLDER (custom shot, not built yet): THE ARCHIVE (continues the ★) — the camera pulls back: the shut «الصالة» episode shrinks to a card, his thought bubble with the charger icon
export const S14: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S14" />
    <GlowText text={"THE ARCHIVE (continues the ★) — the came"} x={960} y={540} size={56} id="pht-C02-S14" />
  </>
);

// S15 — PLACEHOLDER (custom shot, not built yet): ≈89.00 «وفكرتك؟» in the «المطبخ» episode a gold «؟» bubble pops over him; ≈89.90 «انحفظت» the camera glides left (move() 0.6 s) to the cabin
export const S15: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S15" />
    <GlowText text={"≈89.00 «وفكرتك؟» in the «المطبخ» episode"} x={960} y={540} size={56} id="pht-C02-S15" />
  </>
);

// S16 — PLACEHOLDER (custom shot, not built yet): OUT to a second study — dark teal lab (ScienceWorld). ≈91.74 «والأغرب» near-silence half a second (the hum drops), then a soft riser-less sh
export const S16: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S16" />
    <GlowText text={"OUT to a second study — dark teal lab (S"} x={960} y={540} size={56} id="pht-C02-S16" />
  </>
);

// S17 — PLACEHOLDER (custom shot, not built yet): the thought line blooms into a big soft cloud above him (gold rim): ≈95.45 «تتخيل نفسك» a GHOST copy of him (dashed white outline, transluce
export const S17: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S17" />
    <GlowText text={"the thought line blooms into a big soft "} x={960} y={540} size={56} id="pht-C02-S17" />
  </>
);

// S18 — PLACEHOLDER (custom shot, not built yet): INSIDE (MindWorld violet): ≈99.00 «حتى الأبواب» three dashed imaginary doors float in the mind (drift); ≈99.90 «اللي في خيالك» a row of memo
export const S18: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S18" />
    <GlowText text={"INSIDE (MindWorld violet): ≈99.00 «حتى ا"} x={960} y={540} size={56} id="pht-C02-S18" />
  </>
);

// S19 — PLACEHOLDER (custom shot, not built yet): BACK OUT: HeadPortal reverse (at 102.44, dur 0.9) — the mind shrinks back into his head and we are in bg/kitchen-inside.jpg, YouPerson in th
export const S19: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S19" />
    <GlowText text={"BACK OUT: HeadPortal reverse (at 102.44,"} x={960} y={540} size={56} id="pht-C02-S19" />
  </>
);

// S20 — PLACEHOLDER (custom shot, not built yet): BACK TO THE BOARD — match with carry: the open-door icon and the red tag fly from his head onto the BrainBoard (camera on socket 1, zoom 1.3
export const S20: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S20" />
    <GlowText text={"BACK TO THE BOARD — match with carry: th"} x={960} y={540} size={56} id="pht-C02-S20" />
  </>
);
