// Custom shots for C10 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C10 · أقرب جيرانك — the ending: the whole journey on the globe (a light runs the route) → three rule-breakers fly out
// of their pins → «أغرب مكان…» they grey out (not the answer) → the raft close-up, the camera rises to a gold dot → the
// whole planet, the ISS parks over the dot that was "you" → AZTIKA from behind, the pins glow once → the CTA (holds).
// S1–S3 are ONE world (BoardWorld, joined by invisible cuts); S4–S5 share GlobeEnd (also an invisible cut).
import React from 'react';
import {staticFile} from 'remotion';
import {clamp01, ease, lerp, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GridFloor, NPill, NightSky, RevealRing, Sparkle, WordPop, textWidth} from '../../../kit/night';
import {Bokeh, HeroObject, Rays} from '../../../kit/night-fx';
import {Planet, SpaceWorld} from '../../../kit/night-space';
import {CtaBoard} from '../../../kit/night-cta';
import {move} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {GlobeBoard, GlobeBoardProps, GlobeStation, NemoPoint, RuleTablet, globeRot} from '../shared';
import {OUT} from '../shared/util';
import GLOBE from '../../../../videos/ar-strange-places/globe.json';

// ---------------------------------------------------------------- times (ALL absolute — the director shifts them by Δ)
type GStation = (typeof GLOBE.stations)[number] & {chipAt?: number; at: number | null};
const st = (id: string) => GLOBE.stations.find((s) => s.id === id) as GStation;
const T = {
  s1: 598.91, run: 599.27, bob: 600.53, settle: 601.73, //          «ومن بداية المقطع وإحنا ندوّر على أماكن ما تشبه الأرض»
  s2: 602.49, fire: 602.49, flare: 603.25, water: 603.77, whales: 605.39, // «نار ما تنطفي، ومويه ما فيها حياة، وحيتان في الصحراء»
  s3: 606.61, w1: 606.86, w2: 607.69, w3: 608.09, w4: 608.25, w5: 608.63, // «بس يمكن أغرب مكان على وجه الأرض»
  tree: 608.97, planet: 610.19, grey: 610.99, //                     «مو المكان اللي يبين كأنه كوكب ثاني»
  s4: 611.39, rise: 612.53, q1: 612.91, q2: 613.21, q3: 613.47, small: 614.09, // «يمكن هو المكان اللي يوريك قد إيش الإنسان صغير»
  turn: 613.65, globe: 614.67, //                                     «على هالكوكب…» (the globe turns to Nemo while the ocean covers it)
  iss: 615.85, near: 616.11, chip: (st('nemo').chipAt ?? 616.55) as number, fi: 617.85, sky: 617.93, // «لدرجة إن أقرب جيرانك ممكن يكونون في السماء»
  s5: 618.31, glow: 619.11, //                                       «وإلى هنا يخلص مقطعنا»
  s6: 620.05, ctaIn: 620.25, like: 621.97, sub: 622.49, bell: 623.05, // «اضغط زر اللايك واشترك في القناة»
  bye1: 624.69, bye2: 624.94, bye3: 625.2, //                       «في أمان الله»
  recap: 500, //                                                     (technical: GlobeBoard recap mode = every pin small + lit, the whole route drawn)
};

const SLUG = 'ar-strange-places';
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const GOLD = '#FCC018', VIOLET = '#9B5CFF', FIREC = '#FF8A2A', GREEN = '#2BD17E';
const RAD = Math.PI / 180;
type P2 = [number, number];

