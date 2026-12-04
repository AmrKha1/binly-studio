// Custom shots for C11 (builder-owned, AZTIKA) — «نداء الفراغ», the climax.
// Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter
// provides them; NightShots joins, drifts and pins the host).
// SAFETY (owner rule, absolute): nobody falls, jumps, leans over or turns the wheel — «أنت» stands upright in the middle
// of the walkway and always STEPS BACK; «نط» is only a faint red whisper that the gold reflex answers; the end is warm.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, lerp, noise1, popRef, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, GridFloor, NPill, NightSky, RevealRing, Sparkle, WordPop, YearBadge, textWidth} from '../../../kit/night';
import {Bokeh, Bubble, CountNumber, Flash, Mark, Rays, Stamp} from '../../../kit/night-fx';
import {Flag, HoloRing, RoomWorld, StoryPerson} from '../../../kit/night-worlds';
import {CloudWorld} from '../../../kit/night-props';
import {LabWorld, PlateFx, PlateWorld} from '../../../kit/night-places';
import {NightMap, nightProj} from '../../../kit/night-maps';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {ArtIcon, BrainBoard, BrainBoardProps, MindWorld, NeuronPath, YouPerson, YouPose, brainCamT, socketXY} from '../shared';
import {OUT} from '../shared/util';
import boardJson from '../../../../videos/ar-weird-brain/board.json';

// ── cues (tools/cue.mjs) ─────────────────────────────────────────────────────────────────────────────────────────────
const T = {
  s1: 653.96,       // «نداء الفراغ»
  nida: 654.0,      // «نداء»
  faragh: 654.8,    // «الفراغ»
  unlock: 655.2,    // «وصلنا» 655.30 (board.json unlockAt)
  s2: 656.06,       // «واقف فوق جسر عالي»
  bridgeW: 656.86,  // «جسر»
  balcony: 657.9,   // «بلكونة» 658.04
  boat: 659.2,      // «حافة قارب» 659.31
  sudden: 660.3,    // «وفجأة»
  whisper: 661.9,   // «"وش لو نطيت؟"» 661.96
  back: 662.45,     // he steps back
  s3: 662.88,       // «أو وانت تسوق»
  drive: 663.5,     // «تسوق» 663.60
  wheel: 665.0,     // «"وش لو لفيت الدركسون؟"» 665.06
  french: 666.25,   // «الفرنسيين» 666.35
  nida2: 668.2,     // «نداء» 668.28
  faragh2: 668.85,  // «الفراغ» 668.92
  s4: 669.4,        // «ولفترة طويلة»
  people: 670.45,   // «الناس افترضت» 670.50
  sure: 672.55,     // «أكيد» 672.66
  ideas: 673.5,     // «أفكار» 673.60
  s5: 674.34,       // «سنة 2012»
  year: 674.45,
  florida: 676.3,   // «جامعة ولاية فلوريدا» 676.40
  s6: 678.14,       // «جينيفر هيمز»
  study: 679.45,    // «يدرسونه» 679.50
  first: 680.85,    // «لأول مرة» 680.90
  s7: 681.8,        // «سألوا 431 طالب جامعي»
  count: 681.85,
  students: 683.4,  // «طالب» 683.46
  s8: 684.86,       // «والنتيجة صدمت الكل»
  shock: 685.5,     // «صدمت» 685.56
  half: 686.25,     // «حوالي نص» 686.30
  never: 687.85,    // «عمرهم ما فكروا» 687.88
  urge: 691.1,      // «هالدافع جاهم» 691.12
  s9: 691.82,       // «يعني هو شعور شائع جداً»
  common: 692.65,   // «شائع» 692.72
  nas: 693.75,      // «ناس» 693.80
  tabi: 694.05,     // «طبيعيين» 694.08
  tamam: 694.6,     // «تماماً» 694.64
  s10: 695.16,      // «طيب وش تفسيره؟»
  best: 696.35,     // «هنا أجمل جزء» 696.39
  s11: 698.34,      // «تخيل نفسك واقف على الحافة»
  slow: 700.15,     // «قبل حتى ما تفكر» 700.20
  reflex: 701.45,   // «غريزة البقاء» 701.50
  yank: 702.8,      // «تسحبك خطوة لورا» 702.84
  act: 704.35,      // «جسمك تصرّف» 704.40
  before: 705.35,   // «قبل عقلك» 705.40
  s12: 706.04,      // «وبعدها بجزء من الثانية»
  aware: 707.7,     // «عقلك الواعي» 707.78
  look: 709.4,      // «يحاول يفهم» 709.46
  ask: 710.35,      // «ويسأل: ليش رجعت فجأة؟» 710.36
  s13: 712.55,      // «وما يلقى جواب»
  note: 714.15,     // «"أكيد لأني كنت أبي أنط"» 714.18
  signal: 716.6,    // «إشارة النجاة» 716.68
  slap: 717.1,
  glitch: 718.15,   // «رغبة في القفز» 718.20
  s14: 719.24,      // «والباحثين سمّوا دراستهم»
  named: 720.1,     // «سمّوا» 720.12
  t1: 722.35,       // «الرغبة في القفز» 722.40
  t2: 724.0,        // «تؤكد» 724.06
  t3: 724.65,       // «الرغبة في الحياة» 724.70
  life: 725.15,     // «الحياة» 725.20
  s15: 725.66,      // «يعني الصوت اللي تسمعه فوق الجسر»
  cross: 727.5,     // «مو صوت يدفعك» 727.54
  lift: 728.1,
  s16: 728.94,      // «هو صوت جسمك»
  ecg: 729.05,
  scream: 730.25,   // «يصرخ» 730.28
  ana: 730.7,       // «أنا» 730.72
  abi: 731.1,       // «أبي» 731.12
  snap: 731.45,     // board.json items[9].at
  aish: 731.55,     // «أعيش» 731.59
  s17: 731.96,      // «ولو كانت هالأفكار»
  thoughts: 732.7,  // «هالأفكار» 732.76
  constant: 733.6,  // «بشكل مستمر» 733.66
  anytime: 734.9,   // «في أي وقت» 734.93
  notHigh: 735.95,  // «مو بس فوق مكان عالي» 736.01
  s18: 737.22,      // «فهذا موضوع ثاني»
  talk: 738.45,     // «يستاهل تكلّم» 738.46
  trust: 739.55,    // «أحد تثق فيه» 739.64
  door: 740.55,
  expert: 740.9,    // «أو مختص» 741.06
  end: 741.44,
};

const W = 1920;
const GOLD = '#FCC018', RED = '#FF3B55', CYAN = '#57D9FA', BLUE = '#5AA8FF', GREEN = '#2BD17E', TEAL = '#1B7F8C';
const BRIDGE = 'ar-weird-brain/bg/bridge-night.jpg';
const HIGHWAY = 'ar-weird-brain/bg/highway-night.jpg';
const BALCONY = 'ar-weird-brain/bg/balcony-night.jpg';
const BOARD = boardJson as unknown as Omit<BrainBoardProps, 't' | 'id'>;

// ── small helpers ────────────────────────────────────────────────────────────────────────────────────────────────────
const pp = (t: number, at: number) => (t - at) / 0.3;
const pop = (t: number, at: number) => (t < at ? {s: 0, o: 0} : popRef(clamp01((t - at) / 0.3)));
/** an element that pops in at `at` around (x, y); optional exit (shrinks away) */
const Pop: React.FC<{t: number; at: number; x: number; y: number; out?: number; children: React.ReactNode}> = ({t, at, x, y, out, children}) => {
  const q = pop(t, at);
  const k = out !== undefined ? 1 - ease.in(clamp01((t - out) / 0.3)) : 1;
  const o = q.o * k;
  if (o <= 0.01) return null;
  return <g transform={`translate(${x} ${y}) scale(${q.s * (0.6 + 0.4 * k)}) translate(${-x} ${-y})`} opacity={o}>{children}</g>;
};
/** a WordPop centred on cx */
const CenterPop: React.FC<{t: number; id: string; words: {w: string; at: number; tone?: 'white' | 'gold' | 'red'}[]; y: number; size: number; cx?: number; out?: number}> = ({t, id, words, y, size, cx = 960, out}) => {
  const gap = size * 0.2;
  const total = words.reduce((s, w) => s + textWidth(w.w, size), 0) + gap * (words.length - 1);
  return <WordPop t={t} id={id} words={words} y={y} size={size} right={cx + total / 2} gap={gap} out={out} />;
};
const beatK = (t: number, beats: number[], tau = 0.16) => beats.reduce((m, b) => (t >= b ? Math.max(m, Math.exp(-(t - b) / tau)) : m), 0);

/** the red WHISPER WAVE — the hook's voice as three flickering sound arcs (centre x, y; ≈ 90 px wide at s 1) */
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

