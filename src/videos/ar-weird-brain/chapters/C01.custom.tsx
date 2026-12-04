// Custom shots for C01 (builder-owned, AZTIKA) — THE HOOK «صوت غريب فوق المكان العالي».
// Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter
// provides them; NightShots joins, drifts and pins the host).
// SAFETY (owner rule): he stands upright, never leans, never near the edge in close-up; the height is shown by the CAMERA;
// «نط» only flickers INSIDE his head and is blown away when he STEPS BACK.
import React from 'react';
import {camAt, clamp01, ease, lerp, noise1, popRef, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, GridFloor, NPill, NightSky, RevealRing, Sparkle, WordPop, textWidth} from '../../../kit/night';
import {Bokeh, Bubble, Flash, Rays} from '../../../kit/night-fx';
import {HoloRing, StoryPerson, StoryProp} from '../../../kit/night-worlds';
import {MysteryBox, MysteryPillar} from '../../../kit/night-props';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {ArtIcon, BrainBoard, BrainBoardProps, GlitchTag, YouPerson, YouPose, socketXY} from '../shared';
import {OUT} from '../shared/util';
import boardJson from '../../../../videos/ar-weird-brain/board.json';

// ── cues (tools/cue.mjs) ─────────────────────────────────────────────────────────────────────────────────────────────
const T = {
  open: 0.0,        // «في شعور أكيد جاك مرة على الأقل»
  ripple: 0.45,     // «أكيد» 0.58
  crane: 2.25,      // «وانت واقف» 2.38
  gust: 3.0,        // «فوق مكان عالي» 3.68
  s2: 4.06,         // «سطح» 4.06
  roof: 4.0,
  bridge: 4.6,      // «جسر» 4.72
  balcony: 5.25,    // «بلكونة» 5.36
  tenth: 6.05,      // «في الدور العاشر» 6.38
  s3: 7.1,          // «وفجأة» 7.10 — near-silence
  stat: 7.6,        // «بدون أي سبب»
  voice: 8.85,      // «يطلع صوت» 8.94
  push: 9.9,        // «في راسك» 10.00
  s4: 10.7,
  jump: 10.8,       // «نط» 10.92
  flinch: 11.35,    // «وتنصدم» 11.46
  back: 12.9,       // «ترجع خطوة» 13.04
  door: 13.7,       // «لورا» 13.82
  s5: 14.12,
  palm: 14.15,
  bubble: 14.35,    // «وش فيني أنا؟» 14.46
  s6: 15.34,        // «لا، انت مو مجنون»
  tag: 15.36,
  crack: 16.15,     // «مو مجنون» 16.58
  s8: 18.7,         // «والعلماء درسوه» 18.80
  lean: 19.95,      // «وتفسيره» 20.10
  shock: 20.85,     // «بيصدمك» 20.98
  s9: 21.86,        // «بس هذا بنوصل له»
  fly: 22.8,        // «في آخر الفيديو» 23.10
  lock: 23.3,
  s10: 23.9,        // «قبله في تسعة …»
  ghost: 24.7,
  nine: 24.75,      // «تسعة» 24.85
  things: 25.12,    // «أشياء»
  weird: 25.58,     // «غريبة» 25.68
  zap: 26.52,       // «مخك» 26.62
  s11: 27.32,       // «تقريباً كل أسبوع» (أسبوع 28.16)
  pill: 27.8,
  walk: 28.6,       // «وانت عايش معها» 29.04
  dunno: 29.85,     // «ولا تدري» 30.28
  s12: 31.0,        // «وخلنا نبدا» (نبدا 31.31)
  sock1: 31.3,
  card: 32.4,
  flip: 33.0,       // «أمس» 33.18
  end: 33.48,
};

const W = 1920, H = 1080;
const GOLD = '#FCC018', RED = '#FF3B55', SKIN = '#16121F', HAIR = '#3A2A22', LEG = '#1A1838', TEAL = '#1B7F8C';
const PLATE = 'ar-weird-brain/bg/balcony-night.jpg';

// ── plate camera: the same maths as PlateWorld, so overlays (him, the head, the word) ride on the painted plate ─────
type PC = {s: number; fx: number; fy: number};
const plateOf = (c: {cx: number; cy: number; z: number}): PC => ({s: c.z, fx: c.cx, fy: c.cy});
const plateXf = (c: PC) => {
  const w = W * c.s, h = H * c.s;
  const left = Math.min(0, Math.max(W - w, W / 2 - c.fx * w)), top = Math.min(0, Math.max(H - h, H / 2 - c.fy * h));
  return {left, top, s: c.s, tr: `translate(${left.toFixed(1)} ${top.toFixed(1)}) scale(${c.s.toFixed(4)})`};
};
const toScreen = (c: PC, x: number, y: number): [number, number] => {
  const f = plateXf(c);
  return [f.left + x * f.s, f.top + y * f.s];
};
const Plate: React.FC<{t: number; c: PC; id: string; dx?: number; dy?: number}> = ({t, c, id, dx = 0, dy = 0}) => (
  <g transform={`translate(${dx} ${dy})`}>
    <PlateWorld t={t} src={PLATE} id={id} look="natural" at={0} dur={1} from={{x: c.fx, y: c.fy, s: c.s}} to={{x: c.fx, y: c.fy, s: c.s}} />
  </g>
);

