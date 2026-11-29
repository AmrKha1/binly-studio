// Custom shots for C07 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C07 · 427.34–513.76 · «زهرة البحر» — the ship that raided our coasts sank with its loot; its raider floated off on a raft.
import React from 'react';
import {staticFile} from 'remotion';
import {getLength, getPointAtLength} from '@remotion/paths';
import {clamp01, ease, lerp, noise1, popRef, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, GridFloor, NightSky, NPill, PillKind, RevealRing, Sparkle, WordPop, YearBadge} from '../../../kit/night';
import {Bubble, CountNumber, Flash, HeroObject, Rays, Stamp} from '../../../kit/night-fx';
import {Flag, Route, StoryPerson} from '../../../kit/night-worlds';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {CalendarCard} from '../../../kit/night-data';
import {NightMap, nightProj} from '../../../kit/night-maps';
import {Contender, PodiumGame, boardCamT} from '../../../kit/night-game';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {Albuquerque, LostTag, PersianShah} from '../shared';
import {OUT, keyAt, mixH, swingKick} from '../shared/util';
import board from '../../../../videos/ar-lost-treasures/board.json';

const SLUG = 'ar-lost-treasures';
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const BG = (n: string) => `${SLUG}/bg/${n}.jpg`;
const AR = {carrack: 1.151, raft: 1.551, chest: 0.944, gems: 1.267, bars: 1.445};
const GOLD = '#FCC018', RED = '#E23A4E', CYAN = '#57D9FA';
const PORT = ['#1E7B3A', '#D2232A']; // Portugal's colours, no crest

const T = {
  open: 427.34,     // «نادر شاه»
  loot: 428.18,     // «نهب»
  died: 429.08,     // «ومات»
  but: 429.58,      // «بس»
  other: 430.48,    // «ثاني»
  gather: 430.88,   // «جمع»
  sea: 432.02,      // «والبحر»
  swallow: 432.84,  // «خلاه»
  s2: 433.84,       // «وهنا القصة»
  closer: 434.68,   // «تقرب»
  us: 435.06,       // «لنا»
  year: 435.54,     // «سنة»
  y1507: 435.99,    // «1507»
  fleet: 437.22,    // «أسطول»
  oman: 439.52,     // «عُمان»
  gulf: 439.98,     // «الخليج»
  s3: 440.46,       // «قائده»
  name: 441.64,     // «أفونسو»
  sword: 442.78,    // «كيرك»
  s4: 443.1,        // «يضرب»
  qur: 443.48,      // «قريات»
  mus: 444.28,      // «ومسقط»
  reach: 444.9,     // «ويوصل»
  kf: 445.64,       // «لخورفكان»
  s5: 446.22,
  point: 447.34,    // «وصفها»
  bubble: 448.0,    // «بلد كبير»
  traders: 449.02,  // «تجار»
  plunder: 449.9,   // «وينهبها»
  s6: 450.6,        // «وبعدها»
  hormuz: 451.5,    // «هرمز»
  ships: 452.23,    // «السفن»
  withHim: 453.18,  // «معه»
  s7: 454.04,
  flor: 455.08,     // «فلور»
  bloom: 456.31,    // «زهرة»
  bahr: 456.9,      // «البحر»
  s8: 457.34,       // «اسم رومانسي»
  romantic: 457.65, // «رومانسي»
  ports: 458.86,    // «لسفينة»
  fire: 459.38,     // «غزو»
  s9: 459.7,
  four: 459.97,     // «بأربع»
  albu: 461.06,     // «البوكارك»
  occupy: 461.82,   // «يحتل»
  malacca: 462.2,   // «ملقا»
  malaysia: 462.78, // «ماليزيا»
  s10: 463.36,
  sultanate: 464.28,// «سلطنة»
  rich: 465.3,      // «غنية»
  palace: 466.57,   // «وقصر»
  gold: 467.82,     // «ذهب»
  gems: 468.26,     // «جواهر»
  s11: 469.08,
  load: [469.5, 469.9, 470.3, 470.6], // «يحمّل الكنز كله»
  same: 471.02,     // «نفس السفينة»
  s12: 471.88,      // «المشكلة»
  crack: 472.6,     // «السفينة كانت»
  old: 473.42,      // «قديمة»
  tired: 473.88,    // «وتعبانة»
  captains: 474.52, // «وقباطنته»
  advise: 475.46,   // «نصحوه»
  advise2: 475.8,
  insist: 476.86,   // «أصر»
  s13: 477.38,
  out: 478.0,       // «طلعوا»
  storm: 479.1,     // «عاصفة»
  sumatra: 480.88,  // «سومطرة»
  breaks: 482.2,    // «تتكسر»
  reefs: 482.94,    // «الشعاب»
  s14: 483.38,      // «أكثر من»
  n400: 484.2,      // «400»
  dead: 485.3,      // «ماتوا»
  s15: 485.7,
  survived: 486.5,  // «نجى»
  raft: 487.35,     // «طوف»
  quick: 488.58,    // «السريع»
  treasure: 489.04, // «والكنز»
  all: 489.88,      // «كله»
  gone: 490.16,     // «راح»
  s16: 490.62,
  est: 490.97,      // «التقديرات»
  value: 492.68,    // «قيمته»
  about: 493.06,    // «بحوالي»
  billions: 493.64, // «مليارين»
  s18: 495.96,      // «وللحين»
  nobody: 496.72,   // «محد»
  portugal: 497.72, // «البرتغال»
  indonesia: 498.68,// «إندونيسيا»
  malaysia2: 499.44,// «ماليزيا»
  say: 500.48,      // «يقولون»
  ifFound: 501.41,  // «إذا انلقت»
  ours: 501.92,     // «هي حقنا»
  s19: 502.92,
  looted: 503.96,   // «نهبت»
  coasts: 504.32,   // «سواحلنا»
  sank: 504.96,     // «غرقت»
  withLoot: 505.6,  // «بنهبها»
  s20: 506.12,      // «والقائد»
  alive: 507.5,     // «حي»
  plank: 507.86,    // «خشب»
  s21: 508.9,
  found: 509.84,    // «لقيناها»
  stampAt: 510.3,
  whom: 511.68,     // «لمن»
  answer: 512.26,   // «الجواب»
  galleon: 513.16,
};

// ───────────────────────────────────────────────────────────── helpers
const pp = (t: number, a: number, d: number) => clamp01((t - a) / d);
/** lets a cueSfx call sit inline in JSX (renders nothing) */
const sfx = (_: void) => null;

/** a generated art image, (x, y) = bottom centre */
const Art: React.FC<{name: string; ar: number; x: number; y: number; h: number; o?: number; rot?: number; flip?: boolean; s?: number}> = ({name, ar, x, y, h, o = 1, rot = 0, flip, s = 1}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${(flip ? -1 : 1) * s} ${s})`} opacity={o}>
      <image href={staticFile(EL(name))} x={(-h * ar) / 2} y={-h} width={h * ar} height={h} />
    </g>
  );

/** a pill that pops on `at` and (optionally) shrinks away on `out` */
const Pill: React.FC<{t: number; at: number; text: string; x: number; y: number; kind?: PillKind; size?: number; id: string; out?: number}> = ({t, at, text, x, y, kind = 'white', size = 50, id, out}) => {
  if (t < at) return null;
  const o = out !== undefined ? 1 - ease.in(pp(t, out, 0.2)) : 1;
  if (o <= 0) return null;
  return <g opacity={o}><NPill text={text} x={x} y={y} size={size} kind={kind} id={id} p={(t - at) / 0.3} /></g>;
};

/** soft smoke column rising from (x, y) after `at` */
const Smoke: React.FC<{t: number; at: number; x: number; y: number; s?: number; n?: number; color?: string; seed?: number}> = ({t, at, x, y, s = 1, n = 6, color = '#4A4452', seed = 1}) => {
  if (t < at) return null;
  const k = pp(t, at, 0.5);
  return (
    <g opacity={k}>
      {Array.from({length: n}, (_, i) => {
        const life = ((t - at) * 0.42 + i / n + rand(seed * 7 + i) * 0.1) % 1;
        const cx = x + Math.sin(t * 0.9 + i * 1.7) * 10 * s + life * 40 * s;
        return <circle key={i} cx={cx} cy={y - life * 170 * s} r={(12 + life * 36) * s} fill={color} opacity={0.55 * (1 - life)} />;
      })}
    </g>
  );
};

/** red burst ring (a strike) */
const Burst: React.FC<{t: number; at: number; x: number; y: number; r?: number; color?: string}> = ({t, at, x, y, r = 90, color = '#FF5A3D'}) => {
  const k = pp(t, at, 0.55);
  if (t < at || k >= 1) return null;
  return (
    <g>
      <circle cx={x} cy={y} r={14 + r * ease.out(k)} fill="none" stroke={color} strokeWidth={10 * (1 - k) + 2} opacity={1 - k} />
      <circle cx={x} cy={y} r={30 * (1 - k)} fill="#FFE08A" opacity={1 - k} />
    </g>
  );
};

/** cannon flashes from (x, y): three bright stars just before `at` */
const Cannons: React.FC<{t: number; at: number; x: number; y: number; s?: number}> = ({t, at, x, y, s = 1}) => (
  <g>
    {[-0.24, -0.14, -0.04].map((d, i) => {
      const k = pp(t, at + d, 0.14);
      if (t < at + d || k >= 1) return null;
      return (
        <g key={i}>
          <circle cx={x + (i - 1) * 22 * s} cy={y - i * 6 * s} r={26 * s * (1 - k * 0.4)} fill="#FFF4C9" opacity={(1 - k) * 0.9} />
          <Sparkle x={x + (i - 1) * 22 * s} y={y - i * 6 * s} r={34 * s} o={1 - k} color="#FFD36A" />
        </g>
      );
    })}
  </g>
);

/** a flickering fire glow (a burning town) */
const FireGlow: React.FC<{t: number; at: number; x: number; y: number; s?: number}> = ({t, at, x, y, s = 1}) => {
  if (t < at) return null;
  const k = pp(t, at, 0.4), f = 0.85 + 0.15 * noise1(t * 3, x);
  return (
    <g opacity={k}>
      <circle cx={x} cy={y} r={58 * s * f} fill="#FF6A2A" opacity={0.28} />
      <circle cx={x} cy={y} r={30 * s * f} fill="#FF9A3D" opacity={0.45} />
      {[0, 1, 2].map((i) => {
        const h = (26 + 12 * noise1(t * 4 + i, i)) * s, dx = (i - 1) * 14 * s;
        return <path key={i} d={`M${x + dx - 9 * s} ${y} Q${x + dx} ${y - h * 1.6} ${x + dx + 9 * s} ${y} Z`} fill={i === 1 ? '#FFD36A' : '#FF7A2A'} stroke={OUT} strokeWidth={2.5} />;
      })}
    </g>
  );
};

/** a sea band with a wavy surface: top edge y, filled to the bottom of the frame */
const Waves: React.FC<{t: number; y: number; c1: string; c2: string; amp?: number; speed?: number; foam?: string; id: string; x0?: number; x1?: number; bottom?: number}> = ({
  t, y, c1, c2, amp = 10, speed = 1.2, foam = '#BFE6F2', id, x0 = -200, x1 = 2120, bottom = 1300,
}) => {
  const g = uid('c07wv', id);
  let d = `M${x0} ${bottom} L${x0} ${y}`;
  for (let x = x0; x <= x1; x += 40) d += ` L${x} ${y + Math.sin(x * 0.011 + t * speed) * amp + Math.sin(x * 0.027 - t * speed * 1.3) * amp * 0.4}`;
  d += ` L${x1} ${bottom} Z`;
  let top = '';
  for (let x = x0; x <= x1; x += 40) top += `${x === x0 ? 'M' : 'L'}${x} ${y + Math.sin(x * 0.011 + t * speed) * amp + Math.sin(x * 0.027 - t * speed * 1.3) * amp * 0.4}`;
  return (
    <g>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} />
        </linearGradient>
      </defs>
      <path d={d} fill={`url(#${g})`} />
      <path d={top} fill="none" stroke={foam} strokeWidth={6} strokeLinecap="round" opacity={0.7} />
      {Array.from({length: 7}, (_, i) => {
        const xx = ((i * 330 + t * 30 * (i % 2 ? 1 : -1)) % 2300 + 2300) % 2300 - 200;
        return <path key={i} d={`M${xx} ${y + 50 + (i % 3) * 60} q50 -8 100 0`} stroke={foam} strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.3} />;
      })}
    </g>
  );
};

