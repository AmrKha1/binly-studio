// Custom shots for C03 «على طرف لساني» (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning
// the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
import React from 'react';
import {staticFile} from 'remotion';
import {clamp01, ease, flyOut, lerp, phaseOf, popRef, pressIn, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, NPill, RevealRing, Sparkle, WordPop, textWidth} from '../../../kit/night';
import type {PopWord} from '../../../kit/night';
import {Bokeh, Bubble, Flash, HeroObject, Mark, Rays} from '../../../kit/night-fx';
import {HoloRing, ScienceWorld, StoryPerson} from '../../../kit/night-worlds';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {ArtIcon, BoardStage, BubbleSin, HeadPortal, MindWorld, NeuronPath, YouPerson, drawBrain, portalT, smoothD} from '../shared';
import type {BrainBoardProps} from '../shared';
import boardJson from '../../../../videos/ar-weird-brain/board.json';

const BOARD = boardJson as unknown as Omit<BrainBoardProps, 't' | 'id'>;

const T = {
  s1: 108.98, // «على طرف لساني» (title)
  tarf: 109.41, // «طرف»
  lisani: 109.8, // «لساني»
  s2: 110.32, // «تسولف»
  actor: 111.48, // «ذاك الممثل»
  film: 113.2, // «ذاك الفيلم»
  yabda: 114.84, // «يبدا بحرف»
  sin: 115.18, // «السين»
  s3: 115.88, // «الاسم موجود»
  feel: 116.94, // «تحسه»
  touch: 117.97, // «تلمسه»
  almost: 118.64, // «تقريباً»
  sink: 119.46, // «مو راضي يطلع»
  palm: 119.76,
  s4: 120.32, // reveal
  psych: 121.76, // «علم النفس»
  hala: 122.42, // «حالة»
  tarf2: 123.18, // «طرف»
  lisan: 123.52, // «اللسان»
  s5: 124.0, // «وتطمّن»
  alz: 125.44, // «بداية زهايمر»
  alzX: 125.72, // «زهايمر» ✖
  s6: 126.16,
  crowd: 127.16, // «إنها تجي»
  all: 127.78, // «لكل البشر»
  almost2: 128.64, // «تقريباً»
  rate: 129.26, // «بمعدل»
  week: 130.0, // «مرة في الأسبوع»
  s7: 130.74,
  first: 132.56, // «أول حرف»
  half: 133.54, // «حوالي نص»
  free: 135.2, // «تطلع لحالها»
  s8: 136.28, // «اللي يصير»
  dive: 136.52, // «يصير» (HeadPortal)
  store: 137.48, // «يخزن»
  s9: 138.4,
  split: 138.48, // «مرحلتين»
  meaning: 139.1, // «معناها»
  sound: 140.18, // «وصوتها»
  bridge: 140.8,
  s10: 141.48, // «انت وصلت»
  who: 142.74, // «تعرف مين»
  looks: 143.92, // «وشكله»
  acted: 144.56, // «ووش مثّل»
  but: 145.66, // «بس الجسر»
  snap: 147.66, // «انقطع»
  moment: 148.2, // «لحظياً»
  s11: 148.74,
  press: 150.14, // «ضغطت»
  decoy: 151.36, // «يطلع لك اسم ثاني»
  close: 152.64, // «قريب منه»
  block: 153.26, // «ويسد الطريق»
  s12: 154.04,
  plant: 154.38, // «واقف»
  right: 155.76, // «والاسم الصح»
  squash: 156.84, // «محشور»
  wave: 157.1, // «وراه»
  s13: 157.3, // reverse portal
  quiet: 157.64,
  glow: 158.62, // «الاسم»
  clock: 160.1, // «الساعة»
  burst: 160.28, // «3»
  after: 161.02, // «بعد ما خلاص»
  s14: 161.4,
};

const TEAL = '#4FE3C1';
const GOLD = '#FCC018';
const RED = '#FF5A4E';
const OUT = '#14101C';
const CYANRIM = '#7FD8FF';
const CAFE = 'ar-weird-brain/bg/cafe-evening.jpg';
const BED = 'ar-weird-brain/bg/bedroom-2am.jpg';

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
const pop = (t: number, at: number) => popRef((t - at) / 0.3);

