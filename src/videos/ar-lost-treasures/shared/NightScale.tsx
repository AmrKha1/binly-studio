/**
 * NightScale — a big golden balance scale in the night look (hero finish: gold gradients, a rim highlight, thick dark
 * outline, a soft gold halo built from its own shape, twinkling sparkles). A stepped pedestal, an ornate column, a crown
 * finial at the pivot, a beam with scrolled ends, two shallow pans on chains. Each pan holds art that DROPS in and settles;
 * the beam tilts on `tilts` with a damped spring (eased, a small overshoot, no linear motion); the pans hang plumb with a
 * little lag swing. Optional pill under each pan (it rides with the pan).
 * Origin: built for ar-lost-treasures (2026-11-29). Screen coordinates; (x, y) = the floor point under the column.
 *
 * Props: t · x, y · s (1 ≈ 1240 px wide, 700 px tall) · id · at? (pops in) · left? / right? [{src? | draw?(h), ar, h (art
 *   height, ≤ 300), at, dx?}] (dropped onto that pan) · tilts? [{at, angle}] (degrees, + = clockwise = the RIGHT pan goes
 *   DOWN; ±8…18 reads well) · pills? {left?, right?: {text, at, kind?}} · glow ('#FFC928') · out? (fades 0.2 s).
 * Sounds: pop (appears) · thump (each item lands) · swish (each tilt — the kit has no creak; soft swish reads as the beam).
 */
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, rand, spring} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {NPill, PillKind, Sparkle} from '../../../kit/night';
import {cueSfx} from '../../../kit/sfx';
import {OUT, popAt} from './util';

export type ScaleItem = {src?: string; draw?: (h: number) => React.ReactNode; ar: number; h: number; at: number; dx?: number};
export type NightScaleProps = {
  t: number; x: number; y: number; s?: number; id: string; at?: number;
  left?: ScaleItem[]; right?: ScaleItem[]; tilts?: {at: number; angle: number}[];
  pills?: {left?: {text: string; at: number; kind?: PillKind}; right?: {text: string; at: number; kind?: PillKind}};
  glow?: string; out?: number;
};

// geometry (local, floor y = 0)
const PIV_Y = -640, ARM = 440, HANG = 300, PAN_W = 330;

/** the beam angle at t: each tilt springs from the previous angle (damped, small overshoot) */
const beamAngle = (t: number, tilts: {at: number; angle: number}[], lag = 0) => {
  let a = 0;
  [...tilts].sort((p, q) => p.at - q.at).forEach((k) => {
    if (t < k.at + lag) return;
    const x = clamp01((t - k.at - lag) / 1.3);
    a = a + (k.angle - a) * spring(x, 0.28);
  });
  return a;
};

