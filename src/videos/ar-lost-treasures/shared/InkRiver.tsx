/**
 * InkRiver — an overlay for a river plate (the Tigris, 1258): books fall in an arc, splash (small ripples — no white
 * spray), sink and DISSOLVE into dark ink clouds that spread along the water band and drift with the current (to the
 * right); `black` = the whole water band darkens to ink black, a soft noisy front sweeping downstream. Calm and sad, no
 * gore. Also exports `bookArt(tone)` — a closed leather manuscript with gold tooling (no letters), ar ≈ 0.78, for
 * HeroObject / LostTag / NightScale art slots.
 * Origin: built for ar-lost-treasures (2026-11-29). Screen coordinates (draw it over the plate, under the overlays).
 *
 * Props: t · id · water {y0, y1, x0? (0), x1? (1920)} (the band of water on the plate) · books [{at, x, y? (surface y,
 *   default ⅓ into the band), size? (1 = 150 px tall), from? (-1 thrown from the left bank, 1 from the right, 0 dropped
 *   from above; default -1), tone? 0..3}] (at = the moment it hits the water) · black? {from, to} · bookSrc? + bookAr?
 *   (use generated art instead of the code book) · flow (26 px/s: current speed to the right) · ambience (true: low water
 *   bed while the overlay is on screen).
 * Sounds: splash (each book) · water (ambience, sustained, low).
 */
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, noise1, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {cueSfx} from '../../../kit/sfx';
import {OUT, mixH} from './util';

const COVERS = ['#7A2E22', '#2E4A6A', '#5A3A1E', '#2F5233'];

/** a closed leather manuscript seen from the front (centred, h tall, ar ≈ 0.78): cover, raised spine bands, page block,
 *  gold tooled border + corner pieces + a central medallion — never letters. tone = cover colour 0..3. */
export const bookArt = (tone = 0) => (h: number) => {
  const w = h * 0.7, c = COVERS[tone % COVERS.length], sw = Math.max(3, h * 0.03);
  const dk = mixH(c, '#000000', 0.45), lt = mixH(c, '#FFFFFF', 0.22);
  const gx = -w / 2 + w * 0.16, gw = w * 0.74; // cover area right of the spine
  return (
    <g>
      {/* page block peeking at the right + bottom */}
      <path d={`M${-w / 2 + w * 0.08} ${h / 2 - h * 0.02} H${w / 2 + w * 0.06} V${-h / 2 + h * 0.07} L${w / 2} ${-h / 2 + h * 0.03} V${h / 2 - h * 0.06} Z`} fill="#F1E2BE" stroke={OUT} strokeWidth={sw} strokeLinejoin="round" />
      {[0.25, 0.45, 0.65].map((k) => <path key={k} d={`M${w / 2 + w * 0.01} ${-h / 2 + h * k} H${w / 2 + w * 0.05}`} stroke="#C9B48A" strokeWidth={sw * 0.5} />)}
      {/* cover */}
      <rect x={-w / 2} y={-h / 2} width={w} height={h * 0.96} rx={h * 0.04} fill={c} stroke={OUT} strokeWidth={sw * 1.3} />
      <rect x={-w / 2 + sw} y={-h / 2 + sw} width={w * 0.1} height={h * 0.96 - sw * 2} fill={dk} opacity={0.6} />
      {/* raised spine bands */}
      {[0.18, 0.4, 0.62, 0.82].map((k) => <rect key={k} x={-w / 2 - sw * 0.4} y={-h / 2 + h * k - h * 0.02} width={w * 0.14} height={h * 0.04} rx={h * 0.015} fill={lt} stroke={OUT} strokeWidth={sw * 0.6} />)}
      {/* gold tooling: double border, corner pieces, medallion */}
      <rect x={gx} y={-h / 2 + h * 0.07} width={gw} height={h * 0.82} rx={h * 0.02} fill="none" stroke="#E9B53A" strokeWidth={sw * 0.9} />
      <rect x={gx + w * 0.05} y={-h / 2 + h * 0.11} width={gw - w * 0.1} height={h * 0.74} rx={h * 0.02} fill="none" stroke="#E9B53A" strokeWidth={sw * 0.5} opacity={0.8} />
      {[[gx, -h / 2 + h * 0.07, 1, 1], [gx + gw, -h / 2 + h * 0.07, -1, 1], [gx, -h / 2 + h * 0.89, 1, -1], [gx + gw, -h / 2 + h * 0.89, -1, -1]].map(([cx, cy, dx, dy], i) => (
        <path key={i} d={`M${cx} ${cy} l${dx * w * 0.14} 0 q${-dx * w * 0.04} ${dy * h * 0.03} ${-dx * w * 0.14} ${dy * h * 0.1} Z`} fill="#FFC928" stroke={OUT} strokeWidth={sw * 0.4} />
      ))}
      <g transform={`translate(${gx + gw / 2} ${-h / 2 + h * 0.48})`}>
        <path d={`M0 ${-h * 0.15} L${w * 0.17} 0 L0 ${h * 0.15} L${-w * 0.17} 0 Z`} fill="#FFC928" stroke={OUT} strokeWidth={sw * 0.6} strokeLinejoin="round" />
        <path d={`M0 ${-h * 0.09} L${w * 0.1} 0 L0 ${h * 0.09} L${-w * 0.1} 0 Z`} fill={c} stroke="#A86F05" strokeWidth={sw * 0.4} />
        <circle cx={0} cy={0} r={h * 0.025} fill="#FFE38A" />
      </g>
      {/* light edge */}
      <path d={`M${gx + w * 0.02} ${-h / 2 + h * 0.035} H${w / 2 - h * 0.05}`} stroke="#FFFFFF" strokeWidth={sw * 0.8} strokeLinecap="round" opacity={0.35} />
    </g>
  );
};

