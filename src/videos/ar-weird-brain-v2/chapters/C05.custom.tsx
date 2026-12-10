// Custom shots for C05 «الاهتزاز الوهمي» (builder-owned, AZTIKA, SHAPE: PUNCH). Each: export const S<n>: React.FC<{t: number}>
// returning the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins and pins the host).
// ONE image threaded through: from the first buzz a gold-rim HEAD-WINDOW over YOU shows a dark guard silhouette whose siren
// blinks — the culprit before the explanation. Two BUILT worlds (the night LIBRARY, code-built: shelves of books, reading
// tables, banker's lamps, readers — and the GUARD GATE in the mind) + a code-built night HOSPITAL corridor. No plates.
import React from 'react';
import {clamp01, countCurve, ease, flyOut, lerp, phaseOf, popRef, pressIn, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {NPill, NightSky, RevealRing, Sparkle, WordPop, textWidth} from '../../../kit/night';
import type {PopWord} from '../../../kit/night';
import {Bokeh, Bubble, CountNumber, Mark, Rays} from '../../../kit/night-fx';
import {StoryPerson} from '../../../kit/night-worlds';
import type {StoryRole} from '../../../kit/night-worlds';
import {StrikeSwap} from '../../../kit/night-story';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {ArtIcon, BoardStage, CHIP_ICONS, HeadPortal, MindWorld, SignalGate, YouPerson, portalT} from '../shared';
import type {BrainBoardProps, GateItem, YouPose} from '../shared';
import {artFile} from '../shared/util';
import boardJson from '../../../../videos/ar-weird-brain-v2/board.json';
import artJson from '../../../../public/ar-weird-brain-v2/art.json';

const BOARD = boardJson as unknown as Omit<BrainBoardProps, 't' | 'id'>;
const ART = artJson as unknown as Record<string, {ar?: number}>;

const T = {
  s1: 217.26, // «الاهتزاز» (title, board socket 4)
  wahmi: 218.4, // «الوهمي»
  titleOut: 218.92,
  s2: 219.1, // «جالس» — the library
  yadak: 219.6, // «ويدك»
  fajah: 220.45, // «فجأة تروح لجيبك»
  ihtaz: 221.6, // «الجوال اهتز»
  jump: 221.72, // the guard in the head-window jumps
  buzz2: 222.3,
  s3: 222.85, // «تطلعه» — over the shoulder
  lashi: 223.45, // «ولا شي»
  msg: 224.75, // «رسالة» (real word ≈ 224.9) — ✖ 1
  notif: 225.45, // «إشعار» (real word ≈ 225.6) — ✖ 2
  ahad: 226.35, // «أحد» (real word ≈ 226.5) — ✖ 3
  s4: 227.1, // «وأحياناً» — another night
  page: 227.2,
  slap: 227.75, // «تكتشف»
  jawal: 228.25, // «إن الجوال»
  table: 229.4, // «على الطاولة»
  janbak: 229.85, // «جنبك»
  s5: 230.3, // «باحثة» — the reading hall
  drouinIn: 230.4,
  drouin: 231.25, // «ميشيل دروين»
  saalat: 232.1, // «سألت»
  n290: 232.75, // «290»
  students: 233.4, // «طالب جامعي»
  s6: 234.75, // the lecture tiers
  n89: 234.8, // «و89%»
  qalu: 236.75, // «قالوا»
  hassu: 237.45, // «حسوا بالاهتزاز»
  s7: 239.0, // «والطبيب» — the hospital
  rothIn: 239.05,
  roth: 239.85, // «مايكل روثبرغ»
  daras: 241.15, // «درس الظاهرة»
  staff: 242.0, // «طاقم طبي»
  latsam: 243.3, // «لا تسميها»
  strike: 244.1, // «متلازمة»
  s8: 245.0, // «سمّها باسمها الحقيقي»
  halwasa: 246.3, // «هلوسة لمسية»
  mukhak: 247.7, // «يعني مخك»
  hass: 248.7, // «حس بشي»
  mumawjud: 249.3, // «مو موجود»
  s9: 249.85, // «التفسير»
  rim: 250.0,
  dive: 250.6, // «الأشهر»
  yursil: 251.7, // «يرسل لمخك»
  s10: 252.55,
  alaf: 252.6, // «آلاف»
  thawb: 255.05, // «احتكاك الثوب»
  adala: 256.35, // «عضلة تنقبض»
  hakka: 257.6, // «حكّة بسيطة»
  s11: 258.5,
  zbala: 259.65, // «يرميها في الزبالة»
  yataallam: 260.9, // «يتعلم»
  muhimma: 262.8, // «رسالة مهمة»
  s12: 263.6, // «يتحول لحارس»
  mutawattir: 265.05, // «أمن متوتر»
  haraka: 265.9, // «أي حركة صغيرة»
  alarm: 267.65, // «يعلنها إنذار»
  s13: 268.6, // «بدل ما يفوّت»
  yfawwit: 269.5, // «رسالة»
  yakhtari: 270.15, // «يفضّل يخترع»
  wahda: 271.2, // «وحدة»
  s14: 271.55, // reverse portal «يعني الجوال»
  jawal2: 271.7,
  waqtak: 273.25, // «ياخذ وقتك»
  yhalwis: 274.05, // «صار يهلوس»
  scratch: 274.7, // «داخل»
  s15: 275.2, // the board
};

const BLUE = '#5AA8FF';
const GOLD = '#FCC018';
const RED = '#FF3B4E';
const OUT = '#14101C';
const CYANRIM = '#7FD8FF';
const AMBER = '#FFC46A';

// ─────────────────────────────── local helpers
const pop = (t: number, at: number) => (t < at ? {s: 0, o: 0} : popRef(clamp01((t - at) / 0.3)));
/** WordPop centred on cx (Arabic: right edge from the real word widths + WordPop's gaps) */
const Centered: React.FC<{t: number; id: string; words: PopWord[]; y: number; size: number; cx?: number}> = ({t, id, words, y, size, cx = 960}) => {
  const ws = words.map((w) => textWidth(w.w, size));
  let total = 0;
  ws.forEach((w, i) => { total += w + (i < ws.length - 1 ? Math.max(size * 0.2, 0.085 * (w + ws[i + 1])) : 0); });
  return <WordPop t={t} id={id} words={words} y={y} size={size} right={cx + total / 2} />;
};
/** scale-around-a-point camera: world (cx, cy) lands on screen (960, 540) at zoom z */
const camT = (cx: number, cy: number, z: number) => `translate(960 540) scale(${z}) translate(${-cx} ${-cy})`;
/** eased camera keys [time, cx, cy, z] */
const camKeys = (t: number, K: [number, number, number, number][]): [number, number, number] => {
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
/** Flow art by name, bottom-centred at (x, y) with height h — or the code fallback while the file is not there yet */
const ArtOr: React.FC<{name: string; x: number; y: number; h: number; ar?: number; children: React.ReactNode}> = ({name, x, y, h, ar, children}) => {
  const f = artFile(name);
  if (!f) return <>{children}</>;
  const a = ART[name]?.ar ?? ar ?? 1;
  return <image href={f} x={x - (h * a) / 2} y={y - h} width={h * a} height={h} preserveAspectRatio="xMidYMid meet" />;
};

/** blue vibration arcs around a point (a phone buzzing); p 0..1 strength */
const Buzz: React.FC<{t: number; x: number; y: number; r?: number; p: number; color?: string}> = ({t, x, y, r = 40, p, color = BLUE}) => {
  if (p <= 0) return null;
  const j = Math.sin(t * 60) * 3 * p;
  return (
    <g transform={`translate(${x + j} ${y})`} opacity={p}>
      {[1, 2].map((k) => (
        <g key={k} opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 14 + k))}>
          <path d={`M${-r - k * 18} ${-r * 0.6} Q${-r - k * 30} 0 ${-r - k * 18} ${r * 0.6}`} fill="none" stroke={color} strokeWidth={8} strokeLinecap="round" />
          <path d={`M${r + k * 18} ${-r * 0.6} Q${r + k * 30} 0 ${r + k * 18} ${r * 0.6}`} fill="none" stroke={color} strokeWidth={8} strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
};
/** expanding rings (a ripple) from (x, y), started at `at` */
const Ripple: React.FC<{t: number; at: number; x: number; y: number; r?: number; color?: string; n?: number; sy?: number}> = ({t, at, x, y, r = 120, color = BLUE, n = 3, sy = 1}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const u = clamp01((t - at - i * 0.16) / 0.7);
      if (u <= 0 || u >= 1) return null;
      return <ellipse key={i} cx={x} cy={y} rx={r * ease.out(u)} ry={r * sy * ease.out(u)} fill="none" stroke={color} strokeWidth={10 * (1 - u) + 2} opacity={1 - u} />;
    })}
  </g>
);
/** a small phone glyph (dark glass + blue screen) — for hips (h = height) */
const MiniPhone: React.FC<{x: number; y: number; h: number; rot?: number; glow?: number}> = ({x, y, h, rot = 0, glow = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    {glow > 0 && <rect x={-h * 0.4} y={-h * 0.62} width={h * 0.8} height={h * 1.24} rx={h * 0.16} fill={BLUE} opacity={0.45 * glow} filter="blur(10px)" />}
    <rect x={-h * 0.27} y={-h / 2} width={h * 0.54} height={h} rx={h * 0.1} fill="#1A1838" stroke={OUT} strokeWidth={Math.max(3, h * 0.06)} />
    <rect x={-h * 0.21} y={-h * 0.42} width={h * 0.42} height={h * 0.82} rx={h * 0.06} fill={glow > 0 ? '#3A7AD8' : '#20305A'} />
    <rect x={-h * 0.16} y={-h * 0.38} width={h * 0.08} height={h * 0.3} rx={h * 0.04} fill="#FFFFFF" opacity={0.3} />
  </g>
);
/** the smartphone lying flat on a table (art when present), centred at (x, y), length h */
const TablePhone: React.FC<{t: number; x: number; y: number; h: number; glow?: number}> = ({x, y, h, glow = 0}) => (
  <g>
    <ellipse cx={x} cy={y + h * 0.12} rx={h * 0.62} ry={h * 0.12} fill="#000" opacity={0.35} />
    {glow > 0 && <ellipse cx={x} cy={y} rx={h * 0.75} ry={h * 0.22} fill={BLUE} opacity={0.4 * glow} filter="blur(12px)" />}
    <g transform={`translate(${x} ${y}) scale(1 0.5) rotate(-78)`}>
      {artFile('smartphone') ? <ArtIcon name="smartphone" s={h} /> : <MiniPhone x={0} y={0} h={h} glow={glow} />}
    </g>
  </g>
);
/** a thought cloud with a dotted tail toward (tx, ty) */
const ThoughtCloud: React.FC<{x: number; y: number; w: number; h: number; tx: number; ty: number; p: number; children?: React.ReactNode; id: string}> = ({x, y, w, h, tx, ty, p, children, id}) => {
  if (p <= 0) return null;
  const q = popRef(p);
  const g = uid('c05th', id);
  const puffs: [number, number, number][] = [];
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    puffs.push([Math.cos(a) * w * 0.4, Math.sin(a) * h * 0.38, Math.min(w, h) * 0.24]);
  }
  const dots = [0.25, 0.5, 0.75].map((k, i) => [lerp(tx, x, k * 0.7), lerp(ty, y, k * 0.7), 10 + i * 7] as const);
  return (
    <g opacity={q.o}>
      {dots.map(([dx, dy, r], i) => <circle key={i} cx={dx} cy={dy} r={r * q.s} fill="#FFFFFF" stroke={OUT} strokeWidth={5} />)}
      <g transform={`translate(${x} ${y}) scale(${q.s})`}>
        <defs><clipPath id={`${g}c`}><ellipse cx={0} cy={0} rx={w * 0.47} ry={h * 0.45} /></clipPath></defs>
        {puffs.map(([px, py, r], i) => <circle key={'o' + i} cx={px} cy={py} r={r} fill="#FFFFFF" stroke={OUT} strokeWidth={10} />)}
        <ellipse cx={0} cy={0} rx={w * 0.43} ry={h * 0.4} fill="#FFFFFF" />
        {puffs.map(([px, py, r], i) => <circle key={'f' + i} cx={px} cy={py} r={r - 5} fill="#FFFFFF" />)}
        <g clipPath={`url(#${g}c)`}>{children}</g>
      </g>
    </g>
  );
};
/** gold envelope (a real message) */
const Envelope: React.FC<{x: number; y: number; w: number; rot?: number}> = ({x, y, w, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-w / 2 - 10} y={-w * 0.35 - 10} width={w + 20} height={w * 0.7 + 20} rx={18} fill={GOLD} opacity={0.4} filter="blur(10px)" />
    <rect x={-w / 2} y={-w * 0.33} width={w} height={w * 0.66} rx={w * 0.07} fill="#FFD84A" stroke={OUT} strokeWidth={Math.max(4, w * 0.05)} />
    <path d={`M${-w / 2 + 6} ${-w * 0.3} L0 ${w * 0.05} L${w / 2 - 6} ${-w * 0.3}`} fill="none" stroke={OUT} strokeWidth={Math.max(4, w * 0.05)} strokeLinejoin="round" />
  </g>
);
/** a big glowing signal chip (same look as SignalGate's) with a CHIP_ICONS glyph */
const BigChip: React.FC<{r: number; color: string; glyph: string}> = ({r, color, glyph}) => (
  <g>
    <circle r={r * 1.7} fill={color} opacity={0.3} filter="blur(14px)" />
    <circle r={r} fill="#0E1638" stroke={color} strokeWidth={r * 0.14} />
    <circle r={r * 1.08} fill="none" stroke={OUT} strokeWidth={r * 0.07} />
    {CHIP_ICONS[glyph](r * 1.25)}
  </g>
);
/** the siren blink pattern: two short red flashes from `at` */
const blinkOn = (t: number, ats: number[]) => ats.some((a) => (t >= a && t < a + 0.13) || (t >= a + 0.26 && t < a + 0.39));

