// Custom shots for C05 «الاهتزاز الوهمي» (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning
// the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
import React from 'react';
import {clamp01, countCurve, ease, flyOut, lerp, popRef, pressIn, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {NPill, NightSky, RevealRing, Sparkle, WordPop, textWidth} from '../../../kit/night';
import type {PopWord} from '../../../kit/night';
import {Bokeh, Bubble, CountNumber, Mark, Rays} from '../../../kit/night-fx';
import {StoryPerson} from '../../../kit/night-worlds';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {StrikeSwap} from '../../../kit/night-story';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {BoardStage, CHIP_ICONS, HeadPortal, MindWorld, SignalGate, YouPerson, portalT} from '../shared';
import type {BrainBoardProps, GateItem, YouPose} from '../shared';
import boardJson from '../../../../videos/ar-weird-brain/board.json';

const BOARD = boardJson as unknown as Omit<BrainBoardProps, 't' | 'id'>;

const T = {
  s1: 221.5, // «الاهتزاز الوهمي» (title)
  wahmi: 222.5, // «الوهمي»
  s2: 223.06, // «جالس»
  yadak: 223.86, // «ويدك»
  fajah: 224.52, // «فجأة تروح لجيبك»
  ihtaz: 225.64, // «الجوال اهتز»
  tetla: 226.68, // «تطلعه»
  lashi: 227.6, // «ولا شي»
  msg: 228.51, // «لا رسالة»
  notif: 229.47, // «لا إشعار»
  ahad: 230.44, // «لا أحد»
  s3: 230.92, // «وأحياناً»
  slap: 231.6, // «تكتشف»
  jawal: 232.16, // «إن الجوال»
  table: 233.28, // «على الطاولة»
  janbak: 233.7, // «جنبك»
  s4: 234.14, // «باحثة»
  drouin: 235.12, // «ميشيل دروين»
  saalat: 235.86, // «سألت»
  n290: 236.56, // «290»
  students: 237.04, // «طالب جامعي»
  s5: 238.4,
  n89: 238.53, // «و89%»
  qalu: 240.08, // «قالوا»
  hassu: 241.08, // «حسوا بالاهتزاز»
  s6: 242.1, // «والطبيب»
  roth: 242.72, // «مايكل روثبرغ»
  daras: 244.34, // «درس الظاهرة»
  staff: 244.86, // «طاقم طبي»
  latsam: 246.2, // «لا تسميها»
  strike: 246.8, // «متلازمة»
  s7: 247.64, // «سمّها باسمها الحقيقي»
  halwasa: 249.2, // «هلوسة لمسية»
  mukhak: 250.44, // «يعني مخك»
  hass: 251.32, // «حس بشي»
  mumawjud: 251.92, // «مو موجود»
  s8: 252.56, // «التفسير»
  dive: 253.18, // «الأشهر»
  yursil: 254.32, // «يرسل لمخك»
  s9: 255.06, // «آلاف»
  thawb: 257.48, // «احتكاك الثوب»
  adala: 258.7, // «عضلة تنقبض»
  hakka: 260.08, // «حكّة بسيطة»
  zbala: 261.76, // «يرميها في الزبالة»
  s10: 262.72, // «بس لما»
  yataallam: 263.3, // «يتعلم»
  guard: 265.66, // «يتحول لحارس»
  mutawattir: 266.86, // «متوتر»
  haraka: 267.92, // «أي حركة صغيرة»
  alarm: 269.38, // «يعلنها إنذار»
  s11: 270.28, // «بدل ما يفوّت»
  yfawwit: 270.59, // «يفوّت رسالة»
  yakhtari: 271.76, // «يفضّل يخترع»
  wahda: 272.4, // «وحدة»
  s12: 273.14, // «يعني الجوال» (reverse portal)
  jawal2: 273.36, // «الجوال»
  waqtak: 274.58, // «ياخذ وقتك»
  yhalwis: 275.34, // «صار يهلوس»
  scratch: 275.63, // «داخل جلدك»
  s13: 276.2,
};

const BLUE = '#5AA8FF';
const GOLD = '#FCC018';
const RED = '#FF3B4E';
const OUT = '#14101C';
const CYANRIM = '#7FD8FF';
const LIB = 'ar-weird-brain/bg/study-table.jpg';
const HOSP = 'ar-weird-brain/bg/hospital-corridor.jpg';

// ─────────────────────────────── local helpers
const pop = (t: number, at: number) => popRef((t - at) / 0.3);
/** WordPop centred on cx (Arabic: right edge from the real word widths + WordPop's gaps) — as C03 */
const Centered: React.FC<{t: number; id: string; words: PopWord[]; y: number; size: number; cx?: number}> = ({t, id, words, y, size, cx = 960}) => {
  const ws = words.map((w) => textWidth(w.w, size));
  let total = 0;
  ws.forEach((w, i) => { total += w + (i < ws.length - 1 ? Math.max(size * 0.2, 0.085 * (w + ws[i + 1])) : 0); });
  return <WordPop t={t} id={id} words={words} y={y} size={size} right={cx + total / 2} />;
};
/** scale-around-a-point camera: world (cx, cy) lands on screen (sx, sy) at zoom z */
const camT = (cx: number, cy: number, z: number, sx = 960, sy = 540) => `translate(${sx} ${sy}) scale(${z}) translate(${-cx} ${-cy})`;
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
/** a small phone glyph (dark glass + blue screen) — for hips/tables (h = height) */
const MiniPhone: React.FC<{x: number; y: number; h: number; rot?: number; glow?: number}> = ({x, y, h, rot = 0, glow = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    {glow > 0 && <rect x={-h * 0.4} y={-h * 0.62} width={h * 0.8} height={h * 1.24} rx={h * 0.16} fill={BLUE} opacity={0.45 * glow} filter="blur(10px)" />}
    <rect x={-h * 0.27} y={-h / 2} width={h * 0.54} height={h} rx={h * 0.1} fill="#1A1838" stroke={OUT} strokeWidth={Math.max(3, h * 0.06)} />
    <rect x={-h * 0.21} y={-h * 0.42} width={h * 0.42} height={h * 0.82} rx={h * 0.06} fill={glow > 0 ? '#3A7AD8' : '#20305A'} />
    <rect x={-h * 0.16} y={-h * 0.38} width={h * 0.08} height={h * 0.3} rx={h * 0.04} fill="#FFFFFF" opacity={0.3} />
  </g>
);
/** a thought cloud with a dotted tail toward (tx, ty) — from C03 */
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
const BigChip: React.FC<{r: number; color: string; glyph: string; grey?: number}> = ({r, color, glyph, grey = 0}) => {
  const c = grey > 0 ? '#8A8AA0' : color;
  return (
    <g>
      <circle r={r * 1.7} fill={c} opacity={0.3} filter="blur(14px)" />
      <circle r={r} fill="#0E1638" stroke={c} strokeWidth={r * 0.14} />
      <circle r={r * 1.08} fill="none" stroke={OUT} strokeWidth={r * 0.07} />
      {CHIP_ICONS[glyph](r * 1.25)}
    </g>
  );
};

// ─────────────────────────────── S1 · 221.50 · «الاهتزاز الوهمي» — the board, socket 4 lights blue
export const S1: React.FC<{t: number}> = ({t}) => {
  const fo = flyOut(t, 222.95, 0, 1);
  return (
    <BoardStage t={t} id="c05b1" board={BOARD}>
      <g transform={`translate(${fo.dx} ${fo.dy})`} opacity={fo.o}>
        <Centered t={t} id="c05t1" y={950} size={120} words={[{w: 'الاهتزاز', at: T.s1}, {w: 'الوهمي', at: T.wahmi, tone: 'gold'}]} />
      </g>
    </BoardStage>
  );
};

// ─────────────────────────────── S2–S4 · the university library — one world (the plate fixed), our camera moves
const YOU = {x: 700, y: 1090, s: 1.25};
const POCKET: [number, number] = [YOU.x + 48 * YOU.s, YOU.y - 104 * YOU.s];
const PHONE_ON_TABLE: [number, number] = [1240, 880];
const LIB_CAM: [number, number, number, number][] = [
  [T.s2, 760, 700, 1.3], [T.tetla - 0.1, 740, 740, 1.38], [T.tetla + 0.6, 800, 760, 1.6],
  [T.s3, 960, 620, 1.12], [T.jawal, 960, 620, 1.12], [T.jawal + 0.9, 1040, 760, 1.3], [T.s4, 1040, 760, 1.3], [T.s4 + 2.4, 960, 560, 1.0],
];
const STUDENTS = [880, 1010, 1150, 1320, 1470, 1610, 1760, 1880];

const Library: React.FC<{t: number; day2?: boolean; crowd?: boolean}> = ({t, day2, crowd}) => {
  // S2: reading → hand to pocket → phone out (phoneHand). S3: reading → slap pocket → facepalm.
  const poses: [number, YouPose][] = day2
    ? [[0, 'phone'], [T.slap - 0.05, 'hold'], [T.slap + 0.45, 'phone']]
    : [[0, 'phone'], [T.fajah - 0.05, 'hold']];
  const outPhone = !day2 && t >= T.tetla - 0.05;
  const book = (!day2 && t < T.fajah - 0.05) || (day2 && (t < T.slap - 0.05 || t >= T.slap + 0.45));
  const buzzP = !day2 ? clamp01((t - T.yadak) / 0.15) * (1 - clamp01((t - T.fajah) / 0.3)) * 0.55 + clamp01((t - T.ihtaz) / 0.12) * (1 - clamp01((t - T.tetla) / 0.2)) : 0;
  const puff = day2 ? clamp01((t - T.slap) / 0.6) : 0;
  const ring = day2 ? clamp01((t - T.table) / 0.3) : 0;
  cueSfx('swish', 'c05-hand', !day2 && t >= T.fajah && t < T.fajah + 0.3, POCKET[0], {at: T.fajah, hit: 0.15});
  return (
    <g>
      <PlateWorld t={t} src={LIB} id="c05lib" look="natural" from={{x: 0.5, y: 0.5, s: 1}} to={{x: 0.5, y: 0.5, s: 1}} />
      <PlateFx t={t} kind="dust" density={0.5} color="#FFD27A" seed={5} />
      {day2 && <rect x={0} y={0} width={1920} height={1080} fill="#FFB547" opacity={0.06} />}
      {/* students behind the back table (heads + shoulders over its edge) */}
      {crowd && (
        <g>
          <defs><clipPath id="c05backtable"><rect x={700} y={0} width={1300} height={668} /></clipPath></defs>
          <g clipPath="url(#c05backtable)">
            {STUDENTS.map((sx, i) => {
              const q = pop(t, T.s4 + 0.4 + i * 0.09);
              if (q.o <= 0) return null;
              const role = (['student', 'woman', 'man', 'arabWoman', 'student', 'man', 'woman', 'student'] as const)[i];
              return (
                <g key={i} transform={`translate(${sx} 700) scale(${q.s}) translate(${-sx} -700)`} opacity={q.o}>
                  <StoryPerson x={sx} y={745} s={0.42} role={role} rim={CYANRIM} t={t + i * 0.6} id={`c05st${i}`} flip={i % 2 === 0} />
                </g>
              );
            })}
          </g>
        </g>
      )}
      {/* the phone lying on the table (another day) */}
      {day2 && !crowd && (
        <g>
          <ellipse cx={PHONE_ON_TABLE[0]} cy={PHONE_ON_TABLE[1] + 30} rx={90} ry={18} fill="#000" opacity={0.3} />
          <g transform={`translate(${PHONE_ON_TABLE[0]} ${PHONE_ON_TABLE[1]}) scale(1 0.62)`}>
            <MiniPhone x={0} y={0} h={150} rot={-72} glow={0.6 + 0.4 * Math.sin(t * 3)} />
          </g>
          {ring > 0 && <RevealRing t={t} at={T.table} x={PHONE_ON_TABLE[0]} y={PHONE_ON_TABLE[1]} r={150} color={GOLD} boom={false} />}
        </g>
      )}
      <YouPerson t={t} id="c05you" x={YOU.x} y={YOU.y} s={YOU.s} sit="chair" poses={poses} prop={book ? 'book' : undefined}
        phoneHand={outPhone} facepalm={day2 && t >= T.janbak} />
      <Buzz t={t} x={POCKET[0]} y={POCKET[1]} r={34} p={buzzP} />
      {!day2 && <Ripple t={t} at={T.ihtaz} x={POCKET[0]} y={POCKET[1]} r={140} />}
      {puff > 0 && puff < 1 && [0, 1, 2, 3].map((i) => (
        <circle key={i} cx={POCKET[0] + (i - 1.5) * 30 * (1 + puff)} cy={POCKET[1] - 20 - 50 * puff} r={14 + 16 * puff} fill="#E8E0D0" opacity={0.6 * (1 - puff)} />
      ))}
    </g>
  );
};

/** the phone close-up (screen space): empty glass, then ✖ message · ✖ bell · ✖ contact */
const BigPhone: React.FC<{t: number}> = ({t}) => {
  const u = ease.out(clamp01((t - T.tetla) / 0.5));
  if (u <= 0) return null;
  const x = 1280, y = lerp(1500, 560, u), w = 390, h = 760;
  const wake = clamp01((t - T.lashi) / 0.25);
  const icons: [number, string][] = [[T.msg, 'msg'], [T.notif, 'bell'], [T.ahad, 'person']];
  return (
    <g transform={`translate(${x} ${y}) rotate(${4 * (1 - u)})`}>
      <rect x={-w / 2 - 30} y={-h / 2 - 30} width={w + 60} height={h + 60} rx={80} fill={BLUE} opacity={0.35} filter="blur(26px)" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={58} fill="#15142A" stroke={OUT} strokeWidth={12} />
      <rect x={-w / 2 + 22} y={-h / 2 + 22} width={w - 44} height={h - 44} rx={40} fill={wake > 0 ? '#0F2350' : '#070B1C'} />
      <rect x={-w / 2 + 22} y={-h / 2 + 22} width={w - 44} height={h - 44} rx={40} fill={BLUE} opacity={0.12 * wake} />
      <rect x={-46} y={-h / 2 + 34} width={92} height={22} rx={11} fill="#05060F" />
      <path d={`M${-w / 2 + 50} ${-h / 2 + 120} L${-w / 2 + 120} ${-h / 2 + 60}`} stroke="#FFFFFF" strokeWidth={14} strokeLinecap="round" opacity={0.12} />
      {icons.map(([at, k], i) => {
        const q = pop(t, at - 0.12);
        if (q.o <= 0) return null;
        const iy = -230 + i * 230;
        const xk = t >= at ? pressIn((t - at) / 0.165) : {s: 1, o: 0};
        const grey = clamp01((t - at - 0.25) / 0.3);
        const col = grey > 0.5 ? '#6A6A82' : '#7FC4FF';
        return (
          <g key={k} transform={`translate(0 ${iy}) scale(${q.s})`} opacity={q.o}>
            <circle r={92} fill={col} opacity={0.18 * (1 - grey)} />
            <g opacity={1 - 0.45 * grey}>
              {k === 'msg' && <path d="M-62 -44 Q-62 -60 -46 -60 H46 Q62 -60 62 -44 V20 Q62 36 46 36 H-6 L-32 60 L-26 36 H-46 Q-62 36 -62 20 Z" fill={col} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />}
              {k === 'bell' && <g><path d="M-48 30 Q-44 -46 0 -54 Q44 -46 48 30 L62 46 H-62 Z" fill={col} stroke={OUT} strokeWidth={8} strokeLinejoin="round" /><circle cx={0} cy={60} r={14} fill={col} stroke={OUT} strokeWidth={6} /></g>}
              {k === 'person' && <g><circle cx={0} cy={-26} r={34} fill={col} stroke={OUT} strokeWidth={8} /><path d="M-60 58 Q-58 6 0 6 Q58 6 60 58 Z" fill={col} stroke={OUT} strokeWidth={8} strokeLinejoin="round" /></g>}
            </g>
            {xk.o > 0 && <g transform={`translate(70 -50) scale(${xk.s})`} opacity={xk.o}><Mark kind="cross" x={0} y={0} r={42} /></g>}
          </g>
        );
      })}
    </g>
  );
};

// S2 · 223.06 · «جالس، ويدك فجأة تروح لجيبك… الجوال اهتز… تطلعه… ولا شي»
export const S2: React.FC<{t: number}> = ({t}) => {
  const [cx, cy, z] = camKeys(t, LIB_CAM);
  const dim = clamp01((t - T.tetla) / 0.5);
  return (
    <g>
      <g transform={camT(cx, cy, z)} style={{filter: dim > 0 ? `blur(${(dim * 5).toFixed(2)}px)` : undefined}}>
        <Library t={t} />
      </g>
      {dim > 0 && <rect x={-100} y={-100} width={2120} height={1280} fill="#060A20" opacity={0.45 * dim} />}
      <BigPhone t={t} />
      <NPill text="ولا شي" x={600} y={300} size={56} kind="white" id="c05lashi" p={(t - T.lashi) / 0.3} />
    </g>
  );
};
// S3 · 230.92 · «وأحياناً تكتشف إن الجوال أصلاً على الطاولة جنبك»
export const S3: React.FC<{t: number}> = ({t}) => {
  const [cx, cy, z] = camKeys(t, LIB_CAM);
  return (
    <g transform={camT(cx, cy, z)}>
      <Library t={t} day2 />
    </g>
  );
};
// S4 · 234.14 · «باحثة اسمها ميشيل دروين سألت 290 طالب جامعي»
export const S4: React.FC<{t: number}> = ({t}) => {
  const [cx, cy, z] = camKeys(t, LIB_CAM);
  const dx = moveTo(t, T.s4, 2150, 1460, 1.0, ease.out);
  const walking = t < T.s4 + 0.95;
  const DY = 1040, DS = 0.95;
  return (
    <g>
      <g transform={camT(cx, cy, z)}>
        <Library t={t} day2 crowd />
        <ellipse cx={dx} cy={DY + 4} rx={90} ry={14} fill="#000" opacity={0.3} />
        <StoryPerson x={dx} y={DY} s={DS} role="woman" outfit="labcoat" hair="long" prop="clipboard" rim={CYANRIM} t={t} id="c05drouin"
          pose={walking ? 'walk' : t >= T.saalat ? 'talk' : 'idle'} flip />
      </g>
      <NPill text="ميشيل دروين" x={1470} y={985} size={48} kind="white" id="c05drp" p={(t - T.drouin + 0.1) / 0.3} />
      <Bubble t={t} at={T.saalat} lines={['؟']} x={1000} y={360} tx={1350} ty={620} size={64} />
      <CountNumber t={t} at={T.n290 - 0.1} value="290" x={720} y={220} size={150} id="c05n290" dur={0.9} />
      <NPill text="طالب جامعي" x={720} y={360} size={48} kind="white" id="c05stu" p={(t - T.students + 0.1) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── S5 · 238.40 · «و89% منهم قالوا إنهم حسوا بالاهتزاز الوهمي»
const GRID = {x: 1180, y: 560, cols: 10, rows: 10, cw: 86, ch: 78};
export const S5: React.FC<{t: number}> = ({t}) => {
  const dur = 1.64, at = T.n89 - 0.1;
  const p = clamp01((t - at) / dur);
  const k = t < at ? 0 : 0.03 + 0.97 * countCurve(p);
  const lit = p >= 1 ? 89 : Math.round(89 * k);
  const heads: React.ReactNode[] = [];
  for (let i = 0; i < 100; i++) {
    const r = Math.floor(i / GRID.cols), c = i % GRID.cols;
    // Arabic reading order: top row first, right → left
    const hx = GRID.x + ((GRID.cols - 1) / 2 - c) * GRID.cw, hy = GRID.y + (r - (GRID.rows - 1) / 2) * GRID.ch;
    const q = pop(t, T.s5 + 0.04 + (r + c) * 0.018);
    if (q.o <= 0) continue;
    const on = i < lit;
    const wave = clamp01((t - T.hassu - c * 0.03) / 0.25) * (1 - clamp01((t - T.hassu - c * 0.03 - 0.5) / 0.4));
    const jig = on && wave > 0 ? Math.sin(t * 70 + i) * 4 * wave : 0;
    heads.push(
      <g key={i} transform={`translate(${hx + jig} ${hy + Math.sin(t * 2 + i * 0.4) * 1.5}) scale(${q.s})`} opacity={q.o}>
        {on && <circle r={38} fill={BLUE} opacity={0.3 + 0.4 * wave} filter="blur(8px)" />}
        <path d="M-30 34 Q-30 8 0 8 Q30 8 30 34 Z" fill={on ? '#2F6FD0' : '#3A3A52'} stroke={OUT} strokeWidth={4} />
        <circle cx={0} cy={-10} r={18} fill={on ? '#16121F' : '#4A4A62'} stroke={on ? CYANRIM : '#6A6A82'} strokeWidth={4} />
        {on && wave > 0 && <path d="M-36 -18 Q-42 -6 -36 6 M36 -18 Q42 -6 36 6" fill="none" stroke="#BFE0FF" strokeWidth={4} strokeLinecap="round" opacity={wave} />}
      </g>,
    );
  }
  // little speech ticks over a few lit heads («قالوا»)
  const ticks = [3, 17, 26, 41, 58, 72, 85].map((i, j) => {
    const r = Math.floor(i / GRID.cols), c = i % GRID.cols;
    const hx = GRID.x + ((GRID.cols - 1) / 2 - c) * GRID.cw, hy = GRID.y + (r - (GRID.rows - 1) / 2) * GRID.ch;
    const bq = pop(t, T.qalu + j * 0.08);
    const fade = 1 - clamp01((t - T.hassu - 0.6) / 0.3);
    if (bq.o <= 0 || fade <= 0) return null;
    if (j % 3 === 0) cueSfx('tick', `c05-say-${j}`, t >= T.qalu + j * 0.08 && t < T.qalu + j * 0.08 + 0.2, hx, {at: T.qalu + j * 0.08, hit: 0.1});
    return (
      <g key={i} transform={`translate(${hx + 18} ${hy - 50}) scale(${bq.s})`} opacity={bq.o * fade}>
        <path d="M-26 -18 Q-26 -28 -16 -28 H16 Q26 -28 26 -18 V4 Q26 14 16 14 H-2 L-12 26 L-10 14 H-16 Q-26 14 -26 4 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={4} />
        <path d="M-12 -8 L-4 -16 L4 0 L12 -8" fill="none" stroke="#2F6FD0" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    );
  });
  cueSfx('pop', 'c05-grid', t >= T.s5 + 0.04 && t < T.s5 + 0.3, GRID.x, {at: T.s5 + 0.04, hit: 0.12});
  return (
    <g>
      <NightSky t={t} id="c05sky5" />
      <ellipse cx={GRID.x} cy={GRID.y} rx={620} ry={480} fill={BLUE} opacity={0.12} filter="blur(40px)" />
      <g opacity={0.5}><Rays t={t} id="c05rays5" x={420} y={500} tone="cyan" /></g>
      {heads}
      {ticks}
      <Ripple t={t} at={T.hassu} x={GRID.x} y={GRID.y} r={560} n={2} sy={0.85} />
      <CountNumber t={t} at={at} value="89%" x={420} y={500} size={170} id="c05n89" dur={dur} />
    </g>
  );
};

// ─────────────────────────────── S6 · 242.10 · the hospital: Rothberg + his staff; «لا تسميها متلازمة»
const DOC = {y: 1010, s: 1.05};
const STAFF = [
  {x: 560, role: 'nurse' as const, at: 0},
  {x: 360, role: 'doctor' as const, at: 0.25},
  {x: 1560, role: 'man' as const, outfit: 'scrubs' as const, at: 0.5},
];
export const S6: React.FC<{t: number}> = ({t}) => {
  const dx = moveTo(t, T.s6, 1500, 1120, 0.9, ease.out);
  const walking = t < T.s6 + 0.85;
  const clip = pop(t, T.daras);
  return (
    <g>
      <PlateWorld t={t} src={HOSP} id="c05hosp" look="natural" at={T.s6} dur={5.6} from={{x: 0.5, y: 0.52, s: 1.04}} to={{x: 0.5, y: 0.5, s: 1.1}} />
      <PlateFx t={t} kind="dust" density={0.35} color="#CFE8FF" seed={6} />
      {STAFF.map((st, i) => {
        const at = T.staff + st.at;
        const q = pop(t, at - 0.15);
        if (q.o <= 0) return null;
        const bz = clamp01((t - at) / 0.1) * (1 - clamp01((t - at - 0.7) / 0.3));
        cueSfx('pop', `c05-staff-${i}`, t >= at - 0.15 && t < at + 0.1, st.x, {at: at - 0.15, hit: 0.12});
        const hip: [number, number] = [st.x + 58 * 0.82, 930 - 120 * 0.82];
        return (
          <g key={i}>
            <g transform={`translate(${st.x} 930) scale(${q.s}) translate(${-st.x} -930)`} opacity={q.o}>
              <ellipse cx={st.x} cy={934} rx={70} ry={12} fill="#000" opacity={0.25} />
              <StoryPerson x={st.x} y={930} s={0.82} role={st.role} outfit={st.outfit} rim={CYANRIM} t={t + i} id={`c05sf${i}`} flip={i === 2} />
              <MiniPhone x={hip[0]} y={hip[1]} h={46} glow={bz} />
            </g>
            <Buzz t={t} x={hip[0]} y={hip[1]} r={26} p={bz} />
          </g>
        );
      })}
      <ellipse cx={dx} cy={DOC.y + 4} rx={100} ry={16} fill="#000" opacity={0.3} />
      <StoryPerson x={dx} y={DOC.y} s={DOC.s} role="doctor" glasses rim={CYANRIM} t={t} id="c05roth" flip
        prop={clip.o > 0 ? 'clipboard' : undefined} pose={walking ? 'walk' : t >= T.latsam - 0.1 ? 'up' : t >= T.daras ? 'hold' : 'idle'} />
      <NPill text="مايكل روثبرغ" x={1120} y={500} size={48} kind="white" id="c05rothp" p={(t - T.roth + 0.1) / 0.3} />
      <StrikeSwap t={t} at={T.latsam - 0.05} strikeAt={T.strike} swapAt={9999} from="متلازمة" to="هلوسة لمسية" x={960} y={250} size={90} id="c05ss" />
    </g>
  );
};

// ─────────────────────────────── S7 · 247.64 · «سمّها باسمها الحقيقي: هلوسة لمسية… مخك حس بشي مو موجود»
const HAND = {x: 1060, y: 820};
const PalmHand: React.FC<{t: number}> = ({t}) => {
  const u = ease.out(clamp01((t - T.mukhak + 0.1) / 0.5));
  if (u <= 0) return null;
  const y = lerp(1300, HAND.y, u);
  const fingers: [number, number, number, number][] = [[-96, -150, 46, 190], [-34, -196, 48, 240], [30, -186, 48, 230], [90, -146, 44, 180]];
  const shape = (
    <g>
      <path d="M-130 -60 Q-140 90 -40 130 H60 Q150 90 140 -60 Z" />
      {fingers.map(([fx, fy, w, h], i) => <rect key={i} x={fx - w / 2} y={fy - 20} width={w} height={h} rx={w / 2} />)}
      <rect x={-210} y={-70} width={50} height={170} rx={25} transform="rotate(-40 -185 15)" />
    </g>
  );
  return (
    <g transform={`translate(${HAND.x} ${y})`}>
      <g fill={BLUE} opacity={0.35} filter="blur(18px)">{shape}</g>
      <g fill="#0C1E4A" stroke={OUT} strokeWidth={16}>{shape}</g>
      <g fill="#123372" stroke="#8CC8FF" strokeWidth={6}>{shape}</g>
      <rect x={-60} y={150} width={120} height={300} fill="#123372" stroke="#8CC8FF" strokeWidth={6} />
    </g>
  );
};
export const S7: React.FC<{t: number}> = ({t}) => {
  const dy = moveTo(t, T.s7 + 0.1, 0, -60, 0.8);
  const ghost = t >= T.hass && t < T.mumawjud + 0.25 ? (t < T.mumawjud ? clamp01((t - T.hass) / 0.2) * (rand(Math.floor(t * 18)) > 0.25 ? 1 : 0.35) : 1 - clamp01((t - T.mumawjud) / 0.25)) : 0;
  const poof = clamp01((t - T.mumawjud) / 0.6);
  cueSfx('popup', 'c05-hand-in', t >= T.mukhak && t < T.mukhak + 0.3, HAND.x, {at: T.mukhak, hit: 0.2});
  return (
    <g>
      <NightSky t={t} id="c05sky7" />
      <ellipse cx={960} cy={420} rx={700} ry={420} fill={BLUE} opacity={0.14} filter="blur(40px)" />
      <g opacity={0.7}><Rays t={t} id="c05rays7" x={960} y={400} tone="cyan" /></g>
      <PalmHand t={t} />
      <Ripple t={t} at={T.hass} x={HAND.x} y={HAND.y - 10} r={180} n={4} sy={0.7} />
      <Ripple t={t} at={T.hass + 0.3} x={HAND.x} y={HAND.y - 10} r={180} n={2} sy={0.7} />
      {ghost > 0 && (
        <g opacity={ghost} transform={`translate(${HAND.x} ${HAND.y - 30})`}>
          <rect x={-70} y={-130} width={140} height={260} rx={24} fill="none" stroke="#DDF0FF" strokeWidth={8} strokeDasharray="22 14" />
          <Buzz t={t} x={0} y={0} r={90} p={1} color="#DDF0FF" />
        </g>
      )}
      {poof > 0 && poof < 1 && [0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i / 6) * Math.PI * 2 + 0.4, d = 40 + 170 * ease.out(poof);
        return <Sparkle key={i} x={HAND.x + Math.cos(a) * d} y={HAND.y - 30 + Math.sin(a) * d * 0.8} r={22 * (1 - poof)} o={1 - poof} color="#DDF0FF" />;
      })}
      <g transform={`translate(0 ${dy})`}>
        <StrikeSwap t={t} at={T.latsam - 0.05} strikeAt={T.strike} swapAt={T.halwasa} from="متلازمة" to="هلوسة لمسية" x={960} y={250} size={90} id="c05ss" />
      </g>
      <RevealRing t={t} at={T.halwasa} x={960} y={250 - 60 + 207} r={330} color={GOLD} />
    </g>
  );
};

// ─────────────────────────────── S8–S11 · the mind: thousands of signals vs the gate
const GATE = {x: 900, y: 560};
const ITEMS: GateItem[] = [
  {key: 'thread', color: '#7FE6FF', draw: 'thread'},
  {key: 'twitch', color: '#B27CFF', draw: 'twitch'},
  {key: 'itch', color: '#57D9FA', draw: 'itch'},
  {key: 'dot', color: '#8CC8FF', draw: 'dot'},
];
const ALARM_ITEMS: GateItem[] = [{key: 'itch', color: '#9A9AB0', draw: 'itch'}, ...ITEMS.slice(1)];
const NAMED: {at: number; glyph: string; name: string; x: number; color: string}[] = [
  {at: T.thawb, glyph: 'thread', name: 'احتكاك الثوب', x: 1720, color: '#7FE6FF'},
  {at: T.adala, glyph: 'twitch', name: 'عضلة تنقبض', x: 1420, color: '#B27CFF'},
  {at: T.hakka, glyph: 'itch', name: 'حكّة بسيطة', x: 1120, color: '#57D9FA'},
];
const GateScene: React.FC<{t: number}> = ({t}) => {
  const trashO = 1 - clamp01((t - T.guard) / 0.3);
  const guardO = clamp01((t - T.guard) / 0.3);
  const lamp = clamp01((t - T.yataallam - 0.3) / 0.3);
  return (
    <g>
      <MindWorld t={t} id="c05mind" tone="blue" floor={900} />
      {trashO > 0 && (
        <g opacity={trashO}>
          {/* sparse at first («يرسل لمخك»), then thousands («آلاف») */}
          <SignalGate t={t} id="c05g1" x={GATE.x} y={GATE.y} kind="trash" items={ITEMS} rate={1.6} at={T.yursil + 2.38} seed={2} />
          <SignalGate t={t} id="c05g2" x={GATE.x} y={GATE.y} kind="trash" items={ITEMS} rate={5.5} at={T.s9 + 2.38} seed={7} counter={{at: T.s9, text: 'آلاف'}} out={T.yataallam} />
        </g>
      )}
      {guardO > 0 && (
        <g opacity={guardO}>
          <SignalGate t={t} id="c05g3" x={GATE.x} y={GATE.y} kind="guard" items={ALARM_ITEMS} rate={2.2} at={T.guard} seed={4} alarmAt={[T.alarm]} alarmKey="itch" />
        </g>
      )}
      {/* the gate's lamp: violet → amber («important») */}
      <g transform={`translate(${GATE.x} ${GATE.y - 290})`}>
        <circle r={30} fill={lamp > 0 ? '#FFB547' : '#B27CFF'} opacity={0.4} filter="blur(10px)" />
        <circle r={18} fill={lamp > 0 ? '#FFC96A' : '#6A4AB0'} stroke={OUT} strokeWidth={5} />
      </g>
      {guardO > 0 && guardO < 1 && <RevealRing t={t} at={T.guard} x={GATE.x + 210} y={GATE.y + 120} r={220} color={CYANRIM} boom={false} />}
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
      cueSfx('swish', `c05-named-${i}`, t >= n.at - 0.4 && t < n.at - 0.1, n.x, {at: n.at - 0.4, hit: 0.25});
      cueSfx('thump', `c05-bin-${i}`, t >= fallAt + 0.55 && t < fallAt + 0.8, GATE.x, {at: fallAt + 0.58, hit: 0.03});
      if (fall >= 1) return null;
      return (
        <g key={i}>
          <g transform={`translate(${fx} ${fy}) rotate(${fall * 120}) scale(${s})`} opacity={1 - clamp01((fall - 0.8) / 0.2)}>
            <BigChip r={74} color={n.color} glyph={n.glyph} />
          </g>
          {fall <= 0.05 && <NPill text={n.name} x={n.x} y={i === 1 ? 470 : 390} size={48} kind="white" id={`c05nm${i}`} p={(t - n.at + 0.05) / 0.3} />}
        </g>
      );
    })}
  </g>
);
/** the phone-buzz chip with the gold envelope («يتعلم إن الاهتزاز يعني رسالة مهمة») */
const LearnChip: React.FC<{t: number}> = ({t}) => {
  if (t < T.yataallam - 0.5 || t > T.guard + 0.4) return null;
  const [x, y] = move(t, T.yataallam - 0.5, [2050, 420], [1420, 380], 0.5, ease.out);
  const env = pop(t, T.yataallam);
  const o = 1 - clamp01((t - T.guard) / 0.35);
  cueSfx('ding', 'c05-env', t >= T.yataallam && t < T.yataallam + 0.3, 1420, {at: T.yataallam, hit: 0.05});
  return (
    <g opacity={o}>
      <g transform={`translate(${x + Math.sin(t * 50) * 3} ${y})`}><BigChip r={66} color={BLUE} glyph="buzz" /></g>
      {env.o > 0 && <g transform={`translate(${x} ${y - 150}) scale(${env.s})`} opacity={env.o}><Envelope x={0} y={0} w={150} rot={-6} /><Sparkle x={70} y={-50} r={20} o={1} color={GOLD} /></g>}
    </g>
  );
};
/** the guard's nerves: sweat drops + a darting torch flicker; the «إنذار!» pill + the red buzz stamp on the chip */
const GUARD_HEAD: [number, number] = [GATE.x + 210, GATE.y + 330 - 330 * 0.72];
/** the «إنذار!» pill's world spot (above the guard's chip) */
const ALARM_P: [number, number] = [GATE.x + 150 / 2 + 28 * 1.6 + 40, GATE.y - 90 - 130];
const Nerves: React.FC<{t: number; pill?: boolean}> = ({t, pill = true}) => {
  const on = clamp01((t - T.mutawattir) / 0.2);
  const stamp = t >= T.alarm ? pressIn((t - T.alarm) / 0.165) : {s: 1, o: 0};
  const chipX = GATE.x + 150 / 2 + 28 * 1.6, chipY = GATE.y - 90;
  cueSfx('swish', 'c05-nerves', t >= T.mutawattir && t < T.mutawattir + 0.3, GUARD_HEAD[0], {at: T.mutawattir, hit: 0.1});
  return (
    <g>
      {on > 0 && [0, 1, 2].map((i) => {
        const cyc = ((t - T.mutawattir) * 1.6 + i / 3) % 1;
        return <path key={i} transform={`translate(${GUARD_HEAD[0] + (i - 1) * 50 + cyc * (i - 1) * 40} ${GUARD_HEAD[1] - 40 + cyc * 120})`} d="M0 -14 Q10 2 0 10 Q-10 2 0 -14 Z" fill="#BFE8FF" stroke={OUT} strokeWidth={3} opacity={on * (1 - cyc)} />;
      })}
      {on > 0 && t < T.alarm && (
        <path d={`M${GUARD_HEAD[0] + 30} ${GUARD_HEAD[1] + 60} L${GUARD_HEAD[0] + 560} ${GATE.y - 260 + Math.sin(t * 9) * 160} L${GUARD_HEAD[0] + 560} ${GATE.y - 120 + Math.sin(t * 9) * 160} Z`} fill="#FFF4C8" opacity={0.12 * on} />
      )}
      {stamp.o > 0 && (
        <g transform={`translate(${chipX} ${chipY - 4}) scale(${stamp.s})`} opacity={stamp.o * (1 - clamp01((t - T.alarm - 2.2) / 0.4))}>
          <path d="M-30 0 L-14 -16 L0 14 L14 -16 L30 0" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {pill && <NPill text="إنذار!" x={ALARM_P[0]} y={ALARM_P[1]} size={52} kind="red" id="c05alarmp" p={(t - T.alarm) / 0.3} />}
    </g>
  );
};
const MIND_CAM: [number, number, number, number][] = [
  [T.s9, 960, 540, 1.0], [T.s10, 960, 540, 1.0], [T.s10 + 0.9, 1060, 470, 1.3], [T.guard - 0.1, 1060, 470, 1.3], [T.guard + 0.6, 1060, 580, 1.3], [T.s11, 1060, 580, 1.3], [T.s11 + 0.5, 1130, 680, 2.0],
];
const Mind: React.FC<{t: number; children?: React.ReactNode}> = ({t, children}) => {
  const [cx, cy, z] = camKeys(t, MIND_CAM);
  return (
    <g transform={camT(cx, cy, z)}>
      <GateScene t={t} />
      {children}
    </g>
  );
};

// S8 · 252.56 · «التفسير الأشهر…» — the dive into your head
const DIVE = {x: 960, y: 1150, s: 2.4};
const headY = DIVE.y - 330 * DIVE.s;
export const S8: React.FC<{t: number}> = ({t}) => {
  const P = {at: T.dive, dur: 0.9, x: DIVE.x, y: headY, r: 78 * DIVE.s};
  return (
    <g>
      <g transform={portalT(t, P)}>
        <rect x={-200} y={-200} width={2320} height={1480} fill="#081436" />
        <Bokeh t={t} n={30} color={BLUE} seed={5} />
        <YouPerson t={t} id="c05you8" x={DIVE.x} y={DIVE.y} s={DIVE.s} pose="think" />
      </g>
      <HeadPortal t={t} id="c05portal8" {...P} rim={BLUE}>
        <GateScene t={t} />
      </HeadPortal>
    </g>
  );
};
// S9 · 255.06 · «آلاف الإحساسات… احتكاك الثوب، عضلة تنقبض، حكّة بسيطة… يرميها في الزبالة»
export const S9: React.FC<{t: number}> = ({t}) => (
  <Mind t={t}>
    <NamedChips t={t} />
  </Mind>
);
// S10 · 262.72 · «يتعلم… يتحول لحارس أمن متوتر… يعلنها إنذار»
export const S10: React.FC<{t: number}> = ({t}) => (
  <Mind t={t}>
    <LearnChip t={t} />
    <Nerves t={t} />
  </Mind>
);
/** S11 pushes in to 2×: the «إنذار!» pill follows its world spot on screen, held inside the frame (never cut at the top) */
const AlarmPillScreen: React.FC<{t: number}> = ({t}) => {
  const [cx, cy, z] = camKeys(t, MIND_CAM);
  // it slides right, clear of the thought cloud, as the camera pushes in
  const k = ease.inOut(clamp01((t - T.s11) / 0.5));
  const sx = lerp(z * (ALARM_P[0] - cx) + 960, 1200, k), sy = Math.max(200, z * (ALARM_P[1] - cy) + 540);
  return <NPill text="إنذار!" x={sx} y={sy} size={52 * 1.3} kind="red" id="c05alarmp" p={(t - T.alarm) / 0.3} />;
};
// S11 · 270.28 · «بدل ما يفوّت رسالة، يفضّل يخترع وحدة» — close on the guard
export const S11: React.FC<{t: number}> = ({t}) => {
  const xk = t >= T.yfawwit ? pressIn((t - T.yfawwit) / 0.165) : {s: 1, o: 0};
  const sneak = clamp01((t - T.s11 - 0.1) / 1.2);
  const chipQ = pop(t, T.yakhtari - 0.25);
  const draw = ease.inOut(clamp01((t - T.yakhtari) / 0.55));
  const red = clamp01((t - T.wahda) / 0.15);
  const relief = clamp01((t - T.wahda - 0.2) / 0.4);
  const C = {x: 640, y: 720};
  cueSfx('scribble', 'c05-draw', t >= T.yakhtari && t < T.yakhtari + 0.3, C.x, {at: T.yakhtari, hit: 0.05});
  cueSfx('ping', 'c05-beep', t >= T.wahda && t < T.wahda + 0.3, C.x, {at: T.wahda, hit: 0.03});
  return (
    <g>
      <Mind t={t}>
        <Nerves t={t} pill={false} />
      </Mind>
      <AlarmPillScreen t={t} />
      <ThoughtCloud id="c05th11" x={620} y={330} w={560} h={360} tx={880} ty={380} p={clamp01((t - T.s11) / 0.33)}>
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
      {relief > 0 && relief < 1 && [0, 1, 2].map((i) => (
        <circle key={i} cx={1180 + 60 + i * 26} cy={420 - 70 * relief - i * 10} r={16 + 22 * relief} fill="#FFFFFF" opacity={0.6 * (1 - relief)} />
      ))}
    </g>
  );
};

// ─────────────────────────────── S12 · 273.14 · reverse portal → «الجوال ما يكفيه إنه ياخذ وقتك… صار يهلوس داخل جلدك»
const CLOSE = {x: 720, y: 1300, s: 2.5};
const closeHead = {x: CLOSE.x, y: CLOSE.y - 330 * CLOSE.s, r: 78 * CLOSE.s};
const TPHONE: [number, number] = [1380, 930];
const ARM_PATH = 'M1300 930 Q1150 990 1000 950 T860 880 Q860 800 880 760';
const Desk: React.FC<{t: number}> = ({t}) => {
  const glow = clamp01((t - T.jawal2) / 0.3);
  const clockU = clamp01((t - T.waqtak) / 0.55);
  const [kx, ky] = move(t, T.waqtak, [1240, 300], [TPHONE[0], TPHONE[1] - 20], 0.55, ease.in);
  const clockQ = pop(t, T.s12 + 0.7);
  const crawl = ease.inOut(clamp01((t - T.yhalwis) / 0.5));
  const scratch = t >= T.scratch;
  cueSfx('swoosh', 'c05-slurp', t >= T.waqtak && t < T.waqtak + 0.3, TPHONE[0], {at: T.waqtak, hit: 0.4});
  cueSfx('swish', 'c05-crawl', t >= T.yhalwis && t < T.yhalwis + 0.3, 1100, {at: T.yhalwis, hit: 0.2});
  return (
    <g>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#081436" />
      <Bokeh t={t} n={30} color={BLUE} seed={9} />
      <YouPerson t={t} id="c05you12" x={CLOSE.x} y={CLOSE.y} s={CLOSE.s}
        poses={[[0, 'idle'], [T.yhalwis, 'shock'], [T.scratch, 'hold']]} />
      {/* the table edge in front */}
      <rect x={-100} y={900} width={2120} height={60} rx={12} fill="#8A5E44" stroke={OUT} strokeWidth={9} />
      <rect x={-100} y={955} width={2120} height={200} fill="#5E3E2E" stroke={OUT} strokeWidth={9} />
      <rect x={-100} y={908} width={2120} height={12} fill="#FFFFFF" opacity={0.12} />
      <ellipse cx={TPHONE[0]} cy={TPHONE[1] + 8} rx={150} ry={20} fill="#000" opacity={0.35} />
      <g transform={`translate(${TPHONE[0]} ${TPHONE[1] - 30}) scale(1 0.55)`}>
        <MiniPhone x={0} y={0} h={240} rot={-80} glow={glow * (0.7 + 0.3 * Math.sin(t * 4))} />
      </g>
      {glow > 0 && <Ripple t={t} at={T.jawal2} x={TPHONE[0]} y={TPHONE[1] - 30} r={170} sy={0.4} n={2} />}
      {clockQ.o > 0 && clockU < 1 && (
        <g transform={`translate(${t < T.waqtak ? 1240 : kx} ${(t < T.waqtak ? 300 + Math.sin(t * 2.5) * 10 : ky)}) scale(${clockQ.s * (1 - 0.85 * clockU)}) rotate(${clockU * 260})`} opacity={clockQ.o}>
          <circle r={110} fill={GOLD} opacity={0.4} filter="blur(16px)" />
          <circle r={88} fill="#FFE07A" stroke={OUT} strokeWidth={9} />
          <circle r={70} fill="#FFF6D8" stroke="#C98A06" strokeWidth={5} />
          <path d={`M0 0 L0 -50 M0 0 L${Math.sin(t * 3) * 36} ${-Math.cos(t * 3) * 36}`} stroke={OUT} strokeWidth={8} strokeLinecap="round" />
          <circle r={8} fill={OUT} />
        </g>
      )}
      {crawl > 0 && (
        <g>
          <path d={ARM_PATH} fill="none" stroke={BLUE} strokeWidth={22} strokeLinecap="round" opacity={0.35} pathLength={1} strokeDasharray={`${crawl} 1`} filter="blur(6px)" />
          <path d={ARM_PATH} fill="none" stroke="#BFE0FF" strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={`${crawl} 1`} />
          {[0, 1, 2].map((i) => {
            const u = clamp01(crawl * 1.1 - i * 0.12);
            return u > 0 && u < 1 ? <Sparkle key={i} x={lerp(1300, 880, u)} y={lerp(930, 760, u * u)} r={18} o={1} color="#DDF0FF" /> : null;
          })}
        </g>
      )}
      {scratch && [0, 1, 2].map((i) => (
        <path key={i} d={`M${790 + i * 28} ${640 + Math.sin(t * 30 + i) * 8} l18 -26`} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.85} />
      ))}
    </g>
  );
};
export const S12: React.FC<{t: number}> = ({t}) => {
  const P = {at: T.s12, dur: 0.9, x: closeHead.x, y: closeHead.y, r: closeHead.r, reverse: true};
  const inPortal = t < T.s12 + 0.9;
  return (
    <g>
      <g transform={inPortal ? portalT(t, P) : undefined}>
        <Desk t={t} />
      </g>
      {inPortal && (
        <HeadPortal t={t} id="c05portal12" {...P} rim={BLUE}>
          <Mind t={t}><Nerves t={t} /></Mind>
        </HeadPortal>
      )}
    </g>
  );
};

// ─────────────────────────────── S13 · 276.20 · back to the board — the smartphone snaps into socket 4
export const S13: React.FC<{t: number}> = ({t}) => <BoardStage t={t} id="c05b13" board={BOARD} />;

