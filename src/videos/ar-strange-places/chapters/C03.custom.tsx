// Custom shots for C03 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C03 · نار الكم أسبوع — Darvaza: 1971 rig → collapse → gas → flare → «a few weeks» → «more than 50 years» → globe.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, flyOut, lerp, noise1, popRef, rand} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {W, H} from '../../../kit/theme';
import {GlowText, NPill, NightSky, RevealRing, Sparkle, WordPop, YearBadge, textWidth, nightFont} from '../../../kit/night';
import {Bokeh, Bubble, Flash, HeroObject, Rays, Stamp} from '../../../kit/night-fx';
import {StoryPerson, SunsetWorld} from '../../../kit/night-worlds';
import {StoryCrowd} from '../../../kit/night-story';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {Phone} from '../../../kit/night-ui';
import {move, moveTo} from '../../../kit/night-scenes';

import {cueSfx} from '../../../kit/sfx';
import {EarthSlice, GlobeScene, GlobeBoardProps, GlobeStation, RuleTablet, globeCamT, globePinXY, sliceAnchors} from '../shared';
import {OUT, mixH} from '../shared/util';
import GLOBE from '../../../../videos/ar-strange-places/globe.json';

// ---------------------------------------------------------------- times (ALL absolute — the director shifts them by Δ)
const T = {
  s1: 101.9, haf: 101.93, mush: 102.46, //                «الحفرة المشتعلة»
  s2: 103.27, year: 103.31, turk: 106.01, team: 107.71, drill: 108.51, gas: 109.76, oil: 110.16, // «سنة 1971 … تركمانستان … فريق … يحفر … غاز ونفط»
  s3: 110.59, shake: 110.66, collapse: 112.41, rig: 113.01, sink: 113.21, fall: 114.46, hole: 115.01, // «وفجأة … انهارت، والحفّارة … طاحت في حفرة كبيرة»
  s4: 115.93, wisps: 116.56, gasPill: 117.61, //             «والحفرة بدت تطلّع غاز»
  s5: 118.15, ask: 118.71, swell: 120.01, flare: 121.16, toss: 121.76, boom: 122.26, // «وش تسوي … حفرة تطلّع غاز؟ قرروا يوَلّعونه»
  s6: 122.43, nod: 123.31, burn: 123.76, tablet: 124.76, leave: 126.91, // «بسيطة: نحرق الغاز، وخلال كم أسبوع … تِطْفى لحالها»
  s7: 127.77, page2: 128.16, page3: 128.51, years: 128.81, crack: 129.76, fifty: 130.41, sana: 130.96, // «الكم أسبوع هذي… صارت أكثر من 50 سنة»
  s8: 131.43, width: 131.91, pitch: 133.16, pitchPill: 133.46, // «عَرْضها تقريبًا بعَرْض ملعب كورة»
  s9: 134.13, night: 135.61, day: 136.01, //                   «والنار فيها شغّالة ليل ونهار»
  s10: 136.61, stop: 137.61, dark: 138.31, //                  «وضَوّها يبان من بعيد في الليل»
  s11: 138.94, q: 139.46, say: 139.76, still: 140.81, where: 142.06, under: 143.06, // «والحفّارة اللي طاحت؟ يقولون … للحين هناك، في مكان ما تحت النار»
  s12: 143.61, news: 144.21, live: 145.56, notOut: 146.46, // «آخر الأخبار … للحين ما انطفت»
  s13: 147.01, stamp: 147.31, tourists: 148.36, flashes: 149.67, more: 150.41, // «غلطة حفر، صارت مكان يجيه السياح من كل مكان»
  s14: 151.21, wahbahFocus: 149.21, turn: 151.11, // «والأسابيع اللي كانوا متوقعينها» (pin/route/fly/chip times: globe.json)
  s15: 154.83, engineer: 155.76, //                       «بس هذي الحفرة سوّاها الإنسان»
  s16: 156.75, route: 157.41, red: 158.31, harsh: 159.61, end: 161.05, // «خلنا نروح لمكان سوّته الطبيعة نفسها، وهو أقسى بكثير»
};

const SLUG = 'ar-strange-places';
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const BG = (n: string) => `${SLUG}/bg/${n}.jpg`;
const FIRE_TILE = {src: EL('darvaza-fire-tile'), ar: 1.275};
const ENG = '#FF7A45', CYAN = '#7FD8FF', GOLD = '#FCC018', FIRE = '#FF8A2A';
type P2 = [number, number];

// ---------------------------------------------------------------- local helpers
/** a generated image centred at x,y (h tall) — layerable + movable */
const Pic: React.FC<{src: string; x: number; y: number; h: number; ar: number; o?: number; s?: number; rot?: number; glow?: string; id: string}> = ({src, x, y, h, ar, o = 1, s = 1, rot = 0, glow, id}) => {
  if (o <= 0.001 || s <= 0.001) return null;
  const w = h * ar;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o} {...lb('object', id)}>
      <foreignObject x={-w / 2 - 50} y={-h / 2 - 50} width={w + 100} height={h + 100}>
        <div style={{position: 'relative', width: w + 100, height: h + 100}}>
          <Img src={staticFile(src)} style={{position: 'absolute', left: 50, top: 50, width: w, height: h, filter: glow ? `drop-shadow(0 0 10px ${glow}) drop-shadow(0 0 30px ${glow}aa)` : 'drop-shadow(0 10px 8px rgba(0,0,0,0.45))'}} />
        </div>
      </foreignObject>
    </g>
  );
};

