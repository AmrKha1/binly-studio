/**
 * YouPerson — «أنت», the viewer inside every mini-story: the StoryPerson drawing language with ONE fixed look (man, short
 * hair, deep-teal hoodie, white shoes, GOLD rim). Same geometry as kit StoryPerson (feet at 0,0, ≈ 410 px tall at s 1,
 * facing right; `flip` faces left) — drawn here so the extra poses this video needs are clean (no clipped limbs).
 * Props: t · id · x · y (between the feet; for `lie` = the bed's floor centre) · s (1) · flip · rim ('#FFC928') ·
 *   body (hoodie '#1B7F8C') · pose ('idle' | 'point' | 'up' | 'hold' | 'talk' | 'shock' | 'think' | 'cheer' | 'walk' |
 *   'facepalm' | 'phone') · poses? [[t, pose], …] (eased 0.22 s between poses) · prop? (any StoryProp, in the front hand)
 *   · walk? (stride on) · sit? (true | 'chair' | 'sofa' | 'none': seated on its edge, legs bent at the knee) ·
 *   lie? (in bed under a blanket, head on a pillow) + toss? (0 → 1 turns him over once; 1 → 2 back again) ·
 *   glance? 0..1 (head turns over the shoulder, a small motion arc) · facepalm? (hand to the forehead) ·
 *   chew? 0..1 (jaw bobs) · phoneHand? (a glowing phone in the front hand; pose idle → 'phone': looking at it).
 * Silent (story sounds come from the chapter). Origin: ar-weird-brain (2026-12-04).
 */
import React from 'react';
import {clamp01, ease, lerp} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {StoryProp, StoryPropIcon, StoryPose} from '../../../kit/night-worlds';
import {cueSfx} from '../../../kit/sfx';
import {OUT, mixH} from './util';

export type YouPose = StoryPose | 'facepalm' | 'phone';
export type YouPersonProps = {
  t: number; id: string; x: number; y: number; s?: number; flip?: boolean; rim?: string; body?: string;
  pose?: YouPose; poses?: [number, YouPose][]; prop?: StoryProp; walk?: boolean;
  sit?: boolean | 'chair' | 'sofa' | 'none'; lie?: boolean; toss?: number; glance?: number; facepalm?: boolean;
  chew?: number | boolean; phoneHand?: boolean;
};

const SKIN = '#16121F';
const HAIR = '#3A2A22';
const LEG = '#1A1838';
const TEAL = '#1B7F8C';
type P2 = [number, number];

/** shoulder → elbow → hand for a pose (front side = 1) */
const armPts = (pose: YouPose, side: 1 | -1, b: number, head: number, sw: number): {e: P2; h: P2} => {
  const sx = side * 70, sy = -210 + b, r = 78;
  const mid = (h: P2): {e: P2; h: P2} => ({e: [(sx + h[0]) / 2, (sy + h[1]) / 2], h});
  const idle: P2 = [sx + side * 18, sy + 120];
  const front = side === 1;
  switch (pose) {
    case 'point': return front ? mid([sx + 150, sy - 10]) : mid(idle);
    case 'up': return front ? mid([sx + 60, sy - 150]) : mid(idle);
    case 'hold': return mid([sx * 0.6, sy + 60]);
    case 'talk': return front ? {e: [sx + 48, sy + 72], h: [sx + 124, sy + 18]} : mid(idle);
    case 'shock': return {e: [side * 128, sy + 18], h: [side * 120, head + 6]};
    case 'think': return front ? {e: [sx + 72, sy + 78], h: [38, head + r * 0.98]} : mid(idle);
    case 'cheer': return {e: [side * 128, sy - 72], h: [side * 152, sy - 190]};
    case 'facepalm': return front ? {e: [sx + 62, sy - 6], h: [34, head - 6]} : mid(idle);
    case 'phone': return front ? {e: [sx + 44, sy + 96], h: [sx + 30, sy + 8]} : mid(idle);
    case 'walk': {
      const a = ((front ? -26 : 26) * sw * Math.PI) / 180;
      const vx = idle[0] - sx, vy = idle[1] - sy;
      return mid([sx + vx * Math.cos(a) - vy * Math.sin(a), sy + vx * Math.sin(a) + vy * Math.cos(a)]);
    }
    default: return mid(idle);
  }
};
const LATE: YouPose[] = ['think', 'shock', 'cheer', 'facepalm'];

