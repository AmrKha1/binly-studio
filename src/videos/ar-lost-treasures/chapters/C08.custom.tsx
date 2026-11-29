// Custom shots for C08 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C08 · 513.76–585.26 · «كنز قدامنا» — the San José: sunk 1708, found 2015, 20 billion… and four claimants chained to it.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, lerp, noise1, popRef, pressIn, rand} from '../../../kit/anim';
import {GlowText, NightSky, NPill, PillKind, RevealRing, Sparkle, WordPop, YearBadge, textWidth} from '../../../kit/night';
import {Bokeh, Bubble, CountNumber, Flash, HeroObject, Mark, Rays} from '../../../kit/night-fx';
import {Flag, PaperMap, StoryPerson} from '../../../kit/night-worlds';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {Spotlight} from '../../../kit/night-story';
import {NightMap, nightProj} from '../../../kit/night-maps';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import type {BBox} from '../../../kit/geo';
import {LostTag, SearchBeam, castBob} from '../shared';
import {OUT, keyAt, popAt} from '../shared/util';

const T = {
  open: 513.76,     // «سنة»
  y1708: 514.21,    // «1708»
  coast: 515.99,    // «سواحل»
  colombia: 516.56, // «كولومبيا»
  ship: 517.08,     // «سفينة»
  spanish: 517.68,  // «إسبانية»
  sanjose: 518.58,  // «سان هوزي»
  fleet: 519.55,    // «أسطول»
  treasure: 520.1,  // «الكنوز»
  s3: 520.54,       // «محمّلة»
  gold: 521.34,     // «ذهب»
  silver: 521.88,   // «وفضة»
  emerald: 522.42,  // «وزمرد»
  america: 523.44,  // «أمريكا الجنوبية»
  going: 524.42,    // «ورايح»
  king: 525.26,     // «لملك»
  spain: 525.6,     // «إسبانيا»
  s4: 526.18,       // «أسطول إنجليزي»
  english: 526.41,  // «أسطول»
  intercept: 527.12, // «يعترضها»
  battle: 527.7,    // «معركة»
  middle: 528.65,   // «نصها»
  sinks: 529.48,    // «تغرق»
  n600: 531.04,     // «600 شخص»
  survived: 531.88, // «نجا»
  few: 532.98,      // «قليل»
  s5: 533.68,       // «ثلاث قرون»
  centuries: 534.04, // «قرون»
  everyone: 534.66, // «والكل يدور»
  y2015: 536.27,    // «2015»
  colAnn: 536.84,   // «كولومبيا تعلن»
  found: 538.64,    // «لقيناها»
  s6: 539.48,       // «على عمق»
  m600: 540.9,      // «600 متر»
  well: 541.78,     // «طيب»
  what: 542.36,     // «وش فيها؟»
  whatIn: 542.66,   // «فيها»
  papers: 543.18,   // «أوراق»
  case_: 543.94,    // «القضايا»
  s7: 545.2,        // «116»
  chests: 546.52,   // «صندوق زمرد»
  m30: 546.96,      // «و30 مليون»
  coin: 548.5,      // «عملة ذهب»
  s9: 553.6,        // «وفي نوفمبر»
  nov: 553.87,      // «نوفمبر»
  y2025: 554.42,    // «2025»
  colShow: 554.88,  // «كولومبيا تعرض»
  show: 556.3,      // «تعرض»
  c1: 556.66, c2: 556.95, c3: 557.18, // «أول عملات ذهب»
  fromIt: 558.0,    // «طلعت منها»
  s10: 558.68,      // «وهنا تتوقع»
  done: 559.72,     // «خلاص»
  lift: 560.36,     // «يطلعونها»
  share: 561.18,    // «ويتقاسمونها»
  no: 562.0,        // «لا»
  s11: 562.28,      // «كولومبيا تقول»
  colGrab: 563.3,   // «هذا»
  heritage: 563.71, // «تراث»
  noSell: 565.12,   // «ينباع»
  s12: 565.48,      // «إسبانيا»
  spGrab: 566.58,   // «السفينة»
  mine: 567.32,     // «سفينتي»
  s13: 567.84,      // «شركة أمريكية»
  usGrab: 569.32,   // «أنا»
  before: 569.69,   // «لقيتها قبلكم»
  demand: 570.66,   // «وتطالب»
  ten: 571.23,      // «بعشرة مليار»
  s14: 572.24,      // «وأحفاد»
  natives: 573.38,  // «الأصليين»
  africans: 574.16, // «والأفارقة»
  dGrab: 575.32,    // «هالذهب»
  ancestors: 576.1, // «أجدادنا»
  mines: 577.6,     // «المناجم»
  s15: 578.14,      // «يعني»
  b20: 578.72,      // «20 مليار»
  weFound: 579.62,  // «لقيناها»
  where: 581.32,    // «وينها»
  exact: 581.7,     // «بالضبط»
  lock: 582.22,     // «ومحد»
  touch: 583.14,    // «يلمسها»
  lost: 583.62,     // «ضايعة»
  front: 584.62,    // «قدامنا»
  out: 585.0,
  end: 585.26,
};

const SLUG = 'ar-lost-treasures';
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const BG = (n: string) => `${SLUG}/bg/${n}.jpg`;
const AR = {galleon: 1.136, emerald: 0.946, doubloon: 0.952, rov: 1.342, padlock: 0.979, papers: 1.162, chest: 0.944, bars: 1.445};
const GOLD = '#FCC018', RED = '#E23A4E', CYAN = '#57D9FA', GREEN = '#2BD17E';
const COL = ['#FCD116', '#FCD116', '#003893', '#CE1126']; // Colombia: yellow (double) · blue · red
const ESP = ['#C60B1E', '#FFC400', '#FFC400', '#C60B1E']; // Spain: red · yellow (double) · red (no crest)

/** a cut-out art image centred at (x, y), h tall */
const Art: React.FC<{src: string; x: number; y: number; h: number; ar: number; o?: number; filter?: string; flip?: boolean; rot?: number}> = ({src, x, y, h, ar, o = 1, filter, flip, rot = 0}) => {
  const w = h * ar;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -1 : 1} 1)`} opacity={o}>
      <foreignObject x={-w / 2} y={-h / 2} width={w} height={h}>
        <Img src={staticFile(src)} style={{width: w, height: h, filter}} />
      </foreignObject>
    </g>
  );
};
/** NPill that pops at `at` and shrinks away at `out` */
const Pill: React.FC<{t: number; text: string; x: number; y: number; size?: number; kind?: PillKind; id: string; at: number; out?: number}> = ({t, text, x, y, size = 52, kind = 'white', id, at, out}) => {
  const o = out === undefined ? 1 : 1 - ease.in(clamp01((t - out) / 0.2));
  if (o <= 0.01) return null;
  const hw = (textWidth(text, size) + size * 1.4) / 2;
  x = Math.max(60 + hw, Math.min(1860 - hw, x));
  return (
    <g transform={`translate(${x} ${y}) scale(${o}) translate(${-x} ${-y})`} opacity={o}>
      <NPill text={text} x={x} y={y} size={size} kind={kind} id={id} p={(t - at) / 0.3} />
    </g>
  );
};
const zoomT = (cx: number, cy: number, z: number) => `translate(${cx} ${cy}) scale(${z}) translate(${-cx} ${-cy})`;
/** camera: world point (x, y) at the frame centre, zoom z */
const camStr = (c: {x: number; y: number; z: number}) => `translate(960 540) scale(${c.z}) translate(${-c.x} ${-c.y})`;

/** a small Spanish pennant / any striped streamer flying from (x, y) (its mast top), waving to the left */
const Pennant: React.FC<{t: number; x: number; y: number; colors: string[]; w?: number; h?: number; p?: number; dir?: number}> = ({t, x, y, colors, w = 130, h = 64, p = 1, dir = -1}) => {
  if (p <= 0) return null;
  const L = w * ease.out(clamp01(p));
  const n = colors.length;
  const pt = (u: number, v: number) => {
    const wav = Math.sin(t * 6 - u * 5) * 7 * u;
    return [x + dir * L * u, y + v * h * (1 - 0.45 * u) + wav] as const;
  };
  const band = (i: number) => {
    const v0 = i / n, v1 = (i + 1) / n;
    const top = Array.from({length: 9}, (_, k) => pt(k / 8, v0));
    const bot = Array.from({length: 9}, (_, k) => pt((8 - k) / 8, v1));
    return 'M' + [...top, ...bot].map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' L') + ' Z';
  };
  const outline = 'M' + [...Array.from({length: 9}, (_, k) => pt(k / 8, 0)), ...Array.from({length: 9}, (_, k) => pt((8 - k) / 8, 1))].map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' L') + ' Z';
  return (
    <g>
      <line x1={x} y1={y - 16} x2={x} y2={y + h + 30} stroke={OUT} strokeWidth={8} strokeLinecap="round" />
      <line x1={x} y1={y - 16} x2={x} y2={y + h + 30} stroke="#C9A36A" strokeWidth={4} strokeLinecap="round" />
      {colors.map((c, i) => <path key={i} d={band(i)} fill={c} />)}
      <path d={outline} fill="none" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
};
/** the galleon art with a pennant on its main mast (mast top at 0.38 w, 0.04 h of the art, bow → right) */
const Ship: React.FC<{t: number; x: number; y: number; h: number; flip?: boolean; filter?: string; o?: number; rot?: number; pennant?: string[]; penP?: number}> = ({t, x, y, h, flip, filter, o = 1, rot = 0, pennant, penP = 1}) => {
  const w = h * AR.galleon;
  const mx = (flip ? -1 : 1) * (-w / 2 + 0.385 * w), my = -h / 2 + 0.02 * h;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}>
      <Art src={EL('spanish-galleon')} x={0} y={0} h={h} ar={AR.galleon} flip={flip} filter={filter} />
      {pennant && <Pennant t={t} x={mx} y={my - h * 0.16} colors={pennant} w={h * 0.27} h={h * 0.13} p={penP} dir={flip ? 1 : -1} />}
    </g>
  );
};

// ── S1 · 513.76 · «سنة 1708، قبال سواحل كولومبيا» ─────────────────────────────────────────────────────────────────────
const R1: BBox = [[-88, 1], [-62, 19]];
const CARIB = ['Colombia', 'Panama', 'Venezuela', 'Costa Rica', 'Nicaragua', 'Honduras', 'Ecuador', 'Peru', 'Brazil', 'El Salvador', 'Guatemala',
  'Jamaica', 'Haiti', 'Dominican Rep.', 'Cuba', 'Trinidad and Tobago', 'Guyana', 'Puerto Rico'];
export const S1: React.FC<{t: number}> = ({t}) => {
  const P = nightProj(R1, 1920, 1080, 0, 0);
  const cart = P(-75.5, 10.4), pin = P(-76.3, 10.9), colC = P(-73.6, 7.2);
  const z = moveTo(t, T.coast - 0.1, 1, 1.25, 1.1);
  const S = (q: number[]) => [(q[0] - cart[0]) * z + cart[0], (q[1] - cart[1]) * z + cart[1]];
  const pq = popAt(t, T.colombia + 0.05);
  const pulse = (t * 1.1) % 1;
  const sp = S(pin), sc = S(colC);
  cueSfx('pop', 'c08s1-pin', t >= T.colombia + 0.05 && t < T.colombia + 0.35, sp[0], {at: T.colombia + 0.05, hit: 0.125});
  return (
    <g>
      <PaperMap t={t} id="c08s1p" />
      <g transform={zoomT(cart[0], cart[1], z)}>
        <NightMap t={t} id="c08s1m" region={R1} areas={[
          {countries: CARIB, fill: '#EFE4CC'},
          {countries: ['Colombia'], fill: GOLD, at: T.colombia, spread: [-74, 4.5], dur: 0.8, outline: '#FFF1B0'},
        ]} />
      </g>
      {pq.o > 0 && (
        <g transform={`translate(${sp[0]} ${sp[1]})`} opacity={pq.o}>
          <circle r={30 + 70 * pulse} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.8 * (1 - pulse)} />
          <g transform={`scale(${pq.s})`}>
            <circle r={42} fill="#FFFFFF" opacity={0.3} />
            <circle r={24} fill="#FFFFFF" stroke={OUT} strokeWidth={8} />
            <circle r={9} fill={RED} />
          </g>
        </g>
      )}
      <Pill t={t} text="كولومبيا" x={sc[0]} y={sc[1]} size={60} kind="white" id="c08s1c" at={T.colombia + 0.1} />
      <YearBadge t={t} at={T.y1708 - 0.2} year={1708} x={1620} y={210} label="سنة" id="c08s1y" size={120} />
    </g>
  );
};

// ── S2 · 517.08 · «سفينة إسبانية اسمها سان هوزي رأس أسطول الكنوز» ──────────────────────────────────────────────────────
const Sea: React.FC<{t: number; y: number; tone?: string; glint?: string; id: string}> = ({t, y, tone = '#1B1446', glint = '#FF9A4A', id}) => (
  <g>
    <defs>
      <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={tone} />
        <stop offset="1" stopColor="#07041A" />
      </linearGradient>
    </defs>
    <rect x={-200} y={y} width={2320} height={1300 - y} fill={`url(#${id}-g)`} />
    {Array.from({length: 9}, (_, i) => {
      const yy = y + 18 + i * i * 6 + i * 22;
      const ph = t * (0.6 + i * 0.05) + i * 1.7;
      const d = Array.from({length: 25}, (_, k) => {
        const xx = -100 + k * 90;
        return `${k ? 'L' : 'M'}${xx} ${(yy + Math.sin(ph + k * 0.9) * (3 + i * 0.8)).toFixed(1)}`;
      }).join(' ');
      return <path key={i} d={d} fill="none" stroke={i < 3 ? glint : '#4A3C8A'} strokeWidth={2 + i * 0.5} opacity={i < 3 ? 0.45 : 0.35} />;
    })}
  </g>
);
export const S2: React.FC<{t: number}> = ({t}) => {
  const rock = Math.sin(t * 1.3) * 1.6;
  const heave = Math.sin(t * 1.1) * 6;
  const fleet: {x: number; y: number; h: number; from: number}[] = [
    {x: 560, y: 520, h: 190, from: -260}, {x: 1360, y: 520, h: 190, from: 2180},
    {x: 300, y: 470, h: 150, from: -300}, {x: 1620, y: 470, h: 150, from: 2240},
  ];
  fleet.forEach((f, i) => cueSfx('swish', `c08s2-fl${i}`, t >= T.fleet + i * 0.08 && t < T.fleet + i * 0.08 + 0.3, f.x, {at: T.fleet + i * 0.08, hit: 0.3, gain: 0.6}));
  return (
    <g>
      <NightSky t={t} id="c08s2sky" />
      <Rays t={t} id="c08s2r" tone="orange" y={430} />
      <Sea t={t} y={700} id="c08s2sea" />
      {fleet.map((f, i) => {
        const at = T.fleet + i * 0.08;
        if (t < at) return null;
        const [fx] = move(t, at, [f.from, 0], [f.x, 0], 0.8, ease.out);
        return <Ship key={i} t={t} x={fx} y={f.y + Math.sin(t * 1.2 + i) * 4} h={f.h} flip={false} filter="brightness(0.42) saturate(0.7)" pennant={ESP} />;
      })}
      <RevealRing t={t} at={T.ship + 0.05} x={960} y={520} r={330} />
      <g transform={`translate(0 ${heave}) rotate(${rock} 960 760)`}>
        <HeroObject t={t} at={T.ship} src={EL('spanish-galleon')} ar={AR.galleon} x={960} y={520} h={480} glow="#FFC928" enter="rise" float={false} id="c08s2g" />
        {t >= T.ship + 0.3 && (
          <Pennant t={t} x={960 - 272 + 0.385 * 545} y={290} colors={ESP} w={150} h={70} p={(t - T.spanish) / 0.45} />
        )}
      </g>
      {/* the sea in front of the hull */}
      <g opacity={0.92}>
        {[0, 1].map((i) => {
          const yy = 768 + i * 26;
          const d = Array.from({length: 13}, (_, k) => `${k ? 'L' : 'M'}${600 + k * 60} ${(yy + Math.sin(t * 1.6 + k * 1.1 + i) * 6).toFixed(1)}`).join(' ');
          return <path key={i} d={d} fill="none" stroke={i ? '#2A2160' : '#FFB26B'} strokeWidth={i ? 18 : 6} strokeLinecap="round" opacity={i ? 0.9 : 0.6} />;
        })}
      </g>
      {void cueSfx('swish', 'c08s2-pen', t >= T.spanish && t < T.spanish + 0.3, 900, {at: T.spanish, hit: 0.2, gain: 0.5})}
      <Pill t={t} text="سان خوسيه" x={960} y={215} size={60} kind="gold" id="c08s2n" at={T.sanjose - 0.05} />
      <Pill t={t} text="رأس أسطول الكنوز" x={960} y={890} size={54} kind="white" id="c08s2f" at={T.treasure - 0.05} />
    </g>
  );
};

