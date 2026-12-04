// Custom shots for C08 «التشبع الدلالي» (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning
// the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// Palette: silver / cyan; the mind world teal. The word «ملعقة» falls apart (S3–S6 = one stage, one camera).
import React from 'react';
import {getLength, getPointAtLength as gp} from '@remotion/paths';
const getPointAtLength = (d: string, l: number) => gp(d, l) ?? {x: 0, y: 0};
import {clamp01, ease, flyOut, keys, lerp, popRef, pressIn, rand} from '../../../kit/anim';
import {GlowText, GridFloor, NightSky, NPill, RevealRing, Sparkle, WordPop, YearBadge, textWidth} from '../../../kit/night';
import type {PopWord} from '../../../kit/night';
import {Bokeh, Flash, HeroObject, Mark, Rays} from '../../../kit/night-fx';
import {HoloRing, RoomWorld, StoryPerson, SunsetWorld} from '../../../kit/night-worlds';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {Magnifier} from '../../../kit/night-sci';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {ArtIcon, BoardStage, BrainBoard, HeadPortal, MindWorld, YouPerson, brainCamT, portalT, socketXY} from '../shared';
import type {BrainBoardProps} from '../shared';
import boardJson from '../../../../videos/ar-weird-brain/board.json';

const BOARD = boardJson as unknown as Omit<BrainBoardProps, 't' | 'id'>;

const T = {
  s1: 425.22, // «التشبع»
  dalali: 426.42, // «الدلالي»
  s2: 426.98, // «جرب معي الحين»
  say: 428.31, // «قل كلمة»
  milaqa: 428.96, // «ملعقة»
  normal: 429.4, // «عادي»
  fast: 430.27, // «قلها بسرعة»
  s3: 431.0, // «عشرين مرة»
  st1: 432.62, // «ملعقة» ×1
  st2: 433.32, // ×2
  st3: 434.06, // ×3
  st4: 434.84, // ×4
  s4: 435.5, // «عند المرة»
  fifteen: 436.3, // «الخمسطعش تقريباً»
  strange: 437.4, // «يصير شي غريب»
  riser: 438.3, // build into the payoff
  lose: 439.14, // «تفقد معناها»
  sounds: 440.26, // «مجرد أصوات»
  s5: 441.32, // «مِل…»
  aqa: 441.65, // «عَقة»
  what: 442.85, // «وش هذي الكلمة أصلاً؟»
  s6: 444.06, // «هذي»
  zahira: 444.38, // «ظاهرة»
  tashabbu: 445.36, // «التشبع»
  dalali2: 445.96, // «الدلالي»
  s7: 446.5, // «المصطلح أطلقه عالم نفس»
  walk: 447.4, // «عالم نفس»
  leon: 448.76, // «ليون جاكوبوفيتس جيمس»
  thesis: 450.56, // «رسالة الدكتوراه»
  sana: 451.95, // «سنة 1962»
  s8: 452.9, // «ومن التفسيرات»
  dive: 453.1, // HeadPortal
  cells: 455.7, // «الخلايا العصبية»
  meaning: 457.5, // «معنى الكلمة»
  s9: 458.4, // «تتعب من التكرار»
  weak: 459.54, // «فإشارتها تضعف»
  shway: 460.92, // «شوي»
  shway2: 461.36, // «شوي»
  lain: 461.94, // «لين»
  bare: 462.37, // «تبقى الأصوات»
  bidun: 463.34, // «بدون معنى»
  s10: 463.94, // «والظاهرة هذي»
  therapy: 465.52, // «العلاج»
  negative: 466.62, // «لتخفيف المشاعر السلبية»
  words: 468.64, // «مع كلمات معينة»
  stutter: 470.76, // «تأتأة»
  s11: 471.16, // «والأغرب»
  moulin: 472.66, // «كريس مولان»
  write: 474.02, // «يكتبون نفس الكلمة»
  again: 475.58, // «مرة ورا مرة»
  s12: 476.84, // «وحوالي ثلثين»
  thirds: 477.68, // «ثلثين»
  feel: 479.48, // «حسوا بشي غريب»
  s13: 480.42, // «كلمة يعرفونها»
  sudden: 482.78, // «فجأة غريبة»
  first: 484.82, // «لأول مرة»
  s14: 485.48, // «هالشعور اسمه»
  jamais: 486.72, // «جامي فو»
  opposite: 487.68, // «عكس الديجافو»
  exactly: 488.7, // «بالضبط»
  s15: 489.24, // «وأبحاث مولان»
  ig: 491.64, // «إيغ نوبل»
  laugh: 494.3, // «تضحكك»
  think: 495.4, // «تخليك تفكر»
  s16: 496.18, // «وطالما وصلنا»
  next: 498.88, // «للديجافو»
};

const CYAN = '#57D9FA';
const ICE = '#CFF6FF';
const SILVER = '#BFE6FF';
const GOLD = '#FCC018';
const RED = '#FF4A5E';
const OUT = '#14101C';
const CYANRIM = '#7FD8FF';
const STUDY = 'ar-weird-brain/bg/study-table.jpg';
const SPOON_SRC = 'ar-weird-brain/el/silver-spoon.png';
const TROPHY_SRC = 'ar-weird-brain/el/gold-trophy.png';

// ─────────────────────────────── local helpers (Centered / camT / camKeys / youBob as in C03–C05)
const pop = (t: number, at: number) => popRef(clamp01((t - at) / 0.3));
const sfx = (kind: string, key: string, t: number, at: number, x = 960, hit = 0.1) =>
  cueSfx(kind as Parameters<typeof cueSfx>[0], key, t >= at && t < at + 0.3, x, {at, hit});
const Centered: React.FC<{t: number; id: string; words: PopWord[]; y: number; size: number; cx?: number; out?: number}> = ({t, id, words, y, size, cx = 960, out}) => {
  const ws = words.map((w) => textWidth(w.w, size));
  let total = 0;
  ws.forEach((w, i) => { total += w + (i < ws.length - 1 ? Math.max(size * 0.2, 0.085 * (w + ws[i + 1])) : 0); });
  return <WordPop t={t} id={id} words={words} y={y} size={size} right={cx + total / 2} out={out} />;
};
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
const youBob = (t: number, id: string) => Math.sin(t * 2 + ((id.length * 1.7) % 6.28)) * 3;
/** a popped group (reference pop) around (x, y) */
const PopG: React.FC<{t: number; at: number; x: number; y: number; children?: React.ReactNode; out?: number}> = ({t, at, x, y, children, out}) => {
  const q = pop(t, at);
  const fo = out !== undefined ? 1 - clamp01((t - out) / 0.25) : 1;
  if (q.o <= 0 || fo <= 0) return null;
  return <g transform={`translate(${x} ${y}) scale(${q.s}) translate(${-x} ${-y})`} opacity={q.o * fo}>{children}</g>;
};