export type InkBook = {at: number; x: number; y?: number; size?: number; from?: -1 | 0 | 1; tone?: number};
export type InkRiverProps = {
  t: number; id: string; water: {y0: number; y1: number; x0?: number; x1?: number}; books?: InkBook[];
  black?: {from: number; to: number}; bookSrc?: string; bookAr?: number; flow?: number; ambience?: boolean;
};

const INK = '#07061A';

export const InkRiver: React.FC<InkRiverProps> = ({t, id, water, books = [], black, bookSrc, bookAr = 0.78, flow = 26, ambience = true}) => {
  const g = uid('inkr', id);
  const {y0, y1} = water, x0 = water.x0 ?? 0, x1 = water.x1 ?? 1920, bandH = y1 - y0;
  if (ambience) cueSfx('water', `inkr-${id}-amb`, true, (x0 + x1) / 2, {sustain: true, gain: 0.35});
  books.forEach((b) => cueSfx('splash', `inkr-${id}-sp-${b.at}`, t >= b.at && t < b.at + 0.3, b.x, {at: b.at, hit: 0.03}));

  const FALL = 0.85;
  // --- ink clouds: each sunk book bleeds a cloud of blobs that grows and drifts downstream
  const clouds = books.map((b, bi) => {
    const e = t - b.at - 0.25;
    if (e <= 0) return null;
    const sy = b.y ?? y0 + bandH * 0.33;
    const grow = ease.out(clamp01(e / 6));
    return (
      <g key={bi}>
        {Array.from({length: 9}, (_, j) => {
          const r0 = rand(bi * 31 + j * 7.7), r1 = rand(bi * 13 + j * 3.3);
          const spread = (r0 - 0.35) * 420 * grow + flow * e * (0.6 + 0.6 * r1);
          const bx = b.x + spread + 20 * noise1(t * 0.3 + j, bi + 2);
          const by = sy + (r1 - 0.3) * bandH * 0.5 * grow + 26 * grow + 10 * noise1(t * 0.25 + j * 2, bi + 9);
          const rx = (40 + 130 * r1) * (0.25 + grow) * (b.size ?? 1);
          const ry = rx * (0.3 + 0.15 * r0);
          const o = clamp01(e / 0.8) * (0.55 + 0.3 * r0);
          return <ellipse key={j} cx={bx} cy={by} rx={rx} ry={ry} fill={INK} opacity={o} />;
        })}
      </g>
    );
  });

  // --- the whole band turns to ink: a front with a soft noisy edge sweeps downstream
  let blackEl: React.ReactNode = null;
  if (black && t > black.from) {
    const k = ease.inOut(clamp01((t - black.from) / Math.max(0.1, black.to - black.from)));
    const fx = x0 - 300 + (x1 - x0 + 600) * k;
    const pts: string[] = [];
    const n = 14;
    for (let i = 0; i <= n; i++) {
      const yy = y0 - 20 + ((bandH + 40) * i) / n;
      pts.push(`${fx + 90 * noise1(i * 0.7 + t * 0.4, 5) + 40 * Math.sin(i * 1.3 + t)} ${yy}`);
    }
    blackEl = (
      <g opacity={0.6 + 0.32 * k}>
        <path d={`M${x0 - 60} ${y0 - 20} L${pts.join(' L')} L${x0 - 60} ${y1 + 20} Z`} fill={INK} filter={`url(#${g}-soft)`} />
        {/* the current: faint streaks drifting right on the black water */}
        {Array.from({length: 10}, (_, i) => {
          const r = rand(i * 5.1 + 2), len = 120 + 180 * r;
          const sx = x0 + (((rand(i * 2.7) * (x1 - x0) + t * flow * 2.2) % (x1 - x0 + len)) - len);
          const sy = y0 + bandH * (0.12 + 0.8 * rand(i * 8.3));
          if (sx > fx - 60) return null;
          return <path key={i} d={`M${sx} ${sy} q${len / 2} ${-6} ${len} 0`} fill="none" stroke="#3A4A78" strokeWidth={4} strokeLinecap="round" opacity={0.35} />;
        })}
      </g>
    );
  }

  // --- books: arc, splash, sink (clipped by the surface), fade into the ink
  const bookEls = books.map((b, bi) => {
    const e = t - b.at;
    if (e < -FALL || e > 3.2) return null;
    const sz = b.size ?? 1, h = 150 * sz, w = h * (bookSrc ? bookAr : 0.78);
    const sy = b.y ?? y0 + bandH * 0.33;
    const dir = b.from ?? -1;
    let bx: number, by: number, rot: number, o = 1, under = 0;
    if (e < 0) {
      const u = (e + FALL) / FALL; // 0 → 1 over the fall
      const sx0 = b.x - dir * 360, syTop = sy - 520;
      bx = sx0 + (b.x - sx0) * ease.out(u);
      by = syTop + (sy - syTop) * ease.in(u) - (dir !== 0 ? 140 * Math.sin(Math.PI * u) : 0);
      rot = dir * (-30 + 160 * ease.inOut(u)) + 6 * Math.sin(u * 7);
    } else {
      bx = b.x + flow * 0.4 * e;
      by = sy + 70 * ease.out(clamp01(e / 1.8));
      rot = dir * 130 + 10 * Math.sin(e * 1.6);
      under = clamp01(e / 1.6);
      o = 1 - clamp01((e - 1.4) / 1.6);
    }
    const img = bookSrc
      ? <foreignObject x={-w / 2} y={-h / 2} width={w} height={h}><Img src={staticFile(bookSrc)} style={{width: w, height: h}} /></foreignObject>
      : bookArt(b.tone ?? bi)(h);
    return (
      <g key={bi} opacity={o}>
        {/* above the surface: the full book */}
        <g clipPath={`url(#${g}-above-${bi})`}>
          <g transform={`translate(${bx} ${by}) rotate(${rot})`}>{img}</g>
        </g>
        {/* under the surface: dimmed + tinted, sinking */}
        <g clipPath={`url(#${g}-below-${bi})`} opacity={0.55 * (1 - under * 0.6)}>
          <g transform={`translate(${bx} ${by}) rotate(${rot})`}>{img}</g>
          <rect x={bx - h} y={sy} width={h * 2} height={h * 1.5} fill="#0B1A3A" opacity={0.45 + 0.4 * under} />
        </g>
        <defs>
          <clipPath id={`${g}-above-${bi}`}><rect x={bx - h * 2} y={sy - 900} width={h * 4} height={900 + 4} /></clipPath>
          <clipPath id={`${g}-below-${bi}`}><rect x={bx - h * 2} y={sy + 4} width={h * 4} height={h * 2} /></clipPath>
        </defs>
      </g>
    );
  });

  // splash: ripples (thin rings) + a few dark droplets, no white spray
  const splashEls = books.map((b, bi) => {
    const e = t - b.at;
    if (e < 0 || e > 2.4) return null;
    const sy = b.y ?? y0 + bandH * 0.33, sz = b.size ?? 1;
    return (
      <g key={bi}>
        {[0, 0.35, 0.7].map((d, k) => {
          const u = clamp01((e - d) / 1.6);
          if (u <= 0 || u >= 1) return null;
          return <ellipse key={k} cx={b.x + flow * 0.3 * e} cy={sy + 6} rx={(40 + 220 * ease.out(u)) * sz} ry={(10 + 44 * ease.out(u)) * sz} fill="none" stroke="#A9C8E0" strokeWidth={5 * (1 - u)} opacity={0.75 * (1 - u)} />;
        })}
        {e < 0.6 && Array.from({length: 6}, (_, j) => {
          const a = Math.PI * (0.15 + 0.7 * rand(j + bi * 7)), v = 160 + 140 * rand(j * 3 + bi);
          const dx = Math.cos(a) * v * e * (j % 2 ? 1 : -1), dy = -Math.sin(a) * v * e + 700 * e * e;
          return <circle key={j} cx={b.x + dx} cy={sy + dy} r={(7 + 5 * rand(j)) * sz} fill="#4A6E96" stroke={OUT} strokeWidth={2.5} opacity={1 - e / 0.6} />;
        })}
      </g>
    );
  });

  return (
    <g>
      <defs>
        <linearGradient id={`${g}-edge`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" />
          <stop offset={Math.min(0.3, 40 / bandH)} stopColor="#FFF" />
          <stop offset="1" stopColor="#FFF" />
        </linearGradient>
        <mask id={`${g}-band`} maskUnits="userSpaceOnUse" x={x0 - 100} y={y0 - 60} width={x1 - x0 + 200} height={bandH + 120}>
          <rect x={x0} y={y0} width={x1 - x0} height={bandH} fill={`url(#${g}-edge)`} />
        </mask>
        <filter id={`${g}-soft`} x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation={26} /></filter>
        <filter id={`${g}-cloud`} x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation={18} /></filter>
      </defs>
      {/* ink lives in the water band only */}
      <g mask={`url(#${g}-band)`}>
        <g filter={`url(#${g}-cloud)`}>{clouds}</g>
        {blackEl}
      </g>
      {splashEls}
      {bookEls}
    </g>
  );
};