/** soft radial light */
const Glow: React.FC<{x: number; y: number; rx: number; ry?: number; color: string; o?: number; id: string}> = ({x, y, rx, ry, color, o = 1, id}) => {
  if (o <= 0.01) return null;
  const g = uid('c03glow', id);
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

/** an eased arc move: [x, y, k] */
const arc = (t: number, at: number, from: P2, to: P2, lift: number, dur = 0): [number, number, number] => {
  const [x, y] = move(t, at, from, to, dur);
  const dist = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
  const k = clamp01(Math.hypot(x - from[0], y - from[1]) / dist);
  return [x, y - lift * Math.sin(Math.PI * k), k];
};

/** the painted plate's camera (same maths as kit PlateWorld) → plate fractions (u, v) to screen points */
type PV = {x: number; y: number; s: number};
const plateCam = (t: number, at: number, dur: number, from: PV, to: PV) => {
  const k = ease.inOut(clamp01((t - at) / dur));
  const s = lerp(from.s, to.s, k), fx = lerp(from.x, to.x, k), fy = lerp(from.y, to.y, k);
  const w = W * s, h = H * s;
  const left = Math.min(0, Math.max(W - w, W / 2 - fx * w)), top = Math.min(0, Math.max(H - h, H / 2 - fy * h));
  return {s, pt: (u: number, v: number): P2 => [left + u * w, top + v * h]};
};

/** a Soviet engineer (hardhat + overalls, red-orange rim = the 1971 side) */
const Engineer: React.FC<{x: number; y: number; s: number; t: number; id: string; pose?: 'idle' | 'point' | 'hold' | 'up' | 'talk' | 'shock' | 'think' | 'cheer' | 'walk'; flip?: boolean}> = ({x, y, s, t, id, pose = 'idle', flip}) => (
  <g {...lb('object', id)}>
    <ellipse cx={x} cy={y + 4} rx={70 * s} ry={14 * s} fill="#000000" opacity={0.35} />
    <StoryPerson x={x} y={y} s={s} t={t} id={id} role="engineer" hat="hardhat" outfit="overalls" rim={ENG} pose={pose} flip={flip} />
  </g>
);

/** soft irregular flame blobs (rounded tips, different heights, additive glow) along a pit (cx, cy) of half-width rx */
const FireTongues: React.FC<{t: number; cx: number; cy: number; rx: number; h: number; n?: number; k: number; seed?: number}> = ({t, cx, cy, rx, h, n = 9, k, seed = 1}) => {
  if (k <= 0.01) return null;
  const g = uid('c03fire', seed, n);
  const blobs = Array.from({length: n}, (_, i) => {
    const u = (rand(seed * 7 + i * 3) - 0.5) * 1.7;
    const fx = cx + u * rx;
    const fl = 0.75 + 0.25 * Math.sin(t * (4.5 + rand(i + seed) * 3.5) + i * 2.3);
    const fh = h * k * (0.35 + 0.65 * rand(seed * 11 + i)) * fl * (1 - Math.abs(u) * 0.35);
    const fw = (0.22 + rand(i * 5 + seed) * 0.22) * rx;
    const lean = Math.sin(t * 1.7 + i) * fw * 0.25;
    return {fx, fh, fw, lean};
  }).sort((a, b) => b.fh - a.fh);
  const shape = (b: {fx: number; fh: number; fw: number; lean: number}, sc: number) => {
    const w = b.fw * sc, hh = b.fh * sc;
    return `M${b.fx - w} ${cy} C${b.fx - w * 1.05} ${cy - hh * 0.55} ${b.fx - w * 0.35 + b.lean} ${cy - hh * 0.85} ${b.fx + b.lean} ${cy - hh} C${b.fx + w * 0.35 + b.lean} ${cy - hh * 0.85} ${b.fx + w * 1.05} ${cy - hh * 0.55} ${b.fx + w} ${cy} Z`;
  };
  return (
    <g opacity={Math.min(1, k)} style={{mixBlendMode: 'screen'}}>
      <defs><filter id={g} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={Math.max(4, rx * 0.06)} /></filter></defs>
      <ellipse cx={cx} cy={cy - h * 0.2} rx={rx * 1.1} ry={h * 0.5} fill="#FF7A1C" opacity={0.45} filter={`url(#${g})`} />
      {blobs.map((b, i) => <path key={'o' + i} d={shape(b, 1)} fill="#FF6A1C" opacity={0.85} filter={`url(#${g})`} />)}
      {blobs.map((b, i) => <path key={'m' + i} d={shape(b, 0.72)} fill="#FFA63A" opacity={0.9} />)}
      {blobs.map((b, i) => <path key={'c' + i} d={shape(b, 0.42)} fill="#FFE27A" opacity={0.95} />)}
    </g>
  );
};

/** a small icon disc (dark disc, coloured rim) with a symbol — gas flame / oil drop */
const IconDisc: React.FC<{x: number; y: number; r: number; kind: 'gas' | 'oil'; p: number; id: string}> = ({x, y, r, kind, p, id}) => {
  if (p <= 0) return null;
  const q = popRef(p);
  const rim = kind === 'gas' ? '#57D9FA' : GOLD;
  return (
    <g transform={`translate(${x} ${y}) scale(${q.s})`} opacity={q.o} {...lb('object', id)}>
      <circle r={r + 16} fill={rim} opacity={0.25} />
      <circle r={r} fill="#160C2C" stroke={OUT} strokeWidth={7} />
      <circle r={r - 8} fill="none" stroke={rim} strokeWidth={5} />
      {kind === 'gas' ? (
        <g transform={`scale(${r / 70})`}>
          <path d="M0 -44 C22 -18 34 0 30 18 C26 38 -26 38 -30 18 C-34 0 -16 -14 0 -44 Z" fill="#3AA8FF" stroke={OUT} strokeWidth={5} />
          <path d="M0 -8 C10 4 16 12 14 22 C12 32 -12 32 -14 22 C-16 12 -8 4 0 -8 Z" fill="#CFF4FF" />
        </g>
      ) : (
        <g transform={`scale(${r / 70})`}>
          <path d="M0 -46 C16 -20 32 2 32 18 A32 32 0 0 1 -32 18 C-32 2 -16 -20 0 -46 Z" fill="#1A1424" stroke={GOLD} strokeWidth={5} />
          <path d="M-14 8 A16 16 0 0 0 -6 28" fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
        </g>
      )}
    </g>
  );
};

// ================================================================= S1 · 101.9 · «الحفرة المشتعلة» — the station sign
export const S1: React.FC<{t: number}> = ({t}) => {
  const right = 960 + textWidth('الحفرة المشتعلة', 130) / 2;
  cueSfx('fire', 'c3-s1-fire', t >= T.haf && t < T.haf + 0.3, 960, {at: T.haf, hit: 0.3});
  return (
    <g>
      <NightSky t={t} id="c3s1" />
      <Rays t={t} id="c3s1r" tone="orange" x={960} y={610} />
      <Bokeh t={t} n={22} color="#FF9A3D" seed={3} />
      <PlateFx t={t} kind="embers" density={0.8} seed={4} />
      <Glow x={960} y={640} rx={520} ry={360} color={FIRE} o={0.45} id="c3s1g" />
      <RevealRing t={t} at={T.haf} x={960} y={620} r={310} color="#FFB347" />
      <HeroObject t={t} at={T.haf} src={FIRE_TILE.src} ar={FIRE_TILE.ar} x={960} y={620} h={440} glow={FIRE} enter="rise" id="c3s1hero" />
      <WordPop t={t} id="c3s1w" y={190} size={130} right={right} words={[{w: 'الحفرة', at: T.haf}, {w: 'المشتعلة', at: T.mush, tone: 'gold'}]} />
    </g>
  );
};

// ================================================================= S2 · 103.27 · «سنة 1971، في صحراء تركمانستان … فريق سوفييتي يحفر … غاز ونفط»
const RIG = {at: T.s2, dur: 7.4, from: {x: 0.5, y: 0.5, s: 1.0}, to: {x: 0.62, y: 0.52, s: 1.2}};
export const S2: React.FC<{t: number}> = ({t}) => {
  const cam = plateCam(t, RIG.at, RIG.dur, RIG.from, RIG.to);
  const base = cam.pt(0.76, 0.66); // the derrick's foot in the plate
  const drilling = t >= T.drill;
  // the drill: a spinning rotary table + clank dust at the derrick foot
  const spin = drilling ? (t - T.drill) * 540 : 0;
  const clank = drilling ? (t - T.drill) % 0.5 : -1;
  if (drilling) for (let i = 0; i < 4; i++) cueSfx('thump', `c3-clank-${i}`, t >= T.drill + i * 0.5 && t < T.drill + i * 0.5 + 0.15, base[0], {at: T.drill + i * 0.5, hit: 0.03, gain: 0.5});
  const team = [0.5, 0.56, 0.62, 0.68];
  const gasXY: P2 = [800, 395], oilXY: P2 = [1060, 395];
  return (
    <g>
      <PlateWorld t={t} src={BG('karakum-rig-1971')} id="c3rig" look="natural" at={RIG.at} dur={RIG.dur} from={RIG.from} to={RIG.to} />
      <PlateFx t={t} kind="dust" density={1} seed={2} />
      {/* work light at the derrick foot */}
      <Glow x={base[0]} y={base[1] - 40 * cam.s} rx={200 * cam.s} color="#FFD27A" o={drilling ? 0.55 + 0.2 * Math.sin(t * 9) : 0.3} id="c3s2l" />
      {drilling && (
        <g transform={`translate(${base[0]} ${base[1] - 20 * cam.s}) scale(${cam.s})`}>
          <ellipse rx={58} ry={18} fill="#3A3448" stroke={OUT} strokeWidth={6} />
          {[0, 60, 120].map((a) => {
            const r = ((spin + a) * Math.PI) / 180;
            return <line key={a} x1={Math.cos(r) * -50} y1={Math.sin(r) * -15} x2={Math.cos(r) * 50} y2={Math.sin(r) * 15} stroke="#FFB347" strokeWidth={6} strokeLinecap="round" />;
          })}
          <rect x={-8} y={-60} width={16} height={60} fill="#B9BED0" stroke={OUT} strokeWidth={4} />
          {clank >= 0 && clank < 0.35 && [0, 1, 2].map((i) => (
            <circle key={i} cx={(i - 1) * 50} cy={-4 - clank * 60} r={14 + clank * 70} fill="#E8D2B0" opacity={0.45 * (1 - clank / 0.35)} />
          ))}
        </g>
      )}
      {/* the Soviet team walks in from the left to the rig */}
      {t >= T.team - 0.1 && team.map((u, i) => {
        const at = T.team + i * 0.12;
        const uu = moveTo(t, at, -0.08 - i * 0.05, u, 1.1);
        const [x, y] = cam.pt(uu, 0.74 + (i % 2) * 0.035);
        const walking = t < at + 1.1;
        return <Engineer key={i} x={x} y={y} s={0.46 * cam.s} t={t} id={`c3s2e${i}`} pose={walking ? 'walk' : i === 3 && drilling ? 'point' : i === 1 && drilling ? 'hold' : 'idle'} />;
      })}
      {/* what they were after */}
      <IconDisc x={gasXY[0]} y={gasXY[1]} r={74} kind="gas" p={clamp01((t - T.gas) / 0.3)} id="c3s2gas" />
      {t >= T.gas + 0.15 && <NPill text="غاز" x={gasXY[0]} y={gasXY[1] + 112} size={48} kind="white" id="c3s2gp" p={(t - T.gas - 0.15) / 0.3} />}
      <IconDisc x={oilXY[0]} y={oilXY[1]} r={74} kind="oil" p={clamp01((t - T.oil) / 0.3)} id="c3s2oil" />
      {t >= T.oil + 0.15 && <NPill text="نفط" x={oilXY[0]} y={oilXY[1] + 112} size={48} kind="white" id="c3s2op" p={(t - T.oil - 0.15) / 0.3} />}
      {/* 1971 — counting back, top-left in the open sky (the derrick owns the right) */}
      <YearBadge t={t} at={T.year} year={1971} from={2024} x={470} y={200} label="سنة" id="c3s2y" size={120} />
      {t >= T.turk && <NPill text="صحراء تركمانستان" x={470} y={338} size={48} kind="white" id="c3s2t" p={(t - T.turk) / 0.3} />}
    </g>
  );
};

// ================================================================= S3 · 110.59 · «وفجأة، الأرض اللي تحتهم انهارت، والحفّارة كلها طاحت في حفرة كبيرة»
const SL3 = {x: 960, y: 560, w: 1720, h: 880, surface: 0.38, gas: {at: T.shake}, collapse: {at: T.sink, rigX: 0.5}};
export const S3: React.FC<{t: number}> = ({t}) => {
  const A = sliceAnchors(SL3);
  // the ground trembles («وفجأة»), the roof cracks («انهارت»), the rig crashes in («طاحت»)
  const env = (a: number, d: number, amp: number) => (t >= a ? amp * Math.exp(-(t - a) / d) : 0);
  const amp = (t >= T.shake && t < T.collapse ? 3 + 2 * clamp01((t - T.shake) / 1.7) : 0) + env(T.collapse, 0.5, 9) + env(T.fall, 0.35, 8);
  const sx = amp * noise1(t * 22, 3), sy = amp * noise1(t * 22, 9);
  const cr = clamp01((t - T.collapse) / 0.5);
  const crack = (dx: number, seed: number) => {
    const pts: P2[] = [[A.rigX + dx, A.surfaceY + 4]];
    for (let i = 1; i <= 5; i++) pts.push([A.rigX + dx * (1 - i * 0.16) + (rand(seed + i) - 0.5) * 36, A.surfaceY + 4 + i * 22]);
    return 'M' + pts.map((p) => p.join(' ')).join(' L');
  };
  const runners = [
    {x: A.rigX - 300, dir: -1}, {x: A.rigX - 200, dir: -1}, {x: A.rigX + 200, dir: 1}, {x: A.rigX + 300, dir: 1},
  ];
  const puff = (at: number, n: number, spread: number, key: string) => {
    const e = t - at;
    if (e < 0 || e > 1.4) return null;
    return Array.from({length: n}, (_, i) => {
      const k = ease.out(clamp01(e / 1.2));
      const px = A.rigX + (i - (n - 1) / 2) * spread * (0.4 + k), py = A.surfaceY - 10 - k * (40 + rand(i * 5) * 60);
      return <circle key={key + i} cx={px} cy={py} r={20 + k * (40 + rand(i * 3) * 30)} fill="#E8D2B0" stroke={OUT} strokeWidth={3} opacity={0.75 * (1 - clamp01((e - 0.5) / 0.9))} />;
    });
  };
  return (
    <g transform={`translate(${sx.toFixed(1)} ${sy.toFixed(1)}) ${zoomT(1.32, 960, A.surfaceY + 70)}`}>
      <NightSky t={t} id="c3s3sky" />
      <EarthSlice t={t} id="c3s3" {...SL3}>
        {/* cracks race down to the gas pocket */}
        {cr > 0 && [-70, 30, 90].map((dx, i) => (
          <path key={i} d={crack(dx, 11 + i * 7)} fill="none" stroke={OUT} strokeWidth={6} strokeLinecap="round" strokeDasharray={`${cr * 160} 400`} opacity={1 - clamp01((t - T.sink - 0.4) / 0.4)} />
        ))}
        {/* the team runs off both ways */}
        {runners.map((r, i) => {
          const x = moveTo(t, T.collapse + i * 0.06, r.x, r.x + r.dir * 900, 1.1);
          const running = t >= T.collapse && t < T.collapse + 1.2;
          return <Engineer key={i} x={x} y={A.surfaceY + 6} s={0.36} t={t} id={`c3s3e${i}`} pose={running ? 'walk' : t >= T.shake + 0.3 && t < T.collapse ? 'shock' : 'idle'} flip={r.dir < 0 && running} />;
        })}
        {puff(T.collapse, 5, 70, 'a')}
        {puff(T.fall, 7, 90, 'b')}
      </EarthSlice>
      {t >= T.collapse && <NPill text="انهارت" x={A.rigX + 430} y={A.surfaceY - 150} size={56} kind="red" id="c3s3p" p={(t - T.collapse) / 0.3} />}
    </g>
  );
};

// ================================================================= S4 / S5 · the fresh hole at dusk (one world, camera pulls back)
const HOLE = {x: 960, y: 800, rx: 380, ry: 110};
const holePath = (() => {
  const n = 28;
  const pts = Array.from({length: n}, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const j = 1 + (rand(i * 13 + 5) - 0.5) * 0.14;
    return [HOLE.x + Math.cos(a) * HOLE.rx * j, HOLE.y + Math.sin(a) * HOLE.ry * j] as P2;
  });
  return 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L') + ' Z';
})();

