// Custom shots for C08 «نص ساعة» — Bybit, Dubai 2025 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}>
// returning the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts, pins the host).
// Reference: universe-claude ref 11 (shots-05/06 #133–#156). Palette line: purple → Dubai blue/gold → cyan UI → red → purple → gold.
import React from 'react';
import {staticFile} from 'remotion';
import {clamp01, ease, lerp, popRef, pressIn, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {W, H} from '../../../kit/theme';
import {GlowText, GridFloor, NPill, NightSky, Podium, RevealRing, Sparkle, YearBadge, nightFont, symText} from '../../../kit/night';
import {Bubble, Flash, HeroObject, Mark, Rays} from '../../../kit/night-fx';
import {HoloRing, RoomWorld, ScienceWorld, StoryPerson} from '../../../kit/night-worlds';
import {Bill, MysteryBox, MysteryTile} from '../../../kit/night-props';
import {MarkPill, WarWorld} from '../../../kit/night-data';
import {Lineup} from '../../../kit/night-story';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {Magnifier} from '../../../kit/night-sci';
import {NightMap, nightProj} from '../../../kit/night-maps';
import {Laptop, TransferScreen} from '../../../kit/night-ui';
import {StairEntry, StairGame} from '../../../kit/night-game';
import {moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {Robber} from '../shared';
import {INK, OUT, fadeOut, popAt} from '../shared/util';

// ── cue times (tools/cue.mjs + the shot list; spoken words as comments) ──────────────────────────────────────────
const T = {
  s1: 455.9, //       «مليار دولار رقم صعب»
  hard: 457.09, //    «صعب»
  y2025: 458.61, //   «بس في 2025»
  bigger: 460.64, //  «جات سرقة أكبر»
  s2: 461.0, //       «بدون شاحنات»
  trucks: 461.33, //  «شاحنات»
  paper: 462.5, //    «ورق»
  building: 464.44, // «مبنى»
  s3: 464.86, //      «21 فبراير 2025»
  feb: 465.29, //     «21 فبراير»
  year: 466.46, //    «2025»
  platform: 467.7, // «منصة عملات رقمية»
  bybit: 469.82, //   «بايبت»
  dubai: 471.06, //   «دبي»
  routine: 472.74, // «عملية روتينية»
  coins: 473.96, //   «ينقلون عملات»
  s4: 474.58,
  cold: 474.98, //    «محفظة باردة»
  offline: 476.62, // «مفصول عن الإنترنت»
  trading: 477.42, // «لمحفظة ثانية»
  forTrade: 478.54, // «للتداول»
  did: 479.68, //     «سووها»
  many: 480.4, //     «مرات كثيرة»
  s5: 481.16,
  thisTime: 481.45, // «هالمرة»
  invest: 482.27, //  «حسب التحقيقات»
  planted: 484.46, // «مزروعة»
  twoDays: 485.16, // «قبل بيومين»
  s6: 485.62,
  hacked: 486.54, //  «اخترقوا»
  service: 486.92, // «خدمة»
  plant: 488.5, //    «وزرعوا»
  code: 489.64, //    «كود»
  wallet: 490.54, //  «لمحفظتهم»
  exact: 491.18, //   «بالذات»
  s7: 491.68, //      «الموظف يشوف عملية عادية»
  normal: 492.56, //  «عملية عادية»
  truth: 493.68, //   «في الحقيقة»
  hands: 494.34, //   «يسلّم»
  keys: 494.68, //    «المفاتيح»
  within: 495.3, //   «وخلال»
  half: 496.34, //    «حوالي نص ساعة»
  s8: 497.3,
  billion: 498.06, // «مليار»
  andHalf: 498.7, //  «ونص»
  dollar: 499.04, //  «دولار»
  s10: 503.82,
  half2: 504.08, //   «في نص ساعة»
  home: 505.84, //    «من بيته»
  s11: 506.2,
  behind: 506.47, //  «ومين وراها؟»
  gang: 507.3, //     «مو عصابة»
  s12: 507.82,
  fbi: 508.42, //     «إف بي آي»
  korea: 509.0, //    «كوريا الشمالية»
  state: 509.88, //   «دولة كاملة»
  s13: 510.9,
  chain: 511.88, //   «البلوكتشين»
  biggest: 513.6, //  «أكبر سرقة معروفة»
  anyKind: 515.1, //  «من أي نوع»
  s14: 516.12,
  alone: 516.96, //   «لحالها»
  three: 518.12, //   «ثلاث»
  quarters: 518.42, // «أرباع»
  stole: 519.4, //    «اللي سرقته كوريا الشمالية»
  all2025: 521.48, // «في 2025 كلها»
  s15: 523.08, //     «ممكن تقول»
  arrived: 524.92, // «خلاص، وصلنا»
  stateSt: 525.56, // «دولة تسرق»
  half3: 527.58, //   «في نص ساعة»
  higher: 528.49, //  «وش أكبر من كده؟»
  s16: 529.47,
  took: 531.48, //    «ما أخذت»
  noDollar: 532.04, // «ولا دولار»
  count: 533.16, //   «تحسب»
  cant: 533.94, //    «ما بتقدر»
  shatter: 534.36,
  end: 534.7,
};

// ── helpers ─────────────────────────────────────────────────────────────────────────────────────────────────────────
const SLUG = 'ar-biggest-heists';
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const DUBAI = `${SLUG}/bg/dubai-night.jpg`;
const AR = {wallet: 0.955, key: 0.973, coin: 0.937, server: 0.722, malware: 0.766, truck: 1.339, bank: 1.035, bars: 1.445, bundles: 0.965, diamond: 1.176, crown: 0.942, frame: 1.145};
const GOLD = '#FFC928', CYAN = '#7FD8FF', RED = '#FF5A6A', ICE = '#9FE6FF', GREEN = '#2BD17E', BLUE = '#3BA4FF';
const eo = (t: number, a: number, d: number) => ease.out(clamp01((t - a) / d));
const sm = (t: number, a: number, d: number) => ease.inOut(clamp01((t - a) / d));

const Art: React.FC<{name: string; x: number; y: number; h: number; ar: number; rot?: number; o?: number; filter?: string}> = ({name, x, y, h, ar, rot = 0, o = 1, filter}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o} style={filter ? {filter} : undefined}>
    <image href={staticFile(EL(name))} x={(-h * ar) / 2} y={-h / 2} width={h * ar} height={h} />
  </g>
);
const Fade: React.FC<{t: number; out?: number; children: React.ReactNode}> = ({t, out, children}) => {
  const o = fadeOut(t, out);
  return o <= 0 ? null : <g opacity={o}>{children}</g>;
};
const Pop: React.FC<{t: number; at: number; x: number; y: number; children: React.ReactNode}> = ({t, at, x, y, children}) => {
  const q = popAt(t, at);
  if (q.o <= 0) return null;
  return <g transform={`translate(${x} ${y}) scale(${q.s})`} opacity={q.o}>{children}</g>;
};
const Glow: React.FC<{x: number; y: number; r: number; color: string; o: number; id: string}> = ({x, y, r, color, o, id}) =>
  o <= 0 ? null : (
    <g opacity={Math.min(1, o)}>
      <defs>
        <radialGradient id={`c08g-${id}`}>
          <stop offset="0" stopColor={color} stopOpacity={0.9} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r} fill={`url(#c08g-${id})`} />
    </g>
  );
/** a small blue crypto coin (code) */
const BlueCoin: React.FC<{x: number; y: number; r?: number; o?: number; t?: number; ph?: number}> = ({x, y, r = 30, o = 1, t = 0, ph = 0}) => {
  const sq = 0.55 + 0.45 * Math.abs(Math.cos(t * 3 + ph));
  return (
    <g transform={`translate(${x} ${y}) scale(${sq} 1)`} opacity={o}>
      <circle r={r} fill="#2B7FE0" stroke={OUT} strokeWidth={Math.max(3, r * 0.16)} />
      <circle r={r * 0.72} fill={BLUE} />
      <path d={`M0 ${-r * 0.5} L${r * 0.32} 0 L0 ${r * 0.5} L${-r * 0.32} 0 Z`} fill="#DDF1FF" />
      <path d={`M${-r * 0.55} ${-r * 0.4} Q${-r * 0.3} ${-r * 0.7} 0 ${-r * 0.72}`} fill="none" stroke="#FFFFFF" strokeWidth={r * 0.12} strokeLinecap="round" opacity={0.7} />
    </g>
  );
};

// plate camera (focus in plate fractions, zoom), clamped so the plate always fills the frame
type PV = {x: number; y: number; s: number};
type CK = [number, number, number, number];
const plateCam = (t: number, keys: CK[]) => {
  let v: PV = {x: keys[0][1], y: keys[0][2], s: keys[0][3]};
  for (let i = 1; i < keys.length; i++) {
    const a = keys[i - 1][0], b = keys[i][0];
    if (t >= a) {
      const k = ease.inOut(clamp01((t - a) / Math.max(0.01, b - a)));
      v = {x: lerp(keys[i - 1][1], keys[i][1], k), y: lerp(keys[i - 1][2], keys[i][2], k), s: lerp(keys[i - 1][3], keys[i][3], k)};
    }
  }
  const w = W * v.s, h = H * v.s;
  const left = Math.min(0, Math.max(W - w, W / 2 - v.x * w)), top = Math.min(0, Math.max(H - h, H / 2 - v.y * h));
  return {v, s: v.s, P: (x: number, y: number): [number, number] => [left + x * v.s, top + y * v.s]};
};
const Plate: React.FC<{t: number; id: string; v: PV}> = ({t, id, v}) => (
  <PlateWorld t={t} src={DUBAI} id={id} at={0} dur={1} from={v} to={v} look="natural" />
);

// ── the board (videos/ar-biggest-heists/board.json) ─────────────────────────────────────────────────────────────────
const BOARD: StairEntry[] = [
  {id: 'heathrow', label: '26 مليون £', at: 59.1, src: EL('plain-gold-bar'), ar: 1.242, glow: '#FFC928'},
  {id: 'fortaleza', label: '70 مليون $', at: 177.3, src: EL('cash-bales'), ar: 0.92, glow: '#9FE6FF'},
  {id: 'antwerp', label: 'أكثر من 100 مليون $', at: 226.94, src: EL('giant-diamond'), ar: 1.176, glow: '#7FD8FF'},
  {id: 'louvre', label: '100 مليون $', at: 305.72, src: EL('empress-crown'), ar: 0.942, glow: '#FFC928'},
  {id: 'gardner', label: '500 مليون $', at: 361.5, src: EL('empty-gold-frame'), ar: 1.145, glow: '#FFC928'},
  {id: 'baghdad', label: 'مليار $', at: 436.48, src: EL('cash-truck'), ar: 1.339, glow: '#7CE07C'},
  {id: 'bybit', label: 'مليار ونص $', at: 499.48, src: EL('crypto-coin-blue'), ar: 0.937, glow: '#7FD8FF'},
  {id: 'museum', label: '15 ألف قطعة', at: 625.25, src: EL('cuneiform-tablet'), ar: 0.987, glow: '#FFC928', twist: true},
];
const BP = {entries: BOARD, summitAt: 21.14, topLabel: 'الأكبر', recapAt: 591.32};
// StairGame layout (Arabic, rising right → left): step i at x = 1660 − 250·i, height 110 + 62·i (summit + 0.6 step), floor 836
const STEP = (i: number) => {
  const h = 110 + 62 * i + (i === 7 ? 37.2 : 0);
  return {x: 1660 - 250 * i, h, top: 836 - h};
};
type SK = [number, number, number, number, number]; // time, world cx, screen x, zoom, lift (world pushed down = camera tilts up)
const stairCam = (t: number, keys: SK[], dur = 0.8) => {
  let c = keys[0].slice(1) as number[];
  let since = keys[0][0];
  for (let i = 1; i < keys.length; i++) {
    if (t >= keys[i][0]) {
      const k = ease.inOut(clamp01((t - keys[i][0]) / dur));
      c = c.map((v, j) => lerp(v, keys[i][j + 1], k));
      since = keys[i][0];
    }
  }
  const [cx, sx, z0, lift] = c;
  const z = z0 * (1 + 0.0035 * Math.max(0, t - since));
  return `translate(${sx} ${836 + lift}) scale(${z}) translate(${-cx} -836)`;
};

