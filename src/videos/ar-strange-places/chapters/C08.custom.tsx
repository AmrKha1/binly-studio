// Custom shots for C08 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C08 · عين الصحراء — neon Sahara map → the rings drawn from above (RichatGround) → the eye looks at the sky → 40 km +
// the SUV + half an hour → ground level: just rocks → ★ the rise: the eye OPENS → orbit → porthole → Wahbah = the Eye →
// the meteor myth struck again → the eroded dome → GLOBE (pin 7, the tablet cracks: «من الفضاء أوضح»).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, lerp, pressIn, rand} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {W, H} from '../../../kit/theme';
import {GlowText, GridFloor, NPill, NightSky, RevealRing, Sparkle, WordPop, textWidth} from '../../../kit/night';
import {Bubble, Flash, HeroObject, Mark} from '../../../kit/night-fx';
import {StoryPerson} from '../../../kit/night-worlds';
import {SpaceWorld, Earth} from '../../../kit/night-space';
import {Callout, Measure} from '../../../kit/night-story';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {NightMap, nightProj} from '../../../kit/night-maps';
import {move, moveTo} from '../../../kit/night-scenes';
import {globeProject} from '../../../kit/depth';
import {cueSfx} from '../../../kit/sfx';
import {EarthSlice, GlobeScene, GlobeBoardProps, GlobeStation, RuleTablet, globeCamT, globePinXY, sliceAnchors} from '../shared';
import {OUT, popAt} from '../shared/util';
import GLOBE from '../../../../videos/ar-strange-places/globe.json';

// ---------------------------------------------------------------- the globe data
type GStation = (typeof GLOBE.stations)[number] & {chipAt?: number; flyAt?: number; crackAt?: number; flipAt?: number; pullUp?: number; routeAt?: number; at: number | null};
const st = (id: string) => GLOBE.stations.find((s) => s.id === id) as GStation;
const HT = st('hitan'), DL = st('dallol'), SQ = st('socotra'), NT = st('natron'), DV = st('darvaza'), WB = st('wahbah'), RC = st('richat');

// ---------------------------------------------------------------- times (ALL absolute — the director shifts them by Δ)
const T = {
  s1: 428.18, title: 428.36, title2: 428.61, mrt: 429.64, sahara: 430.76, q: 432.3, // «عين الصحراء · في موريتانيا، وسط الصحراء الكبرى، فيه شي غريب»
  s2: 433.47, r1: 433.47, r2: 434.69, r3: 436.09, r4: 437.17, //                     «دوائر صخرية، دائرة داخل دائرة داخل دائرة»
  s3: 437.65, eye: 438.55, tilt: 439.33, //                                          «كأنها عين ضخمة تطالع في السماء»
  s4: 440.19, measure: 440.76, n40: 441.29, car: 443.11, watch: 444.49, half: 445.63, arrive: 447.27, // «عرضها تقريبًا 40 كيلو… قريب نُص ساعة… من طرف لطرف»
  s5: 447.97, rule: 448.79, stop: 449.12, q5: 450.31, rocks: 451.42, hills: 452.11, grey: 452.99, // «لو وقفت جنبها، ما راح تفهم… صخور وتلال عادية، وبس»
  s6: 453.69, dive: 454.3, clouds: 455.11, open: 455.89, earth: 456.51, earthEnd: 457.81, // «شكلها الحقيقي ما يبان إلا من فوق»
  s7: 457.87, glint: 458.85, mark: 459.59, astro: 460.43, //                         «من أول الرحلات للفضاء، صارت علامة يعرفها رُوّاد الفضاء»
  s8: 461.21, lean: 462.61, slide: 463.33, lock: 463.85, pin8: 464.95, //              «يمرّون فوق الصحراء، يشوفون هالعين، ويعرفون وين هم بالضبط»
  s9: 465.45, wahbah: 465.99, eyeTile: 466.41, same: 466.71, //                        «وتذكر الوعبة؟ نفس السالفة»
  s10: 467.37, think: 468.57, meteor: 469.59, dash: 470.85, strike: 471.33, //       «العلماء… حسبوها من ضربة نيزك، بسبب شكلها الدائري. بس…»
  s11: 472.29, layers: 473.59, erode: 474.57, years: 475.25, wind: 476.63, bowls: 477.25, down: 478.44, flick: 479.31, // «قبة صخرية قديمة… لين صار شكلها كده»
  s12: 479.89, // «يعني عندك شي بهالحجم على كوكبنا، تشوفه من الفضاء أوضح من إنك تشوفه وإنت واقف عليه»
  route: RC.routeAt as number, pin: RC.at as number, rise: 481.75, crack: RC.crackAt as number, flip: RC.flipAt as number, fly: 484.67, chip: RC.chipAt as number,
  prevFocus: 373.56, // C07's globe focus on Wadi Al-Hitan (the S12 globe starts from that view)
};

const SLUG = 'ar-strange-places';
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const BG = (n: string) => `${SLUG}/bg/${n}.jpg`;
const AR = {eye: 1.264, wahbah: 1.337, meteor: 1.009, astro: 0.747};
const GOLD = '#FCC018', CYAN = '#57D9FA';
type P2 = [number, number];
const pill = (t: number, at: number) => (t - at) / 0.3;
const camT = (cx: number, cy: number, z: number, sx = 960, sy = 540, zy = z) => `translate(${sx} ${sy}) scale(${z.toFixed(4)} ${zy.toFixed(4)}) translate(${-cx} ${-cy})`;
const GLOW_GOLD = 'drop-shadow(0 0 8px #FCC018) drop-shadow(0 0 22px #FCC018aa)';

// ---------------------------------------------------------------- local helpers
/** a generated image centred at x,y (h tall) */
const Pic: React.FC<{src: string; x: number; y: number; h: number; ar: number; o?: number; rot?: number; filter?: string; id: string}> = ({src, x, y, h, ar, o = 1, rot = 0, filter, id}) => {
  if (o <= 0.001) return null;
  const w = h * ar;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o} {...lb('object', id)}>
      <foreignObject x={-w / 2 - 40} y={-h / 2 - 40} width={w + 80} height={h + 80}>
        <div style={{position: 'relative', width: w + 80, height: h + 80}}>
          <Img src={staticFile(src)} style={{position: 'absolute', left: 40, top: 40, width: w, height: h, filter: filter ?? 'drop-shadow(0 8px 8px rgba(0,0,0,0.45))'}} />
        </div>
      </foreignObject>
    </g>
  );
};

/** a golden map pin (teardrop) with its tip at 0,0 */
const PinMark: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={4} rx={20} ry={7} fill="#000000" opacity={0.3} />
    <path d="M0 0 C-10 -24 -34 -40 -34 -66 A34 34 0 1 1 34 -66 C34 -40 10 -24 0 0 Z" fill={GOLD} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <circle cx={0} cy={-66} r={13} fill="#FFFFFF" stroke={OUT} strokeWidth={4} />
  </g>
);