// ── S3 · 520.54 · «محمّلة ذهب وفضة وزمرد… من أمريكا الجنوبية، ورايح لملك إسبانيا» ──────────────────────────────────────
const R3: BBox = [[-90, -25], [0, 48]];
const SAM = ['Colombia', 'Venezuela', 'Ecuador', 'Peru', 'Brazil', 'Bolivia', 'Chile', 'Argentina', 'Paraguay', 'Uruguay', 'Guyana', 'Suriname'];
const AMER = [...SAM, 'Panama', 'Costa Rica', 'Nicaragua', 'Honduras', 'El Salvador', 'Guatemala', 'Belize', 'Mexico', 'Cuba', 'Jamaica', 'Haiti',
  'Dominican Rep.', 'Puerto Rico', 'Bahamas', 'United States of America', 'Trinidad and Tobago'];
const EUAF = ['Spain', 'Portugal', 'France', 'Morocco', 'Algeria', 'W. Sahara', 'Mauritania', 'Senegal', 'Mali', 'United Kingdom', 'Ireland', 'Italy',
  'Switzerland', 'Belgium', 'Germany', 'Gambia', 'Guinea-Bissau', 'Guinea', 'Sierra Leone', 'Liberia', "Côte d'Ivoire", 'Burkina Faso', 'Ghana', 'Niger', 'Tunisia', 'Libya'];
/** silver bar (code, hero finish light) */
const SilverBar: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-56 18 L-38 -18 H38 L56 18 Z" fill="#C9D2E2" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-38 -18 H38 L30 -2 H-30 Z" fill="#F2F6FF" />
    <path d="M-56 18 L-38 -18 L-30 -2 L-46 18 Z" fill="#8E9AB4" />
  </g>
);
/** green emerald gem (code) */
const Emerald: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <circle r={46} fill={GREEN} opacity={0.25} />
    <path d="M-30 -34 H30 L42 -10 V12 L24 36 H-24 L-42 12 V-10 Z" fill="#1FA85E" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-18 -22 H18 L26 -6 V8 L14 24 H-14 L-26 8 V-6 Z" fill="#3FE08A" />
    <path d="M-14 -18 H6 L-8 4 Z" fill="#C8FFE0" opacity={0.85} />
  </g>
);
/** small gold crown (code, ≈ 120 px wide at s 1) */
const Crown: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={0} rx={90} ry={70} fill={GOLD} opacity={0.22} />
    <path d="M-60 34 L-66 -30 L-32 0 L0 -44 L32 0 L66 -30 L60 34 Z" fill="#F7C531" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-62} y={28} width={124} height={22} rx={6} fill="#E0A410" stroke={OUT} strokeWidth={7} />
    {[-66, 0, 66].map((cx, i) => <circle key={i} cx={cx} cy={i === 1 ? -48 : -34} r={9} fill="#FFF4C8" stroke={OUT} strokeWidth={4} />)}
    <circle cx={0} cy={10} r={9} fill="#C8283A" stroke={OUT} strokeWidth={4} />
  </g>
);
export const S3: React.FC<{t: number}> = ({t}) => {
  const P = nightProj(R3, 1920, 1080, 0, 110);
  const cart = P(-75.5, 10.4), src = P(-62, -8), esp = P(-4, 40);
  // the route: an arc from Cartagena toward Spain that stops two-thirds of the way
  const ctrl = [(cart[0] + esp[0]) / 2 - 80, (cart[1] + esp[1]) / 2 - 170];
  const at = (u: number) => [
    (1 - u) * (1 - u) * cart[0] + 2 * (1 - u) * u * ctrl[0] + u * u * esp[0],
    (1 - u) * (1 - u) * cart[1] + 2 * (1 - u) * u * ctrl[1] + u * u * esp[1],
  ];
  const UMAX = 0.64;
  const rp = moveTo(t, T.going, 0, UMAX, 1.0);
  const head = at(rp);
  const cargo = [
    {at: T.gold, el: <Art src={EL('gold-bars')} x={0} y={0} h={70} ar={AR.bars} />, text: 'ذهب', kind: 'gold' as PillKind},
    {at: T.silver, el: <SilverBar s={0.95} />, text: 'فضة', kind: 'white' as PillKind},
    {at: T.emerald, el: <Emerald s={0.95} />, text: 'زمرد', kind: 'green' as PillKind},
  ];
  cargo.forEach((c, i) => cueSfx(i === 2 ? 'sparkle' : 'coins', `c08s3-cg${i}`, t >= c.at && t < c.at + 0.3, cart[0], {at: c.at, hit: 0.05, gain: 0.7}));
  const cq = popAt(t, T.king - 0.05);
  const dots = [] as React.ReactNode[];
  for (let u = 0.04; u <= rp; u += 0.025) {
    const q = at(u);
    const fade = rp >= UMAX - 0.001 ? 1 - clamp01((u - (UMAX - 0.16)) / 0.16) * 0.9 : 1;
    dots.push(<circle key={u.toFixed(3)} cx={q[0]} cy={q[1]} r={9} fill={GOLD} stroke={OUT} strokeWidth={4} opacity={fade} />);
  }
  const shipP = t >= T.going ? head : cart;
  cueSfx('swish', 'c08s3-route', t >= T.going && t < T.going + 0.3, cart[0], {at: T.going, hit: 0.5, gain: 0.6});
  return (
    <g>
      <PaperMap t={t} id="c08s3p" />
      <NightMap t={t} id="c08s3m" region={R3} y={110} areas={[
        {countries: [...AMER, ...EUAF], fill: '#EFE4CC'},
        {countries: SAM, fill: '#5CC98A', at: T.america - 0.05, spread: [-60, -10], dur: 0.8, outline: '#C9FFE0'},
        {countries: ['Spain'], fill: GOLD, at: T.king, spread: [-4, 40], dur: 0.5, outline: '#FFF1B0'},
      ]} />
      {dots}
      {/* cargo flying from the continent into the ship */}
      {cargo.map((c, i) => {
        const e = t - (c.at - 0.5);
        if (e < 0 || e > 0.62) return null;
        const u = ease.inOut(clamp01(e / 0.5));
        const x = lerp(src[0], cart[0], u), y = lerp(src[1], cart[1], u) - Math.sin(Math.PI * u) * 180;
        return <g key={i} transform={`translate(${x} ${y}) scale(${1.2 - 0.4 * u})`} opacity={1 - clamp01((e - 0.5) / 0.12)}>{c.el}</g>;
      })}
      {/* the galleon icon (sails along the route, never arrives) */}
      <g transform={`translate(${shipP[0]} ${shipP[1] - 36})`}>
        <ellipse cx={0} cy={36} rx={60} ry={12} fill="#000" opacity={0.25} />
        <Art src={EL('spanish-galleon')} x={0} y={0} h={110} ar={AR.galleon} />
      </g>
      {/* the cargo pills stacked beside Cartagena */}
      {cargo.map((c, i) => {
        const x = cart[0] - 230, y = cart[1] - 170 + i * 96;
        const q = popAt(t, c.at);
        return (
          <g key={'p' + i}>
            {q.o > 0 && <g transform={`translate(${x - 150} ${y}) scale(${q.s * 0.7})`} opacity={q.o}>{c.el}</g>}
            <Pill t={t} text={c.text} x={x} y={y} size={56} kind={c.kind} id={`c08s3c${i}`} at={c.at} />
          </g>
        );
      })}
      <Pill t={t} text="أمريكا الجنوبية" x={P(-57, -4)[0]} y={P(-57, -4)[1]} size={56} kind="white" id="c08s3a" at={T.america} />
      {cq.o > 0 && <g transform={`translate(${esp[0]} ${esp[1] - 70}) scale(${cq.s})`} opacity={cq.o}><Crown s={1} /></g>}
      <Pill t={t} text="ملك إسبانيا" x={esp[0] - 40} y={esp[1] + 70} size={54} kind="white" id="c08s3k" at={T.spain} />
    </g>
  );
};

