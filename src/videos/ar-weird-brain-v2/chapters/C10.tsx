import React from 'react';
import {Stage} from '../../../kit/stage';
import {GlowText, NightScreen, NightSky} from '../../../kit/night';

// C10 · 571.82–651.68 s · "الإحراج الليلي" — PLACEHOLDER (not built yet)
export const C10: React.FC<{t: number}> = ({t}) => (
  <Stage bg="#0F062B">
    <NightScreen>
      <NightSky t={t} id="ph-C10" />
      <GlowText text={"الإحراج الليلي"} x={960} y={500} size={84} tone="gold" id="ph-t-C10" />
      <GlowText text={`C10 · ${t.toFixed(1)}`} x={960} y={640} size={48} id="ph-s-C10" />
    </NightScreen>
  </Stage>
);