/** the glowing cyan MEANING THREAD (word ↔ spoon): str 0..1, draw 0..1, travelling sparks */
const Thread: React.FC<{t: number; d: string; str: number; draw?: number; id: string}> = ({t, d, str, draw = 1, id}) => {
  if (str <= 0.01 || draw <= 0) return null;
  const L = getLength(d);
  const dots = [0, 1, 2].map((i) => {
    const u = ((t * 0.9 + i / 3) % 1) * draw;
    const p = getPointAtLength(d, L * u);
    return <circle key={i} cx={p.x} cy={p.y} r={9} fill="#FFFFFF" opacity={str * Math.sin(Math.PI * u)} />;
  });
  return (
    <g key={id}>
      <path d={d} fill="none" stroke={CYAN} strokeWidth={26} strokeLinecap="round" opacity={0.35 * str} pathLength={1} strokeDasharray={`${draw} 1`} style={{filter: 'blur(9px)'}} />
      <path d={d} fill="none" stroke={OUT} strokeWidth={12} strokeLinecap="round" opacity={0.6 * str} pathLength={1} strokeDasharray={`${draw} 1`} />
      <path d={d} fill="none" stroke={ICE} strokeWidth={6} strokeLinecap="round" opacity={str} pathLength={1} strokeDasharray={`${draw} 1`} />
      {dots}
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
  let x = w / 2, d = `M${x} 0`;
  const n = 7;
  for (let i = 0; i < n; i++) {
    const step = w / n;
    const up = (0.4 + rand(seed * 31 + i) * 0.6) * h * (i % 2 ? 1 : -1);
    if (rand(seed * 17 + i) > 0.6) d += ` c${-step * 0.2} ${-h * 0.9} ${-step * 0.9} ${-h * 0.7} ${-step * 0.5} 0`;
    d += ` q${-step * 0.5} ${up} ${-step} 0`;
    x -= step;
  }
  return d;
};

/** a spoon drawn small inside a disc (for the mind cluster) — the art icon */
const SpoonIcon: React.FC<{x: number; y: number; s: number; o: number}> = ({x, y, s, o}) =>
  o <= 0.01 ? null : <g opacity={o}><ArtIcon name="silver-spoon" s={s} x={x} y={y} /></g>;

// ═════════════════════════════════════════════ S1 · 425.22 · «التشبع الدلالي» — the board, socket 7 lights
export const S1: React.FC<{t: number}> = ({t}) => {
  const fo = flyOut(t, 426.86, 0, 1);
  return (
    <BoardStage t={t} id="c08b1" board={BOARD}>
      <g transform={`translate(${fo.dx} ${fo.dy})`} opacity={fo.o}>
        <Centered t={t} id="c08t1" y={950} size={120} cx={900} words={[{w: 'التشبع', at: T.s1, tone: 'gold'}, {w: 'الدلالي', at: T.dalali}]} />
      </g>
    </BoardStage>
  );
};

// ═════════════════════════════════════════════ S2 · 426.98 · the library: say «ملعقة» — normal; then push INTO the bubble
const YOU2 = {x: 1250, y: 1050, s: 1.4};
const BUB = {x: 690, y: 300, rx: 235, ry: 120, size: 80};
/** the far edge of the front table on the plate (screen, plate at s 1) — he sits BEHIND it */
const TABLE_EDGE = '0,-300 1920,-300 1920,812 1267,782 447,721 0,700';
const s2Cam = (): [number, number, number, number][] => [
  [T.s2 - 0.6, 1000, 540, 1.04], [T.fast - 0.1, 930, 500, 1.1],
  // the push lands the bubble's word on S3's word (screen 820, 470, size 150)
  [T.s3, BUB.x - (WORD.x - 960) / (150 / BUB.size), BUB.y - (WORD.y - 540) / (150 / BUB.size), 150 / BUB.size],
];
export const S2: React.FC<{t: number}> = ({t}) => {
  const id = 'c08you2';
  const b = youBob(t, id);
  const [ccx, ccy, cz] = camKeys(t, s2Cam());
  // spoon: out of the cup into his raised front hand (flip → front hand is on the left)
  const hand: [number, number] = [YOU2.x - 130 * YOU2.s, YOU2.y + (-360 + b) * YOU2.s];
  const cup: [number, number] = [1075, 770];
  const [spx, spy] = move(t, T.say - 0.1, [cup[0] + 6, cup[1] - 40], [hand[0], hand[1] - 40], 0.45);
  const spRot = lerp(-30, -55, ease.inOut(clamp01((t - T.say) / 0.45)));
  const bubQ = pop(t, T.milaqa - 0.1);
  const mouth: [number, number] = [YOU2.x - 70 * YOU2.s, YOU2.y + (-325 + b) * YOU2.s];
  const threadD = `M${BUB.x + 150} ${BUB.y + 95} Q${BUB.x + 330} ${BUB.y + 40} ${hand[0] - 20} ${hand[1] - 70}`;
  const thDraw = ease.out(clamp01((t - (T.milaqa + 0.05)) / 0.4));
  // iris: the bubble's dark inside opens over the whole frame (screen space) — S3 is INSIDE it
  const iris = ease.in(clamp01((t - (T.s3 - 0.3)) / 0.3));
  sfx('sparkle', 'c08-spoon-glint', t, T.say + 0.3, hand[0]);
  return (
    <g>
      <g transform={camT(ccx, ccy, cz)}>
        <PlateWorld t={t} src={STUDY} id="c08lib2" look="natural" from={{x: 0.5, y: 0.5, s: 1}} to={{x: 0.5, y: 0.5, s: 1}} />
        <PlateFx t={t} kind="dust" density={0.55} color="#FFD27A" seed={8} />
        <defs><clipPath id="c08table2"><polygon points={TABLE_EDGE} /></clipPath></defs>
        <g clipPath="url(#c08table2)">
          <YouPerson t={t} id={id} x={YOU2.x} y={YOU2.y} s={YOU2.s} flip poses={[[0, 'idle'], [T.say - 0.1, 'up'], [T.fast, 'talk']]} />
        </g>
        {/* the mug on the table */}
        <g transform={`translate(${cup[0]} ${cup[1]})`}>
          <ellipse cx={0} cy={44} rx={62} ry={12} fill="#000" opacity={0.3} />
          <path d="M-44 -36 H44 L38 40 Q0 52 -38 40 Z" fill="#E8EEF6" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
          <path d="M44 -18 q34 4 26 30 q-6 16 -30 14" fill="none" stroke={OUT} strokeWidth={14} />
          <path d="M44 -18 q34 4 26 30 q-6 16 -30 14" fill="none" stroke="#E8EEF6" strokeWidth={6} />
          <ellipse cx={0} cy={-36} rx={44} ry={9} fill="#5A3A22" stroke={OUT} strokeWidth={5} />
          <path d="M-30 -20 V24" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.6} />
        </g>
        {/* the spoon */}
        <g transform={`translate(${spx} ${spy}) rotate(${spRot})`}>
          {t >= T.say && <circle r={70} fill={SILVER} opacity={0.3} style={{filter: 'blur(16px)'}} />}
          <ArtIcon name="silver-spoon" s={210} />
        </g>
        {t >= T.say + 0.25 && t < T.say + 1.2 && <Sparkle x={spx - 30} y={spy - 40} r={30 * Math.sin(Math.PI * clamp01((t - T.say - 0.25) / 0.95))} o={1} color="#FFFFFF" />}
        <Thread t={t} d={threadD} str={1} draw={thDraw} id="c08th2" />
        {/* the speech bubble: dark glass, cyan rim — we will fly into it */}
        {bubQ.o > 0 && (
          <g transform={`translate(${BUB.x} ${BUB.y}) scale(${bubQ.s}) translate(${-BUB.x} ${-BUB.y})`} opacity={bubQ.o}>
            <path d={`M${BUB.x + 120} ${BUB.y + 80} L${mouth[0] - 20} ${mouth[1] - 10} L${BUB.x + 40} ${BUB.y + 108} Z`} fill="#0B1E33" stroke={OUT} strokeWidth={10} strokeLinejoin="round" />
            <ellipse cx={BUB.x} cy={BUB.y} rx={BUB.rx + 12} ry={BUB.ry + 12} fill={CYAN} opacity={0.4} style={{filter: 'blur(14px)'}} />
            <ellipse cx={BUB.x} cy={BUB.y} rx={BUB.rx} ry={BUB.ry} fill="#0B1E33" stroke={OUT} strokeWidth={12} />
            <ellipse cx={BUB.x} cy={BUB.y} rx={BUB.rx - 8} ry={BUB.ry - 8} fill="none" stroke={CYAN} strokeWidth={5} />
            <path d={`M${BUB.x + 120} ${BUB.y + 80} L${mouth[0] - 20} ${mouth[1] - 10}`} stroke="#0B1E33" strokeWidth={8} />
            <path d={`M${BUB.x - 170} ${BUB.y - 40} Q${BUB.x - 130} ${BUB.y - 95} ${BUB.x - 40} ${BUB.y - 104}`} fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.35} />
            <GlowText text="ملعقة" x={BUB.x} y={BUB.y} size={BUB.size} tone="white" id="c08bubw" />
          </g>
        )}
        {t >= T.normal - 0.05 && (
          <PopG t={t} at={T.normal - 0.05} x={BUB.x + 200} y={BUB.y - 95} out={T.fast}>
            <Mark kind="check" x={BUB.x + 200} y={BUB.y - 95} r={34} />
          </PopG>
        )}
      </g>
      {iris > 0 && (
        <g>
          <circle cx={WORD.x} cy={WORD.y} r={lerp(BUB.rx * (150 / BUB.size), 1400, iris)} fill="#0A2032" />
        </g>
      )}
    </g>
  );
};

// ═════════════════════════════════════════════ S3–S6 · INSIDE THE BUBBLE — one stage, one camera
const WORD = {x: 720, y: 470, size: 150};
const WW = textWidth('ملعقة', WORD.size);
const SP = {x: 1320, y: 400, h: 340};
const THREAD_D = `M${WORD.x + WW / 2 + 34} ${WORD.y - 10} Q${(WORD.x + WW / 2 + SP.x - 160) / 2} ${WORD.y - 130} ${SP.x - 160} ${SP.y + 20}`;
const STAMPS = [T.st1, T.st2, T.st3, T.st4];
/** tally strokes: the 4 spoken repetitions, then racing (gaps shrink) until «الخمسطعش» replaces the tally */
const TALLY: number[] = (() => {
  const out = [...STAMPS];
  let tt = T.st4 + 0.32, gap = 0.24;
  while (tt < T.fifteen - 0.06) { out.push(tt); tt += gap; gap = Math.max(0.075, gap * 0.8); }
  return out;
})();
const LETTERS = ['م', 'ل', 'ع', 'ق', 'ة'];
const L_DX = [250, 120, -10, -140, -270];
const L_DY = [-170, 130, -70, 150, -120];
const L_ROT = [-28, 22, -16, 30, -24];
const HALF_R = {x: 1000, y: 470, text: 'مِل'};
const HALF_L = {x: 530, y: 470, text: 'عَقة'};
const GLASS = {x: 1000, top: 300, bot: 830, w: 470};
const LAB_CAM: [number, number, number, number][] = [
  [T.s3 - 0.6, 960, 540, 1.0], [T.s4, 960, 540, 1.03], [T.lose, 870, 500, 1.13], [T.sounds + 0.4, 880, 505, 1.15],
  [T.s5 + 0.3, 960, 540, 1.04], [T.s6 + 0.4, 990, 540, 1.0],
];