/** a faint red whisper bubble (thin outline, ~55 % opacity, wobbling, glitch flicker) — the «نط» thought */
const Whisper: React.FC<{t: number; at: number; out: number; text: string; x: number; y: number; hx: number; hy: number; id: string}> = ({t, at, out, text, x, y, hx, hy, id}) => {
  if (t < at) return null;
  const size = 56;
  const w = textWidth(text, size) + 80, h = 110;
  const age = t - at;
  const k = out !== undefined && t >= out ? clamp01((t - out) / 0.6) : 0;
  const els: React.ReactNode[] = [];
  if (k < 1) {
    const inn = ease.out(clamp01(age / 0.3));
    const wob = Math.sin(t * 7) * 4;
    const split = age < 0.12 || noise1(t * 11, 4) > 0.72;
    const o = 0.7 * inn * (1 - k) * (0.85 + 0.15 * noise1(t * 17, 2));
    els.push(
      <g key="b" opacity={o} transform={`translate(${x} ${y + wob}) rotate(${Math.sin(t * 3) * 2})`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill="#2A0614" opacity={0.6} stroke={RED} strokeWidth={4} strokeDasharray="14 9" />
        {split && <g opacity={0.6} transform="translate(-6 0)"><GlowText text={text} x={0} y={4} size={size} tone="cyan" id={`${id}c`} glow={0} /></g>}
        <GlowText text={text} x={0} y={4} size={size} tone="red" id={id} />
      </g>,
    );
    // the trail of thought dots down to the head
    [0, 1, 2].forEach((i) => {
      const u = 0.35 + i * 0.22;
      els.push(<circle key={`d${i}`} cx={lerp(x, hx, u)} cy={lerp(y + h / 2, hy, u)} r={12 - i * 3} fill="none" stroke={RED} strokeWidth={3} opacity={o} />);
    });
  }
  // it breaks into red sparks that blow away
  if (k > 0 && k < 1) {
    for (let i = 0; i < 26; i++) {
      const a = rand(i * 3.1 + 5), b = rand(i * 7.7 + 6), c = rand(i * 5.3 + 7);
      const d = ease.out(k);
      els.push(<circle key={`s${i}`} cx={x + (a - 0.5) * w + (a - 0.5) * 260 * d} cy={y + (b - 0.5) * h - d * (60 + 160 * c)} r={(3 + 4 * c) * (1 - k * 0.6)} fill={i % 3 ? RED : '#FF9AA8'} opacity={1 - k} />);
    }
  }
  return <g>{els}</g>;
};

// ── plate camera (the same maths as PlateWorld): view {x, y focus 0..1, s} → overlay transform + point mapper ─────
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
const Plate: React.FC<{t: number; src: string; id: string; v: PV; fx?: 'dust' | 'none'; fxT?: number}> = ({t, src, id, v, fx = 'dust', fxT}) => (
  <g>
    <PlateWorld t={t} src={src} id={id} at={0} dur={1} from={v} to={v} look="natural" />
    {fx === 'dust' && <PlateFx t={fxT ?? t} kind="dust" density={0.6} seed={11} />}
  </g>
);
/** a painted plate as an HTML image inside SVG (for the round insets) */
const PlateImg: React.FC<{src: string}> = ({src}) => (
  <foreignObject x={0} y={0} width={1920} height={1080}>
    <Img src={staticFile(src)} style={{width: 1920, height: 1080, objectFit: 'cover', display: 'block'}} />
  </foreignObject>
);
const youHead = (x: number, y: number, s: number): [number, number] => [x, y - 330 * s];

// ═════════════════════════════ S1 · 653.96 · the board: socket 10 — the padlock from the hook OPENS ═════════════════
const B1 = {...BOARD, focus: [{at: 640, n: 9, zoom: 1.5, dur: 0.01}, {at: T.s1, n: 10, zoom: 1.5, dur: 0.85}]} as Omit<BrainBoardProps, 't' | 'id'>;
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
        <RevealRing t={t} at={T.unlock} x={sx} y={sy} r={150} boom={false} tail />
      </g>
      <CenterPop t={t} id="c11t1" y={930} size={140} cx={820} words={[{w: 'نداء', at: T.nida}, {w: 'الفراغ', at: T.faragh, tone: 'gold'}]} />
    </g>
  );
};

// ═════════════════════════════ S2 · 656.06 · the bridge: high places — then the whisper, and he STEPS BACK ═══════════
const YOU2 = {x: 1300, y: 700, s: 0.9};
const YOU2B = {x: 1400, y: 676, s: 0.86};
const you2At = (t: number) => {
  const [x, y] = move(t, T.back, [YOU2.x, YOU2.y], [YOU2B.x, YOU2B.y], 0.5);
  return {x, y, s: moveTo(t, T.back, YOU2.s, YOU2B.s, 0.5)};
};
/** the round inset (gold rim) with a painted or drawn mini-scene inside */
const Inset: React.FC<{t: number; at: number; out: number; x: number; y: number; r: number; id: string; children: React.ReactNode}> = ({t, at, out, x, y, r, id, children}) => {
  const q = pop(t, at);
  const k = 1 - ease.in(clamp01((t - out) / 0.35));
  if (q.o * k <= 0.01) return null;
  const g = uid('c11in', id);
  return (
    <g transform={`translate(${x} ${y}) scale(${q.s * k})`} opacity={q.o}>
      <defs><clipPath id={`${g}c`}><circle r={r - 4} /></clipPath></defs>
      <circle r={r + 12} fill={GOLD} opacity={0.3} />
      <circle r={r} fill="#14102E" stroke={OUT} strokeWidth={10} />
      <g clipPath={`url(#${g}c)`}>{children}</g>
      <circle r={r} fill="none" stroke={GOLD} strokeWidth={8} />
    </g>
  );
};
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
const Bridge2: React.FC<{t: number}> = ({t}) => {
  const v = viewAt(t, [[T.s2, 0.62, 0.55, 1.12], [T.sudden, 0.66, 0.5, 1.4, 0.9]]);
  const X = plateXf(v);
  const p = you2At(t);
  const [hx, hy] = X.pt(...youHead(p.x, p.y, p.s));
  const [cx, cy] = X.pt(p.x, p.y - 180 * p.s);
  const gust = t >= T.sudden ? Math.exp(-(t - T.sudden) * 1.6) : 0;
  const ring = clamp01((t - T.back) / 0.7);
  cueSfx('popup', 'c11-inset-b', t >= T.balcony && t < T.balcony + 0.3, 1580, {at: T.balcony, hit: 0.125});
  cueSfx('popup', 'c11-inset-q', t >= T.boat && t < T.boat + 0.3, 400, {at: T.boat, hit: 0.125});
  return (
    <g>
      <Plate t={t} src={BRIDGE} id="c11br2" v={v} />
      <g transform={X.tf}>
        <ellipse cx={p.x} cy={p.y + 4} rx={110 * p.s} ry={18 * p.s} fill="#000" opacity={0.3} />
        <YouPerson t={t} id="c11you2" x={p.x} y={p.y} s={p.s} flip poses={[[T.s2, 'idle'], [T.back, 'shock'], [T.back + 0.9, 'idle']]} />
      </g>
      {/* the gust: wind streaks */}
      {gust > 0.05 &&
        [0, 1, 2, 3].map((i) => {
          const sx = moveTo(t, T.sudden + i * 0.08, -300, 2200, 0.8, ease.inOut);
          const y = 240 + i * 150 + rand(i + 3) * 60;
          return <path key={i} d={`M${sx} ${y} q160 -14 320 0`} fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={0.35 * gust} />;
        })}
      {/* the gold pulse from his chest as he steps back */}
      {ring > 0 && ring < 1 && (
        <g>
          <circle cx={cx} cy={cy} r={40 + 300 * ease.out(ring)} fill="none" stroke={GOLD} strokeWidth={10} opacity={0.9 * (1 - ring)} />
          <circle cx={cx} cy={cy} r={60 * (1 - ring) + 10} fill={GOLD} opacity={0.6 * (1 - ring)} />
        </g>
      )}
      <Whisper t={t} at={T.whisper} out={T.back} text="وش لو نطيت؟" x={hx - 330} y={hy - 170} hx={hx - 70} hy={hy - 40} id="c11wh2" />
      <Inset t={t} at={T.balcony} out={T.sudden} x={1590} y={290} r={180} id="bal">
        <g transform="scale(0.42) translate(-1450 -700)">
          <PlateImg src={BALCONY} />
          <YouPerson t={t} id="c11bal" x={1610} y={1010} s={1.16} flip />
        </g>
      </Inset>
      <NPill text="بلكونة" x={1590} y={520} size={48} kind="white" id="c11p-bal" p={t < T.sudden ? pp(t, T.balcony + 0.1) : 1 - (t - T.sudden) / 0.3} />
      <Inset t={t} at={T.boat} out={T.sudden} x={400} y={290} r={180} id="boat">
        <BoatScene t={t} />
      </Inset>
      <NPill text="حافة قارب" x={400} y={520} size={48} kind="white" id="c11p-boat" p={t < T.sudden ? pp(t, T.boat + 0.1) : 1 - (t - T.sudden) / 0.3} />
    </g>
  );
};
export const S2: React.FC<{t: number}> = ({t}) => <Bridge2 t={t} />;

