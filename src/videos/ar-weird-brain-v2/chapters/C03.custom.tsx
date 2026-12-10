// Custom shots for C03 «على طرف لساني» (builder-owned, AZTIKA, SHAPE: PUNCH). Each: export const S<n>: React.FC<{t: number}>
// returning the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins and pins the host).
// ONE hero object (the gold NAME CAPSULE) · ONE built place (the evening CAFÉ, code-built: wall, window onto the night city,
// string lights, counter + espresso machine + barista, tables, customers) · ONE machine (meaning island ↔ sound island,
// the bridge snaps, the bouncer) · ONE gag (3 AM, a code-built night bedroom). No plates in this chapter.
import React from 'react';
import {clamp01, ease, flyOut, lerp, phaseOf, popRef, pressIn, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, NPill, RevealRing, Sparkle, WordPop, textWidth} from '../../../kit/night';
import type {PopWord} from '../../../kit/night';
import {Bokeh, Bubble, Flash, HeroObject, Mark, Rays} from '../../../kit/night-fx';
import {NightCity, StoryPerson} from '../../../kit/night-worlds';
import type {StoryRole} from '../../../kit/night-worlds';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {ArtIcon, BoardStage, BubbleSin, HeadPortal, MindWorld, NeuronPath, YouPerson, drawBrain, portalT, smoothD} from '../shared';
import type {BrainBoardProps} from '../shared';
import {artFile} from '../shared/util';
import boardJson from '../../../../videos/ar-weird-brain-v2/board.json';
import artJson from '../../../../public/ar-weird-brain-v2/art.json';

const BOARD = boardJson as unknown as Omit<BrainBoardProps, 't' | 'id'>;
const ART = artJson as unknown as Record<string, {ar?: number}>;

const T = {
  s1: 104.28, // board — «على طرف لساني»
  ala: 104.65, // «على»
  tarf: 105.02, // «طرف»
  lisani: 105.4, // «لساني»
  s2: 105.9, // café
  talk: 105.95, // «تسولف»
  nod: 106.65, // «خويك»
  actor: 107.12, // «ذاك الممثل»
  film: 109.0, // «ذاك الفيلم»
  yabda: 110.42, // «يبدا بحرف»
  sin: 111.08, // «السين»
  s3: 111.45,
  cap: 111.54, // «الاسم موجود»
  feel: 112.64, // «تحسه»
  touch: 113.58, // «تلمسه»
  dots: 114.0, // the friend waits «…»
  almost: 114.24, // «تقريباً»
  sink: 115.07, // «مو راضي يطلع»
  palm: 115.5, // facepalm
  s4: 115.85,
  hala: 116.2, // «حالة» — the hero bursts out
  psych: 117.48, // «علم النفس»
  w1: 118.08, // «حالة»
  w2: 118.8, // «طرف»
  w3: 119.08, // «اللسان»
  s5: 119.65,
  calm: 119.7, // «وتطمّن»
  alz: 120.95, // «مو بداية»
  alzX: 121.42, // «زهايمر» ✖
  s6: 121.8, // «الأبحاث» pull back
  all: 123.58, // «لكل البشر»
  almost2: 124.4, // «تقريباً»
  rate: 125.04, // «بمعدل»
  week: 125.66, // «مرة في الأسبوع»
  s7: 126.4, // «وغالباً»
  real: 127.45, // «فعلاً متذكر»
  first: 128.38, // «أول حرف»
  s8: 129.0,
  half: 129.52, // «حوالي نص»
  slots: 131.22, // «تطلع لحالها»
  free: 131.5,
  s9: 132.35, // «اللي يصير»
  dive: 132.67, // «يصير» — HeadPortal
  store: 133.56, // «يخزن»
  s10: 134.45,
  split: 134.58, // «مرحلتين»
  meaning: 135.15, // «معناها»
  sound: 136.2, // «وصوتها»
  bridge: 136.95,
  s11: 137.55,
  arrive: 137.6, // «انت وصلت»
  who: 138.8, // «تعرف مين»
  looks: 140.0, // «وشكله»
  acted: 141.1, // «ووش مثّل»
  s12: 141.4,
  but: 141.55, // «بس الجسر»
  snap: 143.95, // «انقطع»
  flick: 144.45, // «لحظياً»
  s13: 144.95,
  red: 145.0, // «والمصيبة»
  press: 146.48, // «ضغطت»
  pulse: 147.1, // «أكثر»
  s14: 147.55,
  decoy: 147.72, // «يطلع لك»
  close: 149.24, // «قريب منه»
  block: 149.95, // «ويسد الطريق»
  s15: 150.7, // «كأنه واقف»
  plant: 151.05, // «واقف»
  right: 152.3, // «والاسم الصح»
  squash: 153.3, // «محشور»
  wave: 153.7, // «وراه»
  s16: 154.05, // reverse portal → 3 AM
  glow: 154.75, // «الاسم»
  clock: 156.1, // «الساعة»
  burst: 156.45, // «3»
  after: 157.2, // «بعد ما خلاص»
  s17: 157.65,
};

const TEAL = '#4FE3C1';
const GOLD = '#FCC018';
const RED = '#FF5A4E';
const OUT = '#14101C';
const CYANRIM = '#7FD8FF';

// ─────────────────────────────── local helpers
/** WordPop centred on cx (Arabic: right edge computed from the real word widths + WordPop's own gaps) */
const Centered: React.FC<{t: number; id: string; words: PopWord[]; y: number; size: number; cx?: number; out?: number}> = ({t, id, words, y, size, cx = 960, out}) => {
  const ws = words.map((w) => textWidth(w.w, size));
  let total = 0;
  ws.forEach((w, i) => { total += w + (i < ws.length - 1 ? Math.max(size * 0.2, 0.085 * (w + ws[i + 1])) : 0); });
  return <WordPop t={t} id={id} words={words} y={y} size={size} right={cx + total / 2} out={out} />;
};

/** scale-around-a-point camera: world (cx, cy) lands on screen (sx, sy) at zoom z */
const camT = (cx: number, cy: number, z: number, sx = 960, sy = 540, rot = 0) =>
  `translate(${sx} ${sy}) rotate(${rot}) scale(${z}) translate(${-cx} ${-cy})`;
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
const pop = (t: number, at: number) => (t < at ? {s: 0, o: 0} : popRef(clamp01((t - at) / 0.3)));

/** Flow art by name, bottom-centred at (x, y) with height h — or the code fallback while the file is not there yet */
const ArtOr: React.FC<{name: string; x: number; y: number; h: number; ar?: number; children: React.ReactNode}> = ({name, x, y, h, ar, children}) => {
  const f = artFile(name);
  if (!f) return <>{children}</>;
  const a = ART[name]?.ar ?? ar ?? 1;
  return <image href={f} x={x - (h * a) / 2} y={y - h} width={h * a} height={h} preserveAspectRatio="xMidYMid meet" />;
};

/** the NAME CAPSULE — a glowing gold capsule holding the name you can't read: blurred glowing strokes (no letters).
 *  slots > 0 → that many letter slots (right → left); lit = how many are lit; firstLetter = the gold «س» in the right slot. */
const NameCapsule: React.FC<{t: number; id: string; x: number; y: number; w: number; h: number; slots?: number; lit?: number; firstLetter?: number; bright?: number}> = ({
  t, id, x, y, w, h, slots = 0, lit = 0, firstLetter = 0, bright = 1,
}) => {
  const g = uid('c03cap', id);
  const r = h / 2;
  const shimmer = 0.6 + 0.4 * Math.sin(t * 7.3) * Math.sin(t * 3.1 + 1);
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <linearGradient id={`${g}f`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE58A" />
          <stop offset="0.55" stopColor={GOLD} />
          <stop offset="1" stopColor="#C98A06" />
        </linearGradient>
        <filter id={`${g}b`} x="-50%" y="-80%" width="200%" height="260%"><feGaussianBlur stdDeviation={h * 0.22} /></filter>
        <filter id={`${g}s`} x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation={h * 0.05} /></filter>
      </defs>
      <rect x={-w / 2 - h * 0.15} y={-r - h * 0.15} width={w + h * 0.3} height={h * 1.3} rx={r * 1.15} fill={GOLD} opacity={Math.min(0.85, 0.55 * bright)} filter={`url(#${g}b)`} />
      <rect x={-w / 2} y={-r} width={w} height={h} rx={r} fill={`url(#${g}f)`} stroke={OUT} strokeWidth={Math.max(5, h * 0.07)} />
      <rect x={-w / 2 + r * 0.6} y={-r + h * 0.12} width={w - r * 1.2} height={h * 0.12} rx={h * 0.06} fill="#FFFFFF" opacity={0.55} />
      {slots === 0 ? (
        <g filter={`url(#${g}s)`} opacity={0.55 + 0.45 * shimmer}>
          {[0, 1, 2, 3, 4].map((i) => {
            const sx = -w * 0.33 + i * w * 0.165;
            return <path key={i} d={`M${sx - w * 0.05} ${h * 0.1} q${w * 0.03} ${-h * 0.42} ${w * 0.06} ${-h * 0.1} t${w * 0.04} ${h * 0.05}`} fill="none" stroke="#7A4A00" strokeWidth={h * 0.13} strokeLinecap="round" opacity={0.75} />;
          })}
        </g>
      ) : (
        Array.from({length: slots}, (_, i) => {
          const pad = h * 0.18, sw = (w - r * 0.9 - pad * (slots - 1)) / slots;
          const sx = w / 2 - r * 0.45 - sw / 2 - i * (sw + pad);
          const on = clamp01(lit - i);
          const fq = popRef(clamp01(firstLetter));
          return (
            <g key={i} transform={`translate(${sx} 0)`}>
              <rect x={-sw / 2} y={-h * 0.32} width={sw} height={h * 0.64} rx={h * 0.14} fill="#5A3A00" opacity={0.55} />
              <rect x={-sw / 2} y={-h * 0.32} width={sw} height={h * 0.64} rx={h * 0.14} fill="#FFF3C4" opacity={on * 0.95} stroke="#FFFFFF" strokeWidth={on > 0 ? 3 : 0} />
              {i === 0 && firstLetter > 0 ? (
                <g transform={`scale(${fq.s})`} opacity={fq.o}>
                  <text x={0} y={h * 0.02} fontSize={h * 0.62} fontWeight={800} fontFamily="Baloo Bhaijaan 2" textAnchor="middle" dominantBaseline="central" fill="#8A5A00">س</text>
                </g>
              ) : i > 0 && on > 0 ? (
                <path d={`M${-sw * 0.25} ${h * 0.04} q${sw * 0.15} ${-h * 0.3} ${sw * 0.3} 0 t${sw * 0.2} 0`} fill="none" stroke="#B07800" strokeWidth={h * 0.08} strokeLinecap="round" opacity={on * 0.7} filter={`url(#${g}s)`} />
              ) : null}
            </g>
          );
        })
      )}
    </g>
  );
};

