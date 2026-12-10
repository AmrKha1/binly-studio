// Custom shots for C02 «تأثير الباب» (builder-owned, AZTIKA · v2 = THE VIDEO #1 WAY). Each: export const S<n>:
// React.FC<{t: number}> returning the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots
// joins, drifts and pins the host).
// One plate only (S2 living-room-door, 2.45 s); everything else is BUILT: the DOLLHOUSE (cut-away: kitchen left · an
// arched wooden door in the middle wall · living room right) carries S3–S9, S16, S24 and plays inside the «الصالة»
// episode (S17–S19). One MIND world (MindWorld violet, id 'c02mind') runs S16–S20 + S23.
import React from 'react';
import {clamp01, ease, lerp, popRef, pressIn, rand} from '../../../kit/anim';
import {GlowText, GridFloor, NPill, NightSky, RevealRing, Sparkle, WordPop, textWidth} from '../../../kit/night';
import {Bubble, Flash, HeroObject, Mark, Rays} from '../../../kit/night-fx';
import {StoryPerson} from '../../../kit/night-worlds';
import {MarkPill} from '../../../kit/night-data';
import {Spotlight} from '../../../kit/night-story';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {documentArt} from '../../../kit/night-objects';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {ArtIcon, BrainBoard, BrainBoardProps, GlitchTag, HeadPortal, MemoryReel, MindWorld, YouPerson, brainCamT, portalT, socketXY} from '../shared';
import {OUT, SLUG, keyv, swingKick} from '../shared/util';
import board from '../../../../videos/ar-weird-brain-v2/board.json';

// ── cue times (absolute, voice clock; the shot list's corrected times = cue + ~0.3 s) ─────────────────────────────────
const T = {
  s1: 30.88,        // «تأثير الباب» (board title)
  w1: 31.15,        // «تأثير»
  bab: 31.8,        // «الباب»
  s2: 32.2,         // «قاعد في الصالة» (plate)
  idea: 32.55,      // the charger thought
  hall: 33.0,       // «الصالة»
  stand: 33.45,     // «تقوم»
  proud: 34.25,     // «بكل ثقة»
  s3: 34.65,        // «تمشي للمطبخ»
  enter: 35.85,     // «تدخل»
  s4: 36.45,        // «وتوقف»
  fridge: 37.4,     // «تطالع الثلاجة»
  drawer: 38.6,     // «تطالع الدرج»
  ceil: 39.65,      // «تطالع السقف»
  s5: 40.75,
  why: 40.8,        // «وش جيت أسوي هنا أصلاً؟»
  back: 41.95,      // «ترجع للصالة»
  grumble: 42.95,   // «مقهور»
  s6: 43.4,
  sit: 43.45,       // «تجلس»
  tick: 44.3,       // «وبعد ثانيتين»
  tick1: 44.55,
  tick2: 45.05,
  aha: 45.55,       // «آآآه»
  s7: 46.3,
  charger: 46.4,    // «الشاحن»
  s8: 47.55,
  sci: 47.6,        // «العلماء»
  say: 48.3,        // «يقولون لك»
  blame: 49.05,     // «لا تلوم نفسك»
  s9: 50.25,
  lom: 50.3,        // «لوم»
  door: 50.6,       // «الباب»
  creak: 51.0,
  s10: 51.25,
  name: 51.45,      // «غابرييل رادفانسكي»
  prof: 52.85,      // «بروفيسور علم نفس»
  uni: 54.3,        // «جامعة نوتردام»
  s11: 55.3,
  rec: 55.35,       // «سوى»
  tests: 56.05,     // «تجارب»
  walkers: 57.05,   // «يمشون بين غرف»
  s12: 58.0,
  vr: 58.7,         // «واقع افتراضي»
  real: 59.75,      // «ومرة في غرف حقيقية»
  realPill: 60.15,
  s13: 61.1,
  bell: 62.25,      // «فجأة»
  thing: 62.85,     // «الشي اللي معهم»
  s14: 63.6,
  result: 63.62,    // «والنتيجة؟»
  pass: 64.65,      // «اللي يعدّي من باب»
  lose: 65.2,
  more: 65.65,      // «ينسى أكثر»
  s15: 67.05,
  same: 67.1,       // «يمشي نفس المسافة»
  exact: 68.3,      // «بالضبط»
  room: 69.3,       // «داخل نفس الغرفة»
  s16: 70.05,
  q16: 70.06,       // «ليش؟»
  portal: 70.85,    // «لأن»
  strip: 72.25,     // «يومك»
  long: 73.1,       // «واحد طويل»
  s17: 73.8,
  snip: 73.82,      // «يقطّعه»
  epA: 74.1,        // «حلقات» (title pill 74.20)
  clap: 75.6,       // «المسلسل»
  s18: 76.55,
  glowDoor: 76.58,  // «والباب»
  credits: 78.35,   // «شارة النهاية»
  through: 79.55,   // «تعدّي»
  shut: 80.85,      // «يقفل»
  s19: 81.4,
  old: 81.65,       // «القديمة»
  archive: 82.45,   // «ويحطها»
  slam: 83.05,      // «الأرشيف»
  epB: 83.6,        // «ويفتح حلقة جديدة»
  kitchen: 85.45,   // «المطبخ»
  s20: 86.05,
  q20: 86.06,       // «وفكرتك؟»
  saved: 86.9,      // «انحفظت»
  before: 87.85,    // «اللي قبل»
  s21: 88.3,        // «والأغرب»
  study: 89.35,     // «دراسة ثانية»
  key: 89.95,       // (what he holds in mind)
  eyes: 91.05,      // «مجرد إنك»
  s22: 91.35,
  ghost: 91.9,      // «تتخيل نفسك»
  ghostDoor: 92.8,  // «تمشي من باب»
  ghostWalk: 93.3,
  forget: 94.7,     // «تنسى أكثر»
  s23: 95.35,
  doors: 95.4,      // «يعني»
  doorsGlow: 96.3,  // «الأبواب»
  tiles: 96.95,     // «خيالك»
  wipe: 97.4,       // «تمسح ذاكرتك» (×3: 97.40 · 97.62 · 97.84)
  s24: 98.35,
  q24: 99.7,        // «تنسى»
  look: 100.65,     // «المطبخ»
  tag: 101.2,       // «اعرف»
  shrug: 102.25,    // «مو خربان»
  s25: 102.7,
  snap: 102.95,     // board item 1 (board.json)
  tagB: 103.35,
  smug: 103.62,     // «منظم»
};

// ── helpers ─────────────────────────────────────────────────────────────────────────────────────────────────────
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const AMBER = '#FFB547';
const GOLD = '#FCC018';
const CYAN = '#57D9FA';
const SCI_RIM = '#7FD8FF';
const p3 = (t: number, at: number) => (t - at) / 0.3;
const rrect = (x: number, y: number, w: number, h: number, r: number) => `M${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} H${x + r} Q${x} ${y + h} ${x} ${y + h - r} V${y + r} Q${x} ${y} ${x + r} ${y} Z`;

