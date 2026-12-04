// Custom shots for C07 «الإحساس إن أحد يطالعك» (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}>
// returning the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts, pins the host).
// Continuous worlds: the MALL (S2–S3, S11–S13: one plate + one camera), the LAB → DECIDER → SAVANNA (S5–S8: the lab, the
// HeadPortal dive, the decider, the descent into the old brain) and the SCALE (S9–S10).
import React from 'react';
import worldTopo from 'world-atlas/countries-110m.json';
import {clamp01, ease, flyOut, lerp, popRef, pressIn, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, NPill, NightSky, RevealRing, Sparkle, WordPop, YearBadge, textWidth} from '../../../kit/night';
import type {PopWord} from '../../../kit/night';
import {Bokeh, Mark} from '../../../kit/night-fx';
import {HoloRing, PriceTag, ScienceWorld, StoryPerson} from '../../../kit/night-worlds';
import type {StoryHair, StoryHat, StoryPose, StoryProp} from '../../../kit/night-worlds';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {NightMap, nightProj} from '../../../kit/night-maps';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {ArtIcon, BoardStage, HeadPortal, MindWorld, YouPerson, portalT} from '../shared';
import type {BrainBoardProps} from '../shared';
import boardJson from '../../../../videos/ar-weird-brain/board.json';

const BOARD = boardJson as unknown as Omit<BrainBoardProps, 't' | 'id'>;

const T = {
  s1: 360.9, // «الإحساس»
  in_: 361.9, // «إن»
  ahad: 362.0, // «أحد»
  yut: 362.3, // «يطالعك»
  s2: 362.96, // «تمشي في المول»
  neck: 364.3, // «بنظرة على رقبتك»
  turn: 365.65, // «تلتفت»
  really: 366.55, // «وفعلاً في أحد»
  bang: 367.7, // «يطالعك!»
  s3: 368.38, // «والناس»
  aura: 368.9, // «تسميها»
  sixth: 369.4, // «الحاسة السادسة» (pill a beat early so it reads on «السادسة» 370.10)
  spoil: 370.55, // «طيب خلني أخرّب»
  popA: 371.4, // «عليك اللحظة» — the aura pops
  s4: 372.26, // «سنة»
  y2013: 372.45, // «2013»
  res: 373.0, // «باحثين»
  sydney: 374.45, // «من جامعة سيدني»
  camb: 375.25, // «وكامبريدج»
  s5: 376.42, // «عرضوا على»
  vol: 377.05, // «متطوعين»
  faces: 377.85, // «صور وجوه»
  dir: 379.3, // «اتجاه العيون»
  blur: 380.2, // «غامض ومشوّش»
  s6: 381.42, // «والنتيجة»
  dive: 381.45, // HeadPortal into your head
  unsure: 383.6, // «متأكد»
  auto: 386.0, // «تلقائياً»
  you: 387.2, // «يطالعك انت» — PAYOFF
  s7: 388.04, // «وهالشي يزيد»
  dark: 388.65, // «في الظلام»
  glasses: 390.85, // «نظارة شمسية»
  s8: 391.78, // «ليش؟»
  oldMech: 394.1, // «آلية بقاء قديمة»
  gaze: 395.45, // «النظرة المباشرة»
  threat: 397.4, // «تهديد»
  s9: 398.0, // «لو فوّت»
  miss: 398.3, // «فوّت تهديد حقيقي»
  slam: 399.6, // «ممكن …»
  imagine: 400.6, // «بس لو تخيلت»
  notThere: 401.55, // «تهديد مو موجود»
  s10: 402.76, // «بس»
  blush: 403.0, // «تنحرج شوي»
  chose: 403.85, // «فمخك اختار»
  cheap: 405.3, // «الأرخص»
  illus: 405.8, // «يتوهم»
  s11: 406.64, // «طيب وليش» (reverse portal)
  replay: 407.5, // «ألتفت ألقاه»
  pause: 409.65, // «تفسير بسيط»
  swap: 410.8, // «لأنك انت التفتّ»
  snap: 411.9, // the man's head snaps
  s12: 412.56, // «الحركة المفاجئة»
  heads: 413.9, // «تجذب عين أي أحد»
  arrow: 416.25, // «طالعك لأنك تحركت»
  reverse: 417.8, // «مو العكس»
  s13: 418.7, // «والحقيقة القاسية؟»
  fade: 419.35, // «القاسية؟»
  away: 420.5, // «ما يطالعونك»
  bubbles: 421.8, // «كل واحد منهم»
};

const GOLD = '#FCC018';
const VIO = '#B27CFF';
const RED = '#FF4A5E';
const CYANRIM = '#7FD8FF';
const OUT = '#14101C';
const MALL = 'ar-weird-brain/bg/shopping-mall.jpg';

