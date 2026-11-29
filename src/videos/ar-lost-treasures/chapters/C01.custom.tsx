// Custom shots for C01 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// THE HOOK: one searchlight in the dark finds four lost things → their tags → a road to a fifth → it pours away as gold
// dust → «أنت!» → a living room → the lineup → the egg. Cues before 8 s are HAND-TIMED (COMMON.md), the rest from cue.mjs.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, lerp, popRef, pressIn, flyOut, rand} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {GlowText, GridFloor, NightSky, NPill, Sparkle, WordPop} from '../../../kit/night';
import {Bokeh, Mark, Rays, HeroObject, Stamp} from '../../../kit/night-fx';
import {RoomWorld, StoryPerson, StoryPropIcon} from '../../../kit/night-worlds';
import {CalendarCard, JourneyPath} from '../../../kit/night-data';
import {MysteryPillar, MysteryTile} from '../../../kit/night-props';
import {PlateWorld, PlateFx} from '../../../kit/night-places';
import {move, moveTo} from '../../../kit/night-scenes';
import {documentArt, driveArt} from '../../../kit/night-objects';
import {cueSfx} from '../../../kit/sfx';
import {LostTag, SearchBeam} from '../shared';
import {GoldMelt} from '../../ar-biggest-heists/shared/GoldMelt';

const T = {
  egg: 0.1,        // «بيضة ذهب كانت على بعد خطوة…» (hand-timed)
  gold: 0.55,      // ≈ «ذهب» — the egg glints
  melt: 1.4,       // ≈ «تنصهر» — lowered toward the melt
  sold: 1.95,      // «وتنباع» — S2
  scrap: 2.75,     // ≈ «خردة» — stamp
  flare: 3.4,      // furnace flare, beam swings away
  diamond: 3.9,    // «ألماسة» — S3
  outline: 4.2,    // ≈ «ألماسة» — dashed outline
  gone: 4.6,       // ≈ «اختفت»
  years: 5.15,     // «أكثر من 100 سنة»
  bag: 6.15,       // «وطلعت كانت في شنطة» — S4
  case: 6.86,      // «شنطة»
  carton: 7.2,     // «كرتون»
  ship: 7.92,      // «سفينة فيها» — S5
  billions: 8.52,  // «مليارات»
  found: 9.3,      // «لقيناها»
  exact: 10.82,    // «بالضبط»
  nobody: 11.32,   // «ومحد مسموح له»
  touch: 12.48,    // «يلمسها»
  drive: 13.24,    // «وهارد ديسك صغير» — S6
  buried: 14.18,   // «مدفون»
  tons: 15.66,     // «مليون طن»
  inIt: 16.96,     // «فيه أكثر من»
  half: 17.98,     // «نص مليار»
  dollar: 18.84,   // «دولار»
  all: 19.56,      // «كل هذول» — S7
  lost: 19.92,     // «ضاعوا»
  back: 20.6,      // «بعضهم رجع»
  wait: 22.28,     // «ننتظره»
  but: 22.78,      // «بس في شي» — S8
  one: 23.42,      // «واحد ضاع»
  lost5: 23.88,    // «ضاع»
  search: 24.2,    // «ومهما» — S9
  sweep: 24.88,    // «دورنا»
  never: 25.54,    // «ما راح يرجع»
  boom: 26.0,      // «يرجع»
  ever: 26.6,      // «أبد»
  you: 28.22,      // «أنت» — S11 starts 27.96
  study: 28.86,    // «دراسة أمريكية»
  room: 29.84,     // S12
  loses: 31.16,    // «يضيّع»
  two: 32.08,      // «يومين»
  half2: 32.56,    // «ونص»
  year: 32.88,     // «كل سنة»
  things: 34.28,   // «أغراضه»
  key: 34.76,      // «مفتاح» — S13
  phone: 35.64,    // «جوال»
  remote: 36.44,   // «ريموت»
  imagine: 37.44,  // «تخيل» — S14 starts 36.96
  notRemote: 38.94, // «مو ريموت»
};

const SLUG = 'ar-lost-treasures';
const OUT = '#05030F';

// ---------- small helpers ----------
/** a generated object (public/<slug>/el) drawn centred at (x, y), h tall */
const Art: React.FC<{n: string; ar: number; x: number; y: number; h: number; rot?: number; o?: number; filter?: string; id?: string}> = ({n, ar, x, y, h, rot = 0, o = 1, filter, id}) => {
  const w = h * ar;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o} {...(id ? lb('object', id) : {})}>
      <foreignObject x={-w / 2} y={-h / 2} width={w} height={h}>
        <Img src={staticFile(`${SLUG}/el/${n}.png`)} style={{width: w, height: h, filter}} />
      </foreignObject>
    </g>
  );
};
/** a soft round glow (screen-blended light) */
const Glow: React.FC<{id: string; x: number; y: number; r: number; color: string; o?: number; ry?: number}> = ({id, x, y, r, color, o = 1, ry}) => {
  const g = uid('c01g', id);
  if (o <= 0.001) return null;
  return (
    <g style={{mixBlendMode: 'screen'}} opacity={o}>
      <defs>
        <radialGradient id={g}>
          <stop offset="0" stopColor={color} stopOpacity={0.85} />
          <stop offset="0.45" stopColor={color} stopOpacity={0.35} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${g})`} />
    </g>
  );
};
/** damped swing (deg) kicked at `at` */
const kick = (t: number, at: number, amp: number, freq = 6, damp = 2.2) => (t < at ? 0 : amp * Math.exp(-damp * (t - at)) * Math.sin(freq * (t - at)));
const zoomT = (z: number, cx: number, cy: number) => `translate(${cx} ${cy}) scale(${z}) translate(${-cx} ${-cy})`;

// =====================================================================================================================
// S1 + S2 — the scrap-gold workshop: the egg in tongs over the crucible (one world; S2 pulls back to the scrap heap)
// =====================================================================================================================
const EGG_H = 440, EGG_AR = 0.619, EX = 1075;
const eggY = (t: number) => 400 + 40 * ease.inOut(clamp01((t - T.melt) / 0.5)) + 26 * ease.inOut(clamp01((t - T.sold - 0.1) / 1.4));

const Tongs: React.FC<{x: number; y: number}> = ({x, y}) => {
  const hw = (EGG_H * EGG_AR) / 2;
  const pv: [number, number] = [x + 250, y - 270];
  const jawR = `M${pv[0]} ${pv[1]} Q${x + hw + 90} ${y - 150} ${x + hw + 14} ${y - 20} Q${x + hw + 2} ${y + 14} ${x + hw - 8} ${y + 34}`;
  const jawL = `M${pv[0]} ${pv[1]} Q${x - 10} ${y - 360} ${x - hw - 40} ${y - 120} Q${x - hw - 26} ${y - 30} ${x - hw + 8} ${y + 26}`;
  const h1 = `M${pv[0]} ${pv[1]} L${x + 820} ${y - 760}`;
  const h2 = `M${pv[0]} ${pv[1]} L${x + 900} ${y - 700}`;
  const arm = (d: string, k: string) => (
    <g key={k}>
      <path d={d} fill="none" stroke={OUT} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#4E4966" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#9A95B8" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={0.7} transform="translate(-3 -4)" />
    </g>
  );
  return (
    <g>
      {[h1, h2, jawL, jawR].map((d, i) => arm(d, `a${i}`))}
      <circle cx={pv[0]} cy={pv[1]} r={22} fill="#6A6588" stroke={OUT} strokeWidth={7} />
      <circle cx={pv[0] - 5} cy={pv[1] - 5} r={7} fill="#C9C5E0" />
    </g>
  );
};

/** a cheap brown price tag (no text) on a string, swinging */
const PriceTagSwing: React.FC<{t: number; at: number; x: number; y: number}> = ({t, at, x, y}) => {
  if (t < at) return null;
  const q = popRef((t - at) / 0.3);
  const a = 6 * Math.sin(t * 1.3) + kick(t, at, 28, 5.5, 1.6);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${q.s})`} opacity={q.o}>
      <path d="M0 0 L0 60" stroke={OUT} strokeWidth={9} strokeLinecap="round" />
      <path d="M0 0 L0 60" stroke="#E8DCC0" strokeWidth={4} strokeLinecap="round" />
      <path d="M-46 60 L46 60 L64 92 L46 124 L-46 124 Z" transform="rotate(90 0 92) translate(0 0)" fill="#A9743E" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <circle cx={0} cy={74} r={8} fill="#2A1A10" stroke={OUT} strokeWidth={3} />
    </g>
  );
};

