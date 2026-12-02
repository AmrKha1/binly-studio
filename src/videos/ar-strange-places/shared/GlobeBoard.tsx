/**
 * GlobeBoard — THE SPINE of ar-strange-places (the video's game board, like the reference's podium board but a GLOBE).
 * A night Earth floating in a glowing gold cup on the home stage, a dashed gold orbit ring around it, drifting clouds
 * locked to the ground, a light sweep. It TURNS to each new station (eased, ≥ 0.9 s, never a snap; between turns a
 * slow idle spin), the gold ROUTE (dotted, lifted great-circle arc with a glowing head) draws from the previous pin, a
 * gold MAP PIN drops in (pressIn) on the exact spot of the sphere with a ring pulse, an ICON DISC (dark disc, gold rim,
 * the place's art) pops above it on a stalk with the NAME pill under it, and the cracked RULE chip (RuleTablet mini)
 * clicks on beside the disc. Old stations shrink to small medallions; pins on the far side fade (back-face), near the
 * limb they shrink. A black «؟» MYSTERY pin with a violet glow waits in the ocean (hidden on the far side until the
 * globe turns to it). RECAP: one slow full turn with every pin lit and the whole route. PULL-UP: the camera rises —
 * use `globeCamT` + `globeFloorO` + <StarRush> (or simply <GlobeScene>, which wires all of it).
 * Orthographic projection = kit/depth globeProject (the continents of kit/depth <Globe> stay locked to the pins).
 * Origin: built for ar-strange-places (2026-12-01). Screen coordinates (inside NightScreen; nothing is mirrored).
 *
 * Props (GlobeBoardProps): t · id · x (960) · y (500) · r (330) · at? (the globe pops in) ·
 *   stations: GlobeStation[] {id, lon, lat, name (Arabic), at (pin drop), icon?: {src, ar} | {draw(s)}, rule?: {at, text?},
 *     routeFrom?: station id (route draws over 0.8 s ending at `at`), glow? (pin/disc colour, gold)} ·
 *   focus: GlobeFocus[] {at (the turn STARTS), id? | lon/lat?, zoom? (1.12), dur? (auto 0.9–2.4 s), lift? (14°: the
 *     view centre sits this far north of the point so the disc has room above it)} ·
 *   mystery?: {lon, lat, at, revealAt?} · recapAt? · recapDur? (8 s) · pullUp?: {at, dur} · idle? (2 °/s) ·
 *   tilt? (15°: view latitude with no focus) · startLon? (view longitude at t = 0; default: first focus − 40°) ·
 *   labels? ('focus' = only the current station shows its name pill · 'all' · 'none') · camStart? (pushT start, 0).
 * Helpers: globeRot(t, P) → [lon0, lat0] · globeCamT(t, P) (camera transform: slow push + travel/zoom to the focused
 *   pin, recap pull-back, pull-up) · globeFloorO(t, P) (fade the floor + cup during the pull-up) · globePinXY(t, P, id).
 * Sounds: whoosh (route) · thump (pin drop) · pop (disc) + NPill pop (name) · thump (rule chip) · riser + boom (mystery
 *   pin, only if it lands on the visible side) · boom + shimmer (mystery reveal) · whoosh (recap turn, pull-up).
 */