const Phone: React.FC<{g: string}> = ({g}) => (
  <g transform="rotate(-12)">
    <rect x={-40} y={-50} width={80} height={100} rx={40} fill="#5AA8FF" opacity={0.35} filter={`url(#${g}bl)`} />
    <rect x={-20} y={-36} width={40} height={72} rx={8} fill="#1A1F3A" stroke={OUT} strokeWidth={5} />
    <rect x={-14} y={-28} width={28} height={56} rx={4} fill="#7CC4FF" />
    <rect x={-10} y={-22} width={20} height={6} rx={3} fill="#FFFFFF" opacity={0.85} />
  </g>
);

export const YouPerson: React.FC<YouPersonProps> = (P) => {
  const {t, id, x, y, s = 1, flip, rim = '#FFC928', body = TEAL, prop, sit, lie, toss = 0, glance = 0, facepalm, phoneHand} = P;
  const g = uid('wbyou', id);
  const chew = P.chew === true ? 1 : P.chew === false || P.chew === undefined ? 0 : P.chew;
  const dark = (c: string, k: number) => mixH(c, '#000000', k);
  const light = (c: string, k: number) => mixH(c, '#FFFFFF', k);
  const o8 = {stroke: OUT, strokeWidth: 8, strokeLinejoin: 'round' as const};
  const defs = (
    <defs>
      <filter id={`${g}bl`} x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation={14} /></filter>
    </defs>
  );
  const seed = (id.length * 1.7) % 6.28;

  // ── LYING IN BED
  if (lie) {
    const turns = Math.max(0, toss), u = turns % 1, side = Math.floor(turns) % 2 === 0 ? 1 : -1;
    const lift = Math.sin(Math.PI * u);
    const facing = u < 0.5 ? side : -side; // which way the body lies (blanket profile mirrors)
    const br = Math.sin(t * 1.6 + seed) * 3; // breathing
    const hx = -232, hy = -226 - lift * 18, r = 70;
    const sh = -258 - lift * 26 + br, hip = -238 - lift * 14 + br * 0.5, kn = -222 + (facing > 0 ? 0 : -12);
    const blanket = `M-200 ${-150} Q-210 ${sh + 6} -140 ${sh} Q-60 ${sh - 4} -10 ${hip + 10} Q50 ${hip - 6} 110 ${hip + 6} Q190 ${kn - 4} 250 ${kn + 6} Q312 ${kn + 14} 322 -150 L330 -96 H-196 Z`;
    const hairRot = -90 + 18 * lift * facing;
    return (
      <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
        {defs}
        <ellipse cx={0} cy={4} rx={360} ry={18} fill="#000" opacity={0.25} />
        <rect x={-360} y={-330} width={34} height={330} rx={12} fill="#5A3A6A" stroke={OUT} strokeWidth={8} />
        <rect x={-330} y={-96} width={672} height={56} rx={12} fill="#4A3058" stroke={OUT} strokeWidth={8} />
        {[-310, 312].map((lx) => <rect key={lx} x={lx} y={-44} width={26} height={44} rx={6} fill="#3A2448" stroke={OUT} strokeWidth={6} />)}
        <rect x={-326} y={-156} width={664} height={66} rx={20} fill="#E8E4F4" stroke={OUT} strokeWidth={8} />
        <ellipse cx={-250} cy={-176} rx={80} ry={32} fill="#FFFFFF" stroke={OUT} strokeWidth={7} />
        <g transform={`translate(${hx} ${hy})`} {...lb('head', id)}>
          <circle r={r + 10} fill={rim} opacity={0.45} filter={`url(#${g}bl)`} />
          <circle r={r} fill={SKIN} stroke={rim} strokeWidth={8} />
          <g transform={`rotate(${hairRot}) translate(0 ${330})`}>
            <path d={`M${-r * 1.04} ${-330 - r * 0.3} Q${-r * 1.06} ${-330 - r * 1.12} 0 ${-330 - r * 1.1} Q${r * 1.06} ${-330 - r * 1.12} ${r * 1.04} ${-330 - r * 0.3} Q${r * 0.7} ${-330 - r * 0.8} ${r * 0.1} ${-330 - r * 0.7} Q${-r * 0.6} ${-330 - r * 0.72} ${-r * 1.04} ${-330 - r * 0.3} Z`} fill={HAIR} {...o8} />
          </g>
        </g>
        <path d={blanket} fill="#3B4FA8" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
        {[-60, 60, 180].map((bx) => <path key={bx} d={`M${bx} ${-150} Q${bx + 10} ${-200} ${bx + 4} ${-226}`} fill="none" stroke="#5A70D0" strokeWidth={10} strokeLinecap="round" opacity={0.7} />)}
        <path d={`M-186 ${sh + 30} Q-150 ${sh + 2} -90 ${sh + 4}`} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.35} />
        {/* the hand that rests on the blanket (only while lying on this side) */}
        {u < 0.35 || u > 0.85 ? (
          <g opacity={u < 0.35 ? 1 : clamp01((u - 0.85) / 0.15)}>
            <path d={`M-150 ${sh + 8} Q-100 ${sh + 30} -40 ${hip + 18}`} fill="none" stroke={OUT} strokeWidth={34} strokeLinecap="round" />
            <path d={`M-150 ${sh + 8} Q-100 ${sh + 30} -40 ${hip + 18}`} fill="none" stroke={body} strokeWidth={22} strokeLinecap="round" />
            <circle cx={-34} cy={hip + 18} r={19} fill={SKIN} stroke={rim} strokeWidth={5} />
          </g>
        ) : null}
        {phoneHand && <g transform={`translate(-60 ${hip - 40})`}><Phone g={g} /></g>}
      </g>
    );
  }

  // ── STANDING / SITTING
  let pose: YouPose = P.pose ?? 'idle';
  let prevPose: YouPose = pose, since = 1e9;
  if (P.poses && P.poses.length) {
    const ps = [...P.poses].sort((a, b) => a[0] - b[0]);
    let i = -1;
    ps.forEach((q, k) => { if (t >= q[0]) i = k; });
    if (i >= 0) { pose = ps[i][1]; prevPose = i > 0 ? ps[i - 1][1] : P.pose ?? 'idle'; since = t - ps[i][0]; }
  }
  if (facepalm) pose = 'facepalm';
  if (phoneHand && pose === 'idle') pose = 'phone';
  const walking = !sit && (P.walk || pose === 'walk');
  const ph = t * 5.2 + seed;
  const sw = walking ? Math.sin(ph) : 0;
  const bobY = walking ? -(1 - Math.cos(2 * ph)) * 2.5 : 0;
  const b = Math.sin(t * 2 + seed) * 3 + bobY;
  const head = -330 + b, r = 78;
  const kk = ease.inOut(clamp01(since / 0.22));
  const arm = (side: 1 | -1) => {
    const A = armPts(pose, side, b, head, sw), B = armPts(prevPose, side, b, head, sw);
    const e: P2 = [lerp(B.e[0], A.e[0], kk), lerp(B.e[1], A.e[1], kk)], hnd: P2 = [lerp(B.h[0], A.h[0], kk), lerp(B.h[1], A.h[1], kk)];
    const d = `M${side * 70} ${-210 + b} L${e[0]} ${e[1]} L${hnd[0]} ${hnd[1]}`;
    return {
      hand: hnd,
      el: (
        <g key={side}>
          <path d={d} fill="none" stroke={OUT} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" />
          <path d={d} fill="none" stroke={side === 1 ? body : dark(body, 0.12)} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={hnd[0]} cy={hnd[1]} r={20} fill={SKIN} stroke={rim} strokeWidth={5} />
        </g>
      ),
    };
  };
  const front = arm(1), back = arm(-1);
  const held = phoneHand ? (
    <g transform={`translate(${front.hand[0]} ${front.hand[1] - 18})`}><Phone g={g} /></g>
  ) : prop && prop !== 'none' ? (
    <g transform={`translate(${front.hand[0]} ${front.hand[1]})`}><StoryPropIcon prop={prop} id={`${id}-prop`} /></g>
  ) : null;

  // legs
  const seat = sit === true ? 'chair' : sit || 'none';
  const legs = sit ? (
    <g>
      {seat === 'chair' && (
        <g>
          <rect x={-96} y={-300} width={26} height={300} rx={10} fill="#6A4A3A" stroke={OUT} strokeWidth={7} />
          <rect x={-100} y={-104} width={220} height={26} rx={10} fill="#8A5E44" stroke={OUT} strokeWidth={7} />
          <rect x={92} y={-84} width={22} height={84} rx={8} fill="#6A4A3A" stroke={OUT} strokeWidth={6} />
        </g>
      )}
      {seat === 'sofa' && (
        <g>
          <rect x={-170} y={-280} width={130} height={210} rx={34} fill="#7A3A5A" stroke={OUT} strokeWidth={8} />
          <rect x={-170} y={-112} width={340} height={70} rx={24} fill="#9A4A70" stroke={OUT} strokeWidth={8} />
          <rect x={-150} y={-50} width={300} height={50} rx={12} fill="#6A2A4A" stroke={OUT} strokeWidth={7} />
        </g>
      )}
      {[-1, 1].map((sd) => {
        const ox = sd === 1 ? 14 : -10, sy0 = seat === 'sofa' ? -104 : -98;
        const d = `M${ox - 20} ${sy0} L${ox + 104} ${sy0} L${ox + 112} -16`;
        return (
          <g key={sd} opacity={sd === -1 ? 0.92 : 1}>
            <path d={d} fill="none" stroke={OUT} strokeWidth={42} strokeLinecap="round" strokeLinejoin="round" />
            <path d={d} fill="none" stroke={sd === -1 ? dark(LEG, 0.2) : LEG} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
            <rect x={ox + 100} y={-20} width={50} height={24} rx={12} fill="#FFFFFF" stroke={OUT} strokeWidth={5} />
          </g>
        );
      })}
    </g>
  ) : (
    <g>
      {[-1, 1].map((sd) => {
        const lx = sd === 1 ? 10 : -40, a = (sd === 1 ? 22 : -22) * sw;
        return (
          <g key={sd} transform={`rotate(${a} ${sd * 25} -105)`}>
            <rect x={lx} y={-110} width={30} height={100} rx={12} fill={LEG} />
            <rect x={sd === 1 ? 4 : -52} y={-18} width={48} height={24} rx={12} fill="#FFFFFF" stroke={OUT} strokeWidth={5} />
          </g>
        );
      })}
    </g>
  );

  const Y = (v: number) => v + b;
  const T0 = `M-78 ${Y(-90)} Q-90 ${Y(-250)} -40 ${Y(-250)} H40 Q90 ${Y(-250)} 78 ${Y(-90)} Q0 ${Y(-70)} -78 ${Y(-90)} Z`;
  const torso = (
    <g>
      <path d={T0} fill={body} stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
      <rect x={-34} y={Y(-235)} width={16} height={60} rx={8} fill="#FFFFFF" opacity={0.18} />
      <path d={`M-30 ${Y(-252)} Q0 ${Y(-228)} 30 ${Y(-252)}`} fill="none" stroke={OUT} strokeWidth={6} />
      <path d={`M-14 ${Y(-238)} L-18 ${Y(-180)} M14 ${Y(-238)} L18 ${Y(-176)}`} stroke="#F4F1EA" strokeWidth={6} strokeLinecap="round" />
      <circle cx={-18} cy={Y(-176)} r={6} fill="#F4F1EA" /><circle cx={18} cy={Y(-172)} r={6} fill="#F4F1EA" />
      <path d={`M-48 ${Y(-150)} H48 L60 ${Y(-102)} Q0 ${Y(-92)} -60 ${Y(-102)} Z`} fill={dark(body, 0.18)} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M-62 ${Y(-246)} Q-96 ${Y(-262)} -84 ${Y(-214)}`} fill={light(body, 0.1)} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    </g>
  );

  // head (glance turns it toward the back; chew bobs the jaw)
  const gl = clamp01(glance);
  const cw = chew * (0.5 + 0.5 * Math.sin(t * 13));
  const H = (k: number) => head - r * k;
  const headEl = (
    <g transform={`rotate(${-14 * gl} 0 ${Y(-252)}) translate(${-16 * gl} ${2 * gl})`}>
      <circle cx={0} cy={head} r={r + 10} fill={rim} opacity={0.45} filter={`url(#${g}bl)`} />
      <g transform={`translate(0 ${head + r}) scale(${1 + 0.03 * cw} ${1 - 0.045 * cw}) translate(0 ${-(head + r)})`}>
        <circle cx={0} cy={head} r={r} fill={SKIN} stroke={rim} strokeWidth={8} {...lb('head', id)} />
        {chew > 0 && <path d={`M${18 + 30 * (1 - gl)} ${head + r * 0.55 + 6 * cw} q14 6 26 -2`} fill="none" stroke={rim} strokeWidth={5} strokeLinecap="round" opacity={0.7} />}
      </g>
      <path d={`M${-r * 1.04} ${H(0.3)} Q${-r * 1.06} ${H(1.12)} 0 ${H(1.1)} Q${r * 1.06} ${H(1.12)} ${r * 1.04} ${H(0.3)} Q${r * 0.7} ${H(0.8)} ${r * 0.1} ${H(0.7)} Q${-r * 0.6} ${H(0.72)} ${-r * 1.04} ${H(0.3)} Z`} fill={HAIR} {...o8} />
      {gl > 0.02 && gl < 0.98 && [0, 1].map((i) => (
        <path key={i} d={`M${-r - 20 - i * 16} ${head - 30 + i * 6} Q${-r - 34 - i * 16} ${head + 4} ${-r - 20 - i * 16} ${head + 34 - i * 6}`} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={Math.sin(Math.PI * gl) * 0.7} />
      ))}
    </g>
  );

  const late = LATE.includes(pose);
  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      {defs}
      <ellipse cx={sit ? 30 : 0} cy={4} rx={sit ? 140 : 95} ry={14} fill="#000" opacity={0.25} />
      {legs}
      {back.el}
      {torso}
      {!late && front.el}
      {!late && held}
      {headEl}
      {late && front.el}
      {late && held}
    </g>
  );
};