const DuskDesert: React.FC<{t: number; gasK: number; swell: number; id: string}> = ({t, gasK, swell, id}) => {
  const g = uid('c3dusk', id);
  return (
    <g>
      <SunsetWorld t={t} id={`${id}-sun`} skyline="desert" sunX={1520} sunY={560} />
      <defs>
        <linearGradient id={g + 's'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D99A62" />
          <stop offset="1" stopColor="#7A4A4A" />
        </linearGradient>
        <radialGradient id={g + 'h'} cx="0.5" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#05030F" />
          <stop offset="1" stopColor="#2A1420" />
        </radialGradient>
      </defs>
      {/* the sand */}
      <path d={`M-200 650 Q300 610 760 640 Q1240 670 2120 620 L2120 1300 L-200 1300 Z`} fill={`url(#${g}s)`} stroke={OUT} strokeWidth={6} />
      <path d={`M-200 700 Q420 668 900 690`} fill="none" stroke="#F2C08A" strokeWidth={5} opacity={0.6} />
      {/* long shadows of the broken rocks (low sun on the right) */}
      {Array.from({length: 9}, (_, i) => {
        const a = Math.PI * (0.95 + (i / 8) * 1.1);
        const rx = HOLE.x + Math.cos(a) * HOLE.rx * 1.05, ry = HOLE.y + Math.sin(a) * HOLE.ry * 1.05;
        return <path key={'s' + i} d={`M${rx} ${ry} l-${110 + rand(i) * 60} 14 l0 10 Z`} fill="#4A2A38" opacity={0.45} />;
      })}
      {/* the hole */}
      <path d={holePath} fill={`url(#${g}h)`} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M${HOLE.x - HOLE.rx * 0.92} ${HOLE.y + 8} Q${HOLE.x} ${HOLE.y + HOLE.ry * 1.15} ${HOLE.x + HOLE.rx * 0.92} ${HOLE.y + 8}`} fill="none" stroke="#8A4A3A" strokeWidth={16} opacity={0.55} />
      {Array.from({length: 14}, (_, i) => {
        const a = (i / 14) * Math.PI * 2 + 0.2;
        const px = HOLE.x + Math.cos(a) * HOLE.rx * 1.02, py = HOLE.y + Math.sin(a) * HOLE.ry * 1.05;
        const sz = 16 + rand(i * 7) * 22;
        return <path key={'r' + i} d={`M${-sz} ${sz * 0.4} L${-sz * 0.4} ${-sz * 0.6} L${sz * 0.7} ${-sz * 0.4} L${sz} ${sz * 0.5} Z`} transform={`translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${(rand(i) * 40 - 20).toFixed(0)})`} fill={i % 2 ? '#B4744A' : '#9A5E3C'} stroke={OUT} strokeWidth={4} />;
      })}
      {/* gas wisps curl up out of it */}
      {gasK > 0 && Array.from({length: 10}, (_, i) => {
        const ph = (t * 0.42 + i / 10) % 1;
        const bx = HOLE.x + (i - 4.5) * 64 + Math.sin(t * 1.3 + i) * 14;
        const rise = ph * (300 + swell * 220);
        const wid = (14 + ph * 26) * (1 + swell * 0.8);
        return <path key={'w' + i} d={`M${bx} ${HOLE.y - 10 - rise} q${26 * Math.sin(i + t * 1.5)} -40 0 -80 q-${22 * Math.cos(i + t)} -40 0 -80`} fill="none" stroke={i % 3 ? '#B8AFCC' : '#9C8FB8'} strokeWidth={wid} strokeLinecap="round" opacity={gasK * 0.5 * Math.sin(Math.PI * ph)} />;
      })}
      {/* the cloud swells over them («حفرة تطلّع غاز») */}
      {swell > 0 && Array.from({length: 9}, (_, i) => {
        const k = swell;
        const px = HOLE.x + (i - 4) * 150 * (0.5 + k * 0.7) + Math.sin(t * 0.8 + i) * 20, py = HOLE.y - 160 - k * (90 + rand(i * 5) * 120);
        return <circle key={'c' + i} cx={px} cy={py} r={60 + k * (70 + rand(i * 3) * 50)} fill={i % 2 ? '#A69CC0' : '#8E83AC'} opacity={0.32 * k} />;
      })}
    </g>
  );
};

/** world zoom around a point */
const zoomT = (z: number, cx: number, cy: number) => `translate(${cx} ${cy}) scale(${z.toFixed(4)}) translate(${-cx} ${-cy})`;

// S4 · 115.93 · «والحفرة بدت تطلّع غاز»
export const S4: React.FC<{t: number}> = ({t}) => {
  const gasK = clamp01((t - T.wisps) / 0.6) * (1 + 0.4 * clamp01((t - T.gasPill) / 0.6));
  cueSfx('wind', 'c3-s4-hiss', t >= T.wisps && t < T.wisps + 0.3, 960, {at: T.wisps, hit: 0.4, gain: 0.6});
  return (
    <g>
      <g transform={zoomT(1.3, 960, 760)}>
        <DuskDesert t={t} gasK={gasK} swell={0} id="c3d4" />
      </g>
      {t >= T.gasPill && <NPill text="غاز" x={1350} y={430} size={56} kind="cyan" id="c3s4p" p={(t - T.gasPill) / 0.3} />}
    </g>
  );
};

// S5 · 118.15 · «طيب، وش تسوي إذا عندك حفرة تطلّع غاز؟ قرروا يوَلّعونه»
const CREW: {x: number; y: number; dir: number}[] = [{x: 430, y: 930, dir: -1}, {x: 600, y: 965, dir: -1}, {x: 1330, y: 965, dir: 1}, {x: 1500, y: 930, dir: 1}];
export const S5: React.FC<{t: number}> = ({t}) => {
  const z = lerp(1.3, 1.0, ease.inOut(clamp01((t - T.s5) / 0.8)));
  const swell = ease.out(clamp01((t - T.swell) / 0.9));
  const gasK = 1.4;
  // the flare: struck by the man at the left rim, thrown into the hole
  const s = 0.56;
  const thrower = CREW[1];
  const tx = moveTo(t, T.swell + 0.05, thrower.x, thrower.x + thrower.dir * 70, 0.5);
  const hand: P2 = [tx + 130 * s, thrower.y - 360 * s];
  const flareOn = t >= T.flare;
  const [fx, fy, fk] = t >= T.toss ? arc(t, T.toss, hand, [HOLE.x, HOLE.y - 10], 230, 0.5) : [hand[0], hand[1], 0];
  const fb = t >= T.boom ? clamp01((t - T.boom) / 0.4) : 0;
  cueSfx('fire', 'c3-s5-strike', t >= T.flare && t < T.flare + 0.3, hand[0], {at: T.flare, hit: 0.1, gain: 0.8});
  cueSfx('whoosh', 'c3-s5-toss', t >= T.toss && t < T.toss + 0.3, hand[0], {at: T.toss, hit: 0.25});
  return (
    <g>
      <g transform={zoomT(z, 960, 760)}>
        <DuskDesert t={t} gasK={gasK} swell={swell} id="c3d5" />
        {CREW.map((c, i) => {
          const x = i === 1 ? tx : moveTo(t, T.swell + i * 0.05, c.x, c.x + c.dir * 70, 0.5);
          const pose = i === 1 && flareOn && t < T.toss + 0.1 ? 'up' : i === 3 && t >= T.ask && t < T.flare ? 'talk' : t >= T.swell && t < T.flare ? 'shock' : i === 0 || i === 2 ? 'think' : 'idle';
          return <Engineer key={i} x={x} y={c.y} s={s} t={t} id={`c3s5e${i}`} pose={pose} flip={c.dir > 0} />;
        })}
        {/* flare spark */}
        {flareOn && t < T.boom + 0.05 && (
          <g>
            <Glow x={fx} y={fy} rx={70} color="#FF5A3A" o={0.9} id="c3s5f" />
            <circle cx={fx} cy={fy} r={13} fill="#FFF1C8" stroke="#FF3A2A" strokeWidth={5} />
            {Array.from({length: 6}, (_, i) => {
              const a = t * 13 + i * 1.05;
              return <line key={i} x1={fx} y1={fy} x2={fx + Math.cos(a) * 30} y2={fy + Math.sin(a) * 30} stroke="#FFD24A" strokeWidth={4} strokeLinecap="round" />;
            })}
            {fk > 0 && fk < 1 && <path d={`M${hand[0]} ${hand[1]} Q${(hand[0] + fx) / 2} ${Math.min(hand[1], fy) - 120} ${fx} ${fy}`} fill="none" stroke="#FF8A2A" strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" opacity={0.6} />}
          </g>
        )}
        {/* WHOOMP — the fireball */}
        {fb > 0 && (
          <g>
            <Glow x={HOLE.x} y={HOLE.y - 120} rx={lerp(100, 760, ease.out(fb))} ry={lerp(80, 520, ease.out(fb))} color="#FF8A2A" o={1} id="c3s5fb" />
            <ellipse cx={HOLE.x} cy={HOLE.y - 60 - 180 * ease.out(fb)} rx={lerp(60, 420, ease.out(fb))} ry={lerp(40, 260, ease.out(fb))} fill="#FFB347" stroke={OUT} strokeWidth={6} opacity={0.9} />
            <ellipse cx={HOLE.x} cy={HOLE.y - 60 - 160 * ease.out(fb)} rx={lerp(30, 250, ease.out(fb))} ry={lerp(20, 150, ease.out(fb))} fill="#FFE27A" />
            <FireTongues t={t} cx={HOLE.x} cy={HOLE.y} rx={HOLE.rx * 0.9} h={260} n={9} k={fb} seed={5} />
          </g>
        )}
      </g>
      <Bubble t={t} at={T.ask} lines={[' ']} icon={<GlowText text="؟" x={0} y={0} size={110} tone="gold" id="c3s5q" />} size={80} x={1540} y={500} tx={1500} ty={640} out={T.flare} />
      <Flash t={t} at={T.boom} strength={0.35} />
    </g>
  );
};

// ================================================================= S6 / S7 / S9 / S13 · the burning crater plate
const PIT = {at: T.s6, dur: 9.2, from: {x: 0.5, y: 0.5, s: 1.0}, to: {x: 0.5, y: 0.5, s: 1.12}};
const RULE = {front: GLOBE.stations[1].rule.front, truth: GLOBE.stations[1].rule.truth};
const TAB = {x: 560, y: 300, w: 780, h: 300};
const Tablet: React.FC<{t: number}> = ({t}) => (
  <RuleTablet t={t} id="c3-rule" x={TAB.x} y={TAB.y} w={TAB.w} h={TAB.h} text={RULE.front} truth={RULE.truth} textSize={70} at={T.tablet} crackAt={T.crack} flipAt={T.fifty} />
);

// S6 · 122.43 · «الفكرة كانت بسيطة: نحرق الغاز، وخلال كم أسبوع يخلص والنار تِطْفى لحالها»
export const S6: React.FC<{t: number}> = ({t}) => {
  const cam = plateCam(t, PIT.at, PIT.dur, PIT.from, PIT.to);
  const [cx, cy] = cam.pt(0.51, 0.6);
  const flare = t >= T.burn ? Math.exp(-(t - T.burn) / 1.4) : 0;
  const crew = [0.7, 0.79, 0.88];
  return (
    <g>
      <PlateWorld t={t} src={BG('darvaza-night')} id="c3pit" look="natural" at={PIT.at} dur={PIT.dur} from={PIT.from} to={PIT.to} />
      <Glow x={cx} y={cy - 60} rx={620 * cam.s} ry={300 * cam.s} color={FIRE} o={0.35 + 0.55 * flare} id="c3s6g" />
      <Glow x={cx} y={cy - 20} rx={420 * cam.s} ry={200 * cam.s} color="#FFD27A" o={flare * 0.9} id="c3s6flare" />
      <PlateFx t={t} kind="embers" density={1.3} seed={6} />
      {crew.map((u, i) => {
        const [x0, y] = cam.pt(u, 0.84 + (i % 2) * 0.04);
        const x = moveTo(t, T.leave + i * 0.1, x0, x0 + 900, 1.3);
        const leaving = t >= T.leave + i * 0.1;
        const pose = leaving ? 'walk' : i === 1 && t >= T.nod ? 'up' : 'idle';
        return <Engineer key={i} x={x} y={y} s={0.52 * cam.s} t={t} id={`c3s6e${i}`} pose={pose} flip={!leaving} />;
      })}
      <Tablet t={t} />
    </g>
  );
};

/** the tear-off calendar of the signature: weeks → years, pages torn into the fire */
const CAL = {x: 1250, y: 360, size: 1.3};
const yearsK = (t: number) => ease.inOut(clamp01((t - T.years) / (T.fifty - T.years)));
const yearsV = (t: number) => (t < T.years ? 0 : Math.max(1, Math.min(50, Math.floor(1 + 49 * yearsK(t) + 1e-6))));
/** the time the year count reaches n (binary search on the eased curve) */
const yearAt = (n: number) => {
  let a = T.years, b = T.fifty;
  for (let i = 0; i < 30; i++) {
    const m = (a + b) / 2;
    if (yearsV(m) >= n) b = m; else a = m;
  }
  return b;
};
const PAGES: {at: number; n: number; week: boolean}[] = [
  {at: T.page2, n: 1, week: true}, {at: T.page3, n: 2, week: true}, {at: T.years, n: 3, week: true},
  ...Array.from({length: 49}, (_, i) => ({at: yearAt(i + 2), n: i + 1, week: false})),
];

const CalFace: React.FC<{label: string; num: string; gold?: boolean; head?: number}> = ({label, num, gold, head = 1}) => {
  const w = 300, h = 280, hh = 78;
  return (
    <g>
      <rect x={-w / 2 + 6} y={-h / 2 + 10} width={w} height={h} rx={26} fill="#000000" opacity={0.35} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill="#FFFFFF" stroke={OUT} strokeWidth={5} />
      <g transform={`translate(0 ${-h / 2 + hh / 2}) scale(1 ${head}) translate(0 ${-(-h / 2 + hh / 2)})`}>
        <path d={`M${-w / 2} ${-h / 2 + hh} V${-h / 2 + 26} Q${-w / 2} ${-h / 2} ${-w / 2 + 26} ${-h / 2} H${w / 2 - 26} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 26} V${-h / 2 + hh} Z`} fill="#EF3B4E" stroke={OUT} strokeWidth={5} />
        <text x={0} y={-h / 2 + hh / 2 + 4} fontSize={46} fontFamily={nightFont()} fontWeight={800} textAnchor="middle" dominantBaseline="central" fill="#FFFFFF">{label}</text>
      </g>
      {[-w * 0.26, w * 0.26].map((rx) => <rect key={rx} x={rx - 8} y={-h / 2 - 20} width={16} height={38} rx={8} fill="#2A2A3E" stroke={OUT} strokeWidth={3} />)}
      <text x={0} y={hh / 2 + 4} fontSize={124} fontFamily={nightFont()} fontWeight={900} textAnchor="middle" dominantBaseline="central" fill={gold ? GOLD : '#14141F'} stroke={gold ? OUT : 'none'} strokeWidth={gold ? 6 : 0} paintOrder="stroke">{num}</text>
    </g>
  );
};

const TearCalendar: React.FC<{t: number; target: P2}> = ({t, target}) => {
  if (t < T.s7) return null;
  const q = popRef(clamp01((t - T.s7) / 0.3));
  cueSfx('thump', 'c3-cal-in', t >= T.s7 && t < T.s7 + 0.3, CAL.x, {at: T.s7, hit: 0.125});
  const weeks = 1 + (t >= T.page2 ? 1 : 0) + (t >= T.page3 ? 1 : 0);
  const yr = t >= T.years;
  const num = yr ? String(yearsV(t)) : String(weeks);
  const headFlip = yr ? Math.abs(Math.cos(Math.PI * clamp01((t - T.years) / 0.22))) : 1;
  const label = yr && t >= T.years + 0.11 ? 'سنة' : 'أسبوع';
  const gold = t >= T.fifty;
  // sounds: the slow pages tick, the fast ones swish (thinned)
  PAGES.forEach((pg, i) => {
    const prev = i > 0 ? PAGES[i - 1].at : 0;
    if (i < 3 || pg.at - prev > 0.09) cueSfx(i < 3 ? 'paper' : 'swish', `c3-page-${i}`, t >= pg.at && t < pg.at + 0.2, CAL.x, {at: pg.at, hit: 0.03, gain: i < 3 ? 1 : 0.6});
  });
  return (
    <g>
      {/* torn pages fly into the fire and burn */}
      {PAGES.map((pg, i) => {
        const e = t - pg.at;
        const life = 0.8;
        if (e < 0 || e > life) return null;
        const tg: P2 = [target[0] + ((i * 37) % 260) - 130, target[1] + ((i * 23) % 60)];
        const from: P2 = [CAL.x, CAL.y + 30 * CAL.size];
        const [px, py, k] = arc(t, pg.at, from, tg, 90 + (i % 4) * 30, 0.7);
        const burn = clamp01((k - 0.35) / 0.65);
        const sc = CAL.size * lerp(0.9, 0.35, k);
        const fill = burn < 0.5 ? mixH('#FFFFFF', '#FFB347', burn * 2) : mixH('#FFB347', '#3A1A10', (burn - 0.5) * 2);
        return (
          <g key={i} transform={`translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${((i % 2 ? 1 : -1) * k * 260).toFixed(0)}) scale(${sc.toFixed(3)})`} opacity={1 - clamp01((k - 0.8) / 0.2)}>
            <path d="M-150 -100 L150 -100 L150 90 L120 100 L90 88 L60 100 L30 90 L0 102 L-30 88 L-60 100 L-90 90 L-120 100 L-150 90 Z" fill={fill} stroke={OUT} strokeWidth={6} />
            <text x={0} y={0} fontSize={110} fontFamily={nightFont()} fontWeight={900} textAnchor="middle" dominantBaseline="central" fill="#14141F" opacity={1 - burn}>{pg.n}</text>
            {burn > 0.15 && <path d={`M-150 90 Q-120 ${40 - burn * 60} -90 90 Q-50 ${30 - burn * 80} -10 90 Q30 ${40 - burn * 70} 60 90 Q100 ${30 - burn * 60} 150 90 Z`} fill="#FF6A1C" opacity={0.9} />}
          </g>
        );
      })}
      <g transform={`translate(${CAL.x} ${CAL.y}) scale(${(q.s * CAL.size).toFixed(4)})`} opacity={q.o} {...lb('object', 'c3-cal')}>
        {gold && <circle r={240} fill={GOLD} opacity={0.18 + 0.06 * Math.sin(t * 3)} />}
        <CalFace label={label} num={num} gold={gold} head={headFlip} />
      </g>
    </g>
  );
};

// S7 ★ · 127.77 · «الكم أسبوع هذي… صارت أكثر من 50 سنة»
export const S7: React.FC<{t: number}> = ({t}) => {
  const cam = plateCam(t, PIT.at, PIT.dur, PIT.from, PIT.to);
  const [cx, cy] = cam.pt(0.51, 0.6);
  const roar = t >= T.sana ? ease.out(clamp01((t - T.sana) / 0.4)) : 0;
  // time-lapse: the sky flickers day/night faster and faster while the years race (gentle, never a strobe)
  const tl = t >= T.years && t < T.fifty + 0.3 ? Math.sin(Math.PI * clamp01((t - T.years) / (T.fifty + 0.3 - T.years))) : 0;
  const cyc = t >= T.years ? 7 * yearsK(t) : 0; // turns of the sun/moon
  const ang = cyc * Math.PI * 2;
  const sun: P2 = [960 - Math.cos(ang) * 1050, 230 - Math.sin(ang) * 210];
  const moon: P2 = [960 + Math.cos(ang) * 1050, 230 + Math.sin(ang) * 210];
  return (
    <g>
      <PlateWorld t={t} src={BG('darvaza-night')} id="c3pit7" look="natural" at={PIT.at} dur={PIT.dur} from={PIT.from} to={PIT.to} />
      {/* time-lapse sky */}
      {tl > 0 && (
        <g>
          <rect x={0} y={0} width={W} height={H} fill="#BFD8FF" opacity={tl * 0.16 * (0.5 + 0.5 * Math.sin(ang))} />
          {[0, 1, 2].map((i) => (
            <ellipse key={i} cx={960} cy={230} rx={1050 - i * 40} ry={210 - i * 10} fill="none" stroke={i ? '#FFFFFF' : '#FFD27A'} strokeWidth={4} opacity={tl * 0.22} />
          ))}
          {sun[1] < 230 && <circle cx={sun[0]} cy={sun[1]} r={46} fill="#FFD24A" stroke={OUT} strokeWidth={5} opacity={tl} />}
          {moon[1] < 230 && <path d={`M${moon[0] - 10} ${moon[1] - 36} A36 36 0 1 0 ${moon[0] + 30} ${moon[1] + 18} A28 28 0 1 1 ${moon[0] - 10} ${moon[1] - 36} Z`} fill="#F4F1FF" stroke={OUT} strokeWidth={4} opacity={tl} />}
        </g>
      )}
      <Glow x={cx} y={cy - 60} rx={640 * cam.s} ry={320 * cam.s} color={FIRE} o={0.45 + 0.4 * roar} id="c3s7g" />
      <Glow x={cx} y={cy - 20} rx={440 * cam.s} ry={220 * cam.s} color="#FFD27A" o={roar * 0.9} id="c3s7roar" />
      <PlateFx t={t} kind="embers" density={1.5} seed={7} />
      <Tablet t={t} />
      <TearCalendar t={t} target={[cx, cy]} />
      <RevealRing t={t} at={T.sana} x={CAL.x} y={CAL.y} r={280} color="#F5D27A" />
      <Flash t={t} at={T.sana} strength={0.4} />
    </g>
  );
};

// ================================================================= S8 · 131.43 · «الحفرة عَرْضها تقريبًا بعَرْض ملعب كورة» — the pitch over the crater
const WIDE = {at: T.s8 - 0.3, dur: 3.2, from: {x: 0.5, y: 0.47, s: 1.0}, to: {x: 0.5, y: 0.47, s: 1.03}};
const PIT_UV = {l: 0.11, r: 0.9, top: 0.25, cy: 0.47};
export const S8: React.FC<{t: number}> = ({t}) => {
  const cam = plateCam(t, WIDE.at, WIDE.dur, WIDE.from, WIDE.to);
  const L = cam.pt(PIT_UV.l, PIT_UV.cy), R = cam.pt(PIT_UV.r, PIT_UV.cy), C = cam.pt((PIT_UV.l + PIT_UV.r) / 2, PIT_UV.cy);
  const pl = R[0] - L[0], pw = pl * 0.65, squash = 0.31; // a 105 × 68 pitch seen at the crater's angle
  const mY = cam.pt(0.5, PIT_UV.top)[1] - 90;
  const m = ease.inOut(clamp01((t - T.width) / 0.5));
  const [, py] = move(t, T.pitch, [C[0], -260], [C[0], C[1]], 0.6);
  cueSfx('swish', 'c3-s8-measure', t >= T.width && t < T.width + 0.3, C[0], {at: T.width, hit: 0.2});
  cueSfx('whoosh', 'c3-s8-pitch', t >= T.pitch && t < T.pitch + 0.3, C[0], {at: T.pitch, hit: 0.45});
  return (
    <g>
      <PlateWorld t={t} src={BG('darvaza-night')} id="c3pit8" look="natural" at={WIDE.at} dur={WIDE.dur} from={WIDE.from} to={WIDE.to} />
      <PlateFx t={t} kind="embers" density={1.2} seed={8} />
      {t >= T.pitch && (
        <g transform={`translate(${C[0]} ${py.toFixed(1)}) scale(1 ${squash})`} {...lb('object', 'c3-pitch')}>
          <rect x={-pl / 2} y={-pw / 2} width={pl} height={pw} fill="#3FBF6A" opacity={0.42} />
          {Array.from({length: 6}, (_, i) => <rect key={i} x={-pl / 2 + (i * pl) / 6} y={-pw / 2} width={pl / 12} height={pw} fill="#2E9E55" opacity={0.3} />)}
          <g fill="none" stroke="#7CFF9E" strokeWidth={26} opacity={0.35}><rect x={-pl / 2} y={-pw / 2} width={pl} height={pw} /></g>
          <g fill="none" stroke="#FFFFFF" strokeWidth={12}>
            <rect x={-pl / 2} y={-pw / 2} width={pl} height={pw} />
            <line x1={0} y1={-pw / 2} x2={0} y2={pw / 2} />
            <circle r={pw * 0.135} />
            <rect x={-pl / 2} y={-pw * 0.3} width={pl * 0.157} height={pw * 0.6} />
            <rect x={pl / 2 - pl * 0.157} y={-pw * 0.3} width={pl * 0.157} height={pw * 0.6} />
            <rect x={-pl / 2 - 30} y={-pw * 0.08} width={30} height={pw * 0.16} />
            <rect x={pl / 2} y={-pw * 0.08} width={30} height={pw * 0.16} />
          </g>
        </g>
      )}
      {m > 0 && (
        <g>
          {[L, R].map((p, i) => <line key={i} x1={p[0]} y1={mY} x2={p[0]} y2={lerp(mY, p[1], m)} stroke="#FFFFFF" strokeWidth={5} strokeDasharray="12 12" opacity={0.8} />)}
          <line x1={C[0] - (pl / 2) * m} y1={mY} x2={C[0] + (pl / 2) * m} y2={mY} stroke={OUT} strokeWidth={16} strokeLinecap="round" />
          <line x1={C[0] - (pl / 2) * m} y1={mY} x2={C[0] + (pl / 2) * m} y2={mY} stroke={GOLD} strokeWidth={9} strokeLinecap="round" />
          {[-1, 1].map((sd) => <line key={'t' + sd} x1={C[0] + sd * (pl / 2) * m} y1={mY - 28} x2={C[0] + sd * (pl / 2) * m} y2={mY + 28} stroke={GOLD} strokeWidth={9} strokeLinecap="round" />)}
        </g>
      )}
      {t >= T.pitchPill && <NPill text="تقريبًا بعرض ملعب كورة" x={C[0]} y={mY} size={60} kind="gold" id="c3s8p" p={(t - T.pitchPill) / 0.3} />}
    </g>
  );
};

// ================================================================= S9 · 134.13 · «والنار فيها شغّالة ليل ونهار» — time-lapse on the plate
const LOW = {at: T.s9 - 0.3, dur: 3.2, from: {x: 0.42, y: 0.3, s: 1.2}, to: {x: 0.58, y: 0.3, s: 1.24}};
export const S9: React.FC<{t: number}> = ({t}) => {
  const cam = plateCam(t, LOW.at, LOW.dur, LOW.from, LOW.to);
  const [cx, cy] = cam.pt(0.51, 0.6);
  const flare = t >= T.s9 ? Math.exp(-(t - T.s9) / 1.0) : 0;
  const nightK = t >= T.night ? Math.sin(Math.PI * clamp01((t - T.night) / 0.6)) : 0;
  const dayK = t >= T.day ? Math.sin(Math.PI * clamp01((t - T.day) / 0.55)) : 0;
  const mk = ease.inOut(clamp01((t - T.night) / 0.6));
  const sk = ease.inOut(clamp01((t - T.day) / 0.55));
  cueSfx('swish', 'c3-s9-moon', t >= T.night && t < T.night + 0.3, 1500, {at: T.night, hit: 0.2, gain: 0.7});
  cueSfx('swish', 'c3-s9-sun', t >= T.day && t < T.day + 0.3, 400, {at: T.day, hit: 0.2, gain: 0.7});
  return (
    <g>
      <PlateWorld t={t} src={BG('darvaza-night')} id="c3pit9" look="natural" at={LOW.at} dur={LOW.dur} from={LOW.from} to={LOW.to} />
      {/* day: the frame flushes to a pale haze, a sun arcs across */}
      <rect x={0} y={0} width={W} height={H} fill="#CFE2FF" opacity={dayK * 0.32} />
      {dayK > 0 && <circle cx={lerp(300, 1620, sk)} cy={150 - Math.sin(Math.PI * sk) * 90} r={54} fill="#FFD24A" stroke={OUT} strokeWidth={5} opacity={dayK} />}
      {/* night: a crescent moon + stars arc fast */}
      {nightK > 0 && (
        <g opacity={nightK}>
          <rect x={0} y={0} width={W} height={H} fill="#0A0626" opacity={0.25} />
          {Array.from({length: 10}, (_, i) => <Sparkle key={i} x={150 + i * 180 + (rand(i) - 0.5) * 80} y={50 + rand(i * 3) * 110} r={10 + rand(i * 5) * 8} o={0.8} />)}
          <g transform={`translate(${lerp(1640, 280, mk)} ${150 - Math.sin(Math.PI * mk) * 90})`}>
            <path d="M-10 -40 A40 40 0 1 0 34 20 A31 31 0 1 1 -10 -40 Z" fill="#F4F1FF" stroke={OUT} strokeWidth={5} />
          </g>
        </g>
      )}
      {/* the fire never changes */}
      <Glow x={cx} y={cy - 60} rx={640 * cam.s} ry={300 * cam.s} color={FIRE} o={0.5 + 0.4 * flare} id="c3s9g" />
      <Glow x={cx} y={cy - 20} rx={440 * cam.s} ry={220 * cam.s} color="#FFD27A" o={flare * 0.8} id="c3s9flare" />
      <PlateFx t={t} kind="embers" density={1.4} seed={9} />
    </g>
  );
};

// ================================================================= S10 · 136.61 · «وضَوّها يبان من بعيد في الليل» — the far glow
const FAR: P2 = [1240, 690];
const Truck: React.FC<{x: number; y: number; s: number; lights: number}> = ({x, y, s, lights}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {lights > 0 && <path d="M150 -50 L620 -110 L620 40 Z" fill="#FFF1C8" opacity={0.22 * lights} />}
    <ellipse cx={0} cy={6} rx={170} ry={14} fill="#000000" opacity={0.4} />
    <rect x={-160} y={-110} width={200} height={90} rx={10} fill="#5A6A8A" stroke={OUT} strokeWidth={7} />
    <path d="M40 -20 L40 -130 L110 -130 L150 -70 L150 -20 Z" fill="#7A8AAA" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <path d="M58 -116 L104 -116 L132 -76 L58 -76 Z" fill="#9CD6FF" stroke={OUT} strokeWidth={5} />
    <rect x={136} y={-56} width={18} height={14} rx={4} fill="#FFF1C8" stroke={OUT} strokeWidth={4} />
    {[-100, 90].map((wx) => (
      <g key={wx}>
        <circle cx={wx} cy={-16} r={30} fill="#1A1424" stroke={OUT} strokeWidth={6} />
        <circle cx={wx} cy={-16} r={11} fill="#8A8DA6" />
      </g>
    ))}
  </g>
);
export const S10: React.FC<{t: number}> = ({t}) => {
  const z = lerp(1.8, 1.0, ease.inOut(clamp01((t - T.s10) / 0.9)));
  const breathe = 0.85 + 0.15 * Math.sin(t * 2.2);
  const tx = moveTo(t, T.s10, -360, 480, 0.95);
  const out = t >= T.stop;
  const [dx] = move(t, T.stop + 0.15, [700, 0], [860, 0], 0.5);
  cueSfx('thump', 'c3-s10-stop', t >= T.stop && t < T.stop + 0.3, tx, {at: T.stop, hit: 0.05, gain: 0.7});
  const dune = (y: number, amp: number, ph: number) => `M-300 ${y} ` + Array.from({length: 13}, (_, i) => `Q${-300 + i * 200 + 100} ${y - amp * (0.6 + 0.4 * Math.sin(i * 1.7 + ph))} ${-300 + (i + 1) * 200} ${y}`).join(' ') + ` L2300 1300 L-300 1300 Z`;
  return (
    <g transform={zoomT(z, FAR[0], FAR[1])}>
      <NightSky t={t} id="c3s10" horizonY={720} stars={110} />
      <Glow x={FAR[0]} y={FAR[1]} rx={980} ry={640} color={FIRE} o={0.95 * breathe} id="c3s10dome" />
      <Glow x={FAR[0]} y={FAR[1] - 120} rx={520} ry={420} color="#FFB347" o={0.6 * breathe} id="c3s10dome2" />
      <Glow x={FAR[0]} y={FAR[1]} rx={260} ry={150} color="#FFE27A" o={0.95} id="c3s10core" />
      <path d={dune(712, 40, 0.3)} fill="#3A2048" stroke={OUT} strokeWidth={5} />
      <ellipse cx={FAR[0]} cy={FAR[1] + 4} rx={26} ry={8} fill="#FFE27A" stroke={OUT} strokeWidth={3} />
      <path d={dune(780, 60, 1.4)} fill="#2A1638" stroke={OUT} strokeWidth={6} />
      <path d={dune(900, 90, 2.6)} fill="#1C0E2A" stroke={OUT} strokeWidth={7} />
      {/* the desert track */}
      <path d="M-200 1010 Q600 930 1100 905 Q1500 890 2200 880" fill="none" stroke="#4A3058" strokeWidth={40} strokeLinecap="round" />
      <Truck x={tx} y={995} s={1.35} lights={1} />
      {out && <StoryPerson x={dx} y={995} s={0.62} t={t} id="c3s10d" role="man" rim={CYAN} pose={t >= T.stop + 0.6 ? "point" : "walk"} />}
    </g>
  );
};

// ================================================================= S11 · 138.94 · «والحفّارة اللي طاحت؟ يقولون إنها للحين هناك، في مكان ما تحت النار»
const SL11 = {x: 960, y: 560, w: 1720, h: 880, surface: 0.3, collapse: {at: T.s11 - 30, rigX: 0.42}};
export const S11: React.FC<{t: number}> = ({t}) => {
  const A = sliceAnchors(SL11);
  const fireP: P2 = [A.rigX, A.surfaceY];
  const z = lerp(1.9, 1.0, ease.inOut(clamp01((t - T.s11) / 0.75)));
  const cx = lerp(fireP[0], 960, ease.inOut(clamp01((t - T.s11) / 0.75)));
  const cy = lerp(fireP[1], 560, ease.inOut(clamp01((t - T.s11) / 0.75)));
  const D: P2 = [A.rigX + 330, A.surfaceY + 380]; // the buried derrick
  const dash = t >= T.s11 + 0.4 ? clamp01((t - T.s11 - 0.4) / 0.6) : 0;
  const lit = t >= T.still ? ease.out(clamp01((t - T.still) / 0.4)) : 0;
  const beamX = t >= T.where ? moveTo(t, T.where, 260, D[0], 0.9) : -999;
  const arrow = t >= T.under ? ease.inOut(clamp01((t - T.under) / 0.45)) : 0;
  const flare = t >= T.under ? Math.exp(-(t - T.under) / 0.8) : 0;
  const g = uid('c3s11', 'dash');
  cueSfx('swish', 'c3-s11-beam', t >= T.where && t < T.where + 0.3, 600, {at: T.where, hit: 0.3, gain: 0.7});
  cueSfx('swish', 'c3-s11-arrow', t >= T.under && t < T.under + 0.3, fireP[0], {at: T.under, hit: 0.2});
  const derrick = (
    <g>
      <path d="M-60 0 L-14 -230 L14 -230 L60 0 Z" fill="none" />
      <path d="M-60 0 L-14 -230 L14 -230 L60 0" />
      {[-55, -110, -165].map((yy) => <path key={yy} d={`M${-60 + (-yy / 230) * 46} ${yy} L${60 - (-yy / 230) * 46} ${yy}`} />)}
      <path d="M-48 -55 L36 -110 M48 -55 L-36 -110 M-36 -110 L24 -165" />
      <rect x={-22} y={-256} width={44} height={26} />
      <rect x={-86} y={-12} width={172} height={18} />
    </g>
  );
  return (
    <g transform={`translate(${cx} ${cy}) scale(${z.toFixed(4)}) translate(${-cx} ${-cy})`}>
      <NightSky t={t} id="c3s11sky" />
      <EarthSlice t={t} id="c3s11" {...SL11}>
        <Glow x={fireP[0]} y={fireP[1] + 40} rx={260} ry={150} color={FIRE} o={0.9} id="c3s11bowl" />
        <ellipse cx={fireP[0]} cy={fireP[1] + 70} rx={95} ry={40} fill="#FFB347" opacity={0.85} />
        <FireTongues t={t} cx={fireP[0]} cy={fireP[1] + 90} rx={120} h={200 * (1 + 0.6 * flare)} n={6} k={1} seed={8} />
        {/* the search beam */}
        {beamX > -999 && <Glow x={beamX} y={D[1] - 100} rx={190} ry={150} color="#FFF1C8" o={0.5} id="c3s11beam" />}
        {/* the fallen derrick, a dashed golden rumour */}
        {dash > 0 && (
          <g transform={`translate(${D[0]} ${D[1]}) rotate(-68)`} fill="none" strokeLinejoin="round" strokeLinecap="round">
            <defs><filter id={g} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={10} /></filter></defs>
            <g stroke={GOLD} strokeWidth={16} opacity={(0.25 + 0.5 * lit) * dash} filter={`url(#${g})`}>{derrick}</g>
            <g stroke={OUT} strokeWidth={11} opacity={dash}>{derrick}</g>
            <g stroke={GOLD} strokeWidth={6} strokeDasharray="16 12" strokeDashoffset={-t * 30} opacity={dash}>{derrick}</g>
          </g>
        )}
        {/* fire → derrick */}
        {arrow > 0 && (() => {
          const a0: P2 = [fireP[0] + 40, fireP[1] + 70], a1: P2 = [D[0] - 150, D[1] - 70];
          const c: P2 = [a0[0] + 40, (a0[1] + a1[1]) / 2 + 40];
          const qx = (k: number) => (1 - k) ** 2 * a0[0] + 2 * (1 - k) * k * c[0] + k * k * a1[0];
          const qy = (k: number) => (1 - k) ** 2 * a0[1] + 2 * (1 - k) * k * c[1] + k * k * a1[1];
          const hx = qx(arrow), hy = qy(arrow), bx = qx(Math.max(0, arrow - 0.05)), by = qy(Math.max(0, arrow - 0.05));
          const ang = (Math.atan2(hy - by, hx - bx) * 180) / Math.PI;
          const d = `M${a0[0]} ${a0[1]} Q${c[0]} ${c[1]} ${a1[0]} ${a1[1]}`;
          return (
            <g>
              <path d={d} fill="none" stroke={OUT} strokeWidth={18} strokeLinecap="round" pathLength={1} strokeDasharray={`${arrow} 1`} />
              <path d={d} fill="none" stroke={GOLD} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={`${arrow} 1`} />
              <path d="M0 0 L-34 -22 L-34 22 Z" transform={`translate(${hx} ${hy}) rotate(${ang})`} fill={GOLD} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            </g>
          );
        })()}
      </EarthSlice>
      {t >= T.q && (() => {
        const q = popRef(clamp01((t - T.q) / 0.3));
        return <g transform={`translate(${D[0] + 280} ${D[1] - 170}) scale(${q.s})`} opacity={q.o}><GlowText text="؟" x={0} y={0} size={140} tone="gold" id="c3s11q" /></g>;
      })()}
      {t >= T.say && <NPill text="يقولون" x={D[0] + 280} y={D[1] - 20} size={52} kind="grey" id="c3s11p" p={(t - T.say) / 0.3} />}
    </g>
  );
};