// ── YouBack — «أنت» seen from BEHIND (looking out at the city): same build as YouPerson (feet 0,0, ≈ 410 tall at s 1) ──
const YouBack: React.FC<{t: number; id: string; x: number; y: number; s: number; flutter?: number}> = ({t, id, x, y, s, flutter = 0}) => {
  const g = uid('youback', id);
  const b = Math.sin(t * 2 + 1.3) * 3;
  const fl = flutter * Math.sin(t * 23) * 6;
  const Y = (v: number) => v + b;
  const arm = (sd: 1 | -1) => {
    const d = `M${sd * 70} ${Y(-212)} L${sd * 88} ${Y(-152)} L${sd * 90} ${Y(-98)}`;
    return (
      <g key={sd}>
        <path d={d} fill="none" stroke={OUT} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} fill="none" stroke={sd === 1 ? '#167280' : TEAL} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={sd * 90} cy={Y(-98)} r={20} fill={SKIN} stroke={GOLD} strokeWidth={5} />
      </g>
    );
  };
  const head = Y(-330);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <filter id={`${g}bl`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={9} /></filter>
      </defs>
      <ellipse cx={0} cy={4} rx={95} ry={14} fill="#000" opacity={0.3} />
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <rect x={sd === 1 ? 10 : -40} y={-112} width={30} height={102} rx={12} fill={LEG} stroke={OUT} strokeWidth={4} />
          <rect x={sd === 1 ? 6 : -44} y={-20} width={38} height={22} rx={10} fill="#F4F1EA" stroke={OUT} strokeWidth={5} />
        </g>
      ))}
      {arm(-1)}
      {arm(1)}
      <path d={`M-78 ${Y(-90)} Q-90 ${Y(-250)} -40 ${Y(-250)} H40 Q90 ${Y(-250)} 78 ${Y(-90)} Q0 ${Y(-70)} -78 ${Y(-90)} Z`} fill={TEAL} stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
      <path d={`M-78 ${Y(-104)} Q0 ${Y(-86)} 78 ${Y(-104)} L78 ${Y(-90)} Q0 ${Y(-70)} -78 ${Y(-90)} Z`} fill="#13606B" />
      {/* the hood lying on the back (flutters in the gust) */}
      <path d={`M-60 ${Y(-252)} Q${-70 + fl} ${Y(-196)} 0 ${Y(-186) + fl * 0.5} Q${70 + fl} ${Y(-196)} 60 ${Y(-252)} Z`} fill="#167280" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <rect x={30} y={Y(-232)} width={14} height={110} rx={7} fill="#FFFFFF" opacity={0.14} />
      <circle cx={0} cy={head} r={88} fill={GOLD} opacity={0.42} filter={`url(#${g}bl)`} />
      <circle cx={0} cy={head} r={78} fill={SKIN} stroke={GOLD} strokeWidth={8} />
      {/* back of the head: hair covers most of it */}
      <path d={`M-74 ${head + 8} Q-82 ${head - 86} 0 ${head - 84} Q82 ${head - 86} 74 ${head + 8} Q56 ${head + 40} 0 ${head + 42} Q-56 ${head + 40} -74 ${head + 8} Z`} fill={HAIR} stroke={OUT} strokeWidth={5} />
      <path d={`M-40 ${head - 58} Q-10 ${head - 74} 26 ${head - 64}`} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.25} />
    </g>
  );
};

// ── HeadGlass — his head turns to dark glass: red rim flicker + red sound ripples inside (plate coordinates) ───────────
const HeadGlass: React.FC<{t: number; id: string; cx: number; cy: number; r: number; glass: number; red: number; gold?: number; seed?: number}> = ({t, id, cx, cy, r, glass, red, gold = 0, seed = 1}) => {
  if (glass <= 0.01) return null;
  const g = uid('hglass', id);
  const flick = red > 0 ? 0.55 + 0.45 * Math.abs(noise1(t * 14, seed)) : 0;
  return (
    <g>
      <defs>
        <clipPath id={`${g}c`}><circle cx={cx} cy={cy} r={r - 4} /></clipPath>
        <radialGradient id={`${g}f`} cx="0.45" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#3A1030" />
          <stop offset="1" stopColor="#0A0612" />
        </radialGradient>
        <filter id={`${g}b`} x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation={10} /></filter>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill={`url(#${g}f)`} opacity={glass * 0.92} />
      <g clipPath={`url(#${g}c)`} opacity={glass}>
        {[0, 1, 2].map((i) => {
          const ph = (((t * 0.9 + i / 3) % 1) + 1) % 1;
          return <circle key={i} cx={cx} cy={cy} r={r * (0.1 + 0.95 * ph)} fill="none" stroke={RED} strokeWidth={5} opacity={(1 - ph) * 0.8 * red} />;
        })}
        <path d={`M${cx - r * 0.62} ${cy - r * 0.22} Q${cx - r * 0.5} ${cy - r * 0.7} ${cx - r * 0.05} ${cy - r * 0.74}`} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.35} />
      </g>
      {red > 0 && <circle cx={cx} cy={cy} r={r + 6} fill="none" stroke={RED} strokeWidth={16} opacity={0.7 * red * flick} filter={`url(#${g}b)`} />}
      {red > 0 && <circle cx={cx} cy={cy} r={r} fill="none" stroke={RED} strokeWidth={8} opacity={red * flick} />}
      {gold > 0 && <circle cx={cx} cy={cy} r={r} fill="none" stroke={GOLD} strokeWidth={8} opacity={gold} />}
    </g>
  );
};

/** a red RGB-split static line flickering once across the frame (screen coordinates) */
const StaticLine: React.FC<{t: number; at: number; y: number}> = ({t, at, y}) => {
  const u = (t - at) / 0.32;
  if (u < 0 || u > 1) return null;
  const on = noise1(t * 40, 3) > -0.3 ? 1 : 0.25;
  const o = (1 - u) * on;
  return (
    <g opacity={o}>
      <rect x={0} y={y - 3} width={W} height={6} fill={RED} />
      <rect x={-14} y={y - 11} width={W} height={3} fill="#57D9FA" opacity={0.7} />
      <rect x={18} y={y + 8} width={W} height={3} fill="#FF6FB5" opacity={0.7} />
      <rect x={320} y={y - 40} width={460} height={22} fill={RED} opacity={0.35} />
      <rect x={1180} y={y + 26} width={300} height={14} fill={RED} opacity={0.3} />
    </g>
  );
};

const heartbeat = (t: number, beats: number[]) => beats.reduce((m, b) => (t >= b ? Math.max(m, Math.exp(-(t - b) / 0.16)) : m), 0);

