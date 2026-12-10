// Custom shots for C09 «الديجافو» (builder-owned, AZTIKA · SHAPE: QUIZ). Each: export const S<n>: React.FC<{t: number}>
// returning the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins
// the host). Palette: lantern gold → blue double exposure; cyan quiz stage; red only in S17–S19.
// BUILT places: the lantern hall (S3–S5), the study + diorama (S9), THE NEW ROOM (S10, S11, S15 — the ★ layout lock),
// the night lab (S12), the mind (S13–S14), the red corridor (S17–S18), the street (S19). Plate only in S2 (new-place).
import React from 'react';
import {clamp01, ease, flyOut, lerp, phaseOf, popRef, pressIn, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, GridFloor, NPill, NightSky, RevealRing, Sparkle, WordPop, textWidth} from '../../../kit/night';
import type {PopWord} from '../../../kit/night';
import {Bubble, Flash, HeroObject, Mark, Rays} from '../../../kit/night-fx';
import {HoloRing, NightCity, StoryPerson, SunsetWorld} from '../../../kit/night-worlds';
import {Lineup, StoryCrowd} from '../../../kit/night-story';
import {Magnifier} from '../../../kit/night-sci';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {BoardStage, BrainBoard, GlitchTag, HeadPortal, MemoryReel, MindWorld, YouPerson, brainCamT, portalT, socketXY} from '../shared';
import type {BrainBoardProps} from '../shared';
import {artFile} from '../shared/util';
import boardJson from '../../../../videos/ar-weird-brain-v2/board.json';
import artJson from '../../../../public/ar-weird-brain-v2/art.json';

const BOARD = boardJson as unknown as Omit<BrainBoardProps, 't' | 'id'>;
const ART = artJson as unknown as Record<string, {ar?: number}>;

const T = {
  s1: 497.98, // «الديجافو» (title)
  title: 498.05,
  s1out: 499.05,
  s2: 499.2, // «تدخل مكان»
  first: 500.2, // «لأول مرة»
  stop: 501.74, // «وفجأة»
  s3: 502.4,
  feel: 502.46, // «يجيك الإحساس»
  w1: 504.02, // «عشت»
  w2: 504.48, // «هاللحظة»
  w3: 504.96, // «قبل»
  s4: 505.15, // «نفس الكلام…»
  replay: 505.2,
  words: 505.54, // «الكلام»
  light: 506.7, // «الإضاءة»
  sound: 507.9, // «الصوت»
  s5: 508.45, // «وتحس»
  ghost: 508.54,
  know: 509.64, // «تعرف»
  twoSec: 510.56, // «بعد ثانيتين»
  gone: 511.6, // «يختفي»
  lost: 512.6, // «مخبوص»
  s6: 513.25, // «بعض الباحثين» — QUIZ 1
  q1: 513.3, q2: 513.45, q3: 513.6, // «كم» «واحد» «جرّبه؟»
  c1: 513.5, c2: 513.62, c3: 513.74,
  flip: 513.85,
  ring: 513.8,
  ans: 515.22, // «ثلثين»
  human: 515.74, // «البشر»
  tried: 516.1, // «جربوه»
  s7: 516.6, // «والناس»
  history: 517.4, // «التاريخ»
  explained: 517.84, // «فسرته»
  s8: 518.75, // QUIZ 2
  dream: 518.86, // «حلم»
  past: 520.24, // «حياة سابقة»
  matrix: 521.48, // «خلل في المصفوفة»
  x1: 522.85, x2: 523.0, x3: 523.15, // «العلم يقول»
  other: 523.46, // «شي ثاني»
  s9: 524.0, // «الباحثة آن كليري»
  cleary: 524.68,
  unveil: 525.72, // «تفسير»
  dive9: 527.76, // «لما يكون المكان الجديد»
  s10: 528.2, // ★
  outline: 528.74, // «الجديد»
  slide: 529.3, // «يشبه في ترتيبه»
  lock: 530.4, // «مكان زرته قبل»
  blow: 531.68, // «ونسيته تماماً»
  s11: 532.6,
  warm: 532.94, // «يحس بالألفة»
  search: 534.02, // «بس ما يقدر»
  fog: 534.84, // «يحدد مصدرها»
  s12: 535.6, // «وكريس مولان»
  moulin: 535.96,
  coll: 536.6, // «وزملاؤه»
  nicer: 538.46, // «أجمل»
  scanner: 539.9, // «جهاز فحص»
  portal: 540.5,
  s13: 541.3, // «جزء من مخك»
  fire: 542.46, // «يطلق»
  says: 543.34, // «هذا مألوف»
  wrong: 544.1, // «بالغلط»
  checker: 544.52, // «وجزء ثاني»
  scan: 545.56, // «يفحص»
  no: 546.36, // «لا لا، هذا جديد»
  ok: 547.3, // «جديد»
  s14: 547.8, // «والتعارض»
  clash: 547.9,
  shiver: 549.5, // «الإحساس الغريب»
  s15: 551.0, // «يعني الديجافو»
  tag: 551.06,
  notBroken: 551.94, // «مو عطل»
  truth: 552.6, // «دليل»
  works: 554.52, // «شغال»
  s16: 555.1,
  young: 555.79, // «الشباب»
  older: 556.9, // «ويقل»
  a1: 557.0, a2: 557.5, a3: 558.0,
  grow: 557.7, // «كل ما كبرت»
  s17: 558.3, // «بس الجزء المرعب»
  scary: 558.73,
  moulin2: 559.58, // «مولان درس»
  patient: 560.58, // «مرضى»
  lobe: 561.78, // «الفص الصدغي»
  s18: 563.2,
  chronic: 563.92, // «ديجافو مزمن»
  faster: 564.84, // «ما يوقف»
  s19: 565.4,
  hello: 565.5, // «يسلّمون»
  strangers: 566.68, // «غريبين»
  friends: 567.66, // «أصحابهم من سنين»
  years: 568.42, // «سنين»
  s20: 568.75, // «تخيل تعيش كل يوم»
  hg: 568.84,
  f1: 569.15, f2: 569.94,
  snap: 570.5, // «متأكد» (board.json items[7].at)
  tag8: 571.35, // «عشته» (board.json items[7].tagAt)
};

const GOLD = '#FCC018';
const BLUE = '#5AA8FF';
const ICE = '#9FD4FF';
const CYAN = '#57D9FA';
const CYANRIM = '#7FD8FF';
const RED = '#FF4A5E';
const GREY = '#4A4F66';
const GREYRIM = '#8A90A8';
const OUT = '#14101C';
const PLATE = 'ar-weird-brain-v2/bg/new-place.jpg';

// ─────────────────────────────── local helpers (C02 / C03 / C06 / C07 / v1 C09)
const pop = (t: number, at: number) => (t < at ? {s: 0, o: 0} : popRef(clamp01((t - at) / 0.3)));
type Sfx = Parameters<typeof cueSfx>[0];
const sfx = (kind: string, key: string, t: number, at: number, x = 960, hit = 0.1) =>
  cueSfx(kind as Sfx, key, t >= at && t < at + 0.3, x, {at, hit});
const youBob = (t: number, id: string) => Math.sin(t * 2 + ((id.length * 1.7) % 6.28)) * 3;
const camT = (cx: number, cy: number, z: number) => `translate(960 540) scale(${z}) translate(${-cx} ${-cy})`;
type Cam = [number, number, number];
const camKeys = (t: number, K: [number, number, number, number][]): Cam => {
  if (t <= K[0][0]) return [K[0][1], K[0][2], K[0][3]];
  for (let i = 0; i < K.length - 1; i++) {
    const a = K[i], b = K[i + 1];
    if (t < b[0]) {
      const k = ease.inOut(clamp01((t - a[0]) / (b[0] - a[0])));
      return [lerp(a[1], b[1], k), lerp(a[2], b[2], k), lerp(a[3], b[3], k)];
    }
  }
  const l = K[K.length - 1];
  return [l[1], l[2], l[3]];
};
const toScr = (c: Cam, x: number, y: number): [number, number] => [960 + (x - c[0]) * c[2], 540 + (y - c[1]) * c[2]];

/** WordPop centred on cx (Arabic: right edge from the real word widths + WordPop's gaps) */
const Centered: React.FC<{t: number; id: string; words: PopWord[]; y: number; size: number; cx?: number; out?: number}> = ({t, id, words, y, size, cx = 960, out}) => {
  const ws = words.map((w) => textWidth(w.w, size));
  let total = 0;
  ws.forEach((w, i) => { total += w + (i < ws.length - 1 ? Math.max(size * 0.2, 0.085 * (w + ws[i + 1])) : 0); });
  return <WordPop t={t} id={id} words={words} y={y} size={size} right={cx + total / 2} out={out} />;
};

/** an element that pops in at `at` (reference pop, with its sound) around (x, y); `out` shrinks it back */
const Pop: React.FC<{t: number; at: number; x: number; y: number; k?: string; snd?: string | null; out?: number; children: React.ReactNode}> = ({t, at, x, y, k, snd = 'pop', out, children}) => {
  if (t < at) return null;
  if (snd && k) sfx(snd, `c09-${k}`, t, at, x, 0.125);
  const q = popRef(clamp01((t - at) / 0.3));
  const o = out !== undefined ? 1 - clamp01((t - out) / 0.2) : 1;
  if (o <= 0) return null;
  const s = q.s * (out !== undefined ? lerp(1, 0.4, ease.in(clamp01((t - out) / 0.2))) : 1);
  return <g transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`} opacity={q.o * o}>{children}</g>;
};

/** Flow art by name, bottom-centred at (x, y) with height h — or the code fallback while the file is not there yet */
const ArtOr: React.FC<{name: string; x: number; y: number; h: number; ar?: number; children: React.ReactNode}> = ({name, x, y, h, ar, children}) => {
  const f = artFile(name);
  if (!f) return <>{children}</>;
  const a = ART[name]?.ar ?? ar ?? 1;
  return <image href={f} x={x - (h * a) / 2} y={y - h} width={h * a} height={h} preserveAspectRatio="xMidYMid meet" />;
};

/** the ⟳ loop icon (two arcs + arrowheads), centre x,y, radius r, rotation rot (deg) */
const Loop: React.FC<{x: number; y: number; r: number; rot: number; o?: number; c?: string; glow?: string}> = ({x, y, r, rot, o = 1, c = '#FFFFFF', glow = BLUE}) => {
  if (o <= 0.01 || r <= 1) return null;
  const w = Math.max(6, r * 0.16);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}>
      <circle r={r + w * 2} fill={glow} opacity={0.3} filter="blur(14px)" />
      {[0, 180].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d={`M${r} 0 A${r} ${r} 0 0 1 ${-r * 0.7} ${r * 0.7}`} fill="none" stroke={OUT} strokeWidth={w * 2} strokeLinecap="round" />
          <path d={`M${r} 0 A${r} ${r} 0 0 1 ${-r * 0.7} ${r * 0.7}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" />
          <path d={`M${-r * 0.7 - w * 2} ${r * 0.7 - w * 0.4} L${-r * 0.7 + w * 0.6} ${r * 0.7 + w * 2} L${-r * 0.7 + w} ${r * 0.7 - w * 1.4} Z`} fill={c} stroke={OUT} strokeWidth={w * 0.45} strokeLinejoin="round" />
        </g>
      ))}
    </g>
  );
};

/** a small gold clock ring (the "two seconds" timer) — hand jumps on `ticks` */
const ClockRing: React.FC<{t: number; at: number; x: number; y: number; r: number; ticks: number[]}> = ({t, at, x, y, r, ticks}) => {
  const q = pop(t, at);
  if (q.o <= 0) return null;
  const used = ticks.reduce((a, k) => a + ease.out(clamp01((t - k) / 0.2)), 0) / ticks.length;
  const C2 = 2 * Math.PI * r;
  return (
    <g transform={`translate(${x} ${y}) scale(${q.s})`} opacity={q.o}>
      <circle r={r * 1.5} fill={GOLD} opacity={0.22} filter="blur(16px)" />
      <circle r={r} fill="#1A0E3A" stroke={OUT} strokeWidth={9} />
      <circle r={r} fill="none" stroke="#4A3A12" strokeWidth={r * 0.22} />
      <circle r={r} fill="none" stroke={GOLD} strokeWidth={r * 0.22} strokeDasharray={`${C2 * used} ${C2}`} transform="rotate(-90)" strokeLinecap="round" />
      <path d={`M0 0 L0 ${-r * 0.62}`} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" transform={`rotate(${used * 360})`} />
      <circle r={8} fill="#FFFFFF" />
    </g>
  );
};

// ─────────────────────────────── chairs / tables / lamps (C03 + C06 copies)
const Chair: React.FC<{c?: string}> = ({c = '#8A5E44'}) => (
  <g>
    <rect x={-96} y={-300} width={26} height={300} rx={10} fill="#6A4A3A" stroke={OUT} strokeWidth={7} />
    <rect x={-100} y={-104} width={220} height={26} rx={10} fill={c} stroke={OUT} strokeWidth={7} />
    <rect x={92} y={-84} width={22} height={84} rx={8} fill="#6A4A3A" stroke={OUT} strokeWidth={6} />
  </g>
);
const RoundTable: React.FC<{x: number; y: number; fy: number; rx: number}> = ({x, y, fy, rx}) => (
  <g>
    <ellipse cx={x} cy={fy} rx={rx * 0.55} ry={12} fill="#000" opacity={0.3} />
    <rect x={x - 14} y={y} width={28} height={fy - y - 10} fill="#3A2418" stroke={OUT} strokeWidth={6} />
    <ellipse cx={x} cy={fy - 8} rx={rx * 0.42} ry={12} fill="#4A2E1E" stroke={OUT} strokeWidth={6} />
    <rect x={x - rx} y={y - 8} width={rx * 2} height={26} rx={12} fill="#7A4A2A" stroke={OUT} strokeWidth={7} />
    <ellipse cx={x} cy={y - 8} rx={rx} ry={rx * 0.16} fill="#A8693C" stroke={OUT} strokeWidth={7} />
    <path d={`M${x - rx * 0.7} ${y - 12} Q${x} ${y - 22} ${x + rx * 0.5} ${y - 14}`} fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.3} />
  </g>
);
/** the café table set (cafe-table-set art when it lands, else drawn): table + 2 chairs + a cup */
const TableSet: React.FC<{x: number; fy: number; s: number}> = ({x, fy, s}) => (
  <ArtOr name="cafe-table-set" x={x} y={fy} h={300 * s} ar={1.6}>
    <g transform={`translate(${x} ${fy}) scale(${s}) translate(${-x} ${-fy})`}>
      <g transform={`translate(${x - 190} ${fy})`}><Chair /></g>
      <g transform={`translate(${x + 190} ${fy}) scale(-1 1)`}><Chair /></g>
      <RoundTable x={x} y={fy - 190} fy={fy} rx={130} />
      <path d={`M${x - 64} ${fy - 236} H${x - 24} L${x - 30} ${fy - 200} H${x - 58} Z`} fill="#F4E8D0" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    </g>
  </ArtOr>
);
/** a warm floor lamp + its light pool (top of the shade at floor − 520) */
const FloorLamp: React.FC<{t: number; x: number; floor: number; on?: number}> = ({t, x, floor, on = 1}) => {
  const fl = 0.92 + 0.08 * Math.sin(t * 7.3) * Math.sin(t * 3.1);
  return (
    <g>
      <ellipse cx={x} cy={floor - 300} rx={260} ry={320} fill="#FFB060" opacity={0.17 * fl * on} filter="blur(30px)" />
      <ellipse cx={x} cy={floor + 20} rx={260} ry={40} fill="#FFC070" opacity={0.18 * fl * on} />
      <line x1={x} y1={floor - 420} x2={x} y2={floor} stroke={OUT} strokeWidth={12} />
      <line x1={x} y1={floor - 420} x2={x} y2={floor} stroke="#C89A4A" strokeWidth={5} />
      <ellipse cx={x} cy={floor + 2} rx={50} ry={11} fill="#C89A4A" stroke={OUT} strokeWidth={6} />
      <path d={`M${x - 70} ${floor - 410} L${x - 46} ${floor - 520} H${x + 46} L${x + 70} ${floor - 410} Z`} fill="#FFE2A0" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    </g>
  );
};
/** a hanging lantern (body centre x, y), warm glow, gentle sway; `flare` 0..1 */
const Lantern: React.FC<{t: number; x: number; y: number; s?: number; flare?: number}> = ({t, x, y, s = 1, flare = 0}) => {
  const sw = Math.sin(t * 1.3 + phaseOf(`lan${x}`)) * 2.5;
  const fl = 0.9 + 0.1 * Math.sin(t * 6.1 + phaseOf(`lf${x}`)) * Math.sin(t * 2.3);
  return (
    <g transform={`rotate(${sw} ${x} -40)`}>
      <circle cx={x} cy={y} r={(170 + 90 * flare) * s} fill="#FFC870" opacity={(0.28 * fl + 0.4 * flare)} filter="blur(34px)" />
      <line x1={x} y1={-40} x2={x} y2={y - 70 * s} stroke={OUT} strokeWidth={8} />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M-34 -70 H34 L46 -52 H-46 Z" fill="#7A4A22" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
        <path d="M-40 -52 H40 L48 40 H-48 Z" fill={flare > 0.3 ? '#FFF0B0' : '#FFD37A'} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
        <path d="M-14 -52 L-16 40 M14 -52 L16 40" stroke="#7A4A22" strokeWidth={6} />
        <ellipse cx={0} cy={-4} rx={12} ry={18} fill="#FFFFFF" opacity={0.85} />
        <path d="M-50 40 H50 L36 60 H-36 Z" fill="#7A4A22" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
        <circle cx={0} cy={72} r={9} fill="#7A4A22" stroke={OUT} strokeWidth={5} />
      </g>
      {flare > 0 && <Sparkle x={x + 50 * s} y={y - 50 * s} r={34 * flare} o={flare} color="#FFF4C8" />}
    </g>
  );
};