/** the reference pop around (x, y), with its sound; `out` shrinks it back (0.2 s) */
const Pop: React.FC<{t: number; at: number; x: number; y: number; k: string; sfx?: string | null; out?: number; children: React.ReactNode}> = ({t, at, x, y, k, sfx = 'pop', out, children}) => {
  if (t < at) return null;
  if (sfx) cueSfx(sfx, `c02-${k}`, t >= at && t < at + 0.3, x, {at, hit: 0.125});
  const q = popRef(p3(t, at));
  const o = out !== undefined ? 1 - clamp01((t - out) / 0.2) : 1;
  if (o <= 0) return null;
  const s = q.s * (out !== undefined ? lerp(1, 0.4, ease.in(clamp01((t - out) / 0.2))) : 1);
  return <g transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`} opacity={q.o * o}>{children}</g>;
};

/** a glowing «؟» */
const QMark: React.FC<{t: number; at: number; x: number; y: number; size?: number; tone?: 'gold' | 'grey' | 'white'; k: string; out?: number; sfx?: string | null}> = ({t, at, x, y, size = 110, tone = 'gold', k, out, sfx}) => (
  <Pop t={t} at={at} x={x} y={y} k={k} out={out} sfx={sfx}>
    <GlowText text="؟" x={x} y={y} size={size} tone={tone} id={`c02q-${k}`} />
  </Pop>
);

/** a camera over a world: keys [at, x, y, zoom, dur?] (eased in-out between keys) */
type Cam = {x: number; y: number; z: number};
type CK = [number, number, number, number, number?];
const camK = (t: number, K: CK[]): Cam => {
  let c: Cam = {x: K[0][1], y: K[0][2], z: K[0][3]};
  for (let i = 1; i < K.length; i++) {
    const [at, x, y, z, d = 0.8] = K[i];
    if (t < at) break;
    const k = ease.inOut(clamp01((t - at) / d));
    c = {x: lerp(c.x, x, k), y: lerp(c.y, y, k), z: lerp(c.z, z, k)};
  }
  return c;
};
const camT = (c: Cam) => `translate(960 540) scale(${c.z.toFixed(4)}) translate(${(-c.x).toFixed(1)} ${(-c.y).toFixed(1)})`;
const toScr = (c: Cam, x: number, y: number): [number, number] => [960 + (x - c.x) * c.z, 540 + (y - c.y) * c.z];

/** the charger thought bubble (cloud + two trailing dots toward the head at (hx, hy)) */
const ThoughtBubble: React.FC<{x: number; y: number; hx: number; hy: number; s?: number; icon?: boolean; glow?: number}> = ({x, y, hx, hy, s = 1, icon = true, glow = 0}) => (
  <g>
    {[0.35, 0.65].map((u, i) => (
      <circle key={i} cx={lerp(hx, x, u)} cy={lerp(hy, y + 70 * s, u)} r={(10 + 8 * i) * s} fill="#F6F1FF" stroke={OUT} strokeWidth={5} />
    ))}
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {glow > 0 && <circle r={120} fill={GOLD} opacity={0.35 * glow} />}
      <path d="M-92 30 Q-118 -14 -78 -42 Q-70 -92 -14 -86 Q20 -118 64 -84 Q118 -80 106 -26 Q128 22 84 46 Q56 84 4 70 Q-48 86 -92 30 Z" fill="#F6F1FF" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      {icon && <ArtIcon name="phone-charger" s={128} />}
    </g>
  </g>
);

/** a soap-bubble burst: ring + sparkles */
const Burst: React.FC<{t: number; at: number; x: number; y: number; r?: number; color?: string}> = ({t, at, x, y, r = 90, color = '#FFF4C8'}) => {
  const e = t - at;
  if (e < 0 || e > 0.6) return null;
  const k = ease.out(clamp01(e / 0.55));
  return (
    <g>
      <circle cx={x} cy={y} r={r * (0.8 + 0.7 * k)} fill="none" stroke={color} strokeWidth={9 * (1 - k) + 1} opacity={1 - k} />
      {Array.from({length: 8}, (_, i) => {
        const a = (i / 8) * Math.PI * 2 + 0.4;
        return <Sparkle key={i} x={x + Math.cos(a) * r * (0.8 + 1.1 * k)} y={y + Math.sin(a) * r * (0.8 + 1.1 * k)} r={15 * (1 - 0.6 * k)} o={1 - k} color={color} />;
      })}
    </g>
  );
};

/** a glowing outline drawn on around a thing, path length ≈ L */
const Outline: React.FC<{t: number; at: number; d: string; L: number; color?: string; out?: number}> = ({t, at, d, L, color = GOLD, out}) => {
  if (t < at) return null;
  const k = ease.out(clamp01((t - at) / 0.4));
  const o = out !== undefined ? 1 - clamp01((t - out) / 0.3) : 1;
  return (
    <g opacity={o}>
      <path d={d} fill="none" stroke={color} strokeWidth={22} opacity={0.3} strokeDasharray={`${L * k} ${L}`} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#FFF3C4" strokeWidth={7} strokeDasharray={`${L * k} ${L}`} strokeLinecap="round" />
    </g>
  );
};

/** a small door outline (centre 0,0, ≈ 40 × 60) */
const DoorGlyph: React.FC<{color?: string; s?: number}> = ({color = AMBER, s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-22 32 V-14 Q-22 -34 0 -34 Q22 -34 22 -14 V32" fill="none" stroke={color} strokeWidth={6} strokeLinejoin="round" />
    <circle cx={12} cy={4} r={4} fill={color} />
  </g>
);

// ── code fallbacks for the Flow objects still being drawn (they switch to the art by name when the file lands) ─────
/** a tall two-door fridge, white-violet, chrome handles (fits an s × s square, centred) */
const drawFridge = (s: number) => {
  const w = s * 0.5, h = s * 0.98, x = -w / 2, y = -h / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={w * 0.12} fill="#EDEBFF" stroke={OUT} strokeWidth={8} />
      <rect x={x + w * 0.66} y={y + 10} width={w * 0.26} height={h - 20} rx={w * 0.08} fill="#CFCBF0" opacity={0.7} />
      <line x1={x} y1={y + h * 0.34} x2={x + w} y2={y + h * 0.34} stroke={OUT} strokeWidth={7} />
      <rect x={x + w * 0.1} y={y + h * 0.1} width={14} height={h * 0.17} rx={7} fill="#B8C0D8" stroke={OUT} strokeWidth={5} />
      <rect x={x + w * 0.1} y={y + h * 0.4} width={14} height={h * 0.24} rx={7} fill="#B8C0D8" stroke={OUT} strokeWidth={5} />
      <path d={`M${x + w * 0.3} ${y + 22} V${y + h * 0.3}`} stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" opacity={0.8} />
      <circle cx={x + w * 0.55} cy={y + h * 0.48} r={10} fill="#E23A4E" stroke={OUT} strokeWidth={4} />
      <rect x={x + w * 0.42} y={y + h * 0.55} width={28} height={22} rx={4} fill="#FFD27A" stroke={OUT} strokeWidth={4} />
      <circle cx={x + w * 0.72} cy={y + h * 0.18} r={9} fill={CYAN} stroke={OUT} strokeWidth={4} />
    </g>
  );
};
/** a brass desk lamp (fits an s × s square) */
const drawDeskLamp = (s: number) => {
  const k = s / 300;
  return (
    <g transform={`scale(${k})`}>
      <ellipse cx={0} cy={128} rx={80} ry={20} fill="#B8862A" stroke={OUT} strokeWidth={8} />
      <path d="M-10 120 L-40 10 L40 -70" fill="none" stroke={OUT} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-10 120 L-40 10 L40 -70" fill="none" stroke="#E0A63A" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={-40} cy={10} r={14} fill="#E0A63A" stroke={OUT} strokeWidth={6} />
      <path d="M10 -110 L110 -60 L70 10 Z" fill="#E8B23E" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d="M30 -96 L92 -64" stroke="#FFF3C4" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
      <circle cx={92} cy={-18} r={26} fill="#FFF1B8" opacity={0.9} />
    </g>
  );
};
/** three stacked books (fits an s × s square) */
const drawBooks = (s: number) => {
  const k = s / 300;
  const B: [number, number, number, string][] = [[-110, 60, 220, '#7A3E9A'], [-95, 10, 200, '#1B7F8C'], [-120, -40, 230, '#C8463A']];
  return (
    <g transform={`scale(${k})`}>
      {B.map(([x, y, w, c], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={50} rx={8} fill={c} stroke={OUT} strokeWidth={8} />
          <rect x={x + w - 34} y={y + 8} width={26} height={34} rx={4} fill="#F4ECD8" stroke={OUT} strokeWidth={4} />
          <path d={`M${x + 16} ${y + 14} H${x + w - 60}`} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.4} />
        </g>
      ))}
    </g>
  );
};

// ── THE DOLLHOUSE (world coordinates; the camera frames it) ─────────────────────────────────────────────────────
// kitchen x 90–860 · partition 860–1060 with the arched door (opening 885–1035, top 390) · living room 1060–1830
const FL = 880;          // where the feet stand
const BACK = 836;        // the back wall's foot
const DOOR = {x: 960, l: 885, r: 1035, top: 390};
const FRIDGE = {x: 215, y: 600, s: 500};
const COUNTER = {x0: 560, x1: 840, top: 690};
const LAMP = {x: 430, y: 300};
const KX = 450;          // where he stands in the kitchen
const SOFA = {x: 1460, s: 1.05}; // he sits here (feet at FL)
const YS = 1.0;          // his scale in the house

/** the cut-away house: night garden around, roof, two rooms, the arched door (shut 0 = wide open, 1 = closed) */
const House: React.FC<{t: number; id: string; doorGlow?: number; shut?: number; drawerOpen?: number; dim?: number; picture?: boolean}> = ({t, id, doorGlow = 0, shut = 0, drawerOpen = 0, dim = 0, picture = true}) => {
  const leafW = lerp(-58, DOOR.r - DOOR.l, shut);
  const flick = 0.9 + 0.1 * Math.sin(t * 7.3) * Math.sin(t * 3.1);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}kw`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6A58B8" /><stop offset="1" stopColor="#4A3A92" /></linearGradient>
        <linearGradient id={`${id}lw`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B8683C" /><stop offset="1" stopColor="#8A4430" /></linearGradient>
        <linearGradient id={`${id}cone`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE7A8" stopOpacity="0.45" /><stop offset="1" stopColor="#FFE7A8" stopOpacity="0" /></linearGradient>
        <radialGradient id={`${id}pool`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFD98A" stopOpacity="0.55" /><stop offset="1" stopColor="#FFD98A" stopOpacity="0" /></radialGradient>
        <linearGradient id={`${id}hall`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A1838" /><stop offset="1" stopColor="#4A2E3A" /></linearGradient>
      </defs>
      {/* the night garden around the house (the camera may see past the walls) */}
      <path d="M-900 960 Q-500 900 -100 950 T700 960 T1500 955 T2400 950 T3000 960 V1500 H-900 Z" fill="#1A1240" />
      <rect x={-900} y={962} width={3900} height={600} fill="#140E30" />
      {[[-160, 860, 1.1], [2090, 870, 1.25]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <rect x={-16} y={-60} width={32} height={160} fill="#2A1A3A" stroke={OUT} strokeWidth={6} />
          <circle cx={0} cy={-130} r={120} fill="#1E5A52" stroke={OUT} strokeWidth={8} />
          <circle cx={-60} cy={-80} r={80} fill="#23685E" stroke={OUT} strokeWidth={8} />
          <circle cx={30} cy={-190} r={40} fill="#2C7A6C" opacity={0.6} />
        </g>
      ))}
      {/* roof + chimney */}
      <path d="M20 150 L960 -380 L1900 150 Z" fill="#3A2052" stroke={OUT} strokeWidth={12} strokeLinejoin="round" />
      <path d="M140 132 L960 -330 L1780 132 Z" fill="#4A2A66" />
      <rect x={1460} y={-170} width={110} height={190} fill="#5A3048" stroke={OUT} strokeWidth={10} />
      <circle cx={960} cy={-40} r={62} fill="#FFD27A" stroke={OUT} strokeWidth={10} opacity={0.9} />
      <path d="M960 -102 V22 M898 -40 H1022" stroke={OUT} strokeWidth={8} />
      {/* shell: outer walls, ceiling slab, floor slab */}
      <rect x={60} y={120} width={1800} height={850} rx={10} fill="#2A1838" stroke={OUT} strokeWidth={12} />
      {/* KITCHEN (left): lilac wall, tiles, window, fridge, counter with 3 drawers, pendant lamp */}
      <rect x={90} y={150} width={770} height={BACK - 150} fill={`url(#${id}kw)`} />
      <g opacity={0.25} stroke="#2A1E5A" strokeWidth={3}>
        {Array.from({length: 6}, (_, i) => <line key={i} x1={560} y1={560 + i * 22} x2={840} y2={560 + i * 22} />)}
        {Array.from({length: 8}, (_, i) => <line key={`v${i}`} x1={560 + i * 40} y1={560} x2={560 + i * 40} y2={690} />)}
      </g>
      <rect x={600} y={270} width={210} height={210} rx={14} fill="#16204E" stroke={OUT} strokeWidth={9} />
      {[[640, 320], [760, 300], [700, 410], [780, 440]].map(([x, y], i) => <Sparkle key={i} x={x} y={y} r={9 + 3 * Math.sin(t * 2 + i)} o={0.9} color="#FFF4C8" />)}
      <circle cx={735} cy={350} r={22} fill="#FFF1C4" opacity={0.9} />
      <path d="M705 270 V480 M600 375 H810" stroke="#C9B8FF" strokeWidth={9} />
      <rect x={600} y={270} width={210} height={210} rx={14} fill="none" stroke={OUT} strokeWidth={9} />
      {/* counter + 3 drawers (the middle one opens) */}
      <rect x={COUNTER.x0} y={COUNTER.top} width={COUNTER.x1 - COUNTER.x0} height={BACK - COUNTER.top + 10} rx={8} fill="#E8E2F8" stroke={OUT} strokeWidth={8} />
      <rect x={COUNTER.x0 - 12} y={COUNTER.top - 18} width={COUNTER.x1 - COUNTER.x0 + 24} height={24} rx={8} fill="#9A7AD8" stroke={OUT} strokeWidth={8} />
      {[0, 1, 2].map((i) => {
        const x = COUNTER.x0 + 12 + i * 89, open = i === 1 ? drawerOpen : 0;
        return (
          <g key={i}>
            {open > 0.02 && <rect x={x} y={712} width={80} height={52} fill="#1A1630" stroke={OUT} strokeWidth={5} />}
            <g transform={`translate(${x + 40} ${738 + 20 * open}) scale(${1 + 0.1 * open}) translate(${-(x + 40)} -738)`}>
              <rect x={x} y={712} width={80} height={52} rx={8} fill="#D8D0F0" stroke={OUT} strokeWidth={6} />
              <rect x={x + 22} y={730} width={36} height={11} rx={5} fill="#8A7AB8" stroke={OUT} strokeWidth={4} />
            </g>
          </g>
        );
      })}
      <path d={`M${COUNTER.x0 + 12} 784 H${COUNTER.x1 - 12}`} stroke={OUT} strokeWidth={5} />
      <line x1={700} y1={784} x2={700} y2={BACK} stroke={OUT} strokeWidth={5} />
      {/* kettle + plant on the counter */}
      <path d="M612 672 Q610 628 646 624 Q682 628 680 672 Z" fill="#E23A4E" stroke={OUT} strokeWidth={6} />
      <path d="M680 648 L700 636" stroke={OUT} strokeWidth={7} strokeLinecap="round" />
      <rect x={770} y={640} width={46} height={34} rx={6} fill="#C8763A" stroke={OUT} strokeWidth={6} />
      <path d="M793 640 Q770 600 782 588 M793 640 Q800 598 818 592 M793 640 Q790 604 800 586" fill="none" stroke="#2BD17E" strokeWidth={8} strokeLinecap="round" />
      {/* the fridge (Flow art by name, code fallback) */}
      <ellipse cx={FRIDGE.x} cy={BACK + 6} rx={150} ry={14} fill="#000" opacity={0.3} />
      <ArtIcon icon={{src: 'fridge', draw: drawFridge}} s={FRIDGE.s} x={FRIDGE.x} y={FRIDGE.y} />
      {/* pendant lamp + its light cone */}
      <path d={`M${LAMP.x - 60} ${LAMP.y + 40} L${LAMP.x - 230} ${FL + 20} H${LAMP.x + 230} L${LAMP.x + 60} ${LAMP.y + 40} Z`} fill={`url(#${id}cone)`} opacity={flick} />
      <line x1={LAMP.x} y1={150} x2={LAMP.x} y2={LAMP.y - 20} stroke={OUT} strokeWidth={6} />
      <path d={`M${LAMP.x - 70} ${LAMP.y + 40} L${LAMP.x - 34} ${LAMP.y - 24} H${LAMP.x + 34} L${LAMP.x + 70} ${LAMP.y + 40} Z`} fill="#2BB3A0" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M${LAMP.x - 22} ${LAMP.y - 12} L${LAMP.x - 44} ${LAMP.y + 30}`} stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.5} />
      <circle cx={LAMP.x} cy={LAMP.y + 44} r={18} fill="#FFF1B8" stroke={OUT} strokeWidth={5} />
      {/* LIVING ROOM (right): amber wall, picture, floor lamp, teal sofa, lantern, rug */}
      <rect x={1060} y={150} width={770} height={BACK - 150} fill={`url(#${id}lw)`} />
      <g opacity={0.16} stroke="#5A2A1A" strokeWidth={5}>{Array.from({length: 9}, (_, i) => <line key={i} x1={1100 + i * 90} y1={150} x2={1100 + i * 90} y2={BACK} />)}</g>
      {picture && (
        <g>
          <rect x={1370} y={250} width={200} height={150} rx={10} fill="#2A2A6A" stroke="#E0A63A" strokeWidth={12} />
          <path d="M1380 390 L1440 320 L1480 360 L1520 300 L1560 390 Z" fill="#4FA8A0" />
          <circle cx={1530} cy={290} r={14} fill="#FFD27A" />
          <rect x={1370} y={250} width={200} height={150} rx={10} fill="none" stroke={OUT} strokeWidth={6} />
        </g>
      )}
      {/* floor lamp + pool */}
      <ellipse cx={1150} cy={BACK - 20} rx={220} ry={260} fill={`url(#${id}pool)`} opacity={flick} />
      <line x1={1150} y1={450} x2={1150} y2={BACK} stroke={OUT} strokeWidth={10} />
      <line x1={1150} y1={450} x2={1150} y2={BACK} stroke="#C89A4A" strokeWidth={5} />
      <ellipse cx={1150} cy={BACK + 2} rx={44} ry={10} fill="#C89A4A" stroke={OUT} strokeWidth={6} />
      <path d="M1090 460 L1110 380 H1190 L1210 460 Z" fill="#FFE2A0" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      {/* rug */}
      <ellipse cx={1460} cy={FL + 4} rx={330} ry={26} fill="#7A2E4A" stroke={OUT} strokeWidth={6} />
      <ellipse cx={1460} cy={FL + 4} rx={280} ry={16} fill="none" stroke="#E0A63A" strokeWidth={4} strokeDasharray="18 12" />
      {/* sofa */}
      <rect x={1240} y={610} width={440} height={180} rx={40} fill="#17707A" stroke={OUT} strokeWidth={9} />
      <path d="M1268 636 H1650" stroke="#4FC4C4" strokeWidth={9} strokeLinecap="round" opacity={0.6} />
      {[[1320, 690], [1610, 690]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${i ? 6 : -6})`}>
          <rect x={-48} y={-48} width={96} height={96} rx={18} fill={i ? '#E0A63A' : '#C8463A'} stroke={OUT} strokeWidth={7} />
          <path d="M0 -30 L30 0 L0 30 L-30 0 Z" fill="none" stroke="#FFF3C4" strokeWidth={6} />
        </g>
      ))}
      <rect x={1258} y={762} width={404} height={50} rx={18} fill="#1E8C93" stroke={OUT} strokeWidth={8} />
      <rect x={1205} y={700} width={70} height={140} rx={28} fill="#17707A" stroke={OUT} strokeWidth={8} />
      <rect x={1645} y={700} width={70} height={140} rx={28} fill="#17707A" stroke={OUT} strokeWidth={8} />
      <rect x={1258} y={808} width={404} height={36} rx={10} fill="#0F5560" stroke={OUT} strokeWidth={7} />
      {[1270, 1640].map((x) => <rect key={x} x={x} y={840} width={22} height={26} rx={5} fill="#3A2418" stroke={OUT} strokeWidth={5} />)}
      {/* side table + brass lantern */}
      <rect x={1735} y={735} width={80} height={16} rx={5} fill="#8A5530" stroke={OUT} strokeWidth={6} />
      <rect x={1765} y={751} width={20} height={100} fill="#6A3A22" stroke={OUT} strokeWidth={6} />
      <circle cx={1775} cy={690} r={46 * flick} fill="#FFD27A" opacity={0.35} />
      <path d="M1752 730 V676 L1775 656 L1798 676 V730 Z" fill="#FFE7A8" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      <path d="M1748 676 H1802 M1775 656 V640" stroke="#C8962E" strokeWidth={7} strokeLinecap="round" />
      {/* the floor (one plank floor under both rooms) */}
      <path d={`M90 ${BACK} H1830 L1860 960 H60 Z`} fill="#8A5A3A" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      {[870, 905, 935].map((y) => <line key={y} x1={70} y1={y} x2={1850} y2={y} stroke="#6A3E26" strokeWidth={4} />)}
      {/* PARTITION with the arched wooden door */}
      <rect x={860} y={150} width={200} height={BACK - 150 + 2} fill="#4A2E5C" stroke={OUT} strokeWidth={8} />
      <path d={`M${DOOR.l} ${BACK} V${DOOR.top + 75} A75 75 0 0 1 ${DOOR.r} ${DOOR.top + 75} V${BACK} Z`} fill={`url(#${id}hall)`} />
      {doorGlow > 0 && (
        <g opacity={doorGlow}>
          <path d={`M${DOOR.l} ${BACK} V${DOOR.top + 75} A75 75 0 0 1 ${DOOR.r} ${DOOR.top + 75} V${BACK} Z`} fill="#FFD27A" opacity={0.7 + 0.1 * Math.sin(t * 5)} />
          <path d={`M${DOOR.l} ${BACK} V${DOOR.top + 75} A75 75 0 0 1 ${DOOR.r} ${DOOR.top + 75} V${BACK}`} fill="none" stroke="#FFD27A" strokeWidth={60} opacity={0.3} />
        </g>
      )}
      <path d={`M${DOOR.l} ${BACK} V${DOOR.top + 75} A75 75 0 0 1 ${DOOR.r} ${DOOR.top + 75} V${BACK}`} fill="none" stroke={OUT} strokeWidth={30} />
      <path d={`M${DOOR.l} ${BACK} V${DOOR.top + 75} A75 75 0 0 1 ${DOOR.r} ${DOOR.top + 75} V${BACK}`} fill="none" stroke="#A0643A" strokeWidth={18} />
      {/* the door leaf, hinged on the left jamb */}
      <g>
        <path d={`M${DOOR.l} ${DOOR.top + 70 - 10 * (1 - shut)} L${DOOR.l + leafW} ${DOOR.top + 80 - 30 * (1 - shut)} V${BACK + 14 * (1 - shut)} L${DOOR.l} ${BACK} Z`} fill={shut > 0.5 ? '#B8743E' : '#A0643A'} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
        <circle cx={DOOR.l + leafW * 0.82} cy={630} r={8} fill={GOLD} stroke={OUT} strokeWidth={4} />
      </g>
      {/* ceiling line + lights in the slab */}
      <rect x={60} y={120} width={1800} height={32} fill="#2A1838" stroke={OUT} strokeWidth={8} />
      {dim > 0 && <rect x={-900} y={-500} width={3900} height={2200} fill="#05010F" opacity={dim} />}
    </g>
  );
};

// ── the board ───────────────────────────────────────────────────────────────────────────────────────────────────
const ITEMS = board.items as unknown as BrainBoardProps['items'];
const boardP = (t: number, id: string, zoom: number, labels: BrainBoardProps['labels'], from?: {x: number; y: number}): BrainBoardProps => ({
  t, id, x: board.x, y: board.y, ghostAt: board.ghostAt, lockAt: board.lockAt, labels,
  focus: [{at: 0, n: 1, zoom, dur: 0.1}],
  items: ITEMS.map((it) => (it.n === 1 && from ? {...it, from} : it)),
});

// S1 · 30.88 · «تأثير الباب» — the board on socket 1 (lit amber «؟» by titleAt), a door outline flickers in it, title pops
export const S1: React.FC<{t: number}> = ({t}) => {
  const P = boardP(t, 'c02b1', 1.25, 'none');
  const [sx, sy] = socketXY(1, P);
  const fl = t >= 31.4 ? (0.55 + 0.45 * (rand(Math.floor(t * 20)) > 0.3 ? 1 : 0.2)) * clamp01((t - 31.4) / 0.3) : 0;
  const w = textWidth('تأثير الباب', 130) + 36;
  return (
    <g>
      <g transform={brainCamT(t, P)}>
        <NightSky t={t} id="c02b1-sky" />
        <GridFloor id="c02b1-floor" t={t} wide />
        <BrainBoard {...P} />
        {fl > 0 && <g transform={`translate(${sx} ${sy})`} opacity={fl}><DoorGlyph /></g>}
      </g>
      <WordPop t={t} id="c02-title" y={930} size={130} right={960 + w / 2} words={[{w: 'تأثير', at: T.w1}, {w: 'الباب', at: T.bab, tone: 'gold'}]} />
    </g>
  );
};

// ── S2 the plate opener (living-room-door, 2.45 s, slow push toward the doorway) ─────────────────────────────────
type PV = {x: number; y: number; s: number};
const plateV = (t: number): PV => {
  const k = ease.inOut(clamp01((t - T.s2) / 2.45));
  return {x: lerp(0.6, 0.3, k), y: lerp(0.55, 0.5, k), s: lerp(1.0, 1.06, k)};
};
const plateXf = (v: PV) => {
  const w = 1920 * v.s, h = 1080 * v.s;
  const left = Math.min(0, Math.max(1920 - w, 960 - v.x * w)), top = Math.min(0, Math.max(1080 - h, 540 - v.y * h));
  return `translate(${left.toFixed(1)} ${top.toFixed(1)}) scale(${v.s.toFixed(4)})`;
};
// plate coordinates (the plate's own 1920×1080 frame): sofa seat ≈ (1450, 720)
const PSOFA = {x: 1450, y: 830, s: 1.1};

// S2 · 32.20 · «قاعد في الصالة، تقوم بكل ثقة»
export const S2: React.FC<{t: number}> = ({t}) => {
  const v = plateV(t);
  const standing = t >= T.stand;
  const [px, py] = standing ? [1410, 842] : [PSOFA.x, PSOFA.y];
  const s = standing ? 1.12 : PSOFA.s;
  const proud = standing ? 1 + 0.05 * Math.sin(Math.PI * clamp01((t - T.stand) / 0.35)) : 1;
  const hx = px + 8, hy = py - (standing ? 330 : 270) * s;
  cueSfx('swish', 'c02-stand', t >= T.stand && t < T.stand + 0.2, 1400, {at: T.stand, hit: 0.1});
  return (
    <g>
      <PlateWorld t={t} src={`${SLUG}/bg/living-room-door.jpg`} id="c02p2" at={0} dur={1} from={v} to={v} look="natural" />
      <PlateFx t={t} kind="dust" density={0.6} seed={3} />
      <g transform={plateXf(v)}>
        <g transform={`translate(${px} ${py}) scale(1 ${proud}) translate(${-px} ${-py})`}>
          <YouPerson t={t} id="c02you2" x={px} y={py} s={s} flip sit={standing ? undefined : 'none'} phoneHand={!standing}
            poses={standing ? [[T.stand, 'cheer'], [T.stand + 0.6, 'idle']] : undefined} />
        </g>
        <Pop t={t} at={T.idea} x={hx - 60} y={hy - 210} k="bub2" sfx="popup">
          <ThoughtBubble x={hx - 60} y={hy - 210 + Math.sin(t * 3) * 6} hx={hx} hy={hy - 90} s={0.95} />
        </Pop>
        {t >= T.proud && t < T.proud + 0.8 && <Sparkle x={px - 70 * s} y={py - 250 * s} r={30 * (1 - clamp01((t - T.proud - 0.4) / 0.4)) * ease.out(clamp01((t - T.proud) / 0.15))} color="#FFF4C8" />}
      </g>
      <NPill text="الصالة" x={1120} y={150} size={52} kind="white" id="c02-pl-hall" p={p3(t, T.hall)} />
    </g>
  );
};


const s3Sfx = (t: number) => cueSfx('pop', 'c02-bubpop', t >= T.enter && t < T.enter + 0.2, 900, {at: T.enter, hit: 0.03});
// his walk in the dollhouse (S3 → S4): sofa side → through the door → the kitchen spot
const walkX = (t: number) => moveTo(t, T.s3 + 0.2, 1500, KX, 1.65);

// S3 · 34.65 · «تمشي للمطبخ، تدخل» — the dollhouse, wide; he walks R → L, the charger bubble pops at the door line
export const S3: React.FC<{t: number}> = ({t}) => {
  const cam = camK(t, [[T.s3, 1330, 540, 1.18], [T.s3 + 0.15, 820, 560, 1.18, 1.75]]);
  const x = walkX(t);
  const hx = x, hy = FL - 330 * YS;
  const bub = t < T.enter;
  s3Sfx(t);
  return (
    <g>
      <NightSky t={t} id="c02sky3" />
      <g transform={camT(cam)}>
        <House t={t} id="c02h3" />
        <YouPerson t={t} id="c02you3" x={x} y={FL} s={YS} flip walk />
        {bub && <ThoughtBubble x={hx + 70} y={hy - 200 + Math.sin(t * 4) * 8} hx={hx} hy={hy - 90} s={0.85} />}
        <Burst t={t} at={T.enter} x={hx + 70} y={hy - 200} r={95} />
      </g>
    </g>
  );
};

// S4 · 36.45 · «وتوقف. تطالع الثلاجة. تطالع الدرج. تطالع السقف»
const FRIDGE_D = rrect(FRIDGE.x - 128, FRIDGE.y - 250, 256, 500, 26);
const DRAWER_D = rrect(COUNTER.x0 + 90, 700, 102, 80, 12);
const LAMP_D = `M${LAMP.x - 90} ${LAMP.y + 10} A90 60 0 1 0 ${LAMP.x + 90} ${LAMP.y + 10} A90 60 0 1 0 ${LAMP.x - 90} ${LAMP.y + 10} Z`;
const KitchenMarks: React.FC<{t: number; out?: number}> = ({t, out}) => (
  <g>
    <Outline t={t} at={T.fridge} d={FRIDGE_D} L={1500} out={out} />
    <QMark t={t} at={T.fridge + 0.12} x={FRIDGE.x + 40} y={300} size={90} k="qf" out={out} sfx="tick" />
    <Outline t={t} at={T.drawer} d={DRAWER_D} L={400} out={out} />
    <QMark t={t} at={T.drawer + 0.12} x={COUNTER.x0 + 140} y={610} size={90} k="qd" out={out} sfx="tick" />
    <Outline t={t} at={T.ceil} d={LAMP_D} L={600} out={out} />
    <QMark t={t} at={T.ceil + 0.12} x={LAMP.x + 150} y={230} size={90} k="ql" out={out} sfx="tick" />
  </g>
);
export const S4: React.FC<{t: number}> = ({t}) => {
  const cam = camK(t, [[T.s4, 760, 560, 1.18], [T.s4 + 0.05, 520, 560, 1.42, 0.8], [T.fridge - 0.1, 470, 570, 1.5, 0.5], [T.drawer - 0.1, 560, 590, 1.5, 0.5], [T.ceil - 0.1, 480, 420, 1.5, 0.55]]);
  const freeze = t < T.s4 + 0.3 ? 'walk' : 'idle';
  const facingFridge = t < T.drawer;
  const drawerOpen = ease.out(clamp01((t - T.drawer) / 0.3));
  cueSfx('click', 'c02-drawer', t >= T.drawer && t < T.drawer + 0.2, 800, {at: T.drawer, hit: 0.2});
  return (
    <g>
      <NightSky t={t} id="c02sky4" />
      <g transform={camT(cam)}>
        <House t={t} id="c02h4" drawerOpen={drawerOpen} />
        <KitchenMarks t={t} />
        <YouPerson t={t} id="c02you4" x={walkX(t)} y={FL} s={YS} flip={facingFridge}
          poses={[[T.s4 - 1, freeze === 'walk' ? 'walk' : 'idle'], [T.s4 + 0.3, 'idle'], [T.ceil, 'up']]} glance={t >= T.fridge && t < T.drawer ? 0.3 : 0} />
      </g>
    </g>
  );
};

/** a small dark scribble cloud (grumble) */
const Grumble: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-80 20 Q-100 -20 -60 -36 Q-50 -76 0 -66 Q40 -90 72 -56 Q110 -50 96 -6 Q104 34 60 36 Q20 56 -24 40 Q-64 52 -80 20 Z" fill="#3A3050" stroke={OUT} strokeWidth={6} />
    <path d={`M-50 -10 ${Array.from({length: 7}, (_, i) => `L${-40 + i * 15} ${(i % 2 ? -26 : 4) + Math.sin(t * 18 + i) * 4}`).join(' ')}`} fill="none" stroke="#FF5A6A" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
  </g>
);

// his walk back to the sofa (S5 → S6)
const backX = (t: number) => moveTo(t, T.back, KX, SOFA.x, 1.35);

// S5 · 40.75 · «وش جيت أسوي هنا أصلاً؟ ترجع للصالة مقهور»
export const S5: React.FC<{t: number}> = ({t}) => {
  const cam = camK(t, [[T.s5, 470, 540, 2.0], [T.back + 0.05, 1300, 560, 1.3, 1.3]]);
  const x = backX(t);
  const walking = t >= T.back;
  const [hx, hy] = toScr(cam, x, FL - 330 * YS);
  return (
    <g>
      <NightSky t={t} id="c02sky5" />
      <g transform={camT(cam)}>
        <House t={t} id="c02h5" drawerOpen={1 - ease.inOut(clamp01((t - T.back) / 0.4))} />
        <KitchenMarks t={t} out={T.back} />
        <YouPerson t={t} id="c02you5" x={x} y={FL} s={YS} walk={walking && t < T.back + 1.35} poses={[[T.s5 - 1, 'think']]} pose={walking ? 'idle' : 'think'} />
      </g>
      <Bubble t={t} at={T.why} lines={['وش جيت أسوي', 'هنا أصلاً؟']} x={1380} y={270} tx={hx + 120} ty={hy - 40} size={64} out={T.back - 0.1} />
      {t >= T.grumble && (
        <Pop t={t} at={T.grumble} x={hx} y={hy - 170} k="grumble">
          <Grumble t={t} x={hx} y={hy - 170} />
        </Pop>
      )}
    </g>
  );
};

/** a round stopwatch (gold rim, no digits); the hand jumps a step at each of `ticks` */
const Stopwatch: React.FC<{t: number; x: number; y: number; ticks: number[]}> = ({t, x, y, ticks}) => {
  const a = ticks.reduce((acc, tk) => acc + 30 * ease.outBack(clamp01((t - tk) / 0.12)), 0);
  ticks.forEach((tk, i) => cueSfx('tick', `c02-sw-${i}`, t >= tk && t < tk + 0.15, x, {at: tk, hit: 0.02}));
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-18} y={-128} width={36} height={30} rx={8} fill={GOLD} stroke={OUT} strokeWidth={6} />
      <circle r={108} fill={GOLD} opacity={0.25} />
      <circle r={100} fill="#F4F6FF" stroke={GOLD} strokeWidth={14} />
      <circle r={100} fill="none" stroke={OUT} strokeWidth={5} />
      {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-66} x2={0} y2={-80} stroke={OUT} strokeWidth={5} transform={`rotate(${i * 30})`} />)}
      <g transform={`rotate(${a})`}><path d="M0 12 L0 -66" stroke="#E23A4E" strokeWidth={8} strokeLinecap="round" /></g>
      <circle r={10} fill={OUT} />
    </g>
  );
};

