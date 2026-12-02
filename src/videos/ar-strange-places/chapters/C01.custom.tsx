// Custom shots for C01 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C01 = ONE continuous rise in four worlds: OCEAN (top-down, S1 S3 S4 S5) · SIDE (S2) · ORBIT (S6) · STAGE (S7–S14, the
// globe on the home stage with one numeric camera). Shots inside one world are joined with a cut (same picture = seamless).
import React from 'react';
import {staticFile} from 'remotion';
import {geoContains} from 'd3-geo';
import {feature} from 'topojson-client';
import type {GeometryCollection, Topology} from 'topojson-specification';
import landTopo from 'world-atlas/land-110m.json';
import {clamp01, ease, keys, lerp, popRef, pressIn, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, GridFloor, NPill, NightSky, RevealRing, Sparkle, WordPop, nightFont} from '../../../kit/night';
import {Mark} from '../../../kit/night-fx';
import {Earth, ISS, SpaceWorld} from '../../../kit/night-space';
import {JourneyPath} from '../../../kit/night-data';
import {StoryPerson} from '../../../kit/night-worlds';
import {PlateWorld} from '../../../kit/night-places';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {GlobeBoard, GlobeBoardProps, NemoPoint, RuleTablet, globeRot} from '../shared';
import {OUT} from '../shared/util';
import globeJson from '../../../../videos/ar-strange-places/globe.json';

// ── ALL absolute times (hand times before 11.9 s — the ASR is wrong there; after that from tools/cue.mjs) ──────────
const T = {
  open: 0, ping: 0.1, //          «فيه مكان»
  pull: 0.95, //                   «على وجه الأرض»
  s2: 1.87, stand: 1.95, //        «لو وقفت»
  look: 2.45, //                   «فيه»
  s3: 3.0, ring1: 3.1, //          «أقرب ناس»
  ring2: 3.9, ring3: 4.55, //      «على الأرض»
  lift: 5.15, //                   «أصلًا»
  s4: 5.73, house: 5.6, //         «لا جيران»
  ship: 6.25, //                   «ولا سفينة»
  island: 7.25, //                 «ولا جزيرة»
  s5: 8.47, rise: 8.5, //          «أقرب بشر»
  clouds: 9.2,
  s6: 9.74, stop: 10.2, //         «فوق راسك»
  space: 10.95, //                 «في الفضاء»
  wave: 11.25,
  s7: 11.88, qpin: 12.25, //       «نوصل له»
  idle: 12.9, //                   «خلنا»
  s8: 13.84, whirl: 13.72, //      «أغرب»
  w2: 14.36, w3: 14.8, w4: 14.98, w5: 15.18, // «الأماكن اللي على كوكبنا»
  s9: 15.8, //                     «وكل مكان»
  crack: 16.6, //                  «بيكسر»
  s10: 17.28, tab2: 17.7, //       «أكبر»
  crack2: 17.95, tab3: 18.35, //   «اللي قبله»
  s11: 19.17, //                   «لين»
  token: 20.25, //                 «لآخر مكان»
  s12: 20.84, //                   «المكان اللي»
  land: 21.6, ripple: 21.9, //     «تعيد التفكير»
  s13: 23.3, lights: 23.5, //      «عايش»
  swell: 24.55, //                 «مليان ناس»
  s14: 25.5, //                    «وأول»
  arabia: 25.75, //                «محطة»
  push: 26.5, //                   «قريبة»
  near: 27.25, //                  «منا»
  punch: 27.66, //                 «مرة»
  end: 28.17,
};

const GOLD = '#FCC018';
const VIOLET = '#9B5CFF';
const NEMO: [number, number] = [-123.39, -48.88];
const ARABIA: [number, number] = [45, 24];
const img = (n: string) => staticFile(`ar-strange-places/el/${n}.png`);

// ══════════════════════════════ OCEAN — top-down world (S1 · S3 · S4 · S5) ══════════════════════════════
/** the camera height over the raft (NemoPoint scale): slow rise → rings → wider → THE RISE (accelerating) */
const oceanScale = (t: number) => {
  if (t >= T.rise) return 0.8 * (1 - 0.75 * ease.in(clamp01((t - T.rise) / (T.s6 - T.rise))));
  return keys(t, [[0, 1.6], [T.s2, 1.72], [T.s3, 1.2], [5.0, 1.02], [5.6, 0.9], [T.rise, 0.8]]);
};

/** a gold ring expanding from the raft (ping / sonar) */
const PulseRing: React.FC<{t: number; at: number; to: number; dur: number; w?: number; dash?: boolean; color?: string; x?: number; y?: number}> = ({t, at, to, dur, w = 6, dash, color = '#FFE07A', x = 960, y = 540}) => {
  const e = t - at;
  if (e < 0 || e > dur) return null;
  const k = ease.out(e / dur);
  const o = 1 - clamp01((e / dur - 0.55) / 0.45);
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={lerp(50, to, k)} fill="none" stroke={color} strokeWidth={w * 3} opacity={0.18} />
      <circle cx={x} cy={y} r={lerp(50, to, k)} fill="none" stroke={color} strokeWidth={w} strokeDasharray={dash ? '22 16' : undefined} />
    </g>
  );
};

type GhostKind = 'house' | 'ship' | 'island';
const ghostPath: Record<GhostKind, React.ReactNode> = {
  house: (
    <g>
      <path d="M-90 10 L0 -80 L90 10 M-70 -8 L-70 90 L70 90 L70 -8" />
      <rect x={-22} y={30} width={44} height={60} />
      <rect x={30} y={10} width={30} height={30} />
      <path d="M40 -42 L40 -70 L60 -70 L60 -22" />
    </g>
  ),
  ship: (
    <g>
      <path d="M-110 20 L110 20 L80 80 L-80 80 Z" />
      <path d="M-60 20 L-60 -20 L50 -20 L50 20" />
      <path d="M-30 -20 L-30 -70 L0 -70 L0 -20" />
      <circle cx={-20} cy={0} r={8} /><circle cx={15} cy={0} r={8} />
    </g>
  ),
  island: (
    <g>
      <path d="M-120 70 Q-60 10 0 20 Q60 10 120 70 Z" />
      <path d="M-10 25 Q0 -40 20 -90" />
      <path d="M20 -90 Q-30 -110 -70 -80 M20 -90 Q60 -120 90 -80 M20 -90 Q0 -60 -30 -40 M20 -90 Q60 -70 70 -40" />
    </g>
  ),
};

