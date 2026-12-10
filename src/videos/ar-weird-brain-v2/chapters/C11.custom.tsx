// Custom shots for C11 «نداء الفراغ» — THE CLIMAX (builder-owned, AZTIKA, v2 = BUILT scenes; the bridge-night plate is
// only the S2 opener + a balcony-night inset). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG in screen coordinates, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts, pins AZTIKA).
// SAFETY (owner rule, absolute): nobody falls, jumps, leans over or turns the wheel — «أنت» stands upright on the walkway,
// the railing at a distance, and always STEPS BACK (toward the camera); «نط» is only a faint red whisper that the gold
// reflex answers; the thinker SITS upright on a stool (asleep = eyes closed + a small moon, no letters); the end is warm.
// Source of the reviewed fixes: v1 src/videos/ar-weird-brain/chapters/C11.custom.tsx (RedWave, Whisper, GoldRunner,
// Thinker, RaceTrack, StickyNote, Room, Friend). YouBack = C01's «you from behind» (the hook's balcony, paid off here).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, lerp, noise1, popRef, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, GridFloor, NPill, NightSky, RevealRing, Sparkle, WordPop, YearBadge, textWidth} from '../../../kit/night';
import type {PopWord} from '../../../kit/night';
import {Bokeh, Bubble, CountNumber, Flash, Mark, Rays, Stamp} from '../../../kit/night-fx';
import {Flag, HoloRing, NightCity, RoomWorld, StoryPerson} from '../../../kit/night-worlds';
import {MysteryBox} from '../../../kit/night-props';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {NightMap, nightProj} from '../../../kit/night-maps';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {ArtIcon, BrainBoard, MindWorld, NeuronPath, YouPerson, brainCamT, socketXY} from '../shared';
import type {BrainBoardProps, YouPose} from '../shared';
import {OUT, artFile} from '../shared/util';
import boardJson from '../../../../videos/ar-weird-brain-v2/board.json';
import artJson from '../../../../public/ar-weird-brain-v2/art.json';

// ── cues (shot list = tools/cue.mjs + 0.3 s, key beats measured by the planner) ─────────────────────────────────────
const T = {
  s1: 651.68,       // «نداء الفراغ» (board title)
  nida: 651.95,     // «نداء»
  faragh: 652.8,    // «الفراغ»
  unlock: 653.25,   // «وصلنا» (board.json unlockAt)
  s2: 653.95,       // «تخيل انك واقف فوق جسر عالي»
  bridge: 654.88,   // «جسر»
  balcony: 655.94,  // «بلكونة»
  boat: 657.3,      // «حافة قارب»
  s3: 658.3,
  sudden: 658.36,   // «وفجأة»
  urge: 659.32,     // «دافع غريب»
  whisper: 660.04,  // «"وش لو نطيت؟"»
  back: 660.6,      // gold pulse — one step BACK
  s4: 661.0,        // «أو وانت تسوق»
  drive: 661.27,    // «تسوق»
  wheel: 662.84,    // «"وش لو لفيت الدركسون؟"»
  grip: 663.4,      // hands grip, the wheel stays straight
  wheelOut: 663.9,
  s5: 664.25,
  french: 664.28,   // «الفرنسيين»
  nida2: 666.2,     // «نداء»
  faragh2: 666.52,  // «الفراغ»
  s6: 667.2,        // «ولفترة طويلة»
  people: 668.36,   // «الناس افترضت»
  sure: 670.36,     // «أكيد»
  ideas: 671.3,     // «أفكار سوداء»
  s7: 671.95,
  year: 672.0,      // «سنة 2012» (lands 672.27)
  map: 673.67,      // «من جامعة»
  pin: 674.0,
  fsu: 674.38,      // «ولاية فلوريدا»
  s8: 675.6,
  hames: 675.68,    // «جينيفر هيمز»
  team: 676.5,      // «قرروا»
  card: 676.98,     // «يدرسونه»
  first: 678.38,    // «لأول مرة»
  s9: 679.2,
  count: 679.86,    // «431»
  students: 680.84, // «طالب جامعي»
  s10: 682.3,
  shock: 682.32,    // «والنتيجة»
  half: 683.84,     // «حوالي نص»
  s11: 685.5,
  never: 685.6,     // «عمرهم ما فكروا»
  felt: 688.1,      // «قالوا إن هالدافع جاهم»
  s12: 689.4,
  common: 690.48,   // «شائع»
  normal: 691.94,   // «طبيعيين»
  s13: 692.95,      // «طيب وش تفسيره؟»
  best: 694.24,     // «هنا أجمل جزء»
  crack: 695.7,     // «كله»
  s14: 696.05,      // «تخيل نفسك»
  slow: 697.96,     // «قبل حتى ما تفكر»
  reflex: 699.3,    // «غريزة البقاء»
  yank: 700.6,      // «تسحبك خطوة لورا»
  act: 702.16,      // «جسمك تصرّف»
  before: 703.24,   // «قبل عقلك»
  s15: 703.85,      // «وبعدها»
  wake: 703.86,
  aware: 705.6,     // «عقلك الواعي»
  look: 707.22,     // «يحاول يفهم»
  ask: 708.12,      // «ويسأل»
  s16: 708.8,
  drawer: 710.16,   // «وما يلقى جواب»
  note: 711.8,      // «"أكيد لأني كنت أبي أنط"»
  s17: 713.3,
  signal: 714.28,   // «إشارة النجاة»
  slap: 715.24,
  glitch: 715.82,   // «رغبة في القفز»
  s18: 716.75,      // «والباحثين سمّوا دراستهم»
  line: 718.62,     // «اسم يلخص»
  t1: 719.92,       // «الرغبة في القفز»
  t2: 721.28,       // «تؤكد»
  t3: 721.88,       // «الرغبة في»
  life: 722.36,     // «الحياة»
  s19: 722.75,
  wave: 723.01,     // «الصوت»
  arrow: 724.24,    // «الجسر»
  cross: 724.66,    // «مو صوت يدفعك»
  s20: 725.95,
  ecg: 725.98,      // «هو صوت جسمك»
  beat1: 727.28,    // «يصرخ»
  beat2: 727.7,
  ana: 727.72,      // «أنا»
  abi: 728.12,      // «أبي»
  snap: 728.45,     // board.json items[9].at
  aish: 728.55,     // «أعيش»
  s21: 728.85,      // «ولو كانت هالأفكار»
  thoughts: 729.66, // «هالأفكار»
  constant: 730.96, // «بشكل مستمر»
  anytime: 731.91,  // «في أي وقت»
  notHigh: 732.88,  // «مو بس فوق مكان عالي»
  s22: 734.0,       // «فهذا موضوع ثاني»
  talk: 735.4,      // «يستاهل تكلّم»
  trust: 736.46,    // «أحد تثق فيه»
  expert: 737.45,   // «أو مختص»
  end: 737.8,
};

const W = 1920, H = 1080;
const GOLD = '#FCC018', RED = '#FF3B55', CYAN = '#57D9FA', BLUE = '#5AA8FF', GREEN = '#2BD17E', TEAL = '#1B7F8C';
const SKIN = '#16121F', HAIR = '#3A2A22', LEG = '#1A1838';
const LABRIM = '#7FD8FF', GREY_RIM = '#A8A2B8';
const BRIDGE_PLATE = 'ar-weird-brain-v2/bg/bridge-night.jpg';
const BALCONY_PLATE = 'ar-weird-brain-v2/bg/balcony-night.jpg';
const BOARD = boardJson as unknown as Omit<BrainBoardProps, 't' | 'id'>;
const ART = artJson as unknown as Record<string, {ar?: number}>;

// ── small helpers ────────────────────────────────────────────────────────────────────────────────────────────────────
const pp = (t: number, at: number) => (t - at) / 0.3;
const pop = (t: number, at: number) => (t < at ? {s: 0, o: 0} : popRef(clamp01((t - at) / 0.3)));
/** an element that pops in at `at` around (x, y) with its sound; optional exit (shrinks away) */
const Pop: React.FC<{t: number; at: number; x: number; y: number; out?: number; k?: string; sfx?: string | null; children: React.ReactNode}> = ({t, at, x, y, out, k, sfx = 'pop', children}) => {
  if (k && sfx) cueSfx(sfx, `c11-${k}`, t >= at && t < at + 0.3, x, {at, hit: 0.125});
  const q = pop(t, at);
  const kk = out !== undefined ? 1 - ease.in(clamp01((t - out) / 0.3)) : 1;
  const o = q.o * kk;
  if (o <= 0.01) return null;
  return <g transform={`translate(${x} ${y}) scale(${q.s * (0.6 + 0.4 * kk)}) translate(${-x} ${-y})`} opacity={o}>{children}</g>;
};
/** a WordPop centred on cx */
const CenterPop: React.FC<{t: number; id: string; words: PopWord[]; y: number; size: number; cx?: number; out?: number}> = ({t, id, words, y, size, cx = 960, out}) => {
  const gap = size * 0.2;
  const total = words.reduce((s, w) => s + textWidth(w.w, size), 0) + gap * (words.length - 1);
  return <WordPop t={t} id={id} words={words} y={y} size={size} right={cx + total / 2} gap={gap} out={out} />;
};
const beatK = (t: number, beats: number[], tau = 0.16) => beats.reduce((m, b) => (t >= b ? Math.max(m, Math.exp(-(t - b) / tau)) : m), 0);
/** Flow art by name, bottom-centred at (x, y) with height h — or the code fallback while the file is not there yet */
const ArtOr: React.FC<{name: string; x: number; y: number; h: number; ar?: number; children: React.ReactNode}> = ({name, x, y, h, ar, children}) => {
  const f = artFile(name);
  if (!f) return <>{children}</>;
  const a = ART[name]?.ar ?? ar ?? 1;
  return <image href={f} x={x - (h * a) / 2} y={y - h} width={h * a} height={h} preserveAspectRatio="xMidYMid meet" />;
};
/** world camera: world (cx, cy) on screen centre at zoom z */
const camT = (cx: number, cy: number, z: number) => `translate(960 540) scale(${z.toFixed(4)}) translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})`;
const toScr = (c: [number, number, number], x: number, y: number): [number, number] => [960 + (x - c[0]) * c[2], 540 + (y - c[1]) * c[2]];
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

/** the red WHISPER WAVE — the hook's voice as flickering sound arcs (centre x, y; ≈ 90 px wide at s 1) */
const RedWave: React.FC<{t: number; x: number; y: number; s?: number; o?: number; color?: string; seed?: number}> = ({t, x, y, s = 1, o = 1, color = RED, seed = 1}) => {
  if (o <= 0.01) return null;
  const fl = 0.7 + 0.3 * Math.abs(noise1(t * 9, seed));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o * fl}>
      <circle r={12} fill={color} />
      {[0, 1, 2].map((i) => {
        const ph = (((t * 1.3 + i / 3) % 1) + 1) % 1;
        const r = 24 + i * 18 + ph * 6;
        return <path key={i} d={`M${r * 0.55} ${-r * 0.83} A${r} ${r} 0 0 1 ${r * 0.55} ${r * 0.83}`} fill="none" stroke={color} strokeWidth={8} strokeLinecap="round" opacity={1 - i * 0.22} />;
      })}
      {[0, 1, 2].map((i) => {
        const r = 24 + i * 18;
        return <path key={`l${i}`} d={`M${-r * 0.55} ${-r * 0.83} A${r} ${r} 0 0 0 ${-r * 0.55} ${r * 0.83}`} fill="none" stroke={color} strokeWidth={8} strokeLinecap="round" opacity={0.55 - i * 0.15} />;
      })}
    </g>
  );
};

/** a faint red whisper bubble (dashed outline, ~60 % opacity, wobbling, glitch flicker) — the «نط» thought; breaks into sparks at `out` */
const Whisper: React.FC<{t: number; at: number; out: number; text: string; x: number; y: number; hx: number; hy: number; id: string}> = ({t, at, out, text, x, y, hx, hy, id}) => {
  if (t < at) return null;
  cueSfx('glitch', `c11-wh-${id}`, t >= at && t < at + 0.3, x, {at, hit: 0.05});
  const size = 56;
  const w = textWidth(text, size) + 80, h = 110;
  const age = t - at;
  const k = t >= out ? clamp01((t - out) / 0.6) : 0;
  const els: React.ReactNode[] = [];
  if (k < 1) {
    const inn = ease.out(clamp01(age / 0.3));
    const wob = Math.sin(t * 7) * 4;
    const split = age < 0.12 || noise1(t * 11, 4) > 0.72;
    const o = 0.72 * inn * (1 - k) * (0.85 + 0.15 * noise1(t * 17, 2));
    els.push(
      <g key="b" opacity={o} transform={`translate(${x} ${y + wob}) rotate(${Math.sin(t * 3) * 2})`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill="#2A0614" opacity={0.6} stroke={RED} strokeWidth={4} strokeDasharray="14 9" />
        {split && <g opacity={0.6} transform="translate(-6 0)"><GlowText text={text} x={0} y={4} size={size} tone="cyan" id={`${id}c`} glow={0} /></g>}
        <GlowText text={text} x={0} y={4} size={size} tone="red" id={id} />
      </g>,
    );
    [0, 1, 2].forEach((i) => {
      const u = 0.35 + i * 0.22;
      els.push(<circle key={`d${i}`} cx={lerp(x, hx, u)} cy={lerp(y + h / 2, hy, u)} r={12 - i * 3} fill="none" stroke={RED} strokeWidth={3} opacity={o} />);
    });
  }
  if (k > 0 && k < 1) {
    for (let i = 0; i < 26; i++) {
      const a = rand(i * 3.1 + 5), b = rand(i * 7.7 + 6), c = rand(i * 5.3 + 7);
      const d = ease.out(k);
      els.push(<circle key={`s${i}`} cx={x + (a - 0.5) * w + (a - 0.5) * 260 * d} cy={y + (b - 0.5) * h - d * (60 + 160 * c)} r={(3 + 4 * c) * (1 - k * 0.6)} fill={i % 3 ? RED : '#FF9AA8'} opacity={1 - k} />);
    }
  }
  return <g>{els}</g>;
};

/** «أنت» seen from BEHIND (looking out over the bridge) — C01's YouBack (feet 0,0, ≈ 410 tall at s 1) */
const YouBack: React.FC<{t: number; id: string; x: number; y: number; s: number; flutter?: number; glow?: number}> = ({t, id, x, y, s, flutter = 0, glow = 0}) => {
  const g = uid('c11yb', id);
  const b = Math.sin(t * 2 + 1.3) * 3;
  const fl = flutter * Math.sin(t * 23) * 6;
  const Y = (v: number) => v + b;
  const arm = (sd: 1 | -1) => {
    const d = `M${sd * 70} ${Y(-212)} L${sd * 88} ${Y(-152)} L${sd * 90} ${Y(-98)}`;
    return (
      <g key={sd}>
        <path d={d} fill="none" stroke={OUT} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} fill="none" stroke={sd === 1 ? '#167280' : TEAL} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={sd * 90} cy={Y(-98)} r={20} fill={SKIN} stroke={GOLD} strokeWidth={5} />
      </g>
    );
  };
  const head = Y(-330);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <filter id={`${g}bl`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={9} /></filter>
        <filter id={`${g}gl`} x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation={30} /></filter>
      </defs>
      {glow > 0 && <ellipse cx={0} cy={-200} rx={160} ry={260} fill={GOLD} opacity={0.55 * glow} filter={`url(#${g}gl)`} />}
      <ellipse cx={0} cy={4} rx={95} ry={14} fill="#000" opacity={0.3} />
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <rect x={sd === 1 ? 10 : -40} y={-112} width={30} height={102} rx={12} fill={LEG} stroke={OUT} strokeWidth={4} />
          <rect x={sd === 1 ? 6 : -44} y={-20} width={38} height={22} rx={10} fill="#F4F1EA" stroke={OUT} strokeWidth={5} />
        </g>
      ))}
      {arm(-1)}
      {arm(1)}
      <path d={`M-78 ${Y(-90)} Q-90 ${Y(-250)} -40 ${Y(-250)} H40 Q90 ${Y(-250)} 78 ${Y(-90)} Q0 ${Y(-70)} -78 ${Y(-90)} Z`} fill={TEAL} stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
      <path d={`M-78 ${Y(-104)} Q0 ${Y(-86)} 78 ${Y(-104)} L78 ${Y(-90)} Q0 ${Y(-70)} -78 ${Y(-90)} Z`} fill="#13606B" />
      <path d={`M-60 ${Y(-252)} Q${-70 + fl} ${Y(-196)} 0 ${Y(-186) + fl * 0.5} Q${70 + fl} ${Y(-196)} 60 ${Y(-252)} Z`} fill="#167280" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <rect x={30} y={Y(-232)} width={14} height={110} rx={7} fill="#FFFFFF" opacity={0.14} />
      <circle cx={0} cy={head} r={88} fill={GOLD} opacity={0.42} filter={`url(#${g}bl)`} />
      <circle cx={0} cy={head} r={78} fill={SKIN} stroke={GOLD} strokeWidth={8} />
      <path d={`M-74 ${head + 8} Q-82 ${head - 86} 0 ${head - 84} Q82 ${head - 86} 74 ${head + 8} Q56 ${head + 40} 0 ${head + 42} Q-56 ${head + 40} -74 ${head + 8} Z`} fill={HAIR} stroke={OUT} strokeWidth={5} />
      <path d={`M-40 ${head - 58} Q-10 ${head - 74} 26 ${head - 64}`} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.25} />
    </g>
  );
};
const headOf = (x: number, y: number, s: number): [number, number] => [x, y - 330 * s];

