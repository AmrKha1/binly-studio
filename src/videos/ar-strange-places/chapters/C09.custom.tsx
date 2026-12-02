// Custom shots for C09 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C09 · نقطة نيمو — silent globe recap → «؟» = Point Nemo → farthest from land → sea level, 4 km deep → 2,688 km →
// on a map we know → «nobody» → the camera flips UP → the ISS 400 km up → Riyadh–Dammam → side view to scale →
// TWIST «فوق راسك» → both lines → control room → the spacecraft graveyard → the seabed → the ISS itself → ★ it falls
// into Point Nemo → the seabed echo.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, lerp, popRef, pressIn, rand} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {W, H} from '../../../kit/theme';
import {GlowText, NPill, NightSky, RevealRing, Sparkle} from '../../../kit/night';
import {CountNumber, Flash, HeroObject, Mark, Rays} from '../../../kit/night-fx';
import {StoryPerson} from '../../../kit/night-worlds';
import {Earth, ISS, SpaceWorld} from '../../../kit/night-space';
import {PlateFx} from '../../../kit/night-places';
import {NightMap, nightProj} from '../../../kit/night-maps';
import {MarkPill} from '../../../kit/night-data';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {GlobeScene, GlobeBoardProps, GlobeStation, NemoPoint, RuleTablet, globeCamT, globePinXY, nemoKm} from '../shared';
import {INK, OUT, mixH, popAt} from '../shared/util';
import GLOBE from '../../../../videos/ar-strange-places/globe.json';
import ARTJ from '../../../../public/ar-strange-places/art.json';
import WORLD from 'world-atlas/countries-110m.json';

// ---------------------------------------------------------------- the globe data
type GStation = (typeof GLOBE.stations)[number] & {chipAt?: number; crackAt?: number; flipAt?: number; routeAt?: number; at: number | null};
const st = (id: string) => GLOBE.stations.find((s) => s.id === id) as GStation;
const NM = st('nemo');

// ---------------------------------------------------------------- times (ALL absolute — the director shifts them by Δ)
const T = {
  s1: 440.18, recap: 440.30, spin: 441.57, q: 442.34, route: NM.routeAt as number, pin: NM.at as number, // «في جنوب المحيط الهادئ، فيه نقطة اسمها نقطة نيمو»
  s2: 444.76, lines: 445.68, pull: 446.70, far: 447.62, //                    «وهي ببساطة أبعد مكان في المحيط عن أي يابسة»
  s3: 448.85, island: 448.85, buoy: 449.82, ship: 450.93, sink: 451.96, depth: 453.42, km4: 454.28, // «لا جزيرة، ولا علامة، ولا أي شي. بس مويه زرقاء، وتحتك عمق تقريبًا 4 كيلو»
  s4: 455.02, rings: 455.60, specks: 456.24, count: 457.26, kmGold: 458.48, // «وأقرب يابسة لك من هنا؟ حوالي 2,688 كيلو»
  s5: 459.40, lay: 459.67, once: 460.28, half: 460.66, riyadh: 461.72, cairo: 462.08, // «يعني أكثر من مَرّة ونُص المسافة بين الرياض والقاهرة»
  s6: 462.68, scroll: 462.95, nemo: 464.54, latin: 465.28, nobody: 466.54, // «وحتى الاسم يقول لك وش المكان. نيمو باللاتيني معناها: ولا أحد»
  s7: 467.58, look: 468.28, flip: 469.24, light: 469.74, //                    «بس هنا يجي الشي اللي يِقْلِب كل شي»
  s8: 470.28, issPill: 471.04, orbit: 471.58, measure: 472.88, n400: 474.04, kmGold2: 474.42, // «محطة الفضاء الدولية تدور حول الأرض على ارتفاع تقريبًا 400 كيلو»
  s9: 475.10, lay2: 475.39, same: 476.00, riyadh2: 476.96, dammam: 477.36, swing: 477.70, // «يعني تقريبًا نفس المسافة بين الرياض والدمام»
  s10: 477.92, raft: 478.58, nemoPill: 479.36, iss: 480.60, tablet: 481.82, land: 484.42, shipX: 485.58, // «فلو كنت واقف في نقطة نيمو ومَرّت محطة الفضاء فوقك… ولا في أي سفينة»
  s11: 486.06, astro: 486.74, crack: NM.crackAt as number, flip2: NM.flipAt as number, // «بيكونون رُوّاد الفضاء اللي فوق راسك»
  s12: 488.58, you: 489.32, near: 489.94, farX: 492.68, //                    «يعني إنت هناك أقرب للفضاء، من إنك تكون قريب من أي إنسان»
  s13: 493.95, ringsC: 494.90, scan: 495.90, eng: 496.20, reticle: 497.74, qC: 498.62, grave: 498.98, // «ولأن المكان… وكالات الفضاء… لشي غريب: مقبرة للمركبات الفضائية»
  s14: 501.06, cargo: 502.26, off: 503.60, fall: 504.10, splash: 505.02, safe: 506.08, // «الأقمار الصناعية والمركبات اللي خلص عُمْرها، ينزّلونها هنا عشان ما تطيح على أحد»
  s15: 506.58, seventies: 506.90, today: 507.90, wrecks: 509.08, hundreds: 509.76, settle: 511.16, // «ومن السبعينات لين اليوم، فيه مئات المركبات مستقِرّة في قاع هالمكان»
  s16: 511.90, sil: 513.00, lit: 513.42, itself: 515.10, //                   «وآخر واحد في القائمة؟ محطة الفضاء الدولية نفسها»
  s17: 515.58, powerOff: 515.82, plan: 516.84, drop: 517.66, dive: 518.06, ocean: 518.40, plunge: 518.92, // «لما يخلص عُمْرها، الخطة إنها تنزل هنا… في نقطة نيمو»
  s18: 519.28, sink2: 519.54, memory: 520.88, memOut: 522.28, rest: 523.06, dim: 523.80, end: 524.26, // «يعني نفس المحطة اللي فيها أقرب ناس… هي اللي بتنتهي فيه في الأخير»
};

const SLUG = 'ar-strange-places';
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const BG = (n: string) => `${SLUG}/bg/${n}.jpg`;
const ARD = ARTJ as Record<string, {ar: number}>;
const arOf = (n: string) => ARD[n]?.ar ?? 1.3;
const GOLD = '#FCC018', CYAN = '#57D9FA';
type P2 = [number, number];
const ALL_COUNTRIES: string[] = ((WORLD as unknown as {objects: {countries: {geometries: {id?: string}[]}}}).objects.countries.geometries)
  .map((g) => g.id).filter((x): x is string => !!x);

// ================================================================= local helpers
/** a generated image centred at x,y (h tall) */
const Pic: React.FC<{src: string; x: number; y: number; h: number; ar: number; o?: number; s?: number; rot?: number; glow?: string; filter?: string; id: string}> = ({src, x, y, h, ar, o = 1, s = 1, rot = 0, glow, filter, id}) => {
  if (o <= 0.001 || s <= 0.001) return null;
  const w = h * ar;
  const f = [filter, glow ? `drop-shadow(0 0 10px ${glow}) drop-shadow(0 0 26px ${glow}aa)` : 'drop-shadow(0 10px 8px rgba(0,0,0,0.45))'].filter(Boolean).join(' ');
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${s.toFixed(4)})`} opacity={o} {...lb('object', id)}>
      <foreignObject x={-w / 2 - 50} y={-h / 2 - 50} width={w + 100} height={h + 100}>
        <div style={{position: 'relative', width: w + 100, height: h + 100}}>
          <Img src={staticFile(src)} style={{position: 'absolute', left: 50, top: 50, width: w, height: h, filter: f}} />
        </div>
      </foreignObject>
    </g>
  );
};

/** soft radial light */
const Glow: React.FC<{x: number; y: number; rx: number; ry?: number; color: string; o?: number; id: string}> = ({x, y, rx, ry, color, o = 1, id}) => {
  if (o <= 0.01) return null;
  const g = uid('c09glow', id);
  return (
    <g opacity={Math.min(1, o)}>
      <defs>
        <radialGradient id={g}>
          <stop offset="0" stopColor={color} stopOpacity={0.85} />
          <stop offset="0.45" stopColor={color} stopOpacity={0.35} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={x} cy={y} rx={rx} ry={ry ?? rx} fill={`url(#${g})`} />
    </g>
  );
};

const zoomT = (z: number, cx: number, cy: number) => `translate(${cx} ${cy}) scale(${z.toFixed(4)}) translate(${-cx} ${-cy})`;
/** camera: world point (cx, cy) lands on screen (sx, sy) at zoom z */
const camT = (sx: number, sy: number, cx: number, cy: number, z: number) => `translate(${sx.toFixed(1)} ${sy.toFixed(1)}) scale(${z.toFixed(4)}) translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})`;
const popG = (t: number, at: number, x: number, y: number, child: React.ReactNode) => {
  const q = popAt(t, at);
  if (q.o <= 0) return null;
  return <g transform={zoomT(q.s, x, y)} opacity={q.o}>{child}</g>;
};
const pp = (t: number, at: number) => (t - at) / 0.3;
const fadeOut = (t: number, at: number, d = 0.3) => 1 - clamp01((t - at) / d);

/** a thick line drawn on (p 0..1), dark outline, optional dash + end ticks */
const Line: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; color?: string; w?: number; dash?: string; ticks?: boolean; o?: number}> = ({x1, y1, x2, y2, p = 1, color = GOLD, w = 8, dash, ticks, o = 1}) => {
  if (p <= 0.001 || o <= 0.01) return null;
  const ex = lerp(x1, x2, p), ey = lerp(y1, y2, p);
  const L = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / L, ny = (x2 - x1) / L, tk = w * 2.6;
  return (
    <g opacity={o}>
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={OUT} strokeWidth={w + 7} strokeLinecap="round" strokeDasharray={dash} />
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} />
      {ticks && (
        <g stroke={color} strokeWidth={w * 0.8} strokeLinecap="round">
          <line x1={x1 - nx * tk} y1={y1 - ny * tk} x2={x1 + nx * tk} y2={y1 + ny * tk} />
          {p >= 0.99 && <line x1={x2 - nx * tk} y1={y2 - ny * tk} x2={x2 + nx * tk} y2={y2 + ny * tk} />}
        </g>
      )}
    </g>
  );
};

/** a red ✖ / green ✔ that presses in (thump / ding) */
const XMark: React.FC<{t: number; at: number; x: number; y: number; r?: number; kind?: 'cross' | 'check'; id: string; o?: number}> = ({t, at, x, y, r = 40, kind = 'cross', id, o = 1}) => {
  cueSfx(kind === 'cross' ? 'thump' : 'ding', `c9-mark-${id}`, t >= at && t < at + 0.3, x, {at, hit: 0.1});
  if (t < at || o <= 0.01) return null;
  const q = pressIn((t - at) / 0.165);
  return <g transform={`translate(${x} ${y}) scale(${q.s.toFixed(4)})`} opacity={q.o * o}><Mark kind={kind} x={0} y={0} r={r} /></g>;
};