/** a "there is nothing here" ghost: white dashed glowing outline + pill → red ✖ → dissolves into the waves */
const Ghost: React.FC<{t: number; at: number; kind: GhostKind; x: number; y: number; label: string; id: string}> = ({t, at, kind, x, y, label, id}) => {
  if (t < at - 0.05) return null;
  const q = popRef(clamp01((t - at) / 0.3));
  const markAt = at + 0.35, fadeAt = markAt + 0.6;
  const f = 1 - ease.inOut(clamp01((t - fadeAt) / 0.4));
  if (f <= 0) return null;
  const sink = 1 - 0.12 * (1 - f);
  const m = pressIn(clamp01((t - markAt) / 0.165));
  cueSfx('pop', `c01-ghost-${id}`, t >= at && t < at + 0.3, x, {at, hit: 0.125});
  const g = uid('c01gh', id);
  return (
    <g opacity={q.o * f}>
      <defs><filter id={g} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={9} /></filter></defs>
      <g transform={`translate(${x} ${y}) scale(${(q.s * sink).toFixed(4)})`}>
        <circle r={150} fill="#BFE6FF" opacity={0.1} />
        <g fill="none" stroke="#DFF4FF" strokeWidth={16} strokeLinejoin="round" strokeLinecap="round" opacity={0.45} filter={`url(#${g})`}>{ghostPath[kind]}</g>
        <g fill="none" stroke="#FFFFFF" strokeWidth={7} strokeDasharray="18 12" strokeLinejoin="round" strokeLinecap="round">{ghostPath[kind]}</g>
        {t >= markAt && <g transform={`translate(105 -95) scale(${m.s.toFixed(3)})`} opacity={m.o}><Mark kind="cross" x={0} y={0} r={40} /></g>}
      </g>
      <NPill text={label} x={x} y={y + 160} size={50} kind="white" id={`c01-gp-${id}`} p={(t - at - 0.05) / 0.3} />
    </g>
  );
};

/** clouds rushing past the lens while the camera climbs (they grow and slide out of the frame) */
const CloudRush: React.FC<{t: number; at: number; dur: number}> = ({t, at, dur}) => {
  const e = (t - at) / dur;
  if (e < 0 || e > 1.15) return null;
  return (
    <g>
      {Array.from({length: 11}, (_, i) => {
        const ang = rand(i * 5 + 2) * Math.PI * 2;
        const d0 = 80 + rand(i * 3 + 1) * 220;
        const ph = clamp01(e * 1.15 - rand(i * 9) * 0.25);
        if (ph <= 0 || ph >= 1) return null;
        const k = ease.in(ph);
        const d = d0 + k * 1300, s = 0.5 + k * 3.2;
        const cx = 960 + Math.cos(ang) * d, cy = 540 + Math.sin(ang) * d * 0.75;
        const o = Math.sin(Math.PI * ph) * 0.92;
        return (
          <g key={i} transform={`translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${s.toFixed(3)})`} opacity={o}>
            <ellipse rx={150} ry={62} fill="#EDE6FF" />
            <ellipse cx={-70} cy={-24} rx={80} ry={56} fill="#F7F3FF" />
            <ellipse cx={50} cy={-34} rx={92} ry={64} fill="#FFFFFF" />
            <ellipse cx={20} cy={30} rx={130} ry={30} fill="#C9BCF2" opacity={0.7} />
          </g>
        );
      })}
    </g>
  );
};

