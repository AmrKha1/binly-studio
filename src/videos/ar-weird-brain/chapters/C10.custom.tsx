// Custom shots for C10 «الإحراج الليلي» (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning
// the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// Palette: navy night + RED shame → clean BLUE water. Funny first (2 AM cinema, karaoke lab), then ONE machine (the REM washer).
// Continuous pieces: Cinema (S3 → S4) · Road (S6 → S7) · Hypno (S11 → S12) · the code-drawn washer (S12 → S13 → S14 → S15).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, lerp, phaseOf, popRef, rand} from '../../../kit/anim';
import {GlowText, GridFloor, NPill, NightSky, RevealRing, Sparkle, WordPop, textWidth} from '../../../kit/night';
import type {PopWord} from '../../../kit/night';
import {Bubble, Flash, HeroObject, Mark} from '../../../kit/night-fx';
import {Flag, HoloRing, ScienceWorld, StoryPerson} from '../../../kit/night-worlds';
import {CalendarCard} from '../../../kit/night-data';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {move} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {ArtIcon, BoardStage, BrainBoard, HeadPortal, MindWorld, YouPerson, brainCamT, portalT, socketXY} from '../shared';
import type {BrainBoardProps} from '../shared';
import {OUT} from '../shared/util';
import boardJson from '../../../../videos/ar-weird-brain/board.json';

const BOARD = boardJson as unknown as Omit<BrainBoardProps, 't' | 'id'>;

