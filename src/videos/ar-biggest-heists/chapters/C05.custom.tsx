// Custom shots for C05 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C05 · 264.00–327.00 · «شاحنة تحت الشباك» — the Louvre crown jewels (Paris 2025). Screen coordinates (NightScreen).
import React from 'react';
import {staticFile} from 'remotion';
import {clamp01, ease, lerp, rand} from '../../../kit/anim';
import {W, H} from '../../../kit/theme';
import {GridFloor, NPill, NightSky, RevealRing, YearBadge} from '../../../kit/night';
import {Bubble, HeroObject, Mark, Rays, Stamp, Flash} from '../../../kit/night-fx';
import {StoryPerson, StoryPropIcon} from '../../../kit/night-worlds';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {MysteryTile} from '../../../kit/night-props';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {CaseFile, LadderTruck} from '../shared';
import {OUT, fadeOut, popAt} from '../shared/util';

const T = {
  open: 264.0,      // chapter start (the Antwerp file is still on screen from C04)
  antw: 264.12,     // "أنتويرب"
  plan: 265.6,      // "أخذت سنين تخطيط"
  tile: 266.41,     // "بس في سرقة ثانية"
  mins: 268.02,     // "أخذت دقايق"
  s2: 268.46,       // "في وضح النهار"
  wadh: 268.85,     // "وضح"
  museum: 270.74,   // "أشهر متحف في العالم"
  paris: 271.7,     // "باريس"
  oct: 272.5,       // "19 أكتوبر"
  y2025: 273.94,    // "2025"
  sobh: 276.02,     // "يوم أحد، الصبح"
  wakes: 276.7,     // "والمتحف بالكاد بدأ يومه"
  pigeon: 278.06,   // "بدأ"
  truck: 278.74,    // "شاحنة نقل أثاث"
  brake: 280.1,     // "توقف"
  window: 280.88,   // "تحت شبّاك"
  louvre: 282.44,   // "متحف اللوفر"
  ladder: 283.44,   // "عليها سلّم يطلع"
  up: 284.32,       // "لفوق"
  men: 284.68,      // "ورجال"
  plat: 285.48,     // "لابسين"
  workers: 286.14,  // "لبس عمّال"
  pull: 286.77,     // "واللي يشوفهم من بعيد"
  aadi: 288.14,     // "عادي"
  siyana: 288.84,   // "صيانة"
  ride: 289.52,     // "السلّم طلع"
  first: 290.96,    // "للدور الأول"
  hall: 291.38,     // "للقاعة"
  jewels: 292.5,    // "مجوهرات"
  crownP: 293.14,   // "تاج فرنسا"
  cut: 293.86,      // "قطعوا الشباك"
  hop: 294.9,       // "دخلوا"
  smash1: 295.68,   // "كسروا"
  smash2: 296.38,   // "الفترينات"
  take: 297.02,     // "وأخذوا"
  eight: 297.82,    // "ثماني"
  pieces: 298.28,   // "قطع"
  crowns: 298.62,   // "تيجان"
  neck: 299.34,     // "وقلائد"
  queens: 300.0,    // "لملكات"
  empr: 300.58,     // "وإمبراطورات"
  s11: 306.94,      // "وطلعوا بسكوترات"
  scoot: 307.6,     // "بسكوترات"
  follow: 308.24,   // "والطريف"
  flee: 309.72,     // "وهم هاربين"
  drop: 310.36,     // "طاح"
  clang: 310.7,     // "منهم"
  crownPill: 311.16, // "تاج إمبراطورة فرنسا"
  s12: 312.52,      // "وانلقى"
  outside: 313.16,  // "برا المتحف"
  broken: 314.0,    // "مكسور"
  bent: 314.58,     // "ومنثني"
  police: 315.1,    // "الشرطة"
  caught: 316.18,   // "مسكت"
  four: 316.68,     // "الأربعة المتهمين"
  jail: 319.3,      // "في السجن"
  trial: 320.28,    // "ينتظرون المحاكمة"
  file: 321.17,     // "بس المجوهرات؟"
  year: 322.36,     // "بعد سنة كاملة"
  still: 323.4,     // "للحين"
  gone: 324.1,      // "مختفية"
  s15: 324.62,      // "والخوف"
  apart: 325.74,    // "انفكّت"
  sold: 326.2,      // "وانباعت"
  stones: 326.62,   // "أحجار"
  end: 327.0,
};

// ── helpers ─────────────────────────────────────────────────────────────────────────────────────────────────────────
const EL = (n: string) => `ar-biggest-heists/el/${n}.png`;
const MORNING = 'ar-biggest-heists/bg/louvre-morning.jpg';
const GALLERY = 'ar-biggest-heists/bg/louvre-gallery.jpg';
const RED = '#FF5A6A', CYAN = '#7FD8FF', GOLD = '#FFC928';
const AR = {crown: 0.942, neck: 0.987, show: 0.745, broken: 1.137, scooter: 0.961, diam: 1.437};

/** a generated art image centred at (x, y), h tall */
const Art: React.FC<{name: string; x: number; y: number; h: number; ar: number; flip?: boolean; rot?: number; o?: number}> = ({name, x, y, h, ar, flip, rot = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -1 : 1} 1)`} opacity={o}>
    <image href={staticFile(EL(name))} x={(-h * ar) / 2} y={-h / 2} width={h * ar} height={h} />
  </g>
);

/** reference pop wrapper around (x, y) */
const Pop: React.FC<{t: number; at: number; x: number; y: number; children: React.ReactNode}> = ({t, at, x, y, children}) => {
  const q = popAt(t, at);
  if (q.o <= 0) return null;
  return <g transform={`translate(${x} ${y}) scale(${q.s})`} opacity={q.o}>{children}</g>;
};

/** pills that leave: wrap in a fade */
const Fade: React.FC<{t: number; out?: number; children: React.ReactNode}> = ({t, out, children}) => {
  const o = fadeOut(t, out);
  return o <= 0 ? null : <g opacity={o}>{children}</g>;
};

/** soft radial glow */
const Glow: React.FC<{x: number; y: number; r: number; color: string; o: number; id: string}> = ({x, y, r, color, o, id}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      <defs>
        <radialGradient id={`c05g-${id}`}>
          <stop offset="0" stopColor={color} stopOpacity={0.9} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r} fill={`url(#c05g-${id})`} />
    </g>
  );

type PV = {x: number; y: number; s: number};
type CK = [number, number, number, number]; // time, focus x (0..1), focus y (0..1), zoom
/** keyed plate camera (ease in-out between keys) → the PlateWorld view + a mapping from plate base coords to the screen */
const plateCam = (t: number, keys: CK[]) => {
  let v: PV = {x: keys[0][1], y: keys[0][2], s: keys[0][3]};
  for (let i = 1; i < keys.length; i++) {
    const [a, , , ] = keys[i - 1], [b] = keys[i];
    if (t >= a) {
      const k = ease.inOut(clamp01((t - a) / Math.max(0.01, b - a)));
      v = {x: lerp(keys[i - 1][1], keys[i][1], k), y: lerp(keys[i - 1][2], keys[i][2], k), s: lerp(keys[i - 1][3], keys[i][3], k)};
    }
  }
  const w = W * v.s, h = H * v.s;
  const left = Math.min(0, Math.max(W - w, W / 2 - v.x * w)), top = Math.min(0, Math.max(H - h, H / 2 - v.y * h));
  return {v, s: v.s, P: (x: number, y: number): [number, number] => [left + x * v.s, top + y * v.s], tr: `translate(${left} ${top}) scale(${v.s})`};
};
/** the plate drawn at a camera view (PlateWorld with from = to = the view) */
const Plate: React.FC<{t: number; src: string; id: string; v: PV; grade?: number}> = ({t, src, id, v, grade}) => (
  <PlateWorld t={t} src={src} id={id} at={0} dur={1} from={v} to={v} look="natural" grade={grade} />
);

/** world camera for code-drawn worlds: centre (cx, cy) at zoom z */
const wcam = (cx: number, cy: number, z: number) => `translate(960 540) scale(${z}) translate(${-cx} ${-cy})`;
const keyed = (t: number, keys: [number, number, number, number][]): [number, number, number] => {
  let r: [number, number, number] = [keys[0][1], keys[0][2], keys[0][3]];
  for (let i = 1; i < keys.length; i++) {
    const a = keys[i - 1][0], b = keys[i][0];
    if (t >= a) {
      const k = ease.inOut(clamp01((t - a) / Math.max(0.01, b - a)));
      r = [lerp(keys[i - 1][1], keys[i][1], k), lerp(keys[i - 1][2], keys[i][2], k), lerp(keys[i - 1][3], keys[i][3], k)];
    }
  }
  return r;
};

/** LadderTruck geometry (flip = cab on the right): the platform position at ride progress ru, ladder fully extended */
const platformAt = (x: number, y: number, s: number, to: {x: number; y: number}, ru: number): [number, number] => {
  const px = x - 250 * s, py = y - 296 * s;
  const full = Math.hypot(to.x - px, to.y - py);
  const len = Math.max(400 * s, full);
  return [px + ((to.x - px) / full) * len * ru, py + ((to.y - py) / full) * len * ru];
};

/** a faceless Louvre-crew worker (hardhat + hi-vis vest), the cast of this chapter */
const Worker: React.FC<{x: number; y: number; s: number; t: number; id: string; pose?: 'idle' | 'walk' | 'hold' | 'point' | 'up'; flip?: boolean}> = ({x, y, s, t, id, pose = 'idle', flip}) => (
  <StoryPerson x={x} y={y} s={s} t={t} role="worker" hat="hardhat" outfit="vest" body="#F2C200" pose={pose} flip={flip} id={id} />
);

/** the platform rail drawn in front of riders (matches LadderTruck's platform) */
const PlatRail: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-74 * s} y={-56 * s} width={148 * s} height={58 * s} rx={6 * s} fill="none" stroke={OUT} strokeWidth={10 * s} />
    <rect x={-74 * s} y={-56 * s} width={148 * s} height={58 * s} rx={6 * s} fill="#E8ECF5" fillOpacity={0.15} stroke="#C9D0DE" strokeWidth={5 * s} />
    <rect x={-80 * s} y={0} width={160 * s} height={14 * s} rx={4 * s} fill="#5A6278" stroke={OUT} strokeWidth={4} />
  </g>
);

/** a gem (code-drawn, faceted) */
const Gem: React.FC<{x: number; y: number; r: number; color: string; rot?: number; o?: number}> = ({x, y, r, color, rot = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}>
    <path d={`M${-r} ${-r * 0.25} L${-r * 0.55} ${-r * 0.8} H${r * 0.55} L${r} ${-r * 0.25} L0 ${r} Z`} fill={color} stroke={OUT} strokeWidth={Math.max(3, r * 0.14)} strokeLinejoin="round" />
    <path d={`M${-r} ${-r * 0.25} H${r} M${-r * 0.55} ${-r * 0.8} L${-r * 0.25} ${-r * 0.25} L0 ${r} L${r * 0.25} ${-r * 0.25} L${r * 0.55} ${-r * 0.8}`} fill="none" stroke="#FFFFFF" strokeOpacity={0.55} strokeWidth={Math.max(2, r * 0.07)} />
    <path d={`M${-r * 0.45} ${-r * 0.62} L${-r * 0.2} ${-r * 0.62}`} stroke="#FFFFFF" strokeWidth={Math.max(2, r * 0.12)} strokeLinecap="round" />
  </g>
);
const GEMS = ['#2BD17E', '#57D9FA', '#E8F4FF', '#3B6BFF', '#B98BFF', '#2BD17E', '#E8F4FF', '#57D9FA'];