// ══ THE BUILT BRIDGE (S3 · S14 · S19): night sky, the valley FAR below (river + warm town lights), suspension cables,
//    a waist-high railing across the frame at a distance, lamp posts, the walkway (planks converging) — screen coords ═══
const RAIL = 690;
const BridgeWorld: React.FC<{t: number; id: string; fxT?: number; wind?: number}> = ({t, id, fxT, wind = 1}) => {
  const g = uid('c11bw', id);
  const ft = fxT ?? t;
  const posts = [-40, 330, 700, 1070, 1440, 1810];
  return (
    <g>
      <NightSky t={t} id={`${g}sky`} />
      <defs>
        <linearGradient id={`${g}v`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A2470" /><stop offset="1" stopColor="#120E36" /></linearGradient>
        <linearGradient id={`${g}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4A4290" /><stop offset="1" stopColor="#2A2460" /></linearGradient>
        <filter id={`${g}b`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={16} /></filter>
      </defs>
      {/* the moon */}
      <circle cx={1500} cy={170} r={64} fill="#F4F0FF" opacity={0.18} filter={`url(#${g}b)`} />
      <circle cx={1500} cy={170} r={44} fill="#F4F0FF" />
      <circle cx={1522} cy={156} r={40} fill="#1C1650" />
      {/* the far valley: hills, river, the town's lights far below */}
      <path d={`M-20 ${RAIL - 120} Q300 ${RAIL - 190} 620 ${RAIL - 140} Q900 ${RAIL - 100} 1180 ${RAIL - 170} Q1500 ${RAIL - 220} 1940 ${RAIL - 130} V${RAIL + 40} H-20 Z`} fill={`url(#${g}v)`} />
      <path d={`M600 ${RAIL + 40} Q760 ${RAIL - 40} 900 ${RAIL - 80} Q980 ${RAIL - 105} 1040 ${RAIL - 115}`} fill="none" stroke="#5A7AD8" strokeWidth={16} opacity={0.55} />
      {Array.from({length: 34}, (_, i) => {
        const x = 40 + rand(i * 2.3 + 1) * 1840, y = RAIL - 95 + rand(i * 4.1 + 2) * 110;
        return <circle key={i} cx={x} cy={y} r={2.5 + rand(i) * 3} fill="#FFD98A" opacity={0.45 + 0.4 * Math.sin(t * 2 + i)} />;
      })}
      {/* suspension cable + hangers */}
      <path d="M-60 120 Q960 560 1980 120" fill="none" stroke={OUT} strokeWidth={22} />
      <path d="M-60 120 Q960 560 1980 120" fill="none" stroke="#6A5CB0" strokeWidth={12} />
      {Array.from({length: 15}, (_, i) => {
        const x = 30 + i * 133, u = x / 1920;
        const cy = (1 - u) * (1 - u) * 120 + 2 * u * (1 - u) * 560 + u * u * 120;
        return <line key={i} x1={x} y1={cy} x2={x} y2={RAIL - 10} stroke="#5A4CA0" strokeWidth={5} opacity={0.8} />;
      })}
      {/* lamp posts with warm pools */}
      {posts.slice(1, 5).map((x, i) => (
        <g key={i}>
          <ellipse cx={x} cy={RAIL - 260} rx={110} ry={120} fill="#FFC070" opacity={0.14 + 0.02 * Math.sin(t * 5 + i)} filter={`url(#${g}b)`} />
          <rect x={x - 9} y={RAIL - 250} width={18} height={250} fill="#3A3470" stroke={OUT} strokeWidth={5} />
          <path d={`M${x - 26} ${RAIL - 250} L${x - 18} ${RAIL - 300} H${x + 18} L${x + 26} ${RAIL - 250} Z`} fill="#FFE2A0" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
          <path d={`M${x - 30} ${RAIL - 300} H${x + 30} L${x} ${RAIL - 326} Z`} fill="#3A3470" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        </g>
      ))}
      {/* the railing (waist-high, far from the camera) */}
      {Array.from({length: 49}, (_, i) => <rect key={i} x={-10 + i * 40} y={RAIL + 12} width={9} height={64} fill="#4A4290" stroke={OUT} strokeWidth={2.5} />)}
      <rect x={-20} y={RAIL + 66} width={1960} height={16} fill="#4A4290" stroke={OUT} strokeWidth={4} />
      {posts.map((x, i) => <rect key={i} x={x - 16} y={RAIL - 10} width={32} height={96} rx={4} fill="#5A52A8" stroke={OUT} strokeWidth={5} />)}
      <rect x={-20} y={RAIL - 4} width={1960} height={20} rx={8} fill="#6A60B8" stroke={OUT} strokeWidth={6} />
      <rect x={-20} y={RAIL} width={1960} height={5} fill="#B8ACF0" opacity={0.5} />
      {/* the walkway */}
      <rect x={-20} y={RAIL + 82} width={1960} height={H - RAIL - 70} fill={`url(#${g}w)`} />
      <line x1={-20} y1={RAIL + 84} x2={1940} y2={RAIL + 84} stroke={OUT} strokeWidth={6} />
      {Array.from({length: 13}, (_, i) => {
        const xb = -600 + i * 260;
        return <line key={i} x1={960 + (xb - 960) * 0.28} y1={RAIL + 86} x2={xb} y2={H + 10} stroke="#221C50" strokeWidth={4} opacity={0.55} />;
      })}
      {[0.18, 0.42, 0.72].map((u, i) => <line key={`h${i}`} x1={-20} x2={1940} y1={RAIL + 86 + (H - RAIL - 86) * u} y2={RAIL + 86 + (H - RAIL - 86) * u} stroke="#221C50" strokeWidth={3} opacity={0.35} />)}
      {posts.slice(1, 5).map((x, i) => <ellipse key={`p${i}`} cx={x} cy={RAIL + 130} rx={150} ry={26} fill="#FFC070" opacity={0.12} />)}
      {/* wind */}
      {wind > 0 && Array.from({length: 7}, (_, i) => {
        const u = (((ft * 0.35 + rand(i * 3.3)) % 1) + 1) % 1;
        const x = lerp(-300, 2200, u), y = 160 + rand(i * 5.1 + 1) * 520;
        return <path key={`w${i}`} d={`M${x} ${y} q120 -10 240 0`} fill="none" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" opacity={0.22 * wind * Math.sin(Math.PI * u)} />;
      })}
    </g>
  );
};

// ═════════════════════════════ S1 · 651.68 · the board: socket 10 — the padlock from the hook OPENS ═════════════════
const B1 = {...BOARD, focus: [{at: 640, n: 9, zoom: 1.4, dur: 0.01}, {at: T.s1, n: 10, zoom: 1.4, dur: 0.6}]} as Omit<BrainBoardProps, 't' | 'id'>;
export const S1: React.FC<{t: number}> = ({t}) => {
  const P = {...B1, t, id: 'c11b1'} as BrainBoardProps;
  const [sx, sy] = socketXY(10, P);
  const wave = ease.out(clamp01((t - T.unlock - 0.25) / 0.4));
  return (
    <g>
      <g transform={brainCamT(t, P)}>
        <NightSky t={t} id="c11b1-sky" />
        <GridFloor id="c11b1-floor" t={t} wide />
        <BrainBoard {...P} />
        <RedWave t={t} x={sx} y={sy} s={0.62} o={wave} seed={3} />
      </g>
      <CenterPop t={t} id="c11t1" y={960} size={130} cx={880} words={[{w: 'نداء', at: T.nida}, {w: 'الفراغ', at: T.faragh, tone: 'gold'}]} />
    </g>
  );
};

// ═════════════════════════════ S2 · 653.95 · PLATE OPENER: the bridge at night + two high places (insets) ═══════════════
/** a round inset (gold rim) with a mini-scene inside */
const Inset: React.FC<{t: number; at: number; out?: number; x: number; y: number; r: number; id: string; children: React.ReactNode}> = ({t, at, out, x, y, r, id, children}) => {
  cueSfx('popup', `c11-inset-${id}`, t >= at && t < at + 0.3, x, {at, hit: 0.125});
  const q = pop(t, at);
  const k = out !== undefined ? 1 - ease.in(clamp01((t - out) / 0.35)) : 1;
  if (q.o * k <= 0.01) return null;
  const g = uid('c11in', id);
  return (
    <g transform={`translate(${x} ${y}) scale(${q.s * k})`} opacity={q.o}>
      <defs><clipPath id={`${g}c`}><circle r={r - 4} /></clipPath></defs>
      <circle r={r + 14} fill={GOLD} opacity={0.3} />
      <circle r={r} fill="#14102E" stroke={OUT} strokeWidth={10} />
      <g clipPath={`url(#${g}c)`}>{children}</g>
      <circle r={r} fill="none" stroke={GOLD} strokeWidth={8} />
    </g>
  );
};
/** a painted plate as an HTML image inside SVG (Remotion Img — never a plain <image> for plates) */
const PlateImg: React.FC<{src: string}> = ({src}) => (
  <foreignObject x={0} y={0} width={W} height={H}>
    <Img src={staticFile(src)} style={{width: W, height: H, objectFit: 'cover', display: 'block'}} />
  </foreignObject>
);
/** a built small boat on night water: «أنت» in the MIDDLE of the deck holding the mast rope */
const BoatScene: React.FC<{t: number}> = ({t}) => {
  const rock = Math.sin(t * 1.6) * 3;
  return (
    <g>
      <rect x={-200} y={-200} width={400} height={400} fill="#1C1650" />
      <circle cx={80} cy={-110} r={30} fill="#F4EFD8" />
      <circle cx={92} cy={-118} r={26} fill="#1C1650" />
      <rect x={-200} y={30} width={400} height={200} fill="#0E1E4A" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-180 + ((t * 30 + i * 90) % 360)} ${60 + i * 28} q20 -8 40 0`} fill="none" stroke="#5AA8FF" strokeWidth={4} opacity={0.5} />)}
      <g transform={`rotate(${rock} 0 60)`}>
        <path d="M-140 40 L140 40 L110 92 L-110 92 Z" fill="#8A5E44" stroke={OUT} strokeWidth={6} />
        <rect x={-6} y={-140} width={12} height={180} fill="#6A4A3A" stroke={OUT} strokeWidth={4} />
        <path d="M6 -134 L96 30" stroke="#E8D9B0" strokeWidth={4} />
        <g transform="translate(-8 40) scale(0.34)"><YouPerson t={t} id="c11boat" x={0} y={0} pose="hold" /></g>
      </g>
    </g>
  );
};
const YOU2 = {x: 1330, y: 760, s: 0.66};
export const S2: React.FC<{t: number}> = ({t}) => {
  const z = moveTo(t, T.s2, 1.0, 1.1, 4.3);
  const tr = `translate(${YOU2.x} ${YOU2.y}) scale(${z}) translate(${-YOU2.x} ${-YOU2.y})`;
  return (
    <g>
      <g transform={tr}>
        <PlateWorld t={t} src={BRIDGE_PLATE} id="c11br2" at={0} dur={1} from={{x: 0.5, y: 0.5, s: 1}} to={{x: 0.5, y: 0.5, s: 1}} look="natural" />
        <ellipse cx={YOU2.x} cy={YOU2.y + 4} rx={70} ry={12} fill="#000" opacity={0.35} />
        <YouBack t={t} id="c11you2" x={YOU2.x} y={YOU2.y} s={YOU2.s} flutter={0.4} />
      </g>
      <PlateFx t={t} kind="dust" density={0.6} seed={11} />
      <NPill text="جسر عالي" x={1640} y={140} size={48} kind="white" id="c11p-bridge" p={pp(t, T.bridge)} />
      <Inset t={t} at={T.balcony} x={1640} y={380} r={165} id="bal">
        <g transform="scale(0.36) translate(-420 -640)">
          <PlateImg src={BALCONY_PLATE} />
          <YouPerson t={t} id="c11bal" x={330} y={1010} s={1.5} />
        </g>
      </Inset>
      <NPill text="بلكونة" x={1640} y={605} size={48} kind="white" id="c11p-bal" p={pp(t, T.balcony + 0.1)} />
      <Inset t={t} at={T.boat} x={300} y={380} r={165} id="boat">
        <BoatScene t={t} />
      </Inset>
      <NPill text="حافة قارب" x={300} y={605} size={48} kind="white" id="c11p-boat" p={pp(t, T.boat + 0.1)} />
    </g>
  );
};

// ═════════════════════════════ S3 · 658.30 · the BUILT bridge, close: the whisper — gold pulse — he STEPS BACK ═════════
export const S3: React.FC<{t: number}> = ({t}) => {
  const c = camKeys(t, [[T.s3, 960, 560, 1.0], [T.whisper, 900, 520, 1.12], [T.back + 0.4, 900, 560, 1.04]]);
  const [x, y] = move(t, T.back, [760, 1420], [700, 1530], 0.45);
  const s = moveTo(t, T.back, 2.2, 2.5, 0.45);
  const [hxw, hyw] = headOf(x, y, s);
  const [hx, hy] = toScr(c, hxw, hyw);
  const [cx, cy] = toScr(c, x, y - 200 * s);
  const gust = t >= T.sudden ? Math.exp(-(t - T.sudden) * 1.6) : 0;
  const ring = clamp01((t - T.back) / 0.7);
  const wave = t >= T.urge ? ease.out(clamp01((t - T.urge) / 0.4)) * (1 - clamp01((t - T.back) / 0.3)) : 0;
  cueSfx('whoosh', 'c11-gust3', t >= T.sudden && t < T.sudden + 0.3, 960, {at: T.sudden, hit: 0.3});
  cueSfx('thump', 'c11-back3', t >= T.back && t < T.back + 0.3, cx, {at: T.back, hit: 0.03});
  return (
    <g>
      <g transform={camT(c[0], c[1], c[2])}>
        <BridgeWorld t={t} id="s3" wind={1 + 2 * gust} />
        <YouBack t={t} id="c11you3" x={x} y={y} s={s} flutter={gust} glow={ring > 0 && ring < 1 ? 1 - ring : 0} />
      </g>
      {gust > 0.05 && [0, 1, 2, 3, 4].map((i) => {
        const sx = moveTo(t, T.sudden + i * 0.07, 2100, -500, 0.75, ease.inOut);
        const yy = 220 + i * 120 + rand(i + 7) * 60;
        return <path key={i} d={`M${sx} ${yy} q160 -14 320 0`} fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={0.4 * gust} />;
      })}
      <RedWave t={t} x={hx + 250} y={hy - 60} s={0.9} o={wave} seed={5} />
      {ring > 0 && ring < 1 && (
        <g>
          <circle cx={cx} cy={cy} r={60 + 420 * ease.out(ring)} fill="none" stroke={GOLD} strokeWidth={12} opacity={0.9 * (1 - ring)} />
          <circle cx={cx} cy={cy} r={90 * (1 - ring) + 10} fill={GOLD} opacity={0.6 * (1 - ring)} />
        </g>
      )}
      <Whisper t={t} at={T.whisper} out={T.back} text="وش لو نطيت؟" x={hx + 470} y={hy - 230} hx={hx + 180} hy={hy - 80} id="c11wh3" />
    </g>
  );
};

// ═════════════════════════════ S4 · 661.00 · the BUILT highway: hands grip, the wheel NEVER turns ════════════════════
const VP = {x: 960, y: 470};
const Hand: React.FC<{x: number; y: number; grip: number; side: 1 | -1}> = ({x, y, grip, side}) => (
  <g>
    <path d={`M${x + side * 30} ${y + 20} L${x + side * 120} 1140`} stroke={OUT} strokeWidth={84} strokeLinecap="round" />
    <path d={`M${x + side * 30} ${y + 20} L${x + side * 120} 1140`} stroke={TEAL} strokeWidth={66} strokeLinecap="round" />
    {grip > 0 && <circle cx={x} cy={y} r={74} fill={GOLD} opacity={0.5 * grip} />}
    <circle cx={x} cy={y} r={46 * (1 - 0.08 * grip)} fill={SKIN} stroke={GOLD} strokeWidth={8} />
  </g>
);
const Highway: React.FC<{t: number; id: string}> = ({t, id}) => {
  const g = uid('c11hw', id);
  return (
    <g>
      <NightSky t={t} id={`${g}sky`} />
      <g transform={`translate(0 ${VP.y - 1020 * 0.5}) scale(1 0.5)`} opacity={0.85}><NightCity t={t} id={`${g}city`} /></g>
      <defs>
        <linearGradient id={`${g}r`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A2460" /><stop offset="1" stopColor="#16123A" /></linearGradient>
      </defs>
      <rect x={0} y={VP.y} width={W} height={H - VP.y} fill="#120E30" />
      <path d={`M${VP.x - 40} ${VP.y} L${VP.x + 40} ${VP.y} L2300 ${H} L-380 ${H} Z`} fill={`url(#${g}r)`} stroke={OUT} strokeWidth={4} />
      {/* lane dashes rushing toward the camera */}
      {Array.from({length: 8}, (_, i) => {
        const u = (((t * 0.9 + i / 8) % 1) + 1) % 1;
        const k0 = u * u, k1 = Math.min(1, (u + 0.06) * (u + 0.06));
        const y0 = VP.y + (H - VP.y) * k0, y1 = VP.y + (H - VP.y) * k1;
        return [-1, 1].map((sd) => (
          <path key={`${i}${sd}`} d={`M${VP.x + sd * 260 * k0 - 3 - 14 * k0} ${y0} L${VP.x + sd * 260 * k0 + 3 + 14 * k0} ${y0} L${VP.x + sd * 260 * k1 + 3 + 14 * k1} ${y1} L${VP.x + sd * 260 * k1 - 3 - 14 * k1} ${y1} Z`} fill="#FFF2C8" opacity={0.7 * u} />
        ));
      })}
      {/* street lamps passing on both sides */}
      {Array.from({length: 6}, (_, i) => {
        const u = (((t * 0.55 + i / 6) % 1) + 1) % 1;
        const k = u * u;
        const sd = i % 2 ? 1 : -1;
        const x = VP.x + sd * (90 + 1250 * k), base = VP.y + 600 * k, hgt = 20 + 760 * k;
        return (
          <g key={`l${i}`} opacity={Math.min(1, u * 3)}>
            <circle cx={x - sd * 40 * k} cy={base - hgt} r={10 + 70 * k} fill="#FFD98A" opacity={0.25} />
            <line x1={x} y1={base} x2={x} y2={base - hgt} stroke="#3A3470" strokeWidth={2 + 14 * k} />
            <circle cx={x - sd * 40 * k} cy={base - hgt} r={3 + 18 * k} fill="#FFE2A0" />
          </g>
        );
      })}
    </g>
  );
};
export const S4: React.FC<{t: number}> = ({t}) => {
  const grip = t >= T.grip ? clamp01((t - T.grip) / 0.2) : 0;
  const hum = Math.sin(t * 40) * 1.2;
  const lightK = t >= T.drive ? clamp01((t - T.drive) / 1.2) : 0;
  cueSfx('whoosh', 'c11-drive', t >= T.drive && t < T.drive + 0.3, 960, {at: T.drive, hit: 0.3});
  return (
    <g>
      <Highway t={t} id="s4" />
      {lightK > 0 && lightK < 1 && [0, 1, 2].map((i) => {
        const u = clamp01(lightK * 1.4 - i * 0.18);
        if (u <= 0 || u >= 1) return null;
        const sd = i % 2 ? 1 : -1;
        return <circle key={i} cx={VP.x + sd * (120 + 1100 * ease.in(u))} cy={VP.y - 120 - 420 * ease.in(u)} r={14 + 90 * u} fill="#FFD98A" opacity={0.5 * (1 - u)} />;
      })}
      {/* the dashboard */}
      <path d={`M-20 ${880 + hum} Q960 ${800 + hum} 1940 ${880 + hum} V1100 H-20 Z`} fill="#1A1638" stroke={OUT} strokeWidth={8} />
      <path d={`M-20 ${892 + hum} Q960 ${812 + hum} 1940 ${892 + hum}`} fill="none" stroke="#57D9FA" strokeWidth={3} opacity={0.35} />
      <g transform={`translate(960 ${1000 + hum})`}>
        <ArtIcon name="steering-wheel" s={480} />
      </g>
      <Hand x={770} y={900 + hum} grip={grip} side={-1} />
      <Hand x={1150} y={900 + hum} grip={grip} side={1} />
      <Whisper t={t} at={T.wheel} out={T.wheelOut} text="وش لو لفيت الدركسون؟" x={960} y={300} hx={960} hy={640} id="c11wh4" />
    </g>
  );
};

// ═════════════════════════════ S5 · 664.25 · tilt up into the void: the French name it «نداء الفراغ» ═══════════════════
export const S5: React.FC<{t: number}> = ({t}) => {
  const tilt = moveTo(t, T.s5, 0, 520, 0.9);
  const deep = ease.inOut(clamp01((t - T.nida2 + 0.4) / 1.2));
  const g = uid('c11s5', 'v');
  return (
    <g>
      <NightSky t={t} id="c11s5sky" />
      <Bokeh t={t} n={10} color="#B27CFF" seed={7} />
      <defs>
        <radialGradient id={`${g}pull`} cx="0.5" cy="1" r="0.7"><stop offset="0" stopColor={RED} stopOpacity={0.5} /><stop offset="1" stopColor={RED} stopOpacity={0} /></radialGradient>
        <linearGradient id={`${g}road`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#FFB070" stopOpacity={0.45} /><stop offset="1" stopColor="#FFB070" stopOpacity={0} /></linearGradient>
      </defs>
      <rect x={0} y={0} width={W} height={H} fill="#05030F" opacity={0.5 * deep} />
      {/* the road we left, sinking out of frame as the camera tilts up */}
      <g transform={`translate(0 ${tilt})`}>
        <rect x={0} y={H - 300} width={W} height={300} fill={`url(#${g}road)`} />
        <g transform={`translate(0 ${H - 120 - 1020 * 0.4}) scale(1 0.4)`} opacity={0.7}><NightCity t={t} id="c11s5city" /></g>
        <path d={`M${VP.x - 40} ${H - 120} L${VP.x + 40} ${H - 120} L1700 ${H + 200} L220 ${H + 200} Z`} fill="#16123A" stroke={OUT} strokeWidth={4} />
      </g>
      <rect x={0} y={0} width={W} height={H} fill={`url(#${g}pull)`} opacity={0.6 * deep} />
      <Flag x={1540} y={600} colors={['#2450A4', '#FFFFFF', '#E23A4E']} size={210} t={t} at={T.french} />
      <WordPop t={t} id="c11t5" y={560} size={140} right={1420} words={[{w: 'نداء', at: T.nida2}, {w: 'الفراغ', at: T.faragh2, tone: 'gold'}]} />
      <RevealRing t={t} at={T.faragh2} x={1060} y={560} r={260} boom={false} />
    </g>
  );
};

// ═════════════════════════════ S6 · 667.20 · the old assumption — the café terrace, grey pointing, a stamp ═════════════
const CafeTable: React.FC<{x: number; y: number}> = ({x, y}) => (
  <ArtOr name="cafe-table-set" x={x} y={y} h={330}>
    <g>
      <ellipse cx={x} cy={y} rx={170} ry={18} fill="#000" opacity={0.3} />
      <rect x={x - 10} y={y - 190} width={20} height={190} fill="#2A2650" stroke={OUT} strokeWidth={5} />
      <ellipse cx={x} cy={y - 4} rx={70} ry={12} fill="#2A2650" stroke={OUT} strokeWidth={5} />
      <ellipse cx={x} cy={y - 196} rx={160} ry={30} fill="#7A5A9A" stroke={OUT} strokeWidth={7} />
      <rect x={x + 40} y={y - 252} width={46} height={50} rx={6} fill="#F4E8D0" stroke={OUT} strokeWidth={5} />
      <path d={`M${x + 86} ${y - 240} q22 4 0 24`} fill="none" stroke={OUT} strokeWidth={5} />
      <path d={`M${x + 56} ${y - 262} q-8 -16 4 -30 M${x + 72} ${y - 262} q-8 -16 4 -30`} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.5} />
    </g>
  </ArtOr>
);
const Chair: React.FC<{x: number; y: number; flip?: boolean}> = ({x, y, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    <path d="M-70 0 L-60 -130 M60 0 L54 -130" stroke={OUT} strokeWidth={12} strokeLinecap="round" />
    <path d="M-70 0 L-60 -130 M60 0 L54 -130" stroke="#5A3A6A" strokeWidth={5} strokeLinecap="round" />
    <rect x={-80} y={-150} width={160} height={24} rx={8} fill="#6A4A7A" stroke={OUT} strokeWidth={6} />
    <rect x={-84} y={-330} width={26} height={200} rx={8} fill="#6A4A7A" stroke={OUT} strokeWidth={6} />
  </g>
);
export const S6: React.FC<{t: number}> = ({t}) => {
  const lean = ease.inOut(clamp01((t - T.people) / 0.4));
  const crowd: {x: number; s: number; role: 'man' | 'woman' | 'oldMan'; d: number}[] = [
    {x: 1260, s: 1.0, role: 'woman', d: 0},
    {x: 1480, s: 1.05, role: 'man', d: 0.08},
    {x: 1700, s: 0.98, role: 'oldMan', d: 0.16},
  ];
  const cl = ease.out(clamp01((t - T.ideas) / 0.6));
  cueSfx('popup', 'c11-cloud6', t >= T.ideas && t < T.ideas + 0.3, 560, {at: T.ideas, hit: 0.125});
  cueSfx('crowd', 'c11-murmur6', t >= T.people && t < T.people + 0.3, 1480, {at: T.people, gain: 0.5});
  const you = {x: 520, y: 960, s: 1.15};
  const [hx, hy] = headOf(you.x, you.y, you.s * 0.86);
  return (
    <g>
      <g transform="translate(0 -230)"><NightCity t={t} id="c11s6city" base={1000} /></g>
      <rect x={0} y={760} width={W} height={H - 760} fill="#2A2458" />
      <line x1={0} y1={760} x2={W} y2={760} stroke={OUT} strokeWidth={6} />
      {Array.from({length: 10}, (_, i) => <line key={i} x1={i * 220 - 100} y1={762} x2={i * 260 - 400} y2={H} stroke="#1C1840" strokeWidth={4} opacity={0.6} />)}
      {/* string of warm bulbs */}
      <path d="M-20 120 Q480 260 960 150 Q1440 270 1940 130" fill="none" stroke={OUT} strokeWidth={4} />
      {Array.from({length: 17}, (_, i) => {
        const u = i / 16;
        const x = -20 + u * 1960;
        const half = u < 0.5 ? u * 2 : (u - 0.5) * 2;
        const y = u < 0.5 ? (1 - half) * (1 - half) * 120 + 2 * half * (1 - half) * 260 + half * half * 150 : (1 - half) * (1 - half) * 150 + 2 * half * (1 - half) * 270 + half * half * 130;
        return (
          <g key={i}>
            <circle cx={x} cy={y + 16} r={26} fill="#FFC070" opacity={0.2 + 0.06 * Math.sin(t * 3 + i)} />
            <circle cx={x} cy={y + 16} r={10} fill="#FFE2A0" stroke={OUT} strokeWidth={3} />
          </g>
        );
      })}
      <ellipse cx={600} cy={990} rx={420} ry={60} fill="#FFC070" opacity={0.1} />
      {/* «أنت» alone at a table */}
      <Chair x={you.x - 20} y={you.y} />
      <YouPerson t={t} id="c11you6" x={you.x} y={you.y} s={you.s} sit="chair" poses={[[T.s6 - 1, 'idle'], [T.people + 0.3, 'shock'], [T.ideas, 'think']]} />
      <CafeTable x={820} y={985} />
      {/* the grey group whispering, then pointing */}
      {crowd.map((c, i) => (
        <g key={i} transform={`translate(${-22 * lean} 0)`}>
          <ellipse cx={c.x} cy={985} rx={100} ry={16} fill="#000" opacity={0.3} />
          <StoryPerson x={c.x} y={980} s={c.s} role={c.role} flip rim={GREY_RIM} body="#6E6A7E" pose={t >= T.people + c.d ? 'point' : 'talk'} t={t + i} id={`c11cr${i}`} />
          {t >= T.people + c.d && [0, 1, 2].map((k) => {
            const ph = clamp01((t - T.people - c.d - k * 0.18) / 0.4);
            return <circle key={k} cx={c.x - (90 + k * 26) * c.s} cy={980 - 360 * c.s - k * 22} r={8 * popRef(ph).s} fill="#D8D2E4" opacity={0.75 * ph} />;
          })}
        </g>
      ))}
      <Stamp t={t} at={T.sure} text="افتراض" x={1480} y={300} size={100} rot={-8} color="#C8283A" />
      {/* the assumption: a grey dashed doodle cloud with a «؟» over his head (comic, not dark) */}
      {cl > 0 && (
        <g transform={`translate(${hx + 40} ${hy - 200 + Math.sin(t * 1.4) * 6}) scale(${0.6 + 0.4 * cl})`} opacity={cl}>
          <path d="M-170 40 Q-200 -30 -120 -40 Q-110 -110 -20 -100 Q40 -150 110 -90 Q190 -100 180 -20 Q230 30 160 60 Z" fill="#CFC9DA" opacity={0.18} stroke="#E4DFEE" strokeWidth={8} strokeDasharray="22 14" strokeLinejoin="round" />
          <GlowText text="؟" x={0} y={-20} size={110} tone="white" id="c11q6" />
        </g>
      )}
    </g>
  );
};

// ═════════════════════════════ S7 · 671.95 · 2012 — Florida State University ═════════════════════════════════════════
const USA: [[number, number], [number, number]] = [[-125, 23], [-66, 50]];
const MAP = {x: 760, y: 230, w: 1080, h: 640};
export const S7: React.FC<{t: number}> = ({t}) => {
  const pj = nightProj(USA, MAP.w, MAP.h, MAP.x, MAP.y);
  const [fx, fy] = pj(-82.3, 28.6);
  const slide = t < T.map ? 0 : 1;
  const [dx] = move(t, T.map, [900, 0], [0, 0], 0.55);
  const pinY = t < T.pin ? -999 : move(t, T.pin, [fx, fy - 260], [fx, fy], 0.35, ease.in)[1];
  cueSfx('thump', 'c11-pin', t >= T.pin + 0.3 && t < T.pin + 0.5, fx, {at: T.pin + 0.33, hit: 0.02});
  cueSfx('swoosh', 'c11-map', t >= T.map && t < T.map + 0.3, 1400, {at: T.map, hit: 0.2});
  const glow = ease.out(clamp01((t - T.pin - 0.3) / 0.4));
  return (
    <g>
      <NightSky t={t} id="c11s7sky" />
      <Bokeh t={t} n={12} color="#57D9FA" seed={4} />
      {slide > 0 && (
        <g transform={`translate(${dx} 0)`}>
          <NightMap t={t} id="c11s7map" mode="neon" neon="#57D9FA" region={USA} x={MAP.x} y={MAP.y} w={MAP.w} h={MAP.h} min={3}
            areas={[{countries: ['Canada', 'Mexico'], fill: '#0A1238', at: T.map, outline: '#3A4C8A'}, {countries: ['United States of America'], fill: '#0B1A44', at: T.map}]} />
          {glow > 0 && <ellipse cx={fx + 10} cy={fy + 20} rx={70 * glow} ry={80 * glow} fill={GOLD} opacity={0.45} />}
          {pinY > -999 && (
            <g transform={`translate(${fx} ${pinY})`}>
              <ellipse cx={0} cy={4} rx={30} ry={9} fill="#000" opacity={0.4} />
              <path d="M0 0 C-14 -30 -44 -52 -44 -86 A44 44 0 0 1 44 -86 C44 -52 14 -30 0 0 Z" fill={GOLD} stroke={OUT} strokeWidth={7} />
              <circle cx={0} cy={-86} r={16} fill="#7A4A00" />
            </g>
          )}
          <RevealRing t={t} at={T.pin + 0.33} x={fx} y={fy - 40} r={110} boom={false} />
        </g>
      )}
      <NPill text="جامعة ولاية فلوريدا" x={Math.min(fx, 1560)} y={fy + 90} size={48} kind="white" id="c11p-fsu" p={pp(t, T.fsu)} />
      <YearBadge t={t} at={T.year} year={2012} from={2026} x={t < T.map ? 960 : moveTo(t, T.map, 960, 420, 0.6)} y={t < T.map ? 500 : moveTo(t, T.map, 500, 460, 0.6)} label="سنة" size={150} id="c11yb" />
    </g>
  );
};

// ═════════════════════════════ S8 · 675.60 · the study as a story: Jennifer Hames and her team ══════════════════════════
const BOARD8 = {x: 560, y: 170, w: 900, h: 470};
const LectureRoom: React.FC<{t: number; id: string; door?: boolean; light?: number}> = ({t, id, door, light = 1}) => {
  const g = uid('c11lr', id);
  return (
    <g>
      <defs>
        <linearGradient id={`${g}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24205E" /><stop offset="1" stopColor="#1A1648" /></linearGradient>
        <filter id={`${g}b`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={30} /></filter>
      </defs>
      <rect x={-200} y={-200} width={2320} height={1100} fill={`url(#${g}w)`} />
      {Array.from({length: 20}, (_, i) => <line key={i} x1={i * 110} y1={0} x2={i * 110} y2={760} stroke="#2E2872" strokeWidth={6} opacity={0.4} />)}
      {/* ceiling lamps */}
      {[360, 960, 1560].map((x, i) => (
        <g key={i}>
          <path d={`M${x - 160} 60 L${x + 160} 60 L${x + 420} 900 L${x - 420} 900 Z`} fill="#BFE6FF" opacity={0.05 * light} />
          <rect x={x - 110} y={40} width={220} height={22} rx={8} fill="#E8F6FF" stroke={OUT} strokeWidth={5} />
          <ellipse cx={x} cy={62} rx={150} ry={36} fill="#BFE6FF" opacity={0.3 * light} filter={`url(#${g}b)`} />
        </g>
      ))}
      {/* the board */}
      <rect x={BOARD8.x - 20} y={BOARD8.y - 20} width={BOARD8.w + 40} height={BOARD8.h + 40} rx={14} fill="#3A2E78" stroke={OUT} strokeWidth={8} />
      <rect x={BOARD8.x} y={BOARD8.y} width={BOARD8.w} height={BOARD8.h} rx={8} fill="#123A3E" />
      <rect x={BOARD8.x} y={BOARD8.y} width={BOARD8.w} height={BOARD8.h} rx={8} fill="#57D9FA" opacity={0.06} />
      <path d={`M${BOARD8.x + 40} ${BOARD8.y + 60} q60 -20 120 0 M${BOARD8.x + 40} ${BOARD8.y + 110} q90 -16 180 0`} fill="none" stroke="#E8F6FF" strokeWidth={4} opacity={0.35} />
      <rect x={BOARD8.x - 10} y={BOARD8.y + BOARD8.h + 6} width={BOARD8.w + 20} height={14} rx={5} fill="#5A4E98" stroke={OUT} strokeWidth={4} />
      {door && (
        <g>
          <rect x={1600} y={260} width={240} height={500} rx={10} fill="#FFD98A" stroke={OUT} strokeWidth={9} />
          <path d="M1600 760 L1400 1080 H2000 L1840 760 Z" fill="#FFD98A" opacity={0.18} />
          <rect x={1600} y={260} width={70} height={500} fill="#5A3A2A" stroke={OUT} strokeWidth={6} />
        </g>
      )}
      {/* floor */}
      <rect x={-200} y={760} width={2320} height={500} fill="#2A2050" />
      <line x1={-200} y1={760} x2={2120} y2={760} stroke={OUT} strokeWidth={8} />
      {Array.from({length: 12}, (_, i) => <line key={i} x1={i * 200 - 100} y1={762} x2={i * 240 - 360} y2={1100} stroke="#1A1438" strokeWidth={4} opacity={0.6} />)}
    </g>
  );
};
/** the card pinned on the board: a bridge drawing, a red whisper squiggle and a «؟» */
const StudyCard: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g transform={`translate(${x} ${y}) rotate(-3)`}>
    <rect x={-176} y={-126} width={360} height={260} rx={10} fill="#000" opacity={0.3} />
    <rect x={-180} y={-130} width={360} height={260} rx={10} fill="#EAE4F4" stroke={OUT} strokeWidth={7} />
    <path d="M-150 60 H150 M-110 60 V-20 M110 60 V-20 M-150 20 Q-110 70 -110 -20 Q0 60 110 -20 Q150 70 150 20" fill="none" stroke="#2A2460" strokeWidth={6} />
    <path d="M-60 -70 q15 -18 30 0 t30 0 t30 0" fill="none" stroke={RED} strokeWidth={7} strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(t * 6)} />
    <GlowText text="؟" x={110} y={-70} size={80} tone="gold" id="c11card-q" />
    <circle cx={0} cy={-120} r={14} fill={RED} stroke={OUT} strokeWidth={4} />
  </g>
);
export const S8: React.FC<{t: number}> = ({t}) => {
  const [hx] = move(t, T.s8, [560, 0], [760, 0], 0.9);
  const cardQ = pop(t, T.card);
  cueSfx('pop', 'c11-card8', t >= T.card && t < T.card + 0.3, 1100, {at: T.card, hit: 0.125});
  return (
    <g>
      <LectureRoom t={t} id="s8" />
      {cardQ.o > 0 && <g transform={`translate(1150 400) scale(${cardQ.s}) translate(-1150 -400)`} opacity={cardQ.o}><StudyCard t={t} x={1150} y={400} /></g>}
      <Pop t={t} at={T.team} x={1380} y={980} k="team1">
        <StoryPerson x={1380} y={1000} s={1.0} role="scientist" outfit="labcoat" glasses rim={LABRIM} flip t={t + 1} id="c11team1" />
      </Pop>
      <Pop t={t} at={T.team + 0.12} x={1620} y={980} k="team2">
        <StoryPerson x={1620} y={1000} s={0.96} role="woman" outfit="labcoat" hair="bun" rim={LABRIM} flip t={t + 2} id="c11team2" />
      </Pop>
      <ellipse cx={hx} cy={1004} rx={110} ry={16} fill="#000" opacity={0.3} />
      <StoryPerson x={hx} y={1000} s={1.25} role="woman" outfit="labcoat" hair="long" prop="clipboard" rim={LABRIM} t={t} id="c11hames" pose={t >= T.card ? 'point' : t >= T.s8 + 0.9 ? 'hold' : 'walk'} />
      <NPill text="جينيفر هيمز" x={760} y={470} size={48} kind="white" id="c11p-hames" p={pp(t, T.hames)} />
      <NPill text="لأول مرة" x={1150} y={600} size={48} kind="gold" id="c11p-first" p={pp(t, T.first)} />
      {t >= T.first && t < T.first + 0.9 && [0, 1, 2, 3].map((i) => {
        const u = clamp01((t - T.first - i * 0.05) / 0.6);
        return <Sparkle key={i} x={1150 + Math.cos(i * 1.7) * (130 + 60 * u)} y={600 + Math.sin(i * 1.7) * (50 + 30 * u)} r={16 * Math.sin(Math.PI * u)} o={1} color="#FFF4C8" />;
      })}
    </g>
  );
};

// ═════════════════════════════ S9–S10 · 431 students → about half of them felt it ══════════════════════════════════════
const GC = 24, GR = 18;
type GridLay = {cx: number; y: number; cw: number; ch: number};
const cellXY = (i: number, L: GridLay): [number, number] => [L.cx - (GC * L.cw) / 2 + (i % GC) * L.cw + L.cw / 2, L.y + Math.floor(i / GC) * L.ch + L.ch / 2];
const Student: React.FC<{x: number; y: number; c: string; s: number; o: number}> = ({x, y, c, s, o}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-12 13 Q-12 1 0 1 Q12 1 12 13 Z" fill={c} stroke={OUT} strokeWidth={2.5} />
    <circle cx={0} cy={-5} r={6.5} fill={c} stroke={OUT} strokeWidth={2.5} />
  </g>
);
/** exactly 431 heads (24 × 18 = 432 cells, the last stays empty) */
const Grid: React.FC<{t: number; L: GridLay; sc: number; half?: boolean}> = ({t, L, sc, half}) => {
  const shake = t >= T.shock && half ? Math.sin((t - T.shock) * 40) * 10 * Math.exp(-(t - T.shock) * 6) : 0;
  const els: React.ReactNode[] = [];
  const sweepX = L.cx - (GC * L.cw) / 2 + (GC * L.cw) * clamp01((t - T.half) / 0.6);
  for (let i = 0; i < 431; i++) {
    const [x, y] = cellXY(i, L);
    const col = i % GC, row = Math.floor(i / GC);
    const at = T.count + (GC - 1 - col + row) * 0.028;
    const q = half ? {s: 1, o: 1} : pop(t, at);
    const right = col >= GC / 2;
    const lit = half && right ? ease.out(clamp01((t - T.half - 0.3 - (col - GC / 2) * 0.02) / 0.3)) : 0;
    const c = lit > 0.5 ? '#FFC970' : '#8A86C8';
    els.push(<Student key={i} x={x} y={y - 6 * lit} c={c} s={q.s * sc * (1 + 0.1 * lit)} o={q.o} />);
  }
  const gx0 = L.cx - (GC * L.cw) / 2;
  return (
    <g transform={`translate(${shake} 0)`}>
      {half && t >= T.half + 0.3 && (
        <rect x={L.cx - 6} y={L.y - 20} width={(GC * L.cw) / 2 + 20} height={GR * L.ch + 30} rx={24} fill={GOLD} opacity={0.12 * ease.out(clamp01((t - T.half - 0.3) / 0.4))} />
      )}
      {els}
      {half && t >= T.half && t < T.half + 1.2 && (
        <g opacity={1 - clamp01((t - T.half - 0.8) / 0.4)}>
          <line x1={gx0} x2={sweepX} y1={L.y + GR * L.ch + 16} y2={L.y + GR * L.ch + 16} stroke={GOLD} strokeWidth={8} strokeLinecap="round" />
          <line x1={L.cx} x2={L.cx} y1={L.y - 20} y2={L.y - 20 + (GR * L.ch + 40) * clamp01((t - T.half - 0.2) / 0.4)} stroke={GOLD} strokeWidth={8} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};
const L9: GridLay = {cx: 960, y: 400, cw: 40, ch: 27};
export const S9: React.FC<{t: number}> = ({t}) => {
  cueSfx('footsteps', 'c11-steps9', t >= T.s9 && t < T.s9 + 0.3, 1500, {at: T.s9, gain: 0.6});
  return (
    <g>
      <LectureRoom t={t} id="s9" door light={0.7} />
      <rect x={L9.cx - (GC * L9.cw) / 2 - 30} y={L9.y - 30} width={GC * L9.cw + 60} height={GR * L9.ch + 50} rx={30} fill="#0E0A2E" opacity={0.55} />
      <Grid t={t} L={L9} sc={1.1} />
      {/* students stream in through the door with their sheets */}
      {[0, 1, 2].map((i) => {
        const at = T.s9 + i * 0.35;
        const [x] = move(t, at, [1720, 0], [1320 - i * 330, 0], 1.3);
        const walking = t < at + 1.3;
        const o = 1 - clamp01((t - T.students - 0.6) / 0.4);
        if (o <= 0) return null;
        return (
          <g key={i} opacity={o}>
            <ellipse cx={x} cy={1064} rx={80} ry={12} fill="#000" opacity={0.3} />
            <StoryPerson x={x} y={1060} s={0.82} role="student" prop="document" rim={LABRIM} flip pose={walking ? 'walk' : 'hold'} t={t + i} id={`c11st${i}`} />
          </g>
        );
      })}
      <CountNumber t={t} at={T.count} value="431" x={960} y={170} size={150} id="c11n431" />
      <NPill text="طالب جامعي" x={960} y={320} size={48} kind="white" id="c11p-stu" p={pp(t, T.students)} />
    </g>
  );
};
const L10: GridLay = {cx: 1185, y: 330, cw: 48, ch: 35};
export const S10: React.FC<{t: number}> = ({t}) => (
  <g>
    <NightSky t={t} id="c11s10sky" />
    <GridFloor id="c11s10f" t={t} />
    <Grid t={t} L={L10} sc={1.45} half />
    <NPill text="حوالي نص" x={1185} y={220} size={56} kind="white" id="c11p-half" p={pp(t, T.half)} />
    <Flash t={t} at={T.shock} strength={0.4} />
  </g>
);

// ═════════════════════════════ S11 · 685.50 · six students: fine ✔ — three of them felt it ═══════════════════════════
const SIX = [300, 564, 828, 1092, 1356, 1620];
export const S11: React.FC<{t: number}> = ({t}) => {
  cueSfx('whoosh', 'c11-felt', t >= T.felt && t < T.felt + 0.3, 960, {at: T.felt, hit: 0.2, gain: 0.7});
  return (
    <g>
      <LectureRoom t={t} id="s11" light={0.8} />
      <rect x={0} y={0} width={W} height={H} fill="#0F0A3A" opacity={0.3} />
      {SIX.map((x, i) => {
        const at = T.never + i * 0.1;
        const felt = i % 2 === 1;
        const s = 1.35, base = 1180;
        const hy = base - 330 * s;
        const look = felt && t >= T.felt + 0.3;
        const wk = felt && t >= T.felt ? clamp01((t - T.felt) / 0.3) * (1 - clamp01((t - T.felt - 0.9) / 0.4) * 0.5) : 0;
        return (
          <g key={i}>
            <StoryPerson x={x} y={base} s={s} role="student" prop="document" rim={LABRIM} flip={look ? i < 3 : i >= 3} pose={look ? 'shock' : 'hold'} t={t + i * 0.6} id={`c11six${i}`} />
            <Pop t={t} at={at} x={x} y={hy - 150} k={`tick${i}`} sfx="tick">
              <circle cx={x} cy={hy - 150} r={52} fill={GREEN} opacity={0.22} />
              <Mark kind="check" x={x} y={hy - 150} r={38} />
            </Pop>
            {felt && <RedWave t={t} x={x + 95} y={hy - 70} s={0.55} o={wk * 0.8} seed={i + 4} />}
          </g>
        );
      })}
    </g>
  );
};

// ═════════════════════════════ S12 · 689.40 · a bus stop of everyday people — very common, totally normal ═══════════════
type Role12 = 'chef' | 'nurse' | 'student' | 'oldMan' | 'worker' | 'woman';
const LINE12: {role: Role12; x: number; prop?: 'cane'}[] = [
  {role: 'chef', x: 270}, {role: 'nurse', x: 545}, {role: 'student', x: 820}, {role: 'oldMan', x: 1095, prop: 'cane'}, {role: 'worker', x: 1370}, {role: 'woman', x: 1645},
];
export const S12: React.FC<{t: number}> = ({t}) => (
  <g>
    <g transform="translate(0 -250)"><NightCity t={t} id="c11s12city" base={1000} /></g>
    <rect x={0} y={750} width={W} height={H - 750} fill="#2C2858" />
    <line x1={0} y1={750} x2={W} y2={750} stroke="#5A54A0" strokeWidth={8} />
    {/* the bus stop shelter */}
    <g>
      <rect x={140} y={330} width={1640} height={40} rx={14} fill="#3A3480" stroke={OUT} strokeWidth={8} />
      <rect x={160} y={370} width={1600} height={8} fill="#57D9FA" opacity={0.5} />
      {[180, 1740].map((x) => <rect key={x} x={x - 10} y={370} width={20} height={600} fill="#2A2650" stroke={OUT} strokeWidth={5} />)}
      <rect x={200} y={390} width={1520} height={360} fill="#57D9FA" opacity={0.06} />
      <ellipse cx={960} cy={390} rx={700} ry={60} fill="#BFE6FF" opacity={0.12} />
      <rect x={1520} y={200} width={170} height={120} rx={14} fill="#1E1838" stroke={OUT} strokeWidth={6} />
      <rect x={1540} y={220} width={130} height={80} rx={8} fill="#FFC928" opacity={0.8} />
    </g>
    <ellipse cx={960} cy={1000} rx={900} ry={50} fill="#BFE6FF" opacity={0.08} />
    {LINE12.map((p, i) => {
      const s = 0.98;
      const hy = 985 - 330 * s;
      const wAt = T.common + i * 0.12;
      const wo = t >= wAt ? clamp01((t - wAt) / 0.2) * (1 - clamp01((t - wAt - 0.6) / 0.4)) : 0;
      cueSfx('pop', `c11-wave12-${i}`, t >= wAt && t < wAt + 0.3, p.x, {at: wAt, hit: 0.125, gain: 0.6});
      return (
        <g key={i}>
          <ellipse cx={p.x} cy={988} rx={90} ry={14} fill="#000" opacity={0.3} />
          <StoryPerson x={p.x} y={985} s={s} role={p.role} prop={p.prop} rim="#FFC928" flip={p.x > 960} pose={t >= T.normal + i * 0.06 ? 'cheer' : 'idle'} t={t + i * 0.7} id={`c11ln${i}`} />
          {wo > 0 && <RedWave t={t} x={p.x} y={hy - 120} s={0.42} o={wo * 0.8} seed={i + 2} />}
          <Pop t={t} at={T.normal + i * 0.07} x={p.x} y={hy - 120} k={`ok12-${i}`} sfx={i % 2 ? null : 'tick'}>
            <circle cx={p.x} cy={hy - 120} r={42} fill={GREEN} opacity={0.22} />
            <Mark kind="check" x={p.x} y={hy - 120} r={30} />
          </Pop>
        </g>
      );
    })}
    <NPill text="شائع جداً" x={960} y={150} size={52} kind="gold" id="c11p-common" p={t < T.normal ? pp(t, T.common) : 1 - (t - T.normal) / 0.25} />
    <NPill text="ناس طبيعيين تماماً" x={960} y={150} size={52} kind="white" id="c11p-normal" p={pp(t, T.normal + 0.15)} />
  </g>
);

// ═════════════════════════════ S13 · 692.95 · RE-HOOK: the gold «؟» box — «هنا أجمل جزء» ══════════════════════════════
export const S13: React.FC<{t: number}> = ({t}) => {
  const bx = 760, by = 470;
  const crack = clamp01((t - T.crack) / 0.4);
  const stream = t >= T.best ? clamp01((t - T.best) / 0.3) : 0;
  cueSfx('riser', 'c11-riser13', t >= T.best && t < T.best + 0.3, bx, {at: T.best, gain: 0.7});
  cueSfx('sparkle', 'c11-crack13', t >= T.crack && t < T.crack + 0.3, bx, {at: T.crack, hit: 0.1});
  return (
    <g>
      <NightSky t={t} id="c11s13sky" />
      <rect x={0} y={0} width={W} height={H} fill="#3A0E6A" opacity={0.3} />
      <Rays t={t} id="c11s13r" tone="gold" x={bx} y={by} n={20} spin={2} />
      <Bokeh t={t} n={16} color="#FFC928" seed={5} />
      <HoloRing x={bx} y={by + 300} rx={300} t={t} />
      <MysteryBox t={t} at={T.s13} x={bx} y={by} size={240} id="c11box" />
      {stream > 0 && Array.from({length: 12}, (_, i) => {
        const a = (i / 12) * Math.PI * 2 + t * 1.2;
        const d = 230 + 30 * Math.sin(t * 3 + i);
        return <Sparkle key={i} x={bx + Math.cos(a) * d} y={by + Math.sin(a) * d * 0.8} r={(10 + 8 * Math.sin(t * 5 + i)) * stream} o={stream} color="#FFF4C8" />;
      })}
      {crack > 0 && (
        <g opacity={crack}>
          {[[-1, -1], [1, -0.6], [0.3, 1], [-0.8, 0.7]].map(([dx, dy], i) => (
            <path key={i} d={`M${bx} ${by} L${bx + dx * 60} ${by + dy * 40} L${bx + dx * 140 * crack} ${by + dy * 110 * crack}`} stroke="#FFF8D8" strokeWidth={10} strokeLinecap="round" fill="none" />
          ))}
          <circle cx={bx} cy={by} r={70 * crack} fill="#FFF8D8" opacity={0.5} />
        </g>
      )}
      <RevealRing t={t} at={T.crack} x={bx} y={by} r={260} boom={false} />
    </g>
  );
};

// ═════════════════════════════ THE RACE inside your head (S14 window → S15 full frame) — 1920×1080 race coordinates ════
const LANE_G = 560, LANE_B = 860, START = 640, FINISH = 1300;
const runnerX = (t: number) => {
  if (t < T.reflex) return START;
  if (t < T.act) return move(t, T.reflex, [START, 0], [FINISH - 110, 0], 0.62, ease.out)[0];
  return move(t, T.act - 0.1, [FINISH - 110, 0], [FINISH + 10, 0], 0.32, ease.out)[0];
};
/** the GOLD REFLEX: a small glowing runner (feet at x, y) */
const GoldRunner: React.FC<{t: number; x: number; y: number; s?: number; run: number; cheer: number; id: string}> = ({t, x, y, s = 1, run, cheer, id}) => {
  const g = uid('c11gr', id);
  const sw = run * Math.sin(t * 16);
  const leg = (sd: number) => {
    const a = sd * sw * 0.9;
    return `M0 -70 L${Math.sin(a) * 40} ${-70 + Math.cos(a) * 36} L${Math.sin(a) * 40 + Math.sin(a * 1.4 - 0.4 * run) * 34} ${-70 + Math.cos(a) * 36 + 36}`;
  };
  const arm = (sd: number) => {
    if (cheer > 0) return `M0 -122 L${sd * 30} ${-150 - 10 * cheer} L${sd * 40} ${-190 - 10 * cheer}`;
    const a = -sd * sw * 1.1;
    return `M0 -122 L${Math.sin(a) * 34} ${-122 + Math.cos(a) * 30} L${Math.sin(a) * 34 + 26} ${-122 + Math.cos(a) * 30 - 10}`;
  };
  const crouch = run > 0 ? 0 : 1 - cheer;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${run * 14 - crouch * 8} 0 -60)`}>
      <defs><filter id={`${g}b`} x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation={12} /></filter></defs>
      <ellipse cx={0} cy={-90} rx={70} ry={110} fill={GOLD} opacity={0.5} filter={`url(#${g}b)`} />
      {[-1, 1].map((sd) => <path key={`l${sd}`} d={leg(sd)} fill="none" stroke={OUT} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />)}
      {[-1, 1].map((sd) => <path key={`L${sd}`} d={leg(sd)} fill="none" stroke={GOLD} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />)}
      <path d="M0 -70 L4 -132" stroke={OUT} strokeWidth={30} strokeLinecap="round" />
      <path d="M0 -70 L4 -132" stroke="#FFD84A" strokeWidth={20} strokeLinecap="round" />
      {[-1, 1].map((sd) => <path key={`a${sd}`} d={arm(sd)} fill="none" stroke={OUT} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />)}
      {[-1, 1].map((sd) => <path key={`A${sd}`} d={arm(sd)} fill="none" stroke={GOLD} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />)}
      <circle cx={8} cy={-162} r={26} fill="#FFE07A" stroke={OUT} strokeWidth={6} />
      <path d="M-4 -176 Q8 -186 22 -178" fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
    </g>
  );
};
/** the wooden stool (Flow art `wooden-stool` when it lands; code fallback) — feet at (x, y), seat at y − 108·s */
const Stool: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <ArtOr name="wooden-stool" x={x} y={y + 4 * s} h={118 * s}>
    <g>
      <rect x={x - 70 * s} y={y - 108 * s} width={140 * s} height={22 * s} rx={8 * s} fill="#6A4A3A" stroke={OUT} strokeWidth={6} />
      <path d={`M${x - 52 * s} ${y - 86 * s} L${x - 64 * s} ${y} M${x + 52 * s} ${y - 86 * s} L${x + 64 * s} ${y}`} stroke={OUT} strokeWidth={16 * s} strokeLinecap="round" />
      <path d={`M${x - 52 * s} ${y - 86 * s} L${x - 64 * s} ${y} M${x + 52 * s} ${y - 86 * s} L${x + 64 * s} ${y}`} stroke="#8A5E44" strokeWidth={8 * s} strokeLinecap="round" />
    </g>
  </ArtOr>
);
/** the BLUE THINKER: SITS upright on a stool, ASLEEP (head tilted, eyes closed, a small moon — no letters) and jolts awake
 *  at `wake` (eyes open, glasses). Never horizontal. Feet at (x, y). */
type TPose = 'idle' | 'shock' | 'think' | 'talk' | 'point' | 'hold' | 'up';
const Thinker: React.FC<{t: number; x: number; y: number; s: number; wake?: number; poses?: [number, TPose][]; flip?: boolean; id: string}> = ({t, x, y, s, wake, poses = [], flip, id}) => {
  const up = wake !== undefined ? ease.out(clamp01((t - wake) / 0.3)) : 0;
  const jolt = wake !== undefined && t >= wake ? Math.sin((t - wake) * 30) * 5 * Math.exp(-(t - wake) * 5) : 0;
  const breath = (1 - up) * Math.sin(t * 1.6) * 2;
  const slump = (1 - up) * 12 + breath;
  const dir = flip ? -1 : 1;
  const hip: [number, number] = [x, y - 100 * s];
  const youPoses: [number, YouPose][] = poses.map(([at, p]) => [at, p]);
  const hx = x, hy = y - 330 * s;
  const asleep = up < 0.5;
  const moonK = 1 - up;
  return (
    <g transform={`translate(${jolt} 0)`}>
      <Stool x={x} y={y} s={s} />
      <g transform={`rotate(${dir * slump} ${hip[0]} ${hip[1]})`}>
        <YouPerson t={t} id={id} x={x} y={y} s={s} flip={flip} sit="none" body="#2A5FB8" rim={BLUE} poses={youPoses.length ? youPoses : undefined} />
        <g transform={`translate(${hx + dir * 18 * s} ${hy + 6 * s})`}>
          {[-1, 1].map((k) => (
            <g key={k}>
              <circle cx={k * 28 * s} cy={0} r={22 * s} fill="#0E1238" stroke="#E8F6FF" strokeWidth={6 * s} />
              {asleep ? (
                <path d={`M${k * 28 * s - 11 * s} ${2 * s} Q${k * 28 * s} ${10 * s} ${k * 28 * s + 11 * s} ${2 * s}`} fill="none" stroke="#E8F6FF" strokeWidth={4 * s} strokeLinecap="round" />
              ) : (
                <circle cx={k * 28 * s + dir * 4 * s} cy={0} r={7 * s} fill="#E8F6FF" />
              )}
            </g>
          ))}
          <path d={`M${-6 * s} 0 H${6 * s}`} stroke="#E8F6FF" strokeWidth={5 * s} />
        </g>
      </g>
      {moonK > 0.02 && (
        <g transform={`translate(${hx + dir * 150 * s} ${hy - 50 * s + Math.sin(t * 1.8) * 6}) scale(${s * 1.3})`} opacity={moonK}>
          <circle r={40} fill="#FFE07A" opacity={0.3} />
          <circle r={28} fill="#FFE07A" stroke={OUT} strokeWidth={5} />
          <circle cx={13} cy={-9} r={24} fill="#2A0B52" />
        </g>
      )}
    </g>
  );
};
const RaceTrack: React.FC<{t: number; wake?: number; thinkerPoses?: [number, TPose][]; prints?: number; thinkerFlip?: boolean}> = ({t, wake, thinkerPoses, prints, thinkerFlip}) => {
  const rx = runnerX(t);
  const moving = t >= T.reflex && t < T.reflex + 0.65 ? 1 : t >= T.act - 0.1 && t < T.act + 0.25 ? 0.8 : 0;
  const cheer = t >= T.act + 0.1 ? ease.out(clamp01((t - T.act - 0.1) / 0.25)) : 0;
  const broke = t >= T.act ? ease.out(clamp01((t - T.act) / 0.45)) : 0;
  const trail = t >= T.reflex ? 1 - clamp01((t - T.reflex - 0.8) / 1.5) : 0;
  cueSfx('sparkle', 'c11-ribbon', t >= T.act && t < T.act + 0.3, 1300, {at: T.act, hit: 0.1});
  return (
    <g>
      <MindWorld t={t} id="c11mind" tone="violet" calm={0.8} />
      <path d={`M240 ${LANE_G - 70} H1680 L1760 ${LANE_B + 60} H160 Z`} fill="#1A0E44" stroke={OUT} strokeWidth={8} />
      {[LANE_G - 70, (LANE_G + LANE_B) / 2 - 20, LANE_B + 60].map((y, i) => <line key={i} x1={200} x2={1720} y1={y} y2={y} stroke="#E2C8FF" strokeWidth={5} opacity={0.45} />)}
      <rect x={START + 30} y={LANE_G - 70} width={14} height={LANE_B + 60 - LANE_G + 70} fill="#FFFFFF" opacity={0.8} />
      <rect x={FINISH} y={LANE_G - 70} width={14} height={LANE_B + 60 - LANE_G + 70} fill="#FFFFFF" opacity={0.35} />
      <rect x={FINISH - 6} y={LANE_G - 340} width={20} height={300} fill="#8C7BE0" stroke={OUT} strokeWidth={5} />
      {broke < 1 && <path d={`M${FINISH + 4} ${LANE_G - 140} Q${FINISH + 40} ${LANE_G - 120 + 10 * Math.sin(t * 4)} ${FINISH + 4} ${LANE_G - 60}`} fill="none" stroke={GOLD} strokeWidth={12} strokeLinecap="round" opacity={1 - broke} />}
      {broke > 0 && (
        <g>
          <path d={`M${FINISH + 4} ${LANE_G - 140} q${30 * broke} ${40 + 40 * broke} ${10 * broke} ${90 * broke}`} fill="none" stroke={GOLD} strokeWidth={12} strokeLinecap="round" />
          {broke < 1 && Array.from({length: 8}, (_, i) => {
            const a = (i / 8) * Math.PI * 2;
            const d = 40 + 160 * broke;
            return <Sparkle key={i} x={FINISH + Math.cos(a) * d} y={LANE_G - 100 + Math.sin(a) * d} r={22 * (1 - broke) + 6} o={1 - broke} color="#FFF4C8" />;
          })}
        </g>
      )}
      {prints !== undefined && Array.from({length: 7}, (_, i) => {
        const q = pop(t, prints + i * 0.08);
        return <ellipse key={i} cx={START + 120 + i * 105} cy={LANE_G + (i % 2 ? 18 : -12)} rx={26 * q.s} ry={12 * q.s} fill={GOLD} opacity={q.o * 0.9} />;
      })}
      {trail > 0 && rx > START + 20 && (
        <path d={`M${START + 40} ${LANE_G - 60} L${lerp(START + 40, rx - 40, 0.3)} ${LANE_G - 90} L${lerp(START + 40, rx - 40, 0.55)} ${LANE_G - 50} L${lerp(START + 40, rx - 40, 0.8)} ${LANE_G - 85} L${rx - 40} ${LANE_G - 60}`}
          fill="none" stroke="#FFE07A" strokeWidth={10} strokeLinejoin="round" opacity={0.85 * trail} />
      )}
      <GoldRunner t={t} x={rx} y={LANE_G} s={1.15} run={moving} cheer={cheer} id="race" />
      <Thinker t={t} x={START + 25} y={LANE_B} s={0.72} wake={wake} poses={thinkerPoses} flip={thinkerFlip} id="c11thinker" />
    </g>
  );
};

// ═════════════════════════════ S14 ★ · 696.05 · THE REFLEX — the gold runner yanks you a step back before the thinker wakes
const YOU14 = {x: 520, y: 1000, s: 1.25};
const YOU14B = {x: 470, y: 1072, s: 1.4};
const WIN = {x: 1350, y: 400, r: 330};
export const S14: React.FC<{t: number}> = ({t}) => {
  const c = camKeys(t, [[T.s14, 960, 560, 1.0], [T.slow, 940, 545, 1.06], [T.yank + 0.6, 940, 550, 1.04]]);
  const [xw, yw] = move(t, T.yank, [YOU14.x, YOU14.y], [YOU14B.x, YOU14B.y], 0.45);
  const s = moveTo(t, T.yank, YOU14.s, YOU14B.s, 0.45);
  const [hx, hy] = toScr(c, ...headOf(xw, yw, s));
  const [lx, ly] = toScr(c, xw, yw - 60 * s);
  const [wx, wy] = toScr(c, xw, yw - 200 * s);
  const slow = t >= T.slow && t < T.yank ? ease.out(clamp01((t - T.slow) / 0.4)) : t >= T.yank ? 1 - ease.out(clamp01((t - T.yank) / 0.3)) : 0;
  const fxT = t < T.slow ? t : t < T.yank ? T.slow + (t - T.slow) * 0.12 : T.slow + (T.yank - T.slow) * 0.12 + (t - T.yank);
  const op = ease.inOut(clamp01((t - T.slow) / 0.55));
  const cx = lerp(hx, WIN.x, op), cy = lerp(hy, WIN.y, op), r = lerp(40, WIN.r, op);
  const k = r / 430;
  const legs = t >= T.reflex + 0.95 ? clamp01((t - T.reflex - 0.95) / 0.2) * (1 - clamp01((t - T.yank - 0.6) / 0.6)) : 0;
  const yk = clamp01((t - T.yank) / 0.8);
  const g = uid('c11win', 's14');
  cueSfx('low_drone', 'c11-slow', t >= T.slow && t < T.slow + 0.3, 960, {at: T.slow, gain: 0.5});
  cueSfx('whoosh', 'c11-bolt', t >= T.reflex && t < T.reflex + 0.3, WIN.x, {at: T.reflex + 0.05, hit: 0.3});
  cueSfx('thump', 'c11-yank', t >= T.yank && t < T.yank + 0.3, wx, {at: T.yank, hit: 0.03});
  return (
    <g>
      <g transform={camT(c[0], c[1], c[2])}>
        <BridgeWorld t={t} id="s14" fxT={fxT} wind={1 - slow} />
        <YouBack t={t} id="c11you14" x={xw} y={yw} s={s} glow={legs > 0 ? legs : yk > 0 && yk < 1 ? 1 - yk : 0} />
      </g>
      <rect x={0} y={0} width={W} height={H} fill="#1A3A9A" opacity={0.28 * slow} />
      {legs > 0 && <ellipse cx={lx} cy={ly} rx={80} ry={100} fill={GOLD} opacity={0.5 * legs} />}
      {/* THE YANK: a gold tether of light pulls him one step BACK (toward the camera, away from the railing) */}
      {yk > 0 && yk < 1 && (
        <g opacity={1 - yk}>
          <path d={`M${wx} ${wy} Q${wx - 120} ${wy + 220} ${wx - 260} ${H + 60}`} fill="none" stroke={GOLD} strokeWidth={16 * (1 - yk) + 4} strokeLinecap="round" />
          <circle cx={wx} cy={wy} r={30 + 160 * yk} fill="none" stroke={GOLD} strokeWidth={8} />
        </g>
      )}
      {t >= T.reflex + 0.1 && (
        <NeuronPath t={t} id="c11sig" at={T.reflex + 0.15} points={[[WIN.x - WIN.r * 0.75, WIN.y + WIN.r * 0.6], [lerp(WIN.x, lx, 0.6), WIN.y + WIN.r * 1.0], [lx, ly]]} dur={0.85} color={GOLD} width={10} out={T.yank + 0.6} />
      )}
      {op > 0.01 && (
        <g>
          <path d={`M${hx + 40} ${hy - 60} Q${lerp(hx, cx, 0.5)} ${Math.min(hy, cy) - 140} ${cx - r * 0.7} ${cy - r * 0.55}`} fill="none" stroke="#B27CFF" strokeWidth={16} opacity={0.25 * op} strokeLinecap="round" />
          <path d={`M${hx + 40} ${hy - 60} Q${lerp(hx, cx, 0.5)} ${Math.min(hy, cy) - 140} ${cx - r * 0.7} ${cy - r * 0.55}`} fill="none" stroke="#E2C8FF" strokeWidth={5} opacity={0.75 * op} strokeLinecap="round" />
          <defs><clipPath id={`${g}c`}><circle cx={cx} cy={cy} r={r - 6} /></clipPath></defs>
          <circle cx={cx} cy={cy} r={r + 16} fill="#B27CFF" opacity={0.3} />
          <g clipPath={`url(#${g}c)`}>
            <g transform={`translate(${cx} ${cy}) scale(${k}) translate(-930 -640)`}>
              <RaceTrack t={t} />
            </g>
          </g>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={OUT} strokeWidth={12} />
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#E2C8FF" strokeWidth={6} />
        </g>
      )}
      <NPill text="غريزة البقاء" x={WIN.x} y={WIN.y + WIN.r + 70} size={48} kind="gold" id="c11p-reflex" p={pp(t, T.reflex)} />
      <Bubble t={t} at={T.before} lines={['…']} x={WIN.x - 70} y={WIN.y - 10} tx={WIN.x - 190} ty={WIN.y + 110} size={64} />
    </g>
  );
};

// ═════════════════════════════ S15 · 703.85 · inside: the thinker wakes up — «ليش رجعت فجأة؟» ═══════════════════════
export const S15: React.FC<{t: number}> = ({t}) => {
  const z = lerp(1.45, 1.55, ease.inOut(clamp01((t - T.s15) / 5)));
  const fx = 790, fy = 520;
  cueSfx('ding', 'c11-wake', t >= T.wake && t < T.wake + 0.3, fx, {at: T.wake + 0.05, hit: 0.02});
  return (
    <g>
      <g transform={`translate(960 560) scale(${z}) translate(-780 -690)`}>
        <RaceTrack t={t} wake={T.wake + 0.1} thinkerPoses={[[T.wake + 0.1, 'shock'], [T.look, 'think'], [T.ask, 'talk']]} prints={T.look} thinkerFlip={t >= T.look + 0.35 && t < T.look + 0.8} />
        <Pop t={t} at={T.look + 0.5} x={1260} y={LANE_G + 60} k="tether15">
          <path d={`M1120 ${LANE_G + 70} q50 -20 100 0 q30 12 50 -4`} fill="none" stroke={GOLD} strokeWidth={10} strokeLinecap="round" />
          <path d={`M1300 ${LANE_G + 50} q40 -14 80 6`} fill="none" stroke={GOLD} strokeWidth={10} strokeLinecap="round" />
          <circle cx={1285} cy={LANE_G + 58} r={22} fill={GOLD} opacity={0.35} />
        </Pop>
      </g>
      <NPill text="عقلك الواعي" x={fx} y={945} size={48} kind="cyan" id="c11p-aware" p={pp(t, T.aware)} />
      <Bubble t={t} at={T.ask} lines={['ليش رجعت فجأة؟']} x={1150} y={250} tx={fx + 60} ty={fy - 110} size={64} />
    </g>
  );
};

// ═════════════════════════════ S16–S17 · the empty drawer → the wrong note slapped onto the survival signal ═════════════
const StickyNote: React.FC<{t: number; id: string; w?: number; h?: number}> = ({t, id, w = 440, h = 200}) => (
  <g>
    <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} rx={10} fill="#000" opacity={0.3} />
    <path d={`M${-w / 2} ${-h / 2} H${w / 2} V${h / 2 - 30} L${w / 2 - 30} ${h / 2} H${-w / 2} Z`} fill="#D9283F" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <path d={`M${w / 2} ${h / 2 - 30} L${w / 2 - 30} ${h / 2 - 30} L${w / 2 - 30} ${h / 2}`} fill="#A81C30" stroke={OUT} strokeWidth={5} />
    <rect x={-40} y={-h / 2 - 14} width={80} height={26} rx={4} fill="#F4EFD8" opacity={0.75} />
    <g transform={`rotate(${Math.sin(t * 3) * 0.8})`}>
      <GlowText text="أكيد لأني" x={0} y={-30} size={56} tone="white" id={`${id}a`} glow={0} />
      <GlowText text="كنت أبي أنط" x={0} y={44} size={56} tone="white" id={`${id}b`} glow={0} />
    </g>
  </g>
);
/** the code filing cabinet with an EMPTY drawer that slides open (dr 0..1) — centre (x, y) */
const Cabinet: React.FC<{x: number; y: number; dr: number}> = ({x, y, dr}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={300} rx={260} ry={34} fill="#000" opacity={0.35} />
    <rect x={-190} y={-300} width={380} height={600} rx={18} fill="#7C8398" stroke={OUT} strokeWidth={10} />
    <rect x={-174} y={-284} width={24} height={568} rx={8} fill="#FFFFFF" opacity={0.18} />
    {[-190, 10, 200].map((dy, i) => (
      <g key={i}>
        <rect x={-160} y={dy - 80} width={320} height={160} rx={10} fill="#9AA1B4" stroke={OUT} strokeWidth={7} />
        <rect x={-50} y={dy - 12} width={100} height={22} rx={8} fill="#D9DCE6" stroke={OUT} strokeWidth={5} />
      </g>
    ))}
    {dr > 0 && (
      <g transform={`translate(0 ${-10 + 60 * dr}) scale(${1 + 0.14 * dr})`}>
        <rect x={-170} y={-70} width={340} height={110} rx={10} fill="#0C0A1C" stroke={OUT} strokeWidth={8} opacity={dr} />
        <rect x={-150} y={-56} width={300} height={70} rx={6} fill="#05040C" opacity={dr} />
        <rect x={-190} y={30} width={380} height={86} rx={10} fill="#8C93A8" stroke={OUT} strokeWidth={8} opacity={dr} />
        <rect x={-50} y={58} width={100} height={22} rx={8} fill="#D9DCE6" stroke={OUT} strokeWidth={5} opacity={dr} />
      </g>
    )}
  </g>
);
const ThinkerBust: React.FC<{t: number; pose: 'idle' | 'think' | 'hold' | 'up'; prop?: 'pen' | 'none'; id: string}> = ({t, pose, prop = 'none', id}) => (
  <StoryPerson x={560} y={1240} s={2.0} role="scientist" body="#2A5FB8" rim={BLUE} glasses hair="short" prop={prop} pose={pose} t={t} id={id} />
);
export const S16: React.FC<{t: number}> = ({t}) => {
  const dr = ease.inOut(clamp01((t - T.drawer) / 0.45));
  const scrib = clamp01((t - T.note) / 0.5);
  const noteQ = pop(t, T.note + 0.3);
  cueSfx('thump', 'c11-drawer', t >= T.drawer && t < T.drawer + 0.3, 1440, {at: T.drawer + 0.4, hit: 0.03});
  cueSfx('scribble', 'c11-scrib', t >= T.note && t < T.note + 0.3, 930, {at: T.note});
  return (
    <g>
      <MindWorld t={t} id="c11mind16" tone="violet" calm={0.6} />
      <Cabinet x={1440} y={640} dr={dr} />
      {dr > 0.5 && (
        <g opacity={(dr - 0.5) * 2 * (1 - clamp01((t - T.drawer - 0.9) / 0.5))}>
          {Array.from({length: 8}, (_, i) => {
            const u = clamp01((t - T.drawer - 0.3) / 0.8);
            return <circle key={i} cx={1440 + (rand(i * 2.1) - 0.5) * 300 * (0.5 + u)} cy={650 - 60 * u - rand(i * 3.3) * 40} r={10 + 14 * u} fill="#B8B0C8" opacity={0.4 * (1 - u)} />;
          })}
        </g>
      )}
      <Pop t={t} at={T.drawer + 0.45} x={1440} y={260} k="q16">
        <GlowText text="؟" x={1440} y={260} size={130} tone="white" id="c11q16" />
      </Pop>
      {/* the little desk in front of him */}
      <ThinkerBust t={t} id="c11thinker16" prop={t >= T.note - 0.2 && t < T.note + 0.6 ? 'pen' : 'none'} pose={t >= T.note + 0.5 ? 'up' : t >= T.note - 0.2 ? 'hold' : t >= T.drawer + 0.5 ? 'think' : 'idle'} />
      <rect x={300} y={940} width={700} height={40} rx={10} fill="#6A4A3A" stroke={OUT} strokeWidth={8} />
      <rect x={330} y={980} width={640} height={120} fill="#4A3228" stroke={OUT} strokeWidth={6} />
      {noteQ.o > 0 && (
        <g transform={`translate(930 ${700 - 40 * ease.out(clamp01((t - T.note - 0.5) / 0.4))}) rotate(5) scale(${noteQ.s})`} opacity={noteQ.o}>
          <StickyNote t={t} id="c11note16" />
          {scrib < 1 && <path d="M-160 -40 q40 -30 80 0 t80 0 t80 0 M-160 40 q40 -30 80 0 t80 0 t80 0" fill="none" stroke="#FFFFFF" strokeWidth={6} strokeDasharray="600" strokeDashoffset={600 * scrib} opacity={1 - scrib} />}
        </g>
      )}
    </g>
  );
};
const SIG = {x: 1100, y: 420};
/** the GOLD survival signal: a glowing beam pointing BACK with a tiny step-back figure */
const SurvivalSignal: React.FC<{t: number; p: number}> = ({t, p}) => {
  if (p <= 0) return null;
  const g = uid('c11sig', 'icon');
  return (
    <g opacity={p}>
      <defs><filter id={`${g}b`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={14} /></filter></defs>
      <path d={`M${W + 40} ${SIG.y} H${lerp(W + 40, SIG.x + 240, p)}`} stroke={GOLD} strokeWidth={26} strokeLinecap="round" opacity={0.35} filter={`url(#${g}b)`} />
      <path d={`M${W + 40} ${SIG.y} H${lerp(W + 40, SIG.x + 240, p)}`} stroke="#FFE07A" strokeWidth={10} strokeLinecap="round" />
      <g transform={`translate(${SIG.x} ${SIG.y}) scale(${popRef(p).s})`}>
        <rect x={-250} y={-110} width={500} height={220} rx={110} fill={GOLD} opacity={0.3} filter={`url(#${g}b)`} />
        <rect x={-240} y={-100} width={480} height={200} rx={100} fill="#2A1A00" stroke={GOLD} strokeWidth={10} />
        {/* the arrow pointing BACK + a tiny figure stepping back */}
        <path d="M120 0 H-120 M-60 -56 L-120 0 L-60 56" fill="none" stroke="#FFE07A" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
        <g transform={`translate(150 52) scale(0.3)`}>
          <circle cx={0} cy={-260} r={44} fill="#FFE07A" stroke={OUT} strokeWidth={8} />
          <path d={`M0 -210 L-10 -90 M-10 -90 L-60 0 M-10 -90 L40 0 M0 -180 L-60 -120 M0 -180 L60 -140`} stroke="#FFE07A" strokeWidth={24} strokeLinecap="round" fill="none" />
        </g>
        <Sparkle x={210} y={-80} r={14 + 4 * Math.sin(t * 5)} o={0.9} color="#FFF4C8" />
      </g>
    </g>
  );
};
export const S17: React.FC<{t: number}> = ({t}) => {
  const beam = ease.out(clamp01((t - T.s17) / 0.45));
  const [nx, ny] = move(t, T.slap - 0.35, [930, 740], [SIG.x + 60, SIG.y + 10], 0.45);
  const nrot = moveTo(t, T.slap - 0.35, 5, -7, 0.45);
  const gl = t >= T.glitch && t < T.glitch + 0.9 ? (noise1(t * 30, 7) > -0.1 ? 1 : 0.3) * (1 - clamp01((t - T.glitch - 0.5) / 0.4)) : 0;
  const red = t >= T.glitch ? clamp01((t - T.glitch) / 0.3) : 0;
  cueSfx('paper', 'c11-slap', t >= T.slap && t < T.slap + 0.3, SIG.x, {at: T.slap, hit: 0.02});
  cueSfx('glitch', 'c11-glitch17', t >= T.glitch && t < T.glitch + 0.3, SIG.x, {at: T.glitch, hit: 0.05});
  return (
    <g>
      <MindWorld t={t} id="c11mind17" tone="violet" calm={0.6} />
      <rect x={0} y={0} width={W} height={H} fill="#E23A4E" opacity={0.12 * red} />
      <SurvivalSignal t={t} p={beam} />
      <NPill text="إشارة النجاة" x={SIG.x} y={SIG.y - 170} size={52} kind="gold" id="c11p-sig" p={pp(t, T.signal)} />
      {gl > 0 && (
        <g opacity={0.6 * gl}>
          <rect x={SIG.x - 270} y={SIG.y - 120} width={540} height={240} fill={CYAN} opacity={0.25} transform="translate(-10 0)" />
          <rect x={SIG.x - 270} y={SIG.y - 120} width={540} height={240} fill="#FF6FB5" opacity={0.25} transform="translate(10 4)" />
          <rect x={0} y={SIG.y + 20} width={W} height={6} fill={RED} />
          <rect x={200} y={SIG.y - 70} width={W - 400} height={3} fill={CYAN} opacity={0.8} />
        </g>
      )}
      <ThinkerBust t={t} id="c11thinker17" pose={t >= T.slap ? 'up' : 'hold'} />
      <g transform={`translate(${nx + (gl > 0 ? (noise1(t * 40, 2) > 0 ? 8 : -8) : 0)} ${ny}) rotate(${nrot}) scale(${t >= T.slap ? 0.88 : 1})`}>
        <StickyNote t={t} id="c11note17" />
      </g>
      <Pop t={t} at={T.glitch + 0.1} x={560} y={330} k="q17">
        <GlowText text="؟" x={560} y={330} size={120} tone="white" id="c11q17" />
      </Pop>
    </g>
  );
};

// ═════════════════════════════ S18 · 716.75 · THE STUDY TITLE: the urge to jump confirms the urge to LIVE ═════════════
const PAPER = {x: 1080, y: 540, w: 760, h: 740};
export const S18: React.FC<{t: number}> = ({t}) => {
  const [, py] = move(t, T.s18 - 0.05, [PAPER.x, PAPER.y + 140], [PAPER.x, PAPER.y], 0.5, ease.out);
  const po = ease.out(clamp01((t - T.s18 + 0.05) / 0.3));
  const L = PAPER.x - PAPER.w / 2, Tp = py - PAPER.h / 2;
  const corner: [number, number] = [L + PAPER.w - 70, Tp + 60];
  const [nx, ny] = t < T.life ? corner : move(t, T.life, corner, [corner[0] + 200, 1400], 0.75, ease.in);
  const nrot = t < T.life ? 12 : moveTo(t, T.life, 12, 70, 0.75, ease.in);
  const flood = ease.out(clamp01((t - T.life) / 0.5));
  const line = ease.inOut(clamp01((t - T.line) / 0.6));
  cueSfx('swoosh', 'c11-paper18', t >= T.s18 && t < T.s18 + 0.3, PAPER.x, {at: T.s18, hit: 0.2});
  cueSfx('fall', 'c11-notefall', t >= T.life && t < T.life + 0.3, nx, {at: T.life + 0.1, gain: 0.7});
  const g = uid('c11pap', 's18');
  return (
    <g>
      <NightSky t={t} id="c11s18sky" />
      <Rays t={t} id="c11s18r" tone="cyan" x={PAPER.x} y={540} n={18} spin={2} />
      <HoloRing x={PAPER.x} y={950} rx={380} t={t} />
      {/* the team behind the page, nodding */}
      {[{x: 1600, role: 'scientist' as const, hair: 'short' as const}, {x: 1760, role: 'woman' as const, hair: 'long' as const}].map((p, i) => (
        <g key={i} transform={`rotate(${Math.sin(t * 3 + i) * 2} ${p.x} 700)`}>
          <StoryPerson x={p.x} y={1000} s={0.85} role={p.role} outfit="labcoat" hair={p.hair} glasses={i === 0} rim={LABRIM} flip t={t + i} id={`c11team18-${i}`} />
        </g>
      ))}
      <defs>
        <linearGradient id={`${g}f`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1E1856" /><stop offset="1" stopColor="#0E0A2E" /></linearGradient>
        <filter id={`${g}b`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={26} /></filter>
      </defs>
      <g opacity={po}>
        <rect x={L - 10} y={Tp - 10} width={PAPER.w + 20} height={PAPER.h + 20} rx={26} fill={flood > 0 ? GOLD : CYAN} opacity={0.3 + 0.4 * flood} filter={`url(#${g}b)`} />
        <rect x={L} y={Tp} width={PAPER.w} height={PAPER.h} rx={20} fill={`url(#${g}f)`} stroke={OUT} strokeWidth={10} />
        <rect x={L + 16} y={Tp + 16} width={PAPER.w - 32} height={PAPER.h - 32} rx={12} fill="none" stroke={CYAN} strokeWidth={5} opacity={0.7} />
        <rect x={L + 60} y={Tp + 60} width={220} height={18} rx={9} fill={CYAN} opacity={0.5} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={L + 90} y={Tp + 590 + i * 32} width={PAPER.w - 180 - (i % 2) * 120} height={10} rx={5} fill="#8C7BE0" opacity={0.5} />)}
        {line > 0 && <path d={`M${L + 90} ${Tp + 540} H${L + 90 + (PAPER.w - 180) * line}`} stroke={GOLD} strokeWidth={10} strokeLinecap="round" />}
        {flood > 0 && <rect x={L} y={Tp} width={PAPER.w} height={PAPER.h} rx={20} fill={GOLD} opacity={0.18 * flood * (1 - 0.5 * clamp01((t - T.life - 0.5) / 0.5))} />}
      </g>
      <CenterPop t={t} id="c11ti1" y={Tp + 200} size={72} cx={PAPER.x} words={[{w: 'الرغبة', at: T.t1}, {w: 'في', at: T.t1 + 0.2}, {w: 'القفز', at: T.t1 + 0.4}]} />
      <CenterPop t={t} id="c11ti2" y={Tp + 310} size={72} cx={PAPER.x} words={[{w: 'تؤكد', at: T.t2}]} />
      <CenterPop t={t} id="c11ti3" y={Tp + 440} size={84} cx={PAPER.x} words={[{w: 'الرغبة', at: T.t3}, {w: 'في', at: T.t3 + 0.2}, {w: 'الحياة', at: T.life, tone: 'gold'}]} />
      {flood > 0 && flood < 1 && Array.from({length: 8}, (_, i) => {
        const a = (i / 8) * Math.PI * 2 + 0.2;
        return <Sparkle key={i} x={PAPER.x + Math.cos(a) * (400 + 120 * flood)} y={py + Math.sin(a) * (400 + 100 * flood)} r={26 * (1 - flood) + 6} o={1 - flood} color="#FFF4C8" />;
      })}
      {ny < 1300 && po > 0 && (
        <g transform={`translate(${nx} ${ny}) rotate(${nrot}) scale(0.5)`} opacity={po}>
          <StickyNote t={t} id="c11note18" />
        </g>
      )}
    </g>
  );
};

// ═════════════════════════════ S19 · 722.75 · back on the bridge: the red arrow is struck out — it is NOT a push ════════
export const S19: React.FC<{t: number}> = ({t}) => {
  const c = camKeys(t, [[T.s19, 820, 600, 1.12], [T.cross + 0.6, 800, 600, 1.2]]);
  const p = {x: 470, y: 1072, s: 1.4};
  const [hx, hy] = toScr(c, ...headOf(p.x, p.y, p.s));
  const ax0 = hx + 160, ay0 = hy - 10;
  const [ax1, ay1] = toScr(c, 1150, RAIL + 30);
  const bend = ease.inOut(clamp01((t - T.arrow) / 0.4));
  const wv = move(t, T.wave, [hx + 520, hy - 300], [hx + 220, hy - 60], 0.6);
  const waveO = t < T.arrow ? ease.out(clamp01((t - T.wave) / 0.3)) : 1 - bend;
  const snapK = ease.out(clamp01((t - T.cross) / 0.5));
  const ao = bend * (1 - clamp01((t - T.cross - 0.4) / 0.4));
  const xq = pop(t, T.cross);
  const mx = (ax0 + ax1) / 2, my = (ay0 + ay1) / 2;
  const half = (a: number) => (a === 0 ? `M${ax0} ${ay0} L${lerp(ax0, mx, bend)} ${lerp(ay0, my, bend)}` : `M${mx} ${my} L${lerp(mx, ax1, bend)} ${lerp(my, ay1, bend)}`);
  cueSfx('thump', 'c11-x19', t >= T.cross && t < T.cross + 0.3, mx, {at: T.cross, hit: 0.03});
  return (
    <g>
      <g transform={camT(c[0], c[1], c[2])}>
        <BridgeWorld t={t} id="s19" />
        <YouBack t={t} id="c11you19" x={p.x} y={p.y} s={p.s} glow={t >= T.cross ? 0.6 * (1 - clamp01((t - T.cross - 0.8) / 0.6)) : 0} />
      </g>
      <RedWave t={t} x={wv[0]} y={wv[1]} s={0.8} o={waveO} seed={9} />
      {ao > 0 && (
        <g opacity={ao}>
          <g transform={`rotate(${-26 * snapK} ${mx} ${my}) translate(${-30 * snapK} ${-20 * snapK})`}>
            <path d={half(0)} stroke={RED} strokeWidth={12} strokeDasharray="22 14" strokeLinecap="round" />
          </g>
          <g transform={`rotate(${30 * snapK} ${mx} ${my}) translate(${20 * snapK} ${50 * snapK})`}>
            <path d={half(1)} stroke={RED} strokeWidth={12} strokeDasharray="22 14" strokeLinecap="round" />
            {bend > 0.9 && <path d={`M${ax1 - 70} ${ay1 + 10} L${ax1} ${ay1} L${ax1 - 40} ${ay1 - 60}`} fill="none" stroke={RED} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />}
          </g>
        </g>
      )}
      {t >= T.cross && t < T.cross + 0.9 && Array.from({length: 14}, (_, i) => {
        const u = clamp01((t - T.cross) / 0.9);
        const a = rand(i * 3.7) * Math.PI * 2;
        return <circle key={i} cx={mx + Math.cos(a) * 240 * ease.out(u)} cy={my + Math.sin(a) * 180 * ease.out(u)} r={6 * (1 - u) + 2} fill={i % 2 ? RED : GOLD} opacity={1 - u} />;
      })}
      {xq.o > 0 && (
        <g transform={`translate(${mx} ${my}) scale(${xq.s * 1.3}) rotate(-6)`} opacity={xq.o * (1 - clamp01((t - T.cross - 1.2) / 0.4))}>
          <circle r={110} fill={GOLD} opacity={0.25} />
          <path d="M-70 -70 L70 70 M70 -70 L-70 70" stroke={OUT} strokeWidth={46} strokeLinecap="round" />
          <path d="M-70 -70 L70 70 M70 -70 L-70 70" stroke={GOLD} strokeWidth={30} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

// ═════════════════════════════ S20 ★ · 725.95 · THE HEARTBEAT — the whisper becomes a gold heartbeat: «أنا أبي أعيش» ═══
const B20 = {...BOARD, focus: [{at: T.s20 - 0.01, n: 10, zoom: 1.6, dur: 0.01}, {at: T.s20, n: 10, zoom: 1.8, dur: 1.2}]} as Omit<BrainBoardProps, 't' | 'id'>;
const ecgD = (x0: number, y0: number, x1: number, y1: number, amp: number) => {
  const N = 90, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
  const spike = (u: number, c: number) => {
    const d = (u - c) / 0.025;
    if (Math.abs(d) > 2.2) return 0;
    if (d < -1) return 0.25 * Math.sin(((d + 2.2) * Math.PI) / 1.2);
    if (d < 0) return -1.6 * (d + 1);
    if (d < 1) return 1.6 * d;
    return -0.4 * Math.sin(((d - 1) * Math.PI) / 1.2);
  };
  let s = '';
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const o = amp * (spike(u, 0.3) + spike(u, 0.68));
    s += `${i ? 'L' : 'M'}${(x0 + dx * u + nx * o).toFixed(1)} ${(y0 + dy * u + ny * o).toFixed(1)} `;
  }
  return s;
};
export const S20: React.FC<{t: number}> = ({t}) => {
  const P = {...B20, t, id: 'c11b20'} as BrainBoardProps;
  const [sx, sy] = socketXY(10, P);
  const bx = P.x ?? 960, by = P.y ?? 470;
  const [wx, wy] = move(t, T.s20 - 0.3, [sx + 260, sy - 420], [sx, sy], 0.5);
  const gold = ease.inOut(clamp01((t - T.ecg) / 0.35));
  const draw = ease.inOut(clamp01((t - T.ecg - 0.1) / 0.8));
  const beats = [T.beat1, T.beat2];
  const bk = beatK(t, beats, 0.18);
  const amp = 30 + 34 * bk;
  const g = uid('c11ecg', 's20');
  const d = ecgD(sx + 50, sy + 40, bx - 180, by + 60, amp);
  cueSfx('sparkle', 'c11-ecg', t >= T.ecg && t < T.ecg + 0.3, sx, {at: T.ecg, hit: 0.12});
  beats.forEach((b, i) => cueSfx('heartbeat', `c11-beat${i}`, t >= b && t < b + 0.3, bx, {at: b, hit: 0.03}));
  return (
    <g>
      <g transform={brainCamT(t, P)}>
        <NightSky t={t} id="c11b20-sky" />
        <GridFloor id="c11b20-floor" t={t} wide />
        <defs>
          <filter id={`${g}b`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={30} /></filter>
          <radialGradient id={`${g}r`}><stop offset="0" stopColor={GOLD} stopOpacity={0.75} /><stop offset="1" stopColor={GOLD} stopOpacity={0} /></radialGradient>
        </defs>
        {(bk > 0.01 || draw > 0) && <ellipse cx={bx} cy={by} rx={330 + 40 * bk} ry={260 + 30 * bk} fill={`url(#${g}r)`} opacity={0.25 * draw + 0.75 * bk} />}
        <BrainBoard {...P} />
        {beats.map((b, i) => {
          const u = clamp01((t - b) / 0.9);
          return u > 0 && u < 1 ? <ellipse key={i} cx={bx} cy={by} rx={260 + 260 * ease.out(u)} ry={200 + 200 * ease.out(u)} fill="none" stroke={GOLD} strokeWidth={10 * (1 - u) + 2} opacity={1 - u} /> : null;
        })}
        {draw > 0 && (
          <g>
            <path d={d} fill="none" stroke={GOLD} strokeWidth={22} strokeLinejoin="round" opacity={0.35} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} filter={`url(#${g}b)`} />
            <path d={d} fill="none" stroke={OUT} strokeWidth={16} strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} />
            <path d={d} fill="none" stroke="#FFE07A" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} />
          </g>
        )}
        {t < T.snap && <RedWave t={t} x={wx} y={wy} s={0.6} o={1} color={gold > 0.5 ? GOLD : RED} seed={10} />}
        <RevealRing t={t} at={T.snap} x={sx} y={sy} r={170} boom={false} tail />
      </g>
      <CenterPop t={t} id="c11t20" y={955} size={150} cx={820} words={[{w: 'أنا', at: T.ana}, {w: 'أبي', at: T.abi}, {w: 'أعيش', at: T.aish, tone: 'gold'}]} />
    </g>
  );
};

// ═════════════════════════════ S21–S22 · the warm room: if it keeps coming → talk to someone you trust ═════════════════
const WIN_R = {x: 760, y: 90, w: 420, h: 465};
const YOU21 = {x: 640, y: 960, s: 1.1};
const Clock: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => {
  const spin = 1080 * ease.inOut(clamp01((t - T.constant) / 1.3));
  const m = t * 6 + spin, h = t * 0.5 + spin / 12;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={92} fill="#F4EFD8" stroke={OUT} strokeWidth={10} />
      <circle r={80} fill="none" stroke="#C9A46A" strokeWidth={4} />
      {Array.from({length: 12}, (_, i) => <rect key={i} x={-3} y={-74} width={6} height={14} fill={OUT} transform={`rotate(${i * 30})`} />)}
      <path d="M0 0 L0 -44" stroke={OUT} strokeWidth={10} strokeLinecap="round" transform={`rotate(${h})`} />
      <path d="M0 0 L0 -64" stroke="#8A2E3F" strokeWidth={7} strokeLinecap="round" transform={`rotate(${m})`} />
      <circle r={9} fill={OUT} />
    </g>
  );
};
const BridgePicture: React.FC<{dim: number}> = ({dim}) => (
  <g transform="translate(330 300)">
    <rect x={-130} y={-95} width={260} height={190} rx={10} fill="#8A5E44" stroke={OUT} strokeWidth={9} />
    <rect x={-110} y={-75} width={220} height={150} fill="#2A1E6A" />
    <circle cx={60} cy={-40} r={14} fill="#F4EFD8" />
    <path d="M-110 30 H110 M-70 30 V-30 M70 30 V-30 M-110 0 Q-70 40 -70 -30 Q0 40 70 -30 Q110 40 110 0" fill="none" stroke="#FFC970" strokeWidth={5} />
    <rect x={-110} y={-75} width={220} height={150} fill="#2A2238" opacity={0.7 * dim} />
  </g>
);
const Wisp: React.FC<{t: number; x: number; y: number; o: number}> = ({t, x, y, o}) => {
  if (o <= 0.01) return null;
  const d = `M${x - 120} ${y} ` + Array.from({length: 6}, (_, i) => `Q${x - 100 + i * 45} ${y + (i % 2 ? -26 : 26) + Math.sin(t * 2 + i) * 8} ${x - 80 + i * 45} ${y}`).join(' ');
  return <path d={d} fill="none" stroke="#D4CEE2" strokeWidth={8} strokeLinecap="round" opacity={0.65 * o} transform={`translate(${Math.sin(t * 0.9) * 18} 0)`} />;
};
/** the window flips dusk → night → dusk → night (never a daylight window — director note) */
const WindowSky: React.FC<{t: number}> = ({t}) => {
  const flips = [T.anytime, T.anytime + 0.38, T.anytime + 0.76];
  let i = -1;
  flips.forEach((f, k) => { if (t >= f) i = k; });
  if (i < 0) return null;
  const since = t - flips[i];
  const sc = Math.abs(Math.cos(Math.PI * clamp01(1 - since / 0.18) * 0.5));
  const dusk = i === 1;
  const cx = WIN_R.x + WIN_R.w / 2, cy = WIN_R.y + WIN_R.h * 0.42;
  return (
    <g>
      <rect x={WIN_R.x + 8} y={WIN_R.y + 8} width={WIN_R.w - 16} height={WIN_R.h - 16} fill={dusk ? '#E8784A' : '#141048'} />
      <g transform={`translate(${cx} ${cy}) scale(${sc} 1)`}>
        {dusk ? (
          <g><circle r={70} fill="#FFC060" stroke={OUT} strokeWidth={7} /><rect x={-190} y={70} width={380} height={140} fill="#8A3A58" /></g>
        ) : (
          <g>
            <circle r={66} fill="#F4EFD8" stroke={OUT} strokeWidth={7} /><circle cx={26} cy={-14} r={56} fill="#141048" />
            {[[-120, -100], [110, 90], [-80, 120]].map(([x, y], k) => <Sparkle key={k} x={x} y={y} r={8} o={0.9} />)}
          </g>
        )}
      </g>
    </g>
  );
};
const Sofa: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => (
  <ArtOr name="sofa" x={x} y={y + 6} h={w * 0.46}>
    <g>
      <ellipse cx={x} cy={y + 6} rx={w * 0.52} ry={22} fill="#000" opacity={0.3} />
      <rect x={x - w / 2} y={y - 330} width={w} height={200} rx={40} fill="#7A3A4A" stroke={OUT} strokeWidth={9} />
      <rect x={x - w / 2 + 30} y={y - 320} width={w - 60} height={14} rx={7} fill="#FFFFFF" opacity={0.15} />
      <rect x={x - w / 2 + 40} y={y - 170} width={w - 80} height={90} rx={22} fill="#8E4656" stroke={OUT} strokeWidth={8} />
      <rect x={x - w / 2 - 20} y={y - 230} width={90} height={190} rx={34} fill="#6A3040" stroke={OUT} strokeWidth={8} />
      <rect x={x + w / 2 - 70} y={y - 230} width={90} height={190} rx={34} fill="#6A3040" stroke={OUT} strokeWidth={8} />
      <rect x={x - w / 2 + 10} y={y - 90} width={w - 20} height={70} rx={14} fill="#5A2838" stroke={OUT} strokeWidth={8} />
      {[-0.4, 0.4].map((k) => <rect key={k} x={x + k * w - 12} y={y - 24} width={24} height={30} fill="#3A2A22" stroke={OUT} strokeWidth={5} />)}
    </g>
  </ArtOr>
);
const Room: React.FC<{t: number; warm: number; dim?: number; children?: React.ReactNode}> = ({t, warm, children, dim = 0}) => (
  <g>
    <RoomWorld t={t} id="c11room" winX={WIN_R.x} winY={WIN_R.y} />
    <WindowSky t={t} />
    <rect x={WIN_R.x} y={WIN_R.y} width={WIN_R.w} height={WIN_R.h} rx={22} fill="none" stroke="#1E1210" strokeWidth={16} />
    <BridgePicture dim={dim} />
    <Clock t={t} x={1470} y={250} />
    <g transform="translate(170 960)">
      <ellipse cx={20} cy={8} rx={330 * (0.6 + 0.4 * warm)} ry={46} fill="#FFC970" opacity={0.12 + 0.25 * warm} />
      <circle cx={0} cy={-520} r={150 + 60 * warm} fill="#FFC970" opacity={0.12 + 0.3 * warm} />
      <rect x={-8} y={-480} width={16} height={480} fill="#3A2A22" stroke={OUT} strokeWidth={5} />
      <ellipse cx={0} cy={-4} rx={60} ry={14} fill="#3A2A22" stroke={OUT} strokeWidth={5} />
      <path d="M-80 -470 L-50 -580 H50 L80 -470 Z" fill={warm > 0.3 ? '#FFD98A' : '#E8C890'} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    </g>
    <rect x={0} y={0} width={W} height={H} fill="#FFB547" opacity={0.08 * warm} />
    <Sofa x={900} y={975} w={900} />
    {children}
  </g>
);
export const S21: React.FC<{t: number}> = ({t}) => {
  const turns = [T.thoughts, T.constant + 0.45, T.constant + 0.9];
  const wo = t < T.thoughts ? 0 : 0.6 + 0.4 * beatK(t, turns, 0.3);
  const dim = ease.inOut(clamp01((t - T.notHigh) / 0.5));
  const [hx, hy] = headOf(YOU21.x, YOU21.y, YOU21.s);
  cueSfx('swish', 'c11-win21', t >= T.anytime && t < T.anytime + 0.2, 970, {at: T.anytime});
  cueSfx('swish', 'c11-wisp21', t >= T.thoughts && t < T.thoughts + 0.2, hx, {at: T.thoughts, gain: 0.6});
  cueSfx('clock', 'c11-clock21', t >= T.constant && t < T.constant + 0.3, 1470, {at: T.constant});
  return (
    <Room t={t} warm={0} dim={dim}>
      <YouPerson t={t} id="c11you21" x={YOU21.x} y={YOU21.y} s={YOU21.s} sit="sofa" poses={[[T.s21 - 1, 'idle'], [T.notHigh, 'think']]} />
      <Wisp t={t} x={hx + 220} y={hy - 140} o={ease.out(clamp01((t - T.thoughts) / 0.5)) * wo} />
    </Room>
  );
};
/** the trusted friend: a YouPerson body in a white thobe with a ghutra + agal (warm rim) */
const Friend: React.FC<{t: number; x: number; y: number; s: number; pose?: YouPose}> = ({t, x, y, s, pose = 'idle'}) => {
  const [hx, hy0] = headOf(x, y, s);
  const hy = hy0 + Math.sin(t * 2 + 1.7) * 3 * s;
  const r = 78 * s;
  return (
    <g>
      <YouPerson t={t} id="c11friend" x={x} y={y} s={s} flip sit="sofa" body="#EDE6D6" rim="#FFB547" pose={pose} />
      <path d={`M${hx - r * 1.08} ${hy + r * 0.2} Q${hx - r * 1.15} ${hy - r * 1.2} ${hx} ${hy - r * 1.16} Q${hx + r * 1.15} ${hy - r * 1.2} ${hx + r * 1.08} ${hy + r * 0.2} L${hx + r * 1.2} ${hy + r * 1.5} L${hx + r * 0.7} ${hy + r * 1.3} Q${hx + r * 0.85} ${hy - r * 0.2} ${hx} ${hy - r * 0.62} Q${hx - r * 0.85} ${hy - r * 0.2} ${hx - r * 0.7} ${hy + r * 1.3} L${hx - r * 1.2} ${hy + r * 1.5} Z`}
        fill="#F7F4EC" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <ellipse cx={hx} cy={hy - r * 0.78} rx={r * 0.92} ry={r * 0.22} fill="none" stroke="#14101C" strokeWidth={9 * s} />
    </g>
  );
};
export const S22: React.FC<{t: number}> = ({t}) => {
  const warm = ease.inOut(clamp01((t - T.s22) / 0.7));
  const [hx, hy] = headOf(YOU21.x, YOU21.y, YOU21.s);
  const wispGone = clamp01((t - T.talk) / 0.6);
  const doorO = ease.out(clamp01((t - T.expert + 0.3) / 0.4));
  const FR = {x: 1160, y: 960, s: 1.1};
  const fy = moveTo(t, T.s22, FR.y - 40, FR.y, 0.4, ease.out);
  const fq = pop(t, T.s22 + 0.05);
  cueSfx('sparkle', 'c11-warm22', t >= T.talk && t < T.talk + 0.3, hx, {at: T.talk + 0.1, hit: 0.1});
  const bub = (at: number, x: number, y: number, k: number) => {
    const q = pop(t, at);
    if (q.o <= 0) return null;
    cueSfx('pop', `c11-bub22-${k}`, t >= at && t < at + 0.3, x, {at, hit: 0.125});
    return (
      <g key={k} transform={`translate(${x} ${y + Math.sin(t * 3 + k) * 5}) scale(${q.s})`} opacity={q.o}>
        <rect x={-74} y={-42} width={148} height={84} rx={40} fill="#FFFFFF" stroke={OUT} strokeWidth={7} />
        {[-34, 0, 34].map((dx, i) => <circle key={i} cx={dx} cy={0} r={11} fill={OUT} opacity={0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 6 - i))} />)}
        <path d={k ? 'M30 40 L46 70 L10 42' : 'M-30 40 L-46 70 L-10 42'} fill="#FFFFFF" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      </g>
    );
  };
  return (
    <Room t={t} warm={warm} dim={1}>
      <g opacity={doorO}>
        <rect x={1540} y={360} width={250} height={520} rx={12} fill="#FFD98A" opacity={0.9} stroke={OUT} strokeWidth={10} />
        <path d="M1540 880 L1400 1080 H1940 L1790 880 Z" fill="#FFD98A" opacity={0.25} />
      </g>
      <Pop t={t} at={T.expert - 0.15} x={1665} y={880} k="expert22">
        <StoryPerson x={1665} y={880} s={0.95} role="woman" outfit="labcoat" hair="bun" prop="clipboard" rim="#FFB547" flip pose={t >= T.expert + 0.1 ? 'up' : 'idle'} t={t} id="c11expert" />
      </Pop>
      <YouPerson t={t} id="c11you21" x={YOU21.x} y={YOU21.y} s={YOU21.s} sit="sofa" poses={[[T.s22 - 1, 'think'], [T.talk, 'talk']]} />
      <Wisp t={t} x={hx + 220} y={hy - 140} o={1 - wispGone} />
      {wispGone > 0 && wispGone < 1 && Array.from({length: 7}, (_, i) => <Sparkle key={i} x={hx + 120 + i * 34} y={hy - 140 - 80 * ease.out(wispGone) + (i % 2) * 20} r={18 * (1 - wispGone) + 5} o={1 - wispGone} color="#FFE07A" />)}
      <g transform={`translate(0 ${fy - FR.y})`} opacity={fq.o}>
        <Friend t={t} x={FR.x} y={FR.y} s={FR.s} pose={t >= T.talk + 0.6 ? 'talk' : 'idle'} />
      </g>
      {bub(T.talk, 870, 470, 0)}
      {bub(T.talk + 0.55, 980, 360, 1)}
      <NPill text="أحد تثق فيه" x={FR.x} y={430} size={48} kind="white" id="c11p-trust" p={pp(t, T.trust)} />
      <NPill text="مختص" x={1665} y={300} size={48} kind="white" id="c11p-expert" p={pp(t, T.expert)} />
    </Room>
  );
};
