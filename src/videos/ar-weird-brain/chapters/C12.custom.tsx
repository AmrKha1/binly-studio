// Custom shots for C12 «السؤال الخطير» — THE ENDING (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}>
// returning the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins and pins the host).
// S1–S7 are ONE continuous board camera (BOARD_CAM): a cut between them is invisible — every board shot draws the same
// world at the same time. S8 follows the string down to «you», S9 the tease box, S10 the comment panel, S11 the board
// glowing its truths, S12 the CTA (the last shot, holds the 5 s tail).
import React from 'react';
import {clamp01, ease, flyOut, lerp, phaseOf, popRef, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, GridFloor, NPill, NightSky, RevealRing, Sparkle, WordPop, textWidth} from '../../../kit/night';
import type {PopWord} from '../../../kit/night';
import {Bokeh, Flash, Rays} from '../../../kit/night-fx';
import {StoryPerson} from '../../../kit/night-worlds';
import {FlyingBills, MysteryBox} from '../../../kit/night-props';
import {CtaBoard} from '../../../kit/night-cta';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {ArtIcon, BrainBoard, YouPerson, socketXY} from '../shared';
import type {BoardItem, BrainBoardProps} from '../shared';
import boardJson from '../../../../videos/ar-weird-brain/board.json';

const BOARD0 = boardJson as unknown as Omit<BrainBoardProps, 't' | 'id'>;
// socket 10 (the call of the void) never got a red tag in C11 (noTag): for the ending it wears one too, already hanging
// long before this chapter starts, so ALL TEN tags glitch and flip together (its flip = flipAt[9]).
const ITEMS: BoardItem[] = BOARD0.items.map((it) => (it.n === 10 ? {...it, tagAt: 735} : it));
const BOARD = {...BOARD0, items: ITEMS} as Omit<BrainBoardProps, 't' | 'id'>;
const FLIP = (BOARD0.flipAt ?? []) as number[];

const T = {
  open: 741.44, // «عشرة أشياء يسويها مخك فيك»
  w1: 741.4, // «عشرة»
  w2: 742.0, // «أشياء»
  w3: 742.7, // «يسويها»
  w4: 743.25, // «مخك»
  s2: 743.96, // «ينسّيك»
  forget: 743.85, // «ينسّيك» — sockets 1–2 flare
  fool: 744.8, // «ويوهمك» — sockets 5–6 flare
  buzz: 745.9, // «ويخترع لك اهتزازات» — socket 4 buzzes
  s3: 747.6, // «ويعرض لك أفلام إحراج»
  tv: 747.7, // the TV pops out of socket 9
  am2: 749.6, // «الساعة 2 الفجر»
  s4: 750.54, // «بس لو لاحظت…» (near-silence)
  glitch: 750.6, // all tags glitch together
  wala: 751.45, // «ولا»
  wahda: 751.75, // «وحدة»
  minha: 752.4, // «منها»
  khalal: 752.62, // «خلل»
  khalalIn: 752.66, // «خلل» spoken 752.72 — pops red with a glitch
  strike: 752.98, // the gold strike, as the cascade runs
  thesisOut: 754.4, // the line leaves for the two answers
  ayy: 770.82, // «أي واحد من العشرة» — the chips light one by one
  happened: 772.08, // «صار لك»
  flip0: 752.72, // the cascade starts (board.json flipAt)
  flip9: 754.07, // the last tag flips
  s5: 753.08, // «كلها مخك»
  warm: 753.3, // «مخك» — the brain warms gold
  protect: 754.55, // «يحميك»
  save: 755.25, // «يوفر طاقته»
  s6: 756.24, // «بس هنا السؤال الخطير»
  q1: 756.4, // «السؤال»
  q2: 756.95, // «الخطير»
  fooled: 758.15, // «ينخدع بهالسهولة»
  s7: 759.5, // «تتوقع»
  strings: 759.4, // board stringsAt
  tilt: 760.8, // «يستغل»
  towers: 761.85, // «شركات»
  money: 762.75, // «ملايين»
  puppeteers: 763.7, // «علماء نفس»
  s8: 764.52, // «بس عشان تلعب»
  tug: 765.2, // «تلعب»
  wallet: 766.45, // «وتخليك تصرف»
  cash: 767.3, // «فلوس أكثر»
  s9: 768.06, // «وهذا موضوع الفيديو الجاي»
  next: 768.8, // «الفيديو الجاي»
  s10: 769.56, // «اكتب لي في التعليقات»
  comments: 770.1, // «التعليقات»
  ten: 771.6, // «من العشرة»
  today: 772.5, // «اليوم أو أمس»
  more: 774.45, // «أكثر من واحد»
  s11: 775.38, // «وإلى هنا يخلص مقطعنا»
  nerves: 776.3, // «مقطعنا»
  s12: 776.86, // «إذا عجبك المقطع»
  cta: 776.9, // CtaBoard rises
  like: 778.56, // «اللايك» (778.66)
  sub: 779.02, // «واشترك» (779.12)
  bell: 779.5, // «القناة» (779.58)
  bye1: 781.15, // «في»
  bye2: 781.38, // «أمان»
  bye3: 781.68, // «الله»
};

const OUT = '#14101C';
const GOLD = '#FCC018';
const RED = '#E23A4E';
const GREEN = '#2BD17E';
const BRAIN = {x: 960, y: 470};
const SHIELDS = ITEMS.filter((it) => it.tag === 'shield').map((it) => it.n);
const BATTERIES = ITEMS.filter((it) => it.tag !== 'shield').map((it) => it.n);
const sock = (n: number) => socketXY(n, BOARD);

// ─────────────────────────────── local helpers
/** WordPop centred on cx (Arabic: right edge from the real word widths + WordPop's own gaps) — as in C03 */
const Centered: React.FC<{t: number; id: string; words: PopWord[]; y: number; size: number; cx?: number}> = ({t, id, words, y, size, cx = 960}) => {
  const ws = words.map((w) => textWidth(w.w, size));
  let total = 0;
  ws.forEach((w, i) => { total += w + (i < ws.length - 1 ? Math.max(size * 0.2, 0.085 * (w + ws[i + 1])) : 0); });
  return <WordPop t={t} id={id} words={words} y={y} size={size} right={cx + total / 2} />;
};
const p3 = (t: number, at: number) => (t - at) / 0.3;