// ─────────────────────────────── THE LANTERN HALL (built from the plate's colours) — S3, S4 (episodes), S5
const HFL = 880;
const ARCH = {x: 960, w: 280, top: 430};
const LANTERNS: [number, number][] = [[620, 230], [1300, 230]];
const HallSet: React.FC<{t: number; id: string; flare?: number}> = ({t, id, flare = 0}) => {
  const g = uid('c09hall', id);
  const ax0 = ARCH.x - ARCH.w / 2, ax1 = ARCH.x + ARCH.w / 2;
  return (
    <g>
      <defs>
        <linearGradient id={`${g}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2E2468" /><stop offset="1" stopColor="#3A2A6A" /></linearGradient>
        <linearGradient id={`${g}f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A3424" /><stop offset="1" stopColor="#2A1A22" /></linearGradient>
        <linearGradient id={`${g}d`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A1446" /><stop offset="1" stopColor="#2C2468" /></linearGradient>
      </defs>
      <rect x={-300} y={-300} width={2520} height={HFL + 300} fill={`url(#${g}w)`} />
      {/* vault ribs */}
      {[-1, 1].map((sd) => <path key={sd} d={`M${960 + sd * 900} ${HFL - 260} Q${960 + sd * 760} 40 960 -10`} fill="none" stroke="#4A3A8A" strokeWidth={16} opacity={0.6} />)}
      {/* damask dots on the wall */}
      {Array.from({length: 60}, (_, i) => <circle key={i} cx={-100 + (i % 12) * 190 + ((Math.floor(i / 12) % 2) * 95)} cy={60 + Math.floor(i / 12) * 110} r={9} fill="#4A3A8A" opacity={0.5} />)}
      {/* wainscot */}
      <rect x={-300} y={HFL - 260} width={2520} height={260} fill="#3A2448" />
      {Array.from({length: 11}, (_, i) => <rect key={i} x={-120 + i * 220} y={HFL - 230} width={170} height={190} rx={8} fill="none" stroke="#24142E" strokeWidth={6} />)}
      <rect x={-300} y={HFL - 272} width={2520} height={16} fill="#6A3E2A" stroke={OUT} strokeWidth={5} />
      {/* the arched doorway at the back */}
      <path d={`M${ax0 - 26} ${HFL} V${ARCH.top} A${ARCH.w / 2 + 26} ${ARCH.w / 2 + 26} 0 0 1 ${ax1 + 26} ${ARCH.top} V${HFL} Z`} fill="#6A3E2A" stroke={OUT} strokeWidth={8} />
      <path d={`M${ax0} ${HFL} V${ARCH.top} A${ARCH.w / 2} ${ARCH.w / 2} 0 0 1 ${ax1} ${ARCH.top} V${HFL} Z`} fill={`url(#${g}d)`} stroke={OUT} strokeWidth={6} />
      <rect x={ARCH.x - 70} y={ARCH.top + 10} width={140} height={HFL - ARCH.top - 10} rx={6} fill="#2A2058" stroke={OUT} strokeWidth={6} />
      <circle cx={ARCH.x + 46} cy={HFL - 190} r={8} fill={GOLD} />
      {/* a night window at the left */}
      <rect x={80} y={170} width={300} height={430} rx={16} fill="#2C2672" stroke={OUT} strokeWidth={14} />
      {Array.from({length: 6}, (_, i) => <circle key={i} cx={110 + ((i * 71) % 250)} cy={200 + ((i * 59) % 200)} r={3.5} fill="#FFFFFF" opacity={0.5 + 0.4 * Math.sin(t * 2 + i)} />)}
      <path d="M230 170 V600 M80 385 H380" stroke={OUT} strokeWidth={10} />
      {/* a console table + vase at the right */}
      <rect x={1520} y={HFL - 200} width={300} height={24} rx={8} fill="#7A4A2A" stroke={OUT} strokeWidth={6} />
      {[1540, 1790].map((x) => <rect key={x} x={x} y={HFL - 178} width={14} height={178} fill="#5A341E" stroke={OUT} strokeWidth={4} />)}
      <path d="M1650 680 Q1620 640 1640 600 H1690 Q1710 640 1680 680 Z" fill="#C88A5A" stroke={OUT} strokeWidth={6} />
      {/* a shelf with books */}
      <rect x={1380} y={430} width={300} height={18} rx={6} fill="#7A4A2A" stroke={OUT} strokeWidth={5} />
      {['#8A2E4A', '#2E5A8A', '#C8962E', '#2F7A5A', '#6A4AB0'].map((c, i) => <rect key={i} x={1400 + i * 34} y={350 + (i % 2) * 10} width={28} height={80 - (i % 2) * 10} rx={4} fill={c} stroke={OUT} strokeWidth={4} />)}
      {/* floor + patterned rug */}
      <rect x={-300} y={HFL} width={2520} height={700} fill={`url(#${g}f)`} />
      {Array.from({length: 16}, (_, i) => <line key={i} x1={-300 + i * 170} y1={HFL} x2={-560 + i * 200} y2={1500} stroke="#24141A" strokeWidth={4} opacity={0.7} />)}
      <line x1={-300} y1={HFL} x2={2220} y2={HFL} stroke={OUT} strokeWidth={8} />
      <path d={`M560 ${HFL + 40} H1360 L1500 ${HFL + 200} H420 Z`} fill="#8A4A5A" stroke={OUT} strokeWidth={6} />
      <path d={`M600 ${HFL + 58} H1320 L1440 ${HFL + 182} H480 Z`} fill="none" stroke="#E8B07A" strokeWidth={5} strokeDasharray="18 10" />
      {[0, 1, 2].map((i) => <ellipse key={i} cx={760 + i * 200} cy={HFL + 120} rx={44} ry={18} fill="none" stroke="#E8B07A" strokeWidth={5} />)}
      {/* warm light pools under the lanterns */}
      {LANTERNS.map(([x], i) => <ellipse key={i} cx={x} cy={HFL + 70} rx={320} ry={60} fill="#FFC070" opacity={0.16} />)}
      {LANTERNS.map(([x, y], i) => <Lantern key={i} t={t} x={x} y={y} flare={i === 1 ? flare : flare * 0.6} />)}
      {Array.from({length: 12}, (_, i) => (
        <circle key={i} cx={(rand(i * 4 + 1) * 1920 + t * 6) % 1920} cy={(rand(i * 6 + 2) * 760 + Math.sin(t * 0.6 + i) * 18) % 820} r={2 + rand(i) * 3} fill="#FFE2B0" opacity={0.25} />
      ))}
    </g>
  );
};

// ─────────────────────────────── THE NEW ROOM (S10 ★ / S11 / S15 / the card picture) — deep indigo walls, warm pools
const NFL = 840;
type Box = [number, number, number, number];
// the shared layout: door (left) · table (left-centre) · lamp (centre) · window (right)
const BOXES: Box[] = [[180, 300, 440, 850], [460, 560, 960, 850], [990, 300, 1130, 850], [1400, 150, 1800, 590]];
const YOU10 = {x: 1270, y: 900, s: 1.05};
const NewRoom: React.FC<{t: number; id: string; lamp?: number}> = ({t, id, lamp = 1}) => {
  const g = uid('c09new', id);
  const [w0, w1] = [BOXES[3][0] + 10, BOXES[3][1] + 10];
  const ww = 380, wh = 420;
  return (
    <g>
      <defs>
        <linearGradient id={`${g}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2E2468" /><stop offset="1" stopColor="#1B1446" /></linearGradient>
        <linearGradient id={`${g}n`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0C0A34" /><stop offset="1" stopColor="#3A2C82" /></linearGradient>
        <clipPath id={`${g}c`}><rect x={w0} y={w1} width={ww} height={wh} rx={18} /></clipPath>
      </defs>
      <rect x={-300} y={-300} width={2520} height={NFL + 300} fill={`url(#${g}w)`} />
      {Array.from({length: 22}, (_, i) => <line key={i} x1={-200 + i * 110} y1={-300} x2={-200 + i * 110} y2={NFL - 220} stroke="#3A2F80" strokeWidth={6} opacity={0.35} />)}
      <rect x={-300} y={NFL - 220} width={2520} height={220} fill="#211954" />
      <line x1={-300} y1={NFL - 220} x2={2220} y2={NFL - 220} stroke="#3E3290" strokeWidth={10} />
      {/* the window (right) */}
      <g clipPath={`url(#${g}c)`}>
        <rect x={w0} y={w1} width={ww} height={wh} fill={`url(#${g}n)`} />
        {Array.from({length: 7}, (_, i) => <circle key={i} cx={w0 + 40 + ((i * 67) % (ww - 60))} cy={w1 + 40 + ((i * 53) % (wh * 0.5))} r={3.5} fill="#FFFFFF" opacity={0.5 + 0.4 * Math.sin(t * 2 + i)} />)}
        <circle cx={w0 + ww * 0.7} cy={w1 + wh * 0.24} r={38} fill="#F4F0FF" opacity={0.9} />
        <path d={`M${w0} ${w1 + wh} V${w1 + wh * 0.78} h70 v-40 h60 v50 h50 v-140 l22 -36 l22 36 v130 h60 v-60 h60 v70 h${ww} V${w1 + wh} Z`} fill="#1A1650" />
      </g>
      <rect x={w0} y={w1} width={ww} height={wh} rx={18} fill="none" stroke="#0E0A22" strokeWidth={18} />
      <line x1={w0 + ww / 2} y1={w1} x2={w0 + ww / 2} y2={w1 + wh} stroke="#0E0A22" strokeWidth={12} />
      <rect x={w0 - 22} y={w1 + wh} width={ww + 44} height={22} rx={8} fill="#3A2E78" stroke={OUT} strokeWidth={6} />
      <path d={`M${w0} ${w1 + 20} L${w0 + ww} ${w1 + wh} L${w0 + 40} ${NFL + 30} L${w0 - 560} ${NFL + 30} Z`} fill="#9FB0FF" opacity={0.06} />
      {/* the arched door (left) */}
      <path d="M190 850 V420 A120 120 0 0 1 430 420 V850 Z" fill="#6A3E2A" stroke={OUT} strokeWidth={8} />
      <path d="M210 850 V424 A100 100 0 0 1 410 424 V850 Z" fill="#3A2C78" stroke={OUT} strokeWidth={6} />
      <path d="M240 600 V440 A70 70 0 0 1 380 440 V600 Z" fill="#FFE6A8" opacity={0.28} />
      <rect x={240} y={640} width={140} height={170} rx={8} fill="none" stroke="#24185A" strokeWidth={6} />
      <circle cx={392} cy={660} r={10} fill={GOLD} stroke={OUT} strokeWidth={3} />
      {/* a frame on the wall */}
      <rect x={640} y={250} width={180} height={130} rx={8} fill="#2C3A7A" stroke="#C89A4A" strokeWidth={10} />
      <path d="M650 370 L710 300 L750 340 L790 290 L810 370 Z" fill="#4A5AA8" />
      {/* floor + rug */}
      <rect x={-300} y={NFL} width={2520} height={600} fill="#2A1E48" />
      {Array.from({length: 14}, (_, i) => <line key={i} x1={-200 + i * 200} y1={NFL} x2={-320 + i * 200} y2={1480} stroke="#1A1232" strokeWidth={4} opacity={0.7} />)}
      <line x1={-300} y1={NFL} x2={2220} y2={NFL} stroke="#140E2A" strokeWidth={8} />
      <ellipse cx={960} cy={NFL + 90} rx={620} ry={70} fill="#4A2A5A" stroke={OUT} strokeWidth={6} />
      <ellipse cx={960} cy={NFL + 90} rx={560} ry={52} fill="none" stroke="#C89A6A" strokeWidth={5} strokeDasharray="16 10" />
      <FloorLamp t={t} x={1060} floor={NFL} on={lamp} />
      <TableSet x={710} fy={NFL + 10} s={0.8} />
      {Array.from({length: 12}, (_, i) => (
        <circle key={i} cx={(rand(i * 4 + 1) * 1920 + t * 5) % 1920} cy={(rand(i * 6 + 2) * 760 + Math.sin(t * 0.6 + i) * 18) % 820} r={2 + rand(i) * 3} fill="#FFE2B0" opacity={0.22} />
      ))}
    </g>
  );
};
/** the old (forgotten) living room — DIFFERENT furniture in the SAME places (sepia-grey, translucent) */
const SEP = {fill: '#9A8A78', dark: '#5A4E44', lite: '#C8B8A0'};
const MemoryFurniture: React.FC = () => (
  <g>
    {/* plain panelled door */}
    <rect x={200} y={330} width={230} height={510} rx={6} fill={SEP.fill} stroke={SEP.dark} strokeWidth={8} />
    <rect x={225} y={360} width={180} height={190} rx={6} fill="none" stroke={SEP.dark} strokeWidth={6} />
    <rect x={225} y={580} width={180} height={230} rx={6} fill="none" stroke={SEP.dark} strokeWidth={6} />
    <circle cx={405} cy={600} r={10} fill={SEP.lite} />
    {/* sofa */}
    <rect x={470} y={600} width={480} height={150} rx={30} fill={SEP.fill} stroke={SEP.dark} strokeWidth={8} />
    <rect x={470} y={700} width={480} height={110} rx={24} fill={SEP.lite} stroke={SEP.dark} strokeWidth={8} />
    <rect x={455} y={660} width={60} height={160} rx={24} fill={SEP.fill} stroke={SEP.dark} strokeWidth={8} />
    <rect x={905} y={660} width={60} height={160} rx={24} fill={SEP.fill} stroke={SEP.dark} strokeWidth={8} />
    {[520, 900].map((x) => <rect key={x} x={x - 8} y={815} width={16} height={30} fill={SEP.dark} />)}
    {/* a tall drum lamp */}
    <line x1={1060} y1={400} x2={1060} y2={845} stroke={SEP.dark} strokeWidth={10} />
    <ellipse cx={1060} cy={845} rx={60} ry={10} fill={SEP.fill} stroke={SEP.dark} strokeWidth={6} />
    <rect x={1000} y={310} width={120} height={100} rx={10} fill={SEP.lite} stroke={SEP.dark} strokeWidth={8} />
    {/* a curtained window */}
    <rect x={1430} y={180} width={340} height={380} rx={8} fill="#7A8A9A" stroke={SEP.dark} strokeWidth={10} />
    <path d="M1600 180 V560 M1430 370 H1770" stroke={SEP.dark} strokeWidth={8} />
    <path d="M1410 160 Q1450 360 1420 590 H1500 Q1480 360 1500 160 Z" fill={SEP.fill} stroke={SEP.dark} strokeWidth={6} />
    <path d="M1790 160 Q1750 360 1780 590 H1700 Q1720 360 1700 160 Z" fill={SEP.fill} stroke={SEP.dark} strokeWidth={6} />
  </g>
);
/** a layout box: dashed (draw 0..1 = pop in) → solid glowing gold (lock 0..1) */
const LayoutBox: React.FC<{b: Box; draw: number; lock?: number; color?: string; dx?: number; dy?: number; o?: number}> = ({b, draw, lock = 0, color = GOLD, dx = 0, dy = 0, o = 1}) => {
  if (draw <= 0 || o <= 0) return null;
  const [x0, y0, x1, y1] = b;
  const cx = (x0 + x1) / 2 + dx, cy = (y0 + y1) / 2 + dy, w = x1 - x0, h = y1 - y0;
  const q = popRef(clamp01(draw));
  const c = lock > 0.5 ? GOLD : color;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${q.s})`} opacity={q.o * o}>
      {lock > 0 && <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill="none" stroke={GOLD} strokeWidth={22 + 10 * (1 - lock)} opacity={0.45 * lock} filter="blur(9px)" />}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill="none" stroke={OUT} strokeWidth={13} opacity={0.6} strokeDasharray={lock >= 1 ? undefined : '30 18'} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill="none" stroke={c} strokeWidth={8} strokeDasharray={lock >= 1 ? undefined : '30 18'} />
      {lock > 0 && [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy], i) => <circle key={i} cx={(sx * w) / 2} cy={(sy * h) / 2} r={11} fill={GOLD} stroke={OUT} strokeWidth={4} />)}
    </g>
  );
};
/** the new room with the gold layout lines glowing softly (S11 / S15 background) */
const RoomWithLayout: React.FC<{t: number; id: string; glow?: number}> = ({t, id, glow = 0.55}) => (
  <g>
    <NewRoom t={t} id={id} />
    <g opacity={glow}>{BOXES.map((b, i) => <LayoutBox key={i} b={b} draw={1} lock={1} />)}</g>
  </g>
);

// ─────────────────────────────── S1 · 497.98 · «الديجافو» — the board, socket 8 lights
export const S1: React.FC<{t: number}> = ({t}) => {
  const fo = flyOut(t, T.s1out, 0, 1);
  return (
    <BoardStage t={t} id="c09b1" board={BOARD}>
      <g transform={`translate(${fo.dx} ${fo.dy})`} opacity={fo.o}>
        <Centered t={t} id="c09t1" y={935} size={130} words={[{w: 'الديجافو', at: T.title, tone: 'gold'}]} />
      </g>
    </BoardStage>
  );
};

// ─────────────────────────────── S2 · 499.20 · «تدخل مكان لأول مرة في حياتك… وفجأة» — the plate opener
type PV = {x: number; y: number; s: number};
const plateXf = (v: PV) => {
  const w = 1920 * v.s, h = 1080 * v.s;
  const left = Math.min(0, Math.max(1920 - w, 960 - v.x * w)), top = Math.min(0, Math.max(1080 - h, 540 - v.y * h));
  return {tf: `translate(${left.toFixed(1)} ${top.toFixed(1)}) scale(${v.s.toFixed(4)})`, pt: (x: number, y: number): [number, number] => [left + x * v.s, top + y * v.s]};
};
const YOU_S2 = 1.12;
export const S2: React.FC<{t: number}> = ({t}) => {
  const k = ease.inOut(clamp01((t - T.s2) / 3.4));
  const v: PV = {x: lerp(0.58, 0.52, k), y: lerp(0.55, 0.52, k), s: lerp(1.0, 1.08, k)};
  const X = plateXf(v);
  const id = 'c09you2';
  const yx = moveTo(t, T.s2, 1560, 1150, T.stop - T.s2);
  const walking = t < T.stop;
  const glance = ease.inOut(clamp01((t - T.stop) / 0.45));
  const pulse = t >= T.stop ? Math.sin(Math.PI * clamp01((t - T.stop) / 0.6)) : 0;
  const [hx, hy] = X.pt(yx, 1000 + (-330 + youBob(t, id)) * YOU_S2);
  sfx('swish', 'c09-blue2', t, T.stop, hx);
  return (
    <g>
      <PlateWorld t={t} src={PLATE} id="c09plate2" at={0} dur={1} from={v} to={v} look="natural" />
      <PlateFx t={t} kind="dust" density={0.5} seed={9} color="#FFE2A8" />
      <g transform={X.tf}>
        <circle cx={976} cy={205} r={150} fill="#FFC870" opacity={0.22 + 0.06 * Math.sin(t * 5.3)} filter="blur(34px)" />
        <ellipse cx={yx} cy={1004} rx={120} ry={20} fill="#000000" opacity={0.3} />
        <YouPerson t={t} id={id} x={yx} y={1000} s={YOU_S2} flip pose={walking ? 'walk' : 'idle'} walk={walking} glance={walking ? 0 : glance}
          rim={pulse > 0.3 ? BLUE : '#FFC928'} />
      </g>
      {pulse > 0 && (
        <g>
          <rect x={-20} y={-20} width={1960} height={1120} fill="#3D7BFF" opacity={0.22 * pulse} />
          <circle cx={hx} cy={hy} r={80 + 900 * ease.out(clamp01((t - T.stop) / 0.6))} fill="none" stroke={ICE} strokeWidth={16} opacity={0.6 * pulse} />
        </g>
      )}
      <NPill text="لأول مرة" x={1500} y={170} size={48} kind="gold" id="c09first" p={(t - T.first) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── S3 · 502.40 · «يجيك الإحساس. انت عشت هاللحظة قبل» — the hall, the blue double
const YOU3 = {x: 820, y: 1000, s: 1.4};
export const S3: React.FC<{t: number}> = ({t}) => {
  const cam: Cam = [1000, 610, 1.45 * (1 + 0.012 * Math.max(0, t - T.s3))];
  const id = 'c09you3';
  const sh = t - T.feel;
  const sep = sh < 0 ? 0 : ease.out(clamp01(sh / 0.5));
  const gdx = -36 * sep + (sh > 0 ? 8 * Math.sin(sh * 2.4) : 0);
  const rip = clamp01(sh / 1.0);
  const [hx, hy] = toScr(cam, YOU3.x, YOU3.y + (-330 + youBob(t, id)) * YOU3.s);
  const loopO = clamp01((t - T.w3) / 0.3);
  sfx('swish', 'c09-loop3', t, T.w3, hx);
  return (
    <g>
      <g transform={camT(...cam)}>
        <HallSet t={t} id="c09hall3" />
        {sep > 0 && (
          <g opacity={0.5 * sep} transform={`translate(${gdx} ${-4 * sep})`}>
            <ellipse cx={YOU3.x} cy={YOU3.y - 250} rx={160} ry={280} fill={BLUE} opacity={0.4} filter="blur(26px)" />
            <YouPerson t={t + 0.35} id="c09ghost3" x={YOU3.x} y={YOU3.y} s={YOU3.s} body="#3D7BFF" rim={ICE} glance={0.3} />
          </g>
        )}
        <YouPerson t={t} id={id} x={YOU3.x} y={YOU3.y} s={YOU3.s} glance={0.25} rim={sep > 0 && Math.floor(t * 8) % 3 === 0 ? BLUE : '#FFC928'} />
      </g>
      {sh >= 0 && rip < 1 && (
        <g>
          <rect x={-20} y={-20} width={1960} height={1120} fill="#3D7BFF" opacity={0.18 * (1 - rip)} />
          <circle cx={hx} cy={hy} r={60 + 1400 * ease.out(rip)} fill="none" stroke={ICE} strokeWidth={34} opacity={0.35 * (1 - rip)} filter="blur(10px)" />
          <circle cx={hx} cy={hy} r={60 + 1400 * ease.out(rip)} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.7 * (1 - rip)} />
        </g>
      )}
      <Loop x={hx} y={hy} r={190 * popRef(loopO).s} rot={(t - T.w3) * 150} o={loopO * 0.9} c={ICE} />
      <WordPop t={t} id="c09w3" y={170} size={120} right={1780}
        words={[{w: 'عشت', at: T.w1}, {w: 'هاللحظة', at: T.w2}, {w: 'قبل', at: T.w3, tone: 'gold'}]} />
    </g>
  );
};

// ─────────────────────────────── S4 · 505.15 · «نفس الكلام، نفس الإضاءة، نفس الصوت» — the same episode, twice
const EpHall: React.FC<{t: number; blue?: boolean}> = ({t, blue}) => {
  const flare = t >= T.light ? Math.sin(Math.PI * clamp01((t - T.light) / 0.9)) : 0;
  return (
    <g>
      <g transform="translate(960 560) scale(1.25) translate(-960 -560)">
        <HallSet t={t} id={blue ? 'c09ep4b' : 'c09ep4a'} flare={flare} />
        <ellipse cx={1180} cy={1004} rx={130} ry={22} fill="#000000" opacity={0.3} />
        <YouPerson t={t} id={blue ? 'c09ep4yb' : 'c09ep4ya'} x={1180} y={1000} s={1.2} flip pose={t >= T.words && t < T.light ? 'talk' : 'idle'} glance={0.4} rim={blue ? BLUE : '#FFC928'} />
      </g>
      <Bubble t={t} at={T.words} lines={['…']} x={1560} y={300} tx={1260} ty={430} size={120} />
      {t >= T.sound && [0, 0.3].map((d) => {
        const u = clamp01((t - T.sound - d) / 0.8);
        return u > 0 && u < 1 ? <circle key={d} cx={960} cy={560} r={100 + 640 * ease.out(u)} fill="none" stroke="#FFFFFF" strokeWidth={22} opacity={0.75 * (1 - u)} /> : null;
      })}
      {blue && <rect x={0} y={0} width={1920} height={1080} fill="#3D7BFF" opacity={0.32} />}
    </g>
  );
};
export const S4: React.FC<{t: number}> = ({t}) => {
  const bq = pop(t, T.replay);
  const loopO = clamp01((t - T.replay - 0.1) / 0.3);
  sfx('sparkle', 'c09-light4', t, T.light, 960);
  sfx('ding', 'c09-sound4', t, T.sound, 960);
  return (
    <g>
      <NightSky t={t} id="c09sky4" />
      <circle cx={960} cy={500} r={640} fill={BLUE} opacity={0.14} filter="blur(70px)" />
      <g transform="translate(1420 760) scale(0.8) translate(-960 -500)">
        <MemoryReel t={t} id="c09reelA" x={960} y={500} w={1100} episodes={[{title: 'الحين', at: T.s4 - 1, children: <EpHall t={t} />}]} />
      </g>
      {bq.o > 0 && (
        <g transform={`translate(500 760) scale(${0.8 * bq.s}) translate(-960 -500)`} opacity={bq.o}>
          <MemoryReel t={t} id="c09reelB" x={960} y={500} w={1100} episodes={[{title: 'قبل', at: T.replay, children: <EpHall t={t} blue />}]} />
        </g>
      )}
      <Loop x={960} y={560} r={70 * popRef(loopO).s} rot={(t - T.replay) * 150} o={loopO} c={GOLD} glow={GOLD} />
    </g>
  );
};

// ─────────────────────────────── S5 · 508.45 · «وتحس حتى إنك تعرف وش بيصير بعد ثانيتين… ويخليك مخبوص»
const YOU5 = {x: 1250, y: 990, s: 1.25, gx: 960};
export const S5: React.FC<{t: number}> = ({t}) => {
  const cam: Cam = [1060, 560, 1.12 * (1 + 0.01 * Math.max(0, t - T.s5))];
  const id = 'c09you5';
  // the blue ghost of you, two steps ahead (to the left, toward the doorway)
  const gx = moveTo(t, T.ghost, YOU5.x, YOU5.gx, 0.95);
  const gWalk = t >= T.ghost && t < T.ghost + 0.95;
  const gIn = clamp01((t - T.ghost) / 0.3);
  const gOut = clamp01((t - T.gone) / 0.4);
  const gO = 0.55 * gIn * (1 - gOut);
  const gGlance = ease.inOut(clamp01((t - T.know) / 0.4));
  // the real you follows into the ghost's footprints and makes the same turn
  const yx = moveTo(t, T.twoSec + 0.05, YOU5.x, YOU5.gx, 0.9);
  const yWalk = t >= T.twoSec + 0.05 && t < T.twoSec + 0.95;
  const yGlance = ease.inOut(clamp01((t - (T.twoSec + 0.95)) / 0.4));
  const lost = t >= T.lost;
  const [gsx, gsy] = toScr(cam, gx, YOU5.y - 330 * YOU5.s);
  const [hx, hy] = toScr(cam, yx, YOU5.y + (-330 + youBob(t, id)) * YOU5.s);
  const timerO = 1 - clamp01((t - T.gone - 0.2) / 0.25);
  sfx('swish', 'c09-ghost5', t, T.ghost, gsx);
  sfx('swish', 'c09-puff5', t, T.gone, gsx);
  return (
    <g>
      <g transform={camT(...cam)}>
        <HallSet t={t} id="c09hall5" />
        <ellipse cx={yx} cy={YOU5.y + 4} rx={120} ry={20} fill="#000000" opacity={0.3} />
        {gO > 0 && (
          <g opacity={gO}>
            <ellipse cx={gx} cy={YOU5.y - 220} rx={150} ry={270} fill={BLUE} opacity={0.45} filter="blur(26px)" />
            <YouPerson t={t + 0.4} id="c09ghost5" x={gx} y={YOU5.y} s={YOU5.s} flip pose={gWalk ? 'walk' : 'idle'} walk={gWalk} glance={gGlance} body="#3D7BFF" rim={ICE} />
          </g>
        )}
        <YouPerson t={t} id={id} x={yx} y={YOU5.y} s={YOU5.s} flip pose={lost ? 'think' : yWalk ? 'walk' : 'idle'} walk={yWalk} glance={lost ? 0 : yGlance} />
      </g>
      {gOut > 0 && gOut < 1 && Array.from({length: 8}, (_, i) => (
        <Sparkle key={i} x={gsx + (rand(i * 3.1) - 0.5) * 260} y={gsy + 80 + (rand(i * 5.7) - 0.3) * 420 - gOut * 140} r={24 * (1 - gOut) + 6} o={1 - gOut} color={ICE} />
      ))}
      {timerO > 0 && (
        <g opacity={timerO}>
          <ClockRing t={t} at={T.twoSec - 0.05} x={gsx} y={gsy - 290} r={58} ticks={[T.twoSec + 0.3, T.twoSec + 0.8]} />
          <NPill text="بعد ثانيتين" x={gsx} y={gsy - 175} size={48} kind="white" id="c09two" p={(t - T.twoSec) / 0.3} />
        </g>
      )}
      {[-1, 0, 1].map((k, i) => (
        <Pop key={k} t={t} at={T.lost + i * 0.12} x={hx + k * 150} y={hy - 200 - (k === 0 ? 50 : 0)} k={`q5-${i}`}>
          <g transform={`translate(0 ${Math.sin(t * 3 + i) * 8})`}>
            <GlowText text="؟" x={hx + k * 150} y={hy - 200 - (k === 0 ? 50 : 0)} size={100} tone="grey" id={`c09q5-${i}`} />
          </g>
        </Pop>
      ))}
    </g>
  );
};

// ─────────────────────────────── S6 · 513.25 · QUIZ 1 «كم واحد جرّبه؟» → «ثلثين البشر»
const Bust: React.FC<{x: number; y?: number; lit: boolean; s?: number}> = ({x, y = 0, lit, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {lit && <ellipse cx={0} cy={30} rx={90} ry={110} fill={CYAN} opacity={0.35} filter="blur(16px)" />}
    <path d="M-80 120 Q-80 40 0 40 Q80 40 80 120 Z" fill={lit ? '#2F6FE0' : GREY} stroke={OUT} strokeWidth={7} />
    <circle cx={0} cy={-6} r={42} fill="#16121F" stroke={OUT} strokeWidth={7} />
    <path d="M-30 -32 A42 42 0 0 1 24 -42" fill="none" stroke={lit ? CYANRIM : GREYRIM} strokeWidth={6} strokeLinecap="round" />
  </g>
);
const Q1 = [
  {x: 1640, at: T.c1, lit: 1},
  {x: 1270, at: T.c2, lit: 2},
  {x: 900, at: T.c3, lit: 3},
];
const QuizCard: React.FC<{t: number; at: number; flip: number; x: number; y: number; w: number; h: number; right: boolean; resAt: number; id: string; children: React.ReactNode}> = ({t, at, flip, x, y, w, h, right, resAt, id, children}) => {
  const q = pop(t, at);
  if (q.o <= 0) return null;
  const g = uid('c09quiz', id);
  const rv = clamp01((t - flip) / 0.3);
  const flipX = rv > 0 && rv < 1 ? Math.max(0.02, Math.abs(Math.cos(rv * Math.PI))) : 1;
  const front = rv >= 0.5;
  const done = t >= resAt;
  const lit = right && done ? ease.out(clamp01((t - resAt) / 0.25)) : 0;
  const dim = !right && done ? ease.out(clamp01((t - resAt) / 0.35)) : 0;
  const mk = right && done ? pressIn((t - resAt) / 0.165) : null;
  sfx('pop', `${id}-pop`, t, at, x);
  sfx('swish', `${id}-flip`, t, flip, x, 0.15);
  const bob = Math.sin(t * 1.2 + phaseOf(id)) * 5;
  return (
    <g transform={`translate(${x} ${y + bob + dim * 30}) scale(${q.s * (1 + 0.08 * lit) * (1 - 0.06 * dim)})`} opacity={q.o * (1 - 0.5 * dim)}>
      <g transform={`scale(${flipX} 1)`}>
        <rect x={-w / 2 - 20} y={-h / 2 - 20} width={w + 40} height={h + 40} rx={44} fill={right && done ? GOLD : CYAN} opacity={0.22 + 0.35 * lit} filter="blur(22px)" />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={30} fill="#10204A" stroke={OUT} strokeWidth={12} />
        <clipPath id={`${g}c`}><rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} rx={20} /></clipPath>
        {front ? (
          <g clipPath={`url(#${g}c)`}>
            <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#183068" />
            <ellipse cx={0} cy={-h * 0.1} rx={w * 0.45} ry={h * 0.4} fill={CYAN} opacity={0.18} filter="blur(20px)" />
            {children}
          </g>
        ) : (
          <GlowText text="؟" x={0} y={8} size={Math.min(w, h) * 0.5} tone="gold" id={`${id}-back`} />
        )}
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={30} fill="none" stroke={GOLD} strokeWidth={8} />
      </g>
      {mk && (
        <g transform={`translate(${w / 2 - 24} ${-h / 2 + 24}) scale(${mk.s})`} opacity={mk.o}>
          <circle r={80} fill={GOLD} opacity={0.4} filter="blur(14px)" />
          <Mark kind="check" x={0} y={0} r={52} />
        </g>
      )}
    </g>
  );
};
const RING6 = {x: 1270, y: 330, r: 60};
const TICKS6 = [514.13, 514.46, 514.79, 515.12];
export const S6: React.FC<{t: number}> = ({t}) => {
  const ringQ = pop(t, T.ring);
  const used = TICKS6.reduce((a, k) => a + ease.out(clamp01((t - k) / 0.2)), 0) / TICKS6.length;
  const ringFo = flyOut(t, T.ans, 0, -1);
  TICKS6.forEach((k, i) => sfx('tick', `c09-tick6-${i}`, t, k, RING6.x));
  const C2 = 2 * Math.PI * RING6.r;
  return (
    <g>
      <NightSky t={t} id="c09sky6" />
      <GridFloor id="c09floor6" t={t} />
      <g opacity={0.6}><Rays t={t} id="c09rays6" x={1270} y={560} tone="cyan" spin={2} /></g>
      {Q1.map((c, i) => (
        <QuizCard key={i} t={t} id={`c09q6c${i}`} at={c.at} flip={T.flip + i * 0.06} x={c.x} y={620} w={330} h={370} right={c.lit === 2} resAt={T.ans}>
          {[-96, 0, 96].map((bx, j) => <Bust key={j} x={bx} y={50} s={0.7} lit={j < c.lit} />)}
          {c.lit === 2 && t >= T.tried && [-96, 0].map((bx, j) => (
            <Loop key={j} x={bx} y={-60} r={26 * popRef(clamp01((t - T.tried - j * 0.1) / 0.3)).s} rot={t * 200} c="#BFE4FF" />
          ))}
        </QuizCard>
      ))}
      {ringQ.o > 0 && ringFo.o > 0 && (
        <g transform={`translate(${RING6.x + ringFo.dx} ${RING6.y + ringFo.dy}) scale(${ringQ.s})`} opacity={ringQ.o * ringFo.o}>
          <circle r={RING6.r * 1.5} fill={GOLD} opacity={0.2} filter="blur(18px)" />
          <circle r={RING6.r} fill="#1A0E3A" stroke={OUT} strokeWidth={10} />
          <circle r={RING6.r} fill="none" stroke="#4A3A12" strokeWidth={13} />
          <circle r={RING6.r} fill="none" stroke={GOLD} strokeWidth={13} strokeDasharray={`${C2 * (1 - used)} ${C2}`} transform="rotate(-90)" strokeLinecap="round" />
          <GlowText text="؟" x={0} y={4} size={70} tone="gold" id="c09ring6q" />
        </g>
      )}
      <Centered t={t} id="c09q6" y={160} size={110} cx={1270} out={T.ans - 0.05}
        words={[{w: 'كم', at: T.q1}, {w: 'واحد', at: T.q2}, {w: 'جرّبه؟', at: T.q3, tone: 'gold'}]} />
      {t >= T.ans && (
        <Centered t={t} id="c09a6" y={160} size={130} cx={1270} words={[{w: 'ثلثين', at: T.ans, tone: 'gold'}, {w: 'البشر', at: T.human}]} />
      )}
      <RevealRing t={t} at={T.ans} x={1270} y={600} r={260} boom={false} />
      <Flash t={t} at={T.ans} strength={0.35} />
    </g>
  );
};

// ─────────────────────────────── S7 · 516.60 · «والناس عبر التاريخ فسرته بكل شي» — three eras walk
const ERAS = [
  {x0: 1080, el: (t: number, x: number, w: boolean) => <StoryPerson x={x} y={960} s={1.05} role="oldMan" outfit="robe" prop="cane" flip pose={w ? 'walk' : 'idle'} t={t} id="c09era0" />},
  {x0: 1390, el: (t: number, x: number, w: boolean) => <StoryPerson x={x} y={960} s={1.05} role="arabMan" prop="scroll" flip pose={w ? 'walk' : 'idle'} t={t + 0.3} id="c09era1" />},
  {x0: 1700, el: (t: number, x: number, w: boolean) => <StoryPerson x={x} y={960} s={1.05} role="man" outfit="hoodie" body="#1B7F8C" prop="phone" flip pose={w ? 'walk' : 'idle'} t={t + 0.6} id="c09era2" />},
];
export const S7: React.FC<{t: number}> = ({t}) => {
  const shift = ease.inOut(clamp01((t - T.history) / 0.6));
  sfx('swish', 'c09-sky7', t, T.history, 960);
  return (
    <g>
      <SunsetWorld t={t} id="c09sun7" skyline="town" sunX={lerp(1390, 1200, shift)} sunY={lerp(530, 600, shift)} />
      <rect x={-20} y={-20} width={1960} height={1120} fill="#3A1A5A" opacity={0.28 * shift} />
      {ERAS.map((e, i) => {
        const x = moveTo(t, T.s7, e.x0, e.x0 - 420, 2.3);
        const walking = t < T.s7 + 2.3;
        const hy = 960 - 440 * 1.05;
        return (
          <g key={i}>
            <ellipse cx={x} cy={964} rx={110} ry={18} fill="#000000" opacity={0.3} />
            {e.el(t, x, walking)}
            <Pop t={t} at={T.explained + i * 0.15} x={x + 30} y={hy - 70} k={`th7-${i}`}>
              <circle cx={x + 30} cy={hy - 70} r={62} fill="#F4F0FF" stroke={OUT} strokeWidth={6} />
              <circle cx={x + 8} cy={hy - 2} r={12} fill="#F4F0FF" stroke={OUT} strokeWidth={4} />
              <GlowText text="؟" x={x + 30} y={hy - 64} size={84} tone="gold" id={`c09th7-${i}`} />
            </Pop>
          </g>
        );
      })}
    </g>
  );
};

// ─────────────────────────────── S8 · 518.75 · QUIZ 2 «حلم · حياة سابقة · خلل في المصفوفة» → ✖✖✖ «العلم يقول شي ثاني»
const DreamNode: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-150} y={-150} width={300} height={300} fill="#22255A" />
    <path d="M-150 90 H150 V150 H-150 Z" fill="#3A3F88" />
    <ellipse cx={-20} cy={92} rx={110} ry={26} fill="#F2EEFF" stroke={OUT} strokeWidth={6} />
    <circle cx={-60} cy={60} r={40} fill="#16121F" stroke={GOLD} strokeWidth={6} />
    <path d="M-30 70 Q10 110 90 92 L110 140 H-100 Z" fill="#1B7F8C" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    {[0, 1].map((i) => <circle key={i} cx={-10 + i * 26} cy={10 - i * 28} r={8 + i * 5} fill="#F2EEFF" stroke={OUT} strokeWidth={4} />)}
    <path d="M30 -90 Q20 -120 50 -128 Q64 -150 90 -136 Q120 -140 116 -110 Q130 -86 102 -78 Q86 -60 62 -72 Q34 -64 30 -90 Z" fill="#F2EEFF" stroke={OUT} strokeWidth={5} />
    <path d="M-100 -110 A36 36 0 1 0 -60 -60 A28 28 0 1 1 -100 -110 Z" fill={GOLD} stroke={OUT} strokeWidth={5} transform={`rotate(${Math.sin(t * 1.5) * 6} -80 -80)`} />
  </g>
);
const PastNode: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-150} y={-150} width={300} height={300} fill="#3A2A22" />
    <circle cx={0} cy={-20} r={120} fill="#E8C28A" opacity={0.25} filter="blur(20px)" />
    <g opacity={0.5 + 0.08 * Math.sin(t * 3)}>
      <StoryPerson x={40} y={190} s={0.7} role="pharaoh" rim={GOLD} t={t} id="c09pharaoh" />
    </g>
    <YouPerson t={t} id="c09past8" x={-40} y={175} s={0.58} />
  </g>
);
const MatrixNode: React.FC<{t: number}> = ({t}) => {
  const fr = Math.floor(t * 12);
  const glitch = t >= T.matrix && t < T.matrix + 0.3 ? 1 : (fr % 17 === 0 ? 0.6 : 0);
  return (
    <g>
      <rect x={-150} y={-150} width={300} height={300} fill="#04170C" />
      {Array.from({length: 7}, (_, c) => Array.from({length: 8}, (_, r) => {
        const one = rand(c * 31 + r * 7 + Math.floor(fr / 3) * 13) > 0.5;
        const x = -120 + c * 40, y = -130 + r * 36 + ((t * 40 + c * 17) % 36);
        return one
          ? <rect key={`${c}-${r}`} x={x - 3} y={y - 11} width={6} height={22} rx={3} fill="#3BEA7A" opacity={0.55} />
          : <ellipse key={`${c}-${r}`} cx={x} cy={y} rx={7} ry={11} fill="none" stroke="#3BEA7A" strokeWidth={4} opacity={0.55} />;
      }))}
      {glitch > 0 && <g transform="translate(-10 0)" opacity={0.6 * glitch}><YouPerson t={t} id="c09mx8r" x={0} y={175} s={0.62} body="#FF2E5A" rim="#FF2E5A" /></g>}
      {glitch > 0 && <g transform="translate(10 0)" opacity={0.6 * glitch}><YouPerson t={t} id="c09mx8c" x={0} y={175} s={0.62} body="#3FE7FF" rim="#3FE7FF" /></g>}
      <YouPerson t={t} id="c09mx8" x={0} y={175} s={0.62} body="#1E8A4A" rim="#3BEA7A" />
    </g>
  );
};
export const S8: React.FC<{t: number}> = ({t}) => {
  const dq = t >= T.other ? move(t, T.other, [1270, 1060], [1270, 860], 0.5) : [1270, 1060];
  const dO = clamp01((t - T.other) / 0.25);
  sfx('glitch', 'c09-matrix', t, T.matrix, 900);
  sfx('ding', 'c09-other', t, T.other, 1270);
  return (
    <g>
      <NightSky t={t} id="c09sky8" />
      <GridFloor id="c09floor8" t={t} />
      <g opacity={0.6}><Rays t={t} id="c09rays8" x={1270} y={500} tone="violet" spin={2} /></g>
      <Lineup t={t} id="c09myths" x={1250} y={480} r={170} gap={60} items={[
        {label: 'حلم', at: T.dream, node: <DreamNode t={t} />, mark: 'cross', markAt: T.x1},
        {label: 'حياة سابقة', at: T.past, node: <PastNode t={t} />, mark: 'cross', markAt: T.x2},
        {label: 'خلل في المصفوفة', at: T.matrix, node: <MatrixNode t={t} />, mark: 'cross', markAt: T.x3},
      ]} />
      {dO > 0 && (
        <g opacity={dO}>
          <circle cx={dq[0]} cy={dq[1]} r={120} fill={CYAN} opacity={0.3} filter="blur(20px)" />
          <circle cx={dq[0]} cy={dq[1]} r={78} fill="#0E2A4A" stroke={OUT} strokeWidth={9} />
          <circle cx={dq[0]} cy={dq[1]} r={78} fill="none" stroke={CYAN} strokeWidth={6} />
          <GlowText text="؟" x={dq[0] - 14} y={dq[1] + 2} size={96} tone="cyan" id="c09d8q" />
          <StoryPerson x={dq[0] + 120} y={dq[1] + 70} s={0.32} role="scientist" glasses rim={CYANRIM} t={t} id="c09d8sci" />
        </g>
      )}
    </g>
  );
};