// ---------------------------------------------------------------- local helpers
type Cam = {fx: number; fy: number; z: number};
const camStr = (c: Cam) => `translate(960 540) scale(${c.z.toFixed(4)}) translate(${(-c.fx).toFixed(1)} ${(-c.fy).toFixed(1)})`;
const toScr = (c: Cam, p: P2): P2 => [960 + c.z * (p[0] - c.fx), 540 + c.z * (p[1] - c.fy)];
/** keyframed camera, eased in and out between keys, held before/after */
const camKeys = (t: number, keys: ({at: number} & Cam)[]): Cam => {
  let i = 0;
  while (i < keys.length - 1 && t >= keys[i + 1].at) i++;
  const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)];
  const k = b === a || t <= a.at ? 0 : ease.inOut(clamp01((t - a.at) / Math.max(0.001, b.at - a.at)));
  return {fx: lerp(a.fx, b.fx, k), fy: lerp(a.fy, b.fy, k), z: lerp(a.z, b.z, k)};
};
/** right edge for a centred Arabic WordPop line */
const wpRight = (ws: string[], size: number, cx = 960, gap = size * 0.2) => cx + (ws.reduce((s, w) => s + textWidth(w, size), 0) + gap * (ws.length - 1)) / 2;
/** same 3D view as GlobeBoard (X right, Y up, Z toward the camera) */
const view3 = (lon0: number, lat0: number, lon: number, lat: number) => {
  const l = (lon - lon0) * RAD, p = lat * RAD, p0 = lat0 * RAD;
  const cp = Math.cos(p), sp = Math.sin(p), cp0 = Math.cos(p0), sp0 = Math.sin(p0);
  return {X: cp * Math.sin(l), Y: cp0 * sp - sp0 * cp * Math.cos(l), Z: sp0 * sp + cp0 * cp * Math.cos(l)};
};

// ---------------------------------------------------------------- the globe (all 8 stations, recap mode = small lit pins)
const ARTAR: Record<string, number> = {'wahbah-crater-tile': 1.337, 'darvaza-fire-tile': 1.275, 'natron-lake-tile': 1.319, 'dragon-blood-tree': 1.064, 'dallol-pools-tile': 1.184, 'whale-fossil': 2.965, 'eye-of-sahara-tile': 1.264, 'pacific-ocean-tile': 1.062};
const ORDER = ['wahbah', 'darvaza', 'natron', 'socotra', 'dallol', 'hitan', 'richat', 'nemo'];
const STATIONS: GlobeStation[] = ORDER.map((id, i) => {
  const s = st(id);
  return {id, lon: s.lon, lat: s.lat, name: s.name, at: (s.at as number | null) ?? 0, icon: {src: EL(s.icon), ar: ARTAR[s.icon] ?? 1.2}, routeFrom: i > 0 ? ORDER[i - 1] : undefined};
});
const STN = new Map(STATIONS.map((s) => [s.id, s]));
const GP: Omit<GlobeBoardProps, 't'> = {
  id: 'c10-globe', x: 960, y: 470, r: 330, stations: STATIONS, labels: 'none', idle: 1,
  recapAt: T.recap, recapDur: 1000, startLon: 60.5 + 1000,
  focus: [
    {at: T.s1, lon: 35, lat: 18, lift: 0, dur: T.settle - T.s1 + 0.05}, // turns to Africa / Arabia, settles on «تشبه»
    {at: T.turn, id: 'nemo', lift: 13, dur: 0.9}, //                          hidden under the ocean (S4)
  ],
};
const GP2: Omit<GlobeBoardProps, 't'> = {...GP, id: 'c10-globe2', y: 480, pullUp: {at: 538, dur: 0.01}}; // no cup / floor: the planet in space
const R0 = 34; // recap medallion radius (GlobeBoard)
/** where a station's pin tip + small medallion are (globe space), and how much it faces us */
const pinInfo = (t: number, P: Omit<GlobeBoardProps, 't'>, sid: string) => {
  const s = STN.get(sid)!;
  const [l0, b0] = globeRot(t, {t, ...P});
  const v = view3(l0, b0, s.lon, s.lat);
  const x = (P.x ?? 960) + (P.r ?? 330) * v.X, y = (P.y ?? 500) - (P.r ?? 330) * v.Y;
  const kz = lerp(0.55, 1, clamp01(v.Z / 0.45));
  return {x, y, z: v.Z, kz, R: R0 * kz, discY: y - 48 * kz};
};

