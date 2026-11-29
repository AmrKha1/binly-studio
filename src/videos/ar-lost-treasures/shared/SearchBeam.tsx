/**
 * SearchBeam — the video's SEARCH LIGHT: a torch / searchlight cone sweeping a DARK layer laid over a scene. The children
 * (the scene underneath) are drawn first; a darkness layer covers them with a soft round hole where the beam lands, a
 * faint visible light shaft runs from the lamp (off-screen) to the pool, dust drifts in the light. The pool moves along a
 * keyframed path, eased in AND out between keys (never linear) with a tiny hand-held wobble. `find` = a glint star +
 * sparkle burst at that point (and optionally a pool of light that STAYS there, so found things remain lit).
 * `reveal` = the darkness lifts fully (0.5 s). Origin: built for ar-lost-treasures (2026-11-29). Screen coordinates.
 *
 * Props: t · id · children (the scene) · path [{at, x, y, r}] (the pool: centre + radius, ≥ 1 key) · at? (the lamp switches
 *   on with a short flicker; fully dark before) · src {x, y} (the lamp, default {-160, -220} = off-screen top-left;
 *   e.g. {2080, -220} for top-right) · dark (0.93: darkness opacity) · color ('#FFF1CF': warm light) · dust (true) ·
 *   wobble (1: hand-held drift) · find? {at, x, y, r?, color?} | [...] (r > 0 = that spot stays lit, radius r) · reveal? ·
 *   off? (the beam switches off: the pool closes, 0.3 s).
 * Sounds: click (lamp on) · swish (each long sweep, soft) · sparkle (each find) · swish (reveal).
 */
