/**
 * Royals — two new faceless StoryPerson types for the Habsburg story (C03), drawn in the cast's language (dark round
 * head + rim, thick outline, flat fills + one highlight). Candidates for kit/night-worlds STORY_ROLES.
 *  · EmpressZita — woman in a long dark gown, hair in a bun, a SMALL PILLBOX HAT with a short veil + one feather (1940s
 *    empress in exile), gold rim. The identifying detail = the little hat.
 *  · HabsburgEmperor — officer in a pale imperial tunic, medals, a red-white sash across the chest, officer cap, gold rim.
 * Origin: built for ar-lost-treasures (2026-11-29). Screen coordinates; (x, y) = between the feet (like StoryPerson).
 *
 * Props: everything StoryPerson takes (t, x, y, s, pose, flip, id, rim, prop …) — the look props are preset.
 *   EmpressZita: hatColor ('#2A2238') · gown ('#2B2540'). HabsburgEmperor: tunic ('#E6EAF2') · sash (true).
 * SILENT: characters — the scene's actions carry the sounds.
 */
import React from 'react';
import {phaseOf} from '../../../kit/anim';
import {StoryPerson} from '../../../kit/night-worlds';
import {OUT} from './util';

type SP = React.ComponentProps<typeof StoryPerson>;

/** the head centre (local, unscaled) exactly as StoryPerson computes it — so drawn hats ride its breathing/walk bob */
const headY = (t: number, id: string, pose?: string) => {
  const seed = phaseOf(id);
  const ph = t * 5.2 + seed;
  const bob = pose === 'walk' ? -(1 - Math.cos(2 * ph)) * 2.5 : 0;
  return -330 + Math.sin(t * 2 + seed) * 3 + bob;
};

export const EmpressZita: React.FC<SP & {gown?: string}> = ({gown = '#2B2540', hatColor = '#2A2238', ...p}) => {
  const t = p.t ?? 0, s = p.s ?? 1, hy = headY(t, p.id, p.pose), r = 78;
  return (
    <g>
      <StoryPerson role="woman" outfit="gown" body={gown} hair="bun" hairColor="#4A3426" {...p} />
      {/* the pillbox hat: tilted on the crown of the head, a short net veil and one feather */}
      <g transform={`translate(${p.x} ${p.y}) scale(${(p.flip ? -1 : 1) * s} ${s})`}>
        <g transform={`rotate(-14 ${8} ${hy - r * 0.9})`}>
          <path d={`M${-r * 0.62} ${hy - r * 0.58} Q${-r * 0.1} ${hy + r * 0.05} ${r * 0.62} ${hy - r * 0.58}`} fill="none" stroke="#C9C2E0" strokeWidth={3} strokeDasharray="5 5" opacity={0.75} />
          <path d={`M${-r * 0.56} ${hy - r * 0.86} L${-r * 0.5} ${hy - r * 1.24} Q0 ${hy - r * 1.36} ${r * 0.5} ${hy - r * 1.24} L${r * 0.56} ${hy - r * 0.86} Q0 ${hy - r * 0.74} ${-r * 0.56} ${hy - r * 0.86} Z`}
            fill={hatColor} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
          <path d={`M${-r * 0.42} ${hy - r * 1.14} Q0 ${hy - r * 1.24} ${r * 0.42} ${hy - r * 1.14}`} fill="none" stroke="#5A4E7A" strokeWidth={6} strokeLinecap="round" />
          <rect x={-r * 0.56} y={hy - r * 0.98} width={r * 1.12} height={r * 0.13} rx={4} fill="#C8283A" stroke={OUT} strokeWidth={4} />
          <path d={`M${r * 0.38} ${hy - r * 1.2} Q${r * 1.05} ${hy - r * 1.75} ${r * 1.25} ${hy - r * 1.55} Q${r * 0.9} ${hy - r * 1.42} ${r * 0.48} ${hy - r * 1.08} Z`}
            fill="#F4F1EA" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        </g>
      </g>
    </g>
  );
};

export const HabsburgEmperor: React.FC<SP & {tunic?: string; sash?: boolean}> = ({tunic = '#E6EAF2', sash = true, ...p}) => {
  const t = p.t ?? 0, s = p.s ?? 1, hy = headY(t, p.id, p.pose);
  return (
    <g>
      <StoryPerson role="officer" body={tunic} hatColor="#1E2A4E" medals {...p} />
      {sash && (
        <g transform={`translate(${p.x} ${p.y}) scale(${(p.flip ? -1 : 1) * s} ${s})`}>
          {/* the imperial sash: shoulder → opposite hip, red with a white middle stripe */}
          <path d={`M-58 ${hy + 128} L-30 ${hy + 112} L62 ${hy + 258} L36 ${hy + 272} Z`} fill="#C8283A" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
          <path d={`M-44 ${hy + 120} L49 ${hy + 265}`} stroke="#F4F1EA" strokeWidth={7} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};
