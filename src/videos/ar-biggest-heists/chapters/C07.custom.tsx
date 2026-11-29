// Custom shots for C07 «ورقة بخط اليد» — Baghdad, 18 March 2003 (builder-owned, AZTIKA). Each: export const S<n>:
// React.FC<{t: number}> returning the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots
// joins, drifts and pins the host). Reference: universe-claude ref 3 "a deal" (shots-02/03 #54–#67).
// Palette line: pre-dawn blue → red horizon → paper gold → sunrise orange.
import React from 'react';
import {staticFile} from 'remotion';
import {clamp01, ease, flyOut, lerp, popRef, pressIn, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, GridFloor, nightFont, NightSky, NPill, RevealRing, Sparkle, textWidth, WordPop, YearBadge} from '../../../kit/night';
import {Bubble, CountNumber, Flash, HeroObject, Mark, Rays} from '../../../kit/night-fx';
import {NightCity, RoomWorld, StoryPerson} from '../../../kit/night-worlds';
import {Bill, FlyingBills} from '../../../kit/night-props';
import {Lineup} from '../../../kit/night-story';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {CaseFile} from '../shared';
import {INK, OUT, TONE, mixH} from '../shared/util';

// ── cue times (tools/cue.mjs + the shot list; spoken words as comments) ──────────────────────────────────────────
const T = {
  s1: 400.3,
  baghdad: 400.46, //  «بغداد»
  d18: 401.44, //     «18 مارس»
  y2003: 402.64, //   «2003»
  s2: 403.02, //      «الساعة 4 الفجر»
  four: 404.32, //    «4»
  war: 405.26, //     «الحرب»
  hours: 406.22, //   «خلال ساعات»
  knows: 407.36, //   «والكل يعرف»
  bomb: 407.9, //     «القصف جاي»
  s3: 408.56, //      «وقدام البنك المركزي العراقي»
  bank: 408.83, //    «البنك»
  stop1: 410.36, //   «توقف»
  stop2: 410.88, //   «ثلاث»
  stop3: 411.08, //   «شاحنات»
  s4: 411.7, //       «وينزل»
  qusay: 412.3, //    «قصي»
  saddam: 413.08, //  «ابن صدام حسين»
  paper: 414.42, //   «ومعه ورقة»
  s5: 415.02, //      «ورقة»
  hand: 415.3, //     «بخط اليد»
  signed: 416.06, //  «موقّعة»
  father: 416.94, //  «من أبوه»
  orders: 417.28, //  «يأمر فيها»
  deliver: 418.04, // «يسلّمونه»
  money: 418.54, //   «الفلوس»
  s6: 419.02, //      «وإذا كنت»
  clerk: 419.6, //    «موظف في البنك»
  what: 421.27, //    «وش بتسوي؟»
  nothing: 421.84, // «ولا شيء»
  s7: 422.71, //      «وبدأوا يحمّلون»
  c900: 423.72, //    «900 مليون دولار»
  c900end: 425.36,
  bill: 426.18, //    «أوراق فئة»
  b100: 426.42, //    «100»
  euro100: 427.9, //  «100 مليون»
  euro: 428.66, //    «باليورو»
  s8: 429.14, //      «تقريباً»
  billion: 429.74, // «مليار»
  dollar: 430.18, //  «دولار»
  s9: 430.56, //      «يعني تقريباً»
  quarter: 431.38, // «ربع»
  reserve: 431.68, // «احتياطي»
  country: 432.16, // «البلد»
  s10: 433.02, //     «طلع على»
  go1: 433.33, //     «ثلاث»
  go2: 433.94, //     «شاحنات»
  go3: 434.2,
  sunrise: 434.74, // «طلوع»
  sun: 434.98, //     «الشمس»
  s12: 438.28, //     «والمفارقة؟»
  w1: 439.16, //      «ما»
  w2: 439.45, //      «أحد»
  w3: 439.78, //      «كسر»
  w4: 440.04, //      «شيء»
  tunnel: 440.55, //  «لا نفق»
  disguise: 441.36, // «لا تنكّر»
  lock: 442.3, //     «لا قفل»
  s13: 442.72, //     «السارق»
  enter: 443.32, //   «دخل»
  main: 444.02, //    «الرئيسي»
  staff: 444.62, //   «والموظفين»
  loaded: 445.82, //  «حمّلوا له»
  s14: 446.36, //     «بعد»
  fall: 446.67, //    «سقوط بغداد»
  forces: 447.58, //  «القوات الأمريكية»
  c650: 449.46, //    «650 مليون»
  c650end: 451.1,
  s15: 451.22, //     «والباقي»
  c350: 452.66, //    «350 مليون»
  where: 453.98, //   «للحين ما أحد يعرف وينه»
  fly: 455.2, //      «يعرف»
};

const SLUG = 'ar-biggest-heists';
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const AR = {truck: 1.339, stack: 1.113, bundles: 0.965, bank: 1.035, pile: 1.3, vault: 1.091, barrow: 1.202, hat: 1.288, dial: 0.997};
const GOLD = '#FFC928';
const CYAN = '#57D9FA';
const GREEN_UNI = '#4E6B3A';
const smooth = (t: number, a: number, d: number) => ease.inOut(clamp01((t - a) / d));
const outE = (t: number, a: number, d: number) => ease.out(clamp01((t - a) / d));

// ═════════════════════════════════════ local pieces ═════════════════════════════════════════════════════════════════

/** pre-dawn Baghdad: NightCity re-lit (sun 0..1 = the sunrise warms the horizon), a dark avenue with lane dashes */
const DawnCity: React.FC<{t: number; id: string; sun?: number; red?: number; base?: number}> = ({t, id, sun = 0, red = 0, base = 900}) => {
  const g = uid('c07dawn', id);
  const sy = lerp(1010, 840, ease.out(sun));
  return (
    <g>
      <NightCity t={t} id={`${id}-city`} base={base} />
      <defs>
        <linearGradient id={`${g}-blue`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A1A4A" stopOpacity={0.55} />
          <stop offset="1" stopColor="#0A1A4A" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${g}-warm`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3A3A8A" stopOpacity={0} />
          <stop offset="0.55" stopColor="#FF8A4A" stopOpacity={0.35} />
          <stop offset="0.85" stopColor="#FFB067" stopOpacity={0.7} />
          <stop offset="1" stopColor="#FFD08A" stopOpacity={0.4} />
        </linearGradient>
        <linearGradient id={`${g}-red`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E23A4E" stopOpacity={0} />
          <stop offset="0.75" stopColor="#E23A4E" stopOpacity={0.55} />
          <stop offset="1" stopColor="#FF6A3A" stopOpacity={0.25} />
        </linearGradient>
        <radialGradient id={`${g}-sun`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF1C4" />
          <stop offset="0.25" stopColor="#FFC56A" stopOpacity={0.9} />
          <stop offset="1" stopColor="#FF8A4A" stopOpacity={0} />
        </radialGradient>
      </defs>
      {/* pre-dawn: a cool blue veil from the top */}
      <rect x={-200} y={-200} width={2320} height={900} fill={`url(#${g}-blue)`} opacity={1 - sun * 0.8} />
      {red > 0 && <rect x={-200} y={200} width={2320} height={base - 200} fill={`url(#${g}-red)`} opacity={red} style={{mixBlendMode: 'screen'}} />}
      {sun > 0 && (
        <g>
          <rect x={-200} y={0} width={2320} height={base} fill={`url(#${g}-warm)`} opacity={sun} style={{mixBlendMode: 'screen'}} />
          <circle cx={1480} cy={sy} r={520} fill={`url(#${g}-sun)`} opacity={0.85 * sun} style={{mixBlendMode: 'screen'}} />
        </g>
      )}
      {/* the avenue */}
      <rect x={-200} y={base} width={2320} height={400} fill="#15163A" />
      <rect x={-200} y={base} width={2320} height={10} fill="#3A3F8A" />
      <rect x={-200} y={base + 10} width={2320} height={4} fill="#9FA6FF" opacity={0.35} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={i * 320 - 60} y={base + 105} width={170} height={12} rx={6} fill="#4A4F92" opacity={0.7} />)}
    </g>
  );
};

/** the bank (library art) standing on the avenue */
const Bank: React.FC<{t: number; x: number; base: number; h: number; id: string; dim?: number}> = ({t, x, base, h, id, dim = 0}) => (
  <g>
    <ellipse cx={x} cy={base - 6} rx={h * 0.55} ry={h * 0.05} fill="#000" opacity={0.35} />
    <HeroObject t={t} at={-5} src={EL('bank-building')} ar={AR.bank} x={x} y={base - h / 2 + h * 0.02} h={h} glow="#9FC8FF" float={false} sparkles={0} shine={false} id={id} />
    {dim > 0 && <rect x={x - h * 0.6} y={base - h * 1.05} width={h * 1.2} height={h * 1.05} fill="#0B0D2E" opacity={dim} />}
  </g>
);