/** a thought cloud with a dotted tail toward (tx, ty); p = pop progress (0..1) */
const ThoughtCloud: React.FC<{x: number; y: number; w: number; h: number; tx: number; ty: number; p: number; children?: React.ReactNode; id: string}> = ({x, y, w, h, tx, ty, p, children, id}) => {
  if (p <= 0) return null;
  const q = popRef(p);
  const g = uid('c03th', id);
  const puffs: [number, number, number][] = [];
  const n = 9;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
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

/** a café chair seen from the side (local: feet at 0, facing +x), like YouPerson sit="chair" */
const Chair: React.FC = () => (
  <g>
    <rect x={-96} y={-300} width={26} height={300} rx={10} fill="#6A4A3A" stroke={OUT} strokeWidth={7} />
    <rect x={-100} y={-104} width={220} height={26} rx={10} fill="#8A5E44" stroke={OUT} strokeWidth={7} />
    <rect x={92} y={-84} width={22} height={84} rx={8} fill="#6A4A3A" stroke={OUT} strokeWidth={6} />
  </g>
);

/** a StoryPerson sitting on a café chair (legs bent at the knee, like YouPerson sit) — the kit's StoryPerson has no sit */
const SitPerson: React.FC<React.ComponentProps<typeof StoryPerson> & {nod?: number; chair?: boolean}> = (props) => {
  const {x, y, s = 1, flip, id, nod = 0, chair = true} = props;
  const g = uid('c03sit', id);
  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <defs><clipPath id={`${g}c`}><rect x={-300} y={-700} width={600} height={606} /></clipPath></defs>
      <ellipse cx={30} cy={4} rx={140} ry={14} fill="#000" opacity={0.25} />
      {chair && <Chair />}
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
      <g clipPath={`url(#${g}c)`} transform={`rotate(${nod} 0 -100)`}>
        <StoryPerson {...props} x={0} y={0} s={1} flip={false} />
      </g>
    </g>
  );
};

/** a glowing name SASH across a StoryPerson's torso (local feet coords, s = the person's scale) — blurred glyphs */
const Sash: React.FC<{x: number; y: number; s: number; color: string; flip?: boolean; id: string; glint?: number}> = ({x, y, s, color, flip, id, glint = 0}) => {
  const g = uid('c03sash', id);
  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <defs><filter id={`${g}b`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={3} /></filter></defs>
      <path d="M-62 -238 L70 -112" stroke={OUT} strokeWidth={40} strokeLinecap="round" />
      <path d="M-62 -238 L70 -112" stroke={color} strokeWidth={28} strokeLinecap="round" />
      <path d="M-40 -212 l14 6 l6 -10 l12 14 l10 -4 l8 12 l12 -2 l6 10" fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.7} filter={`url(#${g}b)`} />
      {glint > 0 && <Sparkle x={10} y={-170} r={26 * glint} o={glint} color="#FFFFFF" />}
    </g>
  );
};

/** a floating rock island in the mind (top surface at y) */
const Island: React.FC<{x: number; y: number; w: number; t: number; id: string}> = ({x, y, w, t, id}) => {
  const g = uid('c03isl', id);
  const hw = w / 2;
  const body = `M${-hw} 0 Q${-hw * 0.9} ${w * 0.18} ${-hw * 0.55} ${w * 0.26} Q${-hw * 0.3} ${w * 0.5} 0 ${w * 0.62} Q${hw * 0.3} ${w * 0.48} ${hw * 0.58} ${w * 0.24} Q${hw * 0.92} ${w * 0.16} ${hw} 0 Z`;
  return (
    <g transform={`translate(${x} ${y + Math.sin(t * 1.4 + phaseOf(id)) * 5})`}>
      <defs>
        <linearGradient id={`${g}r`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1C4F57" /><stop offset="1" stopColor="#0A2228" /></linearGradient>
        <filter id={`${g}b`} x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation={14} /></filter>
      </defs>
      <ellipse cx={0} cy={4} rx={hw * 1.05} ry={26} fill={TEAL} opacity={0.35} filter={`url(#${g}b)`} />
      <path d={body} fill={`url(#${g}r)`} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M${-hw * 0.4} ${w * 0.14} L${-hw * 0.2} ${w * 0.34} M${hw * 0.3} ${w * 0.1} L${hw * 0.12} ${w * 0.3}`} stroke="#06171B" strokeWidth={6} strokeLinecap="round" />
      <ellipse cx={0} cy={0} rx={hw} ry={22} fill="#2C7C78" stroke={OUT} strokeWidth={8} />
      <ellipse cx={0} cy={-4} rx={hw * 0.92} ry={14} fill="none" stroke={TEAL} strokeWidth={4} opacity={0.75} />
      <path d={`M${-hw * 0.6} -10 Q0 -20 ${hw * 0.5} -12`} stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.25} fill="none" />
    </g>
  );
};

/** a coffee cup on its saucer (bottom-centred at 0,0, ≈ 90 wide at s 1), optional steam curls */
const CupDraw: React.FC<{t: number; s?: number; steam?: boolean; seed?: number}> = ({t, s = 1, steam = true, seed = 0}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={-6} rx={54} ry={11} fill="#E8E4F4" stroke={OUT} strokeWidth={5} />
    <path d="M-34 -62 H34 L28 -14 Q26 -8 18 -8 H-18 Q-26 -8 -28 -14 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <path d="M33 -52 q24 0 22 18 q-2 16 -26 14" fill="none" stroke={OUT} strokeWidth={7} strokeLinecap="round" />
    <path d="M33 -52 q24 0 22 18 q-2 16 -26 14" fill="none" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" />
    <ellipse cx={0} cy={-62} rx={33} ry={7} fill="#6A3A1E" stroke={OUT} strokeWidth={4} />
    <rect x={-24} y={-52} width={8} height={30} rx={4} fill="#DCD6EC" />
    {steam && [0, 1].map((i) => {
      const u = ((t * 0.55 + i * 0.5 + seed * 0.13) % 1);
      return (
        <path key={i} d={`M${-10 + i * 18} ${-70 - u * 70} q${-12} -18 0 -36 q12 -18 0 -36`} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.55 * Math.sin(u * Math.PI)} />
      );
    })}
  </g>
);
const Cup: React.FC<{t: number; x: number; y: number; s?: number; steam?: boolean; seed?: number}> = ({t, x, y, s = 1, steam = true, seed}) => (
  <g transform={`translate(${x} ${y})`}>
    <ArtOr name="coffee-cup" x={0} y={0} h={90 * s} ar={1.1}><CupDraw t={t} s={s} steam={steam} seed={seed} /></ArtOr>
    {steam && artFile('coffee-cup') && [0, 1].map((i) => {
      const u = ((t * 0.55 + i * 0.5) % 1);
      return <path key={i} d={`M${-10 + i * 18} ${-90 * s - u * 70} q-12 -18 0 -36 q12 -18 0 -36`} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.55 * Math.sin(u * Math.PI)} />;
    })}
  </g>
);

/** a round café table seen from the side: top at y (ellipse rx), pedestal down to the floor fy */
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

/** an empty table set (table + 2 chairs) — the cafe-table-set art when it lands, else drawn */
const TableSet: React.FC<{t: number; x: number; fy: number; s: number}> = ({t, x, fy, s}) => (
  <ArtOr name="cafe-table-set" x={x} y={fy} h={300 * s} ar={1.3}>
    <g transform={`translate(${x} ${fy}) scale(${s}) translate(${-x} ${-fy})`}>
      <g transform={`translate(${x - 190} ${fy})`}><Chair /></g>
      <g transform={`translate(${x + 190} ${fy}) scale(-1 1)`}><Chair /></g>
      <RoundTable x={x} y={fy - 190} fy={fy} rx={130} />
      <Cup t={t} x={x - 40} y={fy - 196} s={0.7} steam={false} />
    </g>
  </ArtOr>
);

// ─────────────────────────────── the CAFÉ (built) — world coords, wide enough for the S6 pull-back
const FLOOR = 880;
const YOU = {x: 790, y: 960, s: 1.15};
const FRIEND = {x: 1130, y: 960, s: 1.12};
type Guest = {key: string; role: StoryRole; x: number; y: number; s: number; flip?: boolean; stand?: boolean; behindCounter?: boolean};
/** everyone in the café, RIGHT → LEFT (the order the «س…» capsules pop) — the last one shrugs */
const GUESTS: Guest[] = [
  {key: 'g6', role: 'student', x: 1930, y: 960, s: 1.0, flip: true},
  {key: 'g5', role: 'sheikh', x: 1610, y: 960, s: 1.0},
  {key: 'fr', role: 'man', x: FRIEND.x, y: FRIEND.y, s: FRIEND.s, flip: true},
  {key: 'you', role: 'man', x: YOU.x, y: YOU.y, s: YOU.s},
  {key: 'g2', role: 'oldMan', x: 340, y: 960, s: 1.0, flip: true},
  {key: 'bar', role: 'worker', x: 210, y: 830, s: 1.0, behindCounter: true},
  {key: 'g1', role: 'woman', x: 40, y: 960, s: 1.0},
];
const headOf = (g: Guest) => ({x: g.x + (g.flip ? -4 : 4), y: g.y - 330 * g.s});

const StringLights: React.FC<{t: number; id: string}> = ({t, id}) => {
  const g = uid('c03sl', id);
  const posts = [-420, 60, 540, 1020, 1500, 1980, 2460];
  const pts: [number, number][] = [];
  for (let i = 0; i < posts.length - 1; i++) {
    const a = posts[i], b = posts[i + 1];
    for (let k = 0; k < 8; k++) {
      const u = (k + 0.5) / 8;
      pts.push([lerp(a, b, u), 70 + 70 * Math.sin(u * Math.PI)]);
    }
  }
  const d = posts.slice(0, -1).map((a, i) => `M${a} 70 Q${(a + posts[i + 1]) / 2} 210 ${posts[i + 1]} 70`).join(' ');
  return (
    <g>
      <defs><filter id={`${g}b`} x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation={10} /></filter></defs>
      <path d={d} fill="none" stroke="#1A0E08" strokeWidth={5} />
      {pts.map(([x, y], i) => {
        const tw = 0.75 + 0.25 * Math.sin(t * 2.2 + i * 1.7);
        return (
          <g key={i}>
            <circle cx={x} cy={y + 12} r={22} fill="#FFC46A" opacity={0.45 * tw} filter={`url(#${g}b)`} />
            <circle cx={x} cy={y + 12} r={9} fill="#FFE2A6" stroke={OUT} strokeWidth={3} />
          </g>
        );
      })}
    </g>
  );
};