// S6 · 43.40 · «تجلس، وبعد ثانيتين: آآآه…»
export const S6: React.FC<{t: number}> = ({t}) => {
  const cam = camK(t, [[T.s6, 1340, 580, 1.4], [T.aha - 0.1, 1400, 560, 1.6, 0.8]]);
  const sat = t >= T.sit;
  const x = sat ? SOFA.x : backX(t);
  const drop = sat ? 1 - 0.07 * Math.sin(Math.PI * clamp01((t - T.sit) / 0.22)) : 1;
  const hwy = FL - (sat ? 270 : 330) * SOFA.s;
  const rimFlash = Math.max(0, 1 - Math.abs(t - T.aha - 0.15) / 0.35);
  cueSfx('thump', 'c02-sofa', t >= T.sit && t < T.sit + 0.2, 1400, {at: T.sit, hit: 0.05});
  const grow = clamp01((t - T.aha - 0.1) / 0.75);
  return (
    <g>
      <NightSky t={t} id="c02sky6" />
      <g transform={camT(cam)}>
        <House t={t} id="c02h6" />
        <g transform={`translate(${x} ${FL}) scale(1 ${drop}) translate(${-x} ${-FL})`}>
          <YouPerson t={t} id="c02you6" x={x} y={FL} s={SOFA.s} flip={sat} sit={sat ? 'none' : undefined} walk={!sat} />
        </g>
        <Pop t={t} at={T.tick} x={1160} y={500} k="sw">
          <Stopwatch t={t} x={1160} y={500} ticks={[T.tick1, T.tick2]} />
        </Pop>
        {rimFlash > 0 && <circle cx={x} cy={hwy} r={92 * SOFA.s} fill="none" stroke={GOLD} strokeWidth={16} opacity={rimFlash} />}
        {t >= T.aha + 0.05 && (
          <Pop t={t} at={T.aha + 0.05} x={x - 200} y={hwy - 190} k="bub6" sfx="popup">
            <ThoughtBubble x={x - 200} y={hwy - 190} hx={x - 40} hy={hwy - 80} s={0.85 + 0.35 * ease.out(grow)} icon={false} glow={grow} />
          </Pop>
        )}
      </g>
    </g>
  );
};

