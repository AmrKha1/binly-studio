// Custom shots for C05 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
import React from 'react';
import {GlowText, NightSky} from '../../../kit/night';

// S1 — PLACEHOLDER (custom shot, not built yet): BOARD (title, continues C04's board camera): <BoardStage> with board.json (sockets 1–3 snapped + red tags, #10 padlocked). titleAt 217.26: s
export const S1: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S1" />
    <GlowText text={"BOARD (title, continues C04's board came"} x={960} y={540} size={56} id="pht-C05-S1" />
  </>
);

// S2 — PLACEHOLDER (custom shot, not built yet): THE NIGHT LIBRARY (BUILT — the chapter's one outside world, reused by S3–S6 and S14 with one continuous camera): RoomWorld (warm wall, no su
export const S2: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S2" />
    <GlowText text={"THE NIGHT LIBRARY (BUILT — the chapter's"} x={960} y={540} size={56} id="pht-C05-S2" />
  </>
);

// S3 — PLACEHOLDER (custom shot, not built yet): same library, one camera: OVER THE SHOULDER (his back-left shoulder + head dark in the left foreground, x≈420). FIRST FRAME: the phone alrea
export const S3: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S3" />
    <GlowText text={"same library, one camera: OVER THE SHOUL"} x={960} y={540} size={56} id="pht-C05-S3" />
  </>
);

// S4 — PLACEHOLDER (custom shot, not built yet): same library, WIDE (the lamps a touch warmer — another night; a small moon icon passes the high window strip). FIRST FRAME: YOU reading at t
export const S4: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S4" />
    <GlowText text={"same library, WIDE (the lamps a touch wa"} x={960} y={540} size={56} id="pht-C05-S4" />
  </>
);

// S5 — PLACEHOLDER (custom shot, not built yet): the camera PULLS BACK and rises (s 1.0 → 0.85, ease.inOut 0.9 s): the library is a big READING HALL — 4 long tables under lamp pools, studen
export const S5: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S5" />
    <GlowText text={"the camera PULLS BACK and rises (s 1.0 →"} x={960} y={540} size={56} id="pht-C05-S5" />
  </>
);

// S6 — PLACEHOLDER (custom shot, not built yet): the RESULT ON PEOPLE (not a grid): the camera turns to a LECTURE HALL's curved tiers seen from the front — 10 curved rows of 10 seated stude
export const S6: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S6" />
    <GlowText text={"the RESULT ON PEOPLE (not a grid): the c"} x={960} y={540} size={56} id="pht-C05-S6" />
  </>
);

// S7 — PLACEHOLDER (custom shot, not built yet): HOSPITAL (BUILT): LabWorld (clean light) as a hospital corridor — a row of ceiling lights, 2 doors with small round windows, a nurses' stati
export const S7: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S7" />
    <GlowText text={"HOSPITAL (BUILT): LabWorld (clean light)"} x={960} y={540} size={56} id="pht-C05-S7" />
  </>
);

// S8 — PLACEHOLDER (custom shot, not built yet): THE REVEAL: the struck «متلازمة» card is carried (carry) to centre-right top on a dark blue stage with blue Rays (tone cyan, x≈1150). FIRST 
export const S8: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S8" />
    <GlowText text={"THE REVEAL: the struck «متلازمة» card is"} x={960} y={540} size={56} id="pht-C05-S8" />
  </>
);

// S9 — PLACEHOLDER (custom shot, not built yet): the DIVE through the head-window: YouPerson close (waist-up, head y≈380, x≈820) at the library table, amber lamp bokeh behind (S2's world). 
export const S9: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S9" />
    <GlowText text={"the DIVE through the head-window: YouPer"} x={960} y={540} size={56} id="pht-C05-S9" />
  </>
);

// S10 — PLACEHOLDER (custom shot, not built yet): INSIDE (continues the portal camera): MindWorld blue + SignalGate kind 'trash' (x 960, y 560): a RIVER of tiny glowing chips flows right → t
export const S10: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S10" />
    <GlowText text={"INSIDE (continues the portal camera): Mi"} x={960} y={540} size={56} id="pht-C05-S10" />
  </>
);

// S11 — PLACEHOLDER (custom shot, not built yet): same gate, medium (camera eases in 0.8 s). FIRST FRAME: the three named chips still enlarged at the gate. 259.65 «يرميها» they and the strea
export const S11: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S11" />
    <GlowText text={"same gate, medium (camera eases in 0.8 s"} x={960} y={540} size={56} id="pht-C05-S11" />
  </>
);

// S12 — PLACEHOLDER (custom shot, not built yet): ★ SIGNATURE (brief). SignalGate kind 'guard' (x 960, y 560). FIRST FRAME: the gate with the amber lamp. 263.60 «يتحول» the gate's posts fold
export const S12: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S12" />
    <GlowText text={"★ SIGNATURE (brief). SignalGate kind 'gu"} x={960} y={540} size={56} id="pht-C05-S12" />
  </>
);

// S13 — PLACEHOLDER (custom shot, not built yet): close on the nervous guard (waist-up, x≈1150), red light fading. FIRST FRAME: him panting by the siren. 268.70 «بدل ما يفوّت» a thought bubb
export const S13: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S13" />
    <GlowText text={"close on the nervous guard (waist-up, x≈"} x={960} y={540} size={56} id="pht-C05-S13" />
  </>
);

// S14 — PLACEHOLDER (custom shot, not built yet): HeadPortal reverse at 271.55 (the mind shrinks into the head-window, the window into his head) → YouPerson close at the library table edge (
export const S14: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S14" />
    <GlowText text={"HeadPortal reverse at 271.55 (the mind s"} x={960} y={540} size={56} id="pht-C05-S14" />
  </>
);

// S15 — PLACEHOLDER (custom shot, not built yet): BOARD (return): <BoardStage> board.json, focus n=4. Item 4 at 275.30 «داخل جلدك»: the smartphone icon (art) flies from the brain and SNAPS i
export const S15: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S15" />
    <GlowText text={"BOARD (return): <BoardStage> board.json,"} x={960} y={540} size={56} id="pht-C05-S15" />
  </>
);