// ══ S1 · 0.00–4.06 · the balcony at night — he stands a step from the railing; the camera shows the height ═══════════
const cam1 = (t: number) => plateOf(camAt(t, [[T.open, 0.5, 0.6, 1.12], [T.crane, 0.49, 0.6, 1.17], [T.crane + 1.2, 0.42, 0.6, 1.45], [T.s2 + 0.5, 0.415, 0.6, 1.48]]));
export const S1: React.FC<{t: number}> = ({t}) => {
  const c = cam1(t);
  const f = plateXf(c);
  const wob = t > T.gust ? Math.exp(-(t - T.gust) * 1.4) : 0;
  const wx = 6 * Math.sin((t - T.gust) * 7) * wob, wy = 4 * Math.sin((t - T.gust) * 5.3) * wob;
  const [hx, hy] = toScreen(c, 1180, 960 - 330 * 1.24);
  const rp = clamp01((t - T.ripple) / 1.1);
  cueSfx('tease', 'c01-ripple', t >= T.ripple && t < T.ripple + 0.3, hx, {at: T.ripple, hit: 0.1});
  return (
    <g>
      <Plate t={t} c={c} id="c01p1" dx={wx} dy={wy} />
      <g transform={f.tr}>
        <YouBack t={t} id="c01yb" x={1180} y={960} s={1.24} flutter={wob} />
      </g>
      {rp > 0 && rp < 1 && <circle cx={hx} cy={hy} r={110 + 260 * ease.out(rp)} fill="none" stroke={RED} strokeWidth={6} opacity={0.55 * (1 - rp)} />}
      <PlateFx t={t} kind="dust" density={0.6} seed={4} />
      {/* the gust: white wind streaks sweep across */}
      {wob > 0.05 &&
        [0, 1, 2, 3, 4].map((i) => {
          const sx = moveTo(t, T.gust + i * 0.07, 2100, -500, 0.75, ease.inOut);
          const y = 260 + i * 130 + rand(i + 7) * 60;
          return <path key={i} d={`M${sx} ${y} q160 -14 320 0`} fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={0.35 * wob} />;
        })}
    </g>
  );
};

// ══ S2 · 4.06–7.10 · three high places → the tower, lit floor by floor to the tenth ═════════════════════════════════════
const Roof: React.FC = () => (
  <g>
    <rect x={-150} y={-150} width={300} height={300} fill="#2A1A63" />
    {[[-90, -96], [40, -110], [96, -60], [-30, -60]].map(([x, y], i) => <Sparkle key={i} x={x} y={y} r={7} o={0.8} />)}
    <path d="M-150 60 L150 40 L150 150 L-150 150 Z" fill="#3B2C6E" stroke={OUT} strokeWidth={6} />
    <path d="M-150 60 L150 40" stroke="#8C7BE0" strokeWidth={5} />
    {/* water tank on stilts */}
    <g transform="translate(70 -6)">
      <path d="M-18 40 L-24 80 M18 40 L24 80" stroke={OUT} strokeWidth={7} />
      <rect x={-34} y={-30} width={68} height={72} rx={10} fill="#6A5BB8" stroke={OUT} strokeWidth={6} />
      <path d="M-38 -30 Q0 -58 38 -30 Z" fill="#8C7BE0" stroke={OUT} strokeWidth={6} />
    </g>
    <g transform="translate(-60 64) scale(0.2)"><YouPerson t={0} id="c01ln-r" x={0} y={0} /></g>
  </g>
);
const Bridge: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-150} y={-150} width={300} height={300} fill="#24185A" />
    <rect x={-150} y={50} width={300} height={100} fill="#16306A" />
    {[-60, 60].map((x) => <rect key={x} x={x - 9} y={-90} width={18} height={150} fill="#4B3C8E" stroke={OUT} strokeWidth={5} />)}
    <path d="M-150 -10 Q-110 30 -60 -86 Q0 30 60 -86 Q110 30 150 -10" fill="none" stroke="#FFC928" strokeWidth={4} />
    <rect x={-150} y={20} width={300} height={16} fill="#3A2E78" stroke={OUT} strokeWidth={4} />
    {Array.from({length: 9}, (_, i) => <circle key={i} cx={-130 + i * 32} cy={28} r={4} fill="#FFE07A" opacity={0.6 + 0.4 * Math.sin(t * 3 + i)} />)}
    {Array.from({length: 6}, (_, i) => <rect key={i} x={-120 + i * 45} y={70 + (i % 2) * 22} width={26} height={4} fill="#FFC928" opacity={0.4} />)}
    <g transform="translate(-24 20) scale(0.17)"><YouPerson t={0} id="c01ln-b" x={0} y={0} /></g>
  </g>
);
const TowerSmall: React.FC = () => (
  <g>
    <rect x={-150} y={-150} width={300} height={300} fill="#24185A" />
    <rect x={-62} y={-150} width={124} height={300} fill="#3B2C6E" stroke={OUT} strokeWidth={6} />
    {Array.from({length: 12}, (_, i) => (
      <g key={i}>
        <rect x={-46} y={-140 + i * 24} width={22} height={13} fill={i === 3 ? '#FFE07A' : '#5A4AA0'} />
        <rect x={22} y={-140 + i * 24} width={22} height={13} fill={i % 3 === 0 ? '#FFC970' : '#5A4AA0'} />
      </g>
    ))}
    <rect x={62} y={-62} width={50} height={10} fill="#8C7BE0" stroke={OUT} strokeWidth={4} />
    <path d="M62 -86 H112 V-62" fill="none" stroke="#BFE6FF" strokeWidth={4} />
    <g transform="translate(86 -62) scale(0.12)"><YouPerson t={0} id="c01ln-t" x={0} y={0} /></g>
  </g>
);
const LINE = [
  {label: 'سطح', at: T.roof, x: 1480},
  {label: 'جسر', at: T.bridge, x: 960},
  {label: 'بلكونة', at: T.balcony, x: 440},
];
const Tower: React.FC<{t: number}> = ({t}) => {
  const u = ease.out(clamp01((t - T.tenth) / 0.4));
  if (u <= 0) return null;
  const x = 960, base = 836, fh = 64, w = 380, top = base - fh * 10;
  const hh = (base - top + 40) * u;
  const g = uid('tower', 'c01');
  return (
    <g>
      <defs>
        <clipPath id={`${g}c`}><rect x={0} y={base - hh - 10} width={W} height={hh + 10} /></clipPath>
        <filter id={`${g}b`} x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation={18} /></filter>
      </defs>
      <ellipse cx={x} cy={base} rx={w * 0.8} ry={30} fill="#B27CFF" opacity={0.35} filter={`url(#${g}b)`} />
      <g clipPath={`url(#${g}c)`}>
        <rect x={x - w / 2} y={top - 40} width={w} height={base - top + 40} fill="#33266A" stroke={OUT} strokeWidth={8} />
        <rect x={x - w / 2 + 10} y={top - 40} width={24} height={base - top + 40} fill="#FFFFFF" opacity={0.08} />
        <rect x={x - w / 2 - 14} y={top - 52} width={w + 28} height={20} fill="#4B3C8E" stroke={OUT} strokeWidth={6} />
        {Array.from({length: 10}, (_, i) => {
          const fy = base - fh * (i + 1);
          const lit = t >= T.tenth + 0.12 + i * 0.055;
          const top10 = i === 9;
          cueSfx('tick', `c01-floor-${i}`, lit && t < T.tenth + 0.3 + i * 0.055, x, {at: T.tenth + 0.12 + i * 0.055, hit: 0.02, gain: 0.7});
          return (
            <g key={i}>
              <line x1={x - w / 2} x2={x + w / 2} y1={fy} y2={fy} stroke={OUT} strokeWidth={3} opacity={0.6} />
              {[0, 1, 2, 3].map((k) => (
                <rect key={k} x={x - w / 2 + 28 + k * 86} y={fy + 14} width={56} height={34} rx={4} fill={lit ? (top10 ? GOLD : '#FFD98A') : '#4A3A8A'} opacity={lit ? 0.95 : 1} />
              ))}
            </g>
          );
        })}
      </g>
      {/* the tenth-floor balcony glows gold */}
      {t >= T.tenth + 0.62 && (() => {
        const k = popRef(clamp01((t - T.tenth - 0.62) / 0.3));
        const by = base - fh * 10 + 52;
        return (
          <g transform={`translate(${x + w / 2} ${by}) scale(${k.s})`} opacity={k.o}>
            <rect x={-10} y={-30} width={130} height={60} rx={14} fill={GOLD} opacity={0.4} filter={`url(#${g}b)`} />
            <rect x={0} y={0} width={110} height={14} fill="#8C7BE0" stroke={OUT} strokeWidth={5} />
            <path d="M0 -40 H110 V0" fill="none" stroke={GOLD} strokeWidth={6} />
            <path d="M36 -40 V0 M72 -40 V0" stroke={GOLD} strokeWidth={4} />
          </g>
        );
      })()}
    </g>
  );
};
export const S2: React.FC<{t: number}> = ({t}) => {
  const g = uid('lin', 'c01');
  const grow = ease.inOut(clamp01((t - T.tenth) / 0.4));
  return (
    <g>
      <NightSky t={t} id="c01s2sky" />
      <Bokeh t={t} n={14} color="#B27CFF" seed={2} />
      <GridFloor id="c01s2f" t={t} />
      <defs>
        <clipPath id={`${g}c`}><circle r={144} /></clipPath>
      </defs>
      <Tower t={t} />
      {LINE.map((it, i) => {
        const p = clamp01((t - it.at) / 0.3);
        if (p <= 0) return null;
        const q = popRef(p);
        const isBal = i === 2;
        const fo = !isBal && t > T.tenth ? ease.in(clamp01((t - T.tenth) / 0.25)) : 0;
        const dx = !isBal ? fo * (i === 0 ? 900 : 500) : 0, dy = -fo * 300;
        // the balcony frame flies to the tenth floor and dissolves into the tower
        const [bx, by] = isBal ? move(t, T.tenth, [it.x, 460], [1180, 210], 0.45) : [it.x + dx, 460 + dy];
        const sc = 1.4 * q.s * (isBal ? lerp(1, 0.32, grow) : 1);
        const op = q.o * (1 - fo) * (isBal ? 1 - clamp01((t - T.tenth - 0.3) / 0.25) : 1);
        if (op <= 0.01) return null;
        return (
          <g key={i} opacity={op}>
            <g transform={`translate(${bx} ${by}) scale(${sc})`}>
              <circle r={156} fill={GOLD} opacity={0.25} />
              <circle r={150} fill="#1E1840" stroke={GOLD} strokeWidth={8} />
              <g clipPath={`url(#${g}c)`}>{i === 0 ? <Roof /> : i === 1 ? <Bridge t={t} /> : <TowerSmall />}</g>
              <circle r={150} fill="none" stroke={OUT} strokeWidth={3} />
            </g>
            {!(isBal && t > T.tenth) && <NPill text={it.label} x={bx} y={by + 275} size={56} kind="white" id={`c01l${i}`} p={(t - it.at - 0.12) / 0.3} />}
          </g>
        );
      })}
      <NPill text="الدور العاشر" x={560} y={240} size={52} kind="gold" id="c01tenth" p={(t - T.tenth - 0.62) / 0.3} />
    </g>
  );
};

