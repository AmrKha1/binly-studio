// Custom shots for C02 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C02 · 43.08–113.32 · «بيضة في سوق أنتيكات» — the scrap-gold man who almost melted 33 million.
import React from 'react';
import {staticFile} from 'remotion';
import {clamp01, ease, lerp, popRef, pressIn, rand} from '../../../kit/anim';
import {GlowText, GridFloor, NightSky, NPill, RevealRing, Sparkle, WordPop, YearBadge, textWidth} from '../../../kit/night';
import {Bokeh, Bubble, Flash, Rays, punchT} from '../../../kit/night-fx';
import {RoomWorld, StoryPerson} from '../../../kit/night-worlds';
import {LabWorld, PlateFx, PlateWorld} from '../../../kit/night-places';
import {NightMap, nightProj} from '../../../kit/night-maps';
import {Magnifier} from '../../../kit/night-sci';
import {MarkPill, WarWorld} from '../../../kit/night-data';
import {MoneyPile} from '../../../kit/night-props';
import {Laptop, SearchBox} from '../../../kit/night-ui';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {ApronPerson, NightScale, SearchBeam, TsarPerson, castBob} from '../shared';
import {OUT} from '../shared/util';
import {goldBarArt} from '../../ar-biggest-heists/shared/GoldMelt';

const SLUG = 'ar-lost-treasures';
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const EGG_AR = 0.619;

const T = {
  open: 43.08,     // «في أمريكا»
  usa: 43.35,      // «أمريكا»
  man: 44.29,      // «رجال»
  shop: 44.72,     // «شغلته»
  simple: 45.1,    // «بسيطة»
  buy: 45.78,      // «يشتري»
  old: 46.46,      // «ذهب قديم»
  melt: 47.24,     // «يصهره»
  weight: 48.06,   // «ويبيعه بالوزن»
  day: 49.02,      // «ويوم من الأيام»
  walk: 49.27,     // «يمر»
  market: 50.54,   // «سوق أنتيكات»
  sees: 51.6,      // «ويشوف»
  egg: 52.28,      // «بيضة»
  small: 52.96,    // «صغيرة»
  legs: 54.08,     // «ثلاث رجول»
  opens: 55.06,    // «فتحتها»
  inside: 56.18,   // «داخلها»
  clock: 56.6,     // «ساعة»
  price: 56.94,    // «سأل عن السعر»
  ask: 57.31,      // «سأل»
  k14: 58.88,      // «تقريبًا 14 ألف»
  dollar: 59.76,   // «دولار»
  calc: 60.14,     // «وحسبها في راسه»
  buyIt: 61.5,     // «يشتريها»
  meltIt: 62.26,   // «يصهرها»
  profit: 63.96,   // «بربح»
  p500: 64.48,     // «يمكن 500 دولار»
  bought: 65.66,   // «واشتراها»
  fire: 66.32,     // «بس قبل لا يحطها»
  lower: 66.65,    // «يحطها»
  flames: 67.56,   // «في النار»
  search: 67.96,   // «دخل يدور»
  net: 69.32,      // «في النت»
  found: 69.76,    // «وطلع له»
  article: 70.48,  // «مقال»
  lost: 71.5,      // «بيضة ضايعة»
  tsars: 72.56,    // «قياصرة روسيا»
  same: 73.54,     // «ونفس الصورة»
  photo: 74.22,    // «الصورة»
  same2: 74.68,    // «نفس»
  payoff: 75.36,   // «البيضة»
  hero: 75.84,     // S10 HeroShot
  fab: 78.08,      // «اللي صنعها»
  made: 78.52,     // «صنعها»
  fabName: 79.36,  // «فابيرجي»
  gift: 80.7,      // «هدية»
  tsar: 81.26,     // «من قيصر روسيا»
  tsarIn: 81.64,   // «قيصر روسيا»
  alex: 82.12,     // «أليكزاندر الثالث»
  wife: 83.3,      // «لزوجته»
  y1887: 84.44,    // «سنة 1887»
  lab: 85.64,      // «والخبراء»
  sure: 86.98,     // «أكدوا»
  real: 87.68,     // «أصلية»
  scale: 90.9,     // «يعني الرجال كان بيصهر»
  drop: 92.02,     // «بيصهر»
  m33: 92.54,      // «33 مليون»
  win: 93.74,      // «عشان يربح»
  p500b: 94.58,    // «500»
  funny: 94.8,     // «والطريف»
  scared: 95.98,   // «انرعب»
  people: 96.96,   // «الناس تعرف»
  rich: 98.04,     // «صار غني»
  hide: 98.36,     // «لدرجة»
  refuse: 99.9,    // «رافض»
  name: 100.58,    // «يكشف اسمه»
  fab2: 100.96,    // «وفابيرجي»
  made50: 101.84,  // «ما سوى»
  n50: 103.2,      // «50 بيضة بس»
  rev: 104.32,     // «بعد الثورة الروسية»
  revWord: 104.66, // «الثورة الروسية»
  gone: 106.04,    // «بعضها ضاع»
  n7: 107.48,      // «7 بيضات»
  n7pill: 107.72,
  nobody: 108.46,  // «محد يعرف وينها»
  home: 109.2,     // «يعني ممكن»
  one: 109.8,      // «وحدة منها»
  decor: 111.32,   // «زينة»
  noone: 112.28,   // «ومحد منتبه»
  out: 113.0,
};

// ─── local helpers ───────────────────────────────────────────────────────────────────────────────────────────────────
const pp = (t: number, at: number, d = 0.3) => clamp01((t - at) / d);
/** pill progress with a pop-out at `out` */
const pio = (t: number, at: number, out?: number) => pp(t, at) * (out === undefined ? 1 : 1 - clamp01((t - out) / 0.2));
/** camera on a world: focus (fx, fy), zoom z */
const camT = (fx: number, fy: number, z: number) => `translate(960 540) scale(${z}) translate(${-fx} ${-fy})`;
const onCam = (fx: number, fy: number, z: number) => (x: number, y: number): [number, number] => [960 + (x - fx) * z, 540 + (y - fy) * z];
/** the reference pop around a point (+ optional sound) */
const Pop: React.FC<{t: number; at: number; x: number; y: number; sfx?: string; children: React.ReactNode}> = ({t, at, x, y, sfx, children}) => {
  if (sfx) cueSfx(sfx, `c02-pop-${x}-${y}-${at}`, t >= at && t < at + 0.3, x, {at, hit: 0.125});
  if (t < at) return null;
  const q = popRef(pp(t, at));
  return <g transform={`translate(${x} ${y}) scale(${q.s})`} opacity={q.o}>{children}</g>;
};
/** an art element centred on (x, y) */
const Art: React.FC<{name: string; x: number; y: number; h: number; ar: number; rot?: number; o?: number; filter?: string}> = ({name, x, y, h, ar, rot = 0, o = 1, filter}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o} style={filter ? {filter} : undefined}>
    <image href={staticFile(EL(name))} x={(-h * ar) / 2} y={-h / 2} width={h * ar} height={h} />
  </g>
);
/** the imperial egg standing on (x, base) — h tall; filter for old-photo / black-silhouette grades */
const Egg: React.FC<{x: number; base: number; h: number; rot?: number; o?: number; filter?: string; glow?: string}> = ({x, base, h, rot = 0, o = 1, filter, glow}) => (
  <g opacity={o}>
    {glow && <ellipse cx={x} cy={base - h * 0.5} rx={h * 0.55} ry={h * 0.62} fill={glow} opacity={0.22} />}
    <ellipse cx={x} cy={base + 2} rx={h * 0.3} ry={h * 0.05} fill="#000" opacity={0.35} />
    <Art name="imperial-golden-egg" x={x} y={base - h / 2} h={h} ar={EGG_AR} rot={rot} filter={filter} />
  </g>
);
const PHOTO = 'grayscale(1) sepia(0.25) hue-rotate(170deg) brightness(0.85) contrast(1.05)';
const BLACK = 'brightness(0)';
/** a painted plate held still (the camera moves the whole group so overlays stay locked to it) */
const Plate: React.FC<{t: number; name: string; id: string}> = ({t, name, id}) => (
  <PlateWorld t={t} src={`${SLUG}/bg/${name}.jpg`} id={id} look="natural" from={{x: 0.5, y: 0.5, s: 1}} to={{x: 0.5, y: 0.5, s: 1}} />
);
const bar = (h: number) => goldBarArt(false)(h);

