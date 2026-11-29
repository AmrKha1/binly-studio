// Custom shots for C02 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C02 · 38.10–109.30 · «شيء ما كان في الحسبة» — Heathrow 1983: came for cash, found gold, melted it, the curse.
import React from 'react';
import {clamp01, ease, lerp, popRef, rand} from '../../../kit/anim';
import {GlowText, GridFloor, NightSky, NPill, RevealRing, Sparkle, WordPop, YearBadge, textWidth} from '../../../kit/night';
import {Bokeh, Bubble, CountNumber, HeroObject, Rays, Stamp} from '../../../kit/night-fx';
import {HoloRing, NightCity, Route, ScienceWorld, StoryPerson} from '../../../kit/night-worlds';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {NightMap, nightProj} from '../../../kit/night-maps';
import {Magnifier} from '../../../kit/night-sci';
import {MarkPill, Receipt, WarWorld} from '../../../kit/night-data';
import {Callout, Newspapers, PaperStorm} from '../../../kit/night-story';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {CaseFile, GoldMelt, Robber, goldBarArt, necklaceArt, ringArt, vaultDoorArt} from '../shared';
import {OUT, mixH} from '../shared/util';

const SLUG = 'ar-biggest-heists';
const T = {
  open: 38.1,      // «نبدأ من لندن سنة 1983»
  london: 38.92,   // «لندن»
  year: 39.6,      // «1983»
  six: 41.16,      // «ست رجال»
  men: 41.89,      // «رجال»
  armed: 42.46,    // «مسلحين»
  storm: 43.02,    // «يقتحمون»
  airport: 44.56,  // «مطار هيثرو»
  dream: 46.16,    // «كانوا جايين عشان»
  m3: 47.38,       // «3 مليون جنيه»
  cash: 48.2,      // «كاش»
  vault: 49.58,    // «للخزنة»
  found: 50.12,    // «لقوا»
  notPlan: 51.08,  // «ما كان في الحسبة»
  gold: 52.66,     // «ذهب»
  three: 53.94,    // «ثلاثة»
  ton: 54.48,      // «طن»
  problem: 61.8,   // «مشكلتك»
  how: 62.72,      // «كيف»
  sell: 63.01,     // «تصرّفه»
  bar: 64.13,      // «سبيكة»
  stolen: 65.28,   // «المسروقة»
  nums: 66.34,     // «أرقام»
  sees: 67.64,     // «يشوفها»
  where: 68.64,    // «من وين جت»
  what: 69.59,     // «فوش سووا؟»
  melt: 70.24,     // «ذوّبوه»
  smelt: 71.02,    // «صهروه»
  pour: 71.86,     // «وأعادوا صبّه»
  sold: 72.84,     // «وباعوه»
  normal: 74.08,   // «ذهب عادي»
  saying: 75.66,   // «مقولة مشهورة»
  britain: 76.72,  // «بريطانيا»
  buy: 77.51,      // «اشتريت ذهب»
  after: 79.12,    // «بعد 1983»
  maybe: 81.94,    // «ممكن يكون»
  bit: 82.86,      // «شوي»
  theft: 83.92,    // «هالسرقة»
  wear0: 84.38,    // «يعني ممكن في ناس»
  wear: 86.08,     // «لابسين»
  evidence: 86.52, // «دليل الجريمة»
  unaware: 87.86,  // «ما يدرون»
  odd: 88.38,      // «والأغرب؟»
  bought: 90.34,   // «اشتروا»
  melted: 91.52,   // «انصهر»
  company: 91.96,  // «الشركة»
  same: 92.64,     // «نفسها»
  robbed: 93.38,   // «انسرق منها»
  back: 94.04,     // «رجعت اشترت»
  approx: 95.46,   // «بحوالي»
  m13: 96.06,      // «13»
  paid: 97.84,     // «دفعت»
  twice: 98.66,    // «مرتين»
  luck: 100.84,    // «الحظ»
  people: 102.75,  // «حوالي 20 شخص»
  case: 103.7,     // «علاقة بالقضية»
  killed: 104.7,   // «انقتلوا»
  years: 105.48,   // «على مر السنين»
  press: 107.02,   // «الصحافة»
  curse: 108.28,   // «لعنة السرقة»
  out: 109.1,
};

// ─── local helpers ───────────────────────────────────────────────────────────────────────────────────────────────────
const pp = (t: number, at: number, d = 0.3) => clamp01((t - at) / d);
/** pill progress with a pop-out at `out` */
const pio = (t: number, at: number, out?: number) => pp(t, at) * (out === undefined ? 1 : 1 - clamp01((t - out) / 0.2));
/** the reference pop around a point */
const Pop: React.FC<{t: number; at: number; x: number; y: number; children: React.ReactNode}> = ({t, at, x, y, children}) => {
  if (t < at) return null;
  const q = popRef(pp(t, at));
  return <g transform={`translate(${x} ${y}) scale(${q.s})`} opacity={q.o}>{children}</g>;
};
/** camera on a world: focus (fx, fy), zoom z */
const camT = (fx: number, fy: number, z: number) => `translate(960 540) scale(${z}) translate(${-fx} ${-fy})`;
/** a painted plate held still so overlays stay locked to it (the camera moves the whole group) */
const Plate: React.FC<{t: number; name: string; id: string}> = ({t, name, id}) => (
  <PlateWorld t={t} src={`${SLUG}/bg/${name}.jpg`} id={id} look="natural" from={{x: 0.5, y: 0.5, s: 1}} to={{x: 0.5, y: 0.5, s: 1}} />
);
const bar = (h: number, serial = false, glow = 0) => goldBarArt(serial, glow)(h);
/** a pyramid of plain bars (rows from the bottom), centred on x, base y */
const BarPile: React.FC<{x: number; y: number; h: number; rows: number[]; t?: number; at?: number}> = ({x, y, h, rows, t = 0, at}) => {
  const W = h * 2.2;
  let k = 0;
  return (
    <g>
      {rows.map((n, r) => Array.from({length: n}, (_, i) => {
        const bx = x + (i - (n - 1) / 2) * W * 0.98, by = y - h * 0.5 - r * h * 0.92;
        const a = at === undefined ? undefined : at + (k++) * 0.04;
        if (a !== undefined) return <Pop key={`${r}-${i}`} t={t} at={a} x={bx} y={by}>{bar(h)}</Pop>;
        return <g key={`${r}-${i}`} transform={`translate(${bx} ${by})`}>{bar(h)}</g>;
      }))}
    </g>
  );
};
/** a pound money bag (the kit's MoneyBag carries a $; this story is in pounds) */
const PoundBag: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={80} ry={14} fill="#000" opacity={0.35} />
    <path d="M-74 0 Q-100 -74 -32 -104 L-48 -136 Q0 -116 48 -136 L32 -104 Q100 -74 74 0 Z" fill="#D9C08A" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-36 -104 Q0 -92 36 -104" fill="none" stroke="#8A6A3A" strokeWidth={8} strokeLinecap="round" />
    <path d="M-58 -30 Q-64 -70 -30 -88" fill="none" stroke="#FFF4D8" strokeWidth={9} strokeLinecap="round" opacity={0.6} />
    <text x={4} y={-46} fontSize={70} fontWeight={900} textAnchor="middle" dominantBaseline="central" fill="#1F8A4C">£</text>
  </g>
);
/** a torch beam (warm cone) from (x, y) toward angle a (deg) */
const Beam: React.FC<{x: number; y: number; a: number; len?: number; o?: number}> = ({x, y, a, len = 520, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o} style={{mixBlendMode: 'screen'}}>
    <path d={`M0 -10 L${len} -${len * 0.2} L${len} ${len * 0.2} L0 10 Z`} fill="#FFE7A8" opacity={0.13} />
    <path d={`M0 -5 L${len} -${len * 0.09} L${len} ${len * 0.09} L0 5 Z`} fill="#FFF4D2" opacity={0.14} />
  </g>
);
const Torch: React.FC<{x: number; y: number; a: number}> = ({x, y, a}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <rect x={-26} y={-9} width={42} height={18} rx={5} fill="#3A3A4C" stroke={OUT} strokeWidth={4} />
    <rect x={14} y={-12} width={12} height={24} rx={3} fill="#FFF1B8" stroke={OUT} strokeWidth={4} />
  </g>
);

