// Custom shots for C02 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C02 · فوّهة الوعبة — a flat desert road → the ground vanishes → a hole that swallows an 80-floor tower → a salt floor
// like snow → «a meteor hit it» → no: magma met groundwater, the STEAM blew it open → the rule cracks → the first pin.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, lerp, noise1, popRef, pressIn, rand} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {W, H} from '../../../kit/theme';
import {GlowText, NPill, NightSky, RevealRing, Sparkle, WordPop, textWidth} from '../../../kit/night';
import {Bokeh, Flash, HeroObject, Mark, Rays} from '../../../kit/night-fx';
import {StoryPerson} from '../../../kit/night-worlds';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {NightMap, nightProj} from '../../../kit/night-maps';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {EarthSlice, GlobeScene, GlobeBoardProps, GlobeStation, RuleTablet, globeCamT, globePinXY, globeRot, sliceAnchors} from '../shared';
import {OUT, keyAt} from '../shared/util';
import GLOBE from '../../../../videos/ar-strange-places/globe.json';

// ---------------------------------------------------------------- times (ALL absolute — the director shifts them by Δ)
const T = {
  s1: 28.17, fawh: 28.2, wahbah: 28.9, //                         «فوّهة الوعبة»
  s2: 29.36, car: 30.5, flat: 31.2, gust: 32.3, //               «تخيل إنك ماشي بالسيارة في صحراء مستوية، ما فيها شي»
  s3: 33.4, shake: 33.45, crack: 34.15, skid: 34.45, drop: 35.2, // «وفجأة الأرض قدامك تختفي»
  s4: 35.76, hole: 35.8, width: 36.3, km: 37.3, depth: 38.05, m250: 39.4, // «حفرة عَرْضها تقريبًا 2 كيلومتر، وعمقها حوالي 250 متر»
  s5: 40.78, tower: 41.85, floors: 42.55, land: 42.85, unhook: 43.95, head: 44.65, // «لو حطيت فيها برج فيه 80 دور … ما بيطلع راسه»
  s6: 45.38, glint: 45.95, lean: 46.7, tilt: 47.5, white: 49.1, snow: 50.95, back: 52.0, // «لما تِطِلّ تحت … بيضاء ناصعة … فرش ثلج … الصحراء»
  s7: 52.6, notSnow: 53.15, cryst: 54.25, salt: 54.85, spread: 56.35, // «مو ثلج، هذي بلورات ملحية … القاع كله»
  s8: 57.3, pin: 57.45, taif: 59.4, route: 60.4, ne: 61.7, //    «فوّهة الوعبة، تبعد عن الطائف تقريبًا 250 كيلو باتجاه الشمال الشرقي»
  s9: 63.38, people: 64.75, think: 65.2, meteor: 65.85, hit: 66.4, rule: 66.75, // «ولسنين طويلة، كان الناس يِحْسِبون إن نيزك ضرب المكان»
  s10: 67.45, circle: 68.05, cross: 68.6, odd: 69.25, //          «لأن شكلها دائري ومرتب بشكل غريب»
  s11: 70.1, beam: 70.35, strike: 71.3, shudder: 71.95, dive: 72.4, // «بس الجواب طلع عكس كذا تمامًا»
  s12: 72.8, rewind: 72.75, million: 73.5, magma: 74.85, hot: 75.8, water: 77.4, wPill: 78.0, touch: 78.5, // «قبل حوالي مليون سنة … صخر ذايب وحار مَرّة … مويه جوفية»
  s13: 79.08, contact: 80.4, rimHot: 81.1, steam: 81.75, bukhar: 82.4, bulge: 83.0, // «والمويه أول ما تلمس شي بهالحرارة، تتحول بخار في لحظة»
  s14: 83.52, blast: 84.35, bowl: 85.0, saltRing: 85.55, up: 86.25, // «وهالبخار انفجر، وفتح الحفرة هذي كلها»
  s15: 86.92, dry: 88.0, tablet: 88.55, push: 89.65, //            «في واحد من أنشف الأماكن على الأرض… اللي فتح هالحفرة»
  s16: 91.92, sparks: 93.8, top100: 94.15, //                     «انختارت ضمن أهم 100 موقع جيولوجي في العالم» (pin/fly/chip: globe.json)
  s17: 96.3, ripple: 97.05, disc: 98.3, turn: 98.6, route2: 99.5, fire: 100.3, odder: 101.2, end: 101.9, // «إذا المويه سوّت هذا في الوعبة، فالنار في مكان ثاني سوّت شي أغرب»
};

const SLUG = 'ar-strange-places';
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const BG = (n: string) => `${SLUG}/bg/${n}.jpg`;
const AR = {suv: 1.645, tile: 1.337, meteor: 1.009, tower: 0.633};
const GOLD = '#FCC018', CYAN = '#57D9FA', MAGMA = '#FF6A1C', RED = '#E23A4E', SAND = '#E7B878';
type P2 = [number, number];

// ---------------------------------------------------------------- local helpers
/** a generated image centred at x,y (h tall) — layerable + movable */
const Pic: React.FC<{src: string; x: number; y: number; h: number; ar: number; o?: number; s?: number; rot?: number; glow?: string; filter?: string; id: string}> = ({src, x, y, h, ar, o = 1, s = 1, rot = 0, glow, filter, id}) => {
  if (o <= 0.001 || s <= 0.001) return null;
  const w = h * ar;
  const f = filter ?? (glow ? `drop-shadow(0 0 10px ${glow}) drop-shadow(0 0 30px ${glow}aa)` : 'drop-shadow(0 10px 8px rgba(0,0,0,0.45))');
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o} {...lb('object', id)}>
      <foreignObject x={-w / 2 - 50} y={-h / 2 - 50} width={w + 100} height={h + 100}>
        <div style={{position: 'relative', width: w + 100, height: h + 100}}>
          <Img src={staticFile(src)} style={{position: 'absolute', left: 50, top: 50, width: w, height: h, filter: f}} />
        </div>
      </foreignObject>
    </g>
  );
};

/** soft radial light */
const Glow: React.FC<{x: number; y: number; rx: number; ry?: number; color: string; o?: number; id: string; blend?: boolean}> = ({x, y, rx, ry, color, o = 1, id, blend}) => {
  if (o <= 0.01) return null;
  const g = uid('c02glow', id);
  return (
    <g opacity={Math.min(1, o)} style={blend ? {mixBlendMode: 'screen'} : undefined}>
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

/** the painted plate's camera (same maths as kit PlateWorld) → plate fractions (u, v) to screen points */
type PV = {x: number; y: number; s: number};
const plateCam = (t: number, at: number, dur: number, from: PV, to: PV) => {
  const k = ease.inOut(clamp01((t - at) / dur));
  const s = lerp(from.s, to.s, k), fx = lerp(from.x, to.x, k), fy = lerp(from.y, to.y, k);
  const w = W * s, h = H * s;
  const left = Math.min(0, Math.max(W - w, W / 2 - fx * w)), top = Math.min(0, Math.max(H - h, H / 2 - fy * h));
  return {s, pt: (u: number, v: number): P2 => [left + u * w, top + v * h]};
};

/** keep (cx, cy) fixed on screen, zoom z */
const zoomT = (z: number, cx: number, cy: number) => `translate(${cx} ${cy}) scale(${z.toFixed(4)}) translate(${-cx} ${-cy})`;
/** world point (cx, cy) at the screen centre, zoom z */
const camT = (cx: number, cy: number, z: number) => `translate(960 540) scale(${z.toFixed(4)}) translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})`;
/** a decaying shake offset */
const shakeAt = (t: number, at: number, amp: number, d = 0.35, seed = 1): P2 => {
  if (t < at) return [0, 0];
  const a = amp * Math.exp(-(t - at) / d);
  return [a * noise1(t * 24, seed), a * noise1(t * 24, seed + 7)];
};
const jag = (x0: number, y0: number, x1: number, y1: number, n: number, amp: number, seed: number): P2[] =>
  Array.from({length: n + 1}, (_, i) => {
    const k = i / n;
    const j = i === 0 || i === n ? 0 : (rand(seed * 13 + i * 7) - 0.5) * amp;
    return [lerp(x0, x1, k) + j, lerp(y0, y1, k) + (i === 0 || i === n ? 0 : (rand(seed * 5 + i) - 0.5) * amp * 0.4)];
  });
const poly = (pts: P2[]) => pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L');

/** the driver (ghutra, gold rim) */
const Driver: React.FC<{x: number; y: number; s: number; t: number; id: string; pose?: 'idle' | 'point' | 'walk' | 'shock' | 'up' | 'think'; flip?: boolean; rot?: number}> = ({x, y, s, t, id, pose = 'idle', flip, rot = 0}) => (
  <g transform={`rotate(${rot} ${x} ${y})`}>
    <ellipse cx={x} cy={y + 4} rx={70 * s} ry={14 * s} fill="#000000" opacity={0.35} />
    <StoryPerson x={x} y={y} s={s} t={t} id={id} role="arabMan" rim={GOLD} pose={pose} flip={flip} />
  </g>
);

/** a glowing snowflake (drawn) */
const Snowflake: React.FC<{x: number; y: number; r: number; rot?: number; o?: number}> = ({x, y, r, rot = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}>
    <circle r={r * 1.25} fill="#FFFFFF" opacity={0.18} />
    {[0, 60, 120].map((a) => (
      <g key={a} transform={`rotate(${a})`}>
        {[OUT, '#FFFFFF'].map((c, i) => (
          <g key={c} stroke={c} strokeWidth={i ? r * 0.11 : r * 0.2} strokeLinecap="round" fill="none">
            <line x1={0} y1={-r} x2={0} y2={r} />
            {[-1, 1].map((sgn) => (
              <g key={sgn}>
                <path d={`M${-r * 0.28} ${sgn * r * 0.78} L0 ${sgn * r * 0.5} L${r * 0.28} ${sgn * r * 0.78}`} />
                <path d={`M${-r * 0.22} ${sgn * r * 0.4} L0 ${sgn * r * 0.2} L${r * 0.22} ${sgn * r * 0.4}`} />
              </g>
            ))}
          </g>
        ))}
      </g>
    ))}
    <circle r={r * 0.16} fill="#FFFFFF" stroke={GOLD} strokeWidth={r * 0.06} />
  </g>
);

/** a salt crystal: a clear white-cyan cube with stepped (hopper) faces, thick outline, one bright facet */
const Crystal: React.FC<{x: number; y: number; a: number; k?: number; seed?: number; t?: number}> = ({x, y, a, k = 1, seed = 1, t = 0}) => {
  if (k <= 0.01) return null;
  const c = 0.87 * a;
  const tw = 0.5 + 0.5 * Math.sin(t * 3 + seed * 2.1);
  return (
    <g transform={`translate(${x} ${y}) scale(${k}) rotate(${(rand(seed) - 0.5) * 16})`}>
      <path d={`M${-c} ${-a / 2} L0 0 L0 ${a} L${-c} ${a / 2} Z`} fill="#BFE6F5" stroke={OUT} strokeWidth={Math.max(3, a * 0.08)} strokeLinejoin="round" />
      <path d={`M0 0 L${c} ${-a / 2} L${c} ${a / 2} L0 ${a} Z`} fill="#86C4E0" stroke={OUT} strokeWidth={Math.max(3, a * 0.08)} strokeLinejoin="round" />
      <path d={`M0 ${-a} L${c} ${-a / 2} L0 0 L${-c} ${-a / 2} Z`} fill="#F6FCFF" stroke={OUT} strokeWidth={Math.max(3, a * 0.08)} strokeLinejoin="round" />
      {[0.62, 0.3].map((q) => (
        <path key={q} d={`M0 ${-a / 2 - (a / 2) * q} L${c * q} ${-a / 2} L0 ${-a / 2 + (a / 2) * q} L${-c * q} ${-a / 2} Z`} fill="none" stroke="#8FCBE6" strokeWidth={Math.max(2, a * 0.05)} />
      ))}
      <path d={`M${-c * 0.55} ${-a * 0.18} L${-c * 0.55} ${a * 0.5}`} stroke="#FFFFFF" strokeWidth={Math.max(2, a * 0.07)} strokeLinecap="round" opacity={0.8} />
      <Sparkle x={c * 0.4} y={-a * 0.75} r={a * 0.22 * tw} o={tw} color="#FFFFFF" />
    </g>
  );
};

/** a drawn map pin (gold) */
const Pin: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = GOLD}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={30} ry={9} fill="#000" opacity={0.4} />
    <path d="M0 0 C-14 -30 -44 -52 -44 -86 A44 44 0 0 1 44 -86 C44 -52 14 -30 0 0 Z" fill={color} stroke={OUT} strokeWidth={7} />
    <circle cx={0} cy={-86} r={16} fill="#7A4A00" />
    <path d="M-26 -104 Q-14 -122 6 -124" fill="none" stroke="#FFF4C2" strokeWidth={7} strokeLinecap="round" />
  </g>
);

