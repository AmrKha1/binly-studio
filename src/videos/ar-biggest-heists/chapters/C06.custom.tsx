// Custom shots for C06 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C06 · 327.00–400.30 · «إطارات فاضية» — the Gardner museum (Boston 1990). Screen coordinates (NightScreen).
import React from 'react';
import {staticFile} from 'remotion';
import {clamp01, ease, lerp} from '../../../kit/anim';
import {W, H} from '../../../kit/theme';
import {GlowText, GridFloor, NPill, NightSky, RevealRing, Sparkle, WordPop, YearBadge, nightFont, symText} from '../../../kit/night';
import {Bokeh, Bubble, CountNumber, Flash, HeroObject, Mark, Stamp} from '../../../kit/night-fx';
import {RoomWorld, StoryPerson} from '../../../kit/night-worlds';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {FlyingBills} from '../../../kit/night-props';
import {MarkPill} from '../../../kit/night-data';
import {StairEntry, StairGame, stairCamT} from '../../../kit/night-game';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {CaseFile, EmptyFrame, Robber} from '../shared';
import {INK, OUT, fadeOut, popAt} from '../shared/util';

const T = {
  open: 327.0,      // chapter start (wipe from the Louvre)
  louvre: 328.38,   // "في اللوفر"
  knew: 328.82,     // "عرفوا مين"
  stole: 329.74,    // "اللي سرق"
  museum2: 330.36,  // "في متحف ثاني"
  thirty: 332.14,   // "من أكثر من ثلاثين سنة"
  still: 333.78,    // "للحين ما يعرفون"
  who: 334.7,       // "مين دخل"
  s3: 335.26,       // "Boston" (spoken)
  d18: 336.21,      // "18"
  march: 337.16,    // "مارس"
  y1990: 337.86,    // "1990"
  clock: 338.36,    // "الساعة"
  one: 339.82,      // "وحدة وثلث"
  night: 340.86,    // "بالليل"
  s4: 341.28,       // "رجلين"
  police: 342.54,   // "لبس شرطة"
  gardner: 343.54,  // "متحف إزابيلا ستيورت غاردنر"
  somehow: 345.34,  // "وبطريقة ما"
  convinced: 346.3, // "أقنعوا الحارس"
  opens: 347.54,    // "يفتح لهم"
  s5: 348.14,       // "وبعدها"
  ease: 349.2,      // "أخذوا راحتهم"
  n81: 349.98,      // "81"
  minute: 350.24,   // "دقيقة"
  inside: 352.12,   // "داخل المتحف"
  s6: 352.68,       // "وطلعوا"
  grid: 353.28,     // "بـ13"
  piece: 354.24,    // "قطعة فنية"
  paints: 355.58,   // "منها لوحات"
  rembrandt: 356.34, // "لرامبرانت"
  vermeer: 357.02,  // "وفيرمر"
  s8: 360.86,       // "وهذي"
  biggest: 361.5,   // "أكبر"
  theft: 362.22,    // "سرقة"
  art: 362.58,      // "فنية"
  unsolved: 363.66, // "وما انحلّت"
  solved: 364.03,   // "انحلّت"
  s9: 365.02,       // "وهنا يجي"
  strange: 366.06,  // "أغرب شيء"
  owner: 366.64,    // "صاحبة المتحف"
  ownerPill: 367.34, // "المتحف"
  willed: 368.14,   // "وصّت"
  change: 368.82,   // "ما يتغير فيه شيء"
  s10: 369.64,      // "فبدل ما"
  hang: 370.84,     // "يعلّقون"
  other: 371.22,    // "لوحات ثانية"
  frames: 372.32,   // "رجّعوا الإطارات"
  empty: 372.8,     // "الفاضية"
  same: 373.46,     // "في نفس أماكنها"
  still2: 374.32,   // "وللحين"
  hung: 374.94,     // "معلّقة"
  s11: 375.46,      // "تروح المتحف"
  today: 376.32,    // "اليوم"
  stop: 376.68,     // "توقف قدام"
  frame: 377.7,     // "إطار ذهبي"
  fancy: 378.54,    // "فخم"
  nothing: 379.0,   // "وما فيه شيء"
  s12: 379.7,       // "والمتحف حاط"
  reward: 380.84,   // "مكافأة"
  n10: 381.44,      // "10 ملايين"
  dollar: 382.42,   // "دولار"
  info: 383.26,     // "لأي معلومة"
  back: 383.86,     // "ترجّع اللوحات"
  s13: 384.7,       // "10 ملايين…"
  noone: 386.12,    // "ولا أحد"
  ahad: 386.45,     // "أحد"
  talked: 386.82,   // "تكلم"
  s14: 387.28,      // "بس خلّك فاكر"
  remember: 387.58, // "خلّك"
  cal18: 388.94,    // "18"
  calMar: 390.24,   // "مارس"
  s15: 390.58,      // "لأن"
  after: 390.96,    // "بعد"
  years: 391.26,    // "13 سنة"
  exact: 392.6,     // "بالضبط"
  sameDay: 393.32,  // "في نفس اليوم"
  s16: 394.06,      // "صارت"
  next: 394.62,     // "سرقة"
  bigger: 395.02,   // "أكبر"
  twice: 395.52,    // "بمرتين"
  s17: 396.22,      // "وهالمرة"
  thief: 397.0,     // "اللص"
  disguise: 397.96, // "ما احتاج يتنكّر"
  because: 398.44,  // "لأنه كان"
  owner2: 399.26,   // "صاحب"
  house: 400.16,    // "البيت"
  end: 400.3,
};

// ── helpers ─────────────────────────────────────────────────────────────────────────────────────────────────────────
const EL = (n: string) => `ar-biggest-heists/el/${n}.png`;
const COURT = 'ar-biggest-heists/bg/gardner-courtyard.jpg';
const DUTCH = 'ar-biggest-heists/bg/gardner-dutch-room.jpg';
const RED = '#FF5A6A', CYAN = '#7FD8FF', GOLD = '#FFC928';
const AR = {frame: 1.145, storm: 1.232, hat: 1.288, pile: 1.3, key: 1.159, truck: 1.339};

/** a generated art image centred at (x, y), h tall */
const Art: React.FC<{name: string; x: number; y: number; h: number; ar: number; rot?: number; o?: number}> = ({name, x, y, h, ar, rot = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}>
    <image href={staticFile(EL(name))} x={(-h * ar) / 2} y={-h / 2} width={h * ar} height={h} />
  </g>
);

/** the storm painting (Flow art) cropped to its canvas — goes INSIDE EmptyFrame (the art's own frame is cut away) */
const stormArt = (cw: number, ch: number) => (
  <svg x={-cw / 2} y={-ch / 2} width={cw} height={ch} viewBox="130 136 740 540" preserveAspectRatio="xMidYMid slice">
    <image href={staticFile(EL('storm-painting'))} x={0} y={0} width={1000} height={1000 / AR.storm} />
  </svg>
);

/** reference pop wrapper around (x, y) */
const Pop: React.FC<{t: number; at: number; x: number; y: number; children: React.ReactNode}> = ({t, at, x, y, children}) => {
  const q = popAt(t, at);
  if (q.o <= 0) return null;
  return <g transform={`translate(${x} ${y}) scale(${q.s})`} opacity={q.o}>{children}</g>;
};
const Fade: React.FC<{t: number; out?: number; children: React.ReactNode}> = ({t, out, children}) => {
  const o = fadeOut(t, out);
  return o <= 0 ? null : <g opacity={o}>{children}</g>;
};
const Glow: React.FC<{x: number; y: number; r: number; color: string; o: number; id: string}> = ({x, y, r, color, o, id}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      <defs>
        <radialGradient id={`c06g-${id}`}>
          <stop offset="0" stopColor={color} stopOpacity={0.9} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r} fill={`url(#c06g-${id})`} />
    </g>
  );
/** Arabic ink on paper */
const Ink: React.FC<{text: string; x: number; y: number; size: number; fill?: string; o?: number}> = ({text, x, y, size, fill = INK, o = 1}) => (
  <text x={x} y={y} fontSize={size} fontFamily={nightFont()} fontWeight={800} textAnchor="middle" dominantBaseline="central" fill={fill} opacity={o}>{symText(text)}</text>
);

type PV = {x: number; y: number; s: number};
type CK = [number, number, number, number]; // time, focus x (0..1), focus y (0..1), zoom
const plateCam = (t: number, keys: CK[]) => {
  let v: PV = {x: keys[0][1], y: keys[0][2], s: keys[0][3]};
  for (let i = 1; i < keys.length; i++) {
    const a = keys[i - 1][0], b = keys[i][0];
    if (t >= a) {
      const k = ease.inOut(clamp01((t - a) / Math.max(0.01, b - a)));
      v = {x: lerp(keys[i - 1][1], keys[i][1], k), y: lerp(keys[i - 1][2], keys[i][2], k), s: lerp(keys[i - 1][3], keys[i][3], k)};
    }
  }
  const w = W * v.s, h = H * v.s;
  const left = Math.min(0, Math.max(W - w, W / 2 - v.x * w)), top = Math.min(0, Math.max(H - h, H / 2 - v.y * h));
  return {v, s: v.s, P: (x: number, y: number): [number, number] => [left + x * v.s, top + y * v.s], tr: `translate(${left} ${top}) scale(${v.s})`};
};
const Plate: React.FC<{t: number; src: string; id: string; v: PV; grade?: number}> = ({t, src, id, v, grade}) => (
  <PlateWorld t={t} src={src} id={id} at={0} dur={1} from={v} to={v} look="natural" grade={grade} />
);
const wcam = (cx: number, cy: number, z: number) => `translate(960 540) scale(${z}) translate(${-cx} ${-cy})`;