// ─────────────────────────────── local helpers (from C03/C04)
const pop = (t: number, at: number) => popRef(clamp01((t - at) / 0.3));
type Sfx = Parameters<typeof cueSfx>[0];
const sfx = (kind: string, key: string, t: number, at: number, x = 960, hit = 0.1) =>
  cueSfx(kind as Sfx, key, t >= at && t < at + 0.3, x, {at, hit});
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
const toScreen = (c: [number, number, number], x: number, y: number): [number, number] => [960 + (x - c[0]) * c[2], 540 + (y - c[1]) * c[2]];
/** YouPerson's breathing offset (same formula as the shared piece) so overlays stay glued to his head */
const youBob = (t: number, id: string) => Math.sin(t * 2 + ((id.length * 1.7) % 6.28)) * 3;
/** WordPop centred on cx (from C03) */
const Centered: React.FC<{t: number; id: string; words: PopWord[]; y: number; size: number; cx?: number}> = ({t, id, words, y, size, cx = 960}) => {
  const ws = words.map((w) => textWidth(w.w, size));
  let total = 0;
  ws.forEach((w, i) => { total += w + (i < ws.length - 1 ? Math.max(size * 0.2, 0.085 * (w + ws[i + 1])) : 0); });
  return <WordPop t={t} id={id} words={words} y={y} size={size} right={cx + total / 2} />;
};
/** a dashed gaze line drawn on from (x1,y1) to (x2,y2) */
const GazeLine: React.FC<{x1: number; y1: number; x2: number; y2: number; p: number; o?: number; c?: string; w?: number}> = ({x1, y1, x2, y2, p, o = 1, c = VIO, w = 7}) => {
  if (p <= 0.01 || o <= 0.01) return null;
  const k = ease.out(clamp01(p));
  const ex = lerp(x1, x2, k), ey = lerp(y1, y2, k);
  return (
    <g opacity={o}>
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={c} strokeWidth={w * 3} strokeLinecap="round" opacity={0.25} />
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${w * 2.4} ${w * 2}`} />
    </g>
  );
};
/** a curved arrow (quadratic, bulge = control offset) drawn on with progress p */
const ArcArrow: React.FC<{x1: number; y1: number; x2: number; y2: number; bulge: number; p: number; c?: string; w?: number; o?: number}> = ({x1, y1, x2, y2, bulge, p, c = GOLD, w = 12, o = 1}) => {
  if (p <= 0.01 || o <= 0.01) return null;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - bulge;
  const P = (u: number): [number, number] => [(1 - u) * (1 - u) * x1 + 2 * u * (1 - u) * mx + u * u * x2, (1 - u) * (1 - u) * y1 + 2 * u * (1 - u) * my + u * u * y2];
  const k = ease.inOut(clamp01(p));
  const pts = Array.from({length: 25}, (_, i) => P((k * i) / 24));
  const d = pts.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ');
  const [hx, hy] = pts[24], [px, py] = pts[22];
  const a = Math.atan2(hy - py, hx - px) * 180 / Math.PI;
  return (
    <g opacity={o}>
      <path d={d} fill="none" stroke={c} strokeWidth={w * 3} strokeLinecap="round" opacity={0.25} />
      <path d={d} fill="none" stroke={OUT} strokeWidth={w + 8} strokeLinecap="round" />
      <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" />
      <g transform={`translate(${hx} ${hy}) rotate(${a})`}>
        <path d={`M${w * 2.6} 0 L${-w * 1.4} ${-w * 2.2} L${-w * 0.6} 0 L${-w * 1.4} ${w * 2.2} Z`} fill={c} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      </g>
    </g>
  );
};
/** an almond eye glyph (w wide); look −1..1 = pupil left/right; open 0..1 */
const EyeGlyph: React.FC<{x: number; y: number; w: number; look?: number; open?: number; iris?: string; glow?: string}> = ({x, y, w, look = 0, open = 1, iris = '#3A1470', glow}) => {
  const h = w * 0.36 * Math.max(0.06, open);
  return (
    <g transform={`translate(${x} ${y})`}>
      {glow && <ellipse rx={w * 0.7} ry={w * 0.45} fill={glow} opacity={0.35} filter="blur(10px)" />}
      <path d={`M${-w / 2} 0 Q0 ${-h * 1.4} ${w / 2} 0 Q0 ${h * 1.4} ${-w / 2} 0 Z`} fill="#FFFFFF" stroke={OUT} strokeWidth={Math.max(4, w * 0.07)} strokeLinejoin="round" />
      {open > 0.25 && (
        <g>
          <circle cx={look * w * 0.2} cy={0} r={w * 0.17} fill={iris} />
          <circle cx={look * w * 0.2 - w * 0.05} cy={-w * 0.05} r={w * 0.05} fill="#FFFFFF" />
        </g>
      )}
    </g>
  );
};

// ─────────────────────────────── S1 · 360.90 · the board: socket 6 lights, the chapter title
export const S1: React.FC<{t: number}> = ({t}) => {
  const fo = flyOut(t, 362.78, 0, 1);
  return (
    <BoardStage t={t} id="c07b1" board={BOARD}>
      <g transform={`translate(${fo.dx} ${fo.dy})`} opacity={fo.o}>
        <Centered t={t} id="c07t1" y={950} size={116}
          words={[{w: 'الإحساس', at: T.s1}, {w: 'إن', at: T.in_}, {w: 'أحد', at: T.ahad}, {w: 'يطالعك', at: T.yut, tone: 'gold'}]} />
      </g>
    </BoardStage>
  );
};

// ─────────────────────────────── THE MALL (S2, S3, S11, S12, S13) — one plate, one layout
type Shopper = {x: number; y: number; s: number; body: string; hat?: StoryHat; hair?: StoryHair; glasses?: boolean};
const SHOP: Shopper[] = [
  {x: 760, y: 760, s: 0.45, body: '#22C55E', hat: 'cap'},
  {x: 1120, y: 780, s: 0.48, body: '#3B82F6', hair: 'long'},
  {x: 1290, y: 800, s: 0.5, body: '#F59E0B', glasses: true},
  {x: 1420, y: 840, s: 0.55, body: '#A855F7'},
  {x: 1730, y: 870, s: 0.62, body: '#EC4899', hair: 'bun', glasses: true},
];
const MAN = {x: 1580, y: 880, s: 0.75};
const YOU = {y: 1000, s: 1.1, x0: 1250, x1: 900};
const youHead = (t: number, x: number, id: string): [number, number] => [x, YOU.y + (-330 + youBob(t, id)) * YOU.s];
const manHead = (): [number, number] => [MAN.x, MAN.y - 330 * MAN.s];
const shopHead = (i: number): [number, number] => [SHOP[i].x, SHOP[i].y - 330 * SHOP[i].s];

/** a turn: StoryPerson flip with a tiny squash at the switch. at = when it turns. */
const turnScale = (t: number, at: number) => (t >= at && t < at + 0.22 ? 1 - 0.18 * Math.sin((Math.PI * (t - at)) / 0.22) : 1);
const Turner: React.FC<{t: number; id: string; x: number; y: number; s: number; flip: boolean; turnAt?: number; children: React.ReactNode}> = ({t, x, y, s, turnAt, children}) => {
  const k = turnAt !== undefined ? turnScale(t, turnAt) : 1;
  return <g transform={`translate(${x} ${y - 160 * s}) scale(${k} 1) translate(${-x} ${-(y - 160 * s)})`}>{children}</g>;
};

/** the mall world: plate + dust + shoppers + the man (+ children = YouPerson & overlays, in world coordinates) */
const MallWorld: React.FC<{t: number; id: string; cam: [number, number, number]; shopFlip?: (i: number) => {flip: boolean; at?: number; pose?: StoryPose; prop?: StoryProp}; man?: {flip: boolean; at?: number; hide?: boolean}; children?: React.ReactNode}> = ({t, id, cam, shopFlip, man, children}) => (
  <g transform={camT(cam[0], cam[1], cam[2])}>
    <PlateWorld t={t} src={MALL} id={`${id}-plate`} look="natural" from={{x: 0.5, y: 0.5, s: 1.02}} to={{x: 0.5, y: 0.5, s: 1.02}} />
    <PlateFx t={t} kind="dust" density={0.6} color="#FFE8C8" />
    {SHOP.map((p, i) => {
      const f = shopFlip ? shopFlip(i) : {flip: i % 2 === 1};
      const walkX = i === 0 ? moveTo(t, T.s2, p.x - 60, p.x + 40, 5) : p.x;
      return (
        <Turner key={i} t={t} id={`${id}-sh${i}`} x={walkX} y={p.y} s={p.s} flip={f.flip} turnAt={f.at}>
          <StoryPerson t={t} id={`${id}-sh${i}`} x={walkX} y={p.y} s={p.s} body={p.body} hat={p.hat} hair={p.hair} glasses={p.glasses} rim={CYANRIM} flip={f.flip} pose={f.pose ?? (i === 0 ? 'walk' : 'idle')} prop={f.prop} />
        </Turner>
      );
    })}
    {!man?.hide && (
      <Turner t={t} id={`${id}-man`} x={MAN.x} y={MAN.y} s={MAN.s} flip={man?.flip ?? true} turnAt={man?.at}>
        <StoryPerson t={t} id={`${id}-man`} x={MAN.x} y={MAN.y} s={MAN.s} role="man" hat="cap" body="#2E4A7A" rim={CYANRIM} flip={man?.flip ?? true} />
      </Turner>
    )}
    {children}
  </g>
);

/** the violet "neck tingle": 3 small arcs + a sparkle behind the neck (facing left → his back is on the right) */
const Tingle: React.FC<{t: number; x: number; y: number; s: number; at: number}> = ({t, x, y, s, at}) => {
  const e = t - at;
  if (e < 0 || e > 1.6) return null;
  const o = clamp01(e / 0.15) * (1 - clamp01((e - 1.2) / 0.4));
  return (
    <g opacity={o}>
      {[0, 1, 2].map((i) => {
        const k = ((e * 1.4 + i / 3) % 1);
        const r = (24 + k * 60) * s;
        return <path key={i} d={`M${x + r * 0.5} ${y - r} A${r} ${r} 0 0 1 ${x + r * 0.5} ${y + r}`} fill="none" stroke={VIO} strokeWidth={7 * s} strokeLinecap="round" opacity={1 - k} />;
      })}
      <Sparkle x={x + 70 * s} y={y - 40 * s} r={18 * s + 4 * Math.sin(t * 10)} o={1} color="#E2C8FF" />
    </g>
  );
};
/** speed lines around a point (a burst of motion) */
const SpeedBurst: React.FC<{t: number; at: number; x: number; y: number; r: number; dur?: number; c?: string}> = ({t, at, x, y, r, dur = 0.9, c = GOLD}) => {
  const e = t - at;
  if (e < 0 || e > dur) return null;
  const k = ease.out(clamp01(e / dur));
  return (
    <g opacity={1 - clamp01((e - dur * 0.6) / (dur * 0.4))}>
      {Array.from({length: 12}, (_, i) => {
        const a = (i / 12) * Math.PI * 2 + 0.2;
        const r0 = r * (0.7 + 0.5 * k), r1 = r0 + r * (0.35 + 0.25 * rand(i + 3)) * (1 - 0.4 * k);
        return <line key={i} x1={x + Math.cos(a) * r0} y1={y + Math.sin(a) * r0} x2={x + Math.cos(a) * r1} y2={y + Math.sin(a) * r1} stroke={c} strokeWidth={10} strokeLinecap="round" />;
      })}
    </g>
  );
};

// S2 · 362.96 · «تمشي في المول، تحس بنظرة على رقبتك، تلتفت… وفعلاً في أحد يطالعك!»
const youX2 = (t: number) => moveTo(t, T.s2, YOU.x0, YOU.x1, 2.85);
const CAM2: [number, number, number, number][] = [
  [T.s2, 1150, 600, 1.3], [T.s2 + 2.9, 960, 610, 1.3], [T.really - 0.05, 960, 610, 1.32], [T.really + 0.75, 1060, 560, 1.12],
  [T.s3, 1060, 560, 1.13], [T.s3 + 0.7, 930, 600, 2.0], [T.s4, 945, 596, 2.08],
];
export const S2: React.FC<{t: number}> = ({t}) => {
  const id = 'c07you2';
  const x = youX2(t);
  const [hx, hy] = youHead(t, x, id);
  const cam = camKeys(t, CAM2);
  const glance = ease.inOut(clamp01((t - T.turn) / 0.35));
  const eyeLine = clamp01((t - T.really - 0.25) / 0.5);
  const [mx, my] = manHead();
  const bangQ = pop(t, T.bang);
  const eyeQ = pop(t, T.bang + 0.08);
  const blink = t > T.bang + 0.8 && t < T.bang + 0.95 ? 0.15 : 1;
  sfx('pop', 'c07-bang', t, T.bang, hx);
  return (
    <MallWorld t={t} id="c07m2" cam={cam}>
      <YouPerson t={t} id={id} x={x} y={YOU.y} s={YOU.s} flip pose={t < T.turn - 0.1 ? 'walk' : 'idle'} walk={t < T.turn - 0.1} glance={glance} />
      <Tingle t={t} x={hx + 40} y={hy + 95} s={1.1} at={T.neck} />
      <GazeLine x1={mx} y1={my} x2={hx} y2={hy} p={eyeLine} />
      {bangQ.o > 0 && <g transform={`translate(${hx} ${hy - 190}) scale(${bangQ.s})`} opacity={bangQ.o}><GlowText text="!" x={0} y={0} size={130} tone="gold" id="c07bang" /></g>}
      {eyeQ.o > 0 && (
        <g transform={`translate(${mx} ${my - 150}) scale(${eyeQ.s} ${eyeQ.s * blink})`} opacity={eyeQ.o}>
          <circle r={70} fill={VIO} opacity={0.35} filter="blur(16px)" />
          <ArtIcon name="giant-eye" s={150} />
        </g>
      )}
    </MallWorld>
  );
};

// S3 · 368.38 · «والناس تسميها الحاسة السادسة. طيب خلني أخرّب عليك اللحظة.» — close, the aura, the pop
export const S3: React.FC<{t: number}> = ({t}) => {
  const id = 'c07you2';
  const x = YOU.x1;
  const [hx, hy] = youHead(t, x, id);
  const cam = camKeys(t, CAM2);
  const auraK = ease.out(clamp01((t - T.aura) / 0.5));
  const popped = t >= T.popA;
  const burst = clamp01((t - T.popA) / 0.45);
  const [sx, sy] = toScreen(cam, hx, hy);
  sfx('sparkle', 'c07-aura', t, T.aura, sx);
  // motes swirl around the head, then fall after the pop
  const motes = Array.from({length: 9}, (_, i) => {
    const a = t * 1.3 + (i / 9) * Math.PI * 2;
    const rr = 120 + 18 * Math.sin(t * 2 + i);
    const fall = popped ? ease.in(clamp01((t - T.popA - i * 0.03) / 0.7)) : 0;
    return {x: hx + Math.cos(a) * rr * 1.25, y: hy - 10 + Math.sin(a) * rr * 0.55 + fall * 420, o: auraK * (1 - fall)};
  });
  return (
    <g>
      <MallWorld t={t} id="c07m2" cam={cam}>
        <YouPerson t={t} id={id} x={x} y={YOU.y} s={YOU.s} flip pose="idle" glance={1 - 0.4 * ease.inOut(clamp01((t - T.s3) / 0.6))} />
        {auraK > 0 && !popped && (
          <g opacity={auraK}>
            <circle cx={hx} cy={hy} r={150 + 8 * Math.sin(t * 3)} fill={VIO} opacity={0.32} filter="blur(26px)" />
            <circle cx={hx} cy={hy} r={(118 + 6 * Math.sin(t * 2.4)) * auraK} fill="none" stroke="#E2C8FF" strokeWidth={5} opacity={0.75} />
            {/* the sigil: a glowing star-eye above the head */}
            <g transform={`translate(${hx} ${hy - 170}) rotate(${t * 20})`}>
              <Sparkle x={0} y={0} r={34} o={1} color="#F3E6FF" />
              <circle r={44} fill="none" stroke={VIO} strokeWidth={4} strokeDasharray="10 8" />
            </g>
          </g>
        )}
        {popped && burst < 1 && (
          <g opacity={1 - burst}>
            <circle cx={hx} cy={hy} r={118 + 120 * ease.out(burst)} fill="none" stroke="#E2C8FF" strokeWidth={10 * (1 - burst) + 2} />
            {Array.from({length: 10}, (_, i) => {
              const a = (i / 10) * Math.PI * 2;
              const d = 130 + 110 * ease.out(burst);
              return <circle key={i} cx={hx + Math.cos(a) * d} cy={hy + Math.sin(a) * d + 60 * burst * burst} r={9} fill="#E2C8FF" />;
            })}
          </g>
        )}
        {motes.map((m, i) => (m.o > 0.02 ? <Sparkle key={i} x={m.x} y={m.y} r={9 + 3 * Math.sin(t * 5 + i)} o={m.o} color="#E2C8FF" /> : null))}
      </MallWorld>
      <NPill text="الحاسة السادسة" x={1420} y={300} size={56} kind={popped ? 'grey' : 'white'} id="c07sixth" p={(t - T.sixth) / 0.3} />
      {popped && <g opacity={clamp01((t - T.popA) / 0.15)}><line x1={1230} y1={300} x2={1610} y2={300} stroke={RED} strokeWidth={10} strokeLinecap="round" /></g>}
    </g>
  );
};

// ─────────────────────────────── S4 · 372.26 · «سنة 2013 باحثين من جامعة سيدني وكامبريدج»
type GeoGeom = {properties?: {name?: string}};
const ALL_COUNTRIES = ((worldTopo as unknown as {objects: {countries: {geometries: GeoGeom[]}}}).objects.countries.geometries)
  .map((g) => g.properties?.name ?? '').filter((n) => n && n !== 'Antarctica');
const MAPB = {x: 150, y: 270, w: 1460, h: 720};
const Pin: React.FC<{t: number; at: number; x: number; y: number}> = ({t, at, x, y}) => {
  if (t < at - 0.1) return null;
  const py = move(t, at - 0.1, [x, y - 240], [x, y], 0.32, ease.in)[1];
  const land = t > at + 0.22 ? 1 - 0.12 * Math.sin(Math.min(1, (t - at - 0.22) / 0.18) * Math.PI) : 1;
  return (
    <g transform={`translate(${x} ${py}) scale(${1 / land} ${land})`}>
      <ellipse cx={0} cy={4} rx={26} ry={8} fill="#000" opacity={0.4} />
      <path d="M0 0 C-12 -26 -38 -46 -38 -76 A38 38 0 0 1 38 -76 C38 -46 12 -26 0 0 Z" fill={GOLD} stroke={OUT} strokeWidth={7} />
      <circle cx={0} cy={-76} r={14} fill="#7A4A00" />
      <path d="M-22 -92 Q-12 -108 6 -110" fill="none" stroke="#FFF4C2" strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};
export const S4: React.FC<{t: number}> = ({t}) => {
  const pj = nightProj('world', MAPB.w, MAPB.h, MAPB.x, MAPB.y);
  const [syx, syy] = pj(151.2, -33.87);
  const [cbx, cby] = pj(0.12, 52.2);
  const mapIn = 0.35 * ease.out(clamp01((t - T.s4 - 0.05) / 0.3)) + 0.65 * ease.out(clamp01((t - T.res) / 0.5));
  const arcP = clamp01((t - T.camb - 0.35) / 0.9);
  const z = moveTo(t, T.s4, 1.0, 1.06, 4.2);
  sfx('pop', 'c07-pin1', t, T.sydney - 0.1, syx, 0.3);
  sfx('pop', 'c07-pin2', t, T.camb - 0.1, cbx, 0.3);
  // dotted gold arc Sydney → Cambridge (dots appear along a curve)
  const mx = (syx + cbx) / 2, my = Math.min(syy, cby) - 260;
  const dots = Array.from({length: 26}, (_, i) => {
    const u = i / 25;
    if (u > arcP) return null;
    const x = (1 - u) * (1 - u) * syx + 2 * u * (1 - u) * mx + u * u * cbx;
    const y = (1 - u) * (1 - u) * syy + 2 * u * (1 - u) * my + u * u * cby;
    return <circle key={i} cx={x} cy={y - 40} r={7} fill={GOLD} stroke={OUT} strokeWidth={3} />;
  });
  sfx('whoosh', 'c07-arc', t, T.camb + 0.35, 960, 0.3);
  return (
    <>
      <NightSky t={t} id="c07s4-sky" />
      <g transform={`translate(880 620) scale(${z}) translate(-880 -620)`}>
        <g opacity={mapIn} transform={`translate(0 ${(1 - mapIn) * 30})`}>
          <NightMap t={t} id="c07s4-map" mode="neon" neon="#9F7CFF" region="world" x={MAPB.x} y={MAPB.y} w={MAPB.w} h={MAPB.h} min={3}
            areas={[{countries: ALL_COUNTRIES, fill: '#140A3A'}]} />
        </g>
        {dots}
        <Pin t={t} at={T.sydney} x={syx} y={syy} />
        <RevealRing t={t} at={T.sydney + 0.1} x={syx} y={syy - 40} r={90} boom={false} />
        <NPill text="جامعة سيدني" x={syx - 60} y={syy + 70} size={52} kind="white" id="c07syd" p={(t - T.sydney) / 0.3} />
        <Pin t={t} at={T.camb} x={cbx} y={cby} />
        <RevealRing t={t} at={T.camb + 0.1} x={cbx} y={cby - 40} r={90} boom={false} />
        <NPill text="كامبريدج" x={cbx} y={cby - 150} size={52} kind="white" id="c07cam" p={(t - T.camb) / 0.3} />
      </g>
      <YearBadge t={t} at={T.y2013} year={2013} from={2026} x={1600} y={190} id="c07yr" size={120} />
    </>
  );
};

// ─────────────────────────────── THE LAB (S5, start of S6)
const LABYOU = {x: 560, y: 1010, s: 1.3};
const MON = {x: 1130, y: 470, w: 640, h: 420};
const labHead = (t: number): [number, number] => [LABYOU.x, LABYOU.y + (-330 + youBob(t, 'c07labyou')) * LABYOU.s];

/** the stimulus card: a line-drawn lab face (never a character). look −1..1 · blur 0..1 · cam 0..1 (sharp, at the viewer) · dark 0..1 */
const FaceCard: React.FC<{x: number; y: number; s: number; v?: number; look?: number; blur?: number; cam?: number; dark?: number; id: string; t: number}> = ({x, y, s, v = 0, look = 0, blur = 0, cam = 0, dark = 0, id, t}) => {
  const g = uid('c07face', id);
  const rx = [118, 128, 108][v % 3], ry = [150, 138, 160][v % 3];
  const eyeY = -26, eyeDx = 48;
  const pr = 15 + 5 * cam;
  const wob = blur > 0 ? Math.sin(t * 7) * 6 * blur : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><filter id={`${g}b`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={6 * blur + 0.01} /></filter></defs>
      <rect x={-175} y={-210} width={350} height={420} rx={26} fill="#E9E6F2" stroke={OUT} strokeWidth={9} />
      <rect x={-160} y={-195} width={320} height={390} rx={18} fill="none" stroke="#B9B2CF" strokeWidth={3} strokeDasharray="10 8" />
      <ellipse cx={0} cy={0} rx={rx} ry={ry} fill="#CFC9DE" stroke="#4A4260" strokeWidth={6} />
      <path d={`M0 ${eyeY + 22} L-10 ${eyeY + 78} H8`} fill="none" stroke="#4A4260" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M-34 ${eyeY + 112} Q0 ${eyeY + 120} 34 ${eyeY + 112}`} fill="none" stroke="#4A4260" strokeWidth={5} strokeLinecap="round" />
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * eyeDx} ${eyeY})`}>
          <path d="M-34 0 Q0 -24 34 0 Q0 24 -34 0 Z" fill="#FFFFFF" stroke="#4A4260" strokeWidth={5} />
        </g>
      ))}
      {/* pupils: blurred ghosts while unsure, one sharp pupil when it looks at you */}
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * eyeDx} ${eyeY})`}>
          <clipPath id={`${g}c${sd}`}><path d="M-34 0 Q0 -24 34 0 Q0 24 -34 0 Z" /></clipPath>
          <g clipPath={`url(#${g}c${sd})`}>
            {blur > 0.02 && cam < 1 && (
              <g filter={`url(#${g}b)`} opacity={blur * (1 - cam)}>
                <circle cx={-14 + wob} cy={0} r={pr} fill="#2A1450" opacity={0.6} />
                <circle cx={14 - wob} cy={0} r={pr} fill="#2A1450" opacity={0.6} />
              </g>
            )}
            <g opacity={Math.max(1 - blur, cam)}>
              <circle cx={look * 15 * (1 - cam)} cy={0} r={pr} fill={cam > 0.5 ? '#3A1470' : '#2A1450'} />
              <circle cx={look * 15 * (1 - cam) - 5} cy={-5} r={4 + 2 * cam} fill="#FFFFFF" />
            </g>
          </g>
        </g>
      ))}
      {dark > 0 && <rect x={-175} y={-210} width={350} height={420} rx={26} fill="#05010F" opacity={0.86 * dark} />}
      {dark > 0 && [-1, 1].map((sd) => <circle key={sd} cx={sd * eyeDx - 5} cy={eyeY - 5} r={6} fill="#FFFFFF" opacity={dark * 0.9} />)}
    </g>
  );
};
const LabWorld: React.FC<{t: number}> = ({t}) => {
  const volK = (i: number) => pop(t, T.vol + i * 0.12);
  const card = t < T.faces ? -1 : Math.min(2, Math.floor((t - T.faces) / 0.5));
  const look = t < T.dir ? 0 : Math.sin((t - T.dir) * 3.4) * ease.out(clamp01((t - T.dir) / 0.3));
  const blur = ease.inOut(clamp01((t - T.blur) / 0.35));
  const [hx, hy] = labHead(t);
  const qQ = pop(t, T.blur + 0.1);
  [0, 1, 2].forEach((i) => sfx('click', `c07-card${i}`, t, T.faces + i * 0.5, MON.x));
  sfx('pop', 'c07-q5', t, T.blur + 0.1, hx);
  const vols = [{x: 1560, y: 840, flip: false, hair: 'none' as StoryHair}, {x: 250, y: 820, flip: false, hair: 'long' as StoryHair}];
  return (
    <g>
      <ScienceWorld t={t} id="c07lab" />
      <rect x={-60} y={-60} width={2040} height={1200} fill="#3A1470" opacity={0.42} />
      <HoloRing x={MON.x} y={930} rx={420} t={t} />
      {/* volunteers at small screens, behind */}
      {vols.map((v, i) => {
        const q = volK(i);
        if (q.o <= 0) return null;
        return (
          <g key={i} opacity={q.o}>
            <rect x={v.x + 70} y={v.y - 300} width={150} height={104} rx={10} fill="#1A0E3A" stroke={OUT} strokeWidth={6} />
            <rect x={v.x + 80} y={v.y - 290} width={130} height={84} rx={6} fill="#B9A6FF" opacity={0.55 + 0.1 * Math.sin(t * 3 + i)} />
            <rect x={v.x + 138} y={v.y - 196} width={12} height={60} fill="#2A1E4A" stroke={OUT} strokeWidth={4} />
            <g transform={`translate(${v.x} ${v.y}) scale(${q.s}) translate(${-v.x} ${-v.y})`}>
              <StoryPerson t={t} id={`c07vol${i}`} x={v.x} y={v.y} s={0.55} rim={CYANRIM} hair={v.hair} body={i ? '#14B8A6' : '#E23A4E'} />
            </g>
          </g>
        );
      })}
      {/* the big monitor */}
      <rect x={MON.x - 18} y={MON.y + MON.h / 2} width={36} height={190} fill="#2A1E4A" stroke={OUT} strokeWidth={7} />
      <rect x={MON.x - 110} y={MON.y + MON.h / 2 + 180} width={220} height={26} rx={10} fill="#2A1E4A" stroke={OUT} strokeWidth={7} />
      <rect x={MON.x - MON.w / 2 - 40} y={MON.y - MON.h / 2 - 40} width={MON.w + 80} height={MON.h + 80} rx={40} fill={VIO} opacity={0.3} filter="blur(30px)" />
      <rect x={MON.x - MON.w / 2} y={MON.y - MON.h / 2} width={MON.w} height={MON.h} rx={24} fill="#120828" stroke={OUT} strokeWidth={10} />
      <rect x={MON.x - MON.w / 2 + 16} y={MON.y - MON.h / 2 + 16} width={MON.w - 32} height={MON.h - 32} rx={14} fill="#2A1658" />
      {card >= 0 && (() => {
        const q = pop(t, T.faces + card * 0.5);
        return (
          <g transform={`translate(${MON.x} ${MON.y}) scale(${q.s}) translate(${-MON.x} ${-MON.y})`}>
            <FaceCard t={t} id="c07lab-card" x={MON.x} y={MON.y} s={0.86} v={card} look={look} blur={blur} />
          </g>
        );
      })()}
      <path d={`M${MON.x - MON.w / 2 + 30} ${MON.y - MON.h / 2 + 30} H${MON.x - MON.w / 2 + 170}`} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.25} />
      {/* you, the front volunteer (over the shoulder) */}
      <YouPerson t={t} id="c07labyou" x={LABYOU.x} y={LABYOU.y} s={LABYOU.s} sit="chair" pose={t < T.blur ? 'idle' : 'think'} />
      {qQ.o > 0 && <g transform={`translate(${hx + 40} ${hy - 200}) scale(${qQ.s})`} opacity={qQ.o}><GlowText text="؟" x={0} y={0} size={150} tone="gold" id="c07q5" /></g>}
      <Bokeh t={t} n={14} color="#B9A6FF" seed={7} />
    </g>
  );
};
export const S5: React.FC<{t: number}> = ({t}) => (
  <g transform={`translate(960 540) scale(${moveTo(t, T.s5, 1.0, 1.05, 5)}) translate(-960 -540)`}>
    <LabWorld t={t} />
  </g>
);