/** a splash: a white column, flying droplets, ripples and steam (from `at`) */
const Splash: React.FC<{t: number; at: number; x: number; y: number; s?: number; steam?: boolean}> = ({t, at, x, y, s = 1, steam}) => {
  const e = t - at;
  if (e < 0 || e > 2.2) return null;
  const colH = 320 * s * Math.sin(Math.PI * clamp01(e / 0.9));
  const colW = 60 * s * (1 + e * 0.6);
  return (
    <g>
      {[0, 1, 2].map((j) => {
        const ee = (e - j * 0.22) / 1.3;
        if (ee <= 0 || ee >= 1) return null;
        return <ellipse key={j} cx={x} cy={y} rx={lerp(30, 260, ease.out(ee)) * s} ry={lerp(12, 90, ease.out(ee)) * s} fill="none" stroke="#DFF6FF" strokeWidth={8 * (1 - ee) * s + 1} opacity={1 - ee} />;
      })}
      {colH > 2 && (
        <g opacity={1 - clamp01((e - 0.7) / 0.3)}>
          <path d={`M${x - colW} ${y} Q${x - colW * 0.35} ${y - colH * 0.6} ${x} ${y - colH} Q${x + colW * 0.35} ${y - colH * 0.6} ${x + colW} ${y} Z`} fill="#EAF8FF" stroke="#9FD8F5" strokeWidth={4} />
          <ellipse cx={x} cy={y} rx={colW * 1.4} ry={colW * 0.45} fill="#FFFFFF" opacity={0.85} />
        </g>
      )}
      {Array.from({length: 16}, (_, i) => {
        const a = (-90 + (rand(i * 7 + 3) - 0.5) * 80) * (Math.PI / 180);
        const v = (420 + rand(i * 11 + 1) * 380) * s, g = 1500 * s;
        const dx = Math.cos(a) * v * e, dy = Math.sin(a) * v * e + 0.5 * g * e * e;
        if (dy > 20 * s) return null;
        const r = (6 + rand(i * 5) * 9) * s;
        return <ellipse key={i} cx={x + dx} cy={y + dy} rx={r * 0.8} ry={r} fill={i % 3 ? '#E6F7FF' : '#9FE3FF'} stroke={OUT} strokeWidth={2} opacity={1 - clamp01((e - 0.8) / 0.4)} />;
      })}
      {steam && Array.from({length: 7}, (_, i) => {
        const ee = (e - 0.15 - i * 0.07) / 1.6;
        if (ee <= 0 || ee >= 1) return null;
        const px = x + (rand(i * 3 + 9) - 0.5) * 220 * s, py = y - 40 * s - ee * 260 * s;
        return <circle key={i} cx={px} cy={py} r={(40 + 80 * ee) * s} fill="#E8EEF8" opacity={0.45 * (1 - ee)} />;
      })}
    </g>
  );
};