// ── S1 · 455.90 · "مليار دولار رقم صعب أحد يتعداه. بس في 2025 جات سرقة أكبر" ─────────────────────────────────────────
export const S1: React.FC<{t: number}> = ({t}) => {
  const s6 = STEP(5), s7 = STEP(6);
  const cam = stairCam(t, [[T.s1, s6.x, 1300, 1.05, 30], [T.y2025 - 0.2, 150, 1080, 0.98, 110]], 0.9);
  const lineY = s6.top - 200 - 52 - 58;
  const draw = eo(t, T.hard - 0.1, 0.5);
  const ghost = eo(t, T.y2025 + 0.1, 0.45);
  const gpath = `M${s7.x - 116} 836 V${s7.top + 18} Q${s7.x - 116} ${s7.top} ${s7.x - 98} ${s7.top} H${s7.x + 98} Q${s7.x + 116} ${s7.top} ${s7.x + 116} ${s7.top + 18} V836`;
  const x0 = s6.x + 170, x1 = s7.x - 150;
  return (
    <>
      <NightSky t={t} id="c08s1sky" />
      <g transform={cam}>
        <GridFloor id="c08s1f" t={t} wide />
        <StairGame t={t} id="stairs" {...BP} />
        {/* the empty step 7: a dashed ghost podium waiting */}
        {ghost > 0 && (
          <g opacity={ghost}>
            <path d={gpath} fill="#1A1238" opacity={0.55} />
            <path d={gpath} fill="none" stroke="#B98BFF" strokeWidth={8} strokeDasharray="26 16" strokeLinecap="round" pathLength={1} style={{strokeDasharray: `${ghost} 1`}} />
          </g>
        )}
        {/* «صعب» — a gold ceiling over the billion */}
        {draw > 0 && (
          <g>
            <line x1={x0} y1={lineY} x2={lerp(x0, x1, draw)} y2={lineY} stroke={GOLD} strokeWidth={26} strokeLinecap="round" opacity={0.28} style={{filter: 'blur(6px)'}} />
            <line x1={x0} y1={lineY} x2={lerp(x0, x1, draw)} y2={lineY} stroke="#FFE58A" strokeWidth={10} strokeLinecap="round" />
            {draw < 1 && <Sparkle x={lerp(x0, x1, draw)} y={lineY} r={30} o={1} color="#FFFFFF" />}
          </g>
        )}
        <MysteryTile t={t} at={T.bigger - 0.12} x={s7.x} y={s7.top - 110} w={230} h={160} id="c08s1tile" />
        <YearBadge t={t} at={T.y2025 - 0.05} year={2025} x={s7.x} y={s7.top - 330} size={110} id="c08s1yb" />
      </g>
    </>
  );
};

// ── S2 · 461.00 · "بدون شاحنات، وبدون ورق، وبدون ما أحد يدخل أي مبنى" ───────────────────────────────────────────────
/** the paper order drawn in code (never the handwritten-order image): cream sheet, abstract ink strokes, gold flourish */
const PaperNode: React.FC = () => (
  <g transform="rotate(-8)">
    <rect x={-78} y={-100} width={156} height={200} rx={10} fill="#F6E7C1" stroke={OUT} strokeWidth={7} />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-56 + (i % 2) * 14} y={-70 + i * 30} width={i % 2 ? 98 : 112} height={10} rx={5} fill="#5A4A6A" opacity={0.7} />)}
    <path d="M-20 76 q18 -26 34 0 t34 -6" fill="none" stroke="#C9900C" strokeWidth={7} strokeLinecap="round" />
  </g>
);
export const S2: React.FC<{t: number}> = ({t}) => (
  <g>
    <NightSky t={t} id="c08s2sky" />
    <GridFloor id="c08s2f" t={t} />
    <GlowText text="بدون" x={960} y={150} size={120} tone="white" id="c08s2h" />
    <Lineup t={t} x={960} y={500} r={175} gap={100} id="c08s2l" items={[
      {label: 'شاحنات', at: T.s2 - 0.3, node: <Art name="cash-truck" x={0} y={10} h={180} ar={AR.truck} />, mark: 'cross', markAt: T.trucks},
      {label: 'ورق', at: T.s2 - 0.2, node: <g transform="scale(1.25)"><PaperNode /></g>, mark: 'cross', markAt: T.paper},
      {label: 'مبنى', at: T.s2 - 0.1, node: <Art name="bank-building" x={0} y={14} h={250} ar={AR.bank} />, mark: 'cross', markAt: T.building},
    ]} />
  </g>
);

// ── S3 · 464.86 · "21 فبراير 2025. منصة عملات رقمية اسمها بايبت مقرها في دبي. الموظفين يسوون عملية روتينية" ───────────
const S3KEYS: CK[] = [[464.86, 0.66, 0.3, 1.5], [469.6, 0.36, 0.33, 1.42], [471.35, 0.4, 0.42, 1.3], [472.6, 0.5, 0.82, 1.5]];
export const S3: React.FC<{t: number}> = ({t}) => {
  const cam = plateCam(t, S3KEYS);
  // the platform panel hangs over the twisted tower (plate point) — it travels with the plate
  const [px0, py] = cam.P(0.63 * W, 0.36 * H);
  const px = Math.min(1180, Math.max(64 + 250, px0)); // inside the safe area and clear of the 2025 badge
  const [dx, dy] = cam.P(0.24 * W, 0.55 * H);
  const leave = 1 - sm(t, 471.75, 0.35);
  const [lx, ly] = cam.P(0.42 * W, 0.94 * H), [rx, ry] = cam.P(0.6 * W, 0.94 * H);
  const ps = cam.s * 0.95;
  const moving = t >= T.coins;
  return (
    <g>
      <Plate t={t} id="c08s3" v={cam.v} />
      <PlateFx t={t} kind="dust" density={0.5} seed={8} />
      {/* the two programmers on the trading floor, cyan rim, laptops glowing */}
      <g opacity={sm(t, 471.2, 0.4)}>
      {[[lx, ly, 'c08s3p1', false], [rx, ry, 'c08s3p2', true]].map(([x, y, id, fl]) => (
        <g key={id as string}>
          <ellipse cx={x as number} cy={(y as number) + 4} rx={120 * ps} ry={18 * ps} fill="#000" opacity={0.35} />
          <Glow x={x as number} y={(y as number) - 260 * ps} r={240 * ps} color={CYAN} o={0.25} id={id as string} />
          <StoryPerson x={x as number} y={y as number} s={ps} t={t} role="programmer" glasses rim={CYAN} pose="hold" prop="laptop" flip={fl as boolean} id={id as string} />
        </g>
      ))}
      </g>
      {/* «عملات» — coins hop from one laptop to the other */}
      {moving && Array.from({length: 4}, (_, i) => {
        const u = ((t - T.coins) / 0.9 + i * 0.25) % 1;
        const k = ease.inOut(u);
        const x = lerp(rx - 60 * ps, lx + 60 * ps, k), y = lerp(ry - 300 * ps, ly - 300 * ps, k) - Math.sin(k * Math.PI) * 120 * ps;
        return <BlueCoin key={i} x={x} y={y} r={22 * ps} t={t} o={Math.min(1, (t - T.coins) / 0.2) * Math.sin(u * Math.PI)} />;
      })}
      {/* the date + year, top right */}
      <NPill text="21 فبراير" x={1560} y={118} size={56} kind="white" id="c08s3d" p={(t - T.feb) / 0.3} />
      <YearBadge t={t} at={T.year - 0.12} year={2025} x={1560} y={290} size={110} id="c08s3yb" />
      {/* the platform panel over a tower */}
      {leave > 0 && (
        <g opacity={leave}>
          <Pop t={t} at={T.platform - 0.1} x={px} y={py}>
            <rect x={-210} y={-150} width={420} height={270} rx={34} fill="#14183A" opacity={0.92} stroke={OUT} strokeWidth={7} />
            <rect x={-210} y={-150} width={420} height={270} rx={34} fill="none" stroke={CYAN} strokeWidth={3} opacity={0.8} />
            <rect x={-196} y={-138} width={392} height={50} rx={24} fill="#FFFFFF" opacity={0.06} />
            <Glow x={0} y={-25} r={140} color={BLUE} o={0.5} id="s3coin" />
            <Art name="crypto-coin-blue" x={0} y={-22} h={190} ar={AR.coin} />
          </Pop>
          <NPill text="منصة عملات رقمية" x={px} y={py + 175} size={50} kind="white" id="c08s3m" p={(t - T.platform - 0.1) / 0.3} />
          <NPill text="بايبت" x={px} y={py + 265} size={64} kind="gold" id="c08s3b" p={(t - T.bybit + 0.1) / 0.3} />
          <Pop t={t} at={T.dubai - 0.1} x={dx} y={dy}>
            <path d="M0 0 C-34 -40 -46 -62 -46 -84 A46 46 0 0 1 46 -84 C46 -62 34 -40 0 0 Z" fill="#E23A4E" stroke={OUT} strokeWidth={7} />
            <circle cx={0} cy={-84} r={17} fill="#FFFFFF" stroke={OUT} strokeWidth={5} />
          </Pop>
          <NPill text="دبي" x={dx} y={dy + 60} size={60} kind="white" id="c08s3dubai" p={(t - T.dubai) / 0.3} />
        </g>
      )}
      <NPill text="عملية روتينية" x={960} y={150} size={60} kind="white" id="c08s3r" p={(t - T.routine + 0.1) / 0.3} />
    </g>
  );
};

