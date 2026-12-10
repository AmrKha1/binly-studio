// Custom shots for C08 «التشبع الدلالي» (builder-owned, AZTIKA, SHAPE: TRY-IT). Each: export const S<n>: React.FC<{t: number}>
// returning the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins and pins the host).
// THE TRY-IT STAGE (S2–S6 = one built stage, one camera): a silver-cyan spotlit stage where the viewer says «ملعقة» with the
// video — a glowing METRONOME sets the pace, a RING OF 20 BEADS fills one bead per «ملعقة» (beads, never digits), keeps
// filling for the viewer after the voice stops, bead 15 flashes red, the metronome stops dead and the word crumbles.
// Built places (no plates): a 1962 study at sunset · the teal mind · an evening therapy room · Moulin's test room (daylight
// window) · a small theatre. Palette: silver / cyan; 1962 sunset; teal mind; warm lamp; gold prize.
import React from 'react';
import {getLength, getPointAtLength as gp} from '@remotion/paths';
import {clamp01, ease, flyOut, lerp, phaseOf, popRef, pressIn, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, GridFloor, NPill, NightSky, RevealRing, Sparkle, WordPop, YearBadge, textWidth} from '../../../kit/night';
import type {PopWord} from '../../../kit/night';
import {Bokeh, Flash, HeroObject, Mark, Rays} from '../../../kit/night-fx';
import {HoloRing, StoryPerson} from '../../../kit/night-worlds';
import type {StoryRole} from '../../../kit/night-worlds';
import {Magnifier} from '../../../kit/night-sci';
import {Spotlight} from '../../../kit/night-story';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {ArtIcon, BoardStage, HeadPortal, brainCamT as brainCam, MindWorld, YouPerson, portalT, socketXY} from '../shared';
import type {BrainBoardProps} from '../shared';
import {artFile, keyv, swingKick} from '../shared/util';
import boardJson from '../../../../videos/ar-weird-brain-v2/board.json';
import artJson from '../../../../public/ar-weird-brain-v2/art.json';

const getPointAtLength = (d: string, l: number) => gp(d, l) ?? {x: 0, y: 0};
const BOARD = boardJson as unknown as Omit<BrainBoardProps, 't' | 'id'>;
const ART = artJson as unknown as Record<string, {ar?: number}>;

const T = {
  s1: 423.22, // «التشبع الدلالي» (title, board socket 7)
  tash: 423.55, // «التشبع»
  dal: 424.55, // «الدلالي»
  titleOut: 425.0,
  s2: 425.1, // «جرب معي الحين» — the TRY-IT stage
  wave: 425.25, // the viewer's voice icon
  spoon: 426.3, // «قل كلمة»
  word: 427.05, // «ملعقة»
  ok: 427.5, // «عادي»
  s3: 427.9, // «الحين» — the metronome
  twenty: 429.25, // «عشرين مرة»
  st1: 430.65, // «ملعقة» ×1
  st2: 431.3, // ×2
  st3: 432.08, // ×3
  st4: 432.86, // ×4
  turn: 433.2, // the voice stops — YOUR TURN
  s4: 433.55, // «عند المرة»
  fifteen: 434.25, // «الخمسطعش تقريباً»
  strange: 435.55, // «يصير شي غريب»
  lose: 436.65, // «الكلمة تفقد معناها» — the metronome stops dead
  sounds: 438.15, // «تصير مجرد أصوات» — the letters drift apart
  melt: 439.1, // «أصوات» — they melt into sound
  s5: 439.6,
  mil: 439.65, // «مِل…»
  aqa: 439.95, // «عَقة»
  what: 441.1, // «وش هذي الكلمة أصلاً؟»
  flip: 442.9, // (the pause) the spoon flips
  bump: 443.7, // the halves bump and bounce apart
  s6: 444.7, // «المصطلح»
  suck: 444.75,
  full: 445.55, // «التشبع» — overflow
  dal2: 446.0, // «الدلالي»
  s7: 446.75, // the 1962 study
  leon: 446.85, // «ليون جاكوبوفيتس جيمس»
  thesis: 448.35, // «رسالة الدكتوراه»
  year: 449.65, // «سنة 1962»
  s8: 450.6,
  dive: 450.65, // «ومن التفسيرات» — HeadPortal
  cells: 453.25, // «الخلايا العصبية»
  meaning: 455.05, // «معنى الكلمة»
  s9: 456.0,
  tired: 456.05, // «تتعب من التكرار»
  weak: 457.15, // «فإشارتها تضعف»
  f1: 458.55, // «شوي»
  f2: 459.0, // «شوي»
  f3: 459.5, // «لين»
  bare: 460.5, // «الأصوات بدون معنى»
  s10: 461.75, // the therapy room
  warm: 462.6, // «دخلت»
  therapy: 463.4, // «العلاج»
  lean: 464.8, // «لتخفيف»
  s11: 465.3,
  cloud: 465.35, // «المشاعر السلبية»
  words: 467.05, // «كلمات معينة»
  c1: 467.2,
  c2: 467.7,
  c3: 468.2,
  stutter: 469.15, // «تأتأة»
  s12: 469.55, // Moulin's test room
  moulin: 470.45, // «الباحث»
  name: 471.3, // «كريس مولان»
  write: 472.6, // «يكتبون نفس الكلمة»
  again: 473.95, // «مرة ورا مرة»
  s13: 475.0,
  qq: 475.05, // «وحوالي»
  thirds: 475.85, // «ثلثين»
  feel: 477.75, // «حسوا بشي غريب»
  s14: 478.7,
  know: 479.05, // «يعرفونها»
  sudden: 481.1, // «فجأة غريبة»
  first: 483.0, // «لأول مرة»
  s15: 483.7,
  jamais: 484.85, // «جامي فو»
  deja: 485.85, // «عكس الديجافو»
  exact: 486.75, // «بالضبط»
  s16: 487.3,
  trophy: 487.35, // «وأبحاث مولان»
  ig: 489.8, // «إيغ نوبل»
  s17: 490.5,
  spot: 490.55, // «الجائزة»
  laugh: 492.65, // «تضحكك»
  think: 493.75, // «تخليك تفكر»
  s18: 494.4,
  snap: 494.75, // «وصلنا» (board item 7 at)
  tag: 495.7, // «الديجافو» (tagAt)
  next: 496.46, // «خلنا نروح»
};

const CYAN = '#57D9FA';
const ICE = '#CFF6FF';
const SILVER = '#BFE6FF';
const GOLD = '#FCC018';
const RED = '#FF4A5E';
const OUT = '#14101C';
const CYANRIM = '#7FD8FF';
const AMBER = '#FFC46A';
const SPOON_SRC = 'ar-weird-brain-v2/el/silver-spoon.png';
const TROPHY_SRC = 'ar-weird-brain-v2/el/gold-trophy.png';

// ─────────────────────────────── local helpers
const pop = (t: number, at: number) => (t < at ? {s: 0, o: 0} : popRef(clamp01((t - at) / 0.3)));
const p3 = (t: number, at: number) => clamp01((t - at) / 0.3);
const sfx = (kind: string, key: string, t: number, at: number, x = 960, hit = 0.05) =>
  cueSfx(kind, key, t >= at && t < at + 0.3, x, {at, hit});
/** WordPop centred on cx (Arabic: right edge from the real word widths + WordPop's gaps) */
const Centered: React.FC<{t: number; id: string; words: PopWord[]; y: number; size: number; cx?: number; out?: number}> = ({t, id, words, y, size, cx = 960, out}) => {
  const ws = words.map((w) => textWidth(w.w, size));
  let total = 0;
  ws.forEach((w, i) => { total += w + (i < ws.length - 1 ? Math.max(size * 0.2, 0.085 * (w + ws[i + 1])) : 0); });
  return <WordPop t={t} id={id} words={words} y={y} size={size} right={cx + total / 2} out={out} />;
};
/** scale-around-a-point camera: world (cx, cy) lands on screen (960, 540) at zoom z */
const camT = (cx: number, cy: number, z: number) => `translate(960 540) scale(${z}) translate(${-cx} ${-cy})`;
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
/** a popped group (reference pop) around (x, y) */
const PopG: React.FC<{t: number; at: number; x: number; y: number; children?: React.ReactNode; out?: number}> = ({t, at, x, y, children, out}) => {
  const q = pop(t, at);
  const fo = out !== undefined ? 1 - clamp01((t - out) / 0.25) : 1;
  if (q.o <= 0 || fo <= 0) return null;
  return <g transform={`translate(${x} ${y}) scale(${q.s}) translate(${-x} ${-y})`} opacity={q.o * fo}>{children}</g>;
};
/** Flow art by name, bottom-centred at (x, y) with height h — or the code fallback while the file is not there yet */
const ArtOr: React.FC<{name: string; x: number; y: number; h: number; ar?: number; children: React.ReactNode}> = ({name, x, y, h, ar, children}) => {
  const f = artFile(name);
  if (!f) return <>{children}</>;
  const a = ART[name]?.ar ?? ar ?? 1;
  return <image href={f} x={x - (h * a) / 2} y={y - h} width={h * a} height={h} preserveAspectRatio="xMidYMid meet" />;
};

/** the glowing cyan MEANING THREAD (word ↔ spoon): str 0..1, draw 0..1, travelling sparks */
const Thread: React.FC<{t: number; d: string; str: number; draw?: number}> = ({t, d, str, draw = 1}) => {
  if (str <= 0.01 || draw <= 0) return null;
  const L = getLength(d);
  return (
    <g>
      <path d={d} fill="none" stroke={CYAN} strokeWidth={26} strokeLinecap="round" opacity={0.35 * str} pathLength={1} strokeDasharray={`${draw} 1`} style={{filter: 'blur(9px)'}} />
      <path d={d} fill="none" stroke={OUT} strokeWidth={13} strokeLinecap="round" opacity={0.6 * str} pathLength={1} strokeDasharray={`${draw} 1`} />
      <path d={d} fill="none" stroke={ICE} strokeWidth={6} strokeLinecap="round" opacity={str} pathLength={1} strokeDasharray={`${draw} 1`} />
      {[0, 1, 2].map((i) => {
        const u = ((t * 0.9 + i / 3) % 1) * draw;
        const p = getPointAtLength(d, L * u);
        return <circle key={i} cx={p.x} cy={p.y} r={9} fill="#FFFFFF" opacity={str * Math.sin(Math.PI * u)} />;
      })}
    </g>
  );
};

