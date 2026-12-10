// Custom shots for C12 «السؤال الخطير» — THE SHORT ENDING (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}>
// returning the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins and pins the host).
// S1–S7 are ONE continuous board camera (BOARD_CAM): a cut between them only changes the framing. S8 follows a gold string
// down to YOU in the mall, S9 the tease box, S10 the comment box, S11 the board glowing its truths (the strings lift away),
// S12 the CTA in the LEFT half (the right half stays free for YouTube's end screen) — holds the 12 s tail.
// Adapted from ar-weird-brain v1 C12 (reviewed + fixed), re-timed to the v2 voice.
import React from 'react';
import {clamp01, ease, flyOut, lerp, phaseOf, popRef, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, GridFloor, NPill, NightSky, RevealRing, Sparkle, WordPop, textWidth} from '../../../kit/night';
import type {PopWord} from '../../../kit/night';
import {Bokeh, Flash, Mark, Rays} from '../../../kit/night-fx';
import {StoryPerson} from '../../../kit/night-worlds';
import {FlyingBills, MysteryBox} from '../../../kit/night-props';
import {Spotlight} from '../../../kit/night-story';
import {CtaBoard} from '../../../kit/night-cta';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {ArtIcon, BrainBoard, YouPerson, socketXY} from '../shared';
import type {BoardItem, BrainBoardProps} from '../shared';
import boardJson from '../../../../videos/ar-weird-brain-v2/board.json';

const BOARD = boardJson as unknown as Omit<BrainBoardProps, 't' | 'id'>;
const ITEMS: BoardItem[] = BOARD.items;
const TAGGED = ITEMS.filter((it) => (it.tagAt ?? 0) > 0).map((it) => it.n); // 1–9 (socket 10 = the gold heart, no tag)

const T = {
  open: 737.8, // «عشرة أشياء يسويها مخك فيك»
  w1: 737.8, // «عشرة»
  recap: 738.3, // board recapAt: every socket pulses 1 → 10
  w2: 739.06, // «أشياء»
  w3: 739.46, // «يسويها»
  w4: 740.08, // «مخك»
  forget: 740.8, // «ينسّيك» — the door socket puffs
  fool: 741.78, // «ويوهمك» — sockets 5–6 flare
  buzz: 742.84, // «ويخترع لك اهتزازات» — socket 4 buzzes
  s3: 744.55,
  tv: 744.6, // the TV pops out of socket 9
  film: 744.66, // «ويعرض لك أفلام إحراج»
  am2: 746.42, // «الساعة 2 الفجر»
  s4: 747.6, // «بس لو لاحظت…» (near-silence)
  glitch: 747.7, // all tags glitch together
  wala: 748.62, // «ولا»
  wahda: 748.94, // «وحدة»
  minha: 749.56, // «منها»
  khalal: 749.8, // «خلل» pops red, glitching
  strike: 749.95, // the gold strike
  flip0: 750.0, // board flipAt[0]
  flip9: 751.395, // board flipAt[9]
  s5: 751.6, // «كلها مخك…»
  protect: 751.74, // «يحميك»
  save: 752.52, // «يوفر طاقته»
  s6: 753.35, // «بس هنا السؤال الخطير»
  q1: 753.65, // «السؤال»
  q2: 754.22, // «الخطير»
  fooled: 755.72, // «ينخدع بهالسهولة»
  s7: 756.85, // «تتوقع إن محد قاعد يستغل…»
  strings: 758.25, // board stringsAt
  towers: 759.5, // «شركات»
  money: 760.42, // «ملايين»
  puppeteers: 761.3, // «علماء نفس»
  s8: 762.1, // «بس عشان تلعب على نفس هالمخ»
  tug: 762.96, // «تلعب»
  wallet: 764.14, // «وتخليك تصرف»
  bags: 764.6, // the bags pile into his arms
  cash: 764.94, // «فلوس أكثر»
  s9: 765.55, // «وهذا موضوع الفيديو الجاي»
  box: 765.6, // the box lands
  next: 766.52, // «الفيديو الجاي»
  s10: 767.15, // «اكتب لي في التعليقات»
  comments: 767.76, // «التعليقات»
  chips: 768.36, // «أي واحد من العشرة»
  today: 770.22, // «اليوم»
  sure: 771.43, // «متأكد»
  s11: 772.85, // «وإلى هنا يخلص مقطعنا»
  lift: 773.28, // «هنا يخلص» — the strings lift away
  twinkle: 774.08, // «مقطعنا»
  s12: 774.55, // «إذا عجبك المقطع…»
  cta: 774.6,
  like: 776.25, // «اللايك» 776.46
  sub: 776.72, // «واشترك» 776.92
  bell: 777.22, // «القناة» 777.38
  bye1: 779.18, // «في»
  bye2: 779.48, // «أمان»
  bye3: 779.82, // «الله»
};

const OUT = '#14101C';
const GOLD = '#FCC018';
const RED = '#E23A4E';
const GREEN = '#2BD17E';
const PINK = '#FF6FB5';
const BRAIN = {x: 960, y: 470};
const SHIELDS = ITEMS.filter((it) => it.tag === 'shield' && TAGGED.includes(it.n)).map((it) => it.n);
const BATTERIES = ITEMS.filter((it) => it.tag !== 'shield' && TAGGED.includes(it.n)).map((it) => it.n);
const sock = (n: number) => socketXY(n, BOARD);

// ─────────────────────────────── local helpers
/** WordPop centred on cx (Arabic: right edge from the real word widths + WordPop's own gaps) */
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
const horizonOf = (c: [number, number, number]) => (836 - c[1]) * c[2] + 540;

const mid = (a: number, b: number, k = 0.22): [number, number] => {
  const [ax, ay] = sock(a), [bx, by] = sock(b);
  return [lerp((ax + bx) / 2, BRAIN.x, k), lerp((ay + by) / 2, BRAIN.y, k)];
};
const H1 = mid(1, 1, 0.3), H56 = mid(5, 6, 0.1), H4 = mid(4, 4, 0.15);