// ================================================================= RichatGround — the Eye of the Sahara from ABOVE
// Local coordinates: the rings' centre at 0,0, outer ring radius 450 (Ø 900). Wrap it in a camera transform.
const RINGS = [450, 332, 218, 112];
const BAND = [48, 42, 36, 30];
const VALLEY = ['#EDCB8C', '#E3BA76', '#EECF93', '#E6BE7C'];
/** radius wobble of ring i at angle a (smooth, large scale) */
const wob = (i: number, a: number) => 1 + 0.028 * Math.sin(3 * a + i * 1.7) + 0.016 * Math.sin(5 * a + i * 3.1) + 0.01 * Math.sin(11 * a + i * 5.3);
/** rough edge (small scale) */
const rough = (i: number, a: number, side: number) => 5 * Math.sin(23 * a + i * 2 + side) + 3 * Math.sin(41 * a + i * 7 + side * 2) + 2 * Math.sin(67 * a + side * 3);
const pt = (r: number, a: number) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
const ringD = (i: number, dr = 0) => {
  const N = 120;
  return 'M' + Array.from({length: N}, (_, k) => { const a = (k / N) * Math.PI * 2; return pt(RINGS[i] * wob(i, a) + dr, a); }).join(' L') + ' Z';
};
const RING_D = RINGS.map((_, i) => ringD(i));
/** the ridge of ring i as broken rock segments (tapered ends, rough edges) */
const SEGS = RINGS.map((_, i) => {
  const n = 3 + (i % 2);
  const start = rand(i * 13.7) * Math.PI * 2;
  const out: {d: string; cracks: string}[] = [];
  for (let s = 0; s < n; s++) {
    const gap = 0.16 + rand(i * 7 + s * 3.3) * 0.22;
    const a0 = start + (s / n) * Math.PI * 2 + gap / 2, a1 = start + ((s + 1) / n) * Math.PI * 2 - gap / 2;
    const M = 40;
    const outer: string[] = [], inner: string[] = [];
    for (let k = 0; k <= M; k++) {
      const a = lerp(a0, a1, k / M);
      const taper = Math.pow(Math.sin(Math.PI * (k / M)), 0.35);
      const rc = RINGS[i] * wob(i, a), hw = (BAND[i] / 2) * taper;
      outer.push(pt(rc + hw + rough(i, a, 1) * taper, a));
      inner.push(pt(rc - hw - rough(i, a, 2) * taper * 0.7, a));
    }
    const d = 'M' + outer.join(' L') + ' L' + inner.reverse().join(' L') + ' Z';
    const cracks = Array.from({length: Math.floor((a1 - a0) / 0.22)}, (_, k) => {
      const a = a0 + 0.12 + k * 0.22 + rand(i * 5 + k) * 0.06, rc = RINGS[i] * wob(i, a);
      return `M${pt(rc - BAND[i] * 0.42, a)} L${pt(rc + BAND[i] * 0.4, a + 0.02)}`;
    }).join(' ');
    out.push({d, cracks});
  }
  return out;
});
/** fine dune ripples inside the valleys */
const RIPPLES = RINGS.map((_, i) => ringD(i, -BAND[i] / 2 - 16));
/** the wider desert: dark plateaus, dune crescents, dry wadis */
const blob = (cx: number, cy: number, r: number, seed: number) => {
  const N = 40;
  return 'M' + Array.from({length: N}, (_, k) => {
    const a = (k / N) * Math.PI * 2;
    const rr = r * (1 + 0.25 * Math.sin(2 * a + seed) + 0.12 * Math.sin(5 * a + seed * 2) + 0.05 * Math.sin(13 * a + seed));
    return `${(cx + Math.cos(a) * rr * 1.3).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`;
  }).join(' L') + ' Z';
};
const PLATEAUS = [[-1150, -620, 360, 1], [1250, -700, 420, 2], [1350, 760, 380, 3], [-1300, 700, 400, 4], [-200, -1300, 420, 5], [300, 1350, 440, 6], [-1900, 0, 380, 7], [1950, 60, 400, 8]].map(([x, y, r, s]) => blob(x, y, r, s));
const DUNES = Array.from({length: 46}, (_, i) => {
  const a = rand(i * 3.7) * Math.PI * 2, d = 640 + rand(i * 5.1) * 1500;
  const x = Math.cos(a) * d, y = Math.sin(a) * d, s = 0.6 + rand(i * 2.3) * 0.8;
  return `M${(x - 60 * s).toFixed(0)} ${y.toFixed(0)} Q${x.toFixed(0)} ${(y - 46 * s).toFixed(0)} ${(x + 60 * s).toFixed(0)} ${y.toFixed(0)} Q${x.toFixed(0)} ${(y - 18 * s).toFixed(0)} ${(x - 60 * s).toFixed(0)} ${y.toFixed(0)} Z`;
});
const RIPPLE_LINES = Array.from({length: 40}, (_, i) => {
  const y0 = -2600 + i * 130;
  const pts: string[] = [];
  for (let x = -2800; x <= 2800; x += 140) pts.push(`${x} ${(y0 + 22 * Math.sin(x / 260 + i * 1.7) + 9 * Math.sin(x / 90 + i)).toFixed(1)}`);
  return 'M' + pts.join(' L');
});
const WADIS = [[0.4, 1], [2.3, 2], [4.1, 3]].map(([a0, s]) => {
  const pts: string[] = [];
  for (let k = 0; k <= 30; k++) {
    const d = 520 + k * 60, a = a0 + 0.25 * Math.sin(k * 0.45 + s) + k * 0.01;
    pts.push(pt(d, a));
  }
  return 'M' + pts.join(' L');
});
const SPECKS = Array.from({length: 260}, (_, i) => {
  const a = rand(i * 3.1 + 1) * Math.PI * 2, d = Math.sqrt(rand(i * 5.7 + 2)) * 1900;
  return {x: Math.cos(a) * d, y: Math.sin(a) * d, r: 3 + rand(i * 7.3) * 8};
});
// a few bigger dark rocks near the explorer (seen up close at the start of the rise)
const NEAR = Array.from({length: 26}, (_, i) => ({x: 520 + (rand(i * 9.1) - 0.5) * 240, y: 40 + (rand(i * 4.3) - 0.5) * 150, r: 3 + rand(i * 2.2) * 7}));
const EXP_P: P2 = [528, 44]; // the explorer's spot (just outside the outer ridge)