/** a small brick furnace with a clay crucible on top: heat 0..1 (molten glow), flare 0..1 (flames leap). (x, y) = floor */
const Furnace: React.FC<{t: number; x: number; y: number; s?: number; heat?: number; flare?: number; id: string}> = ({t, x, y, s = 1, heat = 0.6, flare = 0, id}) => {
  const fl = (i: number) => 40 + 26 * (0.5 + 0.5 * Math.sin(t * (8 + i) + i * 1.9)) + 90 * flare;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <radialGradient id={`${id}-h`}><stop offset="0" stopColor="#FFB13A" stopOpacity={0.75} /><stop offset="0.5" stopColor="#FF6A1A" stopOpacity={0.25} /><stop offset="1" stopColor="#FF6A1A" stopOpacity={0} /></radialGradient>
        <linearGradient id={`${id}-m`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF1B8" /><stop offset="0.45" stopColor="#FFB020" /><stop offset="1" stopColor="#E2502A" /></linearGradient>
      </defs>
      <ellipse cx={0} cy={-300} rx={360 + 80 * flare} ry={300 + 60 * flare} fill={`url(#${id}-h)`} opacity={0.35 + 0.5 * heat + 0.3 * flare} />
      {/* brick block */}
      <path d="M-190 0 V-200 Q-190 -220 -170 -220 H170 Q190 -220 190 -200 V0 Z" fill="#5A2E2E" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      {[0, 1, 2].map((r) => <line key={r} x1={-184} x2={184} y1={-168 + r * 54} y2={-168 + r * 54} stroke={OUT} strokeWidth={4} opacity={0.45} />)}
      {[-120, -40, 40, 120].map((bx, i) => <line key={bx} x1={bx + (i % 2) * 20} x2={bx + (i % 2) * 20} y1={-216} y2={-168} stroke={OUT} strokeWidth={4} opacity={0.45} />)}
      {/* fire mouth */}
      <path d="M-90 -6 V-90 Q0 -140 90 -90 V-6 Z" fill="#1A0A08" stroke={OUT} strokeWidth={7} />
      {[-50, -15, 20, 55].map((fx, i) => (
        <path key={i} d={`M${fx - 22} -8 Q${fx - 26} ${-8 - fl(i) * 0.5} ${fx} ${-8 - fl(i)} Q${fx + 26} ${-8 - fl(i) * 0.5} ${fx + 22} -8 Z`} fill={i % 2 ? '#FFB020' : '#FF6A1A'} opacity={0.95} />
      ))}
      {/* flames licking up around the crucible */}
      {[-150, 150].map((fx, i) => {
        const h = 30 + 40 * flare + 14 * Math.sin(t * 9 + i * 2);
        return <path key={fx} d={`M${fx - 24} -222 Q${fx - 20} ${-222 - h * 0.6} ${fx} ${-222 - h} Q${fx + 20} ${-222 - h * 0.6} ${fx + 24} -222 Z`} fill="#FF8A1A" opacity={0.6 + 0.4 * flare} />;
      })}
      {/* crucible */}
      <path d="M-120 -360 Q-112 -250 -84 -222 H84 Q112 -250 120 -360 Z" fill="#3E3446" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-120 -360 Q-112 -250 -84 -222 H84 Q112 -250 120 -360 Z" fill="#E2502A" opacity={0.55 * heat} />
      <path d="M-96 -344 Q-92 -280 -74 -246" fill="none" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" opacity={0.25} />
      <ellipse cx={0} cy={-360} rx={120} ry={26} fill="#2A2232" stroke={OUT} strokeWidth={7} />
      <ellipse cx={0} cy={-358} rx={104} ry={19} fill={`url(#${id}-m)`} opacity={0.25 + 0.75 * heat} />
      {heat > 0.3 && Array.from({length: 6}, (_, i) => {
        const per = 0.9 + rand(i * 3) * 0.5, ph = ((t + rand(i + 7) * per) % per) / per;
        return <circle key={i} cx={-70 + rand(i + 2) * 140 + ph * 20} cy={-370 - ph * 120} r={4 + 3 * rand(i)} fill="#FFD27A" opacity={(1 - ph) * heat} />;
      })}
    </g>
  );
};
/** iron tongs from a grip point (gx, gy) down to the egg's sides at (ex, ey) (half-gap w) */
const Tongs: React.FC<{gx: number; gy: number; ex: number; ey: number; w: number}> = ({gx, gy, ex, ey, w}) => (
  <g fill="none" strokeLinecap="round">
    {[-1, 1].map((sd) => (
      <g key={sd}>
        <path d={`M${gx} ${gy} L${ex + sd * w} ${ey - 20} L${ex + sd * w * 0.9} ${ey + 20}`} stroke={OUT} strokeWidth={20} strokeLinejoin="round" />
        <path d={`M${gx} ${gy} L${ex + sd * w} ${ey - 20} L${ex + sd * w * 0.9} ${ey + 20}`} stroke="#5A5A6E" strokeWidth={10} strokeLinejoin="round" />
      </g>
    ))}
    <circle cx={gx} cy={gy} r={13} fill="#5A5A6E" stroke={OUT} strokeWidth={6} />
  </g>
);
/** a little gold sparkle burst (centre x, y) at `at` */
const Burst: React.FC<{t: number; at: number; x: number; y: number; n?: number; d?: number; color?: string}> = ({t, at, x, y, n = 8, d = 140, color = '#FFE7A0'}) => {
  const e = t - at;
  if (e < 0 || e > 1.1) return null;
  return (
    <g>
      {Array.from({length: n}, (_, j) => {
        const a = (j / n) * Math.PI * 2 + rand(j + at) * 0.5, dd = d * ease.out(clamp01(e / 0.6)) * (0.6 + rand(j * 5) * 0.5);
        return <Sparkle key={j} x={x + Math.cos(a) * dd} y={y + Math.sin(a) * dd} r={20 * (1 - clamp01((e - 0.15) / 0.9))} o={1 - clamp01((e - 0.4) / 0.7)} color={color} />;
      })}
    </g>
  );
};

// ─── S1 · 43.08 · «في أمريكا، في رجال…» — neon USA, a pin, the capped man ────────────────────────────────────────────
const USA: [[number, number], [number, number]] = [[-125, 24], [-66, 50]];
const MAP = {x: 260, y: 150, w: 1400, h: 780};
export const S1: React.FC<{t: number}> = ({t}) => {
  const pj = nightProj(USA, MAP.w, MAP.h, MAP.x, MAP.y);
  const [lx, ly] = pj(-96, 38.5);
  const z = moveTo(t, T.open, 1, 1.12, 1.8);
  const k = (z - 1) / 0.12;
  const pinY = t < T.man - 0.12 ? -999 : move(t, T.man - 0.12, [lx, ly - 280], [lx, ly], 0.35, ease.in)[1];
  cueSfx('pop', 'c02-pin', t >= T.man - 0.12 && t < T.man + 0.2, lx, {at: T.man - 0.12, hit: 0.3});
  return (
    <>
      <NightSky t={t} id="c02s1-sky" />
      <g transform={camT(lerp(960, lx, k * 0.5), lerp(540, ly - 100, k * 0.5), z)}>
        <NightMap t={t} id="c02s1-map" mode="neon" neon="#57D9FA" region={USA} x={MAP.x} y={MAP.y} w={MAP.w} h={MAP.h} min={2}
          areas={[{countries: ['Canada', 'Mexico'], fill: '#0A1238', at: T.open, outline: '#3A4C8A'}, {countries: ['United States of America'], fill: '#0B1A44', at: T.open + 0.02}]} />
        {pinY > -999 && (
          <g transform={`translate(${lx} ${pinY})`}>
            <ellipse cx={0} cy={4} rx={30} ry={9} fill="#000" opacity={0.4} />
            <path d="M0 0 C-14 -30 -44 -52 -44 -86 A44 44 0 0 1 44 -86 C44 -52 14 -30 0 0 Z" fill="#FCC018" stroke={OUT} strokeWidth={7} />
            <circle cx={0} cy={-86} r={16} fill="#7A4A00" />
          </g>
        )}
        <RevealRing t={t} at={T.man} x={lx} y={ly - 60} r={120} boom={false} />
        {t >= T.man + 0.05 && (
          <Pop t={t} at={T.man + 0.05} x={lx + 150} y={ly + 40}>
            <ApronPerson x={0} y={0} s={0.62} t={t} id="c02s1-man" role="worker" hat="cap" prop="none" pose="idle" flip />
          </Pop>
        )}
      </g>
      <NPill text="أمريكا" x={960} y={110} size={56} kind="white" id="c02s1-usa" p={pp(t, T.usa)} />
    </>
  );
};

// ─── S2 · 44.72 · «شغلته بسيطة جدًا: يشتري ذهب قديم، يصهره، ويبيعه بالوزن» — the scrap-gold shop ───────────────────────
const SCALE = {x: 380, base: 506, h: 250};
const JEW = {x: 560, y: 470};
const FUR = {x: 1420, y: 960, s: 0.95};
const RIM2 = {x: FUR.x, y: FUR.y - 360 * FUR.s};
export const S2: React.FC<{t: number}> = ({t}) => {
  const fx = moveTo(t, T.shop, 1000, 900, 4.3);
  const z = moveTo(t, T.shop, 1.06, 1.12, 4.3);
  // the jewelry: slides onto the desk, then arcs into the crucible
  const jIn = move(t, T.old - 0.15, [-150, JEW.y], [JEW.x, JEW.y], 0.5, ease.out);
  let [jx, jy] = jIn;
  let jo = t >= T.old - 0.15 ? 1 : 0, jr = 0;
  if (t >= T.melt - 0.1) {
    const u = clamp01((t - T.melt + 0.1) / 0.8);
    const k = ease.inOut(u);
    jx = lerp(JEW.x, RIM2.x, k);
    jy = lerp(JEW.y, RIM2.y - 10, k) - 260 * Math.sin(Math.PI * k);
    jr = 200 * k;
    jo = 1 - clamp01((u - 0.88) / 0.12);
  }
  cueSfx('whoosh', 'c02s2-arc', t >= T.melt - 0.1 && t < T.melt + 0.2, 1000, {at: T.melt - 0.1, hit: 0.4, gain: 0.6});
  const heat = 0.35 + 0.65 * ease.out(pp(t, T.melt + 0.6, 0.6));
  const flare = Math.sin(Math.PI * pp(t, T.melt + 0.65, 0.9));
  // the bar on the scale's left pan
  const barY = t < T.weight - 0.2 ? -999 : move(t, T.weight - 0.2, [SCALE.x - 70, 200], [SCALE.x - 70, SCALE.base - 92], 0.32, ease.in)[1];
  const dip = t < T.weight + 0.1 ? 0 : 3 * Math.exp(-(t - T.weight - 0.1) * 3) * Math.cos((t - T.weight - 0.1) * 14);
  const pose = t >= T.weight ? 'talk' : t >= T.melt ? 'point' : t >= T.simple ? 'point' : 'idle';
  const flip = !(t >= T.melt && t < T.weight);
  return (
    <>
      <g transform={camT(fx, 560, z)}>
        <Plate t={t} name="scrap-gold-shop" id="c02s2-plate" />
        {/* the jeweller's scale on the desk */}
        <g transform={`rotate(${-4 * (barY > -999 ? 1 : 0) + dip} ${SCALE.x} ${SCALE.base})`}>
          <ellipse cx={SCALE.x} cy={SCALE.base} rx={90} ry={12} fill="#000" opacity={0.35} />
          <Art name="jeweller-scale" x={SCALE.x} y={SCALE.base - SCALE.h / 2} h={SCALE.h} ar={0.943} />
          {barY > -999 && <g transform={`translate(${SCALE.x - 70} ${barY})`}>{bar(34)}</g>}
        </g>
        <Furnace t={t} x={FUR.x} y={FUR.y} s={FUR.s} heat={heat} flare={flare} id="c02s2-fur" />
        <ApronPerson x={860} y={1010} s={1.3} t={t} id="c02s2-man" role="worker" hat="cap" prop="none" pose={pose} flip={flip} />
        {jo > 0 && <Art name="scrap-gold-jewelry" x={jx} y={jy} h={95} ar={1.674} rot={jr} o={jo} />}
      </g>
      <PlateFx t={t} kind="dust" density={0.7} />
      <NPill text="ذهب قديم" x={640} y={300} size={52} kind="white" id="c02s2-old" p={pio(t, T.old, T.melt + 0.1)} />
      <NPill text="بالوزن" x={330} y={190} size={56} kind="gold" id="c02s2-w" p={pp(t, T.weight + 0.05)} />
    </>
  );
};

