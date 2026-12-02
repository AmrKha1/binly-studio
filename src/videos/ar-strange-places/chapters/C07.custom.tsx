// Custom shots for C07 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C07 · وادي الحيتان — Egypt map → plate: «no sea, no river» → fossils → 400 from above → longer than a bus → a whale in
// the desert? → 40 million years back → ★ the desert under the sea (a car under a whale) → ★ the legs → flesh → land→sea
// → World Heritage 2005 → the tablet cracks → the ghost whale → GLOBE (pin 6) → turn to Mauritania, the camera rises.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, flyOut, lerp, rand} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {W, H} from '../../../kit/theme';
import {GlowText, NPill, NightSky, RevealRing, Sparkle, WordPop, YearBadge, textWidth} from '../../../kit/night';
import {CountNumber, Flash} from '../../../kit/night-fx';
import {PaperMap, StoryPerson, SunsetWorld} from '../../../kit/night-worlds';
import {Callout, Measure} from '../../../kit/night-story';
import {PlateFx} from '../../../kit/night-places';
import {Magnifier} from '../../../kit/night-sci';
import {NightMap, nightProj} from '../../../kit/night-maps';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {GlobeScene, GlobeBoardProps, GlobeStation, RuleTablet, WhaleSkeleton, globeCamT, globePinXY, whaleLegsXY} from '../shared';
import {OUT, popAt} from '../shared/util';
import GLOBE from '../../../../videos/ar-strange-places/globe.json';

// ---------------------------------------------------------------- the globe data (crack / flip / pin / chip / pull-up)
type GStation = (typeof GLOBE.stations)[number] & {chipAt?: number; flyAt?: number; crackAt?: number; flipAt?: number; pullUp?: number; at: number | null};
const st = (id: string) => GLOBE.stations.find((s) => s.id === id) as GStation;
const HT = st('hitan'), DL = st('dallol'), SQ = st('socotra'), NT = st('natron'), DV = st('darvaza'), WB = st('wahbah'), RC = st('richat');

// ---------------------------------------------------------------- times (ALL absolute — the director shifts them by Δ)
const T = {
  s1: 363.39, title: 363.51, title2: 363.76, nile: 363.61, cairoDot: 364.71, km: 365.13, cairo: 366.73, fayoum: 367.64, heart: 368.42, // «وادي الحيتان · تقريبًا 150 كيلو جنوب غرب القاهرة، في الفيوم، في قلب الصحراء»
  s2: 369.01, rule: 369.09, river: 370.46, sand: 371.01, bones: 372.25, //  «لا بحر قريب، ولا نهر. بس على الرمل، تلقى هياكل حيتان»
  s3: 373.31, one: 373.63, two: 374.29, more: 374.63, n400: 375.43, //       «مو هيكل ولا اثنين. أكثر من 400 هيكل»
  s4: 376.51, length: 377.45, m15: 378.25, bus: 379.25, busPill: 380.05, // «وبعضها طوله قريب من 15 متر، يعني أطول من باص»
  s5: 380.31, whale: 381.71, q: 382.25, //                                   «طيب، وش جاب حوت لنُص الصحراء؟»
  s6: 382.91, ago: 383.02, region: 384.61, africa: 386.24, //                 «قبل حوالي 40 مليون سنة، هالمنطقة كلها، ومعها أغلب شمال أفريقيا»
  s7: 387.61, flood: 387.77, rays: 388.79, tethys: 389.99, swim: 390.47, same: 392.13, cars: 393.61, // «كانت تحت محيط قديم اسمه تيثس… السيارات اليوم»
  s8: 394.61, drain: 394.63, push: 394.92, sweep: 395.79, legs: 397.11, back: 397.87, small: 398.53, // «بس هذا مو أغرب شي. الهياكل هذي فيها رِجُول. رِجُول خلفية صغيرة»
  s9: 399.01, fill: 399.81, lift: 401.53, //                                 «لأن هذي حيتان من الزمن اللي كانت فيه الحيتان»
  s10: 402.51, phase: 402.63, walk: 404.15, sea: 405.37, seaPill: 406.07, // «في مرحلة التحول، من حيوانات تمشي على البر لحيوانات تعيش في البحر»
  s11: 406.81, medal: 407.69, heritage: 408.87, year: 410.41, //            «صار الوادي من مواقع التراث العالمي سنة 2005»
  s12: 410.91, drop: 411.71, medOut: 410.51, yrOut: 411.56, explorer: 412.21, ripple: 414.61, //           «يعني الأرض اللي تمشي عليها اليوم… كانت في يوم من الأيام قاع بحر»
  s13: 416.31, tilt: 416.43, crouch: 417.21, ghost: 417.81, legs2: 418.41, // «والحوت اللي قدامك، كان عنده رِجُول»
  s14: 418.81, route: 418.87, fly: 420.31, seaTint: 421.61, seaGone: 422.91, turn: 423.55, ghostPin: 425.49, // «وإذا وادي الحيتان… طلعت من الأرض نفسها»
  crack: HT.crackAt as number, flip: HT.flipAt as number, pin: HT.at as number, chip: HT.chipAt as number, pull: HT.pullUp as number,
  prevTurn: 312.66, // C06's last globe turn (toward Egypt) — the S14 globe starts from that view
};

const SLUG = 'ar-strange-places';
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const BG = (n: string) => `${SLUG}/bg/${n}.jpg`;
const AR = {bus: 1.99, suv: 1.645, fossil: 2.965, whale: 1.737};
const GOLD = '#FCC018', CYAN = '#57D9FA', SAND = '#E9B66A', SAND_DK = '#C98A3E';
type P2 = [number, number];

// ---------------------------------------------------------------- local helpers
/** a generated image centred at x,y (h tall); `flip` mirrors it */
const Pic: React.FC<{src: string; x: number; y: number; h: number; ar: number; o?: number; s?: number; rot?: number; flip?: boolean; glow?: string; filter?: string; id: string}> = ({src, x, y, h, ar, o = 1, s = 1, rot = 0, flip = false, glow, filter, id}) => {
  if (o <= 0.001 || s <= 0.001) return null;
  const w = h * ar;
  const f = [filter, glow ? `drop-shadow(0 0 10px ${glow}) drop-shadow(0 0 26px ${glow}aa)` : 'drop-shadow(0 10px 8px rgba(0,0,0,0.45))'].filter(Boolean).join(' ');
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`} opacity={o} {...lb('object', id)}>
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
  const g = uid('c07glow', id);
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
/** camera: world point (cx, cy) on the screen centre at zoom z */
const camT = (cx: number, cy: number, z: number) => `translate(960 540) scale(${z.toFixed(4)}) translate(${-cx} ${-cy})`;
const popG = (t: number, at: number, x: number, y: number, child: React.ReactNode) => {
  const q = popAt(t, at);
  if (q.o <= 0) return null;
  return <g transform={zoomT(q.s, x, y)} opacity={q.o}>{child}</g>;
};
const pill = (t: number, at: number) => (t - at) / 0.3;

/** a painted plate with a keyed camera (eased legs): keys [time, u, v, s] */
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
  const g = uid('c07pl', id);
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

/** a whale fossil seen from ABOVE (spine, rib pairs, skull) — head toward -x, length w */
const TopFossil: React.FC<{w: number; seed: number}> = ({w, seed}) => {
  const bend = (rand(seed * 3 + 1) - 0.5) * 0.9;
  const sp = (u: number): P2 => [lerp(-w / 2, w / 2, u), Math.sin(u * Math.PI * 1.3 + seed) * w * 0.05 + bend * w * 0.08 * u * u];
  const N = 22;
  const spine = Array.from({length: N + 1}, (_, i) => sp(0.14 + (i / N) * 0.86));
  const d = 'M' + spine.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L');
  const sw = Math.max(3, w * 0.022);
  const ribs = Array.from({length: 9}, (_, i) => {
    const u = 0.2 + i * 0.035, [x0, y0] = sp(u), len = w * (0.11 - i * 0.005);
    return `M${x0} ${y0} Q${x0 + len * 0.25} ${y0 - len * 0.7} ${x0 + len * 0.55} ${y0 - len} M${x0} ${y0} Q${x0 + len * 0.25} ${y0 + len * 0.7} ${x0 + len * 0.55} ${y0 + len}`;
  });
  const [hx, hy] = sp(0.14);
  const skull = `M${hx} ${hy - w * 0.05} Q${hx - w * 0.06} ${hy - w * 0.045} ${-w / 2} ${hy} Q${hx - w * 0.06} ${hy + w * 0.045} ${hx} ${hy + w * 0.05} Q${hx + w * 0.03} ${hy} ${hx} ${hy - w * 0.05} Z`;
  const bone = '#F3E2BE', sh = '#B98A4E';
  const body = (dx: number, dy: number, col: string, o: number, extra: number) => (
    <g transform={`translate(${dx} ${dy})`} opacity={o}>
      {ribs.map((r, i) => <path key={i} d={r} fill="none" stroke={col} strokeWidth={sw * 1.9 + extra} strokeLinecap="round" />)}
      <path d={d} fill="none" stroke={col} strokeWidth={sw * 2.6 + extra} strokeLinecap="round" strokeLinejoin="round" />
      <path d={skull} fill={col} stroke={col} strokeWidth={sw + extra} strokeLinejoin="round" />
    </g>
  );
  return (
    <g>
      {body(w * 0.035, w * 0.045, '#5A3416', 0.35, 0)}
      {body(0, 0, OUT, 1, sw * 1.2)}
      {ribs.map((r, i) => <path key={i} d={r} fill="none" stroke={bone} strokeWidth={sw * 1.9} strokeLinecap="round" />)}
      <path d={d} fill="none" stroke={bone} strokeWidth={sw * 2.6} strokeLinecap="round" strokeLinejoin="round" />
      {spine.filter((_, i) => i % 2 === 0).map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={sw * 0.7} fill={sh} />)}
      <path d={skull} fill={bone} stroke={OUT} strokeWidth={sw * 0.8} strokeLinejoin="round" />
      <circle cx={hx - w * 0.04} cy={hy - w * 0.022} r={sw * 0.8} fill={OUT} />
      <circle cx={hx - w * 0.04} cy={hy + w * 0.022} r={sw * 0.8} fill={OUT} />
    </g>
  );
};

/** a golden map pin (teardrop) with its tip at 0,0 */
const PinMark: React.FC<{color?: string; s?: number; q?: string}> = ({color = GOLD, s = 1, q}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={4} rx={20} ry={7} fill="#000000" opacity={0.3} />
    <path d="M0 0 C-10 -24 -34 -40 -34 -66 A34 34 0 1 1 34 -66 C34 -40 10 -24 0 0 Z" fill={color} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    {q ? (
      <text x={0} y={-62} fontSize={44} fontWeight={900} textAnchor="middle" dominantBaseline="central" fill="#FFFFFF" stroke={OUT} strokeWidth={2}>{q}</text>
    ) : (
      <circle cx={0} cy={-66} r={13} fill="#FFFFFF" stroke={OUT} strokeWidth={4} />
    )}
  </g>
);

/** caustic light: two families of wavy lines (the ghost of the sea), optionally revealed inside a growing circle */
const Caustics: React.FC<{t: number; o: number; reveal?: {x: number; y: number; r: number}; id: string}> = ({t, o, reveal, id}) => {
  if (o <= 0.01) return null;
  const m = uid('c07cau', id);
  const lines: string[] = [];
  for (let i = 0; i < 23; i++) {
    const y0 = -40 + i * 52;
    const pts: string[] = [];
    for (let x = -60; x <= 1980; x += 60) pts.push(`${x} ${(y0 + 15 * Math.sin(x / 70 + t * 1.8 + i * 1.3) + 7 * Math.sin(x / 31 - t * 1.1 + i)).toFixed(1)}`);
    lines.push('M' + pts.join(' L'));
  }
  for (let i = 0; i < 34; i++) {
    const x0 = -40 + i * 60;
    const pts: string[] = [];
    for (let y = -60; y <= 1140; y += 60) pts.push(`${(x0 + 16 * Math.sin(y / 70 - t * 1.5 + i * 0.9) + 6 * Math.sin(y / 27 + t * 1.2 + i)).toFixed(1)} ${y}`);
    lines.push('M' + pts.join(' L'));
  }
  return (
    <g opacity={o} style={{mixBlendMode: 'screen'}}>
      {reveal && (
        <defs>
          <mask id={m} maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
            <rect x={0} y={0} width={W} height={H} fill="#000" />
            <circle cx={reveal.x} cy={reveal.y} r={Math.max(1, reveal.r)} fill="#fff" />
          </mask>
        </defs>
      )}
      <g mask={reveal ? `url(#${m})` : undefined}>
        <rect x={0} y={0} width={W} height={H} fill="#1E7FC8" opacity={0.22} />
        {lines.map((d, i) => <path key={i} d={d} fill="none" stroke="#9BEBFF" strokeWidth={4} strokeLinecap="round" opacity={0.42} />)}
      </g>
    </g>
  );
};