/** the gold dot the raft becomes as we climb */
const GoldDot: React.FC<{t: number; x: number; y: number; o: number; s?: number}> = ({t, x, y, o, s = 1}) => {
  if (o <= 0) return null;
  const pul = (t * 1.4) % 1;
  return (
    <g opacity={o} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})`}>
      <circle r={lerp(16, 58, ease.out(pul))} fill="none" stroke="#FFE07A" strokeWidth={5} opacity={0.8 * (1 - pul)} />
      <circle r={34} fill="none" stroke={GOLD} strokeWidth={5} />
      <circle r={30} fill={GOLD} opacity={0.25} />
      <circle r={13} fill="#FFE58A" stroke={OUT} strokeWidth={4} />
    </g>
  );
};

/** the lone raft seen from ABOVE: fat yellow tube ring, orange floor, the man sitting in it (dark head, gold rim, arms
 *  resting on the tube, knees up) — R = tube radius in px */
const TopRaft: React.FC<{t: number; x: number; y: number; R: number}> = ({t, x, y, R}) => {
  if (R < 2) return null;
  const rock = Math.sin(t * 0.9) * 5;
  const sw = Math.max(2, R * 0.045);
  const shirt = '#7B4FD6', pants = '#2A2F5C', rim = GOLD;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rock.toFixed(2)})`}>
      <ellipse cx={R * 0.08} cy={R * 0.12} rx={R * 1.08} ry={R * 1.02} fill="#020A24" opacity={0.35} />
      <circle r={R} fill="#FFC928" stroke={OUT} strokeWidth={sw * 1.6} />
      {Array.from({length: 8}, (_, i) => (
        <line key={i} x1={0} y1={-R * 0.7} x2={0} y2={-R * 0.98} stroke="#D99A12" strokeWidth={sw * 0.8} transform={`rotate(${i * 45 + 22.5})`} />
      ))}
      <circle r={R * 0.86} fill="none" stroke="#FFFFFF" strokeWidth={sw * 0.9} strokeDasharray={`${R * 0.18} ${R * 0.22}`} opacity={0.75} />
      <circle r={R * 0.68} fill="#F08A24" stroke={OUT} strokeWidth={sw * 1.2} />
      <path d={`M${-R * 0.8} ${-R * 0.42} A${R * 0.9} ${R * 0.9} 0 0 1 ${-R * 0.3} ${-R * 0.86}`} fill="none" stroke="#FFF4C8" strokeWidth={sw * 1.6} strokeLinecap="round" opacity={0.75} />
      {/* the man, seen from above: knees toward the bottom, back toward the top */}
      <g strokeLinecap="round" strokeLinejoin="round">
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <path d={`M${sd * R * 0.12} ${R * 0.02} L${sd * R * 0.2} ${R * 0.42}`} stroke={OUT} strokeWidth={R * 0.2} fill="none" />
            <path d={`M${sd * R * 0.12} ${R * 0.02} L${sd * R * 0.2} ${R * 0.42}`} stroke={pants} strokeWidth={R * 0.13} fill="none" />
            <ellipse cx={sd * R * 0.21} cy={R * 0.5} rx={R * 0.07} ry={R * 0.09} fill="#FFFFFF" stroke={OUT} strokeWidth={sw} />
            <path d={`M${sd * R * 0.22} ${-R * 0.12} Q${sd * R * 0.5} ${-R * 0.08} ${sd * R * 0.72} ${-R * 0.3}`} stroke={OUT} strokeWidth={R * 0.15} fill="none" />
            <path d={`M${sd * R * 0.22} ${-R * 0.12} Q${sd * R * 0.5} ${-R * 0.08} ${sd * R * 0.72} ${-R * 0.3}`} stroke={shirt} strokeWidth={R * 0.09} fill="none" />
            <circle cx={sd * R * 0.75} cy={-R * 0.33} r={R * 0.075} fill="#1A1030" stroke={rim} strokeWidth={sw} />
          </g>
        ))}
        <ellipse cx={0} cy={-R * 0.1} rx={R * 0.3} ry={R * 0.2} fill={shirt} stroke={OUT} strokeWidth={sw * 1.2} />
        <path d={`M${-R * 0.2} ${-R * 0.2} Q0 ${-R * 0.26} ${R * 0.2} ${-R * 0.2}`} fill="none" stroke="#FFFFFF" strokeWidth={sw * 0.8} opacity={0.35} />
        <circle cx={0} cy={-R * 0.16} r={R * 0.17} fill="#1A1030" stroke={rim} strokeWidth={sw * 1.3} />
        <path d={`M${-R * 0.09} ${-R * 0.26} A${R * 0.12} ${R * 0.12} 0 0 1 ${R * 0.04} ${-R * 0.3}`} fill="none" stroke="#FFFFFF" strokeWidth={sw * 0.9} opacity={0.45} />
      </g>
    </g>
  );
};

const Ocean: React.FC<{t: number}> = ({t}) => {
  const sc = oceanScale(t);
  const dotK = ease.inOut(clamp01((t - 8.95) / 0.45));
  const R = 100 * sc * (1 - dotK);
  const g = uid('c01oc', 'v');
  return (
    <g>
      <defs>
        <radialGradient id={g} cx="0.5" cy="0.5" r="0.72">
          <stop offset="0.35" stopColor="#020A24" stopOpacity="0" />
          <stop offset="1" stopColor="#020A24" stopOpacity="0.72" />
        </radialGradient>
      </defs>
      <NemoPoint t={t} id="c01-ocean" scale={sc} raftS={0.001} />
      {/* sun-glints twinkling on the water */}
      {Array.from({length: 18}, (_, i) => {
        const gx = rand(i * 5 + 1) * 1920, gy = rand(i * 9 + 4) * 1080 + Math.sin(t * 0.8 + i) * 8;
        const tw = Math.sin(t * (2.2 + rand(i) * 2) + i * 1.9);
        if (tw < 0.1 || Math.hypot(gx - 960, gy - 540) < R * 1.5) return null;
        return <Sparkle key={i} x={gx} y={gy} r={(8 + rand(i * 3) * 10) * tw} o={0.85 * tw} color="#E6F4FF" />;
      })}
      {/* wake ripples around the raft */}
      {R > 6 && [0, 1, 2].map((j) => {
        const u = ((t * 0.55 + j / 3) % 1);
        return <ellipse key={j} cx={960} cy={540} rx={R * lerp(1.08, 1.9, u)} ry={R * lerp(1.04, 1.75, u)} fill="none" stroke="#DFF0FF" strokeWidth={Math.max(2, R * 0.05) * (1 - u)} opacity={0.6 * (1 - u)} />;
      })}
      <TopRaft t={t} x={960} y={540} R={R} />
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#${g})`} />
      <PulseRing t={t} at={T.ping} to={460} dur={1.2} w={7} />
      <PulseRing t={t} at={T.ring1} to={1150} dur={1.35} dash />
      <PulseRing t={t} at={T.ring2} to={1200} dur={1.35} dash />
      <PulseRing t={t} at={T.ring3} to={1300} dur={1.4} dash />
      <Ghost t={t} at={T.house} kind="house" x={1430} y={290} label="لا جيران" id="house" />
      <Ghost t={t} at={T.ship} kind="ship" x={490} y={430} label="ولا سفينة" id="ship" />
      <Ghost t={t} at={T.island} kind="island" x={1360} y={720} label="ولا جزيرة" id="island" />
      <GoldDot t={t} x={960} y={540} o={dotK} />
      <CloudRush t={t} at={T.clouds - 0.15} dur={0.85} />
    </g>
  );
};

// S1 · 0.00 · «فيه مكان على وجه الأرض» — payoff at 0 s: the lone raft, endless ocean, a gold ping
export const S1: React.FC<{t: number}> = ({t}) => <Ocean t={t} />;
// S3 · 3.00 · «أقرب ناس لك… على الأرض أصلًا» — three search rings sweep to the edges: nothing
export const S3: React.FC<{t: number}> = ({t}) => <Ocean t={t} />;
// S4 · 5.73 · «لا جيران، ولا سفينة، ولا جزيرة» — ghosts pop, ✖, dissolve
export const S4: React.FC<{t: number}> = ({t}) => <Ocean t={t} />;
// S5 · 8.47 · «أقرب بشر لك» — THE RISE: raft → gold dot, clouds rush past
export const S5: React.FC<{t: number}> = ({t}) => <Ocean t={t} />;

