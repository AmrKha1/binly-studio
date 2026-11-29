// Custom shots for C01 «سلّم السرقات» — THE HOOK (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}>
// returning the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins
// the host). Reference: universe-claude shots-01 #1–#17 (payoff at 0 s, objects carried shot to shot, board born, «؟»).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, lerp, popRef, pressIn, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, GridFloor, nightFont, NightSky, NPill, RevealRing, Sparkle, WordPop} from '../../../kit/night';
import {Bokeh, Flash, HeroObject, Mark, punchT, Rays, Stamp} from '../../../kit/night-fx';
import {HoloRing, MoneyBag, NightCity} from '../../../kit/night-worlds';
import {Bill, MysteryBox, MysteryPillar} from '../../../kit/night-props';
import {Spotlight} from '../../../kit/night-story';
import {StairEntry, StairGame, stairCamT} from '../../../kit/night-game';
import {coinArt} from '../../../kit/night-objects';
import {minMoveDur, move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {EmptyFrame, Robber} from '../shared';
import {INK, OUT} from '../shared/util';

// ── cue times (voiceover; 0–7.7 s hand-timed + verified on an RMS map of voiceover.wav) ──────────────────────────────
const T = {
  sandwich: 0.0, //  «ساندويتش» (0.10–0.55)
  half: 0.6, //      «نصّه»
  eaten: 1.15, //    «مأكول»
  slam: 1.81, //     «طيّح»
  gang: 2.55, //     «عصابة» (RMS: 2.55, not 2.75)
  diamonds: 3.25, // «ألماس»
  world: 3.75, //    «في العالم»
  frames: 4.43, //   «وإطارات»
  empty: 5.05, //    «فاضية»
  hung: 5.5, //      «معلّقة»
  thirty: 6.85, //   «ثلاثين»
  wait: 7.76, //     «تنتظر»
  paintings: 8.3, // «لوحات»
  nobody: 9.0, //    «محد يدري»
  where: 9.9, //     «وينها»
  paper: 10.34, //   «وورقة»
  written: 10.9, //  «مكتوبة»
  hand: 11.62, //    «بخط اليد»
  took: 12.0, //     «طلّعت»
  billion: 12.6, //  «مليار دولار»
  bankSh: 13.68, //  «من»
  bank: 13.84, //    «بنك مركزي»
  night: 14.78, //   «ليلة»
  one: 15.24, //     «وحدة»
  half2: 15.8, //    «ونص ساعة»
  enough: 17.19, //  «كانت كافية»
  hgSh: 17.9, //     «عشان»
  vanish: 18.21, //  «يختفي»
  b15: 18.86, //     «مليار ونص»
  b15end: 19.44, //  «ونص»
  board: 20.0, //    «اليوم بنطلع»
  ladder: 21.14, //  «سلّم»
  biggest: 21.52, // «أكبر»
  heists: 22.06, //  «السرقات»
  history: 22.72, // «التاريخ»
  step: 23.24, //    «درجة»
  step2: 23.94, //   «درجة»
  each: 24.42, //    «وكل سرقة»
  bigger: 25.32, //  «أكبر»
  finally: 26.54, // «وبالأخير»
  reach: 27.42, //   «بنوصل»
  notCount: 28.75, // «ما تنحسب» (28.56–29.36)
  dollar: 29.36, //  «بالدولار»
  atAll: 29.9, //    «أصلاً»
  annoy0: 30.32, //  «وأتوقع»
  annoy: 31.3, //    «بتضايقك»
  more: 31.92, //    «أكثر منهم»
  them: 32.36, //    «منهم كلهم»
  all: 32.68, //     «كلهم»
  note: 33.1, //     «وملاحظة»
  numbers: 34.18, // «الأرقام»
  value: 35.44, //   «بقيمتها»
  time: 35.96, //    «وقت السرقة»
  unless0: 36.24, // (S14)
  unless: 36.7, //   «إلا إذا»
  otherwise: 37.94, // «كده»
  end: 38.1,
};

const SLUG = 'ar-biggest-heists';
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const AR = {sandwich: 1.461, hourglass: 0.578, truck: 1.339, bank: 1.035, bundles: 0.965, diamonds: 1.437, vault: 1};

// ── small local pieces ─────────────────────────────────────────────────────────────────────────────────────────────

/** a cut gem (diamond spilled on the floor): cyan facets, thick outline */
const Gem: React.FC<{x: number; y: number; r: number; rot?: number; o?: number}> = ({x, y, r, rot = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}>
    <path d={`M${-r} ${-r * 0.3} L${-r * 0.55} ${-r * 0.75} H${r * 0.55} L${r} ${-r * 0.3} L0 ${r} Z`} fill="#7FD8FF" stroke={OUT} strokeWidth={r * 0.16} strokeLinejoin="round" />
    <path d={`M${-r} ${-r * 0.3} H${r} M${-r * 0.3} ${-r * 0.3} L0 ${r} L${r * 0.3} ${-r * 0.3}`} fill="none" stroke="#2E8FC4" strokeWidth={r * 0.08} />
    <path d={`M${-r * 0.55} ${-r * 0.75} L${-r * 0.3} ${-r * 0.3} H${-r}`} fill="#E6FAFF" opacity={0.85} />
  </g>
);

/** a crumb of bread */
const Crumb: React.FC<{x: number; y: number; r: number; rot?: number; o?: number}> = ({x, y, r, rot = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}>
    <path d={`M${-r} 0 Q${-r * 0.8} ${-r} 0 ${-r * 0.9} Q${r} ${-r * 0.7} ${r * 0.9} ${r * 0.1} Q${r * 0.5} ${r} ${-r * 0.3} ${r * 0.8} Q${-r} ${r * 0.6} ${-r} 0 Z`} fill="#F3D9A0" stroke={OUT} strokeWidth={Math.max(2, r * 0.22)} strokeLinejoin="round" />
    <circle cx={-r * 0.2} cy={-r * 0.2} r={r * 0.18} fill="#C9A15C" />
  </g>
);

/** the gold STOPWATCH (code-drawn, hero finish via HeroObject draw): `ang` = red hand (deg from 12), `flash` 0..1 */
const stopwatchArt = (ang: number, flash = 0) => (h: number) => {
  const r = h * 0.4, cy = h * 0.08, g = uid('sw', `${Math.round(h)}`);
  const rad = ((ang - 90) * Math.PI) / 180;
  const sweep = Math.max(0, Math.min(359.9, ang));
  const large = sweep > 180 ? 1 : 0;
  const ex = Math.cos(rad) * r * 0.74, ey = Math.sin(rad) * r * 0.74 + cy;
  return (
    <g>
      <defs>
        <radialGradient id={`${g}-c`} cx="0.35" cy="0.3" r="0.85"><stop offset="0" stopColor="#FFF1B8" /><stop offset="0.35" stopColor="#FFD45A" /><stop offset="0.8" stopColor="#E9A90C" /><stop offset="1" stopColor="#A86F05" /></radialGradient>
        <radialGradient id={`${g}-d`} cx="0.45" cy="0.4" r="0.8"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#DCE0F0" /></radialGradient>
      </defs>
      {/* crown + side buttons */}
      <rect x={-h * 0.045} y={cy - r - h * 0.1} width={h * 0.09} height={h * 0.08} rx={h * 0.015} fill="#E9A90C" stroke={OUT} strokeWidth={h * 0.018} />
      <rect x={-h * 0.09} y={cy - r - h * 0.155} width={h * 0.18} height={h * 0.07} rx={h * 0.03} fill={`url(#${g}-c)`} stroke={OUT} strokeWidth={h * 0.018} />
      <g transform={`rotate(40 0 ${cy})`}><rect x={-h * 0.035} y={cy - r - h * 0.07} width={h * 0.07} height={h * 0.07} rx={h * 0.012} fill={`url(#${g}-c)`} stroke={OUT} strokeWidth={h * 0.016} /></g>
      <g transform={`rotate(-40 0 ${cy})`}><rect x={-h * 0.035} y={cy - r - h * 0.07} width={h * 0.07} height={h * 0.07} rx={h * 0.012} fill={`url(#${g}-c)`} stroke={OUT} strokeWidth={h * 0.016} /></g>
      {/* case */}
      <circle cx={0} cy={cy + h * 0.015} r={r} fill="#A86F05" stroke={OUT} strokeWidth={h * 0.026} />
      <circle cx={0} cy={cy} r={r} fill={`url(#${g}-c)`} stroke={OUT} strokeWidth={h * 0.026} />
      <circle cx={0} cy={cy} r={r * 0.84} fill={`url(#${g}-d)`} stroke={OUT} strokeWidth={h * 0.016} />
      {/* the half-hour already gone: a red wedge from 12 to the hand */}
      {sweep > 0.5 && <path d={`M0 ${cy} L0 ${cy - r * 0.8} A${r * 0.8} ${r * 0.8} 0 ${large} 1 ${Math.cos(rad) * r * 0.8} ${Math.sin(rad) * r * 0.8 + cy} Z`} fill="#E23A4E" opacity={0.22} />}
      {Array.from({length: 12}, (_, i) => {
        const a = (i / 12) * Math.PI * 2, big = i % 3 === 0;
        return <line key={i} x1={Math.sin(a) * r * (big ? 0.62 : 0.68)} y1={cy - Math.cos(a) * r * (big ? 0.62 : 0.68)} x2={Math.sin(a) * r * 0.77} y2={cy - Math.cos(a) * r * 0.77} stroke="#2A2240" strokeWidth={h * (big ? 0.02 : 0.011)} strokeLinecap="round" />;
      })}
      {/* red hand */}
      <line x1={-Math.cos(rad) * r * 0.12} y1={cy - Math.sin(rad) * r * 0.12} x2={ex} y2={ey} stroke="#E23A4E" strokeWidth={h * 0.022} strokeLinecap="round" />
      <circle cx={0} cy={cy} r={h * 0.03} fill="#E23A4E" stroke={OUT} strokeWidth={h * 0.01} />
      {/* glint + flash */}
      <path d={`M${-r * 0.66} ${cy - r * 0.42} A${r * 0.8} ${r * 0.8} 0 0 1 ${-r * 0.2} ${cy - r * 0.8}`} fill="none" stroke="#FFFFFF" strokeWidth={h * 0.022} strokeLinecap="round" opacity={0.85} />
      {flash > 0.01 && <circle cx={0} cy={cy} r={r} fill="#FFF6D8" opacity={0.75 * flash} />}
    </g>
  );
};

/** a glowing blue crypto coin (small, for the hourglass) */
const BlueCoin: React.FC<{x: number; y: number; r: number; s?: number; o?: number}> = ({x, y, r, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r={r * 1.5} fill="#57D9FA" opacity={0.28} />
    <circle r={r} fill="#2C8DE0" stroke={OUT} strokeWidth={r * 0.2} />
    <circle r={r * 0.62} fill="none" stroke="#BFF1FF" strokeWidth={r * 0.14} />
    <circle cx={-r * 0.32} cy={-r * 0.32} r={r * 0.22} fill="#FFFFFF" opacity={0.85} />
  </g>
);

/** an image with no hero finish (inside a foreignObject so Remotion waits for it) */
const Pic: React.FC<{src: string; x: number; y: number; h: number; ar: number; style?: React.CSSProperties}> = ({src, x, y, h, ar, style}) => (
  <foreignObject x={x - (h * ar) / 2} y={y - h / 2} width={h * ar} height={h}>
    <Img src={staticFile(src)} style={{width: h * ar, height: h, display: 'block', ...style}} />
  </foreignObject>
);

// ── S1 · 0.00 · «ساندويتش نصّه مأكول» — the payoff at frame 0: a harmless sandwich in a cold spotlight ─────────────
const SW = {x: 1150, y: 520, h: 440};
const BITE = {x: SW.x - (SW.h * AR.sandwich) / 2 + 0.27 * SW.h * AR.sandwich, y: SW.y - SW.h / 2 + 0.56 * SW.h};
export const S1: React.FC<{t: number}> = ({t}) => {
  const ring = clamp01((t - T.half) / 0.35);
  cueSfx('pop', 'c01-bite-ring', t >= T.half && t < T.half + 0.3, BITE.x, {at: T.half, hit: 0.12});
  const turn = Math.sin(t * 1.1) * 2.5;
  return (
    <>
      <NightSky t={t} id="c01s1" />
      <rect x={-20} y={-20} width={1960} height={1120} fill="#05030F" opacity={0.42} />
      <GridFloor id="c01s1f" t={t} />
      <Spotlight x={SW.x} y={900} top={-60} w={980} color="#CFE6FF" id="c01s1sp" />
      <HoloRing x={SW.x} y={880} rx={360} t={t} />
      <Bokeh t={t} n={14} color="#9FD8FF" seed={3} />
      {/* floating crumbs around it */}
      {Array.from({length: 7}, (_, i) => (
        <Crumb key={i} x={SW.x + (rand(i * 3 + 1) - 0.5) * 820 + Math.sin(t * 0.8 + i) * 12} y={SW.y + (rand(i * 7 + 2) - 0.5) * 520 + Math.cos(t * 0.9 + i * 2) * 14} r={7 + rand(i) * 7} rot={t * 30 + i * 50} o={0.75} />
      ))}
      <g transform={`rotate(${turn} ${SW.x} ${SW.y})`}>
        <HeroObject t={t} at={-0.12} src={EL('bitten-sandwich')} ar={AR.sandwich} x={SW.x} y={SW.y} h={SW.h} glow="#FFC46B" float={false} sparkles={4} id="c01-sand1" />
        {/* «نصّه» — a gold ring draws around the BITE */}
        {ring > 0 && (
          <g>
            <circle cx={BITE.x} cy={BITE.y} r={118} fill="none" stroke="#FFC928" strokeWidth={22} opacity={0.25} />
            <circle cx={BITE.x} cy={BITE.y} r={118} fill="none" stroke={OUT} strokeWidth={20} strokeLinecap="round" strokeDasharray={`${741 * ease.out(ring)} 800`} transform={`rotate(-90 ${BITE.x} ${BITE.y})`} />
            <circle cx={BITE.x} cy={BITE.y} r={118} fill="none" stroke="#FFD45A" strokeWidth={12} strokeLinecap="round" strokeDasharray={`${741 * ease.out(ring)} 800`} transform={`rotate(-90 ${BITE.x} ${BITE.y})`} />
          </g>
        )}
      </g>
      {/* «مأكول» — two crumbs fall off the bite */}
      {[0, 1].map((i) => {
        const at = T.eaten + i * 0.1;
        if (t < at) return null;
        const [cx, cy] = move(t, at, [BITE.x - 20 + i * 40, BITE.y + 60], [BITE.x - 60 + i * 110, 860], 0.45, ease.in);
        cueSfx('pop', `c01-crumb-${i}`, t >= at + 0.4 && t < at + 0.6, cx, {at: at + 0.45, hit: 0.02, gain: 0.7});
        return <Crumb key={i} x={cx} y={cy} r={14 - i * 3} rot={(t - at) * 400} />;
      })}
    </>
  );
};

// ── S2 · 1.81 · «طيّح أخطر عصابة ألماس في العالم» — the sandwich slams a diamond gang down ─────────────────────────
const backIn = (u: number) => u * u * (2.2 * u - 1.2); // a tiny lift (anticipation), then the slam accelerates
const LAND = {x: 1335, y: 720, h: 280};
const IMPACT = T.slam + minMoveDur(Math.hypot(LAND.x - SW.x, LAND.y - SW.y));
const GANG = [
  {x: 1030, dir: -1, d: 1},
  {x: 1215, dir: -1, d: 0},
  {x: 1455, dir: 1, d: 0, bag: true},
  {x: 1640, dir: 1, d: 1},
];
export const S2: React.FC<{t: number}> = ({t}) => {
  const [sx, sy] = move(t, T.slam, [SW.x, SW.y], [LAND.x, LAND.y], 0, backIn);
  const sh = moveTo(t, T.slam, SW.h, LAND.h, 0, backIn);
  const hit = t >= IMPACT;
  const rest = hit ? Math.sin(Math.min(1, (t - IMPACT) / 0.25) * Math.PI) * -18 : 0; // a small bounce after the hit
  const zoom = moveTo(t, T.world, 1, 1.09, 0.45);
  return (
    <g transform={`translate(${LAND.x} ${LAND.y}) scale(${zoom}) translate(${-LAND.x} ${-LAND.y})`}>
      <NightSky t={t} id="c01s2" />
      <rect x={-20} y={-20} width={1960} height={1120} fill="#0A1840" opacity={0.35} />
      <GridFloor id="c01s2f" t={t} />
      {/* the vault behind them */}
      <g opacity={0.42}>
        <HeroObject t={t} at={-5} src={EL('vault-door')} ar={AR.vault} x={1340} y={430} h={560} glow="#3A5BA8" float={false} shine={false} sparkles={0} id="c01-vault" />
      </g>
      <Spotlight x={1340} y={880} top={-60} w={1100} color="#BFD8FF" id="c01s2sp" o={0.7} />
      {/* the gang — topples like bowling pins away from the hit */}
      {GANG.map((r, i) => {
        const at = IMPACT + r.d * 0.09;
        const tilt = (r.d ? 34 : 24) * r.dir;
        const a = t < at ? 0 : moveTo(t, at, 0, tilt, 0.35, ease.out) - (t < at + 0.35 ? 0 : 4 * r.dir * Math.sin(clamp01((t - at - 0.35) / 0.3) * Math.PI)); // lean back + a small settle
        const rx = t < at ? r.x : moveTo(t, at, r.x, r.x + r.dir * (r.d ? 150 : 95), 0.5, ease.out); // they slide apart
        const hop = t < at ? 0 : -Math.sin(clamp01((t - at) / 0.4) * Math.PI) * 40;
        cueSfx('swish', `c01-rob-knock${i}`, t >= at && t < at + 0.1, rx, {at, hit: 0.05, gain: 0.6});
        return (
          <g key={i} transform={`translate(0 ${hop}) rotate(${a} ${rx} 836)`}>
            <Robber x={rx} y={836} s={0.84} t={t} id={`c01-rob${i}`} pose={t >= IMPACT - 0.1 ? 'shock' : 'idle'} flip={r.dir === 1} />
          </g>
        );
      })}
      {/* the gang's loot bag flies off in an arc (the diamonds spill from it on «ألماس») */}
      {t >= IMPACT && (() => {
        const [bx, by0] = move(t, IMPACT, [1440, 620], [1520, 790], 1.0, ease.inOut);
        const u = clamp01((t - IMPACT) / 1.0);
        const by = by0 - Math.sin(u * Math.PI) * 330;
        return (
          <g transform={`translate(${bx} ${by}) rotate(${u * 420})`}>
            <path d="M-50 40 Q-70 -20 -20 -46 L-30 -66 Q0 -54 30 -66 L20 -46 Q70 -20 50 40 Z" fill="#3A3448" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
            <path d="M-26 -50 H26" stroke="#FF5A6A" strokeWidth={6} strokeLinecap="round" />
            <rect x={-34} y={-24} width={10} height={44} rx={5} fill="#FFFFFF" opacity={0.2} />
          </g>
        );
      })()}
      {/* «ألماس» — diamonds spill across the floor */}
      {Array.from({length: 9}, (_, i) => {
        const at = T.diamonds + i * 0.04;
        if (t < at) return null;
        const tx = 1120 + rand(i * 5 + 3) * 640, ty = 860 + rand(i * 9 + 1) * 90;
        const [gx, gy0] = move(t, at, [1450, 760], [tx, ty], 0.5, ease.out);
        const u = clamp01((t - at) / 0.5);
        const gy = gy0 - Math.sin(u * Math.PI) * 120;
        return <Gem key={i} x={gx} y={gy} r={16 + rand(i) * 10} rot={(1 - u) * 300 + i * 20} />;
      })}
      <HeroObject t={t} at={T.diamonds} src={EL('loose-diamonds')} ar={AR.diamonds} x={1460} y={880} h={140} glow="#7FD8FF" float={false} sparkles={6} id="c01-diam" />
      {/* the sandwich, carried from S1, slams down on top */}
      <HeroObject t={t} at={-5} src={EL('bitten-sandwich')} ar={AR.sandwich} x={sx} y={sy + rest} h={sh} glow="#FFC46B" float={false} sparkles={hit ? 3 : 0} id="c01-sand2" />
      <NPill text="أخطر عصابة ألماس" x={1335} y={330} size={56} kind="red" id="c01-gang" p={(t - T.gang) / 0.3} />
      <Flash t={t} at={IMPACT} strength={0.32} />
    </g>
  );
};

// ── S3 + S4 · the museum wall — empty frames waiting for their paintings ──────────────────────────────────────────
type WallFrame = {x: number; y: number; w: number; h: number; painting: 'storm' | 'interior'; i: number};
const WALL: WallFrame[] = [
  {x: 960, y: 470, w: 560, h: 680, painting: 'storm', i: 1},
  {x: 290, y: 450, w: 420, h: 540, painting: 'interior', i: 0},
  {x: 1640, y: 470, w: 520, h: 440, painting: 'interior', i: 2},
];
const MuseumWall: React.FC<{t: number; spot: number; children?: React.ReactNode}> = ({t, spot, children}) => {
  const g = uid('c01wall', 'w');
  return (
    <g>
      <defs>
        <linearGradient id={`${g}-w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2E0714" /><stop offset="0.7" stopColor="#4E0F1F" /><stop offset="1" stopColor="#2A0610" /></linearGradient>
        <linearGradient id={`${g}-d`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2C0711" /><stop offset="1" stopColor="#14030A" /></linearGradient>
      </defs>
      <rect x={-1400} y={-700} width={4700} height={1590} fill={`url(#${g}-w)`} />
      {/* faint panelling between the frames */}
      {[-370, 625, 1300, 1975, 2600].map((px, k) => (
        <g key={k} opacity={0.5}>
          <rect x={px - 26} y={-700} width={52} height={1590} fill="#3A0815" />
          <rect x={px - 26} y={-700} width={8} height={1590} fill="#8A2A3C" opacity={0.6} />
        </g>
      ))}
      {/* dado rail + wainscot */}
      <rect x={-1400} y={890} width={4700} height={500} fill={`url(#${g}-d)`} />
      <rect x={-1400} y={872} width={4700} height={30} fill="#8E5A1E" stroke={OUT} strokeWidth={5} />
      <rect x={-1400} y={876} width={4700} height={7} fill="#E8B04A" opacity={0.7} />
      {WALL.map((f) => <Spotlight key={f.i} x={f.x} y={f.y + f.h / 2 + 160} top={-420} w={f.w * 1.5} color="#FFE2A8" id={`c01-wsp${f.i}`} o={spot * 0.55} />)}
      {/* dust motes drifting through the light */}
      {Array.from({length: 26}, (_, i) => {
        const f = WALL[i % 3];
        const px = f.x + (rand(i * 3 + 7) - 0.5) * f.w * 1.3 + Math.sin(t * 0.7 + i) * 18;
        const py = f.y - f.h / 2 - 60 + ((rand(i * 11) * 900 + t * (14 + rand(i) * 18)) % 980);
        return <circle key={i} cx={px} cy={py} r={2.5 + rand(i * 5) * 3.5} fill="#FFF1C9" opacity={0.35 * spot + 0.1} />;
      })}
      {children}
    </g>
  );
};
/** a frame hanging on its wire from a nail, swinging by `sway` degrees */
const Hung: React.FC<{f: WallFrame; sway: number; children: React.ReactNode}> = ({f, sway, children}) => {
  const nx = f.x, ny = f.y - f.h / 2 - 90;
  return (
    <g transform={`rotate(${sway} ${nx} ${ny})`}>
      <path d={`M${f.x - f.w * 0.3} ${f.y - f.h / 2 + 10} L${nx} ${ny} L${f.x + f.w * 0.3} ${f.y - f.h / 2 + 10}`} fill="none" stroke="#C9A15C" strokeWidth={4} />
      <circle cx={nx} cy={ny} r={9} fill="#E8B04A" stroke={OUT} strokeWidth={4} />
      {children}
    </g>
  );
};

export const S3: React.FC<{t: number}> = ({t}) => {
  const f = WALL[0];
  // «فاضية» — the ghost outline flickers once
  const fu = clamp01((t - T.empty) / 0.45);
  const ghost = fu > 0 && fu < 1 ? 1 - 0.75 * Math.abs(Math.sin(fu * 14)) * (1 - fu) : 1;
  // «معلّقة» — the frame sways 1.5° and settles
  const sw = t < T.hung ? 0 : 1.6 * Math.sin((t - T.hung) * 6.5) * Math.exp(-(t - T.hung) * 2.2);
  // a light glint sweeps the frame as it swings
  const gl = clamp01((t - T.hung) / 0.7);
  // «ثلاثين» — a cobweb draws itself into the canvas corner
  const web = ease.out(clamp01((t - T.thirty - 0.1) / 0.6));
  const B = Math.max(50, Math.min(110, Math.min(f.w, f.h) * 0.13));
  const cx = f.x + f.w / 2 - B, cy = f.y - f.h / 2 + B;
  const push = moveTo(t, T.frames, 1, 1.06, 3.2);
  return (
    <g transform={`translate(960 470) scale(${push}) translate(-960 -470)`}>
      <MuseumWall t={t} spot={1}>
        <Hung f={f} sway={sw}>
          <EmptyFrame t={t} x={f.x} y={f.y} w={f.w} h={f.h} id="c01-ef3" painting="storm" empty={1} ghost={ghost} />
          {gl > 0 && gl < 1 && (
            <rect x={f.x - f.w / 2 + (f.w + 200) * gl - 200} y={f.y - f.h / 2} width={70} height={f.h} fill="#FFF6D8" opacity={0.28 * Math.sin(gl * Math.PI)} transform={`skewX(-14)`} style={{mixBlendMode: 'screen'}} />
          )}
          {web > 0 && (
            <g opacity={0.75} stroke="#E8E4F4" strokeWidth={2.6} fill="none" strokeLinecap="round">
              {[0, 1, 2, 3, 4].map((k) => {
                const a = Math.PI / 2 + (k / 4) * (Math.PI / 2);
                const len = 190;
                return <line key={k} x1={cx} y1={cy} x2={cx + Math.cos(a) * len * web} y2={cy + Math.sin(a) * len * web} />;
              })}
              {[60, 110, 160].map((rr, k) => {
                const p = clamp01(web * 1.4 - k * 0.2);
                if (p <= 0) return null;
                const pts = [0, 1, 2, 3, 4].map((q) => {
                  const a = Math.PI / 2 + (q / 4) * (Math.PI / 2);
                  return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr];
                });
                const d = pts.map((pt, q) => (q === 0 ? `M${pt[0]} ${pt[1]}` : `Q${(pts[q - 1][0] + pt[0]) / 2 + 6} ${(pts[q - 1][1] + pt[1]) / 2 + 6} ${pt[0]} ${pt[1]}`)).join(' ');
                return <path key={k} d={d} strokeDasharray={`${400 * p} 400`} />;
              })}
            </g>
          )}
        </Hung>
      </MuseumWall>
      <NPill text="أكثر من ثلاثين سنة" x={960} y={905} size={50} kind="grey" id="c01-30y" p={(t - T.thirty) / 0.3} />
    </g>
  );
};

// S4 · 7.76 · «تنتظر لوحات محد يدري وينها» — pull back: three empty frames, a gold «؟» in each (right → left)
export const S4: React.FC<{t: number}> = ({t}) => {
  const z = moveTo(t, T.wait, 1.07, 0.72, 0.85);
  const spot = 1 - 0.5 * ease.inOut(clamp01((t - T.where) / 0.5));
  return (
    <g transform={`translate(960 470) scale(${z}) translate(-960 -470)`}>
      <MuseumWall t={t} spot={spot}>
        {WALL.map((f) => {
          const k = f.i === 2 ? 0 : f.i === 1 ? 1 : 2; // right → left (Arabic reading)
          const lit = ease.out(clamp01((t - T.paintings - k * 0.12) / 0.35));
          return (
            <Hung key={f.i} f={f} sway={Math.sin(t * 0.9 + f.i) * 0.25}>
              <EmptyFrame t={t} x={f.x} y={f.y} w={f.w} h={f.h} id={`c01-ef4-${f.i}`} painting={f.painting} empty={1} ghost={0.55 + 1.0 * lit} />
            </Hung>
          );
        })}
        <rect x={-1400} y={-700} width={4700} height={2000} fill="#05030F" opacity={0.3 * (1 - spot) * 2} />
        {WALL.map((f) => {
          const k = f.i === 2 ? 0 : f.i === 1 ? 1 : 2;
          const at = T.nobody + k * 0.28;
          if (t < at) return null;
          cueSfx('pop', `c01-q-${f.i}`, t >= at && t < at + 0.3, f.x, {at, hit: 0.125});
          const q = popRef((t - at) / 0.3);
          return (
            <g key={f.i} transform={`translate(${f.x} ${f.y}) scale(${q.s})`} opacity={q.o}>
              <GlowText text="؟" x={0} y={0} size={200} tone="gold" id={`c01-q${f.i}`} />
            </g>
          );
        })}
      </MuseumWall>
    </g>
  );
};

// ── S5 · 10.34 · «وورقة مكتوبة بخط اليد طلّعت مليار دولار» — the order writes itself under a banker's lamp ───────────
// the order, CODE-DRAWN (director: no Latin-looking scribbles): cream sheet with a torn edge, abstract wavy ink strokes that
// write themselves line by line RIGHT → LEFT (no letters), then a gold signature flourish. ar ≈ 0.78. draw(h) centred at 0,0.
const PAPER_AR = 0.78;
const INK_LINES = [0.62, 0.86, 0.8, 0.9, 0.74, 0.88, 0.56]; // line lengths (fraction of the writing width)
const paperArt = (write = 1, sign = 1, gold = 0) => (h: number) => {
  const w = h * PAPER_AR, g = uid('c01pap', `${Math.round(h)}`);
  const L = -w / 2, R = w / 2, Tp = -h / 2, B = h / 2;
  // torn bottom edge
  const tear = Array.from({length: 13}, (_, i) => {
    const x = R - (i / 12) * w;
    return `L${x.toFixed(1)} ${(B - (i % 2 ? h * 0.035 : 0) - rand(i * 3 + 1) * h * 0.02).toFixed(1)}`;
  }).join(' ');
  const left = w * 0.36, right = w * 0.36; // writing area: x from -left to +right
  const wave = (y: number, len: number, seed: number) => {
    // starts at the RIGHT and runs left: little humps like fast handwriting, no letters
    const x0 = right, x1 = right - (left + right) * len, n = Math.max(4, Math.round(len * 9));
    let d = `M${x0.toFixed(1)} ${y.toFixed(1)}`;
    for (let i = 1; i <= n; i++) {
      const xa = x0 + ((x1 - x0) * (i - 0.5)) / n, xb = x0 + ((x1 - x0) * i) / n;
      const amp = h * (0.012 + rand(seed + i) * 0.02) * (i % 2 ? -1 : 1);
      d += ` Q${xa.toFixed(1)} ${(y + amp).toFixed(1)} ${xb.toFixed(1)} ${(y + rand(seed * 7 + i) * h * 0.006).toFixed(1)}`;
    }
    return {d, len: Math.abs(x1 - x0) * 1.25};
  };
  const n = INK_LINES.length, lineH = (h * 0.56) / n;
  const sigD = `M${w * 0.28} ${h * 0.36} q${-w * 0.08} ${-h * 0.09} ${-w * 0.16} ${-h * 0.01} t${-w * 0.12} ${h * 0.02} q${-w * 0.06} ${-h * 0.07} ${-w * 0.1} ${h * 0.01} q${w * 0.18} ${h * 0.05} ${w * 0.36} ${-h * 0.02}`;
  return (
    <g transform="rotate(-4)">
      <defs>
        <linearGradient id={`${g}-p`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFFBEF" /><stop offset="0.6" stopColor="#F4E8CB" /><stop offset="1" stopColor="#E2CFA2" /></linearGradient>
        <filter id={`${g}-gl`} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation={h * 0.012} /></filter>
      </defs>
      <path d={`M${L} ${Tp} H${R} V${B - h * 0.02} ${tear} L${L} ${B - h * 0.02} Z`} fill={`url(#${g}-p)`} stroke={OUT} strokeWidth={h * 0.022} strokeLinejoin="round" />
      <path d={`M${R - w * 0.16} ${Tp} H${R} V${Tp + w * 0.16} Z`} fill="#E2CFA2" stroke={OUT} strokeWidth={h * 0.016} strokeLinejoin="round" />
      <path d={`M${L + w * 0.08} ${Tp + h * 0.04} H${R - w * 0.24}`} stroke="#FFFFFF" strokeWidth={h * 0.014} strokeLinecap="round" opacity={0.8} />
      <ellipse cx={-w * 0.22} cy={h * 0.2} rx={w * 0.14} ry={h * 0.06} fill="#D8C08C" opacity={0.35} />
      {INK_LINES.map((len, i) => {
        const p = clamp01(write * n - i);
        if (p <= 0) return null;
        const {d, len: L2} = wave(-h * 0.33 + i * lineH, len, i * 11 + 3);
        return <path key={i} d={d} fill="none" stroke="#24305E" strokeWidth={h * 0.011} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${L2 * p} ${L2 * 2}`} />;
      })}
      {sign > 0 && (
        <g>
          {gold > 0.01 && <path d={sigD} fill="none" stroke="#FFC928" strokeWidth={h * 0.04} strokeLinecap="round" opacity={0.7 * gold} filter={`url(#${g}-gl)`} strokeDasharray={`${w * 1.4 * sign} ${w * 3}`} />}
          <path d={sigD} fill="none" stroke={gold > 0.01 ? '#C98A12' : '#24305E'} strokeWidth={h * 0.016} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${w * 1.4 * sign} ${w * 3}`} />
        </g>
      )}
    </g>
  );
};
const PAPER = {x: 1060, y: 500, h: 560};
const Desk: React.FC<{t: number}> = ({t}) => {
  const g = uid('c01desk', 'd');
  const flick = 0.95 + 0.05 * Math.sin(t * 3.1);
  return (
    <g>
      <defs>
        <linearGradient id={`${g}-bg`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0E0820" /><stop offset="1" stopColor="#1C1032" /></linearGradient>
        <linearGradient id={`${g}-wd`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A361F" /><stop offset="1" stopColor="#22140B" /></linearGradient>
        <radialGradient id={`${g}-pool`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFD98A" stopOpacity={0.55} /><stop offset="1" stopColor="#FFD98A" stopOpacity={0} /></radialGradient>
        <linearGradient id={`${g}-sh`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3FD58F" /><stop offset="0.6" stopColor="#1B8A56" /><stop offset="1" stopColor="#0B5A36" /></linearGradient>
        <linearGradient id={`${g}-cone`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE7A8" stopOpacity={0.4} /><stop offset="1" stopColor="#FFE7A8" stopOpacity={0} /></linearGradient>
      </defs>
      <rect x={-200} y={-200} width={2320} height={1500} fill={`url(#${g}-bg)`} />
      {/* bookshelf silhouette behind */}
      <g opacity={0.55}>
        <rect x={1380} y={90} width={520} height={560} fill="#140A26" stroke="#2A1C46" strokeWidth={6} />
        {[0, 1, 2].map((r) => <rect key={r} x={1380} y={250 + r * 160} width={520} height={14} fill="#2A1C46" />)}
        {Array.from({length: 18}, (_, i) => <rect key={i} x={1395 + (i % 6) * 84} y={130 + Math.floor(i / 6) * 160 + rand(i) * 20} width={52} height={110 - rand(i) * 20} rx={6} fill={['#3A2A5E', '#2E4A6A', '#5A2E3E'][i % 3]} />)}
      </g>
      {/* the desk */}
      <path d="M-200 690 H2120 V1300 H-200 Z" fill={`url(#${g}-wd)`} />
      <rect x={-200} y={684} width={2320} height={12} fill="#9A6A3C" />
      <ellipse cx={900} cy={790} rx={780} ry={230} fill={`url(#${g}-pool)`} opacity={flick} />
      {/* the banker's lamp: green glass shade */}
      <path d={`M560 360 L330 800 H1100 Z`} fill={`url(#${g}-cone)`} opacity={0.55 * flick} />
      <ellipse cx={470} cy={800} rx={120} ry={28} fill="#7A5410" stroke={OUT} strokeWidth={6} />
      <rect x={455} y={430} width={30} height={370} fill="#D9A43A" stroke={OUT} strokeWidth={6} />
      <path d="M300 430 Q300 330 470 320 Q640 330 640 430 Z" fill={`url(#${g}-sh)`} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d="M330 400 Q350 345 470 338" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.45} />
      <rect x={296} y={424} width={348} height={16} rx={8} fill="#FFE7A8" stroke={OUT} strokeWidth={5} />
    </g>
  );
};
export const S5: React.FC<{t: number}> = ({t}) => {
  const write = ease.out(clamp01((t - T.paper - 0.04) / 1.2)); // first stroke by 10.45, the last line by 11.6
  const sign = ease.inOut(clamp01((t - T.hand) / 0.38));
  const lift = ease.out(clamp01((t - T.took) / 0.45));
  cueSfx('sparkle', 'c01-order-glow', t >= T.took && t < T.took + 0.3, PAPER.x, {at: T.took, hit: 0.2});
  const py = PAPER.y - 40 * lift;
  return (
    <>
      <Desk t={t} />
      <ellipse cx={PAPER.x} cy={PAPER.y + PAPER.h / 2 + 10} rx={260 - 30 * lift} ry={34} fill="#000" opacity={0.35 - 0.15 * lift} />
      <g transform={`translate(${PAPER.x} ${py}) scale(${1 + 0.05 * lift}) translate(${-PAPER.x} ${-py})`}>
        <g style={{filter: lift > 0.01 ? `drop-shadow(0 0 ${10 * lift}px #FFC928) drop-shadow(0 0 ${34 * lift}px rgba(255,201,40,0.7))` : undefined}}>
          <g transform={`translate(${PAPER.x} ${py})`}>{paperArt(write, sign, lift)(PAPER.h)}</g>
        </g>
        {lift > 0.05 && Array.from({length: 6}, (_, i) => {
          const tw = Math.max(0, Math.sin(t * (2.4 + rand(i) * 2) + i * 2.1));
          return <Sparkle key={i} x={PAPER.x + (rand(i * 7 + 2) - 0.5) * PAPER.h * PAPER_AR} y={py + (rand(i * 13 + 5) - 0.5) * PAPER.h} r={10 + 14 * tw} o={tw * lift} />;
        })}
      </g>
      <RevealRing t={t} at={T.billion} x={PAPER.x} y={py} r={360} />
      <NPill text="مليار $" x={1600} y={420} size={72} kind="gold" id="c01-1b" p={(t - T.billion) / 0.3} />
    </>
  );
};

// ── S6 · 13.68 · «من بنك مركزي في ليلة وحدة» — the paper slips into the bank, money streams into the truck ─────────
const BANK = {x: 900, y: 545, h: 580};
const TRUCK = {x: 1480, y: 800, h: 250};
export const S6: React.FC<{t: number}> = ({t}) => {
  // the paper from S5 flies in and slips under the bank door
  const [px, py] = move(t, T.bankSh, [PAPER.x, PAPER.y - 40], [BANK.x, 820], 0.48);
  const ps = moveTo(t, T.bankSh, 0.7, 0.1, 0.48);
  const pOut = 1 - clamp01((t - T.bankSh - 0.42) / 0.12);
  cueSfx('whoosh', 'c01-paper-fly', t >= T.bankSh && t < T.bankSh + 0.3, px, {at: T.bankSh, hit: 0.3});
  // the moon rises
  const [mx, my] = move(t, T.night - 0.1, [300, 420], [300, 200], 0.7, ease.out);
  const moonO = clamp01((t - T.night + 0.1) / 0.3);
  // the doors open: light spills out
  const door = ease.out(clamp01((t - T.one + 0.1) / 0.3));
  return (
    <>
      <NightSky t={t} id="c01s6" />
      {moonO > 0 && (
        <g opacity={moonO}>
          <circle cx={mx} cy={my} r={130} fill="#FFF1C4" opacity={0.18} />
          <path d={`M${mx - 40} ${my - 80} A90 90 0 1 0 ${mx - 40} ${my + 80} A70 70 0 1 1 ${mx - 40} ${my - 80} Z`} fill="#FFF1C4" stroke={OUT} strokeWidth={6} />
        </g>
      )}
      <NightCity t={t} id="c01s6c" base={900} />
      <rect x={-20} y={840} width={1960} height={260} fill="#120A26" />
      <rect x={-20} y={838} width={1960} height={6} fill="#B98BFF" opacity={0.6} />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={i * 360 - 40} y={955} width={180} height={12} rx={6} fill="#5A4A86" opacity={0.6} />)}
      <HeroObject t={t} at={-5} src={EL('bank-building')} ar={AR.bank} x={BANK.x} y={BANK.y} h={BANK.h} glow="#7FD8FF" float={false} sparkles={2} id="c01-bank" />
      {door > 0 && <ellipse cx={BANK.x} cy={812} rx={170 * door} ry={60 * door} fill="#FFE7A8" opacity={0.45} />}
      <HeroObject t={t} at={-5} src={EL('cash-truck')} ar={AR.truck} x={TRUCK.x} y={TRUCK.y} h={TRUCK.h} glow="#7CE07C" float={false} sparkles={0} id="c01-truck" />
      {/* «وحدة» — money streams along a curve into the truck */}
      {Array.from({length: 11}, (_, i) => {
        const at = T.one + i * 0.07;
        if (t < at) return null;
        const u = ease.inOut(clamp01((t - at) / 0.6));
        if (u >= 1) return null;
        const x0 = BANK.x + 40, y0 = 800, x1 = TRUCK.x - 120, y1 = TRUCK.y - 20, cx = (x0 + x1) / 2, cy = 520 - rand(i) * 80;
        const bx = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * cx + u * u * x1;
        const by = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * cy + u * u * y1;
        return <Bill key={i} x={bx} y={by} w={110} rot={-20 + u * 50 + rand(i * 3) * 30} tilt={0.6 + 0.4 * Math.cos(u * 9 + i)} />;
      })}
      <NPill text="بنك مركزي" x={BANK.x} y={215} size={50} kind="white" id="c01-bank-p" p={(t - T.bank) / 0.3} />
      {pOut > 0 && t >= T.bankSh && (
        <g transform={`translate(${px} ${py}) scale(${ps}) rotate(${(1 - ps) * -40}) translate(${-px} ${-py})`} opacity={pOut}>
          <g style={{filter: 'drop-shadow(0 0 16px #FFC928)'}} transform={`translate(${px} ${py})`}>{paperArt(1, 1, 1)(PAPER.h)}</g>
        </g>
      )}
    </>
  );
};

// ── S7 · 15.80 · «ونص ساعة بس… كانت كافية» — the gold stopwatch sweeps half a turn ────────────────────────────────
const handAngle = (t: number) => {
  const st = (t - T.half2 - 0.05) / (1.0 / 12);
  if (st <= 0) return 0;
  if (st >= 12) return 180;
  const k = Math.floor(st);
  return 15 * k + 15 * ease.out(clamp01((st - k) / 0.55));
};
export const S7: React.FC<{t: number}> = ({t}) => {
  for (const k of [0, 3, 6, 9]) {
    const at = T.half2 + 0.05 + k / 12;
    cueSfx('tick', `c01-sw-tick${k}`, t >= at && t < at + 0.1, 960, {at, hit: 0.02});
  }
  const flash = t < T.enough ? 0 : Math.exp(-(t - T.enough) / 0.14);
  return (
    <>
      <NightSky t={t} id="c01s7" />
      <Rays t={t} id="c01s7r" tone="violet" />
      <Bokeh t={t} n={18} color="#B98BFF" seed={7} />
      <HeroObject t={t} at={T.half2 - 0.12} draw={stopwatchArt(handAngle(t), flash)} ar={0.84} x={960} y={455} h={640} glow="#FFC928" id="c01-sw" sparkles={5} />
      <NPill text="نص ساعة" x={960} y={890} size={64} kind="gold" id="c01-half" p={(t - T.half2) / 0.3} />
    </>
  );
};

// ── S8 · 17.90 · «عشان يختفي مليار ونص» — blue coins pour through the hourglass and vanish ──────────────────────────
const HG = {x: 760, y: 520, h: 560};
const HGK = HG.h / (384 / AR.hourglass); // display scale of the art (384 px wide source)
const hgP = (ix: number, iy: number): [number, number] => [HG.x - (HG.h * AR.hourglass) / 2 + ix * HGK, HG.y - HG.h / 2 + iy * HGK];
const NECK = hgP(192, 322);
const PILE: [number, number][] = [
  [192, 292], [168, 288], [216, 288], [146, 270], [192, 268], [238, 270], [130, 248], [170, 246], [214, 246], [254, 248],
  [150, 226], [192, 224], [234, 226], [192, 204],
].map(([a, b]) => hgP(a, b));
export const S8: React.FC<{t: number}> = ({t}) => {
  const glint = clamp01((t - T.b15end) / 0.6);
  cueSfx('sparkle', 'c01-hg-glint', t >= T.b15end && t < T.b15end + 0.3, HG.x, {at: T.b15end, hit: 0.15});
  return (
    <>
      <NightSky t={t} id="c01s8" />
      <Rays t={t} id="c01s8r" tone="cyan" />
      <Bokeh t={t} n={18} color="#57D9FA" seed={11} />
      <HeroObject t={t} at={T.hgSh - 0.1} src={EL('golden-hourglass')} ar={AR.hourglass} x={HG.x} y={HG.y} h={HG.h} glow="#7FD8FF" float={false} sparkles={3} id="c01-hg" />
      {t >= T.hgSh && PILE.map(([x0, y0], i) => {
        const at = T.vanish + i * 0.085;
        if (t < at) {
          const q = popRef((t - T.hgSh - 0.15 - i * 0.015) / 0.3);
          return <BlueCoin key={i} x={x0} y={y0} r={15} s={q.s} o={q.o} />;
        }
        const d1 = minMoveDur(Math.hypot(NECK[0] - x0, NECK[1] - y0));
        const [ax, ay] = move(t, at, [x0, y0], NECK, 0, ease.in);
        const fall = t - at - d1;
        if (fall < 0) return <BlueCoin key={i} x={ax} y={ay} r={15} />;
        const fy = moveTo(t, at + d1, NECK[1], NECK[1] + 90, 0.26, ease.in);
        const u = clamp01(fall / 0.26);
        const burst = clamp01((fall - 0.2) / 0.35);
        return (
          <g key={i}>
            {u < 1 && <BlueCoin x={NECK[0]} y={fy} r={15} s={1 - 0.5 * u} o={1 - u * 0.6} />}
            {burst > 0 && burst < 1 && [0, 1, 2].map((k) => (
              <Sparkle key={k} x={NECK[0] + (k - 1) * 30 * ease.out(burst)} y={NECK[1] + 90 - 30 * ease.out(burst) + k * 8} r={14 * (1 - burst)} o={1 - burst} color={k === 1 ? '#FFFFFF' : '#9FE6FF'} />
            ))}
          </g>
        );
      })}
      {glint > 0 && glint < 1 && (
        <Sparkle x={hgP(150, 220)[0] + 60 * glint} y={hgP(150, 220)[1] - 20} r={34 * Math.sin(glint * Math.PI)} o={Math.sin(glint * Math.PI)} />
      )}
      <NPill text="مليار ونص $" x={1340} y={470} size={72} kind="gold" id="c01-15b" p={(t - T.b15) / 0.3} />
    </>
  );
};

// ── S9 + S10 · the board is born — the staircase of the biggest heists, the summit «؟» ──────────────────────────────
const BOARD: StairEntry[] = [
  {id: 'heathrow', label: '26 مليون £', at: 59.1, src: EL('plain-gold-bar'), ar: 1.242, glow: '#FFC928'},
  {id: 'fortaleza', label: '70 مليون $', at: 177.3, src: EL('cash-bales'), ar: 0.92, glow: '#9FE6FF'},
  {id: 'antwerp', label: 'أكثر من 100 مليون $', at: 226.94, src: EL('giant-diamond'), ar: 1.176, glow: '#7FD8FF'},
  {id: 'louvre', label: '100 مليون $', at: 305.72, src: EL('empress-crown'), ar: 0.942, glow: '#FFC928'},
  {id: 'gardner', label: '500 مليون $', at: 361.5, src: EL('empty-gold-frame'), ar: 1.145, glow: '#FFC928'},
  {id: 'baghdad', label: 'مليار $', at: 436.48, src: EL('cash-truck'), ar: 1.339, glow: '#7CE07C'},
  {id: 'bybit', label: 'مليار ونص $', at: 499.48, src: EL('crypto-coin-blue'), ar: 0.937, glow: '#7FD8FF'},
  {id: 'museum', label: '15 ألف قطعة', at: 625.25, src: EL('cuneiform-tablet'), ar: 0.987, glow: '#FFC928', twist: true},
];
const BP = {entries: BOARD, summitAt: T.ladder, topLabel: 'الأكبر', recapAt: 591.32};
// the StairGame layout (kit/night-game, Arabic: rising RIGHT → LEFT) — 7 steps + the summit
const STEP = (i: number) => ({x: 1660 - 250 * i, h: 110 + 62 * i + (i === 7 ? 37.2 : 0)});
const STEP_W = 232;
const GhostSteps: React.FC<{t: number; show: number; lit: (i: number) => number}> = ({t, show, lit}) => (
  <g>
    {Array.from({length: 8}, (_, i) => {
      const {x, h} = STEP(i);
      const o = clamp01(show * 8 - (7 - i) * 0.0 - i * 0.6);
      if (o <= 0) return null;
      const L = lit(i), top = 836 - h, r = 18;
      const d = `M${x - STEP_W / 2} 836 V${top + r} Q${x - STEP_W / 2} ${top} ${x - STEP_W / 2 + r} ${top} H${x + STEP_W / 2 - r} Q${x + STEP_W / 2} ${top} ${x + STEP_W / 2} ${top + r} V836`;
      return (
        <g key={i} opacity={o}>
          {L > 0 && <path d={d + ' Z'} fill="#1BC077" opacity={0.28 * L} />}
          {L > 0 && <path d={d} fill="none" stroke="#5BE3A0" strokeWidth={18} opacity={0.3 * L} />}
          <path d={d} fill="none" stroke={L > 0.5 ? '#5BE3A0' : '#B98BFF'} strokeWidth={8} strokeDasharray={L > 0.5 ? undefined : '26 16'} strokeLinecap="round" opacity={0.9} />
          {/* a soft breathing glow on the dashes */}
          <path d={d} fill="none" stroke="#B98BFF" strokeWidth={22} opacity={0.12 + 0.05 * Math.sin(t * 2 + i)} />
        </g>
      );
    })}
  </g>
);
export const S9: React.FC<{t: number}> = ({t}) => {
  const show = ease.out(clamp01((t - T.board) / 0.9));
  cueSfx('sparkle', 'c01-stairs-burst', t >= T.history && t < T.history + 0.3, 960, {at: T.history, hit: 0.15});
  return (
    <>
      <NightSky t={t} id="c01s9" />
      <g transform={stairCamT(t, BP)}>
        <GridFloor id="c01s9f" t={t} wide />
        <GhostSteps t={t} show={show} lit={() => 0} />
        <StairGame t={t} id="stairs" {...BP} />
        {/* «التاريخ» — sparkles burst along the dashed stairs */}
        {Array.from({length: 8}, (_, i) => {
          const at = T.history + i * 0.06;
          const u = clamp01((t - at) / 0.6);
          if (u <= 0 || u >= 1) return null;
          const {x, h} = STEP(7 - i);
          return [0, 1, 2].map((k) => (
            <Sparkle key={`${i}-${k}`} x={x + (k - 1) * 70 * ease.out(u)} y={836 - h - 30 - 80 * ease.out(u) + k * 14} r={28 * Math.sin(u * Math.PI)} o={1 - u} color={k === 1 ? '#FFE58A' : '#FFFFFF'} />
          ));
        })}
      </g>
      <WordPop t={t} id="c01-wp9" y={150} size={124} right={1660}
        words={[{w: 'سلّم', at: T.ladder}, {w: 'أكبر', at: T.biggest, tone: 'gold'}, {w: 'السرقات', at: T.heists}]} />
    </>
  );
};

// S10 · 23.24 · «درجة درجة، وكل سرقة أكبر من اللي قبلها» — the steps light up, a coin climbs and grows
const HOPS = [0, 2, 4, 6]; // steps the coin lands on
const coinStep = (i: number) => {
  const {x, h} = STEP(i);
  return [x, 836 - h] as [number, number];
};
const LANDS: number[] = HOPS.reduce<number[]>((acc, st, h) => {
  if (h === 0) return [T.each];
  const a = coinStep(HOPS[h - 1]), b = coinStep(st);
  return [...acc, acc[h - 1] + minMoveDur(Math.hypot(b[0] - a[0], b[1] - a[1]))];
}, []);
export const S10: React.FC<{t: number}> = ({t}) => {
  // camera: low and close on the bottom (right) steps, then it follows the coin up to the summit
  const k = moveTo(t, T.each + 0.1, 0, 1, 1.55);
  const cx = lerp(760, 60, k), sx = lerp(980, 760, k), z = lerp(0.82, 0.95, k) * (1 + 0.004 * Math.max(0, t - T.step));
  const lit = (i: number) => {
    const at = i < 4 ? T.step + i * 0.1 : T.step2 + (i - 4) * 0.1;
    return ease.out(clamp01((t - at) / 0.25));
  };
  for (let i = 0; i < 8; i++) {
    const at = i < 4 ? T.step + i * 0.1 : T.step2 + (i - 4) * 0.1;
    cueSfx('tick', `c01-step-lit${i}`, t >= at && t < at + 0.1, STEP(i).x, {at, hit: 0.05});
  }
  // the coin: lands on the lowest step, then hops two steps at a time, growing at every landing
  let node: React.ReactNode = null;
  if (t >= T.each - 0.35) {
    let at = T.each;
    let pos: [number, number] = coinStep(0);
    let stage = 0;
    if (t < T.each) {
      const [x0, y0] = coinStep(0);
      pos = [x0, moveTo(t, T.each - 0.35, y0 - 420, y0, 0.35, ease.in)];
    } else {
      for (let h = 1; h < HOPS.length; h++) {
        const from = coinStep(HOPS[h - 1]), to = coinStep(HOPS[h]);
        const d = minMoveDur(Math.hypot(to[0] - from[0], to[1] - from[1]));
        if (t < at + d) {
          const u = clamp01((t - at) / d);
          const [mx, my] = move(t, at, from, to, 0);
          pos = [mx, my - Math.sin(u * Math.PI) * 150];
          stage = h - 1;
          break;
        }
        at += d;
        pos = to;
        stage = h;
        cueSfx(h === HOPS.length - 1 ? 'coins' : 'tick', `c01-hop${h}`, t >= at && t < at + 0.1, to[0], {at, hit: 0.02});
      }
    }
    const q = popRef((t - LANDS[stage]) / 0.3);
    const sc = t >= LANDS[stage] ? q.s : 1;
    const [x, y] = pos;
    node = (
      <g transform={`translate(${x} ${y}) scale(${sc})`}>
        {stage === 0 && <g transform="translate(0 -58)">{coinArt('$')(115)}</g>}
        {stage === 1 && [0, 1, 2].map((c) => <g key={c} transform={`translate(${(c - 1) * 12} ${-44 - c * 30}) scale(1 0.45)`}>{coinArt('$')(130)}</g>)}
        {stage === 2 && [0, 1, 2, 3, 4].map((c) => <g key={c} transform={`translate(${(c % 2) * 14 - 7} ${-50 - c * 30}) scale(1 0.45)`}>{coinArt('$')(150)}</g>)}
        {stage === 3 && <MoneyBag x={0} y={0} s={1.6} />}
      </g>
    );
  }
  return (
    <>
      <NightSky t={t} id="c01s10" />
      <g transform={`translate(${sx} 836) scale(${z}) translate(${-cx} -836)`}>
        <GridFloor id="c01s10f" t={t} wide />
        <GhostSteps t={t} show={1} lit={lit} />
        <StairGame t={t} id="stairs" {...BP} />
        {node}
      </g>
      <WordPop t={t} id="c01-wp10" y={150} size={130} right={1500} words={[{w: 'أكبر', at: T.bigger, tone: 'gold'}]} />
    </>
  );
};

// ── S11 ★ · 26.54 · «وبالأخير بنوصل لسرقة ما تنحسب بالدولار أصلاً» — four teasers orbit the unpriced «؟» ─────────────
const ORB = {cx: 1235, cy: 560, rx: 505, ry: 190, tilt: (-9 * Math.PI) / 180};
const W0 = 0.55, W1 = 1.7;
const ramped = (tau: number, D = 0.8) => (tau <= 0 ? 0 : tau < D ? (tau * tau) / (2 * D) : tau - D / 2);
const orbPhase = (t: number) => W0 * (t - T.finally) + (W1 - W0) * ramped(t - T.atAll);
const PHI0 = Math.PI / 2 - W0 * (T.notCount - T.finally); // orbiter 0 is at the FRONT when its tag peels off
const orbAt = (t: number, i: number) => {
  const th = PHI0 + (i * Math.PI) / 2 + orbPhase(t);
  const ex = ORB.rx * Math.cos(th), ey = ORB.ry * Math.sin(th);
  return {
    x: ORB.cx + ex * Math.cos(ORB.tilt) - ey * Math.sin(ORB.tilt),
    y: ORB.cy + ex * Math.sin(ORB.tilt) + ey * Math.cos(ORB.tilt),
    d: Math.sin(th),
  };
};
const CORNERS: [number, number][] = [[-260, -220], [2180, -220], [2180, 1300], [-260, 1300]];
const ORBITERS = [
  {ar: AR.sandwich, h: 270, glow: '#FFC46B'},
  {ar: 0.82, h: 330, glow: '#FFC928'},
  {ar: PAPER_AR, h: 330, glow: '#FFC928'},
  {ar: 0.84, h: 340, glow: '#FFC928'},
];
const BOX = {x: ORB.cx, y: ORB.cy - 25, size: 440};
export const S11: React.FC<{t: number}> = ({t}) => {
  const push = moveTo(t, T.reach, 1, 1.03, 2.6);
  const peel0 = orbAt(T.notCount, 0);
  const tag0Start: [number, number] = [peel0.x + ORBITERS[0].h * ORBITERS[0].ar * 0.42, peel0.y - ORBITERS[0].h * 0.55];
  const tagHit: [number, number] = [BOX.x - 150, BOX.y + 60];
  const TC = T.notCount + minMoveDur(Math.hypot(tagHit[0] - tag0Start[0], tagHit[1] - tag0Start[1]));
  cueSfx('whoosh', 'c01-orbit-in', t >= T.finally && t < T.finally + 0.3, 960, {at: T.finally, hit: 0.3});
  cueSfx('wrong', 'c01-tag-x', t >= TC && t < TC + 0.3, tagHit[0], {at: TC, hit: 0.05});
  const grey = t >= T.dollar;
  const items = ORBITERS.map((o, i) => {
    const p = orbAt(t, i);
    const kIn = moveTo(t, T.finally + i * 0.07, 0, 1, 0.8);
    const sc = 0.78 + 0.32 * (p.d + 1) / 2;
    const x = lerp(CORNERS[i][0], p.x, kIn), y = lerp(CORNERS[i][1], p.y, kIn), s = lerp(1.6, sc, kIn);
    const bright = 0.6 + 0.4 * (p.d + 1) / 2;
    return {i, x, y, s, d: p.d, o, bright};
  });
  const draw = (it: (typeof items)[number]) => {
    const {i, x, y, s, o, bright} = it;
    const h = o.h * s;
    const tagOn = i !== 0 || t < T.notCount;
    const tq = grey && i !== 0 ? popRef((t - T.dollar - i * 0.05) / 0.3).s : 1;
    return (
      <g key={i} opacity={bright}>
        {i === 0 && <HeroObject t={t} at={-5} src={EL('bitten-sandwich')} ar={o.ar} x={x} y={y} h={h} glow={o.glow} float={false} sparkles={2} id="c01-o0" />}
        {i === 1 && <EmptyFrame t={t} x={x} y={y} w={h * o.ar} h={h} id="c01-o1" painting="storm" empty={1} ghost={1.2} />}
        {i === 2 && <HeroObject t={t} at={-5} draw={paperArt(1, 1, 1)} ar={o.ar} x={x} y={y} h={h} glow={o.glow} float={false} sparkles={2} id="c01-o2" />}
        {i === 3 && <HeroObject t={t} at={-5} draw={stopwatchArt(180)} ar={o.ar} x={x} y={y} h={h} glow={o.glow} float={false} sparkles={2} id="c01-o3" />}
        {tagOn && (
          <g transform={`translate(${x + h * o.ar * 0.42} ${y - h * 0.55}) scale(${tq})`}>
            <NPill text="$" x={0} y={0} size={62} kind={grey && i !== 0 ? 'grey' : 'gold'} id={`c01-tag${i}`} />
          </g>
        )}
      </g>
    );
  };
  const back = items.filter((it) => it.d < 0).sort((a, b) => a.d - b.d);
  const front = items.filter((it) => it.d >= 0).sort((a, b) => a.d - b.d);
  // the peeled tag flies at the «؟» and shatters
  let tag: React.ReactNode = null;
  if (t >= T.notCount && t < TC) {
    const [tx, ty] = move(t, T.notCount, tag0Start, tagHit, 0, ease.in);
    const u = clamp01((t - T.notCount) / (TC - T.notCount));
    tag = (
      <g transform={`translate(${tx} ${ty}) rotate(${u * -200}) scale(${1 + 0.35 * u})`}>
        <NPill text="$" x={0} y={0} size={62} kind="gold" id="c01-tagfly" />
      </g>
    );
  }
  const sh = clamp01((t - TC) / 0.55);
  const shards = sh > 0 && sh < 1 ? Array.from({length: 10}, (_, k) => {
    const a = (k / 10) * Math.PI * 2 + rand(k) * 0.5, dist = (70 + rand(k * 3) * 120) * ease.out(sh);
    const x = tagHit[0] + Math.cos(a) * dist, y = tagHit[1] + Math.sin(a) * dist + 60 * sh * sh;
    return <path key={k} d={`M${x} ${y - 14} L${x + 11} ${y + 9} L${x - 9} ${y + 6} Z`} fill={k % 2 ? '#FFD45A' : '#FFF1B8'} stroke={OUT} strokeWidth={3} opacity={1 - sh} transform={`rotate(${k * 47 + sh * 300} ${x} ${y})`} />;
  }) : null;
  const xq = t >= TC ? popRef((t - TC) / 0.3) : null;
  const xOut = 1 - clamp01((t - T.atAll + 0.1) / 0.2);
  const flare = clamp01((t - T.atAll) / 0.8);
  return (
    <>
      <NightSky t={t} id="c01s11" />
      <Rays t={t} id="c01s11r" tone="violet" x={BOX.x} y={BOX.y} />
      <Bokeh t={t} n={22} color="#B98BFF" seed={5} />
      <g transform={`translate(${BOX.x} ${BOX.y}) scale(${push}) translate(${-BOX.x} ${-BOX.y})`}>
        {/* the orbit path, faint */}
        <ellipse cx={ORB.cx} cy={ORB.cy} rx={ORB.rx} ry={ORB.ry} transform={`rotate(-9 ${ORB.cx} ${ORB.cy})`} fill="none" stroke="#FFD45A" strokeWidth={4} strokeDasharray="14 18" opacity={0.35 * clamp01((t - T.finally - 0.4) / 0.4)} />
        {back.map(draw)}
        {flare > 0 && flare < 1 && <circle cx={BOX.x} cy={BOX.y} r={200 + 260 * ease.out(flare)} fill="#FFC928" opacity={0.55 * (1 - flare)} />}
        <MysteryBox t={t} at={T.finally - 0.05} x={BOX.x} y={BOX.y} size={BOX.size} id="c01-summitbox" />
        <RevealRing t={t} at={T.atAll} x={BOX.x} y={BOX.y} r={420} tail />
        {front.map(draw)}
        {tag}
        {shards}
        {xq && xOut > 0 && <g transform={`translate(${tagHit[0]} ${tagHit[1]}) scale(${xq.s})`} opacity={xq.o * xOut}><Mark kind="cross" x={0} y={0} r={48} /></g>}
      </g>
      <Flash t={t} at={T.atAll} strength={0.42} />
    </>
  );
};

// ── S12 · 30.32 · «وأتوقع إنها بتضايقك أكثر منهم كلهم» — AZTIKA close to the viewer, the summit pillar glows ─────────
export const S12: React.FC<{t: number}> = ({t}) => {
  const pu = clamp01((t - T.all) / 0.35);
  const pulse = 1 + 0.09 * Math.sin(pu * Math.PI);
  return (
    <>
      <NightSky t={t} id="c01s12" />
      <Rays t={t} id="c01s12r" tone="violet" x={560} y={420} />
      <Bokeh t={t} n={20} color="#B98BFF" seed={9} />
      <GridFloor id="c01s12f" t={t} />
      <g transform={`translate(560 836) scale(${pulse}) translate(-560 -836)`}>
        {pu > 0 && pu < 1 && <circle cx={560} cy={540} r={200 + 140 * pu} fill="none" stroke="#FFD45A" strokeWidth={8} opacity={1 - pu} />}
        <MysteryPillar t={t} x={560} base={836} h={150} size={280} id="c01-pillar" />
      </g>
      <WordPop t={t} id="c01-wp12" y={140} size={128} right={1180} words={[{w: 'بتضايقك', at: T.annoy, tone: 'gold'}]} />
      <WordPop t={t} id="c01-wp12b" y={322} size={118} right={1180} words={[{w: 'أكثر', at: T.more}, {w: 'منهم كلهم', at: T.them}]} />
    </>
  );
};

// ── S13 · 33.10 · «وملاحظة صغيرة: الأرقام بنحسبها بقيمتها وقت السرقة» — a price tag on the money gets its rule ─────
const NOTE = {x: 360, y: 290};
const PIV = {x: 560, y: 470}; // the tag's string is tied to the bundles here
const Tag: React.FC<{t: number; sw: number; s?: number}> = ({t, sw, s = 1}) => {
  const fill = clamp01((t - T.value) / 0.3);
  const q = popRef((t - T.value) / 0.3);
  cueSfx('pop', 'c01-tag-fill', t >= T.value && t < T.value + 0.3, PIV.x + 330, {at: T.value, hit: 0.125});
  return (
    <g transform={`translate(${PIV.x} ${PIV.y}) scale(${s}) rotate(${sw})`}>
      <path d="M0 0 Q60 120 140 178" fill="none" stroke="#E8DCC0" strokeWidth={6} />
      <path d="M150 150 H520 Q545 150 545 175 V375 Q545 400 520 400 H150 L110 360 V190 Z" fill="#E9CF96" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
      <path d="M160 164 H515" stroke="#FFF4D6" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
      <circle cx={140} cy={178} r={14} fill="#2A1C46" stroke={OUT} strokeWidth={5} />
      {fill > 0 && (
        <g transform={`translate(330 222) scale(${q.s})`} opacity={q.o}>
          <g transform="translate(-125 0)">
            <circle r={40} fill="#FFD45A" stroke={OUT} strokeWidth={6} />
            <circle r={30} fill="#FFF6D8" />
            <path d="M0 0 V-21 M0 0 L15 9" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          </g>
          <text x={45} y={4} fontSize={60} fontFamily={nightFont()} fontWeight={900} textAnchor="middle" dominantBaseline="central" fill={INK}>بقيمتها</text>
        </g>
      )}
      <Stamp t={t} at={T.time} text="وقت السرقة" x={330} y={322} size={60} rot={-6} />
    </g>
  );
};
const tagSwing = (t: number) => (t < T.numbers ? 0 : -16 * Math.sin((t - T.numbers) * 5) * Math.exp(-(t - T.numbers) * 1.25)) + Math.sin(t * 1.3) * 1.2;
export const S13: React.FC<{t: number}> = ({t}) => {
  const nq = pressIn((t - T.note) / 0.165);
  cueSfx('pop', 'c01-note', t >= T.note && t < T.note + 0.2, NOTE.x, {at: T.note, hit: 0.1});
  cueSfx('swish', 'c01-tag-swing', t >= T.numbers && t < T.numbers + 0.3, PIV.x + 300, {at: T.numbers, hit: 0.2});
  return (
    <>
      <NightSky t={t} id="c01s13" />
      <Bokeh t={t} n={16} color="#FFC928" seed={13} />
      <GridFloor id="c01s13f" t={t} />
      <HeroObject t={t} at={T.note + 0.08} src={EL('money-bundles')} ar={AR.bundles} x={470} y={650} h={340} glow="#7CE07C" float={false} sparkles={3} id="c01-bundles" />
      <Tag t={t} sw={tagSwing(t)} />
      {t >= T.note && (
        <g transform={`translate(${NOTE.x} ${NOTE.y}) rotate(-5) scale(${nq.s})`} opacity={nq.o}>
          <rect x={-150} y={-105} width={300} height={210} rx={10} fill="#000" opacity={0.3} transform="translate(10 12)" />
          <rect x={-150} y={-105} width={300} height={210} rx={10} fill="#FFD84A" stroke={OUT} strokeWidth={8} />
          <rect x={-150} y={-105} width={300} height={44} rx={10} fill="#F2C230" />
          <text x={0} y={22} fontSize={64} fontFamily={nightFont()} fontWeight={900} textAnchor="middle" dominantBaseline="central" fill={INK}>ملاحظة</text>
          <circle cx={0} cy={-100} r={20} fill="#E23A4E" stroke={OUT} strokeWidth={6} />
          <circle cx={-6} cy={-106} r={6} fill="#FFFFFF" opacity={0.8} />
        </g>
      )}
    </>
  );
};

// ── S14 · 36.24 · «إلا إذا قلت غير كده» — the rule stays pinned; out on a punch-in (StripeWipe = C02's join) ─────────
export const S14: React.FC<{t: number}> = ({t}) => {
  const k = moveTo(t, T.unless0, 0, 1, 0.55);
  const fo = clamp01((t - T.unless0) / 0.3);
  const [px, py] = move(t, T.unless0, [PIV.x, PIV.y], [330, 250], 0.55);
  const ts = moveTo(t, T.unless0, 1, 0.8, 0.55);
  cueSfx('whoosh', 'c01-tag-pin', t >= T.unless0 && t < T.unless0 + 0.3, 600, {at: T.unless0, hit: 0.25});
  return (
    <g transform={punchT(t, T.end - 0.05, 560, 470)}>
      <NightSky t={t} id="c01s14" />
      <Rays t={t} id="c01s14r" tone="gold" x={560} y={470} />
      <rect x={-20} y={-20} width={1960} height={1120} fill="#0F062B" opacity={0.45} />
      <Bokeh t={t} n={16} color="#FFC928" seed={17} />
      {/* the money drops away and the note flies off; the tag stays as the pinned rule */}
      {fo < 1 && (
        <g opacity={1 - fo}>
          <g transform={`translate(0 ${160 * ease.in(fo)})`}>
            <HeroObject t={t} at={-5} src={EL('money-bundles')} ar={AR.bundles} x={470} y={650} h={340} glow="#7CE07C" float={false} sparkles={0} id="c01-bundles14" />
          </g>
          <g transform={`translate(${NOTE.x - 260 * ease.in(fo)} ${NOTE.y - 200 * ease.in(fo)}) rotate(${-5 - 30 * fo})`}>
            <rect x={-150} y={-105} width={300} height={210} rx={10} fill="#FFD84A" stroke={OUT} strokeWidth={8} />
            <text x={0} y={22} fontSize={64} fontFamily={nightFont()} fontWeight={900} textAnchor="middle" dominantBaseline="central" fill={INK}>ملاحظة</text>
          </g>
        </g>
      )}
      <g transform={`translate(${px} ${py}) scale(${ts}) translate(${-PIV.x} ${-PIV.y})`}>
        <Tag t={t} sw={tagSwing(t) * (1 - k)} />
        <circle cx={PIV.x} cy={PIV.y} r={22 * k} fill="#E23A4E" stroke={OUT} strokeWidth={6} />
      </g>
      <NPill text="إلا إذا قلت غير كده" x={620} y={690} size={46} kind="grey" id="c01-unless" p={(t - T.unless) / 0.3} />
    </g>
  );
};
