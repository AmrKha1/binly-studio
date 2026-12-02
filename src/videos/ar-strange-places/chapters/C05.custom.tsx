// Custom shots for C05 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C05 · جزيرة من كوكب ثاني — Socotra: the map → an alien coast → the umbrella tree → ★ it bleeds → 1000 years → the resin
// of the ancients → «مو الشجرة بس» → 825 leaves build the island → 37 % gold → bars → ★ the island fades, the tablet cracks
// → the GLOBE (pin 4) → tease Dallol.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, lerp, popRef, rand} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {W, H} from '../../../kit/theme';
import {GlowText, GridFloor, NPill, NightSky, RevealRing, Sparkle, WordPop, textWidth} from '../../../kit/night';
import {CountNumber, Flash, HeroObject, Mark, Rays} from '../../../kit/night-fx';
import {StoryPerson, SunsetWorld} from '../../../kit/night-worlds';
import {Planet, Earth} from '../../../kit/night-space';
import {MysteryTile} from '../../../kit/night-props';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {NightMap, nightProj} from '../../../kit/night-maps';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {DragonTree, GlobeScene, GlobeBoardProps, GlobeStation, RuleTablet, globeCamT, globePinXY} from '../shared';
import {OUT, mixH} from '../shared/util';
import GLOBE from '../../../../videos/ar-strange-places/globe.json';

// ---------------------------------------------------------------- times (ALL absolute — the director shifts them by Δ)
const T = {
  s1: 235.14, title: 235.26, island: 235.91, yemen: 236.63, ocean: 237.31, coast: 238.79, hundreds: 239.63, // «سقطرى · جزيرة يمنية في المحيط الهندي، بعيدة عن البر اليمني مئات الكيلومترات»
  s2: 240.41, walk: 240.97, stop: 242.49, planet: 243.77, famous: 244.59, // «وأول ما تنزل فيها، تحس إنك نزلت على كوكب ثاني»
  s3: 245.51, tree: 245.71, umbrella: 246.89, flip: 247.55, name: 248.69, // «أشهر شي فيها شجرة شكلها غريب، كأنها مظلة مقلوبة، اسمها شجرة دم الأخوين»
  s4: 250.41, why: 250.55, cut: 252.56, well: 253.37, red: 254.39, bleeds: 256.21, // ★ «ليش هالاسم؟ لأنك لو جَرَحت جذعها، يطلع منها سائل أحمر غامق، كأنها تنزف»
  s5: 256.81, lapse: 256.87, live: 257.51, count: 257.21, years: 258.21, // «وبعضها ممكن يعيش 1000 سنة»
  s6: 258.91, ancient: 259.22, drop: 260.41, // «وحتى الحضارات القديمة عرفتها»
  s7: 260.81, egypt: 260.87, greece: 261.77, rome: 262.29, use: 263.29, cure: 264.95, colors: 265.61, // «المصريين واليونان والرومان كانوا يستخدمون … في العلاج وفي الألوان»
  s8: 265.91, strange: 266.28, notOnly: 267.13, // «بس الغريب فعلًا مو الشجرة بس»
  s9: 267.99, leaves: 269.03, about: 270.05, socotra: 271.35, // «من بين حوالي 825 نوع نبات في سقطرى»
  s10: 272.11, pct: 272.22, none: 273.55, earth: 275.93, // «فيه 37% ما لها وجود في أي مكان ثاني على الأرض»
  s11: 276.47, reptiles: 276.55, p90: 277.37, onlyHere: 279.21, snails: 279.79, p95: 281.57, // «والزواحف؟ 90% منها ما تلقاها إلا هنا. والحلزونات اللي تعيش على البر؟ 95%»
  s12: 282.61, gone: 283.19, species: 284.49, tablet: 285.71, crack: 287.15, flip2: 288.13, planetWide: 288.55, // ★ «يعني لو اختفت هالجزيرة، بتختفي معها أنواع كاملة من الحياة، ما لها نسخة ثانية في الكوكب كله»
  s13: 289.29, prevFocus: 184.2, fly: 290.61, life: 291.81, next: 293.51, scientists: 295.85, noLife: 297.29, out: 297.91, // «طيب، إذا سقطرى … فالمكان الجاي … العلماء ما لقوا فيه حياة أصلًا» (pin/chip: globe.json)
};

const SLUG = 'ar-strange-places';
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const BG = (n: string) => `${SLUG}/bg/${n}.jpg`;
const AR = {jar: 0.791, cham: 1.251, snail: 1.356, tree: 1.064};
const GOLD = '#FCC018', RED = '#E23A4E', GREEN = '#2BD17E', CYAN = '#57D9FA', SAP = '#8B0F1A', SAP_HI = '#D0303C';
type P2 = [number, number];

// ---------------------------------------------------------------- local helpers
/** a generated image centred at x,y (h tall), css filter, soft shadow or a glow */
const Pic: React.FC<{src: string; x: number; y: number; h: number; ar: number; o?: number; s?: number; rot?: number; glow?: string; filter?: string; id: string}> = ({src, x, y, h, ar, o = 1, s = 1, rot = 0, glow, filter, id}) => {
  if (o <= 0.001 || s <= 0.001) return null;
  const w = h * ar;
  const f = [filter, glow ? `drop-shadow(0 0 10px ${glow}) drop-shadow(0 0 26px ${glow}aa)` : 'drop-shadow(0 10px 8px rgba(0,0,0,0.45))'].filter(Boolean).join(' ');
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
  const g = uid('c05glow', id);
  return (
    <g opacity={Math.min(1, o)}>
      <defs>
        <radialGradient id={g}>
          <stop offset="0" stopColor={color} stopOpacity={0.9} />
          <stop offset="0.4" stopColor={color} stopOpacity={0.4} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={x} cy={y} rx={rx} ry={ry ?? rx} fill={`url(#${g})`} />
    </g>
  );
};

const zoomT = (z: number, cx: number, cy: number) => `translate(${cx} ${cy}) scale(${z.toFixed(4)}) translate(${-cx} ${-cy})`;
/** camera keys [time, cx, cy, zoom] eased in/out between keys → transform (cx, cy = the world point at screen centre) */
type CK = [number, number, number, number];
const camK = (t: number, keys: CK[]) => {
  let i = 0;
  while (i < keys.length - 2 && t >= keys[i + 1][0]) i++;
  const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)];
  const k = ease.inOut(clamp01((t - a[0]) / Math.max(0.01, b[0] - a[0])));
  const cx = lerp(a[1], b[1], k), cy = lerp(a[2], b[2], k), z = lerp(a[3], b[3], k);
  return {cx, cy, z, tr: `translate(960 540) scale(${z.toFixed(4)}) translate(${-cx} ${-cy})`};
};

/** a painted plate with a keyed camera (several eased legs) — same maths as kit PlateWorld */
type PK = [number, number, number, number]; // [time, x, y, s]
const KeyPlate: React.FC<{t: number; src: string; keys: PK[]; id: string}> = ({t, src, keys, id}) => {
  let i = 0;
  while (i < keys.length - 2 && t >= keys[i + 1][0]) i++;
  const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)];
  return <PlateWorld t={t} src={src} id={id} look="natural" at={a[0]} dur={Math.max(0.01, b[0] - a[0])} from={{x: a[1], y: a[2], s: a[3]}} to={{x: b[1], y: b[2], s: b[3]}} />;
};

/** WordPop centred on cx */
const CenterPop: React.FC<{t: number; words: {w: string; at: number; tone?: 'white' | 'gold' | 'red'}[]; cx: number; y: number; size: number; id: string; out?: number}> = ({t, words, cx, y, size, id, out}) => {
  const tw = words.reduce((s, w) => s + textWidth(w.w, size), 0) + size * 0.2 * (words.length - 1);
  return <WordPop t={t} words={words} y={y} size={size} right={cx + tw / 2} id={id} out={out} />;
};

// ================================================================= S1 · 235.14 · «سقطرى · جزيرة يمنية في المحيط الهندي …»
const REG = [[41, 10], [58, 19.5]] as [[number, number], [number, number]];
const proj1 = nightProj(REG, W, H, 0, 0);
const P1 = (lon: number, lat: number): P2 => {
  const p = proj1(lon, lat);
  return p ? [p[0], p[1]] : [0, 0];
};
const SOCOTRA_LL: P2[] = [[53.3, 12.63], [53.55, 12.72], [53.85, 12.7], [54.1, 12.68], [54.3, 12.62], [54.52, 12.55], [54.47, 12.42], [54.2, 12.36], [53.9, 12.32], [53.6, 12.31], [53.4, 12.4]];
const SOC = SOCOTRA_LL.map(([a, b]) => P1(a, b));
const SOC_C: P2 = [SOC.reduce((s, p) => s + p[0], 0) / SOC.length, SOC.reduce((s, p) => s + p[1], 0) / SOC.length];
const COAST = P1(49.1, 14.5), WTIP = P1(53.25, 12.55);