const Workshop: React.FC<{t: number}> = ({t}) => {
  const ey = eggY(t);
  const heat = 0.4 + 0.35 * ease.out(clamp01((t - T.melt) / 0.4)) + 0.2 * clamp01((t - T.sold) / 1.5);
  const z = t < T.sold ? 1.32 : moveTo(t, T.sold, 1.32, 0.9, 1.4);
  const zc = t < T.sold ? 0 : moveTo(t, T.sold, 0, 1, 1.4);
  const flare = t < T.flare ? 0 : Math.exp(-(t - T.flare) * 2.2) * ease.out(clamp01((t - T.flare) / 0.12));
  // sparks when it is lowered (≈ «تنصهر»)
  const sparks = Array.from({length: 18}, (_, i) => {
    const e = t - T.melt - 0.25 - (i % 3) * 0.05;
    if (e < 0 || e > 0.9) return null;
    const ang = -Math.PI / 2 + (rand(i * 3.3) - 0.5) * 2.2, sp = 380 + 420 * rand(i * 7.1);
    const sx = EX + (rand(i * 1.7) - 0.5) * 120 + Math.cos(ang) * sp * e, sy = 640 + Math.sin(ang) * sp * e + 900 * e * e;
    return <circle key={i} cx={sx} cy={sy} r={3 + 4 * rand(i * 2.2)} fill={i % 3 ? '#FFB020' : '#FFF1B8'} opacity={1 - e / 0.9} />;
  });
  // embers rising all the time
  const embers = Array.from({length: 16}, (_, i) => {
    const per = 1.6 + rand(i * 4.1) * 1.2, ph = ((t + rand(i * 9.7) * per) % per) / per;
    const x = EX + (rand(i * 2.9) - 0.5) * 260 + Math.sin(t * 2 + i) * 18, y = 660 - ph * 520;
    return <circle key={i} cx={x} cy={y} r={2.5 + 3 * rand(i * 5.3)} fill={i % 2 ? '#FFB020' : '#FF7A1A'} opacity={0.9 * Math.sin(ph * Math.PI)} />;
  });
  return (
    <g transform={zoomT(z, lerp(1075, 1000, zc), lerp(540, 560, zc))}>
      <SearchBeam t={t} id="c01-ws" dark={0.58}
        path={[{at: 0, x: EX, y: 420, r: 360}, {at: T.sold, x: EX, y: 440, r: 360}, {at: 2.8, x: 1180, y: 560, r: 440}, {at: T.flare, x: 1180, y: 560, r: 440}, {at: 3.95, x: 260, y: 380, r: 300}]}
        find={[{at: T.gold, x: EX - 50, y: 300}, {at: -5, x: EX, y: 700, r: 240}, {at: T.sold + 0.05, x: 1560, y: 830, r: 250}]}>
        <NightSky t={t} id="c01-ws-sky" stars={40} />
        <rect x={-300} y={-200} width={2600} height={1500} fill="#140A24" opacity={0.75} />
        {/* back wall bricks */}
        {Array.from({length: 9}, (_, r) => Array.from({length: 12}, (_, c) => (
          <rect key={`${r}-${c}`} x={-100 + c * 190 + (r % 2) * 95} y={60 + r * 104} width={176} height={92} rx={10} fill="#22163A" stroke="#0B0614" strokeWidth={5} />
        )))}
        <rect x={-300} y={1008} width={2600} height={400} fill="#1E1430" stroke={OUT} strokeWidth={8} />
        <GoldMelt t={t} x={1210} y={1010} s={0.9} id="c01-melt" n={1} meltAt={-5} fire />
        {/* the scrap heap on the mould tray + its cheap price tag */}
        <Art n="scrap-gold-jewelry" ar={1.674} x={1555} y={850} h={230} id="c01-scrap" />
        <PriceTagSwing t={t} at={T.sold} x={1430} y={770} />
        {/* the egg in the tongs, its underside lit orange */}
        <Art n="imperial-golden-egg" ar={EGG_AR} x={EX} y={ey} h={EGG_H} id="c01-egg" />
        <Glow id="eggbottom" x={EX} y={ey + EGG_H * 0.4} r={130} ry={70} color="#FF7A1A" o={heat} />
        <Tongs x={EX} y={ey} />
      </SearchBeam>
      {/* hero finish on the egg: gold halo + twinkles */}
      <Glow id="egghalo" x={EX} y={ey - 20} r={300} ry={330} color="#FFC928" o={0.32 + 0.05 * Math.sin(t * 2.4)} />
      {[[-170, -150], [150, -190], [190, 60], [-160, 110]].map(([dx, dy], i) => (
        <Sparkle key={i} x={EX + dx} y={ey + dy} r={16 + 9 * Math.sin(t * 4 + i * 1.7)} o={0.55 + 0.45 * Math.sin(t * 3.3 + i * 2)} color="#FFF6C8" />
      ))}
      {/* luminous layer: molten glow, embers, sparks, furnace flare */}
      <Glow id="molten" x={EX} y={660} r={300} ry={150} color="#FF8A2A" o={0.55 + 0.2 * Math.sin(t * 5)} />
      <Glow id="flare" x={EX} y={860} r={520} ry={380} color="#FFA030" o={flare} />
      {embers}
      {sparks}
    </g>
  );
};

// S1 · 0.00 · «بيضة ذهب كانت على بعد خطوة إنها تنصهر»
export const S1: React.FC<{t: number}> = ({t}) => <Workshop t={t} />;

// S2 · 1.95 · «وتنباع خردة»
export const S2: React.FC<{t: number}> = ({t}) => (
  <>
    <Workshop t={t} />
    <Stamp2 t={t} />
  </>
);
const Stamp2: React.FC<{t: number}> = ({t}) => {
  if (t < T.scrap) return null;
  const pr = pressIn((t - T.scrap) / 0.165);
  cueSfx('stamp', 'c01-scrap-stamp', t >= T.scrap && t < T.scrap + 0.3, 1480, {at: T.scrap, hit: 0.16});
  const fo = flyOut(t, 3.72, 0.4, -0.6);
  return (
    <g transform={`translate(${1630 + fo.dx} ${560 + fo.dy}) rotate(-8) scale(${pr.s})`} opacity={pr.o * fo.o} {...lb('text', 'c01-scrap-stamp')}>
      <rect x={-190} y={-82} width={380} height={164} rx={24} fill="#E23A4E" fillOpacity={0.14} stroke="#E23A4E" strokeWidth={12} />
      <GlowText text="خردة" x={0} y={4} size={120} tone="red" id="c01-scrap-w" />
    </g>
  );
};