// ══════════════════════════════ SIDE — sea level (S2), on the painted ocean plate ══════════════════════════════
// S2 · 1.87 · «لو وقفت فيه» — he stands up IN the raft, turns, scans a perfectly empty horizon
export const S2: React.FC<{t: number}> = ({t}) => {
  const bob = Math.sin(t * 2.3) * 9, rock = Math.sin(t * 1.7) * 2.5;
  const RX = 960, RY = 830 + bob; // raft top-surface centre
  const ORX = 320, ORY = 100, IRX = 248, IRY = 50, SIDE = 46; // outer/inner rim, tube side depth
  const standK = ease.inOut(clamp01((t - T.stand) / 0.4));
  const py = lerp(RY + 260, RY + 105, standK); // his feet, on the raft floor behind the front tube
  const flip = t >= T.look;
  const pose = t < T.stand ? 'idle' : t < T.look ? 'point' : 'think';
  const g = uid('c01side', 's2');
  const slosh = t - T.stand;
  const front = `M${RX - ORX} ${RY} A${ORX} ${ORY} 0 0 0 ${RX + ORX} ${RY} L${RX + IRX} ${RY} A${IRX} ${IRY} 0 0 1 ${RX - IRX} ${RY} Z`;
  const side = `M${RX - ORX} ${RY} A${ORX} ${ORY} 0 0 0 ${RX + ORX} ${RY} L${RX + ORX} ${RY + SIDE} A${ORX} ${ORY} 0 0 1 ${RX - ORX} ${RY + SIDE} Z`;
  return (
    <g>
      <defs><clipPath id={g + 'k'}><rect x={-200} y={-400} width={2400} height={RY + 70 + 400} /></clipPath></defs>
      <PlateWorld t={t} src="ar-strange-places/bg/point-nemo-ocean.jpg" id="c01-s2-plate" look="natural" at={T.s2 - 0.2} dur={1.6} from={{x: 0.5, y: 0.5, s: 1.04}} to={{x: 0.5, y: 0.52, s: 1.12}} />
      <ellipse cx={RX} cy={RY + SIDE + ORY * 0.55} rx={ORX * 1.12} ry={34} fill="#06163F" opacity={0.6} />
      <g transform={`rotate(${rock.toFixed(2)} ${RX} ${RY})`}>
        {/* raft back: shaded side + top rim + orange floor */}
        <ellipse cx={RX} cy={RY + SIDE} rx={ORX} ry={ORY} fill="#D99A12" stroke={OUT} strokeWidth={8} />
        <ellipse cx={RX} cy={RY} rx={ORX} ry={ORY} fill="#FFC928" stroke={OUT} strokeWidth={8} />
        <ellipse cx={RX} cy={RY + 4} rx={IRX} ry={IRY} fill="#E8731C" stroke={OUT} strokeWidth={6} />
        <ellipse cx={RX} cy={RY + 10} rx={IRX * 0.8} ry={IRY * 0.55} fill="#C95E12" opacity={0.6} />
        {/* the man, standing on the floor (legs below the front tube line hidden) */}
        <g clipPath={`url(#${g}k)`}>
          <StoryPerson x={RX + 10} y={py} s={1.0} role="man" t={t} id="c01-you" pose={pose} flip={flip} />
        </g>
        {/* raft front: side band + front tube over his legs */}
        <path d={side} fill="#D99A12" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
        <path d={front} fill="#FFC928" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
        <path d={`M${RX - ORX * 0.78} ${RY + ORY * 0.5} A${ORX * 0.85} ${ORY * 0.8} 0 0 0 ${RX + ORX * 0.2} ${RY + ORY * 0.86}`} fill="none" stroke="#FFF4C8" strokeWidth={9} strokeLinecap="round" opacity={0.8} />
        {[-0.6, -0.2, 0.2, 0.6].map((k) => (
          <path key={k} d={`M${RX + ORX * k} ${RY + ORY * Math.sqrt(1 - k * k) * 0.78} q0 ${SIDE * 0.5} 0 ${SIDE}`} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.85} />
        ))}
      </g>
      <path d={`M${RX - ORX * 1.15} ${RY + SIDE + ORY * 0.5} q${ORX * 0.3} -18 ${ORX * 0.6} 0 t${ORX * 0.6} 0 t${ORX * 0.6} 0 t${ORX * 0.6} 0`} fill="none" stroke="#CFE4FF" strokeWidth={6} strokeLinecap="round" opacity={0.75} />
      {slosh > 0 && slosh < 0.9 && [0, 1].map((j) => {
        const u = clamp01((slosh - j * 0.15) / 0.7);
        if (u <= 0 || u >= 1) return null;
        cueSfx('splash', `c01-slosh-${j}`, j === 0, RX, {at: T.stand, hit: 0.1});
        return <ellipse key={j} cx={RX} cy={RY + SIDE + ORY * 0.55} rx={lerp(ORX * 1.05, ORX * 1.6, ease.out(u))} ry={lerp(30, 70, ease.out(u))} fill="none" stroke="#DFF0FF" strokeWidth={7 * (1 - u)} opacity={1 - u} />;
      })}
    </g>
  );
};

