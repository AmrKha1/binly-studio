// Custom shots for C06 «بادر-ماينهوف» (builder-owned, AZTIKA, v2 = everything BUILT, no plates). Each: export const
// S<n>: React.FC<{t: number}> returning the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter provides them;
// NightShots joins, drifts and pins the host).
// SAFETY: «بادر-ماينهوف» is only a WORD (letter, newspaper, stickers) — no images of the group, nothing violent.
// Night look (director note): rooms = deep indigo-violet walls, night/sunset windows, warm lamp pools; street at dusk.
import React from 'react';
import {clamp01, ease, flyOut, lerp, phaseOf, popRef, pressIn, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, NPill, NightSky, RevealRing, Sparkle, WordPop, YearBadge, textWidth} from '../../../kit/night';
import type {PopWord} from '../../../kit/night';
import {Bokeh, Bubble, Flash, Mark, Rays} from '../../../kit/night-fx';
import {HoloRing, NightCity, StoryPerson} from '../../../kit/night-worlds';
import {MysteryTile} from '../../../kit/night-props';
import {MarkPill} from '../../../kit/night-data';
import {Newspapers, PaperStorm, Spotlight, StoryTable} from '../../../kit/night-story';
import {DownArrows, Finger, LikeButton} from '../../../kit/night-cta';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {ArtIcon, BoardStage, CHIP_ICONS, HeadPortal, MindWorld, YouPerson, drawBrain, portalT} from '../shared';
import type {BrainBoardProps} from '../shared';
import {artFile} from '../shared/util';
import boardJson from '../../../../videos/ar-weird-brain-v2/board.json';
import artJson from '../../../../public/ar-weird-brain-v2/art.json';

const BOARD = boardJson as unknown as Omit<BrainBoardProps, 't' | 'id'>;
const ART = artJson as unknown as Record<string, {ar?: number}>;

const T = {
  s1: 275.7, // board, socket 5
  title: 276.1, // «بادر-ماينهوف»
  s2: 277.3, // «تقرر»
  car: 278.05, // «تشتري»
  colour: 279.5, // «بلون»
  red: 280.15, // «معين»
  s3: 280.7, // «وفجأة»
  find: 281.35, // «تلقاها»
  signal: 282.25, // «إشارة»
  country: 282.9, // «كأن البلد كلها»
  week: 284.65, // «نفس الأسبوع»
  s4: 285.35, // «أو تتعلم»
  word: 286.1, // «كلمة جديدة»
  tomorrow: 287.2, // «وبكرة»
  series: 288.35, // «مسلسل»
  clip: 289.3, // «مقطع»
  friend: 290.1, // «لسان خويك»
  s5: 290.9, // «وتقول»
  subhan: 291.25, // «سبحان الله»
  chance: 292.45, // «صدفة؟»
  s6: 293.35,
  no: 293.4, // «لا»
  named: 294.1, // «ظاهرة لها اسم»
  weird: 295.35, // «وانتبه»
  name: 296.9, // «بادر-ماينهوف»
  s7: 298.3, // «سنة»
  year: 298.3, // YearBadge counts 2026 → 1994 (lands ≈ 298.85)
  terry: 300.0, // «واحد»
  terryName: 301.35, // «تيري مولين»
  letter: 302.15, // «أرسل رسالة»
  paper: 303.1, // «لجريدة أمريكية»
  s8: 304.2, // «يقول فيها»
  group: 306.05, // «جماعة ألمانية»
  inked: 307.5, // «بادر-ماينهوف»
  once: 308.65, // «مرة وحدة»
  s9: 309.4, // «وبعدها صار يلاقي»
  c1: 310.0,
  c2: 310.4,
  c3: 310.8,
  c4: 311.2,
  s10: 311.85, // «القراء»
  send: 312.85, // «يرسلون»
  similar: 313.6, // «قصص مشابهة»
  stuck: 315.05, // «لصق»
  s11: 315.4, // «وبعدها»
  years: 316.15, // «بسنين»
  linguist: 316.65, // «عالم لغويات»
  stanford: 318.1, // «ستانفورد»
  zwicky: 319.1, // «أرنولد زويكي»
  s12: 320.0,
  gave: 320.05, // «أعطاها»
  respect: 321.1, // «محترم»
  illusion: 322.05, // «وهم التكرار»
  s13: 323.15, // «السيارة»
  notMore: 323.95, // «ما زادت»
  wordK: 324.5, // «والكلمة»
  trend: 325.5, // «ترند»
  you: 325.9, // «اللي تغيّر»
  youRim: 326.95, // «انت»
  brain: 327.4, // «مخك» (HeadPortal)
  flood2: 328.85, // «مهولة»
  details: 329.7, // «التفاصيل»
  burst: 331.35, // «ينفجر»
  s15: 332.0, // «بس أول ما يعرف»
  thing: 333.1, // «شي معين»
  important: 334.05, // «مهم لك»
  open: 334.7, // «يفتح له الفلتر»
  everywhere: 336.25, // «يلقطه في كل مكان»
  s16: 337.3, // «وبعدها يدخل»
  bias: 338.25, // «انحياز التأكيد»
  see: 339.9, // «تشوفها»
  saw: 340.55, // «شفت؟»
  s17: 341.9,
  missed: 341.95, // «والمرات»
  notCount: 343.75, // «ما تنحسب»
  cross: 344.3, // «أصلاً»
  s18: 344.75, // «والحلو في السالفة» (reverse portal)
  bill: 347.1, // «بادر-ماينهوف»
  plateNo: 347.95, // «يعني»
  more: 348.75, // «من اليوم»
  all: 349.6, // «في كل مكان»
  s19: 350.2, // «وبمناسبة»
  things: 351.0, // «الأشياء اللي تشوفها»
  like: 352.55, // «زر اللايك»
  s20: 353.6,
  under: 353.65, // «تحت المقطع»
  press: 354.4, // «طقه الحين»
  share: 356.0, // «يوصّل المقطع لغيرك»
  s21: 357.3,
  next: 359.0, // «أغرب» — glide to socket 6
};

const GOLD = '#FCC018';
const RED = '#FF5A4E';
const OUT = '#14101C';
const CYANRIM = '#7FD8FF';
const DUSK = '#FF9A4A';
const FONT = 'Baloo Bhaijaan 2';
const NAME = 'بادر-ماينهوف';
const CAR_AR = ART['red-car']?.ar ?? 1.915;

// ─────────────────────────────── helpers
const p3 = (t: number, at: number) => (t - at) / 0.3;
/** the reference pop around (x, y), with its sound; `out` shrinks it back (0.2 s) */
const Pop: React.FC<{t: number; at: number; x: number; y: number; k: string; sfx?: string | null; out?: number; children: React.ReactNode}> = ({t, at, x, y, k, sfx = 'pop', out, children}) => {
  if (t < at) return null;
  if (sfx) cueSfx(sfx, `c06-${k}`, t >= at && t < at + 0.3, x, {at, hit: 0.125});
  const q = popRef(clamp01(p3(t, at)));
  const o = out !== undefined ? 1 - clamp01((t - out) / 0.2) : 1;
  if (o <= 0) return null;
  const s = q.s * (out !== undefined ? lerp(1, 0.4, ease.in(clamp01((t - out) / 0.2))) : 1);
  return <g transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`} opacity={q.o * o}>{children}</g>;
};
/** WordPop centred on cx */
const Centered: React.FC<{t: number; id: string; words: PopWord[]; y: number; size: number; cx?: number; out?: number}> = ({t, id, words, y, size, cx = 960, out}) => {
  const ws = words.map((w) => textWidth(w.w, size));
  let total = 0;
  ws.forEach((w, i) => { total += w + (i < ws.length - 1 ? Math.max(size * 0.2, 0.085 * (w + ws[i + 1])) : 0); });
  return <WordPop t={t} id={id} words={words} y={y} size={size} right={cx + total / 2} out={out} />;
};
/** camera: world (cx, cy) lands on screen (960, 540) at zoom z */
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
const toScr = (c: [number, number, number], x: number, y: number): [number, number] => [960 + (x - c[0]) * c[2], 540 + (y - c[1]) * c[2]];

/** Flow art by name, bottom-centred at (x, y) with height h — or the code fallback while the file is not there yet */
const ArtOr: React.FC<{name: string; x: number; y: number; h: number; ar?: number; children: React.ReactNode}> = ({name, x, y, h, ar, children}) => {
  const f = artFile(name);
  if (!f) return <>{children}</>;
  const a = ART[name]?.ar ?? ar ?? 1;
  return <image href={f} x={x - (h * a) / 2} y={y - h} width={h * a} height={h} preserveAspectRatio="xMidYMid meet" />;
};

/** the red-car art repainted with a CSS filter (crossfade `to` by k) — (x, y) = centre, w = width */
type Paint = 'red' | 'grey' | 'white' | 'blue' | 'black' | 'gold';
const PAINT: Record<Paint, string> = {
  red: 'none',
  grey: 'grayscale(1) brightness(0.95)',
  white: 'grayscale(1) brightness(1.85)',
  blue: 'hue-rotate(215deg) saturate(1.2)',
  black: 'grayscale(1) brightness(0.42)',
  gold: 'sepia(1) saturate(4) hue-rotate(-14deg) brightness(1.2)',
};
const CarImg: React.FC<{x: number; y: number; w: number; paint?: Paint; to?: Paint; k?: number; flip?: boolean; shadow?: boolean}> = ({x, y, w, paint = 'red', to, k = 0, flip, shadow = true}) => {
  const h = w / CAR_AR;
  const f = artFile('red-car');
  const img = (p: Paint, o: number) => (o > 0 ? (
    f ? <image href={f} x={-w / 2} y={-h / 2} width={w} height={h} opacity={o} style={{filter: PAINT[p]}} preserveAspectRatio="xMidYMid meet" />
      : <g opacity={o} style={{filter: PAINT[p]}}><ArtIcon name="red-car" s={w} /></g>
  ) : null);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      {shadow && <ellipse cx={0} cy={h * 0.42} rx={w * 0.46} ry={h * 0.09} fill="#000" opacity={0.4} />}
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
/** the gold «new word» chip */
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
const NameSticker: React.FC<{x: number; y: number; size?: number; rot?: number; peel?: boolean}> = ({x, y, size = 56, rot = 0, peel}) => {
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
/** an envelope (art) with a red wax seal */
const Envelope: React.FC<{x: number; y: number; w: number; rot?: number; seal?: number}> = ({x, y, w, rot = 0, seal = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <ArtIcon name="old-envelope" s={w} />
    {seal > 0 && <circle cx={0} cy={w * 0.06} r={w * 0.09 * popRef(clamp01(seal)).s} fill="#C8283A" stroke={OUT} strokeWidth={4} opacity={popRef(clamp01(seal)).o} />}
  </g>
);
/** a little faceless head-and-shoulders (cyan rim) */
const Bust: React.FC<{x: number; y: number; s?: number; rim?: string; body?: string}> = ({x, y, s = 1, rim = CYANRIM, body = '#3A5A9A'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-62 60 Q-62 0 0 0 Q62 0 62 60 Z" fill={body} stroke={OUT} strokeWidth={7} />
    <circle cx={0} cy={-36} r={34} fill="#16121F" stroke={rim} strokeWidth={6} />
  </g>
);
/** a newspaper front page (lamp-lit, not paper-white) */
const FrontPage: React.FC<{x: number; y: number; w: number; rot?: number; headline?: string; hs?: number}> = ({x, y, w, rot = 0, headline, hs = 64}) => {
  const h = w * 1.3;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} fill="#000" opacity={0.35} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#E6DCC4" stroke={OUT} strokeWidth={6} />
      <rect x={-w / 2 + 20} y={-h / 2 + 22} width={w - 40} height={h * 0.09} fill="#2A2A3E" />
      <line x1={-w / 2 + 20} x2={w / 2 - 20} y1={-h / 2 + 30 + h * 0.11} y2={-h / 2 + 30 + h * 0.11} stroke="#2A2A3E" strokeWidth={4} />
      {headline && <text x={0} y={-h / 2 + h * 0.3} fontSize={Math.min(hs, (w - 40) / (textWidth(headline, 64) / 64))} fontWeight={800} fontFamily={FONT} textAnchor="middle" dominantBaseline="central" fill="#D21F3C">{headline}</text>}
      <rect x={-w / 2 + 24} y={-h / 2 + h * (headline ? 0.42 : 0.26)} width={w * 0.42} height={h * 0.3} fill="#CFC5AC" stroke="#2A2A3E" strokeWidth={4} />
      {Array.from({length: 7}, (_, i) => (
        <rect key={i} x={i < 4 ? -w / 2 + 24 + w * 0.46 : -w / 2 + 24} y={-h / 2 + h * (headline ? 0.43 : 0.27) + (i < 4 ? i : i - 4 + 4.6) * h * 0.075} width={i < 4 ? w * 0.42 : w - 48 - (i === 6 ? w * 0.3 : 0)} height={h * 0.03} rx={3} fill="#A9A28C" />
      ))}
    </g>
  );
};

// ─────────────────────────────── NIGHT ROOM (built, deep indigo-violet walls, night / sunset / morning window)
type Win = {x: number; y: number; w: number; h: number};
const NightRoom: React.FC<{t: number; id: string; win: Win; sky?: 'night' | 'sunset'; morning?: number; floor?: number}> = ({t, id, win, sky = 'night', morning = 0, floor = 870}) => {
  const g = uid('c06room', id);
  const sunset = sky === 'sunset';
  return (
    <g>
      <defs>
        <linearGradient id={`${g}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2E2468" /><stop offset="1" stopColor="#1B1446" /></linearGradient>
        <linearGradient id={`${g}n`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0C0A34" /><stop offset="1" stopColor="#2C2672" /></linearGradient>
        <linearGradient id={`${g}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFB070" /><stop offset="1" stopColor="#D8584A" /></linearGradient>
        <linearGradient id={`${g}m`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FC4FF" /><stop offset="1" stopColor="#FFD9A0" /></linearGradient>
        <clipPath id={`${g}c`}><rect x={win.x} y={win.y} width={win.w} height={win.h} rx={20} /></clipPath>
      </defs>
      <rect x={-300} y={-300} width={2520} height={floor + 300} fill={`url(#${g}w)`} />
      {Array.from({length: 22}, (_, i) => <line key={i} x1={-200 + i * 110} y1={-300} x2={-200 + i * 110} y2={floor - 210} stroke="#3A2F80" strokeWidth={6} opacity={0.35} />)}
      <rect x={-300} y={floor - 210} width={2520} height={210} fill="#211954" />
      <line x1={-300} y1={floor - 210} x2={2220} y2={floor - 210} stroke="#3E3290" strokeWidth={10} />
      {/* the window */}
      <g clipPath={`url(#${g}c)`}>
        <rect x={win.x} y={win.y} width={win.w} height={win.h} fill={`url(#${g}${sunset ? 's' : 'n'})`} />
        {!sunset && Array.from({length: 7}, (_, i) => <circle key={i} cx={win.x + 40 + ((i * 67) % (win.w - 60))} cy={win.y + 40 + ((i * 53) % (win.h * 0.5))} r={3.5} fill="#FFFFFF" opacity={(1 - morning) * (0.5 + 0.4 * Math.sin(t * 2 + i))} />)}
        {!sunset && <circle cx={win.x + win.w * 0.72} cy={win.y + win.h * 0.24} r={40} fill="#F4F0FF" opacity={(1 - morning) * 0.9} />}
        {sunset && <circle cx={win.x + win.w * 0.6} cy={win.y + win.h * 0.58} r={62} fill="#FFF0C8" opacity={0.85} />}
        {morning > 0 && <rect x={win.x} y={win.y} width={win.w} height={win.h} fill={`url(#${g}m)`} opacity={morning} />}
        {morning > 0 && <circle cx={win.x + win.w * 0.3} cy={win.y + win.h - 70 * morning} r={64} fill="#FFE26A" opacity={morning} />}
        <path d={`M${win.x} ${win.y + win.h} V${win.y + win.h * 0.78} h70 v-40 h60 v50 h50 v-150 l22 -36 l22 36 v140 h60 v-60 h60 v70 h${win.w} V${win.y + win.h} Z`} fill={sunset ? '#6A2848' : '#1A1650'} />
        {!sunset && Array.from({length: 8}, (_, i) => <rect key={i} x={win.x + 20 + i * 48} y={win.y + win.h * 0.86 + (i % 3) * 14} width={12} height={10} fill="#F2D27A" opacity={(1 - morning) * 0.8} />)}
      </g>
      <rect x={win.x} y={win.y} width={win.w} height={win.h} rx={20} fill="none" stroke="#0E0A22" strokeWidth={18} />
      <line x1={win.x + win.w / 2} y1={win.y} x2={win.x + win.w / 2} y2={win.y + win.h} stroke="#0E0A22" strokeWidth={12} />
      <line x1={win.x} y1={win.y + win.h / 2} x2={win.x + win.w} y2={win.y + win.h / 2} stroke="#0E0A22" strokeWidth={12} />
      <rect x={win.x - 24} y={win.y + win.h} width={win.w + 48} height={22} rx={8} fill="#3A2E78" stroke={OUT} strokeWidth={6} />
      {/* light through the window (sunset shaft / morning sweep / faint moonlight) */}
      <path d={`M${win.x} ${win.y + 20} L${win.x + win.w - 10} ${win.y + win.h} L${win.x + 30} ${floor + 30} L${win.x - 650} ${floor + 30} Z`} fill={sunset ? '#FFB070' : morning > 0 ? '#FFF0B0' : '#9FB0FF'} opacity={sunset ? 0.14 : 0.05 + 0.15 * morning} />
      {/* the floor */}
      <rect x={-300} y={floor} width={2520} height={600} fill="#2A1E48" />
      {Array.from({length: 14}, (_, i) => <line key={i} x1={-200 + i * 200} y1={floor} x2={-320 + i * 200} y2={1480} stroke="#1A1232" strokeWidth={4} opacity={0.7} />)}
      <line x1={-300} y1={floor} x2={2220} y2={floor} stroke="#140E2A" strokeWidth={8} />
      {Array.from({length: 12}, (_, i) => (
        <circle key={i} cx={(rand(i * 4 + 1) * 1920 + t * 5) % 1920} cy={(rand(i * 6 + 2) * 760 + Math.sin(t * 0.6 + i) * 18) % 820} r={2 + rand(i) * 3} fill="#FFE2B0" opacity={0.22} />
      ))}
    </g>
  );
};
/** a warm floor lamp + its light pool */
const FloorLamp: React.FC<{t: number; x: number; floor: number}> = ({t, x, floor}) => {
  const fl = 0.92 + 0.08 * Math.sin(t * 7.3) * Math.sin(t * 3.1);
  return (
    <g>
      <ellipse cx={x} cy={floor - 280} rx={260} ry={320} fill="#FFB060" opacity={0.16 * fl} style={{filter: 'blur(30px)'}} />
      <ellipse cx={x} cy={floor + 20} rx={260} ry={40} fill="#FFC070" opacity={0.18 * fl} />
      <line x1={x} y1={floor - 420} x2={x} y2={floor} stroke={OUT} strokeWidth={12} />
      <line x1={x} y1={floor - 420} x2={x} y2={floor} stroke="#C89A4A" strokeWidth={5} />
      <ellipse cx={x} cy={floor + 2} rx={50} ry={11} fill="#C89A4A" stroke={OUT} strokeWidth={6} />
      <path d={`M${x - 70} ${floor - 410} L${x - 46} ${floor - 520} H${x + 46} L${x + 70} ${floor - 410} Z`} fill="#FFE2A0" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    </g>
  );
};
const DeskLamp: React.FC<{x: number; y: number}> = ({x, y}) => (
  <ArtOr name="desk-lamp" x={x + 40} y={y + 10} h={240}>
    <g>
      <circle cx={x + 40} cy={y - 60} r={200} fill="#FFC060" opacity={0.25} style={{filter: 'blur(26px)'}} />
      <path d={`M${x} ${y} L${x + 10} ${y - 150} L${x + 80} ${y - 200}`} fill="none" stroke={OUT} strokeWidth={16} strokeLinecap="round" />
      <path d={`M${x} ${y} L${x + 10} ${y - 150} L${x + 80} ${y - 200}`} fill="none" stroke="#5A4A7A" strokeWidth={8} strokeLinecap="round" />
      <path d={`M${x + 40} ${y - 230} L${x + 140} ${y - 200} L${x + 110} ${y - 150} Z`} fill="#E8A21A" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      <ellipse cx={x} cy={y} rx={40} ry={10} fill="#3A2A5A" stroke={OUT} strokeWidth={6} />
    </g>
  </ArtOr>
);
const BookStack: React.FC<{x: number; y: number}> = ({x, y}) => (
  <ArtOr name="book-stack" x={x} y={y} h={150}>
    <g>
      {[['#8A2E4A', 150, 0], ['#2E5A8A', 130, 34], ['#C8962E', 140, 66], ['#2F7A5A', 110, 96]].map(([c, w, dy], i) => (
        <g key={i}>
          <rect x={x - (w as number) / 2 + (i % 2 ? 8 : -6)} y={y - 34 - (dy as number)} width={w as number} height={32} rx={5} fill={c as string} stroke={OUT} strokeWidth={6} />
          <rect x={x - (w as number) / 2 + (i % 2 ? 8 : -6) + 10} y={y - 26 - (dy as number)} width={(w as number) - 20} height={6} fill="#FFFFFF" opacity={0.3} />
        </g>
      ))}
    </g>
  </ArtOr>
);
const Typewriter: React.FC<{t: number; x: number; y: number; typing: boolean}> = ({t, x, y, typing}) => {
  const jig = typing ? Math.sin(t * 40) * 2 : 0;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-60} y={-110 + jig} width={120} height={70} rx={6} fill="#E6DCC4" stroke={OUT} strokeWidth={5} />
      {[0, 1, 2].map((i) => <line key={i} x1={-44} x2={44 - i * 14} y1={-94 + i * 16 + jig} y2={-94 + i * 16 + jig} stroke="#5A5070" strokeWidth={4} />)}
      <path d="M-110 0 L-90 -50 H90 L110 0 Z" fill="#4A4A5E" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      <rect x={-104} y={-62} width={208} height={18} rx={9} fill="#2A2A3A" stroke={OUT} strokeWidth={5} />
      {Array.from({length: 8}, (_, i) => <circle key={i} cx={-70 + i * 20} cy={-22} r={6} fill="#D8D0E8" stroke={OUT} strokeWidth={2} />)}
    </g>
  );
};

