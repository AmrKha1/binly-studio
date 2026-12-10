// Custom shots for C01 (builder-owned, AZTIKA) — THE HOOK «صوت غريب فوق المكان العالي» (v2: the video #1 way).
// Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter
// provides them; NightShots joins, drifts and pins the host). t = absolute video time.
// v2: the balcony plate is ONLY the 1.9 s opener (S2); the whisper scenes S4–S7 stand in a BUILT balcony.
// SAFETY (owner rule): he stands upright, never leans, never near the edge in close-up; the height is shown by the CAMERA
// and the city far below; «نط» only flickers INSIDE his head and is blown away when he STEPS BACK.
import React from 'react';
import {camAt, clamp01, ease, lerp, noise1, popRef, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, GridFloor, NPill, NightSky, RevealRing, Sparkle, WordPop, textWidth} from '../../../kit/night';
import {Bokeh, Bubble, Flash, HeroObject, Rays} from '../../../kit/night-fx';
import {HoloRing, NightCity, StoryPerson, StoryProp} from '../../../kit/night-worlds';
import {MysteryBox, MysteryPillar} from '../../../kit/night-props';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {ArtIcon, BrainBoard, BrainBoardProps, GlitchTag, MindWorld, YouPerson, YouPose, drawBrain, socketXY} from '../shared';
import {OUT, artFile, keyv, swingKick} from '../shared/util';
import boardJson from '../../../../videos/ar-weird-brain-v2/board.json';

// ── cues (shot list = tools/cue.mjs + ~0.3 s, key beats measured by the planner) ─────────────────────────────────────
const T = {
  open: 0.0,        // «في شعور أكيد جاك مرة على الأقل»
  wide: 0.75,       // «أكيد» — the crack widens
  more: 1.4,        // «مرة» — three more «؟»
  tag: 1.85,        // «الأقل» — mini «خلل؟»
  dive: 1.95,       // dive into the crack
  s2: 2.3,          // «وانت واقف» — plate opener
  crane: 3.0,       // «فوق مكان»
  gust: 3.7,        // «عالي»
  s3: 4.2,
  roof: 4.22,       // «سطح»
  bridge: 4.85,     // «جسر»
  balcony: 5.55,    // «بلكونة»
  tenth: 6.35,      // «في الدور العاشر»
  tenthPill: 6.7,   // «العاشر»
  s4: 7.15,
  hush: 7.2,        // «وفجأة» — near-silence
  stat: 7.95,       // «بدون أي سبب»
  voice: 9.1,       // «يطلع صوت»
  s5: 9.4,
  ripple: 9.48,     // «صوت»
  push: 10.05,      // «في راسك»
  gather: 10.45,    // «يقول لك»
  s6: 10.85,
  jump: 10.92,      // «نط» (measured 11.00)
  flinch: 11.42,    // «وتنصدم» (measured 11.52)
  back: 12.8,       // «ترجع خطوة»
  door: 13.55,      // «لورا»
  s7: 13.8,
  palm: 13.85,      // «وتقول»
  bubble: 14.2,     // «وش فيني أنا؟»
  crazy: 14.95,     // «أنا؟» — «مجنون؟» slaps on
  s8: 15.2,         // «لا، انت مو مجنون»
  point: 15.45,     // «انت»
  crack: 15.78,     // «مو مجنون»
  s9: 16.35,
  pillar: 16.38,    // «هالشعور»
  w1: 17.14,        // «له»
  w2: 17.26,        // «اسم»
  w3: 17.62,        // «علمي»
  sci: 17.94,       // «والعلماء»
  lean: 18.66,      // «درسوه»
  s10: 19.1,
  glow: 19.22,      // «وتفسيره»
  shock: 20.1,      // «بيصدمك»
  s11: 20.65,       // «بس هذا بنوصل له»
  fly: 21.34,       // «له»
  lock: 21.8,       // «في آخر الفيديو» (board.json lockAt)
  s12: 22.45,       // «قبله في …»
  ghost: 23.15,     // «تسعة» (board.json ghostAt)
  nine: 23.2,       // «تسعة»
  things: 23.54,    // «أشياء»
  weird: 23.98,     // «غريبة»
  zap: 24.84,       // «مخك»
  s13: 25.05,       // «فيك»
  tiles: 25.2,
  pill: 25.5,       // «تقريباً كل أسبوع»
  s14: 26.65,
  walk: 26.7,       // «وانت عايش معها»
  flick: 27.02,
  dunno: 27.84,     // «ولا تدري»
  shrug: 28.44,     // «وش هي»
  rise: 29.2,       // (silence) camera rises to the board
  s15: 30.1,        // «صار لك أمس»
  sock1: 30.3,      // «صار»
  card: 30.15,
  flip: 30.75,      // «أمس»
  end: 30.88,
};

const W = 1920, H = 1080;
const GOLD = '#FCC018', RED = '#FF3B4E', SKIN = '#16121F', HAIR = '#3A2A22', LEG = '#1A1838', TEAL = '#1B7F8C';
const PLATE = 'ar-weird-brain-v2/bg/balcony-night.jpg';

/** a camera on a 1920×1080 world, clamped so the frame never leaves the world */
type Cam = {cx: number; cy: number; z: number};
const clampCam = (cx: number, cy: number, z0: number): Cam => {
  const z = Math.max(1, z0);
  return {cx: Math.max(960 / z, Math.min(1920 - 960 / z, cx)), cy: Math.max(540 / z, Math.min(1080 - 540 / z, cy)), z};
};
const camTr = (c: Cam, depth = 1) => {
  const z = 1 + (c.z - 1) * depth, cx = 960 + (c.cx - 960) * depth, cy = 540 + (c.cy - 540) * depth;
  return `translate(960 540) scale(${z.toFixed(4)}) translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})`;
};
const toScr = (c: Cam, x: number, y: number): [number, number] => [(x - c.cx) * c.z + 960, (y - c.cy) * c.z + 540];

const heartbeat = (t: number, beats: number[]) => beats.reduce((m, b) => (t >= b ? Math.max(m, Math.exp(-(t - b) / 0.16)) : m), 0);

