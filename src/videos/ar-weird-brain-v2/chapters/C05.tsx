import React from 'react';
import {Stage} from '../../../kit/stage';
import {GlowText, NightScreen, NightSky} from '../../../kit/night';

// C05 · 217.26–275.70 s · "الاهتزاز الوهمي" — PLACEHOLDER (not built yet)
export const C05: React.FC<{t: number}> = ({t}) => (
  <Stage bg="#0F062B">
    <NightScreen>
      <NightSky t={t} id="ph-C05" />
      <GlowText text={"الاهتزاز الوهمي"} x={960} y={500} size={84} tone="gold" id="ph-t-C05" />
      <GlowText text={`C05 · ${t.toFixed(1)}`} x={960} y={640} size={48} id="ph-s-C05" />
    </NightScreen>
  </Stage>
);