// ── S4 · 526.18 · «أسطول إنجليزي يعترضها. معركة. وفي نصها السفينة تغرق… 600 شخص… نجا منهم عدد قليل بس» ──────────────
const SURV = [37, 88, 141, 203, 266, 318, 377, 431, 489, 552, 590];
export const S4: React.FC<{t: number}> = ({t}) => {
  const z = lerp(1.0, 1.08, ease.inOut(clamp01((t - T.s4) / 5)));
  // the San José (bow → left) sails in from the right; hit; sinks
  const [jx, jy0] = move(t, T.s4 - 0.3, [1560, 640], [1250, 640], 1.3, ease.out);
  const sinkU = clamp01((t - T.sinks) / 1.6);
  const sinkK = ease.inOut(sinkU);
  const jy = jy0 + 360 * sinkK + Math.sin(t * 1.3) * 4;
  const jr = -18 * ease.inOut(clamp01((t - T.sinks) / 1.0)) + Math.sin(t * 1.1) * 1.2;
  // the English warships glide in from the left, then cut across
  const e1 = move(t, T.english - 0.1, [-300, 650], [500, 650], 1.0, ease.out);
  const e1b = t >= T.intercept ? move(t, T.intercept, [500, 650], [820, 640], 1.1) : e1;
  const e2 = move(t, T.english + 0.05, [-300, 720], [300, 720], 1.0, ease.out);
  const e2b = t >= T.intercept ? move(t, T.intercept + 0.1, [300, 720], [560, 712], 1.1) : e2;
  const dark = 0.94 * ease.inOut(clamp01((t - T.n600) / 0.6));
  const hit = t - T.middle;
  // cannon flashes along both lines
  const guns = [
    {x: 640, y: 690, at: T.battle}, {x: 900, y: 690, at: T.battle + 0.08}, {x: 420, y: 760, at: T.battle + 0.16}, {x: 1180, y: 690, at: T.battle + 0.12},
    {x: 1330, y: 690, at: T.battle + 0.24}, {x: 700, y: 760, at: T.battle + 0.3}, {x: 980, y: 690, at: T.battle + 0.42}, {x: 1260, y: 700, at: T.battle + 0.5},
  ];
  cueSfx('swish', 'c08s4-en', t >= T.english - 0.1 && t < T.english + 0.2, 300, {at: T.english - 0.1, hit: 0.5, gain: 0.6});
  // the 600 dots
  const GX = 960 - 480 + 16, GY = 600 - 300 + 15;
  const dotsOn = t >= T.n600;
  return (
    <g>
      <g transform={zoomT(900, 520, z)}>
        <PlateWorld t={t} src={BG('caribbean-battle-1708')} id="c08s4pl" look="natural" from={{x: 0.5, y: 0.5, s: 1}} to={{x: 0.5, y: 0.5, s: 1}} />
        <PlateFx t={t} kind="smoke" density={1} seed={8} />
        {/* the San José, clipped at the waterline while it sinks */}
        <defs>
          <clipPath id="c08s4clip"><rect x={-200} y={-200} width={2400} height={1000} /></clipPath>
        </defs>
        <g clipPath="url(#c08s4clip)">
          <Ship t={t} x={jx} y={jy} h={330} flip rot={jr} pennant={ESP} />
          {hit >= 0 && t < T.n600 && (
            <g opacity={1 - sinkU}>
              {[0, 1, 2].map((i) => {
                const fl = 30 + 18 * Math.sin(t * 13 + i * 2.1);
                return <path key={i} d={`M${jx - 60 + i * 50} ${jy + 30} q 18 ${-fl} 0 ${-fl * 2} q -18 ${fl} 0 ${fl * 2} Z`} fill={i === 1 ? '#FFD84A' : '#FF7A2A'} stroke={OUT} strokeWidth={4} />;
              })}
            </g>
          )}
        </g>
        {/* foam + bubbles where she goes down */}
        {sinkU > 0 && sinkU < 1 && t < T.n600 && Array.from({length: 10}, (_, i) => {
          const u = (t * 0.9 + rand(i) ) % 1;
          return <circle key={i} cx={jx - 140 + rand(i * 3) * 280} cy={792 - u * 60} r={6 + rand(i * 7) * 10} fill="none" stroke="#DDEBFF" strokeWidth={4} opacity={(1 - u) * 0.8} />;
        })}
        {sinkU > 0 && t < T.n600 && <ellipse cx={jx} cy={796} rx={190 * (0.6 + 0.4 * sinkU)} ry={22} fill="#E8F2FF" opacity={0.35 * (1 - sinkU)} />}
        {/* the English line */}
        <Ship t={t} x={e2b[0]} y={e2b[1] + Math.sin(t * 1.2) * 4} h={250} filter="brightness(0.55) saturate(0.6)" pennant={['#FFFFFF', '#C8283A', '#FFFFFF']} />
        <Ship t={t} x={e1b[0]} y={e1b[1] + Math.sin(t * 1.3 + 1) * 4} h={290} filter="brightness(0.6) saturate(0.6)" pennant={['#FFFFFF', '#C8283A', '#FFFFFF']} />
        {/* cannon fire */}
        {guns.map((g, i) => {
          const e = t - g.at;
          if (e < 0 || e > 1.6) return null;
          const f = Math.exp(-e / 0.12);
          const puff = ease.out(clamp01(e / 1.2));
          return (
            <g key={i}>
              <circle cx={g.x + 40 * puff} cy={g.y - 20 * puff} r={30 + 70 * puff} fill="#F4E9DA" opacity={0.55 * (1 - clamp01((e - 0.6) / 1))} />
              <circle cx={g.x} cy={g.y} r={26 + 40 * f} fill="#FFE27A" opacity={f} />
              <circle cx={g.x} cy={g.y} r={14 + 20 * f} fill="#FFFFFF" opacity={f} />
            </g>
          );
        })}
        {hit >= 0 && hit < 0.8 && (
          <g>
            <circle cx={jx} cy={jy - 20} r={60 + 220 * ease.out(clamp01(hit / 0.5))} fill="#FF8A2A" opacity={0.7 * (1 - clamp01(hit / 0.6))} />
            <circle cx={jx} cy={jy - 20} r={40 + 80 * ease.out(clamp01(hit / 0.3))} fill="#FFF1B0" opacity={1 - clamp01(hit / 0.35)} />
          </g>
        )}
        <PlateFx t={t} kind="embers" density={t > T.battle ? 1.6 : 0.8} seed={9} />
      </g>
      <Flash t={t} at={T.battle} strength={0.35} color="#FFE6B8" />
      <Flash t={t} at={T.middle} strength={0.3} color="#FFD7A0" />
      {void cueSfx('impact', 'c08s4-hit', t >= T.middle && t < T.middle + 0.3, jx, {at: T.middle, hit: 0.03})}
      <Pill t={t} text="أسطول إنجليزي" x={560} y={330} size={56} kind="white" id="c08s4e" at={T.english} out={T.battle - 0.1} />
      <Pill t={t} text="معركة" x={960} y={170} size={72} kind="red" id="c08s4b" at={T.battle} out={T.n600 - 0.2} />
      {/* the people aboard: a quiet grid of 600 lights */}
      {dark > 0 && <rect x={-20} y={-20} width={1960} height={1120} fill="#04020C" opacity={dark} />}
      {dotsOn && (
        <g>
          {Array.from({length: 600}, (_, i) => {
            const c = i % 30, r = Math.floor(i / 30);
            const ap = clamp01((t - T.n600 - 0.15 - r * 0.025 - c * 0.004) / 0.25);
            if (ap <= 0) return null;
            const surv = SURV.includes(i);
            const fo = surv ? 1 : 1 - clamp01((t - T.survived - (29 - c) * 0.03 - rand(i) * 0.12) / 0.3);
            if (fo <= 0) return null;
            const g = surv ? clamp01((t - T.few) / 0.35) : 0;
            const x = GX + c * 32, y = GY + r * 30;
            return (
              <g key={i} opacity={ap * fo}>
                {g > 0 && <circle cx={x} cy={y} r={20 * g} fill={GOLD} opacity={0.3 * g} />}
                <circle cx={x} cy={y} r={9 + 3 * g} fill={g > 0 ? (g > 0.5 ? '#FFD45A' : '#FFF1C8') : '#E8E6F4'} />
              </g>
            );
          })}
        </g>
      )}
      {void cueSfx('sparkle', 'c08s4-few', t >= T.few && t < T.few + 0.3, 960, {at: T.few, hit: 0.15, gain: 0.6})}
      {dotsOn && (() => {
        const q = popRef(clamp01((t - T.n600) / 0.3));
        return <g transform={`translate(960 175) scale(${q.s})`} opacity={q.o}><GlowText text="تقريبًا 600 شخص" x={0} y={0} size={90} tone="white" id="c08s4t" /></g>;
      })()}
    </g>
  );
};

