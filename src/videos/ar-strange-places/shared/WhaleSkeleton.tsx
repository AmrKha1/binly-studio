/**
 * WhaleSkeleton — the walking whale (a Basilosaurus-like ancient whale, side view, ≈ 1300 px long at s = 1): long skull
 * with teeth, a long row of vertebrae with spines, ribs, a front flipper, and TWO TINY HIND LEGS near the tail (thigh +
 * shin + toes ≈ 60 px). Ivory bones with thick dark outlines and one shade; `fossil` = ochre bones half buried under a sand
 * bank; `flesh` turns the bones into the living animal (a sleek blue-grey body with a pale belly drawn over the same
 * spine, an eye, the little legs still there) and `swim` gives the whole spine a travelling body wave.
 * Origin: built for ar-strange-places (2026-12-01). Screen coordinates (inside NightScreen).
 *
 * Props: t · id · x, y (centre of the spine) · s (1) · flip (false = head on the LEFT) · at? (reference pop) ·
 *   legsAt? (the hind legs light up gold + a ring pulse + a small wiggle) · flesh? {at, to (end time; default at + 1.2)} ·
 *   fossil? (sand-buried look) · swim? (body wave; on by itself once flesh is done) · measure? {at, label} (a gold
 *   Measure line over its length + pill) · glow ('#FFC928').
 * Helper: whaleLegsXY(props) → screen point of the hind legs (for a Callout / pill).
 * Sounds: pop (appears) · sparkle + ding (legs) · sparkle + water (flesh) · Measure's own sound.
 */
import React from 'react';
import {clamp01, ease, lerp, popRef} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {Measure} from '../../../kit/night-story';
import {cueSfx} from '../../../kit/sfx';
import {OUT, mixH} from './util';

export type WhaleSkeletonProps = {
  t: number; id: string; x: number; y: number; s?: number; flip?: boolean; at?: number;
  legsAt?: number; flesh?: {at: number; to?: number}; fossil?: boolean; swim?: boolean;
  measure?: {at: number; label: string}; glow?: string;
};

const X0 = -650, X1 = 650, LEGX = 250;

/** screen position of the hind legs */
export const whaleLegsXY = (P: Pick<WhaleSkeletonProps, 'x' | 'y' | 's' | 'flip'>): [number, number] => {
  const s = P.s ?? 1;
  return [P.x + (P.flip ? -1 : 1) * LEGX * s, P.y + 70 * s];
};