// ══ S3–S5 · the balcony again, closer: the voice, the whisper, the step back ══════════════════════════════════════════
const P0 = {x: 1400, y: 990, s: 1.1};
const P1 = {x: 1610, y: 1010, s: 1.16};
const youAt = (t: number) => {
  const [x, y] = move(t, T.back, [P0.x, P0.y], [P1.x, P1.y], 0.7);
  return {x, y, s: moveTo(t, T.back, P0.s, P1.s, 0.7)};
};
const headOf = (p: {x: number; y: number; s: number}) => ({cx: p.x, cy: p.y - 330 * p.s, r: 78 * p.s});
const camB = (t: number) =>
  plateOf(
    camAt(t, [
      [T.s3, 0.74, 0.6, 1.5],
      [T.push, 0.74, 0.6, 1.52],
      [T.s4, 0.729, 0.58, 1.95],
      [T.back, 0.729, 0.58, 2.0],
      [T.door + 0.1, 0.84, 0.6, 1.4],
      [T.s5, 0.84, 0.6, 1.42],
      [T.s6 + 0.3, 0.86, 0.56, 1.62],
    ]),
  );
const DoorGlow: React.FC<{o: number}> = ({o}) =>
  o > 0 ? (
    <g opacity={o}>
      <rect x={1745} y={0} width={175} height={1080} fill="#FFB547" opacity={0.28} />
      <rect x={1760} y={120} width={40} height={900} fill="#FFE2A8" opacity={0.25} />
    </g>
  ) : null;

