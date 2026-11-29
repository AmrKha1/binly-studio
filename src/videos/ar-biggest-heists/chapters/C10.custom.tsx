// Custom shots for C10 «السؤال من جديد» — recap → what comes back → ★ no backup → the board's new rule → thesis (builder-
// owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD (SVG, no <Stage>/<NightScreen>
// — the chapter provides them; NightShots joins, drifts and pins the host). Reference: universe-claude shots-06 #168–#176.
import React from 'react';
import {clamp01, ease, lerp, popRef, pressIn, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, GridFloor, NightSky, NPill, Podium, RevealRing, Sparkle, textWidth, WordPop} from '../../../kit/night';
import {Flash, HeroObject, Mark} from '../../../kit/night-fx';
import {StoryPerson} from '../../../kit/night-worlds';
import {MarkPill} from '../../../kit/night-data';
import {Spotlight} from '../../../kit/night-story';
import {StairEntry, StairGame, stairCamT} from '../../../kit/night-game';
import {move, moveTo} from '../../../kit/night-scenes';
import {CtaShot} from '../../../kit/night-templates';
import {cueSfx} from '../../../kit/sfx';
import {LootMeter} from '../shared';
import {OUT, mixH} from '../shared/util';

// ── cue times (voiceover, tools/cue.mjs) ─────────────────────────────────────────────────────────────────────────────
const T = {
  open: 591.2, //     chapter start
  recap: 591.32, //   «وهنا نرجع»
  q: 592.38, //       «للسؤال»
  q2: 592.84, //      «اللي بدأنا فيه»
  gold: 593.86, //    «ذهب انصهر»
  tunnel: 594.94, //  «ونفق تحت الشارع»
  sandwich: 596.34, // «وساندويتش»
  crown: 597.34, //   «وتاج طايح»
  frames: 598.46, //  «وإطارات فاضية»
  hand: 599.84, //    «ومليار بخط اليد»
  half: 601.24, //    «ومليار ونص في نص ساعة»
  s2: 603.22, //      «بس»
  notice: 603.53, //  «لاحظ شيء»
  gold2: 604.41, //   «الذهب»
  recast: 604.8, //   «ينعاد»
  sabbuh: 605.1, //   «صبّه»
  money: 605.52, //   «الفلوس»
  print: 606.18, //   «تنطبع»
  crypto: 607.22, //  «الكريبتو»
  trace: 607.8, //    «يتتبعونه»
  even: 609.1, //     «وحتى»
  dollars: 610.02, // «دولارات»
  qusay: 610.46, //   «قصي»
  found: 611.1, //    «لقوا أغلبها»
  s3: 611.56, //      «لكن»
  piece: 612.02, //   «قطعة»
  made: 612.92, //    «صنعها واحد»
  first: 613.98, //   «أوائل البشر»
  ma: 615.46, //      «ما»
  print2: 615.91, //  «تنطبع مرة ثانية»
  backup: 617.56, //  «نسخة احتياطية»
  gone1: 618.7, //    «راحت،»
  gone2: 619.18, //   «راحت.»
  s4: 619.68, //      «فيمكن»
  bigger: 620.4, //   «أكبر سرقة في التاريخ»
  mo: 622.08, //      «مو»
  money2: 622.8, //   «أكثر فلوس»
  s5: 623.48, //      «يمكن»
  big: 623.83, //     «أكبر»
  theft: 624.46, //   «سرقة…»
  hiya: 624.88, //    «هي»
  stole: 625.25, //   «اللي سرقت»
  memory: 625.98, //  «ذاكرة»
  humans: 626.4, //   «البشر»
  thisV: 626.82, //   «هذا كان مقطع اليوم»
  s6: 628.32,
};

const SLUG = 'ar-biggest-heists';
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const GOLD = '#FFC928';
const GREEN = '#2BD17E';
const CYAN = '#57D9FA';
const VIOLET = '#8C6CFF';

// ── the tablet's glowing EMPTY OUTLINE (S3 payoff + the summit in S5) — draw(h) centred at 0,0, ar ≈ 0.99 ─────────────
const TAB_AR = 0.987;
const tabletD = (w: number, h: number) => {
  const P = (x: number, y: number) => `${(x * w).toFixed(1)} ${(y * h).toFixed(1)}`;
  // the art's chipped, slightly irregular clay slab (cuneiform-tablet.png fills ≈ 94 % of its box)
  return `M${P(-0.36, -0.455)} L${P(-0.05, -0.47)} L${P(0.12, -0.44)} L${P(0.36, -0.465)} Q${P(0.47, -0.465)} ${P(0.465, -0.36)} L${P(0.47, -0.05)} L${P(0.445, 0.14)} L${P(0.465, 0.37)} Q${P(0.47, 0.465)} ${P(0.37, 0.465)} L${P(0.1, 0.455)} L${P(-0.12, 0.47)} L${P(-0.37, 0.455)} Q${P(-0.47, 0.46)} ${P(-0.465, 0.36)} L${P(-0.45, 0.1)} L${P(-0.47, -0.15)} L${P(-0.46, -0.36)} Q${P(-0.465, -0.455)} ${P(-0.36, -0.455)} Z`;
};
// faint wedge rows (the writing that is gone) — no letters, just cuneiform-like strokes
const WEDGES = Array.from({length: 6}, (_, r) =>
  Array.from({length: 9}, (_, c) => ({x: 0.34 - c * 0.085, y: -0.3 + r * 0.12, on: rand(r * 31 + c * 7 + 2) > 0.22, tall: rand(r * 13 + c * 5 + 1) > 0.5})).filter((w) => w.on),
);
const outlineArt = (glow = 1, ghost = 0.32) => (h: number) => {
  const w = h * TAB_AR, d = tabletD(w, h);
  return (
    <g>
      <path d={d} fill={GOLD} fillOpacity={0.07 * glow} stroke={GOLD} strokeWidth={h * 0.075} opacity={0.22 * glow} strokeLinejoin="round" />
      <g opacity={ghost} stroke="#FFE08A" strokeLinecap="round" fill="none">
        {WEDGES.map((row, r) => (
          <g key={r}>
            <path d={`M${0.38 * w} ${(row[0]?.y ?? 0) * h + h * 0.055} H${-0.38 * w}`} strokeWidth={h * 0.006} opacity={0.6} />
            {row.map((k, i) => (
              <g key={i}>
                <path d={`M${k.x * w} ${k.y * h - h * 0.028} l${h * 0.022} ${h * 0.012} l${-h * 0.022} ${h * 0.012} Z`} fill="#FFE08A" stroke="none" />
                <path d={`M${k.x * w} ${k.y * h} V${k.y * h + (k.tall ? 0.04 : 0.022) * h}`} strokeWidth={h * 0.009} />
              </g>
            ))}
          </g>
        ))}
      </g>
      <path d={d} fill="none" stroke="#FFE08A" strokeWidth={h * 0.026} strokeDasharray={`${h * 0.07} ${h * 0.042}`} strokeLinejoin="round" strokeLinecap="round" />
    </g>
  );
};