/** a sound-wave squiggle (centre 0,0, ≈ w wide) — meaningless sound */
const squiggleD = (w: number, amp: number, phase: number, n = 3) => {
  let d = '';
  for (let i = 0; i <= 28; i++) {
    const u = i / 28, x = -w / 2 + u * w;
    const y = Math.sin(u * Math.PI * 2 * n + phase) * amp * Math.sin(Math.PI * u);
    d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
};
const Squiggle: React.FC<{x: number; y: number; w?: number; amp?: number; phase: number; rot?: number; o?: number; s?: number; c?: string}> = ({x, y, w = 150, amp = 26, phase, rot = 0, o = 1, s = 1, c = CYAN}) => {
  if (o <= 0.01) return null;
  const d = squiggleD(w, amp, phase);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <path d={d} fill="none" stroke={c} strokeWidth={22} strokeLinecap="round" opacity={0.35} style={{filter: 'blur(7px)'}} />
      <path d={d} fill="none" stroke={OUT} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

/** a handwritten word-shape (unreadable loops, right → left), centre 0,0, ≈ w wide */
const scribbleD = (w: number, h: number, seed: number) => {
  let d = `M${w / 2} 0`;
  const n = 7;
  for (let i = 0; i < n; i++) {
    const step = w / n;
    const up = (0.4 + rand(seed * 31 + i) * 0.6) * h * (i % 2 ? 1 : -1);
    if (rand(seed * 17 + i) > 0.6) d += ` c${-step * 0.2} ${-h * 0.9} ${-step * 0.9} ${-h * 0.7} ${-step * 0.5} 0`;
    d += ` q${-step * 0.5} ${up} ${-step} 0`;
  }
  return d;
};

/** the ⟳ loop icon */
const LoopIcon: React.FC<{x: number; y: number; r: number; a: number; c?: string}> = ({x, y, r, a, c = '#FFFFFF'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d={`M${r} 0 A${r} ${r} 0 1 1 0 ${-r}`} fill="none" stroke={OUT} strokeWidth={18} strokeLinecap="round" />
    <path d={`M${r} 0 A${r} ${r} 0 1 1 0 ${-r}`} fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" />
    <path d={`M-4 ${-r - 18} L22 ${-r} L-4 ${-r + 18} Z`} fill={c} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
  </g>
);

/** an alien word-shape: twisted cyan glyph strokes (abstract, no letters), centre 0,0, ≈ 300 wide */
const GLYPHS = [
  'M-26 18 L0 -28 L26 18 Z M0 2 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0', // a triangle with a dot
  'M0 0 m-4 0 a4 4 0 0 1 8 0 a10 10 0 0 1 -18 2 a16 16 0 0 1 30 -4 a22 22 0 0 1 -40 6', // a spiral
  'M-22 -24 L22 24 M22 -24 L-22 24 M-30 0 H30', // an asterisk-burst
  'M0 -26 L22 0 L0 26 L-22 0 Z M0 -10 V10', // a diamond with a bar
  'M-24 0 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 M-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0', // a ring with a dot
];
/** an alien word-shape: abstract glyphs (no letters), centre 0,0, ≈ 300 wide */
const AlienGlyphs: React.FC<{twist: number; s?: number; c?: string}> = ({twist, s = 1, c = CYAN}) => (
  <g transform={`scale(${s})`}>
    {GLYPHS.map((d, i) => {
      const tr = `translate(${120 - i * 60} ${Math.sin(i * 2) * 22}) rotate(${twist * (i % 2 ? 40 : -30)})`;
      return (
        <g key={i} transform={tr}>
          <path d={d} fill="none" stroke={OUT} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
          <path d={d} fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    })}
  </g>
);

// ═════════════════════════════════════════════ S1 · 423.22 · «التشبع الدلالي» — the board, socket 7 lights silver-blue
export const S1: React.FC<{t: number}> = ({t}) => {
  const fo = flyOut(t, T.titleOut, 0, 1);
  return (
    <BoardStage t={t} id="c08b1" board={BOARD}>
      <g transform={`translate(${fo.dx} ${fo.dy})`} opacity={fo.o}>
        <Centered t={t} id="c08t1" y={950} size={130} words={[{w: 'التشبع', at: T.tash, tone: 'gold'}, {w: 'الدلالي', at: T.dal}]} />
      </g>
    </BoardStage>
  );
};

// ═════════════════════════════════════════════ THE TRY-IT STAGE (S2–S6): one built stage, one camera
const WSIZE = 150;
const WW = textWidth('ملعقة', WSIZE);
const RC = {x: 1080, y: 420, r: 262}; // the bead ring around the word (S3–S4)
const META = {x: 1610, y: 560, h: 500};
const HALF_R = {x: 1380, y: 430, text: 'مِل'};
const HALF_L = {x: 900, y: 430, text: 'عَقة'};
const QM = {x: 1140, y: 430};
const GLASS = {x: 1200, top: 470, bot: 900, w: 470};
const STAMPS = [T.st1, T.st2, T.st3, T.st4];
const LETTERS = ['م', 'ل', 'ع', 'ق', 'ة'];
const L_DX = [210, 95, 5, -80, -150];
const L_DY = [-170, 140, -90, 165, -150];
const L_ROT = [-28, 22, -16, 30, -24];

/** when each of the 20 beads fills: 4 spoken · 10 racing (the viewer's turn) · #15 red · 5 grey */
const BEAD_AT: number[] = (() => {
  const out = [...STAMPS];
  let tt = T.turn;
  for (let k = 0; k < 10; k++) {
    out.push(tt);
    tt += lerp(0.15, 0.06, k / 8);
  }
  out.push(T.fifteen);
  for (let k = 0; k < 5; k++) out.push(T.strange + 0.02 + k * 0.09);
  return out;
})();
/** the metronome's tick times (a tick = the end of a swing); it stops dead mid-swing at T.lose */
const MT: number[] = (() => {
  const pre = [T.st1 - 0.62 * 4, T.st1 - 0.62 * 3, T.st1 - 0.62 * 2, T.st1 - 0.62];
  const fast: number[] = [];
  let tt = T.fifteen + 0.12;
  while (tt < 435.0) { fast.push(tt); tt += 0.12; }
  return [...pre, ...STAMPS, ...BEAD_AT.slice(4, 15), ...fast, 435.16, 435.34, 435.55, 435.8, 436.12, 436.55, 436.88];
})();
const metroAngle = (t: number) => {
  const A = 28;
  if (t < MT[0]) {
    const u = clamp01((t - (T.s3 + 0.15)) / (MT[0] - T.s3 - 0.15));
    return -A * Math.sin((Math.PI / 2) * u);
  }
  const tc = Math.min(t, T.lose);
  let k = 0;
  while (k < MT.length - 2 && tc >= MT[k + 1]) k++;
  const a = MT[k], b = MT[k + 1];
  const u = clamp01((tc - a) / (b - a));
  const side = k % 2 === 0 ? -1 : 1;
  const amp = A * clamp01(0.55 + (b - a) / 0.6);
  const ang = amp * side * Math.cos(Math.PI * u);
  return ang + swingKick(t, T.lose, 4, 26, 6);
};

/** the metronome (centre 0,0, h tall, w = 0.62 h): dark-wood pyramid, gold rim, swinging gold pendulum + weight */
const metroArt = (ang: number, dim: number) => (h: number) => {
  const w = h * 0.62, bt = h * 0.42;
  const body = `M${-w * 0.42} ${bt} L${-w * 0.15} ${-h / 2} L${w * 0.15} ${-h / 2} L${w * 0.42} ${bt} Z`;
  const slot = `M${-w * 0.2} ${h * 0.3} L${-w * 0.08} ${-h * 0.4} L${w * 0.08} ${-h * 0.4} L${w * 0.2} ${h * 0.3} Z`;
  return (
    <g>
      <rect x={-w / 2} y={bt - 4} width={w} height={h * 0.09} rx={h * 0.02} fill="#3A1C0E" stroke={OUT} strokeWidth={7} />
      <rect x={-w / 2 + 8} y={bt} width={w - 16} height={h * 0.018} fill={GOLD} opacity={0.85} />
      <path d={body} fill="#5E2C14" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M${-w * 0.42} ${bt} L${-w * 0.15} ${-h / 2} L${-w * 0.08} ${-h / 2} L${-w * 0.3} ${bt} Z`} fill="#8A4622" />
      <path d={body} fill="none" stroke={GOLD} strokeWidth={4} strokeLinejoin="round" opacity={0.85} transform={`scale(0.93)`} />
      <path d={slot} fill="#1E0C06" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      {Array.from({length: 7}, (_, i) => {
        const y = -h * 0.32 + i * h * 0.085;
        return <line key={i} x1={w * 0.05 + i * 1.2} y1={y} x2={w * 0.11 + i * 1.6} y2={y} stroke={GOLD} strokeWidth={3} opacity={0.7} />;
      })}
      <g transform={`translate(0 ${h * 0.3}) rotate(${ang})`}>
        <line x1={0} y1={0} x2={0} y2={-h * 0.7} stroke={OUT} strokeWidth={h * 0.04} strokeLinecap="round" />
        <line x1={0} y1={0} x2={0} y2={-h * 0.7} stroke={dim > 0.5 ? '#9AA6B8' : GOLD} strokeWidth={h * 0.02} strokeLinecap="round" />
        <path d={`M${-h * 0.06} ${-h * 0.36} H${h * 0.06} L${h * 0.045} ${-h * 0.46} H${-h * 0.045} Z`} fill={dim > 0.5 ? '#B8C2D2' : '#FFD54A'} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
        <circle cx={0} cy={-h * 0.7} r={h * 0.028} fill={dim > 0.5 ? '#B8C2D2' : '#FFE07A'} stroke={OUT} strokeWidth={5} />
      </g>
      <circle cx={0} cy={h * 0.3} r={h * 0.035} fill="#FFE07A" stroke={OUT} strokeWidth={6} />
      <path d={`M${-w * 0.36} ${bt - 10} L${-w * 0.14} ${-h / 2 + 18}`} stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.22} />
    </g>
  );
};

/** the viewer's voice: a gold dot with sound arcs on both sides, pulsing (no text) */
const VoiceIcon: React.FC<{t: number; x: number; y: number; s: number; o: number; energy: number}> = ({t, x, y, s, o, energy}) => {
  if (o <= 0.01) return null;
  const ph = t * (5 + 10 * energy);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <circle r={70} fill={GOLD} opacity={0.18 + 0.2 * energy} style={{filter: 'blur(18px)'}} />
      <circle r={17} fill={GOLD} stroke={OUT} strokeWidth={6} />
      {[-1, 1].map((sd) =>
        [34, 56, 78].map((r, k) => {
          const a = 42 * (Math.PI / 180);
          const d = `M${sd * r * Math.cos(a)} ${-r * Math.sin(a)} A${r} ${r} 0 0 ${sd > 0 ? 1 : 0} ${sd * r * Math.cos(a)} ${r * Math.sin(a)}`;
          const lit = 0.35 + 0.65 * Math.max(0, Math.sin(ph - k * 1.1));
          return (
            <g key={`${sd}${k}`}>
              <path d={d} fill="none" stroke={OUT} strokeWidth={17} strokeLinecap="round" />
              <path d={d} fill="none" stroke={GOLD} strokeWidth={9} strokeLinecap="round" opacity={lit} />
            </g>
          );
        }),
      )}
    </g>
  );
};

/** one bead of the ring: empty glass → gold (or red #15 / grey 16–20) */
const Bead: React.FC<{t: number; i: number; ringO: number}> = ({t, i, ringO}) => {
  const q = pop(t, T.twenty + i * 0.035);
  if (q.o <= 0 || ringO <= 0) return null;
  const a = ((48 + i * 18) * Math.PI) / 180; // bead 1 lower right → clockwise; #15 lands upper right, in clear view
  const x = RC.x + Math.cos(a) * RC.r, y = RC.y + Math.sin(a) * RC.r;
  const at = BEAD_AT[i];
  const on = t >= at;
  const fill = on ? (i < 14 ? GOLD : i === 14 ? RED : '#7C8698') : '#0B1E33';
  const s = on ? pressIn((t - at) / 0.16).s : 1;
  const r = 19;
  const redPulse = i === 14 && on ? 0.5 + 0.5 * Math.sin((t - at) * 14) : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${q.s * s})`} opacity={q.o * ringO}>
      {on && i < 15 && <circle r={r * 2.2} fill={i === 14 ? RED : GOLD} opacity={i === 14 ? 0.35 + 0.35 * redPulse : 0.35} style={{filter: 'blur(8px)'}} />}
      <circle r={r} fill={fill} stroke={OUT} strokeWidth={6} />
      {!on && <circle r={r - 6} fill="none" stroke={CYAN} strokeWidth={3} opacity={0.8} />}
      {on && <ellipse cx={-6} cy={-7} rx={6} ry={4} fill="#FFFFFF" opacity={0.65} />}
      {i === 14 && on && t < at + 0.6 && <circle r={r + 40 * clamp01((t - at) / 0.6)} fill="none" stroke={RED} strokeWidth={6} opacity={1 - clamp01((t - at) / 0.6)} />}
    </g>
  );
};

/** the tall glass (S6): fills fast with «ملعقة», then overflows */
const Glass: React.FC<{t: number}> = ({t}) => {
  const q = pop(t, T.s6);
  if (q.o <= 0) return null;
  const {x, top, bot, w} = GLASS;
  const tw = w / 2, bw = w * 0.42;
  const body = `M${x - tw} ${top} L${x - bw} ${bot - 30} Q${x - bw} ${bot} ${x - bw + 30} ${bot} H${x + bw - 30} Q${x + bw} ${bot} ${x + bw} ${bot - 30} L${x + tw} ${top}`;
  const slots: [number, number][] = [];
  for (let r = 0; r < 6; r++) for (const c of [1, -1]) slots.push([x + c * (96 + r * 4), bot - 52 - r * 66]);
  const fillAt = (k: number) => T.suck + 0.15 + k * 0.055;
  const level = slots.filter((_, k) => t >= fillAt(k) + 0.2).length;
  slots.forEach((s, k) => { if (k % 2 === 0) cueSfx('tick', `c08-fill-${k}`, t >= fillAt(k) && t < fillAt(k) + 0.1, s[0], {at: fillAt(k), hit: 0.25}); });
  const spills = [0, 1, 2, 3, 4, 5].map((j) => ({at: T.full - 0.05 + j * 0.2, side: j % 2 ? -1 : 1}));
  return (
    <g transform={`translate(${x} ${bot}) scale(${q.s}) translate(${-x} ${-bot})`} opacity={q.o}>
      <HoloRing x={x} y={bot + 20} rx={280} t={t} />
      <path d={body} fill={CYAN} opacity={0.1} />
      <path d={body} fill="none" stroke={CYAN} strokeWidth={30} opacity={0.25} style={{filter: 'blur(12px)'}} />
      <rect x={x - bw + 8} y={bot - 12 - level * 36} width={bw * 2 - 16} height={level * 36} rx={20} fill={CYAN} opacity={0.16} />
      {slots.map(([sx, sy], k) => {
        const at = fillAt(k);
        if (t < at) return null;
        const [wx, wy] = move(t, at, [x, top - 60], [sx, sy], 0.3, ease.out);
        return <GlowText key={k} text="ملعقة" x={wx} y={wy} size={56} tone={k % 3 === 0 ? 'cyan' : 'white'} glow={0.6} id={`c08gw${k}`} />;
      })}
      {spills.map((s, j) => {
        if (t < s.at) return null;
        const [ox, oy] = move(t, s.at, [x + s.side * 70, top - 30], [x + s.side * 340, top + 330], 0.8, ease.in);
        const o = 1 - clamp01((t - s.at - 0.55) / 0.3);
        if (o <= 0) return null;
        return (
          <g key={j} opacity={o} transform={`translate(${ox} ${oy}) rotate(${s.side * 40 * ease.in(clamp01((t - s.at) / 0.8))}) translate(${-ox} ${-oy})`}>
            <GlowText text="ملعقة" x={ox} y={oy} size={56} tone="white" glow={0.6} id={`c08sp${j}`} />
          </g>
        );
      })}
      <path d={body} fill="none" stroke={OUT} strokeWidth={14} strokeLinejoin="round" />
      <path d={body} fill="none" stroke="#E6FAFF" strokeWidth={6} strokeLinejoin="round" opacity={0.9} />
      <ellipse cx={x} cy={top} rx={tw} ry={26} fill="none" stroke={OUT} strokeWidth={12} />
      <ellipse cx={x} cy={top} rx={tw} ry={26} fill="none" stroke="#E6FAFF" strokeWidth={5} />
      <path d={`M${x - tw + 40} ${top + 50} L${x - bw + 34} ${bot - 60}`} stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" opacity={0.35} />
    </g>
  );
};

const STAGE_CAM: [number, number, number, number][] = [
  [T.s2, 960, 540, 1.0], [T.s4, 960, 540, 1.0], [T.melt - 0.3, 900, 450, 1.08], [T.s5, 900, 450, 1.08], [T.s5 + 0.7, 960, 540, 1.0],
];

const TryStage: React.FC<{t: number}> = ({t}) => {
  const fr = Math.floor(t * 30);
  const [ccx, ccy, cz] = camKeys(t, STAGE_CAM);
  const br = 1 + 0.006 * Math.sin(t * 0.9);
  // ── the word: pops at T.word, re-centres in S3
  const [wx, wy] = move(t, T.s3, [1250, 250], [RC.x, RC.y], 0.6);
  const wq = pop(t, T.word - 0.1);
  let st = 1;
  for (const a of STAMPS) if (t >= a) st = pressIn((t - a) / 0.165).s;
  for (const a of BEAD_AT.slice(4, 15)) if (t >= a && t < a + 0.1) st = 1 + 0.08 * (1 - (t - a) / 0.1);
  const shiv = t >= T.strange && t < T.sounds + 0.1 ? clamp01((t - T.strange) / 0.3) * (t > T.lose ? 1.4 : 1) : 0;
  const jx = shiv * (rand(fr * 3 + 1) - 0.5) * 12, jy = shiv * (rand(fr * 5 + 2) - 0.5) * 8;
  const greyW = ease.inOut(clamp01((t - T.lose) / 0.6));
  const wordO = t < T.sounds ? 1 : 0;
  // ── the spoon: rises in S2, shrinks under the word in S3, greys at T.lose, turns over in S5, sucked into the glass in S6
  const [sx0, sy0] = move(t, T.s3, [1250, 610], [RC.x, 850], 0.6);
  const sh = keyv(t, [[T.s3, 380], [T.s3 + 0.6, 220]]);
  const grey = ease.inOut(clamp01((t - T.lose) / 0.5));
  const turn = 40 * ease.inOut(clamp01((t - T.s5) / 2.6)) + 180 * ease.inOut(clamp01((t - T.flip) / 0.5)) + Math.sin(t * 1.7) * 4 * (t > T.s5 ? 1 : 0);
  const [spx, spy] = t < T.suck ? [sx0, sy0] : move(t, T.suck + 0.1, [sx0, sy0], [GLASS.x, GLASS.top + 10], 0.45, ease.in);
  const spS = t < T.suck + 0.1 ? 1 : 1 - 0.8 * ease.in(clamp01((t - T.suck - 0.1) / 0.45));
  const spO = t < T.suck + 0.4 ? 1 : 1 - clamp01((t - T.suck - 0.4) / 0.15);
  const ringO = 1 - clamp01((t - T.s5) / 0.4);
  // ── the meaning thread (word ↔ spoon): dims with every repetition, then SNAPS at T.lose
  const thDraw = ease.out(clamp01((t - T.word) / 0.4));
  const strK = t < T.st1 ? 1 : t < T.turn ? 1 - 0.1 * STAMPS.filter((a) => t >= a).length : t < T.strange ? 0.55 - 0.15 * clamp01((t - T.turn) / 1.0) : 0.3;
  const fl = t > T.turn ? 0.7 + 0.3 * Math.abs(Math.sin(t * 29)) : 1;
  const thread = `M${wx} ${wy + 70} C${wx - 40} ${(wy + sy0) / 2} ${spx + 40} ${(wy + sy0) / 2 + 20} ${spx} ${spy - sh * 0.45}`;
  const rec = ease.out(clamp01((t - T.lose) / 0.35)), snapO = 1 - clamp01((t - T.lose - 0.4) / 0.6);
  // ── the metronome
  const mx = t < T.s6 ? moveTo(t, T.s3, 2250, META.x, 0.55, ease.out) : META.x;
  const mfo = flyOut(t, T.s6, 1, 0, 0.35);
  const ang = metroAngle(t);
  const mDim = clamp01((t - T.lose) / 0.4);
  MT.forEach((a, k) => {
    if (a > T.lose || a < T.s3) return;
    if (a > T.turn && a < T.strange && k % 2 === 1) return;
    cueSfx('tick', `c08-metro-${k}`, t >= a && t < a + 0.12, META.x, {at: a, hit: 0.01});
  });
  // ── the voice icon
  const vq = pop(t, T.wave - 0.05);
  const [vx, vy] = move(t, T.s3, [960, 935], [1345, 905], 0.6);
  const vO = vq.o * (1 - clamp01((t - T.s5 - 0.2) / 0.4));
  let energy = 0.35;
  for (const a of STAMPS) if (t >= a && t < a + 0.35) energy = 1;
  if (t >= T.turn && t < T.fifteen + 0.2) energy = 1;
  // ── pills (screen space)
  const p20 = p3(t, T.twenty - 0.05);
  const p20out = flyOut(t, T.fifteen - 0.1, 0, -1);
  const p15 = p3(t, T.fifteen);
  const p15o = 1 - clamp01((t - T.melt) / 0.3);
  // ── S5 halves + S6 suck
  const suck = (from: [number, number], k: number) => move(t, T.suck + 0.02 + k * 0.06, from, [GLASS.x, GLASS.top + 10], 0.42, ease.in);
  const suckS = (k: number) => 1 - 0.75 * ease.in(clamp01((t - T.suck - 0.02 - k * 0.06) / 0.42));
  const suckO = (k: number) => (t < T.suck ? 1 : 1 - clamp01((t - T.suck - 0.32 - k * 0.06) / 0.14));
  const bumpDx = (() => {
    if (t < T.bump - 0.3) return 0;
    if (t < T.bump) return 85 * ease.in(clamp01((t - (T.bump - 0.3)) / 0.3));
    const e = t - T.bump;
    return 85 * Math.exp(-3.2 * e) * Math.cos(11 * e);
  })();
  sfx('glitch', 'c08-snap', t, T.lose + 0.05, RC.x);
  [0, 4, 8, 12, 16].forEach((i) => sfx('tick', `c08-bead-in-${i}`, t, T.twenty + i * 0.035, RC.x));
  sfx('whoosh', 'c08-spoonflip', t, T.flip, RC.x);
  return (
    <g>
      <NightSky t={t} id="c08sky" />
      <Rays t={t} id="c08rays" tone="cyan" spin={2} />
      <rect x={-50} y={-50} width={2020} height={1180} fill="#06121F" opacity={0.42} />
      <Bokeh t={t} n={22} color={CYAN} seed={7} />
      <Bokeh t={t} n={10} color={SILVER} seed={3} />
      <g transform={`${camT(ccx, ccy, cz * br)}`}>
        <GridFloor id="c08floor" t={t} wide />
        <Spotlight x={sx0} y={sy0 + sh * 0.5 + 20} w={560} color={ICE} id="c08spot" o={0.55 * (t < T.s6 ? 1 : 1 - clamp01((t - T.s6) / 0.4))} />
        {/* the spoon on its holo ring */}
        <g opacity={t < T.suck ? 1 : 1 - clamp01((t - T.suck) / 0.3)}><HoloRing x={sx0} y={sy0 + sh * 0.5 + 18} rx={sh * 0.8} t={t} /></g>
        {spO > 0 && t >= T.spoon - 0.05 && (
          <g transform={`translate(${spx} ${spy}) rotate(${turn}) scale(${(sh / 380) * spS})`} opacity={spO * (1 - 0.35 * grey)}
            style={{filter: grey > 0.01 ? `grayscale(${grey}) brightness(${1 - 0.4 * grey})` : undefined}}>
            <HeroObject t={t} at={T.spoon - 0.05} src={SPOON_SRC} ar={ART['silver-spoon']?.ar ?? 1.059} x={0} y={0} h={380} glow={CYAN} enter="rise" sparkles={grey > 0.5 ? 0 : 4} id="c08spoon" />
          </g>
        )}
        {/* the meaning thread */}
        {t >= T.word && t < T.lose && <Thread t={t} d={thread} str={strK * fl} draw={thDraw} />}
        {t >= T.lose && snapO > 0 && (
          <g opacity={snapO}>
            <path d={thread} fill="none" stroke={ICE} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${0.5 * (1 - rec)} 2`} opacity={0.6} />
            <path d={thread} fill="none" stroke={ICE} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`0 ${0.5 + 0.5 * rec} ${0.5 * (1 - rec)} 2`} opacity={0.6} />
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const a = (i / 6) * Math.PI * 2 + 0.4, r = 20 + 90 * rec;
              const mid = getPointAtLength(thread, getLength(thread) * 0.5);
              return <Sparkle key={i} x={mid.x + Math.cos(a) * r} y={mid.y + Math.sin(a) * r} r={22 * (1 - rec) + 6} o={1 - rec} color={i % 2 ? '#FFFFFF' : CYAN} />;
            })}
          </g>
        )}
        {/* the metronome */}
        {t >= T.s3 - 0.05 && mfo.o > 0 && (
          <g transform={`translate(${mfo.dx} 0)`} opacity={mfo.o * (1 - 0.3 * clamp01((t - T.s5) / 0.5))}
            style={{filter: mDim > 0.01 ? `saturate(${1 - 0.6 * mDim}) brightness(${1 - 0.25 * mDim})` : undefined}}>
            <ellipse cx={mx} cy={META.y + META.h * 0.5 + 6} rx={190} ry={22} fill="#000" opacity={0.35} />
            <HeroObject t={t} at={T.s3 - 0.05} draw={metroArt(ang, mDim)} ar={0.62} x={mx} y={META.y} h={META.h} glow={mDim > 0.5 ? '#8A93A8' : CYAN} float={false} sparkles={mDim > 0.5 ? 0 : 3} id="c08metro" />
          </g>
        )}
        {/* the 20 beads */}
        {t >= T.twenty && Array.from({length: 20}, (_, i) => <Bead key={i} t={t} i={i} ringO={ringO} />)}
        {/* echo ghosts of each stamp */}
        {STAMPS.map((a, i) => {
          const u = clamp01((t - a) / 0.7);
          if (t < a || u >= 1) return null;
          return (
            <g key={i} opacity={0.5 * (1 - u)} transform={`translate(${wx} ${wy}) scale(${1 + 0.35 * u}) translate(${-wx} ${-wy})`}>
              <GlowText text="ملعقة" x={wx} y={wy} size={WSIZE} tone="cyan" id={`c08ghost${i}`} />
            </g>
          );
        })}
        {/* the joined word */}
        {wq.o > 0 && wordO > 0 && (
          <g transform={`translate(${wx + jx} ${wy + jy}) rotate(${shiv * (rand(fr * 7) - 0.5) * 3}) scale(${wq.s * st}) translate(${-wx} ${-wy})`} opacity={wq.o}>
            <g opacity={1 - greyW}><GlowText text="ملعقة" x={wx} y={wy} size={WSIZE} tone="white" id="c08word" /></g>
            {greyW > 0 && <g opacity={greyW}><GlowText text="ملعقة" x={wx} y={wy} size={WSIZE} tone="grey" glow={0.3} id="c08wordg" /></g>}
          </g>
        )}
        {t >= T.ok - 0.05 && <PopG t={t} at={T.ok - 0.05} x={1250 + WW / 2 + 40} y={170} out={T.s3}><Mark kind="check" x={1250 + WW / 2 + 40} y={170} r={36} /></PopG>}
        {/* ★ the letters come apart, lose their glow, melt into sound */}
        {t >= T.sounds && t < T.mil + 0.4 && LETTERS.map((ch, i) => {
          const x0 = RC.x + WW / 2 - (WW * (i + 0.5)) / 5;
          const [lx, ly] = move(t, T.sounds, [x0, RC.y], [x0 + L_DX[i], RC.y + L_DY[i]], 1.6, ease.out);
          const fx = Math.sin(t * 1.3 + i) * 8, fy = Math.cos(t * 1.1 + i * 2) * 8;
          const rot = L_ROT[i] * ease.out(clamp01((t - T.sounds) / 1.6)) + Math.sin(t * 0.8 + i) * 4;
          const melt = clamp01((t - T.melt - i * 0.06) / 0.35);
          const X = lx + fx, Y = ly + fy;
          const half = i < 2 ? HALF_R : HALF_L;
          const [qx, qy] = t < T.mil - 0.05 ? [X, Y] : move(t, T.mil - 0.05, [X, Y], [half.x, half.y], 0.3, ease.in);
          const sqO = melt * (1 - clamp01((t - T.mil - (i < 2 ? 0.15 : 0.45)) / 0.12));
          return (
            <g key={i}>
              {melt < 1 && (
                <g transform={`translate(${X} ${Y}) rotate(${rot}) scale(${1 - 0.5 * melt} ${1 - 0.85 * melt}) translate(${-X} ${-Y})`} opacity={1 - melt}>
                  <GlowText text={ch} x={X} y={Y} size={WSIZE} tone="grey" glow={0.25} id={`c08lg${i}`} />
                </g>
              )}
              <Squiggle x={qx} y={qy} phase={t * 7 + i} amp={22 + 8 * Math.sin(t * 3 + i)} rot={rot * 0.5} o={sqO} s={0.4 + 0.6 * melt} />
            </g>
          );
        })}
        {/* S5 — «مِل… عَقة»: two strangers with a gap, each wobbling on its own */}
        {[HALF_R, HALF_L].map((h, i) => {
          const at = i === 0 ? T.mil : T.aqa;
          const q = pop(t, at);
          if (q.o <= 0) return null;
          const bx = (i === 0 ? -1 : 1) * bumpDx;
          const [hx, hy] = t < T.suck ? [h.x + bx, h.y] : suck([h.x, h.y], i);
          const wob = Math.sin(t * 2.6 + i * 2) * 6, by = Math.sin(t * 2 + i * 1.7) * 9;
          const sc = q.s * (t < T.suck ? 1 : suckS(i));
          return (
            <g key={h.text} transform={`translate(${hx} ${hy + by}) rotate(${wob}) scale(${sc})`} opacity={q.o * suckO(i)}>
              <GlowText text={h.text} x={0} y={0} size={130} tone="white" id={`c08half${i}`} />
            </g>
          );
        })}
        {t >= T.what - 0.1 && (() => {
          const q = pop(t, T.what - 0.1);
          const sq = t >= T.bump - 0.05 && t < T.bump + 0.4 ? 1 - 0.25 * Math.sin(Math.PI * clamp01((t - T.bump + 0.05) / 0.45)) : 1;
          const [qx, qy] = t < T.suck ? [QM.x, QM.y] : suck([QM.x, QM.y], 2);
          return (
            <g transform={`translate(${qx} ${qy + Math.sin(t * 2.2) * 6}) scale(${q.s * (t < T.suck ? 1 : suckS(2))} ${q.s * sq * (t < T.suck ? 1 : suckS(2))})`} opacity={q.o * suckO(2)}>
              <GlowText text="؟" x={0} y={0} size={160} tone="gold" id="c08q5" />
            </g>
          );
        })()}
        {/* S6 — the glass that fills up: saturation */}
        <Glass t={t} />
        <VoiceIcon t={t} x={vx} y={vy} s={vq.s} o={vO} energy={energy} />
      </g>
      {/* pills */}
      {p20 > 0 && p20out.o > 0 && (
        <g transform={`translate(${p20out.dx} ${p20out.dy})`} opacity={p20out.o}>
          <NPill text="عشرين مرة" x={1060} y={95} size={56} kind="gold" id="c08p20" p={p20} />
        </g>
      )}
      {p15 > 0 && p15o > 0 && (
        <g opacity={p15o}><NPill text="المرة الخمسطعش تقريباً" x={1060} y={95} size={48} kind="gold" id="c08p15" p={p15} /></g>
      )}
      <Flash t={t} at={T.lose} strength={0.22} color={ICE} />
      {t >= T.s6 && <Centered t={t} id="c08t6" y={180} size={130} cx={1120} words={[{w: 'التشبع', at: T.full - 0.08, tone: 'gold'}, {w: 'الدلالي', at: T.dal2 - 0.08}]} />}
    </g>
  );
};

// S2 · 425.10 · «جرب معي الحين. قل كلمة "ملعقة". عادي.»
export const S2: React.FC<{t: number}> = ({t}) => <TryStage t={t} />;
// S3 · 427.90 · «الحين قلها بسرعة عشرين مرة ورا بعض: ملعقة، ملعقة، ملعقة، ملعقة…»
export const S3: React.FC<{t: number}> = ({t}) => <TryStage t={t} />;
// S4 · 433.55 ★ SIGNATURE — «عند المرة الخمسطعش تقريباً يصير شي غريب… الكلمة تفقد معناها، تصير مجرد أصوات»
export const S4: React.FC<{t: number}> = ({t}) => <TryStage t={t} />;
// S5 · 439.60 · «مِل… عَقة. وش هذي الكلمة أصلاً؟» (+ the voice's pause)
export const S5: React.FC<{t: number}> = ({t}) => <TryStage t={t} />;
// S6 · 444.70 · «المصطلح…» — the overflowing glass + «التشبع الدلالي»
export const S6: React.FC<{t: number}> = ({t}) => <TryStage t={t} />;

// ═════════════════════════════════════════════ S7 · 446.75 · a 1962 study at sunset: Leon, his thesis, 1962
const FLOOR7 = 905;
const DESK = {x0: 240, x1: 880, top: 700};
const LEON = {x0: 1770, x1: 1010, s: 1.3};
const bookArt = (h: number) => {
  const w = h * 0.78;
  return (
    <g>
      <rect x={-w / 2 + 10} y={-h / 2 + 10} width={w} height={h} rx={10} fill="#E8E0C8" stroke={OUT} strokeWidth={8} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill="#1E3A7A" stroke={OUT} strokeWidth={8} />
      <rect x={-w / 2} y={-h / 2} width={w * 0.16} height={h} rx={8} fill="#142A5C" stroke={OUT} strokeWidth={6} />
      <rect x={-w / 2 + w * 0.3} y={-h / 2 + h * 0.18} width={w * 0.56} height={h * 0.3} rx={8} fill="none" stroke={GOLD} strokeWidth={6} />
      <path d={`M${-w / 2 + w * 0.36} ${-h / 2 + h * 0.3} H${w / 2 - w * 0.2} M${-w / 2 + w * 0.36} ${-h / 2 + h * 0.38} H${w / 2 - w * 0.28}`} stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
      <path d={`M${-w / 2 + w * 0.08} ${-h / 2 + 20} V${h / 2 - 20}`} stroke={GOLD} strokeWidth={4} opacity={0.8} />
      <path d={`M${-w / 2 + w * 0.26} ${-h / 2 + 18} L${-w / 2 + w * 0.26} ${h / 2 - 30}`} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.25} />
    </g>
  );
};
/** a green banker's desk lamp (desk-lamp art when it lands), bottom-centred at (x, y), height h, with its light pool */
const DeskLamp: React.FC<{t: number; x: number; y: number; h: number}> = ({t, x, y, h}) => {
  const fl = 0.92 + 0.08 * Math.sin(t * 3.1 + phaseOf(`c08lamp${Math.round(x)}`));
  return (
    <g>
      <path d={`M${x - h * 0.34} ${y - h * 0.62} L${x + h * 0.34} ${y - h * 0.62} L${x + h * 1.25} ${y + 4} L${x - h * 1.25} ${y + 4} Z`} fill="#FFE2A6" opacity={0.12 * fl} />
      <ellipse cx={x} cy={y + 2} rx={h * 1.3} ry={h * 0.14} fill="#FFD98A" opacity={0.4 * fl} style={{filter: 'blur(8px)'}} />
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
      {([['#B23A48', 170, -6], ['#2F6FD0', 150, 8], ['#C9963C', 160, -4], ['#2F8F5A', 130, 10]] as [string, number, number][]).map(([c, w, dx], i) => {
        const bh = h / 4, by = y - bh * (i + 1);
        return (
          <g key={i}>
            <rect x={x - w / 2 + dx} y={by} width={w} height={bh} rx={6} fill={c} stroke={OUT} strokeWidth={6} />
            <rect x={x - w / 2 + dx + 10} y={by + bh * 0.3} width={w - 26} height={bh * 0.3} fill="#F4EAD0" opacity={0.85} />
          </g>
        );
      })}
    </g>
  </ArtOr>
);
/** an evening room (night look): indigo-violet panelled wall, plank floor, a warm pool */
const NightRoom: React.FC<{t: number; id: string; floor?: number; poolX: number; poolY: number; pool?: number; poolColor?: string}> = ({t, id, floor = 905, poolX, poolY, pool = 1, poolColor = '#FFD98A'}) => {
  const g = uid('c08room', id);
  const flick = 0.92 + 0.08 * Math.sin(t * 6.1) * Math.sin(t * 2.3);
  return (
    <g>
      <defs>
        <linearGradient id={`${g}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24195C" /><stop offset="1" stopColor="#43348C" /></linearGradient>
        <radialGradient id={`${g}p`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor={poolColor} stopOpacity="0.5" /><stop offset="1" stopColor={poolColor} stopOpacity="0" /></radialGradient>
      </defs>
      <rect x={-200} y={-200} width={2320} height={floor + 200} fill={`url(#${g}w)`} />
      <g opacity={0.22} stroke="#18104A" strokeWidth={6}>{Array.from({length: 14}, (_, i) => <line key={i} x1={-80 + i * 160} y1={-200} x2={-80 + i * 160} y2={floor - 150} />)}</g>
      <rect x={-200} y={floor - 150} width={2320} height={150} fill="#34286E" />
      <line x1={-200} y1={floor - 150} x2={2120} y2={floor - 150} stroke="#5A4AA8" strokeWidth={10} />
      <ellipse cx={poolX} cy={poolY} rx={560} ry={440} fill={`url(#${g}p)`} opacity={flick * pool} />
      <rect x={-200} y={floor} width={2320} height={1280 - floor} fill="#5E3A2C" />
      {[floor + 30, floor + 75, floor + 125, floor + 185].map((y) => <line key={y} x1={-200} y1={y} x2={2120} y2={y} stroke="#40241A" strokeWidth={5} />)}
      <rect x={-200} y={floor - 6} width={2320} height={14} fill="#2A1838" />
    </g>
  );
};

export const S7: React.FC<{t: number}> = ({t}) => {
  const lx = moveTo(t, T.leon - 0.05, LEON.x0, LEON.x1, 1.35);
  const walking = t >= T.leon - 0.05 && t < T.leon + 1.3;
  const pose = walking ? 'walk' : t >= T.thesis - 0.1 ? 'hold' : 'idle';
  const capOn = t >= T.thesis - 0.1;
  const headY = FLOOR7 - 330 * LEON.s;
  const [tpx, tpy] = move(t, T.thesis + 0.1, [1120, 160], [600, 430], 0.6);
  const win = {x: 1030, y: 110, w: 380, h: 400};
  const cz = 1 + 0.03 * ease.inOut(clamp01((t - T.s7) / 4));
  return (
    <g transform={camT(960, 540, cz)}>
      <NightRoom t={t} id="c08st7" poolX={420} poolY={640} />
      {/* the sunset window + its orange light shaft */}
      <defs>
        <linearGradient id="c08sun7" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A2E8A" /><stop offset="0.55" stopColor="#FF6A6A" /><stop offset="1" stopColor="#FFB547" /></linearGradient>
        <clipPath id="c08win7"><rect x={win.x} y={win.y} width={win.w} height={win.h} rx={14} /></clipPath>
      </defs>
      <path d={`M${win.x + 20} ${win.y + win.h} L${win.x + win.w - 20} ${win.y + win.h} L${win.x + win.w - 380} ${FLOOR7 + 120} L${win.x - 260} ${FLOOR7 + 120} Z`} fill="#FFB547" opacity={0.13 + 0.03 * Math.sin(t * 1.4)} />
      <g clipPath="url(#c08win7)">
        <rect x={win.x} y={win.y} width={win.w} height={win.h} fill="url(#c08sun7)" />
        <circle cx={win.x + 250} cy={win.y + 300} r={70} fill="#FFE07A" />
        <circle cx={win.x + 250} cy={win.y + 300} r={110} fill="#FFE07A" opacity={0.3} />
        <path d={`M${win.x} ${win.y + 340} h60 v-50 h50 v30 h40 v-80 h70 v60 h50 v-30 h60 v70 h60 v80 H${win.x} Z`} fill="#3A1E5A" />
      </g>
      <rect x={win.x} y={win.y} width={win.w} height={win.h} rx={14} fill="none" stroke="#7A4A2A" strokeWidth={18} />
      <rect x={win.x} y={win.y} width={win.w} height={win.h} rx={14} fill="none" stroke={OUT} strokeWidth={6} />
      <line x1={win.x + win.w / 2} y1={win.y} x2={win.x + win.w / 2} y2={win.y + win.h} stroke="#7A4A2A" strokeWidth={12} />
      <line x1={win.x} y1={win.y + win.h / 2} x2={win.x + win.w} y2={win.y + win.h / 2} stroke="#7A4A2A" strokeWidth={12} />
      {/* the blackboard with chalk scribbles (and a chalk spoon) */}
      <rect x={150} y={150} width={600} height={330} rx={10} fill="#1F3A2E" stroke="#7A4A2A" strokeWidth={18} />
      <rect x={150} y={150} width={600} height={330} rx={10} fill="none" stroke={OUT} strokeWidth={6} />
      {[0, 1, 2].map((i) => <path key={i} d={scribbleD(300, 26, 11 + i)} transform={`translate(${560 - i * 30} ${230 + i * 70}) scale(0.9)`} fill="none" stroke="#E8F0EA" strokeWidth={6} strokeLinecap="round" opacity={0.75} />)}
      <g transform="translate(270 360) rotate(-30)" opacity={0.8}>
        <ellipse cx={0} cy={-40} rx={22} ry={32} fill="none" stroke="#E8F0EA" strokeWidth={6} />
        <line x1={0} y1={-8} x2={0} y2={70} stroke="#E8F0EA" strokeWidth={6} strokeLinecap="round" />
      </g>
      <rect x={170} y={476} width={560} height={14} rx={6} fill="#5A3420" stroke={OUT} strokeWidth={4} />
      {/* the door he walks in from */}
      <rect x={1690} y={340} width={190} height={FLOOR7 - 340} fill="#FFD27A" opacity={0.75} />
      <rect x={1690} y={340} width={190} height={FLOOR7 - 340} fill="none" stroke="#7A4A2A" strokeWidth={16} />
      <path d={`M1690 340 L1600 380 L1600 ${FLOOR7 + 20} L1690 ${FLOOR7}`} fill="#6A3E24" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <ellipse cx={1780} cy={FLOOR7 + 40} rx={200} ry={30} fill="#FFD27A" opacity={0.25} style={{filter: 'blur(10px)'}} />
      {/* the desk */}
      <rect x={DESK.x0 + 20} y={DESK.top} width={30} height={FLOOR7 - DESK.top} fill="#3A2214" stroke={OUT} strokeWidth={6} />
      <rect x={DESK.x1 - 250} y={DESK.top + 20} width={230} height={FLOOR7 - DESK.top - 20} rx={8} fill="#5A3420" stroke={OUT} strokeWidth={7} />
      {[0, 1].map((i) => <rect key={i} x={DESK.x1 - 220} y={DESK.top + 50 + i * 80} width={170} height={60} rx={6} fill="#6A3E24" stroke={OUT} strokeWidth={5} />)}
      <rect x={DESK.x0 - 10} y={DESK.top - 6} width={DESK.x1 - DESK.x0 + 20} height={32} rx={8} fill="#8A5530" stroke={OUT} strokeWidth={8} />
      <rect x={DESK.x0} y={DESK.top} width={DESK.x1 - DESK.x0} height={6} fill="#FFFFFF" opacity={0.18} />
      <DeskLamp t={t} x={330} y={DESK.top - 4} h={230} />
      <BookStack x={800} y={DESK.top - 4} h={140} />
      <HeroObject t={t} at={T.thesis - 0.05} draw={bookArt} ar={0.78} x={600} y={DESK.top - 130} h={240} glow={GOLD} enter="drop" sparkles={3} id="c08thesis" float={false} />
      {/* Leon */}
      <StoryPerson t={t} x={lx} y={FLOOR7} s={LEON.s} role="scientist" outfit="labcoat" glasses rim={CYANRIM} pose={pose} flip={t >= T.leon - 0.05}
        hat={capOn ? 'grad' : undefined} id="c08leon" />
      {capOn && t < T.thesis + 0.8 && [0, 1, 2, 3].map((i) => {
        const u = clamp01((t - T.thesis + 0.1) / 0.7), a = i * 1.57 + 0.5;
        return <Sparkle key={i} x={LEON.x1 + Math.cos(a) * (60 + 80 * u)} y={headY - 60 + Math.sin(a) * (40 + 60 * u)} r={22 * (1 - u) + 4} o={1 - u} color={GOLD} />;
      })}
      <NPill text="ليون جاكوبوفيتس جيمس" x={lx} y={headY - 120} size={48} kind="white" id="c08leonp" p={p3(t, T.leon)} />
      <NPill text="التشبع الدلالي" x={tpx} y={tpy} size={48} kind="gold" id="c08term7" p={p3(t, T.s7 - 0.1)} />
      <YearBadge t={t} at={T.year} year={1962} from={2026} x={1580} y={225} size={120} id="c08year" />
    </g>
  );
};

// ═════════════════════════════════════════════ S8–S9 · the dive: tired neurons
const CLOSE = {x: 900, y: 1020, s: 2.0};
const NEUR: [number, number, number][] = [[-170, -100, 30], [160, -120, 32], [-150, 130, 28], [170, 120, 30], [0, -200, 24]];
const CL = {x: 960, y: 560};
const PATH_D = `M2080 260 C1760 200 1560 420 1360 480 S1120 540 ${CL.x + 90} ${CL.y}`;
type Pulse = {at: number; dur: number; str: number; word?: boolean; bare?: boolean};
const PULSES: Pulse[] = (() => {
  const out: Pulse[] = [{at: T.meaning - 0.55, dur: 0.6, str: 1, word: true}];
  let tt = T.tired - 0.1, dur = 0.48, i = 0;
  while (tt < T.bare - 0.75) {
    const str = tt < T.weak ? 1 : Math.max(0.18, 1 - (tt - T.weak) / 2.6);
    out.push({at: tt, dur, str});
    tt += Math.max(0.24, 0.46 - i * 0.03);
    dur = Math.max(0.3, dur - 0.02);
    i++;
  }
  out.push({at: T.bare - 0.6, dur: 0.6, str: 0.5, bare: true});
  return out;
})();
const MIND_CAM: [number, number, number, number][] = [
  [T.dive + 0.9, 980, 560, 1.0], [T.cells - 0.2, 980, 560, 1.04], [T.meaning, 1060, 540, 1.1], [T.s9, 960, 560, 1.32], [T.bare + 1.0, 960, 565, 1.4],
];
const MindScene: React.FC<{t: number}> = ({t}) => {
  const [cx, cy, z] = camKeys(t, MIND_CAM);
  const L = getLength(PATH_D);
  const lit = clamp01((t - T.cells + 0.1) / 0.35);
  const droop = ease.inOut(clamp01((t - T.tired + 0.1) / 2.5));
  const dark = clamp01((t - T.bare) / 0.6);
  const spoonO = t < T.meaning - 0.05 ? 0.12 : t < T.f1 - 0.05 ? 1 : t < T.f2 - 0.05 ? 0.62 : t < T.f3 - 0.05 ? 0.3 : t < T.f3 + 0.25 ? 0.3 * (1 - (t - T.f3 + 0.05) / 0.3) : 0;
  [T.f1, T.f2, T.f3].forEach((a, i) => sfx('tick', `c08-spoonstep-${i}`, t, a - 0.05, CL.x));
  let flash = 0;
  for (const p of PULSES) {
    const e = t - (p.at + p.dur);
    if (e >= 0 && e < 0.35 && !p.bare) flash = Math.max(flash, p.str * (1 - e / 0.35));
  }
  const glowK = (0.25 + 0.75 * lit) * (1 - 0.55 * droop) * (1 - 0.7 * dark) + 0.5 * flash;
  return (
    <g>
      <MindWorld t={t} id="c08mind" tone="teal" calm={0.8} />
      <g transform={camT(cx, cy, z)}>
        <path d={PATH_D} fill="none" stroke={CYAN} strokeWidth={10} opacity={0.18} />
        <path d={PATH_D} fill="none" stroke={CYAN} strokeWidth={3} opacity={0.4} strokeDasharray="14 12" />
        <circle cx={CL.x} cy={CL.y} r={300} fill={CYAN} opacity={0.08 * glowK} style={{filter: 'blur(40px)'}} />
        {flash > 0 && <circle cx={CL.x} cy={CL.y} r={120 + 140 * flash} fill={ICE} opacity={0.35 * flash} style={{filter: 'blur(20px)'}} />}
        {NEUR.map(([dx, dy, r], i) => {
          const q = pop(t, T.cells - 0.15 + i * 0.08);
          const x = CL.x + dx, y = CL.y + dy + droop * 14;
          const dend = [0, 1, 2, 3].map((k) => {
            const a = (k / 4) * Math.PI * 2 + i * 0.7;
            const ex = x + Math.cos(a) * r * 2.6, ey = y + Math.sin(a) * r * 2.6 + droop * 40 * (Math.sin(a) > -0.5 ? 1 : 0.4);
            return `M${x} ${y} Q${x + Math.cos(a) * r * 1.6} ${y + Math.sin(a) * r * 1.6 + droop * 20} ${ex} ${ey}`;
          });
          const base = t < T.cells - 0.15 ? 0.35 : q.o;
          const sc = t < T.cells - 0.15 ? 0.8 : 0.8 + 0.2 * q.s;
          return (
            <g key={i} opacity={base} transform={`translate(${x} ${y}) scale(${sc}) translate(${-x} ${-y})`}>
              <line x1={x} y1={y} x2={CL.x} y2={CL.y} stroke={CYAN} strokeWidth={5} opacity={0.5 * glowK} />
              {dend.map((d, k) => <path key={k} d={d} fill="none" stroke={OUT} strokeWidth={9} strokeLinecap="round" />)}
              {dend.map((d, k) => <path key={'c' + k} d={d} fill="none" stroke={CYAN} strokeWidth={4} strokeLinecap="round" opacity={0.4 + 0.6 * glowK} />)}
              <circle cx={x} cy={y} r={r * 1.7} fill={CYAN} opacity={0.4 * glowK} style={{filter: 'blur(10px)'}} />
              <circle cx={x} cy={y} r={r} fill={glowK > 0.5 ? '#9FF3FF' : '#3C8A9A'} stroke={OUT} strokeWidth={6} />
              <ellipse cx={x - r * 0.3} cy={y - r * 0.35} rx={r * 0.35} ry={r * 0.18} fill="#FFFFFF" opacity={0.6} />
              {droop > 0.3 && i % 2 === 0 && (() => {
                const u = (t * 0.9 + i * 0.3) % 1;
                return <path d={`M${x + r * 0.9} ${y - r * 0.2 + u * 50} q-9 14 0 20 q9 -6 0 -20 Z`} fill="#BFF3FF" stroke={OUT} strokeWidth={3} opacity={(1 - u) * droop * (1 - dark)} />;
              })()}
            </g>
          );
        })}
        {/* the meaning node: a glass disc with the spoon inside */}
        <circle cx={CL.x} cy={CL.y} r={92} fill="#06232B" stroke={OUT} strokeWidth={8} />
        <circle cx={CL.x} cy={CL.y} r={86} fill="none" stroke={spoonO > 0.5 ? ICE : '#3C8A9A'} strokeWidth={5} opacity={0.8} />
        {spoonO > 0.2 && <circle cx={CL.x} cy={CL.y} r={80} fill={SILVER} opacity={0.25 * spoonO} style={{filter: 'blur(14px)'}} />}
        {spoonO > 0.01 && <g opacity={spoonO}><ArtIcon name="silver-spoon" s={130} x={CL.x} y={CL.y} /></g>}
        {t >= T.meaning - 0.05 && t < T.meaning + 0.7 && <RevealRing t={t} at={T.meaning - 0.05} x={CL.x} y={CL.y} r={150} color={ICE} boom={false} />}
        {PULSES.map((p, k) => {
          if (t < p.at || t > p.at + p.dur + 0.05) return null;
          const u = ease.inOut(clamp01((t - p.at) / p.dur));
          const hd = getPointAtLength(PATH_D, L * u);
          const tl = getPointAtLength(PATH_D, L * Math.max(0, u - 0.08));
          cueSfx('blip', `c08-pulse-${k}`, t >= p.at && t < p.at + 0.2, hd.x, {at: p.at, hit: 0.05});
          if (p.bare) return <Squiggle key={k} x={hd.x} y={hd.y} w={130} amp={18} phase={t * 8} c="#9AA6B8" s={1} />;
          return (
            <g key={k}>
              <line x1={tl.x} y1={tl.y} x2={hd.x} y2={hd.y} stroke={ICE} strokeWidth={14 * p.str + 3} strokeLinecap="round" opacity={0.7 * p.str + 0.1} />
              <circle cx={hd.x} cy={hd.y} r={30 * p.str + 8} fill={CYAN} opacity={0.5 * p.str + 0.1} style={{filter: 'blur(8px)'}} />
              <circle cx={hd.x} cy={hd.y} r={12 * p.str + 5} fill="#FFFFFF" opacity={0.4 + 0.6 * p.str} />
              {p.word && <GlowText text="ملعقة" x={hd.x} y={hd.y - 75} size={64} tone="cyan" id="c08pw" />}
            </g>
          );
        })}
        {t >= T.bare + 0.05 && (
          <PopG t={t} at={T.bare + 0.05} x={CL.x} y={CL.y}>
            <GlowText text="؟" x={CL.x} y={CL.y} size={150} tone="grey" id="c08qgrey" />
          </PopG>
        )}
        <g opacity={1 - clamp01((t - T.tired - 0.6) / 0.3)}>
          <NPill text="الخلايا العصبية" x={CL.x} y={CL.y - 340} size={48} kind="cyan" id="c08cells" p={p3(t, T.cells - 0.05)} />
        </g>
      </g>
    </g>
  );
};
export const S8: React.FC<{t: number}> = ({t}) => {
  const hy = CLOSE.y - 330 * CLOSE.s;
  const P = {at: T.dive, dur: 0.9, x: CLOSE.x + 4, y: hy, r: 78 * CLOSE.s};
  return (
    <g>
      <g transform={portalT(t, P)}>
        <NightSky t={t} id="c08sky8" />
        <Rays t={t} id="c08rays8" tone="cyan" spin={2} />
        <rect x={-50} y={-50} width={2020} height={1180} fill="#06121F" opacity={0.42} />
        <Bokeh t={t} n={26} color={CYAN} seed={9} />
        <circle cx={CLOSE.x} cy={hy} r={360} fill={CYAN} opacity={0.12} style={{filter: 'blur(40px)'}} />
        <YouPerson t={t} id="c08you8" x={CLOSE.x} y={CLOSE.y} s={CLOSE.s} pose="think" />
      </g>
      <HeadPortal t={t} id="c08portal" {...P} rim={CYAN}>
        <MindScene t={t} />
      </HeadPortal>
    </g>
  );
};
// S9 · 456.00 · «تتعب من التكرار، فإشارتها تضعف شوي شوي، لين تبقى الأصوات بدون معنى»
export const S9: React.FC<{t: number}> = ({t}) => <MindScene t={t} />;

// ═════════════════════════════════════════════ S10–S11 · the evening therapy room: a word that stops hurting
const FLOOR10 = 960;
const THER = {x: 700, s: 1.25};
const CLIENT = {x: 1230, s: 1.25};
const CHEAD = FLOOR10 - 330 * CLIENT.s;
/** an armchair seen from the side (local: feet at 0, the sitter faces +x) */
const Armchair: React.FC<{color: string}> = ({color}) => (
  <g>
    <ellipse cx={0} cy={6} rx={170} ry={16} fill="#000" opacity={0.3} />
    <rect x={-150} y={-380} width={90} height={330} rx={40} fill={color} stroke={OUT} strokeWidth={8} />
    <path d="M-128 -350 Q-120 -370 -96 -372" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.25} fill="none" />
    <rect x={-150} y={-118} width={290} height={70} rx={26} fill={color} stroke={OUT} strokeWidth={8} />
    <rect x={-150} y={-56} width={290} height={40} rx={10} fill="#2A1838" stroke={OUT} strokeWidth={6} />
    <rect x={-136} y={-18} width={20} height={20} fill="#3A2214" stroke={OUT} strokeWidth={4} />
    <rect x={110} y={-18} width={20} height={20} fill="#3A2214" stroke={OUT} strokeWidth={4} />
  </g>
);
/** a StoryPerson sitting in an armchair (legs bent at the knee); lean rotates the upper body forward */
const SitPerson: React.FC<React.ComponentProps<typeof StoryPerson> & {lean?: number; chair: string}> = (props) => {
  const {x, y, s = 1, flip, id, lean = 0, chair} = props;
  const g = uid('c08sit', id);
  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <defs><clipPath id={`${g}c`}><rect x={-300} y={-700} width={600} height={606} /></clipPath></defs>
      <Armchair color={chair} />
      {[-1, 1].map((sd) => {
        const ox = sd === 1 ? 14 : -10;
        const d = `M${ox - 20} -98 L${ox + 104} -98 L${ox + 112} -16`;
        return (
          <g key={sd} opacity={sd === -1 ? 0.92 : 1}>
            <path d={d} fill="none" stroke={OUT} strokeWidth={42} strokeLinecap="round" strokeLinejoin="round" />
            <path d={d} fill="none" stroke={sd === -1 ? '#151330' : '#1A1838'} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
            <rect x={ox + 100} y={-20} width={50} height={24} rx={12} fill="#FFFFFF" stroke={OUT} strokeWidth={5} />
          </g>
        );
      })}
      <g clipPath={`url(#${g}c)`} transform={`rotate(${lean} 0 -100)`}>
        <StoryPerson {...props} x={0} y={0} s={1} flip={false} />
      </g>
    </g>
  );
};
/** a small round side table with two cups (coffee-cup art when it lands) */
const CupDraw: React.FC<{t: number; s?: number; seed?: number}> = ({t, s = 1, seed = 0}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={-6} rx={54} ry={11} fill="#E8E4F4" stroke={OUT} strokeWidth={5} />
    <path d="M-34 -62 H34 L28 -14 Q26 -8 18 -8 H-18 Q-26 -8 -28 -14 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <path d="M33 -52 q24 0 22 18 q-2 16 -26 14" fill="none" stroke={OUT} strokeWidth={7} strokeLinecap="round" />
    <ellipse cx={0} cy={-62} rx={33} ry={7} fill="#6A3A1E" stroke={OUT} strokeWidth={4} />
    {[0, 1].map((i) => {
      const u = (t * 0.55 + i * 0.5 + seed * 0.13) % 1;
      return <path key={i} d={`M${-10 + i * 18} ${-70 - u * 70} q-12 -18 0 -36 q12 -18 0 -36`} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.5 * Math.sin(u * Math.PI)} />;
    })}
  </g>
);
const Cup: React.FC<{t: number; x: number; y: number; s?: number; seed?: number}> = ({t, x, y, s = 1, seed}) => (
  <g transform={`translate(${x} ${y})`}>
    <ArtOr name="coffee-cup" x={0} y={0} h={90 * s} ar={1.1}><CupDraw t={t} s={s} seed={seed} /></ArtOr>
  </g>
);
const FloorLamp: React.FC<{t: number; x: number; warm: number}> = ({t, x, warm}) => {
  const fl = 0.94 + 0.06 * Math.sin(t * 3.3);
  return (
    <g>
      <path d={`M${x - 70} 400 L${x + 70} 400 L${x + 330} ${FLOOR10} L${x - 330} ${FLOOR10} Z`} fill="#FFE2A6" opacity={(0.07 + 0.07 * warm) * fl} />
      <rect x={x - 7} y={400} width={14} height={FLOOR10 - 400} fill="#B08A3A" stroke={OUT} strokeWidth={5} />
      <ellipse cx={x} cy={FLOOR10 - 4} rx={60} ry={12} fill="#8A6A2A" stroke={OUT} strokeWidth={6} />
      <path d={`M${x - 80} 400 L${x - 55} 300 H${x + 55} L${x + 80} 400 Z`} fill={warm > 0.5 ? '#FFE2A6' : '#F2D08A'} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      <ellipse cx={x} cy={400} rx={80} ry={10} fill="#FFF3C8" opacity={0.7 + 0.3 * warm} />
      <circle cx={x} cy={350} r={140} fill="#FFD98A" opacity={(0.18 + 0.2 * warm) * fl} style={{filter: 'blur(30px)'}} />
    </g>
  );
};
const Plant: React.FC<{x: number; t: number}> = ({x, t}) => (
  <g transform={`translate(${x} ${FLOOR10}) rotate(${Math.sin(t * 0.8) * 1.2})`}>
    {[-70, -30, 10, 50, 85].map((a, i) => (
      <path key={i} d={`M0 -120 Q${a} -230 ${a * 1.7} -${280 + (i % 2) * 50}`} fill="none" stroke={OUT} strokeWidth={30} strokeLinecap="round" />
    ))}
    {[-70, -30, 10, 50, 85].map((a, i) => (
      <path key={'l' + i} d={`M0 -120 Q${a} -230 ${a * 1.7} -${280 + (i % 2) * 50}`} fill="none" stroke={i % 2 ? '#2E9B5E' : '#3FBF72'} strokeWidth={18} strokeLinecap="round" />
    ))}
    <path d="M-60 0 L-48 -125 H48 L60 0 Z" fill="#B0603A" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-56} y={-130} width={112} height={22} rx={6} fill="#C87048" stroke={OUT} strokeWidth={6} />
  </g>
);
const THER_CAM: [number, number, number, number][] = [[T.s10, 960, 560, 1.0], [T.s11 - 0.01, 975, 560, 1.03], [T.s11, 1150, 520, 1.6], [T.stutter + 0.6, 1130, 525, 1.66]];
const TherapyRoom: React.FC<{t: number}> = ({t}) => {
  const [cx, cy, z] = camKeys(t, THER_CAM);
  const warm = ease.inOut(clamp01((t - T.warm) / 0.6));
  const lean = 9 * ease.inOut(clamp01((t - T.lean) / 0.5));
  // the dark cloud over the client (S11): red spiky → calm cyan in 3 repeats
  const cloudQ = pop(t, T.cloud);
  const steps = [T.c1, T.c2, T.c3];
  const shrinkK = steps.reduce((acc, a) => acc + ease.out(clamp01((t - a) / 0.35)), 0) / 3;
  const cs = lerp(1, 0.55, shrinkK);
  const col = shrinkK < 0.5 ? RED : CYAN;
  const spike = lerp(1, 0.12, shrinkK);
  const fr = Math.floor(t * 24);
  const trem = (1 - shrinkK) * 5;
  const CX = CLIENT.x + 10 + (rand(fr) - 0.5) * trem, CY = CHEAD - 200 + (rand(fr + 9) - 0.5) * trem;
  let cloud = '';
  for (let i = 0; i <= 24; i++) {
    const a = (i / 24) * Math.PI * 2, rr = (i % 2 ? 110 : 110 + 50 * spike) * cs;
    cloud += `${i ? 'L' : 'M'}${(CX + Math.cos(a) * rr * 1.25).toFixed(1)} ${(CY + Math.sin(a) * rr * 0.8).toFixed(1)}`;
  }
  const calm = ease.inOut(clamp01((t - T.stutter + 0.1) / 0.6));
  const mx = CLIENT.x - 95, my = CHEAD + 25;
  let line = '';
  for (let i = 0; i <= 30; i++) {
    const u = i / 30, x = mx - u * 250;
    const jag = (i % 2 ? 1 : -1) * 22 * (rand(i * 3 + Math.floor(t * 8)) * 0.6 + 0.4) * (1 - calm);
    const y = my + jag + Math.sin(u * 9 + t * 4) * 9 * calm;
    line += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  const lineO = clamp01((t - T.words + 0.1) / 0.3);
  steps.forEach((a, i) => sfx('blip', `c08-calm-${i}`, t, a, CX));
  const talkT = t < T.s11;
  return (
    <g transform={camT(cx, cy, z)}>
      <NightRoom t={t} id="c08ther" floor={FLOOR10} poolX={980} poolY={620} pool={0.6 + 0.6 * warm} />
      {/* a small night window + a framed picture */}
      <rect x={1380} y={150} width={260} height={220} rx={14} fill="#121848" stroke="#7A4A2A" strokeWidth={14} />
      <circle cx={1560} cy={210} r={26} fill="#FFF1C4" />
      {[[1420, 200], [1470, 300], [1600, 320]].map(([x, y], i) => <Sparkle key={i} x={x} y={y} r={7 + 3 * Math.sin(t * 2 + i)} o={0.9} color="#FFF4C8" />)}
      <line x1={1510} y1={150} x2={1510} y2={370} stroke="#7A4A2A" strokeWidth={10} />
      <rect x={300} y={200} width={200} height={150} rx={8} fill="#3A2C6E" stroke="#C9963C" strokeWidth={10} />
      <path d="M320 330 L380 260 L420 300 L460 250 L480 330 Z" fill="#5A8AC8" opacity={0.8} />
      <FloorLamp t={t} x={980} warm={warm} />
      <Plant x={1700} t={t} />
      {/* rug */}
      <ellipse cx={965} cy={FLOOR10 + 40} rx={520} ry={46} fill="#7A3A5A" opacity={0.75} />
      <ellipse cx={965} cy={FLOOR10 + 40} rx={460} ry={34} fill="none" stroke="#C9963C" strokeWidth={5} opacity={0.6} />
      <SitPerson t={t} x={THER.x} y={FLOOR10} s={THER.s} role="woman" hat="hijab" glasses prop="clipboard" rim={CYANRIM} pose={t >= T.lean ? 'talk' : 'hold'} lean={lean} chair="#7A3A5A" id="c08ther" />
      <SitPerson t={t + 0.7} x={CLIENT.x} y={FLOOR10} s={CLIENT.s} role="man" rim={CYANRIM} pose={talkT || t >= T.words - 0.1 ? 'talk' : 'idle'} flip chair="#3A5A8A" id="c08client" />
      {/* the side table with two cups */}
      <g>
        <ellipse cx={965} cy={FLOOR10} rx={80} ry={12} fill="#000" opacity={0.3} />
        <rect x={955} y={FLOOR10 - 190} width={20} height={190} fill="#3A2214" stroke={OUT} strokeWidth={5} />
        <ellipse cx={965} cy={FLOOR10 - 196} rx={110} ry={20} fill="#8A5530" stroke={OUT} strokeWidth={7} />
        <Cup t={t} x={925} y={FLOOR10 - 200} s={0.75} seed={1} />
        <Cup t={t} x={1010} y={FLOOR10 - 200} s={0.75} seed={4} />
      </g>
      {/* S11: his speech line (jagged stutter → calm wave) and the dark cloud */}
      {t >= T.s11 && lineO > 0 && (
        <g opacity={lineO}>
          <path d={line} fill="none" stroke={OUT} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" />
          <path d={line} fill="none" stroke={calm > 0.5 ? CYAN : '#FFFFFF'} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />
        </g>
      )}
      {cloudQ.o > 0 && (
        <g transform={`translate(${CX} ${CY}) scale(${cloudQ.s}) translate(${-CX} ${-CY})`} opacity={cloudQ.o}>
          <path d={cloud} fill={col} opacity={0.35} style={{filter: 'blur(14px)'}} />
          <path d={cloud} fill={shrinkK < 0.5 ? '#5A0F1E' : '#0B3344'} stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
          <path d={cloud} fill="none" stroke={col} strokeWidth={5} strokeLinejoin="round" />
          <g transform={`translate(${CX} ${CY}) scale(${cs})`}>
            <path d={scribbleD(150, 34, 3)} fill="none" stroke={shrinkK < 0.5 ? '#FFB0B8' : ICE} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      )}
      {steps.map((a, i) => {
        const u = clamp01((t - a) / 0.5);
        if (t < a || u >= 1) return null;
        return <ellipse key={i} cx={CX} cy={CY} rx={(140 + 120 * u) * cs} ry={(90 + 80 * u) * cs} fill="none" stroke={CYAN} strokeWidth={8} opacity={1 - u} />;
      })}
      {t < T.s11 && <NPill text="العلاج" x={960} y={150} size={56} kind="green" id="c08therapy" p={p3(t, T.therapy - 0.05)} />}
      {t >= T.s11 && <NPill text="تأتأة" x={1420} y={CHEAD + 60} size={48} kind="white" id="c08stutter" p={p3(t, T.stutter - 0.05)} />}
    </g>
  );
};
// S10 · 461.75 · «والظاهرة هذي دخلت حتى في العلاج»
export const S10: React.FC<{t: number}> = ({t}) => <TherapyRoom t={t} />;
// S11 · 465.30 · «لتخفيف المشاعر السلبية اللي تجي مع كلمات معينة… تأتأة»
export const S11: React.FC<{t: number}> = ({t}) => <TherapyRoom t={t} />;

// ═════════════════════════════════════════════ S12–S13 · Moulin's test room (daylight through a big window)
const TFLOOR = 985;
const TBACK = 690; // the table's back edge (people sit behind it)
const TFRONT = 800; // the table's front edge
const WRITERS: {x: number; role: StoryRole; odd: boolean}[] = [
  {x: 1280, role: 'man', odd: true}, {x: 960, role: 'woman', odd: true}, {x: 640, role: 'student', odd: false},
];
const WS = 1.3;
const MOULIN = {x1: 1700, s: 1.2};
const rowsAt = (k: number) => (k < 4 ? T.write + k * 0.32 : T.again - 0.05 + (k - 4) * 0.11);
const TestRoom: React.FC<{t: number}> = ({t}) => {
  const [cx, cy, z] = camKeys(t, [[T.s12, 960, 540, 1.0], [T.s13 - 0.01, 960, 540, 1.02], [T.s13, 990, 600, 1.28], [T.feel + 1, 985, 605, 1.33]]);
  const fr = Math.floor(t * 30);
  const shiver = t >= T.feel - 0.1 ? clamp01((t - T.feel + 0.1) / 0.2) : 0;
  const mx = moveTo(t, T.moulin - 0.1, 2120, MOULIN.x1, 0.8);
  const mWalk = t >= T.moulin - 0.1 && t < T.moulin + 0.75;
  const headY = TFLOOR - 330 * WS;
  [0, 1, 2].forEach((i) => sfx('tick', `c08-pen-${i}`, t, T.write + i * 0.32, WRITERS[i].x));
  WRITERS.forEach((w, i) => { if (w.odd) sfx('pop', `c08-qq-${i}`, t, T.qq + i * 0.15, w.x); });
  const win = {x: 420, y: 70, w: 1080, h: 470};
  return (
    <g transform={camT(cx, cy, z)}>
      <defs>
        <linearGradient id="c08day12" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4FA8F0" /><stop offset="1" stopColor="#BFE6FF" /></linearGradient>
        <clipPath id="c08win12"><rect x={win.x} y={win.y} width={win.w} height={win.h} rx={16} /></clipPath>
      </defs>
      <NightRoom t={t} id="c08test" floor={TFLOOR} poolX={960} poolY={720} pool={0.5} poolColor="#DDF2FF" />
      {/* the big daylight window */}
      <g clipPath="url(#c08win12)">
        <rect x={win.x} y={win.y} width={win.w} height={win.h} fill="url(#c08day12)" />
        <circle cx={win.x + 860} cy={win.y + 110} r={60} fill="#FFF3B0" />
        <circle cx={win.x + 860} cy={win.y + 110} r={100} fill="#FFF3B0" opacity={0.35} />
        {[0, 1, 2].map((i) => {
          const x = win.x + ((i * 380 + t * 14) % (win.w + 300)) - 150;
          return (
            <g key={i} transform={`translate(${x} ${win.y + 90 + i * 60})`} fill="#FFFFFF" stroke="#BFE3F7" strokeWidth={3}>
              <ellipse cx={0} cy={0} rx={90} ry={30} /><ellipse cx={50} cy={-18} rx={50} ry={30} /><ellipse cx={-40} cy={-10} rx={40} ry={24} />
            </g>
          );
        })}
        <path d={`M${win.x} ${win.y + win.h} V${win.y + 380} q120 -60 240 -10 q160 -70 300 0 q140 -50 280 10 q120 -40 260 0 V${win.y + win.h} Z`} fill="#5AAE6A" />
      </g>
      <rect x={win.x} y={win.y} width={win.w} height={win.h} rx={16} fill="none" stroke="#E8E6F2" strokeWidth={20} />
      <rect x={win.x} y={win.y} width={win.w} height={win.h} rx={16} fill="none" stroke={OUT} strokeWidth={6} />
      {[1, 2, 3].map((i) => <line key={i} x1={win.x + (win.w * i) / 4} y1={win.y} x2={win.x + (win.w * i) / 4} y2={win.y + win.h} stroke="#E8E6F2" strokeWidth={12} />)}
      <path d={`M${win.x + 60} ${win.y + win.h} H${win.x + win.w - 60} L${win.x + win.w + 200} ${TFLOOR + 40} H${win.x - 200} Z`} fill="#DDF2FF" opacity={0.1 + 0.02 * Math.sin(t * 1.2)} />
      {/* the participants behind the long table */}
      {WRITERS.map((w, i) => {
        const stopped = w.odd && t >= T.qq + i * 0.15;
        const jx = w.odd ? shiver * (rand(fr * 3 + i) - 0.5) * 10 : 0;
        return (
          <g key={i} transform={`translate(${jx} 0)`}>
            <StoryPerson t={t + i * 0.8} x={w.x} y={TFLOOR} s={WS} role={w.role} rim={CYANRIM} pose={stopped ? 'shock' : 'hold'} id={`c08wr${i}`} flip={i === 2} />
          </g>
        );
      })}
      {/* Moulin at the table's end */}
      <StoryPerson t={t} x={mx} y={TFLOOR + 10} s={MOULIN.s} role="scientist" outfit="labcoat" glasses prop="clipboard" rim={CYANRIM} pose={mWalk ? 'walk' : 'hold'} flip id="c08moulin" />
      {/* the long table: top surface (back → front) + front panel */}
      <path d={`M300 ${TBACK} H1520 L1580 ${TFRONT} H240 Z`} fill="#A0643A" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M310 ${TBACK + 8} H1510`} stroke="#FFFFFF" strokeWidth={6} opacity={0.18} />
      <rect x={240} y={TFRONT} width={1340} height={36} fill="#7A4A2A" stroke={OUT} strokeWidth={8} />
      <rect x={270} y={TFRONT + 36} width={36} height={TFLOOR - TFRONT - 36} fill="#5A3420" stroke={OUT} strokeWidth={6} />
      <rect x={1514} y={TFRONT + 36} width={36} height={TFLOOR - TFRONT - 36} fill="#5A3420" stroke={OUT} strokeWidth={6} />
      {/* papers: identical rows appear line by line, then multiply; pages stack */}
      {WRITERS.map((w, i) => {
        const px = w.x, py = (TBACK + TFRONT) / 2 + 4;
        const stack = Math.max(0, Math.floor((t - T.again) / 0.14));
        const pen = !w.odd || t < T.qq + i * 0.15;
        const wob = w.odd ? shiver * Math.sin(t * 14 + i) * 4 : 0;
        return (
          <g key={i}>
            {Array.from({length: Math.min(stack, 8)}, (_, k) => (
              <path key={k} d={`M${px + 130} ${py - 30 - k * 8} h120 l10 60 h-120 Z`} fill="#F4EEDF" stroke={OUT} strokeWidth={4} transform={`rotate(${-3 + (k % 3) * 3} ${px + 190} ${py})`} />
            ))}
            <path d={`M${px - 110} ${py - 38} H${px + 110} L${px + 122} ${py + 40} H${px - 122} Z`} fill="#F7F2E6" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <g transform={`rotate(${wob} ${px} ${py})`}>
              {Array.from({length: 8}, (_, k) => {
                const at = rowsAt(k) + i * 0.07;
                if (t < at) return null;
                const u = ease.out(clamp01((t - at) / 0.22));
                const row = k % 4, col = Math.floor(k / 4);
                return (
                  <g key={k} transform={`translate(${px + 52 - col * 104} ${py - 24 + row * 17}) scale(${0.32 * u} 0.24)`}>
                    <path d={scribbleD(280, 34, 5)} fill="none" stroke={w.odd && shiver > 0 ? '#6A3A8A' : '#2A2340'} strokeWidth={14} strokeLinecap="round" />
                  </g>
                );
              })}
            </g>
            {/* the writing hand + pen */}
            {(() => {
              const hx = pen ? px + 70 - (((t - T.s12) * 2.2 + i * 0.3) % 1) * 130 : px + 90;
              const hy = py - 10 + (pen ? Math.sin(t * 22 + i) * 4 : 0);
              return (
                <g>
                  <line x1={hx} y1={hy} x2={hx + 26} y2={hy - 44} stroke={OUT} strokeWidth={12} strokeLinecap="round" />
                  <line x1={hx} y1={hy} x2={hx + 26} y2={hy - 44} stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
                  <circle cx={hx + 22} cy={hy - 30} r={15} fill={CYANRIM} stroke={OUT} strokeWidth={5} />
                </g>
              );
            })()}
          </g>
        );
      })}
      {/* S13: two of three feel it */}
      {WRITERS.map((w, i) => {
        if (!w.odd) return null;
        const at = T.qq + i * 0.15;
        const q = pop(t, at);
        if (q.o <= 0) return null;
        const jx = shiver * (rand(fr * 5 + i) - 0.5) * 10;
        return (
          <g key={'q' + i} transform={`translate(${w.x + jx} ${headY - 95}) scale(${q.s}) rotate(${Math.sin(t * 3 + i) * 6})`} opacity={q.o}>
            <circle r={70} fill={GOLD} opacity={0.22} style={{filter: 'blur(14px)'}} />
            <GlowText text="؟!" x={0} y={0} size={90} tone="gold" id={`c08qq${i}`} />
          </g>
        );
      })}
      <NPill text="كريس مولان" x={mx} y={TFLOOR + 10 - 330 * MOULIN.s - 130} size={48} kind="white" id="c08moulinp" p={p3(t, T.name - 0.05) * (1 - clamp01((t - T.s13 + 0.25) / 0.25))} />
    </g>
  );
};
// S12 · 469.55 · «والأغرب: الباحث كريس مولان خلّى ناس يكتبون نفس الكلمة مرة ورا مرة»
export const S12: React.FC<{t: number}> = ({t}) => <TestRoom t={t} />;
// S13 · 475.00 · «وحوالي ثلثين المشاركين قالوا إنهم حسوا بشي غريب»
export const S13: React.FC<{t: number}> = ({t}) => (
  <g>
    <TestRoom t={t} />
    <NPill text="حوالي ثلثين" x={960} y={110} size={56} kind="gold" id="c08thirds" p={p3(t, T.thirds - 0.05)} />
  </g>
);

// ═════════════════════════════════════════════ S14 · 478.70 · a word you know, suddenly alien under the lens
export const S14: React.FC<{t: number}> = ({t}) => {
  const warm = 1 - 0.8 * ease.inOut(clamp01((t - T.sudden - 0.1) / 0.8));
  const breath = 0.75 + 0.25 * Math.sin((t - T.know) * 3.2);
  const [mx, my] = move(t, T.sudden - 0.15, [1560, 860], [920, 520], 0.55);
  const twist = ease.inOut(clamp01((t - T.sudden + 0.05) / 0.6));
  const leanK = ease.out(clamp01((t - T.first + 0.1) / 0.4));
  const push = 1 + 0.04 * ease.inOut(clamp01((t - T.s14) / 5));
  return (
    <g>
      <rect x={-50} y={-50} width={2020} height={1180} fill="#1E1438" />
      <circle cx={960} cy={420} r={700} fill="#FFB547" opacity={0.12} style={{filter: 'blur(80px)'}} />
      <Bokeh t={t} n={12} color="#FFD27A" seed={14} />
      <g transform={camT(960, 540, push)}>
        {/* the table surface + the page */}
        <rect x={-100} y={760} width={2120} height={400} fill="#7A4A2A" />
        <g transform="translate(940 540) rotate(-4)">
          <rect x={-560} y={-330} width={1120} height={660} rx={18} fill="#F4EEDF" stroke={OUT} strokeWidth={10} />
          {[-210, -130, 130, 210].map((ly) => <line key={ly} x1={-480} y1={ly} x2={480} y2={ly} stroke="#C9C0AA" strokeWidth={4} />)}
          <circle cx={-40} cy={-20} r={260} fill="#FFC928" opacity={0.35 * warm * breath} style={{filter: 'blur(40px)'}} />
          <path d={scribbleD(560, 80, 2)} transform="translate(-40 -20)" fill="none" stroke="#FFC928" strokeWidth={30} strokeLinecap="round" opacity={0.5 * warm} style={{filter: 'blur(8px)'}} />
          <path d={scribbleD(560, 80, 2)} transform="translate(-40 -20)" fill="none" stroke="#2A2340" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
          <g transform="translate(330 -170)" opacity={warm}>
            <circle r={58} fill="#FFC928" opacity={0.5} style={{filter: 'blur(10px)'}} />
            <path d="M-36 6 L0 -28 L36 6 V38 H-36 Z" fill="#FFC928" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
            <rect x={-9} y={14} width={18} height={24} fill={OUT} />
          </g>
        </g>
        <Magnifier t={t} at={T.sudden - 0.15} x={mx} y={my} r={230} angle={40} id="c08lens">
          <g transform="scale(1.6)">
            <path d={scribbleD(560, 80, 2)} transform={`translate(${-10 - (mx - 920) / 1.6} ${-30 - (my - 520) / 1.6})`} fill="none" stroke="#2A2340" strokeWidth={14} strokeLinecap="round" opacity={1 - twist} />
            <g opacity={twist}><AlienGlyphs twist={twist} s={0.85} /></g>
          </g>
        </Magnifier>
        {/* the participant at the edge leans back */}
        <g transform={`rotate(${-9 * leanK} 1760 1120)`}>
          <StoryPerson t={t} x={1760} y={1120} s={1.35} role="woman" rim={CYANRIM} flip pose={leanK > 0.3 ? 'shock' : 'idle'} id="c08part14" />
        </g>
        {leanK > 0 && leanK < 1 && <Sparkle x={1640} y={580} r={34 * Math.sin(Math.PI * leanK)} o={1} color="#FFFFFF" />}
      </g>
      <NPill text="لأول مرة" x={1640} y={440} size={48} kind="white" id="c08first" p={p3(t, T.first - 0.05)} />
    </g>
  );
};

// ═════════════════════════════════════════════ S15 · 483.70 · «جامي فو» — the mirror of déjà vu
const MIRX = 1200;
export const S15: React.FC<{t: number}> = ({t}) => {
  const pre = clamp01((t - T.s15) / 1.0);
  const card = pop(t, T.deja - 0.05);
  const flashK = t >= T.exact ? Math.exp(-(t - T.exact) / 0.25) : 0;
  const jx = 1560, cardX = 880;
  const twist = 0.6 + 0.15 * Math.sin(t * 1.4);
  return (
    <g>
      <Rays t={t} id="c08rays15" tone="cyan" spin={3} />
      <Bokeh t={t} n={18} color={CYAN} seed={15} />
      <circle cx={jx} cy={430} r={160 + 40 * pre} fill={GOLD} opacity={0.12 * pre * (1 - clamp01((t - T.jamais) / 0.5))} style={{filter: 'blur(40px)'}} />
      {/* the mirror line */}
      <rect x={MIRX - 12} y={120} width={24} height={800} rx={12} fill={ICE} opacity={0.35 + 0.55 * flashK} style={{filter: 'blur(10px)'}} />
      <rect x={MIRX - 6} y={120} width={12} height={800} rx={6} fill="#E6FAFF" stroke={OUT} strokeWidth={4} />
      {/* RIGHT: the alien word-shape (new) — and its name */}
      <g transform={`translate(${jx} 690)`}>
        <circle r={150} fill={CYAN} opacity={0.12} style={{filter: 'blur(30px)'}} />
        <AlienGlyphs twist={twist} s={1.6} />
        {t >= T.jamais + 0.3 && <Sparkle x={170} y={-80} r={26 + 6 * Math.sin(t * 5)} o={pop(t, T.jamais + 0.3).o} color={GOLD} />}
      </g>
      <Centered t={t} id="c08jamais" y={430} size={130} cx={jx} words={[{w: 'جامي', at: T.jamais - 0.1, tone: 'gold'}, {w: 'فو', at: T.jamais + 0.2, tone: 'gold'}]} />
      {t >= T.jamais - 0.1 && <RevealRing t={t} at={T.jamais - 0.1} x={jx} y={430} r={250} />}
      {/* LEFT: its reflection — déjà vu: a small screen with a loop */}
      {card.o > 0 && (
        <g transform={`translate(${cardX} 560) scale(${card.s})`} opacity={card.o}>
          <rect x={-215} y={-120} width={430} height={240} rx={36} fill="#0B2236" stroke={OUT} strokeWidth={10} />
          <rect x={-205} y={-110} width={410} height={220} rx={30} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.6} />
          <GlowText text="ديجافو" x={0} y={-10} size={100} tone="white" id="c08deja" />
          <LoopIcon x={0} y={-210} r={44} a={t * 90} c={CYAN} />
        </g>
      )}
      {t >= T.deja + 0.35 && (
        <PopG t={t} at={T.deja + 0.35} x={MIRX} y={850}>
          <path d={`M${MIRX - 90} 830 H${MIRX + 90} M${MIRX + 60} 806 L${MIRX + 90} 830 L${MIRX + 60} 854 M${MIRX + 90} 880 H${MIRX - 90} M${MIRX - 60} 856 L${MIRX - 90} 880 L${MIRX - 60} 904`} fill="none" stroke={OUT} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M${MIRX - 90} 830 H${MIRX + 90} M${MIRX + 60} 806 L${MIRX + 90} 830 L${MIRX + 60} 854 M${MIRX + 90} 880 H${MIRX - 90} M${MIRX - 60} 856 L${MIRX - 90} 880 L${MIRX - 60} 904`} fill="none" stroke={CYAN} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        </PopG>
      )}
      <Flash t={t} at={T.exact} strength={0.22} color={ICE} />
    </g>
  );
};