/** a drawn spacecraft streaking down: flame at its front (dir = the motion direction in degrees) */
const ReentryFlame: React.FC<{x: number; y: number; dir: number; k: number; len?: number}> = ({x, y, dir, k, len = 420}) => {
  if (k <= 0.01) return null;
  const L = len * (0.3 + k);
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${dir.toFixed(1)})`}>
      <path d={`M30 -${26 * (0.5 + k)} L${-L} -6 L${-L * 1.1} 0 L${-L} 6 L30 ${26 * (0.5 + k)} Z`} fill="#FF7A1C" opacity={0.75 * k} />
      <path d={`M24 -${14 * (0.5 + k)} L${-L * 0.6} 0 L24 ${14 * (0.5 + k)} Z`} fill="#FFE07A" opacity={0.9 * k} />
      <ellipse cx={40} cy={0} rx={60 * (0.4 + k)} ry={48 * (0.4 + k)} fill="#FFB347" opacity={0.55 * k} />
      <ellipse cx={46} cy={0} rx={30 * (0.4 + k)} ry={26 * (0.4 + k)} fill="#FFF3C4" opacity={0.8 * k} />
    </g>
  );
};

/** window points on the space-station art (relative to its centre, in units of the art's w and h) — the module line */
const issWin = (s: number): P2 => [-0.27 + 0.48 * s, 0.22 - 0.48 * s];

// ================================================================= S1 · 440.18 · the GLOBE: silent recap → the «؟» → نقطة نيمو
const ART = (n: string) => ({src: EL(n), ar: arOf(n)});
const STATIONS: GlobeStation[] = GLOBE.stations.map((s0) => {
  const s = s0 as GStation;
  if (s.id === 'wahbah') return {id: s.id, lon: s.lon, lat: s.lat, name: s.name, at: 0, icon: ART(s.icon), rule: {at: 0}};
  return {id: s.id, lon: s.lon, lat: s.lat, name: s.name, at: s.at as number, icon: ART(s.icon), rule: {at: (s.chipAt as number) ?? 9999}, routeFrom: s.routeFrom, glow: s.id === 'nemo' ? GOLD : undefined};
});
const ROUTE = ['wahbah', 'darvaza', 'natron', 'socotra', 'dallol', 'hitan', 'richat'];
const GP: Omit<GlobeBoardProps, 't'> = {
  id: 'c9-globe', x: 1060, y: 500, r: 330, stations: STATIONS, labels: 'focus', camStart: T.s1,
  mystery: {lon: GLOBE.mystery.lon, lat: GLOBE.mystery.lat, at: GLOBE.mystery.at, revealAt: T.pin},
  recapAt: T.recap, recapDur: 8, idle: 1, tilt: 20, startLon: 35 + 1 * T.recap,
  focus: [{at: T.spin, id: 'nemo', dur: 0.95}],
};
const camParts = (t: number) => {
  const m = /scale\(([-\d.]+)\) translate\(([-\d.]+) ([-\d.]+)\)/.exec(globeCamT(t, {t, ...GP}));
  return m ? {z: +m[1], tx: +m[2], ty: +m[3]} : {z: 1, tx: 0, ty: 0};
};
const toScreen = (t: number, p: P2): P2 => {
  const c = camParts(t);
  return [960 + c.z * (p[0] + c.tx), 540 + c.z * (p[1] + c.ty)];
};
export const S1: React.FC<{t: number}> = ({t}) => {
  // a light runs along the gold route, pin to pin (440.30 → 441.50), a soft tick on each pin
  let runner: React.ReactNode = null;
  const hop = 0.2;
  const e = t - T.recap;
  if (e >= 0 && e < hop * (ROUTE.length - 1) + 0.25) {
    const i = Math.min(ROUTE.length - 2, Math.floor(e / hop));
    const a = globePinXY(t, {t, ...GP}, ROUTE[i]), b = globePinXY(t, {t, ...GP}, ROUTE[i + 1]);
    if (a && b) {
      const k = ease.inOut(clamp01((e - i * hop) / hop));
      const [px, py] = toScreen(t, [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]);
      const o = 1 - clamp01((e - hop * (ROUTE.length - 1)) / 0.25);
      runner = (
        <g opacity={o}>
          <Glow x={px} y={py} rx={60} color="#FFE07A" id="c9s1run" />
          <Sparkle x={px} y={py} r={30} color="#FFFFFF" />
        </g>
      );
    }
  }
  ROUTE.forEach((_, i) => cueSfx('tick', `c9-s1-run-${i}`, t >= T.recap + i * hop && t < T.recap + i * hop + 0.2, 1000, {at: T.recap + i * hop, hit: 0.02, gain: 0.6}));
  return (
    <g>
      <GlobeScene t={t} {...GP} />
      {runner}
    </g>
  );
};

// ================================================================= S2 · 444.76 · «أبعد مكان في المحيط عن أي يابسة»
const edgeHit = (cx: number, cy: number, a: number): P2 => {
  const dx = Math.cos(a), dy = Math.sin(a);
  const tx = dx > 0 ? (1880 - cx) / dx : dx < 0 ? (40 - cx) / dx : 1e9;
  const ty = dy > 0 ? (1040 - cy) / dy : dy < 0 ? (40 - cy) / dy : 1e9;
  const k = Math.min(tx, ty);
  return [cx + dx * k, cy + dy * k];
};
export const S2: React.FC<{t: number}> = ({t}) => {
  const sc = moveTo(t, T.pull, 0.6, 0.45, 1.0);
  const C: P2 = [960, 560];
  cueSfx('whoosh', 'c9-s2-lines', t >= T.lines && t < T.lines + 0.3, 960, {at: T.lines, hit: 0.3});
  return (
    <g>
      <NemoPoint t={t} id="c9s2nemo" x={C[0]} y={C[1]} scale={sc} raftS={0.5} />
      {Array.from({length: 8}, (_, i) => {
        const a = ((i * 45 + 22.5) * Math.PI) / 180;
        const [ex, ey] = edgeHit(C[0], C[1], a);
        const at = T.lines + i * 0.075;
        const p = ease.out(clamp01((t - at) / 0.4));
        const sx = C[0] + Math.cos(a) * 70, sy = C[1] + Math.sin(a) * 70;
        return <Line key={i} x1={sx} y1={sy} x2={ex} y2={ey} p={p} w={6} dash="22 16" color="#FFD75A" />;
      })}
      <NPill text="أبعد مكان عن أي يابسة" x={960} y={130} size={52} kind="gold" id="c9s2far" p={pp(t, T.far)} />
    </g>
  );
};

// ================================================================= S3 · 448.85 · «لا جزيرة، ولا علامة، ولا أي شي. بس مويه زرقاء، وتحتك عمق تقريبًا 4 كيلو»
const IslandGhost: React.FC = () => (
  <g fill="#241C58" stroke="#3A2F7A" strokeWidth={3}>
    <path d="M-150 0 Q-90 -46 -10 -52 Q80 -56 150 0 Z" />
    <path d="M-40 -48 Q-46 -110 -30 -150" fill="none" strokeWidth={9} stroke="#241C58" />
    <path d="M-30 -150 q-50 -6 -80 22 M-30 -150 q40 -18 76 6 M-30 -150 q-14 -30 -52 -36 M-30 -150 q26 -32 56 -26" fill="none" strokeWidth={9} stroke="#241C58" strokeLinecap="round" />
    <path d="M40 -52 Q46 -96 34 -122" fill="none" strokeWidth={8} stroke="#241C58" />
    <path d="M34 -122 q-40 -4 -62 18 M34 -122 q34 -14 60 6 M34 -122 q8 -26 38 -30" fill="none" strokeWidth={8} stroke="#241C58" strokeLinecap="round" />
  </g>
);
const BuoyGhost: React.FC = () => (
  <g fill="#241C58" stroke="#3A2F7A" strokeWidth={3}>
    <path d="M-34 0 L-24 -40 L24 -40 L34 0 Z" />
    <rect x={-5} y={-120} width={10} height={82} />
    <path d="M-4 -120 L-4 -150 L34 -138 L-4 -126 Z" />
  </g>
);
const ShipGhost: React.FC = () => (
  <g fill="#241C58" stroke="#3A2F7A" strokeWidth={3}>
    <path d="M-120 -10 L120 -10 L96 14 L-100 14 Z" />
    <rect x={-60} y={-46} width={90} height={36} />
    <rect x={-20} y={-80} width={30} height={34} />
  </g>
);
const Ghost: React.FC<{t: number; at: number; xAt: number; x: number; y: number; node: React.ReactNode; id: string}> = ({t, at, xAt, x, y, node, id}) => {
  if (t < at) return null;
  cueSfx('pop', `c9-s3-g-${id}`, t < at + 0.3, x, {at, hit: 0.125, gain: 0.7});
  const rise = moveTo(t, at, 40, 0, 0.4);
  const sinkY = moveTo(t, xAt + 0.35, 0, 120, 0.5);
  const o = ease.out(clamp01((t - at) / 0.3)) * (1 - clamp01((t - xAt - 0.45) / 0.4));
  return (
    <g>
      <defs><clipPath id={`c9gh-${id}`}><rect x={x - 300} y={y - 400} width={600} height={404} /></clipPath></defs>
      <g clipPath={`url(#c9gh-${id})`} opacity={o * 0.9}><g transform={`translate(${x} ${y + rise + sinkY})`}>{node}</g></g>
      <XMark t={t} at={xAt} x={x} y={y - 60} r={42} id={`s3${id}`} o={1 - clamp01((t - xAt - 0.6) / 0.3)} />
    </g>
  );
};
export const S3: React.FC<{t: number}> = ({t}) => {
  const HZ = 404; // the plate's horizon
  const dy = moveTo(t, T.sink, 0, -560, 1.0); // the camera sinks under the surface
  const bob = Math.sin(t * 1.6) * 6;
  const dP = ease.inOut(clamp01((t - T.depth) / 0.6));
  cueSfx('whoosh', 'c9-s3-depth', t >= T.depth && t < T.depth + 0.3, 1120, {at: T.depth, hit: 0.3, gain: 0.7});
  const raftY = 800 + bob;
  const g = uid('c9s3', 'col');
  return (
    <g>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0B2F78" /><stop offset="0.5" stopColor="#061C4E" /><stop offset="1" stopColor="#020A1E" />
        </linearGradient>
        <linearGradient id={g + 'b'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0B2F78" stopOpacity={0} /><stop offset="1" stopColor="#0B2F78" stopOpacity={1} />
        </linearGradient>
      </defs>
      <g transform={`translate(0 ${dy.toFixed(1)})`}>
        {/* the deep water column under the plate */}
        <rect x={-20} y={1000} width={1960} height={700} fill={`url(#${g})`} />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${260 + i * 430 + Math.sin(t * 0.5 + i) * 40} 1060 L${400 + i * 430 + Math.sin(t * 0.5 + i) * 40} 1060 L${360 + i * 430} 1540 L${190 + i * 430} 1540 Z`} fill="#7FD4FF" opacity={0.06} />
        ))}
        <path d="M-20 1560 Q300 1530 600 1555 Q960 1585 1300 1550 Q1600 1525 1940 1555 L1940 1720 L-20 1720 Z" fill="#3A3048" stroke={OUT} strokeWidth={7} />
        {Array.from({length: 10}, (_, i) => <ellipse key={i} cx={100 + i * 190} cy={1580 + (i % 3) * 18} rx={22} ry={11} fill="#4E4462" stroke={OUT} strokeWidth={3} />)}
        {/* the sea plate on top (the surface) */}
        <foreignObject x={0} y={0} width={W} height={H}>
          <div style={{width: W, height: H, overflow: 'hidden', position: 'relative'}}>
            <Img src={staticFile(BG('point-nemo-ocean'))} style={{position: 'absolute', left: lerp(0, -48, ease.inOut(clamp01((t - T.s3) / 6))), top: lerp(0, -27, ease.inOut(clamp01((t - T.s3) / 6))), width: W * lerp(1, 1.05, ease.inOut(clamp01((t - T.s3) / 6))), height: H * lerp(1, 1.05, ease.inOut(clamp01((t - T.s3) / 6)))}} />
          </div>
        </foreignObject>
        <rect x={-20} y={880} width={1960} height={124} fill={`url(#${g}b)`} />
        {/* ghosts on the horizon, each struck */}
        <Ghost t={t} at={T.island} xAt={T.island + 0.5} x={1480} y={HZ + 6} node={<IslandGhost />} id="island" />
        <Ghost t={t} at={T.buoy} xAt={T.buoy + 0.45} x={460} y={HZ + 8} node={<BuoyGhost />} id="buoy" />
        <Ghost t={t} at={T.ship} xAt={T.ship + 0.45} x={1000} y={HZ + 4} node={<ShipGhost />} id="ship" />
        {/* the raft + the viewer */}
        <ellipse cx={960} cy={raftY + 52} rx={190} ry={26} fill="#020A1E" opacity={0.35} />
        <Glow x={960} y={raftY} rx={230} ry={90} color="#FFC928" o={0.35} id="c9s3raft" />
        <Pic src={EL('yellow-life-raft')} x={960} y={raftY} h={150} ar={arOf('yellow-life-raft')} rot={Math.sin(t * 1.2) * 2} id="c9s3raft" />
        <StoryPerson x={960} y={raftY + 8} s={0.3} t={t} id="c9s3man" role="man" rim={GOLD} pose={t < T.sink ? 'idle' : 'shock'} />
        {/* depth line + pill */}
        {dP > 0 && <Line x1={1130} y1={raftY + 40} x2={1130} y2={1548} p={dP} w={7} dash="20 14" ticks />}
        <NPill text="تقريبًا 4 كيلو" x={1400} y={1250} size={52} kind="gold" id="c9s3km" p={pp(t, T.km4)} />
      </g>
    </g>
  );
};

// ================================================================= S4 · 455.02 · «وأقرب يابسة لك من هنا؟ حوالي 2,688 كيلو»
export const S4: React.FC<{t: number}> = ({t}) => {
  const k = ease.inOut(clamp01((t - (T.rings - 0.25)) / 1.05));
  const sc = Math.exp(lerp(Math.log(1), Math.log(0.068), k));
  const C: P2 = [960, 560];
  const ix = C[0] + 2688 * nemoKm(0.068);
  const dP = ease.inOut(clamp01((t - (T.count - 0.26)) / 0.7));
  cueSfx('whoosh', 'c9-s4-line', t >= T.count - 0.26 && t < T.count, 1300, {at: T.count - 0.26, hit: 0.3, gain: 0.7});
  [0, 1, 2].forEach((i) => cueSfx('pop', `c9-s4-speck${i}`, t >= T.specks + i * 0.1 && t < T.specks + i * 0.1 + 0.3, 960, {at: T.specks + i * 0.1, hit: 0.125, gain: 0.7}));
  return (
    <g>
      <NemoPoint t={t} id="c9s4nemo" x={C[0]} y={C[1]} scale={sc} raftS={lerp(1.9, 0.9, k)} rings={{at: T.rings, dur: 1.0}} />
      {dP > 0 && <Line x1={C[0] + 90} y1={C[1]} x2={ix - 40} y2={C[1]} p={dP} w={9} ticks />}
      <CountNumber t={t} at={T.count} value="حوالي 2,688 كيلو" x={960} y={240} size={112} tone="gold" id="c9s4count" dur={T.kmGold - T.count} />
    </g>
  );
};

// ================================================================= S5 · 459.40 · «يعني أكثر من مَرّة ونُص المسافة بين الرياض والقاهرة»
const REG5 = [[6, 8], [62, 42]] as [[number, number], [number, number]];
const RIYADH: P2 = [46.68, 24.71], CAIRO: P2 = [31.24, 30.04], DAMMAM: P2 = [50.1, 26.43];
const PinDot: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={30} fill={GOLD} opacity={0.25} />
    <circle r={15} fill={GOLD} stroke={OUT} strokeWidth={5} />
    <circle r={5} fill="#FFFFFF" />
  </g>
);
export const S5: React.FC<{t: number}> = ({t}) => {
  const proj = nightProj(REG5, W, H, 0, 0);
  const R = proj(RIYADH[0], RIYADH[1]) as P2, Cc = proj(CAIRO[0], CAIRO[1]) as P2;
  const at3 = (f: number): P2 => [R[0] + (Cc[0] - R[0]) * f, R[1] + (Cc[1] - R[1]) * f];
  const E = at3(2688 / 1625), Hh = at3(1.5);
  const lp = ease.inOut(clamp01((t - T.lay) / 0.8));
  const onceO = ease.out(clamp01((t - T.once) / 0.25));
  const hb = ease.out(clamp01((t - T.half) / 0.35));
  const L = Math.hypot(Cc[0] - R[0], Cc[1] - R[1]), nx = (Cc[1] - R[1]) / L, ny = -(Cc[0] - R[0]) / L; // the up-right side
  const off = 46;
  const z = lerp(1.0, 1.06, ease.inOut(clamp01((t - T.s5) / 3.3)));
  cueSfx('whoosh', 'c9-s5-lay', t >= T.lay && t < T.lay + 0.3, R[0], {at: T.lay, hit: 0.3});
  cueSfx('sparkle', 'c9-s5-once', t >= T.once && t < T.once + 0.3, (R[0] + Cc[0]) / 2, {at: T.once, hit: 0.1, gain: 0.6});
  cueSfx('tick', 'c9-s5-half', t >= T.half && t < T.half + 0.3, Hh[0], {at: T.half, hit: 0.05});
  const B1: P2 = [Cc[0] + nx * off, Cc[1] + ny * off], B2: P2 = [Hh[0] + nx * off, Hh[1] + ny * off];
  return (
    <g>
      <rect x={0} y={0} width={W} height={H} fill="#0A0626" />
      <NightSky t={t} id="c9s5sky" stars={60} horizonY={1400} />
      <g transform={zoomT(z, 900, 450)}>
        <NightMap t={t} id="c9s5map" region={REG5} mode="neon" neon={CYAN}
          areas={[
            {countries: ALL_COUNTRIES, fill: '#140F36'},
            {countries: ['Saudi Arabia', 'Egypt'], fill: '#2C2470'},
          ]} />
        <Line x1={R[0]} y1={R[1]} x2={E[0]} y2={E[1]} p={lp} w={11} ticks />
        {onceO > 0 && <Line x1={R[0]} y1={R[1]} x2={Cc[0]} y2={Cc[1]} w={15} color="#FFFFFF" o={onceO} />}
        {hb > 0 && (
          <g opacity={hb}>
            <path d={`M${Cc[0] + nx * 14} ${Cc[1] + ny * 14} L${B1[0]} ${B1[1]} L${lerp(B1[0], B2[0], hb)} ${lerp(B1[1], B2[1], hb)}`} fill="none" stroke={OUT} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />
            <path d={`M${Cc[0] + nx * 14} ${Cc[1] + ny * 14} L${B1[0]} ${B1[1]} L${lerp(B1[0], B2[0], hb)} ${lerp(B1[1], B2[1], hb)}`} fill="none" stroke={GOLD} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
            {hb > 0.98 && <path d={`M${B2[0]} ${B2[1]} L${Hh[0] + nx * 14} ${Hh[1] + ny * 14}`} stroke={GOLD} strokeWidth={7} strokeLinecap="round" />}
          </g>
        )}
        <PinDot x={R[0]} y={R[1]} />
        <PinDot x={Cc[0]} y={Cc[1]} />
        <NPill text="الرياض" x={R[0]} y={R[1] + 78} size={48} kind="white" id="c9s5r" p={pp(t, T.riyadh)} />
        <NPill text="القاهرة" x={Cc[0] + 40} y={Cc[1] + 86} size={48} kind="white" id="c9s5c" p={pp(t, T.cairo)} />
      </g>
      <NPill text="أكثر من مَرّة ونُص" x={960} y={120} size={52} kind="gold" id="c9s5half" p={pp(t, T.half)} />
    </g>
  );
};

// ================================================================= S6 · 462.68 · «وحتى الاسم يقول لك وش المكان. نيمو باللاتيني معناها: ولا أحد»
const Scroll: React.FC<{t: number; at: number; x: number; y: number; w: number; h: number; closeAt?: number; children?: React.ReactNode}> = ({t, at, x, y, w, h, closeAt, children}) => {
  if (t < at) return null;
  cueSfx('paper', 'c9-s6-scroll', t < at + 0.3, x, {at, hit: 0.1});
  const open = ease.out(clamp01((t - at) / 0.55)) * (closeAt !== undefined ? 1 - ease.inOut(clamp01((t - closeAt) / 0.45)) : 1);
  const hw = Math.max(8, (w / 2) * open);
  const o = closeAt !== undefined ? 1 - clamp01((t - closeAt - 0.3) / 0.2) : 1;
  const g = uid('c9scr', 'p');
  return (
    <g opacity={o} {...lb('object', 'c9s6scroll')}>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6E7C1" /><stop offset="1" stopColor="#E2C58C" /></linearGradient>
        <clipPath id={g + 'c'}><rect x={x - hw} y={y - h / 2} width={hw * 2} height={h} /></clipPath>
      </defs>
      <rect x={x - hw + 6} y={y - h / 2 + 18} width={hw * 2} height={h} fill="#000" opacity={0.3} />
      <rect x={x - hw} y={y - h / 2} width={hw * 2} height={h} fill={`url(#${g})`} stroke={OUT} strokeWidth={7} />
      <rect x={x - hw + 22} y={y - h / 2 + 20} width={Math.max(0, hw * 2 - 44)} height={h - 40} fill="none" stroke="#C89B52" strokeWidth={4} opacity={0.8} />
      <g clipPath={`url(#${g}c)`}>{children}</g>
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${x + sd * hw} ${y})`}>
          <rect x={-22} y={-h / 2 - 26} width={44} height={h + 52} rx={20} fill="#D9B676" stroke={OUT} strokeWidth={7} />
          <rect x={-10} y={-h / 2 - 40} width={20} height={20} rx={6} fill="#8A5A2B" stroke={OUT} strokeWidth={5} />
          <rect x={-10} y={h / 2 + 20} width={20} height={20} rx={6} fill="#8A5A2B" stroke={OUT} strokeWidth={5} />
          <path d={`M-12 ${-h / 2 - 10} L-12 ${h / 2 + 10}`} stroke="#FFFFFF" strokeWidth={4} opacity={0.35} />
        </g>
      ))}
    </g>
  );
};
/** ink handwriting revealed right → left (Arabic) */
const InkWrite: React.FC<{t: number; at: number; text: string; x: number; y: number; size: number; out?: number; id: string}> = ({t, at, text, x, y, size, out, id}) => {
  if (t < at) return null;
  cueSfx('scribble', `c9-ink-${id}`, t < at + 0.3, x, {at, hit: 0.1, gain: 0.8});
  const k = ease.inOut(clamp01((t - at) / 0.6));
  const o = out !== undefined ? 1 - clamp01((t - out) / 0.3) : 1;
  if (o <= 0.01) return null;
  const w = size * text.length * 0.62 + 40;
  const g = uid('c9ink', id);
  return (
    <g opacity={o} {...lb('text', id)}>
      <defs><clipPath id={g}><rect x={x + w / 2 - w * k} y={y - size} width={w * k + 2} height={size * 2} /></clipPath></defs>
      <text x={x} y={y} fontSize={size} fontFamily="'Baloo Bhaijaan 2', sans-serif" fontWeight={800} textAnchor="middle" dominantBaseline="central" fill={INK} clipPath={`url(#${g})`}>{text}</text>
    </g>
  );
};
export const S6: React.FC<{t: number}> = ({t}) => {
  const pull = ease.inOut(clamp01((t - T.nobody) / 1.0));
  const sc = lerp(0.8, 0.42, pull);
  const rs = lerp(0.85, 0.5, pull);
  const gk = ease.inOut(clamp01((t - T.nobody - 0.1) / 0.5));
  const g = uid('c9s6', 'gold');
  return (
    <g>
      <NemoPoint t={t} id="c9s6nemo" x={960} y={850} scale={sc} raftS={rs} />
      <Scroll t={t} at={T.scroll} x={960} y={380} w={760} h={340}>
        <InkWrite t={t} at={T.nemo} text="نيمو" x={960} y={384} size={130} out={T.nobody} id="c9s6ink" />
      </Scroll>
      <NPill text="باللاتيني" x={960} y={612} size={46} kind="grey" id="c9s6latin" p={pp(t, T.latin)} />
      {gk > 0 && (
        <g>
          <defs><clipPath id={g}><rect x={960 + 330 - 660 * gk} y={250} width={660 * gk + 2} height={280} /></clipPath></defs>
          <g clipPath={`url(#${g})`}><GlowText text="ولا أحد" x={960} y={384} size={140} tone="gold" id="c9s6nobody" /></g>
        </g>
      )}
    </g>
  );
};

// ================================================================= S7 · 467.58 · «بس هنا يجي الشي اللي يِقْلِب كل شي»
export const S7: React.FC<{t: number}> = ({t}) => {
  const punch = moveTo(t, T.look, 1.6, 1.78, 0.5);
  const k = ease.inOut(clamp01((t - T.flip) / 0.8));
  cueSfx('whoosh', 'c9-s7-flip', t >= T.flip && t < T.flip + 0.3, 960, {at: T.flip, hit: 0.35});
  cueSfx('sparkle', 'c9-s7-light', t >= T.light && t < T.light + 0.3, 1400, {at: T.light, hit: 0.2, gain: 0.8});
  const lookO = t >= T.look ? Math.sin(Math.PI * clamp01((t - T.look) / 0.9)) : 0;
  const [lx, ly] = move(t, T.light, [1620, 250], [760, 170], 1.6);
  const lo = t >= T.light ? ease.out(clamp01((t - T.light) / 0.25)) : 0;
  return (
    <g>
      {/* the sky we flip up to (behind) */}
      <g transform={`translate(0 ${lerp(-700, 0, k).toFixed(1)})`} opacity={clamp01(k * 1.6)}>
        <NightSky t={t} id="c9s7sky" stars={110} horizonY={1500} />
        <Glow x={960} y={1080} rx={1100} ry={260} color="#3B6BD8" o={0.5} id="c9s7hz" />
      </g>
      {/* the sea seen from above, rotating away */}
      {k < 0.999 && (
        <g transform={`translate(0 ${lerp(0, 980, k).toFixed(1)}) ${zoomT(1, 960, 1080)} translate(960 1080) scale(1 ${lerp(1, 0.2, k).toFixed(4)}) translate(-960 -1080)`} opacity={1 - clamp01((k - 0.7) / 0.3)}>
          <NemoPoint t={t} id="c9s7nemo" x={960} y={560} scale={punch} raftS={punch * 1.9} />
          {lookO > 0.01 && [0, 1].map((j) => <circle key={j} cx={960} cy={548} r={30 + j * 26 + 40 * lookO} fill="none" stroke="#BFF4FF" strokeWidth={5} opacity={lookO * (1 - j * 0.4)} />)}
        </g>
      )}
      {/* the raft's yellow rim stays at the bottom edge */}
      {k > 0.01 && (
        <g transform={`translate(0 ${lerp(300, 0, k).toFixed(1)})`}>
          <ellipse cx={960} cy={1250} rx={1000} ry={260} fill="#FFC928" stroke={OUT} strokeWidth={10} />
          <ellipse cx={960} cy={1262} rx={900} ry={200} fill="#F08A24" stroke={OUT} strokeWidth={8} />
          <path d="M120 1040 Q500 990 960 990" fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.5} />
        </g>
      )}
      {/* a tiny bright light crosses the stars */}
      {lo > 0 && (
        <g opacity={lo}>
          <Glow x={lx} y={ly} rx={70} color="#DFF3FF" id="c9s7l" />
          <ISS x={lx} y={ly} s={0.12} t={t} rot={-8} />
          <Sparkle x={lx} y={ly} r={22} color="#FFFFFF" />
        </g>
      )}
    </g>
  );
};

