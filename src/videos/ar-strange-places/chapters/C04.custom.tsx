// Custom shots for C04 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C04 · بحيرة الحجر — Natron: the viral "stone birds" → the harsh lake → why bodies keep → ★ the photo was staged →
// the twist (¾ of the lesser flamingos are born here — nobody can cross the water) → globe (crack, pin 3) → tease Socotra.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, lerp, popRef, pressIn, rand} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {W, H} from '../../../kit/theme';
import {GlowText, NPill, NightSky, RevealRing, Sparkle, WordPop, nightFont, textWidth} from '../../../kit/night';
import {Bokeh, CountNumber, Flash, HeroObject, Rays} from '../../../kit/night-fx';
import {RoomWorld, ScienceWorld, HoloRing, StoryPerson} from '../../../kit/night-worlds';
import {PaperStorm, Spotlight} from '../../../kit/night-story';
import {MarkPill} from '../../../kit/night-data';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {NightMap, nightProj} from '../../../kit/night-maps';
import {Phone} from '../../../kit/night-ui';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {GlobeScene, GlobeBoardProps, GlobeStation, RuleTablet, globeCamT, globePinXY} from '../shared';
import {OUT, mixH} from '../shared/util';
import GLOBE from '../../../../videos/ar-strange-places/globe.json';

// ---------------------------------------------------------------- times (ALL absolute — the director shifts them by Δ)
const T = {
  s1: 161.05, lake: 161.11, natron: 161.66, //                       «بحيرة نيترون»
  s2: 162.35, photo: 163.01, birds: 163.66, ecg: 163.76, notAlive: 165.56, // «يمكن شفت صورها … طيور واقفة على صخرة، بس مو حيّة»
  s3: 166.31, stone: 166.21, statue: 167.81, //                        «متحجرة، كأنها تماثيل»
  s4: 168.53, viral: 169.06, title: 169.61, hajar: 172.81, //         «والصور انتشرت بعنوان: البحيرة اللي تحوّل الحيوانات لحجر»
  s5: 173.29, tanz: 174.01, red: 175.21, harsh: 176.46, unreal: 177.61, // «في تنزانيا، ولونها أحمر، ومويتها قاسية بشكل ما يتصدق»
  s6: 178.69, salty: 178.76, skin: 181.36, eyes: 182.26, //        «مالحة مَرّة … تحرق الجلد والعيون»
  s7: 182.87, tubes: 182.91, cleaner: 183.96, fill: 184.61, home: 185.61, // «قريبة من قوة المنظفات القوية اللي عندك في البيت»
  s8: 186.07, climb: 187.11, count: 186.76, sixty: 188.06, deg: 188.41, // «وحرارتها أحيانًا توصل 60 درجة»
  s9: 189.37, decay: 190.86, dust: 191.41, usual: 191.81, keepRing: 191.51, // «ما تتحلل مثل العادة»
  s10: 192.65, dry: 193.11, keep: 193.71, stoneLike: 195.31, //        «الأملاح تنشّفها وتحفظها، فتبقى بشكل يشبه الحجر»
  s11: 196.31, border: 197.41, famous: 198.11, photog: 199.06, photogPill: 199.31, lift: 200.91, walk: 201.26, stand: 202.06, click: 202.56, // ★
  s12: 203.13, keeps: 204.36, fly: 205.21, freeze: 205.76, shed: 206.26, flying: 206.46, // «تحفظ الطيور فعلًا، بس ما تجمّد طير وهو طاير»
  s13: 207.09, weird: 207.16, weird2: 207.61, ghosts: 209.41, x1: 210.31, //   «والأغرب من كذا … أغلب الكائنات ما تقدر تعيش فيها»
  s14: 211.47, pink: 212.16, quarter: 212.66, lesser: 213.41, world: 214.51, // «تقريبًا ثلاث أرباع طيور الفلامنغو الصغير في العالم كله»
  s15: 215.09, hatch: 215.56, edges: 216.11, why: 216.71, band: 217.41, hyena: 219.76, dip: 221.01, safe: 222.26, // «تنولد على أطرافها. ليش؟ …»
  s16: 222.95, prevFocus: 220.31, focusN: 222.86, tablet: 223.21, chick: 226.31, // «يعني أخطر بحيرة … هي أأْمَن مكان لصغارها»
  s17: 226.97, //                                                   «وإذا نيترون بحيرة ما يعيش فيها إلا القليل» (pin/fly/chip: globe.json)
  s18: 229.57, turn: 229.51, life: 231.81, tree: 233.61, end: 235.14, // «فالمحطة الجاية عكسها تمامًا: مكان مليان حياة …»
};

const SLUG = 'ar-strange-places';
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const LAKE_BG = `${SLUG}/bg/natron-lake.jpg`;
const NEST_BG = `${SLUG}/bg/natron-nest-flats.jpg`;
const AR = {tile: 1.319, stone: 0.709, flamingo: 0.684, chick: 1.066, camera: 1.288, hyena: 1.315, tree: 1.064, plate: 1.792};
const GOLD = '#FCC018', RED = '#E23A4E', PINK = '#F48BA8', CHALK = '#CFCBD6';
const PINK_CSS = 'sepia(1) saturate(5) hue-rotate(300deg) brightness(1.08)';
type P2 = [number, number];

// ---------------------------------------------------------------- local helpers
/** a generated image centred at x,y (h tall) — css filter + a bottom clip (keep = visible fraction from the top) */
const Pic: React.FC<{src: string; x: number; y: number; h: number; ar: number; o?: number; s?: number; rot?: number; glow?: string; filter?: string; keep?: number; flipX?: boolean; id: string}> = ({src, x, y, h, ar, o = 1, s = 1, rot = 0, glow, filter, keep, flipX, id}) => {
  if (o <= 0.001 || s <= 0.001 || (keep !== undefined && keep <= 0.001)) return null;
  const w = h * ar;
  const f = [filter, glow ? `drop-shadow(0 0 10px ${glow}) drop-shadow(0 0 28px ${glow}aa)` : 'drop-shadow(0 10px 8px rgba(0,0,0,0.45))'].filter(Boolean).join(' ');
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * (flipX ? -1 : 1)} ${s})`} opacity={o} {...lb('object', id)}>
      <foreignObject x={-w / 2 - 50} y={-h / 2 - 50} width={w + 100} height={h + 100}>
        <div style={{position: 'relative', width: w + 100, height: h + 100, clipPath: keep !== undefined ? `inset(0 0 ${((1 - keep) * h + 50).toFixed(1)}px 0)` : undefined}}>
          <Img src={staticFile(src)} style={{position: 'absolute', left: 50, top: 50, width: w, height: h, filter: f}} />
        </div>
      </foreignObject>
    </g>
  );
};

/** soft radial light */
const Glow: React.FC<{x: number; y: number; rx: number; ry?: number; color: string; o?: number; id: string}> = ({x, y, rx, ry, color, o = 1, id}) => {
  if (o <= 0.01) return null;
  const g = uid('c04glow', id);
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

const zoomT = (z: number, cx: number, cy: number) => `translate(${cx} ${cy}) scale(${z.toFixed(4)}) translate(${-cx} ${-cy})`;

/** a painted plate with a keyed camera (several eased legs) + the plate→screen mapping (same maths as kit PlateWorld) */
type PK = [number, number, number, number]; // [time, x, y, s]
const plateAt = (t: number, keys: PK[]) => {
  let i = 0;
  while (i < keys.length - 2 && t >= keys[i + 1][0]) i++;
  const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)];
  const k = ease.inOut(clamp01((t - a[0]) / Math.max(0.01, b[0] - a[0])));
  const s = lerp(a[3], b[3], k), fx = lerp(a[1], b[1], k), fy = lerp(a[2], b[2], k);
  const w = W * s, h = H * s;
  const left = Math.min(0, Math.max(W - w, W / 2 - fx * w)), top = Math.min(0, Math.max(H - h, H / 2 - fy * h));
  return {s, seg: {at: a[0], dur: Math.max(0.01, b[0] - a[0]), from: {x: a[1], y: a[2], s: a[3]}, to: {x: b[1], y: b[2], s: b[3]}}, pt: (u: number, v: number): P2 => [left + u * w, top + v * h]};
};
const KeyPlate: React.FC<{t: number; src: string; keys: PK[]; id: string}> = ({t, src, keys, id}) => {
  const c = plateAt(t, keys);
  return <PlateWorld t={t} src={src} id={id} look="natural" at={c.seg.at} dur={c.seg.dur} from={c.seg.from} to={c.seg.to} />;
};

/** THE FAMOUS PHOTO's picture (w × h, centred at 0,0): the red lake at dusk + the stone flamingo on its rock */
const PhotoPic: React.FC<{w: number; h: number}> = ({w, h}) => {
  const iw = w * 1.25, ih = iw / AR.plate;
  const bh = h * 0.8, bw = bh * AR.stone;
  return (
    <foreignObject x={-w / 2} y={-h / 2} width={w} height={h}>
      <div style={{position: 'relative', width: w, height: h, overflow: 'hidden', background: '#2A1640'}}>
        <Img src={staticFile(LAKE_BG)} style={{position: 'absolute', left: -w * 0.13, top: h * 0.46 - ih * 0.47, width: iw, height: ih}} />
        <Img src={staticFile(EL('stone-flamingo'))} style={{position: 'absolute', left: w * 0.52 - bw / 2, top: h * 0.98 - bh, width: bw, height: bh, filter: 'drop-shadow(0 8px 6px rgba(0,0,0,0.5))'}} />
      </div>
    </foreignObject>
  );
};
/** the print: cream border + the picture (+ an optional gold glow on the border) */
const PhotoPrint: React.FC<{w: number; h: number; b?: number; glow?: number; id: string}> = ({w, h, b = 28, glow = 0, id}) => (
  <g {...lb('object', id)}>
    {glow > 0 && <rect x={-w / 2 - b - 18} y={-h / 2 - b - 18} width={w + 2 * b + 36} height={h + 2 * b + 36} rx={20} fill="none" stroke={GOLD} strokeWidth={26} opacity={0.45 * glow} />}
    <rect x={-w / 2 - b + 10} y={-h / 2 - b + 16} width={w + 2 * b} height={h + 2 * b} rx={6} fill="#000000" opacity={0.35} />
    <rect x={-w / 2 - b} y={-h / 2 - b} width={w + 2 * b} height={h + 2 * b} rx={6} fill="#F3EEDF" stroke={glow > 0 ? mixH('#C9C0A6', GOLD, glow) : '#C9C0A6'} strokeWidth={4 + 4 * glow} />
    <PhotoPic w={w} h={h} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke="#2A2A3E" strokeWidth={3} />
  </g>
);

/** a dead bird lying on the ground (pale grey, no gore) — fill → dashed outline via `ghost` 0..1 */
const LyingBird: React.FC<{x: number; y: number; s: number; o?: number; ghost?: number; fill?: string; rot?: number; id: string}> = ({x, y, s, o = 1, ghost = 0, fill = CHALK, rot = 0, id}) => {
  if (o <= 0.01) return null;
  const solid = 1 - ghost;
  const neck = 'M-62 -6 Q-150 30 -220 14';
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o} {...lb('object', id)}>
      <ellipse cx={10} cy={26} rx={150} ry={14} fill="#000000" opacity={0.3 * solid} />
      <g opacity={solid}>
        <path d="M40 14 L130 28 M60 18 L150 6" stroke={OUT} strokeWidth={12} strokeLinecap="round" />
        <path d="M40 14 L130 28 M60 18 L150 6" stroke={mixH(fill, '#8A8496', 0.4)} strokeWidth={6} strokeLinecap="round" />
        <path d={neck} fill="none" stroke={OUT} strokeWidth={24} strokeLinecap="round" />
        <path d={neck} fill="none" stroke={fill} strokeWidth={14} strokeLinecap="round" />
        <ellipse cx={0} cy={0} rx={84} ry={36} fill={fill} stroke={OUT} strokeWidth={6} />
        <path d="M-30 -14 Q20 -34 70 -8" fill="none" stroke={mixH(fill, '#8A8496', 0.45)} strokeWidth={6} strokeLinecap="round" />
        <circle cx={-222} cy={14} r={17} fill={fill} stroke={OUT} strokeWidth={5} />
        <path d="M-236 16 Q-262 24 -250 46 L-240 30 Z" fill="#3A3546" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      </g>
      {ghost > 0 && (
        <g fill="none" stroke="#FFFFFF" strokeWidth={5} strokeDasharray="12 10" strokeLinecap="round" opacity={ghost}>
          <ellipse cx={0} cy={0} rx={84} ry={36} />
          <path d={neck} />
          <circle cx={-222} cy={14} r={17} />
        </g>
      )}
    </g>
  );
};

/** a pink flamingo in flight (faces left), wings flapping; `stone` 0..1 greys the wings, `shed` 0..1 cracks it off */
const FlyingFlamingo: React.FC<{x: number; y: number; s: number; t: number; stone?: number; shed?: number; o?: number; seed?: number; id: string}> = ({x, y, s, t, stone = 0, shed = 0, o = 1, seed = 0, id}) => {
  if (o <= 0.01) return null;
  const a = Math.sin(t * 10 + seed) * 34;
  const wingC = mixH(PINK, '#B9B5C4', stone);
  const wing = (back: boolean) => (
    <g transform={`rotate(${back ? -a * 0.7 : a} 0 -14)`}>
      <path d="M-34 -12 Q0 -46 46 -140 Q64 -156 74 -138 Q62 -66 40 -8 Z" fill={back ? mixH(wingC, '#5A2040', 0.3) : wingC} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <path d="M46 -140 Q64 -156 74 -138 Q70 -112 64 -94 Q52 -108 46 -140 Z" fill="#1A1424" />
      {stone > 0.05 && !back && [[-10, -40], [20, -80], [44, -120]].map(([cx, cy], i) => <path key={i} d={`M${cx - 14} ${cy} l10 6 l8 -10 l12 8`} fill="none" stroke="#5A566A" strokeWidth={3} opacity={stone} />)}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} {...lb('object', id)}>
      {wing(true)}
      <path d="M50 6 L200 26 M50 12 L196 40" stroke={OUT} strokeWidth={11} strokeLinecap="round" />
      <path d="M50 6 L200 26 M50 12 L196 40" stroke="#E86A8C" strokeWidth={5} strokeLinecap="round" />
      <path d="M-56 -6 Q-130 -26 -196 -8" fill="none" stroke={OUT} strokeWidth={24} strokeLinecap="round" />
      <path d="M-56 -6 Q-130 -26 -196 -8" fill="none" stroke={PINK} strokeWidth={14} strokeLinecap="round" />
      <ellipse cx={0} cy={0} rx={74} ry={34} fill={PINK} stroke={OUT} strokeWidth={6} />
      <circle cx={-200} cy={-8} r={18} fill={PINK} stroke={OUT} strokeWidth={5} />
      <path d="M-214 -12 Q-248 -6 -244 22 L-230 4 Z" fill="#1A1424" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <circle cx={-204} cy={-14} r={4} fill="#1A1424" />
      {wing(false)}
      {/* the stone crust cracking off and falling */}
      {shed > 0 && shed < 1 && Array.from({length: 7}, (_, i) => {
        const fx = -20 + rand(i * 5 + seed) * 90, fy = -40 - rand(i * 3) * 100 + shed * shed * 520;
        return <path key={i} d="M-10 -6 L8 -10 L12 6 L-6 10 Z" transform={`translate(${fx} ${fy}) rotate(${shed * 300 * (i % 2 ? 1 : -1)})`} fill="#B9B5C4" stroke={OUT} strokeWidth={3} opacity={1 - shed} />;
      })}
    </g>
  );
};

/** a white salt cube (iso) */
const SaltCube: React.FC<{x: number; y: number; s: number; rot?: number}> = ({x, y, s, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 -20 L18 -10 L0 0 L-18 -10 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
    <path d="M-18 -10 L0 0 L0 20 L-18 10 Z" fill="#DCE6F2" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
    <path d="M18 -10 L0 0 L0 20 L18 10 Z" fill="#B4C6DC" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
  </g>
);

/** a glass beaker of red lake water (centre x,y; h tall) */
const Beaker: React.FC<{x: number; y: number; h: number; level?: number; t: number; id: string}> = ({x, y, h, level = 0.62, t, id}) => {
  const w = h * 0.72, g = uid('c04beak', id);
  const body = `M${-w / 2} ${-h / 2} L${-w / 2 - 26} ${-h / 2 - 22} M${-w / 2} ${-h / 2} L${-w / 2} ${h / 2 - 30} Q${-w / 2} ${h / 2} ${-w / 2 + 30} ${h / 2} L${w / 2 - 30} ${h / 2} Q${w / 2} ${h / 2} ${w / 2} ${h / 2 - 30} L${w / 2} ${-h / 2}`;
  const wy = h / 2 - level * h;
  return (
    <g transform={`translate(${x} ${y})`} {...lb('object', id)}>
      <defs>
        <clipPath id={g}><path d={`M${-w / 2 + 6} ${-h / 2} L${-w / 2 + 6} ${h / 2 - 30} Q${-w / 2 + 6} ${h / 2 - 6} ${-w / 2 + 30} ${h / 2 - 6} L${w / 2 - 30} ${h / 2 - 6} Q${w / 2 - 6} ${h / 2 - 6} ${w / 2 - 6} ${h / 2 - 30} L${w / 2 - 6} ${-h / 2} Z`} /></clipPath>
        <linearGradient id={g + 'w'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FF4A5A" /><stop offset="1" stopColor="#8A0E24" /></linearGradient>
      </defs>
      <ellipse cx={0} cy={h / 2 + 8} rx={w * 0.6} ry={16} fill="#000000" opacity={0.35} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#FFFFFF" opacity={0.1} />
      <g clipPath={`url(#${g})`}>
        <path d={`M${-w} ${wy + Math.sin(t * 3) * 4} Q${-w / 4} ${wy - 10 + Math.sin(t * 3 + 1) * 4} 0 ${wy} T${w} ${wy} L${w} ${h} L${-w} ${h} Z`} fill={`url(#${g}w)`} />
        <ellipse cx={0} cy={wy} rx={w / 2} ry={10} fill="#FF7A86" opacity={0.6} />
      </g>
      {[0.2, 0.35, 0.5, 0.65].map((k) => <line key={k} x1={w / 2 - 50} x2={w / 2 - 14} y1={h / 2 - k * h} y2={h / 2 - k * h} stroke="#FFFFFF" strokeWidth={4} opacity={0.75} />)}
      <path d={body} fill="none" stroke={OUT} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      <path d={body} fill="none" stroke="#E8F4FF" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
      <line x1={-w / 2 + 20} x2={-w / 2 + 20} y1={-h / 2 + 30} y2={h / 2 - 60} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.35} />
    </g>
  );
};