/** a fake policeman (police uniform, RED rim = the fakes) */
const Fake: React.FC<{x: number; y: number; s: number; t: number; id: string; pose?: 'idle' | 'walk' | 'hold' | 'point' | 'up' | 'think'; flip?: boolean}> = ({x, y, s, t, id, pose = 'idle', flip}) => (
  <StoryPerson x={x} y={y} s={s} t={t} role="police" rim={RED} pose={pose} flip={flip} id={id} />
);

/** a small gold frame with a dark canvas (the 13 stolen works) */
const MiniFrame: React.FC<{w: number; h: number; k: number}> = ({w, h, k}) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill="#E9A90C" stroke={OUT} strokeWidth={6} />
    <rect x={-w / 2 + 5} y={-h / 2 + 5} width={w - 10} height={8} rx={4} fill="#FFE58A" opacity={0.8} />
    <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} rx={3} fill={k % 3 === 0 ? '#2B3A34' : k % 3 === 1 ? '#3A2E22' : '#26304A'} stroke={OUT} strokeWidth={4} />
    <path d={`M${-w / 2 + 22} ${h / 2 - 26} Q0 ${-h * 0.05 - (k % 2) * 10} ${w / 2 - 22} ${h / 2 - 30}`} fill="none" stroke="#FFFFFF" strokeOpacity={0.18} strokeWidth={6} />
  </g>
);

/** a new pastoral canvas (the worker's replacement painting): sky, hills, sun */
const NewCanvas: React.FC<{w: number; h: number}> = ({w, h}) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill="#CDB48A" stroke={OUT} strokeWidth={7} />
    <rect x={-w / 2 + 14} y={-h / 2 + 14} width={w - 28} height={h - 28} fill="#9FD3F2" />
    <circle cx={w * 0.22} cy={-h * 0.18} r={h * 0.11} fill="#FFE07A" />
    <path d={`M${-w / 2 + 14} ${h * 0.12} Q${-w * 0.15} ${-h * 0.12} ${w * 0.1} ${h * 0.08} T${w / 2 - 14} ${h * 0.02} V${h / 2 - 14} H${-w / 2 + 14} Z`} fill="#5DBB6A" />
    <path d={`M${-w / 2 + 14} ${h * 0.28} Q0 ${h * 0.12} ${w / 2 - 14} ${h * 0.3} V${h / 2 - 14} H${-w / 2 + 14} Z`} fill="#3E9A55" />
  </g>
);

/** the red damask wall look (S6 + the code room) */
const Damask: React.FC<{o?: number}> = ({o = 1}) => (
  <g opacity={o}>
    <defs>
      <linearGradient id="c06dm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6A1426" /><stop offset="1" stopColor="#2E0712" /></linearGradient>
    </defs>
    <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#c06dm)" />
    {Array.from({length: 13}, (_, r) => Array.from({length: 17}, (_, c) => (
      <path key={`${r}-${c}`} d="M0 -26 Q14 0 0 26 Q-14 0 0 -26 Z" transform={`translate(${-240 + c * 150 + (r % 2) * 75} ${-200 + r * 120})`} fill="#B8424E" opacity={0.16} />
    )))}
  </g>
);

// ── S1 · 327.00 · "بس على الأقل، في اللوفر عرفوا مين اللي سرق" ─────────────────────────────────────────────────────
const SUS_X = [783, 1088, 1393, 1698];
export const S1: React.FC<{t: number}> = ({t}) => {
  const sl = moveTo(t, T.stole, 0, 340, 0.7);
  const dim = 1 - 0.5 * ease.inOut(clamp01((t - T.stole) / 0.5));
  return (
    <g>
      <NightSky t={t} id="c06s1sky" />
      <GridFloor t={t} id="c06s1fl" />
      <defs><clipPath id="c06s1c"><circle r={134} /></clipPath></defs>
      <g transform={`translate(${sl} 0)`} opacity={dim}>
        {SUS_X.map((x, i) => {
          const at = 327.1 + i * 0.22;
          cueSfx('pop', `c06-sus${i}`, t >= at && t < at + 0.3, x, {at, hit: 0.1});
          const q = popAt(t, at);
          if (q.o <= 0) return null;
          const mAt = T.knew + i * 0.12;
          if (i > 0) cueSfx('tick', `c06-ok${i}`, t >= mAt && t < mAt + 0.2, x, {at: mAt, hit: 0.05});
          const m = popAt(t, mAt);
          return (
            <g key={i} transform={`translate(${x} 470) scale(${q.s})`} opacity={q.o}>
              <circle r={140} fill="#3A2E6E" stroke={OUT} strokeWidth={8} />
              <circle r={140} fill="none" stroke={RED} strokeWidth={5} opacity={0.8} />
              <g clipPath="url(#c06s1c)"><Robber x={0} y={285} s={0.88} t={t} id={`c06s1r${i}`} /></g>
              {m.o > 0 && <g transform={`translate(100 -100) scale(${m.s})`} opacity={m.o}><Mark kind="check" x={0} y={0} r={36} /></g>}
            </g>
          );
        })}
        <NPill text="اللوفر" x={1230} y={235} size={62} kind="gold" id="c06s1l" p={(t - T.louvre) / 0.3} />
        <MarkPill t={t} at={T.knew} text="عرفوا مين" x={1230} y={730} mark="check" size={58} id="c06s1k" />
      </g>
    </g>
  );
};

// ── S2 · 330.02 · "في متحف ثاني، من أكثر من ثلاثين سنة، للحين ما يعرفون حتى مين دخل" ───────────────────────────────
const DX = 1200;
const ARCH = `M${DX - 160} 850 V560 A160 160 0 0 1 ${DX + 160} 560 V850 Z`;
export const S2: React.FC<{t: number}> = ({t}) => {
  const open = 0.28 * ease.inOut(clamp01((t - T.still) / 0.7)) + 0.24 * ease.inOut(clamp01((t - T.who + 0.15) / 0.4));
  const k = 1 - open;
  const silo = clamp01((t - T.who + 0.1) / 0.3);
  const leaf = (side: -1 | 1) => {
    const hx = DX + side * 160;
    const d = side < 0 ? `M${DX - 160} 850 V560 A160 160 0 0 1 ${DX} 400 V850 Z` : `M${DX + 160} 850 V560 A160 160 0 0 0 ${DX} 400 V850 Z`;
    return (
      <g transform={`translate(${hx} 0) scale(${k} 1) translate(${-hx} 0)`}>
        <path d={d} fill="#4A3428" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
        <rect x={DX + side * 130 - (side > 0 ? 100 : 0)} y={600} width={100} height={110} rx={8} fill="none" stroke="#2A1C14" strokeWidth={6} />
        <rect x={DX + side * 130 - (side > 0 ? 100 : 0)} y={730} width={100} height={90} rx={8} fill="none" stroke="#2A1C14" strokeWidth={6} />
        <circle cx={DX + side * 24} cy={700} r={10} fill="#E9A90C" stroke={OUT} strokeWidth={4} />
      </g>
    );
  };
  cueSfx('thump', 'c06-silo', t >= T.who && t < T.who + 0.3, DX, {at: T.who, hit: 0.1});
  return (
    <g>
      <NightSky t={t} id="c06s2sky" />
      <Glow x={DX} y={360} r={720} color="#8FA8FF" o={0.28} id="s2moon" />
      <GridFloor t={t} id="c06s2fl" />
      {/* the classical museum front */}
      <rect x={DX - 400} y={400} width={800} height={450} fill="#2C2652" stroke={OUT} strokeWidth={7} />
      {[0, 1, 2, 3, 4, 5].map((r) => <line key={r} x1={DX - 400} x2={DX + 400} y1={460 + r * 65} y2={460 + r * 65} stroke="#3A3368" strokeWidth={4} />)}
      <path d={ARCH} fill="#020108" />
      {silo > 0 && (
        <g opacity={silo}>
          <defs><clipPath id="c06s2a"><path d={ARCH} /></clipPath></defs>
          <g clipPath="url(#c06s2a)"><StoryPerson x={DX} y={870} s={0.85} t={t} role="man" body="#000000" rim="#1A1530" id="c06s2p" /></g>
        </g>
      )}
      {leaf(-1)}
      {leaf(1)}
      <path d={`M${DX - 180} 850 V560 A180 180 0 0 1 ${DX + 180} 560 V850`} fill="none" stroke="#5A4F8C" strokeWidth={22} />
      <path d={`M${DX - 180} 850 V560 A180 180 0 0 1 ${DX + 180} 560 V850`} fill="none" stroke={OUT} strokeWidth={6} />
      {[-330, -230, 230, 330].map((cx) => (
        <g key={cx}>
          <rect x={DX + cx - 36} y={410} width={72} height={440} fill="#4A4280" stroke={OUT} strokeWidth={6} />
          <rect x={DX + cx - 24} y={420} width={12} height={420} fill="#7D72B8" opacity={0.6} />
          <rect x={DX + cx - 50} y={395} width={100} height={26} rx={4} fill="#5A4F8C" stroke={OUT} strokeWidth={5} />
          <rect x={DX + cx - 50} y={830} width={100} height={24} rx={4} fill="#5A4F8C" stroke={OUT} strokeWidth={5} />
        </g>
      ))}
      <rect x={DX - 440} y={340} width={880} height={60} fill="#4A4280" stroke={OUT} strokeWidth={7} />
      <path d={`M${DX - 460} 340 L${DX} 215 L${DX + 460} 340 Z`} fill="#3B3470" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      <path d={`M${DX - 380} 328 L${DX} 228`} stroke="#8F84C8" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
      {[0, 1, 2].map((i) => <rect key={i} x={DX - 450 - i * 30} y={850 + i * 24} width={900 + i * 60} height={26} fill="#3B3470" stroke={OUT} strokeWidth={5} />)}
      {/* fog */}
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={((i * 610 + t * 26) % 2600) - 300} cy={900 + (i % 2) * 40} rx={520} ry={70} fill="#C9C3FF" opacity={0.1} />)}
      <Pop t={t} at={T.who} x={DX} y={520}><GlowText text="؟" x={0} y={0} size={170} tone="gold" id="c06s2q" /></Pop>
      <NPill text="متحف ثاني" x={DX} y={180} size={60} kind="white" id="c06s2m" p={(t - T.museum2) / 0.3} />
      <NPill text="أكثر من ثلاثين سنة" x={DX} y={90} size={56} kind="grey" id="c06s2y" p={(t - T.thirty) / 0.3} />
    </g>
  );
};