/** a small fish silhouette, facing -x */
const Fish: React.FC<{x: number; y: number; s: number; t: number; o?: number; ph?: number}> = ({x, y, s, t, o = 0.7, ph = 0}) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 3 + ph) * 6}) scale(${s})`} opacity={o}>
    <path d={`M-40 0 Q-10 -22 26 -6 L46 ${-18 + Math.sin(t * 9) * 5} L42 0 L46 ${18 + Math.sin(t * 9) * 5} L26 6 Q-10 22 -40 0 Z`} fill="#9BEBFF" stroke="#2A6F9A" strokeWidth={4} strokeLinejoin="round" />
    <circle cx={-24} cy={-4} r={4} fill="#0B2A44" />
  </g>
);

/** rising bubbles in a region */
const Bubbles: React.FC<{t: number; x: number; y: number; w: number; h: number; n: number; o?: number; seed?: number}> = ({t, x, y, w, h, n, o = 1, seed = 1}) => (
  <g opacity={o}>
    {Array.from({length: n}, (_, i) => {
      const ph = (t * (0.25 + rand(i * 5 + seed) * 0.2) + rand(i * 3 + seed)) % 1;
      const bx = x + rand(i * 7 + seed) * w + Math.sin(ph * 9 + i) * 10, by = y + h - ph * h;
      return <circle key={i} cx={bx} cy={by} r={4 + rand(i * 11 + seed) * 8} fill="none" stroke="#DFF8FF" strokeWidth={3} opacity={Math.sin(Math.PI * ph) * 0.8} />;
    })}
  </g>
);

// ================================================================= S1 · 363.39 · «وادي الحيتان · تقريبًا 150 كيلو جنوب غرب القاهرة، في الفيوم»
const MAP1 = {region: [[27, 26.5], [34.5, 32]] as [[number, number], [number, number]]};
const NILE: P2[] = [[32.2, 26.5], [31.7, 26.55], [31.18, 27.18], [30.75, 28.1], [31.1, 29.07], [31.24, 30.04], [31.1, 30.4], [30.4, 31.45]];
const NILE2: P2[] = [[31.1, 30.4], [31.8, 31.4]];
const CAIRO: P2 = [31.24, 30.04], HITAN: P2 = [30.04, 29.27];
export const S1: React.FC<{t: number}> = ({t}) => {
  const proj = nightProj(MAP1.region, W, H, 0, 0);
  const c = proj(CAIRO[0], CAIRO[1]) as P2, h = proj(HITAN[0], HITAN[1]) as P2;
  const mid: P2 = [(c[0] + h[0]) / 2, (c[1] + h[1]) / 2];
  const z = lerp(1.02, 1.2, ease.inOut(clamp01((t - T.s1) / 5.8)));
  const nileK = ease.inOut(clamp01((t - T.nile) / 1.0));
  const nileD = (pts: P2[]) => 'M' + pts.map((p) => (proj(p[0], p[1]) as P2).map((v) => v.toFixed(1)).join(' ')).join(' L');
  const mK = ease.inOut(clamp01((t - T.km) / 0.6));
  const sandK = ease.out(clamp01((t - T.heart) / 0.7));
  const dq = popAt(t, T.cairoDot);
  cueSfx('pop', 'c7-s1-dot', t >= T.cairoDot && t < T.cairoDot + 0.3, c[0], {at: T.cairoDot, hit: 0.125});
  cueSfx('whoosh', 'c7-s1-km', t >= T.km && t < T.km + 0.3, mid[0], {at: T.km, hit: 0.3, gain: 0.6});
  cueSfx('thump', 'c7-s1-pin', t >= T.fayoum && t < T.fayoum + 0.3, h[0], {at: T.fayoum, hit: 0.125});
  cueSfx('whoosh', 'c7-s1-sand', t >= T.heart && t < T.heart + 0.3, h[0], {at: T.heart, hit: 0.3, gain: 0.5});
  const titleRight = 960 + (textWidth('وادي', 140) + textWidth('الحيتان', 140) + 28) / 2;
  return (
    <g>
      <NightSky t={t} id="c7s1sky" stars={90} />
      <g transform={zoomT(z, mid[0], mid[1] + 40)}>
        <NightMap t={t} id="c7s1map" region={MAP1.region} mode="neon" neon={CYAN}
          areas={[
            {countries: ['Libya', 'Sudan', 'Israel', 'Jordan', 'Saudi Arabia', 'Palestine'], fill: '#140F36'},
            {countries: ['Egypt'], fill: '#4A3596'},
          ]} />
        {/* the Nile */}
        <path d={nileD(NILE)} fill="none" stroke={CYAN} strokeWidth={14} opacity={0.35} pathLength={1} strokeDasharray={`${nileK} 1`} />
        <path d={nileD(NILE)} fill="none" stroke="#BFF4FF" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${nileK} 1`} />
        <path d={nileD(NILE2)} fill="none" stroke="#BFF4FF" strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={`${ease.inOut(clamp01((t - T.nile - 0.8) / 0.4))} 1`} />
        {/* «قلب الصحراء» — the warm sand spreading around Wadi Al-Hitan */}
        {sandK > 0 && (
          <g>
            <Glow x={h[0]} y={h[1]} rx={330 * sandK} ry={220 * sandK} color="#F2A94A" o={0.95} id="c7s1sand" />
            {[[-150, 70, 0], [120, 95, 0.12], [-20, 150, 0.24]].map(([dx, dy, d], i) => {
              const k = ease.out(clamp01((t - T.heart - 0.15 - d) / 0.45));
              if (k <= 0) return null;
              return (
                <path key={i} transform={`translate(${h[0] + dx} ${h[1] + dy}) scale(${k})`} d="M-70 0 Q-30 -46 10 -30 Q40 -18 70 0 Z" fill="#E9B66A" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
              );
            })}
          </g>
        )}
        {/* the 150 km line: Cairo → Wadi Al-Hitan */}
        {mK > 0 && (
          <g>
            <line x1={c[0]} y1={c[1]} x2={lerp(c[0], h[0], mK)} y2={lerp(c[1], h[1], mK)} stroke={GOLD} strokeWidth={14} opacity={0.3} strokeLinecap="round" />
            <line x1={c[0]} y1={c[1]} x2={lerp(c[0], h[0], mK)} y2={lerp(c[1], h[1], mK)} stroke={GOLD} strokeWidth={6} strokeDasharray="18 12" strokeLinecap="round" />
          </g>
        )}
        {t >= T.cairoDot && (
          <g transform={`translate(${c[0]} ${c[1]}) scale(${dq.s})`} opacity={dq.o}>
            <circle r={30} fill="#FFFFFF" opacity={0.25} />
            <circle r={15} fill="#FFFFFF" stroke={OUT} strokeWidth={5} />
          </g>
        )}
        {t >= T.fayoum && popG(t, T.fayoum, h[0], h[1], <g transform={`translate(${h[0]} ${h[1]})`}><PinMark /></g>)}
      </g>
      {/* labels in screen space (the zoom maps them) */}
      {(() => {
        const toS = (p: P2): P2 => [mid[0] + (p[0] - mid[0]) * z, mid[1] + 40 + (p[1] - mid[1] - 40) * z];
        const cs = toS(c), hs = toS(h), ms = toS(mid);
        return (
          <g>
            <NPill text="تقريبًا 150 كيلو" x={ms[0] + 250} y={ms[1] + 30} size={52} kind="gold" id="c7s1km" p={pill(t, T.km + 0.35)} />
            <NPill text="القاهرة" x={cs[0] + 30} y={cs[1] - 80} size={48} kind="white" id="c7s1cairo" p={pill(t, T.cairo)} />
            <NPill text="الفيوم" x={hs[0] - 40} y={hs[1] - 175} size={48} kind="gold" id="c7s1fay" p={pill(t, T.fayoum + 0.1)} />
          </g>
        );
      })()}
      <WordPop t={t} id="c7s1title" y={150} size={140} right={Math.min(1800, titleRight + 330)} words={[{w: 'وادي', at: T.title}, {w: 'الحيتان', at: T.title2, tone: 'gold'}]} />
    </g>
  );
};

