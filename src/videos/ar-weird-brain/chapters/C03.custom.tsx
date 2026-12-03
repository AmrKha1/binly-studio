// Custom shots for C03 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
import React from 'react';
import {GlowText, NightSky} from '../../../kit/night';

// S1 — PLACEHOLDER (custom shot, not built yet): BOARD (title): NightSky + GridFloor wide + BrainBoard (board.json — #1 already snapped with its red tag, #10 padlocked, the rest ghost «؟»).
export const S1: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S1" />
    <GlowText text={"BOARD (title): NightSky + GridFloor wide"} x={960} y={540} size={56} id="pht-C03-S1" />
  </>
);

// S2 — PLACEHOLDER (custom shot, not built yet): PlateWorld natural bg/cafe-evening.jpg (slow push 1.0 → 1.08, pan slightly R → L) + PlateFx dust (light, warm). At the round table: YouPerso
export const S2: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S2" />
    <GlowText text={"PlateWorld natural bg/cafe-evening.jpg ("} x={960} y={540} size={56} id="pht-C03-S2" />
  </>
);

// S3 — PLACEHOLDER (custom shot, not built yet): same cafe plate, PUSH IN on YouPerson (waist-up, x≈900); the friend soft at the right edge waiting (a tiny «…» bubble 118.0). 115.88 «الاسم 
export const S3: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S3" />
    <GlowText text={"same cafe plate, PUSH IN on YouPerson (w"} x={960} y={540} size={56} id="pht-C03-S3" />
  </>
);

// S4 — PLACEHOLDER (custom shot, not built yet): REVEAL: teal Rays (tone cyan, slow spin) + MindWorld-teal haze. 121.76 «علم النفس» white NPill «علم النفس» (48) drops at the top (y≈160). 12
export const S4: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S4" />
    <GlowText text={"REVEAL: teal Rays (tone cyan, slow spin)"} x={960} y={540} size={56} id="pht-C03-S4" />
  </>
);

// S5 — PLACEHOLDER (custom shot, not built yet): same teal stage, the camera slides LEFT: the bubble-«س» hero slides to the right edge (move, 0.6 s) and calms (glow steadies). 125.44 «بداية
export const S5: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S5" />
    <GlowText text={"same teal stage, the camera slides LEFT:"} x={960} y={540} size={56} id="pht-C03-S5" />
  </>
);

// S6 — PLACEHOLDER (custom shot, not built yet): dark teal stage + GridFloor. 127.16 «إنها تجي» a long row of 12 faceless people (StoryCrowd mixed: man, woman, oldMan, child, sheikh, worker
export const S6: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S6" />
    <GlowText text={"dark teal stage + GridFloor. 127.16 «إنه"} x={960} y={540} size={56} id="pht-C03-S6" />
  </>
);

// S7 — PLACEHOLDER (custom shot, not built yet): close, dark teal: the gold name CAPSULE from S3, big (w≈900), now with 5 slots right → left: the right slot dim. 132.56 «أول حرف» the right 
export const S7: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S7" />
    <GlowText text={"close, dark teal: the gold name CAPSULE "} x={960} y={540} size={56} id="pht-C03-S7" />
  </>
);

// S8 — PLACEHOLDER (custom shot, not built yet): the DIVE: YouPerson close (waist-up, x≈960, head y≈360) on a soft warm cafe BOKEH (code: blurred gold string-light dots on dark brown — no p
export const S8: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S8" />
    <GlowText text={"the DIVE: YouPerson close (waist-up, x≈9"} x={960} y={540} size={56} id="pht-C03-S8" />
  </>
);

// S9 — PLACEHOLDER (custom shot, not built yet): ONE MindWorld (teal, floor line) for S9–S12 — the camera travels inside it. 138.48 «مرحلتين» the word card SPLITS in two halves that fly apa
export const S9: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S9" />
    <GlowText text={"ONE MindWorld (teal, floor line) for S9–"} x={960} y={540} size={56} id="pht-C03-S9" />
  </>
);

// S10 — PLACEHOLDER (custom shot, not built yet): same MindWorld. 141.48 «انت وصلت» a tiny YouPerson (h≈180) walks onto the MEANING island (walk, move eased). 142.74 «تعرف مين» the frame lig
export const S10: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S10" />
    <GlowText text={"same MindWorld. 141.48 «انت وصلت» a tiny"} x={960} y={540} size={56} id="pht-C03-S10" />
  </>
);

// S11 — PLACEHOLDER (custom shot, not built yet): medium on the broken bridge, tiny-you at the gap (right), the sound island door (left). 150.14 «ضغطت» you strain: fists clenched, red strain
export const S11: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S11" />
    <GlowText text={"medium on the broken bridge, tiny-you at"} x={960} y={540} size={56} id="pht-C03-S11" />
  </>
);

// S12 — PLACEHOLDER (custom shot, not built yet): ★ SIGNATURE (brief). PUSH from the island into the doorway (1.0 → 1.35, slight tilt down at the end). fg = the door frame edges (dark stone,
export const S12: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S12" />
    <GlowText text={"★ SIGNATURE (brief). PUSH from the islan"} x={960} y={540} size={56} id="pht-C03-S12" />
  </>
);

// S13 — PLACEHOLDER (custom shot, not built yet): HeadPortal reverse at 157.30 (the MindWorld shrinks back into a head) → PlateWorld natural bg/bedroom-2am.jpg (slow push 1.0 → 1.06) + Plate
export const S13: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S13" />
    <GlowText text={"HeadPortal reverse at 157.30 (the MindWo"} x={960} y={540} size={56} id="pht-C03-S13" />
  </>
);

// S14 — PLACEHOLDER (custom shot, not built yet): BOARD (return): BrainBoard, brainCamT focus n=2. Item 2 at 161.45: the bubble-«س» icon flies from the brain and SNAPS into socket 2 (pressIn
export const S14: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S14" />
    <GlowText text={"BOARD (return): BrainBoard, brainCamT fo"} x={960} y={540} size={56} id="pht-C03-S14" />
  </>
);