import React from 'react';
import {staticFile} from 'remotion';
import {clamp01, ease, lerp, popRef, rand} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {GridFloor, NPill, NightSky, RevealRing, Sparkle, nightFont, textWidth} from '../../../kit/night';
import {SpaceWorld} from '../../../kit/night-space';
import {Globe} from '../../../kit/depth';
import {moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {RuleTablet} from './RuleTablet';
import {OUT, mixH} from './util';

export type GlobeIcon = {src: string; ar?: number} | {draw: (s: number) => React.ReactNode};
export type GlobeStation = {id: string; lon: number; lat: number; name: string; at: number; icon?: GlobeIcon; rule?: {at: number; text?: string}; routeFrom?: string; glow?: string};
export type GlobeFocus = {at: number; id?: string; lon?: number; lat?: number; zoom?: number; dur?: number; lift?: number};
export type GlobeBoardProps = {
  t: number; id: string; x?: number; y?: number; r?: number; at?: number;
  stations: GlobeStation[]; focus?: GlobeFocus[];
  mystery?: {lon: number; lat: number; at: number; revealAt?: number};
  recapAt?: number; recapDur?: number; pullUp?: {at: number; dur: number};
  idle?: number; tilt?: number; startLon?: number; labels?: 'focus' | 'all' | 'none'; camStart?: number;
};

const RAD = Math.PI / 180;
const GOLD = '#FCC018';
const VIOLET = '#9B5CFF';
const wrap = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180;
const clampN = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** 3D view of a lon/lat point on a globe turned to (lon0, lat0): X right, Y up (unit sphere), Z toward the camera */
const view3 = (lon0: number, lat0: number, lon: number, lat: number) => {
  const l = (lon - lon0) * RAD, p = lat * RAD, p0 = lat0 * RAD;
  const cp = Math.cos(p), sp = Math.sin(p), cp0 = Math.cos(p0), sp0 = Math.sin(p0);
  return {X: cp * Math.sin(l), Y: cp0 * sp - sp0 * cp * Math.cos(l), Z: sp0 * sp + cp0 * cp * Math.cos(l)};
};

type FocusT = {at: number; lon: number; lat: number; zoom: number; dur: number; pt: [number, number]};
/** resolve the focus list into turn targets (sorted) */
const focusList = (P: GlobeBoardProps): FocusT[] => {
  const byId = new Map(P.stations.map((s) => [s.id, s]));
  return (P.focus ?? [])
    .map((f) => {
      const st = f.id ? byId.get(f.id) : undefined;
      const lon = st ? st.lon : f.lon ?? 0, lat = st ? st.lat : f.lat ?? 0;
      return {at: f.at, lon, lat: clampN(lat + (f.lift ?? 14), -45, 55), zoom: f.zoom ?? 1.22, dur: f.dur ?? 0, pt: [lon, lat] as [number, number]};
    })
    .sort((a, b) => a.at - b.at);
};

type Seg = (tt: number) => [number, number];
/** the globe's rotation [lon0, lat0] at t (the point facing the camera) */
export const globeRot = (t: number, P: GlobeBoardProps): [number, number] => {
  const idle = P.idle ?? 2, tilt = P.tilt ?? 15;
  const F = focusList(P);
  const start = P.startLon ?? (F.length ? F[0].lon + 40 : 30);
  type Ev = {at: number; f?: FocusT; recap?: number};
  const evs: Ev[] = [...F.map((f) => ({at: f.at, f})), ...(P.recapAt !== undefined ? [{at: P.recapAt, recap: P.recapDur ?? 8}] : [])].sort((a, b) => a.at - b.at);
  let seg: Seg = (tt) => [start - idle * tt, tilt];
  for (const ev of evs) {
    const prev = seg;
    const [a, b] = prev(ev.at);
    if (ev.f) {
      const f = ev.f, dl = wrap(f.lon - a);
      const dur = f.dur || clampN(0.9 + Math.abs(dl) / 140 + Math.abs(f.lat - b) / 160, 0.9, 2.4);
      seg = (tt) => {
        if (tt < f.at) return prev(tt);
        if (tt < f.at + dur) { const k = ease.inOut((tt - f.at) / dur); return [a + dl * k, lerp(b, f.lat, k)]; }
        return [a + dl - idle * (tt - f.at - dur), f.lat];
      };
    } else {
      const D = ev.recap as number, at0 = ev.at;
      seg = (tt) => {
        if (tt < at0) return prev(tt);
        const u = (tt - at0) / D;
        if (u < 1) return [a - 360 * ease.inOutSine(u), lerp(b, tilt, ease.inOut(clamp01(u * 3)))];
        return [a - 360 - idle * (tt - at0 - D), tilt];
      };
    }
  }
  return seg(t);
};

/** screen position of a station's pin tip (without the camera), or null if it is on the far side */
export const globePinXY = (t: number, P: GlobeBoardProps, sid: string): [number, number] | null => {
  const st = P.stations.find((s) => s.id === sid);
  if (!st) return null;
  const [l0, b0] = globeRot(t, P);
  const v = view3(l0, b0, st.lon, st.lat);
  if (v.Z < 0) return null;
  const x = P.x ?? 960, y = P.y ?? 500, r = P.r ?? 330;
  return [x + r * v.X, y - r * v.Y];
};

type Cam = [number, number, number]; // fx, fy (world point at the screen centre), zoom
/** the board camera: slow push, an eased travel + zoom toward the focused pin, recap pull-back, the pull-up */
export const globeCamT = (t: number, P: GlobeBoardProps) => {
  const x = P.x ?? 960, y = P.y ?? 500, r = P.r ?? 330;
  const F = focusList(P);
  type Ev = {at: number; dur: number; to: Cam};
  const evs: Ev[] = F.map((f) => {
    const dl = f.lat - f.pt[1]; // the pin sits this many degrees below the view centre
    const pinY = y + r * Math.sin(dl * RAD);
    const dur = f.dur || 1.4;
    return {at: f.at, dur, to: [x, lerp(540, pinY - 130, 0.85), f.zoom] as Cam};
  });
  if (P.recapAt !== undefined) evs.push({at: P.recapAt, dur: 1.2, to: [x, 540, 0.94]});
  evs.sort((a, b) => a.at - b.at);
  let seg = (_tt: number): Cam => [x, 540, 1];
  for (const ev of evs) {
    const prev = seg, a = prev(ev.at);
    seg = (tt) => {
      if (tt < ev.at) return prev(tt);
      const k = ease.inOut(clamp01((tt - ev.at) / ev.dur));
      return [lerp(a[0], ev.to[0], k), lerp(a[1], ev.to[1], k), lerp(a[2], ev.to[2], k)];
    };
  }
  let [fx, fy, z] = seg(t);
  z *= 1 + 0.0035 * Math.max(0, Math.min(t, P.pullUp?.at ?? 1e9) - (P.camStart ?? 0));
  if (P.pullUp && t >= P.pullUp.at) {
    const d = P.pullUp.dur;
    const k = ease.inOut(clamp01((t - P.pullUp.at) / d));
    z = lerp(z, 0.3, k);
    fx = lerp(fx, x, k);
    fy = lerp(fy, y - 760, k);
  }
  return `translate(960 540) scale(${z.toFixed(4)}) translate(${(-fx).toFixed(1)} ${(-fy).toFixed(1)})`;
};

/** floor / cup opacity: 1, fading out during the pull-up (we leave the stage) */
export const globeFloorO = (t: number, P: GlobeBoardProps) => (P.pullUp ? 1 - clamp01((t - P.pullUp.at) / (P.pullUp.dur * 0.45)) : 1);

/** stars rushing toward the globe while the camera rises (pull-up). Draw OUTSIDE the camera transform. */
export const StarRush: React.FC<{t: number; at: number; dur: number; x?: number; y?: number; n?: number; id?: string}> = ({t, at, dur, x = 960, y = 700, n = 70}) => {
  if (t < at || t > at + dur + 0.6) return null;
  cueSfx('whoosh', `starrush-${at}`, t < at + 0.3, x, {at, hit: dur * 0.4});
  const env = Math.sin(Math.PI * clamp01((t - at) / (dur + 0.6)));
  return (
    <g opacity={env}>
      {Array.from({length: n}, (_, i) => {
        const ang = rand(i * 7 + 3) * Math.PI * 2;
        const ph = (rand(i * 13 + 1) + (t - at) * (0.9 + rand(i) * 0.8)) % 1; // 0 = far out, 1 = at the centre
        const d0 = lerp(1300, 120, ease.in(ph)), d1 = d0 + 40 + 220 * (1 - ph);
        return (
          <line key={i} x1={x + Math.cos(ang) * d0} y1={y + Math.sin(ang) * d0} x2={x + Math.cos(ang) * d1} y2={y + Math.sin(ang) * d1}
            stroke={i % 6 === 0 ? '#FFE07A' : '#DCE6FF'} strokeWidth={2 + rand(i * 5) * 3} strokeLinecap="round" opacity={0.25 + 0.6 * Math.sin(Math.PI * ph)} />
        );
      })}
    </g>
  );
};

/** the gold map pin (tip at 0,0), height ≈ 66 */
const MapPin: React.FC<{color?: string; dark?: boolean; g: string}> = ({color = GOLD, dark, g}) => (
  <g>
    <path d="M0 0 C-6 -18 -26 -30 -26 -48 A26 26 0 1 1 26 -48 C26 -30 6 -18 0 0 Z" fill={dark ? '#120C22' : `url(#${g}pin)`} stroke={OUT} strokeWidth={5.5} strokeLinejoin="round" />
    {!dark && <circle cx={0} cy={-48} r={10} fill="#FFF4C8" stroke={OUT} strokeWidth={4} />}
    {!dark && <path d="M-16 -58 A18 18 0 0 1 -4 -68" fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={0.7} />}
    {dark && <path d="M-16 -58 A18 18 0 0 1 -4 -68" fill="none" stroke={mixH(color, '#FFFFFF', 0.3)} strokeWidth={4} strokeLinecap="round" opacity={0.8} />}
  </g>
);

/** the round icon medallion (centre 0,0, radius R) */
const IconDisc: React.FC<{icon?: GlobeIcon; R: number; g: string; ck: string; glow: string; t: number}> = ({icon, R, g, ck, glow, t}) => {
  const sweep = ((t * 0.28) % 1.4) - 0.2;
  return (
    <g>
      <circle r={R * 1.25} fill={glow} opacity={0.4} filter={`url(#${g}gb)`} />
      <circle r={R + 7} fill={mixH(glow, '#7A4A00', 0.35)} stroke={OUT} strokeWidth={6} />
      <circle r={R} fill="#160E36" />
      <clipPath id={ck}><circle r={R} /></clipPath>
      <g clipPath={`url(#${ck})`}>
        {icon && 'draw' in icon ? <g transform={`scale(${R / 75})`}>{icon.draw(150)}</g> : null}
        {icon && 'src' in icon ? (() => {
          const ar = icon.ar ?? 1, hh = R * 2.15 / Math.max(1, ar), ww = hh * ar;
          return <image href={staticFile(icon.src)} x={-ww / 2} y={-hh / 2} width={ww} height={hh} preserveAspectRatio="xMidYMid meet" />;
        })() : null}
        <rect x={-R} y={-R} width={2 * R} height={2 * R} fill={`url(#${g}sw)`} opacity={0.5} transform={`translate(${lerp(-2.4 * R, 2.4 * R, sweep)} 0) skewX(-20)`} />
        <circle r={R} fill="none" stroke="#000000" strokeWidth={R * 0.25} opacity={0.18} />
      </g>
      <circle r={R} fill="none" stroke={mixH(glow, '#FFFFFF', 0.45)} strokeWidth={4} />
      <circle r={R + 7} fill="none" stroke={OUT} strokeWidth={5} />
      <path d={`M${-R * 0.72} ${-R * 0.55} A${R * 0.95} ${R * 0.95} 0 0 1 ${-R * 0.1} ${-R * 0.92}`} fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.55} />
    </g>
  );
};

