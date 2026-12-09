import React from 'react';
import {Stage} from '../../../kit/stage';
import {GlowText, NightScreen, NightSky} from '../../../kit/night';

// C09 · 497.98–571.82 s · "الديجافو" — PLACEHOLDER (not built yet)
export const C09: React.FC<{t: number}> = ({t}) => (
  <Stage bg="#0F062B">
    <NightScreen>
      <NightSky t={t} id="ph-C09" />
      <GlowText text={"الديجافو"} x={960} y={500} size={84} tone="gold" id="ph-t-C09" />
      <GlowText text={`C09 · ${t.toFixed(1)}`} x={960} y={640} size={48} id="ph-s-C09" />
    </NightScreen>
  </Stage>
);