// ── S4 · 474.58 · "ينقلون عملات من محفظة باردة، يعني مخزن مفصول عن الإنترنت، لمحفظة ثانية للتداول. عملية سووها مرات كثيرة" ─
const WAL = {x: 1390, y: 450, h: 440};
const PAN = {x: 545, y: 455, w: 500, h: 380};
const SOCK = {x: 1770, y: 250};
/** the glossy trading-wallet panel (code): header, a green chart line that keeps drawing, coin rows */
const TradePanel: React.FC<{t: number; at: number}> = ({t, at}) => {
  const g = uid('c08tp', 'p');
  const draw = eo(t, at + 0.15, 0.8);
  const pts = [[-200, 90], [-140, 60], [-90, 76], [-30, 20], [30, 36], [90, -20], [150, -6], [200, -60]];
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1] + Math.sin(t * 1.6 + i) * 4}`).join(' ');
  return (
    <g>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2E2760" />
          <stop offset="1" stopColor="#151130" />
        </linearGradient>
      </defs>
      <rect x={-PAN.w / 2 + 10} y={-PAN.h / 2 + 16} width={PAN.w} height={PAN.h} rx={40} fill="#000" opacity={0.35} />
      <rect x={-PAN.w / 2} y={-PAN.h / 2} width={PAN.w} height={PAN.h} rx={40} fill={`url(#${g})`} stroke={OUT} strokeWidth={8} />
      <rect x={-PAN.w / 2} y={-PAN.h / 2} width={PAN.w} height={PAN.h} rx={40} fill="none" stroke={GREEN} strokeWidth={3} opacity={0.6} />
      <rect x={-PAN.w / 2 + 16} y={-PAN.h / 2 + 12} width={PAN.w - 32} height={46} rx={22} fill="#FFFFFF" opacity={0.06} />
      <BlueCoin x={PAN.w / 2 - 62} y={-PAN.h / 2 + 62} r={34} t={0} />
      <rect x={-PAN.w / 2 + 40} y={-PAN.h / 2 + 50} width={250} height={24} rx={12} fill="#A9A6C8" opacity={0.5} />
      <path d={`M${-PAN.w / 2 + 40} ${-PAN.h / 2 + 122} h150`} stroke="#A9A6C8" strokeWidth={14} strokeLinecap="round" opacity={0.3} />
      <path d={`M-200 110 H210`} stroke="#3A3166" strokeWidth={4} />
      <path d={d} fill="none" stroke={GREEN} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" opacity={0.25} pathLength={1} style={{strokeDasharray: `${draw} 1`, filter: 'blur(5px)'}} />
      <path d={d} fill="none" stroke={GREEN} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" pathLength={1} style={{strokeDasharray: `${draw} 1`}} />
      <path d="M176 -92 L204 -62 L218 -100 Z" fill={GREEN} stroke={OUT} strokeWidth={4} opacity={draw} />
    </g>
  );
};
export const S4: React.FC<{t: number}> = ({t}) => {
  const out = eo(t, T.offline, 0.45);
  const plugX = lerp(SOCK.x, SOCK.x - 40, out), plugY = lerp(SOCK.y + 70, SOCK.y + 300, out);
  const sx = WAL.x + 150, sy = WAL.y - 140;
  const arrow = eo(t, T.forTrade - 0.1, 0.35);
  const ax0 = WAL.x - 260, ax1 = PAN.x + PAN.w / 2 + 30;
  cueSfx('pop', 'c08-panel', t >= T.trading && t < T.trading + 0.3, PAN.x, {at: T.trading, hit: 0.125});
  return (
    <g>
      <ScienceWorld t={t} id="c08s4w" />
      <HoloRing x={WAL.x} y={WAL.y + 250} rx={290} t={t} />
      <HoloRing x={PAN.x} y={PAN.y + 250} rx={290} t={t} />
      {/* the wall socket + the network cable (from the safe's back) */}
      <g transform={`translate(${SOCK.x} ${SOCK.y})`}>
        <rect x={-60} y={-80} width={120} height={160} rx={18} fill="#3A4466" stroke={OUT} strokeWidth={7} />
        <rect x={-48} y={-70} width={96} height={20} rx={8} fill="#FFFFFF" opacity={0.12} />
        <rect x={-26} y={-22} width={52} height={44} rx={6} fill="#0A0C1C" stroke={OUT} strokeWidth={4} />
        <circle cx={0} cy={-56} r={8} fill={out > 0.5 ? '#E23A4E' : GREEN} />
      </g>
      <path d={`M${sx} ${sy} C${sx + 120} ${sy - 10} ${plugX - 40} ${plugY + 120 - out * 60} ${plugX} ${plugY + 26}`} fill="none" stroke={OUT} strokeWidth={20} strokeLinecap="round" />
      <path d={`M${sx} ${sy} C${sx + 120} ${sy - 10} ${plugX - 40} ${plugY + 120 - out * 60} ${plugX} ${plugY + 26}`} fill="none" stroke={CYAN} strokeWidth={10} strokeLinecap="round" />
      <g transform={`translate(${plugX} ${plugY}) rotate(${out * -35})`}>
        <rect x={-22} y={-40} width={44} height={66} rx={8} fill="#DCE6F5" stroke={OUT} strokeWidth={6} />
        <rect x={-12} y={-58} width={24} height={20} fill="#C9A24A" stroke={OUT} strokeWidth={4} />
      </g>
      {t >= T.offline && t < T.offline + 0.6 && Array.from({length: 7}, (_, i) => {
        const u = clamp01((t - T.offline) / 0.5), a = (i / 7) * Math.PI * 2;
        return <Sparkle key={i} x={SOCK.x + Math.cos(a) * 90 * ease.out(u)} y={SOCK.y + Math.sin(a) * 90 * ease.out(u)} r={18 * (1 - u)} o={1 - u} color={i % 2 ? CYAN : '#FFFFFF'} />;
      })}
      {/* the cold wallet: a frozen safe */}
      <HeroObject t={t} at={T.cold - 0.12} src={EL('cold-wallet')} ar={AR.wallet} x={WAL.x} y={WAL.y} h={WAL.h} glow={ICE} sparkles={8} enter="pop" id="c08s4wal" />
      {t >= T.cold && Array.from({length: 10}, (_, i) => {
        const u = ((t - T.cold) * 0.25 + rand(i * 7.1)) % 1;
        return <Sparkle key={i} x={WAL.x - 220 + rand(i * 3.3) * 440} y={WAL.y - 260 + u * 520} r={9 + rand(i) * 8} o={0.8 * Math.sin(u * Math.PI)} color="#FFFFFF" />;
      })}
      <NPill text="محفظة باردة" x={WAL.x} y={150} size={58} kind="cyan" id="c08s4c" p={(t - T.cold) / 0.3} />
      <Fade t={t} out={T.did - 0.1}>
        <NPill text="مفصول عن الإنترنت" x={1560} y={905} size={50} kind="white" id="c08s4o" p={(t - T.offline - 0.05) / 0.3} />
      </Fade>
      {/* the trading wallet */}
      <Pop t={t} at={T.trading - 0.1} x={PAN.x} y={PAN.y}><TradePanel t={t} at={T.trading} /></Pop>
      <NPill text="محفظة للتداول" x={PAN.x} y={150} size={58} kind="white" id="c08s4t" p={(t - T.trading) / 0.3} />
      {/* the transfer: a gold arrow right → left, coins sliding along */}
      {arrow > 0 && (
        <g>
          <line x1={ax0} y1={WAL.y} x2={lerp(ax0, ax1, arrow)} y2={WAL.y} stroke={GOLD} strokeWidth={28} strokeLinecap="round" opacity={0.25} style={{filter: 'blur(6px)'}} />
          <line x1={ax0} y1={WAL.y} x2={lerp(ax0, ax1 + 30, arrow)} y2={WAL.y} stroke={OUT} strokeWidth={20} strokeLinecap="round" />
          <line x1={ax0} y1={WAL.y} x2={lerp(ax0, ax1 + 30, arrow)} y2={WAL.y} stroke={GOLD} strokeWidth={11} strokeLinecap="round" />
          <path d={`M${lerp(ax0, ax1, arrow)} ${WAL.y} l40 -34 v68 Z`} fill={GOLD} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
          {t >= T.forTrade + 0.15 && Array.from({length: 3}, (_, i) => {
            const u = ((t - T.forTrade - 0.15) / 0.8 + i / 3) % 1;
            return <BlueCoin key={i} x={lerp(ax0 - 10, ax1 + 30, ease.inOut(u))} y={WAL.y - 58} r={26} t={t} o={Math.sin(u * Math.PI)} />;
          })}
        </g>
      )}
      {/* «سووها مرات كثيرة» — the same transfer, done again and again ✔ ✔ ✔ */}
      {[0, 1, 2].map((i) => (
        <Pop key={i} t={t} at={T.did + i * 0.25} x={(ax0 + ax1) / 2 + 20} y={655 + i * 82}>
          <rect x={-120} y={-30} width={240} height={60} rx={30} fill="#1E1840" stroke={OUT} strokeWidth={5} opacity={0.9} />
          <path d="M60 0 H-40" stroke={GOLD} strokeWidth={8} strokeLinecap="round" opacity={0.7} />
          <path d="M-40 0 l18 -14 v28 Z" fill={GOLD} opacity={0.7} />
          <BlueCoin x={84} y={0} r={18} />
          <Mark kind="check" x={-90} y={0} r={22} />
        </Pop>
      ))}
      <NPill text="مرات كثيرة" x={(ax0 + ax1) / 2 + 20} y={935} size={46} kind="grey" id="c08s4m" p={(t - T.many) / 0.3} />
    </g>
  );
};