/** a dimension line drawn on from its middle (ticks at both ends) */
const MLine: React.FC<{a: P2; b: P2; p: number; color?: string}> = ({a, b, p, color = GOLD}) => {
  if (p <= 0) return null;
  const u = ease.inOut(clamp01(p));
  const m: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const nx = -(b[1] - a[1]) / len, ny = (b[0] - a[0]) / len;
  const A: P2 = [lerp(m[0], a[0], u), lerp(m[1], a[1], u)], B: P2 = [lerp(m[0], b[0], u), lerp(m[1], b[1], u)];
  const tk = 26;
  return (
    <g strokeLinecap="round">
      {[[OUT, 13], [color, 6]].map(([c, w]) => (
        <g key={c as string} stroke={c as string} strokeWidth={w as number}>
          <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} />
          <line x1={A[0] - nx * tk} y1={A[1] - ny * tk} x2={A[0] + nx * tk} y2={A[1] + ny * tk} />
          <line x1={B[0] - nx * tk} y1={B[1] - ny * tk} x2={B[0] + nx * tk} y2={B[1] + ny * tk} />
        </g>
      ))}
    </g>
  );
};

/** steam puffs boiling up from (x, y) */
const SteamPuffs: React.FC<{t: number; at: number; x: number; y: number; spread: number; rise: number; n?: number; seed?: number; k?: number}> = ({t, at, x, y, spread, rise, n = 9, seed = 1, k = 1}) => {
  if (t < at || k <= 0) return null;
  return (
    <g opacity={k}>
      {Array.from({length: n}, (_, i) => {
        const ph = ((t - at) * 0.9 + i / n) % 1;
        const grow = ease.out(clamp01((t - at) / 0.5));
        const px = x + (rand(seed * 9 + i) - 0.5) * spread + Math.sin(t * 2 + i) * 10;
        const py = y - ph * rise * grow;
        const r = (16 + ph * 34) * grow;
        return <circle key={i} cx={px} cy={py} r={r} fill={i % 2 ? '#D6D0E6' : '#B8AECF'} stroke={OUT} strokeWidth={3} opacity={0.85 * Math.sin(Math.PI * Math.min(0.999, ph + 0.05))} />;
      })}
    </g>
  );
};

// ================================================================= S1 · 28.17 · «فوّهة الوعبة» — the station sign
export const S1: React.FC<{t: number}> = ({t}) => {
  const right = 960 + textWidth('فوّهة الوعبة', 130) / 2;
  return (
    <g>
      <NightSky t={t} id="c2s1" />
      <Rays t={t} id="c2s1r" tone="gold" x={960} y={610} />
      <Bokeh t={t} n={20} color="#FFD27A" seed={5} />
      <PlateFx t={t} kind="dust" density={0.8} seed={6} color="#F2C48A" />
      <Glow x={960} y={640} rx={520} ry={360} color="#FFD27A" o={0.4} id="c2s1g" />
      <RevealRing t={t} at={T.fawh} x={960} y={620} r={320} />
      <HeroObject t={t} at={T.fawh} src={EL('wahbah-crater-tile')} ar={AR.tile} x={960} y={620} h={430} glow="#FFD27A" enter="rise" id="c2s1hero" />
      <WordPop t={t} id="c2s1w" y={190} size={130} right={right} words={[{w: 'فوّهة', at: T.fawh}, {w: 'الوعبة', at: T.wahbah, tone: 'gold'}]} />
    </g>
  );
};

// ================================================================= S2 · 29.36 · «تخيل إنك ماشي بالسيارة في صحراء مستوية، ما فيها شي»
const HW = {at: T.s2, dur: 4.6, from: {x: 0.5, y: 0.5, s: 1.0}, to: {x: 0.5, y: 0.47, s: 1.1}};
const Tumbleweed: React.FC<{x: number; y: number; r: number; rot: number}> = ({x, y, r, rot}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <circle r={r} fill="#8A6A3E" opacity={0.25} />
    {Array.from({length: 7}, (_, i) => (
      <ellipse key={i} rx={r} ry={r * 0.45} transform={`rotate(${i * 26})`} fill="none" stroke={i % 2 ? '#B08A52' : '#7A5A30'} strokeWidth={5} />
    ))}
    <circle r={r} fill="none" stroke={OUT} strokeWidth={5} />
  </g>
);
export const S2: React.FC<{t: number}> = ({t}) => {
  const cam = plateCam(t, HW.at, HW.dur, HW.from, HW.to);
  const k = moveTo(t, T.s2 - 0.1, 0, 1, 4.0);
  const kk = Math.pow(k, 1.6);
  const [bx, by] = cam.pt(lerp(0.502, 0.6, kk), lerp(0.458, 0.79, kk));
  const h = lerp(26, 320, kk) * cam.s, w = h * AR.suv;
  const bounce = Math.abs(Math.sin(t * 17)) * 3 * kk;
  const cy = by - h / 2 - bounce;
  const lights = t >= T.car ? ease.out(clamp01((t - T.car) / 0.35)) : 0.25;
  const hz = cam.pt(0, 0.449)[1];
  const lvl = ease.inOut(clamp01((t - T.flat) / 0.7));
  const lvlOut = 1 - clamp01((t - T.flat - 1.4) / 0.4);
  const tw = moveTo(t, T.gust, 2080, -180, 1.7);
  cueSfx('swish', 'c2-s2-level', t >= T.flat && t < T.flat + 0.3, 960, {at: T.flat, hit: 0.35, gain: 0.6});
  return (
    <g>
      <PlateWorld t={t} src={BG('desert-highway')} id="c2hw" look="natural" at={HW.at} dur={HW.dur} from={HW.from} to={HW.to} />
      <PlateFx t={t} kind="dust" density={0.9} seed={2} color="#F2D2A0" />
      {/* the level line along the dead-flat horizon */}
      {lvl > 0 && lvlOut > 0 && (
        <g opacity={lvlOut}>
          <line x1={60} y1={hz} x2={lerp(60, 1860, lvl)} y2={hz} stroke={GOLD} strokeWidth={14} opacity={0.25} strokeLinecap="round" />
          <line x1={60} y1={hz} x2={lerp(60, 1860, lvl)} y2={hz} stroke="#FFE9A0" strokeWidth={5} strokeLinecap="round" />
          <circle cx={lerp(60, 1860, lvl)} cy={hz} r={12} fill="#FFFFFF" stroke={GOLD} strokeWidth={4} />
        </g>
      )}
      {/* dust trail behind the car */}
      {[0.12, 0.24, 0.36, 0.5].map((dk, i) => {
        const k2 = Math.max(0, kk - dk * 0.25);
        const [px, py] = cam.pt(lerp(0.502, 0.6, k2), lerp(0.458, 0.79, k2));
        const r = lerp(10, 90, k2) * cam.s;
        return <ellipse key={i} cx={px - r * 0.3} cy={py - r * 0.4} rx={r * 1.3} ry={r * 0.7} fill="#E8D2B0" opacity={0.28 * clamp01(k * 4) * (1 - i * 0.18)} />;
      })}
      {/* headlights wash the road */}
      <Glow x={bx - w * 0.12} y={by + h * 0.05} rx={w * 0.9} ry={h * 0.35} color="#FFF2C0" o={0.55 * lights * clamp01(k * 3)} id="c2s2hl" blend />
      <Pic src={EL('white-desert-suv')} x={bx} y={cy} h={h} ar={AR.suv} id="c2s2suv" filter="drop-shadow(0 8px 6px rgba(0,0,0,0.5))" />
      {[-0.36, 0.06].map((dx, i) => (
        <g key={i}>
          <Glow x={bx + w * dx} y={cy + h * 0.12} rx={h * 0.32} color="#FFF6D8" o={lights} id={`c2s2l${i}`} blend />
          <circle cx={bx + w * dx} cy={cy + h * 0.12} r={h * 0.035} fill="#FFFFFF" opacity={lights} />
        </g>
      ))}
      {/* the gust: sand streams right → left + a tumbleweed */}
      {t >= T.gust && Array.from({length: 16}, (_, i) => {
        const at = T.gust + rand(i * 3) * 0.5;
        const x = moveTo(t, at, 2000 + rand(i) * 300, -400, 1.1);
        const y = 640 + rand(i * 7) * 400;
        const o = Math.sin(Math.PI * clamp01((t - at) / 1.1));
        return <line key={i} x1={x} y1={y} x2={x + 160 + rand(i * 5) * 160} y2={y + 6} stroke="#F2D8AE" strokeWidth={3 + rand(i) * 4} strokeLinecap="round" opacity={0.6 * o} />;
      })}
      {t >= T.gust && t < T.gust + 1.9 && <Tumbleweed x={tw} y={905 - Math.abs(Math.sin((2080 - tw) / 90)) * 40} r={52} rot={-(2080 - tw) * 0.9} />}
    </g>
  );
};