// ── small code-drawn recap icons (C01's order paper + stopwatch, simplified: fully written / half an hour gone) ───────
const paperIcon = (h: number) => {
  const w = h * 0.78, g = uid('c10pap', `${Math.round(h)}`);
  return (
    <g transform="rotate(-5)">
      <defs><linearGradient id={g} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFFBEF" /><stop offset="0.6" stopColor="#F4E8CB" /><stop offset="1" stopColor="#E2CFA2" /></linearGradient></defs>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.03} fill={`url(#${g})`} stroke={OUT} strokeWidth={h * 0.03} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${w * 0.32} ${-h * 0.3 + i * h * 0.11} q${-w * 0.08} ${-h * 0.03} ${-w * 0.16} 0 t${-w * 0.16} 0 t${-w * (0.14 + 0.1 * rand(i))} 0`} fill="none" stroke="#2A2240" strokeWidth={h * 0.022} strokeLinecap="round" />
      ))}
      <path d={`M${w * 0.28} ${h * 0.33} q${-w * 0.1} ${-h * 0.1} ${-w * 0.2} 0 t${-w * 0.16} ${h * 0.02} q${w * 0.16} ${h * 0.05} ${w * 0.34} ${-h * 0.03}`} fill="none" stroke={GOLD} strokeWidth={h * 0.03} strokeLinecap="round" />
    </g>
  );
};
const watchIcon = (h: number) => {
  const r = h * 0.4, cy = h * 0.07, g = uid('c10sw', `${Math.round(h)}`);
  return (
    <g>
      <defs><radialGradient id={g} cx="0.35" cy="0.3" r="0.85"><stop offset="0" stopColor="#FFF1B8" /><stop offset="0.4" stopColor="#FFD45A" /><stop offset="1" stopColor="#A86F05" /></radialGradient></defs>
      <rect x={-h * 0.09} y={cy - r - h * 0.15} width={h * 0.18} height={h * 0.08} rx={h * 0.03} fill={`url(#${g})`} stroke={OUT} strokeWidth={h * 0.02} />
      <rect x={-h * 0.04} y={cy - r - h * 0.08} width={h * 0.08} height={h * 0.08} fill="#E9A90C" stroke={OUT} strokeWidth={h * 0.02} />
      <circle cx={0} cy={cy} r={r} fill={`url(#${g})`} stroke={OUT} strokeWidth={h * 0.03} />
      <circle cx={0} cy={cy} r={r * 0.82} fill="#F4F5FB" stroke={OUT} strokeWidth={h * 0.018} />
      <path d={`M0 ${cy} L0 ${cy - r * 0.78} A${r * 0.78} ${r * 0.78} 0 0 1 0 ${cy + r * 0.78} Z`} fill="#E23A4E" opacity={0.28} />
      <line x1={0} y1={cy} x2={0} y2={cy + r * 0.7} stroke="#E23A4E" strokeWidth={h * 0.03} strokeLinecap="round" />
      <circle cx={0} cy={cy} r={h * 0.035} fill="#E23A4E" stroke={OUT} strokeWidth={h * 0.012} />
    </g>
  );
};

// ── THE BOARD (videos/ar-biggest-heists/board.json) — the museum twist shows the tablet as its glowing EMPTY outline ──
const BOARD: StairEntry[] = [
  {id: 'heathrow', label: '26 مليون £', at: 59.1, src: EL('plain-gold-bar'), ar: 1.242, glow: '#FFC928'},
  {id: 'fortaleza', label: '70 مليون $', at: 177.3, src: EL('cash-bales'), ar: 0.92, glow: '#9FE6FF'},
  {id: 'antwerp', label: 'أكثر من 100 مليون $', at: 226.94, src: EL('giant-diamond'), ar: 1.176, glow: '#7FD8FF'},
  {id: 'louvre', label: '100 مليون $', at: 305.72, src: EL('empress-crown'), ar: 0.942, glow: '#FFC928'},
  {id: 'gardner', label: '500 مليون $', at: 361.5, src: EL('empty-gold-frame'), ar: 1.145, glow: '#FFC928'},
  {id: 'baghdad', label: 'مليار $', at: 436.48, src: EL('cash-truck'), ar: 1.339, glow: '#7CE07C'},
  {id: 'bybit', label: 'مليار ونص $', at: 499.48, src: EL('crypto-coin-blue'), ar: 0.937, glow: '#7FD8FF'},
  {id: 'museum', label: '15 ألف قطعة', at: T.stole, draw: outlineArt(1, 0.4), ar: TAB_AR, glow: '#FFC928', twist: true},
];
const BP = {entries: BOARD, summitAt: 21.14, topLabel: 'الأكبر', recapAt: T.recap};
const BASE = 836;
const STEP = (i: number) => ({x: 1660 - 250 * i, h: 110 + 62 * i + (i === 7 ? 37.2 : 0)});
const OBJ_H = 200;
// the stair camera as numbers (to place screen-space pills on the steps): translate(sx base) scale(z) translate(-cx -base)
const camOf = (t: number) => {
  const m = (stairCamT(t, BP).match(/-?\d+(\.\d+)?(e-?\d+)?/g) ?? []).map(Number);
  return {sx: m[0] ?? 960, z: m[2] ?? 1, cx: -(m[3] ?? -960)};
};
type Cam = {sx: number; sy: number; z: number; cx: number; cy: number};
const stairCam = (t: number): Cam => ({...camOf(t), sy: BASE, cy: BASE});
// the recap framing: the whole staircase, bigger than the kit's (phone), right of AZTIKA; a slow push (never still)
const recapCam = (t: number): Cam => {
  const k = stairCam(t), u = ease.inOut(clamp01((t - T.recap) / 0.9));
  const z = 0.76 * (1 + 0.003 * Math.max(0, t - T.recap));
  return {sx: lerp(k.sx, 1060, u), sy: BASE, cy: BASE, cx: lerp(k.cx, 785, u), z: lerp(k.z, z, u)};
};
const scr = (c: Cam, x: number, y: number): [number, number] => [c.sx + c.z * (x - c.cx), c.sy + c.z * (y - c.cy)];
const camTf = (c: Cam) => `translate(${c.sx} ${c.sy}) scale(${c.z}) translate(${-c.cx} ${-c.cy})`;
const clampX = (x: number, half: number) => Math.max(110 + half, Math.min(1810 - half, x));

const dimF = 'c10-dimblur';
/** world-space step light + dim overlays (drawn over the kit's podiums; the bybit step lights gold) */
const StepFx: React.FC<{t: number; lit: (i: number) => number; litAt?: (i: number) => number; dim?: (i: number) => number}> = ({t, lit, litAt, dim}) => (
  <g>
    <defs><filter id={dimF} x="-40%" y="-20%" width="180%" height="140%"><feGaussianBlur stdDeviation={20} /></filter></defs>
    {Array.from({length: 7}, (_, i) => {
      const {x, h} = STEP(i), top = BASE - h, hw = 116, r = 16;
      const L = lit(i), D = dim ? dim(i) : 0;
      const col = i === 6 ? GOLD : '#5BE3A0';
      const d = `M${x - hw} ${BASE} V${top + r} Q${x - hw} ${top} ${x - hw + r} ${top} H${x + hw - r} Q${x + hw} ${top} ${x + hw} ${top + r} V${BASE}`;
      const fl = litAt ? Math.exp(-Math.max(0, t - litAt(i)) / 0.18) * (t >= litAt(i) ? 1 : 0) : 0;
      return (
        <g key={i}>
          {L > 0 && <path d={d + ' Z'} fill={i === 6 ? GOLD : '#1BC077'} opacity={0.22 * L + 0.45 * fl} />}
          {L > 0 && <path d={d} fill="none" stroke={col} strokeWidth={22} opacity={0.3 * L} />}
          {L > 0 && <path d={d} fill="none" stroke={col} strokeWidth={8} opacity={0.95 * L} strokeLinecap="round" />}
          {D > 0 && <rect x={x - 128} y={top - OBJ_H - 140} width={256} height={h + OBJ_H + 150} rx={60} fill="#0A0620" opacity={(i === 6 ? 0.5 : 0.64) * D} filter={`url(#${dimF})`} />}
        </g>
      );
    })}
  </g>
);