/** the café set (back to front up to the floor; people drawn by CafeWorld) */
const CafeSet: React.FC<{t: number; id: string; menu?: number}> = ({t, id, menu = 1}) => {
  const g = uid('c03cafe', id);
  const win = {x: 1060, y: 150, w: 700, h: 450};
  return (
    <g>
      <defs>
        <linearGradient id={`${g}w`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3B2216" />
          <stop offset="1" stopColor="#5A3420" />
        </linearGradient>
        <linearGradient id={`${g}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#140E3A" />
          <stop offset="1" stopColor="#3A2A6A" />
        </linearGradient>
        <radialGradient id={`${g}pool`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFD58A" stopOpacity={0.5} />
          <stop offset="1" stopColor="#FFD58A" stopOpacity={0} />
        </radialGradient>
        <clipPath id={`${g}wc`}><rect x={win.x} y={win.y} width={win.w} height={win.h} rx={16} /></clipPath>
      </defs>
      {/* back wall + wainscot */}
      <rect x={-600} y={-400} width={3200} height={FLOOR + 400} fill={`url(#${g}w)`} />
      <rect x={-600} y={640} width={3200} height={FLOOR - 640} fill="#2E1A10" />
      <line x1={-600} y1={640} x2={2600} y2={640} stroke="#1A0E08" strokeWidth={8} />
      {Array.from({length: 26}, (_, i) => <line key={i} x1={-560 + i * 120} y1={648} x2={-560 + i * 120} y2={FLOOR} stroke="#1E1108" strokeWidth={4} opacity={0.7} />)}
      {/* the big window onto the night city */}
      <g clipPath={`url(#${g}wc)`}>
        <rect x={win.x} y={win.y} width={win.w} height={win.h} fill={`url(#${g}sky)`} />
        <circle cx={win.x + 560} cy={win.y + 90} r={34} fill="#FFF3C8" opacity={0.9} />
        <g transform={`translate(${win.x} ${win.y + 30}) scale(0.365)`}><NightCity t={t} id={`${id}-city`} base={1080} /></g>
        <path d={`M${win.x + 80} ${win.y} L${win.x + 220} ${win.y} L${win.x + 60} ${win.y + win.h} L${win.x - 80} ${win.y + win.h} Z`} fill="#FFFFFF" opacity={0.07} />
      </g>
      <rect x={win.x} y={win.y} width={win.w} height={win.h} rx={16} fill="none" stroke="#1A0E08" strokeWidth={18} />
      <line x1={win.x + win.w / 2} y1={win.y} x2={win.x + win.w / 2} y2={win.y + win.h} stroke="#1A0E08" strokeWidth={12} />
      <rect x={win.x - 24} y={win.y + win.h} width={win.w + 48} height={24} rx={8} fill="#6A4028" stroke={OUT} strokeWidth={6} />
      {/* a hanging plant + a framed picture on the right wall */}
      <rect x={1960} y={230} width={220} height={170} rx={10} fill="#2A4A5A" stroke="#C9963C" strokeWidth={12} />
      <path d="M1975 385 L2040 300 L2085 350 L2120 315 L2165 385 Z" fill="#3E7C8C" />
      <circle cx={2120} cy={275} r={20} fill="#FFE2A6" opacity={0.8} />
      {/* the menu board above the counter (chalk rows — no letters) */}
      <rect x={110} y={150} width={460} height={240} rx={14} fill="#1C2622" stroke="#6A4028" strokeWidth={14} />
      <rect x={110} y={150} width={460} height={240} rx={14} fill="none" stroke={OUT} strokeWidth={5} />
      <g opacity={menu}>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <path d={`M${160} ${200 + i * 50} h${220 - (i % 2) * 60}`} stroke="#E8F0EA" strokeWidth={9} strokeLinecap="round" opacity={0.75} />
            <circle cx={510} cy={200 + i * 50} r={9} fill="#FFD27A" opacity={0.8} />
          </g>
        ))}
      </g>
      {/* pendant lamp over YOUR table + its light pool */}
      <line x1={960} y1={-400} x2={960} y2={330} stroke="#1A0E08" strokeWidth={5} />
      <path d="M900 380 Q900 330 960 330 Q1020 330 1020 380 Z" fill="#C9963C" stroke={OUT} strokeWidth={6} />
      <ellipse cx={960} cy={382} rx={22} ry={8} fill="#FFF3C8" />
      <path d="M920 384 L1000 384 L1180 760 L740 760 Z" fill="#FFE2A6" opacity={0.08} />
      {/* the floor */}
      <rect x={-600} y={FLOOR} width={3200} height={600} fill="#2A170D" />
      {Array.from({length: 18}, (_, i) => <line key={i} x1={-560 + i * 180} y1={FLOOR} x2={-700 + i * 180} y2={1480} stroke="#1A0E08" strokeWidth={4} opacity={0.6} />)}
      <line x1={-600} y1={FLOOR} x2={2600} y2={FLOOR} stroke="#1A0E08" strokeWidth={8} />
      <ellipse cx={960} cy={965} rx={420} ry={60} fill={`url(#${g}pool)`} />
      {/* back table set under the window (decor) + a tall plant at the right */}
      <TableSet t={t} x={1440} fy={FLOOR + 6} s={0.7} />
      <g>
        <path d="M2250 960 L2215 860 H2345 L2310 960 Z" fill="#8A4A2A" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
        {[-60, -25, 10, 40, 70].map((a, i) => (
          <path key={i} d={`M2280 865 Q${2280 + a * 2} ${700 - i * 20} ${2280 + a * 3.4} ${620 + (i % 2) * 40}`} fill="none" stroke="#2F8F5A" strokeWidth={22} strokeLinecap="round" />
        ))}
      </g>
      <StringLights t={t} id={`${id}-sl`} />
    </g>
  );
};

/** the counter (drawn AFTER the barista so only his head + shoulders show above it) */
const Counter: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={40} y={600} width={600} height={FLOOR - 600} fill="#4A2A18" stroke={OUT} strokeWidth={8} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={70 + i * 145} y={630} width={115} height={220} rx={8} fill="#5A3420" stroke="#2A170D" strokeWidth={5} />)}
    <rect x={24} y={588} width={632} height={28} rx={8} fill="#7A4A2A" stroke={OUT} strokeWidth={7} />
    {/* espresso machine */}
    <g>
      <rect x={350} y={440} width={220} height={150} rx={14} fill="#C9CED8" stroke={OUT} strokeWidth={7} />
      <rect x={350} y={440} width={220} height={26} rx={10} fill={GOLD} stroke={OUT} strokeWidth={6} />
      <rect x={366} y={476} width={188} height={10} rx={5} fill="#FFFFFF" opacity={0.6} />
      {[410, 510].map((gx) => (
        <g key={gx}>
          <rect x={gx - 22} y={520} width={44} height={20} rx={6} fill="#3A3A48" stroke={OUT} strokeWidth={5} />
          <rect x={gx - 6} y={540} width={12} height={16} fill="#3A3A48" />
        </g>
      ))}
      <circle cx={460} cy={500} r={14} fill="#FFFFFF" stroke={OUT} strokeWidth={5} />
      {[0, 1, 2].map((i) => {
        const u = (t * 0.4 + i / 3) % 1;
        return <circle key={i} cx={370 + Math.sin(u * 6 + i) * 10} cy={430 - u * 120} r={10 + u * 22} fill="#FFFFFF" opacity={0.3 * Math.sin(u * Math.PI)} />;
      })}
    </g>
    {/* a stack of cups */}
    <g transform="translate(610 588)"><CupDraw t={t} s={0.55} steam={false} /></g>
  </g>
);

/** everyone in the café + the main table; `capsules` = the S6 «س…» capsules over every head (right → left from `at`) */
const CafeWorld: React.FC<{t: number; id: string; youPoses?: [number, 'talk' | 'idle' | 'up' | 'think' | 'point' | 'cheer'][]; capsAt?: number; shrugAt?: number; menu?: number; children?: React.ReactNode}> = ({
  t, id, youPoses, capsAt, shrugAt, menu,
  children,
}) => {
  const nod = Math.sin(t * 4.2) * 3 * (t >= T.nod && t < T.actor + 1 ? 1 : 0.3) + (t >= T.nod ? 6 * Math.sin(clamp01((t - T.nod) / 0.6) * Math.PI) : 0);
  const people = GUESTS.map((gu, i) => {
    const tt = t + i * 0.71;
    if (gu.key === 'you') return null;
    if (gu.key === 'fr') {
      return <SitPerson key={gu.key} x={gu.x} y={gu.y} s={gu.s} flip role="man" hat="ghutra" outfit="thobe" rim={CYANRIM} t={t} id={`${id}-friend`} pose={t < T.actor ? 'talk' : 'idle'} nod={nod} />;
    }
    if (gu.behindCounter) return null;
    if (gu.stand) return <StoryPerson key={gu.key} x={gu.x} y={gu.y} s={gu.s} flip={gu.flip} role={gu.role} rim={CYANRIM} t={tt} id={`${id}-${gu.key}`} prop="phone" />;
    const shrug = shrugAt !== undefined && i === GUESTS.length - 1 && t >= shrugAt;
    return <SitPerson key={gu.key} x={gu.x} y={gu.y} s={gu.s} flip={gu.flip} role={gu.role} rim={CYANRIM} t={tt} id={`${id}-${gu.key}`} pose={shrug ? 'up' : 'idle'} />;
  });
  const bar = GUESTS.find((g) => g.behindCounter) as Guest;
  return (
    <g>
      <CafeSet t={t} id={id} menu={menu} />
      <StoryPerson x={bar.x} y={bar.y} s={bar.s} role="worker" outfit="vest" hat="none" rim={CYANRIM} t={t + 2.3} id={`${id}-bar`} pose="hold" />
      <Counter t={t} />
      {/* the two side tables */}
      <RoundTable x={190} y={765} fy={965} rx={120} />
      <RoundTable x={1770} y={765} fy={965} rx={120} />
      {people}
      <YouPerson t={t} id={`${id}-you`} x={YOU.x} y={YOU.y} s={YOU.s} sit="chair" poses={youPoses} facepalm={t >= T.palm && t < T.s4 + 1} />
      {/* YOUR table in front of both of you + two coffees */}
      <RoundTable x={960} y={745} fy={965} rx={150} />
      <Cup t={t} x={905} y={737} seed={1} />
      <Cup t={t} x={1025} y={737} seed={2} />
      <Cup t={t} x={160} y={757} s={0.8} seed={3} />
      <Cup t={t} x={1800} y={757} s={0.8} seed={4} />
      {/* S6: a small teal «س…» capsule over every head, popping right → left */}
      {capsAt !== undefined && GUESTS.map((gu, i) => {
        const last = i === GUESTS.length - 1;
        const h = headOf(gu);
        if (last) {
          const sh = shrugAt !== undefined ? clamp01((t - shrugAt) / 0.25) : 0;
          return sh > 0 ? (
            <g key={gu.key} opacity={sh}><GlowText text="؟" x={h.x} y={h.y - 150 + Math.sin(t * 3) * 6} size={96} tone="white" id={`${id}-shrug`} /></g>
          ) : null;
        }
        const at = capsAt + i * 0.09;
        const q = pop(t, at);
        cueSfx('tick', `c03-capsule-${gu.key}`, t >= at && t < at + 0.2, h.x, {at, hit: 0.08});
        if (q.o <= 0) return null;
        const cy = h.y - 175 * Math.max(0.85, gu.s) - (i % 2) * 36 + Math.sin(t * 2 + i) * 4;
        return (
          <g key={gu.key} transform={`translate(${h.x} ${cy}) scale(${q.s})`} opacity={q.o}>
            <rect x={-100} y={-52} width={200} height={104} rx={52} fill="#0E3A40" opacity={0.5} transform="translate(0 6)" />
            <rect x={-100} y={-52} width={200} height={104} rx={52} fill="#C8FFF0" stroke={OUT} strokeWidth={7} />
            <rect x={-72} y={-42} width={144} height={12} rx={6} fill="#FFFFFF" opacity={0.7} />
            <text x={0} y={2} fontSize={74} fontWeight={800} fontFamily="Baloo Bhaijaan 2" textAnchor="middle" dominantBaseline="central" fill="#0E8C7A">س…</text>
          </g>
        );
      })}
      {children}
    </g>
  );
};