// ─── the antique market (S3 + S5) ───────────────────────────────────────────────────────────────────────────────────
const EGG3 = {x: 1500, base: 712, h: 150};
const MarketWorld: React.FC<{t: number; manX: number; manPose: 'idle' | 'walk' | 'think' | 'talk' | 'point' | 'cheer'; manFlip: boolean; tag?: number}> = ({t, manX, manPose, manFlip, tag = 0}) => {
  const sw = Math.sin(t * 2.2) * 8 * (1 - 0.6 * clamp01(tag - 1));
  return (
    <g>
      <Plate t={t} name="antique-market" id="c02-market" />
      {/* a little clutter around the egg on the right stall */}
      <Art name="brass-oil-lamp" x={1390} y={EGG3.base - 30} h={60} ar={1.429} />
      <Art name="loose-gems" x={1615} y={EGG3.base - 18} h={40} ar={1.267} o={0.9} />
      <Egg x={EGG3.x} base={EGG3.base} h={EGG3.h} glow="#FFC928" />
      {/* the manila price tag on a string */}
      {tag > 0 && (
        <g transform={`translate(${EGG3.x + 34} ${EGG3.base - 96}) rotate(${sw}) scale(${popRef(tag).s})`} opacity={popRef(tag).o}>
          <path d="M0 0 Q20 30 26 64" fill="none" stroke="#F4E6C0" strokeWidth={4} />
          <g transform="translate(26 64) rotate(12)">
            <path d="M-26 0 L26 0 L26 70 L-26 70 Z M-16 0 L0 -18 L16 0 Z" fill="#E6C98A" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <circle cx={0} cy={10} r={5} fill={OUT} />
            <line x1={-14} x2={14} y1={34} y2={34} stroke="#8A6A3A" strokeWidth={5} />
            <line x1={-14} x2={8} y1={50} y2={50} stroke="#8A6A3A" strokeWidth={5} />
          </g>
        </g>
      )}
      <StoryPerson x={1810} y={1000} s={1.05} t={t} id="c02-seller" role="oldMan" prop="none" rim="#57D9FA" flip pose="idle" />
      <ApronPerson x={manX} y={1030} s={1.25} t={t} id="c02-man-m" role="worker" hat="cap" prop="none" pose={manPose} flip={manFlip} />
    </g>
  );
};

// ─── S3 · 49.02 · «ويوم من الأيام يمر على سوق أنتيكات، ويشوف بيضة ذهب صغيرة» — dusk market, the beam finds the egg ────
export const S3: React.FC<{t: number}> = ({t}) => {
  const fx = moveTo(t, T.day, 1250, 1060, 5);
  const z = 1.1;
  const P = onCam(fx, 600, z);
  const manX = moveTo(t, T.walk, 2180, 1180, 2.1, ease.out);
  const walking = t > T.walk && t < T.walk + 1.9;
  const pose = walking ? 'walk' : t >= T.small ? 'think' : 'idle';
  const flip = t < T.small;
  const [ex, ey] = P(EGG3.x, EGG3.base - EGG3.h * 0.55);
  const dark = 0.55 * ease.inOut(pp(t, T.sees - 0.5, 0.6));
  const world = (
    <g transform={camT(fx, 600, z)}>
      <MarketWorld t={t} manX={manX} manPose={pose} manFlip={flip} />
    </g>
  );
  return (
    <>
      {t < T.sees - 0.5 ? world : (
        <SearchBeam t={t} id="c02s3-beam" at={T.sees - 0.2} src={{x: 2080, y: -220}} dark={dark} color="#FFE3A8" wobble={0.6}
          path={[{at: T.sees - 0.2, x: 420, y: 700, r: 230}, {at: T.sees + 0.3, x: 1000, y: 760, r: 230}, {at: T.egg, x: ex, y: ey, r: 170}]}
          find={{at: T.egg, x: ex, y: ey, r: 160}}>
          {world}
        </SearchBeam>
      )}
      <PlateFx t={t} kind="dust" density={0.6} />
      <NPill text="سوق أنتيكات" x={960} y={120} size={56} kind="white" id="c02s3-mk" p={pp(t, T.market)} />
    </>
  );
};

// ─── S4 · 54.08 · «واقفة على ثلاث رجول، وإذا فتحتها تلقى داخلها ساعة» — the egg close ─────────────────────────────────
const E4 = {x: 980, base: 930, h: 600};
export const S4: React.FC<{t: number}> = ({t}) => {
  const w = E4.h * EGG_AR;
  const top = E4.base - E4.h;
  const rimY = top + E4.h * 0.43;
  const open = ease.inOut(pp(t, T.opens - 0.1, 0.55));
  const swap = pp(t, T.opens + 0.35, 0.25); // the drawn lid hands over to the art's open lid
  const legs: [number, number][] = [[E4.x - w * 0.36, E4.base - E4.h * 0.06], [E4.x + w * 0.33, E4.base - E4.h * 0.06], [E4.x - w * 0.02, E4.base - E4.h * 0.1]];
  const lp: [number, number] = [520, 700];
  cueSfx('swish', 'c02s4-lid', t >= T.opens - 0.1 && t < T.opens + 0.2, E4.x, {at: T.opens - 0.1, hit: 0.3});
  // the little clock rising out
  const [cx, cy] = move(t, T.inside - 0.1, [E4.x + 20, rimY + 40], [E4.x + 60, top - 30], 0.5, ease.out);
  const co = pp(t, T.inside - 0.1, 0.2);
  cueSfx('pop', 'c02s4-clock', t >= T.inside - 0.1 && t < T.inside + 0.2, E4.x, {at: T.inside - 0.1, hit: 0.3});
  const sec = Math.floor((t - T.inside) * 2) * 30;
  return (
    <>
      <rect x={0} y={0} width={1920} height={1080} fill="#170A24" />
      <radialGradient id="c02s4-lamp" cx="0.52" cy="0.35" r="0.6"><stop offset="0" stopColor="#FFB45A" stopOpacity={0.55} /><stop offset="1" stopColor="#FFB45A" stopOpacity={0} /></radialGradient>
      <rect x={0} y={0} width={1920} height={1080} fill="url(#c02s4-lamp)" />
      <Bokeh t={t} n={18} color="#FFC97A" seed={4} />
      {/* faded velvet cloth */}
      <path d="M-40 1100 L-40 880 Q500 820 980 860 Q1460 820 1960 880 L1960 1100 Z" fill="#5A1E3A" stroke={OUT} strokeWidth={8} />
      <path d="M200 900 Q600 860 980 890 Q1360 860 1760 900" fill="none" stroke="#7A3456" strokeWidth={10} opacity={0.7} />
      <ellipse cx={E4.x} cy={E4.base + 4} rx={w * 0.55} ry={22} fill="#000" opacity={0.4} />
      <ellipse cx={E4.x} cy={E4.base - E4.h * 0.45} rx={w * 0.85} ry={E4.h * 0.6} fill="#FFC928" opacity={0.12} />
      {/* the egg: the art's cup; its own open lid + clock fade in once the drawn lid has swung away */}
      <defs><clipPath id="c02s4-cup"><rect x={E4.x - w} y={rimY + 8} width={w * 2} height={E4.h} /></clipPath></defs>
      <g clipPath="url(#c02s4-cup)">
        <Art name="imperial-golden-egg" x={E4.x} y={E4.base - E4.h / 2} h={E4.h} ar={EGG_AR} />
      </g>
      <g opacity={swap}>
        <Art name="imperial-golden-egg" x={E4.x} y={E4.base - E4.h / 2} h={E4.h} ar={EGG_AR} />
      </g>
      {/* the drawn closed lid, hinged at its left rim */}
      {swap < 1 && (
        <g transform={`rotate(${-105 * open} ${E4.x - w * 0.42} ${rimY + 10})`} opacity={1 - swap}>
          <path d={`M${E4.x - w * 0.44} ${rimY + 12} C${E4.x - w * 0.46} ${top + E4.h * 0.04} ${E4.x + w * 0.46} ${top + E4.h * 0.04} ${E4.x + w * 0.44} ${rimY + 12} Z`} fill="#E9B23A" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
          {[-0.25, 0, 0.25].map((k) => (
            <path key={k} d={`M${E4.x + w * k * 1.5} ${rimY + 8} Q${E4.x + w * k * 1.2} ${top + E4.h * 0.12} ${E4.x + w * k * 0.4} ${top + E4.h * 0.08}`} fill="none" stroke="#A8740E" strokeWidth={6} />
          ))}
          <path d={`M${E4.x - w * 0.3} ${rimY - 20} Q${E4.x - w * 0.3} ${top + E4.h * 0.16} ${E4.x - w * 0.08} ${top + E4.h * 0.1}`} fill="none" stroke="#FFF1B8" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
        </g>
      )}
      {/* the little clock */}
      {co > 0 && (
        <g transform={`translate(${cx} ${cy})`} opacity={co}>
          <circle r={78} fill="#E9B23A" stroke={OUT} strokeWidth={8} />
          <circle r={60} fill="#FFFDF4" stroke={OUT} strokeWidth={4} />
          {Array.from({length: 12}, (_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return <line key={i} x1={Math.sin(a) * 48} y1={-Math.cos(a) * 48} x2={Math.sin(a) * 56} y2={-Math.cos(a) * 56} stroke={OUT} strokeWidth={i % 3 ? 3 : 6} />;
          })}
          <line x1={0} y1={0} x2={0} y2={-38} stroke={OUT} strokeWidth={7} strokeLinecap="round" transform="rotate(300)" />
          <line x1={0} y1={0} x2={0} y2={-50} stroke={OUT} strokeWidth={5} strokeLinecap="round" transform="rotate(60)" />
          <line x1={0} y1={6} x2={0} y2={-52} stroke="#E23A4E" strokeWidth={3} transform={`rotate(${sec})`} />
          <circle r={7} fill={OUT} />
          <rect x={-12} y={-98} width={24} height={20} rx={5} fill="#E9B23A" stroke={OUT} strokeWidth={5} />
        </g>
      )}
      {co > 0 && <Burst t={t} at={T.inside + 0.3} x={cx} y={cy} n={6} d={130} />}
      {/* three legs → one label */}
      {t >= T.legs - 0.1 && legs.map(([lx, ly], i) => {
        const a = T.legs - 0.1 + i * 0.1;
        const u = ease.out(pp(t, a, 0.18));
        const o = 1 - pp(t, T.opens + 0.6, 0.25);
        return (
          <g key={i} opacity={o}>
            <line x1={lx} y1={ly} x2={lerp(lx, lp[0] + 150, u)} y2={lerp(ly, lp[1] + 20, u)} stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" />
            <circle cx={lx} cy={ly} r={11} fill="#FFFFFF" stroke={OUT} strokeWidth={4} />
          </g>
        );
      })}
      {(() => { cueSfx('whoosh', 'c02s4-legs', t >= T.legs - 0.1 && t < T.legs + 0.2, 600, {at: T.legs - 0.1, hit: 0.05, gain: 0.6}); return null; })()}
      <NPill text="ثلاث رجول" x={lp[0]} y={lp[1]} size={56} kind="gold" id="c02s4-legs" p={pio(t, T.legs + 0.1, T.opens + 0.6)} />
      <NPill text="ساعة" x={1340} y={250} size={56} kind="white" id="c02s4-clock" p={pp(t, T.clock)} />
    </>
  );
};