// =====================================================================================================================
// S3 — the empty cushion: a diamond that vanished more than 100 years ago
// =====================================================================================================================
const DIAMOND_D = 'M-78 -84 H78 L132 -30 L0 118 L-132 -30 Z';
const DIAMOND_IN = 'M-132 -30 H132 M-78 -84 L-40 -30 L0 118 M78 -84 L40 -30 L0 118 M-40 -30 L0 -84 L40 -30';
const Cushion: React.FC<{t: number}> = ({t}) => (
  <g>
    {/* pedestal */}
    <path d="M840 640 H1080 L1060 690 V900 L1090 940 H830 L860 900 V690 Z" fill="#3A2A5E" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
    <rect x={880} y={700} width={22} height={190} rx={8} fill="#5A4A84" />
    <rect x={812} y={610} width={296} height={42} rx={12} fill="#C99A2E" stroke={OUT} strokeWidth={8} />
    {/* velvet cushion with a dent */}
    <path d="M800 610 Q790 540 850 528 Q960 552 1070 528 Q1130 540 1120 610 Q960 628 800 610 Z" fill="#9A1E48" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
    <path d="M870 556 Q960 578 1050 556" fill="none" stroke="#5E0F2C" strokeWidth={8} strokeLinecap="round" />
    <path d="M826 560 Q840 540 870 538" fill="none" stroke="#E06A8E" strokeWidth={7} strokeLinecap="round" opacity={0.8} />
    {[[804, 604], [1116, 604]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${4 * Math.sin(t * 1.4 + i)})`}>
        <path d="M0 0 L-12 44 H12 Z" fill="#F2C14A" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      </g>
    ))}
  </g>
);
export const S3: React.FC<{t: number}> = ({t}) => {
  const on = ease.out(clamp01((t - T.outline) / 0.3));
  const e = t - T.gone;
  const flick = e < 0 ? 1 : e < 0.05 ? 0.25 : e < 0.1 ? 0.9 : e < 0.15 ? 0 : e < 0.21 ? 0.6 : e < 0.3 ? 0.15 : 0;
  const jitter = e > 0 && e < 0.3 ? (rand(Math.floor(e * 60)) - 0.5) * 26 : 0;
  const o = on * flick;
  const g = uid('c01d', 's3');
  return (
    <g>
      <g transform={zoomT(1.55, 960, 560)}>
      <SearchBeam t={t} id="c01-s3" dark={0.58} path={[{at: T.diamond, x: 320, y: 420, r: 270}, {at: 4.35, x: 960, y: 500, r: 330}, {at: 6.2, x: 985, y: 520, r: 340}]}>
        <NightSky t={t} id="c01-s3-sky" stars={50} />
        <rect x={0} y={0} width={1920} height={1080} fill="#170B30" opacity={0.6} />
        {[300, 1620].map((x) => <rect key={x} x={x - 60} y={140} width={120} height={800} rx={14} fill="#241446" stroke={OUT} strokeWidth={6} />)}
        <rect x={-50} y={940} width={2020} height={200} fill="#1C1036" stroke={OUT} strokeWidth={8} />
        <Cushion t={t} />
      </SearchBeam>
      <Glow id="s3cush" x={960} y={560} r={260} ry={120} color="#E06A8E" o={0.3} />
      {[[-150, 20], [150, 0]].map(([dx, dy], i) => <Sparkle key={i} x={960 + dx} y={560 + dy} r={12 + 6 * Math.sin(t * 4 + i)} o={0.6} color="#FFF6C8" />)}
      {/* the dashed glowing outline where the diamond should be — flickers out on «اختفت» */}
      {o > 0.01 && (
        <g transform={`translate(${960 + jitter} 412) scale(1.12)`} opacity={o}>
          <defs><filter id={g} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={12} /></filter></defs>
          <path d={DIAMOND_D} fill="#FFE066" opacity={0.12} />
          <path d={DIAMOND_D} fill="none" stroke="#FFD23A" strokeWidth={16} filter={`url(#${g})`} opacity={0.8} />
          <path d={DIAMOND_D} fill="none" stroke="#FFF2A8" strokeWidth={8} strokeDasharray="26 16" strokeLinejoin="round" strokeDashoffset={-t * 40} />
          <path d={DIAMOND_IN} fill="none" stroke="#FFE066" strokeWidth={5} strokeDasharray="14 12" opacity={0.7} />
        </g>
      )}
      </g>
      <CalendarCard t={t} at={T.years} x={1540} y={330} from={1} to={100} dur={0.9} label="سنة" id="c01-cal" />
      <NPill text="أكثر من 100 سنة" x={1540} y={548} size={48} kind="grey" id="c01-100" p={(t - T.years - 0.35) / 0.3} />
    </g>
  );
};

// =====================================================================================================================
// S4 — the cardboard suitcase: the beam finds it, the lid cracks, yellow light, the diamond peeks
// =====================================================================================================================
export const S4: React.FC<{t: number}> = ({t}) => {
  const z = moveTo(t, T.carton, 1.12, 1.2, 0.3);
  const open = ease.out(clamp01((t - T.carton) / 0.35));
  const jolt = kick(t, T.carton, 3.5, 14, 4);
  const [, dy] = move(t, T.carton + 0.05, [0, 470], [0, 300], 0.45, ease.out);
  const g = uid('c01c', 's4');
  cueSfx('sparkle', 'c01-diamond-peek', t >= T.carton + 0.1 && t < T.carton + 0.4, 1000, {at: T.carton + 0.1, hit: 0.2});
  return (
    <g transform={zoomT(z, 1000, 520)}>
      <SearchBeam t={t} id="c01-s4" dark={0.58} path={[{at: T.bag, x: 880, y: 250, r: 260}, {at: 6.8, x: 1000, y: 600, r: 340}, {at: 8, x: 1000, y: 580, r: 350}]}
        find={{at: T.case, x: 1160, y: 470}}>
        <NightSky t={t} id="c01-s4-sky" stars={50} />
        <rect x={-100} y={-100} width={2120} height={1300} fill="#120A24" opacity={0.6} />
        <rect x={-100} y={828} width={2120} height={400} fill="#2A1A3A" stroke={OUT} strokeWidth={8} />
        {Array.from({length: 10}, (_, i) => <line key={i} x1={i * 230 - 40} y1={832} x2={i * 230 - 160} y2={1100} stroke={OUT} strokeWidth={4} opacity={0.5} />)}
        <ellipse cx={1000} cy={834} rx={300} ry={24} fill="#000" opacity={0.45} />
        {/* the diamond (behind the case), peeking up when the lid cracks */}
        {open > 0 && <Art n="yellow-diamond" ar={1.245} x={1000} y={dy} h={180} rot={-6 * (1 - open)} id="c01-ydiamond" />}
        <g transform={`rotate(${jolt} 1000 830)`}>
          <Art n="cardboard-suitcase" ar={1.102} x={1000} y={595} h={470} id="c01-case" />
        </g>
      </SearchBeam>
      {/* the yellow light pouring out of the cracked lid (above the top edge only) */}
      {open > 0 && (
        <g style={{mixBlendMode: 'screen'}} opacity={open}>
          <defs>
            <linearGradient id={g} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#FFE066" stopOpacity={0.9} /><stop offset="1" stopColor="#FFE066" stopOpacity={0} /></linearGradient>
            <clipPath id={`${g}-c`}><rect x={400} y={-200} width={1200} height={578} /></clipPath>
          </defs>
          <g clipPath={`url(#${g}-c)`}>
            {[-3, -2, -1, 0, 1, 2, 3].map((i) => {
              const a = i * 0.2 + 0.05 * Math.sin(t * 2 + i), L = 520 + 80 * Math.sin(t * 3 + i * 2);
              const x0 = 1000 + i * 34;
              return <path key={i} d={`M${x0 - 16} 378 L${x0 + 16} 378 L${x0 + Math.sin(a + 0.07) * L} ${378 - Math.cos(a + 0.07) * L} L${x0 + Math.sin(a - 0.07) * L} ${378 - Math.cos(a - 0.07) * L} Z`} fill={`url(#${g})`} opacity={0.55} />;
            })}
          </g>
          <Glow id="s4seam" x={1000} y={378} r={280} ry={60} color="#FFE066" o={0.9} />
          <Glow id="s4gem" x={1000} y={dy} r={170} color="#FFD23A" o={0.7} />
        </g>
      )}
      <Glow id="s4warm" x={1000} y={600} r={330} ry={300} color="#FFB347" o={0.18} />
      {open > 0.3 && [0, 1, 2, 3].map((i) => (
        <Sparkle key={i} x={1000 + [-120, 90, -40, 150][i]} y={dy - 60 + [20, -40, -90, 30][i]} r={(14 + 10 * Math.sin(t * 6 + i)) * open} o={0.5 + 0.5 * Math.sin(t * 5 + i * 2)} color="#FFF6C8" />
      ))}
    </g>
  );
};