// ================================================================= S12 · 143.61 · «على حسب آخر الأخبار … للحين ما انطفت»
const NEWS = {x: 600, y: 520, h: 880};
export const S12: React.FC<{t: number}> = ({t}) => {
  const g = uid('c3s12', 'bg');
  const live = t >= T.live;
  const blink = live ? 0.55 + 0.45 * Math.cos((t - T.live) * 6) : 0;
  cueSfx('ping', 'c3-s12-live', t >= T.live && t < T.live + 0.3, NEWS.x, {at: T.live, hit: 0.05, gain: 0.8});
  const right = 1370 + textWidth('للحين ما انطفت', 110) / 2;
  const screen = (
    <g>
      <rect x={0} y={0} width={450} height={900} fill="#140A2A" />
      <rect x={20} y={44} width={410} height={100} rx={22} fill="#FFFFFF" stroke={OUT} strokeWidth={4} />
      <text x={225} y={96} fontSize={66} fontFamily={nightFont()} fontWeight={900} textAnchor="middle" dominantBaseline="central" fill="#14141F">آخر الأخبار</text>
      <rect x={20} y={168} width={410} height={520} rx={24} fill="#3A1A2A" stroke={OUT} strokeWidth={4} />
      <ellipse cx={225} cy={520} rx={210} ry={140} fill={FIRE} opacity={0.4 + 0.12 * Math.sin(t * 7)} />
      <Pic src={FIRE_TILE.src} x={225} y={440} h={400} ar={FIRE_TILE.ar} id="c3s12tile" />
      <FireTongues t={t} cx={225} cy={430} rx={90} h={120} n={4} k={0.8} seed={12} />
      {live && (
        <g>
          <circle cx={390} cy={208} r={22} fill="#FF3A4A" stroke={OUT} strokeWidth={4} opacity={blink} />
          <circle cx={390} cy={208} r={38} fill="none" stroke="#FF3A4A" strokeWidth={5} opacity={blink * 0.6} />
        </g>
      )}
      {[720, 776, 832].map((y, i) => <rect key={y} x={20 + (i % 2) * 70} y={y} width={410 - (i % 2) * 70} height={28} rx={14} fill="#3A2E5A" />)}
    </g>
  );
  return (
    <g>
      <defs>
        <radialGradient id={g} cx="0.35" cy="1.05" r="0.9">
          <stop offset="0" stopColor="#B4421E" />
          <stop offset="0.45" stopColor="#3A1648" />
          <stop offset="1" stopColor="#120828" />
        </radialGradient>
      </defs>
      <rect x={-200} y={-200} width={W + 400} height={H + 400} fill={`url(#${g})`} />
      <Bokeh t={t} n={20} color="#FF9A3D" seed={5} />
      <PlateFx t={t} kind="embers" density={0.9} seed={12} />
      <Glow x={NEWS.x} y={NEWS.y + 120} rx={520} ry={420} color={FIRE} o={0.55} id="c3s12g" />
      <Phone t={t} at={T.news} x={NEWS.x} y={NEWS.y} h={NEWS.h} glow={FIRE} id="c3s12ph" screen={screen} />
      <WordPop t={t} id="c3s12w" y={520} size={110} right={right} words={[{w: 'للحين', at: T.live}, {w: 'ما انطفت', at: T.notOut, tone: 'gold'}]} />
    </g>
  );
};