// ─── S5 · 56.94 · «سأل عن السعر: تقريبًا 14 ألف دولار» — closer on the stall ─────────────────────────────────────────
export const S5: React.FC<{t: number}> = ({t}) => {
  const fx = 1440, fy = 660, z = 1.38;
  const P = onCam(fx, fy, z);
  const [hx, hy] = P(1180 + 40, 1030 - 1.25 * 330 - 40);
  const tag = clamp01((t - T.k14 + 0.15) / 0.3) + clamp01(t - T.k14);
  return (
    <>
      <g transform={camT(fx, fy, z)}>
        <MarketWorld t={t} manX={1180} manPose={t >= T.ask && t < T.k14 ? 'talk' : 'idle'} manFlip={false} tag={t >= T.k14 - 0.15 ? tag : 0} />
      </g>
      <rect x={0} y={0} width={1920} height={1080} fill="#0B0620" opacity={0.18} />
      <PlateFx t={t} kind="dust" density={0.6} />
      <Bubble t={t} at={T.ask} lines={['؟']} x={hx + 220} y={hy - 230} tx={hx + 60} ty={hy - 60} size={96} out={T.k14 + 0.3} />
      <NPill text="تقريبًا 14 ألف $" x={1260} y={230} size={60} kind="gold" id="c02s5-k14" p={pp(t, T.k14)} />
    </>
  );
};

// ─── S6 · 60.14 · «وحسبها في راسه بسرعة: يشتريها، يصهرها، ويطلع منها بربح يمكن 500 دولار. واشتراها» ──────────────────
// a dark NIGHT thought-bubble (deep violet, gold rim glow) — the content big enough for a phone
const CL = {x: 1160, y: 480};
export const S6: React.FC<{t: number}> = ({t}) => {
  const MS = 1.9, MX = 330, MY = 1250;
  const head: [number, number] = [MX + 60, MY - 330 * MS];
  const grow = t < T.calc + 0.1 ? 0 : popRef(pp(t, T.calc + 0.1, 0.35)).s;
  const shrink = ease.in(pp(t, T.bought - 0.05, 0.35));
  const k = grow * (1 - shrink);
  const [ccx, ccy] = [lerp(head[0], CL.x, 1 - shrink), lerp(head[1], CL.y, 1 - shrink)];
  cueSfx('pop', 'c02s6-cloud', t >= T.calc + 0.1 && t < T.calc + 0.4, CL.x, {at: T.calc + 0.1, hit: 0.14});
  cueSfx('swish', 'c02s6-cloudout', t >= T.bought - 0.05 && t < T.bought + 0.25, CL.x, {at: T.bought - 0.05, hit: 0.2, gain: 0.6});
  const puffs: [number, number, number][] = [[-500, 30, 190], [-380, -180, 200], [-120, -250, 210], [160, -240, 210], [420, -170, 200], [540, 40, 190], [380, 230, 190], [90, 260, 200], [-200, 250, 200], [-420, 200, 180]];
  const CRU = {x: 60, y: 150};
  const eggPos = move(t, T.meltIt - 0.1, [340, -20], [CRU.x, CRU.y - 120], 0.4);
  const melt = pp(t, T.meltIt + 0.3, 0.5);
  const barP = pp(t, T.meltIt + 0.7, 0.3);
  const arrow = ease.out(pp(t, T.profit - 0.1, 0.4));
  const bubble = (fill: string, grow0: number, op = 1, filt?: string) => (
    <g opacity={op} filter={filt}>
      {puffs.map(([dx, dy, r], i) => <circle key={i} cx={dx} cy={dy} r={r + grow0} fill={fill} />)}
      <ellipse cx={0} cy={0} rx={560 + grow0} ry={260 + grow0} fill={fill} />
    </g>
  );
  return (
    <>
      <rect x={0} y={0} width={1920} height={1080} fill="#170A2C" />
      <radialGradient id="c02s6-warm" cx="0.18" cy="0.7" r="0.5"><stop offset="0" stopColor="#FFB45A" stopOpacity={0.45} /><stop offset="1" stopColor="#FFB45A" stopOpacity={0} /></radialGradient>
      <rect x={0} y={0} width={1920} height={1080} fill="url(#c02s6-warm)" />
      <Bokeh t={t} n={16} color="#B08AFF" seed={6} />
      <ApronPerson x={MX} y={MY} s={MS} t={t} id="c02s6-man" role="worker" hat="cap" prop="none" pose={t >= T.bought ? 'cheer' : 'think'} />
      {k > 0.01 && (
        <g>
          <defs>
            <filter id="c02s6-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={16} /></filter>
            <radialGradient id="c02s6-fill" cx="0.5" cy="0.4" r="0.7"><stop offset="0" stopColor="#3A1C6E" /><stop offset="1" stopColor="#1C0C3C" /></radialGradient>
          </defs>
          {[[500, 500, 24], [560, 440, 34], [640, 390, 46]].map(([x, y, r], i) => {
            const rr = r * clamp01((t - T.calc - i * 0.06) * 6) * (1 - shrink);
            const cx = lerp(head[0], x, 1 - shrink), cy = lerp(head[1], y, 1 - shrink);
            return <circle key={i} cx={cx} cy={cy} r={rr} fill="#2A1456" stroke="#FCC018" strokeWidth={6} />;
          })}
          <g transform={`translate(${ccx} ${ccy}) scale(${k * 0.88})`}>
            {bubble('#FCC018', 20, 0.55, 'url(#c02s6-glow)')}
            {bubble('#FCC018', 9)}
            {bubble(OUT, 3)}
            {bubble('url(#c02s6-fill)', 0)}
            {/* crucible */}
            <g transform={`translate(${CRU.x} ${CRU.y}) scale(1.7)`}>
              <ellipse cx={0} cy={-10} rx={120} ry={80} fill="#FF8A2A" opacity={0.25 + 0.45 * melt} />
              <path d="M-70 -40 Q-64 30 -46 46 H46 Q64 30 70 -40 Z" fill="#4E4460" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
              <ellipse cx={0} cy={-40} rx={70} ry={16} fill="#2A2232" stroke={OUT} strokeWidth={5} />
              <ellipse cx={0} cy={-39} rx={58} ry={11} fill="#FFB020" opacity={0.3 + 0.7 * melt} />
            </g>
            {t >= T.buyIt - 0.1 && melt < 1 && (
              <g opacity={1 - melt}>
                <Pop t={t} at={T.buyIt - 0.1} x={eggPos[0]} y={eggPos[1]} sfx="pop">
                  <g transform={`scale(1 ${1 - 0.5 * melt})`}>
                    <ellipse cx={0} cy={0} rx={150} ry={190} fill="#FFC928" opacity={0.18} />
                    <Art name="imperial-golden-egg" x={0} y={0} h={320} ar={EGG_AR} />
                  </g>
                </Pop>
              </g>
            )}
            {barP > 0 && (
              <g transform={`translate(${CRU.x + 40} ${CRU.y - 190 - 30 * ease.out(barP)}) scale(${popRef(barP).s})`}>
                <ellipse cx={0} cy={0} rx={220} ry={110} fill="#FFC928" opacity={0.2} />
                {bar(185)}
              </g>
            )}
            {/* green arrow right → left */}
            {arrow > 0 && (
              <g>
                <line x1={-170} y1={-50} x2={lerp(-170, -400, arrow)} y2={-50} stroke={OUT} strokeWidth={34} strokeLinecap="round" />
                <line x1={-170} y1={-50} x2={lerp(-170, -400, arrow)} y2={-50} stroke="#2BD17E" strokeWidth={20} strokeLinecap="round" />
                {arrow > 0.9 && <path d="M-450 -50 L-386 -100 L-386 0 Z" fill="#2BD17E" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />}
              </g>
            )}
          </g>
        </g>
      )}
      <NPill text="ربح يمكن 500 $" x={CL.x - 330} y={CL.y + 170} size={64} kind="green" id="c02s6-p500" p={pio(t, T.p500, T.bought - 0.05)} />
      <MarkPill t={t} at={T.bought + 0.15} text="اشتراها" x={1180} y={420} mark="check" size={72} id="c02s6-ok" />
    </>
  );
};