const T = {
  s1: 574.32, // «الإحراج الليلي» (title)
  title: 574.4, // «الإحراج»
  title2: 575.2, // «الليلي»
  s2: 575.64, // «الساعة 2 الفجر»
  clock: 575.7,
  lamp: 577.05, // «الأنوار طافية»
  calm: 578.1, // «جسمك مرتاح»
  doze: 580.3, // «بديت تغفى»
  s3: 581.04, // «وفجأة مخك يقرر يعرض لك»
  doc: 582.8, // «فيلم وثائقي»
  clap: 582.95,
  scene: 582.25, // the episode starts ~1.2 s after «وفجأة» (director fix 1)
  raise: 584.4,
  mama: 585.32, // «ماما»
  grade3: 585.86, // «ثالث ابتدائي»
  s4: 586.74, // «أو المرة اللي»
  cashier: 587.42, // «الكاشير»
  bilafia: 588.24, // «بالعافية»
  wanta: 589.6, // «وانت بعد»
  freeze: 590.0,
  cringe: 590.1,
  s5: 590.5, // «وتتقلب في الفراش»
  bury: 592.5, // «وودك تدفن نفسك»
  years: 594.48, // «قبل 12 سنة»
  nobody: 595.68, // «ومحد متذكره غيرك»
  s6: 597.18, // «ليش الليل بالذات؟» (HeadPortal)
  why: 597.42,
  day: 598.5, // «في النهار»
  work: 600.12, // «بالدوام»
  phone: 600.78, // «والجوال»
  people: 601.62, // «والناس»
  s7: 602.44, // «والذكريات اللي تطلع لحالها»
  mem: 602.5,
  bus: 603.95,
  squash: 604.28, // «تنكتم»
  night: 605.15, // «بس في الليل»
  roll: 606.8, // «الهدوء يخلّي الطريق»
  roll2: 607.24, // «الطريق فاضي لها»
  s8: 608.26, // «عالم النوم الهولندي»
  dutch: 609.05, // «الهولندي»
  name: 609.58, // «إيوس فان سومرين»
  genius: 611.12, // «تجربة عبقرية»
  s9: 612.18, // «خلّى متطوعين»
  vols: 612.42, // «متطوعين»
  sing: 613.86, // «يغنون كاريوكي»
  mute: 614.46, // «بدون ما يسمعون أصواتهم»
  play: 616.92, // «شغّل لهم تسجيلاتهم»
  facepalm: 617.75,
  lab: 618.4, // «إحراج»
  lab2: 619.02, // «مصنوع»
  lab3: 619.46, // «في المختبر»
  s10: 619.98, // «ولقى إن الناس»
  sleepWell: 621.42, // «نومهم زين»
  morning: 623.26, // «يخف في الصباح»
  scans: 625.2, // «وهذا بان في صور المخ»
  s11: 626.44, // «السر في مرحلة» (HeadPortal)
  stage: 627.0, // «مرحلة»
  rem: 627.98, // «نوم حركة العين السريعة»
  s12: 629.82, // «في هالمرحلة»
  part: 630.74, // «جزء صغير في مخك»
  stop: 632.3, // «يوقف إفراز»
  nora: 634.05, // «النورأدرينالين»
  s13: 635.08, // ★ THE WASH
  snap: 635.78, // «يفك الارتباط»
  bleed: 636.92, // «الذكرى والشعور»
  hush: 638.2, // near-silence
  open: 638.46, // «الذكرى تبقى»
  ember: 639.82, // «بس الحرقة تروح»
  s14: 640.62, // «أما اللي نومهم متقطع»
  ring: 641.52, // «متقطع»
  out: 643.16, // «ما تكتمل»
  loop: 645.28, // «يعيد نفسه»
  s15: 646.04, // «يعني النوم» (reverse HeadPortal)
  rest: 646.3, // «راحة»
  aside: 646.8, // «مو بس»
  w1: 647.5, // «النوم»
  w2: 648.66, // «غسالة»
  w3: 649.4, // «للمشاعر»
  s16: 650.18, // «والحل العلمي»
  chase: 652.42, // «يطاردك»
  snap9: 653.2, // «تنام عليه» (board.json items[8].at)
  tag: 653.75, // (board.json items[8].tagAt)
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
const BED = 'ar-weird-brain/bg/bedroom-2am.jpg';
const LAB = 'ar-weird-brain/bg/sleep-lab.jpg';
const CLASS = 'ar-weird-brain/bg/classroom-old.jpg';

// ─────────────────────────────── local helpers (from C02 / C03 / C09)
const pop = (t: number, at: number) => popRef(clamp01((t - at) / 0.3));
const sfx = (kind: string, key: string, t: number, at: number, x = 960, hit = 0.1) =>
  cueSfx(kind, key, t >= at && t < at + 0.3, x, {at, hit});
const fadeOut = (t: number, at: number | undefined, d = 0.25) => (at === undefined ? 1 : 1 - clamp01((t - at) / d));
const ramp = (t: number, a: number, d: number, fn = ease.inOut) => fn(clamp01((t - a) / d));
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
/** WordPop centred on cx (Arabic: right edge from the real word widths) — from C03 */
const Centered: React.FC<{t: number; id: string; words: PopWord[]; y: number; size: number; cx?: number; out?: number}> = ({t, id, words, y, size, cx = 960, out}) => {
  const ws = words.map((w) => textWidth(w.w, size));
  let total = 0;
  ws.forEach((w, i) => { total += w + (i < ws.length - 1 ? Math.max(size * 0.2, 0.085 * (w + ws[i + 1])) : 0); });
  return <WordPop t={t} id={id} words={words} y={y} size={size} right={cx + total / 2} out={out} />;
};
/** a plate view (focus 0..1 + scale) + its overlay transform (C02 / C09) */
type PV = {x: number; y: number; s: number};
type VK = [number, number, number, number, number?];
const viewAt = (t: number, K: VK[]): PV => {
  let c: PV = {x: K[0][1], y: K[0][2], s: K[0][3]};
  for (let i = 1; i < K.length; i++) {
    const [at, x, y, s, d = 0.8] = K[i];
    if (t < at) break;
    const k = ease.inOut(clamp01((t - at) / d));
    c = {x: lerp(c.x, x, k), y: lerp(c.y, y, k), s: lerp(c.s, s, k)};
  }
  return c;
};
const plateXf = (v: PV) => {
  const w = 1920 * v.s, h = 1080 * v.s;
  const left = Math.min(0, Math.max(1920 - w, 960 - v.x * w)), top = Math.min(0, Math.max(1080 - h, 540 - v.y * h));
  return {tf: `translate(${left.toFixed(1)} ${top.toFixed(1)}) scale(${v.s.toFixed(4)})`, pt: (x: number, y: number): [number, number] => [left + x * v.s, top + y * v.s]};
};
/** a painted plate as an HTML image inside SVG (for screens / cards: scaled + clipped by the caller) */
const PlateImg: React.FC<{src: string; w?: number; h?: number; x?: number; y?: number}> = ({src, w = 1920, h = 1080, x = 0, y = 0}) => (
  <foreignObject x={x} y={y} width={w} height={h}>
    <Img src={staticFile(src)} style={{width: w, height: h, objectFit: 'cover', display: 'block'}} />
  </foreignObject>
);
/** an element that pops in at `at` (reference pop) around (x, y), optional exit */
const Pop: React.FC<{t: number; at: number; x: number; y: number; out?: number; children: React.ReactNode}> = ({t, at, x, y, out, children}) => {
  const q = pop(t, at);
  const o = q.o * fadeOut(t, out);
  if (o <= 0.01) return null;
  return <g transform={`translate(${x} ${y}) scale(${q.s}) translate(${-x} ${-y})`} opacity={o}>{children}</g>;
};
/** ⟳ loop icon (from C09) */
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

/** headphones drawn on a faceless head (centre x, y, radius r): on the head (band over the top) or around the neck */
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

/** an eighth note ♪ (centre ≈ x, y), size s */
const Note: React.FC<{x: number; y: number; s: number; rot?: number; color?: string; o?: number}> = ({x, y, s, rot = 0, color = PINK, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M10 -40 L10 22 M10 -40 Q30 -32 34 -14" fill="none" stroke={OUT} strokeWidth={14} strokeLinecap="round" />
    <path d="M10 -40 L10 22 M10 -40 Q30 -32 34 -14" fill="none" stroke={color} strokeWidth={7} strokeLinecap="round" />
    <ellipse cx={-4} cy={26} rx={18} ry={13} transform="rotate(-20 -4 26)" fill={color} stroke={OUT} strokeWidth={6} />
  </g>
);

// ─────────────────────────────── the two embarrassing EPISODES (each a full 1920×1080 scene)
/** the classroom: the teacher (hijab + glasses) at the chalkboard, little you raises a hand, «ماما», the class laughs */
const ClassEp: React.FC<{t: number; k: string}> = ({t, k}) => {
  const up = t >= T.raise;
  const laugh = t >= T.mama + 0.15 ? 1 : 0;
  const kid = (i: number, x: number, s: number, flip0: boolean) => {
    const jig = laugh ? Math.sin((t - T.mama) * 22 + i * 1.7) : 0;
    const flip = laugh ? x > 560 : flip0;
    return (
      <g key={i} transform={`translate(0 ${-Math.abs(jig) * 14}) rotate(${jig * 4} ${x} 1060)`}>
        <StoryPerson x={x} y={1070} s={s} role="child" rim={CYANRIM} flip={flip} pose={laugh ? 'cheer' : 'idle'} t={t + i} id={`${k}kid${i}`} />
      </g>
    );
  };
  return (
    <g>
      <PlateImg src={CLASS} />
      <rect x={0} y={0} width={1920} height={1080} fill="#2A1640" opacity={0.12} />
      <StoryPerson x={1330} y={1010} s={1.3} role="woman" hat="hijab" glasses rim={GOLD} flip pose={laugh ? 'shock' : 'point'} t={t} id={`${k}teach`} />
      {kid(0, 210, 0.78, false)}
      {kid(1, 960, 0.74, false)}
      {kid(2, 1760, 0.8, true)}
      <YouPerson t={t} id={`${k}kidyou`} x={560} y={1070} s={0.82} pose={up ? 'up' : 'idle'} />
      <Bubble t={t} at={T.mama} lines={['ماما']} x={760} y={330} tx={600} ty={720} size={104} />
    </g>
  );
};
/** the shop: the cashier (cap + vest) hands you the bag — «بالعافية» … «وانت بعد» */
const ShopEp: React.FC<{t: number; k: string}> = ({t, k}) => {
  const bagK = ramp(t, T.cashier + 0.05, 0.55);
  const [bx, by] = [lerp(1150, 720, bagK), lerp(640, 730, bagK) - Math.sin(Math.PI * bagK) * 60];
  const youPose = t >= T.freeze ? 'shock' : t >= T.wanta ? 'talk' : bagK >= 1 ? 'hold' : 'idle';
  const boxes = (row: number) => Array.from({length: 11}, (_, i) => {
    const c = ['#E23A4E', '#3B82F6', '#22C55E', '#F59E0B', '#A855F7', '#14B8A6', '#EC4899', '#EAB308'][Math.floor(rand(row * 31 + i * 7) * 8)];
    const h = 70 + rand(row * 13 + i) * 50;
    return <rect key={i} x={170 + i * 145} y={row - h} width={110} height={h} rx={10} fill={c} stroke={OUT} strokeWidth={6} />;
  });
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#123A4A" />
      <rect x={0} y={0} width={1920} height={260} fill="#0E2F3D" />
      <circle cx={960} cy={-40} r={420} fill="#FFF4C8" opacity={0.16} filter="blur(40px)" />
      {[300, 480].map((row) => (
        <g key={row}>
          {boxes(row)}
          <rect x={140} y={row} width={1640} height={26} rx={8} fill="#6A4A8A" stroke={OUT} strokeWidth={6} />
        </g>
      ))}
      <rect x={0} y={820} width={1920} height={260} fill="#2A1E3A" />
      <StoryPerson x={1330} y={1000} s={1.35} role="man" hat="cap" hatColor="#E23A4E" outfit="vest" rim={CYANRIM} flip
        pose={t >= T.bilafia ? 'talk' : t >= T.cashier && bagK < 1 ? 'hold' : 'idle'} t={t} id={`${k}cash`} />
      {/* the counter + till */}
      <rect x={880} y={690} width={860} height={400} rx={14} fill="#7A5AA0" stroke={OUT} strokeWidth={9} />
      <rect x={860} y={670} width={900} height={40} rx={12} fill="#9C80C4" stroke={OUT} strokeWidth={8} />
      <rect x={1530} y={560} width={170} height={110} rx={14} fill="#2A2F48" stroke={OUT} strokeWidth={7} />
      <rect x={1548} y={576} width={134} height={50} rx={8} fill={CYAN} opacity={0.85} />
      <YouPerson t={t} id={`${k}you`} x={560} y={1070} s={1.3} pose={youPose} />
      {/* the bag */}
      {t >= T.cashier && (
        <g transform={`translate(${bx} ${by})`}>
          <path d="M-60 -70 L60 -70 L72 70 L-72 70 Z" fill="#E8C08A" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
          <path d="M-30 -70 Q-30 -110 0 -110 Q30 -110 30 -70" fill="none" stroke={OUT} strokeWidth={7} />
          <rect x={-48} y={-60} width={20} height={110} fill="#FFFFFF" opacity={0.25} />
        </g>
      )}
      <Bubble t={t} at={T.bilafia} lines={['بالعافية']} x={1300} y={250} tx={1300} ty={520} size={104} />
      <Bubble t={t} at={T.wanta} lines={['وانت بعد']} x={600} y={250} tx={580} ty={560} size={104} />
    </g>
  );
};

/** a memory CARD: gold frame + the episode picture; heat = red + flame glow, blue = calm, grey = squashed */
const MemCard: React.FC<{t: number; id: string; kind: 'class' | 'shop'; x: number; y: number; w: number; rot?: number; heat?: number; blue?: number; grey?: number; sy?: number; o?: number; flame?: number}> = ({
  t, id, kind, x, y, w, rot = 0, heat = 0, blue = 0, grey = 0, sy = 1, o = 1, flame = 0,
}) => {
  if (o <= 0.01) return null;
  const h = w * 0.68, pad = w * 0.06;
  const pw = w - pad * 2, ph = h - pad * 2;
  const cid = `c10mc-${id}`;
  const snapT = kind === 'class' ? 585.95 : 589.9;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(1 ${sy})`} opacity={o}>
      {heat > 0 && <rect x={-w / 2 - 30} y={-h / 2 - 30} width={w + 60} height={h + 60} rx={30} fill={RED} opacity={0.55 * heat} filter="blur(26px)" />}
      {blue > 0 && <rect x={-w / 2 - 34} y={-h / 2 - 34} width={w + 68} height={h + 68} rx={34} fill={BLUE} opacity={0.6 * blue} filter="blur(30px)" />}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.05} fill={GOLD} stroke={OUT} strokeWidth={Math.max(5, w * 0.022)} />
      <clipPath id={cid}><rect x={-pw / 2} y={-ph / 2} width={pw} height={ph} rx={w * 0.025} /></clipPath>
      <g clipPath={`url(#${cid})`}>
        <g transform={`translate(${-pw / 2} ${-ph / 2}) scale(${pw / 1920} ${ph / 1080})`}>
          {kind === 'class' ? <ClassEp t={snapT} k={`${id}e`} /> : <ShopEp t={snapT} k={`${id}e`} />}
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

// ─────────────────────────────── the bedroom (S2, S5, S15): plate + your bed, table, clock, lamp, moonlight
const BEDX = 1040, BEDY = 1010, BEDS = 0.95;
const HEAD = {x: BEDX + 232 * BEDS, y: BEDY - 226 * BEDS, r: 70 * BEDS};
const BedPlate: React.FC<{t: number; id: string; v: PV; lamp?: number; moon?: number}> = ({t, id, v, lamp = 0, moon = 0.5}) => {
  const X = plateXf(v);
  return (
    <g>
      <PlateWorld t={t} src={BED} id={id} at={0} dur={1} from={v} to={v} look="natural" />
      <rect x={-20} y={-20} width={1960} height={1120} fill="#05030F" opacity={0.18 * (1 - lamp)} />
      <g transform={X.tf}>
        {/* moonlight shaft from the window onto the bed */}
        <path d="M1380 120 L1640 120 L1500 1010 L760 1010 Z" fill="#9CC4FF" opacity={0.06 + 0.1 * moon} filter="blur(14px)" />
        {/* the plate's own bedside lamp glows while the lights are on */}
        {lamp > 0 && <circle cx={770} cy={330} r={120} fill="#FFC870" opacity={0.4 * lamp} filter="blur(30px)" />}
      </g>
      <PlateFx t={t} kind="dust" density={0.5} color="#9CC4FF" seed={10} />
    </g>
  );
};
/** the bedside table, alarm clock and your small lamp (plate coordinates) */
const Bedside: React.FC<{t: number; clockAt?: number; lampOn?: number}> = ({t, clockAt = -1, lampOn = 0}) => {
  const cq = clockAt < 0 ? {s: 1, o: 1} : pop(t, clockAt);
  const tick = Math.sin(t * Math.PI * 2) * 2.5;
  return (
    <g>
      <rect x={1420} y={830} width={220} height={190} rx={10} fill="#3A2A5A" stroke={OUT} strokeWidth={8} />
      <rect x={1404} y={812} width={252} height={30} rx={8} fill="#4E3A74" stroke={OUT} strokeWidth={8} />
      <rect x={1450} y={890} width={160} height={10} rx={5} fill="#1E1438" />
      {/* lamp */}
      <rect x={1590} y={740} width={14} height={74} fill="#8A7AA8" stroke={OUT} strokeWidth={5} />
      <path d="M1560 744 L1634 744 L1618 684 L1576 684 Z" fill={lampOn > 0.5 ? '#FFE2A0' : '#7A6A9A'} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      {lampOn > 0 && <circle cx={1597} cy={730} r={110} fill="#FFD27A" opacity={0.45 * lampOn} filter="blur(26px)" />}
      {cq.o > 0 && (
        <g transform={`translate(1480 742) scale(${cq.s}) rotate(${tick})`} opacity={cq.o}>
          <circle r={70} fill="#FF4A5E" opacity={0.25} filter="blur(16px)" />
          <ArtIcon name="alarm-clock" s={150} />
        </g>
      )}
    </g>
  );
};

// S1 · 574.32 · «الإحراج الليلي» — the board, socket 9 lights
export const S1: React.FC<{t: number}> = ({t}) => (
  <BoardStage t={t} id="c10b1" board={BOARD}>
    <Centered t={t} id="c10t1" y={940} size={140} cx={900} words={[{w: 'الإحراج', at: T.title}, {w: 'الليلي', at: T.title2, tone: 'gold'}]} />
  </BoardStage>
);

// S2 · 575.64 · «الساعة 2 الفجر. الأنوار طافية، جسمك مرتاح، وأخيراً بديت تغفى…»
export const S2: React.FC<{t: number}> = ({t}) => {
  const v = viewAt(t, [[T.s2, 0.58, 0.66, 1.42], [T.s2 + 0.02, 0.62, 0.7, 1.6, 5.4]]);
  const X = plateXf(v);
  const lamp = 1 - clamp01((t - T.lamp) / 0.08);
  const moon = 0.4 + 0.6 * clamp01((t - T.lamp) / 0.5);
  const calm = clamp01((t - T.calm) / 0.6);
  const [hx, hy] = X.pt(HEAD.x, HEAD.y);
  const [cx, cy] = X.pt(1480, 742);
  sfx('click', 'c10-lamp', t, T.lamp, cx, 0.02);
  return (
    <g>
      <BedPlate t={t} id="c10bed2" v={v} lamp={lamp} moon={moon} />
      <g transform={X.tf}>
        <Bedside t={t} clockAt={T.clock} lampOn={lamp} />
        {calm > 0 && <ellipse cx={BEDX + 40} cy={BEDY - 190} rx={360} ry={120} fill={BLUE} opacity={(0.16 + 0.1 * Math.sin((t - T.calm) * 2.2)) * calm} filter="blur(30px)" />}
        <g transform={`translate(0 ${Math.sin(t * 1.4) * 4 * calm}) `}>
          <YouPerson t={t} id="c10lie2" x={BEDX} y={BEDY} s={BEDS} lie flip />
        </g>
      </g>
      <NPill text="2 الفجر" x={cx} y={cy - 150} size={52} kind="gold" id="c10am" p={(t - T.clock - 0.1) / 0.3} />
      {/* dozing: three soft dots float up from the pillow */}
      {[0, 1, 2].map((i) => {
        const u = clamp01((t - T.doze - i * 0.22) / 1.4);
        if (u <= 0) return null;
        return <circle key={i} cx={hx - 40 - i * 46 + Math.sin(u * 5 + i) * 8} cy={hy - 110 - u * 120 - i * 26} r={16 - i * 2} fill={ICE} opacity={Math.sin(Math.PI * Math.min(1, u * 1.3)) * 0.9} />;
      })}
    </g>
  );
};

// ─────────────────────────────── S3 + S4 · THE 2 AM CINEMA (one continuous scene)
const SCR = {x: 960, y: 430, w: 1160};
const SCH = SCR.w * 0.5625;
const LIEF = {x: 360, y: 1170, s: 0.92};
const fgHead = {x: LIEF.x + 232 * LIEF.s, y: LIEF.y - 226 * LIEF.s};
const Cinema: React.FC<{t: number}> = ({t}) => {
  const beamF = t < T.s3 ? 0 : clamp01((t - T.s3) / 0.12) * (t < T.s3 + 0.5 && Math.floor(t * 24) % 3 === 0 ? 0.55 : 1);
  const slide = ramp(t, T.s4 - 0.05, 0.55);
  const cringe = clamp01((t - T.cringe) / 0.2);
  const glitch = t >= T.cringe && t < T.cringe + 0.45 ? 1 - (t - T.cringe) / 0.45 : 0;
  const fr = Math.floor(t * 30);
  const sc = SCR.w / 1920;
  const left = SCR.x - SCR.w / 2, top = SCR.y - SCH / 2;
  const scene = t >= T.scene;
  const sceneOn = clamp01((t - T.scene) / 0.2);
  const yank = ramp(t, T.cringe + 0.05, 0.25, ease.out);
  const jx = glitch ? (rand(fr * 7 + 1) - 0.5) * 30 * glitch : 0;
  const cq = pop(t, T.doc + 0.05);
  const clapK = t >= T.clap ? Math.exp(-(t - T.clap) * 9) * Math.sin((t - T.clap) * 40) : 0;
  sfx('whoosh', 'c10-film', t, T.s4 - 0.05, SCR.x, 0.2);
  sfx('stamp', 'c10-clap', t, T.clap, left + SCR.w - 60, 0.02);
  return (
    <g>
      <rect x={-300} y={-200} width={2520} height={1480} fill="#06040F" />
      <rect x={-300} y={SCR.y + SCH / 2 + 60} width={2520} height={900} fill="#0C0820" />
      {/* the beam from behind your head */}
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
      {/* the screen */}
      <g transform={`translate(${jx} 0)`}>
        <rect x={left - 26} y={top - 26} width={SCR.w + 52} height={SCH + 52} rx={40} fill={cringe > 0 ? RED : '#FFF6D8'} opacity={(0.18 + 0.35 * cringe) * beamF} filter="blur(26px)" />
        <rect x={left - 12} y={top - 12} width={SCR.w + 24} height={SCH + 24} rx={30} fill={GOLD} stroke={OUT} strokeWidth={8} />
        <clipPath id="c10scr"><rect x={left} y={top} width={SCR.w} height={SCH} rx={20} /></clipPath>
        <g clipPath="url(#c10scr)">
          <rect x={left} y={top} width={SCR.w} height={SCH} fill={beamF > 0 ? '#2A2838' : '#07041A'} />
          {/* film leader: a sweeping wedge until the documentary starts */}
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
              <g transform={`translate(${left + slide * (SCR.w + 70)} ${top}) scale(${sc})`}><ClassEp t={t} k="c10cl" /></g>
              {slide > 0 && (
                <g>
                  <rect x={left + slide * (SCR.w + 70) - 70} y={top} width={70} height={SCH} fill="#0A0814" />
                  {Array.from({length: 9}, (_, i) => <rect key={i} x={left + slide * (SCR.w + 70) - 52} y={top + 20 + i * 76} width={34} height={44} rx={8} fill="#3A3650" />)}
                  <g transform={`translate(${left + (slide - 1) * (SCR.w + 70)} ${top}) scale(${sc})`}><ShopEp t={t} k="c10sh" /></g>
                </g>
              )}
            </g>
          )}
          {sceneOn > 0 && sceneOn < 1 && <rect x={left} y={SCR.y - 6} width={SCR.w} height={12} fill="#FFFFFF" opacity={1 - sceneOn} />}
          {cringe > 0 && <rect x={left} y={top} width={SCR.w} height={SCH} fill={RED2} opacity={0.5 * cringe} />}
          {glitch > 0 && Array.from({length: 7}, (_, i) => {
            const yy = top + rand(fr * 13 + i) * SCH, hb = 8 + rand(fr * 17 + i) * 40;
            return <rect key={i} x={left + (rand(fr + i * 3) - 0.5) * 80} y={yy} width={SCR.w} height={hb} fill={i % 2 ? '#3FE7FF' : '#FF2EC4'} opacity={0.4 * glitch} />;
          })}
          <path d={`M${left} ${top} L${left + SCR.w * 0.42} ${top} L${left + SCR.w * 0.18} ${top + SCH} L${left} ${top + SCH} Z`} fill="#FFFFFF" opacity={0.05} />
        </g>
        <rect x={left} y={top} width={SCR.w} height={SCH} rx={20} fill="none" stroke="#FFF1B8" strokeWidth={4} opacity={0.8} />
      </g>
      {/* the clapper claps in the screen's corner */}
      {cq.o > 0 && (
        <g transform={`translate(${left + SCR.w - 30} ${top + 40}) scale(${cq.s}) rotate(${-8 + clapK * 14})`} opacity={cq.o}>
          <ArtIcon name="film-clapper" s={170} />
        </g>
      )}
      <NPill text="وثائقي" x={left + 150} y={top + 6} size={52} kind="red" id="c10doc" p={(t - T.doc) / 0.3} />
      <g opacity={fadeOut(t, T.s4 - 0.1, 0.25)}>
        <NPill text="ثالث ابتدائي" x={SCR.x} y={top + SCH + 70} size={52} kind="white" id="c10grade" p={(t - T.grade3) / 0.3} />
      </g>
      {/* you, in bed in the foreground (lit by the screen) */}
      <g>
        <YouPerson t={t} id="c10liefg" x={LIEF.x} y={LIEF.y} s={LIEF.s} lie flip />
        <rect x={-50} y={880} width={1000} height={260} fill="#06040F" opacity={0.25} />
        {cringe > 0 && <circle cx={fgHead.x} cy={fgHead.y} r={130} fill={RED} opacity={0.35 * cringe} filter="blur(26px)" />}
        {yank > 0 && (
          <g transform={`translate(0 ${(1 - yank) * 150})`}>
            <path d={`M${fgHead.x - 150} ${fgHead.y + 150} Q${fgHead.x - 140} ${fgHead.y - 90} ${fgHead.x} ${fgHead.y - 92} Q${fgHead.x + 120} ${fgHead.y - 88} ${fgHead.x + 120} ${fgHead.y + 150} Z`}
              fill="#3B4FA8" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
            <path d={`M${fgHead.x - 80} ${fgHead.y - 60} Q${fgHead.x - 20} ${fgHead.y - 84} ${fgHead.x + 40} ${fgHead.y - 70}`} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.35} />
          </g>
        )}
      </g>
      {cringe > 0 && <rect x={-20} y={-20} width={1960} height={1120} fill={RED2} opacity={0.12 * cringe} />}
    </g>
  );
};
// S3 · 581.04 · «وفجأة مخك يقرر يعرض لك فيلم وثائقي: الموقف اللي قلت فيه للمدرس "ماما" في ثالث ابتدائي»
export const S3: React.FC<{t: number}> = ({t}) => <Cinema t={t} />;
// S4 · 586.74 · «أو المرة اللي الكاشير قال لك "بالعافية" ورديت عليه: "وانت بعد"»
export const S4: React.FC<{t: number}> = ({t}) => <Cinema t={t} />;