const threadStr = (t: number) => {
  const base = keys(t, [[T.s3, 1], [T.st1, 1], [T.st1 + 0.15, 0.8], [T.st2, 0.8], [T.st2 + 0.15, 0.64], [T.st3, 0.64], [T.st3 + 0.15, 0.5], [T.st4, 0.5], [T.st4 + 0.15, 0.38], [T.strange, 0.24]]);
  const fl = t > T.st3 ? 0.65 + 0.35 * Math.abs(Math.sin(t * 29)) : 1;
  return base * fl;
};

const Tally: React.FC<{t: number}> = ({t}) => {
  const q = pop(t, T.st1 - 0.12);
  const gone = ease.in(clamp01((t - (T.fifteen - 0.06)) / 0.2));
  if (q.o <= 0 || gone >= 1) return null;
  const n = TALLY.filter((a) => t >= a).length;
  const groups = Math.max(1, Math.ceil(Math.max(n, 4) / 5));
  const gw = 92, w = groups * gw + 40, cx = 1000, cy = 262, right = cx + w / 2 - 34;
  TALLY.forEach((a, k) => cueSfx('tick', `c08-tally-${k}`, t >= a && t < a + 0.15, cx, {at: a, hit: 0.02}));
  return (
    <g transform={`translate(${cx} ${cy}) scale(${q.s * (1 - gone)}) translate(${-cx} ${-cy})`} opacity={q.o}>
      <rect x={cx - w / 2} y={cy - 46} width={w} height={92} rx={46} fill="#071724" stroke={CYAN} strokeWidth={4} opacity={0.92} />
      {TALLY.map((a, k) => {
        if (t < a) return null;
        const g = Math.floor(k / 5), j = k % 5, gx = right - g * gw;
        const p = ease.out(clamp01((t - a) / 0.08));
        if (j < 4) {
          const x = gx - j * 16;
          return <line key={k} x1={x} y1={cy - 28 * p} x2={x} y2={cy + 28 * p} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" />;
        }
        return <line key={k} x1={gx + 10} y1={cy + 24} x2={lerp(gx + 10, gx - 60, p)} y2={lerp(cy + 24, cy - 24, p)} stroke={GOLD} strokeWidth={8} strokeLinecap="round" />;
      })}
    </g>
  );
};