type RGProps = {t: number; id: string; ringsAt?: number[]; eye?: number; open?: number; glow?: number; explorer?: number};
/** eye: the gold almond outline drawn on (0..1) · open: the lids part (0 closed line … 1 open) · glow: the rings glow warm */
const RichatGround: React.FC<RGProps> = ({t, id, ringsAt, eye = 0, open, glow = 0, explorer = 0}) => {
  const rk = (i: number) => {
    if (!ringsAt) return {draw: 1, rock: 1};
    const e = t - ringsAt[i];
    return {draw: ease.inOut(clamp01(e / 0.5)), rock: ease.inOut(clamp01((e - 0.35) / 0.45))};
  };
  const LW = 880, LH = 560;
  const lid = (sgn: number, k: number) => `M${-LW} 0 Q0 ${sgn * 2 * LH * k} ${LW} 0`;
  const g = uid('c8rg', id);
  return (
    <g>
      <defs>
        <linearGradient id={g + 'rock'} gradientUnits="userSpaceOnUse" x1={-500} y1={-500} x2={500} y2={500}>
          <stop offset="0" stopColor="#8A6A55" />
          <stop offset="0.45" stopColor="#5E4334" />
          <stop offset="1" stopColor="#3A271E" />
        </linearGradient>
        <radialGradient id={g + 'dome'}>
          <stop offset="0" stopColor="#FBEAC4" />
          <stop offset="1" stopColor="#E6BE7C" />
        </radialGradient>
        <radialGradient id={g + 'basin'}>
          <stop offset="0.55" stopColor="#E3B573" stopOpacity="1" />
          <stop offset="1" stopColor="#D39C5C" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* the wider desert */}
      <rect x={-3200} y={-3200} width={6400} height={6400} fill="#CF9757" />
      {RIPPLE_LINES.map((d, i) => <path key={i} d={d} fill="none" stroke={i % 2 ? '#BE8648' : '#E0AE6C'} strokeWidth={5} opacity={0.45} />)}
      {PLATEAUS.map((d, i) => (
        <g key={i}>
          <path d={d} fill="#2A1A12" opacity={0.35} transform="translate(14 18)" />
          <path d={d} fill="#6E4A36" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
          <path d={d} fill="#8E6650" transform="translate(-8 -10) scale(0.94)" opacity={0.7} />
        </g>
      ))}
      {WADIS.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="#A8743F" strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" opacity={0.7} />
          <path d={d} fill="none" stroke="#6A4430" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      {DUNES.map((d, i) => <path key={i} d={d} fill="#E7B877" stroke="#A8743F" strokeWidth={3} opacity={0.85} />)}
      {SPECKS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#5A3A26" opacity={0.5} />)}
      <circle r={640} fill={`url(#${g}basin)`} />
      {/* valleys (pale sand + ripples), outer → inner */}
      {RING_D.map((d, i) => {
        const q = rk(i);
        return (
          <g key={i} opacity={q.rock}>
            <path d={d} fill={VALLEY[i]} />
            <path d={RIPPLES[i]} fill="none" stroke="#CFA062" strokeWidth={3} opacity={0.6} />
            <path d={ringD(i, -BAND[i] / 2 - 34)} fill="none" stroke="#D9AC6C" strokeWidth={2.5} opacity={0.5} />
          </g>
        );
      })}
      <circle r={74} fill={`url(#${g}dome)`} stroke="#C99A5E" strokeWidth={4} opacity={rk(3).rock} />
      {/* the rock ridges: shadow → rock (lit top-left, dark bottom-right) → cracks */}
      {SEGS.map((segs, i) => {
        const q = rk(i);
        return (
          <g key={i}>
            <g opacity={q.rock}>
              {segs.map((s, k) => <path key={'s' + k} d={s.d} fill="#1E120C" opacity={0.45} transform="translate(9 12)" />)}
              {segs.map((s, k) => <path key={'r' + k} d={s.d} fill={`url(#${g}rock)`} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />)}
              {segs.map((s, k) => <path key={'c' + k} d={s.cracks} fill="none" stroke="#24160F" strokeWidth={3} strokeLinecap="round" opacity={0.8} />)}
            </g>
            {q.draw > 0 && q.rock < 1 && (
              <path d={RING_D[i]} fill="none" stroke={GOLD} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={`${q.draw} 1`} opacity={1 - q.rock * 0.9} style={{filter: GLOW_GOLD}} />
            )}
          </g>
        );
      })}
      {NEAR.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#3A2418" opacity={0.7} />)}
      {/* the rings glow warm (the eye is open) */}
      {glow > 0 && (
        <g opacity={glow} style={{filter: GLOW_GOLD}}>
          {RING_D.map((d, i) => <path key={i} d={d} fill="none" stroke="#FFD86A" strokeWidth={8 - i} opacity={0.9 - i * 0.12} />)}
        </g>
      )}
      {/* the explorer: a tiny dot with a gold ring */}
      {explorer > 0 && (
        <g transform={`translate(${EXP_P[0]} ${EXP_P[1]})`} opacity={explorer}>
          <circle r={13} fill="none" stroke={GOLD} strokeWidth={3.5} style={{filter: GLOW_GOLD}} />
          <circle r={5} fill="#1A1330" />
        </g>
      )}
      {/* the eye outline: traced on (S3) or lids opening (S6) */}
      {eye > 0 && (
        <g style={{filter: GLOW_GOLD}}>
          <path d={lid(-1, 1)} fill="none" stroke={GOLD} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={`${eye} 1`} />
          <path d={lid(1, 1)} fill="none" stroke={GOLD} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={`${eye} 1`} />
        </g>
      )}
      {open !== undefined && open > 0 && (
        <g style={{filter: GLOW_GOLD}}>
          <path d={lid(-1, open)} fill="none" stroke={GOLD} strokeWidth={12} strokeLinecap="round" />
          <path d={lid(1, open)} fill="none" stroke={GOLD} strokeWidth={12} strokeLinecap="round" />
          <circle r={RINGS[3] + 10} fill="none" stroke="#FFE7A0" strokeWidth={10} opacity={open} />
        </g>
      )}
      <rect x={-3200} y={-3200} width={6400} height={6400} fill="none" {...lb('object', id)} />
    </g>
  );
};


/** dusk-violet vignette over a ground (screen space) */
const DuskVignette: React.FC<{id: string; o?: number}> = ({id, o = 1}) => {
  const g = uid('c8vig', id);
  return (
    <g opacity={o}>
      <defs>
        <radialGradient id={g} cx="0.5" cy="0.5" r="0.72">
          <stop offset="0.5" stopColor="#1E0B4A" stopOpacity="0" />
          <stop offset="1" stopColor="#14063A" stopOpacity="0.72" />
        </radialGradient>
      </defs>
      <rect x={-20} y={-20} width={W + 40} height={H + 40} fill={`url(#${g})`} />
    </g>
  );
};

// ================================================================= S1 · 428.18 · «عين الصحراء · في موريتانيا، وسط الصحراء الكبرى، فيه شي غريب»
const MAP = {region: [[-20, 8], [40, 36]] as [[number, number], [number, number]]};
const RICHAT: P2 = [-11.4, 21.12];
const SAHARA = [732, 466, 12, 562, 434, 818, 148, 729, 788, 504];
export const S1: React.FC<{t: number}> = ({t}) => {
  const proj = nightProj(MAP.region, W, H, 0, 0);
  const rp = proj(RICHAT[0], RICHAT[1]) as P2;
  const sp = proj(12, 24) as P2, mp = proj(-10.5, 20.3) as P2;
  const z = lerp(1, 1.18, ease.inOut(clamp01((t - T.q) / 1.2)));
  const toS = (p: P2): P2 => [rp[0] + (p[0] - rp[0]) * z, rp[1] + (p[1] - rp[1]) * z];
  const qq = popAt(t, T.q);
  const pulse = t >= T.q ? 1 + 0.08 * Math.sin((t - T.q) * 5) : 1;
  cueSfx('thump', 'c8-s1-q', t >= T.q && t < T.q + 0.3, rp[0], {at: T.q, hit: 0.125});
  const words = [{w: 'عين', at: T.title, tone: 'gold' as const}, {w: 'الصحراء', at: T.title2}];
  const tw = words.reduce((a, w) => a + textWidth(w.w, 120), 0) + 24;
  const ms = toS(mp), ss = toS(sp), rs = toS(rp);
  return (
    <g>
      <NightSky t={t} id="c8s1sky" stars={90} />
      <g transform={`translate(${rp[0]} ${rp[1]}) scale(${z}) translate(${-rp[0]} ${-rp[1]})`}>
        <NightMap t={t} id="c8s1map" region={MAP.region} mode="neon" neon={CYAN}
          areas={[
            {countries: [686, 270, 624, 324, 694, 430, 384, 854, 288, 566, 120, 140, 231, 232, 682, 887, 400, 376, 724, 620, 380, 204, 768, 728], fill: '#140F36'},
            {countries: [...SAHARA, 478], fill: '#2A1F66'},
            {countries: SAHARA, fill: '#B9772F', at: T.sahara, spread: [-11.4, 21.1], dur: 1.2},
            {countries: [478], fill: '#E0A04E', at: T.mrt, spread: [-10.5, 20.3], dur: 0.6},
          ]} />
        {t >= T.q && (
          <g transform={`translate(${rp[0]} ${rp[1]}) scale(${qq.s})`} opacity={qq.o}>
            <circle r={58 * pulse} fill="none" stroke={GOLD} strokeWidth={7} style={{filter: GLOW_GOLD}} />
            <circle r={46} fill="#1A1238" opacity={0.85} />
          </g>
        )}
      </g>
      {t >= T.q && (
        <g transform={`translate(${rs[0]} ${rs[1]}) scale(${qq.s})`} opacity={qq.o}>
          <GlowText text="؟" x={0} y={4} size={80} tone="gold" id="c8s1q" />
        </g>
      )}
      <NPill text="موريتانيا" x={ms[0] - 40} y={ms[1] + 120} size={52} kind="white" id="c8s1mrt" p={pill(t, T.mrt + 0.1)} />
      <NPill text="الصحراء الكبرى" x={ss[0]} y={ss[1]} size={48} kind="white" id="c8s1sah" p={pill(t, T.sahara + 0.25)} />
      <WordPop t={t} id="c8s1title" y={150} size={120} right={960 + tw / 2} words={words} />
    </g>
  );
};

// ================================================================= S2 · 433.47 · «دوائر صخرية، دائرة داخل دائرة داخل دائرة»
const RINGS_AT = [T.r1, T.r2, T.r3, T.r4];
export const S2: React.FC<{t: number}> = ({t}) => {
  RINGS_AT.forEach((a, i) => cueSfx('tick', `c8-s2-ring${i}`, t >= a && t < a + 0.3, 960, {at: a, hit: 0.45}));
  return (
    <g>
      <g transform={camT(0, 0, 1)}>
        <RichatGround t={t} id="c8s2g" ringsAt={RINGS_AT} />
      </g>
      <DuskVignette id="c8s2v" />
    </g>
  );
};

// ================================================================= S3 · 437.65 · «كأنها عين ضخمة تطالع في السماء»
export const S3: React.FC<{t: number}> = ({t}) => {
  const z = lerp(1, 1.25, ease.inOut(clamp01((t - T.s3) / 0.8)));
  const eye = ease.inOut(clamp01((t - T.eye) / 0.4));
  const k = ease.inOut(clamp01((t - T.tilt) / 0.6));
  const hz = lerp(-20, 300, k); // the far edge of the ground (horizon)
  const c = uid('c8s3', 'clip');
  return (
    <g>
      <NightSky t={t} id="c8s3sky" stars={120} />
      {k > 0 && <rect x={0} y={hz - 26} width={W} height={52} fill="#F2A94A" opacity={0.35 * k} style={{filter: 'blur(14px)'}} />}
      <defs>
        <clipPath id={c}><rect x={-10} y={hz} width={W + 20} height={H - hz + 20} /></clipPath>
      </defs>
      <g clipPath={`url(#${c})`}>
        <g transform={`translate(960 1080) scale(1 ${lerp(1, 0.6, k)}) translate(-960 -1080)`}>
          <g transform={camT(0, 0, z)}>
            <RichatGround t={t} id="c8s3g" eye={eye} />
          </g>
        </g>
        <DuskVignette id="c8s3v" />
      </g>
      <RevealRing t={t} at={T.eye + 0.2} x={960} y={540} r={170} boom={false} />
    </g>
  );
};

// ================================================================= S4 · 440.19 · «عرضها تقريبًا 40 كيلو… بالسيارة… قريب نُص ساعة… من طرف لطرف»
const G4 = {x: 800, y: 470, z: 0.8};
const SuvTop: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...lb('object', 'c8suv')}>
    <rect x={-58} y={-30} width={120} height={66} rx={18} fill="#000" opacity={0.3} transform="translate(6 8)" />
    <rect x={-62} y={-33} width={124} height={66} rx={18} fill="#FFFFFF" stroke={OUT} strokeWidth={6} style={{filter: GLOW_GOLD}} />
    <path d="M-44 -26 Q-54 0 -44 26 L-26 22 Q-32 0 -26 -22 Z" fill="#1E2A44" stroke={OUT} strokeWidth={3} />
    <rect x={-18} y={-22} width={56} height={44} rx={8} fill="#E3E6EE" stroke="#9AA0B4" strokeWidth={3} />
    {[-12, 0, 12].map((d) => <line key={d} x1={-12} y1={d} x2={32} y2={d} stroke="#8A90A6" strokeWidth={3} />)}
    <path d="M44 -24 L54 -18 L54 18 L44 24 Z" fill="#1E2A44" />
  </g>
);
const Stopwatch: React.FC<{x: number; y: number; r: number; k: number}> = ({x, y, r, k}) => {
  const a = -Math.PI / 2 + k * Math.PI * 2 * 0.5; // reaches the HALF mark at k = 1
  const fill = k > 0.002 ? `M0 0 L0 ${-r * 0.82} A${r * 0.82} ${r * 0.82} 0 0 1 ${(Math.cos(a) * r * 0.82).toFixed(1)} ${(Math.sin(a) * r * 0.82).toFixed(1)} Z` : '';
  return (
    <g transform={`translate(${x} ${y})`} {...lb('object', 'c8watch')}>
      <rect x={-r * 0.18} y={-r * 1.32} width={r * 0.36} height={r * 0.3} rx={6} fill={GOLD} stroke={OUT} strokeWidth={5} />
      <circle r={r} fill={GOLD} stroke={OUT} strokeWidth={7} style={{filter: GLOW_GOLD}} />
      <circle r={r * 0.86} fill="#FFFFFF" stroke={OUT} strokeWidth={4} />
      {fill && <path d={fill} fill={GOLD} opacity={0.75} />}
      {Array.from({length: 12}, (_, i) => {
        const b = (i / 12) * Math.PI * 2;
        return <line key={i} x1={Math.cos(b) * r * 0.7} y1={Math.sin(b) * r * 0.7} x2={Math.cos(b) * r * 0.8} y2={Math.sin(b) * r * 0.8} stroke={OUT} strokeWidth={i % 3 ? 3 : 6} />;
      })}
      <line x1={0} y1={0} x2={Math.cos(a) * r * 0.72} y2={Math.sin(a) * r * 0.72} stroke={OUT} strokeWidth={8} strokeLinecap="round" />
      <circle r={10} fill={OUT} />
    </g>
  );
};
export const S4: React.FC<{t: number}> = ({t}) => {
  const R = RINGS[0] * G4.z, x0 = G4.x - R, x1 = G4.x + R;
  const carDur = T.arrive + 0.04 - T.car;
  const carX = (tt: number) => moveTo(tt, T.car, x1 + 10, x0 - 10, carDur);
  const cx = carX(t);
  const cq = popAt(t, T.car);
  const wq = popAt(t, T.watch);
  const wk = ease.inOut(clamp01((t - T.watch) / (T.arrive + 0.04 - T.watch)));
  const gk = ease.out(clamp01((t - T.measure) / 0.4));
  const puff = clamp01((t - T.arrive) / 0.7);
  cueSfx('swoosh', 'c8-s4-car', t >= T.car && t < T.car + 0.3, x1, {at: T.car, hit: 0.15, gain: 0.7});
  cueSfx('pop', 'c8-s4-watch', t >= T.watch && t < T.watch + 0.3, 1560, {at: T.watch, hit: 0.125});
  cueSfx('ding', 'c8-s4-arrive', t >= T.arrive && t < T.arrive + 0.3, x0, {at: T.arrive, hit: 0.05});
  return (
    <g>
      <g transform={camT(0, 0, G4.z, G4.x, G4.y)}>
        <RichatGround t={t} id="c8s4g" />
      </g>
      <DuskVignette id="c8s4v" o={0.8} />
      {/* the dust trail + the SUV crossing (screen space) */}
      {t >= T.car && Array.from({length: 7}, (_, i) => {
        const px = carX(t - 0.12 * (i + 1));
        if (Math.abs(px - cx) < 30) return null;
        return <circle key={i} cx={px + 50} cy={G4.y + Math.sin(i * 2.1) * 10} r={16 + i * 4} fill="#F3D3A0" opacity={0.5 - i * 0.06} />;
      })}
      {t >= T.car && <g opacity={cq.o}><SuvTop x={cx} y={G4.y} s={cq.s} /></g>}
      {puff > 0 && puff < 1 && [0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2 + 0.4;
        return <circle key={i} cx={x0 - 20 + Math.cos(a) * 70 * ease.out(puff)} cy={G4.y + Math.sin(a) * 45 * ease.out(puff)} r={26 * (1 - puff * 0.5)} fill="#F6DDB0" opacity={0.8 * (1 - puff)} />;
      })}
      {/* the width: guides + measure */}
      {gk > 0 && (
        <g opacity={gk}>
          {[x0, x1].map((x) => <line key={x} x1={x} y1={G4.y} x2={x} y2={lerp(G4.y, 895, gk)} stroke="#FFFFFF" strokeWidth={4} strokeDasharray="14 12" opacity={0.85} />)}
        </g>
      )}
      <Measure t={t} at={T.measure} x1={x0} y1={895} x2={x1} y2={895} label="تقريبًا 40 كيلو" size={52} kind="gold" color="#FFFFFF" id="c8s4m" />
      {t >= T.watch && <g transform={`translate(1560 320) scale(${wq.s}) translate(-1560 -320)`} opacity={wq.o}><Stopwatch x={1560} y={320} r={120} k={wk} /></g>}
      <NPill text="قريب نُص ساعة" x={1560} y={540} size={52} kind="white" id="c8s4half" p={pill(t, T.half)} />
    </g>
  );
};

