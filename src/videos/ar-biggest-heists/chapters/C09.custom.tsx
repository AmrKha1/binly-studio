// Custom shots for C09 «ما تنحسب بالدولار» — the Iraq Museum, April 2003: THE CLIMAX (builder-owned, AZTIKA). Each:
// export const S<n>: React.FC<{t: number}> returning the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter
// provides them; NightShots joins, drifts and pins the host). Reference: ref 6 then-vs-now (shots-04 #94–#103) + ref 10's
// mass grid. Palette line: pre-dawn blue → museum gold → sunset → night → red → gold outlines → cyan → manila.
// Tone: fun → weight. Slower camera, warm light that turns dark and broken, near-silence before «15 ألف».
import React from 'react';
import {staticFile} from 'remotion';
import world110 from 'world-atlas/countries-110m.json';
import {clamp01, ease, flyOut, lerp, noise1, popRef, pressIn, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, nightFont, NightSky, NPill, RevealRing, Sparkle, textWidth} from '../../../kit/night';
import {CountNumber, Flash, HeroObject, punchT, Rays, Bokeh} from '../../../kit/night-fx';
import {NightCity, PaperMap, StoryPerson} from '../../../kit/night-worlds';
import {StrikeSwap} from '../../../kit/night-story';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {NightMap, NeonLines, nightProj} from '../../../kit/night-maps';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {CaseFile, GHOST_SHAPES} from '../shared';
import type {GhostShape} from '../shared';
import {OUT, mixH} from '../shared/util';

// ── cue times (tools/cue.mjs; spoken words as comments) ──────────────────────────────────────────────────────────
const T = {
  s1: 534.7,
  baghdad: 535.64, //   «نرجع لبغداد»
  year: 536.42, //      «نفس السنة»
  after: 537.0, //      «بعد»
  weeks: 538.18, //     «ثلاث أسابيع»
  trucks: 539.24, //    «من ليلة الشاحنات»
  s2: 539.8, //         «في وسط بغداد»
  centre: 540.5, //     «بغداد»
  museum: 542.08, //    «المتحف العراقي»
  not: 543.33, //       «مو»
  normal: 543.7, //     «متحف عادي»
  top: 544.94, //       «من أهم متاحف العالم»
  meso: 547.1, //       «بلاد الرافدين»
  s3: 547.98, //        «والأرض اللي بين»
  tigris: 548.98, //    «دجلة»
  euph: 549.36, //      «والفرات»
  rose: 550.38, //      «طلعت فيها»
  s4: 551.02, //        «من أوائل»
  cities: 551.8, //     «المدن»
  empires: 553.62, //   «الإمبراطوريات»
  born: 555.1, //       «انولدت»
  writing: 555.56, //   «الكتابة»
  itself: 556.08, //    «نفسها»
  s5: 556.54, //        «يعني قبل ما أحد»
  world: 557.7, //      «في العالم»
  here: 559.76, //      «هنا»
  write: 559.92, //     «يكتبون»
  s6: 560.44, //        «في أبريل»
  april: 560.75, //     «أبريل»
  war: 561.54, //       «الحرب»
  left: 563.24, //      «طلعوا»
  guard: 564.6, //      «بدون حراسة»
  d10: 565.59, //       «10 أبريل»
  enter: 566.72, //     «دخلوا أول اللصوص»
  s7: 567.6, //         «وفي أقل من»
  h48: 568.48, //       «48 ساعة»
  over: 569.72, //      «انتهى»
  dark: 570.64, //      «كل شيء»
  s8: 571.28, //        «فترينات»
  smash: 571.72, //     «مكسّرة»
  years: 573.54, //     «عمرها آلاف السنين»
  broken: 574.52, //    «محطمة»
  stores: 576.32, //    «ومخازن مفتوحة»
  s9: 576.86, //        «والحصيلة»
  about: 577.66, //     «حوالي»
  k15: 578.38, //       «15»
  piece: 579.42, //     «قطعة»
  gone: 579.76, //      «اختفت»
  number: 580.59, //    «حتى الرقم»
  exact: 581.16, //     «بالضبط»
  knows: 582.02, //     «يعرفه»
  s10: 582.48, //       «بعدها بدأت»
  huge: 583.94, //      «عملية استرجاع ضخمة»
  back: 585.56, //      «وقطع رجعت»
  many: 586.12, //      «من دول كثيرة»
  s11: 586.82, //       «بس الأرقام»
  differ: 587.68, //    «تختلف»
  source: 588.82, //    «حسب المصدر»
  thous: 589.34, //     «وآلاف القطع»
  missing: 590.74, //   «للحين مفقودة»
  end: 591.2,
};

const SLUG = 'ar-biggest-heists';
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const BG = (n: string) => `${SLUG}/bg/${n}.jpg`;
const AR = {truck: 1.339, bank: 1.035, tablet: 0.987, bull: 0.983, vase: 0.651, showcase: 0.745};
const GOLD = '#FFC928';
const CYAN = '#57D9FA';
const RED = '#FF5A6A';
const smooth = (t: number, a: number, d: number) => ease.inOut(clamp01((t - a) / d));
const outE = (t: number, a: number, d: number) => ease.out(clamp01((t - a) / d));
const pp = (t: number, at: number) => (t - at) / 0.3; // NPill pop progress
const fade = (t: number, a: number, d: number) => 1 - clamp01((t - a) / d);

// ── painted plate camera, mirrored (same maths as PlateWorld) → plate (u, v) to screen px ─────────────────────────
type PCam = {x: number; y: number; s: number};
const PLATE_AR = 2752 / 1536;
const plateCam = (t: number, at: number, dur: number, from: PCam, to: PCam) => {
  const k = ease.inOut(clamp01((t - at) / dur));
  const s = lerp(from.s, to.s, k), fx = lerp(from.x, to.x, k), fy = lerp(from.y, to.y, k);
  const w = 1920 * s, h = 1080 * s;
  const left = Math.min(0, Math.max(1920 - w, 960 - fx * w)), top = Math.min(0, Math.max(1080 - h, 540 - fy * h));
  const iw = Math.max(w, h * PLATE_AR), ih = Math.max(h, w / PLATE_AR);
  /** displayed-plate px (2000 × 1116 reference) → screen */
  const P = (dx: number, dy: number): [number, number] => [left + w / 2 + (dx / 2000 - 0.5) * iw, top + h / 2 + (dy / 1116 - 0.5) * ih];
  return {P, ih, k};
};

/** all country names of the 110m atlas (for "the whole world" maps) */
const ALL_COUNTRIES: string[] = (((world110 as unknown as {objects: {countries: {geometries: {properties?: {name?: string}}[]}}}).objects.countries.geometries)
  .map((g) => (g.properties?.name ?? '').toLowerCase()).filter((n) => n && n !== 'antarctica'));

// rivers (lon, lat) along their real course, north-west → south-east
const TIGRIS: [number, number][] = [[39.6, 38.45], [40.2, 37.9], [41.2, 37.6], [42.2, 37.3], [43.1, 36.35], [43.5, 35.4], [43.7, 34.6], [43.9, 34.2], [44.4, 33.3], [45.2, 32.9], [45.8, 32.5], [47.15, 31.85], [47.43, 31.0], [47.8, 30.5], [48.5, 29.95]];
const EUPHRATES: [number, number][] = [[38.4, 38.2], [38.0, 37.0], [38.3, 36.5], [39.0, 35.95], [40.15, 35.33], [40.9, 34.45], [41.9, 34.3], [42.35, 34.13], [43.3, 33.42], [43.78, 33.35], [44.42, 32.48], [45.3, 31.3], [46.25, 31.05], [47.43, 31.0]];
const BAGHDAD: [number, number] = [44.4, 33.3];
const smoothD = (pts: [number, number][]) => {
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += ` Q${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  const l = pts[pts.length - 1];
  return d + ` L${l[0].toFixed(1)} ${l[1].toFixed(1)}`;
};
const polyLen = (pts: [number, number][]) => pts.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0) * 1.05;

/** a glowing river drawn on (p 0..1) */
const River: React.FC<{pts: [number, number][]; p: number; w?: number; color?: string}> = ({pts, p, w = 12, color = CYAN}) => {
  if (p <= 0) return null;
  const d = smoothD(pts), L = polyLen(pts);
  const dash = {strokeDasharray: `${L * p} ${L * 2}`};
  return (
    <g>
      <path d={d} fill="none" stroke={color} strokeWidth={w * 3.2} strokeLinecap="round" strokeLinejoin="round" opacity={0.25} {...dash} />
      <path d={d} fill="none" stroke={OUT} strokeWidth={w + 6} strokeLinecap="round" strokeLinejoin="round" {...dash} />
      <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" {...dash} />
      <path d={d} fill="none" stroke="#E6FBFF" strokeWidth={w * 0.3} strokeLinecap="round" strokeLinejoin="round" opacity={0.8} {...dash} />
    </g>
  );
};

/** flashlight cone from (x, y) toward angle a (deg) */
const Beam: React.FC<{x: number; y: number; a: number; len?: number; o?: number; id: string; color?: string}> = ({x, y, a, len = 1300, o = 1, id, color = '#FFF2C8'}) => {
  const g = uid('c09beam', id);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o} style={{mixBlendMode: 'screen'}}>
      <defs><linearGradient id={g} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={color} stopOpacity={0.7} /><stop offset="1" stopColor={color} stopOpacity={0} /></linearGradient></defs>
      <path d={`M0 -12 L${len} ${-len * 0.16} L${len} ${len * 0.16} L0 12 Z`} fill={`url(#${g})`} />
      <circle r={18} fill="#FFFBE6" />
    </g>
  );
};

/** a soft radial light pool (screen) */
const Glow: React.FC<{x: number; y: number; rx: number; ry?: number; color: string; o: number; id: string}> = ({x, y, rx, ry, color, o, id}) => {
  if (o <= 0.005) return null;
  const g = uid('c09glow', id);
  return (
    <g style={{mixBlendMode: 'screen'}} opacity={o}>
      <defs><radialGradient id={g} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor={color} stopOpacity={0.9} /><stop offset="0.45" stopColor={color} stopOpacity={0.35} /><stop offset="1" stopColor={color} stopOpacity={0} /></radialGradient></defs>
      <ellipse cx={x} cy={y} rx={rx} ry={ry ?? rx} fill={`url(#${g})`} />
    </g>
  );
};