const SpoonLab: React.FC<{t: number}> = ({t}) => {
  const [cx, cy, z] = camKeys(t, LAB_CAM);
  const fr = Math.floor(t * 30);
  // ── the joined word: stamps, shiver
  let st = 1;
  for (const a of STAMPS) if (t >= a) st = pressIn((t - a) / 0.165).s;
  for (const a of TALLY.slice(4)) if (t >= a && t < a + 0.12) st = 1 + 0.1 * (1 - (t - a) / 0.12);
  const shiv = t >= T.strange && t < T.lose + 0.2 ? clamp01((t - T.strange) / 0.3) : 0;
  const jx = shiv * (rand(fr * 3 + 1) - 0.5) * 12, jy = shiv * (rand(fr * 5 + 2) - 0.5) * 8;
  const breakK = clamp01((t - T.lose) / 0.25);
  const wordO = t < T.s6 ? 1 - breakK : 0;
  // ── thread + snap
  const snapped = t >= T.strange;
  const rec = ease.out(clamp01((t - T.strange) / 0.35)), snapO = 1 - clamp01((t - T.strange - 0.4) / 0.6);
  // ── spoon: grey after the snap, turns over in S5, leaves in S6
  const grey = ease.inOut(clamp01((t - T.strange) / 0.5));
  const turn = 170 * ease.inOut(clamp01((t - T.s5) / 2.6));
  const [spx, spy] = move(t, T.s6, [SP.x, SP.y], [2150, 260], 0.55, ease.in);
  const spO = t < T.s6 ? 1 : 1 - clamp01((t - T.s6 - 0.3) / 0.25);
  // ── glass (S6)
  const gq = popRef(clamp01((t - T.s6) / 0.3));
  // ── pills
  const p20 = clamp01((t - (T.s3 + 0.05)) / 0.3);
  const p20out = flyOut(t, T.fifteen - 0.1, 0, -1);
  const p15 = clamp01((t - T.fifteen) / 0.3);
  const p15o = 1 - clamp01((t - T.lose + 0.15) / 0.3);
  // suck into the glass mouth
  const suck = (from: [number, number], k: number) => move(t, T.s6 + 0.05 + k * 0.06, from, [GLASS.x, GLASS.top + 10], 0.45, ease.in);
  const suckS = (k: number) => 1 - 0.75 * ease.in(clamp01((t - T.s6 - 0.05 - k * 0.06) / 0.45));
  const suckO = (k: number) => (t < T.s6 ? 1 : 1 - clamp01((t - T.s6 - 0.35 - k * 0.06) / 0.15));
  sfx('glitch', 'c08-snap', t, T.strange, 1150, 0.05);
  return (
    <g>
      <Rays t={t} id="c08rays" tone="cyan" spin={2} />
      <rect x={-50} y={-50} width={2020} height={1180} fill="#06121F" opacity={0.45} />
      <Bokeh t={t} n={22} color={CYAN} seed={7} />
      <Bokeh t={t} n={10} color={SILVER} seed={3} />
      <g transform={camT(cx, cy, z)}>
        {/* the spoon on its holo ring */}
        <g opacity={spO * (t < T.s6 ? 1 : 1 - clamp01((t - T.s6) / 0.3))}><HoloRing x={SP.x} y={SP.y + 245} rx={250} t={t} /></g>
        {spO > 0 && (
          <g transform={`translate(${spx} ${spy}) rotate(${turn}) translate(${-spx} ${-spy})`} opacity={spO * (1 - 0.35 * grey)}
            style={{filter: grey > 0.01 ? `grayscale(${grey}) brightness(${1 - 0.4 * grey})` : undefined}}>
            <HeroObject t={t} at={T.s3 - 0.05} src={SPOON_SRC} ar={1.059} x={spx} y={spy} h={SP.h} glow={CYAN} enter="zoom" sparkles={grey > 0.5 ? 0 : 4} id="c08spoon" />
          </g>
        )}
        {/* the meaning thread — dims with every repetition, then SNAPS */}
        {!snapped && <Thread t={t} d={THREAD_D} str={threadStr(t)} id="c08th3" />}
        {snapped && snapO > 0 && (
          <g opacity={snapO}>
            <path d={THREAD_D} fill="none" stroke={ICE} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${0.5 * (1 - rec)} 2`} opacity={0.6} />
            <path d={THREAD_D} fill="none" stroke={ICE} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`0 ${0.5 + 0.5 * rec} ${0.5 * (1 - rec)} 2`} opacity={0.6} />
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const a = (i / 6) * Math.PI * 2 + 0.4, r = 20 + 90 * rec;
              const mid = getPointAtLength(THREAD_D, getLength(THREAD_D) * 0.5);
              return <Sparkle key={i} x={mid.x + Math.cos(a) * r} y={mid.y + Math.sin(a) * r} r={22 * (1 - rec) + 6} o={1 - rec} color={i % 2 ? '#FFFFFF' : CYAN} />;
            })}
          </g>
        )}
        {/* echo ghosts of each stamp */}
        {STAMPS.map((a, i) => {
          const u = clamp01((t - a) / 0.7);
          if (t < a || u >= 1) return null;
          const [gx] = move(t, a, [WORD.x, WORD.y], [WORD.x - 110, WORD.y], 0.7, ease.out);
          return (
            <g key={i} opacity={0.5 * (1 - u)} transform={`translate(${gx} ${WORD.y}) scale(${1 + 0.18 * u}) translate(${-gx} ${-WORD.y})`}>
              <GlowText text="ملعقة" x={gx} y={WORD.y} size={WORD.size} tone="cyan" id={`c08ghost${i}`} />
            </g>
          );
        })}
        {/* the joined word */}
        {wordO > 0.01 && (
          <g transform={`translate(${WORD.x + jx} ${WORD.y + jy}) rotate(${shiv * (rand(fr * 7) - 0.5) * 3}) scale(${st}) translate(${-WORD.x} ${-WORD.y})`} opacity={wordO}>
            <GlowText text="ملعقة" x={WORD.x} y={WORD.y} size={WORD.size} tone="white" id="c08word" />
          </g>
        )}
        {/* ★ the letters come apart, lose their glow, melt into sound */}
        {t >= T.lose && t < T.s5 + 0.4 && LETTERS.map((ch, i) => {
          const x0 = WORD.x + WW / 2 - (WW * (i + 0.5)) / 5;
          const [lx, ly] = move(t, T.lose, [x0, WORD.y], [x0 + L_DX[i], WORD.y + L_DY[i]], 1.9, ease.out);
          const fx = Math.sin(t * 1.3 + i) * 8, fy = Math.cos(t * 1.1 + i * 2) * 8;
          const rot = L_ROT[i] * ease.out(clamp01((t - T.lose) / 1.9)) + Math.sin(t * 0.8 + i) * 4;
          const lo = clamp01((t - T.lose) / 0.2);
          const gk = clamp01((t - T.lose - 0.35) / 0.6);
          const melt = clamp01((t - T.sounds - i * 0.06) / 0.35);
          const X = lx + fx, Y = ly + fy;
          // squiggle afterlife: in S5 they fly to the two halves
          const half = i < 2 ? HALF_R : HALF_L;
          const [qx, qy] = t < T.s5 - 0.05 ? [X, Y] : move(t, T.s5 - 0.05, [X, Y], [half.x, half.y], 0.3, ease.in);
          const sqO = melt * (1 - clamp01((t - T.s5 - 0.15) / 0.12));
          return (
            <g key={i}>
              {melt < 1 && (
                <g transform={`translate(${X} ${Y}) rotate(${rot}) scale(${1 - 0.5 * melt} ${1 - 0.85 * melt}) translate(${-X} ${-Y})`} opacity={lo * (1 - melt)}>
                  <g opacity={1 - gk}><GlowText text={ch} x={X} y={Y} size={WORD.size} tone="white" id={`c08lw${i}`} /></g>
                  <g opacity={gk}><GlowText text={ch} x={X} y={Y} size={WORD.size} tone="grey" glow={0.2} id={`c08lg${i}`} /></g>
                </g>
              )}
              <Squiggle x={qx} y={qy} phase={t * 7 + i} amp={22 + 8 * Math.sin(t * 3 + i)} rot={rot * 0.5} o={sqO} s={0.4 + 0.6 * melt} />
            </g>
          );
        })}
        {/* S5 — «مِل… عَقة»: two strangers with a gap, each wobbling on its own */}
        {[HALF_R, HALF_L].map((h, i) => {
          const at = i === 0 ? T.s5 - 0.07 : T.aqa - 0.07;
          const q = pop(t, at);
          if (q.o <= 0) return null;
          const [hx, hy] = t < T.s6 ? [h.x, h.y] : suck([h.x, h.y], i);
          const wob = Math.sin(t * 2.6 + i * 2) * 6, by = Math.sin(t * 2 + i * 1.7) * 9;
          const sc = q.s * (t < T.s6 ? 1 : suckS(i));
          return (
            <g key={h.text} transform={`translate(${hx} ${hy + by}) rotate(${wob}) scale(${sc})`} opacity={q.o * suckO(i)}>
              <GlowText text={h.text} x={0} y={0} size={130} tone="white" id={`c08half${i}`} />
            </g>
          );
        })}
        {t >= T.what - 0.12 && (() => {
          const q = pop(t, T.what - 0.12);
          const [qx, qy] = t < T.s6 ? [765, 470] : suck([765, 470], 2);
          return (
            <g transform={`translate(${qx} ${qy}) scale(${q.s * (t < T.s6 ? 1 : suckS(2))})`} opacity={q.o * suckO(2)}>
              <GlowText text="؟" x={0} y={0} size={170} tone="gold" id="c08q5" />
            </g>
          );
        })()}
        {/* S6 — the glass that fills up: saturation */}
        {gq.o > 0 && <Glass t={t} q={gq} />}
        {/* pills */}
        {p20 > 0 && p20out.o > 0 && (
          <g transform={`translate(${p20out.dx} ${p20out.dy})`} opacity={p20out.o}>
            <NPill text="عشرين مرة" x={1000} y={150} size={56} kind="gold" id="c08p20" p={p20} />
          </g>
        )}
        <Tally t={t} />
        {p15 > 0 && p15o > 0 && (
          <g opacity={p15o}><NPill text="المرة الخمسطعش تقريباً" x={1000} y={160} size={52} kind="gold" id="c08p15" p={p15} /></g>
        )}
      </g>
      <Flash t={t} at={T.strange} strength={0.25} color={ICE} />
      {t >= T.s6 && (
        <Centered t={t} id="c08t6" y={160} size={130} cx={1000} words={[{w: 'التشبع', at: T.tashabbu - 0.08, tone: 'gold'}, {w: 'الدلالي', at: T.dalali2 - 0.08}]} />
      )}
    </g>
  );
};

/** the tall glass: fills fast with «ملعقة», then overflows (S6) */
const Glass: React.FC<{t: number; q: {s: number; o: number}}> = ({t, q}) => {
  const {x, top, bot, w} = GLASS;
  const tw = w / 2, bw = w * 0.42;
  const body = `M${x - tw} ${top} L${x - bw} ${bot - 30} Q${x - bw} ${bot} ${x - bw + 30} ${bot} H${x + bw - 30} Q${x + bw} ${bot} ${x + bw} ${bot - 30} L${x + tw} ${top}`;
  const slots: [number, number][] = [];
  for (let r = 0; r < 7; r++) for (const c of [1, -1]) slots.push([x + c * (104 - r * 2), bot - 52 - r * 66]);
  const fillAt = (k: number) => T.zahira - 0.05 + k * 0.068;
  const level = slots.filter((_, k) => t >= fillAt(k) + 0.2).length;
  slots.forEach((s, k) => cueSfx('tick', `c08-fill-${k}`, t >= fillAt(k) && t < fillAt(k) + 0.1, s[0], {at: fillAt(k), hit: 0.25}));
  const spills = [0, 1, 2, 3, 4, 5].map((j) => ({at: T.tashabbu - 0.05 + j * 0.28, side: j % 2 ? -1 : 1}));
  return (
    <g transform={`translate(${x} ${bot}) scale(${q.s}) translate(${-x} ${-bot})`} opacity={q.o}>
      <HoloRing x={x} y={bot + 20} rx={270} t={t} />
      <path d={`${body}`} fill={CYAN} opacity={0.1} />
      <path d={`${body}`} fill="none" stroke={CYAN} strokeWidth={30} opacity={0.25} style={{filter: 'blur(12px)'}} />
      {/* liquid glow rising with the words */}
      <rect x={x - tw + 20} y={bot - 20 - level * 33} width={w - 40} height={level * 33} fill={CYAN} opacity={0.14} />
      {slots.map(([sx, sy], k) => {
        const at = fillAt(k);
        if (t < at) return null;
        const [wx, wy] = move(t, at, [x, top - 60], [sx, sy], 0.32, ease.out);
        return <GlowText key={k} text="ملعقة" x={wx} y={wy} size={56} tone={k % 3 === 0 ? 'cyan' : 'white'} glow={0.6} id={`c08gw${k}`} />;
      })}
      {spills.map((s, j) => {
        if (t < s.at) return null;
        const [ox, oy] = move(t, s.at, [x + s.side * 70, top - 30], [x + s.side * 330, top + 360], 0.9, ease.in);
        const o = 1 - clamp01((t - s.at - 0.6) / 0.3);
        if (o <= 0) return null;
        return (
          <g key={j} opacity={o} transform={`translate(${ox} ${oy}) rotate(${s.side * 40 * ease.in(clamp01((t - s.at) / 0.9))}) translate(${-ox} ${-oy})`}>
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

export const S3: React.FC<{t: number}> = ({t}) => <SpoonLab t={t} />;
// S4 · 435.50 ★ SIGNATURE — «عند المرة الخمسطعش تقريباً يصير شي غريب… الكلمة تفقد معناها، تصير مجرد أصوات»
export const S4: React.FC<{t: number}> = ({t}) => <SpoonLab t={t} />;
// S5 · 441.32 · «مِل… عَقة. وش هذي الكلمة أصلاً؟»
export const S5: React.FC<{t: number}> = ({t}) => <SpoonLab t={t} />;
// S6 · 444.06 · «هذي ظاهرة اسمها التشبع الدلالي»
export const S6: React.FC<{t: number}> = ({t}) => <SpoonLab t={t} />;

// ═════════════════════════════════════════════ S7 · 446.50 · Leon Jakobovits James, his thesis, 1962
const LEON = {x: 860, y: 1010, s: 1.45};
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
export const S7: React.FC<{t: number}> = ({t}) => {
  const lx = moveTo(t, T.walk, 1560, LEON.x, 1.3);
  const walking = t >= T.walk && t < T.walk + 1.3;
  const pose = walking ? 'walk' : t >= T.thesis - 0.1 ? 'hold' : 'idle';
  const capOn = t >= T.thesis - 0.1;
  const headY = LEON.y - 330 * LEON.s;
  const termP = clamp01((t - T.s7 + 0.05) / 0.3);
  return (
    <g>
      <SunsetWorld t={t} id="c08sun" skyline="town" sunX={1380} sunY={560} />
      <StoryPerson t={t} x={lx} y={LEON.y} s={LEON.s} role="scientist" outfit="labcoat" glasses rim={CYANRIM} pose={pose} flip={walking}
        hat={capOn ? 'grad' : undefined} id="c08leon" />
      {capOn && t < T.thesis + 0.8 && [0, 1, 2, 3].map((i) => {
        const u = clamp01((t - T.thesis + 0.1) / 0.7), a = i * 1.57 + 0.5;
        return <Sparkle key={i} x={LEON.x + Math.cos(a) * (60 + 80 * u)} y={headY - 60 + Math.sin(a) * (40 + 60 * u)} r={22 * (1 - u) + 4} o={1 - u} color={GOLD} />;
      })}
      <HeroObject t={t} at={T.thesis - 0.05} draw={bookArt} ar={0.78} x={LEON.x + 10} y={LEON.y - 175 * LEON.s} h={250} glow={GOLD} enter="drop" sparkles={3} id="c08thesis" />
      <NPill text="ليون جاكوبوفيتس جيمس" x={LEON.x} y={headY - 170} size={48} kind="white" id="c08leonp" p={clamp01((t - T.leon + 0.1) / 0.3)} />
      <NPill text="التشبع الدلالي" x={1480} y={150} size={48} kind="gold" id="c08term7" p={termP} />
      <YearBadge1962 t={t} />
    </g>
  );
};
const YearBadge1962: React.FC<{t: number}> = ({t}) => <YearBadge t={t} at={T.sana} year={1962} from={2026} x={1480} y={330} size={120} id="c08year" />;

// ═════════════════════════════════════════════ S8–S9 · the dive: tired neurons
const CLOSE = {x: 960, y: 1020, s: 2.0};
const NEUR: [number, number, number][] = [[-170, -100, 30], [160, -120, 32], [-150, 130, 28], [170, 120, 30], [0, -200, 24]];
const CL = {x: 960, y: 540};
const PATH_D = `M2080 260 C1760 200 1560 420 1360 470 S1120 520 ${CL.x + 90} ${CL.y}`;
type Pulse = {at: number; dur: number; str: number; word?: boolean; bare?: boolean};
const PULSES: Pulse[] = (() => {
  const out: Pulse[] = [{at: T.meaning - 0.6, dur: 0.6, str: 1, word: true}];
  let tt = T.s9 - 0.1, dur = 0.48, i = 0;
  while (tt < T.bare - 0.3) {
    const str = tt < T.weak ? 1 : Math.max(0.18, 1 - (tt - T.weak) / 2.6);
    out.push({at: tt, dur, str});
    tt += Math.max(0.24, 0.46 - i * 0.03);
    dur = Math.max(0.3, dur - 0.02);
    i++;
  }
  out.push({at: T.bare - 0.1, dur: 0.6, str: 0.5, bare: true});
  return out;
})();
const MIND_CAM: [number, number, number, number][] = [
  [T.dive + 0.9, 980, 540, 1.0], [T.cells - 0.2, 980, 540, 1.04], [T.meaning, 1060, 520, 1.1], [T.s9, 960, 540, 1.32], [T.bidun + 0.6, 960, 545, 1.4],
];
const MindScene: React.FC<{t: number}> = ({t}) => {
  const [cx, cy, z] = camKeys(t, MIND_CAM);
  const L = getLength(PATH_D);
  const lit = clamp01((t - T.cells + 0.1) / 0.35);
  const droop = ease.inOut(clamp01((t - T.s9 + 0.1) / 2.5));
  const dark = clamp01((t - T.bare) / 0.6);
  const spoonO = t < T.meaning - 0.05 ? 0.12 : t < T.shway - 0.05 ? 1 : t < T.shway2 - 0.05 ? 0.62 : t < T.lain - 0.05 ? 0.3 : t < T.lain + 0.25 ? 0.3 * (1 - (t - T.lain + 0.05) / 0.3) : 0;
  [T.shway, T.shway2, T.lain].forEach((a, i) => sfx('tick', `c08-spoonstep-${i}`, t, a - 0.05, CL.x));
  // arrival flash (latest arrival)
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
        {/* the road of the signal */}
        <path d={PATH_D} fill="none" stroke={CYAN} strokeWidth={10} opacity={0.18} />
        <path d={PATH_D} fill="none" stroke={CYAN} strokeWidth={3} opacity={0.4} strokeDasharray="14 12" />
        {/* the cluster */}
        <circle cx={CL.x} cy={CL.y} r={300} fill={CYAN} opacity={0.08 * glowK} style={{filter: 'blur(40px)'}} />
        {flash > 0 && <circle cx={CL.x} cy={CL.y} r={120 + 140 * flash} fill={ICE} opacity={0.35 * flash} style={{filter: 'blur(20px)'}} />}
        {NEUR.map(([dx, dy, r], i) => {
          const x = CL.x + dx, y = CL.y + dy + droop * 14;
          const dend = [0, 1, 2, 3].map((k) => {
            const a = (k / 4) * Math.PI * 2 + i * 0.7;
            const ex = x + Math.cos(a) * r * 2.6, ey = y + Math.sin(a) * r * 2.6 + droop * 40 * (Math.sin(a) > -0.5 ? 1 : 0.4);
            return `M${x} ${y} Q${x + Math.cos(a) * r * 1.6} ${y + Math.sin(a) * r * 1.6 + droop * 20} ${ex} ${ey}`;
          });
          return (
            <g key={i}>
              <line x1={x} y1={y} x2={CL.x} y2={CL.y} stroke={CYAN} strokeWidth={5} opacity={0.5 * glowK} />
              {dend.map((d, k) => <path key={k} d={d} fill="none" stroke={OUT} strokeWidth={9} strokeLinecap="round" />)}
              {dend.map((d, k) => <path key={k} d={d} fill="none" stroke={CYAN} strokeWidth={4} strokeLinecap="round" opacity={0.4 + 0.6 * glowK} />)}
              <circle cx={x} cy={y} r={r * 1.7} fill={CYAN} opacity={0.4 * glowK} style={{filter: 'blur(10px)'}} />
              <circle cx={x} cy={y} r={r} fill={lerp(0, 1, glowK) > 0.5 ? '#9FF3FF' : '#3C8A9A'} stroke={OUT} strokeWidth={6} />
              <ellipse cx={x - r * 0.3} cy={y - r * 0.35} rx={r * 0.35} ry={r * 0.18} fill="#FFFFFF" opacity={0.6} />
              {/* tired: sweat drops */}
              {droop > 0.3 && i % 2 === 0 && (() => {
                const u = ((t * 0.9 + i * 0.3) % 1);
                return <path d={`M${x + r * 0.9} ${y - r * 0.2 + u * 50} q-9 14 0 20 q9 -6 0 -20 Z`} fill="#BFF3FF" stroke={OUT} strokeWidth={3} opacity={(1 - u) * droop * (1 - dark)} />;
              })()}
            </g>
          );
        })}
        {/* the meaning node: a glass disc with the spoon inside */}
        <circle cx={CL.x} cy={CL.y} r={92} fill="#06232B" stroke={OUT} strokeWidth={8} />
        <circle cx={CL.x} cy={CL.y} r={86} fill="none" stroke={spoonO > 0.5 ? ICE : '#3C8A9A'} strokeWidth={5} opacity={0.8} />
        {spoonO > 0.2 && <circle cx={CL.x} cy={CL.y} r={80} fill={SILVER} opacity={0.25 * spoonO} style={{filter: 'blur(14px)'}} />}
        <SpoonIcon x={CL.x} y={CL.y} s={130} o={spoonO} />
        {t >= T.meaning - 0.05 && t < T.meaning + 0.7 && <RevealRing t={t} at={T.meaning - 0.05} x={CL.x} y={CL.y} r={150} color={ICE} boom={false} />}
        {/* the pulses */}
        {PULSES.map((p, k) => {
          if (t < p.at || t > p.at + p.dur + 0.05) return null;
          const u = ease.inOut(clamp01((t - p.at) / p.dur));
          const hd = getPointAtLength(PATH_D, L * u);
          const tl = getPointAtLength(PATH_D, L * Math.max(0, u - 0.08));
          cueSfx('blip', `c08-pulse-${k}`, t >= p.at && t < p.at + 0.2, hd.x, {at: p.at, hit: 0.05});
          if (p.bare) {
            return <Squiggle key={k} x={hd.x} y={hd.y} w={130} amp={18} phase={t * 8} c="#9AA6B8" s={1} />;
          }
          return (
            <g key={k}>
              <line x1={tl.x} y1={tl.y} x2={hd.x} y2={hd.y} stroke={ICE} strokeWidth={14 * p.str + 3} strokeLinecap="round" opacity={0.7 * p.str + 0.1} />
              <circle cx={hd.x} cy={hd.y} r={30 * p.str + 8} fill={CYAN} opacity={0.5 * p.str + 0.1} style={{filter: 'blur(8px)'}} />
              <circle cx={hd.x} cy={hd.y} r={12 * p.str + 5} fill="#FFFFFF" opacity={0.4 + 0.6 * p.str} />
              {p.word && <GlowText text="ملعقة" x={hd.x} y={hd.y - 70} size={64} tone="cyan" id="c08pw" />}
            </g>
          );
        })}
        {/* «بدون معنى» — a grey question where the meaning was */}
        {t >= T.bidun - 0.1 && (
          <PopG t={t} at={T.bidun - 0.1} x={CL.x} y={CL.y}>
            <GlowText text="؟" x={CL.x} y={CL.y} size={150} tone="grey" id="c08qgrey" />
          </PopG>
        )}
        <g opacity={1 - clamp01((t - T.s9 - 0.6) / 0.3)}>
          <NPill text="الخلايا العصبية" x={CL.x} y={CL.y - 330} size={48} kind="cyan" id="c08cells" p={clamp01((t - T.cells + 0.1) / 0.3)} />
        </g>
      </g>
    </g>
  );
};
export const S8: React.FC<{t: number}> = ({t}) => {
  const id = 'c08you8';
  const hy = CLOSE.y + (-330 + youBob(t, id)) * CLOSE.s;
  const P = {at: T.dive, dur: 0.9, x: CLOSE.x, y: hy, r: 78 * CLOSE.s};
  return (
    <g>
      <g transform={portalT(t, P)}>
        {/* a drawn close at the study lamp (no plate) */}
        <rect x={-100} y={-100} width={2120} height={1280} fill="#1A0F24" />
        <circle cx={420} cy={620} r={420} fill="#FFB547" opacity={0.18} style={{filter: 'blur(60px)'}} />
        <Bokeh t={t} n={14} color="#FFD27A" seed={11} />
        <g transform="translate(400 760)">
          <path d="M-20 0 L20 0 L14 -180 L-14 -180 Z" fill="#C89A2A" stroke={OUT} strokeWidth={8} />
          <path d="M-150 -170 Q0 -280 150 -170 Z" fill="#2FB45A" stroke={OUT} strokeWidth={10} strokeLinejoin="round" />
          <path d="M-100 -200 Q0 -250 90 -205" fill="none" stroke="#FFFFFF" strokeWidth={8} opacity={0.4} strokeLinecap="round" />
          <ellipse cx={0} cy={4} rx={90} ry={20} fill="#C89A2A" stroke={OUT} strokeWidth={8} />
          <path d="M-140 -170 L-260 260 H260 L140 -170 Z" fill="#FFD27A" opacity={0.08} />
        </g>
        <rect x={-100} y={930} width={2120} height={300} fill="#5A3420" stroke={OUT} strokeWidth={8} />
        <YouPerson t={t} id={id} x={CLOSE.x} y={CLOSE.y} s={CLOSE.s} pose="think" />
      </g>
      <HeadPortal t={t} id="c08portal" {...P} rim={CYAN}>
        <MindScene t={t} />
      </HeadPortal>
    </g>
  );
};
export const S9: React.FC<{t: number}> = ({t}) => <MindScene t={t} />;

// ═════════════════════════════════════════════ S10 · 463.94 · therapy: the trick that calms a word
const THER = {x: 720, y: 1020, s: 1.3};
const CLIENT = {x: 1300, y: 1020, s: 1.3};
export const S10: React.FC<{t: number}> = ({t}) => {
  const headY = CLIENT.y - 330 * CLIENT.s;
  const cloudQ = pop(t, T.negative - 0.1);
  const steps = [T.words, T.words + 0.52, T.words + 1.08];
  const shrinkK = steps.reduce((acc, a) => acc + ease.out(clamp01((t - a) / 0.35)), 0) / 3;
  const cs = lerp(1, 0.5, shrinkK);
  const col = shrinkK < 0.5 ? RED : CYAN;
  const spike = lerp(1, 0.15, shrinkK);
  const fr = Math.floor(t * 24);
  const trem = (1 - shrinkK) * 5;
  const CX = CLIENT.x + 10 + (rand(fr) - 0.5) * trem, CY = headY - 210 + (rand(fr + 9) - 0.5) * trem;
  let cloud = '';
  for (let i = 0; i <= 24; i++) {
    const a = (i / 24) * Math.PI * 2, rr = (i % 2 ? 120 : 120 + 50 * spike) * cs;
    cloud += `${i ? 'L' : 'M'}${(CX + Math.cos(a) * rr * 1.25).toFixed(1)} ${(CY + Math.sin(a) * rr * 0.8).toFixed(1)}`;
  }
  // his speech line: jagged stutter → calm
  const calm = ease.inOut(clamp01((t - T.stutter + 0.1) / 0.6));
  const mx = CLIENT.x - 95, my = headY + 20;
  let line = '';
  for (let i = 0; i <= 30; i++) {
    const u = i / 30, x = mx - u * 300;
    const jag = (i % 2 ? 1 : -1) * 26 * (rand(i * 3 + Math.floor(t * 8)) * 0.6 + 0.4) * (1 - calm);
    const y = my + jag + Math.sin(u * 9 + t * 4) * 10 * calm;
    line += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  const lineO = clamp01((t - T.s10 - 0.1) / 0.3);
  steps.forEach((a, i) => sfx('blip', `c08-calm-${i}`, t, a, CX));
  return (
    <g>
      <RoomWorld t={t} id="c08room" />
      {/* a plant + a small table between them */}
      <g transform="translate(1700 1010)">
        <path d="M-50 0 L-40 -110 H40 L50 0 Z" fill="#B0603A" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
        {[-60, -20, 20, 60].map((a, i) => <path key={i} d={`M0 -110 Q${a} -200 ${a * 1.8} -${240 + (i % 2) * 40}`} fill="none" stroke="#2E8B57" strokeWidth={22} strokeLinecap="round" />)}
      </g>
      <g transform="translate(1010 1010)">
        <rect x={-110} y={-160} width={220} height={26} rx={8} fill="#7A4A2A" stroke={OUT} strokeWidth={7} />
        <path d="M-80 -134 V0 M80 -134 V0" stroke={OUT} strokeWidth={14} />
        <path d="M-80 -134 V0 M80 -134 V0" stroke="#7A4A2A" strokeWidth={7} />
        <path d="M-40 -160 q-6 -40 20 -50 q30 -6 30 30 Z" fill="#E8EEF6" stroke={OUT} strokeWidth={5} />
      </g>
      <StoryPerson t={t} x={THER.x} y={THER.y} s={THER.s} role="woman" hat="hijab" glasses prop="clipboard" rim={CYANRIM} pose="hold" id="c08ther" />
      <StoryPerson t={t + 0.7} x={CLIENT.x} y={CLIENT.y} s={CLIENT.s} role="man" rim={CYANRIM} pose={t >= T.words - 0.1 ? 'talk' : 'idle'} flip id="c08client" />
      {lineO > 0 && (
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
      <NPill text="العلاج" x={960} y={140} size={52} kind="green" id="c08therapy" p={clamp01((t - T.therapy + 0.1) / 0.3)} />
      <NPill text="تأتأة" x={1580} y={headY + 20} size={48} kind="white" id="c08stutter" p={clamp01((t - T.stutter + 0.1) / 0.3)} />
    </g>
  );
};

// ═════════════════════════════════════════════ S11 · 471.16 · Chris Moulin's writers (the library again, wider)
const WRITERS = [{x: 600, role: 'man' as const}, {x: 860, role: 'woman' as const}, {x: 1110, role: 'student' as const}];
const edgeY = (x: number) => (x < 447 ? 700 + (x / 447) * 21 : x < 1267 ? 721 + ((x - 447) / 820) * 61 : 782 + ((x - 1267) / 653) * 30);
export const S11: React.FC<{t: number}> = ({t}) => {
  [0, 1, 2].forEach((i) => sfx('tick', `c08-pen-${i}`, t, T.write + i * 0.38, WRITERS[i].x));
  const [cx, cy, z] = camKeys(t, [[T.s11 - 0.6, 1040, 560, 1.1], [T.again + 1.0, 900, 560, 1.04]]);
  const rowsAt = (k: number) => (k < 4 ? T.write + k * 0.38 : T.again - 0.1 + (k - 4) * 0.12);
  return (
    <g transform={camT(cx, cy, z)}>
      <PlateWorld t={t} src={STUDY} id="c08lib11" look="natural" from={{x: 0.5, y: 0.5, s: 1}} to={{x: 0.5, y: 0.5, s: 1}} />
      <PlateFx t={t} kind="dust" density={0.5} color="#FFD27A" seed={12} />
      <defs><clipPath id="c08table11"><polygon points={TABLE_EDGE} /></clipPath></defs>
      <g clipPath="url(#c08table11)">
        {WRITERS.map((w, i) => {
          const e = edgeY(w.x);
          return <StoryPerson key={i} t={t + i * 0.8} x={w.x} y={e + 170 * 0.95} s={0.95} role={w.role} rim={CYANRIM} prop="pen" pose={t >= T.write - 0.1 ? 'hold' : 'idle'} id={`c08wr${i}`} flip={i === 2} />;
        })}
        {t >= T.moulin - 0.1 && (
          <PopG t={t} at={T.moulin - 0.1} x={1520} y={edgeY(1520)}>
            <StoryPerson t={t} x={1520} y={edgeY(1520) + 170 * 1.15} s={1.15} role="scientist" outfit="labcoat" glasses prop="clipboard" rim={CYANRIM} flip id="c08moulin" />
          </PopG>
        )}
      </g>
      {/* papers on the table: identical rows appear, then multiply; pages stack */}
      {WRITERS.map((w, i) => {
        const e = edgeY(w.x), px = w.x - 10, py = e + 70;
        const stack = Math.max(0, Math.floor((t - T.again) / 0.16));
        return (
          <g key={i}>
            {Array.from({length: Math.min(stack, 7)}, (_, k) => (
              <rect key={k} x={px + 105} y={py - 6 - k * 9} width={120} height={60} rx={4} fill="#F4EEDF" stroke={OUT} strokeWidth={4} transform={`rotate(${-4 + (k % 3) * 3} ${px + 165} ${py})`} />
            ))}
            <rect x={px - 95} y={py - 40} width={190} height={110} rx={6} fill="#F7F2E6" stroke={OUT} strokeWidth={5} />
            {Array.from({length: 8}, (_, k) => {
              const at = rowsAt(k) + i * 0.07;
              if (t < at) return null;
              const u = ease.out(clamp01((t - at) / 0.25));
              const row = k % 4, col = Math.floor(k / 4);
              return (
                <g key={k} transform={`translate(${px + 50 - col * 90} ${py - 20 + row * 24}) scale(${0.28 * u} 0.28)`}>
                  <path d={scribbleD(260, 34, 5)} fill="none" stroke="#2A2340" strokeWidth={14} strokeLinecap="round" />
                </g>
              );
            })}
            {t >= T.write && t < T.again + 1.2 && (
              <circle cx={px + 60 - (Math.floor((t - T.write) * 3) % 2) * 40} cy={py - 10} r={6} fill={CYAN} opacity={0.8} />
            )}
          </g>
        );
      })}
      
      <NPill text="كريس مولان" x={1520} y={edgeY(1520) - 330} size={48} kind="white" id="c08moulinp" p={clamp01((t - T.moulin) / 0.3)} />
    </g>
  );
};

// ═════════════════════════════════════════════ S12 · 476.84 · «حوالي ثلثين» — two of three frames light up
const FRAMES = [1380, 960, 540];
export const S12: React.FC<{t: number}> = ({t}) => {
  const fr = Math.floor(t * 30);
  const shiver = t >= T.feel - 0.1 ? clamp01((t - T.feel + 0.1) / 0.2) : 0;
  return (
    <g>
      <Rays t={t} id="c08rays12" tone="violet" spin={2} />
      <Bokeh t={t} n={16} color={CYAN} seed={12} />
      {FRAMES.map((fx, i) => {
        const lit = i < 2 ? clamp01((t - (T.s12 + i * 0.25)) / 0.3) : 0;
        const q = pop(t, T.s12 - 0.35 + i * 0.08);
        if (q.o <= 0) return null;
        const jx = i < 2 ? shiver * (rand(fr * 3 + i) - 0.5) * 10 : 0;
        const y = 500, r = 165, g = `c08fr${i}`;
        const rim = lit > 0.5 ? GOLD : '#8A93A8';
        return (
          <g key={i} transform={`translate(${fx + jx} ${y}) scale(${q.s})`} opacity={q.o}>
            <defs><clipPath id={g}><circle r={r} /></clipPath></defs>
            <circle r={r + 26} fill={rim} opacity={0.3 + 0.3 * lit} style={{filter: 'blur(18px)'}} />
            <circle r={r} fill={lit > 0.5 ? '#3A2A08' : '#1C1F2E'} />
            <g clipPath={`url(#${g})`}>
              <StoryPerson t={t + i} x={0} y={-30 + 330 * 1.25} s={1.25} role={(['man', 'woman', 'student'] as const)[i]} rim={lit > 0.5 ? GOLD : CYANRIM} id={`c08bust${i}`} />
            </g>
            <circle r={r} fill="none" stroke={OUT} strokeWidth={16} />
            <circle r={r} fill="none" stroke={rim} strokeWidth={8} />
            {/* their handwriting under the frame */}
            <g transform={`translate(0 ${r + 70}) rotate(${i < 2 ? shiver * Math.sin(t * 14 + i) * 5 : 0}) scale(0.55)`}>
              <path d={scribbleD(300, 40, 5)} fill="none" stroke={OUT} strokeWidth={18} strokeLinecap="round" />
              <path d={scribbleD(300, 40, 5)} fill="none" stroke={lit > 0.5 ? '#FFE7A0' : '#C8CEDC'} strokeWidth={8} strokeLinecap="round" />
            </g>
            {lit > 0 && (
              <g transform={`translate(0 ${-r - 70}) scale(${pop(t, T.s12 + i * 0.25).s})`} opacity={lit}>
                <GlowText text="؟!" x={0} y={0} size={90} tone="gold" id={`c08qq${i}`} />
              </g>
            )}
          </g>
        );
      })}
      <NPill text="حوالي ثلثين" x={960} y={120} size={56} kind="gold" id="c08thirds" p={clamp01((t - T.thirds + 0.1) / 0.3)} />
    </g>
  );
};