/** an 8-petal glowing flower (the «زهرة البحر» motif); open 0..1; burn 0..1 turns it to ash */
const Flower: React.FC<{x: number; y: number; r: number; open: number; t: number; burn?: number}> = ({x, y, r, open, t, burn = 0}) => {
  if (open <= 0) return null;
  const pink = mixH('#FF8FB1', '#3A2A2A', burn), core = mixH('#FFD36A', '#5A3A2A', burn);
  return (
    <g transform={`translate(${x} ${y}) rotate(${t * 6})`} opacity={1 - burn * 0.7}>
      <circle r={r * 1.5 * open} fill="#FF9AC0" opacity={0.18 * (1 - burn)} />
      {Array.from({length: 8}, (_, i) => {
        const q = popRef(clamp01(open * 1.6 - i * 0.07)).s;
        return (
          <g key={i} transform={`rotate(${i * 45}) scale(${q})`}>
            <path d={`M0 0 Q${-r * 0.42} ${-r * 0.6} 0 ${-r} Q${r * 0.42} ${-r * 0.6} 0 0 Z`} fill={pink} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d={`M0 ${-r * 0.2} L0 ${-r * 0.75}`} stroke="#FFE3EE" strokeWidth={3} strokeLinecap="round" opacity={0.7 * (1 - burn)} />
          </g>
        );
      })}
      <circle r={r * 0.26 * open} fill={core} stroke={OUT} strokeWidth={4} />
    </g>
  );
};

/** a petal drifting (for the swirl) */
const Petal: React.FC<{x: number; y: number; rot: number; s?: number; o?: number; c?: string}> = ({x, y, rot, s = 1, o = 1, c = '#FF8FB1'}) => (
  <path transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} d="M0 0 Q-10 -14 0 -26 Q10 -14 0 0 Z" fill={c} stroke={OUT} strokeWidth={2.5} opacity={o} />
);

// THE FLOR DE LA MAR — the carrack art (bow → screen right; flip = bow left) + the flower on the main sail + gun ports.
// (x, y) = bottom centre, h = image height. Local u, v = fractions of the image (0..1 from the top-left, unflipped).
const SAIL = {u: 0.47, v: 0.47};
const PORTS = [0.3, 0.41, 0.52, 0.63];
const PORT_V = 0.79;
const shipPt = (x: number, y: number, h: number, u: number, v: number, flip = false): [number, number] => {
  const w = h * AR.carrack;
  return [x + (flip ? -1 : 1) * (u - 0.5) * w, y - h + v * h];
};
const Flor: React.FC<{t: number; x: number; y: number; h: number; flip?: boolean; flower?: number; burn?: number; ports?: number; rot?: number; o?: number; glow?: string; mark?: number}> = ({
  t, x, y, h, flip, flower = 0, burn = 0, ports = 0, rot = 0, o = 1, glow, mark,
}) => {
  const w = h * AR.carrack;
  const [fx, fy] = shipPt(0, 0, h, SAIL.u, SAIL.v);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -1 : 1} 1)`} opacity={o}>
      {glow && <ellipse cx={0} cy={-h * 0.5} rx={w * 0.55} ry={h * 0.55} fill={glow} opacity={0.18} />}
      <image href={staticFile(EL('portuguese-carrack'))} x={-w / 2} y={-h} width={w} height={h} />
      {mark !== undefined && mark > 0 && (
        <path d={`M${-w * 0.36} ${-h * 0.12} L${w * 0.3} ${-h * 0.12}`} stroke="#FFFFFF" strokeWidth={Math.max(3, h * 0.012)} strokeDasharray={`${h * 0.03} ${h * 0.015}`} opacity={mark} />
      )}
      {ports > 0 && PORTS.map((u, i) => {
        const [px, py] = shipPt(0, 0, h, u, PORT_V);
        const q = clamp01(ports * 1.6 - i * 0.2);
        const ps = h * 0.045;
        return (
          <g key={i} transform={`translate(${px} ${py})`}>
            <rect x={-ps} y={-ps} width={ps * 2} height={ps * 2} rx={ps * 0.2} fill="#1A0F0A" stroke={OUT} strokeWidth={3} />
            <circle r={ps * 0.72 * q} fill="#2E2E38" stroke="#9AA0B4" strokeWidth={ps * 0.22 * q} />
            <circle r={ps * 0.36 * q} fill="#05030F" />
            {/* the lid swinging up */}
            <rect x={-ps} y={-ps - ps * 2 * q} width={ps * 2} height={ps * 2 * (1 - q * 0.85)} rx={ps * 0.2} fill="#7A4A2A" stroke={OUT} strokeWidth={3} />
          </g>
        );
      })}
      <g transform={`scale(${flip ? -1 : 1} 1)`}>
        <Flower x={(flip ? -1 : 1) * fx} y={fy} r={h * 0.11} open={flower} t={t} burn={burn} />
      </g>
    </g>
  );
};

/** maps a plate image point (u, v in 0..1) to the screen, following PlateWorld's camera (same maths) */
type PK = {x: number; y: number; s: number};
const plateMap = (t: number, at: number, dur: number, from: PK, to: PK) => {
  const k = ease.inOut(clamp01((t - at) / dur));
  const s = lerp(from.s, to.s, k), fx = lerp(from.x, to.x, k), fy = lerp(from.y, to.y, k);
  const w = 1920 * s, h = 1080 * s;
  const left = Math.min(0, Math.max(1920 - w, 960 - fx * w)), top = Math.min(0, Math.max(1080 - h, 540 - fy * h));
  return {s, at: (u: number, v: number): [number, number] => [left + u * w, top + v * h]};
};

const camT = (cx: number, cy: number, z: number) => `translate(960 540) scale(${z}) translate(${-cx} ${-cy})`;

/** polyline path + its total length + a point at fraction u */
const poly = (pts: [number, number][]) => {
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  const len = getLength(d);
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const at = (u: number) => {
    const L = clamp01(u) * len;
    const p = getPointAtLength(d, Math.max(0.01, Math.min(len - 0.01, L)));
    const q = getPointAtLength(d, Math.max(0.01, Math.min(len - 0.01, L + 6)));
    const r0 = getPointAtLength(d, Math.max(0.01, Math.min(len - 0.01, L - 6)));
    return {x: p!.x, y: p!.y, dx: q!.x - r0!.x};
  };
  return {d, len, at, frac: cum.map((c) => c / cum[cum.length - 1])};
};

/** three small carracks riding a route head */
const Fleet: React.FC<{t: number; x: number; y: number; h: number; flip: boolean; o?: number; glowMid?: number}> = ({t, x, y, h, flip, o = 1, glowMid = 0}) => (
  <g opacity={o}>
    <circle cx={x} cy={y - h * 0.3} r={h * 1.2} fill="#FF3D2E" opacity={0.12} />
    {[[-0.9, -0.35], [0.1, 0.25], [0.95, -0.2]].map(([dx, dy], i) => {
      const bx = x + dx * h * (flip ? -1 : 1), by = y + dy * h + Math.sin(t * 2.2 + i * 2) * h * 0.04;
      return (
        <g key={i}>
          {i === 1 && glowMid > 0 && (
            <g opacity={glowMid}>
              <circle cx={bx} cy={by - h * 0.5} r={h * 0.95} fill={GOLD} opacity={0.22} />
              <circle cx={bx} cy={by - h * 0.5} r={h * 0.8} fill="none" stroke={GOLD} strokeWidth={h * 0.06} />
            </g>
          )}
          <Art name="portuguese-carrack" ar={AR.carrack} x={bx} y={by} h={h} flip={flip} rot={Math.sin(t * 1.8 + i) * 3} />
        </g>
      );
    })}
  </g>
);

/** a coin heap (code): a gold mound with coins and a few gems */
const Heap: React.FC<{x: number; y: number; s?: number; t: number; seed?: number}> = ({x, y, s = 1, t, seed = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={230} ry={30} fill="#000000" opacity={0.3} />
    <path d="M-220 0 Q-170 -120 -40 -150 Q60 -170 150 -110 Q220 -60 220 0 Z" fill="#E8A92A" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
    <path d="M-150 -70 Q-80 -130 10 -140" fill="none" stroke="#FFE08A" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
    {Array.from({length: 14}, (_, i) => {
      const a = rand(seed * 13 + i), b = rand(seed * 29 + i);
      const cx = -180 + a * 360, cy = -10 - b * 110 * (1 - Math.abs(cx) / 240);
      return <ellipse key={i} cx={cx} cy={cy} rx={22} ry={13} fill="#FFD04A" stroke={OUT} strokeWidth={4} />;
    })}
    {[[-60, -120, '#2BD17E'], [70, -95, '#E23A4E'], [-130, -40, '#57D9FA']].map(([gx, gy, c], i) => (
      <path key={i} d={`M${gx} ${(gy as number) - 18} L${(gx as number) + 16} ${gy} L${gx} ${(gy as number) + 18} L${(gx as number) - 16} ${gy} Z`} fill={c as string} stroke={OUT} strokeWidth={4} />
    ))}
    <Sparkle x={-40} y={-150} r={16} o={0.5 + 0.5 * Math.sin(t * 3 + seed)} />
    <Sparkle x={120} y={-90} r={12} o={0.5 + 0.5 * Math.sin(t * 2.4 + seed * 2)} />
  </g>
);

// ───────────────────────────────────────────────────────────── S1 · 427.34 · «نادر شاه نهب الكنز ومات عليه…»
export const S1: React.FC<{t: number}> = ({t}) => {
  const camX = moveTo(t, T.but, 0, -560, 0.8);
  const grey = pp(t, T.died, 0.6);
  const sink = moveTo(t, T.died + 0.1, 0, 300, 0.6, ease.in);
  const capQ = popRef(pp(t, T.other, 0.3));
  const waterY = moveTo(t, T.sea, 1180, 742, 0.82);
  const heap2 = pp(t, T.gather + 0.35, 0.3);
  const swallowed = t >= T.swallow;
  cueSfx('riser', 'c07s1-riser', t >= T.other - 0.6 && t < T.other, 1500, {at: T.other - 0.6, hit: 0.6});
  return (
    <g>
      <NightSky t={t} id="c07s1-sky" />
      <ellipse cx={960} cy={836} rx={1300} ry={210} fill="#FF8A3D" opacity={0.22} />
      <GridFloor id="c07s1-floor" t={t} wide />
      <g transform={`translate(${camX} 0)`}>
        {/* LEFT — Nader Shah on his heap */}
        <g opacity={1 - grey * 0.999} transform={`translate(0 ${sink})`}>
          <g style={{filter: `grayscale(${grey})`}}>
            <PersianShah t={t} x={430} y={800} s={0.85} id="c07-nader" pose={t < T.loot ? 'point' : 'idle'} />
          </g>
        </g>
        <Heap x={430} y={880} s={0.95} t={t} seed={2} />
        {t < T.died + 0.4 && <Pill t={t} at={T.open} text="نادر شاه" x={430} y={330} kind="grey" size={50} id="c07s1-nader" out={T.died + 0.2} />}
        {/* gems arcing into his heap on «نهب» */}
        {[0, 1, 2].map((i) => {
          const a = T.loot + i * 0.12, k = ease.inOut(pp(t, a, 0.55));
          if (t < a || k >= 1) return null;
          const x = lerp(900 + i * 60, 430 + (i - 1) * 60, k), y = lerp(520, 790, k) - Math.sin(k * Math.PI) * 180;
          cueSfx('coins', `c07s1-gem${i}`, t >= a + 0.5 && t < a + 0.6, 430, {at: a + 0.5});
          return <path key={i} d={`M${x} ${y - 20} L${x + 16} ${y} L${x} ${y + 20} L${x - 16} ${y} Z`} fill={['#2BD17E', '#E23A4E', '#57D9FA'][i]} stroke={OUT} strokeWidth={4} />;
        })}
        {/* RIGHT — the black captain with a gold «؟» */}
        {t >= T.other && (
          <g transform={`translate(1700 900) scale(${capQ.s}) translate(-1700 -900)`} opacity={capQ.o}>
            <ellipse cx={1700} cy={900} rx={200} ry={60} fill="#FF9A3D" opacity={0.16} />
            <Albuquerque t={t} x={1700} y={900} s={0.95} id="c07-albq-sil" silhouette flip />
            <GlowText text="؟" x={1700} y={640 + Math.sin(t * 2) * 3} size={110} tone="gold" id="c07s1-q" />
          </g>
        )}
        {/* loot flying in from the right into a second heap at his feet */}
        {[0, 1, 2, 3].map((i) => {
          const a = T.gather + i * 0.1, k = ease.inOut(pp(t, a, 0.5));
          if (t < a || k >= 1) return null;
          const [x, y] = move(t, a, [2500, 300 + i * 90], [1700 + (i - 1.5) * 70, 860], 0.5);
          return <ellipse key={i} cx={x} cy={y - Math.sin(k * Math.PI) * 100} rx={22} ry={14} fill="#FFD04A" stroke={OUT} strokeWidth={4} />;
        })}
        {heap2 > 0 && <g opacity={swallowed ? 1 - pp(t, T.swallow, 0.25) : heap2}><Heap x={1700} y={960} s={0.75 * (0.6 + 0.4 * heap2)} t={t} seed={5} /></g>}
      </g>
      {/* the sea rises and swallows it */}
      {t >= T.sea && <Waves t={t} y={waterY} c1="#173E66" c2="#081428" amp={12} id="c07s1-sea" />}
      {t >= T.swallow && (() => {
        const k = pp(t, T.swallow, 0.7);
        return (
          <g opacity={1 - k}>
            {Array.from({length: 12}, (_, i) => {
              const a = (i / 12) * Math.PI;
              return <circle key={i} cx={1140 + Math.cos(a) * 260 * ease.out(k)} cy={745 - Math.sin(a) * 150 * ease.out(k) + k * k * 120} r={14 * (1 - k) + 4} fill="#CFEFFF" />;
            })}
          </g>
        );
      })()}
    </g>
  );
};

// ───────────────────────────────────────────────────────────── S2 · 433.84 · «وهنا القصة تقرب لنا… سنة 1507»
const WR: [[number, number], [number, number]] = [[-12, -36], [78, 44]];
const WP = nightProj(WR, 1920, 1080, 0, 0);
const WORLD_C = ['Tanzania', 'W. Sahara', 'Kazakhstan', 'Uzbekistan', 'Dem. Rep. Congo', 'Somalia', 'Kenya', 'Sudan', 'Chad', 'South Africa', 'Lesotho', 'France', 'Zimbabwe', 'Botswana', 'Namibia', 'Senegal', 'Mali', 'Mauritania', 'Benin', 'Niger', 'Nigeria', 'Cameroon', 'Togo', 'Ghana', "Côte d'Ivoire", 'Guinea', 'Liberia', 'Sierra Leone', 'Burkina Faso', 'Central African Rep.', 'Congo', 'Gabon', 'Eq. Guinea', 'Zambia', 'Malawi', 'Mozambique', 'eSwatini', 'Angola', 'Burundi', 'Israel', 'Lebanon', 'Madagascar', 'Palestine', 'Tunisia', 'Algeria', 'Jordan', 'Iraq', 'India', 'Pakistan', 'Afghanistan', 'Tajikistan', 'Kyrgyzstan', 'Turkmenistan', 'Iran', 'Syria', 'Armenia', 'Romania', 'Bulgaria', 'Greece', 'Turkey', 'Albania', 'Croatia', 'Portugal', 'Spain', 'China', 'Italy', 'Azerbaijan', 'Georgia', 'Eritrea', 'Morocco', 'Egypt', 'Libya', 'Ethiopia', 'Djibouti', 'Somaliland', 'Uganda', 'Rwanda', 'Bosnia and Herz.', 'Macedonia', 'Serbia', 'Montenegro', 'Kosovo', 'S. Sudan', 'Cyprus', 'N. Cyprus'];
const ARABIA = ['Oman', 'United Arab Emirates', 'Saudi Arabia', 'Yemen', 'Qatar', 'Kuwait'];
const SAND = '#D9BC88', SAND_DIM = '#A99272';
const SeaBg: React.FC<{id: string; warm?: number}> = ({id, warm = 0.3}) => {
  const g = uid('c07sea', id);
  return (
    <g>
      <defs>
        <linearGradient id={`${g}l`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1C5A6E" /><stop offset="1" stopColor="#0E2E48" /></linearGradient>
        <radialGradient id={`${g}r`} cx="0.85" cy="0.08" r="0.7"><stop offset="0" stopColor="#FF9A3D" stopOpacity={warm} /><stop offset="1" stopColor="#FF9A3D" stopOpacity={0} /></radialGradient>
        <radialGradient id={`${g}v`} cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#05010F" stopOpacity={0.55} /></radialGradient>
      </defs>
      <rect x={-2000} y={-1500} width={6000} height={4200} fill={`url(#${g}l)`} />
      <rect x={-2000} y={-1500} width={6000} height={4200} fill={`url(#${g}r)`} />
    </g>
  );
};
const Vig: React.FC<{id: string}> = ({id}) => {
  const g = uid('c07vig', id);
  return (
    <g>
      <defs><radialGradient id={g} cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#05010F" stopOpacity={0.55} /></radialGradient></defs>
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#${g})`} />
    </g>
  );
};
const ROUTE1 = poly(([[-9.1, 38.7], [-17, 14.7], [8, -6], [18.5, -36.5], [40, -24], [51, -2], [53.8, 12.5], [59.8, 22.4]] as [number, number][]).map(([a, b]) => WP(a, b)));
export const S2: React.FC<{t: number}> = ({t}) => {
  const gulf = WP(56, 24);
  const cam = keyAt(t, [
    {at: T.s2, cx: 960, cy: 540, z: 1},
    {at: T.closer, cx: 960, cy: 540, z: 1},
    {at: T.closer + 0.9, cx: gulf[0], cy: gulf[1], z: 1.9},
    {at: T.fleet, cx: gulf[0], cy: gulf[1], z: 1.9},
    {at: T.fleet + 0.9, cx: 985, cy: 540, z: 1.02},
  ], ['cx', 'cy', 'z']);
  const rp = ease.inOut(pp(t, T.fleet + 0.08, 2.1));
  const head = ROUTE1.at(rp);
  const lis = WP(-9.1, 38.7), om = WP(57.5, 21), gl = WP(52, 26.5);
  return (
    <g>
      <g transform={camT(cam.cx, cam.cy, cam.z)}>
        <SeaBg id="c07s2" />
        <NightMap t={t} id="c07s2m" region={WR} mode="paper" min={3} areas={[
          {countries: WORLD_C, fill: SAND_DIM},
          {countries: ARABIA, fill: SAND_DIM},
          {countries: ARABIA, fill: '#FFC94A', at: T.us, spread: [56, 24], dur: 0.9},
          {countries: ['Oman'], fill: '#FF9A3D', at: T.oman, spread: [57.5, 22], dur: 0.6},
        ]} />
        {t >= T.us && <circle cx={gulf[0]} cy={gulf[1]} r={140} fill="#FFC94A" opacity={0.18 * pp(t, T.us, 0.6) * (0.85 + 0.15 * Math.sin(t * 2))} />}
        <Flag x={lis[0]} y={lis[1]} colors={PORT} size={70} t={t} at={T.fleet} />
        <Route d={ROUTE1.d} p={rp} id="c07s2r" />
        {rp > 0.01 && <Fleet t={t} x={head.x} y={head.y + 10} h={52} flip={head.dx < 0} />}
      </g>
      {/* screen-fixed labels (follow the projected point through the camera) */}
      {(() => {
        const sp = (p: [number, number]): [number, number] => [960 + (p[0] - cam.cx) * cam.z, 540 + (p[1] - cam.cy) * cam.z];
        const L = sp(lis), O = sp(om), G = sp(gl);
        return (
          <>
            <Pill t={t} at={T.fleet + 0.25} text="البرتغال" x={L[0] + 40} y={L[1] - 190} size={48} id="c07s2-pt" />
            <Pill t={t} at={T.oman} text="عُمان" x={O[0] + 30} y={O[1] + 40} size={50} kind="gold" id="c07s2-om" />
            <Pill t={t} at={T.gulf} text="الخليج" x={G[0] - 30} y={G[1] - 50} size={50} id="c07s2-gl" />
          </>
        );
      })()}
      <YearBadge t={t} at={T.year} year={1507} x={1610} y={210} label="سنة" id="c07s2-yr" size={110} />
      <Vig id="c07s2v" />
    </g>
  );
};

