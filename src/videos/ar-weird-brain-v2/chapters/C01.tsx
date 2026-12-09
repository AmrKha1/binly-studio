import React from 'react';
import {Stage} from '../../../kit/stage';
import {GlowText, NightScreen, NightSky} from '../../../kit/night';

// C01 · 0.00–30.88 s · "صوت غريب فوق المكان العالي" — PLACEHOLDER (not built yet)
export const C01: React.FC<{t: number}> = ({t}) => (
  <Stage bg="#0F062B">
    <NightScreen>
      <NightSky t={t} id="ph-C01" />
      <GlowText text={"صوت غريب فوق المكان العالي"} x={960} y={500} size={84} tone="gold" id="ph-t-C01" />
      <GlowText text={`C01 · ${t.toFixed(1)}`} x={960} y={640} size={48} id="ph-s-C01" />
    </NightScreen>
  </Stage>
);