// ─────────────────────────────── S5 · 590.50 · «وتتقلب في الفراش وودك تدفن نفسك… قبل 12 سنة ومحد متذكره غيرك»
const V5: PV = {x: 0.6, y: 0.8, s: 1.75};
const BedS5: React.FC<{t: number}> = ({t}) => {
  const v = viewAt(t, [[T.s5, 0.6, 0.75, 1.6], [T.s5 + 0.02, V5.x, V5.y, V5.s, 2.2]]);
  const X = plateXf(v);
  const toss = t < T.s5 + 0.95 ? ramp(t, T.s5, 0.95) : 1 + ramp(t, T.s5 + 0.95, 0.8);
  const bury = ramp(t, T.bury, 0.3, ease.out);
  const shiver = bury > 0 ? Math.sin(t * 38) * 3 : 0;
  const redK = clamp01((t - T.bury) / 0.6);
  const outA = T.s6 - 0.15;
  sfx('swish', 'c10-toss1', t, T.s5, 960);
  sfx('swish', 'c10-toss2', t, T.s5 + 0.95, 960);
  return (
    <g>
      <BedPlate t={t} id="c10bed5" v={v} lamp={0} moon={1} />
      <g transform={X.tf}>
        <Bedside t={t} />
        {redK > 0 && <circle cx={HEAD.x} cy={HEAD.y + 20} r={150} fill={RED} opacity={(0.3 + 0.12 * Math.sin(t * 5)) * redK} filter="blur(30px)" />}
        <YouPerson t={t} id="c10lie5" x={BEDX} y={BEDY} s={BEDS} lie flip toss={toss} />
        {bury > 0 && (
          <g transform={`translate(${shiver} ${(1 - bury) * 140})`}>
            <path d={`M${HEAD.x - 170} ${BEDY - 150} Q${HEAD.x - 170} ${HEAD.y - 96} ${HEAD.x - 10} ${HEAD.y - 98} Q${HEAD.x + 110} ${HEAD.y - 96} ${HEAD.x + 104} ${BEDY - 150} Z`}
              fill="#3B4FA8" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
            <path d={`M${HEAD.x - 110} ${HEAD.y - 60} Q${HEAD.x - 40} ${HEAD.y - 88} ${HEAD.x + 40} ${HEAD.y - 74}`} fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.3} />
          </g>
        )}
      </g>
      <g opacity={fadeOut(t, outA, 0.2)}>
        <CalendarCard t={t} at={T.years} x={620} y={300} from={0} to={12} dur={0.8} label="قبل" pill="سنة" size={1} id="c10cal" />
        {[
          {x: 330, y: 430, at: T.nobody, who: 'teach'},
          {x: 1200, y: 230, at: T.nobody + 0.15, who: 'cash'},
          {x: 1660, y: 330, at: T.nobody + 0.3, who: 'kid'},
        ].map((b) => (
          <Pop key={b.who} t={t} at={b.at} x={b.x} y={b.y}>
            <ForgotBubble t={t} x={b.x} y={b.y} who={b.who} />
          </Pop>
        ))}
      </g>
    </g>
  );
};
/** a round "they don't remember" bubble: the person's head-and-shoulders + a grey «؟» */
const ForgotBubble: React.FC<{t: number; x: number; y: number; who: string}> = ({t, x, y, who}) => {
  const R = 96;
  const cid = `c10fb-${who}`;
  return (
    <g>
      <circle cx={x} cy={y} r={R + 10} fill="#9CA3C0" opacity={0.25} filter="blur(14px)" />
      <circle cx={x} cy={y} r={R} fill="#1E2240" stroke="#C8CCE0" strokeWidth={8} />
      <clipPath id={cid}><circle cx={x} cy={y} r={R - 4} /></clipPath>
      <g clipPath={`url(#${cid})`}>
        {who === 'teach' && <StoryPerson x={x} y={y + 320} s={0.95} role="woman" hat="hijab" glasses rim="#9CA3C0" t={t} id={`${cid}p`} />}
        {who === 'cash' && <StoryPerson x={x} y={y + 320} s={0.95} role="man" hat="cap" hatColor="#E23A4E" outfit="vest" rim="#9CA3C0" t={t} id={`${cid}p`} />}
        {who === 'kid' && <StoryPerson x={x} y={y + 300} s={0.95} role="child" rim="#9CA3C0" t={t} id={`${cid}p`} />}
      </g>
      <circle cx={x + R * 0.72} cy={y - R * 0.68} r={42} fill="#2A2F48" stroke="#C8CCE0" strokeWidth={6} />
      <GlowText text="؟" x={x + R * 0.72} y={y - R * 0.68 + 4} size={60} tone="grey" id={`${cid}q`} />
    </g>
  );
};
export const S5: React.FC<{t: number}> = ({t}) => <BedS5 t={t} />;

