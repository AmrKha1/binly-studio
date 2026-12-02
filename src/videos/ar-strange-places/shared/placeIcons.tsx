/**
 * placeIcons — code-drawn fallback icons for the GlobeBoard's icon discs (used while / where the Flow tiles are missing).
 * Each is `(s) => SVG` drawn inside a circle of diameter s centred at 0,0 (the disc clips it): crater · fire · flamingo ·
 * tree · pools · whale · eye · question. Flat colours, thick dark outline, one highlight — the night-object recipe.
 * Origin: ar-strange-places (2026-12-01). Pass as a station icon: `icon: {draw: PLACE_ICONS.fire}`.
 */
import React from 'react';
import {OUT} from './util';

type Draw = (s: number) => React.ReactNode;

const crater: Draw = (s) => {
  const k = s / 150;
  return (
    <g transform={`scale(${k})`}>
      <rect x={-80} y={-80} width={160} height={80} fill="#F2B866" />
      <rect x={-80} y={0} width={160} height={80} fill="#D99A4E" />
      <ellipse cx={0} cy={10} rx={58} ry={26} fill="#8A5A2E" stroke={OUT} strokeWidth={5} />
      <ellipse cx={0} cy={18} rx={40} ry={14} fill="#FFFFFF" stroke={OUT} strokeWidth={4} />
      <ellipse cx={-10} cy={15} rx={14} ry={4} fill="#DCEBFF" />
      <path d="M-80 -2 Q-40 -12 0 -16 Q40 -12 80 -2" fill="none" stroke="#FFE1A8" strokeWidth={4} opacity={0.8} />
    </g>
  );
};
const fire: Draw = (s) => {
  const k = s / 150;
  return (
    <g transform={`scale(${k})`}>
      <rect x={-80} y={20} width={160} height={60} fill="#3A2A30" />
      <ellipse cx={0} cy={30} rx={60} ry={18} fill="#2A1418" stroke={OUT} strokeWidth={5} />
      <path d="M-34 30 Q-46 -10 -18 -30 Q-20 -6 -4 -14 Q-8 -46 18 -62 Q12 -28 34 -18 Q48 6 34 30 Z" fill="#FF6A1C" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-16 30 Q-22 6 -6 -6 Q-2 8 8 2 Q8 -18 20 -26 Q22 0 26 12 Q28 24 20 30 Z" fill="#FFC928" />
      <ellipse cx={0} cy={30} rx={60} ry={18} fill="none" stroke="#FF8A2E" strokeWidth={4} opacity={0.9} />
    </g>
  );
};
const flamingo: Draw = (s) => {
  const k = s / 150;
  return (
    <g transform={`scale(${k})`}>
      <rect x={-80} y={24} width={160} height={60} fill="#C2403E" />
      <path d="M-80 30 Q-40 22 0 30 Q40 38 80 28" fill="none" stroke="#F08A7A" strokeWidth={4} />
      <path d="M6 28 L6 4 M14 28 L14 6" stroke={OUT} strokeWidth={5} strokeLinecap="round" />
      <path d="M6 28 L6 4 M14 28 L14 6" stroke="#F58AA8" strokeWidth={2.5} strokeLinecap="round" />
      <ellipse cx={10} cy={-10} rx={30} ry={18} fill="#F58AA8" stroke={OUT} strokeWidth={5} />
      <path d="M-14 -14 Q-30 -40 -12 -58 Q0 -66 2 -54" fill="none" stroke={OUT} strokeWidth={13} strokeLinecap="round" />
      <path d="M-14 -14 Q-30 -40 -12 -58 Q0 -66 2 -54" fill="none" stroke="#F58AA8" strokeWidth={7} strokeLinecap="round" />
      <path d="M0 -58 L12 -50 L4 -44 Z" fill="#2A1A20" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
      <path d="M18 -18 Q28 -14 34 -6" fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.6} />
    </g>
  );
};
const tree: Draw = (s) => {
  const k = s / 150;
  return (
    <g transform={`scale(${k})`}>
      <rect x={-80} y={36} width={160} height={50} fill="#6A5A70" />
      <path d="M-6 40 L-4 0 L-26 -22 M-4 0 L0 -12 L22 -24 M0 -12 L2 -28 M-4 8 L10 -4" stroke={OUT} strokeWidth={11} strokeLinecap="round" fill="none" />
      <path d="M-6 40 L-4 0 L-26 -22 M-4 0 L0 -12 L22 -24 M0 -12 L2 -28 M-4 8 L10 -4" stroke="#B9A88E" strokeWidth={6} strokeLinecap="round" fill="none" />
      <path d="M-58 -22 Q-50 -62 0 -66 Q50 -62 58 -22 Q30 -30 0 -28 Q-30 -30 -58 -22 Z" fill="#3E8A3A" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-40 -46 Q-14 -60 18 -56" fill="none" stroke="#7FCB5A" strokeWidth={5} strokeLinecap="round" />
      <path d="M-4 18 L-4 34" stroke="#B01A2A" strokeWidth={4} strokeLinecap="round" />
    </g>
  );
};
const pools: Draw = (s) => {
  const k = s / 150;
  return (
    <g transform={`scale(${k})`}>
      <rect x={-80} y={-80} width={160} height={160} fill="#E9C94A" />
      {[[-30, -20, 30, '#2BD17E'], [26, -6, 24, '#57D9FA'], [-6, 30, 26, '#F2E35A'], [36, 40, 14, '#E8743A']].map(([x, y, r, c], i) => (
        <g key={i}>
          <ellipse cx={x as number} cy={y as number} rx={(r as number) + 6} ry={(r as number) * 0.8 + 6} fill="#F7E7A0" stroke={OUT} strokeWidth={4} />
          <ellipse cx={x as number} cy={y as number} rx={r as number} ry={(r as number) * 0.8} fill={c as string} />
          <ellipse cx={(x as number) - (r as number) * 0.3} cy={(y as number) - (r as number) * 0.3} rx={(r as number) * 0.3} ry={(r as number) * 0.15} fill="#FFFFFF" opacity={0.6} />
        </g>
      ))}
    </g>
  );
};
const whale: Draw = (s) => {
  const k = s / 150;
  return (
    <g transform={`scale(${k})`}>
      <rect x={-80} y={20} width={160} height={60} fill="#D9A05A" />
      <path d="M-62 4 Q-60 -16 -36 -18 L40 -12 Q56 -10 66 -22 L64 -2 Q56 4 40 4 Z" fill="#F4E6C8" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      {Array.from({length: 9}, (_, i) => (
        <path key={i} d={`M${-26 + i * 7} -14 Q${-24 + i * 7} 2 ${-28 + i * 7} 14`} fill="none" stroke={OUT} strokeWidth={4} strokeLinecap="round" />
      ))}
      <path d="M-62 4 L-48 6 M-56 -2 L-44 0" stroke={OUT} strokeWidth={3} />
      <path d="M44 4 L46 14 L52 16" fill="none" stroke="#FFC928" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={-50} cy={-8} r={4} fill={OUT} />
    </g>
  );
};
const eye: Draw = (s) => {
  const k = s / 150;
  return (
    <g transform={`scale(${k})`}>
      <rect x={-80} y={-80} width={160} height={160} fill="#E0A060" />
      {[62, 46, 30, 15].map((r, i) => (
        <circle key={r} r={r} fill={['#C98648', '#A86A3A', '#D9A86A', '#7A4A2A'][i]} stroke={OUT} strokeWidth={i === 0 ? 5 : 3} />
      ))}
      <circle cx={-6} cy={-6} r={5} fill="#FFFFFF" opacity={0.6} />
    </g>
  );
};
const question: Draw = (s) => {
  const k = s / 150;
  return (
    <g transform={`scale(${k})`}>
      <rect x={-80} y={-80} width={160} height={160} fill="#1A1240" />
      <text x={0} y={8} textAnchor="middle" dominantBaseline="central" fontSize={110} fontWeight={800} fill="#FFFFFF" stroke={OUT} strokeWidth={6} paintOrder="stroke">؟</text>
    </g>
  );
};

export const PLACE_ICONS = {crater, fire, flamingo, tree, pools, whale, eye, question} as const;
export type PlaceIconName = keyof typeof PLACE_ICONS;
