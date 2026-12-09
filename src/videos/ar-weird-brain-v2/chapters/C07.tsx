import React from 'react';
import {Stage} from '../../../kit/stage';
import {GlowText, NightScreen, NightSky} from '../../../kit/night';

// C07 · 359.42–423.22 s · "الإحساس إن أحد يطالعك" — PLACEHOLDER (not built yet)
export const C07: React.FC<{t: number}> = ({t}) => (
  <Stage bg="#0F062B">
    <NightScreen>
      <NightSky t={t} id="ph-C07" />
      <GlowText text={"الإحساس إن أحد يطالعك"} x={960} y={500} size={84} tone="gold" id="ph-t-C07" />
      <GlowText text={`C07 · ${t.toFixed(1)}`} x={960} y={640} size={48} id="ph-s-C07" />
    </NightScreen>
  </Stage>
);
