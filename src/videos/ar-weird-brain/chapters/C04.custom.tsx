// Custom shots for C04 «الأغنية العالقة» (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning
// the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
import React from 'react';
import {staticFile} from 'remotion';
import {clamp01, ease, flyOut, lerp, popRef, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, GridFloor, NightSky, NPill, RevealRing, Sparkle, WordPop, textWidth} from '../../../kit/night';
import type {PopWord} from '../../../kit/night';
import {Bokeh, CountNumber, Flash, HeroObject, Rays} from '../../../kit/night-fx';
import {Flag, HoloRing, ScienceWorld, StoryPerson, StoryPropIcon} from '../../../kit/night-worlds';
import type {StoryRole} from '../../../kit/night-worlds';
import {MysteryBox} from '../../../kit/night-props';
import {Spotlight} from '../../../kit/night-story';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {ArtIcon, BoardStage, HeadPortal, MindWorld, YouPerson, portalT} from '../shared';
import type {BrainBoardProps} from '../shared';
import boardJson from '../../../../videos/ar-weird-brain/board.json';

const BOARD = boardJson as unknown as Omit<BrainBoardProps, 't' | 'id'>;

const T = {
  s1: 162.82, // «الأغنية العالقة» (title)
  aliqa: 163.54, // «العالقة»
  s2: 164.04, // «تسمع إعلان»
  ad: 164.66, // «إعلان»
  ten: 165.1, // «عشر ثواني»
  stop: 166.66, // «وبس»
  last: 167.42, // «هذا كان آخر يوم»
  lived: 168.5, // «عشته»
  peace: 169.12, // «بسلام»
  s3: 169.52, // «الإعلان صار»
  lives: 170.5, // «ساكن»
  head: 171.0, // «في راسك»
  s4: 171.36, // «يعيد نفسه»
  shop: 172.4, // «وانت تسوق»
  study: 173.08, // «وانت تذاكر»
  sleep: 174.14, // «وانت تحاول تنام»
  sleep2: 175.04, // «تنام»
  s5: 175.42, // «بالألماني»
  worm: 176.58, // «دودة»
  udhn: 176.94, // «الأذن»
  sci: 177.34, // «والعلماء»
  name: 178.7, // «صور موسيقية لا إرادية»
  s6: 180.42, // «وحسب»
  survey: 180.76, // «استطلاع»
  more: 181.74, // «أكثر من»
  n90: 182.46, // «90%»
  people: 183.46, // «من الناس»
  stick: 183.88, // «تعلق في راسهم»
  week: 185.3, // «مرة في الأسبوع على الأقل»
  s7: 186.82, // «الحل؟»
  laugh: 187.42, // «لا تضحك»
  gum: 188.22, // «علكة»
  s8: 188.86, // «الدكتور»
  beaman: 189.46, // «فيل بيمان»
  reading: 190.26, // «جامعة ريدينغ»
  brit: 191.04, // «البريطانية»
  exp: 191.72, // «سوى تجربة»
  s9: 192.62, // «سمّع الناس»
  sticky: 193.5, // «أغاني لاصقة»
  half: 194.46, // «ونص منهم»
  chew: 195.44, // «مضغوا علكة»
  s10: 196.64, // «النتيجة»
  chewed: 198.09, // «اللي مضغوا العلكة»
  hear: 199.4, // «يسمعون»
  less: 201.04, // «أقل»
  third: 202.28, // «بمقدار الثلث»
  s11: 202.74, // «ليش؟»
  dive: 203.36, // «لأن» (HeadPortal)
  plays: 204.26, // «تشتغل في راسك»
  s12: 205.2, // «عضلات الكلام»
  tongue: 206.7, // «اللسان»
  jaw: 207.5, // «والفك»
  together: 208.02, // «تشتغل معها»
  light: 209.52, // «خفيف جداً»
  hum: 210.91, // «تدندن بصمت»
  unaware: 212.3, // «بدون ما تحس»
  s13: 213.22, // «والعلكة»
  works: 213.96, // «تشغّل»
  wreck: 215.12, // «فتخرّب»
  rehearsal: 216.54, // «البروفة»
  s14: 217.5, // «يعني الحل العلمي» (reverse portal)
  sol: 218.22, // «الحل العلمي»
  wont: 219.28, // «ما تبي تطلع»
  gum2: 220.44, // «علكة»
  riyal: 220.74, // «بريالين»
  s15: 220.95,
};

const PINK = '#FF6FB5';
const CYAN = '#57D9FA';
const GREEN = '#5BE38A';
const GOLD = '#FCC018';
const RED = '#FF4A5E';
const OUT = '#14101C';
const CYANRIM = '#7FD8FF';
const AISLE = 'ar-weird-brain/bg/supermarket-aisle.jpg';
const STUDY = 'ar-weird-brain/bg/study-table.jpg';
const BED = 'ar-weird-brain/bg/bedroom-2am.jpg';

// ─────────────────────────────── local helpers
const pop = (t: number, at: number) => popRef(clamp01((t - at) / 0.3));
const sfx = (kind: string, key: string, t: number, at: number, x = 960, hit = 0.1) =>
  cueSfx(kind as Parameters<typeof cueSfx>[0], key, t >= at && t < at + 0.3, x, {at, hit});

/** WordPop centred on cx (Arabic: right edge computed from the real word widths + WordPop's own gaps) — from C03 */
const Centered: React.FC<{t: number; id: string; words: PopWord[]; y: number; size: number; cx?: number; out?: number}> = ({t, id, words, y, size, cx = 960, out}) => {
  const ws = words.map((w) => textWidth(w.w, size));
  let total = 0;
  ws.forEach((w, i) => { total += w + (i < ws.length - 1 ? Math.max(size * 0.2, 0.085 * (w + ws[i + 1])) : 0); });
  return <WordPop t={t} id={id} words={words} y={y} size={size} right={cx + total / 2} out={out} />;
};
/** scale-around-a-point camera — from C03 */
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
/** YouPerson's own breathing offset (same formula as the shared piece) so overlays stay glued to his head */
const youBob = (t: number, id: string) => Math.sin(t * 2 + ((id.length * 1.7) % 6.28)) * 3;

/** a pink music note glyph (≈ 60 px tall at s 1), head at (0, 10) */
const Note: React.FC<{x: number; y: number; s?: number; c?: string; rot?: number; o?: number}> = ({x, y, s = 1, c = PINK, rot = 0, o = 1}) => {
  if (o <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <path d="M12 8 V-34 Q30 -26 30 -6" fill="none" stroke={OUT} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 8 V-34 Q30 -26 30 -6" fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx={0} cy={10} rx={16} ry={12} transform="rotate(-22 0 10)" fill={c} stroke={OUT} strokeWidth={5} />
      <ellipse cx={-5} cy={5} rx={6} ry={3} transform="rotate(-22 0 10)" fill="#FFFFFF" opacity={0.65} />
    </g>
  );
};

/** the LOOP: notes orbiting an ellipse with a ⟳ arrow; `a` = rotation angle; `lose` fades a third of the notes */
const NoteRing: React.FC<{x: number; y: number; rx: number; ry: number; a: number; n?: number; s?: number; o?: number; lose?: number; sticky?: number; c?: string}> = ({
  x, y, rx, ry, a, n = 8, s = 1, o = 1, lose = 0, sticky = 0, c = PINK,
}) => {
  if (o <= 0.01) return null;
  const items = Array.from({length: n}, (_, i) => {
    const ang = a + (i * 2 * Math.PI) / n;
    return {i, ang, d: Math.sin(ang), px: x + Math.cos(ang) * rx, py: y + Math.sin(ang) * ry};
  }).sort((p, q) => p.d - q.d);
  const aa = a + Math.PI / n;
  const ax = x + Math.cos(aa) * rx, ay = y + Math.sin(aa) * ry;
  const dir = (Math.atan2(Math.cos(aa) * ry, -Math.sin(aa) * rx) * 180) / Math.PI;
  return (
    <g opacity={o}>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke={c} strokeWidth={16 * s} opacity={0.28} filter="blur(8px)" />
      {sticky > 0 && <ellipse cx={x} cy={y + 4 * s} rx={rx} ry={ry} fill="none" stroke={GOLD} strokeWidth={9 * s} opacity={0.55 * sticky} />}
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke={c} strokeWidth={4 * s} opacity={0.7} strokeDasharray={`${14 * s} ${10 * s}`} />
      <g transform={`translate(${ax} ${ay}) rotate(${dir}) scale(${s})`}>
        <path d="M-14 -13 L12 0 L-14 13 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      </g>
      {items.map((p) => {
        const lost = p.i >= Math.ceil((n * 2) / 3) ? lose : 0;
        return <Note key={p.i} x={p.px} y={p.py} s={s * (0.82 + 0.22 * (p.d + 1) / 2)} c={c} rot={Math.sin(p.ang * 2) * 12} o={(0.6 + 0.4 * (p.d + 1) / 2) * (1 - lost)} />;
      })}
    </g>
  );
};

