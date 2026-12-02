// Custom shots for C06 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C06 · دالول — below sea level → hotter than 45° → the paint-can colours → boiling, salty, acid stronger than a battery →
// THE RULE «wherever water, life» → deep-sea vents (✔) → 2019 → microbes around, none IN the pools → ★ the rule cracks →
// water on another planet ≠ life → ★ «the most colourful place… life refused» → GLOBE (pin 5) → turn to Egypt (whales).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, lerp, rand} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {W, H} from '../../../kit/theme';
import {GridFloor, NPill, NightSky, RevealRing, Sparkle, WordPop, YearBadge, textWidth} from '../../../kit/night';
import {Bubble, Flash} from '../../../kit/night-fx';
import {StoryPerson, SunsetWorld} from '../../../kit/night-worlds';
import {Measure} from '../../../kit/night-story';
import {MarkPill} from '../../../kit/night-data';
import {LabWorld, PlateFx} from '../../../kit/night-places';
import {Magnifier, ParticleSwarm} from '../../../kit/night-sci';
import {SpaceWorld, Planet} from '../../../kit/night-space';
import {NightMap, nightProj} from '../../../kit/night-maps';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {GlobeScene, GlobeBoardProps, GlobeStation, RuleTablet, WhaleSkeleton, globeCamT, globePinXY} from '../shared';
import {OUT, mixH, popAt} from '../shared/util';
import GLOBE from '../../../../videos/ar-strange-places/globe.json';

// ---------------------------------------------------------------- times (ALL absolute — the director shifts them by Δ)
const T = {
  s1: 298.13, title: 298.26, ethiopia: 299.16, region: 300.27, //   «دالول» · «في إثيوبيا، فيه منطقة»
  s2: 300.61, sea: 300.71, m100: 301.67, still: 302.89, more: 303.83, // «تحت مستوى البحر بحوالي 100 متر، وللحين قاعدة تنزل أكثر»
  s3: 304.41, heat: 304.45, winter: 306.39, melt: 307.11, deg45: 307.99, // «والحرارة فيها، حتى في الشتاء، عادي تتعدى 45 درجة»
  s4: 309.01, arrive: 309.07, colors: 309.99, yellow: 312.09, green: 313.11, orange: 314.07, // «تشوف ألوان… أصفر فاقع، وأخضر، وبرتقالي»
  s5: 314.91, cans: 315.01, pour: 315.91, floor: 316.89, //            «كأن أحد كبّ علب ألوان على الأرض»
  s6: 317.41, boil: 317.52, salty: 318.99, crazy: 320.21, //           «بس هذي برك مويه تغلي، مالحة بشكل جنوني»
  s7: 320.71, acid: 320.79, degree: 322.05, stronger: 322.71, battery: 323.25, // «وحمضية لدرجة إن بعضها أقوى من حمض البطارية»
  s8: 323.71, story: 324.16, sci: 325.21, care: 325.69, //            «وهنا السالفة اللي خلت العلماء يهتمون فيها»
  s9: 326.51, rule: 326.61, water: 328.01, life: 328.73, //            «في العادة، وين ما لقينا مويه، لقينا حياة»
  s10: 329.61, descend: 329.67, deep: 330.31, vents: 331.55, tiny: 333.22, alive: 334.35, // «حتى في أعماق المحيط … كائنات صغيرة عايشة»
  s11: 335.41, y2019: 335.73, team: 336.31, study: 338.01, //          «بس في 2019، فريق علماء درس برك دلول»
  s12: 339.31, micro: 339.49, around: 341.11, pools: 341.65, //       «لقوا كائنات دقيقة في المنطقة اللي حولها، أما البرك نفسها…»
  s13: 342.86, wither: 343.44, drop: 344.13, punch: 345.61, //       «ما فيها حياة. مويه، وما فيها شي حي» (crack/flip: globe.json)
  s14: 345.91, means: 346.99, planet: 348.37, wet: 348.71, scan: 349.73, lifeQ: 351.17, // «لو لقينا مويه على كوكب ثاني، ما يعني بالضرورة إننا بنلقى فيه حياة»
  s15: 351.91, pretty: 352.28, pretty2: 352.76, pretty3: 353.11, motes: 353.97, refused: 355.25, refused2: 355.66, // «يعني أحلى مكان بالألوان… هو المكان اللي رفضته الحياة»
  s16: 356.13, prevFocus: 354.91, fly: 357.21, turn: 357.97, drain: 358.85, whale: 360.53, bones: 362.53, // «وعلى طاري المويه… للحين موجودين» (pin/chip: globe.json)
};

const SLUG = 'ar-strange-places';
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const PLATE = `${SLUG}/bg/dallol-pools.jpg`;
const AR = {tile: 1.184, battery: 1.049, tree: 1.064};
const GOLD = '#FCC018', RED = '#E23A4E', GREEN = '#2BD17E', CYAN = '#57D9FA';
const YEL = '#F2E234', LIME = '#9BE04A', ORG = '#F28A2E', ACID = '#B8F03A';
type P2 = [number, number];

type GStation = (typeof GLOBE.stations)[number] & {chipAt?: number; flyAt?: number; crackAt?: number; flipAt?: number; at: number | null};
const st = (id: string) => GLOBE.stations.find((s) => s.id === id) as GStation;
const DL = st('dallol');
const RULE = DL.rule;
const CRACK = DL.crackAt as number, FLIP = DL.flipAt as number, PIN = DL.at as number, CHIP = DL.chipAt as number;

// ---------------------------------------------------------------- local helpers
/** a generated image centred at x,y (h tall) */
const Pic: React.FC<{src: string; x: number; y: number; h: number; ar: number; o?: number; s?: number; rot?: number; glow?: string; filter?: string; id: string}> = ({src, x, y, h, ar, o = 1, s = 1, rot = 0, glow, filter, id}) => {
  if (o <= 0.001 || s <= 0.001) return null;
  const w = h * ar;
  const f = [filter, glow ? `drop-shadow(0 0 10px ${glow}) drop-shadow(0 0 28px ${glow}aa)` : 'drop-shadow(0 10px 8px rgba(0,0,0,0.45))'].filter(Boolean).join(' ');
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o} {...lb('object', id)}>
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
  const g = uid('c06glow', id);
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
const popG = (t: number, at: number, x: number, y: number, child: React.ReactNode) => {
  const q = popAt(t, at);
  if (q.o <= 0) return null;
  return <g transform={zoomT(q.s, x, y)} opacity={q.o}>{child}</g>;
};

/** the Dallol plate with a keyed camera (eased legs) + a css filter (saturation bloom / evening / blur) */
type PK = [number, number, number, number]; // [time, u, v, s]
const plateCam = (t: number, keys: PK[]) => {
  let i = 0;
  while (i < keys.length - 2 && t >= keys[i + 1][0]) i++;
  const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)];
  const k = ease.inOut(clamp01((t - a[0]) / Math.max(0.01, b[0] - a[0])));
  const s = lerp(a[3], b[3], k), fx = lerp(a[1], b[1], k), fy = lerp(a[2], b[2], k);
  const w = W * s, h = H * s;
  const left = Math.min(0, Math.max(W - w, W / 2 - fx * w)), top = Math.min(0, Math.max(H - h, H / 2 - fy * h));
  return {left, top, w, h, pt: (u: number, v: number): P2 => [left + u * w, top + v * h]};
};
const Plate: React.FC<{t: number; keys: PK[]; filter?: string; id: string}> = ({t, keys, filter, id}) => {
  const c = plateCam(t, keys);
  const g = uid('c06pl', id);
  return (
    <g>
      <defs>
        <radialGradient id={g} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#05010F" stopOpacity="0.65" />
        </radialGradient>
      </defs>
      <foreignObject x={0} y={0} width={W} height={H}>
        <div style={{width: W, height: H, overflow: 'hidden', position: 'relative'}}>
          <Img src={staticFile(PLATE)} style={{position: 'absolute', left: c.left, top: c.top, width: c.w, height: c.h, filter}} />
        </div>
      </foreignObject>
      <rect x={0} y={0} width={W} height={H} fill={`url(#${g})`} />
    </g>
  );
};

/** steam wisps rising from x,y */
const Steam: React.FC<{t: number; x: number; y: number; n?: number; s?: number; o?: number; seed?: number}> = ({t, x, y, n = 5, s = 1, o = 1, seed = 1}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const ph = (t * 0.32 + rand(i * 7 + seed)) % 1;
      const px = x + (rand(i * 3 + seed) - 0.5) * 60 * s + Math.sin(ph * 6 + i) * 22 * s;
      const py = y - ph * 280 * s;
      return <circle key={i} cx={px} cy={py} r={(14 + ph * 46) * s} fill="#F2EEF8" opacity={0.32 * Math.sin(ph * Math.PI) * o} />;
    })}
  </g>
);

/** twinkling sparkles scattered in a box */
const Twinkles: React.FC<{t: number; x: number; y: number; w: number; h: number; n: number; o?: number; seed?: number; color?: string}> = ({t, x, y, w, h, n, o = 1, seed = 3, color = '#FFFFFF'}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const tw = Math.max(0, Math.sin(t * (2.2 + rand(i + seed) * 2) + i * 1.7));
      return <Sparkle key={i} x={x + rand(i * 5 + seed) * w} y={y + rand(i * 11 + seed) * h} r={8 + 14 * tw} o={o * tw} color={color} />;
    })}
  </g>
);

/** ✔ / ✖ badge */
const Badge: React.FC<{x: number; y: number; t: number; at: number; kind: 'check' | 'cross'; r?: number}> = ({x, y, t, at, kind, r = 40}) => {
  if (t < at) return null;
  const q = popAt(t, at);
  const c = kind === 'check' ? GREEN : RED;
  return (
    <g transform={`translate(${x} ${y}) scale(${q.s})`} opacity={q.o}>
      <circle r={r + 14} fill={c} opacity={0.25} />
      <circle r={r} fill={c} stroke={OUT} strokeWidth={6} />
      {kind === 'check'
        ? <path d={`M${-r * 0.45} 0 L${-r * 0.1} ${r * 0.38} L${r * 0.5} ${-r * 0.38}`} fill="none" stroke="#FFFFFF" strokeWidth={r * 0.24} strokeLinecap="round" strokeLinejoin="round" />
        : <path d={`M${-r * 0.4} ${-r * 0.4} L${r * 0.4} ${r * 0.4} M${r * 0.4} ${-r * 0.4} L${-r * 0.4} ${r * 0.4}`} stroke="#FFFFFF" strokeWidth={r * 0.24} strokeLinecap="round" />}
    </g>
  );
};

