// Custom shots for C10 «الإحراج الليلي» (builder-owned, AZTIKA, SHAPE: FULL). Each: export const S<n>: React.FC<{t: number}>
// returning the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// Palette: navy night + RED shame → clean BLUE water; a bright DAY road; sunrise in the lab. One plate only (S2 bedroom-2am);
// everything else BUILT: the night bedroom, the 2 AM cinema with its classroom / shop episodes, the apartment block, the
// mind road, the night sleep lab + karaoke booth, the hypnogram, ONE code-drawn washing machine (S15 → S16 → S17).
// Helpers adapted from v1 (src/videos/ar-weird-brain/chapters/C10.custom.tsx) + C03 BedroomSet + C04 NightLab.
import React from 'react';
import {clamp01, ease, lerp, phaseOf, popRef, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, GridFloor, NPill, NightSky, RevealRing, Sparkle, WordPop, textWidth} from '../../../kit/night';
import type {PopWord} from '../../../kit/night';
import {Bubble, Flash, Mark} from '../../../kit/night-fx';
import {Flag, NightCity, StoryPerson} from '../../../kit/night-worlds';
import {CalendarCard} from '../../../kit/night-data';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {move} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {ArtIcon, BrainBoard, HeadPortal, MindWorld, YouPerson, brainCamT, portalT, socketXY} from '../shared';
import type {BrainBoardProps} from '../shared';
import {BoardStage} from '../shared';
import {artFile} from '../shared/util';
import boardJson from '../../../../videos/ar-weird-brain-v2/board.json';
import artJson from '../../../../public/ar-weird-brain-v2/art.json';

const BOARD = boardJson as unknown as Omit<BrainBoardProps, 't' | 'id'>;
const ART = artJson as unknown as Record<string, {ar?: number}>;

const T = {
  s1: 571.82, // «الإحراج الليلي» (title)
  title: 572.15, // «الإحراج»
  title2: 573.02, // «الليلي»
  s2: 573.4, // «الساعة 2 الفجر»
  clock: 574.1, // «2»
  lamp: 575.05, // «الأنوار طافية»
  s3: 576.8,
  calm: 576.88, // «مرتاح»
  doze: 578.36, // «بديت تغفى»
  jolt: 579.12, // «وفجأة»
  s4: 580.4,
  beam: 580.5, // «يعرض»
  doc: 581.22, // «وثائقي»
  scene: 581.8, // «الموقف»
  raise: 582.9,
  mama: 583.68, // «ماما»
  grade3: 584.22, // «ثالث ابتدائي»
  s5: 585.0, // «أو المرة اللي»
  cashier: 585.92, // «الكاشير»
  bilafia: 586.7, // «بالعافية»
  wanta: 587.92, // «وانت بعد»
  cringe: 588.52, // «بعد»
  s6: 588.7,
  toss: 589.6, // «في الفراش»
  bury: 590.64, // «تدفن نفسك»
  s7: 591.9,
  cal: 592.02, // «موقف صار»
  years: 592.88, // «قبل 12 سنة»
  nobody: 593.68, // «ومحد متذكره»
  ghayrak: 594.58, // «غيرك»
  s8: 594.9,
  why: 595.0, // «ليش الليل بالذات؟»
  portal8: 595.9,
  day: 596.58, // «النهار»
  work: 598.02, // «بالدوام»
  phone: 598.68, // «والجوال»
  people: 599.46, // «والناس»
  s9: 600.2,
  mem: 600.24, // «والذكريات»
  bus: 601.95,
  squash: 602.32, // «تنكتم»
  night: 603.67, // «الليل»
  lamps: 605.48, // «الطريق فاضي»
  roll: 605.9, // «لها»
  roll2: 606.12,
  s10: 606.5,
  sci: 606.52, // «عالم النوم»
  dutch: 607.42, // «الهولندي»
  name: 607.94, // «إيوس فان سومرين»
  genius: 609.46, // «تجربة عبقرية»
  s11: 610.4,
  vols: 611.03, // «متطوعين»
  sing: 611.96, // «يغنون»
  phones: 613.02, // «بدون ما يسمعون»
  mute: 613.54,
  s12: 615.2,
  play: 615.88, // «شغّل لهم»
  palm: 616.32, // «تسجيلاتهم»
  lab: 617.0, // «إحراج»
  lab2: 617.76, // «مصنوع»
  lab3: 618.22, // «في المختبر»
  s13: 618.8,
  sleepWell: 620.0, // «نومهم زين»
  shame: 620.72, // «الإحراج»
  morning: 621.98, // «يخف في الصباح»
  scans: 624.06, // «بان في صور المخ»
  cool: 624.64,
  s14: 625.3,
  portal14: 625.35,
  stage: 625.75,
  rem: 626.72, // «نوم حركة العين السريعة»
  s15: 628.2,
  part: 629.26, // «جزء صغير في مخك»
  stop: 630.92, // «يوقف»
  nora: 632.58, // «النورأدرينالين»
  cardIn: 633.1,
  s16: 633.4, // ★ THE WASH
  snap: 633.86, // «يفك الارتباط»
  bleed: 635.64, // «والشعور»
  open: 636.64, // «الذكرى تبقى»
  ember: 637.96, // «بس الحرقة تروح»
  s17: 638.75, // «أما اللي نومهم متقطع»
  ring: 639.8, // «متقطع»
  out: 641.66, // «ما تكتمل»
  loop: 643.24, // «يظل يعيد نفسه»
  s18: 644.25, // reverse HeadPortal
  rest: 645.02, // «مو بس راحة»
  aside: 645.6,
  w1: 645.74, // «النوم»
  w2: 647.04, // «غسالة»
  w3: 647.6, // «للمشاعر»
  s19: 648.3,
  swat: 648.9, // «والحل العلمي»
  chase: 650.42, // «يطاردك»
  s20: 650.5,
  boardCard: 650.55,
  snap9: 651.25, // «تنام» (board.json items[8].at)
  tag: 651.6, // «عليه» (board.json items[8].tagAt)
};

const GOLD = '#FCC018';
const RED = '#FF4A5E';
const RED2 = '#E23A4E';
const BLUE = '#5AA8FF';
const ICE = '#BFE6FF';
const CYAN = '#57D9FA';
const CYANRIM = '#7FD8FF';
const PINK = '#FF6FB5';
const VIOLET = '#B27CFF';
const TEALC = '#4FE3C1';
const OUT = '#14101C';
const BEDPLATE = 'ar-weird-brain-v2/bg/bedroom-2am.jpg';

// ─────────────────────────────── local helpers
const pop = (t: number, at: number) => (t < at ? {s: 0, o: 0} : popRef(clamp01((t - at) / 0.3)));
const sfx = (kind: string, key: string, t: number, at: number, x = 960, hit = 0.1) =>
  cueSfx(kind, key, t >= at && t < at + 0.3, x, {at, hit});
const fadeOut = (t: number, at: number | undefined, d = 0.25) => (at === undefined ? 1 : 1 - clamp01((t - at) / d));
const ramp = (t: number, a: number, d: number, fn = ease.inOut) => fn(clamp01((t - a) / d));
const camT = (cx: number, cy: number, z: number) => `translate(960 540) scale(${z}) translate(${-cx} ${-cy})`;
type CK = [number, number, number, number];
const camKeys = (t: number, K: CK[]): [number, number, number] => {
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
/** world → screen under a camera */
const toScr = (c: [number, number, number], x: number, y: number): [number, number] => [960 + (x - c[0]) * c[2], 540 + (y - c[1]) * c[2]];
/** WordPop centred on cx (Arabic: right edge from the real word widths) — from C03 */
const Centered: React.FC<{t: number; id: string; words: PopWord[]; y: number; size: number; cx?: number; out?: number}> = ({t, id, words, y, size, cx = 960, out}) => {
  const ws = words.map((w) => textWidth(w.w, size));
  let total = 0;
  ws.forEach((w, i) => { total += w + (i < ws.length - 1 ? Math.max(size * 0.2, 0.085 * (w + ws[i + 1])) : 0); });
  return <WordPop t={t} id={id} words={words} y={y} size={size} right={cx + total / 2} out={out} />;
};
/** Flow art by name, bottom-centred at (x, y), height h — or the code fallback while the file is not there yet */
const ArtOr: React.FC<{name: string; x: number; y: number; h: number; children: React.ReactNode}> = ({name, x, y, h, children}) => {
  const f = artFile(name);
  if (!f) return <>{children}</>;
  const a = ART[name]?.ar ?? 1;
  return <image href={f} x={x - (h * a) / 2} y={y - h} width={h * a} height={h} preserveAspectRatio="xMidYMid meet" />;
};
/** a plate view (focus 0..1 + scale) + its overlay transform (v1) */
type PV = {x: number; y: number; s: number};
const plateXf = (v: PV) => {
  const w = 1920 * v.s, h = 1080 * v.s;
  const left = Math.min(0, Math.max(1920 - w, 960 - v.x * w)), top = Math.min(0, Math.max(1080 - h, 540 - v.y * h));
  return {tf: `translate(${left.toFixed(1)} ${top.toFixed(1)}) scale(${v.s.toFixed(4)})`, pt: (x: number, y: number): [number, number] => [left + x * v.s, top + y * v.s]};
};
const Pop: React.FC<{t: number; at: number; x: number; y: number; out?: number; children: React.ReactNode}> = ({t, at, x, y, out, children}) => {
  const q = pop(t, at);
  const o = q.o * fadeOut(t, out);
  if (o <= 0.01) return null;
  return <g transform={`translate(${x} ${y}) scale(${q.s}) translate(${-x} ${-y})`} opacity={o}>{children}</g>;
};
/** ⟳ loop icon */
const Loop: React.FC<{x: number; y: number; r: number; rot: number; o?: number; c?: string; glow?: string}> = ({x, y, r, rot, o = 1, c = '#FFFFFF', glow = BLUE}) => {
  if (o <= 0.01) return null;
  const w = Math.max(6, r * 0.16);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}>
      <circle r={r + w * 2} fill={glow} opacity={0.3} filter="blur(14px)" />
      {[0, 180].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d={`M${r} 0 A${r} ${r} 0 0 1 ${-r * 0.7} ${r * 0.7}`} fill="none" stroke={OUT} strokeWidth={w * 2} strokeLinecap="round" />
          <path d={`M${r} 0 A${r} ${r} 0 0 1 ${-r * 0.7} ${r * 0.7}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" />
          <path d={`M${-r * 0.7 - w * 2} ${r * 0.7 - w * 0.4} L${-r * 0.7 + w * 0.6} ${r * 0.7 + w * 2} L${-r * 0.7 + w} ${r * 0.7 - w * 1.4} Z`} fill={c} stroke={OUT} strokeWidth={w * 0.45} strokeLinejoin="round" />
        </g>
      ))}
    </g>
  );
};
/** headphones on a faceless head (centre x, y, radius r): on the head or around the neck */
const Headphones: React.FC<{x: number; y: number; r: number; on?: 'head' | 'neck'; color?: string}> = ({x, y, r, on = 'head', color = '#2BB5C8'}) => {
  if (on === 'neck') {
    const cy = y + r * 1.32;
    return (
      <g>
        <path d={`M${x - r * 0.95} ${cy - r * 0.1} Q${x} ${cy + r * 0.75} ${x + r * 0.95} ${cy - r * 0.1}`} fill="none" stroke={OUT} strokeWidth={r * 0.3} strokeLinecap="round" />
        <path d={`M${x - r * 0.95} ${cy - r * 0.1} Q${x} ${cy + r * 0.75} ${x + r * 0.95} ${cy - r * 0.1}`} fill="none" stroke="#3A3F58" strokeWidth={r * 0.16} strokeLinecap="round" />
        {[-1, 1].map((s) => (
          <g key={s} transform={`translate(${x + s * r * 0.98} ${cy - r * 0.12}) rotate(${s * -20})`}>
            <rect x={-r * 0.24} y={-r * 0.36} width={r * 0.48} height={r * 0.72} rx={r * 0.2} fill={color} stroke={OUT} strokeWidth={r * 0.1} />
            <rect x={-r * 0.1} y={-r * 0.26} width={r * 0.1} height={r * 0.4} rx={r * 0.05} fill="#FFFFFF" opacity={0.5} />
          </g>
        ))}
      </g>
    );
  }
  return (
    <g>
      <path d={`M${x - r * 1.02} ${y + r * 0.05} A${r * 1.08} ${r * 1.12} 0 0 1 ${x + r * 1.02} ${y + r * 0.05}`} fill="none" stroke={OUT} strokeWidth={r * 0.3} strokeLinecap="round" />
      <path d={`M${x - r * 1.02} ${y + r * 0.05} A${r * 1.08} ${r * 1.12} 0 0 1 ${x + r * 1.02} ${y + r * 0.05}`} fill="none" stroke="#3A3F58" strokeWidth={r * 0.16} strokeLinecap="round" />
      {[-1, 1].map((s) => (
        <g key={s}>
          <rect x={x + s * r * 1.04 - r * 0.24} y={y - r * 0.3} width={r * 0.48} height={r * 0.78} rx={r * 0.2} fill={color} stroke={OUT} strokeWidth={r * 0.1} />
          <rect x={x + s * r * 1.04 - r * 0.1} y={y - r * 0.2} width={r * 0.1} height={r * 0.42} rx={r * 0.05} fill="#FFFFFF" opacity={0.5} />
        </g>
      ))}
    </g>
  );
};
/** a flickering flame, base at (x, y), ~120·s tall */
const Flame: React.FC<{t: number; x: number; y: number; s: number; o?: number; seed?: number; col?: string}> = ({t, x, y, s, o = 1, seed = 1, col = '#FF3B2E'}) => {
  if (o <= 0.01 || s <= 0.01) return null;
  const f = Math.sin(t * 17 + seed) * 0.06 + Math.sin(t * 29 + seed * 2) * 0.04;
  const sway = Math.sin(t * 9 + seed) * 8;
  const outer = `M0 0 C-46 -6 -58 -52 -30 -86 C-18 -100 -16 -112 ${-6 + sway * 0.3} -128 C${8 + sway * 0.5} -104 26 -96 36 -70 C56 -40 44 -6 0 0 Z`;
  const inner = `M0 -4 C-24 -8 -30 -36 -14 -58 C-8 -66 -4 -76 ${sway * 0.3} -86 C10 -70 22 -58 22 -40 C24 -18 16 -6 0 -4 Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (1 + f)} ${s * (1 - f * 0.6)})`} opacity={o}>
      <ellipse cx={0} cy={-56} rx={70} ry={90} fill={col} opacity={0.45} filter="blur(18px)" />
      <path d={outer} fill={col} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <path d={inner} fill="#FFB23A" />
      <path d="M0 -8 C-10 -12 -12 -26 -4 -36 C2 -28 10 -22 8 -14 C7 -10 4 -8 0 -8 Z" fill="#FFF0B0" />
    </g>
  );
};
/** an eighth note ♪ */
const Note: React.FC<{x: number; y: number; s: number; rot?: number; color?: string; o?: number}> = ({x, y, s, rot = 0, color = PINK, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M10 -40 L10 22 M10 -40 Q30 -32 34 -14" fill="none" stroke={OUT} strokeWidth={14} strokeLinecap="round" />
    <path d="M10 -40 L10 22 M10 -40 Q30 -32 34 -14" fill="none" stroke={color} strokeWidth={7} strokeLinecap="round" />
    <ellipse cx={-4} cy={26} rx={18} ry={13} transform="rotate(-20 -4 26)" fill={color} stroke={OUT} strokeWidth={6} />
  </g>
);
/** three soft drifting dots «…» (dozing / asleep) rising from (x, y) */
const Dots: React.FC<{t: number; at: number; x: number; y: number; s?: number; o?: number; loop?: boolean}> = ({t, at, x, y, s = 1, o = 1, loop}) => {
  if (t < at || o <= 0.01) return null;
  return (
    <g opacity={o}>
      {[0, 1, 2].map((i) => {
        const raw = (t - at - i * 0.22) / 1.4;
        const u = loop ? ((raw % 1) + 1) % 1 : clamp01(raw);
        if (raw <= 0) return null;
        return <circle key={i} cx={x - i * 40 * s + Math.sin(u * 5 + i) * 8 * s} cy={y - u * 110 * s - i * 24 * s} r={(16 - i * 2) * s} fill={ICE} opacity={Math.sin(Math.PI * Math.min(1, u * 1.2)) * 0.9} />;
      })}
    </g>
  );
};

// ─────────────────────────────── the two embarrassing EPISODES (each a full BUILT 1920×1080 scene)
/** a school desk (front panel) whose top edge is at y */
const Desk: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => (
  <g>
    <rect x={x - w / 2} y={y} width={w} height={26} rx={8} fill="#C98A52" stroke={OUT} strokeWidth={7} />
    <rect x={x - w / 2 + 14} y={y + 26} width={w - 28} height={150} fill="#9A6238" stroke={OUT} strokeWidth={7} />
    <rect x={x - w / 2 + 24} y={y + 36} width={w - 48} height={10} rx={5} fill="#FFFFFF" opacity={0.18} />
  </g>
);
/** the classroom (BUILT): chalkboard, daylight window, wall clock, desks; the teacher (hijab + glasses), little you, the class */
const ClassEp: React.FC<{t: number; k: string}> = ({t, k}) => {
  const up = t >= T.raise;
  const laugh = t >= T.mama + 0.15;
  const kid = (i: number, x: number, fy: number, s: number, flip0: boolean, body: string) => {
    const jig = laugh ? Math.sin((t - T.mama) * 22 + i * 1.7) : 0;
    const flip = laugh ? x > 560 : flip0;
    return (
      <g key={i} transform={`translate(0 ${-Math.abs(jig) * 12}) rotate(${jig * 4} ${x} ${fy})`}>
        <StoryPerson x={x} y={fy} s={s} role="child" body={body} rim={CYANRIM} flip={flip} pose={laugh ? 'cheer' : 'idle'} t={t + i} id={`${k}kid${i}`} />
      </g>
    );
  };
  return (
    <g>
      <defs>
        <linearGradient id={`${k}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2E2A6E" /><stop offset="1" stopColor="#4A3C8C" /></linearGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#${k}w)`} />
      {/* dusk window + its warm shaft */}
      <rect x={70} y={120} width={300} height={380} rx={12} fill="#E8805A" stroke={OUT} strokeWidth={10} /><rect x={74} y={124} width={292} height={180} fill="#6A4AA8" /><circle cx={290} cy={360} r={40} fill="#FFC870" />
      <path d="M90 420 Q160 340 230 380 Q300 330 352 380 V480 H90 Z" fill="#3A2A6A" />
      <path d="M220 120 V500 M70 300 H370" stroke={OUT} strokeWidth={9} />
      <path d="M70 500 L370 500 L640 1080 L120 1080 Z" fill="#FFE6A8" opacity={0.1} />
      {/* wall clock */}
      <circle cx={480} cy={190} r={56} fill="#F4F1FF" stroke={OUT} strokeWidth={8} />
      <path d="M480 190 V156 M480 190 L504 200" stroke={OUT} strokeWidth={7} strokeLinecap="round" />
      {/* the chalkboard */}
      <rect x={620} y={110} width={1120} height={470} rx={16} fill="#8A5A3A" stroke={OUT} strokeWidth={10} />
      <rect x={644} y={134} width={1072} height={422} rx={8} fill="#1F4A3E" />
      <g fill="none" stroke="#EAF6EE" strokeWidth={7} strokeLinecap="round" opacity={0.75}>
        <circle cx={790} cy={250} r={46} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${790 + Math.cos(i * 0.785) * 62} ${250 + Math.sin(i * 0.785) * 62} l${Math.cos(i * 0.785) * 20} ${Math.sin(i * 0.785) * 20}`} />)}
        <path d="M920 220 H1180 M920 280 H1120 M920 340 H1220" />
        <path d="M760 420 L840 360 L920 420 Z M1000 440 Q1060 380 1120 440 T1240 440" />
      </g>
      <rect x={640} y={570} width={1080} height={20} rx={6} fill="#6A4028" stroke={OUT} strokeWidth={6} />
      {/* warm ceiling pools */}
      {[520, 1300].map((sx) => <ellipse key={sx} cx={sx} cy={60} rx={260} ry={80} fill="#FFE6A8" opacity={0.1} filter="blur(30px)" />)}
      {/* floor */}
      <rect x={0} y={880} width={1920} height={200} fill="#2A2056" />
      <line x1={0} y1={880} x2={1920} y2={880} stroke={OUT} strokeWidth={8} />
      {/* the teacher at the board */}
      <StoryPerson x={1540} y={1000} s={1.25} role="woman" hat="hijab" glasses rim={GOLD} flip pose={laugh ? 'shock' : 'point'} t={t} id={`${k}teach`} />
      {/* back row */}
      {kid(0, 390, 960, 0.62, false, '#C0506A')}
      {kid(1, 1060, 960, 0.62, true, '#4A7AD0')}
      <Desk x={390} y={850} w={210} />
      <Desk x={1060} y={850} w={210} />
      {/* front row */}
      {kid(2, 200, 1080, 0.8, false, '#E0A030')}
      {kid(3, 870, 1080, 0.8, true, '#2BA36A')}
      {kid(4, 1200, 1080, 0.8, true, '#8A5AD0')}
      <YouPerson t={t} id={`${k}kidyou`} x={560} y={1080} s={0.8} pose={up ? 'up' : 'idle'} />
      {[200, 560, 870, 1200].map((dx) => <Desk key={dx} x={dx} y={950} w={240} />)}
      <Bubble t={t} at={T.mama} lines={['ماما']} x={760} y={330} tx={600} ty={720} size={104} />
    </g>
  );
};
/** a drawn cash register (bottom-centre at 0,0, ~200 tall) */
const RegisterDrawn: React.FC = () => (
  <g>
    <path d="M-120 0 L-104 -120 H104 L120 0 Z" fill="#3A3F68" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={-80 + c * 42} y={-104 + r * 30} width={30} height={20} rx={5} fill="#C8D2E6" stroke={OUT} strokeWidth={4} />))}
    <rect x={-130} y={-12} width={260} height={46} rx={10} fill={GOLD} stroke={OUT} strokeWidth={8} />
    <rect x={-20} y={2} width={40} height={10} rx={5} fill="#8A6A10" />
    <rect x={10} y={-210} width={90} height={80} rx={10} fill="#22263A" stroke={OUT} strokeWidth={7} />
    <rect x={20} y={-200} width={70} height={36} rx={6} fill={CYAN} />
    <path d="M-90 -120 V-176 H-40 V-120" fill="#FFFFFF" stroke={OUT} strokeWidth={6} />
  </g>
);
/** the shop (BUILT): shelves, counter, the cashier (cap + vest) hands you the bag — «بالعافية» … «وانت بعد» */
const ShopEp: React.FC<{t: number; k: string; inCard?: boolean}> = ({t, k, inCard = false}) => {
  const bagK = ramp(t, T.cashier + 0.05, 0.55);
  const [bx, by0] = move(t, T.cashier + 0.05, [1150, 640], [720, 730], 0.55);
  const by = by0 - Math.sin(Math.PI * bagK) * 60;
  const frozen = t >= T.cringe;
  const youPose = frozen ? 'shock' : t >= T.wanta ? 'talk' : bagK >= 1 ? 'hold' : 'idle';
  const boxes = (row: number) => Array.from({length: 11}, (_, i) => {
    const c = ['#E23A4E', '#3B82F6', '#22C55E', '#F59E0B', '#A855F7', '#14B8A6', '#EC4899', '#EAB308'][Math.floor(rand(row * 31 + i * 7) * 8)];
    const h = 70 + rand(row * 13 + i) * 50;
    return <rect key={i} x={170 + i * 145} y={row - h} width={110} height={h} rx={10} fill={c} stroke={OUT} strokeWidth={6} />;
  });
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#1C2E5A" />
      <rect x={0} y={0} width={1920} height={260} fill="#162650" />
      <circle cx={960} cy={-40} r={420} fill="#FFF4C8" opacity={0.16} filter="blur(40px)" />
      {[300, 480].map((row) => (
        <g key={row}>
          {boxes(row)}
          <rect x={140} y={row} width={1640} height={26} rx={8} fill="#6A4A8A" stroke={OUT} strokeWidth={6} />
        </g>
      ))}
      <rect x={0} y={820} width={1920} height={260} fill="#2A1E4A" />
      <g opacity={frozen ? 0.75 : 1}>
        <StoryPerson x={1330} y={1000} s={1.35} role="man" hat="cap" hatColor="#E23A4E" outfit="vest" rim={frozen ? '#9CA3C0' : CYANRIM} flip
          pose={frozen ? 'idle' : t >= T.bilafia ? 'talk' : t >= T.cashier && bagK < 1 ? 'hold' : 'idle'} t={frozen ? T.cringe : t} id={`${k}cash`} />
      </g>
      {/* the counter + the cash register */}
      <rect x={880} y={690} width={860} height={400} rx={14} fill="#7A5AA0" stroke={OUT} strokeWidth={9} />
      <rect x={860} y={670} width={900} height={40} rx={12} fill="#9C80C4" stroke={OUT} strokeWidth={8} />
      <circle cx={1580} cy={600} r={120} fill={GOLD} opacity={0.18} filter="blur(26px)" />
      <ArtOr name="cash-register" x={1580} y={676} h={230}>
        <g transform="translate(1580 676)"><RegisterDrawn /></g>
      </ArtOr>
      <YouPerson t={t} id={`${k}you`} x={560} y={1070} s={1.3} pose={youPose} />
      {t >= T.cashier && (
        <g transform={`translate(${bx} ${by})`}>
          <path d="M-60 -70 L60 -70 L72 70 L-72 70 Z" fill="#E8C08A" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
          <path d="M-30 -70 Q-30 -110 0 -110 Q30 -110 30 -70" fill="none" stroke={OUT} strokeWidth={7} />
          <rect x={-48} y={-60} width={20} height={110} fill="#FFFFFF" opacity={0.25} />
        </g>
      )}
      {/* in a memory card (the mind road) the bubbles sit BETWEEN the two, clear of both heads and of the card's right side */}
      <Bubble t={t} at={T.bilafia} lines={['بالعافية']} {...(inCard ? {x: 880, y: 160, tx: 1200, ty: 400} : {x: 1590, y: 220, tx: 1460, ty: 420})} size={104} />
      <Bubble t={t} at={T.wanta} lines={['وانت بعد']} {...(inCard ? {x: 330, y: 330, tx: 470, ty: 560} : {x: 600, y: 250, tx: 580, ty: 560})} size={104} />
      {frozen && (
        <g transform={`translate(1060 470) scale(${pop(t, T.cringe + 0.05).s})`}>
          <circle r={70} fill="#2A2F48" stroke="#C8CCE0" strokeWidth={8} />
          <GlowText text="؟" x={0} y={8} size={96} tone="grey" id={`${k}q`} />
        </g>
      )}
    </g>
  );
};

/** a memory CARD: gold frame + the episode picture; heat = red + glow, blue = calm, grey = squashed */
const MemCard: React.FC<{t: number; id: string; kind: 'class' | 'shop'; x: number; y: number; w: number; rot?: number; heat?: number; blue?: number; grey?: number; sy?: number; o?: number; flame?: number}> = ({
  t, id, kind, x, y, w, rot = 0, heat = 0, blue = 0, grey = 0, sy = 1, o = 1, flame = 0,
}) => {
  if (o <= 0.01) return null;
  const h = w * 0.68, pad = w * 0.06;
  const pw = w - pad * 2, ph = h - pad * 2;
  const cid = `c10mc-${id}`;
  const snapT = kind === 'class' ? 584.1 : 588.4;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(1 ${sy})`} opacity={o}>
      {heat > 0 && <rect x={-w / 2 - 30} y={-h / 2 - 30} width={w + 60} height={h + 60} rx={30} fill={RED} opacity={0.55 * heat} filter="blur(26px)" />}
      {blue > 0 && <rect x={-w / 2 - 34} y={-h / 2 - 34} width={w + 68} height={h + 68} rx={34} fill={BLUE} opacity={0.6 * blue} filter="blur(30px)" />}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.05} fill={GOLD} stroke={OUT} strokeWidth={Math.max(5, w * 0.022)} />
      <clipPath id={cid}><rect x={-pw / 2} y={-ph / 2} width={pw} height={ph} rx={w * 0.025} /></clipPath>
      <g clipPath={`url(#${cid})`}>
        <g transform={`translate(${-pw / 2} ${-ph / 2}) scale(${pw / 1920} ${ph / 1080})`}>
          {kind === 'class' ? <ClassEp t={snapT} k={`${id}e`} /> : <ShopEp t={snapT} k={`${id}e`} inCard />}
        </g>
        {heat > 0 && <rect x={-pw / 2} y={-ph / 2} width={pw} height={ph} fill={RED} opacity={0.42 * heat} />}
        {blue > 0 && <rect x={-pw / 2} y={-ph / 2} width={pw} height={ph} fill="#3D7BFF" opacity={0.22 * blue} />}
        {grey > 0 && <rect x={-pw / 2} y={-ph / 2} width={pw} height={ph} fill="#5A5F74" opacity={0.75 * grey} />}
        <path d={`M${-pw / 2} ${-ph / 2} L${-pw / 2 + pw * 0.4} ${-ph / 2} L${-pw / 2 + pw * 0.15} ${ph / 2} L${-pw / 2} ${ph / 2} Z`} fill="#FFFFFF" opacity={0.1} />
      </g>
      <rect x={-pw / 2} y={-ph / 2} width={pw} height={ph} rx={w * 0.025} fill="none" stroke="#FFF1B8" strokeWidth={Math.max(2, w * 0.01)} opacity={0.8} />
      {flame > 0 && <Flame t={t} x={w * 0.3} y={-h / 2 + 8} s={(w / 300) * flame} seed={phaseOf(id)} />}
    </g>
  );
};