/** a gold stopwatch draw (for HeroObject draw), hand at `ang` degrees */
const stopwatchArt = (ang: number) => (h: number) => {
  const r = h * 0.4, cy = h * 0.08;
  return (
    <g>
      <defs>
        <radialGradient id="c05sw-b" cx="0.35" cy="0.3" r="0.85"><stop offset="0" stopColor="#FFF1B8" /><stop offset="0.4" stopColor="#FFD45A" /><stop offset="0.85" stopColor="#E9A90C" /><stop offset="1" stopColor="#A86F05" /></radialGradient>
      </defs>
      <rect x={-h * 0.07} y={cy - r - h * 0.16} width={h * 0.14} height={h * 0.12} rx={h * 0.02} fill="url(#c05sw-b)" stroke={OUT} strokeWidth={h * 0.025} />
      <rect x={-h * 0.11} y={cy - r - h * 0.21} width={h * 0.22} height={h * 0.07} rx={h * 0.03} fill="url(#c05sw-b)" stroke={OUT} strokeWidth={h * 0.025} />
      <g transform={`rotate(40 0 ${cy})`}><rect x={-h * 0.04} y={cy - r - h * 0.09} width={h * 0.08} height={h * 0.08} rx={h * 0.02} fill="url(#c05sw-b)" stroke={OUT} strokeWidth={h * 0.02} /></g>
      <circle cx={0} cy={cy} r={r} fill="url(#c05sw-b)" stroke={OUT} strokeWidth={h * 0.035} />
      <circle cx={0} cy={cy} r={r * 0.8} fill="#FFFDF6" stroke={OUT} strokeWidth={h * 0.02} />
      {Array.from({length: 12}, (_, i) => (
        <line key={i} x1={0} x2={0} y1={cy - r * 0.72} y2={cy - r * (i % 3 === 0 ? 0.56 : 0.64)} stroke={OUT} strokeWidth={h * (i % 3 === 0 ? 0.02 : 0.012)} transform={`rotate(${i * 30} 0 ${cy})`} strokeLinecap="round" />
      ))}
      <path d={`M${-r * 0.55} ${cy - r * 0.45} A${r * 0.75} ${r * 0.75} 0 0 1 ${r * 0.2} ${cy - r * 0.72}`} fill="none" stroke="#FFFFFF" strokeWidth={h * 0.025} strokeLinecap="round" opacity={0.7} />
      <g transform={`rotate(${ang} 0 ${cy})`}>
        <line x1={0} y1={cy + r * 0.12} x2={0} y2={cy - r * 0.66} stroke="#E23A4E" strokeWidth={h * 0.028} strokeLinecap="round" />
      </g>
      <circle cx={0} cy={cy} r={h * 0.035} fill="#E23A4E" stroke={OUT} strokeWidth={h * 0.012} />
    </g>
  );
};

/** tear-off calendar with BLANK pages (no numbers): a page tears off every `every` s from `from` */
const TearCal: React.FC<{t: number; x: number; y: number; s?: number; from: number; every?: number; id: string}> = ({t, x, y, s = 1, from, every = 0.55, id}) => {
  const n = t < from ? 0 : Math.floor((t - from) / every);
  const u = t < from ? -1 : (t - from) / every - n;
  const page = (k: string, extra?: React.ReactNode, tr = '', o = 1) => (
    <g key={k} transform={tr} opacity={o}>
      <rect x={-110} y={-80} width={220} height={190} rx={10} fill="#FFFDF6" stroke={OUT} strokeWidth={6} />
      {[-30, 10, 50].map((yy, i) => <rect key={i} x={-70} y={yy} width={i === 1 ? 100 : 140} height={18} rx={9} fill="#C9C3D8" />)}
      {extra}
    </g>
  );
  const fall = u >= 0 && u < 0.85 ? ease.in(u / 0.85) : -1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {page(`${id}-base`)}
      {fall >= 0 && page(`${id}-f`, null, `translate(${-60 * fall} ${260 * fall}) rotate(${-50 * fall} -110 -80)`, 1 - fall)}
      <rect x={-118} y={-130} width={236} height={62} rx={12} fill="#E23A4E" stroke={OUT} strokeWidth={6} />
      <rect x={-104} y={-122} width={150} height={10} rx={5} fill="#FFFFFF" opacity={0.45} />
      {[-60, 60].map((rx) => <rect key={rx} x={rx - 8} y={-150} width={16} height={44} rx={8} fill="#B9C0CC" stroke={OUT} strokeWidth={5} />)}
    </g>
  );
};

/** a pigeon (flat grey) — flaps when flying */
const Pigeon: React.FC<{x: number; y: number; s: number; t: number; fly: number}> = ({x, y, s, t, fly}) => {
  const flap = fly > 0 ? Math.sin(t * 38) : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={30} ry={18} fill="#9AA3B8" stroke={OUT} strokeWidth={5} />
      <circle cx={26} cy={-14} r={12} fill="#8A93A8" stroke={OUT} strokeWidth={5} />
      <path d="M36 -14 L46 -10 L36 -8 Z" fill="#F2A53A" stroke={OUT} strokeWidth={3} />
      <path d={`M-6 -6 Q-20 ${-40 * flap - 6} -44 ${-30 * flap - 8} Q-24 ${-8} -6 -2 Z`} fill="#B9C0CC" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-30 4 L-48 12 L-30 -6 Z" fill="#7D869C" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      {fly <= 0 && <path d="M-6 18 V28 M8 18 V28" stroke="#E07A4A" strokeWidth={4} />}
    </g>
  );
};

/** a Paris street lamp (dark iron) — foot at (x, y) */
const Lamp: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-22} y={-40} width={44} height={40} rx={6} fill="#1F2A2A" stroke={OUT} strokeWidth={5} />
    <rect x={-9} y={-560} width={18} height={530} fill="#253434" stroke={OUT} strokeWidth={5} />
    <rect x={-5} y={-540} width={5} height={480} fill="#FFFFFF" opacity={0.25} />
    <path d="M-34 -560 H34 L22 -640 H-22 Z" fill="#FFF3C4" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-40 -640 H40 L0 -680 Z" fill="#253434" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-40} y={-566} width={80} height={12} rx={4} fill="#253434" stroke={OUT} strokeWidth={4} />
  </g>
);

// ── S1 · 264.00 · "أنتويرب أخذت سنين تخطيط، بس في سرقة ثانية أخذت دقايق" ────────────────────────────────────────────
export const S1: React.FC<{t: number}> = ({t}) => {
  const whip = ease.inOut(clamp01((t - T.mins - 0.08) / 0.7));
  [0, 1, 2, 3].forEach((i) => cueSfx('tick', `c05-sw${i}`, t >= T.mins + 0.1 + i * 0.16 && t < T.mins + 0.4 + i * 0.16, 700, {at: T.mins + 0.1 + i * 0.16, hit: 0.02}));
  cueSfx('page', 'c05-cal', t >= T.plan && t < T.plan + 0.3, 1600, {at: T.plan, hit: 0.1});
  return (
    <g>
      <NightSky t={t} id="c05s1sky" />
      <GridFloor t={t} id="c05s1fl" />
      {/* RIGHT — the Antwerp file + the slow calendar = years of planning */}
      <CaseFile t={t} at={T.antw - 0.12} x={1340} y={470} w={700} h={480} rot={3} id="c05s1f" place="أنتويرب" year="2003" enter="pop"
        art={{src: EL('loose-diamonds'), ar: AR.diam, glow: '#9FE6FF'}} />
      <TearCal t={t} x={1640} y={720} s={0.95} from={T.plan - 0.1} every={0.62} id="c05cal" />
      <NPill text="سنين تخطيط" x={1340} y={905} size={56} kind="white" id="c05s1p" p={(t - T.plan) / 0.3} />
      {/* LEFT — another heist: «؟» → a stopwatch that whips round = minutes */}
      <MysteryTile t={t} at={T.tile} x={700} y={470} w={330} h={220} id="c05s1t" out={T.mins - 0.05} />
      {t >= T.mins - 0.05 && <RevealRing t={t} at={T.mins - 0.02} x={700} y={460} r={240} boom={false} />}
      <HeroObject t={t} at={T.mins - 0.02} draw={stopwatchArt(whip * 360)} ar={0.86} x={700} y={450} h={420} glow={GOLD} id="c05s1sw" />
      <NPill text="دقايق" x={700} y={760} size={64} kind="red" id="c05s1m" p={(t - T.mins - 0.15) / 0.3} />
    </g>
  );
};

// ── S2 · 268.46 · "في وضح النهار. وفي أشهر متحف في العالم. باريس" ─────────────────────────────────────────────────
const S2KEYS: CK[] = [[268.2, 0.47, 0.42, 1.08], [272.5, 0.4, 0.48, 1.16]];
export const S2: React.FC<{t: number}> = ({t}) => {
  const cam = plateCam(t, S2KEYS);
  const warm = ease.inOut(clamp01((t - T.wadh + 0.2) / 0.9));
  const [sx, sy] = cam.P(1820, 470);
  const pinAt = T.paris - 0.1;
  const [px, py] = cam.P(700, 250);
  const pdrop = t < pinAt ? -1 : ease.out(clamp01((t - pinAt) / 0.35));
  cueSfx('pop', 'c05-pin', t >= pinAt + 0.3 && t < pinAt + 0.6, px, {at: pinAt + 0.3, hit: 0.02});
  return (
    <g>
      <Plate t={t} src={MORNING} id="c05s2" v={cam.v} grade={0.65 * (1 - warm)} />
      {/* the morning sun flares in the corner as the night grade lifts */}
      <Glow x={sx} y={sy} r={520} color="#FFE3A0" o={0.75 * warm} id="s2sun" />
      <Glow x={sx} y={sy} r={160} color="#FFFFFF" o={0.8 * warm} id="s2sun2" />
      <PlateFx t={t} kind="rays" density={0.6} seed={2} />
      <PlateFx t={t} kind="dust" density={0.5} seed={4} />
      <Fade t={t} out={T.museum - 0.2}>
        <NPill text="في وضح النهار" x={1440} y={150} size={56} kind="white" id="c05s2a" p={(t - T.wadh) / 0.3} />
      </Fade>
      <NPill text="أشهر متحف في العالم" x={1360} y={150} size={58} kind="gold" id="c05s2b" p={(t - T.museum) / 0.3} />
      {pdrop >= 0 && (
        <g transform={`translate(${px} ${py - 220 * (1 - pdrop)})`} opacity={clamp01(pdrop * 3)}>
          <ellipse cx={0} cy={4} rx={26 * pdrop} ry={8 * pdrop} fill="#000" opacity={0.3} />
          <path d="M0 0 C-14 -26 -40 -44 -40 -74 A40 40 0 0 1 40 -74 C40 -44 14 -26 0 0 Z" fill={GOLD} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
          <circle cx={0} cy={-74} r={15} fill="#FFFDF6" stroke={OUT} strokeWidth={5} />
        </g>
      )}
      <NPill text="باريس" x={px} y={py - 150} size={56} kind="white" id="c05s2c" p={(t - T.paris - 0.1) / 0.3} />
    </g>
  );
};