export const S1: React.FC<{t: number}> = ({t}) => {
  const k = ease.inOut(clamp01((t - T.s1) / (T.s2 - T.s1 + 0.4)));
  const cx = lerp(960, (960 + SOC_C[0]) / 2 + 40, k), cy = lerp(540, (540 + SOC_C[1]) / 2 + 30, k), z = lerp(1.0, 1.45, k);
  const draw = clamp01((t - 235.21) / 0.6);
  const iq = popRef(clamp01((t - T.island) / 0.3));
  const ml = ease.inOut(clamp01((t - T.coast) / 0.7));
  const mx = lerp(COAST[0], WTIP[0], ml), my = lerp(COAST[1], WTIP[1], ml);
  const ocean = P1(50.6, 11.6);
  const yem = P1(49, 15.6);
  cueSfx('whoosh', 'c5-s1-measure', t >= T.coast && t < T.coast + 0.3, COAST[0], {at: T.coast, hit: 0.3});
  return (
    <g>
      <NightSky t={t} id="c5s1sky" />
      <g transform={`translate(960 540) scale(${z.toFixed(4)}) translate(${-cx} ${-cy})`}>
        <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="#081436" opacity={0.75} />
        {/* slow waves in the open sea */}
        {t >= T.ocean - 0.2 && Array.from({length: 9}, (_, i) => {
          const wx = 300 + (i % 3) * 420 + ((t * 18 + i * 60) % 120), wy = 820 + Math.floor(i / 3) * 70 + (i % 2) * 20;
          return <path key={i} d={`M${wx} ${wy} q30 -16 60 0 t60 0 t60 0`} fill="none" stroke={CYAN} strokeWidth={5} strokeLinecap="round" opacity={0.35 * clamp01((t - T.ocean + 0.2) / 0.5)} />;
        })}
        <g opacity={draw}>
          <NightMap t={t} id="c5s1map" region={REG} x={0} y={0} w={W} h={H} mode="neon" neon={CYAN} detail="50m"
            areas={[
              {countries: ['Saudi Arabia', 'Oman', 'Somalia', 'Somaliland', 'Djibouti', 'Eritrea', 'Ethiopia', 'Yemen'], fill: '#16123A'},
              {countries: ['Yemen'], fill: '#9A6A2A', at: T.yemen, outline: '#F5C76A'},
            ]} />
        </g>
        {/* Socotra lights up green */}
        {t >= T.island && (
          <g transform={zoomT(iq.s * 1.25, SOC_C[0], SOC_C[1])} opacity={iq.o}>
            <Glow x={SOC_C[0]} y={SOC_C[1]} rx={150} ry={90} color={GREEN} o={0.7} id="c5s1g" />
            <path d={'M' + SOC.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join(' L') + 'Z'} fill={GREEN} stroke={OUT} strokeWidth={5} strokeLinejoin="round" {...lb('object', 'c5s1soc')} />
          </g>
        )}
        <RevealRing t={t} at={T.island} x={SOC_C[0]} y={SOC_C[1]} r={170} />
        {t >= T.yemen + 0.1 && <NPill text="اليمن" x={yem[0]} y={yem[1]} size={52} kind="white" id="c5s1ye" p={(t - T.yemen - 0.1) / 0.3} />}
        {t >= T.ocean && <NPill text="المحيط الهندي" x={ocean[0]} y={ocean[1]} size={50} kind="cyan" id="c5s1oc" p={(t - T.ocean) / 0.3} />}
        {/* the distance: a gold dashed line from the Yemeni coast to the island */}
        {t >= T.coast && (
          <g>
            <circle cx={COAST[0]} cy={COAST[1]} r={11} fill={GOLD} stroke={OUT} strokeWidth={4} />
            <line x1={COAST[0]} y1={COAST[1]} x2={mx} y2={my} stroke={GOLD} strokeWidth={7} strokeDasharray="20 14" strokeLinecap="round" style={{filter: `drop-shadow(0 0 8px ${GOLD})`}} />
            {ml >= 1 && <circle cx={WTIP[0]} cy={WTIP[1]} r={11} fill={GOLD} stroke={OUT} strokeWidth={4} />}
          </g>
        )}
        {t >= T.hundreds && <NPill text="مئات الكيلومترات" x={(COAST[0] + WTIP[0]) / 2} y={(COAST[1] + WTIP[1]) / 2 - 70} size={52} kind="gold" id="c5s1km" p={(t - T.hundreds) / 0.3} />}
      </g>
      <WordPop t={t} words={[{w: 'سقطرى', at: T.title, tone: 'gold'}]} y={150} size={150} right={1824} id="c5s1title" />
    </g>
  );
};

// ================================================================= S2 · 240.41 · «وأول ما تنزل فيها، تحس إنك نزلت على كوكب ثاني»
const EXP = {from: 2080, to: 1240, y: 1000, s: 0.88};
export const S2: React.FC<{t: number}> = ({t}) => {
  const [ex] = move(t, T.walk, [EXP.from, EXP.y], [EXP.to, EXP.y], 1.5);
  const walking = t >= T.walk && t < T.walk + 1.5;
  const alien = ease.inOut(clamp01((t - T.planet + 0.1) / 0.8));
  const py = moveTo(t, T.planet - 0.1, 620, 250, 1.1, ease.out);
  const sweep = clamp01((t - T.famous) / 0.9);
  cueSfx('sparkle', 'c5-s2-sweep', t >= T.famous && t < T.famous + 0.3, 700, {at: T.famous, hit: 0.3});
  return (
    <g>
      <KeyPlate t={t} src={BG('socotra-coast')} id="c5s2plate" keys={[[T.s2, 0.58, 0.52, 1.05], [T.famous, 0.48, 0.5, 1.13], [T.s3 + 0.5, 0.36, 0.4, 1.22]]} />
      <PlateFx t={t} kind="dust" density={0.7} color="#E8F4FF" seed={21} />
      {/* the sky turns alien: a violet-green wash over the top */}
      {alien > 0 && (
        <g opacity={alien}>
          <defs>
            <linearGradient id="c5s2wash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5B2AA8" stopOpacity={0.75} />
              <stop offset="0.6" stopColor="#2BB58A" stopOpacity={0.3} />
              <stop offset="1" stopColor="#2BB58A" stopOpacity={0} />
            </linearGradient>
            <clipPath id="c5s2sky"><rect x={-50} y={-50} width={W + 100} height={520} /></clipPath>
          </defs>
          <rect x={-50} y={-50} width={W + 100} height={500} fill="url(#c5s2wash)" />
          <g clipPath="url(#c5s2sky)">
            <Glow x={560} y={py} rx={300} color="#B58CFF" o={0.55} id="c5s2pg" />
            <Planet x={560} y={py} r={150} color="#9B6BE8" band="#6A3FC0" ring id="c5s2planet" t={t} />
            <Planet x={1500} y={py - 90 + 40} r={46} color="#7FE6C8" band="#3FB59A" id="c5s2moon" t={t} />
          </g>
          {Array.from({length: 9}, (_, i) => {
            const tw = Math.sin(t * 3.2 + i * 1.9);
            return tw > 0.1 ? <Sparkle key={i} x={120 + rand(i * 7 + 2) * 1680} y={60 + rand(i * 3 + 1) * 320} r={13 * tw} o={tw} color="#FFFFFF" /> : null;
          })}
        </g>
      )}
      {/* a light sweep over the odd trees */}
      {sweep > 0 && sweep < 1 && <rect x={-400 + sweep * 2600} y={-100} width={260} height={1300} fill="#FFFFFF" opacity={0.18 * Math.sin(Math.PI * sweep)} transform={`skewX(-18)`} />}
      {t >= T.walk && (
        <g>
          <ellipse cx={ex} cy={EXP.y + 6} rx={95} ry={16} fill="#000000" opacity={0.3} />
          <StoryPerson x={ex} y={EXP.y} s={EXP.s} t={t} id="c5s2exp" role="explorer" prop="none" rim={GOLD} pose={walking ? 'walk' : 'think'} flip={false} />
        </g>
      )}
      {t >= T.planet && <CenterPop t={t} words={[{w: 'كوكب', at: T.planet, tone: 'gold'}, {w: 'ثاني', at: T.planet + 0.25}]} cx={1180} y={150} size={130} id="c5s2pop" />}
    </g>
  );
};