// ═════════════════════════════════════════════ S13 · 480.42 · a word you know, suddenly alien under the lens
export const S13: React.FC<{t: number}> = ({t}) => {
  const warm = 1 - 0.8 * ease.inOut(clamp01((t - T.sudden - 0.2) / 0.8));
  const breath = 0.8 + 0.2 * Math.sin(t * 3);
  const [mx, my] = move(t, T.sudden - 0.35, [1500, 820], [930, 520], 0.55);
  const twist = ease.inOut(clamp01((t - T.sudden) / 0.6));
  const leanK = ease.out(clamp01((t - T.first + 0.1) / 0.4));
  const pageQ = pop(t, T.s13 - 0.1);
  return (
    <g>
      <rect x={-50} y={-50} width={2020} height={1180} fill="#1A1020" />
      <circle cx={960} cy={420} r={700} fill="#FFB547" opacity={0.12} style={{filter: 'blur(80px)'}} />
      <Bokeh t={t} n={12} color="#FFD27A" seed={14} />
      {/* the page */}
      <g transform={`translate(960 560) rotate(-4) scale(${Math.max(0.9, pageQ.s)})`}>
        <rect x={-560} y={-330} width={1120} height={660} rx={18} fill="#F4EEDF" stroke={OUT} strokeWidth={10} />
        {[-210, -130, 130, 210].map((ly) => <line key={ly} x1={-480} y1={ly} x2={480} y2={ly} stroke="#C9C0AA" strokeWidth={4} />)}
        <circle cx={-40} cy={-20} r={260} fill="#FFC928" opacity={0.35 * warm * breath} style={{filter: 'blur(40px)'}} />
        <path d={scribbleD(560, 80, 2)} transform="translate(-40 -20)" fill="none" stroke="#FFC928" strokeWidth={30} strokeLinecap="round" opacity={0.5 * warm} style={{filter: 'blur(8px)'}} />
        <path d={scribbleD(560, 80, 2)} transform="translate(-40 -20)" fill="none" stroke="#2A2340" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
        {/* the familiar home icon */}
        <g transform="translate(330 -150)" opacity={warm}>
          <circle r={58} fill="#FFC928" opacity={0.5} style={{filter: 'blur(10px)'}} />
          <path d="M-36 6 L0 -28 L36 6 V38 H-36 Z" fill="#FFC928" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
          <rect x={-9} y={14} width={18} height={24} fill={OUT} />
        </g>
      </g>
      {/* the lens: inside it the same strokes twist into alien glyphs */}
      <Magnifier t={t} at={T.sudden - 0.35} x={mx} y={my} r={230} angle={40} id="c08lens">
        <g transform="scale(1.6)">
          <path d={scribbleD(560, 80, 2)} transform={`translate(${-10 - (mx - 930) / 1.6} ${-30 - (my - 520) / 1.6})`} fill="none" stroke="#2A2340" strokeWidth={14} strokeLinecap="round" opacity={1 - twist} />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} transform={`translate(${-100 + i * 50} ${Math.sin(i * 2) * 30}) rotate(${twist * (i % 2 ? 50 : -40)})`}
              d={`M-20 -30 L${10 + rand(i) * 20} -5 L-15 10 Q10 ${30 + rand(i + 4) * 10} 25 15`} fill="none" stroke={CYAN} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={twist} />
          ))}
        </g>
      </Magnifier>
      {/* the participant at the edge leans back: «لأول مرة» */}
      <g transform={`rotate(${-9 * leanK} 1760 1120)`}>
        <StoryPerson t={t} x={1760} y={1120} s={1.35} role="woman" rim={CYANRIM} flip pose={leanK > 0.3 ? 'shock' : 'idle'} id="c08part13" />
      </g>
      {leanK > 0 && leanK < 1 && <Sparkle x={1640} y={580} r={34 * Math.sin(Math.PI * leanK)} o={1} color="#FFFFFF" />}
      <NPill text="لأول مرة" x={1680} y={490} size={48} kind="white" id="c08first" p={clamp01((t - T.first + 0.1) / 0.3)} />
    </g>
  );
};