export const NightScale: React.FC<NightScaleProps> = ({t, x, y, s = 1, id, at, left = [], right = [], tilts = [], pills = {}, glow = '#FFC928', out}) => {
  if (at !== undefined && t < at) return null;
  const g = uid('nscale', id);
  const q = popAt(t, at);
  if (at !== undefined) cueSfx('pop', `nscale-${id}-${at}`, t >= at && t < at + 0.3, x, {at, hit: 0.125});
  tilts.forEach((k) => cueSfx('swish', `nscale-${id}-tilt-${k.at}`, t >= k.at && t < k.at + 0.3, x, {at: k.at, hit: 0.3, gain: 0.7}));
  const fade = out === undefined ? 1 : 1 - clamp01((t - out) / 0.2);
  if (fade <= 0) return null;

  const ang = beamAngle(t, tilts);
  const lagAng = beamAngle(t, tilts, 0.12);
  const rad = (ang * Math.PI) / 180;
  const hang = (side: -1 | 1): [number, number] => [side * ARM * Math.cos(rad), PIV_Y + side * ARM * Math.sin(rad)];
  const panSwing = (ang - lagAng) * 0.9 + 0.6 * Math.sin(t * 1.4);

  const gold = `url(#${g}-gold)`, goldV = `url(#${g}-goldv)`;

  const pan = (side: -1 | 1, items: ScaleItem[], pill?: {text: string; at: number; kind?: PillKind}) => {
    const [hx, hy] = hang(side);
    const sx = x + hx * s; // screen x for sounds
    items.forEach((it) => cueSfx('thump', `nscale-${id}-${side}-${it.at}`, t >= it.at + 0.34 && t < it.at + 0.6, sx, {at: it.at + 0.34, hit: 0.02}));
    const rimY = HANG; // pan rim, relative to the hang point
    const itemEls = items.map((it, i) => {
      if (t < it.at) return null;
      const e = t - it.at;
      const fall = e < 0.34 ? -320 * (1 - ease.in(e / 0.34)) : 0;
      const settle = e >= 0.34 ? -22 * Math.exp(-7 * (e - 0.34)) * Math.abs(Math.cos(14 * (e - 0.34))) : 0;
      const squash = e >= 0.34 ? 1 - 0.08 * Math.exp(-9 * (e - 0.34)) * Math.cos(16 * (e - 0.34)) : 1;
      const w = it.h * it.ar;
      const ix = it.dx ?? (items.length > 1 ? (i - (items.length - 1) / 2) * Math.min(w * 0.7, PAN_W * 0.45) : 0);
      const o = clamp01(e / 0.08);
      return (
        <g key={i} transform={`translate(${ix} ${rimY + 10 + fall + settle}) scale(${2 - squash} ${squash})`} opacity={o}>
          {it.draw
            ? <g transform={`translate(0 ${-it.h / 2})`}>{it.draw(it.h)}</g>
            : it.src
              ? <foreignObject x={-w / 2} y={-it.h} width={w} height={it.h}><Img src={staticFile(it.src)} style={{width: w, height: it.h, filter: `drop-shadow(0 0 14px ${glow}88)`}} /></foreignObject>
              : null}
        </g>
      );
    });
    return (
      <g transform={`translate(${hx} ${hy}) rotate(${panSwing})`}>
        {/* chains: three lines from the hook to the rim */}
        {[-1, 0, 1].map((k) => (
          <g key={k}>
            <path d={`M0 18 L${k * (PAN_W / 2 - 14)} ${rimY - 6}`} stroke={OUT} strokeWidth={11} strokeLinecap="round" />
            <path d={`M0 18 L${k * (PAN_W / 2 - 14)} ${rimY - 6}`} stroke="#E9B53A" strokeWidth={5} strokeDasharray="12 7" strokeLinecap="round" />
          </g>
        ))}
        <circle cx={0} cy={10} r={16} fill={gold} stroke={OUT} strokeWidth={6} />
        {/* pan back (inside of the bowl) */}
        <ellipse cx={0} cy={rimY} rx={PAN_W / 2} ry={26} fill="#7A5208" stroke={OUT} strokeWidth={7} />
        {itemEls}
        {/* pan front (the bowl) */}
        <path d={`M${-PAN_W / 2} ${rimY} Q${-PAN_W / 2 + 26} ${rimY + 74} 0 ${rimY + 78} Q${PAN_W / 2 - 26} ${rimY + 74} ${PAN_W / 2} ${rimY} A${PAN_W / 2} 26 0 0 1 ${-PAN_W / 2} ${rimY} Z`}
          fill={goldV} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
        <path d={`M${-PAN_W / 2 + 30} ${rimY + 26} Q${-PAN_W / 4} ${rimY + 56} ${-20} ${rimY + 60}`} fill="none" stroke="#FFF6D0" strokeWidth={7} strokeLinecap="round" opacity={0.8} />
        <path d={`M${-PAN_W / 2} ${rimY} A${PAN_W / 2} 26 0 0 0 ${PAN_W / 2} ${rimY}`} fill="none" stroke="#FFE38A" strokeWidth={5} />
        {pill && <NPill text={pill.text} x={0} y={rimY + 150} size={48} kind={pill.kind ?? 'gold'} id={`${id}-pill-${side}`} p={(t - pill.at) / 0.3} />}
      </g>
    );
  };

  const twinkle = [[-ARM, PIV_Y], [ARM, PIV_Y], [0, PIV_Y - 110], [-120, -40], [140, -360]].map(([sx0, sy0], i) => {
    const tw = Math.max(0, Math.sin(t * (1.6 + rand(i) * 1.4) + i * 2.3));
    return tw > 0.05 ? <Sparkle key={i} x={sx0 + (i < 2 ? 0 : 0)} y={sy0} r={10 + 18 * tw} o={tw} /> : null;
  });

  const body = (
    <g>
      {/* pedestal */}
      <path d="M-200 0 L-170 -46 H170 L200 0 Z" fill={goldV} stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
      <path d="M-130 -46 L-110 -84 H110 L130 -46 Z" fill={gold} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-160 -30 H150" stroke="#FFF1B8" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
      {/* column */}
      <path d={`M-30 -84 L-22 ${PIV_Y + 40} H22 L30 -84 Z`} fill={gold} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M-14 -100 L-9 ${PIV_Y + 60}`} stroke="#FFF6D0" strokeWidth={6} strokeLinecap="round" opacity={0.75} />
      {[-200, -380].map((ry) => <rect key={ry} x={-40} y={ry - 14} width={80} height={28} rx={12} fill={goldV} stroke={OUT} strokeWidth={7} />)}
      {/* pivot knob + crown finial */}
      <circle cx={0} cy={PIV_Y} r={38} fill={goldV} stroke={OUT} strokeWidth={8} />
      <path d={`M-34 ${PIV_Y - 40} L-40 ${PIV_Y - 100} L-16 ${PIV_Y - 72} L0 ${PIV_Y - 112} L16 ${PIV_Y - 72} L40 ${PIV_Y - 100} L34 ${PIV_Y - 40} Z`} fill={gold} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      <circle cx={0} cy={PIV_Y - 60} r={11} fill="#E23A4E" stroke={OUT} strokeWidth={4} />
      <circle cx={-3} cy={PIV_Y - 63} r={3.5} fill="#FFFFFF" opacity={0.85} />
    </g>
  );

  const beam = (
    <g transform={`rotate(${ang} 0 ${PIV_Y})`}>
      <path d={`M${-ARM - 20} ${PIV_Y - 14} Q0 ${PIV_Y - 34} ${ARM + 20} ${PIV_Y - 14} V${PIV_Y + 14} Q0 ${PIV_Y + 4} ${-ARM - 20} ${PIV_Y + 14} Z`} fill={goldV} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M${-ARM + 10} ${PIV_Y - 12} Q0 ${PIV_Y - 30} ${ARM - 10} ${PIV_Y - 12}`} fill="none" stroke="#FFF6D0" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
      {[-1, 1].map((k) => (
        <g key={k}>
          <path d={`M${k * (ARM + 14)} ${PIV_Y - 16} q${k * 34} -6 ${k * 30} 22 q${-k * 4} 18 ${-k * 22} 10`} fill="none" stroke={OUT} strokeWidth={14} strokeLinecap="round" />
          <path d={`M${k * (ARM + 14)} ${PIV_Y - 16} q${k * 34} -6 ${k * 30} 22 q${-k * 4} 18 ${-k * 22} 10`} fill="none" stroke="#FFD45A" strokeWidth={6} strokeLinecap="round" />
          <circle cx={k * ARM} cy={PIV_Y} r={13} fill={gold} stroke={OUT} strokeWidth={5} />
        </g>
      ))}
      <circle cx={0} cy={PIV_Y} r={22} fill={gold} stroke={OUT} strokeWidth={6} />
    </g>
  );

  return (
    <g transform={`translate(${x} ${y}) scale(${s * q.s})`} opacity={q.o * fade} {...lb('object', id)}>
      <defs>
        <linearGradient id={`${g}-gold`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF1B8" /><stop offset="0.45" stopColor="#FFC928" /><stop offset="1" stopColor="#B07806" /></linearGradient>
        <linearGradient id={`${g}-goldv`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE07A" /><stop offset="0.55" stopColor="#E9A90C" /><stop offset="1" stopColor="#9A6305" /></linearGradient>
        <filter id={`${g}-glow`} x="-30%" y="-30%" width="160%" height="160%">
          <feFlood floodColor={glow} result="c" />
          <feGaussianBlur in="SourceAlpha" stdDeviation={10} result="b1" />
          <feComposite in="c" in2="b1" operator="in" result="g1" />
          <feGaussianBlur in="SourceAlpha" stdDeviation={34} result="b2" />
          <feComposite in="c" in2="b2" operator="in" result="g2" />
          <feMerge><feMergeNode in="g2" /><feMergeNode in="g1" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {/* a soft floor glow */}
      <ellipse cx={0} cy={4} rx={340} ry={30} fill={glow} opacity={0.22} />
      <g filter={`url(#${g}-glow)`}>
        {body}
        {beam}
      </g>
      {pan(-1, left, pills.left)}
      {pan(1, right, pills.right)}
      {twinkle}
    </g>
  );
};