// ================================================================= S3 · 245.51 · «… شجرة شكلها غريب، كأنها مظلة مقلوبة، اسمها شجرة دم الأخوين»
const TR3 = {x: 960, y: 980, h: 700};
/** the cyan dashed umbrella: canopy (rim at 0, ribs to the handle), `inv` 0 = normal dome up · 1 = blown inside-out (bowl) */
const Umbrella: React.FC<{w: number; inv: number; hand: number}> = ({w, inv, hand}) => {
  const dome = w * 0.32 * (1 - 2 * inv); // + = dome rises above the rim, − = bowl hangs below
  const ribs = [-0.5, -0.3, -0.12, 0.12, 0.3, 0.5];
  const sc = {fill: 'none', stroke: CYAN, strokeWidth: 9, strokeDasharray: '26 16', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const hub = -dome; // the canopy's middle point (y)
  return (
    <g style={{filter: `drop-shadow(0 0 10px ${CYAN})`}}>
      <path d={`M${-w / 2} 0 Q0 ${-dome * 2} ${w / 2} 0`} {...sc} />
      <path d={`M${-w / 2} 0 Q${-w / 4} 26 0 0 Q${w / 4} 26 ${w / 2} 0`} {...sc} strokeWidth={6} />
      {ribs.map((r, i) => <path key={i} d={`M0 ${hub} Q${r * w * 0.5} ${hub * 0.5} ${r * w} ${-dome * (1 - 4 * r * r) * 0.9}`} {...sc} strokeWidth={5} opacity={0.8} />)}
      <path d={`M0 ${hub} L0 ${hub + hand} q0 40 -30 40 q-26 0 -26 -26`} {...sc} />
    </g>
  );
};
export const S3: React.FC<{t: number}> = ({t}) => {
  const uq = popRef(clamp01((t - T.umbrella) / 0.3));
  const fk = ease.inOut(clamp01((t - T.flip) / 0.45));
  const uy = lerp(TR3.y - TR3.h * 1.12, TR3.y - TR3.h * 0.68, ease.inOut(clamp01((t - T.flip) / 0.6)));
  const us = lerp(0.62, 1, ease.inOut(clamp01((t - T.flip) / 0.6)));
  const uo = 1 - clamp01((t - (T.name - 0.1)) / 0.5);
  cueSfx('pop', 'c5-s3-umb', t >= T.umbrella && t < T.umbrella + 0.3, 960, {at: T.umbrella, hit: 0.125});
  cueSfx('swish', 'c5-s3-flip', t >= T.flip && t < T.flip + 0.3, 960, {at: T.flip, hit: 0.2});
  return (
    <g>
      <KeyPlate t={t} src={BG('socotra-plateau')} id="c5s3plate" keys={[[T.s3, 0.5, 0.55, 1.06], [T.s4 + 0.5, 0.5, 0.5, 1.16]]} />
      <PlateFx t={t} kind="dust" density={0.6} color="#E8F4FF" seed={31} />
      <ellipse cx={TR3.x} cy={TR3.y + 10} rx={420} ry={40} fill="#000000" opacity={0.3} />
      <DragonTree t={t} id="c5s3tree" x={TR3.x} y={TR3.y} h={TR3.h} at={T.tree} grow />
      {t >= T.umbrella && uo > 0 && (
        <g transform={`translate(${TR3.x} ${uy}) scale(${uq.s * us})`} opacity={uq.o * uo}>
          <Umbrella w={TR3.h * 1.12} inv={fk} hand={TR3.h * 0.62} />
        </g>
      )}
      {t >= T.name && <NPill text="شجرة دم الأخوين" x={960} y={110} size={60} kind="gold" id="c5s3name" p={(t - T.name) / 0.3} />}
    </g>
  );
};

// ================================================================= S4 ★ · 250.41 · «ليش هالاسم؟ لأنك لو جَرَحت جذعها، يطلع منها سائل أحمر غامق، كأنها تنزف»
const TR4 = {x: 960, y: 1150, h: 1500};
const RES = [{sx: -0.55, end: 70, w: 50, drift: -0.12}, {sx: 0.05, end: 40, w: 62, drift: 0.04}, {sx: 0.6, end: 95, w: 44, drift: 0.14}];
export const S4: React.FC<{t: number}> = ({t}) => {
  // the camera: close on trunk + crown → PUSHES IN on the cut so the sap fills the frame
  const cam = camK(t, [
    [T.s4, 960, 560, 1.0],
    [T.cut - 0.25, 960, 640, 1.08],
    [T.well + 0.2, 960, 930, 1.75],
    [T.bleeds + 0.6, 960, 990, 1.95],
  ]);
  const pz = 1 + (cam.z - 1) * 0.25; // the plate behind moves less (depth)
  const nameO = 1 - clamp01((t - (T.bleeds - 0.3)) / 0.3);
  const qO = 1 - clamp01((t - (T.cut - 0.2)) / 0.25);
  // knife flash: a bright streak slashing across the trunk (screen space, over the gash)
  const ce = t - T.cut;
  const sl = clamp01(ce / 0.16);
  const cutY = TR4.y - TR4.h * 0.17;
  const gx = 960 + cam.z * (TR4.x - cam.cx), gy = 540 + cam.z * (cutY - cam.cy);
  cueSfx('sparkle', 'c5-s4-gloss', t >= T.red && t < T.red + 0.3, 960, {at: T.red, hit: 0.2, gain: 0.7});
  return (
    <g>
      <g style={{filter: 'blur(5px) brightness(0.62)'}}>
        <g transform={zoomT(pz, 960, 540)}>
          <PlateWorld t={t} src={BG('socotra-plateau')} id="c5s4plate" look="natural" at={T.s4} dur={6.4} from={{x: 0.5, y: 0.62, s: 1.6}} to={{x: 0.5, y: 0.66, s: 1.7}} />
        </g>
      </g>
      <rect x={-50} y={-50} width={W + 100} height={H + 100} fill="#140726" opacity={0.25} />
      <PlateFx t={t} kind="dust" density={0.5} color="#FFD8DC" seed={41} />
      <g transform={cam.tr}>
        <Glow x={TR4.x} y={TR4.y - TR4.h * 0.55} rx={900} ry={600} color="#2BD17E" o={0.25} id="c5s4bg" />
        <DragonTree t={t} id="c5s4tree" x={TR4.x} y={TR4.y} h={TR4.h} cutAt={T.cut} bleed={{at: T.well, dur: 2.4}} glow="#9A2030" seed={3} />
        {/* the dark rock ledge in front */}
        <path d={`M${TR4.x - 900} ${TR4.y + 40} Q${TR4.x - 400} ${TR4.y + 10} ${TR4.x - 150} ${TR4.y + 34} L${TR4.x + 200} ${TR4.y + 30} Q${TR4.x + 520} ${TR4.y + 14} ${TR4.x + 900} ${TR4.y + 46} L${TR4.x + 900} ${TR4.y + 400} L${TR4.x - 900} ${TR4.y + 400} Z`}
          fill="#2A2238" stroke={OUT} strokeWidth={6} />
        <path d={`M${TR4.x - 700} ${TR4.y + 70} L${TR4.x - 520} ${TR4.y + 64} M${TR4.x + 380} ${TR4.y + 62} L${TR4.x + 600} ${TR4.y + 70}`} stroke="#4A3F5E" strokeWidth={6} strokeLinecap="round" />
        {/* thick glossy resin streams running down the bark (world px — they read at the close-up) */}
        {RES.map((r, i) => {
          const w0 = clamp01((t - T.well) / 0.5);
          if (w0 <= 0) return null;
          const p = ease.inOut(clamp01((t - T.red + 0.25 - i * 0.18) / (T.bleeds - T.red + 0.2)));
          const x0 = TR4.x + r.sx * 108, y0 = cutY + r.sx * 34 + 8, y1 = lerp(y0 + 6, TR4.y - r.end, p);
          const N = 16, pts: [number, number, number][] = [];
          for (let j = 0; j <= N; j++) {
            const yy = lerp(y0, y1, j / N);
            pts.push([x0 + Math.sin(yy / 31 + i * 2) * 10 + r.drift * (yy - y0), yy, r.w * w0 * (0.8 + 0.3 * Math.sin(yy / 17 + i)) * (1 - 0.2 * (j / N))]);
          }
          const side = (k: number, rev: boolean) => (rev ? [...pts].reverse() : pts).map(([px, py, pw]) => `${(px + k * pw).toFixed(1)} ${py.toFixed(1)}`);
          const hd = pts[N];
          return (
            <g key={'r' + i}>
              <path d={'M' + side(-0.5, false).join(' L') + ' L' + side(0.5, true).join(' L') + ' Z'} fill={SAP} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
              <path d={'M' + side(-0.2, false).slice(1, -1).join(' L')} fill="none" stroke={SAP_HI} strokeWidth={r.w * 0.18} strokeLinecap="round" opacity={0.9} />
              <path d={'M' + side(-0.27, false).slice(2, -3).join(' L')} fill="none" stroke="#FFD0D4" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
              <ellipse cx={hd[0]} cy={hd[1]} rx={hd[2] * 0.62} ry={hd[2] * 0.72} fill={SAP} stroke={OUT} strokeWidth={4} />
              <ellipse cx={hd[0] - hd[2] * 0.2} cy={hd[1] - hd[2] * 0.2} rx={hd[2] * 0.14} ry={hd[2] * 0.2} fill="#FFD0D4" opacity={0.8} />
            </g>
          );
        })}
        {/* the payoff: fat drops splat on the rock */}
        {t >= T.bleeds && [0, 1, 2].map((i) => {
          const at = T.bleeds + i * 0.28, u = (t - at) / 0.42;
          if (u < 0) return null;
          const r = RES[i], dx = TR4.x + r.sx * 108 + r.drift * (TR4.y - r.end - cutY), y0 = TR4.y - r.end + 20, land = TR4.y + 30;
          if (u < 1) {
            const fy = lerp(y0, land, u * u);
            return <path key={i} d={`M${dx} ${fy - 30} Q${dx + 16} ${fy - 4} ${dx} ${fy + 14} Q${dx - 16} ${fy - 4} ${dx} ${fy - 30} Z`} fill={SAP} stroke={OUT} strokeWidth={3} />;
          }
          const e = clamp01((u - 1) / 0.9);
          return (
            <g key={i}>
              <ellipse cx={dx} cy={land + 4} rx={lerp(14, 44, ease.out(e))} ry={lerp(5, 11, ease.out(e))} fill={SAP} stroke={OUT} strokeWidth={3} />
              <ellipse cx={dx - 10} cy={land + 1} rx={lerp(4, 14, e)} ry={3} fill={SAP_HI} />
              {e < 1 && [-1, 1].map((sg) => <circle key={sg} cx={dx + sg * lerp(8, 52, e)} cy={land - 40 * Math.sin(Math.PI * e)} r={7} fill={SAP} opacity={1 - e} />)}
            </g>
          );
        })}
      </g>
      {ce >= 0 && ce < 0.45 && (
        <g opacity={1 - clamp01((ce - 0.16) / 0.29)} style={{filter: 'drop-shadow(0 0 18px #FFFFFF) drop-shadow(0 0 40px #FFE9B0)'}}>
          <line x1={gx - 700} y1={gy - 220} x2={lerp(gx - 700, gx + 700, ease.out(sl))} y2={lerp(gy - 220, gy + 220, ease.out(sl))} stroke="#FFFFFF" strokeWidth={14} strokeLinecap="round" />
        </g>
      )}
      {t >= T.why && nameO > 0 && (
        <g opacity={nameO}>
          <NPill text="شجرة دم الأخوين" x={900} y={110} size={56} kind="white" id="c5s4name" p={(t - T.why) / 0.3} />
          {qO > 0 && t >= T.why + 0.15 && (() => {
            const q = popRef(clamp01((t - T.why - 0.15) / 0.3));
            const qx = 900 - textWidth('شجرة دم الأخوين', 56) / 2 - 110;
            return <g transform={zoomT(q.s, qx, 110)} opacity={q.o * qO}><GlowText text="؟" x={qx} y={110} size={120} tone="gold" id="c5s4q" /></g>;
          })()}
        </g>
      )}
      <WordPop t={t} words={[{w: 'كأنها', at: T.bleeds - 0.25}, {w: 'تنزف', at: T.bleeds, tone: 'red'}]} y={170} size={130} right={1824} id="c5s4pop" />
    </g>
  );
};

// ================================================================= S5 · 256.81 · «وبعضها ممكن يعيش 1000 سنة»
const TR5 = {x: 1240, y: 960, h: 620};
export const S5: React.FC<{t: number}> = ({t}) => {
  const u = clamp01((t - T.lapse) / 1.3);
  const ph = Math.cos(u * Math.PI * 2 * 4); // 4 days in 1.3 s
  const on = u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0;
  const night = on * (0.5 - 0.5 * ph), day = on * (0.5 + 0.5 * ph);
  const sh = (u * 4 * 180 + 0) % 360; // the shadow swings with each day
  const shA = -70 + (sh % 180) * (140 / 180);
  cueSfx('whoosh', 'c5-s5-lapse', t >= T.lapse && t < T.lapse + 0.3, 960, {at: T.lapse, hit: 0.25});
  return (
    <g>
      <KeyPlate t={t} src={BG('socotra-plateau')} id="c5s5plate" keys={[[T.s5, 0.55, 0.55, 1.1], [T.s6 + 0.5, 0.56, 0.52, 1.14]]} />
      <PlateFx t={t} kind="dust" density={0.5} color="#E8F4FF" seed={51} />
      {u > 0 && u < 1 && (
        <g transform={`translate(${TR5.x} ${TR5.y + 8}) rotate(${shA})`} opacity={0.35 * on}>
          <ellipse cx={0} cy={0} rx={380} ry={34} fill="#000000" transform="translate(190 0)" />
        </g>
      )}
      <DragonTree t={t} id="c5s5tree" x={TR5.x} y={TR5.y} h={TR5.h} seed={5} />
      {/* the time-lapse grade: day gold ↔ night indigo + stars */}
      {on > 0 && <rect x={-50} y={-50} width={W + 100} height={H + 100} fill="#FFB040" opacity={0.28 * day} style={{mixBlendMode: 'screen'}} />}
      {on > 0 && <rect x={-50} y={-50} width={W + 100} height={H + 100} fill="#0A0430" opacity={0.55 * night} />}
      {night > 0.2 && Array.from({length: 22}, (_, i) => <Sparkle key={i} x={rand(i * 5 + 1) * W} y={rand(i * 9 + 2) * 420} r={9} o={night} color="#FFFFFF" />)}
      {t >= T.live && <NPill text="ممكن يعيش" x={600} y={300} size={56} kind="white" id="c5s5live" p={(t - T.live) / 0.3} />}
      <CountNumber t={t} at={T.count} value="1000 سنة" x={600} y={470} size={150} tone="gold" id="c5s5n" dur={T.years - T.count} />
    </g>
  );
};

// ================================================================= S6 · 258.91 · «وحتى الحضارات القديمة عرفتها»
const JAR = {x: 960, y: 580, h: 440};
export const S6: React.FC<{t: number}> = ({t}) => {
  const du = (t - T.drop) / 0.4;
  const mouthY = JAR.y - JAR.h * 0.36;
  cueSfx('drip', 'c5-s6-drop', t >= T.drop + 0.35 && t < T.drop + 0.5, JAR.x, {at: T.drop + 0.4, hit: 0.02});
  return (
    <g>
      <SunsetWorld t={t} id="c5s6sun" skyline="pyramids" sunX={960} sunY={560} />
      <g opacity={0.6} style={{mixBlendMode: 'screen'}}><Rays t={t} id="c5s6rays" x={960} y={560} tone="orange" /></g>
      <RevealRing t={t} at={T.ancient} x={JAR.x} y={JAR.y} r={300} color="#FF8A6A" boom={false} />
      <HeroObject t={t} at={T.ancient} src={EL('red-resin-jar')} ar={AR.jar} x={JAR.x} y={JAR.y} h={JAR.h} glow="#E8402F" enter="rise" id="c5s6jar" />
      {du >= 0 && du < 1 && (() => {
        const fy = lerp(-40, mouthY, du * du);
        return <path d={`M${JAR.x} ${fy - 42} Q${JAR.x + 22} ${fy - 6} ${JAR.x} ${fy + 18} Q${JAR.x - 22} ${fy - 6} ${JAR.x} ${fy - 42} Z`} fill={SAP} stroke={OUT} strokeWidth={4} style={{filter: `drop-shadow(0 0 10px ${RED})`}} />;
      })()}
      {du >= 1 && du < 2.5 && [0, 1, 2, 3].map((i) => {
        const e = (du - 1) / 1.5;
        return <Sparkle key={i} x={JAR.x + (i - 1.5) * 60 * e * 1.6} y={mouthY - 30 - 60 * Math.sin(Math.PI * e)} r={18 * (1 - e)} o={1 - e} color="#FFB0A0" />;
      })}
    </g>
  );
};

// ================================================================= S7 · 260.81 · «المصريين واليونان والرومان كانوا يستخدمون هالسائل الأحمر في العلاج وفي الألوان»
/** the ancients: StoryPerson + one identifying headpiece drawn on top (Greek laurel · Roman crested helmet) */
type Anc = {kind: 'egypt' | 'greece' | 'rome'; x: number; at: number; name: string};
const ANC: Anc[] = [
  {kind: 'egypt', x: 1460, at: T.egypt, name: 'المصريين'},
  {kind: 'greece', x: 960, at: T.greece, name: 'اليونان'},
  {kind: 'rome', x: 460, at: T.rome, name: 'الرومان'},
];
const AS = 0.86, AY = 990;
const Ancient: React.FC<{t: number; a: Anc}> = ({t, a}) => {
  if (t < a.at) return null;
  const q = popRef(clamp01((t - a.at) / 0.3));
  const rise = (1 - ease.out(clamp01((t - a.at) / 0.4))) * 120;
  const hy = AY + rise - 330 * AS, r = 78 * AS; // head centre
  const lift = ease.out(clamp01((t - T.use - (a.x === 960 ? 0.1 : a.x === 460 ? 0.2 : 0)) / 0.4));
  const holding = t >= T.use;
  const id = `c5s7${a.kind}`;
  return (
    <g opacity={q.o}>
      <ellipse cx={a.x} cy={AY + 6} rx={110} ry={16} fill="#000000" opacity={0.3} />
      <g transform={`translate(0 ${rise})`}>
        <StoryPerson x={a.x} y={AY} s={AS} t={t} id={id} role="man" rim={GOLD}
          hat={a.kind === 'egypt' ? 'headband' : a.kind === 'greece' ? 'headband' : 'none'}
          hatColor={a.kind === 'egypt' ? '#F5F0E0' : '#3E8A3A'}
          outfit="robe" body={a.kind === 'egypt' ? '#EDE6D2' : a.kind === 'greece' ? '#9FC4E8' : '#B8B0C8'}
          pose={holding ? 'up' : 'idle'} />
        {a.kind === 'greece' && [-1, 1].map((sg) => (
          <g key={sg}>
            {[0, 1, 2, 3].map((i) => (
              <ellipse key={i} cx={a.x + sg * (r * 0.55 + i * r * 0.17)} cy={hy - r * 0.42 + i * r * 0.16} rx={r * 0.2} ry={r * 0.1} transform={`rotate(${sg * (30 + i * 12)} ${a.x + sg * (r * 0.55 + i * r * 0.17)} ${hy - r * 0.42 + i * r * 0.16})`} fill="#4CB04A" stroke={OUT} strokeWidth={3} />
            ))}
          </g>
        ))}
        {a.kind === 'rome' && (
          <g>
            <path d={`M${a.x - r * 0.15} ${hy - r * 0.95} Q${a.x - r * 0.9} ${hy - r * 1.9} ${a.x + r * 0.9} ${hy - r * 1.45} Q${a.x + r * 0.5} ${hy - r * 1.05} ${a.x + r * 0.2} ${hy - r * 0.95} Z`} fill="#D2363A" stroke={OUT} strokeWidth={5} />
            <path d={`M${a.x - r * 1.06} ${hy + r * 0.05} Q${a.x - r * 1.1} ${hy - r * 1.12} ${a.x} ${hy - r * 1.12} Q${a.x + r * 1.1} ${hy - r * 1.12} ${a.x + r * 1.06} ${hy + r * 0.05} L${a.x + r * 0.7} ${hy + r * 0.05} L${a.x + r * 0.7} ${hy - r * 0.35} L${a.x - r * 0.7} ${hy - r * 0.35} L${a.x - r * 0.7} ${hy + r * 0.05} Z`}
              fill="#C9A44A" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
            <rect x={a.x - r * 0.5} y={hy - r * 0.95} width={14} height={r * 0.5} rx={6} fill="#FFFFFF" opacity={0.3} />
          </g>
        )}
        {holding && (
          <g>
            <Glow x={a.x + 80 * AS} y={hy - 70 - lift * 40} rx={70} color={RED} o={0.6 * lift} id={`${id}g`} />
            <Pic src={EL('red-resin-jar')} x={a.x + 80 * AS} y={hy - 60 - lift * 40} h={96} ar={AR.jar} s={0.6 + 0.4 * lift} glow={RED} id={`${id}jar`} />
          </g>
        )}
      </g>
      {t >= a.at + 0.12 && <NPill text={a.name} x={a.x} y={hy - r - 120 + rise} size={52} kind="white" id={`${id}p`} p={(t - a.at - 0.12) / 0.3} />}
    </g>
  );
};
export const S7: React.FC<{t: number}> = ({t}) => {
  const br = ease.inOut(clamp01((t - T.colors) / 0.45));
  cueSfx('sparkle', 'c5-s7-jars', t >= T.use && t < T.use + 0.3, 960, {at: T.use, hit: 0.25, gain: 0.7});
  const bq = popRef(clamp01((t - T.cure) / 0.3));
  return (
    <g>
      <SunsetWorld t={t} id="c5s7sun" skyline="pyramids" sunX={960} sunY={560} />
      {ANC.map((a) => <Ancient key={a.kind} t={t} a={a} />)}
      {/* «العلاج»: a small medicine bowl + cyan pill (top-right) */}
      {t >= T.cure && (
        <g>
          <g transform={zoomT(bq.s, 1700, 150)} opacity={bq.o}>
            <path d="M1640 140 Q1700 210 1760 140 Z" fill="#C97A4A" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
            <ellipse cx={1700} cy={140} rx={60} ry={12} fill={SAP} stroke={OUT} strokeWidth={5} />
            <path d="M1700 120 l14 -40" stroke="#E8DCC0" strokeWidth={12} strokeLinecap="round" />
          </g>
          <NPill text="العلاج" x={1500} y={150} size={56} kind="cyan" id="c5s7cure" p={(t - T.cure) / 0.3} />
        </g>
      )}
      {/* «الألوان»: a red brush stroke across the bottom + red pill (top-left) */}
      {br > 0 && (
        <path d={`M60 1030 Q${lerp(60, 960, br)} ${lerp(1030, 1000, br)} ${lerp(60, 1860, br)} ${lerp(1030, 1020, br)}`} fill="none" stroke={RED} strokeWidth={46} strokeLinecap="round" opacity={0.9} style={{filter: `drop-shadow(0 0 10px ${RED})`}} />
      )}
      {t >= T.colors && <NPill text="الألوان" x={330} y={150} size={56} kind="red" id="c5s7col" p={(t - T.colors) / 0.3} />}
    </g>
  );
};

// ================================================================= S8 · 265.91 · «بس الغريب فعلًا مو الشجرة بس»
const TR8 = {x: 1350, y: 836, h: 380};
const TILES: P2[] = [[1060, 360], [760, 480], [470, 380], [620, 680]];
export const S8: React.FC<{t: number}> = ({t}) => {
  const z = moveTo(t, T.strange - 0.1, 1.15, 1.0, 1.0);
  return (
    <g>
      <NightSky t={t} id="c5s8sky" />
      <g transform={zoomT(z, TR8.x - 100, 600)}>
        <GridFloor id="c5s8floor" t={t} wide />
        <Glow x={TR8.x} y={TR8.y - 200} rx={340} color={GREEN} o={0.35} id="c5s8g" />
        <DragonTree t={t} id="c5s8tree" x={TR8.x} y={TR8.y} h={TR8.h} seed={8} />
        {TILES.map(([x, y], i) => <MysteryTile key={i} t={t} at={T.notOnly + i * 0.12} x={x} y={y} w={150} h={104} id={`c5s8t${i}`} />)}
      </g>
      <CenterPop t={t} words={[{w: 'مو', at: T.notOnly}, {w: 'الشجرة', at: T.notOnly + 0.15}, {w: 'بس', at: T.notOnly + 0.4, tone: 'gold'}]} cx={960} y={150} size={120} id="c5s8pop" />
    </g>
  );
};

// ================================================================= S9 · 267.99 · «من بين حوالي 825 نوع نبات في سقطرى»
// the island of 825 leaves: a jittered grid inside a long east–west island (bulky east, tapering west), the 825 most central
const ISL = {cx: 960, cy: 560, a: 680, b: 255};
const islF = (dx: number) => Math.sqrt(Math.max(0, 1 - dx * dx)) * (0.74 + 0.26 * dx) * (1 + 0.07 * Math.sin(dx * 11));
type Leaf = {x: number; y: number; rot: number; e: number; r: number; gold: boolean};
const LEAVES: Leaf[] = (() => {
  const c: Omit<Leaf, 'gold'>[] = [];
  const sp = 19.5;
  let n = 0;
  for (let y = ISL.cy - ISL.b; y <= ISL.cy + ISL.b; y += sp * 0.87) {
    n++;
    for (let x = ISL.cx - ISL.a + (n % 2) * sp * 0.5; x <= ISL.cx + ISL.a; x += sp) {
      const jx = x + (rand(x * 0.37 + y * 1.3) - 0.5) * 6, jy = y + (rand(x * 1.7 + y * 0.21) - 0.5) * 6;
      const dx = (jx - ISL.cx) / ISL.a, f = islF(dx);
      if (f <= 0.02) continue;
      const v = Math.abs(jy - ISL.cy) / (ISL.b * f);
      if (v >= 1) continue;
      c.push({x: jx, y: jy, rot: rand(jx + jy) * 360, e: Math.max(Math.abs(dx), v), r: rand(jx * 3.1 + jy * 7.7)});
    }
  }
  c.sort((p, q) => p.e - q.e);
  const keep = c.slice(0, 825);
  const order = keep.map((l, i) => [l.r, i] as [number, number]).sort((p, q) => p[0] - q[0]);
  const gold = new Set(order.slice(0, 305).map(([, i]) => i)); // 37 % of 825
  return keep.map((l, i) => ({...l, gold: gold.has(i)}));
})();
const ISL_PATH = (() => {
  const N = 60, top: string[] = [], bot: string[] = [];
  for (let i = 0; i <= N; i++) {
    const dx = -1 + (2 * i) / N, f = islF(dx) * 1.06 + 0.04;
    top.push(`${(ISL.cx + dx * ISL.a * 1.03).toFixed(1)} ${(ISL.cy - ISL.b * f).toFixed(1)}`);
    bot.push(`${(ISL.cx + dx * ISL.a * 1.03).toFixed(1)} ${(ISL.cy + ISL.b * f).toFixed(1)}`);
  }
  return 'M' + top.join(' L') + ' L' + bot.reverse().join(' L') + ' Z';
})();
const LEAF_D = 'M0 -10 Q8 0 0 10 Q-8 0 0 -10 Z';

/** the leaf island; `build` start time, `goldAt` = the gold wave start (undefined = none), `glowAt` outline glow */
const LeafIsland: React.FC<{t: number; build: number; goldAt?: number; glowAt?: number; dim?: number}> = ({t, build, goldAt, glowAt}) => {
  const gl = glowAt !== undefined ? ease.out(clamp01((t - glowAt) / 0.4)) : 0;
  const waveX = goldAt !== undefined ? lerp(ISL.cx + ISL.a + 60, ISL.cx - ISL.a - 60, ease.inOut(clamp01((t - goldAt) / 1.0))) : 99999;
  const waveOn = goldAt !== undefined && t >= goldAt;
  return (
    <g {...lb('object', 'c5-leafisland')}>
      <path d={ISL_PATH} fill="#0E2A22" opacity={0.55} />
      {gl > 0 && <path d={ISL_PATH} fill="none" stroke={GREEN} strokeWidth={8} opacity={gl} style={{filter: `drop-shadow(0 0 14px ${GREEN})`}} />}
      {LEAVES.map((l, i) => {
        const at = build + 1.2 * Math.sqrt(l.e) + l.r * 0.12;
        const k = clamp01((t - at) / 0.18);
        if (k <= 0) return null;
        const passed = waveOn && l.x >= waveX;
        const gk = passed ? clamp01((l.x - waveX) / 80) : 0;
        const fill = l.gold ? mixH(GREEN, GOLD, gk) : mixH(GREEN, '#4E6A5A', gk * 0.8);
        return <path key={i} d={LEAF_D} transform={`translate(${l.x.toFixed(1)} ${l.y.toFixed(1)}) rotate(${l.rot.toFixed(0)}) scale(${(k * (l.gold && gk > 0 ? 1 + 0.25 * gk : 1)).toFixed(3)})`} fill={fill} stroke={OUT} strokeWidth={2.5} />;
      })}
      {waveOn && waveX > ISL.cx - ISL.a - 50 && waveX < ISL.cx + ISL.a + 50 && <rect x={waveX - 30} y={ISL.cy - ISL.b - 30} width={60} height={ISL.b * 2 + 60} fill={GOLD} opacity={0.35} style={{filter: 'blur(14px)'}} />}
    </g>
  );
};

export const S9: React.FC<{t: number}> = ({t}) => {
  // the tree and tiles from S8 fly out first
  const fo = (i: number, dx: number, dy: number) => {
    const u = clamp01((t - T.s9 - 0.05 - i * 0.04) / 0.3), k = u * u * u;
    return {dx: dx * 1100 * k, dy: dy * 900 * k, o: 1 - clamp01((u - 0.7) / 0.3)};
  };
  const tf = fo(0, 1, 0.2);
  cueSfx('whoosh', 'c5-s9-out', t >= T.s9 && t < T.s9 + 0.3, 1200, {at: T.s9 + 0.05, hit: 0.2, gain: 0.7});
  for (let i = 0; i < 6; i++) cueSfx('tick', `c5-s9-roll-${i}`, t >= T.leaves + i * 0.2 && t < T.leaves + i * 0.2 + 0.1, 960, {at: T.leaves + i * 0.2, gain: 0.6});
  return (
    <g>
      <NightSky t={t} id="c5s9sky" />
      <GridFloor id="c5s9floor" t={t} wide />
      {tf.o > 0 && (
        <g transform={`translate(${tf.dx} ${tf.dy})`} opacity={tf.o}>
          <DragonTree t={t} id="c5s9tree" x={TR8.x} y={TR8.y} h={TR8.h} seed={8} />
          {TILES.map(([x, y], i) => {
            const f = fo(i + 1, -1, -0.3);
            return <g key={i} transform={`translate(${f.dx + 1100 * 0} ${f.dy})`} opacity={f.o}><MysteryTile t={t} x={x} y={y} w={150} h={104} id={`c5s9t${i}`} /></g>;
          })}
        </g>
      )}
      <LeafIsland t={t} build={T.leaves} glowAt={T.socotra} />
      {t >= T.about && <NPill text="حوالي 825 نوع نبات" x={960} y={170} size={60} kind="gold" id="c5s9about" p={(t - T.about) / 0.3} />}
      {t >= T.socotra && <NPill text="سقطرى" x={ISL.cx + ISL.a - 120} y={ISL.cy + ISL.b + 70} size={52} kind="white" id="c5s9name" p={(t - T.socotra) / 0.3} />}
    </g>
  );
};

// ================================================================= S10 · 272.11 · «فيه 37% ما لها وجود في أي مكان ثاني على الأرض»
export const S10: React.FC<{t: number}> = ({t}) => {
  const z = 1 + 0.06 * ease.inOut(clamp01((t - T.s10) / 4));
  const eq = popRef(clamp01((t - T.earth) / 0.3));
  const pillW = textWidth('ما لها وجود في أي مكان ثاني', 52) + 60;
  const ex = 960 + pillW / 2 + 90;
  cueSfx('sparkle', 'c5-s10-wave', t >= T.pct && t < T.pct + 0.3, 1600, {at: T.pct, hit: 0.3});
  return (
    <g>
      <NightSky t={t} id="c5s10sky" />
      <GridFloor id="c5s10floor" t={t} wide />
      <g transform={zoomT(z, 960, 600)}>
        <LeafIsland t={t} build={T.leaves} goldAt={T.pct} />
      </g>
      <CountNumber t={t} at={T.pct - 0.3} value="37%" x={960} y={175} size={150} tone="gold" id="c5s10n" dur={1.3} />
      {t >= T.none && <NPill text="ما لها وجود في أي مكان ثاني" x={960} y={920} size={52} kind="white" id="c5s10none" p={(t - T.none) / 0.3} />}
      {t >= T.earth && (
        <g transform={zoomT(eq.s, ex, 920)} opacity={eq.o}>
          <Earth t={t} x={ex} y={920} r={56} id="c5s10earth" lon={45} lat={10} />
          <Mark kind="cross" x={ex + 40} y={880} r={30} />
        </g>
      )}
    </g>
  );
};

// ================================================================= S11 · 276.47 · «والزواحف؟ 90% منها ما تلقاها إلا هنا. والحلزونات اللي تعيش على البر؟ 95%»
const BX = 1420, BLEN = 760, BTH = 80;
type Row = {y: number; label: string; val: number; pct: string; at: number; grow: number; icon: string; ar: number; ih: number; color: [string, string]};
const ROWS: Row[] = [
  {y: 330, label: 'نبات', val: 37, pct: '37%', at: T.s11, grow: T.s11 + 0.1, icon: 'dragon-blood-tree', ar: AR.tree, ih: 100, color: ['#FFE07A', GOLD]},
  {y: 575, label: 'زواحف', val: 90, pct: '90%', at: T.reptiles + 0.1, grow: T.p90 - 0.1, icon: 'socotra-chameleon', ar: AR.cham, ih: 110, color: ['#7FE6FF', GOLD]},
  {y: 820, label: 'حلزونات البر', val: 95, pct: '95%', at: T.snails + 0.05, grow: T.p95 - 0.1, icon: 'striped-land-snail', ar: AR.snail, ih: 100, color: ['#7FE6FF', GOLD]},
];
const BarRow: React.FC<{t: number; r: Row; i: number}> = ({t, r, i}) => {
  if (t < r.at) return null;
  const q = popRef(clamp01((t - r.at) / 0.3));
  const g = ease.out(clamp01((t - r.grow) / 0.6));
  const L = Math.max(BTH, BLEN * (r.val / 100) * g);
  const tip = BX - L;
  const gid = uid('c5bar', `${i}`);
  const lw = textWidth(r.label, 50) + 56;
  const lx = Math.min(1824 - lw / 2, BX + 24 + lw / 2);
  const ix = lx, iy = r.y - BTH / 2 - r.ih / 2 - 18;
  const pw = textWidth(r.pct, 56) + 56;
  cueSfx('rise', `c5-s11-grow-${i}`, t >= r.grow && t < r.grow + 0.3, tip, {at: r.grow, hit: 0.4, gain: 0.7});
  return (
    <g>
      <defs>
        <linearGradient id={gid} x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor={r.color[0]} />
          <stop offset="1" stopColor={mixH(r.color[0], r.color[1], g)} />
        </linearGradient>
      </defs>
      <g opacity={q.o}>
        <rect x={BX - BLEN} y={r.y - BTH / 2} width={BLEN} height={BTH} rx={BTH / 2} fill="#1A1440" stroke="#3A3070" strokeWidth={3} opacity={0.7} />
        <rect x={tip} y={r.y - BTH / 2} width={L} height={BTH} rx={BTH / 2} fill={`url(#${gid})`} stroke={OUT} strokeWidth={5} style={{filter: `drop-shadow(0 0 16px ${mixH(r.color[0], GOLD, g)})`}} />
        <rect x={tip + BTH / 2} y={r.y - BTH / 2 + 8} width={Math.max(0, L - BTH)} height={10} rx={5} fill="#FFFFFF" opacity={0.45} />
      </g>
      <g transform={zoomT(q.s, ix, iy)} opacity={q.o}><Pic src={EL(r.icon)} x={ix} y={iy} h={r.ih} ar={r.ar} id={`c5s11i${i}`} /></g>
      <NPill text={r.label} x={lx} y={r.y} size={50} kind="white" id={`c5s11l${i}`} p={(t - r.at - 0.1) / 0.3} />
      {t >= r.grow + 0.5 && <NPill text={r.pct} x={tip + pw / 2 + 8} y={r.y} size={56} kind="dark" id={`c5s11p${i}`} p={(t - r.grow - 0.5) / 0.3} />}
    </g>
  );
};
export const S11: React.FC<{t: number}> = ({t}) => {
  // the gold leaves pour up into bar 1
  const streamU = clamp01((t - T.s11) / 0.9);
  const golds = LEAVES.filter((l) => l.gold).filter((_, i) => i % 5 === 0);
  return (
    <g>
      <NightSky t={t} id="c5s11sky" />
      <GridFloor id="c5s11floor" t={t} wide />
      {ROWS.map((r, i) => <BarRow key={i} t={t} r={r} i={i} />)}
      {streamU < 1 && golds.map((l, i) => {
        const d = (i % 10) * 0.03, u = ease.inOut(clamp01((streamU - d) / 0.7));
        const tx = BX - 40 - (i % 9) * 36, ty = ROWS[0].y;
        const x = lerp(l.x, tx, u), y = lerp(l.y, ty, u) - Math.sin(Math.PI * u) * 120;
        return <path key={i} d={LEAF_D} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(l.rot + u * 200).toFixed(0)}) scale(1.2)`} fill={GOLD} stroke={OUT} strokeWidth={2.5} opacity={1 - clamp01((u - 0.85) / 0.15)} />;
      })}
      {t >= T.onlyHere && <NPill text="ما تلقاها إلا هنا" x={1000} y={(ROWS[0].y + ROWS[1].y) / 2 + 10} size={50} kind="gold" id="c5s11only" p={(t - T.onlyHere) / 0.3} />}
      <RevealRing t={t} at={T.p95 + 0.3} x={BX - BLEN * 0.95} y={ROWS[2].y} r={160} boom={false} />
    </g>
  );
};

// ================================================================= S12 ★ · 282.61 · «يعني لو اختفت هالجزيرة، بتختفي معها أنواع كاملة من الحياة …»
const IS = {cx: 960, top: 720, w: 1100, h: 300};
const islandTop = `M${IS.cx - IS.w / 2} ${IS.top} Q${IS.cx - IS.w / 2 + 40} ${IS.top - 60} ${IS.cx - 200} ${IS.top - 50} Q${IS.cx} ${IS.top - 70} ${IS.cx + 220} ${IS.top - 52} Q${IS.cx + IS.w / 2 - 30} ${IS.top - 62} ${IS.cx + IS.w / 2} ${IS.top} Q${IS.cx + IS.w / 2 - 20} ${IS.top + 50} ${IS.cx + 200} ${IS.top + 56} Q${IS.cx} ${IS.top + 66} ${IS.cx - 220} ${IS.top + 56} Q${IS.cx - IS.w / 2 + 30} ${IS.top + 50} ${IS.cx - IS.w / 2} ${IS.top} Z`;
const islandRock = `M${IS.cx - IS.w / 2} ${IS.top} Q${IS.cx - IS.w / 2 + 60} ${IS.top + 150} ${IS.cx - 260} ${IS.top + IS.h - 120} L${IS.cx} ${IS.top + IS.h - 60} L${IS.cx + 280} ${IS.top + IS.h - 130} Q${IS.cx + IS.w / 2 - 60} ${IS.top + 140} ${IS.cx + IS.w / 2} ${IS.top} Z`;
const PLANTS: P2[] = [[440, 712], [800, 724], [1140, 722], [1440, 712]];
const Plant: React.FC<{x: number; y: number; ghost: number}> = ({x, y, ghost}) => {
  const d = `M${x} ${y} q-34 -20 -40 -60 q26 12 40 50 q-6 -44 10 -78 q14 36 -4 78 q20 -34 50 -42 q-8 38 -56 52 Z`;
  return (
    <g>
      <path d={d} fill={GREEN} stroke={OUT} strokeWidth={4} opacity={1 - ghost} />
      {ghost > 0 && <path d={d} fill="none" stroke="#DDE4FF" strokeWidth={3} strokeDasharray="8 7" opacity={0.75 * ghost} />}
    </g>
  );
};
/** an art creature that fades to a ghost: pale silhouette + dashed ring */
const Fader: React.FC<{src: string; x: number; y: number; h: number; ar: number; ghost: number; id: string}> = ({src, x, y, h, ar, ghost, id}) => (
  <g>
    {ghost < 1 && <Pic src={src} x={x} y={y} h={h} ar={ar} o={1 - ghost} id={id} />}
    {ghost > 0 && <Pic src={src} x={x} y={y} h={h} ar={ar} o={0.22 * ghost} filter="brightness(0) invert(1)" id={`${id}g`} />}
    {ghost > 0 && <ellipse cx={x} cy={y} rx={h * ar * 0.62} ry={h * 0.62} fill="none" stroke="#DDE4FF" strokeWidth={4} strokeDasharray="12 10" opacity={0.8 * ghost} />}
  </g>
);
const TAB12 = {x: 960, y: 380, w: 980, h: 360};
const SQ_ST = GLOBE.stations.find((s) => s.id === 'socotra') as (typeof GLOBE.stations)[number] & {crackAt: number; flipAt: number; chipAt: number};
export const S12: React.FC<{t: number}> = ({t}) => {
  const z = lerp(1.1, 1.0, ease.inOut(clamp01((t - T.s12) / (T.s13 - T.s12))));
  const dis = ease.inOut(clamp01((t - T.gone) / 1.1));
  const gh = (i: number) => ease.inOut(clamp01((t - T.species - i * 0.35) / 0.5));
  const rimG = ease.out(clamp01((t - T.planetWide) / 0.4));
  for (let i = 0; i < 3; i++) cueSfx('tick', `c5-s12-fade-${i}`, t >= T.species + i * 0.35 && t < T.species + i * 0.35 + 0.15, [640, 960, 1290][i], {at: T.species + i * 0.35, gain: 0.6});
  return (
    <g>
      <NightSky t={t} id="c5s12sky" horizonY={640} />
      <g transform={zoomT(z, 960, 600)}>
        {/* the calm night sea */}
        <rect x={-300} y={640} width={W + 600} height={H} fill="#0B1640" />
        {Array.from({length: 14}, (_, i) => {
          const y = 670 + (i % 7) * 52, x = ((i * 271 + t * 22) % (W + 400)) - 200;
          return <path key={i} d={`M${x} ${y} q40 -10 80 0 t80 0`} fill="none" stroke="#3B5BB8" strokeWidth={4} strokeLinecap="round" opacity={0.5} />;
        })}
        <ellipse cx={960} cy={IS.top + 120} rx={640} ry={60} fill="#5B7BFF" opacity={0.12 * (1 - dis)} />
        {/* the island, dissolving from its edges */}
        <g opacity={1 - dis}>
          <path d={islandRock} fill="#5E5A74" stroke={OUT} strokeWidth={6} />
          <path d={islandRock} fill="#3E3A54" opacity={0.6} transform={`translate(${IS.cx} ${IS.top}) scale(0.7 0.85) translate(${-IS.cx + 120} ${-IS.top})`} />
          <path d={islandTop} fill="#EDE3CF" stroke={OUT} strokeWidth={6} />
          <path d={islandTop} fill="#7BB36A" opacity={0.55} transform={`translate(${IS.cx} ${IS.top}) scale(0.75 0.6) translate(${-IS.cx} ${-IS.top})`} />
        </g>
        {dis > 0 && <path d={islandTop} fill="none" stroke="#DDE4FF" strokeWidth={5} strokeDasharray="18 12" opacity={0.85 * dis} />}
        {dis > 0 && dis < 1 && Array.from({length: 28}, (_, i) => {
          const sx = IS.cx + (rand(i * 3) - 0.5) * IS.w, life = clamp01(dis * 1.4 - rand(i * 7) * 0.4);
          return life > 0 && life < 1 ? <circle key={i} cx={sx + Math.sin(i + life * 3) * 20} cy={IS.top - life * 260} r={5 + rand(i) * 5} fill="#EDE3CF" opacity={1 - life} /> : null;
        })}
        {PLANTS.map(([x, y], i) => <Plant key={i} x={x} y={y} ghost={gh(1)} />)}
        <DragonTree t={t} id="c5s12tree" x={960} y={IS.top - 4} h={360} fade={{at: T.gone}} seed={12} />
        <Fader src={EL('socotra-chameleon')} x={630} y={IS.top - 58} h={110} ar={AR.cham} ghost={gh(0)} id="c5s12cham" />
        <Fader src={EL('striped-land-snail')} x={1300} y={IS.top - 46} h={90} ar={AR.snail} ghost={gh(2)} id="c5s12snail" />
      </g>
      {rimG > 0 && <Glow x={TAB12.x} y={TAB12.y} rx={640} ry={300} color={GOLD} o={0.45 * rimG} id="c5s12rim" />}
      <RuleTablet t={t} id="c5-rule" x={TAB12.x} y={TAB12.y} w={TAB12.w} h={TAB12.h} text={SQ_ST.rule.front} truth={SQ_ST.rule.truth} textSize={72}
        at={T.tablet} crackAt={SQ_ST.crackAt} flipAt={SQ_ST.flipAt} />
      <Flash t={t} at={SQ_ST.crackAt} strength={0.3} />
    </g>
  );
};

// ================================================================= S13 · 289.29 · the GLOBE (pin 4: Socotra) → tease Dallol
type GStation = (typeof GLOBE.stations)[number];
const st = (id: string) => GLOBE.stations.find((s) => s.id === id) as GStation & {chipAt?: number; flyAt?: number; crackAt?: number; flipAt?: number};
const ARTAR: Record<string, number> = {'wahbah-crater-tile': 1.337, 'darvaza-fire-tile': 1.275, 'natron-lake-tile': 1.319, 'dragon-blood-tree': AR.tree};
const ART = (n: string) => ({src: EL(n), ar: ARTAR[n] ?? 1.3});
const WB = st('wahbah'), DV = st('darvaza'), NT = st('natron'), SQ = st('socotra'), DL = st('dallol');
const STATIONS: GlobeStation[] = [
  {id: 'wahbah', lon: WB.lon, lat: WB.lat, name: WB.name, at: 0, icon: ART(WB.icon), rule: {at: 0}},
  {id: 'darvaza', lon: DV.lon, lat: DV.lat, name: DV.name, at: DV.at as number, icon: ART(DV.icon), rule: {at: DV.chipAt as number}, routeFrom: 'wahbah'},
  {id: 'natron', lon: NT.lon, lat: NT.lat, name: NT.name, at: NT.at as number, icon: ART(NT.icon), rule: {at: NT.chipAt as number}, routeFrom: 'darvaza'},
  {id: 'socotra', lon: SQ.lon, lat: SQ.lat, name: SQ.name, at: SQ.at as number, icon: ART(SQ.icon), rule: {at: SQ.chipAt as number}, routeFrom: 'natron', glow: GOLD},
  // the next stop (position only, no pin yet)
  {id: 'dallol', lon: DL.lon, lat: DL.lat, name: DL.name, at: 9999},
];
const GP: Omit<GlobeBoardProps, 't'> = {
  id: 'c5-globe', x: 1120, y: 500, r: 330, stations: STATIONS, labels: 'focus', camStart: T.s13,
  mystery: {lon: GLOBE.mystery.lon, lat: GLOBE.mystery.lat, at: GLOBE.mystery.at},
  focus: [
    {at: T.prevFocus, lon: SQ.lon, lat: SQ.lat, zoom: 1.15, dur: 1.2},
    {at: T.s13, id: 'socotra', dur: 0.9},
    {at: T.next, lon: DL.lon, lat: DL.lat, zoom: 1.15, dur: 1.1},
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
const discBoard = (t: number, id: string): P2 | null => {
  const p = globePinXY(t, {t, ...GP}, id);
  return p ? [p[0], p[1] - 66 - 104 - 76] : null;
};
const TAB13 = {x: 1560, y: 790, w: 560};
export const S13: React.FC<{t: number}> = ({t}) => {
  const flyAt = T.fly, chipAt = SQ.chipAt as number;
  const [tx, ty] = move(t, T.s13 + 0.1, [TAB12.x, TAB12.y], [TAB13.x, TAB13.y], 0.8);
  const tw = lerp(TAB12.w, TAB13.w, ease.inOut(clamp01((t - T.s13 - 0.1) / 0.8)));
  const land = discBoard(chipAt, 'socotra');
  const chip = land ? toScreen(chipAt, [land[0] + 120, land[1] + 26]) : ([1300, 300] as P2);
  const z = camZoom(chipAt);
  // Socotra pulses green with life
  const sp = globePinXY(t, {t, ...GP}, 'socotra');
  const lifeK = t >= T.life ? Math.sin(Math.PI * clamp01((t - T.life) / 1.4)) : 0;
  // the ghost pin on Ethiopia (Dallol)
  const dp = globePinXY(t, {t, ...GP}, 'dallol');
  const gq = clamp01((t - T.scientists) / 0.5);
  const flick = gq > 0 ? (gq < 1 ? 0.4 + 0.6 * Math.abs(Math.sin((t - T.scientists) * 22)) : 1) : 0;
  const xq = popRef(clamp01((t - T.noLife) / 0.3));
  cueSfx('sparkle', 'c5-s13-life', t >= T.life && t < T.life + 0.3, 1100, {at: T.life, hit: 0.3});
  cueSfx('tick', 'c5-s13-ghost', t >= T.scientists && t < T.scientists + 0.2, 1100, {at: T.scientists, gain: 0.6});
  const sScr = sp ? toScreen(t, sp) : null;
  const dScr = dp ? toScreen(t, dp) : null;
  const cz = camZoom(t);
  return (
    <g>
      <GlobeScene t={t} {...GP} />
      {sScr && lifeK > 0 && (
        <g>
          <Glow x={sScr[0]} y={sScr[1]} rx={110 * cz} color={GREEN} o={0.8 * lifeK} id="c5s13life" />
          {Array.from({length: 6}, (_, i) => {
            const a = (i / 6) * Math.PI * 2 + t;
            return <Sparkle key={i} x={sScr[0] + Math.cos(a) * 80 * cz} y={sScr[1] + Math.sin(a) * 50 * cz - 20} r={12 * lifeK} o={lifeK} color="#9BFFB8" />;
          })}
        </g>
      )}
      {dScr && gq > 0 && (
        <g opacity={flick * 0.85} {...lb('object', 'c5s13ghost')}>
          <path d={`M${dScr[0]} ${dScr[1]} l-26 -56 a30 30 0 1 1 52 0 Z`} fill="#2A2640" fillOpacity={0.5} stroke="#C8C4DA" strokeWidth={4} strokeDasharray="10 7" />
          <GlowText text="؟" x={dScr[0]} y={dScr[1] - 72} size={56} tone="grey" id="c5s13gq" />
          {t >= T.noLife && <g transform={zoomT(xq.s, dScr[0] - 62, dScr[1] + 14)} opacity={xq.o}><Mark kind="cross" x={dScr[0] - 62} y={dScr[1] + 14} r={34} /></g>}
        </g>
      )}
      {t < chipAt + 0.02 && (
        <RuleTablet t={t} id="c5-rule13" x={tx} y={ty} w={tw} h={tw * (TAB12.h / TAB12.w)} text={SQ.rule.front} truth={SQ.rule.truth} textSize={Math.max(64, 72 * (tw / TAB12.w))}
          crackAt={SQ.crackAt} flipAt={SQ.flipAt} flyTo={{x: chip[0], y: chip[1], at: flyAt, s: (78 * z) / TAB13.w, dur: chipAt - flyAt}} />
      )}
    </g>
  );
};