// ─── S1 · 38.10 · «نبدأ من لندن سنة 1983» — neon Britain, gold pin on London, year badge ───────────────────────────────
const BRITAIN: [[number, number], [number, number]] = [[-8, 49.5], [2.5, 59]];
const MAP = {x: 520, y: 60, w: 880, h: 960};
export const S1: React.FC<{t: number}> = ({t}) => {
  const pj = nightProj(BRITAIN, MAP.w, MAP.h, MAP.x, MAP.y);
  const [lx, ly] = pj(-0.13, 51.5);
  const z = moveTo(t, T.open, 1, 1.12, 3.2);
  const pinY = t < T.london - 0.1 ? -999 : move(t, T.london - 0.1, [lx, ly - 260], [lx, ly], 0.35, ease.in)[1];
  cueSfx('pop', 'c02-pin', t >= T.london && t < T.london + 0.3, lx, {at: T.london - 0.1, hit: 0.3});
  return (
    <>
      <NightSky t={t} id="c02s1-sky" />
      <g transform={camT(lerp(960, lx, (z - 1) * 4), lerp(540, ly, (z - 1) * 4), z)}>
        <NightMap t={t} id="c02s1-map" mode="neon" neon="#57D9FA" region={BRITAIN} x={MAP.x} y={MAP.y} w={MAP.w} h={MAP.h} min={2}
          areas={[{countries: ['Ireland'], fill: '#0A1238', at: T.open + 0.1, outline: '#3A4C8A'}, {countries: ['United Kingdom'], fill: '#0B1A44', at: T.open + 0.1}]} />
        {pinY > -999 && (
          <g transform={`translate(${lx} ${pinY})`}>
            <ellipse cx={0} cy={4} rx={30} ry={9} fill="#000" opacity={0.4} />
            <path d="M0 0 C-14 -30 -44 -52 -44 -86 A44 44 0 0 1 44 -86 C44 -52 14 -30 0 0 Z" fill="#FCC018" stroke={OUT} strokeWidth={7} />
            <circle cx={0} cy={-86} r={16} fill="#7A4A00" />
            <path d="M-26 -104 Q-14 -122 6 -124" fill="none" stroke="#FFF4C2" strokeWidth={7} strokeLinecap="round" />
          </g>
        )}
        <RevealRing t={t} at={T.london + 0.1} x={lx} y={ly - 40} r={110} boom={false} />
        <NPill text="لندن" x={lx - 190} y={ly - 70} size={56} kind="white" id="c02s1-ldn" p={pp(t, T.london)} />
      </g>
      <YearBadge t={t} at={T.year} year={1983} from={1990} x={1540} y={330} label="سنة" id="c02s1-yr" size={120} />
    </>
  );
};

// ─── S2 · 41.16 · «ست رجال مسلحين يقتحمون مستودع جنب مطار هيثرو» — the plate, the gang, the shutter, the plane ────────
const GANG = [130, 300, 470, 640, 810, 980];
const SHUT = {x0: 573, x1: 781, y0: 474, y1: 658};
export const S2: React.FC<{t: number}> = ({t}) => {
  const fx = moveTo(t, T.six, 1080, 840, 5);
  const z = moveTo(t, T.six, 1.15, 1.2, 5);
  const up = ease.in(pp(t, T.storm - 0.05, 0.25)); // the shutter slams up
  const spill = ease.out(pp(t, T.storm, 0.5));
  const [px, py] = move(t, T.airport - 0.25, [2500, 250], [-700, 150], 2.2);
  return (
    <>
      <g transform={camT(fx, 560, z)}>
        <Plate t={t} name="heathrow-warehouse" id="c02s2-plate" />
        {/* the open doorway: orange light behind the shutter, spilling onto the tarmac */}
        <rect x={SHUT.x0} y={SHUT.y0} width={SHUT.x1 - SHUT.x0} height={SHUT.y1 - SHUT.y0} fill="#FF9A2A" opacity={spill} />
        <rect x={SHUT.x0 + 20} y={SHUT.y0 + 30} width={SHUT.x1 - SHUT.x0 - 40} height={SHUT.y1 - SHUT.y0 - 30} fill="#FFD27A" opacity={spill * 0.7} />
        <path d={`M${SHUT.x0} ${SHUT.y1} L${SHUT.x1} ${SHUT.y1} L${SHUT.x1 + 260} 1080 L${SHUT.x0 - 260} 1080 Z`} fill="#FFB24A" opacity={spill * 0.28} style={{mixBlendMode: 'screen'}} />
        {/* the roller shutter (slats) rolling up */}
        <g>
          <clipPath id="c02s2-shclip"><rect x={SHUT.x0} y={SHUT.y0} width={SHUT.x1 - SHUT.x0} height={SHUT.y1 - SHUT.y0} /></clipPath>
          <g clipPath="url(#c02s2-shclip)" transform={`translate(0 ${-up * (SHUT.y1 - SHUT.y0)})`}>
            <rect x={SHUT.x0} y={SHUT.y0} width={SHUT.x1 - SHUT.x0} height={SHUT.y1 - SHUT.y0} fill="#6A6E7E" stroke={OUT} strokeWidth={5} />
            {Array.from({length: 14}, (_, i) => <line key={i} x1={SHUT.x0} x2={SHUT.x1} y1={SHUT.y0 + 8 + i * 13} y2={SHUT.y0 + 8 + i * 13} stroke="#2E3040" strokeWidth={3} />)}
          </g>
        </g>
        {/* the gang walks in from the left */}
        {GANG.map((gx, i) => {
          const at = i === 0 ? T.six - 0.1 : T.men - 0.1 + (i - 1) * 0.12;
          const x = moveTo(t, at, -220 - i * 60, gx, 1.3);
          const walking = t > at && t < at + 1.3;
          const armed = t >= T.armed + i * 0.06;
          const torch = i % 2 === 1;
          const pose = walking ? 'walk' : armed ? (torch ? 'point' : 'up') : 'idle';
          const s = 0.72, y = 975;
          const sweep = Math.sin(t * 1.3 + i) * 6;
          const ang = -38 + sweep + (gx - 680) * -0.02;
          return (
            <g key={i}>
              <ellipse cx={x} cy={y + 4} rx={70} ry={14} fill="#000" opacity={0.35} />
              <Robber x={x} y={y} s={s} t={t} id={`c02s2-rb${i}`} pose={pose} prop={armed && !torch ? 'wrench' : undefined} />
              {armed && torch && (
                <g opacity={pp(t, T.armed + i * 0.06, 0.25)}>
                  <Beam x={x + 220 * s} y={y - 220 * s} a={ang} len={560} />
                  <Torch x={x + 220 * s} y={y - 220 * s} a={ang} />
                </g>
              )}
            </g>
          );
        })}
      </g>
      <PlateFx t={t} kind="rain" density={0.6} />
      {/* the plane roars low over the roof */}
      {t > T.airport - 0.3 && t < T.airport + 2.2 && (
        <g transform={`translate(${px} ${py}) rotate(-4)`}>
          <path d="M-300 0 Q-300 -34 -250 -40 L230 -40 Q300 -38 330 -10 Q300 16 250 18 L-250 18 Q-300 14 -300 0 Z" fill="#1E2244" stroke={OUT} strokeWidth={7} />
          <path d="M-40 -2 L-150 -150 L-90 -150 L60 -4 Z" fill="#262A52" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
          <path d="M210 -38 L280 -130 L320 -130 L300 -30 Z" fill="#262A52" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
          {Array.from({length: 9}, (_, i) => <circle key={i} cx={-200 + i * 45} cy={-18} r={6} fill="#FFE7A0" />)}
          <circle cx={-120} cy={-150} r={9} fill="#FF3A4A" opacity={0.5 + 0.5 * Math.sin(t * 12)} />
          <circle cx={310} cy={-128} r={8} fill="#FFFFFF" opacity={0.5 + 0.5 * Math.sin(t * 9 + 1)} />
        </g>
      )}
      <NPill text="مطار هيثرو" x={1380} y={120} size={56} kind="white" id="c02s2-air" p={pp(t, T.airport)} />
    </>
  );
};