// ── S3 · 272.50 · "19 أكتوبر 2025. يوم أحد، الصبح، والمتحف بالكاد بدأ يومه" ──────────────────────────────────────
const S3KEYS: CK[] = [[272.5, 0.4, 0.48, 1.16], [278.9, 0.33, 0.66, 1.32]];
export const S3: React.FC<{t: number}> = ({t}) => {
  const cam = plateCam(t, S3KEYS);
  const door = ease.out(clamp01((t - T.wakes) / 0.5));
  const [dx, dy] = cam.P(480, 630);
  cueSfx('toggle', 'c05-door', t >= T.wakes && t < T.wakes + 0.3, dx, {at: T.wakes, hit: 0.02});
  const pg = T.pigeon - 0.05;
  const fly = t < pg ? 0 : ease.out(clamp01((t - pg) / 1.1));
  cueSfx('swish', 'c05-pigeon', t >= pg && t < pg + 0.3, 900, {at: pg, hit: 0.1});
  const visitors: {role: 'man' | 'woman' | 'oldMan'; from: number; to: number; y: number; d: number; flip?: boolean}[] = [
    {role: 'woman', from: 100, to: 400, y: 850, d: 0},
    {role: 'man', from: -10, to: 300, y: 905, d: 0.25},
    {role: 'oldMan', from: 820, to: 600, y: 880, d: 0.1, flip: true},
  ];
  return (
    <g>
      <Plate t={t} src={MORNING} id="c05s3" v={cam.v} />
      <PlateFx t={t} kind="rays" density={0.5} seed={5} />
      <g transform={cam.tr}>
        {/* the museum wakes: the entrance lights up */}
        {door > 0 && <rect x={440} y={585} width={90} height={95} rx={8} fill="#FFE7A6" opacity={0.75 * door} />}
        {visitors.map((v, i) => {
          const at = T.wakes + v.d;
          if (t < at - 0.6) return null;
          const x = moveTo(t, at - 0.6, v.from, v.to, 5.5);
          return <StoryPerson key={i} x={x} y={v.y} s={0.34} t={t} role={v.role} rim="#FFFFFF" pose="walk" flip={v.flip} id={`c05s3v${i}`} />;
        })}
        {(() => {
          const [bx, by] = move(t, pg, [780, 960], [1180, 560], 1.1, ease.out);
          return <Pigeon x={bx} y={by - 40 * Math.sin(fly * Math.PI)} s={0.9} t={t} fly={fly} />;
        })()}
      </g>
      <Glow x={dx} y={dy} r={150 * door} color="#FFE08A" o={0.55 * door} id="s3door" />
      <PlateFx t={t} kind="dust" density={0.5} seed={6} />
      <Fade t={t} out={T.sobh - 0.15}>
        <NPill text="19 أكتوبر" x={1600} y={110} size={52} kind="gold" id="c05s3d" p={(t - T.oct) / 0.3} />
      </Fade>
      <YearBadge t={t} at={T.y2025} year={2025} x={1600} y={300} id="c05s3y" />
      <NPill text="يوم أحد · الصبح" x={1600} y={470} size={52} kind="white" id="c05s3s" p={(t - T.sobh) / 0.3} />
    </g>
  );
};

// ── S4 · 278.74 · "شاحنة نقل أثاث توقف تحت شبّاك من شبابيك متحف اللوفر عليها سلّم يطلع لفوق" ─────────────────────
// plate base coords: target window (arched) x 690–800, y 400–590; road y ≈ 1000
const S4KEYS: CK[] = [[278.74, 0.47, 0.8, 1.3], [282.6, 0.44, 0.76, 1.36], [284.5, 0.41, 0.6, 1.42]];
const TRUCK = {x: 1000, y: 1000, s: 0.6, to: {x: 748, y: 592}};
export const S4: React.FC<{t: number}> = ({t}) => {
  const cam = plateCam(t, S4KEYS);
  const wo = ease.out(clamp01((t - T.window) / 0.45));
  const [lx, ly] = cam.P(905, 470);
  cueSfx('sparkle', 'c05-window', t >= T.window && t < T.window + 0.3, lx, {at: T.window, hit: 0.1});
  cueSfx('thump', 'c05-clank', t >= T.up && t < T.up + 0.3, lx, {at: T.up, hit: 0.02});
  const arch = 'M690 590 V455 A55 55 0 0 1 800 455 V590 Z';
  return (
    <g>
      <Plate t={t} src={MORNING} id="c05s4" v={cam.v} />
      <PlateFx t={t} kind="rays" density={0.5} seed={7} />
      <g transform={cam.tr}>
        {wo > 0 && (
          <g>
            <path d={arch} fill="#FFE7A6" opacity={0.25 * wo} />
            <path d={arch} fill="none" stroke={GOLD} strokeWidth={16} opacity={0.35 * wo} strokeLinejoin="round" />
            <path d={arch} fill="none" stroke={GOLD} strokeWidth={7} strokeLinejoin="round" pathLength={1} strokeDasharray={`${wo} 1`} />
          </g>
        )}
        <LadderTruck t={t} id="c05s4t" x={TRUCK.x} y={TRUCK.y} s={TRUCK.s} flip from={-700} arriveAt={T.truck} arriveDur={T.brake - T.truck}
          extendAt={T.ladder} extendDur={T.up - T.ladder + 0.02} to={TRUCK.to} workers={0} />
        <Lamp x={235} y={1085} s={0.95} />
      </g>
      <Glow x={lx - 160} y={ly} r={220} color="#FFE08A" o={0.35 * wo} id="s4win" />
      <PlateFx t={t} kind="dust" density={0.45} seed={8} />
      <NPill text="اللوفر" x={lx + 40} y={ly} size={60} kind="gold" id="c05s4l" p={(t - T.louvre) / 0.3} />
    </g>
  );
};