// ─────────────────────────────── THE BUILT NIGHT BEDROOM (S3, S6, S8, S18, S19) — C03's BedroomSet, navy + moon
const LIE = {x: 560, y: 1050, s: 1.15};
const HEAD = {x: LIE.x + 232 * LIE.s, y: LIE.y - 226 * LIE.s, r: 70 * LIE.s};
const BedroomSet: React.FC<{t: number; id: string}> = ({t, id}) => {
  const g = uid('c10bed', id);
  const win = {x: 150, y: 120, w: 520, h: 380};
  return (
    <g>
      <defs>
        <linearGradient id={`${g}wall`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141A3E" /><stop offset="1" stopColor="#222A5A" /></linearGradient>
        <linearGradient id={`${g}sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A0C2A" /><stop offset="1" stopColor="#2A2A6A" /></linearGradient>
        <clipPath id={`${g}win`}><rect x={win.x} y={win.y} width={win.w} height={win.h} rx={14} /></clipPath>
        <radialGradient id={`${g}ml`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#BFD4FF" stopOpacity={0.35} /><stop offset="1" stopColor="#BFD4FF" stopOpacity={0} /></radialGradient>
      </defs>
      <rect x={-600} y={-400} width={3120} height={1320} fill={`url(#${g}wall)`} />
      <g clipPath={`url(#${g}win)`}>
        <rect x={win.x} y={win.y} width={win.w} height={win.h} fill={`url(#${g}sky)`} />
        <circle cx={win.x + 380} cy={win.y + 100} r={52} fill="#F4F1DC" />
        <circle cx={win.x + 380} cy={win.y + 100} r={90} fill="#F4F1DC" opacity={0.18} filter="blur(16px)" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={win.x + 40 + rand(i * 3) * 440} cy={win.y + 30 + rand(i * 5) * 140} r={2.5} fill="#FFFFFF" opacity={0.5 + 0.5 * Math.sin(t * 2 + i)} />)}
        <g transform={`translate(${win.x} ${win.y + 60}) scale(0.27)`}><NightCity t={t} id={`${g}city`} base={1080} /></g>
      </g>
      <rect x={win.x} y={win.y} width={win.w} height={win.h} rx={14} fill="none" stroke="#0A0C20" strokeWidth={16} />
      <line x1={win.x + win.w / 2} y1={win.y} x2={win.x + win.w / 2} y2={win.y + win.h} stroke="#0A0C20" strokeWidth={10} />
      <path d={`M${win.x - 50} ${win.y - 30} Q${win.x - 10} ${win.y + 200} ${win.x - 40} ${win.y + win.h + 40} L${win.x - 90} ${win.y + win.h + 40} L${win.x - 90} ${win.y - 30} Z`} fill="#3A3A7A" stroke={OUT} strokeWidth={6} />
      <path d={`M${win.x + win.w + 50} ${win.y - 30} Q${win.x + win.w + 10} ${win.y + 200} ${win.x + win.w + 40} ${win.y + win.h + 40} L${win.x + win.w + 90} ${win.y + win.h + 40} L${win.x + win.w + 90} ${win.y - 30} Z`} fill="#3A3A7A" stroke={OUT} strokeWidth={6} />
      <path d={`M${win.x} ${win.y + win.h} L${win.x + win.w} ${win.y + win.h} L${win.x + win.w + 340} 1060 L${win.x + 120} 1060 Z`} fill={`url(#${g}ml)`} />
      <rect x={1470} y={170} width={200} height={150} rx={8} fill="#2C3A6A" stroke="#8A7AC0" strokeWidth={10} />
      <path d="M1480 310 L1540 240 L1580 280 L1610 250 L1660 310 Z" fill="#4A5A9A" />
      <rect x={1700} y={390} width={300} height={22} rx={6} fill="#3A2A5A" stroke={OUT} strokeWidth={6} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={1720 + i * 40} y={318 - (i % 2) * 14} width={30} height={72 + (i % 2) * 14} rx={4} fill={['#6A4AA8', '#3E7C8C', '#A84A6A', '#4A6AA8'][i]} stroke={OUT} strokeWidth={4} />)}
      <rect x={-600} y={920} width={3120} height={600} fill="#1A1C3E" />
      <line x1={-600} y1={920} x2={2520} y2={920} stroke="#0A0C20" strokeWidth={8} />
      <g>
        <rect x={1338} y={500} width={12} height={460} fill="#2A2A48" stroke={OUT} strokeWidth={4} />
        <path d="M1290 500 L1400 500 L1375 420 L1315 420 Z" fill="#4A4A7A" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
        <ellipse cx={1344} cy={962} rx={60} ry={12} fill="#2A2A48" stroke={OUT} strokeWidth={5} />
      </g>
      {/* the nightstand + the alarm clock (glowing) */}
      <rect x={1000} y={830} width={190} height={130} rx={10} fill="#3A2A5A" stroke={OUT} strokeWidth={8} />
      <rect x={985} y={815} width={220} height={30} rx={8} fill="#4E3A74" stroke={OUT} strokeWidth={8} />
      <rect x={1030} y={880} width={130} height={10} rx={5} fill="#1E1438" />
      <circle cx={1095} cy={727} r={110} fill={RED} opacity={0.22} filter="blur(24px)" />
      <g transform={`translate(1095 727) rotate(${Math.sin(t * Math.PI * 2) * 2})`}><ArtIcon name="alarm-clock" s={170} /></g>
    </g>
  );
};
/** the blanket pulled over the head (a lump), cover 0..1 = how far it is pulled up */
const Lump: React.FC<{cover: number; shiver?: number}> = ({cover, shiver = 0}) => {
  const s = LIE.s / 0.95;
  const top = lerp(HEAD.y + 40 * s, HEAD.y - 98 * s, cover);
  return (
    <g transform={`translate(${shiver} 0)`}>
      <path d={`M${HEAD.x - 175 * s} ${LIE.y - 150 * s} Q${HEAD.x - 175 * s} ${top + 4} ${HEAD.x - 10 * s} ${top} Q${HEAD.x + 112 * s} ${top + 2} ${HEAD.x + 106 * s} ${LIE.y - 150 * s} Z`}
        fill="#3B4FA8" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
      <path d={`M${HEAD.x - 110 * s} ${top + 38 * s} Q${HEAD.x - 40 * s} ${top + 10 * s} ${HEAD.x + 40 * s} ${top + 24 * s}`} fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.3} />
    </g>
  );
};

// ─────────────────────────────── S1 · 571.82 · «الإحراج الليلي» — the board, socket 9 lights
export const S1: React.FC<{t: number}> = ({t}) => (
  <BoardStage t={t} id="c10b1" board={BOARD}>
    <Centered t={t} id="c10t1" y={965} size={130} cx={880} words={[{w: 'الإحراج', at: T.title}, {w: 'الليلي', at: T.title2, tone: 'gold'}]} />
  </BoardStage>
);