/** a glowing water drop (h tall, centre x,y) */
const Drop: React.FC<{x: number; y: number; h: number; o?: number; glow?: number; id: string}> = ({x, y, h, o = 1, glow = 1, id}) => {
  const k = h / 120;
  const g = uid('c06drop', id);
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={o} {...lb('object', id)}>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9BEBFF" /><stop offset="1" stopColor="#1E8FD8" /></linearGradient>
      </defs>
      <circle cx={0} cy={14} r={70} fill={CYAN} opacity={0.25 * glow} />
      <path d="M0 -60 C 22 -28 46 -2 46 22 A46 46 0 0 1 -46 22 C -46 -2 -22 -28 0 -60 Z" fill={`url(#${g})`} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      <path d="M-24 14 Q-24 -6 -10 -20" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
    </g>
  );
};

/** a green sprout; wither 0..1 greys + droops it */
const Sprout: React.FC<{x: number; y: number; h: number; wither?: number; o?: number; id: string}> = ({x, y, h, wither = 0, o = 1, id}) => {
  const k = h / 120;
  const leaf = mixH(GREEN, '#7E7A86', wither), dark = mixH('#178A4E', '#55515E', wither);
  const droop = wither * 55;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={o} {...lb('object', id)}>
      <circle cx={0} cy={0} r={70} fill={GREEN} opacity={0.22 * (1 - wither)} />
      <ellipse cx={0} cy={56} rx={44} ry={12} fill="#6B4A2E" stroke={OUT} strokeWidth={5} />
      <path d={`M0 54 Q${4 + wither * 14} 10 ${wither * 26} ${-30 + wither * 18}`} fill="none" stroke={OUT} strokeWidth={14} strokeLinecap="round" />
      <path d={`M0 54 Q${4 + wither * 14} 10 ${wither * 26} ${-30 + wither * 18}`} fill="none" stroke={dark} strokeWidth={7} strokeLinecap="round" />
      <g transform={`translate(${wither * 26} ${-30 + wither * 18}) rotate(${-20 + droop})`}>
        <path d="M0 0 Q-50 -30 -64 4 Q-30 22 0 0 Z" fill={leaf} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      </g>
      <g transform={`translate(${wither * 26} ${-30 + wither * 18}) rotate(${20 + droop})`}>
        <path d="M0 0 Q50 -34 66 0 Q32 22 0 0 Z" fill={leaf} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      </g>
    </g>
  );
};

/** a tiny microbe (capsule with a nucleus + cilia), wriggling */
const Microbe: React.FC<{x: number; y: number; s: number; t: number; color: string; seed?: number; o?: number}> = ({x, y, s, t, color, seed = 0, o = 1}) => {
  const a = Math.sin(t * 4 + seed) * 18 + seed * 40;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o}>
      <rect x={-34} y={-16} width={68} height={32} rx={16} fill={color} opacity={0.3} transform="scale(1.35)" />
      {[-20, -6, 8, 22].map((cx, i) => <line key={i} x1={cx} y1={-16} x2={cx + Math.sin(t * 9 + i) * 5} y2={-28} stroke={color} strokeWidth={3} strokeLinecap="round" />)}
      <rect x={-34} y={-16} width={68} height={32} rx={16} fill={color} stroke={OUT} strokeWidth={4} />
      <ellipse cx={4} cy={0} rx={10} ry={6} fill={mixH(color, '#05030F', 0.45)} />
      <path d="M-22 -8 Q-10 -12 4 -10" stroke="#FFFFFF" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} />
    </g>
  );
};

// ================================================================= S1 · 298.13 · «دالول» · «في إثيوبيا، فيه منطقة»
const MAP = {region: [[30, 1], [52, 19]] as [[number, number], [number, number]], x: 0, y: 0, w: W, h: H};
export const S1: React.FC<{t: number}> = ({t}) => {
  const proj = nightProj(MAP.region, MAP.w, MAP.h, MAP.x, MAP.y);
  const dot = proj(40.3, 14.24) as P2, eth = proj(39.6, 8.6) as P2;
  const z = lerp(1, 1.55, ease.inOut(clamp01((t - T.region - 0.1) / 0.9)));
  const mo = ease.out(clamp01((t - T.s1 + 0.2) / 0.5));
  const dq = popAt(t, T.region);
  cueSfx('thump', 'c6-s1-dot', t >= T.region && t < T.region + 0.3, dot[0], {at: T.region, hit: 0.125});
  const right = 960 + textWidth('دالول', 150) / 2 + 560;
  return (
    <g>
      <NightSky t={t} id="c6s1sky" stars={90} />
      <g transform={zoomT(z, dot[0], dot[1])}>
        <g opacity={mo}>
          <NightMap t={t} id="c6s1map" region={MAP.region} x={MAP.x} y={MAP.y} w={MAP.w} h={MAP.h} mode="neon" neon={CYAN}
            areas={[
              {countries: ['Sudan', 'S. Sudan', 'Eritrea', 'Djibouti', 'Somalia', 'Somaliland', 'Kenya', 'Yemen', 'Saudi Arabia', 'Uganda', 'Oman'], fill: '#1A1440'},
              {countries: ['Ethiopia'], fill: '#B9792A', at: T.ethiopia, spread: [39.6, 8.6], dur: 0.6, outline: '#FFD27A'},
            ]} />
        </g>
        {t >= T.region && (
          <g transform={`translate(${dot[0]} ${dot[1]}) scale(${dq.s / z})`} opacity={dq.o}>
            <circle r={70 + 18 * Math.sin((t - T.region) * 6)} fill={ORG} opacity={0.25} />
            <circle r={42} fill={ORG} opacity={0.4} />
            <circle r={24} fill="#FF5A1E" stroke={OUT} strokeWidth={6} />
            <circle r={9} fill="#FFE2A0" />
          </g>
        )}
      </g>
      {t >= T.ethiopia && t < T.region + 0.45 && (
        <g opacity={1 - clamp01((t - T.region - 0.15) / 0.3)}>
          <NPill text="إثيوبيا" x={eth[0]} y={eth[1]} size={52} kind="white" id="c6s1eth" p={(t - T.ethiopia - 0.15) / 0.3} />
        </g>
      )}
      <WordPop t={t} id="c6s1w" y={160} size={150} right={Math.min(1780, right)} words={[{w: 'دالول', at: T.title, tone: 'gold'}]} />
    </g>
  );
};

// ================================================================= S2 · 300.61 · «تحت مستوى البحر بحوالي 100 متر… تنزل أكثر»
const SEA_Y = 430;
const profile = (floorY: number, d: number) =>
  `M-20 ${640 + d} L520 ${640 + d} L560 ${410 + d} L700 ${400 + d} C820 ${400 + d} 820 ${floorY + d} 960 ${floorY + d} L1460 ${floorY + d} C1600 ${floorY + d} 1600 ${420 + d} 1720 ${415 + d} L1940 ${410 + d} L1940 1200 L-20 1200 Z`;