/** ONE camera for the whole board run S1–S7 (keys 0.01 s apart = the brief's cuts) */
const BOARD_CAM: CK[] = [
  [737.3, 960, 540, 1.0], // S1 the WHOLE board (recap)
  [740.5, 960, 536, 1.02],
  [741.2, H1[0], H1[1] + 80, 1.16], // «ينسّيك» → the door socket
  [741.55, H1[0] - 4, H1[1] + 82, 1.17],
  [742.1, H56[0], H56[1] + 170, 1.26], // S2 «ويوهمك» → sockets 5–6
  [742.55, H56[0], H56[1] + 172, 1.27],
  [743.1, H4[0], H4[1] + 150, 1.24], // «اهتزازات» → socket 4
  [744.54, H4[0] - 6, H4[1] + 110, 1.32],
  [744.55, 650, 420, 1.55], // S3 (cut) close on socket 9
  [747.59, 636, 414, 1.64],
  [747.6, 960, 545, 1.0], // S4 (cut) the WHOLE board for the flip
  [751.59, 960, 540, 1.02],
  [751.6, 960, 520, 1.06], // S5 (cut) medium: the thesis
  [753.34, 960, 515, 1.1],
  [753.35, 960, 540, 1.04], // S6 (cut) push in on the brain
  [754.9, 960, 560, 1.3],
  [756.85, 960, 565, 1.34],
  [757.5, 960, 430, 1.1], // S7 pull up: room for the cross
  [760.9, 960, 420, 1.12],
  [761.55, 960, 372, 1.12], // «علماء نفس» — tilt up to the puppeteers
  [762.2, 960, 368, 1.13],
];

/** where the mini tags hang (BrainBoard's own formula) */
const tagPos = (n: number) => {
  const [sx, sy] = sock(n), R = 58;
  const side = Math.cos(Math.atan2(sy - (BRAIN.y + 70), sx - BRAIN.x)) >= 0 ? 1 : -1;
  return {x: sx + side * R * 0.2, y: sy + R * 1.05, rot: side * -8};
};

/** the board world: screen sky (its horizon follows the camera) + world floor/board under the camera */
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

/** «ينسّيك»: a little grey puff of smoke drifts off the door socket (the thought vanishes) */
const ForgetPuff: React.FC<{t: number; at: number}> = ({t, at}) => {
  const e = t - at;
  if (e < 0 || e > 1.1) return null;
  const [sx, sy] = sock(1);
  const k = ease.out(clamp01(e / 1.0)), o = 1 - clamp01((e - 0.4) / 0.7);
  return (
    <g opacity={o}>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = -Math.PI / 2 + (i - 2) * 0.55;
        const r = 30 + 70 * k;
        return <circle key={i} cx={sx + Math.cos(a) * r} cy={sy - 40 + Math.sin(a) * r - 30 * k} r={22 + 16 * k - i * 1.5} fill="#B8B4CC" stroke={OUT} strokeWidth={4} opacity={0.85} />;
      })}
    </g>
  );
};

/** socket 4's phone buzzes: the icon re-drawn on top, shaking, with vibration arcs */
const PhoneBuzz: React.FC<{t: number; at: number}> = ({t, at}) => {
  const e = t - at;
  if (e < -0.05 || e > 1.2) return null;
  const [sx, sy] = sock(4);
  const amp = e < 0 ? 0 : (1 - clamp01(e / 1.2)) * 7;
  const dx = Math.sin(e * 95) * amp, rot = Math.sin(e * 80) * amp * 0.9;
  const arcs = clamp01(e / 0.08) * (1 - clamp01((e - 0.9) / 0.3));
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

/** all the red tags glitch at once (RGB split + slices) */
const TagGlitch: React.FC<{t: number; at: number}> = ({t, at}) => {
  const e = t - at;
  if (e < 0 || e > 0.5) return null;
  const fr = Math.floor(e * 30);
  return (
    <g>
      {TAGGED.map((n) => {
        const p = tagPos(n);
        if (rand(fr * 13 + n * 7) <= 0.28) return null;
        const j = (rand(fr * 5 + n) - 0.5) * 16;
        return (
          <g key={n} transform={`translate(${p.x} ${p.y}) rotate(${p.rot})`}>
            <rect x={-76 + j - 9} y={-30} width={150} height={60} rx={10} fill="#FF2E4A" opacity={0.5} />
            <rect x={-76 - j + 9} y={-30} width={150} height={60} rx={10} fill="#3FE0FF" opacity={0.42} />
            <rect x={-90} y={-8 + (rand(fr + n * 3) - 0.5) * 40} width={180} height={7} fill="#FFFFFF" opacity={0.85} />
            <rect x={-70 + j} y={14 + (rand(fr * 2 + n) - 0.5) * 20} width={120} height={5} fill="#FF2E4A" opacity={0.9} />
          </g>
        );
      })}
    </g>
  );
};

/** the truths answer together: shields pulse gold / batteries charge green */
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
            <rect x={L} y={top} width={tw.w} height={h} fill="#1A2448" stroke={OUT} strokeWidth={6} />
            <rect x={L} y={top} width={tw.w * 0.32} height={h} fill="#26305A" />
            <rect x={L - 6} y={top - 14} width={tw.w + 12} height={16} fill="#2A3460" stroke={OUT} strokeWidth={5} />
            {Array.from({length: rows * cols}, (_, k) => {
              const r = Math.floor(k / cols), c = k % cols;
              const lit = rand(k * 3 + tw.seed * 101) > 0.45;
              const blink = 0.55 + 0.45 * Math.sin(t * (0.8 + rand(k + tw.seed) * 1.4) + k);
              return <rect key={k} x={L + 14 + c * ((tw.w - 28) / cols)} y={top + 22 + r * 46} width={(tw.w - 28) / cols - 10} height={26} rx={3}
                fill={lit ? '#E0405A' : '#2E3A68'} opacity={lit ? 0.55 * blink : 0.8} />;
            })}
          </g>
        );
      })}
    </g>
  );
};

/** two psychologists in lab coats loom behind the board, holding the control bar (red rims; lower bodies fade into the dark) */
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
        <rect x={420} y={-160} width={1080} height={420} fill="#FF5A4E" opacity={0.12} style={{filter: 'blur(40px)'}} />
        <StoryPerson t={t} id="c12sci1" x={600} y={295} s={1.05} outfit="labcoat" rim="#FF5A4E" hair="short" pose="point" />
        <StoryPerson t={t} id="c12sci2" x={1320} y={295} s={1.05} outfit="labcoat" glasses rim="#FF5A4E" hair="long" pose="point" flip />
      </g>
    </g>
  );
};