// ═════════════════════════════ S3 · 662.88 · the highway — hands grip, the wheel NEVER turns; tilt up to the void ═══════
const Hand: React.FC<{x: number; y: number; grip: number; side: 1 | -1}> = ({x, y, grip, side}) => (
  <g>
    <path d={`M${x + side * 30} ${y + 20} L${x + side * 120} 1140`} stroke={OUT} strokeWidth={84} strokeLinecap="round" />
    <path d={`M${x + side * 30} ${y + 20} L${x + side * 120} 1140`} stroke={TEAL} strokeWidth={66} strokeLinecap="round" />
    {grip > 0 && <circle cx={x} cy={y} r={70} fill={GOLD} opacity={0.45 * grip} />}
    <circle cx={x} cy={y} r={46 * (1 - 0.06 * grip)} fill="#16121F" stroke={GOLD} strokeWidth={8} />
  </g>
);
export const S3: React.FC<{t: number}> = ({t}) => {
  const v: PV = {x: 0.5, y: 0.47, s: lerp(1.04, 1.2, ease.inOut(clamp01((t - T.s3) / 6.5)))};
  const tilt = 760 * ease.inOut(clamp01((t - T.french) / 1.0));
  const grip = t >= T.wheel ? clamp01((t - T.wheel) / 0.2) * (1 - 0.6 * clamp01((t - T.wheel - 1.2) / 0.6)) : 0;
  const hum = Math.sin(t * 40) * 1.2;
  const deep = ease.inOut(clamp01((t - T.nida2 + 0.4) / 1.2));
  const VPx = 961, VPy = 507;
  const g = uid('c11hw', 's3');
  return (
    <g>
      <NightSky t={t} id="c11s3sky" />
      <rect x={0} y={0} width={W} height={1080} fill="#05030F" opacity={0.55 * deep} />
      <defs>
        <radialGradient id={`${g}pull`} cx="0.5" cy="1" r="0.7"><stop offset="0" stopColor={RED} stopOpacity={0.5} /><stop offset="1" stopColor={RED} stopOpacity={0} /></radialGradient>
        <linearGradient id={`${g}fade`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0F062B" stopOpacity={1} /><stop offset="1" stopColor="#0F062B" stopOpacity={0} /></linearGradient>
      </defs>
      <g transform={`translate(0 ${tilt + hum})`}>
        <Plate t={t} src={HIGHWAY} id="c11hw3" v={v} fx="none" />
        <rect x={0} y={-2} width={W} height={260} fill={`url(#${g}fade)`} opacity={clamp01(tilt / 200)} />
        {/* lane streaks + passing lamp light (the car moves forward) */}
        {Array.from({length: 10}, (_, i) => {
          const u = (((t * 0.9 + i / 10) % 1) + 1) % 1;
          const k = u * u;
          const side = i % 2 ? 1 : -1;
          const ex = VPx + side * (300 + 700 * k), ey = VPy + 560 * k;
          const sx = VPx + side * (300 + 700 * k * 0.8), sy = VPy + 560 * k * 0.8;
          return <line key={i} x1={lerp(VPx, sx, 1)} y1={sy} x2={ex} y2={ey} stroke="#FFF2C8" strokeWidth={2 + 8 * k} strokeLinecap="round" opacity={0.5 * u} />;
        })}
        {t >= T.drive &&
          Array.from({length: 4}, (_, i) => {
            const u = clamp01((t - T.drive - i * 0.25) / 0.9);
            if (u <= 0 || u >= 1) return null;
            const k = ease.in(u);
            const side = i % 2 ? 1 : -1;
            return <circle key={i} cx={VPx + side * (120 + 1100 * k)} cy={VPy - 120 - 520 * k} r={14 + 90 * k} fill="#FFD98A" opacity={0.6 * (1 - u)} />;
          })}
        {/* the steering wheel stays dead straight */}
        <g transform={`translate(960 ${1010 + hum})`}>
          <ArtIcon name="steering-wheel" s={470} />
        </g>
        <Hand x={770} y={900} grip={grip} side={-1} />
        <Hand x={1150} y={900} grip={grip} side={1} />
      </g>
      <rect x={0} y={0} width={W} height={1080} fill={`url(#${g}pull)`} opacity={deep} />
      <Whisper t={t} at={T.wheel} out={T.french - 0.1} text="وش لو لفيت الدركسون؟" x={960} y={330} hx={960} hy={640} id="c11wh3" />
      <Flag x={1480} y={420} colors={['#2450A4', '#FFFFFF', '#E23A4E']} size={210} t={t} at={T.french} />
      <CenterPop t={t} id="c11t3" y={560} size={140} words={[{w: 'نداء', at: T.nida2}, {w: 'الفراغ', at: T.faragh2, tone: 'gold'}]} />
    </g>
  );
};

// ═════════════════════════════ S4 · 669.40 · the old assumption — grey, pointing, a stamp, a sketched cloud ═════════════
const GREY_RIM = '#A8A2B8';
export const S4: React.FC<{t: number}> = ({t}) => {
  const lean = ease.inOut(clamp01((t - T.people) / 0.4));
  const crowd: {x: number; s: number; flip: boolean; role: 'man' | 'woman' | 'oldMan'; d: number}[] = [
    {x: 300, s: 1.0, flip: false, role: 'man', d: 0},
    {x: 560, s: 0.92, flip: false, role: 'woman', d: 0.1},
    {x: 1360, s: 0.92, flip: true, role: 'oldMan', d: 0.05},
    {x: 1620, s: 1.0, flip: true, role: 'woman', d: 0.15},
  ];
  const cl = ease.out(clamp01((t - T.ideas) / 0.6));
  return (
    <g>
      <CloudWorld t={t} id="c11s4cw" />
      <rect x={0} y={0} width={W} height={1080} fill="#3A3648" opacity={0.55} />
      <GridFloor id="c11s4f" t={t} />
      <rect x={0} y={0} width={W} height={1080} fill="#2A2638" opacity={0.25} />
      {crowd.map((c, i) => (
        <g key={i} transform={`translate(${(c.flip ? -1 : 1) * 22 * lean} 0)`}>
          <Pop t={t} at={T.s4 + 0.05 + c.d} x={c.x} y={960}>
            <StoryPerson x={c.x} y={980} s={c.s} role={c.role} flip={c.flip} rim={GREY_RIM} body="#6E6A7E" pose={t >= T.people + c.d ? 'point' : 'idle'} t={t + i} id={`c11cr${i}`} />
          </Pop>
          {t >= T.people + c.d &&
            [0, 1, 2].map((k) => {
              const ph = clamp01((t - T.people - c.d - k * 0.18) / 0.4);
              const hx = c.x + (c.flip ? -1 : 1) * (90 + k * 26) * c.s, hy = 980 - 360 * c.s - k * 22;
              return <circle key={k} cx={hx} cy={hy} r={8 * popRef(ph).s} fill="#D8D2E4" opacity={0.75 * ph} />;
            })}
        </g>
      ))}
      <ellipse cx={960} cy={984} rx={130} ry={20} fill="#000" opacity={0.3} />
      <YouPerson t={t} id="c11you4" x={960} y={980} s={1.25} poses={[[T.s4, 'idle'], [T.people + 0.3, 'shock'], [T.ideas, 'think']]} />
      {/* the assumption: a sketched dashed storm-cloud doodle (no rain, not scary) */}
      {cl > 0 && (
        <g transform={`translate(960 ${300 + Math.sin(t * 1.4) * 6}) scale(${0.6 + 0.4 * cl})`} opacity={cl}>
          <path d="M-170 40 Q-200 -30 -120 -40 Q-110 -110 -20 -100 Q40 -150 110 -90 Q190 -100 180 -20 Q230 30 160 60 Z" fill="#CFC9DA" opacity={0.18} stroke="#E4DFEE" strokeWidth={8} strokeDasharray="22 14" strokeLinejoin="round" />
          <path d="M-60 -20 l20 -10 M30 -40 l16 12" stroke="#E4DFEE" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
        </g>
      )}
      <Stamp t={t} at={T.sure} text="افتراض" x={1480} y={300} size={100} rot={-8} color="#9A94A8" />
    </g>
  );
};

// ═════════════════════════════ S5 · 674.34 · 2012 — Florida State University ═════════════════════════════════════════
const USA: [[number, number], [number, number]] = [[-125, 23], [-66, 50]];
const MAP = {x: 90, y: 250, w: 1180, h: 700};
export const S5: React.FC<{t: number}> = ({t}) => {
  const pj = nightProj(USA, MAP.w, MAP.h, MAP.x, MAP.y);
  const [fx, fy] = pj(-82.3, 28.6);
  const pinY = t < T.florida - 0.1 ? -999 : move(t, T.florida - 0.1, [fx, fy - 260], [fx, fy], 0.35, ease.in)[1];
  cueSfx('thump', 'c11-pin', t >= T.florida + 0.2 && t < T.florida + 0.4, fx, {at: T.florida + 0.25, hit: 0.02});
  const z = moveTo(t, T.florida, 1, 1.12, 1.4);
  const glow = ease.out(clamp01((t - T.florida) / 0.4));
  return (
    <g>
      <NightSky t={t} id="c11s5sky" />
      <Bokeh t={t} n={12} color="#57D9FA" seed={4} />
      <g transform={`translate(${fx} ${fy}) scale(${z}) translate(${-fx} ${-fy})`}>
        <NightMap t={t} id="c11s5map" mode="neon" neon="#57D9FA" region={USA} x={MAP.x} y={MAP.y} w={MAP.w} h={MAP.h} min={3}
          areas={[{countries: ['Canada', 'Mexico'], fill: '#0A1238', at: T.s5, outline: '#3A4C8A'}, {countries: ['United States of America'], fill: '#0B1A44', at: T.s5}]} />
        {glow > 0 && <ellipse cx={fx + 10} cy={fy + 30} rx={70 * glow} ry={90 * glow} fill={GOLD} opacity={0.45} />}
        {pinY > -999 && (
          <g transform={`translate(${fx} ${pinY})`}>
            <ellipse cx={0} cy={4} rx={30} ry={9} fill="#000" opacity={0.4} />
            <path d="M0 0 C-14 -30 -44 -52 -44 -86 A44 44 0 0 1 44 -86 C44 -52 14 -30 0 0 Z" fill={GOLD} stroke={OUT} strokeWidth={7} />
            <circle cx={0} cy={-86} r={16} fill="#7A4A00" />
            <path d="M-26 -104 Q-14 -122 6 -124" fill="none" stroke="#FFF4C2" strokeWidth={7} strokeLinecap="round" />
          </g>
        )}
        <RevealRing t={t} at={T.florida + 0.25} x={fx} y={fy - 40} r={120} boom={false} />
      </g>
      <NPill text="جامعة ولاية فلوريدا" x={1310} y={700} size={48} kind="white" id="c11p-fsu" p={pp(t, T.florida + 0.15)} />
      <YearBadge t={t} at={T.year} year={2012} from={2009} x={1480} y={320} label="سنة" id="c11yb" />
    </g>
  );
};

// ═════════════════════════════ S6 · 678.14 · Jennifer Hames and her team study it — for the first time ═════════════════
const LABRIM = '#7FD8FF';
export const S6: React.FC<{t: number}> = ({t}) => {
  const scan = clamp01((t - T.study) / 1.1);
  const [mx, my] = move(t, T.study, [1420, 330], [1640, 300], 1.0);
  const lit = t >= T.study + 0.9;
  cueSfx('blip', 'c11-scan', t >= T.study + 0.9 && t < T.study + 1.1, 1600, {at: T.study + 0.9});
  return (
    <g>
      <LabWorld t={t} id="c11lab" />
      <rect x={0} y={0} width={W} height={1080} fill="#0F0A3A" opacity={0.35} />
      {/* the wall screen with the whisper wave */}
      <Pop t={t} at={T.s6} x={1530} y={330}>
        <g>
          <rect x={1330} y={200} width={400} height={260} rx={22} fill="#0E1238" stroke={OUT} strokeWidth={9} />
          <rect x={1344} y={214} width={372} height={232} rx={14} fill="none" stroke={CYAN} strokeWidth={4} opacity={0.6} />
          <RedWave t={t} x={1530} y={330} s={1.05} color={lit ? GOLD : RED} seed={6} />
        </g>
      </Pop>
      {scan > 0 && scan < 1.6 && (
        <g transform={`translate(${mx} ${my})`} opacity={1 - clamp01((t - T.first) / 0.3)}>
          <circle r={86} fill={CYAN} opacity={0.12} stroke={OUT} strokeWidth={12} />
          <circle r={86} fill="none" stroke="#E8F6FF" strokeWidth={5} />
          <path d="M60 60 L130 130" stroke={OUT} strokeWidth={30} strokeLinecap="round" />
          <path d="M60 60 L130 130" stroke="#8A5E44" strokeWidth={18} strokeLinecap="round" />
        </g>
      )}
      <Pop t={t} at={T.s6 + 0.1} x={640} y={900}>
        <StoryPerson x={640} y={920} s={1.0} role="scientist" outfit="labcoat" glasses rim={LABRIM} t={t + 1} id="c11team1" />
      </Pop>
      <Pop t={t} at={T.s6 + 0.2} x={1250} y={900}>
        <StoryPerson x={1250} y={920} s={0.95} role="woman" outfit="labcoat" hair="bun" rim={LABRIM} flip t={t + 2} id="c11team2" />
      </Pop>
      <Pop t={t} at={T.s6} x={950} y={980}>
        <StoryPerson x={950} y={1000} s={1.32} role="woman" outfit="labcoat" hair="long" prop="clipboard" rim={LABRIM} t={t} id="c11hames" pose={t >= T.study ? 'point' : 'hold'} />
      </Pop>
      <NPill text="جينيفر هيمز" x={950} y={330} size={48} kind="white" id="c11p-hames" p={pp(t, T.s6 + 0.05)} />
      <NPill text="لأول مرة" x={1530} y={540} size={48} kind="gold" id="c11p-first" p={pp(t, T.first)} />
    </g>
  );
};

// ═════════════════════════════ S7–S8 · 431 students → about half of them felt it ═════════════════════════════════════
const GC = 24, GR = 18, CW = 46, CH = 31, GX = 960 - (GC * CW) / 2, GY = 405;
const cellXY = (i: number): [number, number] => [GX + (i % GC) * CW + CW / 2, GY + Math.floor(i / GC) * CH + CH / 2];
const LIT = Array.from({length: 431}, (_, i) => rand(i * 3.7 + 11) < 0.5);
const Student: React.FC<{x: number; y: number; c: string; s: number; o: number}> = ({x, y, c, s, o}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-12 13 Q-12 1 0 1 Q12 1 12 13 Z" fill={c} stroke={OUT} strokeWidth={2.5} />
    <circle cx={0} cy={-5} r={6.5} fill={c} stroke={OUT} strokeWidth={2.5} />
    <path d="M-10 -10 L0 -15 L10 -10 L0 -6 Z" fill="#1A1438" stroke={OUT} strokeWidth={1.5} />
  </g>
);
const Grid: React.FC<{t: number; half?: boolean}> = ({t, half}) => {
  const shake = t >= T.shock ? Math.sin((t - T.shock) * 40) * 12 * Math.exp(-(t - T.shock) * 6) : 0;
  const els: React.ReactNode[] = [];
  for (let i = 0; i < 431; i++) {
    const [x, y] = cellXY(i);
    const col = GC - 1 - (i % GC), row = Math.floor(i / GC);
    const at = T.count + (col + row) * 0.028;
    const q = pop(t, at);
    const lit = half && LIT[i] ? ease.out(clamp01((t - T.half - rand(i * 1.3) * 0.45) / 0.3)) : 0;
    const c = lit > 0.5 ? '#FFC970' : '#8A86C8';
    els.push(<Student key={i} x={x} y={y} c={c} s={q.s * (1 + 0.12 * lit)} o={q.o} />);
    if (half && LIT[i] && t >= T.urge) {
      const u = clamp01((t - T.urge) / 0.3);
      const pul = 0.5 + 0.5 * Math.sin((t - T.urge) * 6);
      els.push(<path key={`w${i}`} d={`M${x - 8} ${y - 19} Q${x} ${y - 26} ${x + 8} ${y - 19}`} fill="none" stroke={RED} strokeWidth={3.5} strokeLinecap="round" opacity={u * (0.5 + 0.5 * pul)} />);
    }
  }
  return <g transform={`translate(${shake} 0)`}>{els}</g>;
};
export const S7: React.FC<{t: number}> = ({t}) => (
  <g>
    <NightSky t={t} id="c11s7sky" />
    <GridFloor id="c11s7f" t={t} />
    <Grid t={t} />
    <CountNumber t={t} at={T.count} value="431" x={960} y={180} size={160} id="c11n431" />
    <NPill text="طالب جامعي" x={960} y={330} size={48} kind="white" id="c11p-stu" p={pp(t, T.students)} />
  </g>
);
export const S8: React.FC<{t: number}> = ({t}) => {
  const fo = ease.in(clamp01((t - T.half + 0.25) / 0.25));
  const halo = ease.out(clamp01((t - T.never) / 0.5));
  return (
    <g>
      <NightSky t={t} id="c11s8sky" />
      <GridFloor id="c11s8f" t={t} />
      {halo > 0 && (
        <g opacity={halo}>
          <rect x={GX - 30} y={GY - 30} width={GC * CW + 60} height={GR * CH + 50} rx={40} fill={GREEN} opacity={0.08} />
          <rect x={GX - 30} y={GY - 30} width={GC * CW + 60} height={GR * CH + 50} rx={40} fill="none" stroke={GREEN} strokeWidth={8} opacity={0.75} />
        </g>
      )}
      <Grid t={t} half />
      {fo < 1 && (
        <g opacity={1 - fo} transform={`translate(0 ${-60 * fo})`}>
          <CountNumber t={t} at={T.count} value="431" x={960} y={180} size={160} id="c11n431b" />
          <NPill text="طالب جامعي" x={960} y={330} size={48} kind="white" id="c11p-stu2" p={1} />
        </g>
      )}
      <NPill text="حوالي نص" x={960} y={250} size={56} kind="gold" id="c11p-half" p={pp(t, T.half)} />
      <Pop t={t} at={T.never} x={1600} y={420}>
        <circle cx={1600} cy={420} r={84} fill={GREEN} opacity={0.25} />
        <Mark kind="check" x={1600} y={420} r={60} />
      </Pop>
      <Flash t={t} at={T.shock} strength={0.4} />
    </g>
  );
};

// ═════════════════════════════ S9 · 691.82 · ordinary people — very common ═══════════════════════════════════════════
const LINE: {role: 'teacher' | 'chef' | 'student' | 'oldMan' | 'woman'; x: number}[] = [
  {role: 'teacher', x: 330}, {role: 'chef', x: 645}, {role: 'student', x: 960}, {role: 'oldMan', x: 1275}, {role: 'woman', x: 1590},
];
export const S9: React.FC<{t: number}> = ({t}) => (
  <g>
    <NightSky t={t} id="c11s9sky" />
    <Rays t={t} id="c11s9r" tone="gold" x={960} y={760} n={18} spin={2} />
    <GridFloor id="c11s9f" t={t} />
    <ellipse cx={960} cy={985} rx={900} ry={70} fill="#FFC970" opacity={0.16} />
    {LINE.map((p, i) => {
      const at = T.s9 + 0.02 + i * 0.12;
      const hy = 980 - 330 * 1.05;
      return (
        <g key={i}>
          <Pop t={t} at={at} x={p.x} y={960}>
            <ellipse cx={p.x} cy={984} rx={100} ry={16} fill="#000" opacity={0.3} />
            <StoryPerson x={p.x} y={980} s={1.05} role={p.role} rim="#FFC928" flip={p.x > 960} pose={t >= T.common + i * 0.06 ? 'cheer' : 'idle'} t={t + i * 0.7} id={`c11ln${i}`} />
          </Pop>
          <Pop t={t} at={at + 0.15} x={p.x} y={hy - 120}>
            <RedWave t={t} x={p.x} y={hy - 125} s={0.42} o={0.85} seed={i + 2} />
          </Pop>
          <Pop t={t} at={at + 0.3} x={p.x + 80} y={hy + 40}>
            <Mark kind="check" x={p.x + 80} y={hy + 40} r={30} />
          </Pop>
        </g>
      );
    })}
    <CenterPop t={t} id="c11t9" y={175} size={120} words={[{w: 'ناس', at: T.nas}, {w: 'طبيعيين', at: T.tabi, tone: 'gold'}, {w: 'تماماً', at: T.tamam}]} />
  </g>
);

// ═════════════════════════════ S10 · 695.16 · re-hook: the glass orb with the whisper and a gold «؟» ═════════════════
export const S10: React.FC<{t: number}> = ({t}) => {
  const ox = 660, oy = 500 + Math.sin(t * 1.5) * 10, r = 200;
  const g = uid('c11orb', 's10');
  const burst = clamp01((t - T.best) / 0.9);
  return (
    <g>
      <NightSky t={t} id="c11s10sky" />
      <rect x={0} y={0} width={W} height={1080} fill="#3A0E6A" opacity={0.35} />
      <Rays t={t} id="c11s10r" tone="gold" x={ox} y={500} n={20} spin={2} />
      <Bokeh t={t} n={16} color="#B27CFF" seed={5} />
      <HoloRing x={ox} y={830} rx={300} t={t} />
      <defs>
        <radialGradient id={`${g}f`} cx="0.4" cy="0.35" r="0.75"><stop offset="0" stopColor="#4A2A8A" /><stop offset="1" stopColor="#120830" /></radialGradient>
        <clipPath id={`${g}c`}><circle cx={ox} cy={oy} r={r - 6} /></clipPath>
      </defs>
      <Pop t={t} at={T.s10} x={ox} y={oy}>
        <circle cx={ox} cy={oy} r={r + 22} fill="#B27CFF" opacity={0.25} />
        <circle cx={ox} cy={oy} r={r} fill={`url(#${g}f)`} stroke={OUT} strokeWidth={10} />
        <g clipPath={`url(#${g}c)`}>
          <RedWave t={t} x={ox - 60} y={oy + 40} s={1.3} o={0.75} seed={8} />
          <GlowText text="؟" x={ox + 60} y={oy - 10} size={150} tone="gold" id="c11orbq" />
          <path d={`M${ox - r * 0.6} ${oy - r * 0.25} Q${ox - r * 0.5} ${oy - r * 0.72} ${ox - r * 0.05} ${oy - r * 0.76}`} fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.35} />
        </g>
        <circle cx={ox} cy={oy} r={r} fill="none" stroke={GOLD} strokeWidth={6} />
      </Pop>
      {burst > 0 && burst < 1 &&
        Array.from({length: 10}, (_, i) => {
          const a = (i / 10) * Math.PI * 2 + 0.3;
          const d = r + 30 + 190 * ease.out(burst);
          return <Sparkle key={i} x={ox + Math.cos(a) * d} y={oy + Math.sin(a) * d} r={28 * (1 - burst) + 8} o={1 - burst} color="#FFF4C8" />;
        })}
      <RevealRing t={t} at={T.best} x={ox} y={oy} r={300} boom={false} />
    </g>
  );
};