export const S2: React.FC<{t: number}> = ({t}) => {
  const sink = 38 * ease.inOut(clamp01((t - T.still) / 1.5));
  const floorY = 760 + sink;
  const g = uid('c06s2', 'g');
  const lineP = ease.inOut(clamp01((t - T.sea) / 0.7));
  const sq = popAt(t, T.still);
  const bob = Math.sin((t - T.still) * 6) * 10;
  cueSfx('swish', 'c6-s2-line', t >= T.sea && t < T.sea + 0.3, 960, {at: T.sea, hit: 0.2});
  cueSfx('fall', 'c6-s2-sink', t >= T.still && t < T.still + 0.3, 1200, {at: T.still, hit: 0.2});
  return (
    <g>
      <defs>
        <linearGradient id={g + 'sky'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#140A3A" /><stop offset="0.6" stopColor="#4A2A7E" /><stop offset="1" stopColor="#8A4A8E" /></linearGradient>
        <linearGradient id={g + 'sea'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3AA8E8" /><stop offset="1" stopColor="#123E86" /></linearGradient>
        <clipPath id={g + 'cl'}><rect x={0} y={0} width={W * lineP} height={H} /></clipPath>
      </defs>
      <rect x={0} y={0} width={W} height={H} fill={`url(#${g}sky)`} />
      <Twinkles t={t} x={60} y={40} w={1800} h={280} n={14} o={0.6} seed={21} />
      {/* the sea (its surface = sea level) */}
      <path d={`M-20 ${SEA_Y + Math.sin(t * 2) * 4} Q140 ${SEA_Y - 10} 280 ${SEA_Y + Math.sin(t * 2 + 1) * 4} T560 ${SEA_Y} L560 680 L-20 680 Z`} fill={`url(#${g}sea)`} stroke={OUT} strokeWidth={6} />
      {/* the ground: strata follow the profile */}
      {[[0, '#D8B37A'], [70, '#B98A56'], [180, '#94643E'], [310, '#6E4630']].map(([d, c], i) => (
        <path key={i} d={profile(floorY, d as number)} fill={c as string} stroke={OUT} strokeWidth={i === 0 ? 8 : 4} strokeLinejoin="round" />
      ))}
      {/* the white salt floor of the basin */}
      <rect x={960} y={floorY - 16} width={500} height={20} rx={8} fill="#F4F2FA" stroke={OUT} strokeWidth={4} {...lb('object', 'c6s2floor')} />
      <Twinkles t={t} x={980} y={floorY - 40} w={460} h={30} n={6} o={0.9} seed={5} />
      <Steam t={t} x={1210} y={floorY - 20} n={5} s={0.7} o={0.7} seed={4} />
      {/* sea level line */}
      {lineP > 0 && (
        <g clipPath={`url(#${g}cl)`}>
          <line x1={0} y1={SEA_Y} x2={W} y2={SEA_Y} stroke={CYAN} strokeWidth={14} opacity={0.25} />
          <line x1={0} y1={SEA_Y} x2={W} y2={SEA_Y} stroke={CYAN} strokeWidth={6} strokeDasharray="28 18" />
        </g>
      )}
      <NPill text="مستوى البحر" x={300} y={SEA_Y - 70} size={50} kind="cyan" id="c6s2sea" p={(t - T.sea - 0.2) / 0.3} />
      <Measure t={t} at={T.m100} x1={1300} y1={SEA_Y} x2={1300} y2={floorY - 16} label="حوالي 100 متر" size={52} id="c6s2m" />
      {t >= T.still && (
        <g transform={`translate(1060 ${floorY + 120 + bob}) scale(${sq.s})`} opacity={sq.o}>
          <path d="M-26 -70 L26 -70 L26 0 L58 0 L0 64 L-58 0 L-26 0 Z" fill={RED} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
        </g>
      )}
      <NPill text="تنزل أكثر" x={760} y={floorY + 130} size={50} kind="red" id="c6s2more" p={(t - T.more) / 0.3} />
    </g>
  );
};

// ================================================================= S3 · 304.41 · «والحرارة… حتى في الشتاء… تتعدى 45 درجة»
const Thermo: React.FC<{x: number; y: number; level: number; hot: number; t: number}> = ({x, y, level, hot, t}) => {
  const g = uid('c06th', 'g');
  const ly = lerp(-60, -470, level);
  return (
    <g transform={`translate(${x} ${y})`} {...lb('object', 'c6thermo')}>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FF6A4A" /><stop offset="0.5" stopColor="#E8202E" /><stop offset="1" stopColor="#A0101E" /></linearGradient>
      </defs>
      <circle cx={0} cy={0} r={150 + 20 * hot} fill="#FF4A2A" opacity={0.18 + 0.3 * hot} />
      <ellipse cx={0} cy={96} rx={110} ry={16} fill="#000000" opacity={0.3} />
      {/* glass tube + bulb */}
      <path d="M-46 -40 L-46 -490 A46 46 0 0 1 46 -490 L46 -40 A90 90 0 1 1 -46 -40 Z" fill="#E8F2FF" opacity={0.2} stroke={OUT} strokeWidth={12} />
      <path d="M-24 -40 L-24 -470 A24 24 0 0 1 24 -470 L24 -40 Z" fill="#2A1E3E" />
      <rect x={-22} y={ly} width={44} height={-40 - ly + 10} fill={`url(#${g})`} />
      <circle cx={ly + 0 > -470 ? 0 : 0} cy={ly} r={22} fill="#FF6A4A" />
      <circle cx={0} cy={22} r={72} fill={`url(#${g})`} stroke={OUT} strokeWidth={6} />
      <circle cx={-24} cy={2} r={16} fill="#FFFFFF" opacity={0.6} />
      <path d="M-46 -40 L-46 -490 A46 46 0 0 1 46 -490 L46 -40 A90 90 0 1 1 -46 -40 Z" fill="none" stroke={GOLD} strokeWidth={4} opacity={0.8} />
      <line x1={-30} y1={-460} x2={-30} y2={-80} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.35} />
      {Array.from({length: 10}, (_, i) => {
        const yy = -100 - i * 40, top = i === 9;
        return <line key={i} x1={54} x2={top ? 110 : 84} y1={yy} y2={yy} stroke={top ? GOLD : '#FFFFFF'} strokeWidth={top ? 10 : 6} strokeLinecap="round" />;
      })}
      {hot > 0 && <Sparkle x={0} y={22} r={40 * hot + 10 * Math.sin(t * 6)} o={hot} color="#FFE2A0" />}
    </g>
  );
};
const Snowflake: React.FC<{s: number}> = ({s}) => (
  <g transform={`scale(${s})`}>
    {[0, 60, 120].map((a) => (
      <g key={a} transform={`rotate(${a})`}>
        <path d="M0 -70 L0 70 M0 -44 L-18 -60 M0 -44 L18 -60 M0 44 L-18 60 M0 44 L18 60" fill="none" stroke={OUT} strokeWidth={20} strokeLinecap="round" />
        <path d="M0 -70 L0 70 M0 -44 L-18 -60 M0 -44 L18 -60 M0 44 L-18 60 M0 44 L18 60" fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" />
      </g>
    ))}
  </g>
);
export const S3: React.FC<{t: number}> = ({t}) => {
  const level = t < T.heat ? 0.1 : t < T.deg45 - 0.6 ? lerp(0.1, 0.72, ease.inOut(clamp01((t - T.heat) / 2.4))) : lerp(0.72, 1, ease.out(clamp01((t - T.deg45 + 0.6) / 0.6)));
  const hot = ease.out(clamp01((t - T.deg45) / 0.4));
  const thq = popAt(t, T.heat - 0.1);
  // snowflake: pops, then melts into a drop that falls and splats
  const melt = ease.inOut(clamp01((t - T.melt) / 0.35));
  const fall = clamp01((t - T.melt - 0.35) / 0.45);
  const dropY = 400 + fall * fall * 400;
  const sx = 560;
  cueSfx('pop', 'c6-s3-snow', t >= T.winter && t < T.winter + 0.3, sx, {at: T.winter, hit: 0.125});
  cueSfx('thump', 'c6-s3-thermo', t >= T.heat - 0.1 && t < T.heat + 0.2, 1250, {at: T.heat - 0.1, hit: 0.125});
  return (
    <g>
      <SunsetWorld t={t} id="c6s3sun" skyline="desert" sunX={1250} sunY={560} />
      <rect x={0} y={0} width={W} height={H} fill="#FF6A1A" opacity={0.16} />
      {/* white salt flat */}
      <path d="M-20 790 Q960 770 1940 790 L1940 1100 L-20 1100 Z" fill="#E9E6F2" stroke={OUT} strokeWidth={6} />
      {[830, 880, 950, 1040].map((yy, r) => Array.from({length: 7 + r * 2}, (_, i) => {
        const w = 1920 / (7 + r * 2), x0 = i * w + (r % 2) * w * 0.5;
        return <path key={`${r}-${i}`} d={`M${x0} ${yy} l${w * 0.25} -${12 + r * 6} l${w * 0.5} 0 l${w * 0.25} ${12 + r * 6}`} fill="none" stroke="#B9B2CC" strokeWidth={3 + r} />;
      }))}
      {/* heat shimmer */}
      {Array.from({length: 6}, (_, i) => {
        const ph = (t * 0.45 + i / 6) % 1;
        const yy = 790 - ph * 420, xx = 120 + i * 300;
        return <path key={i} d={`M${xx} ${yy} q40 -16 80 0 t80 0 t80 0`} fill="none" stroke="#FFF2D8" strokeWidth={5} strokeLinecap="round" opacity={0.35 * Math.sin(ph * Math.PI)} />;
      })}
      {thq.o > 0 && <g transform={zoomT(thq.s, 1250, 820)} opacity={thq.o}><Thermo x={1250} y={820} level={level} hot={hot} t={t} /></g>}
      {t >= T.winter && t < T.melt + 0.85 && (
        <g>
          {melt < 1 && popG(t, T.winter, sx, 400, <g transform={`translate(${sx} 400) scale(${1 - melt})`} {...lb('object', 'c6flake')}><Snowflake s={1} /></g>)}
          {melt > 0.3 && fall < 1 && <Drop x={sx} y={dropY} h={70} id="c6s3drop" />}
        </g>
      )}
      {t >= T.melt + 0.8 && t < T.melt + 1.4 && (() => {
        const k = clamp01((t - T.melt - 0.8) / 0.6);
        return <ellipse cx={sx} cy={808} rx={20 + 70 * k} ry={6 + 10 * k} fill="none" stroke={CYAN} strokeWidth={5} opacity={1 - k} />;
      })()}
      {t >= T.winter && t < T.deg45 + 0.3 && (
        <g opacity={1 - clamp01((t - T.deg45 + 0.1) / 0.3)}>
          <NPill text="الشتاء" x={sx} y={600} size={52} kind="white" id="c6s3win" p={(t - T.winter - 0.1) / 0.3} />
        </g>
      )}
      <NPill text="تتعدى 45 درجة" x={620} y={430} size={64} kind="gold" id="c6s3deg" p={(t - T.deg45) / 0.3} />
    </g>
  );
};

// ================================================================= S4 · 309.01 · «تشوف ألوان… أصفر فاقع، وأخضر، وبرتقالي»
const S4K: PK[] = [[309.01, 0.5, 0.9, 1.32], [310.71, 0.5, 0.58, 1.1], [315.11, 0.47, 0.55, 1.04]];
const Swatch: React.FC<{t: number; at: number; x: number; y: number; color: string; pill: string; kind: 'gold' | 'green' | 'white'; id: string}> = ({t, at, x, y, color, pill, kind, id}) => {
  if (t < at) return null;
  const q = popAt(t, at);
  cueSfx('pop', `c6-sw-${id}`, t < at + 0.3, x, {at, hit: 0.125});
  return (
    <g>
      <g transform={`translate(${x} ${y}) scale(${q.s})`} opacity={q.o} {...lb('object', id)}>
        <circle r={78} fill={color} opacity={0.35} />
        <circle r={52} fill={color} stroke={OUT} strokeWidth={8} />
        <ellipse cx={-16} cy={-18} rx={16} ry={10} fill="#FFFFFF" opacity={0.6} />
      </g>
      <NPill text={pill} x={x} y={y - 120} size={52} kind={kind} id={id + 'p'} p={(t - at - 0.1) / 0.3} />
    </g>
  );
};
export const S4: React.FC<{t: number}> = ({t}) => {
  const c = plateCam(t, S4K);
  const bloom = ease.inOut(clamp01((t - T.colors) / 0.8));
  const filter = `saturate(${lerp(0.45, 1.25, bloom).toFixed(3)}) brightness(${lerp(0.85, 1.04, bloom).toFixed(3)})`;
  const ex = moveTo(t, T.arrive, -160, 300, 1.4);
  const walking = t < T.arrive + 1.4;
  const yel = c.pt(0.26, 0.4), grn = c.pt(0.42, 0.52), org = c.pt(0.66, 0.43);
  cueSfx('sparkle', 'c6-s4-bloom', t >= T.colors && t < T.colors + 0.3, 960, {at: T.colors, hit: 0.3});
  return (
    <g>
      <Plate t={t} keys={S4K} filter={filter} id="c6s4" />
      <PlateFx t={t} kind="smoke" density={0.6} seed={4} />
      <Steam t={t} x={c.pt(0.6, 0.27)[0]} y={c.pt(0.6, 0.27)[1]} n={4} s={0.8} seed={2} />
      <Twinkles t={t} x={120} y={300} w={1680} h={500} n={18} o={bloom} seed={8} />
      <Swatch t={t} at={T.yellow - 0.1} x={yel[0]} y={yel[1]} color={YEL} pill="أصفر" kind="gold" id="c6s4y" />
      <Swatch t={t} at={T.green - 0.1} x={grn[0]} y={grn[1]} color={LIME} pill="أخضر" kind="green" id="c6s4g" />
      <Swatch t={t} at={T.orange - 0.1} x={org[0]} y={org[1]} color={ORG} pill="برتقالي" kind="white" id="c6s4o" />
      {t >= T.arrive - 0.05 && <StoryPerson x={ex} y={1060} s={0.72} t={t} id="c6s4ex" role="explorer" hat="safari" rim={CYAN} pose={walking ? 'walk' : t >= T.colors + 0.3 ? 'shock' : 'idle'} />}
    </g>
  );
};

// ================================================================= S5 · 314.91 · «كأن أحد كبّ علب ألوان على الأرض»
const PaintCan: React.FC<{color: string; id: string}> = ({color, id}) => {
  const g = uid('c06can', id);
  return (
    <g {...lb('object', id)}>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#9AA0B4" /><stop offset="0.35" stopColor="#E8ECF4" /><stop offset="1" stopColor="#6E7488" /></linearGradient>
      </defs>
      <path d="M-70 -250 Q0 -330 70 -250" fill="none" stroke={OUT} strokeWidth={12} />
      <path d="M-70 -250 Q0 -330 70 -250" fill="none" stroke="#C9CED6" strokeWidth={5} />
      <rect x={-110} y={-260} width={220} height={260} rx={14} fill={`url(#${g})`} stroke={OUT} strokeWidth={8} />
      <rect x={-110} y={-190} width={220} height={110} fill={color} stroke={OUT} strokeWidth={6} />
      <path d={`M-80 -80 q0 40 14 40 q14 0 14 -40 M20 -80 q0 26 12 26 q12 0 12 -26`} fill={color} stroke={OUT} strokeWidth={4} />
      <ellipse cx={0} cy={-260} rx={110} ry={26} fill="#C9CED6" stroke={OUT} strokeWidth={8} />
      <ellipse cx={0} cy={-260} rx={88} ry={18} fill={color} stroke={OUT} strokeWidth={4} />
      <rect x={-92} y={-246} width={14} height={232} rx={7} fill="#FFFFFF" opacity={0.45} />
    </g>
  );
};
const CANS = [{x: 330, c: YEL, d: 0}, {x: 760, c: LIME, d: 0.1}, {x: 1190, c: ORG, d: 0.2}];
export const S5: React.FC<{t: number}> = ({t}) => {
  const g = uid('c06s5', 'g');
  const set = ease.out(clamp01((t - T.floor) / 0.6));
  return (
    <g>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#140A3A" /><stop offset="1" stopColor="#5A3290" /></linearGradient>
      </defs>
      <rect x={0} y={0} width={W} height={H} fill={`url(#${g})`} />
      <Twinkles t={t} x={60} y={40} w={1800} h={300} n={12} o={0.7} seed={30} />
      <path d="M-20 440 Q960 420 1940 440 L1940 1100 L-20 1100 Z" fill="#E6E2EE" stroke={OUT} strokeWidth={6} />
      {/* cracked hexagon salt crust */}
      {[500, 580, 690, 830, 1000].map((yy, r) => Array.from({length: 6 + r * 2}, (_, i) => {
        const w = 1960 / (6 + r * 2), x0 = -20 + i * w + (r % 2) * w * 0.5, hh = 14 + r * 9;
        return <path key={`${r}-${i}`} d={`M${x0} ${yy} l${w * 0.22} -${hh} l${w * 0.56} 0 l${w * 0.22} ${hh} l-${w * 0.22} ${hh} l-${w * 0.56} 0 Z`} fill="none" stroke="#BDB6CF" strokeWidth={3 + r * 0.8} />;
      }))}
      {/* puddles → stepped terraces */}
      {CANS.map((cn, i) => {
        const start = T.pour + cn.d + 0.25;
        const k = ease.out(clamp01((t - start) / 0.9));
        if (k <= 0) return null;
        const px = cn.x + 300, py = 830, rx = 230 * k, ry = 90 * k;
        return (
          <g key={i} {...lb('object', `c6s5pud${i}`)}>
            {[0, 1, 2].map((st) => {
              const sk = st === 0 ? 1 : ease.out(clamp01((t - T.floor - st * 0.12) / 0.4));
              if (sk <= 0) return null;
              const f = 1 - st * 0.28;
              return <ellipse key={st} cx={px} cy={py - st * 18 * set} rx={rx * f} ry={ry * f} fill={mixH(cn.c, st === 0 ? '#8A5A10' : '#FFFFFF', st === 0 ? 0.25 * set : 0.12 * st)} stroke={OUT} strokeWidth={6} opacity={sk} />;
            })}
            <ellipse cx={px - rx * 0.3} cy={py - ry * 0.3 - 36 * set} rx={rx * 0.18} ry={ry * 0.12} fill="#FFFFFF" opacity={0.6} />
          </g>
        );
      })}
      {/* the cans */}
      {CANS.map((cn, i) => {
        const at = T.cans + cn.d;
        if (t < at) return null;
        const y = move(t, at, [cn.x, -380], [cn.x, 600], 0.55, ease.outBack)[1];
        const spin = lerp(-160, 0, ease.out(clamp01((t - at) / 0.55)));
        const tip = ease.inOut(clamp01((t - T.pour - cn.d) / 0.4)) * 110;
        const fade = 1 - ease.inOut(clamp01((t - T.floor - 0.3) / 0.4));
        cueSfx('whoosh', `c6-s5-can${i}`, t < at + 0.3, cn.x, {at, hit: 0.3});
        const pour = clamp01((t - T.pour - cn.d - 0.25) / 0.25) * (1 - clamp01((t - T.floor) / 0.5));
        const mx = cn.x + 110 + 172, my = 600 - 14;
        return (
          <g key={i} opacity={fade}>
            {pour > 0 && (
              <g>
                <path d={`M${mx} ${my} Q${mx + 30} ${my + 80} ${cn.x + 300} ${600 + 230 * pour}`} fill="none" stroke={OUT} strokeWidth={62} strokeLinecap="round" />
                <path d={`M${mx} ${my} Q${mx + 30} ${my + 80} ${cn.x + 300} ${600 + 230 * pour}`} fill="none" stroke={cn.c} strokeWidth={48} strokeLinecap="round" />
                <path d={`M${mx - 8} ${my + 10} Q${mx + 18} ${my + 80} ${cn.x + 290} ${600 + 200 * pour}`} fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.5} />
              </g>
            )}
            <g transform={`translate(${cn.x + 110} ${y}) rotate(${tip}) translate(-110 0) rotate(${spin} 0 -130)`}>
              <PaintCan color={cn.c} id={`c6s5can${i}`} />
            </g>
          </g>
        );
      })}
      <Twinkles t={t} x={500} y={700} w={1300} h={200} n={14} o={set} seed={12} />
    </g>
  );
};