/** a pill that pops on `at` and flies out on `out` */
const Pill: React.FC<{t: number; at: number; out?: number; text: string; x: number; y: number; size?: number; kind?: 'gold' | 'white' | 'grey' | 'red' | 'green' | 'cyan'; id: string; dir?: [number, number]}> = ({
  t, at, out, text, x, y, size = 56, kind = 'white', id, dir = [0, -1],
}) => {
  if (t < at - 0.02) return null;
  const f = flyOut(t, out, dir[0], dir[1]);
  if (f.o <= 0) return null;
  return (
    <g transform={`translate(${f.dx} ${f.dy})`} opacity={f.o}>
      <NPill text={text} x={x} y={y} size={size} kind={kind} id={id} p={pp(t, at)} />
    </g>
  );
};

// faceless person silhouette (feet at 0,0) for the empty guard posts
const PERSON_D = 'M-82 -250 Q0 -284 82 -250 L98 -44 Q100 0 60 0 H-60 Q-100 0 -98 -44 Z';

// ═════════════════════════════════════ S1 · 534.70 · «نرجع لبغداد. نفس السنة. بعد حوالي ثلاث أسابيع…» ═════════
// pre-dawn Baghdad again (NightCity, no plate), the C07 trucks return as translucent ghosts, then fade with the night
const GHOSTS = [{x: 470, s: 0.92}, {x: 860, s: 1.0}, {x: 1250, s: 0.92}];
const CAL1 = {x: 1480, y: 460};
export const S1: React.FC<{t: number}> = ({t}) => {
  const g = uid('c09s1', 'a');
  const warm = smooth(t, T.trucks - 0.1, 1.0);
  const pan = moveTo(t, T.s1, 40, -50, 5.4);
  cueSfx('swish', 'c09-ghosts', t >= T.baghdad - 0.1 && t < T.baghdad + 0.2, 860, {at: T.baghdad - 0.1, hit: 0.2, gain: 0.7});
  const calQ = t < T.after ? {s: 0, o: 0} : popRef(clamp01((t - T.after) / 0.3));
  cueSfx('pop', 'c09-cal', t >= T.after && t < T.after + 0.3, CAL1.x, {at: T.after, hit: 0.125});
  return (
    <g>
      <g transform={`translate(${pan} 0)`}>
        <NightCity t={t} id="c09s1city" base={900} />
        <defs>
          <linearGradient id={`${g}-blue`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A1A4A" stopOpacity={0.6} /><stop offset="1" stopColor="#0A1A4A" stopOpacity={0.05} /></linearGradient>
          <linearGradient id={`${g}-warm`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A3A8A" stopOpacity={0} /><stop offset="0.6" stopColor="#FF9A5A" stopOpacity={0.3} /><stop offset="1" stopColor="#FFD08A" stopOpacity={0.45} /></linearGradient>
        </defs>
        <rect x={-200} y={-200} width={2400} height={1100} fill={`url(#${g}-blue)`} opacity={1 - warm * 0.6} />
        {warm > 0 && <rect x={-200} y={0} width={2400} height={900} fill={`url(#${g}-warm)`} opacity={warm} style={{mixBlendMode: 'screen'}} />}
        {/* the avenue */}
        <rect x={-200} y={900} width={2400} height={300} fill="#15163A" />
        <rect x={-200} y={900} width={2400} height={10} fill="#3A3F8A" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={i * 320 - 60} y={1000} width={170} height={12} rx={6} fill="#4A4F92" opacity={0.7} />)}
        {/* the central bank, dim, at the back */}
        <ellipse cx={860} cy={896} rx={300} ry={24} fill="#000" opacity={0.35} />
        <HeroObject t={t} at={-5} src={EL('bank-building')} ar={AR.bank} x={860} y={900 - 270} h={560} glow="#9FC8FF" float={false} sparkles={0} shine={false} id="c09s1bank" />
        <rect x={500} y={330} width={720} height={580} fill="#0B0D2E" opacity={0.35} />
        {/* the ghost trucks of «ليلة الشاحنات» (C07) — memory, translucent, cool */}
        {GHOSTS.map((gh, i) => {
          const on = outE(t, T.baghdad - 0.1 + i * 0.12, 0.6) * fade(t, T.trucks - 0.05 + i * 0.1, 0.55);
          if (on <= 0.01) return null;
          const h = 250 * gh.s, w = h * AR.truck;
          const rise = (1 - outE(t, T.baghdad - 0.1 + i * 0.12, 0.6)) * 30 - (1 - fade(t, T.trucks - 0.05 + i * 0.1, 0.55)) * 24;
          const fl = 0.85 + 0.15 * Math.sin(t * 3.3 + i * 2);
          return (
            <g key={i} opacity={on * 0.55 * fl} transform={`translate(0 ${rise})`}>
              <image href={staticFile(EL('cash-truck'))} x={gh.x - w / 2} y={1030 - h} width={w} height={h}
                style={{filter: `grayscale(1) brightness(1.35) sepia(1) hue-rotate(165deg) saturate(2.2) drop-shadow(0 0 12px ${CYAN})`}} />
            </g>
          );
        })}
      </g>
      {/* a blank tear-off calendar: pages fly off = weeks pass (no dates) */}
      <g transform={`translate(${CAL1.x} ${CAL1.y}) scale(${calQ.s})`} opacity={calQ.o * fade(t, T.trucks + 0.2, 0.3)}>
        <CalBlock />
      </g>
      {Array.from({length: 7}, (_, i) => {
        const at = T.weeks - 0.08 + i * 0.13;
        if (t < at) return null;
        const [dx, dy] = move(t, at, [0, 0], [-260 - rand(i * 3 + 1) * 380, -420 - rand(i * 7 + 2) * 220], 0.9, ease.out);
        const rot = lerp(0, -40 - rand(i * 5) * 120, outE(t, at, 0.9));
        const o = fade(t, at + 0.55, 0.35);
        if (o <= 0) return null;
        cueSfx('page', `c09-page${i}`, i % 3 === 0 && t >= at && t < at + 0.2, CAL1.x, {at, hit: 0.08, gain: 0.6});
        return (
          <g key={i} transform={`translate(${CAL1.x + dx} ${CAL1.y + 30 + dy}) rotate(${rot}) scale(${1 - outE(t, at, 0.9) * 0.3})`} opacity={o}>
            <CalSheet />
          </g>
        );
      })}
      <Pill t={t} at={T.year} out={T.trucks + 0.25} text="نفس السنة" x={1480} y={180} size={60} kind="white" id="c09s1y" />
      <Pill t={t} at={T.weeks} out={T.trucks + 0.3} text="بعد حوالي ثلاث أسابيع" x={1440} y={700} size={52} kind="white" id="c09s1w" dir={[0, 1]} />
    </g>
  );
};
const CalSheet: React.FC = () => (
  <g>
    <rect x={-120} y={-100} width={240} height={220} rx={16} fill="#FFFFFF" stroke={OUT} strokeWidth={7} />
    {[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => <rect key={`${r}-${c}`} x={-92 + c * 38} y={-62 + r * 42} width={26} height={24} rx={6} fill="#C9C6DE" />))}
  </g>
);
const CalBlock: React.FC = () => (
  <g>
    <rect x={-128} y={-122} width={256} height={286} rx={22} fill="#000" opacity={0.35} transform="translate(10 12)" />
    <rect x={-128} y={-122} width={256} height={286} rx={22} fill="#E6E2F2" stroke={OUT} strokeWidth={8} />
    <path d="M-128 -40 V-100 Q-128 -122 -106 -122 H106 Q128 -122 128 -100 V-40 Z" fill="#D8283A" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-110} y={-110} width={220} height={10} rx={5} fill="#FFFFFF" opacity={0.35} />
    {[-70, 70].map((rx) => <rect key={rx} x={rx - 11} y={-146} width={22} height={50} rx={11} fill="#B9BCD6" stroke={OUT} strokeWidth={6} />)}
    <g transform="translate(0 50)"><CalSheet /></g>
  </g>
);

