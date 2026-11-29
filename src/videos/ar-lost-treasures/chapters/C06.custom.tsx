// Custom shots for C06 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C06 · 363.30–427.34 · «كرسي بسعر تاج محل» — the Peacock Throne: built for twice a Taj Mahal, taken by the sword, broken up.
import React from 'react';
import {staticFile} from 'remotion';
import {clamp01, ease, flyOut, lerp, noise1, popRef, pressIn, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, GridFloor, NightSky, NPill, RevealRing, Sparkle, WordPop, YearBadge, textWidth} from '../../../kit/night';
import {Bokeh, Flash, HeroObject, Mark, Rays, punchT} from '../../../kit/night-fx';
import {StoryPerson} from '../../../kit/night-worlds';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {CalendarCard, MarkPill, WarWorld} from '../../../kit/night-data';
import {Callout} from '../../../kit/night-story';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {KolahShape, LostTag, MughalEmperor, PersianShah, SearchBeam} from '../shared';
import {OUT, keyAt, mixH} from '../shared/util';

const SLUG = 'ar-lost-treasures';
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const TH_AR = 0.802; // peacock-throne
const TAJ_AR = 1.431; // taj-mahal

const T = {
  open: 363.3,       // «هاولز»
  mistake: 364.7,    // «بغلطة»
  wealth: 365.46,    // «ثروات»
  someone: 366.76,   // «أحد جا…»
  took: 367.5,       // «وأخذها»
  sword: 368.2,      // «بالسيف»
  india: 368.62,     // «الهند»
  c17: 369.62,       // «القرن السابع عشر»
  emperor: 370.96,   // «الإمبراطور المغولي»
  name: 372.42,      // «شاه جهان»
  built: 374.08,     // «بنى تاج محل»
  man: 374.92,       // «وهالرجال»
  decided: 375.88,   // «قرر»
  chair: 376.76,     // «كرسي»
  notAny: 377.42,    // «مو أي كرسي»
  throne: 378.16,    // «عرش»
  gold: 379.28,      // «ذهب»
  jewels: 379.68,    // «وجواهر»
  peacocks: 380.97,  // «طاووسين»
  look: 382.16,      // «يطالعون في بعض»
  named: 383.74,     // «عرش»
  peacockW: 384.26,  // «الطاووس»
  took7: 384.8,      // «وأخذ»
  approx: 385.29,    // «تقريبًا»
  seven: 386.1,      // «7 سنين»
  done: 387.08,      // «يخلص»
  cost: 387.66,      // «والتكلفة؟»
  say: 388.54,       // «يقولون»
  double: 389.86,    // «ضعف»
  tajW: 390.68,      // «تاج محل»
  taj2: 391.57,      // «يعني تاج…»
  twice: 392.4,      // «مرتين»
  sit: 393.38,       // «عشان تقعد»
  s7: 394.22,
  year: 397.97,      // «سنة»
  y1739: 398.64,     // «1739»
  red: 399.4,
  nader: 400.0,      // «نادر شاه»
  naderName: 400.68, // «شاه»
  ruler: 401.28,     // «حاكم فارس»
  defeat: 402.32,    // «يهزم»
  army: 403.08,      // «جيش المغول»
  enter: 403.88,     // «ويدخل»
  delhi: 404.66,     // «دلهي»
  loot: 405.08,      // «وينهبها»
  withThrone: 406.26,// «بالعرش»
  booty: 406.68,     // «غنيمة»
  eight: 407.7,      // «بثمان سنين»
  tent: 409.28,      // «نادر شاه»
  by: 409.84,        // «على يد»
  officers: 410.24,  // «ضباطه»
  world: 410.86,     // «والدنيا»
  ruin: 411.62,      // «تخرب»
  gone: 412.23,      // «والعرش…»
  vanish: 412.84,    // «يختفي»
  most: 413.76,      // «وأغلب»
  historians: 414.34,// «المؤرخين»
  apart: 415.8,      // «انفك»
  gems: 416.32,      // «وجواهره»
  piece1: 417.72,    // «قطعة»
  piece2: 418.2,     // «قطعة»
  irony: 418.56,     // «والمفارقة؟»
  still: 420.34,     // «للحين واقف»
  tourists: 421.16,  // «والسياح»
  photo: 421.98,     // «يتصورون»
  everyday: 423.06,  // «كل يوم»
  split: 423.56,     // «والعرش اللي كلّف ضعفه»
  costTwice: 424.4,  // «كلّف ضعفه»
  nothing: 425.18,   // «ما بقى منه»
  leg: 426.56,       // «ولا رجل»
  chairW: 426.92,    // «كرسي»
  end: 427.34,
};

// ─── local helpers ───────────────────────────────────────────────────────────────────────────────────────────────────
const pp = (t: number, at: number, d = 0.3) => clamp01((t - at) / d);
/** pill progress with a pop-out at `out` */
const pio = (t: number, at: number, out?: number) => pp(t, at) * (out === undefined ? 1 : 1 - clamp01((t - out) / 0.2));
const camT = (fx: number, fy: number, z: number) => `translate(960 540) scale(${z}) translate(${-fx} ${-fy})`;
const onCam = (fx: number, fy: number, z: number) => (x: number, y: number): [number, number] => [960 + (x - fx) * z, 540 + (y - fy) * z];

/** an art element centred on (x, y) */
const Art: React.FC<{name: string; x: number; y: number; h: number; ar: number; rot?: number; o?: number; filter?: string}> = ({name, x, y, h, ar, rot = 0, o = 1, filter}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o} style={filter ? {filter} : undefined}>
    <image href={staticFile(EL(name))} x={(-h * ar) / 2} y={-h / 2} width={h * ar} height={h} />
  </g>
);
/** a painted plate held still (the camera moves the whole group so overlays stay locked to it) */
const Plate: React.FC<{t: number; name: string; id: string; filter?: string}> = ({t, name, id, filter}) => (
  <g style={filter ? {filter} : undefined}>
    <PlateWorld t={t} src={`${SLUG}/bg/${name}.jpg`} id={id} look="natural" from={{x: 0.5, y: 0.5, s: 1}} to={{x: 0.5, y: 0.5, s: 1}} />
  </g>
);
/** a little sparkle burst at `at` */
const Burst: React.FC<{t: number; at: number; x: number; y: number; n?: number; d?: number; color?: string; r?: number}> = ({t, at, x, y, n = 8, d = 140, color = '#FFE7A0', r = 20}) => {
  const e = t - at;
  if (e < 0 || e > 1.1) return null;
  return (
    <g>
      {Array.from({length: n}, (_, j) => {
        const a = (j / n) * Math.PI * 2 + rand(j + at) * 0.5, dd = d * ease.out(clamp01(e / 0.6)) * (0.6 + rand(j * 5) * 0.5);
        return <Sparkle key={j} x={x + Math.cos(a) * dd} y={y + Math.sin(a) * dd} r={r * (1 - clamp01((e - 0.15) / 0.9))} o={1 - clamp01((e - 0.4) / 0.7)} color={color} />;
      })}
    </g>
  );
};

/** the peacock throne (art) standing on (x, base): fill 0..1 reveals it from the bottom up (a mould filling) */
const Throne: React.FC<{x: number; base: number; h: number; id: string; fill?: number; o?: number; glow?: number}> = ({x, base, h, id, fill = 1, o = 1, glow = 0}) => {
  const w = h * TH_AR, c = uid('c06th', id);
  if (fill <= 0 || o <= 0) return null;
  return (
    <g opacity={o}>
      <defs><clipPath id={c}><rect x={x - w} y={base - h * fill - 2} width={w * 2} height={h * fill + 4} /></clipPath></defs>
      {glow > 0 && <ellipse cx={x} cy={base - h * 0.5} rx={w * 0.75} ry={h * 0.6} fill="#FFC928" opacity={0.18 * glow} />}
      <ellipse cx={x} cy={base + 4} rx={w * 0.42} ry={h * 0.035} fill="#000" opacity={0.35} />
      <g clipPath={`url(#${c})`}>
        <image href={staticFile(EL('peacock-throne'))} x={x - w / 2} y={base - h} width={w} height={h} />
      </g>
    </g>
  );
};

/**
 * ThroneOutline — the throne as a DASHED gold outline (its real silhouette, from the art's alpha), optional faint
 * blueprint fill. Used as the blueprint (S5), the mould (S6), the ghost (S13, S15). pieces: split into 4 parts that
 * drift apart (k 0..1).
 */