/** the EARWORM: a glossy pink worm of note-head segments from (x0,y0) toward (x1,y1); ext 0..1 = how far it is out */
const Worm: React.FC<{t: number; x0: number; y0: number; x1: number; y1: number; ext: number; r: number; id: string; n?: number; wig?: number}> = ({t, x0, y0, x1, y1, ext, r, id, n = 8, wig = 1}) => {
  if (ext <= 0.01) return null;
  const g = uid('c04worm', id);
  const len = Math.hypot(x1 - x0, y1 - y0), px = -(y1 - y0) / len, py = (x1 - x0) / len;
  const P = (u: number): [number, number] => {
    const sw = Math.sin(u * Math.PI * 2 - t * 6) * r * 0.55 * wig * u;
    const bow = Math.sin(u * Math.PI) * len * 0.12;
    return [lerp(x0, x1, u) + px * (sw + bow), lerp(y0, y1, u) + py * (sw + bow)];
  };
  const segs = Array.from({length: n}, (_, i) => {
    const u = (ext * i) / (n - 1);
    const [sx, sy] = P(u);
    return {sx, sy, rr: r * (0.55 + 0.45 * (i / (n - 1)))};
  });
  const head = segs[n - 1];
  const [hx, hy] = [head.sx, head.sy];
  const blink = (t * 0.7 + 0.3) % 1 > 0.94 ? 0.25 : 1;
  return (
    <g>
      <defs>
        <radialGradient id={`${g}f`} cx="0.4" cy="0.35" r="0.7"><stop offset="0" stopColor="#FFC4E1" /><stop offset="0.55" stopColor={PINK} /><stop offset="1" stopColor="#C2367E" /></radialGradient>
      </defs>
      <polyline points={segs.map((q) => `${q.sx},${q.sy}`).join(' ')} fill="none" stroke={PINK} strokeWidth={r * 2.6} strokeLinecap="round" strokeLinejoin="round" opacity={0.35} filter="blur(14px)" />
      {segs.map((q, i) => (
        <g key={i}>
          <ellipse cx={q.sx} cy={q.sy} rx={q.rr * 1.12} ry={q.rr} transform={`rotate(-22 ${q.sx} ${q.sy})`} fill={`url(#${g}f)`} stroke={OUT} strokeWidth={Math.max(4, r * 0.12)} />
          <ellipse cx={q.sx - q.rr * 0.3} cy={q.sy - q.rr * 0.4} rx={q.rr * 0.38} ry={q.rr * 0.16} transform={`rotate(-22 ${q.sx} ${q.sy})`} fill="#FFFFFF" opacity={0.6} />
        </g>
      ))}
      {/* the note-flag antenna + the two glowing dot eyes */}
      <path d={`M${hx + r * 0.5} ${hy - r * 0.6} V${hy - r * 2.0} Q${hx + r * 1.25} ${hy - r * 1.7} ${hx + r * 1.2} ${hy - r * 1.1}`} fill="none" stroke={OUT} strokeWidth={r * 0.3} strokeLinecap="round" />
      <path d={`M${hx + r * 0.5} ${hy - r * 0.6} V${hy - r * 2.0} Q${hx + r * 1.25} ${hy - r * 1.7} ${hx + r * 1.2} ${hy - r * 1.1}`} fill="none" stroke={PINK} strokeWidth={r * 0.13} strokeLinecap="round" />
      {[-1, 1].map((k) => (
        <g key={k}>
          <circle cx={hx + k * r * 0.36} cy={hy - r * 0.08} r={r * 0.24} fill="#FFFFFF" opacity={0.5} filter="blur(3px)" />
          <ellipse cx={hx + k * r * 0.36} cy={hy - r * 0.08} rx={r * 0.15} ry={r * 0.15 * blink} fill="#FFFFFF" stroke={OUT} strokeWidth={r * 0.06} />
        </g>
      ))}
    </g>
  );
};

/** a giant stylised ear (dark with a glowing pink rim); the canal sits at (-0.04h, 0.02h) */
const Ear: React.FC<{x: number; y: number; h: number; id: string; t: number}> = ({x, y, h, id, t}) => {
  const g = uid('c04ear', id);
  const outer = 'M-0.05 -0.5 C0.3 -0.52 0.42 -0.18 0.3 0.06 C0.22 0.22 0.12 0.26 0.1 0.38 C0.08 0.5 -0.06 0.56 -0.16 0.46 C-0.24 0.36 -0.22 0.24 -0.2 0.14 C-0.3 -0.06 -0.32 -0.48 -0.05 -0.5 Z';
  const pulse = 0.75 + 0.25 * Math.sin(t * 3);
  return (
    <g transform={`translate(${x} ${y}) scale(${h})`}>
      <defs><filter id={`${g}b`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={0.03} /></filter></defs>
      <path d={outer} fill="none" stroke={PINK} strokeWidth={0.06} opacity={0.55 * pulse} filter={`url(#${g}b)`} />
      <path d={outer} fill="#2A1238" stroke={OUT} strokeWidth={0.022} strokeLinejoin="round" />
      <path d={outer} fill="none" stroke={PINK} strokeWidth={0.01} transform="scale(0.96)" opacity={0.9} />
      <path d="M-0.08 -0.38 C0.18 -0.4 0.27 -0.15 0.17 0.02 C0.1 0.13 0.0 0.13 0.0 0.25" fill="none" stroke={PINK} strokeWidth={0.022} strokeLinecap="round" opacity={0.85} />
      <path d="M-0.14 -0.22 C0.0 -0.26 0.1 -0.14 0.06 -0.06" fill="none" stroke="#C85A9A" strokeWidth={0.016} strokeLinecap="round" opacity={0.7} />
      <ellipse cx={-0.04} cy={0.02} rx={0.07} ry={0.09} fill="#080410" stroke={OUT} strokeWidth={0.012} />
      <path d="M-0.18 -0.4 C-0.1 -0.46 0.04 -0.46 0.12 -0.4" fill="none" stroke="#FFFFFF" strokeWidth={0.014} strokeLinecap="round" opacity={0.4} />
    </g>
  );
};

/** dark supermarket bokeh backdrop (pink + cyan) for the close shots */
const AisleBokeh: React.FC<{t: number; id: string}> = ({t, id}) => {
  const g = uid('c04aisle', id);
  return (
    <g>
      <defs>
        <linearGradient id={`${g}g`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2A0E3E" /><stop offset="1" stopColor="#0A2438" /></linearGradient>
      </defs>
      <rect x={-200} y={-200} width={2320} height={1480} fill={`url(#${g}g)`} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect key={i} x={i < 4 ? -60 + i * 70 : 1560 + (i - 4) * 80} y={140 + (i % 4) * 210} width={260} height={120} rx={20}
          fill={[PINK, CYAN, '#FFB547', GREEN][i % 4]} opacity={0.22} filter="blur(22px)" />
      ))}
      <Bokeh t={t} n={22} color={PINK} seed={4} />
      <Bokeh t={t} n={16} color={CYAN} seed={9} />
    </g>
  );
};

/** a tiny house with a lit window + a doormat (ground at 0,0, ≈ 180 wide at s 1) */
const House: React.FC<{x: number; y: number; s: number; t: number}> = ({x, y, s, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-110} width={40} height={30} rx={4} fill="#5A3A7A" stroke={OUT} strokeWidth={6} />
    <rect x={-72} y={-100} width={144} height={100} rx={6} fill="#3E2A6E" stroke={OUT} strokeWidth={7} />
    <path d="M-92 -94 L0 -172 L92 -94 Z" fill="#E23A6E" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-60 -110 L0 -158" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.35} />
    <rect x={-56} y={-82} width={44} height={38} rx={4} fill="#FFD86A" opacity={0.5 + 0.15 * Math.sin(t * 5)} filter="blur(8px)" />
    <rect x={-54} y={-80} width={40} height={34} rx={4} fill="#FFE58A" stroke={OUT} strokeWidth={5} />
    <path d="M-34 -80 V-46 M-54 -63 H-14" stroke={OUT} strokeWidth={4} />
    <rect x={14} y={-64} width={36} height={64} rx={6} fill="#8A4A2A" stroke={OUT} strokeWidth={5} />
    <circle cx={42} cy={-32} r={3.5} fill={GOLD} />
    <rect x={4} y={-4} width={58} height={10} rx={4} fill={PINK} stroke={OUT} strokeWidth={3} />
  </g>
);

/** a white dove (flap = wing phase) */
const Dove: React.FC<{x: number; y: number; s: number; flap: number; rot?: number}> = ({x, y, s, flap, rot = -20}) => {
  const w = Math.sin(flap) * 40;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <g transform={`rotate(${-w - 10} -6 -8)`}><path d="M-6 -8 C-30 -70 -70 -86 -96 -78 C-70 -60 -50 -30 -20 -4 Z" fill="#EDEAF6" stroke={OUT} strokeWidth={5} strokeLinejoin="round" /></g>
      <path d="M-40 0 L-74 -12 L-70 14 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <ellipse cx={0} cy={0} rx={46} ry={20} fill="#FFFFFF" stroke={OUT} strokeWidth={5} />
      <circle cx={40} cy={-12} r={15} fill="#FFFFFF" stroke={OUT} strokeWidth={5} />
      <path d="M54 -14 L68 -8 L54 -4 Z" fill={GOLD} stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
      <circle cx={44} cy={-15} r={2.6} fill={OUT} />
      <g transform={`rotate(${w + 10} 4 -8)`}><path d="M4 -8 C-10 -76 -40 -100 -70 -100 C-50 -76 -30 -40 -8 -2 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={5} strokeLinejoin="round" /></g>
    </g>
  );
};

/** the British flag on a pole (rises like the kit Flag) */
const UnionJack: React.FC<{t: number; at: number; x: number; y: number; size?: number; id: string}> = ({t, at, x, y, size = 110, id}) => {
  sfx('swish', `c04-uk-${id}`, t, at, x);
  const p = ease.out(clamp01((t - at) / 0.3));
  if (p <= 0) return null;
  const g = uid('c04uk', id);
  const pole = size * 2.1, top = y - pole * p, fw = size, fh = size * 0.6;
  const wave = Math.sin(t * 4) * 3;
  return (
    <g>
      <rect x={x - 4} y={top} width={8} height={y - top} rx={4} fill="#E9E6E0" stroke={OUT} strokeWidth={2} />
      <circle cx={x} cy={top} r={8} fill="#F5C223" />
      <g transform={`translate(${x + 4} ${top + 8}) skewY(${wave * 0.5}) scale(${fw / 150} ${fh / 90})`}>
        <defs><clipPath id={`${g}c`}><rect x={0} y={0} width={150} height={90} /></clipPath></defs>
        <g clipPath={`url(#${g}c)`}>
          <rect x={0} y={0} width={150} height={90} fill="#1F3C88" />
          <path d="M0 0 L150 90 M150 0 L0 90" stroke="#FFFFFF" strokeWidth={18} />
          <path d="M0 0 L150 90 M150 0 L0 90" stroke="#D0283A" strokeWidth={6} />
          <path d="M75 0 V90 M0 45 H150" stroke="#FFFFFF" strokeWidth={30} />
          <path d="M75 0 V90 M0 45 H150" stroke="#D0283A" strokeWidth={18} />
        </g>
        <rect x={0} y={0} width={150} height={90} fill="none" stroke={OUT} strokeWidth={4} />
      </g>
    </g>
  );
};