// ─────────────────────────────── THE DECIDER + the SAVANNA below it (S6, S7, S8) — one mind world, one camera
const CARD = {x: 520, y: 470, s: 1.0};
const PIV = {x: 1220, y: 720, len: 290};
const LAMP_L = {x: 980, y: 400}, LAMP_R = {x: 1460, y: 400};
const ANG_R = (Math.atan2(LAMP_R.x - PIV.x, PIV.y - LAMP_R.y) * 180) / Math.PI;
const MINI = {x: 1720, y: 600, s: 0.36};
const SAV = {top: 1180, cy: 1720, hunter: {x: 720, y: 2040}, eyes: {x: 1420, y: 1905}, fire: {x: 880, y: 2040}};
const MIND_CAM: [number, number, number, number][] = [
  [T.s6, 960, 540, 1.0], [T.unsure - 0.4, 1000, 540, 1.0], [T.unsure + 0.4, 1080, 520, 1.08], [T.you - 0.25, 1060, 520, 1.1],
  [T.you + 0.25, 560, 480, 1.55], [T.s7, 560, 480, 1.58], [T.s7 + 0.75, 1000, 470, 1.28], [T.s8 + 0.3, 1010, 470, 1.32],
  [T.s8 + 1.6, 1060, SAV.cy + 150, 1.28], [T.threat - 0.4, 1000, SAV.cy + 60, 1.25], [T.s9, 990, SAV.cy + 55, 1.27],
];
const needleAng = (t: number) => {
  if (t < T.unsure) return 0;
  if (t < T.auto) return Math.sin((t - T.unsure) * 5.2) * 32 * ease.out(clamp01((t - T.unsure) / 0.4));
  const from = Math.sin((T.auto - T.unsure) * 5.2) * 32;
  const k = clamp01((t - T.auto) / 0.16);
  const snap = lerp(from, ANG_R, ease.out(k));
  const over = t > T.auto + 0.16 ? Math.sin((t - T.auto - 0.16) * 22) * 5 * Math.exp(-(t - T.auto - 0.16) * 7) : 0;
  const deeper = t >= T.dark ? 9 * ease.inOut(clamp01((t - T.dark) / 0.6)) : 0;
  return snap + over + deeper;
};
const Lamp: React.FC<{x: number; y: number; on: number; kind: 'away' | 'you'; t: number}> = ({x, y, on, kind, t}) => (
  <g>
    {on > 0 && <circle cx={x} cy={y} r={120 + 70 * on} fill={kind === 'you' ? '#FFD86A' : VIO} opacity={0.3 + 0.35 * on} filter="blur(28px)" />}
    <circle cx={x} cy={y} r={92} fill={on > 0.3 ? '#3A1E5A' : '#1A1036'} stroke={OUT} strokeWidth={10} />
    <circle cx={x} cy={y} r={92} fill="none" stroke={on > 0.3 ? GOLD : '#6A5A9A'} strokeWidth={6} />
    <EyeGlyph x={x} y={y} w={120} look={kind === 'away' ? -0.9 : 0.9} iris={on > 0.3 ? '#7A3A00' : '#3A1470'} glow={on > 0.3 ? '#FFE08A' : undefined} />
    {on > 0.5 && <Sparkle x={x + 60} y={y - 62} r={16 + 4 * Math.sin(t * 8)} o={on} color="#FFF4C8" />}
  </g>
);
const DeciderWorld: React.FC<{t: number}> = ({t}) => {
  const ang = needleAng(t);
  const rideK = ease.out(clamp01((t - (T.dive + 0.7)) / 0.6));
  const cardX = lerp(-260, CARD.x, rideK);
  const on = t < T.auto ? 0 : ease.out(clamp01((t - T.auto) / 0.2));
  const dark = ease.inOut(clamp01((t - T.dark) / 0.5));
  const flare = t >= T.glasses ? 1 : 0;
  const onR = Math.min(1, on * (1 + 0.4 * dark));
  const blur = t < T.you ? 1 : 1 - ease.out(clamp01((t - T.you) / 0.2));
  const cam = t < T.you ? 0 : ease.inOut(clamp01((t - T.you) / 0.35));
  const qO = t >= T.unsure && t < T.auto ? 0.55 + 0.45 * Math.abs(Math.sin((t - T.unsure) * 6)) : 0;
  const [gx, gy] = move(t, T.glasses - 0.32, [CARD.x, CARD.y - 600], [CARD.x, CARD.y - 34], 0.32, ease.in);
  const gland = t > T.glasses ? Math.sin(Math.min(1, (t - T.glasses) / 0.2) * Math.PI) * 10 : 0;
  // ticks while the needle wobbles
  for (let k = 0; k < 6; k++) sfx('tick', `c07-wob${k}`, t, T.unsure + 0.15 + k * 0.38, PIV.x);
  sfx('swish', 'c07-ride', t, T.dive + 0.7, 300);
  return (
    <g>
      {/* the beam the card rides in on */}
      <path d={`M-300 ${CARD.y - 60} L${cardX} ${CARD.y - 120} L${cardX} ${CARD.y + 120} L-300 ${CARD.y + 60} Z`} fill={VIO} opacity={0.18 * rideK * (1 - dark * 0.7)} />
      {/* the gauge dial */}
      <g opacity={1 - 0.75 * dark}>
        <path d={`M${PIV.x - 330} ${PIV.y} A330 330 0 0 1 ${PIV.x + 330} ${PIV.y}`} fill="#1E0E44" stroke={OUT} strokeWidth={10} />
        <path d={`M${PIV.x - 300} ${PIV.y} A300 300 0 0 1 ${PIV.x + 300} ${PIV.y}`} fill="none" stroke="#6A4AC0" strokeWidth={6} strokeDasharray="4 22" />
        <rect x={PIV.x - 360} y={PIV.y} width={720} height={40} rx={14} fill="#2A1658" stroke={OUT} strokeWidth={8} />
      </g>
      {/* where each lamp's gaze goes: away (off to the side) · at YOU */}
      <GazeLine x1={LAMP_L.x - 70} y1={LAMP_L.y - 40} x2={LAMP_L.x - 330} y2={LAMP_L.y - 230} p={clamp01((t - T.dive - 1.0) / 0.5)} o={1 - 0.7 * dark} c="#8A7AC0" w={6} />
      <GazeLine x1={LAMP_R.x + 80} y1={LAMP_R.y + 10} x2={MINI.x - 40} y2={MINI.y - 160} p={clamp01((t - T.dive - 1.1) / 0.5)} c={on > 0.3 ? GOLD : '#8A7AC0'} w={6} />
      <g transform={`translate(${MINI.x} ${MINI.y}) scale(${pop(t, T.dive + 1.1).s}) translate(${-MINI.x} ${-MINI.y})`} opacity={pop(t, T.dive + 1.1).o}>
        {on > 0 && <circle cx={MINI.x} cy={MINI.y - 60} r={90} fill={GOLD} opacity={0.3 * on} filter="blur(18px)" />}
        <YouPerson t={t} id="c07mini" x={MINI.x} y={MINI.y} s={MINI.s} flip />
      </g>
      <Lamp x={LAMP_L.x} y={LAMP_L.y} on={0} kind="away" t={t} />
      <Lamp x={LAMP_R.x} y={LAMP_R.y} on={onR} kind="you" t={t} />
      {flare > 0 && <RevealRing t={t} at={T.glasses + 0.05} x={LAMP_R.x} y={LAMP_R.y} r={170} boom={false} />}
      {/* the needle */}
      <g transform={`rotate(${ang} ${PIV.x} ${PIV.y})`}>
        <path d={`M${PIV.x - 16} ${PIV.y} L${PIV.x} ${PIV.y - PIV.len} L${PIV.x + 16} ${PIV.y} Z`} fill={on > 0.3 ? GOLD : '#E2C8FF'} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      </g>
      <circle cx={PIV.x} cy={PIV.y} r={30} fill="#3A1E5A" stroke={OUT} strokeWidth={8} />
      <circle cx={PIV.x} cy={PIV.y} r={12} fill={GOLD} />
      {qO > 0 && <GlowText text="؟" x={PIV.x} y={PIV.y - 400} size={120} tone="white" id="c07qdec" />}
      {/* the card */}
      {rideK > 0 && (
        <g>
          <circle cx={cardX} cy={CARD.y} r={300} fill={cam > 0 ? GOLD : VIO} opacity={(0.22 + 0.2 * cam) * (1 - dark * 0.6)} filter="blur(40px)" />
          <FaceCard t={t} id="c07dec-card" x={cardX} y={CARD.y} s={CARD.s} v={1} look={Math.sin(t * 3) * 0.6 * (1 - cam)} blur={blur} cam={cam} dark={dark} />
          {t >= T.glasses - 0.32 && (
            <g transform={`translate(${gx} ${gy + gland})`}>
              <ArtIcon name="sunglasses" s={250} />
            </g>
          )}
        </g>
      )}
    </g>
  );
};
/** the oldest layer of the brain: a dark savanna inside the head */
const Savanna: React.FC<{t: number}> = ({t}) => {
  const top = SAV.top;
  const hQ = pop(t, T.oldMech);
  const eyesOpen = ease.out(clamp01((t - T.gaze) / 0.3));
  const blinkE = t > T.gaze + 1.2 && t < T.gaze + 1.32 ? 0.1 : 1;
  const shock = t >= T.threat;
  const jump = shock ? Math.sin(Math.min(1, (t - T.threat) / 0.35) * Math.PI) * 70 : 0;
  const siren = shock ? pop(t, T.threat) : {s: 0, o: 0};
  const flashR = shock ? 0.5 + 0.5 * Math.sin((t - T.threat) * 14) : 0;
  const H = SAV.hunter;
  sfx('pop', 'c07-hunter', t, T.oldMech, H.x);
  sfx('blip', 'c07-eyes', t, T.gaze, SAV.eyes.x);
  const blade = (i: number, layer: number) => {
    const x = -260 + i * (layer ? 46 : 70) + rand(i * 3 + layer) * 30;
    const h = (layer ? 210 : 150) + rand(i + 9 * layer) * (layer ? 170 : 120);
    const base = layer ? top + 1100 : top + 860;
    const sw = Math.sin(t * 1.4 + i * 0.6) * (layer ? 16 : 10);
    return <path key={`${layer}-${i}`} d={`M${x - 12} ${base} Q${x + sw * 0.5} ${base - h * 0.5} ${x + sw} ${base - h} Q${x + 6 + sw * 0.4} ${base - h * 0.5} ${x + 14} ${base} Z`} fill={layer ? '#0B0618' : '#1A0F33'} stroke={layer ? '#05020C' : OUT} strokeWidth={3} />;
  };
  return (
    <g>
      <defs>
        <linearGradient id="c07savbg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2A0B52" />
          <stop offset="0.18" stopColor="#1A0A3A" />
          <stop offset="0.7" stopColor="#0E0624" />
          <stop offset="1" stopColor="#07030F" />
        </linearGradient>
      </defs>
      <rect x={-400} y={top - 260} width={2720} height={1500} fill="url(#c07savbg)" />
      {/* a seam of glowing neurons where the mind's floor opens */}
      <ellipse cx={960} cy={top - 40} rx={1500} ry={60} fill={VIO} opacity={0.35} filter="blur(30px)" />
      <circle cx={1480} cy={top + 230} r={150} fill="#F3E6FF" opacity={0.18} filter="blur(30px)" />
      <circle cx={1480} cy={top + 230} r={70} fill="#EDE2FF" stroke={OUT} strokeWidth={6} />
      <circle cx={1452} cy={top + 214} r={14} fill="#CFC0F0" />
      {[0, 1, 2].map((i) => <ellipse key={i} cx={300 + i * 700 + Math.sin(t * 0.3 + i) * 60} cy={top + 620 + i * 40} rx={520} ry={60} fill={VIO} opacity={0.12} filter="blur(26px)" />)}
      <path d={`M-400 ${top + 700} Q200 ${top + 600} 700 ${top + 680} T1500 ${top + 650} T2400 ${top + 690} V${top + 1300} H-400 Z`} fill="#140A2A" />
      {Array.from({length: 44}, (_, i) => blade(i, 0))}
      {/* the eyes in the grass */}
      {eyesOpen > 0 && (
        <g>
          <ellipse cx={SAV.eyes.x} cy={SAV.eyes.y} rx={140} ry={60} fill="#FFD23A" opacity={0.22 * eyesOpen} filter="blur(20px)" />
          {[-1, 1].map((sd) => (
            <g key={sd} transform={`translate(${SAV.eyes.x + sd * 60} ${SAV.eyes.y}) scale(1 ${eyesOpen * blinkE})`}>
              <path d="M-38 0 Q0 -30 38 0 Q0 30 -38 0 Z" fill="#FFD23A" stroke={OUT} strokeWidth={5} />
              <ellipse cx={0} cy={0} rx={7} ry={20} fill="#1A0A00" />
            </g>
          ))}
        </g>
      )}
      {/* the campfire */}
      <g transform={`translate(${SAV.fire.x} ${SAV.fire.y})`}>
        <ellipse cx={0} cy={-40} rx={160} ry={110} fill="#FF9A2A" opacity={0.22 + 0.05 * Math.sin(t * 9)} filter="blur(26px)" />
        {[-1, 1].map((sd) => <rect key={sd} x={-60} y={-14} width={120} height={20} rx={9} fill="#5A3420" stroke={OUT} strokeWidth={5} transform={`rotate(${sd * 14})`} />)}
        {[0, 1, 2].map((i) => {
          const fh = 70 + 18 * Math.sin(t * (9 + i) + i * 2);
          const fx = (i - 1) * 22;
          return <path key={i} d={`M${fx - 22} -6 Q${fx - 18} ${-fh * 0.6} ${fx + Math.sin(t * 7 + i) * 8} ${-fh} Q${fx + 18} ${-fh * 0.6} ${fx + 22} -6 Z`} fill={i === 1 ? '#FFD23A' : '#FF7A2A'} stroke={OUT} strokeWidth={4} />;
        })}
      </g>
      {/* the hunter */}
      {hQ.o > 0 && (
        <g transform={`translate(${H.x} ${H.y - jump}) scale(${hQ.s}) translate(${-H.x} ${-H.y})`} opacity={hQ.o}>
          <circle cx={H.x + 80} cy={H.y - 180} r={260} fill="#FF9A2A" opacity={0.22} filter="blur(30px)" />
          <StoryPerson t={t} id="c07hunter" x={H.x} y={H.y} s={0.95} role="man" outfit="robe" body="#C08A4A" hair="long" hairColor="#2A1A12" beard="#2A1A12" rim={CYANRIM} pose={shock ? 'shock' : 'hold'} prop={shock ? 'none' : 'cane'} />
        </g>
      )}
      {siren.o > 0 && (
        <g transform={`translate(${H.x} ${H.y - jump - 520}) scale(${siren.s})`} opacity={siren.o}>
          <circle r={190} fill={RED} opacity={0.25 + 0.3 * flashR} filter="blur(30px)" />
          <ArtIcon name="siren-light" s={190} />
        </g>
      )}
      {shock && <RevealRing t={t} at={T.threat + 0.05} x={H.x} y={H.y - jump - 520} r={150} color={RED} boom={false} />}
      {Array.from({length: 34}, (_, i) => blade(i, 1))}
    </g>
  );
};
const MindStage: React.FC<{t: number}> = ({t}) => {
  const [cx, cy, z] = camKeys(t, MIND_CAM);
  return (
    <g>
      <g transform={camT(cx, cy, z)}>
        <g transform={`translate(${(cx - 960) * 0.2} 0)`}>
          <MindWorld t={t} id="c07mind" tone="violet" calm={0.7} />
        </g>
        <DeciderWorld t={t} />
        <Savanna t={t} />
      </g>
    </g>
  );
};