// ══════════════════════════════ ORBIT (S6) ══════════════════════════════
// S6 · 9.74 · ★ «فوق راسك… في الفضاء» — the rise breaks out of the sky; the station glides in right over the dot
export const S6: React.FC<{t: number}> = ({t}) => {
  const k = ease.out(clamp01((t - T.s6) / (T.stop - T.s6 + 0.15)));
  const R = lerp(3600, 1050, k);
  const dotY = lerp(540, 720, k);
  const cy = dotY + R * Math.sin((60 * Math.PI) / 180); // the view centre sits 60° "below" the dot (the globe is drawn upside-down)
  // the station: glides in from the right, eases to a stop over the dot, then keeps drifting left
  const [ix0, iy0] = move(t, T.stop, [2350, 300], [990, 300], 0.8);
  const ix = t < T.space + 0.05 ? ix0 : moveTo(t, T.space + 0.05, 990, 900, 0.9);
  const iy = iy0 + Math.sin(t * 1.1) * 6;
  const IW = 600, IH = IW / 1.57;
  const lineK = ease.inOut(clamp01((t - T.space) / 0.3));
  const topY = iy + IH * 0.32;
  const aq = popRef(clamp01((t - T.space - 0.12) / 0.3));
  const wave = t > T.wave ? Math.sin((t - T.wave) * 9) * 16 * Math.min(1, (t - T.wave) * 3) : 0;
  const ax = ix + 330, ay = iy + 150 + Math.sin(t * 1.4) * 8;
  const g = uid('c01orb', 's6');
  cueSfx('whoosh', 'c01-iss-glide', t >= T.stop && t < T.stop + 0.3, 1600, {at: T.stop, hit: 0.5, gain: 0.7});
  return (
    <g>
      <defs><filter id={g} x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation={30} /></filter></defs>
      <SpaceWorld t={t} id="c01-space" />
      <g transform={`rotate(180 960 ${cy.toFixed(1)})`}>
        <Earth t={t} x={960} y={cy} r={R} id="c01-earth" lon={NEMO[0] - (t - 10.5) * 0.6} lat={NEMO[1] + 60} spin={0.6} night={0.35} />
      </g>
      <GoldDot t={t} x={960} y={dotY} o={1} s={lerp(1.6, 1.3, k)} />
      {/* gold dashed line: the dot → the station */}
      {lineK > 0 && (
        <g>
          <line x1={960} y1={dotY - 40} x2={lerp(960, ix, lineK)} y2={lerp(dotY - 40, topY, lineK)} stroke={OUT} strokeWidth={17} strokeLinecap="round" strokeDasharray="6 24" />
          <line x1={960} y1={dotY - 40} x2={lerp(960, ix, lineK)} y2={lerp(dotY - 40, topY, lineK)} stroke="#FFD75A" strokeWidth={10} strokeLinecap="round" strokeDasharray="6 24" />
        </g>
      )}
      {t >= T.stop && (
        <g>
          <ellipse cx={ix} cy={iy} rx={IW * 0.55} ry={IH * 0.5} fill={GOLD} opacity={0.22 * clamp01((t - T.space) / 0.3)} filter={`url(#${g})`} />
          {t >= T.space && (
            <g transform={`translate(${ax.toFixed(1)} ${ay.toFixed(1)})`}>
              <path d={`M${-ax + ix + IW * 0.3} ${-ay + iy + 20} C${-80} ${-120} ${-60} ${-20} 0 -10`} fill="none" stroke="#E8EAF0" strokeWidth={4} opacity={0.85 * aq.o} />
              <g transform={`scale(${aq.s.toFixed(3)}) rotate(${(-8 + wave).toFixed(2)})`} opacity={aq.o}>
                <image href={img('astronaut')} x={-62} y={-83} width={124} height={166} />
              </g>
            </g>
          )}
          <image href={img('space-station')} x={ix - IW / 2} y={iy - IH / 2} width={IW} height={IH} transform={`rotate(-4 ${ix.toFixed(1)} ${iy.toFixed(1)})`} />
        </g>
      )}
      <RevealRing t={t} at={T.space} x={990} y={300} r={330} tail />
      {t >= T.space && t < T.space + 2 && [0, 1, 2, 3].map((i) => {
        const tw = Math.sin((t - T.space) * 5 + i * 1.7);
        return <Sparkle key={i} x={ix - 250 + i * 170} y={iy - 120 + (i % 2) * 230} r={14 + tw * 5} o={0.5 + 0.4 * tw} color="#FFF4C8" />;
      })}
      <CloudRush t={t} at={T.clouds - 0.15} dur={0.85} />
    </g>
  );
};

// ══════════════════════════════ STAGE — the globe on the home stage (S7–S14) ══════════════════════════════
const G: GlobeBoardProps = {
  t: 0, id: 'c01-globe', x: 960, y: 500, r: 330, stations: [], labels: 'none',
  startLon: NEMO[0] + 2 * 11.0,
  focus: [
    {at: 11.0, lon: NEMO[0], lat: NEMO[1], lift: 18, zoom: 1, dur: 0.85}, // the «؟» faces us as the globe is born
    {at: T.s12, lon: NEMO[0], lat: NEMO[1], lift: 14, zoom: 1, dur: 0.75}, // back to the Pacific for the token
    {at: T.s13, lon: 160, lat: -10, lift: 0, zoom: 1, dur: 1.2}, //          Asia + Australia lit, the «؟» at the right limb
    {at: T.s14, lon: ARABIA[0], lat: ARABIA[1], lift: 8, zoom: 1, dur: 1.1}, // Arabia, the first stop
  ],
  mystery: {lon: NEMO[0], lat: NEMO[1], at: T.qpin},
  recapAt: T.whirl, recapDur: 1.9, // the whirl: one fast full turn
};

/** the stage camera: [time, fx, fy (board point at screen centre), zoom] */
const CAM: [number, number, number, number][] = [
  [T.s7, 960, 640, 2.5], [12.75, 960, 520, 1.0], [T.s8 - 0.1, 960, 530, 1.03],
  [14.45, 850, 450, 1.0], [T.s9 - 0.05, 850, 450, 1.02],
  [16.3, 960, 760, 1.05], [T.s10, 960, 760, 1.07], [17.9, 960, 720, 0.95], [T.s11, 960, 720, 0.96],
  [T.s12, 960, 720, 0.96], [21.65, 960, 560, 1.38], [T.s13, 960, 556, 1.42],
  [24.1, 960, 520, 1.02], [T.s14, 960, 520, 1.04], [26.3, 960, 525, 1.04], [27.2, 960, 545, 1.28], [T.punch, 960, 545, 1.3], [28.05, 960, 548, 1.62],
];
const camAtT = (t: number) => {
  const v = (j: number) => keys(t, CAM.map((c) => [c[0], c[j]] as [number, number]));
  return {fx: v(1), fy: v(2), z: v(3)};
};
const toScreen = (c: {fx: number; fy: number; z: number}, p: [number, number]): [number, number] => [960 + (p[0] - c.fx) * c.z, 540 + (p[1] - c.fy) * c.z];