/** camera keys [time, cx, cy, zoom]: eased in-and-out between consecutive keys, held before the first / after the last */
type CK = [number, number, number, number];
const camAtK = (t: number, K: CK[]): [number, number, number] => {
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
const camStr = (c: [number, number, number], rot = 0) => `translate(960 540) rotate(${rot.toFixed(3)}) scale(${c[2].toFixed(4)}) translate(${(-c[0]).toFixed(1)} ${(-c[1]).toFixed(1)})`;
/** screen horizon for a camera: the sky is drawn on the screen (infinitely far), the floor in the world */
const horizonOf = (c: [number, number, number]) => (836 - c[1]) * c[2] + 540;

// the hop targets (socket centres pulled a little toward the brain)
const mid = (a: number, b: number, k = 0.22): [number, number] => {
  const [ax, ay] = sock(a), [bx, by] = sock(b);
  return [lerp((ax + bx) / 2, BRAIN.x, k), lerp((ay + by) / 2, BRAIN.y, k)];
};
const H12 = mid(1, 2), H56 = mid(5, 6, 0.1), H4 = mid(4, 4, 0.15);

/** ONE camera for the whole board run S1–S7 (741.44–764.52) */
const BOARD_CAM: CK[] = [
  [741.0, 960, 540, 1.0],
  [743.75, 960, 535, 1.02],
  [744.35, H12[0], H12[1], 1.3], // «ينسّيك» → sockets 1–2
  [744.68, H12[0], H12[1] + 4, 1.31],
  [745.3, H56[0], H56[1] + 170, 1.18], // «ويوهمك» → sockets 5–6 (lower + wider: the recap pill under the brain stays whole)
  [745.74, H56[0], H56[1] + 172, 1.19],
  [746.34, H4[0], H4[1] + 150, 1.2], // «اهتزازات» → socket 4
  [747.3, H4[0] - 6, H4[1] + 100, 1.3],
  [748.05, 640, 420, 1.6], // «أفلام إحراج» → socket 9
  [750.54, 632, 416, 1.63],
  [751.45, 960, 545, 1.0], // near-silence: the WHOLE board
  [753.08, 960, 540, 1.02],
  [756.24, 960, 505, 1.15], // the flips land, push toward the brain
  [757.2, 960, 560, 1.3], // «السؤال الخطير» — push in on the brain alone
  [759.2, 960, 565, 1.34],
  [760.05, 960, 430, 1.1], // the strings: room for the cross above the brain
  [763.5, 960, 420, 1.12],
  [764.25, 960, 372, 1.12], // «علماء نفس» — tilt up to the puppeteers
  [765.0, 960, 368, 1.13],
];

/** where the 10 mini tags hang (BrainBoard's own formula) */
const tagPos = (n: number) => {
  const [sx, sy] = sock(n), R = 58;
  const side = Math.cos(Math.atan2(sy - (BRAIN.y + 70), sx - BRAIN.x)) >= 0 ? 1 : -1;
  return {x: sx + side * R * 0.2, y: sy + R * 1.05, rot: side * -8};
};

/** the board world: screen sky (its horizon follows the camera) + world floor/board under the camera, with layers */
const BoardWorld: React.FC<{
  t: number; id: string; cam: [number, number, number]; rot?: number; board?: Partial<BrainBoardProps>;
  back?: React.ReactNode; front?: React.ReactNode; dim?: number; screen?: React.ReactNode; under?: React.ReactNode;
}> = ({t, id, cam, rot = 0, board, back, front, dim = 0, screen, under}) => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1480} fill="#0F062B" />
    <NightSky t={t} id={`${id}-sky`} horizonY={Math.max(300, horizonOf(cam))} />
    {under}
    <g transform={camStr(cam, rot)}>
      {back}
      <GridFloor id={`${id}-floor`} t={t} wide />
      <BrainBoard {...({...BOARD, ...board, t, id: 'c12board'} as BrainBoardProps)} />
      {dim > 0 && <rect x={-3000} y={-2000} width={8000} height={5000} fill="#06031A" opacity={dim} />}
      {front}
    </g>
    {screen}
  </g>
);

// ─────────────────────────────── board overlays (world coordinates)
/** a socket flares: a ring bursts out + a glow (and a pop) */
const Flare: React.FC<{t: number; n: number; at: number; color?: string}> = ({t, n, at, color}) => {
  const e = t - at;
  const [sx, sy] = sock(n);
  cueSfx('pop', `c12-flare-${n}-${at}`, e >= 0 && e < 0.2, sx, {at, hit: 0.1});
  if (e < 0 || e > 0.9) return null;
  const k = ease.out(clamp01(e / 0.8)), c = color ?? ITEMS[n - 1]?.tone ?? GOLD;
  return (
    <g>
      <circle cx={sx} cy={sy} r={80} fill={c} opacity={0.45 * (1 - k)} style={{filter: 'blur(18px)'}} />
      <circle cx={sx} cy={sy} r={62 + 70 * k} fill="none" stroke={c} strokeWidth={12 * (1 - k) + 2} opacity={1 - k} />
      <Sparkle x={sx + 62} y={sy - 52} r={22 * (1 - k * 0.5)} o={1 - k} color="#FFF4C8" />
    </g>
  );
};

/** socket 4's phone buzzes: the icon re-drawn on top, shaking, with vibration arcs */
const PhoneBuzz: React.FC<{t: number; at: number}> = ({t, at}) => {
  const e = t - at;
  if (e < -0.05 || e > 1.0) return null;
  const [sx, sy] = sock(4);
  const amp = e < 0 ? 0 : (1 - clamp01(e / 1.0)) * 7;
  const dx = Math.sin(e * 95) * amp, rot = Math.sin(e * 80) * amp * 0.9;
  const arcs = clamp01(e / 0.08) * (1 - clamp01((e - 0.75) / 0.25));
  const icon = ITEMS[3].icon;
  return (
    <g>
      <circle cx={sx} cy={sy} r={56} fill="#221650" />
      <circle cx={sx} cy={sy} r={56} fill="#5AA8FF" opacity={0.22} />
      <g transform={`translate(${sx + dx} ${sy}) rotate(${rot})`}><ArtIcon icon={icon} s={90} /></g>
      {[1, -1].map((sd) => [0, 1].map((j) => (
        <path key={`${sd}${j}`} d={`M${sx + sd * (78 + j * 22)} ${sy - 30 - j * 8} Q${sx + sd * (92 + j * 26)} ${sy} ${sx + sd * (78 + j * 22)} ${sy + 30 + j * 8}`}
          fill="none" stroke="#7FD8FF" strokeWidth={7} strokeLinecap="round" opacity={arcs * (0.9 - j * 0.3) * (0.6 + 0.4 * Math.sin(e * 40 + j))} />
      )))}
    </g>
  );
};