// ── code façade world (S5 + the ride of S6: no painted plate) — a close-up of the louvre-morning plate in code ──────
// world coords, x −700…2600, y −500…1300; sandstone, carved cornice, arched windows, stone balustrade, cobbles, leaves
const FW = {x: 1150, y: 1010, s: 1, to: {x: 760, y: 345}};
const WINX = [-620, -160, 300, 760, 1220, 1680, 2140, 2600];
const LEAF_C = ['#E9A23B', '#D9772A', '#F2C14E', '#C9622A'];
const FacadeWorld: React.FC<{t: number; glass?: number}> = ({t, glass = 0}) => {
  const arch = (wx: number, r: number, top: number, bot: number) => `M${wx - r} ${bot} V${top} A${r} ${r} 0 0 1 ${wx + r} ${top} V${bot} Z`;
  return (
    <g>
      <defs>
        <linearGradient id="c05fw-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9CCFEF" /><stop offset="1" stopColor="#FCE2AE" /></linearGradient>
        <linearGradient id="c05fw-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#EED9AE" /><stop offset="0.55" stopColor="#E0C391" /><stop offset="1" stopColor="#C8A672" /></linearGradient>
        <linearGradient id="c05fw-pil" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#F6E6C4" /><stop offset="0.55" stopColor="#E7CF9F" /><stop offset="1" stopColor="#B99462" /></linearGradient>
        <linearGradient id="c05fw-rev" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#A88456" /><stop offset="1" stopColor="#D6B886" /></linearGradient>
        <linearGradient id="c05fw-gl" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#BFE3F6" /><stop offset="0.45" stopColor="#6E9FC9" /><stop offset="1" stopColor="#36557E" /></linearGradient>
        <radialGradient id="c05fw-in" cx="0.5" cy="0.6" r="0.7"><stop offset="0" stopColor="#FFE7A6" /><stop offset="1" stopColor="#E9A23B" stopOpacity={0.6} /></radialGradient>
        <linearGradient id="c05fw-road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B9A98E" /><stop offset="1" stopColor="#8C7C66" /></linearGradient>
        <linearGradient id="c05fw-sun" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE6A8" stopOpacity={0.55} /><stop offset="0.55" stopColor="#FFE6A8" stopOpacity={0} /></linearGradient>
        <linearGradient id="c05fw-shd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6B4E2C" stopOpacity={0.45} /><stop offset="1" stopColor="#6B4E2C" stopOpacity={0} /></linearGradient>
      </defs>
      <rect x={-900} y={-900} width={3800} height={2400} fill="url(#c05fw-sky)" />
      {/* slate mansard roof */}
      <path d="M-900 -360 L-860 -520 H2860 L2900 -360 Z" fill="#56607C" stroke={OUT} strokeWidth={7} />
      {Array.from({length: 40}, (_, i) => <line key={i} x1={-880 + i * 100} x2={-870 + i * 100} y1={-510} y2={-365} stroke="#6E7896" strokeWidth={4} />)}
      <path d="M-860 -515 H2860" stroke="#8C97B5" strokeWidth={8} />
      {/* the sandstone wall + ashlar joints */}
      <rect x={-900} y={-360} width={3800} height={1120} fill="url(#c05fw-wall)" stroke={OUT} strokeWidth={6} />
      {Array.from({length: 24}, (_, r) => {
        const yy = -300 + r * 46;
        return (
          <g key={r}>
            <line x1={-900} x2={2900} y1={yy} y2={yy} stroke="#A9865A" strokeWidth={3} opacity={yy > 380 ? 0.85 : 0.35} />
            {Array.from({length: 24}, (_, c) => <line key={c} x1={-900 + c * 170 + (r % 2) * 85} x2={-900 + c * 170 + (r % 2) * 85} y1={yy} y2={yy + 46} stroke="#A9865A" strokeWidth={3} opacity={yy > 380 ? 0.6 : 0.25} />)}
          </g>
        );
      })}
      {/* carved cornice: dentils, a deep overhang with its shadow, a lit top edge */}
      <rect x={-900} y={-372} width={3800} height={50} fill="#E9D3A6" stroke={OUT} strokeWidth={6} />
      <rect x={-900} y={-376} width={3800} height={10} fill="#FFF4D6" />
      <rect x={-900} y={-322} width={3800} height={26} fill="#D2B482" stroke={OUT} strokeWidth={4} />
      {Array.from({length: 120}, (_, i) => <rect key={i} x={-900 + i * 32} y={-296} width={18} height={22} fill="#E5CB98" stroke="#9C7A4C" strokeWidth={2} />)}
      <rect x={-900} y={-274} width={3800} height={60} fill="url(#c05fw-shd)" />
      {/* garlands band */}
      {WINX.map((wx, i) => <path key={i} d={`M${wx - 110} -235 Q${wx} -175 ${wx + 110} -235`} fill="none" stroke="#B99462" strokeWidth={10} strokeLinecap="round" />)}
      {/* pilasters (paired), capitals and bases */}
      {WINX.map((wx, i) => (
        <g key={i}>
          {[0, 1].map((k) => {
            const px = wx + 170 + k * 70;
            return (
              <g key={k}>
                <rect x={px} y={-200} width={56} height={590} fill="url(#c05fw-pil)" stroke={OUT} strokeWidth={5} />
                {[0, 1, 2].map((f) => <line key={f} x1={px + 14 + f * 14} x2={px + 14 + f * 14} y1={-170} y2={360} stroke="#B99462" strokeWidth={3} />)}
                <path d={`M${px - 10} -200 H${px + 66} L${px + 58} -228 H${px - 2} Z`} fill="#EAD4A6" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
                <circle cx={px + 2} cy={-212} r={9} fill="#D9BC88" stroke={OUT} strokeWidth={3} />
                <circle cx={px + 54} cy={-212} r={9} fill="#D9BC88" stroke={OUT} strokeWidth={3} />
                <rect x={px - 8} y={380} width={72} height={20} fill="#D2B482" stroke={OUT} strokeWidth={4} />
              </g>
            );
          })}
        </g>
      ))}
      {/* the tall arched windows: carved surround, deep reveal, glass with sky reflections, gold-lit frames */}
      {WINX.map((wx, i) => {
        const target = wx === FW.to.x;
        return (
          <g key={i}>
            <path d={arch(wx, 132, -40, 352)} fill="#DCC08E" stroke={OUT} strokeWidth={6} />
            {Array.from({length: 9}, (_, k) => {
              const a = Math.PI + (k / 8) * Math.PI;
              return <line key={k} x1={wx + Math.cos(a) * 108} y1={-40 + Math.sin(a) * 108} x2={wx + Math.cos(a) * 132} y2={-40 + Math.sin(a) * 132} stroke="#A9865A" strokeWidth={3} />;
            })}
            <path d={arch(wx, 108, -40, 340)} fill="url(#c05fw-rev)" stroke={OUT} strokeWidth={5} />
            <path d={arch(wx, 92, -34, 332)} fill="url(#c05fw-gl)" stroke="#E9B949" strokeWidth={6} />
            {target && glass > 0 && <path d={arch(wx, 92, -34, 332)} fill="url(#c05fw-in)" opacity={glass} />}
            {/* reflections */}
            <path d={`M${wx - 80} 300 L${wx - 30} -60 L${wx - 4} -60 L${wx - 54} 300 Z`} fill="#FFFFFF" opacity={0.28} />
            <path d={`M${wx + 20} 300 L${wx + 56} 40 L${wx + 66} 40 L${wx + 30} 300 Z`} fill="#FFFFFF" opacity={0.18} />
            {/* iron mullions with a gold line */}
            <path d={`M${wx} -126 V332 M${wx - 92} 60 H${wx + 92} M${wx - 92} 200 H${wx + 92}`} stroke="#2C2A33" strokeWidth={9} />
            <path d={`M${wx} -126 V332 M${wx - 92} 60 H${wx + 92} M${wx - 92} 200 H${wx + 92}`} stroke="#E9B949" strokeWidth={3} />
            {/* keystone + cartouche */}
            <path d={`M${wx - 24} -176 H${wx + 24} L${wx + 16} -122 H${wx - 16} Z`} fill="#F0DDB4" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <ellipse cx={wx} cy={-198} rx={34} ry={16} fill="#E5CB98" stroke={OUT} strokeWidth={4} />
            {/* sill on brackets */}
            <rect x={wx - 128} y={340} width={256} height={24} rx={4} fill="#EBD5A8" stroke={OUT} strokeWidth={5} />
            <rect x={wx - 128} y={340} width={256} height={6} fill="#FFF4D6" />
            {[-90, 90].map((b) => <path key={b} d={`M${wx + b - 14} 364 H${wx + b + 14} L${wx + b + 6} 392 H${wx + b - 6} Z`} fill="#D2B482" stroke={OUT} strokeWidth={4} />)}
            {/* ground floor: rusticated arch door */}
            <path d={arch(wx, 78, 520, 700)} fill="#C9A672" stroke={OUT} strokeWidth={5} />
            <path d={arch(wx, 60, 520, 700)} fill="#3E4258" stroke={OUT} strokeWidth={5} />
            <path d={`M${wx - 40} 690 V540`} stroke="#5A6078" strokeWidth={6} />
          </g>
        );
      })}
      {/* ground-floor rustication grooves */}
      <rect x={-900} y={400} width={3800} height={18} fill="#D2B482" stroke={OUT} strokeWidth={4} />
      {Array.from({length: 6}, (_, i) => <rect key={i} x={-900} y={440 + i * 44} width={3800} height={6} fill="#9C7A4C" opacity={0.55} />)}
      {/* stone balustrade */}
      <rect x={-900} y={650} width={3800} height={22} fill="#EBD5A8" stroke={OUT} strokeWidth={5} />
      <rect x={-900} y={650} width={3800} height={6} fill="#FFF4D6" />
      {Array.from({length: 88}, (_, i) => {
        const bx = -880 + i * 44;
        return <path key={i} d={`M${bx - 13} 746 Q${bx - 21} 724 ${bx - 7} 706 Q${bx - 18} 688 ${bx - 10} 672 H${bx + 10} Q${bx + 18} 688 ${bx + 7} 706 Q${bx + 21} 724 ${bx + 13} 746 Z`} fill="#E2C795" stroke="#7E6040" strokeWidth={3} />;
      })}
      <rect x={-900} y={744} width={3800} height={20} fill="#D2B482" stroke={OUT} strokeWidth={5} />
      {/* cobbled road */}
      <rect x={-900} y={762} width={3800} height={760} fill="url(#c05fw-road)" stroke={OUT} strokeWidth={5} />
      {Array.from({length: 11}, (_, r) => {
        const hh = 22 + r * 7, yy = 772 + r * 26 + r * r * 3.6, ww = 70 + r * 12;
        return Array.from({length: 46}, (_, c) => (
          <g key={`${r}-${c}`}>
            <rect x={-900 + c * (ww + 8) + (r % 2) * ww * 0.5} y={yy} width={ww} height={hh} rx={hh * 0.4} fill="#AE9E84" stroke="#7A6B57" strokeWidth={3} />
            <rect x={-892 + c * (ww + 8) + (r % 2) * ww * 0.5} y={yy + 3} width={ww * 0.45} height={4} rx={2} fill="#FFFFFF" opacity={0.3} />
          </g>
        ));
      })}
      {/* soft morning light from the top right + falling shade at the wall foot */}
      <rect x={-900} y={-900} width={3800} height={2400} fill="url(#c05fw-sun)" />
      <rect x={-900} y={762} width={3800} height={40} fill="#5A4630" opacity={0.18} />
      <Lamp x={1880} y={1040} s={1.3} />
      {/* autumn leaves drifting */}
      {Array.from({length: 14}, (_, i) => {
        const sp = 40 + rand(i * 3) * 50, ph = rand(i * 7) * 1600;
        const yy = ((ph + t * sp) % 1800) - 500;
        const xx = -500 + rand(i * 11) * 2900 + Math.sin(t * 1.3 + i) * 50 - t * 12;
        const xr = ((xx % 3100) + 3100) % 3100 - 600;
        return (
          <g key={i} transform={`translate(${xr} ${yy}) rotate(${t * 90 * (i % 2 ? 1 : -1) + i * 40}) scale(${0.8 + rand(i) * 0.7})`}>
            <path d="M0 -16 Q14 -4 0 16 Q-14 -4 0 -16 Z" fill={LEAF_C[i % 4]} stroke={OUT} strokeWidth={3} />
            <line x1={0} y1={-12} x2={0} y2={14} stroke="#8A4A1A" strokeWidth={2} />
          </g>
        );
      })}
    </g>
  );
};

// ── S5 · 284.68 · "ورجال لابسين لبس عمّال، واللي يشوفهم من بعيد يقول: عادي، صيانة" ───────────────────────────────────
export const S5: React.FC<{t: number}> = ({t}) => {
  const [cx, cy, z] = keyed(t, [[284.4, 1020, 760, 1.6], [T.pull, 1000, 730, 1.5], [T.pull + 1.0, 1000, 470, 0.86]]);
  const [plx, ply] = platformAt(FW.x, FW.y, FW.s, FW.to, 0.06);
  const ws = 0.36;
  cueSfx('swish', 'c05-hop', t >= T.plat && t < T.plat + 0.3, 960, {at: T.plat, hit: 0.15});
  const worker = (k: number) => {
    const out = T.men + k * 0.18;
    if (t < out) return null;
    const groundX = moveTo(t, out, 1360, 1080 - k * 70, 0.75);
    const hopAt = T.plat + k * 0.14;
    if (t < hopAt) return <Worker key={k} x={groundX} y={FW.y + 6} s={ws} t={t} pose="walk" flip id={`c05s5w${k}`} />;
    const u = ease.inOut(clamp01((t - hopAt) / 0.5));
    const tx = plx + (k ? 30 : -32), ty = ply - 6;
    const x = lerp(1080 - k * 70, tx, u), y = lerp(FW.y + 6, ty, u) - 90 * Math.sin(u * Math.PI);
    return <Worker key={k} x={x} y={y} s={ws} t={t} pose={u < 1 ? 'up' : k ? 'hold' : 'point'} flip={k === 0} id={`c05s5w${k}`} />;
  };
  // the passer-by walks into the foreground (screen coords), glances up
  const pb = T.pull + 0.1;
  const pbx = t < pb ? 2300 : moveTo(t, pb, 2300, 1640, 1.1, ease.out);
  return (
    <g>
      <g transform={wcam(cx, cy, z)}>
        <FacadeWorld t={t} />
        <LadderTruck t={t} id="c05s5t" x={FW.x} y={FW.y} s={FW.s} flip extendAt={200} to={FW.to} workers={0} />
        {worker(0)}
        {worker(1)}
        {t >= T.plat + 0.5 && <PlatRail x={plx} y={ply} s={FW.s} />}
      </g>
      <NPill text="لبس عمّال" x={420} y={860} size={56} kind="white" id="c05s5p" p={(t - T.workers) / 0.3} />
      {t >= pb && <StoryPerson x={pbx} y={1290} s={1.45} t={t} role="man" rim={CYAN} pose={t < pb + 1.1 ? 'walk' : 'idle'} flip id="c05s5pb" />}
      <Bubble t={t} at={T.aadi} lines={['عادي، صيانة']} x={1320} y={330} tx={1560} ty={640} size={64} />
      <Pop t={t} at={T.siyana} x={1600} y={260}><Mark kind="check" x={0} y={0} r={40} /></Pop>
    </g>
  );
};