// ─────────────────────────────── HeadPortal — the dive INTO your head
export type PortalArgs = {at: number; dur?: number; x: number; y: number; r: number; reverse?: boolean};
/** the portal's state at t: k 0 (outside) → 1 (inside), the window's centre + radius, the outside camera zoom */
export const portalState = (t: number, A: PortalArgs) => {
  const dur = A.dur ?? 0.9, u = clamp01((t - A.at) / dur);
  const k = ease.inOut(A.reverse ? 1 - u : u);
  const Zend = 1250 / Math.max(8, A.r);
  const Z = Math.exp(k * Math.log(Zend));
  const cx = lerp(A.x, 960, k), cy = lerp(A.y, 540, k);
  return {k, u, Z, cx, cy, R: A.r * Z};
};
/** the OUTSIDE scene's camera during the dive: <g transform={portalT(t, args)}>…the room with YouPerson…</g> */
export const portalT = (t: number, A: PortalArgs) => {
  const {Z, cx, cy} = portalState(t, A);
  return `translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${Z.toFixed(4)}) translate(${-A.x} ${-A.y})`;
};

/**
 * HeadPortal — the signature transition. Draw it ON TOP of the outside scene (which you wrap in portalT): before `at` the
 * head's rim starts to glow (0.4 s), then the head circle becomes a round window that grows (eased, exponential zoom) to
 * fill the screen, revealing `children` (the MindWorld, a full 1920×1080 scene) settling inside it. `reverse`: the mind
 * shrinks back into the head (draw the outside scene under it). After the dive (forward) the children are shown full frame.
 * Props: t · id · at · dur (0.9) · x · y · r (the head's centre + radius in screen coordinates at t < at) · reverse? ·
 *   rim ('#FFC928') · children. Sounds: whoosh (the push) + thump (the deep "whum" as the window fills).
 */