// ================================================================= S5 · 447.97 · «والمشكلة؟ لو وقفت جنبها، ما راح تفهم وش هي. بتشوف صخور وتلال عادية، وبس»
const PLATE5 = {at: T.s5, dur: 5.72, from: {x: 0.5, y: 0.5, s: 1.0}, to: {x: 0.5, y: 0.55, s: 1.06}};
const EXP5 = {x: 1250, y: 905, s: 0.88};
const expX = (t: number) => moveTo(t, T.s5, 2080, EXP5.x, T.stop - T.s5);
const plateZ = (t: number) => lerp(PLATE5.from.s, PLATE5.to.s, ease.inOut(clamp01((t - PLATE5.at) / PLATE5.dur)));
const onPlate = (t: number, p: P2): P2 => {
  const z = plateZ(t);
  return [960 + (p[0] - 960) * z, 540 + (p[1] - 540) * z - (z - 1) * 540 * 0.4];
};
const Explorer5: React.FC<{t: number; pose: 'walk' | 'think' | 'up' | 'idle'}> = ({t, pose}) => {
  const x = expX(t);
  return (
    <g>
      <ellipse cx={x} cy={EXP5.y + 4} rx={80} ry={15} fill="#000" opacity={0.35} />
      <StoryPerson x={x} y={EXP5.y} s={EXP5.s} t={t} id="c8exp" role="explorer" hat="safari" prop="none" rim={GOLD} pose={pose} />
    </g>
  );
};
export const S5: React.FC<{t: number}> = ({t}) => {
  const walking = t < T.stop;
  const grey = t >= T.grey;
  const rockP = onPlate(t, [515, 580]), hillP = onPlate(t, [1430, 330]);
  const headY = EXP5.y - 330 * EXP5.s - 70;
  return (
    <g>
      <PlateWorld t={t} src={BG('richat-ground')} id="c8s5plate" look="natural" {...PLATE5} />
      <PlateFx t={t} kind="dust" density={1.1} seed={8} />
      <Explorer5 t={t} pose={walking ? 'walk' : 'think'} />
      <RuleTablet t={t} id="c8-rule5" x={700} y={245} w={1000} h={290} text="لو وقفت جنبها" textSize={84} at={T.rule} stone="sand" />
      <Bubble t={t} at={T.q5} lines={['']} x={EXP5.x + 150} y={headY - 150} tx={EXP5.x - 10} ty={headY + 10} size={70}
        icon={<GlowText text="؟" x={0} y={4} size={96} tone="gold" id="c8s5q" />} out={T.grey} />
      <Callout t={t} at={T.rocks} x={rockP[0]} y={rockP[1]} lx={300} ly={480} text="صخور" kind={grey ? 'grey' : 'white'} size={52} id="c8s5rock" />
      <Callout t={t} at={T.hills} x={hillP[0]} y={hillP[1]} lx={1640} ly={190} text="تلال" kind={grey ? 'grey' : 'white'} size={52} id="c8s5hill" />
    </g>
  );
};

