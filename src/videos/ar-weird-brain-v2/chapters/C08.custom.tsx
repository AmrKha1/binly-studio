// Custom shots for C08 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
import React from 'react';
import {GlowText, NightSky} from '../../../kit/night';

// S1 — PLACEHOLDER (custom shot, not built yet): BOARD (title, continues C07's board camera): <BoardStage> board.json (sockets 1–6 filled + red tags). titleAt 423.22: socket 7 glows silver-
export const S1: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S1" />
    <GlowText text={"BOARD (title, continues C07's board came"} x={960} y={540} size={56} id="pht-C08-S1" />
  </>
);

// S2 — PLACEHOLDER (custom shot, not built yet): THE TRY-IT STAGE (built for this chapter, reused S3–S5): NightSky + GridFloor + a soft cyan Spotlight cone on a HoloRing (x≈1250, y≈800), cy
export const S2: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S2" />
    <GlowText text={"THE TRY-IT STAGE (built for this chapter"} x={960} y={540} size={56} id="pht-C08-S2" />
  </>
);

// S3 — PLACEHOLDER (custom shot, not built yet): SAY IT WITH THE METRONOME (same stage, one camera; the spoon shrinks to h≈220 and settles under the word at y≈830, the thread stays). FIRST 
export const S3: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S3" />
    <GlowText text={"SAY IT WITH THE METRONOME (same stage, o"} x={960} y={540} size={56} id="pht-C08-S3" />
  </>
);

// S4 — PLACEHOLDER (custom shot, not built yet): ★ SIGNATURE (brief). Same stage, the camera eases in on the word (1.0 → 1.2, slowing as the letters separate). FIRST FRAME: beads racing, me
export const S4: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S4" />
    <GlowText text={"★ SIGNATURE (brief). Same stage, the cam"} x={960} y={540} size={56} id="pht-C08-S4" />
  </>
);

// S5 — PLACEHOLDER (custom shot, not built yet): same stage — THE TRY-IT CHECK (holds the voice's ~2 s pause 442.20–444.70 with gentle motion, never frozen). FIRST FRAME: the squiggles in t
export const S5: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S5" />
    <GlowText text={"same stage — THE TRY-IT CHECK (holds the"} x={960} y={540} size={56} id="pht-C08-S5" />
  </>
);

// S6 — PLACEHOLDER (custom shot, not built yet): THE NAME: FIRST FRAME: the halves + the spoon. 444.75 «المصطلح» they are sucked into a tall glass (silver-cyan, on a HoloRing, x≈1200, h≈420
export const S6: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S6" />
    <GlowText text={"THE NAME: FIRST FRAME: the halves + the "} x={960} y={540} size={56} id="pht-C08-S6" />
  </>
);

// S7 — PLACEHOLDER (custom shot, not built yet): a 1962 STUDY (BUILT): RoomWorld with its sunset window (orange light shaft), a heavy wooden desk with a desk-lamp art (fallback drawn green 
export const S7: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S7" />
    <GlowText text={"a 1962 STUDY (BUILT): RoomWorld with its"} x={960} y={540} size={56} id="pht-C08-S7" />
  </>
);

// S8 — PLACEHOLDER (custom shot, not built yet): FIRST FRAME: YouPerson close (head + shoulders, x≈900) on the TRY-IT stage's cyan bokeh, head rim glowing. 450.65 «ومن التفسيرات» HeadPortal
export const S8: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S8" />
    <GlowText text={"FIRST FRAME: YouPerson close (head + sho"} x={960} y={540} size={56} id="pht-C08-S8" />
  </>
);

// S9 — PLACEHOLDER (custom shot, not built yet): same cluster, close. FIRST FRAME: the lit cluster. 456.05 «تتعب من التكرار» pulses arrive faster and faster (a zap each); the neurons droop 
export const S9: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S9" />
    <GlowText text={"same cluster, close. FIRST FRAME: the li"} x={960} y={540} size={56} id="pht-C08-S9" />
  </>
);

// S10 — PLACEHOLDER (custom shot, not built yet): a calm THERAPY ROOM (BUILT): RoomWorld, soft evening, two armchairs facing each other, a plant, a floor lamp with a warm pool, a small table
export const S10: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S10" />
    <GlowText text={"a calm THERAPY ROOM (BUILT): RoomWorld, "} x={960} y={540} size={56} id="pht-C08-S10" />
  </>
);

// S11 — PLACEHOLDER (custom shot, not built yet): close on the client (same room). FIRST FRAME: him in the armchair. 465.35 «المشاعر السلبية» over his head a heavy dark-red spiky cloud with 
export const S11: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S11" />
    <GlowText text={"close on the client (same room). FIRST F"} x={960} y={540} size={56} id="pht-C08-S11" />
  </>
);

// S12 — PLACEHOLDER (custom shot, not built yet): MOULIN'S TEST ROOM (BUILT, a bright contrast): DayWorld light through a big window, a long StoryTable with papers, pens and paper stacks. FI
export const S12: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S12" />
    <GlowText text={"MOULIN'S TEST ROOM (BUILT, a bright cont"} x={960} y={540} size={56} id="pht-C08-S12" />
  </>
);

// S13 — PLACEHOLDER (custom shot, not built yet): push in on the three at the table. FIRST FRAME: the three writing. 475.05 «وحوالي» TWO of the three get a gold swirl «؟!» over their heads a
export const S13: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S13" />
    <GlowText text={"push in on the three at the table. FIRST"} x={960} y={540} size={56} id="pht-C08-S13" />
  </>
);

// S14 — PLACEHOLDER (custom shot, not built yet): a participant's page, close (the participant's shoulder at the frame edge). FIRST FRAME: one handwritten word-shape (scribble, unreadable) g
export const S14: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S14" />
    <GlowText text={"a participant's page, close (the partici"} x={960} y={540} size={56} id="pht-C08-S14" />
  </>
);

// S15 — PLACEHOLDER (custom shot, not built yet): NightSky + cyan Rays. A vertical glowing MIRROR line at x≈1200. FIRST FRAME: the mirror line + the alien word-shape from S14 on its right si
export const S15: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S15" />
    <GlowText text={"NightSky + cyan Rays. A vertical glowing"} x={960} y={540} size={56} id="pht-C08-S15" />
  </>
);

// S16 — PLACEHOLDER (custom shot, not built yet): gold Rays + Bokeh. FIRST FRAME: a HoloRing glowing at x≈1200. 487.35 «وأبحاث مولان» the gold-trophy (art, h≈420, x≈1200) rises on the HoloRi
export const S16: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S16" />
    <GlowText text={"gold Rays + Bokeh. FIRST FRAME: a HoloRi"} x={960} y={540} size={56} id="pht-C08-S16" />
  </>
);

// S17 — PLACEHOLDER (custom shot, not built yet): a small BUILT THEATRE: red velvet curtains, a wooden stage, a Spotlight on the gold-trophy on a stand; a StoryCrowd audience in seat rows in
export const S17: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S17" />
    <GlowText text={"a small BUILT THEATRE: red velvet curtai"} x={960} y={540} size={56} id="pht-C08-S17" />
  </>
);

// S18 — PLACEHOLDER (custom shot, not built yet): BOARD RETURN: <BoardStage> board.json, focus n=7. 494.75 «وصلنا» the silver-spoon icon flies out of the brain and SNAPS into socket 7 (press
export const S18: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C08-S18" />
    <GlowText text={"BOARD RETURN: <BoardStage> board.json, f"} x={960} y={540} size={56} id="pht-C08-S18" />
  </>
);
