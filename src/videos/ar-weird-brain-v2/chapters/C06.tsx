import React from 'react';
import {Stage} from '../../../kit/stage';
import {GlowText, NightScreen, NightSky} from '../../../kit/night';

// C06 · 275.70–359.42 s · "بادر-ماينهوف" — PLACEHOLDER (not built yet)
export const C06: React.FC<{t: number}> = ({t}) => (
  <Stage bg="#0F062B">
    <NightScreen>
      <NightSky t={t} id="ph-C06" />
      <GlowText text={"بادر-ماينهوف"} x={960} y={500} size={84} tone="gold" id="ph-t-C06" />
      <GlowText text={`C06 · ${t.toFixed(1)}`} x={960} y={640} size={48} id="ph-s-C06" />
    </NightScreen>
  </Stage>
);