// ================================================================= S6 · 453.69 · ★ «شكلها الحقيقي ما يبان إلا من فوق»
const EARTH = {x: 960, y: 1300, r: 860, lat: -31, spin: 0.5};
const earthLon = (t: number) => RICHAT[0] + (t - T.s7) * EARTH.spin;
const markXY = (t: number): P2 => (globeProject([earthLon(t), EARTH.lat], EARTH.r, {x: EARTH.x, y: EARTH.y})(RICHAT[0], RICHAT[1]) ?? [960, 620]) as P2;
const EarthView: React.FC<{t: number; id: string}> = ({t, id}) => (
  <Earth t={t} x={EARTH.x} y={EARTH.y} r={EARTH.r} id={id} spin={EARTH.spin} lon={RICHAT[0] - T.s7 * EARTH.spin} lat={EARTH.lat} night={0.35} />
);
/** the eye as a small glowing gold ring mark on the planet */
const EyeMark: React.FC<{t: number; x: number; y: number; o?: number}> = ({t, x, y, o = 1}) => {
  const pu = 1 + 0.12 * Math.sin(t * 4);
  return (
    <g transform={`translate(${x} ${y}) scale(1.5)`} opacity={o} style={{filter: GLOW_GOLD}}>
      <circle r={34 * pu} fill="none" stroke={GOLD} strokeWidth={4} opacity={0.6} />
      {[24, 16, 9].map((r, i) => <circle key={i} r={r} fill="none" stroke={i ? '#FFE7A0' : GOLD} strokeWidth={3.5} />)}
    </g>
  );
};
const Wisps: React.FC<{t: number; at: number}> = ({t, at}) => {
  const e = t - at;
  if (e < 0 || e > 0.9) return null;
  return (
    <g>
      {Array.from({length: 9}, (_, i) => {
        const k = ease.in(clamp01((e - (i % 3) * 0.08) / 0.7));
        if (k <= 0) return null;
        const a = rand(i * 3.3) * Math.PI * 2;
        const d = lerp(120, 1300, k);
        const s = lerp(0.4, 2.6, k);
        return <ellipse key={i} cx={960 + Math.cos(a) * d} cy={540 + Math.sin(a) * d * 0.6} rx={260 * s} ry={70 * s} fill="#FFFFFF" opacity={0.55 * Math.sin(Math.PI * k)} style={{filter: 'blur(18px)'}} />;
      })}
    </g>
  );
};
export const S6: React.FC<{t: number}> = ({t}) => {
  // phase A — ground level: the explorer looks up, the plate drops away
  const drop = ease.in(clamp01((t - T.s6) / 0.9)) * 760;
  const aO = 1 - clamp01((t - T.dive) / 0.35);
  // phase B — the top-down rise: s 4 → 0.6 (centre: explorer → rings), then into the planet
  const rise = ease.inOut(clamp01((t - T.dive) / (T.open + 0.02 - T.dive)));
  const zRise = 4 * Math.pow(0.75 / 4, rise);
  const c: P2 = [lerp(EXP_P[0], 0, rise), lerp(EXP_P[1], 0, rise)];
  const m = ease.inOut(clamp01((t - T.earth) / (T.earthEnd - T.earth)));
  const mk = markXY(t);
  const zz = zRise * Math.pow(0.11 / 0.75, m);
  const sx = lerp(960, mk[0], m), sy = lerp(540, mk[1], m);
  const bO = clamp01((t - T.dive) / 0.35);
  const open = ease.out(clamp01((t - T.open) / 0.45));
  const maskR = lerp(3400, 640, ease.inOut(clamp01((t - T.open - 0.4) / 0.6)));
  const groundO = 1 - clamp01((m - 0.55) / 0.45);
  const earthO = ease.out(clamp01((t - T.earth) / 0.6));
  const spaceO = clamp01((t - T.open - 0.3) / 0.4);
  const mask = uid('c8s6', 'mask');
  cueSfx('whoosh', 'c8-s6-clouds', t >= T.clouds && t < T.clouds + 0.3, 960, {at: T.clouds, hit: 0.35});
  cueSfx('whoosh', 'c8-s6-dive', t >= T.dive && t < T.dive + 0.3, 960, {at: T.dive, hit: 0.2, gain: 0.6});
  return (
    <g>
      {/* behind: dusk sky (phase A) → space + the planet */}
      <NightSky t={t} id="c8s6sky" stars={120} />
      {spaceO > 0 && <g opacity={spaceO}><SpaceWorld t={t} id="c8s6space" /></g>}
      {earthO > 0 && <g opacity={earthO} transform={`translate(0 ${(1 - earthO) * 120})`}><EarthView t={t} id="c8s6earth" /></g>}
      {/* phase B — the ground from above */}
      {bO > 0 && groundO > 0 && (
        <g opacity={bO * groundO}>
          <defs>
            <radialGradient id={mask + 'g'}>
              <stop offset="0.72" stopColor="#fff" stopOpacity="1" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <mask id={mask} maskUnits="userSpaceOnUse" x={-4000} y={-4000} width={8000} height={8000}>
              <circle cx={0} cy={0} r={maskR} fill={`url(#${mask}g)`} />
            </mask>
          </defs>
          <g transform={camT(c[0], c[1], zz, sx, sy)}>
            <g mask={`url(#${mask})`}>
              <RichatGround t={t} id="c8s6g" open={open} glow={open} explorer={1 - rise * 0.8} />
            </g>
          </g>
          <DuskVignette id="c8s6v" o={(1 - spaceO) * 0.8} />
        </g>
      )}
      {m > 0.4 && <EyeMark t={t} x={mk[0]} y={mk[1]} o={clamp01((m - 0.4) / 0.4)} />}
      {/* phase A on top until the dissolve */}
      {aO > 0 && (
        <g opacity={aO}>
          <g transform={`translate(0 ${drop})`}>
            <PlateWorld t={t} src={BG('richat-ground')} id="c8s6plate" look="natural" {...PLATE5} />
            <Explorer5 t={t} pose="up" />
          </g>
        </g>
      )}
      <Wisps t={t} at={T.clouds} />
      <RevealRing t={t} at={T.open} x={960} y={540} r={460} tail />
      <Flash t={t} at={T.open} strength={0.3} />
    </g>
  );
};