import React from 'react';
import {clamp01, ease, noise1, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {Sparkle} from '../../../kit/night';
import {cueSfx} from '../../../kit/sfx';
import {keyAt} from './util';

export type BeamKey = {at: number; x: number; y: number; r: number};
export type BeamFind = {at: number; x: number; y: number; r?: number; color?: string};
export type SearchBeamProps = {
  t: number; id: string; children?: React.ReactNode; path: BeamKey[]; at?: number;
  src?: {x: number; y: number}; dark?: number; color?: string; dust?: boolean; wobble?: number;
  find?: BeamFind | BeamFind[]; reveal?: number; off?: number;
};

const FW = 1920, FH = 1080;

export const SearchBeam: React.FC<SearchBeamProps> = ({
  t, id, children, path, at, src = {x: -160, y: -220}, dark = 0.93, color = '#FFF1CF', dust = true, wobble = 1, find, reveal, off,
}) => {
  const g = uid('sbeam', id);
  const finds = find === undefined ? [] : Array.isArray(find) ? find : [find];
  // lamp on: a short flicker then steady (0 before `at`)
  const onP = at === undefined ? 1 : t < at ? 0 : (() => {
    const e = t - at;
    if (e > 0.32) return 1;
    return e < 0.06 ? 0.7 : e < 0.12 ? 0.15 : e < 0.2 ? 0.9 : e < 0.25 ? 0.45 : 1;
  })();
  const offP = off === undefined ? 1 : 1 - ease.inOut(clamp01((t - off) / 0.3));
  const beam = onP * offP;
  const lift = reveal === undefined ? 0 : ease.inOut(clamp01((t - reveal) / 0.5));
  if (at !== undefined) cueSfx('click', `sbeam-${id}-on-${at}`, t >= at && t < at + 0.3, src.x < 960 ? 300 : 1620, {at, hit: 0.02});
  if (reveal !== undefined) cueSfx('swish', `sbeam-${id}-rev-${reveal}`, t >= reveal && t < reveal + 0.3, 960, {at: reveal, hit: 0.25, gain: 0.8});
  path.forEach((k, i) => {
    const n = path[i + 1];
    if (!n || Math.hypot(n.x - k.x, n.y - k.y) < 380) return;
    cueSfx('swish', `sbeam-${id}-sw-${k.at}`, t >= k.at && t < k.at + 0.3, (k.x + n.x) / 2, {at: k.at, hit: (n.at - k.at) * 0.5, gain: 0.6});
  });
  finds.forEach((f) => cueSfx('sparkle', `sbeam-${id}-find-${f.at}`, t >= f.at && t < f.at + 0.3, f.x, {at: f.at, hit: 0.12}));

  // the pool now (eased between keys) + hand-held wobble
  const P = keyAt(t, path, ['x', 'y', 'r']);
  const px = P.x + wobble * 9 * noise1(t * 0.7, 3.1);
  const py = P.y + wobble * 7 * noise1(t * 0.6, 8.7);
  const pr = Math.max(1, P.r * beam);

  // the light shaft: a soft wedge from the lamp to the pool's two sides
  const dx = px - src.x, dy = py - src.y, D = Math.max(1, Math.hypot(dx, dy));
  const nx = -dy / D, ny = dx / D; // perpendicular
  const w0 = 26;
  const shaft = `M${src.x + nx * w0} ${src.y + ny * w0} L${px + nx * pr * 0.92} ${py + ny * pr * 0.92} L${px - nx * pr * 0.92} ${py - ny * pr * 0.92} L${src.x - nx * w0} ${src.y - ny * w0} Z`;

  // persistent pools (things already found stay lit)
  const pools = finds.filter((f) => (f.r ?? 0) > 0 && t >= f.at).map((f) => ({x: f.x, y: f.y, r: (f.r ?? 0) * ease.out(clamp01((t - f.at) / 0.45))}));

  // dust motes inside the pool + along the shaft (drift slowly, twinkle)
  const motes = dust && beam > 0.05 ? Array.from({length: 34}, (_, i) => {
    const u = rand(i * 3.7 + 1), v = rand(i * 9.1 + 2);
    const along = i < 14; // shaft motes vs pool motes
    let mx: number, my: number;
    if (along) {
      const k = (u + t * 0.03 * (0.5 + v)) % 1;
      const side = (v - 0.5) * 2 * (w0 + (pr * 0.9 - w0) * k);
      mx = src.x + dx * k + nx * side; my = src.y + dy * k + ny * side;
    } else {
      const a = u * Math.PI * 2 + t * 0.12 * (v - 0.5), rr = Math.sqrt(v) * pr * 0.92;
      mx = px + Math.cos(a) * rr + 14 * Math.sin(t * 0.5 + i); my = py + Math.sin(a) * rr - ((t * 12 * (0.4 + u)) % 40);
    }
    const tw = 0.35 + 0.65 * Math.max(0, Math.sin(t * (1.2 + v) + i * 1.7));
    return <circle key={i} cx={mx} cy={my} r={1.6 + 2.6 * u} fill="#FFF6DC" opacity={tw * 0.75 * beam * (1 - lift)} />;
  }) : null;

  return (
    <g>
      {children}
      <defs>
        <radialGradient id={`${g}-hole`}>
          <stop offset="0" stopColor="#000" />
          <stop offset="0.62" stopColor="#000" />
          <stop offset="0.86" stopColor="#7A7A7A" />
          <stop offset="1" stopColor="#FFF" />
        </radialGradient>
        <radialGradient id={`${g}-warm`}>
          <stop offset="0" stopColor={color} stopOpacity={0.34} />
          <stop offset="0.7" stopColor={color} stopOpacity={0.12} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`${g}-shaft`} gradientUnits="userSpaceOnUse" x1={src.x} y1={src.y} x2={px} y2={py}>
          <stop offset="0" stopColor={color} stopOpacity={0.3} />
          <stop offset="1" stopColor={color} stopOpacity={0.1} />
        </linearGradient>
        <filter id={`${g}-soft`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={18} /></filter>
        <mask id={`${g}-m`} maskUnits="userSpaceOnUse" x={-200} y={-200} width={FW + 400} height={FH + 400}>
          <rect x={-200} y={-200} width={FW + 400} height={FH + 400} fill="#FFF" />
          {/* the shaft lets a little of the scene through (light in the air) */}
          {beam > 0 && <path d={shaft} fill="#C8C8C8" filter={`url(#${g}-soft)`} opacity={beam} />}
          {beam > 0 && <circle cx={px} cy={py} r={pr * 1.18} fill={`url(#${g}-hole)`} />}
          {pools.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.r * 1.18} fill={`url(#${g}-hole)`} />)}
        </mask>
      </defs>
      {/* the darkness */}
      {lift < 1 && <rect x={-200} y={-200} width={FW + 400} height={FH + 400} fill="#04020C" opacity={dark * (1 - lift)} mask={`url(#${g}-m)`} />}
      {/* visible light: the shaft + a warm pool */}
      {beam > 0 && lift < 1 && (
        <g opacity={beam * (1 - lift)} style={{mixBlendMode: 'screen'}}>
          <path d={shaft} fill={`url(#${g}-shaft)`} filter={`url(#${g}-soft)`} />
          <circle cx={px} cy={py} r={pr * 1.05} fill={`url(#${g}-warm)`} />
          {pools.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={`url(#${g}-warm)`} opacity={0.6} />)}
        </g>
      )}
      {motes}
      {/* the glint: a big 4-point star that flares, turns and shrinks + a burst of small sparkles */}
      {finds.map((f, i) => {
        const e = t - f.at;
        if (e < 0 || e > 1.6) return null;
        const flare = e < 0.18 ? ease.out(e / 0.18) : 1 - ease.inOut(clamp01((e - 0.18) / 1.3));
        const c = f.color ?? '#FFFFFF';
        return (
          <g key={i}>
            <circle cx={f.x} cy={f.y} r={40 + 90 * ease.out(clamp01(e / 0.6))} fill="none" stroke="#FFE7A0" strokeWidth={6 * (1 - clamp01(e / 0.6))} opacity={1 - clamp01(e / 0.6)} />
            <g transform={`translate(${f.x} ${f.y}) rotate(${e * 60})`}>
              <Sparkle x={0} y={0} r={70 * flare + 4} o={flare} color={c} />
            </g>
            {Array.from({length: 7}, (_, j) => {
              const a = (j / 7) * Math.PI * 2 + rand(j + i * 11) * 0.6, d = 60 + 110 * ease.out(clamp01(e / 0.7)) * (0.6 + rand(j * 5 + i) * 0.6);
              return <Sparkle key={j} x={f.x + Math.cos(a) * d} y={f.y + Math.sin(a) * d} r={14 * (1 - clamp01((e - 0.2) / 1))} o={1 - clamp01((e - 0.3) / 1)} color="#FFE7A0" />;
            })}
          </g>
        );
      })}
    </g>
  );
};