/** the light running the whole route (wahbah → … → nemo), one eased hop per station, in globe space */
const RUN0 = T.run, HOP = (T.settle + 0.25 - T.run) / (ORDER.length - 1);
const u3 = (lon: number, lat: number) => [Math.cos(lat * RAD) * Math.cos(lon * RAD), Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD)];
const RouteLight: React.FC<{t: number}> = ({t}) => {
  if (t < RUN0 - 0.1 || t > RUN0 + HOP * 7 + 0.6) return null;
  const [l0, b0] = globeRot(t, {t, ...GP});
  const r = GP.r ?? 330, cx = GP.x ?? 960, cy = GP.y ?? 500;
  const e = (t - RUN0) / HOP;
  const seg = Math.max(0, Math.min(6, Math.floor(e)));
  const u = e < 0 ? 0 : e >= 7 ? 1 : ease.inOut(clamp01(e - seg));
  const A = u3(STN.get(ORDER[seg])!.lon, STN.get(ORDER[seg])!.lat), B = u3(STN.get(ORDER[seg + 1])!.lon, STN.get(ORDER[seg + 1])!.lat);
  const om = Math.acos(Math.max(-1, Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2])));
  const pt = (uu: number) => {
    const s0 = Math.sin((1 - uu) * om) / Math.sin(om || 1e-6), s1 = Math.sin(uu * om) / Math.sin(om || 1e-6);
    const v = [A[0] * s0 + B[0] * s1, A[1] * s0 + B[1] * s1, A[2] * s0 + B[2] * s1];
    const lat = Math.asin(Math.max(-1, Math.min(1, v[2]))) / RAD, lon = Math.atan2(v[1], v[0]) / RAD;
    const lift = 1 + 0.13 * Math.sin(Math.PI * uu) * Math.min(1, om / (35 * RAD) + 0.3);
    const w = view3(l0, b0, lon, lat);
    return {x: cx + r * lift * w.X, y: cy - r * lift * w.Y, vis: w.Z > 0 || Math.hypot(w.X, w.Y) * lift > 1.0, z: w.Z};
  };
  const head = pt(u);
  const env = clamp01((t - RUN0 + 0.1) / 0.2) * (1 - clamp01((t - (RUN0 + HOP * 6.6)) / 0.4));
  if (!head.vis || env <= 0) return null;
  const trail = [0.06, 0.12, 0.18, 0.24].map((d) => pt(Math.max(0, u - d)));
  return (
    <g opacity={env * clamp01(head.z * 5 + 0.6)}>
      {trail.map((p, i) => p.vis && <circle key={i} cx={p.x} cy={p.y} r={14 - i * 3} fill="#FFE07A" opacity={0.55 - i * 0.12} />)}
      <circle cx={head.x} cy={head.y} r={36} fill={GOLD} opacity={0.45} filter="url(#c10blur)" />
      <circle cx={head.x} cy={head.y} r={13} fill="#FFF8DC" stroke={OUT} strokeWidth={3.5} />
      <Sparkle x={head.x} y={head.y} r={30 + 6 * Math.sin(t * 20)} o={0.9} color="#FFF4C8" />
    </g>
  );
};

/** each medallion bobs + rings as the light reaches it */
const PinBobs: React.FC<{t: number}> = ({t}) => (
  <g>
    {ORDER.map((sid, i) => {
      const ta = RUN0 + HOP * i;
      const e = t - ta;
      if (e < 0 || e > 0.7) return null;
      const p = pinInfo(t, GP, sid);
      if (p.z < 0.1) return null;
      cueSfx('tick', `c10-bob-${sid}`, e < 0.2, p.x, {at: ta, hit: 0.02, gain: 0.8});
      const k = e / 0.7;
      const lift = Math.sin(Math.PI * clamp01(e / 0.45)) * 16;
      return (
        <g key={sid}>
          <circle cx={p.x} cy={p.discY - lift} r={lerp(p.R + 6, p.R + 46, ease.out(k))} fill="none" stroke="#FFE07A" strokeWidth={6 * (1 - k)} opacity={1 - k} />
          <circle cx={p.x} cy={p.discY - lift} r={p.R + 4} fill="none" stroke={GOLD} strokeWidth={5} opacity={1 - k} />
        </g>
      );
    })}
  </g>
);