// ================================================================= S7 · 457.87 · «من أول الرحلات للفضاء، صارت علامة يعرفها رُوّاد الفضاء»
const Capsule: React.FC<{glint: number}> = ({glint}) => (
  <g>
    <line x1={0} y1={-64} x2={0} y2={-112} stroke={OUT} strokeWidth={5} />
    <circle cx={0} cy={-116} r={8} fill={GOLD} stroke={OUT} strokeWidth={3} />
    <path d="M-66 60 L-28 -64 L28 -64 L66 60 Z" fill="#454B66" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-50 60 L-20 -56 L-6 -56 L-26 60 Z" fill="#6B7394" opacity={0.8} />
    <rect x={-74} y={56} width={148} height={22} rx={8} fill="#7A5A2A" stroke={GOLD} strokeWidth={4} />
    <circle cx={8} cy={0} r={20} fill="#9BEBFF" stroke={OUT} strokeWidth={5} />
    {glint > 0 && <g opacity={glint}><Sparkle x={14} y={-8} r={34} o={1} /></g>}
  </g>
);
export const S7: React.FC<{t: number}> = ({t}) => {
  const mk = markXY(t);
  const [kx, ky] = move(t, T.s7, [2100, 230], [-200, 330], 2.6);
  const glint = Math.max(0, 1 - Math.abs(t - T.glint - 0.15) / 0.3);
  const pq = popAt(t, T.mark);
  const ax = moveTo(t, T.astro, 2150, 1500, 0.75, ease.out);
  cueSfx('whoosh', 'c8-s7-cap', t >= T.s7 + 0.4 && t < T.s7 + 0.7, 1400, {at: T.s7 + 0.4, hit: 0.6, gain: 0.6});
  cueSfx('sparkle', 'c8-s7-glint', t >= T.glint && t < T.glint + 0.3, 960, {at: T.glint, hit: 0.15, gain: 0.7});
  cueSfx('thump', 'c8-s7-pin', t >= T.mark && t < T.mark + 0.3, mk[0], {at: T.mark, hit: 0.12});
  cueSfx('swoosh', 'c8-s7-astro', t >= T.astro && t < T.astro + 0.3, 1600, {at: T.astro, hit: 0.3, gain: 0.7});
  return (
    <g>
      <SpaceWorld t={t} id="c8s7space" />
      <EarthView t={t} id="c8s7earth" />
      <EyeMark t={t} x={mk[0]} y={mk[1]} />
      <g transform={`translate(${kx} ${ky}) rotate(-62) scale(1.9)`} {...lb('object', 'c8cap')}><Capsule glint={glint} /></g>
      {t >= T.mark && <g transform={`translate(${mk[0]} ${mk[1] - 10}) scale(${pq.s * 1.1})`} opacity={pq.o}><PinMark /></g>}
      <NPill text="علامة" x={mk[0] + 200} y={mk[1] - 90} size={52} kind="gold" id="c8s7mark" p={pill(t, T.mark + 0.1)} />
      {t >= T.astro && <HeroObject t={t} at={T.astro} src={EL('astronaut')} ar={AR.astro} x={ax} y={400} h={400} glow="#FFE7A0" enter="pop" id="c8s7astro" />}
    </g>
  );
};

// ================================================================= S8 · 461.21 · «يمرّون فوق الصحراء، يشوفون هالعين، ويعرفون وين هم بالضبط»
const PH = {x: 1150, y: 520, r: 380};
const CabinWall: React.FC = () => (
  <g>
    <rect x={-20} y={-20} width={W + 40} height={H + 40} fill="#1C1B30" />
    {[0, 1, 2, 3].map((i) => <line key={i} x1={i * 520 - 60} y1={0} x2={i * 520 - 60} y2={H} stroke="#2C2B46" strokeWidth={10} />)}
    {[180, 900].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#2C2B46" strokeWidth={10} />)}
    {Array.from({length: 18}, (_, i) => <circle key={i} cx={(i % 6) * 360 + 80} cy={Math.floor(i / 6) * 360 + 120} r={7} fill="#3A3958" />)}
    <ellipse cx={PH.x} cy={PH.y} rx={620} ry={560} fill="#57D9FA" opacity={0.08} />
  </g>
);
export const S8: React.FC<{t: number}> = ({t}) => {
  const [gx, gy] = move(t, T.s8, [PH.x + 880, PH.y + 60], [PH.x, PH.y], T.slide + 0.25 - T.s8);
  const drift = Math.max(0, t - T.slide - 0.25) * -6;
  const lean = ease.inOut(clamp01((t - T.lean) / 0.5));
  const lk = ease.out(clamp01((t - T.lock) / 0.45));
  const pq = popAt(t, T.pin8);
  const clip = uid('c8s8', 'ph');
  cueSfx('ping', 'c8-s8-lock', t >= T.lock && t < T.lock + 0.3, PH.x, {at: T.lock, hit: 0.1});
  cueSfx('thump', 'c8-s8-pin', t >= T.pin8 && t < T.pin8 + 0.3, PH.x, {at: T.pin8, hit: 0.12});
  return (
    <g>
      <CabinWall />
      <defs><clipPath id={clip}><circle cx={PH.x} cy={PH.y} r={PH.r} /></clipPath></defs>
      <g clipPath={`url(#${clip})`}>
        <g transform={camT(0, 0, 0.36, gx + drift, gy)}>
          <RichatGround t={t} id="c8s8g" />
        </g>
        <circle cx={PH.x} cy={PH.y} r={PH.r} fill="none" stroke="#7FD4FF" strokeWidth={90} opacity={0.22} />
        <path d={`M${PH.x - 260} ${PH.y - 120} L${PH.x - 120} ${PH.y - 260}`} stroke="#FFFFFF" strokeWidth={30} strokeLinecap="round" opacity={0.12} />
        {/* the crosshair */}
        {lk > 0 && (
          <g transform={`translate(${PH.x} ${PH.y})`} opacity={lk} style={{filter: `drop-shadow(0 0 8px ${CYAN})`}}>
            <circle r={lerp(330, 200, lk)} fill="none" stroke={CYAN} strokeWidth={6} strokeDasharray="30 18" />
            <circle r={lerp(250, 120, lk)} fill="none" stroke={CYAN} strokeWidth={5} />
            {[0, 90, 180, 270].map((a) => <line key={a} transform={`rotate(${a})`} x1={0} y1={-lerp(360, 230, lk)} x2={0} y2={-lerp(280, 140, lk)} stroke={CYAN} strokeWidth={6} strokeLinecap="round" />)}
          </g>
        )}
        {t >= T.pin8 && <g transform={`translate(${PH.x} ${PH.y}) scale(${pq.s * 1.25})`} opacity={pq.o}><PinMark /></g>}
      </g>
      {/* the porthole rim */}
      <circle cx={PH.x} cy={PH.y} r={PH.r + 36} fill="none" stroke={OUT} strokeWidth={84} />
      <circle cx={PH.x} cy={PH.y} r={PH.r + 36} fill="none" stroke="#4E5370" strokeWidth={70} />
      <circle cx={PH.x} cy={PH.y} r={PH.r + 14} fill="none" stroke="#6E7494" strokeWidth={12} />
      {Array.from({length: 12}, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <circle key={i} cx={PH.x + Math.cos(a) * (PH.r + 40)} cy={PH.y + Math.sin(a) * (PH.r + 40)} r={11} fill={GOLD} stroke={OUT} strokeWidth={4} />;
      })}
      <NPill text="موريتانيا" x={PH.x + 300} y={PH.y - 190} size={52} kind="gold" id="c8s8mrt" p={pill(t, T.pin8 + 0.1)} />
      {/* the astronaut from behind, leaning to the glass */}
      <g transform={`translate(${470 + lean * 50} 1150) rotate(${lean * 7}) translate(${-470} -1150)`}>
        <StoryPerson x={470} y={1150} s={1.35} t={t} id="c8s8astro" role="astronaut" rim={GOLD} pose={t >= T.pin8 ? 'point' : 'idle'} />
      </g>
    </g>
  );
};