// ================================================================= S6 · 317.41 · «برك مويه تغلي، مالحة بشكل جنوني»
const POOL = {x: 960, y: 650, rx: 660, ry: 250};
const rimPath = (rx: number, ry: number, seed: number) => {
  const n = 28;
  const pts = Array.from({length: n}, (_, i) => {
    const a = (i / n) * Math.PI * 2, k = 1 + (rand(i * 3 + seed) - 0.5) * 0.08;
    return [Math.cos(a) * rx * k, Math.sin(a) * ry * k];
  });
  return 'M' + pts.map((p, i) => {
    const q = pts[(i + 1) % n];
    return `${p[0].toFixed(1)} ${p[1].toFixed(1)} Q${((p[0] + q[0]) / 2 * 1.04).toFixed(1)} ${((p[1] + q[1]) / 2 * 1.04).toFixed(1)}`;
  }).join(' ') + ` ${pts[0][0]} ${pts[0][1]} Z`;
};
const Crystal: React.FC<{x: number; y: number; s: number; seed: number}> = ({x, y, s, seed}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[-46, -10, -20, 120], [0, 0, 0, 170], [44, -6, 18, 130], [-18, 8, -40, 80], [24, 10, 36, 90]].map(([dx, dy, rot, h], i) => (
      <g key={i} transform={`translate(${dx} ${dy}) rotate(${rot + (rand(i + seed) - 0.5) * 8})`}>
        <path d={`M-18 0 L-18 ${-h * 0.75} L0 ${-h} L18 ${-h * 0.75} L18 0 Z`} fill="#F6F8FF" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        <path d={`M0 ${-h} L0 0 L18 0 L18 ${-h * 0.75} Z`} fill="#C9D4EC" />
        <path d={`M-18 0 L-18 ${-h * 0.75} L0 ${-h} L18 ${-h * 0.75} L18 0 Z`} fill="none" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      </g>
    ))}
  </g>
);
export const S6: React.FC<{t: number}> = ({t}) => {
  const g = uid('c06s6', 'g');
  const boil = ease.out(clamp01((t - T.boil) / 0.4));
  const grow = ease.out(clamp01((t - T.salty) / 0.6));
  const spike = t < T.crazy ? 0 : popAt(t, T.crazy).s * ease.out(clamp01((t - T.crazy) / 0.3));
  const shake = t >= T.crazy && t < T.crazy + 0.35 ? Math.sin((t - T.crazy) * 70) * 8 * (1 - (t - T.crazy) / 0.35) : 0;
  cueSfx('pop', 'c6-s6-crys', t >= T.salty && t < T.salty + 0.3, 420, {at: T.salty, hit: 0.2});
  cueSfx('impact', 'c6-s6-spike', t >= T.crazy && t < T.crazy + 0.3, 960, {at: T.crazy, hit: 0.1});
  const CR = [{x: 330, y: 700, s: 0.9}, {x: 860, y: 905, s: 1.0}, {x: 1600, y: 690, s: 0.85}];
  return (
    <g transform={`translate(${shake} 0)`}>
      <defs>
        <linearGradient id={g + 'bg'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#120836" /><stop offset="1" stopColor="#3A1E6A" /></linearGradient>
        <radialGradient id={g + 'w'} cx="0.45" cy="0.4" r="0.7"><stop offset="0" stopColor="#D8FF7A" /><stop offset="0.6" stopColor="#7ED83A" /><stop offset="1" stopColor="#3E9A2A" /></radialGradient>
        <clipPath id={g + 'c'}><ellipse cx={POOL.x} cy={POOL.y} rx={POOL.rx - 60} ry={POOL.ry - 40} /></clipPath>
      </defs>
      <rect x={0} y={0} width={W} height={H} fill={`url(#${g}bg)`} />
      <Twinkles t={t} x={60} y={30} w={1800} h={260} n={12} o={0.6} seed={40} />
      <Glow x={POOL.x} y={POOL.y} rx={900} ry={420} color={ACID} o={0.35} id="c6s6g" />
      {/* salt chimney */}
      <path d="M1440 470 L1490 260 L1520 250 L1560 470 Z" fill="#E7E1C8" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      <path d="M1505 255 L1560 470 L1520 470 Z" fill="#BFB696" />
      <Steam t={t} x={1505} y={250} n={5} s={0.9} seed={6} />
      {/* yellow lumpy rim + acid water */}
      <g transform={`translate(${POOL.x} ${POOL.y})`} {...lb('object', 'c6s6pool')}>
        <path d={rimPath(POOL.rx, POOL.ry, 3)} fill="#E8D42A" stroke={OUT} strokeWidth={9} />
        <path d={rimPath(POOL.rx - 30, POOL.ry - 18, 5)} fill="#C9AE1A" />
      </g>
      <ellipse cx={POOL.x} cy={POOL.y} rx={POOL.rx - 60} ry={POOL.ry - 40} fill={`url(#${g}w)`} stroke={OUT} strokeWidth={6} />
      <g clipPath={`url(#${g}c)`}>
        {Array.from({length: 34}, (_, i) => {
          const sp = 1.2 + rand(i * 7) * 1.6;
          const ph = (t * sp + rand(i * 3)) % 1;
          const bx = POOL.x + (rand(i * 11) - 0.5) * (POOL.rx * 1.6), by = POOL.y + (rand(i * 13) - 0.5) * POOL.ry * 1.3;
          const r = (8 + rand(i) * 22) * ph * (0.25 + boil * 0.75);
          return <circle key={i} cx={bx} cy={by - ph * 10} r={r} fill="none" stroke="#F4FFD0" strokeWidth={4} opacity={(1 - ph) * (0.3 + boil * 0.7)} />;
        })}
      </g>
      {Array.from({length: 4}, (_, i) => <Steam key={i} t={t} x={560 + i * 280} y={POOL.y - 60} n={4} s={0.8 + boil * 0.6} o={0.4 + boil * 0.6} seed={i + 10} />)}
      {/* salt crystals grow on the rim */}
      {CR.map((c, i) => {
        const k = ease.out(clamp01((t - T.salty - i * 0.12) / 0.5));
        if (k <= 0) return null;
        return <g key={i} {...lb('object', `c6s6cr${i}`)}><Crystal x={c.x} y={c.y} s={c.s * k * (1 + 0.45 * spike)} seed={i * 5} /></g>;
      })}
      {grow > 0 && <Twinkles t={t} x={300} y={600} w={1400} h={300} n={8} o={grow} seed={50} />}
      <NPill text="تغلي" x={1560} y={150} size={56} kind="red" id="c6s6boil" p={(t - T.boil) / 0.3} />
      <NPill text="مالحة" x={330} y={470} size={56} kind="white" id="c6s6salt" p={(t - T.salty - 0.1) / 0.3} />
    </g>
  );
};

// ================================================================= S7 · 320.71 · «وحمضية لدرجة إن بعضها أقوى من حمض البطارية»
const Tube: React.FC<{x: number; level: number; color: string; t: number; glow?: number; id: string}> = ({x, level, color, t, glow = 0, id}) => {
  const g = uid('c06tube', id);
  const base = 830, h = 520, w = 110;
  const ly = base - 10 - level * (h - 20);
  return (
    <g {...lb('object', id)}>
      <defs>
        <clipPath id={g}><rect x={x - w / 2 + 8} y={base - h + 8} width={w - 16} height={h - 16} rx={40} /></clipPath>
        <linearGradient id={g + 'l'} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={mixH(color, '#FFFFFF', 0.35)} /><stop offset="1" stopColor={mixH(color, '#05030F', 0.3)} /></linearGradient>
      </defs>
      <ellipse cx={x} cy={base + 14} rx={110} ry={20} fill={color} opacity={0.25 + 0.3 * glow} />
      {level > 0.02 && <rect x={x - 90} y={ly - 40} width={180} height={base - ly + 40} rx={60} fill={color} opacity={0.12 + 0.18 * glow} />}
      <rect x={x - w / 2} y={base - h} width={w} height={h} rx={48} fill="#FFFFFF" opacity={0.08} />
      <g clipPath={`url(#${g})`}>
        <path d={`M${x - 80} ${ly + Math.sin(t * 4) * 4} Q${x} ${ly - 12} ${x + 80} ${ly + Math.sin(t * 4 + 2) * 4} L${x + 80} ${base + 20} L${x - 80} ${base + 20} Z`} fill={`url(#${g}l)`} />
        {Array.from({length: 6}, (_, i) => {
          const ph = (t * (0.8 + rand(i) * 0.6) + rand(i * 3)) % 1;
          const by = base - 20 - ph * (base - ly - 20);
          return by > ly ? <circle key={i} cx={x - 30 + rand(i * 5) * 60} cy={by} r={5 + rand(i * 2) * 6} fill="#FFFFFF" opacity={0.5} /> : null;
        })}
      </g>
      <rect x={x - w / 2} y={base - h} width={w} height={h} rx={48} fill="none" stroke={OUT} strokeWidth={10} />
      <rect x={x - w / 2 + 6} y={base - h + 6} width={w - 12} height={h - 12} rx={42} fill="none" stroke="#E8F4FF" strokeWidth={3} opacity={0.6} />
      <line x1={x - 32} y1={base - h + 50} x2={x - 32} y2={base - 60} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.3} />
      {[0.25, 0.5, 0.75].map((k) => <line key={k} x1={x + 18} x2={x + 42} y1={base - k * h} y2={base - k * h} stroke="#FFFFFF" strokeWidth={4} opacity={0.6} />)}
    </g>
  );
};
export const S7: React.FC<{t: number}> = ({t}) => {
  const lvL = t < T.acid ? 0 : t < T.degree ? 0.55 * ease.out(clamp01((t - T.acid) / 0.9)) : t < T.battery ? lerp(0.55, 0.78, ease.inOut(clamp01((t - T.degree) / 0.8))) : lerp(0.78, 1, ease.out(clamp01((t - T.battery - 0.15) / 0.5)));
  const lvR = 0.65 * ease.out(clamp01((t - T.stronger - 0.15) / 0.8));
  const bx = moveTo(t, T.stronger - 0.1, 2200, 1500, 0.55);
  const win = ease.out(clamp01((t - T.battery - 0.15) / 0.4));
  const aq = popAt(t, T.battery + 0.2);
  cueSfx('water', 'c6-s7-fillL', t >= T.acid && t < T.acid + 0.3, 700, {at: T.acid, hit: 0.2, gain: 0.6});
  return (
    <g>
      <NightSky t={t} id="c6s7sky" />
      <GridFloor id="c6s7floor" t={t} />
      <Tube x={700} level={lvL} color={ACID} t={t} glow={win} id="c6s7L" />
      <Tube x={1240} level={lvR} color={YEL} t={t} id="c6s7R" />
      <Pic src={EL('dallol-pools-tile')} x={700} y={228} h={120} ar={AR.tile} glow={ACID} id="c6s7tile" />
      {t >= T.stronger - 0.1 && <Pic src={EL('car-battery')} x={bx} y={650} h={220} ar={AR.battery} glow={YEL} id="c6s7bat" />}
      {t >= T.battery + 0.2 && (
        <g transform={`translate(830 ${330 + Math.sin(t * 5) * 8}) scale(${aq.s})`} opacity={aq.o}>
          <path d="M-24 60 L24 60 L24 0 L52 0 L0 -60 L-52 0 L-24 0 Z" fill={RED} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
        </g>
      )}
      <NPill text="حمضية" x={700} y={905} size={52} kind="green" id="c6s7acid" p={(t - T.acid) / 0.3} />
      <NPill text="حمض البطارية" x={1300} y={905} size={52} kind="white" id="c6s7bat" p={(t - T.battery) / 0.3} />
      <NPill text="أقوى" x={700} y={110} size={60} kind="gold" id="c6s7str" p={(t - T.battery - 0.2) / 0.3} />
    </g>
  );
};