// ─── S3 · 46.16 · «كانوا جايين عشان حوالي 3 مليون جنيه كاش» — the leader dreams of cash ──────────────────────────────
const CLOUD = {x: 1260, y: 390};
export const S3: React.FC<{t: number}> = ({t}) => {
  const bp = t < T.dream + 0.25 ? 0 : popRef(pp(t, T.dream + 0.25, 0.33)).s;
  const bo = clamp01((t - T.dream - 0.25) * 8);
  cueSfx('pop', 'c02s3-bubble', t >= T.dream + 0.25 && t < T.dream + 0.55, CLOUD.x, {at: T.dream + 0.25, hit: 0.14});
  const puffs: [number, number, number][] = [[-300, 0, 150], [-170, -130, 160], [20, -170, 170], [210, -120, 160], [320, 10, 150], [190, 150, 150], [-10, 175, 155], [-200, 140, 150]];
  return (
    <>
      <g transform="translate(680 560) scale(1.9) translate(-680 -560)">
        <Plate t={t} name="heathrow-warehouse" id="c02s3-plate" />
      </g>
      <rect x={0} y={0} width={1920} height={1080} fill="#0B0620" opacity={0.55} />
      <radialGradient id="c02s3-tl" cx="0.3" cy="0.75" r="0.6"><stop offset="0" stopColor="#FFB45A" stopOpacity={0.55} /><stop offset="1" stopColor="#FFB45A" stopOpacity={0} /></radialGradient>
      <rect x={0} y={0} width={1920} height={1080} fill="url(#c02s3-tl)" />
      <Robber x={560} y={1260} s={1.9} t={t} id="c02s3-lead" pose={t > T.cash ? 'point' : 'idle'} />
      {/* thought trail + cloud */}
      <g opacity={bo}>
        {[[730, 470, 22], [820, 440, 32], [930, 420, 44]].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r * clamp01((t - T.dream - 0.1 - i * 0.06) * 6)} fill="#F6F2FF" stroke={OUT} strokeWidth={6} />
        ))}
        <g transform={`translate(${CLOUD.x} ${CLOUD.y}) scale(${bp})`}>
          {puffs.map(([dx, dy, r], i) => <circle key={`o${i}`} cx={dx} cy={dy} r={r + 7} fill={OUT} />)}
          {puffs.map(([dx, dy, r], i) => <circle key={`i${i}`} cx={dx} cy={dy} r={r} fill="#F6F2FF" />)}
          <ellipse cx={0} cy={0} rx={330} ry={190} fill="#F6F2FF" />
          <path d="M-330 -60 Q-300 -150 -200 -190" fill="none" stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" />
        </g>
      </g>
      <HeroObject t={t} at={T.dream + 0.4} src={`${SLUG}/el/cash-bales.png`} ar={0.92} x={CLOUD.x} y={CLOUD.y + 10} h={330} glow="#7CE07C" sparkles={t > T.cash ? 6 : 2} id="c02s3-bales" />
      {t > T.cash && [[-130, -120], [140, -60], [-40, 110]].map(([dx, dy], i) => (
        <Sparkle key={i} x={CLOUD.x + dx} y={CLOUD.y + dy} r={30 * Math.sin(Math.PI * clamp01((t - T.cash - i * 0.07) / 0.4))} o={1} color="#FFF8D0" />
      ))}
      <NPill text="حوالي 3 مليون جنيه" x={CLOUD.x} y={800} size={56} kind="white" id="c02s3-m3" p={pp(t, T.m3 - 0.1)} />
    </>
  );
};

// ─── S4 · 48.54 · «بس لما وصلوا للخزنة، لقوا شيء ما كان في الحسبة أصلاً» — the vault door, gold light, near-silence ───
export const S4: React.FC<{t: number}> = ({t}) => {
  // three clunks: the wheel turns in three steps
  const spin = [0, 1, 2].reduce((a, i) => a + 55 * ease.inOut(pp(t, T.vault + i * 0.3, 0.24)), 0);
  const open = ease.inOut(pp(t, T.found, 1.4));
  const gl = ease.out(pp(t, T.found, 0.6));
  const doorX = 960 + 230 * open;
  const sh = ease.out(pp(t, T.notPlan - 0.2, 0.5));
  return (
    <>
      {/* steel vault wall + floor */}
      <rect x={0} y={0} width={1920} height={1080} fill="#1A1A2E" />
      {Array.from({length: 9}, (_, i) => <rect key={i} x={i * 240 - 20} y={0} width={236} height={860} fill={i % 2 ? '#22233A' : '#1E1F34'} stroke="#12121F" strokeWidth={4} />)}
      {Array.from({length: 9}, (_, i) => [120, 740].map((yy) => <circle key={`${i}-${yy}`} cx={i * 240 + 100} cy={yy} r={7} fill="#3A3C58" />))}
      <rect x={0} y={860} width={1920} height={220} fill="#121220" />
      <line x1={0} x2={1920} y1={860} y2={860} stroke="#2E3050" strokeWidth={5} />
      {/* door frame (the dark hole behind the door) */}
      <circle cx={960} cy={470} r={372} fill="#0A0A12" stroke={OUT} strokeWidth={10} />
      <circle cx={960} cy={470} r={392} fill="none" stroke="#4A4E6A" strokeWidth={16} />
      {/* gold light from inside: a blade through the gap, then a flood on the floor */}
      {gl > 0 && (
        <g style={{mixBlendMode: 'screen'}}>
          <circle cx={960} cy={470} r={360} fill="#FFC928" opacity={0.5 * gl} />
          <circle cx={960} cy={470} r={240} fill="#FFF1B8" opacity={0.5 * gl} />
          <path d={`M${720 - 40 * open} 860 L${1200 + 200 * open} 860 L${1560 + 300 * open} 1080 L${380 - 200 * open} 1080 Z`} fill="#FFC928" opacity={0.35 * gl} />
        </g>
      )}
      {/* the door swings aside (squashes in x as it turns) */}
      <g transform={`translate(${doorX} 470) scale(${1 - 0.45 * open} 1)`}>
        <ellipse cx={14} cy={10} rx={370} ry={372} fill="#000" opacity={0.4} />
        {vaultDoorArt(360, spin)}
      </g>
      {/* the robbers' shadows, long on the floor in the gold light, frozen */}
      {sh > 0 && [600, 960, 1320].map((sx, i) => (
        <g key={i} opacity={0.75 * sh} transform={`translate(${sx} 1080) skewX(${(sx - 960) * 0.04}) scale(1 ${0.5 + 0.5 * sh})`}>
          <ellipse cx={0} cy={-90} rx={70} ry={120} fill="#05030F" />
          <circle cx={0} cy={-230} r={50} fill="#05030F" />
        </g>
      ))}
      {/* torch beams crossing the door */}
      {[0, 1].map((i) => {
        const bx = 960 + Math.sin(t * 0.9 + i * 2.4) * 260, by = 470 + Math.cos(t * 0.7 + i) * 120;
        return <circle key={i} cx={bx} cy={by} r={150} fill="#FFF1C4" opacity={0.12 * (1 - gl * 0.6)} style={{mixBlendMode: 'screen'}} />;
      })}
      {gl > 0 && Array.from({length: 10}, (_, i) => {
        const per = 2.2 + rand(i) * 1.4, ph = ((t + rand(i + 9) * per) % per) / per;
        return <Sparkle key={i} x={760 + rand(i + 3) * 400 + ph * 60} y={720 - ph * 380} r={8 + 6 * rand(i + 5)} o={gl * Math.sin(Math.PI * ph)} color="#FFE9A0" />;
      })}
    </>
  );
};