// ================================================================= S13 · 147.01 · «يعني غلطة حفر، صارت مكان يجيه السياح من كل مكان»
const RIM = {at: T.s13, dur: 4.6, from: {x: 0.6, y: 0.55, s: 1.15}, to: {x: 0.44, y: 0.55, s: 1.2}};
export const S13: React.FC<{t: number}> = ({t}) => {
  const cam = plateCam(t, RIM.at, RIM.dur, RIM.from, RIM.to);
  const [cx, cy] = cam.pt(0.51, 0.6);
  const so = flyOut(t, T.tourists, 0.6, -0.6);
  const crowdO = ease.out(clamp01((t - T.tourists) / 0.5));
  const s = 0.62;
  const tourists = [
    {from: -150, to: 600, role: 'man' as const, at: T.tourists, y: 1010},
    {from: 2070, to: 1330, role: 'woman' as const, at: T.tourists + 0.15, y: 1010},
  ];
  const stream = [
    {from: -120, to: 260, at: T.more, y: 900}, {from: -200, to: 140, at: T.more + 0.12, y: 930},
    {from: 2040, to: 1660, at: T.more + 0.06, y: 900}, {from: 2120, to: 1780, at: T.more + 0.18, y: 930},
  ];
  cueSfx('footsteps', 'c3-s13-steps', t >= T.tourists && t < T.tourists + 0.3, 960, {at: T.tourists, hit: 0.2, gain: 0.5});
  return (
    <g>
      <PlateWorld t={t} src={BG('darvaza-night')} id="c3pit13" look="natural" at={RIM.at} dur={RIM.dur} from={RIM.from} to={RIM.to} />
      <Glow x={cx} y={cy - 60} rx={640 * cam.s} ry={300 * cam.s} color={FIRE} o={0.5} id="c3s13g" />

      <PlateFx t={t} kind="embers" density={1.2} seed={13} />
      {crowdO > 0 && <g opacity={crowdO} transform={`translate(0 ${(1 - crowdO) * 30})`}><StoryCrowd t={t} x0={330} x1={1590} y={870} n={8} rows={1} s={0.34} id="c3s13c" /></g>}
      {stream.map((p, i) => {
        if (t < p.at) return null;
        const x = moveTo(t, p.at, p.from, p.to, 0.8);
        return <StoryPerson key={i} x={x} y={p.y} s={0.38} t={t} id={`c3s13s${i}`} role={i % 2 ? 'woman' : 'man'} rim={CYAN} pose={t < p.at + 0.8 ? 'walk' : 'idle'} flip={p.from > 960} />;
      })}
      {tourists.map((p, i) => {
        if (t < p.at) return null;
        const x = moveTo(t, p.at, p.from, p.to, 1.0);
        const up = t >= T.flashes - 0.15;
        const flip = p.from > 960;
        const hand: P2 = [x + (flip ? -1 : 1) * 130 * s, p.y - 360 * s];
        return (
          <g key={i}>
            <StoryPerson x={x} y={p.y} s={s} t={t} id={`c3s13t${i}`} role={p.role} rim={CYAN} prop="phone" pose={t < p.at + 1.0 ? 'walk' : up ? 'up' : 'hold'} flip={flip} />
            {[0, 0.2, 0.4].map((d, j) => {
              const at = T.flashes + d + i * 0.1;
              const e = t - at;
              if (j % 2 !== i % 2 && j !== 1) return null;
              if (e < 0 || e > 0.3) return null;
              cueSfx('shutter', `c3-s13-sh-${i}-${j}`, true, hand[0], {at, hit: 0.02});
              return <g key={j}><Glow x={hand[0]} y={hand[1]} rx={140} color="#FFFFFF" o={1 - e / 0.3} id={`c3s13f${i}${j}`} /><Sparkle x={hand[0]} y={hand[1]} r={40 * (1 - e / 0.3) + 10} o={1 - e / 0.3} color="#FFFFFF" /></g>;
            })}
          </g>
        );
      })}
      {so.o > 0 && t < T.tourists + 0.4 && (
        <g transform={`translate(${so.dx} ${so.dy})`} opacity={so.o}>
          <Stamp t={t} at={T.stamp} text="غلطة حفر" x={1420} y={230} size={110} />
        </g>
      )}
    </g>
  );
};