// ── S3 · 335.26 · "Boston، 18 مارس عام 1990. الساعة وحدة وثلث بالليل" ───────────────────────────────────────────────
const S3KEYS: CK[] = [[335.26, 0.5, 0.68, 1.14], [341.3, 0.5, 0.4, 1.05]];
export const S3: React.FC<{t: number}> = ({t}) => {
  const cam = plateCam(t, S3KEYS);
  const [cx, cy] = cam.P(960, 225);
  const cq = popAt(t, T.clock);
  const sweep = ease.inOut(clamp01((t - T.one) / 0.64));
  const hourA = 40 * sweep, minA = 120 * sweep;
  [0, 1, 2].forEach((i) => cueSfx('tick', `c06-clk${i}`, t >= T.one + i * 0.25 && t < T.one + i * 0.25 + 0.2, cx, {at: T.one + i * 0.25, hit: 0.02}));
  const r = 140;
  return (
    <g>
      <Plate t={t} src={COURT} id="c06s3" v={cam.v} />
      <PlateFx t={t} kind="dust" density={0.5} seed={3} />
      <Glow x={cx} y={cy} r={340} color="#CFE0FF" o={0.55 * cq.o} id="s3moon" />
      {cq.o > 0 && (
        <g transform={`translate(${cx} ${cy}) scale(${cq.s})`} opacity={cq.o}>
          <circle r={r + 16} fill="#E9A90C" stroke={OUT} strokeWidth={8} />
          <circle r={r} fill="#FFF6DE" stroke={OUT} strokeWidth={6} />
          {Array.from({length: 12}, (_, i) => (
            <line key={i} x1={0} x2={0} y1={-r * 0.86} y2={-r * (i % 3 === 0 ? 0.66 : 0.76)} stroke={OUT} strokeWidth={i % 3 === 0 ? 9 : 5} strokeLinecap="round" transform={`rotate(${i * 30})`} />
          ))}
          <path d={`M${-r * 0.7} ${-r * 0.4} A${r * 0.85} ${r * 0.85} 0 0 1 ${r * 0.1} ${-r * 0.8}`} fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
          <line x1={0} y1={12} x2={0} y2={-r * 0.48} stroke={OUT} strokeWidth={14} strokeLinecap="round" transform={`rotate(${hourA})`} />
          <line x1={0} y1={16} x2={0} y2={-r * 0.74} stroke="#E23A4E" strokeWidth={8} strokeLinecap="round" transform={`rotate(${minA})`} />
          <circle r={12} fill="#E23A4E" stroke={OUT} strokeWidth={4} />
        </g>
      )}
      <Fade t={t} out={T.clock - 0.2}>
        <NPill text="بوسطن" x={1560} y={470} size={56} kind="white" id="c06s3b" p={(t - T.s3 - 0.1) / 0.3} />
      </Fade>
      <NPill text="18 مارس" x={1560} y={120} size={56} kind="white" id="c06s3m" p={(t - T.march) / 0.3} />
      <YearBadge t={t} at={T.y1990 - 0.54} year={1990} from={2025} x={1560} y={290} id="c06s3y" />
      <NPill text="وحدة وثلث بالليل" x={cx} y={cy + r * cam.s + 90} size={56} kind="white" id="c06s3n" p={(t - T.night) / 0.3} />
    </g>
  );
};

// ── S4 · 341.28 · "رجلين لابسين لبس شرطة عند باب متحف … وبطريقة ما، أقنعوا الحارس يفتح لهم" ─────────────────────────
const S4KEYS: CK[] = [[341.28, 0.72, 0.62, 1.25], [348.2, 0.74, 0.6, 1.31]];
const DOOR = {x: 640, w: 300, top: 420, bot: 1000};
const DOOR_D = `M${DOOR.x - 150} ${DOOR.bot} V570 A150 150 0 0 1 ${DOOR.x + 150} 570 V${DOOR.bot} Z`;
export const S4: React.FC<{t: number}> = ({t}) => {
  const cam = plateCam(t, S4KEYS);
  const open = ease.inOut(clamp01((t - T.opens) / 0.55));
  const lean = ease.inOut(clamp01((t - T.somehow) / 0.4));
  const walkIn = (k: number) => moveTo(t, T.s4 - 0.1 + k * 0.12, 2150 + k * 180, 1170 + k * 260, 1.0);
  const arrived = t > T.s4 + 1.05;
  const hk = 1 - 0.85 * open;
  return (
    <g>
      <Plate t={t} src={COURT} id="c06s4" v={cam.v} grade={0.25} />
      <PlateFx t={t} kind="dust" density={0.4} seed={5} />
      {/* light spills out of the opening door over the fakes */}
      <g opacity={open}>
        <ellipse cx={1050} cy={1030} rx={760} ry={95} fill="#FFD98A" opacity={0.4} />
        <Glow x={1300} y={760} r={520} color="#FFD98A" o={0.45} id="s4spill" />
      </g>
      {[0, 1].map((k) => (
        <Fake key={k} x={walkIn(k)} y={1030} s={1.28} t={t} pose={!arrived ? 'walk' : k === 0 && t > T.opens ? 'point' : 'idle'} flip id={`c06s4f${k}`} />
      ))}
      {/* the side wall with the glass door (code, foreground) */}
      <defs>
        <linearGradient id="c06s4w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6E627E" /><stop offset="1" stopColor="#9C8FAE" /></linearGradient>
        <linearGradient id="c06s4i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE7A6" /><stop offset="1" stopColor="#E8A64A" /></linearGradient>
        <clipPath id="c06s4d"><path d={DOOR_D} /></clipPath>
      </defs>
      <path d={`M-20 -20 H1010 V1100 H-20 Z ${DOOR_D}`} fill="url(#c06s4w)" fillRule="evenodd" stroke={OUT} strokeWidth={7} />
      {Array.from({length: 11}, (_, r) => <line key={r} x1={0} x2={1010} y1={70 + r * 92} y2={70 + r * 92} stroke="#5A4E6A" strokeWidth={4} opacity={0.7} />)}
      <rect x={960} y={-20} width={70} height={1120} fill="#B5A8C6" stroke={OUT} strokeWidth={7} />
      <g clipPath="url(#c06s4d)">
        <rect x={DOOR.x - 160} y={400} width={330} height={620} fill="url(#c06s4i)" />
        <StoryPerson x={DOOR.x - 10 + 30 * lean} y={1010} s={1.0} t={t} role="man" hat="cap" body="#2F3A5A" rim={CYAN} pose={t > T.somehow ? 'think' : 'idle'} id="c06s4g" />
        {/* the door leaf (glass panel) swings in */}
        <g transform={`translate(${DOOR.x - 150} 0) scale(${hk} 1) translate(${-(DOOR.x - 150)} 0)`}>
          <path d={`${DOOR_D} M${DOOR.x - 110} 560 H${DOOR.x + 110} V790 H${DOOR.x - 110} Z`} fill="#3E2C3A" fillRule="evenodd" stroke={OUT} strokeWidth={7} />
          <rect x={DOOR.x - 110} y={560} width={220} height={230} fill="#CFEFFF" opacity={0.16} stroke={OUT} strokeWidth={6} />
          <path d={`M${DOOR.x - 80} 770 L${DOOR.x - 20} 580`} stroke="#FFFFFF" strokeWidth={12} opacity={0.3} strokeLinecap="round" />
          <rect x={DOOR.x - 110} y={830} width={220} height={130} rx={8} fill="none" stroke="#251820" strokeWidth={6} />
          <circle cx={DOOR.x + 110} cy={810} r={11} fill="#E9A90C" stroke={OUT} strokeWidth={4} />
        </g>
      </g>
      <path d={`M${DOOR.x - 172} ${DOOR.bot} V570 A172 172 0 0 1 ${DOOR.x + 172} 570 V${DOOR.bot}`} fill="none" stroke="#C9BCD8" strokeWidth={24} />
      <path d={`M${DOOR.x - 172} ${DOOR.bot} V570 A172 172 0 0 1 ${DOOR.x + 172} 570 V${DOOR.bot}`} fill="none" stroke={OUT} strokeWidth={6} />
      {/* a lantern beside the door */}
      <g transform="translate(880 520)">
        <Glow x={0} y={20} r={150} color="#FFC46B" o={0.6} id="s4lamp" />
        <rect x={-26} y={-20} width={52} height={78} rx={8} fill="#FFE7A6" stroke={OUT} strokeWidth={6} />
        <path d="M-34 -20 H34 L0 -50 Z" fill="#2A2533" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      </g>
      <Bubble t={t} at={T.convinced} lines={['شرطة']} x={430} y={300} tx={600} ty={560} size={58} mark="check"
        icon={<Art name="police-hat" x={0} y={0} h={92} ar={AR.hat} />} out={T.opens - 0.2} />
      <Fade t={t} out={T.somehow - 0.15}>
        <NPill text="لبس شرطة" x={1430} y={330} size={58} kind="red" id="c06s4p" p={(t - T.police) / 0.3} />
      </Fade>
      <NPill text="متحف إيزابيلا ستيوارت غاردنر" x={1260} y={110} size={54} kind="gold" id="c06s4m" p={(t - T.gardner) / 0.3} />
    </g>
  );
};

