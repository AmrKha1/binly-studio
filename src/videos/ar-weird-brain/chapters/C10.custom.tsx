// Custom shots for C10 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
import React from 'react';
import {GlowText, NightSky} from '../../../kit/night';

// S1 — PLACEHOLDER (custom shot, not built yet): BOARD (title): continues C09's board — focus [{at 574.32, n 9, zoom 1.3}], the camera travels from socket 8 to socket 9 (0.6 s); socket 9 gl
export const S1: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C10-S1" />
    <GlowText text={"BOARD (title): continues C09's board — f"} x={960} y={540} size={56} id="pht-C10-S1" />
  </>
);

// S2 — PLACEHOLDER (custom shot, not built yet): OUTSIDE. PlateWorld natural bg/bedroom-2am.jpg (slow push toward the bed) + PlateFx dust in the moonlight. YouPerson lies in bed (lie). 575.
export const S2: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C10-S2" />
    <GlowText text={"OUTSIDE. PlateWorld natural bg/bedroom-2"} x={960} y={540} size={56} id="pht-C10-S2" />
  </>
);

// S3 — PLACEHOLDER (custom shot, not built yet): THE 2 AM DOCUMENTARY — MemoryReel projector mode: the room goes black; YouPerson's silhouette in bed in the foreground bottom-left (blanket 
export const S3: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C10-S3" />
    <GlowText text={"THE 2 AM DOCUMENTARY — MemoryReel projec"} x={960} y={540} size={56} id="pht-C10-S3" />
  </>
);

// S4 — PLACEHOLDER (custom shot, not built yet): Same projector — the next episode slides onto the screen (film-strip move, swish): a drawn shop counter (till, shelves); 587.30 «الكاشير» th
export const S4: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C10-S4" />
    <GlowText text={"Same projector — the next episode slides"} x={960} y={540} size={56} id="pht-C10-S4" />
  </>
);

// S5 — PLACEHOLDER (custom shot, not built yet): Back in the bedroom (bg/bedroom-2am.jpg, closer on the bed): 590.40 «وتتقلب» he TOSSES (lie + toss 0→1 590.40–591.40, back 591.40–592.20, bl
export const S5: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C10-S5" />
    <GlowText text={"Back in the bedroom (bg/bedroom-2am.jpg,"} x={960} y={540} size={56} id="pht-C10-S5" />
  </>
);

// S6 — PLACEHOLDER (custom shot, not built yet): INSIDE: HeadPortal at 597.18 (dur 0.9) into the blanket lump's head → MindWorld (tone teal, DAY): a glowing ROAD of neurons running to the h
export const S6: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C10-S6" />
    <GlowText text={"INSIDE: HeadPortal at 597.18 (dur 0.9) i"} x={960} y={540} size={56} id="pht-C10-S6" />
  </>
);

// S7 — PLACEHOLDER (custom shot, not built yet): Same road, closer: 602.40 «والذكريات» small RED glowing memory cards (the «ماما» classroom, the cashier) pop up at the roadside, trying to m
export const S7: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C10-S7" />
    <GlowText text={"Same road, closer: 602.40 «والذكريات» sm"} x={960} y={540} size={56} id="pht-C10-S7" />
  </>
);

// S8 — PLACEHOLDER (custom shot, not built yet): ScienceWorld (navy) + HoloRing: Eus van Someren (man + labcoat, headphones around his neck = his detail, cyan rim) pops in (x≈1200); 609.55 
export const S8: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C10-S8" />
    <GlowText text={"ScienceWorld (navy) + HoloRing: Eus van "} x={960} y={540} size={56} id="pht-C10-S8" />
  </>
);

// S9 — PLACEHOLDER (custom shot, not built yet): PlateWorld natural bg/sleep-lab.jpg (slow pan) + PlateFx dust. 612.40 «متطوعين» two volunteers (man + woman, cyan rim) pop in at the mic sta
export const S9: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C10-S9" />
    <GlowText text={"PlateWorld natural bg/sleep-lab.jpg (slo"} x={960} y={540} size={56} id="pht-C10-S9" />
  </>
);

// S10 — PLACEHOLDER (custom shot, not built yet): Night-blue lab corner: a volunteer asleep in the lab bed (side view, calm); a red SHAME tube (NGauge-style, h≈360) beside him, full red. 621
export const S10: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C10-S10" />
    <GlowText text={"Night-blue lab corner: a volunteer aslee"} x={960} y={540} size={56} id="pht-C10-S10" />
  </>
);

// S11 — PLACEHOLDER (custom shot, not built yet): INSIDE: HeadPortal (626.44, dur 0.9) into the sleeper's head → MindWorld tone blue (navy). 626.90 «مرحلة» a glowing sleep-stage wave (hypnog
export const S11: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C10-S11" />
    <GlowText text={"INSIDE: HeadPortal (626.44, dur 0.9) int"} x={960} y={540} size={56} id="pht-C10-S11" />
  </>
);

// S12 — PLACEHOLDER (custom shot, not built yet): The camera glides along the wave into the cyan REM segment: the WASHING MACHINE (art washing-machine, HeroObject h≈470, x≈1060, glow #5AD0FF
export const S12: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C10-S12" />
    <GlowText text={"The camera glides along the wave into th"} x={960} y={540} size={56} id="pht-C10-S12" />
  </>
);

// S13 — PLACEHOLDER (custom shot, not built yet): ★ SIGNATURE — THE WASH (see brief). Close on the machine: 635.00 the «ماما» memory card (the S3 classroom picture, gold frame) with a RED FL
export const S13: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C10-S13" />
    <GlowText text={"★ SIGNATURE — THE WASH (see brief). Clos"} x={960} y={540} size={56} id="pht-C10-S13" />
  </>
);

// S14 — PLACEHOLDER (custom shot, not built yet): Same machine, wider: a second card (the cashier, red flame) goes in, the drum turns, a cycle bar on the panel fills; 641.50 «متقطع» an alarm
export const S14: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C10-S14" />
    <GlowText text={"Same machine, wider: a second card (the "} x={960} y={540} size={56} id="pht-C10-S14" />
  </>
);

// S15 — PLACEHOLDER (custom shot, not built yet): OUTSIDE PUNCHLINE: HeadPortal reverse (646.04, 0.8 s): the mind shrinks back — YouPerson asleep peacefully in bg/bedroom-2am.jpg (calm moonl
export const S15: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C10-S15" />
    <GlowText text={"OUTSIDE PUNCHLINE: HeadPortal reverse (6"} x={960} y={540} size={56} id="pht-C10-S15" />
  </>
);

// S16 — PLACEHOLDER (custom shot, not built yet): BOARD (socket 9): BrainBoard focus [{at 650.18, n 9, zoom 1.5}]. 650.10 «والحل العلمي» socket 9 glows; 652.30 «يطاردك» a small red flaming m
export const S16: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C10-S16" />
    <GlowText text={"BOARD (socket 9): BrainBoard focus [{at "} x={960} y={540} size={56} id="pht-C10-S16" />
  </>
);