// ─────────────────────────────── S6 + S7 · INSIDE: the road of the mind — busy by day, empty at night
const HZ = 470;
const yAt = (d: number) => HZ + 610 / d;
const hwAt = (d: number) => 800 / d;
type CarKind = 'case' | 'phone' | 'bus' | 'small';
/** a car drawn with its bottom-centre at (0, 0), width w */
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
        <path d="M-60 -170 Q-60 -200 -30 -200 H30 Q60 -200 60 -170" fill="none" stroke={OUT} strokeWidth={22} />
        <path d="M-60 -170 Q-60 -200 -30 -200 H30 Q60 -200 60 -170" fill="none" stroke="#7A4A1E" strokeWidth={10} />
        <rect x={-140} y={-172} width={280} height={140} rx={22} fill="#B07A2A" stroke={OUT} strokeWidth={8} />
        <rect x={-140} y={-140} width={280} height={14} fill="#7A4A1E" />
        {[-70, 70].map((x) => <rect key={x} x={x - 14} y={-150} width={28} height={30} rx={6} fill={GOLD} stroke={OUT} strokeWidth={5} />)}
        <rect x={-126} y={-162} width={120} height={10} rx={5} fill="#FFFFFF" opacity={0.3} />
      </g>
    );
  } else if (kind === 'phone') {
    body = (
      <g>
        <rect x={-145} y={-180} width={290} height={150} rx={30} fill="#22263A" stroke={OUT} strokeWidth={8} />
        <rect x={-122} y={-162} width={244} height={114} rx={16} fill={CYAN} />
        {[0, 1, 2].map((i) => <rect key={i} x={-100} y={-148 + i * 32} width={150 - i * 30} height={18} rx={9} fill="#FFFFFF" opacity={0.75} />)}
        <circle cx={92} cy={-138} r={16} fill={RED2} stroke="#FFFFFF" strokeWidth={4} />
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
  {kind: 'phone', at: T.phone, lane: 0, d: 2.0, label: 'الجوال'},
  {kind: 'bus', at: T.people, lane: -0.52, d: 1.4, label: 'الناس'},
];
const roadOffset = (t: number) => (t < T.night ? 1.6 * t : 1.6 * T.night + 0.5 * (t - T.night) + 1.1 * Math.min(0.6, t - T.night) * 0.5);
const RoadWorld: React.FC<{t: number}> = ({t}) => {
  const dayK = ramp(t, T.day, 0.8);
  const nightK = ramp(t, T.night, 0.6);
  const day = dayK * (1 - nightK);
  const traffic = 1 - nightK;
  const sunY = lerp(560, 330, dayK) + 260 * nightK;
  const off = roadOffset(t);
  const [cx, cy, z] = camKeys(t, [[T.s7, 960, 540, 1], [T.s7 + 0.8, 960, 690, 1.24], [T.night, 960, 690, 1.24], [T.night + 1.2, 960, 720, 1.3]]);
  // the memory cards at the roadside
  const sq = ramp(t, T.squash, 0.16, ease.out) * (1 - ramp(t, T.roll - 0.1, 0.3, ease.out));
  const cards = [
    {kind: 'class' as const, at: T.mem, x0: 520, y0: 610, x1: 820, y1: 880, rollAt: T.roll, rot: -6},
    {kind: 'shop' as const, at: T.mem + 0.18, x0: 1400, y0: 610, x1: 1120, y1: 900, rollAt: T.roll2, rot: 6},
  ];
  sfx('thump', 'c10-squash', t, T.squash, 960, 0.02);
  cards.forEach((c, i) => sfx('whoosh', `c10-roll${i}`, t, c.rollAt, c.x1, 0.2));
  // the bus roars past at «تنكتم»
  const busU = clamp01((t - T.bus) / 0.55);
  return (
    <g>
      <MindWorld t={t} id="c10mind6" tone="teal" calm={0.7} />
      <rect x={-400} y={-300} width={2720} height={HZ + 300} fill="#FFC870" opacity={0.22 * day} />
      <rect x={-400} y={-300} width={2720} height={1700} fill="#050A2A" opacity={0.5 * nightK} />
      <g transform={camT(cx, cy, z)}>
        {/* sun (day) / moon (night) */}
        <defs><clipPath id="c10sky"><rect x={-600} y={-600} width={3120} height={HZ + 600} /></clipPath></defs>
        <g clipPath="url(#c10sky)">
          {dayK > 0 && (
            <g>
              <circle cx={1260} cy={sunY} r={170} fill="#FFC928" opacity={0.35 * (1 - nightK)} filter="blur(40px)" />
              <circle cx={1260} cy={sunY} r={82} fill="#FFD84A" stroke={OUT} strokeWidth={8} />
            </g>
          )}
          {nightK > 0 && (
            <g opacity={nightK} transform={`translate(560 ${lerp(470, 380, nightK)})`}>
              <circle r={110} fill={ICE} opacity={0.25} filter="blur(26px)" />
              <path d="M30 -64 A70 70 0 1 0 50 52 A56 56 0 1 1 30 -64 Z" fill="#F4F0FF" stroke={OUT} strokeWidth={7} />
            </g>
          )}
        </g>
        {/* the road of neurons */}
        <path d={`M${960 - 18} ${HZ + 14} L${960 + 18} ${HZ + 14} L${960 + 1000} 1300 L${960 - 1000} 1300 Z`} fill="#0A2430" opacity={0.92} />
        {[-1, 1].map((s) => (
          <g key={s}>
            <path d={`M${960 + s * 18} ${HZ + 14} L${960 + s * 1000} 1300`} stroke={TEALC} strokeWidth={16} opacity={0.35} filter="blur(8px)" />
            <path d={`M${960 + s * 18} ${HZ + 14} L${960 + s * 1000} 1300`} stroke="#C8FFF0" strokeWidth={5} opacity={0.9} />
            {Array.from({length: 14}, (_, i) => {
              const d = 0.8 + (((i * 1.9 - off * 0.8) % 26) + 26) % 26;
              const x = 960 + s * hwAt(d) * 1.02, y = yAt(d), r = 16 / d;
              return (
                <g key={i} opacity={Math.min(1, (26 - d) / 6)}>
                  <path d={`M${x} ${y} l${s * 50 / d} ${-30 / d} M${x} ${y} l${s * 40 / d} ${26 / d}`} stroke={TEALC} strokeWidth={4 / Math.sqrt(d)} opacity={0.6} />
                  <circle cx={x} cy={y} r={r * 2} fill={TEALC} opacity={0.3} />
                  <circle cx={x} cy={y} r={r} fill="#E8FFF8" />
                </g>
              );
            })}
          </g>
        ))}
        {Array.from({length: 12}, (_, i) => {
          const d = 0.75 + (((i * 2 - off) % 24) + 24) % 24;
          const d2 = d + 0.7;
          const w1 = 14 / d, w2 = 14 / d2;
          return <path key={i} d={`M${960 - w1} ${yAt(d)} L${960 + w1} ${yAt(d)} L${960 + w2} ${yAt(d2)} L${960 - w2} ${yAt(d2)} Z`} fill="#E8FFF8" opacity={0.75 * Math.min(1, (24 - d) / 6)} />;
        })}
        {/* day traffic stream */}
        {traffic > 0.01 && Array.from({length: 22}, (_, i) => {
          const lane = [-0.62, 0.22, -0.25, 0.6][i % 4];
          const d = 1.1 + ((((i / 22 + rand(i * 7) * 0.03) * 7 - t * 1.6) % 7) + 7) % 7;
          const cols = ['#E23A4E', '#3B82F6', '#22C55E', '#F59E0B', '#A855F7', '#EC4899'];
          return (
            <g key={i} transform={`translate(${960 + lane * hwAt(d)} ${yAt(d)})`} opacity={traffic * Math.min(1, (8.1 - d) / 1.5)}>
              <Car kind="small" w={330 / d} col={cols[i % 6]} t={t} seed={i} />
            </g>
          );
        })}
        {/* the three named cars */}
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
              <g opacity={fadeOut(t, T.s7 + 0.05, 0.25)}>
                <NPill text={c.label} x={x} y={y - w * 0.72 - 40} size={50} kind="white" id={`c10car${i}`} p={(t - c.at - 0.05) / 0.3} />
              </g>
            </g>
          );
        })}
        {/* the red memories at the roadside → squashed → roll onto the empty road */}
        {cards.map((c, i) => {
          const q = pop(t, c.at);
          if (q.o <= 0) return null;
          const rollK = ramp(t, c.rollAt, 0.75);
          const nudge = t < T.squash ? Math.sin((t - c.at) * 6 + i) * 10 : 0;
          const push = (i ? 1 : -1) * 170 * ramp(t, T.squash, 0.3, ease.out) * (1 - rollK);
          const x = lerp(c.x0 + (i ? -nudge : nudge), c.x1, rollK) + push, y = lerp(c.y0, c.y1, rollK);
          const w = 230 * lerp(1, 1.45, rollK);
          const rot = c.rot + (rollK > 0 && rollK < 1 ? Math.sin(rollK * Math.PI) * (i ? -14 : 14) : 0);
          const syq = lerp(1, 0.22, sq);
          const grey = sq;
          const glowK = 1 - grey;
          return (
            <g key={c.kind} transform={`translate(${x} ${y + (w * 0.34) * (1 - syq)}) scale(${q.s})`}>
              <MemCard t={t} id={`c10road${i}`} kind={c.kind} x={0} y={0} w={w} rot={rot} heat={glowK} grey={grey} sy={syq} flame={glowK * (rollK > 0 ? 1 : 0.7)} />
            </g>
          );
        })}
      </g>
      {/* «ليش الليل بالذات؟» */}
      <Pop t={t} at={T.why} x={960} y={250} out={T.day - 0.1}>
        <circle cx={960} cy={250} r={130} fill={GOLD} opacity={0.22} filter="blur(30px)" />
        <GlowText text="؟" x={960} y={250} size={180} tone="gold" id="c10why" />
      </Pop>
      {busU > 0 && busU < 1 && <rect x={-20} y={-20} width={1960} height={1120} fill="#FFFFFF" opacity={0.08 * Math.sin(Math.PI * busU)} />}
    </g>
  );
};
export const S6: React.FC<{t: number}> = ({t}) => {
  const v = V5;
  const X = plateXf(v);
  const [hx, hy] = X.pt(HEAD.x, HEAD.y - 30);
  const P = {at: T.s6, dur: 0.9, x: hx, y: hy, r: HEAD.r * v.s * 1.15};
  const inPortal = t < T.s6 + 0.9;
  return (
    <g>
      {inPortal && <g transform={portalT(t, P)}><BedS5 t={t} /></g>}
      <HeadPortal t={t} id="c10portal6" {...P} rim={TEALC}>
        <RoadWorld t={t} />
      </HeadPortal>
    </g>
  );
};
export const S7: React.FC<{t: number}> = ({t}) => <RoadWorld t={t} />;