/** THE HEAD-WINDOW — the chapter's thread: a gold-rim round window (a thought bubble with two dots toward the head) that
 *  shows, inside, a blue mind with the dark SILHOUETTE of a security guard slumped on a stool by a small gate. `jumpAt`:
 *  he jumps up; `blinks`: the tiny siren on the gate flashes red twice; `glow` brightens the rim (before the dive). */
const HeadWindow: React.FC<{t: number; id: string; x: number; y: number; r: number; tx: number; ty: number; p: number; jumpAt?: number; blinks?: number[]; glow?: number}> = ({
  t, id, x, y, r, tx, ty, p, jumpAt, blinks = [], glow = 0,
}) => {
  if (p <= 0) return null;
  const q = p >= 1 ? {s: 1, o: 1} : popRef(p);
  const g = uid('c05hw', id);
  const k = r / 110;
  const awake = jumpAt !== undefined && t >= jumpAt;
  const hop = awake ? Math.sin(clamp01((t - (jumpAt as number)) / 0.35) * Math.PI) : 0;
  const siren = blinkOn(t, blinks);
  blinks.forEach((b, i) => cueSfx('blip', `c05-hw-${id}-${i}`, t >= b && t < b + 0.2, x, {at: b, hit: 0.02}));
  return (
    <g opacity={q.o}>
      {[0.3, 0.6].map((u, i) => (
        <circle key={i} cx={lerp(tx, x, u)} cy={lerp(ty, y, u)} r={(8 + i * 7) * k * q.s} fill="#1A1440" stroke={GOLD} strokeWidth={4 * k} />
      ))}
      <g transform={`translate(${x} ${y}) scale(${q.s * k})`}>
        <defs>
          <clipPath id={`${g}c`}><circle r={110} /></clipPath>
          <radialGradient id={`${g}bg`} cx="0.5" cy="0.45" r="0.6">
            <stop offset="0" stopColor="#4A8AE8" />
            <stop offset="1" stopColor="#1A3C8A" />
          </radialGradient>
          <filter id={`${g}sil`}><feColorMatrix type="matrix" values="0 0 0 0 0.02  0 0 0 0 0.02  0 0 0 0 0.06  0 0 0 1 0" /></filter>
        </defs>
        <circle r={128 + 10 * glow} fill={GOLD} opacity={0.3 + 0.4 * glow} filter="blur(12px)" />
        <circle r={110} fill={`url(#${g}bg)`} />
        <g clipPath={`url(#${g}c)`}>
          {/* a few neurons */}
          {[[-70, -60], [60, -75], [85, 10], [-90, 30], [10, -95]].map(([nx, ny], i) => (
            <g key={i} opacity={0.6 + 0.3 * Math.sin(t * 2 + i)}>
              <line x1={nx} y1={ny} x2={nx * 0.4} y2={ny * 0.2} stroke="#7FB8FF" strokeWidth={3} opacity={0.5} />
              <circle cx={nx} cy={ny} r={6} fill="#9FD0FF" />
            </g>
          ))}
          <rect x={-110} y={78} width={220} height={40} fill="#0A1230" />
          {/* the small gate (left) */}
          <g>
            <rect x={-78} y={-10} width={12} height={90} rx={4} fill="#3A5AA8" stroke={OUT} strokeWidth={4} />
            <rect x={-28} y={-10} width={12} height={90} rx={4} fill="#3A5AA8" stroke={OUT} strokeWidth={4} />
            <path d="M-80 -8 Q-47 -40 -14 -8" fill="none" stroke="#3A5AA8" strokeWidth={8} strokeLinecap="round" />
            {siren && <circle cx={-47} cy={-38} r={26} fill={RED} opacity={0.55} filter="blur(6px)" />}
            <path d="M-58 -30 Q-58 -46 -47 -46 Q-36 -46 -36 -30 Z" fill={siren ? RED : '#5A2A3A'} stroke={OUT} strokeWidth={4} />
          </g>
          {/* the stool */}
          <rect x={12} y={44} width={60} height={10} rx={5} fill="#2A2A48" stroke={OUT} strokeWidth={3} />
          <line x1={20} y1={54} x2={16} y2={80} stroke="#2A2A48" strokeWidth={6} />
          <line x1={64} y1={54} x2={68} y2={80} stroke="#2A2A48" strokeWidth={6} />
          {/* the guard — a dark silhouette */}
          <g filter={`url(#${g}sil)`}>
            <g transform={awake ? `translate(0 ${-26 * hop})` : `translate(0 24) rotate(9 42 80) scale(1 0.9)`}>
              <StoryPerson x={42} y={80} s={0.3} role="police" flip t={t} id={`${id}-guard`} pose={awake ? 'shock' : 'idle'} rim="#0A0F25" />
            </g>
          </g>
          {!awake && [0, 1].map((i) => {
            const u = ((t * 0.6 + i * 0.5) % 1);
            return <circle key={i} cx={66 + u * 20} cy={-10 - u * 40} r={3 + u * 5} fill="none" stroke="#9FD0FF" strokeWidth={2.5} opacity={0.7 * Math.sin(u * Math.PI)} />;
          })}
          {awake && hop > 0 && [0, 1, 2].map((i) => (
            <path key={i} d={`M${30 + i * 16} ${-52 - hop * 12} l${-4 + i * 4} -14`} stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={hop} />
          ))}
        </g>
        <circle r={110} fill="none" stroke={OUT} strokeWidth={16} />
        <circle r={110} fill="none" stroke={GOLD} strokeWidth={9} />
        <path d="M-70 -78 A110 110 0 0 1 20 -108" fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.5} />
      </g>
    </g>
  );
};

// ─────────────────────────────── S1 · 217.26 · «الاهتزاز الوهمي» — the board, socket 4 lights blue
export const S1: React.FC<{t: number}> = ({t}) => {
  const fo = flyOut(t, T.titleOut, 0, 1);
  return (
    <BoardStage t={t} id="c05b1" board={BOARD}>
      <g transform={`translate(${fo.dx} ${fo.dy})`} opacity={fo.o}>
        <Centered t={t} id="c05t1" y={950} size={120} words={[{w: 'الاهتزاز', at: T.s1}, {w: 'الوهمي', at: T.wahmi, tone: 'gold'}]} />
      </g>
    </BoardStage>
  );
};

// ─────────────────────────────── THE NIGHT LIBRARY (built) — world coords, one set for S2–S5
const WALLF = 760; // where the shelf wall meets the floor
const YOU = {x: 760, y: 1000, s: 1.2};
const TOP = YOU.y - 190 * YOU.s; // the main reading table's top
const POCKET: [number, number] = [YOU.x + 48 * YOU.s, YOU.y - 104 * YOU.s];
const HEAD: [number, number] = [YOU.x + 4, YOU.y - 330 * YOU.s];
const WIN = {x: 1000, y: 430, r: 125};
const PHONE_T: [number, number] = [1290, TOP - 8];
const SPINES = ['#B23A48', '#2F6FD0', '#2F8F5A', '#C9963C', '#6A4AB0', '#D86A3A', '#1F7F8C', '#8A2E4A', '#3E5A9A'];
/** the shelf wall's books, precomputed (deterministic) */
const BOOKS: {x: number; y: number; w: number; h: number; c: string; lean: number}[] = (() => {
  const out: {x: number; y: number; w: number; h: number; c: string; lean: number}[] = [];
  for (let b = 0; b < 11; b++) {
    const bx = -620 + b * 320;
    for (let sh = 0; sh < 5; sh++) {
      const base = 236 + sh * 124;
      let x = bx + 14;
      let i = 0;
      while (x < bx + 280) {
        const sd = b * 97 + sh * 31 + i * 7;
        const w = 18 + Math.floor(rand(sd) * 18);
        const h = 70 + Math.floor(rand(sd + 3) * 34);
        if (x + w > bx + 286) break;
        const lean = rand(sd + 5) > 0.93 ? 12 : 0;
        out.push({x, y: base, w, h, c: SPINES[Math.floor(rand(sd + 1) * SPINES.length)], lean});
        x += w + (lean ? 12 : 2);
        i++;
      }
    }
  }
  return out;
})();