const ThroneOutline: React.FC<{x: number; base: number; h: number; id: string; o?: number; color?: string; ghost?: number; split?: number; t?: number}> = ({x, base, h, id, o = 1, color = '#FCC018', ghost = 0.18, split = 0, t = 0}) => {
  if (o <= 0) return null;
  const w = h * TH_AR, g = uid('c06to', id);
  const img = <image href={staticFile(EL('peacock-throne'))} x={x - w / 2} y={base - h} width={w} height={h} />;
  // 4 pieces: TL, TR (the peacocks), BL, BR (arms + legs)
  const cx = x, cy = base - h * 0.5;
  const pieces = [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const;
  return (
    <g opacity={o}>
      <defs>
        <filter id={`${g}-o`} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
          <feMorphology in="SourceAlpha" operator="dilate" radius={5} result="d" />
          <feComposite in="d" in2="SourceAlpha" operator="out" result="ring" />
          <feFlood floodColor={color} />
          <feComposite in2="ring" operator="in" result="line" />
          <feGaussianBlur in="line" stdDeviation={6} result="gl" />
          <feMerge><feMergeNode in="gl" /><feMergeNode in="line" /></feMerge>
        </filter>
        <filter id={`${g}-s`} colorInterpolationFilters="sRGB">
          <feFlood floodColor="#3A6BD8" />
          <feComposite in2="SourceAlpha" operator="in" />
        </filter>
        <pattern id={`${g}-p`} patternUnits="userSpaceOnUse" width={26} height={26} patternTransform={`rotate(38 ${x} ${base})`}>
          <rect width={15} height={26} fill="#FFFFFF" />
        </pattern>
        <mask id={`${g}-m`} maskUnits="userSpaceOnUse" x={x - w} y={base - h * 1.5} width={w * 2} height={h * 2}>
          <rect x={x - w} y={base - h * 1.5} width={w * 2} height={h * 2} fill={`url(#${g}-p)`} />
        </mask>
        {pieces.map(([sx, sy], i) => (
          <clipPath key={i} id={`${g}-c${i}`}>
            <rect x={sx < 0 ? x - w : cx} y={sy < 0 ? base - h * 1.2 : cy} width={w} height={sy < 0 ? h * 0.7 : h * 0.7} />
          </clipPath>
        ))}
      </defs>
      {pieces.map(([sx, sy], i) => {
        const k = ease.out(clamp01(split));
        const dx = sx * (90 + 40 * rand(i + 3)) * k + (split > 0 ? sx * 18 * Math.sin(t * 1.3 + i) * k : 0);
        const dy = sy * (60 + 30 * rand(i + 9)) * k;
        const rot = sx * sy * 14 * k;
        return (
          <g key={i} clipPath={split > 0 ? `url(#${g}-c${i})` : undefined} transform={`translate(${dx} ${dy}) rotate(${rot} ${cx} ${cy})`}>
            {ghost > 0 && <g opacity={ghost} filter={`url(#${g}-s)`}>{img}</g>}
            <g mask={`url(#${g}-m)`}><g filter={`url(#${g}-o)`}>{img}</g></g>
          </g>
        );
      })}
    </g>
  );
};

/** a code-drawn curved sabre: hilt at (0, 0), blade going up (local -y), `len` long */
const Sabre: React.FC<{len?: number; glint?: number}> = ({len = 260, glint = 0}) => (
  <g>
    <path d={`M-6 0 L-8 ${-len * 0.5} Q-4 ${-len * 0.95} ${len * 0.32} ${-len * 1.05} Q${len * 0.06} ${-len * 0.8} 8 ${-len * 0.45} L8 0 Z`} fill="#E6ECF6" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <path d={`M0 -14 L0 ${-len * 0.5} Q2 ${-len * 0.85} ${len * 0.22} ${-len * 0.98}`} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.6 + 0.4 * glint} />
    <rect x={-30} y={-6} width={60} height={14} rx={6} fill="#E8B54A" stroke={OUT} strokeWidth={5} />
    <rect x={-9} y={6} width={18} height={50} rx={6} fill="#3A2A20" stroke={OUT} strokeWidth={5} />
    <circle cx={0} cy={60} r={10} fill="#E8B54A" stroke={OUT} strokeWidth={4} />
  </g>
);

// ─── S1 · 363.30 · «هاولز ضيّع ثروته بغلطة. بس في ثروات ضاعت لأن أحد جا… وأخذها بالسيف» ───────────────────────────────
const SL = {x1: 1700, y1: -60, x2: 300, y2: 1140};
const S1World: React.FC<{t: number}> = ({t}) => {
  const dq = popRef(pp(t, T.open + 0.1));
  cueSfx('pop', 'c06s1-drive', t >= T.open + 0.1 && t < T.open + 0.4, 700, {at: T.open + 0.1, hit: 0.125});
  // the dark king rises behind the casket
  const nY = t < T.someone - 0.1 ? 1800 : move(t, T.someone - 0.1, [1640, 1800], [1640, 1050], 0.7, ease.out)[1];
  cueSfx('whoosh', 'c06s1-rise', t >= T.someone - 0.1 && t < T.someone + 0.3, 1560, {at: T.someone - 0.1, hit: 0.3, gain: 0.6});
  const s = 1.5, flip = true;
  // hand (pose 'up', flipped): local (130, -360) → screen
  const hx = 1640 - 130 * s, hy = nY + (-360) * s;
  const draw = ease.out(pp(t, T.took, 0.35));
  // the swing: raised (-25°) → slashed down across (-205°) on «بالسيف»
  const sw = t < T.sword - 0.12 ? -25 + 10 * draw : lerp(-15, -215, ease.inOut(pp(t, T.sword - 0.12, 0.2)));
  return (
    <g>
      <NightSky t={t} id="c06s1-sky" />
      <GridFloor id="c06s1-floor" t={t} />
      <Bokeh t={t} n={10} seed={6} />
      {/* LEFT · the drive on its little gold ring (Howells' mistake) */}
      <g transform={`translate(700 ${600 + Math.sin(t * 1.6) * 6}) scale(${dq.s})`} opacity={dq.o}>
        <ellipse cx={0} cy={150} rx={150} ry={32} fill="none" stroke="#FCC018" strokeWidth={8} opacity={0.9} />
        <ellipse cx={0} cy={150} rx={170} ry={40} fill="#FCC018" opacity={0.15} />
        <Art name="hard-drive-blank" x={0} y={0} h={200} ar={1.172} />
      </g>
      <NPill text="بغلطة" x={700} y={800} size={48} kind="red" id="c06s1-mis" p={pp(t, T.mistake - 0.05)} />
      {/* RIGHT · the looming dark king (red rim) behind the casket */}
      {t >= T.someone - 0.1 && (
        <g>
          <ellipse cx={1640} cy={nY - 520} rx={420} ry={520} fill="#E23A4E" opacity={0.12} />
          <PersianShah x={1640} y={nY} s={s} t={t} id="c06s1-nader" flip={flip} pose={t >= T.took ? 'up' : 'idle'} robe="#1A1222" sabre={t >= T.took ? 'none' : 'belt'} />
          {t >= T.took && (
            <g transform={`translate(${hx} ${hy}) rotate(${sw}) scale(${0.4 + 0.6 * draw})`} opacity={clamp01(draw * 3)}>
              <Sabre len={440} glint={t >= T.sword - 0.1 ? 1 : 0} />
            </g>
          )}
        </g>
      )}
      <RevealRing t={t} at={T.wealth} x={1320} y={620} r={200} boom={false} />
      <HeroObject t={t} at={T.wealth} src={EL('jewel-casket')} ar={1.026} x={1320} y={630} h={280} glow="#FFC928" enter="pop" id="c06s1-casket" />
    </g>
  );
};
export const S1: React.FC<{t: number}> = ({t}) => {
  const ln = Math.hypot(SL.x2 - SL.x1, SL.y2 - SL.y1);
  const d = [(SL.x2 - SL.x1) / ln, (SL.y2 - SL.y1) / ln];
  const n = [d[1], -d[0]].map((v) => -v); // points down-right
  const big = 3000, far = 4000;
  const P = (x: number, y: number) => `${x},${y}`;
  const A = [P(SL.x1 - big * d[0], SL.y1 - big * d[1]), P(SL.x2 + big * d[0], SL.y2 + big * d[1]),
    P(SL.x2 + big * d[0] - far * n[0], SL.y2 + big * d[1] - far * n[1]), P(SL.x1 - big * d[0] - far * n[0], SL.y1 - big * d[1] - far * n[1])].join(' ');
  const B = [P(SL.x1 - big * d[0], SL.y1 - big * d[1]), P(SL.x2 + big * d[0], SL.y2 + big * d[1]),
    P(SL.x2 + big * d[0] + far * n[0], SL.y2 + big * d[1] + far * n[1]), P(SL.x1 - big * d[0] + far * n[0], SL.y1 - big * d[1] + far * n[1])].join(' ');
  const D = t < T.sword + 0.08 ? 0 : moveTo(t, T.sword + 0.08, 0, 1100, 0.5, ease.out);
  const slash = clamp01((t - T.sword) / 0.1);
  const glowO = t < T.sword ? 0 : 1 - clamp01((t - T.sword - 0.18) / 0.3);
  cueSfx('whoosh', 'c06s1-split', t >= T.sword + 0.05 && t < T.sword + 0.4, 960, {at: T.sword + 0.08, hit: 0.15, gain: 0.7});
  const g = uid('c06s1', 'split');
  return (
    <>
      {D > 0 && <S2 t={t} />}
      <defs>
        <clipPath id={`${g}-a`}><polygon points={A} /></clipPath>
        <clipPath id={`${g}-b`}><polygon points={B} /></clipPath>
      </defs>
      {D > 0 ? (
        <>
          <g transform={`translate(${-n[0] * D} ${-n[1] * D})`}><g clipPath={`url(#${g}-a)`}><S1World t={t} /></g></g>
          <g transform={`translate(${n[0] * D} ${n[1] * D})`}><g clipPath={`url(#${g}-b)`}><S1World t={t} /></g></g>
        </>
      ) : <S1World t={t} />}
      {glowO > 0 && (
        <g opacity={glowO}>
          <line x1={SL.x1} y1={SL.y1} x2={lerp(SL.x1, SL.x2, slash)} y2={lerp(SL.y1, SL.y2, slash)} stroke="#FFC928" strokeWidth={46} strokeLinecap="round" opacity={0.35} />
          <line x1={SL.x1} y1={SL.y1} x2={lerp(SL.x1, SL.x2, slash)} y2={lerp(SL.y1, SL.y2, slash)} stroke="#FFF6D8" strokeWidth={16} strokeLinecap="round" />
        </g>
      )}
    </>
  );
};