// ═════════════════════════════ the RACE inside your head (S11 window → S12 full frame) — 1920×1080 coordinates ════════════
const LANE_G = 560, LANE_B = 860, START = 640, FINISH = 1300;
const runnerX = (t: number) => {
  if (t < T.reflex) return START;
  if (t < T.act) return move(t, T.reflex, [START, 0], [FINISH - 110, 0], 0.62, ease.out)[0];
  return move(t, T.act - 0.1, [FINISH - 110, 0], [FINISH + 10, 0], 0.32, ease.out)[0];
};
/** the GOLD REFLEX: a small glowing runner (feet at x, y) */
const GoldRunner: React.FC<{t: number; x: number; y: number; s?: number; run: number; cheer: number; id: string}> = ({t, x, y, s = 1, run, cheer, id}) => {
  const g = uid('c11gr', id);
  const ph = t * 16;
  const sw = run * Math.sin(ph);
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
/** the BLUE THINKER: sits on a little stool, slumped ASLEEP (head tilted, eyes closed, a small moon over him) and jolts
 *  upright awake at `wake` (eyes open, glasses). Never horizontal. Feet at (x, y). */
type TPose = 'idle' | 'shock' | 'think' | 'talk' | 'point' | 'hold' | 'up';
const Thinker: React.FC<{t: number; x: number; y: number; s: number; wake?: number; poses?: [number, TPose][]; flip?: boolean; id: string}> = ({t, x, y, s, wake, poses = [], flip, id}) => {
  const up = wake !== undefined ? ease.out(clamp01((t - wake) / 0.3)) : 0;
  const jolt = wake !== undefined && t >= wake ? Math.sin((t - wake) * 30) * 5 * Math.exp(-(t - wake) * 5) : 0;
  const breath = (1 - up) * Math.sin(t * 1.6) * 2;
  const slump = (1 - up) * 16 + breath;
  const dir = flip ? -1 : 1;
  const hip: [number, number] = [x, y - 100 * s];
  const youPoses: [number, YouPose][] = poses.map(([at, p]) => [at, p === 'point' || p === 'hold' || p === 'up' ? p : p]);
  const hx = x, hy = y - 330 * s, r = 78 * s;
  const asleep = up < 0.5;
  const moonK = 1 - up;
  return (
    <g transform={`translate(${jolt} 0)`}>
      {/* the stool */}
      <g>
        <rect x={x - 70 * s} y={y - 108 * s} width={140 * s} height={22 * s} rx={8 * s} fill="#6A4A3A" stroke={OUT} strokeWidth={6} />
        <path d={`M${x - 52 * s} ${y - 86 * s} L${x - 64 * s} ${y} M${x + 52 * s} ${y - 86 * s} L${x + 64 * s} ${y}`} stroke={OUT} strokeWidth={16 * s} strokeLinecap="round" />
        <path d={`M${x - 52 * s} ${y - 86 * s} L${x - 64 * s} ${y} M${x + 52 * s} ${y - 86 * s} L${x + 64 * s} ${y}`} stroke="#8A5E44" strokeWidth={8 * s} strokeLinecap="round" />
      </g>
      <g transform={`rotate(${dir * slump} ${hip[0]} ${hip[1]})`}>
        <YouPerson t={t} id={id} x={x} y={y} s={s} flip={flip} sit="none" body="#2A5FB8" rim={BLUE} poses={youPoses.length ? youPoses : undefined} />
        {/* glasses; closed eyes while asleep */}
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
      {/* sleep = a small moon floating over him (no letters) */}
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
  return (
    <g>
      <MindWorld t={t} id="c11mind" tone="violet" calm={0.8} />
      {/* the track */}
      <path d={`M240 ${LANE_G - 70} H1680 L1760 ${LANE_B + 60} H160 Z`} fill="#1A0E44" stroke={OUT} strokeWidth={8} />
      {[LANE_G - 70, (LANE_G + LANE_B) / 2 - 20, LANE_B + 60].map((y, i) => <line key={i} x1={200} x2={1720} y1={y} y2={y} stroke="#E2C8FF" strokeWidth={5} opacity={0.45} />)}
      <rect x={START + 30} y={LANE_G - 70} width={14} height={LANE_B + 60 - LANE_G + 70} fill="#FFFFFF" opacity={0.8} />
      <rect x={FINISH} y={LANE_G - 70} width={14} height={LANE_B + 60 - LANE_G + 70} fill="#FFFFFF" opacity={0.35} />
      {/* finish posts + gold ribbon (snaps at T.act) */}
      {[LANE_G - 200, LANE_G + 40].map((y, i) => <rect key={i} x={FINISH - 6} y={y - 130 * (1 - i)} width={20} height={i ? 30 : 160} fill="#E2C8FF" stroke={OUT} strokeWidth={5} opacity={i ? 0 : 1} />)}
      <rect x={FINISH - 6} y={LANE_G - 340} width={20} height={300} fill="#8C7BE0" stroke={OUT} strokeWidth={5} />
      {broke < 1 ? (
        <path d={`M${FINISH + 4} ${LANE_G - 140} Q${FINISH + 40} ${LANE_G - 120 + 10 * Math.sin(t * 4)} ${FINISH + 4} ${LANE_G - 60}`} fill="none" stroke={GOLD} strokeWidth={12} strokeLinecap="round" opacity={1 - broke} />
      ) : null}
      {broke > 0 && (
        <g>
          <path d={`M${FINISH + 4} ${LANE_G - 140} q${30 * broke} ${40 + 40 * broke} ${10 * broke} ${90 * broke}`} fill="none" stroke={GOLD} strokeWidth={12} strokeLinecap="round" />
          {broke < 1 &&
            Array.from({length: 8}, (_, i) => {
              const a = (i / 8) * Math.PI * 2;
              const d = 40 + 160 * broke;
              return <Sparkle key={i} x={FINISH + Math.cos(a) * d} y={LANE_G - 100 + Math.sin(a) * d} r={22 * (1 - broke) + 6} o={1 - broke} color="#FFF4C8" />;
            })}
        </g>
      )}
      {/* gold footprints + the lightning trail of the sprint */}
      {prints !== undefined &&
        Array.from({length: 7}, (_, i) => {
          const x = START + 120 + i * 105;
          const q = pop(t, prints + i * 0.08);
          return <ellipse key={i} cx={x} cy={LANE_G + (i % 2 ? 18 : -12)} rx={26 * q.s} ry={12 * q.s} fill={GOLD} opacity={q.o * 0.9} />;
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

// ═════════════════════════════ S11 ★ · 698.34 · THE REFLEX — the gold runner yanks you back before the thinker wakes ═══
const YOU11 = {x: 1300, y: 700, s: 0.9};
const YOU11B = {x: 1415, y: 672, s: 0.86};
const WIN = {x: 700, y: 345, r: 325};
export const S11: React.FC<{t: number}> = ({t}) => {
  const v = viewAt(t, [[T.s11, 0.68, 0.3, 1.15], [T.s11 + 0.05, 0.75, 0.15, 1.25, 1.6]]);
  const X = plateXf(v);
  const [x, y] = move(t, T.yank, [YOU11.x, YOU11.y], [YOU11B.x, YOU11B.y], 0.45);
  const s = moveTo(t, T.yank, YOU11.s, YOU11B.s, 0.45);
  const [hx, hy] = X.pt(...youHead(x, y, s));
  const [lx, ly] = X.pt(x, y - 60 * s);
  const [wx, wy] = X.pt(x, y - 190 * s);
  // time slows (700.15 → 702.8), then snaps back
  const slow = t >= T.slow && t < T.yank ? ease.out(clamp01((t - T.slow) / 0.4)) : t >= T.yank ? 1 - ease.out(clamp01((t - T.yank) / 0.3)) : 0;
  const fxT = t < T.slow ? t : t < T.yank ? T.slow + (t - T.slow) * 0.12 : T.slow + (T.yank - T.slow) * 0.12 + (t - T.yank);
  // the head window grows out of his head
  const op = ease.inOut(clamp01((t - T.slow) / 0.55));
  const grow = ease.inOut(clamp01((t - T.before - 0.35) / 0.45));
  const cx = lerp(hx, WIN.x, op), cy = lerp(hy, WIN.y, op), r = lerp(40, WIN.r, op) + 90 * grow;
  const k = r / 470;
  const legs = t >= T.reflex + 0.95 ? clamp01((t - T.reflex - 0.95) / 0.2) * (1 - clamp01((t - T.yank - 0.6) / 0.6)) : 0;
  const yk = clamp01((t - T.yank) / 0.8);
  const g = uid('c11win', 's11');
  return (
    <g>
      <Plate t={t} src={BRIDGE} id="c11br11" v={v} fxT={fxT} />
      <g transform={X.tf}>
        <ellipse cx={x} cy={y + 4} rx={110 * s} ry={18 * s} fill="#000" opacity={0.3} />
        <YouPerson t={t} id="c11you11" x={x} y={y} s={s} flip poses={[[T.s11, 'idle'], [T.yank, 'shock'], [T.yank + 1.1, 'idle']]} />
      </g>
      <rect x={0} y={0} width={W} height={1080} fill="#1A3A9A" opacity={0.28 * slow} />
      {/* the legs light gold — the signal arrives */}
      {legs > 0 && <ellipse cx={lx} cy={ly} rx={70} ry={90} fill={GOLD} opacity={0.5 * legs} />}
      {/* THE YANK: a gold tether of light pulls him one step BACK (away from the railing) */}
      {yk > 0 && yk < 1 && (
        <g opacity={1 - yk}>
          <path d={`M${wx} ${wy} Q${wx + 260} ${wy - 120 + 80 * yk} ${W + 40} ${wy - 260}`} fill="none" stroke={GOLD} strokeWidth={14 * (1 - yk) + 4} strokeLinecap="round" />
          <circle cx={wx} cy={wy} r={30 + 140 * yk} fill="none" stroke={GOLD} strokeWidth={8} />
        </g>
      )}
      {t >= T.reflex + 0.1 && (
        <NeuronPath t={t} id="c11sig" at={T.reflex + 0.15} points={[[WIN.x + WIN.r * 0.75, WIN.y + WIN.r * 0.55], [lerp(WIN.x, lx, 0.6), WIN.y + WIN.r * 0.9], [lx, ly]]} dur={0.85} color={GOLD} width={10} out={T.yank + 0.6} />
      )}
      {/* the window into his head: the race */}
      {op > 0.01 && (
        <g>
          <path d={`M${hx} ${hy - 60} Q${lerp(hx, cx, 0.5)} ${Math.min(hy, cy) - 120} ${cx + r * 0.7} ${cy - r * 0.55}`} fill="none" stroke="#E2C8FF" strokeWidth={5} opacity={0.75 * op} strokeLinecap="round" />
          <path d={`M${hx} ${hy - 60} Q${lerp(hx, cx, 0.5)} ${Math.min(hy, cy) - 120} ${cx + r * 0.7} ${cy - r * 0.55}`} fill="none" stroke="#B27CFF" strokeWidth={16} opacity={0.25 * op} strokeLinecap="round" />
          <defs><clipPath id={`${g}c`}><circle cx={cx} cy={cy} r={r - 6} /></clipPath></defs>
          <circle cx={cx} cy={cy} r={r + 16} fill="#B27CFF" opacity={0.3} />
          <g clipPath={`url(#${g}c)`}>
            <g transform={`translate(${cx} ${cy}) scale(${k}) translate(-945 -570)`}>
              <RaceTrack t={t} />
            </g>
          </g>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={OUT} strokeWidth={12} />
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#E2C8FF" strokeWidth={6} />
        </g>
      )}
      <NPill text="غريزة البقاء" x={WIN.x} y={WIN.y + WIN.r + 70} size={48} kind="gold" id="c11p-reflex" p={t < T.before + 0.3 ? pp(t, T.reflex) : 1 - (t - T.before - 0.3) / 0.3} />
      <Bubble t={t} at={T.before} lines={['…']} x={WIN.x - 120} y={WIN.y - 190} tx={WIN.x - 215} ty={WIN.y - 15} size={64} out={T.s12 - 0.15} />
    </g>
  );
};

// ═════════════════════════════ S12 · 706.04 · inside: the thinker wakes up — «ليش رجعت فجأة؟» ═══════════════════════
export const S12: React.FC<{t: number}> = ({t}) => {
  const z = lerp(1.45, 1.55, ease.inOut(clamp01((t - T.s12) / 6)));
  const fx = 568, fy = 520;
  return (
    <g>
      <g transform={`translate(960 560) scale(${z}) translate(-900 -650)`}>
        <RaceTrack t={t} wake={T.s12 + 0.15} thinkerPoses={[[T.s12 + 0.15, 'shock'], [T.look, 'think'], [T.ask, 'talk']]} prints={T.look} thinkerFlip={t >= T.look + 0.35 && t < T.look + 0.8} />
        {/* the snapped gold tether lying on the track */}
        <Pop t={t} at={T.look + 0.5} x={1260} y={LANE_G + 60}>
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

// ═════════════════════════════ S13 · 712.55 · the empty drawer → the wrong note slapped onto the survival signal ═══════
const StickyNote: React.FC<{t: number; id: string; text?: boolean; w?: number; h?: number}> = ({t, id, text = true, w = 440, h = 200}) => (
  <g>
    <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} rx={10} fill="#000" opacity={0.3} />
    <path d={`M${-w / 2} ${-h / 2} H${w / 2} V${h / 2 - 30} L${w / 2 - 30} ${h / 2} H${-w / 2} Z`} fill="#D9283F" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <path d={`M${w / 2} ${h / 2 - 30} L${w / 2 - 30} ${h / 2 - 30} L${w / 2 - 30} ${h / 2}`} fill="#A81C30" stroke={OUT} strokeWidth={5} />
    <rect x={-40} y={-h / 2 - 14} width={80} height={26} rx={4} fill="#F4EFD8" opacity={0.75} />
    {text && (
      <g transform={`rotate(${Math.sin(t * 3) * 0.8})`}>
        <GlowText text="أكيد لأني" x={0} y={-30} size={56} tone="white" id={`${id}a`} glow={0} />
        <GlowText text="كنت أبي أنط" x={0} y={44} size={56} tone="white" id={`${id}b`} glow={0} />
      </g>
    )}
  </g>
);
const NOTE_A: [number, number] = [930, 740], NOTE_B: [number, number] = [1010, 390];
export const S13: React.FC<{t: number}> = ({t}) => {
  const dr = ease.inOut(clamp01((t - T.s13) / 0.45));
  const qO = t < T.signal - 0.4 ? 1 : 1 - clamp01((t - T.signal + 0.4) / 0.3);
  const scrib = clamp01((t - T.note) / 0.5);
  const [nx, ny] = move(t, T.slap, NOTE_A, NOTE_B, 0.45);
  const nrot = moveTo(t, T.slap, 5, -7, 0.45);
  const noteQ = pop(t, T.note + 0.35);
  const beam = ease.out(clamp01((t - T.signal + 0.3) / 0.45));
  const gl = t >= T.glitch && t < T.glitch + 0.9 ? (noise1(t * 30, 7) > -0.1 ? 1 : 0.3) * (1 - clamp01((t - T.glitch - 0.5) / 0.4)) : 0;
  const red = t >= T.glitch ? clamp01((t - T.glitch) / 0.3) : 0;
  cueSfx('pop', 'c11-q13', t >= T.s13 + 0.45 && t < T.s13 + 0.7, 1440, {at: T.s13 + 0.45, hit: 0.125});
  const sig = (
    <g>
      <NPill text="إشارة النجاة" x={NOTE_B[0]} y={NOTE_B[1] - 110} size={56} kind="gold" id="c11p-sig" p={pp(t, T.signal)} />
    </g>
  );
  return (
    <g>
      <MindWorld t={t} id="c11mind13" tone="violet" calm={0.6} />
      <rect x={0} y={0} width={W} height={1080} fill="#E23A4E" opacity={0.12 * red} />
      {/* the gold survival beam arrives from the right */}
      {beam > 0 && (
        <g>
          <path d={`M${W + 40} ${NOTE_B[1] - 110} H${lerp(W + 40, NOTE_B[0] + 160, beam)}`} stroke={GOLD} strokeWidth={22} strokeLinecap="round" opacity={0.35} />
          <path d={`M${W + 40} ${NOTE_B[1] - 110} H${lerp(W + 40, NOTE_B[0] + 160, beam)}`} stroke="#FFE07A" strokeWidth={8} strokeLinecap="round" />
        </g>
      )}
      {/* the filing cabinet with its EMPTY drawer */}
      <g transform="translate(1440 640)">
        <ellipse cx={0} cy={300} rx={260} ry={34} fill="#000" opacity={0.35} />
        <rect x={-190} y={-300} width={380} height={600} rx={18} fill="#7C8398" stroke={OUT} strokeWidth={10} />
        <rect x={-174} y={-284} width={24} height={568} rx={8} fill="#FFFFFF" opacity={0.18} />
        {[-190, 10, 200].map((dy, i) => (
          <g key={i}>
            <rect x={-160} y={dy - 80} width={320} height={160} rx={10} fill="#9AA1B4" stroke={OUT} strokeWidth={7} />
            <rect x={-50} y={dy - 12} width={100} height={22} rx={8} fill="#D9DCE6" stroke={OUT} strokeWidth={5} />
          </g>
        ))}
        <g transform={`translate(0 ${-10 + 60 * dr}) scale(${1 + 0.14 * dr})`}>
          <rect x={-170} y={-70} width={340} height={110} rx={10} fill="#0C0A1C" stroke={OUT} strokeWidth={8} opacity={dr} />
          <rect x={-150} y={-56} width={300} height={70} rx={6} fill="#05040C" opacity={dr} />
          <rect x={-190} y={30} width={380} height={86} rx={10} fill="#8C93A8" stroke={OUT} strokeWidth={8} opacity={dr} />
          <rect x={-50} y={58} width={100} height={22} rx={8} fill="#D9DCE6" stroke={OUT} strokeWidth={5} opacity={dr} />
        </g>
      </g>
      {qO > 0 && t >= T.s13 + 0.45 && (
        <Pop t={t} at={T.s13 + 0.45} x={1440} y={260}>
          <g opacity={qO}><GlowText text="؟" x={1440} y={260} size={130} tone="grey" id="c11q13" /></g>
        </Pop>
      )}
      {/* RGB split while it is misread */}
      {gl > 0 && (
        <g opacity={0.6 * gl}>
          <g transform="translate(-10 0)"><rect x={NOTE_B[0] - 260} y={NOTE_B[1] - 130} width={520} height={260} fill={CYAN} opacity={0.25} /></g>
          <g transform="translate(10 4)"><rect x={NOTE_B[0] - 260} y={NOTE_B[1] - 130} width={520} height={260} fill="#FF6FB5" opacity={0.25} /></g>
          <rect x={0} y={NOTE_B[1] + 10} width={W} height={6} fill={RED} />
          <rect x={200} y={NOTE_B[1] - 80} width={W - 400} height={3} fill={CYAN} opacity={0.8} />
        </g>
      )}
      {sig}
      <StoryPerson x={560} y={1240} s={2.0} role="scientist" body="#2A5FB8" rim={BLUE} glasses hair="short" prop={t >= T.note && t < T.slap ? 'pen' : 'none'} pose={t >= T.slap ? 'up' : t >= T.note ? 'hold' : t >= T.s13 + 0.5 ? 'think' : 'idle'} t={t} id="c11thinker13" />
      {/* the red note: scribbled, then SLAPPED onto the gold signal (half of the gold still shows) */}
      {noteQ.o > 0 && (
        <g transform={`translate(${nx + (gl > 0 ? (noise1(t * 40, 2) > 0 ? 8 : -8) : 0)} ${ny}) rotate(${nrot}) scale(${noteQ.s * (t >= T.slap ? 0.88 : 1)})`} opacity={noteQ.o}>
          <StickyNote t={t} id="c11note13" />
          {scrib < 1 && <path d="M-160 -40 q40 -30 80 0 t80 0 t80 0 M-160 40 q40 -30 80 0 t80 0 t80 0" fill="none" stroke="#FFFFFF" strokeWidth={6} strokeDasharray="600" strokeDashoffset={600 * scrib} opacity={1 - scrib} />}
        </g>
      )}
    </g>
  );
};

// ═════════════════════════════ S14 · 719.24 · the paper's title: the urge to jump confirms the urge to LIVE ═════════════
const PAPER = {x: 1080, y: 540, w: 680, h: 720};
export const S14: React.FC<{t: number}> = ({t}) => {
  const [, py] = move(t, T.s14 - 0.05, [PAPER.x, PAPER.y + 140], [PAPER.x, PAPER.y], 0.5, ease.out);
  const po = ease.out(clamp01((t - T.s14 + 0.05) / 0.3));
  const [nx, ny] = t < T.life ? move(t, T.named, [-260, -120], [PAPER.x + 190, py - PAPER.h / 2 + 40], 0.6) : move(t, T.life, [PAPER.x + 190, py - PAPER.h / 2 + 40], [PAPER.x + 420, 1400], 0.75, ease.in);
  const nrot = t < T.life ? moveTo(t, T.named, -30, 8, 0.6) : moveTo(t, T.life, 8, 70, 0.75, ease.in);
  const flood = ease.out(clamp01((t - T.life) / 0.5));
  cueSfx('page', 'c11-slap14', t >= T.named + 0.55 && t < T.named + 0.75, PAPER.x, {at: T.named + 0.58, hit: 0.02});
  const g = uid('c11pap', 's14');
  const L = PAPER.x - PAPER.w / 2, Tp = py - PAPER.h / 2;
  return (
    <g>
      <NightSky t={t} id="c11s14sky" />
      <Rays t={t} id="c11s14r" tone="gold" x={PAPER.x} y={540} n={18} spin={2} />
      <HoloRing x={PAPER.x} y={940} rx={360} t={t} />
      <defs>
        <linearGradient id={`${g}f`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1E1856" /><stop offset="1" stopColor="#0E0A2E" /></linearGradient>
        <filter id={`${g}b`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={26} /></filter>
      </defs>
      <g opacity={po}>
        <rect x={L - 10} y={Tp - 10} width={PAPER.w + 20} height={PAPER.h + 20} rx={26} fill={GOLD} opacity={0.35 + 0.4 * flood} filter={`url(#${g}b)`} />
        <rect x={L} y={Tp} width={PAPER.w} height={PAPER.h} rx={20} fill={`url(#${g}f)`} stroke={OUT} strokeWidth={10} />
        <rect x={L + 16} y={Tp + 16} width={PAPER.w - 32} height={PAPER.h - 32} rx={12} fill="none" stroke={GOLD} strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={L + 90} y={Tp + 560 + i * 34} width={PAPER.w - 180 - (i % 2) * 120} height={10} rx={5} fill="#8C7BE0" opacity={0.5} />)}
        <path d={`M${L + 40} ${Tp + 40} L${L + 140} ${Tp + 40}`} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.25} />
        {flood > 0 && <rect x={L} y={Tp} width={PAPER.w} height={PAPER.h} rx={20} fill={GOLD} opacity={0.22 * flood * (1 - 0.5 * clamp01((t - T.life - 0.5) / 0.5))} />}
      </g>
      <CenterPop t={t} id="c11ti1" y={Tp + 210} size={64} cx={PAPER.x} words={[{w: 'الرغبة', at: T.t1}, {w: 'في', at: T.t1 + 0.25}, {w: 'القفز', at: T.t1 + 0.5}]} />
      <CenterPop t={t} id="c11ti2" y={Tp + 320} size={64} cx={PAPER.x} words={[{w: 'تؤكد', at: T.t2}]} />
      <CenterPop t={t} id="c11ti3" y={Tp + 440} size={76} cx={PAPER.x} words={[{w: 'الرغبة', at: T.t3}, {w: 'في', at: T.t3 + 0.25}, {w: 'الحياة', at: T.life, tone: 'gold'}]} />
      {flood > 0 && flood < 1 &&
        Array.from({length: 8}, (_, i) => {
          const a = (i / 8) * Math.PI * 2 + 0.2;
          return <Sparkle key={i} x={PAPER.x + Math.cos(a) * (380 + 120 * flood)} y={py + Math.sin(a) * (400 + 100 * flood)} r={26 * (1 - flood) + 6} o={1 - flood} color="#FFF4C8" />;
        })}
      <Pop t={t} at={T.s14} x={400} y={980}>
        <StoryPerson x={400} y={1000} s={1.15} role="woman" outfit="labcoat" hair="long" rim={LABRIM} pose="point" t={t} id="c11hames14" />
      </Pop>
      {t >= T.named && ny < 1300 && (
        <g transform={`translate(${nx} ${ny}) rotate(${nrot}) scale(0.82)`}>
          <StickyNote t={t} id="c11note14" />
        </g>
      )}
    </g>
  );
};

// ═════════════════════════════ S15 · 725.66 · back on the bridge: the red arrow is struck out — it is NOT a push ═══════
export const S15: React.FC<{t: number}> = ({t}) => {
  const v = viewAt(t, [[T.s15, 0.66, 0.5, 1.22], [T.s15 + 0.05, 0.66, 0.48, 1.32, 3]]);
  const X = plateXf(v);
  const p = {x: 1400, y: 676, s: 0.86};
  const [hx, hy] = X.pt(...youHead(p.x, p.y, p.s));
  const wv = t < T.lift ? [hx - 150, hy - 60] : move(t, T.lift, [hx - 150, hy - 60], [180, -160], 0.8);
  const ax0 = hx - 200, ay0 = hy + 10, ax1 = hx - 520, ay1 = hy + 330;
  const snapK = ease.out(clamp01((t - T.cross) / 0.5));
  const ao = (t < T.s15 + 0.3 ? clamp01((t - T.s15) / 0.3) : 1) * (1 - clamp01((t - T.cross - 0.5) / 0.4));
  const xq = pop(t, T.cross);
  const mx = (ax0 + ax1) / 2, my = (ay0 + ay1) / 2;
  const half = (a: number) => {
    const [sx, sy, ex, ey] = a === 0 ? [ax0, ay0, mx, my] : [mx, my, ax1, ay1];
    return `M${sx} ${sy} L${ex} ${ey}`;
  };
  return (
    <g>
      <Plate t={t} src={BRIDGE} id="c11br15" v={v} />
      <g transform={X.tf}>
        <ellipse cx={p.x} cy={p.y + 4} rx={110 * p.s} ry={18 * p.s} fill="#000" opacity={0.3} />
        <YouPerson t={t} id="c11you15" x={p.x} y={p.y} s={p.s} flip poses={[[T.s15, 'idle'], [T.cross + 0.3, 'cheer']]} />
      </g>
      {ao > 0 && (
        <g opacity={ao}>
          <g transform={`rotate(${-26 * snapK} ${mx} ${my}) translate(${-30 * snapK} ${-20 * snapK})`}>
            <path d={half(0)} stroke={RED} strokeWidth={10} strokeDasharray="22 14" strokeLinecap="round" />
          </g>
          <g transform={`rotate(${30 * snapK} ${mx} ${my}) translate(${20 * snapK} ${50 * snapK})`}>
            <path d={half(1)} stroke={RED} strokeWidth={10} strokeDasharray="22 14" strokeLinecap="round" />
            <path d={`M${ax1 + 60} ${ay1 - 10} L${ax1} ${ay1} L${ax1 + 8} ${ay1 - 60}`} fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      )}
      <RedWave t={t} x={wv[0]} y={wv[1]} s={0.8} o={1} seed={9} />
      {xq.o > 0 && (
        <g transform={`translate(${mx} ${my}) scale(${xq.s}) rotate(${-6})`} opacity={xq.o * (1 - clamp01((t - T.cross - 1.2) / 0.4))}>
          <circle r={110} fill={GOLD} opacity={0.25} />
          <path d="M-70 -70 L70 70 M70 -70 L-70 70" stroke={OUT} strokeWidth={46} strokeLinecap="round" />
          <path d="M-70 -70 L70 70 M70 -70 L-70 70" stroke={GOLD} strokeWidth={30} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

// ═════════════════════════════ S16 ★ · 728.94 · THE HEARTBEAT — the whisper becomes a gold heartbeat: «أنا أبي أعيش» ═══
const B16 = {...BOARD, focus: [{at: T.s16, n: 10, zoom: 1.5, dur: 1.0}]} as Omit<BrainBoardProps, 't' | 'id'>;
const ecgD = (x0: number, y0: number, x1: number, y1: number, amp: number) => {
  const N = 90, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
  const spike = (u: number, c: number) => {
    const d = (u - c) / 0.025;
    if (Math.abs(d) > 2.2) return 0;
    if (d < -1) return 0.25 * Math.sin((d + 2.2) * Math.PI / 1.2);
    if (d < 0) return -1.6 * (d + 1);
    if (d < 1) return 1.6 * (d - 0) - 1.6 + 1.6;
    return -0.4 * Math.sin((d - 1) * Math.PI / 1.2);
  };
  let s = '';
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const o = amp * (spike(u, 0.3) + spike(u, 0.68));
    s += `${i ? 'L' : 'M'}${(x0 + dx * u + nx * o).toFixed(1)} ${(y0 + dy * u + ny * o).toFixed(1)} `;
  }
  return s;
};
export const S16: React.FC<{t: number}> = ({t}) => {
  const P = {...B16, t, id: 'c11b16'} as BrainBoardProps;
  const [sx, sy] = socketXY(10, P);
  const bx = 960, by = 470;
  const [wx, wy] = move(t, T.s16, [sx - 40, sy - 520], [sx, sy], 0.5);
  const gold = ease.inOut(clamp01((t - T.ecg) / 0.35));
  const draw = ease.inOut(clamp01((t - T.ecg - 0.1) / 0.8));
  const beats = [T.scream, T.scream + 0.42];
  const bk = beatK(t, beats, 0.18);
  const amp = 30 + 34 * bk;
  const g = uid('c11ecg', 's16');
  const d = ecgD(sx + 40, sy + 112, bx - 190, by + 112, amp);
  cueSfx('sparkle', 'c11-ecg', t >= T.ecg && t < T.ecg + 0.3, sx, {at: T.ecg, hit: 0.12});
  return (
    <g>
      <g transform={brainCamT(t, P)}>
        <NightSky t={t} id="c11b16-sky" />
        <GridFloor id="c11b16-floor" t={t} wide />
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
      <CenterPop t={t} id="c11t16" y={930} size={150} cx={760} words={[{w: 'أنا', at: T.ana}, {w: 'أبي', at: T.abi}, {w: 'أعيش', at: T.aish, tone: 'gold'}]} />
    </g>
  );
};

// ═════════════════════════════ S17–S18 · the warm room: if it keeps coming → talk to someone you trust ═══════════════════
const WIN_R = {x: 760, y: 90, w: 420, h: 465};
const YOU17 = {x: 640, y: 960, s: 1.1};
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
    <rect x={-110} y={-75} width={220} height={150} fill="#2A2238" opacity={0.65 * dim} />
  </g>
);
const Wisp: React.FC<{t: number; x: number; y: number; o: number; gold?: number}> = ({t, x, y, o, gold = 0}) => {
  if (o <= 0.01) return null;
  const d = `M${x - 120} ${y} ` + Array.from({length: 6}, (_, i) => `Q${x - 100 + i * 45} ${y + (i % 2 ? -26 : 26) + Math.sin(t * 2 + i) * 8} ${x - 80 + i * 45} ${y}`).join(' ');
  return <path d={d} fill="none" stroke={gold > 0 ? GOLD : '#D4CEE2'} strokeWidth={8} strokeLinecap="round" opacity={0.65 * o} transform={`translate(${Math.sin(t * 0.9) * 18} 0)`} />;
};
const WindowSky: React.FC<{t: number}> = ({t}) => {
  const flips = [T.anytime, T.anytime + 0.38, T.anytime + 0.76];
  let i = -1;
  flips.forEach((f, k) => { if (t >= f) i = k; });
  const end = clamp01((t - T.anytime - 1.3) / 0.4);
  if (i < 0 || end >= 1) return null;
  const since = t - flips[i];
  const sc = Math.abs(Math.cos(Math.PI * clamp01(1 - since / 0.18) * 0.5));
  const day = i !== 1;
  const cx = WIN_R.x + WIN_R.w / 2, cy = WIN_R.y + WIN_R.h * 0.42;
  return (
    <g opacity={1 - end}>
      <rect x={WIN_R.x + 8} y={WIN_R.y + 8} width={WIN_R.w - 16} height={WIN_R.h - 16} fill={day ? '#7EC8F2' : '#141048'} />
      <g transform={`translate(${cx} ${cy}) scale(${sc} 1)`}>
        {day ? (
          <g><circle r={70} fill="#FFD84A" stroke={OUT} strokeWidth={7} />{Array.from({length: 8}, (_, k) => <rect key={k} x={-5} y={-112} width={10} height={26} rx={5} fill="#FFD84A" transform={`rotate(${k * 45})`} />)}</g>
        ) : (
          <g><circle r={66} fill="#F4EFD8" stroke={OUT} strokeWidth={7} /><circle cx={26} cy={-14} r={56} fill="#141048" /></g>
        )}
      </g>
    </g>
  );
};
const Room: React.FC<{t: number; warm: number; children?: React.ReactNode; dim?: number}> = ({t, warm, children, dim = 0}) => (
  <g>
    <RoomWorld t={t} id="c11room" winX={WIN_R.x} winY={WIN_R.y} />
    <WindowSky t={t} />
    <rect x={WIN_R.x} y={WIN_R.y} width={WIN_R.w} height={WIN_R.h} rx={22} fill="none" stroke="#1E1210" strokeWidth={16} />
    <BridgePicture dim={dim} />
    <Clock t={t} x={1470} y={250} />
    {/* the floor lamp — glows gold as the room warms */}
    <g transform="translate(170 960)">
      <ellipse cx={20} cy={8} rx={330 * (0.6 + 0.4 * warm)} ry={46} fill="#FFC970" opacity={0.12 + 0.25 * warm} />
      <circle cx={0} cy={-520} r={150 + 60 * warm} fill="#FFC970" opacity={0.12 + 0.3 * warm} />
      <rect x={-8} y={-480} width={16} height={480} fill="#3A2A22" stroke={OUT} strokeWidth={5} />
      <ellipse cx={0} cy={-4} rx={60} ry={14} fill="#3A2A22" stroke={OUT} strokeWidth={5} />
      <path d="M-80 -470 L-50 -580 H50 L80 -470 Z" fill={warm > 0.3 ? '#FFD98A' : '#E8C890'} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    </g>
    <rect x={0} y={0} width={W} height={1080} fill="#FFB547" opacity={0.08 * warm} />
    {children}
  </g>
);
export const S17: React.FC<{t: number}> = ({t}) => {
  const turns = [T.thoughts, T.constant + 0.45, T.constant + 0.9];
  const wo = t < T.thoughts ? 0 : 0.6 + 0.4 * beatK(t, turns, 0.3);
  const dim = ease.inOut(clamp01((t - T.notHigh) / 0.5));
  const [hx, hy] = youHead(YOU17.x, YOU17.y, YOU17.s);
  cueSfx('swish', 'c11-sun', t >= T.anytime && t < T.anytime + 0.2, 970, {at: T.anytime});
  return (
    <Room t={t} warm={0} dim={dim}>
      <ellipse cx={YOU17.x + 30} cy={YOU17.y + 4} rx={170} ry={20} fill="#000" opacity={0.3} />
      <YouPerson t={t} id="c11you17" x={YOU17.x} y={YOU17.y} s={YOU17.s} sit="sofa" poses={[[T.s17, 'idle'], [T.notHigh, 'think']]} />
      <Wisp t={t} x={hx + 220} y={hy - 140} o={ease.out(clamp01((t - T.thoughts) / 0.5)) * wo} />
    </Room>
  );
};
/** the trusted friend: a YouPerson body in a white thobe with a ghutra + agal (warm rim) */
const Friend: React.FC<{t: number; x: number; y: number; s: number; pose?: YouPose}> = ({t, x, y, s, pose = 'idle'}) => {
  const [hx, hy0] = youHead(x, y, s);
  const hy = hy0 + Math.sin(t * 2 + (('c11friend'.length * 1.7) % 6.28)) * 3 * s;
  const r = 78 * s;
  return (
    <g>
      <YouPerson t={t} id="c11friend" x={x} y={y} s={s} flip sit="chair" body="#EDE6D6" rim="#FFB547" pose={pose} />
      <path d={`M${hx - r * 1.08} ${hy + r * 0.2} Q${hx - r * 1.15} ${hy - r * 1.2} ${hx} ${hy - r * 1.16} Q${hx + r * 1.15} ${hy - r * 1.2} ${hx + r * 1.08} ${hy + r * 0.2} L${hx + r * 1.2} ${hy + r * 1.5} L${hx + r * 0.7} ${hy + r * 1.3} Q${hx + r * 0.85} ${hy - r * 0.2} ${hx} ${hy - r * 0.62} Q${hx - r * 0.85} ${hy - r * 0.2} ${hx - r * 0.7} ${hy + r * 1.3} L${hx - r * 1.2} ${hy + r * 1.5} Z`}
        fill="#F7F4EC" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <ellipse cx={hx} cy={hy - r * 0.78} rx={r * 0.92} ry={r * 0.22} fill="none" stroke="#14101C" strokeWidth={9 * s} />
    </g>
  );
};
export const S18: React.FC<{t: number}> = ({t}) => {
  const warm = ease.inOut(clamp01((t - T.s18) / 0.7));
  const [hx, hy] = youHead(YOU17.x, YOU17.y, YOU17.s);
  const wispGone = clamp01((t - T.talk) / 0.6);
  const doorO = ease.out(clamp01((t - T.door) / 0.4));
  const FR = {x: 1160, y: 960, s: 1.1};
  const fy = moveTo(t, T.s18, FR.y - 40, FR.y, 0.4, ease.out);
  const fq = pop(t, T.s18);
  const bub = (at: number, x: number, y: number, k: number) => {
    const q = pop(t, at);
    if (q.o <= 0) return null;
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
      {/* the lit doorway on the right */}
      <g opacity={doorO}>
        <rect x={1570} y={360} width={250} height={520} rx={12} fill="#FFD98A" opacity={0.85} stroke={OUT} strokeWidth={10} />
        <path d="M1570 880 L1420 1080 H1970 L1820 880 Z" fill="#FFD98A" opacity={0.25} />
      </g>
      {doorO > 0 && (
        <Pop t={t} at={T.door + 0.15} x={1695} y={880}>
          <StoryPerson x={1695} y={880} s={1.0} role="woman" outfit="labcoat" hair="bun" prop="clipboard" rim="#FFB547" flip pose={t >= T.expert ? 'up' : 'idle'} t={t} id="c11expert" />
        </Pop>
      )}
      <ellipse cx={YOU17.x + 30} cy={YOU17.y + 4} rx={170} ry={20} fill="#000" opacity={0.3} />
      <YouPerson t={t} id="c11you17" x={YOU17.x} y={YOU17.y} s={YOU17.s} sit="sofa" poses={[[T.s17, 'think'], [T.talk, 'talk']]} />
      <Wisp t={t} x={hx + 220} y={hy - 140} o={1 - wispGone} />
      {wispGone > 0 && wispGone < 1 &&
        Array.from({length: 7}, (_, i) => <Sparkle key={i} x={hx + 120 + i * 34} y={hy - 140 - 80 * ease.out(wispGone) + (i % 2) * 20} r={18 * (1 - wispGone) + 5} o={1 - wispGone} color="#FFE07A" />)}
      <g transform={`translate(0 ${fy - FR.y})`} opacity={fq.o}>
        <ellipse cx={FR.x - 30} cy={FR.y + 4} rx={150} ry={20} fill="#000" opacity={0.3} />
        <Friend t={t} x={FR.x} y={FR.y} s={FR.s} pose={t >= T.talk + 0.6 ? 'talk' : 'idle'} />
      </g>
      {bub(T.talk, 870, 500, 0)}
      {bub(T.talk + 0.55, 960, 380, 1)}
      <NPill text="أحد تثق فيه" x={FR.x} y={430} size={48} kind="white" id="c11p-trust" p={pp(t, T.trust)} />
      <NPill text="مختص" x={1695} y={300} size={48} kind="white" id="c11p-expert" p={pp(t, T.expert)} />
    </Room>
  );
};