// ─── S7 · 66.32 · «بس قبل لا يحطها في النار، دخل يدور عنها في النت» — the shop at night ─────────────────────────────────
const F7 = {x: 1380, y: 990, s: 1.05};
const RIM7 = F7.y - 360 * F7.s;
export const S7: React.FC<{t: number}> = ({t}) => {
  const fx = moveTo(t, T.fire, 1080, 900, 4.2), z = 1.12;
  const lower = ease.inOut(pp(t, T.lower, 0.7));
  const lift = ease.inOut(pp(t, T.search - 0.05, 0.5));
  const eggBase = RIM7 - 150 + 90 * lower - 90 * lift;
  const flare = Math.sin(Math.PI * pp(t, T.flames - 0.05, 1.0));
  const turned = t >= T.search;
  const rows = [0, 1, 2];
  const screen = (
    <g>
      <rect x={0} y={0} width={1000} height={625} fill="#10142E" />
      <rect x={60} y={50} width={880} height={90} rx={45} fill="#1E2A5A" stroke="#57D9FA" strokeWidth={4} />
      {rows.map((i) => {
        const a = T.found + i * 0.15;
        if (t < a) return null;
        const o = clamp01((t - a) / 0.12) * (0.75 + 0.25 * Math.sin((t - a) * 40) * (1 - clamp01((t - a) / 0.3)));
        return (
          <g key={i} opacity={o}>
            <rect x={60} y={190 + i * 140} width={880} height={110} rx={16} fill="#1A2048" stroke="#3A4C8A" strokeWidth={4} />
            <rect x={720} y={208 + i * 140} width={190} height={74} rx={10} fill={i === 0 ? '#E9B23A' : '#4A4E6A'} />
            <rect x={110} y={214 + i * 140} width={560} height={22} rx={11} fill="#C9D4FF" />
            <rect x={260} y={252 + i * 140} width={410} height={18} rx={9} fill="#6A78B0" />
          </g>
        );
      })}
    </g>
  );
  rows.forEach((i) => cueSfx('tick', `c02s7-row${i}`, t >= T.found + i * 0.15 && t < T.found + i * 0.15 + 0.2, 500, {at: T.found + i * 0.15, hit: 0.05, gain: 0.7}));
  return (
    <>
      <g transform={camT(fx, 600, z)}>
        <Plate t={t} name="scrap-gold-shop" id="c02s7-plate" />
        <rect x={0} y={0} width={1920} height={1080} fill="#0B0620" opacity={0.5} />
        <Laptop t={t} at={T.fire - 1} x={430} y={512} w={540} screen={screen} id="c02s7-lap" />
        <Furnace t={t} x={F7.x} y={F7.y} s={F7.s} heat={0.85} flare={flare} id="c02s7-fur" />
        <Tongs gx={1960} gy={eggBase - 300} ex={F7.x} ey={eggBase - 125} w={66} />
        <Egg x={F7.x} base={eggBase} h={240} glow="#FF9A2A" />
        <ApronPerson x={860} y={1010} s={1.28} t={t} id="c02s7-man" role="worker" hat="cap" prop="none" pose={turned ? 'think' : 'idle'} flip={turned} />
      </g>
      <PlateFx t={t} kind="embers" density={0.8} />
      <SearchBox t={t} at={T.net - 0.15} x={960} y={150} w={980} text="بيضة ذهب ساعة" id="c02s7-search" />
    </>
  );
};

// ─── S8 · 70.48 · «وطلع له مقال عن بيضة ضايعة لعائلة قياصرة روسيا» — the article ────────────────────────────────────
const Crown: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 30 L-70 -30 L-35 0 L0 -50 L35 0 L70 -30 L60 30 Z" fill="#FCC018" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-62} y={26} width={124} height={22} rx={6} fill="#E9A90C" stroke={OUT} strokeWidth={6} />
    {[-35, 0, 35].map((cx) => <circle key={cx} cx={cx} cy={37} r={6} fill="#E23A4E" />)}
    <circle cx={0} cy={-54} r={9} fill="#FFF1B8" stroke={OUT} strokeWidth={4} />
  </g>
);
const Article: React.FC<{t: number; scroll: number}> = ({t, scroll}) => (
  <g>
    <rect x={0} y={0} width={1000} height={625} fill="#0E1230" />
    <g transform={`translate(0 ${scroll})`}>
      <rect x={30} y={24} width={940} height={620} rx={18} fill="#161B40" stroke="#2E3A78" strokeWidth={4} />
      {/* the old photo (right) */}
      <rect x={560} y={70} width={380} height={470} rx={8} fill="#C9CCD6" stroke={OUT} strokeWidth={6} />
      <rect x={580} y={90} width={340} height={400} fill="#3A4256" />
      <Egg x={750} base={470} h={360} filter={PHOTO} />
      {Array.from({length: 22}, (_, i) => <line key={i} x1={580} x2={920} y1={95 + i * 18 + ((t * 40) % 18)} y2={95 + i * 18 + ((t * 40) % 18)} stroke="#FFFFFF" strokeWidth={1.5} opacity={0.06} />)}
      <rect x={600} y={504} width={300} height={18} rx={9} fill="#8A90A8" />
      {/* grey text bars (left) */}
      {[300, 350, 400, 450, 500].map((y, i) => <rect key={y} x={70 + (i % 2) * 40} y={y} width={440 - (i % 2) * 40} height={20} rx={10} fill="#4A5280" />)}
    </g>
  </g>
);
export const S8: React.FC<{t: number}> = ({t}) => {
  const scroll = 260 * (1 - ease.out(pp(t, T.article - 0.05, 0.6)));
  cueSfx('swish', 'c02s8-scroll', t >= T.article - 0.05 && t < T.article + 0.25, 960, {at: T.article - 0.05, hit: 0.2, gain: 0.7});
  return (
    <>
      <NightSky t={t} id="c02s8-sky" />
      <Laptop t={t} at={T.article - 2} x={960} y={1130} w={1560} screen={<Article t={t} scroll={scroll} />} id="c02s8-lap" />
      <NPill text="بيضة ضايعة" x={640} y={330} size={64} kind="red" id="c02s8-lost" p={pp(t, T.lost)} />
      <Pop t={t} at={T.tsars - 0.05} x={420} y={470} sfx="pop"><Crown x={0} y={0} s={0.9} /></Pop>
      <NPill text="قياصرة روسيا" x={680} y={480} size={56} kind="white" id="c02s8-tsar" p={pp(t, T.tsars + 0.05)} />
    </>
  );
};

// ─── S9 · 73.54 · ★ «ونفس الصورة… نفس البيضة» — the photo locks onto the real egg ──────────────────────────────────────
const L9 = {x: 480, base: 760, h: 420};
const R9 = {x: 1440, base: 760, h: 420};
export const S9: React.FC<{t: number}> = ({t}) => {
  const pay = t >= T.payoff;
  const split = 1 - ease.inOut(pp(t, T.payoff, 0.45));
  const push = moveTo(t, T.same, 1, 1.05, 1.8);
  // the outline lifts off the photo and glides onto the real egg
  const [ox, oy] = move(t, T.photo - 0.1, [R9.x, R9.base], [L9.x, L9.base], 0.68);
  const lifting = t >= T.photo - 0.1;
  const locks = [T.same2 + 0.12, T.same2 + 0.27, T.same2 + 0.42];
  locks.forEach((a, i) => cueSfx('ding', `c02s9-lock${i}`, t >= a && t < a + 0.2, L9.x, {at: a, hit: 0.02, gain: 0.8}));
  cueSfx('whoosh', 'c02s9-glide', t >= T.photo - 0.1 && t < T.photo + 0.2, 960, {at: T.photo - 0.1, hit: 0.35, gain: 0.7});
  // the payoff: the egg rises out of the tongs to the centre
  const [ex, eb] = move(t, T.payoff, [L9.x, L9.base], [960, 820], 0.48);
  const eh = moveTo(t, T.payoff, L9.h, 470, 0.48);
  const W = 960 * split;
  const w = L9.h * EGG_AR;
  const lockFx = (i: number) => {
    const e = t - locks[i];
    return e < 0 ? 0 : e < 0.12 ? 1 : 0.55;
  };
  return (
    <>
      <g transform={`translate(960 540) scale(${push}) translate(-960 -540)`}>
        {/* warm side (left, becomes the whole frame) */}
        <rect x={-100} y={-100} width={2120} height={1280} fill="#2A0E14" />
        <radialGradient id="c02s9-fire" cx="0.25" cy="0.95" r="0.7"><stop offset="0" stopColor="#FF8A2A" stopOpacity={0.7} /><stop offset="1" stopColor="#FF8A2A" stopOpacity={0} /></radialGradient>
        <rect x={-100} y={-100} width={2120} height={1280} fill="url(#c02s9-fire)" />
        {pay && <Rays t={t} id="c02s9-rays" tone="gold" x={960} y={560} />}
        {split > 0.02 && <g opacity={split}><Furnace t={t} x={L9.x} y={1260} s={1.05} heat={0.9} flare={0.25} id="c02s9-fur" /></g>}
        {!pay && <Tongs gx={-60} gy={180} ex={L9.x} ey={L9.base - L9.h * 0.62} w={w * 0.52} />}
        <Egg x={ex} base={eb} h={eh} glow={pay ? '#FFC928' : '#FF9A2A'} />
        {pay && <Sparkle x={ex + 90} y={eb - eh * 0.8} r={30 + 10 * Math.sin(t * 5)} o={1} color="#FFF8D0" />}
        {/* cold side (right): the laptop photo panel, slides away on the payoff */}
        {split > 0.01 && (
          <g transform={`translate(${960 * (1 - split)} 0)`}>
            <rect x={960} y={-100} width={1160} height={1280} fill="#121A30" />
            <rect x={1150} y={150} width={580} height={720} rx={10} fill="#C9CCD6" stroke={OUT} strokeWidth={8} />
            <rect x={1174} y={174} width={532} height={640} fill="#3A4256" />
            <Egg x={R9.x} base={R9.base} h={R9.h} filter={PHOTO} />
            {Array.from({length: 30}, (_, i) => <line key={i} x1={1174} x2={1706} y1={180 + i * 21 + ((t * 60) % 21)} y2={180 + i * 21 + ((t * 60) % 21)} stroke="#FFFFFF" strokeWidth={2} opacity={0.07} />)}
            <rect x={W - 960 + 954} y={-100} width={12} height={1280} fill="#FCC018" />
            <rect x={W - 960 + 940} y={-100} width={40} height={1280} fill="#FCC018" opacity={0.25} />
          </g>
        )}
        {/* the cyan line drawing of the photo's egg */}
        {lifting && !pay && (
          <g>
            <defs>
              <filter id="c02s9-line" x="-20%" y="-20%" width="140%" height="140%">
                <feMorphology in="SourceAlpha" operator="dilate" radius={6} result="d" />
                <feComposite in="d" in2="SourceAlpha" operator="out" result="ring" />
                <feFlood floodColor="#7FF0FF" />
                <feComposite in2="ring" operator="in" result="c" />
                <feGaussianBlur in="c" stdDeviation={7} result="b" />
                <feMerge><feMergeNode in="b" /><feMergeNode in="c" /><feMergeNode in="c" /></feMerge>
              </filter>
            </defs>
            <g filter="url(#c02s9-line)" opacity={pp(t, T.photo - 0.1, 0.15)}>
              <image href={staticFile(EL('imperial-golden-egg'))} x={ox - w / 2} y={oy - L9.h} width={w} height={L9.h} />
            </g>
            {/* lock flashes: legs · band · lid */}
            {lockFx(0) > 0 && [[-0.36, -0.06], [0.33, -0.06]].map(([dx, dy], i) => <circle key={i} cx={L9.x + w * dx} cy={L9.base + L9.h * dy} r={26} fill="none" stroke="#FFFFFF" strokeWidth={8 * lockFx(0)} opacity={lockFx(0)} />)}
            {lockFx(1) > 0 && <ellipse cx={L9.x} cy={L9.base - L9.h * 0.45} rx={w * 0.47} ry={L9.h * 0.05} fill="none" stroke="#FFFFFF" strokeWidth={9 * lockFx(1)} opacity={lockFx(1)} />}
            {lockFx(2) > 0 && <path d={`M${L9.x - w * 0.42} ${L9.base - L9.h * 0.57} Q${L9.x - w * 0.6} ${L9.base - L9.h * 0.95} ${L9.x - w * 0.05} ${L9.base - L9.h * 0.98}`} fill="none" stroke="#FFFFFF" strokeWidth={9 * lockFx(2)} opacity={lockFx(2)} strokeLinecap="round" />}
          </g>
        )}
      </g>
      <PlateFx t={t} kind="embers" density={0.7} />
      <RevealRing t={t} at={T.payoff} x={960} y={560} r={330} tail />
      <WordPop t={t} id="c02s9-same" y={150} size={130} right={960 + (textWidth('نفس', 130) + textWidth('البيضة', 130) + 40) / 2}
        words={[{w: 'نفس', at: T.same2 - 0.05}, {w: 'البيضة', at: T.payoff, tone: 'gold'}]} />
      <Flash t={t} at={T.payoff} strength={0.55} />
    </>
  );
};

