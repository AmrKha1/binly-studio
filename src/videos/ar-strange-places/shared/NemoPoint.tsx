/**
 * NemoPoint — the loneliest point on Earth (hook + ending). An endless deep-blue ocean seen from ABOVE (top-down), a
 * drifting wave pattern that zooms endlessly with `scale`, glints, and at its centre a tiny figure on a small yellow
 * life raft (the viewer) inside a soft gold ring. Story parts:
 *   rings    {at, to? (2688 km), dur? (2.4)}  distance rings expand from the point until the three specks of land show
 *   distance {at, label}                     gold Measure from the raft to the nearest island (to the RIGHT) + pill
 *   up       {at, label, km? (400)}          a gold line straight UP from the raft to a small ISS + pill — drawn at the
 *                                            same km scale as the distance line, so the viewer SEES it is shorter
 *   depth    {at, label, km? (4)}            the view tilts to a side cut: the ocean becomes a surface line, a water
 *                                            column goes down to the seabed, a gold depth line + pill
 *   iss      {at, dur? (4)}                  the ISS glides across the top (shimmer)
 *   fall     [{at, src?, ar?, draw?}]         spacecraft streak down with a short orange re-entry flame, splash, sink
 * Origin: built for ar-strange-places (2026-12-01). Screen coordinates (inside NightScreen; fills the whole frame).
 *
 * Props: t · id · x (960) · y (540) — the point on screen · scale (1 = we see ≈ 600 km across; the caller animates it,
 *   e.g. moveTo(t, a, 1, 0.09, 3)) · islandKm (2688 — the nearest land) · raftSrc? {src, ar} (art instead of the drawn
 *   raft) · raftS (1.3) · at? (raft pops in) · the parts above.
 * Helper: nemoKm(scale) → screen px per km.
 * Sounds: pop (raft) · tick (each ring) · whoosh (distance / up / depth lines) · sparkle (ISS pass) · whoosh + splash (falls).
 */
import React from 'react';
import {staticFile} from 'remotion';
import {clamp01, ease, lerp, popRef, rand} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {NPill, Sparkle} from '../../../kit/night';
import {ISS} from '../../../kit/night-space';
import {Measure} from '../../../kit/night-story';
import {move} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {OUT} from './util';

export type NemoFall = {at: number; src?: string; ar?: number; draw?: (h: number) => React.ReactNode};
export type NemoPointProps = {
  t: number; id: string; x?: number; y?: number; scale?: number; islandKm?: number;
  raftSrc?: {src: string; ar: number}; raftS?: number; at?: number;
  rings?: {at: number; to?: number; dur?: number}; distance?: {at: number; label: string};
  up?: {at: number; label: string; km?: number}; depth?: {at: number; label: string; km?: number};
  iss?: {at: number; dur?: number}; fall?: NemoFall[];
};

/** screen px per km at a given ocean scale */
export const nemoKm = (scale: number) => (1920 / 600) * scale;
const ISLANDS = [0, 138, 236]; // screen angles (deg): the first one is due RIGHT (the distance line is horizontal)

const Raft: React.FC<{t: number; s: number}> = ({t, s}) => (
  <g transform={`scale(${s}) rotate(${Math.sin(t * 0.9) * 6})`}>
    <ellipse cx={4} cy={8} rx={52} ry={46} fill="#000000" opacity={0.25} />
    <ellipse rx={50} ry={44} fill="#FFC928" stroke={OUT} strokeWidth={6} />
    <ellipse rx={32} ry={27} fill="#F08A24" stroke={OUT} strokeWidth={4} />
    {[0, 90, 180, 270].map((a) => <rect key={a} x={-4} y={-49} width={8} height={12} rx={3} fill="#FFFFFF" stroke={OUT} strokeWidth={2.5} transform={`rotate(${a + 45})`} />)}
    {/* the tiny person seen from above: shoulders, arms, head */}
    <ellipse cx={0} cy={4} rx={17} ry={11} fill="#2F6FD8" stroke={OUT} strokeWidth={3.5} />
    <path d="M-14 2 Q-26 -6 -22 -18 M14 2 Q26 -6 22 -18" fill="none" stroke={OUT} strokeWidth={7} strokeLinecap="round" />
    <path d="M-14 2 Q-26 -6 -22 -18 M14 2 Q26 -6 22 -18" fill="none" stroke="#2F6FD8" strokeWidth={3.5} strokeLinecap="round" />
    <circle cx={0} cy={-4} r={9} fill="#3A2A20" stroke={OUT} strokeWidth={3} />
    <path d="M-30 -20 Q-20 -30 -6 -34" fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={0.6} />
  </g>
);