// ---------------------------------------------------------------- the big icon disc (a station medallion close up)
const BigDisc: React.FC<{src: string; ar: number; R: number; glow: string; t: number; id: string; fill?: number}> = ({src, ar, R, glow, t, id, fill = 2.3}) => {
  const ck = uid('c10dk', id);
  const ww = R * fill, hh = Math.max(ww / ar, R * 0.9);
  const sweep = ((t * 0.3) % 1.5) - 0.25;
  return (
    <g>
      <circle r={R * 1.28} fill={glow} opacity={0.38} filter="url(#c10glow)" />
      <circle r={R + 9} fill="#C98A00" stroke={OUT} strokeWidth={7} />
      <circle r={R} fill="#160E36" />
      <clipPath id={ck}><circle r={R} /></clipPath>
      <g clipPath={`url(#${ck})`}>
        <image href={staticFile(src)} x={-ww / 2} y={-hh / 2} width={ww} height={hh} preserveAspectRatio="xMidYMid slice" />
        <rect x={-R} y={-R} width={2 * R} height={2 * R} fill="url(#c10sw)" opacity={0.5} transform={`translate(${lerp(-2.4 * R, 2.4 * R, sweep).toFixed(1)} 0) skewX(-20)`} />
        <circle r={R} fill="none" stroke="#000000" strokeWidth={R * 0.22} opacity={0.2} />
      </g>
      <circle r={R} fill="none" stroke="#FFE58A" strokeWidth={5} />
      <circle r={R + 9} fill="none" stroke={OUT} strokeWidth={6} />
      <path d={`M${-R * 0.72} ${-R * 0.55} A${R * 0.95} ${R * 0.95} 0 0 1 ${-R * 0.1} ${-R * 0.92}`} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.55} />
    </g>
  );
};

const Defs: React.FC = () => (
  <defs>
    <filter id="c10glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation={22} /></filter>
    <filter id="c10blur" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation={10} /></filter>
    <linearGradient id="c10sw" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0.35" stopColor="#FFFFFF" stopOpacity="0" />
      <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.55" />
      <stop offset="0.65" stopColor="#FFFFFF" stopOpacity="0" />
    </linearGradient>
    <radialGradient id="c10vig" cx="0.5" cy="0.5" r="0.72">
      <stop offset="0.35" stopColor="#020A24" stopOpacity="0" />
      <stop offset="1" stopColor="#020A24" stopOpacity="0.7" />
    </radialGradient>
  </defs>
);

// ================================================================= S1–S3 · ONE world: the board, the recap row, the thesis question
const ROW = [
  {sid: 'darvaza', src: 'darvaza-fire-tile', at: T.fire, x2: 1640, x3: 1380, label: 'نار ما تنطفي', glow: FIREC, fill: 2.3},
  {sid: 'dallol', src: 'dallol-pools-tile', at: T.water, x2: 1220, x3: 1040, label: 'مويه ما فيها حياة', glow: GREEN, fill: 2.3},
  {sid: 'hitan', src: 'whale-fossil', at: T.whales, x2: 800, x3: 700, label: 'حيتان في الصحراء', glow: GOLD, fill: 2.6},
];
const ROW_Y = 450, ROW_R = 125, FLY = 0.62;
const boardCam = (t: number) => camKeys(t, [
  {at: T.s1 - 0.6, fx: 960, fy: 540, z: 0.95},
  {at: T.s2, fx: 960, fy: 540, z: 1.0},
  {at: T.s2 + 0.7, fx: 960, fy: 560, z: 0.9},
  {at: T.s3, fx: 960, fy: 560, z: 0.9},
  {at: T.s3 + 0.7, fx: 960, fy: 320, z: 0.86},
  {at: T.grey + 0.6, fx: 960, fy: 310, z: 0.84},
]);