// ─────────────────────────────── S2 · 573.40 · PLATE OPENER «الساعة 2 الفجر. الأنوار طافية»
export const S2: React.FC<{t: number}> = ({t}) => {
  const k = ramp(t, T.s2, 3.4);
  // slow push toward the clock standing on the books of the bedside table, by the bed
  const v: PV = {x: lerp(0.5, 0.12, k), y: lerp(0.5, 0.62, k), s: lerp(1.0, 1.14, k)};
  const X = plateXf(v);
  const lamp = 1 - ramp(t, T.lamp, 0.4, ease.out);
  const [lx1, ly1] = X.pt(764, 343);
  const [lx2, ly2] = X.pt(127, 551);
  const [wx, wy] = X.pt(1560, 300);
  const [cx, cy] = X.pt(205, 712);
  const cs = v.s;
  sfx('click', 'c10-lamp', t, T.lamp, lx1, 0.02);
  return (
    <g>
      <PlateWorld t={t} src={BEDPLATE} id="c10plate" at={0} dur={1} from={v} to={v} look="natural" />
      {/* the lights are still on → they drop on «طافية»: only the moon window + the clock stay */}
      {lamp > 0 && (
        <g opacity={lamp}>
          <rect x={-20} y={-20} width={1960} height={1120} fill="#FFC870" opacity={0.08} />
          <circle cx={lx1} cy={ly1} r={170} fill="#FFC870" opacity={0.45} filter="blur(34px)" />
          <circle cx={lx2} cy={ly2} r={210} fill="#FFC870" opacity={0.45} filter="blur(40px)" />
        </g>
      )}
      {/* a light lift so the room reads at once; the moonlight from the window stays */}
      <rect x={-20} y={-20} width={1960} height={1120} fill="#B8C4FF" opacity={0.1} />
      <ellipse cx={wx} cy={wy + 220} rx={460} ry={560} fill="#9CC4FF" opacity={0.16 + 0.06 * (1 - lamp)} filter="blur(60px)" />
      <defs>
        <radialGradient id="c10vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.62" stopColor="#05030F" stopOpacity={0} /><stop offset="1" stopColor="#05030F" stopOpacity={0.3} /></radialGradient>
      </defs>
      <rect x={-20} y={-20} width={1960} height={1120} fill="url(#c10vig)" />
      <PlateFx t={t} kind="dust" density={0.35} color="#9CC4FF" seed={10} />
      {/* the alarm clock on the books of the bedside table */}
      <circle cx={cx} cy={cy - 95 * cs} r={150 * cs} fill={RED} opacity={0.32} filter="blur(30px)" />
      <ellipse cx={cx} cy={cy + 2} rx={80 * cs} ry={12 * cs} fill="#000" opacity={0.35} />
      <g transform={`translate(${cx} ${cy - 92 * cs}) rotate(${Math.sin(t * Math.PI * 2) * 3}) scale(${cs})`}><ArtIcon name="alarm-clock" s={190} /></g>
      <NPill text="الساعة 2 الفجر" x={Math.max(380, cx + 280)} y={cy - 250 * cs} size={64} kind="gold" id="c10am" p={(t - T.clock) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── S3 · 576.80 · the BUILT bedroom: «مرتاح… بديت تغفى… وفجأة»
export const S3: React.FC<{t: number}> = ({t}) => {
  const cam = camKeys(t, [[T.s3, 740, 690, 1.3], [T.doze, 760, 700, 1.32], [T.doze + 1.2, 800, 730, 1.5]]);
  const calm = clamp01((t - T.calm) / 0.6);
  const jolt = t >= T.jolt;
  const jk = jolt ? clamp01((t - T.jolt) / 0.12) : 0;
  const fr = Math.floor(t * 24);
  return (
    <g>
      <g transform={camT(...cam)}>
        <BedroomSet t={t} id="s3" />
        {calm > 0 && <ellipse cx={LIE.x + 40} cy={LIE.y - 190} rx={380} ry={130} fill={BLUE} opacity={(0.16 + 0.08 * Math.sin((t - T.calm) * 2.2)) * calm * (jolt ? 0.4 : 1)} filter="blur(30px)" />}
        <YouPerson t={t} id="c10lie3" x={LIE.x} y={LIE.y} s={LIE.s} lie flip />
        <Dots t={t} at={T.doze} x={HEAD.x - 30} y={HEAD.y - 100} s={1.1} o={jolt ? 1 - clamp01((t - T.jolt) / 0.15) : 1} />
        {jolt && (
          <g opacity={0.6 + 0.4 * (fr % 2)}>
            <circle cx={HEAD.x} cy={HEAD.y} r={HEAD.r * 2.2} fill={RED} opacity={0.4 * jk} filter="blur(26px)" />
            <path d={`M${HEAD.x - 40} ${HEAD.y - 30} L${HEAD.x - 5} ${HEAD.y - 5} L${HEAD.x - 25} ${HEAD.y + 8} L${HEAD.x + 30} ${HEAD.y + 36}`} fill="none" stroke="#FFD0D8" strokeWidth={9} strokeLinejoin="round" opacity={jk} transform={`translate(${(rand(fr) - 0.5) * 10} 0)`} />
            <path d={`M${HEAD.x - 40} ${HEAD.y - 30} L${HEAD.x - 5} ${HEAD.y - 5} L${HEAD.x - 25} ${HEAD.y + 8} L${HEAD.x + 30} ${HEAD.y + 36}`} fill="none" stroke={RED} strokeWidth={4} strokeLinejoin="round" opacity={jk} />
          </g>
        )}
      </g>
      {jolt && t < T.jolt + 0.3 && <rect x={-20} y={-20} width={1960} height={1120} fill={RED2} opacity={0.14 * (1 - (t - T.jolt) / 0.3)} />}
    </g>
  );
};

// ─────────────────────────────── S4 + S5 · THE 2 AM CINEMA (projector, the screen plays the episodes)
const SCR = {x: 960, y: 420, w: 1160};
const SCH = SCR.w * 0.5625;
const LIEF = {x: 360, y: 1170, s: 0.92};
const fgHead = {x: LIEF.x + 232 * LIEF.s, y: LIEF.y - 226 * LIEF.s};
const Cinema: React.FC<{t: number; cam: [number, number, number]}> = ({t, cam}) => {
  const beamF = t < T.beam ? 0 : clamp01((t - T.beam) / 0.12) * (t < T.beam + 0.5 && Math.floor(t * 24) % 3 === 0 ? 0.55 : 1);
  const cringe = clamp01((t - T.cringe) / 0.2);
  const glitch = t >= T.cringe && t < T.cringe + 0.45 ? 1 - (t - T.cringe) / 0.45 : 0;
  const fr = Math.floor(t * 30);
  const sc = SCR.w / 1920;
  const left = SCR.x - SCR.w / 2, top = SCR.y - SCH / 2;
  const scene = t >= T.scene;
  const sceneOn = clamp01((t - T.scene) / 0.2);
  const staticK = t >= T.s5 - 0.02 && t < T.s5 + 0.15 ? 1 : 0;
  const jx = glitch ? (rand(fr * 7 + 1) - 0.5) * 30 * glitch : 0;
  const cq = pop(t, T.doc + 0.05);
  const clapK = t >= T.doc + 0.2 ? Math.exp(-(t - T.doc - 0.2) * 9) * Math.sin((t - T.doc - 0.2) * 40) : 0;
  return (
    <g transform={camT(...cam)}>
      <rect x={-600} y={-400} width={3120} height={1880} fill="#08061A" />
      <rect x={-600} y={SCR.y + SCH / 2 + 60} width={3120} height={900} fill="#0E0B26" />
      {/* the faint bedroom wall around the screen */}
      <rect x={1560} y={300} width={180} height={140} rx={8} fill="#141A3E" stroke="#2A2A5A" strokeWidth={8} opacity={0.6} />
      <defs>
        <linearGradient id="c10beam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#FFF6D8" stopOpacity={0.55} /><stop offset="1" stopColor="#FFF6D8" stopOpacity={0.06} /></linearGradient>
      </defs>
      <path d={`M${fgHead.x - 20} ${fgHead.y + 10} L${left} ${top} L${left + SCR.w} ${top} L${fgHead.x + 30} ${fgHead.y - 10} Z`} fill="url(#c10beam)" opacity={0.42 * beamF} />
      <path d={`M${fgHead.x - 20} ${fgHead.y + 10} L${left} ${top + SCH} L${left + SCR.w} ${top + SCH} L${fgHead.x + 30} ${fgHead.y - 10} Z`} fill="url(#c10beam)" opacity={0.3 * beamF} />
      {Array.from({length: 16}, (_, i) => {
        const u = (rand(i * 3) + t * 0.04 * (0.5 + rand(i))) % 1;
        const xx = lerp(fgHead.x, left + rand(i * 5) * SCR.w, u), yy = lerp(fgHead.y, top + rand(i * 9) * SCH, u);
        return <circle key={i} cx={xx} cy={yy} r={2 + rand(i * 5) * 3} fill="#FFF6D8" opacity={0.4 * beamF * Math.sin(Math.PI * u)} />;
      })}
      <g transform={`translate(${jx} 0)`}>
        <rect x={left - 26} y={top - 26} width={SCR.w + 52} height={SCH + 52} rx={40} fill={cringe > 0 ? RED : '#FFF6D8'} opacity={(0.18 + 0.35 * cringe) * beamF} filter="blur(26px)" />
        <rect x={left - 12} y={top - 12} width={SCR.w + 24} height={SCH + 24} rx={30} fill={GOLD} stroke={OUT} strokeWidth={8} />
        <clipPath id="c10scr"><rect x={left} y={top} width={SCR.w} height={SCH} rx={20} /></clipPath>
        <g clipPath="url(#c10scr)">
          <rect x={left} y={top} width={SCR.w} height={SCH} fill={beamF > 0 ? '#2A2838' : '#07041A'} />
          {beamF > 0 && !scene && (
            <g opacity={0.8}>
              <circle cx={SCR.x} cy={SCR.y} r={230} fill="none" stroke="#BFBCCF" strokeWidth={10} />
              <circle cx={SCR.x} cy={SCR.y} r={170} fill="none" stroke="#BFBCCF" strokeWidth={6} />
              <path d={`M${SCR.x} ${SCR.y} L${SCR.x} ${SCR.y - 230} A230 230 0 ${((t * 1.4) % 1) > 0.5 ? 1 : 0} 1 ${SCR.x + 230 * Math.sin((t * 1.4 % 1) * Math.PI * 2)} ${SCR.y - 230 * Math.cos((t * 1.4 % 1) * Math.PI * 2)} Z`} fill="#FFFFFF" opacity={0.2} />
              <path d={`M${left} ${SCR.y} H${left + SCR.w} M${SCR.x} ${top} V${top + SCH}`} stroke="#BFBCCF" strokeWidth={4} opacity={0.6} />
            </g>
          )}
          {scene && (
            <g transform={`translate(0 ${SCR.y}) scale(1 ${Math.max(0.02, ease.out(sceneOn))}) translate(0 ${-SCR.y})`}>
              <g transform={`translate(${left} ${top}) scale(${sc})`}>
                {t < T.s5 ? <ClassEp t={t} k="c10cl" /> : <ShopEp t={t} k="c10sh" />}
              </g>
            </g>
          )}
          {sceneOn > 0 && sceneOn < 1 && <rect x={left} y={SCR.y - 6} width={SCR.w} height={12} fill="#FFFFFF" opacity={1 - sceneOn} />}
          {staticK > 0 && Array.from({length: 14}, (_, i) => (
            <rect key={i} x={left} y={top + (i / 14) * SCH} width={SCR.w} height={SCH / 14} fill={rand(fr * 11 + i) > 0.5 ? '#D8D8E8' : '#2A2838'} opacity={0.85} />
          ))}
          {cringe > 0 && <rect x={left} y={top} width={SCR.w} height={SCH} fill={RED2} opacity={0.45 * cringe} />}
          {glitch > 0 && Array.from({length: 7}, (_, i) => {
            const yy = top + rand(fr * 13 + i) * SCH, hb = 8 + rand(fr * 17 + i) * 40;
            return <rect key={i} x={left + (rand(fr + i * 3) - 0.5) * 80} y={yy} width={SCR.w} height={hb} fill={i % 2 ? '#3FE7FF' : '#FF2EC4'} opacity={0.4 * glitch} />;
          })}
          <path d={`M${left} ${top} L${left + SCR.w * 0.42} ${top} L${left + SCR.w * 0.18} ${top + SCH} L${left} ${top + SCH} Z`} fill="#FFFFFF" opacity={0.05} />
        </g>
        <rect x={left} y={top} width={SCR.w} height={SCH} rx={20} fill="none" stroke="#FFF1B8" strokeWidth={4} opacity={0.8} />
      </g>
      {cq.o > 0 && (
        <g transform={`translate(${left + SCR.w - 30} ${top + 40}) scale(${cq.s}) rotate(${-8 + clapK * 14})`} opacity={cq.o * fadeOut(t, T.s5 - 0.05, 0.1)}>
          <ArtIcon name="film-clapper" s={170} />
        </g>
      )}
      <g opacity={fadeOut(t, T.s5 - 0.05, 0.1)}><NPill text="وثائقي" x={left + 150} y={top + 6} size={52} kind="red" id="c10doc" p={(t - T.doc) / 0.3} /></g>
      <g opacity={fadeOut(t, T.s5 - 0.1, 0.25)}>
        <NPill text="ثالث ابتدائي" x={SCR.x} y={top + SCH + 70} size={52} kind="white" id="c10grade" p={(t - T.grade3) / 0.3} />
      </g>
      {/* you, in bed in the foreground (lit by the screen) */}
      <YouPerson t={t} id="c10liefg" x={LIEF.x} y={LIEF.y} s={LIEF.s} lie flip />
      <rect x={-300} y={880} width={1300} height={400} fill="#06040F" opacity={0.25} />
    </g>
  );
};
// S4 · 580.40 · «وفجأة مخك يقرر يعرض لك فيلم وثائقي: الموقف اللي قلت فيه للمدرس "ماما" في ثالث ابتدائي»
export const S4: React.FC<{t: number}> = ({t}) => <Cinema t={t} cam={camKeys(t, [[T.s4, 960, 560, 1.0], [T.s5, 960, 520, 1.06]])} />;
// S5 · 585.00 · «أو المرة اللي الكاشير قال لك "بالعافية" ورديت عليه: "وانت بعد"» — the same screen, closer
export const S5: React.FC<{t: number}> = ({t}) => {
  const shake = t >= T.cringe ? Math.sin((t - T.cringe) * 50) * 8 * Math.exp(-(t - T.cringe) * 6) : 0;
  const c = camKeys(t, [[T.s5, 960, 440, 1.5], [T.s6, 960, 430, 1.56]]);
  return (
    <g>
      <g transform={`translate(${shake} 0)`}><Cinema t={t} cam={c} /></g>
      {t >= T.cringe && <rect x={-20} y={-20} width={1960} height={1120} fill={RED2} opacity={0.14 * clamp01((t - T.cringe) / 0.15)} />}
    </g>
  );
};

// ─────────────────────────────── S6 · 588.70 · «وتتقلب في الفراش وودك تدفن نفسك» — red screen glow, the pillow on top
export const S6: React.FC<{t: number}> = ({t}) => {
  const cam = camKeys(t, [[T.s6, 760, 720, 1.42], [T.s7, 790, 730, 1.5]]);
  const toss = t < T.toss + 0.5 ? ramp(t, T.toss, 0.5) : 1 + ramp(t, T.toss + 0.5, 0.5);
  const bury = ramp(t, T.bury, 0.3, ease.out);
  const shiver = bury > 0 ? Math.sin(t * 38) * 3 : 0;
  const [px, py] = move(t, T.bury + 0.25, [HEAD.x + 40, HEAD.y - 520], [HEAD.x - 30, HEAD.y - 128], 0.35, ease.out);
  const pq = t >= T.bury + 0.25 ? 1 : 0;
  const land = t >= T.bury + 0.6 ? Math.exp(-(t - T.bury - 0.6) * 8) * Math.sin((t - T.bury - 0.6) * 30) : 0;
  sfx('thump', 'c10-pillow', t, T.bury + 0.6, 900, 0.02);
  return (
    <g>
      <g transform={camT(...cam)}>
        <BedroomSet t={t} id="s6" />
        <rect x={-600} y={-400} width={3120} height={1880} fill="#05030F" opacity={0.42} />
        <ellipse cx={200} cy={600} rx={900} ry={700} fill={RED2} opacity={0.22 + 0.05 * Math.sin(t * 5)} filter="blur(60px)" />
        <circle cx={HEAD.x} cy={HEAD.y + 20} r={170} fill={RED} opacity={0.3 + 0.1 * Math.sin(t * 5)} filter="blur(30px)" />
        <YouPerson t={t} id="c10lie6" x={LIE.x} y={LIE.y} s={LIE.s} lie flip toss={bury > 0 ? 0 : toss} rim={RED} />
        {bury > 0 && <Lump cover={bury} shiver={shiver} />}
        {pq > 0 && (
          <g transform={`translate(${px} ${py}) rotate(${-8 + land * 6}) scale(${1 + land * 0.06} ${1 - land * 0.08})`}>
            <ellipse cx={0} cy={0} rx={150} ry={56} fill="#E8E4F4" stroke={OUT} strokeWidth={9} />
            <path d="M-110 -12 Q-40 -40 60 -30" fill="none" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" opacity={0.7} />
            <path d="M-150 0 l-20 -16 M150 0 l20 -16" stroke={OUT} strokeWidth={8} strokeLinecap="round" />
          </g>
        )}
      </g>
    </g>
  );
};

// ─────────────────────────────── S7 · 591.90 · the apartment block asleep — only his window burns red
const WIN = {w: 230, h: 170};
const COLS = [440, 860, 1280];
const ROWS = [190, 420, 650, 880];
const HIS = {x: 860, y: 420};
/** a sleeper seen through a window: pillow, head with hijab or cap, blanket */
const Sleeper: React.FC<{x: number; y: number; who: 'teacher' | 'cashier'}> = ({x, y, who}) => (
  <g>
    <rect x={x - 100} y={y + 40} width={200} height={18} rx={6} fill="#3A2A5A" stroke={OUT} strokeWidth={5} />
    <ellipse cx={x - 52} cy={y + 30} rx={42} ry={16} fill="#E8E4F4" stroke={OUT} strokeWidth={5} />
    {who === 'teacher' && <ellipse cx={x - 50} cy={y + 8} rx={36} ry={34} fill="#6A5AB0" stroke={OUT} strokeWidth={5} />}
    <circle cx={x - 50} cy={y + 10} r={24} fill="#16121F" stroke={GOLD} strokeWidth={4} />
    {who === 'teacher' && <path d={`M${x - 66} ${y + 8} h12 m8 0 h12`} stroke="#DDE6FF" strokeWidth={4} strokeLinecap="round" />}
    {who === 'cashier' && (
      <g>
        <path d={`M${x - 74} ${y + 2} A24 24 0 0 1 ${x - 26} ${y + 2} Z`} fill="#E23A4E" stroke={OUT} strokeWidth={4} />
        <path d={`M${x - 30} ${y + 2} h26`} stroke={OUT} strokeWidth={6} strokeLinecap="round" />
      </g>
    )}
    <path d={`M${x - 26} ${y + 42} Q${x - 20} ${y + 4} ${x + 20} ${y + 6} Q${x + 80} ${y + 4} ${x + 96} ${y + 42} Z`} fill="#3B4FA8" stroke={OUT} strokeWidth={5} />
  </g>
);
export const S7: React.FC<{t: number}> = ({t}) => {
  const cam = camKeys(t, [[T.s7, 960, 540, 1.0], [T.ghayrak - 0.1, 940, 530, 1.04], [T.ghayrak + 0.6, HIS.x + 60, HIS.y + 40, 1.7]]);
  const flick = 0.75 + 0.25 * Math.sin(t * 13) * Math.sin(t * 7.3);
  const lit = ramp(t, T.nobody, 0.5, ease.out);
  return (
    <g>
      <g transform={camT(...cam)}>
        <NightSky t={t} id="c10s7sky" />
        <g transform="translate(150 150)">
          <circle r={110} fill={ICE} opacity={0.25} filter="blur(26px)" />
          <path d="M30 -64 A70 70 0 1 0 50 52 A56 56 0 1 1 30 -64 Z" fill="#F4F0FF" stroke={OUT} strokeWidth={7} />
        </g>
        <g opacity={0.8}><NightCity t={t} id="c10s7city" base={1080} /></g>
        {/* the block */}
        <rect x={250} y={70} width={1220} height={1100} rx={10} fill="#2A2560" stroke={OUT} strokeWidth={12} />
        <rect x={230} y={50} width={1260} height={40} rx={8} fill="#3A3480" stroke={OUT} strokeWidth={10} />
        <rect x={1380} y={70} width={90} height={1100} fill="#1E1A4A" opacity={0.7} />
        {COLS.map((wx) => ROWS.map((wy) => {
          const his = wx === HIS.x && wy === HIS.y;
          const nb = wy === HIS.y && !his;
          return (
            <g key={`${wx}-${wy}`}>
              {his && <rect x={wx - WIN.w / 2 - 40} y={wy - WIN.h / 2 - 40} width={WIN.w + 80} height={WIN.h + 80} rx={30} fill={RED} opacity={0.5 * flick} filter="blur(26px)" />}
              <rect x={wx - WIN.w / 2} y={wy - WIN.h / 2} width={WIN.w} height={WIN.h} rx={10} fill={his ? '#6A1A2E' : '#12123A'} stroke={OUT} strokeWidth={9} />
              {his && <rect x={wx - WIN.w / 2 + 8} y={wy - WIN.h / 2 + 8} width={WIN.w - 16} height={WIN.h - 16} rx={6} fill={RED} opacity={0.55 * flick} />}
              {nb && lit > 0 && <rect x={wx - WIN.w / 2 + 8} y={wy - WIN.h / 2 + 8} width={WIN.w - 16} height={WIN.h - 16} rx={6} fill="#4A6AC8" opacity={0.55 * lit} />}
              {nb && lit > 0 && <g opacity={lit}><Sleeper x={wx} y={wy - 10} who={wx < HIS.x ? 'teacher' : 'cashier'} /></g>}
              {his && <g><Sleeper x={wx} y={wy - 10} who="teacher" /></g>}
              <line x1={wx} y1={wy - WIN.h / 2} x2={wx} y2={wy + WIN.h / 2} stroke={OUT} strokeWidth={6} opacity={0.6} />
              <rect x={wx - WIN.w / 2 - 12} y={wy + WIN.h / 2} width={WIN.w + 24} height={14} rx={5} fill="#3A3480" stroke={OUT} strokeWidth={5} />
            </g>
          );
        }))}
        {/* his window: a lump under the blanket instead of a sleeper (cover the drawn one) */}
        <rect x={HIS.x - WIN.w / 2 + 8} y={HIS.y - WIN.h / 2 + 8} width={WIN.w - 16} height={WIN.h - 16} rx={6} fill="#7A1E34" />
        <path d={`M${HIS.x - 90} ${HIS.y + 48} Q${HIS.x - 80} ${HIS.y - 30} ${HIS.x - 10} ${HIS.y - 28} Q${HIS.x + 80} ${HIS.y - 26} ${HIS.x + 90} ${HIS.y + 48} Z`} fill="#3B4FA8" stroke={OUT} strokeWidth={6} transform={`translate(${Math.sin(t * 30) * 2} 0)`} />
        <ellipse cx={HIS.x - 20} cy={HIS.y - 30} rx={48} ry={18} fill="#E8E4F4" stroke={OUT} strokeWidth={5} />
        <rect x={HIS.x - WIN.w / 2 + 8} y={HIS.y - WIN.h / 2 + 8} width={WIN.w - 16} height={WIN.h - 16} rx={6} fill={RED} opacity={0.3 * flick} />
        {[COLS[0], COLS[2]].map((wx, i) => <Dots key={wx} t={t} at={T.nobody + 0.3 + i * 0.15} x={wx + 40} y={HIS.y - 60} s={0.8} loop />)}
        <rect x={-600} y={1040} width={3120} height={300} fill="#141238" />
      </g>
      <g opacity={fadeOut(t, T.ghayrak, 0.3)}>
        <CalendarCard t={t} at={T.cal} x={1620} y={360} from={0} to={12} dur={0.8} size={1} id="c10cal" />
        <NPill text="قبل 12 سنة" x={1620} y={620} size={52} kind="white" id="c10years" p={(t - T.years) / 0.3} />
      </g>
    </g>
  );
};

// ─────────────────────────────── S8 + S9 · «ليش الليل بالذات؟» → INSIDE: the road of the mind — busy by day, empty at night
const PEEK: [number, number, number] = [HEAD.x, HEAD.y - 40, 2.0];
const BedPeek: React.FC<{t: number}> = ({t}) => (
  <g transform={camT(...PEEK)}>
    <BedroomSet t={t} id="s8" />
    <rect x={-600} y={-400} width={3120} height={1880} fill="#05030F" opacity={0.25} />
    <YouPerson t={t} id="c10lie8" x={LIE.x} y={LIE.y} s={LIE.s} lie flip />
    <Lump cover={0.42} />
  </g>
);
const HZ = 470;
const yAt = (d: number) => HZ + 610 / d;
const hwAt = (d: number) => 800 / d;
type CarKind = 'case' | 'phone' | 'bus' | 'small';
const Car: React.FC<{kind: CarKind; w: number; col?: string; t: number; seed?: number}> = ({kind, w, col = '#3B82F6', t, seed = 0}) => {
  const u = w / 300;
  const bob = Math.sin(t * 14 + seed) * 1.5 * u;
  const wheel = (x: number) => (
    <g key={x}>
      <circle cx={x} cy={-26} r={26} fill="#16121F" stroke={OUT} strokeWidth={6} />
      <circle cx={x} cy={-26} r={10} fill="#8A90A8" />
    </g>
  );
  let body: React.ReactNode;
  if (kind === 'case') {
    body = (
      <g>
        <path d="M-120 -40 V-90 Q-110 -120 -70 -124 L-40 -150 H60 L100 -124 Q130 -118 130 -90 V-40 Z" fill="#F59E0B" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
        <g transform="translate(0 -150)">
          <path d="M-36 -62 Q-36 -78 -18 -78 H18 Q36 -78 36 -62" fill="none" stroke={OUT} strokeWidth={14} />
          <rect x={-80} y={-64} width={160} height={70} rx={14} fill="#B07A2A" stroke={OUT} strokeWidth={7} />
          <rect x={-80} y={-44} width={160} height={10} fill="#7A4A1E" />
          {[-40, 40].map((x) => <rect key={x} x={x - 10} y={-52} width={20} height={20} rx={4} fill={GOLD} stroke={OUT} strokeWidth={4} />)}
        </g>
      </g>
    );
  } else if (kind === 'phone') {
    body = (
      <g>
        <path d="M-120 -40 V-90 Q-110 -120 -70 -124 L-40 -150 H60 L100 -124 Q130 -118 130 -90 V-40 Z" fill="#3B82F6" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
        <g transform="translate(0 -150)">
          <rect x={-44} y={-110} width={88} height={110} rx={16} fill="#22263A" stroke={OUT} strokeWidth={7} />
          <rect x={-34} y={-98} width={68} height={80} rx={8} fill={CYAN} />
          <circle cx={30} cy={-104} r={14} fill={RED2} stroke="#FFFFFF" strokeWidth={4} />
        </g>
      </g>
    );
  } else if (kind === 'bus') {
    body = (
      <g>
        <rect x={-150} y={-200} width={300} height={170} rx={26} fill="#17A0AA" stroke={OUT} strokeWidth={8} />
        <rect x={-150} y={-90} width={300} height={16} fill="#0E6B74" />
        {[-100, -35, 30, 95].map((x, i) => (
          <g key={x}>
            <rect x={x - 26} y={-180} width={52} height={70} rx={10} fill="#BFF4FF" stroke={OUT} strokeWidth={5} />
            <circle cx={x} cy={-136} r={16} fill="#16121F" stroke={['#FFC928', '#7FD8FF', '#FF6FB5', '#22C55E'][i]} strokeWidth={4} />
          </g>
        ))}
      </g>
    );
  } else {
    body = (
      <g>
        <path d="M-120 -40 V-90 Q-110 -120 -70 -124 L-40 -170 H60 L100 -124 Q130 -118 130 -90 V-40 Z" fill={col} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
        <path d="M-30 -160 H50 L78 -124 H-54 Z" fill="#BFF4FF" stroke={OUT} strokeWidth={5} />
      </g>
    );
  }
  return (
    <g transform={`scale(${u})`}>
      <ellipse cx={0} cy={-4} rx={160} ry={18} fill="#000000" opacity={0.35} />
      <g transform={`translate(0 ${bob / u})`}>{body}</g>
      {wheel(-90)}
      {wheel(90)}
      <circle cx={-128} cy={-70} r={12} fill="#FFF4C8" />
      <circle cx={128} cy={-70} r={12} fill="#FFF4C8" />
    </g>
  );
};
const KEYCARS: {kind: CarKind; at: number; lane: number; d: number; label: string}[] = [
  {kind: 'case', at: T.work, lane: 0.5, d: 1.45, label: 'الدوام'},
  {kind: 'phone', at: T.phone, lane: -0.05, d: 2.0, label: 'الجوال'},
  {kind: 'bus', at: T.people, lane: -0.55, d: 1.4, label: 'الناس'},
];
const roadOffset = (t: number) => (t < T.night ? 1.6 * t : 1.6 * T.night + 0.5 * (t - T.night));
const RoadWorld: React.FC<{t: number}> = ({t}) => {
  const dayK = ramp(t, T.day, 0.8);
  const nightK = ramp(t, T.night, 0.6);
  const day = Math.max(0.35, dayK) * (1 - nightK);
  const jam = ramp(t, T.people, 0.5);
  const traffic = (1 - nightK);
  const trafficSpeed = lerp(1.6, 0.35, jam);
  const sunY = lerp(560, 300, dayK) + 300 * nightK;
  const off = roadOffset(t);
  const [cx, cy, z] = camKeys(t, [[T.portal8 + 0.9, 960, 540, 1], [T.s9, 960, 540, 1], [T.mem + 0.1, 960, 660, 1.16], [T.night, 960, 660, 1.16], [T.night + 1.2, 960, 700, 1.24]]);
  const lampsK = ramp(t, T.lamps - 0.5, 0.6, ease.out);
  const sq = ramp(t, T.squash, 0.16, ease.out) * (1 - ramp(t, T.roll - 0.1, 0.3, ease.out));
  const cards = [
    {kind: 'class' as const, at: T.mem, x0: 470, y0: 640, x1: 800, y1: 880, rollAt: T.roll, rot: -6},
    {kind: 'shop' as const, at: T.mem + 0.18, x0: 1450, y0: 640, x1: 1130, y1: 900, rollAt: T.roll2, rot: 6},
  ];
  sfx('thump', 'c10-squash', t, T.squash, 960, 0.02);
  const busU = clamp01((t - T.bus) / 0.55);
  return (
    <g>
      <MindWorld t={t} id="c10mind8" tone="teal" calm={0.7} />
      <defs>
        <linearGradient id="c10daysky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4FA8F0" /><stop offset="1" stopColor="#CFEFFF" /></linearGradient>
      </defs>
      <rect x={-400} y={-300} width={2720} height={1700} fill="#050A2A" opacity={0.45 * nightK} />
      <g transform={camT(cx, cy, z)}>
        <rect x={-600} y={-600} width={3120} height={HZ + 614} fill="url(#c10daysky)" opacity={0.9 * day} />
        <rect x={-600} y={HZ + 10} width={3120} height={1200} fill="#2F8C6A" opacity={0.75 * day} />
        <defs><clipPath id="c10sky"><rect x={-600} y={-600} width={3120} height={HZ + 614} /></clipPath></defs>
        <g clipPath="url(#c10sky)">
          {dayK > 0 && (
            <g opacity={1 - nightK}>
              <circle cx={1300} cy={sunY} r={200} fill="#FFE070" opacity={0.5} filter="blur(40px)" />
              <circle cx={1300} cy={sunY} r={90} fill="#FFD84A" stroke={OUT} strokeWidth={8} />
              {Array.from({length: 10}, (_, i) => {
                const a = (i / 10) * Math.PI * 2 + t * 0.3;
                return <path key={i} d={`M${1300 + Math.cos(a) * 115} ${sunY + Math.sin(a) * 115} L${1300 + Math.cos(a) * 150} ${sunY + Math.sin(a) * 150}`} stroke="#FFD84A" strokeWidth={10} strokeLinecap="round" />;
              })}
            </g>
          )}
          {nightK > 0 && (
            <g opacity={nightK} transform={`translate(560 ${lerp(470, 360, nightK)})`}>
              <circle r={110} fill={ICE} opacity={0.25} filter="blur(26px)" />
              <path d="M30 -64 A70 70 0 1 0 50 52 A56 56 0 1 1 30 -64 Z" fill="#F4F0FF" stroke={OUT} strokeWidth={7} />
            </g>
          )}
        </g>
        {/* the road */}
        <path d={`M${960 - 18} ${HZ + 14} L${960 + 18} ${HZ + 14} L${960 + 1000} 1300 L${960 - 1000} 1300 Z`} fill={day > 0.5 ? '#3A4058' : '#0A2430'} opacity={0.95} />
        {[-1, 1].map((s) => (
          <g key={s}>
            <path d={`M${960 + s * 18} ${HZ + 14} L${960 + s * 1000} 1300`} stroke={TEALC} strokeWidth={16} opacity={0.35} filter="blur(8px)" />
            <path d={`M${960 + s * 18} ${HZ + 14} L${960 + s * 1000} 1300`} stroke="#C8FFF0" strokeWidth={5} opacity={0.9} />
          </g>
        ))}
        {Array.from({length: 12}, (_, i) => {
          const d = 0.75 + (((i * 2 - off) % 24) + 24) % 24;
          const d2 = d + 0.7;
          const w1 = 14 / d, w2 = 14 / d2;
          return <path key={i} d={`M${960 - w1} ${yAt(d)} L${960 + w1} ${yAt(d)} L${960 + w2} ${yAt(d2)} L${960 - w2} ${yAt(d2)} Z`} fill="#E8FFF8" opacity={0.75 * Math.min(1, (24 - d) / 6)} />;
        })}
        {/* street lamps light up on the empty night road */}
        {lampsK > 0 && [1.4, 2.3, 3.8, 6].map((d) => [-1, 1].map((s) => {
          const x = 960 + s * hwAt(d) * 1.12, y = yAt(d), h = 420 / d;
          return (
            <g key={`${d}${s}`} opacity={lampsK}>
              <ellipse cx={x - s * 30 / d} cy={y} rx={160 / d} ry={40 / d} fill="#FFE6A8" opacity={0.25} filter="blur(8px)" />
              <path d={`M${x} ${y} V${y - h} h${-s * 40 / d}`} fill="none" stroke={OUT} strokeWidth={10 / d + 2} />
              <path d={`M${x} ${y} V${y - h} h${-s * 40 / d}`} fill="none" stroke="#5A6088" strokeWidth={5 / d + 1} />
              <circle cx={x - s * 40 / d} cy={y - h + 10 / d} r={60 / d} fill="#FFE6A8" opacity={0.4} filter="blur(6px)" />
              <circle cx={x - s * 40 / d} cy={y - h + 10 / d} r={16 / d + 2} fill="#FFF4C8" />
            </g>
          );
        }))}
        {/* the day traffic stream (slows to a jam on «والناس») */}
        {traffic > 0.01 && t >= T.day - 0.3 && Array.from({length: 22}, (_, i) => {
          const lane = [-0.62, 0.22, -0.25, 0.6][i % 4];
          const d = 1.1 + ((((i / 22 + rand(i * 7) * 0.03) * 7 - (t - T.day) * trafficSpeed) % 7) + 7) % 7;
          const cols = ['#E23A4E', '#3B82F6', '#22C55E', '#F59E0B', '#A855F7', '#EC4899'];
          const away = nightK > 0 ? 1 - nightK : 1;
          return (
            <g key={i} transform={`translate(${960 + lane * hwAt(d)} ${yAt(d)})`} opacity={away * Math.min(1, (8.1 - d) / 1.5) * clamp01((t - T.day + 0.3) / 0.4)}>
              <Car kind="small" w={330 / d} col={cols[i % 6]} t={t} seed={i} />
            </g>
          );
        })}
        {KEYCARS.map((c, i) => {
          const q = pop(t, c.at);
          if (q.o <= 0) return null;
          const gone = ramp(t, i === 2 ? T.bus : T.night, i === 2 ? 0.5 : 0.7, ease.in);
          let d = c.d - 0.25 * ramp(t, c.at, 3) + (i === 2 ? 0 : 5 * gone);
          let lane = c.lane;
          if (i === 2 && t >= T.bus) { d = lerp(c.d - 0.25 * ramp(t, c.at, 3), 0.55, ease.in(busU)); lane = lerp(c.lane, -0.05, busU); }
          const x = 960 + lane * hwAt(d), y = yAt(d), w = 520 / d;
          const o = q.o * (i === 2 ? 1 - clamp01((busU - 0.85) / 0.15) : 1 - gone);
          if (o <= 0.01) return null;
          return (
            <g key={c.kind} opacity={o}>
              <g transform={`translate(${x} ${y}) scale(${q.s})`}>
                <Car kind={c.kind} w={w} t={t} seed={i * 3} />
              </g>
              <g opacity={fadeOut(t, T.s9 + 0.05, 0.25)}>
                <NPill text={c.label} x={x} y={y - w * 0.85 - 40} size={52} kind="white" id={`c10car${i}`} p={(t - c.at - 0.05) / 0.3} />
              </g>
            </g>
          );
        })}
        {cards.map((c, i) => {
          const q = pop(t, c.at);
          if (q.o <= 0) return null;
          const rollK = ramp(t, c.rollAt, 0.75);
          const nudge = t < T.squash ? Math.sin((t - c.at) * 6 + i) * 10 : 0;
          const push = (i ? 1 : -1) * (i ? 110 : 170) * ramp(t, T.squash, 0.3, ease.out) * (1 - rollK);
          const x = lerp(c.x0 + (i ? -nudge : nudge), c.x1, rollK) + push, y = lerp(c.y0, c.y1, rollK);
          const w = 250 * lerp(1, 1.5, rollK);
          const rot = c.rot + (rollK > 0 && rollK < 1 ? Math.sin(rollK * Math.PI) * (i ? -14 : 14) : 0);
          const syq = lerp(1, 0.22, sq);
          const glowK = 1 - sq;
          return (
            <g key={c.kind} transform={`translate(${x} ${y + (w * 0.34) * (1 - syq)}) scale(${q.s})`}>
              <MemCard t={t} id={`c10road${i}`} kind={c.kind} x={0} y={0} w={w} rot={rot} heat={glowK} grey={sq} sy={syq} flame={glowK * (rollK > 0 ? 1 : 0.7)} />
            </g>
          );
        })}
      </g>
      {busU > 0 && busU < 1 && <rect x={-20} y={-20} width={1960} height={1120} fill="#FFFFFF" opacity={0.08 * Math.sin(Math.PI * busU)} />}
    </g>
  );
};
// S8 · 594.90 · «ليش الليل بالذات؟ في النهار مخك مشغول بالدوام والجوال والناس»
export const S8: React.FC<{t: number}> = ({t}) => {
  const [hx, hy] = toScr(PEEK, HEAD.x, HEAD.y);
  const P = {at: T.portal8, dur: 0.9, x: hx, y: hy, r: HEAD.r * PEEK[2] * 1.05};
  const inPortal = t < T.portal8 + 0.9;
  return (
    <g>
      {inPortal && (
        <g transform={portalT(t, P)}>
          <BedPeek t={t} />
          <Pop t={t} at={T.why} x={hx - 330} y={hy - 300}>
            <circle cx={hx - 330} cy={hy - 300} r={130} fill={GOLD} opacity={0.22} filter="blur(30px)" />
            <GlowText text="؟" x={hx - 330} y={hy - 300} size={180} tone="gold" id="c10why" />
          </Pop>
        </g>
      )}
      <HeadPortal t={t} id="c10portal8" {...P} rim={GOLD}>
        <RoadWorld t={t} />
      </HeadPortal>
    </g>
  );
};
// S9 · 600.20 · «والذكريات اللي تطلع لحالها تنكتم بسرعة. بس في الليل، الهدوء يخلّي الطريق فاضي لها»
export const S9: React.FC<{t: number}> = ({t}) => <RoadWorld t={t} />;

// ─────────────────────────────── THE NIGHT SLEEP LAB (S10–S14): C04's NightLab + a window that can catch the sunrise
const LWIN = {x: 1040, y: 120, w: 320, h: 290};
const LabRoom: React.FC<{t: number; id: string; sun?: number; moon?: number}> = ({t, id, sun = 0, moon = 0}) => {
  const g = uid('c10lab', id);
  return (
    <g>
      <defs>
        <linearGradient id={`${g}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#171345" /><stop offset="1" stopColor="#2C2470" /></linearGradient>
        <linearGradient id={`${g}f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#163C4E" /><stop offset="1" stopColor="#0C1E30" /></linearGradient>
        <linearGradient id={`${g}sun`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#FFB060" /><stop offset="1" stopColor="#FFE6A8" /></linearGradient>
        <clipPath id={`${g}wc`}><rect x={LWIN.x} y={LWIN.y} width={LWIN.w} height={LWIN.h} rx={12} /></clipPath>
      </defs>
      <rect x={-600} y={-400} width={3120} height={1300} fill={`url(#${g}w)`} />
      <g stroke="#3A3288" strokeWidth={3} opacity={0.7}>
        {Array.from({length: 16}, (_, i) => <line key={'v' + i} x1={-240 + i * 160} y1={-400} x2={-240 + i * 160} y2={900} />)}
        {Array.from({length: 10}, (_, i) => <line key={'h' + i} x1={-600} y1={-260 + i * 130} x2={2520} y2={-260 + i * 130} />)}
      </g>
      <g clipPath={`url(#${g}wc)`}>
        <rect x={LWIN.x} y={LWIN.y} width={LWIN.w} height={LWIN.h} fill="#0A0F30" />
        {sun > 0 && <rect x={LWIN.x} y={LWIN.y} width={LWIN.w} height={LWIN.h} fill={`url(#${g}sun)`} opacity={sun} />}
        {[[1070, 300, 60, 110], [1140, 250, 50, 160], [1200, 280, 70, 130], [1280, 230, 55, 180]].map(([bx, by, bw, bh], k) => (
          <g key={k}><rect x={bx} y={by} width={bw} height={bh} fill={sun > 0.5 ? '#5A4A8A' : '#1E2160'} />
            {[0, 1, 2].map((j) => <rect key={j} x={bx + 10} y={by + 14 + j * 30} width={10} height={12} fill="#FFD86A" opacity={(0.5 + 0.4 * Math.sin(t * 1.3 + k + j)) * (1 - sun)} />)}</g>
        ))}
        {moon > 0 && <g opacity={moon * (1 - sun)}><circle cx={LWIN.x + 250} cy={LWIN.y + 60} r={26} fill="#FFF3C4" /></g>}
        {sun > 0 && (
          <g transform={`translate(${LWIN.x + LWIN.w / 2} ${lerp(LWIN.y + LWIN.h + 60, LWIN.y + 110, sun)})`}>
            <circle r={110} fill="#FFC928" opacity={0.5} filter="blur(26px)" />
            <circle r={52} fill="#FFD84A" stroke={OUT} strokeWidth={6} />
          </g>
        )}
      </g>
      <rect x={LWIN.x} y={LWIN.y} width={LWIN.w} height={LWIN.h} rx={12} fill="none" stroke={OUT} strokeWidth={9} />
      <path d={`M${LWIN.x + LWIN.w / 2} ${LWIN.y} V${LWIN.y + LWIN.h} M${LWIN.x} ${LWIN.y + LWIN.h / 2} H${LWIN.x + LWIN.w}`} stroke={OUT} strokeWidth={8} />
      {sun > 0 && <path d={`M${LWIN.x} ${LWIN.y + LWIN.h} L${LWIN.x + LWIN.w} ${LWIN.y + LWIN.h} L${LWIN.x + LWIN.w - 300} 900 L${LWIN.x - 500} 900 Z`} fill="#FFC870" opacity={0.16 * sun} />}
      {[480, 1560].map((sx, k) => (
        <g key={sx}>
          <path d={`M${sx - 40} 0 L${sx - 260} 900 L${sx + 260} 900 L${sx + 40} 0 Z`} fill="#FFE6A8" opacity={0.06 + 0.01 * Math.sin(t * 2 + k)} />
          <rect x={sx - 50} y={-10} width={100} height={26} rx={8} fill="#2A2E48" stroke={OUT} strokeWidth={5} />
          <ellipse cx={sx} cy={18} rx={36} ry={8} fill="#FFF3C4" />
        </g>
      ))}
      <rect x={-600} y={900} width={3120} height={600} fill={`url(#${g}f)`} />
      <rect x={-600} y={896} width={3120} height={10} fill={CYAN} opacity={0.5} />
      {[480, 1560].map((sx) => <ellipse key={sx} cx={sx} cy={960} rx={300} ry={50} fill="#FFE6A8" opacity={0.18} filter="blur(14px)" />)}
      {sun > 0 && <rect x={-600} y={-400} width={3120} height={1900} fill="#FFC870" opacity={0.08 * sun} />}
    </g>
  );
};
/** the brain-scan monitor on the wall (centre x, y; width w) — art by name or a drawn fallback; red 1 → 0 = the hot spot cools to blue */
const ScanMonitor: React.FC<{t: number; x: number; y: number; w: number; red: number}> = ({t, x, y, w, red}) => {
  const h = w * 0.68;
  const col = red > 0.5 ? RED : BLUE;
  const u = w / 440;
  return (
    <g>
      <rect x={x - w / 2 - 20} y={y - h / 2 - 20} width={w + 40} height={h + 40} rx={30} fill={col} opacity={0.22} filter="blur(24px)" />
      <ArtOr name="brain-scan-monitor" x={x} y={y + h / 2 + 10} h={h + 20}>
        <g transform={`translate(${x} ${y}) scale(${u})`}>
          <rect x={-220} y={-150} width={440} height={300} rx={26} fill="#2A2F48" stroke={OUT} strokeWidth={10} />
          <rect x={-200} y={-132} width={400} height={264} rx={16} fill="#0B1030" />
          {Array.from({length: 5}, (_, i) => <path key={i} d={`M-190 ${-100 + i * 50} H190`} stroke="#3A5AA0" strokeWidth={2} opacity={0.5} />)}
          <path d="M-130 10 C-150 -60 -90 -110 -10 -108 C70 -116 140 -74 140 -4 C142 40 114 62 80 64 C62 94 26 94 8 74 C-26 86 -70 82 -88 60 C-114 60 -128 46 -130 10 Z" fill="none" stroke="#BFE6FF" strokeWidth={8} />
          <path d={`M-180 112 ${Array.from({length: 18}, (_, i) => `L${-180 + i * 21} ${112 + Math.sin(t * 6 + i) * 10}`).join(' ')}`} fill="none" stroke={CYAN} strokeWidth={4} opacity={0.8} />
          <path d="M-210 -140 L-60 -140 L-150 140 L-210 140 Z" fill="#FFFFFF" opacity={0.06} />
        </g>
      </ArtOr>
      <g transform={`translate(${x} ${y}) scale(${u})`}>
        <circle cx={-8} cy={-8} r={50 + 6 * Math.sin(t * 5)} fill={col} opacity={0.6} filter="blur(14px)" />
        <circle cx={-8} cy={-8} r={24} fill={red > 0.5 ? '#FF8A96' : ICE} />
      </g>
    </g>
  );
};
const SCI = {x0: 1640, x1: 1340, y: 1010, s: 1.6};
const MON = {x: 600, y: 330, w: 440};
const VBED = {x: 600, y: 900, s: 0.85};
const vHead = {x: VBED.x + 232 * VBED.s, y: VBED.y - 226 * VBED.s, r: 70 * VBED.s};
/** the lab bed with the sleeping volunteer + sensor wires to the monitor */
const LabBed: React.FC<{t: number; id: string; rim?: string}> = ({t, id, rim = CYANRIM}) => (
  <g>
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${vHead.x - 20 + i * 20} ${vHead.y - vHead.r} C${vHead.x - 40 + i * 30} ${vHead.y - 220} ${MON.x + 60 + i * 30} ${MON.y + 260} ${MON.x + 40 + i * 30} ${MON.y + MON.w * 0.34}`}
        fill="none" stroke={[CYAN, PINK, GOLD][i]} strokeWidth={6} opacity={0.85} />
    ))}
    <YouPerson t={t} id={id} x={VBED.x} y={VBED.y} s={VBED.s} lie flip rim={rim} body="#5A4AA8" />
    {[0, 1, 2].map((i) => <circle key={i} cx={vHead.x - 20 + i * 20} cy={vHead.y - vHead.r + 6} r={9} fill={[CYAN, PINK, GOLD][i]} stroke={OUT} strokeWidth={4} />)}
  </g>
);

// S10 · 606.50 · «عالم النوم الهولندي إيوس فان سومرين سوى تجربة عبقرية»
export const S10: React.FC<{t: number}> = ({t}) => {
  const x = move(t, T.sci - 0.15, [SCI.x0, 0], [SCI.x1, 0], 0.8)[0];
  const walking = t < T.sci + 0.6;
  const hr = 78 * SCI.s, hy = SCI.y - 330 * SCI.s;
  const cam = camKeys(t, [[T.s10, 960, 560, 1.0], [T.s11, 1000, 560, 1.05]]);
  return (
    <g>
      <g transform={camT(...cam)}>
        <LabRoom t={t} id="s10" moon={1} />
        <ScanMonitor t={t} x={MON.x} y={MON.y} w={MON.w} red={1} />
        <LabBed t={t} id="c10vol10" />
        <g transform={`translate(0 ${walking ? -Math.abs(Math.sin(t * 9)) * 8 : 0})`}>
          <StoryPerson x={x} y={SCI.y} s={SCI.s} role="scientist" outfit="labcoat" glasses rim={CYANRIM} flip t={t} id="c10vs" pose={walking ? 'walk' : t >= T.genius ? 'point' : 'talk'} />
          <Headphones x={x} y={hy} r={hr} on="neck" />
        </g>
        <Flag x={1720} y={560} colors={['#AE1C28', '#FFFFFF', '#21468B']} horizontal size={150} t={t} at={T.dutch} />
      </g>
      <NPill text="إيوس فان سومرين" x={SCI.x1} y={hy - hr - 70} size={52} kind="white" id="c10vsname" p={(t - T.name) / 0.3} />
      {t >= T.genius && [0, 1, 2, 3, 4, 5].map((i) => {
        const u = clamp01((t - T.genius) / 0.8);
        const a = (i / 6) * Math.PI * 2 + 0.3;
        return <Sparkle key={i} x={SCI.x1 + 150 + Math.cos(a) * 140 * ease.out(u)} y={hy - 40 + Math.sin(a) * 110 * ease.out(u)} r={22 * (1 - u * 0.5)} o={Math.sin(Math.PI * Math.min(1, u * 1.2))} color={GOLD} />;
      })}
      {t >= T.genius && <circle cx={SCI.x1 + 150} cy={hy - 40} r={90} fill={GOLD} opacity={0.3 * (1 - clamp01((t - T.genius) / 0.8))} filter="blur(20px)" />}
    </g>
  );
};

// ─────────────────────────────── S11 + S12 · the KARAOKE BOOTH in the lab corner
const STAGE_Y = 900;
const MIC = {x: 1010, y: STAGE_Y};
const SPK = {x: 690, y: 690};
const VOLS = [
  {k: 'a', x: 880, role: 'man' as const, body: '#E0A030', hair: undefined as undefined | 'long', flip: false, at: T.vols},
  {k: 'b', x: 1240, role: 'woman' as const, body: '#C0506A', hair: 'long' as const, flip: true, at: T.vols + 0.28},
  {k: 'c', x: 1480, role: 'man' as const, body: '#2BA36A', hair: undefined, flip: true, at: T.vols + 0.56},
];
const VS = 1.12;
const Booth: React.FC<{t: number}> = ({t}) => {
  const singing = (i: number) => t >= T.sing + i * 0.3 && t < T.play + 0.2;
  const offKey = clamp01((t - T.mute) / 0.4);
  const palm = t >= T.palm;
  const play = t >= T.play;
  const spkPulse = play && t < T.palm + 1.0 ? 1 + 0.08 * Math.abs(Math.sin((t - T.play) * 18)) : 1;
  const press = t >= T.play - 0.1 && t < T.play + 0.25;
  return (
    <g>
      <LabRoom t={t} id="booth" moon={1} />
      {/* the door the volunteers walk in through */}
      <rect x={1640} y={380} width={250} height={520} rx={10} fill="#FFE6A8" opacity={0.85} />
      <rect x={1640} y={380} width={250} height={520} rx={10} fill="none" stroke={OUT} strokeWidth={10} />
      <path d={`M1890 380 L1960 350 V930 L1890 900 Z`} fill="#4A3C8C" stroke={OUT} strokeWidth={8} />
      <path d="M1640 900 L1890 900 L2000 1080 L1560 1080 Z" fill="#FFE6A8" opacity={0.12} />
      {/* pink / cyan spotlights */}
      {[{x: 820, c: PINK, a: 0}, {x: 1300, c: CYAN, a: 1}].map((s) => (
        <g key={s.x}>
          <path d={`M${s.x - 30} 30 L${s.x - 260 + Math.sin(t * 0.9 + s.a * 2) * 60} ${STAGE_Y} L${s.x + 260 + Math.sin(t * 0.9 + s.a * 2) * 60} ${STAGE_Y} L${s.x + 30} 30 Z`} fill={s.c} opacity={0.12} />
          <rect x={s.x - 40} y={10} width={80} height={44} rx={10} fill="#2A2E48" stroke={OUT} strokeWidth={6} />
          <ellipse cx={s.x} cy={56} rx={30} ry={10} fill={s.c} />
        </g>
      ))}
      {/* the lyrics screen: only bouncing notes */}
      <rect x={1060 - 230} y={130} width={460} height={250} rx={20} fill="#2A2F48" stroke={OUT} strokeWidth={10} />
      <rect x={1060 - 210} y={150} width={420} height={210} rx={12} fill="#120E36" />
      {[0, 1, 2, 3, 4].map((i) => (
        <Note key={i} x={900 + i * 80} y={260 - Math.abs(Math.sin(t * 4 + i * 0.9)) * 40 + (palm ? Math.sin(t * 15 + i) * 10 : 0)} s={0.75} color={i % 2 ? CYAN : PINK} rot={offKey * Math.sin(t * 9 + i) * 30} />
      ))}
      {/* the little stage */}
      <rect x={660} y={STAGE_Y - 6} width={1000} height={40} rx={10} fill="#5A3A8A" stroke={OUT} strokeWidth={8} />
      <rect x={680} y={STAGE_Y + 34} width={960} height={70} fill="#3A2460" stroke={OUT} strokeWidth={8} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={720 + i * 150} cy={STAGE_Y + 14} r={7} fill={i % 2 ? CYAN : PINK} opacity={0.6 + 0.4 * Math.sin(t * 4 + i)} />)}
      {/* the console with the playback speaker + the scientist behind it */}
      <StoryPerson x={420} y={STAGE_Y} s={1.3} role="scientist" outfit="labcoat" glasses rim={CYANRIM} t={t} id="c10vsb" pose={press || (play && t < T.play + 0.6) ? 'point' : 'idle'} />
      <Headphones x={420 + 4} y={STAGE_Y - 330 * 1.3} r={78 * 1.3} on="neck" />
      <rect x={320} y={760} width={500} height={150} rx={14} fill="#3A3F68" stroke={OUT} strokeWidth={9} />
      <rect x={340} y={776} width={460} height={16} rx={6} fill="#5A6088" />
      <g transform={`translate(530 740) scale(${press ? 0.85 : 1})`}>
        {play && <circle r={60} fill={GOLD} opacity={0.4} filter="blur(14px)" />}
        <circle r={36} fill={play ? '#2BD17E' : '#1E8A5A'} stroke={OUT} strokeWidth={7} />
        <path d="M-10 -16 L18 0 L-10 16 Z" fill="#FFFFFF" />
      </g>
      <g transform={`translate(${SPK.x} ${SPK.y}) scale(${spkPulse})`}>
        {play && <circle r={140} fill={RED} opacity={0.3} filter="blur(26px)" />}
        <rect x={-70} y={-100} width={140} height={170} rx={18} fill="#2A2F48" stroke={OUT} strokeWidth={8} />
        <circle cy={-48} r={28} fill="#16121F" stroke="#8A90A8" strokeWidth={6} />
        <circle cy={22} r={38} fill="#16121F" stroke="#8A90A8" strokeWidth={6} />
      </g>
      {play && [0, 0.3, 0.6].map((d) => {
        const u = ((t - T.play - d) % 0.9) / 0.9;
        return t - T.play - d > 0 && t < T.palm + 1.4 ? <path key={d} d={`M${SPK.x + 90 + u * 160} ${SPK.y - 80 - u * 40} l20 30 l-24 24 l22 30 l-20 28`} fill="none" stroke={PINK} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={1 - u} /> : null;
      })}
      {/* the mic stand + karaoke mic */}
      <path d={`M${MIC.x - 70} ${MIC.y} L${MIC.x} ${MIC.y - 20} L${MIC.x + 70} ${MIC.y}`} fill="none" stroke={OUT} strokeWidth={12} strokeLinecap="round" />
      <rect x={MIC.x - 7} y={MIC.y - 380} width={14} height={370} rx={7} fill="#8A90A8" stroke={OUT} strokeWidth={5} />
      <g transform={`translate(${MIC.x - 20} ${MIC.y - 420}) rotate(-24)`}>
        <circle r={70} fill={VIOLET} opacity={0.35} filter="blur(18px)" />
        <ArtIcon name="karaoke-mic" s={140} />
      </g>
      {/* the three volunteers walk in through the door, then sing */}
      {VOLS.map((p, i) => {
        if (t < p.at - 0.05) return null;
        const x = move(t, p.at, [1760, 0], [p.x, 0], 1.0)[0];
        const walking = t < p.at + 1.0;
        const fy = walking ? 900 : STAGE_Y - 6;
        const hy = fy - 330 * VS, hr = 78 * VS;
        const sway = singing(i) ? Math.sin(t * 5 + i * 2) * 3 : 0;
        const hq = pop(t, T.phones + i * 0.1);
        const bq = pop(t, T.mute + i * 0.12);
        const bx = x + (p.flip ? -1 : 1) * hr * 1.5, by = hy - hr * 0.9;
        return (
          <g key={p.k} transform={`rotate(${sway} ${x} ${fy})`}>
            {palm && <circle cx={x} cy={hy} r={hr * 1.9} fill={RED} opacity={0.4} filter="blur(26px)" />}
            <g transform={`translate(0 ${walking ? -Math.abs(Math.sin(t * 9 + i)) * 8 : 0})`}>
              <StoryPerson x={x} y={fy} s={VS} role={p.role} hair={p.hair} body={p.body} rim={palm ? RED : CYANRIM} flip={walking ? true : p.flip} t={t + i} id={`c10v${p.k}`}
                pose={walking ? 'walk' : palm ? 'shock' : singing(i) ? 'talk' : 'idle'} />
            </g>
            {hq.o > 0 && <g transform={`translate(${x} ${hy}) scale(${hq.s}) translate(${-x} ${-hy})`}><Headphones x={x} y={hy} r={hr} color="#2BB5C8" /></g>}
            {bq.o > 0 && t < T.play + 0.3 && (
              <g transform={`translate(${bx} ${by}) scale(${bq.s * 1.1})`} opacity={bq.o}>
                <circle r={46} fill="#2A2F48" stroke="#FFFFFF" strokeWidth={6} />
                <path d="M-24 -10 H-10 L8 -26 V26 L-10 10 H-24 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
                <Mark kind="cross" x={26} y={22} r={20} />
              </g>
            )}
            {palm && <g transform={`translate(${x + (p.flip ? -1 : 1) * hr * 0.4} ${hy + hr * 0.2})`}><circle r={hr * 0.32} fill="#F4D4C0" stroke={RED} strokeWidth={5} /></g>}
          </g>
        );
      })}
      {/* notes: sweet at first, crooked once they can't hear themselves */}
      {VOLS.map((p, vi) => (singing(vi) && t >= p.at + 1.0 ? Array.from({length: 4}, (_, j) => {
        const i = vi * 4 + j;
        const u = (((t - T.sing - vi * 0.3) * 0.7 + j / 4) % 1);
        const dir = p.flip ? -1 : 1;
        const sx = p.x + dir * 50, sy = STAGE_Y - 360 * VS;
        const wob = offKey * Math.sin(t * 13 + i * 2) * 26;
        const nx = sx + dir * (20 + u * 120) + Math.sin(u * 6 + i) * 24 + wob;
        const ny = sy - u * 260 + offKey * Math.sin(t * 9 + i) * 20;
        return <Note key={i} x={nx} y={ny} s={0.85 + 0.3 * offKey} rot={offKey * Math.sin(t * 7 + i) * 45} color={offKey > 0.5 && i % 3 === 0 ? '#C86AFF' : PINK} o={Math.sin(Math.PI * u)} />;
      }) : null))}
      {/* the playback: crooked notes blast at them */}
      {play && Array.from({length: 7}, (_, i) => {
        const u = (((t - T.play) * 0.9 + i / 7) % 1);
        const nx = SPK.x + 100 + u * 700, ny = SPK.y - 80 + Math.sin(u * 9 + i) * 70 - u * 120;
        return <Note key={i} x={nx} y={ny} s={1.3} rot={Math.sin(t * 15 + i) * 55} color={i % 2 ? RED : PINK} o={Math.sin(Math.PI * u) * clamp01((t - T.play) * 4)} />;
      })}
    </g>
  );
};
// S11 · 610.40 · «خلّى متطوعين يغنون كاريوكي بدون ما يسمعون أصواتهم في السماعات»
export const S11: React.FC<{t: number}> = ({t}) => {
  const cam = camKeys(t, [[T.s11, 1060, 560, 1.0], [T.s12, 1080, 560, 1.06]]);
  return <g transform={camT(...cam)}><Booth t={t} /></g>;
};
// S12 · 615.20 · «وبعدين شغّل لهم تسجيلاتهم! إحراج مصنوع في المختبر»
export const S12: React.FC<{t: number}> = ({t}) => {
  const cam = camKeys(t, [[T.s12, 950, 610, 1.24], [T.s13, 960, 600, 1.28]]);
  return (
    <g>
      <g transform={camT(...cam)}><Booth t={t} /></g>
      <Centered t={t} id="c10lab" y={170} size={110} cx={960} words={[{w: 'إحراج', at: T.lab}, {w: 'مصنوع', at: T.lab2, tone: 'gold'}, {w: 'في المختبر', at: T.lab3}]} />
    </g>
  );
};

// ─────────────────────────────── S13 · 618.80 · the lab at night → sunrise drains the shame; the scan cools
const TUBE = {x: 1560, y: 900, w: 130, h: 420};
const LabNight: React.FC<{t: number}> = ({t}) => {
  const sun = ramp(t, T.morning, 0.9);
  const drain = ramp(t, T.morning + 0.1, 1.2);
  const level = lerp(0.92, 0.16, drain);
  const glowUp = ramp(t, T.shame, 0.3, ease.out) * (1 - drain * 0.7);
  const red = 1 - ramp(t, T.cool, 0.4);
  const bub = t >= T.shame && drain < 1;
  return (
    <g>
      <LabRoom t={t} id="s13" sun={sun} moon={1} />
      <ScanMonitor t={t} x={MON.x} y={MON.y} w={MON.w} red={red} />
      <LabBed t={t} id="c10vol13" />
      <ellipse cx={VBED.x + 40} cy={VBED.y - 170} rx={320} ry={100} fill={BLUE} opacity={0.14 + 0.06 * Math.sin(t * 1.5)} filter="blur(26px)" />
      <Dots t={t} at={T.s13 - 1} x={vHead.x - 20} y={vHead.y - 90} s={0.9} loop o={1 - sun} />
      {/* the shame tube */}
      <g>
        <rect x={TUBE.x - TUBE.w / 2 - 20} y={TUBE.y - TUBE.h - 20} width={TUBE.w + 40} height={TUBE.h + 40} rx={TUBE.w / 2 + 20} fill={RED} opacity={0.2 + 0.35 * glowUp} filter="blur(22px)" />
        <rect x={TUBE.x - TUBE.w / 2 - 20} y={TUBE.y - 20} width={TUBE.w + 40} height={30} rx={8} fill="#3A3F58" stroke={OUT} strokeWidth={7} />
        <rect x={TUBE.x - TUBE.w / 2} y={TUBE.y - TUBE.h} width={TUBE.w} height={TUBE.h} rx={TUBE.w / 2} fill="#1A1830" stroke={OUT} strokeWidth={9} />
        <clipPath id="c10tube"><rect x={TUBE.x - TUBE.w / 2 + 10} y={TUBE.y - TUBE.h + 10} width={TUBE.w - 20} height={TUBE.h - 20} rx={TUBE.w / 2 - 10} /></clipPath>
        <g clipPath="url(#c10tube)">
          <rect x={TUBE.x - TUBE.w / 2} y={TUBE.y - 10 - (TUBE.h - 20) * level} width={TUBE.w} height={TUBE.h} fill={RED2} />
          <path d={`M${TUBE.x - TUBE.w / 2} ${TUBE.y - 10 - (TUBE.h - 20) * level} q${TUBE.w / 4} ${-8 + Math.sin(t * 6) * 5} ${TUBE.w / 2} 0 t${TUBE.w / 2} 0`} fill="#FF8A96" opacity={0.7} />
          {bub && [0, 1, 2, 3].map((i) => <circle key={i} cx={TUBE.x - 30 + i * 20} cy={TUBE.y - 30 - ((t * 120 + i * 60) % ((TUBE.h - 40) * level))} r={6 + (i % 2) * 3} fill="#FFFFFF" opacity={0.55} />)}
        </g>
        <rect x={TUBE.x - TUBE.w / 2 + 18} y={TUBE.y - TUBE.h + 30} width={14} height={TUBE.h - 60} rx={7} fill="#FFFFFF" opacity={0.3} />
        <NPill text="الإحراج" x={TUBE.x} y={TUBE.y - TUBE.h - 60} size={50} kind="red" id="c10shame" p={(t - T.s13 - 0.05) / 0.3} />
      </g>
      <g opacity={fadeOut(t, T.scans - 0.2, 0.3)}>
        <NPill text="نومهم زين" x={440} y={620} size={52} kind="cyan" id="c10sleepwell" p={(t - T.sleepWell) / 0.3} />
        <Pop t={t} at={T.sleepWell + 0.1} x={260} y={620}>
          <g transform="translate(260 620) scale(0.55)">
            <circle r={110} fill={ICE} opacity={0.25} filter="blur(26px)" />
            <path d="M30 -64 A70 70 0 1 0 50 52 A56 56 0 1 1 30 -64 Z" fill="#F4F0FF" stroke={OUT} strokeWidth={10} />
          </g>
        </Pop>
      </g>
    </g>
  );
};
export const S13: React.FC<{t: number}> = ({t}) => {
  const cam = camKeys(t, [[T.s13, 1000, 560, 1.0], [T.scans - 0.05, 1020, 560, 1.05], [T.scans + 0.55, MON.x + 20, MON.y + 40, 1.75]]);
  return <g transform={camT(...cam)}><LabNight t={t} /></g>;
};

// ─────────────────────────────── S14 + S15 · INSIDE: the night's stages → the REM washer
const STEPS: [number, number][] = [[1740, 330], [1640, 500], [1540, 620], [1410, 780], [1260, 620], [1120, 780], [1010, 620], [880, 400], [720, 620], [590, 780], [460, 620], [330, 400], [180, 400]];
const REM = {x0: 1010, x1: 880, y: 400};
const HYP = (() => {
  let d = `M${STEPS[0][0]} ${STEPS[0][1]}`;
  for (let i = 1; i < STEPS.length; i++) d += ` H${STEPS[i][0]} V${STEPS[i][1]}`;
  return d;
})();
const Eyes: React.FC<{t: number; x: number; y: number; s: number; o: number}> = ({t, x, y, s, o}) => {
  if (o <= 0.01) return null;
  const dart = Math.sign(Math.sin(t * 11)) * Math.min(1, Math.abs(Math.sin(t * 11)) * 3) * 16;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      {[-80, 80].map((ex) => (
        <g key={ex}>
          <ellipse cx={ex + dart} cy={-6} rx={30} ry={18} fill="#BFF4FF" opacity={0.35} />
          <path d={`M${ex - 60} 0 Q${ex} 34 ${ex + 60} 0`} fill="none" stroke={OUT} strokeWidth={16} strokeLinecap="round" />
          <path d={`M${ex - 60} 0 Q${ex} 34 ${ex + 60} 0`} fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" />
          {[-36, 0, 36].map((lx) => <path key={lx} d={`M${ex + lx} 22 l${lx * 0.2} 18`} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" />)}
          <path d={`M${ex - 50 + dart} -4 Q${ex + dart} -30 ${ex + 50 + dart} -4`} fill="none" stroke="#FFFFFF" strokeWidth={5} opacity={0.6} />
          {[-1, 1].map((sd) => <path key={sd} d={`M${ex + sd * 76} -12 l${sd * 22} 0`} stroke={CYAN} strokeWidth={6} strokeLinecap="round" opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 11))} />)}
        </g>
      ))}
    </g>
  );
};
const Hypno: React.FC<{t: number}> = ({t}) => {
  const draw = ramp(t, T.stage - 0.1, 1.0, ease.out);
  const lit = clamp01((t - T.rem) / 0.25);
  const glide = ramp(t, T.s15 - 0.05, 0.9);
  const [cx, cy, z] = [lerp(960, (REM.x0 + REM.x1) / 2, glide), lerp(540, REM.y, glide), lerp(1, 2.4, glide)];
  const o = 1 - clamp01((t - T.s15 - 0.4) / 0.45);
  if (o <= 0.01) return null;
  const len = 4200;
  return (
    <g opacity={o} transform={camT(cx, cy, z)}>
      {[400, 620, 780].map((y) => <path key={y} d={`M180 ${y} H1740`} stroke="#5AA8FF" strokeWidth={2} strokeDasharray="8 14" opacity={0.35} />)}
      <path d={HYP} fill="none" stroke={BLUE} strokeWidth={40} opacity={0.4} filter="blur(10px)" strokeDasharray={`${len * draw} ${len}`} />
      <path d={HYP} fill="none" stroke="#D2E8FF" strokeWidth={16} strokeLinejoin="round" strokeDasharray={`${len * draw} ${len}`} />
      {lit > 0 && (
        <g opacity={lit}>
          <path d={`M${REM.x0} ${REM.y} H${REM.x1}`} stroke={CYAN} strokeWidth={46} opacity={0.5} filter="blur(14px)" />
          <path d={`M${REM.x0} ${REM.y} H${REM.x1}`} stroke="#E8FFFF" strokeWidth={18} strokeLinecap="round" />
          {[STEPS[11]].map(([x, y]) => <path key={x} d={`M${x} ${y} H${STEPS[12][0]}`} stroke={CYAN} strokeWidth={18} strokeLinecap="round" opacity={0.8} />)}
        </g>
      )}
      <Eyes t={t} x={(REM.x0 + REM.x1) / 2} y={REM.y - 140} s={1.15 * pop(t, T.rem).s} o={pop(t, T.rem).o * (1 - glide)} />
    </g>
  );
};
const MindBlue: React.FC<{t: number}> = ({t}) => <MindWorld t={t} id="c10mindb" tone="blue" calm={0.65} />;
const S14World: React.FC<{t: number}> = ({t}) => (
  <g>
    <MindBlue t={t} />
    <Hypno t={t} />
    <g opacity={fadeOut(t, T.s15 + 0.05, 0.25)}>
      <NPill text="نوم حركة العين السريعة" x={(REM.x0 + REM.x1) / 2} y={160} size={52} kind="cyan" id="c10rem" p={(t - T.rem - 0.05) / 0.3} />
    </g>
  </g>
);
// S14 · 625.30 · «السر في مرحلة اسمها نوم حركة العين السريعة»
const LABHEAD: [number, number, number] = [vHead.x, vHead.y - 20, 2.2];
export const S14: React.FC<{t: number}> = ({t}) => {
  const [hx, hy] = toScr(LABHEAD, vHead.x, vHead.y);
  const P = {at: T.portal14, dur: 0.8, x: hx, y: hy, r: vHead.r * LABHEAD[2]};
  const inPortal = t < T.portal14 + 0.8;
  return (
    <g>
      {inPortal && <g transform={portalT(t, P)}><g transform={camT(...LABHEAD)}><LabNight t={t} /></g></g>}
      <HeadPortal t={t} id="c10portal14" {...P} rim={CYAN}>
        <S14World t={t} />
      </HeadPortal>
    </g>
  );
};

/** the code-drawn REM washer (front-loader): local unit = h/1000; door centre (0, 120) */
const doorGeo = (x: number, y: number, h: number) => ({cx: x, cy: y + 0.12 * h, R: 0.3 * h, r: 0.232 * h});
const WasherBody: React.FC<{t: number; x: number; y: number; h: number; bar?: number; barRed?: number; crack?: number; o?: number}> = ({t, x, y, h, bar = 0, barRed = 0, crack = 0, o = 1}) => {
  const u = h / 1000;
  const sweep = ((t * 0.3) % 1.6) - 0.3;
  return (
    <g transform={`translate(${x} ${y}) scale(${u})`} opacity={o}>
      <defs>
        <linearGradient id="c10wbody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#C9D5EC" /></linearGradient>
        <linearGradient id="c10wsweep" x1="0" y1="0" x2="1" y2="0" gradientTransform="rotate(25 .5 .5)">
          <stop offset={Math.max(0, sweep - 0.1)} stopColor="#FFFFFF" stopOpacity={0} />
          <stop offset={Math.min(1, Math.max(0, sweep))} stopColor="#FFFFFF" stopOpacity={0.5} />
          <stop offset={Math.min(1, Math.max(0, sweep + 0.1))} stopColor="#FFFFFF" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={-470} y={-560} width={940} height={1120} rx={90} fill="#5AD0FF" opacity={0.35} filter="blur(40px)" />
      {[-300, 300].map((fx) => <rect key={fx} x={fx - 50} y={480} width={100} height={46} rx={14} fill="#3A3F58" stroke={OUT} strokeWidth={12} />)}
      <rect x={-410} y={-500} width={820} height={1000} rx={60} fill="url(#c10wbody)" stroke={OUT} strokeWidth={16} />
      <path d="M330 -480 Q400 -480 400 -420 V420 Q400 480 340 486 L330 486 Z" fill="#9FB0D0" opacity={0.5} />
      <path d="M-410 -300 H410" stroke={OUT} strokeWidth={10} />
      <rect x={-380} y={-470} width={760} height={150} rx={30} fill="#E8EEF8" opacity={0.6} />
      <circle cx={-260} cy={-400} r={62} fill="#D8DEEA" stroke={OUT} strokeWidth={12} />
      <circle cx={-260} cy={-400} r={40} fill="#F4F7FC" />
      <path d={`M-260 -400 L${-260 + 34 * Math.sin(t * 0.8)} ${-400 - 34 * Math.cos(t * 0.8)}`} stroke={OUT} strokeWidth={10} strokeLinecap="round" />
      {[-110, -40].map((bx) => <circle key={bx} cx={bx} cy={-400} r={22} fill="#B8C4DA" stroke={OUT} strokeWidth={8} />)}
      <rect x={20} y={-450} width={320} height={100} rx={18} fill="#0E1430" stroke={OUT} strokeWidth={10} />
      <rect x={40} y={-418} width={280} height={36} rx={10} fill="#1E2A50" />
      {bar > 0 && <rect x={40} y={-418} width={280 * bar} height={36} rx={10} fill={barRed > 0.5 ? RED2 : CYAN} />}
      {bar > 0 && <rect x={40} y={-418} width={280 * bar} height={36} rx={10} fill={barRed > 0.5 ? RED : CYAN} opacity={0.5} filter="blur(8px)" />}
      {crack > 0 && <path d="M190 -432 L172 -404 L198 -394 L176 -366" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinejoin="round" opacity={crack} />}
      <rect x={-410} y={-500} width={820} height={1000} rx={60} fill="url(#c10wsweep)" opacity={0.6} />
    </g>
  );
};
const Drum: React.FC<{t: number; id: string; cx: number; cy: number; r: number; spin: number; heat?: number; drain?: number; children?: React.ReactNode}> = ({t, id, cx, cy, r, spin, heat = 0, drain = 0, children}) => {
  const cid = `c10drum-${id}`;
  const slosh = Math.sin(t * 2.2) * 6;
  return (
    <g>
      <clipPath id={cid}><circle cx={cx} cy={cy} r={r} /></clipPath>
      <g clipPath={`url(#${cid})`}>
        <rect x={cx - r} y={cy - r} width={r * 2} height={r * 2} fill="#1A2444" />
        <g transform={`rotate(${spin} ${cx} ${cy})`}>
          {Array.from({length: 22}, (_, i) => {
            const a = (i / 18) * Math.PI * 2;
            return <circle key={i} cx={cx + Math.cos(a) * r * 0.82} cy={cy + Math.sin(a) * r * 0.82} r={r * 0.04} fill="#0C1430" />;
          })}
          {[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a} ${cx} ${cy})`} d={`M${cx - r * 0.12} ${cy - r} L${cx} ${cy - r * 0.72} L${cx + r * 0.12} ${cy - r} Z`} fill="#3A4670" />)}
        </g>
        <g transform={`rotate(${slosh} ${cx} ${cy})`}>
          <path d={`M${cx - r * 1.2} ${cy + r * 0.05} Q${cx - r * 0.6} ${cy - r * 0.12 + Math.sin(t * 4) * r * 0.05} ${cx} ${cy + r * 0.05} T${cx + r * 1.2} ${cy + r * 0.05} V${cy + r * 1.2} H${cx - r * 1.2} Z`} fill="#2F7BFF" opacity={0.85} />
          <path d={`M${cx - r * 1.2} ${cy + r * 0.05} Q${cx - r * 0.6} ${cy - r * 0.12 + Math.sin(t * 4) * r * 0.05} ${cx} ${cy + r * 0.05} T${cx + r * 1.2} ${cy + r * 0.05}`} fill="none" stroke="#BFE6FF" strokeWidth={r * 0.04} opacity={0.8} />
        </g>
        <g transform={`rotate(${spin * 1.4} ${cx} ${cy})`}>
          {[0, 1, 2].map((i) => (
            <path key={i} transform={`rotate(${i * 120} ${cx} ${cy})`} d={`M${cx + r * 0.78} ${cy} A${r * 0.78} ${r * 0.78} 0 0 1 ${cx} ${cy + r * 0.78}`} fill="none" stroke="#DFF4FF" strokeWidth={r * 0.05} strokeLinecap="round" opacity={0.55} />
          ))}
          {heat > 0 && [0, 1, 2].map((i) => {
            const k = 0.25 + 0.6 * (1 - drain);
            return <path key={`h${i}`} transform={`rotate(${i * 120 + 40} ${cx} ${cy})`} d={`M${cx + r * 0.85 * k} ${cy} Q${cx + r * 0.6 * k} ${cy + r * 0.7 * k} ${cx} ${cy + r * 0.5 * k} Q${cx - r * 0.25 * k} ${cy + r * 0.3 * k} ${cx - r * 0.05} ${cy}`} fill="none" stroke={RED} strokeWidth={r * 0.09} strokeLinecap="round" opacity={0.85 * heat} />;
          })}
        </g>
        {heat > 0 && <rect x={cx - r} y={cy - r} width={r * 2} height={r * 2} fill={RED} opacity={0.22 * heat} />}
        {children}
        {drain > 0 && <circle cx={cx} cy={cy} r={r * 0.14} fill={RED} opacity={0.7 * heat} filter="blur(6px)" />}
        {drain > 0 && <circle cx={cx} cy={cy} r={r * 0.1} fill="#0C1430" stroke={CYAN} strokeWidth={r * 0.025} opacity={Math.min(1, drain * 3)} />}
      </g>
    </g>
  );
};
const WasherDoor: React.FC<{cx: number; cy: number; R: number; r: number; open?: number; glow?: string}> = ({cx, cy, R, r, open = 0, glow = CYAN}) => {
  const a = open * 1.35;
  const hx = cx - R;
  const sx = Math.cos(a);
  return (
    <g transform={`translate(${hx} 0) scale(${sx} 1) translate(${-hx} 0)`}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#5E6A88" strokeWidth={(R - r) * 1.02} />
      <circle cx={cx} cy={cy} r={(R + r) / 2} fill="none" stroke="#C8D2E6" strokeWidth={(R - r) * 0.7} />
      <circle cx={cx} cy={cy} r={(R + r) / 2 - (R - r) * 0.12} fill="none" stroke="#FFFFFF" strokeWidth={(R - r) * 0.18} opacity={0.6} />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={OUT} strokeWidth={Math.max(6, R * 0.05)} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={OUT} strokeWidth={Math.max(5, R * 0.04)} />
      <circle cx={cx} cy={cy} r={r} fill={glow} opacity={0.1} />
      <path d={`M${cx - r * 0.7} ${cy - r * 0.35} A${r * 0.78} ${r * 0.78} 0 0 1 ${cx - r * 0.2} ${cy - r * 0.74}`} fill="none" stroke="#FFFFFF" strokeWidth={r * 0.08} strokeLinecap="round" opacity={0.55} />
      <rect x={cx + R * 0.86} y={cy - R * 0.22} width={R * 0.2} height={R * 0.44} rx={R * 0.08} fill="#AEB8CE" stroke={OUT} strokeWidth={Math.max(4, R * 0.03)} />
    </g>
  );
};
const spinAt = (t: number, a: number, b: number, up = 0.5, down = 0.4, w = 420) => {
  let ang = 0;
  const steps = 120, t1 = Math.min(t, b + down);
  if (t1 <= a) return 0;
  const dt = (t1 - a) / steps;
  for (let i = 0; i < steps; i++) {
    const tt = a + (i + 0.5) * dt;
    const k = clamp01((tt - a) / up) * (1 - clamp01((tt - b) / down));
    ang += w * k * dt;
  }
  return ang;
};
/** the chain from the card's corner to its flame */
const Chain: React.FC<{cx: number; cy: number; cw: number}> = ({cx, cy, cw}) => {
  const ch = cw * 0.68;
  const pts = Array.from({length: 7}, (_, i) => {
    const u = i / 6;
    return [lerp(cx - cw * 0.42, cx + cw * 0.3, u), lerp(cy + ch * 0.4, cy - ch / 2 + 4, u) + Math.sin(u * Math.PI) * 14] as [number, number];
  });
  return (
    <g>
      {pts.map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={cw * 0.05} ry={cw * 0.03} transform={`rotate(${i % 2 ? 60 : -30} ${x} ${y})`} fill="none" stroke={OUT} strokeWidth={cw * 0.03} />)}
      {pts.map(([x, y], i) => <ellipse key={`r${i}`} cx={x} cy={y} rx={cw * 0.05} ry={cw * 0.03} transform={`rotate(${i % 2 ? 60 : -30} ${x} ${y})`} fill="none" stroke="#D8DEEA" strokeWidth={cw * 0.014} />)}
    </g>
  );
};

// the chemical: a tiny red node → a red tube with a valve → into the drum
const NODE = {x: 470, y: 270};
const Chem: React.FC<{t: number; tx: number; ty: number; o: number}> = ({t, tx, ty, o}) => {
  if (o <= 0.01) return null;
  const nq = pop(t, T.part);
  const tubeK = ramp(t, T.part + 0.15, 0.5, ease.out);
  const shut = ramp(t, T.stop, 0.3, ease.out);
  const grey = ramp(t, T.nora + 0.4, 0.4);
  const col = grey > 0 ? `#${[0xFF, 0x4A, 0x5E].map((c, i) => Math.round(lerp(c, [0x6A, 0x6E, 0x86][i], grey)).toString(16).padStart(2, '0')).join('')}` : RED;
  const V = {x: 760, y: 270};
  const d = `M${NODE.x} ${NODE.y} H${V.x} Q${tx - 40} ${NODE.y} ${tx} ${ty}`;
  const len = 900;
  return (
    <g opacity={o}>
      {tubeK > 0 && (
        <g>
          <path d={d} fill="none" stroke={col} strokeWidth={40} opacity={0.3 * (1 - grey)} filter="blur(10px)" strokeDasharray={`${len * tubeK} ${len}`} />
          <path d={d} fill="none" stroke={OUT} strokeWidth={30} strokeLinecap="round" strokeDasharray={`${len * tubeK} ${len}`} />
          <path d={d} fill="none" stroke={col} strokeWidth={16} strokeLinecap="round" strokeDasharray={`${len * tubeK} ${len}`} />
          {tubeK >= 1 && Array.from({length: 4}, (_, i) => {
            const u = ((t * 0.9 + i / 4) % 1);
            if (shut > 0.5 && (u >= 0.35 || t - T.stop > 0.6)) return null;
            const p0: [number, number] = u < 0.35 ? [lerp(NODE.x, V.x, u / 0.35), NODE.y] : [lerp(V.x, tx, (u - 0.35) / 0.65), lerp(NODE.y, ty, ((u - 0.35) / 0.65) ** 2)];
            return <circle key={i} cx={p0[0]} cy={p0[1]} r={11} fill="#FFD0D8" opacity={1 - grey} />;
          })}
          <g transform={`translate(${V.x} ${V.y}) rotate(${shut * 90})`}>
            <circle r={48} fill="#3A3F58" stroke={OUT} strokeWidth={8} />
            <path d="M-36 0 H36 M0 -36 V36" stroke="#C8D2E6" strokeWidth={11} strokeLinecap="round" />
            <circle r={13} fill={GOLD} stroke={OUT} strokeWidth={5} />
          </g>
        </g>
      )}
      {nq.o > 0 && (
        <g transform={`translate(${NODE.x} ${NODE.y}) scale(${nq.s})`} opacity={nq.o}>
          <circle r={84} fill={col} opacity={0.4 + 0.15 * Math.sin(t * 6)} filter="blur(18px)" />
          <circle r={44} fill={col} stroke={OUT} strokeWidth={8} />
          <circle cx={-12} cy={-12} r={10} fill="#FFFFFF" opacity={0.6} />
        </g>
      )}
      <NPill text="النورأدرينالين" x={V.x - 130} y={V.y + 120} size={52} kind="white" id="c10nora" p={(t - T.nora) / 0.3} />
    </g>
  );
};
const W15 = {x: 1080, y: 600, h: 560};
// S15 · 628.20 · «في هالمرحلة، جزء صغير في مخك يوقف إفراز مادة اسمها النورأدرينالين»
export const S15: React.FC<{t: number}> = ({t}) => {
  const rise = ramp(t, T.s15 + 0.1, 0.6, ease.out);
  const y = W15.y + (1 - rise) * 260;
  const D = doorGeo(W15.x, y, W15.h);
  const cardK = ramp(t, T.cardIn, 0.3, ease.out);
  const [kx, ky] = move(t, T.cardIn, [1640, 180], [D.cx, D.cy], 0.3, ease.out);
  const cw = lerp(200, D.r * 1.45, cardK);
  const arrived = t >= T.cardIn + 0.3;
  sfx('sparkle', 'c10-washer', t, T.s15 + 0.15, W15.x, 0.1);
  const card = t >= T.cardIn ? (
    <g>
      <MemCard t={t} id="c10card15" kind="class" x={kx} y={ky} w={cw} rot={-10 + 10 * cardK} heat={1} />
      <Flame t={t} x={kx + cw * 0.3} y={ky - cw * 0.34 + 8} s={cw / 300} seed={3} />
      <Chain cx={kx} cy={ky} cw={cw} />
    </g>
  ) : null;
  return (
    <g>
      <MindBlue t={t} />
      <Hypno t={t} />
      <g opacity={clamp01((t - T.s15 - 0.05) / 0.2)}>
        <ellipse cx={W15.x} cy={W15.y + W15.h / 2 + 20} rx={420} ry={70} fill={CYAN} opacity={0.3} filter="blur(20px)" />
        <path d={`M${W15.x - 440} ${W15.y + W15.h / 2 + 20} H${W15.x + 440}`} stroke="#E8FFFF" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
        <WasherBody t={t} x={W15.x} y={y} h={W15.h} />
        <Drum t={t} id="d15" cx={D.cx} cy={D.cy} r={D.r} spin={t * 30} heat={arrived ? 0.4 : 0}>{arrived && card}</Drum>
        <WasherDoor cx={D.cx} cy={D.cy} R={D.R} r={D.r} glow={arrived ? RED : CYAN} />
        {!arrived && card}
      </g>
      <Chem t={t} tx={W15.x - W15.h * 0.3} ty={W15.y - W15.h * 0.5 + 10} o={1} />
    </g>
  );
};

// ─────────────────────────────── S16 ★ THE WASH · 633.40 · «يفك الارتباط بين الذكرى والشعور… الذكرى تبقى، بس الحرقة تروح»
const W16 = {x: 760, y: 520, h: 820};
const OUT16 = {x: 1400, y: 420};
export const S16: React.FC<{t: number}> = ({t}) => {
  const push = 1 + 0.1 * ramp(t, T.s16, 3.2) - 0.07 * ramp(t, T.open, 0.7);
  const D = doorGeo(W16.x, W16.y, W16.h);
  const open = ramp(t, T.open, 0.35, ease.out);
  const spin = spinAt(t, T.snap, T.open - 0.25, 0.45, 0.35, 480);
  const heat = 1 - ramp(t, T.bleed, 0.9);
  const drain = clamp01((t - T.bleed) / 0.3) * (1 - clamp01((t - T.open + 0.1) / 0.3));
  const outK = ramp(t, T.open + 0.08, 0.7);
  const inside = t < T.open + 0.08;
  const cw0 = D.r * 1.45;
  const cardRot = inside ? spin * 0.5 + Math.sin(t * 2) * 3 : -4 * outK + Math.sin(t * 1.6) * 2 * outK;
  const orb = inside && t > T.snap ? D.r * 0.12 * clamp01((t - T.snap) / 0.4) : 0;
  const [ox, oy] = move(t, T.open + 0.08, [D.cx, D.cy], [OUT16.x, OUT16.y], 0.7);
  const cx = inside ? D.cx + Math.cos(spin * 0.017) * orb : ox;
  const cy = inside ? D.cy + Math.sin(spin * 0.017) * orb : oy - Math.sin(Math.PI * outK) * 40;
  const cw = inside ? cw0 : lerp(cw0, 540, outK);
  const blue = clamp01(1 - heat) * (inside ? 0.6 : 1);
  const flameS = t < T.snap ? 1 : t < T.open ? 0.3 + 0.6 * heat : t < T.ember ? 0.25 : 0;
  const chained = t < T.snap;
  const snapU = clamp01((t - T.snap) / 0.55);
  const emU = clamp01((t - T.ember) / 0.9);
  const ch = cw * 0.68;
  const emX = cx + cw * 0.3, emY = cy - ch / 2 + 8;
  sfx('swish', 'c10-door-open', t, T.open, D.cx, 0.15);
  const card = (
    <g>
      <MemCard t={t} id="c10wash" kind="class" x={cx} y={cy} w={cw} rot={cardRot} heat={heat} blue={blue} />
      <g transform={`rotate(${cardRot} ${cx} ${cy})`}>
        <Flame t={t} x={cx + cw * 0.3} y={cy - ch / 2 + 8} s={(cw / 300) * flameS} seed={3} />
        {chained && <Chain cx={cx} cy={cy} cw={cw} />}
      </g>
    </g>
  );
  return (
    <g>
      <MindBlue t={t} />
      <g transform={`translate(${D.cx} ${D.cy}) scale(${push}) translate(${-D.cx} ${-D.cy})`}>
        <WasherBody t={t} x={W16.x} y={W16.y} h={W16.h} bar={t > T.snap ? clamp01((t - T.snap) / 2.6) : 0} />
        <Drum t={t} id="d16" cx={D.cx} cy={D.cy} r={D.r} spin={spin} heat={heat} drain={drain}>
          {inside && card}
          {/* the red spirals down the drain */}
          {drain > 0 && Array.from({length: 5}, (_, i) => {
            const u = ((t - T.bleed) * 0.8 + i / 5) % 1;
            const a = u * Math.PI * 3 + i;
            const rr = D.r * 0.8 * (1 - u);
            return <circle key={i} cx={D.cx + Math.cos(a) * rr} cy={D.cy + Math.sin(a) * rr} r={D.r * 0.06 * (1 - u * 0.6)} fill={RED} opacity={0.85 * heat} />;
          })}
        </Drum>
        {snapU > 0 && snapU < 1 && Array.from({length: 8}, (_, i) => {
          const a = rand(i * 5 + 1) * Math.PI * 2, d = 40 + rand(i * 3) * 220;
          const lx = D.cx + Math.cos(a) * d * ease.out(snapU), ly = D.cy + Math.sin(a) * d * ease.out(snapU) + 80 * snapU * snapU;
          return <ellipse key={i} cx={lx} cy={ly} rx={16} ry={10} transform={`rotate(${snapU * 400 + i * 50} ${lx} ${ly})`} fill="none" stroke="#D8DEEA" strokeWidth={7} opacity={1 - snapU} />;
        })}
        {snapU > 0 && snapU < 0.4 && <circle cx={D.cx} cy={D.cy} r={30 + 220 * snapU} fill="#FFFFFF" opacity={0.6 * (1 - snapU / 0.4)} filter="blur(10px)" />}
        <WasherDoor cx={D.cx} cy={D.cy} R={D.R} r={D.r} open={open} glow={heat > 0.5 ? RED : CYAN} />
      </g>
      {!inside && (
        <g>
          <circle cx={cx} cy={cy} r={320} fill={BLUE} opacity={0.25 * outK} filter="blur(50px)" />
          {card}
          {outK > 0.3 && Array.from({length: 7}, (_, i) => {
            const a = (i / 7) * Math.PI * 2 + t * 0.6;
            const tw = Math.max(0, Math.sin(t * 3 + i * 1.7));
            return <Sparkle key={i} x={cx + Math.cos(a) * 310} y={cy + Math.sin(a) * 220} r={10 + 14 * tw} o={tw * clamp01((outK - 0.3) / 0.3)} color="#DFF4FF" />;
          })}
          {emU > 0 && emU < 1 && (
            <g>
              <circle cx={emX} cy={emY + 70 * ease.in(clamp01(emU / 0.35))} r={14 * (1 - clamp01((emU - 0.35) / 0.1))} fill={RED} />
              {emU > 0.35 && [0, 1, 2].map((i) => {
                const s = clamp01((emU - 0.35 - i * 0.08) / 0.55);
                return s > 0 ? <circle key={i} cx={emX + (i - 1) * 30} cy={emY + 60 - s * 100 - i * 14} r={22 + s * 44} fill="#E8F2FF" opacity={0.55 * (1 - s)} /> : null;
              })}
            </g>
          )}
        </g>
      )}
      <RevealRing t={t} at={T.open + 0.12} x={OUT16.x} y={OUT16.y} r={340} color="#BFE6FF" boom={false} />
      <NPill text="الذكرى تبقى" x={OUT16.x} y={OUT16.y + 260} size={56} kind="white" id="c10stays" p={(t - T.open - 0.3) / 0.3} />
      <Flash t={t} at={T.snap} strength={0.15} />
    </g>
  );
};

// ─────────────────────────────── S17 · 638.75 · «أما اللي نومهم متقطع… ما تكتمل… يظل يعيد نفسه»
const W17 = {x: 1000, y: 520, h: 660};
const OUT17 = {x: 1560, y: 470};
const WashS17: React.FC<{t: number}> = ({t}) => {
  const k = ramp(t, T.s17 - 0.05, 0.6);
  const wx = lerp(W16.x, W17.x, k), wy = lerp(W16.y, W17.y, k), wh = lerp(W16.h, W17.h, k);
  const jud = t >= T.ring ? Math.sin((t - T.ring) * 60) * 10 * Math.exp(-(t - T.ring) * 4) : 0;
  const D = doorGeo(wx + jud, wy, wh);
  const spin = spinAt(t, T.s17 + 0.55, T.ring, 0.3, 0.25, 520);
  const bar = t < T.s17 + 0.55 ? 0 : Math.min(0.45, (Math.min(t, T.ring) - (T.s17 + 0.55)) * 0.5);
  const crack = clamp01((t - T.ring - 0.25) / 0.15);
  const open = Math.max(ramp(t, T.s17, 0.15) * (1 - ramp(t, T.s17 + 0.4, 0.15, ease.in)), ramp(t, T.out, 0.2, ease.out));
  const inK = ramp(t, T.s17 + 0.05, 0.4, ease.out);
  const outK = ramp(t, T.out + 0.05, 0.5);
  const inside = t < T.out + 0.05;
  const loopU = t >= T.loop ? (t - T.loop) / 0.95 : 0;
  const LC = {x: (D.cx + OUT17.x) / 2, y: (D.cy + OUT17.y) / 2 - 30, rx: (OUT17.x - D.cx) / 2 + 40, ry: 210};
  const trackK = ramp(t, T.loop - 0.1, 0.35, ease.out);
  let cx: number, cy: number, cw: number;
  if (inside) {
    [cx, cy] = move(t, T.s17 + 0.05, [1700, 160], [D.cx, D.cy], 0.4, ease.out); cw = lerp(150, D.r * 1.3, inK);
  } else if (loopU <= 0) {
    const [mx, my] = move(t, T.out + 0.05, [D.cx, D.cy], [OUT17.x, OUT17.y], 0.5);
    cx = mx; cy = my - Math.sin(Math.PI * outK) * 50; cw = lerp(D.r * 1.3, 320, outK);
  } else {
    const a = -Math.atan2(OUT17.y - LC.y, (OUT17.x - LC.x)) + ease.inOut(Math.min(1, loopU)) * Math.PI * 2 + Math.max(0, loopU - 1) * Math.PI * 2;
    cx = LC.x + Math.cos(a) * LC.rx; cy = LC.y - Math.sin(a) * LC.ry;
    const nearDoor = Math.max(0, -Math.cos(a));
    cw = lerp(320, D.r * 1.1, nearDoor);
  }
  const cardRot = inside ? spin * 0.5 : Math.sin(t * 7) * 6;
  const cq = pop(t, T.ring);
  const ringing = t >= T.ring && t < T.ring + 1.4;
  sfx('thump', 'c10-crack', t, T.ring + 0.25, D.cx, 0.02);
  const card = <MemCard t={t} id="c10wash17" kind="shop" x={cx} y={cy} w={cw} rot={cardRot} heat={1} flame={1} />;
  return (
    <g>
      <MindBlue t={t} />
      {t >= T.ring && <rect x={-20} y={-20} width={1960} height={1120} fill={RED2} opacity={0.12 * Math.max(0, Math.sin((t - T.ring) * 12)) * clamp01(1.6 - (t - T.ring))} />}
      {trackK > 0 && (
        <g opacity={trackK}>
          <ellipse cx={LC.x} cy={LC.y} rx={LC.rx} ry={LC.ry} fill="none" stroke={RED} strokeWidth={34} opacity={0.3} filter="blur(10px)" />
          <ellipse cx={LC.x} cy={LC.y} rx={LC.rx} ry={LC.ry} fill="none" stroke={RED} strokeWidth={12} strokeDasharray="34 22" strokeDashoffset={-t * 160} />
          <Loop x={LC.x} y={LC.y - LC.ry} r={60} rot={t * 200} c="#FFFFFF" glow={RED} />
        </g>
      )}
      <WasherBody t={t} x={wx + jud} y={wy} h={wh} bar={bar} barRed={t >= T.ring ? 1 : 0} crack={crack} />
      <Drum t={t} id="d17" cx={D.cx} cy={D.cy} r={D.r} spin={spin} heat={0.25}>
        {inside && inK >= 1 && card}
      </Drum>
      <WasherDoor cx={D.cx} cy={D.cy} R={D.R} r={D.r} open={open} glow={RED} />
      {(!inside || inK < 1) && card}
      {cq.o > 0 && (
        <g transform={`translate(330 300) scale(${cq.s}) rotate(${ringing ? Math.sin(t * 70) * 9 : 0})`} opacity={cq.o * fadeOut(t, T.loop - 0.2, 0.3)}>
          <circle r={130} fill={RED} opacity={0.3} filter="blur(26px)" />
          <ArtIcon name="alarm-clock" s={230} />
          {ringing && [0, 1].map((i) => (
            <g key={i}>
              <path d={`M${-140 - i * 30} -90 Q${-170 - i * 30} -20 ${-140 - i * 30} 50`} fill="none" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 30 + i)} />
              <path d={`M${140 + i * 30} -90 Q${170 + i * 30} -20 ${140 + i * 30} 50`} fill="none" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 30 + i)} />
            </g>
          ))}
        </g>
      )}
    </g>
  );
};
export const S17: React.FC<{t: number}> = ({t}) => <WashS17 t={t} />;

// ─────────────────────────────── S18 · 644.25 · reverse portal → «يعني النوم مو بس راحة. النوم حرفياً غسالة للمشاعر»
const bedCam18 = (t: number) => camKeys(t, [[T.s18, HEAD.x, HEAD.y - 40, 1.7], [T.w1 - 0.05, HEAD.x - 20, HEAD.y - 50, 1.72], [T.w1 + 0.9, 720, 680, 1.18]]);
const P18 = (() => {
  const c: [number, number, number] = [HEAD.x, HEAD.y - 40, 1.7];
  const [x, y] = toScr(c, HEAD.x, HEAD.y);
  return {at: T.s18, dur: 0.8, x, y, r: HEAD.r * 1.7, reverse: true};
})();
export const S18: React.FC<{t: number}> = ({t}) => {
  const cam = bedCam18(t);
  const inPortal = t < T.s18 + 0.8;
  const winO = clamp01((t - T.w1) / 0.3);
  const bright = ramp(t, T.w2, 0.4);
  const r = HEAD.r;
  const D = {cx: HEAD.x, cy: HEAD.y, r: r * 0.78};
  const [hx, hy] = toScr(cam, HEAD.x, HEAD.y);
  const asideK = ramp(t, T.aside, 0.45);
  const [px, py] = move(t, T.aside, [hx, hy - 230], [1660, 330], 0.45);
  return (
    <g>
      <g transform={inPortal ? portalT(t, P18) : undefined}>
        <g transform={camT(...cam)}>
          <BedroomSet t={t} id="s18" />
          <ellipse cx={LIE.x + 40} cy={LIE.y - 190} rx={380} ry={130} fill={BLUE} opacity={0.2 + 0.08 * Math.sin(t * 2)} filter="blur(30px)" />
          <YouPerson t={t} id="c10lie18" x={LIE.x} y={LIE.y} s={LIE.s} lie flip rim={BLUE} />
          {winO > 0 && (
            <g opacity={winO}>
              <circle cx={HEAD.x} cy={HEAD.y} r={r * (1.8 + 0.5 * bright)} fill={CYAN} opacity={0.25 + 0.3 * bright} filter="blur(24px)" />
              <Drum t={t} id="d18" cx={D.cx} cy={D.cy} r={D.r} spin={t * 160} />
              <circle cx={HEAD.x} cy={HEAD.y} r={r * 0.89} fill="none" stroke="#C8D2E6" strokeWidth={r * 0.2} />
              <circle cx={HEAD.x} cy={HEAD.y} r={r} fill="none" stroke={OUT} strokeWidth={6} />
              <circle cx={HEAD.x} cy={HEAD.y} r={D.r} fill="none" stroke={OUT} strokeWidth={5} />
              <path d={`M${HEAD.x - D.r * 0.6} ${HEAD.y - D.r * 0.3} A${D.r * 0.7} ${D.r * 0.7} 0 0 1 ${HEAD.x - D.r * 0.15} ${HEAD.y - D.r * 0.66}`} fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
            </g>
          )}
          {bright > 0 && Array.from({length: 7}, (_, i) => {
            const u = ((t - T.w2) * 0.6 + i / 7) % 1;
            return <circle key={i} cx={HEAD.x + Math.sin(u * 6 + i * 2) * 50 + (i - 3) * 16} cy={HEAD.y - r - u * 330} r={10 + rand(i) * 14} fill="none" stroke={ICE} strokeWidth={5} opacity={Math.sin(Math.PI * u) * bright} />;
          })}
        </g>
      </g>
      {inPortal && (
        <HeadPortal t={t} id="c10portal18" {...P18} rim={CYAN}>
          <WashS17 t={t} />
        </HeadPortal>
      )}
      <g opacity={lerp(1, 0.7, asideK) * fadeOut(t, T.w2 - 0.2, 0.3)}>
        <NPill text="راحة" x={px} y={py} size={56} kind={asideK > 0.5 ? 'grey' : 'white'} id="c10rest" p={(t - T.rest) / 0.3} />
      </g>
      <Centered t={t} id="c10wash18" y={170} size={130} cx={1060} words={[{w: 'النوم', at: T.w1}, {w: 'غسالة', at: T.w2, tone: 'gold'}, {w: 'للمشاعر', at: T.w3}]} />
    </g>
  );
};

// ─────────────────────────────── S19 · 648.30 · THE JOKE: the red card buzzes like a mosquito, he swats
export const S19: React.FC<{t: number}> = ({t}) => {
  const cam = camKeys(t, [[T.s19, HEAD.x - 60, HEAD.y - 100, 1.4], [T.s20, HEAD.x - 70, HEAD.y - 110, 1.46]]);
  // the card's buzzing flight: a jittery figure-eight over him; dodges the swat; dives on «يطاردك»
  const dodge = ramp(t, T.swat + 0.1, 0.25, ease.out) * (1 - ramp(t, T.swat + 0.8, 0.5));
  const dive = ramp(t, T.chase, 0.25, ease.in);
  const bx = HEAD.x - 60 + Math.sin(t * 3.1) * 150 + Math.sin(t * 23) * 8 - 220 * dodge;
  const by = HEAD.y - 210 + Math.sin(t * 6.2) * 40 + Math.cos(t * 29) * 6 - 80 * dodge;
  const [cx, cy] = [lerp(bx, HEAD.x + 10, dive), lerp(by, HEAD.y - 60, dive)];
  // the swat: an arm out of the blanket sweeps up and across
  const sw = t < T.swat ? 0 : t < T.swat + 0.25 ? ease.out((t - T.swat) / 0.25) : t < T.swat + 0.5 ? 1 - ease.inOut((t - T.swat - 0.25) / 0.25) * 0.4 : t < T.swat + 0.7 ? 0.6 + 0.4 * ease.out((t - T.swat - 0.5) / 0.2) : 1 - ease.inOut(clamp01((t - T.swat - 0.7) / 0.4));
  const armA = lerp(150, 250, sw) * Math.PI / 180;
  const sh = {x: HEAD.x - 120, y: HEAD.y + 40};
  const L = 190;
  const hx = sh.x + Math.cos(armA) * L * -1, hy = sh.y - Math.sin(armA) * L * -1;
  return (
    <g>
      <g transform={camT(...cam)}>
        <BedroomSet t={t} id="s19" />
        <rect x={-600} y={-400} width={3120} height={1880} fill="#05030F" opacity={0.2} />
        <YouPerson t={t} id="c10lie19" x={LIE.x} y={LIE.y} s={LIE.s} lie flip />
        {sw > 0.02 && (
          <g>
            <path d={`M${sh.x} ${sh.y} L${hx} ${hy}`} stroke={OUT} strokeWidth={46} strokeLinecap="round" />
            <path d={`M${sh.x} ${sh.y} L${hx} ${hy}`} stroke="#1B7F8C" strokeWidth={32} strokeLinecap="round" />
            <circle cx={hx} cy={hy} r={26} fill="#16121F" stroke={GOLD} strokeWidth={6} />
            {sw > 0.5 && <path d={`M${hx + 40} ${hy - 30} q30 -20 60 0 M${hx + 40} ${hy} q36 -10 70 10`} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.7} />}
          </g>
        )}
        <g transform={`translate(${cx} ${cy}) rotate(${Math.sin(t * 31) * 8})`}>
          {[-1, 1].map((s) => <ellipse key={s} cx={s * 70} cy={-50} rx={50} ry={20} transform={`rotate(${s * (30 + Math.sin(t * 90) * 25)} ${s * 70} -50)`} fill="#DFF4FF" opacity={0.55} stroke="#FFFFFF" strokeWidth={3} />)}
          <MemCard t={t} id="c10mosq" kind="class" x={0} y={0} w={230} heat={1} flame={0.8} />
          {[0, 1, 2].map((i) => <path key={i} d={`M${-120 - i * 20} ${-20 + i * 20} l-30 ${Math.sin(t * 40 + i) * 8}`} stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.5} />)}
        </g>
      </g>
      <NPill text="الحل العلمي" x={560} y={170} size={56} kind="gold" id="c10sol" p={(t - T.swat) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── S20 · 650.50 · back to the board: the moon snaps into socket 9 ON the card
export const S20: React.FC<{t: number}> = ({t}) => {
  const P = {...BOARD, t, id: 'c10b20'} as BrainBoardProps;
  const [sx, sy] = socketXY(9, P);
  const q = pop(t, T.boardCard - 0.05);
  const [fx, fy] = move(t, T.boardCard - 0.05, [sx + 420, sy + 260], [sx + 10, sy + 6], 0.45, ease.out);
  const flat = ramp(t, T.snap9, 0.15, ease.out);
  const calm = ramp(t, T.snap9 + 0.05, 0.3);
  const away = ramp(t, T.snap9 + 0.35, 0.3, ease.in);
  const buzz = t < T.snap9 ? Math.sin(t * 40) * 6 : 0;
  return (
    <g transform={brainCamT(t, P)}>
      <NightSky t={t} id="c10b20-sky" />
      <GridFloor id="c10b20-floor" t={t} wide />
      {q.o > 0 && away < 1 && (
        <g transform={`translate(${fx + buzz} ${fy + flat * 30}) scale(${q.s * (1 - 0.4 * away)} ${q.s * lerp(1, 0.35, flat) * (1 - 0.4 * away)})`} opacity={q.o * (1 - away)}>
          <MemCard t={t} id="c10b20card" kind="class" x={0} y={0} w={170} rot={-8 + buzz} heat={1 - calm} blue={calm} flame={1 - calm} />
        </g>
      )}
      <BrainBoard {...P} />
    </g>
  );
};
