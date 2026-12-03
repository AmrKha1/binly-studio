// Custom shots for C06 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
import React from 'react';
import {GlowText, NightSky} from '../../../kit/night';

// S1 — PLACEHOLDER (custom shot, not built yet): BOARD (chapter 5 title): NightSky + GridFloor wide + BrainBoard (import videos/ar-weird-brain/board.json — sockets 1–4 filled with their red
export const S1: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C06-S1" />
    <GlowText text={"BOARD (chapter 5 title): NightSky + Grid"} x={960} y={540} size={56} id="pht-C06-S1" />
  </>
);

// S2 — PLACEHOLDER (custom shot, not built yet): CAR PICKER: NightSky (warm dusk tint) + HoloRing turntable x≈1180 y≈760. YouPerson (phoneHand, x≈560, standing, gold rim) scrolls his phone.
export const S2: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C06-S2" />
    <GlowText text={"CAR PICKER: NightSky (warm dusk tint) + "} x={960} y={540} size={56} id="pht-C06-S2" />
  </>
);

// S3 — PLACEHOLDER (custom shot, not built yet): PlateWorld natural bg/traffic-light.jpg (pan R → L, s 1.05 → 1.15) + PlateFx dust (warm). YouPerson waist-up at RIGHT front (x≈1500, glance)
export const S3: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C06-S3" />
    <GlowText text={"PlateWorld natural bg/traffic-light.jpg "} x={960} y={540} size={56} id="pht-C06-S3" />
  </>
);

// S4 — PLACEHOLDER (custom shot, not built yet): RoomWorld at night (lamp glow, window at right). YouPerson sits on a sofa edge (sit) with an open book. ≈287.40 «كلمة جديدة» a GOLD word-chi
export const S4: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C06-S4" />
    <GlowText text={"RoomWorld at night (lamp glow, window at"} x={960} y={540} size={56} id="pht-C06-S4" />
  </>
);

// S5 — PLACEHOLDER (custom shot, not built yet): close: YouPerson head + shoulders (dark room, TV glow on one side). ≈292.45 «سبحان الله» he slowly looks up; a tiny red-car icon and the gol
export const S5: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C06-S5" />
    <GlowText text={"close: YouPerson head + shoulders (dark "} x={960} y={540} size={56} id="pht-C06-S5" />
  </>
);

// S6 — PLACEHOLDER (custom shot, not built yet): NightSky + violet Rays. Opens on the «صدفة؟» bubble big at centre: ≈294.68 «لا» a red ✖ Mark slams on it (thump); ≈295.20 «ظاهرة لها اسم» th
export const S6: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C06-S6" />
    <GlowText text={"NightSky + violet Rays. Opens on the «صد"} x={960} y={540} size={56} id="pht-C06-S6" />
  </>
);

// S7 — PLACEHOLDER (custom shot, not built yet): SunsetWorld skyline city (1990s evening). ≈299.75 «1994» YearBadge «1994» counts back from 2026 (accelerating) and lands at x≈1560 y≈230; ≈3
export const S7: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C06-S7" />
    <GlowText text={"SunsetWorld skyline city (1990s evening)"} x={960} y={540} size={56} id="pht-C06-S7" />
  </>
);

// S8 — PLACEHOLDER (custom shot, not built yet): THE LETTER, close: a cream letter page fills the frame (paper texture, warm lamp), handwriting lines write themselves (scribble strokes, not
export const S8: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C06-S8" />
    <GlowText text={"THE LETTER, close: a cream letter page f"} x={960} y={540} size={56} id="pht-C06-S8" />
  </>
);

// S9 — PLACEHOLDER (custom shot, not built yet): Newspapers + PaperStorm on NightSky. Along the bottom a row of small readers (StoryCrowd, cyan rim) each holding a letter. ≈313.70 «يرسلون» 
export const S9: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C06-S9" />
    <GlowText text={"Newspapers + PaperStorm on NightSky. Alo"} x={960} y={540} size={56} id="pht-C06-S9" />
  </>
);

// S10 — PLACEHOLDER (custom shot, not built yet): ≈316.85 «بسنين» calendar leaves rip off and fly across the frame (no digits, page flips) revealing a drawn university arch (cyan-lit columns
export const S10: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C06-S10" />
    <GlowText text={"≈316.85 «بسنين» calendar leaves rip off "} x={960} y={540} size={56} id="pht-C06-S10" />
  </>
);

// S11 — PLACEHOLDER (custom shot, not built yet): bg/traffic-light.jpg again (S3 framing, the queue). ≈324.30 «ما زادت» two of the three red cars turn back to white/grey (colour wipe) — only
export const S11: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C06-S11" />
    <GlowText text={"bg/traffic-light.jpg again (S3 framing, "} x={960} y={540} size={56} id="pht-C06-S11" />
  </>
);

// S12 — PLACEHOLDER (custom shot, not built yet): INSIDE (continues the portal, no dissolve): MindWorld tone gold + SignalGate kind 'filter' (mesh x≈1000): a stream of tiny chips from the RI
export const S12: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C06-S12" />
    <GlowText text={"INSIDE (continues the portal, no dissolv"} x={960} y={540} size={56} id="pht-C06-S12" />
  </>
);

// S13 — PLACEHOLDER (custom shot, not built yet): ★ SIGNATURE (brief). Same MindWorld, closer on the mesh. ≈333.80 «شي معين» one red-car chip in the stream gets a gold glow; ≈334.60 «مهم لك»
export const S13: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C06-S13" />
    <GlowText text={"★ SIGNATURE (brief). Same MindWorld, clo"} x={960} y={540} size={56} id="pht-C06-S13" />
  </>
);

// S14 — PLACEHOLDER (custom shot, not built yet): back in the MindWorld (gold): two glass jars on a glowing shelf — LEFT jar with a gold ✔ disc, RIGHT jar with a grey ✖ disc. ≈339.20 «انحياز
export const S14: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C06-S14" />
    <GlowText text={"back in the MindWorld (gold): two glass "} x={960} y={540} size={56} id="pht-C06-S14" />
  </>
);

// S15 — PLACEHOLDER (custom shot, not built yet): ★ SIGNATURE (brief). HeadPortal reverse at 345.76 (the mind shrinks into YouPerson's head) → bg/traffic-light.jpg, YouPerson right front; sl
export const S15: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C06-S15" />
    <GlowText text={"★ SIGNATURE (brief). HeadPortal reverse "} x={960} y={540} size={56} id="pht-C06-S15" />
  </>
);

// S16 — PLACEHOLDER (custom shot, not built yet): MID-VIDEO LIKE BEAT (custom, NOT a CtaShot — the CtaShot is only the video's last shot): NightSky + gold Rays (x≈1150). ≈351.60 «الأشياء الل
export const S16: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C06-S16" />
    <GlowText text={"MID-VIDEO LIKE BEAT (custom, NOT a CtaSh"} x={960} y={540} size={56} id="pht-C06-S16" />
  </>
);

// S17 — PLACEHOLDER (custom shot, not built yet): BOARD RETURN: NightSky + GridFloor wide + BrainBoard (board.json), brainCamT focus {at: 358.20, n: 5}. ≈358.40 «نكمل» the red-car icon flies
export const S17: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C06-S17" />
    <GlowText text={"BOARD RETURN: NightSky + GridFloor wide "} x={960} y={540} size={56} id="pht-C06-S17" />
  </>
);
