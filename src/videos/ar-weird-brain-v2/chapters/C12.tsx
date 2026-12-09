import React from 'react';
import {Stage} from '../../../kit/stage';
import {GlowText, NightScreen, NightSky} from '../../../kit/night';

// C12 · 737.80–780.29 s · "السؤال الخطير" — PLACEHOLDER (not built yet)
export const C12: React.FC<{t: number}> = ({t}) => (
  <Stage bg="#0F062B">
    <NightScreen>
      <NightSky t={t} id="ph-C12" />
      <GlowText text={"السؤال الخطير"} x={960} y={500} size={84} tone="gold" id="ph-t-C12" />
      <GlowText text={`C12 · ${t.toFixed(1)}`} x={960} y={640} size={48} id="ph-s-C12" />
    </NightScreen>
  </Stage>
);