// ─────────────────────────────── S1 · 737.80 · THE RECAP — the whole board, every socket pulses 1 → 10
export const S1: React.FC<{t: number}> = ({t}) => {
  const fo = flyOut(t, 741.4, 0, 1);
  return (
    <BoardWorld t={t} id="c12s1" cam={camAtK(t, BOARD_CAM)}
      front={<g><Flare t={t} n={1} at={T.forget} color="#B8B4CC" /><ForgetPuff t={t} at={T.forget + 0.05} /></g>}
      screen={
        <g transform={`translate(${fo.dx} ${fo.dy})`} opacity={fo.o}>
          <Centered t={t} id="c12t1" y={945} size={120}
            words={[{w: 'عشرة', at: T.w1, tone: 'gold'}, {w: 'أشياء', at: T.w2}, {w: 'يسويها', at: T.w3}, {w: 'مخك', at: T.w4}]} />
        </g>
      } />
  );
};

// ─────────────────────────────── S2 · 741.60 · the camera hops on the verbs: fool (5–6) · buzz (4)
export const S2: React.FC<{t: number}> = ({t}) => (
  <BoardWorld t={t} id="c12s2" cam={camAtK(t, BOARD_CAM)}
    front={
      <g>
        <ForgetPuff t={t} at={T.forget + 0.05} />
        <Flare t={t} n={5} at={T.fool} />
        <Flare t={t} n={6} at={T.fool + 0.1} />
        <Flare t={t} n={4} at={T.buzz} color="#5AA8FF" />
        <PhoneBuzz t={t} at={T.buzz} />
      </g>
    } />
);

// ─────────────────────────────── S3 · 744.55 · socket 9: the 2 AM «embarrassment film» plays on a little old TV
const TV = {h: 290, at: [690, 400] as [number, number]};
/** the tiny «ماما» classroom moment (C10) inside the TV screen (local box w × h, centre 0,0), red-tinted */
const TinyClass: React.FC<{t: number; w: number; h: number; g: string}> = ({t, w, h, g}) => {
  const up = t >= T.film + 0.25;
  const laugh = t >= T.film + 0.9;
  const bq = popRef(clamp01((t - (T.film + 0.35)) / 0.3));
  return (
    <g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#5A2A50" />
      {/* the chalkboard */}
      <rect x={-w * 0.1} y={-h * 0.42} width={w * 0.55} height={h * 0.38} rx={4} fill="#1F4A3E" stroke={OUT} strokeWidth={3} />
      <path d={`M${-w * 0.04} ${-h * 0.3} H${w * 0.3} M${-w * 0.04} ${-h * 0.2} H${w * 0.22}`} stroke="#EAF6EE" strokeWidth={3} opacity={0.7} />
      <rect x={-w / 2} y={h * 0.3} width={w} height={h * 0.2} fill="#3A1E44" />
      {/* the teacher (laughing) + you, the kid, hand up */}
      <g transform={`translate(${w * 0.3} ${h * 0.5})`}>
        <StoryPerson t={t} id={`${g}teach`} x={0} y={30} s={0.3} role="woman" hat="hijab" rim="#FF9AA8" pose={laugh ? 'shock' : 'point'} flip />
      </g>
      <g transform={`translate(${-w * 0.24} ${h * 0.5})`}>
        <YouPerson t={t} id={`${g}you`} x={0} y={34} s={0.28} pose={up ? 'up' : 'idle'} />
      </g>
      {/* «ماما» */}
      <g transform={`translate(${-w * 0.08} ${-h * 0.22}) scale(${0.62 * bq.s})`} opacity={bq.o}>
        <path d="M-95 -48 H95 Q115 -48 115 -28 V28 Q115 48 95 48 H-30 L-70 78 L-58 48 H-95 Q-115 48 -115 28 V-28 Q-115 -48 -95 -48 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={6} />
        <GlowText text="ماما" x={0} y={4} size={72} tone="red" id={`${g}mama`} glow={0} />
      </g>
      {Array.from({length: 9}, (_, i) => <rect key={i} x={-w / 2} y={-h / 2 + i * (h / 9) + ((t * 40) % (h / 9))} width={w} height={2.2} fill="#000000" opacity={0.15} />)}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#FF3B55" opacity={0.14} />
    </g>
  );
};
const RetroTV: React.FC<{t: number}> = ({t}) => {
  const e = t - T.tv;
  if (e < 0) return null;
  const [s9x, s9y] = sock(9);
  const [x, y] = move(t, T.tv, [s9x, s9y], TV.at, 0.45, ease.out);
  const q = popRef(clamp01(e / 0.4));
  const sc = lerp(0.3, 1, ease.out(clamp01(e / 0.4))) * q.s;
  cueSfx('pop', 'c12-tv', e < 0.2, 640, {at: T.tv, hit: 0.1});
  const h = TV.h, w = h * 0.914, g = uid('c12tv', 'a');
  const sx0 = -w / 2 + 0.315 * w, sx1 = -w / 2 + 0.76 * w, sy0 = -h / 2 + 0.39 * h, sy1 = -h / 2 + 0.835 * h;
  const sw = sx1 - sx0, sh = sy1 - sy0, scx = (sx0 + sx1) / 2, scy = (sy0 + sy1) / 2;
  const on = clamp01((e - 0.12) / 0.2);
  return (
    <g transform={`translate(${x} ${y}) scale(${sc})`} opacity={q.o}>
      <defs><clipPath id={`${g}c`}><rect x={sx0} y={sy0} width={sw} height={sh} rx={sw * 0.08} /></clipPath></defs>
      <ellipse cx={0} cy={10} rx={w * 0.7} ry={h * 0.6} fill="#FF3B55" opacity={0.3} style={{filter: 'blur(30px)'}} />
      <ArtIcon name="retro-tv" s={h} />
      <g clipPath={`url(#${g}c)`} opacity={on}>
        <g transform={`translate(${scx} ${scy})`}><TinyClass t={t} w={sw} h={sh} g={g} /></g>
      </g>
      {on > 0 && on < 1 && <rect x={sx0} y={scy - 3} width={sw} height={6} fill="#FFFFFF" opacity={1 - on} />}
    </g>
  );
};
/** the alarm clock pops beside the TV on «الساعة 2 الفجر», ringing */
const AlarmClock: React.FC<{t: number; at: number}> = ({t, at}) => {
  const e = t - at;
  if (e < 0) return null;
  const q = popRef(clamp01(e / 0.3));
  const ring = Math.sin(e * 60) * 6 * Math.exp(-e * 1.5);
  return (
    <g transform={`translate(890 470) rotate(${ring}) scale(${q.s})`} opacity={q.o}>
      <ellipse cx={0} cy={0} rx={90} ry={90} fill="#7F8CFF" opacity={0.25} style={{filter: 'blur(20px)'}} />
      <ArtIcon name="alarm-clock" s={150} />
    </g>
  );
};
export const S3: React.FC<{t: number}> = ({t}) => (
  <BoardWorld t={t} id="c12s3" cam={camAtK(t, BOARD_CAM)}
    front={<g><RetroTV t={t} /><AlarmClock t={t} at={T.am2 - 0.05} /></g>}
    screen={<NPill text="الساعة 2 الفجر" x={1230} y={815} size={64} kind="white" id="c12am2" p={p3(t, T.am2 - 0.05)} />} />
);