const BoardWorld: React.FC<{t: number}> = ({t}) => {
  const cam = boardCam(t);
  const dim = ease.inOut(clamp01((t - T.s2 + 0.05) / 0.5));
  const back = ease.inOut(clamp01((t - T.s3) / 0.6)); // the row steps back
  const greyK = ease.inOut(clamp01((t - T.grey) / 0.4));
  const apart = greyK;
  cueSfx('whoosh', 'c10-apart', t >= T.grey && t < T.grey + 0.3, 1200, {at: T.grey, hit: 0.2, gain: 0.5});
  // the alien planet (kit Planet — the generated art came out as Earth) rises behind the row
  const plK = ease.out(clamp01((t - T.planet + 0.1) / 0.6));
  const [plx, ply] = move(t, T.planet - 0.1, [1290, 980], [1290, 430], 0.7, ease.out);
  cueSfx('whoosh', 'c10-planet', t >= T.planet - 0.1 && t < T.planet + 0.2, 1210, {at: T.planet - 0.1, hit: 0.35, gain: 0.6});
  const spread = (x: number) => x + (x - 1200) * 0.16 * apart;
  return (
    <g>
      <Defs />
      <NightSky t={t} id="c10-sky" />
      <g transform={camStr(cam)}>
        <GridFloor id="c10-floor" t={t} wide />
        <GlobeBoard t={t} {...GP} />
        <RouteLight t={t} />
        <PinBobs t={t} />
      </g>
      {/* the globe dims behind the rule-breakers */}
      {dim > 0 && <rect x={-40} y={-40} width={2000} height={1160} fill="#07031A" opacity={0.6 * dim} />}
      {/* S3 · the thesis question */}
      <WordPop t={t} id="c10-q1" y={110} size={100} right={wpRight(['أغرب', 'مكان'], 100)}
        words={[{w: 'أغرب', at: T.w1, tone: 'gold'}, {w: 'مكان', at: T.w2}]} />
      <WordPop t={t} id="c10-q2" y={285} size={100} right={wpRight(['على', 'وجه', 'الأرض'], 100)}
        words={[{w: 'على', at: T.w3}, {w: 'وجه', at: T.w4}, {w: 'الأرض', at: T.w5}]} />
      <g style={{filter: `grayscale(${greyK.toFixed(3)})`}} opacity={1 - 0.45 * greyK}>
        {/* «كوكب ثاني» */}
        {t >= T.planet - 0.1 && (
          <g opacity={plK} transform={`translate(${(spread(plx) - plx).toFixed(1)} 0)`}>
            <circle cx={plx} cy={ply + 20} r={160} fill={VIOLET} opacity={0.35} filter="url(#c10glow)" />
            <Planet x={plx} y={ply} r={108} color="#8E5BE8" band="#5E36B0" ring id="c10-planet" t={t} />
          </g>
        )}
        {/* the three rule-breakers fly out of their pins */}
        {ROW.map((it, i) => {
          if (t < it.at) return null;
          const p0 = pinInfo(it.at, GP, it.sid);
          const from = toScr(boardCam(it.at), [p0.x, p0.discY]);
          const [fx, fy] = move(t, it.at, from, [it.x2, ROW_Y], FLY, ease.out);
          const k = clamp01((t - it.at) / FLY);
          const s0 = (p0.R * boardCam(it.at).z) / ROW_R;
          const sFly = lerp(s0, 1, ease.outBack(k));
          const x = lerp(fx, it.x3, back), y = lerp(fy, 560, back), s = sFly * lerp(1, 0.85, back);
          cueSfx('whoosh', `c10-fly-${it.sid}`, t < it.at + 0.3, it.x2, {at: it.at, hit: FLY * 0.45, gain: 0.7});
          const flare = it.sid === 'darvaza' ? Math.sin(Math.PI * clamp01((t - T.flare) / 0.9)) : 0;
          const pillO = 1 - ease.inOut(clamp01((t - T.s3) / 0.3));
          const fl = Math.sin(t * 1.3 + i * 1.7) * 6;
          return (
            <g key={it.sid}>
              <g transform={`translate(${spread(x).toFixed(1)} ${(y + fl * k).toFixed(1)}) scale(${s.toFixed(4)})`}>
                {flare > 0 && (
                  <g opacity={flare}>
                    <circle r={ROW_R * (1.3 + 0.5 * flare)} fill={FIREC} opacity={0.55} filter="url(#c10glow)" />
                    {Array.from({length: 7}, (_, j) => {
                      const a = -Math.PI / 2 + (rand(j * 3 + 1) - 0.5) * 1.6, d = ROW_R * (1.05 + 0.6 * clamp01((t - T.flare) / 0.9) * (0.6 + rand(j)));
                      return <Sparkle key={j} x={Math.cos(a) * d} y={Math.sin(a) * d} r={14 + 10 * rand(j * 5)} o={flare} color="#FFC46A" />;
                    })}
                  </g>
                )}
                <g transform={`scale(${(1 + 0.08 * flare).toFixed(4)})`}>
                  <BigDisc src={EL(it.src)} ar={ARTAR[it.src] ?? 1.2} R={ROW_R} glow={it.glow} t={t + i} id={`row-${it.sid}`} fill={it.fill} />
                </g>
                <RuleTablet t={t} id={`c10-chip-${it.sid}`} mini x={ROW_R * 0.92} y={-ROW_R * 0.78} w={70} h={80} seed={it.sid.length + 3} glow={it.glow} />
              </g>
              {pillO > 0 && (
                <g opacity={pillO}>
                  <NPill text={it.label} x={it.x2} y={ROW_Y + ROW_R + 56} size={48} kind="white" id={`c10-pill-${it.sid}`} p={clamp01((t - it.at - 0.3) / 0.3)} />
                </g>
              )}
            </g>
          );
        })}
        {/* «مو المكان…» the dragon-blood tree joins at the far right */}
        {t >= T.tree - 0.12 && (
          <g transform={`translate(${(spread(1675) - 1675).toFixed(1)} 0)`}>
            <ellipse cx={1675} cy={690} rx={150} ry={24} fill="#000000" opacity={0.35} />
            <HeroObject t={t} at={T.tree - 0.12} src={EL('dragon-blood-tree')} x={1675} y={555} h={262} ar={ARTAR['dragon-blood-tree']} glow={GREEN} enter="rise" id="c10-tree" sparkles={3} />
          </g>
        )}
      </g>
    </g>
  );
};
export const S1: React.FC<{t: number}> = ({t}) => <BoardWorld t={t} />;
export const S2: React.FC<{t: number}> = ({t}) => <BoardWorld t={t} />;
export const S3: React.FC<{t: number}> = ({t}) => <BoardWorld t={t} />;