// =====================================================================================================================
// S5 — the deep sea: a cold beam finds the wreck; crosshair, chains, a padlock — «ممنوع»
// =====================================================================================================================
/** the plate's camera, applied to overlays so they stay glued to the painted seabed */
const plateCam = (t: number, at: number, dur: number, from: {x: number; y: number; s: number}, to: {x: number; y: number; s: number}) => {
  const k = ease.inOut(clamp01((t - at) / dur));
  const s = lerp(from.s, to.s, k), fx = lerp(from.x, to.x, k), fy = lerp(from.y, to.y, k);
  return `translate(${960 + (from.x - fx) * 1920 * s} ${540 + (from.y - fy) * 1080 * s}) scale(${s / from.s}) translate(-960 -540)`;
};
const Chain: React.FC<{x0: number; y0: number; x1: number; y1: number; p: number; id: string}> = ({x0, y0, x1, y1, p, id}) => {
  const L = Math.hypot(x1 - x0, y1 - y0), n = Math.floor(L / 44), ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
  return (
    <g>
      {Array.from({length: n}, (_, i) => {
        if (i / n > p) return null;
        const u = (i + 0.5) / n;
        return (
          <g key={`${id}${i}`} transform={`translate(${lerp(x0, x1, u)} ${lerp(y0, y1, u)}) rotate(${ang})`}>
            {i % 2 === 0
              ? <ellipse rx={30} ry={17} fill="none" stroke={OUT} strokeWidth={17} />
              : <rect x={-30} y={-5} width={60} height={10} rx={5} fill={OUT} />}
            {i % 2 === 0
              ? <ellipse rx={30} ry={17} fill="none" stroke="#A9A8C2" strokeWidth={8} />
              : <rect x={-27} y={-3} width={54} height={6} rx={3} fill="#C9C8DE" />}
          </g>
        );
      })}
    </g>
  );
};
export const S5: React.FC<{t: number}> = ({t}) => {
  const PF = {x: 0.5, y: 0.5, s: 1.05}, PT = {x: 0.56, y: 0.55, s: 1.16};
  const cam = plateCam(t, T.ship, 5.4, PF, PT);
  const shipP = ease.out(clamp01((t - T.found) / 0.4));
  const chainA = ease.out(clamp01((t - T.nobody) / 0.6)), chainB = ease.out(clamp01((t - T.nobody - 0.15) / 0.6));
  const ch = t - T.exact;
  const lock = t >= T.touch ? pressIn((t - T.touch) / 0.165) : null;
  cueSfx('stamp', 'c01-padlock', t >= T.touch && t < T.touch + 0.3, 1000, {at: T.touch, hit: 0.16});
  cueSfx('pop', 'c01-crosshair', t >= T.exact && t < T.exact + 0.3, 1000, {at: T.exact, hit: 0.1});
  const coins = [[640, 905], [760, 950], [905, 920], [1180, 945], [1300, 900], [1420, 960]];
  return (
    <g>
      <SearchBeam t={t} id="c01-s5" dark={0.55} color="#CFE8FF" src={{x: 2080, y: -220}}
        path={[{at: T.ship, x: 1500, y: 820, r: 240}, {at: T.billions, x: 980, y: 900, r: 330}, {at: T.found, x: 1000, y: 620, r: 470}, {at: 13.4, x: 1000, y: 630, r: 480}]}
        find={{at: T.found, x: 1060, y: 520}}>
        <PlateWorld t={t} src={`${SLUG}/bg/deep-sea-wreck.jpg`} id="c01-sea" look="natural" at={T.ship} dur={5.4} from={PF} to={PT} />
        <g transform={cam}>
          {coins.map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={16} ry={8} fill="#F2B728" stroke={OUT} strokeWidth={4} />)}
          {/* the wreck on the seabed, half sunk in silt */}
          <g opacity={0.35 + 0.65 * shipP}>
            <Art n="spanish-galleon" ar={1.136} x={1000} y={590} h={540} rot={8} filter="brightness(0.82) saturate(0.75)" id="c01-galleon" />
          </g>
          <path d="M700 840 Q820 770 1000 790 Q1180 770 1320 840 Q1180 880 1000 872 Q820 880 700 840 Z" fill="#3B3C74" stroke={OUT} strokeWidth={6} />
          <Chain x0={560} y0={960} x1={1440} y1={380} p={chainA} id="ca" />
          <Chain x0={1440} y0={960} x1={560} y1={380} p={chainB} id="cb" />
          {lock && (
            <g transform={`translate(1000 668) scale(${lock.s})`} opacity={lock.o}>
              <Art n="chained-padlock" ar={0.979} x={0} y={0} h={210} id="c01-lock" />
            </g>
          )}
        </g>
      </SearchBeam>
      <Glow id="s5ship" x={1000} y={590} r={420} ry={330} color="#9FE0FF" o={0.22 * (t < T.found ? 0 : ease.out(clamp01((t - T.found) / 0.4)))} />
      <PlateFx t={t} kind="dust" density={1.2} seed={3} color="#CFE8FF" />
      {/* six coin glints in the silt on «مليارات» */}
      {coins.map(([x, y], i) => {
        const e = t - T.billions - i * 0.08;
        if (e < 0) return null;
        const f = e < 0.15 ? e / 0.15 : Math.max(0.25, 1 - (e - 0.15) / 0.6);
        return <Sparkle key={i} x={x} y={y - 6} r={(26 + 8 * Math.sin(t * 6 + i)) * f} o={f} color="#FFE9A0" />;
      })}
      {/* «بالضبط» — a cyan crosshair snaps onto the wreck + a pin */}
      {ch >= 0 && (
        <g opacity={clamp01(ch / 0.1) * (1 - 0.6 * clamp01((t - T.touch) / 0.3))}>
          <circle cx={1000} cy={610} r={lerp(330, 210, ease.out(clamp01(ch / 0.35)))} fill="none" stroke="#57D9FA" strokeWidth={8} strokeDasharray="40 22" transform={`rotate(${ch * 30} 1000 610)`} />
          <circle cx={1000} cy={610} r={lerp(330, 210, ease.out(clamp01(ch / 0.35))) + 26} fill="none" stroke="#57D9FA" strokeWidth={3} opacity={0.6} />
          {[[0, -1], [0, 1], [-1, 0], [1, 0]].map(([dx, dy], i) => (
            <line key={i} x1={1000 + dx * 180} y1={610 + dy * 180} x2={1000 + dx * 260} y2={610 + dy * 260} stroke="#57D9FA" strokeWidth={9} strokeLinecap="round" />
          ))}
          {(() => {
            const [, py] = move(t, T.exact + 0.1, [0, 120], [0, 300], 0.3, ease.out);
            return (
              <g transform={`translate(1000 ${py})`} opacity={clamp01((ch - 0.1) / 0.1)}>
                <path d="M0 60 C-40 10 -46 -6 -46 -26 A46 46 0 1 1 46 -26 C46 -6 40 10 0 60 Z" fill="#57D9FA" stroke={OUT} strokeWidth={7} />
                <circle cx={0} cy={-26} r={17} fill="#0B2A3A" />
              </g>
            );
          })()}
        </g>
      )}
      <NPill text="ممنوع" x={1000} y={165} size={52} kind="red" id="c01-forbid" p={(t - T.touch - 0.12) / 0.3} />
    </g>
  );
};