const Island: React.FC<{r: number; seed: number}> = ({r, seed}) => {
  const pts = Array.from({length: 9}, (_, i) => {
    const a = (i / 9) * Math.PI * 2, rr = r * (0.75 + rand(seed * 7 + i) * 0.4);
    return `${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr * 0.8).toFixed(1)}`;
  });
  return (
    <g>
      <circle r={r * 1.9} fill="none" stroke="#FFE07A" strokeWidth={4} opacity={0.8} />
      <circle r={r * 1.5} fill="#7FE0FF" opacity={0.4} />
      <path d={'M' + pts.join(' L') + ' Z'} fill="#F2D38A" stroke={OUT} strokeWidth={Math.max(2, r * 0.12)} strokeLinejoin="round" />
      <circle r={r * 0.5} fill="#3F9A45" />
    </g>
  );
};

export const NemoPoint: React.FC<NemoPointProps> = ({t, id, x = 960, y = 540, scale = 1, islandKm = 2688, raftSrc, raftS = 1.3, at, rings, distance, up, depth, iss, fall = []}) => {
  const g = uid('nemo', id);
  const ppk = nemoKm(scale);
  const dk = depth && t >= depth.at ? ease.inOut(clamp01((t - depth.at) / 0.9)) : 0;
  if (depth) cueSfx('whoosh', `nemo-depth-${id}`, t >= depth.at && t < depth.at + 0.3, x, {at: depth.at, hit: 0.45});
  const surfY = lerp(y, 330, dk);
  const squash = lerp(1, 0.14, dk);

  // endless wave pattern: two octaves that hand over as the scale changes (an infinite zoom)
  const z = Math.log2(Math.max(1e-4, scale)), fz = z - Math.floor(z);
  const waveLayer = (sp: number, o: number, key: string) => {
    if (o <= 0.02) return null;
    const n = Math.ceil(1100 / sp) + 1, out: React.ReactNode[] = [];
    for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) {
      const wx = x + i * sp + ((j % 2) * sp) / 2 + ((t * 14) % sp), wy = y + j * sp * 0.62;
      if (wx < -60 || wx > 1980 || wy < -60 || wy > 1140) continue;
      const k = rand(i * 31 + j * 17 + 5);
      const len = sp * (0.18 + k * 0.12);
      out.push(<path key={`${key}${i}_${j}`} d={`M${(wx - len).toFixed(1)} ${wy.toFixed(1)} Q${wx.toFixed(1)} ${(wy - len * 0.35 * (0.8 + 0.4 * Math.sin(t * 1.6 + k * 6))).toFixed(1)} ${(wx + len).toFixed(1)} ${wy.toFixed(1)}`} fill="none" stroke="#6FB6F0" strokeWidth={Math.max(2, sp * 0.03)} strokeLinecap="round" opacity={o * (0.35 + 0.35 * k)} />);
    }
    return out;
  };
  const sp1 = 190 * Math.pow(2, fz);

  // rings
  const rE = rings && t >= rings.at ? t - rings.at : -1;
  const rTo = rings?.to ?? islandKm, rDur = rings?.dur ?? 2.4;
  const ringEls = rings && rE >= 0 ? [0, 1, 2].map((i) => {
    const e = rE - i * 0.45;
    if (e <= 0) return null;
    cueSfx('tick', `nemo-ring-${id}-${i}`, e < 0.2, x, {at: rings.at + i * 0.45, hit: 0.02});
    const km = rTo * ease.out(clamp01(e / rDur)) * (1 - i * 0.12);
    const rr = km * ppk;
    return <circle key={i} cx={x} cy={y} r={rr} fill="none" stroke="#FFE07A" strokeWidth={5} strokeDasharray="18 14" opacity={0.85 - i * 0.2} />;
  }) : null;
  const islandsO = rings ? clamp01((rE - rDur * 0.6) / 0.5) : 1;

  const islandXY = (i: number): [number, number] => {
    const a = (ISLANDS[i] * Math.PI) / 180;
    return [x + Math.cos(a) * islandKm * ppk, y + Math.sin(a) * islandKm * ppk];
  };

  // raft
  const rq = at !== undefined ? popRef(clamp01((t - at) / 0.3)) : {s: 1, o: 1};
  if (at !== undefined) cueSfx('pop', `nemo-raft-${id}-${at}`, t >= at && t < at + 0.3, x, {at, hit: 0.125});

  // ISS pass
  let issEl: React.ReactNode = null;
  if (iss && t >= iss.at) {
    const d = iss.dur ?? 4;
    const [ix, iy] = move(t, iss.at, [-320, 150], [2240, 120], d);
    cueSfx('sparkle', `nemo-iss-${id}`, t < iss.at + 0.3, 960, {at: iss.at + d * 0.3, hit: 0.3});
    if (t < iss.at + d + 0.2) issEl = <ISS x={ix} y={iy} s={0.42} t={t} rot={-6} />;
  }

  // up line
  let upEl: React.ReactNode = null;
  if (up && t >= up.at && dk < 0.5) {
    const len = (up.km ?? 400) * ppk, u = ease.inOut(clamp01((t - up.at) / 0.6));
    const topY = y - len * u;
    cueSfx('whoosh', `nemo-up-${id}`, t < up.at + 0.3, x, {at: up.at, hit: 0.3, gain: 0.8});
    upEl = (
      <g>
        <line x1={x} y1={y - 50} x2={x} y2={topY} stroke={OUT} strokeWidth={12} strokeLinecap="round" />
        <line x1={x} y1={y - 50} x2={x} y2={topY} stroke="#FCC018" strokeWidth={6} strokeLinecap="round" />
        {u > 0.95 && <ISS x={x} y={topY - 30} s={0.2} t={t} rot={0} />}
        <NPill text={up.label} x={x - 170} y={(y - 50 + topY) / 2} size={50} kind="gold" id={`${id}-up`} p={clamp01((t - up.at - 0.45) / 0.3)} />
      </g>
    );
  }

  // falls
  const fallEls = fall.map((f, i) => {
    if (t < f.at) return null;
    const e = t - f.at, fd = 0.9;
    const tx = x - 220 + i * 150, ty = y + 120 - (i % 2) * 70;
    const sx0 = tx + 820, sy0 = -180;
    const k = ease.in(clamp01(e / fd));
    const px = lerp(sx0, tx, k), py = lerp(sy0, ty, k);
    cueSfx('whoosh', `nemo-fall-${id}-${i}`, e < 0.3, tx, {at: f.at, hit: 0.7});
    cueSfx('splash', `nemo-splash-${id}-${i}`, e >= fd && e < fd + 0.3, tx, {at: f.at + fd, hit: 0.05});
    const sink = e > fd ? clamp01((e - fd - 0.3) / 0.9) : 0;
    const sh = 90 * (1 - sink * 0.7);
    const ang = (Math.atan2(ty - sy0, tx - sx0) * 180) / Math.PI;
    return (
      <g key={i}>
        {e < fd && (
          <g transform={`translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${ang.toFixed(1)})`}>
            <path d={`M0 -20 L${-260 * (0.4 + k)} -4 L${-300 * (0.4 + k)} 0 L${-260 * (0.4 + k)} 4 L0 20 Z`} fill="#FF8A1C" opacity={0.85} />
            <path d={`M0 -10 L${-160 * (0.4 + k)} 0 L0 10 Z`} fill="#FFE07A" />
          </g>
        )}
        {e >= fd && e < fd + 1.2 && [0, 1].map((j) => {
          const ee = (e - fd - j * 0.25) / 0.9;
          if (ee <= 0 || ee >= 1) return null;
          return <ellipse key={j} cx={tx} cy={ty} rx={lerp(20, 150, ease.out(ee))} ry={lerp(14, 100, ease.out(ee)) * squash} fill="none" stroke="#DFF6FF" strokeWidth={7 * (1 - ee)} opacity={1 - ee} />;
        })}
        {sink < 1 && (
          <g transform={`translate(${(e < fd ? px : tx).toFixed(1)} ${(e < fd ? py : ty).toFixed(1)}) rotate(${e < fd ? ang - 30 : 20})`} opacity={1 - sink}>
            {f.src ? <image href={staticFile(f.src)} x={(-sh * (f.ar ?? 1)) / 2} y={-sh / 2} width={sh * (f.ar ?? 1)} height={sh} /> : f.draw ? f.draw(sh) : (
              <g>
                <rect x={-sh * 0.5} y={-sh * 0.22} width={sh} height={sh * 0.44} rx={sh * 0.14} fill="#D9DCE4" stroke={OUT} strokeWidth={5} />
                <rect x={-sh * 0.95} y={-sh * 0.14} width={sh * 0.42} height={sh * 0.28} fill="#1B2F6E" stroke={OUT} strokeWidth={4} />
                <rect x={sh * 0.53} y={-sh * 0.14} width={sh * 0.42} height={sh * 0.28} fill="#1B2F6E" stroke={OUT} strokeWidth={4} />
              </g>
            )}
          </g>
        )}
      </g>
    );
  });

  return (
    <g>
      <defs>
        <radialGradient id={g + 'sea'} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0" stopColor="#1458B8" /><stop offset="0.6" stopColor="#0B3A86" /><stop offset="1" stopColor="#041638" />
        </radialGradient>
        <linearGradient id={g + 'col'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0E4A9A" /><stop offset="0.6" stopColor="#06204E" /><stop offset="1" stopColor="#020A1E" />
        </linearGradient>
        <filter id={g + 'gl'} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={18} /></filter>
      </defs>
      {/* the side cut (depth) behind the tilted ocean */}
      {dk > 0 && (
        <g opacity={dk}>
          <rect x={-20} y={-20} width={1960} height={1120} fill="#0A0626" />
          <rect x={-20} y={surfY} width={1960} height={1100 - surfY} fill={`url(#${g}col)`} />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M${300 + i * 420 + Math.sin(t * 0.5 + i) * 40} ${surfY} L${420 + i * 420 + Math.sin(t * 0.5 + i) * 40} ${surfY} L${360 + i * 420} 900 L${200 + i * 420} 900 Z`} fill="#7FD4FF" opacity={0.06} />
          ))}
          <path d={`M-20 940 Q300 910 600 935 Q960 965 1300 930 Q1600 905 1940 935 L1940 1100 L-20 1100 Z`} fill="#3A3048" stroke={OUT} strokeWidth={7} />
          {Array.from({length: 10}, (_, i) => <ellipse key={i} cx={100 + i * 190} cy={960 + (i % 3) * 18} rx={22} ry={11} fill="#4E4462" stroke={OUT} strokeWidth={3} />)}
          {t >= (depth?.at ?? 0) + 0.7 && (
            <Measure t={t} at={(depth?.at ?? 0) + 0.7} x1={x + 120} y1={surfY + 10} x2={x + 120} y2={935} label={depth?.label ?? ''} id={`${id}-depth`} />
          )}
        </g>
      )}
      {/* the ocean seen from above (tilts flat for the side cut) */}
      <g transform={`translate(0 ${surfY}) scale(1 ${squash}) translate(0 ${-y})`}>
        <rect x={-40} y={y - 1200} width={2000} height={2400} fill={`url(#${g}sea)`} />
        {waveLayer(sp1, 1 - fz, 'a')}
        {waveLayer(sp1 / 2, fz, 'b')}
        {Array.from({length: 14}, (_, i) => {
          const tw = Math.max(0, Math.sin(t * 1.7 + i * 2.3));
          return tw > 0.2 ? <Sparkle key={i} x={rand(i * 5 + 1) * 1920} y={y - 540 + rand(i * 9 + 2) * 1080} r={6 + 8 * tw} o={tw * 0.7} /> : null;
        })}
        {ringEls}
        {ISLANDS.map((_, i) => {
          const [ix, iy] = islandXY(i);
          if (ix < -100 || ix > 2020 || iy < y - 640 || iy > y + 640) return null;
          return <g key={i} transform={`translate(${ix.toFixed(1)} ${iy.toFixed(1)})`} opacity={islandsO}><Island r={Math.max(26, 40 * ppk)} seed={i + 1} /></g>;
        })}
        {fallEls}
      </g>
      {/* the distance line */}
      {distance && t >= distance.at && dk < 0.5 && (() => {
        const [ix, iy] = islandXY(0);
        cueSfx('whoosh', `nemo-dist-${id}`, t < distance.at + 0.3, x, {at: distance.at, hit: 0.3, gain: 0.8});
        return <Measure t={t} at={distance.at} x1={x + 60} y1={y} x2={Math.min(1860, ix - 20)} y2={iy} label={distance.label} id={`${id}-dist`} off={-70} />;
      })()}
      {upEl}
      {/* the raft + gold ring (stays at the point, on the surface) */}
      {(at === undefined || t >= at) && (
        <g transform={`translate(${x} ${surfY}) scale(${rq.s.toFixed(4)} ${(rq.s * lerp(1, 0.55, dk)).toFixed(4)})`} opacity={rq.o} {...lb('object', `${id}-raft`)}>
          <circle r={(92 + Math.sin(t * 2) * 4) * raftS} fill="#FFC928" opacity={0.18} filter={`url(#${g}gl)`} />
          <circle r={(86 + Math.sin(t * 2) * 4) * raftS} fill="none" stroke="#FFD75A" strokeWidth={5} opacity={0.85} />
          {raftSrc ? <image href={staticFile(raftSrc.src)} x={(-130 * raftS * raftSrc.ar) / 2} y={-65 * raftS} width={130 * raftS * raftSrc.ar} height={130 * raftS} /> : <Raft t={t} s={raftS} />}
        </g>
      )}
      {issEl}
    </g>
  );
};