// ─── S2 · 368.62 · «الهند، القرن السابع عشر. الإمبراطور المغولي شاه جهان، الرجال اللي بنى تاج محل» ────────────────────
const tajCam = (t: number, from: number) => {
  const z = moveTo(t, from, 1.0, 1.08, 6.2);
  return {fx: 960, fy: 430, z};
};
const Birds: React.FC<{t: number}> = ({t}) => (
  <g fill="none" stroke="#3A2A55" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
    {[0, 1, 2, 3].map((i) => {
      const x = 1250 + i * 70 + (t - 368) * 26, y = 180 + i * 26 + Math.sin(t * 1.3 + i) * 8, f = 10 + 7 * Math.sin(t * 7 + i * 1.7);
      return <path key={i} d={`M${x - 18} ${y - f * 0.6} Q${x - 8} ${y - 4} ${x} ${y} Q${x + 8} ${y - 4} ${x + 18} ${y - f * 0.6}`} />;
    })}
  </g>
);
export const S2: React.FC<{t: number}> = ({t}) => {
  const c = tajCam(t, T.india);
  const manX = t < T.emperor - 0.2 ? -200 : moveTo(t, T.emperor - 0.2, -200, 520, 1.7, ease.out);
  const walking = t > T.emperor - 0.2 && t < T.emperor + 1.4;
  const pose = walking ? 'walk' : t >= T.built ? 'point' : 'idle';
  const glint = t >= T.built + 0.1;
  cueSfx('sparkle', 'c06s2-glint', t >= T.built + 0.1 && t < T.built + 0.4, 960, {at: T.built + 0.1, hit: 0.15, gain: 0.7});
  return (
    <>
      <g transform={camT(c.fx, c.fy, c.z)}>
        <Plate t={t} name="taj-mahal-dawn" id="c06-taj" />
        <Birds t={t} />
        {glint && <Burst t={t} at={T.built + 0.1} x={960} y={250} n={9} d={170} />}
        {glint && <Sparkle x={960} y={150} r={30 * (0.6 + 0.4 * Math.sin(t * 5))} o={0.9} color="#FFF6D8" />}
        <MughalEmperor x={manX} y={1060} s={1.15} t={t} id="c06s2-sj" pose={pose} />
      </g>
      <PlateFx t={t} kind="rays" density={0.6} />
      <NPill text="الهند" x={1640} y={150} size={52} kind="white" id="c06s2-in" p={pio(t, T.india + 0.1, T.built - 0.2)} />
      <NPill text="القرن السابع عشر" x={1580} y={240} size={52} kind="gold" id="c06s2-c" p={pio(t, T.c17, T.built - 0.2)} />
      <NPill text="شاه جهان" x={520 * c.z + 960 - c.fx * c.z} y={420} size={52} kind="gold" id="c06s2-name" p={pp(t, T.name)} />
      <NPill text="تاج محل" x={1330} y={300} size={52} kind="white" id="c06s2-taj" p={pp(t, T.built + 0.15)} />
    </>
  );
};

// ─── S3 · 374.92 · «وهالرجال قرر يسوي له كرسي. بس مو أي كرسي» — the idea bubble ─────────────────────────────────────
const PlainChair: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {/* back legs + back */}
    <rect x={-70} y={-200} width={20} height={300} rx={6} fill="#8A5530" stroke={OUT} strokeWidth={7} />
    <rect x={50} y={-200} width={20} height={300} rx={6} fill="#8A5530" stroke={OUT} strokeWidth={7} />
    <rect x={-70} y={-196} width={140} height={34} rx={8} fill="#A0673A" stroke={OUT} strokeWidth={7} />
    <rect x={-70} y={-130} width={140} height={22} rx={8} fill="#A0673A" stroke={OUT} strokeWidth={6} />
    {/* seat + front legs */}
    <path d="M-86 0 L86 0 L72 -30 L-72 -30 Z" fill="#B97A45" stroke={OUT} strokeWidth={7} />
    <rect x={-80} y={0} width={20} height={110} rx={6} fill="#8A5530" stroke={OUT} strokeWidth={7} />
    <rect x={60} y={0} width={20} height={110} rx={6} fill="#8A5530" stroke={OUT} strokeWidth={7} />
    <rect x={-60} y={-190} width={10} height={180} rx={5} fill="#FFFFFF" opacity={0.18} />
  </g>
);
export const S3: React.FC<{t: number}> = ({t}) => {
  const bq = popRef(pp(t, T.chair - 0.1, 0.3));
  const rimK = ease.out(pp(t, T.notAny, 0.3));
  const rim = mixH('#FFFFFF', '#FCC018', rimK);
  const mq = pressIn(pp(t, T.notAny, 0.165));
  const BX = 1330, BY = 420;
  cueSfx('pop', 'c06s3-bubble', t >= T.chair - 0.1 && t < T.chair + 0.2, BX, {at: T.chair - 0.1, hit: 0.125});
  const cloud = `M${BX - 240} ${BY + 60} Q${BX - 300} ${BY - 40} ${BX - 210} ${BY - 110} Q${BX - 190} ${BY - 220} ${BX - 70} ${BY - 200} Q${BX} ${BY - 280} ${BX + 100} ${BY - 210} Q${BX + 230} ${BY - 230} ${BX + 240} ${BY - 110} Q${BX + 320} ${BY - 30} ${BX + 250} ${BY + 70} Q${BX + 250} ${BY + 190} ${BX + 120} ${BY + 180} Q${BX + 40} ${BY + 260} ${BX - 80} ${BY + 200} Q${BX - 230} ${BY + 220} ${BX - 240} ${BY + 60} Z`;
  return (
    <>
      <NightSky t={t} id="c06s3-sky" />
      <Rays t={t} id="c06s3-rays" x={620} y={460} tone="gold" n={18} spin={3} />
      <MughalEmperor x={600} y={1160} s={2.1} t={t} id="c06s3-sj" pose={t >= T.decided - 0.1 ? 'up' : 'idle'} />
      {t >= T.chair - 0.1 && (
        <g transform={`translate(${BX} ${BY}) scale(${bq.s}) translate(${-BX} ${-BY})`} opacity={bq.o}>
          {[[880, 360, 16], [950, 330, 24], [1030, 330, 32]].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill="#FFFFFF" stroke={rim} strokeWidth={6} />
          ))}
          <path d={cloud} fill="#FFFFFF" stroke={OUT} strokeWidth={9} />
          <path d={cloud} fill="none" stroke={rim} strokeWidth={6} opacity={rimK} />
          <PlainChair x={BX} y={BY + 20} s={0.95} />
          {t >= T.notAny && (
            <g transform={`translate(${BX} ${BY - 10}) scale(${mq.s})`} opacity={mq.o}>
              <Mark kind="cross" x={0} y={0} r={84} />
            </g>
          )}
        </g>
      )}
      {t >= T.notAny && <Burst t={t} at={T.notAny} x={BX} y={BY} n={10} d={330} r={26} />}
      <NPill text="مو أي كرسي" x={BX} y={740} size={56} kind="gold" id="c06s3-not" p={pp(t, T.notAny + 0.1)} />
    </>
  );
};

// ─── S4 · 378.16 · «عرش مغطى ذهب وجواهر، ووراه طاووسين… وسموه عرش الطاووس» — the reveal in the throne hall ──────────
const HALL_TH = {x: 960, base: 655, h: 450};
/** a point on the throne art (fractions of its box) → world */
const thPt = (fx: number, fy: number, th = HALL_TH): [number, number] => [th.x + (fx - 0.5) * th.h * TH_AR, th.base - th.h + fy * th.h];
export const S4: React.FC<{t: number}> = ({t}) => {
  const z = moveTo(t, T.throne, 1.0, 1.07, 6.5), fx = 960, fy = 520;
  const P = onCam(fx, fy, z);
  const rise = t < T.throne - 0.05 ? 0 : moveTo(t, T.throne - 0.05, 0, 1, 0.55, ease.out);
  const g = uid('c06s4', 'clip');
  const [ax, ay] = P(...thPt(0.14, 0.74));
  const [gx, gy] = P(...thPt(0.5, 0.47));
  const [kx, ky] = P(...thPt(0.68, 0.36));
  const [h1x, h1y] = P(...thPt(0.41, 0.27));
  const [h2x, h2y] = P(...thPt(0.59, 0.27));
  const arcK = ease.out(pp(t, T.look - 0.1, 0.5));
  const callOut = T.named - 0.25;
  const w1 = textWidth('عرش', 120), w2 = textWidth('الطاووس', 120);
  return (
    <>
      <g transform={camT(fx, fy, z)}>
        <Plate t={t} name="mughal-throne-hall" id="c06-hall" />
        <ellipse cx={960} cy={430} rx={330} ry={300} fill="#FFD36A" opacity={0.22 * rise} />
        <defs><clipPath id={g}><rect x={0} y={-400} width={1920} height={HALL_TH.base + 6 + 400} /></clipPath></defs>
        <g clipPath={`url(#${g})`} transform={`translate(0 ${(1 - rise) * 260})`}>
          <Throne x={HALL_TH.x} base={HALL_TH.base} h={HALL_TH.h} id="c06s4-th" glow={1} />
        </g>
        <RevealRing t={t} at={T.throne} x={960} y={430} r={280} boom={false} />
        {t >= T.jewels && [0.47, 0.3, 0.62].map((yy, i) => {
          const [sx, sy] = thPt(0.5 + (i - 1) * 0.18, yy);
          return <Sparkle key={i} x={sx} y={sy} r={16 + 8 * Math.sin(t * 6 + i * 2)} o={0.9} color="#FFFFFF" />;
        })}
      </g>
      <PlateFx t={t} kind="rays" density={0.7} />
      <Callout t={t} at={T.gold - 0.1} x={ax} y={ay} lx={560} ly={760} text="ذهب" kind="gold" size={52} id="c06s4-gold" out={callOut} />
      <Callout t={t} at={T.jewels - 0.1} x={gx} y={gy} lx={1420} ly={700} text="جواهر" kind="white" size={52} id="c06s4-gem" out={callOut} />
      <Callout t={t} at={T.peacocks - 0.1} x={kx} y={ky} lx={1440} ly={330} text="طاووسين" kind="white" size={52} id="c06s4-pc" out={callOut} />
      {arcK > 0 && t < callOut + 0.2 && (
        <g opacity={1 - clamp01((t - callOut) / 0.2)}>
          <path d={`M${h1x} ${h1y - 10} Q${(h1x + h2x) / 2} ${h1y - 150} ${h2x} ${h2y - 10}`} fill="none" stroke="#FCC018" strokeWidth={7} strokeDasharray="2 18" strokeLinecap="round" pathLength={1} style={{strokeDasharray: `${arcK * 0.02} 0.025`}} />
          <Sparkle x={h1x} y={h1y - 10} r={18} o={arcK} color="#FFE7A0" />
          <Sparkle x={h2x} y={h2y - 10} r={18} o={arcK} color="#FFE7A0" />
        </g>
      )}
      <WordPop t={t} id="c06s4-title" y={118} size={120} right={960 + (w1 + w2 + 24) / 2}
        words={[{w: 'عرش', at: T.named}, {w: 'الطاووس', at: T.peacockW, tone: 'gold'}]} />
    </>
  );
};

