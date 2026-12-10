// Custom shots for C07 «الإحساس إن أحد يطالعك» (builder-owned, AZTIKA, SHAPE: QUIZ). Each: export const S<n>: React.FC<{t: number}>
// returning the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts, pins the host).
// No plates: the MALL is BUILT (indigo walls, two storeys of warm shop fronts with no letters, hanging lamps, a planter,
// a polished floor with reflections, shoppers with bags), the LAB is a night lab, the SAVANNA and the DECIDER / SCALE live
// in the mind. THE QUIZ: a gold «؟» ring timer drains in 3 ticks over picture cards, then the answer lights gold ✔.
// Helpers adapted from v1 (GazeLine, ArcArrow, EyeGlyph, FaceCard, the scale, the savanna) and v2 C04 (NightLab).
import React from 'react';
import worldTopo from 'world-atlas/countries-110m.json';
import {clamp01, ease, flyOut, lerp, phaseOf, popRef, pressIn, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, NPill, NightSky, RevealRing, Sparkle, WordPop, YearBadge, textWidth} from '../../../kit/night';
import type {PopWord} from '../../../kit/night';
import {Bokeh, Mark, Rays} from '../../../kit/night-fx';
import {HoloRing, PriceTag, StoryPerson} from '../../../kit/night-worlds';
import type {StoryHair, StoryHat, StoryPose, StoryProp, StoryRole} from '../../../kit/night-worlds';
import {NightMap, nightProj} from '../../../kit/night-maps';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {ArtIcon, BoardStage, HeadPortal, MindWorld, YouPerson, portalT} from '../shared';
import type {BrainBoardProps} from '../shared';
import {artFile} from '../shared/util';
import boardJson from '../../../../videos/ar-weird-brain-v2/board.json';
import artJson from '../../../../public/ar-weird-brain-v2/art.json';

const BOARD = boardJson as unknown as Omit<BrainBoardProps, 't' | 'id'>;
const ART = artJson as unknown as Record<string, {ar?: number}>;

const T = {
  s1: 359.42, // «الإحساس» (board title)
  in_: 360.8, // «إن»
  ahad: 360.96, // «أحد»
  yut: 361.18, // «يطالعك» (gold)
  s1out: 361.7,
  s2: 361.8, // «تمشي في المول»
  neck: 363.15, // «بنظرة على رقبتك»
  slow: 363.85, // «رقبتك» — he slows
  s3: 364.5, // «تلتفت»
  really: 365.3, // «وفعلاً»
  bang: 366.4, // «يطالعك!»
  s4: 367.05, // «والناس»
  aura: 367.35, // «تسميها»
  sixth: 368.15, // «الحاسة السادسة»
  popA: 370.4, // «اللحظة» — the aura pops
  s5: 370.8, // «سنة»
  y2013: 370.85, // «2013»
  res: 371.75, // «باحثين»
  sydney: 373.35, // «جامعة سيدني»
  camb: 374.15, // «وكامبريدج»
  s6: 375.2, // «عرضوا على»
  vol: 375.85, // «متطوعين»
  faces: 376.65, // «صور وجوه»
  dir: 378.3, // «اتجاه العيون»
  blur: 379.25, // «غامض ومشوّش»
  s7: 380.4, // «والنتيجة» — HeadPortal
  unsure: 382.65, // «متأكد»
  grow: 383.75, // «يطالع»
  s8: 384.25, // «يقرر»
  lean: 384.3,
  auto: 385.15, // «تلقائياً» — the needle snaps
  you: 386.15, // «يطالعك انت» — PAYOFF
  s9: 387.05, // «وهالشي»
  more: 387.6, // «يزيد»
  dark: 388.1, // «في الظلام»
  glasses: 389.95, // «نظارة شمسية»
  s10: 390.85, // QUIZ 1
  why: 390.92, // «ليش؟»
  c1: 391.05,
  c2: 391.3,
  c3: 391.55,
  k1: 391.7, // timer ticks
  k2: 392.25,
  k3: 392.8,
  ans1: 393.4, // «آلية» — the caveman card ✔
  s11: 393.85, // savanna
  oldMech: 393.9, // «بقاء قديمة»
  gaze: 394.8, // «النظرة المباشرة»
  threat: 396.5, // «تهديد»
  s12: 397.0, // «لو فوّت»
  miss: 397.05,
  slam: 398.05, // «حقيقي»
  beacon: 398.85, // «ممكن»
  imagine: 399.95, // «تخيلت»
  notThere: 401.1, // «مو موجود»
  s13: 401.75,
  blush: 402.05, // «تنحرج»
  chose: 403.6, // «اختار»
  cheap: 404.4, // «الأرخص»
  illus: 404.9, // «يتوهم»
  s14: 405.65, // reverse portal — QUIZ 2
  q2: 405.75, // «طيب وليش»
  cards2: 407.85, // «يطالعني؟»
  j1: 408.35,
  j2: 408.9,
  j3: 409.45,
  ans2: 409.65, // «لأنك»
  s15: 410.15,
  swap: 410.3, // «التفتّ»
  snap: 411.15, // «الحركة المفاجئة»
  heads: 412.4, // «تجذب عين أي أحد»
  s16: 414.25,
  arrow: 414.3, // «فهو طالعك»
  pulse: 415.6, // «لأنك تحركت»
  reverse: 416.2, // «مو العكس»
  s17: 417.1,
  fade: 417.7, // «القاسية؟»
  away: 418.5, // «ما يطالعونك»
  bubbles: 420.1, // «كل واحد منهم»
  mine: 421.2, // «مشغول»
  s18: 422.3,
};

const GOLD = '#FCC018';
const VIO = '#B27CFF';
const RED = '#FF4A5E';
const CYANRIM = '#7FD8FF';
const OUT = '#14101C';
const PINK = '#FF6FB5';

// ─────────────────────────────── local helpers
const pop = (t: number, at: number) => (t < at ? {s: 0, o: 0} : popRef(clamp01((t - at) / 0.3)));
type Sfx = Parameters<typeof cueSfx>[0];
const sfx = (kind: string, key: string, t: number, at: number, x = 960, hit = 0.1) =>
  cueSfx(kind as Sfx, key, t >= at && t < at + 0.3, x, {at, hit});
