// Custom shots for C06 «بادر-ماينهوف» (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the
// shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// SAFETY: «بادر-ماينهوف» is only a WORD (letter, newspaper, stickers) — no images of the group, nothing violent.
import React from 'react';
import {staticFile} from 'remotion';
import {clamp01, ease, flyOut, lerp, phaseOf, popRef, pressIn, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, NPill, NightSky, RevealRing, Sparkle, WordPop, YearBadge, textWidth} from '../../../kit/night';
import type {PopWord} from '../../../kit/night';
import {Bokeh, Bubble, Flash, Mark, Rays} from '../../../kit/night-fx';
import {HoloRing, RoomWorld, StoryPerson, SunsetWorld} from '../../../kit/night-worlds';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {MysteryTile} from '../../../kit/night-props';
import {MarkPill} from '../../../kit/night-data';
import {Newspapers, PaperStorm, StoryTable} from '../../../kit/night-story';
import {DownArrows, Finger, LikeButton} from '../../../kit/night-cta';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {ArtIcon, BoardStage, HeadPortal, MindWorld, SignalGate, YouPerson, drawBrain, portalT} from '../shared';
import type {BrainBoardProps, GateItem} from '../shared';
import boardJson from '../../../../videos/ar-weird-brain/board.json';

const BOARD = boardJson as unknown as Omit<BrainBoardProps, 't' | 'id'>;

const T = {
  s1: 277.1, // «بادر-ماينهوف» (title)
  s2: 277.98, // «تقرر تشتري»
  car: 279.5, // «سيارة»
  colour: 280.55, // «بلون»
  red: 280.9, // «معين»
  s3: 281.78, // «وفجأة»
  find: 282.35, // «تلقاها»
  signal: 283.3, // «إشارة»
  country: 284.0, // «كأن البلد كلها»
  week: 286.0, // «نفس الأسبوع»
  s4: 286.7, // «أو تتعلم»
  word: 287.4, // «كلمة جديدة»
  tomorrow: 288.5, // «وبكرة»
  series: 289.6, // «مسلسل»
  clip: 290.45, // «مقطع»
  friend: 291.3, // «لسان خويك»
  s5: 292.2, // «وتقول»
  subhan: 292.45, // «سبحان الله»
  chance: 293.7, // «صدفة؟»
  s6: 294.68, // «لا»
  named: 295.2, // «ظاهرة لها اسم»
  weird: 297.7, // «الغريب»
  name: 298.4, // «بادر-ماينهوف»
  s7: 299.2, // «سنة»
  year: 299.7, // badge slams in (spoken «1994» 299.88)
  terry: 302.25, // «تيري مولين» (spoken 302.40; desk slides in 301.65–302.2)
  letter: 303.35, // «رسالة»
  paper: 303.85, // «لجريدة أمريكية»
  s8: 305.04, // «يقول فيها»
  group: 306.75, // «جماعة ألمانية»
  inked: 308.2, // «بادر-ماينهوف»
  once: 309.2, // «مرة وحدة»
  after: 310.7, // «وبعدها صار يلاقي»
  s9: 312.68, // «القراء»
  send: 313.7, // «يرسلون»
  similar: 314.35, // «قصص مشابهة»
  stuck: 315.75, // «والاسم لصق»
  s10: 316.37, // «وبعدها»
  years: 316.85, // «بسنين»
  linguist: 317.4, // «عالم لغويات»
  stanford: 318.65, // «ستانفورد»
  zwicky: 319.65, // «أرنولد زويكي»
  gave: 320.55, // «أعطاها»
  illusion: 322.35, // «وهم التكرار»
  s11: 323.64, // «السيارة»
  notMore: 324.3, // «ما زادت»
  wordK: 324.8, // «والكلمة»
  trend: 325.95, // «ترند»
  you: 326.35, // «اللي تغيّر هو انت»
  brain: 328.05, // «مخك» (HeadPortal)
  s12: 329.18, // inside
  details: 330.2, // «التفاصيل»
  burst: 331.6, // «عشان ما ينفجر»
  s13: 332.62, // «بس أول ما يعرف»
  thing: 333.8, // «شي معين»
  important: 334.6, // «مهم لك»
  open: 335.3, // «يفتح له الفلتر»
  everywhere: 336.45, // «يلقطه في كل مكان»
  city: 337.0,
  s14: 338.16, // «وبعدها يدخل»
  bias: 339.2, // «انحياز التأكيد»
  see: 340.85, // «تشوفها»
  saw: 341.55, // «شفت؟»
  missed: 343.05, // «والمرات اللي ما شفتها»
  notCount: 344.85, // «ما تنحسب»
  s15: 345.76, // «والحلو في السالفة» (reverse portal)
  bill: 347.8, // «بادر-ماينهوف»
  plateNo: 348.55, // «يعني من اليوم»
  more: 349.3, // «بتشوفه»
  all: 350.2, // «في كل مكان»
  s16: 350.82, // «وبمناسبة»
  things: 351.6, // «الأشياء اللي تشوفها»
  like: 353.05, // «زر اللايك»
  under: 354.25, // «تحت المقطع»
  press: 355.05, // «طقه الحين»
  share: 356.0, // «يوصّل المقطع لغيرك»
  s17: 358.2, // «وخلنا نكمل»
  snap: 358.4,
  tag: 359.2, // «لأن اللي جاي»
  next: 360.3, // «أغرب»
};

const SLUG = 'ar-weird-brain';
const BG = (n: string) => `${SLUG}/bg/${n}.jpg`;
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const GOLD = '#FCC018';
const RED = '#FF5A4E';
const OUT = '#14101C';
const CYANRIM = '#7FD8FF';
const DUSK = '#FF9A4A';
const FONT = 'Baloo Bhaijaan 2';
const NAME = 'بادر-ماينهوف';
const CAR_AR = 1.915;