// ================================================================= S8 · 470.28 · «محطة الفضاء الدولية تدور حول الأرض على ارتفاع تقريبًا 400 كيلو»
const EARTH = {x: 960, y: 1480, r: 620, lon: -123.4, lat: -48.9};
const ISS8: P2 = [1250, 380];
const HERO8: P2 = [1090, 390];
export const S8: React.FC<{t: number}> = ({t}) => {
  const [gx, gy] = move(t, T.s8 - 0.1, [1760, 260], HERO8, 1.1);
  const sk = ease.inOut(clamp01((t - (T.measure - 0.65)) / 0.6));
  const ix = lerp(gx, ISS8[0], sk), iy = lerp(gy, ISS8[1], sk), ih = lerp(430, 220, sk);
  const pillX = lerp(gx, ISS8[0], sk), pillY = lerp(gy + 290, 190, sk);
  cueSfx('whoosh', 'c9-s8-shrink', t >= T.measure - 0.65 && t < T.measure - 0.35, ix, {at: T.measure - 0.65, hit: 0.3, gain: 0.5});
  const dx = ISS8[0] - EARTH.x, dy = ISS8[1] - EARTH.y, D = Math.hypot(dx, dy);
  const surf: P2 = [EARTH.x + (dx / D) * (EARTH.r + 6), EARTH.y + (dy / D) * (EARTH.r + 6)];
  const top: P2 = [EARTH.x + (dx / D) * (D - 92), EARTH.y + (dy / D) * (D - 92)];
  const oP = ease.inOut(clamp01((t - T.orbit) / 1.0));
  const a0 = -160, a1 = -20, aE = lerp(a0, a1, oP);
  const arcD = `M${EARTH.x + Math.cos((a0 * Math.PI) / 180) * D} ${EARTH.y + Math.sin((a0 * Math.PI) / 180) * D} A${D} ${D} 0 0 1 ${EARTH.x + Math.cos((aE * Math.PI) / 180) * D} ${EARTH.y + Math.sin((aE * Math.PI) / 180) * D}`;
  const mP = ease.inOut(clamp01((t - T.measure) / 0.6));
  const ringQ = popAt(t, T.measure);
  cueSfx('whoosh', 'c9-s8-iss', t >= T.s8 && t < T.s8 + 0.3, 1500, {at: T.s8, hit: 0.4, gain: 0.7});
  cueSfx('whoosh', 'c9-s8-orbit', t >= T.orbit && t < T.orbit + 0.3, 960, {at: T.orbit, hit: 0.3, gain: 0.6});
  cueSfx('pop', 'c9-s8-ring', t >= T.measure && t < T.measure + 0.3, surf[0], {at: T.measure, hit: 0.125});
  return (
    <g>
      <SpaceWorld t={t} id="c9s8space" />
      <Earth t={t} x={EARTH.x} y={EARTH.y} r={EARTH.r} id="c9s8earth" lon={EARTH.lon} lat={EARTH.lat} spin={0.6} />
      {oP > 0 && (
        <g>
          <path d={arcD} fill="none" stroke={OUT} strokeWidth={9} strokeDasharray="4 22" strokeLinecap="round" opacity={0.6} />
          <path d={arcD} fill="none" stroke="#DCEBFF" strokeWidth={5} strokeDasharray="4 22" strokeLinecap="round" />
        </g>
      )}
      {ringQ.o > 0 && (
        <g transform={`translate(${surf[0]} ${surf[1]}) scale(${ringQ.s})`} opacity={ringQ.o}>
          <ellipse rx={48 + Math.sin(t * 3) * 4} ry={17} fill="#FFC928" opacity={0.3} />
          <ellipse rx={42} ry={14} fill="none" stroke={GOLD} strokeWidth={6} />
        </g>
      )}
      {mP > 0 && <Line x1={surf[0]} y1={surf[1] - 10} x2={top[0]} y2={top[1]} p={mP} w={8} ticks />}
      <Glow x={ix} y={iy} rx={ih * 1.1} ry={ih * 0.7} color="#BFE9FF" o={0.4} id="c9s8iss" />
      <HeroObject t={t} at={T.s8 - 0.1} src={EL('space-station')} x={ix} y={iy} h={ih} ar={arOf('space-station')} glow="#CFEFFF" enter="zoom" sparkles={6} id="c9s8iss" />
      <NPill text="محطة الفضاء الدولية" x={pillX} y={pillY} size={54} kind="white" id="c9s8pill" p={pp(t, T.issPill)} />
      <CountNumber t={t} at={T.n400} value="تقريبًا 400 كيلو" x={780} y={520} size={104} tone="gold" id="c9s8count" dur={T.kmGold2 - T.n400} />
    </g>
  );
};

// ================================================================= S9 · 475.10 · «يعني تقريبًا نفس المسافة بين الرياض والدمام»
const REG9 = [[34, 15], [58, 33]] as [[number, number], [number, number]];
const MAP9 = {x: 260, y: 30, w: 1640, h: 1050};
export const S9: React.FC<{t: number}> = ({t}) => {
  const proj = nightProj(REG9, MAP9.w, MAP9.h, MAP9.x, MAP9.y);
  const R = proj(RIYADH[0], RIYADH[1]) as P2, D = proj(DAMMAM[0], DAMMAM[1]) as P2;
  const M: P2 = [(R[0] + D[0]) / 2, (R[1] + D[1]) / 2];
  const len = Math.hypot(D[0] - R[0], D[1] - R[1]);
  const flatA = Math.atan2(D[1] - R[1], D[0] - R[0]);
  // the 400 line arrives standing up (from S8), lies flat between the two cities, then swings up again (→ S10)
  const lk = ease.inOut(clamp01((t - T.lay2) / 0.7));
  const sk = ease.in(clamp01((t - T.swing) / 0.5));
  const ang = lerp(lerp(-Math.PI / 2, flatA, lk), -Math.PI / 2, sk);
  const [cx, cy] = move(t, T.lay2, [1250, 520], M, 0.7);
  const L = lerp(lerp(420, len, lk), 420, sk);
  const A: P2 = [cx - (Math.cos(ang) * L) / 2, cy - (Math.sin(ang) * L) / 2], B: P2 = [cx + (Math.cos(ang) * L) / 2, cy + (Math.sin(ang) * L) / 2];
  cueSfx('whoosh', 'c9-s9-lay', t >= T.lay2 && t < T.lay2 + 0.3, M[0], {at: T.lay2, hit: 0.3, gain: 0.7});
  cueSfx('thump', 'c9-s9-r', t >= T.riyadh2 && t < T.riyadh2 + 0.3, R[0], {at: T.riyadh2, hit: 0.125, gain: 0.7});
  cueSfx('whoosh', 'c9-s9-swing', t >= T.swing && t < T.swing + 0.3, M[0], {at: T.swing, hit: 0.3, gain: 0.5});
  const z = lerp(1.0, 1.08, ease.inOut(clamp01((t - T.s9) / 2.8)));
  return (
    <g>
      <rect x={0} y={0} width={W} height={H} fill="#0A0626" />
      <NightSky t={t} id="c9s9sky" stars={60} horizonY={1400} />
      <g transform={zoomT(z, M[0], M[1])}>
        <NightMap t={t} id="c9s9map" region={REG9} x={MAP9.x} y={MAP9.y} w={MAP9.w} h={MAP9.h} mode="neon" neon={CYAN}
          areas={[
            {countries: ALL_COUNTRIES, fill: '#140F36'},
            {countries: ['Saudi Arabia'], fill: '#2C2470'},
          ]} />
        <Line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} w={11} ticks />
        {popG(t, T.riyadh2, R[0], R[1], <PinDot x={R[0]} y={R[1]} />)}
        {popG(t, T.dammam, D[0], D[1], <PinDot x={D[0]} y={D[1]} />)}
        <NPill text="الرياض" x={R[0] - 20} y={R[1] + 80} size={48} kind="white" id="c9s9r" p={pp(t, T.riyadh2)} />
        <NPill text="الدمام" x={D[0] + 10} y={D[1] - 80} size={48} kind="white" id="c9s9d" p={pp(t, T.dammam)} />
      </g>
      <NPill text="تقريبًا نفس المسافة" x={1150} y={120} size={52} kind="gold" id="c9s9same" p={pp(t, T.same)} />
    </g>
  );
};