// =====================================================================================================================
// S6 — the Welsh landfill: a tiny drive, buried by bags, the camera pulls back to the mountain, a glint inside
// =====================================================================================================================
const DRV = {x: 1500, y: 772};
const BAGS = [[-66, 6, -14], [64, 10, 12], [0, -36, 4], [-40, -70, -8], [48, -64, 16]];
export const S6: React.FC<{t: number}> = ({t}) => {
  const z = moveTo(t, T.tons - 0.15, 2.6, 1, 1.3);
  const k = (2.6 - z) / 1.6;
  const fx = lerp(DRV.x, 960, k), fy = lerp(DRV.y - 20, 540, k);
  const led = Math.sin(t * 7) > 0 ? '#5CF2FF' : '#14505C';
  const glow = ease.out(clamp01((t - T.half) / 0.4));
  return (
    <g>
      <g transform={`translate(960 540) scale(${z}) translate(${-fx} ${-fy})`}>
        <SearchBeam t={t} id="c01-s6" dark={0.6}
          path={[{at: T.drive, x: DRV.x, y: DRV.y - 10, r: 140}, {at: T.tons, x: DRV.x, y: DRV.y - 10, r: 150}, {at: 16.6, x: 1380, y: 640, r: 330}, {at: 17.35, x: 1140, y: 600, r: 340}, {at: 17.9, x: DRV.x, y: DRV.y - 40, r: 260}, {at: 20, x: DRV.x, y: DRV.y - 40, r: 270}]}>
          <PlateWorld t={t} src={`${SLUG}/bg/wales-landfill.jpg`} id="c01-land" look="natural" at={0} dur={1} from={{x: 0.5, y: 0.5, s: 1.0}} to={{x: 0.5, y: 0.5, s: 1.0}} />
          <ellipse cx={DRV.x} cy={DRV.y + 52} rx={190} ry={28} fill="#2A2430" opacity={0.8} />
          <HeroObject t={t} at={-1} draw={driveArt(led)} ar={0.7} x={DRV.x} y={DRV.y - 12} h={140} id="c01-drive" glow="#57D9FA" sparkles={2} float={false} />
          {BAGS.map(([dx, dy, r], i) => {
            const a = T.buried + i * 0.1;
            if (t < a) return null;
            const [, by] = move(t, a, [0, DRV.y + dy * 1.3 - 380], [0, DRV.y + dy * 1.3], 0.4, ease.in);
            const land = t > a + 0.4 ? kick(t, a + 0.4, 1, 18, 7) : 0;
            return (
              <g key={i} transform={`translate(${DRV.x + dx * 1.3} ${by}) rotate(${r + 8 * land}) scale(${1 + 0.06 * land} ${1 - 0.08 * land})`}>
                <Art n="trash-bag" ar={0.931} x={0} y={0} h={135} />
              </g>
            );
          })}
        </SearchBeam>
        {/* «نص مليار» — the drive glows cyan through the bags */}
        {glow > 0 && (
          <g>
            <Glow id="s6glow" x={DRV.x} y={DRV.y} r={90} color="#57D9FA" o={0.9 * glow} />
            <g opacity={0.55 * glow} style={{mixBlendMode: 'screen'}} transform={`translate(${DRV.x} ${DRV.y - 12})`}>{driveArt('#5CF2FF')(140)}</g>
          </g>
        )}
      </g>
      {glow > 0 && <Sparkle x={DRV.x} y={DRV.y - 20} r={(t - T.half < 0.2 ? 60 * (t - T.half) / 0.2 : 60 - 40 * clamp01((t - T.half - 0.2) / 0.8)) + 4 * Math.sin(t * 6)} o={1} color="#E8FBFF" />}
      <PlateFx t={t} kind="rain" density={0.8} seed={5} />
      <NPill text="أكثر من مليون طن زبالة" x={960} y={150} size={56} kind="grey" id="c01-tons" p={(t - T.tons - 0.1) / 0.3} />
      {t >= T.dollar && (() => {
        const [, py] = move(t, T.dollar, [0, 720], [0, 590], 0.4, ease.out);
        return <NPill text="أكثر من نص مليار $" x={DRV.x - 40} y={py} size={56} kind="gold" id="c01-half" p={(t - T.dollar) / 0.3} />;
      })()}
    </g>
  );
};

// =====================================================================================================================
// S7 + S8 — THE MOTIF: four lost-property tags; then the road to a fifth
// =====================================================================================================================
const TAGX = [1560, 1180, 800, 420];
const AMBER = '#D9771A';
const amberCss = [T.wait, T.wait + 0.12].map((a) => `[data-lb="text:stamp-${a}"] rect{fill:${AMBER};stroke:${AMBER}} [data-lb="text:stamp-${a}"] text{fill:${AMBER}}`).join(' ');
const FourTags: React.FC<{t: number}> = ({t}) => {
  const items = [
    {title: 'بيضة ذهب', art: {src: `${SLUG}/el/imperial-golden-egg.png`, ar: 0.619, h: 190}, back: 'رجعت ✔', tone: 'green' as const, at2: T.back},
    {title: 'ألماسة', art: {src: `${SLUG}/el/yellow-diamond.png`, ar: 1.245, h: 150}, back: 'رجعت ✔', tone: 'green' as const, at2: T.back + 0.12},
    {title: 'سفينة', art: {src: `${SLUG}/el/spanish-galleon.png`, ar: 1.136, h: 180}, back: 'ننتظرها', tone: 'gold' as const, at2: T.wait},
    {title: 'هارد ديسك', art: {draw: driveArt(), ar: 0.7, h: 180}, back: 'ننتظره', tone: 'gold' as const, at2: T.wait + 0.12},
  ];
  return (
    <>
      <style>{amberCss}</style>
      {items.map((it, i) => (
        <LostTag key={i} t={t} at={T.all + i * 0.12} x={TAGX[i]} y={600} s={0.72} id={`c01-tag${i}`} title={it.title} titleSize={74} art={it.art} string={150}
          stamps={[{text: 'ضايعة', tone: 'red', at: T.lost + i * 0.1}, {text: it.back, tone: it.tone, at: it.at2}]} />
      ))}
    </>
  );
};
export const S7: React.FC<{t: number}> = ({t}) => (
  <g>
    <NightSky t={t} id="c01-s7-sky" />
    <Bokeh t={t} n={22} seed={4} />
    <Glow id="s7" x={960} y={560} r={900} ry={420} color="#7A3FC8" o={0.35} />
    <FourTags t={t} />
  </g>
);