const Balcony: React.FC<{t: number; poses: [number, YouPose][]; walk?: boolean; glass: number; red: number; gold: number; children?: React.ReactNode; jolt?: number}> = ({t, poses, walk, glass, red, gold, children, jolt = 0}) => {
  const c = camB(t);
  const f = plateXf(c);
  const p = youAt(t);
  const h = headOf(p);
  const beat = heartbeat(t, [T.back, T.back + 0.28, T.back + 1.0, T.back + 1.28, T.back + 2.0, T.back + 2.28]);
  const g = uid('chest', 'c01');
  return (
    <g>
      <Plate t={t} c={c} id="c01pb" />
      <g transform={f.tr}>
        <DoorGlow o={clamp01((t - T.door + 0.2) / 0.5)} />
        <g transform={`translate(${jolt} 0)`}>
          <YouPerson t={t} id="c01you" x={p.x} y={p.y} s={p.s} poses={poses} walk={walk} />
          <HeadGlass t={t} id="c01hg" cx={h.cx} cy={h.cy} r={h.r} glass={glass} red={red} gold={gold} />
          {beat > 0.01 && (
            <g>
              <defs><filter id={`${g}b`} x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation={14} /></filter></defs>
              <circle cx={p.x} cy={p.y - 175 * p.s} r={(40 + 30 * beat) * p.s} fill={GOLD} opacity={0.75 * beat} filter={`url(#${g}b)`} />
              <path transform={`translate(${p.x} ${p.y - 178 * p.s}) scale(${p.s * (0.9 + 0.25 * beat)})`} d="M0 18 C-30 -4 -26 -30 -10 -30 C-3 -30 0 -24 0 -20 C0 -24 3 -30 10 -30 C26 -30 30 -4 0 18 Z" fill={GOLD} stroke={OUT} strokeWidth={4} opacity={Math.min(1, beat * 1.6)} />
            </g>
          )}
          {children}
        </g>
      </g>
      <PlateFx t={t} kind="dust" density={0.5} seed={9} />
    </g>
  );
};

export const S3: React.FC<{t: number}> = ({t}) => {
  const glass = ease.out(clamp01((t - T.voice) / 0.5));
  const [sx, sy] = toScreen(camB(t), P0.x, P0.y - 330 * P0.s);
  cueSfx('tease', 'c01-voice', t >= T.voice && t < T.voice + 0.3, sx, {at: T.voice, hit: 0.15});
  return (
    <g>
      <Balcony t={t} poses={[[T.s3, 'idle']]} glass={glass} red={glass} gold={0} />
      <StaticLine t={t} at={T.stat} y={sy + 40} />
    </g>
  );
};

/** «نط» — a red whisper INSIDE his head: flickers 3×, then shatters into red dust blown off-frame when he steps back */
const Whisper: React.FC<{t: number; cx: number; cy: number; r: number}> = ({t, cx, cy, r}) => {
  const g = uid('whisp', 'c01');
  const wins: [number, number][] = [[T.jump, T.jump + 0.17], [T.jump + 0.25, T.jump + 0.4], [T.jump + 0.48, T.back]];
  const inWin = wins.find(([a, b]) => t >= a && t < b);
  const size = 140 / 1.97;
  const els: React.ReactNode[] = [];
  if (inWin) {
    const age = t - inWin[0];
    const split = age < 0.09 || noise1(t * 9, 5) > 0.7;
    const o = age < 0.06 ? age / 0.06 : 0.8 + 0.2 * noise1(t * 18, 2);
    els.push(
      <g key="w" opacity={o}>
        {split && <g opacity={0.6} transform="translate(-5 0)"><GlowText text="نط" x={cx} y={cy + 4} size={size} tone="cyan" id="c01wc" glow={0} /></g>}
        {split && <g opacity={0.6} transform="translate(5 0)"><GlowText text="نط" x={cx} y={cy + 4} size={size} tone="red" id="c01wm" glow={0} /></g>}
        <GlowText text="نط" x={cx} y={cy + 4} size={size} tone="red" id="c01w" />
      </g>,
    );
  }
  // the dust: the word breaks into red specks the wind carries off to the left
  const k = clamp01((t - T.back) / 1.0);
  if (k > 0 && k < 1) {
    for (let i = 0; i < 34; i++) {
      const a = rand(i * 3.1 + 1), b = rand(i * 7.7 + 2), c = rand(i * 5.3 + 3);
      const x0 = cx + (a - 0.5) * size * 1.3, y0 = cy + (b - 0.5) * size * 0.8;
      const d = ease.out(k);
      els.push(<circle key={i} cx={x0 - d * (260 + 520 * c)} cy={y0 + d * (b - 0.6) * 160} r={(2.5 + 4 * c) * (1 - k * 0.6)} fill={i % 3 ? RED : '#FF8A9A'} opacity={1 - k} />);
    }
  }
  return (
    <g>
      <defs><clipPath id={`${g}c`}><circle cx={cx} cy={cy} r={r * (t < T.back ? 0.98 : 6)} /></clipPath></defs>
      <g clipPath={`url(#${g}c)`}>{els}</g>
    </g>
  );
};

export const S4: React.FC<{t: number}> = ({t}) => {
  const p = youAt(t);
  const h = headOf(p);
  const red = 1 - ease.inOut(clamp01((t - T.back) / 0.5));
  const gold = ease.inOut(clamp01((t - T.back - 0.1) / 0.5));
  const jt = t - T.flinch;
  const jolt = jt > 0 ? -14 * Math.sin(jt * 30) * Math.exp(-jt * 9) : 0;
  const ring = clamp01(jt / 0.22);
  return (
    <Balcony t={t} poses={[[T.s4 - 1, 'idle'], [T.flinch, 'shock'], [T.back, 'walk'], [T.door - 0.05, 'idle']]} walk={t > T.back && t < T.door - 0.05} glass={1} red={red} gold={gold} jolt={jolt}>
      <Whisper t={t} cx={h.cx} cy={h.cy} r={h.r} />
      {jt > 0 && ring < 1 && <circle cx={h.cx} cy={h.cy} r={h.r * (1.05 + 0.6 * ease.out(ring))} fill="none" stroke="#FFFFFF" strokeWidth={9 * (1 - ring)} opacity={1 - ring} />}
    </Balcony>
  );
};

export const S5: React.FC<{t: number}> = ({t}) => {
  const c = camB(t);
  const h = headOf(youAt(t));
  const [hx, hy] = toScreen(c, h.cx, h.cy);
  return (
    <g>
      <Balcony t={t} poses={[[T.s5 - 1, 'idle'], [T.palm, 'facepalm']]} glass={1 - ease.inOut(clamp01((t - T.s5) / 0.5))} red={0} gold={1} />
      <Bubble t={t} at={T.bubble} lines={['وش فيني أنا؟']} x={hx - 470} y={hy - 210} tx={hx - 120} ty={hy - 40} size={68} />
    </g>
  );
};