// ================================================================= S14–S16 · the GLOBE (one board, its own camera)
type GStation = (typeof GLOBE.stations)[number];
const ART = (n: string) => ({src: EL(n), ar: n === 'wahbah-crater-tile' ? 1.337 : n === 'darvaza-fire-tile' ? FIRE_TILE.ar : 1.3});
const st = (id: string) => GLOBE.stations.find((s) => s.id === id) as GStation & {chipAt?: number; flyAt?: number; routeFrom?: string};
const DV = st('darvaza');
const STATIONS: GlobeStation[] = [
  // Wahbah is lit since C02 (its own pin time is set when C02 is recorded) — already on the board here
  {id: 'wahbah', lon: st('wahbah').lon, lat: st('wahbah').lat, name: st('wahbah').name, at: 0, icon: ART(st('wahbah').icon), rule: {at: 0}},
  {id: 'darvaza', lon: DV.lon, lat: DV.lat, name: DV.name, at: DV.at as number, icon: ART(DV.icon), rule: {at: DV.chipAt as number}, routeFrom: 'wahbah', glow: GOLD},
  // the next stop, not dropped yet (only used for its position in the tease)
  {id: 'natron', lon: st('natron').lon, lat: st('natron').lat, name: st('natron').name, at: 9999},
];
const AFRICA = {lon: 36, lat: -2};
const GP: Omit<GlobeBoardProps, 't'> = {
  id: 'c3-globe', x: 1150, y: 500, r: 330, stations: STATIONS, labels: 'focus', camStart: T.s14,
  mystery: {lon: GLOBE.mystery.lon, lat: GLOBE.mystery.lat, at: GLOBE.mystery.at},
  focus: [
    {at: T.wahbahFocus, id: 'wahbah', dur: 0.9},
    {at: T.turn, id: 'darvaza', dur: 1.0},
    {at: T.s15, id: 'darvaza', zoom: 1.5, dur: 1.0},
    {at: T.s16, lon: AFRICA.lon, lat: AFRICA.lat, zoom: 1.15, dur: 1.2},
  ],
};
/** a board point → screen (parses the board camera transform) */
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
/** the darvaza disc's centre on the board (GlobeBoard's own layout: pin 66 · stalk 104 · disc R 76, near the centre) */
const discBoard = (t: number): P2 | null => {
  const p = globePinXY(t, {t, ...GP}, 'darvaza');
  return p ? [p[0], p[1] - 66 - 104 - 76] : null;
};