// ── S5 · 533.68 · «ثلاث قرون والكل يدور عليها، لين 2015، كولومبيا تعلن: لقيناها» ──────────────────────────────────────
const HZ = 250;
/** the year badge, counting forward with the reference's acceleration so it LANDS on `land` (static before `go`) */
const CountBadge: React.FC<{t: number; at: number; go: number; land: number; from: number; to: number; x: number; y: number; size?: number; id: string}> = ({t, at, go, land, from, to, x, y, size = 110, id}) => {
  const p = clamp01((t - at) / 0.25);
  if (p <= 0) return null;
  cueSfx('pop', `c08cb-${id}`, t >= at && t < at + 0.3, x, {at, hit: 0.125});
  cueSfx('tick', `c08cb-${id}-go`, t >= go && t < go + 0.3, x, {at: go, gain: 0.6});
  cueSfx('pop', `c08cb-${id}-land`, t >= land && t < land + 0.3, x, {at: land, hit: 0.05});
  const u = clamp01((t - go) / (land - go));
  const k = (Math.exp(u * 4) - 1) / (Math.exp(4) - 1);
  const shown = t < go ? from : Math.round(from + (to - from) * k);
  const q = popRef(p);
  const bump = t >= land ? 1 + 0.12 * Math.exp(-(t - land) / 0.08) * Math.sin(Math.min(Math.PI, (t - land) * 20)) : 1;
  const w = textWidth(String(to), size) + size * 0.8, h = size * 1.4;
  return (
    <g transform={`translate(${x} ${y}) scale(${q.s * bump})`} opacity={q.o}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={size * 0.22} fill="#120A2A" stroke={GOLD} strokeWidth={size * 0.045} />
      <GlowText text={String(shown)} x={0} y={size * 0.04} size={size} tone="gold" id={id + 'n'} outline={0.5} />
      <NPill text="سنة" x={0} y={-h / 2} size={size * 0.33} kind="gold" id={id + 'l'} />
    </g>
  );
};
const LampShip: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 0 L60 0 L46 22 H-46 Z" fill="#1A1636" stroke="#3A3470" strokeWidth={3} />
    <rect x={-3} y={-70} width={6} height={70} fill="#2A2650" />
    <path d="M3 -64 L40 -20 H3 Z" fill="#2A2650" />
    <circle cx={44} cy={-6} r={9 + Math.sin(t * 6) * 1} fill="#FFF1CF" />
    <circle cx={44} cy={-6} r={22} fill="#FFF1CF" opacity={0.25} />
  </g>
);
export const S5: React.FC<{t: number}> = ({t}) => {
  const FX = 1060, FY = 690;
  const lamps = [{x: 330, y: HZ - 6, s: 0.9, tx: [480, 900, 560], ph: 0}, {x: 1640, y: HZ - 4, s: 0.8, tx: [1450, 1000, 1500], ph: 1.4}];
  const lampOn = clamp01((t - T.everyone) / 0.3);
  cueSfx('ping', 'c08s5-ping', t >= T.everyone && t < T.everyone + 0.3, 960, {at: T.everyone, gain: 0.7});
  const fq = popAt(t, T.colAnn + 0.25);
  return (
    <g>
      <SearchBeam t={t} id="c08s5b" at={T.s5 - 0.1} dark={0.8} src={{x: -160, y: -260}} color="#E8F4FF"
        path={[{at: T.s5, x: 460, y: 720, r: 170}, {at: 534.9, x: 1320, y: 560, r: 170}, {at: 536.0, x: 720, y: 880, r: 160},
          {at: 537.4, x: 1480, y: 820, r: 170}, {at: T.found - 0.05, x: FX, y: FY, r: 175}]}
        find={{at: T.found, x: FX, y: FY, r: 190, color: '#FFFFFF'}}>
        {/* the dark sea from a high angle: sky band, horizon, swell lines */}
        <rect x={-20} y={-20} width={1960} height={HZ + 20} fill="#0B0A26" />
        {Array.from({length: 30}, (_, i) => <circle key={i} cx={rand(i) * 1920} cy={rand(i * 7) * (HZ - 30)} r={1.5 + rand(i * 3) * 2} fill="#FFFFFF" opacity={0.3 + 0.4 * Math.abs(Math.sin(t * 0.8 + i))} />)}
        <Sea t={t} y={HZ} tone="#1D5C96" glint="#BFE2FF" id="c08s5sea" />
        {/* the wreck under the water: a faint outline */}
        <Art src={EL('spanish-galleon')} x={FX} y={FY} h={250} ar={AR.galleon} rot={-12} o={0.55} filter="brightness(0.55) sepia(0.4) hue-rotate(160deg) saturate(1.3)" />
      </SearchBeam>
      {/* everyone searching: ship lamps on the horizon + thin beams on the water */}
      {lampOn > 0 && lamps.map((l, i) => {
        const k = (Math.sin(t * 0.55 + l.ph) + 1) / 2;
        const tx = lerp(l.tx[0], l.tx[1], ease.inOut(k)), ty = 520 + 120 * Math.sin(t * 0.4 + l.ph);
        const sx = l.x + 44 * l.s, sy = l.y - 6 * l.s;
        return (
          <g key={i} opacity={lampOn}>
            <path d={`M${sx} ${sy - 4} L${tx - 70} ${ty} L${tx + 70} ${ty} L${sx} ${sy + 4} Z`} fill="#E8F4FF" opacity={0.13} />
            <ellipse cx={tx} cy={ty} rx={90} ry={34} fill="#E8F4FF" opacity={0.22} />
          </g>
        );
      })}
      <LampShip x={lamps[0].x} y={lamps[0].y} s={lamps[0].s} t={t} />
      <LampShip x={lamps[1].x} y={lamps[1].y} s={lamps[1].s} t={t} />
      <CountBadge t={t} at={T.s5 - 0.02} go={T.y2015 - 0.85} land={T.y2015} from={1708} to={2015} x={1600} y={190} size={110} id="c08s5y" />
      <Pill t={t} text="ثلاث قرون" x={1600} y={330} size={54} kind="white" id="c08s5q" at={T.centuries} out={T.colAnn - 0.1} />
      <Flag x={1700} y={1000} colors={COL} horizontal size={130} t={t} at={T.colAnn} />
      <Pill t={t} text="كولومبيا" x={1765} y={680} size={54} kind="white" id="c08s5c" at={T.colAnn + 0.15} />
      <Bubble t={t} at={T.found} lines={['لقيناها!']} x={1420} y={460} tx={1690} ty={620} size={70} />
      {fq.o > 0 && null}
    </g>
  );
};

