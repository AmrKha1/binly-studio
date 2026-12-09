/**
 * MindWorld — the world INSIDE your head (every chapter visits it). A deep space-like inner world: a dark gradient in
 * the chapter's tone, a soft glowing web of NEURONS in 3 parallax layers (cell bodies = glowing dots with thin branching
 * dendrites, threads to their neighbours), tiny sparks travelling along the threads, bokeh, an optional glowing floor
 * line. The centre stays calm (near neurons keep to the edges) so a mechanism placed in the middle reads.
 * Props: t · id · tone ('violet' | 'teal' | 'red' | 'blue' | 'gold') · floor? (true = y 820, or a y) · seed (1) ·
 *   drift (1: parallax speed) · calm (0.5: 0 = neurons everywhere, 1 = a wide empty centre). Covers x −300..2220,
 *   y −200..1280 so camera pushes never show an edge. Silent.
 * NeuronPath — a glowing nerve signal travelling along a path (bright head + trail).
 * Props: t · id · at · d? | points? [[x, y], …] (a smooth curve through them) · dur (0.8 per pulse) · color ('#7FE9FF') ·
 *   width (8) · pulses (1) · gap (dur × 1.15 between pulses) · weak? 0..1 (each repeat fainter + thinner: semantic
 *   satiation) · fail? (time: from then on the path has a flickering GAP at `failAt` (0.6) and every pulse dies there —
 *   tip of the tongue) · failAt (0.6) · road (true: the faint path) · out? (fades). Sound: blip per pulse.
 * Origin: ar-weird-brain (2026-12-04). Screen coordinates.
 */
import React from 'react';
import {getLength, getPointAtLength} from '@remotion/paths';
import {clamp01, ease, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {Sparkle} from '../../../kit/night';
import {cueSfx} from '../../../kit/sfx';
import {mixH} from './util';

export type MindTone = 'violet' | 'teal' | 'red' | 'blue' | 'gold';
const PAL: Record<MindTone, {top: string; bot: string; glow: string; cell: string}> = {
  violet: {top: '#0E0428', bot: '#2A0B52', glow: '#B27CFF', cell: '#E2C8FF'},
  teal: {top: '#031318', bot: '#063A44', glow: '#4FE3C1', cell: '#C8FFF0'},
  red: {top: '#18030C', bot: '#430A20', glow: '#FF5A6E', cell: '#FFD0D8'},
  blue: {top: '#030A24', bot: '#0A2256', glow: '#5AA8FF', cell: '#D2E8FF'},
  gold: {top: '#140A02', bot: '#3A2206', glow: '#FFC928', cell: '#FFF0C0'},
};

type Nrn = {x: number; y: number; r: number; seed: number};
const SPAN = 2600, X0 = -340;
const makeLayer = (count: number, seed: number, rMin: number, rMax: number, calm: number, edgeOnly: boolean): Nrn[] => {
  const out: Nrn[] = [];
  let i = 0;
  while (out.length < count && i < count * 20) {
    const s = seed * 1000 + i * 7;
    const x = X0 + rand(s) * SPAN, y = -120 + rand(s + 1) * 1320;
    i++;
    if (edgeOnly || calm > 0) {
      // keep the centre calm: reject points inside an ellipse around the middle
      const ex = (x - 960) / (edgeOnly ? 640 : 520 * calm + 1), ey = (y - 520) / (edgeOnly ? 380 : 300 * calm + 1);
      if (ex * ex + ey * ey < 1) continue;
    }
    out.push({x, y, r: rMin + rand(s + 2) * (rMax - rMin), seed: s});
  }
  return out.sort((a, b) => a.x - b.x);
};

const Neuron: React.FC<{n: Nrn; x: number; y: number; k: number; col: string; glow: string; t: number; branches: number}> = ({n, x, y, k, col, glow, t, branches}) => {
  const tw = 0.75 + 0.25 * Math.sin(t * (0.8 + rand(n.seed + 9)) + n.seed);
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
      {Array.from({length: branches}, (_, j) => {
        const a = rand(n.seed + 20 + j) * Math.PI * 2, L = (40 + rand(n.seed + 30 + j) * 90) * k;
        const bx = Math.cos(a) * L, by = Math.sin(a) * L;
        const c = a + (rand(n.seed + 40 + j) - 0.5) * 1.2;
        const mx = Math.cos(c) * L * 0.55, my = Math.sin(c) * L * 0.55;
        const fa = a + (rand(n.seed + 50 + j) > 0.5 ? 0.7 : -0.7);
        const fx = mx + Math.cos(fa) * L * 0.45, fy = my + Math.sin(fa) * L * 0.45;
        return (
          <g key={j}>
            <path d={`M0 0 Q${mx.toFixed(1)} ${my.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)} M${(mx * 0.9).toFixed(1)} ${(my * 0.9).toFixed(1)} L${fx.toFixed(1)} ${fy.toFixed(1)}`} fill="none" stroke={glow} strokeWidth={Math.max(1.4, 2.6 * k)} strokeLinecap="round" opacity={0.55} />
          </g>
        );
      })}
      <circle r={n.r * 3.2} fill={glow} opacity={0.16 * tw} />
      <circle r={n.r * 1.7} fill={glow} opacity={0.3 * tw} />
      <circle r={n.r} fill={col} />
      <circle r={n.r * 0.45} fill="#FFFFFF" opacity={0.9 * tw} />
    </g>
  );
};

