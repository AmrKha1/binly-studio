// Custom shots for C09 «الديجافو» (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the
// shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// Palette: warm lantern gold (the hall plate) → blue double exposure; red only for the scary part (S14–S15).
// One MIND scene (Mind, MindWorld blue) runs S9 (inside the portal) → S10 → S11 → S12 (reverse portal).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, lerp, phaseOf, popRef, rand} from '../../../kit/anim';
import {GlowText, GridFloor, NPill, NightSky, RevealRing, Sparkle, WordPop, textWidth} from '../../../kit/night';
import type {PopWord} from '../../../kit/night';
import {Bubble, HeroObject, Mark, Rays} from '../../../kit/night-fx';
import {HoloRing, NightCity, RoomWorld, ScienceWorld, StoryPerson} from '../../../kit/night-worlds';
import {CloudWorld} from '../../../kit/night-props';
import {Callout, Lineup} from '../../../kit/night-story';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {BoardStage, BrainBoard, GlitchTag, HeadPortal, MemoryReel, MindWorld, NeuronPath, YouPerson, brainCamT, portalT, socketXY} from '../shared';
import type {BrainBoardProps} from '../shared';
import {OUT} from '../shared/util';
import boardJson from '../../../../videos/ar-weird-brain/board.json';

const BOARD = boardJson as unknown as Omit<BrainBoardProps, 't' | 'id'>;

const T = {
  s1: 499.86, // «الديجافو» (title)
  title: 499.95,
  s2: 500.78, // «تدخل مكان»
  first: 501.6, // «لأول مرة»
  stop: 502.7, // (he stops, looks up)
  feel: 503.8, // «يجيك الإحساس»
  s3: 505.1, // «انت عشت هاللحظة قبل»
  relived: 505.4, // «عشت»
  words: 506.6, // «نفس الكلام»
  light: 507.7, // «نفس الإضاءة»
  sound: 508.9, // «نفس الصوت»
  s4: 510.08, // «وتحس حتى إنك تعرف»
  ghost: 510.1,
  twoSec: 511.9, // «بعد ثانيتين»
  gone: 512.75, // «وبعدها يختفي»
  lost: 513.85, // «مخبوص»
  s5: 515.02, // «بعض الباحثين»
  est: 516.2, // «يقدّرون»
  twoThirds: 516.8, // «ثلثين البشر»
  s6: 518.32, // «والناس»
  history: 518.9, // «عبر التاريخ»
  dream: 520.4, // «حلم»
  past: 521.65, // «حياة سابقة»
  matrix: 522.9, // «خلل في المصفوفة»
  science: 524.5, // «العلم يقول شي ثاني»
  s7: 525.96, // «الباحثة آن كليري»
  cleary: 526.45, // «آن كليري»
  theory: 527.4, // «تفسير»
  newPlace: 529.4, // «المكان الجديد»
  s8: 529.94, // «يشبه»
  like: 530.9, // «يشبه»
  layout: 531.45, // «في ترتيبه»
  visited: 532.15, // «مكان زرته قبل»
  forgot: 532.95, // «ونسيته تماماً»
  familiar: 534.05, // «مخك يحس بالألفة»
  source: 535.5, // «ما يقدر يحدد مصدرها»
  s9: 537.08, // «وكريس مولان وزملاؤه»
  moulin: 537.25, // «مولان»
  nicer: 539.6, // «أجمل»
  dive: 540.95, // «جهاز فحص» (HeadPortal)
  s10: 542.7, // «جزء من مخك»
  fire: 543.6, // «يطلق إشارة»
  says: 544.5, // «هذا مألوف»
  wrong: 545.25, // «بالغلط»
  checker: 545.75, // «وجزء ثاني يفحص»
  scan: 546.7, // «يفحص»
  no: 547.45, // «لا لا، هذا جديد»
  ok: 548.4,
  s11: 549.12, // «والتعارض»
  clash: 549.15,
  shiver: 550.7, // «الإحساس الغريب»
  edge: 551.8,
  s12: 552.3, // «يعني الديجافو مو عطل»
  tag: 552.5,
  notBroken: 553.4, // «مو عطل»
  works: 554.8, // «نظام الفحص»
  s13: 556.34, // «وعشان كده»
  young: 557.0, // «الشباب»
  older: 558.2, // «ويقل كل ما كبرت»
  s14: 559.82, // «بس الجزء المرعب»
  patients: 561.0, // «مولان درس مرضى»
  lobe: 563.2, // «الفص الصدغي»
  haveIt: 564.7, // «وعندهم ديجافو»
  chronic: 566.1, // «مزمن ما يوقف»
  s15: 567.32, // «يسلّمون»
  strangers: 568.3, // «ناس غريبين»
  friends: 569.4, // «كأنهم أصحابهم»
  years: 570.25, // «من سنين»
  s16: 570.72, // «تخيل تعيش كل يوم»
  snap: 571.5, // «كل يوم» (board.json items[7].at)
  sure: 572.6, // «متأكد»
  tagB: 573.75, // «عشته قبل» (board.json items[7].tagAt)
};

const GOLD = '#FCC018';
const BLUE = '#5AA8FF';
const ICE = '#9FD4FF';
const CYAN = '#57D9FA';
const CYANRIM = '#7FD8FF';
const RED = '#FF5A4E';
const GREY = '#4A4F66';
const GREYRIM = '#8A90A8';
const HALL = 'ar-weird-brain/bg/new-place.jpg';
const LANTERN: [number, number] = [976, 205]; // the lantern in the plate's own 1920×1080 frame
const ARCH: [number, number] = [995, 330];

// ─────────────────────────────── local helpers (from C02 / C03 / C04)
const pop = (t: number, at: number) => popRef(clamp01((t - at) / 0.3));
const sfx = (kind: string, key: string, t: number, at: number, x = 960, hit = 0.1) =>
  cueSfx(kind, key, t >= at && t < at + 0.3, x, {at, hit});
const youBob = (t: number, id: string) => Math.sin(t * 2 + ((id.length * 1.7) % 6.28)) * 3;

/** WordPop centred on cx (Arabic: right edge from the real word widths) — from C03 */
const Centered: React.FC<{t: number; id: string; words: PopWord[]; y: number; size: number; cx?: number; out?: number}> = ({t, id, words, y, size, cx = 960, out}) => {
  const ws = words.map((w) => textWidth(w.w, size));
  let total = 0;
  ws.forEach((w, i) => { total += w + (i < ws.length - 1 ? Math.max(size * 0.2, 0.085 * (w + ws[i + 1])) : 0); });
  return <WordPop t={t} id={id} words={words} y={y} size={size} right={cx + total / 2} out={out} />;
};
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

/** a plate view: (fx, fy) focus 0..1 + scale; the overlay transform maps the plate's 1920×1080 frame to the screen (C02) */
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
/** the hall plate (painted, natural look) with a warm dust layer */
const Hall: React.FC<{t: number; id: string; v: PV}> = ({t, id, v}) => (
  <g>
    <PlateWorld t={t} src={HALL} id={id} at={0} dur={1} from={v} to={v} look="natural" />
    <PlateFx t={t} kind="dust" density={0.6} seed={8} color="#FFE2A8" />
  </g>
);
/** the hall plate as an HTML image inside SVG (for screens / cards: scaled + clipped by the caller) */
const PlateImg: React.FC<{w?: number; h?: number; x?: number; y?: number}> = ({w = 1920, h = 1080, x = 0, y = 0}) => (
  <foreignObject x={x} y={y} width={w} height={h}>
    <Img src={staticFile(HALL)} style={{width: w, height: h, objectFit: 'cover', display: 'block'}} />
  </foreignObject>
);
/** the warm living glow of the lantern (plate coordinates) */
const LanternGlow: React.FC<{t: number; flare?: number}> = ({t, flare = 0}) => (
  <g>
    <circle cx={LANTERN[0]} cy={LANTERN[1]} r={150 + 90 * flare} fill="#FFC870" opacity={0.22 + 0.06 * Math.sin(t * 5.3) + 0.45 * flare} filter="blur(34px)" />
    {flare > 0 && <Sparkle x={LANTERN[0] + 40} y={LANTERN[1] - 40} r={36 * flare} o={flare} color="#FFF4C8" />}
  </g>
);

/** the ⟳ loop icon (two arcs + arrowheads), centre x,y, radius r, rotation rot (deg) */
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

/** an element that pops in at `at` (reference pop) around (x, y), optional exit */
const Pop: React.FC<{t: number; at: number; x: number; y: number; out?: number; children: React.ReactNode}> = ({t, at, x, y, out, children}) => {
  const q = pop(t, at);
  const o = q.o * (out !== undefined ? 1 - clamp01((t - out) / 0.25) : 1);
  if (o <= 0.01) return null;
  return <g transform={`translate(${x} ${y}) scale(${q.s}) translate(${-x} ${-y})`} opacity={o}>{children}</g>;
};