// ================================================================= S3 · 33.4 · «وفجأة الأرض قدامك تختفي»
const HZ = 560;
const CRK = jag(1170, HZ, 1215, 1100, 10, 60, 4);
const S3Ground: React.FC<{id: string}> = ({id}) => {
  const g = uid('c2s3g', id);
  return (
    <g>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8A6A6A" />
          <stop offset="0.35" stopColor="#B48A62" />
          <stop offset="1" stopColor="#6E4A3A" />
        </linearGradient>
      </defs>
      <rect x={-200} y={HZ} width={2400} height={700} fill={`url(#${g})`} />
      <path d={`M-200 ${HZ} L2200 ${HZ}`} stroke={OUT} strokeWidth={5} />
      {Array.from({length: 26}, (_, i) => (
        <ellipse key={i} cx={rand(i * 3) * 2000} cy={HZ + 40 + rand(i * 5) * 120 + (rand(i) > 0.5 ? 330 : 0)} rx={6 + rand(i * 7) * 12} ry={4 + rand(i * 9) * 5} fill="#5A3E30" opacity={0.6} />
      ))}
      {/* the asphalt */}
      <rect x={-200} y={700} width={2400} height={170} fill="#2A2840" />
      <rect x={-200} y={700} width={2400} height={170} fill="none" stroke={OUT} strokeWidth={6} />
      <line x1={-200} y1={712} x2={2200} y2={712} stroke="#E8DCC0" strokeWidth={5} opacity={0.7} />
      <line x1={-200} y1={858} x2={2200} y2={858} stroke="#E8DCC0" strokeWidth={5} opacity={0.7} />
      <line x1={-200} y1={785} x2={2200} y2={785} stroke="#F2E2B8" strokeWidth={8} strokeDasharray="80 60" />
    </g>
  );
};
export const S3: React.FC<{t: number}> = ({t}) => {
  const env = (a: number, d: number, amp: number) => (t >= a ? amp * Math.exp(-(t - a) / d) : 0);
  const amp = (t >= T.shake && t < T.crack + 0.4 ? 5 : 0) + env(T.crack, 0.3, 6) + env(T.drop, 0.4, 9);
  const sx = amp * noise1(t * 22, 3), sy = amp * noise1(t * 22, 9);
  const carX = moveTo(t, T.s3 - 0.4, 560, 720, 1.45, ease.out);
  const dip = t >= T.skid ? 3 * Math.sin(Math.PI * clamp01((t - T.skid) / 0.45)) : 0;
  const crackP = ease.out(clamp01((t - T.crack) / 0.35));
  const fall = move(t, T.drop, [0, 0], [60, 980], 0.75, ease.in);
  const fk = clamp01((t - T.drop) / 0.75);
  const tilt = ease.in(clamp01((t - 35.3) / 0.46));
  const flick = t >= T.shake && t < T.skid + 0.3 ? (Math.sin(t * 60) > 0.2 ? 1 : 0.35) : 1;
  const leftClip = `M-300 ${HZ - 40} L${CRK[0][0]} ${HZ - 40} L${poly(CRK)} L-300 1200 Z`;
  const rightClip = `M${CRK[0][0]} ${HZ - 40} L2300 ${HZ - 40} L2300 1200 L${poly([...CRK].reverse())} Z`;
  const g = uid('c2s3', 'clip');
  return (
    <g transform={`translate(${sx.toFixed(1)} ${sy.toFixed(1)}) ${zoomT(lerp(1, 1.35, tilt), 1350, 720)}`}>
      <NightSky t={t} id="c2s3sky" />
      <defs>
        <clipPath id={g + 'l'}><path d={leftClip} /></clipPath>
        <clipPath id={g + 'r'}><path d={rightClip} /></clipPath>
        <linearGradient id={g + 'v'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3A2240" />
          <stop offset="0.25" stopColor="#140A22" />
          <stop offset="1" stopColor="#05030F" />
        </linearGradient>
      </defs>
      {/* far dunes */}
      <path d={`M-200 ${HZ} Q300 ${HZ - 40} 700 ${HZ - 18} Q1200 ${HZ - 50} 1600 ${HZ - 20} Q1900 ${HZ - 34} 2200 ${HZ} Z`} fill="#4A3050" stroke={OUT} strokeWidth={4} />
      {/* the void behind the falling slab + the far crater wall */}
      <path d={`M${CRK[0][0] - 20} ${HZ} L2200 ${HZ} L2200 1200 L${CRK[0][0] - 20} 1200 Z`} fill={`url(#${g}v)`} />
      <path d={`M${CRK[0][0]} ${HZ + 4} L1400 ${HZ + 30} L1520 ${HZ + 20} L1680 ${HZ + 48} L1820 ${HZ + 30} L2200 ${HZ + 46} L2200 ${HZ + 90} L${CRK[0][0]} ${HZ + 70} Z`} fill="#6A4A3A" opacity={0.55} />
      {/* the ground: left stays, right DROPS */}
      <g clipPath={`url(#${g}l)`}><S3Ground id="l" /></g>
      {fk < 1 && (
        <g transform={`translate(${fall[0]} ${fall[1]}) rotate(${8 * fk} ${CRK[0][0]} ${HZ})`}>
          <g clipPath={`url(#${g}r)`}><S3Ground id="r" /></g>
        </g>
      )}
      {/* the crack races across the road */}
      {crackP > 0 && fk < 0.05 && <path d={'M' + poly(CRK)} fill="none" stroke={OUT} strokeWidth={9} strokeLinejoin="round" strokeDasharray={`${crackP * 640} 2000`} />}
      {fk > 0 && <path d={'M' + poly(CRK)} fill="none" stroke="#3A2418" strokeWidth={12} strokeLinejoin="round" />}
      {/* pebbles tumble off the new edge */}
      {t >= T.drop + 0.1 && [2, 3, 4, 5, 6, 7].map((ci, i) => {
        const at = T.drop + 0.1 + i * 0.09;
        const [px, py] = move(t, at, CRK[ci], [CRK[ci][0] + 40 + i * 12, CRK[ci][1] + 700], 0.9, ease.in);
        return t >= at && <circle key={i} cx={px} cy={py} r={7 + (i % 3) * 4} fill="#8A6040" stroke={OUT} strokeWidth={3} />;
      })}
      {/* the car skids to a stop */}
      <g transform={`rotate(${dip} ${carX + 300} 840)`}>
        <ellipse cx={carX} cy={846} rx={330} ry={26} fill="#000" opacity={0.4} />
        <g transform={`translate(${carX * 2} 0) scale(-1 1)`}><Pic src={EL('white-desert-suv')} x={carX} y={630} h={420} ar={AR.suv} id="c2s3suv" filter="drop-shadow(0 8px 6px rgba(0,0,0,0.5))" /></g>
        <Glow x={carX + 300} y={700} rx={260} ry={110} color="#FFF2C0" o={0.6 * flick} id="c2s3hl" blend />
      </g>
      {t >= T.skid && [0, 1, 2, 3, 4].map((i) => {
        const e = t - T.skid - i * 0.05;
        if (e < 0 || e > 1.3) return null;
        const k = ease.out(clamp01(e / 1));
        return <circle key={i} cx={carX - 260 + i * 40 - k * 120} cy={810 - k * (60 + i * 14)} r={26 + k * 50} fill="#E8D2B0" stroke={OUT} strokeWidth={3} opacity={0.7 * (1 - clamp01((e - 0.4) / 0.9))} />;
      })}
      {t >= T.skid && <path d={`M${carX - 520} 828 L${carX - 260} 826 M${carX - 480} 846 L${carX - 230} 844`} stroke="#141022" strokeWidth={10} strokeLinecap="round" opacity={0.7} />}
    </g>
  );
};

// ================================================================= S4 · 35.76 · «حفرة عَرْضها تقريبًا 2 كيلومتر، وعمقها حوالي 250 متر»
const RIM4 = {at: T.s4, dur: 5.1, from: {x: 0.5, y: 0.5, s: 1.12}, to: {x: 0.5, y: 0.5, s: 1.0}};
export const S4: React.FC<{t: number}> = ({t}) => {
  const cam = plateCam(t, RIM4.at, RIM4.dur, RIM4.from, RIM4.to);
  const a = cam.pt(0.06, 0.405), b = cam.pt(0.94, 0.405);
  const v1 = cam.pt(0.69, 0.31), v2 = cam.pt(0.69, 0.6);
  const bowl = cam.pt(0.5, 0.55);
  const suv = cam.pt(0.15, 0.86), drv = cam.pt(0.21, 0.87);
  cueSfx('whoosh', 'c2-s4-w', t >= T.width && t < T.width + 0.3, 960, {at: T.width, hit: 0.25, gain: 0.6});
  cueSfx('whoosh', 'c2-s4-d', t >= T.depth && t < T.depth + 0.3, v1[0], {at: T.depth, hit: 0.25, gain: 0.6});
  return (
    <g>
      <PlateWorld t={t} src={BG('wahbah-rim')} id="c2rim4" look="natural" at={RIM4.at} dur={RIM4.dur} from={RIM4.from} to={RIM4.to} />
      <PlateFx t={t} kind="dust" density={0.8} seed={3} color="#F2D2A0" />
      <RevealRing t={t} at={T.hole} x={bowl[0]} y={bowl[1]} r={460} />
      <Pic src={EL('white-desert-suv')} x={suv[0]} y={suv[1] - 30 * cam.s} h={60 * cam.s} ar={AR.suv} id="c2s4suv" />
      <Driver x={drv[0]} y={drv[1]} s={0.18 * cam.s} t={t} id="c2s4drv" />
      <MLine a={a} b={b} p={(t - T.width) / 0.6} />
      {t >= T.km && <NPill text="تقريبًا 2 كيلومتر" x={960} y={a[1] - 64} size={54} kind="gold" id="c2s4km" p={(t - T.km) / 0.3} />}
      <MLine a={v1} b={v2} p={(t - T.depth) / 0.5} />
      {t >= T.m250 && <NPill text="حوالي 250 متر" x={v1[0] + 250} y={(v1[1] + v2[1]) / 2 + 30} size={54} kind="gold" id="c2s4m" p={(t - T.m250) / 0.3} />}
    </g>
  );
};

// ================================================================= S5 ★ · 40.78 · «لو حطيت فيها برج فيه 80 دور تقريبًا، ما بيطلع راسه منها»
const SURF = 300, FLOOR = 950;
const LW = jag(440, SURF, 560, FLOOR, 9, 46, 21), RW = jag(1400, FLOOR, 1520, SURF, 9, 46, 22);
const GROUND5 = `M-400 ${SURF} L${poly(LW)} L${poly(RW)} L2400 ${SURF} L2400 1400 L-400 1400 Z`;
const BOWL5 = `M${poly(LW)} L${poly(RW)} Z`;
const TW = {x: 960, h: 600};
export const S5: React.FC<{t: number}> = ({t}) => {
  const g = uid('c2s5', 'x');
  const cam = keyAt(t, [
    {at: T.s5, cx: 960, cy: 600, z: 1.0},
    {at: T.unhook, cx: 960, cy: 560, z: 1.04},
    {at: T.head - 0.1, cx: 940, cy: 430, z: 1.15},
  ], ['cx', 'cy', 'z']);
  const bot = t < T.tower - 0.15 ? move(t, T.s5 - 0.3, [0, -40], [0, 480], 0.9, ease.out)[1] : move(t, T.tower - 0.15, [0, 480], [0, FLOOR], 1.0, ease.inOut)[1];
  const top = bot - TW.h;
  const lit = Math.round(80 * clamp01((t - T.floors) / 0.45));
  const cableEnd = t < T.unhook ? top + 40 : move(t, T.unhook, [0, top + 40], [0, -260], 0.45, ease.in)[1];
  const rim = ease.inOut(clamp01((t - T.unhook) / 0.55));
  const pay = t >= T.head ? ease.out(clamp01((t - T.head) / 0.35)) : 0;
  const lean = t >= T.head - 0.15 ? 16 * ease.inOut(clamp01((t - T.head + 0.15) / 0.5)) : 0;
  const puff = t >= T.land ? clamp01((t - T.land) / 0.9) : 0;
  for (let i = 0; i < 4; i++) cueSfx('tick', `c2-s5-fl${i}`, t >= T.floors + i * 0.11 && t < T.floors + i * 0.11 + 0.1, 960, {at: T.floors + i * 0.11, hit: 0.02, gain: 0.6});
  return (
    <g transform={camT(cam.cx, cam.cy, cam.z)}>
      <g transform="translate(0 0)">
        <rect x={-600} y={-700} width={3200} height={2600} fill="#120830" />
      </g>
      <NightSky t={t} id="c2s5sky" />
      <defs>
        <linearGradient id={g + 'b'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2A1A4A" />
          <stop offset="1" stopColor="#140A26" />
        </linearGradient>
        <clipPath id={g + 'c'}><path d={GROUND5} /></clipPath>
      </defs>
      {/* the air inside the bowl */}
      <path d={BOWL5} fill={`url(#${g}b)`} />
      {/* the cut ground: strata */}
      <g clipPath={`url(#${g}c)`}>
        {[['#C89A62', SURF - 10, 160], ['#A87448', SURF + 150, 170], ['#8A5A38', SURF + 320, 200], ['#6A4030', SURF + 520, 900]].map(([c, y, hh], i) => (
          <rect key={i} x={-400} y={y as number} width={2800} height={hh as number} fill={c as string} />
        ))}
        {Array.from({length: 26}, (_, i) => (
          <ellipse key={i} cx={rand(i * 3 + 1) * 1920} cy={SURF + 30 + rand(i * 7) * 700} rx={8 + rand(i) * 16} ry={5 + rand(i * 2) * 7} fill="#4A2A1E" opacity={0.55} />
        ))}
        {/* gullies on the walls */}
        {LW.slice(1, -1).map((p, i) => <path key={'l' + i} d={`M${p[0]} ${p[1]} l-${60 + i * 6} ${40 + rand(i) * 30}`} stroke="#3A2018" strokeWidth={6} strokeLinecap="round" opacity={0.7} />)}
        {RW.slice(1, -1).map((p, i) => <path key={'r' + i} d={`M${p[0]} ${p[1]} l${60 + i * 6} ${40 + rand(i + 9) * 30}`} stroke="#3A2018" strokeWidth={6} strokeLinecap="round" opacity={0.7} />)}
      </g>
      <path d={GROUND5} fill="none" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M-400 ${SURF + 6} L${LW[0][0]} ${SURF + 6} M${RW[RW.length - 1][0]} ${SURF + 6} L2400 ${SURF + 6}`} stroke="#F2C890" strokeWidth={8} opacity={0.7} />
      {/* the white salt floor */}
      <path d={`M${LW[LW.length - 1][0] - 10} ${FLOOR - 4} Q960 ${FLOOR - 26} ${RW[0][0] + 10} ${FLOOR - 4} L${RW[0][0] + 20} ${FLOOR + 30} L${LW[LW.length - 1][0] - 20} ${FLOOR + 30} Z`} fill="#F4F8FF" stroke={OUT} strokeWidth={6} />
      <Glow x={960} y={FLOOR - 10} rx={480} ry={60} color="#FFFFFF" o={0.35} id="c2s5salt" />
      {/* the depth measure on the right wall */}
      <MLine a={[1680, SURF]} b={[1680, FLOOR]} p={1} />
      <NPill text="حوالي 250 متر" x={1490} y={700} size={50} kind="gold" id="c2s5m" />
      {/* the car + driver on the rim */}
      <Pic src={EL('white-desert-suv')} x={240} y={SURF - 34} h={68} ar={AR.suv} id="c2s5suv" />
      <Driver x={390} y={SURF} s={0.27} t={t} id="c2s5drv" rot={lean} pose={t >= T.head ? 'shock' : 'idle'} />
      <Glow x={TW.x} y={bot - 300} rx={420} ry={420} color="#FFD27A" o={0.3 + 0.25 * clamp01((t - T.floors) / 0.45)} id="c2s5tg" />
      {/* the cables */}
      {t < T.unhook + 0.5 && [-110, 110].map((dx, i) => (
        <g key={i}>
          <line x1={TW.x + dx * 0.6} y1={-300} x2={TW.x + dx * 0.4} y2={cableEnd} stroke={GOLD} strokeWidth={18} opacity={0.25} />
          <line x1={TW.x + dx * 0.6} y1={-300} x2={TW.x + dx * 0.4} y2={cableEnd} stroke="#FFE69A" strokeWidth={6} />
        </g>
      ))}
      {/* the skyscraper */}
      <Pic src={EL('skyscraper')} x={TW.x} y={top + TW.h / 2} h={TW.h} ar={AR.tower} id="c2s5tower" glow="#FFD27A" />
      {lit > 0 && (
        <g style={{mixBlendMode: 'screen'}}>
          {Array.from({length: lit}, (_, i) => (
            <rect key={i} x={TW.x - 92} y={bot - 34 - i * 6.6} width={184} height={3} fill="#FFE27A" opacity={0.45} />
          ))}
        </g>
      )}
      {/* the landing puff */}
      {puff > 0 && puff < 1 && [-1, 1].map((d) => [0, 1, 2].map((i) => (
        <circle key={`${d}${i}`} cx={TW.x + d * (150 + i * 70) * (0.6 + puff)} cy={FLOOR - 20 - i * 10} r={24 + puff * 36} fill="#F4F0FA" stroke={OUT} strokeWidth={3} opacity={0.8 * (1 - puff)} />
      )))}
      {t >= T.floors && <NPill text="80 دور" x={560} y={620} size={60} kind="gold" id="c2s5dor" p={(t - T.floors) / 0.3} />}
      {/* the rim line + the gap */}
      {rim > 0 && <line x1={-200} y1={SURF} x2={lerp(-200, 2120, rim)} y2={SURF} stroke={GOLD} strokeWidth={7} strokeDasharray="26 18" />}
      {pay > 0 && (
        <g opacity={pay}>
          <path d={`M${TW.x + 150} ${SURF + 4} l22 0 l0 ${top - SURF - 8} l-22 0`} fill="none" stroke={OUT} strokeWidth={12} strokeLinejoin="round" />
          <path d={`M${TW.x + 150} ${SURF + 4} l22 0 l0 ${top - SURF - 8} l-22 0`} fill="none" stroke={GOLD} strokeWidth={6} strokeLinejoin="round" />
        </g>
      )}
      {t >= T.land && <circle cx={TW.x} cy={top + 6} r={10} fill={RED} stroke={OUT} strokeWidth={3} opacity={Math.sin(t * 7) > 0 ? 1 : 0.25} />}
      {t >= T.land && <Glow x={TW.x} y={top + 6} rx={34} color={RED} o={Math.sin(t * 7) > 0 ? 0.8 : 0.15} id="c2s5bc" />}
      <RevealRing t={t} at={T.head} x={TW.x} y={top + 30} r={150} boom={false} />
    </g>
  );
};

// ================================================================= S6 · 45.38 · «وهذا مو الغريب بس. لما تِطِلّ تحت، تشوف أرضيتها بيضاء ناصعة، كأن أحد فرش ثلج في نُص الصحراء»
const R6a = {at: T.s6, dur: T.back - T.s6, from: {x: 0.5, y: 0.5, s: 1.0}, to: {x: 0.5, y: 0.62, s: 1.3}};
const R6b = {at: T.back, dur: 0.6, from: R6a.to, to: {x: 0.5, y: 0.58, s: 1.18}};
export const S6: React.FC<{t: number}> = ({t}) => {
  const R = t < T.back ? R6a : R6b;
  const cam = plateCam(t, R.at, R.dur, R.from, R.to);
  const [sx, sy] = cam.pt(0.5, 0.6);
  const rx = 0.23 * W * cam.s, ry = 0.09 * H * cam.s;
  const g = uid('c2s6', 'x');
  const glint = ease.inOut(clamp01((t - T.glint) / 0.7));
  const ghost = clamp01((t - T.s6) / 0.6);
  const walkX = moveTo(t, T.lean - 0.1, 330, 600, 0.8);
  const walking = t >= T.lean - 0.1 && t < T.lean + 0.7;
  const leanR = t >= T.lean + 0.6 ? -10 * ease.inOut(clamp01((t - T.lean - 0.6) / 0.4)) : 0;
  const drop = move(t, T.tilt, [0, 0], [0, 300], 0.9)[1];
  const white = t >= T.white ? ease.out(clamp01((t - T.white) / 0.5)) : 0;
  const flake = popRef(clamp01((t - T.snow) / 0.3));
  cueSfx('sparkle', 'c2-s6-glint', t >= T.glint && t < T.glint + 0.3, sx, {at: T.glint, hit: 0.3, gain: 0.7});
  cueSfx('sparkle', 'c2-s6-white', t >= T.white && t < T.white + 0.3, sx, {at: T.white, hit: 0.2});
  cueSfx('pop', 'c2-s6-flake', t >= T.snow && t < T.snow + 0.3, sx, {at: T.snow, hit: 0.125});
  return (
    <g>
      <PlateWorld t={t} src={BG('wahbah-rim')} id="c2rim6" look="natural" at={R.at} dur={R.dur} from={R.from} to={R.to} />
      <defs><clipPath id={g}><ellipse cx={sx} cy={sy} rx={rx} ry={ry} /></clipPath></defs>
      {/* the S5 tower as a ghost leaving the bowl */}
      {ghost < 1 && <Pic src={EL('skyscraper')} x={sx} y={sy - 280 * cam.s - ghost * 160} h={560 * cam.s} ar={AR.tower} o={0.55 * (1 - ghost)} id="c2s6ghost" />}
      {/* the glint sweeping the salt */}
      {glint > 0 && glint < 1 && (
        <g clipPath={`url(#${g})`} style={{mixBlendMode: 'screen'}}>
          <path d={`M${sx - rx * 1.4 + glint * rx * 2.8} ${sy - ry * 1.5} l90 0 l-120 ${ry * 3} l-90 0 Z`} fill="#FFFFFF" opacity={0.7} />
        </g>
      )}
      {/* the floor blooms white */}
      <Glow x={sx} y={sy} rx={rx * 1.25} ry={ry * 1.6} color="#FFFFFF" o={0.7 * white} id="c2s6w" blend />
      {white > 0 && Array.from({length: 9}, (_, i) => {
        const tw = 0.5 + 0.5 * Math.sin(t * 4 + i * 1.7);
        return <Sparkle key={i} x={sx + (rand(i * 3) - 0.5) * rx * 1.6} y={sy + (rand(i * 7) - 0.5) * ry * 1.3} r={14 * tw * white} o={tw * white} color="#FFFFFF" />;
      })}
      {t >= T.snow && (
        <g>
          <defs><clipPath id={g + "s"}><ellipse cx={sx} cy={sy - ry * 1.6} rx={rx * 2.05} ry={ry * 3.4} /></clipPath></defs>
          <g clipPath={`url(#${g}s)`}><PlateFx t={t} kind="snow" density={1.4} seed={8} /></g>
        </g>
      )}
      {t >= T.snow && (
        <g transform={`translate(${sx} ${sy - 150}) scale(${flake.s})`} opacity={flake.o}>
          <Snowflake x={0} y={Math.sin(t * 2) * 8} r={82} rot={(t - T.snow) * 20} />
        </g>
      )}
      {t >= T.snow + 0.15 && <NPill text="ثلج" x={sx} y={sy - 10} size={54} kind="white" id="c2s6ice" p={(t - T.snow - 0.15) / 0.3} />}
      {/* the driver walks to the edge and leans over */}
      {drop < 299 && <Driver x={walkX} y={1010 + drop} s={1.0} t={t} id="c2s6drv" pose={walking ? 'walk' : 'idle'} rot={leanR} />}
    </g>
  );
};

// ================================================================= S7 · 52.6 · «وهو طبعًا مو ثلج، هذي بلورات ملحية بيضاء مغطية القاع كله»
const CLUSTER: [number, number, number][] = [[960, 660, 78], [860, 690, 58], [1070, 700, 62], [780, 650, 44], [1150, 640, 48], [910, 600, 40], [1020, 590, 46], [700, 700, 36], [1230, 700, 40], [960, 740, 50], [1110, 760, 34], [820, 760, 38]];
const CARPET = Array.from({length: 140}, (_, i) => {
  const a = rand(i * 3.1) * Math.PI * 2, d = 260 + Math.sqrt(rand(i * 7.7)) * 1500;
  return {x: 960 + Math.cos(a) * d * 1.3, y: 680 + Math.sin(a) * d * 0.55, a: 30 + rand(i * 5.3) * 40, d};
});
export const S7: React.FC<{t: number}> = ({t}) => {
  const g = uid('c2s7', 'x');
  const z = lerp(1, 0.66, ease.inOut(clamp01((t - T.spread) / 0.8)));
  const R = t >= T.spread ? lerp(200, 2000, ease.out(clamp01((t - T.spread) / 1.0))) : 0;
  const slam = t >= T.notSnow ? pressIn(clamp01((t - T.notSnow) / 0.165)) : null;
  const shat = clamp01((t - T.notSnow - 0.25) / 0.7);
  cueSfx('thump', 'c2-s7-x', t >= T.notSnow && t < T.notSnow + 0.2, 960, {at: T.notSnow, hit: 0.05});
  CLUSTER.forEach((_, i) => cueSfx('tick', `c2-s7-c${i}`, i < 6 && t >= T.cryst + i * 0.09 && t < T.cryst + i * 0.09 + 0.1, 900 + i * 30, {at: T.cryst + i * 0.09, hit: 0.06, gain: 0.6}));
  cueSfx('sparkle', 'c2-s7-sweep', t >= T.spread && t < T.spread + 0.3, 960, {at: T.spread, hit: 0.3});
  const sweep = ((t - T.cryst) % 3.5) / 0.9;
  const notO = 1 - clamp01((t - T.cryst + 0.1) / 0.25);
  const glowF = {filter: "drop-shadow(0 0 8px #BFF6FF) drop-shadow(0 0 24px #57D9FAAA)"};
  return (
    <g>
    <g transform={zoomT(z, 960, 640)}>
      <defs>
        <radialGradient id={g} cx="0.5" cy="0.5" r="0.7">
          <stop offset="0" stopColor="#2E2266" />
          <stop offset="0.55" stopColor="#170F40" />
          <stop offset="1" stopColor="#07041A" />
        </radialGradient>
      </defs>
      <rect x={-1800} y={-1200} width={5600} height={3600} fill={`url(#${g})`} />
      {/* the dark crater floor: salt grit + rock grains */}
      {Array.from({length: 70}, (_, i) => (
        <ellipse key={i} cx={-900 + rand(i * 2.3) * 3700} cy={-400 + rand(i * 4.1) * 2200} rx={5 + rand(i) * 16} ry={3 + rand(i * 3) * 7} fill={i % 3 ? "#4A3C86" : "#6A5AA8"} opacity={0.6} />
      ))}
      <Glow x={960} y={620} rx={620} ry={300} color="#7FD8FF" o={0.22 + 0.2 * clamp01((t - T.cryst) / 0.6)} id="c2s7l" />
      {/* the snowflake — struck, then shattered */}
      {shat < 1 && <g style={glowF}><Snowflake x={960} y={430 + Math.sin(t * 2) * 8} r={120} rot={(t - T.s7) * 14} o={1 - shat} /></g>}
      {shat > 0 && shat < 1 && Array.from({length: 10}, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        const k = ease.out(shat);
        return <Crystal key={i} x={960 + Math.cos(a) * 220 * k} y={430 + Math.sin(a) * 160 * k + shat * shat * 260} a={16} k={1 - shat * 0.6} seed={i} />;
      })}
      {slam && shat < 1 && (
        <g transform={`translate(960 430) scale(${slam.s})`} opacity={slam.o * (1 - shat)}>
          <Mark kind="cross" x={0} y={0} r={110} />
        </g>
      )}
      {/* the crystal carpet (spreads on «القاع كله») */}
      <g style={glowF}>
        {CARPET.map((c, i) => (R > c.d ? <Crystal key={"p" + i} x={c.x} y={c.y} a={c.a} k={popRef(clamp01((R - c.d) / 260)).s} seed={i + 40} t={t} /> : null))}
      </g>
      {/* the cluster grows up from the floor — hero finish: glow, light sweep, twinkles */}
      <g style={glowF}>
        {[...CLUSTER].sort((a, b) => a[1] - b[1]).map(([x, y, a], i) => {
          const at = T.cryst + i * 0.09;
          if (t < at) return null;
          const q = popRef(clamp01((t - at) / 0.3));
          return <Crystal key={i} x={960 + (x - 960) * 1.7} y={640 + (y - 640) * 1.7} a={a * 1.7} k={q.s} seed={i + 3} t={t} />;
        })}
      </g>
      {t >= T.cryst + 0.4 && sweep < 1 && (
        <g style={{mixBlendMode: "screen"}} opacity={Math.sin(Math.PI * sweep) * 0.5}>
          <path d={`M${lerp(560, 1360, sweep)} 380 l70 0 l-160 520 l-70 0 Z`} fill="#FFFFFF" />
        </g>
      )}
      {t >= T.cryst && [0, 1, 2, 3, 4, 5].map((i) => {
        const tw = Math.max(0, Math.sin(t * 3.1 + i * 1.9));
        return <Sparkle key={i} x={720 + rand(i * 3) * 480} y={480 + rand(i * 5) * 320} r={22 * tw} o={tw} color="#FFFFFF" />;
      })}
    </g>
      {t >= T.notSnow + 0.1 && notO > 0 && <g opacity={notO}><NPill text="مو ثلج" x={960} y={630} size={56} kind="red" id="c2s7no" p={(t - T.notSnow - 0.1) / 0.3} /></g>}
      {t >= T.salt && <NPill text="بلورات ملحية" x={960} y={300} size={60} kind="white" id="c2s7p" p={(t - T.salt) / 0.3} />}
    </g>
  );
};