/** a green banker's desk lamp (desk-lamp art when it lands), bottom-centred at (x, y), height h, with its light pool */
const DeskLamp: React.FC<{t: number; x: number; y: number; h: number; warm?: number}> = ({t, x, y, h, warm = 0}) => {
  const fl = 0.92 + 0.08 * Math.sin(t * 3.1 + phaseOf(`lamp${Math.round(x)}`));
  return (
    <g>
      <path d={`M${x - h * 0.34} ${y - h * 0.62} L${x + h * 0.34} ${y - h * 0.62} L${x + h * 1.25} ${y + 4} L${x - h * 1.25} ${y + 4} Z`} fill="#FFE2A6" opacity={(0.1 + 0.04 * warm) * fl} />
      <ellipse cx={x} cy={y + 2} rx={h * 1.3} ry={h * 0.14} fill="#B8E07A" opacity={(0.35 + 0.1 * warm) * fl} filter="blur(8px)" />
      <ArtOr name="desk-lamp" x={x} y={y} h={h} ar={0.8}>
        <g>
          <ellipse cx={x} cy={y - 6} rx={h * 0.26} ry={h * 0.06} fill="#8A6A2A" stroke={OUT} strokeWidth={6} />
          <rect x={x - h * 0.035} y={y - h * 0.62} width={h * 0.07} height={h * 0.56} fill="#B08A3A" stroke={OUT} strokeWidth={5} />
          <path d={`M${x - h * 0.4} ${y - h * 0.6} Q${x - h * 0.4} ${y - h * 0.86} ${x} ${y - h * 0.88} Q${x + h * 0.4} ${y - h * 0.86} ${x + h * 0.4} ${y - h * 0.6} Z`} fill="#1F7A4E" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
          <path d={`M${x - h * 0.3} ${y - h * 0.8} Q${x} ${y - h * 0.86} ${x + h * 0.22} ${y - h * 0.82}`} fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.35} />
          <ellipse cx={x} cy={y - h * 0.6} rx={h * 0.36} ry={h * 0.05} fill="#FFF3C8" opacity={fl} />
        </g>
      </ArtOr>
    </g>
  );
};
/** a stack of books (book-stack art when it lands), bottom-centred */
const BookStack: React.FC<{x: number; y: number; h: number}> = ({x, y, h}) => (
  <ArtOr name="book-stack" x={x} y={y} h={h} ar={1.1}>
    <g>
      {[['#B23A48', 170, -6], ['#2F6FD0', 150, 8], ['#C9963C', 160, -4], ['#2F8F5A', 130, 10]].map(([c, w, dx], i) => {
        const bh = h / 4;
        const by = y - bh * (i + 1);
        return (
          <g key={i}>
            <rect x={x - (w as number) / 2 + (dx as number)} y={by} width={w as number} height={bh} rx={6} fill={c as string} stroke={OUT} strokeWidth={6} />
            <rect x={x - (w as number) / 2 + (dx as number) + 10} y={by + bh * 0.3} width={(w as number) - 26} height={bh * 0.3} fill="#F4EAD0" opacity={0.85} />
          </g>
        );
      })}
    </g>
  </ArtOr>
);
/** a long library table seen from the side (top at y, legs to fy) */
const LongTable: React.FC<{x0: number; x1: number; y: number; fy: number; s?: number}> = ({x0, x1, y, fy, s = 1}) => (
  <g>
    <rect x={x0 + 30 * s} y={y} width={22 * s} height={fy - y} fill="#3A2214" stroke={OUT} strokeWidth={5 * s} />
    <rect x={x1 - 52 * s} y={y} width={22 * s} height={fy - y} fill="#3A2214" stroke={OUT} strokeWidth={5 * s} />
    <rect x={x0} y={y + 18 * s} width={x1 - x0} height={40 * s} fill="#4A2C18" stroke={OUT} strokeWidth={6 * s} />
    <rect x={x0 - 12 * s} y={y} width={x1 - x0 + 24 * s} height={24 * s} rx={8 * s} fill="#7A4A2A" stroke={OUT} strokeWidth={7 * s} />
    <rect x={x0} y={y + 4 * s} width={x1 - x0} height={6 * s} fill="#FFFFFF" opacity={0.15} />
  </g>
);
/** a row of readers behind a long table (heads + shoulders over its edge) */
const ReaderRow: React.FC<{t: number; id: string; xs: number[]; fy: number; s: number; turnAt?: number; dim?: number}> = ({t, id, xs, fy, s, turnAt, dim = 0.85}) => {
  const roles: StoryRole[] = ['student', 'woman', 'man', 'student', 'arabWoman' as StoryRole, 'man', 'woman'];
  const top = fy - 175 * s;
  return (
    <g>
      <g opacity={dim}>
        {xs.map((x, i) => {
          const turned = turnAt !== undefined && t >= turnAt + i * 0.05 && i % 3 !== 1;
          return <StoryPerson key={i} x={x} y={fy} s={s} role={roles[i % roles.length]} rim={CYANRIM} t={t + i * 0.7} id={`${id}-${i}`} flip={turned ? false : i % 2 === 0} prop={i % 3 === 0 ? 'book' : i % 3 === 2 ? 'laptop' : undefined} pose={i % 3 === 1 ? 'think' : 'hold'} />;
        })}
      </g>
      <LongTable x0={xs[0] - 160 * s} x1={xs[xs.length - 1] + 160 * s} y={top} fy={fy + 4} s={s * 1.6} />
      {xs.filter((_, i) => i % 3 === 1).map((x, i) => (
        <g key={'l' + i}>
          <ellipse cx={x + 70 * s} cy={top} rx={120 * s} ry={14 * s} fill={AMBER} opacity={0.35} filter="blur(6px)" />
          <path d={`M${x + 40 * s} ${top} Q${x + 40 * s} ${top - 60 * s} ${x + 70 * s} ${top - 62 * s} Q${x + 100 * s} ${top - 60 * s} ${x + 100 * s} ${top} Z`} fill="#1F7A4E" stroke={OUT} strokeWidth={4} opacity={0.9} />
        </g>
      ))}
    </g>
  );
};

