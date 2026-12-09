// Custom shots for C02 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
import React from 'react';
import {GlowText, NightSky} from '../../../kit/night';

// S1 — PLACEHOLDER (custom shot, not built yet): BOARD (title, continues C01's camera on socket 1): BoardStage {...board}, focus n 1 (zoom ≈1.25 so socket 1 sits right of centre, clear of t
export const S1: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S1" />
    <GlowText text={"BOARD (title, continues C01's camera on "} x={960} y={540} size={56} id="pht-C02-S1" />
  </>
);

// S2 — PLACEHOLDER (custom shot, not built yet): PLATE OPENER (2.45 s): PlateWorld look natural bg/living-room-door.jpg (Remotion <Img>), slow push 1.0 → 1.06 toward the open kitchen doorwa
export const S2: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S2" />
    <GlowText text={"PLATE OPENER (2.45 s): PlateWorld look n"} x={960} y={540} size={56} id="pht-C02-S2" />
  </>
);

// S3 — PLACEHOLDER (custom shot, not built yet): THE DOLLHOUSE (BUILT, the chapter's home set — reused S3–S9, S16, S24): a cut-away house seen from the front, two rooms side by side on one 
export const S3: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S3" />
    <GlowText text={"THE DOLLHOUSE (BUILT, the chapter's home"} x={960} y={540} size={56} id="pht-C02-S3" />
  </>
);

// S4 — PLACEHOLDER (custom shot, not built yet): the dollhouse KITCHEN half (camera settled left, medium). 36.45 «وتوقف» he FREEZES mid-step (the drift stops 0.3 s). 37.40 «الثلاجة» his hea
export const S4: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S4" />
    <GlowText text={"the dollhouse KITCHEN half (camera settl"} x={960} y={540} size={56} id="pht-C02-S4" />
  </>
);

// S5 — PLACEHOLDER (custom shot, not built yet): close (waist-up) in the kitchen, the three «؟» still glowing behind him. 40.80 «وش جيت» Bubble (64) «وش جيت أسوي هنا أصلاً؟» grows out of hi
export const S5: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S5" />
    <GlowText text={"close (waist-up) in the kitchen, the thr"} x={960} y={540} size={56} id="pht-C02-S5" />
  </>
);

// S6 — PLACEHOLDER (custom shot, not built yet): the dollhouse LIVING ROOM half. 43.45 «تجلس» he drops onto the sofa (thump, cushion squash). 44.30 «وبعد ثانيتين» a round stopwatch (gold ri
export const S6: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S6" />
    <GlowText text={"the dollhouse LIVING ROOM half. 43.45 «ت"} x={960} y={540} size={56} id="pht-C02-S6" />
  </>
);

// S7 — PLACEHOLDER (custom shot, not built yet): THE CHARGER — the bubble fills the frame: gold Rays + RevealRing. 46.40 «الشاحن» (measured onset 46.54) the phone-charger HeroObject (art, h
export const S7: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S7" />
    <GlowText text={"THE CHARGER — the bubble fills the frame"} x={960} y={540} size={56} id="pht-C02-S7" />
  </>
);

// S8 — PLACEHOLDER (custom shot, not built yet): back in the dollhouse living room: he sits slumped on the sofa, charger in hand. 47.60 «العلماء» a scientist (StoryPerson scientist, labcoat
export const S8: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S8" />
    <GlowText text={"back in the dollhouse living room: he si"} x={960} y={540} size={56} id="pht-C02-S8" />
  </>
);

// S9 — PLACEHOLDER (custom shot, not built yet): THE JOKE — camera WHIPS to the middle wall (camAt 0.25 s): the wooden DOOR in a hard red spotlight (Spotlight red). WordPop (size 140, y≈170
export const S9: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S9" />
    <GlowText text={"THE JOKE — camera WHIPS to the middle wa"} x={960} y={540} size={56} id="pht-C02-S9" />
  </>
);

// S10 — PLACEHOLDER (custom shot, not built yet): THE SCIENTIST — BUILT university office/lab: LabWorld (beige-violet light lab) + a desk with a desk-lamp (art; fallback drawn brass lamp) an
export const S10: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S10" />
    <GlowText text={"THE SCIENTIST — BUILT university office/"} x={960} y={540} size={56} id="pht-C02-S10" />
  </>
);

// S11 — PLACEHOLDER (custom shot, not built yet): THE EXPERIMENT SET (BUILT): a cut-away row of 3 small rooms (cyan-rimmed walls, plank floors, a doorway between each), Radvansky at the righ
export const S11: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S11" />
    <GlowText text={"THE EXPERIMENT SET (BUILT): a cut-away r"} x={960} y={540} size={56} id="pht-C02-S11" />
  </>
);

// S12 — PLACEHOLDER (custom shot, not built yet): SPLIT with a gold vertical seam (draws down 58.00). RIGHT 58.70 «واقع افتراضي»: a volunteer wearing the vr-headset (art) walks through a glo
export const S12: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S12" />
    <GlowText text={"SPLIT with a gold vertical seam (draws d"} x={960} y={540} size={56} id="pht-C02-S12" />
  </>
);

