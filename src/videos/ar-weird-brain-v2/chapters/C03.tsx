import React from 'react';
import {Stage} from '../../../kit/stage';
import {GlowText, NightScreen, NightSky} from '../../../kit/night';

// C03 · 104.28–158.70 s · "على طرف لساني" — PLACEHOLDER (not built yet)
export const C03: React.FC<{t: number}> = ({t}) => (
  <Stage bg="#0F062B">
    <NightScreen>
      <NightSky t={t} id="ph-C03" />
      <GlowText text={"على طرف لساني"} x={960} y={500} size={84} tone="gold" id="ph-t-C03" />
      <GlowText text={`C03 · ${t.toFixed(1)}`} x={960} y={640} size={48} id="ph-s-C03" />
    </NightScreen>
  </Stage>
);