// ================================================================= S2 · 369.01 · «لا بحر قريب، ولا نهر. بس على الرمل، تلقى هياكل حيتان»
const S2K: PK[] = [[369.01, 0.62, 0.4, 1.16], [371.01, 0.5, 0.42, 1.18], [371.91, 0.42, 0.85, 1.34], [373.51, 0.4, 0.86, 1.38]];
export const S2: React.FC<{t: number}> = ({t}) => {
  const glint = t >= T.river ? clamp01((t - T.river) / 0.5) : 0;
  const rev = ease.inOut(clamp01((t - T.bones) / 0.8));
  const fo = ease.out(clamp01((t - T.bones) / 0.3));
  cueSfx('whoosh', 'c7-s2-sand', t >= T.bones && t < T.bones + 0.3, 960, {at: T.bones, hit: 0.3});
  cueSfx('sparkle', 'c7-s2-glint', t >= T.river && t < T.river + 0.3, 1500, {at: T.river, hit: 0.15, gain: 0.7});
  const m = uid('c07s2', 'rev');
  const F = {x: 960, y: 700, h: 410};
  const fw = F.h * AR.fossil;
  return (
    <g>
      <Plate t={t} keys={S2K} src={BG('wadi-hitan')} id="c7s2" />
      <PlateFx t={t} kind="dust" density={1.4} seed={21} />
      <RuleTablet t={t} id="c7-rule2" x={960} y={330} w={1320} h={380} text="لا بحر قريب، ولا نهر" textSize={92} at={T.rule} out={T.sand} stone="sand" />
      {glint > 0 && glint < 1 && t < T.sand && (
        <g>
          <Sparkle x={lerp(420, 1500, glint)} y={lerp(210, 175, Math.sin(glint * Math.PI))} r={34 * Math.sin(glint * Math.PI)} o={Math.sin(glint * Math.PI)} color="#FFFFFF" />
          <Sparkle x={1530} y={190} r={26 * Math.sin(glint * Math.PI)} o={Math.sin(glint * Math.PI)} color="#FFE7A0" />
        </g>
      )}
      {/* the wind sweeps the sand away (right → left) and the fossil appears */}
      {t >= T.bones - 0.3 && (
        <g>
          <defs>
            <clipPath id={m}>
              <rect x={F.x + fw / 2 + 40 - (fw + 80) * rev} y={0} width={(fw + 80) * rev + 2} height={H} />
            </clipPath>
          </defs>
          <ellipse cx={F.x} cy={F.y + F.h * 0.36} rx={fw * 0.5} ry={44} fill="#5A3416" opacity={0.28 * fo} />
          <g clipPath={`url(#${m})`}>
            <Pic src={EL('whale-fossil')} x={F.x} y={F.y} h={F.h} ar={AR.fossil} id="c7s2fossil" />
          </g>
          {Array.from({length: 16}, (_, i) => {
            const ph = clamp01((t - T.bones + 0.25 - rand(i * 3) * 0.5) / 0.9);
            if (ph <= 0 || ph >= 1) return null;
            const yy = 480 + rand(i * 7 + 2) * 480, xx = lerp(2000, -200, ph) + rand(i * 5) * 300;
            return <path key={i} d={`M${xx} ${yy} q60 -10 ${140 + rand(i) * 120} 4`} stroke="#F7D493" strokeWidth={6 + rand(i * 9) * 6} strokeLinecap="round" fill="none" opacity={0.7 * Math.sin(Math.PI * ph)} />;
          })}
        </g>
      )}
      <NPill text="هياكل حيتان" x={960} y={150} size={52} kind="white" id="c7s2pill" p={pill(t, T.bones + 0.25)} />
    </g>
  );
};

// ================================================================= S3 · 373.31 · «مو هيكل ولا اثنين. أكثر من 400 هيكل»
const SCATTER = (() => {
  const out: {x: number; y: number; w: number; rot: number; d: number; seed: number}[] = [];
  let i = 0;
  while (out.length < 72 && i < 600) {
    i++;
    const x = -1100 + rand(i * 13 + 1) * 4100, y = -620 + rand(i * 17 + 5) * 2300;
    if (Math.abs(x - 1000) < 820 && Math.abs(y - 450) < 300) continue;
    if (out.some((o) => Math.hypot(o.x - x, o.y - y) < 230)) continue;
    out.push({x, y, w: 110 + rand(i * 7) * 70, rot: rand(i * 3) * 360, d: Math.hypot(x - 960, y - 540), seed: i});
  }
  return out;
})();
const RIPPLES = Array.from({length: 46}, (_, i) => {
  const y0 = -900 + i * 66;
  const pts: string[] = [];
  for (let x = -1500; x <= 3500; x += 125) pts.push(`${x} ${(y0 + 18 * Math.sin(x / 260 + i * 0.7) + 9 * Math.sin(x / 97 + i)).toFixed(1)}`);
  return 'M' + pts.join(' L');
});
const ROCKS = Array.from({length: 12}, (_, i) => ({x: -1000 + rand(i * 31 + 3) * 3900, y: -500 + rand(i * 19 + 7) * 2100, r: 40 + rand(i * 5) * 70}));
export const S3: React.FC<{t: number}> = ({t}) => {
  const z = moveTo(t, T.more, 1, 0.45, 0.85) * lerp(1, 0.97, clamp01((t - T.n400) / 1.2));
  const g = uid('c07s3', 'sand');
  cueSfx('pop', 'c7-s3-one', t >= T.one && t < T.one + 0.3, 840, {at: T.one, hit: 0.125});
  cueSfx('pop', 'c7-s3-two', t >= T.two && t < T.two + 0.3, 1180, {at: T.two, hit: 0.125});
  cueSfx('whoosh', 'c7-s3-up', t >= T.more && t < T.more + 0.3, 960, {at: T.more, hit: 0.4, gain: 0.6});
  return (
    <g>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F2C27A" /><stop offset="0.5" stopColor="#E3A456" /><stop offset="1" stopColor="#C98538" />
        </linearGradient>
        <radialGradient id={g + 'l'} cx="0.85" cy="0.1" r="1.1">
          <stop offset="0" stopColor="#FFD9A0" stopOpacity="0.45" /><stop offset="0.6" stopColor="#FF9A4A" stopOpacity="0.08" /><stop offset="1" stopColor="#3A1240" stopOpacity="0.45" />
        </radialGradient>
      </defs>
      <g transform={camT(960, 540, z)}>
        <rect x={-1600} y={-1000} width={5200} height={3200} fill={`url(#${g})`} />
        {RIPPLES.map((d, i) => <path key={i} d={d} fill="none" stroke="#C17B34" strokeWidth={6} opacity={0.45} />)}
        {RIPPLES.map((d, i) => <path key={'h' + i} d={d} fill="none" stroke="#FBDDA0" strokeWidth={4} opacity={0.5} transform="translate(0 9)" />)}
        {ROCKS.map((r, i) => (
          <g key={i}>
            <ellipse cx={r.x + r.r * 1.6} cy={r.y + r.r * 0.9} rx={r.r * 2.2} ry={r.r * 0.55} fill="#5A2E1E" opacity={0.3} transform={`rotate(24 ${r.x} ${r.y})`} />
            <ellipse cx={r.x} cy={r.y} rx={r.r} ry={r.r * 0.75} fill="#A06A3E" stroke={OUT} strokeWidth={6} />
            <ellipse cx={r.x - r.r * 0.25} cy={r.y - r.r * 0.25} rx={r.r * 0.4} ry={r.r * 0.22} fill="#D4A06A" />
          </g>
        ))}
        {SCATTER.map((f, i) => {
          const at = T.n400 + (f.d / 2700) * 0.9;
          if (t < at) return null;
          cueSfx('tick', `c7-s3-f${i}`, t < at + 0.3 && i % 9 === 0, f.x, {at, hit: 0.1, gain: 0.5});
          return popG(t, at, f.x, f.y, <g transform={`translate(${f.x} ${f.y}) rotate(${f.rot})`}><TopFossil w={f.w} seed={f.seed} /></g>);
        })}
        <g transform={zoomT(1 + 0.08 * Math.sin(Math.PI * clamp01((t - T.one) / 0.35)), 800, 560)}><Pic src={EL('whale-fossil')} x={800} y={560} h={300} ar={AR.fossil} rot={-6} id="c7s3one" /></g>
        {t >= T.one && t < T.one + 0.7 && <circle cx={800} cy={560} r={lerp(200, 520, ease.out((t - T.one) / 0.7))} fill="none" stroke={GOLD} strokeWidth={10 * (1 - (t - T.one) / 0.7)} />}
        {popG(t, T.two, 1330, 330, <Pic src={EL('whale-fossil')} x={1330} y={330} h={230} ar={AR.fossil} rot={12} id="c7s3two" />)}
      </g>
      <rect x={0} y={0} width={W} height={H} fill={`url(#${g}l)`} />
      <NPill text="أكثر من 400 هيكل" x={960} y={140} size={60} kind="gold" id="c7s3pill" p={pill(t, T.n400)} />
    </g>
  );
};