const camT = (cx: number, cy: number, z: number, sx = 960, sy = 540) => `translate(${sx} ${sy}) scale(${z}) translate(${-cx} ${-cy})`;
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
const toScreen = (c: Cam, x: number, y: number): [number, number] => [960 + (x - c[0]) * c[2], 540 + (y - c[1]) * c[2]];
/** YouPerson's own breathing offset (same formula as the shared piece) so overlays stay glued to his head */
const youSeed = (id: string) => (id.length * 1.7) % 6.28;
const youBob = (t: number, id: string) => Math.sin(t * 2 + youSeed(id)) * 3;
/** YouPerson's hand (side 1 = front) in world coordinates, idle or walking — mirrors the shared piece's arm maths */
const youHand = (t: number, id: string, side: 1 | -1, walking: boolean, x: number, y: number, s: number, flip: boolean): [number, number] => {
  const ph = t * 5.2 + youSeed(id);
  const sw = walking ? Math.sin(ph) : 0;
  const b = Math.sin(t * 2 + youSeed(id)) * 3 + (walking ? -(1 - Math.cos(2 * ph)) * 2.5 : 0);
  const sx = side * 70, sy = -210 + b;
  const vx = side * 18, vy = 120;
  const a = (((side === 1 ? -26 : 26) * sw) * Math.PI) / 180;
  const hx = sx + vx * Math.cos(a) - vy * Math.sin(a), hy = sy + vx * Math.sin(a) + vy * Math.cos(a);
  return [x + (flip ? -1 : 1) * s * hx, y + s * hy];
};
/** WordPop centred on cx (Arabic: right edge from the real word widths + WordPop's gaps) */
const Centered: React.FC<{t: number; id: string; words: PopWord[]; y: number; size: number; cx?: number}> = ({t, id, words, y, size, cx = 960}) => {
  const ws = words.map((w) => textWidth(w.w, size));
  let total = 0;
  ws.forEach((w, i) => { total += w + (i < ws.length - 1 ? Math.max(size * 0.2, 0.085 * (w + ws[i + 1])) : 0); });
  return <WordPop t={t} id={id} words={words} y={y} size={size} right={cx + total / 2} />;
};
/** a dashed gaze line drawn on from (x1,y1) to (x2,y2) */
const GazeLine: React.FC<{x1: number; y1: number; x2: number; y2: number; p: number; o?: number; c?: string; w?: number}> = ({x1, y1, x2, y2, p, o = 1, c = VIO, w = 7}) => {
  if (p <= 0.01 || o <= 0.01) return null;
  const k = ease.out(clamp01(p));
  const ex = lerp(x1, x2, k), ey = lerp(y1, y2, k);
  return (
    <g opacity={o}>
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={c} strokeWidth={w * 3} strokeLinecap="round" opacity={0.25} />
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${w * 2.4} ${w * 2}`} />
    </g>
  );
};
/** a curved arrow (quadratic, bulge = control offset) drawn on with progress p */
const ArcArrow: React.FC<{x1: number; y1: number; x2: number; y2: number; bulge: number; p: number; c?: string; w?: number; o?: number}> = ({x1, y1, x2, y2, bulge, p, c = GOLD, w = 12, o = 1}) => {
  if (p <= 0.01 || o <= 0.01) return null;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - bulge;
  const P = (u: number): [number, number] => [(1 - u) * (1 - u) * x1 + 2 * u * (1 - u) * mx + u * u * x2, (1 - u) * (1 - u) * y1 + 2 * u * (1 - u) * my + u * u * y2];
  const k = ease.inOut(clamp01(p));
  const pts = Array.from({length: 25}, (_, i) => P((k * i) / 24));
  const d = pts.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ');
  const [hx, hy] = pts[24], [px, py] = pts[22];
  const a = (Math.atan2(hy - py, hx - px) * 180) / Math.PI;
  return (
    <g opacity={o}>
      <path d={d} fill="none" stroke={c} strokeWidth={w * 3} strokeLinecap="round" opacity={0.25} />
      <path d={d} fill="none" stroke={OUT} strokeWidth={w + 8} strokeLinecap="round" />
      <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" />
      <g transform={`translate(${hx} ${hy}) rotate(${a})`}>
        <path d={`M${w * 2.6} 0 L${-w * 1.4} ${-w * 2.2} L${-w * 0.6} 0 L${-w * 1.4} ${w * 2.2} Z`} fill={c} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      </g>
    </g>
  );
};
/** an almond eye glyph (w wide); look −1..1 = pupil left/right; open 0..1 */
const EyeGlyph: React.FC<{x: number; y: number; w: number; look?: number; open?: number; iris?: string; glow?: string}> = ({x, y, w, look = 0, open = 1, iris = '#3A1470', glow}) => {
  const h = w * 0.36 * Math.max(0.06, open);
  return (
    <g transform={`translate(${x} ${y})`}>
      {glow && <ellipse rx={w * 0.7} ry={w * 0.45} fill={glow} opacity={0.35} filter="blur(10px)" />}
      <path d={`M${-w / 2} 0 Q0 ${-h * 1.4} ${w / 2} 0 Q0 ${h * 1.4} ${-w / 2} 0 Z`} fill="#FFFFFF" stroke={OUT} strokeWidth={Math.max(4, w * 0.07)} strokeLinejoin="round" />
      {open > 0.25 && (
        <g>
          <circle cx={look * w * 0.2} cy={0} r={w * 0.17} fill={iris} />
          <circle cx={look * w * 0.2 - w * 0.05} cy={-w * 0.05} r={w * 0.05} fill="#FFFFFF" />
        </g>
      )}
    </g>
  );
};
/** speed lines around a point (a burst of motion) */
const SpeedBurst: React.FC<{t: number; at: number; x: number; y: number; r: number; dur?: number; c?: string}> = ({t, at, x, y, r, dur = 0.9, c = GOLD}) => {
  const e = t - at;
  if (e < 0 || e > dur) return null;
  const k = ease.out(clamp01(e / dur));
  return (
    <g opacity={1 - clamp01((e - dur * 0.6) / (dur * 0.4))}>
      {Array.from({length: 12}, (_, i) => {
        const a = (i / 12) * Math.PI * 2 + 0.2;
        const r0 = r * (0.7 + 0.5 * k), r1 = r0 + r * (0.35 + 0.25 * rand(i + 3)) * (1 - 0.4 * k);
        return <line key={i} x1={x + Math.cos(a) * r0} y1={y + Math.sin(a) * r0} x2={x + Math.cos(a) * r1} y2={y + Math.sin(a) * r1} stroke={c} strokeWidth={10} strokeLinecap="round" />;
      })}
    </g>
  );
};
/** a paper shopping bag hanging from a hand at (x, y) — rope handle, fold, outline */
const HandBag: React.FC<{x: number; y: number; s: number; c: string; rot?: number}> = ({x, y, s, c, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-16 26 Q-16 -4 0 -4 Q16 -4 16 26" fill="none" stroke={OUT} strokeWidth={6} />
    <path d="M-38 24 H38 L44 120 H-44 Z" fill={c} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-38 24 H38 L40 40 H-40 Z" fill="#FFFFFF" opacity={0.22} />
    <path d="M-26 50 V104" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.3} />
  </g>
);
/** the shopping-bags art standing on the floor (bottom-centred), or two drawn bags while the file is not there */
const FloorBags: React.FC<{x: number; y: number; h: number}> = ({x, y, h}) => {
  const f = artFile('shopping-bags');
  const ar = ART['shopping-bags']?.ar ?? 1.1;
  return (
    <g>
      <ellipse cx={x} cy={y + 4} rx={h * ar * 0.5} ry={h * 0.08} fill="#000000" opacity={0.35} />
      {f ? (
        <image href={f} x={x - (h * ar) / 2} y={y - h} width={h * ar} height={h} preserveAspectRatio="xMidYMid meet" />
      ) : (
        <g>
          <HandBag x={x - h * 0.22} y={y - h * 1.02} s={h / 124} c={PINK} />
          <HandBag x={x + h * 0.26} y={y - h * 0.86} s={(h * 0.86) / 124} c="#57D9FA" rot={4} />
        </g>
      )}
    </g>
  );
};
/** a short tick-tock "turn" squash at `at` (StoryPerson turning round) */
const turnScale = (t: number, at: number | undefined) => (at !== undefined && t >= at && t < at + 0.22 ? 1 - 0.18 * Math.sin((Math.PI * (t - at)) / 0.22) : 1);

// ─────────────────────────────── S1 · 359.42 · the board: socket 6 lights, the chapter title
export const S1: React.FC<{t: number}> = ({t}) => {
  const fo = flyOut(t, T.s1out, 0, 1);
  return (
    <BoardStage t={t} id="c07b1" board={BOARD}>
      <g transform={`translate(${fo.dx} ${fo.dy})`} opacity={fo.o}>
        <Centered t={t} id="c07t1" y={950} size={120}
          words={[{w: 'الإحساس', at: T.s1}, {w: 'إن', at: T.in_}, {w: 'أحد', at: T.ahad}, {w: 'يطالعك', at: T.yut, tone: 'gold'}]} />
      </g>
    </BoardStage>
  );
};

// ─────────────────────────────── THE MALL (BUILT) — one world, every mall shot is a camera on it
const FLOOR = 760;
const FRONT_COLS = [PINK, '#57D9FA', GOLD, VIO, '#5BE38A', '#FF8A4A'];
/** one lower-storey shop front: awning, warm window (mannequins / goods — no letters), a door, a glowing sign disc */
const ShopFront: React.FC<{x: number; w: number; i: number; t: number}> = ({x, w, i, t}) => {
  const c = FRONT_COLS[i % FRONT_COLS.length];
  const top = 400, wy = 470, wh = FLOOR - wy - 16;
  const winW = w - 150;
  const kind = i % 3;
  return (
    <g>
      <rect x={x} y={top} width={w} height={FLOOR - top} fill="#241A52" stroke={OUT} strokeWidth={8} />
      {/* sign band: only a glowing shape, never letters */}
      <rect x={x + w / 2 - 110} y={top + 10} width={220} height={40} rx={20} fill="#120A2E" stroke={OUT} strokeWidth={5} />
      <circle cx={x + w / 2} cy={top + 30} r={13} fill={c} />
      <circle cx={x + w / 2} cy={top + 30} r={34} fill={c} opacity={0.25} filter="blur(8px)" />
      {/* the window */}
      <rect x={x + 24} y={wy} width={winW} height={wh} rx={8} fill="#FFC982" stroke={OUT} strokeWidth={7} />
      <rect x={x + 24} y={wy} width={winW} height={wh * 0.5} rx={8} fill="#FFE2B0" opacity={0.6} />
      {kind === 0 && [0.3, 0.7].map((u, k) => {
        const mx = x + 24 + winW * u, my = wy + wh - 10;
        return (
          <g key={k} opacity={0.85}>
            <circle cx={mx} cy={my - 205} r={22} fill="#7A4E3A" />
            <path d={`M${mx - 40} ${my - 175} H${mx + 40} L${mx + 30} ${my - 60} H${mx - 30} Z`} fill={k ? c : '#4A3AA0'} stroke={OUT} strokeWidth={4} />
            <rect x={mx - 4} y={my - 60} width={8} height={60} fill="#7A4E3A" />
          </g>
        );
      })}
      {kind === 1 && [0, 1, 2].map((k) => (
        <g key={k}>
          <rect x={x + 50 + k * (winW / 3.2)} y={wy + wh - 120} width={winW / 4} height={110} rx={8} fill={[c, '#FFFFFF', '#4A3AA0'][k]} stroke={OUT} strokeWidth={4} opacity={0.9} />
          <rect x={x + 60 + k * (winW / 3.2)} y={wy + 60} width={winW / 5} height={60} rx={6} fill={['#4A3AA0', c, '#FFFFFF'][k]} stroke={OUT} strokeWidth={4} opacity={0.8} />
        </g>
      ))}
      {kind === 2 && [0, 1, 2, 3].map((k) => (
        <g key={k} transform={`translate(${x + 70 + k * (winW / 4.3)} ${wy + wh - 20})`}>
          <path d="M-30 -10 L-24 -100 H24 L30 -10 Z" fill={[c, PINK, '#FFFFFF', '#57D9FA'][k]} stroke={OUT} strokeWidth={4} />
          <path d="M-12 -100 Q-12 -124 0 -124 Q12 -124 12 -100" fill="none" stroke={OUT} strokeWidth={4} />
        </g>
      ))}
      <path d={`M${x + 34} ${wy + 14} L${x + 90} ${wy + wh - 30}`} stroke="#FFFFFF" strokeWidth={10} opacity={0.22 + 0.04 * Math.sin(t * 1.3 + i)} />
      {/* the door */}
      <rect x={x + w - 112} y={wy + 20} width={92} height={wh - 20} rx={6} fill="#3A2C78" stroke={OUT} strokeWidth={6} />
      <rect x={x + w - 100} y={wy + 34} width={68} height={wh - 60} rx={4} fill="#FFC982" opacity={0.35} />
      {/* scalloped awning */}
      <path d={`M${x - 6} ${top + 58} H${x + w + 6} L${x + w - 8} ${top + 100} H${x + 8} Z`} fill={c} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      {Array.from({length: Math.floor(w / 60)}, (_, k) => (
        <path key={k} d={`M${x + 10 + k * 60} ${top + 100} q15 18 30 0`} fill={c} stroke={OUT} strokeWidth={5} />
      ))}
      {/* the warm spill on the floor */}
      <rect x={x + 24} y={FLOOR} width={winW} height={200} fill="#FFC982" opacity={0.12} />
    </g>
  );
};
const UpperFront: React.FC<{x: number; i: number; t: number}> = ({x, i, t}) => {
  const c = FRONT_COLS[(i + 3) % FRONT_COLS.length];
  return (
    <g>
      <rect x={x} y={90} width={360} height={210} fill="#211848" stroke={OUT} strokeWidth={6} />
      <rect x={x + 18} y={130} width={240} height={160} rx={6} fill="#FFB870" opacity={0.75 + 0.05 * Math.sin(t + i)} stroke={OUT} strokeWidth={5} />
      <rect x={x + 274} y={140} width={68} height={150} rx={4} fill="#3A2C78" stroke={OUT} strokeWidth={5} />
      <path d={`M${x - 4} 100 H${x + 364} L${x + 352} 128 H${x + 8} Z`} fill={c} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      {[0, 1, 2].map((k) => <rect key={k} x={x + 40 + k * 72} y={220} width={50} height={60} rx={5} fill={[c, '#FFFFFF', '#4A3AA0'][k]} opacity={0.7} />)}
    </g>
  );
};
const HangLamp: React.FC<{x: number; y: number; t: number; k: number}> = ({x, y, t, k}) => (
  <g>
    <line x1={x} y1={-300} x2={x} y2={y - 34} stroke="#0A0618" strokeWidth={4} />
    <circle cx={x} cy={y} r={90} fill="#FFD9A0" opacity={0.22 + 0.03 * Math.sin(t * 2 + k)} filter="blur(18px)" />
    <circle cx={x} cy={y} r={34} fill="#FFE8C4" stroke={OUT} strokeWidth={6} />
    <path d={`M${x - 18} ${y - 14} Q${x - 6} ${y - 26} ${x + 8} ${y - 24}`} fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" />
  </g>
);
const Planter: React.FC<{x: number; t: number}> = ({x, t}) => (
  <g>
    <ellipse cx={x} cy={FLOOR + 92} rx={130} ry={18} fill="#000000" opacity={0.35} />
    {[-1, -0.5, 0, 0.5, 1].map((u, k) => {
      const a = u * 60 + Math.sin(t * 0.9 + k) * 3;
      return (
        <g key={k} transform={`translate(${x} ${FLOOR - 60}) rotate(${a})`}>
          <path d="M0 0 Q-30 -120 0 -230 Q30 -120 0 0 Z" fill={k % 2 ? '#2FA65A' : '#24884A'} stroke={OUT} strokeWidth={5} />
          <path d="M0 -10 V-210" stroke="#8AF0A8" strokeWidth={3} opacity={0.6} />
        </g>
      );
    })}
    <path d={`M${x - 100} ${FLOOR - 50} H${x + 100} L${x + 80} ${FLOOR + 90} H${x - 80} Z`} fill="#3A2C78" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <rect x={x - 100} y={FLOOR - 56} width={200} height={22} rx={6} fill="#5A48A8" stroke={OUT} strokeWidth={5} />
  </g>
);
/** the mall's room: walls, two storeys of fronts, the glass balcony, lamps, a planter, the polished floor */
const MallRoom: React.FC<{t: number; id: string}> = ({t, id}) => {
  const g = uid('c07mall', id);
  return (
    <g>
      <defs>
        <linearGradient id={`${g}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#140E36" /><stop offset="1" stopColor="#2C1F62" /></linearGradient>
        <linearGradient id={`${g}f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3C2E74" /><stop offset="1" stopColor="#170F3A" /></linearGradient>
      </defs>
      <rect x={-800} y={-500} width={3600} height={FLOOR + 500} fill={`url(#${g}w)`} />
      {/* upper storey + tiny shoppers behind the glass */}
      {Array.from({length: 8}, (_, i) => <UpperFront key={i} x={-620 + i * 430} i={i} t={t} />)}
      {[0, 1, 2].map((k) => {
        const ux = moveTo(t, 360 + k * 3, -300 + k * 900, 200 + k * 900, 30);
        return <g key={k} opacity={0.7}><StoryPerson t={t + k} id={`${id}-up${k}`} x={ux} y={312} s={0.24} body={FRONT_COLS[k + 1]} rim={CYANRIM} pose="walk" /></g>;
      })}
      <rect x={-800} y={300} width={3600} height={46} fill="#3A2C78" stroke={OUT} strokeWidth={6} />
      <rect x={-800} y={250} width={3600} height={50} fill="#9FD8FF" opacity={0.12} />
      <line x1={-800} y1={250} x2={2800} y2={250} stroke="#BFE6FF" strokeWidth={5} opacity={0.6} />
      {Array.from({length: 30}, (_, i) => <line key={i} x1={-780 + i * 130} y1={250} x2={-780 + i * 130} y2={300} stroke="#BFE6FF" strokeWidth={3} opacity={0.35} />)}
      <rect x={-800} y={346} width={3600} height={54} fill="#1A1240" />
      {/* lower storey */}
      {Array.from({length: 7}, (_, i) => <ShopFront key={i} x={-660 + i * 500} w={460} i={i} t={t} />)}
      {Array.from({length: 7}, (_, i) => <rect key={i} x={-680 + i * 500} y={346} width={22} height={FLOOR - 346} fill="#2E2266" stroke={OUT} strokeWidth={5} />)}
      {/* the polished floor */}
      <rect x={-800} y={FLOOR} width={3600} height={900} fill={`url(#${g}f)`} />
      <rect x={-800} y={FLOOR} width={3600} height={8} fill="#FFC982" opacity={0.35} />
      {Array.from({length: 7}, (_, i) => <rect key={i} x={-636 + i * 500} y={FLOOR + 8} width={310} height={260} fill="#FFC982" opacity={0.1} />)}
      {Array.from({length: 22}, (_, k) => <line key={k} x1={-800 + k * 180} y1={FLOOR} x2={(-800 + k * 180 - 960) * 2.4 + 960} y2={FLOOR + 700} stroke="#4C3D8A" strokeWidth={3} opacity={0.5} />)}
      {[FLOOR + 70, FLOOR + 170, FLOOR + 310].map((ly) => <line key={ly} x1={-800} y1={ly} x2={2800} y2={ly} stroke="#4C3D8A" strokeWidth={3} opacity={0.5} />)}
      {[-240, 260, 760, 1260, 1760, 2260].map((lx, k) => <ellipse key={lx} cx={lx} cy={FLOOR + 120} rx={240} ry={40} fill="#FFD9A0" opacity={0.1 + 0.02 * Math.sin(t * 2 + k)} filter="blur(12px)" />)}
      {[-240, 260, 760, 1260, 1760, 2260].map((lx, k) => <HangLamp key={lx} x={lx} y={200 + (k % 2) * 30} t={t} k={k} />)}
      <Planter x={330} t={t} />
      <FloorBags x={520} y={FLOOR + 96} h={120} />
    </g>
  );
};
type Shopper = {x: number; y: number; s: number; body: string; hat?: StoryHat; hair?: StoryHair; glasses?: boolean; bag?: string; face: boolean};
// face = which way he looks by default (false = right, true = left)
const SHOP: Shopper[] = [
  {x: 980, y: 780, s: 0.44, body: '#22C55E', hat: 'cap', bag: PINK, face: false},
  {x: 1330, y: 790, s: 0.46, body: '#3B82F6', hair: 'long', bag: GOLD, face: true},
  {x: 1460, y: 770, s: 0.4, body: '#F59E0B', glasses: true, face: false},
  {x: 1770, y: 830, s: 0.55, body: '#A855F7', bag: '#57D9FA', face: true},
  {x: 1960, y: 860, s: 0.6, body: '#EC4899', hair: 'bun', glasses: true, bag: '#5BE38A', face: false},
  {x: 720, y: 800, s: 0.48, body: '#14B8A6', hair: 'long', bag: GOLD, face: false},
];
const MAN = {x: 1580, y: 880, s: 0.75};
const YOU = {y: 1000, s: 1.1, x0: 1500, x1: 1150};
const youHead = (t: number, x: number, id: string): [number, number] => [x, YOU.y + (-330 + youBob(t, id)) * YOU.s];
const manHead = (): [number, number] => [MAN.x, MAN.y - 330 * MAN.s];
const shopHead = (i: number): [number, number] => [SHOP[i].x, SHOP[i].y - 330 * SHOP[i].s];
type ShopState = {flip: boolean; at?: number; pose?: StoryPose; prop?: StoryProp};
/** the mall world under one camera: room + shoppers + the man; children = YOU and overlays in world coordinates */
const MallWorld: React.FC<{t: number; id: string; cam: Cam; shop?: (i: number) => ShopState; man?: {flip: boolean; at?: number; hide?: boolean}; children?: React.ReactNode}> = ({t, id, cam, shop, man, children}) => (
  <g transform={camT(cam[0], cam[1], cam[2])}>
    <MallRoom t={t} id={id} />
    {SHOP.map((p, i) => {
      const f = shop ? shop(i) : {flip: p.face};
      const k = turnScale(t, f.at);
      const hy = p.y - 160 * p.s;
      const bagSide = f.flip ? -1 : 1;
      return (
        <g key={i} transform={`translate(${p.x} ${hy}) scale(${k} 1) translate(${-p.x} ${-hy})`}>
          <StoryPerson t={t + i} id={`${id}-sh${i}`} x={p.x} y={p.y} s={p.s} body={p.body} hat={p.hat} hair={p.hair} glasses={p.glasses} rim={CYANRIM} flip={f.flip} pose={f.pose ?? 'idle'} prop={f.prop} />
          {p.bag && f.pose !== 'hold' && <HandBag x={p.x - bagSide * 84 * p.s} y={p.y - 100 * p.s} s={p.s * 1.15} c={p.bag} />}
        </g>
      );
    })}
    {!man?.hide && (() => {
      const k = turnScale(t, man?.at);
      const hy = MAN.y - 160 * MAN.s;
      return (
        <g transform={`translate(${MAN.x} ${hy}) scale(${k} 1) translate(${-MAN.x} ${-hy})`}>
          <StoryPerson t={t} id={`${id}-man`} x={MAN.x} y={MAN.y} s={MAN.s} role="man" hat="cap" body="#2E4A7A" rim={CYANRIM} flip={man?.flip ?? true} />
        </g>
      );
    })()}
    {children}
  </g>
);
/** YOU with two shopping bags (back bag behind him, front bag in front) */
const YouShopper: React.FC<{t: number; id: string; x: number; y?: number; s?: number; walking?: boolean; glance?: number; flip?: boolean}> = ({t, id, x, y = YOU.y, s = YOU.s, walking = false, glance = 0, flip = true}) => {
  const [bx, by] = youHand(t, id, -1, walking, x, y, s, flip);
  const [fx, fy] = youHand(t, id, 1, walking, x, y, s, flip);
  const sw = walking ? Math.sin(t * 5.2 + youSeed(id)) * 6 : 0;
  return (
    <g>
      <HandBag x={bx} y={by - 6 * s} s={s} c={GOLD} rot={-sw} />
      <YouPerson t={t} id={id} x={x} y={y} s={s} flip={flip} pose={walking ? 'walk' : 'idle'} walk={walking} glance={glance} />
      <HandBag x={fx} y={fy - 6 * s} s={s} c={PINK} rot={sw} />
    </g>
  );
};
/** the violet "neck tingle": 3 small arcs + a sparkle behind the neck (facing left → his back is on the right) */
const Tingle: React.FC<{t: number; x: number; y: number; s: number; at: number}> = ({t, x, y, s, at}) => {
  const e = t - at;
  if (e < 0 || e > 1.6) return null;
  const o = clamp01(e / 0.15) * (1 - clamp01((e - 1.2) / 0.4));
  return (
    <g opacity={o}>
      {[0, 1, 2].map((i) => {
        const k = (e * 1.4 + i / 3) % 1;
        const r = (24 + k * 60) * s;
        return <path key={i} d={`M${x + r * 0.5} ${y - r} A${r} ${r} 0 0 1 ${x + r * 0.5} ${y + r}`} fill="none" stroke={VIO} strokeWidth={7 * s} strokeLinecap="round" opacity={1 - k} />;
      })}
      <Sparkle x={x + 70 * s} y={y - 40 * s} r={18 * s + 4 * Math.sin(t * 10)} o={1} color="#E2C8FF" />
    </g>
  );
};

// S2 · 361.80 · «تمشي في المول، تحس بنظرة على رقبتك» — he walks right → left, the camera tracks, the tingle, he slows
const youX2 = (t: number) => moveTo(t, T.s2 - 0.4, YOU.x0, YOU.x1, T.slow - T.s2 + 0.4);
export const S2: React.FC<{t: number}> = ({t}) => {
  const id = 'c07you';
  const shiver = t > T.slow ? Math.sin((t - T.slow) * 40) * 5 * Math.exp(-(t - T.slow) * 5) : 0;
  const x = youX2(t) + shiver;
  const walking = t < T.slow;
  const [hx, hy] = youHead(t, x, id);
  const cam: Cam = [lerp(youX2(t), 1260, 0.35), 610, 1.3];
  sfx('sparkle', 'c07-tingle', t, T.neck, 960);
  return (
    <MallWorld t={t} id="c07m" cam={cam}>
      <YouShopper t={t} id={id} x={x} walking={walking} />
      <Tingle t={t} x={hx + 40} y={hy + 95} s={1.1} at={T.neck} />
    </MallWorld>
  );
};

// S3 · 364.50 · «تلتفت… وفعلاً في أحد يطالعك!» — the glance, the pan to the man, the eye-line, «!»
const CAM3: [number, number, number, number][] = [[T.s3, 1250, 610, 1.3], [T.really, 1250, 610, 1.3], [T.really + 0.6, 1370, 580, 1.12]];
const MallTurned: React.FC<{tt: number}> = ({tt}) => {
  // tt = the time the mall shows (frozen in S14)
  const id = 'c07you';
  const x = YOU.x1;
  const [hx, hy] = youHead(tt, x, id);
  const [mx, my] = manHead();
  const glance = ease.inOut(clamp01((tt - T.s3) / 0.35));
  const eyeLine = clamp01((tt - T.really - 0.3) / 0.5);
  const bangQ = pop(tt, T.bang);
  const eyeQ = pop(tt, T.bang + 0.08);
  const blink = tt > T.bang + 0.8 && tt < T.bang + 0.95 ? 0.15 : 1;
  return (
    <MallWorld t={tt} id="c07m" cam={camKeys(tt, CAM3)}>
      <YouShopper t={tt} id={id} x={x} glance={glance} />
      <GazeLine x1={mx} y1={my} x2={hx} y2={hy} p={eyeLine} />
      {bangQ.o > 0 && <g transform={`translate(${hx} ${hy - 190}) scale(${bangQ.s})`} opacity={bangQ.o}><GlowText text="!" x={0} y={0} size={140} tone="gold" id="c07bang" /></g>}
      {eyeQ.o > 0 && (
        <g transform={`translate(${mx} ${my - 150}) scale(${eyeQ.s} ${eyeQ.s * blink})`} opacity={eyeQ.o}>
          <circle r={70} fill={VIO} opacity={0.35} filter="blur(16px)" />
          <ArtIcon name="giant-eye" s={110} />
        </g>
      )}
    </MallWorld>
  );
};
export const S3: React.FC<{t: number}> = ({t}) => {
  sfx('whoosh', 'c07-glance', t, T.s3, 960);
  sfx('pop', 'c07-bang', t, T.bang, 900);
  return <MallTurned tt={t} />;
};

// S4 · 367.05 · «والناس تسميها الحاسة السادسة. طيب خلني أخرّب عليك اللحظة.» — close, the aura, the pop
const CAM4 = {cx: YOU.x1, cy: YOU.y - 330 * YOU.s, z: 2.0, sx: 1250, sy: 500};
export const S4: React.FC<{t: number}> = ({t}) => {
  const id = 'c07you';
  const x = YOU.x1;
  const [hx, hy] = youHead(t, x, id);
  const auraK = ease.out(clamp01((t - T.aura) / 0.5));
  const popped = t >= T.popA;
  const burst = clamp01((t - T.popA) / 0.45);
  const z = moveTo(t, T.s4, CAM4.z, CAM4.z * 1.05, 3.4);
  sfx('sparkle', 'c07-aura', t, T.aura, 1250);
  sfx('pop', 'c07-aurapop', t, T.popA, 1250);
  const motes = Array.from({length: 9}, (_, i) => {
    const a = t * 1.3 + (i / 9) * Math.PI * 2;
    const rr = 120 + 18 * Math.sin(t * 2 + i);
    const fall = popped ? ease.in(clamp01((t - T.popA - i * 0.03) / 0.7)) : 0;
    return {x: hx + Math.cos(a) * rr * 1.25, y: hy - 10 + Math.sin(a) * rr * 0.55 + fall * 420, o: auraK * (1 - fall)};
  });
  return (
    <g>
      <g transform={camT(CAM4.cx, CAM4.cy, z, CAM4.sx, CAM4.sy)}>
        <MallRoom t={t} id="c07m4" />
        <YouShopper t={t} id={id} x={x} glance={1 - 0.4 * ease.inOut(clamp01((t - T.s4) / 0.6))} />
        {auraK > 0 && !popped && (
          <g opacity={auraK}>
            <circle cx={hx} cy={hy} r={150 + 8 * Math.sin(t * 3)} fill={VIO} opacity={0.32} filter="blur(26px)" />
            <circle cx={hx} cy={hy} r={(118 + 6 * Math.sin(t * 2.4)) * auraK} fill="none" stroke="#E2C8FF" strokeWidth={5} opacity={0.75} />
            <g transform={`translate(${hx} ${hy - 170}) rotate(${t * 20})`}>
              <Sparkle x={0} y={0} r={34} o={1} color="#F3E6FF" />
              <circle r={44} fill="none" stroke={VIO} strokeWidth={4} strokeDasharray="10 8" />
            </g>
          </g>
        )}
        {popped && burst < 1 && (
          <g opacity={1 - burst}>
            <circle cx={hx} cy={hy} r={118 + 120 * ease.out(burst)} fill="none" stroke="#E2C8FF" strokeWidth={10 * (1 - burst) + 2} />
            {Array.from({length: 10}, (_, i) => {
              const a = (i / 10) * Math.PI * 2;
              const d = 130 + 110 * ease.out(burst);
              return <circle key={i} cx={hx + Math.cos(a) * d} cy={hy + Math.sin(a) * d + 60 * burst * burst} r={9} fill="#E2C8FF" />;
            })}
          </g>
        )}
        {motes.map((m, i) => (m.o > 0.02 ? <Sparkle key={i} x={m.x} y={m.y} r={9 + 3 * Math.sin(t * 5 + i)} o={m.o} color="#E2C8FF" /> : null))}
      </g>
      <Bokeh t={t} n={12} color="#FFD9A0" seed={4} />
      <NPill text="الحاسة السادسة" x={1500} y={170} size={52} kind={popped ? 'grey' : 'white'} id="c07sixth" p={(t - T.sixth) / 0.3} />
      {popped && <g opacity={clamp01((t - T.popA) / 0.15)}><line x1={1310} y1={170} x2={1690} y2={170} stroke={RED} strokeWidth={10} strokeLinecap="round" /></g>}
    </g>
  );
};

// ─────────────────────────────── S5 · 370.80 · «سنة 2013 باحثين من جامعة سيدني وكامبريدج»
type GeoGeom = {properties?: {name?: string}};
const ALL_COUNTRIES = ((worldTopo as unknown as {objects: {countries: {geometries: GeoGeom[]}}}).objects.countries.geometries)
  .map((g) => g.properties?.name ?? '').filter((n) => n && n !== 'Antarctica');
const MAPB = {x: 150, y: 270, w: 1460, h: 720};
const Pin: React.FC<{t: number; at: number; x: number; y: number}> = ({t, at, x, y}) => {
  if (t < at - 0.1) return null;
  const py = move(t, at - 0.1, [x, y - 240], [x, y], 0.32, ease.in)[1];
  const land = t > at + 0.22 ? 1 - 0.12 * Math.sin(Math.min(1, (t - at - 0.22) / 0.18) * Math.PI) : 1;
  return (
    <g transform={`translate(${x} ${py}) scale(${1 / land} ${land})`}>
      <ellipse cx={0} cy={4} rx={26} ry={8} fill="#000" opacity={0.4} />
      <path d="M0 0 C-12 -26 -38 -46 -38 -76 A38 38 0 0 1 38 -76 C38 -46 12 -26 0 0 Z" fill={GOLD} stroke={OUT} strokeWidth={7} />
      <circle cx={0} cy={-76} r={14} fill="#7A4A00" />
      <path d="M-22 -92 Q-12 -108 6 -110" fill="none" stroke="#FFF4C2" strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};
/** a tiny scientist popping in beside a pin, waving */
const MiniSci: React.FC<{t: number; at: number; x: number; y: number; woman?: boolean; id: string}> = ({t, at, x, y, woman, id}) => {
  const q = pop(t, at);
  if (q.o <= 0) return null;
  const wave = Math.floor((t - at) * 3) % 2 === 0 ? 'up' : 'point';
  return (
    <g transform={`translate(${x} ${y}) scale(${q.s}) translate(${-x} ${-y})`} opacity={q.o}>
      <ellipse cx={x} cy={y + 2} rx={44} ry={10} fill="#000" opacity={0.35} />
      <StoryPerson t={t} id={id} x={x} y={y} s={0.34} role="scientist" hair={woman ? 'bun' : 'short'} rim={CYANRIM} pose={t - at < 1.6 ? wave : 'idle'} flip={!woman} />
    </g>
  );
};
export const S5: React.FC<{t: number}> = ({t}) => {
  const pj = nightProj('world', MAPB.w, MAPB.h, MAPB.x, MAPB.y);
  const [syx, syy] = pj(151.2, -33.87);
  const [cbx, cby] = pj(0.12, 52.2);
  const mapIn = 0.3 * ease.out(clamp01((t - T.s5 - 0.05) / 0.3)) + 0.7 * ease.out(clamp01((t - T.res) / 0.5));
  const arcP = clamp01((t - T.camb - 0.35) / 0.9);
  const z = moveTo(t, T.s5, 1.0, 1.06, 4.4);
  sfx('whoosh', 'c07-arc', t, T.camb + 0.35, 960, 0.3);
  const mx = (syx + cbx) / 2, my = Math.min(syy, cby) - 260;
  const dots = Array.from({length: 26}, (_, i) => {
    const u = i / 25;
    if (u > arcP) return null;
    const x = (1 - u) * (1 - u) * syx + 2 * u * (1 - u) * mx + u * u * cbx;
    const y = (1 - u) * (1 - u) * syy + 2 * u * (1 - u) * my + u * u * cby;
    return <circle key={i} cx={x} cy={y - 40} r={7} fill={GOLD} stroke={OUT} strokeWidth={3} />;
  });
  return (
    <>
      <NightSky t={t} id="c07s5-sky" />
      <g transform={`translate(880 620) scale(${z}) translate(-880 -620)`}>
        <g opacity={mapIn} transform={`translate(0 ${(1 - mapIn) * 30})`}>
          <NightMap t={t} id="c07s5-map" mode="neon" neon="#9F7CFF" region="world" x={MAPB.x} y={MAPB.y} w={MAPB.w} h={MAPB.h} min={3}
            areas={[{countries: ALL_COUNTRIES, fill: '#140A3A'}]} />
        </g>
        {dots}
        <Pin t={t} at={T.sydney} x={syx} y={syy} />
        <RevealRing t={t} at={T.sydney + 0.1} x={syx} y={syy - 40} r={90} boom={false} />
        <MiniSci t={t} at={T.sydney + 0.15} x={syx + 90} y={syy + 6} id="c07sci1" />
        <NPill text="جامعة سيدني" x={syx - 40} y={syy + 70} size={52} kind="white" id="c07syd" p={(t - T.sydney) / 0.3} />
        <Pin t={t} at={T.camb} x={cbx} y={cby} />
        <RevealRing t={t} at={T.camb + 0.1} x={cbx} y={cby - 40} r={90} boom={false} />
        <MiniSci t={t} at={T.camb + 0.15} x={cbx - 80} y={cby + 6} woman id="c07sci2" />
        <NPill text="كامبريدج" x={cbx} y={cby - 150} size={52} kind="white" id="c07cam" p={(t - T.camb) / 0.3} />
      </g>
      <YearBadge t={t} at={T.y2013} year={2013} from={2026} x={1600} y={190} id="c07yr" size={120} />
    </>
  );
};

// ─────────────────────────────── THE LAB (S6, the outside of S7) — night lab, three desks, the big monitor
const LABYOU = {x: 430, y: 1010, s: 1.3};
const MON = {x: 1000, y: 450, w: 600, h: 400};
const labZ = (t: number) => moveTo(t, T.s6, 1.0, 1.05, 5);
const labHeadW = (t: number): [number, number] => [LABYOU.x, LABYOU.y + (-330 + youBob(t, 'c07labyou')) * LABYOU.s];

/** the stimulus card: a line-drawn lab face (never a character). look −1..1 · blur 0..1 · cam 0..1 (sharp, at the viewer) · dark 0..1 */
const FaceCard: React.FC<{x: number; y: number; s: number; v?: number; look?: number; blur?: number; cam?: number; dark?: number; id: string; t: number}> = ({x, y, s, v = 0, look = 0, blur = 0, cam = 0, dark = 0, id, t}) => {
  const g = uid('c07face', id);
  const rx = [118, 128, 108][v % 3], ry = [150, 138, 160][v % 3];
  const eyeY = -26, eyeDx = 48;
  const pr = 15 + 6 * cam;
  const wob = blur > 0 ? Math.sin(t * 7) * 6 * blur : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><filter id={`${g}b`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={6 * blur + 0.01} /></filter></defs>
      <rect x={-175} y={-210} width={350} height={420} rx={26} fill="#E9E6F2" stroke={OUT} strokeWidth={9} />
      <rect x={-160} y={-195} width={320} height={390} rx={18} fill="none" stroke="#B9B2CF" strokeWidth={3} strokeDasharray="10 8" />
      <ellipse cx={0} cy={0} rx={rx} ry={ry} fill="#CFC9DE" stroke="#4A4260" strokeWidth={6} />
      <path d={`M0 ${eyeY + 22} L-10 ${eyeY + 78} H8`} fill="none" stroke="#4A4260" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M-34 ${eyeY + 112} Q0 ${eyeY + 120} 34 ${eyeY + 112}`} fill="none" stroke="#4A4260" strokeWidth={5} strokeLinecap="round" />
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * eyeDx} ${eyeY})`}>
          <path d="M-34 0 Q0 -24 34 0 Q0 24 -34 0 Z" fill="#FFFFFF" stroke="#4A4260" strokeWidth={5} />
        </g>
      ))}
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * eyeDx} ${eyeY})`}>
          <clipPath id={`${g}c${sd}`}><path d="M-34 0 Q0 -24 34 0 Q0 24 -34 0 Z" /></clipPath>
          <g clipPath={`url(#${g}c${sd})`}>
            {blur > 0.02 && cam < 1 && (
              <g filter={`url(#${g}b)`} opacity={blur * (1 - cam)}>
                <circle cx={-14 + wob} cy={0} r={pr} fill="#2A1450" opacity={0.6} />
                <circle cx={14 - wob} cy={0} r={pr} fill="#2A1450" opacity={0.6} />
              </g>
            )}
            <g opacity={Math.max(1 - blur, cam)}>
              <circle cx={look * 15 * (1 - cam)} cy={0} r={pr} fill={cam > 0.5 ? '#3A1470' : '#2A1450'} />
              <circle cx={look * 15 * (1 - cam) - 5} cy={-5} r={4 + 2 * cam} fill="#FFFFFF" />
            </g>
          </g>
        </g>
      ))}
      {dark > 0 && <rect x={-175} y={-210} width={350} height={420} rx={26} fill="#05010F" opacity={0.86 * dark} />}
      {dark > 0 && [-1, 1].map((sd) => <circle key={sd} cx={sd * eyeDx - 5} cy={eyeY - 5} r={6} fill="#FFFFFF" opacity={dark * 0.9} />)}
    </g>
  );
};
/** the night lab room (from C04): deep indigo walls, a night window, warm ceiling-spot pools, dark teal floor */
const NightLabRoom: React.FC<{t: number; id: string}> = ({t, id}) => {
  const g = uid('c07nlab', id);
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
      {/* a night window */}
      <rect x={110} y={110} width={330} height={300} rx={14} fill="#0A0F30" stroke={OUT} strokeWidth={9} />
      {[[150, 300, 60, 110], [220, 250, 50, 160], [280, 280, 70, 130], [360, 230, 55, 180]].map(([bx, by, bw, bh], k) => (
        <g key={k}><rect x={bx} y={by} width={bw} height={Math.min(bh, 410 - by)} fill="#1E2160" />
          {[0, 1, 2].map((j) => <rect key={j} x={bx + 10} y={by + 14 + j * 30} width={10} height={12} fill="#FFD86A" opacity={0.5 + 0.4 * Math.sin(t * 1.3 + k + j)} />)}</g>
      ))}
      <circle cx={390} cy={160} r={22} fill="#FFF3C4" />
      <path d="M275 110 V410 M110 260 H440" stroke={OUT} strokeWidth={8} />
      {/* the door at the right */}
      <rect x={1740} y={420} width={170} height={480} rx={8} fill="#3A2C78" stroke={OUT} strokeWidth={8} />
      <rect x={1758} y={440} width={134} height={180} rx={6} fill="#FFE6A8" opacity={0.3} />
      <circle cx={1765} cy={680} r={9} fill={GOLD} />
      {/* warm ceiling spots */}
      {[620, 1460].map((sx, k) => (
        <g key={sx}>
          <path d={`M${sx - 40} 0 L${sx - 260} 900 L${sx + 260} 900 L${sx + 40} 0 Z`} fill="#FFE6A8" opacity={0.07 + 0.01 * Math.sin(t * 2 + k)} />
          <rect x={sx - 50} y={-10} width={100} height={26} rx={8} fill="#2A2E48" stroke={OUT} strokeWidth={5} />
          <ellipse cx={sx} cy={18} rx={36} ry={8} fill="#FFF3C4" />
        </g>
      ))}
      <rect x={-200} y={900} width={2320} height={400} fill={`url(#${g}f)`} />
      <rect x={-200} y={896} width={2320} height={10} fill="#57D9FA" opacity={0.5} />
      {[620, 1460].map((sx) => <ellipse key={sx} cx={sx} cy={960} rx={300} ry={50} fill="#FFE6A8" opacity={0.18} filter="blur(14px)" />)}
    </g>
  );
};
const VOLS = [
  {x0: 1820, x1: 1460, at: T.s6 - 0.5, desk: 1460, body: '#E23A4E', hair: 'short' as StoryHair},
  {x0: 1960, x1: 1660, at: T.s6 - 0.3, desk: 1660, body: '#14B8A6', hair: 'long' as StoryHair},
];
const BACK = 820; // the back volunteers' feet
const LabScene: React.FC<{t: number}> = ({t}) => {
  const card = t < T.faces ? -1 : Math.min(2, Math.floor((t - T.faces) / 0.5));
  const look = t < T.dir ? 0 : Math.sin((t - T.dir) * 3.4) * ease.out(clamp01((t - T.dir) / 0.3));
  const blur = ease.inOut(clamp01((t - T.blur) / 0.35));
  const [hx, hy] = labHeadW(t);
  const qQ = pop(t, T.blur + 0.1);
  [0, 1, 2].forEach((i) => sfx('click', `c07-card${i}`, t, T.faces + i * 0.5, MON.x));
  sfx('pop', 'c07-q6', t, T.blur + 0.1, hx);
  return (
    <g>
      <NightLabRoom t={t} id="c07lab" />
      {/* the two back desks: the volunteers walk in through the door and sit */}
      {VOLS.map((v, i) => {
        const vx = moveTo(t, v.at, v.x0, v.x1, 1.0);
        const sitK = ease.inOut(clamp01((t - T.vol - i * 0.12) / 0.3));
        const walking = t < v.at + 1.0;
        const scr = 0.55 + 0.25 * clamp01((t - T.faces) / 0.3);
        return (
          <g key={i}>
            <rect x={v.desk - 190} y={BACK - 240} width={130} height={92} rx={10} fill="#1A0E3A" stroke={OUT} strokeWidth={6} />
            <rect x={v.desk - 181} y={BACK - 231} width={112} height={74} rx={6} fill="#B9A6FF" opacity={scr + 0.08 * Math.sin(t * 3 + i)} />
            <rect x={v.desk - 131} y={BACK - 148} width={12} height={40} fill="#2A1E4A" stroke={OUT} strokeWidth={4} />
            <StoryPerson t={t + i} id={`c07vol${i}`} x={vx} y={BACK + 50 * sitK} s={0.66} rim={CYANRIM} hair={v.hair} body={v.body} flip pose={walking ? 'walk' : 'idle'} />
            <rect x={v.desk - 220} y={BACK - 110} width={250} height={24} rx={8} fill="#2C6E7A" stroke={OUT} strokeWidth={6} />
            <rect x={v.desk - 210} y={BACK - 86} width={230} height={100} fill="#1C4A54" stroke={OUT} strokeWidth={6} />
          </g>
        );
      })}
      <HoloRing x={MON.x} y={960} rx={420} t={t} />
      {/* the big monitor on the front desk */}
      <rect x={MON.x - 18} y={MON.y + MON.h / 2} width={36} height={120} fill="#2A1E4A" stroke={OUT} strokeWidth={7} />
      <rect x={MON.x - 360} y={MON.y + MON.h / 2 + 110} width={720} height={34} rx={10} fill="#2C6E7A" stroke={OUT} strokeWidth={8} />
      <rect x={MON.x - 340} y={MON.y + MON.h / 2 + 144} width={26} height={220} fill="#1C4A54" stroke={OUT} strokeWidth={6} />
      <rect x={MON.x + 314} y={MON.y + MON.h / 2 + 144} width={26} height={220} fill="#1C4A54" stroke={OUT} strokeWidth={6} />
      <rect x={MON.x - MON.w / 2 - 40} y={MON.y - MON.h / 2 - 40} width={MON.w + 80} height={MON.h + 80} rx={40} fill={VIO} opacity={0.3} filter="blur(30px)" />
      <rect x={MON.x - MON.w / 2} y={MON.y - MON.h / 2} width={MON.w} height={MON.h} rx={24} fill="#120828" stroke={OUT} strokeWidth={10} />
      <rect x={MON.x - MON.w / 2 + 16} y={MON.y - MON.h / 2 + 16} width={MON.w - 32} height={MON.h - 32} rx={14} fill="#2A1658" />
      {card >= 0 && (() => {
        const q = pop(t, T.faces + card * 0.5);
        return (
          <g transform={`translate(${MON.x} ${MON.y}) scale(${q.s}) translate(${-MON.x} ${-MON.y})`}>
            <FaceCard t={t} id="c07lab-card" x={MON.x} y={MON.y} s={0.82} v={card} look={look} blur={blur} />
          </g>
        );
      })()}
      <path d={`M${MON.x - MON.w / 2 + 30} ${MON.y - MON.h / 2 + 30} H${MON.x - MON.w / 2 + 170}`} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.25} />
      {/* you, the front volunteer (over the shoulder) */}
      <YouPerson t={t} id="c07labyou" x={LABYOU.x} y={LABYOU.y} s={LABYOU.s} sit="chair" pose={t < T.blur ? 'idle' : 'think'} />
      {qQ.o > 0 && <g transform={`translate(${hx + 40} ${hy - 200}) scale(${qQ.s})`} opacity={qQ.o}><GlowText text="؟" x={0} y={0} size={150} tone="gold" id="c07q6" /></g>}
      <Bokeh t={t} n={12} color="#B9A6FF" seed={7} />
    </g>
  );
};
const LabCam: React.FC<{t: number; children: React.ReactNode}> = ({t, children}) => {
  const z = labZ(t);
  return <g transform={`translate(960 540) scale(${z}) translate(-960 -540)`}>{children}</g>;
};
// S6 · 375.20 · «عرضوا على متطوعين صور وجوه، وخلّوا اتجاه العيون غامض ومشوّش»
export const S6: React.FC<{t: number}> = ({t}) => <LabCam t={t}><LabScene t={t} /></LabCam>;