// ── S6 · 289.52 · "السلّم طلع للدور الأول، للقاعة اللي فيها مجوهرات تاج فرنسا" ──────────────────────────────────────
// gallery plate base coords: cases L (280,650) (497,645) (680,650) · R (1650,650) (1423,645) (1235,650) · centre window (965,550)
const CASES: [number, number, number][] = [[280, 655, 95], [497, 645, 62], [680, 650, 40], [1650, 655, 95], [1423, 645, 62], [1235, 650, 40]];
export const S6: React.FC<{t: number}> = ({t}) => {
  const ru = moveTo(t, T.ride, 0.06, 0.9, 1.4);
  const [plx, ply] = platformAt(FW.x, FW.y, FW.s, FW.to, ru);
  // camera rides with the platform, then pushes THROUGH the window
  const push = ease.in(clamp01((t - T.hall + 0.05) / 0.5));
  const z = lerp(1.6, 7.5, push);
  const fx = lerp(plx - 40, FW.to.x, push), fy = lerp(ply - 140, 120, push);
  const inside = ease.inOut(clamp01((t - T.hall - 0.25) / 0.3));
  const gcam = plateCam(t, [[T.hall + 0.2, 0.5, 0.55, 1.5], [T.hall + 1.1, 0.5, 0.56, 1.16], [T.crownP + 1.2, 0.5, 0.58, 1.22]]);
  const glow = ease.out(clamp01((t - T.jewels) / 0.4));
  cueSfx('whoosh', 'c05-through', t >= T.hall && t < T.hall + 0.3, 960, {at: T.hall, hit: 0.35});
  cueSfx('sparkle', 'c05-cases', t >= T.jewels && t < T.jewels + 0.3, 960, {at: T.jewels, hit: 0.1});
  return (
    <g>
      {inside < 1 && (
        <g transform={wcam(fx, fy, z)}>
          <FacadeWorld t={t} glass={0.6 * push} />
          <LadderTruck t={t} id="c05s6t" x={FW.x} y={FW.y} s={FW.s} flip extendAt={200} to={FW.to} rideAt={T.ride} rideDur={1.4} workers={0} />
          <Worker x={plx - 32} y={ply - 6} s={0.36} t={t} pose="point" flip id="c05s6w0" />
          <Worker x={plx + 30} y={ply - 6} s={0.36} t={t} pose="hold" id="c05s6w1" />
          <PlatRail x={plx} y={ply} s={FW.s} />
        </g>
      )}
      {inside > 0 && (
        <g opacity={inside}>
          <Plate t={t} src={GALLERY} id="c05s6g" v={gcam.v} />
          {CASES.map(([x, y, r], i) => {
            const [sx, sy] = gcam.P(x, y);
            return <Glow key={i} x={sx} y={sy} r={r * 2.2 * gcam.s} color="#BFF0FF" o={0.85 * glow * (0.85 + 0.15 * Math.sin(t * 4 + i))} id={`s6c${i}`} />;
          })}
          <PlateFx t={t} kind="dust" density={0.6} seed={9} />
          <NPill text="مجوهرات تاج فرنسا" x={960} y={175} size={60} kind="gold" id="c05s6j" p={(t - T.crownP) / 0.3} />
        </g>
      )}
      <Fade t={t} out={T.hall - 0.1}>
        <NPill text="الدور الأول" x={1440} y={190} size={56} kind="white" id="c05s6f" p={(t - T.first) / 0.3} />
      </Fade>
    </g>
  );
};

// ── gilded hall (code; S7 has no painted plate) — the louvre-gallery look: a deep gilded arcade, painted ceiling band,
// chandeliers, marble floor with reflections. Far layer (the vanishing hall) + near layer (big arches, the break-in window).
const VP = {x: 1160, y: 560}; // vanishing point (the far window)
const GildedHall: React.FC<{t: number; open: number}> = ({t, open}) => {
  const side = (x0: number, x1: number, k: number) => lerp(x0, x1, k);
  // side-wall arches in perspective (left wall: x 470→VP, right wall: x 1920→VP)
  const farArch = (wallX: number, k: number, dir: number, i: number) => {
    const x = side(wallX, VP.x - dir * 180, k), sc = 1 - k * 0.8;
    const top = lerp(170, 420, k), bot = lerp(860, 690, k), w = 150 * sc;
    return (
      <g key={`${dir}-${i}`}>
        <path d={`M${x - w} ${bot} V${top + w} A${w} ${w} 0 0 1 ${x + w} ${top + w} V${bot} Z`} fill="#F0C55A" stroke={OUT} strokeWidth={Math.max(2, 5 * sc)} />
        <path d={`M${x - w * 0.78} ${bot} V${top + w} A${w * 0.78} ${w * 0.78} 0 0 1 ${x + w * 0.78} ${top + w} V${bot} Z`} fill={i % 2 ? '#2F3F8C' : '#9A2A3A'} stroke={OUT} strokeWidth={Math.max(2, 4 * sc)} />
        <rect x={x - w * 0.42} y={top + w * 1.1} width={w * 0.84} height={(bot - top) * 0.36} fill="#E9B949" stroke={OUT} strokeWidth={Math.max(1.5, 3 * sc)} opacity={0.9} />
      </g>
    );
  };
  return (
    <g>
      <defs>
        <linearGradient id="c05gh-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F3CF6A" /><stop offset="1" stopColor="#B07A1E" /></linearGradient>
        <linearGradient id="c05gh-side" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#C99230" /><stop offset="1" stopColor="#F2CC66" /></linearGradient>
        <linearGradient id="c05gh-f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F7EAD2" /><stop offset="1" stopColor="#D9C29C" /></linearGradient>
        <linearGradient id="c05gh-ceil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FA6D6" /><stop offset="0.6" stopColor="#F2C9A8" /><stop offset="1" stopColor="#F7E2B8" /></linearGradient>
        <linearGradient id="c05gh-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CFEAFB" /><stop offset="1" stopColor="#86B9DE" /></linearGradient>
        <linearGradient id="c05gh-refl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF6DE" stopOpacity={0.9} /><stop offset="1" stopColor="#FFF6DE" stopOpacity={0} /></linearGradient>
        <radialGradient id="c05gh-far" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFFBEA" /><stop offset="1" stopColor="#FFE6A8" stopOpacity={0} /></radialGradient>
        <linearGradient id="c05gh-cur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7A1E2A" /><stop offset="0.5" stopColor="#B3343F" /><stop offset="1" stopColor="#6A1824" /></linearGradient>
      </defs>
      {/* back wall + far window */}
      <rect x={-200} y={-200} width={2320} height={1100} fill="url(#c05gh-w)" />
      <path d={`M${VP.x - 120} 700 V470 A120 120 0 0 1 ${VP.x + 120} 470 V700 Z`} fill="#FFFBEA" stroke={OUT} strokeWidth={5} />
      <path d={`M${VP.x} 350 V700 M${VP.x - 120} 540 H${VP.x + 120}`} stroke="#E9B949" strokeWidth={5} />
      <circle cx={VP.x} cy={560} r={260} fill="url(#c05gh-far)" />
      {/* side walls receding */}
      <path d={`M470 -200 L${VP.x - 200} 330 V720 L470 1000 Z`} fill="url(#c05gh-side)" stroke={OUT} strokeWidth={5} />
      <path d={`M2120 -200 L${VP.x + 200} 330 V720 L2120 1000 Z`} fill="url(#c05gh-side)" stroke={OUT} strokeWidth={5} />
      {[0.72, 0.5, 0.25].map((k, i) => farArch(560, k, 1, i))}
      {[0.72, 0.5, 0.25].map((k, i) => farArch(1960, k, -1, i + 1))}
      {/* painted ceiling band with gold coffers */}
      <path d={`M-200 -200 H2120 L${VP.x + 200} 330 H${VP.x - 200} Z`} fill="url(#c05gh-ceil)" stroke={OUT} strokeWidth={6} />
      {[[700, 90, 300], [1180, 130, 260], [1640, 90, 300]].map(([x, y, w], i) => (
        <g key={i}>
          <rect x={x - w / 2} y={y - 50} width={w} height={100} rx={14} fill="#E9C9A4" stroke="#D7A93A" strokeWidth={10} />
          <path d={`M${x - w / 2 + 20} ${y + 20} Q${x - 30} ${y - 40} ${x + w / 2 - 20} ${y + 10}`} fill="none" stroke="#8FB3DD" strokeWidth={22} strokeLinecap="round" opacity={0.8} />
          <circle cx={x + 30} cy={y} r={18} fill="#F2B6A0" />
        </g>
      ))}
      <path d={`M-200 230 H${VP.x - 200}`} stroke="#F0C55A" strokeWidth={0} />
      <rect x={-200} y={196} width={2320} height={34} fill="#F0C55A" stroke={OUT} strokeWidth={5} />
      {Array.from({length: 46}, (_, i) => <rect key={i} x={-200 + i * 52} y={204} width={26} height={18} fill="#C99230" />)}
      {/* chandeliers + warm glow */}
      {[[820, 0.95], [1480, 0.8]].map(([cx, s], i) => {
        const sw = Math.sin(t * 1.1 + i) * 2;
        return (
          <g key={i} transform={`translate(${cx} 230) rotate(${sw}) scale(${s})`}>
            <Glow x={0} y={150} r={260} color="#FFE7A6" o={0.75} id={`ghc${i}`} />
            <line x1={0} y1={0} x2={0} y2={80} stroke="#8A6A2A" strokeWidth={6} />
            <path d="M-110 150 Q0 230 110 150 Q60 120 0 80 Q-60 120 -110 150 Z" fill="#F7E2A0" stroke="#B08A3A" strokeWidth={5} />
            {Array.from({length: 9}, (_, k) => <path key={k} d={`M${-100 + k * 25} 150 l-7 26 l7 12 l7 -12 Z`} fill="#E8F6FF" stroke="#9FC8E6" strokeWidth={2} />)}
            {[-90, -45, 0, 45, 90].map((x) => <g key={x}><rect x={x - 5} y={112} width={10} height={24} fill="#FFFDF6" /><ellipse cx={x} cy={106} rx={7} ry={11} fill="#FFD45A" /></g>)}
          </g>
        );
      })}
      {/* marble floor + reflections */}
      <path d={`M-200 1000 L470 1000 L${VP.x - 200} 720 H${VP.x + 200} L2120 1000 V1300 H-200 Z`} fill="url(#c05gh-f)" />
      <rect x={-200} y={1000} width={2320} height={300} fill="url(#c05gh-f)" />
      <path d={`M-200 1000 L470 1000 L${VP.x - 200} 720 H${VP.x + 200} L2120 1000`} fill="none" stroke={OUT} strokeWidth={5} />
      <path d={`M${VP.x - 90} 720 L${VP.x - 260} 1090 H${VP.x + 260} L${VP.x + 90} 720 Z`} fill="url(#c05gh-refl)" opacity={0.7} />
      <ellipse cx={VP.x} cy={880} rx={420} ry={55} fill="none" stroke="#D7A93A" strokeWidth={8} opacity={0.65} />
      <ellipse cx={VP.x} cy={880} rx={300} ry={36} fill="none" stroke="#D7A93A" strokeWidth={4} opacity={0.5} />
      {[0.15, 0.35, 0.6].map((k, i) => <path key={i} d={`M${lerp(470, VP.x - 200, k)} ${lerp(1000, 720, k)} H${lerp(2120, VP.x + 200, k)}`} stroke="#D9C29C" strokeWidth={3} opacity={0.6} />)}
      {/* NEAR layer: a big gilded arch on the left holding the break-in window (curtains), a pillar on the right */}
      <path d="M-200 -200 H560 V1080 H-200 Z" fill="#B07A1E" />
      <rect x={-200} y={-200} width={70} height={1300} fill="#F0C55A" stroke={OUT} strokeWidth={6} />
      <rect x={490} y={-200} width={80} height={1300} fill="url(#c05gh-side)" stroke={OUT} strokeWidth={6} />
      <rect x={502} y={-200} width={14} height={1300} fill="#FFF3C4" opacity={0.5} />
      <path d="M-130 1080 V200 A345 345 0 0 1 490 200 V1080" fill="none" stroke="#F0C55A" strokeWidth={36} />
      <path d="M-130 1080 V200 A345 345 0 0 1 490 200 V1080" fill="none" stroke={OUT} strokeWidth={6} />
      <path d="M100 780 V300 A175 175 0 0 1 450 300 V780 Z" fill="#E9C46A" stroke={OUT} strokeWidth={8} />
      <path d="M120 760 V302 A155 155 0 0 1 430 302 V760 Z" fill="url(#c05gh-s)" stroke={OUT} strokeWidth={6} />
      {open < 1 && (
        <g opacity={1 - open}>
          <path d="M275 150 V760 M120 470 H430" stroke="#F4ECDA" strokeWidth={10} />
          <path d="M175 720 L275 330" stroke="#FFFFFF" strokeWidth={18} opacity={0.4} strokeLinecap="round" />
          <path d="M330 720 L390 470" stroke="#FFFFFF" strokeWidth={10} opacity={0.3} strokeLinecap="round" />
        </g>
      )}
      <path d="M-130 200 Q-40 520 -10 1000 H-130 Z" fill="url(#c05gh-cur)" stroke={OUT} strokeWidth={5} />
      <path d="M490 200 Q510 520 540 1000 H490 Z" fill="url(#c05gh-cur)" stroke={OUT} strokeWidth={5} />
      <rect x={-200} y={820} width={760} height={260} fill="url(#c05gh-f)" stroke={OUT} strokeWidth={5} />
      <path d="M1830 -200 H2120 V1080 H1830 Z" fill="url(#c05gh-side)" stroke={OUT} strokeWidth={6} />
      <rect x={1852} y={-200} width={16} height={1300} fill="#FFF3C4" opacity={0.5} />
      <PlateFx t={t} kind="dust" density={0.6} seed={11} />
    </g>
  );
};