// ================================================================= S8 · 57.3 · «هذي فوّهة الوعبة، تبعد عن الطائف تقريبًا 250 كيلو باتجاه الشمال الشرقي»
const REG8: [[number, number], [number, number]] = [[37.5, 19.5], [44.5, 25]];
const PJ8 = nightProj(REG8, W, H, 0, 0);
const WAH = PJ8(41.14, 22.9) as P2, TAIF = PJ8(40.42, 21.27) as P2, KSA = PJ8(43.2, 24.1) as P2;
export const S8: React.FC<{t: number}> = ({t}) => {
  const mid: P2 = [(WAH[0] + TAIF[0]) / 2, (WAH[1] + TAIF[1]) / 2];
  const z = lerp(1, 1.1, ease.inOut(clamp01((t - T.s8) / 6)));
  const pinY = move(t, T.pin, [0, -260], [0, 0], 0.45, ease.out)[1];
  const disc = popRef(clamp01((t - T.pin - 0.25) / 0.3));
  const rp = ease.inOut(clamp01((t - T.route) / 0.8));
  const C: P2 = [mid[0] + 90, mid[1] - 30];
  const qp = (k: number): P2 => [(1 - k) ** 2 * TAIF[0] + 2 * (1 - k) * k * C[0] + k * k * WAH[0], (1 - k) ** 2 * TAIF[1] + 2 * (1 - k) * k * C[1] + k * k * WAH[1]];
  const d = 'M' + poly(Array.from({length: 31}, (_, i) => qp((i / 30) * rp)));
  const spin = t >= T.ne ? 1 - ease.out(clamp01((t - T.ne) / 1.0)) : 1;
  const comp = popRef(clamp01((t - T.ne) / 0.3));
  const taif = popRef(clamp01((t - T.taif) / 0.3));
  cueSfx('thump', 'c2-s8-pin', t >= T.pin && t < T.pin + 0.3, WAH[0], {at: T.pin, hit: 0.4});
  cueSfx('whoosh', 'c2-s8-route', t >= T.route && t < T.route + 0.3, mid[0], {at: T.route, hit: 0.4, gain: 0.7});
  cueSfx('tick', 'c2-s8-ne', t >= T.ne && t < T.ne + 0.3, 1650, {at: T.ne, hit: 0.8});
  return (
    <g>
      <NightSky t={t} id="c2s8sky" />
      <g transform={zoomT(z, mid[0], mid[1])}>
        <NightMap t={t} id="c2s8map" mode="neon" neon={CYAN} region={REG8} min={2}
          areas={[{countries: ['Sudan', 'Egypt', 'Eritrea'], fill: '#0A1238', outline: '#3A4C8A'}, {countries: ['Saudi Arabia'], fill: '#4A2E86'}]} />
        <NPill text="السعودية" x={KSA[0]} y={KSA[1]} size={50} kind="white" id="c2s8ksa" />
        {rp > 0 && (
          <g fill="none" strokeLinecap="round">
            <path d={d} stroke={OUT} strokeWidth={16} strokeDasharray="0.1 26" />
            <path d={d} stroke={GOLD} strokeWidth={10} strokeDasharray="0.1 26" />
          </g>
        )}
        {t >= T.route + 0.4 && <NPill text="تقريبًا 250 كيلو" x={mid[0] + 330} y={mid[1] + 40} size={54} kind="gold" id="c2s8km" p={(t - T.route - 0.4) / 0.3} />}
        {t >= T.taif && (
          <g transform={`translate(${TAIF[0]} ${TAIF[1]}) scale(${taif.s})`} opacity={taif.o}>
            <circle r={22} fill="#FFFFFF" stroke={OUT} strokeWidth={6} />
          </g>
        )}
        {t >= T.taif + 0.1 && <NPill text="الطائف" x={TAIF[0] - 160} y={TAIF[1] + 20} size={52} kind="white" id="c2s8taif" p={(t - T.taif - 0.1) / 0.3} />}
        {t >= T.pin && <Pin x={WAH[0]} y={WAH[1] + pinY} />}
        {t >= T.pin + 0.25 && (
          <g transform={`translate(${WAH[0] - 190} ${WAH[1] - 150}) scale(${disc.s})`} opacity={disc.o}>
            <circle r={88} fill={GOLD} opacity={0.25} />
            <circle r={74} fill="#160C2C" stroke={OUT} strokeWidth={7} />
            <circle r={66} fill="none" stroke={GOLD} strokeWidth={5} />
            <Pic src={EL('wahbah-crater-tile')} x={0} y={0} h={86} ar={AR.tile} id="c2s8tile" />
          </g>
        )}
        {t >= T.pin + 0.35 && <NPill text="فوّهة الوعبة" x={WAH[0]} y={WAH[1] - 160 - 120} size={54} kind="gold" id="c2s8name" p={(t - T.pin - 0.35) / 0.3} />}
      </g>
      {/* compass rose (no letters), its north-east needle glowing along the route */}
      {t >= T.ne && (
        <g transform={`translate(1640 800) scale(${comp.s}) rotate(${spin * 300})`} opacity={comp.o}>
          <circle r={96} fill="#160C2C" stroke={OUT} strokeWidth={8} />
          <circle r={86} fill="none" stroke={GOLD} strokeWidth={4} />
          {[0, 90, 180, 270].map((a) => <path key={a} d="M0 -80 L14 0 L-14 0 Z" transform={`rotate(${a})`} fill="#E8E2F8" stroke={OUT} strokeWidth={4} />)}
          <Glow x={34} y={-34} rx={60} color={GOLD} o={1 - spin} id="c2s8ne" />
          <path d="M0 -92 L16 0 L-16 0 Z" transform="rotate(45)" fill={GOLD} stroke={OUT} strokeWidth={5} />
          <circle r={12} fill={GOLD} stroke={OUT} strokeWidth={4} />
        </g>
      )}
    </g>
  );
};