// ── S5 · 348.14 · "وبعدها أخذوا راحتهم. 81 دقيقة داخل المتحف" ─────────────────────────────────────────────────────
const S5KEYS: CK[] = [[348.14, 0.45, 0.42, 1.3], [352.7, 0.46, 0.42, 1.36]];
const RING = {x: 1560, y: 430, r: 190};
export const S5: React.FC<{t: number}> = ({t}) => {
  const cam = plateCam(t, S5KEYS);
  const lights = t < T.inside ? 1 : 0;
  cueSfx('click', 'c06-lightsoff', t >= T.inside && t < T.inside + 0.2, 960, {at: T.inside, hit: 0.01});
  const ring = ease.inOut(clamp01((t - T.n81) / (T.inside - T.n81)));
  // the frame being lifted off the wall
  const [fx, fy] = move(t, T.ease, [860, 300], [1165, 680], 0.9);
  const lifted = t >= T.ease;
  const beam = (k: number, hx: number, hy: number, seed: number) => {
    const tx = 700 + 330 * (0.5 + 0.5 * Math.sin(t * (0.9 + k * 0.3) + seed)), ty = 260 + 70 * Math.sin(t * 1.3 + seed * 2);
    const ang = Math.atan2(ty - hy, tx - hx), w = 70;
    const nx = -Math.sin(ang) * w, ny = Math.cos(ang) * w;
    return (
      <g key={k} opacity={lights}>
        <path d={`M${hx} ${hy} L${tx + nx} ${ty + ny} L${tx - nx} ${ty - ny} Z`} fill="#FFF6D6" opacity={0.22} />
        <ellipse cx={tx} cy={ty} rx={78} ry={64} fill="#FFF6D6" opacity={0.45} />
      </g>
    );
  };
  cueSfx('swish', 'c06-lift', t >= T.ease && t < T.ease + 0.3, 900, {at: T.ease, hit: 0.2});
  return (
    <g>
      <Plate t={t} src={DUTCH} id="c06s5" v={cam.v} grade={0.62} />
      <g transform={cam.tr}>
        <EmptyFrame t={t} x={640} y={300} w={460} h={560} s={0.26} id="c06s5a" painting="interior" glow={0.5} />
        {!lifted && <EmptyFrame t={t} x={860} y={300} w={560} h={460} s={0.3} id="c06s5b" painting={stormArt} glow={0.5} />}
        {lifted && <rect x={860 - 84} y={300 - 69} width={168} height={138} fill="#3A0E16" opacity={0.6} />}
        <EmptyFrame t={t} x={1080} y={300} w={460} h={560} s={0.26} id="c06s5c" painting="storm" glow={0.5} />
        {beam(0, 590, 590, 1)}
        {beam(1, 1010, 580, 4)}
        <g transform={`rotate(${-7 * ease.inOut(clamp01((t - T.ease) / 0.5))} 560 840)`}>
          <Fake x={560} y={840} s={0.72} t={t} pose="idle" id="c06s5f0" />
        </g>
        <Fake x={1010} y={840} s={0.72} t={t} pose={lifted ? 'hold' : 'up'} flip id="c06s5f1" />
        {lifted && <EmptyFrame t={t} x={fx} y={fy} w={560} h={460} s={0.3} id="c06s5b2" painting={stormArt} glow={0.6} />}
      </g>
      {/* the stopwatch ring: 81 minutes */}
      {t >= T.n81 - 0.3 && (
        <Pop t={t} at={T.n81 - 0.3} x={RING.x} y={RING.y}>
          <circle r={RING.r} fill="#120A2A" opacity={0.75} />
          <circle r={RING.r} fill="none" stroke="#3A3166" strokeWidth={26} />
          <circle r={RING.r} fill="none" stroke={GOLD} strokeWidth={26} strokeLinecap="round" pathLength={1} strokeDasharray={`${ring} 1`} transform="rotate(-90)" opacity={ring > 0 ? 1 : 0} />
          <circle r={RING.r + 15} fill="none" stroke={OUT} strokeWidth={5} />
          <circle r={RING.r - 15} fill="none" stroke={OUT} strokeWidth={5} />
          <line x1={0} y1={0} x2={0} y2={-RING.r + 40} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" transform={`rotate(${ring * 360})`} opacity={0.5} />
          <rect x={-22} y={-RING.r - 52} width={44} height={34} rx={8} fill={GOLD} stroke={OUT} strokeWidth={5} />
        </Pop>
      )}
      <CountNumber t={t} at={T.n81} value="81" x={RING.x} y={RING.y + 6} size={150} id="c06s5n" />
      <NPill text="دقيقة داخل المتحف" x={RING.x} y={RING.y + RING.r + 75} size={52} kind="white" id="c06s5d" p={(t - T.minute) / 0.3} />
    </g>
  );
};

// ── S6 · 352.68 · "وطلعوا بـ13 قطعة فنية، منها لوحات لرامبرانت وفيرمر" ───────────────────────────────────────────
const GRID13 = Array.from({length: 13}, (_, i) => {
  const r = i < 5 ? 0 : i < 10 ? 1 : 2;
  const c = i < 10 ? i % 5 : i - 10;
  return {x: 960 + (r < 2 ? (c - 2) * 190 : (c - 1) * 190), y: 390 + r * 160};
});
export const S6: React.FC<{t: number}> = ({t}) => {
  const dimG = 1 - 0.78 * ease.inOut(clamp01((t - T.paints) / 0.45));
  const slideR = ease.out(clamp01((t - T.paints) / 0.5));
  const [rx, ry] = move(t, T.paints, [960, 550], [1360, 470], 0.55, ease.out);
  return (
    <g>
      <Damask />
      <Bokeh t={t} n={18} color="#FFB36B" seed={6} />
      <g opacity={dimG}>
        {GRID13.map((g, i) => {
          const at = T.grid + i * 0.055;
          if (i % 3 === 0) cueSfx('pop', `c06-g${i}`, t >= at && t < at + 0.3, g.x, {at, hit: 0.1, gain: 0.7});
          return <Pop key={i} t={t} at={at} x={g.x} y={g.y}><MiniFrame w={150} h={120} k={i} /></Pop>;
        })}
        <CountNumber t={t} at={T.grid} value="13" x={960} y={200} size={140} id="c06s6c" dur={0.9} />
        <NPill text="قطعة فنية" x={960} y={870} size={58} kind="white" id="c06s6p" p={(t - T.piece) / 0.3} />
      </g>
      {slideR > 0 && (
        <g transform={`translate(${rx} ${ry}) scale(${0.45 + 0.55 * slideR})`} opacity={clamp01(slideR * 2.5)}>
          <Glow x={0} y={0} r={420} color={GOLD} o={0.35} id="s6r" />
          <Art name="storm-painting" x={0} y={0} h={470} ar={AR.storm} />
        </g>
      )}
      {t >= T.paints + 0.22 && (() => {
        const u = ease.out(clamp01((t - T.paints - 0.22) / 0.5));
        const [lx, ly] = move(t, T.paints + 0.22, [960, 550], [560, 470], 0.55, ease.out);
        return (
          <g transform={`translate(${lx} ${ly}) scale(${0.45 + 0.55 * u}) translate(${-lx} ${-ly})`} opacity={clamp01(u * 2.5)}>
            <Glow x={lx} y={ly} r={400} color="#9FC8FF" o={0.3} id="s6l" />
            <EmptyFrame t={t} x={lx} y={ly} w={500} h={460} id="c06s6v" painting="interior" />
          </g>
        );
      })()}
      <NPill text="رامبرانت" x={1360} y={790} size={58} kind={t < T.vermeer ? 'gold' : 'white'} id="c06s6r" p={(t - T.rembrandt) / 0.3} />
      <NPill text="فيرمير" x={560} y={790} size={58} kind="gold" id="c06s6v2" p={(t - T.vermeer) / 0.3} />
    </g>
  );
};

// ── the board (videos/ar-biggest-heists/board.json) ───────────────────────────────────────────────────────────────────
const BOARD: StairEntry[] = [
  {id: 'heathrow', label: '26 مليون £', at: 59.1, src: EL('plain-gold-bar'), ar: 1.242, glow: '#FFC928'},
  {id: 'fortaleza', label: '70 مليون $', at: 177.3, src: EL('cash-bales'), ar: 0.92, glow: '#9FE6FF'},
  {id: 'antwerp', label: 'أكثر من 100 مليون $', at: 226.94, src: EL('giant-diamond'), ar: 1.176, glow: '#7FD8FF'},
  {id: 'louvre', label: '100 مليون $', at: 305.72, src: EL('empress-crown'), ar: 0.942, glow: '#FFC928'},
  {id: 'gardner', label: '500 مليون $', at: 361.5, src: EL('empty-gold-frame'), ar: 1.145, glow: '#FFC928'},
  {id: 'baghdad', label: 'مليار $', at: 436.48, src: EL('cash-truck'), ar: 1.339, glow: '#7CE07C'},
  {id: 'bybit', label: 'مليار ونص $', at: 499.48, src: EL('crypto-coin-blue'), ar: 0.937, glow: '#7FD8FF'},
  {id: 'museum', label: '15 ألف قطعة', at: 625.25, src: EL('cuneiform-tablet'), ar: 0.987, glow: '#FFC928', twist: true},
];
const BP = {entries: BOARD, summitAt: 21.14, topLabel: 'الأكبر', recapAt: 591.32};
// StairGame layout (Arabic, rising right → left): step i at x = 1660 − 250·i, height 110 + 62·i, floor 836
const STEP = (i: number) => ({x: 1660 - 250 * i, top: 836 - (110 + 62 * i)});