/** a glass showcase (art) that SMASHES at `at`: glass highlight, cracks just before, the glass blows out in big shards */
const Showcase: React.FC<{t: number; x: number; y: number; h: number; at: number; id: string; children?: React.ReactNode; taken?: number}> = ({t, x, y, h, at, id, children, taken = 1}) => {
  const w = h * AR.show;
  const broke = t >= at;
  const u = broke ? clamp01((t - at) / 0.8) : 0;
  const glassTop = y - h / 2 + h * 0.02, glassBot = y - h / 2 + h * 0.46;
  const gL = x - w * 0.36, gR = x + w * 0.4;
  const crack = clamp01((t - at + 0.14) / 0.12);
  const sweep = ((t * 0.5 + x * 0.001) % 1.4) - 0.2;
  cueSfx('tick', `c05-crack-${id}`, t >= at - 0.14 && t < at + 0.1, x, {at: at - 0.14, hit: 0.02, gain: 0.6});
  return (
    <g>
      <ellipse cx={x} cy={y + h / 2 - 8} rx={w * 0.6} ry={22} fill="#000" opacity={0.3} />
      <ellipse cx={x} cy={y + h / 2 + 30} rx={w * 0.45} ry={60} fill="#E9B949" opacity={0.18} />
      {!broke ? (
        <g>
          <Art name="glass-showcase" x={x} y={y} h={h} ar={AR.show} />
          {taken > 0 && <g opacity={taken}>{children}</g>}
          {/* real glass: a moving highlight band + edge glints */}
          <defs><clipPath id={`c05scg-${id}`}><rect x={gL} y={glassTop} width={gR - gL} height={glassBot - glassTop} /></clipPath></defs>
          <g clipPath={`url(#c05scg-${id})`}>
            <path d={`M${lerp(gL - 80, gR + 80, sweep)} ${glassBot} l60 0 l80 ${-(glassBot - glassTop)} l-60 0 Z`} fill="#FFFFFF" opacity={0.35} />
          </g>
          <path d={`M${gL + 10} ${glassTop + 14} V${glassBot - 10}`} stroke="#FFFFFF" strokeWidth={6} opacity={0.6} strokeLinecap="round" />
          {crack > 0 && (
            <g stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={crack} strokeLinecap="round">
              {Array.from({length: 7}, (_, i) => {
                const a = (i / 7) * Math.PI * 2 + 0.3, cx = x - w * 0.05, cy = (glassTop + glassBot) / 2, r = 70 + 50 * rand(i + at);
                return <path key={i} d={`M${cx} ${cy} L${cx + Math.cos(a) * r * 0.5 + 8} ${cy + Math.sin(a) * r * 0.5} L${cx + Math.cos(a) * r * crack} ${cy + Math.sin(a) * r * crack}`} />;
              })}
            </g>
          )}
        </g>
      ) : (
        <g>
          <defs><clipPath id={`c05sc-${id}`}><rect x={x - w} y={glassBot} width={w * 2} height={h} /></clipPath></defs>
          <g clipPath={`url(#c05sc-${id})`}><Art name="glass-showcase" x={x} y={y} h={h} ar={AR.show} /></g>
          {taken > 0 && <g opacity={taken}>{children}</g>}
          <path d={`M${gL} ${glassBot} l${w * 0.07} ${-h * 0.14} l${w * 0.05} ${h * 0.08} l${w * 0.06} ${-h * 0.06} l${w * 0.03} ${h * 0.12} Z M${gR} ${glassBot} l${-w * 0.06} ${-h * 0.17} l${-w * 0.07} ${h * 0.1} l${-w * 0.04} ${-h * 0.04} l${-w * 0.02} ${h * 0.11} Z`}
            fill="#CFEFFF" fillOpacity={0.55} stroke="#FFFFFF" strokeWidth={5} strokeLinejoin="round" />
        </g>
      )}
      {broke && u < 1 && Array.from({length: 20}, (_, i) => {
        const a = -Math.PI * (0.05 + 0.9 * rand(i * 3 + at));
        const d = (180 + 340 * rand(i * 7 + at)) * ease.out(u);
        const sx = x + Math.cos(a) * d, sy = (glassTop + glassBot) / 2 + Math.sin(a) * d * 0.7 + 520 * u * u;
        const r = 16 + 30 * rand(i + at);
        return (
          <g key={i} transform={`translate(${sx} ${sy}) rotate(${u * 420 * (i % 2 ? 1 : -1) + i * 30})`} opacity={1 - u * u}>
            <path d={`M0 ${-r} L${r * 0.8} ${r * 0.6} L${-r * 0.7} ${r * 0.35} Z`} fill="#D8F3FF" fillOpacity={0.75} stroke="#FFFFFF" strokeWidth={3} />
            <path d={`M${-r * 0.2} ${-r * 0.4} L${r * 0.3} ${r * 0.3}`} stroke="#FFFFFF" strokeWidth={3} />
          </g>
        );
      })}
      {broke && <Flash t={t} at={at} strength={0.18} />}
    </g>
  );
};

/** a small gold jewel icon for the «ثماني قطع» row */
const JewelIcon: React.FC<{k: number}> = ({k}) =>
  k % 2 === 0 ? (
    <g>
      <path d="M-38 22 L-44 -22 L-20 0 L0 -32 L20 0 L44 -22 L38 22 Z" fill={GOLD} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-40} y={18} width={80} height={14} rx={4} fill="#E9A90C" stroke={OUT} strokeWidth={5} />
      <circle cx={0} cy={6} r={7} fill={GEMS[k % GEMS.length]} stroke={OUT} strokeWidth={3} />
    </g>
  ) : (
    <g>
      <path d="M-38 -26 Q0 40 38 -26" fill="none" stroke={OUT} strokeWidth={12} strokeLinecap="round" />
      <path d="M-38 -26 Q0 40 38 -26" fill="none" stroke="#F2F5FA" strokeWidth={6} strokeLinecap="round" />
      <Gem x={0} y={18} r={18} color={GEMS[(k + 3) % GEMS.length]} />
    </g>
  );

// ── S7 · 293.86 · "قطعوا الشباك، دخلوا، كسروا الفترينات، وأخذوا ثماني قطع" ──────────────────────────────────────────
const SC = {h: 720, a: {x: 930, y: 650}, b: {x: 1500, y: 660}};
export const S7: React.FC<{t: number}> = ({t}) => {
  // the cutter runs round the pane, then the pane falls in
  const cutU = clamp01((t - T.cut) / 0.75);
  const perim = (u: number): [number, number] => {
    const pts: [number, number][] = [[120, 760], [120, 302], [275, 147], [430, 302], [430, 760], [120, 760]];
    const segs = pts.length - 1, f = u * segs, i = Math.min(segs - 1, Math.floor(f)), k = f - i;
    return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)];
  };
  const [cx, cy] = perim(ease.inOut(cutU));
  const paneFall = clamp01((t - T.cut - 0.78) / 0.35);
  cueSfx('swish', 'c05-cutter', t >= T.cut && t < T.cut + 0.3, 280, {at: T.cut, hit: 0.1});
  cueSfx('thump', 'c05-pane', t >= T.cut + 1.0 && t < T.cut + 1.3, 280, {at: T.cut + 1.0, hit: 0.02});
  cueSfx('swish', 'c05-hopin', t >= T.hop && t < T.hop + 0.3, 400, {at: T.hop, hit: 0.15});
  cueSfx('coins', 'c05-bag', t >= T.take && t < T.take + 0.3, 1220, {at: T.take, hit: 0.35});
  // workers hop in from the window
  const wk = (k: number, to: [number, number], pose: 'point' | 'hold') => {
    const at = T.hop + k * 0.16;
    if (t < at) return null;
    const u = ease.inOut(clamp01((t - at) / 0.6));
    const x = lerp(290, to[0], u), y = lerp(770, to[1], u) - 150 * Math.sin(u * Math.PI);
    return <Worker x={x} y={y} s={0.85} t={t} pose={u < 1 ? 'up' : pose} flip={k === 1 && u >= 1} id={`c05s7w${k}`} />;
  };
  // jewels (glowing inside their cases) lift into the bag
  const bag: [number, number] = [1220, 720];
  const jy = (c: {y: number}) => c.y - SC.h / 2 + SC.h * 0.3;
  const lift = (from: [number, number], d: number) => {
    const u = ease.inOut(clamp01((t - T.take - d) / 0.55));
    return {p: [lerp(from[0], bag[0], u), lerp(from[1], bag[1], u) - 180 * Math.sin(u * Math.PI)] as [number, number], u};
  };
  const n1 = lift([SC.a.x, jy(SC.a)], 0), n2 = lift([SC.b.x, jy(SC.b)], 0.12);
  const jewelGlow = (x: number, y: number, c: string, id: string, o: number) => <Glow x={x} y={y} r={130} color={c} o={0.75 * o * (0.85 + 0.15 * Math.sin(t * 3))} id={id} />;
  return (
    <g>
      <GildedHall t={t} open={paneFall} />
      {/* the pane falls */}
      {t >= T.cut + 0.78 && paneFall < 1 && (
        <g opacity={1 - paneFall} transform={`translate(${60 * paneFall} ${200 * paneFall * paneFall}) rotate(${-8 * paneFall} 275 760)`}>
          <path d="M120 760 V302 A155 155 0 0 1 430 302 V760 Z" fill="#CFEFFF" fillOpacity={0.7} stroke="#FFFFFF" strokeWidth={6} />
        </g>
      )}
      {/* sparks from the disc cutter */}
      {cutU > 0 && cutU < 1 && (
        <g>
          {Array.from({length: 14}, (_, i) => {
            const ph = (t * 7 + rand(i) * 3) % 1;
            const a = -Math.PI / 2 + (rand(i * 5) - 0.5) * 2.4;
            const d = 30 + 160 * ph;
            return <line key={i} x1={cx + Math.cos(a) * d * 0.6} y1={cy + Math.sin(a) * d * 0.6 + 60 * ph * ph} x2={cx + Math.cos(a) * d} y2={cy + Math.sin(a) * d + 90 * ph * ph} stroke={i % 3 ? '#FFD45A' : '#FFFFFF'} strokeWidth={6} strokeLinecap="round" opacity={1 - ph} />;
          })}
          <Glow x={cx} y={cy} r={110} color="#FFC94A" o={0.9} id="s7spark" />
          <circle cx={cx} cy={cy} r={38} fill="#B9C0CC" stroke={OUT} strokeWidth={6} />
          <circle cx={cx} cy={cy} r={12} fill="#5A6278" />
        </g>
      )}
      <Showcase t={t} x={SC.a.x} y={SC.a.y} h={SC.h} at={T.smash1} id="sc1" taken={1 - n1.u}>
        {jewelGlow(SC.a.x, jy(SC.a), '#9FC8FF', 'j1', 1)}
        <Art name="royal-necklace" x={SC.a.x} y={jy(SC.a)} h={190} ar={AR.neck} />
      </Showcase>
      <Showcase t={t} x={SC.b.x} y={SC.b.y} h={SC.h} at={T.smash2} id="sc2" taken={1 - n2.u}>
        {jewelGlow(SC.b.x, jy(SC.b), GOLD, 'j2', 1)}
        <Art name="empress-crown" x={SC.b.x} y={jy(SC.b)} h={180} ar={AR.crown} />
      </Showcase>
      {n1.u > 0 && n1.u < 1 && <Art name="royal-necklace" x={n1.p[0]} y={n1.p[1]} h={190 * (1 - 0.5 * n1.u)} ar={AR.neck} />}
      {n2.u > 0 && n2.u < 1 && <Art name="empress-crown" x={n2.p[0]} y={n2.p[1]} h={180 * (1 - 0.5 * n2.u)} ar={AR.crown} />}
      {wk(0, [640, 1030], 'point')}
      {wk(1, [1220, 1050], 'hold')}
      {t >= T.take - 0.3 && (
        <Pop t={t} at={T.take - 0.3} x={bag[0]} y={bag[1] + 60}>
          <path d="M-80 -46 Q-104 80 0 92 Q104 80 80 -46 Q46 -68 0 -57 Q-46 -68 -80 -46 Z" fill="#2A2533" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
          <path d="M-46 -55 Q0 -34 46 -55" fill="none" stroke="#8A7A5A" strokeWidth={9} strokeLinecap="round" />
          <path d="M-58 -12 Q-64 34 -42 64" stroke="#FFFFFF" strokeWidth={9} opacity={0.25} fill="none" strokeLinecap="round" />
        </Pop>
      )}
      {/* «ثماني قطع»: eight gold jewels line up, one by one */}
      {Array.from({length: 8}, (_, i) => {
        const at = T.eight + i * 0.06;
        cueSfx('pop', `c05-j${i}`, i % 2 === 0 && t >= at && t < at + 0.3, 600 + i * 130, {at, hit: 0.1, gain: 0.7});
        return <Pop key={i} t={t} at={at} x={665 + i * 145} y={115}><g transform="scale(1.35)"><JewelIcon k={i} /></g></Pop>;
      })}
      <NPill text="ثماني قطع" x={1172} y={232} size={60} kind="gold" id="c05s7p" p={(t - T.pieces) / 0.3} />
    </g>
  );
};