// ─── S11 · 78.08 · «اللي صنعها الفنان فابيرجي وكانت هدية» — the jeweller's workshop ────────────────────────────────────
const E11 = {x: 880, base: 772, h: 230};
export const S11: React.FC<{t: number}> = ({t}) => {
  const bow = t >= T.gift - 0.05;
  return (
    <>
      <RoomWorld t={t} id="c02s11-room" winX={260} winY={110} />
      <rect x={0} y={0} width={1920} height={1080} fill="#B8860B" opacity={0.16} />
      {/* desk lamp light */}
      <radialGradient id="c02s11-lamp" cx="0.45" cy="0.6" r="0.4"><stop offset="0" stopColor="#FFE3A8" stopOpacity={0.5} /><stop offset="1" stopColor="#FFE3A8" stopOpacity={0} /></radialGradient>
      <rect x={0} y={0} width={1920} height={1080} fill="url(#c02s11-lamp)" />
      <ApronPerson x={1230} y={1010} s={1.4} t={t} id="c02s11-fab" role="man" hat="beret" hatColor="#2A2A3A" body="#3A4E8A" apron="#2F5A3A" prop="brush" pose="point" flip />
      {/* workbench in front */}
      <rect x={560} y={772} width={1000} height={34} rx={8} fill="#8A5A34" stroke={OUT} strokeWidth={8} />
      <rect x={590} y={806} width={940} height={290} fill="#5E3A22" stroke={OUT} strokeWidth={8} />
      <rect x={640} y={840} width={380} height={80} rx={8} fill="#6E4628" stroke={OUT} strokeWidth={5} />
      <rect x={1100} y={840} width={380} height={80} rx={8} fill="#6E4628" stroke={OUT} strokeWidth={5} />
      <Art name="reed-pen-inkwell" x={1420} y={740} h={70} ar={1.321} />
      <Egg x={E11.x} base={E11.base} h={E11.h} glow="#FFC928" />
      {/* polishing sparkles fly off */}
      {t >= T.made - 0.1 && Array.from({length: 6}, (_, i) => {
        const per = 0.8, ph = (((t - T.made + 0.1) + i * per / 6) % per) / per;
        const a = -0.4 - rand(i) * 1.6;
        return <Sparkle key={i} x={E11.x + 60 + Math.cos(a) * ph * 160} y={E11.base - 150 + Math.sin(a) * ph * 160} r={16 * (1 - ph)} o={1 - ph} color="#FFF1B8" />;
      })}
      {(() => { cueSfx('sparkle', 'c02s11-polish', t >= T.made - 0.1 && t < T.made + 0.2, E11.x, {at: T.made - 0.1, hit: 0.1}); return null; })()}
      {bow && (
        <Pop t={t} at={T.gift - 0.05} x={E11.x} y={E11.base - E11.h * 0.5} sfx="pop">
          <path d="M0 0 C-60 -50 -90 10 -40 30 Z M0 0 C60 -50 90 10 40 30 Z" fill="#E23A4E" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
          <path d="M-8 6 L-30 70 L-12 60 L0 78 Z M8 6 L30 70 L12 60 L0 78 Z" fill="#C8283A" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
          <circle r={14} fill="#FF5A6A" stroke={OUT} strokeWidth={5} />
        </Pop>
      )}
      <NPill text="فابرجيه" x={1230} y={380} size={56} kind="white" id="c02s11-name" p={pp(t, T.fabName)} />
    </>
  );
};

// ─── S12 · 81.26 · «من قيصر روسيا أليكزاندر الثالث لزوجته سنة 1887» — the palace room ──────────────────────────────────
export const S12: React.FC<{t: number}> = ({t}) => {
  const tx = moveTo(t, T.tsarIn - 0.15, 2160, 1280, 1.1, ease.out);
  const walking = t > T.tsarIn - 0.15 && t < T.tsarIn + 0.9;
  const S = 1.3;
  const handed = t >= T.wife;
  const [egx, egy] = handed ? move(t, T.wife, [tx - 150, 1000 - 230 * S], [700, 1000 - 1.25 * 150 - 40], 0.55) : [tx - 150, 1000 - 230 * S];
  const hop = handed ? -120 * Math.sin(Math.PI * pp(t, T.wife, 0.55)) : 0;
  cueSfx('whoosh', 'c02s12-hand', t >= T.wife && t < T.wife + 0.25, 900, {at: T.wife, hit: 0.3, gain: 0.6});
  return (
    <>
      <RoomWorld t={t} id="c02s12-room" winX={860} winY={80} />
      <rect x={0} y={0} width={1920} height={1080} fill="#C89B3C" opacity={0.22} />
      {/* gold wallpaper damask dots */}
      {Array.from({length: 7}, (_, r) => Array.from({length: 12}, (_, c) => (
        <path key={`${r}-${c}`} d="M0 -14 L10 0 L0 14 L-10 0 Z" transform={`translate(${80 + c * 160 + (r % 2) * 80} ${80 + r * 95})`} fill="#FCC018" opacity={0.18} />
      )))}
      {/* curtains */}
      {[0, 1].map((i) => <path key={i} d={i ? 'M1920 0 H1720 Q1760 400 1700 760 H1920 Z' : 'M0 0 H200 Q160 400 220 760 H0 Z'} fill="#7A1E2A" stroke={OUT} strokeWidth={8} />)}
      <StoryPerson x={600} y={1000} s={1.25} t={t} id="c02s12-queen" role="queen" pose={handed ? 'hold' : 'idle'} />
      <TsarPerson x={tx} y={1000} s={S} t={t} id="c02s12-tsar" pose={walking ? 'walk' : handed ? 'point' : 'idle'} flip />
      <Egg x={egx} base={egy + hop + 60} h={130} glow="#FFC928" />
      <Burst t={t} at={T.wife + 0.55} x={700} y={1000 - 1.25 * 150 - 60} n={9} d={150} />
      {(() => { cueSfx('sparkle', 'c02s12-burst', t >= T.wife + 0.55 && t < T.wife + 0.8, 700, {at: T.wife + 0.55, hit: 0.1}); return null; })()}
      <NPill text="قيصر روسيا ألكسندر الثالث" x={1120} y={330} size={50} kind="white" id="c02s12-name" p={pio(t, T.alex, T.y1887 - 0.3)} />
      <YearBadge t={t} at={T.y1887} year={1887} from={1900} x={1560} y={230} label="سنة" id="c02s12-yr" size={110} />
    </>
  );
};

// ─── S13 · 85.64 · «والخبراء أكدوا إنها أصلية» — the lab ─────────────────────────────────────────────────────────────
export const S13: React.FC<{t: number}> = ({t}) => {
  const mx = moveTo(t, T.lab + 0.3, 1320, 1080, 1.0);
  const nod = t >= T.sure && t < T.sure + 0.8;
  return (
    <>
      <LabWorld t={t} id="c02s13-lab" />
      <StoryPerson x={560} y={1010} s={1.25} t={t} id="c02s13-old" role="oldMan" glasses prop="none" rim="#57D9FA" pose={nod ? 'talk' : 'idle'} />
      <StoryPerson x={1460} y={1010} s={1.25} t={t} id="c02s13-sci" role="scientist" prop="none" rim="#57D9FA" pose={nod ? 'talk' : 'think'} flip />
      {/* the stand */}
      <path d="M900 930 H1100 L1060 860 H940 Z" fill="#3A3E5A" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      <Egg x={1000} base={862} h={300} glow="#FFC928" />
      <Magnifier t={t} at={T.lab + 0.2} x={mx} y={700} r={140} angle={40} id="c02s13-mag">
        <Art name="imperial-golden-egg" x={(1000 - mx) * 2.2} y={(712 - 700) * 2.2} h={660} ar={EGG_AR} />
      </Magnifier>
      <MarkPill t={t} at={T.real} text="أصلية" x={1480} y={200} mark="check" size={64} id="c02s13-real" />
    </>
  );
};

// ─── S15 · 90.90 · «يعني الرجال كان بيصهر 33 مليون… عشان يربح 500» — the absurd scale ──────────────────────────────────
export const S15: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="c02s15-sky" />
    <radialGradient id="c02s15-glow" cx="0.6" cy="1.05" r="0.6"><stop offset="0" stopColor="#FF7A1A" stopOpacity={0.55} /><stop offset="1" stopColor="#FF7A1A" stopOpacity={0} /></radialGradient>
    <rect x={0} y={0} width={1920} height={1080} fill="url(#c02s15-glow)" />
    <Furnace t={t} x={1730} y={1050} s={0.5} heat={0.9} flare={0.1} id="c02s15-fur" />
    <NightScale t={t} x={1180} y={960} s={0.82} id="c02s15-scale" at={T.scale}
      right={[{src: EL('imperial-golden-egg'), ar: EGG_AR, h: 200, at: T.drop}]}
      left={[{draw: (h: number) => bar(h), ar: 2.2, h: 55, at: T.win}]}
      tilts={[{at: T.drop + 0.35, angle: 16}, {at: T.win + 0.35, angle: 15}]}
      />
    <NPill text="33 مليون $" x={1560} y={360} size={60} kind="gold" id="c02s15-m33" p={pp(t, T.m33)} />
    <NPill text="500 $" x={830} y={330} size={56} kind="grey" id="c02s15-500" p={pp(t, T.p500b)} />
    <PlateFx t={t} kind="embers" density={0.9} />
  </>
);

