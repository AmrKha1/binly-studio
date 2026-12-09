import React from 'react';
import {Stage} from '../../../kit/stage';
import {GlowText, NightScreen, NightSky} from '../../../kit/night';

// C11 · 651.68–737.80 s · "نداء الفراغ" — PLACEHOLDER (not built yet)
export const C11: React.FC<{t: number}> = ({t}) => (
  <Stage bg="#0F062B">
    <NightScreen>
      <NightSky t={t} id="ph-C11" />
      <GlowText text={"نداء الفراغ"} x={960} y={500} size={84} tone="gold" id="ph-t-C11" />
      <GlowText text={`C11 · ${t.toFixed(1)}`} x={960} y={640} size={48} id="ph-s-C11" />
    </NightScreen>
  </Stage>
);