/** the TONGUE performer (base at 0,0, ≈ 150 × 230) */
const Tongue: React.FC<{x: number; y: number; s?: number; lean?: number; sq?: number; id: string}> = ({x, y, s = 1, lean = 0, sq = 1, id}) => {
  const g = uid('c04tg', id);
  return (
    <g transform={`translate(${x} ${y}) rotate(${lean}) scale(${s} ${s * sq})`}>
      <defs><radialGradient id={`${g}f`} cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#FFB8CF" /><stop offset="0.6" stopColor="#FF7FA8" /><stop offset="1" stopColor="#D9487A" /></radialGradient></defs>
      <ellipse cx={0} cy={-115} rx={100} ry={140} fill={PINK} opacity={0.3} filter="blur(20px)" />
      <path d="M-72 0 C-84 -110 -64 -230 0 -230 C64 -230 84 -110 72 0 Z" fill={`url(#${g}f)`} stroke={OUT} strokeWidth={8} />
      <path d="M0 -36 V-186" stroke="#C23A6E" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
      <path d="M-44 -60 C-54 -130 -42 -186 -16 -200" fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.5} />
    </g>
  );
};

/** the JAW performer: lower + upper teeth rows (base at 0,0, ≈ 240 wide); open 0..1 lifts the upper row */
const Jaw: React.FC<{x: number; y: number; s?: number; open: number; id: string}> = ({x, y, s = 1, open, id}) => {
  const g = uid('c04jw', id);
  const gap = 8 + 74 * open;
  const teeth = (y0: number, down: boolean) =>
    [-90, -54, -18, 18, 54, 90].map((tx) => (
      <rect key={tx} x={tx - 16} y={down ? y0 : y0 - 36} width={32} height={36} rx={9} fill="#FFFFFF" stroke={OUT} strokeWidth={5} />
    ));
  const upY = -80 - gap; // bottom of the upper teeth
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><linearGradient id={`${g}b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF8E6" /><stop offset="1" stopColor="#E2D6B8" /></linearGradient></defs>
      <ellipse cx={0} cy={-120} rx={170} ry={150} fill={GOLD} opacity={0.22} filter="blur(22px)" />
      {/* lower jaw */}
      {teeth(-80, true)}
      <path d="M-124 -46 H124 Q124 0 0 0 Q-124 0 -124 -46 Z" fill={`url(#${g}b)`} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-108 -38 H108" stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
      {/* upper jaw */}
      {teeth(upY, false)}
      <path d={`M-124 ${upY - 36} H124 Q124 ${upY - 86} 0 ${upY - 86} Q-124 ${upY - 86} -124 ${upY - 36} Z`} fill={`url(#${g}b)`} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M-108 ${upY - 44} H108`} stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
      <path d={`M-80 ${upY - 70} Q0 ${upY - 80} 80 ${upY - 70}`} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.7} />
    </g>
  );
};

/** a green chewing-gum stick (centre 0,0, 140 × 44); sq squashes it */
const GumStick: React.FC<{x: number; y: number; s?: number; rot?: number; sq?: number}> = ({x, y, s = 1, rot = 0, sq = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * (2 - sq)} ${s * sq})`}>
    <rect x={-80} y={-30} width={160} height={60} rx={20} fill={GREEN} opacity={0.4} filter="blur(10px)" />
    <rect x={-70} y={-22} width={140} height={44} rx={12} fill={GREEN} stroke={OUT} strokeWidth={6} />
    <rect x={-70} y={4} width={140} height={10} fill="#2FA866" opacity={0.7} />
    <rect x={-58} y={-15} width={86} height={7} rx={3.5} fill="#FFFFFF" opacity={0.6} />
  </g>
);

/** the music stand with the pink note sheet (base at 0,0); rot topples it around the base */
const MusicStand: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 -8 L-70 0 M0 -8 L70 0 M0 -8 L0 -250" stroke={OUT} strokeWidth={16} strokeLinecap="round" />
    <path d="M0 -8 L-70 0 M0 -8 L70 0 M0 -8 L0 -250" stroke="#8A8FB0" strokeWidth={7} strokeLinecap="round" />
    <g transform="translate(0 -300) rotate(-6)">
      <rect x={-120} y={-80} width={240} height={160} rx={12} fill="#FFF4FA" stroke={OUT} strokeWidth={8} />
      {[-42, -14, 14, 42].map((ly) => <path key={ly} d={`M-96 ${ly} H96`} stroke="#E8A6C8" strokeWidth={4} />)}
      <Note x={-60} y={-6} s={0.8} />
      <Note x={0} y={-24} s={0.8} />
      <Note x={58} y={4} s={0.8} />
      <rect x={-130} y={72} width={260} height={18} rx={6} fill="#5A5F80" stroke={OUT} strokeWidth={6} />
    </g>
  </g>
);

// ─────────────────────────────── S1 · 162.82 · «الأغنية العالقة» — the board, socket 3 lights
export const S1: React.FC<{t: number}> = ({t}) => {
  const fo = flyOut(t, 163.95, 0, 1);
  return (
    <BoardStage t={t} id="c04b1" board={BOARD}>
      <g transform={`translate(${fo.dx} ${fo.dy})`} opacity={fo.o}>
        <Centered t={t} id="c04t1" y={950} size={120} words={[{w: 'الأغنية', at: T.s1}, {w: 'العالقة', at: T.aliqa, tone: 'gold'}]} />
      </g>
    </BoardStage>
  );
};

// ─────────────────────────────── S2 · 164.04 · the supermarket: a 10-second ad, the last peaceful day
const WALK = {x0: 1260, x1: 880, y: 1010, s: 1.25};
const SPK = {x: 1420, y: 200};
const youX2 = (t: number) => moveTo(t, T.s2, WALK.x0, WALK.x1, 2.5);
const head2 = (t: number): [number, number] => [youX2(t), WALK.y + (-330 + youBob(t, 'c04you2')) * WALK.s];
export const S2: React.FC<{t: number}> = ({t}) => {
  const [hx, hy] = head2(t);
  // camera: slow pan with him, then the punch-in on his head as the note slips in
  const [ccx, ccy, cz] = camKeys(t, [[T.s2, 1010, 560, 1.03], [T.last, 930, 560, 1.12], [T.last + 0.5, 880, 620, 2.0], [T.peace + 0.5, 880, 630, 2.08]]);
  const playing = t >= T.ad && t < T.stop;
  const spkPulse = playing ? 1 + 0.05 * Math.abs(Math.sin((t - T.ad) * 9)) : 1;
  // the ribbon of pink notes pouring out of the speaker
  const ribbon: React.ReactNode[] = [];
  for (let i = 0; i < 18; i++) {
    const bt = T.ad + i * 0.11;
    if (bt > T.stop) break;
    const a = t - bt;
    if (a < 0 || a > 2.4) continue;
    const fade = clamp01(a / 0.15) * (1 - clamp01((a - 1.9) / 0.5)) * (t > T.stop ? 1 - clamp01((t - T.stop) / 0.3) : 1);
    const nx = SPK.x - 60 - a * 330, ny = SPK.y + 70 + a * 120 + Math.sin(a * 4 + i * 0.7) * 46;
    ribbon.push(<Note key={i} x={nx} y={ny} s={1.1 + 0.2 * Math.sin(i)} rot={Math.sin(a * 3 + i) * 16} o={fade} />);
  }
  // the last note drifts down into his ear
  const [lx, ly] = move(t, T.stop, [SPK.x - 70, SPK.y + 90], [hx - 34, hy + 14], 1.0, ease.inOut);
  const lsway = t < T.stop + 1.0 ? Math.sin((t - T.stop) * 5) * 26 * (1 - clamp01((t - T.stop) / 1.0)) : 0;
  const slurp = clamp01((t - (T.stop + 0.95)) / 0.3);
  const ringK = clamp01((t - T.ten) / 1.5);
  const ringO = clamp01((t - T.ten + 0.1) / 0.2) * (1 - clamp01((t - T.stop - 0.15) / 0.25));
  // the old-photo moment
  const sep = ease.inOut(clamp01((t - T.lived) / 0.45));
  const dove = clamp01((t - T.peace) / 1.0);
  sfx('pop', 'c04-ring', t, T.ten, SPK.x);
  return (
    <g>
      <rect x={-50} y={-50} width={2020} height={1180} fill="#140A20" />
      <g transform={`translate(960 540) rotate(${-2.5 * sep}) scale(${1 - 0.1 * sep}) translate(-960 -540)`}>
        <g style={{filter: sep > 0 ? `sepia(${0.85 * sep}) saturate(${1 - 0.25 * sep}) contrast(${1 + 0.05 * sep})` : undefined}}>
          <g transform={camT(ccx, ccy, cz)}>
            <PlateWorld t={t} src={AISLE} id="c04aisle" look="natural" from={{x: 0.5, y: 0.5, s: 1.02}} to={{x: 0.5, y: 0.5, s: 1.02}} />
            <PlateFx t={t} kind="dust" density={0.5} color="#BFEFFF" />
            {/* the ceiling speaker on its rod */}
            <rect x={SPK.x - 7} y={-80} width={14} height={SPK.y - 10} fill="#6A6F88" stroke={OUT} strokeWidth={4} />
            {playing && <circle cx={SPK.x} cy={SPK.y} r={120} fill={PINK} opacity={0.25 + 0.1 * Math.sin(t * 9)} filter="blur(24px)" />}
            <g transform={`translate(${SPK.x} ${SPK.y}) scale(${spkPulse})`}><ArtIcon name="ceiling-speaker" s={190} /></g>
            {ringO > 0 && (
              <g opacity={ringO}>
                <circle cx={SPK.x} cy={SPK.y} r={128} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.25} />
                <circle cx={SPK.x} cy={SPK.y} r={128} fill="none" stroke={GOLD} strokeWidth={10} strokeLinecap="round" pathLength={1}
                  strokeDasharray={`${ringK} 1`} transform={`rotate(-90 ${SPK.x} ${SPK.y})`} />
              </g>
            )}
            {ribbon}
            <YouPerson t={t} id="c04you2" x={youX2(t)} y={WALK.y} s={WALK.s} flip pose={t < T.s2 + 2.4 ? 'walk' : t < T.stop + 1.1 ? 'idle' : 'shock'} walk={t < T.s2 + 2.4} />
            {t >= T.stop && slurp < 1 && <Note x={lx + lsway} y={ly} s={1.3 * (1 - slurp)} rot={-10} o={1} />}
            {slurp > 0 && slurp < 1 && <Sparkle x={hx - 34} y={hy + 14} r={22 * (1 - slurp)} o={1 - slurp} color={PINK} />}
          </g>
        </g>
        {ringO > 0 && (
          <g opacity={ringO}>
            <NPill text="عشر ثواني" x={960 + (SPK.x - ccx) * cz} y={540 + (SPK.y + 190 - ccy) * cz} size={48} kind="white" id="c04ten" p={(t - T.ten) / 0.3} />
          </g>
        )}
        {sep > 0 && (
          <g opacity={sep}>
            <defs>
              <radialGradient id="c04vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stopColor="#2A1A08" stopOpacity="0" /><stop offset="1" stopColor="#2A1A08" stopOpacity="0.6" /></radialGradient>
            </defs>
            <rect x={0} y={0} width={1920} height={1080} fill="url(#c04vig)" />
            <path d="M-40 -40 H1960 V1120 H-40 Z M44 44 V1036 H1876 V44 Z" fill="#F7F1E4" fillRule="evenodd" stroke={OUT} strokeWidth={6} />
          </g>
        )}
      </g>
      {dove > 0 && dove < 1 && <Dove x={lerp(1380, 700, ease.inOut(dove))} y={lerp(700, -160, ease.in(dove))} s={1.5} flap={t * 22} rot={-28} />}
    </g>
  );
};