// ─── S16 · 94.80 · «والطريف إنه انرعب من فكرة إن الناس تعرف إنه صار غني» — the doorway, the crowd, the flashes ───────────
export const S16: React.FC<{t: number}> = ({t}) => {
  const jolt = t >= T.scared ? Math.exp(-(t - T.scared) * 5) * Math.sin((t - T.scared) * 40) * 10 : 0;
  const back = ease.out(pp(t, T.scared, 0.4));
  const crowd = ease.out(pp(t, T.people - 0.1, 0.5));
  const flashes = [T.people + 0.05, T.people + 0.3, T.people + 0.55, T.people + 0.85];
  flashes.forEach((a, i) => cueSfx('shutter', `c02s16-fl${i}`, t >= a && t < a + 0.2, i % 2 ? 1500 : 500, {at: a, hit: 0.02, gain: 0.8}));
  cueSfx('thump', 'c02s16-jolt', t >= T.scared && t < T.scared + 0.2, 960, {at: T.scared, hit: 0.03, gain: 0.8});
  // [x, feet y, s, flip] — the crowd at both sides, phones up at him
  const ppl: [number, number, number, boolean][] = [[170, 1060, 1.0, false], [420, 1120, 1.1, false], [1500, 1120, 1.1, true], [1750, 1060, 1.0, true]];
  const phone = (i: number): [number, number] => {
    const [x, y, s, f] = ppl[i];
    return [x + (f ? -1 : 1) * 220 * s, y - 220 * s];
  };
  return (
    <>
      <radialGradient id="c02s16-bg" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stopColor="#3A2070" /><stop offset="1" stopColor="#170A30" /></radialGradient>
      <rect x={0} y={0} width={1920} height={1080} fill="url(#c02s16-bg)" />
      <Bokeh t={t} n={18} color="#B08AFF" seed={16} />
      {/* the shop doorway (warm light behind him) */}
      <rect x={680} y={170} width={560} height={860} rx={12} fill="#2A1630" stroke={OUT} strokeWidth={12} />
      <rect x={710} y={200} width={500} height={830} fill="#FFB45A" opacity={0.7} />
      <radialGradient id="c02s16-door" cx="0.5" cy="0.55" r="0.6"><stop offset="0" stopColor="#FFF0C0" stopOpacity={0.9} /><stop offset="1" stopColor="#FFD27A" stopOpacity={0} /></radialGradient>
      <rect x={710} y={200} width={500} height={830} fill="url(#c02s16-door)" />
      <rect x={0} y={1030} width={1920} height={60} fill="#0C0618" />
      {t >= T.rich - 0.05 && (
        <g opacity={pp(t, T.rich - 0.05, 0.25)}><MoneyPile t={t} x={1240} y={1035} s={0.8} grow={ease.out(pp(t, T.rich - 0.05, 0.5))} id="c02s16-money" /></g>
      )}
      {t >= T.rich - 0.05 && <RevealRing t={t} at={T.rich - 0.05} x={1240} y={880} r={200} boom={false} />}
      <g style={{filter: 'drop-shadow(0 0 16px #FFC928)'}}>
        <ApronPerson x={960 + 30 * back + jolt} y={1035} s={1.55 - 0.08 * back} t={t} id="c02s16-man" role="worker" hat="cap" prop="none" pose={t >= T.scared ? 'shock' : 'idle'} />
      </g>
      {/* the faceless crowd with phones */}
      {crowd > 0 && ppl.map(([x, y, s, f], i) => (
        <g key={i} opacity={crowd} transform={`translate(0 ${60 * (1 - crowd)})`}>
          <StoryPerson x={x} y={y} s={s} t={t} id={`c02s16-p${i}`} body="#4A4478" rim="#D8DCF5" prop="phone" pose="point" flip={f} />
          <circle cx={phone(i)[0]} cy={phone(i)[1]} r={46} fill="#9FE8FF" opacity={0.25 + 0.1 * Math.sin(t * 6 + i)} />
        </g>
      ))}
      {flashes.map((a, i) => {
        const e = t - a;
        if (e < 0 || e > 0.4) return null;
        const [x, y] = phone([1, 2, 0, 3][i]);
        const k = 1 - e / 0.4;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={80 + 220 * (1 - k)} fill="#FFFFFF" opacity={0.7 * k} />
            <Sparkle x={x} y={y} r={150 * k} o={k} color="#FFFFFF" />
            <rect x={0} y={0} width={1920} height={1080} fill="#FFFFFF" opacity={0.12 * k} />
          </g>
        );
      })}
      <NPill text="صار غني" x={960} y={120} size={64} kind="green" id="c02s16-rich" p={pp(t, T.rich)} />
    </>
  );
};

// ─── S17 · 98.36 · «لدرجة إنه للحين رافض يكشف اسمه» — cap down, the name stays a «؟» ─────────────────────────────────
export const S17: React.FC<{t: number}> = ({t}) => {
  const S = 2.4, X = 960, Y = 1290;
  const b = castBob(t, 'c02s17-man', 'idle') * S;
  const hy = Y - 330 * S + b;
  const pull = ease.inOut(pp(t, T.hide + 0.1, 0.6));
  const frame = t >= T.refuse - 0.1 ? move(t, T.refuse - 0.1, [X, -120], [X, 150], 0.4, ease.out)[1] : -999;
  const q = t >= T.name ? pressIn((t - T.name) / 0.165) : {s: 0, o: 0};
  cueSfx('swoosh', 'c02s17-frame', t >= T.refuse - 0.1 && t < T.refuse + 0.2, X, {at: T.refuse - 0.1, hit: 0.3, gain: 0.7});
  return (
    <>
      <rect x={0} y={0} width={1920} height={1080} fill="#120822" />
      <radialGradient id="c02s17-low" cx="0.5" cy="1" r="0.7"><stop offset="0" stopColor="#FFA040" stopOpacity={0.45} /><stop offset="1" stopColor="#FFA040" stopOpacity={0} /></radialGradient>
      <rect x={0} y={0} width={1920} height={1080} fill="url(#c02s17-low)" />
      <Bokeh t={t} n={14} color="#FFC97A" seed={9} />
      <ApronPerson x={X} y={Y} s={S} t={t} id="c02s17-man" role="worker" hat="cap" prop="none" pose="idle" />
      {/* collar up */}
      {[-1, 1].map((sd) => (
        <path key={sd} d={`M${X + sd * 30 * S} ${hy + 72 * S} L${X + sd * 92 * S} ${hy + 90 * S - 50 * pull * S} L${X + sd * 70 * S} ${hy + 120 * S} Z`} fill="#4A5E8A" stroke={OUT} strokeWidth={8} strokeLinejoin="round" opacity={0.3 + 0.7 * pull} />
      ))}
      {/* cap pulled down: a brim shadow sliding over the face */}
      <path d={`M${X - 82 * S} ${hy - 40 * S + 34 * pull * S} Q${X} ${hy - 70 * S + 34 * pull * S} ${X + 100 * S} ${hy - 34 * S + 34 * pull * S} L${X + 100 * S} ${hy - 14 * S + 34 * pull * S} Q${X} ${hy - 46 * S + 34 * pull * S} ${X - 82 * S} ${hy - 20 * S + 34 * pull * S} Z`}
        fill="#1E2A4A" stroke={OUT} strokeWidth={8} opacity={pull} />
      {/* the empty name pill frame */}
      {frame > -999 && (
        <g>
          <rect x={X - 280} y={frame - 66} width={560} height={132} rx={66} fill="#FFFFFF" opacity={0.08} />
          <rect x={X - 280} y={frame - 66} width={560} height={132} rx={66} fill="none" stroke="#FFFFFF" strokeWidth={9} strokeDasharray="34 18" />
          {q.o > 0 && <g transform={`translate(${X} ${frame}) scale(${q.s}) translate(${-X} ${-frame})`} opacity={q.o}><GlowText text="؟" x={X} y={frame + 4} size={120} tone="gold" id="c02s17-q" /></g>}
        </g>
      )}
      {(() => { cueSfx('stamp', 'c02s17-stamp', t >= T.name && t < T.name + 0.2, X, {at: T.name, hit: 0.03}); return null; })()}
    </>
  );
};

// ─── the 50 eggs (S18 + S19) ─────────────────────────────────────────────────────────────────────────────────────────
const G = {x: 1150, y: 560, cols: 10, rows: 5, cw: 128, ch: 128};
const GREY = [3, 7, 12, 16, 21, 24, 28, 33, 37, 41, 44, 48];
const BLACK7 = [3, 12, 21, 28, 33, 41, 48];
const EggGrid: React.FC<{t: number; at: number; grey?: number; black?: number; restore?: number}> = ({t, at, grey = 0, black = 0, restore = 0}) => (
  <g>
    {Array.from({length: G.rows * G.cols}, (_, i) => {
      const r = Math.floor(i / G.cols), c = i % G.cols;
      const x = G.x + (G.cols / 2 - 0.5 - c) * G.cw; // right → left
      const y = G.y + (r - (G.rows - 1) / 2) * G.ch + Math.sin(t * 2 + i * 0.4) * 3;
      const a = at + (c / (G.cols - 1)) * 0.9 + r * 0.06;
      if (t < a) return null;
      const q = popRef(pp(t, a));
      const isGrey = GREY.includes(i), isBlack = BLACK7.includes(i);
      const gk = isGrey ? grey * (isBlack ? 1 : 1 - restore) : 0;
      const bk = isBlack ? black : 0;
      const shake = isGrey && grey > 0 && grey < 1 ? Math.sin(t * 60 + i) * 5 : 0;
      const filter = bk > 0.5 ? BLACK : gk > 0 ? `grayscale(${gk}) brightness(${1 - 0.45 * gk})` : undefined;
      return (
        <g key={i} transform={`translate(${x + shake} ${y}) scale(${q.s})`} opacity={q.o}>
          <Art name="imperial-golden-egg" x={0} y={0} h={110} ar={EGG_AR} filter={filter} />
          {bk > 0.5 && <GlowText text="؟" x={0} y={8} size={60} tone="gold" id={`c02-q${i}`} />}
        </g>
      );
    })}
  </g>
);