// ================================================================= S8 · 323.71 · «وهنا السالفة اللي خلت العلماء يهتمون فيها»
const Monitor: React.FC<{t: number; on: number; id: string}> = ({t, on, id}) => {
  const x = 1250, y = 430, w = 680, h = 420;
  const g = uid('c06mon', id);
  const flick = on > 0 && on < 1 ? (Math.sin(t * 90) > 0 ? 1 : 0.4) : 1;
  return (
    <g {...lb('object', id)}>
      <defs><clipPath id={g}><rect x={x - w / 2 + 24} y={y - h / 2 + 24} width={w - 48} height={h - 48} rx={10} /></clipPath></defs>
      <rect x={x - 22} y={y + h / 2} width={44} height={110} fill="#2A2440" stroke={OUT} strokeWidth={6} />
      <rect x={x - 130} y={y + h / 2 + 100} width={260} height={26} rx={10} fill="#2A2440" stroke={OUT} strokeWidth={6} />
      <rect x={x - w / 2 - 20} y={y - h / 2 - 20} width={w + 40} height={h + 40} rx={36} fill={CYAN} opacity={0.18 * on} />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={26} fill="#16122A" stroke={OUT} strokeWidth={10} />
      <rect x={x - w / 2 + 24} y={y - h / 2 + 24} width={w - 48} height={h - 48} rx={10} fill="#05030F" />
      {on > 0 && (
        <g clipPath={`url(#${g})`} opacity={on * flick}>
          <rect x={x - w / 2} y={y - h / 2} width={w} height={h} fill="#1A1040" />
          <Pic src={EL('dallol-pools-tile')} x={x} y={y + 10} h={360} ar={AR.tile} glow={ACID} id={id + 'img'} />
          {Array.from({length: 18}, (_, i) => <line key={i} x1={x - w / 2} x2={x + w / 2} y1={y - h / 2 + i * 24 + ((t * 40) % 24)} y2={y - h / 2 + i * 24 + ((t * 40) % 24)} stroke="#FFFFFF" strokeWidth={2} opacity={0.06} />)}
        </g>
      )}
      <path d={`M${x - w / 2 + 40} ${y - h / 2 + 40} L${x - w / 2 + 160} ${y - h / 2 + 40} L${x - w / 2 + 40} ${y - h / 2 + 140} Z`} fill="#FFFFFF" opacity={0.08} />
    </g>
  );
};
export const S8: React.FC<{t: number}> = ({t}) => {
  const on = ease.out(clamp01((t - T.story) / 0.35));
  const lean = ease.inOut(clamp01((t - T.care) / 0.45)) * 7;
  const sc = [{to: 800, d: 0}, {to: 470, d: 0.12}];
  cueSfx('toggle', 'c6-s8-on', t >= T.story && t < T.story + 0.3, 1250, {at: T.story, hit: 0.05});
  return (
    <g>
      <LabWorld t={t} id="c6s8lab" />
      <Monitor t={t} on={on} id="c6s8mon" />
      {sc.map((s, i) => {
        const at = T.sci + s.d;
        if (t < at - 0.02) return null;
        const x = moveTo(t, at, -200, s.to, 0.75);
        const walking = t < at + 0.75;
        cueSfx('swoosh', `c6-s8-sci${i}`, t < at + 0.3, 300, {at, hit: 0.2});
        return (
          <g key={i} transform={`rotate(${lean} ${x} 1060)`}>
            <StoryPerson x={x} y={1060} s={1.25} t={t} id={`c6s8sc${i}`} role="scientist" outfit="labcoat" glasses rim={CYAN} pose={walking ? 'walk' : i === 0 && t >= T.care ? 'point' : 'think'} prop={i === 1 ? 'clipboard' : undefined} />
          </g>
        );
      })}
      {t >= T.care && <Bubble t={t} at={T.care} lines={['؟']} x={1000} y={330} tx={880} ty={560} size={96} />}
    </g>
  );
};