// ================================================================= S4–S5 · the thesis: raft → dot → the planet, the ISS above "you"
/** the lone raft seen from ABOVE (the hook's raft, C01) — R = tube radius in px */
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
        <circle cx={0} cy={-R * 0.16} r={R * 0.17} fill="#1A1030" stroke={rim} strokeWidth={sw * 1.3} />
        <path d={`M${-R * 0.09} ${-R * 0.26} A${R * 0.12} ${R * 0.12} 0 0 1 ${R * 0.04} ${-R * 0.3}`} fill="none" stroke="#FFFFFF" strokeWidth={sw * 0.9} opacity={0.45} />
      </g>
    </g>
  );
};
/** the gold point that the raft becomes (C01's GoldDot) */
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

/** the ocean camera: close over the raft → the RISE (log-scale, eased) to a gold point */
const oceanScale = (t: number) => {
  if (t < T.rise) return lerp(3.0, 2.8, ease.inOut(clamp01((t - T.s4) / (T.rise - T.s4))));
  const k = ease.inOut(clamp01((t - T.rise) / 1.85));
  return 2.8 * Math.pow(0.2 / 2.8, k);
};
const Ocean: React.FC<{t: number}> = ({t}) => {
  const sc = oceanScale(t);
  const R = 100 * sc;
  const dotK = clamp01((0.75 - sc) / 0.45);
  cueSfx('whoosh', 'c10-rise', t >= T.rise && t < T.rise + 0.3, 960, {at: T.rise, hit: 0.9});
  return (
    <g>
      <NemoPoint t={t} id="c10-ocean" scale={sc} raftS={0.001} />
      {/* wake ripples around the raft */}
      {R > 6 && [0, 1, 2].map((j) => {
        const u = (t * 0.55 + j / 3) % 1;
        return <ellipse key={j} cx={960} cy={540} rx={R * lerp(1.08, 1.9, u)} ry={R * lerp(1.04, 1.75, u)} fill="none" stroke="#DFF0FF" strokeWidth={Math.max(2, R * 0.05) * (1 - u)} opacity={0.6 * (1 - u)} />;
      })}
      <TopRaft t={t} x={960} y={540} R={R} />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#c10vig)" />
      <GoldDot t={t} x={960} y={540} o={dotK} />
    </g>
  );
};