/** the red strike through the bybit pill «مليار ونص $» (world coords) */
const BybitStrike: React.FC<{t: number; at: number}> = ({t, at}) => {
  const p = ease.inOut(clamp01((t - at) / 0.28));
  if (p <= 0) return null;
  const {x, h} = STEP(6), y = BASE - h - OBJ_H - 52;
  const half = textWidth('مليار ونص $', 46) / 2 + 40;
  cueSfx('swish', 'c10-strike', t >= at && t < at + 0.3, 900, {at, hit: 0.2});
  return (
    <g>
      <line x1={x + half} y1={y + 10} x2={x + half - 2 * half * p} y2={y - 8} stroke="#5A0F18" strokeWidth={22} strokeLinecap="round" opacity={0.5} />
      <line x1={x + half} y1={y + 10} x2={x + half - 2 * half * p} y2={y - 8} stroke="#E23A4E" strokeWidth={13} strokeLinecap="round" />
    </g>
  );
};

// ── S1 · 591.20 · «وهنا نرجع للسؤال اللي بدأنا فيه… شفنا ذهب انصهر…» — the whole staircase, each step lights ─────────────
type RecapItem = {i: number; at: number; text: string; icon?: 'sandwich' | 'paper' | 'watch'};
const RECAP: RecapItem[] = [
  {i: 0, at: T.gold, text: 'ذهب انصهر'},
  {i: 1, at: T.tunnel, text: 'نفق تحت الشارع'},
  {i: 2, at: T.sandwich, text: 'ساندويتش', icon: 'sandwich'},
  {i: 3, at: T.crown, text: 'تاج طايح'},
  {i: 4, at: T.frames, text: 'إطارات فاضية'},
  {i: 5, at: T.hand, text: 'مليار بخط اليد', icon: 'paper'},
  {i: 6, at: T.half, text: 'مليار ونص في نص ساعة', icon: 'watch'},
];
const litAtS1 = (i: number) => RECAP[i].at - 0.1;
const Q_WORDS = ['أكبر', 'سرقة', 'في', 'التاريخ؟'];
const wpRight = (words: string[], size: number, cx: number) => cx + (words.reduce((a, w) => a + textWidth(w, size), 0) + size * 0.2 * (words.length - 1)) / 2;

export const S1: React.FC<{t: number}> = ({t}) => {
  const c = recapCam(t);
  RECAP.forEach((r, k) => cueSfx('tick', `c10-lit-${k}`, t >= litAtS1(k) && t < litAtS1(k) + 0.15, scr(c, STEP(r.i).x, 600)[0], {at: litAtS1(k), hit: 0.04}));
  return (
    <>
      <NightSky t={t} id="c10s1" />
      <g transform={camTf(c)}>
        <GridFloor id="c10s1f" t={t} wide />
        <StairGame t={t} id="stairs" {...BP} pills={false} />
        <StepFx t={t} lit={(i) => ease.out(clamp01((t - litAtS1(i)) / 0.25))} litAt={litAtS1} />
      </g>
      {/* one spoken pill at a time, in front of its step; the icon beside it */}
      {RECAP.map((r, k) => {
        const next = RECAP[k + 1]?.at ?? 603.6;
        if (t < r.at - 0.1 || t > next + 0.1) return null;
        const {x, h} = STEP(r.i);
        const [X, Yt] = scr(c, x, BASE - h);
        const size = 54;
        const half = textWidth(r.text, size) / 2 + size * 0.7;
        const px = clampX(X, half), py = Math.min(Yt + 70, 900);
        const exit = 1 - ease.in(clamp01((t - next + 0.12) / 0.2));
        const ix = px - half - 85;
        return (
          <g key={k} opacity={exit} transform={`translate(${px} ${py}) scale(${0.85 + 0.15 * exit}) translate(${-px} ${-py})`}>
            {r.icon === 'sandwich' && <HeroObject t={t} at={r.at} src={EL('bitten-sandwich')} ar={1.461} x={ix - 30} y={py} h={120} glow={GOLD} float={false} sparkles={2} id="c10-sand" />}
            {r.icon === 'paper' && <HeroObject t={t} at={r.at} draw={paperIcon} ar={0.78} x={ix} y={py} h={150} glow={GOLD} float={false} sparkles={2} id="c10-paper" />}
            {r.icon === 'watch' && <HeroObject t={t} at={r.at + 0.95} draw={watchIcon} ar={0.84} x={ix} y={py} h={150} glow={GOLD} float={false} sparkles={2} id="c10-watch" />}
            <NPill text={r.text} x={px} y={py} size={size} kind={r.i === 6 ? 'gold' : 'white'} id={`c10-rc${k}`} p={(t - r.at + 0.05) / 0.3} />
          </g>
        );
      })}
      <WordPop t={t} id="c10-q" y={948} size={92} right={wpRight(Q_WORDS, 92, 1180)}
        words={[{w: 'أكبر', at: T.q, tone: 'gold'}, {w: 'سرقة', at: T.q + 0.16}, {w: 'في', at: T.q2 - 0.1}, {w: 'التاريخ؟', at: T.q2 + 0.05}]} />
    </>
  );
};