/** red hazard diamond with a drawn icon (hand / eye) and sting lines */
const Hazard: React.FC<{x: number; y: number; t: number; at: number; kind: 'hand' | 'eye'; id: string}> = ({x, y, t, at, kind, id}) => {
  if (t < at) return null;
  const q = popRef(clamp01((t - at) / 0.3));
  cueSfx('thump', `c4-haz-${id}`, t < at + 0.3, x, {at, hit: 0.125});
  const sting = 0.6 + 0.4 * Math.sin((t - at) * 9);
  return (
    <g transform={`translate(${x} ${y}) scale(${q.s})`} opacity={q.o} {...lb('object', id)}>
      <circle r={170} fill={RED} opacity={0.18} />
      <rect x={-105} y={-105} width={210} height={210} rx={22} transform="rotate(45)" fill={RED} stroke={OUT} strokeWidth={10} />
      <rect x={-88} y={-88} width={176} height={176} rx={16} transform="rotate(45)" fill="none" stroke="#FFFFFF" strokeWidth={7} />
      {kind === 'hand' ? (
        <g transform="translate(0 14)">
          <path d="M-34 40 L-34 -16 Q-34 -26 -26 -26 Q-18 -26 -18 -16 L-18 -40 Q-18 -50 -9 -50 Q0 -50 0 -40 L0 -46 Q0 -56 9 -56 Q18 -56 18 -46 L18 -36 Q18 -46 26 -46 Q34 -46 34 -36 L34 22 Q34 44 12 48 L-20 48 Q-34 46 -34 40 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
          {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 50} -30 l${sd * 14} -8 l${-sd * 4} 14 l${sd * 14} -6`} fill="none" stroke="#FFE27A" strokeWidth={5} strokeLinecap="round" opacity={sting} />)}
        </g>
      ) : (
        <g>
          <path d="M-58 4 Q0 -46 58 4 Q0 40 -58 4 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={5} />
          <circle cx={0} cy={6} r={16} fill="#1A1424" />
          <path d="M-54 -8 Q0 -36 54 -8" fill="none" stroke={OUT} strokeWidth={6} />
          {[-1, 0, 1].map((k) => <path key={k} d={`M${k * 28} -40 l${k * 6} -16`} stroke="#FFE27A" strokeWidth={6} strokeLinecap="round" opacity={sting} />)}
        </g>
      )}
    </g>
  );
};

/** red ✖ badge that pops */
const XBadge: React.FC<{x: number; y: number; t: number; at: number; id: string}> = ({x, y, t, at, id}) => {
  if (t < at) return null;
  const q = popRef(clamp01((t - at) / 0.3));
  cueSfx('thump', `c4-x-${id}`, t < at + 0.3, x, {at, hit: 0.125, gain: 0.6});
  return (
    <g transform={`translate(${x} ${y}) scale(${q.s})`} opacity={q.o}>
      <circle r={44} fill={RED} stroke={OUT} strokeWidth={6} />
      <path d="M-18 -18 L18 18 M18 -18 L-18 18" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" />
    </g>
  );
};

/** a gold «؟» that pops */
const QMark: React.FC<{x: number; y: number; t: number; at: number; size?: number; id: string}> = ({x, y, t, at, size = 140, id}) => {
  if (t < at) return null;
  const q = popRef(clamp01((t - at) / 0.3));
  cueSfx('pop', `c4-q-${id}`, t < at + 0.3, x, {at, hit: 0.125});
  return <g transform={`translate(${x} ${y}) scale(${q.s})`} opacity={q.o}><GlowText text="؟" x={0} y={0} size={size} tone="gold" id={id} /></g>;
};

// ================================================================= S1 · 161.05 · «بحيرة نيترون» — the station sign
export const S1: React.FC<{t: number}> = ({t}) => {
  const right = 960 + textWidth('بحيرة نيترون', 130) / 2;
  return (
    <g>
      <NightSky t={t} id="c4s1" />
      <Rays t={t} id="c4s1r" tone="red" x={960} y={610} />
      <Bokeh t={t} n={22} color="#FF7A9A" seed={4} />
      <Glow x={960} y={650} rx={560} ry={360} color="#FF4B5B" o={0.4} id="c4s1g" />
      <PlateFx t={t} kind="dust" density={0.6} color="#FFB0C0" seed={3} />
      <RevealRing t={t} at={T.lake} x={960} y={620} r={310} color="#FF8A9A" />
      <HeroObject t={t} at={T.lake} src={EL('natron-lake-tile')} ar={AR.tile} x={960} y={620} h={420} glow="#FF4B5B" enter="rise" id="c4s1hero" />
      <WordPop t={t} id="c4s1w" y={190} size={130} right={right} words={[{w: 'بحيرة', at: T.lake}, {w: 'نيترون', at: T.natron, tone: 'gold'}]} />
    </g>
  );
};

// ================================================================= S2 · 162.35 · «يمكن شفت صورها قبل: طيور واقفة على صخرة، بس مو حيّة»
const PH = {x: 960, y: 470, w: 860, h: 520};
/** the heartbeat trace (photo-local, under the bird): two beats then flat */
const ECG: React.FC<{t: number; w: number; y: number}> = ({t, w, y}) => {
  if (t < T.ecg) return null;
  const head = clamp01((t - T.ecg) / (T.notAlive - T.ecg));
  const flat = t >= T.notAlive;
  const x0 = -w / 2, beat = (cx: number) => `L${cx - 30} ${y} L${cx - 14} ${y - 70} L${cx + 4} ${y + 46} L${cx + 18} ${y - 20} L${cx + 30} ${y}`;
  const d = `M${x0} ${y} ${beat(-w * 0.22)} ${beat(w * 0.08)} L${w / 2} ${y}`;
  const col = flat ? mixH('#5BF59A', '#9A98A8', clamp01((t - T.notAlive) / 0.4)) : '#5BF59A';
  [-0.22, 0.08].forEach((u, i) => {
    const at = T.ecg + ((u + 0.5) * (T.notAlive - T.ecg));
    cueSfx('blip', `c4-ecg-${i}`, t >= at && t < at + 0.2, PH.x, {at, hit: 0.02});
  });
  return (
    <g fill="none" strokeLinejoin="round" strokeLinecap="round">
      <path d={d} stroke={OUT} strokeWidth={13} pathLength={1} strokeDasharray={`${head} 1`} />
      <path d={d} stroke={col} strokeWidth={6} pathLength={1} strokeDasharray={`${head} 1`} />
      {!flat && <circle cx={x0 + head * w} cy={y} r={9} fill="#DFFFE9" />}
    </g>
  );
};
export const S2: React.FC<{t: number}> = ({t}) => {
  const g = uid('c4s2', 'bg');
  const u = clamp01((t - T.photo) / 0.22);
  const sc = lerp(1.7, 1, ease.out(u)), rot = lerp(-18, -3, ease.out(u));
  const z = lerp(1, 1.28, ease.inOut(clamp01((t - T.birds) / 1.1)));
  cueSfx('swish', 'c4-s2-slap', t >= T.photo && t < T.photo + 0.3, PH.x, {at: T.photo, hit: 0.2});
  return (
    <g>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1E0E3C" /><stop offset="1" stopColor="#0E0624" /></linearGradient>
        <linearGradient id={g + 'd'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4A2A54" /><stop offset="1" stopColor="#24122E" /></linearGradient>
      </defs>
      <g transform={zoomT(z, PH.x, PH.y + 40)}>
        <rect x={-100} y={-100} width={W + 200} height={H + 200} fill={`url(#${g})`} />
        {/* the desk */}
        <path d="M-100 700 L2020 700 L2020 1200 L-100 1200 Z" fill={`url(#${g}d)`} stroke={OUT} strokeWidth={6} />
        <path d="M-100 712 L2020 712" stroke="#7A5A84" strokeWidth={5} opacity={0.6} />
        {/* one warm lamp */}
        <Glow x={560} y={640} rx={900} ry={520} color="#FFC77A" o={0.32} id="c4s2lamp" />
        <path d="M250 -20 L330 120" stroke="#2A2040" strokeWidth={18} strokeLinecap="round" />
        <path d="M250 120 L410 120 L380 60 L280 60 Z" fill="#3A2E58" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
        <path d="M262 124 L500 760 L-20 760 Z" fill="#FFD9A0" opacity={0.07} />
        {/* a camera lying on the desk — the clue */}
        <Pic src={EL('photo-camera')} x={1620} y={760} h={210} ar={AR.camera} rot={-6} id="c4s2cam" />
        {u > 0 && (
          <g transform={`translate(${PH.x} ${PH.y}) rotate(${rot}) scale(${sc})`} opacity={u}>
            <PhotoPrint w={PH.w} h={PH.h} id="c4s2photo" />
            <ECG t={t} w={PH.w * 0.86} y={PH.h * 0.34} />
          </g>
        )}
        {u > 0 && u < 1 && <Glow x={PH.x} y={PH.y} rx={700} color="#FFFFFF" o={0.5 * (1 - u)} id="c4s2fl" />}
      </g>
      {t >= T.notAlive && <NPill text="مو حيّة" x={1500} y={850} size={56} kind="red" id="c4s2p" p={(t - T.notAlive) / 0.3} />}
    </g>
  );
};

// ================================================================= S3 · 166.31 · «متحجرة، كأنها تماثيل»
export const S3: React.FC<{t: number}> = ({t}) => {
  const g = uid('c4s3', 'bg');
  const k = ease.inOut(clamp01((t - T.stone) / 1.25)); // stone creeps up from the feet
  const lift = move(t, T.statue, [0, 0], [0, -90], 0.45)[1];
  const plinthY = move(t, T.statue, [0, 1200], [0, 800], 0.45)[1];
  const spot = clamp01((t - T.statue) / 0.12);
  const back = ease.out(clamp01((t - T.statue - 0.15) / 0.5));
  const bh = 660, by = 830 - bh / 2 + lift; // bird centre (feet on the rock at 830 + lift)
  const edge = by - bh / 2 + (1 - k) * bh;
  cueSfx('thump', 'c4-s3-plinth', t >= T.statue && t < T.statue + 0.3, 960, {at: T.statue, hit: 0.4});
  return (
    <g>
      <defs>
        <radialGradient id={g} cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#3A2258" /><stop offset="1" stopColor="#0C0420" /></radialGradient>
      </defs>
      <rect x={-100} y={-100} width={W + 200} height={H + 200} fill={`url(#${g})`} />
      <path d="M-100 840 L2020 840 L2020 1200 L-100 1200 Z" fill="#160A2C" />
      <path d="M-100 840 L2020 840" stroke="#5A3A7A" strokeWidth={5} opacity={0.7} />
      {/* the gallery: two more statues behind, smaller */}
      {back > 0 && [480, 1440].map((x, i) => (
        <g key={i} opacity={back}>
          <Spotlight x={x} y={830} top={-40} w={360} id={`c4s3sb${i}`} o={0.6} />
          <rect x={x - 120} y={700} width={240} height={140} fill="#2A2040" stroke={OUT} strokeWidth={6} />
          <rect x={x - 132} y={690} width={264} height={22} fill="#3A3052" stroke={OUT} strokeWidth={5} />
          <Pic src={EL('stone-flamingo')} x={x} y={700 - 190} h={380} ar={AR.stone} filter="brightness(0.72)" id={`c4s3b${i}`} />
        </g>
      ))}
      {spot > 0 && <Spotlight x={960} y={plinthY} top={-60} w={640} id="c4s3spot" o={spot} />}
      <rect x={960 - 230} y={plinthY} width={460} height={420} fill="#2E2446" stroke={OUT} strokeWidth={7} />
      <rect x={960 - 250} y={plinthY - 14} width={500} height={30} fill="#40365C" stroke={OUT} strokeWidth={6} />
      {/* the bird: stone from the feet up; the pink fades upward */}
      <Pic src={EL('stone-flamingo')} x={960} y={by} h={bh} ar={AR.stone} id="c4s3bird" />
      <Pic src={EL('stone-flamingo')} x={960} y={by} h={bh} ar={AR.stone} filter={PINK_CSS} keep={1 - k} id="c4s3pink" />
      {k > 0.02 && k < 0.98 && Array.from({length: 9}, (_, i) => {
        const gx = 960 + (rand(i * 7) - 0.5) * bh * 0.34, gy = edge + (rand(i * 3) - 0.5) * 18;
        return <Sparkle key={i} x={gx} y={gy} r={8 + rand(i) * 10} o={0.8} color="#FFFFFF" />;
      })}
      {t >= T.s3 + 0.1 && <NPill text="متحجرة" x={1500} y={220} size={56} kind="white" id="c4s3p" p={(t - T.s3 - 0.1) / 0.3} />}
    </g>
  );
};

// ================================================================= S4 · 168.53 · «والصور انتشرت بعنوان: البحيرة اللي تحوّل الحيوانات لحجر»
const PHONES: {x: number; y: number}[] = [{x: 1660, y: 520}, {x: 1300, y: 610}, {x: 960, y: 500}, {x: 620, y: 610}, {x: 260, y: 520}];
const phoneScreen = (
  <g>
    <rect x={0} y={0} width={450} height={900} fill="#140A2A" />
    <circle cx={380} cy={80} r={30} fill="#2A1E48" stroke={GOLD} strokeWidth={5} />
    <rect x={150} y={64} width={190} height={30} rx={15} fill="#3A2E5A" />
    <g transform="translate(225 360)"><PhotoPic w={410} h={420} /></g>
    <path d="M70 640 C70 610 110 610 110 640 C110 610 150 610 150 640 C150 680 110 700 110 710 C110 700 70 680 70 640 Z" fill={RED} stroke={OUT} strokeWidth={4} />
    <path d="M300 660 L360 620 L360 645 Q400 645 410 690 Q390 665 360 668 L360 694 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    {[760, 812].map((y, i) => <rect key={y} x={24 + i * 70} y={y} width={402 - i * 70} height={24} rx={12} fill="#3A2E5A" />)}
  </g>
);
const FrontPage: React.FC<{t: number}> = ({t}) => {
  const u = clamp01((t - T.title) / 0.22);
  if (u <= 0) return null;
  const sc = lerp(1.8, 1, ease.out(u)), rot = lerp(-20, -2, ease.out(u));
  const pw = 1060, ph = 800, fs = 84;
  const w1 = textWidth('الحيوانات', fs), w2 = textWidth('لحجر', fs), gap = 24, tot = w1 + gap + w2;
  const gold = t >= T.hajar;
  const gq = gold ? popRef(clamp01((t - T.hajar) / 0.3)) : {s: 1, o: 1};
  cueSfx('pop', 'c4-s4-hajar', t >= T.hajar && t < T.hajar + 0.3, 960, {at: T.hajar, hit: 0.125});
  const txt = (s: string, x: number, y: number, size: number, fill: string, weight = 900) => (
    <text x={x} y={y} fontSize={size} fontFamily={nightFont()} fontWeight={weight} textAnchor="middle" dominantBaseline="central" fill={fill}>{s}</text>
  );
  const hx = -tot / 2 + w2 / 2;
  return (
    <g transform={`translate(960 520) rotate(${rot}) scale(${sc})`} opacity={u} {...lb('text', 'c4s4front')}>
      <rect x={-pw / 2 + 14} y={-ph / 2 + 20} width={pw} height={ph} fill="#000000" opacity={0.4} />
      <rect x={-pw / 2} y={-ph / 2} width={pw} height={ph} fill="#F3EEDF" stroke={OUT} strokeWidth={6} />
      {txt('الجريدة اليومية', 0, -ph / 2 + 50, 40, '#2A2A3E', 800)}
      <line x1={-pw / 2 + 30} x2={pw / 2 - 30} y1={-ph / 2 + 90} y2={-ph / 2 + 90} stroke="#2A2A3E" strokeWidth={5} />
      {txt('البحيرة اللي تحوّل', 0, -ph / 2 + 165, fs, '#C8162E')}
      {txt('الحيوانات', tot / 2 - w1 / 2, -ph / 2 + 265, fs, '#C8162E')}
      {gold && <g transform={`translate(${hx} ${-ph / 2 + 265}) scale(${gq.s})`}><ellipse rx={w2 * 0.8} ry={70} fill={GOLD} opacity={0.35} /></g>}
      <g transform={`translate(${hx} ${-ph / 2 + 265}) scale(${gq.s})`}>
        {gold ? <text x={0} y={0} fontSize={fs} fontFamily={nightFont()} fontWeight={900} textAnchor="middle" dominantBaseline="central" fill={GOLD} stroke={OUT} strokeWidth={8} paintOrder="stroke">لحجر</text> : txt('لحجر', 0, 0, fs, '#C8162E')}
      </g>
      <g transform="translate(0 110)"><PhotoPrint w={560} h={340} b={12} id="c4s4pic" /></g>
      {[-1, 1].map((sd) => [0, 1, 2, 3, 4, 5].map((k) => <rect key={`${sd}${k}`} x={sd < 0 ? -pw / 2 + 30 : pw / 2 - 30 - 150} y={-40 + k * 50} width={150 - (k % 3) * 20} height={14} rx={7} fill="#B9B29C" />))}
      {[0, 1].map((k) => <rect key={k} x={-pw / 2 + 30} y={ph / 2 - 62 + k * 26} width={pw - 60 - k * 300} height={12} rx={6} fill="#B9B29C" />)}
    </g>
  );
};
export const S4: React.FC<{t: number}> = ({t}) => {
  const g = uid('c4s4', 'bg');
  const dim = ease.inOut(clamp01((t - T.title) / 0.4));
  return (
    <g>
      <defs><radialGradient id={g} cx="0.5" cy="0.5" r="0.8"><stop offset="0" stopColor="#3A1848" /><stop offset="1" stopColor="#0C0420" /></radialGradient></defs>
      <rect x={-100} y={-100} width={W + 200} height={H + 200} fill={`url(#${g})`} />
      <Bokeh t={t} n={18} color="#FF7A9A" seed={8} />
      {dim > 0 && <g opacity={dim}><PaperStorm t={t} n={14} seed={4} /></g>}
      <g opacity={1 - dim * 0.45} transform={zoomT(1 - dim * 0.12, 960, 560)}>
        {/* share arrows hop from phone to phone */}
        {PHONES.slice(0, -1).map((p, i) => {
          const q = PHONES[i + 1], at = T.viral + (i + 1) * 0.13 - 0.12;
          const k = ease.inOut(clamp01((t - at) / 0.35));
          if (k <= 0 || t > at + 0.9) return null;
          const c: P2 = [(p.x + q.x) / 2, Math.min(p.y, q.y) - 300];
          const pt = (s: number): P2 => [(1 - s) ** 2 * p.x + 2 * (1 - s) * s * c[0] + s * s * q.x, (1 - s) ** 2 * (p.y - 200) + 2 * (1 - s) * s * c[1] + s * s * (q.y - 200)];
          const pts = Array.from({length: 21}, (_, j) => pt((j / 20) * k));
          const hd = pts[pts.length - 1];
          cueSfx('swish', `c4-s4-share-${i}`, t >= at && t < at + 0.3, hd[0], {at, hit: 0.15, gain: 0.6});
          return (
            <g key={i} opacity={1 - clamp01((t - at - 0.6) / 0.3)}>
              <path d={'M' + pts.map((pp) => pp.join(' ')).join(' L')} fill="none" stroke={GOLD} strokeWidth={7} strokeDasharray="2 16" strokeLinecap="round" />
              <circle cx={hd[0]} cy={hd[1]} r={12} fill={GOLD} stroke={OUT} strokeWidth={4} />
            </g>
          );
        })}
        {PHONES.map((p, i) => <Phone key={i} t={t} at={T.viral + i * 0.13} x={p.x} y={p.y} h={420} glow={i === 2 ? GOLD : '#FF7A9A'} id={`c4s4ph${i}`} screen={phoneScreen} />)}
      </g>
      {t < T.viral + 0.5 && (() => { const q = popRef(clamp01((t - T.s4 + 0.3) / 0.3)); const o = 1 - clamp01((t - T.viral - 0.2) / 0.25); return <g transform={`translate(960 520) rotate(-3) scale(${q.s * 0.62})`} opacity={q.o * o}><PhotoPrint w={860} h={520} id="c4s4orig" /></g>; })()}
      <FrontPage t={t} />
    </g>
  );
};

// ================================================================= S5 · 173.29 · «البحيرة في تنزانيا، ولونها أحمر، ومويتها قاسية بشكل ما يتصدق»
const S5K: PK[] = [[T.s5, 0.62, 0.5, 1.06], [T.s5 + 5.6, 0.4, 0.5, 1.18]];
const MAP = {region: [[27.5, -13], [42.5, 2]] as [[number, number], [number, number]], x: 1390, y: 100, w: 420, h: 400};
export const S5: React.FC<{t: number}> = ({t}) => {
  const cam = plateAt(t, S5K);
  const lakeTop = cam.pt(0.5, 0.29)[1], lakeBot = cam.pt(0.5, 0.6)[1];
  const lc = cam.pt(0.5, 0.45);
  const redK = ease.out(clamp01((t - T.red) / 1.2));
  const fizz = clamp01((t - T.harsh) / 0.4);
  const danger = t >= T.unreal ? ease.out(clamp01((t - T.unreal) / 0.4)) * (0.65 + 0.35 * Math.sin((t - T.unreal) * 6)) : 0;
  const mq = popRef(clamp01((t - T.tanz) / 0.3));
  const proj = nightProj(MAP.region, MAP.w, MAP.h, MAP.x, MAP.y);
  const pin = proj(36.05, -2.42);
  const g = uid('c4s5', 'r');
  cueSfx('pop', 'c4-s5-map', t >= T.tanz && t < T.tanz + 0.3, MAP.x + MAP.w / 2, {at: T.tanz, hit: 0.125});
  return (
    <g>
      <KeyPlate t={t} src={LAKE_BG} keys={S5K} id="c4s5plate" />
      <PlateFx t={t} kind="dust" density={0.8} color="#FFC0CC" seed={5} />
      {/* the water deepens red, a slow ripple spreads */}
      <defs><linearGradient id={g} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FF1A3A" stopOpacity="0" /><stop offset="0.5" stopColor="#D0102E" stopOpacity="1" /><stop offset="1" stopColor="#FF1A3A" stopOpacity="0" /></linearGradient></defs>
      {redK > 0 && <rect x={0} y={lakeTop} width={W} height={lakeBot - lakeTop} fill={`url(#${g})`} opacity={0.32 * redK} />}
      {redK > 0 && [0, 0.5, 1].map((d, i) => {
        const e = clamp01((t - T.red - d * 0.6) / 2.2);
        if (e <= 0 || e >= 1) return null;
        return <ellipse key={i} cx={lc[0]} cy={lc[1]} rx={60 + 1100 * ease.out(e)} ry={(60 + 1100 * ease.out(e)) * 0.14} fill="none" stroke="#FF3A50" strokeWidth={8} opacity={0.7 * (1 - e)} />;
      })}
      {/* fizz on the salt crusts */}
      {fizz > 0 && Array.from({length: 34}, (_, i) => {
        const bx = (rand(i * 11) * 1.1 - 0.05) * W, life = (t * 0.9 + rand(i * 7)) % 1;
        const by = lakeTop + rand(i * 5) * (lakeBot - lakeTop) - life * 60;
        return <circle key={i} cx={bx} cy={by} r={4 + rand(i) * 6} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={fizz * 0.8 * Math.sin(Math.PI * life)} />;
      })}
      {fizz > 0 && Array.from({length: 8}, (_, i) => {
        const life = (t * 0.35 + i / 8) % 1, bx = 120 + i * 240 + Math.sin(t + i) * 20;
        return <path key={'w' + i} d={`M${bx} ${lakeBot - 40 - life * 200} q20 -30 0 -60 q-20 -30 0 -60`} fill="none" stroke="#F2E6F0" strokeWidth={14} strokeLinecap="round" opacity={fizz * 0.35 * Math.sin(Math.PI * life)} />;
      })}
      {/* danger along the shore */}
      {danger > 0 && <Glow x={960} y={lakeBot} rx={1150} ry={60} color="#FF2A3A" o={danger} id="c4s5d" />}
      {/* the inset map: Tanzania */}
      {t >= T.tanz && (
        <g transform={`translate(${MAP.x + MAP.w / 2} ${MAP.y + MAP.h / 2}) scale(${mq.s}) translate(${-(MAP.x + MAP.w / 2)} ${-(MAP.y + MAP.h / 2)})`} opacity={mq.o}>
          <rect x={MAP.x - 10} y={MAP.y - 10} width={MAP.w + 20} height={MAP.h + 20} rx={22} fill="#0E0626" opacity={0.85} stroke="#57D9FA" strokeWidth={5} />
          <NightMap t={t} id="c4s5map" region={MAP.region} x={MAP.x} y={MAP.y} w={MAP.w} h={MAP.h} mode="neon" neon="#57D9FA"
            areas={[{countries: ['Kenya', 'Uganda', 'Rwanda', 'Burundi', 'Mozambique', 'Zambia', 'Malawi', 'Dem. Rep. Congo'], fill: '#1A1440'}, {countries: ['Tanzania'], fill: '#8A1E3A', outline: '#FF6B7A'}]} />
          <circle cx={pin[0]} cy={pin[1]} r={26} fill="#FF2A3A" opacity={0.35 + 0.2 * Math.sin(t * 5)} />
          <path d={`M${pin[0]} ${pin[1]} l-16 -34 a18 18 0 1 1 32 0 Z`} fill={RED} stroke={OUT} strokeWidth={5} />
          <circle cx={pin[0]} cy={pin[1] - 44} r={7} fill="#FFFFFF" />
        </g>
      )}
      {t >= T.tanz + 0.15 && <NPill text="تنزانيا" x={MAP.x + MAP.w / 2} y={MAP.y + MAP.h + 60} size={52} kind="white" id="c4s5p" p={(t - T.tanz - 0.15) / 0.3} />}
      {t >= T.harsh && <NPill text="قاسية" x={700} y={lakeBot + 150} size={60} kind="red" id="c4s5h" p={(t - T.harsh) / 0.3} />}
    </g>
  );
};

// ================================================================= S6 · 178.69 · «مالحة مَرّة، وقوية لدرجة إنها تحرق الجلد والعيون»
const CRYST: [number, number, number, number][] = Array.from({length: 18}, (_, i) => {
  const rim = i < 9;
  return [rim ? -200 + i * 50 : -150 + rand(i * 5) * 300, rim ? -292 + (i % 2) * 12 : 120 + rand(i * 3) * 140, rim ? 1.3 + rand(i * 9) * 0.9 : 0.8 + rand(i * 9) * 0.6, (rand(i) - 0.5) * 40];
});
export const S6: React.FC<{t: number}> = ({t}) => {
  const B = {x: 720, y: 600, h: 580};
  cueSfx('sparkle', 'c4-s6-salt', t >= T.salty && t < T.salty + 0.3, B.x, {at: T.salty, hit: 0.3});
  return (
    <g>
      <ScienceWorld t={t} id="c4s6" />
      <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#5A0A1E" opacity={0.38} />
      <HoloRing x={B.x} y={B.y + 310} rx={360} t={t} />
      <Glow x={B.x} y={B.y} rx={360} color="#FF3A50" o={0.4} id="c4s6g" />
      <Beaker x={B.x} y={B.y} h={B.h} t={t} id="c4s6beaker" />
      {/* salt crystals grow on the rim and inside */}
      {CRYST.map(([cx, cy, s, r], i) => {
        const at = T.salty + i * 0.07;
        const k = ease.out(clamp01((t - at) / 0.4));
        if (k <= 0) return null;
        return <SaltCube key={i} x={B.x + cx} y={B.y + cy} s={s * k} rot={r} />;
      })}
      {t >= T.salty && Array.from({length: 6}, (_, i) => {
        const tw = Math.sin(t * 4 + i * 1.7);
        return tw > 0.2 ? <Sparkle key={i} x={B.x - 160 + rand(i * 3) * 320} y={B.y - 240 + rand(i * 7) * 400} r={14 * tw} o={tw} color="#FFFFFF" /> : null;
      })}
      {t >= T.salty + 0.1 && <NPill text="مالحة مَرّة" x={B.x} y={150} size={60} kind="white" id="c4s6p" p={(t - T.salty - 0.1) / 0.3} />}
      <Hazard x={1380} y={350} t={t} at={T.skin} kind="hand" id="c4s6hand" />
      <Hazard x={1380} y={760} t={t} at={T.eyes} kind="eye" id="c4s6eye" />
    </g>
  );
};

// ================================================================= S7 · 182.87 · «قريبة من قوة المنظفات القوية اللي عندك في البيت»
const Tube: React.FC<{x: number; y: number; t: number; level: number; color: string; id: string}> = ({x, y, level, color, id}) => {
  const w = 120, h = 440, g = uid('c4tube', id);
  return (
    <g transform={`translate(${x} ${y})`} {...lb('object', id)}>
      <defs><clipPath id={g}><rect x={-w / 2 + 8} y={-h} width={w - 16} height={h - 6} rx={(w - 16) / 2} /></clipPath></defs>
      <rect x={-w / 2} y={-h - 8} width={w} height={h + 8} rx={w / 2} fill="#FFFFFF" opacity={0.12} />
      <g clipPath={`url(#${g})`}>
        <rect x={-w / 2} y={-level * h} width={w} height={level * h + 10} fill={color} />
        <rect x={-w / 2 + 16} y={-level * h} width={18} height={level * h} fill="#FFFFFF" opacity={0.3} />
      </g>
      {[0.25, 0.5, 0.75].map((k) => <line key={k} x1={w / 2 - 34} x2={w / 2 - 10} y1={-k * h} y2={-k * h} stroke="#FFFFFF" strokeWidth={4} opacity={0.7} />)}
      <rect x={-w / 2} y={-h - 8} width={w} height={h + 8} rx={w / 2} fill="none" stroke={OUT} strokeWidth={8} />
      <rect x={-w / 2 + 6} y={-h - 2} width={w - 12} height={h - 4} rx={w / 2 - 6} fill="none" stroke="#E8F4FF" strokeWidth={3} opacity={0.6} />
    </g>
  );
};
const Cleaner: React.FC<{x: number; y: number; id: string}> = ({x, y, id}) => (
  <g transform={`translate(${x} ${y})`} {...lb('object', id)}>
    <ellipse cx={0} cy={6} rx={100} ry={14} fill="#000000" opacity={0.35} />
    <path d="M-70 0 L-70 -230 Q-70 -270 -30 -280 L-30 -320 L30 -320 L30 -280 Q70 -270 70 -230 L70 0 Z" fill="#F4F6FF" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-42 -330 L50 -330 L50 -400 L-10 -400 L-60 -372 L-42 -360 Z" fill="#3A8BFF" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <path d="M10 -330 L10 -290 Q10 -276 -4 -278" fill="none" stroke={OUT} strokeWidth={10} strokeLinecap="round" />
    <rect x={-54} y={-200} width={108} height={150} rx={14} fill="#57D9FA" stroke={OUT} strokeWidth={6} />
    <rect x={-30} y={-152} width={60} height={60} rx={8} transform="rotate(45 0 -122)" fill="#FF8A2A" stroke={OUT} strokeWidth={5} />
    <path d="M-10 -134 L10 -110 M10 -134 L-10 -110" stroke={OUT} strokeWidth={6} strokeLinecap="round" />
    <rect x={-52} y={-246} width={16} height={200} rx={8} fill="#FFFFFF" opacity={0.6} />
  </g>
);
export const S7: React.FC<{t: number}> = ({t}) => {
  const z = lerp(1.18, 1.0, ease.inOut(clamp01((t - T.home) / 0.8)));
  const rise = move(t, T.tubes, [0, 520], [0, 0], 0.55)[1];
  const fk = ease.out(clamp01((t - T.fill) / 0.8));
  const bx = moveTo(t, T.cleaner, -220, 500, 0.6);
  const TOP = 760;
  cueSfx('whoosh', 'c4-s7-tubes', t >= T.tubes && t < T.tubes + 0.3, 960, {at: T.tubes, hit: 0.3, gain: 0.6});
  cueSfx('swoosh', 'c4-s7-bottle', t >= T.cleaner && t < T.cleaner + 0.3, bx, {at: T.cleaner, hit: 0.3});
  cueSfx('whoosh', 'c4-s7-back', t >= T.home && t < T.home + 0.3, 960, {at: T.home, hit: 0.3, gain: 0.6});
  return (
    <g transform={zoomT(z, 960, 600)}>
      <RoomWorld t={t} id="c4s7room" winX={1400} />
      {/* a shelf with jars */}
      <rect x={180} y={300} width={520} height={20} fill="#7A4A3A" stroke={OUT} strokeWidth={5} />
      {[230, 320, 430, 560].map((x, i) => <rect key={x} x={x} y={300 - (70 + (i % 2) * 30)} width={60 + (i % 2) * 20} height={70 + (i % 2) * 30} rx={10} fill={['#E8D2B0', '#B9D8F0', '#F0C0C8', '#C8E8B0'][i]} stroke={OUT} strokeWidth={5} />)}
      <Tube x={840} y={TOP + rise} t={t} level={0.88 * fk} color="#3A8BFF" id="c4s7tubeA" />
      <Tube x={1140} y={TOP + rise} t={t} level={0.84 * fk} color={RED} id="c4s7tubeB" />
      {/* the counter */}
      <rect x={-100} y={TOP} width={W + 200} height={40} fill="#9A6A4A" stroke={OUT} strokeWidth={7} />
      <rect x={-100} y={TOP + 40} width={W + 200} height={400} fill="#5A3A3A" stroke={OUT} strokeWidth={7} />
      {[-40, 340, 720, 1100, 1480].map((x) => <rect key={x} x={x + 20} y={TOP + 70} width={340} height={300} rx={14} fill="#6A4646" stroke={OUT} strokeWidth={5} />)}
      {[200, 580, 960, 1340, 1720].map((x) => <rect key={x} x={x - 30} y={TOP + 100} width={60} height={14} rx={7} fill="#D8B88A" stroke={OUT} strokeWidth={3} />)}
      <Beaker x={1500} y={TOP - 150} h={300} t={t} level={0.6} id="c4s7beaker" />
      <Cleaner x={bx} y={TOP} id="c4s7cleaner" />
      {t >= T.fill + 0.1 && <NPill text="المنظفات" x={840} y={TOP + 120} size={50} kind="white" id="c4s7pA" p={(t - T.fill - 0.1) / 0.3} />}
      {t >= T.fill + 0.2 && <NPill text="البحيرة" x={1140} y={TOP + 120} size={50} kind="red" id="c4s7pB" p={(t - T.fill - 0.2) / 0.3} />}
    </g>
  );
};

// ================================================================= S8 · 186.07 · «وحرارتها أحيانًا توصل 60 درجة»
const Thermo: React.FC<{x: number; y: number; level: number; id: string}> = ({x, y, level, id}) => {
  const h = 620, w = 84, br = 70;
  return (
    <g transform={`translate(${x} ${y})`} {...lb('object', id)}>
      <rect x={-w / 2} y={-h} width={w} height={h} rx={w / 2} fill="#FFFFFF" opacity={0.22} stroke={OUT} strokeWidth={9} />
      <circle cx={0} cy={br * 0.5} r={br} fill="#FFFFFF" opacity={0.22} stroke={OUT} strokeWidth={9} />
      <rect x={-17} y={-h * level} width={34} height={h * level + 20} rx={17} fill="#FF2A3A" />
      <circle cx={0} cy={br * 0.5} r={br - 14} fill="#FF2A3A" />
      <rect x={-w / 2} y={-h} width={w} height={h} rx={w / 2} fill="none" stroke={GOLD} strokeWidth={4} />
      {Array.from({length: 9}, (_, i) => <line key={i} x1={w / 2 - 26} x2={w / 2 - 6} y1={-80 - i * 60} y2={-80 - i * 60} stroke={OUT} strokeWidth={5} />)}
      <rect x={-w / 2 + 12} y={-h + 30} width={12} height={h - 80} rx={6} fill="#FFFFFF" opacity={0.6} />
    </g>
  );
};
const S8K: PK[] = [[T.s8, 0.5, 0.47, 1.9], [T.s8 + 3.4, 0.56, 0.45, 2.05]];
export const S8: React.FC<{t: number}> = ({t}) => {
  const [, ty] = move(t, T.s8 - 0.05, [0, -900], [0, 0], 0.45, ease.in);
  const splash = clamp01((t - T.s8 - 0.4) / 0.7);
  const lv = lerp(0.12, 0.93, ease.inOut(clamp01((t - T.climb) / (T.sixty - T.climb))));
  const heat = 0.6 + 0.6 * clamp01((t - T.sixty) / 0.6);
  const WL = 780; // water line
  return (
    <g>
      <KeyPlate t={t} src={LAKE_BG} keys={S8K} id="c4s8plate" />
      <rect x={0} y={0} width={W} height={H} fill="#3A0618" opacity={0.25} />
      {/* steam + heat haze */}
      {Array.from({length: 12}, (_, i) => {
        const life = (t * 0.32 * heat + i / 12) % 1, bx = 60 + i * 160 + Math.sin(t * 1.2 + i) * 30;
        return <path key={i} d={`M${bx} ${WL + 40 - life * 520} q26 -40 0 -80 q-26 -40 0 -80`} fill="none" stroke="#FFE6EE" strokeWidth={22 * (0.6 + life)} strokeLinecap="round" opacity={0.28 * heat * Math.sin(Math.PI * life)} />;
      })}
      <Thermo x={720} y={WL + ty} level={lv} id="c4s8thermo" />
      {/* water in front of the bulb */}
      <rect x={0} y={WL + 30} width={W} height={H - WL} fill="#B0102A" opacity={0.5} />
      <path d={`M0 ${WL + 30} Q480 ${WL + 18 + Math.sin(t * 2) * 6} 960 ${WL + 30} T1920 ${WL + 30}`} fill="none" stroke="#FF8A9A" strokeWidth={5} opacity={0.7} />
      {Array.from({length: 14}, (_, i) => {
        const life = (t * 0.8 + rand(i * 9)) % 1;
        return <circle key={'b' + i} cx={rand(i * 13) * W} cy={WL + 260 - life * 230} r={5 + rand(i) * 7} fill="none" stroke="#FFD0D8" strokeWidth={3} opacity={0.7 * Math.sin(Math.PI * life)} />;
      })}
      {splash > 0 && splash < 1 && Array.from({length: 12}, (_, i) => {
        const a = Math.PI * (0.15 + 0.7 * (i / 11)), v = 260 + rand(i) * 160;
        const px = 720 + Math.cos(a) * v * splash * (i % 2 ? 1 : -1), py = WL + 20 - Math.sin(a) * v * splash + 600 * splash * splash;
        return <circle key={'s' + i} cx={px} cy={py} r={10 + rand(i * 3) * 8} fill="#FF4A5A" stroke={OUT} strokeWidth={3} opacity={1 - splash} />;
      })}
      <Glow x={1260} y={450} rx={300} color={GOLD} o={t >= T.sixty ? 0.35 : 0} id="c4s8g" />
      <CountNumber t={t} at={T.count} value="60" x={1260} y={440} size={180} tone="gold" id="c4s8n" dur={T.sixty - T.count} />
      {t >= T.deg && <NPill text="درجة" x={1260} y={610} size={60} kind="white" id="c4s8p" p={(t - T.deg) / 0.3} />}
    </g>
  );
};

// ================================================================= S9 / S10 · the split: ordinary shore vs Natron
const BIRD_L: P2 = [480, 800], BIRD_R: P2 = [1440, 800];
const S9K: PK[] = [[T.s9, 0.75, 0.62, 1.3], [T.s10 + 3.7, 0.75, 0.62, 1.36]];
const SplitWorld: React.FC<{t: number; left: boolean}> = ({t, left}) => {
  const g = uid('c4split', 'l');
  return (
    <g>
      <g>
        <defs><clipPath id={g + 'r'}><rect x={960} y={-200} width={1300} height={1500} /></clipPath></defs>
        <g clipPath={`url(#${g}r)`}><KeyPlate t={t} src={LAKE_BG} keys={S9K} id="c4s9plate" /></g>
      </g>
      {left && (
        <g>
          <defs><linearGradient id={g} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A2058" /><stop offset="1" stopColor="#6A5A9A" /></linearGradient></defs>
          <rect x={-300} y={-200} width={1260} height={760} fill={`url(#${g})`} />
          <path d="M-300 470 Q200 420 560 460 Q800 480 960 450 L960 560 L-300 560 Z" fill="#3A4A6A" stroke={OUT} strokeWidth={5} />
          <path d="M-300 560 L960 560 L960 1300 L-300 1300 Z" fill="#4E6A4A" stroke={OUT} strokeWidth={6} />
          <path d="M-300 520 Q300 500 960 530 L960 600 Q400 590 -300 600 Z" fill="#5A7AA0" opacity={0.9} />
          {Array.from({length: 26}, (_, i) => {
            const gx = -260 + rand(i * 3) * 1200, gy = 640 + rand(i * 5) * 380;
            return <path key={i} d={`M${gx} ${gy} l-8 -24 M${gx} ${gy} l0 -30 M${gx} ${gy} l9 -24`} stroke="#3A5A3A" strokeWidth={5} strokeLinecap="round" />;
          })}
        </g>
      )}
    </g>
  );
};
export const S9: React.FC<{t: number}> = ({t}) => {
  const fadeK = ease.inOut(clamp01((t - T.decay) / 0.55));
  const blow = clamp01((t - T.dust) / 0.9);
  const clockQ = popRef(clamp01((t - T.decay) / 0.3));
  const ring = t >= T.keepRing ? ease.out(clamp01((t - T.keepRing) / 0.4)) : 0;
  cueSfx('pop', 'c4-s9-clock', t >= T.decay && t < T.decay + 0.3, BIRD_L[0], {at: T.decay, hit: 0.125});
  return (
    <g>
      <SplitWorld t={t} left />
      {/* the gold seam */}
      <rect x={952} y={-50} width={16} height={1200} fill={GOLD} stroke={OUT} strokeWidth={4} />
      <Glow x={960} y={540} rx={60} ry={700} color={GOLD} o={0.5} id="c4s9seam" />
      {/* left: an ordinary death — the bird goes as usual */}
      <LyingBird x={BIRD_L[0]} y={BIRD_L[1]} s={1} ghost={fadeK} o={1 - blow} fill="#B8B4C4" id="c4s9bl" />
      {blow > 0 && blow < 1 && Array.from({length: 26}, (_, i) => {
        const px = BIRD_L[0] - 200 + rand(i * 3) * 300 + blow * (200 + rand(i) * 360), py = BIRD_L[1] - rand(i * 7) * 40 - blow * (60 + rand(i * 5) * 160);
        return <circle key={i} cx={px} cy={py} r={4 + rand(i * 11) * 7} fill="#D8D4E0" opacity={0.8 * (1 - blow)} />;
      })}
      {t >= T.decay && (
        <g transform={`translate(${BIRD_L[0]} 560) scale(${clockQ.s})`} opacity={clockQ.o * (1 - clamp01((t - T.usual - 0.4) / 0.3))}>
          <circle r={72} fill="#FFFFFF" stroke={OUT} strokeWidth={8} />
          {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-58} x2={0} y2={-48} stroke={OUT} strokeWidth={4} transform={`rotate(${i * 30})`} />)}
          <line x1={0} y1={0} x2={0} y2={-50} stroke={OUT} strokeWidth={7} strokeLinecap="round" transform={`rotate(${(t - T.decay) * 1400})`} />
          <line x1={0} y1={0} x2={0} y2={-34} stroke={RED} strokeWidth={7} strokeLinecap="round" transform={`rotate(${(t - T.decay) * 140})`} />
          <circle r={8} fill={OUT} />
        </g>
      )}
      {t >= T.usual && <NPill text="مثل العادة" x={BIRD_L[0]} y={330} size={56} kind="white" id="c4s9p" p={(t - T.usual) / 0.3} />}
      {/* right: the Natron bird stays */}
      <LyingBird x={BIRD_R[0]} y={BIRD_R[1]} s={1} fill={CHALK} id="c4s9br" />
      {ring > 0 && (
        <g>
          <ellipse cx={BIRD_R[0] - 50} cy={BIRD_R[1]} rx={290 + 14 * Math.sin((t - T.keepRing) * 5)} ry={110} fill="none" stroke={GOLD} strokeWidth={8} opacity={ring} />
          <Glow x={BIRD_R[0] - 50} y={BIRD_R[1]} rx={320} ry={140} color={GOLD} o={ring * 0.35} id="c4s9ring" />
        </g>
      )}
    </g>
  );
};

// S10 · 192.65 · «الأملاح تنشّفها وتحفظها، فتبقى بشكل يشبه الحجر» — push into the right bird
export const S10: React.FC<{t: number}> = ({t}) => {
  const k = ease.inOut(clamp01((t - T.s10) / 0.8));
  const z = lerp(1, 2.0, k);
  const [cx, cy] = move(t, T.s10, [960, 540], [BIRD_R[0] - 60, BIRD_R[1] - 40], 0.8);
  const tr = `translate(960 540) scale(${z.toFixed(4)}) translate(${-cx} ${-cy})`;
  const crust = ease.out(clamp01((t - T.keep) / 0.6));
  const sheen = clamp01((t - T.keep) / 0.9);
  const up = ease.out(clamp01((t - T.stoneLike) / 0.6));
  const steam = t >= T.dry ? clamp01((t - T.dry) / 0.3) * (1 - clamp01((t - T.stoneLike) / 0.5)) : 0;
  cueSfx('sparkle', 'c4-s10-salt', t >= T.s10 && t < T.s10 + 0.3, 960, {at: T.s10, hit: 0.3});
  return (
    <g>
      <g transform={tr}>
        <SplitWorld t={t} left={k < 0.6} />
        <rect x={952} y={-50} width={16} height={1200} fill={GOLD} stroke={OUT} strokeWidth={4} opacity={1 - k} />
        <LyingBird x={BIRD_R[0]} y={BIRD_R[1]} s={1} fill={mixH(CHALK, '#FFFFFF', crust * 0.6)} o={1 - up} id="c4s10b" />
        {/* salt crystals settle over it */}
        {Array.from({length: 18}, (_, i) => {
          const at = T.s10 + 0.2 + i * 0.05;
          const e = ease.out(clamp01((t - at) / 0.45));
          if (e <= 0 || up >= 1) return null;
          const fx = BIRD_R[0] - 230 + rand(i * 7) * 320, fy = BIRD_R[1] - 30 + rand(i * 3) * 40;
          return <SaltCube key={i} x={fx} y={lerp(fy - 260, fy, e)} s={0.55 + rand(i) * 0.4} rot={rand(i * 5) * 60 - 30} />;
        })}
        {/* steam wisps — drying */}
        {steam > 0 && Array.from({length: 6}, (_, i) => {
          const life = (t * 0.7 + i / 6) % 1, bx = BIRD_R[0] - 200 + i * 60;
          return <path key={i} d={`M${bx} ${BIRD_R[1] - 30 - life * 160} q12 -20 0 -40 q-12 -20 0 -40`} fill="none" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" opacity={steam * 0.55 * Math.sin(Math.PI * life)} />;
        })}
        {/* the glassy crust: a sheen sweeps across */}
        {sheen > 0 && sheen < 1 && up < 1 && <rect x={BIRD_R[0] - 260 + sheen * 420} y={BIRD_R[1] - 60} width={40} height={110} transform={`rotate(20 ${BIRD_R[0]} ${BIRD_R[1]})`} fill="#FFFFFF" opacity={0.55 * Math.sin(Math.PI * sheen)} />}
      </g>
      {/* it rises as the stone statue from the photo */}
      {up > 0 && (
        <g>
          <RevealRing t={t} at={T.stoneLike} x={960} y={560} r={300} color="#E8E4F0" />
          <g transform={`translate(960 900) scale(${lerp(0.9, 1, up)} ${lerp(0.3, 1, up)}) translate(-960 -900)`} opacity={up}>
            <Pic src={EL('stone-flamingo')} x={960} y={900 - 360} h={720} ar={AR.stone} glow="#FFFFFF" id="c4s10stone" />
          </g>
        </g>
      )}
      {t >= T.stoneLike + 0.2 && <NPill text="يشبه الحجر" x={1460} y={300} size={56} kind="white" id="c4s10p" p={(t - T.stoneLike - 0.2) / 0.3} />}
    </g>
  );
};

// ================================================================= S11 ★ · 196.31 · «الصور المشهورة هذي، المصوّر نفسه هو اللي جمع الطيور الميتة ووقّفها بهالشكل»
const S11K: PK[] = [[T.s11, 0.5, 0.55, 1.25], [T.s12, 0.53, 0.55, 1.3]];
const CAM: P2 = [430, 560];   // the camera on its tripod (screen)
const ROCK: P2 = [1170, 910]; // the rock top-centre where the bird will stand (base)
const ROW: P2[] = [[1600, 1000], [1820, 1010]];
const PG = {s: 1.05, y: 985};
export const S11: React.FC<{t: number}> = ({t}) => {
  // the camera world: starts pushed in on the camera, pulls back with the photo, punches in on the bird on the click
  const pull = ease.inOut(clamp01((t - T.photog) / 0.85));
  const zw = lerp(1.7, 1.0, pull) * lerp(1, 1.1, ease.inOut(clamp01((t - T.click) / 0.5)));
  const zc: P2 = t < T.click ? CAM : [lerp(CAM[0], ROCK[0], ease.inOut(clamp01((t - T.click) / 0.5))), lerp(CAM[1], 640, ease.inOut(clamp01((t - T.click) / 0.5)))];
  // the photographer
  const px = t < T.walk ? 1500 : t < T.click ? moveTo(t, T.walk, 1500, 1380, 0.65) : moveTo(t, T.click, 1380, 1560, 0.5);
  const walking = t >= T.walk && t < T.walk + 0.65;
  const pose = t < T.lift ? 'idle' : walking ? 'walk' : t < T.walk ? 'hold' : t < T.click ? 'up' : 'idle';
  const flip = t >= T.walk;
  // the carried bird (row → hands → rock)
  const hands: P2 = [px + (flip ? -1 : 1) * 10, PG.y - 160 * PG.s];
  const carried = t >= T.lift && t < T.stand;
  const [cbx, cby] = t < T.lift + 0.35 ? move(t, T.lift, ROW[0], [1500, PG.y - 160 * PG.s], 0.35) : hands;
  const standK = clamp01((t - T.stand) / 0.35);
  const tilt = t < T.stand ? -24 : lerp(-24, 0, ease.out(clamp01((t - T.stand) / 0.45)));
  const birdH = 540;
  // the photo (screen space): fills the frame → border glows → wobbles → flies into the camera
  const bk = ease.inOut(clamp01((t - T.border) / 0.4));
  const wob = t >= T.famous ? 2.2 * Math.sin((t - T.famous) * 13) * Math.exp(-(t - T.famous) * 2.2) : 0;
  const ps = t < T.photog ? lerp(1.0, 0.86, bk) * (1 + 0.01 * (t - T.s11)) : lerp(0.86, 0.075, ease.inOut(clamp01((t - T.photog) / 0.8)));
  const [phx, phy] = t < T.photog ? [960, 540] : move(t, T.photog, [960, 540], [CAM[0] - 30, CAM[1] - 20], 0.8);
  const photoO = 1 - clamp01((t - T.photog - 0.72) / 0.15);
  const clickK = clamp01((t - T.click) / 0.22);
  const fr = t >= T.click ? pressIn(clickK) : {s: 1, o: 0};
  cueSfx('whoosh', 'c4-s11-pull', t >= T.photog && t < T.photog + 0.3, 960, {at: T.photog, hit: 0.4});
  cueSfx('swish', 'c4-s11-lift', t >= T.lift && t < T.lift + 0.3, ROW[0][0], {at: T.lift, hit: 0.2});
  cueSfx('thump', 'c4-s11-stand', t >= T.stand && t < T.stand + 0.3, ROCK[0], {at: T.stand, hit: 0.3});
  return (
    <g>
      <g transform={zoomT(zw, zc[0], zc[1])}>
        <KeyPlate t={t} src={LAKE_BG} keys={S11K} id="c4s11plate" />
        <PlateFx t={t} kind="dust" density={0.7} color="#FFC0CC" seed={11} />
        {/* the rock (empty until he stands the bird on it) */}
        <path d={`M${ROCK[0] - 130} ${ROCK[1]} L${ROCK[0] - 110} ${ROCK[1] - 50} L${ROCK[0] - 40} ${ROCK[1] - 76} L${ROCK[0] + 60} ${ROCK[1] - 70} L${ROCK[0] + 124} ${ROCK[1] - 30} L${ROCK[0] + 136} ${ROCK[1]} Z`} fill="#2A2436" stroke={OUT} strokeWidth={7} strokeLinejoin="round" opacity={1 - standK} />
        {/* the row of dead (stone) birds on the sand */}
        <LyingBird x={ROW[1][0]} y={ROW[1][1]} s={0.85} rot={-4} id="c4s11r1" />
        {!carried && t < T.lift && <LyingBird x={ROW[0][0]} y={ROW[0][1]} s={0.85} rot={3} id="c4s11r0" />}
        {/* the tripod camera */}
        <g {...lb('object', 'c4s11tripod')}>
          <path d={`M${CAM[0] - 10} ${CAM[1] + 80} L${CAM[0] - 120} 950 M${CAM[0] - 10} ${CAM[1] + 80} L${CAM[0] - 10} 975 M${CAM[0] - 10} ${CAM[1] + 80} L${CAM[0] + 100} 950`} stroke={OUT} strokeWidth={18} strokeLinecap="round" />
          <path d={`M${CAM[0] - 10} ${CAM[1] + 80} L${CAM[0] - 120} 950 M${CAM[0] - 10} ${CAM[1] + 80} L${CAM[0] - 10} 975 M${CAM[0] - 10} ${CAM[1] + 80} L${CAM[0] + 100} 950`} stroke="#5A5470" strokeWidth={8} strokeLinecap="round" />
          <rect x={CAM[0] - 40} y={CAM[1] + 60} width={60} height={30} rx={6} fill="#3A3448" stroke={OUT} strokeWidth={5} />
        </g>
        <Pic src={EL('photo-camera')} x={CAM[0]} y={CAM[1]} h={230} ar={AR.camera} id="c4s11cam" />
        {/* the photographer (safari hat, vest) */}
        <g {...lb('object', 'c4s11man')}>
          <ellipse cx={px} cy={PG.y + 4} rx={90} ry={16} fill="#000000" opacity={0.35} />
          <StoryPerson x={px} y={PG.y} s={PG.s} t={t} id="c4s11pg" role="man" hat="safari" outfit="vest" rim={GOLD} pose={pose} flip={flip} />
        </g>
        {carried && <LyingBird x={cbx} y={cby} s={0.85} rot={flip ? 0 : 8} id="c4s11carry" />}
        {/* stood up on the rock, neck tilted into the famous pose */}
        {standK > 0 && (
          <g transform={`rotate(${tilt} ${ROCK[0]} ${ROCK[1]})`}>
            <Pic src={EL('stone-flamingo')} x={ROCK[0]} y={ROCK[1] - birdH / 2 + 20} h={birdH} ar={AR.stone} o={standK} s={lerp(0.85, 1, ease.out(standK))} id="c4s11bird" />
          </g>
        )}
        {/* click: the lens flashes */}
        {t >= T.click && <Glow x={CAM[0] + 100} y={CAM[1] + 30} rx={220} color="#FFFFFF" o={1 - clamp01((t - T.click) / 0.4)} id="c4s11lens" />}
      </g>
      {t >= T.photogPill && t < T.click && <NPill text="المصوّر" x={1500} y={470} size={56} kind="white" id="c4s11p" p={(t - T.photogPill) / 0.3} />}
      {/* the famous photo, flying back into the camera */}
      {photoO > 0 && (
        <g transform={`translate(${phx} ${phy}) rotate(${wob}) scale(${ps})`} opacity={photoO}>
          <PhotoPrint w={1920} h={1080} b={56} glow={bk} id="c4s11photo" />
        </g>
      )}
      {/* the photo border snaps around the staged frame */}
      {t >= T.click && (
        <g transform={`translate(960 540) scale(${fr.s}) translate(-960 -540)`} opacity={fr.o}>
          <path d={`M-40 -40 H1960 V1120 H-40 Z M60 60 V1020 H1860 V60 Z`} fill="#F3EEDF" fillRule="evenodd" stroke="#C9C0A6" strokeWidth={4} />
          <rect x={60} y={60} width={1800} height={960} fill="none" stroke="#2A2A3E" strokeWidth={4} />
        </g>
      )}
      <Flash t={t} at={T.click} strength={0.4} />
    </g>
  );
};

// ================================================================= S12 · 203.13 · «يعني البحيرة تحفظ الطيور فعلًا، بس ما تجمّد طير وهو طاير»
const S12K: PK[] = [[T.s12, 0.45, 0.5, 1.15], [T.s13, 0.5, 0.5, 1.2]];
export const S12: React.FC<{t: number}> = ({t}) => {
  const [fx, fy] = t < T.fly + 1.0 ? move(t, T.fly, [2200, 300], [1360, 400], 1.0, ease.out) : move(t, T.fly + 1.0, [1360, 400], [1180, 380], 1.0);
  const stone = t < T.freeze ? 0 : clamp01((t - T.freeze) / 0.45) * (1 - clamp01((t - T.shed) / 0.15));
  const shed = clamp01((t - T.shed) / 0.8);
  cueSfx('whoosh', 'c4-s12-fly', t >= T.fly && t < T.fly + 0.3, 1700, {at: T.fly, hit: 0.3});
  cueSfx('glass', 'c4-s12-shed', t >= T.shed && t < T.shed + 0.3, fx, {at: T.shed, hit: 0.05, gain: 0.7});
  return (
    <g>
      <KeyPlate t={t} src={LAKE_BG} keys={S12K} id="c4s12plate" />
      <PlateFx t={t} kind="dust" density={0.6} color="#FFC0CC" seed={12} />
      <Glow x={540} y={640} rx={320} color="#FFFFFF" o={0.22} id="c4s12g" />
      <Pic src={EL('stone-flamingo')} x={540} y={630} h={560} ar={AR.stone} id="c4s12stone" />
      <MarkPill t={t} at={T.keeps} text="تحفظ الطيور" x={540} y={250} mark="check" size={56} id="c4s12ok" />
      {t >= T.fly && <FlyingFlamingo x={fx} y={fy} s={1.6} t={t} stone={stone} shed={shed} id="c4s12fly" />}
      <MarkPill t={t} at={T.flying} text="ما تجمّد طير وهو طاير" x={1300} y={820} mark="cross" size={56} id="c4s12no" />
    </g>
  );
};

// ================================================================= S13 · 207.09 · «والأغرب من كذا: نفس البحيرة اللي أغلب الكائنات ما تقدر تعيش فيها»
const S13K: PK[] = [[T.s13, 0.5, 0.8, 1.4], [T.ghosts, 0.5, 0.46, 1.12], [T.s14, 0.5, 0.45, 1.15]];
const ghostShape = (kind: number) => {
  switch (kind) {
    case 0: return 'M-90 0 Q-40 -50 40 -20 L90 -50 L80 0 L90 50 L40 20 Q-40 50 -90 0 Z M-55 -6 a6 6 0 1 0 0.1 0'; // fish
    case 1: return 'M-70 30 Q-80 -30 -30 -40 Q-40 -70 -10 -64 Q0 -60 0 -44 Q30 -60 40 -40 Q80 -30 70 30 Q40 50 0 46 Q-40 50 -70 30 Z M-80 30 L-110 44 M80 30 L110 44'; // frog
    case 2: return 'M-90 -40 L60 -40 Q80 -90 110 -110 L130 -96 L100 -60 L90 -10 L80 80 M60 -10 L56 80 M-60 -10 L-64 80 M-90 -20 L-96 80 M-90 -40 Q-110 -40 -116 -10 M-40 -40 L-50 -10 M-10 -40 L-20 -10 M20 -40 L10 -10'; // zebra
    default: return 'M-80 -30 L50 -30 Q70 -70 90 -90 L104 -80 L84 -40 L80 0 L74 80 M50 0 L46 80 M-50 0 L-54 80 M-80 -10 L-84 80 M-80 -30 Q-100 -30 -100 -6 M90 -90 Q80 -150 100 -170 M98 -86 Q100 -140 126 -156'; // antelope
  }
};
export const S13: React.FC<{t: number}> = ({t}) => {
  const right = 960 + textWidth('والأغرب من كذا', 130) / 2;
  const xs = [330, 750, 1170, 1590];
  return (
    <g>
      <KeyPlate t={t} src={LAKE_BG} keys={S13K} id="c4s13plate" />
      <PlateFx t={t} kind="dust" density={0.7} color="#FFC0CC" seed={13} />
      <WordPop t={t} id="c4s13w" y={210} size={130} right={right} out={T.ghosts - 0.3} words={[{w: 'والأغرب', at: T.weird, tone: 'gold'}, {w: 'من كذا', at: T.weird2}]} />
      {xs.map((x, i) => {
        const at = T.ghosts + i * 0.12, xat = T.x1 + i * 0.267;
        if (t < at) return null;
        const q = popRef(clamp01((t - at) / 0.3));
        const fade = 1 - clamp01((t - xat - 0.35) / 0.35);
        const y = 680 + (i % 2) * 40;
        cueSfx('pop', `c4-s13-g${i}`, t < at + 0.3, x, {at, hit: 0.125, gain: 0.6});
        return (
          <g key={i} opacity={q.o * fade}>
            <g transform={`translate(${x} ${y + Math.sin(t * 2 + i) * 6}) scale(${q.s * 1.5})`}>
              <path d={ghostShape(i)} fill="#FFFFFF" fillOpacity={0.12} stroke="#FFFFFF" strokeWidth={12} strokeOpacity={0.25} strokeLinecap="round" strokeLinejoin="round" />
              <path d={ghostShape(i)} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeDasharray="12 9" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <XBadge x={x} y={y - 170} t={t} at={xat} id={`c4s13x${i}`} />
          </g>
        );
      })}
    </g>
  );
};

// ================================================================= S14 · 211.47 · «تقريبًا ثلاث أرباع طيور الفلامنغو الصغير في العالم كله»
const GRID = {cols: 5, rows: 4, dx: 210, dy: 160, cx: 960, cy: 545, h: 150};
const gridXY = (i: number): P2 => [GRID.cx + (i % GRID.cols - (GRID.cols - 1) / 2) * GRID.dx, GRID.cy + (Math.floor(i / GRID.cols) - (GRID.rows - 1) / 2) * GRID.dy];
export const S14: React.FC<{t: number}> = ({t}) => {
  const g = uid('c4s14', 'bg');
  const wk = ease.out(clamp01((t - T.world) / 0.8));
  [0, 1, 2].forEach((r) => cueSfx('tick', `c4-s14-row${r}`, t >= T.pink + r * 0.275 && t < T.pink + r * 0.275 + 0.2, 960, {at: T.pink + r * 0.275, hit: 0.03}));
  return (
    <g>
      <PlateWorld t={t} src={NEST_BG} id="c4s14plate" look="natural" at={T.s14} dur={3.7} from={{x: 0.5, y: 0.45, s: 1.12}} to={{x: 0.5, y: 0.45, s: 1.18}} />
      <defs><radialGradient id={g} cx="0.5" cy="0.5" r="0.7"><stop offset="0" stopColor="#1A0830" stopOpacity="0.25" /><stop offset="1" stopColor="#0C0420" stopOpacity="0.6" /></radialGradient></defs>
      <rect x={0} y={0} width={W} height={H} fill="#0C0420" opacity={0.45} />
      <rect x={0} y={0} width={W} height={H} fill={`url(#${g})`} />
      <PlateFx t={t} kind="dust" density={0.5} color="#FFC0D8" seed={14} />
      {wk > 0 && (
        <g opacity={0.45 * wk} transform={`translate(960 540) scale(${lerp(0.6, 1, wk)}) rotate(${(t - T.world) * 4})`} fill="none" stroke="#B890FF" strokeWidth={4}>
          <circle r={480} strokeWidth={7} />
          {[0.35, 0.7].map((k) => <ellipse key={k} rx={480 * k} ry={480} />)}
          {[-0.5, 0, 0.5].map((k) => <ellipse key={'l' + k} cy={480 * k} rx={480 * Math.sqrt(1 - k * k)} ry={40} />)}
        </g>
      )}
      {Array.from({length: 20}, (_, i) => {
        const [x, y] = gridXY(i);
        const at = T.s14 + 0.05 + i * 0.02;
        if (t < at) return null;
        const q = popRef(clamp01((t - at) / 0.3));
        const row = Math.floor(i / GRID.cols), col = i % GRID.cols;
        const lit = row < 3 ? ease.out(clamp01((t - (T.pink + (row * 5 + col) * 0.055)) / 0.2)) : 0;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${q.s}) translate(${-x} ${-y})`} opacity={q.o}>
            {lit > 0 && <Glow x={x} y={y + 10} rx={70} color="#FF6A9A" o={0.5 * lit} id={`c4s14g${i}`} />}
            <Pic src={EL('lesser-flamingo')} x={x} y={y} h={GRID.h} ar={AR.flamingo} filter="grayscale(1) brightness(0.8)" id={`c4s14f${i}`} />
            {lit > 0 && <Pic src={EL('lesser-flamingo')} x={x} y={y} h={GRID.h} ar={AR.flamingo} o={lit} id={`c4s14p${i}`} />}
          </g>
        );
      })}
      {t >= T.quarter && <NPill text="تقريبًا ثلاث أرباع" x={960} y={175} size={64} kind="gold" id="c4s14q" p={(t - T.quarter) / 0.3} />}
      {t >= T.lesser && <NPill text="الفلامنغو الصغير" x={960} y={920} size={52} kind="white" id="c4s14n" p={(t - T.lesser) / 0.3} />}
    </g>
  );
};

// ================================================================= S15 · 215.09 · «تنولد على أطرافها. ليش؟ لأن المويه قاسية … ولا حيوان مفترس يقدر يقطعها ويوصل للأعشاش»
const S15K: PK[] = [[T.s15, 0.48, 0.4, 1.32], [T.band, 0.5, 0.4, 1.36], [T.band + 1.0, 0.5, 0.55, 1.05], [T.s16, 0.47, 0.56, 1.1]];
const NESTS: [number, number][] = [[0.1, 0.44], [0.33, 0.41], [0.745, 0.42], [0.905, 0.37], [0.25, 0.33]];
const LANDS: [number, number][] = [[0.18, 0.4], [0.44, 0.37], [0.56, 0.42], [0.65, 0.35], [0.83, 0.41], [0.4, 0.45]];
export const S15: React.FC<{t: number}> = ({t}) => {
  const cam = plateAt(t, S15K);
  const bandTop = cam.pt(0.5, 0.48)[1], bandBot = cam.pt(0.5, 0.61)[1];
  const ringK = ease.inOut(clamp01((t - T.edges) / 0.7));
  const red = t >= T.band ? ease.out(clamp01((t - T.band) / 0.5)) * (0.7 + 0.3 * Math.sin((t - T.band) * 5)) : 0;
  const shield = t >= T.safe ? ease.out(clamp01((t - T.safe) / 0.4)) : 0;
  // the hyena: prowls in, dips a paw, recoils and runs
  const groundY = cam.pt(0.5, 0.74)[1];
  const hs = 260 * cam.s / 1.05;
  const hx = t < T.dip ? moveTo(t, T.hyena, -300, 560, 1.1) : t < T.dip + 0.3 ? moveTo(t, T.dip, 560, 620, 0.25) : moveTo(t, T.dip + 0.3, 620, -380, 1.0);
  const walking = (t >= T.hyena && t < T.hyena + 1.1) || t >= T.dip + 0.3;
  const hb = walking ? Math.abs(Math.sin(t * 9)) * 8 : 0;
  const fleeing = t >= T.dip + 0.25;
  const paw: P2 = [hx + hs * 0.62, groundY + hs * 0.3];
  const sizzle = t >= T.dip ? clamp01((t - T.dip) / 1.0) : 0;
  return (
    <g>
      <KeyPlate t={t} src={NEST_BG} keys={S15K} id="c4s15plate" />
      <PlateFx t={t} kind="dust" density={0.6} color="#FFE0EA" seed={15} />
      {/* the caustic band glows red and fizzes */}
      {red > 0 && <Glow x={960} y={(bandTop + bandBot) / 2} rx={1200} ry={(bandBot - bandTop) * 0.9} color="#FF2A3A" o={red * 0.75} id="c4s15band" />}
      {red > 0 && Array.from({length: 26}, (_, i) => {
        const life = (t * 1.1 + rand(i * 7)) % 1;
        return <circle key={i} cx={rand(i * 13) * W} cy={bandTop + rand(i * 3) * (bandBot - bandTop) - life * 30} r={4 + rand(i) * 6} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={red * 0.8 * Math.sin(Math.PI * life)} />;
      })}
      {/* the nest island outlined in gold */}
      {ringK > 0 && (() => {
        const c = cam.pt(0.5, 0.38), rx = 0.56 * W * cam.s, ry = 0.13 * H * cam.s;
        return <ellipse cx={c[0]} cy={c[1]} rx={rx} ry={ry} fill="none" stroke={GOLD} strokeWidth={7} pathLength={1} strokeDasharray={`${ringK} 1`} strokeDashoffset={0} opacity={0.85 * (1 - 0.6 * clamp01((t - T.band) / 0.5)) + 0.5 * shield} />;
      })()}
      {shield > 0 && (() => {
        const c = cam.pt(0.5, 0.38);
        return <Glow x={c[0]} y={c[1]} rx={0.6 * W * cam.s * (1 + 0.03 * Math.sin((t - T.safe) * 5))} ry={0.16 * H * cam.s} color={GOLD} o={0.35 * shield} id="c4s15shield" />;
      })()}
      {/* the flock lands from the grid */}
      {LANDS.map(([u, v], i) => {
        const at = T.s15 + i * 0.07, dur = 0.6;
        const to = cam.pt(u, v);
        const k = clamp01((t - at) / dur);
        const fh = 150 * cam.s;
        if (k < 1) {
          const [x, y] = move(t, at, [to[0] + 380, -160], [to[0], to[1] - fh * 0.5], dur, ease.out);
          return <FlyingFlamingo key={i} x={x} y={y} s={0.42 * cam.s} t={t} seed={i * 2} id={`c4s15fl${i}`} />;
        }
        return <Pic key={i} src={EL('lesser-flamingo')} x={to[0]} y={to[1] - fh / 2} h={fh} ar={AR.flamingo} flipX={i % 2 === 1} id={`c4s15f${i}`} />;
      })}
      {/* chicks hatch on the mud nests */}
      {NESTS.map(([u, v], i) => {
        const at = T.hatch + i * 0.16;
        if (t < at) return null;
        const q = popRef(clamp01((t - at) / 0.3));
        const [x, y] = cam.pt(u, v);
        const nh = (i === 4 ? 120 : 165) * cam.s;
        cueSfx('pop', `c4-s15-chick${i}`, t < at + 0.3, x, {at, hit: 0.125, gain: 0.7});
        return <g key={i} transform={`translate(${x} ${y}) scale(${q.s}) translate(${-x} ${-y})`} opacity={q.o}><Pic src={EL('flamingo-chick-nest')} x={x} y={y - nh * 0.3} h={nh} ar={AR.chick} id={`c4s15c${i}`} /></g>;
      })}
      {/* the hyena */}
      {t >= T.hyena && hx > -360 && (
        <g {...lb('object', 'c4s15hyena')}>
          <ellipse cx={hx} cy={groundY + hs * 0.46} rx={hs * 0.55} ry={16} fill="#000000" opacity={0.35} />
          <Pic src={EL('spotted-hyena')} x={hx} y={groundY - hb} h={hs} ar={AR.hyena} flipX={fleeing} rot={t >= T.dip && t < T.dip + 0.3 ? 6 : 0} id="c4s15h" />
        </g>
      )}
      {sizzle > 0 && sizzle < 1 && Array.from({length: 6}, (_, i) => (
        <circle key={i} cx={paw[0] + (rand(i) - 0.5) * 80} cy={paw[1] - sizzle * (80 + rand(i * 3) * 120)} r={26 + sizzle * 50} fill="#F4EEF6" opacity={0.6 * (1 - sizzle)} />
      ))}
      {t >= T.dip + 0.15 && t < T.dip + 1.2 && <GlowText text="!" x={hx + hs * 0.2} y={groundY - hs * 0.75} size={110} tone="red" id="c4s15ex" />}
      <QMark x={960} y={190} t={t} at={T.why} id="c4s15q" />
    </g>
  );
};

// ================================================================= S16–S18 · the GLOBE (one board, its own camera)
type GStation = (typeof GLOBE.stations)[number];
const st = (id: string) => GLOBE.stations.find((s) => s.id === id) as GStation & {chipAt?: number; flyAt?: number; crackAt?: number; flipAt?: number};
const ARTAR: Record<string, number> = {'wahbah-crater-tile': 1.337, 'darvaza-fire-tile': 1.275, 'natron-lake-tile': AR.tile, 'dragon-blood-tree': AR.tree};
const ART = (n: string) => ({src: EL(n), ar: ARTAR[n] ?? 1.3});
const WB = st('wahbah'), DV = st('darvaza'), NT = st('natron'), SQ = st('socotra');
const STATIONS: GlobeStation[] = [
  {id: 'wahbah', lon: WB.lon, lat: WB.lat, name: WB.name, at: 0, icon: ART(WB.icon), rule: {at: 0}},
  {id: 'darvaza', lon: DV.lon, lat: DV.lat, name: DV.name, at: DV.at as number, icon: ART(DV.icon), rule: {at: DV.chipAt as number}, routeFrom: 'wahbah'},
  {id: 'natron', lon: NT.lon, lat: NT.lat, name: NT.name, at: NT.at as number, icon: ART(NT.icon), rule: {at: NT.chipAt as number}, routeFrom: 'darvaza', glow: GOLD},
  // the next stop, not dropped yet (only its position for the tease)
  {id: 'socotra', lon: SQ.lon, lat: SQ.lat, name: SQ.name, at: 9999},
];
const GP: Omit<GlobeBoardProps, 't'> = {
  id: 'c4-globe', x: 1150, y: 500, r: 330, stations: STATIONS, labels: 'focus', camStart: T.s16,
  mystery: {lon: GLOBE.mystery.lon, lat: GLOBE.mystery.lat, at: GLOBE.mystery.at},
  focus: [
    {at: T.prevFocus, id: 'darvaza', dur: 1.0},
    {at: T.focusN, id: 'natron', dur: 1.0},
    {at: T.s17, id: 'natron', zoom: 1.0, dur: 0.9},
    {at: T.turn, lon: SQ.lon, lat: SQ.lat, zoom: 1.15, dur: 1.2},
  ],
};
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
const discBoard = (t: number, id: string): P2 | null => {
  const p = globePinXY(t, {t, ...GP}, id);
  return p ? [p[0], p[1] - 66 - 104 - 76] : null;
};
const Globe: React.FC<{t: number}> = ({t}) => <GlobeScene t={t} {...GP} />;

/** the chapter's RuleTablet: big in front of the globe (S16), steps up-left out of the pin's way (S17), flies to the pin */
const TAB0 = {x: 1130, y: 730, w: 880}, TAB1 = {x: 640, y: 230, w: 560};
const tabAt = (t: number) => {
  const [x, y] = move(t, T.s17, [TAB0.x, TAB0.y], [TAB1.x, TAB1.y], 0.65);
  const w = lerp(TAB0.w, TAB1.w, ease.inOut(clamp01((t - T.s17) / 0.65)));
  return {x, y, w, h: w * (380 / 900)};
};
const Tablet: React.FC<{t: number}> = ({t}) => {
  const flyAt = NT.flyAt as number, chipAt = NT.chipAt as number;
  if (t >= chipAt + 0.02) return null;
  const s = tabAt(t);
  const land = discBoard(chipAt, 'natron');
  const chip = land ? toScreen(chipAt, [land[0] + 120, land[1] + 26]) : ([1300, 300] as P2);
  const z = camZoom(chipAt);
  // the chick peeks over the tablet's corner («لصغارها»), leaves as the tablet steps aside
  const cq = popRef(clamp01((t - T.chick) / 0.3));
  const co = 1 - clamp01((t - T.s17) / 0.25);
  const cx = s.x + s.w * 0.36, cy = s.y - s.h / 2 - 34;
  cueSfx('pop', 'c4-s16-chick', t >= T.chick && t < T.chick + 0.3, cx, {at: T.chick, hit: 0.125});
  return (
    <g>
      {t >= T.chick && co > 0 && <g transform={`translate(${cx} ${cy}) scale(${cq.s}) translate(${-cx} ${-cy})`} opacity={cq.o * co}><Pic src={EL('flamingo-chick-nest')} x={cx} y={cy} h={130} ar={AR.chick} id="c4s16chick" /></g>}
      <RuleTablet t={t} id="c4-rule" x={s.x} y={s.y} w={s.w} h={s.h} text={NT.rule.front} truth={NT.rule.truth} textSize={Math.max(64, 92 * (s.w / TAB0.w))}
        at={T.tablet} crackAt={NT.crackAt} flipAt={NT.flipAt} flyTo={{x: chip[0], y: chip[1], at: flyAt, s: (78 * z) / s.w, dur: chipAt - flyAt}} />
    </g>
  );
};

// S16 · 222.95 · «يعني أخطر بحيرة على الحيوانات… هي أأْمَن مكان لصغارها»
export const S16: React.FC<{t: number}> = ({t}) => (
  <g>
    <Globe t={t} />
    <Tablet t={t} />
    <RevealRing t={t} at={NT.flipAt as number} x={TAB0.x} y={TAB0.y} r={420} color="#F5D27A" boom={false} />
  </g>
);

// S17 · 226.97 · «وإذا نيترون بحيرة ما يعيش فيها إلا القليل»
export const S17: React.FC<{t: number}> = ({t}) => (
  <g>
    <Globe t={t} />
    <Tablet t={t} />
  </g>
);

// S18 · 229.57 · «فالمحطة الجاية عكسها تمامًا: مكان مليان حياة، بس حياة ما تلقاها في أي مكان ثاني»
export const S18: React.FC<{t: number}> = ({t}) => {
  const p = globePinXY(t, {t, ...GP}, 'socotra');
  const z = camZoom(t);
  cueSfx('sparkle', 'c4-s18-life', t >= T.life && t < T.life + 0.3, 1200, {at: T.life, hit: 0.3});
  if (!p) return <Globe t={t} />;
  const [sx0, sy] = toScreen(t, p);
  const sx = sx0 + 110 * z;
  const burst = t >= T.life ? clamp01((t - T.life) / 1.6) : 0;
  const glowK = t >= T.life ? ease.out(clamp01((t - T.life) / 0.4)) : 0;
  const tq = popRef(clamp01((t - T.tree) / 0.3));
  const th = 250 * z / 1.15;
  return (
    <g>
      <Globe t={t} />
      {glowK > 0 && <Glow x={sx} y={sy} rx={(120 + 20 * Math.sin((t - T.life) * 4)) * z} color="#2BD17E" o={glowK * 0.8} id="c4s18g" />}
      {burst > 0 && burst < 1 && Array.from({length: 16}, (_, i) => {
        const a = -Math.PI / 2 + (rand(i * 3) - 0.5) * 2.2, v = 140 + rand(i * 7) * 220;
        const px = sx + Math.cos(a) * v * ease.out(burst), py = sy + Math.sin(a) * v * ease.out(burst) - burst * 60;
        return i % 2 ? (
          <Sparkle key={i} x={px} y={py} r={16 * (1 - burst) + 6} o={1 - burst} color="#9BFFB8" />
        ) : (
          <path key={i} d="M0 -14 Q12 0 0 14 Q-12 0 0 -14 Z" transform={`translate(${px} ${py}) rotate(${burst * 360 + i * 40})`} fill="#2BD17E" stroke={OUT} strokeWidth={3} opacity={1 - burst} />
        );
      })}
      {t >= T.tree && (
        <g transform={`translate(${sx} ${sy}) scale(${tq.s}) translate(${-sx} ${-sy})`} opacity={tq.o}>
          <Pic src={EL('dragon-blood-tree')} x={sx} y={sy - th / 2} h={th} ar={AR.tree} filter="brightness(0)" glow="#2BD17E" id="c4s18tree" />
        </g>
      )}
      <QMark x={sx + th * 0.75} y={sy - th * 0.7} t={t} at={T.tree + 0.2} size={120} id="c4s18q" />
    </g>
  );
};