// ─────────────────────────────── S4 · 747.60 · THE FLIP — near-silence, the tags glitch, «ولا وحدة منها خلل», cascade
const NF = {y: 945, size: 130, cx: 960, words: ['ولا', 'وحدة', 'منها', 'خلل']};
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
  const e = t - T.khalal;
  const q = popRef(clamp01(e / 0.3));
  const gl = e >= 0 && e < 0.3 ? Math.floor(e * 30) : -1;
  const jx = gl >= 0 ? (rand(gl * 7 + 3) - 0.5) * 26 : 0;
  const st = ease.out(clamp01((t - T.strike) / 0.22));
  cueSfx('glitch', 'c12-khalal', e >= 0 && e < 0.2, L.kx, {at: T.khalal, hit: 0.05});
  cueSfx('swish', 'c12-strike', t >= T.strike && t < T.strike + 0.2, L.kx, {at: T.strike, hit: 0.1});
  const x0 = L.kx + L.kw / 2 + 4, x1 = L.kx - L.kw / 2 - 26;
  return (
    <g transform={`translate(${fo.dx} ${fo.dy})`} opacity={fo.o}>
      <WordPop t={t} id="c12t4" words={[{w: 'ولا', at: T.wala}, {w: 'وحدة', at: T.wahda}, {w: 'منها', at: T.minha}]} y={NF.y} size={NF.size} right={L.right} />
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
  // the light dips for the near-silence, then comes back as the tags flip
  const dim = 0.3 * clamp01((t - T.s4) / 0.3) * (1 - clamp01((t - T.flip0) / 0.8));
  return (
    <BoardWorld t={t} id="c12s4" cam={camAtK(t, BOARD_CAM)} dim={dim}
      front={<g><TagGlitch t={t} at={T.glitch} /><Flare t={t} n={10} at={T.flip9} color={GOLD} /></g>}
      screen={<NoFault t={t} />} />
  );
};

// ─────────────────────────────── S5 · 751.60 · the brain warms gold: «يحميك» · «يوفر طاقته»
const WarmBack: React.FC<{t: number; warm: number; red?: number}> = ({t, warm, red = 0}) => (
  <g>
    {warm > 0 && <g opacity={warm}><Rays t={t} id="c12rays-g" x={BRAIN.x} y={BRAIN.y} tone="gold" /></g>}
    {red > 0 && <g opacity={red}><Rays t={t} id="c12rays-r" x={BRAIN.x} y={BRAIN.y} tone="red" /></g>}
    {warm > 0 && <ellipse cx={BRAIN.x} cy={BRAIN.y} rx={560} ry={420} fill={GOLD} opacity={0.22 * warm} style={{filter: 'blur(60px)'}} />}
  </g>
);
/** a BIG answer: the art (glowing) + a 110 px word beside it, popping on its spoken word */
const Answer: React.FC<{t: number; at: number; x: number; art: string; ar: number; text: string; tone: 'gold' | 'green'; glow: string; id: string}> = ({t, at, x, art, ar, text, tone, glow, id}) => {
  const e = t - at;
  if (e < 0) return null;
  const q = popRef(clamp01(e / 0.3)), fo = flyOut(t, 753.12, 0, 1);
  const size = 110, tw = textWidth(text, size), ih = 190, iw = ih * ar;
  const w = iw + 30 + tw;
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
  const warm = ease.out(clamp01((t - T.s5) / 0.5));
  return (
    <BoardWorld t={t} id="c12s5" cam={camAtK(t, BOARD_CAM)}
      back={<WarmBack t={t} warm={warm} />}
      front={
        <g>
          <RevealRing t={t} at={T.s5 + 0.02} x={BRAIN.x} y={BRAIN.y} r={330} />
          <TruthPulse t={t} at={T.protect - 0.05} ns={SHIELDS} color={GOLD} />
          <TruthPulse t={t} at={T.save - 0.05} ns={BATTERIES} color={GREEN} charge />
        </g>
      }
      screen={
        <g>
          <Flash t={t} at={T.s5} strength={0.18} color="#FFE7A0" />
          <Answer t={t} at={T.protect - 0.12} x={1310} art="golden-shield" ar={0.858} text="يحميك" tone="gold" glow={GOLD} id="c12protect" />
          <Answer t={t} at={T.save - 0.12} x={590} art="green-battery" ar={0.568} text="يوفر طاقته" tone="green" glow={GREEN} id="c12save" />
        </g>
      } />
  );
};

// ─────────────────────────────── S6 · 753.35 · THE TURN — the warm light drains, «السؤال الخطير», the brain wobbles
const Doubt: React.FC<{t: number; at: number}> = ({t, at}) => {
  const e = t - at;
  if (e < 0) return null;
  const fl = e < 1.3 ? Math.sin(e * Math.PI * 3.1) : 0;
  return (
    <g>
      <ellipse cx={BRAIN.x} cy={BRAIN.y} rx={330} ry={250} fill={fl >= 0 ? RED : GOLD} opacity={0.35 * Math.abs(fl)} style={{filter: 'blur(40px)'}} />
      {[0, 1, 2].map((i) => {
        const q = popRef(clamp01((e - i * 0.1) / 0.3));
        const a = e * 1.4 + (i * Math.PI * 2) / 3 - Math.PI / 2;
        return (
          <g key={i} transform={`translate(${BRAIN.x + Math.cos(a) * 340} ${BRAIN.y - 20 + Math.sin(a) * 200}) scale(${q.s})`} opacity={q.o}>
            <GlowText text="؟" x={0} y={0} size={110} tone="red" id={`c12q${i}`} />
          </g>
        );
      })}
    </g>
  );
};
const wobble = (t: number) => {
  const e = t - T.fooled;
  if (e < 0 || e > 1.8) return 0;
  return Math.sin(e * 5.4) * 2.2 * Math.sin(Math.PI * clamp01(e / 1.8));
};
export const S6: React.FC<{t: number}> = ({t}) => {
  const drain = ease.inOut(clamp01((t - T.s6) / 0.6));
  cueSfx('glitch', 'c12-fooled', t >= T.fooled && t < T.fooled + 0.2, 960, {at: T.fooled, hit: 0.05});
  return (
    <BoardWorld t={t} id="c12s6" cam={camAtK(t, BOARD_CAM)} rot={wobble(t)} dim={0.42 * drain}
      back={<WarmBack t={t} warm={1 - drain} red={0.55 * drain} />}
      front={<Doubt t={t} at={T.fooled} />}
      screen={<Centered t={t} id="c12t6" y={945} size={130} words={[{w: 'السؤال', at: T.q1}, {w: 'الخطير', at: T.q2, tone: 'gold'}]} />} />
  );
};