// ─────────────────────────────── THE DECIDER (S7, S8, S9) — inside your head
const CARD = {x: 600, y: 470, s: 1.0};
const PIV = {x: 1220, y: 720, len: 290};
const LAMP_L = {x: 980, y: 400}, LAMP_R = {x: 1460, y: 400};
const ANG_R = (Math.atan2(LAMP_R.x - PIV.x, PIV.y - LAMP_R.y) * 180) / Math.PI;
const MINI = {x: 1720, y: 600, s: 0.36};
const needleAng = (t: number) => {
  if (t < T.unsure) return Math.sin(t * 1.3) * 3;
  const amp = 22 + 14 * ease.inOut(clamp01((t - T.grow) / 0.4));
  const wob = (u: number) => Math.sin((u - T.unsure) * 5.2) * amp * ease.out(clamp01((u - T.unsure) / 0.4));
  if (t < T.lean) return wob(t);
  const leanK = ease.inOut(clamp01((t - T.lean) / 0.7));
  if (t < T.auto) return lerp(wob(t), 14 + Math.sin(t * 9) * 6, leanK);
  const from = lerp(wob(T.auto), 14 + Math.sin(T.auto * 9) * 6, ease.inOut(clamp01((T.auto - T.lean) / 0.7)));
  const k = clamp01((t - T.auto) / 0.16);
  const snap = lerp(from, ANG_R, ease.out(k));
  const over = t > T.auto + 0.16 ? Math.sin((t - T.auto - 0.16) * 22) * 5 * Math.exp(-(t - T.auto - 0.16) * 7) : 0;
  const deeper = t >= T.dark ? 9 * ease.inOut(clamp01((t - T.dark) / 0.6)) : 0;
  return snap + over + deeper;
};
const Lamp: React.FC<{x: number; y: number; on: number; kind: 'away' | 'you'; t: number}> = ({x, y, on, kind, t}) => (
  <g>
    {on > 0 && <circle cx={x} cy={y} r={120 + 70 * on} fill={kind === 'you' ? '#FFD86A' : VIO} opacity={0.3 + 0.35 * on} filter="blur(28px)" />}
    <circle cx={x} cy={y} r={92} fill={on > 0.3 ? '#3A1E5A' : '#1A1036'} stroke={OUT} strokeWidth={10} />
    <circle cx={x} cy={y} r={92} fill="none" stroke={on > 0.3 ? GOLD : '#6A5A9A'} strokeWidth={6} />
    <EyeGlyph x={x} y={y} w={120} look={kind === 'away' ? -0.9 : 0.9} iris={on > 0.3 ? '#7A3A00' : '#3A1470'} glow={on > 0.3 ? '#FFE08A' : undefined} />
    {on > 0.5 && <Sparkle x={x + 60} y={y - 62} r={16 + 4 * Math.sin(t * 8)} o={on} color="#FFF4C8" />}
  </g>
);
const DeciderWorld: React.FC<{t: number}> = ({t}) => {
  const ang = needleAng(t);
  const rideK = ease.out(clamp01((t - (T.s7 + 0.7)) / 0.6));
  const cardX = lerp(-260, CARD.x, rideK);
  const on = t < T.auto ? 0 : ease.out(clamp01((t - T.auto) / 0.2));
  const dark = ease.inOut(clamp01((t - T.dark) / 0.5));
  const onR = Math.min(1, on * (1 + 0.4 * dark));
  const blur = t < T.you ? 1 : 1 - ease.out(clamp01((t - T.you) / 0.2));
  const cam = t < T.you ? 0 : ease.inOut(clamp01((t - T.you) / 0.35));
  const qO = t >= T.unsure && t < T.auto ? 0.55 + 0.45 * Math.abs(Math.sin((t - T.unsure) * 6)) : 0;
  const [gx, gy] = move(t, T.glasses - 0.32, [CARD.x, CARD.y - 600], [CARD.x, CARD.y - 34], 0.32, ease.in);
  const gland = t > T.glasses ? Math.sin(Math.min(1, (t - T.glasses) / 0.2) * Math.PI) * 10 : 0;
  const upQ = pop(t, T.more);
  for (let k = 0; k < 7; k++) sfx('tick', `c07-wob${k}`, t, T.unsure + 0.15 + k * 0.34, PIV.x);
  sfx('swish', 'c07-ride', t, T.s7 + 0.7, 300);
  sfx('pop', 'c07-up', t, T.more, LAMP_R.x);
  return (
    <g>
      <path d={`M-300 ${CARD.y - 60} L${cardX} ${CARD.y - 120} L${cardX} ${CARD.y + 120} L-300 ${CARD.y + 60} Z`} fill={VIO} opacity={0.18 * rideK * (1 - dark * 0.7)} />
      <g opacity={1 - 0.75 * dark}>
        <path d={`M${PIV.x - 330} ${PIV.y} A330 330 0 0 1 ${PIV.x + 330} ${PIV.y}`} fill="#1E0E44" stroke={OUT} strokeWidth={10} />
        <path d={`M${PIV.x - 300} ${PIV.y} A300 300 0 0 1 ${PIV.x + 300} ${PIV.y}`} fill="none" stroke="#6A4AC0" strokeWidth={6} strokeDasharray="4 22" />
        <rect x={PIV.x - 360} y={PIV.y} width={720} height={40} rx={14} fill="#2A1658" stroke={OUT} strokeWidth={8} />
      </g>
      <GazeLine x1={LAMP_L.x - 70} y1={LAMP_L.y - 40} x2={LAMP_L.x - 300} y2={LAMP_L.y - 230} p={clamp01((t - T.s7 - 1.0) / 0.5)} o={1 - 0.7 * dark} c="#8A7AC0" w={6} />
      <GazeLine x1={LAMP_R.x + 80} y1={LAMP_R.y + 10} x2={MINI.x - 40} y2={MINI.y - 160} p={clamp01((t - T.s7 - 1.1) / 0.5)} c={on > 0.3 ? GOLD : '#8A7AC0'} w={6} />
      <g transform={`translate(${MINI.x} ${MINI.y}) scale(${pop(t, T.s7 + 1.1).s}) translate(${-MINI.x} ${-MINI.y})`} opacity={pop(t, T.s7 + 1.1).o}>
        {on > 0 && <circle cx={MINI.x} cy={MINI.y - 60} r={90} fill={GOLD} opacity={0.3 * on} filter="blur(18px)" />}
        <YouPerson t={t} id="c07mini" x={MINI.x} y={MINI.y} s={MINI.s} flip />
      </g>
      <Lamp x={LAMP_L.x} y={LAMP_L.y} on={0} kind="away" t={t} />
      <Lamp x={LAMP_R.x} y={LAMP_R.y} on={onR} kind="you" t={t} />
      {upQ.o > 0 && (
        <g transform={`translate(${LAMP_R.x + 150} ${LAMP_R.y - 120}) scale(${upQ.s})`} opacity={upQ.o}>
          <path d="M0 -50 L44 26 H-44 Z" fill={GOLD} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
          <path d="M-10 -24 L-24 10" stroke="#FFF4C2" strokeWidth={6} strokeLinecap="round" />
        </g>
      )}
      {t >= T.glasses && <RevealRing t={t} at={T.glasses + 0.05} x={LAMP_R.x} y={LAMP_R.y} r={170} boom={false} />}
      <g transform={`rotate(${ang} ${PIV.x} ${PIV.y})`}>
        <path d={`M${PIV.x - 16} ${PIV.y} L${PIV.x} ${PIV.y - PIV.len} L${PIV.x + 16} ${PIV.y} Z`} fill={on > 0.3 ? GOLD : '#E2C8FF'} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      </g>
      <circle cx={PIV.x} cy={PIV.y} r={30} fill="#3A1E5A" stroke={OUT} strokeWidth={8} />
      <circle cx={PIV.x} cy={PIV.y} r={12} fill={GOLD} />
      {qO > 0 && <g opacity={qO}><GlowText text="؟" x={PIV.x} y={PIV.y - 400} size={120} tone="white" id="c07qdec" /></g>}
      {rideK > 0 && (
        <g>
          <circle cx={cardX} cy={CARD.y} r={300} fill={cam > 0 ? GOLD : VIO} opacity={(0.22 + 0.2 * cam) * (1 - dark * 0.6)} filter="blur(40px)" />
          <FaceCard t={t} id="c07dec-card" x={cardX} y={CARD.y} s={CARD.s} v={1} look={Math.sin(t * 3) * 0.6 * (1 - cam)} blur={blur} cam={cam} dark={dark} />
          {t >= T.glasses - 0.32 && (
            <g transform={`translate(${gx} ${gy + gland})`}>
              <ArtIcon name="sunglasses" s={250} />
            </g>
          )}
        </g>
      )}
    </g>
  );
};
const MindDecider: React.FC<{t: number; cam: Cam}> = ({t, cam}) => (
  <g>
    <g transform={`translate(${(cam[0] - 960) * -0.2} 0)`}><MindWorld t={t} id="c07mind" tone="violet" calm={0.7} /></g>
    <g transform={camT(cam[0], cam[1], cam[2])}><DeciderWorld t={t} /></g>
  </g>
);
const CAM7: [number, number, number, number][] = [[T.s7, 960, 540, 1.0], [T.unsure - 0.3, 990, 540, 1.0], [T.unsure + 0.5, 1060, 520, 1.08], [T.s8, 1070, 515, 1.1]];
// S7 · 380.40 · «والنتيجة: لما المخ ما يكون متأكد وين الشخص يطالع» — the dive into his head, the decider wobbles
export const S7: React.FC<{t: number}> = ({t}) => {
  const z = labZ(t);
  const [wx, wy] = labHeadW(t);
  const P = {at: T.s7, dur: 0.9, x: 960 + (wx - 960) * z, y: 540 + (wy - 540) * z, r: 78 * LABYOU.s * z};
  return (
    <g>
      {t < T.s7 + 0.9 && (
        <g transform={portalT(t, P)}>
          <LabCam t={t}><LabScene t={t} /></LabCam>
        </g>
      )}
      <HeadPortal t={t} id="c07portal7" {...P} rim={VIO}>
        <MindDecider t={t} cam={camKeys(t, CAM7)} />
      </HeadPortal>
    </g>
  );
};
// S8 · 384.25 · «يقرر تلقائياً إنه يطالعك انت» — close on the card + the lamp: the snap, the eyes turn to the camera (PAYOFF)
const CAM8: Cam = [950, 470, 1.25];
export const S8: React.FC<{t: number}> = ({t}) => {
  const z = CAM8[2] * (1 + 0.012 * Math.max(0, t - T.s8));
  const pin = t >= T.you ? 0.06 * ease.out(clamp01((t - T.you) / 0.35)) : 0;
  const cam: Cam = [lerp(CAM8[0], 760, pin * 4), CAM8[1], z * (1 + pin)];
  const [cx, cy] = toScreen(cam, CARD.x, CARD.y);
  return (
    <g>
      <MindDecider t={t} cam={cam} />
      {t >= T.you && <RevealRing t={t} at={T.you + 0.03} x={cx} y={cy} r={340} />}
      <NPill text="يطالعك انت" x={cx} y={950} size={60} kind="gold" id="c07yourpill" p={(t - T.you - 0.1) / 0.3} />
    </g>
  );
};
// S9 · 387.05 · «وهالشي يزيد في الظلام، أو لما الشخص لابس نظارة شمسية» — ▲, dark, sunglasses, the lamp flares
export const S9: React.FC<{t: number}> = ({t}) => {
  const k = ease.inOut(clamp01((t - T.s9) / 0.6));
  const cam: Cam = [lerp(907, 980, k), 470, lerp(1.25 * 1.06 * 1.03, 1.2, k) * (1 + 0.006 * Math.max(0, t - T.s9))];
  return <MindDecider t={t} cam={cam} />;
};