// S7 · 46.30 · «الشاحن» — the bubble fills the frame, the charger bursts out on gold rays; small, he facepalms
export const S7: React.FC<{t: number}> = ({t}) => {
  const open = ease.out(clamp01((t - T.s7) / 0.35));
  return (
    <g>
      <NightSky t={t} id="c02sky7" />
      <g opacity={0.7 * open}><Rays t={t} id="c02r7" x={960} y={470} tone="gold" /></g>
      {/* the giant thought cloud rim around the frame */}
      <g transform={`translate(960 500) scale(${lerp(0.5, 1, open)}) translate(-960 -500)`} opacity={open}>
        <path d="M140 820 Q40 640 170 480 Q110 260 360 200 Q470 40 720 110 Q900 10 1100 100 Q1350 30 1500 180 Q1760 200 1760 420 Q1880 600 1740 780 Q1700 960 1460 940 Q1260 1040 1040 960 Q820 1040 620 960 Q360 1010 140 820 Z"
          fill="none" stroke="#F6F1FF" strokeWidth={16} opacity={0.85} />
        <path d="M140 820 Q40 640 170 480 Q110 260 360 200 Q470 40 720 110 Q900 10 1100 100 Q1350 30 1500 180 Q1760 200 1760 420 Q1880 600 1740 780 Q1700 960 1460 940 Q1260 1040 1040 960 Q820 1040 620 960 Q360 1010 140 820 Z"
          fill="none" stroke={GOLD} strokeWidth={40} opacity={0.18} />
      </g>
      <RevealRing t={t} at={T.charger} x={960} y={450} r={280} />
      <HeroObject t={t} at={T.charger} src={EL('phone-charger')} ar={1.236} x={960} y={450} h={460} glow="#FFC928" enter="zoom" id="c02charger" />
      <NPill text="الشاحن" x={960} y={770} size={60} kind="gold" id="c02-pill-charger" p={p3(t, T.charger + 0.2)} />
      <g transform={`translate(0 ${(1 - ease.out(clamp01((t - T.charger - 0.15) / 0.35))) * 300})`}>
        <YouPerson t={t} id="c02you7" x={330} y={1040} s={0.6} facepalm />
      </g>
      <Flash t={t} at={T.charger} strength={0.3} />
    </g>
  );
};

/** the scientist cast (faceless, labcoat, glasses, cyan rim) */
const Sci: React.FC<{t: number; id: string; x: number; y: number; s: number; flip?: boolean; pose?: 'idle' | 'point' | 'talk' | 'hold' | 'walk' | 'up' | 'think'; prop?: 'clipboard' | 'none'; hair?: 'short' | 'long' | 'bun' | 'bald'; hairColor?: string}> = ({t, id, x, y, s, flip, pose = 'idle', prop = 'none', hair, hairColor}) => (
  <StoryPerson t={t} id={id} x={x} y={y} s={s} role="scientist" outfit="labcoat" glasses rim={SCI_RIM} flip={flip} pose={pose} prop={prop} hair={hair} hairColor={hairColor} />
);

// S8 · 47.55 · «العلماء هنا يقولون لك: لا تلوم نفسك»
export const S8: React.FC<{t: number}> = ({t}) => {
  const cam = camK(t, [[T.s8, 1250, 590, 1.38], [T.blame - 0.2, 1300, 600, 1.48, 0.9]]);
  const [lx] = move(t, T.sci, [930, 0], [1180, 0], 0.9);
  const walking = t < T.sci + 0.9;
  const pat = t >= T.blame + 0.35 ? Math.sin((t - T.blame - 0.35) * 9) * 0.5 + 0.5 : 0;
  const [bx, by] = toScr(cam, lx + 40, FL - 380);
  cueSfx('footsteps', 'c02-sci-walk', t >= T.sci && t < T.sci + 0.2, 1000, {at: T.sci, hit: 0.1});
  return (
    <g>
      <NightSky t={t} id="c02sky8" />
      <g transform={camT(cam)}>
        <House t={t} id="c02h8" />
        {/* two more labcoats peek in through the doorway */}
        <g opacity={ease.out(clamp01((t - T.sci - 0.3) / 0.4))}>
          <Sci t={t} id="c02s8b" x={DOOR.x - 20} y={FL - 30} s={0.84} hair="bun" />
          <Sci t={t} id="c02s8c" x={DOOR.x + 34} y={FL - 24} s={0.88} />
        </g>
        <Sci t={t} id="c02s8a" x={lx} y={FL} s={1.0} pose={walking ? 'walk' : t >= T.blame + 0.35 ? 'point' : t >= T.say ? 'up' : 'idle'} />
        <YouPerson t={t} id="c02you8" x={SOFA.x} y={FL} s={SOFA.s} flip sit="none" pose={pat > 0 ? 'idle' : 'think'} />
        <ArtIcon name="phone-charger" s={90} x={SOFA.x - 120} y={760} />
      </g>
      <Bubble t={t} at={T.blame} lines={['لا تلوم نفسك']} x={720} y={260} tx={bx} ty={by} size={64} />
    </g>
  );
};

// S9 · 50.25 · «لوم الباب» — the camera whips to the door in a red spotlight; everyone glares; it creaks half-shut
export const S9: React.FC<{t: number}> = ({t}) => {
  const cam = camK(t, [[T.s9, 1250, 600, 1.48], [T.s9 + 0.01, 1020, 560, 1.55, 0.28]]);
  const shut = 0.5 * ease.out(clamp01((t - T.creak) / 0.5)) + 0.04 * swingKick(t, T.creak + 0.45, 1, 6, 3);
  const w = textWidth('لوم الباب', 140) + 30;
  const glare = t >= T.door;
  cueSfx('swish', 'c02-whip', t >= T.s9 && t < T.s9 + 0.2, 960, {at: T.s9, hit: 0.12});
  cueSfx('door', 'c02-creak', t >= T.creak && t < T.creak + 0.2, 900, {at: T.creak, hit: 0.1, gain: 0.8});
  return (
    <g>
      <NightSky t={t} id="c02sky9" />
      <g transform={camT(cam)}>
        <House t={t} id="c02h9" shut={shut} dim={0.35} picture={false} />
        <path d={`M${DOOR.x - 70} 150 L${DOOR.x - 280} ${FL + 20} H${DOOR.x + 280} L${DOOR.x + 70} 150 Z`} fill="#FF3B55" opacity={0.32} />
        <ellipse cx={DOOR.x} cy={FL + 10} rx={300} ry={40} fill="#FF3B55" opacity={0.4} />
        <Sci t={t} id="c02s9a" x={1230} y={FL} s={1.0} flip pose={glare ? 'point' : 'idle'} />
        <Sci t={t} id="c02s9b" x={1380} y={FL - 10} s={0.92} flip hair="bun" pose={glare ? 'point' : 'idle'} />
        <YouPerson t={t} id="c02you9" x={1530} y={FL} s={SOFA.s} flip pose={glare ? 'point' : 'idle'} />
      </g>
      <WordPop t={t} id="c02-blame" y={170} size={140} right={960 + w / 2} words={[{w: 'لوم', at: T.lom}, {w: 'الباب', at: T.door, tone: 'gold'}]} />
      <Flash t={t} at={T.door} strength={0.35} />
    </g>
  );
};

/** an EVENING room (night look, the dollhouse's palette): indigo-violet panelled wall, a plank floor at `floor`, a warm
 *  lamp pool at (poolX, poolY), optional small night window at (winX, winY) */
const NightRoom: React.FC<{t: number; id: string; floor?: number; poolX: number; poolY: number; winX?: number; winY?: number}> = ({t, id, floor = 905, poolX, poolY, winX, winY}) => {
  const flick = 0.92 + 0.08 * Math.sin(t * 6.1) * Math.sin(t * 2.3);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A1E66" /><stop offset="1" stopColor="#43348C" /></linearGradient>
        <radialGradient id={`${id}p`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFD98A" stopOpacity="0.5" /><stop offset="1" stopColor="#FFD98A" stopOpacity="0" /></radialGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={floor} fill={`url(#${id}w)`} />
      <g opacity={0.22} stroke="#18104A" strokeWidth={6}>{Array.from({length: 12}, (_, i) => <line key={i} x1={80 + i * 160} y1={0} x2={80 + i * 160} y2={floor - 150} />)}</g>
      <rect x={0} y={floor - 150} width={1920} height={150} fill="#34286E" />
      <line x1={0} y1={floor - 150} x2={1920} y2={floor - 150} stroke="#5A4AA8" strokeWidth={10} />
      {winX !== undefined && winY !== undefined && (
        <g>
          <rect x={winX} y={winY} width={240} height={200} rx={14} fill="#121848" stroke={OUT} strokeWidth={9} />
          <circle cx={winX + 165} cy={winY + 60} r={24} fill="#FFF1C4" />
          {[[30, 40], [90, 120], [200, 150], [60, 160]].map(([dx, dy], i) => <Sparkle key={i} x={winX + dx} y={winY + dy} r={8 + 3 * Math.sin(t * 2 + i)} o={0.9} color="#FFF4C8" />)}
          <path d={`M${winX + 120} ${winY} V${winY + 200} M${winX} ${winY + 100} H${winX + 240}`} stroke="#8A7AD8" strokeWidth={9} />
          <rect x={winX} y={winY} width={240} height={200} rx={14} fill="none" stroke={OUT} strokeWidth={9} />
        </g>
      )}
      <ellipse cx={poolX} cy={poolY} rx={520} ry={420} fill={`url(#${id}p)`} opacity={flick} />
      <rect x={0} y={floor} width={1920} height={1080 - floor} fill="#6A4232" />
      {[floor + 30, floor + 75, floor + 125].map((y) => <line key={y} x1={0} y1={y} x2={1920} y2={y} stroke="#4A2A20" strokeWidth={5} />)}
      <rect x={0} y={floor - 6} width={1920} height={14} fill="#2A1838" />
    </g>
  );
};

/** a domed university hall (no letters): gold dome, columns, warm windows */
const Hall: React.FC<{x: number; base: number; s?: number; t: number}> = ({x, base, s = 1, t}) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    <rect x={-380} y={-250} width={760} height={250} fill="#3A2C6E" stroke={OUT} strokeWidth={8} />
    <path d="M-410 -250 L0 -330 L410 -250 Z" fill="#4C3A8A" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-120} y={-420} width={240} height={110} fill="#4C3A8A" stroke={OUT} strokeWidth={8} />
    <path d="M-130 -420 Q-130 -560 0 -580 Q130 -560 130 -420 Z" fill={GOLD} stroke={OUT} strokeWidth={8} />
    <path d="M-80 -470 Q-70 -540 -10 -556" fill="none" stroke="#FFF3C4" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
    <line x1={0} y1={-580} x2={0} y2={-630} stroke={OUT} strokeWidth={8} />
    {[-300, -180, -60, 60, 180, 300].map((cx, i) => (
      <g key={cx}>
        <rect x={cx - 22} y={-230} width={44} height={210} fill="#E6DDF8" stroke={OUT} strokeWidth={6} />
        {i < 5 && <rect x={cx + 34} y={-200} width={52} height={80} rx={26} fill="#FFD27A" opacity={0.75 + 0.25 * Math.sin(t * 1.3 + i * 1.7)} stroke={OUT} strokeWidth={5} />}
      </g>
    ))}
  </g>
);

// S10 · 51.25 · «غابرييل رادفانسكي، بروفيسور علم نفس في جامعة نوتردام» — a BUILT university office
export const S10: React.FC<{t: number}> = ({t}) => {
  const [, y] = move(t, T.s10 - 0.05, [1060, 1350], [1060, 905], 0.5, ease.out);
  const hallUp = moveTo(t, T.uni - 0.1, 520, 0, 0.6, ease.out);
  const brain = ease.out(clamp01((t - T.prof) / 0.3));
  const win = {x: 1280, y: 110, w: 500, h: 330};
  return (
    <g>
      <NightRoom t={t} id="c02lab10" poolX={1500} poolY={620} />
      {/* the window: night campus, the domed hall rises in it */}
      <clipPath id="c02win10"><rect x={win.x} y={win.y} width={win.w} height={win.h} rx={16} /></clipPath>
      <rect x={win.x} y={win.y} width={win.w} height={win.h} rx={16} fill="#1A1450" />
      <g clipPath="url(#c02win10)">
        {[[1340, 160], [1450, 200], [1700, 150], [1600, 240]].map(([x, yy], i) => <Sparkle key={i} x={x} y={yy} r={8 + 3 * Math.sin(t * 2 + i)} o={0.9} color="#FFF4C8" />)}
        {t >= T.uni - 0.1 && <Hall x={win.x + win.w / 2} base={win.y + win.h + 10 + hallUp} s={0.48} t={t} />}
      </g>
      <rect x={win.x} y={win.y} width={win.w} height={win.h} rx={16} fill="none" stroke="#8A6A4A" strokeWidth={18} />
      <rect x={win.x} y={win.y} width={win.w} height={win.h} rx={16} fill="none" stroke={OUT} strokeWidth={6} />
      <line x1={win.x + win.w / 2} y1={win.y} x2={win.x + win.w / 2} y2={win.y + win.h} stroke="#8A6A4A" strokeWidth={12} />
      {/* the desk: lamp + books (Flow art by name, code fallback) */}
      <rect x={1300} y={700} width={480} height={30} rx={10} fill="#A0643A" stroke={OUT} strokeWidth={8} />
      <rect x={1320} y={730} width={40} height={175} fill="#7A4A2A" stroke={OUT} strokeWidth={7} />
      <rect x={1600} y={730} width={160} height={175} rx={8} fill="#8A5530" stroke={OUT} strokeWidth={7} />
      <rect x={1640} y={760} width={80} height={14} rx={7} fill="#3A2418" />
      <circle cx={1690} cy={560} r={110} fill="#FFE7A8" opacity={0.35} />
      <ArtIcon icon={{src: 'desk-lamp', draw: drawDeskLamp}} s={300} x={1680} y={560} />
      <ArtIcon icon={{src: 'book-stack', draw: drawBooks}} s={230} x={1430} y={620} />
      <Spotlight x={1060} y={905} w={560} id="c02spot10" />
      <Sci t={t} id="c02rad10" x={1060} y={y} s={1.12} flip pose="hold" prop="clipboard" hair="short" hairColor="#BFC3CC" />
      {brain > 0 && (
        <g transform={`translate(${1060 - 70} ${y - 250}) scale(${popRef(brain).s})`}>
          <circle r={34} fill="#D46BFF" opacity={0.35} />
          <ArtIcon name="glowing-brain" s={56} />
        </g>
      )}
      <NPill text="غابرييل رادفانسكي" x={600} y={300} size={56} kind="white" id="c02-name" p={p3(t, T.name)} />
      <NPill text="بروفيسور علم نفس" x={600} y={190} size={48} kind="cyan" id="c02-prof" p={p3(t, T.prof)} />
      <NPill text="جامعة نوتردام" x={win.x + win.w / 2} y={win.y + win.h + 56} size={48} kind="white" id="c02-uni" p={p3(t, T.uni)} />
    </g>
  );
};

/** a small closed box (centre 0,0, ≈ 150 wide); `see` 0..1 turns it see-through with a glowing cube inside */
const Box: React.FC<{t: number; see?: number; s?: number}> = ({t, see = 0, s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-80} y={-70} width={160} height={130} rx={12} fill="#C8894A" opacity={1 - 0.7 * see} stroke={OUT} strokeWidth={7} />
    <rect x={-88} y={-84} width={176} height={30} rx={8} fill="#E0A060" opacity={1 - 0.6 * see} stroke={OUT} strokeWidth={7} />
    <path d="M0 -84 V60" stroke="#8A5A2A" strokeWidth={8} opacity={1 - see} />
    {see > 0 && (
      <g opacity={see} transform={`translate(0 4) rotate(${Math.sin(t * 2) * 6})`}>
        <circle r={46} fill={CYAN} opacity={0.35} />
        <path d="M0 -32 L30 -16 L30 18 L0 34 L-30 18 L-30 -16 Z" fill="#7FE9FF" stroke={OUT} strokeWidth={5} />
        <path d="M0 -32 L30 -16 L0 0 L-30 -16 Z" fill="#CFF8FF" stroke={OUT} strokeWidth={4} />
        <line x1={0} y1={0} x2={0} y2={34} stroke={OUT} strokeWidth={4} />
      </g>
    )}
  </g>
);