// ================================================================= S9 / S11 · the old crater rim (drawn) — long ago
const OldRim: React.FC<{t: number; dim?: number; id: string}> = ({t, dim = 0, id}) => {
  const g = uid('c2old', id);
  const rimPts = jag(-100, 690, 2020, 690, 16, 30, 31);
  return (
    <g>
      <defs>
        <linearGradient id={g + 'g'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B4865A" />
          <stop offset="1" stopColor="#6A4632" />
        </linearGradient>
        <radialGradient id={g + 'b'} cx="0.5" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#1A0E24" />
          <stop offset="1" stopColor="#3A2230" />
        </radialGradient>
      </defs>
      <path d={`M${poly(rimPts)} L2020 1200 L-100 1200 Z`} fill={`url(#${g}g)`} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      {/* the bowl seen from its edge */}
      <path d="M720 1200 Q780 790 1140 770 Q1500 790 1560 1200 Z" fill={`url(#${g}b)`} stroke={OUT} strokeWidth={7} />
      <ellipse cx={1140} cy={1010} rx={320} ry={64} fill="#EDEAF6" stroke={OUT} strokeWidth={5} />
      <Glow x={1140} y={1000} rx={360} ry={90} color="#FFFFFF" o={0.4} id={id + 'w'} />
      {Array.from({length: 12}, (_, i) => (
        <path key={i} d={`M${120 + i * 160 + rand(i) * 40} ${790 + rand(i * 3) * 120} l${18 + rand(i) * 20} -14 l${20} 12 Z`} fill="#8A5E3E" stroke={OUT} strokeWidth={4} />
      ))}
      {dim > 0 && <rect x={-200} y={600} width={2400} height={700} fill="#0A0518" opacity={dim} />}
    </g>
  );
};
/** time-lapse star trails around a pole */
const StarTrails: React.FC<{t: number; at: number; k: number}> = ({t, at, k}) => {
  if (k <= 0) return null;
  const sweep = Math.min(70, (t - at) * 40);
  return (
    <g opacity={k} fill="none" strokeLinecap="round">
      {Array.from({length: 26}, (_, i) => {
        const r = 120 + rand(i * 3) * 900, a0 = rand(i * 7) * 360;
        const a1 = a0 + sweep;
        const p = (a: number): P2 => [1500 + r * Math.cos((a * Math.PI) / 180), 60 + r * Math.sin((a * Math.PI) / 180)];
        const [x0, y0] = p(a0), [x1, y1] = p(a1);
        return <path key={i} d={`M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`} stroke="#E8E0FF" strokeWidth={2 + rand(i) * 2} opacity={0.55} />;
      })}
    </g>
  );
};
const TABLET9 = {x: 600, y: 270, w: 760, h: 300};
export const S9: React.FC<{t: number}> = ({t}) => {
  const pan = moveTo(t, T.s9, 0, -70, 4.0);
  const walkers = [{x: 280, role: 'arabMan' as const, d: 0}, {x: 470, role: 'arabWoman' as const, d: 0.12}, {x: 650, role: 'arabMan' as const, d: 0.24}];
  const [mx, my] = move(t, T.meteor - 0.25, [2000, -140], [1140, 900], 0.8, ease.in);
  const mk = clamp01((t - T.meteor + 0.25) / 0.8);
  const hitE = t >= T.hit ? clamp01((t - T.hit) / 0.8) : 0;
  const sh = shakeAt(t, T.hit, 10, 0.3, 4);
  const lantern = 0.8 + 0.2 * Math.sin(t * 9);
  return (
    <g transform={`translate(${sh[0]} ${sh[1]})`}>
      <NightSky t={t} id="c2s9sky" />
      <StarTrails t={t} at={T.s9} k={1} />
      <g transform={`translate(${pan} 0)`}>
        <OldRim t={t} id="s9" />
        {walkers.map((w, i) => {
          const at = T.people + w.d;
          if (t < at - 0.05) return null;
          const x = moveTo(t, at, w.x - 520, w.x, 1.0);
          const walking = t < at + 1.0;
          const pose = walking ? 'walk' : i === 0 && t >= T.think ? 'up' : t >= T.hit ? 'shock' : 'idle';
          return (
            <g key={i}>
              <ellipse cx={x} cy={884} rx={60} ry={12} fill="#000" opacity={0.35} />
              <StoryPerson x={x} y={880} s={0.8} t={t} id={`c2s9p${i}`} role={w.role} rim={GOLD} pose={pose} prop={i === 2 ? 'cane' : undefined} />
              {i === 0 && <Glow x={x + 60} y={720} rx={70} color="#FFC860" o={lantern} id="c2s9lan" />}
              {i === 0 && <circle cx={x + 60} cy={720} r={16} fill="#FFE8A0" stroke={OUT} strokeWidth={4} />}
            </g>
          );
        })}
      </g>
      {/* the meteor — a belief, drawn translucent with a dashed outline */}
      {mk > 0 && hitE === 0 && (
        <g>
          <Pic src={EL('flaming-meteor')} x={mx} y={my} h={230} ar={AR.meteor} o={0.6} rot={-20} id="c2s9met" glow="#FFB347" />
          <circle cx={mx} cy={my} r={140} fill="none" stroke={GOLD} strokeWidth={5} strokeDasharray="18 14" opacity={0.8} />
        </g>
      )}
      {hitE > 0 && hitE < 1 && (
        <g>
          <circle cx={1140} cy={900} r={80 + hitE * 420} fill="none" stroke={GOLD} strokeWidth={8} strokeDasharray="22 16" opacity={1 - hitE} />
          <ellipse cx={1140} cy={910} rx={200 + hitE * 500} ry={50 + hitE * 120} fill="#E8D2B0" opacity={0.5 * (1 - hitE)} />
          <Glow x={1140} y={890} rx={300} color="#FFD27A" o={1 - hitE} id="c2s9flash" />
        </g>
      )}
      <RuleTablet t={t} id="c2-rule9" x={TABLET9.x} y={TABLET9.y} w={TABLET9.w} h={TABLET9.h} text={GLOBE.stations[0].rule.front} textSize={74} at={T.rule} />
      {/* old-time grade */}
      <rect x={-50} y={-50} width={2020} height={1180} fill="#D8A060" opacity={0.12} style={{mixBlendMode: 'soft-light'}} />
    </g>
  );
};

// ================================================================= S10 · 67.45 · «لأن شكلها دائري ومرتب بشكل غريب» — top-down
export const S10: React.FC<{t: number}> = ({t}) => {
  const g = uid('c2s10', 'x');
  const z = lerp(0.88, 1.0, ease.out(clamp01((t - T.s10) / 0.9)));
  const cp = ease.inOut(clamp01((t - T.circle) / 0.5));
  const R = 340;
  const ang = -90 + cp * 360;
  const pen: P2 = [960 + R * Math.cos((ang * Math.PI) / 180), 540 + R * Math.sin((ang * Math.PI) / 180)];
  const cross = popRef(clamp01((t - T.cross) / 0.3));
  const ap = ease.inOut(clamp01((t - T.odd) / 0.5));
  const q = popRef(clamp01((t - T.odd - 0.2) / 0.3));
  const arrowEnd: P2 = [lerp(1700, 1010, ap), lerp(110, 480, ap)];
  cueSfx('swish', 'c2-s10-pen', t >= T.circle && t < T.circle + 0.3, 960, {at: T.circle, hit: 0.3});
  cueSfx('ding', 'c2-s10-x', t >= T.cross && t < T.cross + 0.3, 960, {at: T.cross, hit: 0.1, gain: 0.7});
  cueSfx('pop', 'c2-s10-q', t >= T.odd + 0.2 && t < T.odd + 0.5, 1200, {at: T.odd + 0.2, hit: 0.125});
  return (
    <g transform={zoomT(z, 960, 540)}>
      <defs>
        <radialGradient id={g + 'f'}>
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#D8D2EE" />
        </radialGradient>
      </defs>
      <rect x={-600} y={-400} width={3100} height={1900} fill="#6A4A48" />
      {Array.from({length: 70}, (_, i) => (
        <ellipse key={i} cx={-400 + rand(i * 2.7) * 2700} cy={-300 + rand(i * 5.9) * 1700} rx={10 + rand(i) * 30} ry={6 + rand(i * 3) * 14} fill={i % 3 ? '#7E5A52' : '#55383A'} opacity={0.7} />
      ))}
      <circle cx={960} cy={540} r={R + 30} fill="#8A6250" stroke={OUT} strokeWidth={8} />
      <circle cx={960} cy={540} r={R} fill="#3A2232" stroke={OUT} strokeWidth={6} />
      {Array.from({length: 36}, (_, i) => {
        const a = (i / 36) * Math.PI * 2 + rand(i) * 0.08;
        return <line key={i} x1={960 + Math.cos(a) * 205} y1={540 + Math.sin(a) * 205} x2={960 + Math.cos(a) * (R - 6)} y2={540 + Math.sin(a) * (R - 6)} stroke={i % 2 ? '#5A3A40' : '#24141E'} strokeWidth={8} strokeLinecap="round" />;
      })}
      <circle cx={960} cy={540} r={200} fill={`url(#${g}f)`} stroke={OUT} strokeWidth={6} />
      <Glow x={960} y={540} rx={260} color="#FFFFFF" o={0.3} id="c2s10w" />
      {/* the compass pen draws a perfect circle */}
      {cp > 0 && (
        <g>
          <circle cx={960} cy={540} r={R + 12} fill="none" stroke={GOLD} strokeWidth={16} opacity={0.3} pathLength={1000} strokeDasharray={`${cp * 1000} 1000`} transform="rotate(-90 960 540)" />
          <circle cx={960} cy={540} r={R + 12} fill="none" stroke="#FFE69A" strokeWidth={7} pathLength={1000} strokeDasharray={`${cp * 1000} 1000`} transform="rotate(-90 960 540)" />
          {cp < 1 && (
            <g>
              <line x1={960} y1={540} x2={pen[0]} y2={pen[1]} stroke={OUT} strokeWidth={14} strokeLinecap="round" />
              <line x1={960} y1={540} x2={pen[0]} y2={pen[1]} stroke="#E8E2F8" strokeWidth={7} strokeLinecap="round" />
              <circle cx={pen[0]} cy={pen[1]} r={12} fill={GOLD} stroke={OUT} strokeWidth={4} />
              <circle cx={960} cy={540} r={14} fill={GOLD} stroke={OUT} strokeWidth={4} />
            </g>
          )}
        </g>
      )}
      {/* crosshair + ticks */}
      {t >= T.cross && (
        <g transform={`translate(960 540) scale(${cross.s})`} opacity={cross.o} strokeLinecap="round">
          {[[OUT, 12], [GOLD, 6]].map(([c, w]) => (
            <g key={c as string} stroke={c as string} strokeWidth={w as number}>
              <line x1={-120} y1={0} x2={120} y2={0} />
              <line x1={0} y1={-120} x2={0} y2={120} />
              {[0, 90, 180, 270].map((a) => <line key={a} x1={0} y1={-(R - 20)} x2={0} y2={-(R + 44)} transform={`rotate(${a})`} />)}
            </g>
          ))}
          <circle r={18} fill="none" stroke={GOLD} strokeWidth={6} />
        </g>
      )}
      {/* «something fell from the sky» — a dashed arrow + «؟» */}
      {ap > 0 && (
        <g fill="none" strokeLinecap="round">
          <line x1={1700} y1={110} x2={arrowEnd[0]} y2={arrowEnd[1]} stroke={OUT} strokeWidth={16} strokeDasharray="30 22" />
          <line x1={1700} y1={110} x2={arrowEnd[0]} y2={arrowEnd[1]} stroke={GOLD} strokeWidth={9} strokeDasharray="30 22" />
          {ap > 0.95 && <path d={`M${arrowEnd[0] + 10} ${arrowEnd[1] - 60} L${arrowEnd[0]} ${arrowEnd[1]} L${arrowEnd[0] + 60} ${arrowEnd[1] - 22}`} stroke={GOLD} strokeWidth={10} strokeLinejoin="round" />}
        </g>
      )}
      {t >= T.odd + 0.2 && (
        <g transform={`translate(1440 330) scale(${q.s})`} opacity={q.o}>
          <GlowText text="؟" x={0} y={0} size={150} tone="gold" id="c2s10q" />
        </g>
      )}
    </g>
  );
};

// ================================================================= S11 · 70.1 · «بس الجواب طلع عكس كذا تمامًا» — the myth struck
export const S11: React.FC<{t: number}> = ({t}) => {
  const beam = ease.out(clamp01((t - T.beam) / 0.4));
  const struck = t >= T.strike;
  const slam = struck ? pressIn(clamp01((t - T.strike) / 0.165)) : null;
  const [mx, my] = move(t, T.strike + 0.35, [500, 430], [520, 1500], 0.7, ease.in);
  const sh = t >= T.shudder && t < T.shudder + 0.35 ? 9 * noise1(t * 40, 5) : 0;
  const dive = ease.in(clamp01((t - T.dive) / 0.45));
  const flick = 1 + 0.05 * Math.sin(t * 13);
  return (
    <g transform={zoomT(lerp(1, 2.4, dive), 960, 1000)}>
      <NightSky t={t} id="c2s11sky" />
      <OldRim t={t} dim={0.45} id="s11" />
      {/* the spotlight */}
      {beam > 0 && (
        <g style={{mixBlendMode: "screen"}} opacity={0.2 * beam}>
          <path d={`M${lerp(1500, 860, beam) - 60} -40 L${lerp(1500, 860, beam) + 60} -40 L1700 760 L200 760 Z`} fill="#FFFFFF" />
        </g>
      )}
      {/* the meteor: hovering, then its flames die and it falls */}
      {my < 1400 && (
        <g>
          <Glow x={mx} y={my} rx={200} color="#FF9A3D" o={struck ? 0 : 0.6} id="c2s11mg" />
          <Pic src={EL('flaming-meteor')} x={mx} y={my + (struck ? 0 : Math.sin(t * 2) * 10)} h={300} ar={AR.meteor} s={struck ? 1 : flick} rot={-20} id="c2s11met"
            filter={struck ? 'grayscale(1) brightness(0.65) drop-shadow(0 10px 8px rgba(0,0,0,0.45))' : 'drop-shadow(0 0 14px #FFB347)'} />
          {struck && <SteamPuffs t={t} at={T.strike} x={mx} y={my - 60} spread={180} rise={220} n={7} seed={3} />}
        </g>
      )}
      {slam && t < T.strike + 1.2 && (
        <g transform={`translate(500 430) scale(${slam.s})`} opacity={slam.o * (1 - clamp01((t - T.strike - 0.9) / 0.3))}>
          <Mark kind="cross" x={0} y={0} r={120} />
        </g>
      )}
      <g transform={`translate(${sh} 0)`}>
        <RuleTablet t={t} id="c2-rule11" x={1200} y={430} w={820} h={340} text={GLOBE.stations[0].rule.front} textSize={78} />
      </g>
    </g>
  );
};

// ================================================================= S12–S14 · the ground under the crater (one EarthSlice)
const SL = {x: 960, y: 560, w: 1500, h: 760, magma: {at: T.magma, rise: 1, dur: 3.6}, water: {at: T.water, level: 0.66}};
const A12 = sliceAnchors(SL);
const CONTACT: P2 = [A12.craterX, (A12.waterY + A12.magmaTop) / 2 + 10];

// S12 · 72.8 · «قبل حوالي مليون سنة، كان فيه صخر ذايب وحار مَرّة تحت الأرض، ووصل لمويه جوفية»
export const S12: React.FC<{t: number}> = ({t}) => {
  const rw = t - T.rewind;
  const flick = t >= T.million && t < T.million + 1.2 ? 0.5 + 0.5 * Math.sin((t - T.million) * 18) : 0;
  const hot = t >= T.hot ? ease.out(clamp01((t - T.hot) / 0.5)) : 0;
  const touch = t >= T.touch ? clamp01((t - T.touch) / 0.6) : 0;
  cueSfx('whoosh', 'c2-s12-rw', rw >= 0 && rw < 0.3, 960, {at: T.rewind, hit: 0.25});
  return (
    <g>
      <NightSky t={t} id="c2s12sky" />
      <EarthSlice t={t} id="c2slice12" {...SL}>
        {flick > 0 && <rect x={A12.left} y={A12.top} width={SL.w} height={A12.surfaceY - A12.top} fill="#9AD0FF" opacity={0.45 * flick} />}
        {hot > 0 && <Glow x={A12.craterX} y={A12.magmaTop + 60} rx={380} ry={160} color="#FFB040" o={hot * (0.6 + 0.15 * Math.sin(t * 6))} id="c2s12hot" blend />}
        {hot > 0 && [0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${A12.craterX - 150 + i * 100} ${A12.magmaTop - 20} q14 -24 0 -48 q-14 -24 0 -48`} fill="none" stroke="#FFD08A" strokeWidth={5} strokeLinecap="round" opacity={hot * 0.5 * (0.5 + 0.5 * Math.sin(t * 5 + i))} transform={`translate(0 ${-((t * 30 + i * 12) % 30)})`} />
        ))}
        {touch > 0 && <SteamPuffs t={t} at={T.touch} x={CONTACT[0]} y={CONTACT[1]} spread={120} rise={50} n={5} seed={7} />}
      </EarthSlice>
      {/* rewind streaks */}
      {rw >= 0 && rw < 0.7 && Array.from({length: 12}, (_, i) => {
        const x = moveTo(t, T.rewind + rand(i) * 0.15, 2100, -300, 0.5);
        return <line key={i} x1={x} y1={200 + i * 60} x2={x + 260} y2={200 + i * 60} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.7 * Math.sin(Math.PI * clamp01(rw / 0.7))} />;
      })}
      {t >= T.million && <NPill text="قبل حوالي مليون سنة" x={1400} y={150} size={54} kind="gold" id="c2s12mil" p={(t - T.million) / 0.3} />}
      {t >= T.magma + 0.2 && <NPill text="صخر ذايب" x={A12.craterX + 470} y={A12.magmaTop + 110} size={54} kind="white" id="c2s12mag" p={(t - T.magma - 0.2) / 0.3} />}
      {t >= T.wPill && <NPill text="مويه جوفية" x={430} y={A12.waterY - 70} size={54} kind="cyan" id="c2s12wat" p={(t - T.wPill) / 0.3} />}
    </g>
  );
};

// S13 · 79.08 · «والمويه أول ما تلمس شي بهالحرارة، تتحول بخار في لحظة»
export const S13: React.FC<{t: number}> = ({t}) => {
  const z = lerp(1.3, 1.9, ease.inOut(clamp01((t - T.s13) / 0.9)));
  const cx = CONTACT[0], cy = CONTACT[1] - 120;
  const rimHot = t >= T.rimHot ? ease.out(clamp01((t - T.rimHot) / 0.5)) : 0;
  const steam = t >= T.steam;
  const bulge = t >= T.bulge ? ease.out(clamp01((t - T.bulge) / 0.45)) : 0;
  const crackK = t >= T.bulge ? ease.out(clamp01((t - T.bulge) / 0.4)) : 0;
  const shimmer = 0.5 + 0.5 * Math.sin(t * 7);
  return (
    <g>
      <NightSky t={t} id="c2s13sky" />
      <g transform={zoomT(z, cx, cy)}>
        <EarthSlice t={t} id="c2slice12" {...SL}>
          <rect x={A12.left} y={A12.waterY - 18} width={SL.w} height={10} fill="#FFFFFF" opacity={0.25 * shimmer} />
          {t >= T.contact && Array.from({length: 7}, (_, i) => {
            const ph = ((t - T.contact) * 1.6 + i / 7) % 1;
            return <circle key={i} cx={CONTACT[0] - 90 + i * 30} cy={CONTACT[1] - ph * 50} r={5 + ph * 7} fill="none" stroke="#E8FBFF" strokeWidth={3} opacity={1 - ph} />;
          })}
          {rimHot > 0 && <Glow x={CONTACT[0]} y={CONTACT[1] - 10} rx={260} ry={46} color={MAGMA} o={rimHot * (0.8 + 0.2 * shimmer)} id="c2s13rh" blend />}
          {steam && <SteamPuffs t={t} at={T.steam} x={CONTACT[0]} y={CONTACT[1] - 10} spread={300} rise={150 + bulge * 60} n={12} seed={11} />}
          {bulge > 0 && (
            <g>
              <path d={`M${CONTACT[0] - 220} ${A12.surfaceY} Q${CONTACT[0]} ${A12.surfaceY - 90 * bulge} ${CONTACT[0] + 220} ${A12.surfaceY} Z`} fill={SAND} stroke={OUT} strokeWidth={6} />
              {[-80, 10, 90].map((dx, i) => {
                const pts = jag(CONTACT[0] + dx * 0.6, CONTACT[1] - 60, CONTACT[0] + dx, A12.surfaceY - 30 * bulge, 6, 26, 50 + i);
                return <path key={i} d={'M' + poly(pts)} fill="none" stroke={OUT} strokeWidth={5} strokeLinecap="round" pathLength={100} strokeDasharray={`${crackK * 100} 100`} />;
              })}
            </g>
          )}
        </EarthSlice>
      </g>
      {t >= T.bukhar && <NPill text="بخار" x={1420} y={330} size={60} kind="white" id="c2s13b" p={(t - T.bukhar) / 0.3} />}
    </g>
  );
};

// S14 ★ · 83.52 · «وهالبخار انفجر، وفتح الحفرة هذي كلها»
export const S14: React.FC<{t: number}> = ({t}) => {
  const cx = CONTACT[0], cy = CONTACT[1] - 120;
  const out = ease.inOut(clamp01((t - T.s14) / 0.5));
  const z0 = lerp(1.9, 1.0, out);
  const zx = lerp(cx, 960, out), zy = lerp(cy, 540, out);
  const up = ease.inOut(clamp01((t - T.up) / 0.65));
  const sh = shakeAt(t, T.blast, 16, 0.4, 6);
  const P = {...SL, blast: {at: T.blast}, crater: {at: T.bowl}};
  const A = sliceAnchors(P);
  return (
    <g transform={`translate(${sh[0]} ${sh[1]})`}>
      <NightSky t={t} id="c2s14sky" />
      <g transform={`${zoomT(lerp(1, 1.7, up), 960, A.surfaceY)} translate(0 ${lerp(0, 300, up)}) ${zoomT(z0, zx, zy)}`}>
        <EarthSlice t={t} id="c2slice12" {...P}>
          {t < T.blast && <SteamPuffs t={t} at={T.s14 - 1} x={CONTACT[0]} y={CONTACT[1] - 10} spread={300} rise={200} n={12} seed={11} />}
        </EarthSlice>
        <RevealRing t={t} at={T.saltRing} x={A.craterX} y={A.craterFloorY} r={260} boom={false} />
      </g>
      <Flash t={t} at={T.blast} strength={0.35} />
    </g>
  );
};

// ================================================================= S15 · 86.92 · «في واحد من أنشف الأماكن على الأرض… اللي فتح هالحفرة كانت المويه»
const RIM15 = {at: T.s15, dur: 5.0, from: {x: 0.5, y: 0.5, s: 1.2}, to: {x: 0.5, y: 0.45, s: 1.05}};
const MUD = Array.from({length: 14}, (_, i) => jag(rand(i * 3) * 1920, 860 + rand(i * 5) * 200, rand(i * 3) * 1920 + (rand(i * 7) - 0.5) * 360, 860 + rand(i * 11) * 220, 4, 40, 60 + i));
const RULE15 = {x: 1080, y: 400, w: 820, h: 340};
export const S15: React.FC<{t: number}> = ({t}) => {
  const cam = plateCam(t, RIM15.at, RIM15.dur, RIM15.from, RIM15.to);
  const [sx, sy] = cam.pt(0.5, 0.6);
  const dry = t >= T.dry ? ease.out(clamp01((t - T.dry) / 0.7)) : 0;
  const push = lerp(1, 1.12, ease.inOut(clamp01((t - T.push) / 1.2)));
  const flip = GLOBE.stations[0].flipAt;
  const spray = t >= flip ? clamp01((t - flip) / 1.2) : 0;
  const dev = moveTo(t, T.dry, 1880, 1380, 2.6);
  cueSfx('scratch', 'c2-s15-dry', t >= T.dry && t < T.dry + 0.3, 960, {at: T.dry, hit: 0.2, gain: 0.5});
  return (
    <g>
      <PlateWorld t={t} src={BG('wahbah-rim')} id="c2rim15" look="natural" at={RIM15.at} dur={RIM15.dur} from={RIM15.from} to={RIM15.to} />
      <PlateFx t={t} kind="dust" density={1} seed={9} color="#F2D2A0" />
      {/* dry-mud cracks on the near rim + heat shimmer + a dust devil */}
      {dry > 0 && (
        <g opacity={0.85}>
          {MUD.map((pts, i) => <path key={i} d={'M' + poly(pts)} fill="none" stroke="#3A2418" strokeWidth={5} strokeLinecap="round" pathLength={100} strokeDasharray={`${dry * 100} 100`} />)}
          {[0, 1, 2].map((i) => (
            <path key={'h' + i} d={`M${200 + i * 560} ${820 - ((t * 40 + i * 20) % 40)} q60 -14 120 0 q60 14 120 0 q60 -14 120 0`} fill="none" stroke="#FFF2D8" strokeWidth={4} opacity={0.3 * dry} />
          ))}
          <g transform={`translate(${dev} 860)`} opacity={dry * 0.75}>
            {[0, 1, 2, 3, 4].map((i) => (
              <ellipse key={i} cx={Math.sin(t * 6 + i) * 8} cy={-i * 36} rx={20 + i * 14} ry={7 + i * 2} fill="none" stroke="#E8D2B0" strokeWidth={5} transform={`rotate(${Math.sin(t * 8 + i) * 8})`} />
            ))}
          </g>
        </g>
      )}
      {/* the salt floor glints cyan after the flip */}
      <Glow x={sx} y={sy} rx={0.24 * W * cam.s} ry={0.1 * H * cam.s} color={CYAN} o={spray > 0 ? 0.6 * (1 - spray * 0.4) : 0} id="c2s15cy" blend />
      <g transform={zoomT(push, RULE15.x, RULE15.y)}>
        <RuleTablet t={t} id="c2-rule15" x={RULE15.x} y={RULE15.y} w={RULE15.w} h={RULE15.h} text={GLOBE.stations[0].rule.front} truth={GLOBE.stations[0].rule.truth} textSize={78}
          at={T.tablet} crackAt={GLOBE.stations[0].crackAt} flipAt={flip} />
        {spray > 0 && spray < 1 && Array.from({length: 22}, (_, i) => {
          const a = -Math.PI / 2 + (rand(i * 3) - 0.5) * 2.4, v = 260 + rand(i * 7) * 380;
          const e = spray * 1.2;
          const x = RULE15.x + (rand(i) - 0.5) * 500 + Math.cos(a) * v * e;
          const y = RULE15.y + Math.sin(a) * v * e + 520 * e * e;
          return <path key={i} d={`M${x} ${y - 16} Q${x + 10} ${y} ${x} ${y + 8} Q${x - 10} ${y} ${x} ${y - 16} Z`} fill={CYAN} stroke={OUT} strokeWidth={3} opacity={1 - clamp01((spray - 0.7) / 0.3)} />;
        })}
      </g>
      <Flash t={t} at={flip} strength={0.3} />
    </g>
  );
};

// ================================================================= S16–S17 · the GLOBE (one board, its own camera)
type GStation = (typeof GLOBE.stations)[number] & {chipAt?: number; flyAt?: number; crackAt?: number; flipAt?: number};
const st = (id: string) => GLOBE.stations.find((s) => s.id === id) as GStation;
const WB = st('wahbah'), DV = st('darvaza');
const STATIONS: GlobeStation[] = [
  {id: 'wahbah', lon: WB.lon, lat: WB.lat, name: WB.name, at: WB.at as number, icon: {src: EL(WB.icon), ar: AR.tile}, rule: {at: WB.chipAt as number}, glow: GOLD},
  // the next stop — not dropped yet (only its position is used for the tease)
  {id: 'darvaza', lon: DV.lon, lat: DV.lat, name: DV.name, at: 9999},
];
const GP: Omit<GlobeBoardProps, 't'> = {
  id: 'c2-globe', x: 1150, y: 500, r: 330, stations: STATIONS, labels: 'focus', camStart: T.s16,
  startLon: WB.lon + 12 + 2 * T.s16,
  mystery: {lon: GLOBE.mystery.lon, lat: GLOBE.mystery.lat, at: GLOBE.mystery.at},
  focus: [
    {at: T.s16, id: 'wahbah', zoom: 1.15, dur: 0.9},
    {at: T.s17, id: 'wahbah', zoom: 1.35, dur: 0.6},
    {at: T.turn, lon: DV.lon, lat: DV.lat, zoom: 1.15, dur: 1.2, lift: 8},
  ],
};
const camParse = (t: number) => {
  const m = /scale\(([-\d.]+)\) translate\(([-\d.]+) ([-\d.]+)\)/.exec(globeCamT(t, {t, ...GP}));
  return m ? {z: +m[1], tx: +m[2], ty: +m[3]} : {z: 1, tx: -960, ty: -540};
};
const toScreen = (t: number, p: P2): P2 => {
  const c = camParse(t);
  return [960 + c.z * (p[0] + c.tx), 540 + c.z * (p[1] + c.ty)];
};
/** a lon/lat on the turning globe → board point (null on the far side) */
const RADc = Math.PI / 180;
const onGlobe = (t: number, lon: number, lat: number): P2 | null => {
  const [l0, b0] = globeRot(t, {t, ...GP});
  const l = (lon - l0) * RADc, p = lat * RADc, p0 = b0 * RADc;
  const X = Math.cos(p) * Math.sin(l), Y = Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l), Z = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
  if (Z < 0.12) return null;
  return [1150 + 330 * X, 500 - 330 * Y];
};
const discBoard = (t: number): P2 | null => {
  const p = globePinXY(t, {t, ...GP}, 'wahbah');
  return p ? [p[0], p[1] - 66 - 104 - 76] : null;
};
// 100 land sparks (seeded, on land boxes around the visible side)
const LAND: [number, number, number, number][] = [[-8, 30, 12, 30], [15, 35, -18, 5], [38, 55, 16, 28], [47, 60, 28, 36], [0, 30, 44, 55], [55, 78, 40, 50], [72, 86, 14, 27], [22, 34, 22, 31], [-5, 10, 8, 14], [30, 45, 36, 41]];
const SPARKS = Array.from({length: 100}, (_, i) => {
  const b = LAND[i % LAND.length];
  return {lon: lerp(b[0], b[1], rand(i * 3.7 + 1)), lat: lerp(b[2], b[3], rand(i * 5.3 + 2)), d: rand(i * 9.1) * 0.5};
});
const Globe: React.FC<{t: number}> = ({t}) => <GlobeScene t={t} {...GP} />;

// S16 · 91.92 · «وعشان كذا، انختارت ضمن أهم 100 موقع جيولوجي في العالم»
export const S16: React.FC<{t: number}> = ({t}) => {
  const flyAt = WB.flyAt as number, chipAt = WB.chipAt as number;
  const land = discBoard(chipAt);
  const chip = land ? toScreen(chipAt, [land[0] + 120, land[1] + 26]) : ([1400, 300] as P2);
  const z = camParse(chipAt).z;
  const slide = moveTo(t, flyAt - 0.55, -760, 0, 0.5);
  const sparkOut = 1 - clamp01((t - chipAt) / 0.4);
  for (let i = 0; i < 3; i++) cueSfx('sparkle', `c2-s16-sp${i}`, t >= T.sparks + i * 0.2 && t < T.sparks + i * 0.2 + 0.2, 1150, {at: T.sparks + i * 0.2, hit: 0.1, gain: 0.6});
  return (
    <g>
      <Globe t={t} />
      {t >= T.sparks && sparkOut > 0 && SPARKS.map((s, i) => {
        const b = onGlobe(t, s.lon, s.lat);
        if (!b) return null;
        const [x, y] = toScreen(t, b);
        const k = clamp01((t - T.sparks - s.d) / 0.25);
        const tw = 0.6 + 0.4 * Math.sin(t * 6 + i);
        return k > 0 ? <Sparkle key={i} x={x} y={y} r={11 * k * tw} o={k * sparkOut} color="#FFE27A" /> : null;
      })}
      {t >= T.top100 && <NPill text="أهم 100 موقع جيولوجي" x={1430} y={140} size={54} kind="gold" id="c2s16top" p={(t - T.top100) / 0.3} />}
      {t >= flyAt - 0.55 && t < chipAt + 0.02 && (
        <g transform={`translate(${slide} 0)`}>
          <RuleTablet t={t} id="c2-rule16" x={560} y={250} w={620} h={240} text={WB.rule.front} truth={WB.rule.truth} textSize={64} crackAt={WB.crackAt} flipAt={WB.flipAt}
            flyTo={{x: chip[0], y: chip[1], at: flyAt, s: (78 * z) / 620, dur: chipAt - flyAt}} />
        </g>
      )}
    </g>
  );
};

// S17 · 96.3 · «طيب، إذا المويه سوّت هذا في الوعبة، فالنار في مكان ثاني سوّت شي أغرب»
export const S17: React.FC<{t: number}> = ({t}) => {
  const P = {t, ...GP};
  const a = globePinXY(t, P, 'wahbah'), b = globePinXY(t, P, 'darvaza');
  const z = camParse(t).z;
  const d0 = discBoard(t);
  const rip = t >= T.ripple ? clamp01((t - T.ripple) / 1.4) : 0;
  const discGlow = t >= T.disc ? 0.6 + 0.3 * Math.sin((t - T.disc) * 4) : 0;
  const rp = ease.inOut(clamp01((t - T.route2) / 0.8));
  const fire = t >= T.fire ? ease.out(clamp01((t - T.fire) / 0.5)) : 0;
  const big = t >= T.odder ? ease.out(clamp01((t - T.odder) / 0.35)) : 0;
  const q = popRef(clamp01((t - T.odder) / 0.3));
  cueSfx('pop', 'c2-s17-q', t >= T.odder && t < T.odder + 0.3, 1300, {at: T.odder, hit: 0.125});
  cueSfx('whoosh', 'c2-s17-route', t >= T.route2 && t < T.route2 + 0.3, 1200, {at: T.route2, hit: 0.3, gain: 0.7});
  const A = a ? toScreen(t, a) : null, B = b ? toScreen(t, b) : null;
  let route: React.ReactNode = null, end: P2 | null = null;
  if (A && B && rp > 0) {
    const C: P2 = [(A[0] + B[0]) / 2 + 220, (A[1] + B[1]) / 2 + 30];
    const qp = (k: number): P2 => [(1 - k) ** 2 * A[0] + 2 * (1 - k) * k * C[0] + k * k * B[0], (1 - k) ** 2 * A[1] + 2 * (1 - k) * k * C[1] + k * k * B[1]];
    const stop = 0.72;
    end = qp(stop * rp);
    const d = 'M' + poly(Array.from({length: 41}, (_, i) => qp((i / 40) * stop * rp)));
    route = (
      <g fill="none" strokeLinecap="round">
        <path d={d} stroke={OUT} strokeWidth={11} strokeDasharray="0.1 19" />
        <path d={d} stroke="#FFD75A" strokeWidth={6.5} strokeDasharray="0.1 19" opacity={0.85} />
      </g>
    );
  }
  const pulse = 0.8 + 0.2 * Math.sin(t * 11) * Math.sin(t * 7.3);
  return (
    <g>
      <Globe t={t} />
      {A && rip > 0 && rip < 1 && [0, 0.25, 0.5].map((dk, i) => {
        const k = clamp01((rip - dk) / 0.5);
        return k > 0 && k < 1 ? <ellipse key={i} cx={A[0]} cy={A[1]} rx={(30 + 260 * k) * z} ry={(12 + 110 * k) * z} fill="none" stroke={CYAN} strokeWidth={6} opacity={1 - k} /> : null;
      })}
      {d0 && discGlow > 0 && (() => { const c = toScreen(t, d0); return <Glow x={c[0]} y={c[1]} rx={130 * z} color={GOLD} o={discGlow * 0.6} id="c2s17g" />; })()}
      {route}
      {B && fire > 0 && (
        <g>
          <Glow x={B[0]} y={B[1]} rx={(140 + 130 * big) * z * pulse} color="#FF6A1C" o={fire} id="c2s17f" />
          <Glow x={B[0]} y={B[1]} rx={40 * z} color="#FFD27A" o={fire} id="c2s17fc" />
          {Array.from({length: 8}, (_, i) => {
            const ph = ((t - T.fire) * 0.7 + i / 8) % 1;
            return <circle key={i} cx={B[0] + (rand(i) - 0.5) * 90 + Math.sin(t * 3 + i) * 10} cy={B[1] - ph * 160} r={4 + rand(i * 3) * 3} fill="#FFB347" opacity={fire * (1 - ph)} />;
          })}
        </g>
      )}
      {end && t >= T.odder && (
        <g transform={`translate(${(B ? B[0] : end[0]) + 190 * z} ${(B ? B[1] : end[1]) - 10}) scale(${q.s})`} opacity={q.o}>
          <GlowText text="؟" x={0} y={0} size={130} tone="red" id="c2s17q" />
        </g>
      )}
    </g>
  );
};