// ─────────────────────────────── THE QUIZ (S10, S14): the gold «؟» ring timer + picture cards
/** a gold ring with «؟» inside that drains in steps on `ticks`, then flies up after `done` */
const RingTimer: React.FC<{t: number; at: number; x: number; y: number; r: number; ticks: number[]; done: number; id: string}> = ({t, at, x, y, r, ticks, done, id}) => {
  const q = pop(t, at);
  if (q.o <= 0) return null;
  const fo = flyOut(t, done + 0.3, 0, -1);
  if (fo.o <= 0) return null;
  const used = ticks.reduce((a, k) => a + ease.out(clamp01((t - k) / 0.22)), 0) / ticks.length;
  const C2 = 2 * Math.PI * r;
  const kick = ticks.reduce((a, k) => a + (t >= k && t < k + 0.2 ? Math.sin(((t - k) / 0.2) * Math.PI) * 0.07 : 0), 0);
  const flash = t >= done ? 1 - clamp01((t - done) / 0.3) : 0;
  sfx('pop', `${id}-in`, t, at, x);
  return (
    <g transform={`translate(${x + fo.dx} ${y + fo.dy}) scale(${q.s * (1 + kick)})`} opacity={q.o * fo.o}>
      <circle r={r * 1.5} fill={GOLD} opacity={0.18 + 0.25 * flash} filter="blur(18px)" />
      <circle r={r} fill="#1A0E3A" stroke={OUT} strokeWidth={10} />
      <circle r={r} fill="none" stroke="#4A3A12" strokeWidth={r * 0.2} />
      <circle r={r} fill="none" stroke={GOLD} strokeWidth={r * 0.2} strokeDasharray={`${C2 * (1 - used)} ${C2}`} transform="rotate(-90)" strokeLinecap="round" />
      {[0, 1, 2].map((i) => {
        const a = -Math.PI / 2 + (i / 3) * Math.PI * 2;
        return <line key={i} x1={Math.cos(a) * r * 0.78} y1={Math.sin(a) * r * 0.78} x2={Math.cos(a) * r * 1.22} y2={Math.sin(a) * r * 1.22} stroke={OUT} strokeWidth={6} />;
      })}
      <GlowText text="؟" x={0} y={r * 0.06} size={r * 1.15} tone="gold" id={`${id}-q`} />
    </g>
  );
};
/** a quiz card: pops on `at` as a «؟» back, flips on `flip` to its picture; `res` = 'right' lights gold ✔, 'wrong' gets ✖ and drops */
const QuizCard: React.FC<{t: number; at: number; flip: number; x: number; y: number; w: number; h: number; res: 'right' | 'wrong'; resAt: number; id: string; zoom?: number; children: React.ReactNode}> = ({t, at, flip, x, y, w, h, res, resAt, id, zoom = 1, children}) => {
  const q = pop(t, at);
  if (q.o <= 0) return null;
  const g = uid('c07quiz', id);
  const rv = clamp01((t - flip) / 0.3);
  const flipX = rv > 0 && rv < 1 ? Math.max(0.02, Math.abs(Math.cos(rv * Math.PI))) : 1;
  const front = rv >= 0.5;
  const right = res === 'right' && t >= resAt;
  const wrong = res === 'wrong' && t >= resAt;
  const lit = right ? ease.out(clamp01((t - resAt) / 0.25)) : 0;
  const drop = wrong ? ease.in(clamp01((t - resAt - 0.3) / 0.45)) : 0;
  const mk = t >= resAt ? pressIn((t - resAt) / 0.165) : null;
  const rim = right ? GOLD : wrong ? RED : '#8A6AE0';
  sfx('pop', `${id}-pop`, t, at, x);
  sfx('swish', `${id}-flip`, t, flip, x, 0.15);
  if (drop >= 1) return null;
  const bob = Math.sin(t * 1.2 + phaseOf(id)) * 5;
  return (
    <g transform={`translate(${x} ${y + bob + drop * 700}) rotate(${drop * (x > 1100 ? 18 : -18)}) scale(${q.s * (1 + 0.08 * lit) * zoom})`} opacity={q.o * (1 - drop)}>
      <g transform={`scale(${flipX} 1)`}>
        <rect x={-w / 2 - 20} y={-h / 2 - 20} width={w + 40} height={h + 40} rx={44} fill={right ? GOLD : VIO} opacity={0.3 + 0.3 * lit} filter="blur(22px)" />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={30} fill="#1E1048" stroke={OUT} strokeWidth={12} />
        <clipPath id={`${g}c`}><rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} rx={20} /></clipPath>
        {front ? (
          <g clipPath={`url(#${g}c)`}>
            <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#2A1866" />
            <ellipse cx={0} cy={-h * 0.1} rx={w * 0.45} ry={h * 0.4} fill={VIO} opacity={0.25} filter="blur(20px)" />
            {children}
            {wrong && <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#05010F" opacity={0.45 * clamp01((t - resAt) / 0.2)} />}
          </g>
        ) : (
          <GlowText text="؟" x={0} y={8} size={Math.min(w, h) * 0.5} tone="gold" id={`${id}-back`} />
        )}
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={30} fill="none" stroke={rim} strokeWidth={8} />
      </g>
      {mk && (
        <g transform={`translate(${w / 2 - 20} ${-h / 2 + 20}) scale(${mk.s})`} opacity={mk.o}>
          {right && <circle r={80} fill={GOLD} opacity={0.4} filter="blur(14px)" />}
          <Mark kind={right ? 'check' : 'cross'} x={0} y={0} r={50} />
        </g>
      )}
    </g>
  );
};
/** card pictures (no words), drawn around 0,0 inside a ~340×300 card */
const Bust: React.FC<{y?: number; body?: string; s?: number}> = ({y = 0, body = '#2E4A7A', s = 1}) => (
  <g transform={`translate(0 ${y}) scale(${s})`}>
    <path d="M-110 150 Q-110 50 0 50 Q110 50 110 150 Z" fill={body} stroke={OUT} strokeWidth={7} />
    <circle cx={0} cy={-6} r={54} fill="#16121F" stroke={OUT} strokeWidth={7} />
    <path d="M-40 -40 A54 54 0 0 1 30 -54" fill="none" stroke={CYANRIM} strokeWidth={5} strokeLinecap="round" />
  </g>
);
const AuraPic: React.FC<{t: number}> = ({t}) => (
  <g>
    <circle cx={0} cy={4} r={96 + 6 * Math.sin(t * 3)} fill={VIO} opacity={0.4} filter="blur(14px)" />
    <circle cx={0} cy={4} r={84 + 4 * Math.sin(t * 2.4)} fill="none" stroke="#E2C8FF" strokeWidth={5} opacity={0.8} />
    <Bust y={10} />
    <g transform={`translate(0 -98) rotate(${t * 25})`}>
      <Sparkle x={0} y={0} r={26} o={1} color="#F3E6FF" />
      <circle r={34} fill="none" stroke={VIO} strokeWidth={4} strokeDasharray="8 7" />
    </g>
    {[0, 1, 2, 3].map((i) => <Sparkle key={i} x={Math.cos(t + i * 1.6) * 120} y={10 + Math.sin(t + i * 1.6) * 60} r={8} o={0.9} color="#E2C8FF" />)}
  </g>
);
const BinoPic: React.FC<{t: number}> = ({t}) => (
  <g>
    <Bust y={20} body="#7A3A2E" />
    {[-1, 1].map((sd) => (
      <g key={sd}>
        <rect x={sd * 30 - 24} y={-14} width={48} height={60} rx={12} fill="#2A2450" stroke={OUT} strokeWidth={6} />
        <circle cx={sd * 30} cy={-20} r={28} fill="#1A1638" stroke={OUT} strokeWidth={7} />
        <circle cx={sd * 30} cy={-20} r={17} fill="#7CC4FF" opacity={0.75 + 0.2 * Math.sin(t * 4 + sd)} />
        <circle cx={sd * 30 - 6} cy={-26} r={5} fill="#FFFFFF" />
      </g>
    ))}
    <rect x={-8} y={-30} width={16} height={22} fill="#2A2450" stroke={OUT} strokeWidth={4} />
    {[-1, 0, 1].map((k) => <line key={k} x1={k * 40} y1={-60} x2={k * 90} y2={-125} stroke={GOLD} strokeWidth={6} strokeDasharray="10 9" strokeLinecap="round" opacity={0.85} />)}
  </g>
);
const MiniFire: React.FC<{t: number; x: number; y: number; s: number}> = ({t, x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-40} rx={160} ry={110} fill="#FF9A2A" opacity={0.22 + 0.05 * Math.sin(t * 9)} filter="blur(26px)" />
    {[-1, 1].map((sd) => <rect key={sd} x={-60} y={-14} width={120} height={20} rx={9} fill="#5A3420" stroke={OUT} strokeWidth={5} transform={`rotate(${sd * 14})`} />)}
    {[0, 1, 2].map((i) => {
      const fh = 70 + 18 * Math.sin(t * (9 + i) + i * 2);
      const fx = (i - 1) * 22;
      return <path key={i} d={`M${fx - 22} -6 Q${fx - 18} ${-fh * 0.6} ${fx + Math.sin(t * 7 + i) * 8} ${-fh} Q${fx + 18} ${-fh * 0.6} ${fx + 22} -6 Z`} fill={i === 1 ? '#FFD23A' : '#FF7A2A'} stroke={OUT} strokeWidth={4} />;
    })}
  </g>
);
const CavePic: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-200} y={-160} width={400} height={240} fill="#1A0A3A" />
    <circle cx={110} cy={-90} r={26} fill="#EDE2FF" stroke={OUT} strokeWidth={5} />
    <path d="M-200 70 Q-60 40 60 64 T200 60 V200 H-200 Z" fill="#140A2A" />
    {Array.from({length: 12}, (_, i) => <path key={i} d={`M${-190 + i * 34} 150 q6 -60 14 -70 q2 40 8 70 Z`} fill="#0B0618" />)}
    <MiniFire t={t} x={70} y={112} s={0.55} />
    <StoryPerson t={t} id="c07cave-card" x={-50} y={130} s={0.48} role="man" outfit="robe" body="#C08A4A" hair="long" hairColor="#2A1A12" beard="#2A1A12" rim={CYANRIM} pose="hold" prop="cane" />
  </g>
);
const EyeToYou: React.FC<{t: number}> = ({t}) => (
  <g>
    <EyeGlyph x={70} y={-40} w={150} look={-0.9} glow={VIO} />
    <ArcArrow x1={-10} y1={-40} x2={-100} y2={-6} bulge={30} p={1} w={9} />
    <YouPerson t={t} id="c07q2a" x={-110} y={135} s={0.34} flip={false} />
  </g>
);
const YouToEye: React.FC<{t: number}> = ({t}) => (
  <g>
    <YouPerson t={t} id="c07q2b" x={100} y={135} s={0.34} flip glance={1} />
    {Array.from({length: 7}, (_, i) => {
      const a = (i / 7) * Math.PI * 2 + t * 0.6;
      const r0 = 58 + 6 * Math.sin(t * 6 + i);
      return <line key={i} x1={100 + Math.cos(a) * r0} y1={24 + Math.sin(a) * r0} x2={100 + Math.cos(a) * (r0 + 26)} y2={24 + Math.sin(a) * (r0 + 26)} stroke={GOLD} strokeWidth={7} strokeLinecap="round" />;
    })}
    <ArcArrow x1={40} y1={-50} x2={-50} y2={-50} bulge={30} p={1} w={9} />
    <EyeGlyph x={-100} y={-50} w={120} look={0.9} />
  </g>
);