// ─────────────────────────────── S1 · 104.28 · «على طرف لساني» — the board, socket 2 lights
export const S1: React.FC<{t: number}> = ({t}) => {
  const fo = flyOut(t, 105.8, 0, 1);
  return (
    <BoardStage t={t} id="c03b1" board={BOARD}>
      <g transform={`translate(${fo.dx} ${fo.dy})`} opacity={fo.o}>
        <Centered t={t} id="c03t1" y={945} size={130}
          words={[{w: 'على', at: T.ala}, {w: 'طرف', at: T.tarf}, {w: 'لساني', at: T.lisani, tone: 'gold'}]} />
      </g>
    </BoardStage>
  );
};

// ─────────────────────────────── S2 · 105.90 · «تسولف مع خويك…» — the café, the actor you can't name
const S2CAM = {cx: 960, cy: 600, z: 1.2};
const youPosesCafe: [number, 'talk' | 'idle' | 'up' | 'think' | 'point' | 'cheer'][] = [[0, 'talk'], [T.actor + 0.1, 'think'], [T.yabda, 'up'], [T.s3, 'idle'], [T.touch - 0.1, 'up'], [T.sink + 0.1, 'idle']];
export const S2: React.FC<{t: number}> = ({t}) => {
  const k = ease.inOut(clamp01((t - T.s2) / 5.5));
  const z = lerp(1.12, S2CAM.z, k), cx = lerp(990, S2CAM.cx, k);
  const thoughtP = clamp01((t - T.actor) / 0.33);
  const thoughtOut = 1 - clamp01((t - (T.yabda - 0.2)) / 0.2);
  const clapK = t >= T.film ? pressIn((t - T.film) / 0.165) : {s: 1, o: 0};
  const clapRot = t >= T.film ? -24 * (1 - ease.out(clamp01((t - T.film) / 0.14))) : -24;
  const sinP = pop(t, T.sin);
  cueSfx('click', 'c03-clap', t >= T.film && t < T.film + 0.25, 420, {at: T.film + 0.1, hit: 0.05});
  return (
    <g>
      <g transform={camT(cx, S2CAM.cy, z)}>
        <CafeWorld t={t} id="c03cafe2" youPoses={youPosesCafe} />
      </g>
      {thoughtOut > 0 && (
        <g opacity={thoughtOut}>
          <ThoughtCloud id="c03th2" x={520} y={290} w={500} h={370} tx={720} ty={470} p={thoughtP}>
            <rect x={-130} y={-140} width={260} height={290} rx={14} fill="#FFF3C4" stroke={GOLD} strokeWidth={14} />
            <rect x={-130} y={-140} width={260} height={290} rx={14} fill="none" stroke={OUT} strokeWidth={5} />
            <StoryPerson x={0} y={250} s={0.78} role="man" outfit="suit" rim={GOLD} t={t} id="c03actor2" />
            <Sparkle x={86} y={-92} r={26 + 6 * Math.sin(t * 5)} o={1} color={GOLD} />
            {t >= T.film - 0.05 && (
              <g transform={`translate(-170 60) scale(${clapK.s})`} opacity={clapK.o}>
                <g transform={`rotate(${clapRot * 0.2})`}><ArtIcon name="film-clapper" s={150} /></g>
              </g>
            )}
          </ThoughtCloud>
        </g>
      )}
      <Bubble t={t} at={T.yabda} lines={['يبدا بحرف السين!']} x={760} y={300} tx={760} ty={470} size={64} />
      {sinP.o > 0 && (
        <g transform={`translate(320 300) scale(${sinP.s})`} opacity={sinP.o}>
          <GlowText text="س" x={0} y={0} size={150} tone="gold" id="c03sin" />
        </g>
      )}
    </g>
  );
};

// ─────────────────────────────── S3 · 111.45 · «الاسم موجود، تحسه، تلمسه تقريباً… بس مو راضي يطلع»
const CAP_HOME: [number, number] = [900, 430];
export const S3: React.FC<{t: number}> = ({t}) => {
  const [cx, cy, z] = camKeys(t, [[T.s3, S2CAM.cx, S2CAM.cy, S2CAM.z], [T.s3 + 0.75, 860, 560, 1.85], [T.palm + 0.4, 850, 560, 1.95]]);
  // the capsule: pops above the head, bobs, jiggles on «تقريباً», sinks into the head on «مو راضي يطلع»
  const bobY = Math.sin(t * 2.1) * 6;
  const jig = t > T.almost ? Math.sin((t - T.almost) * 26) * 12 * Math.exp(-(t - T.almost) * 3) : 0;
  const headW: [number, number] = [YOU.x + 4, YOU.y - 330 * YOU.s];
  const [px, py] = move(t, T.sink, CAP_HOME, headW, 0.5, ease.in);
  const sinkK = clamp01((t - T.sink) / 0.5);
  const capQ = pop(t, T.cap);
  const capO = 1 - clamp01((t - T.sink - 0.35) / 0.15);
  const shim = t >= T.feel ? Math.max(0, Math.sin(clamp01((t - T.feel) / 0.6) * Math.PI)) : 0;
  const gap = t >= T.touch && t < T.sink;
  cueSfx('sparkle', 'c03-cap-in', t >= T.cap && t < T.cap + 0.3, 1050, {at: T.cap, hit: 0.125});
  cueSfx('sparkle', 'c03-shimmer', t >= T.feel && t < T.feel + 0.3, 1050, {at: T.feel, hit: 0.15});
  // the gold «س» carried over from S2 flies into the capsule
  const sinFly = move(t, T.s3, [320, 300], [1040, 300], 0.45);
  const sinO = 1 - clamp01((t - T.s3 - 0.3) / 0.2);
  return (
    <g>
      <g transform={camT(cx, cy, z)}>
        <CafeWorld t={t} id="c03cafe3" youPoses={youPosesCafe} />
        {capO > 0 && capQ.o > 0 && (
          <g transform={`translate(${px + jig} ${py + bobY * (1 - sinkK)}) scale(${(1 - 0.75 * sinkK) * capQ.s})`} opacity={capQ.o * capO}>
            {shim > 0 && <ellipse cx={0} cy={0} rx={170} ry={70} fill={GOLD} opacity={0.35 * shim} filter="blur(16px)" />}
            <NameCapsule t={t} id="c03cap3" x={0} y={0} w={230} h={64} bright={1 + shim} />
          </g>
        )}
        {gap && [0, 1, 2, 3].map((i) => {
          const fr = Math.floor(t * 24) + i * 5;
          const o = rand(fr) > 0.35 ? 1 : 0.2;
          cueSfx('glitch', 'c03-zap', t >= T.touch && t < T.touch + 0.25, 960, {at: T.touch, hit: 0.05});
          return <Sparkle key={i} x={928 + (rand(fr * 3) - 0.5) * 40} y={500 + (rand(fr * 7) - 0.5) * 24} r={7 + rand(fr * 11) * 7} o={o} color={i % 2 ? '#FFE58A' : '#FFFFFF'} />;
        })}
      </g>
      {sinO > 0 && (
        <g transform={`translate(${sinFly[0]} ${sinFly[1]}) scale(${1 - 0.5 * clamp01((t - T.s3) / 0.5)})`} opacity={sinO}>
          <GlowText text="س" x={0} y={0} size={150} tone="gold" id="c03sin3" />
        </g>
      )}
      <Bubble t={t} at={T.yabda} lines={['يبدا بحرف السين!']} x={760} y={300} tx={760} ty={470} size={64} out={T.s3} />
      <Bubble t={t} at={T.dots} lines={['…']} x={1640} y={230} tx={1560} ty={330} size={72} />
    </g>
  );
};

// ─────────────────────────────── S4 + S5 · the teal reveal stage
const heroX = (t: number) => moveTo(t, T.calm, 1100, 1560, 0.6);
const heroH = (t: number) => moveTo(t, T.calm, 420, 330, 0.6);
const TealStage: React.FC<{t: number; id: string; children?: React.ReactNode}> = ({t, id, children}) => (
  <g>
    <MindWorld t={t} id={`${id}-mind`} tone="teal" calm={0.85} />
    <g opacity={0.75}><Rays t={t} id={`${id}-rays`} x={heroX(t)} y={470} tone="cyan" /></g>
    {children}
  </g>
);
const SinHero: React.FC<{t: number; bright?: number}> = ({t, bright = 0}) => {
  const x = heroX(t), h = heroH(t);
  return (
    <g>
      {bright > 0 && <circle cx={x} cy={470} r={h * 0.62} fill={TEAL} opacity={0.22 * bright} filter="blur(30px)" />}
      <g transform={`translate(${x - 1100} 0)`}>
        <g transform={`translate(1100 470) scale(${h / 420}) translate(-1100 -470)`}>
          <HeroObject t={t} at={T.hala} draw={(hh) => <BubbleSin s={hh} />} ar={1} x={1100} y={470} h={420} glow={TEAL} enter="rise" id="c03hero" />
        </g>
      </g>
    </g>
  );
};

// S4 · 115.85 · «هذي حالة لها اسم في علم النفس: حالة طرف اللسان»
export const S4: React.FC<{t: number}> = ({t}) => {
  // the capsule bursts back out of the dark as the hero: a small gold capsule shoots up and pops into the bubble-«س»
  const shoot = move(t, T.s4 + 0.02, [1100, 820], [1100, 470], 0.32, ease.out);
  const shootO = clamp01((t - T.s4) / 0.08) * (1 - clamp01((t - T.hala) / 0.1));
  return (
    <TealStage t={t} id="c03s4">
      {shootO > 0 && (
        <g opacity={shootO}>
          <NameCapsule t={t} id="c03cap4" x={shoot[0]} y={shoot[1]} w={200} h={58} bright={1.6} />
        </g>
      )}
      <NPill text="علم النفس" x={1100} y={150} size={48} kind="cyan" id="c03psy" p={(t - T.psych) / 0.3} />
      <RevealRing t={t} at={T.hala} x={1100} y={470} r={300} color={TEAL} />
      <SinHero t={t} />
      <Centered t={t} id="c03t4" y={900} size={130} cx={1140}
        words={[{w: 'حالة', at: T.w1}, {w: 'طرف', at: T.w2}, {w: 'اللسان', at: T.w3, tone: 'gold'}]} />
    </TealStage>
  );
};