// ─────────────────────────────── helpers
const p3 = (t: number, at: number) => (t - at) / 0.3;
/** the reference pop around (x, y), with its sound; `out` shrinks it back (0.2 s) */
const Pop: React.FC<{t: number; at: number; x: number; y: number; k: string; sfx?: string | null; out?: number; rot?: number; children: React.ReactNode}> = ({t, at, x, y, k, sfx = 'pop', out, rot = 0, children}) => {
  if (t < at) return null;
  if (sfx) cueSfx(sfx, `c06-${k}`, t >= at && t < at + 0.3, x, {at, hit: 0.125});
  const q = popRef(p3(t, at));
  const o = out !== undefined ? 1 - clamp01((t - out) / 0.2) : 1;
  if (o <= 0) return null;
  const s = q.s * (out !== undefined ? lerp(1, 0.4, ease.in(clamp01((t - out) / 0.2))) : 1);
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s}) translate(${-x} ${-y})`} opacity={q.o * o}>{children}</g>;
};
/** WordPop centred on cx */
const Centered: React.FC<{t: number; id: string; words: PopWord[]; y: number; size: number; cx?: number; out?: number}> = ({t, id, words, y, size, cx = 960, out}) => {
  const ws = words.map((w) => textWidth(w.w, size));
  let total = 0;
  ws.forEach((w, i) => { total += w + (i < ws.length - 1 ? Math.max(size * 0.2, 0.085 * (w + ws[i + 1])) : 0); });
  return <WordPop t={t} id={id} words={words} y={y} size={size} right={cx + total / 2} out={out} />;
};
/** scale-around-a-point camera: world (cx, cy) lands on screen (sx, sy) at zoom z */
const camT = (cx: number, cy: number, z: number, sx = 960, sy = 540) => `translate(${sx} ${sy}) scale(${z}) translate(${-cx} ${-cy})`;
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

/** plate view (C02): focus (fx, fy) 0..1 + scale; plateXf maps the plate's own 1920×1080 frame to the screen */
type PV = {x: number; y: number; s: number};
type VK = [number, number, number, number, number?];
const viewAt = (t: number, K: VK[]): PV => {
  let c: PV = {x: K[0][1], y: K[0][2], s: K[0][3]};
  for (let i = 1; i < K.length; i++) {
    const [at, x, y, s, d = 0.8] = K[i];
    if (t < at) break;
    const k = ease.inOut(clamp01((t - at) / d));
    c = {x: lerp(c.x, x, k), y: lerp(c.y, y, k), s: lerp(c.s, s, k)};
  }
  return c;
};
const plateXf = (v: PV) => {
  const w = 1920 * v.s, h = 1080 * v.s;
  const left = Math.min(0, Math.max(1920 - w, 960 - v.x * w)), top = Math.min(0, Math.max(1080 - h, 540 - v.y * h));
  return {left, top, s: v.s, tf: `translate(${left.toFixed(1)} ${top.toFixed(1)}) scale(${v.s.toFixed(4)})`, pt: (x: number, y: number): [number, number] => [left + x * v.s, top + y * v.s]};
};
const Plate: React.FC<{t: number; id: string; name: string; v: PV; dust?: string}> = ({t, id, name, v, dust = '#FFC48A'}) => (
  <g>
    <PlateWorld t={t} src={BG(name)} id={id} at={0} dur={1} from={v} to={v} look="natural" />
    <PlateFx t={t} kind="dust" density={0.6} seed={6} color={dust} />
  </g>
);

/** the red-car art, repainted with a CSS filter (crossfade `to` by k) — (x, y) = centre, w = width */
type Paint = 'red' | 'grey' | 'white' | 'blue' | 'black' | 'gold';
const PAINT: Record<Paint, string> = {
  red: 'none',
  grey: 'grayscale(1) brightness(1.05)',
  white: 'grayscale(1) brightness(1.85)',
  blue: 'hue-rotate(215deg) saturate(1.2)',
  black: 'grayscale(1) brightness(0.42)',
  gold: 'sepia(1) saturate(4) hue-rotate(-14deg) brightness(1.2)',
};
const CarImg: React.FC<{x: number; y: number; w: number; paint?: Paint; to?: Paint; k?: number; flip?: boolean; shadow?: boolean}> = ({x, y, w, paint = 'red', to, k = 0, flip, shadow = true}) => {
  const h = w / CAR_AR;
  const img = (p: Paint, o: number) => (o > 0 ? <image href={staticFile(EL('red-car'))} x={-w / 2} y={-h / 2} width={w} height={h} opacity={o} style={{filter: PAINT[p]}} preserveAspectRatio="xMidYMid meet" /> : null);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      {shadow && <ellipse cx={0} cy={h * 0.42} rx={w * 0.46} ry={h * 0.09} fill="#000" opacity={0.35} />}
      {img(paint, to ? 1 - k : 1)}
      {to && img(to, k)}
    </g>
  );
};
/** a gold ring pulse (glint) on a found red car */
const GoldRing: React.FC<{t: number; at: number; x: number; y: number; r?: number; k: string; sfx?: string | null}> = ({t, at, x, y, r = 80, k, sfx = 'tick'}) => {
  if (t < at) return null;
  if (sfx) cueSfx(sfx, `c06-ring-${k}`, t >= at && t < at + 0.2, x, {at, hit: 0.03});
  const u = clamp01((t - at) / 0.6);
  const hold = 0.55 + 0.15 * Math.sin((t - at) * 5);
  return (
    <g>
      <circle cx={x} cy={y} r={r * (0.5 + 0.9 * ease.out(u))} fill="none" stroke={GOLD} strokeWidth={8 * (1 - u) + 1} opacity={1 - u} />
      <circle cx={x} cy={y} r={r * 0.62} fill="none" stroke={GOLD} strokeWidth={5} opacity={hold * clamp01((t - at) / 0.15)} />
      <Sparkle x={x + r * 0.5} y={y - r * 0.45} r={r * 0.22 * (1 - u * 0.4)} o={clamp01((t - at) / 0.12)} color="#FFF4C8" />
    </g>
  );
};
/** the gold «new word» chip (no letters other than the word itself) */
const WordChip: React.FC<{x: number; y: number; size?: number; text?: string; glow?: number}> = ({x, y, size = 48, text = 'كلمة جديدة', glow = 1}) => {
  const w = textWidth(text, size) + size * 1.3, h = size * 1.65;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2 - 10} y={-h / 2 - 10} width={w + 20} height={h + 20} rx={h} fill={GOLD} opacity={0.35 * glow} style={{filter: 'blur(14px)'}} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={GOLD} stroke={OUT} strokeWidth={Math.max(4, size * 0.12)} />
      <rect x={-w / 2 + h * 0.4} y={-h / 2 + h * 0.13} width={w - h * 0.8} height={h * 0.12} rx={h * 0.06} fill="#FFFFFF" opacity={0.5} />
      <text x={0} y={size * 0.05} fontSize={size} fontWeight={800} fontFamily={FONT} textAnchor="middle" dominantBaseline="central" fill="#3A2400">{text}</text>
      <Sparkle x={w / 2 - 6} y={-h / 2 + 4} r={size * 0.32} o={0.95} color="#FFFFFF" />
    </g>
  );
};
/** the NAME as a white-gold sticker (rounded tag, thick outline) — the word only */
const NameSticker: React.FC<{x: number; y: number; size?: number; rot?: number; peel?: boolean}> = ({x, y, size = 48, rot = 0, peel}) => {
  const w = textWidth(NAME, size) + size * 1.0, h = size * 1.6;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-w / 2 + 6} y={-h / 2 + 10} width={w} height={h} rx={h * 0.3} fill="#000" opacity={0.3} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.3} fill="#FFFFFF" stroke={OUT} strokeWidth={Math.max(4, size * 0.11)} />
      <rect x={-w / 2 + 7} y={-h / 2 + 7} width={w - 14} height={h - 14} rx={h * 0.24} fill="none" stroke={GOLD} strokeWidth={Math.max(3, size * 0.08)} />
      <text x={0} y={size * 0.04} fontSize={size} fontWeight={800} fontFamily={FONT} textAnchor="middle" dominantBaseline="central" fill="#2A1A00">{NAME}</text>
      {peel && <path d={`M${w / 2} ${h / 2 - h * 0.42} L${w / 2} ${h / 2} L${w / 2 - h * 0.42} ${h / 2} Z`} fill="#E8E0CC" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />}
    </g>
  );
};
/** a cream envelope (art) with a red wax seal */
const Envelope: React.FC<{x: number; y: number; w: number; rot?: number; seal?: number}> = ({x, y, w, rot = 0, seal = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <ArtIcon name="old-envelope" s={w} />
    {seal > 0 && <circle cx={0} cy={w * 0.06} r={w * 0.09 * popRef(seal).s} fill="#C8283A" stroke={OUT} strokeWidth={4} opacity={popRef(seal).o} />}
  </g>
);
/** a little faceless head-and-shoulders (cyan rim) */
const Bust: React.FC<{x: number; y: number; s?: number; rim?: string; body?: string}> = ({x, y, s = 1, rim = CYANRIM, body = '#3A5A9A'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-62 60 Q-62 0 0 0 Q62 0 62 60 Z" fill={body} stroke={OUT} strokeWidth={7} />
    <circle cx={0} cy={-36} r={34} fill="#16121F" stroke={rim} strokeWidth={6} />
  </g>
);

// ─────────────────────────────── S1 · 277.10 · the board, socket 5 lights + the title
export const S1: React.FC<{t: number}> = ({t}) => {
  const fo = flyOut(t, 277.86, 0, 1);
  return (
    <BoardStage t={t} id="c06b1" board={BOARD}>
      <g transform={`translate(${fo.dx} ${fo.dy})`} opacity={fo.o}>
        <Centered t={t} id="c06t1" y={950} size={124} words={[{w: NAME, at: T.s1, tone: 'gold'}]} />
      </g>
    </BoardStage>
  );
};

// ─────────────────────────────── S2 · 277.98 · «تقرر تشتري سيارة معينة، بلون معين» — the car picker
const SWATCH: [Paint, string, number][] = [['white', '#F4F4F8', 1400], ['blue', '#3B6FE0', 1260], ['black', '#26232E', 1120], ['red', '#E8323A', 980]];
export const S2: React.FC<{t: number}> = ({t}) => {
  const rise = ease.out(clamp01((t - T.car) / 0.5));
  const carQ = popRef(p3(t, T.car));
  const turn = Math.cos((t - T.car) * 1.1);
  const cycle: Paint = t < T.colour + 0.05 ? 'grey' : t < T.colour + 0.14 ? 'white' : t < T.colour + 0.24 ? 'blue' : 'black';
  const redK = clamp01((t - T.red) / 0.25);
  cueSfx('whoosh', 'c06-car-rise', t >= T.car && t < T.car + 0.3, 1180, {at: T.car, hit: 0.2});
  cueSfx('tick', 'c06-paint1', t >= T.colour + 0.14 && t < T.colour + 0.3, 1180, {at: T.colour + 0.14, hit: 0.02});
  cueSfx('tick', 'c06-paint2', t >= T.colour + 0.24 && t < T.colour + 0.4, 1180, {at: T.colour + 0.24, hit: 0.02});
  const tap = clamp01((t - T.red) / 0.4);
  return (
    <g>
      <NightSky t={t} id="c06sky2" />
      <rect x={-200} y={500} width={2320} height={800} fill={DUSK} opacity={0.16} />
      <ellipse cx={1180} cy={560} rx={620} ry={360} fill={redK > 0 ? RED : '#FFB070'} opacity={0.12 + 0.12 * redK} style={{filter: 'blur(40px)'}} />
      <HoloRing x={1180} y={800} rx={430} t={t} />
      <YouPerson t={t} id="c06you2" x={520} y={1010} s={1.35} phoneHand poses={[[0, 'idle'], [T.red + 0.1, 'point']]} />
      {t >= T.car && (
        <g transform={`translate(1180 ${lerp(900, 640, rise)}) scale(${carQ.s * (0.92 + 0.08 * Math.abs(turn))} ${carQ.s})`} opacity={carQ.o}>
          <CarImg x={0} y={0} w={600} paint={cycle} to="red" k={redK} />
        </g>
      )}
      {SWATCH.map(([p, col, x], i) => {
        const at = T.colour + i * 0.08;
        return (
          <Pop key={p} t={t} at={at} x={x} y={300} k={`sw${i}`} sfx={i % 2 ? 'tick' : 'pop'}>
            <circle cx={x} cy={300} r={44} fill={col} stroke={OUT} strokeWidth={7} />
            <circle cx={x - 12} cy={286} r={10} fill="#FFFFFF" opacity={0.45} />
          </Pop>
        );
      })}
      {t >= T.red && (
        <g>
          <circle cx={980} cy={300} r={58 + 6 * Math.sin(t * 4)} fill="none" stroke={GOLD} strokeWidth={9} opacity={tap} />
          <Sparkle x={1022} y={256} r={22 * tap} o={tap} color="#FFF4C8" />
        </g>
      )}
      <RevealRing t={t} at={T.red} x={1180} y={640} r={330} color={GOLD} />
      {redK > 0 && <Sparkle x={1330} y={560} r={30 * redK * (0.7 + 0.3 * Math.sin(t * 6))} o={redK} color="#FFFFFF" />}
    </g>
  );
};

// ─────────────────────────────── the crossroads (S3 · S11 · S15) — plate coordinates (1920×1080 frame of the plate)
const Q_CARS: {x: number; y: number; w: number; at: number}[] = [
  {x: 905, y: 890, w: 440, at: T.find},
  {x: 1010, y: 790, w: 240, at: T.signal + 0.05},
  {x: 1040, y: 742, w: 150, at: T.signal + 0.3},
];
const carState = (t: number, c: {x: number; y: number; w: number; at: number}) => {
  const k = ease.inOut(clamp01((t - (c.at - 0.75)) / 0.75));
  return {x: lerp(968, c.x, k), y: lerp(705, c.y, k), w: lerp(30, c.w, k), o: clamp01((t - (c.at - 0.75)) / 0.15)};
};
const YOU_P = {x: 1560, y: 1250, s: 1.4}; // you at the right front, waist up (plate coords)
const youHead = {x: YOU_P.x, y: YOU_P.y - 330 * YOU_P.s, r: 78 * YOU_P.s};
const GLINTS: [number, number][] = [[1826, 830], [700, 735], [1180, 700], [330, 820], [1400, 730], [820, 705], [1530, 770], [130, 900], [1110, 690], [600, 760]];
const LIGHT = {x: 961, y: 246};

const Queue: React.FC<{t: number; grey?: number; numberAt?: number}> = ({t, grey = 0, numberAt}) => (
  <g>
    {[...Q_CARS].reverse().map((c, ri) => {
      const i = Q_CARS.length - 1 - ri;
      const st = carState(t, c);
      if (st.o <= 0) return null;
      return (
        <g key={i} opacity={st.o}>
          <CarImg x={st.x} y={st.y - st.w * 0.2} w={st.w} paint="red" to={i > 0 ? 'white' : undefined} k={i > 0 ? grey : 0} />
          {i === 0 && numberAt !== undefined && t >= numberAt && (
            <Pop t={t} at={numberAt} x={st.x} y={st.y + st.w * 0.02} k="plate-no" sfx="pop">
              <g transform={`translate(${st.x} ${st.y + st.w * 0.02}) scale(0.8) translate(${-st.x} ${-st.y - st.w * 0.02})`}>
                <NameSticker x={st.x} y={st.y + st.w * 0.02} size={48} />
              </g>
            </Pop>
          )}
        </g>
      );
    })}
  </g>
);

// S3 · 281.78 · «وفجأة تلقاها عند كل إشارة… كأن البلد كلها اشترتها نفس الأسبوع»
export const S3: React.FC<{t: number}> = ({t}) => {
  const v = viewAt(t, [[T.s3, 0.58, 0.66, 1.2], [T.s3 + 0.05, 0.5, 0.66, 1.24, 2.0], [T.country, 0.5, 0.5, 1.0, 1.0]]);
  const X = plateXf(v);
  const redPulse = t >= T.signal ? 0.5 + 0.5 * Math.cos((t - T.signal) * 8) * Math.exp(-(t - T.signal) * 1.5) : 0;
  Q_CARS.forEach((c, i) => cueSfx(i === 0 ? 'whoosh' : 'swish', `c06-q${i}`, t >= c.at - 0.5 && t < c.at - 0.2, 960, {at: c.at - 0.35, hit: 0.2}));
  return (
    <g>
      <Plate t={t} id="c06tl3" name="traffic-light" v={v} />
      <g transform={X.tf}>
        {redPulse > 0 && <circle cx={LIGHT.x} cy={LIGHT.y} r={70} fill="#FF3040" opacity={0.5 * redPulse} style={{filter: 'blur(18px)'}} />}
        <Queue t={t} />
        {Q_CARS.map((c, i) => {
          const st = carState(t, c);
          return <GoldRing key={i} t={t} at={c.at + 0.05} x={st.x} y={st.y - st.w * 0.2} r={c.w * 0.55} k={`q${i}`} sfx={i === 0 ? 'sparkle' : 'tick'} />;
        })}
        {GLINTS.map(([gx, gy], i) => {
          const at = 284.4 + i * 0.16;
          if (t < at) return null;
          return (
            <g key={i}>
              <rect x={gx - 22} y={gy - 12} width={44} height={24} rx={8} fill={RED} stroke={OUT} strokeWidth={4} opacity={clamp01((t - at) / 0.15)} />
              <GoldRing t={t} at={at} x={gx} y={gy} r={46} k={`gl${i}`} sfx={i % 2 ? 'tick' : null} />
            </g>
          );
        })}
        <YouPerson t={t} id="c06you3" x={YOU_P.x} y={YOU_P.y} s={YOU_P.s} flip glance={clamp01((t - T.find) / 0.3) * (1 - clamp01((t - T.country) / 0.3))} />
      </g>
      <NPill text="نفس الأسبوع" x={1330} y={150} size={48} kind="white" id="c06wk" p={p3(t, T.week)} />
      {t >= T.week - 0.05 && Array.from({length: 7}, (_, i) => {
        // right → left like Arabic days
        const x = 1580 - i * 84, at = T.week + 0.08 + i * 0.07;
        const q = popRef(p3(t, T.week + i * 0.03));
        const tick = clamp01((t - at) / 0.15);
        return (
          <g key={i} transform={`translate(${x} 250) scale(${q.s})`} opacity={q.o}>
            <rect x={-34} y={-34} width={68} height={68} rx={14} fill="#241A44" stroke={OUT} strokeWidth={6} />
            <rect x={-34} y={-34} width={68} height={16} rx={8} fill={RED} opacity={0.9} />
            {tick > 0 && <path d="M-16 4 L-4 16 L18 -10" fill="none" stroke={RED} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${tick} 1`} />}
          </g>
        );
      })}
    </g>
  );
};

