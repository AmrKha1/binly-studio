/**
 * RuleTablet — the motif of ar-strange-places: «every place breaks a rule». A big glowing STONE tablet (arched top,
 * grey-violet stone with a gradient, a 3D slab edge, a thick dark outline, a gold rim line and a carved inner frame,
 * stone speckles) with the RULE (the expectation, in the narrator's words) carved on it in heavy white glowing Arabic.
 * On the punchline it CRACKS (three jagged cracks race across it, gold light leaks through, stone chips fly out under
 * gravity), then FLIPS over (scaleX through 0) to its TRUTH side (brighter gold rim, the truth in GOLD, cracks faint),
 * then can FLY (eased move + shrink) onto a pin of the GlobeBoard. `mini` = the 90 px cracked chip (no text) that sits
 * on a globe pin. Origin: built for ar-strange-places (2026-12-01). Screen coordinates (inside NightScreen).
 *
 * Props: t · id · x, y (centre) · w (820) · h (360) · text (the rule; '\n' = two lines) · truth? (the back side) ·
 *   textSize (78; never < 64 for the rule) · at? (rises + reference pop, stone thud; undefined = already there) ·
 *   crackAt? · flipAt? · flyTo? {x, y, at, s, dur? (0.75)} · out? (flies away, flyOut) · mini? (chip version, w ≈ 90) ·
 *   glow ('#FFC928' — the light in the cracks / rim) · stone ('violet' | 'sand' | 'dark' — the stone colour family) ·
 *   seed (1 — crack/chip pattern) · tilt (0 — degrees, a slight lean).
 * Sounds: thump (enter / mini lands) · impact + glass (crack) · tick (chips) · swish (flip) · whoosh (fly) · thump (lands).
 */
import React from 'react';
import {clamp01, ease, flyOut, lerp, rand} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {GlowText} from '../../../kit/night';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {OUT, mixH, popAt} from './util';

export type RuleTabletProps = {
  t: number; id: string; x: number; y: number; w?: number; h?: number;
  text?: string; truth?: string; textSize?: number; at?: number;
  crackAt?: number; flipAt?: number; flyTo?: {x: number; y: number; at: number; s: number; dur?: number}; out?: number;
  mini?: boolean; glow?: string; stone?: 'violet' | 'sand' | 'dark'; seed?: number; tilt?: number;
};

const STONE = {
  violet: {top: '#A39BBE', bot: '#5F5880', edge: '#3A3352', carve: '#4A4366', speck: '#3E3858'},
  sand: {top: '#C9B08A', bot: '#8A6E4C', edge: '#5A4630', carve: '#6A5238', speck: '#5A4630'},
  dark: {top: '#6E6888', bot: '#3A3552', edge: '#221E34', carve: '#2C2840', speck: '#24203A'},
} as const;

/** the arched-top slab outline, centred at 0,0 (inset = px inside the outer edge) */
export const tabletPath = (w: number, h: number, inset = 0) => {
  const x0 = -w / 2 + inset, x1 = w / 2 - inset, y1 = h / 2 - inset, a = h * 0.22;
  const yTop = -h / 2 + inset + a, r = Math.min(26, h * 0.08);
  return `M${x0 + r} ${y1} Q${x0} ${y1} ${x0} ${y1 - r} L${x0} ${yTop} A${(x1 - x0) / 2} ${a - inset * 0.3} 0 0 1 ${x1} ${yTop} L${x1} ${y1 - r} Q${x1} ${y1} ${x1 - r} ${y1} Z`;
};