// ─── S5 · 52.66 · «ذهب. حوالي ثلاثة طن ذهب.» — THE reveal ─────────────────────────────────────────────────────────
export const S5: React.FC<{t: number}> = ({t}) => {
  cueSfx('sparkle', 'c02s5-wall', t >= T.three + 0.25 && t < T.three + 0.55, 960, {at: T.three + 0.25, hit: 0.2});
  const side = (dir: 1 | -1) => moveTo(t, T.three - 0.05, 960, 960 + dir * 420, 0.5, ease.out);
  return (
    <>
      <NightSky t={t} id="c02s5-sky" />
      <Rays t={t} id="c02s5-rays" tone="gold" y={560} />
      <GridFloor id="c02s5-floor" t={t} />
      {t >= T.three - 0.05 && (
        <>
          <HeroObject t={t} at={T.three - 0.05} src={`${SLUG}/el/gold-bars.png`} ar={1.445} x={side(-1)} y={640} h={320} sparkles={3} id="c02s5-l" />
          <HeroObject t={t} at={T.three + 0.05} src={`${SLUG}/el/gold-bars.png`} ar={1.445} x={side(1)} y={640} h={320} sparkles={3} id="c02s5-r" />
        </>
      )}
      <RevealRing t={t} at={T.gold} x={960} y={570} r={320} boom={false} tail />
      <HeroObject t={t} at={T.gold} src={`${SLUG}/el/gold-bars.png`} ar={1.445} x={960} y={570} h={430} enter="zoom" id="c02s5-hero" />
      {/* the wall of bars fills the floor */}
      {[0, 1].map((r) => Array.from({length: 11 - r}, (_, i) => {
        const bx = 960 + (i - (10 - r) / 2) * 172, by = 985 - r * 62;
        const a = T.three + 0.25 + (Math.abs(i - (10 - r) / 2) * 0.05) + r * 0.12;
        return <Pop key={`${r}-${i}`} t={t} at={a} x={bx} y={by}>{bar(72)}</Pop>;
      }))}
      <WordPop t={t} id="c02s5-word" y={160} size={170} right={960 + textWidth('ذهب', 170) / 2} words={[{w: 'ذهب', at: T.gold, tone: 'gold'}]} />
      <NPill text="حوالي ثلاثة طن" x={960} y={300} size={56} kind="white" id="c02s5-ton" p={pp(t, T.ton - 0.1)} />
    </>
  );
};

// ─── S8 · 61.80 · «مشكلتك كيف تصرّفه» — the gang around the gold mountain stops celebrating ────────────────────────────
export const S8: React.FC<{t: number}> = ({t}) => (
  <>
    <rect x={0} y={0} width={1920} height={1080} fill="#1C1830" />
    {Array.from({length: 48}, (_, i) => <rect key={i} x={i * 40} y={0} width={20} height={820} fill="#24203A" />)}
    <rect x={0} y={0} width={1920} height={1080} fill="url(#c02s8-flood)" />
    <radialGradient id="c02s8-flood" cx="0.5" cy="0.05" r="0.75"><stop offset="0" stopColor="#FF9A3A" stopOpacity={0.55} /><stop offset="1" stopColor="#FF9A3A" stopOpacity={0} /></radialGradient>
    <rect x={0} y={820} width={1920} height={260} fill="#141020" />
    <line x1={0} x2={1920} y1={820} y2={820} stroke="#3A3250" strokeWidth={6} />
    {/* floodlight */}
    <g transform="translate(960 40)">
      <rect x={-90} y={-30} width={180} height={70} rx={10} fill="#3A3A4C" stroke={OUT} strokeWidth={6} />
      <rect x={-74} y={-16} width={148} height={44} rx={6} fill="#FFE2A0" />
    </g>
    <ellipse cx={960} cy={900} rx={560} ry={70} fill="#000" opacity={0.4} />
    <ellipse cx={960} cy={720} rx={420} ry={300} fill="#FFC928" opacity={0.16 + 0.03 * Math.sin(t * 2)} />
    <BarPile x={960} y={905} h={62} rows={[6, 5, 4, 3, 2, 1]} />
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const left = i < 3;
      const x = left ? [190, 360, 530][i] : [1390, 1560, 1730][i - 3];
      const at = T.how + (i % 3) * 0.1;
      const pose = t < T.problem + 0.25 ? 'cheer' : t < at ? 'idle' : 'think';
      return (
        <g key={i}>
          <ellipse cx={x} cy={1004} rx={80} ry={15} fill="#000" opacity={0.35} />
          <Robber x={x} y={1000} s={0.8} t={t} id={`c02s8-rb${i}`} pose={pose} flip={!left} />
        </g>
      );
    })}
    <NPill text="كيف تصرّفه؟" x={960} y={230} size={64} kind="gold" id="c02s8-q" p={pp(t, T.sell - 0.1)} />
  </>
);

// ─── S9 · 63.86 · «لأن سبيكة الذهب المسروقة عليها أرقام…» — the numbered bar gives itself away ─────────────────────────
const S9B = {x: 960, y: 520, h: 300};
export const S9: React.FC<{t: number}> = ({t}) => {
  const sg = ease.out(pp(t, T.nums - 0.1, 0.4));
  const stripY = S9B.y - 0.26 * S9B.h;
  const [mx, my] = move(t, T.sees - 0.15, [1500, 330], [820, stripY], 0.6);
  const mx2 = moveTo(t, T.sees + 0.5, mx, 1080, 0.9);
  const lensX = t > T.sees + 0.5 ? mx2 : mx;
  const routeD = `M${S9B.x - 330} ${S9B.y + 60} Q${420} ${S9B.y + 40} ${330} ${770}`;
  return (
    <>
      <ScienceWorld t={t} id="c02s9-sci" />
      <HoloRing x={S9B.x} y={760} rx={440} t={t} />
      <HeroObject t={t} at={T.bar} draw={goldBarArt(true, sg)} ar={2.2} x={S9B.x} y={S9B.y} h={S9B.h} float={false} id="c02s9-bar" />
      <Stamp t={t} at={T.stolen} text="مسروقة" x={1180} y={640} size={88} rot={-9} />
      <Callout t={t} at={T.nums} x={S9B.x - 120} y={stripY} lx={560} ly={230} text="أرقام" kind="cyan" size={56} id="c02s9-num" />
      {t >= T.sees - 0.15 && (
        <Magnifier t={t} at={T.sees - 0.15} x={lensX} y={t > T.sees + 0.5 ? stripY : my} r={150} angle={50} id="c02s9-lens">
          <g transform={`translate(${(S9B.x - lensX) * 2.2} ${(stripY - (t > T.sees + 0.5 ? stripY : my)) * 2.2 + 0.26 * S9B.h * 2.2})`}>{goldBarArt(true, 1)(S9B.h * 2.2)}</g>
        </Magnifier>
      )}
      {/* where it came from: a dotted red route back to the warehouse */}
      <Route d={routeD} p={ease.inOut(pp(t, T.where - 0.1, 0.6))} id="c02s9-route" />
      <Pop t={t} at={T.where + 0.4} x={330} y={790}>
        <g>
          <path d="M-90 0 V-70 L-60 -100 H60 L90 -70 V0 Z" fill="#5A5E76" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
          <rect x={-40} y={-56} width={80} height={56} fill="#FF9A2A" stroke={OUT} strokeWidth={5} />
          {[0, 1, 2].map((i) => <line key={i} x1={-40} x2={40} y1={-44 + i * 14} y2={-44 + i * 14} stroke="#2E3040" strokeWidth={3} />)}
        </g>
      </Pop>
      <NPill text="هيثرو" x={330} y={880} size={56} kind="white" id="c02s9-lhr" p={pp(t, T.where + 0.45)} />
    </>
  );
};

// ─── S10 · 69.20 · «فوش سووا؟ ذوّبوه. صهروه، وأعادوا صبّه، وباعوه كأنه ذهب عادي.» — the melt, on the workshop plate ─────
export const S10: React.FC<{t: number}> = ({t}) => {
  const z = moveTo(t, 69.2, 1.0, 1.06, 5.4);
  const q = popRef(pp(t, T.what - 0.1));
  const qOut = 1 - clamp01((t - T.melt) / 0.2);
  return (
    <>
      <g transform={camT(1060, 620, z)}>
        <Plate t={t} name="melting-workshop" id="c02s10-plate" />
        <rect x={0} y={0} width={1920} height={1080} fill="#0B0620" opacity={0.25} />
        <GoldMelt t={t} x={1040} y={1010} s={0.86} id="c02s10-melt" n={3} dropAt={T.melt - 0.25} meltAt={T.smelt - 0.1} pourAt={T.pour - 0.35} pourDur={1.3} outAt={T.sold} output="bars" />
        {[1680, 1800].map((x, i) => (
          <g key={i}>
            <ellipse cx={x} cy={1004} rx={66} ry={13} fill="#000" opacity={0.35} />
            <Robber x={x} y={1000} s={0.8} t={t} id={`c02s10-rb${i}`} flip pose={t > T.normal ? 'cheer' : t > T.pour ? 'point' : 'idle'} />
          </g>
        ))}
      </g>
      <PlateFx t={t} kind="embers" density={1} />
      {t >= T.what - 0.1 && qOut > 0 && (
        <g transform={`translate(1700 430) scale(${q.s})`} opacity={q.o * qOut}>
          <GlowText text="؟" x={0} y={0} size={170} tone="gold" id="c02s10-q" />
        </g>
      )}
      <MarkPill t={t} at={T.normal} text="ذهب عادي" x={1180} y={200} mark="check" size={60} id="c02s10-ok" />
    </>
  );
};