/** all ten red tags glitch at once (RGB split + slices) — the case against your brain */
const TagGlitch: React.FC<{t: number; at: number}> = ({t, at}) => {
  const e = t - at;
  if (e < 0 || e > 0.42) return null;
  const fr = Math.floor(e * 30);
  return (
    <g>
      {ITEMS.map((it) => {
        const p = tagPos(it.n);
        const on = rand(fr * 13 + it.n * 7) > 0.28;
        if (!on) return null;
        const j = (rand(fr * 5 + it.n) - 0.5) * 16;
        return (
          <g key={it.n} transform={`translate(${p.x} ${p.y}) rotate(${p.rot})`}>
            <rect x={-76 + j - 9} y={-30} width={150} height={60} rx={10} fill="#FF2E4A" opacity={0.5} />
            <rect x={-76 - j + 9} y={-30} width={150} height={60} rx={10} fill="#3FE0FF" opacity={0.42} />
            <rect x={-90} y={-8 + (rand(fr + it.n * 3) - 0.5) * 40} width={180} height={7} fill="#FFFFFF" opacity={0.85} />
            <rect x={-70 + j} y={14 + (rand(fr * 2 + it.n) - 0.5) * 20} width={120} height={5} fill="#FF2E4A" opacity={0.9} />
          </g>
        );
      })}
    </g>
  );
};

/** the truths answer together: shields pulse gold (yhmeek) / batteries charge green (ywaffer) */
const TruthPulse: React.FC<{t: number; at: number; ns: number[]; color: string; charge?: boolean}> = ({t, at, ns, color, charge}) => {
  const e = t - at;
  if (e < 0 || e > 1.4) return null;
  const k = ease.out(clamp01(e / 0.9)), o = 1 - clamp01((e - 0.6) / 0.8);
  return (
    <g>
      {ns.map((n) => {
        const p = tagPos(n);
        return (
          <g key={n} transform={`translate(${p.x} ${p.y})`}>
            <ellipse rx={95} ry={52} fill={color} opacity={0.4 * o} style={{filter: 'blur(14px)'}} />
            <ellipse rx={80 + 50 * k} ry={38 + 26 * k} fill="none" stroke={color} strokeWidth={9 * (1 - k) + 2} opacity={o} />
            {charge && (
              <g transform="translate(0 -62)" opacity={o}>
                <rect x={-34} y={-14} width={68} height={28} rx={7} fill="#0E0828" stroke={OUT} strokeWidth={4} />
                <rect x={-30} y={-10} width={60 * ease.out(clamp01(e / 0.6))} height={20} rx={4} fill={color} />
                <rect x={34} y={-6} width={7} height={12} rx={2} fill={OUT} />
              </g>
            )}
            <Sparkle x={70} y={-40} r={18 * o} o={o} color="#FFF4C8" />
          </g>
        );
      })}
    </g>
  );
};

/** the nerve lines' last glow (same curve as the board's nerves) */
const NerveGlow: React.FC<{t: number; at: number}> = ({t, at}) => {
  const e = t - at;
  if (e < 0 || e > 1.3) return null;
  const o = Math.sin(Math.PI * clamp01(e / 1.3));
  const h = 400, w = h * 1.3;
  return (
    <g>
      {ITEMS.map((it) => {
        const [sx, sy] = sock(it.n);
        const a = Math.atan2(sy - BRAIN.y, sx - BRAIN.x);
        const ex = BRAIN.x + Math.cos(a) * w * 0.4, ey = BRAIN.y + Math.sin(a) * h * 0.4;
        const mx = (sx + ex) / 2, my = (sy + ey) / 2 - 40;
        const u = ease.inOut(clamp01(e / 0.9));
        const px = (1 - u) * (1 - u) * ex + 2 * u * (1 - u) * mx + u * u * sx, py = (1 - u) * (1 - u) * ey + 2 * u * (1 - u) * my + u * u * sy;
        const c = it.tag === 'shield' ? GOLD : GREEN;
        return (
          <g key={it.n}>
            <path d={`M${ex} ${ey} Q${mx} ${my} ${sx} ${sy}`} fill="none" stroke={c} strokeWidth={16} opacity={0.35 * o} style={{filter: 'blur(8px)'}} />
            <path d={`M${ex} ${ey} Q${mx} ${my} ${sx} ${sy}`} fill="none" stroke="#FFF4C8" strokeWidth={5} opacity={0.8 * o} />
            <circle cx={px} cy={py} r={9} fill="#FFFFFF" opacity={o} />
          </g>
        );
      })}
    </g>
  );
};

/** cold glass office towers behind the stage (no logos, no letters): red-violet windows, rise with `grow` */
const TOWERS: {x: number; w: number; h: number; seed: number}[] = [
  {x: 250, w: 150, h: 560, seed: 1}, {x: 450, w: 170, h: 700, seed: 2}, {x: 1470, w: 180, h: 740, seed: 3}, {x: 1690, w: 150, h: 540, seed: 4},
];
const Towers: React.FC<{t: number; grow: number}> = ({t, grow}) => {
  if (grow <= 0) return null;
  return (
    <g>
      {TOWERS.map((tw, i) => {
        const g = ease.out(clamp01(grow * 1.15 - i * 0.05));
        const h = tw.h * g, top = 836 - h, L = tw.x - tw.w / 2;
        const cols = 4, rows = Math.floor(h / 46);
        return (
          <g key={i} opacity={clamp01(g * 3)}>
            <rect x={L - 10} y={top - 10} width={tw.w + 20} height={h + 10} fill="#B0306A" opacity={0.16} style={{filter: 'blur(12px)'}} />
            <rect x={L} y={top} width={tw.w} height={h} fill="#1A1638" stroke={OUT} strokeWidth={6} />
            <rect x={L} y={top} width={tw.w * 0.32} height={h} fill="#262150" />
            <rect x={L - 6} y={top - 14} width={tw.w + 12} height={16} fill="#2A2456" stroke={OUT} strokeWidth={5} />
            {Array.from({length: rows * cols}, (_, k) => {
              const r = Math.floor(k / cols), c = k % cols;
              const lit = rand(k * 3 + tw.seed * 101) > 0.45;
              const blink = 0.55 + 0.45 * Math.sin(t * (0.8 + rand(k + tw.seed) * 1.4) + k);
              return <rect key={k} x={L + 14 + c * ((tw.w - 28) / cols)} y={top + 22 + r * 46} width={(tw.w - 28) / cols - 10} height={26} rx={3}
                fill={lit ? '#D8407A' : '#2E2A60'} opacity={lit ? 0.55 * blink : 0.8} />;
            })}
          </g>
        );
      })}
    </g>
  );
};