// ── S5 · 481.16 · "بس هالمرة، حسب التحقيقات، المشكلة كانت مزروعة قبل بيومين" ───────────────────────────────────────
/** a blank tear-off calendar page (no dates: only spoken numbers on screen) */
const CalPage: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number; id: string}> = ({x, y, s = 1, rot = 0, o = 1, id}) => {
  const g = uid('c08cal', id);
  const w = 300, h = 330;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <defs><linearGradient id={g} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FF5A6A" /><stop offset="1" stopColor="#C8283A" /></linearGradient></defs>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={24} fill="#F4F2FA" stroke={OUT} strokeWidth={8} />
      <path d={`M${-w / 2} ${-h / 2 + 90} V${-h / 2 + 24} Q${-w / 2} ${-h / 2} ${-w / 2 + 24} ${-h / 2} H${w / 2 - 24} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 24} V${-h / 2 + 90} Z`} fill={`url(#${g})`} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      {Array.from({length: 12}, (_, i) => <rect key={i} x={-110 + (i % 4) * 60} y={-30 + Math.floor(i / 4) * 56} width={40} height={36} rx={8} fill="#C9C4DC" />)}
    </g>
  );
};
const SCR = {x: 760, y: 560, s: 0.88};
const MAG = {x: 1170, y: 560, r: 215};
export const S5: React.FC<{t: number}> = ({t}) => {
  const red = sm(t, T.thisTime, 0.6);
  const gl = t >= T.thisTime && t < T.thisTime + 0.42;
  const f = Math.floor(t * 60);
  const jx = gl ? (rand(f * 1.7) - 0.5) * 34 : 0;
  const magX = moveTo(t, T.invest - 0.15, 1700, MAG.x, 0.55);
  const mal = popAt(t, T.planted - 0.05);
  const bad = t >= T.planted;
  const alarm = bad ? 0.5 + 0.5 * Math.sin((t - T.planted) * 11) : 0;
  const pg = (i: number) => {
    const a = T.twoDays + i * 0.16;
    const k = ease.out(clamp01((t - a) / 0.3));
    return {o: t >= a ? 1 : 0, y: lerp(-260, 0, k), rot: lerp(-24, (i ? 4 : -3), k)};
  };
  cueSfx('page', 'c08-cal1', t >= T.twoDays && t < T.twoDays + 0.3, 1650, {at: T.twoDays, hit: 0.25});
  return (
    <g>
      <NightSky t={t} id="c08s5sky" />
      <Glow x={SCR.x} y={SCR.y} r={700} color={red > 0 ? '#E23A4E' : CYAN} o={0.18 + 0.12 * red} id="s5bg" />
      {/* the same transfer screen — it freezes and bleeds red */}
      <g transform={`translate(${jx} 0)`}>
        <TransferScreen t={t} at={480.0} x={SCR.x} y={SCR.y} s={SCR.s} press={1e4} title="نقل عملات" from="محفظة باردة" to="محفظة للتداول" amount="عملات رقمية" button="تأكيد" id="c08s5tr" />
        {red > 0 && <rect x={SCR.x - 460 * SCR.s} y={SCR.y - 380 * SCR.s} width={920 * SCR.s} height={760 * SCR.s} rx={44 * SCR.s} fill="#E23A4E" opacity={0.3 * red} style={{mixBlendMode: 'multiply'}} />}
        {gl && [0, 1, 2, 3].map((i) => (
          <rect key={i} x={SCR.x - 420 + (rand(f + i * 9) - 0.5) * 60} y={SCR.y - 300 + rand(f * 3 + i) * 600} width={840} height={10 + rand(f + i) * 26} fill={i % 2 ? '#57D9FA' : '#FF5A6A'} opacity={0.55} />
        ))}
      </g>
      {gl && <rect x={0} y={0} width={W} height={H} fill="#FFFFFF" opacity={0.18 * (1 - (t - T.thisTime) / 0.42)} />}
      {/* the red bleeding from the edges */}
      {red > 0 && (
        <g opacity={red}>
          <defs>
            <radialGradient id="c08s5vig" cx="0.5" cy="0.5" r="0.75">
              <stop offset="0.55" stopColor="#E23A4E" stopOpacity={0} />
              <stop offset="1" stopColor="#B0102A" stopOpacity={0.75} />
            </radialGradient>
          </defs>
          <rect x={0} y={0} width={W} height={H} fill="url(#c08s5vig)" />
        </g>
      )}
      {bad && <Glow x={960} y={-40} r={520} color="#FF2A3E" o={0.6 * alarm} id="s5alarm" />}
      {/* the investigators' magnifier: malware sunk inside the code */}
      <Magnifier t={t} at={T.invest - 0.15} x={magX} y={MAG.y} r={MAG.r} angle={50} id="c08s5mag">
        <rect x={-MAG.r} y={-MAG.r} width={MAG.r * 2} height={MAG.r * 2} fill="#0B0920" />
        {Array.from({length: 9}, (_, i) => (
          <rect key={i} x={-170 + (i % 3) * 30} y={-180 + i * 42} width={180 + ((i * 53) % 140)} height={16} rx={8} fill={bad && i > 2 && i < 7 ? '#FF5A6A' : '#57D9FA'} opacity={0.75} />
        ))}
        {mal.o > 0 && (
          <g transform={`translate(0 ${16 * (1 - mal.s)}) scale(${mal.s})`} opacity={mal.o}>
            <Glow x={0} y={0} r={150} color="#FF2A3E" o={0.7} id="s5mal" />
            <Art name="malware-file" x={0} y={8} h={230} ar={AR.malware} />
          </g>
        )}
      </Magnifier>
      <NPill text="حسب التحقيقات" x={SCR.x} y={118} size={54} kind="white" id="c08s5i" p={(t - T.invest) / 0.3} />
      {/* «قبل بيومين» — two pages come BACK onto the calendar */}
      <Pop t={t} at={T.twoDays - 0.25} x={1650} y={300}>
        <CalPage x={0} y={0} s={0.72} id="c08s5c0" />
        {[0, 1].map((i) => {
          const q = pg(i);
          return q.o ? <CalPage key={i} x={0} y={q.y} s={0.72} rot={q.rot} id={`c08s5c${i + 1}`} /> : null;
        })}
      </Pop>
      <NPill text="قبل بيومين" x={1650} y={500} size={54} kind="red" id="c08s5b" p={(t - T.twoDays - 0.05) / 0.3} />
    </g>
  );
};

// ── S6 · 485.62 · "الهاكرز اخترقوا خدمة تعتمد عليها المنصة، وزرعوا فيها كود مصمم لمحفظتهم بالذات" ──────────────────────
const SRV = {x: 1400, y: 500, h: 560};
const TGT = {x: 1735, y: 850};
const CABLE = `M${SRV.x + 190} ${SRV.y + 170} C${SRV.x + 300} ${SRV.y + 170} ${TGT.x - 150} ${TGT.y} ${TGT.x - 80} ${TGT.y}`;
const cablePt = (u: number) => {
  // cubic bezier from CABLE's points
  const p0 = [SRV.x + 190, SRV.y + 170], p1 = [SRV.x + 300, SRV.y + 170], p2 = [TGT.x - 150, TGT.y], p3 = [TGT.x - 80, TGT.y];
  const m = 1 - u;
  return [0, 1].map((j) => m * m * m * p0[j] + 3 * m * m * u * p1[j] + 3 * m * u * u * p2[j] + u * u * u * p3[j]);
};
const HackerDesk: React.FC<{t: number}> = ({t}) => (
  <g>
    {[330, 640].map((x, i) => (
      <g key={x}>
        <Glow x={x} y={560} r={260} color={RED} o={0.3} id={`s6h${i}`} />
        <StoryPerson x={x} y={1010} s={1.55} t={t} role="hacker" rim={RED} pose="idle" flip={i === 1} id={`c08s6h${i}`} />
      </g>
    ))}
    {/* the desk: top, front, a soft red light on its edge */}
    <rect x={110} y={790} width={760} height={34} rx={10} fill="#3A2440" stroke={OUT} strokeWidth={7} />
    <rect x={124} y={796} width={732} height={8} rx={4} fill="#FF8A96" opacity={0.35} />
    <path d="M130 824 H850 L830 1090 H150 Z" fill="#1E1222" stroke={OUT} strokeWidth={7} />
    <path d="M150 850 H830" stroke="#FFFFFF" strokeWidth={4} opacity={0.06} />
    {[330, 640].map((x, i) => (
      <Laptop key={x} t={t} at={484.5} x={x} y={796} w={250} glow={RED} id={`c08s6l${i}`} screen={
        <g>
          <rect x={0} y={0} width={1000} height={625} fill="#16060E" />
          {Array.from({length: 8}, (_, j) => <rect key={j} x={70 + (j % 3) * 50} y={60 + j * 66} width={360 + ((j * 97 + i * 50) % 420)} height={30} rx={14} fill={j % 3 === 1 ? '#FF5A6A' : '#7CE07C'} opacity={0.8} />)}
        </g>
      } />
    ))}
  </g>
);
export const S6: React.FC<{t: number}> = ({t}) => {
  const line = eo(t, T.hacked - 0.05, 0.4);
  const k = ease.inOut(clamp01((t - T.plant) / 0.75));
  const mx = lerp(520, SRV.x, k), my = lerp(640, SRV.y - 40, k) - Math.sin(k * Math.PI) * 260;
  const sink = clamp01((t - T.code) / 0.4);
  const redSrv = sm(t, T.code, 0.5);
  const cu = ease.inOut(clamp01((t - T.wallet) / 0.55));
  const [hx, hy] = cablePt(cu);
  const lock = t >= T.wallet + 0.55 ? popRef(clamp01((t - T.wallet - 0.55) / 0.25)).s : 1.4;
  cueSfx('glitch', 'c08-s6line', t >= T.hacked && t < T.hacked + 0.3, 900, {at: T.hacked, hit: 0.2});
  cueSfx('swish', 'c08-s6mal', t >= T.plant && t < T.plant + 0.3, 900, {at: T.plant, hit: 0.35});
  cueSfx('glitch', 'c08-s6code', t >= T.code && t < T.code + 0.3, SRV.x, {at: T.code, hit: 0.1});
  cueSfx('swish', 'c08-s6aim', t >= T.wallet && t < T.wallet + 0.3, 1600, {at: T.wallet, hit: 0.3});
  cueSfx('click', 'c08-s6lock', t >= T.wallet + 0.55 && t < T.wallet + 0.85, TGT.x, {at: T.wallet + 0.55, hit: 0.05});
  return (
    <g>
      <WarWorld t={t} id="c08s6w" embers={14} />
      {/* back wall: dim racks with blinking red LEDs → depth */}
      {[160, 420, 1000, 1240, 1640].map((x, i) => (
        <g key={x} opacity={0.5}>
          <rect x={x - 70} y={150} width={140} height={600} rx={10} fill="#1A0C14" stroke="#05030F" strokeWidth={6} />
          {Array.from({length: 9}, (_, j) => <circle key={j} cx={x - 40 + (j % 2) * 30} cy={190 + j * 62} r={6} fill={RED} opacity={0.3 + 0.7 * (Math.sin(t * 3 + i * 1.7 + j) > 0.4 ? 1 : 0.2)} />)}
        </g>
      ))}
      <rect x={0} y={780} width={W} height={300} fill="#12060C" opacity={0.75} />
      {/* the service's server + its cyan cable to the platform's cold wallet */}
      <ellipse cx={SRV.x} cy={SRV.y + 290} rx={240} ry={34} fill="#000" opacity={0.5} />
      <Glow x={SRV.x} y={SRV.y} r={380} color={redSrv > 0.5 ? RED : CYAN} o={0.3 + 0.2 * redSrv} id="s6srv" />
      <path d={CABLE} fill="none" stroke={OUT} strokeWidth={20} strokeLinecap="round" />
      <path d={CABLE} fill="none" stroke={CYAN} strokeWidth={10} strokeLinecap="round" />
      <Art name="server-tower" x={SRV.x} y={SRV.y} h={SRV.h} ar={AR.server} />
      {redSrv > 0 && <Art name="server-tower" x={SRV.x} y={SRV.y} h={SRV.h} ar={AR.server} o={0.75 * redSrv} filter="sepia(1) saturate(7) hue-rotate(-50deg) brightness(0.9)" />}
      <Glow x={TGT.x} y={TGT.y} r={140} color={ICE} o={0.5} id="s6tgt" />
      <Art name="cold-wallet" x={TGT.x} y={TGT.y} h={150} ar={AR.wallet} />
      <HackerDesk t={t} />
      {/* «اخترقوا» — a red glowing line from their laptops into the server */}
      {line > 0 && (
        <g>
          <path d={`M640 560 Q1000 250 ${SRV.x - 120} ${SRV.y - 60}`} fill="none" stroke={RED} strokeWidth={30} strokeLinecap="round" opacity={0.3} pathLength={1} style={{strokeDasharray: `${line} 1`, filter: 'blur(6px)'}} />
          <path d={`M640 560 Q1000 250 ${SRV.x - 120} ${SRV.y - 60}`} fill="none" stroke="#FF8A96" strokeWidth={10} strokeLinecap="round" strokeDasharray="1 0" pathLength={1} style={{strokeDasharray: `${line} 1`}} />
        </g>
      )}
      <Fade t={t} out={T.wallet}>
        <NPill text="خدمة تعتمد عليها المنصة" x={SRV.x - 60} y={150} size={50} kind="white" id="c08s6s" p={(t - T.service) / 0.3} />
      </Fade>
      {/* «زرعوا» — the malware file flies in and sinks */}
      {t >= T.plant && sink < 1 && (
        <g transform={`translate(${mx} ${my}) scale(${1 - 0.8 * sink}) rotate(${(1 - k) * -20})`} opacity={1 - sink}>
          <Glow x={0} y={0} r={130} color="#FF2A3E" o={0.6} id="s6m" />
          <Art name="malware-file" x={0} y={0} h={190} ar={AR.malware} />
        </g>
      )}
      {/* «لمحفظتهم» — a red crosshair runs down the cable and locks on the cold wallet */}
      {t >= T.wallet && (
        <g transform={`translate(${hx} ${hy}) scale(${lock})`}>
          <circle r={58} fill="none" stroke={OUT} strokeWidth={16} />
          <circle r={58} fill="none" stroke={RED} strokeWidth={8} />
          {[0, 90, 180, 270].map((a) => <line key={a} x1={0} y1={-34} x2={0} y2={-84} stroke={RED} strokeWidth={9} strokeLinecap="round" transform={`rotate(${a})`} />)}
          <circle r={8} fill={RED} />
        </g>
      )}
      <NPill text="بالذات" x={TGT.x - 30} y={TGT.y - 150} size={56} kind="red" id="c08s6x" p={(t - T.exact) / 0.3} />
    </g>
  );
};