// ─── S5 · 384.80 · «وأخذ تقريبًا 7 سنين عشان يخلص» — the blueprint fills while the calendar counts ─────────────────────
export const S5: React.FC<{t: number}> = ({t}) => {
  const B = {x: 700, base: 840, h: 560};
  const fill = ease.inOut(pp(t, T.approx, T.done - T.approx));
  const oq = popRef(pp(t, T.took7 + 0.05));
  const glint = t >= T.done;
  return (
    <>
      <NightSky t={t} id="c06s5-sky" />
      <GridFloor id="c06s5-floor" t={t} />
      <Bokeh t={t} n={12} seed={3} />
      <g transform={`translate(${B.x} ${B.base - B.h / 2}) scale(${oq.s}) translate(${-B.x} ${-(B.base - B.h / 2)})`} opacity={oq.o}>
        <ThroneOutline x={B.x} base={B.base} h={B.h} id="c06s5-bp" ghost={0.22} />
        <Throne x={B.x} base={B.base} h={B.h} id="c06s5-th" fill={fill} glow={glint ? 1 : 0.4} />
        {/* the rising fill line (molten gold edge) */}
        {fill > 0.01 && fill < 0.99 && (
          <rect x={B.x - B.h * TH_AR * 0.36} y={B.base - B.h * fill - 3} width={B.h * TH_AR * 0.72} height={6} rx={3} fill="#FFE7A0" opacity={0.9} />
        )}
      </g>
      {glint && <Burst t={t} at={T.done} x={B.x} y={B.base - B.h * 0.55} n={10} d={280} r={26} />}
      <RevealRing t={t} at={T.done} x={B.x} y={B.base - B.h * 0.5} r={300} boom={false} />
      <CalendarCard t={t} at={T.approx} x={1330} y={460} from={0} to={7} dur={1.2} label="سنين" size={1.15} id="c06s5-cal" />
      <NPill text="تقريبًا 7 سنين" x={1330} y={720} size={56} kind="green" id="c06s5-7" p={pp(t, T.seven)} />
    </>
  );
};