/** the two puppeteers looming behind the board, holding the control bar (red rims; lower bodies fade into the dark) */
const Puppeteers: React.FC<{t: number; at: number}> = ({t, at}) => {
  if (t < at - 0.05) return null;
  const g = uid('c12pup', 'm');
  const rise = moveTo(t, at, 110, 0, 0.55, ease.out);
  const o = ease.out(clamp01((t - at) / 0.35));
  return (
    <g opacity={o}>
      <defs>
        <linearGradient id={`${g}f`} gradientUnits="userSpaceOnUse" x1="0" y1="60" x2="0" y2="300">
          <stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#000000" />
        </linearGradient>
        <mask id={`${g}m`} maskUnits="userSpaceOnUse" x={-500} y={-600} width={3000} height={1400}>
          <rect x={-500} y={-600} width={3000} height={1400} fill={`url(#${g}f)`} />
        </mask>
      </defs>
      <g mask={`url(#${g}m)`} transform={`translate(0 ${rise})`}>
        <rect x={420} y={-160} width={1080} height={420} fill="#E23A4E" opacity={0.12} style={{filter: 'blur(40px)'}} />
        <StoryPerson t={t} id="c12boss" x={600} y={295} s={1.05} outfit="suit" tieColor={RED} rim={RED} hair="short" pose="point" body="#2A2E44" />
        <StoryPerson t={t} id="c12sci" x={1320} y={295} s={1.05} outfit="labcoat" glasses rim={RED} hair="short" pose="point" flip />
      </g>
    </g>
  );
};

// ─────────────────────────────── S1 · 741.44 · THE RECAP — the whole board, every socket pulses 1 → 10
export const S1: React.FC<{t: number}> = ({t}) => {
  const fo = flyOut(t, 743.82, 0, 1);
  return (
    <BoardWorld t={t} id="c12s1" cam={camAtK(t, BOARD_CAM)}
      screen={
        <g transform={`translate(${fo.dx} ${fo.dy})`} opacity={fo.o}>
          <Centered t={t} id="c12t1" y={940} size={120}
            words={[{w: 'عشرة', at: T.w1, tone: 'gold'}, {w: 'أشياء', at: T.w2}, {w: 'يسويها', at: T.w3}, {w: 'مخك', at: T.w4}]} />
        </g>
      } />
  );
};

// ─────────────────────────────── S2 · 743.96 · the camera hops on the verbs: forget (1–2) · fool (5–6) · buzz (4)
export const S2: React.FC<{t: number}> = ({t}) => (
  <BoardWorld t={t} id="c12s2" cam={camAtK(t, BOARD_CAM)}
    front={
      <g>
        <Flare t={t} n={1} at={T.forget} />
        <Flare t={t} n={2} at={T.forget + 0.08} />
        <Flare t={t} n={5} at={T.fool} />
        <Flare t={t} n={6} at={T.fool + 0.08} />
        <Flare t={t} n={4} at={T.buzz} color="#5AA8FF" />
        <PhoneBuzz t={t} at={T.buzz} />
      </g>
    } />
);

// ─────────────────────────────── S3 · 747.60 · socket 9: the 2 AM documentary plays on a little old TV
const TV = {h: 275, at: [700, 405] as [number, number]};
/** the tiny cashier moment inside the TV screen (local box w × h, centre 0,0), red-tinted */
const TinyCashier: React.FC<{t: number; w: number; h: number; g: string}> = ({t, w, h, g}) => {
  const wave = Math.floor((t - T.tv) / 0.36) % 2 === 0 ? 'up' : 'idle';
  return (
    <g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#8A2A40" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h * 0.55} fill="#B04A60" />
      <g transform={`translate(${-w * 0.24} ${h * 0.5})`}>
        <StoryPerson t={t} id={`${g}cash`} x={0} y={30} s={0.28} hat="cap" outfit="vest" rim="#FF9AA8" body="#8A2A3A" flip />
      </g>
      <rect x={-w / 2} y={h * 0.18} width={w * 0.5} height={h * 0.4} fill="#6A2232" stroke={OUT} strokeWidth={3} />
      <g transform={`translate(${w * 0.22} ${h * 0.5})`}>
        <YouPerson t={t} id={`${g}you`} x={0} y={32} s={0.27} poses={[[T.tv - 1, 'idle'], [T.tv + 0.2, wave]]} />
      </g>
      {/* scanlines + red grade */}
      {Array.from({length: 9}, (_, i) => <rect key={i} x={-w / 2} y={-h / 2 + i * (h / 9) + ((t * 40) % (h / 9))} width={w} height={2.2} fill="#000000" opacity={0.15} />)}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#FF3B55" opacity={0.12} />
    </g>
  );
};
const RetroTV: React.FC<{t: number}> = ({t}) => {
  const e = t - T.tv;
  if (e < 0) return null;
  const [s9x, s9y] = sock(9);
  const [x, y] = move(t, T.tv, [s9x, s9y], TV.at, 0.5, ease.out);
  const q = popRef(clamp01(e / 0.45));
  const sc = lerp(0.2, 1, ease.out(clamp01(e / 0.45))) * q.s;
  cueSfx('pop', 'c12-tv', e < 0.2, 640, {at: T.tv, hit: 0.15});
  const h = TV.h, w = h * 0.914, g = uid('c12tv', 'a');
  const sx0 = -w / 2 + 0.315 * w, sx1 = -w / 2 + 0.76 * w, sy0 = -h / 2 + 0.39 * h, sy1 = -h / 2 + 0.835 * h;
  const sw = sx1 - sx0, sh = sy1 - sy0, scx = (sx0 + sx1) / 2, scy = (sy0 + sy1) / 2;
  const on = clamp01((e - 0.35) / 0.25);
  return (
    <g transform={`translate(${x} ${y}) scale(${sc})`} opacity={q.o}>
      <defs><clipPath id={`${g}c`}><rect x={sx0} y={sy0} width={sw} height={sh} rx={sw * 0.08} /></clipPath></defs>
      <ellipse cx={0} cy={10} rx={w * 0.7} ry={h * 0.6} fill="#FF3B55" opacity={0.22 * on} style={{filter: 'blur(30px)'}} />
      <ArtIcon name="retro-tv" s={h} />
      <g clipPath={`url(#${g}c)`} opacity={on}>
        <g transform={`translate(${scx} ${scy})`}><TinyCashier t={t} w={sw} h={sh} g={g} /></g>
      </g>
      {on > 0 && on < 1 && <rect x={sx0} y={scy - 3} width={sw} height={6} fill="#FFFFFF" opacity={1 - on} />}
    </g>
  );
};
export const S3: React.FC<{t: number}> = ({t}) => (
  <BoardWorld t={t} id="c12s3" cam={camAtK(t, BOARD_CAM)}
    front={<RetroTV t={t} />}
    screen={<NPill text="الساعة 2 الفجر" x={1080} y={790} size={48} kind="red" id="c12am2" p={p3(t, T.am2)} />} />
);