// ─────────────────────────────── S1 · 275.70 · the board, socket 5 lights + the title
export const S1: React.FC<{t: number}> = ({t}) => {
  const fo = flyOut(t, 277.15, 0, 1);
  return (
    <BoardStage t={t} id="c06b1" board={BOARD}>
      <g transform={`translate(${fo.dx} ${fo.dy})`} opacity={fo.o}>
        <Centered t={t} id="c06t1" y={950} size={130} words={[{w: NAME, at: T.title, tone: 'gold'}]} />
      </g>
    </BoardStage>
  );
};

// ─────────────────────────────── S2 · 277.30 · «تقرر تشتري سيارة معينة، بلون معين» — the CAR SHOWROOM (built)
const SWATCH: [Paint, string, number][] = [['white', '#F4F4F8', 1410], ['blue', '#3B6FE0', 1270], ['black', '#26232E', 1130], ['red', '#E8323A', 990]];
const Showroom: React.FC<{t: number; id: string}> = ({t, id}) => {
  const g = uid('c06show', id);
  const win = {x: 760, y: 80, w: 1120, h: 520};
  return (
    <g>
      <defs>
        <linearGradient id={`${g}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#261D5E" /><stop offset="1" stopColor="#151040" /></linearGradient>
        <linearGradient id={`${g}f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A2160" /><stop offset="1" stopColor="#0C0A24" /></linearGradient>
        <linearGradient id={`${g}d`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={DUSK} stopOpacity={0} /><stop offset="1" stopColor={DUSK} stopOpacity={0.45} /></linearGradient>
        <clipPath id={`${g}c`}><rect x={win.x} y={win.y} width={win.w} height={win.h} rx={10} /></clipPath>
      </defs>
      <rect x={-300} y={-300} width={2520} height={1060} fill={`url(#${g}w)`} />
      {/* the glass wall onto the street at dusk */}
      <g clipPath={`url(#${g}c)`}>
        <g transform={`translate(${win.x - 60} ${win.y - 70}) scale(0.66)`}><NightCity t={t} id={`${id}-city`} base={1000} /></g>
        <rect x={win.x} y={win.y} width={win.w} height={win.h} fill={`url(#${g}d)`} />
        <path d={`M${win.x + 120} ${win.y} L${win.x + 300} ${win.y} L${win.x + 80} ${win.y + win.h} L${win.x - 100} ${win.y + win.h} Z`} fill="#FFFFFF" opacity={0.06} />
      </g>
      <rect x={win.x} y={win.y} width={win.w} height={win.h} rx={10} fill="none" stroke="#0E0A22" strokeWidth={16} />
      {[1, 2, 3].map((i) => <line key={i} x1={win.x + (win.w * i) / 4} y1={win.y} x2={win.x + (win.w * i) / 4} y2={win.y + win.h} stroke="#0E0A22" strokeWidth={10} />)}
      {/* ceiling track + spots */}
      <rect x={-300} y={0} width={2520} height={30} fill="#0E0A22" />
      {[1000, 1360].map((x) => <path key={x} d={`M${x - 26} 30 L${x + 26} 30 L${x + 18} 70 L${x - 18} 70 Z`} fill="#3A3270" stroke={OUT} strokeWidth={5} />)}
      {/* the sales desk + plant at the left */}
      <rect x={110} y={600} width={300} height={160} rx={14} fill="#3A2E78" stroke={OUT} strokeWidth={7} />
      <rect x={110} y={600} width={300} height={16} fill="#6A5AC8" opacity={0.7} />
      <rect x={200} y={520} width={120} height={80} rx={8} fill="#0E0A22" stroke={OUT} strokeWidth={6} />
      <rect x={210} y={530} width={100} height={60} rx={4} fill="#3B6FE0" opacity={0.7} />
      <path d="M40 760 L20 660 H120 L100 760 Z" fill="#6A3A8A" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      {[-50, -20, 10, 40].map((a, i) => <path key={i} d={`M70 665 Q${70 + a * 2} ${540 - i * 20} ${70 + a * 3} ${470 + (i % 2) * 40}`} fill="none" stroke="#2F8F5A" strokeWidth={18} strokeLinecap="round" />)}
      {/* glossy floor */}
      <rect x={-300} y={760} width={2520} height={620} fill={`url(#${g}f)`} />
      <line x1={-300} y1={760} x2={2220} y2={760} stroke="#4A3E9A" strokeWidth={6} />
      {Array.from({length: 9}, (_, i) => <line key={i} x1={-100 + i * 280} y1={760} x2={-500 + i * 380} y2={1080} stroke="#3A3080" strokeWidth={3} opacity={0.5} />)}
      <Spotlight x={1000} y={810} top={60} w={520} id={`${id}-sp1`} color="#FFF1C4" />
      <Spotlight x={1360} y={810} top={60} w={520} id={`${id}-sp2`} color="#FFF1C4" />
    </g>
  );
};
export const S2: React.FC<{t: number}> = ({t}) => {
  const rise = ease.out(clamp01((t - T.car) / 0.5));
  const carQ = t >= T.car ? popRef(clamp01(p3(t, T.car))) : {s: 0, o: 0};
  const turn = Math.cos((t - T.car) * 1.1);
  const cycle: Paint = t < T.colour + 0.05 ? 'grey' : t < T.colour + 0.25 ? 'white' : t < T.colour + 0.45 ? 'blue' : 'black';
  const redK = clamp01((t - T.red) / 0.25);
  cueSfx('whoosh', 'c06-car-rise', t >= T.car && t < T.car + 0.3, 1180, {at: T.car, hit: 0.2});
  cueSfx('tick', 'c06-paint1', t >= T.colour + 0.25 && t < T.colour + 0.4, 1180, {at: T.colour + 0.25, hit: 0.02});
  cueSfx('tick', 'c06-paint2', t >= T.colour + 0.45 && t < T.colour + 0.6, 1180, {at: T.colour + 0.45, hit: 0.02});
  const tap = clamp01((t - T.red) / 0.4);
  const cy = lerp(900, 640, rise);
  return (
    <g>
      <Showroom t={t} id="c06show2" />
      <ellipse cx={1180} cy={560} rx={560} ry={330} fill={redK > 0 ? RED : '#FFB070'} opacity={0.1 + 0.12 * redK} style={{filter: 'blur(40px)'}} />
      <HoloRing x={1180} y={800} rx={430} t={t} />
      {/* the reflection on the glossy floor */}
      {t >= T.car && (
        <g transform={`translate(1180 ${960 + (960 - cy) * 0.3}) scale(${carQ.s * 0.95} ${-carQ.s * 0.6})`} opacity={carQ.o * 0.22}>
          <CarImg x={0} y={0} w={600} paint={cycle} to="red" k={redK} shadow={false} />
        </g>
      )}
      {t >= T.car && (
        <g transform={`translate(1180 ${cy}) scale(${carQ.s * (0.92 + 0.08 * Math.abs(turn))} ${carQ.s})`} opacity={carQ.o}>
          <CarImg x={0} y={0} w={600} paint={cycle} to="red" k={redK} />
        </g>
      )}
      <YouPerson t={t} id="c06you2" x={560} y={1010} s={1.35} phoneHand poses={[[0, 'idle'], [T.car + 0.1, 'up'], [T.red + 0.1, 'point']]} />
      {SWATCH.map(([p, col, x], i) => (
        <Pop key={p} t={t} at={T.colour + i * 0.08} x={x} y={300} k={`sw${i}`} sfx={i % 2 ? 'tick' : 'pop'}>
          <circle cx={x} cy={300} r={46} fill={col} stroke={OUT} strokeWidth={7} />
          <circle cx={x - 12} cy={286} r={10} fill="#FFFFFF" opacity={0.45} />
        </Pop>
      ))}
      {t >= T.red && (
        <g>
          <circle cx={990} cy={300} r={60 + 6 * Math.sin(t * 4)} fill="none" stroke={GOLD} strokeWidth={9} opacity={tap} />
          <Sparkle x={1032} y={256} r={22 * tap} o={tap} color="#FFF4C8" />
        </g>
      )}
      <RevealRing t={t} at={T.red} x={1180} y={640} r={330} color={GOLD} boom={false} />
      {redK > 0 && <Sparkle x={1330} y={560} r={30 * redK * (0.7 + 0.3 * Math.sin(t * 6))} o={redK} color="#FFFFFF" />}
    </g>
  );
};

// ─────────────────────────────── THE STREET (built: S3 · S13 · S14/15 inside the lens · S18) — world = the frame
const ROAD = {top: 748, bot: 918};
const CAR_W = 380;
const CAR_Y = 880 - (CAR_W / CAR_AR) / 2 + 6; // car centre (wheels on the near lane)
const QX = [700, 1050, 1390]; // the queue at the light (lead at the left)
const YOU_P = {x: 1660, y: 1250, s: 1.4};
const YOU_HEAD = {x: YOU_P.x, y: YOU_P.y - 330 * YOU_P.s, r: 78 * YOU_P.s};
const LIGHT = {x: 520, y: 745};
type StreetCar = {x: number; paint: Paint; to?: Paint; k?: number; o?: number};
const TrafficLight: React.FC<{red: number}> = ({red}) => (
  <g>
    {red > 0 && <circle cx={LIGHT.x} cy={355} r={80} fill="#FF3040" opacity={0.35 * red} style={{filter: 'blur(20px)'}} />}
    {red < 1 && <circle cx={LIGHT.x} cy={465} r={80} fill="#2BD17E" opacity={0.35 * (1 - red)} style={{filter: 'blur(20px)'}} />}
    <ArtOr name="traffic-light" x={LIGHT.x} y={LIGHT.y} h={420}>
      <g>
        <rect x={LIGHT.x - 9} y={500} width={18} height={LIGHT.y - 500} fill="#2A2650" stroke={OUT} strokeWidth={5} />
        <rect x={LIGHT.x - 44} y={310} width={88} height={200} rx={16} fill="#1A1830" stroke={OUT} strokeWidth={7} />
        <circle cx={LIGHT.x} cy={355} r={24} fill={red > 0.5 ? '#FF3040' : '#4A1A22'} stroke={OUT} strokeWidth={4} />
        <circle cx={LIGHT.x} cy={410} r={24} fill="#4A3A1A" stroke={OUT} strokeWidth={4} />
        <circle cx={LIGHT.x} cy={465} r={24} fill={red > 0.5 ? '#1A3A2A' : '#2BD17E'} stroke={OUT} strokeWidth={4} />
      </g>
    </ArtOr>
  </g>
);
const StreetLamp: React.FC<{t: number; x: number}> = ({t, x}) => (
  <g>
    <ellipse cx={x + 40} cy={ROAD.top + 10} rx={200} ry={40} fill="#FFC070" opacity={0.2} />
    <ellipse cx={x + 40} cy={430} rx={120} ry={140} fill="#FFC070" opacity={0.13 + 0.02 * Math.sin(t * 5 + phaseOf(String(x)))} style={{filter: 'blur(20px)'}} />
    <path d={`M${x} ${ROAD.top} V400 Q${x} 370 ${x + 40} 370`} fill="none" stroke={OUT} strokeWidth={14} />
    <path d={`M${x} ${ROAD.top} V400 Q${x} 370 ${x + 40} 370`} fill="none" stroke="#3A3470" strokeWidth={6} />
    <path d={`M${x + 18} 366 H${x + 66} L${x + 58} 386 H${x + 26} Z`} fill="#FFE2A0" stroke={OUT} strokeWidth={5} />
  </g>
);
const Street: React.FC<{
  t: number; id: string; cars: StreetCar[]; red?: number; grey?: number; you?: boolean; youRim?: string; youPose?: 'idle' | 'think' | 'point'; glance?: number;
  bus?: boolean; cafe?: boolean; children?: React.ReactNode; front?: React.ReactNode;
}> = ({t, id, cars, red = 1, grey = 0, you = true, youRim, youPose = 'idle', glance = 0, bus, cafe, children, front}) => {
  const g = uid('c06st', id);
  return (
    <g>
      <defs>
        <linearGradient id={`${g}d`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={DUSK} stopOpacity={0} /><stop offset="1" stopColor={DUSK} stopOpacity={0.42} /></linearGradient>
      </defs>
      <g style={grey > 0 ? {filter: `grayscale(${grey}) brightness(${1 - 0.12 * grey})`} : undefined}>
        {/* the city at dusk */}
        <g transform="translate(0 -250)"><NightCity t={t} id={`${g}-city`} base={960} /></g>
        <rect x={0} y={120} width={1920} height={630} fill={`url(#${g}d)`} />
        {/* billboard over the street */}
        <g>
          {[1220, 1470].map((x) => <rect key={x} x={x} y={300} width={16} height={230} fill="#2A2650" stroke={OUT} strokeWidth={5} />)}
          <rect x={1120} y={150} width={460} height={160} rx={14} fill="#1E1838" stroke={OUT} strokeWidth={8} />
          <rect x={1134} y={164} width={432} height={132} rx={8} fill="#2E3A8A" />
          <path d="M1150 290 L1250 200 L1310 250 L1380 180 L1550 290 Z" fill="#3E4CA8" opacity={0.8} />
          <circle cx={1500} cy={200} r={24} fill="#57D9FA" opacity={0.5} />
        </g>
        {/* the back pavement + a lit shop */}
        <rect x={-300} y={700} width={2520} height={ROAD.top - 700} fill="#2C2858" />
        <g>
          <rect x={720} y={500} width={360} height={200} rx={6} fill="#3A2A6A" stroke={OUT} strokeWidth={7} />
          <rect x={740} y={540} width={200} height={150} rx={4} fill="#FFD27A" opacity={0.85} />
          <rect x={960} y={560} width={100} height={140} rx={4} fill="#5A3A2A" stroke={OUT} strokeWidth={5} />
          <path d="M710 540 H1090 L1070 500 H730 Z" fill="#C8463A" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={735 + i * 72} y={502} width={36} height={36} fill="#F4E8D0" opacity={0.85} />)}
          <rect x={780} y={430} width={260} height={66} rx={12} fill="#1E1838" stroke={OUT} strokeWidth={6} />
          <rect x={790} y={440} width={240} height={46} rx={8} fill="#57D9FA" opacity={0.35} />
        </g>
        <StreetLamp t={t} x={180} />
        <StreetLamp t={t} x={1280} />
        {/* the road */}
        <rect x={-300} y={ROAD.top} width={2520} height={ROAD.bot - ROAD.top} fill="#211E3E" />
        <line x1={-300} y1={ROAD.top} x2={2220} y2={ROAD.top} stroke="#4A4488" strokeWidth={6} />
        {Array.from({length: 12}, (_, i) => <rect key={i} x={560 + i * 160} y={828} width={80} height={8} rx={4} fill="#E8E0C8" opacity={0.5} />)}
        {/* crosswalk + stop line */}
        {Array.from({length: 6}, (_, i) => <path key={i} d={`M${330 - i * 6} ${ROAD.top + 10 + i * 27} H${470 - i * 6} L${462 - i * 6} ${ROAD.top + 26 + i * 27} H${322 - i * 6} Z`} fill="#E8E0C8" opacity={0.75} />)}
        <rect x={498} y={ROAD.top + 6} width={10} height={ROAD.bot - ROAD.top - 12} fill="#E8E0C8" opacity={0.7} />
        <TrafficLight red={red} />
        {/* a bus waiting in the far lane (S18) */}
        {bus && (
          <g transform="translate(1180 600)">
            <rect x={0} y={0} width={620} height={190} rx={26} fill="#2F7AC8" stroke={OUT} strokeWidth={8} />
            <rect x={0} y={120} width={620} height={18} fill="#1E5A9A" />
            {Array.from({length: 5}, (_, i) => <rect key={i} x={30 + i * 116} y={24} width={92} height={70} rx={10} fill="#A8E0FF" stroke={OUT} strokeWidth={5} />)}
          </g>
        )}
        {/* the blue car driving off past the crossing */}
        <CarImg x={170} y={CAR_Y} w={CAR_W * 0.95} paint="blue" />
        {children}
      </g>
      {/* the red-car queue (each car can be repainted / desaturated by its own paint) */}
      {[...cars].reverse().map((c, ri) => (c.o ?? 1) > 0 ? <g key={ri} opacity={c.o ?? 1}><CarImg x={c.x} y={CAR_Y} w={CAR_W} paint={c.paint} to={c.to} k={c.k} /></g> : null)}
      <g style={grey > 0 ? {filter: `grayscale(${grey}) brightness(${1 - 0.12 * grey})`} : undefined}>
        {/* the front pavement */}
        <rect x={-300} y={ROAD.bot} width={2520} height={400} fill="#2E2A5C" />
        <line x1={-300} y1={ROAD.bot} x2={2220} y2={ROAD.bot} stroke="#5A54A0" strokeWidth={8} />
        {cafe && (
          <g>
            <ellipse cx={1180} cy={1062} rx={120} ry={14} fill="#000" opacity={0.3} />
            <rect x={1172} y={990} width={16} height={72} fill="#2A2650" stroke={OUT} strokeWidth={4} />
            <ellipse cx={1180} cy={990} rx={110} ry={20} fill="#6A4A8A" stroke={OUT} strokeWidth={6} />
            <path d="M1150 984 L1156 930 H1204 L1210 984 Z" fill="#F4E8D0" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <rect x={1150} y={946} width={60} height={14} fill="#8A4A2A" />
          </g>
        )}
        {front}
        {you && (
          <YouPerson t={t} id={`${g}-you`} x={YOU_P.x} y={YOU_P.y} s={YOU_P.s} flip rim={youRim} pose={youPose} glance={glance} />
        )}
      </g>
    </g>
  );
};
/** a car rolling in from the right to its place in the queue (decelerating) */
const rollIn = (t: number, at: number, x: number) => moveTo(t, at, 2250, x, 0, ease.out);

// ─────────────────────────────── the city from above (S3 colour, S15 grey with the red cars popping)
const CX = [240, 720, 1200, 1680], CY = [180, 560, 940];
const CROSS = CX.flatMap((x) => CY.map((y) => [x, y] as [number, number])).sort((a, b) => Math.hypot(a[0] - 960, a[1] - 560) - Math.hypot(b[0] - 960, b[1] - 560));
const TopCar: React.FC<{x: number; y: number; rot: number; col: string; s?: number}> = ({x, y, rot, col, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-38} y={-66} width={76} height={132} rx={24} fill={col} stroke={OUT} strokeWidth={6} />
    <rect x={-27} y={-40} width={54} height={30} rx={6} fill="#2A2040" />
    <rect x={-27} y={22} width={54} height={20} rx={6} fill="#2A2040" />
    <rect x={-22} y={-8} width={44} height={26} rx={6} fill="#FFFFFF" opacity={0.25} />
  </g>
);
const OTHER = ['#3B6FE0', '#E8E8F0', '#FFC928', '#2BD17E', '#26232E', '#B27CFF'];
const CityTop: React.FC<{t: number; grey?: number; litAt: (i: number) => number; ringSfx?: (i: number) => string | null}> = ({t, grey = 0, litAt, ringSfx}) => (
  <g>
    <g style={grey > 0 ? {filter: `grayscale(${grey}) brightness(${1 - 0.1 * grey})`} : undefined}>
      <rect x={-300} y={-300} width={2520} height={1680} fill="#2E2650" />
      {[-1, 0, 1, 2, 3].flatMap((i) => [-1, 0, 1, 2].map((j) => {
        const x0 = (i < 0 ? -300 : CX[i]) + 70, x1 = (i + 1 < CX.length ? CX[i + 1] : 2220) - 70;
        const y0 = (j < 0 ? -300 : CY[j]) + 70, y1 = (j + 1 < CY.length ? CY[j + 1] : 1380) - 70;
        const k = i * 7 + j * 3 + 20;
        return (
          <g key={`${i}-${j}`}>
            <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={18} fill={rand(k) > 0.5 ? '#4A2E6E' : '#3E3478'} stroke={OUT} strokeWidth={6} />
            <rect x={x0 + 16} y={y0 + 16} width={x1 - x0 - 32} height={14} rx={7} fill="#FFFFFF" opacity={0.08} />
            {Array.from({length: 8}, (_, n) => (
              <rect key={n} x={x0 + 24 + rand(k * 11 + n) * Math.max(10, x1 - x0 - 70)} y={y0 + 24 + rand(k * 13 + n) * Math.max(10, y1 - y0 - 60)} width={28} height={20} rx={4} fill="#FFC46A" opacity={0.5 + 0.4 * Math.sin(t * 2 + n + k)} />
            ))}
          </g>
        );
      }))}
      {CX.map((x) => <line key={x} x1={x} y1={-300} x2={x} y2={1380} stroke="#FFE9B0" strokeWidth={4} strokeDasharray="30 30" opacity={0.35} />)}
      {CY.map((y) => <line key={y} x1={-300} y1={y} x2={2220} y2={y} stroke="#FFE9B0" strokeWidth={4} strokeDasharray="30 30" opacity={0.35} />)}
      <rect x={-300} y={-300} width={2520} height={1680} fill={DUSK} opacity={0.1} />
      {/* other cars on the roads (they stay as they are) */}
      {Array.from({length: 14}, (_, i) => {
        const vert = i % 2 === 0;
        const x = vert ? CX[i % 4] + 24 : 120 + rand(i * 5) * 1700;
        const y = vert ? 80 + rand(i * 7) * 900 : CY[i % 3] - 24;
        const d = Math.min(...CROSS.map(([cx, cy]) => Math.hypot(cx - x, cy - y)));
        if (d < 150) return null;
        return <TopCar key={i} x={x} y={y} rot={vert ? 0 : 90} col={OTHER[i % OTHER.length]} s={0.8} />;
      })}
      {/* the red cars, grey under the filter */}
      {CROSS.map(([x, y], i) => <TopCar key={i} x={x - 22} y={y - 22} rot={(i * 37) % 2 ? 90 : 0} col={RED} s={1.3} />)}
    </g>
    {CROSS.map(([x, y], i) => {
      const at = litAt(i);
      const k = clamp01((t - at) / 0.25);
      if (k <= 0 || grey <= 0) return k > 0 ? <GoldRing key={i} t={t} at={at} x={x - 22} y={y - 22} r={110} k={`cityC${i}`} sfx={ringSfx ? ringSfx(i) : null} /> : null;
      const q = popRef(clamp01((t - at) / 0.3));
      return (
        <g key={i}>
          <circle cx={x - 22} cy={y - 22} r={120} fill={RED} opacity={0.55 * k} style={{filter: 'blur(18px)'}} />
          <g transform={`translate(${x - 22} ${y - 22}) scale(${q.s}) translate(${22 - x} ${22 - y})`} opacity={q.o}>
            <TopCar x={x - 22} y={y - 22} rot={(i * 37) % 2 ? 90 : 0} col={RED} s={1.3} />
          </g>
          <GoldRing t={t} at={at} x={x - 22} y={y - 22} r={130} k={`cityG${i}`} sfx={ringSfx ? ringSfx(i) : null} />
        </g>
      );
    })}
  </g>
);

// S3 · 280.70 · «وفجأة تلقاها عند كل إشارة… كأن البلد كلها اشترتها نفس الأسبوع»
export const S3: React.FC<{t: number}> = ({t}) => {
  const arrive = [T.find - 0.9, T.signal - 0.45, T.signal - 0.3];
  const cars: StreetCar[] = QX.map((x, i) => ({x: rollIn(t, arrive[i], x), paint: 'red', o: t >= arrive[i] ? 1 : 0}));
  QX.forEach((_, i) => cueSfx(i === 0 ? 'whoosh' : 'swish', `c06-q${i}`, t >= arrive[i] && t < arrive[i] + 0.3, 1800, {at: arrive[i], hit: 0.2}));
  const red = clamp01((t - T.signal) / 0.12);
  cueSfx('click', 'c06-redlight', t >= T.signal && t < T.signal + 0.2, LIGHT.x, {at: T.signal, hit: 0.02});
  // the camera rises over the city
  const k = ease.inOut(clamp01((t - T.country) / 1.2));
  const cityO = clamp01((t - T.country - 0.25) / 0.5);
  const cityS = lerp(1.5, 1.0, ease.out(clamp01((t - T.country - 0.2) / 1.0)));
  const glint = (i: number) => T.country + 0.3 + 1.2 * Math.pow(i / 8, 0.6);
  cueSfx('whoosh', 'c06-rise', t >= T.country && t < T.country + 0.3, 960, {at: T.country, hit: 0.25});
  return (
    <g>
      {cityO > 0 && (
        <g opacity={cityO} transform={camT(960, 560, cityS)}>
          <CityTop t={t} litAt={(i) => (i < 9 ? glint(i) : 1e9)} ringSfx={(i) => (i % 2 ? 'tick' : 'ding')} />
        </g>
      )}
      {cityO < 1 && (
        <g opacity={1 - clamp01((k - 0.35) / 0.45)} transform={`translate(0 ${520 * k * k}) translate(960 1080) scale(${1 - 0.38 * k}) translate(-960 -1080)`}>
          <Street t={t} id="c06st3" cars={cars} red={red} glance={clamp01((t - T.find) / 0.3)} />
          {QX.map((x, i) => <GoldRing key={i} t={t} at={i === 0 ? T.find : arrive[i] + 0.85} x={x} y={CAR_Y} r={170} k={`q${i}`} sfx={i === 0 ? 'sparkle' : 'tick'} />)}
        </g>
      )}
      <NPill text="نفس الأسبوع" x={1420} y={140} size={48} kind="white" id="c06wk" p={p3(t, T.week)} />
      {t >= T.week - 0.05 && Array.from({length: 7}, (_, i) => {
        const x = 1672 - i * 84, at = T.week + 0.12 + i * 0.07;
        const q = popRef(clamp01(p3(t, T.week + i * 0.03)));
        const tick = clamp01((t - at) / 0.15);
        return (
          <g key={i} transform={`translate(${x} 240) scale(${q.s})`} opacity={q.o}>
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
const WIN4: Win = {x: 900, y: 110, w: 400, h: 430};
const TV = {x: 1420, y: 610, s: 340};
const LivingRoom: React.FC<{t: number; id: string}> = ({t, id}) => {
  const morning = ease.inOut(clamp01((t - T.tomorrow) / 0.6));
  const tvOn = clamp01((t - T.series) / 0.2);
  return (
    <g>
      <NightRoom t={t} id={id} win={WIN4} morning={morning} />
      <rect x={-300} y={-300} width={2520} height={1680} fill="#0A0630" opacity={0.22 * (1 - morning)} />
      <FloorLamp t={t} x={260} floor={880} />
      {/* framed picture */}
      <rect x={1520} y={190} width={200} height={150} rx={8} fill="#2A4A6A" stroke="#C9963C" strokeWidth={10} />
      <path d="M1530 330 L1590 260 L1630 300 L1670 240 L1710 330 Z" fill="#4FA8A0" />
      {/* the TV on its low stand */}
      <rect x={TV.x - 170} y={790} width={340} height={90} rx={10} fill="#3A2A6A" stroke={OUT} strokeWidth={7} />
      <rect x={TV.x - 150} y={810} width={130} height={50} rx={6} fill="#2A1E50" stroke={OUT} strokeWidth={4} />
      <rect x={TV.x + 20} y={810} width={130} height={50} rx={6} fill="#2A1E50" stroke={OUT} strokeWidth={4} />
      <g transform={`translate(${TV.x} ${TV.y})`}>
        {tvOn > 0 && <circle r={230} fill="#7FD8FF" opacity={0.22 * tvOn} style={{filter: 'blur(30px)'}} />}
        <ArtIcon name="retro-tv" s={TV.s} />
        {tvOn > 0 && (
          <g transform="translate(-17 17)" opacity={tvOn}>
            <rect x={-111} y={-78} width={222} height={155} rx={20} fill="#1A3A6A" />
            <g transform="scale(0.6)"><WordChip x={0} y={0} size={48} /></g>
          </g>
        )}
      </g>
    </g>
  );
};
// S4 · 285.35 · «أو تتعلم كلمة جديدة اليوم، وبكرة تسمعها في مسلسل وفي مقطع وعلى لسان خويك»
export const S4: React.FC<{t: number}> = ({t}) => {
  const phoneOn = clamp01((t - T.clip) / 0.2);
  cueSfx('swish', 'c06-morning', t >= T.tomorrow && t < T.tomorrow + 0.3, WIN4.x, {at: T.tomorrow, hit: 0.2});
  cueSfx('click', 'c06-tv', t >= T.series && t < T.series + 0.2, TV.x, {at: T.series, hit: 0.02});
  cueSfx('sparkle', 'c06-chip', t >= T.word && t < T.word + 0.3, SOFA.x, {at: T.word, hit: 0.125});
  const [cx, cy] = move(t, T.word, [SOFA.x + 120, 720], [SOFA.x + 60, 300], 0.6, ease.out);
  const q = t >= T.word ? popRef(clamp01(p3(t, T.word))) : {s: 0, o: 0};
  const fx = moveTo(t, T.friend - 0.35, 2200, 1790, 0.5, ease.out);
  return (
    <g>
      <LivingRoom t={t} id="c06room4" />
      <YouPerson t={t} id="c06you4" x={SOFA.x} y={SOFA.y} s={SOFA.s} sit="sofa" prop="book" poses={[[0, 'hold'], [T.series + 0.1, 'shock'], [T.series + 1.0, 'hold']]}
        glance={t < T.series ? 0 : clamp01((t - T.series) / 0.25) * (1 - clamp01((t - T.clip) / 0.25))} />
      {/* the phone on the sofa */}
      <g transform={`translate(${SOFA.x + 290} 905) rotate(-8)`}>
        <rect x={-46} y={-26} width={92} height={52} rx={12} fill="#0E0A1E" stroke={OUT} strokeWidth={6} />
        {phoneOn > 0 && <g opacity={phoneOn}><rect x={-38} y={-19} width={76} height={38} rx={8} fill="#57D9FA" /><circle r={120} fill="#57D9FA" opacity={0.12} /></g>}
      </g>
      {t >= T.word && (
        <g transform={`translate(${cx} ${cy + Math.sin(t * 2.2) * 6}) scale(${q.s})`} opacity={q.o}>
          <WordChip x={0} y={0} size={52} />
        </g>
      )}
      <Pop t={t} at={T.clip + 0.05} x={SOFA.x + 300} y={770} k="phonechip" sfx="ping">
        <g transform={`translate(${SOFA.x + 300} 770) scale(0.8)`}><WordChip x={0} y={0} size={48} /></g>
      </Pop>
      {t >= T.friend - 0.35 && <StoryPerson x={fx} y={1070} s={1.2} role="man" hat="ghutra" outfit="thobe" rim={CYANRIM} t={t} id="c06friend" pose="talk" flip />}
      <Bubble t={t} at={T.friend + 0.15} lines={[' ']} x={1560} y={300} tx={1720} ty={520} size={64}
        icon={<g transform="scale(0.8)"><WordChip x={0} y={0} size={48} glow={0.5} /></g>} />
    </g>
  );
};

// S5 · 290.90 · «وتقول: سبحان الله، صدفة؟» — close on you, the chip + a red car orbit your head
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
      <g transform={`translate(960 600) scale(${lerp(1.0, 1.06, k)}) translate(-900 -600)`}>
        <NightRoom t={t} id="c06room5" win={{x: 1250, y: 60, w: 420, h: 440}} morning={1} />
        <rect x={-300} y={-300} width={2520} height={1680} fill="#0A0630" opacity={0.5} />
        <ellipse cx={-80} cy={540} rx={700} ry={620} fill="#57D9FA" opacity={0.2} style={{filter: 'blur(40px)'}} />
        <ellipse cx={1800} cy={600} rx={500} ry={560} fill="#FFB060" opacity={0.14} style={{filter: 'blur(40px)'}} />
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

// ─────────────────────────────── S6 · 293.35 · «لا. هذي ظاهرة لها اسم، وانتبه للاسم الغريب: بادر-ماينهوف»
export const S6: React.FC<{t: number}> = ({t}) => {
  const markK = t >= T.no ? pressIn((t - T.no) / 0.165) : {s: 1, o: 0};
  cueSfx('thump', 'c06-no', t >= T.no && t < T.no + 0.2, 1060, {at: T.no, hit: 0.05});
  const bubOut = clamp01((t - T.named) / 0.25);
  const wob = t >= T.weird && t < T.name - 0.15 ? Math.sin((t - T.weird) * 16) * 5 * Math.exp(-(t - T.weird) * 0.9) : 0;
  const flipU = clamp01((t - (T.name - 0.16)) / 0.16);
  const tileSX = Math.cos((flipU * Math.PI) / 2);
  cueSfx('swish', 'c06-flip', t >= T.name - 0.16 && t < T.name + 0.1, 1160, {at: T.name - 0.16, hit: 0.1});
  return (
    <g>
      <NightSky t={t} id="c06sky6" />
      <Rays t={t} id="c06rays6" x={1160} y={500} tone="violet" />
      {bubOut < 1 && (
        <g transform={`translate(1100 470) scale(${1 - 0.7 * ease.in(bubOut)}) translate(-1100 -470)`} opacity={1 - bubOut}>
          <g transform="translate(1100 470) scale(1.8) translate(-1100 -470)">
            <Bubble t={t} at={T.s6 - 1.0} lines={['صدفة؟']} x={1100} y={470} tx={960} ty={600} size={72} />
          </g>
          {markK.o > 0 && (
            <g transform={`translate(1100 470) scale(${markK.s})`} opacity={markK.o}>
              <Mark kind="cross" x={0} y={0} r={130} />
            </g>
          )}
        </g>
      )}
      {t >= T.named && flipU < 1 && (
        <g transform={`translate(1160 470) rotate(${wob}) scale(${tileSX} 1) translate(-1160 -470)`}>
          <MysteryTile t={t} at={T.named} x={1160} y={470} w={560} h={300} id="c06tile" />
        </g>
      )}
      <RevealRing t={t} at={T.name} x={1160} y={470} r={420} color={GOLD} />
      <Centered t={t} id="c06name6" y={470} size={140} cx={1160} words={[{w: NAME, at: T.name, tone: 'gold'}]} />
      {t >= T.name && [0, 1, 2].map((i) => {
        const u = clamp01((t - T.name - 0.1 - i * 0.12) / 0.5);
        return <Sparkle key={i} x={1160 + (i - 1) * 90} y={370 - 40 * u} r={26 * Math.sin(Math.PI * u)} o={Math.sin(Math.PI * u)} color="#FFF4C8" />;
      })}
    </g>
  );
};

// ─────────────────────────────── S7 · 298.30 · «سنة 1994 واحد اسمه تيري مولين أرسل رسالة لجريدة أمريكية»
const DESK = {x: 820, y: 820};
const WIN7: Win = {x: 980, y: 100, w: 420, h: 440};
const Terry: React.FC<{t: number; x: number; y: number; s: number; pose?: 'idle' | 'talk' | 'shock' | 'hold' | 'think' | 'point'; flip?: boolean; prop?: 'pen' | 'none' | 'document'}> = ({t, x, y, s, pose = 'idle', flip, prop = 'pen'}) => (
  <StoryPerson x={x} y={y} s={s} role="man" outfit="shirt" glasses prop={prop} rim={GOLD} t={t} id="c06terry" pose={pose} flip={flip} />
);
const CorkBoard: React.FC = () => (
  <g>
    <rect x={180} y={190} width={300} height={220} rx={10} fill="#A8743A" stroke={OUT} strokeWidth={8} />
    <rect x={196} y={206} width={268} height={188} rx={4} fill="#C8925A" />
    {[[230, 230, '#E6DCC4', -6], [330, 250, '#FFD27A', 5], [250, 320, '#7FD8FF', 4], [370, 330, '#E6DCC4', -4]].map(([x, y, c, r], i) => (
      <g key={i} transform={`rotate(${r} ${x} ${y})`}>
        <rect x={x as number} y={y as number} width={80} height={60} fill={c as string} stroke={OUT} strokeWidth={3} />
        <circle cx={(x as number) + 40} cy={(y as number) + 6} r={6} fill={RED} />
      </g>
    ))}
  </g>
);
const Study: React.FC<{t: number; id: string}> = ({t, id}) => (
  <g>
    <NightRoom t={t} id={id} win={WIN7} sky="sunset" />
    <CorkBoard />
  </g>
);
export const S7: React.FC<{t: number}> = ({t}) => {
  const tq = t >= T.terry ? popRef(clamp01(p3(t, T.terry))) : {s: 0, o: 0};
  cueSfx('pop', 'c06-terry', t >= T.terry && t < T.terry + 0.3, DESK.x, {at: T.terry, hit: 0.125});
  const typing = t >= T.terry + 0.2 && t < T.letter;
  const envQ = clamp01((t - T.letter) / 0.3);
  const [ex, ey] = move(t, T.paper, [DESK.x + 230, DESK.y - 50], [1450, 600], 0.6, ease.inOut);
  const flying = t >= T.paper;
  const landed = t >= T.paper + 0.6;
  cueSfx('whoosh', 'c06-envfly', t >= T.paper && t < T.paper + 0.3, 1200, {at: T.paper, hit: 0.25});
  cueSfx('pop', 'c06-wax', t >= T.letter + 0.2 && t < T.letter + 0.45, DESK.x + 230, {at: T.letter + 0.2, hit: 0.1});
  cueSfx('typing', 'c06-type', typing, DESK.x, {at: T.terry + 0.2, hit: 0.02});
  const pageQ = popRef(clamp01(p3(t, T.paper + 0.25)));
  return (
    <g>
      <Study t={t} id="c06study7" />
      <YearBadge t={t} at={T.year} year={1994} from={2026} x={1560} y={220} id="c06yr" size={120} />
      <DeskLamp x={DESK.x - 300} y={DESK.y - 20} />
      {tq.o > 0 && (
        <g transform={`translate(${DESK.x} ${DESK.y + 150}) scale(${tq.s}) translate(${-DESK.x} ${-DESK.y - 150})`} opacity={tq.o}>
          <Terry t={t} x={DESK.x} y={DESK.y + 150} s={1.15} pose={typing ? 'hold' : t >= T.paper ? 'point' : 'idle'} prop="none" />
        </g>
      )}
      <StoryTable x={DESK.x} y={DESK.y} w={700} />
      <BookStack x={DESK.x - 190} y={DESK.y - 10} />
      <Typewriter t={t} x={DESK.x + 20} y={DESK.y - 8} typing={typing} />
      {pageQ.o > 0 && (
        <g transform={`translate(1450 600) scale(${pageQ.s}) translate(-1450 -600)`} opacity={pageQ.o}>
          <FrontPage x={1450} y={600} w={340} rot={4} />
        </g>
      )}
      {envQ > 0 && !landed && (
        <g transform={`translate(${ex} ${ey}) scale(${popRef(envQ).s * (flying ? lerp(1, 0.7, ease.inOut(clamp01((t - T.paper) / 0.6))) : 1)}) rotate(${flying ? -20 * Math.sin(Math.PI * clamp01((t - T.paper) / 0.6)) : 0})`} opacity={popRef(envQ).o}>
          <Envelope x={0} y={0} w={220} seal={clamp01((t - T.letter - 0.2) / 0.3)} />
        </g>
      )}
      {landed && <RevealRing t={t} at={T.paper + 0.6} x={1450} y={600} r={220} color={GOLD} boom={false} />}
      <NPill text="تيري مولين" x={DESK.x} y={DESK.y + 110} size={52} kind="white" id="c06terryp" p={p3(t, T.terryName)} />
      <NPill text="جريدة أمريكية" x={1450} y={900} size={52} kind="white" id="c06paperp" p={p3(t, T.paper + 0.25)} />
    </g>
  );
};

// ─────────────────────────────── S8 · 304.20 · the letter, close (lamp-lit page on the dark desk)
const PAGE = {x: 260, y: 90, w: 1400, h: 900};
const LetterPage: React.FC<{t: number}> = ({t}) => {
  const lines = [210, 320, 430, 540, 650, 760, 870];
  const mid = 3;
  const inkK = clamp01((t - T.inked) / 0.8);
  const ulK = ease.out(clamp01((t - T.inked - 0.8) / 0.35));
  const hlK = ease.out(clamp01((t - T.group + 0.1) / 0.3));
  const nameW = textWidth(NAME, 96);
  cueSfx('scribble', 'c06-ink', t >= T.inked && t < T.inked + 0.3, 960, {at: T.inked, hit: 0.05});
  const R = PAGE.x + PAGE.w - 110;
  return (
    <g>
      <rect x={PAGE.x + 16} y={PAGE.y + 20} width={PAGE.w} height={PAGE.h} rx={10} fill="#000" opacity={0.45} />
      <rect x={PAGE.x} y={PAGE.y} width={PAGE.w} height={PAGE.h} rx={10} fill="#E2D3B0" stroke={OUT} strokeWidth={8} />
      <rect x={PAGE.x + 20} y={PAGE.y + 20} width={PAGE.w - 40} height={PAGE.h - 40} rx={6} fill="none" stroke="#C8B48A" strokeWidth={4} />
      {/* the highlighted line (the German group) — the line above the word */}
      <rect x={R - 880 * hlK} y={lines[mid - 1] - 6} width={880 * hlK} height={56} rx={10} fill="#FFD25A" opacity={0.7} />
      {lines.map((y, i) => {
        if (i === mid) return null;
        const at = i < 2 ? T.s8 - 1.2 + i * 0.3 : T.s8 + (i - 2) * 0.35;
        const k = clamp01((t - at) / 0.7);
        const w = i === 6 ? 800 : 1180;
        let d = `M${R} ${y + 22}`;
        for (let j = 0; j < 22; j++) d += ` q${-14} ${-28 - (j % 3) * 8} ${-30} 0 t${-(w / 22 - 30)} 0`;
        return <path key={i} d={d} fill="none" stroke="#3A2E5A" strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 1`} opacity={0.75} />;
      })}
      <defs><clipPath id="c06inkclip"><rect x={960 + nameW / 2 + 20 - (nameW + 40) * inkK} y={lines[mid] - 70} width={(nameW + 40) * inkK} height={170} /></clipPath></defs>
      <text x={960} y={lines[mid] + 20} fontSize={96} fontWeight={800} fontFamily={FONT} textAnchor="middle" dominantBaseline="central" fill="#1E1638" clipPath="url(#c06inkclip)">{NAME}</text>
      <defs><radialGradient id="c06pagelit" cx="0.15" cy="0.05" r="1.1"><stop offset="0" stopColor="#FFB060" stopOpacity={0.12} /><stop offset="0.6" stopColor="#2A1E5A" stopOpacity={0.18} /><stop offset="1" stopColor="#140E34" stopOpacity={0.5} /></radialGradient></defs>
      <rect x={PAGE.x} y={PAGE.y} width={PAGE.w} height={PAGE.h} rx={10} fill="url(#c06pagelit)" />
      {ulK > 0 && <rect x={960 + nameW / 2 - nameW * ulK} y={lines[mid] + 86} width={nameW * ulK} height={12} rx={6} fill={GOLD} stroke={OUT} strokeWidth={3} />}
    </g>
  );
};
export const S8: React.FC<{t: number}> = ({t}) => {
  const push = ease.inOut(clamp01((t - T.s8) / 5.2));
  const inkGlow = clamp01((t - T.inked) / 0.4);
  return (
    <g>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#1A1238" />
      {Array.from({length: 10}, (_, i) => <line key={i} x1={-200} y1={i * 130} x2={2120} y2={i * 130 + 60} stroke="#241A4A" strokeWidth={30} />)}
      <circle cx={260} cy={120} r={520} fill="#FFC060" opacity={0.22} style={{filter: 'blur(40px)'}} />
      <g transform={`translate(960 540) scale(${1 + 0.05 * push}) rotate(${-1.5 + push}) translate(-960 -540)`}>
        <LetterPage t={t} />
        {inkGlow > 0 && <ellipse cx={960} cy={560} rx={420} ry={90} fill={GOLD} opacity={0.12 * inkGlow} style={{filter: 'blur(24px)'}} />}
      </g>
      <NPill text="جماعة ألمانية" x={1300} y={300} size={52} kind="grey" id="c06grp" p={p3(t, T.group)} />
      <NPill text="مرة وحدة" x={1320} y={790} size={52} kind="gold" id="c06once" p={p3(t, T.once)} />
    </g>
  );
};

// ─────────────────────────────── S9 · 309.40 · «وبعدها صار يلاقي الاسم في كل مكان» — Terry's study, the word everywhere
const ShelfTV: React.FC<{x: number; y: number; on: number}> = ({x, y, on}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-200} y={-130} width={400} height={260} rx={26} fill="#2A2050" stroke={OUT} strokeWidth={8} />
    <rect x={-176} y={-108} width={352} height={216} rx={14} fill="#3A6AB0" />
    <rect x={-176} y={-108} width={352} height={216} rx={14} fill="#7FD8FF" opacity={0.15 + 0.1 * on} />
    {on > 0 && <rect x={-176} y={30} width={352} height={78} fill="#D21F3C" opacity={on} />}
  </g>
);
const NameLabel: React.FC<{t: number; at: number; x: number; y: number; size?: number; fill?: string; k: string; sfx?: string}> = ({t, at, x, y, size = 56, fill = '#FFFFFF', k, sfx = 'pop'}) => (
  <Pop t={t} at={at} x={x} y={y} k={k} sfx={sfx}>
    <text x={x} y={y} fontSize={size} fontWeight={800} fontFamily={FONT} textAnchor="middle" dominantBaseline="central" fill={fill} stroke={OUT} strokeWidth={8} paintOrder="stroke" strokeLinejoin="round">{NAME}</text>
  </Pop>
);
export const S9: React.FC<{t: number}> = ({t}) => {
  const z = lerp(1.25, 1.0, ease.inOut(clamp01((t - T.s9) / 0.9)));
  const spots = [{at: T.c1, x: 1160}, {at: T.c2, x: 470}, {at: T.c3, x: 1500}, {at: T.c4, x: 440}];
  const last = spots.filter((c) => t >= c.at).slice(-1)[0];
  const faceLeft = last ? last.x < 960 : false;
  const bw = textWidth(NAME, 56) + 60;
  return (
    <g transform={`translate(960 600) scale(${z}) translate(-960 -600)`}>
      <NightRoom t={t} id="c06study9" win={{x: 760, y: 90, w: 400, h: 380}} sky="sunset" />
      {/* left shelf with the TV, right shelf with the book */}
      <rect x={250} y={480} width={440} height={24} rx={6} fill="#5A3A8A" stroke={OUT} strokeWidth={6} />
      <ShelfTV x={470} y={340} on={clamp01((t - T.c2) / 0.15)} />
      <rect x={1260} y={480} width={480} height={24} rx={6} fill="#5A3A8A" stroke={OUT} strokeWidth={6} />
      {[['#2E5A8A', 1300], ['#2F7A5A', 1350], ['#C8962E', 1700]].map(([c, x], i) => <rect key={i} x={x as number} y={300} width={40} height={180} rx={6} fill={c as string} stroke={OUT} strokeWidth={6} />)}
      <rect x={1500 - bw / 2} y={350} width={bw} height={84} rx={10} fill="#7A3048" stroke={OUT} strokeWidth={7} />
      <rect x={1500 - bw / 2} y={362} width={bw} height={8} fill={GOLD} />
      <rect x={1500 - bw / 2} y={414} width={bw} height={8} fill={GOLD} />
      {/* the radio on a side cabinet */}
      <rect x={300} y={800} width={280} height={160} rx={10} fill="#3A2A6A" stroke={OUT} strokeWidth={7} />
      <g transform="translate(440 740)">
        <rect x={-130} y={-60} width={260} height={120} rx={24} fill="#5A4A7A" stroke={OUT} strokeWidth={7} />
        <circle cx={-60} cy={0} r={36} fill="#2A2040" stroke={OUT} strokeWidth={6} />
        <rect x={10} y={-20} width={90} height={14} rx={7} fill={GOLD} />
        <line x1={90} y1={-60} x2={130} y2={-120} stroke={OUT} strokeWidth={8} strokeLinecap="round" />
      </g>
      <DeskLamp x={680} y={830} />
      <Terry t={t} x={960} y={1010} s={1.3} pose={t >= T.c4 ? 'shock' : 'hold'} flip={faceLeft} prop="none" />
      <StoryTable x={960} y={860} w={720} />
      {/* the newspaper in his hands */}
      <g transform="translate(1160 700) rotate(6)">
        <FrontPage x={0} y={0} w={260} />
      </g>
      <NameLabel t={t} at={T.c1} x={1180} y={610} size={52} fill="#D21F3C" k="cp1" />
      <NameLabel t={t} at={T.c2} x={470} y={410} size={52} k="cp2" sfx="tick" />
      <NameLabel t={t} at={T.c3} x={1500} y={392} size={52} fill="#FFE9B0" k="cp3" />
      <Pop t={t} at={T.c4} x={440} y={600} k="cp4" sfx="tick">
        <g>
          <path d={`M${440 - bw / 2} 550 H${440 + bw / 2} Q${440 + bw / 2 + 16} 550 ${440 + bw / 2 + 16} 566 V624 Q${440 + bw / 2 + 16} 640 ${440 + bw / 2} 640 H470 L440 680 L444 640 H${440 - bw / 2} Q${440 - bw / 2 - 16} 640 ${440 - bw / 2 - 16} 624 V566 Q${440 - bw / 2 - 16} 550 ${440 - bw / 2} 550 Z`} fill="#FFFFFF" stroke={OUT} strokeWidth={7} />
          <text x={440} y={596} fontSize={52} fontWeight={800} fontFamily={FONT} textAnchor="middle" dominantBaseline="central" fill="#2A1A00">{NAME}</text>
        </g>
      </Pop>
    </g>
  );
};

// ─────────────────────────────── S10 · 311.85 · «القراء بدوا يرسلون قصص مشابهة، والاسم لصق»
const READERS = [300, 560, 820, 1100, 1360, 1620];
export const S10: React.FC<{t: number}> = ({t}) => {
  const tape = t >= T.stuck + 0.25 ? pressIn((t - T.stuck - 0.25) / 0.165) : {s: 1, o: 0};
  return (
    <g>
      <NightSky t={t} id="c06sky10" />
      <ellipse cx={960} cy={600} rx={900} ry={420} fill="#FFB070" opacity={0.08} style={{filter: 'blur(40px)'}} />
      <PaperStorm t={t} n={16} seed={4} />
      {READERS.map((rx, i) => {
        const at = T.send + i * 0.1;
        if (t < at) return null;
        const dur = 0.6;
        const k = clamp01((t - at) / dur);
        const px = 960 + (i - 2.5) * 46, py = 560 - (i % 3) * 26;
        const [x, y] = move(t, at, [rx, 820], [px, py], dur, ease.inOut);
        cueSfx('swish', `c06-env${i}`, i % 2 === 0 && t >= at && t < at + 0.25, rx, {at, hit: 0.15});
        const arc = -140 * Math.sin(Math.PI * k);
        return <Envelope key={i} x={x} y={y + arc} w={180} rot={(i - 2.5) * 9 * k} />;
      })}
      {READERS.map((rx, i) => (
        <StoryPerson key={i} x={rx} y={1080} s={0.62} role={(['man', 'woman', 'oldMan', 'arabWoman', 'student', 'man'] as const)[i]} rim={CYANRIM} t={t + i * 0.5} id={`c06rd${i}`} pose={t >= T.send + i * 0.1 ? 'cheer' : 'hold'} />
      ))}
      {[0, 2, 3, 5].map((i, n) => (
        <Bubble key={i} t={t} at={T.similar + n * 0.1} lines={['!']} x={READERS[i] + 40} y={700} tx={READERS[i]} ty={790} size={64} out={T.stuck - 0.1} />
      ))}
      {t >= T.stuck && <Newspapers t={t} papers={[{headline: NAME, at: T.stuck}]} x={960} y={470} w={480} id="c06news" />}
      {tape.o > 0 && (
        <g transform={`translate(960 330) rotate(-8) scale(${tape.s})`} opacity={tape.o}>
          <rect x={-300} y={-34} width={600} height={68} rx={6} fill={GOLD} opacity={0.92} stroke={OUT} strokeWidth={5} />
          <rect x={-290} y={-24} width={580} height={10} fill="#FFFFFF" opacity={0.4} />
        </g>
      )}
    </g>
  );
};

// ─────────────────────────────── S11 + S12 · the campus at night — Stanford, Zwicky, «وهم التكرار»
const CB = {x: 1170, y: 580, w: 460, h: 280}; // the chalkboard under the arch
const ZW = {x: 720, y: 960, s: 1.25};
const Campus: React.FC<{t: number}> = ({t}) => (
  <g>
    <NightSky t={t} id="c06sky11" />
    <ellipse cx={1000} cy={560} rx={700} ry={460} fill="#57D9FA" opacity={0.1} style={{filter: 'blur(40px)'}} />
    {/* the courtyard */}
    <rect x={-300} y={880} width={2520} height={500} fill="#1E1A48" />
    <path d="M820 1080 L940 880 H1060 L1180 1080 Z" fill="#3A3478" opacity={0.7} />
    {/* the arch */}
    <path d="M380 880 V400 Q380 170 1000 150 Q1620 170 1620 400 V880 Z" fill="#2A2458" stroke={OUT} strokeWidth={10} />
    <path d="M560 880 V470 Q560 320 1000 300 Q1440 320 1440 470 V880 Z" fill="#150F38" stroke={OUT} strokeWidth={8} />
    {[420, 490, 1510, 1580].map((x) => (
      <g key={x}>
        <rect x={x - 22} y={420} width={44} height={460} fill="#3E3878" stroke={OUT} strokeWidth={6} />
        <rect x={x - 10} y={430} width={10} height={440} fill="#7FD8FF" opacity={0.55 + 0.1 * Math.sin(t * 2 + phaseOf(String(x)))} />
      </g>
    ))}
    <rect x={360} y={870} width={1280} height={30} rx={6} fill="#3E3878" stroke={OUT} strokeWidth={7} />
    {/* a palm tree + a lamp in the courtyard */}
    <path d="M1780 900 Q1790 640 1760 470" fill="none" stroke="#5A3A2A" strokeWidth={28} strokeLinecap="round" />
    {[-70, -30, 20, 60, 100].map((a, i) => <path key={i} d={`M1760 470 Q${1760 + a * 1.6} ${400 - (i % 2) * 30} ${1760 + a * 3} ${470 + Math.abs(a) * 0.8}`} fill="none" stroke="#2F8F5A" strokeWidth={22} strokeLinecap="round" />)}
    <StreetLamp t={t} x={180} />
    {/* chalkboard */}
    <rect x={CB.x - CB.w / 2 - 18} y={CB.y - CB.h / 2 - 18} width={CB.w + 36} height={CB.h + 36} rx={14} fill="#6A4A3A" stroke={OUT} strokeWidth={8} />
    <rect x={CB.x - CB.w / 2} y={CB.y - CB.h / 2} width={CB.w} height={CB.h} rx={6} fill="#1E4A3E" />
    {[0, 1, 2].map((i) => <path key={i} d={`M${CB.x + 180} ${CB.y - 90 + i * 80} q-50 -18 -100 0 t-100 0 t-100 0`} fill="none" stroke="#DDEFE8" strokeWidth={6} strokeLinecap="round" opacity={0.4} />)}
    <line x1={CB.x} y1={CB.y + CB.h / 2 + 18} x2={CB.x} y2={880} stroke="#4A2E22" strokeWidth={12} />
  </g>
);
const Zwicky: React.FC<{t: number; pose: 'idle' | 'talk' | 'point' | 'hold'}> = ({t, pose}) => (
  <StoryPerson x={ZW.x} y={ZW.y} s={ZW.s} role="scientist" outfit="suit" glasses prop={pose === 'point' ? 'none' : 'book'} rim={CYANRIM} t={t} id="c06zwicky" pose={pose} />
);
// S11 · 315.40 · «وبعدها بسنين، عالم لغويات من ستانفورد اسمه أرنولد زويكي»
export const S11: React.FC<{t: number}> = ({t}) => {
  const sciQ = t >= T.linguist ? popRef(clamp01(p3(t, T.linguist))) : {s: 0, o: 0};
  cueSfx('pop', 'c06-zw', t >= T.linguist && t < T.linguist + 0.3, ZW.x, {at: T.linguist, hit: 0.125});
  const campusO = clamp01((t - T.years) / 0.15);
  const [px, py] = move(t, T.years, [960, 520], [-700, 380], 0.8, ease.in);
  return (
    <g>
      {campusO < 1 && <NightSky t={t} id="c06sky11a" />}
      {campusO > 0 && <g opacity={campusO}><Campus t={t} /></g>}
      {sciQ.o > 0 && (
        <g transform={`translate(${ZW.x} ${ZW.y}) scale(${sciQ.s}) translate(${-ZW.x} ${-ZW.y})`} opacity={sciQ.o}>
          <Zwicky t={t} pose="talk" />
        </g>
      )}
      <NPill text="ستانفورد" x={1000} y={150} size={52} kind="white" id="c06stan" p={p3(t, T.stanford)} />
      <NPill text="أرنولد زويكي" x={ZW.x} y={925} size={52} kind="white" id="c06zw" p={p3(t, T.zwicky)} />
      {/* the taped front page, carried from S10, flies away with the leaves */}
      {t < T.years + 0.85 && (
        <g transform={`translate(${px} ${py}) rotate(${-40 * ease.in(clamp01((t - T.years) / 0.8))})`}>
          <FrontPage x={0} y={0} w={420} headline={NAME} />
          <rect x={-300} y={-174} width={600} height={68} rx={6} fill={GOLD} opacity={0.92} stroke={OUT} strokeWidth={5} transform="rotate(-8)" />
        </g>
      )}
      {/* calendar leaves rip off and fly across (no digits) */}
      {t >= T.years && t < T.years + 1.3 && Array.from({length: 7}, (_, i) => {
        const at = T.years + i * 0.1;
        const k = clamp01((t - at) / 0.55);
        if (k >= 1 || t < at) return null;
        cueSfx('swish', `c06-leaf${i}`, i % 3 === 0 && t >= at && t < at + 0.2, 960, {at, hit: 0.05});
        const x = 960 - 1300 * ease.in(k), y = 540 - 260 * Math.sin(Math.PI * k * 0.8) + 60 * k;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${-70 * k + (i % 2 ? 6 : -6)}) scale(${1 - 0.3 * k})`}>
            <rect x={-300} y={-360} width={600} height={720} rx={22} fill="#E2D6BC" stroke={OUT} strokeWidth={10} />
            <rect x={-300} y={-360} width={600} height={140} rx={22} fill="#D21F3C" stroke={OUT} strokeWidth={10} />
            {[-120, 0, 120].map((rx) => <circle key={rx} cx={rx} cy={-360} r={16} fill={OUT} />)}
            {[0, 1, 2, 3].map((r) => <rect key={r} x={-220} y={-160 + r * 120} width={440} height={70} rx={10} fill="#CFC3A8" />)}
          </g>
        );
      })}
    </g>
  );
};
// S12 · 320.00 · «أعطاها اسم علمي محترم: وهم التكرار» — close on the board
export const S12: React.FC<{t: number}> = ({t}) => {
  const z = lerp(1.55, 1.7, ease.inOut(clamp01((t - T.s12) / 3)));
  const cam: [number, number, number] = [1000, 580, z];
  const [bx, by] = toScr(cam, CB.x, CB.y);
  const [cx, cy] = move(t, T.gave, [2160, 260], [1690, 760], 0.7, ease.out);
  const straight = ease.out(clamp01((t - T.respect) / 0.3));
  const frame = clamp01((t - T.respect) / 0.25);
  cueSfx('swish', 'c06-clipping', t >= T.gave && t < T.gave + 0.3, 1700, {at: T.gave, hit: 0.2});
  cueSfx('sparkle', 'c06-frame', t >= T.respect && t < T.respect + 0.3, 1690, {at: T.respect, hit: 0.1});
  const plaqueX = moveTo(t, T.illusion - 0.1, bx - 700, bx, 0.45, ease.out);
  const plaqueO = clamp01((t - T.illusion + 0.1) / 0.15);
  return (
    <g>
      <g transform={camT(cam[0], cam[1], cam[2])}>
        <Campus t={t} />
        <Zwicky t={t} pose={t >= T.illusion - 0.2 ? 'point' : t >= T.respect ? 'hold' : 'talk'} />
      </g>
      {t >= T.gave && (
        <g transform={`translate(${cx} ${cy}) rotate(${lerp(-12 + Math.sin(t * 3) * 2, 0, straight)})`}>
          {frame > 0 && <rect x={-150} y={-190} width={300} height={380} rx={12} fill={GOLD} opacity={0.3 * frame} style={{filter: 'blur(18px)'}} />}
          <FrontPage x={0} y={0} w={240} headline={NAME} hs={48} />
          {frame > 0 && (
            <g opacity={frame} transform={`scale(${popRef(frame).s})`}>
              <rect x={-134} y={-170} width={268} height={340} rx={8} fill="none" stroke={GOLD} strokeWidth={14} />
              <rect x={-134} y={-170} width={268} height={340} rx={8} fill="none" stroke={OUT} strokeWidth={4} />
              {/* a tiny gold bow tie on the corner */}
              <g transform="translate(110 -150) rotate(20)">
                <path d="M0 0 L-34 -20 L-34 20 Z M0 0 L34 -20 L34 20 Z" fill={GOLD} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
                <circle r={9} fill="#E8A21A" stroke={OUT} strokeWidth={4} />
              </g>
              <Sparkle x={-110} y={-150} r={22} o={0.9} color="#FFF4C8" />
            </g>
          )}
        </g>
      )}
      {plaqueO > 0 && (
        <g opacity={plaqueO} transform={`translate(${plaqueX - bx} 0)`}>
          <rect x={bx - 330} y={by - 95} width={660} height={190} rx={22} fill="#2A1E10" stroke={GOLD} strokeWidth={12} />
          <rect x={bx - 330} y={by - 95} width={660} height={190} rx={22} fill="none" stroke={OUT} strokeWidth={4} />
          <NPill text="وهم التكرار" x={bx} y={by} size={64} kind="gold" id="c06illu" p={p3(t, T.illusion + 0.1)} />
        </g>
      )}
      {t >= T.illusion && <RevealRing t={t} at={T.illusion + 0.1} x={bx} y={by} r={360} color={GOLD} />}
    </g>
  );
};

// ─────────────────────────────── S13 · 323.15 · «السيارة ما زادت. والكلمة ما صارت ترند. اللي تغيّر هو انت.»
const S13CAM: [number, number, number, number][] = [[T.s13, 960, 540, 1.0], [T.you, 960, 540, 1.0], [T.you + 0.7, 1320, 700, 1.6]];
const s13Cam = (t: number) => camKeys(t, S13CAM);
const Spot: React.FC<{k: number}> = ({k}) => (k > 0 ? (
  <g opacity={k}>
    <path d={`M${YOU_HEAD.x - 90} -60 L${YOU_HEAD.x + 90} -60 L${YOU_HEAD.x + 340} 1100 L${YOU_HEAD.x - 340} 1100 Z`} fill="#FFE9A0" opacity={0.2} />
    <ellipse cx={YOU_HEAD.x} cy={YOU_HEAD.y + 120} rx={330} ry={360} fill={GOLD} opacity={0.16} style={{filter: 'blur(30px)'}} />
  </g>
) : null);
const S13World: React.FC<{t: number}> = ({t}) => {
  const grey = clamp01((t - T.notMore) / 0.4);
  const spot = clamp01((t - T.you) / 0.3);
  const rim = t >= T.youRim ? '#FFF3B0' : spot > 0 ? '#FFE26A' : undefined;
  const cars: StreetCar[] = QX.map((x, i) => ({x, paint: 'red', to: i > 0 ? 'white' : undefined, k: i > 0 ? grey : 0}));
  const womanQ = t >= T.wordK - 0.1 ? popRef(clamp01(p3(t, T.wordK - 0.1))) : {s: 0, o: 0};
  return (
    <Street t={t} id="c06st13" cars={cars} red={1} youRim={rim} youPose={spot > 0 ? 'think' : 'idle'}
      front={(
        <g>
          {womanQ.o > 0 && (
            <g transform={`translate(330 1075) scale(${womanQ.s}) translate(-330 -1075)`} opacity={womanQ.o}>
              <StoryPerson x={330} y={1075} s={1.0} role="arabWoman" prop="phone" rim={CYANRIM} t={t} id="c06woman" pose="hold" />
            </g>
          )}
          <Spot k={spot} />
          {t >= T.youRim && <circle cx={YOU_HEAD.x} cy={YOU_HEAD.y} r={YOU_HEAD.r * 1.25} fill={GOLD} opacity={0.25 * clamp01((t - T.youRim) / 0.3)} style={{filter: 'blur(16px)'}} />}
        </g>
      )} />
  );
};
export const S13: React.FC<{t: number}> = ({t}) => {
  const cam = s13Cam(t);
  cueSfx('toggle', 'c06-grey', t >= T.notMore && t < T.notMore + 0.2, 1000, {at: T.notMore, hit: 0.02});
  const trendK = clamp01((t - T.wordK - 0.25) / 0.6);
  const out = flyOut(t, T.you - 0.1, -1, 0);
  const [hx, hy] = toScr(cam, YOU_HEAD.x, YOU_HEAD.y);
  return (
    <g>
      <g transform={camT(cam[0], cam[1], cam[2])}><S13World t={t} /></g>
      {t >= T.you && <GoldRing t={t} at={T.you} x={hx} y={hy} r={YOU_HEAD.r * cam[2] * 1.4} k="you" sfx="sparkle" />}
      {out.o > 0 && (
        <g transform={`translate(${out.dx} ${out.dy})`} opacity={out.o}>
          <Pop t={t} at={T.wordK} x={640} y={520} k="trendphone" sfx="pop">
            <g transform="translate(640 520)">
              <path d="M-120 200 L-300 330" stroke={CYANRIM} strokeWidth={6} strokeDasharray="14 10" opacity={0.7} />
              <rect x={-140} y={-210} width={280} height={420} rx={38} fill="#0E0A1E" stroke={OUT} strokeWidth={10} />
              <rect x={-118} y={-180} width={236} height={360} rx={22} fill="#1E2A5A" />
              <g transform="translate(0 -110) scale(0.72)"><WordChip x={0} y={0} size={48} /></g>
              <path d={`M-90 80 L-20 ${80 - 70 * (1 - trendK)} L90 ${80 - 130 * (1 - trendK)}`} fill="none" stroke={trendK > 0.5 ? '#9A9AA8' : '#2BD17E'} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </Pop>
          <MarkPill t={t} at={T.notMore} text="ما زادت" x={560} y={160} mark="cross" size={52} id="c06mz" />
          <MarkPill t={t} at={T.trend} text="ما صارت ترند" x={560} y={270} mark="cross" size={52} id="c06mt" />
        </g>
      )}
    </g>
  );
};

// ─────────────────────────────── S14 + S15 · INSIDE: the lens (the brain's filter) over the street
const LENS = {x: 1080, y: 590, r: 300};
const CORE = {x: 330, y: 560};
const SLOT_A = -Math.PI / 3; // the key slot on the rim (upper right)
const NRM: [number, number] = [Math.cos(SLOT_A), Math.sin(SLOT_A)];
const SLOT = {x: LENS.x + LENS.r * NRM[0], y: LENS.y + LENS.r * NRM[1]};
const KEY_OUT = {x: SLOT.x + 130 * NRM[0], y: SLOT.y + 130 * NRM[1]};
const KEY_IN = {x: SLOT.x + 70 * NRM[0], y: SLOT.y + 70 * NRM[1]};
const LENS_CARS = [T.open + 0.35, T.open + 0.55, T.open + 0.75];
const carGlyph = (col: string) => (s: number) => (
  <g transform={`scale(${s / 150})`}>
    <path d="M-60 18 V2 Q-56 -8 -40 -10 L-26 -32 Q-20 -38 -8 -38 H22 Q32 -38 38 -30 L50 -10 Q62 -8 62 4 V18 Z" fill="#FFFFFF" stroke={col} strokeWidth={4} />
    <circle cx={-32} cy={20} r={12} fill={col} /><circle cx={34} cy={20} r={12} fill={col} />
  </g>
);
const leafGlyph = (s: number) => <g transform={`scale(${s / 150})`}><path d="M-40 30 Q-40 -40 40 -40 Q40 30 -40 30 Z M-40 30 L20 -20" fill="none" stroke="#FFFFFF" strokeWidth={12} strokeLinejoin="round" /></g>;
const signGlyph = (s: number) => <g transform={`scale(${s / 150})`}><rect x={-40} y={-40} width={80} height={56} rx={8} fill="none" stroke="#FFFFFF" strokeWidth={12} /><line x1={0} y1={16} x2={0} y2={50} stroke="#FFFFFF" strokeWidth={12} /></g>;
const birdGlyph = (s: number) => <g transform={`scale(${s / 150})`}><path d="M-50 0 Q-25 -34 0 0 Q25 -34 50 0" fill="none" stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>;
const shoeGlyph = (s: number) => <g transform={`scale(${s / 150})`}><path d="M-44 20 V-24 H-10 Q0 0 30 2 Q50 6 50 20 Z" fill="none" stroke="#FFFFFF" strokeWidth={11} strokeLinejoin="round" /></g>;
type Chip = {key: string; color: string; draw?: (s: number) => React.ReactNode; car?: boolean};
const CHIPS: Chip[] = [
  {key: 'red', color: RED, car: true},
  {key: 'blue', color: '#5AA8FF', draw: carGlyph('#5AA8FF')},
  {key: 'face', color: '#B27CFF', draw: CHIP_ICONS.face},
  {key: 'leaf', color: '#2BD17E', draw: leafGlyph},
  {key: 'sign', color: '#57D9FA', draw: signGlyph},
  {key: 'bird', color: '#FFB547', draw: birdGlyph},
  {key: 'green', color: '#2BD17E', draw: carGlyph('#2BD17E')},
  {key: 'shoe', color: '#FF6FB5', draw: shoeGlyph},
  {key: 'note', color: '#FF6FB5', draw: CHIP_ICONS.note},
  {key: 'white', color: '#DCE6FF', draw: carGlyph('#B8C0D8')},
];
const ChipDisc: React.FC<{c: Chip; r?: number; gold?: number}> = ({c, r = 30, gold = 0}) => (
  <g>
    {gold > 0 && <circle r={r * 2} fill={GOLD} opacity={0.45 * gold} style={{filter: 'blur(12px)'}} />}
    <circle r={r} fill="#1E1638" stroke={gold > 0 ? GOLD : c.color} strokeWidth={5} />
    {c.car ? <ArtIcon name="red-car" s={r * 1.6} /> : c.draw ? c.draw(r * 1.5) : null}
  </g>
);
const burstOn = (t: number) => t >= T.burst && t < T.burst + 0.3;
/** the flood of detail chips toward the lens: absorbed before the filter, bouncing off the rim after it */
const Flood: React.FC<{t: number}> = ({t}) => {
  const out: React.ReactNode[] = [];
  const streams: [number, number, number][] = [[325.6, 3.2, 0], [T.flood2 - 0.6, 3.2, 500]];
  for (const [s0, rate, seed] of streams) {
    const n = Math.floor((337.6 - s0) * rate);
    for (let i = 0; i < n; i++) {
      const born = s0 + i / rate + rand(seed + i * 1.7) * 0.2;
      const ttr = 1.3 + rand(seed + i * 2.3) * 0.5;
      const life = t - born;
      if (life < 0 || life > ttr + 0.8) continue;
      const c = CHIPS[Math.floor(rand(seed + i * 3.1) * CHIPS.length)];
      const y0 = LENS.y + (rand(seed + i * 4.3) - 0.5) * 820;
      const x0 = 2060;
      const dx = x0 - LENS.x, dy = y0 - LENS.y, L = Math.hypot(dx, dy);
      const nx = dx / L, ny = dy / L;
      const hit = [LENS.x + nx * (LENS.r + 30), LENS.y + ny * (LENS.r + 30)];
      const ta = born + ttr;
      const passes = ta < T.details + 0.2 || (ta >= T.burst && ta < T.burst + 0.3) || (c.key === 'red' && ta >= T.open + 0.3);
      let x: number, y: number, o = 1, sc = 1, gold = 0;
      if (t < ta) {
        const k = ease.inOut(clamp01(life / ttr));
        x = lerp(x0, hit[0], k); y = lerp(y0, hit[1], k);
        o = clamp01(life / 0.2);
      } else if (passes) {
        const k = ease.in(clamp01((t - ta) / 0.35));
        x = lerp(hit[0], LENS.x + nx * 60, k); y = lerp(hit[1], LENS.y + ny * 60, k);
        sc = 1 - 0.6 * k; o = 1 - k;
        gold = c.key === 'red' && ta >= T.open ? 1 : 0;
      } else {
        const k = ease.out(clamp01((t - ta) / 0.6));
        const side = rand(seed + i * 5.9) > 0.5 ? 1 : -1;
        const a = Math.atan2(ny, nx) + side * 0.7;
        x = hit[0] + Math.cos(a) * 240 * k; y = hit[1] + Math.sin(a) * 240 * k;
        o = 1 - clamp01((t - ta - 0.25) / 0.35);
        if (i % 5 === 0) cueSfx('tick', `c06-bounce${seed}-${i}`, t >= ta && t < ta + 0.15, hit[0], {at: ta, hit: 0.02});
      }
      if (o <= 0) continue;
      out.push(<g key={`${seed}-${i}`} transform={`translate(${x} ${y}) scale(${sc})`} opacity={o}><ChipDisc c={c} r={34} gold={gold} /></g>);
    }
  }
  return <g>{out}</g>;
};
/** the brain core at the left: calm, swells red on the overload, relief puff */
const Core: React.FC<{t: number}> = ({t}) => {
  const swell = t >= T.burst ? Math.sin(Math.PI * clamp01((t - T.burst) / 0.6)) : 0;
  const shake = swell > 0 ? Math.sin(t * 60) * 10 * swell : 0;
  const puff = clamp01((t - T.burst - 0.55) / 0.6);
  const col = swell > 0.05 ? ['#FF8A80', '#E0443A', '#8A1A1A'] : ['#FFE29A', '#E8A830', '#9A6A10'];
  cueSfx('thump', 'c06-core', t >= T.burst + 0.05 && t < T.burst + 0.3, CORE.x, {at: T.burst + 0.05, hit: 0.05});
  cueSfx('swish', 'c06-puff', t >= T.burst + 0.55 && t < T.burst + 0.8, CORE.x, {at: T.burst + 0.55, hit: 0.1});
  return (
    <g transform={`translate(${CORE.x + shake} ${CORE.y + Math.sin(t * 1.6) * 8}) scale(${1 + 0.25 * swell})`}>
      <circle r={190} fill={swell > 0.05 ? RED : GOLD} opacity={0.22 + 0.12 * Math.sin(t * 2)} style={{filter: 'blur(30px)'}} />
      {drawBrain(220, col[0], col[1], col[2])}
      {puff > 0 && puff < 1 && [0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2;
        return <circle key={i} cx={Math.cos(a) * (120 + 90 * puff)} cy={Math.sin(a) * (90 + 70 * puff)} r={30 + 20 * puff} fill="#FFF4C8" opacity={0.5 * (1 - puff)} />;
      })}
    </g>
  );
};
/** the red-car KEY: bow = the red car in a gold disc, gold shaft + teeth (local: shaft points +y) */
const CarKey: React.FC<{glow?: number}> = ({glow = 1}) => (
  <g>
    <circle cx={0} cy={-70} r={110} fill={GOLD} opacity={0.35 * glow} style={{filter: 'blur(16px)'}} />
    <rect x={-14} y={-10} width={28} height={130} rx={8} fill={GOLD} stroke={OUT} strokeWidth={6} />
    <path d="M14 80 H40 V96 H26 V108 H40 V122 H14" fill={GOLD} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <circle cx={0} cy={-70} r={76} fill="#5A1A20" stroke={GOLD} strokeWidth={12} />
    <circle cx={0} cy={-70} r={76} fill="none" stroke={OUT} strokeWidth={4} />
    <g transform="translate(0 -70)"><ArtIcon name="red-car" s={116} /></g>
    <rect x={-6} y={0} width={8} height={100} rx={4} fill="#FFFFFF" opacity={0.5} />
  </g>
);
const LensMind: React.FC<{t: number}> = ({t}) => {
  const g = 'c06lens';
  const greyK = burstOn(t) ? 0 : ease.inOut(clamp01((t - T.details) / 0.5));
  const unlockK = clamp01((t - T.open - 0.2) / 0.25);
  // the lens' street: the red cars come into colour one by one after the key turns
  const cars: StreetCar[] = QX.map((x, i) => {
    const c = clamp01((t - LENS_CARS[i]) / 0.2);
    return {x, paint: greyK > 0.5 && c < 1 ? 'grey' : 'red', to: greyK > 0.5 && c > 0 ? 'red' : undefined, k: c};
  });
  const [hx, hy] = heroChip(t);
  const toKey = clamp01((t - (T.thing + 0.5)) / 0.4);
  const keyIn = t >= T.open ? move(t, T.open, [KEY_OUT.x, KEY_OUT.y], [KEY_IN.x, KEY_IN.y], 0.2, ease.inOut) : [hx, hy];
  const turn = ease.inOut(clamp01((t - (T.open + 0.22)) / 0.25));
  const ring = clamp01((t - (T.open + 0.3)) / 0.7);
  cueSfx('click', 'c06-unlock', t >= T.open + 0.22 && t < T.open + 0.4, SLOT.x, {at: T.open + 0.22, hit: 0.02});
  cueSfx('sparkle', 'c06-keyglow', t >= T.thing && t < T.thing + 0.3, hx, {at: T.thing, hit: 0.1});
  cueSfx('heartbeat', 'c06-hb', t >= T.important && t < T.important + 0.3, KEY_OUT.x, {at: T.important, hit: 0.05});
  LENS_CARS.forEach((at, i) => cueSfx('ding', `c06-lenscar${i}`, t >= at && t < at + 0.2, LENS.x, {at, hit: 0.02}));
  const noise = burstOn(t);
  const ns = Math.floor(t * 30);
  return (
    <g>
      <MindWorld t={t} id="c06mind" tone="gold" />
      <Core t={t} />
      {/* thin nerve from the lens to the core */}
      <path d={`M${LENS.x - LENS.r} ${LENS.y} Q${(LENS.x + CORE.x) / 2} ${LENS.y - 120} ${CORE.x + 120} ${CORE.y}`} fill="none" stroke={GOLD} strokeWidth={6} opacity={0.35} strokeDasharray="18 14" strokeDashoffset={-t * 60} />
      <defs><clipPath id={`${g}c`}><circle cx={LENS.x} cy={LENS.y} r={LENS.r} /></clipPath></defs>
      <circle cx={LENS.x} cy={LENS.y} r={LENS.r + 60} fill={GOLD} opacity={0.18} style={{filter: 'blur(26px)'}} />
      <g clipPath={`url(#${g}c)`}>
        <g transform={`translate(${LENS.x} ${LENS.y}) scale(0.58) translate(-860 -700)`} style={greyK > 0 ? {filter: `blur(${(1.6 * greyK).toFixed(2)}px)`} : undefined}>
          <Street t={t} id="c06stlens" cars={cars} red={1} grey={greyK} you={false} />
        </g>
        {LENS_CARS.map((at, i) => {
          const [x, y] = [LENS.x + (QX[i] - 860) * 0.58, LENS.y + (CAR_Y - 700) * 0.58];
          return <GoldRing key={i} t={t} at={at} x={x} y={y} r={100} k={`lens${i}`} sfx={null} />;
        })}
        {noise && Array.from({length: 60}, (_, i) => (
          <rect key={i} x={LENS.x - LENS.r + rand(ns * 7 + i) * LENS.r * 2} y={LENS.y - LENS.r + rand(ns * 11 + i) * LENS.r * 2} width={14 + rand(i) * 30} height={8} fill={CHIPS[i % CHIPS.length].color} opacity={0.8} />
        ))}
        {/* glass sheen */}
        <path d={`M${LENS.x - 230} ${LENS.y - 120} Q${LENS.x - 160} ${LENS.y - 250} ${LENS.x - 20} ${LENS.y - 280}`} fill="none" stroke="#FFFFFF" strokeWidth={22} strokeLinecap="round" opacity={0.18} />
      </g>
      {/* the gold rim + the key slot */}
      <circle cx={LENS.x} cy={LENS.y} r={LENS.r} fill="none" stroke={OUT} strokeWidth={46} />
      <circle cx={LENS.x} cy={LENS.y} r={LENS.r} fill="none" stroke={GOLD} strokeWidth={32} />
      <circle cx={LENS.x} cy={LENS.y} r={LENS.r - 10} fill="none" stroke="#FFF1B0" strokeWidth={5} opacity={0.6} strokeDasharray="60 200" strokeDashoffset={-t * 40} />
      {Array.from({length: 12}, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <circle key={i} cx={LENS.x + Math.cos(a) * LENS.r} cy={LENS.y + Math.sin(a) * LENS.r} r={6} fill="#9A6A10" />;
      })}
      <g transform={`translate(${SLOT.x} ${SLOT.y}) rotate(${(SLOT_A * 180) / Math.PI + 90})`}>
        <circle r={30} fill="#5A3A08" stroke={OUT} strokeWidth={6} />
        <circle cy={-6} r={10} fill="#140A02" />
        <path d="M-6 -2 H6 L9 18 H-9 Z" fill="#140A02" />
      </g>
      {ring > 0 && ring < 1 && <circle cx={LENS.x} cy={LENS.y} r={LENS.r + 80 * ease.out(ring)} fill="none" stroke={GOLD} strokeWidth={16 * (1 - ring)} opacity={1 - ring} />}
      {unlockK > 0 && <circle cx={LENS.x} cy={LENS.y} r={LENS.r} fill="none" stroke="#FFF4C8" strokeWidth={8} opacity={0.5 * unlockK * (0.7 + 0.3 * Math.sin(t * 5))} />}
      <Flood t={t} />
      {/* the hero chip → the KEY */}
      {t >= T.thing - 0.9 && (
        <g>
          {toKey < 1 && (
            <g transform={`translate(${hx} ${hy}) scale(${1.4 + 0.3 * clamp01((t - T.thing) / 0.25)})`} opacity={1 - toKey}>
              <ChipDisc c={CHIPS[0]} r={30} gold={clamp01((t - T.thing) / 0.25)} />
            </g>
          )}
          {toKey > 0 && (
            <g transform={`translate(${keyIn[0]} ${keyIn[1]}) rotate(${(SLOT_A * 180) / Math.PI + 90}) scale(${1.25 * popRef(toKey).s * (1 - 0.75 * turn)} ${1.25 * popRef(toKey).s}) translate(0 70)`} opacity={toKey}>
              <CarKey glow={1 + turn} />
            </g>
          )}
        </g>
      )}
      <NPill text="مهم" x={KEY_OUT.x + 240} y={KEY_OUT.y + 20} size={56} kind="gold" id="c06mohim" p={p3(t, T.important)} />
    </g>
  );
};
/** the hero chip: rides in with the stream, hovers, then floats up to the key slot */
const heroChip = (t: number): [number, number] => {
  const [x1, y1] = move(t, T.thing - 0.9, [2060, 640], [1620, 600], 0.9, ease.out);
  if (t < T.thing + 0.15) return [x1, y1 + Math.sin(t * 3) * 6];
  return move(t, T.thing + 0.15, [1620, 600], [KEY_OUT.x, KEY_OUT.y], 0.6, ease.inOut);
};
// S14 · 327.40 · «مخك يفلتر كمية مهولة من التفاصيل كل يوم عشان ما ينفجر»
export const S14: React.FC<{t: number}> = ({t}) => {
  const cam = s13Cam(t);
  const [hx, hy] = toScr(cam, YOU_HEAD.x, YOU_HEAD.y);
  const P = {at: T.brain, dur: 0.9, x: hx, y: hy, r: YOU_HEAD.r * cam[2]};
  if (t >= T.brain + 0.9) return <LensMind t={t} />;
  return (
    <g>
      <g transform={t >= T.brain ? portalT(t, P) : undefined}>
        <g transform={camT(cam[0], cam[1], cam[2])}><S13World t={t} /></g>
      </g>
      {t >= T.brain - 0.3 && (
        <HeadPortal t={t} id="c06portal14" {...P} rim={GOLD}>
          <LensMind t={t} />
        </HeadPortal>
      )}
    </g>
  );
};
// S15 ★ · 332.00 · «بس أول ما يعرف إن شي معين صار مهم لك، يفتح له الفلتر ويصير يلقطه في كل مكان»
export const S15: React.FC<{t: number}> = ({t}) => {
  const [cx, cy, z] = camKeys(t, [[T.s15, 960, 540, 1.0], [T.s15 + 1.4, 1080, 520, 1.12], [T.everywhere, 1080, 530, 1.12]]);
  const dive = clamp01((t - T.everywhere) / 0.55);
  const zDive = z * Math.exp(ease.in(dive) * Math.log(7));
  const cityO = clamp01((t - T.everywhere - 0.3) / 0.25);
  const cityZ = lerp(1.5, 1.0, ease.out(clamp01((t - T.everywhere - 0.3) / 0.7))) * (1 + 0.02 * clamp01((t - T.everywhere - 1) / 1));
  cueSfx('whoosh', 'c06-dive', t >= T.everywhere && t < T.everywhere + 0.3, 960, {at: T.everywhere, hit: 0.3});
  const cityAt = (i: number) => T.everywhere + 0.3 + 0.95 * Math.pow(i / (CROSS.length - 1), 0.6);
  return (
    <g>
      {cityO < 1 && (
        <g transform={camT(dive > 0 ? lerp(cx, LENS.x, ease.inOut(dive)) : cx, dive > 0 ? lerp(cy, LENS.y, ease.inOut(dive)) : cy, zDive)}>
          <LensMind t={t} />
        </g>
      )}
      {cityO > 0 && (
        <g opacity={cityO} transform={camT(960, 560, cityZ)}>
          <CityTop t={t} grey={1} litAt={cityAt} ringSfx={(i) => (i % 3 === 0 ? 'ding' : null)} />
        </g>
      )}
      <Flash t={t} at={T.everywhere + 0.3} strength={0.3} color="#FFF4C8" />
    </g>
  );
};

// ─────────────────────────────── S16 + S17 · confirmation bias: the ✔ jar fills, the ✖ jar stays empty
const JAR_L = {x: 760, y: 780}, JAR_R = {x: 1260, y: 780}, TRAP = {x: 1640, y: 780};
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
const DROPS = Array.from({length: 8}, (_, i) => T.see + i * 0.22);
const JarWorld: React.FC<{t: number}> = ({t}) => {
  const trap = ease.out(clamp01((t - T.notCount) / 0.2));
  const markK = t >= T.cross ? pressIn((t - T.cross) / 0.165) : {s: 1, o: 0};
  cueSfx('click', 'c06-trap', t >= T.notCount && t < T.notCount + 0.2, TRAP.x, {at: T.notCount, hit: 0.02});
  cueSfx('thump', 'c06-jarx', t >= T.cross && t < T.cross + 0.25, JAR_R.x, {at: T.cross, hit: 0.05});
  return (
    <g>
      <MindWorld t={t} id="c06mind16" tone="gold" />
      <rect x={300} y={780} width={1560} height={34} rx={10} fill="#5A4410" stroke={OUT} strokeWidth={7} />
      <rect x={300} y={780} width={1560} height={8} fill={GOLD} opacity={0.8} />
      <ellipse cx={1080} cy={810} rx={780} ry={40} fill={GOLD} opacity={0.18} style={{filter: 'blur(16px)'}} />
      <rect x={TRAP.x - 110} y={780} width={220} height={34} fill="#140A28" />
      <g transform={`translate(${TRAP.x - 110} 797) rotate(${85 * trap})`}>
        <rect x={0} y={-17} width={220} height={34} rx={6} fill="#7A5A1A" stroke={OUT} strokeWidth={6} />
      </g>
      <Jar x={JAR_L.x} y={JAR_L.y} mark="check">
        {DROPS.map((at, i) => {
          if (t < at) return null;
          const k = clamp01((t - at) / 0.35);
          cueSfx(i % 2 ? 'ding' : 'tick', `c06-clink${i}`, i % 2 === 0 && t >= at + 0.33 && t < at + 0.5, JAR_L.x, {at: at + 0.33, hit: 0.02});
          const fx = (i % 4 - 1.5) * 64, fy = -40 - Math.floor(i / 4) * 64;
          return (
            <g key={i} transform={`translate(${fx} ${lerp(-520, fy, ease.in(k))}) rotate(${(i * 23) % 40 - 20})`}>
              <circle r={30} fill="#5A1A20" stroke={GOLD} strokeWidth={5} />
              <ArtIcon name="red-car" s={46} />
            </g>
          );
        })}
        <g transform="translate(-84 -110)">
          {DROPS.slice(0, 5).map((at, i) => (t >= at + 0.33 ? <line key={i} x1={i * 22 + (i === 4 ? -60 : 0)} y1={i === 4 ? 10 : 0} x2={i === 4 ? 30 : i * 22} y2={i === 4 ? -30 : -40} stroke="#3A2400" strokeWidth={8} strokeLinecap="round" /> : null))}
        </g>
      </Jar>
      <Jar x={JAR_R.x} y={JAR_R.y} mark="cross" glow="#9A9AA8" />
      {/* grey ghost chips: never counted */}
      {t >= T.missed && [0, 1, 2].map((i) => {
        const at = T.missed + i * 0.25;
        const q = popRef(clamp01(p3(t, at)));
        const [x, y] = move(t, at, [2000, 380 + i * 90], [TRAP.x + (i - 1) * 70, 660 - (i % 2) * 70], 1.0, ease.out);
        const fall = clamp01((t - T.notCount - 0.05) / 0.5);
        const o = q.o * (1 - clamp01((fall - 0.6) / 0.4));
        if (o <= 0) return null;
        return (
          <g key={i} transform={`translate(${x} ${y + 500 * fall * fall}) scale(${q.s * (1.3 - 0.5 * fall)})`} opacity={o * 0.85}>
            <circle r={40} fill="#3A3A48" stroke="#9A9AA8" strokeWidth={5} strokeDasharray="10 8" />
            {i === 0 ? <g style={{filter: PAINT.grey}}><ArtIcon name="red-car" s={54} /></g>
              : i === 1 ? <path d="M-22 18 L-8 -18 H8 L22 18 Z M0 -10 V12" fill="none" stroke="#CFCFDA" strokeWidth={6} strokeLinejoin="round" />
              : <g><rect x={-20} y={-18} width={40} height={36} rx={6} fill="none" stroke="#CFCFDA" strokeWidth={6} /><line x1={-20} y1={-6} x2={20} y2={-6} stroke="#CFCFDA" strokeWidth={6} /></g>}
          </g>
        );
      })}
      {t >= T.notCount + 0.35 && t < T.notCount + 1.0 && [0, 1, 2].map((i) => {
        const u = clamp01((t - T.notCount - 0.35) / 0.6);
        return <circle key={i} cx={TRAP.x + (i - 1) * 60} cy={840 + 20 * u} r={30 + 40 * u} fill="#CFCFDA" opacity={0.4 * (1 - u)} />;
      })}
      {markK.o > 0 && <g transform={`translate(${JAR_R.x} ${JAR_R.y - 372}) scale(${markK.s})`} opacity={markK.o}><Mark kind="cross" x={0} y={0} r={60} /></g>}
    </g>
  );
};
// S16 · 337.30 · «وبعدها يدخل انحياز التأكيد: كل مرة تشوفها تقول "شفت؟ في كل مكان!"»
export const S16: React.FC<{t: number}> = ({t}) => (
  <g>
    <JarWorld t={t} />
    <NPill text="انحياز التأكيد" x={1010} y={140} size={56} kind="white" id="c06bias" p={p3(t, T.bias)} />
    <Bubble t={t} at={T.saw} lines={['شفت؟ في كل مكان!']} x={1430} y={290} tx={1120} ty={420} size={64} />
  </g>
);
// S17 · 341.90 · «والمرات اللي ما شفتها فيها ما تنحسب أصلاً» — close on the ✖ jar
const S17CAM: [number, number, number] = [1320, 560, 1.4];
export const S17: React.FC<{t: number}> = ({t}) => (
  <g transform={camT(S17CAM[0], S17CAM[1], S17CAM[2] + 0.04 * ease.inOut(clamp01((t - T.s17) / 2.8)))}>
    <JarWorld t={t} />
  </g>
);

// ─────────────────────────────── S18 · 344.75 · back out: the NAME everywhere — even on our screen
const CASCADE: {x: number; y: number; r: number; s: number}[] = [
  {x: 900, y: 420, r: -8, s: 0.9}, {x: 1300, y: 880, r: 6, s: 0.85}, {x: 1720, y: 470, r: -5, s: 0.8}, {x: 1080, y: 210, r: 7, s: 0.8},
  {x: 820, y: 760, r: 9, s: 0.75}, {x: 1500, y: 330, r: -10, s: 0.75}, {x: 1180, y: 620, r: 4, s: 0.85}, {x: 1720, y: 790, r: 8, s: 0.75},
  {x: 920, y: 580, r: -4, s: 0.75}, {x: 1420, y: 170, r: 5, s: 0.75}, {x: 1580, y: 620, r: -7, s: 0.75}, {x: 1060, y: 900, r: -9, s: 0.75},
  {x: 1660, y: 170, r: 12, s: 1.05}, // the last one: stuck on OUR frame like a sticker
];
const cascadeAt = (i: number) => T.all + 0.6 * Math.pow(i / (CASCADE.length - 1), 0.65);
const S18CAM = (t: number): [number, number, number] => {
  const k = ease.inOut(clamp01((t - (T.s18 + 0.9)) / 4.0));
  return [lerp(960, 1100, k), lerp(540, 560, k), lerp(1.0, 1.12, k)];
};
export const S18: React.FC<{t: number}> = ({t}) => {
  const cam = S18CAM(t);
  const P = {at: T.s18, dur: 0.9, x: YOU_HEAD.x, y: YOU_HEAD.y, r: YOU_HEAD.r, reverse: true};
  const inPortal = t < T.s18 + 0.9;
  const cars: StreetCar[] = QX.map((x) => ({x, paint: 'red'}));
  // where the name pops in the street (world coords)
  const SPOTS: {at: number; x: number; y: number; s: number; k: string}[] = [
    {at: T.bill, x: 1350, y: 230, s: 0.95, k: 'bill'},
    {at: T.plateNo, x: QX[1] - 110, y: CAR_Y + 52, s: 0.55, k: 'plate'},
    {at: T.more, x: 1490, y: 650, s: 0.7, k: 'bus'},
    {at: T.more + 0.15, x: 910, y: 463, s: 0.6, k: 'shop'},
    {at: T.more + 0.3, x: 1020, y: 900, s: 0.6, k: 'phone'},
    {at: T.more + 0.45, x: 1180, y: 945, s: 0.42, k: 'cup'},
  ];
  const stick = clamp01((t - cascadeAt(CASCADE.length - 1)) / 0.165);
  return (
    <g>
      <g transform={inPortal ? portalT(t, P) : undefined}>
        <g transform={camT(cam[0], cam[1], cam[2])}>
          <Street t={t} id="c06st18" cars={cars} red={1} bus cafe youPose={t >= T.all ? 'point' : 'idle'}
            front={<StoryPerson x={930} y={1075} s={0.95} role="woman" prop="phone" rim={CYANRIM} t={t} id="c06pass18" pose="hold" flip />} />
          {SPOTS.map((sp, i) => (
            <Pop key={i} t={t} at={sp.at} x={sp.x} y={sp.y} k={`sp-${sp.k}`} sfx={i === 0 ? 'pop' : 'tick'}>
              <g transform={`translate(${sp.x} ${sp.y}) scale(${sp.s}) translate(${-sp.x} ${-sp.y})`}><NameSticker x={sp.x} y={sp.y} size={56} rot={sp.k === 'cup' ? -6 : 0} /></g>
            </Pop>
          ))}
        </g>
      </g>
      {inPortal && (
        <HeadPortal t={t} id="c06portal18" {...P} rim={GOLD}>
          <g transform={camT(S17CAM[0], S17CAM[1], S17CAM[2] + 0.04)}><JarWorld t={t} /></g>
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

// ─────────────────────────────── S19 + S20 · the like beat — the copies become likes
const LIKE = {x: 1150, y: 470};
const PHONES: [number, number][] = [[1480, 175], [1760, 330], [1770, 640], [1480, 820], [850, 800], [830, 180]];
const ThumbGlyph: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <circle r={46} fill={GOLD} stroke={OUT} strokeWidth={7} />
    <path d="M-20 22 V-4 L-4 -8 L6 -30 Q16 -30 14 -14 L12 -6 H24 Q32 -6 30 4 L26 20 Q24 26 16 26 H-20 Z M-30 -4 H-22 V26 H-30 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
  </g>
);
const LikeStage: React.FC<{t: number}> = ({t}) => (
  <g>
    <NightSky t={t} id="c06sky19" />
    <Rays t={t} id="c06rays19" x={LIKE.x} y={LIKE.y} tone="gold" />
    <Bokeh t={t} n={16} color="#FFD27A" seed={6} />
  </g>
);
// S19 · 350.20 · «وبمناسبة الأشياء اللي تشوفها في كل مكان… زر اللايك»
export const S19: React.FC<{t: number}> = ({t}) => {
  const merged = t >= T.like;
  return (
    <g>
      <LikeStage t={t} />
      {!merged && CASCADE.map((c, i) => {
        const fAt = T.things + i * 0.07;
        const fu = clamp01((t - fAt) / 0.2);
        const sx = Math.abs(Math.cos(fu * Math.PI));
        const isThumb = fu >= 0.5;
        const sw = clamp01((t - (T.like - 0.6 + i * 0.01)) / 0.55);
        const a = sw * Math.PI * 1.2 + i;
        const rad = 360 * (1 - ease.in(sw));
        const x = lerp(c.x, LIKE.x + Math.cos(a) * rad, ease.inOut(sw)), y = lerp(c.y, LIKE.y + Math.sin(a) * rad * 0.7, ease.inOut(sw));
        if (i % 3 === 0) cueSfx('tick', `c06-flipc${i}`, t >= fAt + 0.1 && t < fAt + 0.3, c.x, {at: fAt + 0.1, hit: 0.02});
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${sx * (isThumb ? 1 - 0.4 * sw : c.s)} ${isThumb ? 1 - 0.4 * sw : c.s})`}>
            {isThumb ? <ThumbGlyph s={1.1} /> : <NameSticker x={0} y={0} size={56} rot={c.r} peel={i === CASCADE.length - 1} />}
          </g>
        );
      })}
      <RevealRing t={t} at={T.like} x={LIKE.x} y={LIKE.y} r={260} color={GOLD} boom={false} />
      <LikeButton t={t} at={T.like} press={T.press} x={LIKE.x} y={LIKE.y} size={230} id="c06like" />
    </g>
  );
};
// S20 · 353.60 · «اللي تحت المقطع، طقه الحين، لأنه هو اللي يوصّل المقطع لغيرك»
export const S20: React.FC<{t: number}> = ({t}) => (
  <g>
    <LikeStage t={t} />
    <LikeButton t={t} at={T.like} press={T.press} x={LIKE.x} y={LIKE.y} size={230} id="c06like" />
    <DownArrows t={t} at={T.under} x={LIKE.x} y={LIKE.y + 230} id="c06down" />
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
    {PHONES.map(([px, py], i) => {
      const at = T.share + i * 0.12;
      const lightAt = T.share + 0.4 + i * 0.16;
      const k = ease.out(clamp01((t - at) / 0.5));
      const lit = clamp01((t - lightAt) / 0.2);
      const q = popRef(clamp01(p3(t, T.share - 0.2 + i * 0.06)));
      if (t < T.share - 0.2 + i * 0.06) return null;
      if (i < 2 || i === 4) cueSfx('ding', `c06-viewer${i}`, t >= lightAt && t < lightAt + 0.2, px, {at: lightAt, hit: 0.02});
      const mx = (LIKE.x + px) / 2, my = Math.min(LIKE.y, py) - 160;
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

// ─────────────────────────────── S21 · 357.30 · back to the board — the red car snaps into socket 5, glide to 6
const BOARD21 = {...BOARD, focus: [{at: T.s21 - 0.6, n: 5, dur: 0.1}, {at: T.next, n: 6, dur: 1.1}]} as Omit<BrainBoardProps, 't' | 'id'>;
export const S21: React.FC<{t: number}> = ({t}) => {
  cueSfx('whoosh', 'c06-glide', t >= T.next && t < T.next + 0.3, 960, {at: T.next, hit: 0.3});
  return <BoardStage t={t} id="c06b21" board={BOARD21} />;
};