/** dark box truck, side view, facing RIGHT (journey runs left → right). (x, y) = ground under the middle. */
const BoxTruck: React.FC<{x: number; y: number; s?: number; spin?: number; lights?: number; id: string}> = ({x, y, s = 1, spin = 0, lights = 1, id}) => {
  const g = uid('c07trk', id);
  const wheel = (wx: number) => (
    <g transform={`translate(${wx} -42) rotate(${spin})`}>
      <circle r={44} fill="#16151F" stroke={OUT} strokeWidth={7} />
      <circle r={20} fill="#8E93AC" stroke={OUT} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={Math.cos((k / 5) * Math.PI * 2) * 11} cy={Math.sin((k / 5) * Math.PI * 2) * 11} r={3} fill={OUT} />)}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <linearGradient id={`${g}-box`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4A4E66" /><stop offset="1" stopColor="#24263A" /></linearGradient>
        <linearGradient id={`${g}-cab`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3C4058" /><stop offset="1" stopColor="#1E2033" /></linearGradient>
        <linearGradient id={`${g}-beam`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FFF3C4" stopOpacity={0.55} /><stop offset="1" stopColor="#FFF3C4" stopOpacity={0} /></linearGradient>
      </defs>
      {lights > 0 && <path d="M225 -84 L760 -170 L760 10 Z" fill={`url(#${g}-beam)`} opacity={lights} style={{mixBlendMode: 'screen'}} />}
      <ellipse cx={0} cy={-2} rx={270} ry={16} fill="#000" opacity={0.4} />
      {/* cargo box */}
      <rect x={-262} y={-262} width={318} height={214} rx={10} fill={`url(#${g}-box)`} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <rect x={-246} y={-246} width={286} height={10} rx={5} fill="#FFFFFF" opacity={0.25} />
      {[-180, -100, -20].map((rx) => <rect key={rx} x={rx} y={-230} width={6} height={168} fill="#1A1B2A" opacity={0.6} />)}
      {/* cab */}
      <path d="M62 -196 H160 Q196 -196 210 -160 L232 -104 V-52 H62 Z" fill={`url(#${g}-cab)`} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d="M84 -178 H156 Q178 -178 188 -152 L200 -118 H84 Z" fill="#7FB4E8" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <path d="M92 -170 L120 -170 L100 -126 H92 Z" fill="#FFFFFF" opacity={0.45} />
      <rect x={70} y={-112} width={60} height={8} rx={4} fill="#9095B5" />
      {/* bumper, chassis */}
      <rect x={-270} y={-58} width={510} height={22} rx={8} fill="#141522" stroke={OUT} strokeWidth={6} />
      <rect x={214} y={-100} width={20} height={26} rx={5} fill={lights > 0 ? '#FFF6CE' : '#7A7A8A'} stroke={OUT} strokeWidth={5} />
      <rect x={-268} y={-108} width={12} height={22} rx={3} fill="#E23A4E" stroke={OUT} strokeWidth={4} />
      {wheel(-170)}
      {wheel(150)}
    </g>
  );
};
const truckSpin = (x: number, s: number) => (x / (2 * Math.PI * 44 * s)) * 360;

/** alarm light on a pole: a red dome whose beam turns (on 0..1) */
const Siren: React.FC<{t: number; x: number; y: number; on: number; id: string}> = ({t, x, y, on, id}) => {
  const g = uid('c07sir', id);
  const a = (t * 360 * 1.3) % 360;
  const c = Math.cos((a * Math.PI) / 180);
  return (
    <g>
      <defs>
        <linearGradient id={`${g}-b`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FF4A5A" stopOpacity={0.7} /><stop offset="1" stopColor="#FF4A5A" stopOpacity={0} /></linearGradient>
        <radialGradient id={`${g}-h`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FF4A5A" stopOpacity={0.6} /><stop offset="1" stopColor="#FF4A5A" stopOpacity={0} /></radialGradient>
      </defs>
      <rect x={x - 14} y={y + 30} width={28} height={1200} fill="#2A2C44" stroke={OUT} strokeWidth={6} />
      <rect x={x - 46} y={y + 18} width={92} height={22} rx={6} fill="#3A3D5C" stroke={OUT} strokeWidth={6} />
      {on > 0 && (
        <g opacity={on}>
          <circle cx={x} cy={y} r={190 + 30 * Math.abs(c)} fill={`url(#${g}-h)`} style={{mixBlendMode: 'screen'}} />
          <g transform={`translate(${x} ${y}) scale(${c} 1)`} style={{mixBlendMode: 'screen'}}>
            <path d="M0 0 L620 -110 L620 110 Z" fill={`url(#${g}-b)`} />
            <path d="M0 0 L-620 -110 L-620 110 Z" fill={`url(#${g}-b)`} opacity={0.6} />
          </g>
        </g>
      )}
      <path d={`M${x - 38} ${y + 20} V${y - 4} Q${x - 38} ${y - 46} ${x} ${y - 46} Q${x + 38} ${y - 46} ${x + 38} ${y - 4} V${y + 20} Z`}
        fill={on > 0 ? mixH('#7A1E2A', '#FF4A5A', on * (0.55 + 0.45 * Math.abs(c))) : '#7A1E2A'} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      <path d={`M${x - 24} ${y - 8} Q${x - 22} ${y - 32} ${x - 2} ${y - 36}`} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.6} />
    </g>
  );
};

/** wall clock (no digits): hands at hour/minute angles (deg from 12) */
const ClockFace: React.FC<{x: number; y: number; r: number; hA: number; mA: number; s?: number; o?: number}> = ({x, y, r, hA, mA, s = 1, o = 1}) => {
  const hand = (a: number, len: number, w: number, col: string) => {
    const rad = ((a - 90) * Math.PI) / 180;
    return <line x1={0} y1={0} x2={Math.cos(rad) * len} y2={Math.sin(rad) * len} stroke={col} strokeWidth={w} strokeLinecap="round" />;
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <circle r={r + 26} fill={GOLD} opacity={0.18} />
      <circle r={r + 12} fill="#E9A90C" stroke={OUT} strokeWidth={9} />
      <circle r={r} fill="#FBF6E8" stroke={OUT} strokeWidth={6} />
      {Array.from({length: 12}, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        const big = i % 3 === 0;
        return <line key={i} x1={Math.sin(a) * r * (big ? 0.72 : 0.8)} y1={-Math.cos(a) * r * (big ? 0.72 : 0.8)} x2={Math.sin(a) * r * 0.9} y2={-Math.cos(a) * r * 0.9} stroke={INK} strokeWidth={big ? 10 : 5} strokeLinecap="round" />;
      })}
      {hand(hA, r * 0.5, 16, INK)}
      {hand(mA, r * 0.74, 10, INK)}
      <circle r={12} fill="#E23A4E" stroke={OUT} strokeWidth={5} />
      <path d={`M${-r * 0.7} ${-r * 0.35} Q${-r * 0.55} ${-r * 0.75} ${-r * 0.15} ${-r * 0.82}`} fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
    </g>
  );
};

/** tear-off calendar page «18 مارس» (the C06 date, same day). glow 0..1 = "it is the same day" */
const CalendarPage: React.FC<{x: number; y: number; s?: number; glow?: number; id: string}> = ({x, y, s = 1, glow = 0, id}) => {
  const g = uid('c07cal', id);
  const w = 320, h = 360;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} style={{filter: glow > 0.01 ? `drop-shadow(0 0 ${14 * glow}px ${GOLD}) drop-shadow(0 0 ${40 * glow}px rgba(255,201,40,0.6))` : undefined}}>
      <defs>
        <linearGradient id={`${g}-p`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#E6E2F2" /></linearGradient>
        <linearGradient id={`${g}-r`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FF5A6A" /><stop offset="1" stopColor="#C8283A" /></linearGradient>
      </defs>
      <rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} rx={26} fill="#000" opacity={0.3} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={`url(#${g}-p)`} stroke={OUT} strokeWidth={9} />
      <path d={`M${-w / 2} ${-h / 2 + 110} V${-h / 2 + 26} Q${-w / 2} ${-h / 2} ${-w / 2 + 26} ${-h / 2} H${w / 2 - 26} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 26} V${-h / 2 + 110} Z`} fill={`url(#${g}-r)`} stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
      {[-80, 80].map((rx) => <rect key={rx} x={rx - 11} y={-h / 2 - 26} width={22} height={54} rx={11} fill="#B9BCD6" stroke={OUT} strokeWidth={6} />)}
      <text x={0} y={-h / 2 + 62} fontSize={64} fontFamily={nightFont()} fontWeight={800} textAnchor="middle" dominantBaseline="central" fill="#FFFFFF" stroke={OUT} strokeWidth={6} paintOrder="stroke">مارس</text>
      <text x={0} y={62} fontSize={190} fontFamily={nightFont()} fontWeight={800} textAnchor="middle" dominantBaseline="central" fill={INK}>18</text>
    </g>
  );
};

/** the euro-tinted stack (light-blue grade of the dollar art) or the green one, as an SVG image */
const StackImg: React.FC<{x: number; y: number; h: number; euro?: boolean; o?: number; rot?: number}> = ({x, y, h, euro, o = 1, rot = 0}) => {
  const w = h * AR.stack;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}>
      <image href={staticFile(EL('dollar-stack'))} x={-w / 2} y={-h / 2} width={w} height={h}
        style={euro ? {filter: 'hue-rotate(95deg) saturate(0.85) brightness(1.12)'} : undefined} />
    </g>
  );
};