// S6 · 381.42 · «والنتيجة: لما المخ ما يكون متأكد… يقرر تلقائياً إنه يطالعك انت» — the dive, the decider, the PAYOFF
export const S6: React.FC<{t: number}> = ({t}) => {
  const [hx, hy] = labHead(t);
  const P = {at: T.dive, dur: 0.9, x: hx, y: hy, r: 78 * LABYOU.s};
  const yourQ = clamp01((t - T.you - 0.1) / 0.3);
  return (
    <g>
      {t < T.dive + 0.9 && (
        <g transform={portalT(t, P)}>
          <LabWorld t={t} />
        </g>
      )}
      <HeadPortal t={t} id="c07portal6" {...P} rim={VIO}>
        <MindStage t={t} />
      </HeadPortal>
      {t >= T.you && <RevealRing t={t} at={T.you + 0.05} x={900} y={520} r={330} />}
      <g opacity={1 - clamp01((t - T.s7 + 0.1) / 0.3)}>
        <NPill text="يطالعك انت" x={900} y={925} size={60} kind="gold" id="c07yourpill" p={yourQ} />
      </g>
    </g>
  );
};
// S7 · 388.04 · «وهالشي يزيد في الظلام، أو لما الشخص لابس نظارة شمسية» — dark, sunglasses, the lamp blazes
export const S7: React.FC<{t: number}> = ({t}) => <MindStage t={t} />;
// S8 · 391.78 · «ليش؟ … آلية بقاء قديمة. النظرة المباشرة ممكن تعني تهديد.» — down into the old brain
export const S8: React.FC<{t: number}> = ({t}) => {
  const qQ = pop(t, T.s8);
  const qOut = 1 - clamp01((t - T.s8 - 0.85) / 0.3);
  sfx('pop', 'c07-why', t, T.s8, 1500);
  return (
    <g>
      <MindStage t={t} />
      {qQ.o > 0 && qOut > 0 && <g transform={`translate(1500 230) scale(${qQ.s})`} opacity={qQ.o * qOut}><GlowText text="؟" x={0} y={0} size={170} tone="gold" id="c07why" /></g>}
      <NPill text="آلية بقاء قديمة" x={960} y={170} size={56} kind="white" id="c07oldmech" p={(t - T.oldMech) / 0.3} />
    </g>
  );
};