// ───────────────────────────────────────────────────────────── S3 · 440.46 · «قائده اسمه أفونسو دي ألبو كيرك»
export const S3: React.FC<{t: number}> = ({t}) => {
  const g = uid('c07s3', 'sky');
  const rise = moveTo(t, T.s3, 1560, 1190, 0.55, ease.out);
  const sw = pp(t, T.sword, 0.5);
  return (
    <g>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3A1C5E" /><stop offset="0.55" stopColor="#C2456A" /><stop offset="1" stopColor="#FF9A3D" />
        </linearGradient>
      </defs>
      <rect x={-100} y={-100} width={2120} height={1280} fill={`url(#${g})`} />
      <circle cx={420} cy={640} r={120} fill="#FFD36A" opacity={0.9} />
      <circle cx={420} cy={640} r={260} fill="#FFB347" opacity={0.18} />
      {/* the far coast with its lights (where he points) */}
      <path d="M-100 700 Q120 640 300 668 Q480 620 640 676 Q760 700 860 690 L860 760 L-100 760 Z" fill="#3A1F3E" stroke={OUT} strokeWidth={5} />
      {[80, 170, 260, 350, 470, 560, 690].map((x, i) => <circle key={x} cx={x} cy={688 - (i % 3) * 6} r={5} fill="#FFD36A" opacity={0.6 + 0.4 * Math.sin(t * 3 + i)} />)}
      <rect x={-100} y={740} width={2120} height={400} fill="#2C2350" />
      {Array.from({length: 6}, (_, i) => <path key={i} d={`M${((i * 340 + t * 25) % 2200) - 150} ${790 + (i % 3) * 40} q60 -8 120 0`} stroke="#FFB38A" strokeWidth={4} fill="none" opacity={0.4} strokeLinecap="round" />)}
      {/* mast + ropes (deck) */}
      <rect x={1640} y={-40} width={44} height={1000} fill="#3A2416" stroke={OUT} strokeWidth={7} />
      <path d="M1660 40 L2000 700 M1660 40 L1080 860 M1660 200 L1180 880" stroke="#5A3A22" strokeWidth={6} />
      <path d="M1640 40 Q1300 70 1220 -40" fill="#E8DCC8" stroke={OUT} strokeWidth={6} opacity={0.9} />
      <Albuquerque t={t} x={1230} y={rise} s={1.65} id="c07-albq-s3" flip prop="sword" pose={t >= T.sword ? 'point' : 'idle'} />
      {/* deck rail in front */}
      <rect x={-100} y={930} width={2120} height={36} rx={8} fill="#6A4226" stroke={OUT} strokeWidth={7} />
      <rect x={-100} y={966} width={2120} height={200} fill="#4A2C18" stroke={OUT} strokeWidth={7} />
      {Array.from({length: 12}, (_, i) => <rect key={i} x={-60 + i * 180} y={966} width={20} height={140} fill="#3A2214" />)}
      {sw > 0 && sw < 1 && (() => {
        const [gx, gy] = move(t, T.sword + 0.05, [960, 890], [700, 860], 0.45);
        return <Sparkle x={gx} y={gy} r={34} o={Math.sin(sw * Math.PI)} color="#FFE08A" />;
      })()}
      <Pill t={t} at={T.name} text="أفونسو دي ألبوكيرك" x={1180} y={230} kind="gold" size={52} id="c07s3-name" />
    </g>
  );
};