// ── S8 · 298.62 · "تيجان وقلائد لملكات وإمبراطورات" ─────────────────────────────────────────────────────────────────
export const S8: React.FC<{t: number}> = ({t}) => {
  const ghost = (at: number) => 0.5 * ease.out(clamp01((t - at) / 0.5));
  cueSfx('swish', 'c05-queen', t >= T.queens && t < T.queens + 0.3, 600, {at: T.queens, hit: 0.15, gain: 0.7});
  cueSfx('swish', 'c05-empress', t >= T.empr && t < T.empr + 0.3, 1300, {at: T.empr, hit: 0.15, gain: 0.7});
  return (
    <g>
      <NightSky t={t} id="c05s8sky" />
      <Rays t={t} id="c05s8r" tone="gold" x={960} y={500} />
      {/* faint royal owners behind the jewels */}
      {t >= T.queens && <g opacity={ghost(T.queens)}><StoryPerson x={600} y={1060} s={1.75} t={t} role="queen" hat="crown" outfit="dress" hair="long" rim={GOLD} pose="idle" id="c05s8q" /></g>}
      {t >= T.empr && <g opacity={ghost(T.empr)}><StoryPerson x={1330} y={1060} s={1.8} t={t} role="queen" hat="crown" outfit="gown" hair="bun" rim={GOLD} pose="idle" flip id="c05s8e" /></g>}
      <HeroObject t={t} at={T.crowns - 0.05} src={EL('empress-crown')} ar={AR.crown} x={1330} y={500} h={480} glow={GOLD} id="c05s8c" />
      <HeroObject t={t} at={T.neck - 0.05} src={EL('royal-necklace')} ar={AR.neck} x={600} y={500} h={460} glow="#9FC8FF" id="c05s8n" />
      <RevealRing t={t} at={T.neck - 0.05} x={600} y={500} r={260} boom={false} />
      <NPill text="تيجان" x={1330} y={810} size={60} kind="white" id="c05s8a" p={(t - T.crowns) / 0.3} />
      <NPill text="قلائد" x={600} y={810} size={60} kind="white" id="c05s8b" p={(t - T.neck) / 0.3} />
    </g>
  );
};

/** a seated scooter rider drawn over the art scooter (art faces LEFT; local coords = scooter centre, h = scooter height) */
const ScooterRider: React.FC<{t: number; x: number; y: number; h: number; bag?: number; seed: number}> = ({t, x, y, h, bag = 0, seed}) => {
  const k = h / 200;
  const bob = Math.sin(t * 22 + seed) * 2;
  return (
    <g transform={`translate(${x} ${y + bob})`}>
      {/* speed lines behind (to the right) */}
      {[0, 1, 2].map((i) => <line key={i} x1={110 * k} x2={(110 + 150 + i * 30) * k} y1={(-40 + i * 40) * k} y2={(-40 + i * 40) * k} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.55} />)}
      <Art name="escape-scooter" x={0} y={0} h={h} ar={AR.scooter} />
      <g transform={`scale(${k})`}>
        {/* leg */}
        <path d="M40 -24 L-6 6 L-14 48" fill="none" stroke={OUT} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M40 -24 L-6 6 L-14 48" fill="none" stroke="#1E2440" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
        {/* torso (hi-vis vest) */}
        <path d="M22 -20 Q10 -110 36 -128 Q66 -130 70 -100 L64 -20 Z" fill="#F2C200" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
        <path d="M24 -70 H66" stroke="#FFFFFF" strokeWidth={7} opacity={0.85} />
        {/* arm to the handlebar */}
        <path d="M34 -110 L-20 -96 L-52 -96" fill="none" stroke={OUT} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M34 -110 L-20 -96 L-52 -96" fill="none" stroke="#F2C200" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={-54} cy={-96} r={9} fill={RED} stroke={OUT} strokeWidth={4} />
        {/* head + hardhat */}
        <circle cx={40} cy={-154} r={28} fill="#16121F" stroke={RED} strokeWidth={6} />
        <path d="M10 -158 Q10 -192 40 -192 Q70 -192 70 -158 Z" fill="#FFD23F" stroke={OUT} strokeWidth={5} />
        <rect x={4} y={-162} width={72} height={9} rx={4} fill="#FFD23F" stroke={OUT} strokeWidth={4} />
        {bag > 0 && (
          <g transform={`rotate(${bag} 70 -110)`}>
            <path d="M66 -112 Q58 -40 100 -34 Q140 -40 128 -112 Q98 -128 66 -112 Z" fill="#2A2533" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
            <path d="M74 -104 Q72 -60 88 -48" stroke="#FFFFFF" strokeWidth={6} opacity={0.25} fill="none" />
          </g>
        )}
      </g>
    </g>
  );
};

// ── S11 · 306.94 · "وطلعوا بسكوترات. والطريف إن وهم هاربين، طاح منهم تاج إمبراطورة فرنسا" ──────────────────────────
const S11KEYS: CK[] = [[306.94, 0.5, 0.8, 1.3], [T.follow, 0.48, 0.8, 1.3], [310.4, 0.12, 0.8, 1.32]];
const scooterX = (t: number, k: number) => moveTo(t, T.scoot + k * 0.18, 860 + k * 170, -500 + k * 120, 4.2 + k * 0.2, ease.in);
export const S11: React.FC<{t: number}> = ({t}) => {
  const cam = plateCam(t, S11KEYS);
  [0, 1].forEach((k) => cueSfx('whoosh', `c05-scoot${k}`, t >= T.scoot + k * 0.18 && t < T.scoot + k * 0.18 + 0.3, 900, {at: T.scoot + k * 0.18, hit: 0.3}));
  cueSfx('impact', 'c05-clang', t >= T.clang && t < T.clang + 0.3, 500, {at: T.clang, hit: 0.02});
  // the crown slips out of the rear rider's bag and tumbles onto the cobbles
  const x0 = scooterX(T.drop, 1) + 90, y0 = 1015 - 130;
  const fu = clamp01((t - T.drop) / (T.clang - T.drop));
  const land = {x: x0 + 70, y: 1035};
  const after = Math.max(0, t - T.clang);
  const crownX = t < T.drop ? 0 : lerp(x0, land.x, ease.out(fu)) + (fu >= 1 ? 25 * (1 - Math.exp(-after * 5)) : 0);
  const crownY = t < T.drop ? 0 : fu < 1 ? lerp(y0, land.y, fu * fu) : land.y - 28 * Math.abs(Math.sin(after * 9)) * Math.exp(-after * 6);
  const crownR = t < T.drop ? 0 : fu < 1 ? 220 * fu : 200 + 20 * Math.exp(-after * 5) * Math.cos(after * 14);
  const swing = t >= T.flee ? 14 * Math.sin((t - T.flee) * 9) * Math.exp(-(t - T.flee) * 1.2) : 0;
  const [plx, ply] = cam.P(land.x, land.y - 150);
  return (
    <g>
      <Plate t={t} src={MORNING} id="c05s11" v={cam.v} />
      <PlateFx t={t} kind="rays" density={0.5} seed={12} />
      <g transform={cam.tr}>
        <LadderTruck t={t} id="c05s11t" x={TRUCK.x} y={TRUCK.y} s={TRUCK.s} flip extendAt={200} to={TRUCK.to} rideAt={200} workers={0} />
        {t >= T.drop && (
          <g>
            {fu >= 1 && <ellipse cx={crownX} cy={land.y + 50} rx={70} ry={12} fill="#000" opacity={0.3} />}
            <Art name="empress-crown" x={crownX} y={crownY} h={130} ar={AR.crown} rot={crownR} />
          </g>
        )}
        {[0, 1].map((k) => {
          const at = T.scoot + k * 0.18;
          const x = t < at ? 860 + k * 170 : scooterX(t, k);
          return <ScooterRider key={k} t={t} x={x} y={k ? 1015 : 975} h={200} seed={k * 2} bag={k === 1 ? 8 + swing : 0} />;
        })}
      </g>
      {t >= T.clang && <Glow x={cam.P(crownX, crownY)[0]} y={cam.P(crownX, crownY)[1]} r={160} color={GOLD} o={0.5 * clamp01((t - T.clang) / 0.3)} id="s11c" />}
      <PlateFx t={t} kind="dust" density={0.4} seed={13} />
      <NPill text="تاج إمبراطورة فرنسا" x={Math.max(420, plx)} y={ply - 30} size={56} kind="gold" id="c05s11p" p={(t - T.crownPill) / 0.3} />
    </g>
  );
};