// ─── S6 ★ 387.66 · «والتكلفة؟ … ضعف بناء تاج محل. يعني تاج محل… مرتين… عشان تقعد» — two Taj Mahals pour into ONE chair ──
const MOULD = {x: 740, base: 800, h: 410};
const TAJ1 = {x: 1250, base: 852, h: 520, rise: T.double - 0.1, meltA: T.taj2, meltB: T.taj2 + 1.15};
const TAJ2 = {x: 1600, base: 820, h: 490, rise: T.tajW - 0.1, meltA: T.taj2 + 0.18, meltB: T.taj2 + 1.3};
const FILL_A = T.taj2 + 0.25, FILL_B = T.taj2 + 1.35;
const SEAT = {x: MOULD.x, y: MOULD.base - MOULD.h * 0.33};
/** a Taj Mahal rising from the floor, then melting from the top down (melt 0..1) */
const MeltTaj: React.FC<{t: number; x: number; base: number; h: number; rise: number; melt: number; id: string}> = ({t, x, base, h, rise, melt, id}) => {
  if (rise <= 0 || melt >= 1) return null;
  const w = h * TAJ_AR, g = uid('c06taj', id);
  const top = base - h + h * melt; // the melt front
  const dy = (1 - rise) * (h + 20);
  const wave = (i: number) => Math.sin(t * 9 + i * 1.7) * 6;
  return (
    <g>
      <defs>
        <clipPath id={g}><rect x={x - w} y={top} width={w * 2} height={base - top + 2} /></clipPath>
        <linearGradient id={`${g}-m`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.6" stopColor="#FFE7A0" /><stop offset="1" stopColor="#FCC018" /></linearGradient>
      </defs>
      <ellipse cx={x} cy={base + 4} rx={w * 0.46} ry={16} fill="#000" opacity={0.3 * rise} />
      <ellipse cx={x} cy={base - h * 0.45} rx={w * 0.6} ry={h * 0.6} fill="#FFFFFF" opacity={0.12 * rise} />
      <g clipPath={`url(#${g})`}>
        <g clipPath={`url(#${g}-f)`} transform={`translate(0 ${dy})`}>
          <image href={staticFile(EL('taj-mahal'))} x={x - w / 2} y={base - h} width={w} height={h} />
        </g>
      </g>
      <defs><clipPath id={`${g}-f`}><rect x={x - w} y={base - h * 2} width={w * 2} height={h * 2} /></clipPath></defs>
      {melt > 0 && melt < 0.97 && (
        <g opacity={1 - clamp01((melt - 0.8) / 0.17)}>
        <path d={`M${x - w * 0.42} ${top + 6} ${Array.from({length: 7}, (_, i) => `Q${x - w * 0.42 + (i + 0.5) * w * 0.12} ${top - 22 + wave(i)} ${x - w * 0.42 + (i + 1) * w * 0.12} ${top + 4}`).join(' ')} L${x + w * 0.42} ${top + 26} Q${x} ${top + 44} ${x - w * 0.42} ${top + 26} Z`}
          fill={`url(#${g}-m)`} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
        </g>
      )}
    </g>
  );
};
/** a curved molten stream from (x0, y0) to (x1, y1), arching up; p = how much has poured (0..1 head), q = tail (0..1) */
const Stream: React.FC<{t: number; x0: number; y0: number; x1: number; y1: number; lift: number; p: number; q: number; id: string}> = ({t, x0, y0, x1, y1, lift, p, q, id}) => {
  if (p <= 0 || q >= 1) return null;
  const cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - lift;
  const d = `M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}`;
  const g = uid('c06str', id);
  const bz = (u: number): [number, number] => [(1 - u) ** 2 * x0 + 2 * (1 - u) * u * cx + u * u * x1, (1 - u) ** 2 * y0 + 2 * (1 - u) * u * cy + u * u * y1];
  const dash = {strokeDasharray: `${Math.max(0, p - q)} 2`, strokeDashoffset: -q};
  return (
    <g>
      <defs><linearGradient id={g} gradientUnits="userSpaceOnUse" x1={x0} y1={y0} x2={x1} y2={y1}><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.45" stopColor="#F4EEE6" /><stop offset="0.8" stopColor="#FFE7A0" /><stop offset="1" stopColor="#FCC018" /></linearGradient></defs>
      <path d={d} fill="none" stroke="#FFC928" strokeWidth={110} strokeLinecap="round" opacity={0.22} pathLength={1} style={dash} />
      <path d={d} fill="none" stroke={OUT} strokeWidth={66} strokeLinecap="round" pathLength={1} style={dash} />
      <path d={d} fill="none" stroke="#FCC018" strokeWidth={56} strokeLinecap="round" pathLength={1} style={dash} />
      <path d={d} fill="none" stroke={`url(#${g})`} strokeWidth={38} strokeLinecap="round" pathLength={1} style={dash} />
      <path d={d} fill="none" stroke="#C9C2D8" strokeWidth={5} strokeLinecap="round" opacity={0.8} pathLength={1} style={{strokeDasharray: '0.06 0.1', strokeDashoffset: -t * 0.7 + 0.03}} />
      <path d={d} fill="none" stroke="#FFF6D8" strokeWidth={9} strokeLinecap="round" opacity={0.85} pathLength={1} style={{strokeDasharray: '0.03 0.07', strokeDashoffset: -t * 0.9}} />
      {Array.from({length: 5}, (_, i) => {
        const u = ((t * 0.9 + i / 5) % 1);
        if (u > p || u < q) return null;
        const [sx, sy] = bz(u);
        return <Sparkle key={i} x={sx} y={sy - 6} r={20} o={0.95} color="#FFFFFF" />;
      })}
    </g>
  );
};
/** the tiny emperor sitting (legs hanging from the seat edge) */
const SittingEmperor: React.FC<{t: number; x: number; seatY: number; s: number}> = ({t, x, seatY, s}) => {
  const g = uid('c06sit', 'clip');
  const y = seatY + 100 * s; // hips (local -100) on the seat
  return (
    <g>
      <defs><clipPath id={g}><rect x={x - 400} y={y - 900 * s} width={800} height={900 * s - 96 * s} /></clipPath></defs>
      {[-1, 1].map((k) => (
        <g key={k}>
          <path d={`M${x + k * 26 * s} ${seatY + 6 * s} L${x + k * 30 * s} ${seatY + 80 * s}`} stroke={OUT} strokeWidth={34 * s} strokeLinecap="round" />
          <path d={`M${x + k * 26 * s} ${seatY + 6 * s} L${x + k * 30 * s} ${seatY + 80 * s}`} stroke="#1A1838" strokeWidth={22 * s} strokeLinecap="round" />
          <ellipse cx={x + k * 36 * s} cy={seatY + 90 * s} rx={24 * s} ry={13 * s} fill="#FFFFFF" stroke={OUT} strokeWidth={5 * s} />
        </g>
      ))}
      <g clipPath={`url(#${g})`}><MughalEmperor x={x} y={y} s={s} t={t} id="c06s6-sj" pose="cheer" /></g>
    </g>
  );
};
export const S6: React.FC<{t: number}> = ({t}) => {
  const cam = keyAt(t, [
    {at: T.cost, x: 960, y: 540, z: 1.0},
    {at: T.double - 0.35, x: 960, y: 540, z: 1.0},
    {at: T.double + 0.45, x: 1180, y: 540, z: 1.0},
    {at: T.taj2 + 0.3, x: 1180, y: 540, z: 1.0},
    {at: FILL_B, x: 900, y: 560, z: 1.08},
    {at: T.s7, x: 900, y: 560, z: 1.1},
  ], ['x', 'y', 'z']);
  const P = onCam(cam.x, cam.y, cam.z);
  const mq = popRef(pp(t, T.cost - 0.05));
  const r1 = t < TAJ1.rise ? 0 : moveTo(t, TAJ1.rise, 0, 1, 0.55, ease.out);
  const r2 = t < TAJ2.rise ? 0 : moveTo(t, TAJ2.rise, 0, 1, 0.55, ease.out);
  cueSfx('thump', 'c06s6-taj1', t >= TAJ1.rise && t < TAJ1.rise + 0.4, TAJ1.x, {at: TAJ1.rise, hit: 0.45});
  cueSfx('thump', 'c06s6-taj2', t >= TAJ2.rise && t < TAJ2.rise + 0.4, TAJ2.x, {at: TAJ2.rise, hit: 0.45});
  const m1 = ease.inOut(pp(t, TAJ1.meltA, TAJ1.meltB - TAJ1.meltA));
  const m2 = ease.inOut(pp(t, TAJ2.meltA, TAJ2.meltB - TAJ2.meltA));
  const fill = ease.inOut(pp(t, FILL_A, FILL_B - FILL_A));
  const done = t >= FILL_B;
  cueSfx('sparkle', 'c06s6-done', t >= FILL_B && t < FILL_B + 0.3, MOULD.x, {at: FILL_B, hit: 0.12});
  // the mould mouth (where the streams land)
  const mouthY = MOULD.base - MOULD.h * 0.9;
  const front1 = TAJ1.base - TAJ1.h * (1 - m1) + 8, front2 = TAJ2.base - TAJ2.h * (1 - m2) + 8;
  const sp1 = pp(t, TAJ1.meltA, 0.4), sq1 = pp(t, TAJ1.meltB - 0.05, 0.4);
  const sp2 = pp(t, TAJ2.meltA, 0.4), sq2 = pp(t, TAJ2.meltB - 0.05, 0.4);
  // the tiny emperor: walks in from the right, hops onto the seat
  const walkA = FILL_B + 0.05, hop = walkA + 0.58;
  const ex = t < walkA ? 1450 : moveTo(t, walkA, 1450, MOULD.x + 150, 0.55, ease.out);
  const seated = t >= hop + 0.25;
  const hp = pp(t, hop, 0.25);
  const ES = 0.46;
  cueSfx('thump', 'c06s6-sit', t >= hop + 0.25 && t < hop + 0.5, MOULD.x, {at: hop + 0.25, hit: 0.02});
  const slamQ = pressIn(pp(t, T.twice, 0.165));
  return (
    <>
      <NightSky t={t} id="c06s6-sky" />
      <Rays t={t} id="c06s6-rays" x={P(MOULD.x, 0)[0]} y={P(0, MOULD.base - MOULD.h * 0.55)[1]} tone="gold" n={20} spin={3} />
      <g transform={camT(cam.x, cam.y, cam.z)}>
        <GridFloor id="c06s6-floor" t={t} wide />
        {/* the low glowing plinth + the mould */}
        <g transform={`translate(${MOULD.x} ${MOULD.base}) scale(${mq.s}) translate(${-MOULD.x} ${-MOULD.base})`} opacity={mq.o}>
          <ellipse cx={MOULD.x} cy={MOULD.base + 18} rx={260} ry={46} fill="#FCC018" opacity={0.25} />
          <path d={`M${MOULD.x - 230} ${MOULD.base} L${MOULD.x + 230} ${MOULD.base} L${MOULD.x + 250} ${MOULD.base + 40} L${MOULD.x - 250} ${MOULD.base + 40} Z`} fill="#2A1A5A" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
          <path d={`M${MOULD.x - 230} ${MOULD.base} L${MOULD.x + 230} ${MOULD.base}`} stroke="#FCC018" strokeWidth={6} />
          {/* a spotlight from above on «يقولون» */}
          {t >= T.say - 0.1 && <path d={`M${MOULD.x - 70} -200 L${MOULD.x + 70} -200 L${MOULD.x + 260} ${MOULD.base} L${MOULD.x - 260} ${MOULD.base} Z`} fill="#FFF1CF" opacity={0.1 * ease.out(pp(t, T.say - 0.1, 0.4))} />}
          <ThroneOutline x={MOULD.x} base={MOULD.base} h={MOULD.h} id="c06s6-mould" ghost={0.16} o={done ? 1 - pp(t, FILL_B, 0.3) : 1} />
          <Throne x={MOULD.x} base={MOULD.base} h={MOULD.h} id="c06s6-th" fill={fill} glow={done ? 1 : 0.5} />
          {fill > 0.01 && fill < 0.99 && (
            <ellipse cx={MOULD.x} cy={MOULD.base - MOULD.h * fill} rx={MOULD.h * TH_AR * 0.45} ry={10} fill="#FFE7A0" opacity={0.9} />
          )}
        </g>
        <MeltTaj t={t} x={TAJ2.x} base={TAJ2.base} h={TAJ2.h} rise={r2} melt={m2} id="c06s6-t2" />
        <MeltTaj t={t} x={TAJ1.x} base={TAJ1.base} h={TAJ1.h} rise={r1} melt={m1} id="c06s6-t1" />
        <Stream t={t} x0={TAJ2.x - 10} y0={front2} x1={MOULD.x + 30} y1={mouthY} lift={240} p={sp2} q={sq2} id="c06s6-s2" />
        <Stream t={t} x0={TAJ1.x - 10} y0={front1} x1={MOULD.x - 10} y1={mouthY} lift={170} p={sp1} q={sq1} id="c06s6-s1" />
        <RevealRing t={t} at={FILL_B} x={MOULD.x} y={MOULD.base - MOULD.h * 0.5} r={300} boom={false} />
        {done && <Burst t={t} at={FILL_B} x={MOULD.x} y={MOULD.base - MOULD.h * 0.55} n={10} d={300} r={26} />}
        {/* the tiny emperor */}
        {t >= walkA && !seated && (
          <MughalEmperor x={lerp(ex, MOULD.x, ease.inOut(hp))} y={lerp(MOULD.base + 30, SEAT.y + 100 * ES, ease.inOut(hp)) - 70 * Math.sin(Math.PI * hp)} s={ES} t={t} id="c06s6-sjw"
            pose={t < walkA + 0.5 ? 'walk' : 'idle'} flip />
        )}
        {seated && <SittingEmperor t={t} x={MOULD.x} seatY={SEAT.y} s={ES} />}
        {seated && t < hop + 0.9 && Array.from({length: 6}, (_, i) => {
          const e = t - hop - 0.25, a = Math.PI + (i / 5) * Math.PI;
          return <circle key={i} cx={MOULD.x + Math.cos(a) * (60 + 140 * e)} cy={SEAT.y + 10 + Math.sin(a) * 30 * e} r={14 * (1 - e / 0.65)} fill="#FFF1CF" opacity={0.7 * (1 - e / 0.65)} />;
        })}
      </g>
      {t >= T.cost + 0.1 && t < T.double && (
        <g transform={`translate(${P(MOULD.x, 0)[0]} 230) scale(${popRef(pp(t, T.cost + 0.1)).s * (1 - ease.in(pp(t, T.double - 0.25, 0.25)))})`}>
          <GlowText text="؟" x={0} y={0} size={130} tone="white" id="c06s6-q" />
        </g>
      )}
      <NPill text="×2" x={P(1425, 0)[0]} y={265} size={56} kind="gold" id="c06s6-x2" p={pio(t, T.tajW + 0.15, T.taj2 - 0.05)} />
      <NPill text="ضعف بناء تاج محل" x={P(1425, 0)[0]} y={150} size={52} kind="white" id="c06s6-dbl" p={pio(t, T.double + 0.05, T.taj2 + 0.6)} />
      {t >= T.twice && (
        <g transform={`translate(1480 250) scale(${slamQ.s})`} opacity={slamQ.o}>
          <GlowText text="×2" x={0} y={0} size={180} tone="gold" id="c06s6-slam" />
        </g>
      )}
      <Flash t={t} at={T.twice} strength={0.35} />
      <NPill text="عشان تقعد" x={P(MOULD.x, 0)[0]} y={930} size={52} kind="white" id="c06s6-sit" p={pp(t, T.sit + 0.2)} />
    </>
  );
};

// ─── S8 · 397.74 · «لين سنة 1739» — the same hall, time-lapse, the sky turns red ────────────────────────────────────
export const S8: React.FC<{t: number}> = ({t}) => {
  const z = moveTo(t, 397.74, 1.22, 1.28, 2.3), fx = 960, fy = 430;
  const u = clamp01((t - 397.74) / (T.red - 397.74));
  const cyc = 0.5 - 0.5 * Math.cos(u * Math.PI * 4); // two dawn→dusk cycles
  const tint = mixH('#FFB070', '#28306E', cyc);
  const redK = ease.inOut(pp(t, T.red, 0.5));
  return (
    <>
      <g transform={camT(fx, fy, z)}>
        <Plate t={t} name="mughal-throne-hall" id="c06-hall" />
        <Throne x={HALL_TH.x} base={HALL_TH.base} h={HALL_TH.h} id="c06s8-th" glow={0.6} />
      </g>
      <rect x={-20} y={-20} width={1960} height={1120} fill={tint} opacity={0.32 * (1 - redK)} style={{mixBlendMode: 'multiply'}} />
      <rect x={-20} y={-20} width={1960} height={1120} fill="#C0182A" opacity={0.42 * redK} style={{mixBlendMode: 'multiply'}} />
      <rect x={-20} y={-20} width={1960} height={500} fill="#FF3A3A" opacity={0.16 * redK} />
      <PlateFx t={t} kind="dust" density={0.7} />
      <YearBadge t={t} at={T.year} year={1739} from={1640} x={1560} y={330} label="سنة" id="c06s8-year" size={120} />
    </>
  );
};

// ─── S9 · 400.00 · «نادر شاه، حاكم فارس، يهزم جيش المغول» ───────────────────────────────────────────────────────────
const Banner: React.FC<{x: number; base: number; fall: number; id: string; t: number}> = ({x, base, fall, id, t}) => {
  const ang = -84 * ease.in(fall);
  const wave = Math.sin(t * 3 + id.length * 1.9) * 6 * (1 - fall);
  return (
    <g transform={`rotate(${ang} ${x} ${base})`}>
      <rect x={x - 7} y={base - 400} width={14} height={400} rx={6} fill="#8A6A3A" stroke={OUT} strokeWidth={5} />
      <circle cx={x} cy={base - 404} r={14} fill="#FCC018" stroke={OUT} strokeWidth={5} />
      <path d={`M${x + 7} ${base - 388} L${x + 170} ${base - 380 + wave} L${x + 150} ${base - 320 + wave} L${x + 170} ${base - 262 + wave} L${x + 7} ${base - 270} Z`} fill="#1F8A4C" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <circle cx={x + 80} cy={base - 326 + wave * 0.5} r={24} fill="#FCC018" stroke={OUT} strokeWidth={4} />
    </g>
  );
};
export const S9: React.FC<{t: number}> = ({t}) => {
  const ny = t < T.nader - 0.1 ? 1700 : move(t, T.nader - 0.1, [1380, 1700], [1380, 1140], 0.6, ease.out)[1];
  const falls = [0, 1, 2, 3].map((i) => {
    const at = T.defeat + i * ((T.army - T.defeat) / 3);
    cueSfx('thump', `c06s9-ban${i}`, t >= at + 0.35 && t < at + 0.6, 200 + i * 150, {at: at + 0.35, hit: 0.02});
    return t < at ? 0 : clamp01((t - at) / 0.4);
  });
  return (
    <>
      <WarWorld t={t} id="c06s9-war" />
      <rect x={-20} y={900} width={1960} height={200} fill="#1A0606" opacity={0.55} />
      {[0, 1, 2, 3].map((i) => <Banner key={i} x={170 + i * 150} base={920} fall={falls[i]} id={'b'.repeat(i + 1)} t={t} />)}
      <ellipse cx={1380} cy={ny - 560} rx={380} ry={520} fill="#E23A4E" opacity={0.14} />
      <PersianShah x={1380} y={ny} s={1.65} t={t} id="c06s9-nader" flip pose={t >= T.defeat ? 'point' : 'idle'} />
      <NPill text="نادر شاه" x={880} y={360} size={60} kind="white" id="c06s9-name" p={pp(t, T.naderName)} />
      <NPill text="حاكم فارس" x={880} y={460} size={48} kind="red" id="c06s9-ruler" p={pp(t, T.ruler)} />
      <NPill text="جيش المغول" x={400} y={290} size={52} kind="white" id="c06s9-army" p={pp(t, T.army - 0.1)} />
    </>
  );
};

// ─── S10 · 403.88 · «ويدخل دلهي وينهبها، ويطلع بالعرش غنيمة. وبعدها بثمان سنين» ──────────────────────────────────────
const Chest: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-46} y={-30} width={92} height={56} rx={6} fill="#8A5530" stroke={OUT} strokeWidth={6} />
    <path d="M-46 -30 Q0 -62 46 -30 Z" fill="#A0673A" stroke={OUT} strokeWidth={6} />
    <rect x={-8} y={-22} width={16} height={22} rx={3} fill="#FCC018" stroke={OUT} strokeWidth={4} />
    <path d="M-46 -6 H46" stroke="#FCC018" strokeWidth={5} />
  </g>
);
export const S10: React.FC<{t: number}> = ({t}) => {
  const z = moveTo(t, T.enter, 1.0, 1.07, 5.4), fx = 1000, fy = 560;
  const night = ease.inOut(pp(t, T.eight - 0.1, 0.8));
  // the throne carriers: right → left across the foreground
  const gx = t < T.withThrone - 0.2 ? 2500 : moveTo(t, T.withThrone - 0.2, 2500, 700, 3.2, ease.out);
  const carriers = [-210, -120, 120, 210];
  return (
    <>
      <g transform={camT(fx, fy, z)}>
        <Plate t={t} name="delhi-1739" id="c06-delhi" />
        {/* looters stream out of the gate with chests + sacks */}
        {[0, 1, 2, 3, 4].map((i) => {
          const at = T.loot - 0.1 + i * 0.32;
          if (t < at) return null;
          const x = moveTo(t, at, 1710, 820 - i * 60, 3.4, ease.out);
          const y = 830 + (i % 2) * 40;
          const k = rand(i * 7);
          return (
            <g key={i}>
              <PersianShah x={x} y={y} s={0.55} t={t} id={`c06s10-l${i}`} pose={x > 900 - i * 60 ? 'walk' : 'hold'} flip robe={k > 0.5 ? '#5A3A3A' : '#6A2A30'} sabre="none" />
              {i % 2 === 0 ? <Chest x={x - 24} y={y - 150 * 0.55} s={0.55} /> : <circle cx={x - 22} cy={y - 84} r={26} fill="#C8A060" stroke={OUT} strokeWidth={5} />}
              {i % 2 === 0 && x > 900 && [0, 1, 2].map((j) => {
                const ph = ((t * 1.4 + j / 3 + i * 0.2) % 1);
                return <circle key={j} cx={x - 10 + j * 14 + ph * 30} cy={y - 60 + ph * 60} r={6} fill="#FCC018" stroke={OUT} strokeWidth={2} opacity={1 - ph} />;
              })}
            </g>
          );
        })}
      </g>
      {/* night falls (after eight years) */}
      <rect x={-20} y={-20} width={1960} height={1120} fill="#0B0A3A" opacity={0.55 * night} style={{mixBlendMode: 'multiply'}} />
      <PlateFx t={t} kind="smoke" density={0.6} />
      <PlateFx t={t} kind="embers" density={0.6} seed={4} />
      {/* foreground: four soldiers carry the throne away on two poles */}
      {t >= T.withThrone - 0.2 && (
        <g>
          {carriers.slice(1, 3).map((dx, i) => <PersianShah key={dx} x={gx + dx} y={1080} s={0.72} t={t} id={`c06s10-cb${i}`} pose="up" flip robe="#4A2A30" sabre="none" />)}
          <rect x={gx - 320} y={812} width={640} height={16} rx={8} fill="#6A4A2A" stroke={OUT} strokeWidth={5} />
          <Throne x={gx} base={814} h={330} id="c06s10-th" glow={0.8} />
          {carriers.filter((_, i) => i === 0 || i === 3).map((dx, i) => <PersianShah key={dx} x={gx + dx} y={1095} s={0.78} t={t} id={`c06s10-cf${i}`} pose="up" flip robe="#5A3A3A" sabre="none" />)}
          <NPill text="غنيمة" x={gx} y={430} size={56} kind="red" id="c06s10-loot" p={pp(t, T.booty)} />
        </g>
      )}
      <NPill text="دلهي" x={960} y={130} size={56} kind="white" id="c06s10-delhi" p={pio(t, T.delhi, T.eight - 0.3)} />
      <NPill text="بعدها بثمان سنين" x={960} y={130} size={52} kind="white" id="c06s10-8" p={pp(t, T.eight)} />
    </>
  );
};

