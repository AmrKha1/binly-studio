// Custom shots for C04 «الأغنية العالقة» (builder-owned, AZTIKA, SHAPE: FULL). Each: export const S<n>: React.FC<{t: number}>
// returning the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins and pins the host).
// No plates: BUILT places — the SUPERMARKET aisle (code: perspective shelves of coloured boxes, cyan light, shiny floor,
// ceiling speaker, cart), the evening STREET survey (NightCity + sidewalk, lamp pool, pink shop front), BEAMAN'S LAB
// (night lab: indigo walls, night window, spots + table, headphones, speaker, whiteboard) and the tiny THEATRE inside your head. Helpers adapted from v1.
// New art (store-shelf, shopping-cart, desk-lamp, book-stack) is used by name when it lands; code fallbacks otherwise.
import React from 'react';
import {clamp01, ease, flyOut, lerp, popRef, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, GridFloor, NightSky, NPill, RevealRing, Sparkle, WordPop, textWidth} from '../../../kit/night';
import type {PopWord} from '../../../kit/night';
import {Bokeh, Bubble, CountNumber, Flash, HeroObject, Rays} from '../../../kit/night-fx';
import {Flag, HoloRing, NightCity, StoryPerson, StoryPropIcon} from '../../../kit/night-worlds';
import type {StoryRole} from '../../../kit/night-worlds';
import {MysteryBox} from '../../../kit/night-props';
import {Spotlight} from '../../../kit/night-story';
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
  s1: 158.7, // board — «الأغنية العالقة»
  w1: 159.0, // «الأغنية»
  w2: 159.75, // «العالقة» (gold)
  s1out: 160.15,
  s2: 160.25, // supermarket — «تسمع إعلان»
  ad: 160.65, // «إعلان»
  ten: 161.36, // «عشر ثواني»
  stop: 162.95, // «وبس»
  s3: 163.55, // punch-in
  slip: 163.62, // «هذا كان» — the note slips into his ear
  lived: 164.8, // «يوم» — old photo
  peace: 165.45, // «بسلام» — the dove
  s4: 165.8, // see-through head
  glass: 165.84, // «الإعلان»
  lives: 166.78, // «ساكن»
  head: 167.25, // «راسك»
  s5: 167.7, // panels
  loop: 167.72, // «يعيد نفسه»
  shop: 168.72, // «تسوق»
  study: 169.78, // «تذاكر»
  sleep: 170.78, // «تحاول تنام»
  sleep2: 171.3, // «تنام» — blanket over the head
  s6: 171.7, // «بالألماني»
  german: 171.72,
  worm: 172.95, // «دودة»
  udhn: 173.4, // «الأذن»
  sci: 173.8, // «والعلماء»
  name: 175.15, // «صور موسيقية لا إرادية»
  s7: 177.0, // the street survey
  survey: 177.36, // «استطلاع»
  more: 178.26, // «أكثر من»
  n90: 179.06, // «90%»
  s8: 179.95,
  people: 180.12, // «الناس»
  stick: 180.54, // «تعلق»
  bob: 181.48, // «أغنية»
  week: 181.9, // «مرة في الأسبوع على الأقل»
  s9: 183.4, // «الحل؟»
  box: 183.42,
  laugh: 184.12, // «لا تضحك»
  gum: 184.82, // «علكة»
  s10: 185.45, // «الدكتور»
  walkIn: 185.48,
  beaman: 186.12, // «فيل بيمان»
  reading: 186.9, // «جامعة ريدينغ»
  brit: 187.58, // «البريطانية»
  exp: 188.66, // «تجربة»
  s11: 189.1,
  vols: 189.18, // «سمّع الناس»
  sticky: 189.96, // «أغاني لاصقة»
  half: 190.84, // «ونص منهم»
  chew: 191.72, // «مضغوا علكة»
  s12: 192.8, // «النتيجة»
  chewed: 194.2, // «اللي مضغوا العلكة»
  hear: 195.32, // «يسمعون»
  less: 196.84, // «أقل»
  third: 198.02, // «بمقدار الثلث»
  s13: 198.45, // «ليش؟»
  why: 198.46,
  dive: 199.1, // «لأن» — HeadPortal
  plays: 200.3, // «تشتغل»
  s14: 201.2, // «عضلات الكلام» — spotlight
  light: 201.22,
  tongue: 202.9, // «اللسان»
  jaw: 203.8, // «والفك»
  together: 204.28, // «تشتغل معها»
  s15: 205.4,
  dim: 205.76, // «خفيف جداً»
  hum: 207.38, // «تدندن»
  mute: 208.22, // «بصمت»
  unaware: 208.68, // «بدون ما تحس» — pull back
  s16: 209.55, // ★ «والعلكة»
  drop: 209.56,
  works: 210.24, // «تشغّل» — chomp ×3
  wreck: 211.4, // «فتخرّب» — PAYOFF
  rehearsal: 212.74, // «البروفة»
  s17: 213.65, // reverse portal
  sol: 213.98, // «الحل العلمي»
  wont: 214.88, // «ما تبي تطلع»
  gum2: 216.5, // «علكة»
  riyal: 216.78, // «بريالين»
  s18: 216.95, // board: snap 217.00, tag 217.22
};

const PINK = '#FF6FB5';
const CYAN = '#57D9FA';
const GREEN = '#5BE38A';
const GOLD = '#FCC018';
const RED = '#FF4A5E';
const OUT = '#14101C';
const CYANRIM = '#7FD8FF';

// ─────────────────────────────── local helpers
const pop = (t: number, at: number) => (t < at ? {s: 0, o: 0} : popRef(clamp01((t - at) / 0.3)));
const sfx = (kind: string, key: string, t: number, at: number, x = 960, hit = 0.1) =>
  cueSfx(kind as Parameters<typeof cueSfx>[0], key, t >= at && t < at + 0.3, x, {at, hit});

/** WordPop centred on cx (Arabic: right edge from the real word widths + WordPop's gaps) */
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
/** YouPerson's own breathing offset (same formula as the shared piece) so overlays stay glued to his head */
const youBob = (t: number, id: string) => Math.sin(t * 2 + ((id.length * 1.7) % 6.28)) * 3;

/** Flow art by name, bottom-centred at (x, y) with height h — or the code fallback while the file is not there yet */
const ArtOr: React.FC<{name: string; x: number; y: number; h: number; ar?: number; children: React.ReactNode}> = ({name, x, y, h, ar, children}) => {
  const f = artFile(name);
  if (!f) return <>{children}</>;
  const a = ART[name]?.ar ?? ar ?? 1;
  return <image href={f} x={x - (h * a) / 2} y={y - h} width={h * a} height={h} preserveAspectRatio="xMidYMid meet" />;
};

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
  const [hx, hy] = [segs[n - 1].sx, segs[n - 1].sy];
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

// ─────────────────────────────── THE SUPERMARKET (BUILT): one-point perspective aisle
const VP = {x: 960, y: 430};
const scU = (u: number) => 1 / (1 + 3 * u);
/** a point on a plane at near-x xn / near-y yn, depth u (0 near → 1 the back wall) */
const AP = (xn: number, yn: number, u: number): [number, number] => {
  const s = scU(u);
  return [VP.x + (xn - VP.x) * s, VP.y + (yn - VP.y) * s];
};
const poly = (pts: [number, number][]) => pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
const BOARDS = [40, 250, 460, 670, 880, 1090];
const PROD = [PINK, CYAN, '#FFB547', GREEN, '#B27CFF', '#FF5A4E', '#F4F1FF', '#5AA8FF'];