/** the fifth tag's art: a glowing gold orb with a «؟» that cracks and crumbles (crack, crumble 0..1) */
const orbArt = (t: number, crack: number, crumble: number) => (h: number) => {
  const r = h * 0.42, g = uid('c01orb', Math.round(h));
  const s = 1 - 0.85 * crumble;
  return (
    <g transform={`scale(${s})`} opacity={1 - crumble}>
      <defs>
        <radialGradient id={g} cx="0.4" cy="0.35" r="0.7"><stop offset="0" stopColor="#FFF3B8" /><stop offset="0.5" stopColor="#FFC928" /><stop offset="1" stopColor="#C77A06" /></radialGradient>
        <filter id={`${g}-b`} x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation={18} /></filter>
      </defs>
      <circle r={r * 1.25} fill="#FFC928" opacity={0.55 + 0.1 * Math.sin(t * 3)} filter={`url(#${g}-b)`} />
      <circle r={r} fill={`url(#${g})`} stroke={OUT} strokeWidth={8} />
      <path d={`M${-r * 0.6} ${-r * 0.45} Q${-r * 0.4} ${-r * 0.75} ${-r * 0.05} ${-r * 0.8}`} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.75} />
      <GlowText text="؟" x={0} y={6} size={Math.max(56, h * 0.6)} tone="white" id={`c01-orbq-${Math.round(h)}`} />
      {crack > 0 && (
        <g opacity={crack}>
          {['M0 -80 L-14 -30 L10 0 L-8 40 L6 86', 'M-10 -30 L-60 -10 L-90 20', 'M10 0 L58 18 L84 -8', 'M-8 40 L-50 60'].map((d, i) => (
            <path key={i} d={d} transform={`scale(${r / 95})`} fill="none" stroke="#3A1A00" strokeWidth={9} strokeLinecap="round" strokeDasharray="300" strokeDashoffset={300 * (1 - crack)} />
          ))}
        </g>
      )}
    </g>
  );
};

export const S8: React.FC<{t: number}> = ({t}) => {
  const k = moveTo(t, T.but, 0, 1, 0.7);
  return (
    <g>
      <NightSky t={t} id="c01-s7-sky" />
      <Bokeh t={t} n={22} seed={4} />
      <g transform={`translate(1900 560) scale(${1 - 0.28 * k}) translate(-1900 -560)`} opacity={1 - 0.45 * k}>
        <FourTags t={t} />
      </g>
      <JourneyPath t={t} at={T.but + 0.06} dur={0.56} x0={1800} y0={915} x1={500} y1={905} amp={28} waves={2} id="c01-road"
        stations={[{u: 0.04}, {u: 0.27}, {u: 0.5}, {u: 0.73}, {u: 1}]} />
      <LostTag t={t} at={T.one} x={480} y={500} s={0.8} id="c01-tag5" title="شي واحد" titleSize={74} string={140}
        art={{draw: orbArt(t, 0, 0), ar: 1, h: 220}} glow="#FFC928" stamps={[{text: 'ضايعة', tone: 'red', at: T.lost5}]} />
    </g>
  );
};

// =====================================================================================================================
// S9 ★ SIGNATURE — the searchlight sweeps again and again; the fifth tag's glowing contents pour away as gold dust
// =====================================================================================================================
const NG = 150;
const ORB = {x: 960, y: 472, r: 92}; // the art slot's centre on screen (tag at 960,565, art h 220)
export const S9: React.FC<{t: number}> = ({t}) => {
  const z = 1 + 0.25 * ease.inOut(clamp01((t - T.search) / 2.7));
  const crack = clamp01((t - T.never) / 0.12);
  const crumble = ease.in(clamp01((t - T.never - 0.1) / 0.5));
  const grains = Array.from({length: NG}, (_, i) => {
    const a = rand(i * 1.31) * Math.PI * 2, rr = Math.sqrt(rand(i * 2.77)) * ORB.r;
    const x0 = ORB.x + Math.cos(a) * rr, y0 = ORB.y + Math.sin(a) * rr;
    const rel = T.never + 0.08 + 0.45 * ((y0 - ORB.y + ORB.r) / (2 * ORB.r)) * 0.4 + 0.35 * rand(i * 5.1);
    const sz = 2.5 + 3.5 * rand(i * 3.9);
    let x: number, y: number, o: number;
    if (t < rel) return null;
    const e = t - rel;
    x = x0 + (rand(i * 8.3) - 0.5) * 140 * e + Math.sin(e * 9 + i) * 4;
    y = y0 + 30 * e + 0.5 * 1500 * e * e;
    o = 1;
    // «أبد» — the beam is gone: the dust swirls UP (it becomes the «؟» of the next shot)
    const s0 = T.ever - 0.1 + 0.3 * rand(i * 6.6);
    if (t > s0) {
      const u = clamp01((t - s0) / 0.95);
      const sx = 960 + Math.sin(u * 7 + i * 0.7) * (300 * (1 - u) + 30), sy = lerp(1120, 260, ease.out(u));
      const m = ease.inOut(clamp01((t - s0) / 0.25));
      x = lerp(x, sx, m); y = lerp(y, sy, m);
      o = 1 - 0.3 * u;
    }
    if (y > 1140) return null;
    return <circle key={i} cx={x} cy={y} r={sz} fill={i % 4 ? '#FFD23A' : '#FFF3B0'} opacity={o} />;
  });
  cueSfx('sparkle', 'c01-dust', t >= T.never + 0.1 && t < T.never + 0.4, 960, {at: T.never + 0.1, hit: 0.2});
  const g = uid('c01dust', 's9');
  return (
    <g transform={zoomT(z, 960, 480)}>
      <SearchBeam t={t} id="c01-s9" dark={0.92} off={T.ever}
        path={[{at: T.search, x: 160, y: 300, r: 260}, {at: 24.7, x: 960, y: 470, r: 300}, {at: T.sweep, x: 960, y: 470, r: 300}, {at: 25.02, x: 420, y: 520, r: 260}, {at: 25.16, x: 1500, y: 470, r: 260}, {at: 25.32, x: 520, y: 520, r: 260}, {at: 25.5, x: 960, y: 480, r: 320}, {at: 27, x: 960, y: 480, r: 320}]}>
        <NightSky t={t} id="c01-s9-sky" stars={40} />
        <rect x={-200} y={-200} width={2320} height={1480} fill="#0A0518" opacity={0.6} />
        <LostTag t={t} x={960} y={565} s={1} id="c01-tag5b" title="شي واحد" titleSize={74} string={150} swing={0}
          art={{draw: orbArt(t, crack, crumble), ar: 1, h: 220}} glow="#FFC928"
          stamps={[{text: 'ضايعة', tone: 'red', at: T.lost5}]} />
      </SearchBeam>
      {/* «أبد» — the verdict stamp stays lit after the beam clicks off */}
      {t >= T.ever && <g opacity={1}><Glow id="s9st" x={960} y={805} r={300} ry={90} color="#E23A4E" o={0.35} /><Stamp t={t} at={T.ever} text="ما راح يرجع ✖" x={960} y={805} size={74} rot={-6} color="#FF4B5E" /></g>}
      {/* the gold dust (luminous, over the dark) */}
      <defs><filter id={g} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={6} /></filter></defs>
      <g filter={`url(#${g})`} opacity={0.8}>{grains}</g>
      <g>{grains}</g>
    </g>
  );
};

// =====================================================================================================================
// S11 — «أنت!» on gold rays (AZTIKA in the hud) → «دراسة أمريكية»
// =====================================================================================================================
export const S11: React.FC<{t: number}> = ({t}) => {
  const k = moveTo(t, T.study, 0, 1, 0.4);
  return (
    <g>
      <Rays t={t} id="c01-rays" tone="gold" x={1260} y={520} />
      <Bokeh t={t} n={24} seed={7} />
      <g transform={`translate(1500 ${300 - 110 * k}) scale(${1 - 0.42 * k}) translate(-1500 -300)`}>
        <WordPop t={t} id="c01-you" y={300} size={150} right={1650} words={[{w: 'أنت!', at: T.you - 0.08, tone: 'gold'}]} />
      </g>
      <HeroObject t={t} at={T.study} draw={documentArt()} ar={0.74} x={1440} y={560} h={320} id="c01-doc" glow="#FFC928" enter="pop" />
      <NPill text="دراسة أمريكية" x={1440} y={800} size={48} kind="white" id="c01-study" p={(t - T.study - 0.2) / 0.3} />
    </g>
  );
};