// ================================================================= S10–S12 · the SIDE VIEW to scale (one world)
const SW = {sea: 620, rx: 1560, lx: 540, iy: 465, issH: 120}; // across 1020 px = 2688 km → up 152 px = 400 km (to scale)
const Houses: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-70 4 Q-40 -26 0 -28 Q44 -26 74 4 Z" fill="#3F9A45" stroke={OUT} strokeWidth={5} />
    {[[-32, 0], [0, -6], [30, 0]].map(([hx, hy], i) => (
      <g key={i} transform={`translate(${hx} ${hy - 22})`}>
        <rect x={-10} y={-12} width={20} height={16} fill="#F2E3C2" stroke={OUT} strokeWidth={3} />
        <path d="M-13 -11 L0 -22 L13 -11 Z" fill="#D2363A" stroke={OUT} strokeWidth={3} />
      </g>
    ))}
  </g>
);
const TinyShip: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-40 -6 L40 -6 L30 8 L-32 8 Z" fill="#E8E4DC" stroke={OUT} strokeWidth={4} />
    <rect x={-16} y={-22} width={26} height={16} fill="#D2363A" stroke={OUT} strokeWidth={3} />
  </g>
);
const Porthole: React.FC<{t: number; x: number; y: number; r: number; on: number; id: string}> = ({t, x, y, r, on, id}) => {
  const g = uid('c9port', id);
  return (
    <g>
      <defs><clipPath id={g}><circle cx={x} cy={y} r={r} /></clipPath></defs>
      <circle cx={x} cy={y} r={r * 1.9} fill="#FFE07A" opacity={0.35 * on} />
      <circle cx={x} cy={y} r={r} fill={mixH('#0A1430', '#FFE9A8', on * 0.85)} stroke={OUT} strokeWidth={r * 0.18} />
      {on > 0.05 && <g clipPath={`url(#${g})`} opacity={on}><StoryPerson x={x} y={y + r * 2.6} s={r / 105} t={t} id={`c9astro-${id}`} role="astronaut" rim={GOLD} /></g>}
      <circle cx={x} cy={y} r={r} fill="none" stroke={GOLD} strokeWidth={r * 0.12} />
    </g>
  );
};
const SideWorld: React.FC<{t: number; ph: 10 | 11 | 12}> = ({t, ph}) => {
  const g = uid('c9side', `p${ph}`);
  const raftQ = {s: 1, o: 1};
  const bob = Math.sin(t * 1.6) * 3;
  const [ix, iy] = ph === 10 ? move(t, T.iss, [2150, 300], [SW.rx, SW.iy], 1.2) : [SW.rx, SW.iy];
  const issO = ph === 10 ? (t >= T.iss ? 1 : 0) : 1;
  // across line (S10: gold dashed draw; S12: white, then dims grey)
  const aP = ph === 10 ? ease.inOut(clamp01((t - T.land) / 0.7)) : 1;
  const landO = ph === 10 ? ease.out(clamp01((t - T.land - 0.4) / 0.3)) : 1;
  const dimK = ph === 12 ? ease.inOut(clamp01((t - T.farX) / 0.4)) : 0;
  const aCol = ph === 10 ? GOLD : mixH('#FFFFFF', '#6E6F86', dimK);
  // up line (S11 races up; S12 stays, flashes on «أقرب للفضاء»)
  const uP = ph === 11 ? ease.out(clamp01((t - T.s11) / 0.35)) : ph === 12 ? 1 : 0;
  const flashU = ph === 12 && t >= T.near ? Math.exp(-(t - T.near) / 0.35) : 0;
  const youP = ph === 12 && t >= T.you ? Math.sin(Math.PI * clamp01((t - T.you) / 0.8)) : ph === 10 && t >= T.raft ? Math.sin(Math.PI * clamp01((t - T.raft) / 0.8)) : 0;
  const winOn = ph === 10 ? 0 : ph === 11 ? ease.out(clamp01((t - T.astro) / 0.3)) : 1;
  if (ph === 11) cueSfx('whoosh', 'c9-s11-up', t >= T.s11 && t < T.s11 + 0.3, SW.rx, {at: T.s11, hit: 0.2});
  if (ph === 11) cueSfx('sparkle', 'c9-s11-astro', t >= T.astro && t < T.astro + 0.3, SW.rx, {at: T.astro, hit: 0.12, gain: 0.8});
  if (ph === 10) cueSfx('whoosh', 'c9-s10-iss', t >= T.iss && t < T.iss + 0.3, 1800, {at: T.iss, hit: 0.5, gain: 0.7});
  if (ph === 10) cueSfx('whoosh', 'c9-s10-across', t >= T.land && t < T.land + 0.3, 900, {at: T.land, hit: 0.3, gain: 0.7});
  if (ph === 10) cueSfx('pop', 'c9-s10-raft', t >= T.raft && t < T.raft + 0.3, SW.rx, {at: T.raft, hit: 0.125, gain: 0.7});
  if (ph === 10) cueSfx('pop', 'c9-s10-ship', t >= T.shipX && t < T.shipX + 0.3, 1050, {at: T.shipX, hit: 0.125, gain: 0.7});
  const wave = (yy: number, amp: number, ph0: number) => {
    let d = `M-600 ${yy}`;
    for (let k = -600; k <= 2600; k += 80) d += ` Q${k + 40} ${yy + Math.sin(t * 1.5 + k * 0.02 + ph0) * amp - amp} ${k + 80} ${yy}`;
    return d;
  };
  const wins = [0.3, 0.55, 0.8].map((s) => issWin(s)).map(([wx, wy]) => [ix + wx * SW.issH * arOf('space-station'), iy + wy * SW.issH] as P2);
  return (
    <g>
      <defs>
        <linearGradient id={g + 'sky'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#070524" /><stop offset="0.7" stopColor="#1B1458" /><stop offset="1" stopColor="#3A2C8A" />
        </linearGradient>
        <linearGradient id={g + 'sea'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1458B8" /><stop offset="0.4" stopColor="#0B3A86" /><stop offset="1" stopColor="#041638" />
        </linearGradient>
      </defs>
      <rect x={-700} y={-800} width={3400} height={SW.sea + 800} fill={`url(#${g}sky)`} />
      {Array.from({length: 90}, (_, i) => {
        const sx = -400 + rand(i * 3 + 1) * 2800, sy = -600 + rand(i * 5 + 2) * (SW.sea + 520);
        const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + i));
        return <circle key={i} cx={sx} cy={sy} r={1 + rand(i * 7) * 2.4} fill="#FFFFFF" opacity={0.25 + 0.5 * tw} />;
      })}
      <Glow x={960} y={SW.sea} rx={1500} ry={120} color="#6A8BFF" o={0.35} id={`c9side${ph}hz`} />
      <rect x={-700} y={SW.sea} width={3400} height={1200} fill={`url(#${g}sea)`} />
      <path d={wave(SW.sea + 2, 6, 0)} fill="none" stroke="#9FD8F5" strokeWidth={5} opacity={0.8} />
      <path d={wave(SW.sea + 60, 4, 1.7)} fill="none" stroke="#6FB6F0" strokeWidth={4} opacity={0.4} />
      <path d={wave(SW.sea + 150, 4, 3.1)} fill="none" stroke="#6FB6F0" strokeWidth={4} opacity={0.25} />
      {/* the far land + houses */}
      {landO > 0 && <g opacity={landO}><Houses x={SW.lx} y={SW.sea + 2} /></g>}
      {/* across line */}
      {aP > 0 && <Line x1={SW.rx - 120} y1={SW.sea - 6} x2={SW.lx + 80} y2={SW.sea - 6} p={aP} w={ph === 12 ? 9 : 7} dash={ph === 10 ? '22 14' : undefined} color={aCol} ticks={ph === 12} />}
      {ph === 10 && t >= T.shipX && popG(t, T.shipX, 1050, SW.sea - 14, <TinyShip x={1050} y={SW.sea - 14} />)}
      {ph === 10 && <XMark t={t} at={T.land + 0.6} x={SW.lx} y={SW.sea - 96} r={40} id="s10land" />}
      {ph === 10 && <XMark t={t} at={T.shipX + 0.3} x={1050} y={SW.sea - 90} r={40} id="s10ship" />}
      {ph === 12 && <XMark t={t} at={T.farX} x={SW.lx} y={SW.sea - 96} r={40} id="s12land" />}
      {/* up line */}
      {uP > 0 && (
        <g>
          {flashU > 0.02 && <line x1={SW.rx} y1={SW.sea - 40} x2={SW.rx} y2={SW.iy + 52} stroke="#FFF3C4" strokeWidth={26} strokeLinecap="round" opacity={0.6 * flashU} />}
          <Line x1={SW.rx} y1={SW.sea - 40} x2={SW.rx} y2={SW.iy + 52} p={uP} w={9} ticks={ph === 12} />
        </g>
      )}
      {/* the raft + the viewer + the gold ring */}
      {raftQ.o > 0 && (
        <g transform={`translate(${SW.rx} ${SW.sea + bob}) scale(${raftQ.s})`} opacity={raftQ.o}>
          <ellipse cx={0} cy={4} rx={120 + 26 * youP} ry={30 + 8 * youP} fill="#FFC928" opacity={0.25 + 0.3 * youP} />
          <ellipse cx={0} cy={4} rx={112 + 26 * youP} ry={26 + 8 * youP} fill="none" stroke="#FFD75A" strokeWidth={5} />
          <StoryPerson x={0} y={-12} s={0.22} t={t} id="c9sideman" role="man" rim={GOLD} pose={ph === 10 && t >= T.iss + 0.6 ? 'up' : 'idle'} />
          <Pic src={EL('yellow-life-raft')} x={0} y={2} h={64} ar={arOf('yellow-life-raft')} id={`c9side${ph}raft`} />
        </g>
      )}
      {/* the space station overhead */}
      {issO > 0 && (
        <g>
          <Glow x={ix} y={iy} rx={150} ry={100} color="#BFE9FF" o={0.3} id={`c9side${ph}iss`} />
          <Pic src={EL('space-station')} x={ix} y={iy} h={SW.issH} ar={arOf('space-station')} glow="#CFEFFF" id={`c9side${ph}iss`} />
          {winOn > 0 && wins.map(([wx, wy], i) => <Porthole key={i} t={t} x={wx} y={wy} r={9.5} on={clamp01(winOn * 3 - i)} id={`p${ph}${i}`} />)}
        </g>
      )}
    </g>
  );
};
const TAB = {x: 720, y: 260, w: 700, h: 300};
const Tablet: React.FC<{t: number; fly?: boolean}> = ({t, fly}) => (
  <RuleTablet t={t} id="c9-rule" x={TAB.x} y={TAB.y} w={TAB.w} h={TAB.h} text={'أقرب ناس لك\nعلى الأرض'} truth="فوق راسك" textSize={74}
    at={T.tablet} crackAt={T.crack} flipAt={T.flip2} stone="violet" seed={3}
    flyTo={fly ? {x: 1690, y: 290, at: T.s12 + 0.25, s: 0.27, dur: 0.75} : undefined} />
);
export const S10: React.FC<{t: number}> = ({t}) => {
  // starts CLOSE on the raft (the viewer alone at sea), pulls back wide as the station arrives
  const k = ease.inOut(clamp01((t - (T.iss - 0.3)) / 1.1));
  const sx = lerp(1060, 960, k), sy = lerp(640, 540, k), cx = lerp(SW.rx, 960, k), cy = lerp(SW.sea - 40, 540, k), z = lerp(2.4, 1, k);
  const pill: P2 = [sx + z * (SW.rx - cx), sy + z * (SW.sea - cy) + lerp(150, 96, k)];
  return (
    <g>
      <g transform={camT(sx, sy, cx, cy, z)}><SideWorld t={t} ph={10} /></g>
      <NPill text="نقطة نيمو" x={pill[0]} y={pill[1]} size={52} kind="gold" id="c9s10nemo" p={pp(t, T.nemoPill)} />
      <Tablet t={t} />
    </g>
  );
};
const CAM11 = {sx: 1290, sy: 560, z: 3.5};
export const S11: React.FC<{t: number}> = ({t}) => {
  const k = ease.inOut(clamp01((t - (T.s11 + 0.08)) / 0.55));
  const tr = camT(lerp(960, CAM11.sx, k), lerp(540, CAM11.sy, k), lerp(960, SW.rx, k), lerp(540, SW.iy, k), lerp(1, CAM11.z, k));
  return (
    <g>
      <g transform={tr}><SideWorld t={t} ph={11} /></g>
      <Tablet t={t} />
      <Flash t={t} at={T.crack} strength={0.4} />
      <RevealRing t={t} at={T.flip2} x={CAM11.sx} y={CAM11.sy} r={330} tail />
    </g>
  );
};
export const S12: React.FC<{t: number}> = ({t}) => {
  const k = ease.inOut(clamp01((t - T.s12) / 0.75));
  const tr = camT(lerp(CAM11.sx, 960, k), lerp(CAM11.sy, 540, k), lerp(SW.rx, 900, k), lerp(SW.iy, 540, k), lerp(CAM11.z, 1.1, k));
  const pO = t >= T.s12 + 0.5 ? 1 : 0;
  return (
    <g>
      <g transform={tr}>
        <SideWorld t={t} ph={12} />
        {pO > 0 && <NPill text="تقريبًا 400 كيلو" x={SW.rx - 230} y={(SW.sea + SW.iy) / 2 + 6} size={48} kind="gold" id="c9s12up" p={pp(t, T.s12 + 0.5)} />}
        {pO > 0 && <NPill text="حوالي 2,688 كيلو" x={1050} y={SW.sea + 74} size={48} kind={t >= T.farX ? 'grey' : 'white'} id="c9s12across" p={pp(t, T.s12 + 0.7)} />}
        <XMark t={t} at={T.near} x={SW.rx + 64} y={SW.iy + 96} r={34} kind="check" id="s12up" />
      </g>
      <Tablet t={t} fly />
    </g>
  );
};