// ── S8 · 360.86 · "وهذي أكبر سرقة فنية في التاريخ… وما انحلّت للحين" ─────────────────────────────────────────────────
export const S8: React.FC<{t: number}> = ({t}) => {
  const s5 = STEP(4);
  return (
    <>
      <NightSky t={t} id="c06s8sky" />
      <g transform={stairCamT(t, BP)}>
        <GridFloor id="c06s8f" t={t} wide />
        <StairGame t={t} id="stairs" {...BP} />
        <CaseFile t={t} at={T.unsolved} x={s5.x} y={s5.top + 215} s={0.5} rot={-4} id="c06s8cf" place="بوسطن" year="1990" enter="slap"
          art={{src: EL('storm-painting'), ar: AR.storm, glow: GOLD}}
          stamp={{text: 'ما انحلّت', tone: 'red', at: T.solved, size: 130}} />
      </g>
      <WordPop t={t} id="c06-wp8" y={935} size={100} right={1380}
        words={[{w: 'أكبر', at: T.biggest}, {w: 'سرقة', at: T.theft}, {w: 'فنية', at: T.art, tone: 'gold'}]} />
    </>
  );
};

// ── S9 · 365.02 · "وهنا يجي أغرب شيء. صاحبة المتحف وصّت إن ما يتغير فيه شيء" ───────────────────────────────────────
const S9KEYS: CK[] = [[365.02, 0.42, 0.6, 1.16], [369.7, 0.44, 0.55, 1.24]];
export const S9: React.FC<{t: number}> = ({t}) => {
  const cam = plateCam(t, S9KEYS);
  const riseY = moveTo(t, T.owner - 0.15, 1560, 1085, 0.6, ease.out);
  const rise = clamp01((t - T.owner + 0.15) / 0.3);
  const unroll = ease.out(clamp01((t - T.willed) / 0.5));
  const SW = 620 * unroll, SX = 1300, SY = 520;
  cueSfx('sparkle', 'c06-strange', t >= T.strange && t < T.strange + 0.3, 960, {at: T.strange, hit: 0.1});
  cueSfx('page', 'c06-scroll', t >= T.willed && t < T.willed + 0.3, SX, {at: T.willed, hit: 0.2});
  return (
    <g>
      <Plate t={t} src={COURT} id="c06s9" v={cam.v} />
      {/* the past: a warm golden daylight grade */}
      <rect x={0} y={0} width={W} height={H} fill="#FFB547" opacity={0.42} style={{mixBlendMode: 'soft-light'}} />
      <rect x={0} y={0} width={W} height={H} fill="#FFD27A" opacity={0.14} />
      <PlateFx t={t} kind="rays" density={0.6} seed={9} />
      <PlateFx t={t} kind="dust" density={0.5} seed={10} />
      {/* «أغرب شيء» — a gold sparkle burst */}
      {t >= T.strange && t < T.strange + 1 && Array.from({length: 10}, (_, i) => {
        const u = clamp01((t - T.strange) / 0.9), a = (i / 10) * Math.PI * 2;
        const d = 60 + 260 * ease.out(u);
        return <Sparkle key={i} x={960 + Math.cos(a) * d} y={430 + Math.sin(a) * d * 0.7} r={30 * Math.sin(u * Math.PI)} o={1 - u} color={i % 2 ? '#FFE58A' : '#FFFFFF'} />;
      })}
      {rise > 0 && (
        <g opacity={rise}>
          <Glow x={600} y={700} r={360} color={GOLD} o={0.35} id="s9isa" />
          <StoryPerson x={600} y={riseY} s={1.55} t={t} role="woman" outfit="gown" hair="bun" hairColor="#5A3A22" body="#6A2E5E" rim={GOLD}
            pose={t >= T.willed ? 'hold' : 'idle'} prop={t >= T.willed ? 'scroll' : undefined} id="c06s9i" />
        </g>
      )}
      <NPill text="إيزابيلا ستيوارت غاردنر" x={600} y={360} size={54} kind="gold" id="c06s9n" p={(t - T.ownerPill) / 0.3} />
      {unroll > 0 && (
        <g>
          <rect x={SX - SW / 2} y={SY - 290} width={SW} height={580} fill="#F6E7C1" stroke={OUT} strokeWidth={7} />
          <rect x={SX - SW / 2 + 10} y={SY - 280} width={Math.max(0, SW - 20)} height={14} fill="#FFFFFF" opacity={0.5} />
          {Array.from({length: 7}, (_, i) => {
            const lw = (i % 3 === 2 ? 0.55 : 0.82) * SW - 60;
            return lw > 0 ? <rect key={i} x={SX + SW / 2 - 40 - lw} y={SY - 210 + i * 56} width={lw} height={14} rx={7} fill="#8A6A4A" opacity={0.55} /> : null;
          })}
          {unroll > 0.8 && (
            <g transform={`translate(${SX - SW / 2 + 110} ${SY + 210})`}>
              <circle r={44} fill="#B0222E" stroke={OUT} strokeWidth={6} />
              <circle r={28} fill="none" stroke="#7A1018" strokeWidth={6} />
              <path d="M-20 40 L-30 80 L-8 64 Z M20 40 L30 80 L8 64 Z" fill="#B0222E" stroke={OUT} strokeWidth={4} />
            </g>
          )}
          {[-1, 1].map((sd) => (
            <g key={sd}>
              <rect x={SX + sd * SW / 2 - 26} y={SY - 315} width={52} height={630} rx={26} fill="#E2C58E" stroke={OUT} strokeWidth={7} />
              <rect x={SX + sd * SW / 2 - 14} y={SY - 300} width={12} height={600} fill="#FFFFFF" opacity={0.4} />
            </g>
          ))}
        </g>
      )}
      <Stamp t={t} at={T.change} text="ما يتغير فيه شيء" x={SX} y={SY - 20} size={80} rot={-6} color="#C42A3C" />
    </g>
  );
};

// ── S10 ★ · 369.64 · "فبدل ما يعلّقون لوحات ثانية، رجّعوا الإطارات الفاضية في نفس أماكنها. وللحين معلّقة" ────────────
const S10KEYS: CK[] = [[369.64, 0.501, 0.3, 2.0], [T.same, 0.5, 0.305, 1.94], [T.same + 0.75, 0.5, 0.33, 1.65], [375.6, 0.5, 0.33, 1.71]];
const FR = {x: 962, y: 300, w: 560, h: 470, s: 0.5};
const SIDE = [{x: 720, at: T.same + 0.15}, {x: 1205, at: T.same + 0.45}];
export const S10: React.FC<{t: number}> = ({t}) => {
  const cam = plateCam(t, S10KEYS);
  const [cx, cy] = cam.P(FR.x, FR.y);
  // the worker brings a new canvas … and takes it back out
  const wIn = moveTo(t, T.s10 - 0.1, 2200, 1560, 1.1);
  const wOut = moveTo(t, T.other + 0.3, 1560, 2300, 0.9);
  const wx = t < T.other + 0.3 ? wIn : wOut;
  const walking = t < T.s10 + 1.0 || t > T.other + 0.3;
  // the glint on the frame as the painting leaves
  const glint = t >= T.frames ? Math.exp(-(t - T.frames - 0.25) * 2.2) * clamp01((t - T.frames) / 0.25) : 0;
  const par = (2 - cam.s) * 120; // foreground rope parallax
  SIDE.forEach((sd, i) => cueSfx('click', `c06-lamp${i}`, t >= sd.at && t < sd.at + 0.2, cam.P(sd.x, 300)[0], {at: sd.at, hit: 0.01}));
  return (
    <g>
      <Plate t={t} src={DUTCH} id="c06s10" v={cam.v} grade={0.2} />
      <PlateFx t={t} kind="dust" density={0.45} seed={12} />
      <g transform={cam.tr}>
        {SIDE.map((sd, i) => {
          const lit = ease.out(clamp01((t - sd.at) / 0.25));
          return (
            <g key={i} opacity={0.35 + 0.65 * lit}>
              {lit > 0 && <path d={`M${sd.x - 30} 140 H${sd.x + 30} L${sd.x + 110} 420 H${sd.x - 110} Z`} fill="#FFE3A0" opacity={0.18 * lit} />}
              <EmptyFrame t={t} x={sd.x} y={300} w={460} h={560} s={0.34} id={`c06s10s${i}`} painting={i ? 'interior' : 'storm'} empty={1} glow={lit} />
            </g>
          );
        })}
        <path d={`M${FR.x - 40} 128 H${FR.x + 40} L${FR.x + 190} 470 H${FR.x - 190} Z`} fill="#FFE3A0" opacity={0.16} />
        <EmptyFrame t={t} x={FR.x} y={FR.y} w={FR.w} h={FR.h} s={FR.s} id="c06s10f" painting={stormArt} liftAt={T.frames} label={{text: 'رامبرانت', at: T.s10 + 0.3}} />
        {glint > 0.01 && (
          <g opacity={glint}>
            <rect x={FR.x - (FR.w * FR.s) / 2} y={FR.y - (FR.h * FR.s) / 2} width={FR.w * FR.s} height={FR.h * FR.s} rx={6} fill="none" stroke="#FFE58A" strokeWidth={14} />
            {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b], i) => (
              <Sparkle key={i} x={FR.x + (a * FR.w * FR.s) / 2} y={FR.y + (b * FR.h * FR.s) / 2} r={40 * glint} o={glint} color="#FFFFFF" />
            ))}
          </g>
        )}
      </g>
      <RevealRing t={t} at={T.frames + 0.05} x={cx} y={cy} r={330} boom={false} />
      {/* the worker with a new canvas (foreground) */}
      {t < T.other + 1.3 && (
        <g>
          <StoryPerson x={wx} y={1190} s={1.3} t={t} role="worker" hat="cap" outfit="overalls" body="#3A6A8A" rim={CYAN} pose={walking ? 'walk' : 'hold'} flip={t < T.other + 0.3} id="c06s10w" />
          <g transform={`translate(${wx + (t < T.other + 0.3 ? -40 : 40)} 880) rotate(${t < T.other + 0.3 ? -4 : 4})`}><NewCanvas w={330} h={240} /></g>
        </g>
      )}
      <Fade t={t} out={T.frames - 0.25}>
        <MarkPill t={t} at={T.other} text="لوحات ثانية" x={1500} y={560} mark="cross" size={56} id="c06s10o" />
      </Fade>
      {/* foreground: brass stanchions + velvet rope */}
      <g transform={`translate(${-par} ${par * 0.4})`}>
        {[150, 760].map((px) => (
          <g key={px}>
            <rect x={px - 16} y={800} width={32} height={320} fill="#8A6420" stroke={OUT} strokeWidth={7} />
            <rect x={px - 9} y={810} width={7} height={300} fill="#FFE08A" opacity={0.45} />
            <circle cx={px} cy={790} r={30} fill="#B8862A" stroke={OUT} strokeWidth={7} />
            <circle cx={px - 9} cy={781} r={8} fill="#FFE9A8" opacity={0.7} />
          </g>
        ))}
        <path d="M150 805 Q455 940 760 805" fill="none" stroke={OUT} strokeWidth={36} strokeLinecap="round" />
        <path d="M150 805 Q455 940 760 805" fill="none" stroke="#9A1630" strokeWidth={24} strokeLinecap="round" />
        <path d="M170 812 Q455 925 740 812" fill="none" stroke="#E2475F" strokeWidth={6} opacity={0.6} strokeLinecap="round" />
      </g>
      <NPill text="الإطارات الفاضية" x={cx} y={Math.min(905, cy + 235 * cam.s * 0.5 + 150)} size={60} kind="gold" id="c06s10e" p={(t - T.empty) / 0.3} />
      <NPill text="وللحين معلّقة" x={960} y={115} size={58} kind="white" id="c06s10h" p={(t - T.hung) / 0.3} />
    </g>
  );
};