/** one small cut-away room (x0..x0+w, floor at y) with doorways on both sides */
const MiniRoom: React.FC<{x0: number; w: number; y: number; h: number; wall: string; lamp?: boolean; t: number}> = ({x0, w, y, h, wall, lamp, t}) => (
  <g>
    <rect x={x0} y={y - h} width={w} height={h} fill={wall} />
    <rect x={x0} y={y - 26} width={w} height={40} fill="#8A5A3A" />
    {[y - 8, y + 6].map((yy) => <line key={yy} x1={x0} y1={yy} x2={x0 + w} y2={yy} stroke="#6A3E26" strokeWidth={3} />)}
    {lamp && <circle cx={x0 + w / 2} cy={y - h + 70} r={60 + 4 * Math.sin(t * 3)} fill="#FFE7A8" opacity={0.3} />}
    {lamp && <path d={`M${x0 + w / 2 - 34} ${y - h + 70} L${x0 + w / 2 - 16} ${y - h + 34} H${x0 + w / 2 + 16} L${x0 + w / 2 + 34} ${y - h + 70} Z`} fill="#2BB3A0" stroke={OUT} strokeWidth={5} />}
    <rect x={x0 + w * 0.3} y={y - h + 110} width={w * 0.4} height={80} rx={8} fill="#1A1450" stroke={OUT} strokeWidth={6} />
  </g>
);

// S11 · 55.30 · «سوى تجارب على ناس يمشون بين غرف» — the experiment set: 3 cut-away rooms, REC, volunteers with boxes
const ROOM3 = {x0: 220, w: 440, y: 800, h: 460};
export const S11: React.FC<{t: number}> = ({t}) => {
  const rooms = [0, 1, 2].map((i) => ROOM3.x0 + i * ROOM3.w);
  const rec = t >= T.rec ? (Math.floor((t - T.rec) * 2.2) % 2 === 0 ? 1 : 0.35) : 0;
  const tickK = ease.out(clamp01((t - T.tests) / 0.25));
  cueSfx('blip', 'c02-rec', t >= T.rec && t < T.rec + 0.2, 960, {at: T.rec, hit: 0.03});
  cueSfx('tick', 'c02-clip', t >= T.tests && t < T.tests + 0.2, 1700, {at: T.tests, hit: 0.1});
  const walkers = [
    {x0: 1480, x1: 1000, d: 0, role: 'man' as const, hat: undefined},
    {x0: 1060, x1: 600, d: 0.25, role: 'woman' as const, hat: 'hijab' as const},
    {x0: 640, x1: 340, d: 0.45, role: 'man' as const, hat: undefined},
  ];
  return (
    <g>
      <NightSky t={t} id="c02sky11" />
      <GridFloor id="c02fl11" t={t} />
      <rect x={ROOM3.x0 - 30} y={ROOM3.y - ROOM3.h - 30} width={ROOM3.w * 3 + 60} height={ROOM3.h + 90} rx={14} fill="#2A1838" stroke={OUT} strokeWidth={10} />
      {rooms.map((x0, i) => <MiniRoom key={i} t={t} x0={x0} w={ROOM3.w} y={ROOM3.y} h={ROOM3.h} wall={['#4A3A92', '#3A5A9A', '#5A3A82'][i]} lamp />)}
      {/* walls between rooms, each with an open doorway */}
      {[1, 2].map((i) => {
        const x = ROOM3.x0 + i * ROOM3.w;
        return (
          <g key={i}>
            <rect x={x - 22} y={ROOM3.y - ROOM3.h} width={44} height={ROOM3.h} fill="#2A1838" />
            <rect x={x - 14} y={ROOM3.y - 330} width={28} height={330} fill="#FFE2A8" opacity={0.6} />
            <rect x={x - 22} y={ROOM3.y - 340} width={44} height={12} fill="#A0643A" stroke={OUT} strokeWidth={4} />
          </g>
        );
      })}
      <rect x={ROOM3.x0 - 30} y={ROOM3.y - ROOM3.h - 30} width={ROOM3.w * 3 + 60} height={ROOM3.h + 90} rx={14} fill="none" stroke={CYAN} strokeWidth={6} opacity={0.6} />
      {/* REC */}
      {rec > 0 && (
        <g transform="translate(860 230)">
          <rect x={-20} y={-36} width={210} height={72} rx={36} fill="#1A0E24" stroke={OUT} strokeWidth={6} />
          <circle cx={20} cy={0} r={20} fill="#FF3B55" opacity={rec} />
          <circle cx={20} cy={0} r={34} fill="#FF3B55" opacity={0.3 * rec} />
          <GlowText text="تسجيل" x={110} y={0} size={56} tone="red" id="c02rec" />
        </g>
      )}
      {/* volunteers walking room to room, each carrying a closed box */}
      {walkers.map((w, i) => {
        const at = T.walkers - 0.15 + w.d;
        if (t < at - 0.3) return null;
        const [x] = move(t, at, [w.x0, 0], [w.x1, 0], 1.6);
        const o = ease.out(clamp01((t - at + 0.3) / 0.3));
        const s = 0.68;
        return (
          <g key={i} opacity={o}>
            <StoryPerson t={t} id={`c02v11-${i}`} x={x} y={ROOM3.y} s={s} role={w.role} hat={w.hat} rim={SCI_RIM} pose={t < at + 1.6 ? 'walk' : 'hold'} flip />
            <g transform={`translate(${x - 40 * s} ${ROOM3.y - 190 * s})`}><Box t={t} s={0.42} /></g>
          </g>
        );
      })}
      <Sci t={t} id="c02rad11" x={1770} y={900} s={0.95} flip pose="hold" prop="clipboard" hair="short" hairColor="#BFC3CC" />
      {tickK > 0 && <g transform={`translate(1700 ${900 - 225}) scale(${popRef(tickK * 0.9).s})`}><Mark kind="check" x={0} y={-60} r={30} /></g>}
    </g>
  );
};

/** one experiment room as a panel (centre 0,0; 760 × 600): `vr` = a glowing wireframe room, else a warm real room */
const RoomPanel: React.FC<{t: number; id: string; vr: boolean; at: number}> = ({t, id, vr, at}) => {
  const line = vr ? CYAN : OUT;
  const [wx] = move(t, at + 0.2, [230, 0], [-170, 0], 2.2);
  const s = 0.78;
  return (
    <g>
      <clipPath id={`${id}c`}><rect x={-380} y={-300} width={760} height={600} rx={28} /></clipPath>
      <g clipPath={`url(#${id}c)`}>
        <rect x={-380} y={-300} width={760} height={600} fill={vr ? '#061428' : '#5A3352'} />
        {!vr && <rect x={-380} y={-300} width={760} height={420} fill="#7A4566" />}
        <path d="M-380 300 L-250 110 H250 L380 300 Z" fill={vr ? '#071A33' : '#8A5A3A'} stroke={line} strokeWidth={vr ? 4 : 6} />
        {vr ? (
          <g stroke={CYAN} strokeWidth={3} opacity={0.75} fill="none">
            {[-200, -100, 0, 100, 200].map((x) => <line key={`v${x}`} x1={x} y1={-300} x2={x} y2={110} />)}
            {[-200, -100, 0].map((y) => <line key={`h${y}`} x1={-380} y1={y} x2={380} y2={y} />)}
            {[-0.6, -0.2, 0.2, 0.6].map((u) => <line key={`f${u}`} x1={u * 250} y1={110} x2={u * 380} y2={300} />)}
            {[170, 230].map((y) => <line key={`fh${y}`} x1={-380} y1={y} x2={380} y2={y} />)}
          </g>
        ) : (
          <g stroke={OUT} strokeWidth={3} opacity={0.4}>
            {[150, 200, 250].map((y) => <line key={y} x1={-380} y1={y} x2={380} y2={y} />)}
          </g>
        )}
        <rect x={-310} y={-150} width={130} height={260} rx={vr ? 4 : 10} fill={vr ? 'none' : '#6A3A22'} stroke={vr ? CYAN : OUT} strokeWidth={vr ? 6 : 7} />
        {!vr && <circle cx={-200} cy={-10} r={9} fill={GOLD} stroke={OUT} strokeWidth={4} />}
        {!vr && <circle cx={190} cy={-200} r={60} fill="#FFD27A" opacity={0.35} />}
        {!vr && <path d="M160 -230 L176 -262 H204 L220 -230 Z" fill="#2BB3A0" stroke={OUT} strokeWidth={5} />}
        <StoryPerson t={t} id={`${id}p`} x={wx} y={250} s={s} role={vr ? 'man' : 'woman'} rim={SCI_RIM} pose="walk" flip />
        {vr && <ArtIcon name="vr-headset" s={120} x={wx - 8} y={250 - 330 * s} />}
        <g transform={`translate(${wx - 40 * s} ${250 - 190 * s})`}><Box t={t} s={0.42} /></g>
      </g>
      <rect x={-380} y={-300} width={760} height={600} rx={28} fill="none" stroke={vr ? CYAN : GOLD} strokeWidth={8} />
    </g>
  );
};

// S12 · 58.00 · «مرة في واقع افتراضي ومرة في غرف حقيقية» — split: VR (right, first) | real (left)
export const S12: React.FC<{t: number}> = ({t}) => {
  const seam = ease.out(clamp01((t - T.s12) / 0.45));
  return (
    <g>
      <NightSky t={t} id="c02sky12" />
      <GridFloor id="c02fl12" t={t} />
      <line x1={960} y1={170} x2={960} y2={170 + 720 * seam} stroke={GOLD} strokeWidth={8} />
      <line x1={960} y1={170} x2={960} y2={170 + 720 * seam} stroke={GOLD} strokeWidth={26} opacity={0.25} />
      <Pop t={t} at={T.s12 + 0.08} x={1420} y={500} k="vrpanel" sfx="swish"><g transform="translate(1420 500) scale(0.95)"><RoomPanel t={t} id="c02vr" vr at={T.vr} /></g></Pop>
      <Pop t={t} at={T.real - 0.1} x={500} y={500} k="realpanel" sfx="swish"><g transform="translate(500 500) scale(0.95)"><RoomPanel t={t} id="c02real" vr={false} at={T.real} /></g></Pop>
      <NPill text="واقع افتراضي" x={1420} y={880} size={52} kind="cyan" id="c02-vr" p={p3(t, T.vr + 0.15)} />
      <NPill text="غرف حقيقية" x={500} y={880} size={52} kind="white" id="c02-real" p={p3(t, T.realPill)} />
    </g>
  );
};

/** a red quiz bell that rings (swings) from `at` */
const Bell: React.FC<{t: number; at: number; x: number; y: number}> = ({t, at, x, y}) => {
  const a = swingKick(t, at, 22, 6, 1.6);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <path d="M-70 40 Q-70 -60 0 -70 Q70 -60 70 40 L86 56 H-86 Z" fill="#E23A4E" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-40 -30 Q-30 -52 -6 -56" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
      <circle cx={0} cy={70} r={16} fill={GOLD} stroke={OUT} strokeWidth={6} />
      <circle cx={0} cy={-80} r={12} fill={GOLD} stroke={OUT} strokeWidth={6} />
      {t >= at && t < at + 0.8 && [-1, 1].map((sd) => (
        <path key={sd} d={`M${sd * 100} -40 Q${sd * 130} 0 ${sd * 100} 40`} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={1 - (t - at) / 0.8} />
      ))}
    </g>
  );
};

// S13 · 61.10 · «وكان يسألهم فجأة عن الشي اللي معهم» — close on a volunteer in a doorway; he asks; she can't recall
export const S13: React.FC<{t: number}> = ({t}) => {
  const s = 1.55, fx = 900, fy = 1120;
  const hy = fy - 330 * s;
  const see = ease.out(clamp01((t - T.thing) / 0.35));
  const greyFl = t >= T.thing ? 0.45 + 0.55 * (rand(Math.floor(t * 14)) > 0.35 ? 1 : 0.25) : 0;
  const [rx] = move(t, T.s13, [2150, 0], [1760, 0], 0.5, ease.out);
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#4A3A92" />
      <rect x={0} y={0} width={1920} height={1080} fill="#2A1E5A" opacity={0.35} />
      <g opacity={0.15} stroke="#1A1240" strokeWidth={6}>{Array.from({length: 12}, (_, i) => <line key={i} x1={i * 170} y1={0} x2={i * 170} y2={1080} />)}</g>
      <rect x={0} y={980} width={1920} height={100} fill="#8A5A3A" />
      <circle cx={330} cy={150} r={140} fill="#FFE7A8" opacity={0.18} />
      {/* the doorway behind her (the next room glows) */}
      <rect x={640} y={150} width={520} height={930} rx={16} fill="#FFE2A8" opacity={0.85} />
      <rect x={640} y={150} width={520} height={930} rx={16} fill="none" stroke="#A0643A" strokeWidth={34} />
      <rect x={640} y={150} width={520} height={930} rx={16} fill="none" stroke={OUT} strokeWidth={8} />
      <StoryPerson t={t} id="c02vol13" x={fx} y={fy} s={s} role="woman" hat="hijab" rim={SCI_RIM} pose="hold" />
      <g transform={`translate(${fx - 40 * s} ${fy - 190 * s})`}><Box t={t} see={see} /></g>
      <Sci t={t} id="c02rad13" x={rx} y={1200} s={1.7} flip pose={t >= T.bell ? 'talk' : 'hold'} prop="clipboard" hair="short" hairColor="#BFC3CC" />
      <Pop t={t} at={T.bell - 0.1} x={1340} y={260} k="bell" sfx={null}><Bell t={t} at={T.bell} x={1340} y={260} /></Pop>
      <Bubble t={t} at={T.bell + 0.08} lines={['؟']} x={1560} y={470} tx={1620} ty={560} size={96} />
      {t >= T.thing && <g opacity={greyFl}><GlowText text="؟" x={fx} y={hy - 270} size={150} tone="white" id="c02q13g" /></g>}
    </g>
  );
};

/** a cyan cube icon (the thing you carry) */
const Cube: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r={40} fill={CYAN} opacity={0.3} />
    <path d="M0 -26 L24 -13 L24 15 L0 28 L-24 15 L-24 -13 Z" fill="#7FE9FF" stroke={OUT} strokeWidth={5} />
    <path d="M0 -26 L24 -13 L0 0 L-24 -13 Z" fill="#CFF8FF" stroke={OUT} strokeWidth={4} />
  </g>
);