// ─── S11 · 409.28 · «ينقتل نادر شاه على يد ضباطه، والدنيا تخرب» — the dark tent, the hat rolls ─────────────────────
export const S11: React.FC<{t: number}> = ({t}) => {
  const out = t >= T.officers;
  const dark = ease.out(pp(t, T.officers, 0.18));
  const shake = t >= T.world && t < T.world + 0.9 ? (1 - (t - T.world) / 0.9) : 0;
  const sx = noise1(t * 30, 3) * 14 * shake, sy = noise1(t * 30, 9) * 10 * shake;
  const war = ease.out(pp(t, T.world, 0.5));
  const off = (from: number, to: number) => (t < T.by - 0.1 ? from : moveTo(t, T.by - 0.1, from, to, 0.7, ease.out));
  // the hat: falls from his head, rolls into the sliver of light
  const NX = 820, NY = 1170, NS = 1.75;
  const headY = NY + (-330 - 35) * NS;
  const fallU = pp(t, T.officers + 0.05, 0.3);
  const hatX = t < T.officers + 0.35 ? NX + 40 * fallU : moveTo(t, T.officers + 0.35, NX + 40, 1450, 0.9, ease.out);
  const hatY = t < T.officers + 0.35 ? lerp(headY, 960, ease.in(fallU)) : 960;
  const hatR = t < T.officers + 0.35 ? 30 * fallU : 30 + (hatX - NX - 40) * 0.35;
  const lit = clamp01(1 - Math.abs(hatX - 1480) / 260);
  cueSfx('swish', 'c06s11-roll', t >= T.officers + 0.35 && t < T.officers + 0.7, 1200, {at: T.officers + 0.35, hit: 0.3, gain: 0.6});
  const flame = out ? 0 : 0.85 + 0.15 * Math.sin(t * 13);
  return (
    <g transform={`translate(${sx} ${sy})`}>
      {/* the tent */}
      <rect x={-40} y={-40} width={2000} height={1160} fill="#4A1C26" />
      {Array.from({length: 9}, (_, i) => (
        <path key={i} d={`M960 -80 L${-300 + i * 315} 1100`} stroke="#5E2834" strokeWidth={60} opacity={0.6} />
      ))}
      <rect x={-40} y={930} width={2000} height={200} fill="#1A0809" />
      <ellipse cx={1300} cy={360} rx={520} ry={440} fill="#FFB347" opacity={0.22 * flame} />
      {/* the sliver of moonlight through the tent flap */}
      <path d="M1440 -40 L1530 -40 L1600 1120 L1400 1120 Z" fill="#BFD4FF" opacity={0.08 + 0.1 * dark} />
      {/* officers' shadows close in */}
      {[[-260, 260, 1], [-420, 70, 1], [2200, 1560, -1]].map(([a, b, f], i) => (
        <g key={i} style={{filter: 'brightness(0.7)'}}>
          <StoryPerson x={off(a, b)} y={1180} s={1.6} t={t} id={`c06s11-o${i}`} role="soldier" rim="#8A8DA6" flip={f < 0} pose="idle" />
        </g>
      ))}
      <PersianShah x={NX} y={NY} s={NS} t={t} id="c06s11-nader" pose={out ? 'shock' : 'idle'} kolah={!out} />
      {/* the lantern */}
      <line x1={1300} y1={-20} x2={1300} y2={250} stroke="#1A0A0A" strokeWidth={8} />
      <g transform="translate(1300 330)">
        <rect x={-46} y={-80} width={92} height={150} rx={18} fill="#3A2A20" stroke={OUT} strokeWidth={7} />
        <rect x={-32} y={-60} width={64} height={110} rx={12} fill={out ? '#2A2030' : '#FFD27A'} stroke={OUT} strokeWidth={5} />
        {!out && <path d={`M0 30 Q-16 0 0 ${-30 - 8 * Math.sin(t * 13)} Q16 0 0 30 Z`} fill="#FF8A1A" />}
        {out && t < T.officers + 0.8 && <path d={`M0 ${-20 - 80 * (t - T.officers)} q12 -20 0 -40 q-12 -20 0 -40`} fill="none" stroke="#8A8DA6" strokeWidth={5} opacity={1 - (t - T.officers) / 0.8} />}
      </g>
      {/* lantern out: darkness */}
      <rect x={-40} y={-40} width={2000} height={1160} fill="#05030F" opacity={0.45 * dark} />
      <path d="M1440 -40 L1530 -40 L1620 1120 L1380 1120 Z" fill="#BFD4FF" opacity={0.16 * dark} />
      <ellipse cx={1500} cy={1030} rx={200} ry={40} fill="#BFD4FF" opacity={0.18 * dark} />
      {war > 0 && <g opacity={0.45 * war}><WarWorld t={t} id="c06s11-war" embers={40} /></g>}
      {/* the hat in the dark, catching the light */}
      {out && (
        <g transform={`translate(${hatX} ${hatY}) rotate(${hatR})`} style={{filter: `brightness(${0.85 + 0.4 * lit})`}}>
          <g transform="scale(1.6)"><KolahShape /></g>
        </g>
      )}
      <WordPop t={t} id="c06s11-ruin" y={170} size={130} right={960 + (textWidth('والدنيا', 130) + textWidth('تخرب', 130) + 26) / 2}
        words={[{w: 'والدنيا', at: T.world}, {w: 'تخرب', at: T.ruin, tone: 'red'}]} />
    </g>
  );
};