const Globe: React.FC<{t: number}> = ({t}) => <GlobeScene t={t} {...GP} />;

// S14 · 151.21 · «والأسابيع اللي كانوا متوقعينها، صارت عشرات السنين»
export const S14: React.FC<{t: number}> = ({t}) => {
  const flyAt = DV.flyAt as number, chipAt = DV.chipAt as number;
  const dur = chipAt - flyAt;
  const land = discBoard(chipAt);
  const chip = land ? toScreen(chipAt, [land[0] + 120, land[1] + 26]) : ([1300, 300] as P2);
  const z = camZoom(chipAt);
  const slide = moveTo(t, flyAt - 0.55, -760, 0, 0.5);
  return (
    <g>
      <Globe t={t} />
      {t >= flyAt - 0.55 && t < chipAt + 0.02 && (
        <g transform={`translate(${slide} 0)`}>
          <RuleTablet t={t} id="c3-rule14" x={560} y={250} w={620} h={240} text={RULE.front} truth={RULE.truth} textSize={64} crackAt={T.crack} flipAt={T.fifty}
            flyTo={{x: chip[0], y: chip[1], at: flyAt, s: (78 * z) / 620, dur}} />
        </g>
      )}
    </g>
  );
};

// S15 · 154.83 · «بس هذي الحفرة سوّاها الإنسان»
export const S15: React.FC<{t: number}> = ({t}) => {
  const d = discBoard(t);
  const glowK = t >= T.s15 ? 0.6 + 0.3 * Math.sin((t - T.s15) * 4) : 0;
  const z = camZoom(t);
  const q = popRef(clamp01((t - T.engineer) / 0.3));
  cueSfx('pop', 'c3-s15-eng', t >= T.engineer && t < T.engineer + 0.3, 960, {at: T.engineer, hit: 0.125});
  if (!d) return <Globe t={t} />;
  const c = toScreen(t, d);
  const feet = toScreen(t, [d[0] - 150, d[1] + 70]);
  return (
    <g>
      <Globe t={t} />
      <Glow x={c[0]} y={c[1]} rx={130 * z} color={GOLD} o={glowK * 0.6} id="c3s15g" />
      {t >= T.engineer && (
        <g transform={`translate(${feet[0]} ${feet[1]}) scale(${q.s}) translate(${-feet[0]} ${-feet[1]})`} opacity={q.o}>
          <Engineer x={feet[0]} y={feet[1]} s={0.3 * z} t={t} id="c3s15e" pose={t < T.engineer + 1.2 ? 'up' : 'idle'} />
        </g>
      )}
    </g>
  );
};