// ─────────────────────────────── S8 · 608.26 · «عالم النوم الهولندي إيوس فان سومرين سوى تجربة عبقرية»
const VS = {x: 1200, y: 1010, s: 1.75};
export const S8: React.FC<{t: number}> = ({t}) => {
  const hr = 78 * VS.s, hy = VS.y - 330 * VS.s;
  return (
    <g>
      <ScienceWorld t={t} id="c10sci8" />
      <rect x={-50} y={-50} width={2020} height={1180} fill="#0A1A5A" opacity={0.35} />
      <HoloRing x={960} y={900} rx={600} t={t} />
      <Pop t={t} at={T.s8 + 0.02} x={VS.x} y={VS.y - 200}>
        <StoryPerson x={VS.x} y={VS.y} s={VS.s} role="scientist" outfit="labcoat" rim={CYANRIM} flip t={t} id="c10vs" pose={t >= T.genius ? 'point' : 'idle'} />
        <Headphones x={VS.x} y={hy} r={hr} on="neck" />
      </Pop>
      <Flag x={1640} y={900} colors={['#AE1C28', '#FFFFFF', '#21468B']} horizontal size={150} t={t} at={T.dutch} />
      <RevealRing t={t} at={T.genius} x={620} y={560} r={300} boom={false} />
      <HeroObject t={t} at={T.genius} src="ar-weird-brain/el/karaoke-mic.png" ar={0.955} x={620} y={560} h={380} glow={VIOLET} enter="pop" id="c10mic8" />
      <NPill text="إيوس فان سومرين" x={VS.x} y={hy - hr - 80} size={52} kind="white" id="c10vsname" p={(t - T.name) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── S9 · 612.18 · the karaoke experiment (sleep-lab plate)
const MAN = {x: 640, y: 1000, s: 1.0};
const WOM = {x: 1010, y: 1000, s: 0.96};
const MIC = {x: 825, y: 1000};
const SPK = {x: 420, y: 640};
export const S9: React.FC<{t: number}> = ({t}) => {
  const v = viewAt(t, [[T.s9, 0.4, 0.62, 1.2], [T.s9 + 0.02, 0.46, 0.6, 1.26, 7.6]]);
  const X = plateXf(v);
  const singing = t >= T.sing && t < T.facepalm;
  const offKey = clamp01((t - T.mute) / 0.4);
  const palm = t >= T.facepalm;
  const play = t >= T.play;
  const spkPulse = play && t < T.facepalm + 0.6 ? 1 + 0.08 * Math.abs(Math.sin((t - T.play) * 18)) : 1;
  const people = [
    {...MAN, k: 'man', flip: false, role: 'man' as const, hair: undefined as undefined | 'long'},
    {...WOM, k: 'wom', flip: true, role: 'woman' as const, hair: 'long' as const},
  ];
  people.forEach((p) => sfx('thump', `c10-mute-${p.k}`, t, T.mute + (p.k === 'wom' ? 0.15 : 0), X.pt(p.x, 0)[0], 0.05));
  return (
    <g>
      <PlateWorld t={t} src={LAB} id="c10lab9" at={0} dur={1} from={v} to={v} look="natural" />
      <PlateFx t={t} kind="dust" density={0.5} color="#C8D8FF" seed={12} />
      <g transform={X.tf}>
        {/* the playback speaker on the console */}
        <g transform={`translate(${SPK.x} ${SPK.y}) scale(${spkPulse})`}>
          {play && <circle r={140} fill={RED} opacity={0.3} filter="blur(26px)" />}
          <rect x={-70} y={-100} width={140} height={200} rx={18} fill="#2A2F48" stroke={OUT} strokeWidth={8} />
          <circle cy={-40} r={34} fill="#16121F" stroke="#8A90A8" strokeWidth={6} />
          <circle cy={44} r={44} fill="#16121F" stroke="#8A90A8" strokeWidth={6} />
          <circle cy={44} r={16} fill="#3A3F58" />
        </g>
        {play && [0, 0.3, 0.6].map((d) => {
          const u = ((t - T.play - d) % 0.9) / 0.9;
          return t - T.play - d > 0 && t < T.facepalm + 0.8 ? <path key={d} d={`M${SPK.x + 90 + u * 120} ${SPK.y - 80 - u * 40} Q${SPK.x + 130 + u * 160} ${SPK.y} ${SPK.x + 90 + u * 120} ${SPK.y + 80 + u * 40}`} fill="none" stroke={PINK} strokeWidth={10} strokeLinecap="round" opacity={1 - u} /> : null;
        })}
        {/* the mic stand + karaoke mic */}
        <path d={`M${MIC.x - 70} ${MIC.y} L${MIC.x} ${MIC.y - 20} L${MIC.x + 70} ${MIC.y}`} fill="none" stroke={OUT} strokeWidth={12} strokeLinecap="round" />
        <rect x={MIC.x - 7} y={MIC.y - 480} width={14} height={470} rx={7} fill="#8A90A8" stroke={OUT} strokeWidth={5} />
        <g transform={`translate(${MIC.x} ${MIC.y - 520}) rotate(-12)`}>
          <circle r={70} fill={VIOLET} opacity={0.35} filter="blur(18px)" />
          <ArtIcon name="karaoke-mic" s={150} />
        </g>
        {people.map((p, i) => {
          const q = pop(t, T.vols + i * 0.14);
          if (q.o <= 0) return null;
          const hy = p.y - 330 * p.s, hr = 78 * p.s;
          const sway = singing ? Math.sin(t * 5 + i * 2) * 3 : 0;
          return (
            <g key={p.k} opacity={q.o} transform={`translate(${p.x} ${p.y}) scale(${q.s}) rotate(${sway}) translate(${-p.x} ${-p.y})`}>
              {palm && <circle cx={p.x} cy={hy} r={hr * 1.9} fill={RED} opacity={0.4} filter="blur(26px)" />}
              <StoryPerson x={p.x} y={p.y} s={p.s} role={p.role} hair={p.hair} rim={CYANRIM} flip={p.flip} t={t + i} id={`c10${p.k}`}
                pose={palm ? 'shock' : singing ? 'talk' : 'idle'} />
              <Headphones x={p.x} y={hy} r={hr} color="#2BB5C8" />
              {/* the ✖ muted badge on the headphones */}
              {t >= T.mute && (() => {
                const bq = pop(t, T.mute + i * 0.15);
                const bx = p.x + (p.flip ? -1 : 1) * hr * 1.5, by = hy - hr * 0.9;
                return (
                  <g transform={`translate(${bx} ${by}) scale(${bq.s * 1.2})`} opacity={bq.o}>
                    <circle r={46} fill="#2A2F48" stroke="#FFFFFF" strokeWidth={6} />
                    <path d="M-24 -10 H-10 L8 -26 V26 L-10 10 H-24 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
                    <Mark kind="cross" x={26} y={22} r={20} />
                  </g>
                );
              })()}
            </g>
          );
        })}
        {/* the notes: sweet at first, off-key once they can't hear themselves */}
        {singing && Array.from({length: 8}, (_, i) => {
          const u = (((t - T.sing) * 0.7 + i / 8) % 1);
          const src = i % 2 ? WOM : MAN;
          const sx = src.x + (src === MAN ? 60 : -60), sy = src.y - 360 * src.s;
          const wob = offKey * Math.sin(t * 13 + i * 2) * 26;
          const x = sx + (src === MAN ? 1 : -1) * (20 + u * 120) + Math.sin(u * 6 + i) * 30 + wob;
          const y = sy - u * 300 + offKey * Math.sin(t * 9 + i) * 20;
          return <Note key={i} x={x} y={y} s={0.9 + 0.3 * offKey} rot={offKey * Math.sin(t * 7 + i) * 40} color={offKey > 0.5 && i % 3 === 0 ? '#C86AFF' : PINK} o={Math.sin(Math.PI * u)} />;
        })}
        {/* the playback: crooked notes blast out of the speaker */}
        {play && Array.from({length: 7}, (_, i) => {
          const u = (((t - T.play) * 0.9 + i / 7) % 1);
          if (t - T.play < (i / 7) / 0.9 && false) return null;
          const x = SPK.x + 80 + u * 520, y = SPK.y - 60 + Math.sin(u * 9 + i) * 70 - u * 120;
          return <Note key={i} x={x} y={y} s={1.3} rot={Math.sin(t * 15 + i) * 55} color={i % 2 ? RED : PINK} o={Math.sin(Math.PI * u) * clamp01((t - T.play) * 4)} />;
        })}
      </g>
      <Centered t={t} id="c10lab" y={150} size={120} cx={900} words={[{w: 'إحراج', at: T.lab}, {w: 'مصنوع', at: T.lab2, tone: 'gold'}, {w: 'في المختبر', at: T.lab3}]} />
    </g>
  );
};

// ─────────────────────────────── S10 · 619.98 · «الناس اللي نومهم زين، الإحراج عندهم يخف في الصباح… صور المخ»
const V10: PV = {x: 0.72, y: 0.45, s: 1.35};
const LabNight: React.FC<{t: number}> = ({t}) => {
  const v = viewAt(t, [[T.s10, 0.72, 0.46, 1.3], [T.s10 + 0.02, V10.x, V10.y, V10.s, 5]]);
  const X = plateXf(v);
  const moonU = clamp01((t - T.sleepWell + 0.3) / 2.0);
  const sunK = ramp(t, T.morning, 0.9);
  const drain = ramp(t, T.morning + 0.1, 1.1);
  const level = lerp(0.92, 0.18, drain);
  const cardsK = clamp01((t - T.scans) / 0.3);
  const dim = 0.45 * cardsK * fadeOut(t, T.s11 - 0.15, 0.25);
  const breath = Math.sin(t * 1.5);
  const TUBE = {x: 330, y: 930, w: 120, h: 400};
  sfx('fall', 'c10-drain', t, T.morning + 0.1, TUBE.x, 0.1);
  return (
    <g>
      <PlateWorld t={t} src={LAB} id="c10lab10" at={0} dur={1} from={v} to={v} look="natural" />
      <rect x={-20} y={-20} width={1960} height={1120} fill="#0A1240" opacity={0.3 * (1 - sunK)} />
      <rect x={-20} y={-20} width={1960} height={1120} fill="#FFC870" opacity={0.12 * sunK} />
      <g transform={X.tf}>
        {/* the window: moon arcs across, then the sun rises */}
        <defs><clipPath id="c10win"><rect x={668} y={128} width={596} height={300} /></clipPath></defs>
        <g clipPath="url(#c10win)">
          <rect x={668} y={128} width={596} height={300} fill="#FFB060" opacity={0.6 * sunK} />
          {moonU > 0 && moonU < 1 && (
            <g transform={`translate(${lerp(700, 1240, moonU)} ${300 - Math.sin(Math.PI * moonU) * 150})`} opacity={1 - sunK}>
              <circle r={70} fill={ICE} opacity={0.35} filter="blur(16px)" />
              <path d="M18 -40 A44 44 0 1 0 32 32 A36 36 0 1 1 18 -40 Z" fill="#F4F0FF" stroke={OUT} strokeWidth={5} />
            </g>
          )}
          {sunK > 0 && (
            <g transform={`translate(960 ${lerp(470, 300, sunK)})`}>
              <circle r={120} fill="#FFC928" opacity={0.5} filter="blur(26px)" />
              <circle r={58} fill="#FFD84A" stroke={OUT} strokeWidth={6} />
            </g>
          )}
        </g>
        {/* the sleeping volunteer in the lab bed: head on the pillow, blanket breathing */}
        <ellipse cx={1500} cy={640} rx={300} ry={90} fill={BLUE} opacity={0.16 + 0.06 * breath} filter="blur(26px)" />
        <circle cx={1690} cy={560} r={52} fill="#16121F" stroke={CYANRIM} strokeWidth={7} />
        <path d={`M1250 700 Q1280 ${598 - breath * 6} 1420 ${600 - breath * 8} Q1560 ${590 - breath * 6} 1650 618 L1700 640 Q1720 720 1660 740 L1260 760 Q1236 740 1250 700 Z`} fill="#8FB4F0" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
        <path d={`M1300 690 Q1420 ${626 - breath * 6} 1560 640`} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.4} />
      </g>
      {/* the shame tube */}
      <g>
        <rect x={TUBE.x - TUBE.w / 2 - 14} y={TUBE.y - TUBE.h - 14} width={TUBE.w + 28} height={TUBE.h + 28} rx={TUBE.w / 2 + 14} fill={RED} opacity={0.25 * (1 - drain * 0.7)} filter="blur(20px)" />
        <rect x={TUBE.x - TUBE.w / 2} y={TUBE.y - TUBE.h} width={TUBE.w} height={TUBE.h} rx={TUBE.w / 2} fill="#1A1830" stroke={OUT} strokeWidth={9} />
        <clipPath id="c10tube"><rect x={TUBE.x - TUBE.w / 2 + 10} y={TUBE.y - TUBE.h + 10} width={TUBE.w - 20} height={TUBE.h - 20} rx={TUBE.w / 2 - 10} /></clipPath>
        <g clipPath="url(#c10tube)">
          <rect x={TUBE.x - TUBE.w / 2} y={TUBE.y - 10 - (TUBE.h - 20) * level} width={TUBE.w} height={TUBE.h} fill={RED2} />
          <path d={`M${TUBE.x - TUBE.w / 2} ${TUBE.y - 10 - (TUBE.h - 20) * level} q${TUBE.w / 4} ${-8 + Math.sin(t * 6) * 5} ${TUBE.w / 2} 0 t${TUBE.w / 2} 0`} fill="#FF8A96" opacity={0.7} />
          {drain > 0 && drain < 1 && [0, 1, 2].map((i) => <circle key={i} cx={TUBE.x - 20 + i * 20} cy={TUBE.y - 40 - ((t * 140 + i * 50) % 200)} r={6} fill="#FFFFFF" opacity={0.5} />)}
        </g>
        <rect x={TUBE.x - TUBE.w / 2 + 16} y={TUBE.y - TUBE.h + 30} width={14} height={TUBE.h - 60} rx={7} fill="#FFFFFF" opacity={0.3} />
        <NPill text="الإحراج" x={TUBE.x} y={TUBE.y - TUBE.h - 60} size={50} kind="red" id="c10shame" p={(t - T.s10 - 0.05) / 0.3} />
      </g>
      {/* the two brain scans: the night (red spot) → the morning (calm blue) */}
      {dim > 0 && <rect x={-20} y={-20} width={1960} height={1120} fill="#05030F" opacity={dim} />}
      <g opacity={fadeOut(t, T.s11 - 0.15, 0.25)}>
        {[
          {x: 1330, label: 'الليل', red: 1, at: T.scans},
          {x: 640, label: 'الصباح', red: 0, at: T.scans + 0.35},
        ].map((c) => (
          <Pop key={c.label} t={t} at={c.at} x={c.x} y={470}>
            <g transform={`translate(${c.x} 470) scale(1.15) translate(${-c.x} -470)`}><ScanCard t={t} x={c.x} y={470} red={c.red} /></g>
            <NPill text={c.label} x={c.x} y={745} size={52} kind="white" id={`c10scan-${c.label}`} p={(t - c.at - 0.05) / 0.3} />
          </Pop>
        ))}
        {cardsK > 0 && (
          <g opacity={clamp01((t - T.scans - 0.35) / 0.3)}>
            <path d="M1060 470 H910" stroke={OUT} strokeWidth={24} strokeLinecap="round" />
            <path d="M1060 470 H910" stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" />
            <path d="M930 440 L880 470 L930 500" fill="none" stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </g>
    </g>
  );
};
/** a glowing brain-scan card (side view brain outline) with a hot spot: red (1) → calm blue (0) */
const ScanCard: React.FC<{t: number; x: number; y: number; red: number}> = ({t, x, y, red}) => {
  const col = red ? RED : BLUE;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-230} y={-170} width={460} height={340} rx={30} fill={col} opacity={0.3} filter="blur(24px)" />
      <rect x={-220} y={-160} width={440} height={320} rx={28} fill="#0B1030" stroke="#BFE6FF" strokeWidth={7} />
      {Array.from({length: 6}, (_, i) => <path key={i} d={`M-200 ${-120 + i * 50} H200`} stroke="#3A5AA0" strokeWidth={2} opacity={0.5} />)}
      <path d="M-150 30 C-170 -60 -100 -120 -10 -118 C80 -128 160 -80 160 0 C162 50 130 74 90 76 C70 110 30 110 10 86 C-30 100 -80 96 -100 70 C-130 70 -146 56 -150 30 Z" fill="none" stroke="#BFE6FF" strokeWidth={8} />
      <path d="M-60 -80 C-40 -40 -80 -10 -40 20 M40 -100 C20 -60 70 -30 40 10 M100 -40 C80 -10 120 20 90 50" fill="none" stroke="#BFE6FF" strokeWidth={5} opacity={0.6} />
      <circle cx={-10} cy={10} r={56 + 6 * Math.sin(t * 5)} fill={col} opacity={0.55} filter="blur(14px)" />
      <circle cx={-10} cy={10} r={28} fill={red ? '#FF8A96' : '#BFE6FF'} />
    </g>
  );
};
export const S10: React.FC<{t: number}> = ({t}) => <LabNight t={t} />;

// ─────────────────────────────── S11 + S12 · INSIDE: the night's stages → the REM washer
const STEPS: [number, number][] = [[1740, 330], [1640, 500], [1540, 620], [1410, 780], [1260, 620], [1120, 780], [1010, 620], [880, 400], [720, 620], [590, 780], [460, 620], [330, 400], [180, 400]];
const REM = {x0: 1010, x1: 880, y: 400}; // the highlighted REM step (between STEPS[6] → [7] … [8])
const hypnoD = () => {
  let d = `M${STEPS[0][0]} ${STEPS[0][1]}`;
  for (let i = 1; i < STEPS.length; i++) d += ` H${STEPS[i][0]} V${STEPS[i][1]}`;
  return d;
};
const HYP = hypnoD();
/** the closed eyelids that dart under the lid (REM) */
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
        </g>
      ))}
    </g>
  );
};
const Hypno: React.FC<{t: number}> = ({t}) => {
  const draw = ramp(t, T.stage - 0.1, 1.0, ease.out);
  const lit = clamp01((t - T.rem) / 0.25);
  const glide = ramp(t, T.s12 - 0.05, 0.9);
  const [cx, cy, z] = [lerp(960, (REM.x0 + REM.x1) / 2, glide), lerp(540, REM.y, glide), lerp(1, 2.4, glide)];
  const o = 1 - clamp01((t - T.s12 - 0.4) / 0.45);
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
        </g>
      )}
      <Eyes t={t} x={(REM.x0 + REM.x1) / 2} y={REM.y - 120} s={1} o={lit * (1 - glide)} />
    </g>
  );
};