// ─────────────────────────────── S1 · 499.86 · «الديجافو» — the board, socket 8 lights
export const S1: React.FC<{t: number}> = ({t}) => (
  <BoardStage t={t} id="c09b1" board={BOARD}>
    <Centered t={t} id="c09t1" y={940} size={140} cx={900} words={[{w: 'الديجافو', at: T.title, tone: 'gold'}]} />
  </BoardStage>
);

// ─────────────────────────────── S2 · 500.78 · «تدخل مكان لأول مرة… وفجأة يجيك الإحساس»
const YOU_S = 1.15;
export const S2: React.FC<{t: number}> = ({t}) => {
  const v = viewAt(t, [[T.s2, 0.62, 0.6, 1.02], [T.s2 + 0.05, 0.52, 0.34, 1.14, 4.2]]);
  const X = plateXf(v);
  const id = 'c09you2';
  const yx = moveTo(t, T.s2 + 0.02, 1800, 1090, 1.7);
  const walking = t < T.s2 + 1.72;
  const glance = ease.inOut(clamp01((t - T.stop) / 0.45));
  const sh = t - T.feel;
  const ghostO = sh < 0 ? 0 : clamp01(sh / 0.2) * (0.5 - 0.22 * clamp01((sh - 0.7) / 0.5));
  const gdx = sh < 0 ? 0 : 14 * Math.sin(sh * 7);
  const flick = sh >= 0 && sh < 1.1 && Math.floor(t * 14) % 2 === 0;
  const [hx, hy] = X.pt(yx, 1000 + (-330 + youBob(t, id)) * YOU_S);
  const rip = clamp01(sh / 1.0);
  const [ax, ay] = X.pt(ARCH[0], ARCH[1] - 40);
  return (
    <g>
      <Hall t={t} id="c09hall2" v={v} />
      {ghostO > 0 && (
        <g transform={`translate(${gdx} ${-gdx * 0.4})`} opacity={ghostO}>
          <PlateWorld t={t} src={HALL} id="c09hall2g" at={0} dur={1} from={v} to={v} look="natural" />
          <rect x={-50} y={-50} width={2020} height={1180} fill="#3D7BFF" opacity={0.45} />
        </g>
      )}
      <g transform={X.tf}>
        <LanternGlow t={t} />
        <ellipse cx={yx} cy={1004} rx={120} ry={20} fill="#000000" opacity={0.3} />
        <YouPerson t={t} id={id} x={yx} y={1000} s={YOU_S} flip pose={walking ? 'walk' : 'idle'} walk={walking} glance={walking ? 0 : glance}
          rim={flick ? BLUE : '#FFC928'} />
      </g>
      {sh >= 0 && rip < 1 && (
        <g>
          <circle cx={hx} cy={hy} r={60 + 1500 * ease.out(rip)} fill="none" stroke={ICE} strokeWidth={34} opacity={0.35 * (1 - rip)} filter="blur(10px)" />
          <circle cx={hx} cy={hy} r={60 + 1500 * ease.out(rip)} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.7 * (1 - rip)} />
          <circle cx={hx} cy={hy} r={40 + 900 * ease.out(clamp01((sh - 0.18) / 0.9))} fill="none" stroke={BLUE} strokeWidth={10} opacity={0.5 * (1 - clamp01((sh - 0.18) / 0.9))} />
        </g>
      )}
      <g opacity={1 - clamp01((t - T.feel + 0.2) / 0.25)}>
        <NPill text="أول مرة" x={ax} y={ay} size={48} kind="white" id="c09first" p={(t - T.first) / 0.3} />
      </g>
    </g>
  );
};

// ─────────────────────────────── S3 · 505.10 · «انت عشت هاللحظة قبل. نفس الكلام، نفس الإضاءة، نفس الصوت»
/** the hall episode (its own 1920×1080 frame): you under the lantern; the same moment plays in both screens */
const EpHall: React.FC<{t: number; blue?: boolean}> = ({t, blue}) => {
  const flare = t >= T.light ? Math.sin(Math.PI * clamp01((t - T.light) / 0.9)) : 0;
  const ring = clamp01((t - T.sound) / 1.0);
  return (
    <g>
      <PlateImg />
      <LanternGlow t={t} flare={flare} />
      <ellipse cx={990} cy={1012} rx={150} ry={24} fill="#000000" opacity={0.3} />
      <YouPerson t={t} id={blue ? 'c09ep3b' : 'c09ep3a'} x={990} y={1010} s={1.3} flip pose="idle" glance={0.6} rim={blue ? BLUE : '#FFC928'} />
      <Bubble t={t} at={T.words} lines={['…']} x={1380} y={390} tx={1080} ty={560} size={110} />
      {t >= T.sound && ring < 1 && [0, 0.3].map((d) => {
        const u = clamp01((t - T.sound - d) / 0.8);
        return u > 0 && u < 1 ? <circle key={d} cx={990} cy={560} r={120 + 620 * ease.out(u)} fill="none" stroke="#FFFFFF" strokeWidth={22} opacity={0.75 * (1 - u)} /> : null;
      })}
      {blue && <rect x={0} y={0} width={1920} height={1080} fill="#3D7BFF" opacity={0.3} />}
    </g>
  );
};
export const S3: React.FC<{t: number}> = ({t}) => {
  const k = ease.inOut(clamp01((t - T.s3 - 0.04) / 0.5));
  const ax = lerp(960, 1400, k), ay = lerp(500, 500, k), as = lerp(1, 0.76, k);
  const bq = popRef(clamp01((t - T.relived) / 0.35));
  const loopO = clamp01((t - T.relived - 0.1) / 0.3);
  return (
    <g>
      <NightSky t={t} id="c09sky3" />
      <circle cx={960} cy={520} r={620} fill={BLUE} opacity={0.14} filter="blur(70px)" />
      <g transform={`translate(${ax} ${ay}) scale(${as}) translate(-960 -500)`}>
        <MemoryReel t={t} id="c09reelA" x={960} y={500} w={1100} episodes={[{title: 'الحين', at: T.s3 - 1, children: <EpHall t={t} />}]} />
      </g>
      {bq.o > 0 && (
        <g transform={`translate(520 500) scale(${0.76 * bq.s}) translate(-960 -500)`} opacity={bq.o}>
          <defs><clipPath id="c09reelBc"><rect x={-200} y={-200} width={2400} height={500 + 309 + 236} /></clipPath></defs>
          <g clipPath="url(#c09reelBc)">
            <MemoryReel t={t} id="c09reelB" x={960} y={500} w={1100} episodes={[{title: 'قبل', at: T.relived, children: <EpHall t={t} blue />}]} />
          </g>
        </g>
      )}
      <Loop x={960} y={500} r={66 * popRef(loopO).s} rot={(t - T.relived) * 150} o={loopO} c={GOLD} glow={GOLD} />
    </g>
  );
};