// ───────────────────────────────────────────────────────────── THE RAID MAP (S4, S6, S19)
const RAID: [[number, number], [number, number]] = [[54.3, 21.9], [60.4, 27.6]];
const RP = nightProj(RAID, 1920, 1080, 0, 0);
const TOWNS = [
  {n: 'قريات', ll: [58.92, 23.26] as [number, number], hit: T.qur, dx: -150, dy: 30},
  {n: 'مسقط', ll: [58.59, 23.61] as [number, number], hit: T.mus, dx: -140, dy: -40},
  {n: 'خورفكان', ll: [56.35, 25.34] as [number, number], hit: T.kf, dx: -170, dy: 10},
  {n: 'هرمز', ll: [56.46, 27.08] as [number, number], hit: T.hormuz, dx: 150, dy: -10},
].map((p) => ({...p, xy: RP(p.ll[0], p.ll[1])}));
const RAID_ROUTE = poly(([[60.1, 22.55], [59.2, 23.25], [58.8, 23.72], [57.6, 24.35], [56.6, 25.32], [56.75, 26.35], [56.62, 26.92]] as [number, number][]).map(([a, b]) => RP(a, b)));
const RF = RAID_ROUTE.frac;
const RAID_KEYS = [
  {at: T.s4 - 1, u: 0}, {at: T.s4, u: 0}, {at: T.qur, u: RF[1]}, {at: T.mus, u: RF[2]}, {at: T.reach, u: RF[3]}, {at: T.kf, u: RF[4]},
  {at: T.s6, u: RF[4]}, {at: T.s6 + 0.5, u: RF[5]}, {at: T.hormuz, u: RF[6]},
];
const SEA_SHIP = RP(57.75, 24.75);
const RaidMap: React.FC<{t: number; id: string; fleet?: boolean; glowMid?: number; coastGlow?: number}> = ({t, id, fleet = true, glowMid = 0, coastGlow}) => {
  const u = keyAt(t, RAID_KEYS, ['u']).u;
  const head = RAID_ROUTE.at(u);
  return (
    <g>
      <SeaBg id={`${id}sea`} warm={0.45} />
      <NightMap t={t} id={`${id}m`} region={RAID} mode="paper" detail="50m" min={3} areas={[
        {countries: ['Iran', 'Saudi Arabia'], fill: SAND_DIM},
        {countries: ['Oman', 'United Arab Emirates'], fill: SAND},
        ...(coastGlow !== undefined ? [{countries: ['Oman', 'United Arab Emirates'], fill: '#FFC94A', at: coastGlow, spread: [58.59, 23.61] as [number, number], dur: 0.7}] : []),
      ]} />
      <Route d={RAID_ROUTE.d} p={u} id={`${id}r`} />
      {TOWNS.map((p, i) => {
        const hit = t >= p.hit;
        const q = popRef(pp(t, T.s4, 0.3));
        if (t < T.s4) return null;
        const [x, y] = p.xy;
        return (
          <g key={i}>
            {hit && <Smoke t={t} at={p.hit + 0.05} x={x} y={y - 10} s={1.5} n={7} color="#3E3644" seed={i + 1} />}
            {hit && <FireGlow t={t} at={p.hit} x={x} y={y} s={1.6} />}
            <g transform={`translate(${x} ${y}) scale(${q.s})`} opacity={q.o}>
              <circle r={24} fill="none" stroke={hit ? RED : '#FFFFFF'} strokeWidth={6} opacity={0.9} />
              <circle r={12} fill={hit ? RED : '#FFFFFF'} stroke={OUT} strokeWidth={4} />
            </g>
            <Burst t={t} at={p.hit} x={x} y={y} />
            <Cannons t={t} at={p.hit} x={x + 70} y={y - 10} />
          </g>
        );
      })}
      {fleet && u > 0.001 && <Fleet t={t} x={head.x + 50} y={head.y + 20} h={90} flip={head.dx < 0} glowMid={glowMid} />}
    </g>
  );
};
const RaidPills: React.FC<{t: number; cam: {cx: number; cy: number; z: number}; size?: number}> = ({t, cam, size = 50}) => (
  <>
    {TOWNS.map((p, i) => {
      const x = Math.min(1700, Math.max(220, 960 + (p.xy[0] + p.dx - cam.cx) * cam.z)), y = Math.min(940, Math.max(100, 540 + (p.xy[1] + p.dy - cam.cy) * cam.z));
      const hit = t >= p.hit;
      const bump = hit ? 1 + 0.12 * Math.sin(pp(t, p.hit, 0.3) * Math.PI) : 1;
      return (
        <g key={i} transform={`translate(${x} ${y}) scale(${bump}) translate(${-x} ${-y})`}>
          <Pill t={t} at={T.s4 + i * 0.06} text={p.n} x={x} y={y} kind={hit ? 'red' : 'white'} size={size} id={`c07raid-${i}`} />
        </g>
      );
    })}
  </>
);

// S4 · 443.10 · «يضرب قريات ومسقط، ويوصل لخورفكان» — ★ the raid map: our coast burns town after town
const S4CAM = [
  {at: T.s4 - 1, cx: RP(58.9, 23.4)[0], cy: RP(58.9, 23.4)[1], z: 1.35},
  {at: T.s4, cx: RP(58.9, 23.4)[0], cy: RP(58.9, 23.4)[1], z: 1.35},
  {at: T.mus + 0.2, cx: RP(58.3, 23.9)[0], cy: RP(58.3, 23.9)[1], z: 1.38},
  {at: T.kf + 0.26, cx: RP(56.9, 25.1)[0], cy: RP(56.9, 25.1)[1], z: 1.5},
];
export const S4: React.FC<{t: number}> = ({t}) => {
  const cam = keyAt(t, S4CAM, ['cx', 'cy', 'z']);
  return (
    <g>
      <g transform={camT(cam.cx, cam.cy, cam.z)}><RaidMap t={t} id="c07s4" /></g>
      <RaidPills t={t} cam={cam} />
      <Vig id="c07s4v" />
    </g>
  );
};

// ───────────────────────────────────────────────────────────── S5 · 446.22 · «… بلد كبير فيه تجار أغنياء… وينهبها»
export const S5: React.FC<{t: number}> = ({t}) => {
  const PF = {x: 0.5, y: 0.5, s: 1.05}, PT = {x: 0.42, y: 0.56, s: 1.15};
  const pm = plateMap(t, T.s5, 4.4, PF, PT);
  const red = pp(t, T.plunder, 0.6);
  const [shipX, shipY] = move(t, T.s5 + 0.08, [2150, 1250], [1660, 1150], 1.0, ease.out);
  const bob = Math.sin(t * 1.6) * 6;
  const albX = shipX - 250, albY = shipY - 210 + bob;
  const mer = [0.3, 0.37, 0.44].map((u) => pm.at(u, 0.8));
  return (
    <g>
      <PlateWorld t={t} src={BG('khorfakkan-1507')} id="c07s5p" look="natural" at={T.s5} dur={4.4} from={PF} to={PT} />
      <rect x={0} y={0} width={1920} height={1080} fill="#FF4A1A" opacity={0.18 * red} style={{mixBlendMode: 'multiply'}} />
      <PlateFx t={t} kind="dust" density={0.7} />
      {t >= T.plunder && <PlateFx t={t} kind="smoke" density={1} color="#3A3040" />}
      {t >= T.plunder && <PlateFx t={t} kind="embers" density={0.8} />}
      {/* the merchants by the water, their gold sacks */}
      {t >= T.traders - 0.1 && mer.map(([mx, my], i) => {
        const q = popRef(pp(t, T.traders + i * 0.1, 0.3));
        const sk = pp(t, T.plunder + i * 0.1, 0.6);
        const [sx, sy] = move(t, T.plunder + i * 0.1, [mx + 60, my - 20], [albX + 40, albY - 40], 0.6);
        return (
          <g key={i}>
            <g transform={`translate(${mx} ${my}) scale(${q.s}) translate(${-mx} ${-my})`} opacity={q.o}>
              <StoryPerson role="arabMan" rim={CYAN} t={t} x={mx} y={my} s={0.55 * pm.s} id={`c07s5-m${i}`} pose={t >= T.plunder ? 'shock' : 'idle'} />
            </g>
            {sk < 1 && q.o > 0 && (
              <g transform={`translate(${sx} ${sy - Math.sin(sk * Math.PI) * 220})`} opacity={q.o}>
                <path d="M-30 0 Q-38 -46 -12 -56 L-18 -70 L18 -70 L12 -56 Q38 -46 30 0 Z" fill="#E8A92A" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
                <path d="M-14 -58 H14" stroke={OUT} strokeWidth={5} />
                {t < T.plunder && <Sparkle x={10} y={-40} r={14} o={0.5 + 0.5 * Math.sin(t * 5 + i)} />}
              </g>
            )}
          </g>
        );
      })}
      {/* the carrack's prow + Albuquerque at the bow */}
      <g transform={`translate(0 ${bob})`}>
        <Art name="portuguese-carrack" ar={AR.carrack} x={shipX} y={shipY} h={560} flip />
      </g>
      <Albuquerque t={t} x={albX} y={albY + 6} s={0.6} id="c07-albq-s5" flip pose={t >= T.point ? 'point' : 'idle'} />
      <Cannons t={t} at={T.plunder + 0.04} x={shipX - 200} y={shipY - 90} s={1.3} />
      <Flash t={t} at={T.plunder} strength={0.35} color="#FFD9A0" />
      <Bubble t={t} at={T.bubble} lines={['بلد كبير فيه', 'تجار أغنياء']} x={1000} y={300} tx={albX - 40} ty={albY - 330} size={64} out={T.plunder} />
    </g>
  );
};

// ───────────────────────────────────────────────────────────── S6 · 450.60 · «وبعدها يدخل هرمز… سفينة اسمها»
export const S6: React.FC<{t: number}> = ({t}) => {
  const head = RAID_ROUTE.at(RF[6]);
  const cam = keyAt(t, [
    {at: T.s6 - 1, cx: RP(56.9, 25.1)[0], cy: RP(56.9, 25.1)[1], z: 1.5},
    {at: T.s6, cx: RP(56.9, 25.1)[0], cy: RP(56.9, 25.1)[1], z: 1.5},
    {at: T.hormuz + 0.1, cx: RP(56.8, 26.45)[0], cy: RP(56.8, 26.45)[1], z: 1.4},
    {at: T.ships, cx: RP(56.8, 26.45)[0], cy: RP(56.8, 26.45)[1], z: 1.4},
    {at: T.ships + 0.8, cx: head.x + 50, cy: head.y - 30, z: 2.3},
  ], ['cx', 'cy', 'z']);
  const mark = pp(t, T.withHim, 0.3);
  return (
    <g>
      <g transform={camT(cam.cx, cam.cy, cam.z)}><RaidMap t={t} id="c07s6" glowMid={mark} /></g>
      <g opacity={1 - pp(t, T.ships, 0.3)}><RaidPills t={t} cam={cam} /></g>
      {t >= T.withHim && (() => {
        // the middle ship of the fleet (offset 0.1, 0.25 × h from the head)
        const mx = 960 + (head.x + 50 - 0.1 * 90 - cam.cx) * cam.z, my = 540 + (head.y + 20 + 0.25 * 90 - 120 - cam.cy) * cam.z;
        return (
          <>
            <Pill t={t} at={T.withHim} text="؟" x={mx} y={my - 150} kind="gold" size={64} id="c07s6-q" />
            <Sparkle x={mx + 110} y={my - 60} r={22} o={0.5 + 0.5 * Math.sin(t * 5)} color="#FFE08A" />
            <Sparkle x={mx - 120} y={my + 10} r={16} o={0.5 + 0.5 * Math.sin(t * 4 + 1)} color="#FFE08A" />
          </>
        );
      })()}
      {sfx(cueSfx('sparkle', 'c07s6-mark', t >= T.withHim && t < T.withHim + 0.3, 1100, {at: T.withHim, hit: 0.12}))}
      <Vig id="c07s6v" />
    </g>
  );
};

