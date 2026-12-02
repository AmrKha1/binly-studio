/**
 * DragonTree — the dragon blood tree of Socotra (the tree that bleeds). A THICK, short silver-grey bark trunk that
 * widens into a flared base on a rock, forking 3–4 times into a dense regular candelabra of stubby grey branches under
 * a flattened UMBRELLA crown of dark-green spiky leaf rosettes (flat underside with a dark shadow band). `cutAt` opens a
 * clean diagonal gash (knife flash); `bleed` makes dark glossy crimson sap well out of the gash and run down the bark in
 * 3 irregular wet streams with gloss highlights and bulging drip heads; drops fall, splash on the rock and leave small
 * red pools. `sway` breathes the crown; `fade` dissolves it to a dashed outline («if the island disappeared»).
 * Origin: ar-strange-places (2026-12-01). Screen coordinates (inside NightScreen).
 *
 * Props: t · id · x, y (the BASE: where the trunk meets the rock top) · h (700: base → crown top) · at? (appears) ·
 *   grow? (rises from the ground instead of popping) · cutAt? · bleed? {at, dur? (2.2)} · sway? (true) · fade? {at} ·
 *   rock? (true) · glow ('#2BD17E' — soft halo behind the crown) · seed (1).
 * Helper: dragonCutXY(props) → screen point of the gash (for a pill / Callout).
 * Sounds: pop or rise (appears) · swish + impact (cut) · drip (sap wells, each drop) · fall (fade).
 */
import React from 'react';
import {clamp01, ease, lerp, popRef, rand} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {cueSfx} from '../../../kit/sfx';
import {OUT} from './util';

export type DragonTreeProps = {
  t: number; id: string; x: number; y: number; h?: number; at?: number; grow?: boolean;
  cutAt?: number; bleed?: {at: number; dur?: number}; sway?: boolean; fade?: {at: number}; rock?: boolean; glow?: string; seed?: number;
};

const CUT_H = 0.17; // gash height as a fraction of h
const SAP = '#8B0F1A', SAP_HI = '#D0303C', SAP_DK = '#4A0610';
const BARK = '#8C8378', BARK_SH = '#615950', BARK_HI = '#C4BDB2';

export const dragonCutXY = (P: Pick<DragonTreeProps, 'x' | 'y' | 'h'>): [number, number] => [P.x, P.y - (P.h ?? 700) * CUT_H];

type Br = {x1: number; y1: number; x2: number; y2: number; w: number};
/** candelabra: the trunk splits in 3, every branch forks in 2 three more times, short stubby segments up into the crown */
const branches = (h: number): Br[] => {
  const out: Br[] = [];
  const top = -h * 0.3, under = -h * 0.6;
  const rec = (x: number, y: number, ang: number, lvl: number, w: number) => {
    const steps = 4 - lvl; // remaining levels incl. this one
    const dy = (y - (under - h * 0.04)) / steps; // vertical rise of this segment
    const nx = x + Math.tan(ang) * dy, ny = y - dy;
    out.push({x1: x, y1: y, x2: nx, y2: ny, w});
    if (lvl < 3) {
      const spread = 0.34 - lvl * 0.05;
      rec(nx, ny, ang * 0.55 - spread, lvl + 1, w * 0.72);
      rec(nx, ny, ang * 0.55 + spread, lvl + 1, w * 0.72);
    }
  };
  [-0.62, 0, 0.62].map((a) => rec(0, top, a, 0, h * 0.075));
  return out;
};

/** trunk half-width at local y (0 = base, -0.3h = top): thick, flared base */
const trunkHW = (h: number, yy: number) => {
  const u = clamp01(-yy / (h * 0.3));
  return h * (0.062 + 0.03 * (1 - u)) + h * 0.05 * Math.exp(-u * 9);
};