/** the code-drawn REM washer (front-loader): local unit = h/1000; body ±410 × ±500, door centre (0, 120) */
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
      {/* knob */}
      <circle cx={-260} cy={-400} r={62} fill="#D8DEEA" stroke={OUT} strokeWidth={12} />
      <circle cx={-260} cy={-400} r={40} fill="#F4F7FC" />
      <path d={`M-260 -400 L${-260 + 34 * Math.sin(t * 0.8)} ${-400 - 34 * Math.cos(t * 0.8)}`} stroke={OUT} strokeWidth={10} strokeLinecap="round" />
      {[-110, -40].map((bx) => <circle key={bx} cx={bx} cy={-400} r={22} fill="#B8C4DA" stroke={OUT} strokeWidth={8} />)}
      {/* display + the cycle bar */}
      <rect x={20} y={-450} width={320} height={100} rx={18} fill="#0E1430" stroke={OUT} strokeWidth={10} />
      <rect x={40} y={-418} width={280} height={36} rx={10} fill="#1E2A50" />
      {bar > 0 && <rect x={40} y={-418} width={280 * bar} height={36} rx={10} fill={barRed > 0.5 ? RED2 : CYAN} />}
      {bar > 0 && <rect x={40} y={-418} width={280 * bar} height={36} rx={10} fill={barRed > 0.5 ? RED : CYAN} opacity={0.5} filter="blur(8px)" />}
      {crack > 0 && <path d="M190 -432 L172 -404 L198 -394 L176 -366" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinejoin="round" opacity={crack} />}
      <rect x={-410} y={-500} width={820} height={1000} rx={60} fill="url(#c10wsweep)" opacity={0.6} />
    </g>
  );
};
/** the drum interior inside the door (screen coordinates): steel drum + water + swirl; heat = red bleeding into it */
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
        {/* the swirl (turns with the drum) */}
        <g transform={`rotate(${spin * 1.4} ${cx} ${cy})`}>
          {[0, 1, 2].map((i) => (
            <path key={i} transform={`rotate(${i * 120} ${cx} ${cy})`} d={`M${cx + r * 0.78} ${cy} A${r * 0.78} ${r * 0.78} 0 0 1 ${cx} ${cy + r * 0.78}`} fill="none" stroke="#DFF4FF" strokeWidth={r * 0.05} strokeLinecap="round" opacity={0.55} />
          ))}
          {heat > 0 && [0, 1, 2].map((i) => {
            const k = 0.25 + 0.6 * (1 - drain);
            return <path key={`h${i}`} transform={`rotate(${i * 120 + 40} ${cx} ${cy})`} d={`M${cx + r * 0.85 * k} ${cy} Q${cx + r * 0.6 * k} ${cy + r * 0.7 * k} ${cx} ${cy + r * 0.5 * k} Q${cx - r * 0.25 * k} ${cy + r * 0.3 * k} ${cx - r * 0.05} ${cy}`} fill="none" stroke={RED} strokeWidth={r * 0.09} strokeLinecap="round" opacity={0.85 * heat} />;
          })}
        </g>
        {drain > 0 && <circle cx={cx} cy={cy} r={r * 0.12} fill={RED} opacity={0.6 * heat} filter="blur(6px)" />}
        {drain > 0 && <circle cx={cx} cy={cy} r={r * 0.09} fill="#0C1430" stroke={CYAN} strokeWidth={r * 0.025} opacity={Math.min(1, drain * 3)} />}
        {heat > 0 && <rect x={cx - r} y={cy - r} width={r * 2} height={r * 2} fill={RED} opacity={0.22 * heat} />}
        {children}
      </g>
    </g>
  );
};
/** the door on top: chrome ring + glass; open 0..1 swings it on its left hinge */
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
/** drum spin angle (deg) for a speed profile: ramps up at a, full from a+up, slows from b to b+down */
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

