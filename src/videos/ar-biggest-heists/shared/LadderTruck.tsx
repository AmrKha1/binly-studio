/**
 * LadderTruck — the Louvre break-in (ar-biggest-heists C05): a furniture-lift truck (side view, NO lettering) drives in
 * and brakes (`arriveAt`, from → x, a small nose dip), its lift ladder rises off the roof and EXTENDS diagonally to a
 * target point (a first-floor window, `to` in screen px), a platform rides up with 2 small faceless workers (hardhat +
 * hi-vis vest), then `escapeAt`: two motor scooters with riders speed off (speed lines).
 * Origin: built for ar-biggest-heists (2026-11-28). Night look: thick dark outlines, metal/paint gradients, a highlight
 * stripe, headlight glow. Screen coordinates; (x, y) = the truck's centre on the road line (wheels touch y).
 *
 * Props: t · x · y · s (1) · id · flip? (false = cab on the LEFT, drives in from the right) · from? (start x; default
 *   off-frame on the cab's side opposite) · arriveAt? (default: parked) · arriveDur (2) · extendAt? · extendDur (1.6) ·
 *   to? {x, y} (ladder tip, screen px; default up-left) · rideAt? · rideDur (1.8) · workers (2) · escapeAt? · escapeDir
 *   (−1 = to the left) · color ('#E8ECF5' box) · cab ('#2F6BD8').
 * Sounds: rumble (driving in) · thump (stops) · rise (ladder hydraulics, extend + ride) · whoosh ×2 (scooters).
 */
import React from 'react';
import {clamp01, ease} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {StoryPerson} from '../../../kit/night-worlds';
import {moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {OUT, mixH, progOff} from './util';

export type LadderTruckProps = {
  t: number; x: number; y: number; s?: number; id: string; flip?: boolean; from?: number; arriveAt?: number; arriveDur?: number;
  extendAt?: number; extendDur?: number; to?: {x: number; y: number}; rideAt?: number; rideDur?: number; workers?: number;
  escapeAt?: number; escapeDir?: number; color?: string; cab?: string;
};

const wheel = (cx: number, r: number, rot: number, k: string) => (
  <g key={k} transform={`translate(${cx} ${-r})`}>
    <circle r={r} fill="#1A1A24" stroke={OUT} strokeWidth={6} />
    <circle r={r * 0.55} fill="#B9C0CC" stroke={OUT} strokeWidth={4} />
    <g transform={`rotate(${rot})`}>{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={0} y1={0} x2={0} y2={-r * 0.5} transform={`rotate(${i * 72})`} stroke="#5A6278" strokeWidth={5} />)}</g>
    <circle r={r * 0.16} fill="#5A6278" />
  </g>
);

/** a motor scooter with a seated faceless rider, facing +x (local, wheels on y = 0) */
const Scooter: React.FC<{t: number; rim: string; body: string; seed: number}> = ({t, rim, body, seed}) => {
  const rot = t * 900 + seed * 40;
  return (
    <g>
      {wheel(-62, 26, rot, 'a')}
      {wheel(66, 26, rot, 'b')}
      <path d="M-92 -40 Q-90 -74 -50 -74 H20 Q40 -74 52 -60 L76 -96 L92 -92 L72 -40 Q60 -22 40 -26 H-70 Q-92 -26 -92 -40 Z" fill={body} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-70 -66 H10" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.45} />
      <path d="M76 -96 L64 -128 L84 -132" fill="none" stroke={OUT} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={92} cy={-80} r={9} fill="#FFF4C2" stroke={OUT} strokeWidth={3} />
      {/* rider */}
      <path d="M-40 -74 Q-46 -150 -6 -160 Q24 -150 30 -120 L64 -128 L60 -116 L22 -104 Q8 -80 -6 -74 Z" fill="#F2C200" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-30 -130 H18" stroke="#FFFFFF" strokeWidth={6} opacity={0.8} />
      <path d="M-6 -74 L30 -44 L50 -42" fill="none" stroke={OUT} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-6 -74 L30 -44 L50 -42" fill="none" stroke="#1E2440" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={-4} cy={-186} r={30} fill="#16121F" stroke={rim} strokeWidth={6} />
      <path d="M-34 -188 Q-34 -222 -4 -222 Q28 -222 28 -190 Z" fill="#2A2A36" stroke={OUT} strokeWidth={5} />
      <path d="M-24 -206 Q-12 -216 4 -214" fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.5} strokeLinecap="round" />
    </g>
  );
};