// ─── S18 · 100.96 · «وفابيرجي ما سوى للقياصرة إلا 50 بيضة بس» ──────────────────────────────────────────────────────────
export const S18: React.FC<{t: number}> = ({t}) => {
  cueSfx('boom', 'c02s18-grid', t >= T.made50 && t < T.made50 + 0.3, G.x, {at: T.made50, hit: 0.1});
  return (
    <>
      <NightSky t={t} id="c02s18-sky" />
      <GridFloor id="c02s18-floor" t={t} />
      <Pop t={t} at={T.fab2 - 0.4} x={0} y={0}>
        <ApronPerson x={300} y={900} s={0.95} t={t} id="c02s18-fab" role="man" hat="beret" hatColor="#2A2A3A" body="#3A4E8A" apron="#2F5A3A" prop="brush" pose={t >= T.made50 ? 'point' : 'idle'} />
      </Pop>
      <NPill text="فابرجيه" x={300} y={420} size={52} kind="white" id="c02s18-name" p={pp(t, T.fab2)} />
      <EggGrid t={t} at={T.made50} />
      <NPill text="50 بيضة بس" x={G.x} y={150} size={60} kind="gold" id="c02s18-50" p={pp(t, T.n50)} />
    </>
  );
};

// ─── S19 · 104.32 · «بعد الثورة الروسية بعضها ضاع، وللحين في 7 بيضات محد يعرف وينها» ──────────────────────────────────
export const S19: React.FC<{t: number}> = ({t}) => {
  const war = ease.inOut(pp(t, T.rev, 0.6));
  const grey = ease.out(pp(t, T.gone - 0.05, 0.5));
  const black = pp(t, T.n7 - 0.05, 0.2);
  const restore = ease.out(pp(t, T.n7 - 0.05, 0.4));
  const z = moveTo(t, T.n7 - 0.1, 1, 1.12, 0.8);
  cueSfx('fall', 'c02s19-grey', t >= T.gone - 0.05 && t < T.gone + 0.2, G.x, {at: T.gone - 0.05, hit: 0.2, gain: 0.8});
  return (
    <>
      <NightSky t={t} id="c02s19-sky" />
      <GridFloor id="c02s19-floor" t={t} />
      {war > 0 && <g opacity={war}><WarWorld t={t} id="c02s19-war" /></g>}
      <g transform={`translate(${G.x} ${G.y + 20}) scale(${z}) translate(${-G.x} ${-G.y - 20})`}>
        <EggGrid t={t} at={T.made50 - 10} grey={grey} black={black} restore={restore} />
      </g>
      <NPill text="الثورة الروسية" x={G.x} y={150} size={60} kind="red" id="c02s19-rev" p={pio(t, T.revWord, T.n7 - 0.3)} />
      <NPill text="7 بيضات" x={G.x + 250} y={110} size={60} kind="gold" id="c02s19-7" p={pp(t, T.n7pill)} />
      <NPill text="محد يعرف وينها" x={G.x - 220} y={110} size={52} kind="white" id="c02s19-nobody" p={pp(t, T.nobody)} />
    </>
  );
};

// ─── S20 · 109.20 · «يعني ممكن وحدة منها الحين محطوطة زينة في بيت أحد… ومحد منتبه» — the living room ─────────────────
const SHELF = {x: 1300, y: 470};
export const S20: React.FC<{t: number}> = ({t}) => {
  const [ex, ey] = t < T.one - 0.4 ? [-200, -200] : move(t, T.one - 0.4, [-150, 120], [SHELF.x, SHELF.y], 0.75);
  const arc = t < T.one - 0.4 ? 0 : -160 * Math.sin(Math.PI * pp(t, T.one - 0.4, 0.75));
  const gold = ease.inOut(pp(t, T.one + 0.4, 0.5));
  const landed = t >= T.one + 0.35;
  cueSfx('whoosh', 'c02s20-fly', t >= T.one - 0.4 && t < T.one - 0.1, 700, {at: T.one - 0.4, hit: 0.4, gain: 0.7});
  cueSfx('thump', 'c02s20-land', t >= T.one + 0.35 && t < T.one + 0.55, SHELF.x, {at: T.one + 0.35, hit: 0.02, gain: 0.6});
  // the camera pushes in on the shelf until the egg fills ≥ 35 % of the frame (egg lands at screen ≈ (1200, 500))
  const cz = moveTo(t, T.home, 1, 1.55, 2.2) * moveTo(t, T.decor - 0.3, 1, 1.4, 1.8);
  const ck = clamp01((cz - 1) / 1.17);
  const camW = `translate(${lerp(960, 1200, ck)} ${lerp(540, 520, ck)}) scale(${cz}) translate(${-lerp(960, SHELF.x, ck)} ${-lerp(540, SHELF.y - 95, ck)})`;
  const tv = 0.6 + 0.4 * Math.abs(Math.sin(t * 7)) * (0.6 + 0.4 * Math.sin(t * 2.3));
  const fam: [number, string, number, 'man' | 'woman' | 'child'][] = [[230, 'c02s20-f1', 1.15, 'man'], [480, 'c02s20-f2', 1.1, 'woman'], [720, 'c02s20-f3', 0.85, 'child']];
  return (
    <>
      <g transform={`${punchT(t, T.out + 0.32, SHELF.x, SHELF.y - 60, 0.32, 0.5)}`}>
        <g transform={camW}>
          <RoomWorld t={t} id="c02s20-room" winX={1560} winY={100} />
          {/* TV glow on the left wall */}
          <rect x={60} y={430} width={300} height={190} rx={12} fill="#0A1030" stroke={OUT} strokeWidth={10} />
          <rect x={76} y={446} width={268} height={158} fill="#57D9FA" opacity={0.35 * tv} />
          <circle cx={220} cy={520} r={260} fill="#57D9FA" opacity={0.08 * tv} />
          {/* the wall shelf: vase, empty frames, a clock */}
          <rect x={SHELF.x - 330} y={SHELF.y} width={660} height={24} rx={6} fill="#8A5A34" stroke={OUT} strokeWidth={7} />
          <path d={`M${SHELF.x - 290} ${SHELF.y} Q${SHELF.x - 330} ${SHELF.y - 70} ${SHELF.x - 280} ${SHELF.y - 120} L${SHELF.x - 240} ${SHELF.y - 120} Q${SHELF.x - 190} ${SHELF.y - 70} ${SHELF.x - 230} ${SHELF.y} Z`} fill="#3B82F6" stroke={OUT} strokeWidth={6} />
          <rect x={SHELF.x - 180} y={SHELF.y - 140} width={110} height={140} rx={6} fill="#F6F2FF" stroke={OUT} strokeWidth={7} />
          <rect x={SHELF.x - 164} y={SHELF.y - 124} width={78} height={108} fill="#C9D4FF" />
          <rect x={SHELF.x + 110} y={SHELF.y - 110} width={90} height={110} rx={6} fill="#F6F2FF" stroke={OUT} strokeWidth={7} />
          <rect x={SHELF.x + 124} y={SHELF.y - 96} width={62} height={82} fill="#FFD9C0" />
          <circle cx={SHELF.x + 270} cy={SHELF.y - 56} r={52} fill="#FFFDF4" stroke={OUT} strokeWidth={8} />
          <line x1={SHELF.x + 270} y1={SHELF.y - 56} x2={SHELF.x + 270} y2={SHELF.y - 92} stroke={OUT} strokeWidth={6} strokeLinecap="round" />
          <line x1={SHELF.x + 270} y1={SHELF.y - 56} x2={SHELF.x + 270 + 26 * Math.sin(t * 0.8)} y2={SHELF.y - 56 - 26 * Math.cos(t * 0.8)} stroke={OUT} strokeWidth={5} strokeLinecap="round" />
          {/* the egg */}
          {t >= T.one - 0.4 && (
            <g>
              {landed && <circle cx={SHELF.x} cy={SHELF.y - 80} r={150} fill="#FFC928" opacity={0.3 * gold} />}
              <Egg x={ex} base={ey + arc} h={190} filter={gold < 1 ? `brightness(${gold})` : undefined} />
              {!landed && <GlowText text="؟" x={ex} y={ey + arc - 70} size={60} tone="gold" id="c02s20-q" />}
            </g>
          )}
          {t >= T.decor - 0.05 && t < T.decor + 1 && <Sparkle x={SHELF.x + 30} y={SHELF.y - 120} r={50 * Math.sin(Math.PI * pp(t, T.decor - 0.05, 0.8))} o={1} color="#FFF8D0" />}
          {t >= T.noone && t < T.noone + 1.2 && <Sparkle x={SHELF.x - 30} y={SHELF.y - 100} r={70 * Math.sin(Math.PI * pp(t, T.noone, 1.0))} o={1} color="#FFFFFF" />}
        </g>
      </g>
      {/* FOREGROUND: the family on the sofa (screen space), faces to the TV off-frame left, TV light flickering on them */}
      <g>
        {fam.map(([x, id, s, role]) => <StoryPerson key={id} x={x} y={role === 'child' ? 945 : 1000} s={s} t={t} id={id} role={role} prop="none" pose="idle" flip />)}
        <path d="M60 900 Q60 850 110 850 H880 Q930 850 930 900 V1100 H60 Z" fill="#6A32B0" stroke={OUT} strokeWidth={10} />
        <rect x={110} y={870} width={30} height={70} rx={12} fill="#FFFFFF" opacity={0.18} />
        <radialGradient id="c02s20-tv" cx="0" cy="0.75" r="0.55"><stop offset="0" stopColor="#57D9FA" stopOpacity={0.8} /><stop offset="1" stopColor="#57D9FA" stopOpacity={0} /></radialGradient>
        <rect x={0} y={0} width={1920} height={1080} fill="url(#c02s20-tv)" opacity={tv} style={{mixBlendMode: 'screen'}} />
      </g>
      <NPill text="ومحد منتبه" x={1200} y={120} size={64} kind="white" id="c02s20-noone" p={pp(t, T.noone)} />
      {(() => { cueSfx('sparkle', 'c02s20-glint', t >= T.noone && t < T.noone + 0.2, SHELF.x, {at: T.noone, hit: 0.15}); return null; })()}
    </>
  );
};