export const MindWorld: React.FC<{t: number; id: string; tone?: MindTone; floor?: boolean | number; seed?: number; drift?: number; calm?: number}> = ({
  t, id, tone = 'violet', floor, seed = 1, drift = 1, calm = 0.5,
}) => {
  const g = uid('wbmind', id);
  const p = PAL[tone];
  const layers = [
    {nrn: makeLayer(30, seed * 3 + 1, 3, 6, 0, false), speed: 5, k: 0.45, o: 0.4, br: 3, links: [1, 2], spark: false},
    {nrn: makeLayer(18, seed * 3 + 2, 6, 10, calm, false), speed: 11, k: 0.8, o: 0.7, br: 4, links: [1, 2], spark: true},
    {nrn: makeLayer(8, seed * 3 + 3, 12, 18, calm, true), speed: 20, k: 1.25, o: 0.95, br: 5, links: [1], spark: true},
  ];
  const fy = floor === true ? 820 : typeof floor === 'number' ? floor : undefined;
  return (
    <g>
      <defs>
        <linearGradient id={`${g}bg`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.top} /><stop offset="1" stopColor={p.bot} /></linearGradient>
        <radialGradient id={`${g}c`} cx="0.5" cy="0.48" r="0.5"><stop offset="0" stopColor={p.glow} stopOpacity={0.22} /><stop offset="1" stopColor={p.glow} stopOpacity={0} /></radialGradient>
        {fy !== undefined && (
          <linearGradient id={`${g}fl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.glow} stopOpacity={0.35} /><stop offset="1" stopColor={p.glow} stopOpacity={0} /></linearGradient>
        )}
      </defs>
      <rect x={-300} y={-200} width={2520} height={1480} fill={`url(#${g}bg)`} />
      <ellipse cx={960} cy={520} rx={1100} ry={760} fill={`url(#${g}c)`} />
      {layers.map((L, li) => {
        const off = -t * L.speed * drift;
        const pos = L.nrn.map((n) => {
          const x = ((((n.x - X0 + off) % SPAN) + SPAN) % SPAN) + X0;
          return {n, x, y: n.y + Math.sin(t * 0.4 + n.seed) * 6 * L.k};
        }).sort((a, b) => a.x - b.x);
        const threads: React.ReactNode[] = [];
        pos.forEach((a, i) => L.links.forEach((dj) => {
          const b = pos[i + dj];
          if (!b || Math.abs(b.x - a.x) > 620 || Math.abs(b.y - a.y) > 560) return;
          const mx = (a.x + b.x) / 2 + (rand(a.n.seed + dj) - 0.5) * 120, my = (a.y + b.y) / 2 + (rand(a.n.seed + dj + 3) - 0.5) * 120;
          const key = `${li}-${a.n.seed}-${dj}`;
          threads.push(<path key={key} d={`M${a.x.toFixed(1)} ${a.y.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`} fill="none" stroke={p.glow} strokeWidth={1.6 * L.k + 0.6} opacity={0.32 * L.o} />);
          if (L.spark) {
            const ph = ((t * (0.35 + rand(a.n.seed + dj * 5) * 0.3) + rand(a.n.seed + dj * 11) * 3) % 2.2) / 1.2;
            if (ph < 1) {
              const u = ease.inOut(ph);
              const sx = (1 - u) * (1 - u) * a.x + 2 * u * (1 - u) * mx + u * u * b.x, sy = (1 - u) * (1 - u) * a.y + 2 * u * (1 - u) * my + u * u * b.y;
              threads.push(<circle key={key + 's'} cx={sx} cy={sy} r={3.5 * L.k + 1.5} fill="#FFFFFF" opacity={Math.sin(Math.PI * ph) * 0.9} />);
              threads.push(<circle key={key + 'g'} cx={sx} cy={sy} r={12 * L.k + 4} fill={p.glow} opacity={Math.sin(Math.PI * ph) * 0.3} />);
            }
          }
        }));
        return (
          <g key={li} opacity={L.o}>
            {threads}
            {pos.map(({n, x, y}) => <Neuron key={n.seed} n={n} x={x} y={y} k={L.k} col={p.cell} glow={p.glow} t={t} branches={L.br} />)}
          </g>
        );
      })}
      {Array.from({length: 14}, (_, i) => {
        const s = seed * 77 + i;
        const x = ((rand(s) * 2400 + t * (6 + rand(s + 1) * 10)) % 2400) - 240, y = rand(s + 2) * 1080;
        const r = 14 + rand(s + 3) * 34;
        return <circle key={i} cx={x} cy={y} r={r} fill={mixH(p.glow, '#FFFFFF', 0.3)} opacity={0.05 + 0.06 * (0.5 + 0.5 * Math.sin(t * 0.7 + i))} />;
      })}
      {fy !== undefined && (
        <g>
          <rect x={-300} y={fy} width={2520} height={1280 - fy} fill={`url(#${g}fl)`} />
          <line x1={-300} y1={fy} x2={2220} y2={fy} stroke={p.glow} strokeWidth={14} opacity={0.25} />
          <line x1={-300} y1={fy} x2={2220} y2={fy} stroke={mixH(p.glow, '#FFFFFF', 0.5)} strokeWidth={3} opacity={0.9} />
          {Array.from({length: 17}, (_, i) => {
            const fx = -300 + i * 157.5;
            return <line key={i} x1={960 + (fx - 960) * 0.35} y1={fy} x2={fx + (fx - 960) * 0.9} y2={1280} stroke={p.glow} strokeWidth={2} opacity={0.18} />;
          })}
        </g>
      )}
    </g>
  );
};

/** a smooth path through points (Catmull-Rom → cubic Béziers) */
export const smoothD = (pts: [number, number][]) => {
  if (pts.length < 2) return '';
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d;
};

export type NeuronPathProps = {
  t: number; id: string; at: number; d?: string; points?: [number, number][]; dur?: number; color?: string; width?: number;
  pulses?: number; gap?: number; weak?: number; fail?: number; failAt?: number; road?: boolean; out?: number;
};

export const NeuronPath: React.FC<NeuronPathProps> = ({t, id, at, d: d0, points, dur = 0.8, color = '#7FE9FF', width = 8, pulses = 1, gap, weak = 0, fail, failAt = 0.6, road = true, out}) => {
  if (t < at - 0.25) return null;
  const d = d0 ?? smoothD(points ?? []);
  if (!d) return null;
  const g = uid('wbnp', id);
  const L = getLength(d);
  const step = gap ?? dur * 1.15;
  const fo = out !== undefined ? 1 - clamp01((t - out) / 0.3) : 1;
  if (fo <= 0) return null;
  const broken = fail !== undefined && t >= fail;
  const g0 = failAt - 0.035, g1 = failAt + 0.05;
  const fr = Math.floor(t * 30);
  const roadO = clamp01((t - at + 0.25) / 0.25);
  const els: React.ReactNode[] = [];
  for (let i = 0; i < pulses; i++) {
    const ti = at + i * step;
    if (t < ti) continue;
    cueSfx('blip', `wbnp-${id}-${i}`, t < ti + 0.2, 960, {at: ti, hit: 0.05});
    const inten = Math.max(0.12, 1 - weak * (pulses > 1 ? i / (pulses - 1) : 0));
    const raw = ease.inOut(clamp01((t - ti) / dur));
    const dies = broken || (fail !== undefined && ti >= fail);
    const cap = dies ? g0 : 1;
    const p = Math.min(raw, cap);
    // the time when it hit the cap (fizzle), approximate via the raw curve reaching cap
    const reached = raw >= cap;
    const afterT = reached ? (raw - cap) * dur : 0;
    const life = reached ? (cap < 1 ? 1 - clamp01(afterT / 0.3) : 1 - clamp01(afterT / 0.25)) : 1;
    if (life <= 0 && cap < 1) continue;
    const seg = Math.min(L * 0.24, L * p);
    const w = width * (0.55 + 0.45 * inten);
    const head = getPointAtLength(d, L * p) ?? {x: 0, y: 0};
    els.push(
      <g key={i} opacity={inten * (reached && cap >= 1 ? life : 1) * (cap < 1 && reached ? life : 1)}>
        {seg > 1 && (
          <>
            <path d={d} fill="none" stroke={color} strokeWidth={w * 3} strokeLinecap="round" strokeDasharray={`${seg} ${L * 2}`} strokeDashoffset={-(L * p - seg)} opacity={0.35} filter={`url(#${g}bl)`} />
            <path d={d} fill="none" stroke={mixH(color, '#FFFFFF', 0.55)} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${seg} ${L * 2}`} strokeDashoffset={-(L * p - seg)} />
          </>
        )}
        <circle cx={head.x} cy={head.y} r={w * 2.4} fill={color} opacity={0.45} filter={`url(#${g}bl)`} />
        <circle cx={head.x} cy={head.y} r={w * 0.95} fill="#FFFFFF" />
        {reached && cap < 1 && [0, 1, 2, 3].map((k) => {
          const a = rand(i * 13 + k) * Math.PI * 2, dd = 10 + 50 * clamp01(afterT / 0.3);
          return <circle key={k} cx={head.x + Math.cos(a) * dd} cy={head.y + Math.sin(a) * dd} r={3} fill={color} opacity={life} />;
        })}
        {reached && cap >= 1 && <circle cx={head.x} cy={head.y} r={w * (2 + 5 * (1 - life))} fill="none" stroke={color} strokeWidth={3} opacity={life} />}
      </g>,
    );
  }
  const flick = broken ? 0.35 + 0.65 * rand(fr * 7 + 3) : 1;
  const pg0 = getPointAtLength(d, L * g0) ?? {x: 0, y: 0}, pg1 = getPointAtLength(d, L * g1) ?? {x: 0, y: 0};
  return (
    <g opacity={fo}>
      <defs><filter id={`${g}bl`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={width * 1.1} /></filter></defs>
      {road && (
        <path d={d} fill="none" stroke={color} strokeWidth={width * 0.55} strokeLinecap="round" opacity={0.28 * roadO}
          strokeDasharray={broken ? `${L * g0} ${L * (g1 - g0)} ${L * 2}` : undefined} />
      )}
      {broken && [pg0, pg1].map((q, k) => (
        <g key={k} opacity={flick}>
          <circle cx={q.x} cy={q.y} r={width * 1.8} fill="#FF5A6E" opacity={0.35} filter={`url(#${g}bl)`} />
          <Sparkle x={q.x} y={q.y} r={width * 1.5 * flick} o={flick} color="#FFD0D8" />
        </g>
      ))}
      {els}
    </g>
  );
};