// S5 · 119.65 · «وتطمّن، هي مو بداية زهايمر» — the grey brain gets the ✖ and flies out
export const S5: React.FC<{t: number}> = ({t}) => {
  const card = pop(t, T.alz);
  const fo = flyOut(t, T.alzX + 0.22, 0, 1, 0.3);
  const markK = t >= T.alzX ? pressIn((t - T.alzX) / 0.165) : {s: 1, o: 0};
  cueSfx('pop', 'c03-alz', t >= T.alz && t < T.alz + 0.3, 1000, {at: T.alz, hit: 0.125});
  return (
    <TealStage t={t} id="c03s5">
      <SinHero t={t} bright={clamp01((t - T.alzX - 0.2) / 0.3)} />
      {card.o > 0 && fo.o > 0 && (
        <g transform={`translate(${fo.dx} ${fo.dy})`} opacity={fo.o}>
          <g transform={`translate(1000 450) scale(${card.s})`} opacity={card.o * 0.92}>
            <circle r={200} fill="#9A9AA8" opacity={0.12} />
            {drawBrain(250, '#C8C8D0', '#8A8A96', '#5E5E6A')}
          </g>
          <NPill text="زهايمر" x={1000} y={690} size={48} kind="grey" id="c03alzp" p={(t - T.alz - 0.08) / 0.3} />
          {markK.o > 0 && (
            <g transform={`translate(1000 450) scale(${markK.s})`} opacity={markK.o}>
              <Mark kind="cross" x={0} y={0} r={110} />
            </g>
          )}
        </g>
      )}
    </TealStage>
  );
};