// S10 · 390.85 · «ليش؟» — QUIZ 1: three picture cards, the ring drains, the caveman card wins
const Q1 = [
  {x: 1620, at: T.c1, res: 'wrong' as const, pic: AuraPic},
  {x: 1215, at: T.c2, res: 'wrong' as const, pic: BinoPic},
  {x: 810, at: T.c3, res: 'right' as const, pic: CavePic},
];
export const S10: React.FC<{t: number}> = ({t}) => {
  // after the answer the camera pushes INTO the caveman card (→ the savanna)
  const push = ease.in(clamp01((t - T.ans1 - 0.1) / 0.4));
  const z = 1 + 0.9 * push;
  const tx = lerp(960, 810, push), ty = lerp(540, 590, push);
  return (
    <g>
      <NightSky t={t} id="c07s10-sky" />
      <Rays t={t} id="c07s10-rays" x={1150} y={560} tone="violet" />
      <g transform={`translate(960 540) scale(${z}) translate(${-tx} ${-ty})`}>
        {Q1.map((c, i) => {
          const P = c.pic;
          return (
            <QuizCard key={i} t={t} id={`c07q1c${i}`} at={c.at} flip={c.at + 0.22} x={c.x} y={590} w={370} h={370} res={c.res} zoom={1.08} resAt={T.ans1 + (c.res === 'wrong' ? 0.06 : 0)}>
              <P t={t} />
            </QuizCard>
          );
        })}
      </g>
      <g opacity={1 - push}>
        <RingTimer t={t} id="c07ring1" at={T.s10 + 0.02} x={1215} y={190} r={92} ticks={[T.k1, T.k2, T.k3]} done={T.ans1} />
      </g>
    </g>
  );
};