// ══ S1 · 0.00–2.30 · ★ THE FIRST FRAME IS THE PROMISE: your brain, cracked by a red glitch, circled by «؟» ═════════════
const CRACK = 'M1310 210 L1190 320 L1250 390 L1090 470 L1140 540 L975 600 L1020 675 L830 735 L880 800 L640 880';
const brainEl = (h: number) => {
  const f = artFile('glowing-brain');
  if (f) return <image href={f} x={-(h * 1.136) / 2} y={-h / 2} width={h * 1.136} height={h} preserveAspectRatio="xMidYMid meet" />;
  return drawBrain(h * 0.9);
};
const QS: {at: number; tone: 'red' | 'gold' | 'white'; size: number; a: number}[] = [
  {at: -1, tone: 'red', size: 150, a: 0.3},
  {at: -1, tone: 'gold', size: 180, a: 2.5},
  {at: -1, tone: 'red', size: 120, a: 4.4},
  {at: T.more, tone: 'gold', size: 140, a: 1.3},
  {at: T.more + 0.12, tone: 'white', size: 120, a: 3.4},
  {at: T.more + 0.24, tone: 'red', size: 130, a: 5.4},
];
export const S1: React.FC<{t: number}> = ({t}) => {
  const g = uid('s1crack', 'c01');
  const zPush = keyv(t, [[T.open, 1.0], [T.dive, 1.12]]);
  const z = t > T.dive ? lerp(1.12, 2.4, ease.in(clamp01((t - T.dive) / 0.35))) : zPush;
  const tr = `translate(960 560) scale(${z.toFixed(4)}) translate(-960 -560)`;
  const flick = t < 0.45 || Math.sin(t * Math.PI * 6) > -0.6 || noise1(t * 11, 3) > 0.4 ? 1 : 0.55;
  const wideK = t >= T.wide && t < T.wide + 0.25 ? Math.sin((Math.PI * (t - T.wide)) / 0.25) : 0;
  const split = 6 + 16 * wideK;
  const red = ease.in(clamp01((t - T.dive) / 0.35));
  cueSfx('glitch', 'c01-wide', t >= T.wide && t < T.wide + 0.3, 960, {at: T.wide, hit: 0.05});
  cueSfx('whoosh', 'c01-dive', t >= T.dive && t < T.dive + 0.3, 960, {at: T.dive, hit: 0.3});
  return (
    <g>
      <g transform={tr}>
        <MindWorld t={t} id="c01mind" tone="violet" calm={0.7} />
        {/* RGB split copies of the brain while the crack widens */}
        {wideK > 0.02 && (
          <g>
            <g transform={`translate(${960 - 14 * wideK} 540)`} opacity={0.45 * wideK}>
              <g style={{filter: 'sepia(1) saturate(6) hue-rotate(-50deg)'}}>{brainEl(900)}</g>
            </g>
            <g transform={`translate(${960 + 14 * wideK} 540)`} opacity={0.45 * wideK}>
              <g style={{filter: 'sepia(1) saturate(6) hue-rotate(150deg)'}}>{brainEl(900)}</g>
            </g>
          </g>
        )}
        <HeroObject t={t} at={-1} src="ar-weird-brain-v2/el/glowing-brain.png" draw={artFile('glowing-brain') ? undefined : (h) => drawBrain(h)} ar={1.136} x={960} y={540} h={900} glow="#D46BFF" sparkles={4} id="c01brain" />
        {/* the red glitch crack: glow, RGB split, hot white core — flickering 3× a second */}
        <defs><filter id={`${g}b`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={14} /></filter></defs>
        <g opacity={flick} strokeLinejoin="miter" strokeLinecap="round" fill="none">
          <path d={CRACK} stroke={RED} strokeWidth={40 + 30 * wideK} opacity={0.6} filter={`url(#${g}b)`} />
          <path d={CRACK} stroke="#57D9FA" strokeWidth={8} opacity={0.7} transform={`translate(${-split} 0)`} />
          <path d={CRACK} stroke="#FF6FB5" strokeWidth={8} opacity={0.7} transform={`translate(${split} 0)`} />
          <path d={CRACK} stroke={OUT} strokeWidth={22 + 14 * wideK} />
          <path d={CRACK} stroke={RED} strokeWidth={14 + 12 * wideK} />
          <path d={CRACK} stroke="#FFFFFF" strokeWidth={4 + 3 * wideK} />
        </g>
        {/* «؟» marks orbiting the brain (three at frame 0, three more on «مرة») */}
        {QS.map((q, i) => {
          const p = q.at < 0 ? {s: 1, o: 1} : t < q.at ? {s: 0, o: 0} : popRef(clamp01((t - q.at) / 0.3));
          if (p.o <= 0) return null;
          if (q.at >= 0) cueSfx('pop', `c01-q${i}`, t >= q.at && t < q.at + 0.3, 960, {at: q.at, hit: 0.125});
          const a = q.a + t * 0.32;
          const x = 960 + Math.cos(a) * 690, y = 540 + Math.sin(a) * 360;
          return (
            <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${p.s})`} opacity={p.o}>
              <GlowText text="؟" x={0} y={0} size={q.size} tone={q.tone} id={`c01q${i}`} />
            </g>
          );
        })}
        {/* the mini «خلل؟» tag swings onto the top-left lobe on a string */}
        <g transform={`rotate(${swingKick(t, T.tag, 16).toFixed(2)} 700 60)`}>
          <GlitchTag t={t} id="c01s1tag" at={T.tag} x={700} y={250} s={1.2} pin={{x: 700, y: 60}} />
        </g>
      </g>
      {red > 0 && <rect x={0} y={0} width={W} height={H} fill={RED} opacity={0.85 * red} />}
    </g>
  );
};

// ══ S2 · 2.30–4.20 · PLATE OPENER: the balcony at night — he stands a step back from the rail; the camera shows the height
type PC = {s: number; fx: number; fy: number};
const plateXf = (c: PC) => {
  const w = W * c.s, h = H * c.s;
  const left = Math.min(0, Math.max(W - w, W / 2 - c.fx * w)), top = Math.min(0, Math.max(H - h, H / 2 - c.fy * h));
  return {left, top, s: c.s, tr: `translate(${left.toFixed(1)} ${top.toFixed(1)}) scale(${c.s.toFixed(4)})`};
};
/** «أنت» seen from BEHIND (looking out at the city): YouPerson's build (feet 0,0, ≈ 410 tall at s 1) */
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
      <path d={`M-60 ${Y(-252)} Q${-70 + fl} ${Y(-196)} 0 ${Y(-186) + fl * 0.5} Q${70 + fl} ${Y(-196)} 60 ${Y(-252)} Z`} fill="#167280" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <rect x={30} y={Y(-232)} width={14} height={110} rx={7} fill="#FFFFFF" opacity={0.14} />
      <circle cx={0} cy={head} r={88} fill={GOLD} opacity={0.42} filter={`url(#${g}bl)`} />
      <circle cx={0} cy={head} r={78} fill={SKIN} stroke={GOLD} strokeWidth={8} />
      <path d={`M-74 ${head + 8} Q-82 ${head - 86} 0 ${head - 84} Q82 ${head - 86} 74 ${head + 8} Q56 ${head + 40} 0 ${head + 42} Q-56 ${head + 40} -74 ${head + 8} Z`} fill={HAIR} stroke={OUT} strokeWidth={5} />
      <path d={`M-40 ${head - 58} Q-10 ${head - 74} 26 ${head - 64}`} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.25} />
    </g>
  );
};
const cam2 = (t: number): PC => {
  const c = camAt(t, [[T.s2, 0.5, 0.55, 1.0], [T.crane, 0.5, 0.55, 1.08], [T.crane + 1.0, 0.56, 0.62, 1.18], [T.s3 + 0.6, 0.565, 0.63, 1.2]]);
  return {s: c.z, fx: c.cx, fy: c.cy};
};
export const S2: React.FC<{t: number}> = ({t}) => {
  const c = cam2(t);
  const f = plateXf(c);
  const wob = t > T.gust ? Math.exp(-(t - T.gust) * 1.4) : 0;
  const wx = 6 * Math.sin((t - T.gust) * 7) * wob, wy = 4 * Math.sin((t - T.gust) * 5.3) * wob;
  return (
    <g>
      <g transform={`translate(${wx} ${wy})`}>
        <PlateWorld t={t} src={PLATE} id="c01p2" look="natural" at={0} dur={1} from={{x: c.fx, y: c.fy, s: c.s}} to={{x: c.fx, y: c.fy, s: c.s}} />
      </g>
      <g transform={f.tr}>
        <YouBack t={t} id="c01yb" x={800} y={1040} s={1.56} flutter={wob} />
      </g>
      <PlateFx t={t} kind="dust" density={0.6} seed={4} />
      {wob > 0.05 &&
        [0, 1, 2, 3, 4].map((i) => {
          const sx = moveTo(t, T.gust + i * 0.07, 2100, -500, 0.75, ease.inOut);
          const y = 260 + i * 130 + rand(i + 7) * 60;
          return <path key={i} d={`M${sx} ${y} q160 -14 320 0`} fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={0.35 * wob} />;
        })}
    </g>
  );
};

// ══ S3 · 4.20–7.15 · three high places → the tower, lit floor by floor to the tenth ═════════════════════════════════════
const Roof: React.FC = () => (
  <g>
    <rect x={-150} y={-150} width={300} height={300} fill="#2A1A63" />
    {[[-90, -96], [40, -110], [96, -60], [-30, -60]].map(([x, y], i) => <Sparkle key={i} x={x} y={y} r={7} o={0.8} />)}
    <path d="M-150 60 L150 40 L150 150 L-150 150 Z" fill="#3B2C6E" stroke={OUT} strokeWidth={6} />
    <path d="M-150 60 L150 40" stroke="#8C7BE0" strokeWidth={5} />
    <path d="M-110 54 V-40 M-110 -40 L-130 -70 M-110 -40 L-90 -70" stroke="#8C7BE0" strokeWidth={5} strokeLinecap="round" />
    <g transform="translate(70 -6)">
      <path d="M-18 40 L-24 80 M18 40 L24 80" stroke={OUT} strokeWidth={7} />
      <rect x={-34} y={-30} width={68} height={72} rx={10} fill="#6A5BB8" stroke={OUT} strokeWidth={6} />
      <path d="M-38 -30 Q0 -58 38 -30 Z" fill="#8C7BE0" stroke={OUT} strokeWidth={6} />
    </g>
    <g transform="translate(-50 64) scale(0.2)"><YouPerson t={0} id="c01ln-r" x={0} y={0} /></g>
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
    <g transform="translate(80 -62) scale(0.12)"><YouPerson t={0} id="c01ln-t" x={0} y={0} /></g>
  </g>
);
const LINE = [
  {label: 'سطح', at: T.roof, x: 1490},
  {label: 'جسر', at: T.bridge, x: 960},
  {label: 'بلكونة', at: T.balcony, x: 430},
];
const FLOOR_GAP = 0.035; // ten floors light up so the tenth lands on «العاشر»
const Tower: React.FC<{t: number}> = ({t}) => {
  const u = ease.out(clamp01((t - T.tenth) / 0.4));
  if (u <= 0) return null;
  const x = 960, base = 980, fh = 80, w = 440, top = base - fh * 10;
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
          const at = T.tenth + 0.05 + i * FLOOR_GAP;
          const lit = t >= at;
          const top10 = i === 9;
          cueSfx('tick', `c01-floor-${i}`, lit && t < at + 0.2, x, {at, hit: 0.02, gain: 0.7});
          return (
            <g key={i}>
              <line x1={x - w / 2} x2={x + w / 2} y1={fy} y2={fy} stroke={OUT} strokeWidth={3} opacity={0.6} />
              {[0, 1, 2, 3].map((k) => (
                <rect key={k} x={x - w / 2 + 30 + k * 100} y={fy + 16} width={70} height={46} rx={5} fill={lit ? (top10 ? GOLD : '#FFD98A') : '#4A3A8A'} />
              ))}
            </g>
          );
        })}
      </g>
      {t >= T.tenthPill - 0.05 && (() => {
        const k = popRef(clamp01((t - T.tenthPill + 0.05) / 0.3));
        const by = base - fh * 10 + 64;
        return (
          <g transform={`translate(${x + w / 2} ${by}) scale(${k.s})`} opacity={k.o}>
            <rect x={-10} y={-50} width={150} height={80} rx={14} fill={GOLD} opacity={0.45} filter={`url(#${g}b)`} />
            <rect x={0} y={0} width={130} height={16} fill="#8C7BE0" stroke={OUT} strokeWidth={5} />
            <path d="M0 -48 H130 V0" fill="none" stroke={GOLD} strokeWidth={7} />
            <path d="M43 -48 V0 M86 -48 V0" stroke={GOLD} strokeWidth={5} />
          </g>
        );
      })()}
    </g>
  );
};
export const S3: React.FC<{t: number}> = ({t}) => {
  const g = uid('lin', 'c01');
  const grow = ease.inOut(clamp01((t - T.tenth) / 0.4));
  return (
    <g>
      <NightSky t={t} id="c01s3sky" />
      <Bokeh t={t} n={14} color="#B27CFF" seed={2} />
      <GridFloor id="c01s3f" t={t} />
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
        const [bx, by] = isBal ? move(t, T.tenth, [it.x, 470], [1180, 240], 0.45) : [it.x + dx, 470 + dy];
        const sc = 1.35 * q.s * (isBal ? lerp(1, 0.32, grow) : 1);
        const op = q.o * (1 - fo) * (isBal ? 1 - clamp01((t - T.tenth - 0.3) / 0.25) : 1);
        if (op <= 0.01) return null;
        cueSfx('pop', `c01-frame-${i}`, t >= it.at && t < it.at + 0.3, bx, {at: it.at, hit: 0.125});
        return (
          <g key={i} opacity={op}>
            <g transform={`translate(${bx} ${by}) scale(${sc})`}>
              <circle r={156} fill={GOLD} opacity={0.25} />
              <circle r={150} fill="#1E1840" stroke={GOLD} strokeWidth={8} />
              <g clipPath={`url(#${g}c)`}>{i === 0 ? <Roof /> : i === 1 ? <Bridge t={t} /> : <TowerSmall />}</g>
              <circle r={150} fill="none" stroke={OUT} strokeWidth={3} />
            </g>
            {!(isBal && t > T.tenth) && <NPill text={it.label} x={bx} y={by + 262} size={52} kind="white" id={`c01l${i}`} p={(t - it.at - 0.1) / 0.3} />}
          </g>
        );
      })}
      <NPill text="الدور العاشر" x={1520} y={180} size={52} kind="white" id="c01tenth" p={(t - T.tenthPill) / 0.3} />
    </g>
  );
};