// =====================================================================================================================
// S12 — an ordinary living room: a man searches the sofa; the calendar tears two and a half pages
// =====================================================================================================================
const Sofa: React.FC = () => (
  <g>
    <rect x={430} y={600} width={640} height={190} rx={40} fill="#2E6B8A" stroke={OUT} strokeWidth={9} />
    <rect x={392} y={680} width={96} height={190} rx={36} fill="#24587A" stroke={OUT} strokeWidth={9} />
    <rect x={1012} y={680} width={96} height={190} rx={36} fill="#24587A" stroke={OUT} strokeWidth={9} />
    <rect x={470} y={760} width={560} height={100} rx={26} fill="#3A7FA2" stroke={OUT} strokeWidth={9} />
    <path d="M460 630 Q520 612 600 618" stroke="#6FB2D2" strokeWidth={8} strokeLinecap="round" fill="none" />
    <rect x={430} y={860} width={20} height={14} fill={OUT} /><rect x={1050} y={860} width={20} height={14} fill={OUT} />
  </g>
);
const Pillow: React.FC<{x: number; y: number; r: number; c: string}> = ({x, y, r, c}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M-80 -60 Q0 -76 80 -60 Q94 0 80 60 Q0 74 -80 60 Q-94 0 -80 -60 Z" fill={c} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-56 -40 Q-60 0 -54 30" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.35} />
  </g>
);
const Dresser: React.FC<{t: number}> = ({t}) => {
  const dx = moveTo(t, T.things, 0, -70, 0.35);
  return (
    <g>
      <rect x={1520} y={600} width={300} height={270} rx={14} fill="#6A3E22" stroke={OUT} strokeWidth={9} />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${i === 1 ? dx : 0} 0)`}>
          <rect x={1540} y={620 + i * 82} width={260} height={68} rx={10} fill={i === 1 ? '#8A5430' : '#7A4A2A'} stroke={OUT} strokeWidth={7} />
          <rect x={1650} y={648 + i * 82} width={40} height={12} rx={6} fill="#F2C14A" stroke={OUT} strokeWidth={4} />
        </g>
      ))}
      <rect x={1600} y={560} width={70} height={40} rx={8} fill="#57D9FA" stroke={OUT} strokeWidth={6} opacity={0.9} />
      <path d="M1720 600 V540 Q1745 520 1770 540 V600 Z" fill="#E2A868" stroke={OUT} strokeWidth={6} />
    </g>
  );
};
const WallCalendar: React.FC<{t: number}> = ({t}) => {
  const X = 1690, Y = 250, w = 230, h = 220;
  const torn = (at: number, i: number) => {
    if (t < at) return <rect key={i} x={X - w / 2} y={Y - h / 2 + 56} width={w} height={h - 56} fill="#FFFFFF" stroke={OUT} strokeWidth={5} />;
    const e = t - at;
    if (e > 0.9) return null;
    const [mx, my] = move(t, at, [0, 0], [180 - i * 60, 420], 0.8, ease.in);
    return (
      <g key={i} transform={`translate(${mx} ${my}) rotate(${40 * e * (i ? -1 : 1)} ${X} ${Y})`} opacity={1 - clamp01((e - 0.6) / 0.3)}>
        <rect x={X - w / 2} y={Y - h / 2 + 56} width={w} height={h - 56} fill="#FFFFFF" stroke={OUT} strokeWidth={5} />
      </g>
    );
  };
  const halfA = t < T.half2 ? 0 : 34 * ease.out(clamp01((t - T.half2) / 0.25)) + 5 * Math.sin((t - T.half2) * 7) * Math.exp(-(t - T.half2) * 1.2) + 2 * Math.sin(t * 3);
  return (
    <g>
      <line x1={X} y1={Y - h / 2 - 40} x2={X} y2={Y - h / 2} stroke={OUT} strokeWidth={6} />
      <circle cx={X} cy={Y - h / 2 - 42} r={8} fill="#C9C5E0" stroke={OUT} strokeWidth={4} />
      <rect x={X - w / 2 + 6} y={Y - h / 2 + 8} width={w} height={h} rx={14} fill="#000" opacity={0.25} />
      {/* the page underneath, then the half-torn one, then two whole pages that tear off */}
      <rect x={X - w / 2} y={Y - h / 2 + 56} width={w} height={h - 56} rx={6} fill="#F2EEE4" stroke={OUT} strokeWidth={5} />
      <g transform={`rotate(${halfA} ${X - w / 2} ${Y - h / 2 + 56})`}>
        <path d={`M${X - w / 2} ${Y - h / 2 + 56} H${X + w / 2} V${Y + 20} L${X + 60} ${Y + 40} L${X} ${Y + 18} L${X - 50} ${Y + 44} L${X - w / 2} ${Y + 24} Z`} fill="#FFFFFF" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      </g>
      {torn(T.two + 0.15, 1)}
      {torn(T.two, 0)}
      <rect x={X - w / 2} y={Y - h / 2} width={w} height={64} rx={14} fill="#EF3B4E" stroke={OUT} strokeWidth={6} />
      {[-60, 60].map((d) => <rect key={d} x={X + d - 7} y={Y - h / 2 - 14} width={14} height={34} rx={7} fill="#2A2A3E" stroke={OUT} strokeWidth={3} />)}
    </g>
  );
};
export const S12: React.FC<{t: number}> = ({t}) => {
  const fly = t >= T.loses ? (() => {
    const [x, y] = move(t, T.loses, [930, 700], [240, 900], 0.75, ease.out);
    const arc = -260 * Math.sin(Math.PI * clamp01((t - T.loses) / 0.75));
    return {x, y: y + arc, r: 300 * ease.out(clamp01((t - T.loses) / 0.75))};
  })() : {x: 930, y: 700, r: 6 + 4 * Math.sin(t * 9) * clamp01((t - 30.4) / 0.3)};
  cueSfx('whoosh', 'c01-pillow', t >= T.loses && t < T.loses + 0.3, 600, {at: T.loses, hit: 0.2});
  const pose = t < T.loses - 0.1 ? 'think' : t < T.two ? 'up' : t < 33.6 ? 'shock' : 'think';
  const qo = 1 - clamp01((t - 31.9) / 0.3);
  const spill = t >= T.things + 0.2 ? Array.from({length: 5}, (_, i) => {
    const a = T.things + 0.2 + i * 0.06;
    if (t < a) return null;
    const [x, y] = move(t, a, [1600, 720], [1380 - i * 60, 862], 0.45, ease.in);
    const c = ['#F2C14A', '#57D9FA', '#E23A4E', '#FFFFFF', '#2BD17E'][i];
    return <rect key={i} x={x - 18} y={y - 14 - 60 * Math.sin(Math.PI * ease.out(clamp01((t - a) / 0.45)))} width={36} height={22} rx={8} fill={c} stroke={OUT} strokeWidth={5} transform={`rotate(${(t - a) * 200} ${x} ${y})`} />;
  }) : null;
  const zr = moveTo(t, T.room, 1.15, 1.4, 2.6);
  return (
    <g transform={zoomT(zr, 1700, 380)}>
      <RoomWorld t={t} id="c01-room" winX={160} winY={110} />
      <Sofa />
      <Pillow x={560} y={705} r={-8} c="#E2A868" />
      <Pillow x={fly.x} y={fly.y} r={fly.r} c="#C24A6A" />
      <Dresser t={t} />
      {spill}
      <StoryPerson t={t} x={1260} y={870} s={1.15} id="c01-man" role="man" pose={pose} flip />
      <WallCalendar t={t} />
      {qo > 0 && [[560, 560], [1670, 500], [1000, 560]].map(([x, y], i) => {
        const p = popRef((t - T.room - 0.2 - i * 0.15) / 0.3);
        return <g key={i} transform={`translate(${x} ${y + 6 * Math.sin(t * 2 + i)}) scale(${p.s})`} opacity={p.o * qo}><GlowText text="؟" x={0} y={0} size={72} tone="gold" id={`c01-q${i}`} /></g>;
      })}
      <NPill text="يومين ونص" x={1380} y={225} size={60} kind="gold" id="c01-days" p={(t - T.half2) / 0.3} />
      <NPill text="كل سنة" x={1380} y={312} size={56} kind="white" id="c01-yr" p={(t - T.year) / 0.3} />
    </g>
  );
};

// =====================================================================================================================
// S13 + S14 — the lineup: key · phone · remote → the remote is ✖ → a gold «؟» tile
// =====================================================================================================================
const KeyDraw: React.FC = () => (
  <g transform="rotate(-35)">
    <circle cx={-56} cy={0} r={44} fill="#FFC928" stroke={OUT} strokeWidth={9} />
    <circle cx={-56} cy={0} r={17} fill="#2A1660" stroke={OUT} strokeWidth={6} />
    <rect x={-16} y={-14} width={124} height={28} rx={10} fill="#FFC928" stroke={OUT} strokeWidth={9} />
    <path d="M60 14 V44 H78 V14 M90 14 V36 H104 V14" fill="#FFC928" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-80 -22 Q-64 -36 -44 -34" stroke="#FFF3B8" strokeWidth={7} strokeLinecap="round" fill="none" />
  </g>
);
const RemoteDraw: React.FC = () => (
  <g transform="rotate(18)">
    <rect x={-42} y={-100} width={84} height={200} rx={30} fill="#2E2A40" stroke={OUT} strokeWidth={9} />
    <circle cx={0} cy={-62} r={16} fill="#E23A4E" stroke={OUT} strokeWidth={5} />
    {[0, 1, 2].map((r) => [-18, 18].map((c) => <circle key={`${r}${c}`} cx={c} cy={-12 + r * 34} r={10} fill="#9A95B8" stroke={OUT} strokeWidth={4} />))}
    <path d="M-28 -88 Q-34 -40 -30 40" stroke="#6A6588" strokeWidth={6} strokeLinecap="round" fill="none" />
  </g>
);
const LX = [1600, 1185, 770], LY = 470, LR = 172;
const Frame: React.FC<{t: number; at: number; i: number; label: string; children: React.ReactNode; dim?: number; out?: number; mark?: number}> = ({t, at, i, label, children, dim = 0, out, mark}) => {
  if (t < at) return null;
  cueSfx('pop', `c01-frame${i}`, t >= at && t < at + 0.3, LX[i], {at, hit: 0.125});
  const q = popRef((t - at) / 0.3);
  const fo = flyOut(t, out, 0, 1, 0.3);
  if (fo.o <= 0) return null;
  const g = uid('c01fr', i);
  const mk = mark !== undefined && t >= mark ? pressIn((t - mark) / 0.165) : null;
  return (
    <g transform={`translate(${LX[i] + fo.dx} ${LY + fo.dy + 5 * Math.sin(t * 1.6 + i)}) scale(${q.s * (1 - 0.12 * dim)})`} opacity={q.o * fo.o * (1 - 0.3 * dim)}>
      <defs>
        <radialGradient id={g} cx="0.5" cy="0.4"><stop offset="0" stopColor="#4A2A9A" /><stop offset="1" stopColor="#1A0B40" /></radialGradient>
        <clipPath id={`${g}-c`}><circle r={LR - 8} /></clipPath>
      </defs>
      <circle r={LR + 26} fill="#FFC928" opacity={0.18 * (1 - dim)} />
      <circle r={LR} fill={`url(#${g})`} stroke={dim > 0.5 ? '#8A8DA6' : '#FFC928'} strokeWidth={9} />
      <g clipPath={`url(#${g}-c)`}>{children}</g>
      <circle r={LR} fill="#0A0618" opacity={0.62 * dim} />
      <GlowText text="؟" x={0} y={-LR - 52} size={64} tone={dim > 0.5 ? 'grey' : 'gold'} id={`c01-lq${i}`} />
      <NPill text={label} x={0} y={LR + 58} size={48} kind={dim > 0.5 ? 'grey' : 'white'} id={`c01-ll${i}`} p={(t - at - 0.12) / 0.3} />
      {mk && <g transform={`translate(${LR * 0.72} ${-LR * 0.72}) scale(${mk.s})`} opacity={mk.o}><Mark kind="cross" x={0} y={0} r={52} /></g>}
    </g>
  );
};
const LineupWorld: React.FC<{t: number}> = ({t}) => {
  const dim = ease.inOut(clamp01((t - T.imagine) / 0.4));
  return (
    <g>
      <NightSky t={t} id="c01-line-sky" />
      <Bokeh t={t} n={18} seed={9} />
      <Glow id="line" x={1210} y={500} r={760} ry={360} color="#7A3FC8" o={0.3} />
      <Frame t={t} at={T.key - 0.05} i={0} label="مفتاح" dim={dim}><KeyDraw /></Frame>
      <Frame t={t} at={T.phone - 0.05} i={1} label="جوال" dim={dim}><StoryPropIcon prop="phone" x={0} y={30} s={2.2} id="c01-phone" /></Frame>
      <Frame t={t} at={T.remote - 0.05} i={2} label="ريموت" mark={T.notRemote} out={T.notRemote + 0.22}><RemoteDraw /></Frame>
      <MysteryTile t={t} at={T.notRemote + 0.4} x={LX[2]} y={LY} w={290} h={230} id="c01-tile" />
    </g>
  );
};
// S13 · 34.76 · «مفتاح، جوال، ريموت»
export const S13: React.FC<{t: number}> = ({t}) => <LineupWorld t={t} />;
// S14 · 36.96 · «طيب تخيل إن اللي ضاع منك مو ريموت…»
export const S14: React.FC<{t: number}> = ({t}) => <LineupWorld t={t} />;