// ─── S12 · 412.23 · «والعرش… يختفي» ───────────────────────────────────────────────────────────────────────────────
export const S12: React.FC<{t: number}> = ({t}) => (
  <SearchBeam t={t} id="c06s12-beam" at={T.gone - 0.12} path={[{at: T.gone, x: 960, y: 560, r: 380}]} dark={0.72} src={{x: 960, y: -260}}
    find={{at: T.gone + 0.2, x: 960, y: 470}} off={T.vanish}>
    <NightSky t={t} id="c06s12-sky" />
    <GridFloor id="c06s12-floor" t={t} />
    <Throne x={960} base={800} h={460} id="c06s12-th" glow={0.8} o={1 - clamp01((t - T.vanish) / 0.35)} />
  </SearchBeam>
);

// ─── S13 · 413.76 · «وأغلب المؤرخين يرجحون إنه انفك، وجواهره تفرقت قطعة قطعة» ───────────────────────────────────────
const GEMS = Array.from({length: 26}, (_, i) => ({
  a: (i / 26) * Math.PI * 2 + rand(i * 3.1) * 0.4,
  d: 560 + rand(i * 5.7) * 520,
  k: i % 3, // 0 ruby · 1 emerald · 2 pearl
  r: 20 + rand(i * 2.3) * 16,
  del: rand(i * 8.9) * 0.18,
}));
const Gem: React.FC<{x: number; y: number; r: number; k: number; rot?: number}> = ({x, y, r, k, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    {k === 2 ? (
      <>
        <circle r={r * 0.8} fill="#F4F0FF" stroke={OUT} strokeWidth={4} />
        <circle cx={-r * 0.25} cy={-r * 0.25} r={r * 0.25} fill="#FFFFFF" />
      </>
    ) : (
      <>
        <path d={`M${-r} ${-r * 0.3} L${-r * 0.5} ${-r * 0.8} L${r * 0.5} ${-r * 0.8} L${r} ${-r * 0.3} L0 ${r} Z`} fill={k === 0 ? '#E23A4E' : '#22B573'} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <path d={`M${-r * 0.5} ${-r * 0.8} L${-r * 0.2} ${-r * 0.3} L${r * 0.2} ${-r * 0.3} L${r * 0.5} ${-r * 0.8}`} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.6} />
      </>
    )}
  </g>
);
export const S13: React.FC<{t: number}> = ({t}) => {
  const C0 = {x: 960, base: 800, h: 460};
  const cy = C0.base - C0.h * 0.5;
  const split = pp(t, T.apart, 1.4);
  const ghostO = 1 - 0.6 * clamp01((t - T.gems - 0.6) / 1.2);
  const ge = t - T.gems;
  cueSfx('sparkle', 'c06s13-burst', t >= T.gems && t < T.gems + 0.3, 960, {at: T.gems, hit: 0.1});
  const last = [{at: T.piece1, x: 930, y: cy - 20, k: 0, dir: -1}, {at: T.piece2, x: 995, y: cy + 30, k: 1, dir: 1}];
  return (
    <>
      <SearchBeam t={t} id="c06s13-beam" at={T.most - 0.05} path={[{at: T.most, x: 960, y: 560, r: 380}]} dark={0.72} src={{x: 960, y: -260}}>
        <NightSky t={t} id="c06s13-sky" />
        <GridFloor id="c06s13-floor" t={t} />
      </SearchBeam>
      {t >= T.most + 0.05 && (
        <ThroneOutline x={C0.x} base={C0.base} h={C0.h} id="c06s13-ghost" ghost={0.12} split={split} t={t} o={ghostO * clamp01((t - T.most - 0.05) / 0.25)} />
      )}
      {t >= T.apart && t < T.apart + 0.25 && (
        <g opacity={1 - (t - T.apart) / 0.25}>
          <line x1={960} y1={cy - 260} x2={960} y2={cy + 260} stroke="#FFF6D8" strokeWidth={10} />
          <line x1={760} y1={C0.base - C0.h * 0.5} x2={1160} y2={C0.base - C0.h * 0.5} stroke="#FFF6D8" strokeWidth={10} />
        </g>
      )}
      {/* the gems fly apart */}
      {ge >= 0 && GEMS.map((g, i) => {
        const u = clamp01((ge - g.del) / 1.3);
        if (u <= 0 || u >= 1) return null;
        const k = ease.out(u);
        const x = 960 + Math.cos(g.a) * g.d * k, y = cy + Math.sin(g.a) * g.d * k * 0.8;
        const tx = 960 + Math.cos(g.a) * g.d * k * 0.82, ty = cy + Math.sin(g.a) * g.d * k * 0.8 * 0.82;
        return (
          <g key={i} opacity={1 - clamp01((u - 0.75) / 0.25)}>
            <line x1={tx} y1={ty} x2={x} y2={y} stroke="#FFF1CF" strokeWidth={6} strokeLinecap="round" opacity={0.5} />
            <Gem x={x} y={y} r={g.r} k={g.k} rot={i * 37 + ge * 200} />
          </g>
        );
      })}
      {/* the last two pieces hover, then pop away one by one */}
      {ge >= 0.1 && last.map((l, i) => {
        const hv = Math.sin(t * 3 + i) * 8;
        const q = popRef(pp(t, T.gems + 0.1));
        const away = t < l.at ? 0 : clamp01((t - l.at) / 0.3);
        cueSfx('tick', `c06s13-last${i}`, t >= l.at && t < l.at + 0.2, l.x, {at: l.at, hit: 0.05});
        if (away >= 1) return null;
        const [px, py] = [l.x + l.dir * 900 * ease.in(away), l.y + hv - 300 * ease.in(away)];
        return (
          <g key={i} opacity={q.o * (1 - away * 0.6)} transform={`translate(${px} ${py}) scale(${q.s * 1.6}) translate(${-px} ${-py})`}>
            <Sparkle x={px} y={py - 26} r={12} o={0.9} color="#FFFFFF" />
            <Gem x={px} y={py} r={26} k={l.k} />
          </g>
        );
      })}
      {/* the historians peek in from the left edge */}
      {[0, 1, 2].map((i) => {
        const at = T.historians - 0.1 + i * 0.12;
        if (t < at) return null;
        const x = moveTo(t, at, -300, 110 + i * 190, 0.6, ease.out);
        return (
          <g key={i} transform={`rotate(${-6 + i * 3} ${x} 1080)`}>
            <StoryPerson x={x} y={1100 + i * 10} s={1.15} t={t} id={`c06s13-h${i}`} role="oldMan" hat="turban" hatColor="#F4F0E6" prop="book" rim="#FFFFFF" pose={i === 1 ? 'think' : 'hold'} />
          </g>
        );
      })}
      <NPill text="المؤرخين" x={320} y={500} size={52} kind="white" id="c06s13-hist" p={pio(t, T.historians + 0.2, T.piece1 - 0.3)} />
      <NPill text="قطعة قطعة" x={1460} y={260} size={56} kind="gold" id="c06s13-pc" p={pp(t, T.piece1)} />
    </>
  );
};