/** the S4/S5 globe camera: zoomed in on the Nemo pin → the whole planet → (S5) a slow pull-back */
const endCam = (t: number): Cam => {
  const tip = pinInfo(t, GP2, 'nemo');
  const k1 = ease.inOut(clamp01((t - T.globe) / 1.2));
  let z = lerp(3.2, 1, k1), fx = lerp(tip.x, 960, k1), fy = lerp(tip.y, 540, k1);
  z *= 1 + 0.004 * Math.max(0, Math.min(t, T.s5) - (T.globe + 1.2));
  const k2 = ease.inOut(clamp01((t - T.s5) / 1.74));
  z = lerp(z, 0.88, k2); fx = lerp(fx, 900, k2); fy = lerp(fy, 520, k2);
  return {fx, fy, z};
};
const ISS_H = 170, ISS_AR = 1.57;
const issPos = (t: number): P2 => {
  const tip = pinInfo(t, GP2, 'nemo');
  const to: P2 = [tip.x, tip.y - 320];
  return move(t, T.iss, [tip.x + 820, tip.y - 560], to, 0.8, ease.out);
};
const GlobeEnd: React.FC<{t: number}> = ({t}) => {
  const cam = endCam(t);
  const tip = pinInfo(t, GP2, 'nemo');
  const fadeLines = 1 - ease.inOut(clamp01((t - T.s5) / 0.35));
  const raysO = ease.inOut(clamp01((t - T.s5) / 0.5));
  const issIn = t >= T.iss;
  const [ix, iy] = issPos(t);
  const issK = clamp01((t - T.iss) / 0.8);
  cueSfx('sparkle', 'c10-iss', issIn && t < T.iss + 0.3, 1200, {at: T.iss, hit: 0.55});
  const link = ease.inOut(clamp01((t - (T.iss + 0.75)) / 0.3)) * fadeLines;
  const linkTop = iy + ISS_H * 0.42, linkBot = tip.discY - tip.R - 12;
  // the chip «فوق راسك» clinks onto the Nemo pin
  const chipX = tip.x + tip.R + 34, chipY = tip.discY - 4;
  const chipDrop = t >= T.chip ? (1 - ease.out(clamp01((t - T.chip) / 0.3))) * -70 : 0;
  const glowE = t - T.glow;
  cueSfx('sparkle', 'c10-glow', glowE >= 0 && glowE < 0.3, 960, {at: T.glow, hit: 0.2});
  const pill = toScr(cam, [chipX + 46, chipY]);
  return (
    <g>
      <SpaceWorld t={t} id="c10-space" />
      {raysO > 0 && <g opacity={raysO}><Rays t={t} id="c10-rays" tone="dark" x={toScr(cam, [960, 480])[0]} y={toScr(cam, [960, 480])[1]} /><Bokeh t={t} n={22} seed={4} /></g>}
      <g transform={camStr(cam)}>
        <GlobeBoard t={t} {...GP2} />
        {/* the dashed gold link: the ISS ↔ the dot that was "you" */}
        {link > 0 && (
          <g opacity={link}>
            <line x1={tip.x} y1={linkBot} x2={tip.x} y2={lerp(linkBot, linkTop, link)} stroke={OUT} strokeWidth={9} strokeLinecap="round" strokeDasharray="2 18" />
            <line x1={tip.x} y1={linkBot} x2={tip.x} y2={lerp(linkBot, linkTop, link)} stroke="#FFD75A" strokeWidth={5} strokeLinecap="round" strokeDasharray="2 18" />
          </g>
        )}
        {t >= T.chip && <g transform={`translate(0 ${chipDrop.toFixed(1)})`}><RuleTablet t={t} id="c10-nemo-chip" mini at={T.chip} x={chipX} y={chipY} w={56} h={64} seed={7} /></g>}
        {/* the pins glow one last time */}
        {glowE >= 0 && glowE < 1.2 && ORDER.map((sid) => {
          const p = pinInfo(t, GP2, sid);
          if (p.z < 0.08) return null;
          const k = glowE / 1.2;
          return (
            <g key={sid}>
              <circle cx={p.x} cy={p.discY} r={lerp(p.R + 8, p.R + 90, ease.out(k))} fill="none" stroke="#FFE07A" strokeWidth={8 * (1 - k)} opacity={1 - k} />
              <circle cx={p.x} cy={p.discY} r={p.R * 2.2} fill={GOLD} opacity={0.45 * Math.sin(Math.PI * k)} filter="url(#c10blur)" />
              <Sparkle x={p.x + p.R} y={p.discY - p.R} r={26 * Math.sin(Math.PI * k)} o={Math.sin(Math.PI * k)} />
            </g>
          );
        })}
        {/* «أقرب جيرانك» — the ISS glides in over the limb and parks right above the pin */}
        {issIn && (
          <g transform={`translate(${ix.toFixed(1)} ${iy.toFixed(1)}) rotate(${lerp(-18, -6, ease.out(issK)).toFixed(2)})`}>
            <ellipse rx={ISS_H * 1.2} ry={ISS_H * 0.7} fill="#BFE6FF" opacity={0.3} filter="url(#c10glow)" />
            <image href={staticFile(EL('space-station'))} x={(-ISS_H * ISS_AR) / 2} y={-ISS_H / 2} width={ISS_H * ISS_AR} height={ISS_H} />
            {[0, 1, 2].map((j) => {
              const tw = Math.max(0, Math.sin(t * 2.6 + j * 2.1));
              return <Sparkle key={j} x={(j - 1) * ISS_H * 0.6} y={-ISS_H * 0.45 + j * 12} r={14 * tw} o={tw} />;
            })}
          </g>
        )}
        <RevealRing t={t} at={T.sky} x={ix} y={iy} r={190} tail boom={false} />
      </g>
      {/* the chip's words */}
      {t >= T.chip + 0.08 && fadeLines > 0 && (
        <g opacity={fadeLines}>
          <NPill text="فوق راسك" x={pill[0] + 112} y={pill[1]} size={48} kind="white" id="c10-overhead" p={clamp01((t - T.chip - 0.08) / 0.3)} />
        </g>
      )}
      <WordPop t={t} id="c10-l2" y={938} size={100} right={wpRight(['أقرب', 'جيرانك…', 'في', 'السماء'], 100, 960, 34)} gap={34} out={T.s5 + 0.05}
        words={[{w: 'أقرب', at: T.near}, {w: 'جيرانك…', at: T.chip}, {w: 'في', at: T.fi}, {w: 'السماء', at: T.sky, tone: 'gold'}]} />
    </g>
  );
};