// ── S2 · 603.22 · «بس لاحظ شيء…» — four things that come back, tile by tile, green ✔ ─────────────────────────────────
const TILE = {w: 800, h: 400};
const TILES = [
  {x: 1410, y: 300, alive: T.gold2, check: T.sabbuh, text: 'ينعاد صبّه'},
  {x: 510, y: 300, alive: T.money, check: T.print + 0.15, text: 'تنطبع من جديد'},
  {x: 1410, y: 735, alive: T.crypto, check: T.trace + 0.15, text: 'يتتبعونه'},
  {x: 510, y: 735, alive: T.even, check: T.found, text: 'لقوا أغلبها'},
];
const Tile: React.FC<{t: number; i: number; children?: React.ReactNode}> = ({t, i, children}) => {
  const tl = TILES[i], g = uid('c10tile', `${i}`);
  const pop = popRef((t - (T.notice + i * 0.1)) / 0.3);
  const a = ease.out(clamp01((t - tl.alive + 0.1) / 0.35));
  const ok = ease.out(clamp01((t - tl.check) / 0.3));
  const out = moveTo(t, T.s3 - 0.15 + i * 0.05, 0, -1500, 0, ease.in);
  if (t < T.notice + i * 0.1) return null;
  const stroke = mixH(mixH('#3A2E78', VIOLET, a), GREEN, ok);
  const {w, h} = TILE;
  return (
    <g transform={`translate(${tl.x + out} ${tl.y}) scale(${pop.s})`} opacity={pop.o}>
      <defs>
        <linearGradient id={`${g}-bg`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mixH('#140C36', '#24165A', a)} /><stop offset="1" stopColor={mixH('#0B0722', '#140C3A', a)} /></linearGradient>
        <radialGradient id={`${g}-l`} cx="0.5" cy="0.62" r="0.6"><stop offset="0" stopColor={mixH(VIOLET, GREEN, ok)} stopOpacity={0.35 * a} /><stop offset="1" stopColor={VIOLET} stopOpacity={0} /></radialGradient>
        <clipPath id={`${g}-c`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={38} /></clipPath>
      </defs>
      <rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} rx={38} fill="#000" opacity={0.4} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={38} fill={`url(#${g}-bg)`} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={38} fill={`url(#${g}-l)`} />
      <g clipPath={`url(#${g}-c)`}>{children}</g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={38} fill="none" stroke={stroke} strokeWidth={22} opacity={0.18 + 0.2 * a} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={38} fill="none" stroke={stroke} strokeWidth={6} />
      <path d={`M${-w / 2 + 40} ${-h / 2 + 12} H${w / 2 - 40}`} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.18} />
      <MarkPill t={t} at={tl.check} text={tl.text} x={-28} y={140} mark="check" size={50} id={`c10-ok${i}`} />
    </g>
  );
};
// tile 1 · the gold puddle in a crucible re-forms into a bar
const GoldTile: React.FC<{t: number}> = ({t}) => {
  const p = {s: 1, o: 1};
  const form = ease.inOut(clamp01((t - T.recast) / 0.5));
  cueSfx('fire', 'c10-crucible', t >= T.gold2 && t < T.gold2 + 0.2, 1410, {at: T.gold2, hit: 0.1, gain: 0.6});
  return (
    <g transform={`scale(${p.s})`} opacity={p.o}>
      <HeroObject t={t} at={T.recast} src={EL('plain-gold-bar')} ar={1.242} x={0} y={-92} h={140} enter="rise" glow={GOLD} sparkles={4} id="c10-bar" />
      <ellipse cx={0} cy={-2} rx={118} ry={26} fill="#2A2638" stroke={OUT} strokeWidth={6} />
      <ellipse cx={0} cy={-2} rx={100 * (1 - 0.55 * form)} ry={17 * (1 - 0.5 * form)} fill="#FFB020" />
      <ellipse cx={0} cy={-2} rx={130} ry={40} fill={GOLD} opacity={0.25 * (1 - form * 0.6)} />
      <path d="M-118 -2 Q-108 92 0 98 Q108 92 118 -2 Q100 22 0 24 Q-100 22 -118 -2 Z" fill="#4A4560" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-92 30 Q-80 70 -30 82" fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.25} />
      {[0, 1, 2].map((k) => {
        const e = (t - T.notice - k * 0.4) % 1.2;
        return e > 0 ? <circle key={k} cx={-40 + k * 40} cy={-20 - e * 90} r={6 * (1 - e / 1.2)} fill="#FFE08A" opacity={0.7 * (1 - e / 1.2)} /> : null;
      })}
    </g>
  );
};
// tile 2 · a small press stamps out fresh bills
const slam = (t: number, at: number) => (t < at - 0.12 ? 0 : t < at ? ease.in((t - at + 0.12) / 0.12) : 1 - ease.out(clamp01((t - at) / 0.22)));
const PressTile: React.FC<{t: number}> = ({t}) => {
  const p = {s: 1, o: 1};
  const hit2 = T.print + 0.32;
  const down = Math.max(slam(t, T.print), slam(t, hit2));
  const plY = -118 + 86 * down;
  cueSfx('thump', 'c10-press1', t >= T.print - 0.02 && t < T.print + 0.2, 510, {at: T.print - 0.02, hit: 0.02});
  cueSfx('thump', 'c10-press2', t >= hit2 - 0.02 && t < hit2 + 0.2, 510, {at: hit2 - 0.02, hit: 0.02, gain: 0.8});
  const stack = t >= T.print ? popRef((t - T.print) / 0.3) : {s: 0, o: 0};
  const bump = t >= hit2 ? 1 + 0.12 * Math.exp(-(t - hit2) / 0.12) : 1;
  return (
    <g transform={`scale(${p.s})`} opacity={p.o}>
      {/* fresh bills fly out to both sides on the 2nd press */}
      {[0, 1, 2, 3].map((k) => {
        if (t < hit2) return null;
        const side = k % 2 ? 1 : -1;
        const [bx, by] = move(t, hit2 + k * 0.06, [0, 20], [side * (230 + (k >> 1) * 70), -30 + (k >> 1) * 70], 0);
        return <Bill2 key={k} x={bx} y={by} w={130} rot={side * (12 + k * 6)} />;
      })}
      <rect x={-150} y={-160} width={22} height={240} rx={6} fill="#3B3656" stroke={OUT} strokeWidth={6} />
      <rect x={128} y={-160} width={22} height={240} rx={6} fill="#3B3656" stroke={OUT} strokeWidth={6} />
      <rect x={-170} y={-178} width={340} height={40} rx={10} fill="#4E4870" stroke={OUT} strokeWidth={6} />
      <rect x={-14} y={-140} width={28} height={plY + 140} fill="#8A8DA6" stroke={OUT} strokeWidth={5} />
      <rect x={-110} y={plY} width={220} height={34} rx={8} fill="#6C6890" stroke={OUT} strokeWidth={6} />
      <rect x={-104} y={plY + 4} width={208} height={7} rx={3.5} fill="#FFFFFF" opacity={0.25} />
      {stack.o > 0 && (
        <g transform={`translate(0 18) scale(${stack.s * bump})`} opacity={stack.o}>
          <HeroObject t={t} at={T.print} src={EL('dollar-stack')} ar={1.113} x={0} y={0} h={110} glow="#7CE07C" float={false} sparkles={3} id="c10-stack" />
        </g>
      )}
      <rect x={-170} y={76} width={340} height={26} rx={8} fill="#2A2640" stroke={OUT} strokeWidth={6} />
    </g>
  );
};
const Bill2: React.FC<{x: number; y: number; w: number; rot: number}> = ({x, y, w, rot}) => {
  const h = w * 0.48;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.06} fill="#2FA25B" stroke={OUT} strokeWidth={5} />
      <rect x={-w / 2 + w * 0.08} y={-h / 2 + h * 0.15} width={w * 0.84} height={h * 0.7} rx={w * 0.04} fill="#45C474" stroke="#BFF3D2" strokeWidth={2.5} />
      <circle r={h * 0.26} fill="#E9FFF1" stroke="#0F4F2A" strokeWidth={2.5} />
    </g>
  );
};
// tile 3 · a glowing block-chain; a cyan trace runs along it and catches the blue coin
const CHAIN = [270, 90, -90];
const ChainTile: React.FC<{t: number}> = ({t}) => {
  const tr = ease.inOut(clamp01((t - T.trace) / 0.65));
  const caught = clamp01((t - T.trace - 0.65) / 0.3);
  const headX = lerp(330, -200, tr);
  cueSfx('ping', 'c10-caught', t >= T.trace + 0.62 && t < T.trace + 0.8, 1300, {at: T.trace + 0.62, hit: 0.05});
  return (
    <g>
      {/* links */}
      {[180, 0, -180].map((x, k) => (
        <g key={k} opacity={1}>
          <rect x={x - 34} y={-58} width={50} height={30} rx={15} fill="none" stroke="#8FB8D8" strokeWidth={7} />
          <rect x={x - 16} y={-58} width={50} height={30} rx={15} fill="none" stroke="#B9D7EE" strokeWidth={7} />
        </g>
      ))}
      {CHAIN.map((x, k) => {
        const q = {s: 1 + 0.08 * Math.exp(-Math.max(0, t - T.crypto - k * 0.1) / 0.15) * (t >= T.crypto + k * 0.1 ? 1 : 0), o: 1};
        const lit = tr > 0 ? clamp01((x + 60 - headX) / 80) : 0;
        return (
          <g key={k} transform={`translate(${x} -43) scale(${q.s})`} opacity={q.o}>
            <rect x={-62} y={-62} width={124} height={124} rx={22} fill={mixH('#10233A', '#14425C', lit)} stroke={mixH('#3C7FA8', CYAN, lit)} strokeWidth={7} />
            {[-26, 0, 26].map((y) => <rect key={y} x={-38} y={y - 6} width={76} height={12} rx={6} fill={mixH('#2B5677', '#BFF3FF', lit)} opacity={0.85} />)}
            <rect x={-50} y={-54} width={60} height={8} rx={4} fill="#FFFFFF" opacity={0.2} />
          </g>
        );
      })}
      <HeroObject t={t} at={T.notice + 0.25} src={EL('crypto-coin-blue')} ar={0.937} x={-275} y={-43} h={150} glow="#7FD8FF" float={false} sparkles={3} id="c10-coin" />
      {tr > 0 && (
        <g>
          <path d={`M330 -43 H${headX}`} stroke={CYAN} strokeWidth={22} opacity={0.3} strokeLinecap="round" />
          <path d={`M330 -43 H${headX}`} stroke="#DFFBFF" strokeWidth={7} strokeLinecap="round" />
          {tr < 1 && <circle cx={headX} cy={-43} r={16} fill="#FFFFFF" stroke={CYAN} strokeWidth={6} />}
        </g>
      )}
      {caught > 0 && <circle cx={-275} cy={-43} r={88 + 10 * Math.sin(t * 4)} fill="none" stroke={CYAN} strokeWidth={8} opacity={caught} strokeDasharray="22 12" />}
    </g>
  );
};
// tile 4 · Qusay's dollars come back: crates slide back into the truck
const CrateTile: React.FC<{t: number}> = ({t}) => {
  const q = {s: 1, o: 1};
  return (
    <g transform={`scale(${q.s})`} opacity={q.o}>
      <ellipse cx={-190} cy={92} rx={150} ry={16} fill="#000" opacity={0.35} />
      <HeroObject t={t} at={T.notice + 0.3} src={EL('cash-truck')} ar={1.339} x={-190} y={8} h={170} glow="#7CE07C" float={false} sparkles={2} id="c10-truck" />
      {[0, 1].map((k) => {
        const at = T.dollars + k * 0.3;
        const [cx, cy] = move(t, at, [70 + k * 75, 40], [-150, 10], 0);
        const into = clamp01((t - at - 0.5) / 0.25);
        if (into >= 1) return null;
        return <HeroObject key={k} t={t} at={T.notice + 0.35 + k * 0.05} src={EL('cash-bales')} ar={0.92} x={cx} y={cy} h={95} glow="#7CE07C" float={false} sparkles={0} shine={false} id={`c10-cr${k}`} out={at + 0.5} />;
      })}
      <StoryPerson t={t} x={290} y={112} s={0.62} role="officer" hat="beret" hatColor="#2E4A26" body="#3E5A2E" rim={GOLD} pose={t >= T.found ? 'point' : 'idle'} flip id="c10-qusay" />
      <NPill text="قصي" x={290} y={-150} size={50} kind="gold" id="c10-qn" p={(t - T.qusay + 0.05) / 0.3} />
    </g>
  );
};
export const S2: React.FC<{t: number}> = ({t}) => {
  cueSfx('pop', 'c10-tiles', t >= T.notice && t < T.notice + 0.2, 960, {at: T.notice, hit: 0.125});
  return (
    <>
      <NightSky t={t} id="c10s2" />
      <GridFloor id="c10s2f" t={t} />
      <Tile t={t} i={0}><GoldTile t={t} /></Tile>
      <Tile t={t} i={1}><PressTile t={t} /></Tile>
      <Tile t={t} i={2}><ChainTile t={t} /></Tile>
      <Tile t={t} i={3}><CrateTile t={t} /></Tile>
    </>
  );
};