// ─────────────────────────────── S9 · 524.00 · «الباحثة آن كليري عندها تفسير» — the study, the room diorama
const DIO = {x: 700, y: 560, s: 0.24}; // the diorama: the NEW ROOM in a box (centre of its front opening)
const STUDY_TOP = 700; // the table top
const Study: React.FC<{t: number; id: string}> = ({t, id}) => {
  const g = uid('c09st', id);
  return (
    <g>
      <defs>
        <linearGradient id={`${g}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A2266" /><stop offset="1" stopColor="#1B1446" /></linearGradient>
      </defs>
      <rect x={-300} y={-300} width={2520} height={1200} fill={`url(#${g}w)`} />
      {Array.from({length: 22}, (_, i) => <line key={i} x1={-200 + i * 110} y1={-300} x2={-200 + i * 110} y2={680} stroke="#3A2F80" strokeWidth={6} opacity={0.3} />)}
      {/* bookshelf (right back) */}
      <rect x={1500} y={120} width={380} height={780} rx={10} fill="#4A2E2A" stroke={OUT} strokeWidth={9} />
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <rect x={1518} y={150 + r * 185} width={344} height={160} fill="#2A1A22" />
          {Array.from({length: 9}, (_, i) => <rect key={i} x={1524 + i * 37} y={150 + r * 185 + 30 + ((i + r) % 3) * 12} width={30} height={130 - ((i + r) % 3) * 12} rx={4} fill={['#8A2E4A', '#2E5A8A', '#C8962E', '#2F7A5A', '#6A4AB0'][(i + r) % 5]} stroke={OUT} strokeWidth={3} />)}
          <rect x={1510} y={308 + r * 185} width={360} height={14} fill="#6A3E2A" />
        </g>
      ))}
      {/* a window (left back) */}
      <rect x={120} y={120} width={300} height={360} rx={14} fill="#0E0C3A" stroke={OUT} strokeWidth={14} />
      <circle cx={340} cy={190} r={30} fill="#F4F0FF" />
      <path d="M270 120 V480 M120 300 H420" stroke={OUT} strokeWidth={9} />
      {/* floor */}
      <rect x={-300} y={900} width={2520} height={500} fill="#2A1E48" />
      <line x1={-300} y1={900} x2={2220} y2={900} stroke="#140E2A" strokeWidth={8} />
      {/* the desk */}
      <rect x={260} y={STUDY_TOP} width={940} height={30} rx={10} fill="#7A4A2A" stroke={OUT} strokeWidth={8} />
      <rect x={300} y={STUDY_TOP + 28} width={860} height={60} fill="#5A341E" stroke={OUT} strokeWidth={6} />
      {[300, 1130].map((x) => <rect key={x} x={x} y={STUDY_TOP + 80} width={30} height={900 - STUDY_TOP - 80} fill="#4A2A18" stroke={OUT} strokeWidth={6} />)}
      {/* desk lamp (art when it lands) + its warm cone */}
      <ellipse cx={420} cy={STUDY_TOP - 10} rx={220} ry={30} fill="#FFC070" opacity={0.25} />
      <ArtOr name="desk-lamp" x={380} y={STUDY_TOP} h={260} ar={0.8}>
        <g>
          <circle cx={430} cy={STUDY_TOP - 190} r={190} fill="#FFC060" opacity={0.25} filter="blur(26px)" />
          <path d={`M370 ${STUDY_TOP} L380 ${STUDY_TOP - 160} L450 ${STUDY_TOP - 210}`} fill="none" stroke={OUT} strokeWidth={18} strokeLinecap="round" />
          <path d={`M370 ${STUDY_TOP} L380 ${STUDY_TOP - 160} L450 ${STUDY_TOP - 210}`} fill="none" stroke="#C8903A" strokeWidth={9} strokeLinecap="round" />
          <path d={`M410 ${STUDY_TOP - 240} L520 ${STUDY_TOP - 210} L486 ${STUDY_TOP - 156} Z`} fill="#E8A21A" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
          <ellipse cx={370} cy={STUDY_TOP - 4} rx={48} ry={12} fill="#8A5A2A" stroke={OUT} strokeWidth={6} />
        </g>
      </ArtOr>
      {/* book stack (art when it lands) */}
      <ArtOr name="book-stack" x={1060} y={STUDY_TOP} h={150} ar={1}>
        <g>
          {([['#8A2E4A', 150, 0], ['#2E5A8A', 130, 34], ['#C8962E', 140, 66], ['#2F7A5A', 110, 96]] as [string, number, number][]).map(([c, w, dy], i) => (
            <g key={i}>
              <rect x={1060 - w / 2 + (i % 2 ? 8 : -6)} y={STUDY_TOP - 34 - dy} width={w} height={32} rx={5} fill={c} stroke={OUT} strokeWidth={6} />
              <rect x={1060 - w / 2 + (i % 2 ? 8 : -6) + 10} y={STUDY_TOP - 26 - dy} width={w - 20} height={6} fill="#FFFFFF" opacity={0.3} />
            </g>
          ))}
        </g>
      </ArtOr>
      {Array.from({length: 10}, (_, i) => (
        <circle key={i} cx={(rand(i * 4 + 1) * 1920 + t * 5) % 1920} cy={(rand(i * 6 + 2) * 700 + Math.sin(t * 0.6 + i) * 18) % 820} r={2 + rand(i) * 3} fill="#FFE2B0" opacity={0.22} />
      ))}
    </g>
  );
};
/** the doll-house diorama: the new room in a wooden box (front opening centred at DIO) */
const Diorama: React.FC<{t: number}> = ({t}) => {
  const w = 1920 * DIO.s, h = 1080 * DIO.s;
  const x0 = DIO.x - w / 2, y0 = DIO.y - h / 2;
  return (
    <g>
      <ellipse cx={DIO.x} cy={y0 + h + 14} rx={w * 0.6} ry={18} fill="#000000" opacity={0.35} />
      <defs><clipPath id="c09dioC"><rect x={x0} y={y0} width={w} height={h} rx={6} /></clipPath></defs>
      <g clipPath="url(#c09dioC)">
        <g transform={`translate(${x0} ${y0}) scale(${DIO.s})`}><NewRoom t={t} id="c09dio" /></g>
      </g>
      <rect x={x0 - 14} y={y0 - 14} width={w + 28} height={h + 28} rx={12} fill="none" stroke="#8A5A34" strokeWidth={22} />
      <rect x={x0 - 14} y={y0 - 14} width={w + 28} height={h + 28} rx={12} fill="none" stroke={OUT} strokeWidth={6} />
      <rect x={x0 - 26} y={y0 + h + 8} width={w + 52} height={26} rx={8} fill="#6A3E2A" stroke={OUT} strokeWidth={6} />
    </g>
  );
};
export const S9: React.FC<{t: number}> = ({t}) => {
  const lift = ease.inOut(clamp01((t - T.unveil) / 0.6));
  const cam = camKeys(t, [[T.s9, 900, 540, 1.0], [T.dive9, 880, 545, 1.03], [T.dive9 + 0.45, DIO.x, DIO.y, 1.6]]);
  const clothY = DIO.y - 30 - 520 * lift, clothR = -28 * lift;
  sfx('swish', 'c09-cloth', t, T.unveil, DIO.x);
  sfx('whoosh', 'c09-dive9', t, T.dive9, DIO.x);
  const h = 1080 * DIO.s, w = 1920 * DIO.s;
  return (
    <g>
      <g transform={camT(...cam)}>
        <Study t={t} id="c09study9" />
        <Diorama t={t} />
        {lift < 1 && (
          <g transform={`translate(${DIO.x} ${clothY}) rotate(${clothR})`} opacity={1 - clamp01((lift - 0.6) / 0.4)}>
            <path d={`M${-w / 2 - 40} ${h / 2 + 50} Q${-w / 2 - 10} ${-h / 2 - 60} 0 ${-h / 2 - 70} Q${w / 2 + 10} ${-h / 2 - 60} ${w / 2 + 40} ${h / 2 + 50} Q0 ${h / 2 + 20} ${-w / 2 - 40} ${h / 2 + 50} Z`}
              fill="#B23A5A" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
            <path d={`M${-w / 4} ${-h / 2 - 20} Q${-w / 6} 0 ${-w / 4} ${h / 2 + 30} M${w / 5} ${-h / 2 - 30} Q${w / 4} 0 ${w / 6} ${h / 2 + 30}`} fill="none" stroke="#8A2A44" strokeWidth={8} />
            <path d={`M${-w / 3} ${-h / 2 - 20} Q0 ${-h / 2 - 66} ${w / 4} ${-h / 2 - 40}`} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.35} strokeLinecap="round" />
          </g>
        )}
        <RevealRing t={t} at={T.unveil + 0.15} x={DIO.x} y={DIO.y} r={230} boom={false} />
        <ellipse cx={1320} cy={904} rx={120} ry={20} fill="#000000" opacity={0.3} />
        <StoryPerson x={1320} y={900} s={1.15} role="woman" outfit="labcoat" hair="long" glasses rim={CYANRIM} flip t={t} id="c09cleary"
          pose={t >= T.unveil - 0.1 && t < T.unveil + 1.2 ? 'up' : t >= T.unveil + 1.2 ? 'point' : 'idle'} />
      </g>
      <g opacity={1 - clamp01((t - T.dive9) / 0.25)}>
        <NPill text="آن كليري" x={1320} y={330} size={48} kind="white" id="c09cleary" p={(t - T.cleary) / 0.3} />
      </g>
    </g>
  );
};