// ─────────────────────────────── S3 · 169.52 · «الإعلان صار ساكن في راسك» — the see-through head, a house inside
export const S3: React.FC<{t: number}> = ({t}) => {
  const S = 2.5, X = 900, Y = 1330;
  const hy = Y + (-330 + youBob(t, 'c04you3')) * S, hr = 78 * S;
  const z = lerp(1.0, 1.06, ease.inOut(clamp01((t - T.s3) / 2)));
  const glass = ease.out(clamp01((t - T.s3 - 0.05) / 0.4));
  const hq = pop(t, T.lives);
  const ringO = clamp01((t - T.head) / 0.3);
  sfx('pop', 'c04-house', t, T.lives, X);
  sfx('sparkle', 'c04-glass', t, T.s3 + 0.05, X);
  return (
    <g transform={`translate(${X} ${hy}) scale(${z}) translate(${-X} ${-hy})`}>
      <AisleBokeh t={t} id="c04ab3" />
      <YouPerson t={t} id="c04you3" x={X} y={Y} s={S} />
      {glass > 0 && (
        <g>
          <defs><clipPath id="c04glass3"><circle cx={X} cy={hy} r={hr * 0.93} /></clipPath></defs>
          <circle cx={X} cy={hy} r={hr * 1.05} fill={PINK} opacity={0.35 * glass} filter="blur(18px)" />
          <circle cx={X} cy={hy} r={hr * 0.93} fill="#140A30" opacity={0.92 * glass} />
          <g clipPath="url(#c04glass3)" opacity={glass}>
            <circle cx={X - 60} cy={hy - 70} r={hr * 0.5} fill={CYAN} opacity={0.12} filter="blur(20px)" />
            {hq.o > 0 && (
              <g transform={`translate(${X} ${hy + 120}) scale(${hq.s})`} opacity={hq.o}>
                <ellipse cx={0} cy={2} rx={130} ry={14} fill="#000" opacity={0.4} />
                <House x={0} y={0} s={1.0} t={t} />
                <Note x={60} y={-8} s={0.8} rot={-8} />
              </g>
            )}
            <NoteRing x={X} y={hy - 60} rx={140} ry={40} a={(t - T.head) * 2.2} n={6} s={0.85} o={ringO} />
          </g>
          <circle cx={X} cy={hy} r={hr * 0.93} fill="none" stroke={PINK} strokeWidth={8} opacity={glass} />
          <path d={`M${X - hr * 0.6} ${hy - hr * 0.55} A${hr * 0.8} ${hr * 0.8} 0 0 1 ${X + hr * 0.1} ${hy - hr * 0.86}`} fill="none" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" opacity={0.4 * glass} />
        </g>
      )}
    </g>
  );
};

// ─────────────────────────────── S4 · 171.36 · «يعيد نفسه… وانت تسوق، وانت تذاكر، وانت تحاول تنام»
const PANEL = {w: 540, h: 820, y: 130};
const PANELS = [
  {x: 1540, at: T.shop - 0.15, img: AISLE, kind: 'shop' as const},
  {x: 960, at: T.study - 0.15, img: STUDY, kind: 'study' as const},
  {x: 380, at: T.sleep - 0.15, img: BED, kind: 'bed' as const},
];
const ringAng = (t: number, fast = 0) => t * 2.4 + fast * Math.max(0, t - T.sleep2) * 2.4;
const panelHead = (kind: 'shop' | 'study' | 'bed', x: number, t: number): [number, number] => {
  if (kind === 'shop') return [x, 900 + (-330 + youBob(t, 'c04p-shop')) * 1.0];
  if (kind === 'study') return [x - 80, 900 + (-330 + youBob(t, 'c04p-study')) * 1.0];
  return [x - 232 * 0.68, 905 - 226 * 0.68];
};
const Panel: React.FC<{t: number; i: number}> = ({t, i}) => {
  const P = PANELS[i];
  const k = ease.out(clamp01((t - P.at) / 0.45));
  if (k <= 0) return null;
  const px = lerp(P.x + 360, P.x, k);
  const g = `c04pan${i}`;
  const L = px - PANEL.w / 2;
  const scroll = P.kind === 'shop' ? ((t * 60) % 200) : 0;
  const [hx, hy] = panelHead(P.kind, px, t);
  const lit = P.kind === 'bed' ? clamp01((t - T.sleep2) / 0.3) : 0;
  sfx('swoosh', `c04-panel${i}`, t, P.at, P.x, 0.2);
  return (
    <g opacity={k}>
      <defs><clipPath id={`${g}c`}><rect x={L} y={PANEL.y} width={PANEL.w} height={PANEL.h} rx={36} /></clipPath></defs>
      <rect x={L - 10} y={PANEL.y - 10} width={PANEL.w + 20} height={PANEL.h + 20} rx={44} fill={GOLD} opacity={0.35} filter="blur(16px)" />
      <g clipPath={`url(#${g}c)`}>
        <image href={staticFile(P.img)} x={px - (PANEL.h * 1.792) / 2 + (P.kind === 'shop' ? 100 - scroll : P.kind === 'study' ? 0 : 160)} y={PANEL.y} width={PANEL.h * 1.792} height={PANEL.h} preserveAspectRatio="xMidYMid slice" />
        <rect x={L} y={PANEL.y} width={PANEL.w} height={PANEL.h} fill={P.kind === 'bed' ? '#0A0A30' : '#1A0A30'} opacity={P.kind === 'bed' ? 0.35 : 0.15} />
        {P.kind === 'shop' && <YouPerson t={t} id="c04p-shop" x={px} y={900} s={1.0} flip pose="walk" walk />}
        {P.kind === 'study' && (
          <g>
            <YouPerson t={t} id="c04p-study" x={px - 80} y={900} s={1.0} sit="chair" pose="hold" />
            <rect x={px - 10} y={738} width={270} height={26} rx={8} fill="#8A5A3A" stroke={OUT} strokeWidth={7} />
            <rect x={px + 210} y={764} width={22} height={140} fill="#6A4028" stroke={OUT} strokeWidth={6} />
            <path d={`M${px + 30} 736 Q${px + 80} 716 ${px + 130} 734 Q${px + 180} 716 ${px + 230} 736 Z`} fill="#FFFFFF" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <path d={`M${px + 200} 736 V660 L${px + 240} 630`} fill="none" stroke={OUT} strokeWidth={10} strokeLinecap="round" />
            <path d={`M${px + 222} 612 L${px + 268} 608 L${px + 250} 648 Z`} fill={GOLD} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <circle cx={px + 250} cy={650} r={40} fill="#FFE58A" opacity={0.35} filter="blur(10px)" />
          </g>
        )}
        {P.kind === 'bed' && <YouPerson t={t} id="c04p-bed" x={px} y={905} s={0.68} lie toss={ease.inOut(clamp01((t - T.sleep2) / 0.5))} />}
      </g>
      <rect x={L} y={PANEL.y} width={PANEL.w} height={PANEL.h} rx={36} fill="none" stroke={OUT} strokeWidth={14} />
      <rect x={L} y={PANEL.y} width={PANEL.w} height={PANEL.h} rx={36} fill="none" stroke={GOLD} strokeWidth={7} />
      {i > 0 && (
        <NoteRing x={hx} y={hy - 70} rx={110 + 20 * lit} ry={30} a={ringAng(t, P.kind === 'bed' ? 1 : 0)} n={6} s={0.85} o={clamp01((t - P.at - 0.2) / 0.3)} />
      )}
    </g>
  );
};
export const S4: React.FC<{t: number}> = ({t}) => {
  // the loop starts big in the centre, then flies onto the first panel's head
  const [h0x, h0y] = panelHead('shop', PANELS[0].x, t);
  const fk = ease.inOut(clamp01((t - (T.shop - 0.1)) / 0.5));
  const bx = lerp(960, h0x, fk), by = lerp(500, h0y - 70, fk);
  const bs = lerp(2.0, 0.85, fk), brx = lerp(420, 110, fk), bry = lerp(120, 30, fk);
  const bigO = clamp01((t - T.s4 + 0.05) / 0.3);
  sfx('swish', 'c04-loop4', t, T.s4, 960, 0.2);
  return (
    <g>
      <NightSky t={t} id="c04sky4" />
      <circle cx={960} cy={540} r={520} fill={PINK} opacity={0.12} filter="blur(60px)" />
      <Bokeh t={t} n={20} color={PINK} seed={6} />
      {[2, 1, 0].map((i) => <Panel key={i} t={t} i={i} />)}
      {fk < 1 && t < T.shop + 0.5 && <circle cx={bx} cy={by} r={brx * 1.2} fill={PINK} opacity={0.2 * (1 - fk)} filter="blur(30px)" />}
      <NoteRing x={bx} y={by} rx={brx} ry={bry} a={ringAng(t)} n={fk < 0.5 ? 10 : 6} s={bs} o={bigO} />
    </g>
  );
};