// ================================================================= S9 · 326.51 · «في العادة، وين ما لقينا مويه، لقينا حياة»
const RULE_FRONT = RULE.front.replace('… ', '…\n');
const Arrow: React.FC<{t: number; at: number; d: string; len: number}> = ({t, at, d, len}) => {
  const p = ease.inOut(clamp01((t - at) / 0.45));
  if (p <= 0) return null;
  return (
    <g>
      <path d={d} fill="none" stroke={OUT} strokeWidth={18} strokeLinecap="round" strokeDasharray={`${len * p} ${len}`} />
      <path d={d} fill="none" stroke={GOLD} strokeWidth={9} strokeLinecap="round" strokeDasharray={`${len * p} ${len}`} />
    </g>
  );
};
export const S9: React.FC<{t: number}> = ({t}) => {
  const dq = popAt(t, T.water - 0.1);
  const sq = popAt(t, T.life + 0.3);
  cueSfx('pop', 'c6-s9-drop', t >= T.water - 0.1 && t < T.water + 0.2, 660, {at: T.water - 0.1, hit: 0.125});
  cueSfx('swish', 'c6-s9-arrow', t >= T.life - 0.1 && t < T.life + 0.2, 1160, {at: T.life - 0.1, hit: 0.25});
  return (
    <g>
      <NightSky t={t} id="c6s9sky" />
      <GridFloor id="c6s9floor" t={t} />
      <Glow x={1160} y={480} rx={760} ry={360} color="#9B5CFF" o={0.35} id="c6s9g" />
      <RuleTablet t={t} id="c6-rule9" x={1160} y={500} w={1150} h={380} text={RULE_FRONT} textSize={96} at={T.rule} />
      {t >= T.water - 0.1 && <g transform={zoomT(dq.s, 660, 190)} opacity={dq.o}><Drop x={660} y={190} h={130} glow={1 + 0.3 * Math.sin(t * 4)} id="c6s9drop" /></g>}
      <Arrow t={t} at={T.life - 0.1} d="M740 150 Q1160 30 1560 150" len={900} />
      {t >= T.life + 0.3 && (
        <g transform={zoomT(sq.s, 1640, 190)} opacity={sq.o}>
          <Sprout x={1640} y={180} h={130} id="c6s9sprout" />
          <Microbe x={1745} y={150} s={0.55} t={t} color={GREEN} seed={1} />
          <Microbe x={1730} y={240} s={0.45} t={t} color={CYAN} seed={2} />
        </g>
      )}
    </g>
  );
};