export const GlobeBoard: React.FC<GlobeBoardProps> = (P) => {
  const {t, id, x = 960, y = 500, r = 330, at, stations, mystery, recapAt, recapDur = 8, pullUp, labels = 'focus'} = P;
  if (at !== undefined && t < at) return null;
  const g = uid('gb', id);
  const q = at !== undefined ? popRef(clamp01((t - at) / 0.35)) : {s: 1, o: 1};
  if (at !== undefined) cueSfx('sparkle', `gb-in-${id}-${at}`, t < at + 0.3, x, {at, hit: 0.125});
  const [lon0, lat0] = globeRot(t, P);
  const fo = globeFloorO(t, P);
  const inRecap = recapAt !== undefined && t >= recapAt && t < recapAt + recapDur + 0.5;
  if (recapAt !== undefined) cueSfx('whoosh', `gb-recap-${id}`, t >= recapAt && t < recapAt + 0.3, x, {at: recapAt, hit: 0.5, gain: 0.7});
  const P2 = (lon: number, lat: number, k = 1) => {
    const v = view3(lon0, lat0, lon, lat);
    return {x: x + r * k * v.X, y: y - r * k * v.Y, z: v.Z, vis: v.Z > 0 || (k > 1 && Math.hypot(v.X, v.Y) * k > 1.0)};
  };

  // ---- the orbit ring (behind half / front half), ry small, slight tilt, dashes flowing
  const ringRx = r * 1.26, ringRy = r * 0.2, ringRot = -12;
  const ringHalf = (front: boolean) => `M${-ringRx} 0 A${ringRx} ${ringRy} 0 0 ${front ? 0 : 1} ${ringRx} 0`;
  const ringPart = (front: boolean) => (
    <g transform={`translate(${x} ${y + r * 0.08}) rotate(${ringRot})`} opacity={0.9}>
      <path d={ringHalf(front)} fill="none" stroke={GOLD} strokeWidth={10} opacity={0.25} filter={`url(#${g}rb)`} />
      <path d={ringHalf(front)} fill="none" stroke={OUT} strokeWidth={7} strokeDasharray="30 20" strokeDashoffset={-t * 36} strokeLinecap="round" />
      <path d={ringHalf(front)} fill="none" stroke={front ? '#FFD75A' : '#B88A1A'} strokeWidth={3.5} strokeDasharray="30 20" strokeDashoffset={-t * 36} strokeLinecap="round" />
      {(() => {
        // a little spark travelling the ring
        const a = ((t * 0.35) % 1) * Math.PI * 2;
        const sx = Math.cos(a) * ringRx, sy = Math.sin(a) * ringRy;
        if ((sy > 0) !== front) return null;
        return <Sparkle x={sx} y={sy} r={14} o={0.95} color="#FFF4C8" />;
      })()}
    </g>
  );

  // ---- clouds locked to the ground (drifting slowly)
  const clouds = Array.from({length: 26}, (_, i) => {
    const lon = rand(i * 3 + 11) * 360 - 180 + t * 1.2, lat = (rand(i * 5 + 7) - 0.5) * 130;
    const v = view3(lon0, lat0, lon, lat);
    if (v.Z < 0.08) return null;
    const v2 = view3(lon0, lat0, lon + 2, lat);
    const ang = Math.atan2(-(v2.Y - v.Y), v2.X - v.X) / RAD;
    const len = r * (0.1 + rand(i * 7) * 0.14), k = 0.35 + 0.65 * v.Z;
    return (
      <g key={i} transform={`translate(${(x + r * v.X).toFixed(1)} ${(y - r * v.Y).toFixed(1)}) rotate(${ang.toFixed(1)})`} opacity={(0.45 + rand(i * 11) * 0.35) * clamp01(v.Z * 4)}>
        <ellipse rx={len} ry={r * 0.026 * (0.5 + 0.5 * v.Z)} fill="#FFFFFF" />
        <ellipse cx={len * 0.3} cy={-r * 0.024 * k} rx={len * 0.5} ry={r * 0.02 * (0.5 + 0.5 * v.Z)} fill="#FFFFFF" />
      </g>
    );
  });

  // ---- routes (dotted, lifted great-circle arcs) — station order by `at`
  const sorted = [...stations].sort((a, b) => a.at - b.at);
  const byId = new Map(stations.map((s) => [s.id, s]));
  const routes = sorted.map((st) => {
    if (!st.routeFrom) return null;
    const from = byId.get(st.routeFrom);
    if (!from) return null;
    const a0 = st.at - 0.9;
    if (t < a0 && !inRecap) return null;
    const p = inRecap ? 1 : ease.inOut(clamp01((t - a0) / 0.8));
    if (p <= 0) return null;
    cueSfx('whoosh', `gb-route-${id}-${st.id}`, t >= a0 && t < a0 + 0.3, x, {at: a0, hit: 0.4, gain: 0.6});
    // slerp between unit vectors
    const u3 = (lon: number, lat: number) => [Math.cos(lat * RAD) * Math.cos(lon * RAD), Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD)];
    const A = u3(from.lon, from.lat), B = u3(st.lon, st.lat);
    const om = Math.acos(clampN(A[0] * B[0] + A[1] * B[1] + A[2] * B[2], -1, 1));
    const n = 56, pts: {x: number; y: number; vis: boolean}[] = [];
    for (let i = 0; i <= n; i++) {
      const u = (i / n) * p;
      const s0 = Math.sin((1 - u) * om) / Math.sin(om || 1e-6), s1 = Math.sin(u * om) / Math.sin(om || 1e-6);
      const v = [A[0] * s0 + B[0] * s1, A[1] * s0 + B[1] * s1, A[2] * s0 + B[2] * s1];
      const lat = Math.asin(clampN(v[2], -1, 1)) / RAD, lon = Math.atan2(v[1], v[0]) / RAD;
      const lift = 1 + 0.13 * Math.sin(Math.PI * u) * Math.min(1, om / (35 * RAD) + 0.3);
      pts.push(P2(lon, lat, lift));
    }
    const runs: string[] = [];
    let cur = '';
    pts.forEach((q2) => {
      if (q2.vis) cur += (cur ? ' L' : 'M') + `${q2.x.toFixed(1)} ${q2.y.toFixed(1)}`;
      else if (cur) { runs.push(cur); cur = ''; }
    });
    if (cur) runs.push(cur);
    const head = pts[pts.length - 1];
    return (
      <g key={'r' + st.id}>
        {runs.map((d, i) => (
          <g key={i}>
            <path d={d} fill="none" stroke={GOLD} strokeWidth={14} opacity={0.3} filter={`url(#${g}rb)`} />
            <path d={d} fill="none" stroke={OUT} strokeWidth={11} strokeDasharray="0.1 19" strokeLinecap="round" />
            <path d={d} fill="none" stroke="#FFD75A" strokeWidth={6.5} strokeDasharray="0.1 19" strokeLinecap="round" />
          </g>
        ))}
        {p < 1 && head.vis && (
          <g>
            <circle cx={head.x} cy={head.y} r={22} fill={GOLD} opacity={0.55} filter={`url(#${g}rb)`} />
            <circle cx={head.x} cy={head.y} r={9} fill="#FFF8DC" stroke={OUT} strokeWidth={3} />
          </g>
        )}
      </g>
    );
  });

  // ---- which station is "current" (big medallion + name)
  const current = (() => {
    if (inRecap) return undefined;
    let c: GlobeStation | undefined;
    for (const st of sorted) if (t >= st.at) c = st;
    if (!c) return undefined;
    const next = sorted.find((s) => s.at > c!.at);
    if (next && t >= next.at - 1.3) return undefined;
    return c.id;
  })();

  // ---- geometry of a station's pin + medallion (shared by the keep-out box and the drawing)
  const geo = (st: GlobeStation) => {
    const p = P2(st.lon, st.lat);
    const kz = lerp(0.55, 1, clamp01(p.z / 0.45));
    const e = t - st.at;
    const nextAt = sorted.find((s) => s.at > st.at)?.at;
    const bigK = inRecap ? 0 : st.id === current ? 1 : nextAt !== undefined && t >= nextAt - 1.3 ? 1 - ease.inOut(clamp01((t - (nextAt - 1.3)) / 0.5)) : 1;
    const R = lerp(inRecap ? 34 : 30, 76, bigK) * kz;
    const pinH = 66 * kz, stalk = 104 * kz;
    const drop = clamp01(e / 0.165);
    const ps = 1 + 0.64 * Math.pow(1 - drop, 3.7);
    const pDy = -60 * Math.pow(1 - drop, 2);
    const dyc = lerp(p.y + pDy - 48 * kz * ps, p.y - pinH - stalk - R, bigK);
    return {p, kz, e, bigK, R, pinH, stalk, drop, ps, pDy, dx: p.x, dyc};
  };
  // ---- keep-out: while the CURRENT station shows its disc + name pill, older medallions/pins under them fade to ≈ 20 %
  const keep = (() => {
    if (!current) return null;
    const st = byId.get(current)!;
    const G = geo(st);
    const showPill = labels === 'all' || labels === 'focus';
    const k = Math.min(ease.inOut(clamp01((G.e - 0.22) / 0.3)), G.bigK) * clamp01((G.p.z - 0.02) / 0.18);
    if (k <= 0) return null;
    const pw = textWidth(st.name, 50) + 70;
    const boxes: [number, number, number, number][] = [[G.dx - G.R - 8, G.dyc - G.R - 8, G.dx + G.R + 8, G.dyc + G.R + 8]];
    if (showPill) boxes.push([G.dx - pw / 2, G.dyc + G.R + 30 - 40, G.dx + pw / 2, G.dyc + G.R + 30 + 40]);
    return {id: st.id, k, boxes};
  })();
  const keepFade = (st: GlobeStation, G: ReturnType<typeof geo>) => {
    if (!keep || st.id === keep.id) return 1;
    // the older pin + its small medallion as one box
    const bx0 = G.dx - G.R - 6, bx1 = G.dx + G.R + 6, by0 = Math.min(G.dyc - G.R, G.p.y - G.pinH) - 6, by1 = G.p.y + 8;
    let depth = 0;
    for (const [x0, y0, x1, y1] of keep.boxes) {
      const ox = Math.min(bx1, x1) - Math.max(bx0, x0), oy = Math.min(by1, y1) - Math.max(by0, y0);
      depth = Math.max(depth, Math.min(ox, oy));
    }
    return 1 - 0.8 * keep.k * ease.inOut(clamp01((depth + 24) / 24)); // soft with distance → no jump while the globe turns
  };

  // ---- pins (back to front)
  const pinEls = sorted
    .filter((st) => t >= st.at)
    .map((st) => ({st, p: P2(st.lon, st.lat)}))
    .filter((o) => o.p.z > -0.02)
    .sort((a, b) => (a.st.id === current ? 9 : a.p.z) - (b.st.id === current ? 9 : b.p.z))
    .map(({st, p}) => {
      const glow = st.glow ?? GOLD;
      const G = geo(st);
      const vis = clamp01((p.z - 0.02) / 0.18) * keepFade(st, G);
      const {kz, e, drop, ps, pDy} = G;
      cueSfx('thump', `gb-pin-${id}-${st.id}`, e >= 0 && e < 0.2 && vis > 0.3, p.x, {at: st.at, hit: 0.16});
      // big (current) vs small (older) medallion, eased between
      const {bigK, R, stalk} = G;
      const dp = popRef(clamp01((e - 0.22) / 0.3));
      if (e >= 0.22 && e < 0.5 && vis > 0.3) cueSfx('pop', `gb-disc-${id}-${st.id}`, true, p.x, {at: st.at + 0.22, hit: 0.125});
      const {pinH, dx, dyc} = G;
      const pulse = e < 0.7 ? e / 0.7 : -1;
      const showPill = labels === 'all' || (labels === 'focus' && st.id === current);
      const pillP = clamp01((e - 0.42) / 0.3);
      const lit = inRecap ? 0.5 + 0.5 * Math.sin((t - (recapAt ?? 0)) * 3 + st.lon * 0.1) : 0;
      return (
        <g key={st.id} opacity={vis}>
          {pulse >= 0 && (
            <ellipse cx={p.x} cy={p.y} rx={lerp(10, 90, ease.out(pulse)) * kz} ry={lerp(10, 90, ease.out(pulse)) * kz * Math.max(0.3, p.z)} fill="none" stroke={glow} strokeWidth={6 * (1 - pulse)} opacity={1 - pulse} />
          )}
          <ellipse cx={p.x} cy={p.y} rx={12 * kz} ry={5 * kz} fill="#000000" opacity={0.35} />
          {/* stalk */}
          {e > 0.15 && bigK > 0.02 && <line x1={dx} y1={p.y - pinH * 0.9} x2={dx} y2={p.y - pinH - stalk * bigK * ease.out(clamp01((e - 0.15) / 0.25))} stroke={OUT} strokeWidth={7 * kz} strokeLinecap="round" />}
          {e > 0.15 && bigK > 0.02 && <line x1={dx} y1={p.y - pinH * 0.9} x2={dx} y2={p.y - pinH - stalk * bigK * ease.out(clamp01((e - 0.15) / 0.25))} stroke={mixH(glow, '#FFFFFF', 0.25)} strokeWidth={3 * kz} strokeLinecap="round" />}
          {/* pin */}
          <g transform={`translate(${p.x.toFixed(1)} ${(p.y + pDy).toFixed(1)}) scale(${(kz * ps).toFixed(3)})`} opacity={clamp01(0.6 + drop * 1.6)}>
            <circle cy={-48} r={40} fill={glow} opacity={0.35 + 0.3 * lit} filter={`url(#${g}gb)`} />
            <MapPin g={g} color={glow} />
          </g>
          {/* icon medallion */}
          {e > 0.22 && (
            <g transform={`translate(${dx.toFixed(1)} ${dyc.toFixed(1)}) scale(${dp.s.toFixed(3)})`} opacity={dp.o} {...lb('object', `${id}-${st.id}`)}>
              <IconDisc icon={st.icon} R={R} g={g} ck={uid("gbdk", id, st.id)} glow={glow} t={t + st.lon * 0.05} />
              {lit > 0 && <circle r={R + 18} fill="none" stroke={glow} strokeWidth={4} opacity={lit * 0.8} />}
            </g>
          )}
          {/* the cracked rule chip */}
          {st.rule && t >= st.rule.at && bigK > 0.6 && (
            <RuleTablet t={t} id={`${id}-${st.id}-rule`} mini at={st.rule.at} x={dx + R + 34 * kz + 10} y={dyc + R * 0.35} w={78 * lerp(0.75, 1, bigK) * kz} h={88 * lerp(0.75, 1, bigK) * kz} seed={st.id.length + 3} glow={glow} />
          )}
          {/* the name */}
          {showPill && pillP > 0 && <NPill text={st.name} x={dx} y={dyc + R + 30} size={50} kind="gold" id={`${id}-${st.id}-name`} p={pillP} />}
        </g>
      );
    });

  // ---- the «؟» mystery pin
  let mys: React.ReactNode = null;
  if (mystery && t >= mystery.at) {
    const p = P2(mystery.lon, mystery.lat);
    const [ml0, mb0] = globeRot(mystery.at, P);
    const visAt = view3(ml0, mb0, mystery.lon, mystery.lat).Z > 0.15;
    if (visAt) {
      cueSfx('riser', `gb-mys-r-${id}`, t >= mystery.at - 0.05 && t < mystery.at + 0.2, p.x, {at: mystery.at - 0.6, hit: 0.6, gain: 0.7});
      cueSfx('boom', `gb-mys-b-${id}`, t >= mystery.at && t < mystery.at + 0.2, p.x, {at: mystery.at, hit: 0.1});
    }
    const e = t - mystery.at, drop = clamp01(e / 0.165);
    const ps = visAt ? 1 + 0.64 * Math.pow(1 - drop, 3.7) : 1;
    const rv = mystery.revealAt !== undefined && t >= mystery.revealAt ? ease.outBack(clamp01((t - mystery.revealAt) / 0.45)) : 0;
    const vis = clamp01((p.z - 0.02) / 0.18);
    const kz = lerp(0.55, 1, clamp01(p.z / 0.45));
    const sc = kz * ps * (1.35 + 0.3 * rv);
    const bobY = Math.sin(t * 2.2) * 6;
    if (vis > 0) {
      mys = (
        <g opacity={vis}>
          <ellipse cx={p.x} cy={p.y} rx={16 * kz} ry={6 * kz} fill="#000000" opacity={0.4} />
          <g transform={`translate(${p.x.toFixed(1)} ${(p.y + bobY * 0.4).toFixed(1)}) scale(${sc.toFixed(3)})`}>
            <circle cy={-48} r={48 + 6 * Math.sin(t * 2.4)} fill={VIOLET} opacity={0.5 + 0.25 * rv} filter={`url(#${g}gb)`} />
            <MapPin g={g} dark color={VIOLET} />
            <text x={0} y={-46} textAnchor="middle" dominantBaseline="central" fontFamily={nightFont()} fontWeight={800} fontSize={44} fill="#FFFFFF" stroke={OUT} strokeWidth={5} paintOrder="stroke">؟</text>
          </g>
          {mystery.revealAt !== undefined && <RevealRing t={t} at={mystery.revealAt} x={p.x} y={p.y - 60 * sc} r={170} color="#C9A2FF" />}
        </g>
      );
    }
  }

  const sweep = ((t * 0.22) % 1.5) - 0.25;
  return (
    <g transform={`translate(${x} ${y}) scale(${q.s.toFixed(4)}) translate(${-x} ${-y})`} opacity={q.o}>
      <defs>
        <filter id={g + 'gb'} x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation={14} /></filter>
        <filter id={g + 'rb'} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={6} /></filter>
        <filter id={g + 'ab'} x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation={r * 0.1} /></filter>
        <clipPath id={g + 'k'}><circle cx={x} cy={y} r={r} /></clipPath>
        <radialGradient id={g + 'sh'} cx="0.34" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.18" />
          <stop offset="0.45" stopColor="#000814" stopOpacity="0" />
          <stop offset="0.86" stopColor="#030A26" stopOpacity="0.55" />
          <stop offset="1" stopColor="#020616" stopOpacity="0.8" />
        </radialGradient>
        <radialGradient id={g + 'at'} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.8" stopColor="#7FD4FF" stopOpacity="0" />
          <stop offset="0.96" stopColor="#8FDCFF" stopOpacity="0.5" />
          <stop offset="1" stopColor="#CFF1FF" stopOpacity="0.85" />
        </radialGradient>
        <linearGradient id={g + 'sw'} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0.35" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="0.65" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={g + 'pin'} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFE58A" />
          <stop offset="0.55" stopColor={GOLD} />
          <stop offset="1" stopColor="#C98A00" />
        </linearGradient>
        <linearGradient id={g + 'cup'} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3A2A7A" />
          <stop offset="0.45" stopColor="#5A44A8" />
          <stop offset="1" stopColor="#1E1450" />
        </linearGradient>
      </defs>

      {/* the cup on the stage (fades during the pull-up) */}
      <g opacity={fo}>
        <ellipse cx={x} cy={y + r * 1.13} rx={r * 1.05} ry={r * 0.16} fill={GOLD} opacity={0.22} filter={`url(#${g}ab)`} />
        <path d={`M${x - r * 0.62} ${y + r * 0.86} L${x - r * 0.48} ${y + r * 1.1} A${r * 0.48} ${r * 0.09} 0 0 0 ${x + r * 0.48} ${y + r * 1.1} L${x + r * 0.62} ${y + r * 0.86} Z`} fill={`url(#${g}cup)`} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
        <ellipse cx={x} cy={y + r * 0.86} rx={r * 0.62} ry={r * 0.11} fill="#120A34" stroke={GOLD} strokeWidth={7} />
        <ellipse cx={x} cy={y + r * 0.86} rx={r * 0.62 + 6} ry={r * 0.11 + 5} fill="none" stroke={OUT} strokeWidth={4} />
        <path d={`M${x - r * 0.5} ${y + r * 0.98} L${x - r * 0.42} ${y + r * 1.08}`} stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.3} />
      </g>

      {ringPart(false)}

      {/* the Earth */}
      <circle cx={x} cy={y} r={r * 1.1} fill="#2F8BFF" opacity={0.5} filter={`url(#${g}ab)`} />
      <Globe x={x} y={y} r={r} rotate={[lon0, lat0]} land="#3F9A45" sea="#0F4FA8" coast="#2E7A33" borders={false} graticule={false} shade={false} rim={false} />
      <g clipPath={`url(#${g}k)`}>
        <circle cx={x} cy={y} r={r} fill="#0A3A8A" opacity={0.1} />
        {clouds}
        <rect x={x - r} y={y - r} width={2 * r} height={2 * r} fill={`url(#${g}sw)`} opacity={0.35} transform={`translate(${lerp(-2.2 * r, 2.2 * r, sweep).toFixed(1)} 0) skewX(-18)`} style={{transformBox: 'fill-box'}} />
        <circle cx={x} cy={y} r={r} fill={`url(#${g}sh)`} />
      </g>
      <circle cx={x} cy={y} r={r * 1.02} fill={`url(#${g}at)`} />
      <circle cx={x} cy={y} r={r} fill="none" stroke={OUT} strokeWidth={8} />
      <path d={`M${x - r * 0.72} ${y - r * 0.5} A${r * 0.9} ${r * 0.9} 0 0 1 ${x - r * 0.2} ${y - r * 0.86}`} fill="none" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" opacity={0.28} />
      <rect x={x - r} y={y - r} width={2 * r} height={2 * r} fill="none" stroke="none" {...lb('object', id)} />

      {routes}
      {ringPart(true)}
      {mys}
      {pinEls}
    </g>
  );
};

/** One-line scene: NightSky + the floor and the board under the globe camera (+ star rush on the pull-up). */
export const GlobeScene: React.FC<GlobeBoardProps & {sky?: boolean}> = ({sky = true, ...P}) => {
  const fo = globeFloorO(P.t, P);
  return (
    <g>
      {sky && P.pullUp && P.t >= P.pullUp.at && <SpaceWorld t={P.t} id={`${P.id}-space`} />}
      {sky && fo > 0 && <g opacity={fo}><NightSky t={P.t} id={`${P.id}-sky`} /></g>}
      <g transform={globeCamT(P.t, P)}>
        <g opacity={fo}><GridFloor id={`${P.id}-floor`} t={P.t} wide /></g>
        <GlobeBoard {...P} />
      </g>
      {P.pullUp && <StarRush t={P.t} at={P.pullUp.at} dur={P.pullUp.dur} x={P.x ?? 960} y={(P.y ?? 500) + 200} />}
    </g>
  );
};

/** keep `moveTo` reachable for callers that slide the whole board (e.g. aside for a tablet) */
export const globeSlide = (t: number, at: number, from: number, to: number) => moveTo(t, at, from, to);