/** the library set: shelf wall, the high window strip (moon), ladder, floor */
const LibrarySet: React.FC<{t: number; id: string; night2?: boolean}> = ({t, id, night2}) => {
  const g = uid('c05lib', id);
  const moonX = night2 ? moveTo(t, T.s4, 760, 1180, 3.2, ease.inOut) : 1240;
  return (
    <g>
      <defs>
        <linearGradient id={`${g}w`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1C1230" />
          <stop offset="1" stopColor="#3A2218" />
        </linearGradient>
        <linearGradient id={`${g}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0E0A2E" />
          <stop offset="1" stopColor="#2E2466" />
        </linearGradient>
        <clipPath id={`${g}wc`}><rect x={560} y={18} width={840} height={78} rx={10} /></clipPath>
      </defs>
      <rect x={-800} y={-600} width={3600} height={WALLF + 600} fill={`url(#${g}w)`} />
      {/* the high window strip */}
      <g clipPath={`url(#${g}wc)`}>
        <rect x={560} y={18} width={840} height={78} fill={`url(#${g}sky)`} />
        {Array.from({length: 14}, (_, i) => <circle key={i} cx={580 + rand(i * 7 + 1) * 800} cy={30 + rand(i * 7 + 2) * 56} r={2 + rand(i) * 2} fill="#FFFFFF" opacity={0.4 + 0.4 * Math.sin(t * 2 + i)} />)}
        <circle cx={moonX} cy={56} r={26} fill="#FFF3C8" />
        <circle cx={moonX + 12} cy={50} r={22} fill="#1A1448" opacity={0.85} />
      </g>
      <rect x={560} y={18} width={840} height={78} rx={10} fill="none" stroke="#1A0E08" strokeWidth={12} />
      {[770, 980, 1190].map((x) => <line key={x} x1={x} y1={18} x2={x} y2={96} stroke="#1A0E08" strokeWidth={8} />)}
      {/* the shelf bays */}
      {Array.from({length: 11}, (_, b) => {
        const bx = -620 + b * 320;
        return (
          <g key={b}>
            <rect x={bx} y={110} width={300} height={WALLF - 110} fill="#1A0F0A" stroke={OUT} strokeWidth={8} />
            <rect x={bx} y={104} width={300} height={22} fill="#5A3420" stroke={OUT} strokeWidth={6} />
            {[0, 1, 2, 3, 4].map((sh) => (
              <g key={sh}>
                <rect x={bx + 4} y={236 + sh * 124} width={292} height={14} fill="#5A3420" stroke={OUT} strokeWidth={4} />
                <line x1={bx + 6} y1={238 + sh * 124} x2={bx + 294} y2={238 + sh * 124} stroke={AMBER} strokeWidth={3} opacity={0.35} />
              </g>
            ))}
          </g>
        );
      })}
      {BOOKS.map((bk, i) => (
        <g key={i} transform={bk.lean ? `rotate(${bk.lean} ${bk.x} ${bk.y})` : undefined}>
          <rect x={bk.x} y={bk.y - bk.h} width={bk.w} height={bk.h} rx={3} fill={bk.c} stroke={OUT} strokeWidth={3} />
          <rect x={bk.x + 3} y={bk.y - bk.h * 0.78} width={bk.w - 6} height={6} fill="#F4D58A" opacity={0.55} />
        </g>
      ))}
      <rect x={-800} y={100} width={3600} height={WALLF - 100} fill="#1A0A40" opacity={night2 ? 0.4 : 0.46} />
      {/* rolling ladder */}
      <g>
        <line x1={1930} y1={WALLF + 10} x2={2010} y2={120} stroke="#6A4028" strokeWidth={14} strokeLinecap="round" />
        <line x1={2030} y1={WALLF + 10} x2={2110} y2={120} stroke="#6A4028" strokeWidth={14} strokeLinecap="round" />
        {Array.from({length: 8}, (_, i) => {
          const u = (i + 0.5) / 8;
          return <line key={i} x1={lerp(1930, 2010, u)} y1={lerp(WALLF, 120, u)} x2={lerp(2030, 2110, u)} y2={lerp(WALLF, 120, u)} stroke="#8A5A34" strokeWidth={9} />;
        })}
      </g>
      {/* floor */}
      <rect x={-800} y={WALLF} width={3600} height={900} fill="#22130C" />
      {Array.from({length: 22}, (_, i) => <line key={i} x1={-760 + i * 170} y1={WALLF} x2={-1000 + i * 190} y2={1600} stroke="#140A06" strokeWidth={4} opacity={0.7} />)}
      <line x1={-800} y1={WALLF} x2={2800} y2={WALLF} stroke="#120806" strokeWidth={8} />
      {/* warm dust motes */}
      {Array.from({length: 16}, (_, i) => {
        const u = (t * 0.03 + rand(i * 5)) % 1;
        return <circle key={i} cx={200 + rand(i * 5 + 1) * 1600} cy={700 - u * 600} r={2.5} fill="#FFE2A6" opacity={0.5 * Math.sin(u * Math.PI)} />;
      })}
    </g>
  );
};

/** the library with YOU at the main table. day2 = another night (S4); hall = the full reading hall (S5) */
const Library: React.FC<{t: number; id: string; day2?: boolean; hall?: boolean; children?: React.ReactNode}> = ({t, id, day2, hall, children}) => {
  const poses: [number, YouPose][] = day2
    ? [[0, 'phone'], [T.slap - 0.05, 'hold'], [T.slap + 0.45, 'phone']]
    : [[0, 'phone'], [T.fajah - 0.05, 'hold']];
  const book = hall || (!day2 && t < T.fajah - 0.05) || (day2 && (t < T.slap - 0.05 || t >= T.slap + 0.45));
  const buzzP = !day2 && !hall
    ? clamp01((t - T.yadak) / 0.15) * (1 - clamp01((t - T.fajah) / 0.3)) * 0.5 + clamp01((t - T.ihtaz) / 0.12) * (1 - clamp01((t - T.s3) / 0.2))
    : 0;
  const puff = day2 && !hall ? clamp01((t - T.slap) / 0.6) : 0;
  const glance = day2 && !hall ? clamp01((t - (T.table - 0.15)) / 0.3) * (1 - clamp01((t - T.janbak) / 0.25)) : 0;
  const pageFlip = day2 && !hall ? clamp01((t - T.page) / 0.35) : 0;
  return (
    <g>
      <LibrarySet t={t} id={id} night2={day2} />
      {hall && <ReaderRow t={t} id={`${id}-ra`} xs={[-420, -190, 40, 270, 500, 730, 960, 1190, 1420, 1650, 1880, 2110, 2340]} fy={782} s={0.36} turnAt={T.saalat} dim={0.7} />}
      <ReaderRow t={t} id={`${id}-rb`} xs={hall ? [-300, -40, 220, 480, 1240, 1500, 1760, 2020] : [1240, 1500, 1760]} fy={836} s={0.5} turnAt={hall ? T.saalat + 0.1 : undefined} dim={hall ? 0.85 : 0.7} />
      {day2 && <rect x={-800} y={-600} width={3600} height={2400} fill="#FFB547" opacity={0.05} />}
      <YouPerson t={t} id={`${id}-you`} x={YOU.x} y={YOU.y} s={YOU.s} sit="chair" poses={poses} prop={book ? 'book' : undefined}
        glance={glance} facepalm={day2 && !hall && t >= T.janbak} />
      {pageFlip > 0 && pageFlip < 1 && (
        <path d={`M${YOU.x + 150} ${YOU.y - 250} q${30 - 60 * pageFlip} ${-40} ${-10 - 50 * pageFlip} ${-10}`} fill="#F4EAD0" stroke={OUT} strokeWidth={4} opacity={1 - pageFlip} />
      )}
      <LongTable x0={850} x1={2300} y={TOP} fy={YOU.y + 4} s={1} />
      {hall && [[1980, 'student'], [2200, 'woman']].map(([x, role], i) => (
        <g key={i} opacity={0.9}>
          <StoryPerson x={x as number} y={YOU.y} s={0.95} role={role as StoryRole} rim={CYANRIM} t={t + i} id={`${id}-front${i}`} flip pose="hold" prop="book" />
        </g>
      ))}
      <DeskLamp t={t} x={1070} y={TOP} h={220} warm={day2 ? 1 : 0} />
      <DeskLamp t={t} x={1720} y={TOP} h={220} warm={day2 ? 1 : 0} />
      <BookStack x={1500} y={TOP} h={150} />
      {day2 && !hall && <TablePhone t={t} x={PHONE_T[0]} y={PHONE_T[1]} h={150} glow={0.5 + 0.3 * Math.sin(t * 3)} />}
      {day2 && !hall && t >= T.table && <RevealRing t={t} at={T.table} x={PHONE_T[0]} y={PHONE_T[1]} r={130} color={GOLD} boom={false} />}
      <Buzz t={t} x={POCKET[0]} y={POCKET[1]} r={34} p={buzzP} />
      {!day2 && !hall && <Ripple t={t} at={T.ihtaz} x={POCKET[0]} y={POCKET[1]} r={140} />}
      {!day2 && !hall && <Ripple t={t} at={T.buzz2} x={POCKET[0]} y={POCKET[1]} r={120} n={2} />}
      {puff > 0 && puff < 1 && [0, 1, 2, 3].map((i) => (
        <circle key={i} cx={POCKET[0] + (i - 1.5) * 30 * (1 + puff)} cy={POCKET[1] - 20 - 50 * puff} r={14 + 16 * puff} fill="#E8E0D0" opacity={0.6 * (1 - puff)} />
      ))}
      {children}
    </g>
  );
};

// S2 · 219.10 · «جالس، ويدك فجأة تروح لجيبك… الجوال اهتز» — the library, the head-window pops on the buzz
export const S2: React.FC<{t: number}> = ({t}) => {
  const [cx, cy, z] = camKeys(t, [[T.s2 - 0.6, 920, 640, 1.16], [T.s3 + 0.2, 900, 620, 1.28]]);
  const wp = clamp01((t - (T.ihtaz - 0.05)) / 0.3);
  return (
    <g transform={camT(cx, cy, z)}>
      <Library t={t} id="c05lib2">
        <HeadWindow t={t} id="c05hw2" x={WIN.x} y={WIN.y} r={WIN.r} tx={HEAD[0] + 60} ty={HEAD[1] - 60} p={wp} jumpAt={T.jump} blinks={[T.jump + 0.08]} />
      </Library>
    </g>
  );
};

/** the phone close-up (screen space): empty glass, then ✖ message · ✖ bell · ✖ contact */
const BigPhone: React.FC<{t: number}> = ({t}) => {
  const u = ease.out(clamp01((t - (T.s3 - 0.12)) / 0.5));
  if (u <= 0) return null;
  const x = 1200, y = lerp(1500, 560, u), w = 390, h = 760;
  const wake = clamp01((t - T.lashi) / 0.25);
  const icons: [number, string][] = [[T.msg, 'msg'], [T.notif, 'bell'], [T.ahad, 'person']];
  // one dimming step per ✖ (eased, lands 0.15–0.5 s after the mark)
  const dimN = icons.reduce((a, [at]) => a + ease.inOut(clamp01((t - at - 0.15) / 0.35)), 0);
  return (
    <g transform={`translate(${x} ${y}) rotate(${4 * (1 - u)})`}>
      <rect x={-w / 2 - 30} y={-h / 2 - 30} width={w + 60} height={h + 60} rx={80} fill={BLUE} opacity={0.35} filter="blur(26px)" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={58} fill="#15142A" stroke={OUT} strokeWidth={12} />
      <rect x={-w / 2 + 22} y={-h / 2 + 22} width={w - 44} height={h - 44} rx={40} fill={wake > 0 ? '#1D4A9C' : '#070B1C'} />
      <rect x={-w / 2 + 22} y={-h / 2 + 22} width={w - 44} height={h - 44} rx={40} fill={BLUE} opacity={0.3 * wake * (1 - 0.3 * dimN)} />
      {/* the screen dims a step after each ✖ */}
      <rect x={-w / 2 + 22} y={-h / 2 + 22} width={w - 44} height={h - 44} rx={40} fill="#03040C" opacity={0.26 * dimN} />
      <rect x={-46} y={-h / 2 + 34} width={92} height={22} rx={11} fill="#05060F" />
      <path d={`M${-w / 2 + 50} ${-h / 2 + 120} L${-w / 2 + 120} ${-h / 2 + 60}`} stroke="#FFFFFF" strokeWidth={14} strokeLinecap="round" opacity={0.12} />
      {icons.map(([at, k], i) => {
        const q = pop(t, at - 0.32);
        if (q.o <= 0) return null;
        const iy = -230 + i * 230;
        const xk = t >= at ? pressIn((t - at) / 0.165) : {s: 1, o: 0};
        const grey = clamp01((t - at - 0.25) / 0.3);
        const col = grey > 0.5 ? '#6A6A82' : '#7FC4FF';
        // a small decaying shake as the ✖ lands
        const se = t - at;
        const sh = se > 0 && se < 0.4 ? Math.sin(se * 55) * 12 * (1 - se / 0.4) : 0;
        return (
          <g key={k} transform={`translate(${sh} ${iy}) scale(${1.18 * q.s})`} opacity={q.o}>
            <circle r={92} fill={col} opacity={0.18 * (1 - grey)} />
            <g opacity={1 - 0.45 * grey}>
              {k === 'msg' && <path d="M-62 -44 Q-62 -60 -46 -60 H46 Q62 -60 62 -44 V20 Q62 36 46 36 H-6 L-32 60 L-26 36 H-46 Q-62 36 -62 20 Z" fill={col} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />}
              {k === 'bell' && <g><path d="M-48 30 Q-44 -46 0 -54 Q44 -46 48 30 L62 46 H-62 Z" fill={col} stroke={OUT} strokeWidth={8} strokeLinejoin="round" /><circle cx={0} cy={60} r={14} fill={col} stroke={OUT} strokeWidth={6} /></g>}
              {k === 'person' && <g><circle cx={0} cy={-26} r={34} fill="#16121F" stroke={GOLD} strokeWidth={8} /><path d="M-60 58 Q-58 6 0 6 Q58 6 60 58 Z" fill={col} stroke={OUT} strokeWidth={8} strokeLinejoin="round" /></g>}
            </g>
            {xk.o > 0 && <g transform={`translate(78 -44) scale(${xk.s})`} opacity={xk.o}><Mark kind="cross" x={0} y={0} r={58} /></g>}
          </g>
        );
      })}
      {/* his thumb on the phone's edge */}
      <path d={`M${-w / 2 - 40} ${h / 2 - 40} Q${-w / 2 - 10} ${h / 2 - 150} ${-w / 2 + 40} ${h / 2 - 120} Q${-w / 2 + 50} ${h / 2 - 60} ${-w / 2 + 10} ${h / 2 + 40} Z`} fill="#16121F" stroke={GOLD} strokeWidth={6} />
    </g>
  );
};
/** his dark back-left shoulder + head in the foreground (over-the-shoulder) */
const Shoulder: React.FC<{t: number}> = ({t}) => {
  const b = Math.sin(t * 1.6) * 4;
  return (
    <g transform={`translate(0 ${b})`}>
      <path d="M-40 1120 Q-20 760 300 720 Q560 700 700 830 Q780 920 800 1120 Z" fill="#0C3A42" stroke={OUT} strokeWidth={14} />
      <path d="M-40 1120 Q-20 760 300 720 Q560 700 700 830 Q780 920 800 1120" fill="none" stroke={GOLD} strokeWidth={6} opacity={0.7} />
      <path d="M160 760 Q330 700 520 760" fill="none" stroke="#0A2A30" strokeWidth={18} strokeLinecap="round" />
      <circle cx={380} cy={500} r={215} fill="#16121F" stroke={OUT} strokeWidth={14} />
      <circle cx={380} cy={500} r={215} fill="none" stroke={GOLD} strokeWidth={7} opacity={0.8} />
      <path d="M185 430 Q210 270 380 280 Q560 285 585 440 Q500 360 380 365 Q260 368 185 430 Z" fill="#3A2A22" stroke={OUT} strokeWidth={8} />
      <path d="M588 520 Q606 560 590 600" fill="none" stroke={BLUE} strokeWidth={8} strokeLinecap="round" opacity={0.5} />
    </g>
  );
};
// S3 · 222.85 · «تطلعه… ولا شي. لا رسالة، لا إشعار، لا أحد»
export const S3: React.FC<{t: number}> = ({t}) => (
  <g>
    <g transform={camT(980, 640, 1.45)} style={{filter: 'blur(6px)'}}>
      <Library t={t} id="c05lib3" />
    </g>
    <rect x={-100} y={-100} width={2120} height={1280} fill="#060A20" opacity={0.45} />
    <BigPhone t={t} />
    <Shoulder t={t} />
  </g>
);

// S4 · 227.10 · «وأحياناً تكتشف إن الجوال أصلاً على الطاولة جنبك» — another night, the pan to the phone
export const S4: React.FC<{t: number}> = ({t}) => {
  const [cx, cy, z] = camKeys(t, [[T.s4, 900, 640, 1.08], [T.jawal, 900, 640, 1.12], [T.jawal + 0.9, 1060, 680, 1.3]]);
  const wIn = clamp01((t - T.slap) / 0.3);
  const wOut = 1 - clamp01((t - (T.slap + 0.8)) / 0.25);
  return (
    <g transform={camT(cx, cy, z)}>
      <Library t={t} id="c05lib4" day2>
        {wOut > 0 && <HeadWindow t={t} id="c05hw4" x={WIN.x} y={WIN.y} r={WIN.r * (0.4 + 0.6 * wOut)} tx={HEAD[0] + 60} ty={HEAD[1] - 60} p={wIn} jumpAt={T.slap} blinks={[T.slap + 0.18]} />}
      </Library>
    </g>
  );
};

// S5 · 230.30 · «باحثة اسمها ميشيل دروين سألت 290 طالب جامعي» — the reading hall
export const S5: React.FC<{t: number}> = ({t}) => {
  const [cx, cy, z] = camKeys(t, [[T.s5, 960, 600, 1.0], [T.s5 + 0.9, 960, 500, 0.85]]);
  const dx = moveTo(t, T.drouinIn, 1760, 1420, 1.0, ease.out);
  const walking = t < T.drouinIn + 0.95;
  const DY = 1060;
  const sx = (dx - cx) * z + 960, sHead = (DY - 330 - cy) * z + 540;
  return (
    <g>
      <g transform={camT(cx, cy, z)}>
        <Library t={t} id="c05lib5" hall>
          <ellipse cx={dx} cy={DY + 4} rx={90} ry={14} fill="#000" opacity={0.3} />
          <StoryPerson x={dx} y={DY} s={1} role="woman" outfit="labcoat" hair="long" prop="clipboard" rim={CYANRIM} t={t} id="c05drouin"
            pose={walking ? 'walk' : t >= T.saalat ? 'talk' : 'idle'} flip />
        </Library>
      </g>
      <NPill text="ميشيل دروين" x={Math.min(1640, sx)} y={985} size={48} kind="white" id="c05drp" p={(t - T.drouin + 0.1) / 0.3} />
      <Bubble t={t} at={T.saalat} lines={['؟']} x={1080} y={330} tx={sx - 40} ty={sHead - 60} size={64} />
      <CountNumber t={t} at={T.n290 - 0.1} value="290" x={640} y={220} size={150} id="c05n290" dur={0.9} />
      <NPill text="طالب جامعي" x={640} y={360} size={48} kind="white" id="c05stu" p={(t - T.students + 0.1) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── S6 · 234.75 · «و89% منهم قالوا إنهم حسوا بالاهتزاز» — the lecture tiers
const TIER = {x: 800, y0: 300, rows: 10, cols: 10};
const seatXY = (i: number) => {
  const r = Math.floor(i / TIER.cols), c = i % TIER.cols;
  const k = 0.72 + r * 0.04; // front rows (lower) are bigger
  const cw = 92 * k;
  const off = (TIER.cols - 1) / 2 - c; // Arabic order: right → left
  const x = TIER.x + off * cw;
  const y = TIER.y0 + r * 70 + 0.0009 * Math.pow(off * cw, 2) * 1.0;
  return {x, y, k, r, c};
};
export const S6: React.FC<{t: number}> = ({t}) => {
  const dur = 1.64, at = T.n89 - 0.1;
  const p = clamp01((t - at) / dur);
  const kk = t < at ? 0 : 0.03 + 0.97 * countCurve(p);
  const lit = p >= 1 ? 89 : Math.round(89 * kk);
  // 11 who stay grey, scattered (deterministic)
  const order = Array.from({length: 100}, (_, i) => i).sort((a, b) => rand(a * 13 + 5) - rand(b * 13 + 5));
  const rank: number[] = [];
  order.forEach((idx, j) => { rank[idx] = j; });
  const rows: React.ReactNode[] = [];
  for (let r = 0; r < TIER.rows; r++) {
    const a = seatXY(r * TIER.cols), b = seatXY(r * TIER.cols + TIER.cols - 1);
    const ty = TIER.y0 + r * 70 + 30;
    rows.push(
      <g key={'row' + r}>
        <path d={`M${b.x - 80} ${ty + 0.0009 * Math.pow(b.x - 80 - TIER.x, 2)} Q${TIER.x} ${ty - 0.0009 * Math.pow(b.x - TIER.x, 2) * 0.1} ${a.x + 80} ${ty + 0.0009 * Math.pow(a.x + 80 - TIER.x, 2)}`} fill="none" stroke="#2A2050" strokeWidth={22 * a.k} strokeLinecap="round" />
        <path d={`M${b.x - 80} ${ty + 0.0009 * Math.pow(b.x - 80 - TIER.x, 2) - 10} Q${TIER.x} ${ty - 10} ${a.x + 80} ${ty + 0.0009 * Math.pow(a.x + 80 - TIER.x, 2) - 10}`} fill="none" stroke={AMBER} strokeWidth={3} opacity={0.35} />
      </g>,
    );
  }
  const heads: React.ReactNode[] = [];
  for (let i = 0; i < 100; i++) {
    const {x, y, k, c} = seatXY(i);
    const q = pop(t, T.s6 - 0.5 + (i % 10) * 0.012 + Math.floor(i / 10) * 0.02);
    if (q.o <= 0) continue;
    const on = rank[i] < lit;
    const litAt = on ? at + dur * (rank[i] / 89) : 0;
    const flinch = on ? clamp01((t - litAt) / 0.12) * (1 - clamp01((t - litAt - 0.4) / 0.3)) : 0;
    const wave = clamp01((t - T.hassu - c * 0.03) / 0.25) * (1 - clamp01((t - T.hassu - c * 0.03 - 0.5) / 0.4));
    const jig = on && wave > 0 ? Math.sin(t * 70 + i) * 4 * wave : 0;
    heads.push(
      <g key={i} transform={`translate(${x + jig} ${y + Math.sin(t * 2 + i * 0.4) * 1.5}) scale(${q.s * k})`} opacity={q.o}>
        {on && <circle r={40} fill={BLUE} opacity={0.3 + 0.4 * wave} filter="blur(8px)" />}
        <path d="M-32 36 Q-32 8 0 8 Q32 8 32 36 Z" fill={on ? '#2F6FD0' : '#3A3A52'} stroke={OUT} strokeWidth={4} />
        <circle cx={0} cy={-12} r={19} fill={on ? '#16121F' : '#4A4A62'} stroke={on ? CYANRIM : '#6A6A82'} strokeWidth={4} />
        {flinch > 0 && <circle cx={22} cy={30 - 8 * flinch} r={8} fill="#16121F" stroke={CYANRIM} strokeWidth={3} />}
        {flinch > 0 && <path d="M30 18 Q36 26 30 34 M38 14 Q46 26 38 38" fill="none" stroke="#BFE0FF" strokeWidth={3} strokeLinecap="round" opacity={flinch} />}
        {on && wave > 0 && <path d="M-38 -20 Q-44 -8 -38 4 M38 -20 Q44 -8 38 4" fill="none" stroke="#BFE0FF" strokeWidth={4} strokeLinecap="round" opacity={wave} />}
      </g>,
    );
  }
  const ticks = [3, 17, 26, 41, 58, 72, 85].map((i, j) => {
    const {x, y, k} = seatXY(i);
    const bq = pop(t, T.qalu + j * 0.08);
    const fade = 1 - clamp01((t - T.hassu - 0.6) / 0.3);
    if (bq.o <= 0 || fade <= 0 || rank[i] >= 89) return null;
    return (
      <g key={i} transform={`translate(${x + 20 * k} ${y - 56 * k}) scale(${bq.s * k * 1.2})`} opacity={bq.o * fade}>
        <path d="M-26 -18 Q-26 -28 -16 -28 H16 Q26 -28 26 -18 V4 Q26 14 16 14 H-2 L-12 26 L-10 14 H-16 Q-26 14 -26 4 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={4} />
        <path d="M-12 -6 L-3 4 L12 -14" fill="none" stroke="#22C55E" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    );
  });
  return (
    <g>
      <NightSky t={t} id="c05sky6" />
      <rect x={0} y={0} width={1920} height={1080} fill="#120A2C" opacity={0.7} />
      {/* the hall's back wall + a lectern glow */}
      <rect x={0} y={0} width={1920} height={250} fill="#1C1438" />
      {[200, 600, 1000, 1400, 1800].map((x) => <rect key={x} x={x - 60} y={40} width={120} height={160} rx={10} fill="#2A2050" stroke={OUT} strokeWidth={5} />)}
      <ellipse cx={TIER.x} cy={640} rx={700} ry={420} fill={BLUE} opacity={0.1} filter="blur(40px)" />
      {rows}
      {heads}
      {ticks}
      <Ripple t={t} at={T.hassu} x={TIER.x} y={640} r={640} n={2} sy={0.6} />
      <CountNumber t={t} at={at} value="89%" x={1580} y={300} size={170} id="c05n89" dur={dur} />
    </g>
  );
};

// ─────────────────────────────── S7 · 239.00 · the HOSPITAL (built): Rothberg + his staff; «لا تسميها متلازمة»
const HFLOOR = 860;
const HospitalSet: React.FC<{t: number; id: string}> = ({t, id}) => {
  const g = uid('c05hosp', id);
  return (
    <g>
      <defs>
        <linearGradient id={`${g}w`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14214A" />
          <stop offset="1" stopColor="#24386A" />
        </linearGradient>
        <linearGradient id={`${g}f`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2A3A66" />
          <stop offset="1" stopColor="#141C3A" />
        </linearGradient>
      </defs>
      <rect x={-200} y={-200} width={2320} height={HFLOOR + 200} fill={`url(#${g}w)`} />
      <rect x={-200} y={560} width={2320} height={HFLOOR - 560} fill="#1E3058" />
      <line x1={-200} y1={560} x2={2120} y2={560} stroke="#57D9FA" strokeWidth={6} opacity={0.5} />
      {/* ceiling light panels + their cones */}
      {[160, 560, 960, 1360, 1760].map((x, i) => (
        <g key={x}>
          <path d={`M${x - 90} 52 L${x + 90} 52 L${x + 260} ${HFLOOR} L${x - 260} ${HFLOOR} Z`} fill="#DDF0FF" opacity={0.05 + 0.01 * Math.sin(t * 3 + i)} />
          <rect x={x - 110} y={28} width={220} height={26} rx={8} fill="#BFE8FF" stroke={OUT} strokeWidth={5} />
          <ellipse cx={x} cy={56} rx={130} ry={16} fill="#DDF0FF" opacity={0.45} filter="blur(6px)" />
        </g>
      ))}
      {/* two doors with round windows */}
      {[760, 1420].map((x, i) => (
        <g key={x}>
          <rect x={x - 124} y={HFLOOR - 470} width={248} height={470} rx={8} fill="#0E1838" stroke={OUT} strokeWidth={8} />
          <rect x={x - 110} y={HFLOOR - 456} width={220} height={456} rx={6} fill="#3A5A8A" stroke={OUT} strokeWidth={6} />
          <circle cx={x} cy={HFLOOR - 340} r={46} fill="#9FE0FF" stroke={OUT} strokeWidth={7} opacity={0.85} />
          <circle cx={x} cy={HFLOOR - 340} r={60} fill="#9FE0FF" opacity={0.2} filter="blur(8px)" />
          <rect x={x + 70} y={HFLOOR - 250} width={14} height={50} rx={6} fill="#C9CED8" stroke={OUT} strokeWidth={4} />
          <rect x={x - 60} y={HFLOOR - 520} width={120} height={36} rx={8} fill={i ? '#2BD17E' : '#57D9FA'} stroke={OUT} strokeWidth={5} opacity={0.85} />
        </g>
      ))}
      {/* the nurses' station (left) */}
      <g>
        <rect x={-60} y={640} width={480} height={HFLOOR - 640} fill="#2A3E6A" stroke={OUT} strokeWidth={8} />
        <rect x={-70} y={626} width={500} height={26} rx={8} fill="#57D9FA" stroke={OUT} strokeWidth={6} />
        <rect x={120} y={520} width={150} height={100} rx={10} fill="#0E1838" stroke={OUT} strokeWidth={6} />
        <path d={`M135 575 h20 l12 -26 l16 46 l12 -20 h60`} fill="none" stroke="#2BD17E" strokeWidth={5} strokeLinejoin="round" />
        <rect x={185} y={620} width={20} height={8} fill="#5A6A8A" />
      </g>
      {/* the bed edge + a green monitor (right) */}
      <g>
        <rect x={1720} y={700} width={420} height={60} rx={14} fill="#8AA0C8" stroke={OUT} strokeWidth={7} />
        <rect x={1720} y={756} width={420} height={40} fill="#8A9AB8" stroke={OUT} strokeWidth={6} />
        <line x1={1750} y1={796} x2={1750} y2={HFLOOR} stroke="#5A6A8A" strokeWidth={10} />
        <rect x={1800} y={420} width={170} height={120} rx={12} fill="#0E1838" stroke={OUT} strokeWidth={7} />
        <path d={`M1815 ${480} h${30 + ((t * 80) % 30)} l12 -30 l16 54 l12 -24 h60`} fill="none" stroke="#2BD17E" strokeWidth={5} strokeLinejoin="round" />
        <line x1={1885} y1={540} x2={1885} y2={700} stroke="#5A6A8A" strokeWidth={8} />
      </g>
      {/* the floor (glossy) */}
      <rect x={-200} y={HFLOOR} width={2320} height={500} fill={`url(#${g}f)`} />
      <line x1={-200} y1={HFLOOR} x2={2120} y2={HFLOOR} stroke={OUT} strokeWidth={8} />
      {[160, 560, 960, 1360, 1760].map((x) => <ellipse key={x} cx={x} cy={HFLOOR + 60} rx={170} ry={16} fill="#DDF0FF" opacity={0.08} />)}
    </g>
  );
};
const DOC = {y: 1010, s: 1.05};
const STAFF = [
  {x: 560, role: 'nurse' as StoryRole, hat: 'hijab' as const, at: 0},
  {x: 360, role: 'doctor' as StoryRole, at: 0.25},
  {x: 1560, role: 'man' as StoryRole, outfit: 'scrubs' as const, at: 0.5},
];
export const S7: React.FC<{t: number}> = ({t}) => {
  const dx = moveTo(t, T.rothIn, 1500, 1150, 0.9, ease.out);
  const walking = t < T.rothIn + 0.85;
  const clip = pop(t, T.daras);
  return (
    <g>
      <HospitalSet t={t} id="c05h7" />
      {STAFF.map((st, i) => {
        const at = T.staff + st.at;
        const q = pop(t, at - 0.15);
        if (q.o <= 0) return null;
        const bz = clamp01((t - at - 0.1) / 0.1) * (1 - clamp01((t - at - 0.8) / 0.3));
        const hip: [number, number] = [st.x + 58 * 0.82 * (i === 2 ? -1 : 1), 930 - 120 * 0.82];
        return (
          <g key={i}>
            <g transform={`translate(${st.x} 930) scale(${q.s}) translate(${-st.x} -930)`} opacity={q.o}>
              <ellipse cx={st.x} cy={934} rx={70} ry={12} fill="#000" opacity={0.25} />
              <StoryPerson x={st.x} y={930} s={0.82} role={st.role} hat={st.hat} outfit={st.outfit} rim={CYANRIM} t={t + i} id={`c05sf${i}`} flip={i === 2}
                pose={bz > 0.3 ? 'think' : 'idle'} />
              <MiniPhone x={hip[0]} y={hip[1]} h={46} glow={bz} />
            </g>
            <Buzz t={t} x={hip[0]} y={hip[1]} r={26} p={bz} />
          </g>
        );
      })}
      <ellipse cx={dx} cy={DOC.y + 4} rx={100} ry={16} fill="#000" opacity={0.3} />
      <StoryPerson x={dx} y={DOC.y} s={DOC.s} role="doctor" glasses rim={CYANRIM} t={t} id="c05roth" flip
        prop={clip.o > 0 ? 'clipboard' : undefined} pose={walking ? 'walk' : t >= T.latsam - 0.1 ? 'up' : t >= T.daras ? 'hold' : 'idle'} />
      <NPill text="مايكل روثبرغ" x={1150} y={520} size={48} kind="white" id="c05rothp" p={(t - T.roth + 0.1) / 0.3} />
      <StrikeSwap t={t} at={T.latsam - 0.05} strikeAt={T.strike} swapAt={9999} from="متلازمة" to="هلوسة لمسية" x={1150} y={330} size={90} id="c05ss" />
    </g>
  );
};

// ─────────────────────────────── S8 · 245.00 · «سمّها باسمها الحقيقي: هلوسة لمسية… مخك حس بشي مو موجود»
const HAND = {x: 1180, y: 800};
const PalmHand: React.FC<{t: number}> = ({t}) => {
  const u = ease.out(clamp01((t - T.mukhak + 0.1) / 0.5));
  if (u <= 0) return null;
  const y = lerp(1350, HAND.y, u);
  const fingers: [number, number, number, number][] = [[-96, -150, 46, 190], [-34, -196, 48, 240], [30, -186, 48, 230], [90, -146, 44, 180]];
  const shape = (
    <g>
      <path d="M-130 -60 Q-140 90 -40 130 H60 Q150 90 140 -60 Z" />
      {fingers.map(([fx, fy, w, h], i) => <rect key={i} x={fx - w / 2} y={fy - 20} width={w} height={h} rx={w / 2} />)}
      <rect x={-210} y={-70} width={50} height={170} rx={25} transform="rotate(-40 -185 15)" />
    </g>
  );
  return (
    <g transform={`translate(${HAND.x} ${y}) scale(0.92)`}>
      <g fill={BLUE} opacity={0.35} filter="blur(18px)">{shape}</g>
      <g fill="#0C1E4A" stroke={OUT} strokeWidth={16}>{shape}</g>
      <g fill="#123372" stroke="#8CC8FF" strokeWidth={6}>{shape}</g>
      <rect x={-60} y={150} width={120} height={300} fill="#123372" stroke="#8CC8FF" strokeWidth={6} />
    </g>
  );
};
export const S8: React.FC<{t: number}> = ({t}) => {
  const dy = moveTo(t, T.s8, 70, 0, 0.6);
  const ghost = t >= T.hass && t < T.mumawjud + 0.25 ? (t < T.mumawjud ? clamp01((t - T.hass) / 0.2) * (rand(Math.floor(t * 18)) > 0.25 ? 1 : 0.35) : 1 - clamp01((t - T.mumawjud) / 0.25)) : 0;
  const poof = clamp01((t - T.mumawjud) / 0.6);
  return (
    <g>
      <NightSky t={t} id="c05sky8" />
      <rect x={0} y={0} width={1920} height={1080} fill="#081436" opacity={0.55} />
      <ellipse cx={1180} cy={420} rx={700} ry={420} fill={BLUE} opacity={0.14} filter="blur(40px)" />
      <g opacity={0.7}><Rays t={t} id="c05rays8" x={1180} y={420} tone="cyan" /></g>
      <PalmHand t={t} />
      <Ripple t={t} at={T.hass} x={HAND.x} y={HAND.y - 10} r={170} n={4} sy={0.7} />
      <Ripple t={t} at={T.hass + 0.3} x={HAND.x} y={HAND.y - 10} r={170} n={2} sy={0.7} />
      {ghost > 0 && (
        <g opacity={ghost} transform={`translate(${HAND.x} ${HAND.y - 40})`}>
          <rect x={-66} y={-120} width={132} height={240} rx={24} fill="none" stroke="#DDF0FF" strokeWidth={8} strokeDasharray="22 14" />
          <Buzz t={t} x={0} y={0} r={84} p={1} color="#DDF0FF" />
        </g>
      )}
      {poof > 0 && poof < 1 && [0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i / 6) * Math.PI * 2 + 0.4, d = 40 + 170 * ease.out(poof);
        return <Sparkle key={i} x={HAND.x + Math.cos(a) * d} y={HAND.y - 40 + Math.sin(a) * d * 0.8} r={22 * (1 - poof)} o={1 - poof} color="#DDF0FF" />;
      })}
      <g transform={`translate(0 ${dy - 70})`}>
        <StrikeSwap t={t} at={T.latsam - 0.05} strikeAt={T.strike} swapAt={T.halwasa} from="متلازمة" to="هلوسة لمسية" x={1150} y={330} size={90} id="c05ss" />
      </g>
      <RevealRing t={t} at={T.halwasa} x={1150} y={410} r={300} color={GOLD} />
    </g>
  );
};

// ─────────────────────────────── S9–S13 · the mind: thousands of signals vs the gate → the nervous guard
const GATE = {x: 900, y: 560};
const ITEMS: GateItem[] = [
  {key: 'thread', color: '#7FE6FF', draw: 'thread'},
  {key: 'twitch', color: '#B27CFF', draw: 'twitch'},
  {key: 'itch', color: '#57D9FA', draw: 'itch'},
  {key: 'dot', color: '#8CC8FF', draw: 'dot'},
];
const ALARM_ITEMS: GateItem[] = [{key: 'itch', color: '#9A9AB0', draw: 'itch'}, ...ITEMS.slice(1)];
const NAMED: {at: number; glyph: string; name: string; x: number; py: number; color: string}[] = [
  {at: T.thawb, glyph: 'thread', name: 'احتكاك الثوب', x: 1560, py: 400, color: '#7FE6FF'},
  {at: T.adala, glyph: 'twitch', name: 'عضلة تنقبض', x: 1300, py: 470, color: '#B27CFF'},
  {at: T.hakka, glyph: 'itch', name: 'حكّة بسيطة', x: 1040, py: 400, color: '#57D9FA'},
];
const GateScene: React.FC<{t: number}> = ({t}) => {
  const trashO = 1 - clamp01((t - T.s12) / 0.3);
  const guardO = clamp01((t - T.s12) / 0.3);
  const lamp = clamp01((t - T.muhimma) / 0.3);
  return (
    <g>
      <MindWorld t={t} id="c05mind" tone="blue" floor={900} />
      {trashO > 0 && (
        <g opacity={trashO}>
          {/* sparse at first («يرسل لمخك»), then thousands («آلاف») */}
          <SignalGate t={t} id="c05g1" x={GATE.x} y={GATE.y} kind="trash" items={ITEMS} rate={1.6} at={T.yursil + 2.38} seed={2} />
          <SignalGate t={t} id="c05g2" x={GATE.x} y={GATE.y} kind="trash" items={ITEMS} rate={5.5} at={T.alaf + 2.38} seed={7} counter={{at: T.alaf, text: 'آلاف'}} out={T.yataallam} />
        </g>
      )}
      {guardO > 0 && (
        <g opacity={guardO}>
          <SignalGate t={t} id="c05g3" x={GATE.x} y={GATE.y} kind="guard" items={ALARM_ITEMS} rate={2.2} at={T.s12} seed={4} alarmAt={[T.alarm]} alarmKey="itch" />
        </g>
      )}
      {/* the gate's lamp: violet → amber («important») */}
      {trashO > 0 && (
        <g transform={`translate(${GATE.x} ${GATE.y - 290})`} opacity={trashO}>
          <circle r={30 + 14 * lamp} fill={lamp > 0 ? '#FFB547' : '#B27CFF'} opacity={0.45} filter="blur(10px)" />
          <circle r={18} fill={lamp > 0 ? '#FFC96A' : '#6A4AB0'} stroke={OUT} strokeWidth={5} />
        </g>
      )}
      {guardO > 0 && guardO < 1 && <RevealRing t={t} at={T.s12} x={GATE.x + 210} y={GATE.y + 120} r={220} color={CYANRIM} boom={false} />}
    </g>
  );
};
/** the three named chips: enlarge with a pill, then tumble into the bin */
const NamedChips: React.FC<{t: number}> = ({t}) => (
  <g>
    {NAMED.map((n, i) => {
      if (t < n.at - 0.4) return null;
      const [x, y] = move(t, n.at - 0.4, [2050, 560], [n.x, 260], 0.5, ease.out);
      const fallAt = T.zbala + i * 0.12;
      const fall = clamp01((t - fallAt) / 0.6);
      const [fx, fy] = move(t, fallAt, [x, y], [GATE.x, GATE.y + 260], 0.6, ease.in);
      const s = 1 - 0.7 * fall;
      if (fall >= 1) return null;
      const pf = flyOut(t, T.zbala - 0.05, 0, -1);
      return (
        <g key={i}>
          <g transform={`translate(${fx} ${fy}) rotate(${fall * 120}) scale(${s})`} opacity={1 - clamp01((fall - 0.8) / 0.2)}>
            <BigChip r={74} color={n.color} glyph={n.glyph} />
          </g>
          {pf.o > 0 && (
            <g transform={`translate(${pf.dx} ${pf.dy})`} opacity={pf.o}>
              <NPill text={n.name} x={n.x} y={n.py} size={48} kind="white" id={`c05nm${i}`} p={(t - n.at + 0.05) / 0.3} />
            </g>
          )}
        </g>
      );
    })}
  </g>
);
/** the phone-buzz chip with the gold envelope («يتعلم إن الاهتزاز يعني رسالة مهمة») */
const LearnChip: React.FC<{t: number}> = ({t}) => {
  if (t < T.yataallam - 0.5 || t > T.s12 + 0.4) return null;
  const [x, y] = move(t, T.yataallam - 0.5, [2050, 420], [1420, 380], 0.5, ease.out);
  const env = pop(t, T.yataallam);
  const o = 1 - clamp01((t - T.s12) / 0.35);
  return (
    <g opacity={o}>
      <g transform={`translate(${x + Math.sin(t * 50) * 3} ${y})`}><BigChip r={66} color={BLUE} glyph="buzz" /></g>
      {env.o > 0 && <g transform={`translate(${x} ${y - 150}) scale(${env.s})`} opacity={env.o}><Envelope x={0} y={0} w={150} rot={-6} /><Sparkle x={70} y={-50} r={20} o={1} color={GOLD} /></g>}
      <NPill text="رسالة مهمة" x={1420} y={530} size={48} kind="gold" id="c05muh" p={(t - T.muhimma + 0.05) / 0.3} />
    </g>
  );
};
/** the guard's nerves: sweat drops + the darting torch; the «إنذار!» pill */
const GUARD_HEAD: [number, number] = [GATE.x + 210, GATE.y + 330 - 330 * 0.72];
const ALARM_P: [number, number] = [GATE.x + 150, GATE.y - 220];
const Nerves: React.FC<{t: number; pill?: boolean}> = ({t, pill = true}) => {
  const on = clamp01((t - T.mutawattir) / 0.2) * (1 - clamp01((t - T.s14 - 0.6) / 0.3));
  return (
    <g>
      {on > 0 && [0, 1, 2].map((i) => {
        const cyc = ((t - T.mutawattir) * 1.6 + i / 3) % 1;
        return <path key={i} transform={`translate(${GUARD_HEAD[0] + (i - 1) * 50 + cyc * (i - 1) * 40} ${GUARD_HEAD[1] - 40 + cyc * 120})`} d="M0 -14 Q10 2 0 10 Q-10 2 0 -14 Z" fill="#BFE8FF" stroke={OUT} strokeWidth={3} opacity={on * (1 - cyc)} />;
      })}
      {on > 0 && t < T.alarm && (
        <path d={`M${GUARD_HEAD[0] + 30} ${GUARD_HEAD[1] + 60} L${GUARD_HEAD[0] + 560} ${GATE.y - 260 + Math.sin(t * 9) * 160} L${GUARD_HEAD[0] + 560} ${GATE.y - 120 + Math.sin(t * 9) * 160} Z`} fill="#FFF4C8" opacity={0.14 * on} />
      )}
      {pill && <NPill text="إنذار!" x={ALARM_P[0]} y={ALARM_P[1]} size={52} kind="red" id="c05alarmp" p={(t - T.alarm) / 0.3} />}
    </g>
  );
};
const MIND_CAM: [number, number, number, number][] = [
  [T.s9, 960, 540, 1.0], [T.s11, 960, 540, 1.0], [T.s11 + 0.8, 1060, 500, 1.15], [T.s12, 1060, 500, 1.15],
  [T.s12 + 0.01, 1060, 540, 1.2], [T.alarm - 0.1, 1080, 540, 1.32], [T.s13, 1090, 520, 1.3],
  [T.s13 + 0.01, 1130, 640, 2.0],
];
const Mind: React.FC<{t: number; children?: React.ReactNode}> = ({t, children}) => {
  const [cx, cy, z0] = camKeys(t, MIND_CAM);
  const punch = t < T.s13 ? 0.14 * ease.out(clamp01((t - T.alarm) / 0.25)) : 0;
  return (
    <g transform={camT(cx, cy, z0 + punch)}>
      <GateScene t={t} />
      {children}
    </g>
  );
};

// S9 · 249.85 · «التفسير الأشهر…» — the dive THROUGH the head-window
const CU = {x: 820, y: 1150, s: 2.3};
const CU_HEAD: [number, number] = [CU.x + 4, CU.y - 330 * CU.s];
const CU_WIN = {x: 1140, y: 300, r: 110};
const CU_TOP = 930;
const CloseLibrary: React.FC<{t: number; id: string; poses?: [number, YouPose][]; children?: React.ReactNode}> = ({t, id, poses, children}) => (
  <g>
    <rect x={-300} y={-300} width={2520} height={1680} fill="#1E1210" />
    <rect x={-300} y={-300} width={2520} height={1080} fill="#2A1A2E" opacity={0.6} />
    <Bokeh t={t} n={30} color={AMBER} seed={3} />
    {[-140, 220, 1500, 1860].map((x, i) => <rect key={i} x={x} y={-100} width={260} height={900} fill="#120A08" opacity={0.5} />)}
    <YouPerson t={t} id={`${id}-you`} x={CU.x} y={CU.y} s={CU.s} poses={poses ?? [[0, 'think']]} />
    <rect x={-300} y={CU_TOP} width={2520} height={40} rx={10} fill="#7A4A2A" stroke={OUT} strokeWidth={9} />
    <rect x={-300} y={CU_TOP + 36} width={2520} height={300} fill="#4A2C18" stroke={OUT} strokeWidth={9} />
    <rect x={-300} y={CU_TOP + 6} width={2520} height={8} fill="#FFFFFF" opacity={0.14} />
    <ellipse cx={1560} cy={CU_TOP + 6} rx={360} ry={30} fill={AMBER} opacity={0.3} filter="blur(10px)" />
    {children}
  </g>
);
export const S9: React.FC<{t: number}> = ({t}) => {
  const P = {at: T.dive, dur: 0.9, x: CU_WIN.x, y: CU_WIN.y, r: CU_WIN.r};
  const glow = clamp01((t - T.rim) / 0.3);
  return (
    <g>
      <g transform={portalT(t, P)}>
        <CloseLibrary t={t} id="c05cl9">
          <HeadWindow t={t} id="c05hw9" x={CU_WIN.x} y={CU_WIN.y} r={CU_WIN.r} tx={CU_HEAD[0] + 120} ty={CU_HEAD[1] - 100} p={1} glow={glow} />
        </CloseLibrary>
      </g>
      <HeadPortal t={t} id="c05portal9" {...P} rim={GOLD}>
        <Mind t={t} />
      </HeadPortal>
    </g>
  );
};
// S10 · 252.55 · «آلاف الإحساسات… احتكاك الثوب، عضلة تنقبض، حكّة بسيطة»
export const S10: React.FC<{t: number}> = ({t}) => (
  <Mind t={t}>
    <NamedChips t={t} />
  </Mind>
);
// S11 · 258.50 · «وبالعادة مخك يرميها في الزبالة. بس لما يتعلم إن الاهتزاز يعني رسالة مهمة»
export const S11: React.FC<{t: number}> = ({t}) => (
  <Mind t={t}>
    <NamedChips t={t} />
    <LearnChip t={t} />
  </Mind>
);
// S12 · 263.60 · ★ «يتحول لحارس أمن متوتر: أي حركة صغيرة في المنطقة يعلنها إنذار»
export const S12: React.FC<{t: number}> = ({t}) => (
  <Mind t={t}>
    <LearnChip t={t} />
    <Nerves t={t} />
  </Mind>
);
// S13 · 268.60 · «بدل ما يفوّت رسالة، يفضّل يخترع وحدة» — close on the guard
export const S13: React.FC<{t: number}> = ({t}) => {
  const xk = t >= T.yfawwit ? pressIn((t - T.yfawwit) / 0.165) : {s: 1, o: 0};
  const sneak = clamp01((t - T.s13 - 0.1) / 1.2);
  const chipQ = pop(t, T.yakhtari - 0.25);
  const draw = ease.inOut(clamp01((t - T.yakhtari) / 0.55));
  const red = clamp01((t - T.wahda) / 0.15);
  const relief = clamp01((t - T.wahda - 0.2) / 0.4);
  const C = {x: 1380, y: 780};
  return (
    <g>
      <Mind t={t}>
        <Nerves t={t} pill={false} />
      </Mind>
      <ThoughtCloud id="c05th13" x={1450} y={300} w={560} h={340} tx={1060} ty={470} p={clamp01((t - T.s13 - 0.1) / 0.33)}>
        <rect x={-300} y={-200} width={600} height={400} fill="#0A1638" />
        <rect x={-30} y={-120} width={60} height={250} rx={14} fill="#1A1240" stroke={OUT} strokeWidth={5} />
        <rect x={-16} y={-110} width={32} height={230} rx={10} fill="#57D9FA" opacity={0.7} />
        <Envelope x={lerp(170, -170, ease.inOut(sneak))} y={20 + Math.sin(sneak * Math.PI) * -30} w={130} rot={-8} />
        {xk.o > 0 && <g transform={`scale(${xk.s})`} opacity={xk.o}><Mark kind="cross" x={0} y={10} r={95} /></g>}
      </ThoughtCloud>
      {chipQ.o > 0 && (
        <g transform={`translate(${C.x} ${C.y}) scale(${chipQ.s})`} opacity={chipQ.o}>
          {red > 0 && <circle r={150} fill={RED} opacity={0.45 * red} filter="blur(20px)" />}
          <circle r={90} fill={red > 0 ? '#5A0E1A' : '#2A2A3E'} stroke={red > 0 ? RED : '#8A8AA0'} strokeWidth={13} />
          <circle r={98} fill="none" stroke={OUT} strokeWidth={6} />
          {draw > 0 && <path d="M-56 0 L-28 0 L-12 -38 L10 38 L26 0 L56 0" fill="none" stroke={red > 0 ? '#FFFFFF' : '#FFE58A'} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${draw} 1`} />}
          {draw > 0 && draw < 1 && <Sparkle x={-56 + 112 * draw} y={draw < 0.5 ? -38 * Math.sin(draw * Math.PI * 2) : 38 * Math.sin((draw - 0.5) * Math.PI * 2)} r={24} o={1} color="#FFE58A" />}
        </g>
      )}
      {draw > 0 && draw < 1 && (
        <path d={`M${C.x - 330} ${C.y - 150} L${C.x - 56 + 112 * draw} ${C.y + (draw < 0.5 ? -38 * Math.sin(draw * Math.PI * 2) : 38 * Math.sin((draw - 0.5) * Math.PI * 2))}`} stroke="#FFF4C8" strokeWidth={26} strokeLinecap="round" opacity={0.25} />
      )}
      {relief > 0 && relief < 1 && [0, 1, 2].map((i) => (
        <circle key={i} cx={1010 + i * 26} cy={420 - 70 * relief - i * 10} r={16 + 22 * relief} fill="#FFFFFF" opacity={0.6 * (1 - relief)} />
      ))}
    </g>
  );
};

// ─────────────────────────────── S14 · 271.55 · reverse portal → «يعني الجوال ما يكفيه إنه ياخذ وقتك… صار يهلوس داخل جلدك»
const TPHONE: [number, number] = [1420, CU_TOP + 4];
const ARM_PATH = `M${TPHONE[0] - 60} ${TPHONE[1] + 6} Q1220 ${CU_TOP + 40} 1060 ${CU_TOP + 10} Q1000 840 985 700`;
const DeskClose: React.FC<{t: number}> = ({t}) => {
  const glow = clamp01((t - T.jawal2) / 0.3);
  const clockU = clamp01((t - T.waqtak) / 0.55);
  const [kx, ky] = move(t, T.waqtak, [1560, 380], [TPHONE[0], TPHONE[1] - 20], 0.55, ease.in);
  const clockQ = pop(t, T.s14 + 1.0);
  const crawl = ease.inOut(clamp01((t - T.yhalwis) / 0.5));
  const scratch = t >= T.scratch;
  const winR = CU_WIN.r * (1 - 0.3 * clamp01((t - (T.s14 + 0.9)) / 0.4));
  return (
    <CloseLibrary t={t} id="c05cl14" poses={[[0, 'idle'], [T.yhalwis, 'shock'], [T.scratch, 'hold']]}>
      <TablePhone t={t} x={TPHONE[0]} y={TPHONE[1]} h={240} glow={glow * (0.7 + 0.3 * Math.sin(t * 4))} />
      {glow > 0 && <Ripple t={t} at={T.jawal2} x={TPHONE[0]} y={TPHONE[1]} r={170} sy={0.4} n={2} />}
      {clockQ.o > 0 && clockU < 1 && (
        <g transform={`translate(${t < T.waqtak ? 1560 : kx} ${t < T.waqtak ? 380 + Math.sin(t * 2.5) * 10 : ky}) scale(${clockQ.s * (1 - 0.85 * clockU)}) rotate(${clockU * 260})`} opacity={clockQ.o}>
          <circle r={95} fill={GOLD} opacity={0.4} filter="blur(16px)" />
          <ArtIcon name="alarm-clock" s={150} />
        </g>
      )}
      {crawl > 0 && (
        <g>
          <path d={ARM_PATH} fill="none" stroke={BLUE} strokeWidth={22} strokeLinecap="round" opacity={0.35} pathLength={1} strokeDasharray={`${crawl} 1`} filter="blur(6px)" />
          <path d={ARM_PATH} fill="none" stroke="#BFE0FF" strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={`${crawl} 1`} />
          {[0, 1, 2].map((i) => {
            const u = clamp01(crawl * 1.1 - i * 0.12);
            return u > 0 && u < 1 ? <Sparkle key={i} x={lerp(TPHONE[0] - 60, 985, u)} y={lerp(TPHONE[1], 700, u * u)} r={18} o={1} color="#DDF0FF" /> : null;
          })}
        </g>
      )}
      {scratch && [0, 1, 2].map((i) => (
        <path key={i} d={`M${940 + i * 28} ${790 + Math.sin(t * 30 + i) * 8} l18 -26`} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.85} />
      ))}
      {t >= T.s14 + 0.9 && (
        <HeadWindow t={t} id="c05hw14" x={CU_WIN.x} y={CU_WIN.y} r={winR} tx={CU_HEAD[0] + 120} ty={CU_HEAD[1] - 100} p={1} jumpAt={T.s14} blinks={[T.scratch]} />
      )}
    </CloseLibrary>
  );
};
export const S14: React.FC<{t: number}> = ({t}) => {
  const P = {at: T.s14, dur: 0.9, x: CU_WIN.x, y: CU_WIN.y, r: CU_WIN.r, reverse: true};
  const inPortal = t < T.s14 + 0.9;
  return (
    <g>
      <g transform={inPortal ? portalT(t, P) : undefined}>
        <DeskClose t={t} />
      </g>
      {inPortal && (
        <HeadPortal t={t} id="c05portal14" {...P} rim={GOLD}>
          <Mind t={t}><Nerves t={t} pill={false} /></Mind>
        </HeadPortal>
      )}
    </g>
  );
};

// ─────────────────────────────── S15 · 275.20 · back to the board — the smartphone snaps into socket 4
export const S15: React.FC<{t: number}> = ({t}) => <BoardStage t={t} id="c05b15" board={BOARD} />;