// ─────────────────────────────── S7 · 756.85 · THE PUPPET STRINGS — towers, millions, the psychologists
const Money: React.FC<{t: number; at: number}> = ({t, at}) => {
  const e = t - at;
  if (e < 0) return null;
  const g = ease.out(clamp01(e / 0.5));
  cueSfx('pop', 'c12-money', e < 0.2, 1200, {at, hit: 0.1});
  return (
    <g>
      <g transform={`translate(1210 ${836 - 105 + (1 - g) * 120})`} opacity={clamp01(e / 0.2)}>
        <ellipse cx={0} cy={100} rx={170} ry={24} fill="#000000" opacity={0.4} />
        <ellipse cx={0} cy={0} rx={200} ry={130} fill={GOLD} opacity={0.22} style={{filter: 'blur(26px)'}} />
        <ArtIcon name="money-pile" s={300} />
        {[0, 1, 2].map((i) => {
          const tw = Math.max(0, Math.sin(t * 3 + i * 2.1));
          return <Sparkle key={i} x={-90 + i * 90} y={-60 + (i % 2) * 40} r={6 + 16 * tw} o={tw} color="#FFF4C8" />;
        })}
      </g>
      <g transform={`translate(700 ${836 - 70 + (1 - ease.out(clamp01((e - 0.15) / 0.5))) * 110})`} opacity={clamp01((e - 0.15) / 0.2)}>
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
export const S7: React.FC<{t: number}> = ({t}) => {
  cueSfx('whoosh', 'c12-towers', t >= T.towers && t < T.towers + 0.2, 960, {at: T.towers, hit: 0.2});
  return (
    <BoardWorld t={t} id="c12s7" cam={camAtK(t, BOARD_CAM)} dim={lerp(0.42, 0.16, ease.inOut(clamp01((t - T.strings) / 0.8)))}
      back={<PuppetBack t={t} />}
      front={<Money t={t} at={T.money} />} />
  );
};

// ─────────────────────────────── S8 · 762.10 · down a gold string to YOU in the mall: the tug, the wallet, the bags
const FLOOR = 760;
const FRONT_COLS = [PINK, '#57D9FA', GOLD, '#B27CFF', '#5BE38A', '#FF8A4A'];
const ShopFront: React.FC<{x: number; w: number; i: number; t: number}> = ({x, w, i, t}) => {
  const c = FRONT_COLS[i % FRONT_COLS.length];
  const top = 400, wy = 470, wh = FLOOR - wy - 16;
  const winW = w - 150;
  const kind = i % 3;
  return (
    <g>
      <rect x={x} y={top} width={w} height={FLOOR - top} fill="#241A52" stroke={OUT} strokeWidth={8} />
      <rect x={x + w / 2 - 110} y={top + 10} width={220} height={40} rx={20} fill="#120A2E" stroke={OUT} strokeWidth={5} />
      <circle cx={x + w / 2} cy={top + 30} r={13} fill={c} />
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
      <rect x={x + w - 112} y={wy + 20} width={92} height={wh - 20} rx={6} fill="#3A2C78" stroke={OUT} strokeWidth={6} />
      <rect x={x + w - 100} y={wy + 34} width={68} height={wh - 60} rx={4} fill="#FFC982" opacity={0.35} />
      <path d={`M${x - 6} ${top + 58} H${x + w + 6} L${x + w - 8} ${top + 100} H${x + 8} Z`} fill={c} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      {Array.from({length: Math.floor(w / 60)}, (_, k) => (
        <path key={k} d={`M${x + 10 + k * 60} ${top + 100} q15 18 30 0`} fill={c} stroke={OUT} strokeWidth={5} />
      ))}
      <rect x={x + 24} y={FLOOR} width={winW} height={200} fill="#FFC982" opacity={0.12} />
    </g>
  );
};
const HangLamp: React.FC<{x: number; y: number; t: number; k: number}> = ({x, y, t, k}) => (
  <g>
    <line x1={x} y1={-300} x2={x} y2={y - 34} stroke="#0A0618" strokeWidth={4} />
    <circle cx={x} cy={y} r={90} fill="#FFD9A0" opacity={0.22 + 0.03 * Math.sin(t * 2 + k)} style={{filter: 'blur(18px)'}} />
    <circle cx={x} cy={y} r={34} fill="#FFE8C4" stroke={OUT} strokeWidth={6} />
  </g>
);
/** a paper shopping bag hanging from (x, y) — rope handle, fold, outline, no writing */
const HandBag: React.FC<{x: number; y: number; s: number; c: string; rot?: number}> = ({x, y, s, c, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-16 26 Q-16 -4 0 -4 Q16 -4 16 26" fill="none" stroke={OUT} strokeWidth={6} />
    <path d="M-38 24 H38 L44 120 H-44 Z" fill={c} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-38 24 H38 L40 40 H-40 Z" fill="#FFFFFF" opacity={0.22} />
    <path d="M-26 50 V104" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.3} />
  </g>
);
const MallRoom: React.FC<{t: number}> = ({t}) => {
  const g = uid('c12mall', 'r');
  return (
    <g>
      <defs>
        <linearGradient id={`${g}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#140E36" /><stop offset="1" stopColor="#2C1F62" /></linearGradient>
        <linearGradient id={`${g}f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3C2E74" /><stop offset="1" stopColor="#170F3A" /></linearGradient>
      </defs>
      <rect x={-800} y={-500} width={3600} height={FLOOR + 500} fill={`url(#${g}w)`} />
      <rect x={-800} y={300} width={3600} height={46} fill="#3A2C78" stroke={OUT} strokeWidth={6} />
      <rect x={-800} y={346} width={3600} height={54} fill="#1A1240" />
      {Array.from({length: 7}, (_, i) => <ShopFront key={i} x={-660 + i * 500} w={460} i={i} t={t} />)}
      {Array.from({length: 7}, (_, i) => <rect key={i} x={-680 + i * 500} y={346} width={22} height={FLOOR - 346} fill="#2E2266" stroke={OUT} strokeWidth={5} />)}
      <rect x={-800} y={FLOOR} width={3600} height={900} fill={`url(#${g}f)`} />
      <rect x={-800} y={FLOOR} width={3600} height={8} fill="#FFC982" opacity={0.35} />
      {Array.from({length: 22}, (_, k) => <line key={k} x1={-800 + k * 180} y1={FLOOR} x2={(-800 + k * 180 - 960) * 2.4 + 960} y2={FLOOR + 700} stroke="#4C3D8A" strokeWidth={3} opacity={0.5} />)}
      {[FLOOR + 70, FLOOR + 170, FLOOR + 310].map((ly) => <line key={ly} x1={-800} y1={ly} x2={2800} y2={ly} stroke="#4C3D8A" strokeWidth={3} opacity={0.5} />)}
      {[-240, 260, 760, 1260, 1760, 2260].map((lx, k) => <HangLamp key={lx} x={lx} y={200 + (k % 2) * 30} t={t} k={k} />)}
    </g>
  );
};
const SHOPPERS = [
  {x: 300, y: 820, s: 0.46, body: '#22C55E', bag: PINK, flip: false},
  {x: 1420, y: 800, s: 0.42, body: '#3B82F6', bag: GOLD, flip: true},
  {x: 1680, y: 840, s: 0.5, body: '#F59E0B', bag: '#57D9FA', flip: true},
  {x: 140, y: 860, s: 0.52, body: '#A855F7', bag: '#5BE38A', flip: false},
];
const YOU = {x: 900, y: 1010, s: 1.2};
const youHandLocal = (pose: string): [number, number] => (pose === 'up' ? [130, -360] : pose === 'hold' ? [42, -150] : [88, -90]);
const youHand = (t: number): [number, number] => {
  const keys: [number, string][] = [[0, 'idle'], [T.tug, 'up'], [T.wallet, 'hold']];
  let i = 0;
  keys.forEach((k, j) => { if (t >= k[0]) i = j; });
  const A = youHandLocal(keys[i][1]), B = youHandLocal(i > 0 ? keys[i - 1][1] : keys[0][1]);
  const k = ease.inOut(clamp01((t - keys[i][0]) / 0.22));
  return [YOU.x + lerp(B[0], A[0], k) * YOU.s, YOU.y + lerp(B[1], A[1], k) * YOU.s];
};
const S8_CAM: CK[] = [[762.1, 960, 520, 1.0], [765.6, 980, 540, 1.06]];
const BAGS = [{dx: -70, dy: 30, c: PINK, rot: -8}, {dx: 10, dy: 50, c: GOLD, rot: 4}, {dx: 80, dy: 24, c: '#57D9FA', rot: 10}];
export const S8: React.FC<{t: number}> = ({t}) => {
  const cam = camAtK(t, S8_CAM);
  const [hx, hy] = youHand(t);
  const tug = t >= T.tug ? Math.exp(-(t - T.tug) * 4) * Math.sin((t - T.tug) * 18) * 14 : 0;
  const ax = 960 + tug, ay = -300;
  const pose = t >= T.wallet ? 'hold' : t >= T.tug ? 'up' : 'idle';
  const glint = (t * 0.7) % 1;
  cueSfx('swish', 'c12-tug', t >= T.tug && t < T.tug + 0.2, hx, {at: T.tug, hit: 0.1});
  return (
    <g>
      <g transform={camStr(cam)}>
        <MallRoom t={t} />
        {SHOPPERS.map((p, i) => (
          <g key={i}>
            <ellipse cx={p.x} cy={p.y + 4} rx={70 * p.s * 1.6} ry={12} fill="#000000" opacity={0.3} />
            <StoryPerson t={t + i} id={`c12shop${i}`} x={moveTo(t, 762.1, p.x, p.x + (p.flip ? -40 : 40), 4)} y={p.y} s={p.s} body={p.body} pose="walk" flip={p.flip} />
            <HandBag x={moveTo(t, 762.1, p.x, p.x + (p.flip ? -40 : 40), 4) + (p.flip ? -1 : 1) * 70 * p.s} y={p.y - 120 * p.s} s={p.s * 1.1} c={p.bag} />
          </g>
        ))}
        <ellipse cx={YOU.x} cy={YOU.y + 4} rx={150} ry={24} fill="#000000" opacity={0.45} />
        <YouPerson t={t} id="c12you" x={YOU.x} y={YOU.y} s={YOU.s} pose={pose} poses={[[0, 'idle'], [T.tug, 'up'], [T.wallet, 'hold']]} prop={t >= T.wallet ? 'money' : undefined} />
        {BAGS.map((b, i) => {
          const at = T.bags + i * 0.15;
          if (t < at) return null;
          const q = popRef(clamp01((t - at) / 0.3));
          cueSfx('pop', `c12-bag-${i}`, t < at + 0.2, hx, {at, hit: 0.1});
          return <g key={i} transform={`translate(${hx + b.dx} ${hy + b.dy}) scale(${q.s})`} opacity={q.o}><HandBag x={0} y={0} s={1.05} c={b.c} rot={b.rot} /></g>;
        })}
        <line x1={ax} y1={ay} x2={hx} y2={hy} stroke="#FFD75A" strokeWidth={14} opacity={0.3} style={{filter: 'blur(5px)'}} />
        <line x1={ax} y1={ay} x2={hx} y2={hy} stroke="#FFE7A0" strokeWidth={5} />
        <circle cx={hx} cy={hy} r={12} fill="none" stroke={GOLD} strokeWidth={6} />
        <Sparkle x={lerp(ax, hx, glint)} y={lerp(ay, hy, glint)} r={14} o={Math.sin(Math.PI * glint)} color="#FFF4C8" />
        <FlyingBills t={t} at={T.wallet} x={hx} y={hy - 20} n={14} spread={560} dur={2.0} w={90} />
      </g>
      <NPill text="فلوس أكثر" x={1400} y={600} size={68} kind="gold" id="c12more" p={p3(t, T.cash - 0.05)} />
    </g>
  );
};

// ─────────────────────────────── S9 · 765.55 · THE TEASE — the gold «؟» box drops into a spotlight, strings above it
export const S9: React.FC<{t: number}> = ({t}) => {
  const fall = ease.in(clamp01((t - T.s9) / 0.3));
  const land = T.s9 + 0.3;
  const by = lerp(200, 560, fall);
  const sq = t >= land ? 1 - 0.12 * Math.sin(Math.PI * clamp01((t - land) / 0.26)) : 1;
  cueSfx('thump', 'c12-box-land', t >= land && t < land + 0.2, 960, {at: land, hit: 0.02});
  const sway = Math.sin(t * 1.6) * 6;
  return (
    <g>
      <NightSky t={t} id="c12s9sky" />
      <g opacity={0.8}><Rays t={t} id="c12rays9" x={960} y={330} tone="dark" /></g>
      <GridFloor id="c12s9floor" t={t} />
      <Spotlight x={960} y={760} w={560} id="c12s9spot" o={0.6 * fall} />
      <Bokeh t={t} n={14} color="#FFC928" seed={12} />
      {/* the gold strings run up out of the frame from the box: whoever pulls them — next video */}
      {[-90, -30, 30, 90].map((dx, i) => (
        <g key={i}>
          <line x1={960 + dx * 1.6 + sway} y1={-40} x2={960 + dx} y2={by + 20} stroke="#FFD75A" strokeWidth={12} opacity={0.25} style={{filter: 'blur(5px)'}} />
          <line x1={960 + dx * 1.6 + sway} y1={-40} x2={960 + dx} y2={by + 20} stroke="#FFE7A0" strokeWidth={4} />
        </g>
      ))}
      <ellipse cx={960} cy={735} rx={170 * (0.5 + 0.5 * fall)} ry={26} fill="#000000" opacity={0.45 * fall} />
      <g transform={`translate(960 ${by + 130}) scale(${2 - sq} ${sq}) translate(0 -130)`}>
        <MysteryBox t={t} at={T.s9} x={0} y={0} size={260} id="c12box" float={false} />
      </g>
      <NPill text="الفيديو الجاي" x={960} y={880} size={64} kind="gold" id="c12next" p={p3(t, T.next - 0.05)} />
    </g>
  );
};

// ─────────────────────────────── S10 · 767.15 · THE COMMENT BOX — «التعليقات», the 10 chips, two light, two more
const BOX = {x: 1160, y: 560, w: 1240, h: 600};
const CHIP_R = 60; // Ø 120
const chipPos = (n: number): [number, number] => {
  const row = n <= 5 ? 0 : 1, col = (n - 1) % 5;
  return [BOX.x + (2 - col) * 225, 610 + row * 170];
};
const LIGHTS: {n: number; at: number}[] = [
  {n: 1, at: T.today}, {n: 3, at: T.today + 0.2}, {n: 4, at: T.sure}, {n: 9, at: T.sure + 0.2},
];
const CommentBox: React.FC<{t: number}> = ({t}) => {
  const at = T.s10 - 0.05;
  const q = popRef(clamp01((t - at) / 0.35));
  const L = BOX.x - BOX.w / 2, Tp = BOX.y - BOX.h / 2;
  const blink = Math.floor((t - at) / 0.45) % 2 === 0 ? 1 : 0.15;
  const typing = t >= T.comments;
  const dots = Math.floor((t - T.comments) / 0.25) % 4;
  const g = uid('c12box10', 'a');
  return (
    <g transform={`translate(${BOX.x} ${BOX.y}) scale(${q.s}) translate(${-BOX.x} ${-BOX.y})`} opacity={q.o}>
      <defs>
        <linearGradient id={`${g}b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A1E66" /><stop offset="1" stopColor="#140C38" /></linearGradient>
      </defs>
      <rect x={L - 10} y={Tp - 10} width={BOX.w + 20} height={BOX.h + 20} rx={56} fill={GOLD} opacity={0.28} style={{filter: 'blur(24px)'}} />
      <rect x={L} y={Tp} width={BOX.w} height={BOX.h} rx={50} fill={`url(#${g}b)`} stroke={OUT} strokeWidth={8} opacity={0.94} />
      <rect x={L + 5} y={Tp + 5} width={BOX.w - 10} height={BOX.h - 10} rx={45} fill="none" stroke={GOLD} strokeWidth={5} opacity={0.85} />
      <path d={`M${L + 70} ${Tp + 32} H${L + BOX.w * 0.5}`} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.22} />
      {/* faceless avatar (start side = right) */}
      <g transform={`translate(${L + BOX.w - 110} ${Tp + 105})`}>
        <circle r={56} fill="#2A2E5A" stroke={OUT} strokeWidth={6} />
        <clipPath id={`${g}av`}><circle r={52} /></clipPath>
        <g clipPath={`url(#${g}av)`}>
          <circle cx={0} cy={-10} r={22} fill="#16121F" />
          <ellipse cx={0} cy={44} rx={38} ry={30} fill="#1B7F8C" />
        </g>
        <circle r={56} fill="none" stroke={GOLD} strokeWidth={6} />
      </g>
      {/* the input line under the header: typing dots + a blinking cursor */}
      <rect x={L + 60} y={Tp + 175} width={BOX.w - 120} height={70} rx={35} fill="#0B0726" stroke="#5A4AA8" strokeWidth={5} />
      {typing && [0, 1, 2].map((i) => <circle key={i} cx={L + BOX.w - 120 - i * 38} cy={Tp + 210} r={10} fill="#FFFFFF" opacity={dots > i ? 0.85 : 0.25} />)}
      <rect x={L + BOX.w - 240} y={Tp + 186} width={7} height={48} rx={3} fill="#FFFFFF" opacity={blink} />
    </g>
  );
};
const Chip: React.FC<{n: number; lit: number}> = ({n, lit}) => {
  const it = ITEMS[n - 1];
  return (
    <g>
      {lit > 0 && <circle r={CHIP_R + 22} fill={GOLD} opacity={0.5 * lit} style={{filter: 'blur(14px)'}} />}
      <circle r={CHIP_R} fill={lit > 0.5 ? GOLD : '#8A6A1A'} stroke={OUT} strokeWidth={6} />
      <circle r={CHIP_R - 9} fill="#1E1650" />
      <circle r={CHIP_R - 9} fill={it.tone ?? GOLD} opacity={0.2 + 0.25 * lit} />
      <ArtIcon icon={it.icon} s={84} />
      <path d={`M${-CHIP_R * 0.55} ${-CHIP_R * 0.42} A${CHIP_R * 0.66} ${CHIP_R * 0.66} 0 0 1 ${-CHIP_R * 0.12} ${-CHIP_R * 0.72}`} fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.5} />
    </g>
  );
};
export const S10: React.FC<{t: number}> = ({t}) => (
  <g>
    <NightSky t={t} id="c12s10sky" />
    <g opacity={0.5}><Rays t={t} id="c12rays10" x={BOX.x} y={BOX.y} tone="violet" /></g>
    <GridFloor id="c12s10floor" t={t} />
    <Bokeh t={t} n={16} color="#B27CFF" seed={10} />
    <CommentBox t={t} />
    {t >= T.comments - 0.05 && (() => {
      const q = popRef(clamp01((t - (T.comments - 0.05)) / 0.3));
      return <g transform={`translate(1100 ${BOX.y - BOX.h / 2 + 100}) scale(${q.s})`} opacity={q.o}><GlowText text="التعليقات" x={0} y={0} size={90} id="c12comh" /></g>;
    })()}
    {ITEMS.map((it) => {
      const n = it.n, pop = T.chips + (n - 1) * 0.1;
      const q = popRef(clamp01((t - pop) / 0.3));
      if (q.o <= 0) return null;
      if (n % 2 === 1) cueSfx('tick', `c12-chip-${n}`, t >= pop && t < pop + 0.15, chipPos(n)[0], {at: pop, hit: 0.05});
      const L = LIGHTS.find((l) => l.n === n);
      const lit = L ? clamp01((t - L.at) / 0.15) : 0;
      const bump = L && t >= L.at && t < L.at + 0.35 ? 1 + 0.14 * Math.sin((Math.PI * (t - L.at)) / 0.35) : 1;
      const [x, y] = chipPos(n);
      const mq = L ? popRef(clamp01((t - L.at - 0.05) / 0.3)) : {s: 0, o: 0};
      return (
        <g key={n} transform={`translate(${x} ${y}) scale(${q.s * bump})`} opacity={q.o}>
          <Chip n={n} lit={lit} />
          {mq.o > 0 && <g transform={`translate(${CHIP_R * 0.72} ${-CHIP_R * 0.72}) scale(${mq.s})`} opacity={mq.o}><Mark kind="check" x={0} y={0} r={30} /></g>}
        </g>
      );
    })}
  </g>
);

// ─────────────────────────────── S11 · 772.85 · SIGN-OFF — the board glows its truths, the strings lift away
const S11_CAM: CK[] = [[772.85, 960, 560, 0.9], [774.6, 960, 580, 0.84]];
const StringsLift: React.FC<{t: number}> = ({t}) => {
  const e = t - T.lift;
  const crossW = 300, h = 400;
  const fl = Math.sin(t * 1.3) * 8;
  const k = ease.inOut(clamp01(e / 0.5)); // the strings let go of the brain
  const up = ease.inOut(clamp01((e - 0.15) / 0.8)); // then the cross rises out of frame
  const cy = lerp(65, -620, up);
  if (up >= 1) return null;
  cueSfx('swish', 'c12-lift', e >= 0 && e < 0.2, 960, {at: T.lift, hit: 0.1});
  const ends: [number, number][] = [[-0.42 * crossW, 0], [0.42 * crossW, 0], [0, -0.32 * crossW], [0, 0.32 * crossW]];
  const att: [number, number][] = [[-h * 0.48, -h * 0.18], [h * 0.48, -h * 0.18], [-h * 0.16, -h * 0.42], [h * 0.16, -h * 0.42]];
  return (
    <g>
      {ends.map((en, i) => {
        const ax = 960 + en[0], ay = cy + en[1];
        const bx = lerp(960 + att[i][0], ax, k * 0.85), by = lerp(BRAIN.y + fl + att[i][1], ay + 60, k * 0.85);
        return (
          <g key={i}>
            <line x1={ax} y1={ay} x2={bx} y2={by} stroke="#FFD75A" strokeWidth={10} opacity={0.25} style={{filter: 'blur(5px)'}} />
            <line x1={ax} y1={ay} x2={bx} y2={by} stroke="#FFE7A0" strokeWidth={3.5} />
          </g>
        );
      })}
      <g transform={`translate(960 ${cy})`}>
        <circle r={crossW * 0.45} fill={GOLD} opacity={0.22} style={{filter: 'blur(20px)'}} />
        <ArtIcon name="puppet-cross" s={crossW} />
      </g>
    </g>
  );
};
const Twinkle: React.FC<{t: number; at: number}> = ({t, at}) => (
  <g>
    {ITEMS.map((it, i) => {
      const e = t - (at + i * 0.06);
      if (e < 0 || e > 0.8) return null;
      const [sx, sy] = sock(it.n);
      const o = Math.sin(Math.PI * clamp01(e / 0.8));
      return <Sparkle key={it.n} x={sx + 50} y={sy - 46} r={26 * o} o={o} color="#FFF4C8" />;
    })}
  </g>
);
export const S11: React.FC<{t: number}> = ({t}) => {
  cueSfx('sparkle', 'c12-twinkle', t >= T.twinkle && t < T.twinkle + 0.2, 960, {at: T.twinkle, hit: 0.1});
  return (
    <BoardWorld t={t} id="c12s11" cam={camAtK(t, S11_CAM)} board={{stringsAt: undefined}}
      under={<g opacity={0.9}><Rays t={t} id="c12rays11" x={960} y={430} tone="dark" /></g>}
      back={<ellipse cx={BRAIN.x} cy={BRAIN.y} rx={620} ry={460} fill={GOLD} opacity={0.14} style={{filter: 'blur(60px)'}} />}
      front={<g><StringsLift t={t} /><Twinkle t={t} at={T.twinkle} /></g>}
      screen={<Bokeh t={t} n={18} color="#FFC928" seed={11} />} />
  );
};

// ─────────────────────────────── S12 · 774.55 · the CTA in the LEFT half + «في أمان الله» — holds the 12 s tail
// The RIGHT half (x > 980) stays empty: YouTube's end-screen video box + subscribe go there.
const CTA_X = 560;
export const S12: React.FC<{t: number}> = ({t}) => (
  <g>
    <NightSky t={t} id="c12s12sky" />
    <GridFloor id="c12s12floor" t={t} />
    <Bokeh t={t} n={12} color="#FFC928" seed={14} />
    <CtaBoard t={t} at={T.cta} like={T.like} sub={T.sub} bell={T.bell} x={CTA_X} id="c12cta" />
    <WordPop t={t} id="c12bye" y={150} size={110} right={930}
      words={[{w: 'في', at: T.bye1, tone: 'gold'}, {w: 'أمان', at: T.bye2, tone: 'gold'}, {w: 'الله', at: T.bye3, tone: 'gold'}]} />
  </g>
);
