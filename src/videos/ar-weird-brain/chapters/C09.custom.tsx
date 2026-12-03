// Custom shots for C09 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
import React from 'react';
import {GlowText, NightSky} from '../../../kit/night';

// S1 — PLACEHOLDER (custom shot, not built yet): BOARD (title): NightSky + GridFloor wide + BrainBoard (import board.json) with focus [{at 499.86, n 8, zoom 1.3}] — the camera travels from 
export const S1: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C09-S1" />
    <GlowText text={"BOARD (title): NightSky + GridFloor wide"} x={960} y={540} size={56} id="pht-C09-S1" />
  </>
);

// S2 — PLACEHOLDER (custom shot, not built yet): OUTSIDE. PlateWorld natural bg/new-place.jpg (slow push 1.0→1.12 toward the lantern) + PlateFx dust in the lantern light. 500.80 YouPerson w
export const S2: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C09-S2" />
    <GlowText text={"OUTSIDE. PlateWorld natural bg/new-place"} x={960} y={540} size={56} id="pht-C09-S2" />
  </>
);

// S3 — PLACEHOLDER (custom shot, not built yet): MemoryReel REPLAY (blue double exposure): the hall (same plate, YouPerson under the lantern) shrinks into a glossy episode screen (w≈760, go
export const S3: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C09-S3" />
    <GlowText text={"MemoryReel REPLAY (blue double exposure)"} x={960} y={540} size={56} id="pht-C09-S3" />
  </>
);

// S4 — PLACEHOLDER (custom shot, not built yet): Back in the full hall, close on YouPerson (camera settles close: head + the floor ahead). 510.10 a translucent BLUE ghost of him steps two p
export const S4: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C09-S4" />
    <GlowText text={"Back in the full hall, close on YouPerso"} x={960} y={540} size={56} id="pht-C09-S4" />
  </>
);

// S5 — PLACEHOLDER (custom shot, not built yet): FRACTION PICTURE: ScienceWorld with a blue tint + HoloRing; THREE big StoryPerson silhouettes (man, woman, oldMan; grey; h≈420; x 900/1200/1
export const S5: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C09-S5" />
    <GlowText text={"FRACTION PICTURE: ScienceWorld with a bl"} x={960} y={540} size={56} id="pht-C09-S5" />
  </>
);

// S6 — PLACEHOLDER (custom shot, not built yet): MYTHS: the three people slide out; 518.90 «عبر التاريخ» a soft sepia sweep crosses the stage; Lineup of 3 round frames (r 150, right → left)
export const S6: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C09-S6" />
    <GlowText text={"MYTHS: the three people slide out; 518.9"} x={960} y={540} size={56} id="pht-C09-S6" />
  </>
);

// S7 — PLACEHOLDER (custom shot, not built yet): CloudWorld tinted blue-violet (the fog of forgotten memories): Anne Cleary (StoryPerson woman + labcoat + bun, clipboard, cyan rim) rises in
export const S7: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C09-S7" />
    <GlowText text={"CloudWorld tinted blue-violet (the fog o"} x={960} y={540} size={56} id="pht-C09-S7" />
  </>
);

// S8 — PLACEHOLDER (custom shot, not built yet): THE LAYOUT MATCH (ref 7:42 «المخطط/المبني»): close on TWO BlueprintCards in the clouds. Right = the new hall's plan (cyan) + white NPill «ال
export const S8: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C09-S8" />
    <GlowText text={"THE LAYOUT MATCH (ref 7:42 «المخطط/المبن"} x={960} y={540} size={56} id="pht-C09-S8" />
  </>
);

// S9 — PLACEHOLDER (custom shot, not built yet): Dark blue lab (ScienceWorld) + HoloRing: Chris Moulin (man + labcoat + glasses, pen in hand) and two colleagues (man + woman, labcoat, cyan 
export const S9: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C09-S9" />
    <GlowText text={"Dark blue lab (ScienceWorld) + HoloRing:"} x={960} y={540} size={56} id="pht-C09-S9" />
  </>
);

// S10 — PLACEHOLDER (custom shot, not built yet): INSIDE: MindWorld tone blue. A memory CARD (the hall picture, gold frame, h≈260) rides in on a glowing NeuronPath from the right and stops c
export const S10: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C09-S10" />
    <GlowText text={"INSIDE: MindWorld tone blue. A memory CA"} x={960} y={540} size={56} id="pht-C09-S10" />
  </>
);

// S11 — PLACEHOLDER (custom shot, not built yet): Close on the card between lamp and checker: 549.15 «والتعارض» the gold beam and the blue scan press on the card from both sides and meet in 
export const S11: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C09-S11" />
    <GlowText text={"Close on the card between lamp and check"} x={960} y={540} size={56} id="pht-C09-S11" />
  </>
);

// S12 — PLACEHOLDER (custom shot, not built yet): OUTSIDE PUNCHLINE: HeadPortal reverse (552.30, 0.8 s) — the mind shrinks back into YouPerson's head in the hall (bg/new-place.jpg, he stands
export const S12: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C09-S12" />
    <GlowText text={"OUTSIDE PUNCHLINE: HeadPortal reverse (5"} x={960} y={540} size={56} id="pht-C09-S12" />
  </>
);

// S13 — PLACEHOLDER (custom shot, not built yet): Warm lantern-lit stage (DayWorld dusk or RoomWorld): a young man (StoryPerson man, short hair, cyan rim) centre with many small blue ⟳ spark
export const S13: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C09-S13" />
    <GlowText text={"Warm lantern-lit stage (DayWorld dusk or"} x={960} y={540} size={56} id="pht-C09-S13" />
  </>
);

// S14 — PLACEHOLDER (custom shot, not built yet): THE SCARY PART: MindWorld tone red, lights dim (low boom). HeroObject glowing-brain (side view, h≈460, x≈1060, glow #FF5A4E, enter rise). 56
export const S14: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C09-S14" />
    <GlowText text={"THE SCARY PART: MindWorld tone red, ligh"} x={960} y={540} size={56} id="pht-C09-S14" />
  </>
);

// S15 — PLACEHOLDER (custom shot, not built yet): NightCity street: the patient (man, cyan rim, a gold ⟳ spinning over his head) walks up to two strangers (man + woman, grey rim) and opens h
export const S15: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C09-S15" />
    <GlowText text={"NightCity street: the patient (man, cyan"} x={960} y={540} size={56} id="pht-C09-S15" />
  </>
);

// S16 — PLACEHOLDER (custom shot, not built yet): BOARD (socket 8): BrainBoard focus [{at 570.72, n 8, zoom 1.5}]. 571.50 «كل يوم» item 8 (golden-hourglass) flies from the brain and SNAPS in
export const S16: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C09-S16" />
    <GlowText text={"BOARD (socket 8): BrainBoard focus [{at "} x={960} y={540} size={56} id="pht-C09-S16" />
  </>
);