// ═════════════════════════════════════ S2 · 539.80 · «في وسط بغداد… المتحف العراقي… مو متحف عادي…» ═════════════
// the painted hall, warm; push toward the left winged bull; a spotlight snaps on it; the cases light up one by one
const S2CAM = {at: T.s2, dur: 8.4, from: {x: 0.5, y: 0.56, s: 1.03}, to: {x: 0.41, y: 0.5, s: 1.3}};
const CASES2 = [
  {x0: 0, y0: 560, x1: 235, y1: 800, at: T.top - 0.05},
  {x0: 320, y0: 600, x1: 485, y1: 735, at: T.top + 0.18},
  {x0: 1555, y0: 600, x1: 1720, y1: 735, at: T.top + 0.4},
  {x0: 1785, y0: 560, x1: 1990, y1: 800, at: T.top + 0.6},
];
export const S2: React.FC<{t: number}> = ({t}) => {
  const {P, ih} = plateCam(t, S2CAM.at, S2CAM.dur, S2CAM.from, S2CAM.to);
  const spot = outE(t, T.normal - 0.08, 0.14);
  const dim = 0.42 * smooth(t, T.normal - 0.15, 0.25) * (1 - 0.45 * smooth(t, T.top, 1.0));
  const [bx, by] = P(728, 520);
  const bh = ih * 0.3;
  cueSfx('thump', 'c09-spot', t >= T.normal - 0.08 && t < T.normal + 0.1, bx, {at: T.normal - 0.08, hit: 0.06, gain: 0.7});
  return (
    <g>
      <PlateWorld t={t} src={BG('iraq-museum-hall')} id="c09s2" look="natural" at={S2CAM.at} dur={S2CAM.dur} from={S2CAM.from} to={S2CAM.to} />
      <PlateFx t={t} kind="dust" density={0.7} seed={3} />
      {/* the room dims → one spotlight on the bull */}
      <rect x={0} y={0} width={1920} height={1080} fill="#0A0418" opacity={dim} />
      {spot > 0 && (
        <g opacity={spot} style={{mixBlendMode: 'screen'}}>
          <defs>
            <linearGradient id="c09s2cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF1C4" stopOpacity={0.55} /><stop offset="1" stopColor="#FFD27A" stopOpacity={0.12} /></linearGradient>
          </defs>
          <path d={`M${bx - 40} -40 L${bx + 40} -40 L${bx + bh * 0.75} ${by + bh * 0.62} L${bx - bh * 0.75} ${by + bh * 0.62} Z`} fill="url(#c09s2cone)" />
        </g>
      )}
      <Glow x={bx} y={by + bh * 0.58} rx={bh * 0.8} ry={bh * 0.16} color="#FFD27A" o={0.5 * spot} id="c09s2pool" />
      {t >= T.normal - 0.08 && (
        <HeroObject t={t} at={T.normal - 0.08} src={EL('winged-bull')} ar={AR.bull} x={bx} y={by} h={bh} glow={GOLD} enter="zoom" float={false} sparkles={4} id="c09s2bull" />
      )}
      {/* the cases light up down the hall */}
      {CASES2.map((c, i) => {
        const on = outE(t, c.at, 0.35);
        if (on <= 0) return null;
        const [x0, y0] = P(c.x0, c.y0), [x1, y1] = P(c.x1, c.y1);
        cueSfx('tick', `c09-case${i}`, t >= c.at && t < c.at + 0.2, (x0 + x1) / 2, {at: c.at, hit: 0.05, gain: 0.8});
        return (
          <g key={i}>
            <Glow x={(x0 + x1) / 2} y={(y0 + y1) / 2} rx={(x1 - x0) * 0.9} ry={(y1 - y0) * 0.8} color="#FFE7A8" o={0.75 * on} id={`c09s2c${i}`} />
            <rect x={x0 + 4} y={y0 + 4} width={x1 - x0 - 8} height={y1 - y0 - 8} fill="none" stroke="#FFF3C8" strokeWidth={5} opacity={0.8 * on} rx={4} />
            {[0, 1].map((k) => <Sparkle key={k} x={x0 + (x1 - x0) * (0.3 + 0.4 * k)} y={y0 + (y1 - y0) * (0.25 + 0.3 * k)} r={14 * on * (0.6 + 0.4 * Math.sin(t * 5 + i + k))} o={on} color={k ? GOLD : '#FFFFFF'} />)}
          </g>
        );
      })}
      <Pill t={t} at={T.centre - 0.05} out={T.museum - 0.12} text="في وسط بغداد" x={960} y={150} size={56} kind="white" id="c09s2c" />
      <Pill t={t} at={T.museum} out={T.meso - 0.22} text="المتحف العراقي" x={960} y={150} size={68} kind="gold" id="c09s2m" />
      <StrikeSwap t={t} at={T.not - 0.05} strikeAt={T.normal + 0.1} swapAt={T.top} from="متحف عادي" to="من أهم متاحف العالم" x={1425} y={250} size={56} id="c09s2sw" out={T.meso - 0.25} />
      <Pill t={t} at={T.meso} text="بلاد الرافدين" x={960} y={150} size={72} kind="gold" id="c09s2r" />
    </g>
  );
};

// ═════════════════════════════════════ S3 · 547.98 · «والأرض اللي بين دجلة والفرات…» ═══════════════════════════
const MAP3: [[number, number], [number, number]] = [[37, 29], [50, 38]];
const NEIGH = ['turkey', 'syria', 'iran', 'saudi arabia', 'jordan', 'kuwait', 'lebanon', 'israel'];
export const S3: React.FC<{t: number}> = ({t}) => {
  const proj = nightProj(MAP3, 1920, 1080);
  const tig = TIGRIS.map(([a, b]) => proj(a, b) as [number, number]);
  const eup = EUPHRATES.map(([a, b]) => proj(a, b) as [number, number]);
  const between = smoothD([...eup, ...tig.slice().reverse()]) + ' Z';
  const land = outE(t, T.rose - 0.1, 0.5);
  const [bx, by] = proj(BAGHDAD[0], BAGHDAD[1]);
  const z = moveTo(t, T.rose - 0.15, 1, 1.32, 0.9);
  const [cx, cy] = move(t, T.rose - 0.15, [960, 540], [bx - 40, by], 0.9);
  const mid = (pts: [number, number][], f: number) => pts[Math.round((pts.length - 1) * f)];
  const [tx, ty] = mid(tig, 0.36), [ex, ey] = mid(eup, 0.4);
  cueSfx('sparkle', 'c09-land', t >= T.rose - 0.1 && t < T.rose + 0.2, bx, {at: T.rose - 0.1, hit: 0.2, gain: 0.8});
  return (
    <g>
      <g transform={`translate(960 540) scale(${z}) translate(${-cx} ${-cy})`}>
        <g>
          <PaperMap t={t} id="c09s3pap" />
          <NightMap t={t} region={MAP3} id="c09s3map" mode="paper" min={4}
            areas={[{countries: NEIGH, fill: '#D9B98A'}, {countries: ['iraq'], fill: '#F2CE86'}]} />
          {/* sunset tint */}
          <rect x={-400} y={-400} width={2720} height={1880} fill="#FF8A4A" opacity={0.12} />
          {land > 0 && (
            <g>
              <path d={between} fill={GOLD} opacity={0.42 * land} />
              <path d={between} fill="none" stroke="#FFE08A" strokeWidth={10} opacity={0.5 * land} strokeLinejoin="round" />
            </g>
          )}
          <River pts={tig} p={smooth(t, T.tigris - 0.15, 0.75)} />
          <River pts={eup} p={smooth(t, T.euph - 0.15, 0.75)} />
          {[[T.tigris - 0.1, tx + 30], [T.euph - 0.1, ex - 30]].map(([at, xx], i) => {
            cueSfx('swish', `c09-river${i}`, t >= at && t < at + 0.25, xx, {at, hit: 0.2, gain: 0.7});
            return null;
          })}
          <Pill t={t} at={T.tigris} text="دجلة" x={tx + 150} y={ty - 20} size={60} kind="white" id="c09s3t" />
          <Pill t={t} at={T.euph} text="الفرات" x={ex - 150} y={ey + 20} size={60} kind="white" id="c09s3e" />
        </g>
      </g>
    </g>
  );
};