// ================================================================= S9 · 465.45 · «وتذكر الوعبة؟ نفس السالفة»
const TILE = {eye: {x: 1010, y: 520, h: 300}, wb: {x: 1610, y: 520, h: 300}};
const Stage9: React.FC<{t: number}> = ({t}) => (
  <g>
    <NightSky t={t} id="c8s9sky" />
    <GridFloor id="c8s9floor" t={t} />
  </g>
);
const DoubleArrow: React.FC<{x1: number; x2: number; y: number; k: number}> = ({x1, x2, y, k}) => {
  if (k <= 0) return null;
  const m = (x1 + x2) / 2, hw = ((x2 - x1) / 2) * k;
  return (
    <g style={{filter: GLOW_GOLD}}>
      <line x1={m - hw + 22} y1={y} x2={m + hw - 22} y2={y} stroke={GOLD} strokeWidth={12} strokeLinecap="round" />
      <path d={`M${m - hw} ${y} l30 -24 l0 48 Z`} fill={GOLD} stroke={OUT} strokeWidth={3} />
      <path d={`M${m + hw} ${y} l-30 -24 l0 48 Z`} fill={GOLD} stroke={OUT} strokeWidth={3} />
    </g>
  );
};
export const S9: React.FC<{t: number}> = ({t}) => {
  const ak = ease.out(clamp01((t - T.same) / 0.35));
  const mq = popAt(t, T.wahbah + 0.25);
  const eyeR = TILE.eye.x + (TILE.eye.h * AR.eye) / 2, wbL = TILE.wb.x - (TILE.wb.h * AR.wahbah) / 2;
  cueSfx('whoosh', 'c8-s9-arrow', t >= T.same && t < T.same + 0.3, 1300, {at: T.same, hit: 0.2, gain: 0.6});
  return (
    <g>
      <Stage9 t={t} />
      <HeroObject t={t} at={T.wahbah} src={EL('wahbah-crater-tile')} ar={AR.wahbah} x={TILE.wb.x} y={TILE.wb.y} h={TILE.wb.h} glow="#FFC928" id="c8s9wb" />
      <NPill text="الوعبة" x={TILE.wb.x} y={TILE.wb.y + 210} size={48} kind="white" id="c8s9wbn" p={pill(t, T.wahbah + 0.1)} />
      {t >= T.wahbah + 0.25 && (
        <g transform={`translate(1800 300) scale(${mq.s})`} opacity={mq.o}>
          <Pic src={EL('flaming-meteor')} x={0} y={0} h={120} ar={AR.meteor} filter="grayscale(1) brightness(0.8)" id="c8s9met" />
          <Mark kind="cross" x={44} y={-44} r={30} />
        </g>
      )}
      <HeroObject t={t} at={T.eyeTile} src={EL('eye-of-sahara-tile')} ar={AR.eye} x={TILE.eye.x} y={TILE.eye.y} h={TILE.eye.h} glow="#FFC928" id="c8s9eye" />
      <NPill text="عين الصحراء" x={TILE.eye.x} y={TILE.eye.y + 210} size={48} kind="white" id="c8s9eyen" p={pill(t, T.eyeTile + 0.1)} />
      <DoubleArrow x1={eyeR + 14} x2={wbL - 14} y={TILE.eye.y} k={ak} />
      <NPill text="نفس السالفة" x={(eyeR + wbL) / 2} y={250} size={52} kind="gold" id="c8s9same" p={pill(t, T.same + 0.1)} />
    </g>
  );
};

// ================================================================= S10 · 467.37 · «العلماء في البداية حسبوها من ضربة نيزك، بسبب شكلها الدائري. بس…»
const SCI = [{x: 1590, s: 0.84}, {x: 1775, s: 0.78}];
const EYE10 = {x: 1110, y: 500, h: 430};
export const S10: React.FC<{t: number}> = ({t}) => {
  const ex = moveTo(t, T.s10, TILE.eye.x, EYE10.x, 0.6);
  const ey = moveTo(t, T.s10, TILE.eye.y, EYE10.y, 0.6);
  const eh = moveTo(t, T.s10, TILE.eye.h, EYE10.h, 0.6);
  const wbX = moveTo(t, T.s10, TILE.wb.x, 2350, 0.6, ease.in);
  const hang: P2 = [EYE10.x + 40, 190];
  const [mx, my] = move(t, T.meteor, [2150, -260], hang, 0.65, ease.out);
  const fall = ease.in(clamp01((t - T.strike - 0.15) / 0.8));
  const greyK = clamp01((t - T.strike) / 0.25);
  const mY = my + Math.sin(t * 3) * 6 * (1 - fall) + fall * 900;
  const dk = ease.inOut(clamp01((t - T.dash) / 0.45));
  const sq = clamp01((t - T.strike) / 0.165);
  const ps = pressIn(sq);
  cueSfx('whoosh', 'c8-s10-met', t >= T.meteor && t < T.meteor + 0.3, 1700, {at: T.meteor, hit: 0.3});
  cueSfx('tick', 'c8-s10-dash', t >= T.dash && t < T.dash + 0.3, EYE10.x, {at: T.dash, hit: 0.2});
  cueSfx('thump', 'c8-s10-fall', t >= T.strike + 0.4 && t < T.strike + 0.7, mx, {at: T.strike + 0.4, hit: 0.3, gain: 0.8});
  const sciHead = 900 - 330 * SCI[0].s - 70;
  return (
    <g>
      <Stage9 t={t} />
      {wbX < 2200 && <Pic src={EL('wahbah-crater-tile')} x={wbX} y={TILE.wb.y} h={TILE.wb.h} ar={AR.wahbah} id="c8s10wb" />}
      <HeroObject t={t} at={T.eyeTile} src={EL('eye-of-sahara-tile')} ar={AR.eye} x={ex} y={ey} h={eh} glow="#FFC928" id="c8s10eye" />
      {dk > 0 && (
        <g style={{filter: GLOW_GOLD}} transform={`rotate(-90 ${EYE10.x} ${EYE10.y})`}>
          <path d={Array.from({length: 24}, (_, i) => {
            const a0 = (i / 24) * Math.PI * 2 * dk, a1 = ((i + 0.6) / 24) * Math.PI * 2 * dk;
            return `M${EYE10.x + Math.cos(a0) * 255} ${EYE10.y + Math.sin(a0) * 255} A255 255 0 0 1 ${EYE10.x + Math.cos(a1) * 255} ${EYE10.y + Math.sin(a1) * 255}`;
          }).join(' ')} fill="none" stroke={GOLD} strokeWidth={9} strokeLinecap="round" />
        </g>
      )}
      {SCI.map((s, i) => {
        const q = popAt(t, T.s10 + i * 0.12);
        if (q.o <= 0) return null;
        return (
          <g key={i} transform={`translate(${s.x} 900) scale(${q.s}) translate(${-s.x} -900)`} opacity={q.o}>
            <ellipse cx={s.x} cy={904} rx={70} ry={13} fill="#000" opacity={0.35} />
            <StoryPerson x={s.x} y={900} s={s.s} t={t} id={`c8sci${i}`} role="scientist" rim={CYAN} flip pose={i === 0 && t >= T.think && t < T.strike ? 'talk' : t >= T.strike ? 'shock' : 'idle'} prop={i === 1 ? 'clipboard' : 'flask'} />
          </g>
        );
      })}
      <Bubble t={t} at={T.think} lines={['نيزك؟']} x={1610} y={330} tx={SCI[0].x - 10} ty={sciHead + 20} size={60}
        icon={<image href={staticFile(EL('flaming-meteor'))} x={-55 * AR.meteor} y={-55} width={110 * AR.meteor} height={110} />} out={T.strike} />
      {t >= T.meteor && fall < 1 && (
        <g>
          {greyK < 1 && t < T.strike + 0.1 && (
            <line x1={mx + 60} y1={my - 70} x2={mx + 60 + 360 * (1 - clamp01((t - T.meteor - 0.5) / 0.6))} y2={my - 70 - 400 * (1 - clamp01((t - T.meteor - 0.5) / 0.6))}
              stroke="#FF8A3A" strokeWidth={34} strokeLinecap="round" opacity={0.55} style={{filter: 'blur(6px)'}} />
          )}
          <Pic src={EL('flaming-meteor')} x={mx} y={mY} h={200} ar={AR.meteor} rot={fall * 60} filter={greyK > 0 ? `grayscale(${greyK}) brightness(${1 - greyK * 0.3}) drop-shadow(0 8px 8px rgba(0,0,0,0.45))` : undefined} id="c8s10met" />
        </g>
      )}
      {t >= T.strike && (
        <g transform={`translate(${hang[0]} ${hang[1] + fall * 200}) scale(${ps.s})`} opacity={ps.o * (1 - clamp01((t - T.strike - 0.9) / 0.3))}>
          <Mark kind="cross" x={0} y={0} r={88} />
        </g>
      )}
      <Flash t={t} at={T.strike} strength={0.3} />
    </g>
  );
};

