// Custom shots for C12 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
import React from 'react';
import {GlowText, NightSky} from '../../../kit/night';

// S1 — PLACEHOLDER (custom shot, not built yet): THE RECAP — NightSky + GridFloor wide + BrainBoard (all 10 icons in their sockets, each with its red «خلل؟» tag, from board.json), the camer
export const S1: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C12-S1" />
    <GlowText text={"THE RECAP — NightSky + GridFloor wide + "} x={960} y={540} size={56} id="pht-C12-S1" />
  </>
);

// S2 — PLACEHOLDER (custom shot, not built yet): the camera HOPS along the arc on the spoken verbs (brainCamT focus, eased 0.5 s each, zoom 1.3; the recap pulses keep running underneath): ≈
export const S2: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C12-S2" />
    <GlowText text={"the camera HOPS along the arc on the spo"} x={960} y={540} size={56} id="pht-C12-S2" />
  </>
);

// S3 — PLACEHOLDER (custom shot, not built yet): ≈747.50 «ويعرض لك أفلام إحراج» the camera lands on socket 9 (moon): a small retro-tv (art, h≈280) pops up out of the socket playing a tiny r
export const S3: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C12-S3" />
    <GlowText text={"≈747.50 «ويعرض لك أفلام إحراج» the camer"} x={960} y={540} size={56} id="pht-C12-S3" />
  </>
);

// S4 — PLACEHOLDER (custom shot, not built yet): THE FLIP — NEAR-SILENCE 750.54–751.40 (ambience out, only a low hum): the camera pulls back to the WHOLE board; all 10 red «خلل؟» tags glitc
export const S4: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C12-S4" />
    <GlowText text={"THE FLIP — NEAR-SILENCE 750.54–751.40 (a"} x={960} y={540} size={56} id="pht-C12-S4" />
  </>
);

// S5 — PLACEHOLDER (custom shot, not built yet): the flips keep landing to 754.07 while the camera pushes slowly in toward the brain (1.0 → 1.15). ≈753.30 «مخك» the brain's glow turns warm 
export const S5: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C12-S5" />
    <GlowText text={"the flips keep landing to 754.07 while t"} x={960} y={540} size={56} id="pht-C12-S5" />
  </>
);

// S6 — PLACEHOLDER (custom shot, not built yet): THE TURN — the warm light DRAINS: the sockets dim, Rays dark (cold red-violet) behind, the camera pushes in on the brain alone (1.15 → 1.45,
export const S6: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C12-S6" />
    <GlowText text={"THE TURN — the warm light DRAINS: the so"} x={960} y={540} size={56} id="pht-C12-S6" />
  </>
);

// S7 — PLACEHOLDER (custom shot, not built yet): THE PUPPET STRINGS (BrainBoard stringsAt 759.40) — ≈759.40 «تتوقع» the puppet-cross (art, h≈300) slides DOWN into the top of frame and four 
export const S7: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C12-S7" />
    <GlowText text={"THE PUPPET STRINGS (BrainBoard stringsAt"} x={960} y={540} size={56} id="pht-C12-S7" />
  </>
);

// S8 — PLACEHOLDER (custom shot, not built yet): the camera follows the strings DOWN (move() 0.7 s): YouPerson stands in front of the dim board (h≈520, x≈900); one gold string from the cros
export const S8: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C12-S8" />
    <GlowText text={"the camera follows the strings DOWN (mov"} x={960} y={540} size={56} id="pht-C12-S8" />
  </>
);

// S9 — PLACEHOLDER (custom shot, not built yet): THE TEASE — the scene darkens; a MysteryBox «؟» (kit, size 260) drops onto the floor in front (thump), the puppet-cross silhouette glowing f
export const S9: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C12-S9" />
    <GlowText text={"THE TEASE — the scene darkens; a Mystery"} x={960} y={540} size={56} id="pht-C12-S9" />
  </>
);

// S10 — PLACEHOLDER (custom shot, not built yet): THE COMMENT PROMPT — home stage purple: ≈769.50 «اكتب لي» a glossy comment panel (night-ui MessageCard kind chat, w≈820, x≈760, y≈420) pops 
export const S10: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C12-S10" />
    <GlowText text={"THE COMMENT PROMPT — home stage purple: "} x={960} y={540} size={56} id="pht-C12-S10" />
  </>
);

// S11 — PLACEHOLDER (custom shot, not built yet): SIGN-OFF — back to the BrainBoard, all 10 sockets glowing their truths (gold shields, green batteries), Rays dark + Bokeh, the camera pulls 
export const S11: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C12-S11" />
    <GlowText text={"SIGN-OFF — back to the BrainBoard, all 1"} x={960} y={540} size={56} id="pht-C12-S11" />
  </>
);

// S12 — PLACEHOLDER (custom shot, not built yet): CTA (= CtaShot: NightSky + GridFloor + kit CtaBoard {at 776.90, like 778.56 («اللايك» 778.66), sub 779.02 («واشترك» 779.12), bell 779.50 («ا
export const S12: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C12-S12" />
    <GlowText text={"CTA (= CtaShot: NightSky + GridFloor + k"} x={960} y={540} size={56} id="pht-C12-S12" />
  </>
);
