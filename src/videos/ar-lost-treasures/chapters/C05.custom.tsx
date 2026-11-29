// Custom shots for C05 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C05 · 282.74–363.30 · «ثروة في كيس زبالة» — James Howells, the 51-character key thrown out with the rubbish.
import React from 'react';
import {staticFile} from 'remotion';
import {clamp01, ease, lerp, noise1, popRef, pressIn, pushT, rand} from '../../../kit/anim';
import {GlowText, GridFloor, NightSky, NPill, RevealRing, Sparkle, WordPop, YearBadge} from '../../../kit/night';
import {Bubble, Mark, Rays, Stamp} from '../../../kit/night-fx';
import {RoomWorld, StoryPerson} from '../../../kit/night-worlds';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {NightMap, nightProj} from '../../../kit/night-maps';
import {Measure} from '../../../kit/night-story';
import {Contender, PodiumGame, boardCamT} from '../../../kit/night-game';
import {Laptop} from '../../../kit/night-ui';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {KeyString, LostTag, SearchBeam} from '../shared';
import {OUT, keyAt, mixH} from '../shared/util';
import {LandfillSlice} from '../../ar-costly-mistakes/shared/LandfillSlice';
import board from '../../../../videos/ar-lost-treasures/board.json';

const SLUG = 'ar-lost-treasures';
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const GOLD = '#FCC018', CYAN = '#57D9FA', GREEN = '#2BD17E', RED = '#E23A4E';

const T = {
  open: 282.74,    // «وكل اللي شفناه لين الحين»
  rings: 283.36,   // «شفناه»
  w1: 284.42,      // «أشياء»
  w2: 284.8,       // «تقدر»
  w3: 285.14,      // «تلمسها»
  gold: 285.64,    // «ذهب»
  dia: 286.48,     // «ألماس»
  amb: 287.38,     // «كهرمان»
  s2: 288.24,      // «اللي بعده…»
  drain: 288.65,   // «بعده»
  ma: 289.28,      // «ما له شكل أصلًا»
  la: 289.45,
  shape: 289.61,   // «شكل»
  asl: 290.18,     // «أصلًا»
  s3: 290.62,      // «صيف 2013»
  map: 290.7,
  year: 290.97,    // «2013»
  wales: 292.66,   // «في ويلز»
  brit: 293.16,    // «ببريطانيا»
  s4: 293.92,      // «مهندس كمبيوتر»
  name: 295.38,    // «اسمه جيمس هاولز»
  tidy: 296.24,    // «يرتب مكتبه»
  drawer: 297.51,  // «هاردين»
  old: 298.52,     // «قديمين في الدرج»
  s5: 299.48,      // «وفي لحظة غلط»
  toss: 300.32,    // «لحظة غلط»
  ghalat: 301.66,  // «الهارد ديسك الغلط»
  gone: 302.08,    // «راح»
  bin: 303.0,      // «في كيس الزبالة»
  s6: 303.56,      // «وانشال للمكب»
  dump: 304.22,    // «للمكب»
  what: 305.04,    // «طيب وش كان فيه؟»
  s7: 305.96,      // «مفتاح»
  notIron: 306.73, // «مو مفتاح حديد»
  digital: 307.86, // «مفتاح رقمي»
  s8: 308.86,      // «سطر واحد»
  n51: 309.8,      // «51»
  chars: 310.24,   // «حرف ورقم»
  wallet: 311.26,  // «يفتح محفظة»
  s9: 312.14,      // «محفظة»
  k8000: 312.84,   // «فيها 8000 بيتكوين»
  glint: 313.54,
  s10: 314.36,     // «هو بنفسه»
  mine: 315.26,    // «طلّعها بالتعدين»
  taps: [315.68, 316.22, 316.76],
  early: 316.36,   // «في بدايات بيتكوين»
  million: 318.46, // «تقريبًا مليون دولار»
  s11: 319.66,     // «مبلغ كبير»
  bag: 320.64,     // «بس»
  notEnd: 320.85,  // «مو نهاية العالم»
  rise: 321.88,    // «المشكلة إن بيتكوين ما وقف»
  s12: 323.96,     // «على مر السنين»
  up1: 325.6,      // «يطلع»
  up2: 326.18,     // «ويطلع»
  look: 327.78,    // «والرجال يطالع في الأرقام»
  s13: 328.28,     // «وهو يعرف»
  glow: 329.76,    // «إن ثروته»
  buried: 330.18,  // «مدفونة»
  km: 331.16,      // «على بعد كم كيلو»
  home: 332.02,    // «من بيته»
  s14: 332.44,     // «ترجّى البلدية»
  council: 333.06, // «البلدية»
  lawsuit: 333.46, // «ورفع قضية»
  jan: 335.22,     // «وفي يناير 2025»
  court: 336.12,   // «المحكمة»
  refused: 337.6,  // «رفضت طلبه»
  s15: 338.36,     // «فقال»
  fist: 338.92,    // «خلاص»
  buy: 339.6,      // «بشتري المكب كامل»
  s16: 340.88,     // «والمكب فيه»
  ton: 342.94,     // «أكثر من مليون و400 ألف طن»
  drive: 344.68,   // «طن زبالة»
  s17: 345.66,     // «وخبير نفايات»
  expert: 345.91,  // «نفايات»
  calc: 346.64,    // «حسبها»
  chance: 348.02,  // «فرصته»
  one: 349.96,     // «واحد»
  n900: 350.58,    // «من 900 مليون»
  s19: 357.44,     // «والغريب إن هالرقم ما يثبت»
  howells: 357.6,
  flicks: [358.68, 359.24, 359.86, 360.34],
  moving: 361.16,  // «ثروته تتحرك»
  buried2: 362.18, // «وهي مدفونة»
  maybe: 362.62,
  out: 363.3,
};