// ───────────────────────────────────────────────────────────── S7 · 454.04 · «فلور دي لامار يعني زهرة البحر»
const HERO = {x: 960, y: 520, h: 520};
export const S7: React.FC<{t: number}> = ({t}) => {
  const fl = pp(t, T.bloom - 0.05, 0.45);
  const [fx, fy] = shipPt(HERO.x, HERO.y + HERO.h / 2, HERO.h, SAIL.u, SAIL.v);
  return (
    <g>
      <NightSky t={t} id="c07s7-sky" />
      <Rays t={t} id="c07s7-rays" tone="orange" x={960} y={500} />
      <RevealRing t={t} at={T.s7 + 0.16} x={HERO.x} y={HERO.y} r={330} />
      <HeroObject t={t} at={T.s7 + 0.06} src={EL('portuguese-carrack')} ar={AR.carrack} x={HERO.x} y={HERO.y} h={HERO.h} glow="#FFC928" enter="zoom" float={false} id="c07s7-ship" />
      {t >= T.bloom - 0.05 && <Flower x={fx} y={fy} r={HERO.h * 0.11} open={ease.out(fl)} t={t} />}
      {sfx(cueSfx('sparkle', 'c07s7-bloom', t >= T.bloom && t < T.bloom + 0.3, fx, {at: T.bloom, hit: 0.2}))}
      {t >= T.bloom + 0.3 && Array.from({length: 6}, (_, i) => {
        const life = ((t - T.bloom - 0.3) * 0.35 + i / 6) % 1;
        return <Petal key={i} x={fx + Math.sin(t + i * 2) * 60 + life * (i % 2 ? 260 : -260)} y={fy + life * 300} rot={t * 90 + i * 60} s={1.2} o={(1 - life) * 0.9} />;
      })}
      <Pill t={t} at={T.flor} text="فلور دي لا مار" x={960} y={170} kind="gold" size={56} id="c07s7-name" />
      <Pill t={t} at={T.bahr} text="زهرة البحر" x={960} y={880} kind="white" size={56} id="c07s7-zahra" />
    </g>
  );
};

// ───────────────────────────────────────────────────────────── S8 · 457.34 · «اسم رومانسي جدًا… لسفينة غزو»
export const S8: React.FC<{t: number}> = ({t}) => {
  const SX = 860, SB = 860, SH = 640;
  const z = moveTo(t, T.s8, 1, 1.22, 1.2);
  const ports = pp(t, T.ports, 0.3);
  const fire = t >= T.fire;
  const burn = pp(t, T.fire, 0.5);
  const sw = pp(t, T.romantic - 0.1, 0.5);
  [0, 1, 2].forEach((i) => cueSfx('thump', `c07s8-port${i}`, t >= T.ports + i * 0.08 && t < T.ports + i * 0.08 + 0.2, SX, {at: T.ports + i * 0.08}));
  return (
    <g>
      <NightSky t={t} id="c07s8-sky" />
      <Rays t={t} id="c07s8-rays" tone={fire ? 'red' : 'orange'} x={SX} y={480} />
      <g transform={camT(lerp(960, SX + 40, ease.inOut(pp(t, T.s8, 1.2))), lerp(540, 600, ease.inOut(pp(t, T.s8, 1.2))), z)}>
        <ellipse cx={SX} cy={SB - SH / 2} rx={SH * 0.7} ry={SH * 0.55} fill={fire ? '#FF5A3D' : '#FF8FB1'} opacity={0.16} />
        <Flor t={t} x={SX} y={SB} h={SH} flower={1} burn={burn} ports={ports} />
        {/* petals swirl around the hull + tiny hearts (sweet, ironic) */}
        {sw > 0 && Array.from({length: 14}, (_, i) => {
          const a = t * 1.3 + (i / 14) * Math.PI * 2;
          const rx = 420, ry = 170;
          const scat = burn;
          const px = SX + Math.cos(a) * rx * (1 + scat * 1.2), py = SB - 200 + Math.sin(a) * ry * (1 + scat) - scat * 120;
          return i % 4 === 3 ? (
            <path key={i} transform={`translate(${px} ${py}) scale(${sw * (1 - scat)})`} d="M0 8 C-14 -4 -10 -16 0 -8 C10 -16 14 -4 0 8 Z" fill="#FFB3CE" stroke={OUT} strokeWidth={2} />
          ) : (
            <Petal key={i} x={px} y={py} rot={a * 80} s={1.5 * sw} o={1 - scat} c={mixH('#FF8FB1', '#3A2A2A', scat)} />
          );
        })}
        {fire && PORTS.map((u, i) => {
          const [px, py] = shipPt(SX, SB, SH, u, PORT_V);
          return <Smoke key={i} t={t} at={T.fire} x={px - 20} y={py} s={1.2} n={5} color="#5A5060" seed={i + 3} />;
        })}
        {fire && PORTS.map((u, i) => {
          const [px, py] = shipPt(SX, SB, SH, u, PORT_V);
          const k = pp(t, T.fire, 0.25);
          return k < 1 ? <circle key={`f${i}`} cx={px} cy={py + 10} r={60 * ease.out(k)} fill="#FFE08A" opacity={1 - k} /> : null;
        })}
      </g>
      <Flash t={t} at={T.fire} strength={0.5} />
      <Stamp t={t} at={T.fire + 0.04} text="غزو" x={860} y={820} size={130} rot={-8} />
    </g>
  );
};

// ───────────────────────────────────────────────────────────── S9 · 459.70 · «بعدها بأربع سنين، البوكارك يحتل ملقا في ماليزيا»
const IR: [[number, number], [number, number]] = [[44, -9], [108, 30]];
const IP = nightProj(IR, 1920, 1080, 0, 0);
const INDIAN_C = ['Indonesia', 'Somalia', 'Iraq', 'Cambodia', 'Thailand', 'Laos', 'Myanmar', 'Vietnam', 'India', 'Bangladesh', 'Bhutan', 'Nepal', 'Pakistan', 'Afghanistan', 'Iran', 'Sri Lanka', 'China', 'Ethiopia', 'Somaliland', 'Kenya'];
const ROUTE2 = poly(([[56.6, 26.5], [58.5, 23.2], [62, 21], [69, 18.5], [73.4, 14.5], [76.2, 7.6], [80.5, 4.9], [88, 5.2], [95, 6.4], [98.5, 4.8], [102.0, 2.4]] as [number, number][]).map(([a, b]) => IP(a, b)));
export const S9: React.FC<{t: number}> = ({t}) => {
  const rp = ease.inOut(pp(t, T.albu + 0.04, 1.06));
  const head = ROUTE2.at(rp);
  const mal = IP(102.25, 2.19);
  const cam = keyAt(t, [{at: T.s9 - 1, cx: 900, cy: 520, z: 1}, {at: T.albu, cx: 900, cy: 520, z: 1}, {at: T.malacca + 0.4, cx: 1180, cy: 580, z: 1.12}], ['cx', 'cy', 'z']);
  const sp = (p: [number, number]): [number, number] => [960 + (p[0] - cam.cx) * cam.z, 540 + (p[1] - cam.cy) * cam.z];
  const M = sp(mal);
  return (
    <g>
      <g transform={camT(cam.cx, cam.cy, cam.z)}>
        <SeaBg id="c07s9" warm={0.25} />
        <NightMap t={t} id="c07s9m" region={IR} mode="paper" min={3} areas={[
          {countries: [...INDIAN_C, 'Saudi Arabia', 'Yemen', 'Oman', 'United Arab Emirates', 'Qatar', 'Kuwait'], fill: SAND_DIM},
          {countries: ['Malaysia'], fill: SAND_DIM},
          {countries: ['Malaysia'], fill: '#57D9FA', at: T.malaysia, spread: [102.25, 2.19], dur: 0.6},
        ]} />
        {/* S4's coast — the four red pins, small */}
        {TOWNS.map((p, i) => {
          const [x, y] = IP(p.ll[0], p.ll[1]);
          return <circle key={i} cx={x} cy={y} r={8} fill={RED} stroke={OUT} strokeWidth={3} opacity={0.7 + 0.3 * Math.sin(t * 3 + i)} />;
        })}
        <Route d={ROUTE2.d} p={rp} id="c07s9r" />
        {rp > 0.01 && rp < 0.999 && <Fleet t={t} x={head.x} y={head.y + 10} h={56} flip={head.dx < 0} />}
        {rp >= 0.999 && <Fleet t={t} x={mal[0] - 80} y={mal[1] + 50} h={56} flip={false} />}
        <Flag x={mal[0] + 6} y={mal[1] - 6} colors={PORT} size={64} t={t} at={T.occupy} />
        {t >= T.malacca && (() => {
          const q = popRef(pp(t, T.malacca, 0.3));
          return <g transform={`translate(${mal[0]} ${mal[1]}) scale(${q.s})`} opacity={q.o}><circle r={18} fill="none" stroke="#FFFFFF" strokeWidth={5} /><circle r={9} fill="#FFFFFF" stroke={OUT} strokeWidth={3} /></g>;
        })()}
      </g>
      <Pill t={t} at={T.malacca} text="ملقا" x={M[0] - 150} y={M[1] + 30} size={50} id="c07s9-ml" />
      <Pill t={t} at={T.malaysia} text="ماليزيا" x={M[0] - 60} y={M[1] - 250} kind="cyan" size={50} id="c07s9-my" />
      <CalendarCard t={t} at={T.four - 0.3} x={1600} y={240} from={0} to={4} dur={0.6} label="سنين" pill="بعدها بأربع سنين" id="c07s9-cal" />
      <Vig id="c07s9v" />
    </g>
  );
};