// ─────────────────────────────── S4 + S5 · the living room at night — the new word everywhere
const SOFA = {x: 760, y: 1000, s: 1.3};
const WIN = {x: 1370, y: 95, w: 420, h: 465};
const Room: React.FC<{t: number}> = ({t}) => {
  const morning = ease.inOut(clamp01((t - T.tomorrow) / 0.6));
  cueSfx('swish', 'c06-morning', t >= T.tomorrow && t < T.tomorrow + 0.3, 1580, {at: T.tomorrow, hit: 0.2});
  const g = 'c06win';
  const tvOn = clamp01((t - T.series) / 0.2);
  const phoneOn = clamp01((t - T.clip) / 0.2);
  cueSfx('click', 'c06-tv', t >= T.series && t < T.series + 0.2, 320, {at: T.series, hit: 0.02});
  return (
    <g>
      <RoomWorld t={t} id="c06room" />
      {/* the window: night → morning */}
      <defs>
        <clipPath id={`${g}c`}><rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} rx={22} /></clipPath>
        <linearGradient id={`${g}m`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FD0FF" /><stop offset="1" stopColor="#FFE7B0" /></linearGradient>
      </defs>
      <g clipPath={`url(#${g}c)`}>
        <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} fill="#141040" opacity={1 - morning} />
        {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={WIN.x + 50 + i * 80} cy={WIN.y + 60 + (i % 2) * 70} r={4} fill="#FFFFFF" opacity={(1 - morning) * 0.8} />)}
        <circle cx={WIN.x + 300} cy={WIN.y + 110} r={46} fill="#F4F0FF" opacity={(1 - morning) * 0.9} />
        <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} fill={`url(#${g}m)`} opacity={morning} />
        <circle cx={WIN.x + 120} cy={WIN.y + WIN.h - 60 * morning} r={70} fill="#FFE26A" opacity={morning} />
      </g>
      <path d={`M${WIN.x} ${WIN.y + 20} L${WIN.x + WIN.w - 10} ${WIN.y + WIN.h} L${WIN.x + 30} 900 L${WIN.x - 650} 900 Z`} fill="#FFF0B0" opacity={0.18 * morning} />
      <rect x={-200} y={-200} width={2320} height={1480} fill="#0A0630" opacity={0.38 * (1 - morning)} />
      {/* floor lamp glow */}
      <circle cx={170} cy={700} r={240} fill="#FFB060" opacity={0.18} style={{filter: 'blur(30px)'}} />
      {/* the TV on the wall */}
      <g transform="translate(330 400)">
        {tvOn > 0 && <circle r={230} fill="#7FD8FF" opacity={0.22 * tvOn} style={{filter: 'blur(30px)'}} />}
        <ArtIcon name="retro-tv" s={360} />
        {tvOn > 0 && (
          <g transform="translate(-18 18)" opacity={tvOn}>
            <rect x={-118} y={-82} width={236} height={164} rx={22} fill="#1A3A6A" />
            <g transform="scale(0.62)"><WordChip x={0} y={0} size={48} /></g>
          </g>
        )}
      </g>
      <YouPerson t={t} id="c06you4" x={SOFA.x} y={SOFA.y} s={SOFA.s} sit="sofa" prop="book" poses={[[0, 'hold'], [T.series + 0.1, 'shock'], [T.series + 1.0, 'hold']]}
        glance={t < T.series ? 0 : clamp01((t - T.series) / 0.25) * (1 - clamp01((t - T.clip) / 0.25))} />
      {/* the phone on the sofa */}
      <g transform={`translate(${SOFA.x + 300} 920)`}>
        <rect x={-46} y={-26} width={92} height={52} rx={12} fill="#0E0A1E" stroke={OUT} strokeWidth={6} transform="rotate(-8)" />
        {phoneOn > 0 && (
          <g opacity={phoneOn} transform="rotate(-8)">
            <rect x={-38} y={-19} width={76} height={38} rx={8} fill="#57D9FA" />
            <circle r={120} fill="#57D9FA" opacity={0.12} />
          </g>
        )}
      </g>
    </g>
  );
};
/** the chip copies: book → over the head; TV; phone (pops up from it); friend's bubble */
const WordCopies: React.FC<{t: number}> = ({t}) => {
  const [cx, cy] = move(t, T.word, [SOFA.x + 120, 720], [SOFA.x + 60, 330], 0.6, ease.out);
  const q = popRef(p3(t, T.word));
  cueSfx('sparkle', 'c06-chip', t >= T.word && t < T.word + 0.3, SOFA.x, {at: T.word, hit: 0.125});
  return (
    <g>
      {t >= T.word && (
        <g transform={`translate(${cx} ${cy + Math.sin(t * 2.2) * 6}) scale(${q.s})`} opacity={q.o}>
          <WordChip x={0} y={0} size={52} />
        </g>
      )}
      <NPill text="بكرة" x={1580} y={620} size={48} kind="white" id="c06bukra" p={p3(t, T.tomorrow + 0.1)} />
      <Pop t={t} at={T.clip + 0.05} x={SOFA.x + 300} y={760} k="phonechip" sfx="ping">
        <g transform={`translate(${SOFA.x + 300} 760) scale(0.78)`}><WordChip x={0} y={0} size={48} /></g>
      </Pop>
      {/* the friend leans in from the right */}
      {t >= T.friend - 0.3 && (() => {
        const fx = moveTo(t, T.friend - 0.3, 2160, 1720, 0.5, ease.out);
        return <StoryPerson x={fx} y={1060} s={1.2} role="man" hat="ghutra" outfit="thobe" rim={CYANRIM} t={t} id="c06friend" pose="talk" flip />;
      })()}
      <Bubble t={t} at={T.friend + 0.15} lines={[' ']} x={1420} y={330} tx={1640} ty={500} size={64}
        icon={<g transform="scale(0.8)"><WordChip x={0} y={0} size={48} glow={0.5} /></g>} />
    </g>
  );
};
// S4 · 286.70 · «أو تتعلم كلمة جديدة اليوم، وبكرة تسمعها في مسلسل وفي مقطع وعلى لسان خويك»
export const S4: React.FC<{t: number}> = ({t}) => (
  <g>
    <Room t={t} />
    <WordCopies t={t} />
  </g>
);

// S5 · 292.20 · «وتقول: سبحان الله، صدفة؟» — close on you, the chip + a red car orbit your head
export const S5: React.FC<{t: number}> = ({t}) => {
  const k = ease.inOut(clamp01((t - T.s5) / 2.4));
  const head = {x: 900, y: 520};
  const look = ease.inOut(clamp01((t - T.subhan) / 0.5));
  const orbit = (ph: number) => {
    const a = (t - T.subhan) * 1.9 + ph;
    return [head.x + Math.cos(a) * 420, head.y - 40 + Math.sin(a) * 150, Math.sin(a)] as const;
  };
  const oq = clamp01((t - T.subhan) / 0.35);
  cueSfx('swish', 'c06-orbit', t >= T.subhan && t < T.subhan + 0.3, 900, {at: T.subhan, hit: 0.2});
  const items = [
    {ph: 0, el: <WordChip x={0} y={0} size={48} />},
    {ph: Math.PI, el: <CarImg x={0} y={0} w={220} shadow={false} />},
  ].map((it) => ({...it, p: orbit(it.ph)}));
  const back = items.filter((i) => i.p[2] < 0), front = items.filter((i) => i.p[2] >= 0);
  const draw = (arr: typeof items) => arr.map((i, n) => (
    <g key={n} transform={`translate(${i.p[0]} ${i.p[1]}) scale(${(0.8 + 0.2 * i.p[2]) * oq})`} opacity={oq}>{i.el}</g>
  ));
  return (
    <g>
      <g transform={camT(900, 600, lerp(1.0, 1.06, k))}>
        <RoomWorld t={t} id="c06room5" />
        <rect x={-200} y={-200} width={2320} height={1480} fill="#0A0630" opacity={0.55} />
        <ellipse cx={-80} cy={540} rx={700} ry={620} fill="#57D9FA" opacity={0.2} style={{filter: 'blur(40px)'}} />
        {draw(back)}
        <g transform={`translate(${head.x} ${head.y}) rotate(${-6 * look}) translate(${-head.x} ${-head.y})`}>
          <YouPerson t={t} id="c06you5" x={900} y={1590} s={3.25} pose={t >= T.chance - 0.1 ? 'think' : 'idle'} glance={0.4 * look} />
        </g>
        {draw(front)}
      </g>
      <Bubble t={t} at={T.chance} lines={['صدفة؟']} x={1440} y={300} tx={1130} ty={420} size={72} />
      <Pop t={t} at={T.chance + 0.12} x={1690} y={180} k="q5" sfx={null}>
        <GlowText text="؟" x={1690} y={180} size={150} tone="gold" id="c06q5" />
      </Pop>
    </g>
  );
};

// ─────────────────────────────── S6 · 294.68 · «لا. هذي ظاهرة لها اسم، وانتبه للاسم الغريب: بادر-ماينهوف»
export const S6: React.FC<{t: number}> = ({t}) => {
  const markK = t >= T.s6 ? pressIn((t - T.s6) / 0.165) : {s: 1, o: 0};
  const bubOut = clamp01((t - T.named) / 0.25);
  const wob = t >= T.weird && t < T.name - 0.15 ? Math.sin((t - T.weird) * 16) * 5 * Math.exp(-(t - T.weird) * 0.8) : 0;
  const flipU = clamp01((t - (T.name - 0.16)) / 0.16);
  const tileSX = Math.cos((flipU * Math.PI) / 2);
  cueSfx('swish', 'c06-flip', t >= T.name - 0.16 && t < T.name + 0.1, 1160, {at: T.name - 0.16, hit: 0.1});
  return (
    <g>
      <NightSky t={t} id="c06sky6" />
      <Rays t={t} id="c06rays6" x={1160} y={520} tone="violet" />
      {bubOut < 1 && (
        <g transform={`translate(1060 470) scale(${1 - 0.7 * ease.in(bubOut)}) translate(-1060 -470)`} opacity={1 - bubOut}>
          <g transform="translate(1060 470) scale(1.9) translate(-1060 -470)">
            <Bubble t={t} at={T.s6 - 1.0} lines={['صدفة؟']} x={1060} y={470} tx={900} ty={620} size={72} />
          </g>
          {markK.o > 0 && (
            <g transform={`translate(1060 470) scale(${markK.s})`} opacity={markK.o}>
              <Mark kind="cross" x={0} y={0} r={130} />
            </g>
          )}
        </g>
      )}
      {t >= T.named && flipU < 1 && (
        <g transform={`translate(1160 520) rotate(${wob}) scale(${tileSX} 1) translate(-1160 -520)`}>
          <MysteryTile t={t} at={T.named} x={1160} y={520} w={520} h={300} id="c06tile" />
        </g>
      )}
      <RevealRing t={t} at={T.name} x={1160} y={520} r={420} color={GOLD} />
      <Centered t={t} id="c06name6" y={520} size={140} cx={1160} words={[{w: NAME, at: T.name, tone: 'gold'}]} />
      {t >= T.name && [0, 1, 2].map((i) => {
        const u = clamp01((t - T.name - 0.1 - i * 0.12) / 0.5);
        return <Sparkle key={i} x={1160 + (i - 1) * 90} y={420 - 40 * u} r={26 * Math.sin(Math.PI * u)} o={Math.sin(Math.PI * u)} color="#FFF4C8" />;
      })}
    </g>
  );
};