const RAD = Math.PI / 180;
/** a lon/lat on the board globe → {x, y (board coords), z (facing)} */
const onGlobe = (t: number, lon: number, lat: number) => {
  const [l0, b0] = globeRot(t, G);
  const l = (lon - l0) * RAD, p = lat * RAD, p0 = b0 * RAD;
  const X = Math.cos(p) * Math.sin(l), Y = Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l);
  const Z = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
  return {x: 960 + 330 * X, y: 500 - 330 * Y, z: Z};
};

// city lights: land points of the world (computed once; deterministic), each lights up spreading from a big city
const SEEDS: [number, number][] = [[-74, 40.7], [-118, 34], [-46.6, -23.5], [-0.1, 51.5], [37.6, 55.7], [31.2, 30], [3.4, 6.5], [28, -26], [77.2, 28.6], [72.8, 19], [116.4, 39.9], [121.5, 31.2], [139.7, 35.7], [151.2, -33.9], [106.8, -6.2], [46.7, 24.7], [-99.1, 19.4], [-58.4, -34.6], [100.5, 13.7], [-87.6, 41.9], [36.8, -1.3], [174.8, -36.8]];
const LIGHTS = (() => {
  const topo = landTopo as unknown as Topology;
  const land = feature(topo, topo.objects.land as GeometryCollection);
  const out: {lon: number; lat: number; r: number; d: number}[] = [];
  let i = 0;
  for (let lat = -46; lat <= 70; lat += 2.3) for (let lon = -180; lon < 180; lon += 2.3) {
    i++;
    const jl = lon + (rand(i * 3 + 1) - 0.5) * 2.1, jb = lat + (rand(i * 7 + 2) - 0.5) * 2.1;
    if (!geoContains(land as Parameters<typeof geoContains>[0], [jl, jb])) continue;
    let d = 1e9;
    for (const s of SEEDS) d = Math.min(d, Math.hypot((s[0] - jl) * Math.cos(jb * RAD), s[1] - jb));
    out.push({lon: jl, lat: jb, r: 2 + rand(i * 13) * 2.6, d: Math.min(1, d / 32)});
  }
  return out;
})();

const CityLights: React.FC<{t: number}> = ({t}) => {
  const on = clamp01((t - T.lights) / 0.2), off = 1 - ease.inOut(clamp01((t - T.s14) / 0.5));
  if (t < T.lights || off <= 0) return null;
  const swell = 1 + 0.45 * ease.out(clamp01((t - T.swell + 0.1) / 0.5));
  const dark = 0.5 * on * off;
  const g = uid('c01lights', 'l');
  const dots: React.ReactNode[] = [];
  LIGHTS.forEach((L, i) => {
    const v = onGlobe(t, L.lon, L.lat);
    if (v.z <= 0.04) return;
    const k = ease.out(clamp01((t - T.lights - L.d * 1.05) / 0.3));
    if (k <= 0) return;
    const tw = 0.8 + 0.2 * Math.sin(t * 3 + i);
    dots.push(<circle key={i} cx={v.x.toFixed(1)} cy={v.y.toFixed(1)} r={(L.r * Math.sqrt(v.z) * swell * k).toFixed(2)} fill={i % 5 === 0 ? '#FFF2C4' : '#FFCB52'} opacity={(clamp01(v.z / 0.25) * tw * off).toFixed(3)} />);
  });
  return (
    <g>
      <defs><filter id={g} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={5} /></filter></defs>
      <circle cx={960} cy={500} r={331} fill="#030620" opacity={dark} />
      <g filter={`url(#${g})`} opacity={0.9}>{dots}</g>
      <g>{dots}</g>
    </g>
  );
};

/** the black «؟» pin (tip at 0,0), h ≈ 66 × s */
const QPin: React.FC<{s: number; t: number}> = ({s, t}) => (
  <g transform={`scale(${s.toFixed(3)})`}>
    <circle cy={-48} r={54 + 5 * Math.sin(t * 2.4)} fill={VIOLET} opacity={0.45} />
    <path d="M0 0 C-6 -18 -26 -30 -26 -48 A26 26 0 1 1 26 -48 C26 -30 6 -18 0 0 Z" fill="#120C22" stroke={OUT} strokeWidth={5.5} strokeLinejoin="round" />
    <path d="M-16 -58 A18 18 0 0 1 -4 -68" fill="none" stroke="#C9A2FF" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
    <text x={0} y={-46} textAnchor="middle" dominantBaseline="central" fontFamily={nightFont()} fontWeight={800} fontSize={44} fill="#FFFFFF" stroke={OUT} strokeWidth={5} paintOrder="stroke">؟</text>
  </g>
);