// ─────────────────────────────── S6 · 121.80 · «الأبحاث تقول إنها تجي لكل البشر تقريباً، بمعدل مرة في الأسبوع»
const TILE_Y = 200;
export const S6: React.FC<{t: number}> = ({t}) => {
  const [cx, cy, z] = camKeys(t, [[T.s6, 900, 600, 1.15], [T.s6 + 1.3, 980, 520, 0.86], [T.s7, 980, 520, 0.88]]);
  // the menu board's rows fly up into a strip of 7 day tiles (screen space)
  const boardScr: [number, number] = [960 + (340 - cx) * z, 540 + (270 - cy) * z];
  const menuO = 1 - clamp01((t - T.rate) / 0.2);
  const lit = clamp01((t - T.week) / 0.25);
  cueSfx('whoosh', 'c03-pull', t >= T.s6 && t < T.s6 + 0.3, 960, {at: T.s6 + 0.05, hit: 0.3});
  cueSfx('whoosh', 'c03-tiles', t >= T.rate && t < T.rate + 0.3, 960, {at: T.rate, hit: 0.25});
  cueSfx('sparkle', 'c03-week', t >= T.week && t < T.week + 0.3, 960, {at: T.week, hit: 0.125});
  return (
    <g>
      <g transform={camT(cx, cy, z)}>
        <CafeWorld t={t} id="c03cafe6" youPoses={[[0, 'idle']]} capsAt={T.all} shrugAt={T.almost2} menu={menuO} />
      </g>
      {t >= T.rate && Array.from({length: 7}, (_, i) => {
        const w = 118, gap = 18, x = 960 + (3 - i) * (w + gap);
        const [tx, ty] = move(t, T.rate + i * 0.05, boardScr, [x, TILE_Y], 0.5, ease.out);
        const g0 = clamp01((t - T.rate - i * 0.05) / 0.35);
        const on = i === 3 ? lit : 0;
        const sz = lerp(40, w, ease.out(g0));
        return (
          <g key={i} opacity={clamp01(g0 * 3)}>
            {on > 0 && <rect x={tx - sz / 2 - 14} y={ty - sz / 2 - 14} width={sz + 28} height={sz + 28} rx={30} fill={TEAL} opacity={0.45 * on} filter="blur(12px)" />}
            <rect x={tx - sz / 2} y={ty - sz / 2} width={sz} height={sz} rx={22} fill={on > 0 ? '#1E8F86' : '#123A48'} stroke={on > 0 ? '#C8FFF0' : '#3E7C8C'} strokeWidth={5} />
            <rect x={tx - sz / 2 + 12} y={ty - sz / 2 + 8} width={Math.max(0, sz - 24)} height={10} rx={5} fill="#FFFFFF" opacity={0.18} />
            {on > 0 && <g transform={`translate(${tx} ${ty}) scale(${popRef(on).s}) translate(${-tx} ${-ty})`} opacity={on}><BubbleSin x={tx} y={ty + 2} s={100} /></g>}
          </g>
        );
      })}
      <NPill text="مرة في الأسبوع" x={960} y={TILE_Y + 130} size={48} kind="white" id="c03week" p={(t - T.week - 0.1) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── S7 + S8 · ONE close shot on the capsule: «أول حرف… حوالي نص المرات… تطلع لحالها»
const CapsuleClose: React.FC<{t: number; disc?: boolean}> = ({t, disc}) => {
  const z = t < T.s8 ? 1 : lerp(1, 0.88, ease.inOut(clamp01((t - T.s8) / 0.7)));
  const cq = pop(t, T.s7 + 0.02);
  const first = clamp01((t - T.first) / 0.3);
  const lit = (t >= T.first ? 1 : 0) + clamp01((t - T.slots) / 0.6) * 4;
  const up = moveTo(t, T.free, 0, -90, 0.5, ease.out);
  const sp = clamp01((t - T.free) / 0.8);
  const headGlow = clamp01((t - T.real) / 0.25) * (1 - clamp01((t - T.first - 0.6) / 0.4));
  const you = {x: 960, y: 1430, s: 1.9};
  const head = {x: you.x + 4, y: you.y - 330 * you.s};
  cueSfx('sparkle', 'c03-cap7', t >= T.s7 + 0.02 && t < T.s7 + 0.3, 960, {at: T.s7 + 0.02, hit: 0.125});
  cueSfx('pop', 'c03-first', t >= T.first && t < T.first + 0.3, 1300, {at: T.first, hit: 0.125});
  [1, 2, 3, 4].forEach((i) => cueSfx('tick', `c03-slot${i}`, t >= T.slots + (i - 1) * 0.15 && t < T.slots + (i - 1) * 0.15 + 0.2, 1200 - i * 160, {at: T.slots + (i - 1) * 0.15, hit: 0.05}));
  cueSfx('ding', 'c03-free', t >= T.free && t < T.free + 0.3, 960, {at: T.free, hit: 0.05});
  return (
    <g>
      <rect x={-100} y={-100} width={2120} height={1280} fill="#2A1608" />
      <Bokeh t={t} n={34} color="#FFC46A" seed={5} />
      <g transform={`translate(960 540) scale(${z}) translate(-960 -540)`}>
        {headGlow > 0 && <circle cx={head.x} cy={head.y} r={78 * you.s + 26} fill="none" stroke={GOLD} strokeWidth={14} opacity={0.8 * headGlow} filter="blur(4px)" />}
        <YouPerson t={t} id="c03you7" x={you.x} y={you.y} s={you.s} poses={[[0, 'idle'], [T.real, 'up'], [T.first + 0.6, 'idle'], [T.free, 'cheer']]} />
        {cq.o > 0 && (
          <g transform={`translate(960 ${330 + up}) scale(${cq.s})`} opacity={cq.o}>
            <NameCapsule t={t} id="c03cap7" x={0} y={0} w={900} h={210} slots={5} lit={lit} firstLetter={first} bright={1 + sp} />
            {sp > 0 && sp < 1 && [0, 1, 2, 3, 4, 5].map((i) => {
              const ang = (i / 6) * Math.PI * 2 + 0.3, d = 300 + 260 * ease.out(sp);
              return <Sparkle key={i} x={Math.cos(ang) * d * 1.3} y={Math.sin(ang) * d * 0.5} r={28 * (1 - sp)} o={1 - sp} color={GOLD} />;
            })}
          </g>
        )}
      </g>
      {disc && <HalfDisc t={t} />}
    </g>
  );
};
const HalfDisc: React.FC<{t: number}> = ({t}) => {
  const fill = ease.out(clamp01((t - T.half) / 0.5));
  const q = pop(t, T.half - 0.25);
  const a = Math.PI * fill;
  const R = 125, dx = 310, dy = 640;
  const wedge = fill > 0 ? `M${dx} ${dy} L${dx} ${dy - R} A${R} ${R} 0 0 1 ${dx + Math.sin(a) * R} ${dy - Math.cos(a) * R} Z` : '';
  cueSfx('swish', 'c03-half', t >= T.half && t < T.half + 0.3, dx, {at: T.half, hit: 0.2});
  if (q.o <= 0) return null;
  return (
    <g>
      <g transform={`translate(${dx} ${dy}) scale(${q.s}) translate(${-dx} ${-dy})`} opacity={q.o}>
        <circle cx={dx} cy={dy} r={R + 20} fill={TEAL} opacity={0.2} />
        <circle cx={dx} cy={dy} r={R} fill="#0B2A33" stroke={OUT} strokeWidth={10} />
        {wedge && <path d={wedge} fill={TEAL} />}
        <circle cx={dx} cy={dy} r={R} fill="none" stroke={GOLD} strokeWidth={7} />
        <line x1={dx} y1={dy - R} x2={dx} y2={dy + R} stroke={OUT} strokeWidth={6} opacity={fill > 0.98 ? 1 : 0} />
      </g>
      <NPill text="حوالي نص المرات" x={dx + 20} y={dy + 200} size={52} kind="gold" id="c03half" p={(t - T.half - 0.15) / 0.3} />
    </g>
  );
};
export const S7: React.FC<{t: number}> = ({t}) => <CapsuleClose t={t} />;
export const S8: React.FC<{t: number}> = ({t}) => <CapsuleClose t={t} disc />;

// ─────────────────────────────── S9–S14 · ONE MindWorld: the meaning island (right), the sound island (left), the bridge
const CAPW = 520, CAPH = 150;
const MEAN = {x: 1450, y: 640, w: 440};
const SOUND = {x: 480, y: 640, w: 420};
const BR = {a: [1236, 634] as [number, number], m: [958, 690] as [number, number], b: [690, 634] as [number, number]};
const BRIDGE_D = smoothD([BR.a, BR.m, BR.b]);
const bridgeY = (x: number) => 634 + 56 * (1 - Math.pow((x - 963) / 273, 2));
const GAP = [916, 1002];
const MIND_CAM: [number, number, number, number][] = [
  [T.s9, 960, 540, 1.0], [T.s11, 960, 540, 1.0], [T.s11 + 0.8, 1330, 520, 1.3], [T.but, 1330, 520, 1.33],
  [T.but + 1.2, 1000, 560, 1.3], [T.s13, 1000, 560, 1.3], [T.s13 + 0.7, 880, 570, 1.2], [T.s14, 860, 570, 1.22],
  [T.s14 + 0.75, 600, 540, 1.45], [T.s15, 590, 540, 1.48],
];
const youMindX = (t: number) => {
  const a = moveTo(t, T.arrive, 1720, 1580, 0.8);
  return t < T.but + 0.15 ? a : moveTo(t, T.but + 0.15, 1580, 1066, 1.7);
};

const MindIslands: React.FC<{t: number}> = ({t}) => {
  // the islands peek up from below while the dive lands, then rise fully on their words
  const meanY = t < T.meaning ? moveTo(t, T.store - 0.15, 1250, 930, 0.6, ease.out) : moveTo(t, T.meaning, 930, MEAN.y, 0.55, ease.out);
  const soundY = t < T.sound ? moveTo(t, T.store - 0.05, 1250, 950, 0.6, ease.out) : moveTo(t, T.sound, 950, SOUND.y, 0.55, ease.out);
  cueSfx('whoosh', 'c03-isl-m', t >= T.meaning && t < T.meaning + 0.3, 1450, {at: T.meaning, hit: 0.3});
  cueSfx('whoosh', 'c03-isl-s', t >= T.sound && t < T.sound + 0.3, 480, {at: T.sound, hit: 0.3});
  const capIn = pop(t, T.store);
  cueSfx('sparkle', 'c03-cap-dive', t >= T.store && t < T.store + 0.3, 960, {at: T.store, hit: 0.125});
  const splitK = clamp01((t - T.split) / 0.6);
  const halfR = move(t, T.split, [990, 500], [1440, 470], 0.6);
  const halfL = move(t, T.split + 0.05, [930, 500], [500, 470], 0.6);
  const halfFadeR = 1 - clamp01((t - T.meaning - 0.2) / 0.25);
  const halfFadeL = 1 - clamp01((t - T.sound - 0.2) / 0.25);
  cueSfx('swish', 'c03-split', t >= T.split && t < T.split + 0.3, 960, {at: T.split, hit: 0.2});
  const frameLit = clamp01((t - T.who) / 0.3);
  const actorQ = pop(t, T.who + 0.05);
  const outline = ease.out(clamp01((t - T.looks) / 0.6));
  const clapK = t >= T.acted ? pressIn((t - T.acted) / 0.165) : {s: 1, o: 0};
  cueSfx('sparkle', 'c03-frame', t >= T.who && t < T.who + 0.3, 1420, {at: T.who, hit: 0.125});
  cueSfx('sparkle', 'c03-outline', t >= T.looks && t < T.looks + 0.3, 1420, {at: T.looks, hit: 0.3});
  const planks = Array.from({length: 15}, (_, i) => BR.a[0] - 22 - i * ((BR.a[0] - BR.b[0] - 44) / 14));
  const wave = (i: number) => 0.4 + 0.6 * Math.abs(Math.sin(t * 6 + i * 0.9));
  // «لحظياً»: the gap flickers on/off
  const flickOn = t >= T.flick && t < T.flick + 1.0 ? (Math.floor((t - T.flick) * 10) % 2 === 0 ? 1 : 0.15) : 0;
  return (
    <g>
      {t >= T.bridge - 0.1 && (
        <g>
          {planks.map((x, i) => {
            const at = T.bridge + i * 0.035;
            const q = pop(t, at);
            if (q.o <= 0) return null;
            const inGap = x > GAP[0] - 20 && x < GAP[1] + 20;
            const fall = inGap && t >= T.snap ? clamp01((t - T.snap) / 0.9) : 0;
            const y = bridgeY(x) + fall * fall * 700;
            const rot = fall * (i % 2 ? 70 : -55);
            if (fall >= 1) return null;
            return (
              <g key={i} transform={`translate(${x} ${y}) rotate(${rot}) scale(${q.s})`} opacity={q.o * (1 - fall)}>
                <rect x={-16} y={-12} width={32} height={30} rx={6} fill="#7FE9D6" stroke={OUT} strokeWidth={6} />
                <rect x={-12} y={-6} width={24} height={5} rx={2} fill="#FFFFFF" opacity={0.5} />
              </g>
            );
          })}
          <path d={BRIDGE_D} transform="translate(0 -34)" fill="none" stroke="#C8FFF0" strokeWidth={5} pathLength={1} opacity={0.8 * clamp01((t - T.bridge) / 0.5)} strokeDasharray={t >= T.snap ? '0.45 0.1 1' : undefined} />
          <NeuronPath t={t} id="c03np-a" at={T.bridge} d={BRIDGE_D} dur={0.8} color={TEAL} width={7} fail={T.snap} failAt={0.5} />
          <NeuronPath t={t} id="c03np-b" at={T.but} d={BRIDGE_D} dur={4.8} color="#FFFFFF" width={9} fail={T.snap} failAt={0.5} road={false} />
          <NeuronPath t={t} id="c03np-c" at={T.pulse - 0.5} d={BRIDGE_D} dur={1.1} color={RED} width={13} fail={T.snap} failAt={0.5} road={false} />
          {flickOn > 0 && (
            <g opacity={flickOn}>
              <ellipse cx={959} cy={bridgeY(959) - 4} rx={70} ry={26} fill={RED} opacity={0.55} filter="blur(8px)" />
              <path d={`M930 ${bridgeY(930) - 30} l14 20 l-10 8 l18 22 M990 ${bridgeY(990) - 30} l-12 18 l10 10 l-14 22`} stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}
      {t >= T.store - 0.15 && (
        <g>
          <Island x={MEAN.x} y={meanY} w={MEAN.w} t={t} id="c03im" />
          <g transform={`translate(0 ${meanY - MEAN.y})`}>
            <path d="M1380 640 L1400 560 M1460 640 L1440 560" stroke={OUT} strokeWidth={10} strokeLinecap="round" />
            {frameLit > 0 && <rect x={1300} y={300} width={240} height={290} rx={20} fill={GOLD} opacity={0.4 * frameLit} filter="blur(22px)" />}
            <rect x={1318} y={318} width={204} height={254} rx={10} fill={frameLit > 0 ? '#FFF3C4' : '#123A48'} stroke={GOLD} strokeWidth={16} />
            <rect x={1318} y={318} width={204} height={254} rx={10} fill="none" stroke={OUT} strokeWidth={5} />
            <rect x={1310} y={310} width={220} height={270} rx={14} fill="none" stroke={OUT} strokeWidth={5} />
            {actorQ.o > 0 && (
              <g>
                <defs><clipPath id="c03frameclip"><rect x={1326} y={326} width={188} height={238} rx={6} /></clipPath></defs>
                <g clipPath="url(#c03frameclip)" opacity={actorQ.o}>
                  <g transform={`translate(1420 600) scale(${actorQ.s}) translate(-1420 -600)`}>
                    <StoryPerson x={1420} y={640} s={0.68} role="man" outfit="suit" rim={GOLD} t={t} id="c03actor10" />
                  </g>
                </g>
                {outline > 0 && (
                  <path d="M1352 566 Q1356 470 1390 452 Q1366 430 1368 404 A53 53 0 1 1 1472 404 Q1474 430 1450 452 Q1484 470 1488 566"
                    fill="none" stroke={GOLD} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={`${outline} 1`} />
                )}
                <Sparkle x={1490} y={350} r={18 + 6 * Math.sin(t * 5)} o={1} color={GOLD} />
              </g>
            )}
            {clapK.o > 0 && (
              <g transform={`translate(1598 470) scale(${clapK.s})`} opacity={clapK.o}>
                <ArtIcon name="film-clapper" s={130} />
              </g>
            )}
          </g>
          <g opacity={1 - clamp01((t - T.but - 0.3) / 0.3)}><NPill text="المعنى" x={1180} y={meanY - 195} size={48} kind="white" id="c03pm" p={(t - T.meaning - 0.2) / 0.3} /></g>
        </g>
      )}
      {t >= T.store - 0.05 && (
        <g>
          <Island x={SOUND.x} y={soundY} w={SOUND.w} t={t} id="c03is" />
          <g transform={`translate(0 ${soundY - SOUND.y})`}>
            <rect x={418} y={420} width={124} height={214} rx={10} fill="#2C7C78" stroke={OUT} strokeWidth={8} />
            <path d="M432 634 V492 A48 48 0 0 1 528 492 V634 Z" fill="#C8FFF0" opacity={0.95} />
            <path d="M432 634 V492 A48 48 0 0 1 528 492 V634 Z" fill="none" stroke={OUT} strokeWidth={6} />
            <ellipse cx={480} cy={560} rx={80} ry={100} fill={TEAL} opacity={0.35} filter="blur(18px)" />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => {
              const h = 26 + 60 * wave(i);
              return <rect key={i} x={380 + i * 30 - 9} y={360 - h / 2} width={18} height={h} rx={9} fill={TEAL} stroke={OUT} strokeWidth={4} />;
            })}
          </g>
          <g opacity={1 - clamp01((t - T.but - 0.3) / 0.3)}><NPill text="الصوت" x={480} y={soundY - 400} size={48} kind="white" id="c03ps" p={(t - T.sound - 0.2) / 0.3} /></g>
        </g>
      )}
      {splitK < 1 || t < T.sound + 0.5 ? (
        <g>
          {t < T.split ? (
            <g transform={`translate(960 ${500 + Math.sin(t * 2) * 6}) scale(${capIn.s})`} opacity={capIn.o}>
              <NameCapsule t={t} id="c03cap9" x={0} y={0} w={CAPW} h={CAPH} bright={1.5} />
            </g>
          ) : (
            <>
              {halfFadeR > 0 && (
                <g opacity={halfFadeR}>
                  <defs><clipPath id="c03halfR"><rect x={0} y={-120} width={300} height={240} /></clipPath></defs>
                  <g transform={`translate(${halfR[0] - 50} ${halfR[1]}) rotate(${12 * splitK})`} clipPath="url(#c03halfR)">
                    <NameCapsule t={t} id="c03capR" x={0} y={0} w={CAPW} h={CAPH} bright={1.5} />
                  </g>
                </g>
              )}
              {halfFadeL > 0 && (
                <g opacity={halfFadeL}>
                  <defs><clipPath id="c03halfL"><rect x={-300} y={-120} width={300} height={240} /></clipPath></defs>
                  <g transform={`translate(${halfL[0] + 50} ${halfL[1]}) rotate(${-12 * splitK})`} clipPath="url(#c03halfL)">
                    <NameCapsule t={t} id="c03capL" x={0} y={0} w={CAPW} h={CAPH} bright={1.5} />
                  </g>
                </g>
              )}
            </>
          )}
        </g>
      ) : null}
    </g>
  );
};

/** tiny-you in the mind: walks onto the meaning island, then along the bridge to the gap, strains, then the shock */
const TinyYou: React.FC<{t: number}> = ({t}) => {
  if (t < T.arrive) return null;
  const x = youMindX(t);
  const y = x > BR.a[0] ? MEAN.y : bridgeY(x) - 6;
  const walking = (t > T.arrive && t < T.arrive + 0.8) || (t > T.but + 0.15 && t < T.but + 1.85);
  const strain = clamp01((t - T.press) / 0.15) * (1 - clamp01((t - T.decoy) / 0.3));
  const q = pop(t, T.arrive);
  cueSfx('pop', 'c03-tiny', t >= T.arrive && t < T.arrive + 0.3, 1650, {at: T.arrive, hit: 0.125});
  return (
    <g opacity={q.o}>
      <YouPerson t={t} id="c03tiny" x={x} y={y} s={0.48} flip pose={walking ? 'walk' : strain > 0 ? 'hold' : t > T.decoy ? 'shock' : 'idle'} walk={walking} />
      {strain > 0 && (
        <g opacity={strain}>
          {[-1, 0, 1].map((k) => (
            <path key={k} d={`M${x + k * 46} ${y - 215} l${k * 14} -24`} stroke={RED} strokeWidth={7} strokeLinecap="round" />
          ))}
          {[0, 1, 2].map((k) => {
            const u = clamp01((t - T.press - k * 0.12) / 0.8);
            return <circle key={k} cx={x + 20 + k * 14} cy={y - 210 - 90 * u} r={12 + 18 * u} fill="#FFFFFF" opacity={0.7 * (1 - u)} />;
          })}
        </g>
      )}
    </g>
  );
};

/** the DECOY — the wrong name (red rim, red sash) at the sound island's door */
const DecoySmall: React.FC<{t: number}> = ({t}) => {
  if (t < T.decoy) return null;
  const q = pop(t, T.decoy);
  const x = moveTo(t, T.block - 0.1, 610, 482, 0.45);
  const y = 640;
  const ghost = t >= T.close && t < T.block ? (rand(Math.floor(t * 16)) > 0.4 ? 0.6 : 0.15) : 0;
  const arms = t >= T.block;
  return (
    <g>
      {ghost > 0 && (
        <g opacity={ghost} transform="translate(10 -6)">
          <StoryPerson x={x} y={y} s={0.62} body={GOLD} rim={GOLD} t={t} id="c03ghost" flip />
        </g>
      )}
      <g transform={`translate(${x} ${y}) scale(${q.s}) translate(${-x} ${-y})`} opacity={q.o}>
        <StoryPerson x={x} y={y} s={0.62} role="man" body="#5A1A2A" rim={RED} t={t} id="c03decoy" pose={arms ? 'cheer' : 'idle'} flip />
        <Sash x={x} y={y} s={0.62} color={RED} flip id="c03sashs" />
      </g>
    </g>
  );
};

const MindScene: React.FC<{t: number; children?: React.ReactNode}> = ({t, children}) => {
  const [cx, cy, z] = camKeys(t, MIND_CAM);
  const redK = t >= T.red ? Math.exp(-(t - T.red) / 0.5) * clamp01((t - T.red) / 0.12) : 0;
  return (
    <g>
      <g transform={`translate(${-(cx - 960) * 0.25} 0)`}>
        <MindWorld t={t} id="c03mind9" tone="teal" floor />
      </g>
      <g transform={camT(cx, cy, z)}>
        <MindIslands t={t} />
        {children}
      </g>
      {redK > 0.01 && <rect x={-50} y={-50} width={2020} height={1180} fill={RED} opacity={0.32 * redK} />}
    </g>
  );
};

// S9 · 132.35 · «اللي يصير…» — the dive INTO your head
const DIVE = {x: 960, y: 1150, s: 2.4};
const headY = DIVE.y - 330 * DIVE.s;
export const S9: React.FC<{t: number}> = ({t}) => {
  const P = {at: T.dive, dur: 0.9, x: DIVE.x, y: headY, r: 78 * DIVE.s};
  const rimG = clamp01((t - T.s9) / 0.25);
  return (
    <g>
      <g transform={portalT(t, P)}>
        <rect x={-300} y={-300} width={2520} height={1680} fill="#2A1608" />
        <Bokeh t={t} n={30} color="#FFC46A" seed={3} />
        <YouPerson t={t} id="c03you9" x={DIVE.x} y={DIVE.y} s={DIVE.s} pose="think" />
        {rimG > 0 && <circle cx={DIVE.x + 4} cy={headY} r={78 * DIVE.s + 18} fill="none" stroke={TEAL} strokeWidth={12} opacity={0.75 * rimG} filter="blur(3px)" />}
      </g>
      <HeadPortal t={t} id="c03portal9" {...P} rim={TEAL}>
        <MindScene t={t} />
      </HeadPortal>
    </g>
  );
};
// S10 · 134.45 · «مرحلتين: معناها… وصوتها»
export const S10: React.FC<{t: number}> = ({t}) => <MindScene t={t} />;
// S11 · 137.55 · «انت وصلت للمعنى، تعرف مين الشخص وشكله ووش مثّل»
export const S11: React.FC<{t: number}> = ({t}) => <MindScene t={t}><TinyYou t={t} /></MindScene>;
// S12 · 141.40 · «بس الجسر… انقطع لحظياً»
export const S12: React.FC<{t: number}> = ({t}) => <MindScene t={t}><TinyYou t={t} /></MindScene>;
// S13 · 144.95 · «والمصيبة إن كل ما ضغطت على نفسك أكثر»
export const S13: React.FC<{t: number}> = ({t}) => <MindScene t={t}><TinyYou t={t} /></MindScene>;
// S14 · 147.55 · «يطلع لك اسم ثاني قريب منه ويسد الطريق»
export const S14: React.FC<{t: number}> = ({t}) => (
  <MindScene t={t}>
    <DecoySmall t={t} />
    <TinyYou t={t} />
  </MindScene>
);

// ─────────────────────────────── S15 · 150.70 ★ SIGNATURE — the wrong name is a bouncer, the right one squashed behind
const DOOR = {l: 680, r: 1236, top: 150};
const BouncerWorld: React.FC<{t: number}> = ({t}) => {
  const k = ease.inOut(clamp01((t - T.s15) / 3.35));
  const z = lerp(1.0, 1.35, k), cy = lerp(560, 620, k), rot = lerp(0, -1.5, k);
  const drop = t < T.plant ? -40 : -40 * (1 - ease.out(clamp01((t - T.plant) / 0.18)));
  const squashK = ease.out(clamp01((t - T.squash) / 0.18));
  const rq = clamp01((t - T.right) / 0.35);
  const bobUp = t >= T.right && t < T.squash ? Math.abs(Math.sin((t - T.right) * 6)) * -36 : 0;
  const rx = lerp(1140, 1168, squashK), ry = 1010 + (1 - ease.out(rq)) * 260 + bobUp;
  const sx = lerp(1, 0.55, squashK), sy = lerp(1, 1.08, squashK);
  const waveO = clamp01((t - T.wave) / 0.15);
  const dust = clamp01((t - T.plant) / 0.6);
  cueSfx('popup', 'c03-right', t >= T.right && t < T.right + 0.3, 1150, {at: T.right, hit: 0.2});
  return (
    <g transform={camT(980, cy, z, 960, 540, rot)}>
      <MindWorld t={t} id="c03mind15" tone="teal" calm={0.3} />
      <ellipse cx={960} cy={560} rx={360} ry={420} fill={TEAL} opacity={0.35} filter="blur(40px)" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
        const h = 60 + 150 * (0.4 + 0.6 * Math.abs(Math.sin(t * 5 + i * 0.8)));
        return <rect key={i} x={720 + i * 60 - 16} y={330 - h / 2} width={32} height={h} rx={16} fill="#9CF5E2" opacity={0.5} />;
      })}
      {rq > 0 && (
        <g transform={`translate(${rx} ${ry}) scale(${sx} ${sy})`} opacity={clamp01(rq * 3)}>
          <StoryPerson x={0} y={0} s={0.93} body="#E8A21A" rim={GOLD} t={t} id="c03right" pose={t >= T.squash ? 'up' : 'idle'} flip />
          <Sash x={0} y={0} s={0.93} color={GOLD} flip id="c03sashg" glint={t >= T.squash ? 0.6 + 0.4 * Math.sin(t * 9) : 0} />
        </g>
      )}
      <g transform={`translate(0 ${drop})`}>
        <ellipse cx={960} cy={1062} rx={250} ry={26} fill="#000" opacity={0.35} />
        <StoryPerson x={960} y={1060} s={1.72} role="man" body="#5A1A2A" rim={RED} t={t} id="c03bouncer" pose="hold" />
        <Sash x={960} y={1060} s={1.72} color={RED} id="c03sashb" />
      </g>
      {dust > 0 && dust < 1 && [-1, 1].map((sd) => [0, 1, 2].map((i) => (
        <circle key={`${sd}${i}`} cx={960 + sd * (190 + i * 40 + 90 * dust)} cy={1050 - i * 14 - 30 * dust} r={16 + 20 * dust} fill="#C8FFF0" opacity={0.5 * (1 - dust)} />
      )))}
      {waveO > 0 && (
        <g opacity={waveO} transform={`translate(${1112 + Math.sin(t * 14) * 14} ${650 + Math.cos(t * 14) * 4})`}>
          <circle r={26} fill="#16121F" stroke={GOLD} strokeWidth={7} />
          <Sparkle x={30} y={-26} r={14} o={0.9} color={GOLD} />
        </g>
      )}
      <path d={`M-400 -400 H2320 V1500 H${DOOR.r} V${DOOR.top + 160} A${(DOOR.r - DOOR.l) / 2} 220 0 0 0 ${DOOR.l} ${DOOR.top + 160} V1500 H-400 Z`} fill="#0D3138" stroke={OUT} strokeWidth={12} />
      <path d={`M${DOOR.r} 1500 V${DOOR.top + 160} A${(DOOR.r - DOOR.l) / 2} 220 0 0 0 ${DOOR.l} ${DOOR.top + 160} V1500`} fill="none" stroke={TEAL} strokeWidth={8} opacity={0.85} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} opacity={0.5}>
          <path d={`M${DOOR.l - 160} ${330 + i * 190} H${DOOR.l - 20}`} stroke="#06171B" strokeWidth={6} />
          <path d={`M${DOOR.r + 20} ${420 + i * 190} H${DOOR.r + 160}`} stroke="#06171B" strokeWidth={6} />
        </g>
      ))}
      <NPill text="الاسم الصح" x={1420} y={300} size={48} kind="gold" id="c03rightp" p={(t - T.right - 0.25) / 0.3} />
    </g>
  );
};
export const S15: React.FC<{t: number}> = ({t}) => <BouncerWorld t={t} />;