// ── the code room of S11–S13 (no painted plate here: RoomWorld + red tint) ─────────────────────────────────────────
const RedRoom: React.FC<{t: number; id: string}> = ({t, id}) => (
  <g>
    <RoomWorld t={t} id={id} />
    <rect x={-1200} y={-1200} width={W + 2400} height={H + 2400} fill="#7A1022" opacity={0.55} style={{mixBlendMode: 'multiply'}} />
    <rect x={-1200} y={-1200} width={W + 2400} height={H + 2400} fill="#3A0612" opacity={0.18} />
  </g>
);

// ── S11 · 375.46 · "تروح المتحف اليوم، توقف قدام إطار ذهبي فخم… وما فيه شيء" ────────────────────────────────────────
const F11 = {x: 960, y: 430, w: 560, h: 470};
export const S11: React.FC<{t: number}> = ({t}) => {
  const k = ease.inOut(clamp01((t - T.stop) / (T.nothing - T.stop)));
  const z = lerp(1.0, 1.6, k), cy = lerp(540, F11.y, k);
  const vx = moveTo(t, T.s11 - 0.05, 2300, 1440, 1.2);
  const sweep = clamp01((t - T.frame) / 0.7);
  const fl = t >= T.fancy ? Math.sin(clamp01((t - T.fancy) / 0.6) * Math.PI) : 0;
  const B = 61;
  return (
    <g>
      <g transform={wcam(960, cy, z)}>
        <RedRoom t={t} id="c06s11r" />
        <EmptyFrame t={t} x={F11.x} y={F11.y} w={F11.w} h={F11.h} id="c06s11f" painting={stormArt} empty={1} spot />
        {sweep > 0 && sweep < 1 && (
          <g>
            <defs>
              <clipPath id="c06s11c"><path d={`M${F11.x - F11.w / 2} ${F11.y - F11.h / 2} h${F11.w} v${F11.h} h${-F11.w} Z M${F11.x - F11.w / 2 + B} ${F11.y - F11.h / 2 + B} v${F11.h - 2 * B} h${F11.w - 2 * B} v${-(F11.h - 2 * B)} Z`} clipRule="evenodd" /></clipPath>
            </defs>
            <g clipPath="url(#c06s11c)">
              <rect x={F11.x - 420 + 840 * ease.inOut(sweep)} y={F11.y - 400} width={90} height={800} fill="#FFFFFF" opacity={0.6} transform={`rotate(20 ${F11.x} ${F11.y})`} />
            </g>
          </g>
        )}
        {fl > 0 && [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b], i) => (
          <Sparkle key={i} x={F11.x + (a * F11.w) / 2} y={F11.y + (b * F11.h) / 2} r={34 * fl} o={fl} color="#FFF3C4" />
        ))}
        {t >= T.s11 - 0.05 && <StoryPerson x={vx} y={1420} s={2.0} t={t} role="man" body="#33456A" rim={CYAN} pose={t < T.stop ? 'walk' : 'idle'} flip id="c06s11v" />}
      </g>
      <Fade t={t} out={T.nothing - 0.4}>
        <NPill text="اليوم" x={1620} y={140} size={60} kind="gold" id="c06s11t" p={(t - T.today) / 0.3} />
      </Fade>
      <WordPop t={t} id="c06-wp11" y={540} size={120} right={1250}
        words={[{w: 'وما', at: T.nothing}, {w: 'فيه', at: 379.24}, {w: 'شيء', at: 379.57, tone: 'grey'}]} />
    </g>
  );
};

// ── the reward poster (S12–S13) ─────────────────────────────────────────────────────────────────────────────────────
const PST = {w: 540, h: 660};
const Poster: React.FC<{t: number; slapAt: number; pulseAt?: number; id: string}> = ({t, slapAt, pulseAt, id}) => {
  const u = clamp01((t - slapAt) / 0.18);
  if (t < slapAt) return null;
  const sl = 1 + 0.45 * Math.pow(1 - u, 3);
  const pu = pulseAt !== undefined && t >= pulseAt ? Math.sin(clamp01((t - pulseAt) / 0.5) * Math.PI) : 0;
  return (
    <g transform={`scale(${sl}) rotate(${2 - 2 * u})`} opacity={clamp01(u * 3)}>
      <rect x={-PST.w / 2 + 14} y={-PST.h / 2 + 18} width={PST.w} height={PST.h} rx={14} fill="#000000" opacity={0.3} />
      <rect x={-PST.w / 2} y={-PST.h / 2} width={PST.w} height={PST.h} rx={14} fill="#FFF4DC" stroke={OUT} strokeWidth={9} />
      <rect x={-PST.w / 2} y={-PST.h / 2} width={PST.w} height={140} rx={14} fill="#E9A90C" stroke={OUT} strokeWidth={9} />
      <rect x={-PST.w / 2 + 16} y={-PST.h / 2 + 12} width={PST.w - 32} height={14} rx={7} fill="#FFE58A" />
      <GlowText text="مكافأة" x={0} y={-PST.h / 2 + 72} size={84} tone="white" id={`${id}-h`} />
      <g transform={`translate(0 ${-20}) scale(${1 + 0.12 * pu})`}>
        <CountNumber t={t} at={T.n10} value="10 ملايين $" x={0} y={0} size={86} id={`${id}-n`} />
      </g>
      <rect x={-PST.w / 2 + 60} y={90} width={PST.w - 120} height={10} rx={5} fill="#C9B590" />
      <circle cx={0} cy={-PST.h / 2 + 10} r={22} fill="#E23A4E" stroke={OUT} strokeWidth={6} />
      <circle cx={-6} cy={-PST.h / 2 + 4} r={6} fill="#FFFFFF" opacity={0.7} />
    </g>
  );
};
const FR12 = {x: 640, y: 255, w: 330, h: 270};
const PX = 1280, PY = 470;