// the chemical: a tiny red node → a red tube with a valve → into the drum (S12, fading in S13)
const NODE = {x: 470, y: 270};
const Chem: React.FC<{t: number; tx: number; ty: number; o: number}> = ({t, tx, ty, o}) => {
  if (o <= 0.01) return null;
  const nq = pop(t, T.part);
  const tubeK = ramp(t, T.part + 0.15, 0.5, ease.out);
  const shut = ramp(t, T.stop, 0.3, ease.out);
  const grey = ramp(t, T.nora + 0.6, 0.5);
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
          {/* drops flowing in until the valve shuts */}
          {tubeK >= 1 && Array.from({length: 4}, (_, i) => {
            const u = ((t * 0.9 + i / 4) % 1);
            const before = u < 0.35;
            if (shut > 0.5 && !before) return null;
            if (shut > 0.5 && t - T.stop > 0.6) return null;
            const p0: [number, number] = u < 0.35 ? [lerp(NODE.x, V.x, u / 0.35), NODE.y] : [lerp(V.x, tx, (u - 0.35) / 0.65), lerp(NODE.y, ty, ((u - 0.35) / 0.65) ** 2)];
            return <circle key={i} cx={p0[0]} cy={p0[1]} r={10} fill="#FFD0D8" opacity={1 - grey} />;
          })}
          {/* the valve wheel */}
          <g transform={`translate(${V.x} ${V.y}) rotate(${shut * 90})`}>
            <circle r={44} fill="#3A3F58" stroke={OUT} strokeWidth={8} />
            <path d="M-34 0 H34 M0 -34 V34" stroke="#C8D2E6" strokeWidth={10} strokeLinecap="round" />
            <circle r={12} fill={GOLD} stroke={OUT} strokeWidth={5} />
          </g>
        </g>
      )}
      {nq.o > 0 && (
        <g transform={`translate(${NODE.x} ${NODE.y}) scale(${nq.s})`} opacity={nq.o}>
          <circle r={80} fill={col} opacity={0.4 + 0.15 * Math.sin(t * 6)} filter="blur(18px)" />
          <circle r={40} fill={col} stroke={OUT} strokeWidth={8} />
          <circle cx={-12} cy={-12} r={10} fill="#FFFFFF" opacity={0.6} />
        </g>
      )}
      <NPill text="النورأدرينالين" x={V.x - 150} y={V.y + 115} size={50} kind="red" id="c10nora" p={(t - T.nora) / 0.3} />
    </g>
  );
};
const W12 = {x: 1080, y: 600, h: 540};
// S11 · 626.44 · «السر في مرحلة اسمها نوم حركة العين السريعة»
const MindBlue: React.FC<{t: number}> = ({t}) => <MindWorld t={t} id="c10mindb" tone="blue" calm={0.65} />;
const S11World: React.FC<{t: number}> = ({t}) => (
  <g>
    <MindBlue t={t} />
    <Hypno t={t} />
    <g opacity={fadeOut(t, T.s12 + 0.05, 0.25)}>
      <NPill text="نوم حركة العين السريعة" x={(REM.x0 + REM.x1) / 2} y={160} size={52} kind="cyan" id="c10rem" p={(t - T.rem - 0.05) / 0.3} />
    </g>
  </g>
);
export const S11: React.FC<{t: number}> = ({t}) => {
  const v = V10;
  const X = plateXf(v);
  const [hx, hy] = X.pt(1690, 560);
  const P = {at: T.s11, dur: 0.9, x: hx, y: hy, r: 52 * v.s};
  const inPortal = t < T.s11 + 0.9;
  return (
    <g>
      {inPortal && <g transform={portalT(t, P)}><LabNight t={t} /></g>}
      <HeadPortal t={t} id="c10portal11" {...P} rim={CYAN}>
        <S11World t={t} />
      </HeadPortal>
    </g>
  );
};
// S12 · 629.82 · «في هالمرحلة، جزء صغير في مخك يوقف إفراز مادة اسمها النورأدرينالين»
const MachineS12: React.FC<{t: number; chemO?: number}> = ({t, chemO = 1}) => {
  const rise = ramp(t, T.s12 + 0.2, 0.6, ease.out);
  const ro = clamp01((t - T.s12 - 0.15) / 0.2);
  const y = W12.y + (1 - rise) * 300;
  const D = doorGeo(W12.x, y, W12.h);
  const spin = t * 30;
  sfx('sparkle', 'c10-washer', t, T.s12 + 0.25, W12.x, 0.1);
  return (
    <g>
      {ro > 0 && (
        <g opacity={ro}>
          <ellipse cx={W12.x} cy={W12.y + W12.h / 2 + 20} rx={420} ry={70} fill={CYAN} opacity={0.3} filter="blur(20px)" />
          <path d={`M${W12.x - 440} ${W12.y + W12.h / 2 + 20} H${W12.x + 440}`} stroke="#E8FFFF" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
          <WasherBody t={t} x={W12.x} y={y} h={W12.h} />
          <Drum t={t} id="d12" cx={D.cx} cy={D.cy} r={D.r} spin={spin} />
          <WasherDoor cx={D.cx} cy={D.cy} R={D.R} r={D.r} />
        </g>
      )}
      <Chem t={t} tx={W12.x - W12.h * 0.3} ty={W12.y - W12.h * 0.5 + 10} o={chemO} />
    </g>
  );
};
export const S12: React.FC<{t: number}> = ({t}) => (
  <g>
    <MindBlue t={t} />
    <Hypno t={t} />
    <MachineS12 t={t} />
  </g>
);

// ─────────────────────────────── S13 ★ THE WASH · 635.08 · «يفك الارتباط بين الذكرى والشعور… الذكرى تبقى، بس الحرقة تروح»
const W13 = {x: 760, y: 460, h: 820};
const OUT13 = {x: 1390, y: 430};
export const S13: React.FC<{t: number}> = ({t}) => {
  // the camera glides from the S12 framing to the close door
  const k = ramp(t, T.s13, 0.65);
  const wx = lerp(W12.x, W13.x, k), wy = lerp(W12.y, W13.y, k), wh = lerp(W12.h, W13.h, k);
  const push = 1 + 0.06 * ramp(t, T.s13 + 0.7, 2.8) - 0.05 * ramp(t, T.open, 0.6);
  const D = doorGeo(wx, wy, wh);
  // the door: opens for the card, shuts (thud), swings open on the payoff
  const open = Math.max(ramp(t, T.s13, 0.15) * (1 - ramp(t, T.s13 + 0.5, 0.18, ease.in)), ramp(t, T.open, 0.35, ease.out));
  const spin = spinAt(t, T.snap, T.hush - 0.25, 0.45, 0.35, 460);
  const heat = 1 - ramp(t, T.bleed, 1.25);
  const drain = clamp01((t - T.bleed) / 0.3) * (1 - clamp01((t - T.hush) / 0.3));
  // the card: flies in → tumbles in the drum → floats out blue
  const inK = ramp(t, T.s13 + 0.05, 0.45, ease.out);
  const outK = ramp(t, T.open + 0.08, 0.7);
  const inside = t < T.open + 0.08;
  const [fx, fy] = [lerp(1560, D.cx, inK), lerp(150, D.cy, inK)];
  const cardRot = inside ? spin * 0.55 + Math.sin(t * 3) * 6 * (1 - inK) - 12 * (1 - inK) : lerp(spin * 0.55 % 360 > 180 ? (spin * 0.55 % 360) - 360 : spin * 0.55 % 360, 0, ease.out(outK)) * (1 - outK) - 4 * outK + Math.sin(t * 1.6) * 2 * outK;
  const orb = inside && t > T.snap ? D.r * 0.12 : 0;
  const cx = inside ? fx + Math.cos(spin * 0.017) * orb : lerp(D.cx, OUT13.x, outK);
  const cy = inside ? fy + Math.sin(spin * 0.017) * orb : lerp(D.cy, OUT13.y, outK) - Math.sin(Math.PI * outK) * 40;
  const cw = inside ? lerp(150, D.r * 1.2, inK) : lerp(D.r * 1.2, 440, outK);
  const blue = clamp01(1 - heat) * (inside ? 0.6 : 1);
  const flameS = t < T.open ? 0.3 + 0.7 * heat : t < T.ember ? 0.22 : 0;
  // the chain snaps
  const chained = t < T.snap;
  const snapU = clamp01((t - T.snap) / 0.55);
  // the last ember → steam
  const emU = clamp01((t - T.ember) / 0.9);
  const ch = cw * 0.68;
  const emX = cx + cw * 0.3, emY = cy - ch / 2 + 8;
  sfx('thump', 'c10-door-shut', t, T.s13 + 0.6, D.cx, 0.02);
  sfx('swish', 'c10-door-open', t, T.open, D.cx, 0.15);
  const card = (
    <g>
      <MemCard t={t} id="c10wash" kind="class" x={cx} y={cy} w={cw} rot={cardRot} heat={heat} blue={blue} flame={0} />
      {/* flame on the card, chained to it until the snap */}
      <g transform={`rotate(${cardRot} ${cx} ${cy})`}>
        <Flame t={t} x={cx + cw * 0.3} y={cy - ch / 2 + 8} s={(cw / 300) * flameS} seed={3} />
        {chained && Array.from({length: 7}, (_, i) => {
          const u = i / 6;
          const x = lerp(cx - cw * 0.42, cx + cw * 0.3, u), y = lerp(cy + ch * 0.4, cy - ch / 2 + 4, u) + Math.sin(u * Math.PI) * 14;
          return <ellipse key={i} cx={x} cy={y} rx={cw * 0.045} ry={cw * 0.028} transform={`rotate(${i % 2 ? 60 : -30} ${x} ${y})`} fill="none" stroke={OUT} strokeWidth={cw * 0.026} />;
        })}
        {chained && Array.from({length: 7}, (_, i) => {
          const u = i / 6;
          const x = lerp(cx - cw * 0.42, cx + cw * 0.3, u), y = lerp(cy + ch * 0.4, cy - ch / 2 + 4, u) + Math.sin(u * Math.PI) * 14;
          return <ellipse key={`r${i}`} cx={x} cy={y} rx={cw * 0.045} ry={cw * 0.028} transform={`rotate(${i % 2 ? 60 : -30} ${x} ${y})`} fill="none" stroke="#C0283C" strokeWidth={cw * 0.013} />;
        })}
      </g>
    </g>
  );
  return (
    <g>
      <MindBlue t={t} />
      <g opacity={1 - k}><Chem t={t} tx={W12.x - W12.h * 0.3} ty={W12.y - W12.h * 0.5 + 10} o={1} /></g>
      <g transform={`translate(${D.cx} ${D.cy}) scale(${push}) translate(${-D.cx} ${-D.cy})`}>
        <WasherBody t={t} x={wx} y={wy} h={wh} bar={t > T.snap ? clamp01((t - T.snap) / 2.5) : 0} />
        <Drum t={t} id="d13" cx={D.cx} cy={D.cy} r={D.r} spin={spin} heat={heat} drain={drain}>
          {inside && inK >= 1 && card}
        </Drum>
        {/* the snapped chain links fly apart */}
        {snapU > 0 && snapU < 1 && Array.from({length: 7}, (_, i) => {
          const a = rand(i * 5 + 1) * Math.PI * 2, d = 40 + rand(i * 3) * 200;
          return <ellipse key={i} cx={D.cx + Math.cos(a) * d * ease.out(snapU)} cy={D.cy + Math.sin(a) * d * ease.out(snapU) + 80 * snapU * snapU} rx={14} ry={9} transform={`rotate(${snapU * 400 + i * 50} ${D.cx + Math.cos(a) * d * ease.out(snapU)} ${D.cy + Math.sin(a) * d * ease.out(snapU)})`} fill="none" stroke="#C0283C" strokeWidth={6} opacity={1 - snapU} />;
        })}
        {snapU > 0 && snapU < 0.4 && <circle cx={D.cx} cy={D.cy} r={30 + 200 * snapU} fill="#FFFFFF" opacity={0.6 * (1 - snapU / 0.4)} filter="blur(10px)" />}
        <WasherDoor cx={D.cx} cy={D.cy} R={D.R} r={D.r} open={open} glow={heat > 0.5 ? RED : CYAN} />
        {inside && inK < 1 && card}
      </g>
      {!inside && (
        <g>
          <circle cx={cx} cy={cy} r={300} fill={BLUE} opacity={0.22 * outK} filter="blur(50px)" />
          {card}
          {outK > 0.3 && Array.from({length: 6}, (_, i) => {
            const a = (i / 6) * Math.PI * 2 + t * 0.6;
            const tw = Math.max(0, Math.sin(t * 3 + i * 1.7));
            return <Sparkle key={i} x={cx + Math.cos(a) * 250} y={cy + Math.sin(a) * 180} r={10 + 14 * tw} o={tw * clamp01((outK - 0.3) / 0.3)} color="#DFF4FF" />;
          })}
          {/* the last ember drops off and puffs into steam */}
          {emU > 0 && emU < 1 && (
            <g>
              <circle cx={emX} cy={emY + 70 * ease.in(clamp01(emU / 0.35))} r={12 * (1 - clamp01((emU - 0.35) / 0.1))} fill={RED} />
              {emU > 0.35 && [0, 1, 2].map((i) => {
                const s = clamp01((emU - 0.35 - i * 0.08) / 0.55);
                return s > 0 ? <circle key={i} cx={emX + (i - 1) * 30} cy={emY + 60 - s * 90 - i * 14} r={20 + s * 40} fill="#E8F2FF" opacity={0.55 * (1 - s)} /> : null;
              })}
            </g>
          )}
        </g>
      )}
      <RevealRing t={t} at={T.open + 0.12} x={OUT13.x} y={OUT13.y} r={320} color="#BFE6FF" boom={false} />
      <NPill text="الذكرى تبقى" x={OUT13.x} y={OUT13.y + 225} size={52} kind="white" id="c10stays" p={(t - T.open - 0.3) / 0.3} />
      <Flash t={t} at={T.snap} strength={0.15} />
    </g>
  );
};

