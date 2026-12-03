// Custom shots for C05 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
import React from 'react';
import {GlowText, NightSky} from '../../../kit/night';

// S1 — PLACEHOLDER (custom shot, not built yet): BOARD (title, continues C04's board camera): BrainBoard (board.json — #1–#3 snapped with red tags). brainCamT focus n=4 at 221.50 (eased tra
export const S1: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S1" />
    <GlowText text={"BOARD (title, continues C04's board came"} x={960} y={540} size={56} id="pht-C05-S1" />
  </>
);

// S2 — PLACEHOLDER (custom shot, not built yet): PlateWorld natural bg/study-table.jpg (slow push 1.0 → 1.06) + PlateFx dust (warm, sparse). YouPerson sit at the long table (x≈820), reading
export const S2: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S2" />
    <GlowText text={"PlateWorld natural bg/study-table.jpg (s"} x={960} y={540} size={56} id="pht-C05-S2" />
  </>
);

// S3 — PLACEHOLDER (custom shot, not built yet): same study-table plate, WIDE (the light a touch warmer — another day). 230.92 «وأحياناً» he is reading again; 231.60 «تكتشف» he slaps his po
export const S3: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S3" />
    <GlowText text={"same study-table plate, WIDE (the light "} x={960} y={540} size={56} id="pht-C05-S3" />
  </>
);

// S4 — PLACEHOLDER (custom shot, not built yet): same plate, the camera PULLS BACK to the whole long table (s 1.10 → 0.95): students at the tables (StoryCrowd seated rows, cyan rim) fade in
export const S4: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S4" />
    <GlowText text={"same plate, the camera PULLS BACK to the"} x={960} y={540} size={56} id="pht-C05-S4" />
  </>
);

// S5 — PLACEHOLDER (custom shot, not built yet): dark blue panel: MassGrid 10 × 10 small faceless student heads (cyan rim, grey fill, w≈900, x≈1050). 238.53 «و89%» CountNumber 89 with «%» (
export const S5: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S5" />
    <GlowText text={"dark blue panel: MassGrid 10 × 10 small "} x={960} y={540} size={56} id="pht-C05-S5" />
  </>
);

// S6 — PLACEHOLDER (custom shot, not built yet): drawn HOSPITAL corridor (ScienceWorld clean teal-white grade, a few doors, a soft ceiling light row). 242.10 «والطبيب» the doctor (StoryPers
export const S6: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S6" />
    <GlowText text={"drawn HOSPITAL corridor (ScienceWorld cl"} x={960} y={540} size={56} id="pht-C05-S6" />
  </>
);

// S7 — PLACEHOLDER (custom shot, not built yet): REVEAL: the struck «متلازمة» card is carried to centre top (carry) on a dark blue stage with blue Rays (tone cyan). NEAR-SILENCE 248.90–249.
export const S7: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S7" />
    <GlowText text={"REVEAL: the struck «متلازمة» card is car"} x={960} y={540} size={56} id="pht-C05-S7" />
  </>
);

// S8 — PLACEHOLDER (custom shot, not built yet): the DIVE: YouPerson close (waist-up, head y≈360) on a blue phone-glow BOKEH (code, no plate). 252.56 «التفسير» his head rim glows. 253.18 «ا
export const S8: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S8" />
    <GlowText text={"the DIVE: YouPerson close (waist-up, hea"} x={960} y={540} size={56} id="pht-C05-S8" />
  </>
);

// S9 — PLACEHOLDER (custom shot, not built yet): SignalGate kind 'trash' (x 960, y 560): a RIVER of tiny glowing chips flows right → the gate. 255.06 «آلاف» the rate jumps (hundreds of chip
export const S9: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S9" />
    <GlowText text={"SignalGate kind 'trash' (x 960, y 560): "} x={960} y={540} size={56} id="pht-C05-S9" />
  </>
);

// S10 — PLACEHOLDER (custom shot, not built yet): same gate, medium. 263.30 «يتعلم» a blue PHONE-buzz chip arrives and a gold envelope pops out of it (ding); the gate's lamp turns amber — 'i
export const S10: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S10" />
    <GlowText text={"same gate, medium. 263.30 «يتعلم» a blue"} x={960} y={540} size={56} id="pht-C05-S10" />
  </>
);

// S11 — PLACEHOLDER (custom shot, not built yet): close on the nervous guard (waist-up). 270.28 «بدل ما يفوّت» a thought bubble over him: a gold envelope sneaking past the gate behind his ba
export const S11: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S11" />
    <GlowText text={"close on the nervous guard (waist-up). 2"} x={960} y={540} size={56} id="pht-C05-S11" />
  </>
);

// S12 — PLACEHOLDER (custom shot, not built yet): HeadPortal reverse at 273.14 → YouPerson close at the table edge (drawn wooden table edge in front, blue phone-glow bokeh behind — no plate)
export const S12: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S12" />
    <GlowText text={"HeadPortal reverse at 273.14 → YouPerson"} x={960} y={540} size={56} id="pht-C05-S12" />
  </>
);

// S13 — PLACEHOLDER (custom shot, not built yet): BOARD (return): BrainBoard, brainCamT focus n=4. Item 4 at 276.30 «داخل»: the smartphone icon (art) flies from the brain and SNAPS into sock
export const S13: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C05-S13" />
    <GlowText text={"BOARD (return): BrainBoard, brainCamT fo"} x={960} y={540} size={56} id="pht-C05-S13" />
  </>
);