// ================================================================= S4 · 376.51 · «وبعضها طوله قريب من 15 متر، يعني أطول من باص»
const WH4 = {x: 960, y: 455, s: 0.95};
export const S4: React.FC<{t: number}> = ({t}) => {
  const g = uid('c07s4', 'sand');
  const x0 = WH4.x - 650 * WH4.s, x1 = WH4.x + 650 * WH4.s;
  const [bx] = move(t, T.bus, [2700, 800], [960, 800], 1.0);
  const busW = 960, busH = busW / AR.bus;
  const sweep = clamp01((t - T.length) / 0.9);
  const tk = ease.out(clamp01((t - T.busPill - 0.1) / 0.35));
  cueSfx('whoosh', 'c7-s4-bus', t >= T.bus && t < T.bus + 0.3, 1600, {at: T.bus, hit: 0.5});
  cueSfx('sparkle', 'c7-s4-sweep', t >= T.length && t < T.length + 0.3, 960, {at: T.length, hit: 0.3, gain: 0.6});
  return (
    <g>
      <SunsetWorld t={t} id="c7s4sun" skyline="desert" sunX={1500} sunY={420} />
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2C27A" /><stop offset="1" stopColor="#B9783A" />
        </linearGradient>
      </defs>
      <path d="M-20 520 Q480 470 960 500 Q1440 530 1940 478 L1940 1100 L-20 1100 Z" fill={`url(#${g})`} stroke={OUT} strokeWidth={7} />
      <path d="M-20 560 Q600 525 1000 548 Q1500 572 1940 530" fill="none" stroke="#FBDDA0" strokeWidth={5} opacity={0.6} />
      <rect x={-20} y={985} width={1960} height={120} fill="#3A3442" stroke={OUT} strokeWidth={6} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={40 + i * 300} y={1020} width={150} height={12} rx={6} fill="#F4E9D0" opacity={0.85} />)}
      <WhaleSkeleton t={t} id="c7s4wh" x={WH4.x} y={WH4.y} s={WH4.s} />
      <path d="M-20 585 Q300 548 620 570 Q960 600 1300 566 Q1640 536 1940 572 L1940 986 L-20 986 Z" fill={`url(#${g})`} stroke={OUT} strokeWidth={7} />
      <path d="M-20 612 Q500 584 960 616 Q1400 640 1940 600" fill="none" stroke="#FBDDA0" strokeWidth={5} opacity={0.6} />
      {sweep > 0 && sweep < 1 && (
        <ellipse cx={lerp(x0 - 100, x1 + 100, ease.inOut(sweep))} cy={WH4.y - 10} rx={120} ry={170} fill="#FFF3C8" opacity={0.45 * Math.sin(Math.PI * sweep)} style={{mixBlendMode: 'screen'}} />
      )}
      <Measure t={t} at={T.m15 - 0.45} x1={x0} y1={250} x2={x1} y2={250} label="قريب من 15 متر" size={58} off={-58} color={GOLD} id="c7s4m" />
      {/* the bus drives in (facing left) */}
      <ellipse cx={bx} cy={800 + busH * 0.46} rx={busW * 0.46} ry={22} fill="#000" opacity={0.3} />
      <Pic src={EL('city-bus')} x={bx} y={800} h={busH} ar={AR.bus} flip id="c7s4bus" />
      {tk > 0 && [bx - busW / 2 + 12, bx + busW / 2 - 12].map((xx, i) => (
        <g key={i}>
          <line x1={xx} y1={600} x2={xx} y2={lerp(600, 290, tk)} stroke={GOLD} strokeWidth={5} strokeDasharray="14 10" strokeLinecap="round" />
          <circle cx={xx} cy={lerp(600, 290, tk)} r={8} fill={GOLD} stroke={OUT} strokeWidth={3} />
        </g>
      ))}
      <NPill text="أطول من باص" x={270} y={700} size={52} kind="gold" id="c7s4pill" p={pill(t, T.busPill)} />
    </g>
  );
};

// ================================================================= S5 · 380.31 · «طيب، وش جاب حوت لنُص الصحراء؟»
export const S5: React.FC<{t: number}> = ({t}) => {
  const g = uid('c07s5', 'dune');
  const fall = clamp01((t - T.whale + 0.42) / 0.42);
  const wy = t < T.whale ? lerp(-260, 600, fall * fall) : 600 + Math.sin(Math.min(1, (t - T.whale) / 0.3) * Math.PI) * -14;
  const rot = 24 + Math.sin(t * 1.5) * 2.5;
  const push = lerp(1, 1.05, ease.inOut(clamp01((t - T.s5) / 2.8)));
  return (
    <g>
      <SunsetWorld t={t} id="c7s5sun" skyline="desert" sunX={620} sunY={560} />
      <PlateFx t={t} kind="dust" density={1} seed={5} />
      <g transform={zoomT(push, 1300, 640)}>
        <defs>
          <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F4C77E" /><stop offset="1" stopColor="#B26F34" />
          </linearGradient>
        </defs>
        <path d="M620 1100 Q900 760 1250 700 Q1600 640 1960 760 L1960 1100 Z" fill={`url(#${g})`} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
        <path d="M760 980 Q1000 780 1250 735 Q1560 690 1940 790" fill="none" stroke="#FBDDA0" strokeWidth={6} opacity={0.6} />
        {t >= T.whale - 0.42 && (
          <g>
            <ellipse cx={1290} cy={722} rx={300 * clamp01(fall + 0.3)} ry={26} fill="#5A2E14" opacity={0.35 * fall} />
            <Pic src={EL('ancient-whale')} x={1290} y={wy} h={340} ar={AR.whale} rot={rot} id="c7s5whale" />
          </g>
        )}
        {popG(t, T.q, 1290, 330, <GlowText text="؟" x={1290} y={330} size={180} tone="gold" id="c7s5q" />)}
      </g>
    </g>
  );
};

// ================================================================= S6 · 382.91 · «قبل حوالي 40 مليون سنة، هالمنطقة كلها، ومعها أغلب شمال أفريقيا»
const MAP6 = {region: [[-17, 12], [40, 38]] as [[number, number], [number, number]]};
const NAF: P2[] = [[-10.5, 35.6], [-2, 35.6], [10, 37.6], [11.5, 33.5], [20, 32.9], [25, 32], [32, 31.8], [34.6, 30.6], [34.2, 22.5], [25, 20.2], [12, 19.5], [0, 19.2], [-9, 20.5], [-13.5, 24.5], [-11.5, 30], [-10.5, 35.6]];
export const S6: React.FC<{t: number}> = ({t}) => {
  const proj = nightProj(MAP6.region, W, H, 0, 0);
  const f = proj(HITAN[0], HITAN[1]) as P2;
  const z = lerp(1.0, 1.08, ease.inOut(clamp01((t - T.s6) / 4.7)));
  const nafD = 'M' + NAF.map((p) => (proj(p[0], p[1]) as P2).map((v) => v.toFixed(1)).join(' ')).join(' L') + ' Z';
  const dK = ease.inOut(clamp01((t - T.africa) / 0.9));
  const ringO = ease.out(clamp01((t - T.ago) / 0.3));
  const spin = -((t - T.ago) * 220 + Math.max(0, 1 - clamp01((t - T.ago) / 1.3)) * 0); // backward
  const pq = popAt(t, T.region);
  cueSfx('tick', 'c7-s6-rw', t >= T.ago && t < T.ago + 0.3, 960, {at: T.ago, hit: 0.1, gain: 0.6});
  cueSfx('thump', 'c7-s6-pin', t >= T.region && t < T.region + 0.3, f[0], {at: T.region, hit: 0.125});
  cueSfx('whoosh', 'c7-s6-line', t >= T.africa && t < T.africa + 0.3, 900, {at: T.africa, hit: 0.3, gain: 0.6});
  const AFR = ['Morocco', 'Algeria', 'Tunisia', 'Libya', 'Egypt', 'W. Sahara', 'Mauritania', 'Mali', 'Niger', 'Chad', 'Sudan', 'Senegal', 'Burkina Faso', 'Nigeria', 'Eritrea', 'Ethiopia', 'Guinea', 'Gambia', 'Guinea-Bissau', 'Cameroon', 'Central African Rep.', 'S. Sudan', 'Djibouti'];
  const EUR = ['Spain', 'Portugal', 'France', 'Italy', 'Greece', 'Turkey', 'Albania', 'Bulgaria', 'Macedonia', 'Montenegro', 'Croatia', 'Bosnia and Herz.', 'Serbia', 'Switzerland', 'Austria', 'Cyprus', 'Romania', 'Kosovo', 'Slovenia', 'Hungary'];
  const ME = ['Saudi Arabia', 'Israel', 'Jordan', 'Syria', 'Iraq', 'Lebanon', 'Palestine', 'Yemen', 'Iran', 'Kuwait'];
  return (
    <g>
      <PaperMap t={t} id="c7s6paper" />
      <g transform={zoomT(z, 900, 560)}>
        <NightMap t={t} id="c7s6map" region={MAP6.region} mode="paper" areas={[
          {countries: EUR, fill: '#C9B48A'},
          {countries: ME, fill: '#D9B57A'},
          {countries: AFR, fill: '#E7B868'},
          {countries: ['Egypt', 'Libya', 'Tunisia', 'Algeria', 'Morocco', 'W. Sahara'], fill: '#4F9BE0', at: T.africa + 0.15, spread: [20, 33], dur: 1.3},
        ]} />
        {/* «أغلب شمال أفريقيا» — a gold dashed outline draws around it */}
        {dK > 0 && (
          <g>
            <path d={nafD} fill="none" stroke={GOLD} strokeWidth={16} opacity={0.3} pathLength={1} strokeDasharray={`${dK} 1`} />
            <path d={nafD} fill="none" stroke={GOLD} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${dK} 1`} />
            <path d={nafD} fill="none" stroke={OUT} strokeWidth={7} strokeDasharray="22 16" opacity={0.5 * dK} />
          </g>
        )}
        {t >= T.region && (
          <g>
            {t < T.region + 0.8 && <circle cx={f[0]} cy={f[1]} r={lerp(20, 140, ease.out((t - T.region) / 0.8))} fill="none" stroke={GOLD} strokeWidth={8 * (1 - (t - T.region) / 0.8)} />}
            <g transform={`translate(${f[0]} ${f[1]}) scale(${pq.s})`} opacity={pq.o}><PinMark s={0.9} /></g>
          </g>
        )}
      </g>
      {/* the rewind ring + the count */}
      {t >= T.ago && (
        <g opacity={ringO}>
          <ellipse cx={960} cy={250} rx={430} ry={118} fill="#1A0F3A" opacity={0.55} />
          <g transform={`translate(960 250) scale(1 0.275)`}>
            <g transform={`rotate(${spin})`}>
              <circle r={430} fill="none" stroke={GOLD} strokeWidth={22} strokeDasharray="140 60" opacity={0.95} />
              {[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a}) translate(430 0)`} d="M-34 -10 L0 60 L34 -10 Z" fill={GOLD} stroke={OUT} strokeWidth={5} />)}
            </g>
          </g>
        </g>
      )}
      <CountNumber t={t} at={T.ago + 0.05} value="40 مليون سنة" x={960} y={255} size={120} tone="gold" id="c7s6count" dur={1.2} />
      <NPill text="قبل حوالي" x={960} y={95 + 15} size={48} kind="white" id="c7s6ago" p={pill(t, T.ago)} />
    </g>
  );
};