// ─────────────────────────────── THE SCALE (S9, S10)
const SC = {x: 960, y: 300, half: 480, hang: 250};
const scaleAng = (t: number) => {
  if (t < T.slam) return Math.sin(t * 1.1) * 1.5;
  const k = clamp01((t - T.slam) / 0.18);
  let a = lerp(0, -13, ease.in(k));
  if (t > T.slam + 0.18) a = -13 + Math.sin((t - T.slam - 0.18) * 18) * 2.5 * Math.exp(-(t - T.slam - 0.18) * 6);
  // the light pan barely dips with the embarrassment
  if (t > T.blush) a += 1.6 * ease.inOut(clamp01((t - T.blush) / 0.5)) - 0.6 * ease.inOut(clamp01((t - T.blush - 0.5) / 0.4));
  return a;
};
const panXY = (t: number, side: -1 | 1): [number, number] => {
  const a = (scaleAng(t) * Math.PI) / 180;
  return [SC.x + side * SC.half * Math.cos(a), SC.y + side * SC.half * Math.sin(a) + SC.hang];
};
const Pan: React.FC<{x: number; y: number; children?: React.ReactNode}> = ({x, y, children}) => (
  <g>
    <path d={`M${x} ${y - SC.hang} L${x - 150} ${y} M${x} ${y - SC.hang} L${x + 150} ${y}`} stroke="#E8B830" strokeWidth={6} />
    {children}
    <path d={`M${x - 170} ${y} Q${x} ${y + 90} ${x + 170} ${y} Z`} fill="#F2B824" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
    <path d={`M${x - 120} ${y + 18} Q${x - 40} ${y + 46} ${x + 10} ${y + 44}`} fill="none" stroke="#FFF0B0" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
  </g>
);
const Bush: React.FC<{x: number; y: number; t: number; eyes: number}> = ({x, y, t, eyes}) => (
  <g>
    {[[-70, -40, 60], [0, -80, 72], [70, -40, 60], [-30, -30, 56], [40, -26, 56]].map(([dx, dy, r], i) => (
      <circle key={i} cx={x + dx} cy={y + dy} r={r} fill={i === 1 ? '#2FA65A' : '#24884A'} stroke={OUT} strokeWidth={7} />
    ))}
    <path d={`M${x - 40} ${y - 120} Q${x - 10} ${y - 138} ${x + 24} ${y - 128}`} fill="none" stroke="#8AF0A8" strokeWidth={7} strokeLinecap="round" opacity={0.7} />
    {eyes > 0 && [-1, 1].map((sd) => (
      <g key={sd} transform={`translate(${x + sd * 34} ${y - 70})`} opacity={eyes * (0.55 + 0.25 * Math.sin(t * 4))}>
        <path d="M-26 0 Q0 -20 26 0 Q0 20 -26 0 Z" fill="none" stroke="#FFFFFF" strokeWidth={5} strokeDasharray="7 6" />
        <circle r={7} fill="#FFFFFF" />
      </g>
    ))}
  </g>
);
const Weight: React.FC<{x: number; y: number; t: number; glow: number}> = ({x, y, t, glow}) => (
  <g>
    {glow > 0 && <circle cx={x} cy={y - 80} r={150} fill={RED} opacity={(0.25 + 0.2 * Math.sin(t * 6)) * glow} filter="blur(26px)" />}
    <path d={`M${x - 90} ${y} L${x - 64} ${y - 150} H${x + 64} L${x + 90} ${y} Z`} fill="#C8283C" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
    <path d={`M${x - 30} ${y - 150} Q${x - 30} ${y - 196} ${x} ${y - 196} Q${x + 30} ${y - 196} ${x + 30} ${y - 150}`} fill="none" stroke={OUT} strokeWidth={14} />
    <path d={`M${x} ${y - 124} L${x - 40} ${y - 50} H${x + 40} Z`} fill={GOLD} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <path d={`M${x} ${y - 104} V${y - 76}`} stroke={OUT} strokeWidth={8} strokeLinecap="round" />
    <circle cx={x} cy={y - 62} r={5} fill={OUT} />
  </g>
);
const SCALE_CAM: [number, number, number, number][] = [
  [T.s9, 960, 520, 1.0], [T.s9 + 4.6, 960, 520, 1.03],
  [T.s10, 960, 520, 1.03], [T.s10 + 0.55, 1360, 560, 1.55], [T.chose - 0.15, 1360, 560, 1.58], [T.chose + 0.6, 1100, 500, 1.1], [T.s11, 1150, 500, 1.13],
];
const ScaleStage: React.FC<{t: number}> = ({t}) => {
  const cam = camKeys(t, SCALE_CAM);
  const a = scaleAng(t);
  const [lx, ly] = panXY(t, -1);
  const [rx, ry] = panXY(t, 1);
  const hunterQ = pop(t, T.miss - 0.1);
  const eyesX = moveTo(t, T.miss, lx + 150, lx - 150, 0.9);
  const eyesO = t >= T.miss ? clamp01((t - T.miss) / 0.15) * (1 - clamp01((t - T.miss - 0.95) / 0.2)) : 0;
  const [wx, wy] = t < T.slam ? move(t, T.slam - 0.45, [lx, ly - 700], [lx, ly - 8], 0.45, ease.in) : [lx, ly - 8];
  const bushQ = pop(t, T.imagine);
  const tinyQ = pop(t, T.blush);
  const tagSw = t >= T.cheap ? Math.sin((t - T.cheap) * 7) * 16 * Math.exp(-(t - T.cheap) * 2.2) : 0;
  const tagQ = pop(t, T.cheap);
  const chk = t >= T.illus ? pressIn((t - T.illus) / 0.165) : null;
  const lampOn = ease.out(clamp01((t - T.illus - 0.1) / 0.25));
  const arrowP = clamp01((t - T.chose - 0.1) / 0.75);
  const s9pills = 1 - clamp01((t - T.s10 + 0.05) / 0.3);
  sfx('pop', 'c07-hunter9', t, T.miss - 0.1, lx);
  sfx('swish', 'c07-eyesslip', t, T.miss, lx);
  sfx('pop', 'c07-bush', t, T.imagine, rx);
  sfx('pop', 'c07-tiny', t, T.blush, rx);
  sfx('swish', 'c07-garrow', t, T.chose + 0.1, 960, 0.3);
  return (
    <g>
      <g transform={`translate(${-(cam[0] - 960) * 0.2} 0)`}><MindWorld t={t} id="c07mind9" tone="violet" calm={0.7} /></g>
      <g transform={camT(cam[0], cam[1], cam[2])}>
        {/* the stand */}
        <ellipse cx={SC.x} cy={930} rx={300} ry={36} fill={VIO} opacity={0.4} filter="blur(16px)" />
        <path d={`M${SC.x - 180} 930 Q${SC.x} 880 ${SC.x + 180} 930 Z`} fill="#D99A10" stroke={OUT} strokeWidth={9} />
        <rect x={SC.x - 22} y={SC.y} width={44} height={610} fill="#E8B830" stroke={OUT} strokeWidth={9} />
        <rect x={SC.x - 12} y={SC.y + 20} width={10} height={570} fill="#FFF0B0" opacity={0.6} />
        {/* the beam */}
        <g transform={`rotate(${a} ${SC.x} ${SC.y})`}>
          <rect x={SC.x - SC.half - 20} y={SC.y - 18} width={SC.half * 2 + 40} height={36} rx={18} fill="#F2B824" stroke={OUT} strokeWidth={9} />
          <path d={`M${SC.x - SC.half} ${SC.y - 6} H${SC.x + SC.half}`} stroke="#FFF0B0" strokeWidth={7} strokeLinecap="round" opacity={0.6} />
        </g>
        <circle cx={SC.x} cy={SC.y} r={40} fill="#F2B824" stroke={OUT} strokeWidth={9} />
        <circle cx={SC.x} cy={SC.y} r={14} fill="#7A4A00" />
        {/* LEFT pan: a real threat slips past a dozing hunter, the red weight slams */}
        <Pan x={lx} y={ly}>
          {hunterQ.o > 0 && (
            <g transform={`translate(${lx - 40} ${ly - 6}) scale(${hunterQ.s}) translate(${-(lx - 40)} ${-(ly - 6)})`} opacity={hunterQ.o * (t >= T.slam ? 1 - clamp01((t - T.slam) / 0.1) : 1)}>
              <StoryPerson t={t} id="c07doze" x={lx - 40} y={ly - 6} s={0.36} role="man" outfit="robe" body="#7A5A3A" hair="long" rim={CYANRIM} pose="idle" />
            </g>
          )}
          {eyesO > 0 && [-1, 1].map((sd) => (
            <g key={sd} transform={`translate(${eyesX + sd * 24} ${ly - 90})`} opacity={eyesO}>
              <path d="M-17 0 Q0 -14 17 0 Q0 14 -17 0 Z" fill="#FFD23A" stroke={OUT} strokeWidth={4} />
              <ellipse rx={3} ry={9} fill="#1A0A00" />
            </g>
          ))}
          {t >= T.slam - 0.45 && <Weight x={wx} y={wy} t={t} glow={t >= T.slam ? 1 : 0} />}
        </Pan>
        {t >= T.slam && <RevealRing t={t} at={T.slam} x={lx} y={ly - 90} r={170} color={RED} boom={false} />}
        {/* RIGHT pan: a harmless bush with ghost eyes; later tiny you, embarrassed */}
        <Pan x={rx} y={ry}>
          {bushQ.o > 0 && (
            <g transform={`translate(${rx + 40} ${ry - 4}) scale(${bushQ.s}) translate(${-(rx + 40)} ${-(ry - 4)})`} opacity={bushQ.o}>
              <Bush x={rx + 40} y={ry - 4} t={t} eyes={clamp01((t - T.imagine - 0.2) / 0.3)} />
            </g>
          )}
          {tinyQ.o > 0 && (
            <g transform={`translate(${rx - 80} ${ry - 4}) scale(${tinyQ.s}) translate(${-(rx - 80)} ${-(ry - 4)})`} opacity={tinyQ.o}>
              <circle cx={rx - 80} cy={ry - 125} r={44} fill="#FF6FB5" opacity={0.45 + 0.1 * Math.sin(t * 5)} filter="blur(12px)" />
              <YouPerson t={t} id="c07tiny" x={rx - 80} y={ry - 4} s={0.36} facepalm />
            </g>
          )}
          {tagQ.o > 0 && (
            <g transform={`translate(${rx + 20} ${ry - 300}) rotate(${tagSw})`}>
              <path d="M0 -80 V-10" stroke="#FFF0B0" strokeWidth={5} />
              <PriceTag text="الأرخص" x={0} y={40} size={60} color={GOLD} p={(t - T.cheap) / 0.3} />
            </g>
          )}
        </Pan>
        {chk && (
          <g transform={`translate(${rx - 210} ${ry - 330}) scale(${chk.s})`} opacity={chk.o}>
            <circle r={70} fill={GOLD} opacity={0.35} filter="blur(14px)" />
            <Mark kind="check" x={0} y={0} r={58} />
          </g>
        )}
        {lampOn > 0 && (
          <g opacity={lampOn}>
            <Lamp x={rx + 360} y={ry - 110} on={lampOn} kind="you" t={t} />
          </g>
        )}
        <ArcArrow x1={lx} y1={ly - 360} x2={rx - 20} y2={ry - 330} bulge={180} p={arrowP} o={1 - clamp01((t - T.cheap - 0.3) / 0.3)} />
        {/* labels under the pans */}
        <g opacity={s9pills}>
          <NPill text="تهديد حقيقي" x={lx} y={ly + 140} size={52} kind="red" id="c07real" p={(t - T.slam - 0.05) / 0.3} />
          <NPill text="تهديد مو موجود" x={rx} y={ry + 140} size={52} kind="white" id="c07fake" p={(t - T.notThere) / 0.3} />
        </g>
      </g>
      {/* screen-space pill for S10 (close on the right pan) */}
      <g opacity={1 - clamp01((t - T.chose + 0.1) / 0.25)}>
        <NPill text="تنحرج شوي" x={1300} y={880} size={56} kind="white" id="c07blush" p={(t - T.blush - 0.1) / 0.3} />
      </g>
    </g>
  );
};
// S9 · 398.00 · «لو فوّت تهديد حقيقي… بس لو تخيلت تهديد مو موجود…»
export const S9: React.FC<{t: number}> = ({t}) => <ScaleStage t={t} />;
// S10 · 402.76 · «بس تنحرج شوي. فمخك اختار الخيار الأرخص: يتوهم.»
export const S10: React.FC<{t: number}> = ({t}) => <ScaleStage t={t} />;