// ── S12 · 379.70 · "والمتحف حاط مكافأة 10 ملايين دولار لأي معلومة ترجّع اللوحات" ────────────────────────────────────
export const S12: React.FC<{t: number}> = ({t}) => {
  const k = ease.inOut(clamp01((t - T.s12) / 0.9));
  const z = lerp(1.9, 1.0, k), ccx = lerp(FR12.x, 960, k), ccy = lerp(FR12.y + 20, 540, k);
  cueSfx('thump', 'c06-poster', t >= T.reward && t < T.reward + 0.3, PX, {at: T.reward, hit: 0.15});
  cueSfx('swish', 'c06-arrow', t >= T.back && t < T.back + 0.3, 900, {at: T.back, hit: 0.15});
  // the dotted gold arrow (poster → the empty frame)
  const au = ease.inOut(clamp01((t - T.back) / 0.55));
  const P0: [number, number] = [PX - PST.w / 2 - 10, 300], P1: [number, number] = [900, 130], P2: [number, number] = [FR12.x + FR12.w / 2 + 30, FR12.y];
  const bz = (s: number): [number, number] => [(1 - s) ** 2 * P0[0] + 2 * (1 - s) * s * P1[0] + s * s * P2[0], (1 - s) ** 2 * P0[1] + 2 * (1 - s) * s * P1[1] + s * s * P2[1]];
  const N = 12;
  const [ex, ey] = bz(1), [qx, qy] = bz(0.92);
  const ang = (Math.atan2(ey - qy, ex - qx) * 180) / Math.PI;
  return (
    <g>
      <g transform={wcam(ccx, ccy, z)}>
        <RedRoom t={t} id="c06s12r" />
        <EmptyFrame t={t} x={FR12.x} y={FR12.y} w={FR12.w} h={FR12.h} id="c06s12f" painting={stormArt} empty={1} />
      </g>
      <g transform={`translate(${PX} ${PY})`}><Poster t={t} slapAt={T.reward} id="c06s12p" /></g>
      <HeroObject t={t} at={T.dollar} src={EL('money-pile')} ar={AR.pile} x={PX} y={862} h={210} glow={GOLD} id="c06s12m" sparkles={3} />
      <FlyingBills t={t} at={T.dollar} x={PX} y={800} n={12} spread={560} dur={2} />
      <NPill text="لأي معلومة" x={PX} y={PY + 190} size={52} kind="white" id="c06s12i" p={(t - T.info) / 0.3} />
      {au > 0 && (
        <g>
          {Array.from({length: N}, (_, i) => {
            const s = (i + 0.5) / N;
            if (s > au * 0.92) return null;
            const [x, y] = bz(s);
            return <circle key={i} cx={x} cy={y} r={9} fill={GOLD} stroke={OUT} strokeWidth={3} />;
          })}
          {au > 0.9 && <path d="M0 0 L-34 -20 L-34 20 Z" transform={`translate(${ex} ${ey}) rotate(${ang})`} fill={GOLD} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />}
        </g>
      )}
    </g>
  );
};

// ── S13 · 384.70 · "10 ملايين… ولا أحد تكلم" ────────────────────────────────────────────────────────────────────────
export const S13: React.FC<{t: number}> = ({t}) => {
  const z = lerp(1.0, 0.95, ease.inOut(clamp01((t - T.s13) / 2.5)));
  const grey = ease.inOut(clamp01((t - T.noone) / 0.5));
  const shift = ease.inOut(clamp01((t - T.talked + 0.1) / 0.45));
  const [gx, gy] = move(t, T.talked - 0.1, [0, 0], [330, -30], 0.45);
  const gs = 1 - 0.38 * shift;
  return (
    <g>
      <g transform={wcam(960, 540, z)}>
        <RedRoom t={t} id="c06s13r" />
        <EmptyFrame t={t} x={FR12.x} y={FR12.y} w={FR12.w} h={FR12.h} id="c06s13f" painting={stormArt} empty={1} />
      </g>
      <g transform={`translate(${PX + gx} ${PY + gy}) scale(${gs}) translate(${-PX} ${-PY})`}>
        <g transform={`translate(${PX} ${PY})`}><Poster t={t} slapAt={T.reward} pulseAt={T.s13} id="c06s12p" /></g>
        <g style={{filter: `grayscale(${grey}) brightness(${1 - 0.35 * grey})`}}>
          <HeroObject t={t} at={T.dollar} src={EL('money-pile')} ar={AR.pile} x={PX} y={862} h={210} glow={GOLD} id="c06s12m" sparkles={3 * (1 - grey)} />
        </g>
        <NPill text="لأي معلومة" x={PX} y={PY + 190} size={52} kind="white" id="c06s12i" p={1} />
      </g>
      <CaseFile t={t} at={T.talked} x={1060} y={560} s={0.7} rot={-3} id="c06s13cf" place="بوسطن" year="1990" enter="slide" from={[0, 700]}
        art={{src: EL('storm-painting'), ar: AR.storm, glow: GOLD}}
        meter={{stolen: {label: '13 قطعة', at: T.talked + 0.08, kind: 'white'}, gone: {label: 'للحين ما رجع', at: T.talked + 0.2, tone: 'dark', mark: ''}}} />
      <WordPop t={t} id="c06-wp13" y={940} size={96} right={1400}
        words={[{w: 'ولا', at: T.noone, tone: 'grey'}, {w: 'أحد', at: T.ahad, tone: 'grey'}, {w: 'تكلم', at: T.talked}]} />
    </g>
  );
};

// ── the tear-off calendar (S14–S15) ─────────────────────────────────────────────────────────────────────────────────
const Calendar: React.FC<{t: number; numAt: number; monthAt: number; pinAt: number; flashAt?: number}> = ({t, numAt, monthAt, pinAt, flashAt}) => {
  const n = popAt(t, numAt), m = popAt(t, monthAt);
  const pin = t < pinAt - 0.2 ? -1 : ease.in(clamp01((t - pinAt + 0.2) / 0.2));
  const ring = clamp01((t - pinAt) / 0.4);
  const fl = flashAt !== undefined && t >= flashAt ? Math.exp(-(t - flashAt) * 2.5) : 0;
  return (
    <g>
      {ring > 0 && (
        <g opacity={ring}>
          <rect x={-282} y={-382} width={564} height={650} rx={40} fill="none" stroke={GOLD} strokeWidth={30} opacity={0.25 + 0.4 * fl} />
          <rect x={-282} y={-382} width={564} height={650} rx={40} fill="none" stroke={GOLD} strokeWidth={8} />
        </g>
      )}
      <rect x={-240} y={-210} width={500} height={460} rx={18} fill="#000" opacity={0.28} />
      <rect x={-250} y={-225} width={500} height={460} rx={18} fill="#FFFDF6" stroke={OUT} strokeWidth={8} />
      {fl > 0.01 && <rect x={-250} y={-225} width={500} height={460} rx={18} fill={GOLD} opacity={0.45 * fl} />}
      <rect x={-262} y={-340} width={524} height={130} rx={22} fill="#E23A4E" stroke={OUT} strokeWidth={8} />
      <rect x={-240} y={-326} width={330} height={16} rx={8} fill="#FFFFFF" opacity={0.45} />
      {[-150, 0, 150].map((rx) => <rect key={rx} x={rx - 14} y={-372} width={28} height={74} rx={14} fill="#B9C0CC" stroke={OUT} strokeWidth={6} />)}
      {n.o > 0 && <g transform={`translate(0 -40) scale(${n.s})`} opacity={n.o}><Ink text="18" x={0} y={0} size={250} /></g>}
      {m.o > 0 && <g transform={`translate(0 150) scale(${m.s})`} opacity={m.o}><Ink text="مارس" x={0} y={0} size={96} fill="#C42A3C" /></g>}
      {pin >= 0 && (
        <g transform={`translate(190 ${-260 - 260 * (1 - pin)}) rotate(-20)`} opacity={clamp01(pin * 3)}>
          <line x1={0} y1={0} x2={0} y2={60} stroke="#6A7488" strokeWidth={8} strokeLinecap="round" />
          <circle cx={0} cy={0} r={34} fill="#E23A4E" stroke={OUT} strokeWidth={7} />
          <circle cx={-10} cy={-10} r={10} fill="#FFFFFF" opacity={0.6} />
        </g>
      )}
    </g>
  );
};
const CAL = {x: 760, y: 560};

// ── S14 · 387.28 · "بس خلّك فاكر التاريخ: 18 مارس" ──────────────────────────────────────────────────────────────────
export const S14: React.FC<{t: number}> = ({t}) => {
  const drop = T.remember - 0.1;
  const y = moveTo(t, drop, -500, CAL.y, 0.45, ease.out);
  const land = clamp01((t - drop - 0.45) / 0.25);
  const sq = 1 - 0.05 * Math.sin(land * Math.PI);
  cueSfx('thump', 'c06-cal', t >= drop + 0.4 && t < drop + 0.6, CAL.x, {at: drop + 0.4, hit: 0.05});
  cueSfx('pop', 'c06-cal18', t >= T.cal18 && t < T.cal18 + 0.3, CAL.x, {at: T.cal18, hit: 0.12});
  cueSfx('thump', 'c06-pin', t >= T.calMar && t < T.calMar + 0.3, CAL.x + 190, {at: T.calMar, hit: 0.02});
  return (
    <g>
      <NightSky t={t} id="c06s14sky" />
      <GridFloor t={t} id="c06s14fl" />
      <Glow x={CAL.x} y={CAL.y} r={520} color="#B98BFF" o={0.3} id="s14g" />
      {t >= drop && (
        <g transform={`translate(${CAL.x} ${y}) scale(${1 / sq} ${sq})`}>
          <Calendar t={t} numAt={T.cal18} monthAt={T.calMar} pinAt={T.calMar} />
        </g>
      )}
    </g>
  );
};