// ─────────────────────────────── S7 · 299.20 · «سنة 1994 واحد اسمه تيري مولين أرسل رسالة لجريدة أمريكية»
const DESK = {x: 760, y: 820};
const Terry: React.FC<{t: number; x: number; y: number; s: number; pose?: 'idle' | 'talk' | 'shock' | 'hold' | 'think'; flip?: boolean; prop?: 'pen' | 'none'}> = ({t, x, y, s, pose = 'idle', flip, prop = 'pen'}) => (
  <StoryPerson x={x} y={y} s={s} role="man" outfit="shirt" glasses prop={prop} rim={GOLD} t={t} id="c06terry" pose={pose} flip={flip} />
);
const DeskLamp: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <circle cx={x + 40} cy={y - 60} r={200} fill="#FFC060" opacity={0.25} style={{filter: 'blur(26px)'}} />
    <path d={`M${x} ${y} L${x + 10} ${y - 150} L${x + 80} ${y - 200}`} fill="none" stroke={OUT} strokeWidth={16} strokeLinecap="round" />
    <path d={`M${x} ${y} L${x + 10} ${y - 150} L${x + 80} ${y - 200}`} fill="none" stroke="#5A4A7A" strokeWidth={8} strokeLinecap="round" />
    <path d={`M${x + 40} ${y - 230} L${x + 140} ${y - 200} L${x + 110} ${y - 150} Z`} fill="#E8A21A" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <ellipse cx={x} cy={y} rx={40} ry={10} fill="#3A2A5A" stroke={OUT} strokeWidth={6} />
  </g>
);
const FrontPage: React.FC<{x: number; y: number; w: number; rot?: number; headline?: string}> = ({x, y, w, rot = 0, headline}) => {
  const h = w * 1.3;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} fill="#000" opacity={0.35} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#F3EEDF" stroke={OUT} strokeWidth={6} />
      <rect x={-w / 2 + 20} y={-h / 2 + 22} width={w - 40} height={h * 0.09} fill="#2A2A3E" />
      <line x1={-w / 2 + 20} x2={w / 2 - 20} y1={-h / 2 + 30 + h * 0.11} y2={-h / 2 + 30 + h * 0.11} stroke="#2A2A3E" strokeWidth={4} />
      {headline && <text x={0} y={-h / 2 + h * 0.3} fontSize={Math.min(64, (w - 40) / (textWidth(headline, 64) / 64))} fontWeight={800} fontFamily={FONT} textAnchor="middle" dominantBaseline="central" fill="#D21F3C">{headline}</text>}
      <rect x={-w / 2 + 24} y={-h / 2 + h * (headline ? 0.42 : 0.26)} width={w * 0.42} height={h * 0.3} fill="#E3DCC8" stroke="#2A2A3E" strokeWidth={4} />
      {Array.from({length: 7}, (_, i) => (
        <rect key={i} x={i < 4 ? -w / 2 + 24 + w * 0.46 : -w / 2 + 24} y={-h / 2 + h * (headline ? 0.43 : 0.27) + (i < 4 ? i : i - 4 + 4.6) * h * 0.075} width={i < 4 ? w * 0.42 : w - 48 - (i === 6 ? w * 0.3 : 0)} height={h * 0.03} rx={3} fill="#B9B29C" />
      ))}
    </g>
  );
};
export const S7: React.FC<{t: number}> = ({t}) => {
  const slideX = moveTo(t, T.terry - 0.6, -900, 0, 0.55, ease.out);
  const badgeK = ease.inOut(clamp01((t - (T.year + 1.1)) / 0.6));
  const [bx, by] = [lerp(960, 1560, badgeK), lerp(480, 230, badgeK)];
  const bs = lerp(1.9, 1, badgeK);
  cueSfx("whoosh", "c06-desk-in", t >= T.terry - 0.6 && t < T.terry - 0.3, 400, {at: T.terry - 0.6, hit: 0.3});
  const write = t >= T.terry + 0.3 && t < T.letter;
  const envQ = clamp01((t - T.letter) / 0.3);
  const [ex, ey] = move(t, T.paper, [DESK.x + 210, DESK.y - 40], [1450, 640], 0.55, ease.inOut);
  const flying = t >= T.paper;
  const landed = t >= T.paper + 0.55;
  cueSfx('whoosh', 'c06-envfly', t >= T.paper && t < T.paper + 0.3, 1200, {at: T.paper, hit: 0.25});
  cueSfx('pop', 'c06-wax', t >= T.letter + 0.2 && t < T.letter + 0.45, DESK.x + 210, {at: T.letter + 0.2, hit: 0.1});
  const pageQ = popRef(p3(t, T.paper + 0.2));
  return (
    <g>
      <SunsetWorld t={t} id="c06sun7" skyline="city" sunX={1250} sunY={560} />
      <g transform={`translate(${bx} ${by}) scale(${bs})`}><YearBadge t={t} at={T.year} year={1994} x={0} y={0} id="c06yr" size={130} label="سنة" /></g>
      {t >= T.terry - 0.6 && (
        <g transform={`translate(${slideX} 0)`}>
          <DeskLamp x={DESK.x - 260} y={DESK.y - 20} />
          <Terry t={t} x={DESK.x} y={DESK.y + 150} s={1.15} pose={write ? 'hold' : t >= T.paper ? 'talk' : 'idle'} />
          <StoryTable x={DESK.x} y={DESK.y} w={680} />
          {write && <path d={`M${DESK.x + 120} ${DESK.y - 30} q20 -10 40 0 t40 0 t40 0`} fill="none" stroke="#3A2A5A" strokeWidth={5} pathLength={1} strokeDasharray={`${clamp01((t - T.terry - 0.3) / 0.7)} 1`} />}
          <rect x={DESK.x + 110} y={DESK.y - 44} width={150} height={26} rx={4} fill="#F3EEDF" stroke={OUT} strokeWidth={4} opacity={t < T.letter ? 1 : 0} />
        </g>
      )}
      <NPill text="تيري مولين" x={DESK.x} y={DESK.y + 120} size={52} kind="white" id="c06terryp" p={p3(t, T.terry + 0.1)} />
      {t >= T.paper && (
        <g transform={`translate(1450 640) scale(${pageQ.s}) translate(-1450 -640)`} opacity={pageQ.o}>
          <FrontPage x={1450} y={640} w={360} rot={4} />
        </g>
      )}
      {envQ > 0 && !landed && (
        <g transform={`translate(${ex} ${ey}) scale(${popRef(envQ).s * (flying ? lerp(1, 0.7, clamp01((t - T.paper) / 0.55)) : 1)}) rotate(${flying ? -20 * Math.sin(Math.PI * clamp01((t - T.paper) / 0.55)) : 0})`} opacity={popRef(envQ).o}>
          <Envelope x={0} y={0} w={200} seal={clamp01((t - T.letter - 0.2) / 0.3)} />
        </g>
      )}
      {landed && <RevealRing t={t} at={T.paper + 0.55} x={1450} y={640} r={200} color={GOLD} boom={false} />}
      <NPill text="جريدة أمريكية" x={1450} y={930} size={52} kind="white" id="c06paperp" p={p3(t, T.paper + 0.25)} />
    </g>
  );
};