// ================================================================= S13 · 493.95 · mission control: «مقبرة للمركبات الفضائية»
const SCR = {x: 310, y: 70, w: 1300, h: 560};
const REG13 = [[-180, -70], [180, 75]] as [[number, number], [number, number]];
export const S13: React.FC<{t: number}> = ({t}) => {
  const proj = nightProj(REG13, SCR.w, SCR.h, SCR.x, SCR.y);
  const N = proj(GLOBE.mystery.lon, GLOBE.mystery.lat) as P2;
  const g = uid('c9s13', 'room');
  const rq = t >= T.reticle ? pressIn((t - T.reticle) / 0.25) : {s: 0, o: 0};
  const qq = popAt(t, T.qC);
  const qO = 1 - clamp01((t - T.grave) / 0.2);
  cueSfx('blip', 'c9-s13-b1', t >= T.reticle && t < T.reticle + 0.3, N[0], {at: T.reticle, hit: 0.05});
  cueSfx('blip', 'c9-s13-b2', t >= T.reticle + 0.24 && t < T.reticle + 0.54, N[0], {at: T.reticle + 0.24, hit: 0.05});
  cueSfx('tick', 'c9-s13-rings', t >= T.ringsC && t < T.ringsC + 0.3, N[0], {at: T.ringsC, hit: 0.02});
  cueSfx('blip', 'c9-s13-scan', t >= T.scan && t < T.scan + 0.3, N[0], {at: T.scan, hit: 0.05});
  const scQ = t >= T.scan ? pressIn((t - T.scan) / 0.2) : {s: 0, o: 0};
  cueSfx('pop', 'c9-s13-q', t >= T.qC && t < T.qC + 0.3, N[0], {at: T.qC, hit: 0.125});
  const z = lerp(1.0, 1.07, ease.inOut(clamp01((t - T.s13) / 7)));
  const ENG = [{x: 470, pose: 'think' as const}, {x: 960, pose: 'point' as const}, {x: 1450, pose: 'think' as const}];
  return (
    <g>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B0A2E" /><stop offset="1" stopColor="#17104A" /></linearGradient>
        <clipPath id={g + 'scr'}><rect x={SCR.x} y={SCR.y} width={SCR.w} height={SCR.h} rx={18} /></clipPath>
      </defs>
      <g transform={zoomT(z, 960, 420)}>
        <rect x={-40} y={-40} width={2000} height={1160} fill={`url(#${g})`} />
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-40 + i * 340} y={-40} width={6} height={1160} fill="#1E1858" opacity={0.6} />)}
        <Glow x={960} y={360} rx={900} ry={420} color="#2E5BD8" o={0.35} id="c9s13scr" />
        {/* the wall screen */}
        <rect x={SCR.x - 14} y={SCR.y - 14} width={SCR.w + 28} height={SCR.h + 28} rx={26} fill="#05030F" stroke={GOLD} strokeWidth={8} />
        <g clipPath={`url(#${g}scr)`}>
          <rect x={SCR.x} y={SCR.y} width={SCR.w} height={SCR.h} fill="#06122E" />
          {Array.from({length: 12}, (_, i) => <line key={i} x1={SCR.x + i * 120} y1={SCR.y} x2={SCR.x + i * 120} y2={SCR.y + SCR.h} stroke="#123064" strokeWidth={2} />)}
          {Array.from({length: 6}, (_, i) => <line key={i} x1={SCR.x} y1={SCR.y + i * 100} x2={SCR.x + SCR.w} y2={SCR.y + i * 100} stroke="#123064" strokeWidth={2} />)}
          <NightMap t={t} id="c9s13map" region={REG13} x={SCR.x} y={SCR.y} w={SCR.w} h={SCR.h} mode="neon" neon={CYAN} min={3} areas={[{countries: ALL_COUNTRIES, fill: '#122248'}]} />
          {t >= T.ringsC && [0, 1, 2].map((i) => {
            const ph = ((t - T.ringsC) * 0.8 + i / 3) % 1;
            return <circle key={i} cx={N[0]} cy={N[1]} r={14 + ph * 150} fill="none" stroke={GOLD} strokeWidth={5} opacity={(1 - ph) * 0.9} />;
          })}
          <circle cx={N[0]} cy={N[1]} r={12} fill={GOLD} stroke={OUT} strokeWidth={4} />
          {/* scan line */}
          <rect x={SCR.x} y={SCR.y + ((t * 160) % SCR.h)} width={SCR.w} height={6} fill="#57D9FA" opacity={0.12} />
        </g>
        {scQ.o > 0 && (
          <g transform={`translate(${N[0]} ${N[1]}) scale(${scQ.s})`} opacity={scQ.o * (1 - clamp01((t - T.reticle) / 0.2))}>
            {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy], i) => (
              <path key={i} d={`M${sx * 96} ${sy * 60} L${sx * 96} ${sy * 96} L${sx * 60} ${sy * 96}`} fill="none" stroke={CYAN} strokeWidth={7} strokeLinecap="round" />
            ))}
          </g>
        )}
        {rq.o > 0 && (
          <g transform={`translate(${N[0]} ${N[1]}) scale(${rq.s}) rotate(${(1 - clamp01((t - T.reticle) / 0.4)) * 90})`} opacity={rq.o}>
            <circle r={58} fill="none" stroke="#FF4B5C" strokeWidth={7} />
            <circle r={30} fill="none" stroke="#FF4B5C" strokeWidth={4} strokeDasharray="10 8" />
            {[0, 90, 180, 270].map((a) => <line key={a} x1={0} y1={-46} x2={0} y2={-82} stroke="#FF4B5C" strokeWidth={7} strokeLinecap="round" transform={`rotate(${a})`} />)}
          </g>
        )}
        {qq.o > 0 && qO > 0 && <g transform={zoomT(qq.s, N[0] + 150, N[1] - 90)} opacity={qq.o * qO}><GlowText text="؟" x={N[0] + 150} y={N[1] - 90} size={140} tone="gold" id="c9s13q" /></g>}
        <NPill text="مقبرة للمركبات الفضائية" x={860} y={430} size={52} kind="gold" id="c9s13grave" p={pp(t, T.grave)} />
        {/* engineers at the desks (from behind) */}
        {ENG.map((e, i) => (
          <StoryPerson key={i} x={e.x} y={1010} s={0.8} t={t} id={`c9eng${i}`} role="engineer" hat="none" outfit="shirt" rim={CYAN}
            pose={t >= T.eng + i * 0.12 ? e.pose : 'idle'} flip={i === 2} />
        ))}
        {/* the desk row with small glowing monitors */}
        <path d="M-40 930 L1960 930 L1960 1120 L-40 1120 Z" fill="#1A1440" stroke={OUT} strokeWidth={8} />
        <rect x={-40} y={930} width={2000} height={14} fill="#2E2670" />
        {[215, 715, 1205, 1705].map((mx, i) => (
          <g key={i}>
            <rect x={mx - 90} y={850} width={180} height={88} rx={10} fill="#05030F" stroke={OUT} strokeWidth={6} />
            <rect x={mx - 78} y={860} width={156} height={66} rx={6} fill="#0E3A66" />
            {[0, 1, 2].map((j) => <rect key={j} x={mx - 64} y={870 + j * 18} width={60 + ((j * 37 + i * 23 + Math.floor(t * 3)) % 70)} height={7} rx={3} fill={j === 1 ? GOLD : CYAN} opacity={0.8} />)}
          </g>
        ))}
      </g>
    </g>
  );
};