// ─────────────────────────────── S11 · 406.64 · reverse portal → the replay, the pause, the swap to his side
const CAMC: [number, number, number] = [930, 600, 2.0];
const youX11 = (t: number) => {
  if (t < T.replay) return YOU.x1;
  if (t < T.replay + 0.9) return moveTo(t, T.replay, YOU.x1, YOU.x0 - 150, 0.75);
  return moveTo(t, T.replay + 0.95, YOU.x0 - 150, YOU.x1, 1.2);
};
const ReplayMall: React.FC<{t: number}> = ({t}) => {
  const tt = Math.min(t, T.pause); // the replay freezes on the pause
  const id = 'c07you11';
  const cam = camKeys(tt, [[T.s11, ...CAMC], [T.replay - 0.05, ...CAMC], [T.replay + 0.75, 1060, 560, 1.12], [T.pause, 1060, 560, 1.14]] as [number, number, number, number][]);
  const x = youX11(tt);
  const walking = tt > T.replay && tt < T.replay + 2.1 && Math.abs(x - YOU.x1) > 2;
  const glance = ease.inOut(clamp01((tt - (T.replay + 2.1)) / 0.3));
  const [hx, hy] = youHead(tt, x, id);
  const [mx, my] = manHead();
  const qQ = pop(t, T.replay + 2.2);
  return (
    <MallWorld t={tt} id="c07m11" cam={cam}>
      <YouPerson t={tt} id={id} x={x} y={YOU.y} s={YOU.s} flip pose={walking ? 'walk' : 'idle'} walk={walking} glance={glance} />
      <GazeLine x1={mx} y1={my} x2={hx} y2={hy} p={clamp01((tt - T.replay - 0.3) / 0.4)} />
      {qQ.o > 0 && <g transform={`translate(${hx} ${hy - 200}) scale(${qQ.s})`} opacity={qQ.o}><GlowText text="؟" x={0} y={0} size={130} tone="gold" id="c07q11" /></g>}
    </MallWorld>
  );
};
/** rewind / pause badge + soft scan lines (the "tape" look) */
const TapeFx: React.FC<{t: number}> = ({t}) => {
  const on = clamp01((t - T.replay) / 0.2) * (1 - clamp01((t - T.swap + 0.15) / 0.2));
  if (on <= 0) return null;
  const paused = t >= T.pause;
  const q = pop(t, T.replay);
  const q2 = pop(t, T.pause);
  const off = (t * 220) % 24;
  return (
    <g opacity={on}>
      <g opacity={0.16}>
        {Array.from({length: 48}, (_, i) => <rect key={i} x={0} y={i * 24 - off} width={1920} height={6} fill="#FFFFFF" />)}
      </g>
      <rect x={0} y={((t * 0.7) % 1) * 1200 - 60} width={1920} height={40} fill="#FFFFFF" opacity={0.08} />
      <g transform={`translate(1700 170) scale(${paused ? q2.s : q.s})`}>
        <circle r={78} fill="#120828" stroke={OUT} strokeWidth={8} opacity={0.9} />
        <circle r={78} fill="none" stroke={GOLD} strokeWidth={6} />
        {!paused ? (
          <g transform={`rotate(${-((t - T.replay) * 260) % 360})`}>
            <path d="M-34 -22 A40 40 0 1 1 -40 16" fill="none" stroke="#FFFFFF" strokeWidth={11} strokeLinecap="round" />
            <path d="M-56 -34 L-30 -40 L-26 -12 Z" fill="#FFFFFF" />
          </g>
        ) : (
          <g>
            <rect x={-28} y={-34} width={18} height={68} rx={6} fill="#FFFFFF" />
            <rect x={10} y={-34} width={18} height={68} rx={6} fill="#FFFFFF" />
          </g>
        )}
      </g>
    </g>
  );
};
/** over the man's shoulder: he is big in the foreground, you turn sharply in the distance, his head snaps */
const OverShoulder: React.FC<{t: number}> = ({t}) => {
  const cam: [number, number, number] = [moveTo(t, T.swap, 1000, 1030, 1.6), 600, moveTo(t, T.swap, 1.3, 1.36, 1.6)];
  const yx = 860;
  const glance = ease.out(clamp01((t - T.swap - 0.05) / 0.16));
  const [hx, hy] = youHead(t, yx, 'c07you11b');
  const manFlip = t >= T.snap;
  const k = turnScale(t, T.snap);
  return (
    <g>
      <MallWorld t={t} id="c07m11b" cam={cam} man={{flip: false, hide: true}}>
        <YouPerson t={t} id="c07you11b" x={yx} y={YOU.y - 40} s={0.95} flip glance={glance} />
        <SpeedBurst t={t} at={T.swap + 0.05} x={hx} y={hy + 40} r={150} dur={1.1} />
      </MallWorld>
      {/* the man, close in the foreground (screen coordinates) */}
      <g transform={`translate(1500 1100) scale(${k} 1) translate(-1500 -1100)`}>
        <StoryPerson t={t} id="c07manbig" x={1500} y={1500} s={2.3} role="man" hat="cap" body="#2E4A7A" rim={CYANRIM} flip={manFlip} />
      </g>
      {manFlip && <SpeedBurst t={t} at={T.snap} x={1500} y={740} r={210} dur={0.6} c="#FFFFFF" />}
    </g>
  );
};
export const S11: React.FC<{t: number}> = ({t}) => {
  const [sx, sy] = toScreen(CAMC, YOU.x1, YOU.y - 330 * YOU.s);
  const P = {at: T.s11, dur: 0.9, x: sx, y: sy, r: 78 * YOU.s * CAMC[2], reverse: true};
  const inPortal = t < T.s11 + 0.9;
  const sw = clamp01((t - T.swap) / 0.2);
  sfx('swoosh', 'c07-swap', t, T.swap, 960);
  return (
    <g>
      {sw < 1 && (
        <g opacity={1 - sw}>
          <g transform={inPortal ? portalT(t, P) : undefined}>
            <ReplayMall t={t} />
          </g>
          <TapeFx t={t} />
        </g>
      )}
      {sw > 0 && (
        <g opacity={sw} transform={`translate(960 540) scale(${1 + 0.06 * (1 - ease.out(sw))}) translate(-960 -540)`}>
          <OverShoulder t={t} />
        </g>
      )}
      {inPortal && (
        <HeadPortal t={t} id="c07portal11" {...P} rim={VIO}>
          <ScaleStage t={t} />
        </HeadPortal>
      )}
    </g>
  );
};