// ══ S6 · 15.34–17.00 · the home stage: «مجنون؟» slaps on him — a gold sweep cracks it off ═════════════════════════════
export const S6: React.FC<{t: number}> = ({t}) => {
  const px = 820, base = 836, s = 0.95;
  const hy = base - 330 * s;
  const sw = clamp01((t - (T.crack - 0.12)) / 0.35);
  const swx = moveTo(t, T.crack - 0.12, 560, 1080, 0.35);
  const ck = clamp01((t - T.crack) / 0.2);
  const g = uid('sweep', 'c01');
  return (
    <g>
      <NightSky t={t} id="c01s6sky" />
      <Rays t={t} id="c01s6r" tone="violet" x={px} y={560} />
      <GridFloor id="c01s6f" t={t} />
      <HoloRing x={px} y={base} rx={260} t={t} />
      <YouPerson t={t} id="c01you6" x={px} y={base} s={s} poses={[[T.s6 - 1, 'idle'], [T.tag + 0.08, 'shock'], [T.crack + 0.2, 'cheer']]} />
      <GlitchTag t={t} id="c01gt" at={T.tag} x={px + 10} y={hy - 30} s={1.05} text="مجنون؟" rot={-10} out={T.crack + 0.18} />
      {ck > 0 && ck < 1 && <path d={`M${px - 120} ${hy - 60} l60 30 l-20 22 l70 18 l-16 26 l80 4`} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinejoin="round" opacity={1 - ck} />}
      {sw > 0 && sw < 1 && (
        <g>
          <defs><filter id={`${g}b`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={12} /></filter></defs>
          <path d={`M${swx - 60} ${hy - 220} L${swx + 30} ${hy - 220} L${swx - 90} ${hy + 140} L${swx - 180} ${hy + 140} Z`} fill={GOLD} opacity={0.75 * Math.sin(Math.PI * sw)} filter={`url(#${g}b)`} />
        </g>
      )}
      {t > T.crack + 0.2 && [0, 1, 2, 3, 4].map((i) => {
        const u = clamp01((t - T.crack - 0.2 - i * 0.06) / 0.5);
        const a = (i / 5) * Math.PI * 2 + 0.6;
        return <Sparkle key={i} x={px + Math.cos(a) * (140 + 50 * u)} y={hy - 40 + Math.sin(a) * (120 + 40 * u)} r={12 * Math.sin(Math.PI * u)} o={1} color="#FFE07A" />;
      })}
    </g>
  );
};

// ══ S8 · 18.70–21.86 · three scientists study the pillar — the «؟» flashes, they jump back ═════════════════════════════
const SCI: {x: number; flip: boolean; prop: StoryProp; at: number; hair?: 'short' | 'bun' | 'bald'}[] = [
  {x: 1110, flip: true, prop: 'clipboard', at: T.s8, hair: 'short'},
  {x: 640, flip: false, prop: 'book', at: T.s8 + 0.15, hair: 'bald'},
  {x: 420, flip: false, prop: 'pen', at: T.s8 + 0.3, hair: 'bun'},
];
export const S8: React.FC<{t: number}> = ({t}) => {
  const bx = 900, by = 836 - 300 - 110 - 12;
  const glow = clamp01((t - T.lean) / 0.85);
  const g = uid('qglow', 'c01');
  return (
    <g>
      <g transform="translate(900 600) scale(1.08) translate(-900 -600)">
        <NightSky t={t} id="c01s8sky" />
        <Rays t={t} id="c01s8r" tone="violet" x={bx} y={500} />
        <GridFloor id="c01s8f" t={t} />
        <MysteryPillar t={t} x={bx} id="c01s8p" />
        {glow > 0 && (
          <g>
            <defs><filter id={`${g}b`} x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation={30} /></filter></defs>
            <circle cx={bx} cy={by} r={150 + 30 * glow} fill="#FFE07A" opacity={(0.15 + 0.5 * glow) * (0.9 + 0.1 * Math.sin(t * 9))} filter={`url(#${g}b)`} />
          </g>
        )}
        {SCI.map((sc, i) => {
          const p = clamp01((t - sc.at) / 0.3);
          if (p <= 0) return null;
          const q = popRef(p);
          cueSfx('pop', `c01-sci-${i}`, t >= sc.at && t < sc.at + 0.3, sc.x, {at: sc.at, hit: 0.125});
          const dir = sc.x > bx ? 1 : -1;
          const lean = -dir * 7 * ease.inOut(clamp01((t - T.lean) / 0.5));
          const jt = t - T.shock;
          const out = moveTo(t, T.shock, 0, 80, 0.4, ease.out);
          const hop = jt > 0 && jt < 0.4 ? -50 * Math.sin((Math.PI * jt) / 0.4) : 0;
          const rot = jt > 0 ? lean * (1 - clamp01(jt / 0.2)) : lean;
          return (
            <g key={i} transform={`translate(${sc.x + dir * out} ${836 + hop}) rotate(${rot}) scale(${q.s})`} opacity={q.o}>
              <StoryPerson x={0} y={0} s={0.74} t={t} id={`c01sci${i}`} role="scientist" outfit="labcoat" glasses rim="#7FD8FF" hair={sc.hair} prop={sc.prop} flip={sc.flip} pose={t >= T.shock ? 'shock' : 'hold'} />
            </g>
          );
        })}
      </g>
      <RevealRing t={t} at={T.shock} x={900 + (bx - 900) * 1.08} y={600 + (by - 600) * 1.08} r={280} />
      <Flash t={t} at={T.shock} strength={0.5} />
    </g>
  );
};

// ══ S9–S12 · THE BRAIN BOARD — one continuous camera across four shots (joined by invisible cuts) ════════════════════
const BOARD = boardJson as unknown as Omit<BrainBoardProps, 't' | 'id'>;
const BP = {...BOARD, at: 21.95, focus: [] as {at: number; n: number}[]};
const [S10X, S10Y] = socketXY(10, BP);
const [S1X, S1Y] = socketXY(1, BP);
const clampCam = (cx: number, cy: number, z: number): [number, number, number] => [
  Math.max(960 / z, Math.min(1920 - 960 / z, cx)),
  Math.max(540 / z, Math.min(1080 - 540 / z, cy)),
  z,
];
const C10 = clampCam(lerp(S10X, 960, 0.3), lerp(S10Y + 50, 470, 0.3), 1.25);
const C1 = clampCam(lerp(S1X, 960, 0.3), lerp(S1Y + 50, 470, 0.3), 1.35);
const DOWN = clampCam(960, 700, 1.25);
const boardCam = (t: number) => {
  const c = camAt(t, [
    [T.s9, 960, 540, 1.14],
    [T.s9 + 0.75, 960, 540, 1.0],
    [T.fly, 960, 540, 1.01],
    [T.lock + 0.35, C10[0], C10[1], C10[2]],
    [T.s10, C10[0], C10[1], C10[2] * 1.01],
    [T.s10 + 0.8, 960, 540, 1.0],
    [T.s11, 960, 540, 1.02],
    [T.s11 + 0.8, DOWN[0], DOWN[1], DOWN[2]],
    [T.s12, DOWN[0], DOWN[1], DOWN[2] * 1.02],
    [T.s12 + 0.9, C1[0], C1[1], C1[2]],
    [T.end + 1, C1[0], C1[1], C1[2] * 1.02],
  ]);
  const [cx, cy, z] = clampCam(c.cx, c.cy, c.z);
  return {tr: `translate(960 540) scale(${z.toFixed(4)}) translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})`, cx, cy, z};
};
const BoardWorld: React.FC<{t: number; children?: React.ReactNode; over?: React.ReactNode; back?: React.ReactNode}> = ({t, children, over, back}) => {
  const cam = boardCam(t);
  const rise = 260 * (1 - ease.out(clamp01((t - T.s9 - 0.05) / 0.65)));
  return (
    <g>
      <g transform={cam.tr}>
        <NightSky t={t} id="c01bsky" />
        <GridFloor id="c01bf" t={t} wide />
        {back}
        <g transform={`translate(0 ${rise})`}>
          <BrainBoard {...BP} t={t} id="c01board" />
        </g>
        {children}
      </g>
      {over}
    </g>
  );
};

export const S9: React.FC<{t: number}> = ({t}) => {
  const g = uid('sink', 'c01');
  const sink = 340 * ease.in(clamp01((t - T.s9) / 0.42));
  // the mystery box lifts off the sinking pillar, waits, then flies to socket 10 (the padlock clamps on it at 23.30)
  const [ax, ay] = move(t, T.s9, [900, 414], [600, 250], 0.7);
  const [bx, by] = move(t, T.fly, [ax, ay], [S10X, S10Y], 0.5);
  const size = moveTo(t, T.s9, 220, 150, 0.7) * (t > T.fly ? lerp(1, 0.62, ease.inOut(clamp01((t - T.fly) / 0.5))) : 1);
  const boxO = 1 - clamp01((t - T.lock - 0.05) / 0.15);
  cueSfx('whoosh', 'c01-boxfly', t >= T.fly && t < T.fly + 0.3, bx, {at: T.fly, hit: 0.25});
  return (
    <BoardWorld
      t={t}
      back={
        sink < 330 ? (
          <g>
            <defs><clipPath id={`${g}c`}><rect x={0} y={528} width={W} height={308} /></clipPath></defs>
            <g clipPath={`url(#${g}c)`}>
              <g transform={`translate(0 ${sink})`}><MysteryPillar t={t} x={900} id="c01s9p" /></g>
            </g>
          </g>
        ) : null
      }
    >
      {boxO > 0 && <g opacity={boxO}><MysteryBox t={t} x={bx} y={by} size={size} id="c01s9box" /></g>}
    </BoardWorld>
  );
};

/** S10: the brain pulses and every nerve flashes out to the sockets */
const NerveFlash: React.FC<{t: number}> = ({t}) => {
  const k = clamp01((t - T.zap) / 0.55);
  if (k <= 0 || k >= 1) return null;
  const cx = BP.x ?? 960, cy = BP.y ?? 470;
  return (
    <g>
      <circle cx={cx} cy={cy} r={200 + 260 * ease.out(k)} fill="none" stroke="#D46BFF" strokeWidth={14 * (1 - k)} opacity={0.8 * (1 - k)} />
      {Array.from({length: 10}, (_, i) => {
        const [sx, sy] = socketXY(i + 1, BP);
        const u = ease.out(clamp01(k * 1.4 - i * 0.02));
        const hx = lerp(cx, sx, u), hy = lerp(cy, sy, u);
        return (
          <g key={i} opacity={1 - k}>
            <line x1={cx} y1={cy} x2={hx} y2={hy} stroke="#F3B8FF" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
            <circle cx={hx} cy={hy} r={12} fill="#FFFFFF" />
          </g>
        );
      })}
    </g>
  );
};
const NINE = [
  {w: 'تسعة', at: T.nine, tone: 'gold' as const},
  {w: 'أشياء', at: T.things},
  {w: 'غريبة', at: T.weird},
];
const NINE_SIZE = 120;
const NINE_W = NINE.reduce((a, w) => a + textWidth(w.w, NINE_SIZE), 0) + NINE_SIZE * 0.2 * 2;
export const S10: React.FC<{t: number}> = ({t}) => {
  cueSfx('glitch', 'c01-zap', t >= T.zap && t < T.zap + 0.3, 960, {at: T.zap, hit: 0.05, gain: 0.7});
  return (
    <BoardWorld t={t} over={<WordPop t={t} id="c01nine" words={NINE} y={930} size={NINE_SIZE} right={960 + NINE_W / 2} out={T.s11 - 0.25} />}>
      <NerveFlash t={t} />
    </BoardWorld>
  );
};

// S11: the week — seven day tiles, each with a coming chapter's icon; «أنت» walks past on his phone
const DAYS = ['open-door', 'bubble-sin', 'headphones', 'smartphone', 'red-car', 'giant-eye', 'silver-spoon'];
const TILE = {w: 150, h: 172, gap: 22, y: 700};
const tileX = (i: number) => 960 + (3 - i) * (TILE.w + TILE.gap); // i = 0 → the rightmost (Arabic order)
const youWalk = (t: number) => {
  if (t < T.s12) return move(t, T.walk, [160, 1044], [1010, 1044], 1.2);
  return move(t, T.s12, [1010, 1044], [-260, 1044], 1.0);
};
const DayTiles: React.FC<{t: number; px: number}> = ({t, px}) => (
  <g>
    {DAYS.map((name, i) => {
      const at = T.s11 + i * 0.13;
      const p = clamp01((t - at) / 0.3);
      if (p <= 0) return null;
      const q = popRef(p);
      const x = tileX(i);
      cueSfx('tick', `c01-day-${i}`, t >= at && t < at + 0.25, x, {at, hit: 0.1});
      const near = t > T.walk && t < T.s12 ? clamp01(1 - Math.abs(px - x) / 90) : 0;
      return (
        <g key={i} transform={`translate(${x} ${TILE.y}) scale(${q.s})`} opacity={q.o}>
          <rect x={-TILE.w / 2 - 8} y={-TILE.h / 2 - 8} width={TILE.w + 16} height={TILE.h + 16} rx={26} fill={GOLD} opacity={0.18 + 0.5 * near} />
          <rect x={-TILE.w / 2} y={-TILE.h / 2} width={TILE.w} height={TILE.h} rx={22} fill="#1E1840" opacity={0.92} stroke={GOLD} strokeWidth={5} />
          <rect x={-TILE.w / 2 + 12} y={-TILE.h / 2 + 12} width={12} height={TILE.h - 24} rx={6} fill="#FFFFFF" opacity={0.12} />
          <g opacity={0.85 + 0.15 * near}><ArtIcon name={name} s={112 * (1 + 0.12 * near)} /></g>
        </g>
      );
    })}
  </g>
);
export const S11: React.FC<{t: number}> = ({t}) => {
  const [px, py] = youWalk(t);
  const walking = t > T.walk && t < T.walk + 1.25;
  const qp = clamp01((t - T.dunno) / 0.3);
  const q = popRef(qp);
  const s = 0.62;
  return (
    <BoardWorld
      t={t}
      over={
        <g>
          {/* the board steps back (dimmed) so the week reads */}
          <defs>
            <linearGradient id="c01dim" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0B0420" stopOpacity="0.6" />
              <stop offset="0.55" stopColor="#0B0420" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x={0} y={0} width={W} height={H} fill="url(#c01dim)" opacity={ease.inOut(clamp01((t - T.s11) / 0.6))} />
          <NPill text="تقريباً كل أسبوع" x={960} y={405} size={56} kind="white" id="c01week" p={(t - T.pill) / 0.3} />
        </g>
      }
    >
      <DayTiles t={t} px={px} />
      <YouPerson t={t} id="c01you11" x={px} y={py} s={s} phoneHand poses={[[T.walk - 1, 'walk'], [T.dunno, 'think']]} walk={walking} />
      {qp > 0 && (
        <g transform={`translate(${px + 100} ${py - 410 * s + 20}) scale(${q.s})`} opacity={q.o}>
          <GlowText text="؟" x={0} y={0} size={112} tone="gold" id="c01dunno" />
        </g>
      )}
    </BoardWorld>
  );
};

// S12: up to socket 1 — it brightens; a tear-off card flips from «اليوم» back to «أمس»
const DayCard: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => {
  const p = clamp01((t - T.card) / 0.3);
  if (p <= 0) return null;
  const q = popRef(p);
  cueSfx('pop', 'c01-card', t >= T.card && t < T.card + 0.3, 1300, {at: T.card, hit: 0.125});
  cueSfx('page', 'c01-flip', t >= T.flip && t < T.flip + 0.3, 1300, {at: T.flip, hit: 0.15});
  const w = 250, h = 280, top = -h / 2;
  const k = ease.inOut(clamp01((t - T.flip) / 0.36));
  const sy = 1 - 2 * k; // the «اليوم» page swings up and over the binding
  return (
    <g transform={`translate(${x} ${y}) scale(${q.s})`} opacity={q.o}>
      <rect x={-w / 2 - 10} y={top - 10} width={w + 20} height={h + 20} rx={26} fill={GOLD} opacity={0.3} />
      <rect x={-w / 2} y={top} width={w} height={h} rx={20} fill="#F6EEDC" stroke={GOLD} strokeWidth={7} />
      <GlowText text="أمس" x={0} y={26} size={84} tone="white" id="c01ams" />
      {k < 0.5 && (
        <g transform={`translate(0 ${top + 44}) scale(1 ${Math.max(0.001, sy)}) translate(0 ${-(top + 44)})`}>
          <rect x={-w / 2} y={top + 44} width={w} height={h - 44} rx={18} fill="#FFF8EA" stroke={OUT} strokeWidth={4} />
          <GlowText text="اليوم" x={0} y={26} size={84} tone="white" id="c01today" />
        </g>
      )}
      {k >= 0.5 && k < 1 && (
        <g transform={`translate(0 ${top + 44}) scale(1 ${-sy}) translate(0 ${-(top + 44)})`} opacity={1 - k}>
          <rect x={-w / 2} y={top + 44 - (h - 44)} width={w} height={h - 44} rx={18} fill="#E8DCC2" stroke={OUT} strokeWidth={4} />
        </g>
      )}
      <rect x={-w / 2} y={top} width={w} height={44} rx={18} fill="#E23A4E" stroke={OUT} strokeWidth={5} />
      {[-48, 48].map((dx) => <circle key={dx} cx={dx} cy={top + 6} r={9} fill="#2A1A4A" stroke={GOLD} strokeWidth={4} />)}
    </g>
  );
};
export const S12: React.FC<{t: number}> = ({t}) => {
  const [px, py] = youWalk(t);
  const k = clamp01((t - T.sock1) / 0.5);
  cueSfx('sparkle', 'c01-sock1', t >= T.sock1 && t < T.sock1 + 0.3, 1600, {at: T.sock1, hit: 0.2});
  const cam = boardCam(t);
  // the card sits in screen space beside socket 1 (left of it), clear of AZTIKA's corner
  const sx = (S1X - cam.cx) * cam.z + 960, sy = (S1Y - cam.cy) * cam.z + 540;
  return (
    <BoardWorld t={t} over={<DayCard t={t} x={sx - 360} y={sy - 10} />}>
      {px > -200 && <YouPerson t={t} id="c01you12" x={px} y={py} s={0.62} flip phoneHand poses={[[T.s12 - 1, 'walk']]} walk />}
      {k > 0 && (
        <g>
          <circle cx={S1X} cy={S1Y} r={70 + 40 * ease.out(k)} fill="none" stroke="#FFB547" strokeWidth={10 * (1 - k) + 3} opacity={1 - 0.6 * k} />
          <circle cx={S1X} cy={S1Y} r={64} fill="#FFB547" opacity={0.18 + 0.08 * Math.sin(t * 5)} />
          {[0, 1, 2, 3].map((i) => {
            const a = i * 1.57 + t * 0.8;
            return <Sparkle key={i} x={S1X + Math.cos(a) * 84} y={S1Y + Math.sin(a) * 84} r={9 + 4 * Math.sin(t * 6 + i)} o={0.9} color="#FFE07A" />;
          })}
        </g>
      )}
    </BoardWorld>
  );
};