export const HeadPortal: React.FC<PortalArgs & {t: number; id: string; rim?: string; children?: React.ReactNode}> = (A) => {
  const {t, id, at, dur = 0.9, x, y, r, reverse, rim = '#FFC928', children} = A;
  const g = uid('wbportal', id);
  const st = portalState(t, A);
  cueSfx('whoosh', `wbportal-${id}-${at}`, t >= at && t < at + 0.3, x, {at, hit: dur * 0.4});
  cueSfx('thump', `wbportal2-${id}-${at}`, t >= at + dur * 0.8 && t < at + dur * 0.8 + 0.25, 960, {at: at + dur * 0.8, hit: 0.05});
  const pre = reverse ? 0 : clamp01((t - (at - 0.4)) / 0.4);
  const post = reverse ? 1 - clamp01((t - at - dur) / 0.35) : 0;
  const rimO = st.k < 1 ? Math.max(pre, post, st.k > 0 ? 1 - st.k : 0) : 0;
  if (st.k <= 0) {
    if (rimO <= 0) return null;
    return (
      <g>
        <defs><filter id={`${g}bl`} x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation={r * 0.18} /></filter></defs>
        <circle cx={x} cy={y} r={r * (1 + 0.08 * rimO)} fill="none" stroke={rim} strokeWidth={r * 0.22} opacity={0.6 * rimO} filter={`url(#${g}bl)`} />
        <circle cx={x} cy={y} r={r} fill="none" stroke={mixH(rim, '#FFFFFF', 0.5)} strokeWidth={Math.max(4, r * 0.08)} opacity={rimO} />
      </g>
    );
  }
  const inner = (
    <g transform={`translate(${st.cx} ${st.cy}) scale(${lerp(0.55, 1, st.k)}) translate(-960 -540)`} opacity={clamp01(st.k * 4)}>
      {children}
    </g>
  );
  if (st.k >= 1) return <g>{children}</g>;
  return (
    <g>
      <defs>
        <clipPath id={`${g}c`}><circle cx={st.cx} cy={st.cy} r={st.R} /></clipPath>
        <filter id={`${g}bl`} x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation={Math.min(60, st.R * 0.12)} /></filter>
      </defs>
      <g clipPath={`url(#${g}c)`}>
        <rect x={-50} y={-50} width={2020} height={1180} fill="#0A0420" />
        {inner}
      </g>
      <circle cx={st.cx} cy={st.cy} r={st.R} fill="none" stroke={rim} strokeWidth={Math.min(120, st.R * 0.16)} opacity={0.55 * rimO} filter={`url(#${g}bl)`} />
      <circle cx={st.cx} cy={st.cy} r={st.R} fill="none" stroke={mixH(rim, '#FFFFFF', 0.5)} strokeWidth={Math.min(14, Math.max(4, st.R * 0.05))} opacity={rimO} />
    </g>
  );
};