// S4 · 611.39 · «يمكن هو المكان اللي يوريك قد إيش الإنسان صغير على هالكوكب… لدرجة إن أقرب جيرانك ممكن يكونون في السماء»
export const S4: React.FC<{t: number}> = ({t}) => {
  const oceanO = 1 - ease.inOut(clamp01((t - T.globe) / 0.4));
  cueSfx('sparkle', 'c10-planet-in', t >= T.globe && t < T.globe + 0.3, 960, {at: T.globe, hit: 0.3});
  return (
    <g>
      <Defs />
      {oceanO < 1 && <GlobeEnd t={t} />}
      {oceanO > 0 && (
        <g opacity={oceanO}>
          <Ocean t={t} />
          <WordPop t={t} id="c10-l1" y={150} size={104} right={wpRight(['قد', 'إيش', 'الإنسان', 'صغير'], 104)} out={T.globe}
            words={[{w: 'قد', at: T.q1}, {w: 'إيش', at: T.q2}, {w: 'الإنسان', at: T.q3}, {w: 'صغير', at: T.small, tone: 'gold'}]} />
        </g>
      )}
    </g>
  );
};

// S5 · 618.31 · «وإلى هنا يخلص مقطعنا» — the same planet (invisible cut), Rays dark + Bokeh, AZTIKA from behind (hud)
export const S5: React.FC<{t: number}> = ({t}) => (
  <g>
    <Defs />
    <GlobeEnd t={t} />
  </g>
);

// ================================================================= S6 · 620.05 · the CTA (the LAST shot, holds the 5 s tail)
const BYE = ['في', 'أمان', 'الله'];
export const S6: React.FC<{t: number}> = ({t}) => (
  <g>
    <NightSky t={t} id="c10-cta-sky" />
    <GridFloor id="c10-cta-floor" t={t} />
    <CtaBoard t={t} at={T.ctaIn} like={T.like} sub={T.sub} bell={T.bell} id="c10-cta" />
    <WordPop t={t} id="c10-bye" y={165} size={120} right={wpRight(BYE, 120, 1150)}
      words={[{w: BYE[0], at: T.bye1, tone: 'gold'}, {w: BYE[1], at: T.bye2, tone: 'gold'}, {w: BYE[2], at: T.bye3, tone: 'gold'}]} />
    {/* never a frozen frame in the 5 s hold: slow motes */}
    {Array.from({length: 10}, (_, i) => {
      const tw = Math.max(0, Math.sin(t * 1.3 + i * 1.7));
      return <Sparkle key={i} x={640 + rand(i * 3.1) * 1180} y={280 + rand(i * 5.7) * 420 + 16 * Math.sin(t * 0.4 + i)} r={5 + 6 * tw} o={0.5 * tw} />;
    })}
  </g>
);