// ── S6 · 539.48 · «على عمق أكثر من 600 متر. طيب، وش فيها؟ أوراق إحدى القضايا…» ────────────────────────────────────────
const HULL = {x: 860, y: 400};
export const S6: React.FC<{t: number}> = ({t}) => {
  const c = keyAt(t, [{at: T.s6 - 0.1, x: 960, y: -260, z: 1}, {at: 541.2, x: 960, y: 540, z: 1}, {at: 545.3, x: 920, y: 520, z: 1.07}], ['x', 'y', 'z']);
  const toS = (x: number, y: number) => [(x - c.x) * c.z + 960, (y - c.y) * c.z + 540];
  // the ROV sinks with the camera, then turns to the hull
  const [rx0, ry0] = move(t, T.s6 - 0.2, [1460, 260], [1460, 420], 1.8);
  const [rx, ry] = t >= T.well ? move(t, T.well, [1460, 420], [1270, 440], 0.7) : [rx0, ry0];
  const rRot = t >= T.well ? moveTo(t, T.well, 0, -10, 0.6) : 4 * Math.sin(t * 1.2);
  const hull = toS(HULL.x, HULL.y);
  const lights = clamp01((t - T.what) / 0.3);
  const mLen = moveTo(t, 539.8, 0, 1, 1.1);
  const [px] = move(t, T.papers, [2200, 0], [1500, 0], 0.6, ease.out);
  const glint = (i: number) => {
    const e = t - T.what - 0.15 - i * 0.18;
    if (e < 0) return null;
    const f = Math.max(0, Math.sin(Math.min(Math.PI, e * 3)));
    const gx = hull[0] - 70 + rand(i * 5) * 160, gy = hull[1] - 30 + rand(i * 9) * 80;
    return <Sparkle key={i} x={gx} y={gy} r={10 + 26 * f} o={0.4 + 0.6 * f} color="#FFF1B0" />;
  };
  cueSfx('sparkle', 'c08s6-gl', t >= T.what + 0.15 && t < T.what + 0.45, hull[0], {at: T.what + 0.15, hit: 0.2, gain: 0.7});
  cueSfx('swish', 'c08s6-pap', t >= T.papers && t < T.papers + 0.3, 1600, {at: T.papers, hit: 0.3});
  cueSfx('tick', 'c08s6-meas', t >= 539.8 && t < 540.1, 220, {at: 539.8, gain: 0.6});
  return (
    <g>
      <g transform={camStr(c)}>
        <defs>
          <linearGradient id="c08s6w" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3C7BB8" />
            <stop offset="0.25" stopColor="#1C3F78" />
            <stop offset="1" stopColor="#24255A" />
          </linearGradient>
          <linearGradient id="c08s6e" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#24255A" stopOpacity="1" />
            <stop offset="1" stopColor="#24255A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect x={-600} y={-1300} width={3120} height={1310} fill="url(#c08s6w)" />
        {/* the surface far above + light shafts */}
        {Array.from({length: 6}, (_, i) => <path key={i} d={`M${100 + i * 330} -1300 L${180 + i * 330} -1300 L${420 + i * 300} -200 L${300 + i * 300} -200 Z`} fill="#BFE3FF" opacity={0.07 + 0.04 * Math.sin(t + i)} />)}
        <PlateWorld t={t} src={BG('deep-sea-wreck')} id="c08s6pl" look="natural" from={{x: 0.5, y: 0.5, s: 1}} to={{x: 0.5, y: 0.5, s: 1}} />
        <rect x={-600} y={0} width={3120} height={220} fill="url(#c08s6e)" />
        {/* floating particles in the deep */}
        {Array.from({length: 40}, (_, i) => {
          const y = ((rand(i * 3) * 2400 - t * (8 + rand(i) * 10)) % 2400 + 2400) % 2400 - 1300;
          return <circle key={i} cx={rand(i * 11) * 1920} cy={y} r={2 + rand(i * 5) * 3} fill="#CFE8FF" opacity={0.35} />;
        })}
      </g>
      {/* the ROV's lights falling into the open hull */}
      {lights > 0 && (
        <g opacity={lights} style={{mixBlendMode: 'screen'}}>
          {[-1, 1].map((k) => (
            <path key={k} d={`M${rx - 70} ${ry - 20 + k * 22} L${hull[0] + 10} ${hull[1] - 110 + k * 70} L${hull[0] - 30} ${hull[1] + 90 + k * 40} Z`} fill="#FFF6D8" opacity={0.16} />
          ))}
          <ellipse cx={hull[0]} cy={hull[1]} rx={150} ry={95} fill="#FFF1C4" opacity={0.18} />
        </g>
      )}
      {[0, 1, 2, 3, 4].map(glint)}
      <g transform={`translate(${rx} ${ry}) rotate(${rRot})`}>
        <Art src={EL('deep-sea-rov')} x={0} y={0} h={230} ar={AR.rov} />
      </g>
      {/* depth measure on the left */}
      {mLen > 0 && (
        <g>
          <path d={`M150 150 q 30 -14 60 0 t 60 0`} fill="none" stroke="#CFE8FF" strokeWidth={6} strokeLinecap="round" />
          <line x1={210} y1={160} x2={210} y2={160 + 740 * mLen} stroke={OUT} strokeWidth={14} strokeLinecap="round" />
          <line x1={210} y1={160} x2={210} y2={160 + 740 * mLen} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" strokeDasharray="22 14" />
          {mLen >= 1 && <line x1={176} y1={900} x2={244} y2={900} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" />}
          <path d={`M196 ${150 + 740 * mLen} l14 22 l14 -22`} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinejoin="round" opacity={mLen < 1 ? 1 : 0} />
        </g>
      )}
      <Pill t={t} text="أكثر من 600 متر" x={210 + 40 + (textWidth('أكثر من 600 متر', 54) + 60) / 2} y={530} size={54} kind="gold" id="c08s6m" at={T.m600 - 0.05} out={T.what - 0.15} />
      <WordPop t={t} id="c08s6w" y={150} size={110} right={1240} words={[{w: 'وش', at: T.what}, {w: 'فيها؟', at: T.whatIn, tone: 'gold'}]} out={T.s7 - 0.2} />
      {t >= T.papers && (
        <g transform={`translate(${px} 780) rotate(${moveTo(t, T.papers, 10, -5, 0.6)})`}>
          <ellipse cx={0} cy={175} rx={230} ry={30} fill="#000" opacity={0.35} />
          <circle r={250} fill="#FFE8B0" opacity={0.12} />
          <Art src={EL('court-papers')} x={0} y={0} h={380} ar={AR.papers} />
        </g>
      )}
      <Pill t={t} text="أوراق إحدى القضايا" x={980} y={860} size={56} kind="white" id="c08s6p" at={T.case_} />
    </g>
  );
};

// ── S7 · 545.20 · «116 صندوق زمرد، و30 مليون عملة ذهب» ──────────────────────────────────────────────────────────────
const PILE = [[-110, 40], [-40, 52], [40, 50], [110, 38], [-75, 0], [0, 6], [75, -2], [-35, -40], [40, -38], [0, -78], [-140, 70], [140, 66], [-5, 80], [90, 84]];
export const S7: React.FC<{t: number}> = ({t}) => {
  const pageX = 480, pageY = 570, pageH = 580;
  const pw = pageH * AR.papers;
  // two lines on the top sheet glow (approx. 0.30–0.70 w, 0.18 / 0.27 h of the art)
  const lines = [{at: T.s7 - 0.1, y: pageY - pageH / 2 + 0.2 * pageH, to: [1170, 330]}, {at: T.m30 - 0.1, y: pageY - pageH / 2 + 0.29 * pageH, to: [1170, 760]}];
  const coinH = 118;
  return (
    <g>
      <defs>
        <radialGradient id="c08s7bg" cx="0.5" cy="0.45" r="0.8">
          <stop offset="0" stopColor="#1B2B5E" />
          <stop offset="1" stopColor="#060A22" />
        </radialGradient>
      </defs>
      <rect x={-20} y={-20} width={1960} height={1120} fill="url(#c08s7bg)" />
      <Bokeh t={t} n={18} color="#57D9FA" seed={8} />
      <g transform={`translate(${pageX} ${pageY}) rotate(-4)`}>
        <ellipse cx={0} cy={pageH / 2 - 20} rx={pw * 0.46} ry={40} fill="#000" opacity={0.4} />
        <circle r={pageH * 0.55} fill="#FFE8B0" opacity={0.08} />
        <Art src={EL('court-papers')} x={0} y={0} h={pageH} ar={AR.papers} />
        {lines.map((l, i) => {
          const g = clamp01((t - l.at) / 0.25);
          if (g <= 0) return null;
          const yy = l.y - pageY;
          return (
            <g key={i} opacity={g * (0.75 + 0.25 * Math.sin(t * 4 + i))}>
              <rect x={-pw * 0.22} y={yy - 16} width={pw * 0.42} height={32} rx={16} fill={i ? GOLD : GREEN} opacity={0.35} />
              <rect x={-pw * 0.2} y={yy - 6} width={pw * 0.38} height={12} rx={6} fill="#FFFFFF" opacity={0.85} />
            </g>
          );
        })}
      </g>
      {/* light streaks from each line to what it lists */}
      {lines.map((l, i) => {
        const e = t - l.at;
        if (e < 0 || e > 0.9) return null;
        const u = ease.out(clamp01(e / 0.4));
        const x0 = pageX + pw * 0.2, y0 = l.y;
        const x1 = lerp(x0, l.to[0] - 140, u), y1 = lerp(y0, l.to[1], u);
        return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={i ? GOLD : GREEN} strokeWidth={10} strokeLinecap="round" opacity={0.8 * (1 - clamp01((e - 0.45) / 0.4))} />;
      })}
      {void cueSfx('swish', 'c08s7-l1', t >= T.s7 - 0.1 && t < T.s7 + 0.2, 900, {at: T.s7 - 0.1, hit: 0.2, gain: 0.6})}
      <HeroObject t={t} at={T.s7 + 0.12} src={EL('emerald-chest')} ar={AR.emerald} x={1170} y={330} h={310} glow={GREEN} enter="pop" id="c08s7ch" sparkles={4} />
      <CountNumber t={t} at={T.s7} value="116" x={1590} y={310} size={150} tone="gold" id="c08s7n1" dur={0.9} />
      <Pill t={t} text="صندوق زمرد" x={1590} y={460} size={56} kind="green" id="c08s7p1" at={T.chests} />
      {/* doubloons rain into a pile */}
      <ellipse cx={1170} cy={870} rx={220} ry={30} fill="#000" opacity={0.35 * clamp01((t - T.m30) / 0.5)} />
      {t >= T.m30 && <circle cx={1170} cy={770} r={250} fill={GOLD} opacity={0.12 * clamp01((t - T.m30 - 0.4) / 0.4)} />}
      {PILE.map((p, i) => {
        const at = T.m30 + i * 0.065;
        if (t < at) return null;
        const d = 0.42;
        const u = clamp01((t - at) / d);
        const y = lerp(-120, 780 + p[1], ease.in(u));
        const bounce = u >= 1 ? -14 * Math.exp(-(t - at - d) / 0.07) * Math.abs(Math.sin((t - at - d) * 22)) : 0;
        const rot = (1 - u) * (rand(i) * 360 - 180) + p[0] * 0.1;
        return <Art key={i} src={EL('gold-doubloon')} x={1170 + p[0] * 1.15 + (1 - u) * (rand(i * 3) - 0.5) * 200} y={y + bounce} h={coinH} ar={AR.doubloon} rot={rot} />;
      })}
      {void cueSfx('coins', 'c08s7-coins', t >= T.m30 + 0.4 && t < T.m30 + 0.7, 1240, {at: T.m30 + 0.4, gain: 0.8})}
      <CountNumber t={t} at={T.m30} value="30 مليون" x={1590} y={740} size={124} tone="gold" id="c08s7n2" dur={1.4} />
      <Pill t={t} text="عملة ذهب" x={1590} y={880} size={56} kind="gold" id="c08s7p2" at={T.coin} />
    </g>
  );
};

// ── S9 · 553.60 · «وفي نوفمبر 2025، كولومبيا تعرض أول عملات ذهب طلعت منها» ──────────────────────────────────────────
export const S9: React.FC<{t: number}> = ({t}) => {
  const caseU = ease.out(clamp01((t - T.show) / 0.5));
  const coins = [T.c1, T.c2, T.c3];
  const sweep = ((t - T.show) * 0.45) % 1;
  const lineU = moveTo(t, T.fromIt, 0, 1, 0.6);
  coins.forEach((c, i) => cueSfx('tick', `c08s9-c${i}`, t >= c && t < c + 0.3, 860 + i * 100, {at: c, hit: 0.08}));
  cueSfx('swish', 'c08s9-case', t >= T.show && t < T.show + 0.3, 960, {at: T.show, hit: 0.3, gain: 0.7});
  return (
    <g>
      <NightSky t={t} id="c08s9sky" />
      <rect x={-20} y={-20} width={1960} height={1120} fill="#061238" opacity={0.45} />
      <Spotlight x={960} y={790} top={-40} w={820} id="c08s9sp" />
      {/* plinth */}
      <path d="M600 790 H1320 L1290 960 H630 Z" fill="#1C1A44" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <rect x={590} y={768} width={740} height={34} rx={10} fill="#4A44A0" stroke={OUT} strokeWidth={8} />
      <ellipse cx={960} cy={790} rx={420} ry={40} fill="#9C94FF" opacity={0.18} />
      <rect x={600} y={770} width={720} height={8} rx={4} fill="#9C94FF" opacity={0.6} />
      {/* the display case rises onto the plinth */}
      {caseU > 0 && (
        <g transform={`translate(0 ${(1 - caseU) * 80})`} opacity={caseU}>
          <path d="M700 768 Q700 700 760 690 H1160 Q1220 700 1220 768 Z" fill="#8A1F3A" stroke={OUT} strokeWidth={7} />
          <path d="M730 740 Q760 708 800 704 H1120 Q1160 708 1190 740" fill="none" stroke="#C24060" strokeWidth={6} opacity={0.7} />
          <rect x={680} y={420} width={560} height={350} rx={14} fill="#BFE6FF" opacity={0.16} />
          <rect x={680} y={420} width={560} height={350} rx={14} fill="none" stroke={OUT} strokeWidth={14} />
          <rect x={680} y={420} width={560} height={350} rx={14} fill="none" stroke="#E6F6FF" strokeWidth={6} />
          <path d="M700 440 L700 750 M1220 440 L1220 750" stroke="#FFFFFF" strokeWidth={4} opacity={0.5} />
                    <path d={`M${700 + sweep * 520} 430 l70 0 l-90 330 l-70 0 Z`} fill="#FFFFFF" opacity={0.2} />
          <rect x={668} y={404} width={584} height={22} rx={8} fill="#2A2660" stroke={OUT} strokeWidth={6} />
        </g>
      )}
      {coins.map((c, i) => {
        const q = popAt(t, c);
        if (q.o <= 0) return null;
        const x = 815 + i * 145, y = 620 + Math.sin(t * 1.4 + i) * 4;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${q.s})`} opacity={q.o}>
            <circle r={95} fill={GOLD} opacity={0.2} />
            <Art src={EL('gold-doubloon')} x={0} y={0} h={160} ar={AR.doubloon} rot={(i - 1) * 8} />
          </g>
        );
      })}
      {coins.map((c, i) => t >= c && <Sparkle key={'s' + i} x={845 + i * 145} y={560} r={18 * Math.max(0, Math.sin(Math.min(Math.PI, (t - c) * 4)))} o={1} color="#FFF4C8" />)}
      <Pill t={t} text="أول عملات ذهب" x={960} y={330} size={60} kind="gold" id="c08s9p" at={T.c3 - 0.05} />
      <YearBadge t={t} at={T.nov} year={2025} from={2015} x={1600} y={200} label="نوفمبر" id="c08s9y" size={110} />
      <Flag x={470} y={960} colors={COL} horizontal size={130} t={t} at={T.colShow} />
      <Pill t={t} text="كولومبيا" x={540} y={640} size={54} kind="white" id="c08s9c" at={T.colShow + 0.15} />
      {/* from the wreck: a dotted line down to a tiny dark galleon */}
      {lineU > 0 && (
        <g>
          {Array.from({length: 12}, (_, i) => {
            const u = i / 11;
            if (u > lineU) return null;
            return <circle key={i} cx={lerp(1240, 1560, u)} cy={lerp(720, 925, u) + Math.sin(u * Math.PI) * 30} r={7} fill={GOLD} opacity={0.85} />;
          })}
          <g opacity={clamp01((t - T.fromIt - 0.4) / 0.25)}>
            <Art src={EL('spanish-galleon')} x={1640} y={935} h={90} ar={AR.galleon} rot={-14} filter="brightness(0.45) saturate(0.6)" />
          </g>
        </g>
      )}
    </g>
  );
};

// ── S10–S15 · 558.68–585.26 · ONE world: the chest on a seabed rock + four claimants chained to it ─────────────────
const CHEST = {x: 960, y: 560, h: 330};
const RING = {x: 960, y: 735};
type Claim = {id: string; x: number; y: number; s: number; flip: boolean; in: number; grab: number; rim: string};
const CL: Claim[] = [
  {id: 'col', x: 1660, y: 950, s: 1.05, flip: true, in: T.s11, grab: T.colGrab, rim: GOLD},
  {id: 'esp', x: 260, y: 950, s: 1.05, flip: false, in: T.s12, grab: T.spGrab, rim: '#FF7A59'},
  {id: 'us', x: 1450, y: 590, s: 0.75, flip: true, in: T.s13, grab: T.usGrab, rim: CYAN},
  {id: 'des', x: 500, y: 590, s: 0.75, flip: false, in: T.s14, grab: T.dGrab, rim: '#7CE07C'},
];
const CAM = [
  {at: T.s10, x: 960, y: 560, z: 1},
  {at: T.done - 0.1, x: 960, y: 560, z: 1.02},
  {at: T.lift + 0.3, x: 960, y: 520, z: 1.2},
  {at: T.s11 + 0.05, x: 960, y: 520, z: 1.22},
  {at: T.s11 + 0.75, x: 1420, y: 700, z: 1.5},
  {at: T.s12 - 0.02, x: 1435, y: 690, z: 1.53},
  {at: T.s12 + 0.75, x: 500, y: 700, z: 1.5},
  {at: T.s13 - 0.02, x: 485, y: 690, z: 1.53},
  {at: T.s13 + 0.7, x: 1250, y: 540, z: 1.25},
  {at: T.s14 - 0.02, x: 1265, y: 532, z: 1.29},
  {at: T.s14 + 0.7, x: 620, y: 540, z: 1.25},
  {at: T.s15 - 0.02, x: 605, y: 532, z: 1.29},
  {at: T.s15 + 0.85, x: 960, y: 560, z: 1.0},
  {at: T.lock - 0.35, x: 960, y: 560, z: 1.03},
  {at: T.lock + 0.25, x: 1000, y: 600, z: 1.85},
  {at: T.end + 0.6, x: 1000, y: 600, z: 1.95},
];
/** -1..1 how strongly this claimant is pulling (0 before the grab, eases in, lets go at «يلمسها») */
const pullOf = (t: number, c: Claim) => clamp01((t - c.grab) / 0.22) * (1 - ease.inOut(clamp01((t - T.touch) / 0.3)));
const leanOf = (t: number, c: Claim) => (c.flip ? 1 : -1) * (7 * pullOf(t, c) + (t >= c.grab && t < T.touch ? Math.sin(t * 7 + c.x) * 1.2 : 0));
const rot = (px: number, py: number, cx: number, cy: number, deg: number) => {
  const a = (deg * Math.PI) / 180, dx = px - cx, dy = py - cy;
  return [cx + dx * Math.cos(a) - dy * Math.sin(a), cy + dx * Math.sin(a) + dy * Math.cos(a)];
};
const riseOf = (t: number, c: Claim) => {
  const u = ease.out(clamp01((t - c.in) / 0.45));
  return {dy: (1 - u) * 90, o: clamp01((t - c.in) / 0.25)};
};
/** the front hand (pose point) in world coordinates */
const handOf = (t: number, c: Claim, id: string) => {
  const b = castBob(t, id, 'point');
  const r = riseOf(t, c);
  const hx = c.x + (c.flip ? -1 : 1) * 220 * c.s, hy = c.y + r.dy + (-220 + b) * c.s;
  return rot(hx, hy, c.x, c.y + r.dy, leanOf(t, c));
};
/** a heavy iron chain: links along a sagging curve from a to b */
const Chain: React.FC<{a: number[]; b: number[]; sag: number; s?: number; o?: number}> = ({a, b, sag, s = 1, o = 1}) => {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 + sag;
  const P = (u: number) => [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * mx + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * my + u * u * b[1]];
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) + Math.abs(sag) * 0.6;
  const n = Math.max(4, Math.round(len / (30 * s)));
  const links: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n;
    const p = P(u), q = P(Math.min(1, u + 0.01));
    const ang = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI;
    links.push(
      <g key={i} transform={`translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${ang.toFixed(1)}) scale(${s})`}>
        {i % 2 === 0 ? (
          <g>
            <ellipse rx={20} ry={12} fill="none" stroke={OUT} strokeWidth={13} />
            <ellipse rx={20} ry={12} fill="none" stroke="#8C95AA" strokeWidth={7} />
            <path d="M-12 -8 Q0 -13 12 -8" fill="none" stroke="#E4E9F2" strokeWidth={3} strokeLinecap="round" />
          </g>
        ) : (
          <rect x={-21} y={-5} width={42} height={10} rx={5} fill="#B6BECE" stroke={OUT} strokeWidth={5} />
        )}
      </g>,
    );
  }
  return <g opacity={o}>{links}</g>;
};
/** one claimant (StoryPerson, pose point while pulling) */
const Claimant: React.FC<{t: number; c: Claim; children?: React.ReactNode; extra?: Partial<React.ComponentProps<typeof StoryPerson>>; dim: number; id: string}> = ({t, c, extra, dim, id, children}) => {
  if (t < c.in) return null;
  const r = riseOf(t, c);
  const pull = pullOf(t, c);
  const pose = t >= T.touch + 0.05 ? 'shock' : pull > 0 ? 'point' : 'idle';
  return (
    <g opacity={r.o} style={{filter: dim < 0.99 ? `brightness(${dim.toFixed(3)})` : undefined}}>
      <ellipse cx={c.x} cy={c.y + 4} rx={110 * c.s} ry={18 * c.s} fill="#000" opacity={0.35} />
      <g transform={`translate(0 ${r.dy}) rotate(${leanOf(t, c)} ${c.x} ${c.y})`}>
        <StoryPerson t={t} id={id} x={c.x} y={c.y} s={c.s} flip={c.flip} rim={c.rim} pose={pose} {...extra} />
        {children}
      </g>
    </g>
  );
};
const focusOf = (t: number, id: string) => {
  const spans: Record<string, [number, number]> = {col: [T.s11, T.s12], esp: [T.s12, T.s13], us: [T.s13, T.s14], des: [T.s14, T.s15]};
  if (t >= T.s15) return t >= T.touch ? 1 - 0.25 * clamp01((t - T.touch) / 0.4) : 1;
  const [a, b] = spans[id];
  const on = clamp01((t - a + 0.1) / 0.4) * (1 - clamp01((t - b + 0.1) / 0.4));
  return 0.5 + 0.5 * on;
};
/** the seabed stage (wide, so the camera can travel) */
const Seabed: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="c08cwBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#123068" />
        <stop offset="0.55" stopColor="#1A3F80" />
        <stop offset="1" stopColor="#102454" />
      </linearGradient>
      <radialGradient id="c08cwFl" cx="0.5" cy="0.3" r="0.6">
        <stop offset="0" stopColor="#5A86C8" stopOpacity="0.9" />
        <stop offset="1" stopColor="#13234E" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect x={-900} y={-700} width={3720} height={2600} fill="url(#c08cwBg)" />
    {Array.from({length: 7}, (_, i) => <path key={i} d={`M${-200 + i * 380} -700 L${-120 + i * 380} -700 L${160 + i * 360} 520 L${20 + i * 360} 520 Z`} fill="#9FD0FF" opacity={0.05 + 0.03 * Math.sin(t * 0.7 + i)} />)}
    {/* the seabed: a soft sand plane */}
    <path d="M-900 470 Q960 400 2820 470 V1900 H-900 Z" fill="#2A4A8C" />
    <ellipse cx={960} cy={760} rx={1300} ry={420} fill="url(#c08cwFl)" />
    <path d="M-900 470 Q960 400 2820 470" fill="none" stroke="#5C86C8" strokeWidth={5} opacity={0.5} />
    {/* weeds */}
    {[[150, 520], [300, 1000], [1780, 520], [1650, 1010], [80, 760], [1880, 780], [1180, 490], [700, 495]].map(([x, y], i) => (
      <g key={i}>
        {[0, 1, 2].map((k) => {
          const h = 90 + 40 * rand(i * 4 + k), sw = Math.sin(t * 1.2 + i + k) * 18;
          return <path key={k} d={`M${x + k * 16 - 16} ${y} q ${sw} ${-h / 2} ${sw * 0.4 + 6} ${-h}`} fill="none" stroke={k === 1 ? '#3FBF8A' : '#2C8F6E'} strokeWidth={9} strokeLinecap="round" />;
        })}
      </g>
    ))}
    {/* rising bubbles */}
    {Array.from({length: 22}, (_, i) => {
      const u = (t * (0.12 + rand(i) * 0.1) + rand(i * 3)) % 1;
      return <circle key={i} cx={-200 + rand(i * 7) * 2320 + Math.sin(t * 2 + i) * 8} cy={1000 - u * 1300} r={4 + rand(i * 5) * 6} fill="none" stroke="#CFE8FF" strokeWidth={2.5} opacity={0.5 * (1 - u)} />;
    })}
  </g>
);
const CHAIN_A: Record<string, number[]> = {col: [RING.x + 18, RING.y], esp: [RING.x - 18, RING.y], us: [CHEST.x + 148, CHEST.y + 10], des: [CHEST.x - 148, CHEST.y + 10]};
const floorEnd = (c: Claim) => [c.x - (c.flip ? 1 : -1) * 150 * c.s, c.y - 8];

const ClaimWorld: React.FC<{t: number}> = ({t}) => {
  const c = keyAt(t, CAM, ['x', 'y', 'z']);
  const toS = (x: number, y: number) => [(x - c.x) * c.z + 960, (y - c.y) * c.z + 540];
  // the chest: crane lift (S10), drop on «لا», jerks toward each puller, trembles in S15
  const lift = -120 * ease.inOut(clamp01((t - T.lift) / 0.55));
  const dropE = t - T.no;
  const dropped = dropE >= 0;
  const dropY = !dropped ? lift : (() => {
    const u = clamp01(dropE / 0.2);
    const base = lift * (1 - ease.in(u));
    return u < 1 ? base : -16 * Math.exp(-(dropE - 0.2) / 0.08) * Math.abs(Math.sin((dropE - 0.2) * 18));
  })();
  let jx = 0, jy = 0;
  CL.forEach((cl) => {
    const e = t - cl.grab;
    if (e < 0 || t > T.touch) return;
    const k = e < 0.1 ? ease.out(e / 0.1) : Math.exp(-(e - 0.1) / 0.35);
    const hx = cl.x - CHEST.x, hy = cl.y - CHEST.y, d = Math.hypot(hx, hy);
    jx += (hx / d) * 15 * k; jy += (hy / d) * 8 * k;
  });
  const trem = t >= T.s15 && t < T.touch ? 1 : 0;
  jx += trem * 4 * noise1(t * 9, 2.2); jy += trem * 3 * noise1(t * 9, 5.1);
  const cy = CHEST.y + dropY + jy, cx = CHEST.x + jx;
  // S10: the crane hook + cable
  const hookY = (() => {
    if (t < T.done + 0.1) return -500;
    return moveTo(t, T.done + 0.1, -500, CHEST.y - CHEST.h / 2 - 30, 0.5);
  })();
  const cableTop = dropped ? -400 - 900 * ease.in(clamp01(dropE / 0.4)) : -400;
  const hookFollow = t >= T.lift ? cy - CHEST.h / 2 - 30 : hookY;
  // S10: the share lines
  const cutU = ease.out(clamp01((t - T.share) / 0.3));
  // S15: padlock, reticle
  const lockE = t - T.lock;
  // chains + people
  const chains = CL.map((cl) => {
    if (t < cl.in) return null;
    const r = riseOf(t, cl);
    const pull = pullOf(t, cl);
    const hand = handOf(t, cl, `c08cw-${cl.id}`);
    const fe = floorEnd(cl);
    const end = [lerp(fe[0], hand[0], pull), lerp(fe[1] + r.dy * 0, hand[1], pull)];
    const a = [CHAIN_A[cl.id][0] + jx, CHAIN_A[cl.id][1] + (cl.id === 'col' || cl.id === 'esp' ? jy : jy + dropY)];
    const vib = t >= T.s15 && t < T.touch ? 3 * Math.sin(t * 31 + cl.x) : 0;
    const sag = lerp(46, 0, pull) + vib;
    return {id: cl.id, a, end, sag, s: cl.s > 1 ? 1.25 : 0.9, o: r.o};
  });
  const ch = (id: string) => chains.find((q) => q && q.id === id);
  const chainEl = (id: string) => {
    const q = ch(id);
    if (!q) return null;
    const dim = focusOf(t, id);
    return <g style={{filter: dim < 0.99 ? `brightness(${dim.toFixed(3)})` : undefined}}><Chain a={q.a} b={q.end} sag={q.sag} s={q.s} o={q.o} /></g>;
  };
  // the descendants: the woman behind holds the same chain
  const desC = CL[3];
  const desHand = handOf(t, desC, 'c08cw-des');
  const woman: Claim = {...desC, id: 'desw', x: 370, y: 580, s: 0.72};
  const wHand = handOf(t, {...woman, grab: desC.grab}, 'c08cw-desw');
  CL.forEach((cl, i) => cueSfx('swish', `c08cw-in${i}`, t >= cl.in && t < cl.in + 0.3, cl.x, {at: cl.in, hit: 0.2, gain: 0.5}));
  cueSfx('swish', 'c08cw-hook', t >= T.done + 0.1 && t < T.done + 0.4, 960, {at: T.done + 0.1, hit: 0.3, gain: 0.6});
  cueSfx('rise', 'c08cw-lift', t >= T.lift && t < T.lift + 0.3, 960, {at: T.lift, hit: 0.4, gain: 0.6});
  cueSfx('tick', 'c08cw-cut', t >= T.share && t < T.share + 0.3, 960, {at: T.share, hit: 0.1, gain: 0.8});
  cueSfx('click', 'c08cw-ret', t >= T.where && t < T.where + 0.3, 960, {at: T.where, hit: 0.15});
  cueSfx('rise', 'c08cw-mine', t >= T.mines && t < T.mines + 0.3, 450, {at: T.mines, hit: 0.3, gain: 0.5});
  const mineO = clamp01((t - T.mines) / 0.3) * (1 - clamp01((t - T.mines - 1.2) / 0.5));
  const flyO = t >= T.out ? 1 - clamp01((t - T.out) / 0.25) : 1;
  const flyK = t >= T.out ? ease.in(clamp01((t - T.out) / 0.3)) : 0;
  const world = (
    <g>
      <Seabed t={t} />
      {/* a mine entrance glows behind the descendants on «المناجم» */}
      {mineO > 0 && (
        <g opacity={mineO}>
          <circle cx={220} cy={470} r={190} fill="#FFB347" opacity={0.25} />
          <path d="M120 600 V420 Q220 340 320 420 V600" fill="#1A0E06" stroke="#FFB347" strokeWidth={12} strokeLinejoin="round" />
          <path d="M100 600 V410 M340 600 V410 M90 410 H350" fill="none" stroke="#C47A2A" strokeWidth={18} strokeLinecap="round" />
        </g>
      )}
      {/* the back claimants: the US company (right) and the descendants (left) */}
      <g transform={`translate(${flyK * 900} ${-flyK * 300})`} opacity={flyO}>
        <Claimant t={t} c={CL[2]} id="c08cw-us" dim={focusOf(t, 'us')} extra={{role: 'businessman', prop: 'none', tieColor: '#57D9FA'}}>
          {/* the briefcase in his back hand + the «عشرة مليار» tag swinging from it */}
          {(() => {
            const b = castBob(t, 'c08cw-us', 'point');
            const lx = CL[2].x + 88 * 0.75, ly = CL[2].y + (-90 + b) * 0.75;
            const up = t >= T.demand ? -40 * ease.out(clamp01((t - T.demand) / 0.3)) * (t < T.touch ? 1 : 0) : 0;
            return (
              <g transform={`translate(${lx} ${ly + up}) scale(0.75)`}>
                <rect x={-34} y={0} width={68} height={50} rx={8} fill="#6A4A2A" stroke={OUT} strokeWidth={6} />
                <path d="M-14 0 V-12 H14 V0" fill="none" stroke={OUT} strokeWidth={6} />
                <rect x={-34} y={18} width={68} height={6} fill="#4A321C" />
              </g>
            );
          })()}
        </Claimant>
      </g>
      <g transform={`translate(${-flyK * 900} ${-flyK * 300})`} opacity={flyO}>
        {t >= desC.grab && (() => {
          const p = pullOf(t, desC);
          const fe = [desHand[0] - 60, desHand[1] + 40];
          return <g style={{filter: `brightness(${focusOf(t, 'des').toFixed(3)})`}}><Chain a={desHand} b={[lerp(fe[0], wHand[0], p), lerp(fe[1], wHand[1], p)]} sag={lerp(40, 0, p)} s={0.8} /></g>;
        })()}
        <Claimant t={t} c={woman} id="c08cw-desw" dim={focusOf(t, 'des')} extra={{role: 'woman', hair: 'long', hairColor: '#2A1A14', body: '#E0782A'}}>
          {/* a patterned dress: zig-zag band */}
          {(() => {
            const b = castBob(t, 'c08cw-desw', 'point');
            const yy = woman.y + (-120 + b) * woman.s;
            return <path d={`M${woman.x - 60 * woman.s} ${yy} l12 -12 l12 12 l12 -12 l12 12 l12 -12 l12 12 l12 -12 l12 12 l12 -12 l12 12`} transform={`translate(${woman.x} ${yy}) scale(${woman.s}) translate(${-woman.x} ${-yy})`} fill="none" stroke="#FFE27A" strokeWidth={7} strokeLinejoin="round" />;
          })()}
        </Claimant>
        <Claimant t={t} c={desC} id="c08cw-des" dim={focusOf(t, 'des')} extra={{role: 'man', hat: 'feather', body: '#2F7A5A'}} />
      </g>
      {/* the rock + the chest */}
      <ellipse cx={960} cy={790} rx={300} ry={40} fill="#000" opacity={0.35} />
      <path d="M700 800 Q690 720 760 700 L900 680 Q1010 668 1120 688 L1190 706 Q1240 740 1220 800 Z" fill="#3A4670" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
      <path d="M760 712 L900 694 Q1000 684 1100 698" fill="none" stroke="#7D8FC2" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
      {t >= T.lift && <ellipse cx={cx} cy={CHEST.y + CHEST.h / 2 - 6} rx={150 + dropY * 0.4} ry={20} fill="#000" opacity={0.3} />}
      {/* the cable + hook (S10) */}
      {t >= T.done + 0.1 && dropE < 1.2 && (
        <g>
          <line x1={960} y1={cableTop} x2={960} y2={dropped ? Math.min(hookFollow, cableTop + 700) : hookFollow - 40} stroke={OUT} strokeWidth={10} />
          <line x1={960} y1={cableTop} x2={960} y2={dropped ? Math.min(hookFollow, cableTop + 700) : hookFollow - 40} stroke="#9AA3B5" strokeWidth={4} />
          <g transform={`translate(${cx} ${hookFollow}) rotate(${dropped ? 20 * ease.out(clamp01(dropE / 0.3)) : 0})`} opacity={dropped ? 1 - clamp01((dropE - 0.25) / 0.3) : 1}>
            <rect x={-18} y={-50} width={36} height={22} rx={6} fill="#C9A13A" stroke={OUT} strokeWidth={6} />
            <path d="M0 -28 V0 Q0 34 -26 30 Q-44 26 -40 8" fill="none" stroke={OUT} strokeWidth={16} strokeLinecap="round" />
            <path d="M0 -28 V0 Q0 34 -26 30 Q-44 26 -40 8" fill="none" stroke="#B9C2D6" strokeWidth={8} strokeLinecap="round" />
          </g>
        </g>
      )}
      <HeroObject t={t} at={T.s10 + 0.05} src={EL('treasure-chest-open')} ar={AR.chest} x={cx} y={cy} h={CHEST.h} glow="#FFC928" enter="pop" float={false} id="c08cw-chest" sparkles={4} />
      {/* the back chains hook onto the chest's side handles */}
      <g transform={`translate(${flyK * 900} ${-flyK * 300})`} opacity={flyO}>{chainEl('us')}</g>
      <g transform={`translate(${-flyK * 900} ${-flyK * 300})`} opacity={flyO}>{chainEl('des')}</g>
      {/* the 4 share lines (S10) — slice, glow, then SHATTER on «لا» */}
      {cutU > 0 && (dropE < 0.6) && [0, 90, 180, 270].map((a, i) => {
        const L = 200;
        const rad = (a * Math.PI) / 180;
        const sh = dropped ? ease.out(clamp01(dropE / 0.5)) : 0;
        return (
          <g key={i} opacity={1 - sh}>
            {Array.from({length: 6}, (_, k) => {
              const u0 = (k / 6) * cutU, u1 = ((k + 0.6) / 6) * cutU;
              const fx = Math.cos(rad) * (u0 + u1) * 0.5 * L, fy = Math.sin(rad) * (u0 + u1) * 0.5 * L;
              const ox = sh * (rand(i * 9 + k) - 0.5) * 260 + sh * Math.cos(rad) * 120, oy = sh * (rand(i * 7 + k * 3) - 0.5) * 260 + sh * Math.sin(rad) * 120;
              const x0 = cx + Math.cos(rad) * u0 * L + ox, y0 = cy + 20 + Math.sin(rad) * u0 * L * 0.85 + oy;
              const x1 = cx + Math.cos(rad) * u1 * L + ox, y1 = cy + 20 + Math.sin(rad) * u1 * L * 0.85 + oy;
              return (
                <g key={k} transform={`rotate(${sh * (rand(k + i) - 0.5) * 180} ${cx + fx + ox} ${cy + 20 + fy + oy})`}>
                  <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={OUT} strokeWidth={14} strokeLinecap="round" />
                  <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={GOLD} strokeWidth={8} strokeLinecap="round" />
                </g>
              );
            })}
          </g>
        );
      })}
      {cutU > 0 && !dropped && [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => (
        <rect key={'q' + i} x={cx + (sx < 0 ? -150 : 6)} y={cy + 20 + (sy < 0 ? -150 : 6)} width={144} height={144} rx={20} fill={GOLD}
          opacity={cutU * (0.08 + 0.12 * Math.max(0, Math.sin(t * 6 - i * 1.6)))} />
      ))}
      {/* the chains in front: Colombia (right) and Spain (left) */}
      {chainEl('col')}
      {chainEl('esp')}
      {/* the ring where the chains meet */}
      {t >= T.s11 && <circle cx={RING.x + jx} cy={RING.y + jy} r={22} fill="none" stroke={OUT} strokeWidth={14} />}
      {t >= T.s11 && <circle cx={RING.x + jx} cy={RING.y + jy} r={22} fill="none" stroke="#8C95AA" strokeWidth={7} />}
      {/* the padlock SLAMS where the chains meet */}
      {lockE >= 0 && (() => {
        const q = pressIn(clamp01(lockE / 0.16));
        return (
          <g transform={`translate(${RING.x + jx} ${RING.y + jy - 30}) scale(${q.s})`} opacity={q.o}>
            <circle r={150} fill="#FFC928" opacity={0.18 * Math.exp(-lockE / 0.6) + 0.06} />
            <Art src={EL('chained-padlock')} x={0} y={0} h={220} ar={AR.padlock} />
          </g>
        );
      })()}
      {/* the front claimants */}
      <g transform={`translate(${flyK * 1100} ${flyK * 200})`} opacity={flyO}>
        <Flag x={1770} y={900} colors={COL} horizontal size={110} t={t} at={T.s11 + 0.15} />
        <Claimant t={t} c={CL[0]} id="c08cw-col" dim={focusOf(t, 'col')} extra={{role: 'politician', prop: 'none', tieColor: GOLD}} />
      </g>
      <g transform={`translate(${-flyK * 1100} ${flyK * 200})`} opacity={flyO}>
        <Flag x={150} y={900} colors={ESP} horizontal size={110} t={t} at={T.s12 + 0.15} />
        <Claimant t={t} c={CL[1]} id="c08cw-esp" dim={focusOf(t, 'esp')} extra={{role: 'officer', hat: 'bicorne', outfit: 'uniform', body: '#22306A', hatColor: '#141A3A', medals: true}} />
      </g>
      {/* the US company's sonar screen at his feet */}
      {t >= T.s13 + 0.2 && (
        <g transform={`translate(${1560 + flyK * 900} ${560 - flyK * 300}) scale(0.8)`} opacity={clamp01((t - T.s13 - 0.2) / 0.3) * flyO}>
          <circle r={90} fill={CYAN} opacity={0.15} />
          <rect x={-70} y={-50} width={140} height={100} rx={14} fill="#0B2A3A" stroke={OUT} strokeWidth={7} />
          <circle cx={0} cy={0} r={36} fill="none" stroke={CYAN} strokeWidth={3} opacity={0.6} />
          <circle cx={0} cy={0} r={18} fill="none" stroke={CYAN} strokeWidth={3} opacity={0.6} />
          <line x1={0} y1={0} x2={36 * Math.cos(t * 3)} y2={36 * Math.sin(t * 3)} stroke={CYAN} strokeWidth={4} />
          <circle cx={22} cy={-12} r={6} fill="#FFFFFF" opacity={0.5 + 0.5 * Math.sin(t * 5)} />
          <rect x={-20} y={50} width={40} height={18} fill="#0B2A3A" stroke={OUT} strokeWidth={6} />
        </g>
      )}
    </g>
  );
  // S15: the search beam lands on the chest (the world sits inside it)
  const beamed = t >= T.weFound - 0.3 ? (
    <SearchBeam t={t} id="c08cw-beam" at={T.weFound - 0.25} dark={0.3} src={{x: 960, y: -420}} color="#E8F4FF" wobble={0.4}
      path={[{at: T.weFound - 0.25, x: 960, y: 580, r: 270}]} find={{at: T.weFound, x: 960, y: 500, r: 0}} off={T.out}>
      {world}
    </SearchBeam>
  ) : world;
  // screen-space overlays
  const sc = toS(CHEST.x, CHEST.y);
  const colH = toS(1660, 603), espH = toS(260, 603), usH = toS(1450, 342), desH = toS(500, 342);
  const ret = t >= T.where ? (() => {
    const e = t - T.where;
    const s = 1 + 0.6 * Math.exp(-e / 0.09);
    const o = clamp01(e / 0.12) * (1 - clamp01((t - T.lock + 0.05) / 0.2));
    if (o <= 0) return null;
    const r = 200 * c.z;
    return (
      <g transform={`translate(${sc[0]} ${sc[1] + 10}) scale(${s}) rotate(${45 * Math.exp(-e / 0.12)})`} opacity={o}>
        <circle r={r} fill="none" stroke={OUT} strokeWidth={14} />
        <circle r={r} fill="none" stroke={GOLD} strokeWidth={7} />
        {[0, 90, 180, 270].map((a) => <line key={a} x1={0} y1={-r - 40} x2={0} y2={-r + 40} transform={`rotate(${a})`} stroke={GOLD} strokeWidth={9} strokeLinecap="round" />)}
      </g>
    );
  })() : null;
  // ✖ badge on Colombia's bubble at «ينباع»
  const colBub = {x: colH[0] - 330, y: colH[1] - 160};
  const xq = popAt(t, T.noSell);
  const bw = textWidth('وممنوع ينباع', 64) + 64 * 1.2;
  cueSfx('thump', 'c08cw-x', t >= T.noSell && t < T.noSell + 0.3, colBub.x, {at: T.noSell, hit: 0.125});
  const noMark = t >= T.no ? pressIn(clamp01((t - T.no) / 0.16)) : null;
  const noO = 1 - clamp01((t - T.s11 - 0.1) / 0.2);
  return (
    <g>
      <g transform={camStr(c)}>{beamed}</g>
      <Flash t={t} at={T.no} strength={0.4} />
      {noMark && noO > 0 && (
        <g transform={`translate(640 330) scale(${noMark.s})`} opacity={noMark.o * noO}>
          <Mark kind="cross" x={0} y={0} r={90} />
        </g>
      )}
      {/* S11 Colombia */}
      <Pill t={t} text="كولومبيا" x={toS(1830, 620)[0]} y={toS(1830, 620)[1]} size={56} kind="white" id="c08cw-pc" at={T.s11 + 0.75} out={T.s12 - 0.1} />
      <Bubble t={t} at={T.heritage} lines={['هذا تراث', 'وممنوع ينباع']} x={colBub.x} y={colBub.y} tx={colH[0] + 110} ty={colH[1] - 40} size={64} out={T.s12} />
      {xq.o > 0 && t < T.s12 && <g transform={`translate(${colBub.x + bw / 2 - 12} ${colBub.y - 96}) scale(${xq.s})`} opacity={xq.o}><Mark kind="cross" x={0} y={0} r={36} /></g>}
      {/* S12 Spain */}
      <Pill t={t} text="إسبانيا" x={toS(60, 627)[0]} y={toS(60, 627)[1]} size={56} kind="white" id="c08cw-pe" at={T.s12 + 0.3} out={T.s13 - 0.1} />
      <Bubble t={t} at={T.mine} lines={['السفينة سفينتي']} x={espH[0] + 380} y={espH[1] - 150} tx={espH[0] + 100} ty={espH[1] - 40} size={64} out={T.s13} />
      {/* S13 the US company */}
      <Pill t={t} text="شركة أمريكية" x={usH[0]} y={usH[1] - 150} size={56} kind="white" id="c08cw-pu" at={T.s13 + 0.25} out={T.before - 0.05} />
      <Bubble t={t} at={T.before} lines={['أنا لقيتها قبلكم']} x={usH[0] - 310} y={usH[1] - 122} tx={usH[0] - 90} ty={usH[1] - 20} size={64} out={T.s14} />
      {(() => {
        const b = castBob(t, 'c08cw-us', 'point');
        const lp = [usH[0] + 230, usH[1] - 150 + b];
        const swing = Math.sin((t - T.ten) * 5) * 10 * Math.exp(-(t - T.ten) / 0.8);
        const o = 1 - clamp01((t - T.s14 + 0.1) / 0.2);
        if (t < T.ten - 0.1 || o <= 0) return null;
        return (
          <g opacity={o} transform={`rotate(${swing} ${lp[0]} ${lp[1]})`}>
                        <NPill text="عشرة مليار" x={lp[0]} y={lp[1] + 60} size={56} kind="gold" id="c08cw-ten" p={(t - T.ten + 0.05) / 0.3} />
          </g>
        );
      })()}
      {/* S14 the descendants */}
      <Pill t={t} text={t < T.africans ? 'أحفاد السكان الأصليين' : 'أحفاد السكان الأصليين والأفارقة'} x={toS(780, 860)[0]} y={toS(780, 860)[1]} size={52} kind="white"
        id={t < T.africans ? 'c08cw-pd1' : 'c08cw-pd2'} at={t < T.africans ? T.natives : T.africans - 0.05} out={T.s15 - 0.1} />
      <Bubble t={t} at={T.ancestors} lines={['هالذهب أجدادنا', 'هم اللي طلعوه']} x={desH[0] + 340} y={desH[1] - 92} tx={desH[0] + 70} ty={desH[1] - 20} size={60} out={T.s15} />
      {/* S15 the payoff */}
      <Pill t={t} text="20 مليار" x={960} y={180} size={64} kind="gold" id="c08cw-20" at={T.b20} out={T.lock - 0.1} />
      <Pill t={t} text="لقيناها" x={960} y={905} size={58} kind="cyan" id="c08cw-f" at={T.weFound + 0.05} out={T.exact - 0.12} />
      {ret}
      <Pill t={t} text="بالضبط" x={960} y={905} size={58} kind="white" id="c08cw-x2" at={T.exact} out={T.lock - 0.05} />
      <Flash t={t} at={T.lock} strength={0.3} />
      {t >= T.lost - 0.05 && (() => {
        const [lx, ly] = move(t, T.lost - 0.05, [1560, -300], [1560, 590], 0.5, ease.out);
        return (
          <LostTag t={t} id="c08-sanjosetag" x={lx} y={ly} s={0.78} at={T.lost - 0.05} title="سان خوسيه" titleSize={64} year="1708"
            art={{src: EL('spanish-galleon'), ar: AR.galleon, h: 170}}
            stamps={[{text: 'ضايعة', tone: 'red', at: T.lost}, {text: 'لقيناها… بس', tone: 'cyan', at: T.front}]}
            fly={{at: T.out, x: 760, y: 400, s: 0.3, dur: 0.45}} string={120} />
        );
      })()}
    </g>
  );
};

// S10 · 558.68 · «وهنا تتوقع: خلاص، يطلعونها ويتقاسمونها. لا.»
export const S10: React.FC<{t: number}> = ({t}) => <ClaimWorld t={t} />;
// S11 · 562.28 · «كولومبيا تقول: هذا تراث، وممنوع ينباع» ★
export const S11: React.FC<{t: number}> = ({t}) => <ClaimWorld t={t} />;
// S12 · 565.48 · «إسبانيا تقول: السفينة سفينتي»
export const S12: React.FC<{t: number}> = ({t}) => <ClaimWorld t={t} />;
// S13 · 567.84 · «شركة أمريكية تقول: أنا لقيتها قبلكم، وتطالب بعشرة مليار»
export const S13: React.FC<{t: number}> = ({t}) => <ClaimWorld t={t} />;
// S14 · 572.24 · «وأحفاد السكان الأصليين والأفارقة يقولون: هالذهب أجدادنا…»
export const S14: React.FC<{t: number}> = ({t}) => <ClaimWorld t={t} />;
// S15 · 578.14 · «يعني 20 مليار… لقيناها، ونعرف وينها بالضبط… ومحد قادر يلمسها. ضايعة… وهي قدامنا.» ★ payoff
export const S15: React.FC<{t: number}> = ({t}) => <ClaimWorld t={t} />;