// ================================================================= S14 · 501.06 · «الأقمار الصناعية والمركبات اللي خلص عُمْرها، ينزّلونها هنا عشان ما تطيح على أحد»
const RING14: P2 = [960, 560];
const EmptyRing: React.FC<{t: number; x: number; y: number; r: number; o?: number}> = ({t, x, y, r, o = 1}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r * 1.1} fill="#FFC928" opacity={0.12} />
    <circle cx={x} cy={y} r={r + Math.sin(t * 2) * 4} fill="none" stroke="#FFD75A" strokeWidth={7} />
    <circle cx={x} cy={y} r={r * 0.55} fill="none" stroke="#FFD75A" strokeWidth={3} strokeDasharray="10 12" opacity={0.6} />
  </g>
);
export const S14: React.FC<{t: number}> = ({t}) => {
  const fk = ease.in(clamp01((t - T.fall) / (T.splash - T.fall)));
  const ocean = ease.inOut(clamp01((t - (T.fall + 0.35)) / 0.45));
  const offK = clamp01((t - T.off) / 0.45);
  const blink = t >= T.off && t < T.off + 0.35 ? (Math.sin((t - T.off) * 60) > 0 ? 1 : 0.4) : 1;
  const filt = `grayscale(${(offK * 0.85).toFixed(3)}) brightness(${(lerp(1, 0.62, offK) * blink).toFixed(3)})`;
  const items = [
    {src: 'old-satellite', at: T.s14, x: 820, y: 290, h: 220, tx: RING14[0] - 40, ty: RING14[1] - 10},
    {src: 'cargo-spacecraft', at: T.cargo, x: 1420, y: 420, h: 180, tx: RING14[0] + 50, ty: RING14[1] + 25},
  ];
  const earthZ = lerp(1, 3.2, ease.in(clamp01((t - T.fall) / 0.75)));
  cueSfx('pop', 'c9-s14-sat', t >= T.s14 && t < T.s14 + 0.3, 820, {at: T.s14, hit: 0.125});
  cueSfx('pop', 'c9-s14-cargo', t >= T.cargo && t < T.cargo + 0.3, 1420, {at: T.cargo, hit: 0.125});
  cueSfx('whoosh', 'c9-s14-fall', t >= T.fall && t < T.fall + 0.3, 960, {at: T.fall, hit: 0.6});
  return (
    <g>
      {ocean < 1 && (
        <g>
          <SpaceWorld t={t} id="c9s14space" />
          <g transform={zoomT(earthZ, 960, 880)}>
            <Earth t={t} x={EARTH.x} y={EARTH.y} r={EARTH.r} id="c9s14earth" lon={EARTH.lon} lat={EARTH.lat} spin={0.6} />
          </g>
        </g>
      )}
      {ocean > 0 && (
        <g opacity={ocean}>
          <NemoPoint t={t} id="c9s14nemo" x={RING14[0]} y={RING14[1]} scale={0.7} at={99999} />
          <EmptyRing t={t} x={RING14[0]} y={RING14[1]} r={lerp(240, 130, ease.out(ocean))} />
        </g>
      )}
      {items.map((it, i) => {
        if (t < it.at) return null;
        const q = popAt(t, it.at);
        if (t >= T.splash + 0.05) return null;
        const fy = Math.sin(t * 1.1 + i) * 8;
        const px = lerp(it.x, it.tx, fk), py = lerp(it.y + fy, it.ty, fk);
        const dir = (Math.atan2(it.ty - it.y, it.tx - it.x) * 180) / Math.PI;
        const s = q.s * lerp(1, 0.28, fk);
        return (
          <g key={i}>
            <ReentryFlame x={px} y={py} dir={dir} k={clamp01(fk * 2.2) * (t >= T.fall ? 1 : 0)} len={300 * lerp(1, 0.5, fk)} />
            <Pic src={EL(it.src)} x={px} y={py} h={it.h} ar={arOf(it.src)} s={s} o={q.o * (1 - ocean)} rot={lerp(0, 40, fk)} filter={filt} glow={offK < 0.5 ? '#CFEFFF' : undefined} id={`c9s14${i}`} />
          </g>
        );
      })}
      {(() => {
        // the hero of the fall: a burning spacecraft streaks down into the ring
        const a0 = T.fall + 0.3, e = clamp01((t - a0) / (T.splash - a0));
        if (t < a0 || t >= T.splash + 0.1) return null;
        const k = ease.in(e);
        const fx = lerp(1720, RING14[0], k), fy = lerp(-170, RING14[1], k);
        const d = (Math.atan2(RING14[1] + 170, RING14[0] - 1720) * 180) / Math.PI;
        const o = 1 - clamp01((t - T.splash) / 0.1);
        return (
          <g opacity={o}>
            <ReentryFlame x={fx} y={fy} dir={d} k={0.4 + 0.6 * k} len={460} />
            <Glow x={fx} y={fy} rx={240} ry={200} color="#FF9A3C" o={0.5} id="c9s14fall" />
            <Pic src={EL('falling-spacecraft')} x={fx} y={fy} h={lerp(300, 220, k)} ar={arOf('falling-spacecraft')} glow="#FFB347" id="c9s14fallcraft" />
          </g>
        );
      })()}
      {t >= T.splash && <g opacity={0.45 * ease.out(clamp01((t - T.splash) / 0.3))}><Rays t={t} id="c9s14rays" x={RING14[0]} y={RING14[1]} tone="gold" n={16} spin={5} /></g>}
      {t >= T.splash && <EmptyRing t={t} x={RING14[0]} y={RING14[1]} r={130} />}
      <Splash t={t} at={T.splash} x={RING14[0]} y={RING14[1]} s={1.3} steam />
      <Splash t={t} at={T.splash + 0.12} x={RING14[0] + 50} y={RING14[1] + 25} s={0.6} />
      <MarkPill t={t} at={T.safe} text="ما تطيح على أحد" x={960} y={870} mark="check" size={60} id="c9s14safe" />
    </g>
  );
};

// ================================================================= S15 · 506.58 · the SEABED: «ومن السبعينات لين اليوم، فيه مئات المركبات»
type PK = [number, number, number, number];
const plateCam = (t: number, keys: PK[]) => {
  let i = 0;
  while (i < keys.length - 2 && t >= keys[i + 1][0]) i++;
  const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)];
  const k = ease.inOut(clamp01((t - a[0]) / Math.max(0.01, b[0] - a[0])));
  const s = lerp(a[3], b[3], k), fx = lerp(a[1], b[1], k), fy = lerp(a[2], b[2], k);
  const w = W * s, h = H * s;
  const left = Math.min(0, Math.max(W - w, W / 2 - fx * w)), top = Math.min(0, Math.max(H - h, H / 2 - fy * h));
  return {left, top, w, h, s, pt: (u: number, v: number): P2 => [left + u * w, top + v * h]};
};
const Plate: React.FC<{t: number; keys: PK[]; src: string; filter?: string; id: string}> = ({t, keys, src, filter, id}) => {
  const c = plateCam(t, keys);
  const g = uid('c09pl', id);
  return (
    <g>
      <defs>
        <radialGradient id={g} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#05010F" stopOpacity="0.6" />
        </radialGradient>
      </defs>
      <foreignObject x={0} y={0} width={W} height={H}>
        <div style={{width: W, height: H, overflow: 'hidden', position: 'relative'}}>
          <Img src={staticFile(src)} style={{position: 'absolute', left: c.left, top: c.top, width: c.w, height: c.h, filter}} />
        </div>
      </foreignObject>
      <rect x={0} y={0} width={W} height={H} fill={`url(#${g})`} />
    </g>
  );
};
const WRECK_SRC = ['old-satellite', 'cargo-spacecraft', 'falling-spacecraft'];
/** ~24 wrecks on the seabed: plate-relative landing spots (u, v), size, rotation — seeded */
const WRECKS = Array.from({length: 24}, (_, i) => {
  const col = i % 8, row = Math.floor(i / 8);
  return {
    u: 0.08 + col * 0.12 + (rand(i * 13 + 2) - 0.5) * 0.07,
    v: 0.62 + row * 0.12 + (rand(i * 7 + 5) - 0.5) * 0.05,
    h: 60 + rand(i * 3 + 1) * 50 + row * 12,
    rot: (rand(i * 17 + 3) - 0.5) * 70,
    src: WRECK_SRC[i % 3],
    at: T.wrecks + ((i * 5) % 24) * 0.09,
  };
});
const WRECK_F = 'grayscale(0.55) brightness(0.72) sepia(0.15) hue-rotate(170deg)';
const Wrecks: React.FC<{t: number; c: ReturnType<typeof plateCam>; settled?: boolean}> = ({t, c, settled}) => (
  <g>
    {WRECKS.map((w, i) => {
      const [lx, ly] = c.pt(w.u, w.v);
      const k = settled ? 1 : ease.out(clamp01((t - w.at) / 1.1));
      if (k <= 0) return null;
      if (!settled && i % 6 === 0) cueSfx('thump', `c9-wreck-${i}`, t >= w.at + 1.0 && t < w.at + 1.3, lx, {at: w.at + 1.0, hit: 0.1, gain: 0.5});
      const y = lerp(-140, ly, k);
      const sway = settled ? 0 : Math.sin(t * 2 + i) * 14 * (1 - k);
      const puff = settled ? 0 : clamp01((t - w.at - 1.0) / 0.8);
      return (
        <g key={i}>
          {puff > 0 && puff < 1 && <ellipse cx={lx} cy={ly + w.h * 0.3} rx={w.h * (0.5 + puff)} ry={w.h * 0.25 * (0.5 + puff)} fill="#9FB4D8" opacity={0.35 * (1 - puff)} />}
          <ellipse cx={lx} cy={ly + w.h * 0.36} rx={w.h * 0.7 * k} ry={w.h * 0.12} fill="#020A1E" opacity={0.35 * k} />
          <Pic src={EL(w.src)} x={lx + sway} y={y} h={w.h * c.s} ar={arOf(w.src)} rot={w.rot * k} filter={WRECK_F} id={`c9wr${i}`} />
        </g>
      );
    })}
  </g>
);
const K15: PK[] = [[T.s15, 0.5, 0.15, 1.15], [T.settle, 0.5, 0.5, 1.02], [T.settle + 1, 0.5, 0.5, 1.02]];
export const S15: React.FC<{t: number}> = ({t}) => {
  const c = plateCam(t, K15);
  const raysO = 1 - ease.inOut(clamp01((t - T.settle) / 0.6)) * 0.7;
  const tO = 1 - clamp01((t - (T.hundreds - 0.3)) / 0.25);
  const aP = ease.inOut(clamp01((t - T.today) / 0.45));
  return (
    <g>
      <Plate t={t} keys={K15} src={BG('spacecraft-seabed')} id="c9s15" />
      <g opacity={raysO}><PlateFx t={t} kind="rays" density={0.9} seed={31} /></g>
      <Wrecks t={t} c={c} />
      <PlateFx t={t} kind="dust" density={1.3} seed={32} color="#CFE6FF" />
      {tO > 0 && (
        <g opacity={tO}>
          <NPill text="من السبعينات" x={1480} y={130} size={48} kind="white" id="c9s15from" p={pp(t, T.seventies)} />
          {aP > 0 && <Line x1={1290} y1={130} x2={1150} y2={130} p={aP} w={8} />}
          {aP > 0.95 && <path d="M1150 130 L1176 110 L1176 150 Z" fill={GOLD} stroke={OUT} strokeWidth={4} />}
          <NPill text="لين اليوم" x={1000} y={130} size={48} kind="gold" id="c9s15today" p={pp(t, T.today + 0.15)} />
        </g>
      )}
      <NPill text="مئات المركبات" x={960} y={130} size={52} kind="gold" id="c9s15hundreds" p={pp(t, T.hundreds)} />
    </g>
  );
};

// ================================================================= S16 · 511.90 · «وآخر واحد في القائمة؟ محطة الفضاء الدولية نفسها»
const ISS16 = {x: 1150, y: 420, h: 380};
const ISSWIN = [0.18, 0.32, 0.46, 0.6, 0.74, 0.88];
export const S16: React.FC<{t: number}> = ({t}) => {
  const rise = moveTo(t, T.s16, 0, 1300, 0.65);
  const silQ = popAt(t, T.sil);
  const lit = ease.out(clamp01((t - T.lit) / 0.35));
  const fl = Math.sin(t * 1.2) * 8;
  const qO = 1 - clamp01((t - T.lit) / 0.25);
  cueSfx('whoosh', 'c9-s16-rise', t >= T.s16 && t < T.s16 + 0.3, 960, {at: T.s16, hit: 0.3});
  const w = ISS16.h * arOf('space-station');
  return (
    <g>
      <SpaceWorld t={t} id="c9s16space" />
      <Earth t={t} x={EARTH.x} y={EARTH.y + 120} r={EARTH.r} id="c9s16earth" lon={EARTH.lon} lat={EARTH.lat} spin={0.6} />
      {silQ.o > 0 && (
        <g transform={zoomT(silQ.s, ISS16.x, ISS16.y)} opacity={silQ.o}>
          <Glow x={ISS16.x} y={ISS16.y + fl} rx={420} ry={260} color={lit > 0.5 ? '#BFE9FF' : '#9B5CFF'} o={0.45} id="c9s16g" />
          <Pic src={EL('space-station')} x={ISS16.x} y={ISS16.y + fl} h={ISS16.h} ar={arOf('space-station')} filter={`brightness(${lit.toFixed(3)})`} glow={lit > 0.5 ? '#CFEFFF' : '#9B5CFF'} id="c9s16iss" />
          {lit > 0.3 && ISSWIN.map((s, i) => {
            const [wx, wy] = issWin(s);
            return <circle key={i} cx={ISS16.x + wx * w} cy={ISS16.y + fl + wy * ISS16.h} r={7} fill="#FFF3C4" opacity={lit} />;
          })}
        </g>
      )}
      {qO > 0 && popG(t, T.sil + 0.1, 1560, 300, <g opacity={qO}><GlowText text="؟" x={1560} y={300} size={150} tone="gold" id="c9s16q" /></g>)}
      <RevealRing t={t} at={T.lit} x={ISS16.x} y={ISS16.y} r={330} />
      <NPill text="محطة الفضاء الدولية" x={ISS16.x} y={700} size={48} kind="white" id="c9s16pill" p={pp(t, T.lit + 0.1)} />
      <NPill text="نفسها" x={ISS16.x} y={150} size={56} kind="red" id="c9s16self" p={pp(t, T.itself)} />
      {/* rising up through the water into space */}
      {rise < 1290 && (
        <g transform={`translate(0 ${rise.toFixed(1)})`}>
          <rect x={-20} y={-20} width={1960} height={1140} fill="#0A2C6E" />
          <rect x={-20} y={-20} width={1960} height={300} fill="#1458B8" opacity={0.6} />
          {Array.from({length: 26}, (_, i) => <ellipse key={i} cx={rand(i * 3 + 4) * 1920} cy={1100 - ((rand(i * 7) * 1100 + (t - T.s16) * 2400) % 1300)} rx={6 + rand(i) * 10} ry={14 + rand(i) * 20} fill="#BFE9FF" opacity={0.5} />)}
          <path d={`M-20 -20 Q480 30 960 -10 Q1440 -50 1940 -20`} fill="none" stroke="#9FD8F5" strokeWidth={10} />
        </g>
      )}
    </g>
  );
};