// ═════════════════════════════════════ S4 · 551.02 · ★ «من أوائل المدن… الإمبراطوريات… انولدت الكتابة نفسها» ═══
// Uruk at sunset; a faceless scribe holds a clay tablet; gold outlines trace the first city; the camera dives into the
// tablet and the first writing presses in — wedge by wedge — and flares gold.
const S4CAM = {at: T.s4, dur: 5.6, from: {x: 0.56, y: 0.42, s: 1.1}, to: {x: 0.52, y: 0.45, s: 1.18}};
const ZIG = [[895, 395], [905, 260], [1010, 245], [1015, 195], [1080, 190], [1085, 175], [1130, 170], [1130, 128], [1225, 128], [1225, 170], [1270, 175], [1275, 195], [1300, 200], [1305, 250], [1400, 255], [1410, 395]];
const HOUSES = [[495, 475, 585, 555], [650, 480, 760, 560], [1020, 490, 1135, 575], [1345, 480, 1440, 560], [1230, 535, 1335, 610], [800, 520, 880, 590]];
const SCRIBE = {x: 420, y: 1010, s: 1.5};
const TAB = {x: 420, y: 1010 - 150 * 1.5 + 6, h: 220};
const WEDGES = Array.from({length: 8}, (_, i) => {
  const row = Math.floor(i / 3), col = i % 3;
  return {x: -58 + col * 50 + (row % 2) * 12, y: -52 + row * 46, rot: (rand(i * 13) - 0.5) * 30, s: 0.75 + rand(i * 7) * 0.3, at: T.writing - 0.06 + i * 0.065};
});
const Wedge: React.FC<{s: number; fill: string}> = ({s, fill}) => (
  <g transform={`scale(${s})`}>
    <path d="M0 -8 L13 0 L0 8 Z" fill={fill} />
    <path d="M11 0 H34" stroke={fill} strokeWidth={4} strokeLinecap="round" />
  </g>
);
export const S4: React.FC<{t: number}> = ({t}) => {
  const {P} = plateCam(t, S4CAM.at, S4CAM.dur, S4CAM.from, S4CAM.to);
  const trace = smooth(t, T.cities - 0.15, 1.1);
  const wash = outE(t, T.empires - 0.1, 1.1);
  const [zx, zy] = P(1150, 280);
  const DIVE = T.born - 0.15;
  const zk = moveTo(t, DIVE, 0, 1, 0.75);
  const z = lerp(1, 2.3, zk);
  const [ax, ay] = move(t, DIVE, [TAB.x, TAB.y], [910, 450], 0.75);
  const flare = outE(t, T.itself - 0.05, 0.3);
  const zigD = 'M' + ZIG.map(([a, b]) => P(a, b).map((v) => v.toFixed(1)).join(' ')).join(' L');
  const zigLen = 2200;
  cueSfx('sparkle', 'c09-trace', t >= T.cities - 0.15 && t < T.cities + 0.1, zx, {at: T.cities - 0.15, hit: 0.3, gain: 0.7});
  cueSfx('whoosh', 'c09-dive', t >= DIVE && t < DIVE + 0.3, TAB.x, {at: DIVE, hit: 0.38, gain: 0.8});
  // the current wedge (stylus tip)
  const cur = WEDGES.findIndex((w) => t < w.at + 0.06);
  const curW = cur < 0 ? null : WEDGES[cur];
  return (
    <g>
      <g transform={`translate(${ax} ${ay}) scale(${z}) translate(${-TAB.x} ${-TAB.y})`}>
        <PlateWorld t={t} src={BG('mesopotamia-uruk')} id="c09s4" look="natural" at={S4CAM.at} dur={S4CAM.dur} from={S4CAM.from} to={S4CAM.to} />
        <PlateFx t={t} kind="dust" density={0.6} seed={5} color="#FFD9A0" />
        {/* first cities: gold outlines trace the ziggurat + houses */}
        {trace > 0 && (
          <g opacity={1 - 0.6 * zk}>
            <path d={zigD} fill="none" stroke={GOLD} strokeWidth={24} opacity={0.3} strokeLinejoin="round" strokeDasharray={`${zigLen * trace} ${zigLen * 2}`} />
            <path d={zigD} fill="none" stroke="#FFE7A0" strokeWidth={8} strokeLinejoin="round" strokeDasharray={`${zigLen * trace} ${zigLen * 2}`} />
            {HOUSES.map(([a, b, c, d], i) => {
              const p = clamp01((trace - 0.15 - i * 0.1) / 0.4);
              if (p <= 0) return null;
              const [x0, y0] = P(a, b), [x1, y1] = P(c, d);
              const per = 2 * (x1 - x0 + y1 - y0);
              return (
                <g key={i}>
                  <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="none" stroke={GOLD} strokeWidth={12} opacity={0.25} strokeDasharray={`${per * p} ${per}`} />
                  <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="none" stroke="#FFE7A0" strokeWidth={4} strokeDasharray={`${per * p} ${per}`} />
                </g>
              );
            })}
          </g>
        )}
        {/* first empires: a wash of gold light pours out of the ziggurat */}
        <Glow x={zx} y={zy} rx={260 + 1100 * wash} ry={180 + 640 * wash} color="#FFC94A" o={0.8 * wash * (1 - 0.5 * zk)} id="c09s4wash" />
        {/* the plate dims as we dive into the tablet */}
        <rect x={-200} y={-200} width={2320} height={1480} fill="#120618" opacity={0.6 * zk} />
        {/* foreground: a mud-brick ledge the scribe stands on */}
        <MudLedge />
        <ellipse cx={SCRIBE.x} cy={SCRIBE.y + 4} rx={130} ry={18} fill="#000" opacity={0.35} />
        <StoryPerson t={t} x={SCRIBE.x} y={SCRIBE.y} s={SCRIBE.s} role="man" outfit="robe" body="#C9A36A" hair="bald" beard="#2A1A10" rim={GOLD} pose="hold" id="c09-scribe" />
        {/* the clay tablet in his hands (art), the writing pressed into it */}
        <g transform={`translate(${TAB.x} ${TAB.y})`}>
          <Glow x={0} y={0} rx={TAB.h * (0.9 + 0.5 * flare)} color={GOLD} o={0.25 + 0.6 * flare} id="c09s4tg" />
          <image href={staticFile(EL('cuneiform-tablet'))} x={-TAB.h * AR.tablet / 2} y={-TAB.h / 2} width={TAB.h * AR.tablet} height={TAB.h}
            style={{filter: `drop-shadow(0 0 ${6 + 14 * flare}px rgba(255,201,40,${0.4 + 0.5 * flare}))`}} />
          {/* the lines flare gold on «نفسها» */}
          {flare > 0 && [0, 1, 2].map((r) => (
            <path key={r} d={`M-78 ${-30 + r * 46} H78`} stroke={GOLD} strokeWidth={4} opacity={0.85 * flare} strokeLinecap="round" />
          ))}
          {WEDGES.map((w, i) => {
            if (t < w.at) return null;
            const pr = pressIn(clamp01((t - w.at) / 0.165));
            const gl = Math.exp(-(t - w.at) / 0.25);
            const fill = flare > 0 ? mixH('#6A4426', '#FFD54A', flare) : '#6A4426';
            cueSfx('tick', `c09-wedge${i}`, i % 2 === 0 && t >= w.at && t < w.at + 0.1, TAB.x, {at: w.at, hit: 0.02, gain: 0.7});
            return (
              <g key={i} transform={`translate(${w.x} ${w.y}) rotate(${w.rot}) scale(${pr.s})`} opacity={pr.o}>
                                <Wedge s={w.s} fill={fill} />
                {gl > 0.05 && <Sparkle x={8} y={0} r={18 * gl} o={gl} color={GOLD} />}
              </g>
            );
          })}
          {/* thumbs holding the tablet + the reed stylus pressing */}
          <circle cx={-TAB.h * 0.47} cy={10} r={22} fill="#16121F" stroke={GOLD} strokeWidth={5} />
          <circle cx={TAB.h * 0.47} cy={14} r={22} fill="#16121F" stroke={GOLD} strokeWidth={5} />
          {curW && t > T.writing - 0.5 && (
            <g transform={`translate(${curW.x + 6} ${curW.y})`}>
              <path d="M0 0 L70 -120" stroke="#2A1608" strokeWidth={14} strokeLinecap="round" />
              <path d="M0 0 L70 -120" stroke="#D9B46A" strokeWidth={8} strokeLinecap="round" />
            </g>
          )}
        </g>
      </g>
      <RevealRing t={t} at={T.itself - 0.05} x={910} y={450} r={330} tail />
      <Pill t={t} at={T.cities - 0.05} out={T.empires - 0.18} text="أوائل المدن" x={960} y={140} size={64} kind="white" id="c09s4c" />
      <Pill t={t} at={T.empires - 0.05} out={DIVE} text="أوائل الإمبراطوريات" x={960} y={140} size={64} kind="white" id="c09s4e" />
      <Pill t={t} at={T.itself} text="الكتابة" x={910} y={790} size={84} kind="gold" id="c09s4w" />
    </g>
  );
};
const MudLedge: React.FC = () => {
  const g = uid('c09mud', 'a');
  return (
    <g>
      <defs><linearGradient id={g} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C98A52" /><stop offset="1" stopColor="#7A4A26" /></linearGradient></defs>
      <path d="M-200 1000 H880 L940 1040 V1300 H-200 Z" fill={`url(#${g})`} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-200 1004 H878" stroke="#F2C27E" strokeWidth={8} opacity={0.7} />
      {[0, 1, 2].map((r) => Array.from({length: 9}, (_, c) => (
        <rect key={`${r}-${c}`} x={-180 + c * 120 + (r % 2) * 60} y={1022 + r * 34} width={108} height={26} rx={4} fill="#000" opacity={0.08} />
      )))}
    </g>
  );
};

// ═════════════════════════════════════ S5 · 556.54 · «قبل ما أحد في العالم يكتب أي شيء… كان في ناس هنا يكتبون» ═══
export const S5: React.FC<{t: number}> = ({t}) => {
  const proj = nightProj('world', 1920, 1080);
  const [mx, my] = proj(45.2, 32.4);
  const z = moveTo(t, T.s5, 5, 1, 1.0, ease.out);
  const [cx, cy] = move(t, T.s5, [mx, my], [960, 540], 1.0, ease.out);
  const spot = outE(t, T.here - 0.08, 0.3);
  const rays = outE(t, T.write - 0.05, 0.6);
  const pulse = 1 + 0.12 * Math.sin((t - T.here) * 5);
  const tig = TIGRIS.map(([a, b]) => proj(a, b) as [number, number]);
  const eup = EUPHRATES.map(([a, b]) => proj(a, b) as [number, number]);
  const S = (k: number) => k / z; // keep strokes readable through the zoom
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#07051A" />
      {rays > 0 && <g opacity={rays * 0.9}><Rays t={t} id="c09s5r" x={960 + (mx - cx) * z} y={540 + (my - cy) * z} tone="gold" n={18} spin={3} /></g>}
      <g transform={`translate(960 540) scale(${z}) translate(${-cx} ${-cy})`}>
        {/* faint graticule */}
        {Array.from({length: 13}, (_, i) => <line key={`v${i}`} x1={i * 160} y1={-200} x2={i * 160} y2={1280} stroke="#3A3570" strokeWidth={S(2)} opacity={0.35} />)}
        {Array.from({length: 8}, (_, i) => <line key={`h${i}`} x1={-200} y1={i * 160} x2={2120} y2={i * 160} stroke="#3A3570" strokeWidth={S(2)} opacity={0.35} />)}
        <NightMap t={t} region="world" id="c09s5dim" mode="neon" neon="#34385A" min={3} areas={[{countries: ALL_COUNTRIES, fill: '#0C0A22'}]} />
        <circle cx={mx} cy={my} r={S(10)} fill="#FFE08A" opacity={0.9} />
        <circle cx={mx} cy={my} r={S(26)} fill={GOLD} opacity={0.25} />
        <NightMap t={t} region="world" id="c09s5map" mode="neon" neon="#6A6E92" min={3}
          areas={[{countries: ALL_COUNTRIES, fill: '#141030', at: T.world - 0.1, spread: [44, 33], dur: 0.9}]} />
        <path d={smoothD(tig)} fill="none" stroke={CYAN} strokeWidth={S(3)} opacity={0.9} />
        <path d={smoothD(eup)} fill="none" stroke={CYAN} strokeWidth={S(3)} opacity={0.9} />
      </g>
      {spot > 0 && (() => {
        const sx = 960 + (mx - cx) * z, sy = 540 + (my - cy) * z;
        return (
          <g>
            <Glow x={sx} y={sy} rx={140 * pulse} color={GOLD} o={0.9 * spot} id="c09s5g" />
            <circle cx={sx} cy={sy} r={22 * popRef(clamp01((t - T.here + 0.08) / 0.3)).s} fill="#FFE08A" stroke={OUT} strokeWidth={5} />
            <circle cx={sx} cy={sy} r={40 + 60 * ((t - T.here) % 1.2) / 1.2} fill="none" stroke={GOLD} strokeWidth={4} opacity={0.8 * (1 - ((t - T.here) % 1.2) / 1.2)} />
            <HeroObject t={t} at={T.here + 0.05} src={EL('cuneiform-tablet')} ar={AR.tablet} x={sx} y={sy - 190} h={170} glow={GOLD} sparkles={3} id="c09s5tab" />
          </g>
        );
      })()}
      <Pill t={t} at={T.write - 0.05} text="هنا يكتبون" x={960 + (mx - cx) * z} y={540 + (my - cy) * z + 120} size={64} kind="gold" id="c09s5h" />
    </g>
  );
};