// ═════════════════════════════════════════════ S14 · 485.48 · «جامي فو» — the mirror of déjà vu
const LoopIcon: React.FC<{x: number; y: number; r: number; a: number}> = ({x, y, r, a}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d={`M${r} 0 A${r} ${r} 0 1 1 0 ${-r}`} fill="none" stroke={OUT} strokeWidth={18} strokeLinecap="round" />
    <path d={`M${r} 0 A${r} ${r} 0 1 1 0 ${-r}`} fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" />
    <path d={`M-4 ${-r - 18} L22 ${-r} L-4 ${-r + 18} Z`} fill="#FFFFFF" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
  </g>
);
export const S14: React.FC<{t: number}> = ({t}) => {
  const pre = clamp01((t - T.s14) / 1.0);
  const [, lineY] = move(t, T.opposite - 0.15, [0, -1100], [0, 0], 0.45, ease.out);
  const card = pop(t, T.opposite + 0.25);
  const flashK = t >= T.exactly ? Math.exp(-(t - T.exactly) / 0.25) : 0;
  const jx = 1380, cardX = 690;
  return (
    <g>
      <Rays t={t} id="c08rays14" tone="cyan" spin={3} />
      <Bokeh t={t} n={18} color={CYAN} seed={15} />
      {/* anticipation glow where the name will land (near-silence) */}
      <circle cx={jx} cy={470} r={160 + 40 * pre} fill={GOLD} opacity={0.12 * pre * (1 - clamp01((t - T.jamais) / 0.5))} style={{filter: 'blur(40px)'}} />
      <Sparkle x={jx} y={470} r={30 * pre} o={pre * (1 - clamp01((t - T.jamais) / 0.2))} color={GOLD} />
      <Centered t={t} id="c08jamais" y={470} size={140} cx={jx} words={[{w: 'جامي', at: T.jamais - 0.1, tone: 'gold'}, {w: 'فو', at: T.jamais + 0.3, tone: 'gold'}]} />
      {t >= T.jamais - 0.1 && <RevealRing t={t} at={T.jamais - 0.1} x={jx} y={470} r={260} />}
      {t >= T.jamais + 0.4 && <Sparkle x={jx} y={300} r={34 + 8 * Math.sin(t * 5)} o={pop(t, T.jamais + 0.4).o} color={GOLD} />}
      {/* the mirror line */}
      {t >= T.opposite - 0.15 && (
        <g transform={`translate(0 ${lineY})`}>
          <rect x={948} y={120} width={24} height={820} rx={12} fill={ICE} opacity={0.35 + 0.5 * flashK} style={{filter: 'blur(10px)'}} />
          <rect x={954} y={120} width={12} height={820} rx={6} fill="#E6FAFF" stroke={OUT} strokeWidth={4} />
        </g>
      )}
      {/* its reflection: déjà vu */}
      {card.o > 0 && (
        <g transform={`translate(${cardX} 400) scale(${card.s})`} opacity={card.o}>
          <rect x={-205} y={-95} width={410} height={190} rx={36} fill="#0B2236" stroke={OUT} strokeWidth={10} />
          <rect x={-197} y={-87} width={394} height={174} rx={30} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.6} />
          <GlowText text="ديجافو" x={0} y={0} size={100} tone="white" id="c08deja" />
          <LoopIcon x={0} y={-170} r={40} a={t * 90} />
        </g>
      )}
      {t >= T.opposite + 0.5 && (
        <PopG t={t} at={T.opposite + 0.5} x={960} y={720}>
          <path d="M880 700 H1040 M1010 676 L1040 700 L1010 724 M910 740 L880 740 M880 740 H1040 M910 716 L880 740 L910 764" fill="none" stroke={OUT} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M880 700 H1040 M1010 676 L1040 700 L1010 724 M880 740 H1040 M910 716 L880 740 L910 764" fill="none" stroke={CYAN} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        </PopG>
      )}
      <Flash t={t} at={T.exactly} strength={0.22} color={ICE} />
    </g>
  );
};

