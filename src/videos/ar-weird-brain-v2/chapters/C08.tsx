import React from 'react';
import {Stage} from '../../../kit/stage';
import {GlowText, NightScreen, NightSky} from '../../../kit/night';

// C08 · 423.22–497.98 s · "التشبع الدلالي" — PLACEHOLDER (not built yet)
export const C08: React.FC<{t: number}> = ({t}) => (
  <Stage bg="#0F062B">
    <NightScreen>
      <NightSky t={t} id="ph-C08" />
      <GlowText text={"التشبع الدلالي"} x={960} y={500} size={84} tone="gold" id="ph-t-C08" />
      <GlowText text={`C08 · ${t.toFixed(1)}`} x={960} y={640} size={48} id="ph-s-C08" />
    </NightScreen>
  </Stage>
);