// ─── S11 · 74.68 · «ومن هنا طلعت مقولة مشهورة في بريطانيا…» — the jeweller's window on a British street ───────────────
const SHOPPERS = [{x: 1180, role: 'woman' as const, id: 'w'}, {x: 1410, role: 'man' as const, id: 'm'}, {x: 1630, role: 'oldMan' as const, id: 'o'}];
export const S11: React.FC<{t: number}> = ({t}) => {
  const whisper = [T.saying, T.saying + 0.55, T.saying + 1.1];
  const boxP = ease.out(pp(t, T.buy - 0.1, 0.4));
  return (
    <>
      <NightCity t={t} id="c02s11-city" base={1000} />
      {/* the jeweller's shopfront */}
      <rect x={300} y={170} width={770} height={830} fill="#2A1E3A" stroke={OUT} strokeWidth={8} />
      {Array.from({length: 20}, (_, i) => <line key={i} x1={300} x2={1070} y1={190 + i * 42} y2={190 + i * 42} stroke="#22182F" strokeWidth={4} />)}
      <rect x={350} y={270} width={670} height={96} rx={12} fill="#1A1228" stroke="#FCC018" strokeWidth={6} />
      <g transform="translate(685 318)">{ringArt()(64)}</g>
      <path d="M330 400 H1040 L1000 450 H370 Z" fill="#8B1E3A" stroke={OUT} strokeWidth={6} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${370 + i * 90} 450 Q${415 + i * 90} 480 ${460 + i * 90} 450`} fill="#8B1E3A" stroke={OUT} strokeWidth={5} />)}
      <rect x={380} y={480} width={610} height={400} rx={8} fill="#FFD27A" stroke={OUT} strokeWidth={10} />
      <rect x={380} y={480} width={610} height={400} fill="url(#c02s11-win)" />
      <radialGradient id="c02s11-win" cx="0.5" cy="0.4" r="0.7"><stop offset="0" stopColor="#FFF1C4" /><stop offset="1" stopColor="#E9A030" /></radialGradient>
      <rect x={380} y={800} width={610} height={80} fill="#6A1030" />
      {[[500, 700, 'n'], [685, 690, 'r'], [870, 700, 'n']].map(([x, y, k], i) => (
        <g key={i}>
          <path d={`M${(x as number) - 60} 800 L${(x as number) - 30} ${(y as number) - 40} H${(x as number) + 30} L${(x as number) + 60} 800 Z`} fill="#4A0E26" stroke={OUT} strokeWidth={5} />
          <g transform={`translate(${x} ${(y as number) - 40})`}>{k === 'n' ? necklaceArt()(120) : ringArt()(80)}</g>
          <Sparkle x={(x as number) + 40} y={(y as number) - 90} r={14 * (0.5 + 0.5 * Math.sin(t * 3 + i * 2))} color="#FFFFFF" />
        </g>
      ))}
      <rect x={0} y={1000} width={1920} height={80} fill="#1A1626" />
      <ellipse cx={685} cy={1000} rx={500} ry={50} fill="#FFC928" opacity={0.16} />
      {/* street lamp */}
      <rect x={1092} y={380} width={14} height={620} fill="#2A2A3A" stroke={OUT} strokeWidth={4} />
      <circle cx={1099} cy={372} r={26} fill="#FFE2A0" stroke={OUT} strokeWidth={5} />
      <circle cx={1099} cy={372} r={70} fill="#FFE2A0" opacity={0.18} />
      {SHOPPERS.map((p, i) => (
        <g key={p.id}>
          <ellipse cx={p.x} cy={1004} rx={70} ry={13} fill="#000" opacity={0.35} />
          <StoryPerson x={p.x} y={1000} s={0.85} t={t} id={`c02s11-${p.id}`} role={p.role} flip
            pose={i === 0 ? (t > T.buy - 0.1 ? 'up' : 'idle') : t > whisper[3 - i] && t < whisper[3 - i] + 0.6 ? 'talk' : 'idle'} />
        </g>
      ))}
      {/* the whisper passes from the old man → the man → the woman */}
      {[2, 1, 0].map((pi, k) => {
        const p = SHOPPERS[pi];
        return <Bubble key={pi} t={t} at={whisper[k]} lines={['…']} x={p.x - 110} y={560} tx={p.x - 40} ty={690} size={64} out={whisper[k] + 0.55} />;
      })}
      {/* she buys a ring: the box opens with a glint (above her raised hand) */}
      {boxP > 0 && (
        <g transform={`translate(${1180 + 0.85 * 130} ${1000 - 0.85 * 360 - 70}) scale(${popRef(pp(t, T.buy - 0.1)).s})`}>
          <path d={`M-60 -10 L-60 ${-10 - 60 * boxP} L60 ${-10 - 60 * boxP} L60 -10 Z`} fill="#A01E40" stroke={OUT} strokeWidth={5} />
          <rect x={-66} y={-12} width={132} height={70} rx={8} fill="#B8264A" stroke={OUT} strokeWidth={6} />
          <g transform="translate(0 -14)">{ringArt()(64)}</g>
          <Sparkle x={34} y={-50} r={26 * Math.sin(Math.PI * clamp01((t - T.buy) / 0.6))} color="#FFFFFF" />
        </g>
      )}
      <NPill text="مقولة مشهورة" x={960} y={110} size={56} kind="gold" id="c02s11-say" p={pio(t, T.saying - 0.1, T.after - 0.3)} />
      <NPill text="بريطانيا" x={1450} y={200} size={52} kind="white" id="c02s11-uk" p={pio(t, T.britain - 0.1, T.after - 0.3)} />
      <YearBadge t={t} at={T.after - 0.2} year={1983} x={1540} y={300} label="بعد" id="c02s11-yr" size={110} />
    </>
  );
};

// ─── S12 · 80.80 · «يقال إن ممكن يكون فيه شوي من ذهب هالسرقة» — the lens finds the marks in the ring ───────────────────
export const S12: React.FC<{t: number}> = ({t}) => {
  const [lx, ly] = move(t, T.maybe - 0.15, [1700, 220], [1140, 330], 0.7);
  const faint = 0.3 * ease.out(pp(t, T.maybe + 0.4, 0.5)) + 0.7 * ease.out(pp(t, T.bit - 0.1, 0.4));
  const red = ease.out(pp(t, T.theft - 0.1, 0.3));
  return (
    <>
      <NightSky t={t} id="c02s12-sky" />
      <Rays t={t} id="c02s12-rays" tone="violet" y={500} />
      <Bokeh t={t} n={20} color="#FFC928" seed={4} />
      {/* the velvet ring box */}
      <path d="M720 600 L760 420 H1160 L1200 600 Z" fill="#7A1434" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <rect x={700} y={600} width={520} height={240} rx={18} fill="#A01E40" stroke={OUT} strokeWidth={9} />
      <rect x={730} y={610} width={460} height={60} rx={14} fill="#5A0A22" />
      <path d="M720 640 Q740 700 760 820" fill="none" stroke="#FFFFFF" strokeWidth={9} opacity={0.25} strokeLinecap="round" />
      <HeroObject t={t} at={80.85} draw={ringArt()} ar={1.1} x={940} y={560} h={380} id="c02s12-ring" sparkles={4} />
      {t >= T.maybe - 0.15 && (
        <>
          {red > 0 && <circle cx={lx} cy={ly} r={162 + 12 * Math.sin(t * 6)} fill="none" stroke="#E23A4E" strokeWidth={14} opacity={red * 0.85} />}
          <Magnifier t={t} at={T.maybe - 0.15} x={lx} y={ly} r={135} angle={45} id="c02s12-lens">
            <g>
              <rect x={-170} y={-170} width={340} height={340} fill="#E9A90C" />
              <path d="M-170 -60 Q0 -110 170 -60 V60 Q0 10 -170 60 Z" fill="#FFD860" />
              <path d="M-170 -40 Q0 -90 170 -40" fill="none" stroke="#FFF4C2" strokeWidth={12} opacity={0.8} />
              <g opacity={faint}>
                <rect x={-120} y={-20} width={240} height={64} rx={14} fill="#7FE6FF" opacity={0.35} />
                {/* the same embossed dash-dot pattern as the bar's serial strip (no glyphs) */}
                {[1, 0, 1, 1, 0].map((k, i) => {
                  const cx = -96 + i * 48;
                  const sh = (dy: number, fill: string) => (k ? <rect x={cx - 18} y={4 + dy} width={36} height={16} rx={8} fill={fill} /> : <circle cx={cx} cy={12 + dy} r={10} fill={fill} />);
                  return <g key={i}>{sh(5, '#E8FCFF')}{sh(0, '#0E4E6A')}</g>;
                })}
              </g>
            </g>
          </Magnifier>
        </>
      )}
      {t > T.bit && Array.from({length: 5}, (_, i) => (
        <Sparkle key={i} x={lx - 120 + i * 60} y={ly - 40 + Math.sin(i * 2) * 50} r={12 * Math.sin(Math.PI * clamp01((t - T.bit - i * 0.08) / 0.5))} color="#BFF4FF" />
      ))}
      <NPill text="ذهب هالسرقة" x={680} y={210} size={56} kind="red" id="c02s12-red" p={pp(t, T.theft - 0.1)} />
    </>
  );
};

// ─── S13 · 84.38 ★ SIGNATURE · «يعني ممكن في ناس لابسين دليل الجريمة وهم ما يدرون» — wearing the evidence ───────────
const BRIDE = {x: 1380, y: 640};       // the ring on the bride's raised hand (foreground)
const HANDT = `translate(1380 1000) scale(1.35) translate(-1380 -1000)`; // the hand is close to the camera
const CHAIN = {x: 930, y: 790};        // the gold chain on the man's chest
const NECK = {x: 470, y: 780};         // the necklace on the woman's neck
/** the bride's raised hand in the foreground (palm to camera), lilac-white like her rim */
const BrideHand: React.FC<{t: number}> = ({t}) => {
  const b = Math.sin(t * 1.6) * 6;
  const finger = (x: number, top: number, w = 46) => <rect x={x - w / 2} y={top} width={w} height={420 - top} rx={w / 2} fill="#F1E8FF" stroke={OUT} strokeWidth={9} />;
  return (
    <g transform={`translate(${BRIDE.x} ${BRIDE.y + 140 + b}) rotate(8)`}>
      <path d="M-160 520 L-120 200 H120 L170 520 Z" fill="#F1E8FF" stroke={OUT} strokeWidth={9} />
      <path d="M-150 520 L-120 300 H120 L160 520 Z" fill="#FFFFFF" opacity={0.6} />
      {finger(-98, 10)}{finger(-34, -40)}{finger(30, -20)}{finger(90, 30, 42)}
      <rect x={-124} y={120} width={250} height={210} rx={60} fill="#F1E8FF" stroke={OUT} strokeWidth={9} />
      <rect x={-124} y={120} width={250} height={60} fill="#F1E8FF" />
      <path d="M-120 240 Q-200 200 -190 120 Q-180 90 -150 110 Q-130 160 -110 180" fill="#F1E8FF" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
      <path d="M-80 60 V150 M-16 20 V150 M48 40 V150" stroke="#C9BCE6" strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};
export const S13: React.FC<{t: number}> = ({t}) => {
  const zoom = moveTo(t, T.evidence - 0.05, 1, 1.1, 0.25);
  const drift = moveTo(t, T.wear0, 1000, 920, 4);
  const glow = 0.35 + 0.65 * ease.out(pp(t, T.wear - 0.1, 0.4));
  const laugh = t > T.unaware - 0.1;
  const barBurst = T.wear0 + 0.22;
  // three pieces fly from the bar to their owners
  const pieces = [
    {to: [BRIDE.x - 14, 1000 + (BRIDE.y + 162 - 1000) * 1.35] as [number, number], at: barBurst, k: 'ring'},
    {to: [CHAIN.x, CHAIN.y] as [number, number], at: barBurst + 0.18, k: 'chain'},
    {to: [NECK.x, NECK.y] as [number, number], at: barBurst + 0.36, k: 'neck'},
  ];
  const tagFor = (i: number, ax: number, ay: number, len: number) => {
    const at = T.evidence - 0.05 + i * 0.1;
    if (t < at) return null;
    const drop = ease.out(pp(t, at, 0.3));
    const sw = Math.sin((t - at) * 7) * 12 * Math.exp(-(t - at) * 1.6) + Math.sin(t * 1.4 + i) * 2;
    return (
      <g key={i} transform={`translate(${ax} ${ay}) rotate(${sw})`}>
        <line x1={0} y1={0} x2={0} y2={len * drop} stroke="#F6F2FF" strokeWidth={5} />
        <g transform={`translate(0 ${len * drop + 34})`} opacity={clamp01(drop * 3)}>
          <NPill text="دليل" x={0} y={0} size={52} kind="red" id={`c02s13-tag${i}`} p={1} />
        </g>
      </g>
    );
  };
  return (
    <>
      <NightSky t={t} id="c02s13-sky" />
      <Rays t={t} id="c02s13-rays" tone="violet" y={420} />
      <Bokeh t={t} n={30} color="#FFC46A" seed={7} />
      <ellipse cx={960} cy={420} rx={900} ry={360} fill="#FF9A5A" opacity={0.1} />
      <g transform={`translate(960 540) scale(${zoom}) translate(-960 -540) translate(${drift - 1000} 0)`}>
        {/* mid: the smiling people (they laugh on «ما يدرون») */}
        <StoryPerson x={NECK.x} y={1085} s={1.7} t={t} id="c02s13-woman" role="woman" hair="long" outfit="dress" body="#7A3FC8" pose={laugh ? 'talk' : 'idle'} />
        <StoryPerson x={CHAIN.x} y={1110} s={1.8} t={t} id="c02s13-man" role="man" outfit="suit" body="#2A3A6A" pose={laugh ? 'cheer' : 'idle'} />
        <StoryPerson x={1520} y={1090} s={1.6} t={t} id="c02s13-bride" role="woman" outfit="gown" hair="bun" body="#F1E8FF" rim="#F1E8FF" pose={laugh ? 'talk' : 'idle'} flip />
        {/* the jewellery, once it has landed */}
        {pieces.map((p, i) => {
          const land = p.at + 0.5;
          if (t < land) return null;
          const glowR = (p.k === 'ring' ? 90 : 130) * (1 + 0.25 * glow);
          return (
            <g key={p.k}>
              <circle cx={p.to[0]} cy={p.to[1]} r={glowR} fill="#FFC928" opacity={0.18 * glow} />
              <circle cx={p.to[0]} cy={p.to[1]} r={glowR * 0.55} fill="#FFF1B8" opacity={0.12 * glow} />
            </g>
          );
        })}
        {t >= pieces[1].at + 0.5 && <g transform={`translate(${CHAIN.x} ${CHAIN.y - 60})`}>{necklaceArt()(230)}</g>}
        {t >= pieces[2].at + 0.5 && <g transform={`translate(${NECK.x} ${NECK.y - 50})`}>{necklaceArt()(190)}</g>}
        {/* fg: the bride's hand with the ring */}
<g transform={HANDT}>
        <BrideHand t={t} />
        {t >= pieces[0].at + 0.5 && <g transform={`translate(${BRIDE.x - 20} ${BRIDE.y + 170 + Math.sin(t * 1.6) * 6}) rotate(8)`}>
          <rect x={-30} y={-22} width={64} height={30} rx={10} fill="#FFC928" stroke={OUT} strokeWidth={6} />
          <path d="M-24 -14 H24" stroke="#FFF4C2" strokeWidth={6} strokeLinecap="round" />
          <circle cx={2} cy={-30} r={14} fill="#BFF4FF" stroke={OUT} strokeWidth={5} />
        </g>}
        {tagFor(0, BRIDE.x - 10, BRIDE.y + 180, 40)}
        </g>
        {/* the flying pieces */}
        {pieces.map((p, i) => {
          if (t < p.at || t >= p.at + 0.5) return null;
          const [fx, fy] = move(t, p.at, [960, 170], p.to, 0.5, ease.inOut);
          const arc = -140 * Math.sin(Math.PI * clamp01((t - p.at) / 0.5));
          return <g key={i} transform={`translate(${fx} ${fy + arc}) rotate(${(t - p.at) * 360})`}>{p.k === 'ring' ? ringArt()(80) : necklaceArt()(130)}</g>;
        })}
        {/* evidence tags drop on strings */}
        {tagFor(1, CHAIN.x, CHAIN.y + 20, 30)}
        {tagFor(2, NECK.x, NECK.y + 20, 30)}
        {t > T.wear && [pieces[0].to, pieces[1].to, pieces[2].to].map(([sx, sy], i) => (
          <Sparkle key={i} x={sx + 50} y={sy - 50} r={18 * (0.5 + 0.5 * Math.sin(t * 4 + i * 2))} color="#FFFFFF" />
        ))}
      </g>
      {/* the last plain bar from the melt bursts into jewellery */}
      {t < barBurst + 0.15 && (
        <g transform={`translate(960 170) scale(${t < barBurst ? 1 : 1 + 2 * (t - barBurst)})`} opacity={t < barBurst ? 1 : 1 - (t - barBurst) / 0.15}>{bar(90)}</g>
      )}
      {t >= barBurst && t < barBurst + 0.5 && Array.from({length: 8}, (_, i) => {
        const a = (i / 8) * Math.PI * 2, d = 40 + 200 * ease.out((t - barBurst) / 0.5);
        return <Sparkle key={i} x={960 + Math.cos(a) * d} y={170 + Math.sin(a) * d} r={16 * (1 - (t - barBurst) / 0.5)} color="#FFE9A0" />;
      })}
    </>
  );
};

// ─── S14 · 88.38 · «والأغرب؟ من أكبر اللي اشتروا هالذهب بعد ما انصهر…» — the faceless buyer ───────────────────────────
export const S14: React.FC<{t: number}> = ({t}) => {
  const q = popRef(pp(t, T.odd + 0.2));
  const bagX = moveTo(t, T.bought - 0.1, 1500, 1000, 0.6);
  const bagX2 = moveTo(t, T.melted, bagX, 620, 0.6);
  const pileX = moveTo(t, T.melted, 660, 1120, 0.6);
  cueSfx('swish', 'c02s14-bag', t >= T.bought - 0.1 && t < T.bought + 0.2, 1200, {at: T.bought - 0.1, hit: 0.3});
  cueSfx('swoosh', 'c02s14-bars', t >= T.melted && t < T.melted + 0.3, 900, {at: T.melted, hit: 0.3});
  return (
    <>
      <NightSky t={t} id="c02s14-sky" />
      <Bokeh t={t} n={14} color="#9A7AFF" seed={3} />
      {/* the unknown buyer behind a glowing tile of light */}
      <ellipse cx={1300} cy={520} rx={380} ry={420} fill="#6A4AD8" opacity={0.28} />
      <ellipse cx={1300} cy={520} rx={230} ry={280} fill="#B49AFF" opacity={0.18} />
      <StoryPerson x={1300} y={1120} s={1.8} t={t} id="c02s14-buyer" role="businessman" body="#0A0812" rim="#5A4A8A" />
      {/* counter */}
      <rect x={140} y={780} width={1640} height={300} fill="#3A2A44" stroke={OUT} strokeWidth={9} />
      <rect x={120} y={760} width={1680} height={40} rx={10} fill="#5A4268" stroke={OUT} strokeWidth={8} />
      <path d="M150 772 H1780" stroke="#FFFFFF" strokeWidth={6} opacity={0.2} />
      <ellipse cx={pileX} cy={770} rx={280} ry={26} fill="#000" opacity={0.3} />
      <BarPile x={pileX} y={770} h={64} rows={[4, 3, 2]} />
      {t >= T.bought - 0.1 && <PoundBag x={t > T.melted ? bagX2 : bagX} y={770} s={1.1} />}
      {t >= T.odd + 0.2 && (
        <g transform={`translate(1300 300) scale(${q.s})`} opacity={q.o}>
          <GlowText text="؟" x={0} y={0} size={200} tone="gold" id="c02s14-q" />
        </g>
      )}
    </>
  );
};

// ─── S15 · 91.96 · «الشركة نفسها اللي انسرق منها. رجعت اشترت ذهبها بحوالي 13 مليون جنيه.» — the loop ──────────────────
const qb = (a: [number, number], c: [number, number], b: [number, number], u: number): [number, number] =>
  [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]];
export const S15: React.FC<{t: number}> = ({t}) => {
  const z = moveTo(t, T.company, 1.2, 1.06, 5.6);
  const fx = moveTo(t, T.company, 900, 960, 5.6);
  const bx = moveTo(t, T.company + 0.1, 1520, 1260, 0.9);
  const walking = t > T.company + 0.1 && t < T.company + 1.0;
  const W0: [number, number] = [680, 640], P1: [number, number] = [1620, 860];
  const red = ease.inOut(pp(t, T.robbed - 0.1, 0.6));
  const green = ease.inOut(pp(t, T.back, 0.9));
  const ride = qb(P1, [1150, 1080], W0, ease.inOut(pp(t, T.back + 0.2, 1.2)));
  return (
    <>
      <g transform={camT(fx, 580, z)}>
        <Plate t={t} name="heathrow-warehouse" id="c02s15-plate" />
        <Route d={`M${W0[0]} ${W0[1]} Q1150 430 ${P1[0]} ${P1[1] - 80}`} p={red} id="c02s15-red" color="#E23A4E" />
        <Route d={`M${P1[0]} ${P1[1]} Q1150 1080 ${W0[0]} ${W0[1] + 40}`} p={green} id="c02s15-green" color="#2BD17E" />
        <ellipse cx={P1[0]} cy={P1[1] + 4} rx={150} ry={18} fill="#000" opacity={0.35} />
        <BarPile x={P1[0]} y={P1[1]} h={46} rows={[3, 2, 1]} />
        {t > T.back + 0.2 && t < T.back + 1.5 && <g transform={`translate(${ride[0]} ${ride[1] - 30})`}>{bar(46)}</g>}
        <ellipse cx={bx} cy={984} rx={70} ry={13} fill="#000" opacity={0.35} />
        <StoryPerson x={bx} y={980} s={0.95} t={t} id="c02s15-banker" role="banker" rim="#57D9FA" flip pose={walking ? 'walk' : t > T.back ? 'hold' : 'idle'} />
        {t > T.back && <PoundBag x={moveTo(t, T.back, bx - 20, 1480, 0.7)} y={moveTo(t, T.back, 880, 870, 0.7)} s={0.6} />}
        <NPill text="الشركة نفسها" x={1260} y={520} size={56} kind="white" id="c02s15-co" p={pio(t, T.same - 0.1, T.m13 - 0.4)} />
      </g>
      <PlateFx t={t} kind="rain" density={0.4} />
      <CountNumber t={t} at={T.approx} value="13 مليون £" x={960} y={190} size={130} tone="gold" id="c02s15-13" dur={0.75} />
      <WordPop t={t} id="c02s15-words" y={330} size={64} right={960 + textWidth('بحوالي 13 مليون جنيه', 64) / 2 + 30}
        words={[{w: 'بحوالي', at: T.approx}, {w: '13', at: T.m13}, {w: 'مليون', at: 96.26}, {w: 'جنيه', at: 96.9}]} />
    </>
  );
};

// ─── S16 · 97.56 · «يعني دفعت عليه مرتين» — one bar, two receipts ─────────────────────────────────────────────────────
export const S16: React.FC<{t: number}> = ({t}) => {
  const br = ease.out(pp(t, T.twice, 0.3));
  return (
    <>
      <NightSky t={t} id="c02s16-sky" />
      <Rays t={t} id="c02s16-rays" tone="violet" x={820} y={560} />
      <GridFloor id="c02s16-floor" t={t} />
      <HeroObject t={t} at={97.6} draw={goldBarArt(false)} ar={2.2} x={820} y={580} h={200} id="c02s16-bar" />
      <Receipt t={t} at={T.paid - 0.1} x={360} y={560} title="فاتورة" rows={[]} total={{label: 'ذهب', value: 'مدفوع'}} w={400} rot={-6} id="c02s16-r1" />
      <Receipt t={t} at={T.twice - 0.15} x={1270} y={520} title="فاتورة" rows={[]} total={{label: 'ذهب', value: 'مدفوع'}} w={400} rot={5} id="c02s16-r2" />
      {br > 0 && (
        <g opacity={br}>
          <path d={`M360 ${330 - 0} V250 H${360 + (1270 - 360) * br} V${330}`} fill="none" stroke="#F6F2FF" strokeWidth={8} strokeDasharray="22 16" strokeLinecap="round" />
        </g>
      )}
      <Pop t={t} at={T.twice + 0.05} x={815} y={220}>
        <GlowText text="×2" x={0} y={0} size={150} tone="white" id="c02s16-x2" />
      </Pop>
      <WordPop t={t} id="c02s16-word" y={860} size={120} right={820 + textWidth('مرتين', 120) / 2} words={[{w: 'مرتين', at: T.twice, tone: 'gold'}]} />
    </>
  );
};

// ─── S17 · 99.30 · «وهالذهب ما جاب الحظ لأحد» — the gold's glow sickens and cracks ─────────────────────────────────────
export const S17: React.FC<{t: number}> = ({t}) => {
  const war = ease.inOut(pp(t, 99.3, 0.9));
  const sick = ease.inOut(pp(t, T.luck - 0.1, 0.6));
  const crack = ease.out(pp(t, T.luck, 0.35));
  const h = 260, W = h * 2.2;
  const crackD = `M${-0.45 * W} ${-0.1 * h} L${-0.2 * W} ${0.05 * h} L${-0.08 * W} ${-0.25 * h} L${0.1 * W} ${0.12 * h} L${0.25 * W} ${-0.05 * h} L${0.47 * W} ${0.2 * h}`;
  return (
    <>
      <NightSky t={t} id="c02s17-sky" />
      <g opacity={war}><WarWorld t={t} id="c02s17-war" embers={30} /></g>
      <ellipse cx={960} cy={560} rx={520} ry={320} fill={mixH('#FFC928', '#7A1018', sick)} opacity={0.25} />
      <HeroObject t={t} at={99.3} draw={goldBarArt(false)} ar={2.2} x={960} y={560} h={h} glow={mixH('#FFC928', '#B8323A', sick)} shine={sick < 0.5} sparkles={sick > 0.5 ? 0 : 4} id="c02s17-bar" />
      {/* the sick tint over the gold + the crack across it */}
      <g transform="translate(960 560)">
        <path d={`M${-0.42 * W} ${-0.02 * h} H${0.42 * W} L${0.5 * W} ${0.5 * h} H${-0.5 * W} Z M${-0.36 * W} ${-0.5 * h} H${0.36 * W} L${0.42 * W} ${-0.02 * h} H${-0.42 * W} Z`} fill="#5A1418" opacity={0.55 * sick} />
        <path d={crackD} fill="none" stroke="#120408" strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${crack} 1`} />
        <path d={crackD} fill="none" stroke="#FF5A6A" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${crack} 1`} opacity={0.7} />
      </g>
    </>
  );
};

// ─── S18 · 101.46 · «يقال إن حوالي 20 شخص لهم علاقة بالقضية انقتلوا على مر السنين» — the thread board ──────────────────
const ROLES = ['man', 'woman', 'businessman', 'worker', 'police', 'banker', 'oldMan', 'journalist', 'lawyer', 'farmer'] as const;
const FILE = {x: 960, y: 400};
export const S18: React.FC<{t: number}> = ({t}) => {
  const figs = Array.from({length: 20}, (_, i) => {
    const back = i >= 10, k = back ? i - 10 : i;
    const x = back ? 250 + k * 158 : 170 + k * 176;
    const y = back ? 800 : 1030, s = back ? 0.58 : 0.72;
    return {i, x, y, s, hx: x, hy: y - 330 * s, role: ROLES[(i * 3) % ROLES.length], back};
  });
  const order = (i: number) => (i * 7) % 20; // the grey-out order (scattered, one after another)
  cueSfx('pop', 'c02s18-figs', t >= 101.5 && t < 101.8, 960, {at: 101.5, hit: 0.2});
  cueSfx('swish', 'c02s18-pages', t >= T.years && t < T.years + 0.3, 600, {at: T.years, hit: 0.3});
  cueSfx('whoosh', 'c02s18-strings', t >= T.case && t < T.case + 0.3, 960, {at: T.case, hit: 0.3});
  return (
    <>
      <WarWorld t={t} id="c02s18-war" embers={18} />
      {/* the case file silhouette in the middle */}
      <Pop t={t} at={101.55} x={FILE.x} y={FILE.y}>
        <g>
          <rect x={-150} y={-120} width={110} height={40} rx={8} fill="#3A1418" stroke="#FF5A6A" strokeWidth={5} />
          <rect x={-150} y={-95} width={300} height={210} rx={12} fill="#2A0C10" stroke="#FF5A6A" strokeWidth={6} />
          <rect x={-120} y={-60} width={120} height={14} rx={7} fill="#5A1A20" />
          <rect x={-120} y={-30} width={200} height={14} rx={7} fill="#5A1A20" />
        </g>
      </Pop>
      {/* red strings */}
      {figs.map((f) => {
        const p = ease.out(pp(t, T.case + f.i * 0.03, 0.4));
        if (p <= 0) return null;
        const gone = ease.inOut(pp(t, T.killed + order(f.i) * 0.06, 0.4));
        return <line key={`s${f.i}`} x1={f.hx} y1={f.hy} x2={lerp(f.hx, FILE.x, p)} y2={lerp(f.hy, FILE.y + 100, p)} stroke="#E23A4E" strokeWidth={3.5} opacity={0.85 - 0.5 * gone} />;
      })}
      {figs.filter((f) => f.back).concat(figs.filter((f) => !f.back)).map((f) => {
        const gone = ease.inOut(pp(t, T.killed + order(f.i) * 0.06, 0.4));
        return (
          <Pop key={f.i} t={t} at={101.5 + (f.i % 10) * 0.04 + (f.back ? 0.1 : 0)} x={0} y={0}>
            <g opacity={1 - 0.62 * gone}>
              <StoryPerson x={f.x} y={f.y} s={f.s} t={t} id={`c02s18-p${f.i}`} role={f.role} rim={mixH('#C85A64', '#6A6A7A', gone)} />
            </g>
          </Pop>
        );
      })}
      {/* blank calendar pages blow across: the years passing */}
      {Array.from({length: 6}, (_, i) => {
        const at = T.years + i * 0.12;
        if (t < at) return null;
        const [cx, cy] = move(t, at, [-120, 300 + i * 90], [2100, 180 + i * 70], 1.6);
        return (
          <g key={i} transform={`translate(${cx} ${cy}) rotate(${(t - at) * 160 + i * 40})`}>
            <rect x={-44} y={-52} width={88} height={104} rx={8} fill="#F3EEDF" stroke={OUT} strokeWidth={5} />
            <rect x={-44} y={-52} width={88} height={28} rx={8} fill="#D21F3C" stroke={OUT} strokeWidth={5} />
          </g>
        );
      })}
      <NPill text="حوالي 20 شخص" x={960} y={120} size={60} kind="white" id="c02s18-20" p={pp(t, T.people)} />
    </>
  );
};

// ─── S19 · 106.18 · «لدرجة إن الصحافة سمّتها "لعنة السرقة"» — front pages, then the case file closes and flies ──────────
export const S19: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="c02s19-sky" />
    <PaperStorm t={t} n={16} />
    <Newspapers t={t} id="c02s19-news" x={960} y={560} w={440} out={T.out}
      papers={[
        {headline: 'ذهب هيثرو؟', at: T.press, node: <g>{bar(70)}</g>},
        {headline: 'لعنة؟', at: T.press + 0.35},
        {headline: 'لعنة السرقة', at: T.curse, node: <g>{bar(70)}</g>},
      ]} />
    <CaseFile t={t} at={T.curse + 0.3} x={960} y={560} w={760} h={520} id="c02s19-file" place="هيثرو" year="1983"
      art={{src: `${SLUG}/el/gold-bars.png`, ar: 1.445, glow: '#FFC928'}}
      stamp={{text: 'لعنة السرقة', tone: 'red', at: 108.86, size: 80}}
      fly={{at: T.out, x: 300, y: 170, s: 0.2, dur: 0.5}} />
  </>
);