// ─────────────────────────────── S16 · 154.05 · reverse portal → the BUILT night bedroom: 3 AM, the name bursts out
const LIE = {x: 560, y: 1050, s: 1.15};
const lieHead = {x: LIE.x + 232 * LIE.s, y: LIE.y - 226 * LIE.s, r: 70 * LIE.s};
const BedroomSet: React.FC<{t: number}> = ({t}) => {
  const win = {x: 150, y: 120, w: 520, h: 380};
  return (
    <g>
      <defs>
        <linearGradient id="c03bedwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141A3E" /><stop offset="1" stopColor="#222A5A" /></linearGradient>
        <linearGradient id="c03bedsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A0C2A" /><stop offset="1" stopColor="#2A2A6A" /></linearGradient>
        <clipPath id="c03bedwin"><rect x={win.x} y={win.y} width={win.w} height={win.h} rx={14} /></clipPath>
        <radialGradient id="c03moonl" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#BFD4FF" stopOpacity={0.35} /><stop offset="1" stopColor="#BFD4FF" stopOpacity={0} /></radialGradient>
      </defs>
      <rect x={-300} y={-300} width={2520} height={1220} fill="url(#c03bedwall)" />
      {/* window: moon + city lights */}
      <g clipPath="url(#c03bedwin)">
        <rect x={win.x} y={win.y} width={win.w} height={win.h} fill="url(#c03bedsky)" />
        <circle cx={win.x + 380} cy={win.y + 100} r={52} fill="#F4F1DC" />
        <circle cx={win.x + 400} cy={win.y + 88} r={44} fill="#1A1E4A" opacity={0.0} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={win.x + 40 + rand(i * 3) * 440} cy={win.y + 30 + rand(i * 5) * 140} r={2.5} fill="#FFFFFF" opacity={0.5 + 0.5 * Math.sin(t * 2 + i)} />)}
        <g transform={`translate(${win.x} ${win.y + 60}) scale(0.27)`}><NightCity t={t} id="c03bedcity" base={1080} /></g>
      </g>
      <rect x={win.x} y={win.y} width={win.w} height={win.h} rx={14} fill="none" stroke="#0A0C20" strokeWidth={16} />
      <line x1={win.x + win.w / 2} y1={win.y} x2={win.x + win.w / 2} y2={win.y + win.h} stroke="#0A0C20" strokeWidth={10} />
      <path d={`M${win.x - 50} ${win.y - 30} Q${win.x - 10} ${win.y + 200} ${win.x - 40} ${win.y + win.h + 40} L${win.x - 90} ${win.y + win.h + 40} L${win.x - 90} ${win.y - 30} Z`} fill="#3A3A7A" stroke={OUT} strokeWidth={6} />
      <path d={`M${win.x + win.w + 50} ${win.y - 30} Q${win.x + win.w + 10} ${win.y + 200} ${win.x + win.w + 40} ${win.y + win.h + 40} L${win.x + win.w + 90} ${win.y + win.h + 40} L${win.x + win.w + 90} ${win.y - 30} Z`} fill="#3A3A7A" stroke={OUT} strokeWidth={6} />
      <path d={`M${win.x} ${win.y + win.h} L${win.x + win.w} ${win.y + win.h} L${win.x + win.w + 340} 1060 L${win.x + 120} 1060 Z`} fill="url(#c03moonl)" />
      {/* a framed picture + a shelf */}
      <rect x={1470} y={170} width={200} height={150} rx={8} fill="#2C3A6A" stroke="#8A7AC0" strokeWidth={10} />
      <path d="M1480 310 L1540 240 L1580 280 L1610 250 L1660 310 Z" fill="#4A5A9A" />
      <rect x={1700} y={390} width={300} height={22} rx={6} fill="#3A2A5A" stroke={OUT} strokeWidth={6} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={1720 + i * 40} y={318 - (i % 2) * 14} width={30} height={72 + (i % 2) * 14} rx={4} fill={['#6A4AA8', '#3E7C8C', '#A84A6A', '#4A6AA8'][i]} stroke={OUT} strokeWidth={4} />)}
      {/* floor */}
      <rect x={-300} y={920} width={2520} height={500} fill="#1A1C3E" />
      <line x1={-300} y1={920} x2={2220} y2={920} stroke="#0A0C20" strokeWidth={8} />
      {/* a floor lamp, switched off */}
      <g>
        <rect x={1338} y={500} width={12} height={460} fill="#2A2A48" stroke={OUT} strokeWidth={4} />
        <path d="M1290 500 L1400 500 L1375 420 L1315 420 Z" fill="#4A4A7A" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
        <ellipse cx={1344} cy={962} rx={60} ry={12} fill="#2A2A48" stroke={OUT} strokeWidth={5} />
      </g>
    </g>
  );
};
/** the thought-cloud memory: the café table later — empty chairs, two cold cups, the friend gone */
const EmptyCafe: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-300} y={-200} width={600} height={420} fill="#4A2A1A" />
    <rect x={-300} y={70} width={600} height={160} fill="#2A170D" />
    <rect x={40} y={-150} width={180} height={150} rx={8} fill="#1A1446" stroke="#1A0E08" strokeWidth={8} />
    <g transform="translate(0 50) scale(0.55)">
      <g transform="translate(-230 160)"><Chair /></g>
      <g transform="translate(230 160) scale(-1 1)"><Chair /></g>
      <RoundTable x={0} y={-30} fy={160} rx={150} />
      <Cup t={t} x={-55} y={-38} steam={false} />
      <Cup t={t} x={60} y={-38} steam={false} />
    </g>
  </g>
);
const Bedroom: React.FC<{t: number}> = ({t}) => {
  const up = t >= T.burst;
  const upK = ease.out(clamp01((t - T.burst) / 0.2));
  const wrig = clamp01((t - T.glow) / 0.3) * (1 - clamp01((t - T.burst) / 0.05));
  const clockGlow = clamp01((t - T.clock) / 0.25);
  const cu = clamp01((t - T.burst) / 0.7);
  const [kx, ky] = move(t, T.burst, [lieHead.x, lieHead.y], [lieHead.x - 230, lieHead.y - 470], 0.7, ease.out);
  const thoughtP = clamp01((t - T.after) / 0.33);
  const glance = t >= T.after ? clamp01((t - T.after) / 0.3) : 0;
  cueSfx('sparkle', 'c03-wriggle', t >= T.glow && t < T.glow + 0.3, lieHead.x, {at: T.glow, hit: 0.125});
  cueSfx('pop', 'c03-cork', t >= T.burst && t < T.burst + 0.3, lieHead.x, {at: T.burst, hit: 0.05});
  return (
    <g>
      <BedroomSet t={t} />
      <g>
        <rect x={1000} y={830} width={190} height={130} rx={10} fill="#3A2A5A" stroke={OUT} strokeWidth={8} />
        <rect x={985} y={815} width={220} height={30} rx={8} fill="#4E3A74" stroke={OUT} strokeWidth={8} />
        <rect x={1030} y={880} width={130} height={10} rx={5} fill="#1E1438" />
        {clockGlow > 0 && <circle cx={1095} cy={815 - 88} r={120} fill={GOLD} opacity={0.35 * clockGlow} filter="blur(24px)" />}
        <g transform={`translate(1095 ${815 - 88}) rotate(${t >= T.clock ? Math.sin(t * Math.PI * 2) * 2 : 0})`}>
          <ArtIcon name="alarm-clock" s={180} />
        </g>
      </g>
      {!up ? (
        <YouPerson t={t} id="c03lie" x={LIE.x} y={LIE.y} s={LIE.s} lie flip />
      ) : (
        <g transform={`translate(${LIE.x} ${LIE.y}) scale(${-LIE.s} ${LIE.s})`}>
          <ellipse cx={0} cy={4} rx={360} ry={18} fill="#000" opacity={0.25} />
          <rect x={-360} y={-330} width={34} height={330} rx={12} fill="#5A3A6A" stroke={OUT} strokeWidth={8} />
          <rect x={-330} y={-96} width={672} height={56} rx={12} fill="#4A3058" stroke={OUT} strokeWidth={8} />
          {[-310, 312].map((lx) => <rect key={lx} x={lx} y={-44} width={26} height={44} rx={6} fill="#3A2448" stroke={OUT} strokeWidth={6} />)}
          <rect x={-326} y={-156} width={664} height={66} rx={20} fill="#E8E4F4" stroke={OUT} strokeWidth={8} />
          <ellipse cx={-250} cy={-176} rx={80} ry={32} fill="#FFFFFF" stroke={OUT} strokeWidth={7} />
          <g transform={`translate(0 ${(1 - upK) * 90})`}>
            <YouPerson t={t} id="c03situp" x={-170} y={-60} s={1} pose="shock" glance={glance} />
          </g>
          <path d="M-262 -96 Q-270 -246 -200 -250 Q-80 -258 10 -236 Q120 -220 230 -206 Q320 -196 330 -150 L330 -96 Z" fill="#3B4FA8" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
          {[-60, 60, 180].map((bx) => <path key={bx} d={`M${bx} -150 Q${bx + 10} -190 ${bx + 4} -220`} fill="none" stroke="#5A70D0" strokeWidth={10} strokeLinecap="round" opacity={0.7} />)}
        </g>
      )}
      {wrig > 0 && (
        <g opacity={wrig}>
          <circle cx={lieHead.x + 40 + Math.sin(t * 11) * 10} cy={lieHead.y - 50 + Math.cos(t * 9) * 8} r={30} fill={GOLD} opacity={0.45} filter="blur(10px)" />
          <Sparkle x={lieHead.x + 40 + Math.sin(t * 11) * 10} y={lieHead.y - 50 + Math.cos(t * 9) * 8} r={16} o={0.9} color={GOLD} />
        </g>
      )}
      {up && (
        <g transform={`translate(${kx} ${ky}) rotate(${25 - 25 * cu})`}>
          <NameCapsule t={t} id="c03cap16" x={0} y={0} w={300} h={88} bright={1.6} />
          {cu < 1 && [0, 1, 2, 3, 4].map((i) => {
            const a = Math.PI * (0.55 + i * 0.22), d = 40 + 160 * cu;
            return <Sparkle key={i} x={-Math.cos(a) * d * 0.4 - 140 * (1 - cu)} y={Math.sin(a) * d * 0.4 + 160 * (1 - cu)} r={22 * (1 - cu)} o={1 - cu} color={GOLD} />;
          })}
        </g>
      )}
      <NPill text="3 الفجر" x={1095} y={560} size={52} kind="gold" id="c03am" p={(t - T.burst) / 0.3} />
      <Bubble t={t} at={T.burst + 0.12} lines={['!']} x={960} y={420} tx={890} ty={540} size={72} />
      <ThoughtCloud id="c03th16" x={1480} y={330} w={560} h={380} tx={1000} ty={470} p={thoughtP}>
        <EmptyCafe t={t} />
      </ThoughtCloud>
    </g>
  );
};
export const S16: React.FC<{t: number}> = ({t}) => {
  const P = {at: T.s16, dur: 0.9, x: lieHead.x, y: lieHead.y, r: lieHead.r, reverse: true};
  const inPortal = t < T.s16 + 0.9;
  return (
    <g>
      <g transform={inPortal ? portalT(t, P) : undefined}>
        <Bedroom t={t} />
      </g>
      {inPortal && (
        <HeadPortal t={t} id="c03portal16" {...P} rim={TEAL}>
          <BouncerWorld t={t} />
        </HeadPortal>
      )}
      <Flash t={t} at={T.burst} strength={0.3} />
    </g>
  );
};

// ─────────────────────────────── S17 · 157.65 · back to the board — «طرف اللسان» snaps into socket 2
export const S17: React.FC<{t: number}> = ({t}) => <BoardStage t={t} id="c03b17" board={BOARD} />;