// S16 · 156.75 · «خلنا نروح لمكان سوّته الطبيعة نفسها، وهو أقسى بكثير» — tease: East Africa glows red
export const S16: React.FC<{t: number}> = ({t}) => {
  const P = {t, ...GP};
  const a = globePinXY(t, P, 'darvaza'), b = globePinXY(t, P, 'natron');
  const rp = ease.inOut(clamp01((t - T.route) / 0.8));
  const red = t >= T.red ? ease.out(clamp01((t - T.red) / 0.5)) : 0;
  const big = t >= T.harsh ? ease.out(clamp01((t - T.harsh) / 0.4)) : 0;
  const z = camZoom(t);
  cueSfx('whoosh', 'c3-s16-route', t >= T.route && t < T.route + 0.3, 1100, {at: T.route, hit: 0.3, gain: 0.7});
  if (!a || !b) return <Globe t={t} />;
  const A = toScreen(t, a), B = toScreen(t, b);
  const stop = 0.72; // the dashed route stops short
  const C: P2 = [(A[0] + B[0]) / 2 + 120, (A[1] + B[1]) / 2 - 40];
  const qp = (k: number): P2 => [(1 - k) ** 2 * A[0] + 2 * (1 - k) * k * C[0] + k * k * B[0], (1 - k) ** 2 * A[1] + 2 * (1 - k) * k * C[1] + k * k * B[1]];
  const end = qp(stop * rp);
  const pts = Array.from({length: 41}, (_, i) => qp((i / 40) * stop * rp));
  const d = 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L');
  const pulse = 0.75 + 0.25 * Math.sin((t - T.red) * 5);
  const q = popRef(clamp01((t - T.harsh) / 0.3));
  return (
    <g>
      <Globe t={t} />
      {red > 0 && (
        <g>
          <Glow x={B[0]} y={B[1]} rx={(110 + 90 * big) * z * pulse} color="#FF2A3A" o={red * 0.85} id="c3s16r" />
          <Glow x={B[0]} y={B[1]} rx={40 * z} color="#FF6A5A" o={red} id="c3s16c" />
        </g>
      )}
      {rp > 0 && (
        <g fill="none" strokeLinecap="round">
          <path d={d} stroke={OUT} strokeWidth={11} strokeDasharray="0.1 19" />
          <path d={d} stroke="#FFD75A" strokeWidth={6.5} strokeDasharray="0.1 19" opacity={0.8} />
        </g>
      )}
      {t >= T.harsh && (
        <g transform={`translate(${end[0] + 20} ${end[1] - 70}) scale(${q.s})`} opacity={q.o}>
          <GlowText text="؟" x={0} y={0} size={130} tone="red" id="c3s16q" />
        </g>
      )}
    </g>
  );
};
