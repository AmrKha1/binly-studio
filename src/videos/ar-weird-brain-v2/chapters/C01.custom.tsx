// Custom shots for C01 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
import React from 'react';
import {GlowText, NightSky} from '../../../kit/night';

// S1 — PLACEHOLDER (custom shot, not built yet): ★ THE FIRST FRAME IS THE PROMISE, BIG (check node tools/still.mjs --at 0.2). MindWorld tone violet (calm 0.7). HeroObject glowing-brain (art
export const S1: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S1" />
    <GlowText text={"★ THE FIRST FRAME IS THE PROMISE, BIG (c"} x={960} y={540} size={56} id="pht-C01-S1" />
  </>
);

// S2 — PLACEHOLDER (custom shot, not built yet): PLATE OPENER (≤ 2 s): PlateWorld look natural bg/balcony-night.jpg (Remotion <Img>, never an SVG <image>), slow push 1.0 → 1.08, PlateFx dus
export const S2: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S2" />
    <GlowText text={"PLATE OPENER (≤ 2 s): PlateWorld look na"} x={960} y={540} size={56} id="pht-C01-S2" />
  </>
);

// S3 — PLACEHOLDER (custom shot, not built yet): THREE HIGH PLACES — NightSky + GridFloor (violet). Lineup of 3 round glass frames (r≈170, gold rim, y≈470) pop RIGHT → LEFT on their words, 
export const S3: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S3" />
    <GlowText text={"THREE HIGH PLACES — NightSky + GridFloor"} x={960} y={540} size={56} id="pht-C01-S3" />
  </>
);

// S4 — PLACEHOLDER (custom shot, not built yet): BUILT BALCONY (side view): NightCity (base lowered so only the lit tower TOPS and street glow sit far below the rail line — the height), a c
export const S4: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S4" />
    <GlowText text={"BUILT BALCONY (side view): NightCity (ba"} x={960} y={540} size={56} id="pht-C01-S4" />
  </>
);

// S5 — PLACEHOLDER (custom shot, not built yet): same BUILT balcony, close on his translucent head (head ≈ 40 % of the frame height, city bokeh behind). 9.48 «صوت» red sound-ripple rings pu
export const S5: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S5" />
    <GlowText text={"same BUILT balcony, close on his translu"} x={960} y={540} size={56} id="pht-C01-S5" />
  </>
);

// S6 — PLACEHOLDER (custom shot, not built yet): ★ SIGNATURE (brief). Continues S5's push (scale 1.3). 10.92 «نط» the red whisper «نط» (GlowText red, size 140, INSIDE the head outline only)
export const S6: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S6" />
    <GlowText text={"★ SIGNATURE (brief). Continues S5's push"} x={960} y={540} size={56} id="pht-C01-S6" />
  </>
);

// S7 — PLACEHOLDER (custom shot, not built yet): medium: YouPerson (h≈620) with his back against the warm glass door (amber light behind him, the rail + city soft on the right). 13.85 «وتقو
export const S7: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S7" />
    <GlowText text={"medium: YouPerson (h≈620) with his back "} x={960} y={540} size={56} id="pht-C01-S7" />
  </>
);

// S8 — PLACEHOLDER (custom shot, not built yet): home stage (NightSky + GridFloor + HoloRing): YouPerson (h≈360, x≈820) on the ring wearing the red «مجنون؟» tag (carried from S7). AZTIKA ri
export const S8: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S8" />
    <GlowText text={"home stage (NightSky + GridFloor + HoloR"} x={960} y={540} size={56} id="pht-C01-S8" />
  </>
);

// S9 — PLACEHOLDER (custom shot, not built yet): home stage: 16.38 «هالشعور» MysteryPillar (kit, x 900) rises from the floor (boom low). WordPop (size 130, y≈160, right 1650): «له» white 17
export const S9: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S9" />
    <GlowText text={"home stage: 16.38 «هالشعور» MysteryPilla"} x={960} y={540} size={56} id="pht-C01-S9" />
  </>
);

// S10 — PLACEHOLDER (custom shot, not built yet): the same pillar, the camera closer (push 1.0 → 1.15). 19.22 «وتفسيره» the scientists lean closer, the box's «؟» glows brighter and brighter 
export const S10: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S10" />
    <GlowText text={"the same pillar, the camera closer (push"} x={960} y={540} size={56} id="pht-C01-S10" />
  </>
);

// S11 — PLACEHOLDER (custom shot, not built yet): THE BRAIN BOARD IS BORN — BoardStage (NightSky + wide GridFloor + BrainBoard {...board}, sockets all empty). 20.70 «بس» the pillar sinks int
export const S11: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S11" />
    <GlowText text={"THE BRAIN BOARD IS BORN — BoardStage (Ni"} x={960} y={540} size={56} id="pht-C01-S11" />
  </>
);

// S12 — PLACEHOLDER (custom shot, not built yet): THE ROAD MAP — the camera travels from socket 10 back to the whole arc (brainCamT, eased 0.8 s, 1.25 → 1.0). ghostAt 23.15 «تسعة»: sockets 1
export const S12: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S12" />
    <GlowText text={"THE ROAD MAP — the camera travels from s"} x={960} y={540} size={56} id="pht-C01-S12" />
  </>
);

// S13 — PLACEHOLDER (custom shot, not built yet): the camera tilts down to the stage floor under the board (the brain's glow stays in the top of frame). 25.20 «فيك» 7 glass DAY tiles (gold r
export const S13: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S13" />
    <GlowText text={"the camera tilts down to the stage floor"} x={960} y={540} size={56} id="pht-C01-S13" />
  </>
);

// S14 — PLACEHOLDER (custom shot, not built yet): same floor. 26.70 «وانت عايش» YouPerson (h≈430) walks in from the LEFT in front of the tiles looking at his phone (phoneHand, walk, move() x
export const S14: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S14" />
    <GlowText text={"same floor. 26.70 «وانت عايش» YouPerson "} x={960} y={540} size={56} id="pht-C01-S14" />
  </>
);

// S15 — PLACEHOLDER (custom shot, not built yet): BOARD — the camera arrives on socket 1 at the RIGHT end (focus n 1, zoom 1.3, eased). 30.30 «صار» socket 1's «؟» disc brightens (rim shimmer
export const S15: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S15" />
    <GlowText text={"BOARD — the camera arrives on socket 1 a"} x={960} y={540} size={56} id="pht-C01-S15" />
  </>
);