// ══ S4–S7 · THE BUILT BALCONY (side view): wall + warm glass door at the left, plants, glass rail at the right, the
//    city FAR below. One world, one camera across four shots (S5/S6 are invisible cuts). ════════════════════════════════
const YOU0 = {x: 800, y: 1010, s: 1.7};
const YOU1 = {x: 470, y: 1010, s: 1.7};
const youAt = (t: number) => {
  const [x, y] = move(t, T.back, [YOU0.x, YOU0.y], [YOU1.x, YOU1.y], 0.7);
  return {x, y, s: YOU0.s};
};
const headOf = (p: {x: number; y: number; s: number}) => ({cx: p.x, cy: p.y - 330 * p.s, r: 78 * p.s});
const camBal = (t: number): Cam => {
  const c = camAt(t, [
    [T.s4, 960, 540, 1.0],
    [T.s5 - 0.01, 940, 530, 1.06],
    [T.s5, 810, 500, 1.55],
    [T.push, 805, 495, 1.57],
    [T.gather, 800, 470, 2.0],
    [T.back, 800, 470, 2.04],
    [T.door + 0.1, 600, 560, 1.3],
    [T.s8, 600, 560, 1.34],
  ]);
  return clampCam(c.cx, c.cy, c.z);
};

const RAIL = {x0: 1060, x1: 1960, top: 560, bot: 790};
const BalconyBack: React.FC<{t: number; c: Cam; hush: number}> = ({t, c, hush}) => {
  const g = uid('balc', 'c01');
  const drift = hush * 0; // the city never jumps; the hush is sound only
  return (
    <g>
      {/* far: sky + the city FAR below (moves less with the camera — depth) */}
      <g transform={camTr(c, 0.45)}>
        <NightSky t={t} id="c01bsky" />
        <g transform={`translate(${drift} 470)`}>
          <NightCity t={t} id="c01bcity" base={1020} />
        </g>
        <defs>
          <linearGradient id={`${g}hz`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#11143E" stopOpacity="0" />
            <stop offset="0.55" stopColor="#1A1650" stopOpacity="1" />
            <stop offset="1" stopColor="#11143E" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <rect x={-200} y={330} width={W + 400} height={330} fill={`url(#${g}hz)`} />
        {/* distant lights on the horizon + the street glow far below */}
        {Array.from({length: 70}, (_, i) => (
          <circle key={i} cx={rand(i * 3.3) * W} cy={470 + rand(i * 5.1) * 120} r={1.5 + rand(i) * 2.5} fill={i % 4 ? '#FFD98A' : '#57D9FA'} opacity={0.5 + 0.4 * Math.sin(t * 2 + i)} />
        ))}
        <Bokeh t={t} n={10} color="#FFB547" seed={6} />
      </g>
      {/* near: the balcony itself */}
      <g transform={camTr(c)}>
        {/* floor (tiles in perspective) */}
        <path d={`M0 ${RAIL.bot} H${W} V${H} H0 Z`} fill="#2B2A4C" />
        {Array.from({length: 4}, (_, i) => {
          const y = RAIL.bot + 40 + i * i * 22 + i * 40;
          return <line key={i} x1={0} x2={W} y1={y} y2={y} stroke="#3C3A66" strokeWidth={4} />;
        })}
        {Array.from({length: 11}, (_, i) => {
          const x = -200 + i * 230;
          return <line key={i} x1={x} y1={RAIL.bot} x2={x + (x - 960) * 0.9} y2={H} stroke="#3C3A66" strokeWidth={4} />;
        })}
        <rect x={0} y={RAIL.bot} width={W} height={10} fill="#4A4878" />
        {/* the low wall + planter at the back left */}
        <rect x={330} y={640} width={RAIL.x0 - 330} height={RAIL.bot - 640} fill="#3A3766" stroke={OUT} strokeWidth={6} />
        <rect x={330} y={630} width={RAIL.x0 - 330} height={18} fill="#56528C" stroke={OUT} strokeWidth={5} />
        <g transform="translate(520 640)">
          <path d="M-70 0 L-56 110 H56 L70 0 Z" fill="#5B3B6E" stroke={OUT} strokeWidth={6} />
          {[-50, -20, 10, 40, 60].map((dx, i) => (
            <path key={i} d={`M${dx * 0.4} 0 Q${dx} -60 ${dx * 1.3} ${-110 - (i % 2) * 40}`} fill="none" stroke="#2BD17E" strokeWidth={14} strokeLinecap="round" opacity={0.9} transform={`rotate(${Math.sin(t * 1.3 + i) * 2})`} />
          ))}
        </g>
        {/* a small lantern on the low wall (warm life) */}
        <g transform="translate(900 600)">
          <rect x={-22} y={-50} width={44} height={60} rx={8} fill="#3A2E78" stroke={OUT} strokeWidth={5} />
          <circle cx={0} cy={-20} r={13} fill="#FFD98A" opacity={0.85 + 0.15 * Math.sin(t * 7)} />
          <circle cx={0} cy={-20} r={40} fill="#FFB547" opacity={0.18} />
        </g>
        {/* the glass rail: posts, top bar, glass with cyan glints */}
        {[0, 1, 2].map((k) => {
          const x = RAIL.x0 + 18 + k * 300;
          return (
            <g key={k}>
              <rect x={x} y={RAIL.top + 20} width={282} height={RAIL.bot - RAIL.top - 30} fill="#7FD8FF" opacity={0.14} stroke="#BFE6FF" strokeWidth={3} />
              <path d={`M${x + 40} ${RAIL.bot - 20} L${x + 150} ${RAIL.top + 30}`} stroke="#FFFFFF" strokeWidth={10} opacity={0.12} />
              <path d={`M${x + 90} ${RAIL.bot - 20} L${x + 170} ${RAIL.top + 90}`} stroke="#FFFFFF" strokeWidth={5} opacity={0.1} />
            </g>
          );
        })}
        {[0, 1, 2, 3].map((k) => <rect key={k} x={RAIL.x0 + k * 300} y={RAIL.top} width={18} height={RAIL.bot - RAIL.top} fill="#8E8CB8" stroke={OUT} strokeWidth={5} />)}
        <rect x={RAIL.x0 - 10} y={RAIL.top - 14} width={W} height={22} rx={6} fill="#A9A7D0" stroke={OUT} strokeWidth={5} />
        <Sparkle x={RAIL.x0 + 420} y={RAIL.top - 4} r={10} o={0.6 + 0.4 * Math.sin(t * 3)} color="#BFE6FF" />
        {/* the building wall + the warm glass door at the left */}
        <rect x={-40} y={-20} width={370} height={H + 40} fill="#2A2552" stroke={OUT} strokeWidth={8} />
        <defs>
          <linearGradient id={`${g}dr`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FFB547" />
            <stop offset="1" stopColor="#FFDFA0" />
          </linearGradient>
          <filter id={`${g}db`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={30} /></filter>
        </defs>
        <rect x={60} y={180} width={250} height={RAIL.bot + 40 - 180} rx={8} fill={`url(#${g}dr)`} stroke={OUT} strokeWidth={8} />
        <rect x={60} y={180} width={250} height={RAIL.bot + 40 - 180} fill="#FFB547" opacity={0.35} filter={`url(#${g}db)`} />
        <path d={`M185 180 V${RAIL.bot + 40}`} stroke={OUT} strokeWidth={6} />
        <rect x={160} y={470} width={10} height={70} rx={5} fill={OUT} />
        <path d={`M100 220 L150 220 L100 330 Z`} fill="#FFFFFF" opacity={0.25} />
        {/* the warm light spilling onto the floor */}
        <path d={`M60 ${RAIL.bot + 40} L310 ${RAIL.bot + 40} L760 ${H} L-200 ${H} Z`} fill="#FFB547" opacity={0.16} />
      </g>
    </g>
  );
};

/** his head turns to dark glass: red rim flicker + red sound ripples inside (world coordinates) */
const HeadGlass: React.FC<{t: number; id: string; cx: number; cy: number; r: number; glass: number; red: number; gold?: number; gather?: number}> = ({t, id, cx, cy, r, glass, red, gold = 0, gather = 0}) => {
  if (glass <= 0.01) return null;
  const g = uid('hglass', id);
  const flick = red > 0 ? 0.55 + 0.45 * Math.abs(noise1(t * 14, 1)) : 0;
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
          const rr = r * (0.1 + 0.95 * ph) * (1 - 0.85 * gather);
          return <circle key={i} cx={cx} cy={cy} r={rr} fill="none" stroke={RED} strokeWidth={5} opacity={(1 - ph) * 0.8 * red} />;
        })}
        {gather > 0 && (
          <g>
            <circle cx={cx} cy={cy} r={r * 0.3 * gather} fill={RED} opacity={0.35 * gather * red} filter={`url(#${g}b)`} />
            <circle cx={cx} cy={cy} r={r * 0.08 * gather} fill="#FFD0D6" opacity={gather * red} />
          </g>
        )}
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

/** «نط» — a red whisper INSIDE his head: flickers 3×, then shatters into red dust blown off-frame when he steps back */
const Whisper: React.FC<{t: number; cx: number; cy: number; r: number; z: number}> = ({t, cx, cy, r, z}) => {
  const g = uid('whisp', 'c01');
  const wins: [number, number][] = [[T.jump, T.jump + 0.17], [T.jump + 0.25, T.jump + 0.4], [T.jump + 0.48, T.back]];
  const inWin = wins.find(([a, b]) => t >= a && t < b);
  const size = 140 / z;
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
  const k = clamp01((t - T.back) / 1.0);
  if (k > 0 && k < 1) {
    for (let i = 0; i < 40; i++) {
      const a = rand(i * 3.1 + 1), b = rand(i * 7.7 + 2), c = rand(i * 5.3 + 3);
      const x0 = cx + (a - 0.5) * size * 1.3, y0 = cy + (b - 0.5) * size * 0.8;
      const d = ease.out(k);
      els.push(<circle key={i} cx={x0 + d * (260 + 520 * c)} cy={y0 + d * (b - 0.6) * 160} r={(2.5 + 4 * c) * (1 - k * 0.6)} fill={i % 3 ? RED : '#FF8A9A'} opacity={1 - k} />);
    }
  }
  return (
    <g>
      <defs><clipPath id={`${g}c`}><circle cx={cx} cy={cy} r={r * (t < T.back ? 0.98 : 8)} /></clipPath></defs>
      <g clipPath={`url(#${g}c)`}>{els}</g>
    </g>
  );
};

const Balcony: React.FC<{t: number; poses: [number, YouPose][]; walk?: boolean; glass: number; red: number; gold: number; gather?: number; jolt?: number; children?: React.ReactNode; over?: React.ReactNode}> = ({t, poses, walk, glass, red, gold, gather = 0, jolt = 0, children, over}) => {
  const c = camBal(t);
  const p = youAt(t);
  const h = headOf(p);
  const beat = heartbeat(t, [T.back, T.back + 0.28, T.back + 1.0, T.back + 1.28]);
  const g = uid('chest', 'c01');
  const hush = t >= T.hush && t < T.hush + 0.7 ? 1 : 0;
  return (
    <g>
      <BalconyBack t={t} c={c} hush={hush} />
      <g transform={camTr(c)}>
        <g transform={`translate(${jolt} 0)`}>
          <YouPerson t={t} id="c01you" x={p.x} y={p.y} s={p.s} poses={poses} walk={walk} />
          <HeadGlass t={t} id="c01hg" cx={h.cx} cy={h.cy} r={h.r} glass={glass} red={red} gold={gold} gather={gather} />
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
      {over}
    </g>
  );
};

// S4 · 7.15–9.40 · the built balcony: near-silence, a red static line, his head turns to glass
export const S4: React.FC<{t: number}> = ({t}) => {
  const glass = ease.out(clamp01((t - T.voice) / 0.4));
  const c = camBal(t);
  const [sx, sy] = toScr(c, YOU0.x, YOU0.y - 330 * YOU0.s);
  cueSfx('tease', 'c01-voice', t >= T.voice && t < T.voice + 0.3, sx, {at: T.voice, hit: 0.15});
  return <Balcony t={t} poses={[[T.s4 - 1, 'idle']]} glass={glass} red={glass} gold={0} over={<StaticLine t={t} at={T.stat} y={sy + 60} />} />;
};

// S5 · 9.40–10.85 · close on his glass head: red ripples, the push in, the ripples gather to one point
export const S5: React.FC<{t: number}> = ({t}) => {
  const gather = ease.inOut(clamp01((t - T.gather) / 0.4));
  return <Balcony t={t} poses={[[T.s4 - 1, 'idle']]} glass={1} red={ease.out(clamp01((t - T.ripple + 0.2) / 0.3))} gold={0} gather={gather} />;
};

// S6 · 10.85–13.80 · ★ the whisper «نط» flickers inside — he flinches — STEPS BACK; the word turns to dust
export const S6: React.FC<{t: number}> = ({t}) => {
  const p = youAt(t);
  const h = headOf(p);
  const c = camBal(t);
  const red = 1 - ease.inOut(clamp01((t - T.back) / 0.5));
  const gold = ease.inOut(clamp01((t - T.back - 0.1) / 0.5));
  const jt = t - T.flinch;
  const jolt = jt > 0 ? -14 * Math.sin(jt * 30) * Math.exp(-jt * 9) : 0;
  const ring = clamp01(jt / 0.22);
  const gather = 1 - clamp01((t - T.jump) / 0.15);
  return (
    <Balcony t={t} poses={[[T.s4 - 1, 'idle'], [T.flinch, 'shock'], [T.back, 'walk'], [T.door - 0.05, 'idle']]} walk={t > T.back && t < T.door - 0.05} glass={1} red={red} gold={gold} gather={gather} jolt={jolt}>
      <Whisper t={t} cx={h.cx} cy={h.cy} r={h.r} z={c.z} />
      {jt > 0 && ring < 1 && <circle cx={h.cx} cy={h.cy} r={h.r * (1.05 + 0.6 * ease.out(ring))} fill="none" stroke="#FFFFFF" strokeWidth={9 * (1 - ring)} opacity={1 - ring} />}
    </Balcony>
  );
};

// S7 · 13.80–15.20 · his back to the warm door: facepalm, «وش فيني أنا؟», the red «مجنون؟» tag slaps on
export const S7: React.FC<{t: number}> = ({t}) => {
  const c = camBal(t);
  const h = headOf(youAt(t));
  const [hx, hy] = toScr(c, h.cx, h.cy);
  return (
    <Balcony
      t={t}
      poses={[[T.s7 - 1, 'idle'], [T.palm, 'facepalm']]}
      glass={1 - ease.inOut(clamp01((t - T.s7) / 0.5))}
      red={0}
      gold={1 - ease.inOut(clamp01((t - T.s7 - 0.3) / 0.5))}
      over={
        <g>
          <Bubble t={t} at={T.bubble} lines={['وش فيني أنا؟']} x={hx + 470} y={hy - 170} tx={hx + 150} ty={hy - 30} size={68} />
          <GlitchTag t={t} id="c01crazy7" at={T.crazy} x={hx + 10} y={hy - 210} s={1.1} text="مجنون؟" rot={-10} />
        </g>
      }
    />
  );
};

// ══ S8 · 15.20–16.35 · the home stage: «مجنون؟» on him — AZTIKA: «انت مو مجنون» — a gold sweep cracks it off ════════════
export const S8: React.FC<{t: number}> = ({t}) => {
  const px = 800, base = 836, s = 0.9;
  const hy = base - 330 * s;
  const sw = clamp01((t - (T.crack - 0.12)) / 0.35);
  const swx = moveTo(t, T.crack - 0.12, 540, 1080, 0.35);
  const ck = clamp01((t - T.crack) / 0.2);
  const g = uid('sweep', 'c01');
  return (
    <g>
      <NightSky t={t} id="c01s8sky" />
      <Rays t={t} id="c01s8r" tone="violet" x={px} y={560} />
      <GridFloor id="c01s8f" t={t} />
      <HoloRing x={px} y={base} rx={260} t={t} />
      <YouPerson t={t} id="c01you8" x={px} y={base} s={s} poses={[[T.s8 - 1, 'facepalm'], [T.point, 'shock'], [T.crack + 0.2, 'cheer']]} />
      <GlitchTag t={t} id="c01crazy8" at={T.s8 - 1} x={px + 10} y={hy - 40} s={1.05} text="مجنون؟" rot={-10} out={T.crack + 0.18} />
      {ck > 0 && ck < 1 && <path d={`M${px - 120} ${hy - 70} l60 30 l-20 22 l70 18 l-16 26 l80 4`} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinejoin="round" opacity={1 - ck} />}
      {sw > 0 && sw < 1 && (
        <g>
          <defs><filter id={`${g}b`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={12} /></filter></defs>
          <path d={`M${swx - 60} ${hy - 230} L${swx + 30} ${hy - 230} L${swx - 90} ${hy + 140} L${swx - 180} ${hy + 140} Z`} fill={GOLD} opacity={0.75 * Math.sin(Math.PI * sw)} filter={`url(#${g}b)`} />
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

// ══ S9–S10 · the mystery pillar: «له اسم علمي» — three scientists study it — the «؟» flashes, they jump back ════════════
const SCI: {x: number; flip: boolean; prop: StoryProp; at: number; hair?: 'short' | 'bun' | 'bald'}[] = [
  {x: 1150, flip: true, prop: 'clipboard', at: T.sci, hair: 'short'},
  {x: 640, flip: false, prop: 'book', at: T.sci + 0.15, hair: 'bald'},
  {x: 420, flip: false, prop: 'pen', at: T.sci + 0.3, hair: 'bun'},
];
const PX = 900, PBOX = 836 - 300 - 110 - 12;
const PillarScene: React.FC<{t: number; z: number}> = ({t, z}) => {
  const glow = clamp01((t - T.glow) / 0.85);
  const g = uid('qglow', 'c01');
  return (
    <g transform={`translate(${PX} 600) scale(${z.toFixed(4)}) translate(${-PX} -600)`}>
      <NightSky t={t} id="c01s9sky" />
      <Rays t={t} id="c01s9r" tone="violet" x={PX} y={500} />
      <GridFloor id="c01s9f" t={t} />
      <MysteryPillar t={t} at={T.pillar} x={PX} id="c01s9p" />
      {glow > 0 && (
        <g>
          <defs><filter id={`${g}b`} x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation={30} /></filter></defs>
          <circle cx={PX} cy={PBOX} r={150 + 40 * glow} fill="#FFE07A" opacity={(0.15 + 0.55 * glow) * (0.9 + 0.1 * Math.sin(t * 9))} filter={`url(#${g}b)`} />
        </g>
      )}
      {SCI.map((sc, i) => {
        const p = clamp01((t - sc.at) / 0.3);
        if (p <= 0) return null;
        const q = popRef(p);
        cueSfx('pop', `c01-sci-${i}`, t >= sc.at && t < sc.at + 0.3, sc.x, {at: sc.at, hit: 0.125});
        const dir = sc.x > PX ? 1 : -1;
        const lean = -dir * (7 * ease.inOut(clamp01((t - T.lean) / 0.5)) + 5 * ease.inOut(clamp01((t - T.glow) / 0.6)));
        const jt = t - T.shock;
        const out = moveTo(t, T.shock, 0, 80, 0.4, ease.out);
        const hop = jt > 0 && jt < 0.4 ? -50 * Math.sin((Math.PI * jt) / 0.4) : 0;
        const rot = jt > 0 ? lean * (1 - clamp01(jt / 0.2)) : lean;
        return (
          <g key={i} transform={`translate(${sc.x + dir * out} ${836 + hop}) rotate(${rot}) scale(${q.s})`} opacity={q.o}>
            <StoryPerson x={0} y={0} s={0.74} t={t} id={`c01sci${i}`} role="scientist" outfit="labcoat" glasses rim="#7FD8FF" hair={sc.hair} prop={sc.prop} flip={sc.flip} pose={t >= T.shock ? 'shock' : t >= T.lean ? 'think' : 'hold'} />
          </g>
        );
      })}
    </g>
  );
};
const SCI_WORDS = [
  {w: 'له', at: T.w1},
  {w: 'اسم', at: T.w2},
  {w: 'علمي', at: T.w3, tone: 'gold' as const},
];
export const S9: React.FC<{t: number}> = ({t}) => (
  <g>
    <PillarScene t={t} z={1} />
    <WordPop t={t} id="c01sciw" words={SCI_WORDS} y={170} size={130} right={1560} />
  </g>
);
export const S10: React.FC<{t: number}> = ({t}) => {
  const z = keyv(t, [[T.s10, 1.0], [T.shock, 1.15]]);
  cueSfx('rise', 'c01-hum', t >= T.glow && t < T.glow + 0.3, PX, {at: T.glow, hit: 0.1, gain: 0.7});
  return (
    <g>
      <PillarScene t={t} z={z} />
      <RevealRing t={t} at={T.shock} x={PX} y={600 + (PBOX - 600) * z} r={300} />
      <Flash t={t} at={T.shock} strength={0.45} />
    </g>
  );
};

// ══ S11–S15 · THE BRAIN BOARD — one continuous camera across five shots (joined by invisible cuts) ═══════════════════
const BOARD = boardJson as unknown as Omit<BrainBoardProps, 't' | 'id'>;
const BP = {...BOARD, at: T.s11 + 0.1, focus: [] as {at: number; n: number}[]};
const [S10X, S10Y] = socketXY(10, BP);
const [S1X, S1Y] = socketXY(1, BP);
const C10 = clampCam(lerp(S10X, 960, 0.3), lerp(S10Y + 50, 470, 0.3), 1.25);
const C1 = clampCam(lerp(S1X, 960, 0.3), lerp(S1Y + 50, 470, 0.3), 1.3);
const DOWN = clampCam(960, 700, 1.25);
const boardCam = (t: number): Cam => {
  const c = camAt(t, [
    [T.s11, 960, 540, 1.14],
    [T.s11 + 0.75, 960, 540, 1.0],
    [T.fly, 960, 540, 1.01],
    [T.lock + 0.35, C10.cx, C10.cy, C10.z],
    [T.s12, C10.cx, C10.cy, C10.z * 1.01],
    [T.s12 + 0.8, 960, 540, 1.0],
    [T.s13, 960, 540, 1.02],
    [T.s13 + 0.8, DOWN.cx, DOWN.cy, DOWN.z],
    [T.rise, DOWN.cx, DOWN.cy, DOWN.z * 1.02],
    [T.rise + 0.9, C1.cx, C1.cy, C1.z],
    [T.end + 1, C1.cx, C1.cy, C1.z * 1.02],
  ]);
  return clampCam(c.cx, c.cy, c.z);
};
const BoardWorld: React.FC<{t: number; children?: React.ReactNode; over?: React.ReactNode; back?: React.ReactNode}> = ({t, children, over, back}) => {
  const cam = boardCam(t);
  const rise = 260 * (1 - ease.out(clamp01((t - T.s11 - 0.05) / 0.65)));
  return (
    <g>
      <g transform={camTr(cam)}>
        <NightSky t={t} id="c01bsky2" />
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

// S11 · 20.65–22.45 · the board is born: the pillar sinks, the brain rises, the box flies to #10, the padlock clamps
export const S11: React.FC<{t: number}> = ({t}) => {
  const g = uid('sink', 'c01');
  const sink = 340 * ease.in(clamp01((t - T.s11) / 0.42));
  const [ax, ay] = move(t, T.s11, [PX, PBOX], [600, 250], 0.6);
  const [bx, by] = move(t, T.fly, [ax, ay], [S10X, S10Y], 0.45);
  const size = moveTo(t, T.s11, 220, 150, 0.6) * (t > T.fly ? lerp(1, 0.62, ease.inOut(clamp01((t - T.fly) / 0.45))) : 1);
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
              <g transform={`translate(0 ${sink})`}><MysteryPillar t={t} x={PX} id="c01s11p" /></g>
            </g>
          </g>
        ) : null
      }
    >
      {boxO > 0 && <g opacity={boxO}><MysteryBox t={t} x={bx} y={by} size={size} id="c01s11box" /></g>}
    </BoardWorld>
  );
};

/** the brain pulses and every nerve flashes out to the sockets */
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

// S12 · 22.45–25.05 · the road map: nine ghost sockets, «تسعة أشياء غريبة», the brain pulses
export const S12: React.FC<{t: number}> = ({t}) => {
  cueSfx('glitch', 'c01-zap', t >= T.zap && t < T.zap + 0.3, 960, {at: T.zap, hit: 0.05, gain: 0.7});
  return (
    <BoardWorld t={t} over={<WordPop t={t} id="c01nine" words={NINE} y={930} size={NINE_SIZE} right={960 + NINE_W / 2} out={T.s13 - 0.2} />}>
      <NerveFlash t={t} />
    </BoardWorld>
  );
};

// S13–S14 · the week: seven day tiles, each with a coming chapter's icon; «أنت» walks past on his phone
const DAYS = ['open-door', 'bubble-sin', 'headphones', 'smartphone', 'red-car', 'giant-eye', 'silver-spoon'];
const TILE = {w: 150, h: 172, gap: 14, y: 800, cx: 900};
const tileX = (i: number) => TILE.cx + (3 - i) * (TILE.w + TILE.gap); // i = 0 → the rightmost (Arabic order)
const YOU_S = 0.82;
const youWalk = (t: number): [number, number] => {
  if (t < T.rise) return move(t, T.walk, [160, 1050], [1150, 1050], 1.6);
  return move(t, T.rise, [1150, 1050], [2250, 1050], 1.1);
};
const DayTiles: React.FC<{t: number; px: number}> = ({t, px}) => (
  <g>
    {DAYS.map((name, i) => {
      const at = T.tiles + i * 0.13;
      const p = clamp01((t - at) / 0.3);
      if (p <= 0) return null;
      const q = popRef(p);
      const x = tileX(i);
      cueSfx('tick', `c01-day-${i}`, t >= at && t < at + 0.25, x, {at, hit: 0.1});
      const near = t > T.walk && t < T.rise + 0.4 ? clamp01(1 - Math.abs(px - x) / 100) : 0;
      return (
        <g key={i} transform={`translate(${x} ${TILE.y}) scale(${q.s})`} opacity={q.o}>
          <rect x={-TILE.w / 2 - 8} y={-TILE.h / 2 - 8} width={TILE.w + 16} height={TILE.h + 16} rx={26} fill={GOLD} opacity={0.18 + 0.55 * near} />
          <rect x={-TILE.w / 2} y={-TILE.h / 2} width={TILE.w} height={TILE.h} rx={22} fill="#1E1840" opacity={0.92} stroke={GOLD} strokeWidth={5} />
          <rect x={-TILE.w / 2 + 12} y={-TILE.h / 2 + 12} width={12} height={TILE.h - 24} rx={6} fill="#FFFFFF" opacity={0.12} />
          <g opacity={0.85 + 0.15 * near}><ArtIcon name={name} s={120 * (1 + 0.14 * near)} /></g>
        </g>
      );
    })}
  </g>
);
const Week: React.FC<{t: number; you?: boolean}> = ({t, you}) => {
  const [px, py] = youWalk(t);
  const walking = (t > T.walk && t < T.walk + 1.6) || t > T.rise;
  const qp = clamp01((t - T.dunno) / 0.3);
  const q = popRef(qp);
  const qo = 1 - clamp01((t - T.rise) / 0.3);
  const glance = ease.inOut(clamp01((t - T.shrug) / 0.3)) * (1 - ease.inOut(clamp01((t - T.rise) / 0.3)));
  return (
    <BoardWorld
      t={t}
      over={
        <g>
          <defs>
            <linearGradient id="c01dim" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0B0420" stopOpacity="0.6" />
              <stop offset="0.55" stopColor="#0B0420" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x={0} y={0} width={W} height={H} fill="url(#c01dim)" opacity={ease.inOut(clamp01((t - T.s13) / 0.6)) * (1 - ease.inOut(clamp01((t - T.rise) / 0.8)))} />
          <NPill text="تقريباً كل أسبوع" x={TILE.cx * 1.25 - 240} y={548} size={56} kind="white" id="c01week" p={(t - T.pill) / 0.3} />
        </g>
      }
    >
      <DayTiles t={t} px={px} />
      {you && px < 2200 && (
        <g>
          <YouPerson t={t} id="c01you14" x={px} y={py} s={YOU_S} phoneHand glance={glance} poses={[[T.walk - 1, 'walk'], [T.dunno, 'think'], [T.rise, 'walk']]} walk={walking} />
          {qp > 0 && qo > 0 && (
            <g transform={`translate(${px + 110} ${py - 410 * YOU_S + 10}) scale(${q.s})`} opacity={q.o * qo}>
              <GlowText text="؟" x={0} y={0} size={112} tone="gold" id="c01dunno" />
            </g>
          )}
        </g>
      )}
    </BoardWorld>
  );
};
export const S13: React.FC<{t: number}> = ({t}) => <Week t={t} />;
export const S14: React.FC<{t: number}> = ({t}) => {
  cueSfx('tease', 'c01-dunno', t >= T.dunno && t < T.dunno + 0.3, 1200, {at: T.dunno, hit: 0.1});
  return <Week t={t} you />;
};

// S15 · 30.10–30.88 · socket 1 brightens; a tear-off card flips from «اليوم» back to «أمس»
const DayCard: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => {
  const p = clamp01((t - T.card) / 0.3);
  if (p <= 0) return null;
  const q = popRef(p);
  cueSfx('pop', 'c01-card', t >= T.card && t < T.card + 0.3, x, {at: T.card, hit: 0.125});
  cueSfx('page', 'c01-flip', t >= T.flip && t < T.flip + 0.3, x, {at: T.flip, hit: 0.15});
  const w = 250, h = 280, top = -h / 2;
  const k = ease.inOut(clamp01((t - T.flip + 0.16) / 0.32));
  const sy = 1 - 2 * k;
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
export const S15: React.FC<{t: number}> = ({t}) => {
  const k = clamp01((t - T.sock1) / 0.5);
  cueSfx('sparkle', 'c01-sock1', t >= T.sock1 && t < T.sock1 + 0.3, 1600, {at: T.sock1, hit: 0.2});
  const cam = boardCam(t);
  const [sx, sy] = toScr(cam, S1X, S1Y);
  return (
    <BoardWorld t={t} over={<DayCard t={t} x={sx - 360} y={sy - 10} />}>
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