// ── S3 ★ · 611.56 · «لكن قطعة صنعها واحد من أوائل البشر… ما لها نسخة احتياطية. إذا راحت، راحت.» ─────────────────────
const PL = {x: 960, top: 612, floor: 800, w: 380};
const TAB = {x: 960, h: 340, y: 612 - 10 - 170};
const CP = {x: 1460, top: 660, w: 300};
const SLAB_H = 270;
const DUST = Array.from({length: 80}, (_, i) => ({
  x0: (rand(i * 3 + 1) - 0.5) * TAB.h * 0.9, y0: (rand(i * 5 + 2) - 0.5) * TAB.h * 0.9,
  vy: 90 + rand(i * 7 + 3) * 220, vx: (rand(i * 11 + 4) - 0.5) * 120, r: 3 + rand(i * 13 + 5) * 7, d: 1.4 + rand(i * 17 + 6) * 1.3, gold: rand(i * 19 + 7) > 0.25,
}));
const CHUNKS = Array.from({length: 14}, (_, i) => ({
  x0: (rand(i * 23 + 1) - 0.5) * TAB.h * 0.85, y0: (rand(i * 29 + 2) - 0.2) * TAB.h * 0.6, vx: (rand(i * 31 + 3) - 0.5) * 260,
  s: 14 + rand(i * 37 + 4) * 26, spin: (rand(i * 41 + 5) - 0.5) * 500,
}));
const Plinth: React.FC<{x: number; top: number; floor: number; w: number; id: string; warm?: number}> = ({x, top, floor, w, id, warm = 1}) => {
  const g = uid('c10pl', id);
  return (
    <g>
      <defs>
        <linearGradient id={`${g}-f`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={mixH('#4C4866', '#7A6A62', warm * 0.6)} /><stop offset="0.55" stopColor="#3A3652" /><stop offset="1" stopColor="#24213A" /></linearGradient>
      </defs>
      <ellipse cx={x} cy={floor + 6} rx={w * 0.7} ry={22} fill="#000" opacity={0.5} />
      <rect x={x - w * 0.56} y={floor - 34} width={w * 1.12} height={40} rx={8} fill="#2E2B44" stroke={OUT} strokeWidth={6} />
      <rect x={x - w / 2 + 14} y={top + 30} width={w - 28} height={floor - top - 64} fill={`url(#${g}-f)`} stroke={OUT} strokeWidth={6} />
      <rect x={x - w / 2 + 34} y={top + 50} width={14} height={floor - top - 104} rx={7} fill="#FFFFFF" opacity={0.12} />
      <rect x={x - w * 0.56} y={top} width={w * 1.12} height={38} rx={8} fill={mixH('#5A5676', '#C9A27A', warm * 0.55)} stroke={OUT} strokeWidth={6} />
      <rect x={x - w * 0.5} y={top + 6} width={w * 0.9} height={7} rx={3.5} fill="#FFFFFF" opacity={0.3 * warm} />
    </g>
  );
};
export const S3: React.FC<{t: number}> = ({t}) => {
  // slow push 1.0 → 1.15 on the plinth
  const z = 1 + 0.15 * ease.inOut(clamp01((t - T.s3) / 7.6));
  const ghost = clamp01((t - T.made) / 0.4) * (1 - clamp01((t - 615.2) / 0.4));
  const scan = t >= T.ma && t < T.print2 + 0.15;
  const scanX = moveTo(t, T.ma, TAB.x + 200, TAB.x - 200, 0.42);
  const cp = ease.out(clamp01((t - T.print2) / 0.4));
  const cpOut = clamp01((t - T.gone1 + 0.3) / 0.35);
  const crumble = t >= T.gone1;
  const e = t - T.gone1;
  const outlineO = ease.out(clamp01((t - T.gone1 - 0.15) / 0.45));
  const tail = clamp01((t - T.gone2 + 0.2) / 0.4); // the near-silence: the pills leave, only the outline breathes
  cueSfx('swish', 'c10-scan', t >= T.ma && t < T.ma + 0.2, TAB.x, {at: T.ma, hit: 0.2});
  cueSfx('pop', 'c10-copy', t >= T.print2 && t < T.print2 + 0.2, CP.x, {at: T.print2, hit: 0.2});
  cueSfx('sparkle', 'c10-dust', t >= T.gone1 && t < T.gone1 + 0.3, TAB.x, {at: T.gone1, hit: 0.1});
  const slabD = tabletD(SLAB_H * TAB_AR, SLAB_H);
  return (
    <>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#05030D" />
      <g transform={`translate(${TAB.x} 620) scale(${z}) translate(${-TAB.x} -620)`}>
        <rect x={-200} y={PL.floor} width={2320} height={400} fill="#0B0818" />
        <ellipse cx={PL.x} cy={PL.floor + 10} rx={720} ry={60} fill="#FFD9A0" opacity={0.07} />
        <Spotlight x={PL.x} y={PL.floor} top={-60} w={720} color="#FFD9A0" id="c10s3spot" />
        {/* dust motes in the beam */}
        {Array.from({length: 18}, (_, i) => {
          const yy = 820 - (((t * (14 + rand(i) * 18) + rand(i + 9) * 900) % 900));
          const half = 80 + (820 - yy) * -0.2 + (yy / 820) * 280;
          const xx = PL.x + (rand(i * 3 + 7) - 0.5) * 2 * half * 0.8 + Math.sin(t * 0.7 + i) * 12;
          return <circle key={i} cx={xx} cy={yy} r={2 + rand(i * 5) * 3} fill="#FFE9C4" opacity={0.25 + 0.2 * Math.sin(t * 1.3 + i)} />;
        })}
        {/* the scribe who made it — a translucent ghost behind the plinth, pressing the stylus */}
        {ghost > 0 && (
          <g opacity={0.38 * ghost}>
            <StoryPerson t={t} x={705} y={PL.floor} s={1.45} role="man" outfit="robe" hat="headband" body="#8A6A4A" beard="#2A1E14" rim={GOLD} pose="hold" prop="pen" id="c10-scribe" />
          </g>
        )}
        <Plinth x={PL.x} top={PL.top} floor={PL.floor} w={PL.w} id="main" />
        {/* the copy plinth: a grey BLANK slab prints beside it, red ✖ */}
        {cp > 0 && cpOut < 1 && (
          <g opacity={1 - cpOut} transform={`translate(0 ${80 * ease.in(cpOut)})`}>
            <g transform={`translate(0 ${(1 - cp) * 220})`}>
              <Plinth x={CP.x} top={CP.top} floor={PL.floor} w={CP.w} id="copy" warm={0.2} />
            </g>
            {t >= T.print2 + 0.2 && (() => {
              const q = popRef((t - T.print2 - 0.2) / 0.3);
              return (
                <g transform={`translate(${CP.x} ${CP.top - 8 - SLAB_H / 2}) scale(${q.s})`} opacity={q.o}>
                  <path d={slabD} fill="#8A8DA6" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
                  <path d={slabD} fill="#FFFFFF" opacity={0.12} transform="translate(-10 -12) scale(0.86)" />
                </g>
              );
            })()}
            {t >= T.print2 + 0.4 && (() => {
              const m = pressIn((t - T.print2 - 0.4) / 0.165);
              return <g transform={`translate(${CP.x} ${CP.top - 8 - SLAB_H / 2}) scale(${m.s})`} opacity={m.o}><Mark kind="cross" x={0} y={0} r={62} /></g>;
            })()}
          </g>
        )}
        {/* the tablet itself — crumbles on «راحت» */}
        <HeroObject t={t} at={T.piece - 0.1} src={EL('cuneiform-tablet')} ar={TAB_AR} x={TAB.x} y={TAB.y} h={TAB.h} glow={GOLD} float={false} sparkles={5} id="c10-tablet" out={T.gone1 + 0.05} />
        {t >= T.made + 0.3 && t < 615.4 && (() => {
          const tw = Math.max(0, Math.sin((t - T.made) * 5));
          return <Sparkle x={TAB.x - 60} y={TAB.y - 40} r={30 * tw} o={tw} color="#FFE58A" />;
        })()}
        {/* the copy scanner beam */}
        {scan && (
          <g>
            <rect x={scanX - 40} y={TAB.y - TAB.h / 2 - 30} width={80} height={TAB.h + 60} fill={CYAN} opacity={0.18} />
            <rect x={scanX - 6} y={TAB.y - TAB.h / 2 - 30} width={12} height={TAB.h + 60} rx={6} fill="#DFFBFF" />
            <rect x={scanX - 70} y={TAB.y - TAB.h / 2 - 52} width={140} height={26} rx={10} fill="#1B3A52" stroke={CYAN} strokeWidth={5} />
          </g>
        )}
        {/* the crumble: clay chunks fall, gold dust drifts up out of the light */}
        {crumble && e < 1.2 && CHUNKS.map((k, i) => {
          const y = TAB.y + k.y0 + 0.5 * 1500 * e * e;
          if (y > PL.top + 30) return null;
          return <rect key={i} x={-k.s / 2} y={-k.s / 2} width={k.s} height={k.s * 0.8} rx={4} fill={i % 3 ? '#B9824E' : '#8E5E34'} stroke={OUT} strokeWidth={3}
            transform={`translate(${TAB.x + k.x0 + k.vx * e} ${y}) rotate(${k.spin * e})`} opacity={1 - clamp01((e - 0.5) / 0.4)} />;
        })}
        {crumble && <ellipse cx={TAB.x} cy={TAB.y} rx={TAB.h * 0.6} ry={TAB.h * 0.6} fill={GOLD} opacity={0.4 * Math.exp(-e / 0.25)} />}
        {crumble && DUST.map((d, i) => {
          if (e > d.d) return null;
          const u = e / d.d;
          return <circle key={i} cx={TAB.x + d.x0 + d.vx * e + Math.sin(e * 2.2 + i) * 14} cy={TAB.y + d.y0 - d.vy * e - 60 * e * e} r={d.r * (1 - u * 0.5)} fill={d.gold ? '#FFD45A' : '#FFF1C4'} opacity={(1 - u) * 0.95} />;
        })}
        {/* PAYOFF — its glowing gold OUTLINE stays on the plinth */}
        {outlineO > 0 && (
          <g transform={`translate(${TAB.x} ${TAB.y})`} opacity={outlineO * (0.88 + 0.12 * Math.sin((t - T.gone1) * 2.4))}>
            <OutlineGlow h={TAB.h} />
          </g>
        )}
        {/* its CaseFile meter: thousands of pieces still gone — cracks on «نسخة احتياطية» */}
        <g opacity={1 - 0.6 * tail}>
          <LootMeter t={t} x={PL.x} y={890} w={620} s={0.72} id="c10-meter" stolen={{label: 'آلاف القطع', at: T.piece + 0.35, kind: 'red'}} gone={{at: T.piece + 0.5, tone: 'red', mark: '؟'}} broken={{at: T.backup}} />
        </g>
      </g>
      {/* screen-space pills (top band, clear of the tablet) */}
      {t < 615.6 && (
        <g opacity={1 - clamp01((t - 615.2) / 0.3)}>
          <NPill text="من أوائل البشر اللي تعلموا يكتبون" x={960} y={118} size={50} kind="white" id="c10-first" p={(t - T.first + 0.05) / 0.3} />
        </g>
      )}
      <g opacity={1 - tail}>
        <MarkPill t={t} at={T.backup} text="ما لها نسخة احتياطية" x={930} y={118} mark="cross" size={54} id="c10-nobackup" />
      </g>
    </>
  );
};
const OutlineGlow: React.FC<{h: number}> = ({h}) => {
  const g = uid('c10og', `${h}`);
  return (
    <g>
      <defs>
        <filter id={g} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation={h * 0.035} result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g filter={`url(#${g})`}>{outlineArt(1.3, 0.38)(h)}</g>
    </g>
  );
};

// ── S4 · 619.68 · «فيمكن أكبر سرقة في التاريخ مو اللي أخذت أكثر فلوس» — the money steps go dark, the record struck ────
const dimAt = (i: number) => T.bigger + (6 - i) * 0.2;
const dimOf = (t: number) => (i: number) => ease.out(clamp01((t - dimAt(i)) / 0.3));
export const S4: React.FC<{t: number}> = ({t}) => {
  const c = recapCam(t);
  [6, 4, 2].forEach((i) => cueSfx('popdown', `c10-dim${i}`, t >= dimAt(i) && t < dimAt(i) + 0.2, scr(c, STEP(i).x, 600)[0], {at: dimAt(i), hit: 0.05}));
  return (
    <>
      <NightSky t={t} id="c10s4" />
      <g transform={camTf(c)}>
        <GridFloor id="c10s4f" t={t} wide />
        <StairGame t={t} id="stairs" {...BP} pills={false} />
        <StepFx t={t} lit={(i) => 1 - dimOf(t)(i)} dim={dimOf(t)} />
        <NPill text="مليار ونص $" x={STEP(6).x} y={BASE - STEP(6).h - OBJ_H - 52} size={46} kind="gold" id="c10-bybit-p" />
        <BybitStrike t={t} at={T.mo} />
      </g>
      <MarkPill t={t} at={T.money2} text="مو اللي أخذت أكثر فلوس" x={1230} y={170} mark="cross" size={54} id="c10-notmoney" />
    </>
  );
};

// ── S5 ★ · 623.48 · «يمكن أكبر سرقة… هي اللي سرقت ذاكرة البشر» — the summit «؟» shatters, the empty outline takes it ────
// Director fix: after the twist the board falls back (blur + 25 %), the camera pushes in on the BIG empty outline, the
// thesis stands alone in the lower third (line A leaves before line B lands). The summit is drawn here (not by the kit)
// so the twist is fully framed: own gold podium, own «؟», own flash (full frame) and boom.
const SUMMIT = {x: STEP(7).x, top: BASE - STEP(7).h, h: STEP(7).h};
const QY = SUMMIT.top - 90; // the kit's «؟» centre (continuity with S4)
const HERO_H = 300; // the outline on the summit (world px)
const HERO_Y = SUMMIT.top - HERO_H / 2 - 14;
const BP5 = {entries: BOARD.filter((e) => !e.twist), recapAt: T.recap};
const SHARDS = Array.from({length: 18}, (_, i) => {
  const a = (i / 18) * Math.PI * 2 + rand(i * 3 + 1) * 0.4;
  const v = 380 + rand(i * 5 + 2) * 520;
  return {vx: Math.cos(a) * v, vy: Math.sin(a) * v - 220, s: 16 + rand(i * 7 + 3) * 30, spin: (rand(i * 11 + 4) - 0.5) * 720, gold: rand(i * 13) > 0.3};
});
const CRACKS = [[-1, -0.9], [0.9, -1.1], [1.2, 0.3], [0.3, 1.2], [-1.1, 0.8], [-0.2, -1.3]];
const s5Cam = (t: number): Cam => {
  const a = recapCam(T.s5);
  const u = ease.inOut(clamp01((t - T.s5) / 1.4)); // tilt up to the «؟» during the near-silence
  const v = ease.inOut(clamp01((t - T.stole - 0.05) / 0.85)); // push in on the outline
  const b = ease.inOut(clamp01((t - T.thisV) / 1.1)); // a breath back on «هذا كان مقطع اليوم»
  const p1 = {sx: 960, sy: 430, cx: SUMMIT.x, cy: QY, z: 1.15};
  const p2 = {sx: 960, sy: 478, cx: SUMMIT.x, cy: HERO_Y, z: 1.42 * (1 - 0.03 * b)};
  const L = (k: 'sx' | 'sy' | 'cx' | 'cy' | 'z') => lerp(lerp(a[k], p1[k], u), p2[k], v);
  return {sx: L('sx'), sy: L('sy'), cx: L('cx'), cy: L('cy'), z: L('z') * (1 + 0.003 * Math.max(0, t - T.s5))};
};
const LA = ['يمكن', 'أكبر', 'سرقة…'];
const LB = ['هي', 'اللي', 'سرقت', 'ذاكرة', 'البشر'];
const A_OUT = T.hiya - 0.18;
export const S5: React.FC<{t: number}> = ({t}) => {
  const c = s5Cam(t);
  const cr = ease.out(clamp01((t - T.hiya) / (T.stole - T.hiya)));
  const e = t - T.stole;
  const back = ease.inOut(clamp01((e - 0.1) / 0.6)); // the board falls back
  const [hx] = scr(c, SUMMIT.x, HERO_Y);
  cueSfx('glass', 'c10-shatter', t >= T.stole && t < T.stole + 0.2, hx, {at: T.stole, hit: 0.03});
  cueSfx('boom', 'c10-summit-boom', t >= T.stole && t < T.stole + 0.3, hx, {at: T.stole, hit: 0.13, gain: 1.6});
  const qy = QY + Math.sin(t * 2) * 6;
  const label = popRef((t - T.stole - 0.6) / 0.3);
  return (
    <>
      <NightSky t={t} id="c10s5" />
      <g transform={camTf(c)}>
        {/* the board: dims + softens behind the new summit */}
        <g opacity={1 - 0.75 * back} filter={back > 0.02 ? 'url(#c10-s5blur)' : undefined}>
          <defs><filter id="c10-s5blur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={7 * back} /></filter></defs>
          <GridFloor id="c10s5f" t={t} wide />
          <StairGame t={t} id="stairs" {...BP5} pills={false} />
          <StepFx t={t} lit={() => 0} dim={() => 1} />
          <NPill text="مليار ونص $" x={STEP(6).x} y={BASE - STEP(6).h - OBJ_H - 52} size={46} kind="gold" id="c10-bybit-p" />
        <BybitStrike t={t} at={T.mo} />
        </g>
        <Podium x={SUMMIT.x} base={BASE} w={232} h={SUMMIT.h} id="c10-summit" color="gold" />
        {/* the «؟» that waited the whole video — cracks on «هي», shatters on «سرقت» */}
        {e < 0 && (
          <g transform={`translate(${SUMMIT.x} ${qy})`}>
            <GlowText text="؟" x={0} y={0} size={150} tone="gold" id="c10-q5" />
            {cr > 0 && <circle r={40 + 50 * cr} fill={GOLD} opacity={0.18 * cr} />}
            {cr > 0 && CRACKS.map(([dx, dy], i) => {
              const L = 80 * cr * (0.7 + 0.3 * rand(i));
              return <path key={i} d={`M0 0 L${dx * L * 0.5 + (i % 2 ? 8 : -8)} ${dy * L * 0.5} L${dx * L} ${dy * L}`} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={0.95} />;
            })}
          </g>
        )}
        {e >= 0 && e < 1.1 && SHARDS.map((s, i) => {
          const x = SUMMIT.x + s.vx * e, y = qy + s.vy * e + 0.5 * 1300 * e * e;
          return <path key={i} d={`M0 ${-s.s / 2} L${s.s * 0.45} ${s.s / 2} L${-s.s * 0.4} ${s.s * 0.3} Z`} fill={s.gold ? '#FFD45A' : '#FFF1B8'} stroke={OUT} strokeWidth={3}
            transform={`translate(${x} ${y}) rotate(${s.spin * e})`} opacity={1 - clamp01((e - 0.6) / 0.5)} />;
        })}
        {/* PAYOFF — the tablet's glowing EMPTY outline takes the summit */}
        <HeroObject t={t} at={T.stole + 0.05} draw={outlineArt(1.2, 0.45)} ar={TAB_AR} x={SUMMIT.x} y={HERO_Y} h={HERO_H} glow={GOLD} sparkles={7} float={false} id="c10-summit-o" />
        {e >= 0 && <RevealRing t={t} at={T.stole + 0.05} x={SUMMIT.x} y={HERO_Y} r={360} boom={false} tail />}
      </g>
      {/* «الأكبر» + «15 ألف قطعة» above the outline (screen space, steady) */}
      {label.o > 0 && (
        <g transform={`translate(960 120) scale(${label.s})`} opacity={label.o}>
          <GlowText text="الأكبر" x={0} y={0} size={112} tone="gold" id="c10-top" />
        </g>
      )}
      <NPill text="15 ألف قطعة" x={960} y={214} size={50} kind="white" id="c10-15k" p={(t - T.stole - 0.35) / 0.3} />
      <Flash t={t} at={T.stole + 0.1} strength={0.45} />
      {/* the thesis alone, lower third: line A, then line B in its place */}
      <WordPop t={t} id="c10-thA" y={850} size={130} right={wpRight(LA, 130, 960)} out={A_OUT}
        words={[{w: 'يمكن', at: T.s5 + 0.02}, {w: 'أكبر', at: T.big}, {w: 'سرقة…', at: T.theft}]} />
      <WordPop t={t} id="c10-thB" y={758} size={120} right={wpRight(LB.slice(0, 3), 120, 960)}
        words={[{w: 'هي', at: T.hiya}, {w: 'اللي', at: T.stole - 0.05}, {w: 'سرقت', at: T.stole + 0.12}]} />
      <WordPop t={t} id="c10-thC" y={902} size={124} right={wpRight(LB.slice(3), 124, 960)}
        words={[{w: 'ذاكرة', at: T.memory, tone: 'gold'}, {w: 'البشر', at: T.humans}]} />
    </>
  );
};

// ── S6 · 628.32 · the CTA (template CtaShot kept as is) + the comments / sources lines get their own beats ──────────
// «وقول لي في التعليقات: أي سرقة فيهم صدمتك أكثر؟» → a comment bubble over the podiums, three teaser icons on «صدمتك»;
// «وكل المصادر بحطها في الوصف» → a small pill with a down arrow (the description is under the video).
const C6 = {comments: 631.46, ask: 632.1, shocked: 633.18, desc: 635.64, bye: 637.34, fi: 638.62, aman: 638.93, allah: 639.26};
const TEASE = [
  {src: EL('bitten-sandwich'), ar: 1.461},
  {src: EL('empty-gold-frame'), ar: 1.145},
  {src: EL('cuneiform-tablet'), ar: TAB_AR},
];
export const S6: React.FC<{t: number}> = ({t}) => {
  const B = {x: 1130, y: 190, w: 1160, h: 176};
  const q0 = popRef((t - C6.comments) / 0.3);
  const gone = ease.in(clamp01((t - C6.bye) / 0.25)); // «نشوفكم» — the bubble shrinks back, the goodbye takes its place
  const q = {s: q0.s * (1 - 0.6 * gone), o: q0.o * (1 - gone)};
  cueSfx('popdown', 'c10-bubble-out', t >= C6.bye && t < C6.bye + 0.2, B.x, {at: C6.bye, hit: 0.1});
  cueSfx('sparkle', 'c10-bye', t >= C6.aman && t < C6.aman + 0.3, 960, {at: C6.aman, hit: 0.1});
  cueSfx('pop', 'c10-bubble', t >= C6.comments && t < C6.comments + 0.2, B.x, {at: C6.comments, hit: 0.125});
  TEASE.forEach((_, i) => cueSfx('tick', `c10-tease${i}`, t >= C6.shocked + i * 0.12 && t < C6.shocked + i * 0.12 + 0.15, B.x, {at: C6.shocked + i * 0.12, hit: 0.04}));
  return (
    <>
      <CtaShot t={t} a={T.s6} b={640.03} at={628.5} like={629.74} sub={630.06} bell={630.5} />
      {q.o > 0 && (
        <g transform={`translate(${B.x} ${B.y}) scale(${q.s}) translate(${-B.x} ${-B.y})`} opacity={q.o}>
          <path d={`M${B.x - B.w / 2 + 50} ${B.y - B.h / 2} H${B.x + B.w / 2 - 50} Q${B.x + B.w / 2} ${B.y - B.h / 2} ${B.x + B.w / 2} ${B.y - B.h / 2 + 50} V${B.y + B.h / 2 - 50} Q${B.x + B.w / 2} ${B.y + B.h / 2} ${B.x + B.w / 2 - 50} ${B.y + B.h / 2} H${B.x - 380} L${B.x - 520} ${B.y + B.h / 2 + 60} L${B.x - 460} ${B.y + B.h / 2} H${B.x - B.w / 2 + 50} Q${B.x - B.w / 2} ${B.y + B.h / 2} ${B.x - B.w / 2} ${B.y + B.h / 2 - 50} V${B.y - B.h / 2 + 50} Q${B.x - B.w / 2} ${B.y - B.h / 2} ${B.x - B.w / 2 + 50} ${B.y - B.h / 2} Z`}
            fill="#FFFFFF" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
          <path d={`M${B.x - B.w / 2 + 60} ${B.y - B.h / 2 + 18} H${B.x + B.w / 2 - 60}`} stroke="#DCD6F5" strokeWidth={10} strokeLinecap="round" />
          <text x={B.x + 200} y={B.y + 4} textAnchor="middle" dominantBaseline="central" fontFamily="Baloo Bhaijaan 2, sans-serif" fontWeight={800} fontSize={66} fill="#1A1430">أي سرقة صدمتك أكثر؟</text>
          {TEASE.map((o, i) => {
            const p = popRef((t - C6.shocked - i * 0.12) / 0.3);
            if (p.o <= 0) return null;
            const x = B.x - 480 + i * 140, y = B.y, h = 96;
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${p.s})`} opacity={p.o}>
                <circle r={64} fill="#F1ECFF" stroke={VIOLET} strokeWidth={5} />
                <HeroObject t={t} at={C6.shocked + i * 0.12} src={o.src} ar={o.ar} x={0} y={0} h={h / Math.max(1, o.ar * 0.85)} glow={GOLD} float={false} sparkles={0} shine={false} id={`c10-tz${i}`} />
              </g>
            );
          })}
        </g>
      )}
      <WordPop t={t} id="c10-bye" y={190} size={120} right={wpRight(['في', 'أمان', 'الله'], 120, 1130)}
        words={[{w: 'في', at: C6.fi}, {w: 'أمان', at: C6.aman, tone: 'gold'}, {w: 'الله', at: C6.allah}]} />
      <NPill text="المصادر في الوصف ⬇" x={1560} y={900} size={48} kind="white" id="c10-src" p={(t - C6.desc + 0.1) / 0.3} />
    </>
  );
};