// ───────────────────────────────────────────────────────────── S10 · 463.36 · «سلطنة إسلامية غنية جدًا… ذهب وجواهر»
export const S10: React.FC<{t: number}> = ({t}) => {
  const PF = {x: 0.5, y: 0.5, s: 1.05}, PT = {x: 0.6, y: 0.52, s: 1.2};
  const pm = plateMap(t, T.s10, 5.7, PF, PT);
  const [sx, sy] = pm.at(0.43, 0.8);
  const [dx, dy] = pm.at(0.515, 0.63);
  const light = pp(t, T.palace, 0.5);
  const rise = moveTo(t, T.s10 + 0.14, 160, 0, 0.5, ease.out);
  const chest = popRef(pp(t, T.gold, 0.3));
  const gems = ease.out(pp(t, T.gems, 0.6));
  return (
    <g>
      <PlateWorld t={t} src={BG('malacca-palace')} id="c07s10p" look="natural" at={T.s10} dur={5.7} from={PF} to={PT} />
      <PlateFx t={t} kind="dust" density={0.9} color="#FFE2A0" />
      {light > 0 && (
        <g opacity={light}>
          <circle cx={dx} cy={dy} r={260 * pm.s} fill="#FFC94A" opacity={0.22} />
          {Array.from({length: 8}, (_, i) => {
            const a = (-160 + i * 20 + Math.sin(t * 0.6) * 4) * (Math.PI / 180), L = 520 * pm.s;
            return <path key={i} d={`M${dx} ${dy} L${dx + Math.cos(a - 0.05) * L} ${dy + Math.sin(a - 0.05) * L} L${dx + Math.cos(a + 0.05) * L} ${dy + Math.sin(a + 0.05) * L} Z`} fill="#FFE8B0" opacity={0.12} />;
          })}
          <circle cx={dx} cy={dy} r={90 * pm.s} fill="#FFF1C8" opacity={0.35 * light} />
        </g>
      )}
      {t >= T.gold && (
        <g transform={`translate(${dx} ${dy + 70 * pm.s}) scale(${chest.s}) translate(${-dx} ${-(dy + 70 * pm.s)})`} opacity={chest.o}>
          <circle cx={dx} cy={dy - 40} r={170} fill={GOLD} opacity={0.25} />
          <Art name="treasure-chest-open" ar={AR.chest} x={dx} y={dy + 70 * pm.s} h={230} />
          <Sparkle x={dx + 60} y={dy - 90} r={20} o={0.5 + 0.5 * Math.sin(t * 5)} />
        </g>
      )}
      {t >= T.gems && (
        <g>
          <Art name="loose-gems" ar={AR.gems} x={dx + 200} y={dy + 90 * pm.s - 60 * gems} h={110} o={gems} />
          {Array.from({length: 6}, (_, i) => {
            const a = (i / 6) * Math.PI * 2;
            return <Sparkle key={i} x={dx + Math.cos(a) * 190 * gems} y={dy - 30 + Math.sin(a) * 120 * gems} r={18} o={(1 - pp(t, T.gems + 0.8, 0.6)) * (0.6 + 0.4 * Math.sin(t * 6 + i))} color="#FFE08A" />;
          })}
      {sfx(cueSfx('sparkle', 'c07s10-gems', t >= T.gems && t < T.gems + 0.3, dx, {at: T.gems, hit: 0.15}))}
        </g>
      )}
      <g transform={`translate(0 ${rise})`} opacity={pp(t, T.s10 + 0.14, 0.3)}>
        <StoryPerson role="sultan" rim={CYAN} t={t} x={sx} y={sy} s={0.8 * pm.s} id="c07s10-sultan" pose={t >= T.palace ? 'point' : 'idle'} />
      </g>
      <Pill t={t} at={T.sultanate} text="سلطنة إسلامية" x={1480} y={170} size={54} id="c07s10-a" />
      <Pill t={t} at={T.rich} text="غنية جدًا" x={1480} y={270} kind="gold" size={54} id="c07s10-b" />
    </g>
  );
};

// ───────────────────────────────────────────────────────────── THE HARBOUR (S11, S12)
const HarbourBg: React.FC<{t: number; id: string}> = ({t, id}) => {
  const g = uid('c07hb', id);
  return (
    <g>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24124A" /><stop offset="0.6" stopColor="#7A3A6A" /><stop offset="1" stopColor="#E07A4A" />
        </linearGradient>
      </defs>
      <rect x={-600} y={-400} width={3200} height={1300} fill={`url(#${g})`} />
      {/* far palace silhouette */}
      <path d="M200 690 L200 600 L300 560 L400 600 L400 540 L470 490 L540 540 L540 600 L640 560 L740 600 L740 690 Z" fill="#3A2048" opacity={0.85} />
      <path d="M-600 700 Q-200 640 200 680 Q900 650 1400 690 Q1900 660 2600 690 L2600 760 L-600 760 Z" fill="#2A1A3E" />
      {[260, 330, 470, 520, 660].map((x, i) => <circle key={x} cx={x} cy={620 + (i % 2) * 30} r={5} fill="#FFD36A" opacity={0.5 + 0.4 * Math.sin(t * 2 + i)} />)}
    </g>
  );
};
const Quay: React.FC<{x0: number; x1: number; y: number}> = ({x0, x1, y}) => (
  <g>
    {Array.from({length: Math.ceil((x1 - x0) / 140)}, (_, i) => <rect key={i} x={x0 + 40 + i * 140} y={y} width={30} height={420} fill="#3A2214" stroke={OUT} strokeWidth={5} />)}
    <rect x={x0} y={y - 26} width={x1 - x0} height={44} fill="#8A5A34" stroke={OUT} strokeWidth={7} />
    {Array.from({length: Math.ceil((x1 - x0) / 90)}, (_, i) => <path key={i} d={`M${x0 + i * 90} ${y - 26} V${y + 18}`} stroke="#5E3A20" strokeWidth={4} />)}
  </g>
);

// S11 · 469.08 · «ويقرر يحمّل الكنز كله على نفس السفينة»
const LOADS = [
  {name: 'treasure-chest-open', ar: AR.chest, h: 150},
  {name: 'gold-bars', ar: AR.bars, h: 100},
  {name: 'loose-gems', ar: AR.gems, h: 100},
  {name: 'treasure-chest-open', ar: AR.chest, h: 150},
];
const sinkAt = (t: number) => T.load.reduce((s, a, i) => s + 16 * ease.out(pp(t, a + 0.42, 0.35)) * (i < 4 ? 1 : 0), 0);
export const S11: React.FC<{t: number}> = ({t}) => {
  const SX = 1240, SB = 820, SH = 560;
  const sink = sinkAt(t);
  const bob = Math.sin(t * 1.4) * 4;
  return (
    <g>
      <HarbourBg t={t} id="c07s11" />
      <Waves t={t} y={740} c1="#1A4A5E" c2="#0A1A2E" amp={6} speed={0.8} id="c07s11-back" />
      <Flor t={t} x={SX} y={SB + sink + bob} h={SH} flower={1} mark={1} />
      <Waves t={t} y={790} c1="#1E5468" c2="#0A1A2E" amp={8} speed={1} id="c07s11-front" x0={500} />
      <Quay x0={-100} x1={620} y={760} />
      {LOADS.map((L, i) => {
        const a = T.load[i];
        if (t < a) return null;
        const k = ease.inOut(pp(t, a, 0.45));
        if (k >= 1) return null;
        const [x, y] = move(t, a, [380, 740], [SX - 40, SB - SH * 0.3], 0.45);
        cueSfx(i % 2 ? 'coins' : 'thump', `c07s11-l${i}`, t >= a + 0.42 && t < a + 0.55, SX, {at: a + 0.42});
        return <Art key={i} name={L.name} ar={L.ar} x={x} y={y - Math.sin(k * Math.PI) * 260} h={L.h * (1 - k * 0.35)} rot={k * 20} />;
      })}
      {/* the pile waiting on the quay */}
      {T.load.map((a, i) => (t < a ? <Art key={i} name={LOADS[i].name} ar={LOADS[i].ar} x={130 + i * 120} y={742} h={LOADS[i].h} /> : null))}
      <Pill t={t} at={T.same} text="نفس السفينة" x={SX} y={160} kind="gold" size={58} id="c07s11-same" />
    </g>
  );
};

// S12 · 471.88 · «المشكلة إن السفينة كانت قديمة وتعبانة، وقباطنته نصحوه… بس هو أصر»
export const S12: React.FC<{t: number}> = ({t}) => {
  const SX = 1260, SB = 900, SH = 920;
  const bob = Math.sin(t * 1.4) * 4;
  const cam = keyAt(t, [
    {at: T.s12 - 1, cx: 1200, cy: 640, z: 1.35},
    {at: T.captains - 0.2, cx: 1200, cy: 640, z: 1.45},
    {at: T.captains + 0.5, cx: 960, cy: 540, z: 1},
  ], ['cx', 'cy', 'z']);
  const crack = ease.inOut(pp(t, T.s12 + 0.08, 0.7));
  const [c0x, c0y] = shipPt(SX, SB + 64 + bob, SH, 0.28, 0.78);
  const plank = pp(t, T.tired, 0.5);
  cueSfx('thump', 'c07s12-plank', t >= T.tired && t < T.tired + 0.2, SX, {at: T.tired});
  const caps = [{x0: -200, x: 300, id: 'a'}, {x0: -400, x: 700, id: 'b'}];
  const albX = moveTo(t, T.insist - 0.6, 2150, 1330, 0.9);
  const walking = t >= T.insist - 0.6 && t < T.insist + 0.3;
  const sp = (x: number, y: number): [number, number] => [960 + (x - cam.cx) * cam.z, 540 + (y - cam.cy) * cam.z];
  return (
    <g>
      <g transform={camT(cam.cx, cam.cy, cam.z)}>
        <HarbourBg t={t} id="c07s12" />
        <Waves t={t} y={740} c1="#1A4A5E" c2="#0A1A2E" amp={6} speed={0.8} id="c07s12-back" />
        <Flor t={t} x={SX} y={SB + 64 + bob} h={SH} flower={1} />
        {/* cracks across the planks */}
        <g fill="none" stroke="#0A0508" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round">
          <path d={`M${c0x} ${c0y} l60 -24 l40 30 l70 -36 l50 20 l80 -30`} pathLength={1} strokeDasharray={`${crack} 1`} />
          <path d={`M${c0x + 160} ${c0y + 40} l50 30 l60 -16 l70 34`} pathLength={1} strokeDasharray={`${crack} 1`} />
          <path d={`M${c0x + 300} ${c0y - 60} l-30 40 l40 30`} pathLength={1} strokeDasharray={`${crack} 1`} />
        </g>
        {/* drips from a seam */}
        {crack > 0.5 && Array.from({length: 3}, (_, i) => {
          const life = ((t - T.s12) * 0.9 + i / 3) % 1;
          return <path key={i} transform={`translate(${c0x + 100 + i * 70} ${c0y + 20 + life * 120})`} d="M0 -10 Q8 4 0 10 Q-8 4 0 -10 Z" fill="#7FD8FF" opacity={1 - life} />;
        })}
        {/* the plank popping loose */}
        {t >= T.tired && (() => {
          const [px, py] = shipPt(SX, SB + 64 + bob, SH, 0.6, 0.83);
          return <rect x={px - 70} y={py - 12} width={140} height={24} rx={6} fill="#8A5A34" stroke={OUT} strokeWidth={5} transform={`rotate(${-28 * ease.out(plank)} ${px - 70} ${py}) translate(0 ${60 * plank * plank})`} />;
        })()}
        <Waves t={t} y={850} c1="#1E5468" c2="#0A1A2E" amp={8} speed={1} id="c07s12-front" />
        <Quay x0={-200} x1={2200} y={960} />
        {/* his captains walk in from the left */}
        {caps.map((c, i) => {
          if (t < T.captains) return null;
          const x = moveTo(t, T.captains + i * 0.15, c.x0, c.x, 0.85);
          const walk = t < T.captains + i * 0.15 + 0.85;
          return <StoryPerson key={c.id} role="sailor" rim={RED} t={t} x={x} y={940} s={0.95} id={`c07s12-cap${c.id}`} pose={walk ? 'walk' : t >= T.advise + i * 0.34 && t < T.insist ? 'talk' : 'idle'} />;
        })}
        {t >= T.insist - 0.6 && <Albuquerque t={t} x={albX} y={940} s={1.0} id="c07-albq-s12" flip={!walking ? false : true} pose={walking ? 'walk' : 'idle'} />}
      </g>
      {(() => {
        const [h1x, h1y] = sp(caps[0].x + 20, 940 - 400);
        const [h2x, h2y] = sp(caps[1].x + 20, 940 - 400);
        return (
          <>
            <Bubble t={t} at={T.advise} lines={['لا تطلع فيها']} x={540} y={300} tx={h1x} ty={h1y} size={60} mark="cross" out={T.insist} />
            <Bubble t={t} at={T.advise2} lines={['لا تطلع فيها']} x={1000} y={410} tx={h2x} ty={h2y} size={60} mark="cross" out={T.insist} />
          </>
        );
      })()}
      <Pill t={t} at={T.old} text="قديمة وتعبانة" x={960} y={150} kind="red" size={58} id="c07s12-old" out={T.captains} />
      <Pill t={t} at={T.insist} text="أصر" x={1330} y={380} kind="red" size={64} id="c07s12-insist" />
      {sfx(cueSfx('thump', 'c07s12-insist', t >= T.insist && t < T.insist + 0.2, 1330, {at: T.insist, hit: 0.12}))}
    </g>
  );
};