/** one shelf face (a plane at near-x xn): boards with cyan edge light, rows of coloured boxes, hanging price strips */
const ShelfFace: React.FC<{xn: number; seed: number}> = ({xn, seed}) => {
  const out: React.ReactNode[] = [];
  out.push(<polygon key="bk" points={poly([AP(xn, BOARDS[0], 0), AP(xn, BOARDS[0], 1), AP(xn, 1120, 1), AP(xn, 1120, 0)])} fill="#171C40" stroke={OUT} strokeWidth={4} />);
  for (let L = 1; L < BOARDS.length; L++) {
    const yb = BOARDS[L];
    let u = 0, k = 0;
    while (u < 0.98 && k < 40) {
      const w = 0.03 + rand(seed + L * 41 + k) * 0.05;
      const ub = Math.min(1, u + w);
      const h = 105 + rand(seed + L * 17 + k * 3) * 70;
      const c = PROD[Math.floor(rand(seed + L * 7 + k * 13) * PROD.length)];
      out.push(<polygon key={`p${L}-${k}`} points={poly([AP(xn, yb - h, u), AP(xn, yb - h, ub), AP(xn, yb, ub), AP(xn, yb, u)])} fill={c} stroke={OUT} strokeWidth={3} strokeLinejoin="round" />);
      out.push(<polygon key={`l${L}-${k}`} points={poly([AP(xn, yb - h * 0.62, u), AP(xn, yb - h * 0.62, ub), AP(xn, yb - h * 0.42, ub), AP(xn, yb - h * 0.42, u)])} fill="#FFFFFF" opacity={0.38} />);
      u = ub + 0.004;
      k++;
    }
    out.push(<polygon key={`b${L}`} points={poly([AP(xn, yb, 0), AP(xn, yb, 1), AP(xn, yb + 30, 1), AP(xn, yb + 30, 0)])} fill="#2B3366" stroke={OUT} strokeWidth={4} />);
    const a = AP(xn, yb + 3, 0), b = AP(xn, yb + 3, 1);
    out.push(<line key={`e${L}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={CYAN} strokeWidth={5} opacity={0.85} />);
    // hanging price strips (no letters)
    [0.12, 0.34, 0.58].forEach((pu, j) => {
      const ux = pu + rand(seed + L * 5 + j) * 0.06;
      out.push(<polygon key={`t${L}-${j}`} points={poly([AP(xn, yb + 30, ux), AP(xn, yb + 30, ux + 0.025), AP(xn, yb + 78, ux + 0.025), AP(xn, yb + 78, ux)])}
        fill={j % 2 ? GOLD : '#FFE3F1'} stroke={OUT} strokeWidth={3} />);
    });
  }
  return <g>{out}</g>;
};

/** the aisle world (1920 × 1080). xl/xr = the shelf planes at the near edge (narrower for the small panels). */
const Aisle: React.FC<{t: number; id: string; xl?: number; xr?: number; speaker?: boolean}> = ({t, id, xl = -60, xr = 1980, speaker}) => {
  const g = uid('c04mkt', id);
  const [bx0, by0] = AP(xl, BOARDS[0], 1), [bx1, by1] = AP(xr, 1120, 1);
  return (
    <g>
      <defs>
        <linearGradient id={`${g}fl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A4A88" /><stop offset="1" stopColor="#1C2350" /></linearGradient>
        <radialGradient id={`${g}w`} cx="0.5" cy="0.5" r="0.7"><stop offset="0" stopColor="#E8FBFF" /><stop offset="0.6" stopColor="#8FE3FF" /><stop offset="1" stopColor="#3A7FB0" /></radialGradient>
      </defs>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#0E1230" />
      {/* ceiling light panels */}
      {[0.06, 0.24, 0.44, 0.66, 0.9].map((u, i) => {
        const pts = poly([AP(800, -150, u), AP(1120, -150, u), AP(1120, -150, u + 0.06), AP(800, -150, u + 0.06)]);
        return (
          <g key={i}>
            <polygon points={pts} fill="#DFF8FF" opacity={0.5} filter="blur(10px)" />
            <polygon points={pts} fill="#F2FDFF" stroke={OUT} strokeWidth={3} />
          </g>
        );
      })}
      {/* the back wall glow */}
      <rect x={bx0} y={by0} width={bx1 - bx0} height={by1 - by0} fill={`url(#${g}w)`} stroke={OUT} strokeWidth={4} />
      <ellipse cx={VP.x} cy={VP.y + 40} rx={(bx1 - bx0) * 0.6} ry={(by1 - by0) * 0.6} fill="#FFFFFF" opacity={0.35} filter="blur(30px)" />
      {/* floor: shiny, tiled, cyan pools + ceiling-light reflections */}
      <polygon points={poly([AP(xl, 1120, 1), AP(xr, 1120, 1), AP(xr, 1120, 0), AP(xl, 1120, 0)])} fill={`url(#${g}fl)`} />
      {[0.04, 0.12, 0.22, 0.36, 0.55, 0.8].map((u) => {
        const a = AP(xl, 1120, u), b = AP(xr, 1120, u);
        return <line key={u} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#55639F" strokeWidth={3} opacity={0.6} />;
      })}
      {[0.1, 0.3, 0.55].map((u, i) => {
        const [cx, cy] = AP(960, 1120, u), s = scU(u);
        return (
          <g key={i}>
            <ellipse cx={cx} cy={cy} rx={360 * s} ry={70 * s} fill={CYAN} opacity={0.22} filter="blur(16px)" />
            <ellipse cx={cx} cy={cy} rx={120 * s} ry={22 * s} fill="#FFFFFF" opacity={0.3} filter="blur(6px)" />
          </g>
        );
      })}
      <ShelfFace xn={xl} seed={3} />
      <ShelfFace xn={xr} seed={11} />
      {/* soft cyan wash from the shelf lights */}
      <ellipse cx={VP.x} cy={700} rx={700} ry={260} fill={CYAN} opacity={0.06 + 0.02 * Math.sin(t * 2)} filter="blur(40px)" />
      {speaker && (
        <g>
          <rect x={SPK.x - 7} y={-80} width={14} height={SPK.y - 10 + 80} fill="#6A6F88" stroke={OUT} strokeWidth={4} />
          <ArtIcon name="ceiling-speaker" s={190} x={SPK.x} y={SPK.y} />
        </g>
      )}
    </g>
  );
};

/** a chrome shopping cart (floor at 0,0; ≈ 330 wide; handle on the RIGHT, it rolls to the left) */
const CartDrawn: React.FC = () => (
  <g>
    <ellipse cx={-10} cy={4} rx={170} ry={16} fill="#000" opacity={0.35} />
    {[-120, 90].map((wx) => <g key={wx}><circle cx={wx} cy={-16} r={18} fill="#2A2E48" stroke={OUT} strokeWidth={6} /><circle cx={wx} cy={-16} r={6} fill="#C9D2E8" /></g>)}
    <path d="M-130 -36 H110 L150 -200" fill="none" stroke={OUT} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M-130 -36 H110 L150 -200" fill="none" stroke="#C9D2E8" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M-160 -210 H140 L112 -90 H-128 Z" fill="#9FB0D6" fillOpacity={0.25} stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
    {[-110, -60, -10, 40, 90].map((lx) => <path key={lx} d={`M${lx} -206 L${lx + 6} -94`} stroke="#DCE4F6" strokeWidth={4} opacity={0.85} />)}
    {[-170, -140].map((ly) => <path key={ly} d={`M${-152 + (ly + 210) * 0.28} ${ly} H${134 - (ly + 210) * 0.23}`} stroke="#DCE4F6" strokeWidth={4} opacity={0.85} />)}
    <path d="M-160 -210 H140 L112 -90 H-128 Z" fill="none" stroke="#E8EEFB" strokeWidth={4} strokeLinejoin="round" />
    <path d="M140 -210 L190 -230" stroke={OUT} strokeWidth={16} strokeLinecap="round" />
    <path d="M140 -210 L190 -230" stroke={RED} strokeWidth={8} strokeLinecap="round" />
    {/* a few goods inside */}
    <rect x={-120} y={-250} width={70} height={50} rx={6} fill={PINK} stroke={OUT} strokeWidth={5} />
    <rect x={-40} y={-270} width={56} height={70} rx={6} fill={CYAN} stroke={OUT} strokeWidth={5} />
    <circle cx={50} cy={-228} r={28} fill="#FFB547" stroke={OUT} strokeWidth={5} />
  </g>
);
const Cart: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ArtOr name="shopping-cart" x={0} y={0} h={280}><CartDrawn /></ArtOr>
  </g>
);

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
  const upY = -80 - gap;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><linearGradient id={`${g}b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF8E6" /><stop offset="1" stopColor="#E2D6B8" /></linearGradient></defs>
      <ellipse cx={0} cy={-120} rx={170} ry={150} fill={GOLD} opacity={0.22} filter="blur(22px)" />
      {teeth(-80, true)}
      <path d="M-124 -46 H124 Q124 0 0 0 Q-124 0 -124 -46 Z" fill={`url(#${g}b)`} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-108 -38 H108" stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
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

/** desk lamp fallback (base at 0,0, ≈ 230 tall, shade to the LEFT) */
const LampDrawn: React.FC<{t: number}> = ({t}) => (
  <g>
    <path d="M-150 -150 L-60 -160 L-10 40 L-260 40 Z" fill="#FFE58A" opacity={0.16 + 0.03 * Math.sin(t * 3)} />
    <ellipse cx={0} cy={-6} rx={56} ry={14} fill="#2A2E48" stroke={OUT} strokeWidth={6} />
    <path d="M0 -10 L28 -130 L-60 -200" fill="none" stroke={OUT} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M0 -10 L28 -130 L-60 -200" fill="none" stroke="#3E8A96" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={28} cy={-130} r={10} fill={GOLD} stroke={OUT} strokeWidth={4} />
    <path d="M-60 -226 L-24 -196 L-104 -126 L-150 -168 Z" fill={GOLD} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <ellipse cx={-127} cy={-147} rx={30} ry={12} transform="rotate(-42 -127 -147)" fill="#FFF6C8" stroke={OUT} strokeWidth={4} />
    <circle cx={-128} cy={-146} r={46} fill="#FFE58A" opacity={0.4} filter="blur(14px)" />
  </g>
);
/** a stack of books (base at 0,0, ≈ 200 wide) */
const BooksDrawn: React.FC = () => (
  <g>
    {[[-90, 0, 190, PINK], [-80, -34, 170, CYAN], [-96, -68, 196, '#FFB547'], [-70, -102, 150, '#B27CFF']].map(([x, y, w, c], i) => (
      <g key={i}>
        <rect x={x as number} y={(y as number) - 34} width={w as number} height={34} rx={6} fill={c as string} stroke={OUT} strokeWidth={6} />
        <rect x={(x as number) + 14} y={(y as number) - 24} width={(w as number) - 40} height={7} rx={3} fill="#FFFFFF" opacity={0.5} />
      </g>
    ))}
  </g>
);

// ─────────────────────────────── S1 · 158.70 · «الأغنية العالقة» — the board, socket 3 lights
export const S1: React.FC<{t: number}> = ({t}) => {
  const fo = flyOut(t, T.s1out, 0, 1);
  return (
    <BoardStage t={t} id="c04b1" board={BOARD}>
      <g transform={`translate(${fo.dx} ${fo.dy})`} opacity={fo.o}>
        <Centered t={t} id="c04t1" y={955} size={130} words={[{w: 'الأغنية', at: T.w1}, {w: 'العالقة', at: T.w2, tone: 'gold'}]} />
      </g>
    </BoardStage>
  );
};

// ─────────────────────────────── S2 + S3 · 160.25 · the supermarket: a 10-second ad, the last peaceful day
const SPK = {x: 1360, y: 170};
const WALK = {x0: 1350, x1: 950, y: 1010, s: 1.25};
const youX2 = (t: number) => moveTo(t, T.s2 - 0.2, WALK.x0, WALK.x1, 2.6);
const head2 = (t: number): [number, number] => [youX2(t), WALK.y + (-330 + youBob(t, 'c04you2')) * WALK.s];
const AisleStory: React.FC<{t: number}> = ({t}) => {
  const [hx, hy] = head2(t);
  // camera: an easy pan with him, then the punch-in on his head (S3) as the note slips in
  const [ccx, ccy, cz] = camKeys(t, [[T.s2, 1080, 545, 1.04], [T.s3 - 0.05, 990, 560, 1.1], [T.s3 + 0.45, 930, 640, 1.95], [T.peace + 0.5, 930, 650, 2.02]]);
  const playing = t >= T.ad && t < T.stop;
  const spkPulse = playing ? 1 + 0.06 * Math.abs(Math.sin((t - T.ad) * 9)) : 1;
  // the wavy ribbon of pink notes pouring out of the speaker over the aisle
  const ribbon: React.ReactNode[] = [];
  for (let i = 0; i < 20; i++) {
    const bt = T.ad + i * 0.11;
    if (bt > T.stop) break;
    const a = t - bt;
    if (a < 0 || a > 2.4) continue;
    const fade = clamp01(a / 0.15) * (1 - clamp01((a - 1.9) / 0.5)) * (t > T.stop ? 1 - clamp01((t - T.stop) / 0.3) : 1);
    const k = ease.out(clamp01(a / 2.4));
    const nx = SPK.x - 60 - k * 760, ny = SPK.y + 70 + k * 260 + Math.sin(a * 4 + i * 0.7) * 46;
    ribbon.push(<Note key={i} x={nx} y={ny} s={1.1 + 0.2 * Math.sin(i)} rot={Math.sin(a * 3 + i) * 16} o={fade} />);
  }
  // the last note drifts down into his ear (lands 163.57, slips in 163.62)
  const ear: [number, number] = [hx - 34, hy + 14];
  const [lx, ly] = move(t, T.stop, [SPK.x - 70, SPK.y + 100], ear, 0.62, ease.inOut);
  const lsway = t < T.stop + 0.62 ? Math.sin((t - T.stop) * 8) * 22 * (1 - clamp01((t - T.stop) / 0.62)) : 0;
  const slurp = clamp01((t - T.slip) / 0.3);
  const ringK = ease.inOut(clamp01((t - T.ten) / 1.5));
  const ringO = clamp01((t - T.ten + 0.1) / 0.2) * (1 - clamp01((t - T.stop - 0.15) / 0.25));
  // the old-photo moment
  const sep = ease.inOut(clamp01((t - T.lived) / 0.45));
  const dove = clamp01((t - T.peace) / 1.0);
  sfx('pop', 'c04-ring', t, T.ten, SPK.x);
  sfx('pop', 'c04-slurp', t, T.slip, ear[0], 0.08);
  return (
    <g>
      <rect x={-50} y={-50} width={2020} height={1180} fill="#140A20" />
      <g transform={`translate(960 540) rotate(${-2.5 * sep}) scale(${1 - 0.1 * sep}) translate(-960 -540)`}>
        <g style={{filter: sep > 0 ? `sepia(${0.85 * sep}) saturate(${1 - 0.25 * sep}) contrast(${1 + 0.05 * sep})` : undefined}}>
          <g transform={camT(ccx, ccy, cz)}>
            <Aisle t={t} id="c04aisle2" speaker />
            {playing && <circle cx={SPK.x} cy={SPK.y} r={130} fill={PINK} opacity={0.28 + 0.1 * Math.sin(t * 9)} filter="blur(24px)" />}
            {spkPulse !== 1 && <g transform={`translate(${SPK.x} ${SPK.y}) scale(${spkPulse})`}><ArtIcon name="ceiling-speaker" s={190} /></g>}
            {ringO > 0 && (
              <g opacity={ringO}>
                <circle cx={SPK.x} cy={SPK.y} r={130} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.25} />
                <circle cx={SPK.x} cy={SPK.y} r={130} fill="none" stroke={GOLD} strokeWidth={10} strokeLinecap="round" pathLength={1}
                  strokeDasharray={`${ringK} 1`} transform={`rotate(-90 ${SPK.x} ${SPK.y})`} />
              </g>
            )}
            {ribbon}
            <Cart x={youX2(t) - 250} y={WALK.y} s={1.15} />
            <YouPerson t={t} id="c04you2" x={youX2(t)} y={WALK.y} s={WALK.s} flip pose={t < T.stop + 0.65 ? 'hold' : 'shock'} walk={t < T.s2 + 2.3} />
            {t >= T.stop && slurp < 1 && <Note x={lx + lsway} y={ly} s={1.3 * (1 - slurp)} rot={-10} o={1} />}
            {slurp > 0 && slurp < 1 && <Sparkle x={ear[0]} y={ear[1]} r={26 * (1 - slurp)} o={1 - slurp} color={PINK} />}
          </g>
        </g>
        {ringO > 0 && (
          <NPill text="عشر ثواني" x={Math.min(1640, 960 + (SPK.x - ccx) * cz)} y={540 + (SPK.y + 200 - ccy) * cz} size={52} kind="white" id="c04ten" p={(t - T.ten) / 0.3} />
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
export const S2: React.FC<{t: number}> = ({t}) => <AisleStory t={t} />;
export const S3: React.FC<{t: number}> = ({t}) => <AisleStory t={t} />;

// ─────────────────────────────── S4 · 165.80 · «الإعلان صار ساكن في راسك» — the see-through head, a house inside
export const S4: React.FC<{t: number}> = ({t}) => {
  const S = 2.5, X = 900, Y = 1330;
  const hy = Y + (-330 + youBob(t, 'c04you4')) * S, hr = 78 * S;
  const z = lerp(1.0, 1.06, ease.inOut(clamp01((t - T.s4) / 2)));
  const glass = ease.out(clamp01((t - T.glass) / 0.4));
  const hq = pop(t, T.lives);
  const ringO = clamp01((t - T.head) / 0.3);
  sfx('pop', 'c04-house', t, T.lives, X);
  sfx('sparkle', 'c04-glass', t, T.glass, X);
  sfx('swish', 'c04-loop4', t, T.head, X);
  return (
    <g transform={`translate(${X} ${hy}) scale(${z}) translate(${-X} ${-hy})`}>
      <AisleBokeh t={t} id="c04ab4" />
      <YouPerson t={t} id="c04you4" x={X} y={Y} s={S} />
      {glass > 0 && (
        <g>
          <defs><clipPath id="c04glass4"><circle cx={X} cy={hy} r={hr * 0.93} /></clipPath></defs>
          <circle cx={X} cy={hy} r={hr * 1.05} fill={PINK} opacity={0.35 * glass} filter="blur(18px)" />
          <circle cx={X} cy={hy} r={hr * 0.93} fill="#140A30" opacity={0.92 * glass} />
          <g clipPath="url(#c04glass4)" opacity={glass}>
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

// ─────────────────────────────── S5 · 167.70 · «يعيد نفسه… وانت تسوق، وانت تذاكر، وانت تحاول تنام» — three BUILT panels R → L
const PANEL = {w: 560, h: 820, y: 130};
const PANELS = [
  {x: 1550, at: T.shop - 0.15, kind: 'shop' as const},
  {x: 960, at: T.study - 0.15, kind: 'study' as const},
  {x: 370, at: T.sleep - 0.15, kind: 'bed' as const},
];
const ringAng = (t: number, fast = 0) => t * 2.4 + fast * Math.max(0, t - T.sleep2) * 2.4;
const panelHead = (kind: 'shop' | 'study' | 'bed', x: number, t: number): [number, number] => {
  if (kind === 'shop') return [x, 900 + (-330 + youBob(t, 'c04p-shop')) * 1.0];
  if (kind === 'study') return [x - 100, 900 + (-330 + youBob(t, 'c04p-study')) * 1.0];
  return [x - 232 * 0.68, 905 - 226 * 0.68];
};
const StudyRoom: React.FC<{t: number; px: number}> = ({t, px}) => (
  <g>
    <rect x={px - 300} y={100} width={600} height={900} fill="#2A1A4E" />
    <rect x={px - 300} y={780} width={600} height={220} fill="#3A2652" />
    <path d={`M${px - 300} 780 H${px + 300}`} stroke={OUT} strokeWidth={6} />
    {/* a night window */}
    <rect x={px - 230} y={200} width={190} height={230} rx={10} fill="#16205A" stroke={OUT} strokeWidth={8} />
    <circle cx={px - 90} cy={260} r={26} fill="#FFF3C4" />
    <circle cx={px - 80} cy={252} r={24} fill="#16205A" />
    <path d={`M${px - 135} 200 V430 M${px - 230} 315 H${px - 40}`} stroke={OUT} strokeWidth={7} />
    {/* a wall shelf */}
    <rect x={px + 40} y={300} width={220} height={18} rx={6} fill="#6A4028" stroke={OUT} strokeWidth={6} />
    {[0, 1, 2, 3].map((k) => <rect key={k} x={px + 60 + k * 44} y={232} width={32} height={68} rx={4} fill={[PINK, CYAN, '#FFB547', GREEN][k]} stroke={OUT} strokeWidth={5} />)}
    {/* the warm lamp pool on the desk */}
    <ellipse cx={px + 90} cy={750} rx={230} ry={60} fill="#FFE58A" opacity={0.2 + 0.03 * Math.sin(t * 3)} filter="blur(16px)" />
  </g>
);
const BedRoom: React.FC<{t: number; px: number}> = ({t, px}) => (
  <g>
    <rect x={px - 300} y={100} width={600} height={900} fill="#10163E" />
    <rect x={px - 300} y={840} width={600} height={160} fill="#1A2050" />
    <rect x={px + 20} y={200} width={200} height={240} rx={10} fill="#0A0F30" stroke={OUT} strokeWidth={8} />
    <circle cx={px + 150} cy={270} r={34} fill="#FFF3C4" opacity={0.95} />
    <circle cx={px + 150} cy={270} r={60} fill="#FFF3C4" opacity={0.18} filter="blur(10px)" />
    {[[px + 60, 250], [px + 90, 380], [px + 190, 400]].map(([sx, sy], k) => <Sparkle key={k} x={sx} y={sy} r={8 + 3 * Math.sin(t * 3 + k)} o={0.9} color="#FFFFFF" />)}
    <path d={`M${px + 120} 200 V440 M${px + 20} 320 H${px + 220}`} stroke={OUT} strokeWidth={7} />
    <rect x={px - 250} y={250} width={140} height={110} rx={8} fill="#2A2E6A" stroke={GOLD} strokeWidth={6} />
    <ellipse cx={px} cy={880} rx={280} ry={40} fill="#5A6CFF" opacity={0.12} filter="blur(14px)" />
  </g>
);
const Panel: React.FC<{t: number; i: number}> = ({t, i}) => {
  const P = PANELS[i];
  const k = ease.out(clamp01((t - P.at) / 0.45));
  if (k <= 0) return null;
  const px = lerp(P.x + 360, P.x, k);
  const g = `c04pan${i}`;
  const L = px - PANEL.w / 2;
  const [hx, hy] = panelHead(P.kind, px, t);
  const lit = P.kind === 'bed' ? clamp01((t - T.sleep2) / 0.3) : 0;
  sfx('swoosh', `c04-panel${i}`, t, P.at, P.x, 0.2);
  return (
    <g opacity={k}>
      <defs><clipPath id={`${g}c`}><rect x={L} y={PANEL.y} width={PANEL.w} height={PANEL.h} rx={36} /></clipPath></defs>
      <rect x={L - 10} y={PANEL.y - 10} width={PANEL.w + 20} height={PANEL.h + 20} rx={44} fill={GOLD} opacity={0.35} filter="blur(16px)" />
      <g clipPath={`url(#${g}c)`}>
        {P.kind === 'shop' && (
          <g>
            <g transform={`translate(${px} ${PANEL.y + 400}) scale(0.78) translate(-960 -540)`}>
              <Aisle t={t} id="c04panaisle" xl={560} xr={1360} />
            </g>
            <Cart x={px - 200} y={900} s={0.9} />
            <YouPerson t={t} id="c04p-shop" x={px} y={900} s={1.0} flip pose="hold" walk />
          </g>
        )}
        {P.kind === 'study' && (
          <g>
            <StudyRoom t={t} px={px} />
            <YouPerson t={t} id="c04p-study" x={px - 100} y={900} s={1.0} sit="chair" pose="hold" />
            <rect x={px - 30} y={738} width={300} height={28} rx={8} fill="#8A5A3A" stroke={OUT} strokeWidth={7} />
            <rect x={px + 220} y={766} width={24} height={140} fill="#6A4028" stroke={OUT} strokeWidth={6} />
            <path d={`M${px + 10} 736 Q${px + 55} 718 ${px + 100} 734 Q${px + 145} 718 ${px + 190} 736 Z`} fill="#FFFFFF" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <g transform={`translate(${px + 210} 738) scale(0.62)`}><ArtOr name="book-stack" x={0} y={0} h={180}><BooksDrawn /></ArtOr></g>
            <g transform={`translate(${px + 175} 738) scale(0.82)`}><ArtOr name="desk-lamp" x={0} y={0} h={240}><LampDrawn t={t} /></ArtOr></g>
          </g>
        )}
        {P.kind === 'bed' && (
          <g>
            <BedRoom t={t} px={px} />
            <YouPerson t={t} id="c04p-bed" x={px} y={905} s={0.68} lie toss={ease.inOut(clamp01((t - T.sleep2) / 0.5))} />
          </g>
        )}
      </g>
      <rect x={L} y={PANEL.y} width={PANEL.w} height={PANEL.h} rx={36} fill="none" stroke={OUT} strokeWidth={14} />
      <rect x={L} y={PANEL.y} width={PANEL.w} height={PANEL.h} rx={36} fill="none" stroke={GOLD} strokeWidth={7} />
      {i > 0 && <NoteRing x={hx} y={hy - 70} rx={110 + 20 * lit} ry={30} a={ringAng(t, P.kind === 'bed' ? 1 : 0)} n={6} s={0.85} o={clamp01((t - P.at - 0.2) / 0.3)} />}
    </g>
  );
};
export const S5: React.FC<{t: number}> = ({t}) => {
  // the loop starts big in the centre, then flies onto the first panel's head
  const [h0x, h0y] = panelHead('shop', PANELS[0].x, t);
  const fk = ease.inOut(clamp01((t - (T.shop - 0.1)) / 0.5));
  const bx = lerp(960, h0x, fk), by = lerp(500, h0y - 70, fk);
  const bs = lerp(2.0, 0.85, fk), brx = lerp(420, 110, fk), bry = lerp(120, 30, fk);
  const bigO = clamp01((t - T.loop + 0.15) / 0.3);
  sfx('swish', 'c04-loop5', t, T.loop, 960, 0.2);
  return (
    <g>
      <NightSky t={t} id="c04sky5" />
      <circle cx={960} cy={540} r={520} fill={PINK} opacity={0.12} filter="blur(60px)" />
      <Bokeh t={t} n={20} color={PINK} seed={6} />
      {[2, 1, 0].map((i) => <Panel key={i} t={t} i={i} />)}
      {fk < 1 && t < T.shop + 0.5 && <circle cx={bx} cy={by} r={brx * 1.2} fill={PINK} opacity={0.2 * (1 - fk)} filter="blur(30px)" />}
      <NoteRing x={bx} y={by} rx={brx} ry={bry} a={ringAng(t)} n={fk < 0.5 ? 10 : 6} s={bs} o={bigO} />
    </g>
  );
};

// ─────────────────────────────── S6 · 171.70 · «بالألماني دودة الأذن… صور موسيقية لا إرادية»
const EAR = {x: 1300, y: 440, h: 470};
export const S6: React.FC<{t: number}> = ({t}) => {
  const cx = EAR.x - 0.04 * EAR.h, cy = EAR.y + 0.02 * EAR.h;
  const ext = ease.out(clamp01((t - T.worm) / 0.6));
  const earQ = pop(t, T.s6 + 0.05);
  const hx = 1010, hy = 320;
  const tagSw = t >= T.sci ? Math.sin((t - T.sci) * 6) * 26 * Math.exp(-(t - T.sci) * 1.6) : 0;
  const tagY = moveTo(t, T.sci, -200, 0, 0.35, ease.out);
  const pillGerman = 1 - clamp01((t - T.name + 0.3) / 0.3);
  sfx('pop', 'c04-ear', t, T.s6 + 0.05, EAR.x);
  sfx('tick', 'c04-tag', t, T.sci + 0.3, 1120);
  return (
    <g>
      <NightSky t={t} id="c04sky6" />
      <g opacity={0.85}><Rays t={t} id="c04rays6" x={1150} y={430} tone="violet" /></g>
      <circle cx={1150} cy={430} r={420} fill={PINK} opacity={0.14} filter="blur(60px)" />
      <Flag x={1440} y={330} colors={['#1A1A1A', '#DD2B2B', '#FFCE00']} horizontal size={100} t={t} at={T.german} />
      <g opacity={pillGerman}><NPill text="بالألماني" x={1640} y={170} size={48} kind="white" id="c04ger" p={(t - T.german - 0.1) / 0.3} /></g>
      {earQ.o > 0 && <g transform={`translate(${EAR.x} ${EAR.y}) scale(${earQ.s}) translate(${-EAR.x} ${-EAR.y})`} opacity={earQ.o}><Ear x={EAR.x} y={EAR.y} h={EAR.h} id="c04ear6" t={t} /></g>}
      <RevealRing t={t} at={T.worm} x={1090} y={370} r={260} color={PINK} />
      <Worm t={t} x0={cx} y0={cy} x1={hx} y1={hy} ext={ext} r={46} id="c04worm6" />
      {t >= T.sci && (
        <g transform={`translate(1100 ${hy + 40 + tagY}) rotate(${tagSw})`}>
          <path d="M0 0 V70" stroke="#FFFFFF" strokeWidth={4} />
          <g transform="translate(0 70)">
            <path d="M-62 0 H62 V96 Q62 112 46 112 H-46 Q-62 112 -62 96 Z" fill="#F4FBFF" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
            <circle cx={0} cy={14} r={7} fill="#2A1238" />
            <g transform="translate(0 102) scale(0.55)"><StoryPropIcon prop="flask" id="c04flask" /></g>
          </g>
        </g>
      )}
      <Centered t={t} id="c04t6" y={790} size={130} cx={1160} words={[{w: 'دودة', at: T.worm, tone: 'gold'}, {w: 'الأذن', at: T.udhn}]} />
      <NPill text="صور موسيقية لا إرادية" x={1160} y={925} size={48} kind="white" id="c04imi" p={(t - T.name) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── S7 + S8 · the evening STREET (BUILT): the survey, 9 of 10 people
const StreetLamp: React.FC<{x: number; base: number; t: number}> = ({x, base, t}) => (
  <g>
    <path d={`M${x - 20} 260 L${x - 210} ${base + 160} L${x + 210} ${base + 160} L${x + 20} 260 Z`} fill="#FFE6A8" opacity={0.1 + 0.015 * Math.sin(t * 3)} />
    <ellipse cx={x} cy={base + 130} rx={260} ry={46} fill="#FFE6A8" opacity={0.28} filter="blur(14px)" />
    <rect x={x - 9} y={260} width={18} height={base + 80 - 260} fill="#2A2E48" stroke={OUT} strokeWidth={5} />
    <path d={`M${x} 262 Q${x} 220 ${x - 40} 220`} fill="none" stroke={OUT} strokeWidth={12} strokeLinecap="round" />
    <path d={`M${x - 74} 216 H${x - 6} L${x - 18} 246 H${x - 62} Z`} fill="#2A2E48" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <ellipse cx={x - 40} cy={250} rx={22} ry={8} fill="#FFF3C4" />
    <circle cx={x - 40} cy={256} r={46} fill="#FFE6A8" opacity={0.4} filter="blur(14px)" />
  </g>
);
const ShopFront: React.FC<{x: number; base: number; t: number}> = ({x, base, t}) => (
  <g>
    <rect x={x} y={base - 360} width={460} height={360} fill="#2A1A4A" stroke={OUT} strokeWidth={8} />
    <rect x={x + 30} y={base - 250} width={250} height={210} rx={8} fill={PINK} opacity={0.75 + 0.05 * Math.sin(t * 2)} stroke={OUT} strokeWidth={7} />
    <rect x={x + 30} y={base - 250} width={250} height={210} rx={8} fill="#FFFFFF" opacity={0.15} />
    <rect x={x + 300} y={base - 220} width={120} height={220} rx={6} fill="#4A2A6A" stroke={OUT} strokeWidth={7} />
    <circle cx={x + 400} cy={base - 110} r={6} fill={GOLD} />
    <path d={`M${x - 10} ${base - 300} H${x + 470} L${x + 450} ${base - 262} H${x + 10} Z`} fill={PINK} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    {[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${x + 20 + k * 80} ${base - 300} h40 l-4 38 h-40 Z`} fill="#FFFFFF" opacity={0.85} />)}
    <rect x={x - 40} y={base - 40} width={540} height={80} fill={PINK} opacity={0.18} filter="blur(20px)" />
  </g>
);
const Street: React.FC<{t: number; id: string}> = ({t, id}) => {
  const base = 760;
  const walkers = [
    {x0: -120, x1: 700, at: 176.2, dur: 6.5, s: 0.52, role: 'woman' as StoryRole},
    {x0: 2040, x1: 1250, at: 177.0, dur: 7.0, s: 0.5, role: 'man' as StoryRole},
    {x0: -150, x1: 420, at: 179.0, dur: 6.0, s: 0.5, role: 'student' as StoryRole},
  ];
  return (
    <g>
      <NightSky t={t} id={`${id}-sky`} />
      <NightCity t={t} id={`${id}-city`} base={base} />
      <ShopFront x={1420} base={base} t={t} />
      {/* the sidewalk */}
      <rect x={-200} y={base} width={2320} height={520} fill="#2E2752" />
      <rect x={-200} y={base} width={2320} height={14} fill="#4A3F7A" />
      {[840, 940, 1060].map((ly) => <path key={ly} d={`M-200 ${ly} H2120`} stroke="#3C3468" strokeWidth={4} />)}
      {Array.from({length: 12}, (_, k) => <path key={k} d={`M${k * 180 - 40} ${base + 14} L${k * 210 - 160} 1080`} stroke="#3C3468" strokeWidth={4} />)}
      {walkers.map((w, i) => {
        const wx = moveTo(t, w.at, w.x0, w.x1, w.dur);
        return <g key={i} opacity={0.75}><StoryPerson x={wx} y={base + 40} s={w.s} role={w.role} rim={CYANRIM} t={t + i} id={`${id}-w${i}`} flip={w.x1 < w.x0} pose="walk" /></g>;
      })}
      <StreetLamp x={470} base={base} t={t} />
    </g>
  );
};

// S7 · 177.00 · «وحسب استطلاع، أكثر من 90%…»
export const S7: React.FC<{t: number}> = ({t}) => {
  const z = lerp(1.0, 1.05, ease.inOut(clamp01((t - T.s7) / 3)));
  const px = moveTo(t, T.s7 - 0.1, 820, 1110, 0.65);
  sfx('swish', 'c04-clip7', t, T.survey, 1400);
  return (
    <g>
      <g transform={camT(1000, 560, z)}>
        <Street t={t} id="c04st7" />
        <ellipse cx={1250} cy={985} rx={330} ry={30} fill="#000" opacity={0.3} />
        <StoryPerson x={px} y={980} s={1.0} role="man" rim={CYANRIM} t={t} id="c04pass7" pose={t < T.s7 + 0.55 ? 'walk' : t < T.survey + 0.6 ? 'idle' : 'think'} />
        <StoryPerson x={1420} y={980} s={1.0} role="woman" hat="hijab" prop="clipboard" rim={CYANRIM} t={t} id="c04surv7" flip pose={t < T.survey ? 'idle' : 'hold'} />
      </g>
      <Bubble t={t} at={T.survey + 0.05} lines={['؟']} x={1300} y={470} tx={1400} ty={560} size={64} />
      <NPill text="أكثر من" x={900} y={200} size={52} kind="white" id="c04more" p={(t - T.more) / 0.3} />
      <CountNumber t={t} at={T.n90} value="90%" x={900} y={380} size={170} tone="gold" id="c04n90" />
    </g>
  );
};

// S8 · 179.95 · «من الناس تعلق في راسهم أغنية مرة في الأسبوع على الأقل»
const ROW: StoryRole[] = ['man', 'woman', 'student', 'arabWoman', 'oldMan', 'worker', 'businessman', 'teacher', 'sheikh', 'arabMan'];
export const S8: React.FC<{t: number}> = ({t}) => {
  const [ccx, ccy, cz] = camKeys(t, [[T.s8, 1050, 540, 1.1], [T.s8 + 1.6, 950, 540, 1.08], [T.s9, 930, 540, 1.1]]);
  const n = ROW.length, x0 = 1640, x1 = 300;
  const feet = 860;
  sfx('pop', 'c04-row', t, T.people, 960);
  return (
    <g>
      <g transform={camT(ccx, ccy, cz)}>
        <Street t={t} id="c04st8" />
        {ROW.map((role, i) => {
          const x = x0 - (i * (x0 - x1)) / (n - 1);
          const q = pop(t, T.people - 0.1 + i * 0.05);
          if (q.o <= 0) return null;
          const s = 0.72;
          const ringed = i < 9;
          const rAt = T.stick + i * 0.09;
          const bobY = ringed && t > T.bob ? Math.abs(Math.sin((t - T.bob) * 7 + i * 0.5)) * -10 * clamp01((t - T.bob) / 0.2) : 0;
          const hy = feet - 330 * s + bobY;
          if (ringed) sfx('tick', `c04-r${i}`, t, rAt, x, 0.05);
          return (
            <g key={i}>
              <ellipse cx={x} cy={feet + 4} rx={70} ry={12} fill="#000" opacity={0.3} />
              <g transform={`translate(${x} ${feet}) scale(${q.s}) translate(${-x} ${-feet}) translate(0 ${bobY})`} opacity={q.o}>
                <StoryPerson x={x} y={feet} s={s} role={role} rim={CYANRIM} t={t + i * 0.7} id={`c04row${i}`} pose={!ringed && t > T.week ? 'think' : 'idle'} />
              </g>
              {ringed && <NoteRing x={x} y={hy - 70} rx={66} ry={18} a={t * 2.6 + i} n={4} s={0.62} o={pop(t, rAt).o} />}
            </g>
          );
        })}
      </g>
      <NPill text="مرة في الأسبوع على الأقل" x={960} y={935} size={48} kind="white" id="c04week" p={(t - T.week) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── S9 · 183.40 · «الحل؟ لا تضحك… علكة»
export const S9: React.FC<{t: number}> = ({t}) => {
  sfx('click', 'c04-rattle', t, T.laugh, 960);
  const rattle = t >= T.laugh && t < T.laugh + 0.45 ? Math.sin((t - T.laugh) * 60) * 7 * (1 - (t - T.laugh) / 0.45) : 0;
  return (
    <g>
      <NightSky t={t} id="c04sky9" />
      <GridFloor id="c04floor9" t={t} />
      <Spotlight x={960} y={830} top={-60} w={760} color="#FFC4E1" id="c04spot9" o={0.9} />
      {t >= T.gum && <g opacity={0.85}><Rays t={t} id="c04rays9" x={960} y={500} tone="green" /></g>}
      <g transform={`rotate(${rattle} 960 640)`}>
        <MysteryBox t={t} at={T.box} x={960} y={540} size={260} id="c04box" out={T.gum - 0.02} />
      </g>
      <RevealRing t={t} at={T.gum} x={960} y={500} r={300} color={GREEN} boom={false} />
      <HeroObject t={t} at={T.gum} src="ar-weird-brain-v2/el/chewing-gum.png" ar={0.955} x={960} y={500} h={430} glow={GREEN} enter="zoom" id="c04gum9" />
      <Flash t={t} at={T.gum} strength={0.5} />
    </g>
  );
};

// ─────────────────────────────── S10 + S11 + S12 · BEAMAN'S LAB (BUILT)
const Whiteboard: React.FC<{x: number; y: number; w: number; h: number; t: number}> = ({x, y, w, h, t}) => (
  <g>
    <rect x={x - 10} y={y - 10} width={w + 20} height={h + 20} rx={14} fill="#8A93AE" stroke={OUT} strokeWidth={7} />
    <rect x={x} y={y} width={w} height={h} rx={8} fill="#FBFDFF" stroke={OUT} strokeWidth={4} />
    <path d={`M${x + 30} ${y + h * 0.55} Q${x + w * 0.2} ${y + h * 0.2} ${x + w * 0.35} ${y + h * 0.5} T${x + w * 0.65} ${y + h * 0.45} T${x + w - 30} ${y + h * 0.4}`} fill="none" stroke={PINK} strokeWidth={7} strokeLinecap="round" />
    <Note x={x + w * 0.25} y={y + h * 0.3} s={0.8} />
    <Note x={x + w * 0.62} y={y + h * 0.25} s={0.7} c="#5AA8FF" />
    <path d={`M${x + 40} ${y + h - 40} l14 14 l26 -30`} fill="none" stroke="#2BD17E" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
    <path d={`M${x + w - 120} ${y + h - 60} h80 M${x + w - 120} ${y + h - 36} h56`} stroke="#5A6080" strokeWidth={6} strokeLinecap="round" />
    <rect x={x + w * 0.3} y={y + h + 4} width={70} height={12} rx={5} fill={RED} stroke={OUT} strokeWidth={3} opacity={0.9 + 0 * t} />
  </g>
);
const Speaker: React.FC<{x: number; y: number; t: number; s?: number}> = ({x, y, t, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + 0.04 * Math.abs(Math.sin(t * 8)))})`}>
    <rect x={-54} y={-78} width={108} height={156} rx={18} fill="#2A2450" stroke={OUT} strokeWidth={8} />
    <circle cx={0} cy={-34} r={22} fill="#1A1638" stroke={CYAN} strokeWidth={5} />
    <circle cx={0} cy={26} r={36} fill="#1A1638" stroke={PINK} strokeWidth={6} />
    <circle cx={0} cy={26} r={12} fill={PINK} opacity={0.8} />
  </g>
);
/** the night lab (deep indigo walls, a night window, warm ceiling-spot pools, dark teal floor) — the night look, never beige */
const NightLab: React.FC<{t: number; id: string}> = ({t, id}) => {
  const g = uid('c04nlab', id);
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
      {/* a night window onto the city */}
      <rect x={800} y={110} width={330} height={300} rx={14} fill="#0A0F30" stroke={OUT} strokeWidth={9} />
      {[[840, 300, 60, 110], [910, 250, 50, 160], [970, 280, 70, 130], [1050, 230, 55, 180]].map(([bx, by, bw, bh], k) => (
        <g key={k}><rect x={bx} y={by} width={bw} height={Math.min(bh, 410 - by)} fill="#1E2160" />
          {[0, 1, 2].map((j) => <rect key={j} x={bx + 10} y={by + 14 + j * 30} width={10} height={12} fill="#FFD86A" opacity={0.5 + 0.4 * Math.sin(t * 1.3 + k + j)} />)}</g>
      ))}
      <circle cx={1080} cy={160} r={22} fill="#FFF3C4" />
      <path d="M965 110 V410 M800 260 H1130" stroke={OUT} strokeWidth={8} />
      {/* warm ceiling spots */}
      {[480, 1460].map((sx, k) => (
        <g key={sx}>
          <path d={`M${sx - 40} 0 L${sx - 260} 900 L${sx + 260} 900 L${sx + 40} 0 Z`} fill="#FFE6A8" opacity={0.07 + 0.01 * Math.sin(t * 2 + k)} />
          <rect x={sx - 50} y={-10} width={100} height={26} rx={8} fill="#2A2E48" stroke={OUT} strokeWidth={5} />
          <ellipse cx={sx} cy={18} rx={36} ry={8} fill="#FFF3C4" />
        </g>
      ))}
      <rect x={-200} y={900} width={2320} height={400} fill={`url(#${g}f)`} />
      <rect x={-200} y={896} width={2320} height={10} fill={CYAN} opacity={0.5} />
      {[480, 1460].map((sx) => <ellipse key={sx} cx={sx} cy={960} rx={300} ry={50} fill="#FFE6A8" opacity={0.18} filter="blur(14px)" />)}
    </g>
  );
};
/** the lab room behind every lab shot: LabWorld + whiteboard + a shelf of flasks */
const LabRoom: React.FC<{t: number; id: string}> = ({t, id}) => (
  <g>
    <NightLab t={t} id={id} />
    <Whiteboard x={250} y={190} w={430} h={300} t={t} />
    <rect x={1300} y={330} width={420} height={20} rx={8} fill="#B89A6A" stroke={OUT} strokeWidth={6} />
    {[1340, 1420, 1500, 1580, 1660].map((fx, k) => <g key={k} transform={`translate(${fx} 328) scale(0.8)`}><StoryPropIcon prop="flask" id={`${id}-fl${k}`} /></g>)}
  </g>
);
const LabTable: React.FC<{t: number; x: number; glow: number; s?: number}> = ({t, x, glow, s = 1}) => (
  <g transform={`translate(${x} 720) scale(${s})`}>
    {glow > 0 && <g transform="translate(60 -6)" opacity={glow}><HoloRing x={0} y={0} rx={250} t={t} /></g>}
    <rect x={-270} y={0} width={540} height={34} rx={10} fill="#2C6E7A" stroke={OUT} strokeWidth={8} />
    <rect x={-250} y={34} width={24} height={200} fill="#1C4A54" stroke={OUT} strokeWidth={6} />
    <rect x={226} y={34} width={24} height={200} fill="#1C4A54" stroke={OUT} strokeWidth={6} />
    <rect x={-262} y={6} width={524} height={8} rx={4} fill="#FFFFFF" opacity={0.25} />
    <Speaker x={-180} y={-78} t={t} />
    {Array.from({length: 7}, (_, k) => {
      const a = (t * 0.9 + k / 7) % 1;
      return <Note key={k} x={-160 + a * 330} y={-170 - a * 230 + Math.sin(a * 7 + k) * 30} s={0.95} rot={Math.sin(a * 5 + k) * 14} o={Math.sin(Math.PI * a)} />;
    })}
    {[-20, 95, 210].map((hx, i) => (
      <g key={i}>
        {glow > 0 && <circle cx={hx} cy={-70} r={90} fill={CYAN} opacity={0.4 * glow * (0.8 + 0.2 * Math.sin(t * 5 + i))} filter="blur(18px)" />}
        <ArtIcon name="headphones" s={130} x={hx} y={-62} />
      </g>
    ))}
  </g>
);

// S10 · 185.45 · «الدكتور فيل بيمان من جامعة ريدينغ البريطانية سوى تجربة»
export const S10: React.FC<{t: number}> = ({t}) => {
  const sx = moveTo(t, T.s10 - 0.1, 1800, 1450, 0.75);
  const walking = t < T.s10 + 0.65;
  const glow = clamp01((t - T.exp) / 0.3);
  sfx('sparkle', 'c04-hp', t, T.exp, 1080);
  return (
    <g>
      <LabRoom t={t} id="c04lab10" />
      <LabTable t={t} x={900} glow={glow} />
      <ellipse cx={sx} cy={990} rx={120} ry={16} fill="#000" opacity={0.2} />
      <StoryPerson x={sx} y={990} s={1.1} role="scientist" outfit="labcoat" glasses prop="clipboard" rim={CYANRIM} t={t} id="c04beaman" flip pose={walking ? 'walk' : t > T.exp ? 'point' : 'idle'} />
      <NPill text="فيل بيمان" x={1450} y={460} size={52} kind="white" id="c04bea" p={(t - T.beaman) / 0.3} />
      <NPill text="جامعة ريدينغ" x={1000} y={190} size={48} kind="white" id="c04rea" p={(t - T.reading) / 0.3} />
      <UnionJack t={t} at={T.brit} x={1240} y={330} size={90} id="c04uk10" />
    </g>
  );
};

const VOL: {role: StoryRole; x: number}[] = [
  {role: 'man', x: 1620}, {role: 'woman', x: 1400}, {role: 'student', x: 1180},
  {role: 'arabWoman', x: 740}, {role: 'arabMan', x: 520}, {role: 'woman', x: 300},
];
/** one volunteer with headphones (+ his loop ring, + gum chip and chewing when gum > 0) */
const Volunteer: React.FC<{t: number; i: number; x: number; y: number; s: number; q: {s: number; o: number}; ring: number; sticky: number; gum: number; glowG?: number; lose?: number; spin?: number}> = ({
  t, i, x, y, s, q, ring, sticky, gum, glowG = 0, lose = 0, spin = 1,
}) => {
  const hy = y + (-330 + Math.sin(t * 2 + i) * 3) * s;
  const chewBob = gum > 0 ? Math.sin(t * 13 + i) * 3 * s * gum : 0;
  const gq = popRef(gum);
  return (
    <g>
      <g transform={`translate(${x} ${y}) scale(${q.s}) translate(${-x} ${-y})`} opacity={q.o}>
        {glowG > 0 && <ellipse cx={x} cy={y - 170 * s} rx={140 * s} ry={260 * s} fill={GREEN} opacity={0.35 * glowG} filter="blur(24px)" />}
        <g transform={`translate(0 ${chewBob})`}>
          <StoryPerson x={x} y={y} s={s} role={VOL[i % 6].role} rim={glowG > 0.5 ? GREEN : CYANRIM} t={t + i * 0.9} id={`c04vol${i}-${s}`} />
          <ArtIcon name="headphones" s={190 * s} x={x} y={hy - 8 * s} />
        </g>
      </g>
      <NoteRing x={x} y={hy - 110 * s} rx={92 * s} ry={24 * s} a={t * 2.4 * spin + i * 0.8} n={6} s={0.75 * s} o={ring} sticky={sticky} lose={lose} />
      {gq.o > 0 && (
        <g transform={`translate(${x + 80 * s} ${hy - 210 * s}) scale(${gq.s * s})`} opacity={gq.o}>
          <ArtIcon name="chewing-gum" s={120} />
        </g>
      )}
    </g>
  );
};

// S11 · 189.10 · «سمّع الناس أغاني لاصقة، ونص منهم مضغوا علكة بعدها»
export const S11: React.FC<{t: number}> = ({t}) => {
  const div = ease.out(clamp01((t - T.half) / 0.35));
  const sticky = clamp01((t - T.sticky - 0.2) / 0.4);
  sfx('pop', 'c04-vol', t, T.vols, 960);
  sfx('swish', 'c04-div', t, T.half, 960);
  return (
    <g>
      <LabRoom t={t} id="c04lab11" />
      {VOL.map((v, i) => (
        <Volunteer key={i} t={t} i={i} x={v.x} y={850} s={0.85} q={pop(t, T.vols - 0.15 + i * 0.07)} ring={clamp01((t - T.sticky - i * 0.06) / 0.3)} sticky={sticky}
          gum={i < 3 ? clamp01((t - T.chew - i * 0.1) / 0.3) : 0} />
      ))}
      {/* the long lab table — they sit behind it */}
      <rect x={150} y={760} width={1620} height={34} rx={10} fill="#2C6E7A" stroke={OUT} strokeWidth={8} />
      <rect x={170} y={794} width={1580} height={190} fill="#235A64" stroke={OUT} strokeWidth={7} />
      <rect x={162} y={766} width={1596} height={8} rx={4} fill="#FFFFFF" opacity={0.25} />
      {[400, 1520].map((sx) => <Speaker key={sx} x={sx} y={700} t={t} s={0.55} />)}
      {div > 0 && (
        <g>
          <rect x={950} y={lerp(-700, 220, div)} width={20} height={760} rx={10} fill={GOLD} opacity={0.4} filter="blur(10px)" />
          <rect x={954} y={lerp(-700, 220, div)} width={12} height={760} rx={6} fill={GOLD} stroke={OUT} strokeWidth={4} />
        </g>
      )}
      <NPill text="علكة" x={1400} y={190} size={48} kind="green" id="c04g11" p={(t - T.chew) / 0.3} />
    </g>
  );
};

// S12 · 192.80 · «النتيجة: اللي مضغوا العلكة صاروا يسمعون الأغنية… أقل بمقدار الثلث»
const GROUPS = [{x: 1040, gum: false, meter: 800}, {x: 1580, gum: true, meter: 1340}];
const SEG = {w: 104, h: 118, gap: 8, base: 930};
export const S12: React.FC<{t: number}> = ({t}) => {
  const [ccx, ccy, cz] = camKeys(t, [[T.s12, 1000, 560, 1.0], [T.hear, 1020, 590, 1.05], [T.s13, 1030, 600, 1.07]]);
  const fall = clamp01((t - T.less) / 0.9);
  const crack = t >= T.less - 0.2 && t < T.less + 0.1;
  const glowG = clamp01((t - T.chewed) / 0.3);
  const lose = clamp01((t - T.less) / 0.5);
  const spinUp = 1 + clamp01((t - T.s12) / 0.6);
  sfx('swoosh', 'c04-bars', t, T.s12, 1300, 0.25);
  sfx('swish', 'c04-glowg', t, T.chewed, 1580);
  sfx('thump', 'c04-crack', t, T.less, 1340);
  return (
    <g>
      <g transform={camT(ccx, ccy, cz)}>
        <LabRoom t={t} id="c04lab12" />
        {GROUPS.map((G, bi) => (
          <g key={bi}>
            {[-130, 0, 130].map((dx, j) => (
              <Volunteer key={j} t={t} i={bi === 0 ? 3 + j : j} x={G.x + dx} y={990} s={0.62} q={{s: 1, o: 1}} ring={1} sticky={0.5}
                gum={G.gum ? 1 : 0} glowG={G.gum ? glowG : 0} lose={G.gum ? lose : 0} spin={spinUp} />
            ))}
            {[0, 1, 2].map((k) => {
              const gk = ease.out(clamp01((t - T.s12 - 0.1 - k * 0.12) / 0.4));
              if (gk <= 0) return null;
              const top = SEG.base - (k + 1) * SEG.h - k * SEG.gap;
              const isLost = G.gum && k === 2;
              const fy = isLost ? fall * fall * 900 : 0;
              const fr = isLost ? fall * 34 : 0;
              const fx = isLost ? fall * 90 : 0;
              if (isLost && fall >= 1) return null;
              const h = SEG.h * gk;
              const pulse = t >= T.hear && t < T.hear + 1.4 ? 0.25 * Math.max(0, Math.sin((t - T.hear) * 9 - k * 1.2)) : 0;
              return (
                <g key={k} transform={`translate(${fx} ${fy}) rotate(${fr} ${G.meter} ${top + SEG.h / 2})`}>
                  <rect x={G.meter - SEG.w / 2 - 8} y={top + SEG.h - h - 8} width={SEG.w + 16} height={h + 16} rx={24} fill={PINK} opacity={0.3 + pulse} filter="blur(12px)" />
                  <rect x={G.meter - SEG.w / 2} y={top + SEG.h - h} width={SEG.w} height={h} rx={18} fill={PINK} stroke={OUT} strokeWidth={7} />
                  <rect x={G.meter - SEG.w / 2 + 14} y={top + SEG.h - h + 12} width={SEG.w - 28} height={10} rx={5} fill="#FFFFFF" opacity={0.45 + pulse} />
                  <Note x={G.meter - 6} y={top + SEG.h / 2 + 6 - (1 - gk) * 40} s={0.85} c="#FFFFFF" o={gk * 0.85} />
                  {isLost && crack && <path d={`M${G.meter - 56} ${top + SEG.h + 4} l24 -12 l18 10 l22 -14 l20 10 l26 -8`} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" />}
                </g>
              );
            })}
          </g>
        ))}
        {t >= T.less + 0.15 && (
          <rect x={1340 - SEG.w / 2} y={SEG.base - 3 * SEG.h - 2 * SEG.gap} width={SEG.w} height={SEG.h} rx={18} fill="none" stroke={GOLD} strokeWidth={6} strokeDasharray="16 12" opacity={0.9 * clamp01((t - T.less - 0.15) / 0.3)} />
        )}
        <NPill text="بدون علكة" x={1040} y={560} size={48} kind="white" id="c04nogum" p={(t - T.s12 - 0.2) / 0.3} />
        <NPill text="علكة" x={1580} y={560} size={48} kind="green" id="c04gum12" p={(t - T.s12 - 0.3) / 0.3} />
      </g>
      <NPill text="أقل بمقدار الثلث" x={1340} y={440} size={56} kind="gold" id="c04third" p={(t - T.third) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── S13–S17 · the MIND STAGE: the loop, the tiny theatre, the secret rehearsal, the gum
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
const chompOpen = (t: number) => Math.max(0, ...[T.works, T.works + 0.34, T.works + 0.68].map((c) => {
  const u = (t - c) / 0.3;
  return u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0;
}));

const MindStageWorld: React.FC<{t: number}> = ({t}) => {
  const lightOn = clamp01((t - T.light) / 0.08);
  const tongueK = clamp01((t - T.tongue) / 0.45), jawK = clamp01((t - T.jaw) / 0.45);
  const amp = clamp01((t - T.together) / 0.3) * lerp(1, 0.22, ease.inOut(clamp01((t - T.dim) / 0.6)));
  const wreck = clamp01((t - T.wreck) / 0.15);
  const beat = Math.sin(t * 8.4);
  // the gum drops in, then gets chomped
  const gumIn = t >= T.drop - 0.05;
  const [gx0, gy0] = move(t, T.drop - 0.05, [1060, 120], [1040, MS.top - 22], 0.42, ease.in);
  const [gx, gy] = t < T.works - 0.15 ? [gx0, gy0] : move(t, T.works - 0.15, [1040, MS.top - 22], [MS.jawX, MS.top - 80], 0.25, ease.out);
  const open = t >= T.works - 0.1 ? 0.15 + 0.85 * chompOpen(t) : 0.25 + 0.25 * amp * (0.5 + 0.5 * beat);
  const gumSq = t >= T.drop + 0.37 && t < T.drop + 0.6 ? 0.7 : t >= T.works ? lerp(0.55, 1, open) : 1;
  const wrestle = t >= T.works ? Math.sin(t * 11) * 14 * (1 - 0.5 * wreck) : 0;
  const tongueBob = amp * 0.06 * beat;
  const fallK = clamp01((t - T.wreck) / 0.42);
  const standRot = -84 * ease.in(fallK) + (fallK >= 1 ? Math.sin((t - T.wreck - 0.42) * 18) * 4 * Math.exp(-(t - T.wreck - 0.42) * 6) : 0);
  const lose = clamp01((t - T.rehearsal) / 0.5);
  sfx('pop', 'c04-tongue', t, T.tongue, MS.tongueX);
  sfx('pop', 'c04-jaw', t, T.jaw, MS.jawX);
  sfx('pop', 'c04-mute', t, T.mute, MS.mute[0]);
  sfx('pop', 'c04-knob', t, T.dim - 0.15, MS.knob[0]);
  // notes falling from the loop to the performers (the rehearsal "playing" them)
  const drops: React.ReactNode[] = [];
  if (t >= T.together && t < T.wreck + 0.2) {
    for (let k = 0; k < 20; k++) {
      const st = T.together + k * 0.45;
      const u = (t - st) / 0.7;
      if (u < 0 || u > 1) continue;
      const tx = k % 2 ? MS.jawX : MS.tongueX;
      const ku = ease.inOut(u);
      drops.push(<Note key={k} x={lerp(MS.loop[0] + (k % 2 ? 160 : -160), tx, ku)} y={lerp(MS.loop[1] + 60, MS.top - 260, ease.in(u))} s={lerp(0.9, 0.6, 1 - amp)} o={Math.sin(Math.PI * u) * (0.4 + 0.6 * amp)} />);
    }
  }
  // tiny hum notes floating up from the tongue («تدندن»)
  const hums: React.ReactNode[] = [];
  if (t >= T.hum && t < T.wreck) {
    for (let k = 0; k < 10; k++) {
      const u = (t - T.hum - k * 0.3) / 1.2;
      if (u < 0 || u > 1) continue;
      hums.push(<Note key={k} x={MS.tongueX + 40 + Math.sin(u * 6 + k) * 30} y={MS.top - 260 - ease.out(u) * 220} s={0.55} o={Math.sin(Math.PI * u) * 0.9} />);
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
      <circle cx={MS.loop[0]} cy={MS.loop[1]} r={360} fill={PINK} opacity={0.12 + 0.06 * Math.sin(t * 3)} filter="blur(50px)" />
      <NoteRing x={MS.loop[0]} y={MS.loop[1]} rx={330} ry={84} a={loopA(t)} n={9} s={1.35} lose={lose} o={1 - 0.35 * lose} />
      <g opacity={dimAll}>
        <ellipse cx={960} cy={MS.top + 110} rx={560} ry={70} fill={PINK} opacity={0.25} filter="blur(30px)" />
        {[-1, 1].map((sd) => {
          const cx = 960 + sd * 470;
          return (
            <g key={sd}>
              <path d={`M${cx} 380 Q${cx + sd * 40} 600 ${cx - sd * 10} ${MS.top + 10} L${cx + sd * 90} ${MS.top + 10} Q${cx + sd * 70} 560 ${cx + sd * 90} 380 Z`} fill="#B0306E" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
              <path d={`M${cx + sd * 30} 400 Q${cx + sd * 50} 600 ${cx + sd * 30} ${MS.top}`} fill="none" stroke="#E25A9A" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
            </g>
          );
        })}
        <path d={`M440 ${MS.top} H1480 L1440 ${MS.top + 100} H480 Z`} fill="#7A3E26" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
        {[600, 760, 920, 1080, 1240].map((px) => <path key={px} d={`M${px} ${MS.top + 6} L${px - 8} ${MS.top + 94}`} stroke="#5A2A18" strokeWidth={5} />)}
        <rect x={430} y={MS.top - 16} width={1060} height={22} rx={8} fill="#C47A3E" stroke={OUT} strokeWidth={8} />
        <path d={`M450 ${MS.top - 10} H1470`} stroke={GOLD} strokeWidth={5} opacity={0.8} />
      </g>
      {lightOn > 0 && <Spotlight x={960} y={MS.top} top={-80} w={820} color="#FFE6F2" id="c04spot14" o={lightOn * 0.95} />}
      <defs><clipPath id="c04stageclip"><rect x={300} y={-400} width={1320} height={MS.top - 4 + 400} /></clipPath></defs>
      <g clipPath="url(#c04stageclip)">
        {tongueK > 0 && <Tongue x={MS.tongueX} y={MS.top + (1 - ease.out(tongueK)) * 260} s={1.0} lean={wrestle + (t >= T.works ? 10 : 0)} sq={1 + tongueBob} id="c04tongue" />}
        {jawK > 0 && <Jaw x={MS.jawX} y={MS.top + (1 - ease.out(jawK)) * 280} s={0.95} open={open} id="c04jaw" />}
      </g>
      {/* the equaliser "mouth bars" between them */}
      {t >= T.together && [0, 1, 2, 3, 4].map((i) => {
        const okH = amp * (40 + 110 * Math.abs(Math.sin(t * 8.4 + i * 0.9)));
        const badH = 20 + 160 * rand(Math.floor(t * 18) * 7 + i);
        const h = lerp(Math.max(10, okH), badH, wreck);
        const jx = wreck > 0 ? (rand(Math.floor(t * 18) + i * 3) - 0.5) * 20 : 0;
        const bx = 905 + i * 28 + jx;
        const col = wreck > 0.5 ? RED : PINK;
        return (
          <g key={i} opacity={clamp01((t - T.together) / 0.3)}>
            <rect x={bx - 10} y={MS.top - 8 - h - 6} width={32} height={h + 12} rx={12} fill={col} opacity={0.35} filter="blur(8px)" />
            <rect x={bx} y={MS.top - 8 - h} width={14} height={h} rx={7} fill={col} stroke={OUT} strokeWidth={4} />
          </g>
        );
      })}
      {wreck > 0 && <rect x={300} y={MS.top - 400} width={1320} height={420} fill={RED} opacity={0.12 * (0.6 + 0.4 * Math.sin(t * 20)) * (1 - clamp01((t - T.wreck - 1.2) / 0.6))} filter="blur(30px)" />}
      {gumIn && <GumStick x={gx} y={gy} s={0.9} rot={t < T.works ? 8 : Math.sin(t * 9) * 10} sq={gumSq} />}
      {stuck}
      {drops}
      {hums}
      {t >= T.dim - 0.15 && (() => {
        const q = pop(t, T.dim - 0.15);
        const rot = lerp(130, -100, ease.inOut(clamp01((t - T.dim) / 0.6)));
        return (
          <g transform={`translate(${MS.knob[0]} ${MS.knob[1]}) scale(${q.s})`} opacity={q.o}>
            {Array.from({length: 9}, (_, k) => {
              const a = ((-120 + k * 30) * Math.PI) / 180;
              const on = -120 + k * 30 <= -rot + 10;
              return <circle key={k} cx={Math.sin(a) * 92} cy={-Math.cos(a) * 92} r={9} fill={on ? PINK : '#3A2A5A'} stroke={OUT} strokeWidth={3} />;
            })}
            <circle r={66} fill="#1E1A3A" stroke={OUT} strokeWidth={9} />
            <circle r={54} fill="#2E2A5A" stroke={CYAN} strokeWidth={5} />
            <g transform={`rotate(${-rot})`}><path d="M0 -8 V-48" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" /></g>
          </g>
        );
      })()}
      {t >= T.mute && t < T.drop && (() => {
        const q = pop(t, T.mute);
        return (
          <g transform={`translate(${MS.mute[0]} ${MS.mute[1]}) scale(${q.s})`} opacity={q.o}>
            <circle r={96} fill="#1A1030" opacity={0.75} />
            <path d="M-56 -26 H-26 L14 -60 V60 L-26 26 H-56 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
            <circle r={84} fill="none" stroke="#E23A4E" strokeWidth={16} />
            <path d="M-58 -58 L58 58" stroke="#E23A4E" strokeWidth={16} strokeLinecap="round" />
          </g>
        );
      })()}
      <MusicStand x={MS.stand[0]} y={MS.stand[1]} s={1.0} rot={standRot} />
      <g opacity={1 - clamp01((t - T.unaware + 0.1) / 0.25)}>
        <NPill text="اللسان" x={MS.tongueX} y={455} size={48} kind="white" id="c04tng" p={(t - T.tongue - 0.05) / 0.3} />
        <NPill text="الفك" x={MS.jawX} y={455} size={48} kind="white" id="c04jawp" p={(t - T.jaw - 0.05) / 0.3} />
      </g>
    </g>
  );
};

type CamK = [number, number, number, number][];
const CAM13: CamK = [[T.dive, 960, 330, 1.45], [T.plays, 960, 350, 1.38], [T.s14, 960, 360, 1.36]];
const CAM14: CamK = [[T.s14, 960, 360, 1.36], [T.s14 + 1.0, 960, 590, 1.18], [T.s15, 960, 600, 1.2]];
const CAM15: CamK = [[T.s15, 1010, 640, 1.38], [T.unaware, 1010, 640, 1.44]];
const CAM16: CamK = [[T.s16, 1000, 620, 1.25], [T.rehearsal + 0.9, 1110, 660, 1.56]];
/** the whole mind scene with its camera (+ the «بدون ما تحس» pull-back into your head when pull) */
const HEADC = {x: 960, y: 470, r: 330};
const MindStage: React.FC<{t: number; cam: CamK; pull?: boolean}> = ({t, cam, pull}) => {
  const [cx, cy, z0] = camKeys(t, cam);
  const bump = t >= T.wreck && t < T.wreck + 0.4 ? Math.sin((Math.PI * (t - T.wreck)) / 0.4) : 0;
  const z = z0 * (1 + 0.05 * bump);
  const pb = pull ? ease.inOut(clamp01((t - T.unaware) / 0.6)) : 0;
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
      <AisleBokeh t={t} id="c04ab15" />
      <YouPerson t={t} id={id} x={HEADC.x} y={HEADC.y + 330 * S} s={S} />
      <defs><clipPath id="c04headclip"><circle cx={960} cy={ccy} r={R} /></clipPath></defs>
      <g clipPath="url(#c04headclip)">
        <rect x={-50} y={-50} width={2020} height={1180} fill="#031318" />
        <g transform={`translate(960 ${ccy}) scale(${sc}) translate(-960 -540)`}>{inner}</g>
      </g>
      <circle cx={960} cy={ccy} r={R} fill="none" stroke={PINK} strokeWidth={30} opacity={0.4 * pb} filter="blur(14px)" />
      <circle cx={960} cy={ccy} r={R} fill="none" stroke={GOLD} strokeWidth={8} opacity={pb} />
      <path d={`M${960 + R * 0.78} ${ccy + R * 0.5} q${R * 0.08} ${R * 0.04} ${R * 0.15} -${R * 0.02}`} fill="none" stroke={GOLD} strokeWidth={9} strokeLinecap="round" opacity={clamp01((pb - 0.6) / 0.4)} />
    </g>
  );
};

// S13 · 198.45 · «ليش؟ لأن…» — close on you, the dive into your head
const CLOSE = {x: 960, y: 1020, s: 2.0};
const closeHead = (t: number, id: string): [number, number] => [CLOSE.x, CLOSE.y + (-330 + youBob(t, id)) * CLOSE.s];
export const S13: React.FC<{t: number}> = ({t}) => {
  const [hx, hy] = closeHead(t, 'c04you13');
  const P = {at: T.dive, dur: 0.9, x: hx, y: hy, r: 78 * CLOSE.s};
  const q = pop(t, T.why);
  return (
    <g>
      <g transform={portalT(t, P)}>
        <AisleBokeh t={t} id="c04ab13" />
        <YouPerson t={t} id="c04you13" x={CLOSE.x} y={CLOSE.y} s={CLOSE.s} pose="think" />
        <NoteRing x={hx} y={hy - 150} rx={220} ry={56} a={t * 2.2} n={7} s={1.0} />
        {q.o > 0 && <g transform={`translate(1250 230) scale(${q.s})`} opacity={q.o}><GlowText text="؟" x={0} y={0} size={170} tone="gold" id="c04q13" /></g>}
      </g>
      <HeadPortal t={t} id="c04portal13" {...P} rim={PINK}>
        <MindStage t={t} cam={CAM13} />
      </HeadPortal>
    </g>
  );
};
// S14 · 201.20 · «عضلات الكلام عندك، اللسان والفك، تشتغل معها»
export const S14: React.FC<{t: number}> = ({t}) => <MindStage t={t} cam={CAM14} />;
// S15 · 205.40 · «بشكل خفيف جداً، كأنك تدندن بصمت بدون ما تحس»
export const S15: React.FC<{t: number}> = ({t}) => <MindStage t={t} cam={CAM15} pull />;
// S16 · 209.55 ★ SIGNATURE · «والعلكة تشغّل نفس العضلات، فتخرّب على الأغنية البروفة حقتها»
export const S16: React.FC<{t: number}> = ({t}) => <MindStage t={t} cam={CAM16} />;

// S17 · 213.65 · reverse portal → the aisle · «يعني الحل العلمي لأغنية ما تبي تطلع من راسك… علكة بريالين»
export const S17: React.FC<{t: number}> = ({t}) => {
  const id = 'c04you17';
  const [hx, hy] = closeHead(t, id);
  const P = {at: T.s17, dur: 0.9, x: hx, y: hy, r: 78 * CLOSE.s, reverse: true};
  const inPortal = t < T.s17 + 0.9;
  const b = youBob(t, id);
  const handPt: [number, number] = [CLOSE.x + 220 * CLOSE.s, CLOSE.y + (-220 + b) * CLOSE.s];
  const handUp: [number, number] = [CLOSE.x + 150 * CLOSE.s, CLOSE.y + (-390 + b) * CLOSE.s];
  const [px, py] = move(t, T.gum2, handPt, handUp, 0.45);
  const ph = moveTo(t, T.gum2, 260, 360, 0.45);
  const packQ = pop(t, T.sol);
  const wormExt = clamp01((t - T.wont) / 0.3) * (1 - ease.in(clamp01((t - T.wont - 0.75) / 0.35)));
  const tagSw = t >= T.riyal ? Math.sin((t - T.riyal) * 7) * 18 * Math.exp(-(t - T.riyal) * 2.2) : 0;
  const tagQ = pop(t, T.riyal);
  const z = lerp(1.0, 1.04, ease.inOut(clamp01((t - T.s17) / 3.3)));
  sfx('sparkle', 'c04-pack', t, T.sol, px);
  return (
    <g>
      <g transform={inPortal ? portalT(t, P) : `translate(960 ${hy}) scale(${z}) translate(-960 ${-hy})`}>
        {/* the BUILT aisle behind him, pushed in and darkened a little so he reads */}
        <g transform={camT(1000, 520, 1.6)}><Aisle t={t} id="c04aisle17" /></g>
        <rect x={-50} y={-50} width={2020} height={1180} fill="#0A0620" opacity={0.28} />
        <Cart x={330} y={1120} s={1.6} />
        <Worm t={t} x0={hx - 140} y0={hy + 30} x1={hx - 330} y1={hy - 60} ext={wormExt} r={30} id="c04worm17" />
        <YouPerson t={t} id={id} x={CLOSE.x} y={CLOSE.y} s={CLOSE.s} chew={t > T.s17 + 0.3 ? 1 : 0} poses={[[0, 'idle'], [T.sol, 'point'], [T.gum2, 'up']]} />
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
          <g transform={`translate(${Math.min(px + 300, 1640)} ${py + 10}) rotate(${-6 + tagSw}) scale(${tagQ.s})`} opacity={tagQ.o}>
            <path d="M-150 -10 Q-200 -30 -230 20" fill="none" stroke="#FFFFFF" strokeWidth={4} />
            <NPill text="بريالين" x={0} y={0} size={60} kind="gold" id="c04riyal" />
          </g>
        )}
      </g>
      {inPortal && (
        <HeadPortal t={t} id="c04portal17" {...P} rim={PINK}>
          <MindStage t={t} cam={CAM16} />
        </HeadPortal>
      )}
    </g>
  );
};

// ─────────────────────────────── S18 · 216.95 · back to the board — the headphones snap into socket 3 (217.00), tag 217.22
export const S18: React.FC<{t: number}> = ({t}) => <BoardStage t={t} id="c04b18" board={BOARD} />;