// S13 — PLACEHOLDER (custom shot, not built yet): close: a volunteer (StoryPerson woman, hijab, cyan rim, h≈560) in a doorway carrying a small closed box; Radvansky leans in from the right e
export const S13: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S13" />
    <GlowText text={"close: a volunteer (StoryPerson woman, h"} x={960} y={540} size={56} id="pht-C02-S13" />
  </>
);

// S14 — PLACEHOLDER (custom shot, not built yet): THE RESULT, on people — two corridors of EXACTLY the same length stacked (dark violet stage): TOP corridor has a wooden door in the middle; 
export const S14: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S14" />
    <GlowText text={"THE RESULT, on people — two corridors of"} x={960} y={540} size={56} id="pht-C02-S14" />
  </>
);

// S15 — PLACEHOLDER (custom shot, not built yet): same stage, the camera glides down to the BOTTOM corridor (camAt 0.5 s). 67.10 «يمشي نفس المسافة» the bottom volunteer walks the same length
export const S15: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S15" />
    <GlowText text={"same stage, the camera glides down to th"} x={960} y={540} size={56} id="pht-C02-S15" />
  </>
);

// S16 — PLACEHOLDER (custom shot, not built yet): OUTSIDE → IN: the dollhouse kitchen, YouPerson close scratching his head. 70.06 «ليش؟» a gold «؟» pops. 70.85 «لأن» HeadPortal (at 70.85, du
export const S16: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S16" />
    <GlowText text={"OUTSIDE → IN: the dollhouse kitchen, You"} x={960} y={540} size={56} id="pht-C02-S16" />
  </>
);

// S17 — PLACEHOLDER (custom shot, not built yet): inside the MindWorld: 73.82 «يقطّعه» snip! snip! — the strip is cut (scissor flash + snip ×2) and the pieces become glossy EPISODE screens o
export const S17: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S17" />
    <GlowText text={"inside the MindWorld: 73.82 «يقطّعه» sni"} x={960} y={540} size={56} id="pht-C02-S17" />
  </>
);

// S18 — PLACEHOLDER (custom shot, not built yet): ★ SIGNATURE (brief). The camera pushes into the «الصالة» episode (fills ~70 % of the frame, gold rim, film strip below); inside: the dollhou
export const S18: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S18" />
    <GlowText text={"★ SIGNATURE (brief). The camera pushes i"} x={960} y={540} size={56} id="pht-C02-S18" />
  </>
);

// S19 — PLACEHOLDER (custom shot, not built yet): THE ARCHIVE — the camera pulls back. 81.65 «القديمة» the shut «الصالة» episode shrinks to a card, his charger thought bubble still glowing i
export const S19: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S19" />
    <GlowText text={"THE ARCHIVE — the camera pulls back. 81."} x={960} y={540} size={56} id="pht-C02-S19" />
  </>
);

// S20 — PLACEHOLDER (custom shot, not built yet): 86.06 «وفكرتك؟» in the «المطبخ» episode a gold «؟» bubble pops over him. 86.90 «انحفظت» the camera glides left (move() 0.6 s) to the cabinet
export const S20: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S20" />
    <GlowText text={"86.06 «وفكرتك؟» in the «المطبخ» episode "} x={960} y={540} size={56} id="pht-C02-S20" />
  </>
);

// S21 — PLACEHOLDER (custom shot, not built yet): A SECOND STUDY — BUILT quiet lab (LabWorld, teal light): a volunteer (StoryPerson man, cyan rim, h≈440) already seated on a chair at right (
export const S21: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S21" />
    <GlowText text={"A SECOND STUDY — BUILT quiet lab (LabWor"} x={960} y={540} size={56} id="pht-C02-S21" />
  </>
);

// S22 — PLACEHOLDER (custom shot, not built yet): the thought line blooms into a big soft cloud above him (gold rim). 91.90 «تتخيل نفسك» a GHOST copy of him (dashed white outline, translucen
export const S22: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S22" />
    <GlowText text={"the thought line blooms into a big soft "} x={960} y={540} size={56} id="pht-C02-S22" />
  </>
);

// S23 — PLACEHOLDER (custom shot, not built yet): INSIDE the mind (MindWorld violet): 95.40 «يعني» three dashed imaginary doors float in. 96.30 «الأبواب» they glow amber. 96.95 «خيالك» a row
export const S23: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S23" />
    <GlowText text={"INSIDE the mind (MindWorld violet): 95.4"} x={960} y={540} size={56} id="pht-C02-S23" />
  </>
);

// S24 — PLACEHOLDER (custom shot, not built yet): BACK OUT: HeadPortal reverse (at 98.35, dur 0.9) — the mind shrinks into his head and we are in the dollhouse KITCHEN, he stands in the door
export const S24: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S24" />
    <GlowText text={"BACK OUT: HeadPortal reverse (at 98.35, "} x={960} y={540} size={56} id="pht-C02-S24" />
  </>
);

// S25 — PLACEHOLDER (custom shot, not built yet): BACK TO THE BOARD — carry: the open-door icon and the red tag fly from his head onto the BoardStage (focus n 1, zoom 1.3). Item 1 at 102.95:
export const S25: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C02-S25" />
    <GlowText text={"BACK TO THE BOARD — carry: the open-door"} x={960} y={540} size={56} id="pht-C02-S25" />
  </>
);