// ─────────────────────────────── S8 · 305.04 · the letter, close → Terry finds the word everywhere
const LetterPage: React.FC<{t: number}> = ({t}) => {
  const lines = [180, 290, 400, 510, 620, 730, 840];
  const inkK = clamp01((t - T.inked) / 0.8);
  const ulK = ease.out(clamp01((t - T.inked - 0.8) / 0.35));
  const hlK = ease.out(clamp01((t - T.group + 0.1) / 0.3));
  const nameW = textWidth(NAME, 96);
  cueSfx('scribble', 'c06-ink', t >= T.inked && t < T.inked + 0.3, 960, {at: T.inked, hit: 0.05});
  return (
    <g>
      <rect x={140} y={70} width={1640} height={960} rx={10} fill="#000" opacity={0.35} transform="translate(14 18)" />
      <rect x={140} y={70} width={1640} height={960} rx={10} fill="#F6EEDA" stroke={OUT} strokeWidth={8} />
      <rect x={160} y={90} width={1600} height={920} rx={6} fill="none" stroke="#E0D2B0" strokeWidth={4} />
      {/* the highlighted line (the German group) */}
      <rect x={1640 - 900 * hlK} y={366} width={900 * hlK} height={64} rx={10} fill="#FFE27A" opacity={0.75} />
      {lines.map((y, i) => {
        if (i === 3) return null; // the middle line = the word
        const at = T.s8 + i * 0.3;
        const k = clamp01((t - at) / 0.7);
        const w = i === 6 ? 900 : 1380;
        // handwriting strokes written right → left (Arabic)
        let d = `M${1640} ${y + 20}`;
        for (let j = 0; j < 22; j++) d += ` q${-14} ${-28 - (j % 3) * 8} ${-30} 0 t${-(w / 22 - 30)} 0`;
        return <path key={i} d={d} fill="none" stroke="#3A2E5A" strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 1`} opacity={0.75} />;
      })}
      <defs><clipPath id="c06inkclip"><rect x={960 + nameW / 2 + 20 - (nameW + 40) * inkK} y={430} width={(nameW + 40) * inkK} height={170} /></clipPath></defs>
      <text x={960} y={512} fontSize={96} fontWeight={800} fontFamily={FONT} textAnchor="middle" dominantBaseline="central" fill="#1E1638" clipPath="url(#c06inkclip)">{NAME}</text>
      {ulK > 0 && <rect x={960 + nameW / 2 - nameW * ulK} y={582} width={nameW * ulK} height={12} rx={6} fill={GOLD} stroke={OUT} strokeWidth={3} />}
    </g>
  );
};
const COPY_SPOTS: {at: number; x: number; y: number; kind: 'paper' | 'tv' | 'book' | 'radio'}[] = [
  {at: 311.0, x: 470, y: 330, kind: 'paper'},
  {at: 311.45, x: 1480, y: 300, kind: 'tv'},
  {at: 311.9, x: 420, y: 720, kind: 'book'},
  {at: 312.3, x: 1500, y: 700, kind: 'radio'},
];
const CopyPanel: React.FC<{kind: 'paper' | 'tv' | 'book' | 'radio'}> = ({kind}) => {
  const tw = textWidth(NAME, 44);
  if (kind === 'paper') return (<g><FrontPage x={0} y={20} w={300} rot={-5} /><g transform="rotate(-5)"><rect x={-tw / 2 - 16} y={-120} width={tw + 32} height={66} fill="#F3EEDF" /><text x={0} y={-86} fontSize={44} fontWeight={800} fontFamily={FONT} textAnchor="middle" dominantBaseline="central" fill="#D21F3C">{NAME}</text></g></g>);
  if (kind === 'tv') return (
    <g>
      <rect x={-200} y={-130} width={400} height={260} rx={26} fill="#2A2050" stroke={OUT} strokeWidth={8} />
      <rect x={-176} y={-108} width={352} height={216} rx={14} fill="#3A6AB0" />
      <rect x={-176} y={36} width={352} height={72} fill="#D21F3C" />
      <text x={0} y={72} fontSize={44} fontWeight={800} fontFamily={FONT} textAnchor="middle" dominantBaseline="central" fill="#FFFFFF">{NAME}</text>
    </g>
  );
  if (kind === 'book') return (
    <g transform="rotate(-4)">
      <rect x={-tw / 2 - 30} y={-52} width={tw + 60} height={104} rx={10} fill="#7A3048" stroke={OUT} strokeWidth={8} />
      <rect x={-tw / 2 - 30} y={-40} width={tw + 60} height={10} fill={GOLD} />
      <rect x={-tw / 2 - 30} y={30} width={tw + 60} height={10} fill={GOLD} />
      <text x={0} y={0} fontSize={44} fontWeight={800} fontFamily={FONT} textAnchor="middle" dominantBaseline="central" fill="#FFE9B0">{NAME}</text>
    </g>
  );
  return (
    <g>
      <rect x={-130} y={30} width={260} height={130} rx={24} fill="#4A3A6A" stroke={OUT} strokeWidth={8} />
      <circle cx={-60} cy={95} r={38} fill="#2A2040" stroke={OUT} strokeWidth={6} />
      <rect x={10} y={70} width={90} height={14} rx={7} fill={GOLD} />
      <line x1={90} y1={30} x2={140} y2={-40} stroke={OUT} strokeWidth={8} strokeLinecap="round" />
      <path d={`M${-tw / 2 - 24} -110 H${tw / 2 + 24} Q${tw / 2 + 40} -110 ${tw / 2 + 40} -94 V-36 Q${tw / 2 + 40} -20 ${tw / 2 + 24} -20 H20 L-10 14 L-6 -20 H${-tw / 2 - 24} Q${-tw / 2 - 40} -20 ${-tw / 2 - 40} -36 V-94 Q${-tw / 2 - 40} -110 ${-tw / 2 - 24} -110 Z`} fill="#FFFFFF" stroke={OUT} strokeWidth={7} />
      <text x={0} y={-66} fontSize={44} fontWeight={800} fontFamily={FONT} textAnchor="middle" dominantBaseline="central" fill="#2A1A00">{NAME}</text>
    </g>
  );
};
export const S8: React.FC<{t: number}> = ({t}) => {
  const back = ease.inOut(clamp01((t - T.after) / 0.6));
  const push = ease.inOut(clamp01((t - T.s8) / 5.6));
  const roomO = clamp01((t - T.after) / 0.3);
  cueSfx('whoosh', 'c06-pullback', t >= T.after && t < T.after + 0.3, 960, {at: T.after, hit: 0.25});
  const lastLeft = COPY_SPOTS.filter((c) => t >= c.at).slice(-1)[0];
  const faceLeft = lastLeft ? lastLeft.x < 960 : false;
  return (
    <g>
      {roomO > 0 && (
        <g opacity={roomO}>
          <RoomWorld t={t} id="c06room8" />
          <DeskLamp x={500} y={830} />
          <Terry t={t} x={960} y={1010} s={1.3} pose={t >= COPY_SPOTS[0].at ? 'shock' : 'hold'} flip={faceLeft} prop="none" />
          <StoryTable x={960} y={850} w={760} />
        </g>
      )}
      <g transform={`translate(${lerp(0, 960 - 960 * 0.16, back)} ${lerp(0, 790 - 540 * 0.16, back)}) scale(${lerp(1.0 + 0.04 * push, 0.16, back)})`}>
        {back < 1 && <circle cx={260} cy={160} r={380} fill="#FFC060" opacity={0.25 * (1 - back)} style={{filter: 'blur(30px)'}} />}
        <LetterPage t={t} />
      </g>
      {back < 0.3 && (
        <g opacity={1 - back / 0.3}>
          <NPill text="جماعة ألمانية" x={560} y={300} size={52} kind="grey" id="c06grp" p={p3(t, T.group)} />
          <NPill text="مرة وحدة" x={1360} y={680} size={52} kind="gold" id="c06once" p={p3(t, T.once)} />
        </g>
      )}
      {COPY_SPOTS.map((c, i) => (
        <Pop key={i} t={t} at={c.at} x={c.x} y={c.y} k={`copy${i}`} sfx={i % 2 ? 'tick' : 'pop'}>
          <g transform={`translate(${c.x} ${c.y})`}><CopyPanel kind={c.kind} /></g>
        </Pop>
      ))}
    </g>
  );
};

// ─────────────────────────────── S9 · 312.68 · «القراء بدوا يرسلون قصص مشابهة، والاسم لصق»
const READERS = [300, 560, 820, 1100, 1360, 1620];
export const S9: React.FC<{t: number}> = ({t}) => {
  const tape = t >= T.stuck + 0.25 ? pressIn((t - T.stuck - 0.25) / 0.165) : {s: 1, o: 0};
  cueSfx('thump', 'c06-tape', t >= T.stuck + 0.25 && t < T.stuck + 0.5, 960, {at: T.stuck + 0.25, hit: 0.05});
  const paperDone = t >= T.stuck;
  return (
    <g>
      <NightSky t={t} id="c06sky9" />
      <PaperStorm t={t} n={16} seed={4} />
      {/* the mail pile */}
      {READERS.map((rx, i) => {
        const at = T.send + i * 0.1;
        if (t < at) return null;
        const dur = 0.55;
        const k = clamp01((t - at) / dur);
        const px = 960 + (i - 2.5) * 46, py = 560 - (i % 3) * 26;
        const [x, y] = move(t, at, [rx, 820], [px, py], dur, ease.inOut);
        cueSfx('swish', `c06-env${i}`, t >= at && t < at + 0.25, rx, {at, hit: 0.15});
        const arc = -140 * Math.sin(Math.PI * k);
        return <Envelope key={i} x={x} y={y + arc} w={180} rot={(i - 2.5) * 9 * k} />;
      })}
      {READERS.map((rx, i) => (
        <g key={i}>
          <StoryPerson x={rx} y={1080} s={0.62} role={(['man', 'woman', 'oldMan', 'arabWoman', 'student', 'man'] as const)[i]} rim={CYANRIM} t={t + i * 0.5} id={`c06rd${i}`} pose={t >= T.send + i * 0.1 ? 'cheer' : 'hold'} />
        </g>
      ))}
      {[0, 2, 3, 5].map((i, n) => (
        <Bubble key={i} t={t} at={T.similar + n * 0.1} lines={['!']} x={READERS[i] + 40} y={700} tx={READERS[i]} ty={790} size={64} />
      ))}
      {paperDone && <Newspapers t={t} papers={[{headline: NAME, at: T.stuck}]} x={960} y={470} w={480} id="c06news" />}
      {tape.o > 0 && (
        <g transform={`translate(960 330) rotate(-8) scale(${tape.s})`} opacity={tape.o}>
          <rect x={-300} y={-34} width={600} height={68} rx={6} fill={GOLD} opacity={0.92} stroke={OUT} strokeWidth={5} />
          <rect x={-290} y={-24} width={580} height={10} fill="#FFFFFF" opacity={0.4} />
        </g>
      )}
    </g>
  );
};

// ─────────────────────────────── S10 · 316.37 · «وبعدها بسنين، عالم لغويات من ستانفورد… وهم التكرار»
const Arch: React.FC<{t: number}> = ({t}) => (
  <g>
    <ellipse cx={1340} cy={560} rx={520} ry={420} fill="#57D9FA" opacity={0.12} style={{filter: 'blur(40px)'}} />
    <path d="M900 860 V420 Q900 220 1340 200 Q1780 220 1780 420 V860 Z" fill="#2A2458" stroke={OUT} strokeWidth={10} />
    <path d="M1080 860 V500 Q1080 360 1340 350 Q1600 360 1600 500 V860 Z" fill="#150F38" stroke={OUT} strokeWidth={8} />
    {[940, 1010, 1670, 1740].map((x) => (
      <g key={x}>
        <rect x={x - 22} y={430} width={44} height={430} fill="#3E3878" stroke={OUT} strokeWidth={6} />
        <rect x={x - 10} y={440} width={10} height={410} fill="#7FD8FF" opacity={0.6 + 0.1 * Math.sin(t * 2 + phaseOf(String(x)))} />
      </g>
    ))}
    <rect x={880} y={850} width={920} height={30} rx={6} fill="#3E3878" stroke={OUT} strokeWidth={7} />
  </g>
);
const BOARD_C = {x: 560, y: 440, w: 640, h: 380};
export const S10: React.FC<{t: number}> = ({t}) => {
  const sciQ = popRef(p3(t, T.linguist));
  const [cx, cy] = move(t, T.gave, [2140, 300], [1500, 760], 0.7, ease.out);
  const clipIn = t >= T.gave;
  const [kx, ky] = move(t, T.illusion - 0.25, [1500, 760], [BOARD_C.x + 230, BOARD_C.y + 110], 0.4, ease.inOut);
  const plaqueX = moveTo(t, T.illusion, BOARD_C.x - 500, BOARD_C.x, 0.4, ease.out);
  const plaqueO = clamp01((t - T.illusion) / 0.15);
  cueSfx('swish', 'c06-clipping', t >= T.gave && t < T.gave + 0.3, 1600, {at: T.gave, hit: 0.2});
  return (
    <g>
      <NightSky t={t} id="c06sky10" />
      <Arch t={t} />
      {/* chalkboard */}
      <g>
        <rect x={BOARD_C.x - BOARD_C.w / 2 - 18} y={BOARD_C.y - BOARD_C.h / 2 - 18} width={BOARD_C.w + 36} height={BOARD_C.h + 36} rx={14} fill="#6A4A3A" stroke={OUT} strokeWidth={8} />
        <rect x={BOARD_C.x - BOARD_C.w / 2} y={BOARD_C.y - BOARD_C.h / 2} width={BOARD_C.w} height={BOARD_C.h} rx={6} fill="#1E4A3E" />
        {[0, 1, 2].map((i) => <path key={i} d={`M${BOARD_C.x + 250} ${BOARD_C.y - 120 + i * 90} q-60 -20 -120 0 t-120 0 t-120 0`} fill="none" stroke="#DDEFE8" strokeWidth={6} strokeLinecap="round" opacity={0.45} />)}
        <path d={`M${BOARD_C.x - 260} ${BOARD_C.y + 220} h520`} stroke="#4A2E22" strokeWidth={14} />
      </g>
      {sciQ.o > 0 && (
        <g transform={`translate(1330 960) scale(${sciQ.s}) translate(-1330 -960)`} opacity={sciQ.o}>
          <StoryPerson x={1330} y={960} s={1.2} role="scientist" outfit="suit" glasses prop="book" rim={CYANRIM} t={t} id="c06zwicky" pose={t >= T.illusion - 0.25 && t < T.illusion + 0.6 ? 'point' : t >= T.gave + 0.6 ? 'hold' : 'talk'} flip />
        </g>
      )}
      <NPill text="ستانفورد" x={1340} y={150} size={52} kind="white" id="c06stan" p={p3(t, T.stanford)} />
      <NPill text="أرنولد زويكي" x={1600} y={470} size={52} kind="white" id="c06zw" p={p3(t, T.zwicky)} />
      {plaqueO > 0 && (
        <g opacity={plaqueO} transform={`translate(${plaqueX - BOARD_C.x} 0)`}>
          <rect x={BOARD_C.x - 260} y={BOARD_C.y - 80} width={520} height={160} rx={18} fill="#2A1E10" stroke={GOLD} strokeWidth={12} />
          <rect x={BOARD_C.x - 260} y={BOARD_C.y - 80} width={520} height={160} rx={18} fill="none" stroke={OUT} strokeWidth={4} />
          <NPill text="وهم التكرار" x={BOARD_C.x} y={BOARD_C.y} size={60} kind="gold" id="c06illu" p={p3(t, T.illusion + 0.1)} />
        </g>
      )}
      {clipIn && (
        <g transform={`translate(${t >= T.illusion - 0.25 ? kx : cx} ${t >= T.illusion - 0.25 ? ky : cy}) rotate(${t >= T.illusion - 0.25 ? 14 : -10 + Math.sin(t * 3) * 3}) scale(${t >= T.illusion - 0.25 ? lerp(1, 0.6, clamp01((t - T.illusion + 0.25) / 0.4)) : 1})`}>
          <FrontPage x={0} y={0} w={170} headline={NAME} />
        </g>
      )}
      {t >= T.illusion && <RevealRing t={t} at={T.illusion + 0.1} x={BOARD_C.x} y={BOARD_C.y} r={320} color={GOLD} />}
      {/* calendar leaves rip off and fly across (no digits) */}
      {t < T.years + 1.2 && Array.from({length: 7}, (_, i) => {
        const at = T.years + i * 0.1;
        const k = clamp01((t - at) / 0.55);
        if (k >= 1) return null;
        cueSfx('swish', `c06-leaf${i}`, i % 2 === 0 && t >= at && t < at + 0.2, 960, {at, hit: 0.05});
        const x = 960 - 1300 * ease.in(k), y = 540 - 260 * Math.sin(Math.PI * k * 0.8) + 60 * k;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${-70 * k + (i % 2 ? 6 : -6)}) scale(${1 - 0.3 * k})`}>
            <rect x={-300} y={-360} width={600} height={720} rx={22} fill="#F6EEDA" stroke={OUT} strokeWidth={10} />
            <rect x={-300} y={-360} width={600} height={140} rx={22} fill="#D21F3C" stroke={OUT} strokeWidth={10} />
            {[-120, 0, 120].map((rx) => <circle key={rx} cx={rx} cy={-360} r={16} fill={OUT} />)}
            {[0, 1, 2, 3].map((r) => <rect key={r} x={-220} y={-160 + r * 120} width={440} height={70} rx={10} fill="#E3DCC8" />)}
          </g>
        );
      })}
    </g>
  );
};