export const LadderTruck: React.FC<LadderTruckProps> = ({
  t, x, y, s = 1, id, flip = false, from, arriveAt, arriveDur = 2, extendAt, extendDur = 1.6, to, rideAt, rideDur = 1.8, workers = 2,
  escapeAt, escapeDir = -1, color = '#E8ECF5', cab = '#2F6BD8',
}) => {
  const g = uid('ltruck', id);
  const dir = flip ? -1 : 1; // +1: cab on the left (front = −x)
  const start = from ?? x + dir * 1500;
  if (arriveAt !== undefined) {
    cueSfx('rumble', `lt-${id}-in-${arriveAt}`, t >= arriveAt && t < arriveAt + 0.3, start, {at: arriveAt, hit: 0.5, gain: 0.6});
    cueSfx('thump', `lt-${id}-stop-${arriveAt}`, t >= arriveAt + arriveDur && t < arriveAt + arriveDur + 0.3, x, {at: arriveAt + arriveDur, hit: 0.05, gain: 0.8});
  }
  if (extendAt !== undefined) cueSfx('rise', `lt-${id}-ext-${extendAt}`, t >= extendAt && t < extendAt + 0.3, x, {at: extendAt, hit: extendDur * 0.6, gain: 0.7});
  if (rideAt !== undefined) cueSfx('rise', `lt-${id}-ride-${rideAt}`, t >= rideAt && t < rideAt + 0.3, x, {at: rideAt, hit: rideDur * 0.6, gain: 0.5});
  if (escapeAt !== undefined) [0, 1].forEach((k) => cueSfx('whoosh', `lt-${id}-esc${k}-${escapeAt}`, t >= escapeAt + k * 0.35 && t < escapeAt + k * 0.35 + 0.3, x, {at: escapeAt + k * 0.35, hit: 0.4}));

  const tx = arriveAt === undefined ? x : moveTo(t, arriveAt, start, x, arriveDur, ease.out);
  const travelled = Math.abs(tx - start);
  const stopD = arriveAt === undefined ? -1 : t - arriveAt - arriveDur;
  const dip = stopD > 0 && stopD < 0.7 ? 1.6 * Math.sin((stopD / 0.7) * Math.PI) * (1 - stopD / 0.7) : 0;
  const wr = (travelled / (40 * s)) * (180 / Math.PI) * (dir === 1 ? -1 : 1);

  // ladder (screen coords)
  const piv: [number, number] = [tx + dir * 250 * s, y - 296 * s];
  const tip = to ?? {x: piv[0] - dir * 520, y: piv[1] - 420};
  const full = Math.hypot(tip.x - piv[0], tip.y - piv[1]);
  const aT = Math.atan2(tip.y - piv[1], tip.x - piv[0]);
  const a0 = dir === 1 ? Math.PI : 0; // lying on the roof, toward the cab
  const raise = extendAt === undefined ? 0 : ease.inOut(clamp01((t - extendAt) / 0.6));
  let da = aT - a0;
  while (da > Math.PI) da -= 2 * Math.PI;
  while (da < -Math.PI) da += 2 * Math.PI;
  const ang = a0 + da * raise;
  const L0 = 400 * s;
  const len = extendAt === undefined ? L0 : moveTo(t, extendAt + 0.6, L0, Math.max(L0, full), Math.max(0.4, extendDur - 0.6));
  const angD = (ang * 180) / Math.PI;
  const rw = 20 * s;
  const rungs = Math.floor(len / (38 * s));
  // platform
  const ru = rideAt === undefined ? 0.06 : moveTo(t, rideAt, 0.06, 0.9, rideDur);
  const bx = piv[0] + Math.cos(ang) * len * ru, by = piv[1] + Math.sin(ang) * len * ru;
  const showPlat = extendAt !== undefined && t >= extendAt + 0.3;
  // escape
  const esc = (k: number) => {
    if (escapeAt === undefined || t < escapeAt + k * 0.35) return null;
    const u = clamp01((t - escapeAt - k * 0.35) / 1.6);
    const sx0 = tx + dir * (-40 - k * 180) * s;
    const sx = sx0 + escapeDir * 1700 * ease.in(u);
    const o = 1 - clamp01((u - 0.85) / 0.15);
    const lines = clamp01(u * 4);
    return (
      <g key={k} transform={`translate(${sx} ${y}) scale(${(escapeDir < 0 ? -1 : 1) * s * 0.95} ${s * 0.95})`} opacity={o}>
        {[0, 1, 2].map((i) => <line key={i} x1={-120 - i * 20} x2={-120 - i * 20 - 140 * lines} y1={-60 - i * 40} y2={-60 - i * 40} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.5 * lines} />)}
        <Scooter t={t} rim="#FF5A6A" body={k ? '#2A2A36' : '#3A3F55'} seed={k} />
      </g>
    );
  };

  return (
    <g {...lb('object', id)}>
      <defs>
        <linearGradient id={`${g}-bx`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mixH(color, '#FFFFFF', 0.4)} /><stop offset="1" stopColor={mixH(color, '#5E6880', 0.35)} /></linearGradient>
        <linearGradient id={`${g}-cb`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mixH(cab, '#FFFFFF', 0.25)} /><stop offset="1" stopColor={mixH(cab, '#000000', 0.3)} /></linearGradient>
        <linearGradient id={`${g}-ld`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2F5FA" /><stop offset="1" stopColor="#8E98AE" /></linearGradient>
        <radialGradient id={`${g}-hl`}><stop offset="0" stopColor="#FFF4C2" stopOpacity={0.8} /><stop offset="1" stopColor="#FFF4C2" stopOpacity={0} /></radialGradient>
      </defs>
      {/* truck body */}
      <g transform={`translate(${tx} ${y}) scale(${dir * s} ${s}) rotate(${-dip} -300 0)`}>
        <ellipse cx={0} cy={4} rx={340} ry={16} fill="#000" opacity={0.35} />
        <circle cx={-322} cy={-92} r={90} fill={`url(#${g}-hl)`} />
        <rect x={-300} y={-82} width={610} height={36} rx={8} fill="#2A2F44" stroke={OUT} strokeWidth={6} />
        <rect x={-140} y={-296} width={440} height={222} rx={12} fill={`url(#${g}-bx)`} stroke={OUT} strokeWidth={7} />
        <rect x={-122} y={-280} width={14} height={190} rx={7} fill="#FFFFFF" opacity={0.5} />
        {[0, 1, 2].map((i) => <line key={i} x1={-20 + i * 110} x2={-20 + i * 110} y1={-290} y2={-80} stroke={OUT} strokeWidth={3} opacity={0.25} />)}
        {/* cab */}
        <path d="M-150 -74 V-236 Q-150 -250 -164 -250 H-236 Q-256 -250 -268 -228 L-306 -150 Q-312 -136 -312 -120 V-74 Z" fill={`url(#${g}-cb)`} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
        <path d="M-166 -232 H-232 Q-244 -232 -252 -218 L-282 -158 H-166 Z" fill="#9FD8F5" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-196 -226 L-236 -166" stroke="#FFFFFF" strokeWidth={6} opacity={0.6} strokeLinecap="round" />
        <rect x={-312} y={-110} width={24} height={18} rx={4} fill="#FFF4C2" stroke={OUT} strokeWidth={3} />
        <rect x={-206} y={-140} width={30} height={8} rx={4} fill={OUT} opacity={0.6} />
        {/* ladder turntable */}
        <rect x={220} y={-322} width={70} height={30} rx={8} fill="#5A6278" stroke={OUT} strokeWidth={5} />
        {wheel(-226, 44, wr, 'w1')}
        {wheel(130, 44, wr, 'w2')}
        {wheel(228, 44, wr, 'w3')}
      </g>
      {/* the ladder (screen space) */}
      <g transform={`translate(${piv[0]} ${piv[1]}) rotate(${angD})`}>
        {[[0, len * 0.56, rw + 4 * s, 10 * s], [len * 0.5, len, rw - 2 * s, 8 * s]].map(([a, b, half, th], k) => (
          <g key={k}>
            <rect x={a} y={-half - th / 2} width={b - a} height={th} rx={th / 2} fill={`url(#${g}-ld)`} stroke={OUT} strokeWidth={4} />
            <rect x={a} y={half - th / 2} width={b - a} height={th} rx={th / 2} fill={`url(#${g}-ld)`} stroke={OUT} strokeWidth={4} />
          </g>
        ))}
        {Array.from({length: rungs}, (_, i) => {
          const rx = 20 * s + i * 38 * s;
          const half = rx < len * 0.53 ? rw + 4 * s : rw - 2 * s;
          return <line key={i} x1={rx} x2={rx} y1={-half} y2={half} stroke="#C9D0DE" strokeWidth={5 * s} />;
        })}
        <circle r={16 * s} fill="#5A6278" stroke={OUT} strokeWidth={4} />
      </g>
      {/* platform with the workers (stays level) */}
      {showPlat && (
        <g transform={`translate(${bx} ${by})`}>
          {Array.from({length: Math.max(0, Math.min(2, workers))}, (_, k) => (
            <StoryPerson key={k} x={(k ? 28 : -30) * s} y={-6 * s} s={0.24 * s} t={t} role="worker" hat="hardhat" outfit="vest" body="#F2C200" pose={k ? 'hold' : 'point'} flip={dir === 1} id={`${id}-wk${k}`} />
          ))}
          <rect x={-74 * s} y={-56 * s} width={148 * s} height={58 * s} rx={6 * s} fill="none" stroke={OUT} strokeWidth={10 * s} />
          <rect x={-74 * s} y={-56 * s} width={148 * s} height={58 * s} rx={6 * s} fill="#E8ECF5" fillOpacity={0.15} stroke="#C9D0DE" strokeWidth={5 * s} />
          <rect x={-80 * s} y={0} width={160 * s} height={14 * s} rx={4 * s} fill="#5A6278" stroke={OUT} strokeWidth={4} />
        </g>
      )}
      {esc(0)}
      {esc(1)}
    </g>
  );
};

/** helper re-export so chapters can place a matching window cut on the façade (progress of the ladder reaching it) */
export const ladderReach = (t: number, extendAt: number | undefined, extendDur = 1.6) => progOff(t, extendAt === undefined ? undefined : extendAt + 0.6, Math.max(0.4, extendDur - 0.6));