// ─────────────────────────────── S10 ★ · 528.20 · «المكان الجديد يشبه في ترتيبه مكان زرته قبل ونسيته تماماً» — THE LAYOUT LOCK
export const S10: React.FC<{t: number}> = ({t}) => {
  const z = 1 + 0.08 * ease.inOut(clamp01((t - T.s10) / 4.4));
  const slideX = t < T.slide ? -1920 : moveTo(t, T.slide, -1920, 0, 0.8);
  const memIn = clamp01((t - T.slide) / 0.3);
  const lockK = (i: number) => clamp01((t - (T.lock + i * 0.12)) / 0.25);
  const blow = ease.in(clamp01((t - T.blow) / 0.8));
  const J: [number, number][] = [[-34, 24], [28, -22], [-22, -28], [32, 18]];
  BOXES.forEach((_, i) => sfx('ding', `c09-lock${i}`, t, T.lock + i * 0.12, (BOXES[i][0] + BOXES[i][2]) / 2, 0.05));
  sfx('swish', 'c09-mem10', t, T.slide, 400);
  sfx('whoosh', 'c09-blow10', t, T.blow, 900);
  return (
    <g>
      <g transform={`translate(960 540) scale(${z}) translate(-960 -540)`}>
        <NewRoom t={t} id="c09room10" />
        <ellipse cx={YOU10.x} cy={YOU10.y + 4} rx={120} ry={20} fill="#000000" opacity={0.3} />
        <YouPerson t={t} id="c09you10" x={YOU10.x} y={YOU10.y} s={YOU10.s} flip pose={t >= T.lock ? 'up' : 'idle'} glance={t >= T.slide ? 0.5 : 0} />
        {/* the forgotten room slides in from the left (translucent sepia, round vignette) */}
        {memIn > 0 && (
          <g transform={`translate(${slideX} 0)`}>
            <g opacity={0.62 * memIn * (1 - blow)}>
              <defs>
                <radialGradient id="c09memV" cx="0.5" cy="0.5" r="0.6">
                  <stop offset="0.55" stopColor="#7A6A5A" stopOpacity={0.55} />
                  <stop offset="1" stopColor="#3A3028" stopOpacity={0.95} />
                </radialGradient>
              </defs>
              <rect x={0} y={0} width={1920} height={1080} fill="url(#c09memV)" />
              <g transform={`translate(${-900 * blow} ${-60 * blow})`}><MemoryFurniture /></g>
            </g>
            {BOXES.map((b, i) => (
              <LayoutBox key={i} b={b} draw={1} color="#C8C0B8" dx={J[i][0] * (1 - lockK(i))} dy={J[i][1] * (1 - lockK(i))} o={memIn * (1 - lockK(i))} />
            ))}
          </g>
        )}
        {/* grey dust where the old furniture blows away */}
        {blow > 0 && blow < 1 && Array.from({length: 9}, (_, i) => (
          <circle key={i} cx={300 + i * 170 - blow * 700} cy={420 + (i % 3) * 140 + Math.sin(i) * 30} r={60 + 60 * blow} fill="#C8C0B8" opacity={0.3 * (1 - blow)} filter="blur(16px)" />
        ))}
        {/* the NEW room's layout, traced in gold dashes → locked solid gold */}
        {BOXES.map((b, i) => (
          <LayoutBox key={i} b={b} draw={(t - (T.outline + i * 0.1)) / 0.3} lock={lockK(i)} />
        ))}
        {BOXES.map((b, i) => (t >= T.lock + i * 0.12 && t < T.lock + i * 0.12 + 0.6 ? (
          <Sparkle key={i} x={b[2]} y={b[1]} r={30 * (1 - clamp01((t - T.lock - i * 0.12) / 0.6))} o={1} color="#FFF4C8" />
        ) : null))}
      </g>
      <NPill text="مكان زرته قبل" x={960} y={110} size={48} kind="white" id="c09visited" p={(t - T.lock) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── S11 · 532.60 · «مخك يحس بالألفة، بس ما يقدر يحدد مصدرها» — the see-through head
const YOU11 = {x: 860, y: 1240, s: 2.2};
export const S11: React.FC<{t: number}> = ({t}) => {
  const id = 'c09you11';
  const hx = YOU11.x + 4 * YOU11.s, hy = YOU11.y + (-330 + youBob(t, id)) * YOU11.s, r = 78 * YOU11.s;
  const glass = ease.out(clamp01((t - T.s11) / 0.3));
  const warm = clamp01((t - T.warm) / 0.4);
  const pulse = t >= T.warm ? clamp01((t - T.warm) / 0.9) : 0;
  const sl = clamp01((t - T.search) / 0.2);
  const ang = t >= T.search ? -60 + 50 * Math.sin((t - T.search) * 2.4) : -60;
  const qAt = T.fog;
  sfx('sparkle', 'c09-warm11', t, T.warm, hx);
  sfx('click', 'c09-clunk11', t, T.search, hx);
  return (
    <g>
      <g transform="translate(960 540) scale(1.3) translate(-1150 -480)">
        <RoomWithLayout t={t} id="c09room11" glow={0.45} />
      </g>
      <rect x={-20} y={-20} width={1960} height={1120} fill="#0A0628" opacity={0.25} />
      <YouPerson t={t} id={id} x={YOU11.x} y={YOU11.y} s={YOU11.s} glance={0.2} />
      {glass > 0 && (
        <g opacity={glass}>
          <defs><clipPath id="c09head11"><circle cx={hx} cy={hy} r={r - 6} /></clipPath></defs>
          <circle cx={hx} cy={hy} r={r + 30} fill={warm > 0 ? GOLD : CYAN} opacity={0.25 + 0.2 * warm} filter="blur(22px)" />
          <circle cx={hx} cy={hy} r={r} fill="#0C1030" />
          <g clipPath="url(#c09head11)">
            <circle cx={hx} cy={hy} r={r} fill="#FFB040" opacity={0.45 * warm} />
            {/* the fog bank */}
            {Array.from({length: 6}, (_, i) => (
              <circle key={i} cx={hx - r + 30 + i * 60 + Math.sin(t * 0.8 + i) * 14} cy={hy - 30 + (i % 2) * 40} r={70} fill="#AEB4C8" opacity={0.35 * sl} filter="blur(10px)" />
            ))}
            {/* the searchlight */}
            {sl > 0 && (
              <g opacity={sl} transform={`translate(${hx - r * 0.55} ${hy + r * 0.6}) rotate(${ang})`}>
                <path d="M0 -10 L420 -120 L420 120 L0 10 Z" fill="#FFF4C8" opacity={0.3} />
                <path d="M0 -5 L420 -60 L420 60 L0 5 Z" fill="#FFF4C8" opacity={0.25} />
              </g>
            )}
            {sl > 0 && <rect x={hx - r * 0.55 - 26} y={hy + r * 0.6 - 18} width={52} height={36} rx={10} fill="#3A3F5A" stroke={OUT} strokeWidth={5} />}
          </g>
          {pulse > 0 && pulse < 1 && <circle cx={hx} cy={hy} r={r + 200 * ease.out(pulse)} fill="none" stroke={GOLD} strokeWidth={12} opacity={0.7 * (1 - pulse)} />}
          <circle cx={hx} cy={hy} r={r} fill="none" stroke={warm > 0.5 ? GOLD : CYAN} strokeWidth={9} />
          <path d={`M${hx - r * 0.6} ${hy - r * 0.55} A${r} ${r} 0 0 1 ${hx + r * 0.1} ${hy - r * 0.95}`} fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.4} />
        </g>
      )}
      <Pop t={t} at={qAt} x={hx + 40} y={hy - 20} k="q11">
        <GlowText text="؟" x={hx + 40} y={hy - 20} size={130} tone="grey" id="c09q11" />
      </Pop>
    </g>
  );
};

// ─────────────────────────────── S12 · 535.60 · «وكريس مولان وزملاؤه… جهاز فحص في الذاكرة» — the lab, the dive
const HOLO = {x: 900, y: 420, r: 150};
const LabRoom: React.FC<{t: number; id: string}> = ({t, id}) => {
  const g = uid('c09lab', id);
  return (
    <g>
      <defs>
        <linearGradient id={`${g}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#171345" /><stop offset="1" stopColor="#2C2470" /></linearGradient>
        <linearGradient id={`${g}f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#163C4E" /><stop offset="1" stopColor="#0C1E30" /></linearGradient>
      </defs>
      <rect x={-200} y={-200} width={2320} height={1100} fill={`url(#${g}w)`} />
      <g stroke="#3A3288" strokeWidth={3} opacity={0.7}>
        {Array.from({length: 13}, (_, i) => <line key={'v' + i} x1={i * 160} y1={0} x2={i * 160} y2={900} />)}
        {Array.from({length: 7}, (_, i) => <line key={'h' + i} x1={0} y1={i * 130} x2={1920} y2={i * 130} />)}
      </g>
      {/* wall monitors (brain waves) */}
      {[[1380, 150], [1640, 150]].map(([x, y], i) => (
        <g key={i}>
          <rect x={x} y={y} width={220} height={150} rx={12} fill="#0E1838" stroke={OUT} strokeWidth={7} />
          <path d={`M${x + 14} ${y + 80} ${Array.from({length: 10}, (_, k) => `L${x + 14 + k * 20} ${y + 80 + Math.sin(t * 4 + k + i) * 30}`).join(' ')}`} fill="none" stroke={i ? '#2BD17E' : CYAN} strokeWidth={5} />
        </g>
      ))}
      {/* the counter (back right) */}
      <rect x={1300} y={640} width={700} height={260} fill="#2A3E6A" stroke={OUT} strokeWidth={8} />
      <rect x={1290} y={626} width={720} height={26} rx={8} fill={CYAN} stroke={OUT} strokeWidth={6} />
      {[1380, 1460, 1540].map((x, i) => (
        <g key={x}>
          <path d={`M${x - 16} 626 V560 H${x + 16} V626 Z`} fill={['#5BE38A', '#FF6FB5', CYAN][i]} opacity={0.75} stroke={OUT} strokeWidth={5} />
        </g>
      ))}
      {[460, 1300].map((sx, k) => (
        <g key={sx}>
          <path d={`M${sx - 40} 0 L${sx - 260} 900 L${sx + 260} 900 L${sx + 40} 0 Z`} fill="#FFE6A8" opacity={0.07 + 0.01 * Math.sin(t * 2 + k)} />
          <rect x={sx - 50} y={-10} width={100} height={26} rx={8} fill="#2A2E48" stroke={OUT} strokeWidth={5} />
          <ellipse cx={sx} cy={18} rx={36} ry={8} fill="#FFF3C4" />
        </g>
      ))}
      <rect x={-200} y={900} width={2320} height={400} fill={`url(#${g}f)`} />
      <rect x={-200} y={896} width={2320} height={10} fill={CYAN} opacity={0.5} />
      {[460, 1300].map((sx) => <ellipse key={sx} cx={sx} cy={960} rx={300} ry={50} fill="#FFE6A8" opacity={0.18} filter="blur(14px)" />)}
    </g>
  );
};
/** the holographic glass head (slowly turning) with an optional scanner dial inside */
const HoloHead: React.FC<{t: number; scanner: number}> = ({t, scanner}) => {
  const turn = Math.sin(t * 0.8);
  const {x, y, r} = HOLO;
  return (
    <g>
      <path d={`M${x - 120} 880 L${x - 260} ${y - 60} H${x + 260} L${x + 120} 880 Z`} fill={CYAN} opacity={0.1} filter="blur(10px)" />
      <g opacity={0.9}>
        <path d={`M${x - 230} ${y + 420} Q${x - 230} ${y + 200} ${x} ${y + 190} Q${x + 230} ${y + 200} ${x + 230} ${y + 420}`} fill={CYAN} fillOpacity={0.12} stroke={CYAN} strokeWidth={6} />
        <rect x={x - 50} y={y + r - 10} width={100} height={70} fill={CYAN} fillOpacity={0.12} stroke={CYAN} strokeWidth={6} />
        <circle cx={x} cy={y} r={r} fill={CYAN} fillOpacity={0.14} stroke="#BFF4FF" strokeWidth={8} />
        <ellipse cx={x + turn * 40} cy={y} rx={r * (0.3 + 0.1 * Math.abs(turn))} ry={r} fill="none" stroke={CYAN} strokeWidth={3} opacity={0.6} />
        <line x1={x - r} y1={y} x2={x + r} y2={y} stroke={CYAN} strokeWidth={3} opacity={0.5} />
        {Array.from({length: 8}, (_, i) => <rect key={i} x={x - 240} y={y - r + i * 60 + ((t * 70) % 60)} width={480} height={3} fill="#BFF4FF" opacity={0.25} />)}
      </g>
      {scanner > 0 && (
        <g transform={`translate(${x} ${y}) scale(${scanner})`}>
          <circle r={74} fill="#0E1838" stroke={OUT} strokeWidth={8} />
          <circle r={74} fill="none" stroke={CYAN} strokeWidth={6} />
          {Array.from({length: 12}, (_, i) => <line key={i} x1={Math.cos((i * Math.PI) / 6) * 54} y1={Math.sin((i * Math.PI) / 6) * 54} x2={Math.cos((i * Math.PI) / 6) * 66} y2={Math.sin((i * Math.PI) / 6) * 66} stroke="#BFF4FF" strokeWidth={4} />)}
          <path d={`M0 0 L${Math.cos(t * 4) * 60} ${Math.sin(t * 4) * 60}`} stroke="#2BD17E" strokeWidth={8} strokeLinecap="round" />
          <path d={`M0 0 L${Math.cos(t * 4) * 62} ${Math.sin(t * 4) * 62} A62 62 0 0 0 ${Math.cos(t * 4 - 0.8) * 62} ${Math.sin(t * 4 - 0.8) * 62} Z`} fill="#2BD17E" opacity={0.35} />
          <circle r={9} fill="#FFFFFF" />
        </g>
      )}
    </g>
  );
};
export const S12: React.FC<{t: number}> = ({t}) => {
  const P = {at: T.portal, dur: 0.8, x: HOLO.x, y: HOLO.y, r: HOLO.r};
  const burst = t >= T.nicer ? clamp01((t - T.nicer) / 0.8) : 0;
  const scanner = popRef(clamp01((t - T.scanner) / 0.3));
  const c1 = moveTo(t, T.coll, -200, 300, 0.8), c2 = moveTo(t, T.coll + 0.15, -380, 520, 0.85);
  const cw1 = t >= T.coll && t < T.coll + 0.8, cw2 = t >= T.coll + 0.15 && t < T.coll + 1.0;
  sfx('pop', 'c09-scanner', t, T.scanner, HOLO.x);
  return (
    <g>
      <g transform={portalT(t, P)}>
        <LabRoom t={t} id="c09lab12" />
        <HoloRing x={HOLO.x} y={880} rx={380} t={t} />
        <HoloHead t={t} scanner={t >= T.scanner ? scanner.s : 0} />
        <ellipse cx={1450} cy={964} rx={120} ry={20} fill="#000000" opacity={0.3} />
        <StoryPerson x={1450} y={960} s={1.15} role="scientist" outfit="labcoat" glasses prop="pen" rim={CYANRIM} flip t={t} id="c09moulin" pose={t > T.nicer ? 'point' : 'idle'} />
        {t >= T.coll - 0.1 && (
          <g>
            <StoryPerson x={c1} y={960} s={1.0} role="man" outfit="labcoat" rim={CYANRIM} pose={cw1 ? 'walk' : 'idle'} t={t + 1} id="c09col1" />
            <StoryPerson x={c2} y={960} s={0.98} role="woman" outfit="labcoat" hair="bun" prop="clipboard" rim={CYANRIM} pose={cw2 ? 'walk' : 'idle'} t={t + 2} id="c09col2" />
          </g>
        )}
        {burst > 0 && burst < 1 && Array.from({length: 6}, (_, i) => {
          const a = (i / 6) * Math.PI * 2 + 0.4;
          return <Sparkle key={i} x={HOLO.x + Math.cos(a) * (150 + 120 * burst)} y={HOLO.y + Math.sin(a) * (150 + 120 * burst)} r={26 * (1 - burst) + 8} o={1 - burst} color="#FFF4C8" />;
        })}
        <RevealRing t={t} at={T.nicer} x={HOLO.x} y={HOLO.y} r={240} boom={false} />
      </g>
      <g opacity={1 - clamp01((t - T.portal) / 0.2)}>
        <NPill text="كريس مولان" x={1450} y={390} size={48} kind="white" id="c09moulinp" p={(t - T.moulin) / 0.3} />
        <NPill text="جهاز فحص في الذاكرة" x={HOLO.x} y={130} size={48} kind="cyan" id="c09scanp" p={(t - T.scanner) / 0.3} />
      </g>
      <HeadPortal t={t} id="c09portal12" {...P} rim={CYAN}>
        <MindScene t={t} />
      </HeadPortal>
    </g>
  );
};

// ─────────────────────────────── S13 / S14 · INSIDE: the «مألوف» lamp vs the checker
const LAMP = {x: 1460, y: 470, h: 380};
const CARD = {x: 960, y: 470, w: 400, h: 260};
const INSP = {x: 420, y: 900, s: 1.1};
const LENS_REST: [number, number] = [640, 560];
const lampArt = (lit: number, bad: boolean) => (h: number) => {
  const k = h / 380;
  return (
    <g transform={`scale(${k})`}>
      <ellipse cx={0} cy={170} rx={110} ry={22} fill="#6A4A22" stroke={OUT} strokeWidth={8} />
      <path d="M0 160 L40 40 L-60 -70" fill="none" stroke={OUT} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M0 160 L40 40 L-60 -70" fill="none" stroke="#C8903A" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={40} cy={40} r={16} fill="#8A5A2A" stroke={OUT} strokeWidth={6} />
      <path d="M-20 -150 L60 -90 L-80 30 Z" fill="#E8A21A" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
      <path d="M-10 -128 L40 -92" stroke="#FFE07A" strokeWidth={7} strokeLinecap="round" />
      <ellipse cx={-14} cy={-30} rx={40} ry={18} fill={bad ? '#FF4A5E' : lit > 0.5 ? '#FFF4B0' : '#7A6A4A'} stroke={OUT} strokeWidth={6} transform="rotate(-38 -14 -30)" />
    </g>
  );
};
/** the memory card picture: the new room, centred at 0,0 inside the card */
const CardPic: React.FC<{t: number; id: string}> = ({t, id}) => (
  <g transform={`scale(${CARD.w / 1920 * 1.05}) translate(-960 -500)`}><NewRoom t={t} id={id} /></g>
);
const MemCard: React.FC<{t: number; x: number; y: number; s?: number; tint?: string; o?: number; glow?: string; id: string}> = ({t, x, y, s = 1, tint, o = 1, glow = GOLD, id}) => {
  const {w, h} = CARD;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <rect x={-w / 2 - 22} y={-h / 2 - 22} width={w + 44} height={h + 44} rx={28} fill={glow} opacity={0.4} filter="blur(16px)" />
      <rect x={-w / 2 - 12} y={-h / 2 - 12} width={w + 24} height={h + 24} rx={22} fill={GOLD} stroke={OUT} strokeWidth={8} />
      <defs><clipPath id={`c09card-${id}`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} /></clipPath></defs>
      <g clipPath={`url(#c09card-${id})`}>
        <CardPic t={t} id={`c09cp-${id}`} />
        {tint && <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={tint} opacity={0.4} />}
      </g>
    </g>
  );
};
const zig = (x0: number, y0: number, x1: number, y1: number, seed: number) => {
  const pts: string[] = [];
  for (let i = 0; i <= 6; i++) {
    const u = i / 6;
    pts.push(`${lerp(x0, x1, u) + (i % 6 ? (rand(seed + i) - 0.5) * 50 : 0)},${lerp(y0, y1, u) + (i % 6 ? (rand(seed + i + 9) - 0.5) * 50 : 0)}`);
  }
  return pts.join(' ');
};
const MIND_CAM: [number, number, number, number][] = [[T.s13 - 1, 960, 520, 1.15], [T.s14 - 0.02, 960, 510, 1.2], [T.s14, CARD.x, CARD.y, 1.75], [T.s15, CARD.x, CARD.y, 1.82]];
const MindScene: React.FC<{t: number}> = ({t}) => {
  const [cx, cy, z] = camKeys(t, MIND_CAM);
  const lit = clamp01((t - T.fire) / 0.3);
  const beam = ease.out(clamp01((t - T.fire) / 0.3));
  const bad = t >= T.wrong && t < T.wrong + 0.5;
  const fr = Math.floor(t * 24);
  const bx0 = LAMP.x - 60, by0 = LAMP.y - 10, bx1 = CARD.x + CARD.w / 2 + 12, by1 = CARD.y;
  // the checker slides in, the lens sweeps the card, then rests and keeps a cyan beam on it
  const ix = moveTo(t, T.checker, -260, INSP.x, 0.6);
  const lensAt = T.checker + 0.25;
  const sweep = clamp01((t - T.scan) / 0.8);
  let lx = LENS_REST[0], ly = LENS_REST[1];
  if (t >= T.scan && t < T.no) {
    const [ax, ay] = move(t, T.scan, LENS_REST, [CARD.x - 120, CARD.y], 0.35);
    lx = ax + (t > T.scan + 0.35 ? 240 * Math.sin(Math.PI * clamp01((t - T.scan - 0.35) / 0.45)) : 0);
    ly = ay;
  } else if (t >= T.no) {
    [lx, ly] = move(t, T.no, [CARD.x - 120, CARD.y], LENS_REST, 0.4);
  }
  const scanBeam = t >= T.no ? ease.out(clamp01((t - T.no - 0.2) / 0.3)) : 0;
  const press = ease.inOut(clamp01((t - T.s14) / 0.55));
  const crackle = t >= T.s14 + 0.05;
  const dbl = clamp01((t - T.shiver) / 0.2);
  const jit = dbl > 0 ? 16 + 6 * Math.sin(t * 30) : 0;
  const rip = clamp01((t - T.shiver) / 1.2);
  const okMk = t >= T.ok ? pressIn((t - T.ok) / 0.165) : null;
  sfx('blip', 'c09-beam13', t, T.fire, LAMP.x);
  sfx('swoosh', 'c09-chk13', t, T.checker, 300, 0.2);
  sfx('sweep_down', 'c09-scan13', t, T.scan, CARD.x);
  sfx('stamp', 'c09-ok13', t, T.ok, CARD.x + 200);
  return (
    <g>
      <g transform={`translate(${-(cx - 960) * 0.25} ${-(cy - 540) * 0.2})`}>
        <MindWorld t={t} id="c09mind" tone="blue" calm={0.75} />
      </g>
      <g transform={camT(cx, cy, z)}>
        {/* the gold «familiar» beam (lamp → card) */}
        {beam > 0 && (
          <g>
            <line x1={bx0} y1={by0} x2={lerp(bx0, bx1 - press * (CARD.w / 2), beam)} y2={lerp(by0, by1, beam)} stroke={bad && fr % 2 ? RED : GOLD} strokeWidth={34 + 16 * press} opacity={0.35} filter="blur(8px)" strokeLinecap="round" />
            <line x1={bx0} y1={by0} x2={lerp(bx0, bx1 - press * (CARD.w / 2), beam)} y2={lerp(by0, by1, beam)} stroke={bad && fr % 2 ? RED : '#FFE07A'} strokeWidth={14 + 6 * press} strokeLinecap="round" strokeDasharray="30 16" strokeDashoffset={t * 220} />
          </g>
        )}
        {/* the cyan scan beam (lens → card) */}
        {scanBeam > 0 && (
          <g opacity={scanBeam}>
            <line x1={lx + 60} y1={ly} x2={CARD.x - CARD.w / 2 - 12 + press * (CARD.w / 2)} y2={CARD.y} stroke={CYAN} strokeWidth={34 + 16 * press} opacity={0.35} filter="blur(8px)" strokeLinecap="round" />
            <line x1={lx + 60} y1={ly} x2={CARD.x - CARD.w / 2 - 12 + press * (CARD.w / 2)} y2={CARD.y} stroke="#BFF4FF" strokeWidth={12 + 6 * press} strokeLinecap="round" />
          </g>
        )}
        <HeroObject t={t} at={T.s13 - 2} draw={lampArt(lit, bad)} ar={0.7} x={LAMP.x} y={LAMP.y} h={LAMP.h} glow={lit > 0 ? GOLD : '#6A5A3A'} id="c09lamp" sparkles={lit > 0 ? 4 : 0} />
        {bad && (
          <g>
            <polyline points={zig(LAMP.x - 120, LAMP.y - 80, LAMP.x + 60, LAMP.y - 60, fr * 5)} fill="none" stroke={RED} strokeWidth={8} strokeLinecap="round" />
            <Mark kind="cross" x={LAMP.x + 120} y={LAMP.y - 170} r={40} />
          </g>
        )}
        {t >= T.wrong + 0.5 && t < T.s14 && <Mark kind="cross" x={LAMP.x + 120} y={LAMP.y - 170} r={40} />}
        {/* the memory card (single, then the wobbling double image) */}
        {dbl < 1 && <MemCard t={t} x={CARD.x} y={CARD.y + Math.sin(t * 1.3) * 6} glow={lit > 0 ? GOLD : '#8A7AE0'} o={1 - dbl} id="one" />}
        {dbl > 0 && (
          <g opacity={dbl}>
            <MemCard t={t} x={CARD.x - jit} y={CARD.y + jit * 0.3} tint="#3D7BFF" glow={BLUE} o={0.85} id="blue" />
            <MemCard t={t} x={CARD.x + jit} y={CARD.y - jit * 0.3} o={0.7} id="gold" />
          </g>
        )}
        {okMk && t < T.shiver && (
          <g transform={`translate(${CARD.x + CARD.w / 2} ${CARD.y - CARD.h / 2}) scale(${okMk.s})`} opacity={okMk.o}>
            <Mark kind="check" x={0} y={0} r={48} />
          </g>
        )}
        {crackle && t < T.shiver + 0.6 && [0, 1, 2].map((i) => (
          <polyline key={i} points={zig(CARD.x - 30, CARD.y - 150 + i * 120, CARD.x + 30, CARD.y - 90 + i * 120, fr * 11 + i * 3)} fill="none" stroke={i % 2 ? '#FFE07A' : '#BFF4FF'} strokeWidth={8} strokeLinecap="round" />
        ))}
        {crackle && t < T.shiver + 0.6 && <Sparkle x={CARD.x} y={CARD.y} r={44 + 10 * Math.sin(t * 30)} o={1} color="#FFFFFF" />}
        {/* the checker */}
        {t >= T.checker && t < T.s14 && (
          <g>
            <ellipse cx={ix} cy={INSP.y + 4} rx={120} ry={20} fill="#000000" opacity={0.3} />
            <StoryPerson x={ix} y={INSP.y} s={INSP.s} role="man" outfit="labcoat" glasses rim={CYANRIM} t={t} id="c09insp" pose={t >= T.no && t < T.no + 1 ? 'talk' : 'idle'} />
          </g>
        )}
        {t >= lensAt && t < T.s14 && (
          <Magnifier t={t} at={lensAt} x={lx} y={ly} r={96} angle={130} id="c09lens">
            <g transform={`scale(1.8) translate(${CARD.x - lx} ${CARD.y - ly})`}>
              {Math.abs(lx - CARD.x) < CARD.w / 2 + 96 && <CardPic t={t} id="c09lenspic" />}
            </g>
            {sweep > 0 && sweep < 1 && <rect x={-96} y={-4} width={192} height={8} fill="#BFF4FF" opacity={0.8} />}
          </Magnifier>
        )}
        <g opacity={1 - clamp01((t - T.s14 + 0.1) / 0.2)}>
          <NPill text="مألوف" x={LAMP.x} y={LAMP.y + 250} size={48} kind="gold" id="c09fam" p={(t - T.fire - 0.1) / 0.3} />
        </g>
        <Bubble t={t} at={T.says} lines={['هذا مألوف']} x={1500} y={270} tx={LAMP.x - 30} ty={LAMP.y - 180} size={64} out={T.checker + 0.3} />
        <Bubble t={t} at={T.no} lines={['لا لا، هذا جديد']} x={600} y={290} tx={INSP.x + 30} ty={INSP.y - 470} size={64} out={T.s14 - 0.1} />
      </g>
      {/* the strange feeling: a blue ripple washes over the whole mind */}
      {rip > 0 && rip < 1 && [0, 0.25].map((d) => {
        const u = clamp01((t - T.shiver - d) / 1.2);
        return u > 0 && u < 1 ? (
          <g key={d}>
            <circle cx={960} cy={540} r={80 + 1300 * ease.out(u)} fill="none" stroke={BLUE} strokeWidth={44} opacity={0.4 * (1 - u)} filter="blur(12px)" />
            <circle cx={960} cy={540} r={80 + 1300 * ease.out(u)} fill="none" stroke={ICE} strokeWidth={6} opacity={0.7 * (1 - u)} />
          </g>
        ) : null;
      })}
      {rip > 0 && <rect x={-20} y={-20} width={1960} height={1120} fill="#3D7BFF" opacity={0.15 * Math.sin(Math.PI * Math.min(1, rip * 1.3))} />}
    </g>
  );
};
// S13 · 541.30 · «جزء من مخك يطلق إشارة "هذا مألوف" بالغلط، وجزء ثاني يفحص ويقول: "لا لا، هذا جديد"»
export const S13: React.FC<{t: number}> = ({t}) => <MindScene t={t} />;
// S14 · 547.80 · «والتعارض بين الاثنين هو الإحساس الغريب اللي تحسه»
export const S14: React.FC<{t: number}> = ({t}) => (
  <g>
    <MindScene t={t} />
    <NPill text="التعارض" x={960} y={120} size={48} kind="cyan" id="c09clash" p={(t - T.clash) / 0.3} />
  </g>
);

// ─────────────────────────────── S15 · 551.00 · reverse portal → «مو عطل… دليل إن نظام الفحص عندك شغال»
export const S15: React.FC<{t: number}> = ({t}) => {
  const id = 'c09you15';
  const hx = YOU10.x + 4 * YOU10.s * -1, hy = YOU10.y + (-330 + youBob(t, id)) * YOU10.s;
  const P = {at: T.s15, dur: 0.5, x: hx, y: hy, r: 78 * YOU10.s, reverse: true};
  const inPortal = t < T.s15 + 0.5;
  const shake = t >= T.notBroken && t < T.truth ? Math.sin((t - T.notBroken) * 34) * 7 * Math.exp(-(t - T.notBroken) * 3) : 0;
  const tx = 880, ty = 330;
  const slash = clamp01((t - T.notBroken) / 0.18);
  const slashO = 1 - clamp01((t - T.truth + 0.1) / 0.15);
  const led = pop(t, T.works);
  sfx('stamp', 'c09-slash15', t, T.notBroken, tx);
  sfx('ding', 'c09-led15', t, T.works, hx + 140);
  return (
    <g>
      <g transform={inPortal ? portalT(t, P) : undefined}>
        <RoomWithLayout t={t} id="c09room15" glow={0.4} />
        <ellipse cx={YOU10.x} cy={YOU10.y + 4} rx={120} ry={20} fill="#000000" opacity={0.3} />
        <YouPerson t={t} id={id} x={YOU10.x} y={YOU10.y} s={YOU10.s} flip pose={t >= T.works ? 'cheer' : 'idle'} />
      </g>
      {inPortal && (
        <HeadPortal t={t} id="c09portal15" {...P} rim={BLUE}>
          <MindScene t={t} />
        </HeadPortal>
      )}
      <g transform={`rotate(${shake} ${tx} ${ty - 40})`}>
        <GlitchTag t={t} id="c09tag15" at={T.tag} x={tx} y={ty} s={1.25} rot={-8} flipAt={T.truth} truth="نظام الفحص شغال" truthKind="check" pin={{x: hx - 60, y: hy - 60}} />
        {slash > 0 && slashO > 0 && (
          <g opacity={slashO}>
            <path d={`M${tx - 170} ${ty - 70} L${lerp(tx - 170, tx + 170, slash)} ${lerp(ty - 70, ty + 70, slash)}`} stroke={OUT} strokeWidth={30} strokeLinecap="round" />
            <path d={`M${tx - 170} ${ty - 70} L${lerp(tx - 170, tx + 170, slash)} ${lerp(ty - 70, ty + 70, slash)}`} stroke={GOLD} strokeWidth={16} strokeLinecap="round" />
            {slash >= 1 && <path d={`M${tx + 170} ${ty - 70} L${tx - 170} ${ty + 70}`} stroke={GOLD} strokeWidth={16} strokeLinecap="round" opacity={0.9} />}
          </g>
        )}
      </g>
      <RevealRing t={t} at={T.truth} x={tx} y={ty} r={300} boom={false} />
      {led.o > 0 && (
        <g transform={`translate(${hx + 150} ${hy - 120}) scale(${led.s})`} opacity={led.o}>
          <circle r={56} fill="#2BD17E" opacity={0.45 + 0.15 * Math.sin(t * 8)} filter="blur(14px)" />
          <circle r={30} fill="#2BD17E" stroke={OUT} strokeWidth={7} />
          <circle cx={-9} cy={-9} r={8} fill="#FFFFFF" opacity={0.7} />
        </g>
      )}
    </g>
  );
};

// ─────────────────────────────── S16 · 555.10 · «وعشان كذا الشباب يجيهم أكثر، ويقل كل ما كبرت»
const AGE = {x: 960, y: 980, s: 1.6};
export const S16: React.FC<{t: number}> = ({t}) => {
  const st = (at: number) => clamp01((t - at) / 0.25);
  const a1 = st(T.a1), a2 = st(T.a2), a3 = st(T.a3);
  const sq = (at: number) => (t >= at && t < at + 0.25 ? 1 - 0.1 * Math.sin((Math.PI * (t - at)) / 0.25) : 1);
  const S = sq(T.a1) * sq(T.a2) * sq(T.a3);
  const looks = [
    {o: 1 - a1, el: <StoryPerson x={0} y={0} s={AGE.s} role="student" outfit="hoodie" body="#1B7F8C" rim={CYANRIM} t={t} id="c09age0" />},
    {o: a1 * (1 - a2), el: <StoryPerson x={0} y={0} s={AGE.s} role="man" hair="short" hairColor="#3A2A22" beard="#3A2A22" rim={CYANRIM} t={t} id="c09age1" />},
    {o: a2 * (1 - a3), el: <StoryPerson x={0} y={0} s={AGE.s} role="man" hair="short" hairColor="#D8DCE4" beard="#D8DCE4" rim={CYANRIM} t={t} id="c09age2" />},
    {o: a3, el: <StoryPerson x={0} y={0} s={AGE.s} role="oldMan" prop="cane" rim={CYANRIM} t={t} id="c09age3" />},
  ];
  const keep = t < T.a1 ? 5 : t < T.a2 ? 3 : t < T.a3 ? 2 : 1;
  const hy = AGE.y - 360 * AGE.s;
  [T.a1, T.a2, T.a3].forEach((a, i) => sfx('swish', `c09-age${i}`, t, a, AGE.x));
  [0, 1, 2, 3, 4].forEach((i) => sfx('pop', `c09-sp16-${i}`, t, T.young + i * 0.08, AGE.x));
  return (
    <g>
      <NightSky t={t} id="c09sky16" />
      <GridFloor id="c09floor16" t={t} />
      <g opacity={0.6}><Rays t={t} id="c09rays16" x={AGE.x} y={500} tone="cyan" spin={2} /></g>
      {/* the glowing path of a life */}
      <path d={`M-100 ${AGE.y + 60} Q960 ${AGE.y - 30} 2020 ${AGE.y + 60}`} fill="none" stroke={CYAN} strokeWidth={26} opacity={0.25} filter="blur(8px)" />
      <path d={`M-100 ${AGE.y + 60} Q960 ${AGE.y - 30} 2020 ${AGE.y + 60}`} fill="none" stroke="#BFF4FF" strokeWidth={6} strokeDasharray="26 18" strokeDashoffset={-t * 60} opacity={0.8} />
      <ellipse cx={AGE.x} cy={AGE.y + 6} rx={170} ry={26} fill="#000000" opacity={0.3} />
      <g transform={`translate(${AGE.x} ${AGE.y}) scale(${2 - S} ${S})`}>
        {looks.map((L, i) => (L.o > 0.01 ? <g key={i} opacity={L.o}>{L.el}</g> : null))}
      </g>
      {Array.from({length: 5}, (_, i) => {
        const a = t * 1.6 + (i * Math.PI * 2) / 5;
        const q = popRef(clamp01((t - T.young - i * 0.08) / 0.3));
        const gone = i < keep ? 0 : clamp01((t - [T.a1, T.a1, T.a2, T.a3, T.a3][i]) / 0.25);
        const o = (t >= T.young ? q.o : 0) * (1 - gone);
        const d = Math.sin(a);
        return <Loop key={i} x={AGE.x + Math.cos(a) * 240} y={hy - 30 + d * 60} r={(30 + 6 * (d + 1) / 2) * (t >= T.young ? q.s : 0)} rot={t * 200 + i * 45} o={o} c="#BFE4FF" glow={BLUE} />;
      })}

      <NPill text="كل ما كبرت" x={AGE.x} y={150} size={48} kind="white" id="c09grow" p={(t - T.grow) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── S17 / S18 · the red corridor (the scary part)
const CFL = 880;
const BENCH = {x: 600, y: CFL};
const Corridor: React.FC<{t: number; id: string}> = ({t, id}) => {
  const g = uid('c09cor', id);
  const flick = t >= T.scary ? (t < T.scary + 0.6 ? (Math.floor(t * 18) % 3 === 0 ? 0.3 : 1) : 0.85 + 0.15 * Math.sin(t * 13) * Math.sin(t * 5)) : 1;
  const red = clamp01((t - T.scary) / 0.3);
  return (
    <g>
      <defs>
        <linearGradient id={`${g}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1E1240" /><stop offset="1" stopColor="#3A1A44" /></linearGradient>
      </defs>
      <rect x={-200} y={-200} width={2320} height={CFL + 200} fill={`url(#${g}w)`} />
      <rect x={-200} y={580} width={2320} height={CFL - 580} fill="#2A1238" />
      <line x1={-200} y1={580} x2={2120} y2={580} stroke="#FF6A7A" strokeWidth={5} opacity={0.4} />
      {[260, 760, 1260, 1760].map((x, i) => {
        const c = red > 0.5 ? '#FF6A6A' : '#DDF0FF';
        return (
          <g key={x}>
            <path d={`M${x - 90} 52 L${x + 90} 52 L${x + 260} ${CFL} L${x - 260} ${CFL} Z`} fill={c} opacity={(0.06 + 0.03 * red) * flick * (i === 2 ? 0.6 : 1)} />
            <rect x={x - 110} y={28} width={220} height={26} rx={8} fill={red > 0.5 ? '#FF8A8A' : '#BFE8FF'} stroke={OUT} strokeWidth={5} opacity={0.4 + 0.6 * flick} />
          </g>
        );
      })}
      {[1000, 1460].map((x, i) => (
        <g key={x}>
          <rect x={x - 120} y={CFL - 460} width={240} height={460} rx={8} fill="#140A28" stroke={OUT} strokeWidth={8} />
          <rect x={x - 106} y={CFL - 446} width={212} height={446} rx={6} fill="#4A2A5A" stroke={OUT} strokeWidth={6} />
          <circle cx={x} cy={CFL - 330} r={42} fill="#FFB0B8" stroke={OUT} strokeWidth={7} opacity={0.7} />
          <rect x={x + 66} y={CFL - 240} width={14} height={50} rx={6} fill="#C9CED8" stroke={OUT} strokeWidth={4} />
          <rect x={x - 56} y={CFL - 510} width={112} height={34} rx={8} fill={i ? '#2BD17E' : CYAN} stroke={OUT} strokeWidth={5} opacity={0.7} />
        </g>
      ))}
      {/* the bench */}
      <rect x={BENCH.x - 230} y={BENCH.y - 150} width={460} height={34} rx={10} fill="#5A4A7A" stroke={OUT} strokeWidth={7} />
      <rect x={BENCH.x - 230} y={BENCH.y - 290} width={460} height={30} rx={10} fill="#5A4A7A" stroke={OUT} strokeWidth={7} />
      {[BENCH.x - 200, BENCH.x + 200].map((x) => <rect key={x} x={x - 8} y={BENCH.y - 300} width={16} height={300} fill="#3A2A4A" stroke={OUT} strokeWidth={4} />)}
      <rect x={-200} y={CFL} width={2320} height={500} fill="#1E0E26" />
      <line x1={-200} y1={CFL} x2={2120} y2={CFL} stroke={OUT} strokeWidth={8} />
      {[260, 760, 1260, 1760].map((x) => <ellipse key={x} cx={x} cy={CFL + 60} rx={170} ry={16} fill={red > 0.5 ? '#FF6A6A' : '#DDF0FF'} opacity={0.08 * flick} />)}
      <rect x={-200} y={-200} width={2320} height={1600} fill="#5A0A1A" opacity={0.22 * red} />
    </g>
  );
};
/** the patient sitting on the bench (StoryPerson has no sit: legs bent at the knee, torso clipped above the seat — C03 SitPerson) */
const SitPatient: React.FC<{t: number; x: number; y: number; s: number; id: string; pose?: 'idle' | 'think'}> = ({t, x, y, s, id, pose = 'idle'}) => {
  const g = uid('c09sit', id);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><clipPath id={`${g}c`}><rect x={-300} y={-700} width={600} height={606} /></clipPath></defs>
      {[-1, 1].map((sd) => {
        const ox = sd === 1 ? 14 : -10;
        const d = `M${ox - 20} -98 L${ox + 104} -98 L${ox + 112} -16`;
        return (
          <g key={sd} opacity={sd === -1 ? 0.92 : 1}>
            <path d={d} fill="none" stroke={OUT} strokeWidth={42} strokeLinecap="round" strokeLinejoin="round" />
            <path d={d} fill="none" stroke="#7AA4C8" strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
            <rect x={ox + 100} y={-20} width={50} height={24} rx={12} fill="#FFFFFF" stroke={OUT} strokeWidth={5} />
          </g>
        );
      })}
      <g clipPath={`url(#${g}c)`}>
        <StoryPerson x={0} y={0} s={1} role="man" outfit="robe" body="#9FC8E8" rim={RED} t={t} id={id} pose={pose} />
      </g>
    </g>
  );
};
const PAT = {s: 1.15};
export const S17: React.FC<{t: number}> = ({t}) => {
  const mx = moveTo(t, T.moulin2, 2100, 1380, 0.9);
  const mWalk = t >= T.moulin2 && t < T.moulin2 + 0.9;
  const brainY = BENCH.y - 330 * PAT.s - 290;
  const lobe = clamp01((t - T.lobe - 0.1) / 0.35);
  return (
    <g>
      <g transform={`translate(960 540) scale(${1 + 0.006 * Math.max(0, t - T.s17)}) translate(-960 -540)`}>
        <Corridor t={t} id="c09cor17" />
        <Pop t={t} at={T.patient} x={BENCH.x} y={BENCH.y - 200} k="pat17">
          <SitPatient t={t} x={BENCH.x} y={BENCH.y} s={PAT.s} id="c09pat17" />
        </Pop>
        {t >= T.moulin2 - 0.05 && (
          <g>
            <ellipse cx={mx} cy={CFL + 84} rx={120} ry={20} fill="#000000" opacity={0.3} />
            <StoryPerson x={mx} y={CFL + 80} s={1.15} role="scientist" outfit="labcoat" glasses prop="clipboard" rim={CYANRIM} flip t={t} id="c09moulin17" pose={mWalk ? 'walk' : t >= T.lobe ? 'point' : 'hold'} />
          </g>
        )}
        {t >= T.lobe && (
          <g>
            <path d={`M${BENCH.x - 40} ${brainY + 120} L${BENCH.x - 180} ${brainY - 120} H${BENCH.x + 180} L${BENCH.x + 40} ${brainY + 120} Z`} fill="#FF6A7A" opacity={0.08} />
            <HeroObject t={t} at={T.lobe} src="ar-weird-brain-v2/el/glowing-brain.png" ar={ART['glowing-brain']?.ar ?? 1.136} x={BENCH.x} y={brainY} h={250} glow={RED} enter="pop" id="c09brain17" sparkles={0} />
            {lobe > 0 && (
              <g opacity={lobe}>
                <ellipse cx={BENCH.x + 20} cy={brainY + 50} rx={80} ry={36} fill={RED} opacity={0.5 + 0.2 * Math.sin(t * 6)} filter="blur(10px)" transform={`rotate(-8 ${BENCH.x + 20} ${brainY + 50})`} />
                <ellipse cx={BENCH.x + 20} cy={brainY + 50} rx={70} ry={30} fill="none" stroke="#FFD0D8" strokeWidth={5} strokeDasharray="12 9" transform={`rotate(-8 ${BENCH.x + 20} ${brainY + 50})`} />
              </g>
            )}
          </g>
        )}
      </g>
      <NPill text="الفص الصدغي" x={BENCH.x + 360} y={brainY + 40} size={48} kind="white" id="c09lobe" p={(t - T.lobe - 0.15) / 0.3} />
    </g>
  );
};
export const S18: React.FC<{t: number}> = ({t}) => {
  const P18 = {x: 820, y: 1290, s: 2.4};
  const hx = P18.x, hy = P18.y - 330 * P18.s;
  const ringO = clamp01((t - T.chronic) / 0.3);
  const e = Math.max(0, t - T.chronic);
  const fast = Math.max(0, t - T.faster);
  const rot = 160 * e + 900 * fast * fast;
  [0, 0.35, 0.7].forEach((d, i) => sfx('swish', `c09-loop18-${i}`, t, T.faster + d, hx));
  return (
    <g>
      <g transform="translate(960 540) scale(1.5) translate(-760 -520)"><Corridor t={t} id="c09cor18" /></g>
      <rect x={-20} y={-20} width={1960} height={1120} fill="#2A0010" opacity={0.25} />
      <StoryPerson x={P18.x} y={P18.y} s={P18.s} role="man" outfit="robe" body="#9FC8E8" rim={RED} t={t} id="c09pat18" pose={t >= T.faster ? 'think' : 'idle'} />
      {ringO > 0 && (
        <g transform={`translate(${hx} ${hy}) scale(1 0.42)`} opacity={ringO}>
          {fast > 0 && [1, 2, 3].map((k) => <Loop key={k} x={0} y={0} r={300} rot={rot - k * 14 * Math.min(1, fast)} o={0.25 * Math.min(1, fast * 2)} c={RED} glow={RED} />)}
          <Loop x={0} y={0} r={300 * popRef(ringO).s} rot={rot} o={1} c="#FF8A8A" glow={RED} />
        </g>
      )}
      <NPill text="ديجافو مزمن" x={1420} y={300} size={48} kind="white" id="c09chronic" p={(t - T.chronic) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── S19 · 565.40 · «يسلّمون على ناس غريبين كأنهم أصحابهم من سنين»
const PATW = {x1: 1640, x2: 1210, y: 960, s: 1.15};
const Friends: React.FC<{t: number}> = ({t}) => (
  <g>
    {[-95, 0, 95].map((dx, i) => (
      <StoryPerson key={i} x={dx} y={110} s={0.42} role={i === 0 ? 'woman' : 'man'} rim={i === 1 ? RED : ICE} pose="cheer" t={t + i} id={`c09fr${i}`} />
    ))}
  </g>
);
export const S19: React.FC<{t: number}> = ({t}) => {
  const px = moveTo(t, T.s19, PATW.x1, PATW.x2, 0.8);
  const walking = t < T.s19 + 0.8;
  const lean = ease.out(clamp01((t - T.strangers) / 0.35)) * -8;
  const hy = PATW.y - 360 * PATW.s;
  const fq = pop(t, T.friends);
  const gl = t >= T.years ? (t < T.years + 0.45 ? 1 : Math.floor(t * 10) % 5 === 0 ? 0.6 : 0) : 0;
  const fr = Math.floor(t * 24);
  const FX = PATW.x2, FY = hy - 240, FW = 380, FH = 250;
  const jx = gl ? (rand(fr * 3) - 0.5) * 30 * gl : 0;
  const crack = t >= T.years ? clamp01((t - T.years) / 0.2) : 0;
  return (
    <g>
      <g transform="translate(0 -230)"><NightCity t={t} id="c09city19" base={1000} /></g>
      <rect x={-50} y={-50} width={2020} height={1180} fill="#2A0A3A" opacity={0.18} />
      <rect x={-200} y={780} width={2320} height={400} fill="#2E2A5C" />
      <line x1={-200} y1={780} x2={2120} y2={780} stroke="#5A54A0" strokeWidth={8} />
      {Array.from({length: 12}, (_, i) => <line key={i} x1={-100 + i * 200} y1={780} x2={-300 + i * 240} y2={1100} stroke="#24204A" strokeWidth={5} />)}
      {/* the traffic light (art when it lands) */}
      <ArtOr name="traffic-light" x={1800} y={790} h={460}>
        <g>
          <circle cx={1800} cy={395} r={70} fill="#FF3040" opacity={0.3} filter="blur(18px)" />
          <rect x={1791} y={520} width={18} height={270} fill="#2A2650" stroke={OUT} strokeWidth={5} />
          <rect x={1756} y={340} width={88} height={190} rx={16} fill="#1A1830" stroke={OUT} strokeWidth={7} />
          <circle cx={1800} cy={385} r={24} fill="#FF3040" stroke={OUT} strokeWidth={4} />
          <circle cx={1800} cy={435} r={24} fill="#4A3A1A" stroke={OUT} strokeWidth={4} />
          <circle cx={1800} cy={485} r={24} fill="#1A3A2A" stroke={OUT} strokeWidth={4} />
        </g>
      </ArtOr>
      <g opacity={0.75}><StoryCrowd t={t} x0={120} x1={1700} y={800} n={9} rows={1} s={0.38} seed={5} id="c09crowd19" /></g>
      {[560, 800].map((x, i) => (
        <g key={i}>
          <ellipse cx={x} cy={PATW.y + 6} rx={110} ry={20} fill="#000000" opacity={0.35} />
          <g transform={`rotate(${lean} ${x} ${PATW.y})`}>
            <StoryPerson x={x} y={PATW.y} s={1.05} role={i === 0 ? 'man' : 'woman'} rim={GREYRIM} body={i === 0 ? '#5A5F78' : '#6A5A88'} t={t + i} id={`c09str${i}`} pose={t >= T.strangers ? 'shock' : 'idle'} />
          </g>
          <Pop t={t} at={T.strangers + i * 0.12} x={x - 30} y={PATW.y - 500} k={`sq19-${i}`}>
            <GlowText text="؟" x={x - 30} y={PATW.y - 500} size={100} tone="grey" id={`c09sq${i}`} />
          </Pop>
        </g>
      ))}
      <ellipse cx={px} cy={PATW.y + 6} rx={120} ry={20} fill="#000000" opacity={0.35} />
      <StoryPerson x={px} y={PATW.y} s={PATW.s} role="man" outfit="robe" body="#9FC8E8" rim={RED} flip t={t} id="c09pat19" pose={walking ? 'walk' : 'cheer'} />
      {fq.o > 0 && (
        <g transform={`translate(${FX + jx} ${FY}) scale(${fq.s})`} opacity={fq.o * (gl > 0 && fr % 2 ? 0.6 : 1)}>
          <rect x={-FW / 2 - 18} y={-FH / 2 - 18} width={FW + 36} height={FH + 36} rx={24} fill={GOLD} opacity={0.35} filter="blur(14px)" />
          <rect x={-FW / 2 - 12} y={-FH / 2 - 12} width={FW + 24} height={FH + 24} rx={20} fill={GOLD} stroke={OUT} strokeWidth={8} />
          <defs><clipPath id="c09photoC"><rect x={-FW / 2} y={-FH / 2} width={FW} height={FH} rx={12} /></clipPath></defs>
          <g clipPath="url(#c09photoC)">
            <rect x={-FW / 2} y={-FH / 2} width={FW} height={FH} fill="#2A4FA8" />
            <circle cx={0} cy={-20} r={120} fill={ICE} opacity={0.35} filter="blur(20px)" />
            <Friends t={t} />
            {gl > 0 && Array.from({length: 5}, (_, i) => (
              <rect key={i} x={-FW / 2 + (rand(fr + i * 3) - 0.5) * 40} y={-FH / 2 + rand(fr * 13 + i) * FH} width={FW} height={8 + rand(fr * 7 + i) * 26} fill={i % 2 ? '#3FE7FF' : '#FF2E5A'} opacity={0.5 * gl} />
            ))}
          </g>
          {crack > 0 && <polyline points={`-60,${-FH / 2} -20,-40 -50,10 10,60 -10,${FH / 2}`} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinejoin="round" opacity={crack} pathLength={1} strokeDasharray={`${crack} 1`} />}
          <path d={`M-30 ${FH / 2 + 12} L0 ${FH / 2 + 60} L30 ${FH / 2 + 12}`} fill={GOLD} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
        </g>
      )}
    </g>
  );
};

// ─────────────────────────────── S20 · 568.75 · «تخيل تعيش كل يوم… وانت متأكد إنك عشته قبل» — back to the board
const BP = {...BOARD, t: 0, id: 'c09b20'} as BrainBoardProps;
const [S8X, S8Y] = socketXY(8, BP);
const HOVER = {x: lerp(S8X, BP.x ?? 960, 0.4), y: S8Y - 40};
const BOARD20 = {...BOARD, items: BOARD.items.map((it) => (it.n === 8 ? {...it, from: {x: HOVER.x, y: HOVER.y}} : it))} as Omit<BrainBoardProps, 't' | 'id'>;
const HG = artFile('golden-hourglass');
const HG_AR = ART['golden-hourglass']?.ar ?? 0.7;
export const S20: React.FC<{t: number}> = ({t}) => {
  const P = {...BOARD20, t, id: 'c09b20'} as BrainBoardProps;
  const handoff = T.snap - 0.55;
  const [fx, fy] = move(t, T.hg, [BP.x ?? 960, BP.y ?? 470], [HOVER.x, HOVER.y], 0.3);
  const q = pop(t, T.hg);
  const flipRot = [T.f1, T.f2].reduce((a, f) => a + 180 * ease.inOut(clamp01((t - f) / 0.35)), 0);
  const h = 190, w = h * HG_AR;
  sfx('swish', 'c09-f1', t, T.f1, fx);
  sfx('swish', 'c09-f2', t, T.f2, fx);
  return (
    <g transform={brainCamT(t, P)}>
      <NightSky t={t} id="c09b20-sky" />
      <GridFloor id="c09b20-floor" t={t} wide />
      <BrainBoard {...P} />
      {t >= T.hg && t < handoff && (
        <g transform={`translate(${fx} ${fy}) scale(${q.s}) rotate(${flipRot})`} opacity={q.o}>
          <circle r={130} fill={GOLD} opacity={0.25} filter="blur(20px)" />
          <Loop x={0} y={0} r={115} rot={-t * 120} o={0.8} c={ICE} />
          {HG ? <image href={HG} x={-w / 2} y={-h / 2} width={w} height={h} preserveAspectRatio="xMidYMid meet" />
            : <path d={`M${-w / 2} ${-h / 2} H${w / 2} L0 0 L${w / 2} ${h / 2} H${-w / 2} L0 0 Z`} fill={GOLD} stroke={OUT} strokeWidth={8} />}
        </g>
      )}
    </g>
  );
};