/** three seeded jagged cracks across a w×h tablet → {d, len, pts} */
const cracks = (w: number, h: number, seed: number) =>
  [0, 1, 2].map((k) => {
    const pts: [number, number][] = [];
    // crack k starts at the top edge / a side and runs down-across
    const sx = (rand(seed * 17 + k * 5) - 0.5) * w * 0.5 + (k - 1) * w * 0.22;
    let x = sx, y = -h * 0.42;
    pts.push([x, y]);
    const steps = 7;
    for (let i = 1; i <= steps; i++) {
      x += (rand(seed * 31 + k * 13 + i) - 0.5) * w * 0.16 + (k - 1) * w * 0.02;
      y += (h * 0.86) / steps;
      pts.push([Math.max(-w * 0.46, Math.min(w * 0.46, x)), y]);
    }
    let len = 0;
    for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    return {d: 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L'), len, pts};
  });

export const RuleTablet: React.FC<RuleTabletProps> = ({
  t, id, x, y, w: w0, h: h0, text = '', truth, textSize = 78, at, crackAt, flipAt, flyTo, out,
  mini = false, glow = '#FFC928', stone = 'violet', seed = 1, tilt = 0,
}) => {
  if (at !== undefined && t < at) return null;
  const w = w0 ?? (mini ? 90 : 820), h = h0 ?? (mini ? 100 : 360);
  const S = STONE[stone];
  const g = uid('rtab', id);
  const outline = mini ? 5 : 9;

  // ---- entrance: mini = a press (clink on the pin); big = rises + the reference pop
  let es = 1, eo = 1, dy = 0;
  if (at !== undefined) {
    if (mini) {
      const u = clamp01((t - at) / 0.165);
      es = 1 + 0.64 * Math.pow(1 - u, 3.7);
      eo = clamp01(0.6 + u * 1.6);
      cueSfx('thump', `rtab-mini-${id}-${at}`, t < at + 0.2, x, {at, hit: 0.15, gain: 0.8});
    } else {
      const q = popAt(t, at);
      es = q.s; eo = q.o;
      dy = 90 * (1 - ease.out(clamp01((t - at) / 0.4)));
      cueSfx('thump', `rtab-in-${id}-${at}`, t < at + 0.3, x, {at, hit: 0.13});
    }
  }

  // ---- crack
  const cr = crackAt !== undefined && t >= crackAt ? clamp01((t - crackAt) / 0.35) : mini ? 1 : 0;
  const crE = ease.out(cr);
  if (crackAt !== undefined && !mini) {
    cueSfx('impact', `rtab-crack-${id}-${crackAt}`, t >= crackAt && t < crackAt + 0.3, x, {at: crackAt, hit: 0.05});
    cueSfx('glass', `rtab-glass-${id}-${crackAt}`, t >= crackAt && t < crackAt + 0.3, x, {at: crackAt + 0.04, hit: 0.05, gain: 0.7});
    cueSfx('tick', `rtab-chips-${id}-${crackAt}`, t >= crackAt + 0.18 && t < crackAt + 0.5, x, {at: crackAt + 0.2, hit: 0.02, gain: 0.6});
  }
  const shake = crackAt !== undefined && t >= crackAt && t < crackAt + 0.3 ? Math.sin((t - crackAt) * 90) * 6 * (1 - (t - crackAt) / 0.3) : 0;

  // ---- flip (scaleX through 0; the truth side from the half-way point)
  let sx = 1, truthSide = false;
  if (flipAt !== undefined && t >= flipAt) {
    const u = ease.inOut(clamp01((t - flipAt) / 0.5));
    sx = Math.cos(u * Math.PI);
    truthSide = u >= 0.5;
    sx = Math.abs(sx);
    cueSfx('swish', `rtab-flip-${id}-${flipAt}`, t < flipAt + 0.3, x, {at: flipAt, hit: 0.22});
  }
  const flipLift = flipAt !== undefined && t >= flipAt ? Math.sin(Math.PI * clamp01((t - flipAt) / 0.5)) * 0.06 : 0;

  // ---- fly onto a pin
  let px = x, py = y + dy, fs = 1;
  if (flyTo && t >= flyTo.at) {
    const d = flyTo.dur ?? 0.75;
    [px, py] = move(t, flyTo.at, [x, y], [flyTo.x, flyTo.y], d);
    fs = moveTo(t, flyTo.at, 1, flyTo.s, d);
    cueSfx('whoosh', `rtab-fly-${id}-${flyTo.at}`, t < flyTo.at + 0.3, x, {at: flyTo.at, hit: 0.3});
    cueSfx('thump', `rtab-land-${id}-${flyTo.at}`, t >= flyTo.at + d - 0.05 && t < flyTo.at + d + 0.2, flyTo.x, {at: flyTo.at + d, hit: 0.02, gain: 0.8});
  }
  const fo = flyOut(t, out, 0, 1);

  const rimCol = truthSide ? '#FFE07A' : glow;
  const leak = crackAt !== undefined || mini ? crE : 0;
  const cks = cracks(w, h, seed);
  const lines = (truthSide ? truth ?? text : text).split('\n');
  const ts = Math.max(64, textSize);
  const crackO = truthSide ? 0.35 : 1;

  // chips: 8 stone bits from the crack points, gravity
  const chips = !mini && crackAt !== undefined && t >= crackAt && t < crackAt + 1.6
    ? Array.from({length: 9}, (_, i) => {
        const c = cks[i % 3], p = c.pts[2 + (i % 5)];
        const e = t - crackAt - 0.08 * (i % 3);
        if (e <= 0) return null;
        const vx = (rand(seed * 7 + i * 3) - 0.5) * 900, vy = -380 - rand(seed + i * 11) * 520;
        const cx = p[0] + vx * e, cy = p[1] + vy * e + 0.5 * 2400 * e * e;
        const sz = 10 + rand(i * 5 + seed) * 16, rot = e * (400 + i * 90);
        return (
          <path key={i} d={`M${-sz} ${-sz * 0.4} L${sz * 0.2} ${-sz} L${sz} ${sz * 0.1} L${-sz * 0.1} ${sz * 0.8} Z`} transform={`translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${rot.toFixed(0)})`}
            fill={S.top} stroke={OUT} strokeWidth={3} opacity={clamp01(1.6 - e)} />
        );
      })
    : null;

  return (
    <g transform={`translate(${(px + fo.dx + shake).toFixed(1)} ${(py + fo.dy).toFixed(1)}) rotate(${tilt}) scale(${(es * fs * (1 + flipLift) * sx).toFixed(4)} ${(es * fs * (1 + flipLift)).toFixed(4)})`} opacity={eo * fo.o}>
      <defs>
        <linearGradient id={g + 'f'} x1="0" y1="0" x2="0.25" y2="1">
          <stop offset="0" stopColor={truthSide ? mixH(S.top, '#FFE9A8', 0.25) : S.top} />
          <stop offset="1" stopColor={S.bot} />
        </linearGradient>
        <filter id={g + 'b'} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation={mini ? 8 : 26} /></filter>
        <filter id={g + 'c'} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={mini ? 2 : 6} /></filter>
        <clipPath id={g + 'k'}><path d={tabletPath(w, h)} /></clipPath>
      </defs>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke="none" {...lb('object', id)} />
      {/* soft glow from the slab's own shape (stronger on the truth side / when light leaks) */}
      <path d={tabletPath(w * 1.04, h * 1.06)} fill={rimCol} opacity={0.35 + 0.25 * leak + (truthSide ? 0.25 : 0)} filter={`url(#${g}b)`} />
      {/* 3D slab edge */}
      <path d={tabletPath(w, h)} transform={`translate(0 ${mini ? 7 : 16})`} fill={S.edge} stroke={OUT} strokeWidth={outline} strokeLinejoin="round" />
      {/* face */}
      <path d={tabletPath(w, h)} fill={`url(#${g}f)`} stroke={OUT} strokeWidth={outline} strokeLinejoin="round" />
      <g clipPath={`url(#${g}k)`}>
        {/* one highlight stripe + speckles */}
        <path d={`M${-w * 0.62} ${-h * 0.1} L${-w * 0.3} ${-h * 0.62} L${-w * 0.2} ${-h * 0.62} L${-w * 0.52} ${-h * 0.1} Z`} fill="#FFFFFF" opacity={0.12} />
        {!mini && Array.from({length: 26}, (_, i) => (
          <circle key={i} cx={(rand(i * 3 + 1) - 0.5) * w * 0.9} cy={(rand(i * 7 + 2) - 0.5) * h * 0.85} r={2 + rand(i * 5) * 4} fill={S.speck} opacity={0.45} />
        ))}
      </g>
      {/* gold rim line + carved inner frame */}
      <path d={tabletPath(w, h, mini ? 9 : 18)} fill="none" stroke={rimCol} strokeWidth={mini ? 3 : truthSide ? 7 : 5} opacity={0.95} />
      {!mini && <path d={tabletPath(w, h, 40)} fill="none" stroke={S.carve} strokeWidth={5} opacity={0.8} />}
      {!mini && <path d={tabletPath(w, h, 43)} transform="translate(2 3)" fill="none" stroke="#FFFFFF" strokeWidth={2} opacity={0.18} />}
      {/* cracks: light leak (blur) + dark crack + gold core, drawn on */}
      {leak > 0 && (
        <g opacity={crackO} clipPath={`url(#${g}k)`}>
          {cks.map((c, i) => (
            <g key={i}>
              <path d={c.d} fill="none" stroke={glow} strokeWidth={mini ? 8 : 26} opacity={0.55 * leak} filter={`url(#${g}c)`} strokeDasharray={`${c.len * crE} ${c.len}`} />
              <path d={c.d} fill="none" stroke={OUT} strokeWidth={mini ? 3.5 : 8} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${c.len * crE} ${c.len}`} />
              <path d={c.d} fill="none" stroke={mixH(glow, '#FFFFFF', 0.35)} strokeWidth={mini ? 1.4 : 3} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${c.len * crE} ${c.len}`} />
            </g>
          ))}
        </g>
      )}
      {/* the rule / the truth */}
      {!mini && lines.map((ln, i) => (
        <g key={i + (truthSide ? 't' : 'r')} transform={`scale(${sx < 0.02 ? 1 : 1})`}>
          <GlowText text={ln} x={0} y={h * 0.08 + (i - (lines.length - 1) / 2) * ts * 1.12} size={ts} tone={truthSide ? 'gold' : 'white'} id={`${id}-l${i}${truthSide ? 't' : 'r'}`} />
        </g>
      ))}
      {chips}
    </g>
  );
};

/** lerp helper re-export for callers that size tablets along the video (the tablets grow chapter by chapter) */
export const tabletGrow = (k: number) => lerp(0.9, 1.15, clamp01(k));