const rosette = (cx: number, cy: number, r: number, n: number, rot: number) => {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const a = rot + (i / (n * 2)) * Math.PI * 2, rr = i % 2 ? r * 0.42 : r;
    d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr * 0.62).toFixed(1)}`;
  }
  return d + 'Z';
};

export const DragonTree: React.FC<DragonTreeProps> = ({t, id, x, y, h = 700, at, grow = false, cutAt, bleed, sway = true, fade, rock = true, glow = '#2BD17E', seed = 1}) => {
  if (at !== undefined && t < at) return null;
  const g = uid('dtree', id);
  let sc = 1, op = 1;
  if (at !== undefined) {
    if (grow) {
      sc = ease.outBack(clamp01((t - at) / 0.7));
      op = clamp01((t - at) / 0.15);
      cueSfx('rise', `dt-in-${id}-${at}`, t < at + 0.3, x, {at, hit: 0.5});
    } else {
      const q = popRef(clamp01((t - at) / 0.3));
      sc = q.s; op = q.o;
      cueSfx('pop', `dt-in-${id}-${at}`, t < at + 0.3, x, {at, hit: 0.125});
    }
  }
  const fd = fade && t >= fade.at ? ease.inOut(clamp01((t - fade.at) / 1.0)) : 0;
  if (fade) cueSfx('fall', `dt-fade-${id}`, t >= fade.at && t < fade.at + 0.3, x, {at: fade.at, hit: 0.5, gain: 0.7});
  const crownW = h * 1.18, under = -h * 0.6, top = -h * 0.97;
  const swayA = sway ? Math.sin(t * 0.9 + seed) * 1.1 : 0;
  const breathe = sway ? 1 + Math.sin(t * 1.3 + seed) * 0.008 : 1;
  const B = branches(h);

  // ---- trunk silhouette (filled), slightly wavy bark edge
  const TN = 16, tTop = -h * 0.31;
  const ys = Array.from({length: TN + 1}, (_, i) => (i / TN) * tTop);
  const trunkD = 'M' + ys.map((yy) => `${(-trunkHW(h, yy) + Math.sin(yy / 23 + seed) * 2).toFixed(1)} ${yy.toFixed(1)}`).join(' L') +
    ' L' + [...ys].reverse().map((yy) => `${(trunkHW(h, yy) + Math.sin(yy / 19 + seed * 2) * 2).toFixed(1)} ${yy.toFixed(1)}`).join(' L') + ' Z';

  // ---- crown: flattened dome with a spiky edge, rosettes over it, flat underside
  const crownTop = (u: number) => under - (under - top) * Math.pow(Math.max(0, 1 - (2 * u - 1) ** 2), 0.42);
  const NE = 46;
  let crownD = `M${-crownW / 2} ${under}`;
  for (let i = 0; i <= NE; i++) {
    const u = i / NE, xx = -crownW / 2 + u * crownW;
    const spike = i % 2 ? 0 : 16 + rand(seed * 3 + i) * 12;
    crownD += ` L${xx.toFixed(1)} ${(crownTop(u) - spike).toFixed(1)}`;
  }
  crownD += ` L${crownW / 2} ${under} Q0 ${under + h * 0.035} ${-crownW / 2} ${under} Z`;
  const rosettes: {cx: number; cy: number; r: number; k: number}[] = [];
  for (let row = 0; row < 4; row++) {
    const n = 11 - row * 2;
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5 + (row % 2) * 0.3) / (n + 0.3), xx = -crownW / 2 + (0.06 + u * 0.88) * crownW;
      const yTop = crownTop((xx + crownW / 2) / crownW);
      const cy = lerp(yTop + 18, under - 18, row / 4) + (rand(seed + row * 17 + i) - 0.5) * 10;
      rosettes.push({cx: xx + (rand(seed * 5 + row * 7 + i) - 0.5) * 16, cy, r: 30 + rand(row * 13 + i) * 12, k: row});
    }
  }

  // ---- the gash
  const cutY = -h * CUT_H, gw = trunkHW(h, cutY) * 0.95;
  const ce = cutAt !== undefined && t >= cutAt ? t - cutAt : -1;
  if (cutAt !== undefined) {
    cueSfx('swish', `dt-cut-${id}`, ce >= 0 && ce < 0.2, x, {at: cutAt, hit: 0.08});
    cueSfx('impact', `dt-cuti-${id}`, ce >= 0.1 && ce < 0.3, x, {at: cutAt + 0.12, hit: 0.02, gain: 0.6});
  }
  const slash = ce >= 0 ? ease.out(clamp01(ce / 0.12)) : 0;
  const open = ce >= 0 ? ease.out(clamp01((ce - 0.08) / 0.3)) : 0;
  const gx0 = -gw * 0.95, gy0 = cutY - 34, gx1 = gw * 0.95, gy1 = cutY + 34; // diagonal
  const gashD = (o: number) => {
    const mx = (gx0 + gx1) / 2, my = (gy0 + gy1) / 2, nx = -(gy1 - gy0), ny = gx1 - gx0, nl = Math.hypot(nx, ny);
    const ox = (nx / nl) * 18 * o, oy = (ny / nl) * 18 * o;
    return `M${gx0} ${gy0} Q${mx + ox} ${my + oy} ${gx1} ${gy1} Q${mx - ox} ${my - oy} ${gx0} ${gy0} Z`;
  };

  // ---- sap streams: down the bark, two drifting to the trunk's edges (they drip off onto the rock), one to the base
  const be = bleed && t >= bleed.at ? t - bleed.at : -1;
  const bDur = bleed?.dur ?? 2.2;
  if (bleed) cueSfx('drip', `dt-drip-${id}`, be >= 0 && be < 0.3, x, {at: bleed.at + 0.15, hit: 0.1});
  const well = be >= 0 ? ease.out(clamp01(be / 0.5)) : 0;
  const streams = [
    {sx: -0.45, end: -0.06, edge: -1, w: 18},
    {sx: 0.1, end: -0.005, edge: 0, w: 22},
    {sx: 0.55, end: -0.09, edge: 1, w: 16},
  ].map((S, i) => {
    const p = ease.inOut(clamp01((be - 0.3 - i * 0.22) / (bDur * (0.8 + i * 0.12))));
    const y0 = cutY + 6 + S.sx * 22, y1 = lerp(y0, h * S.end, p);
    const N = 18, pts: [number, number, number][] = [];
    for (let j = 0; j <= N; j++) {
      const yy = lerp(y0, y1, j / N), u = (yy - y0) / Math.max(1, h * S.end - y0);
      const hw = trunkHW(h, yy);
      const xBase = S.edge === 0 ? S.sx * gw : lerp(S.sx * gw, S.edge * (hw - 3), Math.pow(clamp01(u), 1.4));
      const xx = xBase + Math.sin(yy / 17 + i * 2 + seed) * 4;
      const ww = S.w * (0.75 + 0.35 * Math.sin(yy / 11 + i)) * (1 - 0.25 * (j / N));
      pts.push([xx, yy, ww]);
    }
    const left = pts.map(([px, py, pw]) => `${(px - pw / 2).toFixed(1)} ${py.toFixed(1)}`), right = [...pts].reverse().map(([px, py, pw]) => `${(px + pw / 2).toFixed(1)} ${py.toFixed(1)}`);
    const d = 'M' + left.join(' L') + ' L' + right.join(' L') + ' Z';
    const hi = 'M' + pts.slice(1, -2).map(([px, py, pw]) => `${(px - pw * 0.18).toFixed(1)} ${py.toFixed(1)}`).join(' L');
    const head = pts[pts.length - 1];
    return {d, hi, head, p, i, edge: S.edge, w: S.w};
  });

  // ---- drops from the edge streams: fall, splash, pool on the rock
  const rockY = h * 0.012;
  const drops: React.ReactNode[] = [];
  const pools: React.ReactNode[] = [];
  streams.forEach((s) => {
    if (s.p < 1) return;
    const tEnd = (bleed?.at ?? 0) + 0.3 + s.i * 0.22 + bDur * (0.8 + s.i * 0.12);
    const since = t - tEnd;
    const dx = s.edge === 0 ? s.head[0] : s.head[0] + s.edge * 10;
    const landY = s.edge === 0 ? s.head[1] + 6 : rockY;
    const period = 0.85 + s.i * 0.17;
    for (let k = 0; k < 2; k++) {
      const ph = since / period - k * 0.5;
      if (ph < 0) continue;
      const f = ph % 1;
      const fallT = 0.45;
      if (f < fallT) {
        const fy = lerp(s.head[1] + 8, landY - 6, (f / fallT) ** 2);
        drops.push(<path key={`d${s.i}-${k}`} d={`M${dx} ${fy - 13} Q${dx + 7} ${fy - 2} ${dx} ${fy + 6} Q${dx - 7} ${fy - 2} ${dx} ${fy - 13} Z`} fill={SAP} stroke={OUT} strokeWidth={2.5} />);
      } else if (f < fallT + 0.3) {
        const e = (f - fallT) / 0.3;
        drops.push(
          <g key={`s${s.i}-${k}`} opacity={1 - e}>
            <ellipse cx={dx} cy={landY} rx={lerp(6, 26, e)} ry={lerp(3, 8, e)} fill="none" stroke={SAP_HI} strokeWidth={3} />
            {[-1, 1].map((sg) => <circle key={sg} cx={dx + sg * lerp(4, 22, e)} cy={landY - 18 * Math.sin(Math.PI * e)} r={3.5} fill={SAP} />)}
          </g>,
        );
      }
      if (ph > fallT) cueSfx('drip', `dt-dr-${id}-${s.i}-${k}-${Math.floor(ph)}`, f >= fallT && f < fallT + 0.1 && ph < 4, x, {gain: 0.5});
    }
    const pr = lerp(8, s.edge === 0 ? 46 : 30, clamp01(since / 3));
    pools.push(
      <g key={`p${s.i}`}>
        <ellipse cx={dx + s.edge * pr * 0.4} cy={landY + 2} rx={pr} ry={pr * 0.28} fill={SAP} stroke={OUT} strokeWidth={3} />
        <ellipse cx={dx + s.edge * pr * 0.4 - pr * 0.3} cy={landY} rx={pr * 0.3} ry={pr * 0.07} fill={SAP_HI} opacity={0.8} />
      </g>,
    );
  });

  return (
    <g transform={`translate(${x} ${y}) scale(${sc.toFixed(4)})`} opacity={op}>
      <defs>
        <linearGradient id={g + 'tr'} gradientUnits="userSpaceOnUse" x1={-h * 0.15} y1="0" x2={h * 0.15} y2="0">
          <stop offset="0" stopColor={BARK_HI} /><stop offset="0.35" stopColor={BARK} /><stop offset="1" stopColor={BARK_SH} />
        </linearGradient>
        <linearGradient id={g + 'cr'} gradientUnits="userSpaceOnUse" x1="0" y1={top} x2="0" y2={under}>
          <stop offset="0" stopColor="#3E7A36" /><stop offset="0.7" stopColor="#244E28" /><stop offset="1" stopColor="#173A1E" />
        </linearGradient>
        <filter id={g + 'gl'} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation={h * 0.05} /></filter>
        <clipPath id={g + 'tk'}><path d={trunkD} /></clipPath>
      </defs>
      <rect x={-crownW / 2} y={top - 30} width={crownW} height={-top + 30} fill="none" stroke="none" {...lb('object', id)} />
      <g opacity={1 - fd}>
        <ellipse cx={0} cy={(under + top) / 2} rx={crownW * 0.58} ry={(under - top) * 0.85} fill={glow} opacity={0.2} filter={`url(#${g}gl)`} />
        {rock && (
          <g>
            <path d={`M${-h * 0.46} ${h * 0.16} L${-h * 0.4} ${h * 0.03} Q${-h * 0.22} ${-h * 0.005} 0 ${h * 0.005} Q${h * 0.24} ${-h * 0.01} ${h * 0.42} ${h * 0.035} L${h * 0.48} ${h * 0.16} Z`} fill="#6A5A70" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
            <path d={`M${-h * 0.34} ${h * 0.035} Q${-h * 0.12} ${h * 0.01} ${h * 0.1} ${h * 0.02}`} fill="none" stroke="#9A8AA0" strokeWidth={6} strokeLinecap="round" />
            <path d={`M${-h * 0.2} ${h * 0.09} l30 18 M${h * 0.22} ${h * 0.08} l-24 22`} stroke={OUT} strokeWidth={4} strokeLinecap="round" opacity={0.6} />
          </g>
        )}
        {/* candelabra branches: outline, bark, shade, highlight */}
        <g transform={`rotate(${swayA * 0.3} 0 0)`}>
          {B.map((b, i) => <path key={i} d={`M${b.x1} ${b.y1} L${b.x2} ${b.y2}`} stroke={OUT} strokeWidth={b.w + 11} strokeLinecap="round" />)}
          {B.map((b, i) => <path key={'f' + i} d={`M${b.x1} ${b.y1} L${b.x2} ${b.y2}`} stroke={BARK} strokeWidth={b.w} strokeLinecap="round" />)}
          {B.map((b, i) => <path key={'s' + i} d={`M${b.x1 + b.w * 0.24} ${b.y1} L${b.x2 + b.w * 0.24} ${b.y2}`} stroke={BARK_SH} strokeWidth={b.w * 0.36} strokeLinecap="round" />)}
          {B.map((b, i) => <path key={'h' + i} d={`M${b.x1 - b.w * 0.26} ${b.y1} L${b.x2 - b.w * 0.26} ${b.y2}`} stroke={BARK_HI} strokeWidth={b.w * 0.14} strokeLinecap="round" opacity={0.8} />)}
        </g>
        {/* the thick trunk */}
        <path d={trunkD} fill={`url(#${g}tr)`} stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
        <g clipPath={`url(#${g}tk)`}>
          {Array.from({length: 7}, (_, i) => {
            const bx = (i - 3) * h * 0.024 + (rand(seed + i) - 0.5) * 8;
            return <path key={i} d={`M${bx} ${-h * 0.02} Q${bx + 6} ${-h * 0.15} ${bx - 3} ${-h * 0.32}`} fill="none" stroke={BARK_SH} strokeWidth={3} opacity={0.55} />;
          })}
          <path d={`M${-h * 0.05} ${-h * 0.01} Q${-h * 0.055} ${-h * 0.16} ${-h * 0.045} ${-h * 0.31}`} fill="none" stroke="#E2DDD4" strokeWidth={6} strokeLinecap="round" opacity={0.5} />
        </g>
        {/* the crown */}
        <g transform={`rotate(${swayA} 0 ${under}) translate(0 ${under}) scale(${breathe}) translate(0 ${-under})`}>
          <path d={crownD} fill={`url(#${g}cr)`} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
          {rosettes.map((r, i) => (
            <g key={i}>
              <path d={rosette(r.cx, r.cy, r.r, 9, i * 0.7 + seed)} fill={r.k === 0 ? '#4C8E3E' : r.k === 1 ? '#3C7A36' : '#2E652E'} stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
              <path d={rosette(r.cx, r.cy - 3, r.r * 0.55, 7, i * 1.3)} fill={r.k === 0 ? '#7CC055' : '#5A9E46'} opacity={0.9} />
            </g>
          ))}
          <path d={`M${-crownW * 0.49} ${under - 2} Q0 ${under + h * 0.04} ${crownW * 0.49} ${under - 2} L${crownW * 0.47} ${under - 20} Q0 ${under + h * 0.012} ${-crownW * 0.47} ${under - 20} Z`} fill="#0F2814" opacity={0.85} />
          <path d={`M${-crownW / 2} ${under} Q0 ${under + h * 0.035} ${crownW / 2} ${under}`} fill="none" stroke={OUT} strokeWidth={8} strokeLinecap="round" />
        </g>
        {/* the gash */}
        {ce >= 0 && (
          <g>
            <path d={gashD(Math.max(0.15, open))} fill={SAP_DK} stroke={OUT} strokeWidth={4} strokeLinejoin="round" opacity={slash} />
            <path d={`M${gx0} ${gy0} Q${(gx0 + gx1) / 2 - 8} ${(gy0 + gy1) / 2 - 10} ${gx1} ${gy1}`} fill="none" stroke="#E8D8B8" strokeWidth={3.5} opacity={open} />
            {ce < 0.35 && <path d={`M${gx0 * 2.6} ${gy0 - 50} L${gx1 * 2.6} ${gy1 + 50}`} stroke="#FFFFFF" strokeWidth={10 * (1 - ce / 0.35)} strokeLinecap="round" opacity={1 - ce / 0.35} strokeDasharray={`${400 * slash} 999`} />}
          </g>
        )}
        {/* the sap: wells out of the gash, runs down in wet streams with drip heads */}
        {be >= 0 && (
          <g>
            <path d={gashD(open * (1 + 0.3 * well))} fill={SAP} stroke={OUT} strokeWidth={4} transform={`translate(0 ${2 * well})`} />
            {streams.map((s) => s.p > 0.01 && (
              <g key={s.i}>
                <path d={s.d} fill={SAP} stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
                <path d={s.hi} fill="none" stroke={SAP_HI} strokeWidth={2.6} strokeLinecap="round" opacity={0.9} />
                <circle cx={s.head[0]} cy={s.head[1] + 2} r={s.w * 0.85 * (0.9 + 0.12 * Math.sin(t * 5 + s.i))} fill={SAP} stroke={OUT} strokeWidth={3} />
                <circle cx={s.head[0] - s.w * 0.3} cy={s.head[1] - 1} r={s.w * 0.22} fill="#FFFFFF" opacity={0.7} />
              </g>
            ))}
            <ellipse cx={gx0 * 0.2} cy={cutY - 4} rx={gw * 0.5} ry={5} fill={SAP_HI} opacity={0.75 * well} />
          </g>
        )}
        {pools}
        {drops}
      </g>
      {/* the dashed ghost outline */}
      {fd > 0 && (
        <g opacity={fd} fill="none" stroke="#D8D8E8" strokeWidth={6} strokeDasharray="22 16" strokeLinecap="round">
          <path d={crownD} />
          <path d={trunkD} />
        </g>
      )}
    </g>
  );
};