/** the big «100» note (S7): flips up — digits only, as spoken */
const BigBill: React.FC<{x: number; y: number; w: number; flip: number; rot?: number}> = ({x, y, w, flip, rot = 0}) => {
  const h = w * 0.46;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(1 ${Math.max(0.05, flip)})`} style={{filter: 'drop-shadow(0 0 18px rgba(43,209,126,0.65))'}}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.05} fill="#2FA25B" stroke={OUT} strokeWidth={9} />
      <rect x={-w / 2 + w * 0.06} y={-h / 2 + h * 0.12} width={w * 0.88} height={h * 0.76} rx={w * 0.04} fill="#45C474" stroke="#BFF3D2" strokeWidth={5} />
      <ellipse rx={h * 0.32} ry={h * 0.36} fill="#E9FFF1" stroke="#0F4F2A" strokeWidth={6} />
      <text x={0} y={4} fontSize={64} fontFamily={nightFont()} fontWeight={800} textAnchor="middle" dominantBaseline="central" fill="#1D7A43">100</text>
      <rect x={-w / 2 + 14} y={-h / 2 + 10} width={w - 28} height={10} rx={5} fill="#FFFFFF" opacity={0.35} />
    </g>
  );
};

// the order, CODE-DRAWN (COMMON: never el/handwritten-order.png): cream sheet with a torn edge, abstract ink strokes that
// write themselves RIGHT → LEFT (no letters), a gold signature flourish. Extended from C01's paperArt: `warm` 0..1 warms
// the page (the order takes effect), `sigAt` exposes where the signature sits. draw(h) centred at 0,0; ar 0.78.
const PAPER_AR = 0.78;
const INK_LINES = [0.62, 0.86, 0.8, 0.9, 0.74, 0.88, 0.56];
const orderArt = (write = 1, sign = 1, gold = 0, warm = 0) => (h: number) => {
  const w = h * PAPER_AR, g = uid('c07pap', `${Math.round(h)}`);
  const L = -w / 2, R = w / 2, Tp = -h / 2, B = h / 2;
  const tear = Array.from({length: 13}, (_, i) => {
    const x = R - (i / 12) * w;
    return `L${x.toFixed(1)} ${(B - (i % 2 ? h * 0.035 : 0) - rand(i * 3 + 1) * h * 0.02).toFixed(1)}`;
  }).join(' ');
  const span = w * 0.72, right = w * 0.36;
  const wave = (y: number, len: number, seed: number) => {
    const x0 = right, x1 = right - span * len, n = Math.max(4, Math.round(len * 9));
    let d = `M${x0.toFixed(1)} ${y.toFixed(1)}`;
    for (let i = 1; i <= n; i++) {
      const xa = x0 + ((x1 - x0) * (i - 0.5)) / n, xb = x0 + ((x1 - x0) * i) / n;
      const amp = h * (0.012 + rand(seed + i) * 0.02) * (i % 2 ? -1 : 1);
      d += ` Q${xa.toFixed(1)} ${(y + amp).toFixed(1)} ${xb.toFixed(1)} ${(y + rand(seed * 7 + i) * h * 0.006).toFixed(1)}`;
    }
    return {d, len: Math.abs(x1 - x0) * 1.25};
  };
  const n = INK_LINES.length, lineH = (h * 0.52) / n;
  const sigD = `M${w * 0.28} ${h * 0.36} q${-w * 0.08} ${-h * 0.09} ${-w * 0.16} ${-h * 0.01} t${-w * 0.12} ${h * 0.02} q${-w * 0.06} ${-h * 0.07} ${-w * 0.1} ${h * 0.01} q${w * 0.18} ${h * 0.05} ${w * 0.36} ${-h * 0.02}`;
  const p0 = mixH('#FFFBEF', '#FFF3C8', warm), p1 = mixH('#F4E8CB', '#FFE08A', warm), p2 = mixH('#E2CFA2', '#F2B94A', warm);
  return (
    <g transform="rotate(-4)">
      <defs>
        <linearGradient id={`${g}-p`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={p0} /><stop offset="0.6" stopColor={p1} /><stop offset="1" stopColor={p2} /></linearGradient>
        <filter id={`${g}-gl`} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation={h * 0.012} /></filter>
      </defs>
      <path d={`M${L} ${Tp} H${R} V${B - h * 0.02} ${tear} L${L} ${B - h * 0.02} Z`} fill={`url(#${g}-p)`} stroke={OUT} strokeWidth={h * 0.018} strokeLinejoin="round" />
      <path d={`M${R - w * 0.16} ${Tp} H${R} V${Tp + w * 0.16} Z`} fill={p2} stroke={OUT} strokeWidth={h * 0.013} strokeLinejoin="round" />
      <path d={`M${L + w * 0.08} ${Tp + h * 0.04} H${R - w * 0.24}`} stroke="#FFFFFF" strokeWidth={h * 0.012} strokeLinecap="round" opacity={0.8} />
      {/* a fold line across the middle (it was folded in Qusay's pocket) */}
      <path d={`M${L + 6} ${-h * 0.02} H${R - 6}`} stroke="#C9B282" strokeWidth={h * 0.005} opacity={0.6} />
      {INK_LINES.map((len, i) => {
        const p = clamp01(write * n - i);
        if (p <= 0) return null;
        const {d, len: L2} = wave(-h * 0.33 + i * lineH, len, i * 11 + 3);
        return <path key={i} d={d} fill="none" stroke="#24305E" strokeWidth={h * 0.011} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${L2 * p} ${L2 * 2}`} />;
      })}
      {sign > 0 && (
        <g>
          {gold > 0.01 && <path d={sigD} fill="none" stroke={GOLD} strokeWidth={h * 0.05} strokeLinecap="round" opacity={0.85 * gold} filter={`url(#${g}-gl)`} strokeDasharray={`${w * 1.4 * sign} ${w * 3}`} />}
          <path d={sigD} fill="none" stroke={gold > 0.01 ? mixH('#24305E', '#D89A10', gold) : '#24305E'} strokeWidth={h * 0.016} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${w * 1.4 * sign} ${w * 3}`} />
        </g>
      )}
    </g>
  );
};

/** soldier's flashlight cone from (x, y) toward angle a (deg, 0 = right) */
const Beam: React.FC<{x: number; y: number; a: number; len?: number; o?: number; id: string}> = ({x, y, a, len = 1100, o = 1, id}) => {
  const g = uid('c07beam', id);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o} style={{mixBlendMode: 'screen'}}>
      <defs><linearGradient id={g} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FFF6D2" stopOpacity={0.75} /><stop offset="1" stopColor="#FFF6D2" stopOpacity={0} /></linearGradient></defs>
      <path d={`M0 -10 L${len} ${-len * 0.17} L${len} ${len * 0.17} L0 10 Z`} fill={`url(#${g})`} />
      <circle r={16} fill="#FFFBE6" />
    </g>
  );
};

// ═════════════════════════════════════ the shots ════════════════════════════════════════════════════════════════════

// ── S1 · 400.30 · «بغداد، 18 مارس 2003» — the same calendar page, a new place, the years run forward ──────────────
const CAL = {x: 740, y: 520};
const BADGE = {x: 1230, y: 520};
const YEAR_AT = T.y2003 - 0.38; // the accelerating count (13 steps) lands on «2003» at 402.64
export const S1: React.FC<{t: number}> = ({t}) => {
  const q = t < T.baghdad - 0.1 ? {s: 0, o: 0} : popRef(clamp01((t - T.baghdad + 0.1) / 0.3));
  cueSfx('card', 'c07-cal', t >= T.baghdad - 0.1 && t < T.baghdad + 0.2, CAL.x, {at: T.baghdad - 0.1, hit: 0.04});
  const glow = outE(t, T.d18 - 0.05, 0.3) * (0.75 + 0.25 * Math.sin((t - T.d18) * 3));
  cueSfx('sparkle', 'c07-cal-glow', t >= T.d18 && t < T.d18 + 0.2, CAL.x, {at: T.d18 - 0.05, hit: 0.1});
  return (
    <g>
      <DawnCity t={t} id="c07s1" />
      <Bank t={t} x={1560} base={900} h={430} id="c07s1bank" dim={0.35} />
      <g transform={`translate(${CAL.x} ${CAL.y}) scale(${q.s}) translate(${-CAL.x} ${-CAL.y})`} opacity={q.o}>
        <CalendarPage x={CAL.x} y={CAL.y} glow={glow} id="c07s1cal" />
      </g>
      <NPill text="بغداد" x={CAL.x} y={245} size={64} kind="gold" id="c07s1bg" p={(t - T.baghdad) / 0.3} />
      <YearBadge t={t} at={YEAR_AT} year={2003} from={1990} x={BADGE.x} y={BADGE.y} size={130} id="c07s1y" />
    </g>
  );
};

// ── S2 · 403.02 · «الساعة 4 الفجر. الحرب تبدأ خلال ساعات…» — the plate, a clock at four, the horizon turns red ──────
export const S2: React.FC<{t: number}> = ({t}) => {
  const out = flyOut(t, T.s2 + 0.08, -0.7, -0.9);
  // clock: hands at ~3:40 → SNAP to 4:00 on «4»
  const k = outE(t, T.four - 0.12, 0.28);
  const hA = lerp(110, 120, k), mA = lerp(240, 360, k);
  const cq = t < T.s2 + 0.35 ? {s: 0, o: 0} : popRef(clamp01((t - T.s2 - 0.35) / 0.3));
  cueSfx('pop', 'c07-clock', t >= T.s2 + 0.35 && t < T.s2 + 0.6, 1640, {at: T.s2 + 0.35, hit: 0.125});
  cueSfx('clock', 'c07-clock-snap', t >= T.four - 0.12 && t < T.four + 0.2, 1640, {at: T.four - 0.12, hit: 0.14});
  const red = Math.min(1, smooth(t, T.war - 0.15, 1.1) * (1.25 + 0.1 * Math.sin(t * 2.3)));
  const siren = outE(t, T.knows - 0.1, 0.3);
  const pillsOut = flyOut(t, T.bomb - 0.2, 0, -1);
  const flash = (at: number) => (t < at ? 0 : Math.exp(-(t - at) / 0.14));
  return (
    <g>
      <PlateWorld t={t} src={`${SLUG}/bg/baghdad-bank-dawn.jpg`} id="c07s2plate" look="natural" at={T.s2} dur={5.6}
        from={{x: 0.36, y: 0.52, s: 1.12}} to={{x: 0.6, y: 0.5, s: 1.2}} />
      {/* pre-dawn blue grade, then the red horizon of the coming war */}
      <rect x={-100} y={-100} width={2120} height={1280} fill="#0A1446" opacity={0.28} />
      <defs>
        <linearGradient id="c07s2red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E23A4E" stopOpacity={0} />
          <stop offset="0.45" stopColor="#E23A4E" stopOpacity={0.55} />
          <stop offset="0.72" stopColor="#FF4A2A" stopOpacity={0.95} />
          <stop offset="1" stopColor="#FF5A3A" stopOpacity={0} />
        </linearGradient>
        <radialGradient id="c07s2fl" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF6D8" />
          <stop offset="0.35" stopColor="#FFB36A" stopOpacity={0.8} />
          <stop offset="1" stopColor="#FF5A3A" stopOpacity={0} />
        </radialGradient>
      </defs>
      {red > 0 && <rect x={-100} y={60} width={2120} height={560} fill="url(#c07s2red)" opacity={red} style={{mixBlendMode: 'screen'}} />}
      {[[520, 470, T.bomb], [1240, 440, T.bomb + 0.32]].map(([fx, fy, at], i) => {
        const f = flash(at);
        return f > 0.01 ? <ellipse key={i} cx={fx} cy={fy} rx={300 * (1 + (1 - f) * 0.4)} ry={150 * (1 + (1 - f) * 0.4)} fill="url(#c07s2fl)" opacity={f} style={{mixBlendMode: 'screen'}} /> : null;
      })}
      <PlateFx t={t} kind="dust" density={0.5} />
      <Siren t={t} x={190} y={470} on={siren} id="c07s2sir" />
      <ClockFace x={1640} y={235} r={112} hA={hA} mA={mA} s={cq.s} o={cq.o} />
      <NPill text="4 الفجر" x={1640} y={420} size={56} kind="white" id="c07s2four" p={(t - T.four) / 0.3} />
      <g transform={`translate(${pillsOut.dx} ${pillsOut.dy})`} opacity={pillsOut.o}>
        <NPill text="الحرب" x={820} y={205} size={72} kind="red" id="c07s2war" p={(t - T.war) / 0.3} />
        <NPill text="خلال ساعات" x={820} y={305} size={50} kind="grey" id="c07s2hrs" p={(t - T.hours) / 0.3} />
      </g>
      <NPill text="القصف جاي" x={880} y={250} size={68} kind="red" id="c07s2bomb" p={(t - T.bomb) / 0.3} />
      {/* the S1 calendar + year badge leave up-left as the plate takes over */}
      {out.o > 0 && (
        <g transform={`translate(${out.dx} ${out.dy})`} opacity={out.o}>
          <CalendarPage x={CAL.x} y={CAL.y} id="c07s2cal" />
          <YearBadge t={t} at={YEAR_AT} year={2003} from={1990} x={BADGE.x} y={BADGE.y} size={130} id="c07s2y" />
        </g>
      )}
    </g>
  );
};

// ── S3 · 408.56 · «وقدام البنك المركزي العراقي توقف ثلاث شاحنات» — three trucks roll in, brake, stop ─────────────
const TRUCK_S = 0.78;
const ARRIVE: {to: number; stop: number; from: number; dur: number}[] = [
  {to: 1460, stop: T.stop1, from: -500, dur: 1.4},
  {to: 960, stop: T.stop2, from: -500, dur: 1.15},
  {to: 460, stop: T.stop3, from: -700, dur: 0.95},
];
export const S3: React.FC<{t: number}> = ({t}) => (
  <g>
    <DawnCity t={t} id="c07s3" />
    <Bank t={t} x={960} base={905} h={600} id="c07s3bank" />
    <NPill text="البنك المركزي العراقي" x={960} y={175} size={60} kind="gold" id="c07s3bk" p={(t - T.bank) / 0.3} />
    {ARRIVE.map((a, i) => {
      const x = moveTo(t, a.stop - a.dur, a.from, a.to, a.dur, ease.out);
      // a tiny forward nod on the brake (follow-through), sound on the stop
      const nod = t > a.stop ? Math.sin(clamp01((t - a.stop) / 0.3) * Math.PI) * 6 : 0;
      cueSfx('swish', `c07-brake${i}`, t >= a.stop - 0.15 && t < a.stop + 0.15, a.to, {at: a.stop - 0.15, hit: 0.15});
      return (
        <g key={i} transform={`rotate(${nod * 0.25} ${x} 1000)`}>
          <BoxTruck x={x} y={1000} s={TRUCK_S} spin={truckSpin(x, TRUCK_S)} id={`c07s3t${i}`} />
        </g>
      );
    })}
  </g>
);

// ── S4 · 411.70 · «وينزل قصي، ابن صدام حسين، ومعه ورقة» — Qusay steps down from the cab, a paper glints ─────────────
const Q = {s: 1.2, x0: 640, x1: 1010, foot: 1010};
export const S4: React.FC<{t: number}> = ({t}) => {
  const step = smooth(t, T.s4 - 0.05, 0.3);
  const qx = moveTo(t, T.s4 + 0.2, Q.x0, Q.x1, 0.85);
  const qy = lerp(Q.foot - 70, Q.foot, step);
  const walking = t > T.s4 + 0.2 && t < T.s4 + 1.05;
  const holding = t >= T.paper - 0.05;
  const glint = t >= T.paper ? outE(t, T.paper, 0.3) : 0;
  cueSfx('paper', 'c07-paper-out', t >= T.paper - 0.05 && t < T.paper + 0.2, Q.x1, {at: T.paper - 0.05, hit: 0.1});
  cueSfx('sparkle', 'c07-glint', t >= T.paper + 0.05 && t < T.paper + 0.3, Q.x1, {at: T.paper + 0.05, hit: 0.1});
  const px = Q.x1, py = Q.foot - 150 * Q.s;
  return (
    <g>
      <DawnCity t={t} id="c07s4" />
      <Bank t={t} x={1450} base={905} h={640} id="c07s4bank" dim={0.45} />
      <BoxTruck x={330} y={1010} s={1.75} spin={0} id="c07s4trk" />
      <ellipse cx={qx} cy={Q.foot + 4} rx={110} ry={16} fill="#000" opacity={0.35 * step} />
      <g opacity={clamp01((t - T.s4 + 0.25) / 0.2)}>
        <StoryPerson t={t} x={qx} y={qy} s={Q.s} role="officer" hat="beret" hatColor="#2E4A26" body={GREEN_UNI} rim={GOLD}
          pose={holding ? 'hold' : walking ? 'walk' : 'idle'} prop={holding ? 'document' : 'none'} medals id="c07-qusay4" />
      </g>
      {glint > 0 && (
        <g>
          {[0, 1, 2, 3].map((i) => {
            const tw = Math.max(0, Math.sin((t - T.paper) * 7 + i * 1.7));
            return <Sparkle key={i} x={px + (rand(i * 5) - 0.5) * 150} y={py - 20 + (rand(i * 9) - 0.5) * 110} r={(10 + 16 * tw) * glint} o={glint} color={i % 2 ? '#FFFFFF' : GOLD} />;
          })}
          <circle cx={px} cy={py} r={70 + 40 * glint} fill={GOLD} opacity={0.22 * (1 - glint * 0.4)} />
        </g>
      )}
      <NPill text="قصي" x={Q.x1} y={300} size={68} kind="gold" id="c07s4q" p={(t - T.qusay) / 0.3} />
      <NPill text="ابن صدام حسين" x={Q.x1} y={390} size={48} kind="white" id="c07s4s" p={(t - T.saddam) / 0.3} />
    </g>
  );
};

// ── S5 · 415.02 · ★ «ورقة بخط اليد، موقّعة من أبوه، يأمر فيها يسلّمونه الفلوس» — the order writes itself; money pours out
const P5 = {x: 960, y: 470, h: 680};
const BILLS5 = Array.from({length: 30}, (_, i) => {
  const a = -Math.PI / 2 + (rand(i * 3 + 1) - 0.5) * Math.PI * 1.9;
  return {a, d: rand(i * 7 + 2) * 0.75, sp: 0.7 + rand(i * 11) * 0.6, rot: (rand(i * 13) - 0.5) * 80, spin: (rand(i * 17) - 0.5) * 260};
});
const Hand5: React.FC<{front?: boolean}> = ({front}) => front ? (
  <g>
    {/* the thumb pressing on the paper's face (in front) */}
    <ellipse cx={1206} cy={790} rx={34} ry={62} transform="rotate(-38 1206 790)" fill="#2A2238" stroke={GOLD} strokeWidth={9} />
    <path d="M1190 760 Q1200 748 1214 752" fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.35} />
  </g>
) : (
  <g>
    {/* Qusay's sleeve + gold-rimmed hand behind the bottom-right corner (fg) */}
    <path d="M1880 1260 L1340 900" stroke={GOLD} strokeWidth={186} strokeLinecap="round" opacity={0.9} />
    <path d="M1880 1260 L1340 900" stroke={OUT} strokeWidth={176} strokeLinecap="round" />
    <path d="M1880 1260 L1340 900" stroke={GREEN_UNI} strokeWidth={160} strokeLinecap="round" />
    <path d="M1700 1080 L1430 900" stroke="#6E8F54" strokeWidth={26} strokeLinecap="round" opacity={0.7} />
    <rect x={1350} y={840} width={64} height={120} rx={20} transform="rotate(-34 1382 900)" fill="#E9C46A" stroke={OUT} strokeWidth={8} />
    {[0, 1, 2, 3].map((i) => (
      <ellipse key={i} cx={1236 + i * 30} cy={742 + i * 22} rx={26} ry={52} transform={`rotate(-50 ${1236 + i * 30} ${742 + i * 22})`} fill="#2A2238" stroke={GOLD} strokeWidth={8} />
    ))}
    <ellipse cx={1290} cy={836} rx={88} ry={72} transform="rotate(-34 1290 836)" fill="#2A2238" stroke={GOLD} strokeWidth={10} />
  </g>
);
const FacadeBg5: React.FC<{t: number; warm: number}> = ({t, warm}) => {
  const g = uid('c07s5', 'bg');
  return (
    <g>
      <defs>
        <linearGradient id={`${g}-w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B1340" /><stop offset="1" stopColor="#1A1F5A" /></linearGradient>
        <linearGradient id={`${g}-col`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2A3478" /><stop offset="0.4" stopColor="#3A4590" /><stop offset="1" stopColor="#1C2460" /></linearGradient>
        <linearGradient id={`${g}-cone`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE7A8" stopOpacity={0.55} /><stop offset="1" stopColor="#FFE7A8" stopOpacity={0} /></linearGradient>
        <radialGradient id={`${g}-pool`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFD98A" stopOpacity={0.55} /><stop offset="1" stopColor="#FFD98A" stopOpacity={0} /></radialGradient>
      </defs>
      <rect x={-600} y={-500} width={3120} height={2100} fill={`url(#${g}-w)`} />
      {/* the bank's dark façade: columns + entablature, out of focus */}
      <g opacity={0.75}>
        <rect x={-600} y={-40} width={3120} height={90} fill="#232C6C" />
        {[-260, 60, 380, 1420, 1740, 2060].map((cx) => (
          <g key={cx}>
            <rect x={cx} y={50} width={150} height={1200} fill={`url(#${g}-col)`} />
            <rect x={cx - 14} y={50} width={178} height={30} fill="#2E3A82" />
          </g>
        ))}
      </g>
      {/* the cone of warm light the page sits in */}
      <path d="M820 -300 H1100 L1520 1300 H400 Z" fill={`url(#${g}-cone)`} opacity={0.5 + 0.35 * warm + 0.04 * Math.sin(t * 3)} />
      <ellipse cx={960} cy={540} rx={620 + 80 * warm} ry={520} fill={`url(#${g}-pool)`} opacity={0.35 + 0.45 * warm} />
    </g>
  );
};
const cam5 = (t: number) => {
  // close on the page → slow push to the signature → pull back on «يسلّمونه»
  const push = smooth(t, T.hand, T.deliver - T.hand - 0.05);
  const back = ease.out(clamp01((t - T.deliver + 0.04) / 0.55));
  const z = lerp(lerp(1.1, 1.36, push), 0.94, back);
  const fy = lerp(lerp(P5.y, 690, push), P5.y + 10, back);
  return {z, fy, T: `translate(960 540) scale(${z}) translate(-960 ${-fy})`};
};
export const S5: React.FC<{t: number}> = ({t}) => {
  const unfold = ease.out(clamp01((t - T.s5 + 0.02) / 0.32));
  const write = ease.inOut(clamp01((t - T.hand + 0.05) / 0.85));
  const sign = ease.inOut(clamp01((t - T.signed + 0.03) / 0.5));
  const gold = ease.out(clamp01((t - T.father + 0.05) / 0.3));
  const warm = ease.inOut(clamp01((t - T.orders + 0.05) / 0.5));
  const burst = t >= T.deliver - 0.03 ? clamp01((t - T.deliver + 0.03) / 0.2) : 0;
  cueSfx('paper', 'c07-unfold', t >= T.s5 && t < T.s5 + 0.2, P5.x, {at: T.s5, hit: 0.12});
  cueSfx('scribble', 'c07-ink', t >= T.hand - 0.05 && t < T.hand + 0.2, P5.x, {at: T.hand - 0.05, hit: 0.05});
  cueSfx('scribble', 'c07-sign', t >= T.signed - 0.03 && t < T.signed + 0.2, P5.x, {at: T.signed - 0.03, hit: 0.05});
  cueSfx('sparkle', 'c07-warm', t >= T.orders && t < T.orders + 0.2, P5.x, {at: T.orders, hit: 0.15, gain: 0.7});
  const c = cam5(t);
  const sig: [number, number] = [P5.x - 4, P5.y + P5.h * 0.355];
  const sigScreen: [number, number] = [960 + c.z * (sig[0] - 960), 540 + c.z * (sig[1] - c.fy)];
  const pageScreen: [number, number] = [960, 540 + c.z * (P5.y - c.fy)];
  const glow = 0.35 * gold + 0.65 * warm + 0.3 * burst;
  const pillOut = flyOut(t, T.deliver - 0.02, 0.6, -0.3);
  return (
    <g>
      <g transform={c.T}>
        <FacadeBg5 t={t} warm={warm} />
        <Hand5 />
        <g transform={`translate(${P5.x} ${P5.y}) scale(1 ${0.08 + 0.92 * unfold}) translate(${-P5.x} ${-P5.y})`}
          style={{filter: glow > 0.02 ? `drop-shadow(0 0 ${16 * glow}px ${GOLD}) drop-shadow(0 0 ${54 * glow}px rgba(255,201,40,0.7))` : 'drop-shadow(0 18px 24px rgba(0,0,0,0.45))'}}>
          <g transform={`translate(${P5.x} ${P5.y})`}>{orderArt(write, sign, gold, warm)(P5.h)}</g>
        </g>
        {warm > 0.05 && Array.from({length: 7}, (_, i) => {
          const tw = Math.max(0, Math.sin(t * (2.2 + rand(i) * 2) + i * 2.1));
          return <Sparkle key={i} x={P5.x + (rand(i * 7 + 2) - 0.5) * P5.h * PAPER_AR * 1.15} y={P5.y + (rand(i * 13 + 5) - 0.5) * P5.h * 1.05} r={10 + 16 * tw} o={tw * warm} color={i % 3 ? '#FFFFFF' : GOLD} />;
        })}
        <Hand5 front />
      </g>
      <RevealRing t={t} at={T.father - 0.05} x={sigScreen[0]} y={sigScreen[1]} r={260} boom={false} />
      {pillOut.o > 0 && (
        <g transform={`translate(${pillOut.dx} ${pillOut.dy})`} opacity={pillOut.o}>
          <NPill text="موقّعة من أبوه" x={1480} y={sigScreen[1] - 150} size={60} kind="gold" id="c07s5sig" p={(t - T.father) / 0.3} />
        </g>
      )}
      {/* PAYOFF «يسلّمونه» — banknotes pour OUT of the page at the camera */}
      {burst > 0 && (
        <g>
          <circle cx={pageScreen[0]} cy={pageScreen[1]} r={340 * burst} fill={GOLD} opacity={0.3 * (1 - clamp01((t - T.deliver) / 0.8))} style={{mixBlendMode: 'screen'}} />
          <FlyingBills t={t} at={T.deliver} x={pageScreen[0]} y={pageScreen[1] + 40} n={10} spread={1100} dur={1.2} w={130} />
          {BILLS5.map((b, i) => {
            const at = T.deliver + b.d;
            const u = clamp01((t - at) / (0.95 / b.sp));
            if (t < at || u >= 1) return null;
            const z = 0.4 + 3.6 * Math.pow(u, 1.5);
            const r = (40 + 820 * Math.pow(u, 1.4)) * b.sp;
            const bx = pageScreen[0] + Math.cos(b.a) * r * 1.35, by = pageScreen[1] + Math.sin(b.a) * r * 0.9 + 60;
            const o = clamp01(u / 0.08) * (1 - clamp01((u - 0.78) / 0.22));
            return (
              <g key={i} opacity={o} transform={`translate(${bx} ${by}) scale(${z})`}>
                <Bill x={0} y={0} w={120} rot={b.rot + b.spin * u} tilt={0.55 + 0.45 * Math.abs(Math.cos(u * 6 + i))} />
              </g>
            );
          })}
        </g>
      )}
      <WordPop t={t} id="c07s5w" y={940} size={112} gap={34} right={960 + (textWidth('يسلّمونه الفلوس', 112) + 60) / 2}
        words={[{w: 'يسلّمونه', at: T.deliver}, {w: 'الفلوس', at: T.money, tone: 'gold'}]} />
    </g>
  );
};

// ── S6 · 419.02 · «وإذا كنت موظف في البنك وقتها، وش بتسوي؟ ولا شيء» — YOU at the counter ──────────────────────────
const CLERK = {x: 660, foot: 1030, s: 1.45};
const Counter6: React.FC<{t: number}> = ({t}) => {
  const g = uid('c07s6', 'room');
  return (
    <g>
      <defs>
        <linearGradient id={`${g}-wall`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A1A4A" /><stop offset="1" stopColor="#272766" /></linearGradient>
        <linearGradient id={`${g}-top`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C98A4E" /><stop offset="1" stopColor="#8A5A2E" /></linearGradient>
        <linearGradient id={`${g}-front`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6A4022" /><stop offset="1" stopColor="#2E1A0E" /></linearGradient>
        <linearGradient id={`${g}-brass`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FFE08A" /><stop offset="0.5" stopColor="#D9A43A" /><stop offset="1" stopColor="#8A5A10" /></linearGradient>
      </defs>
      {/* the wall with an arched window onto the night sky (NightSky drawn first shows through) */}
      <path fillRule="evenodd" d="M-200 -200 H2120 V1300 H-200 Z M420 640 V300 Q420 110 640 110 Q860 110 860 300 V640 Z" fill={`url(#${g}-wall)`} />
      <path d="M420 640 V300 Q420 110 640 110 Q860 110 860 300 V640 Z" fill="none" stroke="#4A4A9A" strokeWidth={16} />
      <path d="M640 112 V640 M420 380 H860" stroke="#4A4A9A" strokeWidth={10} />
      {/* counter */}
      <rect x={60} y={752} width={1080} height={40} rx={10} fill={`url(#${g}-top)`} stroke={OUT} strokeWidth={8} />
      <rect x={80} y={792} width={1040} height={400} fill={`url(#${g}-front)`} stroke={OUT} strokeWidth={8} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={120 + i * 255} y={830} width={210} height={200} rx={12} fill="none" stroke="#9A6A3C" strokeWidth={6} opacity={0.7} />)}
      {/* brass teller grilles on both sides of the clerk */}
      {[[90, 400], [920, 1130]].map(([a, b], j) => (
        <g key={j}>
          <rect x={a} y={392} width={b - a} height={22} rx={8} fill={`url(#${g}-brass)`} stroke={OUT} strokeWidth={6} />
          {Array.from({length: Math.floor((b - a) / 44)}, (_, i) => <rect key={i} x={a + 16 + i * 44} y={414} width={12} height={340} fill={`url(#${g}-brass)`} stroke={OUT} strokeWidth={3} />)}
        </g>
      ))}
      <ellipse cx={660} cy={640} rx={280} ry={260} fill="#FFE7A8" opacity={0.08 + 0.02 * Math.sin(t * 2.4)} />
    </g>
  );
};
export const S6: React.FC<{t: number}> = ({t}) => {
  const pose = t >= T.nothing - 0.05 ? 'up' : t >= T.what - 0.1 ? 'think' : 'idle';
  const paperGlow = 0.75 + 0.25 * Math.sin(t * 3);
  return (
    <g>
      <NightSky t={t} id="c07s6sky" />
      <Counter6 t={t} />
      <StoryPerson t={t} x={CLERK.x} y={CLERK.foot} s={CLERK.s} role="banker" hat="none" prop="none" rim={CYAN} pose={pose} id="c07-clerk" />
      {/* the counter front hides his legs; the order lies on the counter, glowing */}
      <rect x={80} y={792} width={1040} height={400} fill="url(#kc07s6-room-front)" stroke={OUT} strokeWidth={8} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={120 + i * 255} y={830} width={210} height={200} rx={12} fill="none" stroke="#9A6A3C" strokeWidth={6} opacity={0.7} />)}
      <rect x={60} y={752} width={1080} height={40} rx={10} fill="url(#kc07s6-room-top)" stroke={OUT} strokeWidth={8} />
      <g style={{filter: `drop-shadow(0 0 ${14 * paperGlow}px ${GOLD})`}}>
        <path d="M300 768 L520 756 L560 780 L330 794 Z" fill="#FFF1C4" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        <path d="M350 776 Q380 770 410 775 T470 772 M360 784 Q400 779 440 783" fill="none" stroke="#24305E" strokeWidth={3} />
        <path d="M480 784 q12 -8 24 -2 t20 0" fill="none" stroke="#D89A10" strokeWidth={4} />
      </g>
      <NPill text="موظف في البنك" x={CLERK.x} y={300} size={56} kind="white" id="c07s6p" p={(t - T.clerk) / 0.3} />
      <Bubble t={t} at={T.what} lines={['؟']} x={300} y={330} tx={520} ty={480} size={110} out={T.nothing - 0.04} />
      {t >= T.nothing && (() => {
        const q = popRef(clamp01((t - T.nothing) / 0.3));
        return (
          <g transform={`translate(300 340) scale(${q.s})`} opacity={q.o}>
            <Mark kind="cross" x={0} y={0} r={74} />
          </g>
        );
      })()}
      <NPill text="ولا شيء" x={300} y={490} size={64} kind="red" id="c07s6n" p={(t - T.nothing - 0.08) / 0.3} />
    </g>
  );
};

// ── S7 · 422.71 · «وبدأوا يحمّلون… 900 مليون دولار، أوراق فئة 100، و100 مليون باليورو» — the bucket brigade ──────────
const CHAIN: [number, number][] = [[150, 830], [330, 868], [600, 868], [870, 868], [1330, 655]];
const TRUCK7 = {x: 1490, y: 640, h: 470};
const PILE7 = {x: 1090, base: 1015};
export const S7: React.FC<{t: number}> = ({t}) => {
  const loading = t >= T.s7 - 0.1 && t < T.euro100 - 0.1;
  const filled = clamp01((t - T.c900) / (T.c900end - T.c900));
  const nPile = t < T.c900 ? 1 : 1 + Math.min(4, Math.floor(filled * 4.99));
  const billFlip = t >= T.bill - 0.05 ? popRef(clamp01((t - T.bill + 0.05) / 0.3)) : {s: 0, o: 0};
  cueSfx('swish', 'c07-billflip', t >= T.bill - 0.05 && t < T.bill + 0.2, 1440, {at: T.bill - 0.05, hit: 0.12});
  const [ex, ey] = move(t, T.euro100 - 0.1, [1620, PILE7.base - 70 - nPile * 62], [PILE7.x, PILE7.base - 70 - nPile * 62], 0.5);
  cueSfx('swish', 'c07-euro', t >= T.euro100 - 0.1 && t < T.euro100 + 0.2, PILE7.x, {at: T.euro100 - 0.1, hit: 0.35});
  const billOut = flyOut(t, T.euro - 0.2, 0.3, -1);
  return (
    <g>
      <DawnCity t={t} id="c07s7" base={1015} />
      {/* the bank's side door (left), light spilling out */}
      <g>
        <rect x={-60} y={300} width={300} height={720} fill="#2A2F66" stroke={OUT} strokeWidth={8} />
        <rect x={40} y={420} width={170} height={595} rx={12} fill="#FFD98A" stroke={OUT} strokeWidth={8} />
        <path d="M40 1015 L210 1015 L420 1080 L-80 1080 Z" fill="#FFD98A" opacity={0.25} />
        <rect x={-60} y={290} width={320} height={34} fill="#3A4090" stroke={OUT} strokeWidth={6} />
      </g>
      <ellipse cx={TRUCK7.x} cy={TRUCK7.y + TRUCK7.h / 2 - 20} rx={340} ry={30} fill="#000" opacity={0.4} />
      <HeroObject t={t} at={-5} src={EL('cash-truck')} ar={AR.truck} x={TRUCK7.x} y={TRUCK7.y} h={TRUCK7.h} glow="#7CE07C" float={false} sparkles={2} id="c07s7trk" />
      {[330, 600, 870].map((x, i) => (
        <StoryPerson key={i} t={t} x={x} y={1010} s={0.95} role="banker" hat="none" prop="none" rim={CYAN} pose="hold" flip={false} id={`c07s7b${i}`} />
      ))}
      {/* the pile by the truck grows as the count runs */}
      {Array.from({length: nPile}, (_, i) => {
        const q = i === 0 ? 1 : outE(t, T.c900 + (i / 4.99) * (T.c900end - T.c900), 0.25);
        return <StackImg key={i} x={PILE7.x + (i % 2 ? 10 : -8)} y={PILE7.base - 40 - i * 62 - (1 - q) * 40} h={96} o={q} />;
      })}
      {t >= T.euro100 - 0.1 && <StackImg x={ex} y={ey} h={96} euro />}
      {/* the bucket brigade: a stack per hand-off, 0.6 s each */}
      {loading && CHAIN.slice(0, -1).map((from, j) => {
        const to = CHAIN[j + 1];
        const start = T.s7 - 0.1 + j * 0.15;
        if (t < start) return null;
        const k = Math.floor((t - start) / 0.6);
        const at = start + k * 0.6;
        const [x, y] = move(t, at, from, to, 0.45);
        const u = clamp01((t - at) / 0.45);
        const arc = Math.sin(u * Math.PI) * (j === 3 ? 160 : 70);
        if (j === 0) cueSfx('swoosh', `c07-hand${k}`, t >= at && t < at + 0.1 && k % 2 === 0, x, {at, hit: 0.2, gain: 0.5});
        return <StackImg key={j} x={x} y={y - arc} h={78} rot={u * 18 - 9} />;
      })}
      <CountNumber t={t} at={T.c900} value="900 مليون $" x={720} y={170} size={140} id="c07s7c" />
      {billFlip.o > 0 && (
        <g transform={`translate(${billOut.dx} ${billOut.dy})`} opacity={billOut.o * billFlip.o}>
          <BigBill x={1450} y={160} w={330} flip={billFlip.s} rot={-4} />
          <NPill text="أوراق فئة 100" x={1450} y={300} size={50} kind="white" id="c07s7f" p={(t - T.b100) / 0.3} />
        </g>
      )}
      <NPill text="100 مليون باليورو" x={PILE7.x} y={PILE7.base - 160 - nPile * 62} size={52} kind="white" id="c07s7e" p={(t - T.euro) / 0.3} />
    </g>
  );
};

// ── S8 · 429.14 · «تقريباً مليار دولار» — the two stacks merge into one pile, the billion slams ─────────────────────
const P8 = {x: 1090, y: 600};
export const S8: React.FC<{t: number}> = ({t}) => {
  const [gx, gy] = move(t, T.s8, [560, 620], [P8.x - 40, P8.y], 0.55);
  const [bx, by] = move(t, T.s8 + 0.05, [1640, 620], [P8.x + 40, P8.y], 0.55);
  const merged = t >= T.s8 + 0.58;
  const slam = t >= T.billion - 0.02 ? pressIn((t - T.billion + 0.02) / 0.165) : {s: 0, o: 0};
  return (
    <g>
      <Rays t={t} id="c07s8r" x={P8.x} y={P8.y} tone="gold" />
      {!merged && (
        <g>
          <StackImg x={gx} y={gy} h={220} />
          <StackImg x={bx} y={by} h={190} euro />
        </g>
      )}
      <RevealRing t={t} at={T.billion} x={P8.x} y={P8.y} r={400} />
      <HeroObject t={t} at={T.s8 + 0.58} src={EL('money-pile')} ar={AR.pile} x={P8.x} y={P8.y} h={440} glow={GOLD} enter="pop" sparkles={5} id="c07s8pile" />
      {slam.o > 0 && (
        <g transform={`translate(${P8.x} 195) scale(${slam.s})`} opacity={slam.o}>
          <GlowText text="مليار $" x={0} y={0} size={170} tone="gold" id="c07s8b" />
        </g>
      )}
      <WordPop t={t} id="c07s8w" y={935} size={72} right={P8.x + (textWidth('تقريباً مليار دولار', 72) + 40) / 2}
        words={[{w: 'تقريباً', at: T.s8, tone: 'grey'}, {w: 'مليار', at: T.billion, tone: 'grey'}, {w: 'دولار', at: T.dollar, tone: 'grey'}]} />
      <Flash t={t} at={T.billion} strength={0.5} />
    </g>
  );
};

// ── S9 · 430.56 · «يعني تقريباً ربع احتياطي البلد من العملة» — the vault's ring, one quarter drains away ─────────────
const V9 = {x: 1260, y: 520, h: 700};
const RING = {x: 1326, y: 520, r: 172};
const arcD = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const p = (a: number) => [cx + r * Math.sin((a * Math.PI) / 180), cy - r * Math.cos((a * Math.PI) / 180)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
};
export const S9: React.FC<{t: number}> = ({t}) => {
  const ringIn = popRef(clamp01((t - T.s9 - 0.1) / 0.3));
  cueSfx('pop', 'c07-ring', t >= T.s9 + 0.1 && t < T.s9 + 0.3, RING.x, {at: T.s9 + 0.1, hit: 0.125});
  const red = outE(t, T.quarter - 0.1, 0.25);
  const drain = smooth(t, T.quarter + 0.05, 0.9);
  const dark = outE(t, T.country - 0.05, 0.3);
  const L = (Math.PI * 2 * RING.r) / 4 - 14;
  return (
    <g>
      <NightSky t={t} id="c07s9sky" />
      <GridFloor t={t} id="c07s9fl" />
      <ellipse cx={V9.x} cy={880} rx={420} ry={40} fill="#000" opacity={0.35} />
      <HeroObject t={t} at={-5} src={EL('vault-door')} ar={AR.vault} x={V9.x} y={V9.y} h={V9.h} glow="#9FC8FF" float={false} sparkles={2} id="c07s9v" />
      {/* the open vault: a dark round chamber with the money ring inside */}
      <g transform={`translate(${RING.x} ${RING.y}) scale(${ringIn.s}) translate(${-RING.x} ${-RING.y})`} opacity={ringIn.o}>
        <circle cx={RING.x} cy={RING.y} r={262} fill="#0B0A26" stroke={OUT} strokeWidth={10} />
        <circle cx={RING.x} cy={RING.y} r={262} fill="none" stroke="#5A6AB0" strokeWidth={4} opacity={0.6} />
        {[0, 90, 180, 270].map((a0, i) => {
          const drained = i === 3; // the top-left quarter (toward the host)
          const col = drained ? mixH(GOLD, TONE.red, red) : GOLD;
          const keep = drained ? 1 - drain : 1;
          return (
            <g key={i}>
              <path d={arcD(RING.x, RING.y, RING.r, a0 + 4, a0 + 86)} fill="none" stroke="#1E1C44" strokeWidth={84} />
              {keep > 0.01 && (
                <g style={{filter: `drop-shadow(0 0 14px ${col})`}}>
                  <path d={arcD(RING.x, RING.y, RING.r, a0 + 4, a0 + 86)} fill="none" stroke={OUT} strokeWidth={90} strokeDasharray={`${L * keep} ${L * 2}`} />
                  <path d={arcD(RING.x, RING.y, RING.r, a0 + 4, a0 + 86)} fill="none" stroke={col} strokeWidth={76} strokeDasharray={`${L * keep} ${L * 2}`} />
                  <path d={arcD(RING.x, RING.y, RING.r + 22, a0 + 10, a0 + 60)} fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.45} strokeDasharray={`${L * keep * 0.6} ${L * 2}`} />
                </g>
              )}
              {drained && dark > 0 && <path d={arcD(RING.x, RING.y, RING.r, a0 + 4, a0 + 86)} fill="none" stroke="#05040F" strokeWidth={84} opacity={dark * 0.8} />}
            </g>
          );
        })}
        <circle cx={RING.x} cy={RING.y} r={RING.r - 50} fill="#141238" stroke={OUT} strokeWidth={8} />
        <text x={RING.x} y={RING.y + 4} fontSize={110} fontFamily={nightFont()} fontWeight={800} textAnchor="middle" dominantBaseline="central" fill={GOLD} stroke={OUT} strokeWidth={8} paintOrder="stroke">$</text>
      </g>
      {/* the drained quarter streams away to the left as bills */}
      {t >= T.quarter && Array.from({length: 12}, (_, i) => {
        const at = T.quarter + 0.05 + i * 0.07;
        const u = smooth(t, at, 0.8);
        if (t < at || u >= 1) return null;
        const x = lerp(RING.x - 130, 760 - rand(i) * 120, u), y = lerp(RING.y - 120, RING.y - 220 + rand(i * 3) * 300, u) - Math.sin(u * Math.PI) * 60;
        return <g key={i} opacity={1 - clamp01((u - 0.7) / 0.3)}><Bill x={x} y={y} w={96} rot={-30 + u * 90 + rand(i * 7) * 40} tilt={0.5 + 0.5 * Math.abs(Math.cos(u * 8 + i))} /></g>;
      })}
      <NPill text="ربع" x={1020} y={250} size={72} kind="gold" id="c07s9q" p={(t - T.quarter) / 0.3} />
      <NPill text="احتياطي البلد من العملة" x={V9.x} y={935} size={52} kind="white" id="c07s9r" p={(t - T.reserve) / 0.3} />
    </g>
  );
};

// ── S10 · 433.02 · «طلع على ثلاث شاحنات قبل طلوع الشمس» — the trucks pull away, the sun's first rim ────────────────
const LEAVE: {x: number; at: number}[] = [{x: 1460, at: T.go1}, {x: 960, at: T.go2}, {x: 460, at: T.go3}];
export const S10: React.FC<{t: number}> = ({t}) => {
  const sun = smooth(t, T.sunrise - 0.1, 0.9);
  return (
    <g>
      <DawnCity t={t} id="c07s10" sun={sun} />
      <Bank t={t} x={960} base={905} h={560} id="c07s10bank" />
      {LEAVE.map((l, i) => {
        const x = moveTo(t, l.at - 0.05, l.x, 2500, 1.25, ease.in);
        cueSfx('whoosh', `c07-leave${i}`, t >= l.at && t < l.at + 0.3, l.x, {at: l.at - 0.05, hit: 0.7, gain: 0.6});
        const squat = t > l.at - 0.2 && t < l.at + 0.1 ? Math.sin(clamp01((t - l.at + 0.2) / 0.3) * Math.PI) * -1.2 : 0; // wind-up
        return x < 2400 ? (
          <g key={i} transform={`rotate(${squat} ${x} 1000)`}>
            <BoxTruck x={x} y={1000} s={TRUCK_S} spin={truckSpin(x, TRUCK_S)} lights={1 - sun * 0.6} id={`c07s10t${i}`} />
          </g>
        ) : null;
      })}
      {sun > 0 && Array.from({length: 5}, (_, i) => {
        const tw = Math.max(0, Math.sin(t * (2 + rand(i) * 2) + i * 1.9));
        return <Sparkle key={i} x={1300 + rand(i * 5) * 380} y={620 + rand(i * 9) * 160} r={8 + 12 * tw} o={tw * sun} color="#FFE7A8" />;
      })}
      <NPill text="قبل طلوع الشمس" x={960} y={170} size={60} kind="white" id="c07s10p" p={(t - T.sun) / 0.3} />
    </g>
  );
};

// ── S12 · 438.28 · «والمفارقة؟ ما أحد كسر شيء. لا نفق، لا تنكّر، لا قفل» — the three things nobody needed ──────────
const lineNode = (name: keyof typeof AR, file: string, hh: number) => {
  const w = hh * AR[name];
  return <image href={staticFile(EL(file))} x={-w / 2} y={-hh / 2} width={w} height={hh} />;
};
export const S12: React.FC<{t: number}> = ({t}) => {
  const head = 'ما أحد كسر شيء';
  return (
    <g>
      <NightSky t={t} id="c07s12sky" />
      <GridFloor t={t} id="c07s12fl" />
      {/* «والمفارقة؟» — a gold «؟» pops where the lineup will stand, then flies off as the line starts */}
      {(() => {
        const at = T.s12 + 0.15;
        if (t < at) return null;
        const q = popRef(clamp01((t - at) / 0.3));
        const fo = flyOut(t, T.w1 - 0.1, 0, -1);
        cueSfx('pop', 'c07-irony', t >= at && t < at + 0.3, 1110, {at, hit: 0.125});
        return fo.o > 0 ? (
          <g transform={`translate(${1150 + fo.dx} ${520 + fo.dy}) scale(${q.s * 1.8})`} opacity={q.o * fo.o}>
            <GlowText text="؟" x={0} y={0} size={260} tone="gold" id="c07s12q" />
          </g>
        ) : null;
      })()}
      <WordPop t={t} id="c07s12w" y={200} size={124} right={1110 + (textWidth(head, 124) + 60) / 2}
        words={[{w: 'ما', at: T.w1}, {w: 'أحد', at: T.w2}, {w: 'كسر', at: T.w3}, {w: 'شيء', at: T.w4, tone: 'gold'}]} />
      <Lineup t={t} x={1150} y={540} r={175} gap={70} id="c07s12l" items={[
        {label: 'نفق', at: T.tunnel - 0.3, mark: 'cross', markAt: T.tunnel, node: lineNode('barrow', 'dirt-wheelbarrow', 230)},
        {label: 'تنكّر', at: T.disguise - 0.35, mark: 'cross', markAt: T.disguise, node: lineNode('hat', 'police-hat', 215)},
        {label: 'قفل', at: T.lock - 0.4, mark: 'cross', markAt: T.lock, node: lineNode('dial', 'combination-dial', 250)},
      ]} />
    </g>
  );
};

// ── S13 · 442.72 · «السارق دخل من الباب الرئيسي، والموظفين هم اللي حمّلوا له» — through the front door ───────────
const DOOR = {x: 960, top: 270, bot: 820, w: 400};
const Facade13: React.FC<{t: number; open: number}> = ({t, open}) => {
  const g = uid('c07s13', 'f');
  const leaf = (DOOR.w / 2) * (1 - 0.78 * open);
  return (
    <g>
      <defs>
        <linearGradient id={`${g}-st`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A4090" /><stop offset="1" stopColor="#242A66" /></linearGradient>
        <linearGradient id={`${g}-col`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6A74C0" /><stop offset="0.45" stopColor="#8A93D8" /><stop offset="1" stopColor="#3E4690" /></linearGradient>
        <radialGradient id={`${g}-in`} cx="0.5" cy="0.6" r="0.7"><stop offset="0" stopColor="#FFF1C4" /><stop offset="0.6" stopColor="#FFC56A" /><stop offset="1" stopColor="#C9821E" /></radialGradient>
        <linearGradient id={`${g}-leaf`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5A3A1E" /><stop offset="1" stopColor="#3A2410" /></linearGradient>
      </defs>
      <rect x={-200} y={-200} width={2320} height={1100} fill={`url(#${g}-st)`} />
      <rect x={-200} y={40} width={2320} height={80} fill="#4A52A8" stroke={OUT} strokeWidth={8} />
      <rect x={-200} y={120} width={2320} height={26} fill="#2E3478" />
      {[160, 420, 1390, 1650].map((cx) => (
        <g key={cx}>
          <rect x={cx} y={146} width={120} height={674} fill={`url(#${g}-col)`} stroke={OUT} strokeWidth={7} />
          <rect x={cx - 16} y={146} width={152} height={30} fill="#7A84CC" stroke={OUT} strokeWidth={6} />
          <rect x={cx - 16} y={790} width={152} height={30} fill="#7A84CC" stroke={OUT} strokeWidth={6} />
        </g>
      ))}
      {/* the doorway: warm light inside */}
      <rect x={DOOR.x - DOOR.w / 2 - 34} y={DOOR.top - 34} width={DOOR.w + 68} height={DOOR.bot - DOOR.top + 34} rx={12} fill="#5A62B8" stroke={OUT} strokeWidth={8} />
      <rect x={DOOR.x - DOOR.w / 2} y={DOOR.top} width={DOOR.w} height={DOOR.bot - DOOR.top} fill={open > 0 ? `url(#${g}-in)` : '#1A1430'} />
      {open > 0 && <path d={`M${DOOR.x - DOOR.w / 2} ${DOOR.bot} H${DOOR.x + DOOR.w / 2} L${DOOR.x + DOOR.w} 1080 H${DOOR.x - DOOR.w} Z`} fill="#FFD98A" opacity={0.3 * open} />}
      {/* the two leaves swing open */}
      <rect x={DOOR.x - DOOR.w / 2} y={DOOR.top} width={leaf} height={DOOR.bot - DOOR.top} fill={`url(#${g}-leaf)`} stroke={OUT} strokeWidth={7} />
      <rect x={DOOR.x + DOOR.w / 2 - leaf} y={DOOR.top} width={leaf} height={DOOR.bot - DOOR.top} fill={`url(#${g}-leaf)`} stroke={OUT} strokeWidth={7} />
      {open < 0.3 && [DOOR.x - 22, DOOR.x + 10].map((hx) => <rect key={hx} x={hx} y={520} width={12} height={70} rx={6} fill="#E9B84A" stroke={OUT} strokeWidth={4} />)}
      {/* steps */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={DOOR.x - 420 - i * 90} y={820 + i * 45} width={840 + i * 180} height={45} fill={i % 2 ? '#525AA8' : '#5E66B4'} stroke={OUT} strokeWidth={6} />
      ))}
      <rect x={-200} y={1000} width={2320} height={200} fill="#15163A" />
      <ellipse cx={DOOR.x} cy={600} rx={260} ry={340} fill="#FFE7A8" opacity={0.08 * open + 0.02 * Math.sin(t * 2.6)} />
    </g>
  );
};
export const S13: React.FC<{t: number}> = ({t}) => {
  const open = smooth(t, T.enter - 0.1, 0.55);
  cueSfx('door', 'c07-door', t >= T.enter - 0.1 && t < T.enter + 0.2, DOOR.x, {at: T.enter - 0.1, hit: 0.2});
  // Qusay walks straight in, up the steps, and is swallowed by the light
  const [qx, qy] = move(t, T.s13 + 0.1, [330, 1045], [DOOR.x, 820], 1.5);
  const qs = moveTo(t, T.s13 + 0.1, 1.05, 0.78, 1.5);
  const qo = 1 - clamp01((t - T.main - 0.35) / 0.3);
  const qWalk = t < T.s13 + 1.6;
  const mainOut = flyOut(t, T.loaded - 0.2, 0, -1);
  return (
    <g>
      <Facade13 t={t} open={open} />
      {/* bankers carry the stacks out for him, toward the trucks (right) */}
      {[0, 1, 2].map((i) => {
        const at = T.staff - 0.1 + i * 0.32;
        if (t < at) return null;
        const [bx, by] = move(t, at, [DOOR.x + 20, 830], [1240 + i * 230, 1030 + i * 10], 1.3);
        const bs = moveTo(t, at, 0.75, 0.95, 1.3);
        const o = clamp01((t - at) / 0.2);
        return (
          <g key={i} opacity={o}>
            <StoryPerson t={t} x={bx} y={by} s={bs} role="banker" hat="none" prop="money" rim={CYAN} pose={t < at + 1.3 ? 'walk' : 'hold'} id={`c07s13b${i}`} />
          </g>
        );
      })}
      {qo > 0 && (
        <g opacity={qo}>
          <StoryPerson t={t} x={qx} y={qy} s={qs} role="officer" hat="beret" hatColor="#2E4A26" body={GREEN_UNI} rim={GOLD} pose={qWalk ? 'walk' : 'idle'} medals id="c07-qusay13" />
        </g>
      )}
      {mainOut.o > 0 && (
        <g transform={`translate(${mainOut.dx} ${mainOut.dy})`} opacity={mainOut.o}>
          <NPill text="الباب الرئيسي" x={DOOR.x} y={190} size={64} kind="gold" id="c07s13m" p={(t - T.main) / 0.3} />
        </g>
      )}
      <NPill text="هم اللي حمّلوا له" x={DOOR.x} y={190} size={62} kind="white" id="c07s13l" p={(t - T.loaded) / 0.3} />
    </g>
  );
};

// ── S14 · 446.36 · «بعد سقوط بغداد، القوات الأمريكية لقت حوالي 650 مليون دولار» — flashlights find the money ─────────
const MB = {x: 1380, y: 700, h: 400};
export const S14: React.FC<{t: number}> = ({t}) => {
  const found = outE(t, T.c650 - 0.1, 0.35);
  cueSfx('click', 'c07-torch', t >= T.forces + 0.1 && t < T.forces + 0.3, 400, {at: T.forces + 0.1, hit: 0.02});
  return (
    <g>
      <RoomWorld t={t} id="c07s14room" winX={1500} />
      <rect x={-200} y={-200} width={2320} height={1500} fill="#05061A" opacity={0.74 - 0.12 * found} />
      <PlateFx t={t} kind="dust" density={0.8} />
      {/* the money in the dark (dim), then lit + glowing green */}
      {found < 1 && (
        <g opacity={1 - found}>
          <image href={staticFile(EL('money-bundles'))} x={MB.x - (MB.h * AR.bundles) / 2} y={MB.y - MB.h / 2} width={MB.h * AR.bundles} height={MB.h} style={{filter: 'brightness(0.22) saturate(0.4)'}} />
        </g>
      )}
      <HeroObject t={t} at={T.c650 - 0.1} src={EL('money-bundles')} ar={AR.bundles} x={MB.x} y={MB.y} h={MB.h} glow={TONE.green} enter="pop" float={false} sparkles={4} id="c07s14mb" />
      {[0, 1].map((i) => {
        const at = T.forces - 0.3 + i * 0.25;
        const x = moveTo(t, at, -260 - i * 200, 360 + i * 300, 1.2);
        const walking = t >= at && t < at + 1.2;
        const s = 1.08;
        // flashlight from the chest: sweeping, then converging on the money
        const hx = x + 70 * s, hy = 1015 - 210 * s;
        const target = (Math.atan2(MB.y - hy, MB.x - hx) * 180) / Math.PI;
        const sweep = -18 + i * 22 + Math.sin(t * 1.6 + i * 2) * 16;
        const a = lerp(sweep, target, found);
        const on = clamp01((t - T.forces - 0.1) / 0.15);
        return (
          <g key={i}>
            {on > 0 && <Beam x={hx} y={hy} a={a} o={on * (0.8 + 0.2 * found)} id={`c07s14b${i}`} />}
            <StoryPerson t={t} x={x} y={1015} s={s} role="soldier" rim={CYAN} pose={walking ? 'walk' : 'idle'} id={`c07s14s${i}`} />
          </g>
        );
      })}
      <NPill text="بعد سقوط بغداد" x={760} y={140} size={58} kind="white" id="c07s14p" p={(t - T.fall) / 0.3} />
      <CountNumber t={t} at={T.c650} value="650 مليون $" x={MB.x} y={330} size={130} tone="green" id="c07s14c" />
    </g>
  );
};

// ── S15 · 451.22 · «والباقي، حوالي 350 مليون، للحين ما أحد يعرف وينه» — the Baghdad case file closes on a «؟» ────────
export const S15: React.FC<{t: number}> = ({t}) => (
  <g>
    <NightSky t={t} id="c07s15sky" />
    <GridFloor t={t} id="c07s15fl" />
    <CaseFile t={t} at={T.s15} x={880} y={560} w={1000} h={680} id="c07s15f" place="بغداد" year="2003" enter="slap"
      art={{src: EL('cash-truck'), ar: AR.truck, glow: '#7CE07C'}}
      meter={{
        stolen: {label: 'مليار $', at: T.s15 + 0.25, kind: 'white'},
        back: {label: '650 مليون', frac: 0.65, at: T.s15 + 0.5, kind: 'green'},
        gone: {label: '350 مليون', at: T.c350, tone: 'red', mark: '؟'},
      }}
      stamp={{text: 'وينه؟', tone: 'red', at: T.where}}
      fly={{at: T.fly, x: 280, y: 120, s: 0.16, dur: 0.7}} />
  </g>
);
