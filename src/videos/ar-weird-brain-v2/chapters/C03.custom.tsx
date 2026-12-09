// Custom shots for C03 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
import React from 'react';
import {GlowText, NightSky} from '../../../kit/night';

// S1 — PLACEHOLDER (custom shot, not built yet): BOARD (title, continues C02's board camera): BoardStage {...board} — #1 snapped with its red tag. Focus n 2 at 104.28 (eased travel from soc
export const S1: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S1" />
    <GlowText text={"BOARD (title, continues C02's board came"} x={960} y={540} size={56} id="pht-C03-S1" />
  </>
);

// S2 — PLACEHOLDER (custom shot, not built yet): THE CAFÉ (BUILT — the chapter's ONE place, one continuous camera S2–S3, S6–S8): RoomWorld re-lit as an evening café (warm brown wall, a big 
export const S2: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S2" />
    <GlowText text={"THE CAFÉ (BUILT — the chapter's ONE plac"} x={960} y={540} size={56} id="pht-C03-S2" />
  </>
);

// S3 — PLACEHOLDER (custom shot, not built yet): same café, the SAME camera pushes in on YouPerson (waist-up, x≈900; the friend soft at the right edge, waiting — tiny «…» bubble 114.0). 111
export const S3: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S3" />
    <GlowText text={"same café, the SAME camera pushes in on "} x={960} y={540} size={56} id="pht-C03-S3" />
  </>
);

// S4 — PLACEHOLDER (custom shot, not built yet): REVEAL: teal Rays (tone cyan) + MindWorld-teal haze. 116.20 «حالة» the name capsule bursts back out as the HERO: HeroObject draw = BrainBoar
export const S4: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S4" />
    <GlowText text={"REVEAL: teal Rays (tone cyan) + MindWorl"} x={960} y={540} size={56} id="pht-C03-S4" />
  </>
);

// S5 — PLACEHOLDER (custom shot, not built yet): same teal stage, the camera slides LEFT: 119.70 «وتطمّن» the bubble-«س» hero slides to the right edge (move, 0.6 s) and calms (glow steadies
export const S5: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S5" />
    <GlowText text={"same teal stage, the camera slides LEFT:"} x={960} y={540} size={56} id="pht-C03-S5" />
  </>
);

// S6 — PLACEHOLDER (custom shot, not built yet): BACK IN THE CAFÉ, the camera pulls back WIDE: the café is now FULL — 4 more cafe tables (art or drawn) with seated customers (StoryPerson mi
export const S6: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S6" />
    <GlowText text={"BACK IN THE CAFÉ, the camera pulls back "} x={960} y={540} size={56} id="pht-C03-S6" />
  </>
);

// S7 — PLACEHOLDER (custom shot, not built yet): close on the NAME CAPSULE, big (w≈900) above YouPerson's head (café bokeh behind), now with 5 slots RIGHT → LEFT, all dim. 126.42 «وغالباً» 
export const S7: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S7" />
    <GlowText text={"close on the NAME CAPSULE, big (w≈900) a"} x={960} y={540} size={56} id="pht-C03-S7" />
  </>
);

// S8 — PLACEHOLDER (custom shot, not built yet): the same camera eases out a little: left of the capsule a round disc (r≈120, gold rim) — 129.52 «حوالي نص» it fills exactly HALF teal (ease.
export const S8: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S8" />
    <GlowText text={"the same camera eases out a little: left"} x={960} y={540} size={56} id="pht-C03-S8" />
  </>
);

// S9 — PLACEHOLDER (custom shot, not built yet): the DIVE: YouPerson close (waist-up, x≈960, head y≈360) on a soft warm café BOKEH (code: blurred gold string-light dots on dark brown). 132.
export const S9: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S9" />
    <GlowText text={"the DIVE: YouPerson close (waist-up, x≈9"} x={960} y={540} size={56} id="pht-C03-S9" />
  </>
);

// S10 — PLACEHOLDER (custom shot, not built yet): ONE MindWorld (teal, floor) for S10–S15 — the camera travels inside it. 134.58 «مرحلتين» the capsule SPLITS into two halves that fly apart (
export const S10: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S10" />
    <GlowText text={"ONE MindWorld (teal, floor) for S10–S15 "} x={960} y={540} size={56} id="pht-C03-S10" />
  </>
);

// S11 — PLACEHOLDER (custom shot, not built yet): the camera eases right onto the meaning island. 137.60 «انت وصلت» (measured 137.60) a tiny YouPerson (h≈200) walks onto it (walk, move()). 1
export const S11: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S11" />
    <GlowText text={"the camera eases right onto the meaning "} x={960} y={540} size={56} id="pht-C03-S11" />
  </>
);

// S12 — PLACEHOLDER (custom shot, not built yet): 141.55 «بس الجسر» the camera pans LEFT along the bridge (camAt, ease.inOut 1.2 s) as a NeuronPath pulse runs from the meaning island toward 
export const S12: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S12" />
    <GlowText text={"141.55 «بس الجسر» the camera pans LEFT a"} x={960} y={540} size={56} id="pht-C03-S12" />
  </>
);

// S13 — PLACEHOLDER (custom shot, not built yet): medium on the broken bridge, tiny-you at the gap (right), the sound island's door (left). 145.00 «والمصيبة» a red warning tint pulses once o
export const S13: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S13" />
    <GlowText text={"medium on the broken bridge, tiny-you at"} x={960} y={540} size={56} id="pht-C03-S13" />
  </>
);

// S14 — PLACEHOLDER (custom shot, not built yet): the camera glides to the sound-island DOOR. 147.72 «يطلع لك» a DECOY pops up in front of it (StoryPerson, RED rim #FF5A4E, a red sash with b
export const S14: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S14" />
    <GlowText text={"the camera glides to the sound-island DO"} x={960} y={540} size={56} id="pht-C03-S14" />
  </>
);

// S15 — PLACEHOLDER (custom shot, not built yet): ★ SIGNATURE (brief). PUSH from the island into the doorway (1.0 → 1.35, slight tilt down at the end). fg = the door frame edges (dark stone,
export const S15: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S15" />
    <GlowText text={"★ SIGNATURE (brief). PUSH from the islan"} x={960} y={540} size={56} id="pht-C03-S15" />
  </>
);

// S16 — PLACEHOLDER (custom shot, not built yet): HeadPortal reverse at 154.05 (the mind shrinks into a sleeping head) → BUILT BEDROOM at night: RoomWorld re-graded to night (navy wall, a wi
export const S16: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S16" />
    <GlowText text={"HeadPortal reverse at 154.05 (the mind s"} x={960} y={540} size={56} id="pht-C03-S16" />
  </>
);

// S17 — PLACEHOLDER (custom shot, not built yet): BOARD (return): BoardStage, focus n 2. Item 2 at 157.95: the bubble-«س» icon flies from the brain and SNAPS into socket 2 (pressIn, thump), 
export const S17: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C03-S17" />
    <GlowText text={"BOARD (return): BoardStage, focus n 2. I"} x={960} y={540} size={56} id="pht-C03-S17" />
  </>
);