// ─────────────────────────────── S11 · 323.64 · «السيارة ما زادت. والكلمة ما صارت ترند. اللي تغيّر هو انت. مخك…»
const S11V: VK[] = [[T.s11, 0.5, 0.66, 1.24], [T.you - 0.05, 0.82, 0.7, 1.5, 0.7]];
const Crossroads: React.FC<{t: number; v: PV; spot?: number; numberAt?: number; grey?: number}> = ({t, v, spot = 0, numberAt, grey = 0}) => {
  const X = plateXf(v);
  return (
    <g>
      <Plate t={t} id="c06tl11" name="traffic-light" v={v} />
      <g transform={X.tf}>
        <Queue t={t} grey={grey} numberAt={numberAt} />
        {spot > 0 && (
          <g opacity={spot}>
            <path d={`M${youHead.x - 90} -60 L${youHead.x + 90} -60 L${youHead.x + 340} 1100 L${youHead.x - 340} 1100 Z`} fill="#FFE9A0" opacity={0.22} />
            <ellipse cx={youHead.x} cy={youHead.y + 120} rx={330} ry={360} fill={GOLD} opacity={0.18} style={{filter: 'blur(30px)'}} />
          </g>
        )}
        <YouPerson t={t} id="c06you11" x={YOU_P.x} y={YOU_P.y} s={YOU_P.s} flip rim={spot > 0 ? '#FFE26A' : undefined} pose={spot > 0 ? 'think' : 'idle'} />
      </g>
    </g>
  );
};
const MindGate: React.FC<{t: number}> = (props) => <S12World t={props.t} />;
export const S11: React.FC<{t: number}> = ({t}) => {
  const v = viewAt(t, S11V);
  const X = plateXf(v);
  const grey = clamp01((t - T.notMore) / 0.4);
  const spot = clamp01((t - T.you) / 0.3);
  cueSfx('toggle', 'c06-grey', t >= T.notMore && t < T.notMore + 0.2, 1000, {at: T.notMore, hit: 0.02});
  const [hx, hy] = X.pt(youHead.x, youHead.y);
  const P = {at: T.brain, dur: 0.9, x: hx, y: hy, r: youHead.r * X.s};
  const trendK = clamp01((t - T.wordK - 0.25) / 0.6);
  const phoneOut = flyOut(t, T.you - 0.1, -1, 0);
  return (
    <g>
      <g transform={t >= T.brain - 0.01 ? portalT(t, P) : undefined}>
        <Crossroads t={t} v={v} spot={spot} grey={grey} />
        {spot > 0 && <GoldRing t={t} at={T.you} x={hx} y={hy} r={youHead.r * X.s * 1.4} k="you" sfx="sparkle" />}
        {phoneOut.o > 0 && (
          <g transform={`translate(${phoneOut.dx} ${phoneOut.dy})`} opacity={phoneOut.o}>
            <Pop t={t} at={T.wordK} x={520} y={560} k="trendphone" sfx="pop">
              <g transform="translate(520 560)">
                <rect x={-150} y={-230} width={300} height={460} rx={40} fill="#0E0A1E" stroke={OUT} strokeWidth={10} />
                <rect x={-128} y={-200} width={256} height={400} rx={22} fill="#1E2A5A" />
                <g transform="translate(0 -120) scale(0.75)"><WordChip x={0} y={0} size={48} /></g>
                <path d={`M-100 ${80 - 40} L-20 ${80 - 90 * (1 - trendK) - 20 * trendK} L${100} ${80 - 140 * (1 - trendK)}`} fill="none" stroke={trendK > 0.5 ? '#9A9AA8' : '#2BD17E'} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </Pop>
          </g>
        )}
        <g opacity={1 - spot}>
          <MarkPill t={t} at={T.notMore} text="ما زادت" x={600} y={170} mark="cross" size={52} id="c06mz" />
          <MarkPill t={t} at={T.trend} text="ما صارت ترند" x={600} y={280} mark="cross" size={52} id="c06mt" />
        </g>
      </g>
      {t >= T.brain - 0.45 && (
        <HeadPortal t={t} id="c06portal11" {...P} rim={GOLD}>
          <MindGate t={t} />
        </HeadPortal>
      )}
    </g>
  );
};

// ─────────────────────────────── S12–S14 · INSIDE: the brain's filter (one gold MindWorld)
const carGlyph = (col: string) => (s: number) => (
  <g transform={`scale(${s / 150})`}>
    <path d="M-60 18 V2 Q-56 -8 -40 -10 L-26 -32 Q-20 -38 -8 -38 H22 Q32 -38 38 -30 L50 -10 Q62 -8 62 4 V18 Z" fill="#FFFFFF" stroke={col} strokeWidth={4} />
    <circle cx={-32} cy={20} r={12} fill={col} /><circle cx={34} cy={20} r={12} fill={col} />
  </g>
);
const leafGlyph = (s: number) => <g transform={`scale(${s / 150})`}><path d="M-40 30 Q-40 -40 40 -40 Q40 30 -40 30 Z M-40 30 L20 -20" fill="none" stroke="#FFFFFF" strokeWidth={12} strokeLinejoin="round" /></g>;
const signGlyph = (s: number) => <g transform={`scale(${s / 150})`}><rect x={-40} y={-40} width={80} height={56} rx={8} fill="none" stroke="#FFFFFF" strokeWidth={12} /><line x1={0} y1={16} x2={0} y2={50} stroke="#FFFFFF" strokeWidth={12} /></g>;
const GATE_ITEMS: GateItem[] = [
  {key: 'red-car', src: EL('red-car'), color: RED},
  {key: 'blue-car', draw: carGlyph('#5AA8FF'), color: '#5AA8FF'},
  {key: 'green-car', draw: carGlyph('#2BD17E'), color: '#2BD17E'},
  {key: 'white-car', draw: carGlyph('#B8C0D8'), color: '#DCE6FF'},
  {key: 'face', draw: 'face', color: '#B27CFF'},
  {key: 'leaf', draw: leafGlyph, color: '#2BD17E'},
  {key: 'sign', draw: signGlyph, color: '#57D9FA'},
  {key: 'note', draw: 'note', color: '#FF6FB5'},
  {key: 'dot', draw: 'dot', color: '#FFB547'},
];
const GATE = {x: 1000, y: 540};
const CORE = {x: 330, y: 540};
const GateStreams: React.FC<{t: number; open?: boolean}> = ({t, open}) => {
  const off = t >= T.burst && t < T.burst + 0.3;
  const flick = off ? (Math.floor((t - T.burst) * 30) % 2 ? 0.15 : 0.35) : 1;
  const second = clamp01((t - T.details) / 0.5);
  const openFor = open ? {key: 'red-car', at: T.open} : undefined;
  return (
    <g opacity={flick}>
      <SignalGate t={t} id="c06gate" kind="filter" x={GATE.x} y={GATE.y} items={GATE_ITEMS} rate={2.8} at={T.s12} lanes={300} s={1.25} openFor={openFor} seed={3} />
      {second > 0 && (
        <g opacity={second}>
          <SignalGate t={t} id="c06gate2" kind="filter" x={GATE.x} y={GATE.y} items={GATE_ITEMS} rate={2.4} at={T.details} lanes={330} s={1.25} openFor={openFor} seed={9} />
        </g>
      )}
    </g>
  );
};
const Core: React.FC<{t: number}> = ({t}) => {
  const swell = t >= T.burst ? Math.sin(Math.PI * clamp01((t - T.burst) / 0.6)) : 0;
  const shake = swell > 0 ? Math.sin(t * 60) * 10 * swell : 0;
  const puff = clamp01((t - T.burst - 0.55) / 0.6);
  const col = swell > 0.05 ? ['#FF8A80', '#E0443A', '#8A1A1A'] : ['#FFE29A', '#E8A830', '#9A6A10'];
  cueSfx('thump', 'c06-core', t >= T.burst + 0.05 && t < T.burst + 0.3, CORE.x, {at: T.burst + 0.05, hit: 0.05});
  cueSfx('swish', 'c06-puff', t >= T.burst + 0.55 && t < T.burst + 0.8, CORE.x, {at: T.burst + 0.55, hit: 0.1});
  return (
    <g transform={`translate(${CORE.x + shake} ${CORE.y + Math.sin(t * 1.6) * 8}) scale(${1 + 0.25 * swell})`}>
      <circle r={210} fill={swell > 0.05 ? RED : GOLD} opacity={0.25 + 0.15 * Math.sin(t * 2)} style={{filter: 'blur(30px)'}} />
      {drawBrain(240, col[0], col[1], col[2])}
      {puff > 0 && puff < 1 && [0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2;
        return <circle key={i} cx={Math.cos(a) * (120 + 90 * puff)} cy={Math.sin(a) * (90 + 70 * puff)} r={30 + 20 * puff} fill="#FFF4C8" opacity={0.5 * (1 - puff)} />;
      })}
    </g>
  );
};
/** the flood when the mesh is off (331.60–331.90): chips rush past the gate into the core */
const Flood: React.FC<{t: number}> = ({t}) => {
  if (t < T.burst || t > T.burst + 0.75) return null;
  return (
    <g>
      {Array.from({length: 26}, (_, i) => {
        const st = T.burst + rand(i * 3.1) * 0.25;
        const k = clamp01((t - st) / 0.45);
        if (k <= 0 || k >= 1) return null;
        const y0 = GATE.y + (rand(i * 7.7) - 0.5) * 420;
        const x = lerp(GATE.x + 200, CORE.x + 60, ease.in(k)), y = lerp(y0, CORE.y + (rand(i) - 0.5) * 120, k);
        const it = GATE_ITEMS[i % GATE_ITEMS.length];
        return <circle key={i} cx={x} cy={y} r={22} fill={it.color} opacity={0.85 * (1 - k * 0.6)} stroke={OUT} strokeWidth={4} />;
      })}
    </g>
  );
};
const S12World: React.FC<{t: number}> = ({t}) => (
  <g>
    <MindWorld t={t} id="c06mind" tone="gold" calm={0.6} />
    <Core t={t} />
    <GateStreams t={t} />
    <Flood t={t} />
  </g>
);
// S12 · 329.18 · «مخك يفلتر كمية مهولة من التفاصيل كل يوم عشان ما ينفجر»
export const S12: React.FC<{t: number}> = ({t}) => <g transform={camT(lerp(960, 880, ease.inOut(clamp01((t - T.s12) / 1.2))), 540, lerp(1.0, 1.1, ease.inOut(clamp01((t - T.s12) / 1.2))))}><S12World t={t} /></g>;

