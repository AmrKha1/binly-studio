/**
 * Robber — a NEW StoryPerson type for ar-biggest-heists (Heathrow gang, Antwerp crew, Louvre suspects): a black knit
 * BALACLAVA with an eye slit (faceless rule: the slit is a darker band, no eyes), a dark jumper with a ribbed hem, dark
 * gloves, red rim #FF5A6A. A wrapper around kit StoryPerson (same body, breathing, walk cycle, poses, props) with the
 * balaclava drawn on the head in sync with StoryPerson's own bob. Promote to the kit as role 'robber' + hat 'balaclava'.
 * Origin: built for ar-biggest-heists (2026-11-28). Night look: thick dark outline, knit ribs, one highlight stripe.
 *
 * Props (as StoryPerson): x, y (between the feet) · s (1 ≈ 420 px tall) · t · id · pose (idle|point|up|hold|talk|shock|
 *   think|cheer|walk) · prop (any StoryProp, e.g. 'money', 'pickaxe', 'sign') · flip · rim ('#FF5A6A') · body ('#24222E')
 *   · bag? (a loot sack on his back, true/false) · lb role 'head' via StoryPerson.
 * SILENT: a character — the shot gives him his entrance and sounds.
 */
import React from 'react';
import {phaseOf} from '../../../kit/anim';
import {StoryPerson, StoryPose, StoryProp} from '../../../kit/night-worlds';
import {OUT} from './util';

export type RobberProps = {
  x: number; y: number; s?: number; t?: number; id: string; pose?: StoryPose; prop?: StoryProp; flip?: boolean;
  rim?: string; body?: string; bag?: boolean;
};

export const Robber: React.FC<RobberProps> = ({x, y, s = 1, t = 0, id, pose = 'idle', prop, flip, rim = '#FF5A6A', body = '#24222E', bag = false}) => {
  // the same head bob StoryPerson uses (kit/night-worlds), so the balaclava sits exactly on the head
  const seed = phaseOf(id);
  const ph = t * 5.2 + seed;
  const bob = pose === 'walk' ? -(1 - Math.cos(2 * ph)) * 2.5 : 0;
  const b = Math.sin(t * 2 + seed) * 3 + bob;
  const head = -330 + b, r = 70;
  const ribs = [-46, -30, -14, 2, 18, 34, 50];
  return (
    <g>
      {bag && (
        <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
          <path d={`M-150 ${-250 + b} Q-170 ${-140 + b} -110 ${-110 + b} Q-40 ${-100 + b} -46 ${-200 + b} Q-60 ${-262 + b} -110 ${-268 + b} Q-140 ${-270 + b} -150 ${-250 + b} Z`} fill="#3A3448" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
          <path d={`M-108 ${-268 + b} Q-96 ${-286 + b} -84 ${-266 + b}`} fill="none" stroke={OUT} strokeWidth={7} />
          <rect x={-136} y={-236 + b} width={12} height={70} rx={6} fill="#FFFFFF" opacity={0.18} />
        </g>
      )}
      <StoryPerson x={x} y={y} s={s} t={t} id={id} pose={pose} prop={prop} flip={flip} rim={rim} outfit="hoodie" body={body} />
      <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
        <defs>
          <clipPath id={`rb-${id}`}><circle cx={0} cy={head} r={r} /></clipPath>
        </defs>
        {/* knit balaclava over the head (inside the rim) */}
        <circle cx={0} cy={head} r={r} fill="#2C2A36" />
        <g clipPath={`url(#rb-${id})`}>
          {ribs.map((dx) => <line key={dx} x1={dx} y1={head - r} x2={dx} y2={head + r} stroke="#3A3846" strokeWidth={7} />)}
          {/* the eye slit: a darker band, no eyes */}
          <rect x={-r * 0.78} y={head - 22} width={r * 1.5} height={28} rx={14} fill="#07050C" />
          <rect x={-r * 0.78} y={head - 22} width={r * 1.5} height={28} rx={14} fill="none" stroke="#4A4858" strokeWidth={4} />
          {/* a highlight stripe on the crown */}
          <path d={`M${-r * 0.55} ${head - r * 0.55} Q${-r * 0.1} ${head - r * 0.95} ${r * 0.4} ${head - r * 0.72}`} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.18} />
        </g>
        {/* the little knit top */}
        <path d={`M-16 ${head - r + 4} Q0 ${head - r - 20} 16 ${head - r + 4} Z`} fill="#2C2A36" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      </g>
    </g>
  );
};