// S14–S15 · THE RESULT — two corridors of exactly the same length (top: a door in the middle · bottom: one long room)
const L = {x0: 260, x1: 1660, top: 380, bot: 780, h: 260};
const DOORX = 960;
const Corridors: React.FC<{t: number}> = ({t}) => {
  const grow = ease.out(clamp01((t - T.result - 0.3) / 0.5));
  const lane = (cy: number, door: boolean) => {
    const w = (L.x1 - L.x0) * grow, x = (L.x0 + L.x1) / 2 - w / 2;
    return (
      <g>
        <rect x={x - 14} y={cy - L.h / 2 - 14} width={w + 28} height={L.h + 28} rx={28} fill="#2A1838" stroke={OUT} strokeWidth={8} />
        <rect x={x} y={cy - L.h / 2} width={w} height={L.h} rx={18} fill={door ? '#5A4AA8' : '#8A4A5A'} />
        <g opacity={0.18} stroke="#1A1040" strokeWidth={6}>{Array.from({length: Math.floor(w / 70)}, (_, i) => <line key={i} x1={x + 35 + i * 70} y1={cy - L.h / 2} x2={x + 35 + i * 70} y2={cy + L.h / 2 - 40} />)}</g>
        {grow > 0.9 && [0.15, 0.4, 0.62, 0.86].map((u, i) => <g key={i}><circle cx={x + w * u} cy={cy - L.h / 2 + 26} r={34 + 3 * Math.sin(t * 3 + i)} fill="#FFE7A8" opacity={0.25} /><circle cx={x + w * u} cy={cy - L.h / 2 + 18} r={11} fill="#FFF1B8" stroke={OUT} strokeWidth={4} /></g>)}
        <rect x={x} y={cy + L.h / 2 - 40} width={w} height={40} rx={8} fill="#8A5A3A" />
        <line x1={x} y1={cy + L.h / 2 - 22} x2={x + w} y2={cy + L.h / 2 - 22} stroke="#6A3E26" strokeWidth={4} />
        <rect x={x} y={cy - L.h / 2} width={w} height={L.h} rx={18} fill="none" stroke={door ? '#8A7CFF' : AMBER} strokeWidth={6} />
        {door && grow > 0.6 && <rect x={x} y={cy - L.h / 2} width={w / 2} height={L.h - 40} rx={18} fill="#2A1A5A" opacity={0.35} />}
      </g>
    );
  };
  // top volunteer: crosses the door at 64.65; bottom volunteer walks the same length inside one room
  const [ax] = move(t, T.pass - 0.75, [1600, 0], [320, 0], 1.5);
  const [bx] = move(t, T.same, [1600, 0], [320, 0], 1.9);
  const lost = t >= T.lose ? 1 - clamp01((t - T.lose) / 0.3) : 1;
  const lostFl = lost < 1 && lost > 0 ? (rand(Math.floor(t * 30)) > 0.4 ? 1 : 0.2) : 1;
  const meas = ease.out(clamp01((t - T.exact) / 0.4));
  const ok = ease.out(clamp01((t - T.room) / 0.4));
  cueSfx('door', 'c02-pass', t >= T.pass && t < T.pass + 0.2, DOORX, {at: T.pass, hit: 0.05, gain: 0.7});
  return (
    <g>
      {/* «والنتيجة؟» the question splits into the two lanes */}
      {t < T.result + 0.9 && <QMark t={t} at={T.result} x={960} y={580} size={160} k="q14" out={T.result + 0.6} />}
      {lane(L.top, true)}
      {lane(L.bot, false)}
      {grow > 0.6 && (
        <g transform={`translate(${DOORX} ${L.top})`} opacity={clamp01((grow - 0.6) / 0.3)}>
          <rect x={-60} y={-130} width={120} height={240} rx={12} fill="#FFE2A8" opacity={0.6} />
          <rect x={-60} y={-130} width={120} height={240} rx={12} fill="none" stroke="#A0643A" strokeWidth={16} />
          <rect x={-60} y={-130} width={120} height={240} rx={12} fill="none" stroke={OUT} strokeWidth={5} />
        </g>
      )}
      {t >= T.pass - 0.75 && (
        <g>
          <StoryPerson t={t} id="c02l1" x={ax} y={L.top + 110} s={0.72} role="man" rim={SCI_RIM} pose={t < T.pass + 0.75 ? 'walk' : 'think'} flip />
          {lost > 0 && <Cube x={ax} y={L.top - 220} s={0.9} o={lost * lostFl} />}
          {t >= T.more && <g transform={`translate(${ax} ${L.top - 220})`}><Pop t={t} at={T.more} x={0} y={0} k="lostx" sfx={null}><Mark kind="cross" x={0} y={0} r={34} /></Pop></g>}
        </g>
      )}
      <NPill text="ينسى أكثر" x={ax + 230} y={L.top - 220} size={52} kind="red" id="c02-more" p={Math.min(p3(t, T.more + 0.1), (T.s15 + 0.25 - t) / 0.2)} />
      {t >= T.same - 0.3 && (
        <g opacity={ease.out(clamp01((t - T.same + 0.3) / 0.3))}>
          <StoryPerson t={t} id="c02l2" x={bx} y={L.bot + 110} s={0.72} role="man" rim={SCI_RIM} pose={t < T.same + 1.8 ? 'walk' : 'idle'} flip />
          <Cube x={bx} y={L.bot - 220} s={0.9 + 0.15 * ok} />
          {ok > 0 && <circle cx={bx} cy={L.bot - 220} r={60 * ok} fill="#2BD17E" opacity={0.25 * ok} />}
          {t >= T.room && <Pop t={t} at={T.room} x={bx + 75} y={L.bot - 260} k="okmark" sfx="ding"><Mark kind="check" x={bx + 75} y={L.bot - 260} r={30} /></Pop>}
        </g>
      )}
      {/* equal distance */}
      {meas > 0 && [L.top, L.bot].map((cy) => {
        const y = cy + L.h / 2 + 26, half = (L.x1 - L.x0) / 2 * meas, mx = (L.x0 + L.x1) / 2;
        return (
          <g key={cy}>
            <line x1={mx - half} y1={y} x2={mx + half} y2={y} stroke={GOLD} strokeWidth={7} />
            {[mx - half, mx + half].map((x) => <line key={x} x1={x} y1={y - 18} x2={x} y2={y + 18} stroke={GOLD} strokeWidth={7} />)}
          </g>
        );
      })}
      {t >= T.exact + 0.2 && <Pop t={t} at={T.exact + 0.2} x={1760} y={590} k="eq" sfx="ding"><GlowText text="=" x={1760} y={590} size={170} tone="gold" id="c02eq" /></Pop>}
    </g>
  );
};
// S14 · 63.60 · «والنتيجة؟ اللي يعدّي من باب ينسى أكثر»
export const S14: React.FC<{t: number}> = ({t}) => (
  <g>
    <NightSky t={t} id="c02sky14" />
    <g transform={camT(camK(t, [[T.s14, 960, 540, 1.0]]))}><Corridors t={t} /></g>
  </g>
);
// S15 · 67.05 · «من اللي يمشي نفس المسافة بالضبط داخل نفس الغرفة» — the camera glides down to the bottom corridor
export const S15: React.FC<{t: number}> = ({t}) => (
  <g>
    <NightSky t={t} id="c02sky14" />
    <g transform={camT(camK(t, [[T.s15, 960, 540, 1.0], [T.s15 + 0.02, 970, 560, 1.04, 0.5]]))}><Corridors t={t} /></g>
  </g>
);

// ── the MIND (S16–S20, S23): one violet world
const Mind: React.FC<{t: number}> = ({t}) => <MindWorld t={t} id="c02mind" tone="violet" />;

/** tiny moment icons for film frames (centre 0,0, ≈ 90): sofa · door · fridge · charger */
const Moment: React.FC<{k: number}> = ({k}) => {
  const m = k % 4;
  if (m === 0) return <g><rect x={-48} y={-10} width={96} height={34} rx={10} fill="#1B7F8C" stroke={OUT} strokeWidth={5} /><rect x={-48} y={-36} width={28} height={50} rx={8} fill="#1B7F8C" stroke={OUT} strokeWidth={5} /></g>;
  if (m === 1) return <g><DoorGlyph s={1.5} /></g>;
  if (m === 2) return <g><rect x={-26} y={-44} width={52} height={88} rx={8} fill="#EDEBFF" stroke={OUT} strokeWidth={5} /><line x1={-26} y1={-12} x2={26} y2={-12} stroke={OUT} strokeWidth={4} /></g>;
  return <ArtIcon name="phone-charger" s={90} />;
};

/** the long film strip of your day (y = centre); `reveal` 0..1 unrolls it right → left */
const DayStrip: React.FC<{t: number; y: number; reveal: number; id: string}> = ({t, y, reveal, id}) => {
  const fw = 230, n = 10, x0 = -140;
  const w = 2200 * reveal;
  return (
    <g>
      <clipPath id={`${id}c`}><rect x={2060 - w} y={y - 130} width={w} height={260} /></clipPath>
      <g clipPath={`url(#${id}c)`}>
        <rect x={-200} y={y - 110} width={2320} height={220} fill="#120C26" stroke={OUT} strokeWidth={6} />
        {Array.from({length: 36}, (_, i) => <g key={i}><rect x={-190 + i * 64} y={y - 100} width={30} height={18} rx={4} fill="#3A2A6A" /><rect x={-190 + i * 64} y={y + 82} width={30} height={18} rx={4} fill="#3A2A6A" /></g>)}
        {Array.from({length: n}, (_, i) => (
          <g key={i} transform={`translate(${x0 + i * fw + fw / 2 + Math.sin(t * 0.6) * 4} ${y})`}>
            <rect x={-fw / 2 + 12} y={-66} width={fw - 24} height={132} rx={10} fill="#2A1E52" stroke={GOLD} strokeWidth={5} />
            <Moment k={i} />
          </g>
        ))}
      </g>
    </g>
  );
};

// the kitchen close framing used by S16 and S24 (the portal sits on his head)
const C16: Cam = {x: 560, y: 560, z: 1.9};
const head16 = () => toScr(C16, KX, FL - 330 * YS);
const PORT_R = 78 * YS * C16.z;
const KitchenClose: React.FC<{t: number; id: string; pose: 'think' | 'idle'; glance?: number}> = ({t, id, pose, glance}) => (
  <g>
    <NightSky t={t} id={`${id}sky`} />
    <g transform={camT(C16)}>
      <House t={t} id={`${id}h`} />
      <YouPerson t={t} id={`${id}you`} x={KX} y={FL} s={YS} pose={pose} glance={glance} />
    </g>
  </g>
);

// S16 · 70.05 · «ليش؟ لأن مخك ما يخزن يومك كفيديو واحد طويل» — OUTSIDE → IN
export const S16: React.FC<{t: number}> = ({t}) => {
  const [hx, hy] = head16();
  const A = {at: T.portal, dur: 0.9, x: hx, y: hy, r: PORT_R};
  const reveal = ease.inOut(clamp01((t - T.strip) / 0.8));
  cueSfx('swish', 'c02-strip', t >= T.strip && t < T.strip + 0.3, 960, {at: T.strip, hit: 0.3});
  const mind = (
    <g>
      <Mind t={t} />
      {reveal > 0 && <g transform="translate(960 520) scale(1.3) translate(-960 -540)"><DayStrip t={t} y={540} reveal={reveal} id="c02strip16" /></g>}
      <MarkPill t={t} at={T.long} text="فيديو واحد طويل" x={960} y={830} mark="cross" size={64} id="c02-long" />
    </g>
  );
  return (
    <g>
      <g transform={portalT(t, A)}>
        <KitchenClose t={t} id="c02k16" pose="think" />
        <QMark t={t} at={T.q16} x={hx + 220} y={hy - 170} size={130} k="q16" />
      </g>
      <HeadPortal t={t} id="c02portal" {...A}>{mind}</HeadPortal>
    </g>
  );
};

// ── the episode reel (S17–S20)
const REEL = {x: 960, y: 500, w: 1100};
const HH = REEL.w * 0.5625;
const EPCAM: Cam = {x: 1200, y: 560, z: 1.3};
/** «الصالة» episode content (its own 1920×1080 frame): the dollhouse living room; he walks to the glowing door; credits */
const EpisodeHall: React.FC<{t: number}> = ({t}) => {
  const standing = t >= T.s18 + 0.15;
  const x = standing ? moveTo(t, T.s18 + 0.35, SOFA.x - 30, DOOR.x + 10, 2.6) : SOFA.x;
  const gone = clamp01((t - T.through) / 0.45);
  const glow = ease.out(clamp01((t - T.glowDoor) / 0.4));
  const cred = t >= T.credits ? t - T.credits : -1;
  // TV shut: the picture collapses to a line, then a dot
  const sy = 1 - ease.in(clamp01((t - T.shut) / 0.12)) * 0.994;
  const sx = 1 - ease.in(clamp01((t - T.shut - 0.12) / 0.18)) * 0.99;
  const white = clamp01((t - T.shut) / 0.1);
  const dot = t >= T.shut + 0.3 ? 1 - clamp01((t - T.shut - 0.35) / 0.4) : 1;
  const credY = cred >= 0 ? moveTo(t, T.credits, 1200, 330, 1.3, ease.out) : 1200;
  if (t >= T.shut + 0.3) {
    return (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#020108" />
        <circle cx={960} cy={540} r={18 * dot} fill="#FFFFFF" opacity={dot} />
        <circle cx={960} cy={540} r={60 * dot} fill="#BFD8FF" opacity={0.3 * dot} />
      </g>
    );
  }
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#020108" />
      <g transform={`translate(960 540) scale(${sx} ${sy}) translate(-960 -540)`}>
        <NightSky t={t} id="c02epsky" />
        <g transform={camT(EPCAM)}>
          <House t={t} id="c02hep" doorGlow={glow} />
          {/* the charger stays behind on the sofa */}
          {standing && <circle cx={SOFA.x + 110} cy={760} r={62} fill={GOLD} opacity={0.3} />}
          <ArtIcon name="phone-charger" s={100} x={SOFA.x + 110} y={760} />
          <g opacity={1 - gone}>
            <YouPerson t={t} id="c02youEpA" x={x} y={FL} s={SOFA.s * (1 - 0.1 * gone)} flip sit={standing ? undefined : 'none'} walk={standing && t < T.through + 0.4} />
          </g>
        </g>
        {cred >= 0 && <rect x={0} y={0} width={1920} height={1080} fill="#05030F" opacity={0.6 * clamp01(cred / 0.4)} />}
        {cred >= 0 && (
          <g transform={`translate(0 ${credY})`}>
            {[[-150, 520], [-250, 380]].map(([yy, w], i) => <rect key={i} x={1250 - w / 2} y={yy - 14} width={w} height={28} rx={14} fill="#FFFFFF" opacity={0.4} />)}
            <GlowText text="بطولة: أنت" x={1250} y={0} size={100} tone="white" id="c02cred1" />
            <GlowText text="ضيف الشرف: الشاحن" x={1180} y={150} size={92} tone="white" id="c02cred2" />
            <ArtIcon name="phone-charger" s={110} x={1180 + textWidth('ضيف الشرف: الشاحن', 92) / 2 + 80} y={150} />
          </g>
        )}
        {cred >= 0.9 && <NPill text="النهاية" x={1250} y={800} size={84} kind="gold" id="c02-end" p={(cred - 1.0) / 0.3} />}
        {white > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#E8F0FF" opacity={white * 0.85} />}
      </g>
    </g>
  );
};
/** «المطبخ» episode content: the dollhouse kitchen, he stands lost */
const EpisodeKitchen: React.FC<{t: number}> = ({t}) => (
  <g>
    <NightSky t={t} id="c02epksky" />
    <g transform={camT({x: 560, y: 560, z: 1.5})}>
      <House t={t} id="c02hepk" />
      <YouPerson t={t} id="c02youEpB" x={KX} y={FL} s={YS} pose={t >= T.q20 - 0.1 ? 'shock' : 'think'} />
    </g>
    <QMark t={t} at={T.q20 - 0.08} x={890} y={240} size={190} k="qEpB" />
  </g>
);