// ── S7 · 491.68 · "الموظف يشوف عملية عادية… وهو في الحقيقة يسلّم المفاتيح. وخلال حوالي نص ساعة" ── the X-ray screen ──────
const MON = {x: 960, y: 450, w: 1060, h: 600};
const SL = MON.x - MON.w / 2, ST = MON.y - MON.h / 2;
const SAFE = {x: 1255, y: 470, h: 330};
const HAND = {x: 580, y: 470};
const ClockFace: React.FC<{x: number; y: number; r: number; mA: number; s?: number}> = ({x, y, r, mA, s = 1}) => {
  const rad = ((mA - 90) * Math.PI) / 180;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={r + 24} fill={GOLD} opacity={0.18} />
      <circle r={r + 12} fill="#E9A90C" stroke={OUT} strokeWidth={9} />
      <circle r={r} fill="#FBF6E8" stroke={OUT} strokeWidth={6} />
      {Array.from({length: 12}, (_, i) => {
        const a = (i / 12) * Math.PI * 2, big = i % 3 === 0;
        return <line key={i} x1={Math.sin(a) * r * (big ? 0.7 : 0.8)} y1={-Math.cos(a) * r * (big ? 0.7 : 0.8)} x2={Math.sin(a) * r * 0.9} y2={-Math.cos(a) * r * 0.9} stroke={INK} strokeWidth={big ? 9 : 5} strokeLinecap="round" />;
      })}
      <path d={`M0 0 L0 ${-r * 0.86} A${r * 0.86} ${r * 0.86} 0 ${mA > 180 ? 1 : 0} 1 ${Math.cos(rad) * r * 0.86} ${Math.sin(rad) * r * 0.86} Z`} fill={RED} opacity={0.3} />
      <line x1={0} y1={0} x2={0} y2={-r * 0.48} stroke={INK} strokeWidth={14} strokeLinecap="round" transform="rotate(300)" />
      <line x1={0} y1={0} x2={Math.cos(rad) * r * 0.76} y2={Math.sin(rad) * r * 0.76} stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <circle r={11} fill="#E23A4E" stroke={OUT} strokeWidth={5} />
    </g>
  );
};
/** the hidden layer behind the "normal" screen: the frozen safe, a red tunnel, a gloved hand (screen coords) */
const Hidden: React.FC<{t: number}> = ({t}) => {
  const kk = ease.inOut(clamp01((t - T.keys + 0.05) / 0.5));
  const kx = lerp(SAFE.x - 40, HAND.x + 70, kk), ky = lerp(SAFE.y - 10, HAND.y - 20, kk) - Math.sin(kk * Math.PI) * 26;
  const open = sm(t, T.within, 0.45);
  const caught = t >= T.keys + 0.5;
  return (
    <g>
      <rect x={SL} y={ST} width={MON.w} height={MON.h} fill="#12061A" />
      {/* the red tunnel: rings in perspective from the safe to the hand */}
      <path d={`M${SAFE.x - 60} ${SAFE.y - 110} L${HAND.x + 40} ${HAND.y - 70} L${HAND.x + 40} ${HAND.y + 70} L${SAFE.x - 60} ${SAFE.y + 110} Z`} fill="#3A0A1C" />
      {Array.from({length: 9}, (_, i) => {
        const u = ((i / 9) + (t * 0.6) % (1 / 9)) % 1;
        const x = lerp(SAFE.x - 60, HAND.x + 40, u), r = lerp(110, 70, u);
        return <ellipse key={i} cx={x} cy={lerp(SAFE.y, HAND.y, u)} rx={r * 0.32} ry={r} fill="none" stroke={RED} strokeWidth={6} opacity={0.35 + 0.4 * Math.sin(u * Math.PI)} />;
      })}
      <path d={`M${SAFE.x - 60} ${SAFE.y} L${HAND.x + 40} ${HAND.y}`} stroke="#FF8A96" strokeWidth={8} strokeDasharray="10 22" opacity={0.6} />
      {/* the frozen safe (the cold wallet) — its door glows open on «وخلال» */}
      <Glow x={SAFE.x} y={SAFE.y} r={260} color={open > 0 ? BLUE : ICE} o={0.35 + 0.5 * open} id="s7safe" />
      <Art name="cold-wallet" x={SAFE.x} y={SAFE.y} h={SAFE.h} ar={AR.wallet} />
      {open > 0 && (
        <g>
          <path d={`M${SAFE.x - 70} ${SAFE.y - 110} h${150} v${230} h${-150} Z`} fill="#BFE9FF" opacity={0.55 * open} />
          <path d={`M${SAFE.x + 80} ${SAFE.y - 116} L${SAFE.x + 80 + 120 * open} ${SAFE.y - 150} L${SAFE.x + 80 + 120 * open} ${SAFE.y + 150} L${SAFE.x + 80} ${SAFE.y + 118} Z`} fill="#8C9AB4" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
          {/* blue coins stream down the tunnel after the key */}
          {Array.from({length: 8}, (_, i) => {
            const u = ((t - T.within) / 0.7 + i / 8) % 1;
            if (t - T.within < (i / 8) * 0.7) return null;
            return <BlueCoin key={i} x={lerp(SAFE.x - 70, HAND.x + 60, ease.inOut(u))} y={lerp(SAFE.y + 20, HAND.y + 10, u) + Math.sin(i * 2.3) * 30} r={26} t={t} o={Math.sin(u * Math.PI)} />;
          })}
        </g>
      )}
      {/* the hacker's gloved hand (red rim) */}
      <g transform={`translate(${HAND.x} ${HAND.y + (caught ? 6 : 0)})`}>
        <path d="M-150 60 L-60 20 L-60 100 L-150 130 Z" fill="#14101C" stroke={RED} strokeWidth={5} />
        <path d="M-70 -40 Q-20 -70 30 -54 L60 -60 Q80 -58 76 -40 L40 -30 L70 -24 Q90 -20 84 0 L44 6 L66 14 Q82 22 72 38 L34 40 L50 52 Q60 66 44 72 L-40 86 Q-80 80 -84 40 Z" fill="#1E1A28" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
        <path d="M-70 -40 Q-20 -70 30 -54 L60 -60 Q80 -58 76 -40 L40 -30 L70 -24 Q90 -20 84 0 L44 6 L66 14 Q82 22 72 38 L34 40 L50 52 Q60 66 44 72 L-40 86 Q-80 80 -84 40 Z" fill="none" stroke={RED} strokeWidth={3} opacity={0.9} />
      </g>
      {/* «المفاتيح» — the key races down the tunnel into the hand */}
      {t >= T.keys - 0.6 && (
        <g transform={`translate(${kx} ${ky}) rotate(45)`}>
          <Glow x={0} y={0} r={120} color={GOLD} o={0.6} id="s7key" />
          <Art name="glowing-key" x={0} y={0} h={200} ar={AR.key} />
        </g>
      )}
      {kk > 0 && kk < 1 && [1, 2, 3].map((i) => (
        <line key={i} x1={kx + 40 + i * 50} y1={ky - 30 + i * 18} x2={kx + 120 + i * 70} y2={ky - 30 + i * 18} stroke="#FFE58A" strokeWidth={6} strokeLinecap="round" opacity={0.5 * (1 - i / 4)} />
      ))}
      {caught && <RevealRing t={t} at={T.keys + 0.5} x={HAND.x} y={HAND.y} r={150} color={RED} boom={false} />}
    </g>
  );
};
/** the calm "normal transfer" card on the employee's monitor */
const FrontUI: React.FC<{t: number}> = ({t}) => {
  const pulse = t >= T.normal ? 0.5 + 0.5 * Math.sin((t - T.normal) * 7) : 0;
  const click = t >= T.hands && t < T.hands + 0.25 ? 1 - 0.06 * Math.sin(Math.PI * (t - T.hands) / 0.25) : 1;
  return (
    <g>
      <rect x={SL} y={ST} width={MON.w} height={MON.h} fill="#13183A" />
      <rect x={SL} y={ST} width={MON.w} height={70} fill="#1D2450" />
      {[0, 1, 2].map((i) => <circle key={i} cx={SL + 40 + i * 34} cy={ST + 35} r={10} fill={['#FF5A6A', '#FFC928', '#2BD17E'][i]} opacity={0.8} />)}
      <circle cx={MON.x} cy={ST + 200} r={86} fill={GREEN} stroke={OUT} strokeWidth={8} />
      <path d={`M${MON.x - 40} ${ST + 200} l28 30 l52 -60`} fill="none" stroke="#FFFFFF" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
      <GlowText text="عملية عادية" x={MON.x} y={ST + 345} size={84} tone="white" id="c08s7n" />
      <g transform={`translate(${MON.x} ${ST + 485}) scale(${click})`}>
        {pulse > 0 && <rect x={-205 - 14 * pulse} y={-58 - 14 * pulse} width={410 + 28 * pulse} height={116 + 28 * pulse} rx={58 + 14 * pulse} fill="none" stroke="#7CF0B0" strokeWidth={8} opacity={0.7 * pulse} />}
        <rect x={-205} y={-58} width={410} height={116} rx={58} fill="#18B070" stroke={OUT} strokeWidth={8} />
        <rect x={-185} y={-48} width={370} height={34} rx={17} fill="#FFFFFF" opacity={0.25} />
        <GlowText text="تأكيد" x={0} y={2} size={64} tone="white" id="c08s7b" />
      </g>
    </g>
  );
};
export const S7: React.FC<{t: number}> = ({t}) => {
  const ys = lerp(ST, ST + MON.h, ease.inOut(clamp01((t - T.truth) / 0.6)));
  const push = sm(t, T.truth, 1.2);
  const z = lerp(1, 1.35, push) * (1 + 0.004 * Math.max(0, t - T.s7));
  const fz = 1 + (z - 1) * 2.6;
  const g = uid('c08s7', 'm');
  const clockIn = popAt(t, T.half - 0.1);
  const mA = 180 * ease.inOut(clamp01((t - T.half) / 0.6));
  cueSfx('swish', 'c08-scan', t >= T.truth && t < T.truth + 0.3, 960, {at: T.truth, hit: 0.3});
  cueSfx('click', 'c08-click', t >= T.hands && t < T.hands + 0.3, 1390, {at: T.hands, hit: 0.04});
  return (
    <g>
      {/* the office at night (the same Dubai floor, dimmed) */}
      <PlateWorld t={t} src={DUBAI} id="c08s7plate" at={T.s7} dur={6} from={{x: 0.3, y: 0.55, s: 1.25}} to={{x: 0.32, y: 0.55, s: 1.3}} look="natural" />
      <rect x={0} y={0} width={W} height={H} fill="#070616" opacity={0.72} />
      <g transform={`translate(960 470) scale(${z}) translate(-960 -470)`}>
        {/* monitor glow + bezel + stand */}
        <Glow x={MON.x} y={MON.y} r={760} color={t >= T.truth ? RED : CYAN} o={0.28} id="s7mon" />
        <rect x={MON.x - 60} y={MON.y + MON.h / 2 + 20} width={120} height={120} fill="#2A2C44" stroke={OUT} strokeWidth={8} />
        <rect x={MON.x - 200} y={MON.y + MON.h / 2 + 130} width={400} height={36} rx={14} fill="#2A2C44" stroke={OUT} strokeWidth={8} />
        <rect x={SL - 30} y={ST - 30} width={MON.w + 60} height={MON.h + 60} rx={30} fill="#1C1E30" stroke={OUT} strokeWidth={10} />
        <rect x={SL - 20} y={ST - 22} width={MON.w + 40} height={10} rx={5} fill="#FFFFFF" opacity={0.1} />
        <defs>
          <clipPath id={`${g}top`}><rect x={SL} y={ST} width={MON.w} height={Math.max(0, ys - ST)} /></clipPath>
          <clipPath id={`${g}bot`}><rect x={SL} y={ys} width={MON.w} height={Math.max(0, ST + MON.h - ys)} /></clipPath>
          <clipPath id={`${g}all`}><rect x={SL} y={ST} width={MON.w} height={MON.h} /></clipPath>
        </defs>
        <g clipPath={`url(#${g}all)`}>
          {/* below the scan line: the calm screen · above it: the truth, with the UI ghosted at 25 % */}
          <g clipPath={`url(#${g}bot)`}><FrontUI t={t} /></g>
          {ys > ST && (
            <g clipPath={`url(#${g}top)`}>
              <Hidden t={t} />
              <g opacity={0.2}><FrontUI t={t} /></g>
            </g>
          )}
          {t >= T.truth && ys < ST + MON.h && (
            <g>
              <rect x={SL} y={ys - 40} width={MON.w} height={40} fill={CYAN} opacity={0.25} />
              <rect x={SL} y={ys - 4} width={MON.w} height={8} fill="#E8FBFF" />
            </g>
          )}
        </g>
      </g>
      {/* foreground: the employee's shoulder + head (over-shoulder), his hand on the mouse */}
      <g opacity={1 - sm(t, T.truth + 0.2, 0.6)} transform={`translate(${-700 * (fz - 1)} ${700 * (fz - 1)}) scale(${fz})`} style={{transformOrigin: "0px 1080px"}}>
        <path d="M-80 1100 Q-60 860 180 820 Q420 790 560 900 Q640 980 650 1100 Z" fill="#141A30" stroke={OUT} strokeWidth={9} />
        <path d="M-60 1000 Q40 850 230 832" fill="none" stroke={CYAN} strokeWidth={6} opacity={0.8} />
        <circle cx={250} cy={690} r={165} fill="#141A30" stroke={OUT} strokeWidth={9} />
        <path d={`M110 600 A165 165 0 0 1 380 580`} fill="none" stroke={CYAN} strokeWidth={7} />
      </g>
      <g opacity={1 - sm(t, T.keys, 0.5)} transform={`translate(${1390 + 320 * (fz - 1)} ${990 + 160 * (fz - 1)}) scale(${fz})`}>
        <ellipse cx={0} cy={40} rx={110} ry={26} fill="#000" opacity={0.4} />
        <path d="M-60 0 Q-60 -80 0 -80 Q60 -80 60 0 Q60 60 0 60 Q-60 60 -60 0 Z" fill="#2A2C44" stroke={OUT} strokeWidth={8} />
        <path d="M0 -80 V-22" stroke={OUT} strokeWidth={5} />
        <rect x={-50} y={-72} width={46} height={46} rx={20} fill="#FFFFFF" opacity={t >= T.hands && t < T.hands + 0.25 ? 0.5 : 0.1} />
        <circle cx={10} cy={-30} r={52} fill={CYAN} stroke={OUT} strokeWidth={8} transform={`translate(0 ${t >= T.hands && t < T.hands + 0.2 ? 6 : 0})`} />
        <path d="M60 -40 Q140 -10 220 40" fill="none" stroke="#141A30" strokeWidth={70} strokeLinecap="round" />
      </g>
      {/* the red flash as the key lands */}
      <Flash t={t} at={T.keys + 0.5} strength={0.35} color="#FF3A4E" />
      {/* «حوالي نص ساعة» — the minute hand sweeps half a turn */}
      {clockIn.o > 0 && (
        <g opacity={clockIn.o}>
          <ClockFace x={1640} y={230} r={96} mA={mA} s={clockIn.s} />
        </g>
      )}
      <NPill text="حوالي نص ساعة" x={1640} y={400} size={54} kind="white" id="c08s7h" p={(t - T.half) / 0.3} />
    </g>
  );
};

