import React from 'react';
import {Stage} from '../../../kit/stage';
import {GlowText, NightScreen, NightSky} from '../../../kit/night';

// C02 · 28.17–56.59 s · "حفرة في نص الصحراء" — PLACEHOLDER (not built yet)
export const C02: React.FC<{t: number}> = ({t}) => (
  <Stage bg="#0F062B">
    <NightScreen>
      <NightSky t={t} id="ph-C02" />
      <GlowText text={"حفرة في نص الصحراء"} x={960} y={500} size={84} tone="gold" id="ph-t-C02" />
      <GlowText text={`C02 · ${t.toFixed(1)}`} x={960} y={640} size={48} id="ph-s-C02" />
    </NightScreen>
  </Stage>
);