/** the NAME CAPSULE — a glowing gold capsule holding the name you can't read: blurred glowing strokes (no letters).
 *  slots > 0 → that many letter slots (right → left); lit = how many are lit (0..slots, fractional = fading in);
 *  firstLetter = the gold «س» in the right slot. */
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
      <rect x={-w / 2 - h * 0.15} y={-r - h * 0.15} width={w + h * 0.3} height={h * 1.3} rx={r * 1.15} fill={GOLD} opacity={0.55 * bright} filter={`url(#${g}b)`} />
      <rect x={-w / 2} y={-r} width={w} height={h} rx={r} fill={`url(#${g}f)`} stroke={OUT} strokeWidth={Math.max(5, h * 0.07)} />
      <rect x={-w / 2 + r * 0.6} y={-r + h * 0.12} width={w - r * 1.2} height={h * 0.12} rx={h * 0.06} fill="#FFFFFF" opacity={0.55} />
      {slots === 0 ? (
        // blurred glowing strokes (no readable letters), flickering in and out
        <g filter={`url(#${g}s)`} opacity={0.55 + 0.45 * shimmer}>
          {[0, 1, 2, 3, 4].map((i) => {
            const sx = -w * 0.33 + i * w * 0.165;
            return <path key={i} d={`M${sx - w * 0.05} ${h * 0.1} q${w * 0.03} ${-h * 0.42} ${w * 0.06} ${-h * 0.1} t${w * 0.04} ${h * 0.05}`} fill="none" stroke="#7A4A00" strokeWidth={h * 0.13} strokeLinecap="round" opacity={0.75} />;
          })}
        </g>
      ) : (
        Array.from({length: slots}, (_, i) => {
          // i = 0 is the RIGHT slot (Arabic reads right → left)
          const pad = h * 0.18, sw = (w - r * 0.9 - pad * (slots - 1)) / slots;
          const sx = w / 2 - r * 0.45 - sw / 2 - i * (sw + pad);
          const on = clamp01(lit - i);
          return (
            <g key={i} transform={`translate(${sx} 0)`}>
              <rect x={-sw / 2} y={-h * 0.32} width={sw} height={h * 0.64} rx={h * 0.14} fill="#5A3A00" opacity={0.55} />
              <rect x={-sw / 2} y={-h * 0.32} width={sw} height={h * 0.64} rx={h * 0.14} fill="#FFF3C4" opacity={on * 0.95} stroke="#FFFFFF" strokeWidth={on > 0 ? 3 : 0} />
              {i === 0 && firstLetter > 0 ? (
                <g transform={`scale(${popRef(firstLetter).s})`} opacity={popRef(firstLetter).o}>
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

/** a thought cloud with a dotted tail toward (tx, ty); p = pop progress */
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

/** StoryPerson sitting on a chair edge (legs bent at the knee, like YouPerson sit) — the kit's StoryPerson has no sit */
const SitPerson: React.FC<React.ComponentProps<typeof StoryPerson> & {nod?: number}> = (props) => {
  const {x, y, s = 1, flip, id, nod = 0} = props;
  const g = uid('c03sit', id);
  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <defs><clipPath id={`${g}c`}><rect x={-300} y={-700} width={600} height={606} /></clipPath></defs>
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

// ─────────────────────────────── S1 · 108.98 · «على طرف لساني» — the board, socket 2 lights
export const S1: React.FC<{t: number}> = ({t}) => {
  const fo = flyOut(t, 110.2, 0, 1);
  return (
    <BoardStage t={t} id="c03b1" board={BOARD}>
      <g transform={`translate(${fo.dx} ${fo.dy})`} opacity={fo.o}>
        <Centered t={t} id="c03t1" y={950} size={120}
          words={[{w: 'على', at: T.s1}, {w: 'طرف', at: T.tarf}, {w: 'لساني', at: T.lisani, tone: 'gold'}]} />
      </g>
    </BoardStage>
  );
};

// ─────────────────────────────── the cafe (S2 wide, S3 close) — one world, the plate fixed, our camera moves
const YOU = {x: 1262, y: 960, s: 1.05};
const FRIEND = {x: 1712, y: 960, s: 1.02};
const capAt = (t: number): [number, number, number, number] => {
  // world position of the name capsule above your head + scale + opacity
  const base: [number, number] = [1395, 498];
  const bobY = Math.sin(t * 2.1) * 6;
  const jig = t > T.almost ? Math.sin((t - T.almost) * 26) * 10 * Math.exp(-(t - T.almost) * 3) : 0;
  const [sx, sy] = move(t, T.sink, base, [YOU.x, YOU.y - 330 * YOU.s], 0.5, ease.in);
  const sinkK = clamp01((t - T.sink) / 0.5);
  return [sx + jig, sy + bobY * (1 - sinkK), 1 - 0.75 * sinkK, 1 - clamp01((t - T.sink - 0.35) / 0.15)];
};

const CafeWorld: React.FC<{t: number; close?: boolean}> = ({t, close}) => {
  const youPoses: [number, 'talk' | 'idle' | 'up' | 'think'][] = [[0, 'talk'], [T.actor + 0.1, 'think'], [T.yabda, 'up'], [T.s3, 'idle'], [T.feel, 'up'], [T.sink + 0.1, 'idle']];
  const nod = Math.sin(t * 4.2) * 3 * (t < T.actor ? 1 : 0.4);
  const [cx, cy, cs, co] = capAt(t);
  const capP = close ? pop(t, T.s3 + 0.05) : {s: 0, o: 0};
  if (close) {
    cueSfx('sparkle', 'c03-cap-in', t >= T.s3 + 0.05 && t < T.s3 + 0.3, 1100, {at: T.s3 + 0.05, hit: 0.125});
  }
  const gap = close && t >= T.touch && t < T.sink;
  return (
    <g>
      <PlateWorld t={t} src={CAFE} id="c03cafe" look="natural" from={{x: 0.5, y: 0.5, s: 1}} to={{x: 0.5, y: 0.5, s: 1}} />
      <PlateFx t={t} kind="dust" density={0.6} color="#FFD27A" />
      <SitPerson x={FRIEND.x} y={FRIEND.y} s={FRIEND.s} flip role="man" hat="ghutra" outfit="thobe" rim={CYANRIM} t={t} id="c03friend" pose={t < T.actor ? 'talk' : 'idle'} nod={nod} />
      <YouPerson t={t} id="c03you" x={YOU.x} y={YOU.y} s={YOU.s} sit="none" poses={youPoses} facepalm={t >= T.palm} />
      {close && co > 0 && (
        <g transform={`translate(${cx} ${cy}) scale(${cs * capP.s})`} opacity={capP.o * co}>
          <NameCapsule t={t} id="c03cap3" x={0} y={0} w={230} h={64} />
        </g>
      )}
      {gap && (
        <g>
          {[0, 1, 2, 3].map((i) => {
            const fr = Math.floor(t * 24) + i * 5;
            const o = rand(fr) > 0.35 ? 1 : 0.2;
            return <Sparkle key={i} x={1398 + (rand(fr * 3) - 0.5) * 50} y={556 + (rand(fr * 7) - 0.5) * 18} r={9 + rand(fr * 11) * 9} o={o} color={i % 2 ? '#FFE58A' : '#FFFFFF'} />;
          })}
        </g>
      )}
    </g>
  );
};

// S2 · 110.32 · «تسولف» — you + your friend at the cafe; the actor you can't name
export const S2: React.FC<{t: number}> = ({t}) => {
  const k = ease.inOut(clamp01((t - T.s2) / 5.6));
  const z = lerp(1.16, 1.24, k), cx = lerp(1140, 1090, k);
  const thoughtP = clamp01((t - T.actor) / 0.33);
  const thoughtOut = 1 - clamp01((t - (T.yabda - 0.2)) / 0.2);
  const clapK = t >= T.film ? pressIn((t - T.film) / 0.165) : {s: 1, o: 0};
  const clapRot = t >= T.film ? -24 * (1 - ease.out(clamp01((t - T.film) / 0.14))) : -24;
  const sinP = pop(t, T.sin);
  return (
    <g>
      <g transform={camT(cx, 600, z)}>
        <CafeWorld t={t} />
      </g>
      {thoughtOut > 0 && (
        <g opacity={thoughtOut}>
          <ThoughtCloud id="c03th2" x={700} y={330} w={500} h={380} tx={1185} ty={560} p={thoughtP}>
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
      <Bubble t={t} at={T.yabda} lines={['يبدا بحرف السين!']} x={760} y={430} tx={1150} ty={560} size={64} />
      {sinP.o > 0 && (
        <g transform={`translate(330 420) scale(${sinP.s})`} opacity={sinP.o}>
          <GlowText text="س" x={0} y={0} size={160} tone="gold" id="c03sin" />
        </g>
      )}
    </g>
  );
};

// S3 · 115.88 · «الاسم موجود» — close: the name floats above your head, the hand almost touches it, it sinks back
export const S3: React.FC<{t: number}> = ({t}) => {
  const k = ease.inOut(clamp01((t - T.s3) / 4.4));
  const z = lerp(1.85, 1.98, k);
  cueSfx('pop', 'c03-dots', t >= 118.0 && t < 118.3, 1700, {at: 118.0, hit: 0.14});
  return (
    <g>
      <g transform={camT(1330, 560, z, 960, 500)}>
        <CafeWorld t={t} close />
      </g>
      <Bubble t={t} at={118.0} lines={['…']} x={1700} y={250} tx={1740} ty={330} size={64} />
    </g>
  );
};

// ─────────────────────────────── S4 + S5 · the teal reveal stage
const heroX = (t: number) => moveTo(t, T.s5 + 0.05, 1100, 1560, 0.6);
const heroH = (t: number) => moveTo(t, T.s5 + 0.05, 420, 330, 0.6);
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

// S4 · 120.32 · «علم النفس … حالة طرف اللسان»
export const S4: React.FC<{t: number}> = ({t}) => (
  <TealStage t={t} id="c03s4">
    {/* before the name: a faint «؟» seed glowing where the hero will rise */}
    {t < T.hala + 0.2 && (
      <g opacity={(1 - clamp01((t - T.hala) / 0.2)) * clamp01((t - T.s4 - 0.1) / 0.4)} transform={`translate(1100 470) scale(${0.9 + 0.05 * Math.sin(t * 3)})`}>
        <circle r={120} fill={TEAL} opacity={0.18} />
        <GlowText text="؟" x={0} y={0} size={170} tone="cyan" id="c03q4" />
      </g>
    )}
    <NPill text="علم النفس" x={1100} y={150} size={48} kind="white" id="c03psy" p={(t - T.psych) / 0.3} />
    <RevealRing t={t} at={T.hala} x={1100} y={470} r={300} color={TEAL} />
    <SinHero t={t} />
    <Centered t={t} id="c03t4" y={900} size={120} cx={1140}
      words={[{w: 'حالة', at: T.hala}, {w: 'طرف', at: T.tarf2}, {w: 'اللسان', at: T.lisan, tone: 'gold'}]} />
  </TealStage>
);

// S5 · 124.00 · «وتطمّن… مو بداية زهايمر» — the grey brain gets the ✖ and flies out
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
          <g transform={`translate(980 450) scale(${card.s})`} opacity={card.o * 0.92}>
            <circle r={200} fill="#9A9AA8" opacity={0.12} />
            {drawBrain(250, '#C8C8D0', '#8A8A96', '#5E5E6A')}
          </g>
          <NPill text="زهايمر" x={980} y={690} size={48} kind="grey" id="c03alzp" p={(t - T.alz - 0.08) / 0.3} />
          {markK.o > 0 && (
            <g transform={`translate(980 450) scale(${markK.s})`} opacity={markK.o}>
              <Mark kind="cross" x={0} y={0} r={110} />
            </g>
          )}
        </g>
      )}
    </TealStage>
  );
};

// ─────────────────────────────── S6 · 126.16 · «إنها تجي لكل البشر تقريباً… بمعدل مرة في الأسبوع»
const CROWD: {role: 'man' | 'woman' | 'oldMan' | 'child' | 'sheikh' | 'worker' | 'arabWoman' | 'student' | 'teacher' | 'doctor' | 'chef' | 'businessman'}[] = [
  {role: 'man'}, {role: 'woman'}, {role: 'oldMan'}, {role: 'child'}, {role: 'sheikh'}, {role: 'worker'},
  {role: 'arabWoman'}, {role: 'student'}, {role: 'doctor'}, {role: 'chef'}, {role: 'businessman'}, {role: 'teacher'},
];
export const S6: React.FC<{t: number}> = ({t}) => {
  const n = CROWD.length, x0 = 170, x1 = 1750;
  const tilesY = moveTo(t, T.rate, -160, 230, 0.5, ease.out);
  const lit = clamp01((t - T.week) / 0.25);
  cueSfx('pop', 'c03-crowd', t >= T.crowd && t < T.crowd + 0.3, 960, {at: T.crowd, hit: 0.125});
  cueSfx('whoosh', 'c03-tiles', t >= T.rate && t < T.rate + 0.3, 960, {at: T.rate, hit: 0.25});
  return (
    <g>
      <ScienceWorld t={t} id="c03sci6" />
      <ellipse cx={960} cy={860} rx={900} ry={60} fill={TEAL} opacity={0.12} />
      {CROWD.map((c, i) => {
        // pop in right → left
        const x = x1 - (i * (x1 - x0)) / (n - 1);
        const at = T.crowd + i * 0.05;
        const q = pop(t, at);
        if (q.o <= 0) return null;
        const last = i === n - 1;
        const bAt = T.all + i * 0.06;
        const bq = pop(t, bAt);
        if (i % 3 === 0) cueSfx('tick', `c03-bub-${i}`, t >= bAt && t < bAt + 0.2, x, {at: bAt, hit: 0.1});
        const shrug = last && t >= T.almost2;
        return (
          <g key={i}>
            <g transform={`translate(${x} 860) scale(${q.s}) translate(${-x} -860)`} opacity={q.o}>
              <StoryPerson x={x} y={860} s={0.6} role={c.role} rim={CYANRIM} t={t + i * 0.7} id={`c03cr${i}`} pose={shrug ? 'think' : 'idle'} />
            </g>
            {!last && bq.o > 0 && (
              <g transform={`translate(${x + 16} 560) scale(${bq.s})`} opacity={bq.o}>
                <path d="M-62 -40 Q-62 -58 -44 -58 H44 Q62 -58 62 -40 V12 Q62 30 44 30 H-4 L-26 50 L-22 30 H-44 Q-62 30 -62 12 Z" fill="#E8FFF8" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
                <text x={0} y={-12} fontSize={48} fontWeight={800} fontFamily="Baloo Bhaijaan 2" textAnchor="middle" dominantBaseline="central" fill="#0E8C7A">س…</text>
              </g>
            )}
            {shrug && (
              <g opacity={clamp01((t - T.almost2) / 0.2)}>
                <GlowText text="؟" x={x} y={575 + Math.sin(t * 3) * 6} size={80} tone="white" id="c03shrug" />
              </g>
            )}
          </g>
        );
      })}
      {t >= T.rate && (
        <g transform={`translate(0 ${tilesY - 230})`}>
          {Array.from({length: 7}, (_, i) => {
            const w = 124, gap = 20, x = 960 + (3 - i) * (w + gap);
            const on = i === 3 ? lit : 0;
            return (
              <g key={i}>
                {on > 0 && <rect x={x - w / 2 - 14} y={230 - w / 2 - 14} width={w + 28} height={w + 28} rx={30} fill={TEAL} opacity={0.4 * on} filter="blur(12px)" />}
                <rect x={x - w / 2} y={230 - w / 2} width={w} height={w} rx={22} fill={on > 0 ? '#1E8F86' : '#123A48'} stroke={on > 0 ? '#C8FFF0' : '#3E7C8C'} strokeWidth={5} />
                <rect x={x - w / 2 + 12} y={230 - w / 2 + 8} width={w - 24} height={10} rx={5} fill="#FFFFFF" opacity={0.18} />
                {on > 0 && <g transform={`translate(${x} 230) scale(${popRef(on).s}) translate(${-x} -230)`} opacity={on}><BubbleSin x={x} y={232} s={104} /></g>}
              </g>
            );
          })}
        </g>
      )}
      <NPill text="مرة في الأسبوع" x={960} y={375} size={48} kind="white" id="c03week" p={(t - T.week - 0.1) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── S7 · 130.74 · «أول حرف… حوالي نص المرات… تطلع لحالها»
export const S7: React.FC<{t: number}> = ({t}) => {
  const cq = pop(t, T.s7 + 0.08);
  const first = clamp01((t - T.first) / 0.3);
  const lit = (t >= T.first ? 1 : 0) + clamp01((t - T.free) / 0.6) * 4;
  const up = moveTo(t, T.free + 0.6, 0, -110, 0.5, ease.out);
  const fill = ease.out(clamp01((t - T.half) / 0.5));
  const discQ = pop(t, T.half - 0.25);
  const a = Math.PI * fill; // half disc = 180°
  const R = 130, dx = 400, dy = 470;
  const wedge = fill > 0 ? `M${dx} ${dy} L${dx} ${dy - R} A${R} ${R} 0 0 1 ${dx + Math.sin(a) * R} ${dy - Math.cos(a) * R} Z` : '';
  cueSfx('sparkle', 'c03-cap7', t >= T.s7 + 0.08 && t < T.s7 + 0.3, 1150, {at: T.s7 + 0.08, hit: 0.125});
  cueSfx('pop', 'c03-first', t >= T.first && t < T.first + 0.3, 1450, {at: T.first, hit: 0.125});
  cueSfx('swish', 'c03-half', t >= T.half && t < T.half + 0.3, 400, {at: T.half, hit: 0.2});
  [1, 2, 3, 4].forEach((i) => cueSfx('tick', `c03-slot${i}`, t >= T.free + (i - 1) * 0.15 && t < T.free + (i - 1) * 0.15 + 0.2, 1150 - i * 120, {at: T.free + (i - 1) * 0.15, hit: 0.05}));
  const sp = clamp01((t - T.free - 0.6) / 0.8);
  return (
    <g>
      <ScienceWorld t={t} id="c03sci7" />
      <HoloRing x={1150} y={700} rx={480} t={t} />
      {cq.o > 0 && (
        <g transform={`translate(1150 ${470 + up}) scale(${cq.s})`} opacity={cq.o}>
          <NameCapsule t={t} id="c03cap7" x={0} y={0} w={840} h={210} slots={5} lit={lit} firstLetter={first} bright={1 + sp} />
          {sp > 0 && sp < 1 && [0, 1, 2, 3, 4, 5].map((i) => {
            const ang = (i / 6) * Math.PI * 2 + 0.3, d = 300 + 260 * ease.out(sp);
            return <Sparkle key={i} x={Math.cos(ang) * d * 1.3} y={Math.sin(ang) * d * 0.5} r={28 * (1 - sp)} o={1 - sp} color={GOLD} />;
          })}
        </g>
      )}
      {discQ.o > 0 && (
        <g transform={`translate(${dx} ${dy}) scale(${discQ.s}) translate(${-dx} ${-dy})`} opacity={discQ.o}>
          <circle cx={dx} cy={dy} r={R + 18} fill={TEAL} opacity={0.18} />
          <circle cx={dx} cy={dy} r={R} fill="#0B2A33" stroke={OUT} strokeWidth={10} />
          {wedge && <path d={wedge} fill={TEAL} />}
          <circle cx={dx} cy={dy} r={R} fill="none" stroke="#C8FFF0" strokeWidth={5} />
          <line x1={dx} y1={dy - R} x2={dx} y2={dy + R} stroke={OUT} strokeWidth={6} opacity={fill > 0.98 ? 1 : 0} />
        </g>
      )}
      <NPill text="حوالي نص المرات" x={dx} y={dy + 215} size={48} kind="gold" id="c03half" p={(t - T.half - 0.15) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── S8 · 136.28 · «اللي يصير…» — the dive INTO your head
const DIVE = {x: 960, y: 1150, s: 2.4};
const headY = DIVE.y - 330 * DIVE.s; // ≈ 358
export const S8: React.FC<{t: number}> = ({t}) => {
  const P = {at: T.dive, dur: 0.9, x: DIVE.x, y: headY, r: 78 * DIVE.s};
  return (
    <g>
      <g transform={portalT(t, P)}>
        <rect x={-200} y={-200} width={2320} height={1480} fill="#2A1608" />
        <Bokeh t={t} n={30} color="#FFC46A" seed={3} />
        <YouPerson t={t} id="c03you8" x={DIVE.x} y={DIVE.y} s={DIVE.s} pose="think" />
      </g>
      <HeadPortal t={t} id="c03portal8" {...P} rim={TEAL}>
        <MindScene t={t} />
      </HeadPortal>
    </g>
  );
};

// ─────────────────────────────── S9–S11 · ONE MindWorld: the meaning island (right), the sound island (left), the bridge
const CAPW = 520, CAPH = 150, CAP_IN = 136.95; // the word card: big + glowing, pops inside the portal window as the dive lands
const MEAN = {x: 1450, y: 640, w: 440};
const SOUND = {x: 480, y: 640, w: 420};
const BR = {a: [1236, 634] as [number, number], m: [958, 690] as [number, number], b: [690, 634] as [number, number]};
const BRIDGE_D = smoothD([BR.a, BR.m, BR.b]);
const bridgeY = (x: number) => 634 + 56 * (1 - Math.pow((x - 963) / 273, 2));
const GAP = [916, 1002];
const MIND_CAM: [number, number, number, number][] = [
  [T.s9, 960, 540, 1.0], [T.s10 - 0.1, 960, 540, 1.0], [T.s10 + 0.8, 1330, 520, 1.3], [T.but, 1330, 520, 1.33],
  [T.but + 1.3, 1000, 560, 1.3], [T.s11, 1000, 560, 1.3], [T.s11 + 0.9, 800, 560, 1.22], [T.s12, 760, 560, 1.26],
];
const youMindX = (t: number) => {
  const a = moveTo(t, T.s10, 1720, 1580, 0.8);
  return t < T.but + 0.15 ? a : moveTo(t, T.but + 0.15, 1580, 1066, 1.7);
};

const MindIslands: React.FC<{t: number}> = ({t}) => {
  // the islands already peek up from below while the dive lands, then rise fully on their words
  const meanY = t < T.meaning ? moveTo(t, T.store - 0.15, 1250, 930, 0.6, ease.out) : moveTo(t, T.meaning, 930, MEAN.y, 0.55, ease.out);
  const soundY = t < T.sound ? moveTo(t, T.store - 0.05, 1250, 950, 0.6, ease.out) : moveTo(t, T.sound, 950, SOUND.y, 0.55, ease.out);
  cueSfx('whoosh', 'c03-isl-m', t >= T.meaning && t < T.meaning + 0.3, 1450, {at: T.meaning, hit: 0.3});
  cueSfx('whoosh', 'c03-isl-s', t >= T.sound && t < T.sound + 0.3, 480, {at: T.sound, hit: 0.3});
  // split halves of the word card
  const capIn = pop(t, CAP_IN);
  cueSfx("sparkle", "c03-cap-dive", t >= CAP_IN && t < CAP_IN + 0.3, 960, {at: CAP_IN, hit: 0.125});
  const splitK = clamp01((t - T.split) / 0.6);
  const halfR = move(t, T.split, [990, 500], [1440, 470], 0.6);
  const halfL = move(t, T.split + 0.05, [930, 500], [500, 470], 0.6);
  const halfFadeR = 1 - clamp01((t - T.meaning - 0.2) / 0.25);
  const halfFadeL = 1 - clamp01((t - T.sound - 0.2) / 0.25);
  cueSfx('swish', 'c03-split', t >= T.split && t < T.split + 0.3, 960, {at: T.split, hit: 0.2});
  // the frame on the meaning island
  const frameLit = clamp01((t - T.who) / 0.3);
  const actorQ = pop(t, T.who + 0.05);
  const outline = ease.out(clamp01((t - T.looks) / 0.6));
  const clapK = t >= T.acted ? pressIn((t - T.acted) / 0.165) : {s: 1, o: 0};
  cueSfx('sparkle', 'c03-frame', t >= T.who && t < T.who + 0.3, 1420, {at: T.who, hit: 0.125});
  cueSfx('sparkle', 'c03-outline', t >= T.looks && t < T.looks + 0.3, 1420, {at: T.looks, hit: 0.3});
  // planks
  const planks = Array.from({length: 15}, (_, i) => {
    const x = BR.a[0] - 22 - i * ((BR.a[0] - BR.b[0] - 44) / 14);
    return x;
  });
  const wave = (i: number) => 0.4 + 0.6 * Math.abs(Math.sin(t * 6 + i * 0.9));
  return (
    <g>
      {/* the bridge (under the islands' edges) */}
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
          <NeuronPath t={t} id="c03np-b" at={T.but} d={BRIDGE_D} dur={4.0} color="#FFFFFF" width={9} fail={T.snap} failAt={0.5} road={false} />
          <NeuronPath t={t} id="c03np-c" at={T.press + 0.05} d={BRIDGE_D} dur={1.1} color={RED} width={12} fail={T.snap} failAt={0.5} road={false} />
        </g>
      )}
      {/* MEANING island (right) */}
      {t >= T.store - 0.15 && (
        <g>
          <Island x={MEAN.x} y={meanY} w={MEAN.w} t={t} id="c03im" />
          <g transform={`translate(0 ${meanY - MEAN.y})`}>
            {/* easel + gold picture frame */}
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
          <NPill text="المعنى" x={1180} y={meanY - 195} size={48} kind="white" id="c03pm" p={(t - T.meaning - 0.2) / 0.3} />
        </g>
      )}
      {/* SOUND island (left): a small glowing doorway + sound-wave bars */}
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
          <NPill text="الصوت" x={480} y={soundY - 400} size={48} kind="white" id="c03ps" p={(t - T.sound - 0.2) / 0.3} />
        </g>
      )}
      {/* the word card's two halves flying to their islands */}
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

const MindScene: React.FC<{t: number; children?: React.ReactNode}> = ({t, children}) => {
  const [cx, cy, z] = camKeys(t, MIND_CAM);
  return (
    <g>
      <g transform={`translate(${-(cx - 960) * 0.25} 0)`}>
        <MindWorld t={t} id="c03mind9" tone="teal" />
      </g>
      <g transform={camT(cx, cy, z)}>
        <MindIslands t={t} />
        {children}
      </g>
    </g>
  );
};

/** tiny-you in the mind: walks onto the meaning island, then along the bridge to the gap */
const TinyYou: React.FC<{t: number}> = ({t}) => {
  if (t < T.s10) return null;
  const x = youMindX(t);
  const y = x > BR.a[0] ? MEAN.y : bridgeY(x) - 6;
  const walking = (t > T.s10 && t < T.s10 + 0.8) || (t > T.but + 0.15 && t < T.but + 1.85);
  const strain = clamp01((t - T.press) / 0.15) * (1 - clamp01((t - T.decoy) / 0.3));
  const q = pop(t, T.s10);
  return (
    <g opacity={q.o}>
      <YouPerson t={t} id="c03tiny" x={x} y={y} s={0.44} flip pose={walking ? 'walk' : strain > 0 ? 'hold' : t > T.decoy ? 'shock' : 'idle'} walk={walking} />
      {strain > 0 && (
        <g opacity={strain}>
          {[-1, 0, 1].map((k) => (
            <path key={k} d={`M${x + k * 46} ${y - 205 - Math.abs(k) * 0} l${k * 14} -24`} stroke={RED} strokeWidth={7} strokeLinecap="round" />
          ))}
          {[0, 1, 2].map((k) => {
            const u = clamp01((t - T.press - k * 0.12) / 0.8);
            return <circle key={k} cx={x + 20 + k * 14} cy={y - 200 - 90 * u} r={12 + 18 * u} fill="#FFFFFF" opacity={0.7 * (1 - u)} />;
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
  const x = moveTo(t, T.block - 0.1, 600, 482, 0.45);
  const y = 640;
  const ghost = t >= T.close && t < T.block ? (rand(Math.floor(t * 16)) > 0.4 ? 0.55 : 0.15) : 0;
  return (
    <g>
      {ghost > 0 && (
        <g opacity={ghost} transform="translate(10 -6)">
          <StoryPerson x={x} y={y} s={0.55} body={GOLD} rim={GOLD} t={t} id="c03ghost" />
        </g>
      )}
      <g transform={`translate(${x} ${y}) scale(${q.s}) translate(${-x} ${-y})`} opacity={q.o}>
        <StoryPerson x={x} y={y} s={0.55} role="man" body="#5A1A2A" rim={RED} t={t} id="c03decoy" pose={t >= T.block ? 'shock' : 'idle'} flip />
        <Sash x={x} y={y} s={0.55} color={RED} flip id="c03sashs" />
      </g>
    </g>
  );
};

// S9 · 138.40 · «مرحلتين: معناها… وصوتها»
export const S9: React.FC<{t: number}> = ({t}) => <MindScene t={t} />;
// S10 · 141.48 · «انت وصلت… تعرف مين… بس الجسر انقطع لحظياً»
export const S10: React.FC<{t: number}> = ({t}) => (
  <MindScene t={t}>
    <TinyYou t={t} />
  </MindScene>
);
// S11 · 148.74 · «ضغطت… يطلع لك اسم ثاني قريب منه ويسد الطريق»
export const S11: React.FC<{t: number}> = ({t}) => (
  <MindScene t={t}>
    <DecoySmall t={t} />
    <TinyYou t={t} />
  </MindScene>
);

// ─────────────────────────────── S12 · 154.04 ★ SIGNATURE — the wrong name blocks the door, the right one squashed behind
const DOOR = {l: 680, r: 1236, top: 150};
const S12World: React.FC<{t: number}> = ({t}) => {
  const k = ease.inOut(clamp01((t - T.s12) / 3.26));
  const z = lerp(1.0, 1.3, k), cy = lerp(560, 610, k);
  // decoy plants his feet
  const drop = t < T.plant ? -40 : -40 * (1 - ease.out(clamp01((t - T.plant) / 0.18)));
  const squashK = ease.out(clamp01((t - T.squash) / 0.18));
  // the right name: bobs up behind him, then squashed between his back and the frame
  const rq = clamp01((t - T.right) / 0.35);
  const bobUp = t >= T.right && t < T.squash ? Math.abs(Math.sin((t - T.right) * 6)) * -36 : 0;
  const rx = lerp(1140, 1168, squashK), ry = 1010 + (1 - ease.out(rq)) * 260 + bobUp;
  const sx = lerp(1, 0.55, squashK), sy = lerp(1, 1.08, squashK);
  const waveO = clamp01((t - T.wave) / 0.15);
  const dust = clamp01((t - T.plant) / 0.6);
  cueSfx('popup', 'c03-right', t >= T.right && t < T.right + 0.3, 1150, {at: T.right, hit: 0.2});
  return (
    <g transform={camT(980, cy, z, 960, 540)}>
      <MindWorld t={t} id="c03mind12" tone="teal" calm={0.3} />
      {/* bg: the sound island's glow + waves through the door */}
      <ellipse cx={960} cy={560} rx={360} ry={420} fill={TEAL} opacity={0.35} filter="blur(40px)" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
        const h = 60 + 150 * (0.4 + 0.6 * Math.abs(Math.sin(t * 5 + i * 0.8)));
        return <rect key={i} x={720 + i * 60 - 16} y={330 - h / 2} width={32} height={h} rx={16} fill="#9CF5E2" opacity={0.5} />;
      })}
      {/* the RIGHT name (behind the decoy) */}
      {rq > 0 && (
        <g transform={`translate(${rx} ${ry}) scale(${sx} ${sy})`} opacity={clamp01(rq * 3)}>
          <StoryPerson x={0} y={0} s={0.93} body="#E8A21A" rim={GOLD} t={t} id="c03right" pose={t >= T.squash ? 'up' : 'idle'} flip />
          <Sash x={0} y={0} s={0.93} color={GOLD} flip id="c03sashg" glint={t >= T.squash ? 0.6 + 0.4 * Math.sin(t * 9) : 0} />
        </g>
      )}
      {/* the DECOY — the bouncer filling the doorway */}
      <g transform={`translate(0 ${drop})`}>
        <ellipse cx={960} cy={1062} rx={250} ry={26} fill="#000" opacity={0.35} />
        <StoryPerson x={960} y={1060} s={1.72} role="man" body="#5A1A2A" rim={RED} t={t} id="c03bouncer" pose="hold" />
        <Sash x={960} y={1060} s={1.72} color={RED} id="c03sashb" />
      </g>
      {dust > 0 && dust < 1 && [-1, 1].map((sd) => [0, 1, 2].map((i) => (
        <circle key={`${sd}${i}`} cx={960 + sd * (190 + i * 40 + 90 * dust)} cy={1050 - i * 14 - 30 * dust} r={16 + 20 * dust} fill="#C8FFF0" opacity={0.5 * (1 - dust)} />
      )))}
      {/* the tiny gold hand waving over his shoulder */}
      {waveO > 0 && (
        <g opacity={waveO} transform={`translate(${1112 + Math.sin(t * 14) * 14} ${650 + Math.cos(t * 14) * 4})`}>
          <circle r={26} fill="#16121F" stroke={GOLD} strokeWidth={7} />
          <Sparkle x={30} y={-26} r={14} o={0.9} color={GOLD} />
        </g>
      )}
      {/* fg: the door frame edges (dark stone + glow line) */}
      <path d={`M-200 -200 H2120 V1300 H${DOOR.r} V${DOOR.top + 160} A${(DOOR.r - DOOR.l) / 2} 220 0 0 0 ${DOOR.l} ${DOOR.top + 160} V1300 H-200 Z`} fill="#0D3138" stroke={OUT} strokeWidth={12} />
      <path d={`M${DOOR.r} 1300 V${DOOR.top + 160} A${(DOOR.r - DOOR.l) / 2} 220 0 0 0 ${DOOR.l} ${DOOR.top + 160} V1300`} fill="none" stroke={TEAL} strokeWidth={8} opacity={0.85} />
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
export const S12: React.FC<{t: number}> = ({t}) => <S12World t={t} />;

// ─────────────────────────────── S13 · 157.30 · reverse portal → 3 AM: the name bursts out
const LIE = {x: 560, y: 1050, s: 1.15};
const lieHead = {x: LIE.x + 232 * LIE.s, y: LIE.y - 226 * LIE.s, r: 70 * LIE.s};
const Bedroom: React.FC<{t: number}> = ({t}) => {
  const up = t >= T.burst;
  const upK = ease.out(clamp01((t - T.burst) / 0.2));
  const wrig = clamp01((t - T.glow) / 0.3) * (1 - clamp01((t - T.burst) / 0.05));
  const clockQ = pop(t, T.s13 + 0.6);
  // the capsule bursting out like a cork
  const cu = clamp01((t - T.burst) / 0.7);
  const [kx, ky] = move(t, T.burst, [lieHead.x, lieHead.y], [lieHead.x - 230, lieHead.y - 480], 0.7, ease.out);
  const thoughtP = clamp01((t - T.after) / 0.33);
  const glance = t >= T.after ? clamp01((t - T.after) / 0.3) : 0;
  return (
    <g>
      <PlateWorld t={t} src={BED} id="c03bed" look="natural" at={T.s13} dur={4.1} from={{x: 0.72, y: 0.5, s: 1.35}} to={{x: 0.72, y: 0.48, s: 1.42}} />
      <PlateFx t={t} kind="dust" density={0.5} color="#9CC4FF" seed={4} />
      {/* bedside table + the alarm clock */}
      <g>
        <rect x={1000} y={830} width={190} height={230} rx={10} fill="#3A2A5A" stroke={OUT} strokeWidth={8} />
        <rect x={985} y={815} width={220} height={30} rx={8} fill="#4E3A74" stroke={OUT} strokeWidth={8} />
        <rect x={1030} y={890} width={130} height={10} rx={5} fill="#1E1438" />
        {clockQ.o > 0 && (
          <g transform={`translate(1095 ${815 - 88}) scale(${clockQ.s}) rotate(${t >= T.quiet ? Math.sin(t * Math.PI * 2) * 2 : 0})`} opacity={clockQ.o}>
            <ArtIcon name="alarm-clock" s={180} />
          </g>
        )}
      </g>
      {!up ? (
        <YouPerson t={t} id="c03lie" x={LIE.x} y={LIE.y} s={LIE.s} lie flip />
      ) : (
        <g transform={`translate(${LIE.x} ${LIE.y}) scale(${-LIE.s} ${LIE.s})`}>
          {/* the same bed as YouPerson lie, him sitting bolt upright under the blanket */}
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
          <NameCapsule t={t} id="c03cap13" x={0} y={0} w={300} h={88} bright={1.6} />
          {cu < 1 && [0, 1, 2, 3, 4].map((i) => {
            const a = Math.PI * (0.55 + i * 0.22), d = 40 + 160 * cu;
            return <Sparkle key={i} x={-Math.cos(a) * d * 0.4 - 140 * (1 - cu)} y={Math.sin(a) * d * 0.4 + 160 * (1 - cu)} r={22 * (1 - cu)} o={1 - cu} color={GOLD} />;
          })}
        </g>
      )}
      <NPill text="3 الفجر" x={1095} y={560} size={48} kind="gold" id="c03am" p={(t - T.clock) / 0.3} />
      <Bubble t={t} at={T.burst + 0.12} lines={['!']} x={960} y={470} tx={890} ty={560} size={72} />
      <ThoughtCloud id="c03th13" x={1470} y={330} w={560} h={380} tx={1000} ty={470} p={thoughtP}>
        <image href={staticFile(CAFE)} x={-975} y={-545} width={1300} height={726} preserveAspectRatio="xMidYMid slice" />
      </ThoughtCloud>
    </g>
  );
};
export const S13: React.FC<{t: number}> = ({t}) => {
  const P = {at: T.s13, dur: 0.9, x: lieHead.x, y: lieHead.y, r: lieHead.r, reverse: true};
  const inPortal = t < T.s13 + 0.9;
  return (
    <g>
      <g transform={inPortal ? portalT(t, P) : undefined}>
        <Bedroom t={t} />
      </g>
      {inPortal && (
        <HeadPortal t={t} id="c03portal13" {...P} rim={TEAL}>
          <S12World t={t} />
        </HeadPortal>
      )}
      <Flash t={t} at={T.burst} strength={0.3} />
    </g>
  );
};

// ─────────────────────────────── S14 · 161.40 · back to the board — «طرف اللسان» snaps into socket 2
export const S14: React.FC<{t: number}> = ({t}) => <BoardStage t={t} id="c03b14" board={BOARD} />;