// ================================================================= S11 · 472.29 · «بس طلعت قبة صخرية قديمة… لين صار شكلها كده»
const SL = {x: 960, y: 560, w: 1500, h: 700, surface: 0.34};
export const S11: React.FC<{t: number}> = ({t}) => {
  const A = sliceAnchors({...SL});
  const sY = SL.h * SL.surface, domeA = SL.h * 0.16, domeS = SL.w * 0.2;
  const dome = (xx: number) => domeA * Math.exp(-(((xx - SL.w / 2) / domeS) ** 2));
  const bnd = (i: number, xx: number) => sY + 26 + i * (SL.h - sY) * 0.21 + Math.sin(xx / (160 + i * 40) + i) * (8 + i * 3) - dome(xx) * (1 - i * 0.18);
  const xs = Array.from({length: 61}, (_, i) => (i / 60) * SL.w);
  const down = ease.inOut(clamp01((t - T.down) / 0.8));
  const dayK = t >= T.years && t < T.wind + 0.6 ? clamp01((t - T.years) / 0.3) * (1 - clamp01((t - T.wind - 0.3) / 0.3)) : 0;
  const ph = (t - T.years) * 9; // fast day ↔ night
  const sunX = A.cx - Math.cos(ph) * SL.w * 0.42, sunY = A.top + 40 + Math.max(0, Math.sin(ph)) * -10 + (1 - Math.abs(Math.sin(ph))) * 90;
  const eyeFl = t >= T.flick ? Math.max(0, Math.sin(clamp01((t - T.flick) / 0.6) * Math.PI)) : 0;
  RINGS.forEach((_, i) => cueSfx('tick', `c8-s11-l${i}`, t >= T.layers + i * 0.22 && t < T.layers + i * 0.22 + 0.3, 960, {at: T.layers + i * 0.22, hit: 0.05}));
  cueSfx('wind', 'c8-s11-wind', t >= T.wind && t < T.wind + 0.3, 960, {at: T.wind, hit: 0.3, gain: 0.7});
  cueSfx('whoosh', 'c8-s11-down', t >= T.down && t < T.down + 0.3, 960, {at: T.down, hit: 0.4, gain: 0.6});
  cueSfx('sparkle', 'c8-s11-eye', t >= T.flick && t < T.flick + 0.3, 960, {at: T.flick, hit: 0.2, gain: 0.7});
  return (
    <g>
      <NightSky t={t} id="c8s11sky" />
      {down < 1 && (
        <g opacity={1 - down} transform={`translate(0 ${SL.y}) scale(1 ${lerp(1, 0.25, down)}) translate(0 ${-SL.y})`}>
          <EarthSlice t={t} id="c8s11slice" {...SL} at={T.s11} erode={{at: T.erode, dur: T.bowls + 0.7 - T.erode}}>
            {/* day ↔ night time-lapse in the sky band */}
            {dayK > 0 && (
              <g opacity={dayK}>
                <rect x={A.left} y={A.top} width={SL.w} height={sY - domeA - 6} fill="#FFE3A0" opacity={0.28 * Math.max(0, Math.sin(ph))} />
                <circle cx={sunX} cy={sunY} r={34} fill="#FFD25A" stroke={OUT} strokeWidth={4} style={{filter: GLOW_GOLD}} />
              </g>
            )}
            {/* the layers light up one by one */}
            {[0, 1, 2, 3].map((i) => {
              const k = clamp01((t - T.layers - i * 0.22) / 0.2) * (1 - clamp01((t - T.erode - 0.2) / 0.4));
              if (k <= 0) return null;
              const d = 'M' + xs.map((xx) => `${(A.left + xx).toFixed(1)} ${(A.top + bnd(i, xx)).toFixed(1)}`).join(' L');
              return <path key={i} d={d} fill="none" stroke={GOLD} strokeWidth={8} opacity={k} style={{filter: GLOW_GOLD}} />;
            })}
            {/* the wind carries sand across */}
            {[0, 1, 2, 3, 4].map((i) => {
              const a = T.wind + i * 0.14;
              if (t < a || t > a + 1.4) return null;
              const [wx] = move(t, a, [A.left - 300, 0], [A.right + 200, 0], 1.3, ease.inOut);
              const wy = A.top + sY - domeA - 40 + i * 34;
              return <line key={i} x1={wx} y1={wy} x2={wx + 260} y2={wy - 8} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.7} />;
            })}
          </EarthSlice>
        </g>
      )}
      {down > 0 && (
        <g opacity={down}>
          <g transform={camT(0, 0, 0.92, 960, 540, 0.92 * lerp(0.3, 1, down))}>
            <RichatGround t={t} id="c8s11g" eye={t >= T.flick ? ease.out(clamp01((t - T.flick) / 0.35)) : 0} glow={eyeFl} />
          </g>
          <DuskVignette id="c8s11v" />
        </g>
      )}
      <NPill text="قبة صخرية قديمة" x={1440} y={150} size={48} kind="white" id="c8s11dome" p={pill(t, T.s11 + 0.15) * (down < 0.5 ? 1 : 0)} />
      <NPill text="ملايين السنين" x={470} y={150} size={48} kind="gold" id="c8s11yrs" p={pill(t, T.years + 0.1) * (down < 0.5 ? 1 : 0)} />
    </g>
  );
};

// ================================================================= S12 · 479.89 · the GLOBE (pin 7) → the tablet cracks → «من الفضاء أوضح»
const ARTAR: Record<string, number> = {'wahbah-crater-tile': 1.337, 'darvaza-fire-tile': 1.275, 'natron-lake-tile': 1.319, 'dragon-blood-tree': 1.064, 'dallol-pools-tile': 1.184, 'whale-fossil': 2.965, 'eye-of-sahara-tile': AR.eye};
const ART = (n: string) => ({src: EL(n), ar: ARTAR[n] ?? 1.3});
const STATIONS: GlobeStation[] = [
  {id: 'wahbah', lon: WB.lon, lat: WB.lat, name: WB.name, at: 0, icon: ART(WB.icon), rule: {at: 0}},
  {id: 'darvaza', lon: DV.lon, lat: DV.lat, name: DV.name, at: DV.at as number, icon: ART(DV.icon), rule: {at: DV.chipAt as number}, routeFrom: 'wahbah'},
  {id: 'natron', lon: NT.lon, lat: NT.lat, name: NT.name, at: NT.at as number, icon: ART(NT.icon), rule: {at: NT.chipAt as number}, routeFrom: 'darvaza'},
  {id: 'socotra', lon: SQ.lon, lat: SQ.lat, name: SQ.name, at: SQ.at as number, icon: ART(SQ.icon), rule: {at: SQ.chipAt as number}, routeFrom: 'natron'},
  {id: 'dallol', lon: DL.lon, lat: DL.lat, name: DL.name, at: DL.at as number, icon: ART(DL.icon), rule: {at: DL.chipAt as number}, routeFrom: 'socotra'},
  {id: 'hitan', lon: HT.lon, lat: HT.lat, name: HT.name, at: HT.at as number, icon: ART(HT.icon), rule: {at: HT.chipAt as number}, routeFrom: 'dallol'},
  {id: 'richat', lon: RC.lon, lat: RC.lat, name: RC.name, at: T.pin, icon: ART(RC.icon), rule: {at: T.chip}, routeFrom: 'hitan', glow: GOLD},
];
const GP: Omit<GlobeBoardProps, 't'> = {
  id: 'c8-globe', x: 1120, y: 500, r: 330, stations: STATIONS, labels: 'focus', camStart: T.s12,
  mystery: {lon: GLOBE.mystery.lon, lat: GLOBE.mystery.lat, at: GLOBE.mystery.at},
  focus: [
    {at: T.prevFocus, id: 'hitan', dur: 0.9},
    {at: T.s12 - 0.05, id: 'richat', dur: 1.0},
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
const TAB12 = {x: 960, y: 240, w: 1000};
const Tablet12: React.FC<{t: number}> = ({t}) => {
  if (t >= T.chip + 0.02) return null;
  const pinP = globePinXY(T.chip, {t: T.chip, ...GP}, 'richat');
  const land = pinP ? toScreen(T.chip, [pinP[0] + 120, pinP[1] - 66 - 104 - 76 + 26]) : ([1300, 300] as P2);
  const z = camParts(T.chip).z;
  const h = 290;
  return (
    <RuleTablet t={t} id="c8-rule12" x={TAB12.x} y={TAB12.y} w={TAB12.w} h={h} text="لو وقفت جنبها" truth="من الفضاء أوضح" textSize={84}
      at={T.rise} crackAt={T.crack} flipAt={T.flip} stone="sand" flyTo={{x: land[0], y: land[1], at: T.fly, s: (78 * z) / TAB12.w, dur: T.chip - T.fly}} />
  );
};
/** the globe steps down + back while the big tablet is up, and returns before it flies onto the pin */
const slideK = (t: number) => ease.inOut(clamp01((t - (T.rise - 0.35)) / 0.6)) * (1 - ease.inOut(clamp01((t - (T.fly - 0.62)) / 0.6)));
export const S12: React.FC<{t: number}> = ({t}) => {
  const k = slideK(t);
  return (
    <g>
      <NightSky t={t} id="c8s12sky" />
      <g transform={`translate(1120 1010) scale(${(1 - 0.24 * k).toFixed(4)}) translate(-1120 -1010)`}>
        <GlobeScene t={t} {...GP} sky={false} />
      </g>
      <Tablet12 t={t} />
      <Flash t={t} at={T.crack} strength={0.35} />
    </g>
  );
};