// ─── local helpers ───────────────────────────────────────────────────────────────────────────────────────────────────
const pp = (t: number, at: number, d = 0.3) => clamp01((t - at) / d);
/** pill progress with a pop-out at `out` */
const pio = (t: number, at: number, out?: number) => pp(t, at) * (out === undefined ? 1 : 1 - clamp01((t - out) / 0.2));
/** camera on a world: focus (fx, fy), zoom z */
const camT = (fx: number, fy: number, z: number) => `translate(960 540) scale(${z}) translate(${-fx} ${-fy})`;
/** the reference pop around a point (+ optional sound) */
const Pop: React.FC<{t: number; at: number; x: number; y: number; sfx?: string; out?: number; children: React.ReactNode}> = ({t, at, x, y, sfx, out, children}) => {
  if (sfx) cueSfx(sfx, `c05-pop-${x}-${y}-${at}`, t >= at && t < at + 0.3, x, {at, hit: 0.125});
  if (t < at) return null;
  const q = popRef(pp(t, at));
  const o = out === undefined ? 1 : 1 - clamp01((t - out) / 0.2);
  if (o <= 0) return null;
  return <g transform={`translate(${x} ${y}) scale(${q.s * (0.6 + 0.4 * o)})`} opacity={q.o * o}>{children}</g>;
};
/** an art element centred on (x, y) */
const Art: React.FC<{name: string; x: number; y: number; h: number; ar: number; rot?: number; o?: number; filter?: string}> = ({name, x, y, h, ar, rot = 0, o = 1, filter}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o} style={filter ? {filter} : undefined}>
    <image href={staticFile(EL(name))} x={(-h * ar) / 2} y={-h / 2} width={h * ar} height={h} />
  </g>
);
/** James Howells — man + hoodie + glasses, gold rim */
const Howells: React.FC<{t: number; x: number; y: number; s: number; id: string; pose?: 'idle' | 'point' | 'hold' | 'up' | 'talk' | 'shock' | 'think' | 'cheer' | 'walk'; flip?: boolean; rim?: string}> = ({t, x, y, s, id, pose = 'idle', flip, rim = GOLD}) => (
  <StoryPerson x={x} y={y} s={s} t={t} id={id} role="man" outfit="hoodie" body="#3E5B7A" glasses rim={rim} pose={pose} flip={flip} prop="none" />
);
/** a green ▲ / red ▼ trend arrow (centre x, y) */
const Trend: React.FC<{x: number; y: number; up: boolean; s?: number}> = ({x, y, up, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={70} ry={60} fill={up ? GREEN : RED} opacity={0.3} />
    <path d={up ? 'M0 -46 L44 18 H16 V44 H-16 V18 H-44 Z' : 'M0 46 L44 -18 H16 V-44 H-16 V-18 H-44 Z'} fill={up ? GREEN : RED} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    <path d={up ? 'M-6 -30 L-28 4' : 'M-10 -36 V-22'} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.45} />
  </g>
);
/** a sparkle burst at `at` */
const Burst: React.FC<{t: number; at: number; x: number; y: number; n?: number; d?: number; color?: string}> = ({t, at, x, y, n = 8, d = 140, color = '#FFE7A0'}) => {
  const e = t - at;
  if (e < 0 || e > 1.1) return null;
  return (
    <g>
      {Array.from({length: n}, (_, j) => {
        const a = (j / n) * Math.PI * 2 + rand(j + at) * 0.5, dd = d * ease.out(clamp01(e / 0.6)) * (0.6 + rand(j * 5) * 0.5);
        return <Sparkle key={j} x={x + Math.cos(a) * dd} y={y + Math.sin(a) * dd} r={20 * (1 - clamp01((e - 0.15) / 0.9))} o={1 - clamp01((e - 0.4) / 0.7)} color={color} />;
      })}
    </g>
  );
};
/** a soft radial glow */
const Glow: React.FC<{x: number; y: number; r: number; color: string; o?: number; id: string}> = ({x, y, r, color, o = 1, id}) => (
  <g opacity={o}>
    <defs>
      <radialGradient id={`c05g-${id}`}><stop offset="0" stopColor={color} stopOpacity={0.85} /><stop offset="0.45" stopColor={color} stopOpacity={0.35} /><stop offset="1" stopColor={color} stopOpacity={0} /></radialGradient>
    </defs>
    <circle cx={x} cy={y} r={r} fill={`url(#c05g-${id})`} />
  </g>
);
/** a black bin bag (code-drawn): open 1 = ruffled open mouth, 0 = tied with a knot. (x, y) = bottom centre, h = height */
const BinBag: React.FC<{x: number; y: number; h: number; open: number; rot?: number; squash?: number; o?: number; inner?: string}> = ({x, y, h, open, rot = 0, squash = 0, o = 1, inner = '#05030F'}) => {
  const w = h * 0.86, mw = lerp(w * 0.12, w * 0.78, open); // mouth width
  const top = -h * 0.82;
  const body = `M${-mw / 2} ${top} C${-w * 0.62} ${-h * 0.55} ${-w * 0.58} ${-h * 0.06} ${-w * 0.34} 0 H${w * 0.34} C${w * 0.58} ${-h * 0.06} ${w * 0.62} ${-h * 0.55} ${mw / 2} ${top} Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${1 + squash * 0.12} ${1 - squash * 0.12})`} opacity={o}>
      <ellipse cx={0} cy={4} rx={w * 0.42} ry={h * 0.05} fill="#000" opacity={0.35} />
      <path d={body} fill="#1C1A2A" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M${-w * 0.3} ${-h * 0.62} C${-w * 0.42} ${-h * 0.4} ${-w * 0.38} ${-h * 0.18} ${-w * 0.24} ${-h * 0.08}`} fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.16} />
      <path d={`M${w * 0.06} ${-h * 0.7} Q${w * 0.12} ${-h * 0.4} ${w * 0.04} ${-h * 0.16}`} fill="none" stroke="#3A3650" strokeWidth={5} opacity={0.8} />
      {open > 0.05 && (
        <g>
          <ellipse cx={0} cy={top} rx={mw / 2} ry={h * 0.07 * open + 2} fill={inner} stroke={OUT} strokeWidth={7} />
          {Array.from({length: 7}, (_, i) => {
            const u = -1 + (2 * i) / 6;
            return <path key={i} d={`M${u * mw * 0.45} ${top - 2} l${6 + 4 * (i % 2)} ${-14 * open}`} stroke="#2A2740" strokeWidth={9} strokeLinecap="round" />;
          })}
        </g>
      )}
      {open < 0.6 && (
        <g opacity={clamp01((0.6 - open) / 0.3)}>
          <path d={`M-4 ${top + 4} C-${w * 0.3} ${top - h * 0.16} -${w * 0.3} ${top - h * 0.02} -6 ${top - 6}`} fill="#1C1A2A" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
          <path d={`M4 ${top + 4} C${w * 0.3} ${top - h * 0.18} ${w * 0.3} ${top - h * 0.02} 6 ${top - 6}`} fill="#1C1A2A" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
          <circle cx={0} cy={top} r={h * 0.05} fill="#2A2740" stroke={OUT} strokeWidth={6} />
        </g>
      )}
    </g>
  );
};
/** a dark glass hardware wallet with a round keyhole lock; open 0..1 lifts the lid, glow 0..1 lights the lock */
const GlassWallet: React.FC<{x: number; y: number; w?: number; h?: number; open?: number; glow?: number}> = ({x, y, w = 440, h = 270, open = 0, glow = 0}) => {
  const lidH = h * 0.36;
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <linearGradient id="c05-wal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24305E" /><stop offset="1" stopColor="#0B1026" /></linearGradient>
      </defs>
      <ellipse cx={0} cy={h / 2 + 12} rx={w * 0.48} ry={18} fill="#000" opacity={0.4} />
      <rect x={-w / 2 - 30} y={-h / 2 - 30} width={w + 60} height={h + 60} rx={70} fill={CYAN} opacity={0.12 + 0.25 * glow + 0.2 * open} />
      {/* inside light when open */}
      {open > 0 && <rect x={-w / 2 + 18} y={-h / 2 + 8} width={w - 36} height={40} rx={18} fill="#BFF4FF" opacity={0.85 * open} />}
      <rect x={-w / 2} y={-h / 2 + lidH} width={w} height={h - lidH} rx={34} fill="url(#c05-wal)" stroke={OUT} strokeWidth={10} />
      <rect x={-w / 2 + 14} y={-h / 2 + lidH + 12} width={w - 28} height={h - lidH - 24} rx={24} fill="none" stroke={CYAN} strokeWidth={5} opacity={0.8} />
      {/* lid: flips up around its top edge */}
      <g transform={`translate(0 ${-h / 2}) scale(1 ${1 - 1.5 * open}) translate(0 ${h / 2})`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={lidH + 20} rx={34} fill="#1E2A54" stroke={OUT} strokeWidth={10} />
        <path d={`M${-w / 2 + 40} ${-h / 2 + 22} H${w / 2 - 90}`} stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" opacity={0.3} />
      </g>
      {/* the lock */}
      <g transform={`translate(0 ${lidH * 0.45 + 10})`}>
        <circle r={58} fill={CYAN} opacity={0.35 * glow} />
        <circle r={46} fill="#C9D3E8" stroke={OUT} strokeWidth={8} />
        <circle r={34} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.5} />
        <circle cy={-8} r={11} fill={glow > 0.5 ? '#E6FBFF' : OUT} />
        <path d="M-7 -2 L-11 22 H11 L7 -2 Z" fill={glow > 0.5 ? '#E6FBFF' : OUT} />
      </g>
    </g>
  );
};
/** a bitcoin coin (library art, ₿ symbol only) */
const Coin: React.FC<{x: number; y: number; h?: number; rot?: number; o?: number}> = ({x, y, h = 110, rot = 0, o = 1}) => <Art name="bitcoin-coin" x={x} y={y} h={h} ar={0.981} rot={rot} o={o} />;
/** pile slot i of a coin heap centred at (cx, base): rows of 5, 4, 3, 2, 1 */
const pileSlot = (i: number, cx: number, base: number, d = 92): [number, number] => {
  const rows = [5, 4, 3, 2, 1];
  let r = 0, k = i;
  while (r < rows.length - 1 && k >= rows[r]) { k -= rows[r]; r++; }
  const n = rows[r];
  return [cx + (k - (n - 1) / 2) * d + (rand(i * 3.3) - 0.5) * 14, base - 50 - r * d * 0.55];
};
/** a ballistic arc from a to b over dur seconds starting at `at`; peak = arc height */
const arc = (t: number, at: number, a: [number, number], b: [number, number], dur: number, peak: number): [number, number, number] => {
  const u = clamp01((t - at) / dur);
  const k = u; // ballistic: even speed sideways, the arc gives the ease
  return [lerp(a[0], b[0], k), lerp(a[1], b[1], k) - peak * 4 * k * (1 - k), u];
};
/** the room at night (RoomWorld + a rainy grey-green Welsh night in the window + dim light) */
const NightRoom: React.FC<{t: number; id: string; dim?: number}> = ({t, id, dim = 0.5}) => (
  <g>
    <RoomWorld t={t} id={id} />
    <defs>
      <clipPath id={`${id}-win`}><rect x={1378} y={103} width={404} height={449} rx={18} /></clipPath>
      <linearGradient id={`${id}-ns`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A2340" /><stop offset="1" stopColor="#2C4A48" /></linearGradient>
    </defs>
    <g clipPath={`url(#${id}-win)`}>
      <rect x={1370} y={95} width={420} height={465} fill={`url(#${id}-ns)`} />
      <path d="M1370 470 Q1470 410 1560 440 T1790 420 V560 H1370 Z" fill="#1B3A30" />
      <path d="M1370 520 Q1500 480 1640 500 T1790 490 V560 H1370 Z" fill="#132A24" />
      {Array.from({length: 26}, (_, i) => {
        const per = 0.5 + rand(i * 2.1) * 0.3, ph = ((t + rand(i * 7.7) * per) % per) / per;
        const rx = 1370 + rand(i * 3.7) * 440 - ph * 40, ry = 80 + ph * 520;
        return <line key={i} x1={rx} y1={ry} x2={rx - 8} y2={ry + 34} stroke="#BFD6E8" strokeWidth={3} opacity={0.5} />;
      })}
    </g>
    <rect x={1370} y={95} width={420} height={465} rx={22} fill="none" stroke="#1E1210" strokeWidth={16} />
    <line x1={1580} y1={95} x2={1580} y2={560} stroke="#1E1210" strokeWidth={12} />
    <line x1={1370} y1={327} x2={1790} y2={327} stroke="#1E1210" strokeWidth={12} />
    <rect x={-20} y={-20} width={1960} height={1120} fill="#0A0626" opacity={dim} />
  </g>
);
/** an old CRT-style monitor on a desk: (x, base) = bottom centre; lit 0..1 */
const Monitor: React.FC<{t: number; x: number; base: number; lit: number}> = ({t, x, base, lit}) => (
  <g transform={`translate(${x} ${base})`}>
    <Glow x={0} y={-150} r={330} color={CYAN} o={0.5 * lit} id="mon" />
    <path d="M-50 0 L-34 -40 H34 L50 0 Z" fill="#4A4D63" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-160} y={-270} width={320} height={236} rx={22} fill="#565A72" stroke={OUT} strokeWidth={9} />
    <rect x={-136} y={-248} width={272} height={186} rx={14} fill={mixH('#10131F', '#0E3B4E', lit)} stroke={OUT} strokeWidth={6} />
    {lit > 0 && Array.from({length: 5}, (_, i) => (
      <rect key={i} x={-112} y={-228 + i * 32} width={60 + ((i * 53 + Math.floor(t * 3) * 17) % 140)} height={12} rx={6} fill={CYAN} opacity={0.75 * lit} />
    ))}
    <path d="M-130 -258 H90" stroke="#FFFFFF" strokeWidth={6} opacity={0.25} strokeLinecap="round" />
  </g>
);
/** a computer tower: (x, base) bottom centre; vents glow cyan */
const Tower: React.FC<{t: number; x: number; base: number; w?: number; h?: number; glow?: number; kick?: number}> = ({t, x, base, w = 120, h = 260, glow = 0.6, kick = 0}) => (
  <g transform={`translate(${x} ${base}) rotate(${kick * 2})`}>
    <Glow x={0} y={-h / 2} r={w * 1.3} color={CYAN} o={0.4 * glow} id={`tw${w}`} />
    <rect x={-w / 2} y={-h} width={w} height={h} rx={w * 0.12} fill="#3E4258" stroke={OUT} strokeWidth={9} />
    <rect x={-w / 2 + w * 0.12} y={-h + h * 0.08} width={w * 0.76} height={h * 0.12} rx={6} fill="#2A2D40" stroke={OUT} strokeWidth={4} />
    {Array.from({length: 5}, (_, i) => (
      <rect key={i} x={-w * 0.3} y={-h * 0.62 + i * h * 0.08} width={w * 0.6} height={h * 0.035} rx={4} fill={CYAN} opacity={(0.35 + 0.5 * glow) * (0.75 + 0.25 * Math.sin(t * 3 + i))} />
    ))}
    <circle cx={w * 0.28} cy={-h + h * 0.28} r={w * 0.05} fill={GREEN} opacity={0.6 + 0.4 * Math.sin(t * 6)} />
    <rect x={-w / 2 + 10} y={-h + 12} width={w * 0.12} height={h * 0.7} rx={5} fill="#FFFFFF" opacity={0.14} />
  </g>
);
/** a small gold pickaxe; pivot (x, y) = the grip end; rot in degrees */
const Pickaxe: React.FC<{x: number; y: number; rot: number; s?: number}> = ({x, y, rot, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-11} y={-230} width={22} height={240} rx={10} fill="#8A5530" stroke={OUT} strokeWidth={7} />
    <path d="M-120 -196 Q0 -262 120 -196 L112 -180 Q0 -232 -112 -180 Z" fill={GOLD} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-90 -205 Q0 -245 80 -212" fill="none" stroke="#FFF4C9" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
    <rect x={-20} y={-232} width={40} height={42} rx={8} fill="#C89A2A" stroke={OUT} strokeWidth={6} />
  </g>
);