// ═════════════════════════════════════════════ S15 · 489.24 · the Ig Nobel: laugh, then think
const CROWD_X = [820, 980, 1140, 1300, 1460, 1620, 1780];
const CROWD = {y: 1160, s: 0.58};
export const S15: React.FC<{t: number}> = ({t}) => {
  const laughing = t >= T.laugh - 0.1 && t < T.think - 0.05;
  return (
    <g>
      <Rays t={t} id="c08rays15" tone="gold" spin={3} />
      <Bokeh t={t} n={20} color={GOLD} seed={16} />
      <HoloRing x={1150} y={640} rx={250} t={t} />
      <HeroObject t={t} at={T.s15 + 0.02} src={TROPHY_SRC} ar={0.842} x={1150} y={410} h={410} glow={GOLD} enter="rise" id="c08trophy" />
      {t >= T.ig - 0.1 && <RevealRing t={t} at={T.ig - 0.1} x={1150} y={410} r={260} />}
      <NPill text="جائزة إيغ نوبل" x={1150} y={730} size={56} kind="gold" id="c08ig" p={clamp01((t - T.ig + 0.1) / 0.3)} />
      {CROWD_X.map((x, i) => {
        const q = pop(t, T.s15 + 0.25 + i * 0.07);
        if (q.o <= 0) return null;
        const bounce = laughing ? -Math.abs(Math.sin((t - T.laugh) * 9 + i)) * 26 : 0;
        const headY = CROWD.y - 330 * CROWD.s + bounce;
        const bulb = pop(t, T.think - 0.05 + i * 0.06);
        return (
          <g key={i}>
            <g transform={`translate(0 ${bounce})`} opacity={q.o}>
              <StoryPerson t={t + i * 0.5} x={x} y={CROWD.y} s={CROWD.s} role={(['man', 'woman', 'student', 'arabMan', 'woman', 'man', 'arabWoman'] as const)[i]} rim={CYANRIM}
                pose={laughing ? 'cheer' : 'idle'} flip={i % 2 === 1} id={`c08cr${i}`} />
            </g>
            {laughing && i % 2 === 0 && <Sparkle x={x + 40} y={headY - 40} r={14 + 8 * Math.sin(t * 9 + i)} o={1} color={GOLD} />}
            {bulb.o > 0 && (
              <g transform={`translate(${x} ${headY - 95}) scale(${bulb.s})`} opacity={bulb.o}>
                <circle r={40} fill={GOLD} opacity={0.45} style={{filter: 'blur(10px)'}} />
                <circle r={26} fill="#FFE07A" stroke={OUT} strokeWidth={6} />
                <rect x={-12} y={22} width={24} height={16} rx={4} fill="#9AA6B8" stroke={OUT} strokeWidth={5} />
                <path d="M-10 -8 Q-12 -18 -2 -20" fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

// ═════════════════════════════════════════════ S16 · 496.18 · back to the board — the spoon snaps into socket 7
export const S16: React.FC<{t: number}> = ({t}) => {
  const P = {...BOARD, t, id: 'c08b16'} as BrainBoardProps;
  const [s8x, s8y] = socketXY(8, P);
  const sh = clamp01((t - T.next + 0.1) / 0.4);
  return (
    <g>
      <g transform={brainCamT(t, P)}>
        <NightSky t={t} id="c08b16-sky" />
        <GridFloor id="c08b16-floor" t={t} wide />
        <BrainBoard {...P} />
        {sh > 0 && (
          <g opacity={sh * (0.6 + 0.4 * Math.sin(t * 6))}>
            <circle cx={s8x} cy={s8y} r={90} fill="#5AD0FF" opacity={0.25} style={{filter: 'blur(16px)'}} />
            <LoopIcon x={s8x} y={s8y - 105} r={28} a={t * 120} />
          </g>
        )}
      </g>
    </g>
  );
};