// ── S8 · 497.30 · "طار ما قيمته مليار ونص دولار" ─────────────────────────────────────────────────────────────────────
export const S8: React.FC<{t: number}> = ({t}) => {
  const gold = sm(t, T.andHalf - 0.2, 0.4);
  const lvl = 1 - eo(t, T.s8 - 0.4, T.billion - T.s8 + 0.4);
  const drop = clamp01((t - T.billion) / 0.4);
  const u = clamp01((t - T.andHalf) / 0.165);
  const q = pressIn(u);
  return (
    <g>
      <Rays t={t} id="c08s8rc" tone="cyan" />
      {gold > 0 && <g opacity={gold}><Rays t={t} id="c08s8rg" tone="gold" /></g>}
      <HeroObject t={t} at={T.s8 - 0.4} src={EL('crypto-coin-blue')} ar={AR.coin} x={960} y={390} h={450} glow={CYAN} sparkles={6} id="c08s8coin" />
      {/* the drained tube: the last drop falls on «مليار» */}
      <g transform="translate(1470 420)">
        <rect x={-62} y={-210} width={124} height={420} rx={60} fill="#BFE9FF" fillOpacity={0.16} stroke={OUT} strokeWidth={8} />
        <rect x={-50} y={200 - 400 * lvl} width={100} height={Math.max(0, 400 * lvl)} rx={42} fill={BLUE} opacity={0.85} />
        <rect x={-40} y={-196} width={22} height={380} rx={11} fill="#FFFFFF" opacity={0.25} />
        <rect x={-62} y={-210} width={124} height={420} rx={60} fill="none" stroke="#BFE9FF" strokeWidth={4} opacity={0.6} />
        {drop > 0 && drop < 1 && <circle cx={0} cy={lerp(215, 300, ease.in(drop))} r={14} fill={BLUE} stroke={OUT} strokeWidth={4} opacity={1 - drop} />}
      </g>
      {t >= T.andHalf && (
        <g transform={`translate(960 760) scale(${q.s})`} opacity={q.o}>
          <GlowText text="مليار ونص $" x={0} y={0} size={150} tone="gold" id="c08s8v" />
        </g>
      )}
      <RevealRing t={t} at={T.andHalf} x={960} y={390} r={320} tail />
      <Flash t={t} at={T.andHalf} strength={0.45} />
      <g opacity={eo(t, T.dollar - 0.1, 0.3)}>
        <GlowText text="ما قيمته مليار ونص دولار" x={960} y={905} size={58} tone="white" id="c08s8s" />
      </g>
    </g>
  );
};

// ── S10 · 503.82 · "في نص ساعة. وبدون ما أحد يطلع من بيته" ─────────────────────────────────────────────────────────────
const WIN = {x: 820, y: 560, w: 360};
const WIN_H = (WIN.w * H) / W;
/** the hacker's living room at night (full-frame world, drawn small inside the window when we pull out) */
const Lounge: React.FC<{t: number}> = ({t}) => (
  <g>
    <RoomWorld t={t} id="c08s10room" winX={1420} winY={110} />
    <rect x={0} y={0} width={W} height={H} fill="#0A0830" opacity={0.5} style={{mixBlendMode: 'multiply'}} />
    <rect x={0} y={0} width={W} height={H} fill="#100B2E" opacity={0.35} />
    {/* floor lamp: warm pool */}
    <Glow x={330} y={420} r={420} color="#FFB547" o={0.55} id="s10lamp" />
    <line x1={330} y1={360} x2={330} y2={940} stroke="#2A2240" strokeWidth={14} />
    <path d="M250 370 L410 370 L370 270 L290 270 Z" fill="#FFD27A" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <ellipse cx={330} cy={945} rx={80} ry={16} fill="#2A2240" stroke={OUT} strokeWidth={6} />
    {/* rug */}
    <ellipse cx={960} cy={990} rx={620} ry={70} fill="#5A2A5E" stroke={OUT} strokeWidth={6} opacity={0.9} />
    {/* sofa back + arms */}
    <rect x={540} y={560} width={840} height={260} rx={70} fill="#3E3A8C" stroke={OUT} strokeWidth={9} />
    <rect x={570} y={580} width={780} height={30} rx={15} fill="#FFFFFF" opacity={0.12} />
    {/* the hacker, laptop glowing red on his face */}
    <Glow x={960} y={600} r={260} color={RED} o={0.35} id="s10h" />
    <StoryPerson x={960} y={930} s={1.25} t={t} role="hacker" rim={RED} pose="hold" prop="laptop" id="c08s10h" />
    {/* seat cushion in front of his legs */}
    <rect x={560} y={780} width={800} height={130} rx={40} fill="#4B47A0" stroke={OUT} strokeWidth={9} />
    <rect x={590} y={792} width={740} height={22} rx={11} fill="#FFFFFF" opacity={0.15} />
    {[480, 1440].map((x) => (
      <g key={x}>
        <rect x={x - 70} y={640} width={140} height={290} rx={60} fill="#353180" stroke={OUT} strokeWidth={9} />
        <rect x={x - 50} y={655} width={100} height={22} rx={11} fill="#FFFFFF" opacity={0.15} />
      </g>
    ))}
    {/* fluffy slippers on the rug */}
    {[880, 1020].map((x, i) => (
      <g key={x} transform={`translate(${x} 975) rotate(${i ? 8 : -8})`}>
        <ellipse cx={0} cy={0} rx={62} ry={30} fill="#F3B6D8" stroke={OUT} strokeWidth={7} />
        <ellipse cx={-14} cy={-6} rx={40} ry={16} fill="#FFFFFF" opacity={0.6} />
        <circle cx={-30} cy={-24} r={9} fill={OUT} />
      </g>
    ))}
    {/* side table + steaming mug */}
    <rect x={1500} y={800} width={190} height={24} rx={8} fill="#6B4A3A" stroke={OUT} strokeWidth={7} />
    <rect x={1540} y={824} width={20} height={150} fill="#6B4A3A" stroke={OUT} strokeWidth={5} />
    <rect x={1630} y={824} width={20} height={150} fill="#6B4A3A" stroke={OUT} strokeWidth={5} />
    <rect x={1565} y={730} width={64} height={72} rx={10} fill="#E23A4E" stroke={OUT} strokeWidth={7} />
    <path d="M1629 748 q30 0 30 22 t-30 22" fill="none" stroke={OUT} strokeWidth={7} />
    {[0, 1].map((i) => {
      const u = (t * 0.5 + i * 0.5) % 1;
      return <path key={i} d={`M${1585 + i * 22} ${720 - u * 90} q-14 -20 0 -40 t0 -40`} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.5 * Math.sin(u * Math.PI)} />;
    })}
    {/* «في نص ساعة» */}
    <Pop t={t} at={T.half2 - 0.1} x={720} y={300}><ClockFace x={0} y={0} r={62} mA={180 * sm(t, T.half2, 0.6)} /></Pop>
    <NPill text="في نص ساعة" x={1010} y={300} size={60} kind="white" id="c08s10p" p={(t - T.half2) / 0.3} />
  </g>
);
export const S10: React.FC<{t: number}> = ({t}) => {
  const z0 = W / WIN.w;
  const k = ease.inOut(clamp01((t - T.home + 0.12) / 0.55));
  const z = Math.exp(lerp(Math.log(z0), 0, k));
  const cx = lerp(WIN.x, 960, k), cy = lerp(WIN.y, 560, k);
  const sc = WIN.w / W;
  cueSfx('whoosh', 'c08-pull', t >= T.home - 0.12 && t < T.home + 0.18, 960, {at: T.home - 0.12, hit: 0.25});
  return (
    <g transform={`translate(960 540) scale(${z}) translate(${-cx} ${-cy})`}>
      <NightSky t={t} id="c08s10sky" />
      <rect x={-200} y={860} width={2320} height={400} fill="#1A1440" />
      {/* the house from outside: door shut, one lit window */}
      <path d="M560 380 L960 170 L1360 380 Z" fill="#3B2A5E" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
      <rect x={600} y={380} width={720} height={500} fill="#4A3A78" stroke={OUT} strokeWidth={9} />
      <rect x={610} y={390} width={700} height={16} fill="#FFFFFF" opacity={0.08} />
      <rect x={1080} y={620} width={150} height={260} rx={8} fill="#2A1E48" stroke={OUT} strokeWidth={8} />
      <circle cx={1200} cy={760} r={9} fill={GOLD} />
      <Glow x={WIN.x} y={WIN.y} r={300} color="#FFB547" o={0.35} id="s10win" />
      <defs><clipPath id="c08s10clip"><rect x={WIN.x - WIN.w / 2} y={WIN.y - WIN_H / 2} width={WIN.w} height={WIN_H} /></clipPath></defs>
      <g clipPath="url(#c08s10clip)">
        <g transform={`translate(${WIN.x - WIN.w / 2} ${WIN.y - WIN_H / 2}) scale(${sc})`}><Lounge t={t} /></g>
      </g>
      <rect x={WIN.x - WIN.w / 2} y={WIN.y - WIN_H / 2} width={WIN.w} height={WIN_H} fill="none" stroke={OUT} strokeWidth={2} />
      {k > 0 && <rect x={WIN.x - WIN.w / 2 - 12} y={WIN.y - WIN_H / 2 - 12} width={WIN.w + 24} height={WIN_H + 24} fill="none" stroke="#2A1E48" strokeWidth={18} opacity={k} />}
      {[700, 1420].map((x) => <ellipse key={x} cx={x} cy={880} rx={110} ry={60} fill="#1E5A4A" stroke={OUT} strokeWidth={7} />)}
    </g>
  );
};