// S10 · 26.84 · «…ما راح يرجع أبد» → the home stage is born: the gold dust streams up into a BIG «؟» pillar
export const S10: React.FC<{t: number}> = ({t}) => {
  const AT = 26.9, BX = 960, BY = 920 - 230 - 12 - 145;
  const dust = Array.from({length: 70}, (_, i) => {
    const s0 = 26.8 + 0.35 * rand(i * 4.4), u = clamp01((t - s0) / 0.55);
    if (u <= 0 || u >= 1) return null;
    const k = ease.inOut(u);
    const x = lerp(960 + Math.sin(i * 1.9) * 420, BX, k) + Math.sin(u * 6 + i) * 30 * (1 - k), y = lerp(1100, BY, k);
    return <circle key={i} cx={x} cy={y} r={2.5 + 3 * rand(i * 2.1)} fill={i % 3 ? '#FFD23A' : '#FFF3B0'} opacity={1 - u * 0.6} />;
  });
  return (
    <g>
      <NightSky t={t} id="c01-s10-sky" />
      <Rays t={t} id="c01-s10-rays" tone="gold" x={BX} y={BY} />
      <GridFloor id="c01-s10-floor" t={t} y={920} />
      <Glow id="s10" x={BX} y={BY} r={420} color="#FFC928" o={0.45 * ease.out(clamp01((t - AT - 0.3) / 0.4))} />
      <MysteryPillar t={t} at={AT} x={BX} base={920} h={230} size={290} id="c01-pillar" />
      {dust}
    </g>
  );
};