// ── S15 · 390.58 · "لأن بعد 13 سنة بالضبط، في نفس اليوم" ───────────────────────────────────────────────────────────
const flips = (e: number) => Math.floor(3 * e + 3.2 * e * e); // accelerating page count after "بعد"
export const S15: React.FC<{t: number}> = ({t}) => {
  const up = ease.inOut(clamp01((t - T.s15) / 0.5));
  const cy = lerp(CAL.y, 505, up), cs = lerp(1, 0.86, up);
  const stopE = T.exact - T.after;
  const e = Math.max(0, Math.min(t, T.exact) - T.after);
  const nf = t < T.after ? 0 : flips(e);
  const snap = t >= T.exact ? Math.sin(clamp01((t - T.exact) / 0.25) * Math.PI) : 0;
  [0, 0.45, 0.85, 1.25].forEach((d, i) => cueSfx('page', `c06-flip${i}`, t >= T.after + d && t < T.after + d + 0.2, 1000, {at: T.after + d, hit: 0.05}));
  cueSfx('tick', 'c06-snap', t >= T.exact && t < T.exact + 0.2, CAL.x, {at: T.exact, hit: 0.02});
  const SY = 870;
  const strip = (k: number, first: boolean) => (
    <g>
      <rect x={-190} y={-60} width={380} height={120} rx={14} fill="#FFFDF6" stroke={OUT} strokeWidth={7} />
      {first ? <Ink text="1990" x={0} y={4} size={78} /> : [-18, 18].map((yy, i) => <rect key={`${k}-${i}`} x={-120} y={yy - 7} width={i ? 160 : 240} height={14} rx={7} fill="#C9C3D8" />)}
    </g>
  );
  // the last few pages in flight
  const flying: React.ReactNode[] = [];
  if (t >= T.after) {
    for (let j = Math.max(0, nf - 4); j < Math.min(nf, flips(stopE)); j++) {
      // time this page tore off: solve 3e + 3.2e² = j + 1
      const te = (-3 + Math.sqrt(9 + 12.8 * (j + 1))) / 6.4;
      const u = clamp01((e + Math.max(0, t - T.exact) - te) / 0.4);
      if (u >= 1) continue;
      const k = ease.in(u);
      flying.push(
        <g key={j} transform={`translate(${CAL.x + 720 * k} ${SY - 620 * k}) rotate(${40 * k})`} opacity={1 - u}>
          {strip(j, j === 0)}
        </g>
      );
    }
  }
  return (
    <g>
      <NightSky t={t} id="c06s15sky" />
      <GridFloor t={t} id="c06s15fl" />
      <Glow x={CAL.x} y={cy} r={520} color="#B98BFF" o={0.3} id="s15g" />
      <g transform={`translate(${CAL.x} ${cy}) scale(${cs})`}>
        <Calendar t={t} numAt={300} monthAt={300} pinAt={300} flashAt={T.sameDay} />
      </g>
      <g transform={`translate(${CAL.x} ${SY}) scale(${1 + 0.07 * snap})`}>{strip(nf, nf === 0)}</g>
      {flying}
      <Fade t={t} out={T.sameDay - 0.2}>
        <NPill text="بعد 13 سنة" x={CAL.x} y={96} size={58} kind="white" id="c06s15y" p={(t - T.years) / 0.3} />
      </Fade>
      <MarkPill t={t} at={T.sameDay} text="نفس اليوم" x={CAL.x + 40} y={96} mark="check" size={58} id="c06s15d" />
    </g>
  );
};

// ── S16 · 394.06 · "صارت سرقة أكبر بمرتين" — back on the board: a black silhouette on step 6 ────────────────────────
export const S16: React.FC<{t: number}> = ({t}) => {
  const z = 0.9 * (1 + 0.004 * Math.max(0, t - T.s16));
  const s5 = STEP(4), s6 = STEP(5);
  const rise = ease.out(clamp01((t - T.next + 0.1) / 0.45));
  const br = ease.inOut(clamp01((t - T.bigger) / 0.4));
  const x2 = popAt(t, T.twice);
  cueSfx('boom', 'c06-silo6', t >= T.next && t < T.next + 0.3, 1060, {at: T.next, hit: 0.1});
  cueSfx('boom', 'c06-x2', t >= T.twice && t < T.twice + 0.3, 1180, {at: T.twice, hit: 0.1, gain: 1.6});
  cueSfx('swish', 'c06-bracket', t >= T.bigger && t < T.bigger + 0.3, 1180, {at: T.bigger, hit: 0.15});
  const ghost = `M${s6.x - 116} 836 V${s6.top + 18} Q${s6.x - 116} ${s6.top} ${s6.x - 98} ${s6.top} H${s6.x + 98} Q${s6.x + 116} ${s6.top} ${s6.x + 116} ${s6.top + 18} V836`;
  const bracket = `M${s5.x} 205 V150 H${s6.x} V${s6.top - 230}`;
  return (
    <>
      <NightSky t={t} id="c06s16sky" />
      <g transform={`translate(1180 836) scale(${z}) translate(${-535} -836)`}>
        <GridFloor id="c06s16f" t={t} wide />
        <StairGame t={t} id="stairs" {...BP} />
        <path d={ghost} fill="#1A1238" opacity={0.6} />
        <path d={ghost} fill="none" stroke="#B98BFF" strokeWidth={8} strokeDasharray="26 16" strokeLinecap="round" />
        {rise > 0 && (
          <g opacity={rise} transform={`translate(0 ${60 * (1 - rise)})`}>
            <Glow x={s6.x} y={s6.top - 110} r={230} color="#E23A4E" o={0.6} id="s16g" />
            <g style={{filter: 'brightness(0) drop-shadow(0 0 10px #FF5A6A) drop-shadow(0 0 3px #FF5A6A)'}}><Art name="cash-truck" x={s6.x} y={s6.top - 114} h={200} ar={AR.truck} /></g>
          </g>
        )}
        {br > 0 && <path d={bracket} fill="none" stroke={GOLD} strokeWidth={10} strokeDasharray="22 14" strokeLinecap="round" pathLength={1} style={{strokeDasharray: `${br} 1`}} />}
        {x2.o > 0 && <g transform={`translate(${(s5.x + s6.x) / 2} 70) scale(${x2.s})`} opacity={x2.o}><GlowText text="×2" x={0} y={0} size={130} tone="gold" id="c06s16x" /></g>}
      </g>
      <Flash t={t} at={T.twice} strength={0.3} />
    </>
  );
};

// ── S17 · 396.22 · "وهالمرة اللص ما احتاج يتنكّر. لأنه كان صاحب البيت" ───────────────────────────────────────────────
const BX = 1330;
export const S17: React.FC<{t: number}> = ({t}) => {
  const fall = ease.in(clamp01((t - T.because + 0.1) / 0.55));
  const hy = moveTo(t, T.thief - 0.35, -200, 470, 0.45, ease.out);
  const xm = popAt(t, T.disguise);
  const ry = moveTo(t, T.because, 1400, 900, 0.6, ease.out);
  const ro = clamp01((t - T.because) / 0.3);
  const door = clamp01((t - T.because + 0.3) / 0.4);
  cueSfx('thump', 'c06-hat', t >= T.thief + 0.08 && t < T.thief + 0.3, 760, {at: T.thief + 0.08, hit: 0.02});
  return (
    <g>
      <NightSky t={t} id="c06s17sky" />
      <GridFloor t={t} id="c06s17fl" />
      {/* the grand building: columns, a doorway full of gold light */}
      <Glow x={BX} y={620} r={520} color={GOLD} o={0.3 * door} id="s17door" />
      <rect x={BX - 330} y={330} width={660} height={540} fill="#2C2652" stroke={OUT} strokeWidth={7} />
      <path d={`M${BX - 130} 870 V520 A130 130 0 0 1 ${BX + 130} 520 V870 Z`} fill="#0A0618" />
      <path d={`M${BX - 130} 870 V520 A130 130 0 0 1 ${BX + 130} 520 V870 Z`} fill="#FFD45A" opacity={0.85 * door} />
      <defs><clipPath id="c06s17d"><path d={`M${BX - 130} 870 V520 A130 130 0 0 1 ${BX + 130} 520 V870 Z`} /></clipPath></defs>
      {ro > 0 && (
        <g opacity={ro}>
          <g clipPath="url(#c06s17d)"><StoryPerson x={BX} y={ry} s={1.15} t={t} role="officer" hat="beret" body="#141020" rim={GOLD} pose="up" id="c06s17o" /></g>
        </g>
      )}
      {[-270, -190, 190, 270].map((cx) => (
        <g key={cx}>
          <rect x={BX + cx - 30} y={340} width={60} height={530} fill="#4A4280" stroke={OUT} strokeWidth={6} />
          <rect x={BX + cx - 20} y={350} width={10} height={510} fill="#7D72B8" opacity={0.6} />
        </g>
      ))}
      <rect x={BX - 370} y={280} width={740} height={56} fill="#4A4280" stroke={OUT} strokeWidth={7} />
      <path d={`M${BX - 390} 280 L${BX} 170 L${BX + 390} 280 Z`} fill="#3B3470" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      {[0, 1].map((i) => <rect key={i} x={BX - 380 - i * 30} y={870 + i * 22} width={760 + i * 60} height={24} fill="#3B3470" stroke={OUT} strokeWidth={5} />)}
      <HeroObject t={t} at={T.because + 0.35} src={EL('office-key')} ar={AR.key} x={BX + 200} y={455} h={170} glow={GOLD} id="c06s17k" />
      {/* the disguise falls away */}
      {t >= T.thief - 0.35 && fall < 1 && (
        <g transform={`translate(0 ${560 * fall}) rotate(${25 * fall} 760 ${hy})`} opacity={1 - fall}>
          <ellipse cx={760} cy={hy + 150} rx={170 * clamp01((hy + 200) / 670)} ry={22} fill="#000" opacity={0.3} />
          <Glow x={760} y={hy} r={260} color={CYAN} o={0.25} id="s17hat" />
          <Art name="police-hat" x={760} y={hy} h={260} ar={AR.hat} />
          {xm.o > 0 && <g transform={`translate(890 ${hy - 110}) scale(${xm.s})`} opacity={xm.o}><Mark kind="cross" x={0} y={0} r={62} /></g>}
        </g>
      )}
      <Fade t={t} out={T.because + 0.3}>
        <MarkPill t={t} at={T.disguise} text="ما احتاج يتنكّر" x={790} y={760} mark="cross" size={56} id="c06s17m" />
      </Fade>
      <WordPop t={t} id="c06-wp17" y={110} size={120} right={BX + 290}
        words={[{w: 'صاحب', at: T.owner2}, {w: 'البيت', at: T.house, tone: 'gold'}]} />
    </g>
  );
};

