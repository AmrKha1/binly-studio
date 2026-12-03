// Custom shots for C08 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
import React from 'react';
import {GlowText, NightSky} from '../../../kit/night';

// S1 — PLACEHOLDER (custom shot, not built yet): BOARD (chapter 7 title): NightSky + GridFloor wide + BrainBoard (board.json — sockets 1–6 filled + red tags), brainCamT focus {at: 425.22, n
export const S1: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S1" />
    <GlowText text={"BOARD (chapter 7 title): NightSky + Grid"} x={960} y={540} size={56} id="pht-C08-S1" />
  </>
);

// S2 — PLACEHOLDER (custom shot, not built yet): PlateWorld natural bg/study-table.jpg (slow push, s 1.05 → 1.12) + PlateFx dust (lamp motes). YouPerson sits at the table (sit, x≈1250) with
export const S2: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S2" />
    <GlowText text={"PlateWorld natural bg/study-table.jpg (s"} x={960} y={540} size={56} id="pht-C08-S2" />
  </>
);

// S3 — PLACEHOLDER (custom shot, not built yet): INSIDE THE BUBBLE (continues the push, no dissolve): a clean dark silver-cyan stage (soft cyan bokeh). The word «ملعقة» big (GlowText 150, x
export const S3: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S3" />
    <GlowText text={"INSIDE THE BUBBLE (continues the push, n"} x={960} y={540} size={56} id="pht-C08-S3" />
  </>
);

// S4 — PLACEHOLDER (custom shot, not built yet): ★ SIGNATURE (brief). Same stage continues. ≈435.40 «عند المرة» the tick counter races; ≈436.20 «الخمسطعش» it is REPLACED by a gold NPill «ال
export const S4: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S4" />
    <GlowText text={"★ SIGNATURE (brief). Same stage continue"} x={960} y={540} size={56} id="pht-C08-S4" />
  </>
);

// S5 — PLACEHOLDER (custom shot, not built yet): Same stage: the squiggles snap back into two halves as the voice splits the word: ≈441.25 «مِل» (right side, x≈1150, 130) · ≈441.60 «عَقة» (
export const S5: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S5" />
    <GlowText text={"Same stage: the squiggles snap back into"} x={960} y={540} size={56} id="pht-C08-S5" />
  </>
);

// S6 — PLACEHOLDER (custom shot, not built yet): the halves and squiggles are sucked into a tall glass (silver-cyan, on a HoloRing, x≈1180): ≈444.30 «ظاهرة» the glass fills fast with many t
export const S6: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S6" />
    <GlowText text={"the halves and squiggles are sucked into"} x={960} y={540} size={56} id="pht-C08-S6" />
  </>
);

// S7 — PLACEHOLDER (custom shot, not built yet): SunsetWorld town (warm orange). The gold «التشبع الدلالي» carried from S6 shrinks to a gold NPill floating right. ≈448.65 «ليون جاكوبوفيتس ج
export const S7: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S7" />
    <GlowText text={"SunsetWorld town (warm orange). The gold"} x={960} y={540} size={56} id="pht-C08-S7" />
  </>
);

// S8 — PLACEHOLDER (custom shot, not built yet): opens on a drawn close of YouPerson's head + shoulders at the study lamp (no plate) — ≈452.85 «ومن التفسيرات» HeadPortal (at 452.85, dur 0.9
export const S8: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S8" />
    <GlowText text={"opens on a drawn close of YouPerson's he"} x={960} y={540} size={56} id="pht-C08-S8" />
  </>
);

// S9 — PLACEHOLDER (custom shot, not built yet): same cluster, close. ≈458.30 «تتعب من التكرار» pulses arrive faster and faster (a zap each); the neurons droop — their glow dims, tiny sweat
export const S9: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S9" />
    <GlowText text={"same cluster, close. ≈458.30 «تتعب من ال"} x={960} y={540} size={56} id="pht-C08-S9" />
  </>
);

// S10 — PLACEHOLDER (custom shot, not built yet): a calm therapy room (RoomWorld, soft evening, a plant, two armchairs): a therapist (StoryPerson woman + hijab, glasses, clipboard, cyan rim,
export const S10: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S10" />
    <GlowText text={"a calm therapy room (RoomWorld, soft eve"} x={960} y={540} size={56} id="pht-C08-S10" />
  </>
);

// S11 — PLACEHOLDER (custom shot, not built yet): bg/study-table.jpg again, wider (glide along the table). ≈472.55 «كريس مولان» StoryPerson scientist (man, labcoat, glasses, clipboard, cyan 
export const S11: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S11" />
    <GlowText text={"bg/study-table.jpg again, wider (glide a"} x={960} y={540} size={56} id="pht-C08-S11" />
  </>
);

// S12 — PLACEHOLDER (custom shot, not built yet): the three participants as round glowing portrait frames in a row (Lineup look, StoryPerson busts, x 640 / 960 / 1280). ≈476.75 «وحوالي ثلثين
export const S12: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S12" />
    <GlowText text={"the three participants as round glowing "} x={960} y={540} size={56} id="pht-C08-S12" />
  </>
);

// S13 — PLACEHOLDER (custom shot, not built yet): a participant's page, close: one handwritten word-shape (scribble, unreadable) glowing warm gold with a tiny home icon (familiar). ≈480.30 «
export const S13: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S13" />
    <GlowText text={"a participant's page, close: one handwri"} x={960} y={540} size={56} id="pht-C08-S13" />
  </>
);

// S14 — PLACEHOLDER (custom shot, not built yet): NightSky + cyan Rays; NEAR-SILENCE 485.10–486.60. ≈486.60 «جامي فو» WordPop «جامي فو» gold (140, x≈1300) + RevealRing, a ✦ 'new' icon beside
export const S14: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S14" />
    <GlowText text={"NightSky + cyan Rays; NEAR-SILENCE 485.1"} x={960} y={540} size={56} id="pht-C08-S14" />
  </>
);

// S15 — PLACEHOLDER (custom shot, not built yet): gold Rays + Bokeh. ≈489.15 «وأبحاث مولان» the gold-trophy (library art, h≈420, x≈1150) rises on a HoloRing; ≈491.50 «إيغ نوبل» gold NPill «ج
export const S15: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S15" />
    <GlowText text={"gold Rays + Bokeh. ≈489.15 «وأبحاث مولان"} x={960} y={540} size={56} id="pht-C08-S15" />
  </>
);

// S16 — PLACEHOLDER (custom shot, not built yet): BOARD RETURN: NightSky + GridFloor wide + BrainBoard (board.json), brainCamT focus {at: 496.18, n: 7}. ≈496.70 «وصلنا» the silver-spoon icon
export const S16: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S16" />
    <GlowText text={"BOARD RETURN: NightSky + GridFloor wide "} x={960} y={540} size={56} id="pht-C08-S16" />
  </>
);