// ───────────────────────────────────────────────────────────── S13 · 477.38 · «عاصفة تضربهم قريب من سومطرة… تتكسر على الشعاب»
export const S13: React.FC<{t: number}> = ({t}) => {
  const PF = {x: 0.5, y: 0.5, s: 1.05}, PT = {x: 0.55, y: 0.55, s: 1.15};
  const swX = noise1(t * 0.6, 3) * 10, swY = noise1(t * 0.5, 7) * 8;
  const shipX = moveTo(t, T.out, 2250, 1130, 1.2, ease.out);
  const rock = t >= T.storm ? Math.sin((t - T.storm) * 2.4) * 8 : Math.sin(t * 1.5) * 2;
  const split = ease.out(pp(t, T.breaks, 0.8));
  const jolt = t >= T.breaks ? swingKick(t, T.breaks, 10, 14, 5) : 0;
  const SB = 800, SH = 400, w = SH * AR.carrack;
  const g = uid('c07s13', 'clip');
  const sink = split * 60;
  return (
    <g>
      <g transform={`translate(${swX} ${swY})`}>
        <PlateWorld t={t} src={BG('sumatra-storm')} id="c07s13p" look="natural" at={T.s13} dur={6} from={PF} to={PT} />
        <PlateFx t={t} kind="rain" density={1.6} />
        <defs>
          <clipPath id={`${g}L`}><rect x={-w} y={-SH - 50} width={w + 6} height={SH + 100} /></clipPath>
          <clipPath id={`${g}R`}><rect x={-6} y={-SH - 50} width={w} height={SH + 100} /></clipPath>
        </defs>
        {t >= T.out && (
          <g transform={`translate(${shipX + jolt} ${SB + sink}) rotate(${rock})`}>
            <g clipPath={`url(#${g}L)`} transform={`rotate(${-14 * split}) translate(${-50 * split} 0)`}>
              <Flor t={t} x={0} y={0} h={SH} flip flower={1 - split * 0.6} burn={split * 0.8} />
            </g>
            <g clipPath={`url(#${g}R)`} transform={`rotate(${16 * split}) translate(${60 * split} 0)`}>
              <Flor t={t} x={0} y={0} h={SH} flip flower={1 - split * 0.6} burn={split * 0.8} />
            </g>
          </g>
        )}
        {/* the reef in front */}
        <path d="M900 900 L960 800 L1010 830 L1060 770 L1120 840 L1180 790 L1240 860 L1300 900 Z" fill="#1E1A2E" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
        <path d="M960 800 L990 860 M1060 770 L1080 840" stroke="#3A3650" strokeWidth={6} />
        <Waves t={t} y={850} c1="#1C5A6E" c2="#081428" amp={20} speed={2.2} foam="#CFF6FF" id="c07s13-front" />
        {t >= T.breaks && (() => {
          const k = pp(t, T.breaks, 0.6);
          return k < 1 ? Array.from({length: 10}, (_, i) => {
            const a = Math.PI * (0.1 + (i / 10) * 0.8);
            return <rect key={i} x={shipX + Math.cos(a) * 280 * k} y={820 - Math.sin(a) * 240 * k + k * k * 200} width={30} height={10} rx={3} fill="#8A5A34" stroke={OUT} strokeWidth={3} transform={`rotate(${i * 40 + k * 300} ${shipX + Math.cos(a) * 280 * k} ${820 - Math.sin(a) * 240 * k})`} />;
          }) : null;
        })()}
      </g>
      {/* lightning on «عاصفة» */}
      <Flash t={t} at={T.storm} strength={0.45} color="#CFE0FF" />
      <Flash t={t} at={T.breaks} strength={0.3} color="#FFFFFF" />
      <Pill t={t} at={T.sumatra} text="سومطرة" x={1460} y={170} size={56} id="c07s13-sum" />
      <Pill t={t} at={T.reefs} text="الشعاب" x={760} y={700} kind="red" size={52} id="c07s13-reef" />
    </g>
  );
};

// ───────────────────────────────────────────────────────────── S14 · 483.38 · «أكثر من 400 شخص ماتوا»
export const S14: React.FC<{t: number}> = ({t}) => {
  const q = popRef(pp(t, T.s14 + 0.05, 0.3));
  const fill = pp(t, T.n400, 0.6);
  const die = pp(t, T.dead, 0.8);
  const glow = Math.max(0, 1 - Math.abs(t - 484.7) / 0.35);
  cueSfx('thump', 'c07s14-grid', t >= T.n400 && t < T.n400 + 0.2, 960, {at: T.n400, gain: 0.6});
  return (
    <g>
      <rect x={-100} y={-100} width={2120} height={1280} fill="#060716" />
      <circle cx={300} cy={120} r={500} fill="#6A7AB8" opacity={0.08 + glow * 0.12} />
      <PlateFx t={t} kind="rain" density={0.6} color="#5A6A90" />
      <g transform={`translate(960 190) scale(${q.s}) translate(-960 -190)`} opacity={q.o}>
        <GlowText text="أكثر من 400 شخص" x={960} y={190} size={90} tone="white" id="c07s14-txt" />
      </g>
      {t >= T.n400 && Array.from({length: 400}, (_, i) => {
        const c = i % 20, r = Math.floor(i / 20);
        const x = 960 - 450 + (c + 0.5) * 45, y = 330 + (r + 0.5) * 31;
        const d = Math.hypot(c / 20 - 0.5, r / 20 - 0.5) / 0.71;
        const p = clamp01((fill - d * 0.7) / 0.3);
        if (p <= 0) return null;
        const keep = rand(i * 3.7) < 0.12;
        const dw = clamp01((die - (r / 20) * 0.6) / 0.4);
        const o = p * (keep ? 1 - dw * 0.6 : 1 - dw);
        return o > 0 ? <circle key={i} cx={x} cy={y} r={9 * (0.6 + 0.4 * p)} fill={mixH('#F4F1FF', '#5A5A70', dw)} opacity={o * 0.9} /> : null;
      })}
    </g>
  );
};

// ───────────────────────────────────────────────────────────── THE RAFT (S15, S20)
const RaftWorld: React.FC<{t: number; id: string; x: number; y: number; h: number; s: number; lift: number; wob: number; hand?: boolean}> = ({t, id, x, y, h, s, lift, wob, hand}) => {
  const g = uid('c07raft', id);
  const bob = Math.sin(t * 1.3) * 8;
  const rot = Math.sin(t * 0.9) * 2 + wob;
  const w = h * AR.raft;
  const hipY = y - h * 0.42;
  return (
    <g>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0B0E24" /><stop offset="0.38" stopColor="#3A4060" /><stop offset="0.41" stopColor="#141A36" /><stop offset="1" stopColor="#060818" />
        </linearGradient>
        <clipPath id={`${g}c`}><rect x={-400} y={-900} width={800} height={900 - 105} /></clipPath>
      </defs>
      <rect x={-200} y={-200} width={2320} height={1480} fill={`url(#${g})`} />
      <PlateFx t={t} kind="rain" density={0.5} color="#6A7AA0" />
      <Waves t={t} y={470} c1="#141E3E" c2="#070A1C" amp={6} speed={0.6} foam="#5A6A90" id={`${id}-far`} />
      <g transform={`translate(${x} ${y + bob}) rotate(${rot})`}>
        <ellipse cx={0} cy={-h * 0.15} rx={w * 0.6} ry={h * 0.18} fill="#000" opacity={0.35} />
        <image href={staticFile(EL('wooden-raft'))} x={-w / 2} y={-h} width={w} height={h} />
        {/* Albuquerque sitting (legs hidden by the clip: hips on the deck) */}
        <g transform={`translate(0 ${hipY - y}) rotate(${(1 - lift) * 16})`}>
          <g clipPath={`url(#${g}c)`} transform={`scale(${s})`}>
            <Albuquerque t={t} x={0} y={0} id={`${id}-albq`} pose={hand ? 'up' : 'idle'} helmet={false} />
          </g>
        </g>
      </g>
      <Waves t={t} y={y - h * 0.18 + bob * 0.5} c1="#1A2A50" c2="#070A1C" amp={7} speed={0.9} foam="#7A8AB0" id={`${id}-front`} />
    </g>
  );
};

// S15 · 485.70 · «والبوكيرك نجى على طوف خشب سووه على السريع. والكنز… كله راح.»
export const S15: React.FC<{t: number}> = ({t}) => {
  const lift = ease.inOut(pp(t, T.survived, 0.6));
  const wob = t >= T.quick ? swingKick(t, T.quick, 7, 6, 2.4) : 0;
  const down = moveTo(t, T.treasure, 0, -1080, 0.7);
  const cy = moveTo(t, T.treasure + 0.2, 1080 + 260, 1080 + 620, 1.6, ease.out);
  const dim = 1 - pp(t, T.all, 0.3) * 0.6 - pp(t, T.gone, 0.35) * 0.4;
  const g = uid('c07s15', 'deep');
  return (
    <g>
      <g transform={`translate(0 ${down})`}>
        <RaftWorld t={t} id="c07s15" x={960} y={880} h={470} s={0.98} lift={lift} wob={wob} />
        <defs>
          <linearGradient id={g} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A1636" /><stop offset="1" stopColor="#010208" /></linearGradient>
        </defs>
        <rect x={-200} y={1080} width={2320} height={1200} fill={`url(#${g})`} />
        {t >= T.treasure - 0.2 && (
          <g>
            <circle cx={960} cy={cy - 120} r={300} fill={GOLD} opacity={0.18 * dim} />
            <circle cx={960} cy={cy - 120} r={160} fill="#FFE08A" opacity={0.18 * dim} />
            <g opacity={0.35 + 0.65 * dim}><Art name="treasure-chest-open" ar={AR.chest} x={960} y={cy} h={360} rot={Math.sin(t) * 4} /></g>
            {Array.from({length: 8}, (_, i) => {
              const life = ((t - T.treasure) * 0.8 + i / 8) % 1;
              return <circle key={i} cx={960 + Math.sin(t * 2 + i) * 30 + (i % 3 - 1) * 30} cy={cy - 260 - life * 420} r={6 + 8 * rand(i)} fill="none" stroke="#9FD8FF" strokeWidth={3} opacity={(1 - life) * 0.7} />;
            })}
            {t < T.gone + 0.5 && <Sparkle x={1010} y={cy - 220} r={30 * (1 - pp(t, T.gone, 0.4))} o={1 - pp(t, T.gone, 0.4)} color="#FFF4C9" />}
          </g>
        )}
      </g>
      <Pill t={t} at={T.raft} text="طوف خشب" x={960} y={170} size={56} id="c07s15-raft" out={T.treasure} />
    </g>
  );
};

// ───────────────────────────────────────────────────────────── S16 · 490.62 · «بعض التقديرات المنتشرة تحط قيمته بحوالي مليارين و600 مليون دولار»
export const S16: React.FC<{t: number}> = ({t}) => {
  const SX = 1130;
  return (
    <g>
      <NightSky t={t} id="c07s16-sky" />
      <Rays t={t} id="c07s16-rays" tone="orange" x={SX} y={460} />
      <RevealRing t={t} at={T.s16 + 0.3} x={SX} y={460} r={320} />
      <HeroObject t={t} at={T.s16 + 0.18} src={EL('portuguese-carrack')} ar={AR.carrack} x={SX} y={470} h={420} glow="#FFC928" enter="rise" id="c07s16-ship" />
      <Waves t={t} y={moveTo(t, T.s16, 720, 1000, 0.8)} c1="#0B1430" c2="#02040C" amp={8} speed={0.8} foam="#4A5A80" id="c07s16-sea" />
      <Pill t={t} at={T.est} text="بعض التقديرات المنتشرة" x={SX} y={150} size={52} id="c07s16-est" />
      <WordPop t={t} id="c07s16-w" y={820} size={90} right={SX + 300} out={T.billions - 0.1}
        words={[{w: 'قيمته', at: T.value}, {w: 'بحوالي', at: T.about}]} />
      <CountNumber t={t} at={T.billions} value="مليارين و600 مليون $" x={SX} y={830} size={124} tone="gold" id="c07s16-count" />
    </g>
  );
};