// ─────────────────────────────── S4 · 510.08 · «وتحس حتى إنك تعرف وش بيصير بعد ثانيتين… وبعدها يختفي، ويخليك مخبوص»
const YOU4 = {x: 1090, y: 1000};
export const S4: React.FC<{t: number}> = ({t}) => {
  const v = viewAt(t, [[T.s4, 0.5, 0.62, 1.46], [T.s4 + 0.02, 0.5, 0.6, 1.54, 4.8]]);
  const X = plateXf(v);
  const id = 'c09you4';
  const [hx, hy] = X.pt(YOU4.x, YOU4.y + (-330 + youBob(t, id)) * YOU_S);
  // the blue ghost of you, two steps ahead
  const gx = moveTo(t, T.ghost, YOU4.x, YOU4.x - 290, 1.2);
  const gWalk = t >= T.ghost && t < T.ghost + 1.2;
  const gIn = clamp01((t - T.ghost) / 0.3);
  const gOut = clamp01((t - T.gone) / 0.4);
  const gO = 0.55 * gIn * (1 - gOut);
  const [gsx, gsy] = X.pt(gx, YOU4.y - 330 * YOU_S);
  // the clock: hand jumps two ticks
  const hand = (t >= T.twoSec ? 30 : 0) + (t >= T.twoSec + 0.35 ? 30 : 0);
  const kick = (at: number) => (t >= at ? 10 * Math.exp(-(t - at) * 9) * Math.sin((t - at) * 30) : 0);
  const clockO = 1 - clamp01((t - T.lost + 0.2) / 0.25);
  const cx = hx + 290, cy = hy - 60;
  const look = t >= T.lost ? 0.5 + 0.5 * Math.sin((t - T.lost) * 4.5 - Math.PI / 2) : 0;
  sfx('swish', 'c09-ghost', t, T.ghost, gsx);
  sfx('pop', 'c09-clock', t, T.twoSec - 0.05, cx);
  return (
    <g>
      <Hall t={t} id="c09hall4" v={v} />
      <g transform={X.tf}>
        <LanternGlow t={t} />
        <ellipse cx={YOU4.x} cy={YOU4.y + 4} rx={120} ry={20} fill="#000000" opacity={0.3} />
        {gO > 0 && (
          <g opacity={gO}>
            <ellipse cx={gx} cy={YOU4.y - 200} rx={150} ry={260} fill={BLUE} opacity={0.4} filter="blur(26px)" />
            <YouPerson t={t + 0.4} id="c09ghost4" x={gx} y={YOU4.y} s={YOU_S} flip pose={gWalk ? 'walk' : 'idle'} walk={gWalk} body="#3D7BFF" rim={ICE} />
          </g>
        )}
        <YouPerson t={t} id={id} x={YOU4.x} y={YOU4.y} s={YOU_S} flip pose="idle" glance={look} />
      </g>
      {/* the ghost dissolves into sparkles */}
      {gOut > 0 && gOut < 1 && [0, 1, 2, 3, 4, 5].map((i) => (
        <Sparkle key={i} x={gsx + (rand(i * 3.1) - 0.5) * 220} y={gsy + 60 + (rand(i * 5.7) - 0.3) * 380 - gOut * 120} r={22 * (1 - gOut) + 6} o={1 - gOut} color={ICE} />
      ))}
      {/* the clock + «بعد ثانيتين» */}
      {clockO > 0 && (
        <g opacity={clockO}>
          <Pop t={t} at={T.twoSec - 0.05} x={cx} y={cy}>
            <circle cx={cx} cy={cy} r={92} fill={BLUE} opacity={0.35} filter="blur(16px)" />
            <circle cx={cx} cy={cy} r={74} fill="#F4F8FF" stroke={OUT} strokeWidth={9} />
            {Array.from({length: 12}, (_, i) => (
              <circle key={i} cx={cx + Math.sin((i * Math.PI) / 6) * 56} cy={cy - Math.cos((i * Math.PI) / 6) * 56} r={i % 3 === 0 ? 6 : 3.5} fill={OUT} />
            ))}
            <path d={`M${cx} ${cy} L${cx} ${cy - 30}`} stroke={OUT} strokeWidth={9} strokeLinecap="round" transform={`rotate(-60 ${cx} ${cy})`} />
            <path d={`M${cx} ${cy} L${cx} ${cy - 52}`} stroke="#E23A4E" strokeWidth={7} strokeLinecap="round" transform={`rotate(${hand + kick(T.twoSec) + kick(T.twoSec + 0.35)} ${cx} ${cy})`} />
            <circle cx={cx} cy={cy} r={8} fill={OUT} />
          </Pop>
          <NPill text="بعد ثانيتين" x={cx} y={cy + 140} size={48} kind="white" id="c09two" p={(t - T.twoSec) / 0.3} />
        </g>
      )}
      {[-1, 0, 1].map((k, i) => (
        <Pop key={k} t={t} at={T.lost + i * 0.12} x={hx + k * 140} y={hy - 210 - (k === 0 ? 50 : 0)}>
          <g transform={`translate(0 ${Math.sin(t * 3 + i) * 8})`}>
            <GlowText text="؟" x={hx + k * 140} y={hy - 210 - (k === 0 ? 50 : 0)} size={100} tone="grey" id={`c09q4-${i}`} />
          </g>
        </Pop>
      ))}
    </g>
  );
};

// ─────────────────────────────── S5 · 515.02 · «بعض الباحثين يقدّرون إن ثلثين البشر جربوه»
const TRIO = [
  {role: 'oldMan' as const, x: 900, lit: false},
  {role: 'woman' as const, x: 1210, lit: true},
  {role: 'man' as const, x: 1520, lit: true},
];
const TRIO_Y = 900, TRIO_S = 1.02;
const Trio: React.FC<{t: number; dx?: number; o?: number}> = ({t, dx = 0, o = 1}) => (
  <g opacity={o} transform={`translate(${dx} 0)`}>
    {TRIO.map((p, i) => {
      const q = pop(t, T.s5 + 0.02 + (2 - i) * 0.09);
      const lit = p.lit ? clamp01((t - T.twoThirds - (p.x > 1300 ? 0 : 0.15)) / 0.3) : 0;
      if (q.o <= 0) return null;
      const hy = TRIO_Y - 340 * TRIO_S;
      return (
        <g key={i}>
          <g transform={`translate(${p.x} ${TRIO_Y}) scale(${q.s}) translate(${-p.x} ${-TRIO_Y})`} opacity={q.o}>
            {lit > 0 && <ellipse cx={p.x} cy={TRIO_Y - 200} rx={170} ry={280} fill={BLUE} opacity={0.35 * lit} filter="blur(28px)" />}
            <StoryPerson x={p.x} y={TRIO_Y} s={TRIO_S} role={p.role} t={t + i} id={`c09trio${i}`} body={lit > 0.5 ? '#2F6FE0' : GREY} rim={lit > 0.5 ? '#5AD0FF' : GREYRIM} />
          </g>
          {lit > 0 && <Loop x={p.x} y={hy - 130} r={40 * popRef(lit).s} rot={t * 160 + i * 40} o={lit} c={GOLD} glow={GOLD} />}
        </g>
      );
    })}
  </g>
);
export const S5: React.FC<{t: number}> = ({t}) => {
  const br = ease.inOut(clamp01((t - T.est) / 0.5));
  return (
    <g>
      <ScienceWorld t={t} id="c09sci5" />
      <rect x={-50} y={-50} width={2020} height={1180} fill="#1A3A9A" opacity={0.3} />
      <circle cx={1210} cy={540} r={520} fill={BLUE} opacity={0.14} filter="blur(60px)" />
      <HoloRing x={1210} y={TRIO_Y + 6} rx={520} t={t} />
      <Trio t={t} />
      {br > 0 && (
        <g>
          <defs><clipPath id="c09brc"><rect x={1720 - 1000 * br} y={250} width={1000 * br + 10} height={140} /></clipPath></defs>
          <path d="M740 370 Q740 310 800 310 H1150 Q1210 310 1210 270 Q1210 310 1270 310 H1620 Q1680 310 1680 370" fill="none" stroke="#FFFFFF" strokeWidth={8}
            strokeDasharray="4 18" strokeLinecap="round" clipPath="url(#c09brc)" opacity={0.9} />
        </g>
      )}
      <NPill text="ثلثين البشر" x={1210} y={190} size={56} kind="gold" id="c09twothirds" p={(t - T.twoThirds) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── S6 · 518.32 · «حلم شفته قبل، حياة سابقة، خلل في المصفوفة… العلم يقول شي ثاني»
const DreamNode: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-150} y={-150} width={300} height={300} fill="#22255A" />
    <path d="M-150 90 H150 V150 H-150 Z" fill="#3A3F88" />
    <ellipse cx={-20} cy={92} rx={110} ry={26} fill="#F2EEFF" stroke={OUT} strokeWidth={6} />
    <g transform="rotate(-70 -20 40)"><circle cx={-20} cy={40} r={44} fill="#16121F" stroke={GOLD} strokeWidth={6} /></g>
    <path d="M-60 70 Q-20 120 60 92 L90 140 H-120 Z" fill="#5B4FC8" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    {[0, 1].map((i) => <circle key={i} cx={30 + i * 26} cy={-6 - i * 28} r={8 + i * 5} fill="#F2EEFF" stroke={OUT} strokeWidth={4} />)}
    <path d="M40 -100 Q30 -130 60 -138 Q74 -160 100 -146 Q130 -150 126 -120 Q140 -96 112 -88 Q96 -70 72 -82 Q44 -74 40 -100 Z" fill="#F2EEFF" stroke={OUT} strokeWidth={5} />
    <path d="M-100 -110 A36 36 0 1 0 -60 -60 A28 28 0 1 1 -100 -110 Z" fill={GOLD} stroke={OUT} strokeWidth={5} transform={`rotate(${Math.sin(t * 1.5) * 6} -80 -80)`} />
  </g>
);
const PastNode: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-150} y={-150} width={300} height={300} fill="#3A2A22" />
    <circle cx={0} cy={-20} r={120} fill="#E8C28A" opacity={0.25} filter="blur(20px)" />
    <g opacity={0.8 + 0.1 * Math.sin(t * 3)}>
      <StoryPerson x={0} y={175} s={0.62} outfit="robe" hat="hood" body="#A07850" hatColor="#8A6440" rim="#F0D29A" t={t} id="c09past" />
    </g>
  </g>
);
const MatrixNode: React.FC<{t: number}> = ({t}) => {
  const fr = Math.floor(t * 12);
  const grid = (dx: number, col: string, o: number) => (
    <g transform={`translate(${dx} 0)`} opacity={o}>
      {Array.from({length: 7}, (_, c) => Array.from({length: 8}, (_, r) => {
        const one = rand(c * 31 + r * 7 + Math.floor(fr / 3) * 13) > 0.5;
        const x = -120 + c * 40, y = -130 + r * 36 + ((t * 40 + c * 17) % 36);
        return one
          ? <rect key={`${c}-${r}`} x={x - 3} y={y - 11} width={6} height={22} rx={3} fill={col} />
          : <ellipse key={`${c}-${r}`} cx={x} cy={y} rx={7} ry={11} fill="none" stroke={col} strokeWidth={4} />;
      }))}
    </g>
  );
  const glitch = t >= T.matrix && t < T.matrix + 0.3 ? 1 : (fr % 17 === 0 ? 0.6 : 0);
  return (
    <g>
      <rect x={-150} y={-150} width={300} height={300} fill="#04170C" />
      {glitch > 0 && grid(-8, '#FF2E5A', 0.7 * glitch)}
      {glitch > 0 && grid(8, '#3FE7FF', 0.7 * glitch)}
      {grid(0, '#3BEA7A', 1)}
    </g>
  );
};
export const S6: React.FC<{t: number}> = ({t}) => {
  const outK = ease.in(clamp01((t - (T.dream - 0.5)) / 0.45));
  const sw = clamp01((t - T.history) / 0.9);
  sfx('glitch', 'c09-matrix', t, T.matrix, 720);
  return (
    <g>
      <NightSky t={t} id="c09sky6" />
      <g opacity={0.6}><Rays t={t} id="c09rays6" x={1150} y={470} tone="violet" /></g>
      {outK < 1 && <Trio t={t} dx={outK * 900} o={1 - outK} />}
      {sw > 0 && sw < 1 && (
        <g transform={`translate(${lerp(2300, -900, ease.inOut(sw))} 0) skewX(-14)`}>
          <rect x={0} y={-50} width={700} height={1180} fill="#D9A066" opacity={0.22} filter="blur(30px)" />
          <rect x={250} y={-50} width={200} height={1180} fill="#F0C890" opacity={0.18} filter="blur(16px)" />
        </g>
      )}
      <Lineup t={t} id="c09myths" x={1170} y={450} r={150} gap={90} items={[
        {label: 'حلم', at: T.dream, node: <DreamNode t={t} />, mark: 'cross', markAt: T.science},
        {label: 'حياة سابقة', at: T.past, node: <PastNode t={t} />, mark: 'cross', markAt: T.science + 0.15},
        {label: 'خلل في المصفوفة', at: T.matrix, node: <MatrixNode t={t} />, mark: 'cross', markAt: T.science + 0.3},
      ]} />
    </g>
  );
};