// ─────────────────────────────── S5 · 175.42 · «بالألماني دودة الأذن… صور موسيقية لا إرادية»
const EAR = {x: 1290, y: 450, h: 470};
export const S5: React.FC<{t: number}> = ({t}) => {
  const cx = EAR.x - 0.04 * EAR.h, cy = EAR.y + 0.02 * EAR.h;
  const ext = ease.out(clamp01((t - T.worm) / 0.6));
  const earQ = pop(t, T.s5 + 0.1);
  const hx = 1000, hy = 330;
  // the head of the worm (for the tag)
  const tagSw = t >= T.sci ? Math.sin((t - T.sci) * 6) * 26 * Math.exp(-(t - T.sci) * 1.6) : 0;
  const tagY = moveTo(t, T.sci, -200, 0, 0.35, ease.out);
  const pillGerman = 1 - clamp01((t - T.name + 0.3) / 0.3);
  sfx('pop', 'c04-ear', t, T.s5 + 0.1, EAR.x);
  sfx('tick', 'c04-tag', t, T.sci + 0.3, 1120);
  return (
    <g>
      <NightSky t={t} id="c04sky5" />
      <g opacity={0.85}><Rays t={t} id="c04rays5" x={1120} y={430} tone="violet" /></g>
      <circle cx={1150} cy={430} r={420} fill={PINK} opacity={0.14} filter="blur(60px)" />
      <Flag x={1420} y={330} colors={['#1A1A1A', '#DD2B2B', '#FFCE00']} horizontal size={100} t={t} at={T.s5} />
      <g opacity={pillGerman}><NPill text="بالألماني" x={1660} y={160} size={48} kind="white" id="c04ger" p={(t - T.s5 - 0.1) / 0.3} /></g>
      {earQ.o > 0 && <g transform={`translate(${EAR.x} ${EAR.y}) scale(${earQ.s}) translate(${-EAR.x} ${-EAR.y})`} opacity={earQ.o}><Ear x={EAR.x} y={EAR.y} h={EAR.h} id="c04ear5" t={t} /></g>}
      <RevealRing t={t} at={T.worm} x={1080} y={380} r={260} color={PINK} />
      <Worm t={t} x0={cx} y0={cy} x1={hx} y1={hy} ext={ext} r={46} id="c04worm5" />
      {/* the lab tag on a string, swinging onto the worm */}
      {t >= T.sci && (
        <g transform={`translate(1090 ${hy + 40 + tagY}) rotate(${tagSw})`}>
          <path d="M0 0 V70" stroke="#FFFFFF" strokeWidth={4} />
          <g transform="translate(0 70)">
            <path d="M-62 0 H62 V96 Q62 112 46 112 H-46 Q-62 112 -62 96 Z" fill="#F4FBFF" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
            <circle cx={0} cy={14} r={7} fill="#2A1238" />
            <g transform="translate(0 102) scale(0.55)"><StoryPropIcon prop="flask" id="c04flask" /></g>
          </g>
        </g>
      )}
      <Centered t={t} id="c04t5" y={790} size={120} cx={1150} words={[{w: 'دودة', at: T.worm, tone: 'gold'}, {w: 'الأذن', at: T.udhn}]} />
      <NPill text="صور موسيقية لا إرادية" x={1150} y={925} size={48} kind="white" id="c04imi" p={(t - T.name) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── S6 · 180.42 · «أكثر من 90% … مرة في الأسبوع على الأقل»
const ROW: StoryRole[] = ['man', 'woman', 'student', 'arabWoman', 'oldMan', 'worker', 'businessman', 'teacher', 'child', 'arabMan'];
export const S6: React.FC<{t: number}> = ({t}) => {
  // the clipboard: big and centred while its ticks fill, then aside for «أكثر من 90%»
  const cq = pop(t, T.s6 - 0.05);
  const ck = ease.inOut(clamp01((t - (T.more - 0.35)) / 0.45));
  const clipX = lerp(960, 300, ck), clipY = lerp(560, 470, ck), clipS = lerp(3.1, 2.3, ck);
  const n = ROW.length, x0 = 1690, x1 = 250;
  sfx('pop', 'c04-row', t, T.s6, 960);
  sfx('swoosh', 'c04-clipaside', t, T.more - 0.35, 600, 0.2);
  return (
    <g>
      <NightSky t={t} id="c04sky6" />
      <rect x={-50} y={-50} width={2020} height={1180} fill="#5A0E4A" opacity={0.28} />
      <circle cx={980} cy={330} r={380} fill={PINK} opacity={0.18} filter="blur(60px)" />
      <GridFloor id="c04floor6" t={t} />
      {/* the survey clipboard with ticks being filled */}
      {cq.o > 0 && (
        <g transform={`translate(${clipX} ${clipY}) rotate(${-6 * ck}) scale(${clipS * cq.s})`} opacity={cq.o}>
          <StoryPropIcon prop="clipboard" id="c04clip" />
          {[0, 1, 2, 3].map((k) => {
            const tk = clamp01((t - T.survey - k * 0.25) / 0.15);
            return tk > 0 ? <path key={k} d={`M-36 ${-95 + k * 18} l5 5 l9 -9`} fill="none" stroke="#2BD17E" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={tk} /> : null;
          })}
        </g>
      )}
      <NPill text="أكثر من" x={1010} y={175} size={48} kind="white" id="c04more" p={(t - T.more) / 0.3} />
      <CountNumber t={t} at={T.n90} value="90%" x={1010} y={340} size={170} tone="gold" id="c04n90" />
      {ROW.map((role, i) => {
        const x = x0 - (i * (x0 - x1)) / (n - 1);
        const q = pop(t, T.s6 + i * 0.065);
        if (q.o <= 0) return null;
        const hy = 880 - 330 * 0.62;
        const rAt = T.stick + i * 0.12;
        const ringed = i < 9;
        if (ringed) sfx('tick', `c04-r${i}`, t, rAt, x, 0.05);
        return (
          <g key={i}>
            <g transform={`translate(${x} 880) scale(${q.s}) translate(${-x} -880)`} opacity={q.o}>
              <StoryPerson x={x} y={880} s={0.62} role={role} rim={CYANRIM} t={t + i * 0.7} id={`c04row${i}`} pose={!ringed && t > T.week ? 'think' : 'idle'} />
            </g>
            {ringed && <NoteRing x={x} y={hy - 62} rx={62} ry={18} a={t * 2.6 + i} n={4} s={0.6} o={popRef(clamp01((t - rAt) / 0.3)).o} />}
          </g>
        );
      })}
      <NPill text="مرة في الأسبوع على الأقل" x={970} y={950} size={48} kind="white" id="c04week" p={(t - T.week) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── S7 · 186.82 · «الحل؟ لا تضحك… علكة»
export const S7: React.FC<{t: number}> = ({t}) => (
  <g>
    <NightSky t={t} id="c04sky7" />
    <GridFloor id="c04floor7" t={t} />
    <Spotlight x={960} y={830} top={-60} w={760} color="#FFC4E1" id="c04spot7" o={0.9} />
    {t >= T.gum && <g opacity={0.85}><Rays t={t} id="c04rays7" x={960} y={500} tone="green" /></g>}
    <MysteryBox t={t} at={T.s7} x={960} y={540} size={260} id="c04box" out={T.gum - 0.02} />
    <RevealRing t={t} at={T.gum} x={960} y={500} r={300} color={GREEN} boom={false} />
    <HeroObject t={t} at={T.gum} src="ar-weird-brain/el/chewing-gum.png" ar={0.955} x={960} y={500} h={430} glow={GREEN} enter="zoom" id="c04gum7" />
    <Flash t={t} at={T.gum} strength={0.5} />
  </g>
);

// ─────────────────────────────── S8 + S9 · the lab of «فيل بيمان»
const LabTable: React.FC<{t: number; x: number; glow: number; s?: number}> = ({t, x, glow, s = 1}) => (
  <g transform={`translate(${x} 720) scale(${s})`}>
    {glow > 0 && <g transform="translate(40 -6)"><HoloRing x={0} y={0} rx={250} t={t} /></g>}
    <rect x={-250} y={0} width={500} height={34} rx={10} fill="#2C6E7A" stroke={OUT} strokeWidth={8} />
    <rect x={-230} y={34} width={24} height={200} fill="#1C4A54" stroke={OUT} strokeWidth={6} />
    <rect x={206} y={34} width={24} height={200} fill="#1C4A54" stroke={OUT} strokeWidth={6} />
    <rect x={-242} y={6} width={484} height={8} rx={4} fill="#FFFFFF" opacity={0.25} />
    {/* the speaker playing the stuck songs */}
    <g transform={`translate(-170 -78) scale(${1 + 0.04 * Math.abs(Math.sin(t * 8))})`}>
      <rect x={-54} y={-78} width={108} height={156} rx={18} fill="#2A2450" stroke={OUT} strokeWidth={8} />
      <circle cx={0} cy={-34} r={22} fill="#1A1638" stroke={CYAN} strokeWidth={5} />
      <circle cx={0} cy={26} r={36} fill="#1A1638" stroke={PINK} strokeWidth={6} />
      <circle cx={0} cy={26} r={12} fill={PINK} opacity={0.8} />
    </g>
    {Array.from({length: 7}, (_, k) => {
      const a = ((t * 0.9 + k / 7) % 1);
      return <Note key={k} x={-150 + a * 330} y={-170 - a * 230 + Math.sin(a * 7 + k) * 30} s={0.95} rot={Math.sin(a * 5 + k) * 14} o={Math.sin(Math.PI * a)} />;
    })}
    {[-30, 85, 200].map((hx, i) => (
      <g key={i}>
        {glow > 0 && <circle cx={hx} cy={-70} r={90} fill={CYAN} opacity={0.35 * glow * (0.8 + 0.2 * Math.sin(t * 5 + i))} filter="blur(18px)" />}
        <ArtIcon name="headphones" s={130} x={hx} y={-62} />
      </g>
    ))}
  </g>
);
export const S8: React.FC<{t: number}> = ({t}) => {
  const sx = moveTo(t, T.s8, 1820, 1400, 0.7);
  const walking = t < T.s8 + 0.7;
  const glow = clamp01((t - T.exp) / 0.3);
  sfx('sparkle', 'c04-hp', t, T.exp, 1080);
  return (
    <g>
      <ScienceWorld t={t} id="c04sci8" />
      {/* the lab's back wall: a soft glowing panel with a shelf of flasks */}
      <ellipse cx={1000} cy={430} rx={760} ry={300} fill={CYAN} opacity={0.13} filter="blur(50px)" />
      <rect x={430} y={300} width={1180} height={390} rx={40} fill="#0E3A46" opacity={0.55} stroke="#2E8A9A" strokeWidth={5} />
      <path d="M470 470 H1570" stroke="#2E8A9A" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
      {[520, 600, 680].map((fx, k) => <g key={k} transform={`translate(${fx} 468) scale(0.9)`} opacity={0.85}><StoryPropIcon prop="flask" id={`c04fl${k}`} /></g>)}
      <LabTable t={t} x={930} glow={glow} />
      <StoryPerson x={sx} y={960} s={1.1} role="scientist" outfit="labcoat" glasses prop="clipboard" rim={CYANRIM} t={t} id="c04beaman" flip pose={walking ? 'walk' : t > T.exp ? 'point' : 'idle'} />
      <NPill text="فيل بيمان" x={1400} y={440} size={48} kind="white" id="c04bea" p={(t - T.beaman) / 0.3} />
      <NPill text="جامعة ريدينغ" x={820} y={210} size={48} kind="white" id="c04rea" p={(t - T.reading) / 0.3} />
      <UnionJack t={t} at={T.brit} x={1030} y={290} size={90} id="c04uk8" />
    </g>
  );
};

const VOL: {role: StoryRole; x: number}[] = [
  {role: 'man', x: 1580}, {role: 'woman', x: 1340}, {role: 'student', x: 1100},
  {role: 'arabWoman', x: 820}, {role: 'arabMan', x: 580}, {role: 'woman', x: 340},
];
/** one volunteer with headphones (+ his loop ring, + gum chip and chewing when gum ≥ 0) */
const Volunteer: React.FC<{t: number; i: number; x: number; y: number; s: number; q: {s: number; o: number}; ring: number; sticky: number; gum: number; glowG?: number}> = ({t, i, x, y, s, q, ring, sticky, gum, glowG = 0}) => {
  const hy = y + (-330 + Math.sin(t * 2 + i) * 3) * s;
  const chewBob = gum > 0 ? Math.sin(t * 13 + i) * 3 * s * gum : 0;
  const gq = popRef(gum);
  return (
    <g>
      <g transform={`translate(${x} ${y}) scale(${q.s}) translate(${-x} ${-y})`} opacity={q.o}>
        {glowG > 0 && <ellipse cx={x} cy={y - 150 * s} rx={130 * s} ry={260 * s} fill={GREEN} opacity={0.3 * glowG} filter="blur(24px)" />}
        <g transform={`translate(0 ${chewBob})`}>
          <StoryPerson x={x} y={y} s={s} role={VOL[i].role} rim={glowG > 0.5 ? GREEN : CYANRIM} t={t + i * 0.9} id={`c04vol${i}`} />
          <ArtIcon name="headphones" s={190 * s} x={x} y={hy - 8 * s} />
        </g>
      </g>
      <NoteRing x={x} y={hy - 110 * s} rx={92 * s} ry={24 * s} a={t * 2.4 + i * 0.8} n={5} s={0.75 * s} o={ring} sticky={sticky} />
      {gq.o > 0 && (
        <g transform={`translate(${x + 70 * s} ${hy - 200 * s}) scale(${gq.s * s})`} opacity={gq.o}>
          <ArtIcon name="chewing-gum" s={110} />
        </g>
      )}
    </g>
  );
};
export const S9: React.FC<{t: number}> = ({t}) => {
  const div = ease.out(clamp01((t - T.half) / 0.35));
  const sticky = clamp01((t - T.sticky - 0.2) / 0.4);
  sfx('pop', 'c04-vol', t, T.s9, 960);
  sfx('swish', 'c04-div', t, T.half, 960);
  return (
    <g>
      <ScienceWorld t={t} id="c04sci9" />
      <ellipse cx={960} cy={900} rx={900} ry={60} fill={CYAN} opacity={0.12} />
      {VOL.map((v, i) => (
        <Volunteer key={i} t={t} i={i} x={v.x} y={900} s={0.85} q={pop(t, T.s9 + i * 0.07)} ring={clamp01((t - T.sticky - i * 0.06) / 0.3)} sticky={sticky}
          gum={i < 3 ? clamp01((t - T.chew - i * 0.1) / 0.3) : 0} />
      ))}
      {div > 0 && (
        <g>
          <rect x={950} y={lerp(-700, 240, div)} width={20} height={700} rx={10} fill={GOLD} opacity={0.4} filter="blur(10px)" />
          <rect x={954} y={lerp(-700, 240, div)} width={12} height={700} rx={6} fill={GOLD} stroke={OUT} strokeWidth={4} />
        </g>
      )}
      <NPill text="علكة" x={1340} y={210} size={48} kind="green" id="c04g9" p={(t - T.chew) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── S10 · 196.64 · «النتيجة… أقل بمقدار الثلث»
const BARS = [{x: 840, gum: false}, {x: 1260, gum: true}];
const SEG = {w: 150, h: 150, gap: 8, base: 800};
export const S10: React.FC<{t: number}> = ({t}) => {
  const fall = clamp01((t - T.less) / 0.9);
  const crack = t >= T.less - 0.2 && t < T.less + 0.1;
  const glowG = clamp01((t - T.chewed) / 0.3);
  sfx('swoosh', 'c04-bars', t, T.s10, 1050, 0.25);
  sfx('swish', 'c04-glowg', t, T.chewed, 1260);
  return (
    <g>
      <ScienceWorld t={t} id="c04sci10" />
      <GridFloor id="c04floor10" t={t} />
      {BARS.map((B, bi) => {
        const ppl = [-115, 0, 115];
        return (
          <g key={bi}>
            {ppl.map((dx, j) => (
              <Volunteer key={j} t={t} i={bi * 3 + j} x={B.x + dx} y={1030} s={0.42} q={{s: 1, o: 1}} ring={0} sticky={0} gum={B.gum ? 1 : 0} glowG={B.gum ? glowG : 0} />
            ))}
            {[0, 1, 2].map((k) => {
              const gk = ease.out(clamp01((t - T.s10 - k * 0.12) / 0.4));
              if (gk <= 0) return null;
              const top = SEG.base - (k + 1) * SEG.h - k * SEG.gap;
              const isLost = B.gum && k === 2;
              const fy = isLost ? fall * fall * 900 : 0;
              const fr = isLost ? fall * 34 : 0;
              const fx = isLost ? fall * 90 : 0;
              if (isLost && fall >= 1) return null;
              const h = SEG.h * gk;
              return (
                <g key={k} transform={`translate(${fx} ${fy}) rotate(${fr} ${B.x} ${top + SEG.h / 2})`}>
                  <rect x={B.x - SEG.w / 2 - 8} y={top + SEG.h - h - 8} width={SEG.w + 16} height={h + 16} rx={26} fill={PINK} opacity={0.3} filter="blur(12px)" />
                  <rect x={B.x - SEG.w / 2} y={top + SEG.h - h} width={SEG.w} height={h} rx={20} fill={PINK} stroke={OUT} strokeWidth={8} />
                  <rect x={B.x - SEG.w / 2 + 16} y={top + SEG.h - h + 12} width={SEG.w - 32} height={12} rx={6} fill="#FFFFFF" opacity={0.45} />
                  <Note x={B.x - 6} y={top + SEG.h / 2 + 6 - (1 - gk) * 40} s={1.0} c="#FFFFFF" o={gk * 0.85} />
                  {isLost && crack && <path d={`M${B.x - 70} ${top + SEG.h + 4} l30 -14 l20 12 l26 -16 l22 12 l34 -10`} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" />}
                </g>
              );
            })}
            {/* notes pulsing up the bar */}
            {t >= T.hear && t < T.hear + 2.0 && [0, 1, 2].map((k) => {
              const u = (t - T.hear - k * 0.35) / 1.0;
              if (u < 0 || u > 1) return null;
              const topY = B.gum && t > T.less ? SEG.base - 2 * SEG.h - SEG.gap : SEG.base - 3 * SEG.h - 2 * SEG.gap;
              return <Note key={k} x={B.x + 100} y={lerp(SEG.base - 20, topY, ease.out(u))} s={0.9} o={Math.sin(Math.PI * u)} />;
            })}
          </g>
        );
      })}
      {/* the dashed gap where the third was */}
      {t >= T.less + 0.15 && (
        <rect x={1260 - SEG.w / 2} y={SEG.base - 3 * SEG.h - 2 * SEG.gap} width={SEG.w} height={SEG.h} rx={20} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeDasharray="18 14" opacity={0.8 * clamp01((t - T.less - 0.15) / 0.3)} />
      )}
      <NPill text="بدون علكة" x={840} y={260} size={48} kind="white" id="c04nogum" p={(t - T.s10 - 0.2) / 0.3} />
      <NPill text="علكة" x={1260} y={260} size={48} kind="green" id="c04gum10" p={(t - T.s10 - 0.3) / 0.3} />
      <NPill text="أقل بمقدار الثلث" x={1590} y={420} size={56} kind="gold" id="c04third" p={(t - T.third) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── S11–S14 · the MIND STAGE: the loop, the tiny theatre, the secret rehearsal, the gum
const MS = {loop: [960, 300] as [number, number], top: 780, tongueX: 760, jawX: 1160, stand: [470, 1010] as [number, number], knob: [1560, 640] as [number, number], mute: [1560, 380] as [number, number]};
/** the loop's rotation: spins up on «تشتغل», slows down after «البروفة» */
const loopA = (t: number) => {
  const sp = 1.6;
  const u = t - T.plays;
  const a1 = (x: number) => (x < 0 ? 0 : x < 0.6 ? (sp * x * x) / 1.2 : sp * (x - 0.3));
  if (t < T.rehearsal) return a1(u) + t * 0.15;
  const v = t - T.rehearsal;
  const base = a1(T.rehearsal - T.plays) + t * 0.15;
  return base + (v < 0.8 ? sp * v - (0.9 * v * v) / 1.6 : sp * 0.8 - 0.9 * 0.4 + 0.7 * (v - 0.8));
};
const MIND_CAM: [number, number, number, number][] = [
  [T.dive, 960, 330, 1.45], [T.plays, 960, 350, 1.38], [T.s12, 960, 380, 1.3], [T.s12 + 1.0, 960, 590, 1.18],
  [T.s13 + 0.5, 960, 590, 1.18], [T.s14, 1100, 660, 1.4],
];
const chompOpen = (t: number) => Math.max(0, ...[T.works, T.works + 0.34, T.works + 0.68].map((c) => {
  const u = (t - c) / 0.3;
  return u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0;
}));

const MindStageWorld: React.FC<{t: number}> = ({t}) => {
  const lightOn = clamp01((t - T.s12) / 0.08);
  const tongueK = clamp01((t - T.tongue) / 0.45), jawK = clamp01((t - T.jaw) / 0.45);
  const amp = clamp01((t - T.together) / 0.3) * lerp(1, 0.22, ease.inOut(clamp01((t - T.light) / 0.6)));
  const wreck = clamp01((t - T.wreck) / 0.15);
  const beat = Math.sin(t * 8.4);
  // gum
  const gumIn = t >= T.s13 - 0.1;
  const [gx0, gy0] = move(t, T.s13 - 0.1, [1060, -120], [1040, MS.top - 22], 0.42, ease.in);
  const [gx, gy] = t < T.works - 0.15 ? [gx0, gy0] : move(t, T.works - 0.15, [1040, MS.top - 22], [MS.jawX, MS.top - 80], 0.25, ease.out);
  const open = t >= T.works - 0.1 ? 0.15 + 0.85 * chompOpen(t) : 0.25 + 0.25 * amp * (0.5 + 0.5 * beat);
  const gumSq = t >= T.works ? lerp(0.55, 1, open) : 1;
  const wrestle = t >= T.works ? Math.sin(t * 11) * 14 * (1 - 0.5 * wreck) : 0;
  const tongueBob = amp * 0.06 * beat;
  // the stand topples
  const fallK = clamp01((t - T.wreck) / 0.42);
  const standRot = -84 * ease.in(fallK) + (fallK >= 1 ? Math.sin((t - T.wreck - 0.42) * 18) * 4 * Math.exp(-(t - T.wreck - 0.42) * 6) : 0);
  // ring loses a third + slows
  const lose = clamp01((t - T.rehearsal) / 0.5);
  sfx('pop', 'c04-tongue', t, T.tongue, MS.tongueX);
  sfx('pop', 'c04-jaw', t, T.jaw, MS.jawX);
  sfx('pop', 'c04-mute', t, T.hum, MS.mute[0]);
  sfx('pop', 'c04-knob', t, T.light - 0.15, MS.knob[0]);
  // falling notes from the loop to the performers (the rehearsal "playing" them)
  const drops: React.ReactNode[] = [];
  if (t >= T.together && t < T.wreck + 0.2) {
    for (let k = 0; k < 16; k++) {
      const st = T.together + k * 0.45;
      const u = (t - st) / 0.7;
      if (u < 0 || u > 1) continue;
      const tx = k % 2 ? MS.jawX : MS.tongueX;
      const [nx, ny] = [lerp(MS.loop[0] + (k % 2 ? 160 : -160), tx, u), lerp(MS.loop[1] + 60, MS.top - 260, ease.in(u))];
      drops.push(<Note key={k} x={nx} y={ny} s={lerp(0.9, 0.6, 1 - amp)} o={Math.sin(Math.PI * u) * (0.4 + 0.6 * amp)} />);
    }
  }
  // stuck notes on the gum (stretchy strands)
  const stuck = [[-110, -80], [80, -130], [130, -30]].map(([dx, dy], k) => {
    const u = ease.out(clamp01((t - T.wreck - k * 0.08) / 0.4));
    if (u <= 0) return null;
    const sx = lerp(MS.loop[0] + (k - 1) * 200, gx + dx, u), sy = lerp(MS.loop[1] + 40, gy + dy, u);
    const sag = 18 + 10 * Math.sin(t * 6 + k);
    return (
      <g key={k}>
        <path d={`M${gx} ${gy} Q${(gx + sx) / 2} ${(gy + sy) / 2 + sag} ${sx} ${sy}`} fill="none" stroke={OUT} strokeWidth={11} strokeLinecap="round" opacity={u} />
        <path d={`M${gx} ${gy} Q${(gx + sx) / 2} ${(gy + sy) / 2 + sag} ${sx} ${sy}`} fill="none" stroke={GREEN} strokeWidth={6} strokeLinecap="round" opacity={u} />
        <Note x={sx} y={sy} s={1.0} rot={(k - 1) * 20} />
      </g>
    );
  });
  const dimAll = lerp(0.55, 1, lightOn);
  return (
    <g>
      {/* the note loop over the stage */}
      <circle cx={MS.loop[0]} cy={MS.loop[1]} r={360} fill={PINK} opacity={0.12 + 0.06 * Math.sin(t * 3)} filter="blur(50px)" />
      <NoteRing x={MS.loop[0]} y={MS.loop[1]} rx={330} ry={84} a={loopA(t)} n={9} s={1.35} lose={lose} o={1 - 0.35 * lose} />
      {/* the tiny theatre */}
      <g opacity={dimAll}>
        <ellipse cx={960} cy={MS.top + 110} rx={560} ry={70} fill={PINK} opacity={0.25} filter="blur(30px)" />
        {/* curtains */}
        {[-1, 1].map((sd) => {
          const cx = 960 + sd * 470;
          return (
            <g key={sd}>
              <path d={`M${cx - sd * 0} 380 Q${cx + sd * 40} 600 ${cx - sd * 10} ${MS.top + 10} L${cx + sd * 90} ${MS.top + 10} Q${cx + sd * 70} 560 ${cx + sd * 90} 380 Z`} fill="#B0306E" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
              <path d={`M${cx + sd * 30} 400 Q${cx + sd * 50} 600 ${cx + sd * 30} ${MS.top}`} fill="none" stroke="#E25A9A" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
            </g>
          );
        })}
        <path d={`M440 ${MS.top} H1480 L1440 ${MS.top + 100} H480 Z`} fill="#7A3E26" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
        {[600, 760, 920, 1080, 1240].map((px) => <path key={px} d={`M${px} ${MS.top + 6} L${px - 8} ${MS.top + 94}`} stroke="#5A2A18" strokeWidth={5} />)}
        <rect x={430} y={MS.top - 16} width={1060} height={22} rx={8} fill="#C47A3E" stroke={OUT} strokeWidth={8} />
        <path d={`M450 ${MS.top - 10} H1470`} stroke={GOLD} strokeWidth={5} opacity={0.8} />
      </g>
      {lightOn > 0 && <Spotlight x={960} y={MS.top} top={-80} w={820} color="#FFE6F2" id="c04spot12" o={lightOn * 0.95} />}
      {/* performers (they rise up from behind the stage edge) */}
      <defs><clipPath id="c04stageclip"><rect x={300} y={-400} width={1320} height={MS.top - 4 + 400} /></clipPath></defs>
      <g clipPath="url(#c04stageclip)">
        {tongueK > 0 && <Tongue x={MS.tongueX} y={MS.top + (1 - ease.out(tongueK)) * 260} s={1.0} lean={wrestle + (t >= T.works ? 10 : 0)} sq={1 + tongueBob} id="c04tongue" />}
        {jawK > 0 && <Jaw x={MS.jawX} y={MS.top + (1 - ease.out(jawK)) * 280} s={0.95} open={open} id="c04jaw" />}
      </g>
      {/* the equaliser bars between them */}
      {t >= T.together && [0, 1, 2, 3, 4].map((i) => {
        const okH = amp * (40 + 110 * Math.abs(Math.sin(t * 8.4 + i * 0.9)));
        const badH = 20 + 160 * rand(Math.floor(t * 18) * 7 + i);
        const h = lerp(Math.max(10, okH), badH, wreck);
        const jx = wreck > 0 ? (rand(Math.floor(t * 18) + i * 3) - 0.5) * 20 : 0;
        const bx = 905 + i * 28 + jx;
        const col = wreck > 0.5 ? RED : PINK;
        return (
          <g key={i} opacity={clamp01((t - T.together) / 0.3)}>
            <rect x={bx - 10} y={MS.top - 8 - h - 6} width={20 + 12} height={h + 12} rx={12} fill={col} opacity={0.35} filter="blur(8px)" />
            <rect x={bx} y={MS.top - 8 - h} width={14} height={h} rx={7} fill={col} stroke={OUT} strokeWidth={4} />
          </g>
        );
      })}
      {wreck > 0 && <rect x={300} y={MS.top - 400} width={1320} height={420} fill={RED} opacity={0.12 * (0.6 + 0.4 * Math.sin(t * 20)) * (1 - clamp01((t - T.wreck - 1.2) / 0.6))} filter="blur(30px)" />}
      {/* the gum (drops in, gets chomped) */}
      {gumIn && <GumStick x={gx} y={gy} s={0.9} rot={t < T.works ? 8 : Math.sin(t * 9) * 10} sq={gumSq} />}
      {stuck}
      {drops}
      {/* the dimmer knob + the mute sign */}
      {t >= T.light - 0.15 && (() => {
        const q = pop(t, T.light - 0.15);
        const rot = lerp(130, -100, ease.inOut(clamp01((t - T.light) / 0.6)));
        return (
          <g transform={`translate(${MS.knob[0]} ${MS.knob[1]}) scale(${q.s})`} opacity={q.o}>
            {Array.from({length: 9}, (_, k) => {
              const a = ((-120 + k * 30) * Math.PI) / 180;
              const on = (-120 + k * 30) <= -rot + 10;
              return <circle key={k} cx={Math.sin(a) * 92} cy={-Math.cos(a) * 92} r={9} fill={on ? PINK : '#3A2A5A'} stroke={OUT} strokeWidth={3} />;
            })}
            <circle r={66} fill="#1E1A3A" stroke={OUT} strokeWidth={9} />
            <circle r={54} fill="#2E2A5A" stroke={CYAN} strokeWidth={5} />
            <g transform={`rotate(${-rot})`}><path d="M0 -8 V-48" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" /></g>
          </g>
        );
      })()}
      {t >= T.hum && (() => {
        const q = pop(t, T.hum);
        return (
          <g transform={`translate(${MS.mute[0]} ${MS.mute[1]}) scale(${q.s})`} opacity={q.o}>
            <circle r={96} fill="#1A1030" opacity={0.75} />
            <path d="M-56 -26 H-26 L14 -60 V60 L-26 26 H-56 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
            <circle r={84} fill="none" stroke="#E23A4E" strokeWidth={16} />
            <path d="M-58 -58 L58 58" stroke="#E23A4E" strokeWidth={16} strokeLinecap="round" />
          </g>
        );
      })()}
      {/* fg: the music stand */}
      <MusicStand x={MS.stand[0]} y={MS.stand[1]} s={1.0} rot={standRot} />
      {/* labels (fade before the pull-back) */}
      <g opacity={1 - clamp01((t - T.unaware + 0.1) / 0.25)}>
        <NPill text="اللسان" x={MS.tongueX} y={455} size={48} kind="white" id="c04tng" p={(t - T.tongue - 0.05) / 0.3} />
        <NPill text="الفك" x={MS.jawX} y={455} size={48} kind="white" id="c04jawp" p={(t - T.jaw - 0.05) / 0.3} />
      </g>
    </g>
  );
};

/** the whole mind scene with its camera + the «بدون ما تحس» pull-back into your head (S12 end → S13 start) */
const HEADC = {x: 960, y: 470, r: 330};
const MindStage: React.FC<{t: number}> = ({t}) => {
  const [cx, cy, z0] = camKeys(t, MIND_CAM);
  const bump = t >= T.wreck && t < T.wreck + 0.4 ? Math.sin((Math.PI * (t - T.wreck)) / 0.4) : 0;
  const z = z0 * (1 + 0.05 * bump);
  const pb = ease.inOut(clamp01((t - T.unaware) / 0.6)) * (1 - ease.inOut(clamp01((t - T.s13) / 0.5)));
  const inner = (
    <g>
      <g transform={`translate(${-(cx - 960) * 0.25} ${-(cy - 540) * 0.15})`}>
        <MindWorld t={t} id="c04mind" tone="teal" calm={0.75} />
        <circle cx={1500} cy={200} r={300} fill={PINK} opacity={0.12} filter="blur(60px)" />
        <circle cx={380} cy={820} r={300} fill={PINK} opacity={0.1} filter="blur(60px)" />
      </g>
      <g transform={camT(cx, cy, z)}>
        <MindStageWorld t={t} />
      </g>
    </g>
  );
  if (pb <= 0.001) return inner;
  const S = HEADC.r / 78, id = 'c04youHead';
  const hy = HEADC.y + youBob(t, id) * S;
  const R = lerp(1150, HEADC.r * 0.95, pb), ccy = lerp(540, hy, pb), sc = lerp(1, 0.44, pb);
  sfx('whoosh', 'c04-pullback', t, T.unaware, 960, 0.3);
  return (
    <g>
      <AisleBokeh t={t} id="c04ab12" />
      <YouPerson t={t} id={id} x={HEADC.x} y={HEADC.y + 330 * S} s={S} />
      <defs><clipPath id="c04headclip"><circle cx={960} cy={ccy} r={R} /></clipPath></defs>
      <g clipPath="url(#c04headclip)">
        <rect x={-50} y={-50} width={2020} height={1180} fill="#031318" />
        <g transform={`translate(960 ${ccy}) scale(${sc}) translate(-960 -540)`}>{inner}</g>
      </g>
      <circle cx={960} cy={ccy} r={R} fill="none" stroke={PINK} strokeWidth={30} opacity={0.4 * pb} filter="blur(14px)" />
      <circle cx={960} cy={ccy} r={R} fill="none" stroke={GOLD} strokeWidth={8} opacity={pb} />
      {/* his closed lips: a calm gold line on the face side */}
      <path d={`M${960 + R * 0.78} ${ccy + R * 0.5} q${R * 0.08} ${R * 0.04} ${R * 0.15} -${R * 0.02}`} fill="none" stroke={GOLD} strokeWidth={9} strokeLinecap="round" opacity={clamp01((pb - 0.6) / 0.4)} />
    </g>
  );
};

// S11 · 202.74 · «ليش؟ لأن…» — close on you, the dive into your head
const CLOSE = {x: 960, y: 1020, s: 2.0};
const closeHead = (t: number, id: string): [number, number] => [CLOSE.x, CLOSE.y + (-330 + youBob(t, id)) * CLOSE.s];
export const S11: React.FC<{t: number}> = ({t}) => {
  const [hx, hy] = closeHead(t, 'c04you11');
  const P = {at: T.dive, dur: 0.9, x: hx, y: hy, r: 78 * CLOSE.s};
  const q = pop(t, T.s11);
  return (
    <g>
      <g transform={portalT(t, P)}>
        <AisleBokeh t={t} id="c04ab11" />
        <YouPerson t={t} id="c04you11" x={CLOSE.x} y={CLOSE.y} s={CLOSE.s} pose="think" />
        <NoteRing x={hx} y={hy - 150} rx={220} ry={56} a={t * 2.2} n={7} s={1.0} />
        {q.o > 0 && <g transform={`translate(1240 230) scale(${q.s})`} opacity={q.o}><GlowText text="؟" x={0} y={0} size={170} tone="gold" id="c04q11" /></g>}
      </g>
      <HeadPortal t={t} id="c04portal11" {...P} rim={PINK}>
        <MindStage t={t} />
      </HeadPortal>
    </g>
  );
};
// S12 · 205.20 · «عضلات الكلام: اللسان والفك… تدندن بصمت بدون ما تحس»
export const S12: React.FC<{t: number}> = ({t}) => <MindStage t={t} />;
// S13 · 213.22 ★ SIGNATURE · «والعلكة تشغّل نفس العضلات، فتخرّب على الأغنية البروفة حقتها»
export const S13: React.FC<{t: number}> = ({t}) => <MindStage t={t} />;

// S14 · 217.50 · reverse portal → «الحل العلمي… علكة بريالين»
export const S14: React.FC<{t: number}> = ({t}) => {
  const id = 'c04you14';
  const [hx, hy] = closeHead(t, id);
  const P = {at: T.s14, dur: 0.9, x: hx, y: hy, r: 78 * CLOSE.s, reverse: true};
  const inPortal = t < T.s14 + 0.9;
  // the gum pack in his front hand: out to the side, then up to the camera
  const b = youBob(t, id);
  const handPt: [number, number] = [CLOSE.x + 220 * CLOSE.s, CLOSE.y + (-220 + b) * CLOSE.s];
  const handUp: [number, number] = [CLOSE.x + 150 * CLOSE.s, CLOSE.y + (-390 + b) * CLOSE.s];
  const [px, py] = move(t, T.gum2, handPt, handUp, 0.45);
  const ph = moveTo(t, T.gum2, 260, 360, 0.45);
  const packQ = pop(t, T.sol);
  const wormExt = clamp01((t - T.wont) / 0.3) * (1 - ease.in(clamp01((t - T.wont - 0.75) / 0.35)));
  const tagSw = t >= T.riyal ? Math.sin((t - T.riyal) * 7) * 18 * Math.exp(-(t - T.riyal) * 2.2) : 0;
  const tagQ = pop(t, T.riyal);
  sfx('sparkle', 'c04-pack', t, T.sol, px);
  return (
    <g>
      <g transform={inPortal ? portalT(t, P) : undefined}>
        <AisleBokeh t={t} id="c04ab14" />
        <Worm t={t} x0={hx - 140} y0={hy + 30} x1={hx - 330} y1={hy - 60} ext={wormExt} r={30} id="c04worm14" />
        <YouPerson t={t} id={id} x={CLOSE.x} y={CLOSE.y} s={CLOSE.s} chew={t > T.s14 + 0.3 ? 1 : 0} poses={[[0, 'idle'], [T.sol, 'point'], [T.gum2, 'up']]} />
        {t >= T.wont + 0.35 && t < T.wont + 1.2 && (
          <g opacity={clamp01((t - T.wont - 0.35) / 0.1) * (1 - clamp01((t - T.wont - 1.0) / 0.2))}>
            <GlowText text="!" x={hx - 360} y={hy - 170} size={110} tone="white" id="c04bang" />
          </g>
        )}
        {packQ.o > 0 && (
          <g transform={`translate(${px} ${py - ph * 0.1}) scale(${packQ.s})`} opacity={packQ.o}>
            <circle r={ph * 0.6} fill={GREEN} opacity={0.3} filter="blur(20px)" />
            <ArtIcon name="chewing-gum" s={ph} />
            <Sparkle x={ph * 0.4} y={-ph * 0.4} r={20 + 6 * Math.sin(t * 6)} o={1} color="#FFFFFF" />
          </g>
        )}
        {tagQ.o > 0 && (
          <g transform={`translate(${px + 300} ${py + 10}) rotate(${-6 + tagSw}) scale(${tagQ.s})`} opacity={tagQ.o}>
            <path d="M-150 -10 Q-200 -30 -230 20" fill="none" stroke="#FFFFFF" strokeWidth={4} />
            <NPill text="بريالين" x={0} y={0} size={56} kind="gold" id="c04riyal" />
          </g>
        )}
      </g>
      {inPortal && (
        <HeadPortal t={t} id="c04portal14" {...P} rim={PINK}>
          <MindStage t={t} />
        </HeadPortal>
      )}
    </g>
  );
};

// ─────────────────────────────── S15 · 220.95 · back to the board — the headphones snap into socket 3
export const S15: React.FC<{t: number}> = ({t}) => <BoardStage t={t} id="c04b15" board={BOARD} />;