// S13 ★ · 332.62 · «بس أول ما يعرف إن شي معين صار مهم لك، يفتح له الفلتر ويصير يلقطه في كل مكان»
const DOOR_D = 'M-62 22 V2 Q-58 -10 -40 -12 L-26 -34 Q-20 -40 -8 -40 H22 Q32 -40 38 -32 L52 -12 Q64 -10 64 4 V22 Q50 22 46 14 Q34 2 22 14 Q18 22 10 22 H-14 Q-18 22 -22 14 Q-34 2 -46 14 Q-50 22 -62 22 Z';
const heroChip = (t: number): [number, number, number] => {
  // spawns at the right edge, slows to hover before the mesh, then passes through the door after it opens
  const [x1] = move(t, T.thing - 0.9, [1800, 0], [1170, 0], 0.9, ease.out);
  const x2 = moveTo(t, T.open + 0.15, 1170, 800, 0.8, ease.inOut);
  const x = t < T.open + 0.15 ? x1 : x2;
  const lit = clamp01((t - T.thing) / 0.25);
  return [x, GATE.y + Math.sin(t * 3) * 6, lit];
};
const S13Mind: React.FC<{t: number}> = ({t}) => {
  const [hx, hy, lit] = heroChip(t);
  const doorK = ease.out(clamp01((t - T.open) / 0.35));
  const gold = clamp01((t - T.open - 0.4) / 0.3);
  cueSfx('click', 'c06-unlock', t >= T.open && t < T.open + 0.2, GATE.x, {at: T.open, hit: 0.02});
  cueSfx('heartbeat', 'c06-hb', t >= T.important && t < T.important + 0.3, hx, {at: T.important, hit: 0.05});
  return (
    <g>
      <MindWorld t={t} id="c06mind" tone="gold" calm={0.6} />
      <Core t={t} />
      <GateStreams t={t} open />
      {doorK > 0 && (
        <g transform={`translate(${GATE.x} ${GATE.y}) scale(${doorK * 1.05})`}>
          <path d="M60 -40 L-520 -200 L-520 200 L60 40 Z" fill="#FFE9A0" opacity={0.16 * doorK} />
          <path d={DOOR_D} fill="#FFF4C8" opacity={0.85} />
          <path d={DOOR_D} fill="none" stroke={GOLD} strokeWidth={8} />
          <path d={DOOR_D} fill="none" stroke={OUT} strokeWidth={3} />
          <circle r={120} fill={GOLD} opacity={0.25} style={{filter: 'blur(20px)'}} />
        </g>
      )}
      {t >= T.thing - 0.9 && t < T.everywhere + 0.2 && (
        <g transform={`translate(${hx} ${hy}) scale(${1.7 + 0.25 * lit})`}>
          <circle r={70} fill={GOLD} opacity={0.45 * lit} style={{filter: 'blur(14px)'}} />
          <circle r={30} fill={gold > 0 ? '#5A4410' : '#3A1414'} stroke={gold > 0 ? GOLD : RED} strokeWidth={5} />
          <g style={{filter: gold > 0 ? PAINT.gold : 'none'}}><ArtIcon name="red-car" s={44} /></g>
          <circle r={36 + 4 * Math.sin(t * 8)} fill="none" stroke={GOLD} strokeWidth={4} opacity={lit} />
        </g>
      )}
      {/* gold cars pouring through the car-shaped door */}
      {t >= T.open + 0.3 && Array.from({length: 9}, (_, i) => {
        const st = T.open + 0.3 + i * 0.13;
        const k = clamp01((t - st) / 0.7);
        if (k <= 0 || k >= 1) return null;
        const x = lerp(GATE.x + 260, GATE.x - 520, ease.inOut(k)), y = GATE.y + ((i % 3) - 1) * 26 * (k < 0.4 ? (0.4 - k) * 2.5 : (k - 0.4) * 2);
        const g = clamp01((k - 0.38) / 0.12);
        if (i % 3 === 0) cueSfx('ding', 'c06-pour' + i, k > 0.38 && k < 0.5, GATE.x, {at: st + 0.27, hit: 0.02});
        return (
          <g key={'pour' + i} transform={`translate(${x} ${y}) scale(${1.5 + 0.3 * g})`} opacity={1 - clamp01((k - 0.85) / 0.15)}>
            <circle r={60} fill={GOLD} opacity={0.4 * g} style={{filter: 'blur(12px)'}} />
            <circle r={30} fill={g > 0 ? '#5A4410' : '#3A1414'} stroke={g > 0 ? GOLD : RED} strokeWidth={5} />
            <g style={{filter: g > 0.5 ? PAINT.gold : 'none'}}><ArtIcon name="red-car" s={46} /></g>
          </g>
        );
      })}
      <NPill text="مهم" x={1170} y={400} size={56} kind="gold" id="c06mohim" p={p3(t, T.important)} />
    </g>
  );
};
/** the city at dusk from above: 4 × 3 crossings, a red car lights gold at each */
const CX = [260, 740, 1220, 1700], CY = [200, 560, 920];
const CROSS = CX.flatMap((x) => CY.map((y) => [x, y] as [number, number])).sort((a, b) => Math.hypot(a[0] - 960, a[1] - 560) - Math.hypot(b[0] - 960, b[1] - 560));
const CityTop: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-300} y={-300} width={2520} height={1680} fill="#3A2E58" />
    {/* blocks between the roads */}
    {[-1, 0, 1, 2, 3].flatMap((i) => [-1, 0, 1, 2].map((j) => {
      const x0 = (i < 0 ? -300 : CX[i]) + 70, x1 = (i + 1 < CX.length ? CX[i + 1] : 2220) - 70;
      const y0 = (j < 0 ? -300 : CY[j]) + 70, y1 = (j + 1 < CY.length ? CY[j + 1] : 1380) - 70;
      const k = i * 7 + j * 3 + 20;
      return (
        <g key={`${i}-${j}`}>
          <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={18} fill={rand(k) > 0.5 ? '#4A2E5E' : '#5A3260'} stroke={OUT} strokeWidth={6} />
          {Array.from({length: 8}, (_, n) => (
            <rect key={n} x={x0 + 24 + rand(k * 11 + n) * Math.max(10, x1 - x0 - 70)} y={y0 + 24 + rand(k * 13 + n) * Math.max(10, y1 - y0 - 60)} width={26} height={18} rx={4} fill="#FFC46A" opacity={0.5 + 0.4 * Math.sin(t * 2 + n + k)} />
          ))}
        </g>
      );
    }))}
    {CX.map((x) => <line key={x} x1={x} y1={-300} x2={x} y2={1380} stroke="#FFE9B0" strokeWidth={4} strokeDasharray="30 30" opacity={0.35} />)}
    {CY.map((y) => <line key={y} x1={-300} y1={y} x2={2220} y2={y} stroke="#FFE9B0" strokeWidth={4} strokeDasharray="30 30" opacity={0.35} />)}
    <rect x={-300} y={-300} width={2520} height={1680} fill={DUSK} opacity={0.1} />
    {CROSS.map(([x, y], i) => {
      const at = T.city + 1.1 * Math.pow(i / (CROSS.length - 1), 0.6);
      const k = clamp01((t - at) / 0.25);
      const rot = (i * 37) % 2 ? 90 : 0;
      return (
        <g key={i}>
          {k > 0 && <circle cx={x} cy={y} r={70} fill={GOLD} opacity={0.4 * k} style={{filter: 'blur(14px)'}} />}
          <g transform={`translate(${x} ${y}) rotate(${rot})`}>
            <rect x={-40} y={-68} width={80} height={136} rx={24} fill={RED} stroke={OUT} strokeWidth={5} style={{filter: k > 0 ? PAINT.gold : 'none'}} />
            <rect x={-28} y={-40} width={56} height={34} rx={6} fill="#2A2040" />
          </g>
          <GoldRing t={t} at={at} x={x} y={y} r={110} k={`city${i}`} sfx="ding" />
        </g>
      );
    })}
  </g>
);
export const S13: React.FC<{t: number}> = ({t}) => {
  const [cx, cy, z] = camKeys(t, [[T.s13, 880, 540, 1.1], [T.s13 + 0.9, 1080, 540, 1.32], [T.everywhere, 1060, 540, 1.38]]);
  const dive = clamp01((t - T.everywhere) / 0.55);
  const zDive = z * Math.exp(ease.in(dive) * Math.log(7));
  const cityO = clamp01((t - T.everywhere - 0.3) / 0.25);
  const cityZ = lerp(1.6, 1.0, ease.out(clamp01((t - T.everywhere - 0.3) / 0.7))) * (1 + 0.02 * clamp01((t - T.city) / 1.2));
  cueSfx('whoosh', 'c06-dive', t >= T.everywhere && t < T.everywhere + 0.3, 960, {at: T.everywhere, hit: 0.3});
  return (
    <g>
      {cityO < 1 && (
        <g transform={camT(dive > 0 ? lerp(cx, GATE.x, ease.inOut(dive)) : cx, cy, zDive)}>
          <S13Mind t={t} />
        </g>
      )}
      {cityO > 0 && (
        <g opacity={cityO} transform={camT(960, 560, cityZ)}>
          <CityTop t={t} />
        </g>
      )}
      <Flash t={t} at={T.everywhere + 0.35} strength={0.35} color="#FFF4C8" />
    </g>
  );
};

// S14 · 338.16 · «انحياز التأكيد… شفت؟ في كل مكان!… والمرات اللي ما شفتها ما تنحسب»
const JAR_L = {x: 640, y: 760}, JAR_R = {x: 1180, y: 760}, TRAP = {x: 1560, y: 760};
const Jar: React.FC<{x: number; y: number; mark: 'check' | 'cross'; children?: React.ReactNode; glow?: string}> = ({x, y, mark, children, glow = GOLD}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={-170} rx={220} ry={220} fill={glow} opacity={0.12} style={{filter: 'blur(30px)'}} />
    <path d="M-150 -340 Q-170 -300 -170 -240 V-30 Q-170 0 -140 0 H140 Q170 0 170 -30 V-240 Q170 -300 150 -340 Z" fill="#BFE6FF" opacity={0.18} />
    {children}
    <path d="M-150 -340 Q-170 -300 -170 -240 V-30 Q-170 0 -140 0 H140 Q170 0 170 -30 V-240 Q170 -300 150 -340 Z" fill="none" stroke="#DDF2FF" strokeWidth={8} opacity={0.9} />
    <path d="M-150 -340 Q-170 -300 -170 -240 V-30 Q-170 0 -140 0 H140 Q170 0 170 -30 V-240 Q170 -300 150 -340 Z" fill="none" stroke={OUT} strokeWidth={3} />
    <rect x={-120} y={-300} width={20} height={240} rx={10} fill="#FFFFFF" opacity={0.35} />
    <rect x={-160} y={-372} width={320} height={40} rx={12} fill="#6A5A8A" stroke={OUT} strokeWidth={7} />
    <g transform="translate(0 -170)">
      <circle r={58} fill={mark === 'check' ? GOLD : '#7A7A88'} stroke={OUT} strokeWidth={7} opacity={0.95} />
      {mark === 'check'
        ? <path d="M-26 2 L-6 22 L28 -18" fill="none" stroke="#3A2400" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
        : <path d="M-20 -20 L20 20 M20 -20 L-20 20" fill="none" stroke="#2A2A34" strokeWidth={13} strokeLinecap="round" />}
    </g>
  </g>
);
export const S14: React.FC<{t: number}> = ({t}) => {
  const drops = Array.from({length: 8}, (_, i) => T.see + i * 0.32);
  const trap = ease.out(clamp01((t - T.notCount) / 0.2));
  const markK = t >= T.notCount + 0.45 ? pressIn((t - T.notCount - 0.45) / 0.165) : {s: 1, o: 0};
  cueSfx('click', 'c06-trap', t >= T.notCount && t < T.notCount + 0.2, TRAP.x, {at: T.notCount, hit: 0.02});
  cueSfx('thump', 'c06-jarx', t >= T.notCount + 0.45 && t < T.notCount + 0.7, JAR_R.x, {at: T.notCount + 0.45, hit: 0.05});
  return (
    <g>
      <MindWorld t={t} id="c06mind14" tone="gold" calm={0.8} />
      {/* the glowing shelf */}
      <rect x={260} y={760} width={1500} height={34} rx={10} fill="#5A4410" stroke={OUT} strokeWidth={7} />
      <rect x={260} y={760} width={1500} height={8} fill={GOLD} opacity={0.8} />
      <ellipse cx={1010} cy={790} rx={760} ry={40} fill={GOLD} opacity={0.18} style={{filter: 'blur(16px)'}} />
      {/* the trapdoor in the shelf */}
      <rect x={TRAP.x - 110} y={760} width={220} height={34} fill="#140A28" />
      <g transform={`translate(${TRAP.x - 110} 777) rotate(${85 * trap})`}>
        <rect x={0} y={-17} width={220} height={34} rx={6} fill="#7A5A1A" stroke={OUT} strokeWidth={6} />
      </g>
      <Jar x={JAR_L.x} y={JAR_L.y} mark="check">
        {drops.map((at, i) => {
          if (t < at) return null;
          const k = clamp01((t - at) / 0.35);
          cueSfx(i % 2 ? 'ding' : 'tick', `c06-clink${i}`, t >= at + 0.33 && t < at + 0.5, JAR_L.x, {at: at + 0.33, hit: 0.02});
          const fx = (i % 4 - 1.5) * 64, fy = -40 - Math.floor(i / 4) * 64;
          return (
            <g key={i} transform={`translate(${fx} ${lerp(-520, fy, ease.in(k))}) rotate(${(i * 23) % 40 - 20})`}>
              <circle r={30} fill="#5A4410" stroke={GOLD} strokeWidth={5} />
              <g style={{filter: PAINT.gold}}><ArtIcon name="red-car" s={46} /></g>
            </g>
          );
        })}
        {/* tally strokes on the label */}
        <g transform="translate(-84 -110)">
          {drops.map((at, i) => (t >= at + 0.33 ? <line key={i} x1={i * 22 + (i === 4 ? -60 : 0)} y1={i === 4 ? 10 : 0} x2={i === 4 ? 30 : i * 22} y2={i === 4 ? -30 : -40} stroke="#3A2400" strokeWidth={8} strokeLinecap="round" /> : null)).slice(0, 5)}
        </g>
      </Jar>
      <Jar x={JAR_R.x} y={JAR_R.y} mark="cross" glow="#9A9AA8" />
      {/* grey ghost chips: never counted */}
      {t >= T.missed && [0, 1, 2].map((i) => {
        const at = T.missed + i * 0.25;
        const q = popRef(p3(t, at));
        const [x, y] = move(t, at, [1960, 380 + i * 90], [TRAP.x + (i - 1) * 70, 640 - (i % 2) * 70], 1.0, ease.out);
        const fall = clamp01((t - T.notCount - 0.05) / 0.5);
        const o = q.o * (1 - clamp01((fall - 0.6) / 0.4));
        if (o <= 0) return null;
        return (
          <g key={i} transform={`translate(${x} ${y + 500 * fall * fall}) scale(${q.s * (1 - 0.4 * fall)})`} opacity={o * 0.85}>
            <circle r={38} fill="#3A3A48" stroke="#9A9AA8" strokeWidth={5} strokeDasharray="10 8" />
            {i === 0 ? <g style={{filter: PAINT.grey}}><ArtIcon name="red-car" s={52} /></g>
              : i === 1 ? <path d="M-22 18 L-8 -18 H8 L22 18 Z M0 -10 V12" fill="none" stroke="#CFCFDA" strokeWidth={6} strokeLinejoin="round" />
              : <g><rect x={-20} y={-18} width={40} height={36} rx={6} fill="none" stroke="#CFCFDA" strokeWidth={6} /><line x1={-20} y1={-6} x2={20} y2={-6} stroke="#CFCFDA" strokeWidth={6} /></g>}
          </g>
        );
      })}
      {t >= T.notCount + 0.35 && t < T.notCount + 1.0 && [0, 1, 2].map((i) => {
        const u = clamp01((t - T.notCount - 0.35) / 0.6);
        return <circle key={i} cx={TRAP.x + (i - 1) * 60} cy={820 + 20 * u} r={30 + 40 * u} fill="#CFCFDA" opacity={0.4 * (1 - u)} />;
      })}
      {markK.o > 0 && <g transform={`translate(${JAR_R.x} ${JAR_R.y - 372}) scale(${markK.s})`} opacity={markK.o}><Mark kind="cross" x={0} y={0} r={56} /></g>}
      <NPill text="انحياز التأكيد" x={900} y={130} size={56} kind="white" id="c06bias" p={p3(t, T.bias)} />
      <Bubble t={t} at={T.saw} lines={['شفت؟ في كل مكان!']} x={1450} y={300} tx={1000} ty={420} size={64} out={T.missed + 0.4} />
    </g>
  );
};