// ================================================================= the side world (S7 · S8 · S9): desert floor + the old sea
const FLOOR = 770;
const SideWorld: React.FC<{t: number; level: number; plate?: number; rays?: number; id: string; children?: React.ReactNode; front?: React.ReactNode}> = ({t, level, plate = 0, rays = 0, id, children, front}) => {
  const g = uid('c07side', id);
  const wet = clamp01((FLOOR - level) / 300);
  const L = Math.max(-60, level);
  return (
    <g>
      <defs>
        <linearGradient id={g + 'sky'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1B0F4A" /><stop offset="0.55" stopColor="#5A2A7A" /><stop offset="0.85" stopColor="#D0607A" /><stop offset="1" stopColor="#F3A25E" />
        </linearGradient>
        <linearGradient id={g + 'sea'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2E9BD8" stopOpacity="0.55" /><stop offset="1" stopColor="#0E4A7A" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id={g + 'sand'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2C27A" /><stop offset="1" stopColor="#B8773A" />
        </linearGradient>
      </defs>
      {/* the dusk desert sky + far dunes */}
      <rect x={-200} y={-200} width={2320} height={FLOOR + 220} fill={`url(#${g}sky)`} />
      {Array.from({length: 26}, (_, i) => {
        const tw = 0.5 + 0.5 * Math.sin(t * 2 + i * 1.7);
        return <circle key={i} cx={rand(i * 7 + 1) * 1920} cy={rand(i * 3 + 2) * 420} r={2 + rand(i) * 2.5} fill="#FFFFFF" opacity={0.3 + 0.6 * tw} />;
      })}
      <path d="M-200 700 Q200 610 520 680 Q860 740 1200 650 Q1560 580 2120 690 L2120 790 L-200 790 Z" fill="#6A2E5E" />
      <path d="M-200 740 Q300 690 700 730 Q1150 770 1500 720 Q1800 690 2120 730 L2120 790 L-200 790 Z" fill="#8A3E62" />
      {/* the old sea: the Tethys plate inside the water, rising from the floor */}
      {level < FLOOR - 2 && (
        <g>
          {plate > 0.01 && (
            <foreignObject x={-200} y={L} width={2320} height={Math.max(1, FLOOR + 40 - L)}>
              <div style={{width: 2320, height: Math.max(1, FLOOR + 40 - L), overflow: 'hidden', position: 'relative', opacity: plate}}>
                <Img src={staticFile(BG('tethys-sea'))} style={{position: 'absolute', left: 200 - 60 + Math.sin(t * 0.2) * 20, top: -L - 120, width: 2040, height: 1140}} />
              </div>
            </foreignObject>
          )}
          <rect x={-200} y={L} width={2320} height={FLOOR + 40 - L} fill={`url(#${g}sea)`} />
          {rays > 0 && (
            <g style={{mixBlendMode: 'screen'}} opacity={rays}>
              {[0, 1, 2, 3, 4].map((i) => {
                const x = 160 + i * 410 + Math.sin(t * 0.5 + i * 1.3) * 70;
                return <path key={i} d={`M${x - 40} ${L} L${x + 40} ${L} L${x + 260} ${FLOOR} L${x + 60} ${FLOOR} Z`} fill="#BFF4FF" opacity={0.16} />;
              })}
            </g>
          )}
          {L > -50 && (
            <path d={`M-200 ${L} ` + Array.from({length: 40}, (_, i) => `L${-200 + i * 60} ${(L + Math.sin(i * 0.9 + t * 4) * 8).toFixed(1)}`).join(' ') + ` L2120 ${L}`} fill="none" stroke="#DFF8FF" strokeWidth={8} strokeLinejoin="round" opacity={0.9} />
          )}
          <Bubbles t={t} x={0} y={Math.max(L, 0)} w={1920} h={FLOOR - Math.max(L, 0)} n={18} o={wet} seed={7} />
        </g>
      )}
      {/* the desert floor + strata + today's road */}
      <path d={`M-200 ${FLOOR} Q400 ${FLOOR - 16} 960 ${FLOOR + 4} Q1500 ${FLOOR + 18} 2120 ${FLOOR - 6} L2120 1300 L-200 1300 Z`} fill={`url(#${g}sand)`} stroke={OUT} strokeWidth={7} />
      <path d={`M-200 ${FLOOR + 22} Q600 ${FLOOR + 8} 1100 ${FLOOR + 26} Q1600 ${FLOOR + 40} 2120 ${FLOOR + 18}`} fill="none" stroke="#FBDDA0" strokeWidth={5} opacity={0.55} />
      <rect x={-200} y={FLOOR + 74} width={2320} height={44} fill="#3E3848" stroke={OUT} strokeWidth={5} />
      {Array.from({length: 9}, (_, i) => <rect key={i} x={-120 + i * 280} y={FLOOR + 92} width={140} height={8} rx={4} fill="#F4E9D0" opacity={0.85} />)}
      <path d="M-200 960 Q500 940 1000 965 Q1500 990 2120 955" fill="none" stroke="#A9682E" strokeWidth={10} opacity={0.5} />
      <path d="M-200 1030 Q600 1010 1100 1040 Q1600 1060 2120 1025" fill="none" stroke="#9A5B28" strokeWidth={10} opacity={0.45} />
      {/* two fossil bones peeking out */}
      <g transform={`translate(420 ${FLOOR + 165}) rotate(-12)`}><rect x={-60} y={-10} width={120} height={20} rx={10} fill="#F1DFB8" stroke={OUT} strokeWidth={5} /><circle cx={-60} cy={-8} r={13} fill="#F1DFB8" stroke={OUT} strokeWidth={5} /><circle cx={-60} cy={10} r={13} fill="#F1DFB8" stroke={OUT} strokeWidth={5} /></g>
      <g transform={`translate(1500 ${FLOOR + 230}) rotate(8)`}><path d="M-50 0 Q0 -40 50 0" fill="none" stroke={OUT} strokeWidth={18} strokeLinecap="round" /><path d="M-50 0 Q0 -40 50 0" fill="none" stroke="#F1DFB8" strokeWidth={9} strokeLinecap="round" /></g>
      {/* caustic light on the sea floor */}
      {wet > 0 && <rect x={-200} y={FLOOR - 4} width={2320} height={140} fill="#2E9BD8" opacity={0.2 * wet} />}
      {children}
      {front}
    </g>
  );
};

/** the white SUV (facing left) with headlights */
const Suv: React.FC<{x: number; y: number; w: number; lights: number}> = ({x, y, w, lights}) => {
  const h = w / AR.suv;
  return (
    <g>
      {lights > 0 && (
        <g opacity={lights} style={{mixBlendMode: 'screen'}}>
          <path d={`M${x - w * 0.42} ${y + h * 0.12} L${x - w * 1.6} ${y - h * 0.12} L${x - w * 1.6} ${y + h * 0.55} Z`} fill="#FFF1B0" opacity={0.35} />
          <circle cx={x - w * 0.44} cy={y + h * 0.14} r={16} fill="#FFF7C8" />
        </g>
      )}
      <ellipse cx={x} cy={y + h * 0.47} rx={w * 0.46} ry={14} fill="#000" opacity={0.35} />
      <Pic src={EL('white-desert-suv')} x={x} y={y} h={h} ar={AR.suv} flip id="c7suv" />
    </g>
  );
};

// ================================================================= S7 ★ · 387.61 · «كانت تحت محيط قديم اسمه تيثس، والحيتان كانت تسبح فوق نفس المكان اللي تمشي فيه السيارات اليوم»
const WH7 = {y: 390, s: 0.7};
const whale7X = (t: number) => move(t, T.swim, [-520, 0], [700, 0], 2.2)[0] + moveTo(t, T.swim + 2.2, 0, 220, 2.6);
export const S7: React.FC<{t: number}> = ({t}) => {
  const level = moveTo(t, T.flood, FLOOR, -70, 1.0);
  const plate = ease.out(clamp01((t - T.flood - 0.3) / 0.8));
  const rays = ease.out(clamp01((t - T.rays + 0.1) / 0.5));
  const push = lerp(1, 1.08, ease.inOut(clamp01((t - T.s7) / 7)));
  const wx = whale7X(t);
  const [cx] = move(t, T.cars - 0.1, [1450, 0], [wx > 0 ? 900 : 900, 0], 1.05);
  const lineK = ease.out(clamp01((t - T.same) / 0.35));
  const belly = WH7.y + 52;
  return (
    <g transform={zoomT(push, 960, 640)}>
      <SideWorld t={t} level={level} plate={plate} rays={rays} id="s7"
        front={(
          <g>
            {t >= T.swim && <WhaleSkeleton t={t} id="c7s7wh" x={wx} y={WH7.y} s={WH7.s} flip flesh={{at: T.swim - 1, to: T.swim - 0.9}} legsAt={T.swim - 1} swim />}
            {lineK > 0 && (
              <g>
                <line x1={wx} y1={belly} x2={wx} y2={lerp(belly, FLOOR + 90, lineK)} stroke={GOLD} strokeWidth={14} opacity={0.3} />
                <line x1={wx} y1={belly} x2={wx} y2={lerp(belly, FLOOR + 90, lineK)} stroke={GOLD} strokeWidth={6} strokeDasharray="16 12" strokeLinecap="round" />
                <circle cx={wx} cy={FLOOR + 92} r={12 * lineK} fill={GOLD} stroke={OUT} strokeWidth={4} />
              </g>
            )}
            <Suv x={cx} y={FLOOR + 22} w={340} lights={ease.out(clamp01((t - T.cars + 0.3) / 0.3))} />
          </g>
        )} />
      <NPill text="تيثس" x={1600} y={170} size={60} kind="cyan" id="c7s7teth" p={pill(t, T.tethys)} />
      <NPill text="نفس المكان" x={wx + 210} y={620} size={48} kind="gold" id="c7s7same" p={pill(t, T.same + 0.15)} />
    </g>
  );
};

// ================================================================= S8 ★ · 394.61 · «بس هذا مو أغرب شي. الهياكل هذي فيها رِجُول. رِجُول خلفية صغيرة»
const WH8 = {x: 960, y: 660, s: 0.95};
const legs8 = whaleLegsXY({x: WH8.x, y: WH8.y, s: WH8.s, flip: true});
const cam8 = (t: number): [number, number, number] => {
  const k = ease.inOut(clamp01((t - T.push) / 1.6));
  return [lerp(960, legs8[0] + 60, k), lerp(540, legs8[1] - 90, k), lerp(1, 1.9, k)];
};
/** the hind leg big, for the magnifier */
const BigLeg: React.FC<{t: number}> = ({t}) => (
  <g transform={`translate(10 -20) scale(2.6) rotate(${Math.sin(t * 2) * 3})`}>
    <rect x={-70} y={-60} width={140} height={150} fill="#2A1A40" />
    <ellipse cx={0} cy={-36} rx={60} ry={10} fill="#F4E6C8" stroke={OUT} strokeWidth={3} />
    <path d="M0 -30 L10 0 L-4 26 L8 32 M-4 26 L-12 34 M-4 26 L-2 36" fill="none" stroke={OUT} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M0 -30 L10 0 L-4 26 L8 32 M-4 26 L-12 34 M-4 26 L-2 36" fill="none" stroke={GOLD} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
export const S8: React.FC<{t: number}> = ({t}) => {
  const level = moveTo(t, T.drain, -70, FLOOR, 0.62);
  const sink = ease.inOut(clamp01((t - T.drain) / 0.9));
  const bones = ease.inOut(clamp01((t - T.drain - 0.25) / 0.8));
  const wx = lerp(920, WH8.x, sink), wy = lerp(WH7.y, WH8.y, sink), ws = lerp(WH7.s, WH8.s, sink);
  const [cx, cy, z] = cam8(t);
  const sw = clamp01((t - T.sweep) / 1.0);
  const ls = [960 + (legs8[0] - cx) * z, 540 + (legs8[1] - cy) * z]; // the legs on screen
  cueSfx('whoosh', 'c7-s8-sweep', t >= T.sweep && t < T.sweep + 0.3, 960, {at: T.sweep, hit: 0.4, gain: 0.5});
  return (
    <g>
      <g transform={camT(cx, cy, z)}>
        <SideWorld t={t} level={level} plate={1 - sink} rays={1 - sink} id="s8"
          front={(
            <g>
              {bones < 1 && <g opacity={1 - bones}><WhaleSkeleton t={t} id="c7s8fl" x={wx} y={wy} s={ws} flip flesh={{at: T.s7, to: T.s7 + 0.1}} legsAt={T.s7} swim={sink < 0.5} /></g>}
              {bones > 0 && <g opacity={bones}><WhaleSkeleton t={t} id="c7s8bn" x={wx} y={wy} s={ws} flip legsAt={T.legs} /></g>}
              {sw > 0 && sw < 1 && (
                <ellipse cx={lerp(WH8.x + 700, WH8.x - 700, ease.inOut(sw))} cy={WH8.y - 10} rx={110} ry={150} fill="#FFF3C8" opacity={0.5 * Math.sin(Math.PI * sw)} style={{mixBlendMode: 'screen'}} />
              )}
            </g>
          )} />
      </g>
      <RevealRing t={t} at={T.legs} x={ls[0]} y={ls[1] + 20} r={170} boom />
      <Callout t={t} at={T.back} x={ls[0] - 8} y={ls[1] - 20} lx={ls[0] - 250} ly={ls[1] - 300} text="رِجُول خلفية" kind="gold" size={52} id="c7s8call" />
      <Magnifier t={t} at={T.small} x={ls[0] + 330} y={ls[1] - 220} r={170} angle={130} id="c7s8mag"><BigLeg t={t} /></Magnifier>
      <Flash t={t} at={T.legs} strength={0.3} />
    </g>
  );
};

// ================================================================= S9 · 399.01 · «لأن هذي حيتان من الزمن اللي كانت فيه الحيتان»
export const S9: React.FC<{t: number}> = ({t}) => {
  const back = ease.inOut(clamp01((t - T.s9) / 1.1));
  const e = cam8(T.s9 + 10);
  const cx = lerp(e[0], 960, back), cy = lerp(e[1], 520, back), z = lerp(e[2], 1.06, back);
  const level = moveTo(t, T.s9 + 0.2, FLOOR, -70, 0.9);
  const [wx, wy] = move(t, T.lift, [WH8.x, WH8.y], [WH8.x - 160, 420], 1.6);
  cueSfx('whoosh', 'c7-s9-lift', t >= T.lift && t < T.lift + 0.3, 960, {at: T.lift, hit: 0.4, gain: 0.5});
  return (
    <g transform={camT(cx, cy, z)}>
      <SideWorld t={t} level={level} plate={0} rays={ease.out(clamp01((t - T.s9 - 0.6) / 0.6))} id="s9"
        front={<WhaleSkeleton t={t} id="c7s9wh" x={wx} y={wy} s={WH8.s} flip flesh={{at: T.fill, to: T.fill + 1.2}} legsAt={T.legs} swim={t >= T.lift} />} />
    </g>
  );
};

// ================================================================= S10 · 402.51 · «في مرحلة التحول، من حيوانات تمشي على البر لحيوانات تعيش في البحر»
/** the walking whale ancestor (wolf-sized, long snout, long tail), side view facing -x, feet at 0,0 */
const Walker: React.FC<{t: number; walking: boolean; s?: number}> = ({t, walking, s = 1}) => {
  const ph = t * 7;
  const leg = (bx: number, off: number, far: boolean) => {
    const a = walking ? Math.sin(ph + off) * 0.42 : 0;
    const kx = bx + Math.sin(a) * 52, ky = -70 + Math.cos(a) * 34;
    const fx = kx + Math.sin(a * 0.6) * 22, fy = 0 - Math.max(0, Math.sin(ph + off)) * (walking ? 10 : 0);
    const d = `M${bx} -96 L${kx} ${ky} L${fx} ${fy}`;
    return (
      <g opacity={far ? 0.8 : 1}>
        <path d={d} fill="none" stroke={OUT} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} fill="none" stroke={far ? '#7A6450' : '#9C8466'} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    );
  };
  const bob = walking ? Math.sin(ph * 2) * 3 : 0;
  return (
    <g transform={`scale(${s}) translate(0 ${bob})`}>
      {leg(-70, Math.PI, true)}
      {leg(80, 0, true)}
      <path d="M120 -130 Q220 -150 300 -96 Q250 -112 120 -104 Z" fill="#9C8466" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <ellipse cx={10} cy={-120} rx={140} ry={52} fill="#9C8466" stroke={GOLD} strokeWidth={16} opacity={0.35} />
      <ellipse cx={10} cy={-120} rx={140} ry={52} fill="#9C8466" stroke={OUT} strokeWidth={7} />
      <path d="M-110 -110 Q0 -84 120 -110" fill="none" stroke="#D8C4A2" strokeWidth={10} opacity={0.8} />
      <path d="M-100 -150 Q-150 -190 -250 -150 L-252 -128 Q-170 -112 -96 -100 Z" fill="#9C8466" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      <path d="M-244 -136 L-150 -124" stroke={OUT} strokeWidth={4} />
      <circle cx={-150} cy={-156} r={8} fill={OUT} /><circle cx={-152} cy={-158} r={3} fill="#FFFFFF" />
      <path d="M-118 -172 l8 -26 l14 22 Z" fill="#7A6450" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      {leg(-50, 0, false)}
      {leg(100, Math.PI, false)}
    </g>
  );
};
/** the middle form (short legs, long crocodile-like body), facing -x, belly line at 0 */
const Middle: React.FC<{t: number; s?: number}> = ({t, s = 1}) => {
  const sw = Math.sin(t * 3) * 6;
  return (
    <g transform={`scale(${s})`}>
      <path d={`M150 -60 Q260 ${-70 + sw} 360 ${-30 + sw * 2} Q260 ${-40 + sw} 150 -30 Z`} fill="#6F7F78" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      {[[-90, 1], [110, 1]].map(([bx], i) => <path key={i} d={`M${bx} -40 L${bx - 20 + Math.sin(t * 4 + i) * 10} 6 L${bx - 50} 12`} fill="none" stroke={OUT} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />)}
      {[[-90, 1], [110, 1]].map(([bx], i) => <path key={'c' + i} d={`M${bx} -40 L${bx - 20 + Math.sin(t * 4 + i) * 10} 6 L${bx - 50} 12`} fill="none" stroke="#6F7F78" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />)}
      <ellipse cx={20} cy={-60} rx={170} ry={44} fill="#6F7F78" stroke={GOLD} strokeWidth={14} opacity={0.35} />
      <ellipse cx={20} cy={-60} rx={170} ry={44} fill="#6F7F78" stroke={OUT} strokeWidth={7} />
      <path d="M-120 -48 Q0 -26 160 -48" fill="none" stroke="#C9D4CC" strokeWidth={10} opacity={0.7} />
      <path d="M-130 -84 Q-200 -100 -300 -66 L-300 -48 Q-210 -40 -126 -36 Z" fill="#6F7F78" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      {Array.from({length: 6}, (_, i) => <path key={i} d={`M${-290 + i * 22} -56 l6 10 l6 -10`} fill="#FFFFFF" stroke={OUT} strokeWidth={2.5} />)}
      <circle cx={-190} cy={-90} r={8} fill={OUT} /><circle cx={-192} cy={-92} r={3} fill="#FFFFFF" />
    </g>
  );
};
export const S10: React.FC<{t: number}> = ({t}) => {
  const g = uid('c07s10', 'w');
  const SEA = 560;
  const [wkx] = move(t, T.walk, [1720, 0], [1570, 0], 1.3);
  const walking = t >= T.walk && t < T.walk + 1.3;
  const wq = popAt(t, T.walk - 0.05);
  const aK = ease.inOut(clamp01((t - T.sea) / 0.6));
  const mq = popAt(t, T.sea + 0.25);
  const [whx] = move(t, T.sea + 0.5, [700, 0], [520, 0], 2.0);
  const push = lerp(1, 1.05, ease.inOut(clamp01((t - T.s10) / 4.3)));
  cueSfx('pop', 'c7-s10-walker', t >= T.walk && t < T.walk + 0.3, 1600, {at: T.walk - 0.05, hit: 0.125});
  cueSfx('whoosh', 'c7-s10-arrow', t >= T.sea && t < T.sea + 0.3, 960, {at: T.sea, hit: 0.3, gain: 0.6});
  cueSfx('pop', 'c7-s10-mid', t >= T.sea + 0.25 && t < T.sea + 0.55, 1180, {at: T.sea + 0.25, hit: 0.125});
  const arrowD = 'M1480 300 Q960 250 430 300';
  return (
    <g transform={zoomT(push, 960, 560)}>
      <defs>
        <linearGradient id={g + 'sky'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1B0F4A" /><stop offset="0.7" stopColor="#6A2E7A" /><stop offset="1" stopColor="#E07A6E" />
        </linearGradient>
        <linearGradient id={g + 'sea'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3FB0D8" /><stop offset="1" stopColor="#0E4A7A" />
        </linearGradient>
        <linearGradient id={g + 'sand'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2C27A" /><stop offset="1" stopColor="#B8773A" />
        </linearGradient>
      </defs>
      <rect x={-100} y={-100} width={2120} height={SEA + 100} fill={`url(#${g}sky)`} />
      {Array.from({length: 20}, (_, i) => <circle key={i} cx={rand(i * 7 + 3) * 1920} cy={rand(i * 3 + 9) * 380} r={2 + rand(i) * 2} fill="#FFFFFF" opacity={0.4 + 0.5 * (0.5 + 0.5 * Math.sin(t * 2 + i))} />)}
      <rect x={-100} y={SEA} width={2120} height={700} fill={`url(#${g}sea)`} />
      <path d={`M-100 980 Q500 940 1000 990 L1000 1200 L-100 1200 Z`} fill="#D9A866" stroke={OUT} strokeWidth={6} />
      <g style={{mixBlendMode: 'screen'}}>
        {[0, 1, 2].map((i) => {
          const x = 120 + i * 360 + Math.sin(t * 0.6 + i) * 40;
          return <path key={i} d={`M${x} ${SEA} L${x + 70} ${SEA} L${x + 240} 1000 L${x + 110} 1000 Z`} fill="#DFF8FF" opacity={0.14} />;
        })}
      </g>
      {/* the whale at left, under water */}
      {t >= T.sea + 0.5 && <WhaleSkeleton t={t} id="c7s10wh" x={whx} y={760} s={0.42} at={T.sea + 0.5} flesh={{at: T.s10 - 2, to: T.s10 - 1.9}} legsAt={T.s10 - 2} swim />}
      {/* the shore (right third) */}
      <path d="M1040 1200 Q1160 820 1360 640 Q1500 560 1960 552 L1960 1200 Z" fill={`url(#${g}sand)`} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      <path d="M1180 900 Q1300 720 1440 640 Q1600 590 1960 590" fill="none" stroke="#FBDDA0" strokeWidth={6} opacity={0.6} />
      {/* the middle form at the waterline */}
      {mq.o > 0 && <g transform={`translate(1150 ${760 + Math.sin(t * 2) * 6}) scale(${mq.s * 0.9})`} opacity={mq.o}><Middle t={t} /></g>}
      {/* the sea surface in front (the middle form half in water) */}
      <path d={`M-100 ${SEA} ` + Array.from({length: 24}, (_, i) => `L${-100 + i * 55} ${(SEA + Math.sin(i * 0.8 + t * 3) * 6).toFixed(1)}`).join(' ') + ` L1200 ${SEA}`} fill="none" stroke="#DFF8FF" strokeWidth={7} opacity={0.9} />
      <path d="M-100 700 L1180 700 Q1150 760 1100 840 L-100 840 Z" fill="#2E8BC8" opacity={0} />
      <path d="M1040 760 Q1130 740 1230 752 L1200 860 Q1120 850 1040 870 Z" fill="#3FB0D8" opacity={0.55 * mq.o} />
      {/* the walker on the sand */}
      {wq.o > 0 && (
        <g>
          <ellipse cx={wkx} cy={600} rx={150} ry={14} fill="#000" opacity={0.25} />
          <g transform={`translate(${wkx} 596) scale(${wq.s * 1.1})`} opacity={wq.o}><Walker t={t} walking={walking} /></g>
        </g>
      )}
      {aK > 0 && (
        <g>
          <path d={arrowD} fill="none" stroke={GOLD} strokeWidth={16} opacity={0.3} pathLength={1} strokeDasharray={`${aK} 1`} />
          <path d={arrowD} fill="none" stroke={GOLD} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={`${aK} 1`} />
          {aK > 0.95 && <path d="M430 300 l40 -28 l-6 32 l12 26 Z" fill={GOLD} stroke={OUT} strokeWidth={4} transform="rotate(-6 430 300)" />}
        </g>
      )}
      <NPill text="مرحلة التحول" x={960} y={150} size={60} kind="gold" id="c7s10ph" p={pill(t, T.phase)} />
      <NPill text="تمشي على البر" x={1560} y={340} size={48} kind="white" id="c7s10land" p={pill(t, T.walk + 0.3)} />
      <NPill text="تعيش في البحر" x={540} y={600} size={48} kind="white" id="c7s10sea" p={pill(t, T.seaPill)} />
    </g>
  );
};

// ================================================================= the Wadi Al-Hitan plate (S11 · S12 · S13)
const S11K: PK[] = [[406.81, 0.5, 0.5, 1.06], [410.91, 0.5, 0.47, 1.14]];
const S12K: PK[] = [[410.91, 0.5, 0.66, 1.25], [416.31, 0.47, 0.68, 1.3]];
const S13K: PK[] = [[416.31, 0.47, 0.68, 1.3], [416.43, 0.47, 0.68, 1.3], [417.41, 0.34, 0.86, 1.72], [418.81, 0.33, 0.86, 1.76]];

/** the World Heritage medallion (code-drawn: gold medal, laurel ring, a tiny whale skeleton — no real logo) */
const Medallion: React.FC<{t: number; r: number; id: string}> = ({t, r, id}) => {
  const g = uid('c07med', id);
  const sh = ((t * 0.3) % 1) * 2.4 - 1.2;
  return (
    <g>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF0A8" /><stop offset="0.45" stopColor="#FCC018" /><stop offset="1" stopColor="#B07012" />
        </linearGradient>
        <clipPath id={g + 'c'}><circle r={r} /></clipPath>
      </defs>
      <circle r={r + 30} fill="#FCC018" opacity={0.25} />
      <circle r={r} fill={`url(#${g})`} stroke={OUT} strokeWidth={9} />
      {[-1, 1].map((side) => Array.from({length: 8}, (_, i) => {
        const a = ((110 + i * 18) * Math.PI) / 180;
        const x = side * Math.cos(a) * r * 0.86 * -1, y = Math.sin(a) * r * 0.86;
        return <ellipse key={`${side}${i}`} cx={x} cy={y} rx={r * 0.1} ry={r * 0.045} transform={`rotate(${side * (i * 18 + 20)} ${x} ${y})`} fill="#E09A18" stroke={OUT} strokeWidth={3.5} />;
      }))}
      <circle r={r * 0.66} fill="#24164E" stroke="#FFE08A" strokeWidth={6} />
      <WhaleSkeleton t={t} id={`${id}-wh`} x={0} y={-6} s={r * 0.00095} />
      <g clipPath={`url(#${g}c)`}><rect x={sh * r - r * 0.15} y={-r} width={r * 0.3} height={r * 2} fill="#FFFFFF" opacity={0.35} transform="skewX(-18)" /></g>
    </g>
  );
};
export const S11: React.FC<{t: number}> = ({t}) => {
  const mq = popAt(t, T.medal);
  const dy = moveTo(t, T.medal, -240, 0, 0.4, ease.out);
  const mo = flyOut(t, T.medOut, 0, -1, 0.3);
  return (
    <g>
      <Plate t={t} keys={S11K} src={BG('wadi-hitan')} id="c7s11" />
      <PlateFx t={t} kind="dust" density={1.2} seed={11} />
      <PlateFx t={t} kind="rays" density={0.8} seed={12} />
      <RevealRing t={t} at={T.medal} x={960} y={330} r={240} />
      {mq.o > 0 && <g transform={`translate(960 ${330 + dy + mo.dy}) scale(${mq.s})`} opacity={mq.o * mo.o} {...lb('object', 'c7s11med')}><Medallion t={t} r={150} id="c7s11med" /></g>}
      <NPill text="من مواقع التراث العالمي" x={960} y={560 + mo.dy} size={52} kind="gold" id="c7s11her" p={mo.o < 1 ? 0 : pill(t, T.heritage + 0.3)} />
      <YearBadge t={t} at={T.year} year={2005} x={1560} y={330} label="سنة" id="c7s11yr" size={110} />
    </g>
  );
};

/** the explorer's place on the plate (u, v) and his walk */
const EXP = {u: 0.43, v: 0.9, s: 0.62};
const expU = (t: number) => moveTo(t, T.explorer, -0.06, EXP.u, 1.7);
const Explorer: React.FC<{t: number; c: ReturnType<typeof plateCam>; crouch?: number}> = ({t, c, crouch = 0}) => {
  const u = expU(t);
  const [x, y] = c.pt(u, EXP.v);
  const s = (EXP.s * c.s) / 1.25;
  const walking = t >= T.explorer && t < T.explorer + 1.7;
  const steps = Array.from({length: 9}, (_, i) => -0.02 + i * 0.05).filter((fu) => fu < u - 0.03);
  return (
    <g>
      {steps.map((fu, i) => {
        const [fx, fy] = c.pt(fu, EXP.v + (i % 2 ? 0.006 : -0.004));
        return <ellipse key={i} cx={fx} cy={fy} rx={16 * c.s} ry={6 * c.s} fill="#8A5428" opacity={0.55} />;
      })}
      <ellipse cx={x} cy={y + 4} rx={90 * s} ry={16 * s} fill="#000" opacity={0.3} />
      <StoryPerson x={x} y={y + crouch * 40 * s} s={s} t={t} id="c7exp" role="explorer" hat="safari" prop="none" rim={GOLD} pose={walking ? 'walk' : crouch > 0.5 ? 'think' : 'idle'} />
    </g>
  );
};

export const S12: React.FC<{t: number}> = ({t}) => {
  const c = plateCam(t, S12K);
  const TB = {x: 1170, y: 460, w: 1150, h: 340};
  const rR = ease.inOut(clamp01((t - T.crack - 0.1) / 1.3)) * 1500;
  const all = ease.inOut(clamp01((t - T.ripple) / 0.8));
  return (
    <g>
      <Plate t={t} keys={S12K} src={BG('wadi-hitan')} id="c7s12" />
      <PlateFx t={t} kind="dust" density={1} seed={13} />
      <Caustics t={t} o={t >= T.crack ? 1 : 0} reveal={all < 1 ? {x: TB.x, y: TB.y + 100, r: rR + all * 1600} : undefined} id="c7s12c" />
      {t >= T.ripple && [0, 1, 2].map((i) => {
        const fx = lerp(2050, -150, clamp01((t - T.ripple - i * 0.25) / 3.2));
        return <Fish key={i} x={fx + i * 120} y={250 + i * 110} s={0.9 - i * 0.12} t={t} o={0.75 * all} ph={i * 2.1} />;
      })}
      <Explorer t={t} c={c} />
      {(() => { const yo = flyOut(t, T.yrOut, 0, -1, 0.3); return yo.o > 0 ? <g transform={`translate(0 ${yo.dy})`} opacity={yo.o}><YearBadge t={t} at={T.year} year={2005} x={1560} y={330} label="سنة" id="c7s11yr" size={110} /></g> : null; })()}
      <Glow x={TB.x} y={TB.y} rx={700} ry={330} color="#57D9FA" o={0.35 * clamp01((t - T.crack) / 0.4)} id="c7s12g" />
      <RuleTablet t={t} id="c7-rule12" x={TB.x} y={TB.y} w={TB.w} h={TB.h} text="لا بحر قريب، ولا نهر" truth="كانت قاع بحر" textSize={86} at={T.drop} crackAt={T.crack} flipAt={T.flip} stone="sand" glow="#9BEBFF" />
      <RevealRing t={t} at={T.flip} x={TB.x} y={TB.y} r={460} color="#F5D27A" boom={false} />
    </g>
  );
};

export const S13: React.FC<{t: number}> = ({t}) => {
  const c = plateCam(t, S13K);
  const crouch = ease.inOut(clamp01((t - T.crouch) / 0.35));
  const [sx, sy] = c.pt(0.22, 0.7);
  const gk = ease.inOut(clamp01((t - T.ghost) / 1.6));
  const gx = lerp(sx, sx + 760, gk), gy = lerp(sy, sy - 360, gk);
  const go = clamp01((t - T.ghost) / 0.35);
  cueSfx('sparkle', 'c7-s13-ghost', t >= T.ghost && t < T.ghost + 0.3, sx, {at: T.ghost, hit: 0.3, gain: 0.7});
  const words = [{w: 'كان', at: T.ghost}, {w: 'عنده', at: T.ghost + 0.3}, {w: 'رِجُول', at: T.legs2 + 0.1, tone: 'gold' as const}];
  const tw = words.reduce((a, w) => a + textWidth(w.w, 130), 0) + 2 * 26;
  return (
    <g>
      <Plate t={t} keys={S13K} src={BG('wadi-hitan')} id="c7s13" />
      <PlateFx t={t} kind="dust" density={0.8} seed={14} />
      <Caustics t={t} o={0.55} id="c7s13c" />
      <Explorer t={t} c={c} crouch={crouch} />
      {go > 0 && (
        <g opacity={0.62 * go} style={{filter: 'drop-shadow(0 0 16px #57D9FA) drop-shadow(0 0 34px #57D9FA)'}}>
          <WhaleSkeleton t={t} id="c7s13ghost" x={gx} y={gy} s={0.42 * (1 + 0.15 * gk)} flesh={{at: T.ghost - 2, to: T.ghost - 1.9}} legsAt={T.legs2} swim />
        </g>
      )}
      <WordPop t={t} id="c7s13w" y={150} size={130} right={960 + tw / 2} words={words} />
    </g>
  );
};

// ================================================================= S14 · 418.81 · the GLOBE (pin 6) → turn to Mauritania → the camera rises
const ARTAR: Record<string, number> = {'wahbah-crater-tile': 1.337, 'darvaza-fire-tile': 1.275, 'natron-lake-tile': 1.319, 'dragon-blood-tree': 1.064, 'dallol-pools-tile': 1.184, 'whale-fossil': AR.fossil};
const ART = (n: string) => ({src: EL(n), ar: ARTAR[n] ?? 1.3});
const STATIONS: GlobeStation[] = [
  {id: 'wahbah', lon: WB.lon, lat: WB.lat, name: WB.name, at: 0, icon: ART(WB.icon), rule: {at: 0}},
  {id: 'darvaza', lon: DV.lon, lat: DV.lat, name: DV.name, at: DV.at as number, icon: ART(DV.icon), rule: {at: DV.chipAt as number}, routeFrom: 'wahbah'},
  {id: 'natron', lon: NT.lon, lat: NT.lat, name: NT.name, at: NT.at as number, icon: ART(NT.icon), rule: {at: NT.chipAt as number}, routeFrom: 'darvaza'},
  {id: 'socotra', lon: SQ.lon, lat: SQ.lat, name: SQ.name, at: SQ.at as number, icon: ART(SQ.icon), rule: {at: SQ.chipAt as number}, routeFrom: 'natron'},
  {id: 'dallol', lon: DL.lon, lat: DL.lat, name: DL.name, at: DL.at as number, icon: ART(DL.icon), rule: {at: DL.chipAt as number}, routeFrom: 'socotra'},
  {id: 'hitan', lon: HT.lon, lat: HT.lat, name: HT.name, at: T.pin, icon: ART(HT.icon), rule: {at: T.chip}, routeFrom: 'dallol', glow: GOLD},
  // positions only (not dropped here): the next stop + the old sea over North Africa
  {id: 'richat', lon: RC.lon, lat: RC.lat, name: RC.name, at: 9999},
  {id: 'sea', lon: 18, lat: 28, name: '', at: 9999},
];
const GP: Omit<GlobeBoardProps, 't'> = {
  id: 'c7-globe', x: 1120, y: 500, r: 330, stations: STATIONS, labels: 'focus', camStart: T.s14,
  mystery: {lon: GLOBE.mystery.lon, lat: GLOBE.mystery.lat, at: GLOBE.mystery.at},
  pullUp: {at: T.pull, dur: 1.4},
  focus: [
    {at: T.prevTurn, lon: HT.lon - 4, lat: HT.lat - 2, zoom: 1.2, dur: 1.1},
    {at: T.route, id: 'hitan', dur: 0.9},
    {at: T.turn, id: 'richat', dur: 1.2},
  ],
};
const camParts = (t: number) => {
  const m = /scale\(([-\d.]+)\) translate\(([-\d.]+) ([-\d.]+)\)/.exec(globeCamT(t, {t, ...GP}));
  return m ? {z: +m[1], tx: +m[2], ty: +m[3]} : {z: 1, tx: 0, ty: 0};
};
const toScreen = (t: number, p: P2): P2 => {
  const c = camParts(t);
  return [960 + c.z * (p[0] + c.tx), 540 + c.z * (p[1] + c.ty)];
};
const TAB14 = {x: 1560, y: 770, w: 560};
const Tablet14: React.FC<{t: number}> = ({t}) => {
  if (t >= T.chip + 0.02) return null;
  const pinP = globePinXY(T.chip, {t: T.chip, ...GP}, 'hitan');
  const land = pinP ? toScreen(T.chip, [pinP[0] + 120, pinP[1] - 66 - 104 - 76 + 26]) : ([1300, 300] as P2);
  const z = camParts(T.chip).z;
  const h = TAB14.w * (300 / 1000);
  return (
    <RuleTablet t={t} id="c7-rule14" x={TAB14.x} y={TAB14.y} w={TAB14.w} h={h} text="لا بحر قريب، ولا نهر" truth="كانت قاع بحر" textSize={64}
      crackAt={T.crack} flipAt={T.flip} stone="sand" flyTo={{x: land[0], y: land[1], at: T.fly, s: (78 * z) / TAB14.w, dur: T.chip - T.fly}} />
  );
};
export const S14: React.FC<{t: number}> = ({t}) => {
  const sp = globePinXY(t, {t, ...GP}, 'sea');
  const rp = globePinXY(t, {t, ...GP}, 'richat');
  const z = camParts(t).z;
  const seaIn = ease.out(clamp01((t - T.seaTint) / 0.5));
  const seaK = seaIn * (1 - ease.inOut(clamp01((t - T.seaGone + 0.3) / 0.6)));
  cueSfx('water', 'c7-s14-sea', t >= T.seaTint && t < T.seaTint + 0.3, 1000, {at: T.seaTint, hit: 0.3, gain: 0.6});
  let sea: React.ReactNode = null, ghost: React.ReactNode = null;
  if (sp && seaK > 0.01) {
    const [sx, sy] = toScreen(t, sp);
    sea = (
      <g>
        <ellipse cx={sx} cy={sy} rx={240 * z * seaK} ry={120 * z * seaK} fill="#2E8BE8" opacity={0.45} stroke="#9BEBFF" strokeWidth={5} />
        <ellipse cx={sx - 40 * z} cy={sy - 30 * z} rx={90 * z * seaK} ry={28 * z * seaK} fill="#BFF4FF" opacity={0.3} />
      </g>
    );
  }
  if (rp && t >= T.ghostPin && t < T.pull + 0.3) {
    const [gx, gy] = toScreen(t, rp);
    const fl = 0.45 + 0.35 * Math.max(0, Math.sin((t - T.ghostPin) * 9)) * Math.exp(-(t - T.ghostPin) * 1.2) + 0.15 * Math.sin(t * 3);
    const o = ease.out(clamp01((t - T.ghostPin) / 0.3)) * (1 - clamp01((t - T.pull) / 0.3)) * fl;
    ghost = <g transform={`translate(${gx} ${gy})`} opacity={o}><PinMark color="#8A8DA6" s={0.9 * z} q="؟" /></g>;
  }
  cueSfx('whoosh', 'c7-s14-turn', t >= T.turn && t < T.turn + 0.3, 1120, {at: T.turn, hit: 0.5, gain: 0.7}); // the globe turns west
  cueSfx('tease', 'c7-s14-ghost', t >= T.ghostPin && t < T.ghostPin + 0.3, 700, {at: T.ghostPin, hit: 0.15, gain: 0.7});
  return (
    <g>
      <GlobeScene t={t} {...GP} />
      {sea}
      {ghost}
      <Tablet14 t={t} />
    </g>
  );
};