// ─── S14 · 418.56 · «والمفارقة؟ تاج محل للحين واقف، والسياح يتصورون قدامه كل يوم» ──────────────────────────────────
const TOURISTS = [
  {x: 230, role: 'man', body: '#3B82F6', hat: 'cap'},
  {x: 430, role: 'woman', body: '#EC4899', hat: 'none'},
  {x: 620, role: 'man', body: '#F59E0B', hat: 'straw'},
  {x: 1300, role: 'woman', body: '#22C55E', hat: 'none'},
  {x: 1490, role: 'man', body: '#A855F7', hat: 'fedora'},
  {x: 1690, role: 'child', body: '#14B8A6', hat: 'cap'},
] as const;
const PHONE_SH = [0, 2, 4];
/** the Taj Mahal by bright day with its tourists — dx shifts the whole place (split screen) */
const TajDay: React.FC<{t: number; dx?: number}> = ({t, dx = 0}) => {
  const z = moveTo(t, T.irony, 1.0, 1.05, 8.8);
  return (
    <g transform={`translate(${dx} 0)`}>
      <g transform={camT(960, 430, z)}>
        <Plate t={t} name="taj-mahal-dawn" id="c06-taj" filter="brightness(1.12) saturate(1.1)" />
        <rect x={-20} y={-20} width={1960} height={600} fill="url(#c06-day)" style={{mixBlendMode: 'color'}} opacity={0.7} />
        <defs>
          <linearGradient id="c06-day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5AB8FF" /><stop offset="0.75" stopColor="#9BD7FF" /><stop offset="1" stopColor="#FFE6B8" stopOpacity={0} /></linearGradient>
        </defs>
      </g>
      <PlateFx t={t} kind="rays" density={0.5} seed={2} />
      {TOURISTS.map((p, i) => {
        const at = T.tourists - 0.1 + i * 0.08;
        if (t < at) return null;
        const y = move(t, at, [0, 1460], [0, 1140], 0.5, ease.out)[1];
        const up = t >= T.photo - 0.1 + (i % 3) * 0.12;
        return <StoryPerson key={i} x={p.x} y={y} s={0.88} t={t} id={`c06s14-p${i}`} role={p.role} body={p.body} hat={p.hat} rim="#7FD8FF" pose={up ? 'up' : 'idle'} prop={up ? 'phone' : 'none'} flip={p.x > 960} />;
      })}
      {/* camera flashes */}
      {t >= T.photo && PHONE_SH.flatMap((i, j) => [0, 1, 2].map((rep) => {
        const p = TOURISTS[i];
        const at = T.photo + j * 0.24 + rep * 1.1;
        const e = t - at;
        if (e < 0 || e > 0.35) return null;
        const hx = p.x + (p.x > 960 ? -1 : 1) * 130 * 0.88, hy = 1140 - 360 * 0.88;
        return (
          <g key={`${i}-${rep}`} opacity={1 - e / 0.35}>
            <circle cx={hx} cy={hy - 20} r={60 + 120 * e} fill="#FFFFFF" opacity={0.35} />
            <Sparkle x={hx} y={hy - 20} r={46} o={1} color="#FFFFFF" />
          </g>
        );
      }))}
    </g>
  );
};
export const S14: React.FC<{t: number}> = ({t}) => {
  const qIn = popRef(pp(t, T.irony));
  const qUp = ease.in(pp(t, T.irony + 1.0, 0.6));
  return (
    <>
      <TajDay t={t} />
      {t >= T.irony && qUp < 1 && (
        <g transform={`translate(1480 ${220 - 160 * qUp}) scale(${qIn.s})`} opacity={qIn.o * (1 - qUp)}>
          <GlowText text="؟" x={0} y={0} size={140} tone="gold" id="c06s14-q" />
        </g>
      )}
      <MarkPill t={t} at={T.still} text="للحين واقف" x={1440} y={400} mark="check" size={52} id="c06s14-still" />
      <NPill text="كل يوم" x={1440} y={510} size={52} kind="white" id="c06s14-day" p={pp(t, T.everyday)} />
    </>
  );
};

// ─── S15 · 423.56 · «والعرش اللي كلّف ضعفه… ما بقى منه ولا رجل كرسي» — split: the Taj stands, the dais is empty ────────
export const S15: React.FC<{t: number}> = ({t}) => {
  const sh = t < T.split ? 0 : moveTo(t, T.split, 0, 1, 0.6, ease.inOut);
  const g = uid('c06s15', 'split');
  const dv = ease.out(pp(t, T.split + 0.1, 0.4));
  const flick = t >= T.costTwice && t < T.costTwice + 0.9 ? (0.45 + 0.4 * Math.abs(Math.sin((t - T.costTwice) * 22))) * (1 - clamp01((t - T.costTwice - 0.5) / 0.4)) : 0;
  const shaftW = lerp(170, 54, ease.inOut(pp(t, T.nothing, 0.7)));
  const fo = flyOut(t, 427.15, 1, 0);
  return (
    <>
      <defs>
        <clipPath id={`${g}-l`}><rect x={-40} y={-40} width={1000} height={1160} /></clipPath>
        <clipPath id={`${g}-r`}><rect x={960} y={-40} width={1000} height={1160} /></clipPath>
      </defs>
      {/* RIGHT: the Taj by day, slides over to the right half */}
      <g transform={`translate(${fo.dx} 0)`} opacity={fo.o}>
        <g clipPath={sh > 0 ? `url(#${g}-r)` : undefined}><TajDay t={t} dx={480 * sh} /></g>
      </g>
      {/* LEFT: the throne hall, the empty dais, dim and dusty */}
      {sh > 0 && (
        <g transform={punchT(t, 427.34, 480, 600)}>
          <g clipPath={`url(#${g}-l)`}>
            <g transform={`translate(${lerp(-1440, -480, sh)} 0)`}>
              <g transform={camT(960, 520, 1.05)}>
                <Plate t={t} name="mughal-throne-hall" id="c06-hall" filter="brightness(0.5) saturate(0.55)" />
              </g>
              <path d={`M${960 - shaftW * 0.6} -40 L${960 + shaftW * 0.6} -40 L${960 + shaftW * 1.5} 680 L${960 - shaftW * 1.5} 680 Z`} fill="#FFF1CF" opacity={0.22} />
              <ellipse cx={960} cy={668} rx={shaftW * 1.6} ry={26} fill="#FFF1CF" opacity={0.25} />
              {flick > 0 && <ThroneOutline x={960} base={HALL_TH.base + 18} h={HALL_TH.h} id="c06s15-ghost" ghost={0} o={flick} />}
            </g>
            <PlateFx t={t} kind="dust" density={0.9} />
          </g>
          <MarkPill t={t} at={T.leg} text="ولا رجل كرسي" x={460} y={830} mark="cross" size={52} id="c06s15-leg" />
          <LostTag t={t} x={745} y={400} s={0.45} id="c06s15-tag" at={T.chairW} title="عرش الطاووس" year="1739"
            art={{src: EL('peacock-throne'), ar: TH_AR}} stamps={[{text: 'ضاع ✖', tone: 'red', at: T.chairW + 0.03}]} />
        </g>
      )}
      {/* the gold divider */}
      {dv > 0 && (
        <g opacity={fo.o}>
          <rect x={952} y={-40} width={16} height={1160 * dv} fill="#FCC018" stroke={OUT} strokeWidth={4} />
          <rect x={940} y={-40} width={40} height={1160 * dv} fill="#FCC018" opacity={0.25} />
        </g>
      )}
    </>
  );
};