// ─────────────────────────────── S11 · 393.85 · «آلية بقاء قديمة. النظرة المباشرة ممكن تعني تهديد.» — the savanna
const SAV = {top: 1180, hunter: {x: 720, y: 2040}, eyes: {x: 1420, y: 1905}, fire: {x: 880, y: 2040}};
const CAM11: Cam = [1000, 1870, 1.25];
const Acacia: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#0D0720">
    <path d="M-8 0 L-4 -140 L-40 -190 L-30 -194 L0 -156 L24 -200 L34 -196 L8 -140 L10 0 Z" />
    <ellipse cx={-30} cy={-205} rx={110} ry={26} />
    <ellipse cx={40} cy={-214} rx={90} ry={22} />
  </g>
);
const Savanna: React.FC<{t: number}> = ({t}) => {
  const top = SAV.top;
  const eyesOpen = ease.out(clamp01((t - T.gaze) / 0.3));
  const blinkE = t > T.gaze + 1.2 && t < T.gaze + 1.32 ? 0.1 : 1;
  const shock = t >= T.threat;
  const jump = shock ? Math.sin(Math.min(1, (t - T.threat) / 0.35) * Math.PI) * 70 : 0;
  const siren = shock ? pop(t, T.threat) : {s: 0, o: 0};
  const flashR = shock ? 0.5 + 0.5 * Math.sin((t - T.threat) * 14) : 0;
  const H = SAV.hunter;
  sfx('blip', 'c07-eyes', t, T.gaze, SAV.eyes.x);
  const blade = (i: number, layer: number) => {
    const x = -260 + i * (layer ? 46 : 70) + rand(i * 3 + layer) * 30;
    const h = (layer ? 210 : 150) + rand(i + 9 * layer) * (layer ? 170 : 120);
    const base = layer ? top + 1100 : top + 860;
    const sw = Math.sin(t * 1.4 + i * 0.6) * (layer ? 16 : 10);
    return <path key={`${layer}-${i}`} d={`M${x - 12} ${base} Q${x + sw * 0.5} ${base - h * 0.5} ${x + sw} ${base - h} Q${x + 6 + sw * 0.4} ${base - h * 0.5} ${x + 14} ${base} Z`} fill={layer ? '#0B0618' : '#1A0F33'} stroke={layer ? '#05020C' : OUT} strokeWidth={3} />;
  };
  return (
    <g>
      <defs>
        <linearGradient id="c07savbg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2A0B52" />
          <stop offset="0.3" stopColor="#1A0A3A" />
          <stop offset="0.7" stopColor="#0E0624" />
          <stop offset="1" stopColor="#07030F" />
        </linearGradient>
      </defs>
      <rect x={-400} y={top - 260} width={2720} height={1500} fill="url(#c07savbg)" />
      {Array.from({length: 26}, (_, i) => <circle key={i} cx={-200 + rand(i * 7) * 2400} cy={top + 300 + rand(i * 5 + 1) * 340} r={2 + rand(i) * 3} fill="#FFFFFF" opacity={0.4 + 0.4 * Math.sin(t * 2 + i)} />)}
      <circle cx={420} cy={top + 430} r={150} fill="#F3E6FF" opacity={0.18} filter="blur(30px)" />
      <circle cx={420} cy={top + 430} r={64} fill="#EDE2FF" stroke={OUT} strokeWidth={6} />
      <circle cx={396} cy={top + 416} r={13} fill="#CFC0F0" />
      {[0, 1, 2].map((i) => <ellipse key={i} cx={300 + i * 700 + Math.sin(t * 0.3 + i) * 60} cy={top + 640 + i * 40} rx={520} ry={60} fill={VIO} opacity={0.14} filter="blur(26px)" />)}
      <Acacia x={160} y={top + 690} s={1.1} />
      <Acacia x={1700} y={top + 680} s={0.9} />
      <path d={`M-400 ${top + 700} Q200 ${top + 600} 700 ${top + 680} T1500 ${top + 650} T2400 ${top + 690} V${top + 1300} H-400 Z`} fill="#140A2A" />
      {Array.from({length: 44}, (_, i) => blade(i, 0))}
      {eyesOpen > 0 && (
        <g>
          <ellipse cx={SAV.eyes.x} cy={SAV.eyes.y} rx={140} ry={60} fill="#FFD23A" opacity={0.22 * eyesOpen} filter="blur(20px)" />
          {[-1, 1].map((sd) => (
            <g key={sd} transform={`translate(${SAV.eyes.x + sd * 60} ${SAV.eyes.y}) scale(1 ${eyesOpen * blinkE})`}>
              <path d="M-38 0 Q0 -30 38 0 Q0 30 -38 0 Z" fill="#FFD23A" stroke={OUT} strokeWidth={5} />
              <ellipse cx={0} cy={0} rx={7} ry={20} fill="#1A0A00" />
            </g>
          ))}
        </g>
      )}
      <MiniFire t={t} x={SAV.fire.x} y={SAV.fire.y} s={1} />
      <g transform={`translate(0 ${-jump})`}>
        <circle cx={H.x + 80} cy={H.y - 180} r={260} fill="#FF9A2A" opacity={0.22} filter="blur(30px)" />
        <StoryPerson t={t} id="c07hunter" x={H.x} y={H.y} s={0.95} role="man" outfit="robe" body="#C08A4A" hair="long" hairColor="#2A1A12" beard="#2A1A12" rim={CYANRIM} pose={shock ? 'shock' : 'hold'} prop={shock ? 'none' : 'cane'} />
      </g>
      {siren.o > 0 && (
        <g transform={`translate(${H.x} ${H.y - jump - 450}) scale(${siren.s})`} opacity={siren.o}>
          <circle r={170} fill={RED} opacity={0.25 + 0.3 * flashR} filter="blur(30px)" />
          <ArtIcon name="siren-light" s={160} />
        </g>
      )}
      {shock && <RevealRing t={t} at={T.threat + 0.05} x={H.x} y={H.y - jump - 450} r={140} color={RED} boom={false} />}
      {Array.from({length: 34}, (_, i) => blade(i, 1))}
    </g>
  );
};
export const S11: React.FC<{t: number}> = ({t}) => {
  const z = CAM11[2] * (1 + 0.008 * Math.max(0, t - T.s11));
  return (
    <g>
      <g transform={camT(CAM11[0], CAM11[1], z)}><Savanna t={t} /></g>
      <NPill text="آلية بقاء قديمة" x={1480} y={150} size={52} kind="white" id="c07oldmech" p={(t - T.oldMech) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── THE SCALE (S12, S13)
const SC = {x: 960, y: 300, half: 480, hang: 250};
const scaleAng = (t: number) => {
  if (t < T.slam) return Math.sin(t * 1.1) * 1.5;
  const k = clamp01((t - T.slam) / 0.18);
  let a = lerp(0, -13, ease.in(k));
  if (t > T.slam + 0.18) a = -13 + Math.sin((t - T.slam - 0.18) * 18) * 2.5 * Math.exp(-(t - T.slam - 0.18) * 6);
  if (t > T.blush) a += 1.6 * ease.inOut(clamp01((t - T.blush) / 0.5)) - 0.6 * ease.inOut(clamp01((t - T.blush - 0.5) / 0.4));
  return a;
};
const panXY = (t: number, side: -1 | 1): [number, number] => {
  const a = (scaleAng(t) * Math.PI) / 180;
  return [SC.x + side * SC.half * Math.cos(a), SC.y + side * SC.half * Math.sin(a) + SC.hang];
};
const Pan: React.FC<{x: number; y: number; children?: React.ReactNode}> = ({x, y, children}) => (
  <g>
    <path d={`M${x} ${y - SC.hang} L${x - 150} ${y} M${x} ${y - SC.hang} L${x + 150} ${y}`} stroke="#E8B830" strokeWidth={6} />
    {children}
    <path d={`M${x - 170} ${y} Q${x} ${y + 90} ${x + 170} ${y} Z`} fill="#F2B824" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
    <path d={`M${x - 120} ${y + 18} Q${x - 40} ${y + 46} ${x + 10} ${y + 44}`} fill="none" stroke="#FFF0B0" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
  </g>
);
const Bush: React.FC<{x: number; y: number; t: number; eyes: number}> = ({x, y, t, eyes}) => (
  <g>
    {[[-70, -40, 60], [0, -80, 72], [70, -40, 60], [-30, -30, 56], [40, -26, 56]].map(([dx, dy, r], i) => (
      <circle key={i} cx={x + dx} cy={y + dy} r={r} fill={i === 1 ? '#2FA65A' : '#24884A'} stroke={OUT} strokeWidth={7} />
    ))}
    <path d={`M${x - 40} ${y - 120} Q${x - 10} ${y - 138} ${x + 24} ${y - 128}`} fill="none" stroke="#8AF0A8" strokeWidth={7} strokeLinecap="round" opacity={0.7} />
    {eyes > 0 && [-1, 1].map((sd) => (
      <g key={sd} transform={`translate(${x + sd * 34} ${y - 70})`} opacity={eyes * (0.55 + 0.25 * Math.sin(t * 4))}>
        <path d="M-26 0 Q0 -20 26 0 Q0 20 -26 0 Z" fill="none" stroke="#FFFFFF" strokeWidth={5} strokeDasharray="7 6" />
        <circle r={7} fill="#FFFFFF" />
      </g>
    ))}
  </g>
);
const Weight: React.FC<{x: number; y: number; t: number; glow: number; beacon: number}> = ({x, y, t, glow, beacon}) => (
  <g>
    {glow > 0 && <circle cx={x} cy={y - 80} r={150} fill={RED} opacity={(0.25 + 0.2 * Math.sin(t * 6)) * glow} filter="blur(26px)" />}
    {beacon > 0 && [0, 1].map((k) => {
      const u = ((t * 0.9 + k * 0.5) % 1);
      return <circle key={k} cx={x} cy={y - 90} r={110 + 160 * u} fill="none" stroke={RED} strokeWidth={8 * (1 - u) + 1} opacity={beacon * (1 - u)} />;
    })}
    <path d={`M${x - 90} ${y} L${x - 64} ${y - 150} H${x + 64} L${x + 90} ${y} Z`} fill="#C8283C" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
    <path d={`M${x - 30} ${y - 150} Q${x - 30} ${y - 196} ${x} ${y - 196} Q${x + 30} ${y - 196} ${x + 30} ${y - 150}`} fill="none" stroke={OUT} strokeWidth={14} />
    <path d={`M${x} ${y - 124} L${x - 40} ${y - 50} H${x + 40} Z`} fill={GOLD} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <path d={`M${x} ${y - 104} V${y - 76}`} stroke={OUT} strokeWidth={8} strokeLinecap="round" />
    <circle cx={x} cy={y - 62} r={5} fill={OUT} />
  </g>
);
const SCALE_CAM: [number, number, number, number][] = [
  [T.s12, 960, 520, 1.0], [T.s13 - 0.01, 960, 520, 1.03],
  [T.s13, 1380, 560, 1.55], [T.chose - 0.15, 1385, 560, 1.58], [T.chose + 0.6, 1100, 500, 1.1], [T.s14, 1150, 500, 1.13],
];
const ScaleStage: React.FC<{t: number}> = ({t}) => {
  const cam = camKeys(t, SCALE_CAM);
  const a = scaleAng(t);
  const [lx, ly] = panXY(t, -1);
  const [rx, ry] = panXY(t, 1);
  const hunterQ = t < T.s12 ? {s: 1, o: 1} : pop(t, T.s12 - 0.3);
  const eyesX = moveTo(t, T.miss, lx + 150, lx - 150, 0.9);
  const eyesO = t >= T.miss ? clamp01((t - T.miss) / 0.15) * (1 - clamp01((t - T.miss - 0.95) / 0.2)) : 0;
  const [wx, wy] = t < T.slam ? move(t, T.slam - 0.45, [lx, ly - 700], [lx, ly - 8], 0.45, ease.in) : [lx, ly - 8];
  const bushQ = pop(t, T.imagine);
  const tinyQ = pop(t, T.blush);
  const tagSw = t >= T.cheap ? Math.sin((t - T.cheap) * 7) * 16 * Math.exp(-(t - T.cheap) * 2.2) : 0;
  const tagQ = pop(t, T.cheap);
  const chk = t >= T.illus ? pressIn((t - T.illus) / 0.165) : null;
  const lampOn = ease.out(clamp01((t - T.illus - 0.1) / 0.25));
  const arrowP = clamp01((t - T.chose - 0.1) / 0.75);
  const s12pills = 1 - clamp01((t - T.s13 + 0.05) / 0.3);
  const beacon = clamp01((t - T.beacon) / 0.2);
  sfx('swish', 'c07-eyesslip', t, T.miss, lx);
  sfx('pop', 'c07-bush', t, T.imagine, rx);
  sfx('pop', 'c07-tiny', t, T.blush, rx);
  sfx('swish', 'c07-garrow', t, T.chose + 0.1, 960, 0.3);
  return (
    <g>
      <g transform={`translate(${-(cam[0] - 960) * 0.2} 0)`}><MindWorld t={t} id="c07mind12" tone="violet" calm={0.7} /></g>
      <g transform={camT(cam[0], cam[1], cam[2])}>
        <ellipse cx={SC.x} cy={930} rx={300} ry={36} fill={VIO} opacity={0.4} filter="blur(16px)" />
        <path d={`M${SC.x - 180} 930 Q${SC.x} 880 ${SC.x + 180} 930 Z`} fill="#D99A10" stroke={OUT} strokeWidth={9} />
        <rect x={SC.x - 22} y={SC.y} width={44} height={610} fill="#E8B830" stroke={OUT} strokeWidth={9} />
        <rect x={SC.x - 12} y={SC.y + 20} width={10} height={570} fill="#FFF0B0" opacity={0.6} />
        <g transform={`rotate(${a} ${SC.x} ${SC.y})`}>
          <rect x={SC.x - SC.half - 20} y={SC.y - 18} width={SC.half * 2 + 40} height={36} rx={18} fill="#F2B824" stroke={OUT} strokeWidth={9} />
          <path d={`M${SC.x - SC.half} ${SC.y - 6} H${SC.x + SC.half}`} stroke="#FFF0B0" strokeWidth={7} strokeLinecap="round" opacity={0.6} />
        </g>
        <circle cx={SC.x} cy={SC.y} r={40} fill="#F2B824" stroke={OUT} strokeWidth={9} />
        <circle cx={SC.x} cy={SC.y} r={14} fill="#7A4A00" />
        {/* LEFT pan: a real threat slips past a dozing hunter, the red weight slams */}
        <Pan x={lx} y={ly}>
          {hunterQ.o > 0 && (
            <g transform={`translate(${lx - 40} ${ly - 6}) scale(${hunterQ.s}) translate(${-(lx - 40)} ${-(ly - 6)})`} opacity={hunterQ.o * (t >= T.slam ? 1 - clamp01((t - T.slam) / 0.1) : 1)}>
              <StoryPerson t={t} id="c07doze" x={lx - 40} y={ly - 6} s={0.36} role="man" outfit="robe" body="#7A5A3A" hair="long" rim={CYANRIM} pose="idle" />
            </g>
          )}
          {eyesO > 0 && [-1, 1].map((sd) => (
            <g key={sd} transform={`translate(${eyesX + sd * 24} ${ly - 90})`} opacity={eyesO}>
              <path d="M-17 0 Q0 -14 17 0 Q0 14 -17 0 Z" fill="#FFD23A" stroke={OUT} strokeWidth={4} />
              <ellipse rx={3} ry={9} fill="#1A0A00" />
            </g>
          ))}
          {t >= T.slam - 0.45 && <Weight x={wx} y={wy} t={t} glow={t >= T.slam ? 1 : 0} beacon={beacon} />}
        </Pan>
        {t >= T.slam && <RevealRing t={t} at={T.slam} x={lx} y={ly - 90} r={170} color={RED} boom={false} />}
        {/* RIGHT pan: a harmless bush with ghost eyes; later tiny you, embarrassed */}
        <Pan x={rx} y={ry}>
          {bushQ.o > 0 && (
            <g transform={`translate(${rx + 40} ${ry - 4}) scale(${bushQ.s}) translate(${-(rx + 40)} ${-(ry - 4)})`} opacity={bushQ.o}>
              <Bush x={rx + 40} y={ry - 4} t={t} eyes={clamp01((t - T.imagine - 0.2) / 0.3)} />
            </g>
          )}
          {tinyQ.o > 0 && (
            <g transform={`translate(${rx - 80} ${ry - 4}) scale(${tinyQ.s}) translate(${-(rx - 80)} ${-(ry - 4)})`} opacity={tinyQ.o}>
              <circle cx={rx - 80} cy={ry - 125} r={44} fill={PINK} opacity={0.45 + 0.1 * Math.sin(t * 5)} filter="blur(12px)" />
              <YouPerson t={t} id="c07tiny" x={rx - 80} y={ry - 4} s={0.36} facepalm />
            </g>
          )}
          {tagQ.o > 0 && (
            <g transform={`translate(${rx + 20} ${ry - 300}) rotate(${tagSw})`}>
              <path d="M0 -80 V-10" stroke="#FFF0B0" strokeWidth={5} />
              <PriceTag text="الأرخص" x={0} y={40} size={60} color={GOLD} p={(t - T.cheap) / 0.3} />
            </g>
          )}
        </Pan>
        {chk && (
          <g transform={`translate(${rx - 210} ${ry - 330}) scale(${chk.s})`} opacity={chk.o}>
            <circle r={70} fill={GOLD} opacity={0.35} filter="blur(14px)" />
            <Mark kind="check" x={0} y={0} r={58} />
          </g>
        )}
        {lampOn > 0 && <g opacity={lampOn}><Lamp x={rx + 360} y={ry - 110} on={lampOn} kind="you" t={t} /></g>}
        <ArcArrow x1={lx} y1={ly - 360} x2={rx - 20} y2={ry - 330} bulge={180} p={arrowP} o={1 - clamp01((t - T.cheap - 0.3) / 0.3)} />
        <g opacity={s12pills}>
          <NPill text="تهديد حقيقي" x={lx} y={ly + 140} size={52} kind="red" id="c07real" p={(t - T.slam - 0.05) / 0.3} />
          <NPill text="تهديد مو موجود" x={rx} y={ry + 140} size={52} kind="white" id="c07fake" p={(t - T.notThere) / 0.3} />
        </g>
      </g>
      <g opacity={1 - clamp01((t - T.chose + 0.1) / 0.25)}>
        <NPill text="تنحرج شوي" x={1240} y={900} size={56} kind="white" id="c07blush" p={(t - T.blush - 0.1) / 0.3} />
      </g>
    </g>
  );
};
// S12 · 397.00 · «لو فوّت تهديد حقيقي… بس لو تخيلت تهديد مو موجود…»
export const S12: React.FC<{t: number}> = ({t}) => <ScaleStage t={t} />;
// S13 · 401.75 · «بس تنحرج شوي. فمخك اختار الخيار الأرخص: يتوهم.»
export const S13: React.FC<{t: number}> = ({t}) => <ScaleStage t={t} />;

// ─────────────────────────────── S14 · 405.65 · QUIZ 2 «طيب وليش لما ألتفت ألقاه فعلاً يطالعني؟»
const FREEZE = T.bang + 0.7; // the mall frozen at S3's moment
const CAM3END = camKeys(FREEZE, CAM3);
const PauseBadge: React.FC<{t: number; at: number}> = ({t, at}) => {
  const q = pop(t, at);
  if (q.o <= 0) return null;
  const off = (t * 220) % 24;
  return (
    <g>
      <g opacity={0.12 * q.o}>{Array.from({length: 48}, (_, i) => <rect key={i} x={0} y={i * 24 - off} width={1920} height={6} fill="#FFFFFF" />)}</g>
      <g transform={`translate(1770 140) scale(${q.s})`} opacity={q.o * (0.75 + 0.25 * Math.sin(t * 4))}>
        <circle r={60} fill="#120828" stroke={OUT} strokeWidth={8} />
        <circle r={60} fill="none" stroke={GOLD} strokeWidth={5} />
        <rect x={-22} y={-26} width={14} height={52} rx={5} fill="#FFFFFF" />
        <rect x={8} y={-26} width={14} height={52} rx={5} fill="#FFFFFF" />
      </g>
    </g>
  );
};
export const S14: React.FC<{t: number}> = ({t}) => {
  const [hx, hy] = youHead(FREEZE, YOU.x1, 'c07you');
  const [sx, sy] = toScreen(CAM3END, hx, hy);
  const P = {at: T.s14, dur: 0.9, x: sx, y: sy, r: 78 * YOU.s * CAM3END[2], reverse: true};
  const inPortal = t < T.s14 + 0.9;
  const qQ = pop(t, T.q2);
  sfx('pop', 'c07-q2', t, T.q2, sx);
  return (
    <g>
      <g transform={inPortal ? portalT(t, P) : undefined}>
        <MallTurned tt={FREEZE} />
        <rect x={-200} y={-200} width={2320} height={1480} fill="#05010F" opacity={0.3} />
      </g>
      <PauseBadge t={t} at={T.s14 + 0.4} />
      {qQ.o > 0 && <g transform={`translate(${sx} ${sy - 260}) scale(${qQ.s})`} opacity={qQ.o}><GlowText text="؟" x={0} y={0} size={140} tone="gold" id="c07q2mark" /></g>}
      <QuizCard t={t} id="c07q2a" at={T.cards2} flip={T.cards2 + 0.22} x={1560} y={480} w={420} h={360} res="wrong" zoom={1.05} resAt={T.ans2 + 0.06}>
        <EyeToYou t={t} />
      </QuizCard>
      <QuizCard t={t} id="c07q2b" at={T.cards2 + 0.15} flip={T.cards2 + 0.37} x={1080} y={480} w={420} h={360} res="right" zoom={1.05} resAt={T.ans2}>
        <YouToEye t={t} />
      </QuizCard>
      <RingTimer t={t} id="c07ring2" at={T.cards2 + 0.1} x={1320} y={150} r={80} ticks={[T.j1, T.j2, T.j3]} done={T.ans2} />
      {inPortal && (
        <HeadPortal t={t} id="c07portal14" {...P} rim={VIO}>
          <ScaleStage t={t} />
        </HeadPortal>
      )}
    </g>
  );
};

// ─────────────────────────────── S15 · 410.15 · «لأنك انت التفتّ. الحركة المفاجئة تجذب عين أي أحد حولك»
const turnAtOf = (i: number) => T.heads + i * 0.3;
// which way each shopper faces to look at YOU (YOU stands at x 1150)
const lookAtYou = (i: number) => SHOP[i].x > YOU.x1;
export const S15: React.FC<{t: number}> = ({t}) => {
  const cam: Cam = [moveTo(t, T.s15, 1150, 1180, 3.5), 600, moveTo(t, T.s15, 1.15, 1.2, 3.5)];
  const id = 'c07you15';
  const glance = ease.out(clamp01((t - T.swap - 0.05) / 0.16));
  const [hx, hy] = youHead(t, YOU.x1, id);
  const manFlip = t >= T.snap;
  const kMan = turnScale(t, T.snap);
  const shop = (i: number): ShopState => (t >= turnAtOf(i) ? {flip: lookAtYou(i), at: turnAtOf(i)} : {flip: !lookAtYou(i)});
  SHOP.forEach((_, i) => sfx('tick', `c07-turn${i}`, t, turnAtOf(i), SHOP[i].x));
  sfx('whoosh', 'c07-swap', t, T.swap, 960);
  return (
    <g>
      <MallWorld t={t} id="c07m" cam={cam} shop={shop} man={{flip: true, hide: true}}>
        <SpeedBurst t={t} at={T.swap + 0.05} x={hx} y={hy + 40} r={150} dur={1.1} />
        <YouShopper t={t} id={id} x={YOU.x1} glance={glance} />
        {SHOP.map((_, i) => {
          const [sx, sy] = shopHead(i);
          return <GazeLine key={i} x1={sx} y1={sy} x2={hx} y2={hy} p={clamp01((t - turnAtOf(i) - 0.1) / 0.35)} w={6} />;
        })}
      </MallWorld>
      {/* the man, close in the foreground (over his shoulder) */}
      <g transform={`translate(1640 1100) scale(${kMan} 1) translate(-1640 -1100)`}>
        <StoryPerson t={t} id="c07manbig" x={1640} y={1560} s={2.4} role="man" hat="cap" body="#2E4A7A" rim={CYANRIM} flip={manFlip} />
      </g>
      {manFlip && <SpeedBurst t={t} at={T.snap} x={1640} y={760} r={210} dur={0.6} c="#FFFFFF" />}
    </g>
  );
};

// ─────────────────────────────── S16–S17 · the wide mall: it was because you moved… and then, nobody looks
const CAM16: [number, number, number, number][] = [
  [T.s16, 1365, 620, 1.35], [T.s17, 1365, 615, 1.37], [T.s17 + 1.2, 1350, 520, 1.12], [T.s18, 1345, 515, 1.14],
];
const WideMall: React.FC<{t: number}> = ({t}) => {
  const cam = camKeys(t, CAM16);
  const id = 'c07you16';
  const x = YOU.x1;
  const [hx, hy] = youHead(t, x, id);
  const [mx, my] = manHead();
  const linesO = 1 - clamp01((t - T.fade) / 0.4);
  const awayAt = (i: number) => T.away + i * 0.1;
  const shop = (i: number): ShopState => {
    if (t >= awayAt(i)) return {flip: !lookAtYou(i), at: awayAt(i), pose: i === 1 || i === 3 ? 'hold' : 'idle', prop: i === 1 || i === 3 ? 'phone' : undefined};
    return {flip: lookAtYou(i)};
  };
  const manAway = t >= awayAt(SHOP.length);
  const arrowP = clamp01((t - T.arrow) / 0.6);
  const pulse = t >= T.pulse ? 1 + 0.25 * Math.sin(clamp01((t - T.pulse) / 0.5) * Math.PI) : 1;
  const revP = clamp01((t - T.reverse + 0.15) / 0.4);
  const xQ = t >= T.reverse + 0.2 ? pressIn((t - T.reverse - 0.2) / 0.165) : null;
  const eyeQ = pop(t, T.away - 0.2);
  const eyeX = t >= T.away + 0.15 ? pressIn((t - T.away - 0.15) / 0.165) : null;
  const heads: [number, number][] = [...SHOP.map((_, i) => shopHead(i)), [mx, my], [hx, hy]];
  const bubAt = (i: number) => (i === heads.length - 1 ? T.mine : T.bubbles + i * 0.14);
  heads.forEach((h, i) => sfx('pop', `c07-bub${i}`, t, bubAt(i), h[0]));
  sfx('swish', 'c07-arrow', t, T.arrow, 1200, 0.3);
  return (
    <MallWorld t={t} id="c07m" cam={cam} shop={shop} man={{flip: !manAway, at: manAway ? awayAt(SHOP.length) : undefined}}>
      <YouShopper t={t} id={id} x={x} glance={1 - ease.inOut(clamp01((t - T.s17) / 0.8))} />
      {SHOP.map((_, i) => {
        const [sx, sy] = shopHead(i);
        return <GazeLine key={i} x1={sx} y1={sy} x2={hx} y2={hy} p={1} o={linesO} w={6} />;
      })}
      <GazeLine x1={mx} y1={my} x2={hx} y2={hy} p={1} o={linesO} w={6} />
      {/* cause → effect, and not the other way round */}
      <g transform={`translate(${(hx + mx) / 2} ${hy - 160}) scale(${pulse}) translate(${-(hx + mx) / 2} ${-(hy - 160)})`}>
        <ArcArrow x1={hx + 30} y1={hy - 140} x2={mx - 10} y2={my - 90} bulge={170} p={arrowP} o={linesO} w={14} />
      </g>
      <ArcArrow x1={mx - 30} y1={my + 70} x2={hx + 110} y2={hy + 150} bulge={-90} p={revP} c="#E8E4F4" w={10} o={linesO * (t > T.reverse + 0.9 ? 0.55 : 1)} />
      {xQ && <g transform={`translate(${(mx + hx) / 2 + 40} ${(my + hy) / 2 + 170}) scale(${xQ.s})`} opacity={xQ.o * linesO}><Mark kind="cross" x={0} y={0} r={56} /></g>}
      {eyeQ.o > 0 && (
        <g transform={`translate(${hx} ${hy - 190}) scale(${eyeQ.s})`} opacity={eyeQ.o * (1 - clamp01((t - T.mine + 0.35) / 0.25))}>
          <ArtIcon name="giant-eye" s={130} />
          {eyeX && <g transform={`scale(${eyeX.s})`} opacity={eyeX.o}><Mark kind="cross" x={50} y={30} r={36} /></g>}
        </g>
      )}
      {/* every head: a thought bubble with an eye looking back at its own owner */}
      {heads.map(([bx, by], i) => {
        const q = pop(t, bubAt(i));
        if (q.o <= 0) return null;
        const isYou = i === heads.length - 1;
        const r = isYou ? 78 : 62;
        const cy = by - 90 - r * 1.4;
        return (
          <g key={i} transform={`translate(${bx} ${cy}) scale(${q.s})`} opacity={q.o}>
            <circle cx={-r * 0.35} cy={r * 1.15} r={r * 0.16} fill="#3A1E6E" stroke={VIO} strokeWidth={4} />
            <circle cx={-r * 0.15} cy={r * 1.45} r={r * 0.1} fill="#3A1E6E" stroke={VIO} strokeWidth={3} />
            <circle r={r + 14} fill={VIO} opacity={0.3} filter="blur(10px)" />
            <circle r={r} fill="#3A1E6E" stroke={OUT} strokeWidth={6} />
            <circle r={r} fill="none" stroke={isYou ? GOLD : VIO} strokeWidth={5} />
            <EyeGlyph x={0} y={-r * 0.2} w={r * 1.2} look={0} />
            <path d={`M${r * 0.5} ${r * 0.1} Q${r * 0.55} ${r * 0.7} 0 ${r * 0.72}`} fill="none" stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
            <path d={`M${-r * 0.04} ${r * 0.72} l${r * 0.2} ${-r * 0.16} M${-r * 0.04} ${r * 0.72} l${r * 0.2} ${r * 0.14}`} stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
          </g>
        );
      })}
    </MallWorld>
  );
};
// S16 · 414.25 · «فهو طالعك لأنك تحركت، مو العكس.»
export const S16: React.FC<{t: number}> = ({t}) => <WideMall t={t} />;
// S17 · 417.10 · «والحقيقة القاسية؟ الناس ما يطالعونك… كل واحد منهم مشغول إنه يحس إن الناس تطالعه هو.»
export const S17: React.FC<{t: number}> = ({t}) => <WideMall t={t} />;

// ─────────────────────────────── S18 · 422.30 · back to the board — the eye snaps into socket 6, «خلل؟»
export const S18: React.FC<{t: number}> = ({t}) => <BoardStage t={t} id="c07b18" board={BOARD} />;