// ─── S1 + S2 · the night stage: three things you can touch → outlines → a shapeless glow ────────────────────────────
const RING_Y = 760;
const THINGS = [
  {name: 'imperial-golden-egg', ar: 0.619, h: 340, label: 'ذهب', at: T.gold, x: 1600},
  {name: 'yellow-diamond', ar: 1.245, h: 220, label: 'ألماس', at: T.dia, x: 1250},
  {name: 'amber-panel', ar: 0.71, h: 340, label: 'كهرمان', at: T.amb, x: 900},
];
const RING4 = 600;
const FloorRing: React.FC<{x: number; p: number; color?: string; dash?: boolean}> = ({x, p, color = GOLD, dash}) => {
  if (p <= 0) return null;
  const q = popRef(p);
  return (
    <g transform={`translate(${x} ${RING_Y}) scale(${q.s})`} opacity={q.o}>
      <ellipse rx={170} ry={44} fill={color} opacity={0.14} />
      <ellipse rx={140} ry={34} fill="none" stroke={color} strokeWidth={10} opacity={0.35} />
      <ellipse rx={140} ry={34} fill="none" stroke={mixH(color, '#FFFFFF', 0.45)} strokeWidth={4} strokeDasharray={dash ? '18 14' : undefined} />
    </g>
  );
};
/** the white outline of an image (dilated alpha minus alpha) */
const GhostDefs = () => (
  <defs>
    <filter id="c05-ghost" x="-15%" y="-15%" width="130%" height="130%">
      <feMorphology in="SourceAlpha" operator="dilate" radius={5} result="d" />
      <feComposite in="d" in2="SourceAlpha" operator="out" result="o" />
      <feFlood floodColor="#FFFFFF" />
      <feComposite in2="o" operator="in" />
    </filter>
  </defs>
);
/** the shapeless "information": a soft drifting mist of cyan light with digits and dots swirling inside */
const InfoMist: React.FC<{t: number; x: number; y: number; p: number}> = ({t, x, y, p}) => {
  if (p <= 0) return null;
  const k = ease.out(p);
  return (
    <g opacity={k}>
      <defs><filter id="c05-mist" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation={34} /></filter></defs>
      <g filter="url(#c05-mist)">
        {Array.from({length: 6}, (_, i) => (
          <ellipse key={i} cx={x + 90 * noise1(t * 0.5 + i * 3, 11)} cy={y - 40 * k - 70 * noise1(t * 0.4 + i * 5, 12)} rx={(120 + 50 * rand(i)) * k} ry={(90 + 40 * rand(i + 4)) * k}
            fill={i % 2 ? CYAN : '#9BEBFF'} opacity={0.55} />
        ))}
      </g>
      {Array.from({length: 16}, (_, i) => {
        const a = t * (0.7 + rand(i) * 0.6) * (i % 2 ? 1 : -1) + rand(i * 3) * 6.28;
        const r = (60 + rand(i * 5) * 140) * k;
        const dx = Math.cos(a) * r, dy = Math.sin(a) * r * 0.65 - 40 * k;
        const isDot = rand(i * 9) < 0.45;
        return isDot
          ? <circle key={i} cx={x + dx} cy={y + dy} r={9} fill="#E6FBFF" stroke={OUT} strokeWidth={3} opacity={0.85} />
          : <text key={i} x={x + dx} y={y + dy} fontSize={48} fontWeight={800} textAnchor="middle" dominantBaseline="central" fill="#E6FBFF" stroke={OUT} strokeWidth={5} paintOrder="stroke" opacity={0.8}>{String(Math.floor(rand(i * 7) * 10))}</text>;
      })}
      <g transform={`translate(${x} ${y - 70 * k + 10 * Math.sin(t * 2)}) scale(${popRef(p).s})`}>
        <GlowText text="؟" x={0} y={0} size={150} tone="gold" id="c05-mistq" />
      </g>
    </g>
  );
};
const TouchStage: React.FC<{t: number; drain: number; ring4: number; mist: number}> = ({t, drain, ring4, mist}) => (
  <g>
    <GhostDefs />
    <NightSky t={t} id="c05s1-sky" />
    <GridFloor id="c05s1-floor" t={t} wide />
    {THINGS.map((th, i) => <FloorRing key={th.name} x={th.x} p={pp(t, T.rings + i * 0.1)} />)}
    <FloorRing x={RING4} p={ring4} color={CYAN} dash />
    {THINGS.map((th) => {
      if (t < th.at - 0.05) return null;
      const q = popRef(pp(t, th.at - 0.05));
      const cy = RING_Y - th.h / 2 - 8 + 6 * Math.sin(t * 2 + (th.x % 7));
      return (
        <g key={th.name} transform={`translate(${th.x} ${cy}) scale(${q.s}) translate(${-th.x} ${-cy})`} opacity={q.o}>
          {drain < 1 && <Glow x={th.x} y={cy} r={th.h * 0.75} color={GOLD} o={0.4 * (1 - drain)} id={`th-${th.x}`} />}
          {drain < 1 && <Art name={th.name} x={th.x} y={cy} h={th.h} ar={th.ar} o={1 - drain} />}
          {drain > 0 && <g opacity={0.85 * drain}><Art name={th.name} x={th.x} y={cy} h={th.h} ar={th.ar} filter="url(#c05-ghost)" /></g>}
        </g>
      );
    })}
    {THINGS.map((th) => <RevealRing key={th.name + 'r'} t={t} at={th.at} x={th.x} y={RING_Y - th.h / 2} r={150} boom={false} />)}
    {THINGS.map((th) => <NPill key={th.name + 'p'} text={th.label} x={th.x} y={RING_Y + 92} size={48} kind="white" id={`c05s1-${th.x}`} p={pp(t, th.at + 0.05) * (1 - drain)} />)}
    <InfoMist t={t} x={RING4} y={RING_Y - 170} p={mist} />
  </g>
);

// S1 · 282.74 · «وكل اللي شفناه لين الحين أشياء تقدر تلمسها. ذهب، ألماس، كهرمان.»
export const S1: React.FC<{t: number}> = ({t}) => (
  <>
    <TouchStage t={t} drain={0} ring4={0} mist={0} />
    <WordPop t={t} id="c05s1-h" y={190} size={100} right={1700}
      words={[{w: 'أشياء', at: T.w1}, {w: 'تقدر', at: T.w2}, {w: 'تلمسها', at: T.w3, tone: 'gold'}]} />
  </>
);

// S2 · 288.24 · «اللي بعده… ما له شكل أصلًا.» — same stage (a cut, own camera continuing S1's drift)
export const S2: React.FC<{t: number}> = ({t}) => {
  const fx = moveTo(t, T.drain, 960, 700, 0.9);
  const z = moveTo(t, T.drain, 1, 1.28, 0.9);
  const drain = ease.inOut(pp(t, T.drain, 0.5));
  cueSfx('swish', 'c05s2-pan', t >= T.drain && t < T.drain + 0.3, 900, {at: T.drain, hit: 0.3, gain: 0.7});
  return (
    <>
      <g transform={pushT(t, T.open)}>
        <g transform={camT(fx, lerp(540, 580, (z - 1) / 0.28), z)}>
          <TouchStage t={t} drain={drain} ring4={pp(t, T.drain + 0.2)} mist={pp(t, T.shape - 0.1, 0.6)} />
        </g>
      </g>
      <WordPop t={t} id="c05s2-h" y={170} size={110} right={1760}
        words={[{w: 'ما', at: T.ma}, {w: 'له', at: T.la}, {w: 'شكل', at: T.shape, tone: 'gold'}, {w: 'أصلًا', at: T.asl}]} />
    </>
  );
};

// ─── S3 · 290.62 · «صيف 2013، في ويلز ببريطانيا» — neon Britain ─────────────────────────────────────────────────────
const UK: [[number, number], [number, number]] = [[-11, 49.5], [2.5, 59.5]];
const MAP3 = {x: 360, y: 40, w: 1200, h: 1000};
export const S3: React.FC<{t: number}> = ({t}) => {
  const pj = nightProj(UK, MAP3.w, MAP3.h, MAP3.x, MAP3.y);
  const [wx, wy] = pj(-3.8, 52.3);
  const [bx, by] = pj(-1.4, 54.4);
  const z = moveTo(t, T.s3, 1, 1.14, 3.2);
  const k = (z - 1) / 0.14;
  const pinAt = T.wales - 0.12;
  const pinY = t < pinAt ? -999 : move(t, pinAt, [wx, wy - 260], [wx, wy], 0.35, ease.in)[1];
  cueSfx('pop', 'c05s3-pin', t >= pinAt && t < pinAt + 0.3, wx, {at: pinAt, hit: 0.32});
  const pr = (t - T.wales) % 1.2;
  return (
    <>
      <NightSky t={t} id="c05s3-sky" />
      <g transform={camT(lerp(960, wx, k * 0.4), lerp(540, wy, k * 0.4), z)}>
        <NightMap t={t} id="c05s3-map" mode="neon" neon={CYAN} region={UK} x={MAP3.x} y={MAP3.y} w={MAP3.w} h={MAP3.h} min={2}
          areas={[{countries: ['Ireland', 'France', 'Belgium', 'Netherlands'], fill: '#0A1238', at: T.map, outline: '#3A4C8A'}, {countries: ['United Kingdom'], fill: '#0B1A44', at: T.map + 0.05}]} />
        {t >= T.wales && <ellipse cx={wx} cy={wy} rx={30 + 110 * ease.out(pr / 1.2)} ry={(30 + 110 * ease.out(pr / 1.2)) * 0.6} fill="none" stroke={GREEN} strokeWidth={6} opacity={0.8 * (1 - pr / 1.2)} />}
        {pinY > -999 && (
          <g transform={`translate(${wx} ${pinY})`}>
            <ellipse cx={0} cy={4} rx={30} ry={9} fill="#000" opacity={0.4} />
            <path d="M0 0 C-14 -30 -44 -52 -44 -86 A44 44 0 0 1 44 -86 C44 -52 14 -30 0 0 Z" fill={GOLD} stroke={OUT} strokeWidth={7} />
            <circle cx={0} cy={-86} r={16} fill="#7A4A00" />
          </g>
        )}
      </g>
      <PlateFx t={t} kind="rain" density={0.5} />
      <NPill text="ويلز" x={lerp(960, 960 + (wx - 960) * 1.0, 1) - 230} y={wy - 30} size={56} kind="white" id="c05s3-w" p={pp(t, T.wales + 0.1)} />
      <NPill text="بريطانيا" x={bx + 260} y={by - 40} size={52} kind="white" id="c05s3-b" p={pp(t, T.brit)} />
      <YearBadge t={t} at={T.year} year={2013} from={2025} x={1640} y={200} label="صيف" id="c05s3-y" />
    </>
  );
};