// ── S11 · 506.20 · "ومين وراها؟ مو عصابة" ───────────────────────────────────────────────────────────────────────────
export const S11: React.FC<{t: number}> = ({t}) => {
  const x = clamp01((t - T.gang + 0.05) / 0.165);
  const q = pressIn(x);
  const dark = sm(t, T.gang + 0.1, 0.4);
  return (
    <g>
      <NightSky t={t} id="c08s11sky" />
      <GridFloor id="c08s11f" t={t} />
      {/* the police lineup wall */}
      <rect x={330} y={230} width={1260} height={606} fill="#1E1840" stroke={OUT} strokeWidth={8} />
      {Array.from({length: 7}, (_, i) => <line key={i} x1={350} y1={300 + i * 80} x2={1570} y2={300 + i * 80} stroke="#B9B3E6" strokeWidth={i % 2 ? 3 : 6} opacity={0.3} />)}
      {[640, 960, 1280].map((x, i) => (
        <g key={x}>
          <path d={`M${x - 60} 230 L${x + 60} 230 L${x + 200} 836 L${x - 200} 836 Z`} fill="#FFFFFF" opacity={0.06} />
          <Robber x={x} y={836} s={1.25} t={t} id={`c08s11r${i}`} pose={i === 1 ? 'idle' : 'idle'} flip={i === 2} />
        </g>
      ))}
      {dark > 0 && <rect x={330} y={230} width={1260} height={606} fill="#05030F" opacity={0.5 * dark} />}
      <Pop t={t} at={T.behind - 0.05} x={960} y={140}><GlowText text="؟" x={0} y={0} size={170} tone="white" id="c08s11q" /></Pop>
      {t >= T.gang - 0.05 && (
        <g transform={`translate(960 530) scale(${q.s})`} opacity={q.o}>
          {[45, -45].map((a) => (
            <g key={a} transform={`rotate(${a})`}>
              <rect x={-330} y={-38} width={660} height={76} rx={38} fill={OUT} />
              <rect x={-320} y={-28} width={640} height={56} rx={28} fill="#E23A4E" />
            </g>
          ))}
        </g>
      )}
      <MarkPill t={t} at={T.gang + 0.1} text="مو عصابة" x={960} y={930} mark="cross" size={58} id="c08s11m" />
    </g>
  );
};

// ── S12 · 507.82 · "الف بي آي قال إنها كوريا الشمالية. دولة كاملة" ─────────────────────────────────────────────────
const REG = [[120, 31], [145, 44.5]] as [[number, number], [number, number]];
export const S12: React.FC<{t: number}> = ({t}) => {
  const proj = nightProj(REG);
  const [nx, ny] = proj(127, 40);
  const z = 1 + 0.12 * sm(t, T.korea, 1.6);
  const glow = t >= T.korea ? 0.6 + 0.2 * Math.sin((t - T.korea) * 4) : 0;
  return (
    <g>
      <NightSky t={t} id="c08s12sky" />
      <g transform={`translate(${nx} ${ny}) scale(${z}) translate(${-nx} ${-ny})`}>
        <Glow x={nx} y={ny} r={360} color="#E23A4E" o={glow} id="s12k" />
        <NightMap t={t} region={REG} mode="neon" neon={CYAN} id="c08s12map" areas={[
          {countries: [156, 410, 392, 643, 496], fill: '#1C1748'},
          {countries: [408], fill: '#E23A4E', outline: '#FFB0B8', at: T.korea - 0.15, spread: [127, 40], dur: 0.5},
          {countries: [408], fill: '#FF5A6A', outline: '#FFFFFF', at: T.state - 0.1, spread: [127, 40], dur: 0.6},
        ]} />
      </g>
      <Pop t={t} at={T.fbi - 0.1} x={1470} y={140} >
        <path d="M0 -46 L38 -30 V6 Q38 36 0 52 Q-38 36 -38 6 V-30 Z" fill={GOLD} stroke={OUT} strokeWidth={6} />
        <path d="M0 -22 l7 14 15 2 -11 10 3 15 -14 -7 -14 7 3 -15 -11 -10 15 -2 Z" fill="#FFF3C4" />
      </Pop>
      <NPill text="إف بي آي" x={1640} y={140} size={44} kind="white" id="c08s12f" p={(t - T.fbi) / 0.3} />
      <NPill text="كوريا الشمالية" x={nx + 360} y={ny - 170} size={66} kind="white" id="c08s12k" p={(t - T.korea) / 0.3} />
      <NPill text="دولة كاملة" x={nx + 400} y={ny + 40} size={64} kind="gold" id="c08s12d" p={(t - T.state) / 0.3} />
    </g>
  );
};

// ── S13 · 510.90 · "وشركات تحليل البلوكتشين قالت إنها غالباً أكبر سرقة معروفة من أي نوع في التاريخ" ───────────────────
const CUBES = Array.from({length: 7}, (_, i) => 1680 - i * 240);
const Cube: React.FC<{x: number; y: number; s: number; red: number}> = ({x, y, s, red}) => {
  const top = red > 0.5 ? '#FF8A96' : '#9FF0FF', left = red > 0.5 ? '#E23A4E' : '#3BC6E8', right = red > 0.5 ? '#A8182E' : '#1F8FB8';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -70 L70 -35 L0 0 L-70 -35 Z" fill={top} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-70 -35 L0 0 L0 80 L-70 45 Z" fill={left} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <path d="M70 -35 L0 0 L0 80 L70 45 Z" fill={right} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-50 -30 L0 -6" stroke="#FFFFFF" strokeWidth={5} opacity={0.5} strokeLinecap="round" />
    </g>
  );
};
const LOOT: [string, number][] = [['gold-bars', AR.bars], ['money-bundles', AR.bundles], ['giant-diamond', AR.diamond], ['empress-crown', AR.crown], ['empty-gold-frame', AR.frame]];
export const S13: React.FC<{t: number}> = ({t}) => {
  const magX = moveTo(t, T.chain, 1820, 160, 1.5);
  const away = sm(t, T.biggest - 0.15, 0.5);
  const cy = 430 + 520 * away;
  const shrink = lerp(1, 0.72, eo(t, T.biggest + 0.4, 1.0));
  return (
    <g>
      <ScienceWorld t={t} id="c08s13w" />
      {/* the block-chain: 7 glowing cubes linked across the frame; the stolen coins' trail turns red cube by cube */}
      <g opacity={1 - away}>
        {CUBES.map((x, i) => {
          const red = t >= T.chain && magX < x + 30 ? 1 : 0;
          cueSfx('tick', `c08-cube${i}`, red > 0 && t < T.chain + 2, x, {gain: 0.8});
          const q = popAt(t, T.s13 - 0.3 + i * 0.06);
          return (
            <g key={i}>
              {i < 6 && <line x1={x - 70} y1={cy + 6} x2={x - 170} y2={cy + 6} stroke={red && magX < x - 210 ? RED : CYAN} strokeWidth={12} strokeLinecap="round" opacity={0.9} />}
              <Glow x={x} y={cy} r={150} color={red ? RED : CYAN} o={0.35} id={`s13c${i}`} />
              <g transform={`translate(${x} ${cy}) scale(${q.s})`} opacity={q.o}><Cube x={0} y={0} s={1.2} red={red} /></g>
            </g>
          );
        })}
        <Magnifier t={t} at={T.chain - 0.1} x={magX} y={cy - 10} r={130} angle={50} id="c08s13mag">
          <rect x={-130} y={-130} width={260} height={260} fill="#0B0920" />
          <Cube x={0} y={-6} s={1.9} red={1} />
        </Magnifier>
        {[[300, 'c08s13a1', false], [1620, 'c08s13a2', true]].map(([x, id, fl]) => (
          <StoryPerson key={id as string} x={x as number} y={1050} s={0.95} t={t} role="programmer" glasses rim={CYAN} pose="up" prop="clipboard" flip={fl as boolean} id={id as string} />
        ))}
      </g>
      {/* «أكبر سرقة معروفة» — the coin rises over the past loot, which shrinks */}
      <RevealRing t={t} at={T.biggest} x={960} y={420} r={280} />
      <HeroObject t={t} at={T.biggest} src={EL('crypto-coin-blue')} ar={AR.coin} x={960} y={420} h={400} glow={CYAN} enter="rise" id="c08s13coin" />
      {LOOT.map(([n, ar], i) => {
        const x = 960 + (i - 2) * 230;
        const dim = t >= T.anyKind + 0.15 + i * 0.12 ? 0.35 : 1;
        return (
          <Pop key={n} t={t} at={T.biggest + 0.15 + i * 0.08} x={x} y={850}>
            <g transform={`scale(${shrink})`} opacity={dim}><Art name={n} x={0} y={0} h={150} ar={ar} /></g>
          </Pop>
        );
      })}
      <NPill text="أكبر سرقة معروفة" x={960} y={140} size={60} kind="gold" id="c08s13g" p={(t - T.biggest - 0.1) / 0.3} />
      <NPill text="من أي نوع" x={960} y={695} size={54} kind="white" id="c08s13k" p={(t - T.anyKind) / 0.3} />
    </g>
  );
};

