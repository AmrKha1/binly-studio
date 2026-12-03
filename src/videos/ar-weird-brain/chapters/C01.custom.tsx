// Custom shots for C01 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
import React from 'react';
import {GlowText, NightSky} from '../../../kit/night';

// S1 — PLACEHOLDER (custom shot, not built yet): THE PAYOFF AT 0 s — PlateWorld look natural bg/balcony-night.jpg (10th-floor balcony at night, the city far below) + PlateFx dust (light win
export const S1: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S1" />
    <GlowText text={"THE PAYOFF AT 0 s — PlateWorld look natu"} x={960} y={540} size={56} id="pht-C01-S1" />
  </>
);

// S2 — PLACEHOLDER (custom shot, not built yet): THREE HIGH PLACES — NightSky + GridFloor (city-dusk violet). Lineup of 3 round glass frames (r≈150, gold rim, y≈480) pop RIGHT → LEFT on the
export const S2: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S2" />
    <GlowText text={"THREE HIGH PLACES — NightSky + GridFloor"} x={960} y={540} size={56} id="pht-C01-S2" />
  </>
);

// S3 — PLACEHOLDER (custom shot, not built yet): the balcony plate again, SIDE view, medium-close on YouPerson in profile (h≈700) standing upright by the railing. ≈7.00 «وفجأة» NEAR-SILENCE
export const S3: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S3" />
    <GlowText text={"the balcony plate again, SIDE view, medi"} x={960} y={540} size={56} id="pht-C01-S3" />
  </>
);

// S4 — PLACEHOLDER (custom shot, not built yet): ★ SIGNATURE (brief). Close on the translucent head (from S3's push, scale 1.3). ≈10.80 «نط» the red whisper «نط» (GlowText red, size 140, IN
export const S4: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S4" />
    <GlowText text={"★ SIGNATURE (brief). Close on the transl"} x={960} y={540} size={56} id="pht-C01-S4" />
  </>
);

// S5 — PLACEHOLDER (custom shot, not built yet): close: YouPerson with his back against the glass door (warm living-room light behind him, the city lights soft behind the railing). ≈14.15 f
export const S5: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S5" />
    <GlowText text={"close: YouPerson with his back against t"} x={960} y={540} size={56} id="pht-C01-S5" />
  </>
);

// S6 — PLACEHOLDER (custom shot, not built yet): the home stage (NightSky + GridFloor + HoloRing): YouPerson small (h≈320) at x≈820 on the ring; ≈15.36 a red GlitchTag «مجنون؟» (shared Glit
export const S6: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S6" />
    <GlowText text={"the home stage (NightSky + GridFloor + H"} x={960} y={540} size={56} id="pht-C01-S6" />
  </>
);

// S8 — PLACEHOLDER (custom shot, not built yet): the SAME MysteryPillar (kit, x 900) continues on the home stage, the camera a touch closer. ≈18.70 «والعلماء درسوه» three faceless scientist
export const S8: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S8" />
    <GlowText text={"the SAME MysteryPillar (kit, x 900) cont"} x={960} y={540} size={56} id="pht-C01-S8" />
  </>
);

// S9 — PLACEHOLDER (custom shot, not built yet): THE BRAIN BOARD IS BORN — NightSky + GridFloor wide + shared BrainBoard (x 960, y 470, items from board.json — all still empty). ≈21.86 «بس»
export const S9: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S9" />
    <GlowText text={"THE BRAIN BOARD IS BORN — NightSky + Gri"} x={960} y={540} size={56} id="pht-C01-S9" />
  </>
);

// S10 — PLACEHOLDER (custom shot, not built yet): THE ROAD MAP — the camera travels from socket 10 back to the whole arc (brainCamT, eased 0.8 s, zoom 1.25 → 1.0). ≈24.70 «تسعة» BrainBoard g
export const S10: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S10" />
    <GlowText text={"THE ROAD MAP — the camera travels from s"} x={960} y={540} size={56} id="pht-C01-S10" />
  </>
);

// S11 — PLACEHOLDER (custom shot, not built yet): the camera tilts down to the stage floor under the board (the brain's glow stays in the top of frame). ≈27.30 «تقريباً كل أسبوع» 7 small gla
export const S11: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S11" />
    <GlowText text={"the camera tilts down to the stage floor"} x={960} y={540} size={56} id="pht-C01-S11" />
  </>
);

// S12 — PLACEHOLDER (custom shot, not built yet): the camera rises back to the board and travels to socket 1 at the RIGHT end (focus n 1, zoom 1.35, 31.00–31.90, eased) — YouPerson's walk ca
export const S12: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="ph-C01-S12" />
    <GlowText text={"the camera rises back to the board and t"} x={960} y={540} size={56} id="pht-C01-S12" />
  </>
);