// ─────────────────────────────── S7 + S8 · the fog of forgotten places: Anne Cleary's layout match
const PW = 760, PH = 500;
/** a floor-plan card (centre x,y). kind new = the hall (stairs, rug); old = a forgotten room (sofa, round table, floor lamp).
 *  draw 0..1 draws the lines on; gold 0..1 turns the SHARED layout gold; bg 0..1 the blue paper; furn {o, dx, dashed} */
const Plan: React.FC<{t: number; id: string; x: number; y: number; s?: number; kind: 'new' | 'old'; draw: number; gold?: number; bg?: number; furnO?: number; furnDx?: number; dashed?: boolean; pulse?: number}> = ({
  t, id, x, y, s = 1, kind, draw, gold = 0, bg = 1, furnO = 1, furnDx = 0, dashed, pulse = 0,
}) => {
  const lineC = kind === 'new' ? '#BFF4FF' : '#FFD3F0';
  const shared = gold > 0 ? (gold >= 1 ? GOLD : lineC) : lineC;
  const dash = (p: number) => ({pathLength: 1, strokeDasharray: `${p} 1`});
  const L = (d: string, c: string, w: number, p: number, k: string, extra?: object) => (
    <path key={k} d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" {...(p < 1 ? dash(p) : {})} {...extra} />
  );
  const sharedD = [
    'M-60 210 H-340 V-210 H340 V210 H60',
    'M-80 -210 Q0 -120 80 -210',
    'M-60 210 L-60 100 M-60 100 A110 110 0 0 1 50 210',
  ];
  const lamp = (
    <g opacity={draw}>
      <circle cx={0} cy={-40} r={22} fill="none" stroke={shared} strokeWidth={7} />
      {kind === 'new'
        ? [0, 45, 90, 135].map((a) => <path key={a} d="M-36 -40 H-26 M26 -40 H36" stroke={shared} strokeWidth={6} strokeLinecap="round" transform={`rotate(${a} 0 -40)`} />)
        : <path d="M-18 -10 H18" stroke={shared} strokeWidth={7} strokeLinecap="round" />}
    </g>
  );
  const fd = dashed ? {strokeDasharray: '16 14'} : {};
  const furn = kind === 'new' ? (
    <g>
      {L('M170 -190 H320 V150 H170 Z', lineC, 6, draw, 'st')}
      {draw >= 1 && Array.from({length: 10}, (_, i) => <path key={i} d={`M170 ${-160 + i * 30} H320`} stroke={lineC} strokeWidth={4} opacity={0.8} {...fd} />)}
      {L('M-170 -10 H110 V150 H-170 Z', lineC, 6, draw, 'rug')}
      {L('M-150 10 H90 V130 H-150 Z', lineC, 3, draw, 'rug2', {strokeDasharray: draw >= 1 ? '10 10' : undefined})}
    </g>
  ) : (
    <g opacity={furnO} transform={`translate(${furnDx} 0)`}>
      {L('M190 -150 H320 V110 H190 Z', lineC, 6, draw, 'sofa', fd)}
      {L('M220 -130 V90', lineC, 5, draw, 'sofa2', fd)}
      {L('M-90 70 m-70 0 a70 70 0 1 0 140 0 a70 70 0 1 0 -140 0', lineC, 6, draw, 'tbl', fd)}
      {L('M-300 -170 m-30 0 a30 30 0 1 0 60 0 a30 30 0 1 0 -60 0', lineC, 5, draw, 'plant', fd)}
    </g>
  );
  const g = `c09plan-${id}`;
  const glowW = 16 + 10 * pulse;
  return (
    <g transform={`translate(${x} ${y + Math.sin(t * 1.1 + phaseOf(id)) * 5}) scale(${s})`}>
      {bg > 0 && (
        <g opacity={bg}>
          <defs>
            <linearGradient id={`${g}bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={kind === 'new' ? '#2F6FE0' : '#5A4FC8'} /><stop offset="1" stopColor={kind === 'new' ? '#1C46A8' : '#33287A'} />
            </linearGradient>
          </defs>
          <rect x={-PW / 2 + 16} y={-PH / 2 + 20} width={PW} height={PH} rx={14} fill="#000000" opacity={0.35} />
          <rect x={-PW / 2} y={-PH / 2} width={PW} height={PH} rx={14} fill={`url(#${g}bg)`} />
          {Array.from({length: 27}, (_, i) => <line key={'v' + i} x1={-PW / 2 + i * 28} y1={-PH / 2} x2={-PW / 2 + i * 28} y2={PH / 2} stroke="#8DB6FF" strokeWidth={1.5} opacity={0.35} />)}
          {Array.from({length: 18}, (_, i) => <line key={'h' + i} x1={-PW / 2} y1={-PH / 2 + i * 28} x2={PW / 2} y2={-PH / 2 + i * 28} stroke="#8DB6FF" strokeWidth={1.5} opacity={0.35} />)}
          <rect x={-PW / 2} y={-PH / 2} width={PW} height={PH} rx={14} fill="none" stroke="#0E2A6E" strokeWidth={9} />
        </g>
      )}
      {gold > 0 && sharedD.map((d, i) => <path key={i} d={d} fill="none" stroke={GOLD} strokeWidth={glowW} opacity={0.4 * gold} filter="blur(8px)" strokeLinecap="round" />)}
      {sharedD.map((d, i) => L(d, gold > 0.5 ? GOLD : shared, 9, draw, `sh${i}`))}
      {lamp}
      {furn}
    </g>
  );
};
const PlanBg: React.FC<{t: number; id: string}> = ({t, id}) => (
  <g>
    <CloudWorld t={t} id={id} />
    <rect x={-50} y={-50} width={2020} height={1180} fill="#3A2A9A" opacity={0.28} />
    <circle cx={960} cy={500} r={600} fill={BLUE} opacity={0.12} filter="blur(70px)" />
  </g>
);
const BP7 = {x: 680, y: 450};
export const S7: React.FC<{t: number}> = ({t}) => {
  const rise = ease.out(clamp01((t - T.s7) / 0.5));
  const ay = lerp(1250, 900, rise);
  const bk = ease.out(clamp01((t - T.theory) / 0.55));
  const [bx, by] = [lerp(1180, BP7.x, bk), lerp(660, BP7.y, bk)];
  const drawP = ease.inOut(clamp01((t - T.newPlace) / 0.55));
  return (
    <g>
      <PlanBg t={t} id="c09fog7" />
      <HoloRing x={1300} y={906} rx={300} t={t} />
      <StoryPerson x={1300} y={ay} s={1.15} role="woman" outfit="labcoat" hair="bun" prop="clipboard" rim={CYANRIM} flip t={t} id="c09cleary"
        pose={t >= T.theory - 0.1 ? 'up' : 'idle'} />
      {bk > 0 && (
        <g opacity={clamp01(bk * 3)}>
          <Plan t={t} id="new7" x={bx} y={by} s={lerp(0.25, 1, bk)} kind="new" draw={drawP} />
        </g>
      )}
      <NPill text="آن كليري" x={1300} y={958} size={48} kind="white" id="c09cleary" p={(t - T.cleary) / 0.3} />
    </g>
  );
};
const NEWP = {x: 1310, y: 520};
export const S8: React.FC<{t: number}> = ({t}) => {
  const [nx, ny] = move(t, T.s8, [BP7.x, BP7.y], [NEWP.x, NEWP.y], 0.75);
  const oq = popRef(clamp01((t - T.like) / 0.35));
  const [ox, oy] = t < T.like + 0.12 ? [560, 520] : move(t, T.like + 0.12, [560, 520], [NEWP.x, NEWP.y], 0.5);
  const landed = clamp01((t - (T.layout + 0.1)) / 0.25);
  const blow = ease.in(clamp01((t - T.forgot) / 0.8));
  const pulse = t >= T.familiar ? Math.sin(Math.PI * clamp01((t - T.familiar) / 0.9)) : 0;
  // the searchlight
  const sl = clamp01((t - T.source) / 0.7);
  const ang = lerp(-75, -48, ease.inOut(sl));
  const slO = clamp01((t - T.source) / 0.2);
  const qAt = T.source + 0.65;
  sfx('pop', 'c09-old', t, T.like, 560);
  sfx('swish', 'c09-blow', t, T.forgot, 1100);
  return (
    <g>
      <PlanBg t={t} id="c09fog8" />
      <Plan t={t} id="new8" x={nx} y={ny} kind="new" draw={1} gold={landed} pulse={pulse} />
      {oq.o > 0 && (
        <g opacity={oq.o * (1 - 0.15 * landed)} transform={`translate(${ox} ${oy}) scale(${oq.s}) translate(${-ox} ${-oy})`}>
          <Plan t={t} id="old8" x={ox} y={oy} kind="old" draw={1} gold={landed} bg={1 - clamp01((t - (T.like + 0.25)) / 0.3)} furnO={1 - blow} furnDx={-260 * blow} dashed={t >= T.forgot} pulse={pulse} />
        </g>
      )}
      {/* mist puffs where the old furniture blows away */}
      {blow > 0 && blow < 1 && [0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={NEWP.x + 120 - i * 90 - blow * 380} cy={NEWP.y - 120 + i * 60 + Math.sin(i) * 30} r={50 + 50 * blow} fill="#DCE6FF" opacity={0.35 * (1 - blow)} filter="blur(14px)" />
      ))}
      {pulse > 0 && <circle cx={NEWP.x} cy={NEWP.y} r={420} fill={GOLD} opacity={0.12 * pulse} filter="blur(50px)" />}
      {slO > 0 && (
        <g opacity={slO}>
          <g transform={`translate(170 1110) rotate(${ang})`}>
            <path d="M0 -16 L980 -150 L980 150 L0 16 Z" fill="#FFF4C8" opacity={0.16} filter="blur(6px)" />
            <path d="M0 -8 L980 -70 L980 70 L0 8 Z" fill="#FFF4C8" opacity={0.14} />
          </g>
          <rect x={130} y={1050} width={80} height={60} rx={12} fill="#2A2F48" stroke={OUT} strokeWidth={6} />
        </g>
      )}
      <Pop t={t} at={qAt} x={440} y={330}>
        <circle cx={440} cy={330} r={110} fill="#DCE6FF" opacity={0.25} filter="blur(24px)" />
        <GlowText text="؟" x={440} y={330} size={160} tone="gold" id="c09q8" />
      </Pop>
      <NPill text="المكان الجديد" x={nx} y={ny - PH / 2 - 60} size={48} kind="white" id="c09newp" p={(t - T.s8 - 0.15) / 0.3} />
      <NPill text="مكان زرته قبل" x={NEWP.x} y={NEWP.y + PH / 2 + 70} size={48} kind="grey" id="c09visited" p={(t - T.visited) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── S10 / S11 · INSIDE: the lamp («مألوف») vs the checker («الفحص»)
const LAMP = {x: 430, y: 560};
const CHK = {x: 1490, y: 560};
const CARD = {x: 960, y: 500, w: 420, h: 260};
const MIND_CAM: [number, number, number, number][] = [
  [T.s10 - 2, 960, 540, 1.0], [T.s11 - 0.1, 960, 530, 1.03], [T.s11 + 0.6, 960, 505, 1.3], [T.s12, 960, 505, 1.34],
];
/** the brass lamp node (base at x, y) */
const LampNode: React.FC<{t: number; lit: number}> = ({t, lit}) => (
  <g>
    {lit > 0 && <circle cx={LAMP.x} cy={LAMP.y - 120} r={150} fill={GOLD} opacity={(0.35 + 0.08 * Math.sin(t * 6)) * lit} filter="blur(26px)" />}
    <path d={`M${LAMP.x - 70} ${LAMP.y + 60} H${LAMP.x + 70} L${LAMP.x + 40} ${LAMP.y} H${LAMP.x - 40} Z`} fill="#B07A2A" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    <rect x={LAMP.x - 14} y={LAMP.y - 60} width={28} height={62} fill="#C8903A" stroke={OUT} strokeWidth={6} />
    <circle cx={LAMP.x} cy={LAMP.y - 120} r={62} fill={lit > 0.5 ? '#FFE07A' : '#6A5A3A'} stroke={OUT} strokeWidth={8} />
    <circle cx={LAMP.x - 20} cy={LAMP.y - 140} r={16} fill="#FFFFFF" opacity={0.3 + 0.5 * lit} />
    <path d={`M${LAMP.x - 46} ${LAMP.y - 74} H${LAMP.x + 46} V${LAMP.y - 56} H${LAMP.x - 46} Z`} fill="#D9A040" stroke={OUT} strokeWidth={6} />
  </g>
);
/** the checker: a scanner arch with a magnifier eye on top (base at CHK.x, CHK.y + 60) */
const CheckerNode: React.FC<{t: number; scan: number}> = ({t, scan}) => (
  <g>
    <circle cx={CHK.x} cy={CHK.y - 120} r={150} fill={CYAN} opacity={0.25 + 0.2 * scan} filter="blur(26px)" />
    <path d={`M${CHK.x - 90} ${CHK.y + 60} V${CHK.y - 60} A90 90 0 0 1 ${CHK.x + 90} ${CHK.y - 60} V${CHK.y + 60}`} fill="none" stroke={OUT} strokeWidth={44} strokeLinecap="round" />
    <path d={`M${CHK.x - 90} ${CHK.y + 60} V${CHK.y - 60} A90 90 0 0 1 ${CHK.x + 90} ${CHK.y - 60} V${CHK.y + 60}`} fill="none" stroke="#2E6FB8" strokeWidth={28} strokeLinecap="round" />
    <path d={`M${CHK.x - 90} ${CHK.y + 40} V${CHK.y - 60} A90 90 0 0 1 ${CHK.x - 20} ${CHK.y - 146}`} fill="none" stroke="#9FD4FF" strokeWidth={7} strokeLinecap="round" opacity={0.7} />
    <g transform={`translate(${CHK.x} ${CHK.y - 200}) rotate(${Math.sin(t * 2) * 8})`}>
      <path d="M30 30 L70 70" stroke={OUT} strokeWidth={22} strokeLinecap="round" />
      <path d="M30 30 L70 70" stroke="#C8903A" strokeWidth={12} strokeLinecap="round" />
      <circle r={48} fill="#BFF4FF" stroke={OUT} strokeWidth={9} />
      <circle r={20} fill="#1A3A7A" />
      <circle cx={-14} cy={-14} r={9} fill="#FFFFFF" opacity={0.8} />
    </g>
    <rect x={CHK.x - 110} y={CHK.y + 56} width={220} height={22} rx={10} fill="#1E3A6E" stroke={OUT} strokeWidth={6} />
  </g>
);
/** the memory card (the hall picture in a gold frame), centre x,y; tint for the double image */
const MemCard: React.FC<{x: number; y: number; s?: number; tint?: string; o?: number; id: string}> = ({x, y, s = 1, tint, o = 1, id}) => {
  const {w, h} = CARD;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <rect x={-w / 2 - 18} y={-h / 2 - 18} width={w + 36} height={h + 36} rx={26} fill={tint ?? GOLD} opacity={0.35} filter="blur(14px)" />
      <rect x={-w / 2 - 12} y={-h / 2 - 12} width={w + 24} height={h + 24} rx={22} fill={GOLD} stroke={OUT} strokeWidth={8} />
      <defs><clipPath id={`c09card-${id}`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} /></clipPath></defs>
      <g clipPath={`url(#c09card-${id})`}>
        <PlateImg x={-w / 2 - 20} y={-h / 2} w={w + 40} h={h} />
        {tint && <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={tint} opacity={0.35} />}
      </g>
    </g>
  );
};
const MindScene: React.FC<{t: number}> = ({t}) => {
  const [cx, cy, z] = camKeys(t, MIND_CAM);
  const lit = clamp01((t - T.s10) / 0.3);
  const [kx, ky] = move(t, T.s10 - 1.1, [1820, 230], [CARD.x, CARD.y], 0.9);
  const cardIn = clamp01((t - (T.s10 - 1.1)) / 0.25);
  // the gold beam (lamp → card)
  const beam = ease.out(clamp01((t - T.fire) / 0.3));
  const bad = t >= T.wrong && t < T.wrong + 0.5;
  const bx0 = LAMP.x + 60, by0 = LAMP.y - 120, bx1 = CARD.x - CARD.w / 2 - 12, by1 = CARD.y;
  // the checker + scan
  const chk = ease.out(clamp01((t - T.checker) / 0.45));
  const scanO = clamp01((t - T.scan) / 0.2);
  const scanU = t >= T.scan ? ((t - T.scan) / 0.7) % 2 : 0;
  const sxLine = CARD.x + CARD.w / 2 - CARD.w * (scanU < 1 ? scanU : 2 - scanU);
  // the clash
  const press = ease.inOut(clamp01((t - T.clash) / 0.55));
  const crackle = t >= T.clash + 0.35;
  const dbl = clamp01((t - T.shiver) / 0.2);
  const rip = clamp01((t - T.shiver) / (T.edge - T.shiver));
  const fr = Math.floor(t * 24);
  const jit = dbl > 0 ? 14 + 4 * Math.sin(t * 40) : 0;
  const zig = (x0: number, y0: number, x1: number, y1: number, seed: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 6; i++) {
      const u = i / 6;
      pts.push(`${lerp(x0, x1, u) + (i % 6 ? (rand(seed + i) - 0.5) * 50 : 0)},${lerp(y0, y1, u) + (i % 6 ? (rand(seed + i + 9) - 0.5) * 50 : 0)}`);
    }
    return pts.join(' ');
  };
  const labelsO = 1 - clamp01((t - T.s11 + 0.15) / 0.25);
  sfx('toggle', 'c09-lamp', t, T.s10, LAMP.x);
  sfx('blip', 'c09-beam', t, T.fire, 600);
  sfx('swoosh', 'c09-chk', t, T.checker, CHK.x, 0.2);
  sfx('pop', 'c09-ok', t, T.ok, CARD.x + 200);
  return (
    <g>
      <g transform={`translate(${-(cx - 960) * 0.25} ${-(cy - 540) * 0.2})`}>
        <MindWorld t={t} id="c09mind" tone="blue" calm={0.75} />
      </g>
      <g transform={camT(cx, cy, z)}>
        {/* the memory rides in on a nerve */}
        <NeuronPath t={t} id="c09np" at={T.s10 - 1.1} points={[[1940, 160], [1600, 240], [1250, 420], [CARD.x + 60, CARD.y]]} dur={0.9} color="#7FE9FF" pulses={2} />
        <LampNode t={t} lit={lit} />
        {chk > 0 && <g transform={`translate(0 ${(1 - chk) * 260})`} opacity={chk}><CheckerNode t={t} scan={scanO} /></g>}
        {/* the gold beam */}
        {beam > 0 && (
          <g>
            <line x1={bx0} y1={by0} x2={lerp(bx0, bx1 + press * (CARD.w / 2), beam)} y2={lerp(by0, by1, beam)} stroke={bad && fr % 2 ? '#FF4A5E' : GOLD} strokeWidth={30 + 16 * press} opacity={0.35} filter="blur(8px)" strokeLinecap="round" />
            <line x1={bx0} y1={by0} x2={lerp(bx0, bx1 + press * (CARD.w / 2), beam)} y2={lerp(by0, by1, beam)} stroke={bad && fr % 2 ? '#FF4A5E' : '#FFE07A'} strokeWidth={12 + 6 * press} strokeLinecap="round" strokeDasharray="30 16" strokeDashoffset={-t * 220} />
          </g>
        )}
        {bad && (
          <g>
            <polyline points={zig(560, 460, 640, 470, fr * 5)} fill="none" stroke="#FF4A5E" strokeWidth={7} strokeLinecap="round" />
            <Sparkle x={600} y={466} r={30} o={1} color="#FF8A9A" />
          </g>
        )}
        {/* the blue scan beam (checker → card) */}
        {scanO > 0 && (
          <g opacity={scanO}>
            <line x1={CHK.x - 60} y1={CHK.y - 200} x2={CARD.x + CARD.w / 2 + 12 - press * (CARD.w / 2)} y2={CARD.y} stroke={CYAN} strokeWidth={30 + 16 * press} opacity={0.35} filter="blur(8px)" strokeLinecap="round" />
            <line x1={CHK.x - 60} y1={CHK.y - 200} x2={CARD.x + CARD.w / 2 + 12 - press * (CARD.w / 2)} y2={CARD.y} stroke="#BFF4FF" strokeWidth={10 + 6 * press} strokeLinecap="round" />
          </g>
        )}
        {/* the memory card (single, then the vibrating double image) */}
        {cardIn > 0 && dbl < 1 && <MemCard x={kx} y={ky} s={lerp(0.4, 1, ease.out(cardIn))} o={1 - dbl} id="one" />}
        {dbl > 0 && (
          <g opacity={dbl}>
            <MemCard x={CARD.x - jit} y={CARD.y + jit * 0.3} tint="#3D7BFF" o={0.85} id="blue" />
            <MemCard x={CARD.x + jit} y={CARD.y - jit * 0.3} tint={GOLD} o={0.75} id="gold" />
          </g>
        )}
        {scanO > 0 && t < T.ok + 0.2 && <rect x={sxLine - 5} y={CARD.y - CARD.h / 2 - 20} width={10} height={CARD.h + 40} rx={5} fill="#BFF4FF" opacity={0.9 * (1 - clamp01((t - T.ok) / 0.2))} />}
        {t >= T.ok && t < T.s11 + 0.2 && (
          <g transform={`translate(${CARD.x + CARD.w / 2} ${CARD.y - CARD.h / 2}) scale(${pop(t, T.ok).s})`} opacity={pop(t, T.ok).o * (1 - clamp01((t - T.s11) / 0.2))}>
            <Mark kind="check" x={0} y={0} r={44} />
          </g>
        )}
        {crackle && t < T.shiver + 0.4 && [0, 1, 2].map((i) => (
          <polyline key={i} points={zig(CARD.x - 30, CARD.y - 150 + i * 120, CARD.x + 30, CARD.y - 90 + i * 120, fr * 11 + i * 3)} fill="none" stroke={i % 2 ? '#FFE07A' : '#BFF4FF'} strokeWidth={8} strokeLinecap="round" />
        ))}
        {crackle && t < T.shiver + 0.4 && <Sparkle x={CARD.x} y={CARD.y} r={40 + 10 * Math.sin(t * 30)} o={1} color="#FFFFFF" />}
        {/* labels + speech */}
        <g opacity={labelsO * (1 - clamp01((t - T.no + 0.15) / 0.25))}>
          <NPill text="مألوف" x={LAMP.x} y={LAMP.y + 140} size={48} kind="gold" id="c09fam" p={(t - T.s10 - 0.05) / 0.3} />
        </g>
        <g opacity={labelsO}>
          <NPill text="الفحص" x={CHK.x} y={CHK.y + 140} size={48} kind="cyan" id="c09chk" p={(t - T.checker - 0.1) / 0.3} />
        </g>
        <Bubble t={t} at={T.says} lines={['هذا مألوف']} x={LAMP.x + 40} y={250} tx={LAMP.x + 10} ty={LAMP.y - 200} size={56} out={T.checker - 0.05} />
        <Bubble t={t} at={T.no} lines={['لا لا، هذا جديد']} x={CHK.x - 60} y={235} tx={CHK.x - 20} ty={CHK.y - 270} size={56} out={T.s11 - 0.1} />
      </g>
      {/* the shiver: a ripple rolls out over the whole mind */}
      {rip > 0 && rip < 1 && [0, 0.25].map((d) => {
        const u = clamp01((t - T.shiver - d) / (T.edge - T.shiver));
        return u > 0 && u < 1 ? (
          <g key={d}>
            <circle cx={960} cy={540} r={80 + 1200 * ease.out(u)} fill="none" stroke={BLUE} strokeWidth={40} opacity={0.35 * (1 - u)} filter="blur(12px)" />
            <circle cx={960} cy={540} r={80 + 1200 * ease.out(u)} fill="none" stroke={GOLD} strokeWidth={6} opacity={0.7 * (1 - u)} />
          </g>
        ) : null;
      })}
    </g>
  );
};

// ─────────────────────────────── S9 · 537.08 · «وكريس مولان وزملاؤه… جهاز فحص في الذاكرة» → the dive
const HOLO = {x: 960, y: 420, s: 1.6};
const Hologram: React.FC<{t: number}> = ({t}) => {
  const sx = 1 - 0.12 * (1 - Math.cos(t * 0.9)) / 2;
  const feet = HOLO.y + 330 * HOLO.s;
  const scan = (t * 90) % 60;
  return (
    <g>
      <path d={`M${HOLO.x - 120} 860 L${HOLO.x - 260} ${HOLO.y - 100} H${HOLO.x + 260} L${HOLO.x + 120} 860 Z`} fill={CYAN} opacity={0.1} filter="blur(10px)" />
      <defs><clipPath id="c09holoC"><rect x={HOLO.x - 400} y={HOLO.y - 220} width={800} height={HOLO.y + 260 - (HOLO.y - 220)} rx={40} /></clipPath></defs>
      <g clipPath="url(#c09holoC)" opacity={0.85}>
        <g transform={`translate(${HOLO.x} 0) scale(${sx} 1) translate(${-HOLO.x} 0)`}>
          <YouPerson t={t} id="c09holo" x={HOLO.x} y={feet} s={HOLO.s} flip rim="#FFC928" body="#2A7FB0" />
        </g>
        <rect x={HOLO.x - 400} y={HOLO.y - 220} width={800} height={480} fill={CYAN} opacity={0.16} />
        {Array.from({length: 9}, (_, i) => <rect key={i} x={HOLO.x - 400} y={HOLO.y - 220 + i * 60 + scan} width={800} height={4} fill="#BFF4FF" opacity={0.28} />)}
      </g>
    </g>
  );
};
export const S9: React.FC<{t: number}> = ({t}) => {
  const hy = HOLO.y + youBob(t, 'c09holo') * HOLO.s;
  const P = {at: T.dive, dur: 0.9, x: HOLO.x, y: hy, r: 78 * HOLO.s};
  const burst = t >= T.nicer ? clamp01((t - T.nicer) / 0.8) : 0;
  return (
    <g>
      <g transform={portalT(t, P)}>
        <ScienceWorld t={t} id="c09sci9" />
        <rect x={-50} y={-50} width={2020} height={1180} fill="#0A1A5A" opacity={0.35} />
        <HoloRing x={HOLO.x} y={870} rx={420} t={t} />
        <Pop t={t} at={T.s9} x={HOLO.x} y={HOLO.y}><Hologram t={t} /></Pop>
        <Pop t={t} at={T.s9 + 0.02} x={1500} y={960}>
          <StoryPerson x={1500} y={960} s={1.15} role="scientist" outfit="labcoat" glasses prop="pen" rim={CYANRIM} flip t={t} id="c09moulin" pose={t > T.nicer ? 'point' : 'idle'} />
        </Pop>
        <Pop t={t} at={T.s9 + 0.12} x={360} y={960}>
          <StoryPerson x={360} y={960} s={1.0} role="scientist" outfit="labcoat" rim={CYANRIM} t={t + 1} id="c09col1" />
        </Pop>
        <Pop t={t} at={T.s9 + 0.22} x={640} y={960}>
          <StoryPerson x={640} y={960} s={0.95} role="woman" outfit="labcoat" hair="long" prop="clipboard" rim={CYANRIM} t={t + 2} id="c09col2" />
        </Pop>
        {burst > 0 && burst < 1 && [0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2 + 0.4;
          return <Sparkle key={i} x={HOLO.x + Math.cos(a) * (140 + 120 * burst)} y={hy + Math.sin(a) * (140 + 120 * burst)} r={26 * (1 - burst) + 8} o={1 - burst} color="#FFF4C8" />;
        })}
        <RevealRing t={t} at={T.nicer} x={HOLO.x} y={hy} r={240} boom={false} />
        <NPill text="كريس مولان" x={1500} y={410} size={48} kind="white" id="c09moulinp" p={(t - T.moulin) / 0.3} />
      </g>
      <HeadPortal t={t} id="c09portal9" {...P} rim={BLUE}>
        <MindScene t={t} />
      </HeadPortal>
    </g>
  );
};

// S10 · 542.70 · «جزء من مخك يطلق إشارة "هذا مألوف" بالغلط، وجزء ثاني يفحص ويقول: "لا لا، هذا جديد"»
export const S10: React.FC<{t: number}> = ({t}) => <MindScene t={t} />;
// S11 · 549.12 · «والتعارض بين الاثنين هو الإحساس الغريب اللي تحسه»
export const S11: React.FC<{t: number}> = ({t}) => <MindScene t={t} />;

// ─────────────────────────────── S12 · 552.30 · reverse portal → «مو عطل… هو دليل إن نظام الفحص عندك شغال»
const V12: PV = {x: 0.513, y: 0.55, s: 1.15};
const YOU12 = {x: 1150, y: 1000};
export const S12: React.FC<{t: number}> = ({t}) => {
  const X = plateXf(V12);
  const id = 'c09you12';
  const [hx, hy] = X.pt(YOU12.x, YOU12.y + (-330 + youBob(t, id)) * YOU_S);
  const P = {at: T.s12, dur: 0.8, x: hx, y: hy, r: 78 * YOU_S * V12.s, reverse: true};
  const inPortal = t < T.s12 + 0.8;
  const shake = t >= T.notBroken ? Math.sin((t - T.notBroken) * 34) * 7 * Math.exp(-(t - T.notBroken) * 3) : 0;
  const tx = hx + 240, ty = hy - 190;
  return (
    <g>
      <g transform={inPortal ? portalT(t, P) : undefined}>
        <Hall t={t} id="c09hall12" v={V12} />
        <g transform={X.tf}>
          <LanternGlow t={t} />
          <ellipse cx={YOU12.x} cy={YOU12.y + 4} rx={120} ry={20} fill="#000000" opacity={0.3} />
          <YouPerson t={t} id={id} x={YOU12.x} y={YOU12.y} s={YOU_S} pose={t >= T.works ? 'cheer' : 'idle'} />
        </g>
      </g>
      {inPortal && (
        <HeadPortal t={t} id="c09portal12" {...P} rim={BLUE}>
          <MindScene t={t} />
        </HeadPortal>
      )}
      <g transform={`rotate(${shake} ${tx} ${ty - 40})`}>
        <GlitchTag t={t} id="c09tag12" at={T.tag} x={tx} y={ty} s={1.2} rot={-8} flipAt={T.works} truth="نظام الفحص شغال" truthKind="check" pin={{x: hx + 40, y: hy - 100}} />
      </g>
      <RevealRing t={t} at={T.works} x={tx} y={ty} r={300} boom={false} />
    </g>
  );
};

// ─────────────────────────────── S13 · 556.34 · «وعشان كده الشباب يجيهم أكثر، ويقل كل ما كبرت»
const AGE = {x: 960, y: 980, s: 1.3};
export const S13: React.FC<{t: number}> = ({t}) => {
  const st = (k: number) => clamp01((t - (T.older + k * 0.4)) / 0.25);
  const a1 = st(0), a2 = st(1), a3 = st(2);
  const looks = [
    {o: 1 - a1, el: <StoryPerson x={AGE.x} y={AGE.y} s={AGE.s} role="man" hair="short" hairColor="#3A2A22" rim={CYANRIM} t={t} id="c09age0" />},
    {o: a1 * (1 - a2), el: <StoryPerson x={AGE.x} y={AGE.y} s={AGE.s} role="man" hair="short" hairColor="#3A2A22" beard="#BFC3CC" rim={CYANRIM} t={t} id="c09age1" />},
    {o: a2 * (1 - a3), el: <StoryPerson x={AGE.x} y={AGE.y} s={AGE.s} role="man" hair="short" hairColor="#D8DCE4" beard="#D8DCE4" rim={CYANRIM} t={t} id="c09age2" />},
    {o: a3, el: <StoryPerson x={AGE.x} y={AGE.y} s={AGE.s} role="oldMan" prop="cane" rim={CYANRIM} t={t} id="c09age3" />},
  ];
  const n = t < T.older ? 8 : t < T.older + 0.4 ? 5 : t < T.older + 0.8 ? 3 : 1;
  const hy = AGE.y - 360 * AGE.s;
  const arr = ease.out(clamp01((t - T.older) / 0.5));
  sfx('pop', 'c09-age1', t, T.older, AGE.x);
  return (
    <g>
      <RoomWorld t={t} id="c09room13" />
      <circle cx={AGE.x} cy={560} r={420} fill="#FFC870" opacity={0.18} filter="blur(60px)" />
      <ellipse cx={AGE.x} cy={AGE.y + 6} rx={170} ry={26} fill="#000000" opacity={0.3} />
      {looks.map((L, i) => (L.o > 0.01 ? <g key={i} opacity={L.o}>{L.el}</g> : null))}
      {Array.from({length: 8}, (_, i) => {
        const a = t * 1.6 + (i * Math.PI * 2) / 8;
        const keep = i < n ? 1 : 0;
        const fade = i < n ? 1 : 1 - clamp01((t - T.older - (i >= 5 ? 0 : i >= 3 ? 0.4 : 0.8)) / 0.25);
        const o = Math.max(keep, fade) * clamp01((t - T.s13 + 0.05) / 0.3);
        const d = Math.sin(a);
        return <Loop key={i} x={AGE.x + Math.cos(a) * 230} y={hy - 40 + d * 60} r={26 + 6 * (d + 1) / 2} rot={t * 200 + i * 45} o={o} c="#BFE4FF" glow={BLUE} />;
      })}
      {arr > 0 && (
        <g transform={`translate(1390 ${380 + 60 * arr})`} opacity={arr}>
          <path d="M0 -150 V90" stroke={OUT} strokeWidth={40} strokeLinecap="round" />
          <path d="M0 -150 V90" stroke={BLUE} strokeWidth={24} strokeLinecap="round" />
          <path d="M-70 40 L0 130 L70 40 Z" fill={BLUE} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
        </g>
      )}
      <NPill text="الشباب" x={AGE.x} y={200} size={48} kind="gold" id="c09young" p={(t - T.young) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── S14 · 559.82 · «بس الجزء المرعب: مرضى… الفص الصدغي… ديجافو مزمن ما يوقف»
const BRAIN = {x: 1080, y: 470, h: 460};
const LOBE = {x: 1050, y: 590};
export const S14: React.FC<{t: number}> = ({t}) => {
  const dim = clamp01((t - T.s14) / 0.4);
  const lobe = clamp01((t - T.lobe) / 0.35);
  const ringO = clamp01((t - T.haveIt) / 0.3);
  const e = Math.max(0, t - T.haveIt);
  const rot = 180 * (e * 1.6 + 1.4 * e * e);
  return (
    <g>
      <MindWorld t={t} id="c09mind14" tone="red" calm={0.8} />
      <rect x={-50} y={-50} width={2020} height={1180} fill="#000000" opacity={0.25 * dim} />
      <RevealRing t={t} at={T.s14 + 0.05} x={BRAIN.x} y={BRAIN.y} r={300} color={RED} boom={false} />
      <HeroObject t={t} at={T.s14 + 0.05} src="ar-weird-brain/el/glowing-brain.png" ar={1.136} x={BRAIN.x} y={BRAIN.y} h={BRAIN.h} glow={RED} enter="rise" id="c09brain14" />
      {lobe > 0 && (
        <g opacity={lobe}>
          <ellipse cx={LOBE.x} cy={LOBE.y} rx={140} ry={62} fill={RED} opacity={0.45 + 0.15 * Math.sin(t * 6)} filter="blur(16px)" transform={`rotate(-8 ${LOBE.x} ${LOBE.y})`} />
          <ellipse cx={LOBE.x} cy={LOBE.y} rx={120} ry={50} fill="none" stroke="#FFD0D8" strokeWidth={5} strokeDasharray="14 10" transform={`rotate(-8 ${LOBE.x} ${LOBE.y})`} />
        </g>
      )}
      <Loop x={LOBE.x} y={LOBE.y} r={64 * popRef(ringO).s} rot={rot} o={ringO} c={GOLD} glow={GOLD} />
      <Pop t={t} at={T.patients} x={430} y={960}>
        <ellipse cx={430} cy={966} rx={130} ry={22} fill="#000000" opacity={0.35} />
        <StoryPerson x={430} y={960} s={1.05} role="man" rim={CYANRIM} t={t} id="c09patient14" pose={t >= T.chronic ? 'think' : 'idle'} />
      </Pop>
      <Callout t={t} at={T.lobe} x={LOBE.x + 100} y={LOBE.y + 30} lx={1520} ly={830} text="الفص الصدغي" kind="white" size={48} id="c09lobe" />
      <NPill text="ديجافو مزمن" x={BRAIN.x} y={160} size={48} kind="red" id="c09chronic" p={(t - T.chronic) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── S15 · 567.32 · «يسلّمون على ناس غريبين كأنهم أصحابهم من سنين»
const PAT = {x1: 1560, x2: 1210, y: 960, s: 1.15};
const Friends: React.FC<{t: number}> = ({t}) => (
  <g>
    {[-95, 0, 95].map((dx, i) => (
      <StoryPerson key={i} x={dx} y={110} s={0.42} role={i === 1 ? 'man' : i === 0 ? 'woman' : 'man'} rim={i === 1 ? CYANRIM : ICE} pose="cheer" t={t + i} id={`c09fr${i}`} />
    ))}
  </g>
);
export const S15: React.FC<{t: number}> = ({t}) => {
  const px = moveTo(t, T.s15, PAT.x1, PAT.x2, 0.8);
  const walking = t < T.s15 + 0.8;
  const lean = ease.out(clamp01((t - T.strangers) / 0.35)) * -8;
  const hy = PAT.y - 360 * PAT.s;
  const fq = pop(t, T.friends);
  const gl = t >= T.years ? (t < T.years + 0.45 ? 1 : Math.floor(t * 10) % 5 === 0 ? 0.6 : 0) : 0;
  const fr = Math.floor(t * 24);
  const FX = PAT.x2, FY = hy - 250, FW = 380, FH = 250;
  const jx = gl ? (rand(fr * 3) - 0.5) * 30 * gl : 0;
  return (
    <g>
      <NightCity t={t} id="c09city15" />
      <rect x={-50} y={-50} width={2020} height={1180} fill="#2A0A3A" opacity={0.2} />
      {[560, 790].map((x, i) => (
        <g key={i}>
          <ellipse cx={x} cy={PAT.y + 6} rx={110} ry={20} fill="#000000" opacity={0.35} />
          <g transform={`rotate(${lean} ${x} ${PAT.y})`}>
            <StoryPerson x={x} y={PAT.y} s={1.05} role={i === 0 ? 'man' : 'woman'} rim={GREYRIM} body={i === 0 ? '#5A5F78' : '#6A5A88'} t={t + i} id={`c09str${i}`} pose={t >= T.strangers ? 'shock' : 'idle'} />
          </g>
          <Pop t={t} at={T.strangers + i * 0.12} x={x - 30} y={PAT.y - 470}>
            <GlowText text="؟" x={x - 30} y={PAT.y - 470} size={100} tone="grey" id={`c09sq${i}`} />
          </Pop>
        </g>
      ))}
      <ellipse cx={px} cy={PAT.y + 6} rx={120} ry={20} fill="#000000" opacity={0.35} />
      <StoryPerson x={px} y={PAT.y} s={PAT.s} role="man" rim={CYANRIM} flip t={t} id="c09patient15" pose={walking ? 'walk' : 'cheer'} />
      <Loop x={px} y={hy - 70} r={38} rot={t * 260} c={GOLD} glow={GOLD} o={clamp01((t - T.s15 + 0.05) / 0.25) * (1 - fq.o * 0.8)} />
      {fq.o > 0 && (
        <g transform={`translate(${FX + jx} ${FY}) scale(${fq.s})`} opacity={fq.o * (gl > 0 && fr % 2 ? 0.6 : 1)}>
          <rect x={-FW / 2 - 18} y={-FH / 2 - 18} width={FW + 36} height={FH + 36} rx={24} fill={GOLD} opacity={0.35} filter="blur(14px)" />
          <rect x={-FW / 2 - 12} y={-FH / 2 - 12} width={FW + 24} height={FH + 24} rx={20} fill={GOLD} stroke={OUT} strokeWidth={8} />
          <defs><clipPath id="c09photoC"><rect x={-FW / 2} y={-FH / 2} width={FW} height={FH} rx={12} /></clipPath></defs>
          <g clipPath="url(#c09photoC)">
            <rect x={-FW / 2} y={-FH / 2} width={FW} height={FH} fill="#2A4FA8" />
            <circle cx={0} cy={-20} r={120} fill={ICE} opacity={0.35} filter="blur(20px)" />
            <Friends t={t} />
            <rect x={-FW / 2} y={-FH / 2} width={FW} height={FH} fill="#3D7BFF" opacity={0.18} />
            {gl > 0 && Array.from({length: 5}, (_, i) => (
              <rect key={i} x={-FW / 2 + (rand(fr + i * 3) - 0.5) * 40} y={-FH / 2 + rand(fr * 13 + i) * FH} width={FW} height={8 + rand(fr * 7 + i) * 26} fill={i % 2 ? '#3FE7FF' : '#FF2E5A'} opacity={0.5 * gl} />
            ))}
          </g>
          <path d={`M-30 ${FH / 2 + 12} L0 ${FH / 2 + 60} L30 ${FH / 2 + 12}`} fill={GOLD} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
        </g>
      )}
    </g>
  );
};

// ─────────────────────────────── S16 · 570.72 · back to the board: the hourglass snaps into socket 8
export const S16: React.FC<{t: number}> = ({t}) => {
  const P = {...BOARD, t, id: 'c09b16'} as BrainBoardProps;
  const [sx, sy] = socketXY(8, P);
  const u = clamp01((t - T.sure) / 1.0);
  const ringO = t >= T.sure ? Math.sin(Math.PI * u) : 0;
  sfx('swish', 'c09-ring16', t, T.sure, sx);
  return (
    <g transform={brainCamT(t, P)}>
      <NightSky t={t} id="c09b16-sky" />
      <GridFloor id="c09b16-floor" t={t} wide />
      <BrainBoard {...P} />
      {ringO > 0 && (
        <g opacity={ringO}>
          <circle cx={sx} cy={sy} r={86} fill="none" stroke={GOLD} strokeWidth={6} opacity={0.5} />
          <Loop x={sx} y={sy} r={84} rot={720 * ease.inOut(u)} c={GOLD} glow={GOLD} />
        </g>
      )}
    </g>
  );
};