// ═════════════════════════════════════ S6 · 560.44 · «في أبريل وصلت الحرب… والمتحف صار بدون حراسة… دخلوا أول اللصوص» ═
const S6CAM = {at: T.s6, dur: 7.6, from: {x: 0.5, y: 0.56, s: 1.05}, to: {x: 0.5, y: 0.6, s: 1.14}};
const FLASHES = [T.war - 0.05, T.war + 0.38, 562.6, 563.7, 564.9, 566.1, 567.2].map((at, i) => ({at, dx: [640, 1000, 1360, 820, 1200, 560, 1420][i], dy: [60, 90, 40, 70, 50, 80, 60][i]}));
const LOOTERS = [{x: 330, d: 0}, {x: 590, d: 0.1}, {x: 1330, d: 0.05}, {x: 1590, d: 0.16}];
export const S6: React.FC<{t: number}> = ({t}) => {
  const {P} = plateCam(t, S6CAM.at, S6CAM.dur, S6CAM.from, S6CAM.to);
  const [dx, dy] = P(1000, 690);
  return (
    <g>
      <PlateWorld t={t} src={BG('iraq-museum-hall')} id="c09s6" look="night" grade={0.62} at={S6CAM.at} dur={S6CAM.dur} from={S6CAM.from} to={S6CAM.to} />
      {/* war outside: red-orange flashes through the high openings */}
      {FLASHES.map((f, i) => {
        if (t < f.at) return null;
        const k = Math.exp(-(t - f.at) / 0.32);
        const [fx, fy] = P(f.dx, f.dy);
        cueSfx('thump', `c09-blast${i}`, i < 3 && t >= f.at && t < f.at + 0.2, fx, {at: f.at, hit: 0.03, gain: 0.6});
        return <Glow key={i} x={fx} y={fy + 40} rx={520} ry={360} color={i % 2 ? '#FF7A3A' : '#FF4A4A'} o={0.75 * k} id={`c09s6f${i}`} />;
      })}
      <rect x={0} y={0} width={1920} height={1080} fill="#E23A4E" opacity={0.06 * smooth(t, T.war, 1)} style={{mixBlendMode: 'screen'}} />
      <PlateFx t={t} kind="smoke" density={0.6} seed={7} />
      {/* the staff walk out (right) */}
      {[{x: 820, d: 0, prop: 'briefcase' as const}, {x: 1040, d: 0.18, prop: 'none' as const}].map((p, i) => {
        const at = T.left - 0.25 + p.d;
        const x = moveTo(t, at, p.x, 2250, 2.1, ease.in);
        if (x > 2200) return null;
        const walking = t > at;
        return <StoryPerson key={i} t={t} x={x} y={1000} s={0.95} role="man" outfit="shirt" body="#4A6A9A" rim="#7FD8FF" prop={p.prop} pose={walking ? 'walk' : 'idle'} id={`c09-staff${i}`} />;
      })}
      {/* the empty guard posts */}
      {[P(760, 760), P(1240, 760)].map(([gx, gy], i) => {
        const on = outE(t, T.guard - 0.08 + i * 0.12, 0.35);
        if (on <= 0) return null;
        return (
          <g key={i} transform={`translate(${gx} ${gy}) scale(${0.62 * (0.8 + 0.2 * on)})`} opacity={on * (0.8 + 0.2 * Math.sin(t * 4 + i))}>
            <path d={PERSON_D} fill="#FFFFFF" fillOpacity={0.05} stroke="#FFFFFF" strokeWidth={9} strokeDasharray="24 16" strokeLinejoin="round" />
            <circle cx={0} cy={-330} r={68} fill="#FFFFFF" fillOpacity={0.05} stroke="#FFFFFF" strokeWidth={9} strokeDasharray="24 16" />
          </g>
        );
      })}
      {/* looters burst in from the doorway (red rim) */}
      {LOOTERS.map((l, i) => {
        const at = T.enter - 0.2 + l.d;
        if (t < at) return null;
        const u = moveTo(t, at, 0, 1, 0.85, ease.out);
        const x = lerp(dx + (i - 1.5) * 30, l.x, u), y = lerp(dy, 1040, u), s = lerp(0.3, 1.05, u);
        return (
          <g key={i} opacity={clamp01((t - at) / 0.12)}>
            <ellipse cx={x} cy={y + 4} rx={110 * s} ry={14 * s} fill="#000" opacity={0.4} />
            <StoryPerson t={t} x={x} y={y} s={s} role="man" outfit="hoodie" hat="hood" body="#2A2238" rim={RED} pose={u < 0.95 ? 'walk' : 'point'} flip={l.x < 960} id={`c09-looter${i}`} />
          </g>
        );
      })}
      <Pill t={t} at={T.april - 0.05} out={T.guard - 0.2} text="أبريل" x={960} y={150} size={64} kind="white" id="c09s6a" />
      <Pill t={t} at={T.guard} out={T.d10 - 0.15} text="بدون حراسة" x={960} y={150} size={64} kind="red" id="c09s6g" />
      <DateTile t={t} at={T.d10 - 0.05} x={960} y={160} />
    </g>
  );
};
/** the black tile with gold digits — «10 أبريل» (YearBadge look, text exactly as spoken) */
const DateTile: React.FC<{t: number; at: number; x: number; y: number}> = ({t, at, x, y}) => {
  if (t < at) return null;
  const q = popRef(clamp01((t - at) / 0.3));
  cueSfx('pop', 'c09-date', t >= at && t < at + 0.3, x, {at, hit: 0.125});
  const w = textWidth('10 أبريل', 84) + 110;
  return (
    <g transform={`translate(${x} ${y}) scale(${q.s})`} opacity={q.o}>
      <rect x={-w / 2 - 8} y={-78} width={w + 16} height={156} rx={30} fill={GOLD} opacity={0.22} />
      <rect x={-w / 2} y={-70} width={w} height={140} rx={24} fill="#0B0816" stroke={GOLD} strokeWidth={7} />
      <GlowText text="10 أبريل" x={0} y={4} size={84} tone="gold" id="c09s6dt" />
    </g>
  );
};

// ═════════════════════════════════════ S7 · 567.60 · «وفي أقل من 48 ساعة انتهى كل شيء» ═════════════════════════
const RING = {x: 960, y: 500, r: 330};
export const S7: React.FC<{t: number}> = ({t}) => {
  const sweep = 360 * smooth(t, T.s7 + 0.05, T.over - T.s7 - 0.05);
  const done = outE(t, T.over - 0.05, 0.3);
  const off = smooth(t, T.dark - 0.05, 0.16);
  const pillO = fade(t, T.dark + 0.35, 0.3);
  for (let k = 0; k < 6; k++) {
    const at = T.s7 + 0.1 + k * 0.33;
    cueSfx('tick', `c09-48t${k}`, t >= at && t < at + 0.1, 960, {at, hit: 0.01, gain: 0.8});
  }
  const sr = ((sweep - 90) * Math.PI) / 180;
  return (
    <g>
      <g opacity={1 - off}>
        <PlateWorld t={t} src={BG('iraq-museum-hall')} id="c09s7" look="night" grade={0.8} at={T.s7} dur={4} from={{x: 0.5, y: 0.6, s: 1.14}} to={{x: 0.5, y: 0.6, s: 1.2}} />
        <rect x={0} y={0} width={1920} height={1080} fill="#07040F" opacity={0.45} />
        {/* time-lapse: looters' shadows rush back and forth */}
        {[0, 1, 2, 3, 4].map((i) => {
          const ph = t * (2.1 + i * 0.37) + i * 1.9;
          const x = 960 + Math.sin(ph) * (700 + i * 60);
          const dir = Math.cos(ph) > 0;
          return (
            <g key={i} opacity={0.5}>
              <StoryPerson t={t} x={x} y={1010 + (i % 2) * 30} s={0.95 + (i % 3) * 0.08} role="man" hat="hood" body="#0A0612" rim="#5A1A26" pose="walk" flip={!dir} id={`c09-shadow${i}`} />
            </g>
          );
        })}
        {/* the 48-tick ring */}
        <circle cx={RING.x} cy={RING.y} r={RING.r + 70} fill="#05030F" opacity={0.55} />
        <Glow x={RING.x} y={RING.y} rx={RING.r * (1.2 + 0.2 * done)} color={GOLD} o={0.25 + 0.45 * done * Math.exp(-(t - T.over) / 0.6)} id="c09s7g" />
        {Array.from({length: 48}, (_, i) => {
          const a = (i / 48) * Math.PI * 2 - Math.PI / 2;
          const lit = sweep >= (i / 48) * 360;
          const big = i % 6 === 0;
          const r0 = RING.r - (big ? 46 : 30), r1 = RING.r;
          return (
            <line key={i} x1={RING.x + Math.cos(a) * r0} y1={RING.y + Math.sin(a) * r0} x2={RING.x + Math.cos(a) * r1} y2={RING.y + Math.sin(a) * r1}
              stroke={lit ? '#FFD54A' : '#3A3358'} strokeWidth={big ? 12 : 8} strokeLinecap="round" />
          );
        })}
        <circle cx={RING.x} cy={RING.y} r={RING.r + 22} fill="none" stroke={OUT} strokeWidth={10} />
        <circle cx={RING.x} cy={RING.y} r={RING.r + 22} fill="none" stroke={GOLD} strokeWidth={4} opacity={0.8} />
        {sweep > 0 && sweep < 360 && (
          <g>
            <line x1={RING.x} y1={RING.y} x2={RING.x + Math.cos(sr) * (RING.r - 10)} y2={RING.y + Math.sin(sr) * (RING.r - 10)} stroke={OUT} strokeWidth={16} strokeLinecap="round" />
            <line x1={RING.x} y1={RING.y} x2={RING.x + Math.cos(sr) * (RING.r - 10)} y2={RING.y + Math.sin(sr) * (RING.r - 10)} stroke="#FFE08A" strokeWidth={8} strokeLinecap="round" />
          </g>
        )}
      </g>
      {pillO > 0 && (
        <g opacity={pillO}>
          <NPill text="أقل من 48 ساعة" x={RING.x} y={RING.y} size={72} kind="gold" id="c09s7p" p={pp(t, T.h48 - 0.05)} />
        </g>
      )}
    </g>
  );
};

