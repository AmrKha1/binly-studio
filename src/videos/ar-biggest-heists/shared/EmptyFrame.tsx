/**
 * EmptyFrame — the second motif of ar-biggest-heists: an ornate carved gold museum frame on a wall. The painting inside
 * (Flow art `src`, a `draw`, or the built-in code paintings 'storm' (a Rembrandt-like stormy sea) / 'interior' (a
 * Vermeer-like music room)) can LIFT OUT on `liftAt` and dissolve into gold dust, leaving a dark empty canvas with a faint
 * glowing GHOST outline — the frame stays. A brass label plate under it; an optional warm spotlight from above.
 * Also exports **OutlineGhost**: a glowing gold dashed outline of a shape (preset or path) that can "empty" out of a filled
 * object — light (no filters), so dozens can run at once (the Iraq Museum's empty cases).
 * Origin: built for ar-biggest-heists (2026-11-28). Night look: bevelled gold moulding (4 shaded facets + inner lip),
 * pearl beading, corner rosettes + acanthus curls, top/bottom shell cartouches, thick dark outline, soft gold glow.
 * Screen coordinates (inside <NightScreen>).
 *
 * EmptyFrame props: t · at? (pops in) · x, y (centre of the frame) · w (560) · h (700) · s (1) · id ·
 *   painting? 'storm' | 'interior' | {src, ar} | (w, h) => node ('storm') · liftAt? (lifts + dissolves) ·
 *   empty? 0..1 (static: 1 = already empty) · ghost (1: ghost outline strength when empty) · flicker? (ghost flickers) ·
 *   glow (1) · label? {text, at?} (brass plate) · spot? (warm cone from above) · dimAt? (the whole frame dims to 35 %).
 * Sounds: pop (appears) · whoosh + sparkle (the painting lifts and dissolves) · pop (label, NPill-like plate).
 */
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, phaseOf, rand} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {nightFont, Sparkle, symText, textWidth} from '../../../kit/night';
import {moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {INK, OUT, popAt, prog, progOff} from './util';

export type PaintingKind = 'storm' | 'interior' | {src: string; ar?: number} | ((w: number, h: number) => React.ReactNode);
export type EmptyFrameProps = {
  t: number; at?: number; x: number; y: number; w?: number; h?: number; s?: number; id: string;
  painting?: PaintingKind; liftAt?: number; empty?: number; ghost?: number; flicker?: boolean; glow?: number;
  label?: {text: string; at?: number}; spot?: boolean; dimAt?: number;
};

// ── the built-in code paintings (centred at 0,0, cw × ch) ─────────────────────────────────────────────────────────
let pid = 0;
/** a Rembrandt-like storm at sea: a dark sky torn open by light, a huge green wave, a tilted boat with a torn sail */
export const stormPainting = (cw: number, ch: number) => {
  const g = `stp-${pid++}`;
  const u = cw / 100, v = ch / 100;
  const P = (pts: [number, number][]) => 'M' + pts.map(([a, b]) => `${(a * u).toFixed(1)} ${(b * v).toFixed(1)}`).join(' L');
  return (
    <g>
      <defs>
        <linearGradient id={`${g}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A251B" /><stop offset="0.6" stopColor="#4A4330" /><stop offset="1" stopColor="#2C2A20" /></linearGradient>
        <radialGradient id={`${g}-l`} cx="0.3" cy="0.25" r="0.45"><stop offset="0" stopColor="#FFF1C9" /><stop offset="0.45" stopColor="#E8C982" stopOpacity={0.8} /><stop offset="1" stopColor="#E8C982" stopOpacity={0} /></radialGradient>
        <linearGradient id={`${g}-w`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5C8A6C" /><stop offset="0.5" stopColor="#2E5546" /><stop offset="1" stopColor="#13271F" /></linearGradient>
      </defs>
      <rect x={-cw / 2} y={-ch / 2} width={cw} height={ch} fill={`url(#${g}-s)`} />
      <rect x={-cw / 2} y={-ch / 2} width={cw} height={ch} fill={`url(#${g}-l)`} />
      {/* storm clouds */}
      <path d={`M${-50 * u} ${-8 * v} Q${-30 * u} ${-22 * v} ${-6 * u} ${-14 * v} Q${14 * u} ${-34 * v} ${50 * u} ${-24 * v} V${-50 * v} H${18 * u} Q${30 * u} ${-40 * v} ${8 * u} ${-34 * v} Q${-8 * u} ${-30 * v} ${-14 * u} ${-20 * v} Q${-34 * u} ${-16 * v} ${-50 * u} ${-22 * v} Z`} fill="#1E1A12" opacity={0.75} />
      {/* the big wave */}
      <path d={`M${-50 * u} ${50 * v} V${16 * v} Q${-24 * u} ${4 * v} ${-4 * u} ${14 * v} Q${16 * u} ${-10 * v} ${36 * u} ${-6 * v} Q${54 * u} ${-2 * v} ${44 * u} ${12 * v} Q${36 * u} ${4 * v} ${30 * u} ${14 * v} Q${42 * u} ${30 * v} ${50 * u} ${26 * v} V${50 * v} Z`} fill={`url(#${g}-w)`} />
      <path d={`M${-2 * u} ${12 * v} Q${16 * u} ${-8 * v} ${36 * u} ${-4 * v} Q${48 * u} ${0} ${44 * u} ${10 * v}`} fill="none" stroke="#F3F0DC" strokeWidth={2.6 * u} strokeLinecap="round" opacity={0.85} />
      <path d={`M${-46 * u} ${22 * v} Q${-30 * u} ${14 * v} ${-14 * u} ${20 * v}`} fill="none" stroke="#DCE6D2" strokeWidth={1.6 * u} strokeLinecap="round" opacity={0.6} />
      {/* the boat, tilted on the wave */}
      <g transform={`translate(${-4 * u} ${8 * v}) rotate(-24)`}>
        <path d={P([[-30, -2], [26, -6], [20, 8], [-22, 10]])} fill="#5A3A1E" stroke="#1A0F06" strokeWidth={1.2 * u} strokeLinejoin="round" />
        <path d={P([[-28, -1], [25, -5]])} stroke="#C79A5A" strokeWidth={1.2 * u} />
        <rect x={-1 * u} y={-56 * v} width={1.8 * u} height={52 * v} fill="#3A2412" />
        <path d={P([[1, -54], [24, -36], [14, -22], [2, -12]])} fill="#EBDDB5" stroke="#5A4A2A" strokeWidth={0.8 * u} strokeLinejoin="round" />
        <path d={P([[-1, -48], [-22, -30], [-12, -18], [-1, -14]])} fill="#CDBA8C" stroke="#5A4A2A" strokeWidth={0.8 * u} strokeLinejoin="round" />
        {[-18, -10, 6, 14].map((fx, i) => <circle key={i} cx={fx * u} cy={-6 * v} r={2.2 * u} fill={i % 2 ? '#8A3A22' : '#2A2018'} />)}
      </g>
      {/* spray */}
      {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={(18 + i * 5) * u} cy={(-12 - (i % 3) * 4) * v} r={(1.2 + (i % 2)) * u} fill="#F3F0DC" opacity={0.7} />)}
    </g>
  );
};

/** a Vermeer-like music room: window light from the left, checker floor, a keyboard, two faceless players, wall paintings */
export const interiorPainting = (cw: number, ch: number) => {
  const g = `inp-${pid++}`;
  const u = cw / 100, v = ch / 100;
  const floorY = 22 * v;
  const tiles: React.ReactNode[] = [];
  for (let r = 0; r < 4; r++) for (let c = -6; c < 7; c++) {
    const y0 = floorY + r * 7 * v * (1 + r * 0.25), y1 = floorY + (r + 1) * 7 * v * (1 + (r + 1) * 0.25);
    const k0 = 1 + r * 0.22, k1 = 1 + (r + 1) * 0.22;
    const xa = c * 9 * u * k0, xb = (c + 1) * 9 * u * k0, xc = (c + 1) * 9 * u * k1, xd = c * 9 * u * k1;
    if ((r + c) % 2 === 0) tiles.push(<path key={`${r}-${c}`} d={`M${xa} ${y0} L${xb} ${y0} L${xc} ${y1} L${xd} ${y1} Z`} fill="#1C1A18" />);
  }
  return (
    <g>
      <defs>
        <linearGradient id={`${g}-w`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#B9AE95" /><stop offset="1" stopColor="#6E6656" /></linearGradient>
        <linearGradient id={`${g}-b`} x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stopColor="#FFF6D8" stopOpacity={0.55} /><stop offset="1" stopColor="#FFF6D8" stopOpacity={0} /></linearGradient>
      </defs>
      <rect x={-cw / 2} y={-ch / 2} width={cw} height={ch} fill={`url(#${g}-w)`} />
      <rect x={-cw / 2} y={floorY} width={cw} height={ch / 2 - floorY} fill="#E6DECB" />
      {tiles}
      {/* wall paintings */}
      <rect x={-6 * u} y={-40 * v} width={34 * u} height={26 * v} fill="#3A3A2C" stroke="#8C6A2A" strokeWidth={1.6 * u} />
      <path d={`M${-4 * u} ${-18 * v} Q${10 * u} ${-30 * v} ${26 * u} ${-20 * v} V${-16 * v} H${-4 * u} Z`} fill="#5D6B4A" />
      <rect x={32 * u} y={-36 * v} width={14 * u} height={20 * v} fill="#2A2620" stroke="#8C6A2A" strokeWidth={1.4 * u} />
      {/* the keyboard (lid open with a landscape) */}
      <path d={`M${-10 * u} ${-2 * v} L${24 * u} ${-14 * v} L${26 * u} ${-8 * v} L${-8 * u} ${4 * v} Z`} fill="#C8B98C" stroke="#2A2418" strokeWidth={0.8 * u} />
      <rect x={-12 * u} y={4 * v} width={40 * u} height={9 * v} fill="#2A2420" />
      <rect x={-12 * u} y={2 * v} width={40 * u} height={3 * v} fill="#F2EDE0" />
      <rect x={-10 * u} y={13 * v} width={2 * u} height={14 * v} fill="#2A2420" />
      <rect x={24 * u} y={13 * v} width={2 * u} height={14 * v} fill="#2A2420" />
      {/* players (faceless) */}
      <g>
        <path d={`M${-4 * u} ${2 * v} Q${-10 * u} ${-14 * v} ${2 * u} ${-16 * v} Q${10 * u} ${-14 * v} ${6 * u} ${2 * v} Q${10 * u} ${18 * v} ${12 * u} ${26 * v} H${-12 * u} Q${-8 * u} ${16 * v} ${-4 * u} ${2 * v} Z`} fill="#D9C9A8" stroke="#3A3022" strokeWidth={0.8 * u} />
        <circle cx={1 * u} cy={-21 * v} r={4.6 * u} fill="#B99D74" />
        <path d={`M${-3 * u} ${-24 * v} Q${1 * u} ${-28 * v} ${5 * u} ${-24 * v}`} fill="#5A4026" />
      </g>
      <g>
        <path d={`M${30 * u} ${-2 * v} Q${32 * u} ${-14 * v} ${38 * u} ${-14 * v} Q${44 * u} ${-12 * v} ${44 * u} ${0} L${46 * u} ${24 * v} H${30 * u} Z`} fill="#3E2E22" stroke="#1A120C" strokeWidth={0.8 * u} />
        <circle cx={38 * u} cy={-19 * v} r={4.2 * u} fill="#A88A62" />
        <path d={`M${36 * u} ${-4 * v} L${48 * u} ${-10 * v}`} stroke="#C9A65A" strokeWidth={1.4 * u} strokeLinecap="round" />
      </g>
      {/* rug-covered table in the foreground */}
      <path d={`M${-50 * u} ${10 * v} L${-20 * u} ${6 * v} L${-16 * u} ${40 * v} L${-50 * u} ${46 * v} Z`} fill="#7A2A22" />
      <path d={`M${-50 * u} ${18 * v} L${-19 * u} ${14 * v} M${-50 * u} ${30 * v} L${-18 * u} ${26 * v}`} stroke="#2E4A7A" strokeWidth={2.4 * u} />
      {/* window light from the left */}
      <path d={`M${-50 * u} ${-50 * v} L${-30 * u} ${-50 * v} L${30 * u} ${50 * v} L${-50 * u} ${50 * v} Z`} fill={`url(#${g}-b)`} />
    </g>
  );
};

const drawPainting = (p: PaintingKind, cw: number, ch: number) => {
  if (p === 'storm') return stormPainting(cw, ch);
  if (p === 'interior') return interiorPainting(cw, ch);
  if (typeof p === 'function') return p(cw, ch);
  // Flow art: cover the canvas (HTML image inside a foreignObject)
  return (
    <foreignObject x={-cw / 2} y={-ch / 2} width={cw} height={ch}>
      <Img src={staticFile(p.src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    </foreignObject>
  );
};

export const EmptyFrame: React.FC<EmptyFrameProps> = ({
  t, at, x, y, w = 560, h = 700, s = 1, id, painting = 'storm', liftAt, empty = 0, ghost = 1, flicker = false, glow = 1, label, spot = false, dimAt,
}) => {
  if (at !== undefined && t < at) return null;
  const g = uid('eframe', id);
  if (at !== undefined) cueSfx('pop', `ef-${id}-${at}`, t >= at && t < at + 0.3, x, {at, hit: 0.125});
  if (liftAt !== undefined) {
    cueSfx('whoosh', `ef-${id}-lift-${liftAt}`, t >= liftAt && t < liftAt + 0.4, x, {at: liftAt, hit: 0.35, gain: 0.7});
    cueSfx('sparkle', `ef-${id}-dust-${liftAt}`, t >= liftAt + 0.5 && t < liftAt + 0.8, x, {at: liftAt + 0.5, hit: 0.2});
  }
  const q = popAt(t, at);
  const B = Math.max(50, Math.min(110, Math.min(w, h) * 0.13));
  const L = -w / 2, R = w / 2, T = -h / 2, Bt = h / 2;
  const cw = w - 2 * B, ch = h - 2 * B;
  // lift + dissolve
  const lp = progOff(t, liftAt, 0.9);
  const liftY = liftAt === undefined ? 0 : moveTo(t, liftAt, 0, -ch * 0.12, 0.9);
  const liftS = 1 + 0.06 * ease.inOut(lp);
  const paintO = liftAt === undefined ? 1 - empty : (1 - empty) * (1 - clamp01((t - liftAt - 0.45) / 0.8));
  const emptiness = Math.max(empty, liftAt === undefined ? 0 : clamp01((t - liftAt - 0.4) / 0.9));
  const fl = flicker ? 0.75 + 0.25 * Math.sin(t * 7.3) * Math.sin(t * 2.1 + 1) : 0.9 + 0.1 * Math.sin(t * 2.2);
  const ghostO = ghost * emptiness * fl;
  const dim = dimAt === undefined ? 1 : 1 - 0.65 * ease.inOut(prog(t, dimAt, 0.5));

  // frame facets (bevel): top light, left mid, right dark, bottom darker
  const facet = (pts: number[][], fill: string) => <path d={'M' + pts.map((p) => p.join(' ')).join(' L') + ' Z'} fill={fill} />;
  const iB = B * 0.62; // inner lip starts here
  const pearls: React.ReactNode[] = [];
  const pr = B * 0.1, inset = B * 0.36, step = pr * 3.4;
  const addRow = (x0: number, y0: number, x1: number, y1: number, k: string) => {
    const len = Math.hypot(x1 - x0, y1 - y0), n = Math.floor(len / step);
    for (let i = 0; i <= n; i++) pearls.push(<circle key={`${k}${i}`} cx={x0 + ((x1 - x0) * i) / n} cy={y0 + ((y1 - y0) * i) / n} r={pr} fill="#FFE9A6" stroke="#7A4E05" strokeWidth={2} />);
  };
  addRow(L + inset + B * 0.5, T + inset, R - inset - B * 0.5, T + inset, 't');
  addRow(L + inset + B * 0.5, Bt - inset, R - inset - B * 0.5, Bt - inset, 'b');
  addRow(L + inset, T + inset + B * 0.5, L + inset, Bt - inset - B * 0.5, 'l');
  addRow(R - inset, T + inset + B * 0.5, R - inset, Bt - inset - B * 0.5, 'r');
  const corner = (cx: number, cy: number, sx: number, sy: number, k: string) => (
    <g key={k} transform={`translate(${cx} ${cy}) scale(${sx} ${sy})`}>
      {/* acanthus curls along both edges */}
      <path d={`M${B * 0.1} ${B * 0.5} Q${B * 0.9} ${B * 0.15} ${B * 1.7} ${B * 0.42} Q${B * 1.35} ${B * 0.62} ${B * 1.05} ${B * 0.5} Q${B * 1.25} ${B * 0.8} ${B * 0.6} ${B * 0.8} Z`} fill="#F7C948" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${B * 0.5} ${B * 0.1} Q${B * 0.15} ${B * 0.9} ${B * 0.42} ${B * 1.7} Q${B * 0.62} ${B * 1.35} ${B * 0.5} ${B * 1.05} Q${B * 0.8} ${B * 1.25} ${B * 0.8} ${B * 0.6} Z`} fill="#E0A825" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      {/* rosette */}
      <circle cx={B * 0.5} cy={B * 0.5} r={B * 0.5} fill="#C98A12" stroke={OUT} strokeWidth={5} />
      {Array.from({length: 8}, (_, i) => (
        <ellipse key={i} cx={B * 0.5 + Math.cos((i * Math.PI) / 4) * B * 0.27} cy={B * 0.5 + Math.sin((i * Math.PI) / 4) * B * 0.27} rx={B * 0.15} ry={B * 0.09}
          transform={`rotate(${i * 45} ${B * 0.5 + Math.cos((i * Math.PI) / 4) * B * 0.27} ${B * 0.5 + Math.sin((i * Math.PI) / 4) * B * 0.27})`} fill="#FFDB6E" stroke="#7A4E05" strokeWidth={2} />
      ))}
      <circle cx={B * 0.5} cy={B * 0.5} r={B * 0.14} fill="#FFF1C2" stroke={OUT} strokeWidth={3} />
    </g>
  );
  const shell = (cx: number, cy: number, flipY: number, k: string) => (
    <g key={k} transform={`translate(${cx} ${cy}) scale(1 ${flipY})`}>
      {[-2, -1, 0, 1, 2].map((i) => (
        <path key={i} d={`M0 ${B * 0.35} L${i * B * 0.26 - B * 0.15} ${-B * 0.45 + Math.abs(i) * B * 0.12} Q${i * B * 0.26} ${-B * 0.6 + Math.abs(i) * B * 0.12} ${i * B * 0.26 + B * 0.15} ${-B * 0.45 + Math.abs(i) * B * 0.12} Z`}
          fill={i % 2 ? '#E0A825' : '#FFD45A'} stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
      ))}
      <ellipse cx={0} cy={B * 0.35} rx={B * 0.36} ry={B * 0.14} fill="#C98A12" stroke={OUT} strokeWidth={4} />
    </g>
  );
  // gold dust from the lifting painting
  const dust = liftAt === undefined ? null : Array.from({length: 26}, (_, i) => {
    const st = liftAt + 0.45 + rand(i * 7 + 1) * 0.5;
    const u = clamp01((t - st) / 1.4);
    if (u <= 0 || u >= 1) return null;
    const sx = (rand(i * 13 + 2) - 0.5) * cw * 0.9, sy = (rand(i * 17 + 3) - 0.5) * ch * 0.9 + liftY;
    const k = ease.out(u);
    const dx = sx + (rand(i * 5 + 9) - 0.5) * 220 * k, dy = sy - (140 + rand(i * 3) * 260) * k;
    return <Sparkle key={i} x={dx} y={dy} r={(6 + rand(i * 11) * 10) * (1 - u * 0.6)} o={(1 - u) * 0.95} color={i % 3 ? '#FFD45A' : '#FFF4C2'} />;
  });
  const plateW = label ? textWidth(label.text, 50) + 90 : 0;
  const plateP = label ? popAt(t, label.at) : {s: 0, o: 0};
  if (label?.at !== undefined) cueSfx('pop', `ef-${id}-lab-${label.at}`, t >= label.at && t < label.at + 0.3, x, {at: label.at, hit: 0.125});

  return (
    <g transform={`translate(${x} ${y}) scale(${s * q.s})`} opacity={q.o * dim} {...lb('object', id)}>
      <defs>
        <filter id={`${g}-b`} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation={34} /></filter>
        <filter id={`${g}-gb`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={10} /></filter>
        <linearGradient id={`${g}-ft`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE58A" /><stop offset="1" stopColor="#E8AE22" /></linearGradient>
        <linearGradient id={`${g}-fl`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#F2C23C" /><stop offset="1" stopColor="#C98A12" /></linearGradient>
        <linearGradient id={`${g}-fr`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#A86F05" /><stop offset="1" stopColor="#7A4E02" /></linearGradient>
        <linearGradient id={`${g}-fb`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9C6604" /><stop offset="1" stopColor="#6A4302" /></linearGradient>
        <radialGradient id={`${g}-cv`} cx="0.5" cy="0.45" r="0.75"><stop offset="0" stopColor="#1E1530" /><stop offset="1" stopColor="#07040F" /></radialGradient>
        <linearGradient id={`${g}-pl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE7A0" /><stop offset="1" stopColor="#C99A2E" /></linearGradient>
        <linearGradient id={`${g}-sp`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE9B0" stopOpacity={0.4} /><stop offset="1" stopColor="#FFE9B0" stopOpacity={0} /></linearGradient>
        <clipPath id={`${g}-c`}><rect x={-cw / 2} y={-ch / 2} width={cw} height={ch} /></clipPath>
      </defs>
      {spot && <path d={`M${-w * 0.18} ${T - 600} H${w * 0.18} L${w * 0.85} ${Bt + 160} H${-w * 0.85} Z`} fill={`url(#${g}-sp)`} />}
      {/* soft gold glow + the shadow on the wall */}
      <rect x={L} y={T} width={w} height={h} fill="#FFC928" opacity={0.28 * glow} filter={`url(#${g}-b)`} />
      <rect x={L + 18} y={T + 26} width={w} height={h} rx={6} fill="#000" opacity={0.5} />
      {/* the dark canvas (what stays) */}
      <rect x={-cw / 2} y={-ch / 2} width={cw} height={ch} fill={`url(#${g}-cv)`} />
      {/* ghost: faint memory of the painting + a glowing dashed outline */}
      {ghostO > 0 && (
        <g>
          <g clipPath={`url(#${g}-c)`} opacity={0.08 * ghostO}>{drawPainting(painting, cw, ch)}</g>
          <rect x={-cw / 2 + 22} y={-ch / 2 + 22} width={cw - 44} height={ch - 44} rx={8} fill="none" stroke="#FFC928" strokeWidth={14} opacity={0.35 * ghostO} filter={`url(#${g}-gb)`} />
          <rect x={-cw / 2 + 22} y={-ch / 2 + 22} width={cw - 44} height={ch - 44} rx={8} fill="none" stroke="#FFD45A" strokeWidth={5} strokeDasharray="22 14" opacity={0.85 * ghostO} />
        </g>
      )}
      {/* the frame (drawn before the lifting painting so it rises in front) */}
      <g>
        {facet([[L, T], [R, T], [R - B, T + B], [L + B, T + B]], `url(#${g}-ft)`)}
        {facet([[L, T], [L + B, T + B], [L + B, Bt - B], [L, Bt]], `url(#${g}-fl)`)}
        {facet([[R, T], [R, Bt], [R - B, Bt - B], [R - B, T + B]], `url(#${g}-fr)`)}
        {facet([[L, Bt], [L + B, Bt - B], [R - B, Bt - B], [R, Bt]], `url(#${g}-fb)`)}
        {/* inner lip (reversed shading = carved depth) */}
        {facet([[L + iB, T + iB], [R - iB, T + iB], [R - B, T + B], [L + B, T + B]], '#9C6604')}
        {facet([[L + iB, Bt - iB], [R - iB, Bt - iB], [R - B, Bt - B], [L + B, Bt - B]], '#FFE58A')}
        {facet([[L + iB, T + iB], [L + B, T + B], [L + B, Bt - B], [L + iB, Bt - iB]], '#B57A08')}
        {facet([[R - iB, T + iB], [R - iB, Bt - iB], [R - B, Bt - B], [R - B, T + B]], '#F2C23C')}
        {pearls}
        <rect x={L} y={T} width={w} height={h} fill="none" stroke={OUT} strokeWidth={8} />
        <rect x={L + iB} y={T + iB} width={w - 2 * iB} height={h - 2 * iB} fill="none" stroke={OUT} strokeWidth={4} opacity={0.7} />
        <rect x={-cw / 2} y={-ch / 2} width={cw} height={ch} fill="none" stroke={OUT} strokeWidth={6} />
        {/* highlight stripe on the top-left bevel */}
        <path d={`M${L + 14} ${T + 14} H${R - 40}`} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.55} />
        <path d={`M${L + 14} ${T + 14} V${Bt - 40}`} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.35} />
        {corner(L - B * 0.12, T - B * 0.12, 1, 1, 'c1')}
        {corner(R + B * 0.12, T - B * 0.12, -1, 1, 'c2')}
        {corner(L - B * 0.12, Bt + B * 0.12, 1, -1, 'c3')}
        {corner(R + B * 0.12, Bt + B * 0.12, -1, -1, 'c4')}
        {shell(0, T + B * 0.1, 1, 's1')}
        {shell(0, Bt - B * 0.1, -1, 's2')}
      </g>
      {/* the painting (rises out of the frame, then dissolves) */}
      {paintO > 0.01 && (
        <g transform={`translate(0 ${liftY}) scale(${liftS})`} opacity={paintO}>
          <g clipPath={`url(#${g}-c)`}>{drawPainting(painting, cw, ch)}</g>
          {lp > 0 && <rect x={-cw / 2} y={-ch / 2} width={cw} height={ch} fill="none" stroke={OUT} strokeWidth={5} />}
          {/* varnish sheen */}
          <path d={`M${-cw / 2} ${-ch / 2} L${-cw / 2 + cw * 0.35} ${-ch / 2} L${-cw / 2} ${-ch / 2 + ch * 0.35} Z`} fill="#FFFFFF" opacity={0.07} />
        </g>
      )}
      {dust}
      {label && plateP.o > 0 && (
        <g transform={`translate(0 ${Bt + 74}) scale(${plateP.s})`} opacity={plateP.o}>
          <rect x={-plateW / 2 + 6} y={-36} width={plateW} height={80} rx={10} fill="#000" opacity={0.45} />
          <rect x={-plateW / 2} y={-42} width={plateW} height={80} rx={10} fill={`url(#${g}-pl)`} stroke={OUT} strokeWidth={6} />
          <circle cx={-plateW / 2 + 18} cy={-2} r={5} fill="#7A4E05" />
          <circle cx={plateW / 2 - 18} cy={-2} r={5} fill="#7A4E05" />
          <text x={0} y={0} fontSize={50} fontFamily={nightFont()} fontWeight={800} textAnchor="middle" dominantBaseline="central" fill={INK}>{symText(label.text)}</text>
        </g>
      )}
    </g>
  );
};

// ── OutlineGhost ─────────────────────────────────────────────────────────────────────────────────────────────────
/** preset shapes in a 100-unit-tall box centred at 0,0 */
export const GHOST_SHAPES = {
  tablet: 'M-28 -46 Q-36 -46 -36 -37 V37 Q-36 46 -27 46 H27 Q36 46 36 37 V-37 Q36 -46 28 -46 Z',
  vase: 'M-24 -50 H24 L20 -41 Q15 -32 15 -10 V30 Q15 40 22 44 L24 50 H-24 L-22 44 Q-15 40 -15 30 V-10 Q-15 -32 -20 -41 Z',
  statue: 'M-9 -38 A9 11 0 1 1 9 -38 A9 11 0 1 1 -9 -38 Z M-15 -24 Q0 -30 15 -24 L19 2 L25 46 Q0 52 -25 46 L-19 2 Z',
  bull: 'M-56 50 V8 Q-58 -6 -46 -12 L-50 -42 Q-46 -50 -36 -48 L-30 -26 Q-20 -30 -6 -26 L-4 -40 Q22 -54 52 -44 Q40 -36 34 -24 Q56 -18 56 4 V50 H44 V22 H28 V50 H16 V24 H-24 V50 H-36 V24 H-44 V50 Z',
  jar: 'M-14 -50 H14 V-42 Q36 -30 36 4 Q36 40 0 50 Q-36 40 -36 4 Q-36 -30 -14 -42 Z',
  seal: 'M-16 -40 Q-16 -46 0 -46 Q16 -46 16 -40 V40 Q16 46 0 46 Q-16 46 -16 40 Z',
  crown: 'M-46 34 L-50 -22 L-24 4 L0 -40 L24 4 L50 -22 L46 34 Z',
  necklace: 'M-44 -40 Q-44 20 0 34 Q44 20 44 -40 M0 34 L-12 48 L0 52 L12 48 Z',
  frame: 'M-38 -48 H38 V48 H-38 Z',
} as const;
export type GhostShape = keyof typeof GHOST_SHAPES;

/**
 * OutlineGhost props: t · x, y (centre) · size (height px, 160) · shape (preset) | d (a path in the 100-unit box) ·
 *   at? (appears) · filled? (the object's colour — drawn solid until emptyAt) · emptyAt? (the object lifts out, the dashed
 *   gold outline stays) · ghost (1) · flicker? · color ('#FFC928') · fillColor (green for "came back", optional
 *   `refillAt`) · id. Light: no filters. Sounds: popdown (emptied, quiet) · ding (refilled).
 */
export const OutlineGhost: React.FC<{
  t: number; x: number; y: number; size?: number; shape?: GhostShape; d?: string; at?: number; filled?: string; emptyAt?: number;
  ghost?: number; flicker?: boolean; color?: string; refillAt?: number; refillColor?: string; id: string;
}> = ({t, x, y, size = 160, shape = 'tablet', d, at, filled, emptyAt, ghost = 1, flicker = false, color = '#FFC928', refillAt, refillColor = '#2BD17E', id}) => {
  if (at !== undefined && t < at) return null;
  const path = d ?? GHOST_SHAPES[shape];
  const k = size / 100;
  const q = popAt(t, at);
  if (emptyAt !== undefined) cueSfx('popdown', `og-${id}-${emptyAt}`, t >= emptyAt && t < emptyAt + 0.3, x, {at: emptyAt, hit: 0.1, gain: 0.5});
  if (refillAt !== undefined) cueSfx('ding', `og-${id}-r-${refillAt}`, t >= refillAt && t < refillAt + 0.3, x, {at: refillAt, hit: 0.15, gain: 0.7});
  const e = filled ? (emptyAt === undefined ? 0 : clamp01((t - emptyAt) / 0.5)) : 1;
  const lift = filled && emptyAt !== undefined ? moveTo(t, emptyAt, 0, -36, 0.5) : 0;
  const fl = flicker ? 0.7 + 0.3 * Math.sin(t * 6.1 + phaseOf(id)) : 1;
  const ro = refillAt === undefined ? 0 : clamp01((t - refillAt) / 0.35);
  const sw = 1 / k; // keep strokes in screen px
  return (
    <g transform={`translate(${x} ${y}) scale(${k * q.s})`} opacity={q.o}>
      {e > 0 && (
        <g opacity={e * ghost * fl}>
          <path d={path} fill={color} fillOpacity={0.06} stroke={color} strokeWidth={16 * sw} opacity={0.22} strokeLinejoin="round" />
          <path d={path} fill="none" stroke="#FFE08A" strokeWidth={5 * sw} strokeDasharray={`${14 * sw} ${10 * sw}`} strokeLinejoin="round" strokeLinecap="round" />
        </g>
      )}
      {filled && e < 1 && (
        <g transform={`translate(0 ${lift / k})`} opacity={1 - e}>
          <path d={path} fill={filled} stroke={OUT} strokeWidth={6 * sw} strokeLinejoin="round" />
          <path d={path} fill="#FFFFFF" opacity={0.12} transform="translate(-6 -6) scale(0.8)" />
        </g>
      )}
      {ro > 0 && <path d={path} fill={refillColor} fillOpacity={0.55 * ro} stroke={refillColor} strokeWidth={6 * sw} opacity={ro} strokeLinejoin="round" />}
    </g>
  );
};