// ================================================================= S10 · 329.61 · «حتى في أعماق المحيط وعند البراكين اللي تحت البحر… عايشة»
const Smoker: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g {...lb('object', 'c6smoker')}>
    {/* plume */}
    {Array.from({length: 14}, (_, i) => {
      const ph = (t * 0.4 + i / 14) % 1;
      const py = y - 470 - ph * 520, px = x + Math.sin(ph * 5 + i) * 40 + ph * 80;
      return <circle key={i} cx={px} cy={py} r={40 + ph * 110} fill={mixH('#1A1626', '#3A3450', ph)} opacity={0.85 * (1 - ph * 0.85)} />;
    })}
    <path d={`M${x - 190} ${y} L${x - 120} ${y - 260} L${x - 90} ${y - 330} L${x - 80} ${y - 470} L${x + 80} ${y - 470} L${x + 95} ${y - 330} L${x + 130} ${y - 250} L${x + 200} ${y} Z`} fill="#3A3048" stroke={OUT} strokeWidth={10} strokeLinejoin="round" />
    <path d={`M${x + 20} ${y - 470} L${x + 80} ${y - 470} L${x + 95} ${y - 330} L${x + 130} ${y - 250} L${x + 200} ${y} L${x + 60} ${y} Z`} fill="#241E32" />
    {[`M${x - 60} ${y - 420} l20 50 l-14 40 l24 60`, `M${x + 40} ${y - 300} l-20 50 l22 40 l-10 70`, `M${x - 120} ${y - 120} l30 40 l-10 50`, `M${x + 120} ${y - 140} l-24 50 l16 50`].map((d, i) => (
      <g key={i}>
        <path d={d} fill="none" stroke="#FF8A2A" strokeWidth={16} opacity={0.35 + 0.15 * Math.sin(t * 5 + i)} strokeLinecap="round" />
        <path d={d} fill="none" stroke="#FFC24A" strokeWidth={6} strokeLinecap="round" />
      </g>
    ))}
    <ellipse cx={x} cy={y - 472} rx={84} ry={18} fill="#FF7A2A" stroke={OUT} strokeWidth={6} />
  </g>
);
const TubeWorm: React.FC<{x: number; y: number; h: number; t: number; seed: number}> = ({x, y, h, t, seed}) => {
  const sw = Math.sin(t * 2 + seed) * 6;
  return (
    <g>
      <path d={`M${x} ${y} Q${x + sw} ${y - h * 0.5} ${x + sw * 1.5} ${y - h}`} fill="none" stroke={OUT} strokeWidth={22} strokeLinecap="round" />
      <path d={`M${x} ${y} Q${x + sw} ${y - h * 0.5} ${x + sw * 1.5} ${y - h}`} fill="none" stroke="#F2EEE6" strokeWidth={13} strokeLinecap="round" />
      <ellipse cx={x + sw * 1.5} cy={y - h - 10} rx={16} ry={20} fill={RED} stroke={OUT} strokeWidth={5} />
    </g>
  );
};
export const S10: React.FC<{t: number}> = ({t}) => {
  const g = uid('c06s10', 'g');
  // the camera dives: we start near the bright surface (gradient top) and end in the deep (gradient bottom fills the frame)
  const cy = lerp(1250, 0, ease.inOut(clamp01((t - T.descend) / 1.25)));
  const rise = ease.out(clamp01((t - T.vents + 0.1) / 0.7));
  const ventY = 1080 + 40 + (1 - rise) * 560;
  const shake = t >= T.vents && t < T.vents + 0.6 ? Math.sin((t - T.vents) * 60) * 5 * (1 - (t - T.vents) / 0.6) : 0;
  const life = ease.out(clamp01((t - T.tiny) / 0.5));
  return (
    <g transform={`translate(${shake} 0)`}>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1E6AB8" /><stop offset="0.45" stopColor="#0A2A5E" /><stop offset="1" stopColor="#051640" /></linearGradient>
        <linearGradient id={g + 'r'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#BFE6FF" stopOpacity={1} /><stop offset="1" stopColor="#BFE6FF" stopOpacity={0} /></linearGradient>
      </defs>
      <g transform={`translate(0 ${cy})`}>
        <rect x={0} y={-1300} width={W} height={2400} fill={`url(#${g})`} />
        {[300, 760, 1200, 1600].map((x, i) => <path key={i} d={`M${x} -1300 L${x + 120} -1300 L${x + 380} -200 L${x + 80} -200 Z`} fill={`url(#${g}r)`} opacity={0.1 + 0.04 * Math.sin(t * 1.5 + i)} />)}
        {/* the seabed comes into view as the camera reaches the deep */}
        <path d="M-20 1110 L-20 930 Q160 860 380 905 T820 890 T1260 915 T1700 875 T1940 900 L1940 1110 Z" fill="#0C1B42" stroke={OUT} strokeWidth={6} />
        {[[230, 905, 70], [610, 900, 46], [1380, 905, 58], [1760, 885, 80]].map(([x, y, r], i) => (
          <path key={i} d={`M${x - r} ${y + 10} Q${x - r * 0.6} ${y - r * 0.8} ${x} ${y - r * 0.9} Q${x + r * 0.7} ${y - r * 0.7} ${x + r} ${y + 10} Z`} fill="#13254F" stroke={OUT} strokeWidth={5} />
        ))}
        <path d={`M-20 -1300 Q480 -1320 960 -1300 T1940 -1300`} fill="none" stroke="#BFE6FF" strokeWidth={10} opacity={0.6} />
      </g>
      {/* marine snow */}
      {Array.from({length: 40}, (_, i) => {
        const ph = (t * (0.04 + rand(i) * 0.04) + rand(i * 9)) % 1;
        return <circle key={i} cx={rand(i * 3) * W + Math.sin(t + i) * 10} cy={ph * H} r={2 + rand(i * 5) * 3} fill="#DCEBFF" opacity={0.5} />;
      })}
      {rise > 0 && (
        <g>
          <Glow x={960} y={ventY - 300} rx={420} ry={360} color="#FF7A2A" o={0.35 * rise} id="c6s10vg" />
          <path d={`M-20 ${ventY - 10} Q480 ${ventY - 70} 960 ${ventY - 30} T1940 ${ventY - 20} L1940 1200 L-20 1200 Z`} fill="#141026" stroke={OUT} strokeWidth={6} />
          <Smoker t={t} x={960} y={ventY} />
          {life > 0 && [[770, 120, 0], [820, 160, 1], [870, 110, 2], [1050, 150, 3], [1100, 120, 4], [1150, 170, 5]].map(([x, h, s], i) => {
            const k = ease.out(clamp01((t - T.tiny - 0.2 - i * 0.08) / 0.35));
            return k > 0 ? <TubeWorm key={i} x={x} y={ventY - 40} h={h * k} t={t} seed={s} /> : null;
          })}
          {life > 0 && (
            <g opacity={life}>
              <ParticleSwarm t={t} x={960} y={ventY - 330} r={300} n={18} color={GREEN} seed={3} at={T.tiny} />
              {Array.from({length: 8}, (_, i) => {
                const a = t * 0.6 + (i / 8) * Math.PI * 2;
                return <Microbe key={i} x={960 + Math.cos(a) * (230 + 40 * rand(i))} y={ventY - 330 + Math.sin(a) * 170} s={0.8} t={t} color={i % 2 ? CYAN : GREEN} seed={i} />;
              })}
            </g>
          )}
        </g>
      )}
      <NPill text="أعماق المحيط" x={1540} y={150} size={52} kind="cyan" id="c6s10deep" p={(t - T.deep) / 0.3} />
      <NPill text="براكين تحت البحر" x={1470} y={560} size={52} kind="white" id="c6s10vent" p={(t - T.vents - 0.15) / 0.3} />
      <MarkPill t={t} at={T.alive} text="عايشة" x={430} y={190} mark="check" size={72} id="c6s10alive" />
    </g>
  );
};

// ================================================================= S11 · 335.41 · «بس في 2019، فريق علماء درس برك دلول»
const S11K: PK[] = [[335.41, 0.58, 0.62, 1.14], [339.31, 0.46, 0.6, 1.14]];
const TEAM = [{to: 760, d: 0.12, prop: 'clipboard' as const}, {to: 1000, d: 0, prop: 'flask' as const}, {to: 1240, d: 0.24, prop: undefined}];
export const S11: React.FC<{t: number}> = ({t}) => {
  const dip = ease.inOut(clamp01((t - T.study) / 0.5));
  return (
    <g>
      <Plate t={t} keys={S11K} filter="saturate(0.9) brightness(0.62)" id="c6s11" />
      <rect x={0} y={0} width={W} height={H} fill="#1E0B4A" opacity={0.18} />
      <PlateFx t={t} kind="smoke" density={0.8} seed={7} />
      <YearBadge t={t} at={T.y2019} year={2019} from={2026} x={1600} y={260} label="سنة" id="c6s11y" size={110} />
      {TEAM.map((m, i) => {
        const at = T.team + m.d;
        if (t < at - 0.02) return null;
        const x = moveTo(t, at, -220 - i * 60, m.to, 1.1);
        const walking = t < at + 1.1;
        const mid = i === 1;
        const rot = mid ? dip * 22 : 0;
        return (
          <g key={i} transform={`rotate(${rot} ${x} 1060)`}>
            <StoryPerson x={x} y={1060} s={0.95} t={t} id={`c6s11sc${i}`} role="scientist" outfit="labcoat" glasses rim={CYAN} prop={m.prop} pose={walking ? 'walk' : mid ? 'hold' : i === 0 ? 'think' : 'point'} />
          </g>
        );
      })}
      {t >= T.study + 0.4 && (() => {
        const k = clamp01((t - T.study - 0.4) / 0.8);
        cueSfx('sparkle', 'c6-s11-glint', t < T.study + 0.7, 1140, {at: T.study + 0.4, hit: 0.15});
        return <Sparkle x={1150} y={880} r={36 * Math.sin(k * Math.PI) + 8} o={1 - k * 0.6} color="#D8FF7A" />;
      })()}
    </g>
  );
};

// ================================================================= S12 · 339.31 · «لقوا كائنات دقيقة في المنطقة اللي حولها، أما البرك نفسها…»
const S12K: PK[] = [[339.31, 0.5, 0.62, 1.3], [342.91, 0.48, 0.6, 1.36]];
const LensSalt: React.FC<{t: number; r: number}> = ({t, r}) => (
  <g>
    <rect x={-r} y={-r} width={2 * r} height={2 * r} fill="#E8E4F0" />
    {Array.from({length: 7}, (_, i) => <path key={i} d={`M${-r + i * 70} ${-r} l40 ${2 * r}`} stroke="#C9C2DA" strokeWidth={4} />)}
    {Array.from({length: 7}, (_, i) => <Microbe key={i} x={Math.cos(i * 2.1 + t * 0.4) * r * 0.55} y={Math.sin(i * 2.7 + t * 0.3) * r * 0.5} s={1.1} t={t} color={i % 2 ? CYAN : GREEN} seed={i} />)}
  </g>
);
const LensPool: React.FC<{t: number; r: number}> = ({t, r}) => (
  <g>
    <rect x={-r} y={-r} width={2 * r} height={2 * r} fill="#8ED83A" />
    <circle cx={-r * 0.2} cy={-r * 0.2} r={r * 0.9} fill="#C8F46A" opacity={0.5} />
    {Array.from({length: 12}, (_, i) => {
      const ph = (t * (1 + rand(i) * 1.2) + rand(i * 3)) % 1;
      return <circle key={i} cx={(rand(i * 7) - 0.5) * r * 1.6} cy={(rand(i * 5) - 0.5) * r * 1.5 - ph * 30} r={6 + 20 * ph} fill="none" stroke="#F4FFD0" strokeWidth={4} opacity={1 - ph} />;
    })}
  </g>
);
export const S12: React.FC<{t: number}> = ({t}) => {
  const [mx, my] = move(t, T.pools, [1020, 700], [740, 400], 0.8);
  const swap = ease.inOut(clamp01((t - T.pools - 0.3) / 0.5));
  const mq = t < T.micro ? 0 : 1;
  const [ix, iy] = move(t, T.micro - 0.1, [1500, 1250], [1020, 700], 0.7);
  const x = t < T.pools ? ix : mx, y = t < T.pools ? iy : my;
  const quiet = clamp01((t - 342.31) / 0.3);
  cueSfx('whoosh', 'c6-s12-glide', t >= T.pools && t < T.pools + 0.3, 760, {at: T.pools, hit: 0.35, gain: 0.6});
  return (
    <g>
      <Plate t={t} keys={S12K} filter={`saturate(${(1 - 0.35 * quiet).toFixed(3)}) brightness(${(0.82 - 0.15 * quiet).toFixed(3)})`} id="c6s12" />
      <PlateFx t={t} kind="smoke" density={0.8} seed={9} />
      {mq > 0 && (
        <Magnifier t={t} at={T.micro - 0.1} x={x} y={y} r={230} id="c6s12mag">
          <g opacity={1 - swap}><LensSalt t={t} r={230} /></g>
          <g opacity={swap}><LensPool t={t} r={230} /></g>
        </Magnifier>
      )}
      {t >= T.around && t < T.pools + 0.6 && (
        <g opacity={1 - clamp01((t - T.pools - 0.2) / 0.3)}>
          <MarkPill t={t} at={T.around} text="حولها" x={1400} y={520} mark="check" size={72} id="c6s12around" />
        </g>
      )}
    </g>
  );
};

// ================================================================= S13 ★ · 342.86 · «ما فيها حياة. مويه، وما فيها شي حي»
const TAB13 = {x: 1060, y: 500, w: 1150, h: 380};
export const S13: React.FC<{t: number}> = ({t}) => {
  const push = lerp(1, 1.04, ease.inOut(clamp01((t - T.s13) / 3)));
  const punch = 1 + 0.07 * ease.inOut(clamp01((t - T.punch) / 0.3));
  const wither = ease.inOut(clamp01((t - T.wither) / 0.45));
  const fallK = clamp01((t - T.wither - 0.5) / 0.5);
  const spY = 220 + fallK * fallK * 1100;
  const pulse = t >= T.drop ? Math.max(0, Math.sin(clamp01((t - T.drop) / 0.6) * Math.PI)) : 0;
  cueSfx('fall', 'c6-s13-wither', t >= T.wither + 0.5 && t < T.wither + 0.8, 1720, {at: T.wither + 0.5, hit: 0.3});
  cueSfx('ding', 'c6-s13-drop', t >= T.drop && t < T.drop + 0.3, 420, {at: T.drop, hit: 0.15, gain: 0.7});
  return (
    <g>
      <Plate t={t} keys={[[342.86, 0.5, 0.58, 1.2], [345.91, 0.5, 0.58, 1.24]]} filter="blur(7px) saturate(0.85) brightness(0.5)" id="c6s13" />
      <PlateFx t={t} kind="smoke" density={1.1} seed={13} />
      <g transform={zoomT(push * punch, TAB13.x, TAB13.y)}>
        <Glow x={TAB13.x} y={TAB13.y} rx={760} ry={360} color="#FFC928" o={0.25 * clamp01((t - CRACK) / 0.3)} id="c6s13g" />
        <RuleTablet t={t} id="c6-rule13" x={TAB13.x} y={TAB13.y} w={TAB13.w} h={TAB13.h} text={RULE_FRONT} truth={RULE.truth} textSize={96} crackAt={CRACK} flipAt={FLIP} />
        <g transform={zoomT(1 + 0.25 * pulse, 400, 210)}>
          {pulse > 0 && <circle cx={400} cy={210} r={80 + 60 * clamp01((t - T.drop) / 0.6)} fill="none" stroke={CYAN} strokeWidth={6} opacity={1 - clamp01((t - T.drop) / 0.6)} />}
          <Drop x={400} y={210} h={130} glow={1 + pulse} id="c6s13drop" />
        </g>
        <Badge x={480} y={290} t={t} at={T.drop} kind="check" r={32} />
        {fallK < 1 && <g transform={`rotate(${fallK * 40} 1720 ${spY})`}><Sprout x={1720} y={spY} h={130} wither={wither} o={1 - fallK * 0.5} id="c6s13sprout" /></g>}
        <Badge x={1720} y={220} t={t} at={T.wither + 0.55} kind="cross" r={40} />
      </g>
      <Magnifier t={t} x={250} y={830} r={105} angle={-30} id="c6s13mag"><LensPool t={t} r={105} /></Magnifier>
      <Flash t={t} at={CRACK} strength={0.4} />
      <RevealRing t={t} at={FLIP} x={TAB13.x} y={TAB13.y} r={520} color="#F5D27A" boom={false} />
    </g>
  );
};

// ================================================================= S14 · 345.91 · «لو لقينا مويه على كوكب ثاني، ما يعني بالضرورة إننا بنلقى فيه حياة»
const PL = {x: 1280, y: 520, r: 250};
export const S14: React.FC<{t: number}> = ({t}) => {
  const rush = 1 + 0.12 * ease.inOut(clamp01((t - T.means) / 0.9));
  const sil = 1; const wake = ease.out(clamp01((t - T.means) / 0.6));
  const lit = ease.inOut(clamp01((t - T.planet) / 0.45));
  const scanK = ease.inOut(clamp01((t - T.scan) / 1.1));
  const g = uid('c06s14', 'c');
  cueSfx('swish', 'c6-s14-sil', t >= T.means && t < T.means + 0.3, PL.x, {at: T.means, hit: 0.3, gain: 0.6});
  return (
    <g>
      <g transform={zoomT(rush, 960, 540)}><SpaceWorld t={t} id="c6s14space" /></g>
      {sil > 0 && (
        <g {...lb('object', 'c6s14planet')}>
          <defs><clipPath id={g}><circle cx={PL.x} cy={PL.y} r={PL.r} /></clipPath></defs>
          <Glow x={PL.x} y={PL.y} rx={PL.r * 1.9} color={CYAN} o={0.2 + 0.1 * wake + 0.45 * lit} id="c6s14g" />
          <g><Planet x={PL.x} y={PL.y} r={PL.r} color="#2E6FD0" band="#5FB0F0" id="c6s14pl" t={t} /></g>
          <circle cx={PL.x} cy={PL.y} r={PL.r} fill="#5A6680" opacity={(0.78 - 0.13 * wake) * (1 - lit)} stroke="#9FB4D8" strokeWidth={6} strokeOpacity={0.7 * (1 - lit)} />
          {lit > 0 && <Twinkles t={t} x={PL.x - PL.r} y={PL.y - PL.r} w={PL.r * 2} h={PL.r * 2} n={6} o={lit} seed={70} color="#BFF0FF" />}
          {scanK > 0 && scanK < 1 && (
            <g clipPath={`url(#${g})`}>
              <rect x={PL.x - PL.r + scanK * PL.r * 2 - 60} y={PL.y - PL.r} width={60} height={PL.r * 2} fill={CYAN} opacity={0.25} />
              <line x1={PL.x - PL.r + scanK * PL.r * 2} x2={PL.x - PL.r + scanK * PL.r * 2} y1={PL.y - PL.r} y2={PL.y + PL.r} stroke={CYAN} strokeWidth={6} strokeDasharray="18 12" />
            </g>
          )}
        </g>
      )}
      <RevealRing t={t} at={T.planet} x={PL.x} y={PL.y} r={PL.r + 60} color="#9BEBFF" />
      <MarkPill t={t} at={T.wet} text="مويه" x={880} y={260} mark="check" size={72} id="c6s14wet" />
      <NPill text="حياة؟" x={880} y={400} size={64} kind="grey" id="c6s14life" p={(t - T.lifeQ) / 0.3} />
    </g>
  );
};

// ================================================================= S15 ★ · 351.91 · «يعني أحلى مكان بالألوان… هو المكان اللي رفضته الحياة»
const S15K: PK[] = [[351.91, 0.5, 0.6, 1.35], [356.11, 0.5, 0.55, 1.0]];
const RIM = {x: 960, y: 650, rx: 600, ry: 270};
const MOTES = Array.from({length: 30}, (_, i) => {
  const side = i % 4, u = rand(i * 7 + 1);
  const from: P2 = side === 0 ? [u * W, -40] : side === 1 ? [W + 40, 120 + u * 860] : side === 2 ? [u * W, H + 40] : [-40, 120 + u * 860];
  const a = Math.atan2(from[1] - RIM.y, (from[0] - RIM.x) * (RIM.ry / RIM.rx));
  const hit: P2 = [RIM.x + Math.cos(a) * RIM.rx * 1.02, RIM.y + Math.sin(a) * RIM.ry * 1.02];
  return {from, hit, start: 353.97 + rand(i * 3) * 0.5, arrive: 355.25 + (rand(i * 5) - 0.5) * 0.24, leaf: i % 8 === 0, color: i % 2 ? GREEN : CYAN};
});
export const S15: React.FC<{t: number}> = ({t}) => {
  const bloom = ease.inOut(clamp01((t - T.pretty) / 0.9));
  const r1 = 960 + textWidth('أحلى مكان بالألوان…', 130) / 2;
  const r2 = 960 + textWidth('رفضته الحياة', 130) / 2;
  return (
    <g>
      <Plate t={t} keys={S15K} filter={`saturate(${lerp(1, 1.4, bloom).toFixed(3)}) brightness(${lerp(0.92, 1.05, bloom).toFixed(3)})`} id="c6s15" />
      <PlateFx t={t} kind="smoke" density={0.7} seed={15} />
      <Twinkles t={t} x={100} y={380} w={1720} h={600} n={26} o={bloom} seed={90} color="#FFF6C8" />
      {MOTES.map((m, i) => {
        if (t < m.start) return null;
        const inK = ease.inOut(clamp01((t - m.start) / (m.arrive - m.start)));
        const outK = ease.out(clamp01((t - m.arrive) / 0.6));
        const bx = m.hit[0] + (m.from[0] - m.hit[0]) * 0.18 * outK, by = m.hit[1] + (m.from[1] - m.hit[1]) * 0.18 * outK;
        const x = t < m.arrive ? lerp(m.from[0], m.hit[0], inK) : bx, y = t < m.arrive ? lerp(m.from[1], m.hit[1], inK) : by;
        const o = clamp01((t - m.start) / 0.3) * (1 - outK);
        if (o <= 0.01) return null;
        if (i % 6 === 0) cueSfx('tick', `c6-s15-m${i}`, t >= m.arrive && t < m.arrive + 0.1, x, {at: m.arrive, hit: 0.02, gain: 0.5});
        const fl = t >= m.arrive && t < m.arrive + 0.3 ? 1 - (t - m.arrive) / 0.3 : 0;
        return (
          <g key={i} opacity={o}>
            {fl > 0 && <circle cx={m.hit[0]} cy={m.hit[1]} r={20 + 40 * (1 - fl)} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={fl} />}
            <circle cx={x} cy={y} r={22} fill={m.color} opacity={0.3} />
            {m.leaf
              ? <path d="M0 0 Q-22 -14 -28 6 Q-12 14 0 0 Z" transform={`translate(${x} ${y}) scale(1.4) rotate(${t * 60 + i * 30})`} fill={GREEN} stroke={OUT} strokeWidth={3} />
              : <Microbe x={x} y={y} s={0.5} t={t} color={m.color} seed={i} />}
          </g>
        );
      })}
      <WordPop t={t} id="c6s15a" y={150} size={130} right={r1} words={[{w: 'أحلى', at: T.pretty}, {w: 'مكان', at: T.pretty2}, {w: 'بالألوان…', at: T.pretty3, tone: 'gold'}]} />
      <WordPop t={t} id="c6s15b" y={320} size={130} right={r2} words={[{w: 'رفضته', at: T.refused, tone: 'red'}, {w: 'الحياة', at: T.refused2}]} />
    </g>
  );
};

// ================================================================= S16 · 356.13 · the GLOBE (pin 5) → turn to Egypt (the whales)
const SQ = st('socotra'), NT = st('natron'), DV = st('darvaza'), WB = st('wahbah'), HT = st('hitan');
const ARTAR: Record<string, number> = {'wahbah-crater-tile': 1.337, 'darvaza-fire-tile': 1.275, 'natron-lake-tile': 1.319, 'dragon-blood-tree': AR.tree, 'dallol-pools-tile': AR.tile};
const ART = (n: string) => ({src: EL(n), ar: ARTAR[n] ?? 1.3});
const STATIONS: GlobeStation[] = [
  {id: 'wahbah', lon: WB.lon, lat: WB.lat, name: WB.name, at: 0, icon: ART(WB.icon), rule: {at: 0}},
  {id: 'darvaza', lon: DV.lon, lat: DV.lat, name: DV.name, at: DV.at as number, icon: ART(DV.icon), rule: {at: DV.chipAt as number}, routeFrom: 'wahbah'},
  {id: 'natron', lon: NT.lon, lat: NT.lat, name: NT.name, at: NT.at as number, icon: ART(NT.icon), rule: {at: NT.chipAt as number}, routeFrom: 'darvaza'},
  {id: 'socotra', lon: SQ.lon, lat: SQ.lat, name: SQ.name, at: SQ.at as number, icon: ART(SQ.icon), rule: {at: SQ.chipAt as number}, routeFrom: 'natron'},
  {id: 'dallol', lon: DL.lon, lat: DL.lat, name: DL.name, at: PIN, icon: ART(DL.icon), rule: {at: CHIP}, routeFrom: 'socotra', glow: GOLD},
  // not dropped yet: only positions (the next stop + the old sea over North Africa)
  {id: 'hitan', lon: HT.lon, lat: HT.lat, name: HT.name, at: 9999},
  {id: 'sea', lon: 22, lat: 27, name: '', at: 9999},
];
const GP: Omit<GlobeBoardProps, 't'> = {
  id: 'c6-globe', x: 1120, y: 500, r: 330, stations: STATIONS, labels: 'focus', camStart: T.s16,
  mystery: {lon: GLOBE.mystery.lon, lat: GLOBE.mystery.lat, at: GLOBE.mystery.at},
  focus: [
    {at: T.prevFocus, id: 'socotra', dur: 0.9},
    {at: T.s16, id: 'dallol', dur: 0.9},
    {at: T.turn, id: 'hitan', zoom: 1.55, lift: 0, dur: 1.1},
  ],
};
const toScreen = (t: number, p: P2): P2 => {
  const m = /scale\(([-\d.]+)\) translate\(([-\d.]+) ([-\d.]+)\)/.exec(globeCamT(t, {t, ...GP}));
  if (!m) return p;
  const z = +m[1], tx = +m[2], ty = +m[3];
  return [960 + z * (p[0] + tx), 540 + z * (p[1] + ty)];
};
const camZoom = (t: number) => {
  const m = /scale\(([-\d.]+)\)/.exec(globeCamT(t, {t, ...GP}));
  return m ? +m[1] : 1;
};
const TAB16 = {x: 1560, y: 760, w: 520};
const Tablet16: React.FC<{t: number}> = ({t}) => {
  if (t >= CHIP + 0.02) return null;
  const pin = globePinXY(CHIP, {t: CHIP, ...GP}, 'dallol');
  const land = pin ? toScreen(CHIP, [pin[0] + 120, pin[1] - 66 - 104 - 76 + 26]) : ([1300, 300] as P2);
  const z = camZoom(CHIP);
  const h = TAB16.w * (380 / 1150);
  return (
    <RuleTablet t={t} id="c6-rule16" x={TAB16.x} y={TAB16.y} w={TAB16.w} h={h} text={RULE_FRONT} truth={RULE.truth} textSize={64}
      crackAt={CRACK} flipAt={FLIP} flyTo={{x: land[0], y: land[1], at: T.fly, s: (78 * z) / TAB16.w, dur: CHIP - T.fly}} />
  );
};
const GhostWhale: React.FC<{x: number; y: number; s: number; o: number; t: number}> = ({x, y, s, o, t}) => {
  const tail = Math.sin(t * 4) * 10;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <path d={`M-120 0 Q-110 -40 -40 -42 Q60 -44 110 -14 L150 ${-34 + tail} L140 0 L150 ${34 + tail} L110 14 Q60 40 -40 36 Q-110 34 -120 0 Z`} fill="#9BEBFF" fillOpacity={0.18} stroke="#BFF4FF" strokeWidth={6} strokeDasharray="14 9" strokeLinejoin="round" />
      <circle cx={-80} cy={-8} r={6} fill="#BFF4FF" />
      <path d="M-20 30 l-20 26 M20 32 l10 22" stroke="#BFF4FF" strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};
export const S16: React.FC<{t: number}> = ({t}) => {
  const sp = globePinXY(t, {t, ...GP}, 'sea');
  const hp = globePinXY(t, {t, ...GP}, 'hitan');
  const z = camZoom(t);
  const seaIn = ease.out(clamp01((t - T.turn - 0.6) / 0.4));
  const drain = ease.inOut(clamp01((t - T.drain) / 1.16));
  const seaK = seaIn * (1 - drain);
  cueSfx('whoosh', 'c6-s16-drain', t >= T.drain && t < T.drain + 0.3, 1100, {at: T.drain, hit: 0.4, gain: 0.6});
  const ghostO = clamp01((t - T.whale) / 0.4) * (1 - clamp01((t - T.bones) / 0.35));
  const swim = ease.inOut(clamp01((t - T.whale) / 2.0));
  let sea: React.ReactNode = null, whale: React.ReactNode = null;
  if (sp && seaK > 0.01) {
    const [sx, sy] = toScreen(t, sp);
    sea = (
      <g>
        <ellipse cx={sx} cy={sy} rx={230 * z * seaK} ry={120 * z * seaK} fill="#2E8BE8" opacity={0.45 * seaIn} stroke="#9BEBFF" strokeWidth={5} />
        <ellipse cx={sx - 40 * z} cy={sy - 30 * z} rx={90 * z * seaK} ry={30 * z * seaK} fill="#BFF4FF" opacity={0.3 * seaIn} />
      </g>
    );
  }
  if (hp && t >= T.whale) {
    const [hx, hy] = toScreen(t, hp);
    const wx = hx - 160 * z + swim * 130 * z, wy = hy + 55 * z;
    whale = (
      <g>
        {ghostO > 0.01 && <GhostWhale x={wx} y={wy} s={0.95 * z} o={ghostO} t={t} />}
        {t >= T.bones && (
          <g>
            <WhaleSkeleton t={t} id="c6s16bones" x={hx - 30 * z} y={hy + 55 * z} s={0.24 * z} at={T.bones} />
            <Twinkles t={t} x={hx - 140 * z} y={hy + 10 * z} w={220 * z} h={80 * z} n={5} seed={95} />
          </g>
        )}
      </g>
    );
  }
  return (
    <g>
      <GlobeScene t={t} {...GP} />
      {sea}
      {whale}
      <Tablet16 t={t} />
    </g>
  );
};