/** the 7 places to come (dimmed silhouettes in dark gold-rimmed discs) */
const ROAD = ['wahbah-crater-tile', 'darvaza-fire-tile', 'natron-lake-tile', 'dragon-blood-tree', 'dallol-pools-tile', 'whale-fossil', 'eye-of-sahara-tile'];
const AR: Record<string, number> = {'wahbah-crater-tile': 1.337, 'darvaza-fire-tile': 1.275, 'natron-lake-tile': 1.319, 'dragon-blood-tree': 1.064, 'dallol-pools-tile': 1.184, 'whale-fossil': 2.965, 'eye-of-sahara-tile': 1.264};
const RoadDisc: React.FC<{name: string; i: number; lit: number}> = ({name, i, lit}) => {
  const R = 62, ar = AR[name] ?? 1;
  const hh = ar > 2 ? (R * 2.3) / ar : R * 2.05, ww = hh * ar;
  const ck = uid('c01rd', String(i));
  const gl = uid('c01rdg', String(i));
  return (
    <g>
      <defs><filter id={gl} x='-80%' y='-80%' width='260%' height='260%'><feGaussianBlur stdDeviation={14} /></filter></defs>
      {lit > 0.02 && <circle r={R * 1.35} fill={GOLD} opacity={0.6 * lit} filter={`url(#${gl})`} />}
      <circle r={R + 8} fill={lit > 0.5 ? '#C9971E' : '#7A5A10'} stroke={OUT} strokeWidth={6} />
      <circle r={R} fill='#1E1446' />
      <clipPath id={ck}><circle r={R} /></clipPath>
      <g clipPath={`url(#${ck})`}>
        <image href={img(name)} x={-ww / 2} y={-hh / 2} width={ww} height={hh} preserveAspectRatio='xMidYMid meet' style={{filter: `grayscale(${(0.75 * (1 - lit)).toFixed(2)}) brightness(${(0.72 + 0.4 * lit).toFixed(2)})`}} />
      </g>
      <circle r={R} fill='none' stroke={lit > 0.5 ? '#FFE07A' : '#C9971E'} strokeWidth={5} />
      <path d={`M${-R * 0.7} ${-R * 0.5} A${R * 0.9} ${R * 0.9} 0 0 1 ${-R * 0.1} ${-R * 0.9}`} fill='none' stroke='#FFFFFF' strokeWidth={5} strokeLinecap='round' opacity={0.4} />
    </g>
  );
};

const PATH = {x0: 1830, y0: 600, x1: 640, y1: 540, amp: 60, waves: 2};

/** how bright a road station is: flares as the path head reaches it, then settles back to dim */
const roadLit = (t: number, u: number) => {
  const prog = ease.inOut(clamp01((t - T.s11 - 0.05) / 1.05));
  if (prog < u) return 0;
  const e = (prog - u) * 1.05;
  return Math.exp(-e / 0.28);
};