// ─────────────────────────────── S14 · 640.62 · «أما اللي نومهم متقطع… الإحراج يظل يعيد نفسه»
const W14 = {x: 1000, y: 520, h: 660};
const OUT14 = {x: 1560, y: 470};
const WashS14: React.FC<{t: number}> = ({t}) => {
  const k = ramp(t, T.s14 - 0.05, 0.6);
  const wx = lerp(W13.x, W14.x, k), wy = lerp(W13.y, W14.y, k), wh = lerp(W13.h, W14.h, k);
  const jud = t >= T.ring ? Math.sin((t - T.ring) * 60) * 10 * Math.exp(-(t - T.ring) * 4) : 0;
  const D = doorGeo(wx + jud, wy, wh);
  const spin = spinAt(t, T.s14 + 0.55, T.ring, 0.3, 0.25, 520);
  const bar = t < T.s14 + 0.55 ? 0 : Math.min(0.45, (Math.min(t, T.ring) - (T.s14 + 0.55)) * 0.5);
  const crack = clamp01((t - T.ring - 0.25) / 0.15);
  const open = Math.max(ramp(t, T.s14, 0.15) * (1 - ramp(t, T.s14 + 0.4, 0.15, ease.in)), ramp(t, T.out, 0.2, ease.out));
  const inK = ramp(t, T.s14 + 0.05, 0.4, ease.out);
  const outK = ramp(t, T.out + 0.05, 0.5);
  const inside = t < T.out + 0.05;
  // the ⟳ loop: back into the drum and out again
  const loopU = t >= T.loop ? (t - T.loop) / 0.95 : 0;
  const LC = {x: (D.cx + OUT14.x) / 2, y: (D.cy + OUT14.y) / 2 - 30, rx: (OUT14.x - D.cx) / 2 + 40, ry: 210};
  const trackK = ramp(t, T.loop - 0.1, 0.35, ease.out);
  let cx: number, cy: number, cw: number;
  if (inside) {
    cx = lerp(1700, D.cx, inK); cy = lerp(160, D.cy, inK); cw = lerp(130, D.r * 1.2, inK);
  } else if (loopU <= 0) {
    cx = lerp(D.cx, OUT14.x, outK); cy = lerp(D.cy, OUT14.y, outK) - Math.sin(Math.PI * outK) * 50; cw = lerp(D.r * 1.2, 300, outK);
  } else {
    const a = -Math.atan2(OUT14.y - LC.y, (OUT14.x - LC.x)) + loopU * Math.PI * 2;
    cx = LC.x + Math.cos(a) * LC.rx; cy = LC.y - Math.sin(a) * LC.ry;
    const nearDoor = Math.max(0, -Math.cos(a));
    cw = lerp(300, D.r * 1.1, nearDoor);
  }
  const cardRot = inside ? spin * 0.5 : Math.sin(t * 7) * 6;
  const cq = pop(t, T.ring);
  const ringing = t >= T.ring && t < T.ring + 1.4;
  sfx('thump', 'c10-door-shut14', t, T.s14 + 0.5, D.cx, 0.02);
  sfx('thump', 'c10-crack', t, T.ring + 0.25, D.cx, 0.02);
  sfx('whoosh', 'c10-out14', t, T.out + 0.05, OUT14.x, 0.2);
  sfx('swish', 'c10-loop1', t, T.loop, LC.x, 0.1);
  sfx('swish', 'c10-loop2', t, T.loop + 0.5, LC.x, 0.1);
  const card = <MemCard t={t} id="c10wash14" kind="shop" x={cx} y={cy} w={cw} rot={cardRot} heat={1} flame={1} />;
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
      <Drum t={t} id="d14" cx={D.cx} cy={D.cy} r={D.r} spin={spin} heat={0.25}>
        {inside && inK >= 1 && card}
      </Drum>
      <WasherDoor cx={D.cx} cy={D.cy} R={D.R} r={D.r} open={open} glow={RED} />
      {(!inside || inK < 1) && card}
      {/* the alarm clock jolts in and rings */}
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
export const S14: React.FC<{t: number}> = ({t}) => <WashS14 t={t} />;

// ─────────────────────────────── S15 · 646.04 · reverse portal → «يعني النوم مو بس راحة. النوم حرفياً غسالة للمشاعر»
const V15: PV = {x: 0.493, y: 0.683, s: 1.75};
export const S15: React.FC<{t: number}> = ({t}) => {
  const X = plateXf(V15);
  const [hx, hy] = X.pt(HEAD.x, HEAD.y);
  const hr = HEAD.r * V15.s;
  const P = {at: T.s15, dur: 0.8, x: hx, y: hy, r: hr, reverse: true};
  const inPortal = t < T.s15 + 0.8;
  const winO = clamp01((t - T.s15 - 0.6) / 0.3);
  const bright = ramp(t, T.w2, 0.4);
  const asideK = ramp(t, T.aside, 0.45);
  const [px, py] = [lerp(hx - 40, 1700, asideK), lerp(hy - 300, 330, asideK)];
  const D = {cx: hx, cy: hy, r: hr * 0.78};
  return (
    <g>
      <g transform={inPortal ? portalT(t, P) : undefined}>
        <BedPlate t={t} id="c10bed15" v={V15} lamp={0} moon={1} />
        <g transform={X.tf}>
          <Bedside t={t} />
          <ellipse cx={BEDX + 40} cy={BEDY - 190} rx={360} ry={120} fill={BLUE} opacity={0.2 + 0.08 * Math.sin(t * 2)} filter="blur(30px)" />
          <YouPerson t={t} id="c10lie15" x={BEDX} y={BEDY} s={BEDS} lie flip rim={BLUE} />
        </g>
        {/* the round head = the washer's door: a blue drum turning inside */}
        {winO > 0 && (
          <g opacity={winO}>
            <circle cx={hx} cy={hy} r={hr * (1.8 + 0.5 * bright)} fill={CYAN} opacity={0.25 + 0.3 * bright} filter="blur(24px)" />
            <Drum t={t} id="d15" cx={D.cx} cy={D.cy} r={D.r} spin={t * 160} />
            <circle cx={hx} cy={hy} r={hr * 0.89} fill="none" stroke="#C8D2E6" strokeWidth={hr * 0.2} />
            <circle cx={hx} cy={hy} r={hr} fill="none" stroke={OUT} strokeWidth={6} />
            <circle cx={hx} cy={hy} r={D.r} fill="none" stroke={OUT} strokeWidth={5} />
            <path d={`M${hx - D.r * 0.6} ${hy - D.r * 0.3} A${D.r * 0.7} ${D.r * 0.7} 0 0 1 ${hx - D.r * 0.15} ${hy - D.r * 0.66}`} fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
          </g>
        )}
        {bright > 0 && Array.from({length: 7}, (_, i) => {
          const u = ((t - T.w2) * 0.6 + i / 7) % 1;
          return <circle key={i} cx={hx + Math.sin(u * 6 + i * 2) * 50 + (i - 3) * 16} cy={hy - hr - u * 330} r={10 + rand(i) * 14} fill="none" stroke={ICE} strokeWidth={5} opacity={Math.sin(Math.PI * u) * bright} />;
        })}
      </g>
      {inPortal && (
        <HeadPortal t={t} id="c10portal15" {...P} rim={CYAN}>
          <WashS14 t={t} />
        </HeadPortal>
      )}
      <g transform={`translate(${px} ${py}) scale(${lerp(1, 0.78, asideK)}) translate(${-px} ${-py})`} opacity={lerp(1, 0.75, asideK)}>
        <NPill text="راحة" x={px} y={py} size={56} kind={asideK > 0.5 ? 'grey' : 'white'} id="c10rest" p={(t - T.rest) / 0.3} />
      </g>
      <Centered t={t} id="c10wash15" y={170} size={130} cx={1060} words={[{w: 'النوم', at: T.w1}, {w: 'غسالة', at: T.w2, tone: 'gold'}, {w: 'للمشاعر', at: T.w3}]} />
    </g>
  );
};

// ─────────────────────────────── S16 · 650.18 · back to the board: the moon snaps into socket 9
export const S16: React.FC<{t: number}> = ({t}) => {
  const P = {...BOARD, t, id: 'c10b16'} as BrainBoardProps;
  const [sx, sy] = socketXY(9, P);
  const q = pop(t, T.chase);
  const calm = ramp(t, T.snap9 + 0.05, 0.3);
  const away = ramp(t, T.snap9 + 0.3, 0.6, ease.in);
  const shake = t < T.snap9 ? Math.sin(t * 40) * 6 : 0;
  const cx = sx + 230 - 520 * away, cy = sy + 190 + 120 * away;
  sfx('tease', 'c10-chase', t, T.chase, cx, 0.1);
  return (
    <g transform={brainCamT(t, P)}>
      <NightSky t={t} id="c10b16-sky" />
      <GridFloor id="c10b16-floor" t={t} wide />
      <BrainBoard {...P} />
      {q.o > 0 && (
        <g transform={`translate(${cx + shake} ${cy}) scale(${q.s * (1 - 0.5 * away)})`} opacity={q.o * (1 - away)}>
          <MemCard t={t} id="c10b16card" kind="class" x={0} y={0} w={210} rot={-8 + shake} heat={1 - calm} blue={calm} flame={1 - calm} />
        </g>
      )}
    </g>
  );
};