// ── S12 · 312.52 · "وانلقى برا المتحف مكسور ومنثني" ────────────────────────────────────────────────────────────────
export const S12: React.FC<{t: number}> = ({t}) => {
  const wob = t >= T.bent ? 7 * Math.sin((t - T.bent) * 16) * Math.exp(-(t - T.bent) * 4) : 0;
  cueSfx('thump', 'c05-wobble', t >= T.bent && t < T.bent + 0.3, 960, {at: T.bent, hit: 0.05});
  cueSfx('tick', 'c05-gemroll', t >= T.broken && t < T.broken + 0.3, 1200, {at: T.broken, hit: 0.05});
  const [gx, gy] = move(t, T.broken, [1180, 770], [1560, 900], 1.0, ease.out);
  return (
    <g>
      <Plate t={t} src={MORNING} id="c05s12" v={plateCam(t, [[312.3, 0.15, 0.92, 2.15], [315.3, 0.14, 0.93, 2.3]]).v} />
      <PlateFx t={t} kind="dust" density={0.4} seed={14} />
      <ellipse cx={960} cy={830} rx={330} ry={44} fill="#000" opacity={0.3} />
      <g transform={`rotate(${wob} 960 820)`}>
        <HeroObject t={t} at={312.3} src={EL('broken-crown')} ar={AR.broken} x={960} y={590} h={470} glow="#E9A90C" float={false} sparkles={2} id="c05s12c" />
      </g>
      {t >= T.broken && <Gem x={gx} y={gy} r={36} color="#2BD17E" rot={(t - T.broken) * 500} />}
      <Fade t={t} out={T.broken - 0.15}>
        <NPill text="برا المتحف" x={960} y={150} size={60} kind="white" id="c05s12o" p={(t - T.outside) / 0.3} />
      </Fade>
      <NPill text="مكسور" x={560} y={290} size={60} kind="red" id="c05s12b" p={(t - T.broken) / 0.3} />
      <NPill text="ومنثني" x={1370} y={290} size={60} kind="red" id="c05s12n" p={(t - T.bent) / 0.3} />
    </g>
  );
};

// ── S13 · 315.10 · "الشرطة بعدها مسكت الأربعة المتهمين الرئيسيين، وهم الحين في السجن ينتظرون المحاكمة" ────────────
// two police officers march the FOUR suspects (the crew: hardhat + hi-vis vest, red rim) into a lineup → bars
const SUSPECTS = [300, 540, 780, 1020];
const COPS = [1400, 1660];
export const S13: React.FC<{t: number}> = ({t}) => {
  const bars = ease.out(clamp01((t - T.jail + 0.15) / 0.4));
  const barY = lerp(-600, 0, bars);
  cueSfx('slam', 'c05-bars', t >= T.jail + 0.25 && t < T.jail + 0.55, 660, {at: T.jail + 0.25, hit: 0.02, gain: 0.8});
  cueSfx('footsteps', 'c05-march', t >= T.police - 0.2 && t < T.police + 0.1, 1500, {at: T.police - 0.2, hit: 0.2, gain: 0.7});
  const walkDur = 1.5;
  return (
    <g>
      <NightSky t={t} id="c05s13sky" />
      <GridFloor t={t} id="c05s13fl" />
      <Spot x={660} o={clamp01((t - T.four + 0.3) / 0.4)} />
      {SUSPECTS.map((x, i) => {
        const at = T.police - 0.25 + i * 0.12;
        const from = 2150 + i * 170;
        const sx = t < at ? from : moveTo(t, at, from, x, walkDur);
        const walking = t >= at - 0.01 && t < at + walkDur;
        const beat = T.four + i * 0.35; // «الأربعة» — each one marked in turn
        const q = t >= beat ? 1 + 0.12 * Math.sin(clamp01((t - beat) / 0.3) * Math.PI) : 1;
        cueSfx('pop', `c05-sus${i}`, t >= beat && t < beat + 0.3, x, {at: beat, hit: 0.1});
        return (
          <g key={i}>
            {t >= beat && <Glow x={x} y={1000} r={150} color={RED} o={0.45 * clamp01((t - beat) / 0.3)} id={`s13r${i}`} />}
            <g transform={`translate(${sx} 1000) scale(${q}) translate(${-sx} -1000)`}>
              <StoryPerson x={sx} y={1000} s={1.0} t={t} role="worker" hat="hardhat" outfit="vest" body="#F2C200" rim={RED} pose={walking ? 'walk' : i % 2 ? 'idle' : 'hold'} flip={walking} id={`c05s13s${i}`} />
            </g>
          </g>
        );
      })}
      {/* the bars slide down over them */}
      {bars > 0 && (
        <g transform={`translate(0 ${barY})`}>
          <rect x={140} y={470} width={1050} height={28} rx={8} fill="#5A6278" stroke={OUT} strokeWidth={6} />
          <rect x={140} y={990} width={1050} height={28} rx={8} fill="#5A6278" stroke={OUT} strokeWidth={6} />
          {Array.from({length: 12}, (_, i) => (
            <g key={i}>
              <rect x={168 + i * 88} y={470} width={24} height={548} rx={10} fill="#8E98AE" stroke={OUT} strokeWidth={6} />
              <rect x={172 + i * 88} y={480} width={7} height={528} fill="#FFFFFF" opacity={0.45} />
            </g>
          ))}
        </g>
      )}
      {COPS.map((x, k) => {
        const at = T.police - 0.1 + k * 0.15;
        const from = 2400 + k * 260;
        const px = t < at ? from : moveTo(t, at, from, x, walkDur + 0.1);
        const walking = t >= at && t < at + walkDur + 0.1;
        return <StoryPerson key={k} x={px} y={1010} s={1.05} t={t} role="police" rim={CYAN} pose={walking ? 'walk' : k === 0 && t < T.jail ? 'point' : 'idle'} flip id={`c05s13p${k}`} />;
      })}
      <Fade t={t} out={T.jail - 0.1}>
        <Stamp t={t} at={T.caught} text="انمسكوا" x={700} y={300} size={130} color="#2BD17E" />
      </Fade>
      <Fade t={t} out={T.trial - 0.15}>
        <NPill text="4 متهمين" x={700} y={110} size={60} kind="white" id="c05s13f" p={(t - T.four) / 0.3} />
      </Fade>
      <NPill text="ينتظرون المحاكمة" x={720} y={160} size={64} kind="white" id="c05s13t" p={(t - T.trial) / 0.3} />
      {t >= T.trial && (
        <Pop t={t} at={T.trial + 0.1} x={1170} y={300}>
          <g transform="rotate(-25)"><StoryPropIcon prop="gavel" s={1.6} id="c05gav" /></g>
        </Pop>
      )}
    </g>
  );
};

/** a soft floor spotlight (the lineup) */
const Spot: React.FC<{x: number; o: number}> = ({x, o}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      <defs>
        <linearGradient id="c05spot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity={0} /><stop offset="1" stopColor="#FFFFFF" stopOpacity={0.14} /></linearGradient>
      </defs>
      <path d={`M${x - 180} -20 H${x + 180} L${x + 620} 1040 H${x - 620} Z`} fill="url(#c05spot)" />
      <ellipse cx={x} cy={1010} rx={620} ry={46} fill="#FFFFFF" opacity={0.1} />
    </g>
  );

// ── S14 · 320.94 · "بس المجوهرات؟ بعد سنة كاملة… للحين مختفية" ──────────────────────────────────────────────────────
export const S14: React.FC<{t: number}> = ({t}) => (
  <g>
    <NightSky t={t} id="c05s14sky" />
    <GridFloor t={t} id="c05s14fl" />
    <CaseFile t={t} at={T.file} x={1080} y={560} w={1040} h={700} id="c05s14f" place="اللوفر" year="2025" enter="slap"
      art={{src: EL('empress-crown'), ar: AR.crown, glow: GOLD}}
      stamp={{text: 'انمسكوا', tone: 'green', at: 321.4}}
      meter={{stolen: {label: '100 مليون $', at: T.still, kind: 'white'}, gone: {label: 'مختفية', at: T.gone, tone: 'red', mark: '؟'}}} />
    <NPill text="بعد سنة كاملة" x={800} y={130} size={60} kind="white" id="c05s14y" p={(t - T.year) / 0.3} />
  </g>
);

// ── S15 · 324.62 · "والخوف إنها انفكّت وانباعت أحجار" ────────────────────────────────────────────────────────────────
const STONES = Array.from({length: 14}, (_, i) => {
  const a = (i / 14) * Math.PI * 2 + rand(i) * 0.4;
  const d = 230 + rand(i * 3) * 170;
  return {dx: Math.cos(a) * d * 1.25, dy: Math.sin(a) * d * 0.8, r: 26 + rand(i * 7) * 22, c: GEMS[i % GEMS.length], o: i};
});
export const S15: React.FC<{t: number}> = ({t}) => {
  const burst = ease.out(clamp01((t - T.apart) / 0.45));
  const frameO = 1 - clamp01((t - T.apart) / 0.35);
  cueSfx('glass', 'c05-apart', t >= T.apart && t < T.apart + 0.3, 960, {at: T.apart, hit: 0.02});
  cueSfx('swish', 'c05-sold', t >= T.sold && t < T.sold + 0.3, 400, {at: T.sold, hit: 0.2});
  return (
    <g>
      <NightSky t={t} id="c05s15sky" />
      <Rays t={t} id="c05s15r" tone="violet" x={960} y={480} />
      {frameO > 0 && (
        <g opacity={frameO} transform={`translate(960 480) scale(${1 + 0.15 * (1 - frameO)}) translate(-960 -480)`}>
          <HeroObject t={t} at={324.4} src={EL('empress-crown')} ar={AR.crown} x={960} y={480} h={540} glow={GOLD} id="c05s15c" />
        </g>
      )}
      {t >= T.apart && <Flash t={t} at={T.apart} strength={0.35} />}
      {t >= T.apart && STONES.map((s, i) => {
        const sx0 = 960 + s.dx * 0.25 * (1 - burst) + s.dx * burst * 0.75, sy0 = 480 + s.dy * burst * 0.75;
        const at = T.sold + i * 0.045;
        const [lx, ly] = t < at ? [sx0, sy0] : move(t, at, [sx0, sy0], [-260, 120 + (i % 5) * 70], 0.7, ease.in);
        return <Gem key={i} x={lx} y={ly} r={s.r} color={s.c} rot={(t - T.apart) * (i % 2 ? 90 : -90)} />;
      })}
      <NPill text="أحجار" x={1180} y={860} size={64} kind="gold" id="c05s15p" p={(t - T.stones) / 0.3} />
    </g>
  );
};