// ================================================================= S17 · 515.58 · ★ «لما يخلص عُمْرها، الخطة إنها تنزل هنا… في نقطة نيمو»
const RING_E: P2 = [1000, 905]; // the Nemo spot on the planet's limb
const RING_O: P2 = [960, 600]; // the ring's centre on the ocean (after the dive)
const P0: P2 = [ISS16.x, ISS16.y], PC: P2 = [1300, 700];
const bez = (a: P2, c: P2, b: P2, u: number): P2 => [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]];
export const S17: React.FC<{t: number}> = ({t}) => {
  const dk = ease.inOut(clamp01((t - T.dive) / 0.5)); // the camera dives
  const oc = ease.inOut(clamp01((t - T.ocean) / 0.3)); // dissolve into the ocean
  const ringNow: P2 = [lerp(RING_E[0], RING_O[0], dk), lerp(RING_E[1], RING_O[1], dk)];
  const ez = 1 + 7 * ease.in(dk);
  // power down: windows go out one by one, the hull dims
  const pk = clamp01((t - T.powerOff) / 0.65);
  const hullF = `grayscale(${(pk * 0.7).toFixed(3)}) brightness(${lerp(1, 0.6, pk).toFixed(3)})`;
  // the fall along the plan arc
  const u = ease.in(clamp01((t - T.drop) / (T.plunge - T.drop)));
  const pos = t < T.drop ? ([P0[0], P0[1] + Math.sin(t * 1.2) * 8] as P2) : bez(P0, PC, ringNow, u);
  const pPrev = bez(P0, PC, ringNow, Math.max(0, u - 0.05));
  const dir = u > 0.001 ? (Math.atan2(pos[1] - pPrev[1], pos[0] - pPrev[0]) * 180) / Math.PI : 80;
  const h = lerp(ISS16.h, 200, ease.in(u));
  const tilt = moveTo(t, T.drop, 0, 38, 0.5);
  const flameK = clamp01((t - T.drop) / 0.5);
  const planP = ease.inOut(clamp01((t - T.plan) / 0.6)) * (1 - clamp01((t - T.dive) / 0.3));
  const issO = t < T.plunge ? 1 : 1 - clamp01((t - T.plunge) / 0.12);
  const w = h * arOf('space-station');
  // the dashed plan arc (drawn on)
  const arcPts = Array.from({length: 33}, (_, i) => bez(P0, PC, RING_E, (i / 32) * planP));
  const arcD = 'M' + arcPts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L');
  const ringQ = popAt(t, T.plan + 0.45);
  cueSfx('whoosh', 'c9-s17-plan', t >= T.plan && t < T.plan + 0.3, 1200, {at: T.plan, hit: 0.3, gain: 0.7});
  cueSfx('pop', 'c9-s17-ring', t >= T.plan + 0.45 && t < T.plan + 0.75, RING_E[0], {at: T.plan + 0.45, hit: 0.125});
  ISSWIN.forEach((_, i) => cueSfx('tick', `c9-s17-win${i}`, t >= T.powerOff + i * 0.1 && t < T.powerOff + i * 0.1 + 0.2, ISS16.x, {at: T.powerOff + i * 0.1, hit: 0.02, gain: 0.5}));
  return (
    <g>
      {oc < 1 && (
        <g>
          <SpaceWorld t={t} id="c9s17space" />
          <g transform={camT(ringNow[0], ringNow[1], RING_E[0], RING_E[1], ez)}>
            <Earth t={t} x={EARTH.x} y={EARTH.y + 120} r={EARTH.r} id="c9s17earth" lon={EARTH.lon} lat={EARTH.lat} spin={0.6} />
            {ringQ.o > 0 && (
              <g transform={`translate(${RING_E[0]} ${RING_E[1] - 120 + 120}) scale(${ringQ.s})`} opacity={ringQ.o}>
                <ellipse rx={56 + Math.sin(t * 3) * 4} ry={20} fill="#FFC928" opacity={0.3} />
                <ellipse rx={48} ry={16} fill="none" stroke={GOLD} strokeWidth={6} />
              </g>
            )}
          </g>
          {planP > 0.01 && (
            <g>
              <path d={arcD} fill="none" stroke={OUT} strokeWidth={13} strokeDasharray="26 18" strokeLinecap="round" />
              <path d={arcD} fill="none" stroke={GOLD} strokeWidth={7} strokeDasharray="26 18" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}
      {oc > 0 && (
        <g opacity={oc}>
          <NemoPoint t={t} id="c9s17nemo" x={RING_O[0]} y={RING_O[1]} scale={0.8} at={99999} />
          <EmptyRing t={t} x={RING_O[0]} y={RING_O[1]} r={lerp(320, 210, ease.out(oc))} />
        </g>
      )}
      {/* the station: power-down → falls with its flame */}
      {issO > 0 && (
        <g opacity={issO}>
          <ReentryFlame x={pos[0]} y={pos[1]} dir={dir} k={flameK * (0.6 + 0.4 * u)} len={lerp(380, 260, u)} />
          <Glow x={pos[0]} y={pos[1]} rx={w * 0.7} ry={h * 0.8} color={t >= T.drop ? '#FF9A3C' : '#BFE9FF'} o={0.45} id="c9s17g" />
          <Pic src={EL('space-station')} x={pos[0]} y={pos[1]} h={h} ar={arOf('space-station')} rot={tilt} filter={hullF} glow={t >= T.drop ? '#FFB347' : '#CFEFFF'} id="c9s17iss" />
          {ISSWIN.map((s, i) => {
            const on = 1 - clamp01((t - T.powerOff - i * 0.1) / 0.08);
            if (on <= 0.01) return null;
            const [wx, wy] = issWin(s);
            const a = (tilt * Math.PI) / 180, ox = wx * w, oy = wy * h;
            return <circle key={i} cx={pos[0] + ox * Math.cos(a) - oy * Math.sin(a)} cy={pos[1] + ox * Math.sin(a) + oy * Math.cos(a)} r={7 * (h / ISS16.h)} fill="#FFF3C4" opacity={on} />;
          })}
        </g>
      )}
      {/* PAYOFF: the plunge into the centre of the ring */}
      {t >= T.plunge && <g opacity={0.55 * ease.out(clamp01((t - T.plunge) / 0.3))}><Rays t={t} id="c9s17rays" x={RING_O[0]} y={RING_O[1]} tone="gold" n={18} spin={6} /></g>}
      {t >= T.plunge && <EmptyRing t={t} x={RING_O[0]} y={RING_O[1]} r={210} />}
      <Splash t={t} at={T.plunge} x={RING_O[0]} y={RING_O[1]} s={1.45} steam />
      {t >= T.plunge && Array.from({length: 8}, (_, i) => {
        const a = (i / 8) * Math.PI * 2 + t * 0.4, tw = Math.max(0, Math.sin(t * 5 + i * 1.7));
        return <Sparkle key={i} x={RING_O[0] + Math.cos(a) * 260} y={RING_O[1] + Math.sin(a) * 260} r={10 + 14 * tw} o={0.4 + 0.6 * tw} color="#FFE9A8" />;
      })}
      <RevealRing t={t} at={T.plunge} x={RING_O[0]} y={RING_O[1]} r={250} tail />
      <Flash t={t} at={T.plunge} strength={0.35} />
      <NPill text="نقطة نيمو" x={960} y={900} size={60} kind="gold" id="c9s17nemo" p={pp(t, T.plunge + 0.08)} />
    </g>
  );
};

// ================================================================= S18 · 519.28 · «يعني نفس المحطة اللي فيها أقرب ناس لهالمكان، هي اللي بتنتهي فيه في الأخير»
const K18: PK[] = [[T.s18, 0.5, 0.3, 1.14], [T.memOut, 0.5, 0.34, 1.14], [T.rest, 0.5, 0.62, 1.06], [T.end + 1, 0.5, 0.64, 1.05]];
const MEM = {x: 1500, y: 290, r: 210};
const Memory: React.FC<{t: number}> = ({t}) => {
  const q = popAt(t, T.memory);
  const o = q.o * (1 - clamp01((t - T.memOut) / 0.4));
  if (o <= 0.01) return null;
  const g = uid('c9mem', 'clip');
  cueSfx('sparkle', 'c9-s18-mem', t >= T.memory && t < T.memory + 0.3, MEM.x, {at: T.memory, hit: 0.12, gain: 0.8});
  return (
    <g transform={zoomT(q.s, MEM.x, MEM.y)} opacity={o}>
      <defs><clipPath id={g}><circle cx={MEM.x} cy={MEM.y} r={MEM.r} /></clipPath></defs>
      <circle cx={MEM.x} cy={MEM.y} r={MEM.r + 40} fill="#FFC928" opacity={0.18} />
      <g clipPath={`url(#${g})`}>
        <g transform={camT(MEM.x, MEM.y, SW.rx, (SW.sea + SW.iy) / 2 + 10, 1.05)}><SideWorld t={t} ph={12} /></g>
      </g>
      <circle cx={MEM.x} cy={MEM.y} r={MEM.r} fill="none" stroke={OUT} strokeWidth={16} />
      <circle cx={MEM.x} cy={MEM.y} r={MEM.r} fill="none" stroke={GOLD} strokeWidth={9} />
    </g>
  );
};
export const S18: React.FC<{t: number}> = ({t}) => {
  const c = plateCam(t, K18);
  const [bx, by] = c.pt(0.5, 0.8);
  const sk = ease.inOut(clamp01((t - T.s18) / (T.rest - T.s18)));
  const ix = bx + Math.sin(t * 0.9) * 18 * (1 - sk);
  const iy = lerp(110, by - 40, sk);
  const rot = lerp(-10, 12, sk) + Math.sin(t * 1.4) * 4 * (1 - sk);
  const landed = t >= T.rest;
  const rimO = 1 - clamp01((t - T.rest) / 0.6);
  const dimO = ease.inOut(clamp01((t - T.dim) / 0.5)) * 0.38;
  const silt = clamp01((t - T.rest) / 1.0);
  cueSfx('thump', 'c9-s18-land', t >= T.rest && t < T.rest + 0.3, bx, {at: T.rest, hit: 0.1});
  return (
    <g>
      <Plate t={t} keys={K18} src={BG('spacecraft-seabed')} filter="brightness(0.72) saturate(0.9)" id="c9s18" />
      <PlateFx t={t} kind="rays" density={0.6} seed={41} />
      <Wrecks t={t} c={c} settled />
      <PlateFx t={t} kind="dust" density={1.1} seed={42} color="#CFE6FF" />
      {/* bubbles trailing up from the sinking station */}
      {Array.from({length: 14}, (_, i) => {
        const ph = ((t - T.s18) * 0.7 + rand(i * 5)) % 1;
        if (landed && ph > 0.6) return null;
        return <circle key={i} cx={ix + (rand(i * 3) - 0.5) * 160 + Math.sin(t * 3 + i) * 8} cy={iy - 40 - ph * 420} r={4 + rand(i * 9) * 9} fill="none" stroke="#CFEFFF" strokeWidth={3} opacity={0.7 * (1 - ph)} />;
      })}
      {landed && silt < 1 && <ellipse cx={bx} cy={by + 10} rx={180 + 220 * silt} ry={40 + 50 * silt} fill="#9FB4D8" opacity={0.45 * (1 - silt)} />}
      <Glow x={ix} y={iy} rx={260} ry={160} color="#FFC928" o={0.3 * rimO} id="c9s18g" />
      <Pic src={EL('space-station')} x={ix} y={iy} h={300} ar={arOf('space-station')} rot={rot} filter="grayscale(0.55) brightness(0.75) hue-rotate(170deg) sepia(0.1)" glow={rimO > 0.3 ? '#FFD75A' : undefined} id="c9s18iss" />
      <Memory t={t} />
      <NPill text="أقرب ناس" x={MEM.x} y={MEM.y + MEM.r + 62} size={48} kind="white" id="c9s18near" p={pp(t, T.memory + 0.15) * (t < T.memOut ? 1 : 0)} />
      <rect x={0} y={0} width={W} height={H} fill="#020616" opacity={dimO} />
    </g>
  );
};