// ───────────────────────────────────────────────────────────── S18 · 495.96 · «وللحين محد لقى السفينة… هي حقنا»
const SR: [[number, number], [number, number]] = [[92, -8], [110, 9]];
const MAP18 = {x: 380, y: 0, w: 1540, h: 1080};
const SP = nightProj(SR, MAP18.w, MAP18.h, MAP18.x, MAP18.y);
export const S18: React.FC<{t: number}> = ({t}) => {
  const [cx, cy] = SP(98.5, 4.5);
  const flags = [
    {at: T.portugal, xy: [520, 470] as [number, number], colors: PORT, name: 'البرتغال', h: false},
    {at: T.indonesia, xy: SP(101.2, -0.8), colors: ['#D2232A', '#FFFFFF'], name: 'إندونيسيا', h: true},
    {at: T.malaysia2, xy: SP(102.6, 4.2), colors: ['#CC0001', '#FFFFFF', '#CC0001', '#FFFFFF', '#CC0001', '#FFFFFF', '#CC0001'], name: 'ماليزيا', h: true},
  ];
  const FS = 96;
  const qPulse = t >= T.nobody ? 1 + 0.18 * Math.sin(pp(t, T.nobody, 0.5) * Math.PI) : 1;
  cueSfx('thump', 'c07s18-q', t >= T.nobody && t < T.nobody + 0.2, cx, {at: T.nobody, gain: 0.6});
  const bub = [{x: 560, y: 210}, {x: 1080, y: 860}, {x: 1560, y: 250}];
  return (
    <g>
      <NightSky t={t} id="c07s18-sky" />
      <NightMap t={t} id="c07s18m" region={SR} mode="neon" neon={CYAN} detail="50m" min={3} x={MAP18.x} y={MAP18.y} w={MAP18.w} h={MAP18.h} areas={[
        {countries: ['Indonesia', 'Malaysia', 'Thailand'], fill: '#121A48'},
      ]} />
      {/* the unknown spot off Sumatra */}
      {[0, 1, 2].map((i) => {
        const life = ((t - T.s18) * 0.4 + i / 3) % 1;
        return <circle key={i} cx={cx} cy={cy} r={60 + life * 140} fill="none" stroke="#9FB4E0" strokeWidth={4} opacity={(1 - life) * 0.5} />;
      })}
      <circle cx={cx} cy={cy} r={130} fill="#E23A4E" opacity={0.06} />
      <circle cx={cx} cy={cy} r={130} fill="none" stroke={RED} strokeWidth={7} strokeDasharray="22 16" transform={`rotate(${t * 6} ${cx} ${cy})`} />
      <g transform={`translate(${cx} ${cy}) scale(${qPulse}) translate(${-cx} ${-cy})`}><GlowText text="؟" x={cx} y={cy + 6} size={130} tone="grey" id="c07s18-q" /></g>
      {/* flags + dotted claim lines */}
      {flags.map((f, i) => {
        const [fx, fy] = f.xy;
        const lp = ease.inOut(pp(t, T.say + i * 0.12, 0.6));
        const top = fy - FS * 2.1 * pp(t, f.at, 0.3);
        return (
          <g key={i}>
            {lp > 0 && <line x1={fx} y1={fy - 20} x2={lerp(fx, cx, lp)} y2={lerp(fy - 20, cy, lp)} stroke="#FFFFFF" strokeWidth={5} strokeDasharray="4 14" strokeLinecap="round" opacity={0.8} />}
            <Flag x={fx} y={fy} colors={f.colors} horizontal={f.h} size={FS} t={t} at={f.at} />
            {i === 2 && t >= f.at && (
              <g>
                <rect x={fx + 4} y={top + 8} width={FS * 0.46} height={FS * 0.62 * 4 / 7} fill="#1A2A7A" stroke={OUT} strokeWidth={2} />
                <circle cx={fx + 4 + FS * 0.2} cy={top + 8 + FS * 0.18} r={FS * 0.12} fill="#FFD200" />
                <circle cx={fx + 4 + FS * 0.24} cy={top + 8 + FS * 0.18} r={FS * 0.1} fill="#1A2A7A" />
                <Sparkle x={fx + 4 + FS * 0.35} y={top + 8 + FS * 0.18} r={FS * 0.07} color="#FFD200" />
              </g>
            )}
            {i === 0 && t >= f.at && <path d={`M${fx - 40} ${fy + 50} l-70 0 m22 -18 l-22 18 l22 18`} stroke="#FFFFFF" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={pp(t, f.at + 0.2, 0.3)} />}
            <Pill t={t} at={f.at + 0.15} text={f.name} x={fx + (i === 0 ? 40 : 0)} y={fy + 50 + (i === 0 ? 60 : 0)} size={50} id={`c07s18-p${i}`} />
            <Bubble t={t} at={T.ours + i * 0.18} lines={['هي حقنا']} x={bub[i].x} y={bub[i].y} tx={fx + 40} ty={top + 30} size={60} />
          </g>
        );
      })}
      <Pill t={t} at={T.ifFound} text="إذا انلقت" x={cx} y={cy + 180} kind="grey" size={50} id="c07s18-if" />
    </g>
  );
};

// ───────────────────────────────────────────────────────────── S19 · 502.92 · «يعني السفينة اللي نهبت سواحلنا… غرقت بنهبها»
export const S19: React.FC<{t: number}> = ({t}) => {
  const cam = {cx: RP(57.5, 25.1)[0], cy: RP(57.5, 25.1)[1], z: 1.02};
  const [sx, sy] = SEA_SHIP;
  const stream = ease.inOut(pp(t, T.looted, 0.7));
  const snap = pp(t, T.sank, 0.25);
  const sinkK = ease.in(pp(t, T.sank, 0.9));
  const tilt = 22 * ease.out(pp(t, T.sank, 0.4));
  const g = uid('c07s19', 'clip');
  const SH = 150;
  return (
    <g>
      <g transform={camT(cam.cx, cam.cy, cam.z)}>
        <RaidMap t={t} id="c07s19" fleet={false} coastGlow={T.coasts} />
        {/* gold streams from each burning pin into ONE ship */}
        {stream > 0 && snap < 1 && TOWNS.map((p, i) => {
          const [x, y] = p.xy;
          const mx = (x + sx) / 2 + (i - 1.5) * 40, my = (y + sy) / 2 - 80;
          const d = `M${x} ${y} Q${mx} ${my} ${sx} ${sy - 50}`;
          return (
            <g key={i} opacity={1 - snap}>
              <path d={d} fill="none" stroke={GOLD} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={`${stream} 1`} opacity={0.35} />
              <path d={d} fill="none" stroke="#FFE08A" strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray="0.02 0.04" strokeDashoffset={-t * 0.25} opacity={stream} />
            </g>
          );
        })}
        <defs><clipPath id={g}><rect x={sx - 400} y={sy - 600} width={800} height={600} /></clipPath></defs>
        {t >= T.looted - 0.2 && (
          <g>
            <circle cx={sx} cy={sy - 60} r={150} fill={GOLD} opacity={0.2 * (1 - sinkK)} />
            <g clipPath={`url(#${g})`}>
              <g transform={`translate(0 ${sinkK * (SH + 30)})`} opacity={popRef(pp(t, T.looted - 0.2, 0.3)).o}>
                <Flor t={t} x={sx} y={sy + 8} h={SH} flower={1} rot={tilt} flip />
              </g>
            </g>
            {t >= T.sank + 0.2 && [0, 1, 2].map((i) => {
              const k = pp(t, T.sank + 0.2 + i * 0.25, 1.1);
              return k > 0 && k < 1 ? <ellipse key={i} cx={sx} cy={sy} rx={40 + 180 * k} ry={(40 + 180 * k) * 0.35} fill="none" stroke="#CFEFFF" strokeWidth={5} opacity={1 - k} /> : null;
            })}
            {t >= T.withLoot - 0.4 && (() => {
              const k = pp(t, T.withLoot - 0.4, 0.4);
              const pop = pp(t, T.withLoot, 0.3);
              return pop < 1 ? (
                <g>
                  {k < 1 || t < T.withLoot ? <circle cx={sx + 10} cy={sy - 10 - 60 * ease.out(k)} r={18} fill="#FFE08A" opacity={0.9} stroke="#FFF4C9" strokeWidth={3} /> : null}
                  {t >= T.withLoot && <Sparkle x={sx + 10} y={sy - 70} r={40 * (1 - pop) + 10} o={1 - pop} color="#FFE08A" />}
                </g>
              ) : null;
            })()}
          </g>
        )}
      </g>
      <RaidPills t={t} cam={cam} size={48} />
      {sfx(cueSfx('pop', 'c07s19-bubble', t >= T.withLoot && t < T.withLoot + 0.2, 1100, {at: T.withLoot}))}
      <Vig id="c07s19v" />
    </g>
  );
};

// ───────────────────────────────────────────────────────────── S20 · 506.12 · «والقائد طلع منها حي… على قطعة خشب»
export const S20: React.FC<{t: number}> = ({t}) => {
  const cam = keyAt(t, [
    {at: T.s20 - 1, cx: 1160, cy: 560, z: 1.0},
    {at: T.s20, cx: 1160, cy: 560, z: 1.0},
    {at: T.plank - 0.1, cx: 1180, cy: 600, z: 1.1},
    {at: T.plank + 0.7, cx: 1220, cy: 680, z: 1.14},
  ], ['cx', 'cy', 'z']);
  cueSfx('thump', 'c07s20-creak', t >= T.plank && t < T.plank + 0.2, 1200, {at: T.plank, gain: 0.6});
  return (
    <g>
      <g transform={camT(cam.cx, cam.cy, cam.z)}>
        <RaftWorld t={t} id="c07s20" x={1230} y={900} h={500} s={1.05} lift={1} wob={0} hand={t >= T.alive} />
      </g>
      <Pill t={t} at={T.alive} text="طلع منها حي" x={1640} y={330} size={56} id="c07s20-alive" />
      <Pill t={t} at={T.plank} text="على قطعة خشب" x={1220} y={900} kind="gold" size={56} id="c07s20-plank" />
    </g>
  );
};

// ───────────────────────────────────────────────────────────── S21 · 508.90 · «طيب، لو لقيناها؟ … الجواب في سفينة ثانية»
const BOARD = board.entries as unknown as Contender[];
const BP = {entries: BOARD, recapAt: board.recapAt};
const CHAMP = {x: 760, top: 836 - 290};
const FLOR_ASIDE = 1050; // flor's podium x after it steps aside for the San José silhouette (checked on a still)
export const S21: React.FC<{t: number}> = ({t}) => {
  const ride = moveTo(t, T.answer, 0, FLOR_ASIDE - CHAMP.x, 0.55);
  return (
    <>
      <NightSky t={t} id="c07s21-sky" />
      <g transform={boardCamT(t, BP)}>
        <GridFloor id="c07s21-floor" t={t} wide />
        <PodiumGame t={t} id="board" {...BP} />
        <g transform={`translate(${t >= T.whom + 0.6 ? ride : 0} 0)`}>
          <LostTag t={t} id="c07s21-tag" x={1520} y={320} s={0.5} at={T.found - 0.1} title="فلور دي لا مار" titleSize={60}
            art={{src: EL('portuguese-carrack'), ar: AR.carrack, h: 170}}
            stamps={[{text: 'ضايعة', tone: 'red', at: T.stampAt}]}
            fly={{at: T.whom, x: CHAMP.x, y: 740, s: 0.3, dur: 0.5}} />
        </g>
      </g>
    </>
  );
};