/** the archive cabinet (code-drawn so its top drawer can open, slam, crack and lock): centre x, floor y, height h */
const CAB = {x: 1800, y: 900, h: 560};
const Cabinet: React.FC<{open: number; shake?: number; crack?: number; chain?: number; label?: number; t: number}> = ({open, shake = 0, crack = 0, chain = 0, label = 0, t}) => {
  const {x, y, h} = CAB, w = h * 0.6, top = y - h, dh = (h - 60) / 3;
  const dz = 46;
  const drawer = (k: number) => {
    const dy = top + 30 + k * dh;
    const pull = k === 0 ? open : 0;
    const ox = -pull * 26, oy = pull * 34, sc = 1 + pull * 0.08;
    return (
      <g key={k}>
        {k === 0 && (pull > 0.02 || crack > 0) && (
          <g>
            <rect x={x - w / 2 + 22} y={dy + 4 - Math.max(pull * 60, crack * 14)} width={w - 44} height={Math.max(pull * 60, crack * 14) + 8} fill="#1A1630" stroke={OUT} strokeWidth={5} />
            {crack > 0 && <rect x={x - w / 2 + 24} y={dy - crack * 14 + 2} width={w - 48} height={crack * 14} fill={GOLD} opacity={0.55 + 0.35 * Math.sin(t * 6)} />}
          </g>
        )}
        <g transform={`translate(${x + ox} ${dy + dh / 2 + oy}) scale(${sc}) translate(${-x} ${-(dy + dh / 2)})`}>
          <rect x={x - w / 2 + 18} y={dy} width={w - 36} height={dh - 12} rx={12} fill="#8A97B8" stroke={OUT} strokeWidth={7} />
          <path d={`M${x - w / 2 + 34} ${dy + 14} H${x + w / 2 - 70}`} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.35} />
          <rect x={x - 46} y={dy + dh * 0.22} width={92} height={42} rx={6} fill={k === 0 && label > 0 ? '#FFE07A' : '#DCE3F2'} stroke={OUT} strokeWidth={5} />
          <rect x={x - 60} y={dy + dh * 0.58} width={120} height={20} rx={10} fill="#DCE3F2" stroke={OUT} strokeWidth={5} />
        </g>
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) rotate(${shake * 2}) translate(${-x} ${-y})`}>
      <ellipse cx={x} cy={y + 8} rx={w * 0.7} ry={20} fill="#000" opacity={0.4} />
      <path d={`M${x - w / 2} ${top} L${x - w / 2 - dz} ${top + 30} V${y - 10} L${x - w / 2} ${y} Z`} fill="#4E5A78" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M${x - w / 2} ${top} L${x - w / 2 - dz} ${top + 30} H${x + w / 2 - dz} L${x + w / 2} ${top} Z`} fill="#A9B5D3" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <rect x={x - w / 2} y={top} width={w} height={h} rx={14} fill="#6C7898" stroke={OUT} strokeWidth={9} />
      {[2, 1, 0].map(drawer)}
      {chain > 0 && (
        <g opacity={chain}>
          {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={x - w / 2 + 40 + i * ((w - 80) / 6)} cy={top + 30 + dh * 0.8} rx={22} ry={13} fill="none" stroke={GOLD} strokeWidth={8} />)}
          <g transform={`translate(${x + 4} ${top + 30 + dh * 0.8 + 28})`}>
            <path d="M-18 -6 V-22 A18 18 0 0 1 18 -22 V-6" fill="none" stroke={OUT} strokeWidth={14} />
            <path d="M-18 -6 V-22 A18 18 0 0 1 18 -22 V-6" fill="none" stroke="#E8C25A" strokeWidth={7} />
            <rect x={-30} y={-10} width={60} height={46} rx={10} fill={GOLD} stroke={OUT} strokeWidth={6} />
          </g>
        </g>
      )}
    </g>
  );
};

/** the reel: «الصالة» (A, archived into the cabinet) + «المطبخ» (B) */
const Reels: React.FC<{t: number}> = ({t}) => {
  const ar = t - T.archive;
  const k1 = ease.inOut(clamp01((t - T.old) / 0.5)), k2 = ease.in(clamp01(ar / 0.55));
  const drawerY = CAB.y - CAB.h + 30 + (CAB.h - 60) / 6;
  const ax = lerp(lerp(REEL.x, REEL.x + 140, k1), CAB.x, k2), ay = lerp(lerp(REEL.y, REEL.y - 40, k1), drawerY - 30, k2);
  const as = lerp(1, 0.45, k1) * lerp(1, 0.12, k2);
  const showA = ar < 0.58;
  return (
    <g>
      {t >= T.epB - 0.8 && <MemoryReel t={t} id="c02reelB" x={REEL.x} y={REEL.y} w={REEL.w} episodes={[{title: 'المطبخ', at: T.epB, children: <EpisodeKitchen t={t} />}]} />}
      {showA && (
        <g transform={`translate(${ax} ${ay}) scale(${as}) translate(${-REEL.x} ${-REEL.y})`}>
          <clipPath id="c02reelAc"><rect x={-200} y={-200} width={2400} height={REEL.y + HH / 2 + 236} /></clipPath>
          <g clipPath="url(#c02reelAc)">
            <MemoryReel t={t} id="c02reelA" x={REEL.x} y={REEL.y} w={REEL.w} episodes={[{title: 'الصالة', at: T.epA, children: <EpisodeHall t={t} />}]} />
          </g>
          {t >= T.old && (
            <Pop t={t} at={T.old} x={REEL.x + HH * 0.85} y={REEL.y - HH * 0.32} k="rider" sfx="popup">
              <ThoughtBubble x={REEL.x + HH * 0.85} y={REEL.y - HH * 0.32} hx={REEL.x + HH * 0.55} hy={REEL.y - HH * 0.05} s={1.25} glow={0.6 + 0.3 * Math.sin(t * 4)} />
            </Pop>
          )}
        </g>
      )}
    </g>
  );
};

/** scissors flash at a cut */
const Snip: React.FC<{t: number; at: number; x: number; y: number}> = ({t, at, x, y}) => {
  const e = t - at;
  cueSfx('click', `c02-snip-${at}`, e >= 0 && e < 0.15, x, {at, hit: 0.02});
  if (e < 0 || e > 0.45) return null;
  const k = ease.out(clamp01(e / 0.3));
  return (
    <g opacity={1 - clamp01((e - 0.2) / 0.25)}>
      <line x1={x - 40} y1={y - 160 * k} x2={x + 40} y2={y + 160 * k} stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" />
      <Sparkle x={x} y={y} r={60 * (1 - k * 0.5)} color="#FFF4C8" />
    </g>
  );
};

/** the clapperboard: pops in, claps (the top arm snaps down) */
const Clapper: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => {
  const c = t >= T.clap ? pressIn((t - T.clap) / 0.165) : {s: 1, o: 1};
  const tilt = t < T.clap ? -10 * ease.out(clamp01((t - T.clap + 0.5) / 0.3)) : -10 * (1 - ease.out(clamp01((t - T.clap) / 0.08)));
  cueSfx('impact', 'c02-clap', t >= T.clap && t < T.clap + 0.2, x, {at: T.clap, hit: 0.03, gain: 0.8});
  return (
    <g transform={`translate(${x} ${y}) scale(${c.s}) rotate(${tilt}) translate(${-x} ${-y})`}>
      <HeroObject t={t} at={T.clap - 0.45} src={EL('film-clapper')} ar={0.823} x={x} y={y} h={220} glow="#FFFFFF" enter="pop" id="c02clap" sparkles={3} />
    </g>
  );
};

/** the camera over the reel world */
const reelT = (t: number, K: CK[]) => camT(camK(t, K));

// S17 · 73.80 · «يقطّعه حلقات، زي حلقات المسلسل»
export const S17: React.FC<{t: number}> = ({t}) => {
  const fly = ease.in(clamp01((t - T.snip - 0.35) / 0.3));
  const grow = ease.inOut(clamp01((t - T.snip - 0.3) / 0.45));
  return (
    <g>
      <Mind t={t} />
      <g transform={reelT(t, [[T.s17, 960, 540, 1], [T.s17 + 0.6, 960, 520, 0.96, 1.0]])}>
        {fly < 1 && (
          <g transform="translate(960 520) scale(1.3) translate(-960 -540)">
            <clipPath id="c02cutL"><rect x={-300} y={0} width={960} height={1080} /></clipPath>
            <clipPath id="c02cutR"><rect x={1260} y={0} width={1000} height={1080} /></clipPath>
            <g clipPath="url(#c02cutL)" transform={`translate(${-900 * fly} 0)`} opacity={1 - fly}><DayStrip t={t} y={540} reveal={1} id="c02strip17a" /></g>
            <g clipPath="url(#c02cutR)" transform={`translate(${900 * fly} 0)`} opacity={1 - fly}><DayStrip t={t} y={540} reveal={1} id="c02strip17b" /></g>
          </g>
        )}
        {grow < 1 && (
          <g opacity={1 - clamp01((grow - 0.6) / 0.4)} transform={`translate(${REEL.x} ${lerp(520, REEL.y, grow)}) scale(${lerp(1.3, REEL.w / 600, grow)} ${lerp(1.3, HH / 220, grow)}) translate(-960 -540)`}>
            <clipPath id="c02cutM"><rect x={660} y={0} width={600} height={1080} /></clipPath>
            <g clipPath="url(#c02cutM)"><DayStrip t={t} y={540} reveal={1} id="c02strip17c" /></g>
          </g>
        )}
        <Reels t={t} />
        <Clapper t={t} x={1640} y={230} />
      </g>
      <Snip t={t} at={T.snip} x={570} y={520} />
      <Snip t={t} at={T.snip + 0.22} x={1350} y={520} />
    </g>
  );
};

// S18 · 76.55 · ★ «والباب بالنسبة لمخك هو شارة النهاية. أول ما تعدّي منه، مخك يقفل الحلقة القديمة»
export const S18: React.FC<{t: number}> = ({t}) => (
  <g>
    <Mind t={t} />
    <g transform={reelT(t, [[T.s18, 960, 520, 0.96], [T.s18 + 0.05, 960, 490, 1.27, 1.3]])}>
      <Reels t={t} />
    </g>
  </g>
);

// S19 · 81.40 · «…ويحطها في الأرشيف، ويفتح حلقة جديدة اسمها المطبخ»
export const S19: React.FC<{t: number}> = ({t}) => {
  const rise = ease.out(clamp01((t - T.s19 - 0.2) / 0.5));
  const open = ease.out(clamp01((t - T.archive + 0.4) / 0.3)) * (1 - ease.in(clamp01((t - T.slam + 0.08) / 0.08)));
  const shake = t >= T.slam ? Math.exp(-(t - T.slam) * 9) * Math.sin((t - T.slam) * 42) : 0;
  const crack = t >= T.slam + 0.1 ? 1 : 0;
  cueSfx('thump', 'c02-slam', t >= T.slam && t < T.slam + 0.2, 1600, {at: T.slam, hit: 0.02});
  cueSfx('sparkle', 'c02-kitchen', t >= T.kitchen && t < T.kitchen + 0.2, 900, {at: T.kitchen, hit: 0.1});
  return (
    <g>
      <Mind t={t} />
      <g transform={reelT(t, [[T.s19, 960, 490, 1.27], [T.s19 + 0.05, 1240, 560, 0.86, 1.0], [T.epB - 0.1, 1120, 540, 0.92, 1.2]])}>
        <g transform={`translate(0 ${(1 - rise) * 800})`}>
          <Cabinet t={t} open={open} shake={shake} crack={crack} />
        </g>
        <Reels t={t} />
        <NPill text="الأرشيف" x={CAB.x - 20} y={CAB.y - CAB.h - 70} size={60} kind="white" id="c02-archive" p={p3(t, T.slam + 0.05)} />
        <Burst t={t} at={T.kitchen} x={REEL.x} y={REEL.y - HH / 2 - 12} r={130} color="#FFE07A" />
        {t >= T.kitchen && t < T.kitchen + 0.5 && <g transform={`translate(${REEL.x} ${REEL.y - HH / 2 - 12}) scale(${1 + 0.25 * Math.sin(Math.PI * clamp01((t - T.kitchen) / 0.5))})`}><rect x={-95} y={-40} width={190} height={80} rx={40} fill={GOLD} opacity={0.25} /></g>}
      </g>
    </g>
  );
};

/** a gold key icon (centre 0,0, ≈ 110 wide) */
const Key: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <circle r={58} fill={GOLD} opacity={0.3} />
    <circle cx={-24} cy={0} r={24} fill={GOLD} stroke={OUT} strokeWidth={6} />
    <circle cx={-24} cy={0} r={9} fill="#3A2200" />
    <path d="M0 -8 H52 V8 H44 V22 H32 V8 H0 Z" fill={GOLD} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
  </g>
);

// S20 · 86.05 · «وفكرتك؟ انحفظت في الحلقة اللي قبل»
export const S20: React.FC<{t: number}> = ({t}) => {
  const crack = 1 + 2.2 * ease.out(clamp01((t - T.saved - 0.2) / 0.4));
  const chain = ease.out(clamp01((t - T.saved - 0.45) / 0.3));
  const label = t >= T.before ? 1 : 0;
  const dy = CAB.y - CAB.h + 30;
  cueSfx('click', 'c02-drawer-crack', t >= T.saved + 0.2 && t < T.saved + 0.35, 1700, {at: T.saved + 0.2, hit: 0.1});
  cueSfx('stamp', 'c02-chain', t >= T.saved + 0.45 && t < T.saved + 0.6, 1700, {at: T.saved + 0.45, hit: 0.15, gain: 0.7});
  return (
    <g>
      <Mind t={t} />
      <g transform={reelT(t, [[T.s20, 1000, 520, 1.05], [T.saved - 0.1, 1640, 520, 1.38, 0.7]])}>
        <Cabinet t={t} open={0} crack={crack} chain={chain} label={label} />
        {crack > 1.2 && (
          <g transform={`translate(${CAB.x - 60} ${dy - 30 * (crack - 1) / 2.2 - 6})`} opacity={clamp01((crack - 1.2) / 0.6)}>
            <circle r={64} fill={GOLD} opacity={0.3} />
            <ThoughtBubble x={0} y={-10} hx={30} hy={40} s={0.62} glow={0.8} />
          </g>
        )}
        <Reels t={t} />
        <NPill text="الصالة" x={CAB.x} y={dy + 52} size={52} kind="gold" id="c02-drawer-label" p={p3(t, T.before)} />
      </g>
    </g>
  );
};

/** dust: a key (or anything) dissolving into gold specks from `at` */
const Dust: React.FC<{t: number; at: number; x: number; y: number}> = ({t, at, x, y}) => {
  const e = t - at;
  if (e < 0 || e > 1.1) return null;
  return (
    <g>
      {Array.from({length: 22}, (_, i) => {
        const a = rand(i * 3.1) * Math.PI * 2, sp = 60 + rand(i * 7.7) * 150, k = ease.out(clamp01(e / 1.0));
        return <circle key={i} cx={x + Math.cos(a) * sp * k} cy={y + Math.sin(a) * sp * k - 60 * k} r={4 + rand(i) * 6} fill={GOLD} opacity={1 - k} />;
      })}
    </g>
  );
};