export const WhaleSkeleton: React.FC<WhaleSkeletonProps> = ({t, id, x, y, s = 1, flip = false, at, legsAt, flesh, fossil = false, swim, measure, glow = '#FFC928'}) => {
  if (at !== undefined && t < at) return null;
  const g = uid('whale', id);
  const q = at !== undefined ? popRef(clamp01((t - at) / 0.3)) : {s: 1, o: 1};
  if (at !== undefined) cueSfx('pop', `wh-in-${id}-${at}`, t < at + 0.3, x, {at, hit: 0.125});
  const fl = flesh ? ease.inOut(clamp01((t - flesh.at) / Math.max(0.2, (flesh.to ?? flesh.at + 1.2) - flesh.at))) : 0;
  if (flesh) {
    cueSfx('sparkle', `wh-fl-${id}`, t >= flesh.at && t < flesh.at + 0.3, x, {at: flesh.at, hit: 0.3});
    cueSfx('water', `wh-flw-${id}`, t >= flesh.at && t < flesh.at + 0.3, x, {at: flesh.at + 0.2, hit: 0.3, gain: 0.6});
  }
  const lg = legsAt !== undefined && t >= legsAt ? t - legsAt : -1;
  if (legsAt !== undefined) {
    cueSfx('ding', `wh-legs-${id}`, lg >= 0 && lg < 0.3, x + LEGX * s, {at: legsAt, hit: 0.1});
    cueSfx('sparkle', `wh-legs2-${id}`, lg >= 0 && lg < 0.3, x + LEGX * s, {at: legsAt + 0.05, hit: 0.2, gain: 0.7});
  }
  const swimOn = swim ?? fl >= 1;
  const waveAmp = (swimOn ? 1 : 0) * 22 + fl * 6;
  // the spine: y(u) along x with a travelling wave stronger toward the tail
  const spineY = (xx: number) => {
    const u = (xx - X0) / (X1 - X0);
    return Math.sin(u * Math.PI * 1.4 - t * 3.2) * waveAmp * Math.pow(u, 1.6) + Math.sin(u * Math.PI) * -10;
  };
  const bone = fossil ? '#E2BE84' : '#F4E6C8', boneSh = fossil ? '#B98E52' : '#D9C49A';

  // body thickness profile (half heights: top / bottom)
  const thTop = (xx: number) => {
    const u = (xx - X0) / (X1 - X0);
    return u < 0.12 ? lerp(12, 84, Math.sqrt(u / 0.12)) : lerp(84, 12, Math.pow((u - 0.12) / 0.88, 1.3));
  };
  const thBot = (xx: number) => thTop(xx) * 1.25;
  const N = 60, xs = Array.from({length: N + 1}, (_, i) => X0 + (i / N) * (X1 - X0));
  const bodyD = 'M' + xs.map((xx) => `${xx.toFixed(1)} ${(spineY(xx) - thTop(xx)).toFixed(1)}`).join(' L') + ' L' + [...xs].reverse().map((xx) => `${xx.toFixed(1)} ${(spineY(xx) + thBot(xx)).toFixed(1)}`).join(' L') + ' Z';
  const bellyD = 'M' + xs.map((xx) => `${xx.toFixed(1)} ${(spineY(xx) + thBot(xx) * 0.25).toFixed(1)}`).join(' L') + ' L' + [...xs].reverse().map((xx) => `${xx.toFixed(1)} ${(spineY(xx) + thBot(xx)).toFixed(1)}`).join(' L') + ' Z';

  // vertebrae positions
  const VN = 36;
  const verts = Array.from({length: VN}, (_, i) => {
    const xx = lerp(-430, 630, i / (VN - 1));
    const sz = lerp(30, 10, Math.pow(i / (VN - 1), 1.1));
    return {xx, yy: spineY(xx), sz};
  });
  const ribs = Array.from({length: 13}, (_, i) => {
    const xx = -400 + i * 30, yy = spineY(xx), len = lerp(150, 85, i / 12) * (i < 2 ? 0.8 : 1);
    return `M${xx} ${yy + 6} Q${xx - 10} ${yy + len * 0.6} ${xx + len * 0.32} ${yy + len}`;
  });
  const wig = lg >= 0 ? Math.sin(lg * 14) * 14 * Math.exp(-lg * 1.6) : 0;
  const legLit = lg >= 0 ? ease.out(clamp01(lg / 0.3)) : 0;
  const legY = spineY(LEGX) + 26;
  const legCol = legLit > 0 ? mixH(fl > 0.5 ? '#6F8CA4' : bone, glow, legLit) : fl > 0.5 ? '#6F8CA4' : bone;
  const legs = (
    <g transform={`translate(${LEGX} ${legY}) rotate(${wig})`}>
      {[0, 14].map((dx, i) => (
        <g key={i} transform={`translate(${dx} 0)`} opacity={i ? 0.75 : 1}>
          <path d="M0 0 L10 30 L-4 56 L8 62 M-4 56 L-12 64 M-4 56 L-2 66" fill="none" stroke={OUT} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M0 0 L10 30 L-4 56 L8 62 M-4 56 L-12 64 M-4 56 L-2 66" fill="none" stroke={legCol} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
    </g>
  );

  const skull = (
    <g>
      <path d={`M-650 ${spineY(-650) + 4} L-470 ${spineY(-470) - 40} Q-430 ${spineY(-430) - 46} -420 ${spineY(-420) - 10} L-420 ${spineY(-420) + 30} Q-470 ${spineY(-470) + 40} -560 ${spineY(-560) + 26} Z`} fill={bone} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      <path d={`M-640 ${spineY(-640) + 10} L-450 ${spineY(-450) + 36}`} stroke={OUT} strokeWidth={5} />
      {Array.from({length: 9}, (_, i) => {
        const xx = -625 + i * 19, yy = spineY(xx) + 10 + i * 2.6;
        return <path key={i} d={`M${xx} ${yy} l6 ${i % 2 ? 14 : 18} l6 ${i % 2 ? -14 : -18}`} fill="#FFFFFF" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />;
      })}
      <circle cx={-478} cy={spineY(-478) - 14} r={14} fill={OUT} />
      <path d={`M-600 ${spineY(-600) - 6} Q-540 ${spineY(-540) - 30} -480 ${spineY(-480) - 36}`} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.5} />
    </g>
  );

  const flipper = (big: boolean) => (
    <g transform={`translate(-360 ${spineY(-360) + 60}) rotate(${big ? 28 + Math.sin(t * 3) * 6 : 32})`}>
      <path d="M0 0 Q30 40 20 110 Q4 124 -10 104 Q-14 50 0 0 Z" fill={big ? '#58758E' : bone} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      {!big && [0, 1, 2, 3].map((i) => <path key={i} d={`M${2 + i * 4} ${30} L${-4 + i * 7} ${100 - i * 4}`} stroke={OUT} strokeWidth={3} />)}
    </g>
  );

  const [lx, ly] = whaleLegsXY({x, y, s, flip});
  return (
    <g>
      <g transform={`translate(${x} ${y}) scale(${((flip ? -1 : 1) * s * q.s).toFixed(4)} ${(s * q.s).toFixed(4)})`} opacity={q.o}>
        <defs>
          <linearGradient id={g + 'b'} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3E5A74" /><stop offset="0.55" stopColor="#6F8CA4" /><stop offset="1" stopColor="#8FA8BC" />
          </linearGradient>
          <filter id={g + 'gl'} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={12} /></filter>
        </defs>
        <rect x={X0} y={-120} width={X1 - X0} height={260} fill="none" stroke="none" {...lb('object', id)} />
        {/* the bones */}
        <g opacity={1 - fl}>
          {ribs.map((d, i) => <path key={i} d={d} fill="none" stroke={OUT} strokeWidth={11} strokeLinecap="round" />)}
          {ribs.map((d, i) => <path key={'c' + i} d={d} fill="none" stroke={bone} strokeWidth={6} strokeLinecap="round" />)}
          {verts.map((v, i) => (
            <g key={i}>
              <path d={`M${v.xx} ${v.yy} L${v.xx + v.sz * 0.5} ${v.yy - v.sz * 1.8}`} stroke={OUT} strokeWidth={Math.max(5, v.sz * 0.45)} strokeLinecap="round" />
              <path d={`M${v.xx} ${v.yy} L${v.xx + v.sz * 0.5} ${v.yy - v.sz * 1.8}`} stroke={boneSh} strokeWidth={Math.max(2, v.sz * 0.22)} strokeLinecap="round" />
              <rect x={v.xx - v.sz * 0.62} y={v.yy - v.sz * 0.55} width={v.sz * 1.24} height={v.sz * 1.1} rx={v.sz * 0.3} fill={bone} stroke={OUT} strokeWidth={Math.max(3, v.sz * 0.2)} />
            </g>
          ))}
          {flipper(false)}
          {skull}
        </g>
        {/* the living whale */}
        {fl > 0 && (
          <g opacity={fl}>
            <path d={bodyD} fill={`url(#${g}b)`} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
            <path d={bellyD} fill="#D8E6EE" opacity={0.9} />
            <path d={bodyD} fill="none" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
            <path d={`M${X1 - 10} ${spineY(X1)} l40 -46 l-14 46 l14 46 Z`} fill="#58758E" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
            <path d={`M-640 ${spineY(-640) + 12} Q-560 ${spineY(-560) + 22} -490 ${spineY(-490) + 18}`} fill="none" stroke={OUT} strokeWidth={5} strokeLinecap="round" />
            <circle cx={-500} cy={spineY(-500) - 12} r={9} fill={OUT} />
            <circle cx={-503} cy={spineY(-503) - 15} r={3} fill="#FFFFFF" />
            <path d={`M-560 ${spineY(-560) - 40} Q-300 ${spineY(-300) - 70} 100 ${spineY(100) - 40}`} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.25} />
            {flipper(true)}
          </g>
        )}
        {/* the tiny hind legs (always drawn on top so the story beat reads) */}
        {legLit > 0 && <circle cx={LEGX + 6} cy={legY + 34} r={60} fill={glow} opacity={0.55 * legLit} filter={`url(#${g}gl)`} />}
        {lg >= 0 && lg < 0.8 && <circle cx={LEGX + 6} cy={legY + 34} r={lerp(20, 120, ease.out(lg / 0.8))} fill="none" stroke={glow} strokeWidth={7 * (1 - lg / 0.8)} opacity={1 - lg / 0.8} />}
        {legs}
        {/* the sand bank over a fossil */}
        {fossil && (
          <path d={`M${X0 - 120} 40 Q-420 10 -200 46 Q40 80 260 38 Q480 4 ${X1 + 120} 44 L${X1 + 120} 220 L${X0 - 120} 220 Z`} fill="#E9B970" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
        )}
      </g>
      {measure && (
        <Measure t={t} at={measure.at} x1={x + X0 * s} y1={y - 150 * s} x2={x + X1 * s} y2={y - 150 * s} label={measure.label} id={`${id}-m`} />
      )}
      {/* (lx, ly) = the legs, exported via whaleLegsXY */}
      <circle cx={lx} cy={ly} r={0} fill="none" />
    </g>
  );
};