// ─────────────────────────────── S12–S13 · the wide mall: everyone looks because you moved… and then, nobody does
const CAM12: [number, number, number, number][] = [
  [T.s12, 1063, 590, 1.14], [T.s13 - 0.01, 1063, 575, 1.17], [T.s13 + 1.3, 980, 520, 1.03], [T.s13 + 4.4, 975, 515, 1.05],
];
const turnAtOf = (i: number) => T.heads + i * 0.32;
const WideMall: React.FC<{t: number}> = ({t}) => {
  const cam = camKeys(t, CAM12);
  const id = 'c07you12';
  const x = YOU.x1;
  const [hx, hy] = youHead(t, x, id);
  const [mx, my] = manHead();
  const linesO = 1 - clamp01((t - T.fade) / 0.4);
  const awayAt = (i: number) => T.away + i * 0.1;
  const shopFlip = (i: number) => {
    if (t >= awayAt(i)) return {flip: false, at: awayAt(i), pose: (i === 1 || i === 3 ? 'hold' : 'idle') as StoryPose, prop: (i === 1 || i === 3 ? 'phone' : undefined) as StoryProp | undefined};
    if (t >= turnAtOf(i)) return {flip: true, at: turnAtOf(i)};
    return {flip: false};
  };
  const manAway = t >= awayAt(5);
  const rip = t - T.s12;
  const arrowP = clamp01((t - T.arrow) / 0.6);
  const revP = clamp01((t - T.reverse + 0.15) / 0.4);
  const xQ = t >= T.reverse + 0.25 ? pressIn((t - T.reverse - 0.25) / 0.165) : null;
  const eyeQ = pop(t, T.away - 0.2);
  const eyeX = t >= T.away + 0.15 ? pressIn((t - T.away - 0.15) / 0.165) : null;
  const heads: [number, number][] = [...SHOP.map((_, i) => shopHead(i)), [mx, my], [hx, hy]];
  SHOP.forEach((_, i) => sfx('tick', `c07-turn${i}`, t, turnAtOf(i), SHOP[i].x));
  heads.forEach((h, i) => sfx('pop', `c07-bub${i}`, t, T.bubbles + i * 0.12, h[0]));
  sfx('swish', 'c07-arrow', t, T.arrow, 1200, 0.3);
  return (
    <MallWorld t={t} id="c07m12" cam={cam} shopFlip={shopFlip} man={{flip: !manAway, at: manAway ? awayAt(5) : undefined}}>
      {/* the gold ripple of your sudden move */}
      {rip > -0.1 && rip < 2.2 && [0, 1, 2].map((k) => {
        const u = clamp01((rip - k * 0.25) / 1.6);
        if (u <= 0 || u >= 1) return null;
        return <ellipse key={k} cx={x} cy={YOU.y} rx={80 + 900 * ease.out(u)} ry={24 + 230 * ease.out(u)} fill="none" stroke={GOLD} strokeWidth={10 * (1 - u) + 2} opacity={1 - u} />;
      })}
      <SpeedBurst t={t} at={T.s12 - 0.05} x={hx} y={hy + 40} r={150} dur={1.0} />
      <YouPerson t={t} id={id} x={x} y={YOU.y} s={YOU.s} flip glance={1 - ease.inOut(clamp01((t - T.s12) / 0.8))} />
      {/* gaze lines converge on you */}
      {SHOP.map((_, i) => {
        const [sx, sy] = shopHead(i);
        return <GazeLine key={i} x1={sx} y1={sy} x2={hx} y2={hy} p={clamp01((t - turnAtOf(i) - 0.1) / 0.35)} o={linesO} w={6} />;
      })}
      <GazeLine x1={mx} y1={my} x2={hx} y2={hy} p={clamp01((t - T.s12) / 0.4)} o={linesO} w={6} />
      {/* cause → effect, and not the other way round */}
      <ArcArrow x1={hx + 30} y1={hy - 140} x2={mx - 10} y2={my - 90} bulge={170} p={arrowP} o={linesO} />
      <ArcArrow x1={mx - 30} y1={my + 70} x2={hx + 110} y2={hy + 150} bulge={-90} p={revP} c="#E8E4F4" w={10} o={linesO * (t > T.reverse + 0.9 ? 0.55 : 1)} />
      {xQ && <g transform={`translate(${(mx + hx) / 2 + 40} ${(my + hy) / 2 + 160}) scale(${xQ.s})`} opacity={xQ.o * linesO}><Mark kind="cross" x={0} y={0} r={52} /></g>}
      {/* the eye over you gets a red ✖ */}
      {eyeQ.o > 0 && (
        <g transform={`translate(${hx} ${hy - 190}) scale(${eyeQ.s})`} opacity={eyeQ.o * (1 - clamp01((t - T.bubbles + 0.3) / 0.25))}>
          <ArtIcon name="giant-eye" s={130} />
          {eyeX && <g transform={`scale(${eyeX.s})`} opacity={eyeX.o}><Mark kind="cross" x={50} y={30} r={36} /></g>}
        </g>
      )}
      {/* every head: a thought bubble with an eye looking back at its own owner */}
      {heads.map(([bx, by], i) => {
        const q = pop(t, T.bubbles + i * 0.12);
        if (q.o <= 0) return null;
        const big = i === heads.length - 1 ? 1.35 : 0.8 + (i === 5 ? 0.15 : 0) + SHOP[Math.min(i, SHOP.length - 1)].s * 0.4;
        const r = 56 * big;
        const cy = by - 70 - r * 1.6;
        return (
          <g key={i} transform={`translate(${bx} ${cy}) scale(${q.s})`} opacity={q.o}>
            <circle cx={-r * 0.35} cy={r * 1.15} r={r * 0.16} fill="#3A1E6E" stroke={VIO} strokeWidth={4} />
            <circle cx={-r * 0.15} cy={r * 1.45} r={r * 0.1} fill="#3A1E6E" stroke={VIO} strokeWidth={3} />
            <circle r={r + 14} fill={VIO} opacity={0.3} filter="blur(10px)" />
            <circle r={r} fill="#3A1E6E" stroke={OUT} strokeWidth={6} />
            <circle r={r} fill="none" stroke={VIO} strokeWidth={4} />
            <EyeGlyph x={0} y={-r * 0.2} w={r * 1.2} look={0} />
            <path d={`M${r * 0.5} ${r * 0.1} Q${r * 0.55} ${r * 0.7} 0 ${r * 0.72}`} fill="none" stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
            <path d={`M${-r * 0.04} ${r * 0.72} l${r * 0.2} ${-r * 0.16} M${-r * 0.04} ${r * 0.72} l${r * 0.2} ${r * 0.14}`} stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
          </g>
        );
      })}
    </MallWorld>
  );
};
// S12 · 412.56 · «الحركة المفاجئة تجذب عين أي أحد حولك، فهو طالعك لأنك تحركت، مو العكس.»
export const S12: React.FC<{t: number}> = ({t}) => <WideMall t={t} />;
// S13 · 418.70 · «والحقيقة القاسية؟ الناس ما يطالعونك… كل واحد منهم مشغول إنه يحس إن الناس تطالعه هو.»
export const S13: React.FC<{t: number}> = ({t}) => <WideMall t={t} />;

// ─────────────────────────────── S14 · 423.04 · back to the board — the eye snaps into socket 6, «خلل؟»
export const S14: React.FC<{t: number}> = ({t}) => <BoardStage t={t} id="c07b14" board={BOARD} />;