// ─────────────────────────────── S4 · 750.54 · THE FLIP — near-silence, the tags glitch, «ولا وحدة منها خلل», cascade
const NF = {y: 935, size: 130, cx: 960, words: ['ولا', 'وحدة', 'منها', 'خلل']};
const nfLayout = () => {
  const ws = NF.words.map((w) => textWidth(w, NF.size));
  const gaps = ws.slice(0, -1).map((w, i) => Math.max(NF.size * 0.2, 0.085 * (w + ws[i + 1])));
  const total = ws.reduce((a, b) => a + b, 0) + gaps.reduce((a, b) => a + b, 0);
  const right = NF.cx + total / 2, left = NF.cx - total / 2;
  return {right, kx: left + ws[3] / 2, kw: ws[3]};
};
/** «ولا وحدة منها خلل» — «خلل» lands red with a glitch, then a gold strike slashes through it as the tags flip */
const NoFault: React.FC<{t: number; out?: number}> = ({t, out}) => {
  const fo = flyOut(t, out, 0, 1);
  const L = nfLayout();
  const e = t - T.khalalIn;
  const q = popRef(clamp01(e / 0.3));
  const gl = e >= 0 && e < 0.3 ? Math.floor(e * 30) : -1;
  const jx = gl >= 0 ? (rand(gl * 7 + 3) - 0.5) * 26 : 0;
  const st = ease.out(clamp01((t - T.strike) / 0.22));
  cueSfx('glitch', 'c12-khalal', e >= 0 && e < 0.2, L.kx, {at: T.khalalIn, hit: 0.05});
  cueSfx('swish', 'c12-strike', t >= T.strike && t < T.strike + 0.2, L.kx, {at: T.strike, hit: 0.1});
  const x0 = L.kx + L.kw / 2 + 4, x1 = L.kx - L.kw / 2 - 26;
  return (
    <g transform={`translate(${fo.dx} ${fo.dy})`} opacity={fo.o}>
      <WordPop t={t} id="c12t4" words={[{w: 'ولا', at: T.wala, tone: 'gold'}, {w: 'وحدة', at: T.wahda}, {w: 'منها', at: T.minha}]} y={NF.y} size={NF.size} right={L.right} />
      {e >= 0 && (
        <g transform={`translate(${L.kx} ${NF.y}) scale(${q.s})`} opacity={q.o}>
          {gl >= 0 && <g opacity={0.7} transform={`translate(${jx} 0)`}><GlowText text="خلل" x={0} y={0} size={NF.size} tone="cyan" id="c12kc" /></g>}
          {gl >= 0 && <g opacity={0.7} transform={`translate(${-jx} 0)`}><GlowText text="خلل" x={0} y={0} size={NF.size} tone="red" id="c12kr" /></g>}
          <GlowText text="خلل" x={gl >= 0 && gl % 3 === 1 ? jx * 0.5 : 0} y={0} size={NF.size} tone="red" id="c12k" />
        </g>
      )}
      {st > 0 && (
        <g>
          <line x1={x0} y1={NF.y + 18} x2={lerp(x0, x1, st)} y2={NF.y - 18 * (2 * st - 1)} stroke={GOLD} strokeWidth={30} strokeLinecap="round" opacity={0.35} style={{filter: 'blur(8px)'}} />
          <line x1={x0} y1={NF.y + 18} x2={lerp(x0, x1, st)} y2={NF.y - 18 * (2 * st - 1)} stroke={OUT} strokeWidth={22} strokeLinecap="round" />
          <line x1={x0} y1={NF.y + 18} x2={lerp(x0, x1, st)} y2={NF.y - 18 * (2 * st - 1)} stroke={GOLD} strokeWidth={13} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};
export const S4: React.FC<{t: number}> = ({t}) => {
  // the light dips a little for the silence, then comes back as the tags flip
  const dim = 0.28 * clamp01((t - T.s4) / 0.4) * (1 - clamp01((t - T.flip0) / 0.8));
  return <BoardWorld t={t} id="c12s4" cam={camAtK(t, BOARD_CAM)} dim={dim} front={<TagGlitch t={t} at={T.glitch} />} screen={<NoFault t={t} />} />;
};

// ─────────────────────────────── S5 · 753.08 · the cascade lands, the brain warms gold: «يحميك» · «يوفر طاقته»
const WarmBack: React.FC<{t: number; warm: number; red?: number}> = ({t, warm, red = 0}) => (
  <g>
    {warm > 0 && <g opacity={warm}><Rays t={t} id="c12rays-g" x={BRAIN.x} y={BRAIN.y} tone="gold" /></g>}
    {red > 0 && <g opacity={red}><Rays t={t} id="c12rays-r" x={BRAIN.x} y={BRAIN.y} tone="red" /></g>}
    {warm > 0 && <ellipse cx={BRAIN.x} cy={BRAIN.y} rx={560} ry={420} fill={GOLD} opacity={0.22 * warm} style={{filter: 'blur(60px)'}} />}
  </g>
);
/** a BIG answer: the art (glowing) + a 110 px word beside it, popping on its spoken word, flying out before «السؤال» */
const Answer: React.FC<{t: number; at: number; x: number; art: string; ar: number; text: string; tone: 'gold' | 'green'; glow: string; id: string}> = ({t, at, x, art, ar, text, tone, glow, id}) => {
  const e = t - at;
  if (e < 0) return null;
  const q = popRef(clamp01(e / 0.3)), fo = flyOut(t, 756.05, 0, 1);
  const size = 110, tw = textWidth(text, size), ih = 190, iw = ih * ar;
  const w = iw + 30 + tw;
  // Arabic reading order: the icon on the right, the word to its left
  const ix = x + w / 2 - iw / 2, txx = x - w / 2 + tw / 2, y = 860;
  const fl = Math.sin(t * 2.2 + phaseOf(id)) * 5;
  cueSfx('pop', `c12-ans-${id}`, e < 0.2, x, {at, hit: 0.125});
  return (
    <g transform={`translate(${fo.dx} ${fo.dy})`} opacity={fo.o * q.o}>
      <g transform={`translate(${x} ${y}) scale(${q.s}) translate(${-x} ${-y})`}>
        <ellipse cx={ix} cy={y - 10} rx={iw * 0.9} ry={ih * 0.62} fill={glow} opacity={0.4} style={{filter: 'blur(26px)'}} />
        <g transform={`translate(${ix} ${y - 10 + fl})`}><ArtIcon name={art} s={ih} /></g>
        <Sparkle x={ix + iw * 0.45} y={y - ih * 0.45 + fl} r={18 + 8 * Math.sin(t * 3 + phaseOf(id))} o={0.9} color="#FFF4C8" />
        <GlowText text={text} x={txx} y={y} size={size} tone={tone} id={`${id}-t`} />
      </g>
    </g>
  );
};
export const S5: React.FC<{t: number}> = ({t}) => {
  const warm = ease.out(clamp01((t - T.warm) / 0.7));
  return (
    <BoardWorld t={t} id="c12s5" cam={camAtK(t, BOARD_CAM)}
      back={<WarmBack t={t} warm={warm} />}
      front={
        <g>
          <RevealRing t={t} at={T.flip9 + 0.08} x={BRAIN.x} y={BRAIN.y} r={330} tail />
          <TruthPulse t={t} at={T.protect - 0.05} ns={SHIELDS} color={GOLD} />
          <TruthPulse t={t} at={T.save - 0.05} ns={BATTERIES} color={GREEN} charge />
        </g>
      }
      screen={
        <g>
          <Flash t={t} at={T.flip9 + 0.05} strength={0.22} color="#FFE7A0" />
          <NoFault t={t} out={T.thesisOut} />
          <Answer t={t} at={T.protect - 0.12} x={560} art="golden-shield" ar={0.858} text="يحميك" tone="gold" glow={GOLD} id="c12protect" />
          <Answer t={t} at={T.save - 0.12} x={1240} art="green-battery" ar={0.568} text="يوفر طاقته" tone="green" glow={GREEN} id="c12save" />
        </g>
      } />
  );
};

// ─────────────────────────────── S6 · 756.24 · THE TURN — the warm light drains, «السؤال الخطير», the brain wobbles
const Doubt: React.FC<{t: number; at: number}> = ({t, at}) => {
  const e = t - at;
  if (e < 0) return null;
  // the brain's glow flickers gold ↔ red twice; a small grey «؟» bobs over it
  const fl = e < 1.3 ? Math.sin(e * Math.PI * 3.1) : 0;
  const q = popRef(clamp01(e / 0.3));
  return (
    <g>
      <ellipse cx={BRAIN.x} cy={BRAIN.y} rx={330} ry={250} fill={fl >= 0 ? RED : GOLD} opacity={0.35 * Math.abs(fl)} style={{filter: 'blur(40px)'}} />
      <g transform={`translate(${BRAIN.x + 330} ${BRAIN.y - 120 + Math.sin(e * 3.2) * 10}) scale(${q.s})`} opacity={q.o}>
        <GlowText text="؟" x={0} y={0} size={130} tone="grey" id="c12q" />
      </g>
    </g>
  );
};
const wobble = (t: number) => {
  const e = t - T.fooled;
  if (e < 0 || e > 1.8) return 0;
  return Math.sin(e * 5.4) * 2.2 * Math.sin(Math.PI * clamp01(e / 1.8));
};
export const S6: React.FC<{t: number}> = ({t}) => {
  const drain = ease.inOut(clamp01((t - T.s6) / 0.9));
  return (
    <BoardWorld t={t} id="c12s6" cam={camAtK(t, BOARD_CAM)} rot={wobble(t)} dim={0.42 * drain}
      back={<WarmBack t={t} warm={1 - drain} red={0.55 * drain} />}
      front={<Doubt t={t} at={T.fooled} />}
      screen={<Centered t={t} id="c12t6" y={935} size={130} words={[{w: 'السؤال', at: T.q1}, {w: 'الخطير', at: T.q2, tone: 'red'}]} />} />
  );
};

// ─────────────────────────────── S7 · 759.50 · THE PUPPET STRINGS — towers, millions, the puppeteers
const Money: React.FC<{t: number; at: number}> = ({t, at}) => {
  const e = t - at;
  if (e < 0) return null;
  const g = ease.out(clamp01(e / 0.5));
  return (
    <g>
      <g transform={`translate(1290 ${836 - 105 + (1 - g) * 120})`} opacity={clamp01(e / 0.2)}>
        <ellipse cx={0} cy={100} rx={170} ry={24} fill="#000000" opacity={0.4} />
        <ellipse cx={0} cy={0} rx={200} ry={130} fill={GOLD} opacity={0.22} style={{filter: 'blur(26px)'}} />
        <ArtIcon name="money-pile" s={300} />
        {[0, 1, 2].map((i) => {
          const tw = Math.max(0, Math.sin(t * 3 + i * 2.1));
          return <Sparkle key={i} x={-90 + i * 90} y={-60 + (i % 2) * 40} r={6 + 16 * tw} o={tw} color="#FFF4C8" />;
        })}
      </g>
      <g transform={`translate(640 ${836 - 70 + (1 - ease.out(clamp01((e - 0.15) / 0.5))) * 110})`} opacity={clamp01((e - 0.15) / 0.2)}>
        <ellipse cx={0} cy={66} rx={120} ry={18} fill="#000000" opacity={0.4} />
        <ArtIcon name="gold-coins" s={200} />
        <Sparkle x={40} y={-30} r={6 + 14 * Math.max(0, Math.sin(t * 2.6 + 1))} o={Math.max(0, Math.sin(t * 2.6 + 1))} color="#FFF4C8" />
      </g>
    </g>
  );
};
const PuppetBack: React.FC<{t: number}> = ({t}) => (
  <g>
    <g opacity={0.6}><Rays t={t} id="c12rays-p" x={BRAIN.x} y={BRAIN.y - 300} tone="red" /></g>
    <Towers t={t} grow={clamp01((t - T.towers) / 0.7)} />
    <Puppeteers t={t} at={T.puppeteers} />
  </g>
);
export const S7: React.FC<{t: number}> = ({t}) => (
  <BoardWorld t={t} id="c12s7" cam={camAtK(t, BOARD_CAM)} dim={lerp(0.42, 0.16, ease.inOut(clamp01((t - T.strings) / 0.8)))}
    back={<PuppetBack t={t} />}
    front={<Money t={t} at={T.money} />} />
);

// ─────────────────────────────── S8 · 764.52 · down a string to YOUR wrist: the tug, the wallet, the bills
const YOU = {x: 900, y: 1010, s: 1.27};
const youHandLocal = (pose: string): [number, number] => (pose === 'up' ? [130, -360] : pose === 'hold' ? [42, -150] : [88, -90]);
const youHand = (t: number): [number, number] => {
  const keys: [number, string][] = [[0, 'idle'], [T.tug, 'up'], [T.wallet, 'hold']];
  let i = 0;
  keys.forEach((k, j) => { if (t >= k[0]) i = j; });
  const A = youHandLocal(keys[i][1]), B = youHandLocal(i > 0 ? keys[i - 1][1] : keys[0][1]);
  const k = ease.inOut(clamp01((t - keys[i][0]) / 0.22));
  return [YOU.x + lerp(B[0], A[0], k) * YOU.s, YOU.y + lerp(B[1], A[1], k) * YOU.s];
};
const S8_CAM: CK[] = [[764.4, 960, 368, 1.13], [765.15, 960, 545, 1.0], [768.2, 960, 540, 1.03]];
export const S8: React.FC<{t: number}> = ({t}) => {
  const cam = camAtK(t, S8_CAM);
  const [hx, hy] = youHand(t);
  // the string from the cross's lower end (BrainBoard: cross centre 960, 65; lower end + 0.32·300)
  const tug = t >= T.tug ? Math.exp(-(t - T.tug) * 4) * Math.sin((t - T.tug) * 18) * 12 : 0;
  const ax = 960, ay = 65 + 96 + tug;
  const pd = ease.out(clamp01((t - (T.s8 - 0.3)) / 0.6));
  const ex = lerp(ax, hx, pd), ey = lerp(ay, hy, pd);
  const pose = t >= T.wallet ? 'hold' : t >= T.tug ? 'up' : 'idle';
  return (
    <BoardWorld t={t} id="c12s8" cam={cam} dim={0.32}
      back={<g><Towers t={t} grow={1} /><Puppeteers t={t} at={-10} /></g>}
      front={
        <g>
          <Money t={t} at={-10} />
          <ellipse cx={YOU.x} cy={YOU.y + 4} rx={150} ry={24} fill="#000000" opacity={0.45} />
          <YouPerson t={t} id="c12you" x={YOU.x} y={YOU.y} s={YOU.s} pose={pose} poses={[[0, 'idle'], [T.tug, 'up'], [T.wallet, 'hold']]} prop={t >= T.wallet ? 'money' : undefined} />
          <line x1={ax} y1={ay} x2={ex} y2={ey} stroke="#FFD75A" strokeWidth={12} opacity={0.3} style={{filter: 'blur(5px)'}} />
          <line x1={ax} y1={ay} x2={ex} y2={ey} stroke="#FFE7A0" strokeWidth={4} />
          {pd >= 1 && <circle cx={hx} cy={hy} r={10} fill="none" stroke={GOLD} strokeWidth={5} />}
          {pd >= 1 && <Sparkle x={lerp(ax, hx, (t * 0.7) % 1)} y={lerp(ay, hy, (t * 0.7) % 1)} r={13} o={Math.sin(Math.PI * ((t * 0.7) % 1))} color="#FFF4C8" />}
          <FlyingBills t={t} at={T.cash} x={hx} y={hy - 20} n={14} spread={560} dur={2.4} w={90} />
        </g>
      }
      screen={<NPill text="فلوس أكثر" x={1300} y={620} size={52} kind="red" id="c12more" p={p3(t, T.cash)} />} />
  );
};

// ─────────────────────────────── S9 · 768.06 · THE TEASE — the gold «؟» box drops, the cross glows behind it
export const S9: React.FC<{t: number}> = ({t}) => {
  const land = T.s9 + 0.36;
  const fall = ease.in(clamp01((t - T.s9) / 0.36));
  const by = lerp(260, 600, fall);
  const sq = t >= land ? 1 - 0.12 * Math.sin(Math.PI * clamp01((t - land) / 0.26)) : 1;
  cueSfx('thump', 'c12-box-land', t >= land && t < land + 0.2, 960, {at: land, hit: 0.02});
  const crossO = 0.55 * ease.out(clamp01((t - T.s9 - 0.2) / 0.6));
  return (
    <g>
      <NightSky t={t} id="c12s9sky" />
      <g opacity={0.8}><Rays t={t} id="c12rays9" x={960} y={330} tone="dark" /></g>
      <GridFloor id="c12s9floor" t={t} />
      <Bokeh t={t} n={14} color="#FFC928" seed={12} />
      {/* the puppet-cross silhouette, glowing faintly behind the box */}
      <g transform="translate(960 300)" opacity={crossO}>
        <ellipse rx={230} ry={230} fill={GOLD} opacity={0.25} style={{filter: 'blur(40px)'}} />
        <g style={{filter: 'brightness(0.35) saturate(0.6)'}}><ArtIcon name="puppet-cross" s={420} /></g>
      </g>
      <ellipse cx={960} cy={735} rx={170 * (0.5 + 0.5 * fall)} ry={26} fill="#000000" opacity={0.45 * fall} />
      <g transform={`translate(960 ${by + 130}) scale(${2 - sq} ${sq}) translate(0 -130)`}>
        <MysteryBox t={t} at={T.s9} x={0} y={0} size={260} id="c12box" float={false} />
      </g>
      <NPill text="الفيديو الجاي" x={960} y={880} size={52} kind="white" id="c12next" p={p3(t, T.next)} />
    </g>
  );
};

// ─────────────────────────────── S10 · 769.56 · THE COMMENT PROMPT — a comment box, the 10 chips, your answer
const PANEL = {x: 900, y: 370, w: 1100, h: 380};
const SLOTS = [1180, 1035, 890, 745];
const PICKS: {n: number; at: number}[] = [{n: 4, at: T.happened}, {n: 2, at: T.happened + 0.3}, {n: 1, at: T.more}, {n: 3, at: T.more + 0.25}];
const chipX = (n: number) => 850 + (5.5 - n) * 138;
const CHIP_Y = 790;
const CommentPanel: React.FC<{t: number}> = ({t}) => {
  const at = T.s10 - 0.04;
  const q = popRef(clamp01((t - at) / 0.3));
  const L = PANEL.x - PANEL.w / 2, Tp = PANEL.y - PANEL.h / 2;
  const filled = PICKS.filter((p) => t >= p.at + 0.5).length;
  const curX = SLOTS[Math.min(3, filled)] + (filled >= 4 ? -100 : 50);
  const blink = Math.floor((t - at) / 0.45) % 2 === 0 ? 1 : 0.15;
  const g = uid('c12pan', 'a');
  return (
    <g transform={`translate(${PANEL.x} ${PANEL.y}) scale(${q.s}) translate(${-PANEL.x} ${-PANEL.y})`} opacity={q.o}>
      <defs>
        <linearGradient id={`${g}b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A1E66" /><stop offset="1" stopColor="#140C38" /></linearGradient>
      </defs>
      <rect x={L - 10} y={Tp - 10} width={PANEL.w + 20} height={PANEL.h + 20} rx={50} fill={GOLD} opacity={0.3} style={{filter: 'blur(22px)'}} />
      <rect x={L} y={Tp} width={PANEL.w} height={PANEL.h} rx={44} fill={`url(#${g}b)`} stroke={OUT} strokeWidth={8} />
      <rect x={L + 4} y={Tp + 4} width={PANEL.w - 8} height={PANEL.h - 8} rx={40} fill="none" stroke={GOLD} strokeWidth={4} opacity={0.8} />
      <path d={`M${L + 60} ${Tp + 30} H${L + PANEL.w * 0.55}`} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.25} />
      {/* the input field */}
      <rect x={L + 50} y={PANEL.y - 40} width={PANEL.w - 230} height={150} rx={75} fill="#0B0726" stroke="#5A4AA8" strokeWidth={5} />
      <rect x={curX - 4} y={PANEL.y - 2} width={8} height={74} rx={4} fill="#FFFFFF" opacity={blink} />
      {/* faceless avatar (gold rim) on the start side */}
      <g transform={`translate(${L + PANEL.w - 95} ${PANEL.y + 35})`}>
        <circle r={62} fill="#2A2E5A" stroke={OUT} strokeWidth={6} />
        <clipPath id={`${g}av`}><circle r={58} /></clipPath>
        <g clipPath={`url(#${g}av)`}>
          <circle cx={0} cy={-12} r={24} fill="#16121F" />
          <ellipse cx={0} cy={48} rx={42} ry={32} fill="#1B7F8C" />
        </g>
        <circle r={62} fill="none" stroke={GOLD} strokeWidth={6} />
      </g>
    </g>
  );
};
const Chip: React.FC<{n: number; s?: number; lit?: number}> = ({n, s = 1, lit = 0}) => {
  const it = ITEMS[n - 1];
  return (
    <g transform={`scale(${s * 1.25})`}>
      {lit > 0 && <circle r={70} fill={GOLD} opacity={0.5 * lit} style={{filter: 'blur(14px)'}} />}
      <circle r={52} fill={lit > 0.5 ? GOLD : '#8A6A1A'} stroke={OUT} strokeWidth={6} />
      <circle r={44} fill="#1E1650" />
      <circle r={44} fill={it.tone ?? GOLD} opacity={0.2 + 0.25 * lit} />
      <ArtIcon icon={it.icon} s={72} />
      <path d="M-28 -22 A34 34 0 0 1 -6 -38" fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.5} />
    </g>
  );
};
export const S10: React.FC<{t: number}> = ({t}) => (
  <g>
    <NightSky t={t} id="c12s10sky" />
    <g opacity={0.55}><Rays t={t} id="c12rays10" x={860} y={420} tone="violet" /></g>
    <GridFloor id="c12s10floor" t={t} />
    <Bokeh t={t} n={16} color="#B27CFF" seed={10} />
    <rect x={chipX(10) - 90} y={CHIP_Y + 40} width={chipX(1) - chipX(10) + 180} height={26} rx={13} fill="#B27CFF" opacity={0.25} style={{filter: 'blur(10px)'}} />
    <CommentPanel t={t} />
    <NPill text="التعليقات" x={PANEL.x} y={PANEL.y - PANEL.h / 2} size={48} kind="gold" id="c12com" p={p3(t, T.comments)} />
    {ITEMS.map((it, i) => {
      const n = it.n, pop = T.s10 + 0.25 + (n - 1) * 0.06;
      const q = popRef(clamp01((t - pop) / 0.3));
      if (q.o <= 0) return null;
      if (n % 3 === 1) cueSfx('tick', `c12-chip-${n}`, t >= pop && t < pop + 0.15, chipX(n), {at: pop, hit: 0.1});
      const pk = PICKS.findIndex((p) => p.n === n);
      const sweepAt = T.ayy + (n - 1) * 0.07, sw = t - sweepAt;
      let x = chipX(n), y = CHIP_Y, sc = q.s * (sw >= 0 && sw < 0.35 ? 1 + 0.12 * Math.sin((Math.PI * sw) / 0.35) : 1), lit = sw >= 0 && sw < 0.5 ? Math.sin((Math.PI * sw) / 0.5) * 0.8 : 0;
      if (n % 2 === 1) cueSfx('tick', `c12-sweep-${n}`, sw >= 0 && sw < 0.15, x, {at: sweepAt, hit: 0.05});
      if (pk >= 0) {
        const P = PICKS[pk];
        lit = Math.max(lit, clamp01((t - P.at) / 0.15));
        [x, y] = move(t, P.at + 0.2, [chipX(n), CHIP_Y], [SLOTS[pk], PANEL.y + 35], 0.45);
        sc = q.s * lerp(1, 0.95, clamp01((t - P.at - 0.2) / 0.45));
        cueSfx('pop', `c12-pick-${n}`, t >= P.at && t < P.at + 0.2, x, {at: P.at, hit: 0.05});
      }
      void i;
      return <g key={n} transform={`translate(${x} ${y})`} opacity={q.o}><Chip n={n} s={sc} lit={lit} /></g>;
    })}
  </g>
);

// ─────────────────────────────── S11 · 775.38 · SIGN-OFF — the board glows its truths, the nerves glow one last time
const S11_CAM: CK[] = [[775.2, 960, 590, 0.84], [777.2, 960, 600, 0.8]];
export const S11: React.FC<{t: number}> = ({t}) => (
  <BoardWorld t={t} id="c12s11" cam={camAtK(t, S11_CAM)} board={{stringsAt: undefined}}
    under={<g opacity={0.9}><Rays t={t} id="c12rays11" x={960} y={430} tone="dark" /></g>}
    back={
      <g>
        <ellipse cx={BRAIN.x} cy={BRAIN.y} rx={620} ry={460} fill={GOLD} opacity={0.14} style={{filter: 'blur(60px)'}} />
      </g>
    }
    front={<NerveGlow t={t} at={T.nerves} />}
    screen={<Bokeh t={t} n={18} color="#FFC928" seed={11} />} />
);

// ─────────────────────────────── S12 · 776.86 · the CTA (like + subscribe) + «في أمان الله» — holds the 5 s tail
const CTA_X = 900;
export const S12: React.FC<{t: number}> = ({t}) => (
  <g>
    <NightSky t={t} id="c12s12sky" />
    <GridFloor id="c12s12floor" t={t} />
    <Bokeh t={t} n={14} color="#FFC928" seed={14} />
    <CtaBoard t={t} at={T.cta} like={T.like} sub={T.sub} bell={T.bell} x={CTA_X} id="c12cta" />
    <Centered t={t} id="c12bye" y={160} size={120} cx={CTA_X}
      words={[{w: 'في', at: T.bye1, tone: 'gold'}, {w: 'أمان', at: T.bye2, tone: 'gold'}, {w: 'الله', at: T.bye3, tone: 'gold'}]} />
  </g>
);