const Stage: React.FC<{t: number}> = ({t}) => {
  const c = camAtT(t);
  const camTr = `translate(960 540) scale(${c.z.toFixed(4)}) translate(${(-c.fx).toFixed(1)} ${(-c.fy).toFixed(1)})`;
  // the globe dims while the tablets + road map hold the stage
  const dim = 1 - 0.72 * ease.inOut(clamp01((t - T.s9) / 0.4)) * (1 - ease.inOut(clamp01((t - T.s12) / 0.5)));
  const nemo = onGlobe(t, NEMO[0], NEMO[1]);
  const ara = onGlobe(t, ARABIA[0], ARABIA[1]);
  // the «؟» token: drops at the end of the road, flies onto the globe's mystery pin
  const end = [PATH.x1, PATH.y1] as [number, number];
  let token: React.ReactNode = null;
  if (t >= T.token - 0.05 && t < T.land + 0.08) {
    const m = pressIn(clamp01((t - T.token) / 0.2));
    const fk = ease.inOut(clamp01((t - T.s12) / (T.land - T.s12)));
    const pin = toScreen(c, [nemo.x, nemo.y]);
    const px = lerp(end[0], pin[0], fk), py = lerp(end[1], pin[1], fk);
    const s = lerp(2.6, 1.35 * c.z, fk) * m.s;
    cueSfx('whoosh', 'c01-token-fly', t >= T.s12 && t < T.s12 + 0.3, px, {at: T.s12, hit: 0.35, gain: 0.7});
    token = (
      <g transform={`translate(${px.toFixed(1)} ${py.toFixed(1)})`} opacity={m.o}>
        <QPin s={s} t={t} />
      </g>
    );
  }
  return (
    <g>
      <NightSky t={t} id="c01-stage-sky" />
      <g transform={camTr}>
        <GridFloor id="c01-floor" t={t} wide />
        {/* gold dot that becomes the «؟» pin + a tiny ISS glint circling the newborn globe */}
        <g opacity={dim}>
          <GlobeBoard {...G} t={t} />
          {t < T.qpin + 0.05 && nemo.z > 0 && <GoldDot t={t} x={nemo.x} y={nemo.y} o={1 - clamp01((t - T.qpin) / 0.05)} s={0.8} />}
          {t < T.s8 + 0.4 && (() => {
            const a = (t - T.s7) * 1.9 + 0.6;
            const ox = 960 + Math.cos(a) * 470, oy = 470 + Math.sin(a) * 110;
            return <g opacity={clamp01((T.s8 + 0.4 - t) / 0.4) * clamp01((t - T.s7) / 0.4)}><ISS x={ox} y={oy} s={0.12} t={t} rot={-8} /><Sparkle x={ox + 30} y={oy - 14} r={12} o={0.9} color="#FFF4C8" /></g>;
          })()}
          {/* S8 whirl: 7 dim gold sparks blink at the coming stations */}
          {t >= T.whirl && t < T.s9 + 0.3 && globeJson.stations.map((st, i) => {
            const v = onGlobe(t, st.lon, st.lat);
            if (v.z < 0.15) return null;
            const o = clamp01((t - T.whirl - 0.2 - i * 0.12) / 0.3) * clamp01((T.s9 + 0.3 - t) / 0.4) * (0.55 + 0.45 * Math.sin(t * 7 + i * 2));
            return <Sparkle key={st.id} x={v.x} y={v.y} r={18} o={o * clamp01(v.z / 0.4)} color="#FFE07A" />;
          })}
          <CityLights t={t} />
          {/* violet ripple over the empty ocean («تعيد التفكير») + a violet glow keeping the «؟» visible over the night */}
          {t >= T.ripple && nemo.z > 0.05 && t < T.s14 + 0.6 && [0, 1, 2].map((j) => {
            const u = ((t - T.ripple - j * 0.45) % 1.6) / 1.2;
            if (t - T.ripple - j * 0.45 < 0 || u > 1) return null;
            return <ellipse key={j} cx={nemo.x} cy={nemo.y} rx={lerp(16, 120, ease.out(u))} ry={lerp(7, 48, ease.out(u))} fill="none" stroke="#C9A2FF" strokeWidth={5 * (1 - u)} opacity={(1 - u) * clamp01(nemo.z / 0.3) * (1 - clamp01((t - T.s14) / 0.5))} />;
          })}
        </g>
        {/* Arabia: a gold pulse ring, no pin yet (the Wahbah pin drops in C02) */}
        {t >= T.arabia && ara.z > 0.1 && [0, 1].map((j) => {
          const e = t - T.arabia - j * 0.55;
          if (e < 0) return null;
          const u = (e % 1.4) / 1.1;
          if (u > 1) return null;
          return <ellipse key={j} cx={ara.x} cy={ara.y} rx={lerp(10, 90, ease.out(u))} ry={lerp(6, 56, ease.out(u))} fill="none" stroke="#FFE07A" strokeWidth={6 * (1 - u) + 1} opacity={1 - u} />;
        })}
        {t >= T.arabia && ara.z > 0.1 && <circle cx={ara.x} cy={ara.y} r={9} fill="#FFE58A" stroke={OUT} strokeWidth={3} opacity={clamp01((t - T.arabia) / 0.2)} />}
      </g>

      {/* S8 · the headline */}
      <WordPop t={t} id="c01-wp" y={150} size={110} right={1800} out={T.s9 - 0.12} words={[
        {w: 'أغرب', at: T.whirl, tone: 'gold'}, {w: 'الأماكن', at: T.w2}, {w: 'اللي', at: T.w3}, {w: 'على', at: T.w4}, {w: 'كوكبنا', at: T.w5},
      ]} />

      {/* S9–S10 · the rule tablets (right → left, each bigger) */}
      {t >= T.s9 - 0.05 && t < T.s11 + 0.5 && (
        <g>
          <RuleTablet t={t} id="c01-tab3" x={440} y={460} w={620} h={290} at={T.tab3} glow="#FFE07A" seed={3} out={T.s11} />
          {t >= T.tab3 && t < T.s11 + 0.25 && (() => {
            const q = popRef(clamp01((t - T.tab3 - 0.12) / 0.3));
            const f = t >= T.s11 ? 1 - clamp01((t - T.s11) / 0.18) : 1;
            const dy = t >= T.s11 ? 900 * Math.pow(clamp01((t - T.s11) / 0.22), 3) : 0;
            return <g opacity={q.o * f} transform={`translate(440 ${(460 + dy).toFixed(1)}) scale(${q.s.toFixed(3)}) translate(-440 -460)`}><GlowText text="؟" x={440} y={478} size={200} tone="gold" id="c01-tab3q" /></g>;
          })()}
          <RuleTablet t={t} id="c01-tab2" x={1030} y={470} w={520} h={244} at={T.tab2} crackAt={T.crack2} seed={2} out={T.s11 + 0.06} />
          <RuleTablet t={t} id="c01-tab1" x={1060} y={560} w={760} h={356} textSize={100} text="قاعدة" at={T.s9} crackAt={T.crack} seed={1}
            flyTo={{x: 1575, y: 475, at: T.s10, s: 0.62, dur: 0.6}} out={T.s11 + 0.12} />
        </g>
      )}

      {/* S11 · the road map: right → left, 7 dim places, the «؟» at the end */}
      {t >= T.s11 && t < T.s12 + 0.3 && (
        <JourneyPath t={t} id="c01-road" at={T.s11 + 0.05} dur={1.05} {...PATH} out={T.s12}
          stations={ROAD.map((n, i) => ({u: 0.05 + i * 0.13, node: <RoadDisc name={n} i={i} lit={roadLit(t, 0.05 + i * 0.13)} />, dy: -112}))} />
      )}
      {token}
      {t >= T.token && t < T.token + 0.9 && <RevealRing t={t} at={T.token} x={end[0]} y={end[1] - 90} r={170} color="#C9A2FF" boom={false} />}

      {/* S14 · «قريبة منا» above the peninsula */}
      {t >= T.near && ara.z > 0.1 && (() => {
        const [sx, sy] = toScreen(c, [ara.x, ara.y]);
        return <NPill text="قريبة منا" x={sx} y={sy - 120} size={52} kind="gold" id="c01-near" p={(t - T.near) / 0.3} />;
      })()}
    </g>
  );
};

// S7 · 11.88 · «بس قبل ما نوصل له» — the Earth becomes the globe on the stage; the dot becomes the «؟» pin
export const S7: React.FC<{t: number}> = ({t}) => <Stage t={t} />;
// S8 · 13.84 · «خلنا نمر على أغرب الأماكن اللي على كوكبنا» — whirl + 7 sparks + headline
export const S8: React.FC<{t: number}> = ({t}) => <Stage t={t} />;
// S9 · 15.80 · «وكل مكان بيكسر قاعدة» — the rule tablet rises and cracks
export const S9: React.FC<{t: number}> = ({t}) => <Stage t={t} />;
// S10 · 17.28 · «أكبر من اللي قبله» — two bigger tablets; the biggest is still a «؟»
export const S10: React.FC<{t: number}> = ({t}) => <Stage t={t} />;
// S11 · 19.17 · «لين نوصل لآخر مكان» — the road map, the «؟» token drops
export const S11: React.FC<{t: number}> = ({t}) => <Stage t={t} />;
// S12 · 20.84 · «المكان اللي يخليك تعيد التفكير» — the token lands on the Pacific pin, violet ripple
export const S12: React.FC<{t: number}> = ({t}) => <Stage t={t} />;
// S13 · 23.30 · «إنك عايش على كوكب مليان ناس» — city lights everywhere, one dark hole
export const S13: React.FC<{t: number}> = ({t}) => <Stage t={t} />;
// S14 · 25.56 · «وأول محطة قريبة منا مرة» — turn to Arabia, pulse, «قريبة منا», punch → wipe
export const S14: React.FC<{t: number}> = ({t}) => <Stage t={t} />;