// ─────────────────────────────── S15 ★ · 345.76 · back out: the NAME everywhere — even on our screen
/** screen positions of the copies (S15 cascade → carried into S16) */
const CASCADE: {x: number; y: number; r: number; s: number}[] = [
  {x: 900, y: 420, r: -8, s: 0.9}, {x: 1300, y: 880, r: 6, s: 0.85}, {x: 1720, y: 470, r: -5, s: 0.8}, {x: 1080, y: 210, r: 7, s: 0.8},
  {x: 820, y: 760, r: 9, s: 0.75}, {x: 1500, y: 330, r: -10, s: 0.75}, {x: 1180, y: 620, r: 4, s: 0.85}, {x: 1720, y: 790, r: 8, s: 0.7},
  {x: 920, y: 580, r: -4, s: 0.7}, {x: 1420, y: 170, r: 5, s: 0.7}, {x: 1580, y: 620, r: -7, s: 0.7}, {x: 1060, y: 900, r: -9, s: 0.75},
  {x: 1660, y: 170, r: 12, s: 1.05}, // the last one: stuck on OUR frame like a sticker
];
const cascadeAt = (i: number) => T.all + 0.6 * Math.pow(i / (CASCADE.length - 1), 0.65);
const S15V: VK[] = [[T.s15, 0.62, 0.62, 1.12], [T.s15 + 0.9, 0.6, 0.6, 1.24, 4.0]];
export const S15: React.FC<{t: number}> = ({t}) => {
  const v = viewAt(t, S15V);
  const X = plateXf(v);
  const P = {at: T.s15, dur: 0.9, x: X.pt(youHead.x, youHead.y)[0], y: X.pt(youHead.x, youHead.y)[1], r: youHead.r * X.s, reverse: true};
  const inPortal = t < T.s15 + 0.9;
  // places in the plate (the sign board over the street, the shop signs, the phone)
  const SPOTS: {at: number; x: number; y: number; s: number; k: string}[] = [
    {at: T.bill, x: 1240, y: 300, s: 0.85, k: 'bill'},
    {at: T.more, x: 1500, y: 575, s: 0.7, k: 'shop'},
    {at: T.more + 0.2, x: 1180, y: 600, s: 0.6, k: 'shop2'},
    {at: T.more + 0.4, x: 1150, y: 980, s: 0.7, k: 'road'},
    {at: T.more + 0.6, x: 1760, y: 880, s: 0.6, k: 'car2'},
  ];
  const stick = clamp01((t - cascadeAt(CASCADE.length - 1)) / 0.165);
  return (
    <g>
      <g transform={inPortal ? portalT(t, P) : undefined}>
        <Crossroads t={t} v={v} numberAt={T.plateNo} />
        <g transform={X.tf}>
          {/* a rooftop billboard over the street (where the name pops first) */}
          <g>
            <rect x={1150} y={360} width={14} height={140} fill="#2A2040" stroke={OUT} strokeWidth={4} />
            <rect x={1316} y={360} width={14} height={140} fill="#2A2040" stroke={OUT} strokeWidth={4} />
            <rect x={1050} y={236} width={380} height={128} rx={12} fill="#1E1838" stroke={OUT} strokeWidth={7} />
            <rect x={1062} y={248} width={356} height={104} rx={8} fill="#3A3068" opacity={0.9} />
          </g>
          {SPOTS.map((sp, i) => (
            <Pop key={i} t={t} at={sp.at} x={sp.x} y={sp.y} k={`sp-${sp.k}`} sfx={i === 0 ? 'pop' : 'tick'}>
              <g transform={`translate(${sp.x} ${sp.y}) scale(${sp.s}) translate(${-sp.x} ${-sp.y})`}><NameSticker x={sp.x} y={sp.y} size={56} /></g>
            </Pop>
          ))}
        </g>
      </g>
      {inPortal && (
        <HeadPortal t={t} id="c06portal15" {...P} rim={GOLD}>
          <S14 t={t} />
        </HeadPortal>
      )}
      {CASCADE.map((c, i) => {
        const at = cascadeAt(i);
        const last = i === CASCADE.length - 1;
        if (last) {
          if (t < at) return null;
          const k = pressIn((t - at) / 0.165);
          cueSfx('stamp', 'c06-sticker', t >= at && t < at + 0.25, c.x, {at, hit: 0.05});
          return <g key={i} transform={`translate(${c.x} ${c.y}) scale(${k.s * c.s}) translate(${-c.x} ${-c.y})`} opacity={k.o}><NameSticker x={c.x} y={c.y} size={56} rot={c.r} peel /></g>;
        }
        return (
          <Pop key={i} t={t} at={at} x={c.x} y={c.y} k={`cas${i}`} sfx={i % 3 === 0 ? 'pop' : null}>
            <g transform={`translate(${c.x} ${c.y}) scale(${c.s}) translate(${-c.x} ${-c.y})`}><NameSticker x={c.x} y={c.y} size={56} rot={c.r} /></g>
          </Pop>
        );
      })}
      {stick > 0 && <Flash t={t} at={cascadeAt(CASCADE.length - 1)} strength={0.2} />}
    </g>
  );
};

// ─────────────────────────────── S16 · 350.82 · the like beat — the copies become likes
const LIKE = {x: 1150, y: 470};
const PHONES: [number, number][] = [[1480, 175], [1760, 330], [1770, 640], [1480, 820], [850, 800], [830, 180]];
const ThumbGlyph: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <circle r={46} fill={GOLD} stroke={OUT} strokeWidth={7} />
    <path d="M-20 22 V-4 L-4 -8 L6 -30 Q16 -30 14 -14 L12 -6 H24 Q32 -6 30 4 L26 20 Q24 26 16 26 H-20 Z M-30 -4 H-22 V26 H-30 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
  </g>
);
export const S16: React.FC<{t: number}> = ({t}) => {
  const merged = t >= T.like;
  return (
    <g>
      <NightSky t={t} id="c06sky16" />
      <Rays t={t} id="c06rays16" x={LIKE.x} y={LIKE.y} tone="gold" />
      <Bokeh t={t} n={16} color="#FFD27A" seed={6} />
      {!merged && CASCADE.map((c, i) => {
        const fAt = T.things + i * 0.07;
        const fu = clamp01((t - fAt) / 0.2);
        const sx = Math.abs(Math.cos(fu * Math.PI));
        const isThumb = fu >= 0.5;
        // swirl to the like
        const sw = clamp01((t - (T.things + 0.95 + i * 0.03)) / 0.55);
        const a = sw * Math.PI * 1.2 + i;
        const rad = 360 * (1 - ease.in(sw));
        const x = lerp(c.x, LIKE.x + Math.cos(a) * rad, ease.inOut(sw)), y = lerp(c.y, LIKE.y + Math.sin(a) * rad * 0.7, ease.inOut(sw));
        if (i % 3 === 0) cueSfx('tick', `c06-flipc${i}`, t >= fAt + 0.1 && t < fAt + 0.3, c.x, {at: fAt + 0.1, hit: 0.02});
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${sx * (isThumb ? 1 - 0.4 * sw : c.s)} ${isThumb ? 1 - 0.4 * sw : c.s})`}>
            {isThumb ? <ThumbGlyph /> : <NameSticker x={0} y={0} size={56} rot={c.r} peel={i === CASCADE.length - 1} />}
          </g>
        );
      })}
      <RevealRing t={t} at={T.like} x={LIKE.x} y={LIKE.y} r={260} color={GOLD} boom={false} />
      <LikeButton t={t} at={T.like} press={T.press} x={LIKE.x} y={LIKE.y} size={230} id="c06like" />
      <DownArrows t={t} at={T.under} x={LIKE.x} y={LIKE.y + 230} id="c06down" />
      {/* the finger tap */}
      {t >= T.press - 0.35 && t < T.press + 0.75 && (() => {
        const u = t - T.press;
        const inK = ease.out(clamp01((u + 0.35) / 0.3)), dip = u >= 0 && u < 0.18 ? Math.sin((u / 0.18) * Math.PI) * 12 : 0;
        const ring = clamp01(u / 0.45);
        return (
          <g>
            {u >= 0 && <circle cx={LIKE.x} cy={LIKE.y} r={30 + 120 * ease.out(ring)} fill="none" stroke="#FFFFFF" strokeWidth={7 * (1 - ring)} opacity={1 - ring} />}
            <g transform={`translate(${LIKE.x + 34 - 40 * (1 - inK)} ${LIKE.y + 30 + 50 * (1 - inK) + dip})`} opacity={inK * (u > 0.45 ? 1 - (u - 0.45) / 0.3 : 1)}>
              <Finger s={1.5} />
            </g>
          </g>
        );
      })()}
      {/* arcs to the viewers */}
      {PHONES.map(([px, py], i) => {
        const at = T.share + i * 0.12;
        const lightAt = 356.6 + i * 0.22;
        const k = ease.out(clamp01((t - at) / 0.5));
        const lit = clamp01((t - lightAt) / 0.2);
        const q = popRef(p3(t, T.share - 0.2 + i * 0.06));
        if (q.o <= 0) return null;
        if (i < 2 || i === 4) cueSfx('ding', `c06-viewer${i}`, t >= lightAt && t < lightAt + 0.2, px, {at: lightAt, hit: 0.02});
        const mx = (LIKE.x + px) / 2 + (py < LIKE.y ? 0 : 0), my = Math.min(LIKE.y, py) - 160;
        const d = `M${LIKE.x} ${LIKE.y} Q${mx} ${my} ${px} ${py}`;
        return (
          <g key={i}>
            {k > 0 && <path d={d} fill="none" stroke={GOLD} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 1`} opacity={0.85 * (1 - clamp01((t - lightAt - 0.6) / 0.5) * 0.6)} />}
            <g transform={`translate(${px} ${py}) scale(${q.s})`} opacity={q.o}>
              {lit > 0 && <rect x={-90} y={-130} width={180} height={260} rx={36} fill={GOLD} opacity={0.4 * lit} style={{filter: 'blur(16px)'}} />}
              <rect x={-74} y={-112} width={148} height={224} rx={28} fill="#0E0A1E" stroke={lit > 0 ? GOLD : CYANRIM} strokeWidth={7} />
              <rect x={-60} y={-94} width={120} height={188} rx={16} fill={lit > 0 ? '#5A4410' : '#1E2A5A'} />
              <Bust x={0} y={10} s={0.85} rim={lit > 0 ? GOLD : CYANRIM} />
              {lit > 0 && <Sparkle x={52} y={-90} r={18 * lit} o={lit} color="#FFF4C8" />}
            </g>
          </g>
        );
      })}
    </g>
  );
};

// ─────────────────────────────── S17 · 358.20 · back to the board — the red car snaps into socket 5
const BOARD17 = {...BOARD, focus: [{at: T.s17 - 0.6, n: 5, dur: 0.1}, {at: T.next, n: 6, dur: 1.1}]} as Omit<BrainBoardProps, 't' | 'id'>;
export const S17: React.FC<{t: number}> = ({t}) => {
  cueSfx('whoosh', 'c06-glide', t >= T.next && t < T.next + 0.3, 960, {at: T.next, hit: 0.3});
  return <BoardStage t={t} id="c06b17" board={BOARD17} />;
};