// ═════════════════════════════════════ S8 · 571.28 · «فترينات مكسّرة، تماثيل… محطمة على الأرض، ومخازن مفتوحة» ═══
// code-built dark hall (director: no plate here): torch beams, a showcase shatters, a statue topples and breaks, the
// storeroom door swings open on empty shelves.
const CASE8 = {x: 1390, base: 1050, h: 600};
const STAT = {x: 560, top: 720};
const FALL = {at: T.broken - 0.12, dur: 0.32};
const SHARDS = Array.from({length: 18}, (_, i) => ({
  vx: (rand(i * 3 + 1) - 0.5) * 900, vy: -220 - rand(i * 5 + 2) * 420, rot: (rand(i * 7) - 0.5) * 540,
  sx: (rand(i * 11) - 0.5) * 260, sy: -rand(i * 13) * 250, s: 0.6 + rand(i * 17) * 0.9,
}));
export const S8: React.FC<{t: number}> = ({t}) => {
  const pan = moveTo(t, T.s8, 30, -30, 5.6);
  const sh = t >= T.smash;
  const su = clamp01((t - T.smash) / 0.9);
  const lit = outE(t, T.years - 0.2, 0.4);
  const swing = Math.sin(t * 0.9) * 10;
  const beamL = lerp(-38 + swing, -52, lit) * (1 - smooth(t, T.stores - 0.4, 0.5)) + -28 * smooth(t, T.stores - 0.4, 0.5);
  const beamR = lerp(-140 - swing, -118, smooth(t, T.smash - 0.3, 0.3)) * (1 - smooth(t, T.stores - 0.4, 0.5)) + -150 * smooth(t, T.stores - 0.4, 0.5);
  cueSfx('impact', 'c09-glass', t >= T.smash - 0.02 && t < T.smash + 0.15, CASE8.x, {at: T.smash - 0.02, hit: 0.02});
  return (
    <g>
      <g transform={`translate(${pan} 0)`}>
        <DarkHall t={t} door={smooth(t, T.stores - 0.12, 0.55)} />
        {/* the statue: lit, then falls and breaks */}
        <Statue t={t} lit={lit} />
        {/* the showcase (art) shatters */}
        <Showcase t={t} sh={sh} su={su} />
      </g>
      <Beam x={-60} y={1160} a={beamL} id="c09s8bl" o={0.9} />
      <Beam x={1980} y={1160} a={beamR} id="c09s8br" o={0.75} />
      {/* light pools where the torches land + near foreground (parallax) for depth */}
      <Glow x={-60 + Math.cos((beamL * Math.PI) / 180) * 760} y={1160 + Math.sin((beamL * Math.PI) / 180) * 760} rx={260} ry={120} color="#FFE9B0" o={0.35} id="c09s8pl" />
      <g transform={`translate(${pan * 2.2} 0)`}>
        {[[-40, 1], [1960, -1]].map(([x, d], i) => (
          <g key={i}>
            <rect x={x - 110} y={-100} width={220} height={1300} fill="#06040C" />
            <rect x={x + d * 104 - 4} y={-100} width={8} height={1300} fill="#8A7AB8" opacity={0.35} />
          </g>
        ))}
        {Array.from({length: 7}, (_, i) => (
          <path key={i} d="M0 -26 L30 14 L-24 20 Z" transform={`translate(${260 + i * 230 + rand(i * 9) * 80} ${1050 + rand(i * 4) * 30}) rotate(${rand(i * 6) * 180}) scale(${1.2 + rand(i) * 0.8})`} fill="#9FC8E8" stroke="#E6F4FF" strokeWidth={3} opacity={0.55} />
        ))}
      </g>
      {sh && <Flash t={t} at={T.smash} strength={0.25} />}
      <Pill t={t} at={T.years} out={T.stores - 0.3} text="عمرها آلاف السنين" x={STAT.x + 420} y={330} size={60} kind="white" id="c09s8y" />
      <Pill t={t} at={T.stores} text="مخازن مفتوحة" x={960} y={180} size={60} kind="grey" id="c09s8m" />
    </g>
  );
};
const DarkHall: React.FC<{t: number; door: number}> = ({t, door}) => {
  const g = uid('c09hall', 'a');
  const D = {x: 960, w: 200, top: 360, bot: 640};
  return (
    <g>
      <defs>
        <linearGradient id={`${g}-w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1C1430" /><stop offset="1" stopColor="#2E2140" /></linearGradient>
        <linearGradient id={`${g}-f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A2036" /><stop offset="1" stopColor="#0F0A18" /></linearGradient>
        <linearGradient id={`${g}-p`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3A2C4A" /><stop offset="0.6" stopColor="#2A1F38" /><stop offset="1" stopColor="#140E20" /></linearGradient>
        <linearGradient id={`${g}-in`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6A4A3A" /><stop offset="1" stopColor="#2A1C20" /></linearGradient>
        <pattern id={`${g}-brick`} width={120} height={56} patternUnits="userSpaceOnUse">
          <path d="M0 0 H120 M0 28 H120 M60 0 V28 M0 28 V56 M120 28 V56" stroke="#000" strokeWidth={3} opacity={0.22} fill="none" />
        </pattern>
      </defs>
      <rect x={-100} y={-100} width={2120} height={740} fill={`url(#${g}-w)`} />
      <rect x={-100} y={-100} width={2120} height={740} fill={`url(#${g}-brick)`} />
      {/* frieze */}
      <rect x={-100} y={96} width={2120} height={44} fill="#5A4226" stroke={OUT} strokeWidth={6} />
      <path d={Array.from({length: 40}, (_, i) => `M${-100 + i * 56} 132 L${-72 + i * 56} 104 L${-44 + i * 56} 132`).join(' ')} stroke="#C99A52" strokeWidth={4} fill="none" opacity={0.6} />
      {/* relief panels with faint figures */}
      {[[360, 760], [1160, 1560]].map(([a, b], i) => (
        <g key={i}>
          <rect x={a} y={250} width={b - a} height={300} fill="#3A2C40" stroke={OUT} strokeWidth={6} />
          {[0, 1, 2, 3].map((k) => (
            <g key={k} transform={`translate(${a + 60 + k * ((b - a - 120) / 3)} 530) scale(0.62)`} opacity={0.5}>
              <path d={PERSON_D} fill="#55465E" />
              <circle cx={0} cy={-330} r={62} fill="#55465E" />
            </g>
          ))}
        </g>
      ))}
      {/* pilasters */}
      {[220, 1700].map((x) => (
        <g key={x}>
          <rect x={x - 70} y={-100} width={140} height={740} fill={`url(#${g}-p)`} stroke={OUT} strokeWidth={7} />
          <rect x={x - 90} y={590} width={180} height={50} fill="#3A2C4A" stroke={OUT} strokeWidth={6} />
          <rect x={x - 54} y={-100} width={10} height={690} fill="#FFFFFF" opacity={0.08} />
        </g>
      ))}
      {/* the storeroom door at the back */}
      <rect x={D.x - D.w / 2 - 20} y={D.top - 24} width={D.w + 40} height={D.bot - D.top + 24} fill="#4A3424" stroke={OUT} strokeWidth={7} />
      <rect x={D.x - D.w / 2} y={D.top} width={D.w} height={D.bot - D.top} fill={`url(#${g}-in)`} stroke={OUT} strokeWidth={5} />
      {door > 0 && (
        <g opacity={door}>
          <Glow x={D.x} y={(D.top + D.bot) / 2} rx={D.w * 0.7} ry={(D.bot - D.top) * 0.6} color="#FFC98A" o={0.5} id="c09halld" />
          {[0, 1, 2].map((k) => <rect key={k} x={D.x - D.w / 2 + 14} y={D.top + 50 + k * 72} width={D.w - 28} height={10} fill="#2A1A12" stroke={OUT} strokeWidth={3} />)}
          {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={D.x - 60 + k * 30 + Math.sin(t * 0.7 + k) * 6} cy={D.top + 60 + ((t * 18 + k * 47) % 200)} r={3} fill="#FFE7B0" opacity={0.5} />)}
        </g>
      )}
      {/* the door leaf swings open (hinge on the left) */}
      <g transform={`translate(${D.x - D.w / 2} 0) scale(${lerp(1, 0.12, door)} 1) translate(${-(D.x - D.w / 2)} 0)`}>
        <rect x={D.x - D.w / 2} y={D.top} width={D.w} height={D.bot - D.top} fill="#5A3E28" stroke={OUT} strokeWidth={6} />
        <rect x={D.x - D.w / 2 + 22} y={D.top + 24} width={D.w - 44} height={100} fill="none" stroke="#3A2618" strokeWidth={6} />
        <rect x={D.x - D.w / 2 + 22} y={D.top + 150} width={D.w - 44} height={100} fill="none" stroke="#3A2618" strokeWidth={6} />
        <circle cx={D.x + D.w / 2 - 26} cy={(D.top + D.bot) / 2} r={9} fill="#C99A52" stroke={OUT} strokeWidth={3} />
      </g>
      {/* floor in perspective */}
      <path d="M-100 640 H2020 V1180 H-100 Z" fill={`url(#${g}-f)`} />
      <rect x={-100} y={636} width={2120} height={8} fill="#4A3A5A" />
      {[-1400, -900, -500, -200, 100, 400, 700, 1000, 1300, 1600, 2000, 2400, 3000].map((bx, i) => <line key={i} x1={960 + (bx - 960) * 0.18} y1={640} x2={bx} y2={1100} stroke="#000" strokeWidth={3} opacity={0.25} />)}
      {[690, 760, 850, 970].map((y) => <line key={y} x1={-100} y1={y} x2={2020} y2={y} stroke="#000" strokeWidth={3} opacity={0.2} />)}
      {/* debris already on the floor: an overturned empty case + shards */}
      <g transform="translate(250 790) rotate(-12)">
        <rect x={-120} y={-60} width={240} height={110} fill="#0E1626" stroke="#9FC8FF" strokeWidth={4} opacity={0.6} />
        <rect x={-130} y={50} width={260} height={30} fill="#3A2A1E" stroke={OUT} strokeWidth={5} />
      </g>
      {Array.from({length: 14}, (_, i) => (
        <path key={i} d={`M${200 + rand(i * 3) * 1500} ${760 + rand(i * 5) * 260} l${10 + rand(i) * 20} -12 l8 18 z`} fill="#BFE3FF" opacity={0.45} />
      ))}
      {/* cool moonlight from high on the left */}
      <path d="M380 -100 L560 -100 L1100 1100 L700 1100 Z" fill="#9FB8FF" opacity={0.07} style={{mixBlendMode: 'screen'}} />
      <PlateFx t={t} kind="dust" density={0.5} seed={9} color="#C9D6FF" />
    </g>
  );
};
// a Sumerian praying figure in grey stone (no face detail), feet at 0,0, ≈ 300 tall
const statueParts = (g: string) => ({
  base: <rect x={-52} y={-26} width={104} height={26} rx={4} fill={`url(#${g})`} stroke={OUT} strokeWidth={6} />,
  skirt: (
    <g>
      <path d="M-50 -24 L-40 -150 Q0 -160 40 -150 L50 -24 Z" fill={`url(#${g})`} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M${-46 + k * 2} ${-48 - k * 26} Q0 ${-56 - k * 26} ${46 - k * 2} ${-48 - k * 26}`} fill="none" stroke="#5E5C6A" strokeWidth={4} />)}
    </g>
  ),
  torso: (
    <g>
      <path d="M-38 -150 L-34 -214 Q0 -230 34 -214 L38 -150 Z" fill={`url(#${g})`} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-34 -210 Q-46 -180 -10 -176 M34 -210 Q46 -180 10 -176" fill="none" stroke={OUT} strokeWidth={6} strokeLinecap="round" />
      <ellipse cx={0} cy={-178} rx={18} ry={13} fill="#A8A6B2" stroke={OUT} strokeWidth={5} />
    </g>
  ),
  head: (
    <g>
      <rect x={-11} y={-240} width={22} height={16} fill={`url(#${g})`} stroke={OUT} strokeWidth={5} />
      <path d="M-22 -258 Q0 -196 22 -258 Z" fill="#6E6C7A" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <ellipse cx={0} cy={-270} rx={26} ry={30} fill={`url(#${g})`} stroke={OUT} strokeWidth={6} />
      <path d="M-26 -276 Q0 -306 26 -276" fill="none" stroke="#6E6C7A" strokeWidth={8} />
    </g>
  ),
});
const Statue: React.FC<{t: number; lit: number}> = ({t, lit}) => {
  const g = uid('c09stat', 'a');
  const parts = statueParts(g);
  const fu = clamp01((t - FALL.at) / FALL.dur);
  const landed = t >= FALL.at + FALL.dur;
  const a = 92 * ease.in(fu);
  const dropY = 260 * ease.in(fu), dropX = 90 * fu;
  const S = 1.55;
  const px = STAT.x + 52 * S, py = STAT.top;
  cueSfx('impact', 'c09-stone', t >= FALL.at + FALL.dur - 0.02 && t < FALL.at + FALL.dur + 0.15, STAT.x + 200, {at: FALL.at + FALL.dur - 0.02, hit: 0.02});
  const lu = clamp01((t - FALL.at - FALL.dur) / 0.45);
  return (
    <g>
      <defs><linearGradient id={g} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={mixH('#8E8C9A', '#D6D3E0', lit)} /><stop offset="1" stopColor={mixH('#55535F', '#8A8896', lit)} /></linearGradient></defs>
      {/* plinth */}
      <rect x={STAT.x - 110} y={STAT.top} width={220} height={300} fill="#3A2C46" stroke={OUT} strokeWidth={7} />
      <rect x={STAT.x - 124} y={STAT.top - 14} width={248} height={26} fill="#4E3E5C" stroke={OUT} strokeWidth={6} />
      <rect x={STAT.x - 96} y={STAT.top + 20} width={12} height={220} fill="#FFFFFF" opacity={0.08} />
      <Glow x={STAT.x} y={STAT.top - 220} rx={280} ry={330} color="#FFF2C8" o={0.35 * lit * (landed ? 0.4 : 1)} id="c09statg" />
      {!landed && (
        <g transform={`translate(${dropX} ${dropY}) rotate(${a} ${px} ${py}) translate(${STAT.x} ${STAT.top}) scale(${S})`}>
          {parts.base}{parts.skirt}{parts.torso}{parts.head}
        </g>
      )}
      {landed && (
        <g>
          {[
            {el: <>{parts.base}{parts.skirt}</>, x: STAT.x + 280, r: 94, dx: 20},
            {el: parts.torso, x: STAT.x + 560, r: 70, dx: 60},
            {el: parts.head, x: STAT.x + 720, r: 120, dx: 90},
          ].map((p, i) => (
            <g key={i} transform={`translate(${p.x + p.dx * ease.out(lu)} ${1010}) rotate(${p.r + 10 * ease.out(lu)}) scale(${S}) translate(0 ${i === 0 ? 0 : i === 1 ? 180 : 255})`}>{p.el}</g>
          ))}
          {/* dust puff */}
          {Array.from({length: 7}, (_, k) => {
            const du = clamp01((t - FALL.at - FALL.dur) / 1.2);
            return <circle key={k} cx={STAT.x + 260 + (k - 3) * 70 * (0.4 + du)} cy={1010 - 40 * du - (k % 2) * 30} r={40 + 70 * du} fill="#9C93A8" opacity={0.35 * (1 - du)} />;
          })}
        </g>
      )}
    </g>
  );
};
const Showcase: React.FC<{t: number; sh: boolean; su: number}> = ({t, sh, su}) => {
  const w = CASE8.h * AR.showcase, x0 = CASE8.x - w / 2, y0 = CASE8.base - CASE8.h;
  const cut = CASE8.base - CASE8.h * 0.44;
  const id = uid('c09case', 'a');
  return (
    <g>
      <ellipse cx={CASE8.x} cy={CASE8.base - 4} rx={w * 0.55} ry={22} fill="#000" opacity={0.45} />
      <defs><clipPath id={id}><rect x={x0 - 20} y={sh ? cut : y0 - 20} width={w + 40} height={CASE8.h + 40} /></clipPath></defs>
      {!sh && <Glow x={CASE8.x} y={y0 + CASE8.h * 0.3} rx={w * 0.6} color="#BFE3FF" o={0.3} id="c09caseg" />}
      <g clipPath={`url(#${id})`}>
        <image href={staticFile(EL('glass-showcase'))} x={x0} y={y0} width={w} height={CASE8.h} />
      </g>
      {sh && (
        <g>
          {/* jagged glass left on the base */}
          <path d={`M${x0 + w * 0.08} ${cut + 4} L${x0 + w * 0.14} ${cut - 70} L${x0 + w * 0.22} ${cut - 10} L${x0 + w * 0.3} ${cut - 46} L${x0 + w * 0.36} ${cut + 4} Z`} fill="#BFE3FF" opacity={0.55} stroke="#FFFFFF" strokeWidth={3} />
          <path d={`M${x0 + w * 0.62} ${cut + 4} L${x0 + w * 0.7} ${cut - 34} L${x0 + w * 0.78} ${cut - 90} L${x0 + w * 0.86} ${cut - 20} L${x0 + w * 0.92} ${cut + 4} Z`} fill="#BFE3FF" opacity={0.55} stroke="#FFFFFF" strokeWidth={3} />
          {SHARDS.map((s, i) => {
            const k = ease.out(su);
            const x = CASE8.x + s.sx * 0.5 + s.vx * k;
            const y = y0 + CASE8.h * 0.28 + s.sy * 0.5 + s.vy * k + 900 * su * su;
            const yy = Math.min(y, CASE8.base - 6 + (i % 4) * 10);
            const o = 1 - clamp01((su - 0.7) / 0.3) * 0.5;
            return (
              <path key={i} d="M0 -18 L14 10 L-12 12 Z" transform={`translate(${x} ${yy}) rotate(${s.rot * k}) scale(${s.s})`} fill="#CFE9FF" stroke="#FFFFFF" strokeWidth={2} opacity={0.8 * o} />
            );
          })}
          <Sparkle x={CASE8.x} y={y0 + CASE8.h * 0.3} r={60 * Math.exp(-(t - T.smash) / 0.2)} o={Math.exp(-(t - T.smash) / 0.25)} color="#FFFFFF" />
        </g>
      )}
    </g>
  );
};

// ═════════════════════════════════════ S9 · 576.86 · ★ «والحصيلة: حوالي 15 ألف قطعة اختفت» ════════════════════
// a whole museum wall of lit cases; the first pieces lift out leaving glowing gold EMPTY OUTLINES, the camera pulls back
// over hundreds of cases, «15 ألف قطعة» lands, and on «اختفت» every remaining piece vanishes at once.
const COLS = 19, ROWS = 9, CW = 240, CH = 290;
const SHAPES: GhostShape[] = ['tablet', 'vase', 'statue', 'bull', 'jar', 'seal', 'tablet', 'vase'];
const SHAPE_FILL: Partial<Record<GhostShape, string>> = {tablet: '#C98B4E', vase: '#D9A35F', statue: '#A6A4B4', bull: '#B9925E', jar: '#B5653A', seal: '#7FA8C9'};
const ART9: {src: string; ar: number; shape: GhostShape}[] = [
  {src: 'cuneiform-tablet', ar: AR.tablet, shape: 'tablet'},
  {src: 'warka-vase', ar: AR.vase, shape: 'vase'},
  {src: 'winged-bull', ar: AR.bull, shape: 'bull'},
];
const CASES9 = Array.from({length: COLS * ROWS}, (_, i) => {
  const c = i % COLS, r = Math.floor(i / COLS);
  const dc = c - (COLS - 1) / 2, dr = r - (ROWS - 1) / 2;
  const first = Math.abs(dc) <= 2 && Math.abs(dr) <= 1;
  const order = first ? rand(i * 7 + 3) : 0;
  return {
    x: dc * CW, y: dr * CH, first,
    shape: SHAPES[Math.floor(rand(i * 5 + 1) * SHAPES.length)],
    art: first ? ART9[(c + r) % 3] : null,
    emptyAt: first ? T.about - 0.05 + order * 0.85 : T.gone - 0.04 + rand(i * 11) * 0.14,
  };
});
export const S9: React.FC<{t: number}> = ({t}) => {
  const z = t < T.about + 0.1 ? lerp(1.28, 1.3, clamp01((t - T.s9) / 0.9)) : moveTo(t, T.about + 0.1, 1.3, 0.43, 1.75) - 0.012 * Math.max(0, t - T.piece);
  const g = uid('c09wall', 'a');
  const back = outE(t, T.k15 - 0.15, 0.35);
  const flick = t >= T.number && t < T.exact + 0.1 ? 0.45 + 0.55 * Math.abs(Math.sin((t - T.number) * 31)) * (noise1(t * 20, 4) > -0.3 ? 1 : 0.3) : 1;
  const qAt = T.exact - 0.04;
  const qq = t < qAt ? {s: 0, o: 0} : popRef(clamp01((t - qAt) / 0.3));
  const qPulse = 1 + 0.25 * Math.sin(Math.PI * clamp01((t - T.knows) / 0.4));
  cueSfx('popup', 'c09-q', t >= qAt && t < qAt + 0.3, 600, {at: qAt, hit: 0.125});
  const numW = textWidth('15 ألف قطعة', 150);
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#0A0716" />
      <g transform={`translate(960 540) scale(${z})`}>
        <defs>
          <linearGradient id={`${g}-lit`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF0C4" /><stop offset="0.35" stopColor="#C98A42" /><stop offset="1" stopColor="#3A2214" /></linearGradient>
          <linearGradient id={`${g}-wall`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A1230" /><stop offset="1" stopColor="#120C22" /></linearGradient>
        </defs>
        <rect x={-COLS * CW / 2 - 200} y={-ROWS * CH / 2 - 200} width={COLS * CW + 400} height={ROWS * CH + 400} fill={`url(#${g}-wall)`} />
        {CASES9.map((c, i) => <WallCase key={i} t={t} c={c} g={g} />)}
      </g>
      {/* the count, on a dark pool so it reads over the wall */}
      {back > 0 && (
        <g opacity={back}>
          <defs><radialGradient id={`${g}-pool`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#05030F" stopOpacity={0.88} /><stop offset="0.6" stopColor="#05030F" stopOpacity={0.6} /><stop offset="1" stopColor="#05030F" stopOpacity={0} /></radialGradient></defs>
          <ellipse cx={960} cy={500} rx={numW * 0.85} ry={260} fill={`url(#${g}-pool)`} />
        </g>
      )}
      <g opacity={flick}>
        <CountNumber t={t} at={T.k15 - 0.08} value="15 ألف قطعة" x={960} y={500} size={150} tone="gold" dur={T.piece - T.k15 + 0.08} id="c09s9n" />
      </g>
      <Flash t={t} at={T.piece} strength={0.35} />
      <RevealRing t={t} at={T.piece} x={960} y={500} r={420} tail />
      {t >= qAt && (
        <g transform={`translate(${960 - numW / 2 - 110} 500) scale(${qq.s * qPulse})`} opacity={qq.o}>
          <GlowText text="؟" x={0} y={0} size={170} tone="grey" id="c09s9q" />
        </g>
      )}
      <Pill t={t} at={T.exact} text="الرقم بالضبط" x={960} y={680} size={56} kind="grey" id="c09s9x" />
    </g>
  );
};
const WallCase: React.FC<{t: number; c: (typeof CASES9)[number]; g: string}> = ({t, c, g}) => {
  const e = clamp01((t - c.emptyAt) / 0.4);
  const lift = c.first ? moveTo(t, c.emptyAt, 0, -40, 0.4) : -14 * e;
  const lit = 1 - 0.85 * clamp01((t - c.emptyAt - 0.1) / 0.5);
  const path = GHOST_SHAPES[c.shape === 'bull' && !c.art ? 'bull' : (c.art?.shape ?? c.shape)];
  const k = 1.25; // shape box 100 → 125 px
  const glint = c.first ? Math.exp(-Math.max(0, t - c.emptyAt) / 0.35) * (t >= c.emptyAt ? 1 : 0) : 0;
  if (c.first) cueSfx('popdown', `c09-lift-${c.x}-${c.y}`, t >= c.emptyAt && t < c.emptyAt + 0.2, 960 + c.x * 0.5, {at: c.emptyAt, hit: 0.1, gain: 0.45});
  return (
    <g transform={`translate(${c.x} ${c.y})`}>
      {/* plinth */}
      <rect x={-104} y={70} width={208} height={58} fill="#3A2A1E" stroke={OUT} strokeWidth={6} />
      <rect x={-96} y={76} width={192} height={8} fill="#7A5A3A" />
      {/* glass box */}
      <rect x={-96} y={-120} width={192} height={192} fill="#0E0A1E" stroke={OUT} strokeWidth={7} />
      <rect x={-96} y={-120} width={192} height={192} fill={`url(#${g}-lit)`} opacity={0.75 * lit} />
      <rect x={-86} y={-112} width={172} height={10} rx={5} fill="#FFF6D8" opacity={0.85 * lit} />
      {/* the gold outline left behind */}
      {e > 0 && (
        <g transform={`translate(0 -18) scale(${k})`} opacity={e}>
          <path d={path} fill={GOLD} fillOpacity={0.12} stroke={GOLD} strokeWidth={20 / k} opacity={0.42} strokeLinejoin="round" />
          <path d={path} fill="none" stroke="#FFE08A" strokeWidth={8 / k} strokeDasharray={`${14 / k} ${9 / k}`} strokeLinejoin="round" strokeLinecap="round" />
        </g>
      )}
      {/* the piece (until it lifts out) */}
      {e < 1 && (
        <g transform={`translate(0 ${lift})`} opacity={1 - e}>
          {c.art ? (
            <image href={staticFile(EL(c.art.src))} x={-130 * c.art.ar / 2} y={-18 - 65} width={130 * c.art.ar} height={130} />
          ) : (
            <g transform={`translate(0 -18) scale(${k})`}>
              <path d={path} fill={SHAPE_FILL[c.shape] ?? '#C98B4E'} stroke={OUT} strokeWidth={6 / k} strokeLinejoin="round" />
              <path d={path} fill="#FFFFFF" opacity={0.14} transform="translate(-5 -5) scale(0.78)" />
            </g>
          )}
        </g>
      )}
      {glint > 0.03 && <Sparkle x={0} y={-70} r={26 * glint} o={glint} color={GOLD} />}
      {/* glass sheen */}
      <path d="M-70 -118 L-30 -118 L-90 30 L-94 -40 Z" fill="#FFFFFF" opacity={0.08} />
    </g>
  );
};

// ═════════════════════════════════════ S10 · 582.48 · «بعدها بدأت عملية استرجاع ضخمة، وقطع رجعت من دول كثيرة» ═══
const MAP10: [[number, number], [number, number]] = [[-95, 14], [60, 62]];
const ORIGINS: [number, number][] = [[-74, 40.7], [-0.1, 51.5], [6.1, 46.2], [12.5, 41.9], [2.35, 48.85], [35.9, 31.95]];
const ICONS10: GhostShape[] = ['tablet', 'vase', 'statue', 'jar', 'seal', 'tablet'];
export const S10: React.FC<{t: number}> = ({t}) => {
  const proj = nightProj(MAP10, 1920, 1080);
  const [bx, by] = proj(BAGHDAD[0], BAGHDAD[1]);
  const z = moveTo(t, T.s10, 1, 1.06, 4.3);
  const lines = ORIGINS.map(([a, b]) => {
    const [x0, y0] = proj(a, b);
    const hgt = Math.max(80, Math.hypot(bx - x0, by - y0) * 0.28);
    const cx = (x0 + bx) / 2, cy = (y0 + by) / 2 - hgt;
    return Array.from({length: 25}, (_, k) => {
      const u = k / 24;
      return [(1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * cx + u * u * bx, (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * cy + u * u * by] as [number, number];
    });
  });
  const ringU = ((t - T.s10) % 1.4) / 1.4;
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#07051A" />
      <g transform={`translate(${bx} ${by}) scale(${z}) translate(${-bx} ${-by})`}>
        <NightMap t={t} region={MAP10} id="c09s10map" mode="neon" neon="#3B82F6" min={4}
          areas={[{countries: ALL_COUNTRIES, fill: '#120E36'}, {countries: ['iraq'], fill: '#2A2050', outline: GOLD}]} />
        <NeonLines t={t} at={T.back - 0.25} lines={lines} color="#2BD17E" dur={0.9} id="c09s10l" />
        {ORIGINS.map(([a, b], i) => {
          const [x0, y0] = proj(a, b);
          const o = outE(t, T.back - 0.35 + i * 0.03, 0.2);
          return o > 0 ? <circle key={i} cx={x0} cy={y0} r={10} fill="#2BD17E" stroke={OUT} strokeWidth={4} opacity={o} /> : null;
        })}
        {/* Baghdad pin */}
        <Glow x={bx} y={by} rx={90} color={GOLD} o={0.7} id="c09s10g" />
        <circle cx={bx} cy={by} r={30 + 50 * ringU} fill="none" stroke={GOLD} strokeWidth={4} opacity={0.8 * (1 - ringU)} />
        <circle cx={bx} cy={by} r={16} fill="#FFE08A" stroke={OUT} strokeWidth={5} />
      </g>
      <NPill text="بغداد" x={bx} y={by - 70} size={50} kind="white" id="c09s10b" p={pp(t, T.s10 + 0.25)} />
      {/* the gold outlines of what was taken refill GREEN as pieces come home */}
      <g transform={`translate(${bx - 720} ${by + 180})`}>
        {ICONS10.map((sh, i) => {
          const fillAt = T.back + 0.55 + i * 0.12;
          const f = outE(t, fillAt, 0.3);
          const q = t >= fillAt ? popRef(clamp01((t - fillAt) / 0.3)).s : 1;
          const path = GHOST_SHAPES[sh];
          return (
            <g key={i} transform={`translate(${i * 135} 0) scale(${1.15 * q})`}>
              <path d={path} fill={GOLD} fillOpacity={0.08} stroke={GOLD} strokeWidth={12} opacity={0.3} strokeLinejoin="round" />
              <path d={path} fill="none" stroke="#FFE08A" strokeWidth={4} strokeDasharray="12 8" strokeLinejoin="round" />
              {f > 0 && <path d={path} fill="#2BD17E" fillOpacity={0.75 * f} stroke="#2BD17E" strokeWidth={6} opacity={f} strokeLinejoin="round" />}
            </g>
          );
        })}
      </g>
      <Pill t={t} at={T.huge - 0.05} out={T.many - 0.22} text="عملية استرجاع ضخمة" x={820} y={170} size={64} kind="green" id="c09s10h" />
      <Pill t={t} at={T.many} text="من دول كثيرة" x={820} y={170} size={64} kind="white" id="c09s10m" />
    </g>
  );
};

// ═════════════════════════════════════ S11 · 586.82 · «بس الأرقام تختلف كثير حسب المصدر، وآلاف القطع للحين مفقودة» ═
export const S11: React.FC<{t: number}> = ({t}) => {
  const stampX = 960 + 900 * 0.2, stampY = 540 - 620 * 0.2;
  return (
    <g>
      <Rays t={t} id="c09s11r" tone="dark" n={20} spin={2} />
      <Bokeh t={t} n={18} color="#FFC46A" seed={9} />
      <g transform={punchT(t, T.missing + 0.26, stampX, stampY, 0.25, 0.2)}>
        <CaseFile t={t} at={T.s11 + 0.05} x={960} y={560} id="c09file" place="المتحف العراقي" year="2003"
          art={{src: EL('cuneiform-tablet'), ar: AR.tablet}}
          meter={{
            stolen: {label: '15 ألف قطعة', at: T.s11 + 0.25},
            back: {label: '؟', frac: 0.45, at: T.s11 + 0.45, kind: 'grey'},
            jitter: {at: T.differ - 0.5, dur: 1.9},
            gone: {label: 'آلاف القطع', at: T.thous, tone: 'red', mark: ''},
          }}
          stamp={{text: 'للحين مفقودة', tone: 'red', at: T.missing}}
          fly={{at: T.missing + 0.24, x: -260, y: -260, s: 0.25, dur: 0.55}} />
      </g>
      <Pill t={t} at={T.source} out={T.missing - 0.2} text="حسب المصدر" x={960} y={110} size={52} kind="grey" id="c09s11s" />
    </g>
  );
};