// ═════════════════════════════════════════════ S16 · 487.30 · the Ig Nobel trophy
export const S16: React.FC<{t: number}> = ({t}) => (
  <g>
    <Rays t={t} id="c08rays16" tone="gold" spin={3} />
    <Bokeh t={t} n={22} color={GOLD} seed={16} />
    <HoloRing x={1200} y={800} rx={270} t={t} />
    <ellipse cx={1200} cy={800} rx={200} ry={30} fill={GOLD} opacity={0.25} style={{filter: 'blur(12px)'}} />
    <HeroObject t={t} at={T.trophy - 0.05} src={TROPHY_SRC} ar={ART['gold-trophy']?.ar ?? 0.842} x={1200} y={570} h={420} glow={GOLD} enter="rise" id="c08trophy" />
    {t >= T.ig - 0.1 && <RevealRing t={t} at={T.ig - 0.1} x={1200} y={570} r={270} />}
    <NPill text="جائزة إيغ نوبل" x={1200} y={895} size={56} kind="gold" id="c08ig" p={p3(t, T.ig - 0.1)} />
  </g>
);

// ═════════════════════════════════════════════ S17 · 490.50 · a small theatre: they laugh, then they think
const AUD = [{x: 760, r: 'man'}, {x: 930, r: 'woman'}, {x: 1100, r: 'student'}, {x: 1270, r: 'arabMan'}, {x: 1440, r: 'woman'}, {x: 1610, r: 'man'}, {x: 1780, r: 'arabWoman'}] as {x: number; r: StoryRole}[];
const AUD_Y = 1150, AUD_S = 0.62;
const Curtain: React.FC<{x: number; w: number; flip?: boolean; t: number}> = ({x, w, flip, t}) => (
  <g transform={`translate(${x} 0) scale(${flip ? -1 : 1} 1)`}>
    <path d={`M0 -20 H${w} Q${w * 0.7} 400 ${w * 0.55} 760 L0 760 Z`} fill="#8A1E3A" stroke={OUT} strokeWidth={8} />
    {[0.18, 0.38, 0.58].map((u, i) => (
      <path key={i} d={`M${w * u} -20 Q${w * u + Math.sin(t * 0.7 + i) * 6} 380 ${w * u * 0.85} 760`} fill="none" stroke="#5A0E24" strokeWidth={14} opacity={0.8} />
    ))}
    {[0.1, 0.3, 0.5].map((u, i) => <path key={'h' + i} d={`M${w * u} -20 Q${w * u + 4} 380 ${w * u * 0.85 - 6} 760`} fill="none" stroke="#C8466A" strokeWidth={6} opacity={0.5} />)}
    <path d={`M${w * 0.62} 430 q-30 20 -60 10`} fill="none" stroke={GOLD} strokeWidth={10} strokeLinecap="round" />
  </g>
);
export const S17: React.FC<{t: number}> = ({t}) => {
  const laughing = t >= T.laugh - 0.1 && t < T.think - 0.05;
  const spotO = 0.55 + 0.45 * ease.out(clamp01((t - T.spot) / 0.4));
  const push = 1 + 0.035 * ease.inOut(clamp01((t - T.s17) / 4));
  AUD.forEach((a, i) => sfx('pop', `c08-bulb-${i}`, t, T.think - 0.05 + i * 0.06, a.x));
  return (
    <g transform={camT(1150, 560, push)}>
      <defs>
        <linearGradient id="c08th17" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A0E3A" /><stop offset="1" stopColor="#3A1E5A" /></linearGradient>
      </defs>
      <rect x={-100} y={-100} width={2120} height={1300} fill="url(#c08th17)" />
      <Bokeh t={t} n={14} color={GOLD} seed={17} />
      {/* the stage */}
      <rect x={380} y={640} width={1540} height={60} fill="#A0643A" stroke={OUT} strokeWidth={8} />
      <rect x={380} y={700} width={1540} height={200} fill="#5A3420" stroke={OUT} strokeWidth={8} />
      {Array.from({length: 9}, (_, i) => <line key={i} x1={380 + i * 190} y1={640} x2={380 + i * 190} y2={700} stroke="#6A3E24" strokeWidth={5} />)}
      {/* the spotlight on the trophy */}
      <Spotlight x={1150} y={660} w={520} color="#FFF1C4" id="c08spot17" o={spotO} />
      <ellipse cx={1150} cy={650} rx={230} ry={30} fill="#FFF1C4" opacity={0.35 * spotO} style={{filter: 'blur(10px)'}} />
      <rect x={1100} y={540} width={100} height={110} rx={8} fill="#3A2C6E" stroke={OUT} strokeWidth={7} />
      <rect x={1080} y={530} width={140} height={22} rx={6} fill="#4C3A8A" stroke={OUT} strokeWidth={6} />
      <HeroObject t={t} at={T.s17 - 0.6} src={TROPHY_SRC} ar={ART['gold-trophy']?.ar ?? 0.842} x={1150} y={410} h={240} glow={GOLD} sparkles={3} id="c08trophy17" />
      {/* curtains + valance */}
      <Curtain x={330} w={330} t={t} />
      <Curtain x={1990} w={330} flip t={t} />
      <path d={`M300 -20 H2000 V70 Q1850 120 1700 70 Q1550 120 1400 70 Q1250 120 1100 70 Q950 120 800 70 Q650 120 500 70 Q400 110 300 80 Z`} fill="#A0284A" stroke={OUT} strokeWidth={8} />
      <path d="M300 60 H2000" stroke={GOLD} strokeWidth={6} opacity={0.7} />
      {/* the audience in its seats */}
      {AUD.map((a, i) => {
        const bounce = laughing ? -Math.abs(Math.sin((t - T.laugh) * 9 + i)) * 24 : 0;
        const headY = AUD_Y - 330 * AUD_S + bounce;
        const bulb = pop(t, T.think - 0.05 + i * 0.06);
        return (
          <g key={i}>
            <g transform={`translate(0 ${bounce})`}>
              <StoryPerson t={t + i * 0.5} x={a.x} y={AUD_Y} s={AUD_S} role={a.r} rim={CYANRIM} pose={laughing ? 'cheer' : 'idle'} flip={i % 2 === 1} id={`c08cr${i}`} />
            </g>
            {laughing && i % 2 === 0 && <Sparkle x={a.x + 40} y={headY - 40} r={14 + 8 * Math.sin(t * 9 + i)} o={1} color={GOLD} />}
            {bulb.o > 0 && (
              <g transform={`translate(${a.x} ${headY - 95}) scale(${bulb.s})`} opacity={bulb.o}>
                <circle r={44} fill={GOLD} opacity={0.45} style={{filter: 'blur(10px)'}} />
                <circle r={28} fill="#FFE07A" stroke={OUT} strokeWidth={6} />
                <rect x={-12} y={24} width={24} height={16} rx={4} fill="#9AA6B8" stroke={OUT} strokeWidth={5} />
                <path d="M-10 -8 Q-12 -18 -2 -20" fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" />
              </g>
            )}
          </g>
        );
      })}
      {/* the seat backs in front of them */}
      {AUD.map((a, i) => (
        <g key={'s' + i}>
          <rect x={a.x - 78} y={AUD_Y - 120} width={156} height={150} rx={30} fill="#8A1E3A" stroke={OUT} strokeWidth={7} />
          <path d={`M${a.x - 56} ${AUD_Y - 104} Q${a.x} ${AUD_Y - 116} ${a.x + 50} ${AUD_Y - 104}`} fill="none" stroke="#FFFFFF" strokeWidth={5} opacity={0.2} strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
};

// ═════════════════════════════════════════════ S18 · 494.40 · back to the board — the spoon snaps into socket 7
export const S18: React.FC<{t: number}> = ({t}) => {
  const P = {...BOARD, t, id: 'c08b18'} as BrainBoardProps;
  const [s8x, s8y] = socketXY(8, P);
  const sh = clamp01((t - T.next + 0.1) / 0.4);
  return (
    <BoardStage t={t} id="c08b18" board={BOARD}>
      <BoardShimmer t={t} sh={sh} x={s8x} y={s8y} P={P} />
    </BoardStage>
  );
};
/** a faint ⟳ shimmer over socket 8 (C09 is next), drawn in the board's camera space */
const BoardShimmer: React.FC<{t: number; sh: number; x: number; y: number; P: BrainBoardProps}> = ({t, sh, x, y, P}) => {
  if (sh <= 0) return null;
  // BoardStage draws its children in SCREEN space: map the socket through the same camera
  const m = /translate\(960 540\) scale\(([\d.]+)\) translate\((-?[\d.]+) (-?[\d.]+)\)/.exec(brainCam(t, P));
  const z = m ? parseFloat(m[1]) : 1, tx = m ? parseFloat(m[2]) : -960, ty = m ? parseFloat(m[3]) : -540;
  const X = 960 + z * (x + tx), Y = 540 + z * (y + ty);
  return (
    <g opacity={sh * (0.6 + 0.4 * Math.sin(t * 6))}>
      <circle cx={X} cy={Y} r={90 * z} fill="#5AD0FF" opacity={0.25} style={{filter: 'blur(16px)'}} />
      <LoopIcon x={X} y={Y - 105 * z} r={28 * z} a={t * 120} c="#5AD0FF" />
    </g>
  );
};