// ── S14 · 516.12 · "وهالسرقة لحالها كانت حوالي ثلاث أرباع اللي سرقته كوريا الشمالية من العملات الرقمية في 2025 كلها" ──
const RC = {x: 960, y: 440, r: 290};
const arcD = (a0: number, a1: number, r = RC.r) => {
  const p = (a: number) => [RC.x + Math.sin((a * Math.PI) / 180) * r, RC.y - Math.cos((a * Math.PI) / 180) * r];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`;
};
export const S14: React.FC<{t: number}> = ({t}) => {
  const fill = (i: number) => ease.inOut(clamp01((t - T.three - i * 0.3) / 0.32));
  [0, 1, 2].forEach((i) => cueSfx('pop', `c08-q${i}`, t >= T.three + i * 0.3 && t < T.three + i * 0.3 + 0.3, 960, {at: T.three + i * 0.3, hit: 0.25, gain: 0.7}));
  const orbit = t * 40;
  return (
    <g>
      <NightSky t={t} id="c08s14sky" />
      <Glow x={RC.x} y={RC.y} r={520} color={BLUE} o={0.25} id="s14bg" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <path d={arcD(i * 90 + 3, i * 90 + 87)} fill="none" stroke={OUT} strokeWidth={66} strokeLinecap="butt" />
          <path d={arcD(i * 90 + 3, i * 90 + 87)} fill="none" stroke={i === 3 ? '#2A2550' : '#3A3560'} strokeWidth={52} strokeLinecap="butt" />
        </g>
      ))}
      {i3.map((i) => {
        const f = fill(i);
        if (f <= 0) return null;
        const a0 = i * 90 + 3, a1 = a0 + 84 * f;
        return (
          <g key={i}>
            <path d={arcD(a0, a1)} fill="none" stroke={BLUE} strokeWidth={90} opacity={0.3} style={{filter: 'blur(10px)'}} />
            <path d={arcD(a0, a1)} fill="none" stroke={BLUE} strokeWidth={52} />
            <path d={arcD(a0, a1, RC.r + 14)} fill="none" stroke="#BFE4FF" strokeWidth={8} opacity={0.8} />
          </g>
        );
      })}
      <path d={arcD(273, 357)} fill="none" stroke="#7A72B8" strokeWidth={6} strokeDasharray="16 14" opacity={0.6} />
      <Sparkle x={RC.x + Math.sin((orbit * Math.PI) / 180) * (RC.r + 50)} y={RC.y - Math.cos((orbit * Math.PI) / 180) * (RC.r + 50)} r={16} o={0.8} color="#FFFFFF" />
      <HeroObject t={t} at={T.alone - 0.1} src={EL('crypto-coin-blue')} ar={AR.coin} x={RC.x} y={RC.y} h={330} glow={CYAN} enter="pop" id="c08s14coin" />
      <NPill text="ثلاث أرباع" x={1520} y={440} size={62} kind="gold" id="c08s14q" p={(t - T.quarters) / 0.3} />
      <NPill text="اللي سرقته كوريا الشمالية" x={960} y={825} size={54} kind="white" id="c08s14k" p={(t - T.stole) / 0.3} />
      <NPill text="في 2025 كلها" x={960} y={920} size={46} kind="grey" id="c08s14y" p={(t - T.all2025) / 0.3} />
    </g>
  );
};
const i3 = [0, 1, 2];

// ── S15 · 523.08 · "وهنا ممكن تقول: خلاص، وصلنا. دولة تسرق مليار ونص في نص ساعة… وش أكبر من كده؟" ────────────────────
export const S15: React.FC<{t: number}> = ({t}) => {
  const s7 = STEP(6), sm7 = STEP(7);
  const cam = stairCam(t, [[T.s15, s7.x, 1150, 1.0, 40], [T.higher - 0.1, -40, 1110, 1.08, 290]], 0.9);
  const pulse = t >= T.stateSt ? Math.max(0, Math.sin(Math.PI * clamp01((t - T.stateSt) / 0.7))) : 0;
  const ring = clamp01((t - T.stateSt) / 0.6);
  const sumG = sm(t, T.higher, 0.6);
  return (
    <>
      <NightSky t={t} id="c08s15sky" />
      <g transform={cam}>
        <GridFloor id="c08s15f" t={t} wide />
        <Glow x={s7.x} y={s7.top - 110} r={260} color={GOLD} o={0.6 * pulse} id="s15p" />
        {ring > 0 && ring < 1 && <circle cx={s7.x} cy={s7.top - 110} r={120 + 160 * ease.out(ring)} fill="none" stroke={GOLD} strokeWidth={10} opacity={1 - ring} />}
        <Glow x={sm7.x} y={sm7.top - 90} r={300} color={GOLD} o={0.65 * sumG} id="s15s" />
        <StairGame t={t} id="stairs" {...BP} />
        <NPill text="في نص ساعة" x={s7.x} y={s7.top + 120} size={46} kind="white" id="c08s15n" p={(t - T.half3) / 0.3} />
      </g>
      <Bubble t={t} at={T.arrived - 0.1} lines={['خلاص، وصلنا؟']} x={760} y={330} tx={490} ty={540} size={62} out={T.half3 - 0.3} />
    </>
  );
};

// ── S16 · 529.47 · "بس أكبر سرقة في الفيديو كامل ما أخذت ولا دولار. ولو تحاول تحسب قيمتها… ما بتقدر" ───────────────────
const BOX = {x: 1100, y: 372};
const LCD = {x: 1100, y: 690, n: 5, cw: 62};
export const S16: React.FC<{t: number}> = ({t}) => {
  // the bill: flies up to the «؟», bounces off, falls away
  const up = ease.out(clamp01((t - T.took) / 0.38));
  const down = clamp01((t - T.took - 0.38) / 0.75);
  const bx = t < T.took + 0.38 ? lerp(560, 880, up) : lerp(880, 420, ease.out(down));
  const by = t < T.took + 0.38 ? lerp(1120, 560, up) : 560 - 160 * Math.sin(Math.PI * Math.min(1, down * 1.6)) * (1 - down) + 700 * ease.in(down);
  const spin = (t - T.took) * 520;
  const f = Math.floor(t * 30);
  const spinning = t >= T.count && t < T.shatter;
  const crack = t >= T.cant;
  const sh = clamp01((t - T.shatter) / 0.45);
  const q = popAt(t, T.shatter);
  cueSfx('swish', 'c08-bill', t >= T.took && t < T.took + 0.3, 800, {at: T.took, hit: 0.3});
  cueSfx('typing', 'c08-digits', spinning && t < T.count + 0.3, LCD.x, {at: T.count});
  return (
    <g>
      <Rays t={t} id="c08s16r" tone="violet" />
      <GridFloor id="c08s16f" t={t} />
      <Glow x={BOX.x} y={BOX.y} r={380} color={GOLD} o={0.4} id="s16box" />
      <Podium x={BOX.x} base={836} w={360} h={300} id="c08s16pod" grow={1} color="gold" />
      <MysteryBox t={t} x={BOX.x} y={BOX.y} size={290} id="c08s16mb" />
      {/* the counter on the podium: digits that never land */}
      <rect x={LCD.x - 170} y={LCD.y - 60} width={340} height={120} rx={20} fill="#0A0818" stroke={OUT} strokeWidth={8} />
      <rect x={LCD.x - 160} y={LCD.y - 52} width={320} height={22} rx={11} fill="#FFFFFF" opacity={0.06} />
      {t >= T.count && sh < 1 && Array.from({length: LCD.n}, (_, i) => {
        const x0 = LCD.x + (i - (LCD.n - 1) / 2) * LCD.cw;
        const d = Math.floor(rand(f * 7 + i * 13) * 10);
        const fly = sh > 0 ? {x: (i - 2) * 160 * ease.out(sh), y: -120 * ease.out(sh) + (i % 2 ? 60 : -40) * sh, r: (i - 2) * 50 * sh} : {x: 0, y: 0, r: 0};
        const jit = crack && sh === 0 ? (rand(f + i) - 0.5) * 12 : 0;
        return (
          <g key={i} transform={`translate(${x0 + fly.x + jit} ${LCD.y + fly.y + (spinning && !crack ? (d - 4.5) * 5 : 0)}) rotate(${fly.r})`} opacity={1 - sh}>
            {spinning && <text x={0} y={-34} fontSize={72} fontFamily={nightFont()} fontWeight={800} textAnchor="middle" dominantBaseline="central" fill="#FFFFFF" opacity={0.25}>{'؟'}</text>}
            <text x={0} y={2} fontSize={84} fontFamily={nightFont()} fontWeight={800} textAnchor="middle" dominantBaseline="central" fill={crack ? '#FF8A96' : '#FFFFFF'}>{'؟'}</text>
            {spinning && <text x={0} y={38} fontSize={72} fontFamily={nightFont()} fontWeight={800} textAnchor="middle" dominantBaseline="central" fill="#FFFFFF" opacity={0.25}>{'؟'}</text>}
          </g>
        );
      })}
      {crack && sh < 1 && <path d={`M${LCD.x - 120} ${LCD.y - 50} l60 40 l-20 30 l70 30 M${LCD.x + 60} ${LCD.y - 56} l-30 50 l50 20`} fill="none" stroke="#FFFFFF" strokeWidth={5} opacity={0.8 * (1 - sh)} />}
      {q.o > 0 && <g transform={`translate(${LCD.x} ${LCD.y}) scale(${q.s})`} opacity={q.o}><GlowText text="؟" x={0} y={0} size={170} tone="gold" id="c08s16q" /></g>}
      {/* «ما أخذت ولا دولار» — a gold bill bounces off */}
      {t >= T.took && down < 1 && (
        <g transform={`translate(${bx} ${by}) rotate(${spin})`}>
          <Bill x={0} y={0} w={190} />
        </g>
      )}
      <MarkPill t={t} at={T.noDollar} text="ولا دولار" x={1560} y={300} mark="cross" size={60} id="c08s16m" />
      {t >= T.cant && t < T.shatter + 0.3 && <Flash t={t} at={T.shatter} strength={0.3} />}
    </g>
  );
};