// ─── S4 · 293.92 · «مهندس كمبيوتر اسمه جيمس هاولز يرتب مكتبه. عنده هاردين قديمين في الدرج.» ─────────────────────
const DESK = {x0: 960, x1: 1860, top: 690};
const DRAW = {x0: 1390, x1: 1740, y: 722};
const Desk: React.FC<{t: number; drawer: number; drives: number; glint: number}> = ({t, drawer, drives, glint}) => {
  const k = ease.out(drawer);
  const dx = (DRAW.x0 + DRAW.x1) / 2;
  return (
    <g>
      {/* legs */}
      <rect x={DESK.x0 + 30} y={DESK.top + 20} width={34} height={960 - DESK.top - 20} fill="#4A2E18" stroke={OUT} strokeWidth={7} />
      <rect x={DESK.x1 - 64} y={DESK.top + 20} width={34} height={960 - DESK.top - 20} fill="#4A2E18" stroke={OUT} strokeWidth={7} />
      {/* drawer box (fixed) + open tray */}
      <rect x={DRAW.x0} y={DRAW.y} width={DRAW.x1 - DRAW.x0} height={86} fill="#3A2414" stroke={OUT} strokeWidth={7} />
      {k > 0 && <path d={`M${DRAW.x0 - 14 * k} ${DRAW.y + 10} H${DRAW.x1 + 14 * k} L${DRAW.x1 + 24 * k} ${DRAW.y + 10 + 64 * k} H${DRAW.x0 - 24 * k} Z`} fill="#140A06" stroke={OUT} strokeWidth={6} />}
      {/* top */}
      <rect x={DESK.x0} y={DESK.top} width={DESK.x1 - DESK.x0} height={34} rx={8} fill="#7A4E2A" stroke={OUT} strokeWidth={8} />
      <path d={`M${DESK.x0 + 20} ${DESK.top + 9} H${DESK.x1 - 220}`} stroke="#FFFFFF" strokeWidth={5} opacity={0.18} strokeLinecap="round" />
      {/* the two identical drives rise out of the open drawer */}
      {drives > 0 && [dx - 92, dx + 92].map((x, i) => {
        const q = popRef(clamp01((drives - i * 0.15) / 0.85));
        const y = DRAW.y - 40 - 40 * ease.out(clamp01(drives - i * 0.15));
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${q.s})`} opacity={q.o}>
            <Glow x={0} y={0} r={120} color={CYAN} o={0.35} id={`drv${i}`} />
            <Art name="hard-drive-blank" x={0} y={0} h={140} ar={1.172} />
          </g>
        );
      })}
      {glint > 0 && [dx - 92, dx + 92].map((x, i) => <Burst key={i} t={t} at={T.old + i * 0.12} x={x + 40} y={DRAW.y - 110} n={6} d={80} color="#E6FBFF" />)}
      {/* drawer front slides out */}
      <g transform={`translate(0 ${64 * k}) translate(${dx} ${DRAW.y + 43}) scale(${1 + 0.06 * k}) translate(${-dx} ${-(DRAW.y + 43)})`}>
        <rect x={DRAW.x0 - 6} y={DRAW.y + 4} width={DRAW.x1 - DRAW.x0 + 12} height={78} rx={8} fill="#6A4222" stroke={OUT} strokeWidth={8} />
        <rect x={dx - 50} y={DRAW.y + 34} width={100} height={18} rx={9} fill="#C9A15A" stroke={OUT} strokeWidth={5} />
      </g>
    </g>
  );
};
export const S4: React.FC<{t: number}> = ({t}) => {
  const lit = pp(t, T.s4 - 0.1, 0.4);
  const tidy = ease.inOut(pp(t, T.tidy, 0.8));
  const drawer = pp(t, T.drawer - 0.12, 0.45);
  cueSfx('pop', 'c05s4-tidy1', t >= T.tidy && t < T.tidy + 0.3, 1100, {at: T.tidy, hit: 0.2, gain: 0.7});
  cueSfx('pop', 'c05s4-tidy2', t >= T.tidy + 0.45 && t < T.tidy + 0.75, 1260, {at: T.tidy + 0.45, hit: 0.2, gain: 0.7});
  const pose = t >= T.drawer ? 'point' : t >= T.tidy ? 'hold' : 'idle';
  return (
    <>
      <NightRoom t={t} id="c05s4-room" dim={0.42} />
      <Monitor t={t} x={1560} base={DESK.top} lit={lit} />
      <Tower t={t} x={1790} base={DESK.top} glow={0.5} />
      {/* tidying: papers slide into one stack, the mug slides aside, a cable coils */}
      {[0, 1, 2].map((i) => {
        const x0 = 1010 + i * 90, r0 = [-14, 9, -6][i];
        return <rect key={i} x={lerp(x0, 1040, tidy)} y={DESK.top - 12 - i * 9 * tidy} width={150} height={14} rx={3} fill="#E8E4F0" stroke={OUT} strokeWidth={5}
          transform={`rotate(${lerp(r0, 0, tidy)} ${lerp(x0, 1040, tidy) + 75} ${DESK.top - 6})`} />;
      })}
      <g transform={`translate(${moveTo(t, T.tidy + 0.4, 1290, 1250, 0.4)} ${DESK.top})`}>
        <path d="M-30 0 V-70 H30 V0 Z" fill="#C84A3A" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
        <path d="M30 -56 Q54 -50 52 -32 Q50 -16 30 -18" fill="none" stroke={OUT} strokeWidth={8} />
        <path d="M-20 -60 V-14" stroke="#FFFFFF" strokeWidth={6} opacity={0.3} strokeLinecap="round" />
      </g>
      <Desk t={t} drawer={drawer} drives={pp(t, T.drawer + 0.1, 0.6)} glint={t >= T.old ? 1 : 0} />
      <Howells t={t} x={760} y={980} s={1.6} id="c05-how4" pose={pose} />
      <NPill text="مهندس كمبيوتر" x={1560} y={360} size={48} kind="white" id="c05s4-eng" p={pio(t, T.s4 + 0.1, T.name + 0.6)} />
      <NPill text="جيمس هاولز" x={760} y={230} size={56} kind="gold" id="c05s4-name" p={pp(t, T.name)} />
    </>
  );
};

// ─── S5 · 299.48 · «وفي لحظة غلط، الهارد ديسك الغلط راح في كيس الزبالة…» — tosses, a freeze-frame ────────────────
const HAND0: [number, number] = [640, 560];
const MOUTH: [number, number] = [1440, 600];
const TOSSES = [
  {at: 299.48, kind: 'cable'},
  {at: 299.9, kind: 'paper'},
  {at: T.toss, kind: 'drive'},
] as const;
const FREEZE0 = 300.66, FREEZE1 = T.gone;
/** the drive's own time: slows to a near-stop between FREEZE0 and FREEZE1 (the freeze-frame) */
const driveClock = (t: number) => {
  if (t < FREEZE0) return t - T.toss;
  if (t < FREEZE1) return FREEZE0 - T.toss + 0.05 * ease.out((t - FREEZE0) / (FREEZE1 - FREEZE0));
  return FREEZE0 - T.toss + 0.05 + (t - FREEZE1);
};
const Junk: React.FC<{kind: 'cable' | 'paper' | 'drive'; rot: number}> = ({kind, rot}) => (
  <g transform={`rotate(${rot})`}>
    {kind === 'cable' && <path d="M-50 0 C-50 -40 0 -40 0 0 S50 40 50 0" fill="none" stroke={OUT} strokeWidth={16} strokeLinecap="round" />}
    {kind === 'cable' && <path d="M-50 0 C-50 -40 0 -40 0 0 S50 40 50 0" fill="none" stroke="#6A6E86" strokeWidth={8} strokeLinecap="round" />}
    {kind === 'paper' && <path d="M-40 -10 L-20 -38 L14 -34 L40 -8 L30 30 L-6 40 L-36 22 Z" fill="#E8E4F0" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />}
    {kind === 'paper' && <path d="M-20 -20 L10 0 L-10 20" fill="none" stroke="#B8B4C8" strokeWidth={5} />}
    {kind === 'drive' && <Art name="hard-drive-blank" x={0} y={0} h={170} ar={1.172} />}
  </g>
);
export const S5: React.FC<{t: number}> = ({t}) => {
  const fz = clamp01((t - FREEZE0) / 0.15) * (1 - clamp01((t - FREEZE1) / 0.15));
  const tie = ease.inOut(pp(t, T.bin, 0.35));
  const land = T.gone + 0.42;
  const sq = t >= land ? Math.exp(-(t - land) * 6) * Math.sin((t - land) * 22) : 0;
  cueSfx('pop', 'c05s5-tie', t >= T.bin + 0.3 && t < T.bin + 0.6, MOUTH[0], {at: T.bin + 0.3, hit: 0.05});
  // the hand's swing: back before each toss, forward on it
  let hx = HAND0[0], hy = HAND0[1];
  for (const ts of TOSSES) {
    const e = t - ts.at;
    if (e > -0.25 && e < 0.4) {
      const sw = e < 0 ? -ease.inOut((e + 0.25) / 0.25) : -1 + 2 * ease.out(Math.min(1, e / 0.15)) - ease.inOut(clamp01((e - 0.15) / 0.25));
      hx = HAND0[0] + 90 * sw; hy = HAND0[1] - 50 * Math.abs(sw);
    }
  }
  return (
    <>
      <g style={{filter: `grayscale(${0.75 * fz}) brightness(${1 - 0.45 * fz})`}}>
        <NightRoom t={t} id="c05s5-room" dim={0.5} />
        {/* the desk edge, close */}
        <rect x={-20} y={640} width={1160} height={60} rx={12} fill="#7A4E2A" stroke={OUT} strokeWidth={9} />
        <rect x={-20} y={700} width={1100} height={400} fill="#4A2E18" stroke={OUT} strokeWidth={9} />
        <path d="M20 655 H900" stroke="#FFFFFF" strokeWidth={7} opacity={0.18} strokeLinecap="round" />
        <Tower t={t} x={260} base={640} w={170} h={330} glow={0.5} />
        <BinBag x={MOUTH[0]} y={1010} h={430} open={1 - tie} squash={sq * 0.6} inner="#0A0812" />
        {/* his sleeve + hand */}
        <path d={`M-80 560 Q${(hx - 80) / 2} ${hy + 90} ${hx - 30} ${hy + 20}`} fill="none" stroke={OUT} strokeWidth={104} strokeLinecap="round" />
        <path d={`M-80 560 Q${(hx - 80) / 2} ${hy + 90} ${hx - 30} ${hy + 20}`} fill="none" stroke="#3E5B7A" strokeWidth={86} strokeLinecap="round" />
        <g transform={`translate(${hx} ${hy})`}>
          <circle r={62} fill="#1C1A2A" stroke={GOLD} strokeWidth={11} />
          <circle cx={-14} cy={-16} r={12} fill="#FFFFFF" opacity={0.25} />
        </g>
        {TOSSES.filter((ts) => ts.kind !== 'drive').map((ts, i) => {
          if (t < ts.at || t > ts.at + 0.8) return null;
          const [x, y, u] = arc(t, ts.at, [HAND0[0] + 60, HAND0[1] - 40], [MOUTH[0], MOUTH[1] + 40], 0.7, 330);
          cueSfx('swish', `c05s5-toss${i}`, t >= ts.at && t < ts.at + 0.3, x, {at: ts.at, hit: 0.15, gain: 0.6});
          return u < 1 ? <g key={i} transform={`translate(${x} ${y})`} opacity={1 - clamp01((u - 0.85) / 0.15)}><Junk kind={ts.kind} rot={u * 300} /></g> : null;
        })}
      </g>
      {/* the drive — outside the grey: it is the one thing in colour during the freeze */}
      {t >= T.toss && (() => {
        const dc = driveClock(t);
        const u = clamp01(dc / 0.9);
        const k = u;
        const x = lerp(HAND0[0] + 60, MOUTH[0], k), y = lerp(HAND0[1] - 40, MOUTH[1] + 40, k) - 380 * 4 * k * (1 - k);
        if (u >= 1) return null;
        return (
          <g transform={`translate(${x} ${y})`} opacity={1 - clamp01((u - 0.88) / 0.12)}>
            {fz > 0 && <Glow x={0} y={0} r={190} color={CYAN} o={0.6 * fz} id="frz" />}
            {fz > 0 && <circle r={150 + 10 * Math.sin(t * 4)} fill="none" stroke={RED} strokeWidth={6} strokeDasharray="22 14" opacity={0.85 * fz} transform={`rotate(${t * 30})`} />}
            <Junk kind="drive" rot={dc * 260} />
          </g>
        );
      })()}
      {fz > 0 && (
        <g opacity={fz}>
          {/* freeze-frame corner brackets */}
          {[[120, 110, 1, 1], [1800, 110, -1, 1], [120, 970, 1, -1], [1800, 970, -1, -1]].map(([x, y, sx, sy], i) => (
            <path key={i} d={`M${x} ${y + sy * 90} V${y} H${x + sx * 90}`} fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
          ))}
        </g>
      )}
      <NPill text="الغلط" x={1180} y={200} size={60} kind="red" id="c05s5-err" p={pio(t, T.ghalat, FREEZE1 + 0.3)} />
    </>
  );
};

// ─── the Welsh landfill plate (S6 + S13) ────────────────────────────────────────────────────────────────────────────
const LAND: [number, number] = [1290, 480];   // where the bag lands (right mound, below the bulldozer)
const HOUSE: [number, number] = [447, 442];   // a house in the row on the far hill
const Plate: React.FC<{t: number; id: string}> = ({t, id}) => (
  <PlateWorld t={t} src={`${SLUG}/bg/wales-landfill.jpg`} id={id} look="natural" from={{x: 0.5, y: 0.5, s: 1}} to={{x: 0.5, y: 0.5, s: 1}} />
);
const Gull: React.FC<{x: number; y: number; s: number; t: number; i: number}> = ({x, y, s, t, i}) => {
  const f = Math.sin(t * 12 + i * 2) * 10;
  return <path transform={`translate(${x} ${y}) scale(${s})`} d={`M-30 ${f} Q-14 -12 0 0 Q14 -12 30 ${f}`} fill="none" stroke="#E8ECF4" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />;
};
/** a wave of rubbish pushed over a spot: grows from the left */
const RubbishWave: React.FC<{x: number; y: number; p: number}> = ({x, y, p}) => {
  if (p <= 0) return null;
  const k = ease.out(p);
  const cols = ['#5A5C70', '#3E3B4F', '#6A5A4A', '#2E6A5A', '#7A3E6A', '#4A4C5E'];
  return (
    <g transform={`translate(${x - 160 * (1 - k)} ${y})`}>
      <path d={`M-170 30 Q-120 ${-90 * k} -20 ${-110 * k} Q90 ${-120 * k} 170 30 Z`} fill="#4A4A5C" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      {Array.from({length: 9}, (_, i) => (
        <rect key={i} x={-130 + i * 30} y={-50 * k - 30 * rand(i) * k} width={30} height={22} rx={6} fill={cols[i % cols.length]} stroke={OUT} strokeWidth={4} transform={`rotate(${(rand(i * 3) - 0.5) * 60} ${-115 + i * 30} ${-40 * k})`} />
      ))}
    </g>
  );
};
// S6 · 303.56 · «وانشال للمكب. طيب وش كان فيه؟»
export const S6: React.FC<{t: number}> = ({t}) => {
  const fx = moveTo(t, T.s6, 960, 1120, 2.4), z = moveTo(t, T.s6, 1.0, 1.14, 2.4);
  const fly = 0.62;
  const [bx, by0] = move(t, T.s6, [-120, 120], [LAND[0], LAND[1]], fly, ease.inOut);
  const by = by0 - 220 * Math.sin(Math.PI * clamp01((t - T.s6) / fly));
  const landed = T.s6 + fly;
  cueSfx('whoosh', 'c05s6-bag', t >= T.s6 && t < T.s6 + 0.3, 600, {at: T.s6, hit: 0.3, gain: 0.7});
  const gullT = t - landed;
  return (
    <>
      <g transform={camT(fx, 520, z)}>
        <Plate t={t} id="c05s6-plate" />
        <BinBag x={bx} y={by + 40} h={110} open={0} rot={t < landed ? 360 * (t - T.s6) / fly : 8} />
        {gullT > 0 && [0, 1, 2].map((i) => {
          const [gx, gy] = move(t, landed + i * 0.08, [LAND[0] - 40 + i * 50, LAND[1] - 20], [LAND[0] - 200 + i * 180, LAND[1] - 300 - i * 40], 1.1, ease.out);
          return <Gull key={i} x={gx} y={gy} s={0.8} t={t} i={i} />;
        })}
        <RubbishWave x={LAND[0]} y={LAND[1] + 30} p={pp(t, T.dump, 0.6)} />
      </g>
      <PlateFx t={t} kind="rain" density={0.8} />
      <Pop t={t} at={T.what} x={960 + (LAND[0] - fx) * z} y={540 + (LAND[1] - 160 - 520) * z}>
        <GlowText text="؟" x={0} y={0} size={140} tone="gold" id="c05s6-q" />
      </Pop>
    </>
  );
};

// ─── S7 · 305.96 · «مفتاح. مو مفتاح حديد، مفتاح رقمي.» ───────────────────────────────────────────────────────────────
const KEY = {x: 960, y: 560, h: 440, ar: 0.973};
const CAPS: [number, number] = [960, 400];
export const S7: React.FC<{t: number}> = ({t}) => {
  const grey = ease.inOut(pp(t, T.notIron, 0.35));
  const dis = ease.inOut(pp(t, T.digital, 0.85)); // dissolve from the tip (bottom-left) to the head (top-right)
  const q = popRef(pp(t, T.s7 - 0.02));
  const fl = 8 * Math.sin(t * 2);
  const kw = KEY.h * KEY.ar;
  const x0 = KEY.x - kw / 2, y0 = KEY.y - KEY.h / 2;
  const mk = pressIn(pp(t, T.notIron, 0.16));
  return (
    <>
      <Rays t={t} id="c05s7-rays" tone={grey > 0.5 && dis === 0 ? 'dark' : dis > 0 ? 'cyan' : 'gold'} />
      <defs>
        <linearGradient id="c05s7-m" gradientUnits="userSpaceOnUse" x1={x0} y1={y0 + KEY.h} x2={x0 + kw} y2={y0}>
          <stop offset={Math.max(0, dis * 1.15 - 0.08)} stopColor="#000" />
          <stop offset={Math.max(0.001, dis * 1.15 + 0.02)} stopColor="#FFF" />
        </linearGradient>
        <mask id="c05s7-mask"><rect x={x0 - 40} y={y0 - 40} width={kw + 80} height={KEY.h + 80} fill="url(#c05s7-m)" /></mask>
      </defs>
      <RevealRing t={t} at={T.s7} x={KEY.x} y={KEY.y} r={320} boom={false} />
      <g transform={`translate(${KEY.x} ${KEY.y + fl}) scale(${q.s}) translate(${-KEY.x} ${-KEY.y})`} opacity={q.o} mask={dis > 0 ? 'url(#c05s7-mask)' : undefined}>
        <Glow x={KEY.x} y={KEY.y} r={330} color={GOLD} o={0.5 * (1 - grey)} id="key" />
        <Art name="glowing-key" x={KEY.x} y={KEY.y} h={KEY.h} ar={KEY.ar} filter={grey > 0 ? `grayscale(${grey}) brightness(${1 - 0.5 * grey})` : undefined} />
      </g>
      {/* the stream of digits pulling together into the capsule */}
      {t >= T.digital && Array.from({length: 34}, (_, i) => {
        const born = T.digital + (i / 34) * 0.8;
        if (t < born) return null;
        const u = i / 33;
        const sx = x0 + 40 + u * (kw - 80), sy = y0 + KEY.h - 40 - u * (KEY.h - 80);
        const [px, py] = move(t, born, [sx, sy], [CAPS[0] + (rand(i) - 0.5) * 260, CAPS[1] + (rand(i + 3) - 0.5) * 60], 0.6, ease.inOut);
        const o = 1 - clamp01((t - born - 0.55) / 0.25);
        if (o <= 0) return null;
        return rand(i * 7) < 0.4
          ? <circle key={i} cx={px} cy={py} r={11} fill="#E6FBFF" stroke={OUT} strokeWidth={4} opacity={o} />
          : <text key={i} x={px} y={py} fontSize={56} fontWeight={800} textAnchor="middle" dominantBaseline="central" fill="#E6FBFF" stroke={OUT} strokeWidth={6} paintOrder="stroke" opacity={o}>{String(Math.floor(rand(i * 5) * 10))}</text>;
      })}
      {t >= T.digital + 0.5 && <Glow x={CAPS[0]} y={CAPS[1]} r={220 * ease.out(pp(t, T.digital + 0.5, 0.5))} color={CYAN} o={0.7} id="cap" />}
      {t >= T.notIron && t < T.digital + 0.3 && (
        <g transform={`translate(1100 470) scale(${mk.s})`} opacity={mk.o * (1 - pp(t, T.digital, 0.3))}><Mark kind="cross" x={0} y={0} r={74} /></g>
      )}
      <WordPop t={t} id="c05s7-h" y={150} size={150} right={1140} words={[{w: 'مفتاح', at: T.s7, tone: 'gold'}]} />
      <NPill text="مو مفتاح حديد" x={960} y={890} size={52} kind="white" id="c05s7-iron" p={pio(t, T.notIron + 0.05, T.digital - 0.1)} />
      <NPill text="مفتاح رقمي" x={960} y={890} size={56} kind="cyan" id="c05s7-dig" p={pp(t, T.digital + 0.05)} />
    </>
  );
};

// ─── S8 · 308.86 · «سطر واحد من 51 حرف ورقم، يفتح محفظة…» ─────────────────────────────────────────────────────────
const WAL: [number, number] = [960, 770];
export const S8: React.FC<{t: number}> = ({t}) => {
  const [wx, wy] = move(t, T.wallet - 0.45, [WAL[0], 1300], WAL, 0.45, ease.out);
  const lock = pp(t, T.wallet, 0.25);
  return (
    <>
      <Rays t={t} id="c05s8-rays" tone="cyan" />
      {t >= T.wallet - 0.45 && <GlassWallet x={wx} y={wy} glow={lock} />}
      <KeyString t={t} x={CAPS[0]} y={CAPS[1]} id="c05s8-key" at={T.s8} count={51} seed={7} size={60} tone="cyan"
        counter={{at: T.n51, text: '51'}} label={{text: '51 حرف ورقم', at: T.chars, kind: 'gold'}}
        fly={{at: T.wallet - 0.5, x: WAL[0], y: WAL[1] - 270 * 0.36 + 0, s: 0.04, dur: 0.5}} />
      {t >= T.wallet && <Burst t={t} at={T.wallet} x={WAL[0]} y={WAL[1] - 85} n={8} d={110} color="#BFF4FF" />}
    </>
  );
};

// ─── S9 · 312.14 · «…فيها 8000 بيتكوين» — the wallet opens, a fountain of coins ─────────────────────────────────────
const COINS = 22;
const coinTarget = (i: number): [number, number] => (i % 2 ? pileSlot(Math.floor(i / 2), 1390, 960) : pileSlot(Math.floor(i / 2), 530, 960));
export const S9: React.FC<{t: number}> = ({t}) => {
  const open = ease.out(pp(t, T.s9, 0.3));
  return (
    <>
      <Rays t={t} id="c05s9-rays" tone="gold" />
      <GridFloor id="c05s9-floor" t={t} />
      <Glow x={WAL[0]} y={WAL[1] - 120} r={420 * open} color={GOLD} o={0.55} id="fount" />
      <GlassWallet x={WAL[0]} y={WAL[1]} open={open} glow={1} />
      {Array.from({length: COINS}, (_, i) => {
        const at = T.s9 + 0.05 + i * 0.05;
        if (t < at) return null;
        const tg = coinTarget(i);
        const [x, y, u] = arc(t, at, [WAL[0], WAL[1] - 100], tg, 0.75, 420 + rand(i) * 160);
        const gl = t >= T.glint + i * 0.08 && t < T.glint + i * 0.08 + 0.4;
        return (
          <g key={i}>
            <Coin x={x} y={y} rot={u < 1 ? u * 540 * (i % 2 ? 1 : -1) : (rand(i) - 0.5) * 30} />
            {gl && <Sparkle x={x + 30} y={y - 30} r={22 * Math.sin(Math.PI * (t - T.glint - i * 0.08) / 0.4)} color="#FFF4C9" />}
          </g>
        );
      })}
      <NPill text="8000 بيتكوين" x={960} y={170} size={64} kind="gold" id="c05s9-8000" p={pp(t, T.k8000)} />
    </>
  );
};

// ─── S10 · 314.36 · «هو بنفسه طلّعها بالتعدين في بدايات بيتكوين، وقتها كانت تسوى تقريبًا مليون دولار» ──────────────────
const TWR = {x: 1220, base: 950, w: 300, h: 540};
const PILE10: [number, number] = [1640, 950];
const MINE_COINS = [...T.taps, 317.3, 317.78, 318.2, 318.62, 319.0, 319.3];
export const S10: React.FC<{t: number}> = ({t}) => {
  // the pickaxe: winds up before each tap, strikes on it
  let rot = -70, kick = 0;
  for (const tp of MINE_COINS) {
    const e = t - tp;
    if (e > -0.22 && e <= 0) rot = -70 - 25 * ease.inOut((e + 0.22) / 0.22);
    else if (e > 0 && e < 0.08) rot = -95 + 95 * ease.in(e / 0.08);
    else if (e >= 0.08 && e < 0.4) { rot = -70 * ease.inOut((e - 0.08) / 0.32); kick = Math.exp(-(e - 0.08) * 10) * Math.sin((e - 0.08) * 40); }
  }
  const axeP = popRef(pp(t, T.mine - 0.1));
  const pose = t >= T.million ? 'cheer' : t >= T.mine ? 'point' : 'hold';
  return (
    <>
      <NightRoom t={t} id="c05s10-room" dim={0.55} />
      <Tower t={t} x={TWR.x} base={TWR.base} w={TWR.w} h={TWR.h} glow={0.9} kick={kick} />
      <Howells t={t} x={720} y={980} s={1.6} id="c05-how10" pose={pose} />
      {t >= T.mine - 0.1 && (
        <g transform={`translate(${TWR.x - TWR.w / 2 - 40} ${TWR.base - TWR.h * 0.42}) scale(${axeP.s})`} opacity={axeP.o}>
          <Pickaxe x={0} y={160} rot={rot + 70} s={1.2} />
        </g>
      )}
      {MINE_COINS.map((tp, i) => {
        if (t < tp) return null;
        const [x, y, u] = arc(t, tp, [TWR.x + TWR.w / 2, TWR.base - TWR.h * 0.6], pileSlot(i, PILE10[0], PILE10[1], 100), 0.55, 220);
        cueSfx('pop', `c05s10-coin${i}`, i >= 3 && t >= tp && t < tp + 0.3, x, {at: tp, hit: 0.5, gain: 0.6});
        return <Coin key={i} x={x} y={y} h={118} rot={u < 1 ? u * 400 : (rand(i) - 0.5) * 24} />;
      })}
      <NPill text="بالتعدين" x={TWR.x - 60} y={290} size={52} kind="white" id="c05s10-mine" p={pio(t, T.taps[0], T.million - 0.2)} />
      <NPill text="بدايات بيتكوين" x={960} y={120} size={52} kind="cyan" id="c05s10-early" p={pp(t, T.early)} />
      <NPill text="تقريبًا مليون دولار" x={PILE10[0] - 60} y={640} size={60} kind="gold" id="c05s10-mil" p={pp(t, T.million)} />
    </>
  );
};

// ─── S11 · 319.66 · ★ SIGNATURE «مبلغ كبير، بس مو نهاية العالم. المشكلة إن بيتكوين ما وقف.» ──────────────────────────
const SL = {x: 600, y: 990, w: 1300, h: 600};
const BX = 600;
const BAG11: [number, number] = [BX, 386];   // bag bottom on the mound top
const POCKET: [number, number] = [BX, 770];  // where it ends up, deep inside
const KEY11 = -20;                            // the key string, above the mound
const BAGH = 300;
/** the mound's top edge (same profile as LandfillSlice, without its noise) — for the night rim light */
const rimPath = (() => {
  const pts = Array.from({length: 41}, (_, i) => {
    const u = -0.96 + (1.92 * i) / 40;
    const base = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u), 3.2)), 0.7);
    return `${(SL.x + (u * SL.w) / 2).toFixed(1)} ${(SL.y - SL.h * base * 0.96).toFixed(1)}`;
  });
  return 'M' + pts.join(' L');
})();
export const S11: React.FC<{t: number}> = ({t}) => {
  const fy = moveTo(t, T.notEnd, 260, 610, 1.05);
  const z = moveTo(t, T.notEnd, 1.08, 1.0, 1.05);
  const sinkAt = 321.45;
  // the bag: drops in, takes the key, ties, sinks through the strata
  const BAG_IN = T.bag - 0.14;
  const [, dropY] = move(t, BAG_IN, [BAG11[0], BAG11[1] - 170], BAG11, 0.28, ease.in);
  const bagQ = popRef(pp(t, BAG_IN, 0.3));
  const dropLand = BAG_IN + 0.29;
  const sq = t >= dropLand ? Math.exp(-(t - dropLand) * 7) * Math.sin((t - dropLand) * 26) : 0;
  const [, sinkY] = move(t, sinkAt, BAG11, [POCKET[0], POCKET[1] + 90], 0.5, ease.inOut);
  const bagY = t < sinkAt ? dropY : sinkY;
  const bagO = t < sinkAt ? 1 : 1 - clamp01((sinkY - BAG11[1] - 60) / (POCKET[1] - BAG11[1] + 30));
  const tie = ease.inOut(pp(t, sinkAt - 0.12, 0.2));
  const buried = pp(t, sinkAt + 0.3, 0.4);
  const pulse = (t >= T.rise ? 1 + 0.6 * Math.exp(-(t - T.rise) * 2.5) : 1) * (0.88 + 0.12 * Math.sin((t - sinkAt) * 4.2));
  const [, upY] = move(t, T.rise, [0, POCKET[1]], [0, POCKET[1] - 300], 0.55, ease.out);
  // the flying key's head (same move as KeyString's fly) → a bright cyan trail behind it
  const mouthY = BAG11[1] - BAGH * 0.82;
  const [, kY] = move(t, T.notEnd, [BX, KEY11], [BX, mouthY], 0.5, ease.inOut);
  const [, kY0] = move(t - 0.14, T.notEnd, [BX, KEY11], [BX, mouthY], 0.5, ease.inOut);
  const trailO = t < T.notEnd ? 0 : 1 - clamp01((t - T.notEnd - 0.5) / 0.35);
  cueSfx('thump', 'c05s11-land', t >= dropLand && t < dropLand + 0.3, BX, {at: dropLand, hit: 0.02, gain: 0.8});
  return (
    <>
      <NightSky t={t} id="c05s11-sky" />
      <g transform={camT(SL.x + 330, fy, z)}>
        <g style={{filter: 'brightness(1.12) saturate(1.2)'}}>
          <LandfillSlice t={t} id="c05s11-slice" x={SL.x} y={SL.y} w={SL.w} h={SL.h} rain birds pocket={{dx: 0, dy: SL.y - POCKET[1], w: 300, h: 190}} driveAt={sinkAt + 0.45} zoneAt={1e9} seed={5} />
        </g>
        {/* night rim light along the mound's top */}
        <path d={rimPath} fill="none" stroke="#9FE3FF" strokeWidth={26} strokeLinecap="round" opacity={0.18} />
        <path d={rimPath} fill="none" stroke="#DDF6FF" strokeWidth={7} strokeLinecap="round" opacity={0.55} />
        {buried > 0 && <Glow x={POCKET[0]} y={POCKET[1]} r={300 * pulse} color={CYAN} o={buried} id="buried" />}
        {/* the coin pile from S10 sits on the mound top — sucked up into the key */}
        {Array.from({length: 12}, (_, i) => {
          const [px, py] = pileSlot(i, BX, BAG11[1], 84);
          const at = T.s11 + i * 0.04;
          const [cx, cy] = move(t, at, [px, py], [BX, KEY11], 0.45, ease.in);
          const s = 1 - ease.in(pp(t, at, 0.45)) * 0.85;
          if (t > at + 0.45) return null;
          return <Coin key={i} x={cx} y={cy} h={100 * s} />;
        })}
        {t >= BAG_IN && (
          <g>
            <g transform={`translate(${BAG11[0]} ${bagY}) scale(${t < sinkAt ? bagQ.s : 1}) translate(${-BAG11[0]} ${-bagY})`}><BinBag x={BAG11[0]} y={bagY} h={BAGH} open={1 - tie} squash={sq * 0.7} o={bagO * (t < sinkAt ? bagQ.o : 1)} inner="#0E2A38" /></g>
            {/* a plume of dust as it sinks */}
            {t >= sinkAt && t < sinkAt + 1.4 && Array.from({length: 12}, (_, i) => {
              const e = clamp01((t - sinkAt - i * 0.02) / 1.2);
              const a = (i / 11) * Math.PI - Math.PI;
              const d = 60 + 170 * ease.out(e);
              return <circle key={i} cx={BAG11[0] + Math.cos(a) * d * 1.3} cy={BAG11[1] - 20 + Math.sin(a) * d * 0.55 - 70 * ease.out(e)} r={30 + 60 * ease.out(e)}
                fill={i % 3 ? '#8A8296' : '#A89E8E'} stroke={OUT} strokeWidth={3} opacity={0.75 * (1 - e)} />;
            })}
            {/* rubbish closing over the hole */}
            {t >= sinkAt + 0.1 && Array.from({length: 9}, (_, i) => {
              const [rx, ry] = move(t, sinkAt + 0.1 + i * 0.03, [BAG11[0] + (i - 4) * 120, BAG11[1] - 80 - 50 * rand(i)], [BAG11[0] + (i - 4) * 30, BAG11[1] - 14], 0.4, ease.inOut);
              return <rect key={i} x={rx - 22} y={ry - 14} width={44} height={28} rx={7} fill={['#7A7C94', '#8A6A4A', '#4E5BA0', '#2E8A6A'][i % 4]} stroke={OUT} strokeWidth={4} transform={`rotate(${(rand(i) - 0.5) * 50} ${rx} ${ry})`} />;
            })}
          </g>
        )}
        {/* the bright cyan trail of the flying key */}
        {trailO > 0 && kY > kY0 + 2 && (
          <g opacity={trailO}>
            <line x1={BX} y1={Math.max(KEY11, kY0 - 60)} x2={BX} y2={kY} stroke={CYAN} strokeWidth={60} strokeLinecap="round" opacity={0.3} />
            <line x1={BX} y1={Math.max(KEY11, kY0 - 30)} x2={BX} y2={kY} stroke="#BFF4FF" strokeWidth={22} strokeLinecap="round" opacity={0.8} />
            <line x1={BX} y1={kY0} x2={BX} y2={kY} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" />
            {Array.from({length: 6}, (_, i) => <Sparkle key={i} x={BX + Math.sin(t * 20 + i * 2) * 50} y={lerp(kY0, kY, i / 5)} r={14} color="#E6FBFF" />)}
          </g>
        )}
        <KeyString t={t} x={BX} y={KEY11} id="c05s11-key" at={319.2} count={51} seed={7} size={60} speed={4000} tone="cyan"
          fly={{at: T.notEnd, x: BAG11[0], y: mouthY, s: 0.04, dur: 0.5}} />
        {t >= T.rise && (
          <g transform={`translate(${POCKET[0] + 230} ${upY + 6 * Math.sin(t * 3)}) scale(${popRef(pp(t, T.rise)).s})`}>
            <Trend x={0} y={0} up s={1.4} />
          </g>
        )}
      </g>
      <PlateFx t={t} kind="rain" density={0.6} />
    </>
  );
};

// ─── S12 · 323.96 · «على مر السنين السعر يطلع ويطلع، والرجال يطالع في الأرقام» ─────────────────────────────────────
const LINE = [[60, 520], [150, 500], [230, 510], [300, 470], [370, 480], [440, 440], [500, 300], [580, 310], [660, 290], [720, 140], [800, 150], [880, 110], [950, 90]];
export const S12: React.FC<{t: number}> = ({t}) => {
  const rv = keyAt(t, [{at: 323.6, v: 0.36}, {at: 325.4, v: 0.46}, {at: 325.75, v: 0.6}, {at: 326.0, v: 0.66}, {at: 326.35, v: 0.82}, {at: 328.3, v: 1}], ['v']).v;
  const k = ease.inOut(pp(t, T.look - 0.1, 0.7));
  const rim = mixH(GOLD, GREEN, k);
  const scroll = (t * 60) % 60;
  const screen = (
    <g>
      <rect x={0} y={0} width={1000} height={625} fill="#06140F" />
      {[120, 240, 360, 480].map((y) => <line key={y} x1={30} x2={970} y1={y} y2={y} stroke="#1E4A3A" strokeWidth={3} />)}
      <defs><clipPath id="c05s12-c"><rect x={0} y={0} width={rv * 1000} height={625} /></clipPath></defs>
      <g clipPath="url(#c05s12-c)">
        <path d={'M' + LINE.map(([x, y]) => `${x} ${y}`).join(' L') + ' L950 625 L60 625 Z'} fill={GREEN} opacity={0.18} />
        <path d={'M' + LINE.map(([x, y]) => `${x} ${y}`).join(' L')} fill="none" stroke={GREEN} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />
      </g>
      {k > 0 && <g opacity={k}>
        {Array.from({length: 4}, (_, r) => Array.from({length: 14}, (_, c) => (
          <circle key={`${r}-${c}`} cx={80 + c * 64} cy={560 - r * 40 - scroll * 0.66} r={9} fill="#BFF8DA" opacity={0.5} />
        )))}
      </g>}
    </g>
  );
  return (
    <>
      <NightRoom t={t} id="c05s12-room" dim={0.72} />
      <g transform={camT(lerp(960, 760, k), lerp(540, 600, k), lerp(1, 1.22, k))}>
        <Glow x={1150} y={650} r={620} color={GREEN} o={0.35 + 0.15 * Math.sin(t * 2)} id="lap" />
        <Howells t={t} x={560} y={1410} s={2.6} id="c05-how12" pose={k > 0.5 ? 'think' : 'idle'} rim={rim} />
        <Laptop t={t} at={323.4} x={1260} y={960} w={720} screen={screen} glow={GREEN} id="c05s12-lap" />
        {[T.up1, T.up2].map((at, i) => t >= at - 0.05 && (
          <g key={i} transform={`translate(${1380 + i * 170} ${move(t, at - 0.05, [0, 330], [0, 300 - i * 50], 0.4, ease.out)[1]}) scale(${popRef(pp(t, at - 0.05)).s})`}>
            <Trend x={0} y={0} up s={0.95} />
          </g>
        ))}
      </g>
    </>
  );
};
// keep a cue for the ▲ pops (rise sounds are in sfx/C05.json)

// S13 · 328.28 · «وهو يعرف إن ثروته مدفونة على بعد كم كيلو من بيته.»
export const S13: React.FC<{t: number}> = ({t}) => {
  const z = moveTo(t, T.s13, 1.0, 1.06, 4.2);
  const g = pp(t, T.glow - 0.1, 0.5);
  const pulse = 0.75 + 0.25 * Math.sin((t - T.glow) * 4);
  const win = pp(t, T.home - 0.05, 0.3);
  const G: [number, number] = [LAND[0] + 10, LAND[1] + 80];
  return (
    <>
      <g transform={camT(900, 520, z)}>
        <Plate t={t} id="c05s13-plate" />
        {g > 0 && <Glow x={G[0]} y={G[1]} r={200 * ease.out(g)} color={CYAN} o={pulse} id="s13g" />}
        {g > 0 && <circle cx={G[0]} cy={G[1]} r={14} fill="#E6FBFF" opacity={g} />}
        {win > 0 && <g>
          <Glow x={HOUSE[0]} y={HOUSE[1]} r={90} color={GOLD} o={win} id="win" />
          <rect x={HOUSE[0] - 9} y={HOUSE[1] - 10} width={18} height={20} rx={3} fill="#FFE9A0" opacity={win} />
        </g>}
        <Measure t={t} at={T.km - 0.05} x1={HOUSE[0] + 20} y1={HOUSE[1] + 20} x2={G[0] - 30} y2={G[1]} label="على بعد كم كيلو" kind="gold" size={52} off={-70} id="c05s13-m" />
      </g>
      <PlateFx t={t} kind="rain" density={0.8} />
      <NPill text="مدفونة" x={960 + (G[0] - 900) * z} y={540 + (G[1] - 150 - 520) * z} size={52} kind="cyan" id="c05s13-bur" p={pp(t, T.buried)} />
      <NPill text="بيته" x={960 + (HOUSE[0] - 900) * z} y={540 + (HOUSE[1] - 110 - 520) * z} size={52} kind="gold" id="c05s13-home" p={pp(t, T.home)} />
    </>
  );
};

// ─── S14 · 332.44 · «ترجّى البلدية، ورفع قضية، وفي يناير 2025 المحكمة رفضت طلبه.» ─────────────────────────────────
const BENCH = {x0: 1100, x1: 1830, top: 560};
const PAPERS: [number, number] = [1250, 500];
export const S14: React.FC<{t: number}> = ({t}) => {
  // the gavel: raised at «المحكمة», bangs at «رفضت»
  let gRot = 20, gY = 0;
  if (t >= T.court) { gRot = 20 - 70 * ease.out(pp(t, T.court, 0.4)); gY = -60 * ease.out(pp(t, T.court, 0.4)); }
  if (t >= T.refused - 0.12) { const k = ease.in(pp(t, T.refused - 0.12, 0.12)); gRot = lerp(-50, 25, k); gY = lerp(-60, 10, k); }
  const shake = t >= T.refused ? Math.exp(-(t - T.refused) * 9) * Math.sin((t - T.refused) * 60) * 6 : 0;
  const pq = pressIn(pp(t, T.lawsuit, 0.16));
  const cz = moveTo(t, T.s14, 1.22, 1.3, 5.5);
  const P = (x: number, y: number): [number, number] => [960 + (x - 1100) * cz, 540 + (y - 620) * cz];
  const [stx, sty] = P(PAPERS[0], PAPERS[1]);
  const [cox, coy] = [1040, 150];
  const [cax, cay] = P(PAPERS[0] - 30, 390);
  return (
    <>
      <g transform={`translate(0 ${shake}) ${camT(1100, 620, cz)}`}>
        <defs>
          <linearGradient id="c05s14-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A1A2E" /><stop offset="1" stopColor="#3E2418" /></linearGradient>
        </defs>
        <rect x={-20} y={-20} width={1960} height={1120} fill="url(#c05s14-wall)" />
        {Array.from({length: 9}, (_, i) => (
          <rect key={i} x={20 + i * 215} y={150} width={180} height={650} rx={10} fill="#4A2C1C" stroke="#1E1010" strokeWidth={6} opacity={0.85} />
        ))}
        <rect x={-20} y={110} width={1960} height={36} fill="#5A3420" stroke={OUT} strokeWidth={6} />
        {[300, 820].map((x) => (
          <g key={x}>
            <Glow x={x} y={250} r={230} color="#FFB347" o={0.45 + 0.05 * Math.sin(t * 3 + (x > 500 ? 2 : 0))} id={`lamp${x}`} />
            <path d={`M${x - 34} 230 H${x + 34} L${x + 22} 280 H${x - 22} Z`} fill="#FFD27A" stroke={OUT} strokeWidth={6} />
            <rect x={x - 6} y={280} width={12} height={40} fill="#5A3420" stroke={OUT} strokeWidth={4} />
          </g>
        ))}
        <rect x={-20} y={880} width={1960} height={220} fill="#2A1810" />
        <line x1={-20} x2={1940} y1={880} y2={880} stroke={OUT} strokeWidth={6} />
        {/* the judge behind the high bench */}
        <StoryPerson x={1500} y={850} s={1.35} t={t} id="c05-judge" role="judge" rim="#FFFFFF" pose={t >= T.court ? 'up' : 'idle'} flip prop="none" />
        <rect x={BENCH.x0} y={BENCH.top} width={BENCH.x1 - BENCH.x0} height={900 - BENCH.top} rx={10} fill="#5A3420" stroke={OUT} strokeWidth={9} />
        <rect x={BENCH.x0 - 20} y={BENCH.top - 24} width={BENCH.x1 - BENCH.x0 + 40} height={40} rx={8} fill="#7A4A2A" stroke={OUT} strokeWidth={9} />
        {[0, 1, 2].map((i) => <rect key={i} x={BENCH.x0 + 40 + i * 230} y={BENCH.top + 50} width={190} height={260} rx={10} fill="none" stroke="#3A2010" strokeWidth={7} />)}
        <path d={`M${BENCH.x0 + 10} ${BENCH.top - 14} H${BENCH.x1 - 200}`} stroke="#FFFFFF" strokeWidth={6} opacity={0.18} strokeLinecap="round" />
        {t >= T.lawsuit && (
          <g transform={`translate(${PAPERS[0]} ${PAPERS[1]}) scale(${pq.s}) rotate(-6)`} opacity={pq.o}>
            <Art name="court-papers" x={0} y={0} h={190} ar={1.162} />
          </g>
        )}
        {/* the gavel in the judge's raised hand */}
        <g transform={`translate(1620 ${470 + gY}) rotate(${gRot})`}>
          <Art name="judge-gavel" x={0} y={0} h={150} ar={1.226} />
        </g>
        {t >= T.refused && <Burst t={t} at={T.refused} x={1640} y={520} n={8} d={120} color="#FFE7A0" />}
        <Howells t={t} x={600} y={1000} s={1.55} id="c05-how14" pose="up" />
      </g>
      {t >= T.refused && <Stamp t={t} at={T.refused} text="رفضت" x={stx} y={sty} size={130} />}
      <NPill text="البلدية" x={cox} y={coy} size={60} kind="white" id="c05s14-cou" p={pio(t, T.council, T.jan - 0.3)} />
      <NPill text="قضية" x={cax} y={cay} size={60} kind="white" id="c05s14-case" p={pio(t, T.lawsuit + 0.1, T.refused - 0.2)} />
      <YearBadge t={t} at={T.jan} year={2025} from={2013} x={680} y={190} label="يناير" id="c05s14-y" />
    </>
  );
};

// ─── S15 · 338.36 · «فقال: خلاص، بشتري المكب كامل.» ─────────────────────────────────────────────────────────────────
export const S15: React.FC<{t: number}> = ({t}) => {
  const shake = t >= T.fist ? Math.exp(-(t - T.fist) * 10) * Math.sin((t - T.fist) * 55) * 10 : 0;
  return (
    <>
      <Rays t={t} id="c05s15-rays" tone="violet" />
      <PlateFx t={t} kind="rain" density={0.7} />
      <g transform={`translate(0 ${shake})`}>
        <Howells t={t} x={640} y={1420} s={2.6} id="c05-how15" pose={t >= T.fist ? 'up' : 'think'} />
        {t >= T.fist && <Burst t={t} at={T.fist} x={640} y={560} n={8} d={260} color="#FFE7A0" />}
      </g>
      <Bubble t={t} at={T.buy} lines={['بشتري المكب كامل!']} x={1240} y={330} tx={820} ty={540} size={64}
        icon={<image href={staticFile(EL('landfill-tile'))} x={-73} y={-60} width={145} height={120} />} />
    </>
  );
};

// ─── S16 · 340.88 · «والمكب فيه أكثر من مليون و400 ألف طن زبالة.» — the beam searches the mountain ─────────────────
const SL16 = {x: 960, y: 990, w: 1500, h: 640};
const DRV16: [number, number] = [SL16.x + SL16.w * 0.14, SL16.y - SL16.h * 0.36];
export const S16: React.FC<{t: number}> = ({t}) => {
  const br = ease.inOut(pp(t, T.s16 + 0.3, 0.8));
  const top = SL16.y - SL16.h;
  return (
    <>
      <SearchBeam t={t} id="c05s16-beam" at={T.s16 + 0.4} dark={0.55} color="#E6FBFF" src={{x: 2080, y: -220}}
        path={[{at: T.s16 + 0.4, x: 520, y: 760, r: 190}, {at: 342.3, x: 1420, y: 700, r: 190}, {at: 343.6, x: 760, y: 820, r: 180}, {at: T.drive - 0.15, x: DRV16[0], y: DRV16[1], r: 160}]}
        find={{at: T.drive, x: DRV16[0], y: DRV16[1], r: 150, color: CYAN}}>
        <NightSky t={t} id="c05s16-sky" />
        <g style={{filter: 'brightness(0.85) saturate(0.85)'}}>
          <LandfillSlice t={t} id="c05s16-slice" at={T.s16} x={SL16.x} y={SL16.y} w={SL16.w} h={SL16.h} rain birds driveAt={T.drive} zoneAt={1e9} seed={3} />
        </g>
      </SearchBeam>
      {/* the gold height bracket up its right side */}
      {br > 0 && (
        <g>
          <line x1={1780} x2={1780} y1={SL16.y} y2={lerp(SL16.y, top, br)} stroke={OUT} strokeWidth={16} strokeLinecap="round" />
          <line x1={1780} x2={1780} y1={SL16.y} y2={lerp(SL16.y, top, br)} stroke={GOLD} strokeWidth={8} strokeLinecap="round" />
          <line x1={1750} x2={1810} y1={SL16.y - 4} y2={SL16.y - 4} stroke={GOLD} strokeWidth={8} strokeLinecap="round" />
          {br > 0.98 && <line x1={1750} x2={1810} y1={top} y2={top} stroke={GOLD} strokeWidth={8} strokeLinecap="round" />}
        </g>
      )}
      <NPill text="أكثر من مليون و400 ألف طن" x={960} y={170} size={60} kind="gold" id="c05s16-ton" p={pp(t, T.ton)} />
      <NPill text="الهارد ديسك" x={DRV16[0]} y={DRV16[1] - 170} size={52} kind="cyan" id="c05s16-hd" p={pp(t, T.drive + 0.15)} />
    </>
  );
};

// ─── S17 · 345.66 · «وخبير نفايات حسبها، وقال إن فرصته يلقى الهارد ديسك تقريبًا واحد من 900 مليون.» ─────────────────
const GRID = {cx: 1250, cy: 560, gap: 26, cols: 81, rows: 57};
const ONE = {c: 43, r: 27};
export const S17: React.FC<{t: number}> = ({t}) => {
  const z = moveTo(t, T.chance, 1.7, 0.95, 1.9);
  const gx = (c: number) => GRID.cx + (c - (GRID.cols - 1) / 2) * GRID.gap;
  const gy = (r: number) => GRID.cy + (r - (GRID.rows - 1) / 2) * GRID.gap;
  const ox = gx(ONE.c), oy = gy(ONE.r);
  const fx = lerp(ox, GRID.cx, clamp01((1.7 - z) / 0.75));
  const gold = pp(t, T.one - 0.05, 0.3);
  const lens = popRef(pp(t, T.one + 0.1));
  const dmax = Math.hypot(GRID.cols / 2, GRID.rows / 2);
  cueSfx('popup', 'c05s17-grid', t >= T.chance && t < T.chance + 0.3, 1250, {at: T.chance, hit: 0.15});
  const scrib = pp(t, T.calc, 0.9);
  const sx = 960 + (ox - fx) * z, sy = 540 + (oy - lerp(oy, GRID.cy, clamp01((1.7 - z) / 0.75))) * z;
  const dots: React.ReactNode[] = [];
  if (t >= T.chance) {
    for (let r = 0; r < GRID.rows; r++) for (let c = 0; c < GRID.cols; c++) {
      const d = Math.hypot(c - ONE.c, r - ONE.r) / dmax;
      const at = T.chance + d * 1.5;
      if (t < at) continue;
      const s = popRef(pp(t, at, 0.3)).s;
      if (c === ONE.c && r === ONE.r) continue;
      dots.push(<circle key={r * 1000 + c} cx={gx(c)} cy={gy(r)} r={7 * s} fill="#8A8DA6" opacity={0.85} />);
    }
  }
  return (
    <>
      <NightSky t={t} id="c05s17-sky" />
      <defs><clipPath id="c05s17-clip"><rect x={-20} y={-20} width={1960} height={1120} /></clipPath></defs>
      <g clipPath="url(#c05s17-clip)">
        <g transform={camT(fx, lerp(oy, GRID.cy, clamp01((1.7 - z) / 0.75)), z)}>
          {dots}
          {t >= T.chance && (
            <g>
              {gold > 0 && <Glow x={ox} y={oy} r={70} color={GOLD} o={gold} id="one" />}
              <circle cx={ox} cy={oy} r={lerp(7, 12, gold)} fill={mixH('#8A8DA6', GOLD, gold)} stroke={gold > 0 ? OUT : 'none'} strokeWidth={3} />
            </g>
          )}
        </g>
      </g>
      {/* the magnifier ring settles over the one gold dot (screen space so it stays big) */}
      {t >= T.one + 0.1 && (() => {
        return (
          <g transform={`translate(${sx} ${sy}) scale(${lens.s})`} opacity={lens.o}>
            <circle r={78} fill={GOLD} opacity={0.12} />
            <circle r={78} fill="none" stroke={OUT} strokeWidth={20} />
            <circle r={78} fill="none" stroke={GOLD} strokeWidth={10} />
            <path d="M56 56 L120 120" stroke={OUT} strokeWidth={30} strokeLinecap="round" />
            <path d="M56 56 L120 120" stroke="#C89A2A" strokeWidth={18} strokeLinecap="round" />
            <path d="M-40 -50 A64 64 0 0 1 20 -64" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
          </g>
        );
      })()}
      {/* the expert, lifted off the dot field */}
      <Glow x={380} y={760} r={420} color="#0A0626" o={0.95} id="exp" />
      <StoryPerson x={380} y={1000} s={1.6} t={t} id="c05-expert" role="engineer" hat="hardhat" prop="clipboard" rim="#FFFFFF" pose={t >= T.calc && t < T.chance ? 'hold' : t >= T.one ? 'point' : 'idle'} />
      {scrib > 0 && t < T.chance + 0.5 && (
        <path d="M470 560 l20 -18 l14 22 l18 -24 l16 20 l18 -22 l14 18" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round"
          strokeDasharray={300} strokeDashoffset={300 * (1 - scrib)} opacity={1 - pp(t, T.chance, 0.4)} />
      )}
      <NPill text="خبير نفايات" x={380} y={240} size={52} kind="cyan" id="c05s17-exp" p={pp(t, T.expert)} />
      <NPill text="تقريبًا واحد من 900 مليون" x={Math.min(1500, Math.max(700, sx))} y={sy - 170} size={64} kind="gold" id="c05s17-900" p={pp(t, T.n900)} />
    </>
  );
};

// ─── S19 · 357.44 · «والغريب إن هالرقم ما يثبت، يتغير كل يوم. يعني الرجال ثروته تتحرك… وهي مدفونة.» — the board ─────
const BOARD = board.entries as unknown as Contender[];
const BP = {entries: BOARD, recapAt: board.recapAt};
const CHAMP = {x: 760, top: 836 - 290};
const FLICKS = [...T.flicks, 360.8, 361.16, 361.4, 361.62, 361.84, 362.04];
export const S19: React.FC<{t: number}> = ({t}) => {
  let fi = -1;
  for (let i = 0; i < FLICKS.length; i++) if (t >= FLICKS[i]) fi = i;
  const pillY = CHAMP.top - 218 - 52;
  const fo = 1 - pp(t, T.buried2, 0.25);
  const ringU = ((t - 358) % 1.3) / 1.3;
  return (
    <>
      <NightSky t={t} id="c05s19-sky" />
      <g transform={boardCamT(t, BP)}>
        <GridFloor id="c05s19-floor" t={t} wide />
        <PodiumGame t={t} id="board" {...BP} />
        {t >= 358 && <ellipse cx={CHAMP.x} cy={CHAMP.top - 109} rx={110 + 90 * ease.out(ringU)} ry={(110 + 90 * ease.out(ringU)) * 0.75} fill="none" stroke={CYAN} strokeWidth={6} opacity={0.7 * (1 - ringU)} />}
        {fi >= 0 && fo > 0 && (() => {
          const at = FLICKS[fi];
          cueSfx('tick', `c05s19-flick${fi}`, t >= at && t < at + 0.2, CHAMP.x - 240, {at, hit: 0.05});
          const q = popRef(pp(t, at, 0.2));
          return (
            <g transform={`translate(${CHAMP.x - 240} ${pillY}) scale(${q.s * 0.75})`} opacity={q.o * fo}>
              <Trend x={0} y={0} up={fi % 2 === 0} />
            </g>
          );
        })()}
        <LostTag t={t} id="c05s19-tag" x={1560} y={320} s={0.5} at={T.buried2 - 0.1} title="جيمس هاولز" year="2013" titleSize={60}
          art={{src: EL('hard-drive-blank'), ar: 1.172, h: 160}}
          stamps={[{text: 'ضايع', tone: 'red', at: T.buried2}, {text: 'يمكن…', tone: 'gold', at: T.maybe}]}
          fly={{at: 362.85, x: CHAMP.x, y: 720, s: 0.3, dur: 0.45}} />
      </g>
    </>
  );
};