// S21–S22 · a second study in a BUILT quiet lab: a volunteer seated on a chair (a different man: cyan rim, violet hoodie)
const SIT = {x: 1320, y: 905, s: 1.1};
const headS: [number, number] = [SIT.x, SIT.y - 270 * SIT.s];
const Study: React.FC<{t: number; docOut?: number}> = ({t, docOut}) => {
  const dimK = ease.inOut(clamp01((t - T.s21) / 0.5));
  const line = ease.out(clamp01((t - T.eyes) / 0.5));
  const bow = ease.inOut(clamp01((t - T.eyes) / 0.3));
  const [hx, hy] = headS;
  return (
    <g>
      <NightRoom t={t} id="c02lab21" poolX={1320} poolY={700} winX={900} winY={140} />
      {/* lab bench + flasks behind, so the room is a place */}
      <rect x={160} y={560} width={560} height={26} rx={8} fill="#8A6A4A" stroke={OUT} strokeWidth={7} />
      {[[240, '#57D9FA'], [330, '#2BD17E'], [420, '#FF6FB5']].map(([x, c], i) => (
        <g key={i}><path d={`M${(x as number) - 22} 556 L${(x as number) - 8} 500 V470 H${(x as number) + 8} V500 L${(x as number) + 22} 556 Z`} fill={c as string} stroke={OUT} strokeWidth={5} strokeLinejoin="round" opacity={0.9} /></g>
      ))}
      <rect x={1560} y={300} width={260} height={180} rx={12} fill="#16204E" stroke={OUT} strokeWidth={8} />
      <path d={`M1580 420 ${Array.from({length: 9}, (_, i) => `L${1600 + i * 24} ${400 - (i % 2 ? 50 : 0) + Math.sin(t * 3 + i) * 10}`).join(' ')}`} fill="none" stroke="#2BD17E" strokeWidth={5} />
      {/* the light dims to a soft spotlight on him */}
      <rect x={0} y={0} width={1920} height={1080} fill="#0A0620" opacity={0.4 * dimK} />
      <Spotlight x={SIT.x} y={SIT.y} w={520} id="c02spot21" o={0.4 + 0.6 * dimK} />
      {(docOut === undefined || t < docOut + 0.3) && (
        <g opacity={docOut !== undefined ? 1 - clamp01((t - docOut) / 0.25) : 1} transform={`translate(${docOut !== undefined ? -700 * ease.in(clamp01((t - docOut) / 0.3)) : 0} 0)`}>
          <RevealRing t={t} at={T.study} x={560} y={480} r={220} boom={false} />
          <HeroObject t={t} at={T.study} draw={documentArt()} ar={0.74} x={560} y={480} h={320} glow="#FFFFFF" enter="pop" id="c02doc" />
          <NPill text="دراسة ثانية" x={560} y={720} size={52} kind="white" id="c02-study" p={p3(t, T.study + 0.15)} />
        </g>
      )}
      <g transform={`rotate(${4 * bow} ${SIT.x} ${SIT.y - 200})`}>
        <YouPerson t={t} id="c02vol21" x={SIT.x} y={SIT.y} s={SIT.s} sit="chair" flip rim={SCI_RIM} body="#5A4A9A" pose={t >= T.eyes ? 'think' : 'idle'} />
      </g>
      {line > 0 && (
        <path d={`M${hx - 40} ${hy - 110} Q${hx - 160} ${hy - 260} ${hx - 330} ${hy - 300}`} fill="none" stroke={GOLD} strokeWidth={10} strokeLinecap="round" strokeDasharray={`2 26`} opacity={line} />
      )}
    </g>
  );
};
const KeyFloat: React.FC<{t: number}> = ({t}) => (
  <Pop t={t} at={T.key} x={headS[0]} y={headS[1] - 170} k="key21" sfx="sparkle">
    <g transform={`translate(${headS[0]} ${headS[1] - 170 + Math.sin(t * 2.4) * 6})`}><Key /></g>
  </Pop>
);

// S21 · 88.30 · «والأغرب من كذا: دراسة ثانية لقت إن مجرد إنك…»
export const S21: React.FC<{t: number}> = ({t}) => (
  <g>
    <Study t={t} />
    <KeyFloat t={t} />
  </g>
);

/** the imagination cloud with the ghost you walking through a dashed door */
const Imagination: React.FC<{t: number}> = ({t}) => {
  const bloom = ease.out(clamp01((t - T.s22) / 0.45));
  const cx = 720, cy = 400;
  const ghostIn = ease.out(clamp01((t - T.ghost) / 0.35));
  const [gx] = move(t, T.ghostWalk - 0.3, [960, 0], [560, 0], 1.0);
  const gone = clamp01((t - T.ghostWalk - 0.55) / 0.4);
  const doorIn = ease.out(clamp01((t - T.ghostDoor) / 0.3));
  cueSfx('door', 'c02-ghostdoor', t >= T.ghostWalk && t < T.ghostWalk + 0.2, 600, {at: T.ghostWalk, hit: 0.2, gain: 0.6});
  if (bloom <= 0) return null;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${popRef(bloom).s}) translate(${-cx} ${-cy})`} opacity={bloom}>
      <path d="M260 560 Q170 470 260 380 Q230 240 380 220 Q450 120 600 160 Q720 80 860 150 Q1010 130 1060 260 Q1180 320 1120 450 Q1150 580 1000 600 Q900 680 760 620 Q620 690 500 620 Q330 660 260 560 Z"
        fill="#2A1A5A" stroke={GOLD} strokeWidth={10} strokeLinejoin="round" />
      <path d="M260 560 Q170 470 260 380 Q230 240 380 220 Q450 120 600 160 Q720 80 860 150 Q1010 130 1060 260 Q1180 320 1120 450 Q1150 580 1000 600 Q900 680 760 620 Q620 690 500 620 Q330 660 260 560 Z"
        fill="none" stroke={GOLD} strokeWidth={30} opacity={0.2} />
      {doorIn > 0 && (
        <g opacity={doorIn}>
          <rect x={470} y={300} width={150} height={270} rx={12} fill="#FFFFFF" opacity={0.12} />
          <rect x={470} y={300} width={150} height={270} rx={12} fill="none" stroke="#FFFFFF" strokeWidth={8} strokeDasharray="22 14" />
        </g>
      )}
      {ghostIn > 0 && (
        <g opacity={0.82 * ghostIn * (1 - gone)}>
          <YouPerson t={t} id="c02ghost" x={gx} y={575} s={0.62} flip walk={t >= T.ghostWalk - 0.3 && t < T.ghostWalk + 0.7} rim="#FFFFFF" body="#7A8AD8" />
        </g>
      )}
    </g>
  );
};

// S22 · 91.35 · «تتخيل نفسك تمشي من باب يكفي يخليك تنسى أكثر»
export const S22: React.FC<{t: number}> = ({t}) => {
  const [hx, hy] = headS;
  const keyGone = t >= T.forget;
  cueSfx('swish', 'c02-poof', keyGone && t < T.forget + 0.2, hx, {at: T.forget, hit: 0.05});
  return (
    <g>
      <Study t={t} docOut={T.s22 - 0.3} />
      <Imagination t={t} />
      {!keyGone && <g transform={`translate(${hx} ${hy - 170 + Math.sin(t * 2.4) * 6})`}><Key /></g>}
      <Dust t={t} at={T.forget} x={hx} y={hy - 170} />
      <NPill text="تنسى أكثر" x={hx} y={hy - 200} size={56} kind="red" id="c02-forget" p={p3(t, T.forget + 0.3)} />
    </g>
  );
};

/** a dashed imaginary door (centre x, bottom y) swinging open by `sw` 0..1; `glow` 0..1 = amber */
const DashDoor: React.FC<{x: number; y: number; sw: number; t: number; i: number; glow: number}> = ({x, y, sw, t, i, glow}) => {
  const w = 170, h = 300, b = Math.sin(t * 1.3 + i * 2) * 10;
  const col = glow > 0.5 ? '#FFD27A' : '#FFFFFF';
  return (
    <g transform={`translate(0 ${b})`}>
      {glow > 0 && <rect x={x - w / 2 - 20} y={y - h - 20} width={w + 40} height={h + 40} rx={24} fill={AMBER} opacity={0.22 * glow} />}
      <rect x={x - w / 2} y={y - h} width={w} height={h} rx={14} fill={col} opacity={0.08 + 0.25 * sw} />
      <rect x={x - w / 2} y={y - h} width={w} height={h} rx={14} fill="none" stroke={col} strokeWidth={8} strokeDasharray="24 14" opacity={0.9} />
      <g transform={`translate(${x - w / 2} 0) scale(${1 - 0.75 * sw} 1) translate(${-(x - w / 2)} 0)`}>
        <rect x={x - w / 2 + 10} y={y - h + 10} width={w - 20} height={h - 20} rx={10} fill="#3A2A7A" stroke="#C9B8FF" strokeWidth={5} strokeDasharray="14 10" opacity={0.9} />
      </g>
    </g>
  );
};

// S23 · 95.35 · «يعني حتى الأبواب اللي في خيالك تمسح ذاكرتك» — inside the volunteer's thought cloud, his ghost walks
// R → L through three dashed doors; behind each door he passes, the memory tile under it crumbles
const XS23 = [1180, 820, 460];
const PASS23 = [96.5, 97.05, 97.6]; // he crosses door i
const ghostX23 = (t: number) => keyv(t, [[T.s23, 1560], [PASS23[0], XS23[0]], [PASS23[1], XS23[1]], [PASS23[2], XS23[2]], [98.4, 150]]);
/** a memory tile crumbling into falling pieces from `at` */
const Crumble: React.FC<{t: number; at: number; children: React.ReactNode; id: string}> = ({t, at, children, id}) => {
  const e = t - at;
  if (e < 0) return <g>{children}</g>;
  const k = clamp01(e / 0.7);
  return (
    <g>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => (
        <g key={i} opacity={1 - ease.in(k)} transform={`translate(${sx * 40 * k} ${sy * 20 * k + 260 * k * k}) rotate(${sx * 30 * k})`}>
          <clipPath id={`${id}${i}`}><rect x={sx < 0 ? -112 : 0} y={sy < 0 ? -82 : 0} width={112} height={82} /></clipPath>
          <g clipPath={`url(#${id}${i})`}>{children}</g>
        </g>
      ))}
    </g>
  );
};
export const S23: React.FC<{t: number}> = ({t}) => {
  const glow = ease.out(clamp01((t - T.doorsGlow) / 0.35));
  const gx = ghostX23(t);
  cueSfx('sparkle', 'c02-doorsglow', t >= T.doorsGlow && t < T.doorsGlow + 0.2, 820, {at: T.doorsGlow, hit: 0.1});
  const cloud = 'M120 700 Q20 560 130 430 Q90 250 300 210 Q400 70 620 120 Q800 30 1000 110 Q1200 50 1360 150 Q1560 150 1580 330 Q1700 450 1600 600 Q1640 780 1440 820 Q1300 940 1080 880 Q860 960 660 880 Q440 940 300 860 Q130 860 120 700 Z';
  return (
    <g>
      <Mind t={t} />
      <g transform="translate(860 520) scale(1.08) translate(-860 -520)">
        <path d={cloud} fill="#24164E" stroke={GOLD} strokeWidth={10} strokeLinejoin="round" opacity={0.92} />
        <path d={cloud} fill="none" stroke={GOLD} strokeWidth={34} opacity={0.15} />
        <line x1={260} y1={600} x2={1480} y2={600} stroke="#C9B8FF" strokeWidth={5} strokeDasharray="20 14" opacity={0.6} />
        {XS23.map((x, i) => {
          const sw = ease.out(clamp01((t - PASS23[i] + 0.25) / 0.25)) * (1 - ease.inOut(clamp01((t - PASS23[i] - 0.4) / 0.5)));
          return <DashDoor key={x} x={x} y={600} sw={sw} t={0} i={i} glow={glow} />;
        })}
        {XS23.map((x, i) => {
          const at = PASS23[i] + 0.08;
          cueSfx('whoosh', `c02-gust-${i}`, t >= at && t < at + 0.2, x, {at, hit: 0.12});
          return (
            <g key={`t${x}`} transform={`translate(${x} 760)`}>
              <Crumble t={t} at={at} id={`c02cr${i}`}>
                <rect x={-110} y={-80} width={220} height={160} rx={18} fill="#2A1E52" stroke={GOLD} strokeWidth={7} />
                {i === 0 ? <Key s={0.9} /> : i === 1 ? <ArtIcon name="phone-charger" s={120} /> : (
                  <g><circle cx={-32} r={24} fill="none" stroke="#DCE3F2" strokeWidth={8} /><circle cx={32} r={24} fill="none" stroke="#DCE3F2" strokeWidth={8} /><path d="M-8 0 H8" stroke="#DCE3F2" strokeWidth={8} /></g>
                )}
              </Crumble>
            </g>
          );
        })}
        <g opacity={0.85}>
          <YouPerson t={t} id="c02ghost23" x={gx} y={600} s={0.6} flip walk={t < 98.4} rim="#FFFFFF" body="#7A8AD8" />
        </g>
      </g>
    </g>
  );
};

// S24 · 98.35 · «المرة الجاية لما تنسى ليش دخلت المطبخ، اعرف إن مخك مو خربان» — BACK OUT into the dollhouse kitchen
export const S24: React.FC<{t: number}> = ({t}) => {
  const [hx, hy] = head16();
  const A = {at: T.s24, dur: 0.9, x: hx, y: hy, r: PORT_R, reverse: true};
  const glance = t < T.look ? 0 : t < T.tag + 0.1 ? ease.inOut(clamp01((t - T.look) / 0.3)) * (1 - ease.inOut(clamp01((t - T.tag) / 0.25))) : ease.inOut(clamp01((t - T.shrug) / 0.3));
  const shrug = t >= T.shrug ? Math.sin(Math.PI * clamp01((t - T.shrug) / 0.45)) : 0;
  return (
    <g>
      <g transform={portalT(t, A)}>
        <g transform={`translate(${hx} ${hy + 330 * YS * C16.z}) scale(1 ${1 - 0.04 * shrug}) translate(${-hx} ${-(hy + 330 * YS * C16.z)})`}>
          <KitchenClose t={t} id="c02k24" pose="idle" glance={glance} />
        </g>
        <QMark t={t} at={T.q24} x={hx - 230} y={hy - 180} size={130} k="q24" out={T.tag - 0.2} />
      </g>
      <HeadPortal t={t} id="c02portalOut" {...A}><Mind t={t} /></HeadPortal>
      <GlitchTag t={t} id="c02tag24" at={T.tag} x={hx + 300} y={hy - 170} s={1.3} rot={-12} pin={{x: hx + 70, y: hy - 100}} />
    </g>
  );
};

// S25 · 102.70 · «مخك بس منظم بزيادة» — the door icon snaps into socket 1, the red tag hangs, the brain glows smugly
export const S25: React.FC<{t: number}> = ({t}) => {
  const [hx, hy] = head16();
  const P = boardP(t, 'c02b25', 1.3, 'focus', {x: hx, y: hy});
  const smug = t >= T.smug ? Math.sin(Math.PI * clamp01((t - T.smug) / 0.9)) : 0;
  cueSfx('sparkle', 'c02-smug', t >= T.smug && t < T.smug + 0.2, 960, {at: T.smug, hit: 0.15});
  return (
    <g transform={brainCamT(t, P)}>
      <NightSky t={t} id="c02b25-sky" />
      <GridFloor id="c02b25-floor" t={t} wide />
      {smug > 0 && <ellipse cx={board.x} cy={board.y} rx={330} ry={260} fill={AMBER} opacity={0.3 * smug} />}
      <BrainBoard {...P} />
      {smug > 0 && [0, 1, 2, 3, 4].map((i) => <Sparkle key={i} x={board.x + Math.cos(i * 1.7) * 230} y={board.y - 60 + Math.sin(i * 2.3) * 150} r={20 * smug} o={smug} color="#FFF4C8" />)}
    </g>
  );
};
