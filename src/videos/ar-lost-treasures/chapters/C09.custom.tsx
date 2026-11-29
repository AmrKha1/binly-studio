// Custom shots for C09 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C09 · 585.26–654.68 · «كم حرف ورقم» — lost Bitcoin: Howells was never alone → a giant grey slice → Satoshi → the board
// → a row of dots where a fortune should be → «بس أغلى شي ضاع…» → Baghdad.
import React from 'react';
import {staticFile} from 'remotion';
import {clamp01, ease, flyOut, lerp, popRef, pressIn, rand} from '../../../kit/anim';
import {GlowText, GridFloor, NightSky, NPill, RevealRing, Sparkle, WordPop, nightFont, textWidth} from '../../../kit/night';
import {Bokeh, CountNumber, HeroObject, Mark, Rays, Stamp} from '../../../kit/night-fx';
import {ScienceWorld, StoryPerson, StoryPropIcon} from '../../../kit/night-worlds';
import {NightMap, nightProj} from '../../../kit/night-maps';
import {Contender, PodiumGame, boardCamT} from '../../../kit/night-game';
import {coinArt} from '../../../kit/night-objects';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {LostTag, SearchBeam} from '../shared';
import {OUT, keyAt, mixH} from '../shared/util';
import board from '../../../../videos/ar-lost-treasures/board.json';

const SLUG = 'ar-lost-treasures';
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const GOLD = '#FCC018', CYAN = '#57D9FA', RED = '#E23A4E', GREY = '#8A8DA6';

const T = {
  // S1 · board
  s1: 585.26,      // «وهنا ممكن تقول»
  n20: 586.3,      // «20 مليار؟»
  sure: 587.85,    // «أكيد هذا أكبر شي ضاع»
  akbar: 588.22,   // «أكبر»
  // S2 · Howells is not alone
  s2: 589.04,      // «بس تذكر هاولز؟»
  remember: 589.3, // «تذكر»
  howells: 589.7,  // «هاولز»
  mo: 590.44,      // «ترى هو مو»
  alone: 590.8,    // «لحاله» (board mystery 590.8)
  // S3 · the analyst
  s3: 591.24,      // «شركة تحليلات»
  ism: 592.6,      // «اسمها»
  chain: 593.04,   // «تشيناليسز»
  est: 593.8,      // «قدّرت»
  // S4 · the coin field
  s4: 594.64,      // «إن بين…»
  w1: 594.88,      // «مليونين»
  alf1: 596.16,    // «و300 ألف»
  w2: 596.58,      // «و3 ملايين»
  alf2: 598.78,    // «و700 ألف»
  gone: 599.88,    // «ضاعت»
  forever: 600.34, // «للأبد»
  // S5 · three causes
  s5: 600.82,      // «ناس ماتوا»
  died: 601.18,    // «ماتوا»
  keys: 602.62,    // «مفاتيحهم»
  forgot: 603.3,   // «ناس نسوا»
  pass: 604.56,    // «كلمة السر»
  threw: 604.94,   // «وناس رموا»
  toss: 605.21,    // «رموا»
  devices: 605.66, // «أجهزتهم»
  // S6 · one giant coin
  s6: 606.28,      // «يعني تقريبًا»
  p11: 607.34,     // «من 11»
  p18: 608.1,      // «لين 18%»
  all: 609.44,     // «من كل البيتكوين»
  world: 611.62,   // «في العالم»
  // S7 · the chunk
  s7: 612.0,       // «ومن ضمنها»
  within: 612.28,  // «ضمنها»
  about: 612.8,    // «حوالي»
  million: 613.32, // «مليون بيتكوين»
  believed: 614.46,// «يُعتقد»
  inventor: 615.28,// «لمخترع بيتكوين»
  // S8 · Satoshi
  s8: 616.6,       // «ساتوشي»
  name: 617.24,    // «ناكاموتو»
  nobody: 618.62,  // «الشخص اللي محد»
  face: 619.26,    // «يعرف وجهه»
  vanish: 619.72,  // «واختفى»
  years: 620.46,   // «من سنين»
  // S9 · the frozen wallet
  s9: 621.0,       // «ومحفظته»
  frost: 621.78,   // «ما تحركت»
  stop: 621.9,
  company: 622.5,  // «والشركة»
  lost: 623.64,    // «تحسبها ضايعة»
  // S10 · the price
  s10: 624.08,     // «لو حسبناها»
  today: 624.88,   // «بسعر اليوم»
  n180: 626.94,    // «180»
  n285: 627.52,    // «و285»
  billion: 629.24, // «مليار»
  dollar: 630.12,  // «دولار»
  // S11 · board
  s11: 630.6,      // «يعني أكبر»
  bitcoin: 630.86, // «أكبر» — board entry
  sanjose: 631.82, // «من كنز سان هوزيه»
  times: 632.4,    // «أضعاف»
  // S12 · a few characters
  s12: 632.9,      // «وما تحتاج»
  rov: 633.76,     // «غواصة»
  map: 634.64,     // «ولا خريطة»
  court: 635.64,   // «ولا محكمة»
  allYou: 636.32,  // «كل اللي»
  need: 636.56,    // «تحتاجه»
  few: 637.46,     // «كم حرف»
  num: 638.22,     // «ورقم»
  noOne: 638.92,   // «بس محد»
  knows: 639.26,   // «يعرفها»
  // S13 · board
  s13: 639.76,     // «وهنا ممكن تقول»
  done: 640.86,    // «خلاص، وصلنا»
  n285b: 642.36,   // «285 مليار»
  aghla: 644.63,   // «ما في أغلى من كذا»
  but: 645.58,     // «بس»
  baghdad: 645.8,  // «أغلى شي ضاع» (board mystery)
  whole: 647.32,   // «كلها»
  // S14 · not gold, not diamonds, not bitcoin
  s14: 647.76,     // «مو ذهب»
  gold: 648.12,
  dia: 648.96,     // «ولا ألماس»
  btc: 650.09,     // «ولا بيتكوين»
  // S15 · the map
  s15: 650.7,      // «وما ضاع في أمريكا»
  usa: 651.54,
  europe: 652.42,  // «ولا في أوروبا»
  near: 652.88,    // «ضاع قريب منا»
  minna: 653.66,   // «منا»
  bag: 654.02,     // «في بغداد» (بغداد 654.22 — the reveal starts on «في»: the chapter wipe covers the frame from ≈654.45)
  end: 654.68,
};

// ─── local helpers ───────────────────────────────────────────────────────────────────────────────────────────────────
const pp = (t: number, at: number, d = 0.3) => clamp01((t - at) / d);
const camC = (cx: number, cy: number, z: number) => `translate(960 540) scale(${z}) translate(${-cx} ${-cy})`;
const zoomAt = (fx: number, fy: number, z: number) => `translate(${fx} ${fy}) scale(${z}) translate(${-fx} ${-fy})`;
/** the reference pop around a point (+ optional sound) */
const Pop: React.FC<{t: number; at: number; x: number; y: number; sfx?: string; s?: number; children: React.ReactNode}> = ({t, at, x, y, sfx, s = 1, children}) => {
  if (sfx) cueSfx(sfx, `c09-pop-${Math.round(x)}-${Math.round(y)}-${at}`, t >= at && t < at + 0.3, x, {at, hit: 0.125});
  if (t < at) return null;
  const q = popRef(pp(t, at));
  return <g transform={`translate(${x} ${y}) scale(${q.s * s})`} opacity={q.o}>{children}</g>;
};
/** an art element centred on (0, 0) */
const Art: React.FC<{name: string; h: number; ar: number; x?: number; y?: number; rot?: number; o?: number; filter?: string}> = ({name, h, ar, x = 0, y = 0, rot = 0, o = 1, filter}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o} style={filter ? {filter} : undefined}>
    <image href={staticFile(EL(name))} x={(-h * ar) / 2} y={-h / 2} width={h * ar} height={h} />
  </g>
);
/** a soft radial glow */
const Glow: React.FC<{x: number; y: number; r: number; color: string; o?: number; id: string}> = ({x, y, r, color, o = 1, id}) => (
  <g opacity={o}>
    <defs>
      <radialGradient id={`c09g-${id}`}><stop offset="0" stopColor={color} stopOpacity={0.85} /><stop offset="0.45" stopColor={color} stopOpacity={0.32} /><stop offset="1" stopColor={color} stopOpacity={0} /></radialGradient>
    </defs>
    <circle cx={x} cy={y} r={r} fill={`url(#c09g-${id})`} />
  </g>
);
/** a white speech bubble whose words can turn gold (the kit Bubble has one colour): words laid out right → left */
const SayBubble: React.FC<{t: number; at: number; lines: {w: string; gold?: number}[][]; x: number; y: number; tx: number; ty: number; size?: number; out?: number; id: string}> = ({
  t, at, lines, x, y, tx, ty, size = 64, out, id,
}) => {
  cueSfx('pop', `c09-bub-${id}`, t >= at && t < at + 0.3, tx, {at, hit: 0.14});
  const p = clamp01((t - at) / 0.33);
  if (p <= 0) return null;
  const back = out !== undefined ? 1 - ease.in(clamp01((t - out) / 0.15)) : 1;
  if (back <= 0.01) return null;
  const gap = size * 0.3;
  const lw = lines.map((ln) => ln.map((w) => textWidth(w.w, size)));
  const lt = lw.map((ws) => ws.reduce((a, b) => a + b, 0) + gap * (ws.length - 1));
  const tw = Math.max(...lt);
  const w = tw + size * 1.2, h = lines.length * size * 1.25 + size * 0.9;
  const q = popRef(p);
  const ox = tx - x, oy = ty - y;
  const tb = Math.max(-w / 2 + size, Math.min(w / 2 - size, ox * 0.35));
  const sw = size * 0.11;
  return (
    <g transform={`translate(${tx} ${ty}) scale(${q.s * back}) translate(${-ox} ${-oy})`} opacity={q.o}>
      <path d={`M${tb - size * 0.45} ${h / 2 - sw} L${ox} ${oy} L${tb + size * 0.45} ${h / 2 - sw} Z`} fill="#FFFFFF" stroke={OUT} strokeWidth={sw} strokeLinejoin="round" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={size * 0.6} fill="#FFFFFF" stroke={OUT} strokeWidth={sw} />
      <rect x={tb - size * 0.38} y={h / 2 - sw * 1.6} width={size * 0.76} height={sw * 2.2} fill="#FFFFFF" />
      {lines.map((ln, li) => {
        let cur = lt[li] / 2;
        const ly = (li - (lines.length - 1) / 2) * size * 1.25;
        return ln.map((wd, i) => {
        const cx = cur - lw[li][i] / 2;
        cur -= lw[li][i] + gap;
        const g = wd.gold === undefined ? 0 : pp(t, wd.gold, 0.25);
        const sc = wd.gold === undefined ? 1 : 1 + 0.16 * Math.sin(Math.PI * pp(t, wd.gold, 0.3));
        return (
          <g key={`${li}-${i}`} transform={`translate(${cx} ${ly}) scale(${sc})`}>
            <text x={0} y={0} fontSize={size} fontFamily={nightFont()} fontWeight={800} textAnchor="middle" dominantBaseline="central" fill="#14141F" opacity={1 - g}>{wd.w}</text>
            {g > 0 && <g opacity={g}><GlowText text={wd.w} x={0} y={0} size={size} tone="gold" id={`${id}-g${li}-${i}`} /></g>}
          </g>
        );
        });
      })}
    </g>
  );
};

// ─── the board (videos/ar-lost-treasures/board.json — never copied by hand) ─────────────────────────────────────────
const BOARD = board.entries as unknown as Contender[];
const BP = {entries: BOARD, recapAt: board.recapAt};
const BASE = 836, MAXH = 290, X0 = 760, RIGHT = 1920 - 60, MAXV = 5;
type Slot = {x: number; h: number; w: number; rank: number};
/** the same layout PodiumGame uses (kit/night-game), to know where each podium stands in a HELD state */
const layoutL = (list: Contender[]) => {
  const sorted = [...list].sort((a, b) => b.value - a.value);
  const vmax = sorted[0]?.value ?? 1;
  const n = Math.min(sorted.length, MAXV);
  let k = 1;
  for (let tries = 0; tries < 8; tries++) {
    let x = X0, ok = true;
    for (let r = 0; r < n; r++) {
      const h = Math.max(16, MAXH * k * Math.pow(sorted[r].value / vmax, 0.35));
      const w = (0.42 * MAXH + 0.38 * h) * Math.sqrt(k);
      if (r > 0) x += w / 2;
      if (x + w / 2 > RIGHT) ok = false;
      x += w / 2 + 70 * k;
    }
    if (ok) break;
    k *= 0.88;
  }
  const m = new Map<string, Slot>();
  let x = X0;
  sorted.forEach((c, r) => {
    const h = Math.max(16, MAXH * k * Math.pow(c.value / vmax, 0.35));
    const w = (0.42 * MAXH + 0.38 * h) * Math.sqrt(k);
    if (r > 0) x += w / 2;
    m.set(c.id, {x, h, w, rank: r});
    x += w / 2 + 70 * k;
  });
  return m;
};
const slotsAt = (t: number) => layoutL(BOARD.filter((c) => (c.mystery ?? c.at) <= t));
const objH = (s: Slot) => Math.max(40, Math.min(230, 38 + 0.62 * s.h));
const pillPos = (s: Slot): [number, number] => [s.x, BASE - s.h - objH(s) - 52 - (s.rank % 2 === 1 ? 96 : 0)];
/** world → screen under boardCamT at time t */
const camOf = (t: number) => {
  const m = (boardCamT(t, BP).match(/-?[\d.]+(e-?\d+)?/g) ?? []).map(Number);
  return {z: m[2] ?? 1, cx: -(m[3] ?? -960)};
};
/** world → screen; zt = the board's effective zoom (Board holds the kit camera's zoom at zt) */
const toScreen = (t: number, wx: number, wy: number, zt?: number): [number, number] => {
  const {z, cx} = camOf(t);
  const ze = zt ?? z;
  return [960 + ze * (wx - cx), BASE + ze * (wy - BASE)];
};
/** the board; zt = effective zoom. The kit's board camera keeps pushing 0.35 %/s since the last arrival (40 s here → the
 * champion pill left the frame), so we keep its pan but hold the zoom at zt. */
const Board: React.FC<{t: number; id: string; zt: number; children?: React.ReactNode}> = ({t, id, zt, children}) => (
  <g transform={zoomAt(960, BASE, zt / camOf(t).z)}>
    <g transform={boardCamT(t, BP)}>
      <GridFloor id={`${id}-floor`} t={t} wide />
      <PodiumGame t={t} id="board" {...BP_NT} />
      {children}
    </g>
  </g>
);
const ZB = 1.1;
/** the board without the kit's ×N label (it landed across the host and the tags) — C09 draws its own «أضعاف» (Times) */
const BP_NT = {entries: BOARD.map((c) => ({...c, times: undefined, timesAt: undefined})), recapAt: board.recapAt};
const BT_E = BOARD.find((c) => c.id === 'bitcoin') as Contender;
/** our «أضعاف»: the dashed bracket between the bitcoin and San José podiums + the gold word in clear space above them */
const Times: React.FC<{t: number}> = ({t}) => {
  const at = BT_E.timesAt ?? BT_E.at + 1.2;
  const nextAt = Math.min(...BOARD.filter((c) => (c.mystery ?? c.at) > BT_E.at).map((c) => c.mystery ?? c.at));
  if (t < at || t >= nextAt) return null;
  const sl = slotsAt(at);
  const bt = sl.get('bitcoin') as Slot, sj = sl.get('sanjose') as Slot;
  const p = clamp01((t - at) / 0.3) * (1 - clamp01((t - (nextAt - 0.25)) / 0.25));
  const y1 = BASE - bt.h + 26, y2 = BASE - sj.h + 26;
  const xa = bt.x + bt.w / 2 + 6, xb = sj.x - sj.w / 2 - 6, xm = (xa + xb) / 2;
  const lx = sj.x + 270, ly = pillPos(sj)[1] - 130;
  const q = popRef(clamp01((t - at) / 0.3));
  return (
    <g opacity={p}>
      <path d={`M${xa} ${y1} H${xm} V${y2} H${xb}`} fill="none" stroke="#FFFFFF" strokeWidth={5} strokeDasharray="12 9" />
      <path d={`M${xm} ${y1} L${lx - 60} ${ly + 60}`} fill="none" stroke={GOLD} strokeWidth={4} strokeDasharray="10 8" />
      <g transform={`translate(${lx} ${ly}) scale(${q.s})`}>
        <GlowText text={BT_E.times as string} x={0} y={0} size={110} tone="gold" id="c09-times" />
      </g>
    </g>
  );
};
/** a pill on the board swells once (gold glow ring + bump) — a duplicate of the board's own pill drawn on top */
const PillPulse: React.FC<{t: number; at: number; id: string; c: Contender; s: Slot; kind?: 'gold' | 'white'}> = ({t, at, id, c, s, kind = 'gold'}) => {
  cueSfx('pop', `c09-pulse-${id}`, t >= at && t < at + 0.3, s.x, {at, hit: 0.12});
  const u = clamp01((t - at) / 0.7);
  if (u <= 0 || u >= 1) return null;
  const [px, py] = pillPos(s);
  const bob = Math.sin(t * 1.4 + s.x * 0.01) * 5;
  const size = s.rank === 0 ? 46 : 36;
  const w = textWidth(c.label, size) + size * 1.4;
  const ring = ease.out(u);
  return (
    <g>
      <rect x={px - w / 2 - 30 * ring} y={py + bob - size * 0.85 - 30 * ring} width={w + 60 * ring} height={size * 1.7 + 60 * ring} rx={size * 0.85 + 30 * ring}
        fill="none" stroke={GOLD} strokeWidth={8} opacity={0.9 * (1 - u)} />
      <g transform={`translate(${px} ${py + bob}) scale(${1 + 0.2 * Math.sin(Math.PI * clamp01(u / 0.6))}) translate(${-px} ${-py - bob})`}>
        <NPill text={c.label} x={px} y={py + bob} size={size} kind={kind} id={`${id}-p`} />
      </g>
    </g>
  );
};
const entry = (id: string) => BOARD.find((c) => c.id === id) as Contender;

// ─── S1 · 585.26 · «وهنا ممكن تقول: 20 مليار؟ أكيد هذا أكبر شي ضاع.» — back on the board ───────────────────────────
const SJ1 = slotsAt(586).get('sanjose') as Slot;
const SJ1_OBJ: [number, number] = [SJ1.x, BASE - SJ1.h - objH(SJ1) / 2 - 12];
const S1_F = toScreen(T.s1, SJ1_OBJ[0], SJ1_OBJ[1], ZB);
const s1Zoom = (t: number) => 1 + 0.06 * ease.inOut(clamp01((t - T.s1) / (T.s2 - T.s1)));
const SanJoseTag: React.FC<{t: number; s: Slot; id: string}> = ({t, s, id}) => (
  <LostTag t={t} id={id} x={s.x} y={BASE - 28} s={0.22} string={50} swing={4} title="سان خوسيه" titleSize={64} year="1708"
    art={{src: EL('spanish-galleon'), ar: 1.136, h: 170}}
    stamps={[{text: 'ضايعة', tone: 'red', at: 583.62}, {text: 'لقيناها… بس', tone: 'cyan', at: 584.62}]} />
);
export const S1: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="c09s1-sky" />
    <g transform={zoomAt(S1_F[0], S1_F[1], s1Zoom(t))}>
      <Board t={t} id="c09s1" zt={ZB}>
        <SanJoseTag t={t} s={SJ1} id="c09s1-sjtag" />
        <PillPulse t={t} at={T.n20} id="c09s1-pulse" c={entry('sanjose')} s={SJ1} />
      </Board>
    </g>
    <SayBubble t={t} at={T.sure} id="c09s1-bub" x={300} y={320} tx={400} ty={470} size={64} out={T.s2 + 0.25}
      lines={[[{w: 'أكيد'}, {w: 'هذا'}, {w: 'أكبر', gold: T.akbar}], [{w: 'شي'}, {w: 'ضاع!'}]]} />
  </>
);

// ─── S2 · 589.04 · «بس تذكر هاولز؟ ترى هو مو لحاله.» — the camera finds Howells; lost tags multiply in the dark ─────
const HW2 = slotsAt(589.5).get('howells') as Slot;
const HW2_S = toScreen(589.6, HW2.x, BASE - HW2.h - objH(HW2) / 2, ZB);
const C0 = {x: S1_F[0] - (S1_F[0] - 960) / 1.06, y: S1_F[1] - (S1_F[1] - 540) / 1.06};
const S2_CAM = [
  {at: T.s2, x: C0.x, y: C0.y, z: 1.06},
  {at: T.remember, x: C0.x, y: C0.y, z: 1.06},
  {at: T.remember + 0.75, x: Math.min(HW2_S[0] + 120, 1180), y: HW2_S[1] - 40, z: 1.15},
  {at: T.alone, x: Math.min(HW2_S[0] + 120, 1180), y: HW2_S[1] - 40, z: 1.15},
  {at: T.alone + 0.7, x: 960, y: 540, z: 1},
];
/** a small lost tag (cardboard, grey-brown, a tiny red stamp) — (0, 0) = centre */
const MiniTag: React.FC<{rot?: number}> = ({rot = 0}) => (
  <g transform={`rotate(${rot})`}>
    <path d="M0 -112 V-56" stroke="#C9B89A" strokeWidth={4} />
    <path d="M-30 -56 H30 L42 -42 V52 H-42 V-42 Z" fill="#8F7A66" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <circle cx={0} cy={-38} r={7} fill="#2A2238" stroke="#C9B89A" strokeWidth={3} />
    <rect x={-26} y={-14} width={52} height={8} rx={4} fill="#5C4A3C" />
    <rect x={-22} y={2} width={40} height={8} rx={4} fill="#5C4A3C" />
    <g transform="rotate(-10)"><rect x={-28} y={18} width={56} height={22} rx={5} fill="none" stroke={RED} strokeWidth={5} /></g>
  </g>
);
const MINIS = Array.from({length: 20}, (_, i) => {
  const col = i % 5, row = Math.floor(i / 5);
  return {x: 900 + col * 220 + (row % 2) * 60, y: 250 + row * 200, drive: (i + row) % 3 === 1, at: T.mo + rand(i * 3.7) * 0.6, rot: (rand(i * 9.1) - 0.5) * 16};
});
export const S2: React.FC<{t: number}> = ({t}) => {
  const c = keyAt(t, S2_CAM, ['x', 'y', 'z']);
  const dim = pp(t, T.mo - 0.1, 0.4);
  cueSfx('pop', 'c09s2-minis', t >= T.mo && t < T.mo + 0.3, 1300, {at: T.mo, hit: 0.12});
  return (
    <>
      <NightSky t={t} id="c09s2-sky" />
      <g transform={camC(c.x, c.y, c.z)}>
        <Board t={t} id="c09s2" zt={ZB}>
          <SanJoseTag t={t} s={slotsAt(t).get('sanjose') as Slot} id="c09s2-sjtag" />
        </Board>
      </g>
      {/* the dark behind Howells fills with many lost tags + drives */}
      <defs>
        <linearGradient id="c09s2-dim" x1="0" y1="0" x2="1" y2="0"><stop offset="0.25" stopColor="#07041A" stopOpacity={0} /><stop offset="0.5" stopColor="#07041A" stopOpacity={0.75} /><stop offset="1" stopColor="#07041A" stopOpacity={0.85} /></linearGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={1080} fill="url(#c09s2-dim)" opacity={dim} />
      {MINIS.map((m, i) => (
        <Pop key={i} t={t} at={m.at} x={m.x} y={m.y} s={0.95}>
          <g opacity={0.9}>{m.drive ? <Art name="hard-drive-blank" h={86} ar={1.172} rot={m.rot} filter="saturate(0.4) brightness(0.8)" /> : <MiniTag rot={m.rot} />}</g>
        </Pop>
      ))}
      <LostTag t={t} id="c09s2-hwtag" x={1250} y={540} s={0.78} at={T.howells - 0.15} swing={16} title="جيمس هاولز" year="2013" titleSize={60}
        art={{src: EL('hard-drive-blank'), ar: 1.172, h: 160}}
        stamps={[{text: 'ضايع', tone: 'red', at: 357.6}, {text: 'يمكن…', tone: 'gold', at: 362.62}]} />
    </>
  );
};

// ─── S3 · 591.24 · «شركة تحليلات اسمها تشيناليسز قدّرت…» — the analyst at three cyan screens ────────────────────────
const SCR = [{x: 930, y: 420, w: 260, h: 190}, {x: 1250, y: 400, w: 330, h: 236}, {x: 1590, y: 420, w: 260, h: 190}];
/** a glowing data screen: scrolling bars + a chain of linked blocks (no letters). (x, y) = centre */
const DataScreen: React.FC<{t: number; x: number; y: number; w: number; h: number; on: number; id: string; seed?: number; stand?: boolean}> = ({t, x, y, w, h, on, id, seed = 1, stand = true}) => {
  const sp = 70, bw = 34;
  const off = (t * 55 + seed * 23) % sp;
  return (
    <g transform={`translate(${x} ${y})`}>
      {stand && <path d={`M-18 ${h / 2} L-30 ${h / 2 + 90} H30 L18 ${h / 2} Z`} fill="#2A3050" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />}
      <Glow x={0} y={0} r={w * 0.95} color={CYAN} o={0.45 * on} id={`${id}-gl`} />
      <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={22} fill="#1C2340" stroke={OUT} strokeWidth={9} />
      <defs><clipPath id={`${id}-clip`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} /></clipPath></defs>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={mixH('#0A0E1C', '#06303F', on)} />
      <g clipPath={`url(#${id}-clip)`} opacity={on}>
        {/* the chain of linked blocks, sliding */}
        <line x1={-w / 2} y1={-h * 0.18} x2={w / 2} y2={-h * 0.18} stroke={CYAN} strokeWidth={4} opacity={0.6} />
        {Array.from({length: Math.ceil(w / sp) + 2}, (_, i) => {
          const bx = -w / 2 - sp + i * sp + (sp - off);
          const grey = rand(i * 7.7 + seed + Math.floor((t * 55 + seed * 23) / sp) * 0.37) < 0.3;
          return <rect key={i} x={bx - bw / 2} y={-h * 0.18 - bw / 2} width={bw} height={bw} rx={6} fill={grey ? '#4A4A5E' : CYAN} stroke={OUT} strokeWidth={3} />;
        })}
        {/* bars */}
        {Array.from({length: 7}, (_, i) => {
          const bh = h * (0.12 + 0.26 * (0.5 + 0.5 * Math.sin(t * 2.4 + i * 1.3 + seed)));
          return <rect key={i} x={-w / 2 + 16 + i * ((w - 32) / 7)} y={h / 2 - 12 - bh} width={(w - 32) / 7 - 8} height={bh} rx={4} fill={i % 3 === 0 ? '#BFF4FF' : CYAN} opacity={0.75} />;
        })}
      </g>
      <path d={`M${-w / 2 + 14} ${-h / 2 + 12} H${w / 2 - 60}`} stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.22} />
    </g>
  );
};
export const S3: React.FC<{t: number}> = ({t}) => {
  const z = 1.12 + 0.14 * ease.inOut(clamp01((t - T.s3) / 3.4));
  cueSfx('click', 'c09s3-on', t >= T.s3 + 0.1 && t < T.s3 + 0.4, 1250, {at: T.s3 + 0.1, hit: 0.03});
  const lens = pp(t, T.est - 0.05);
  const lx = moveTo(t, T.est, 1120, 1380, 0.8);
  if (lens > 0) cueSfx('swish', 'c09s3-lens', t >= T.est && t < T.est + 0.3, lx, {at: T.est, hit: 0.2});
  const lq = popRef(lens);
  return (
    <>
      <ScienceWorld t={t} id="c09s3-w" />
      <g transform={zoomAt(1250, 420, z)}>
        {/* desk */}
        <rect x={700} y={600} width={1160} height={34} rx={12} fill="#3A3F66" stroke={OUT} strokeWidth={8} />
        <rect x={760} y={630} width={26} height={260} fill="#2A2E4C" stroke={OUT} strokeWidth={6} />
        <rect x={1780} y={630} width={26} height={260} fill="#2A2E4C" stroke={OUT} strokeWidth={6} />
        {SCR.map((s, i) => (
          <DataScreen key={i} t={t} {...s} y={s.y} h={s.h} on={pp(t, T.s3 + 0.1 + i * 0.14, 0.25)} id={`c09s3-scr${i}`} seed={i + 1} />
        ))}
        <StoryPerson x={470} y={1010} s={1.45} t={t} id="c09s3-analyst" role="programmer" rim={CYAN} prop="none" pose={t >= T.ism ? 'point' : 'idle'} />
        {lens > 0 && (
          <g transform={`translate(${lx} 400) scale(${lq.s})`} opacity={lq.o}>
            <defs><clipPath id="c09s3-lc"><circle r={112} /></clipPath></defs>
            <circle r={112} fill="#06303F" />
            <g clipPath="url(#c09s3-lc)">
              <g transform="scale(2)">
                {Array.from({length: 5}, (_, i) => {
                  const bx = -100 + i * 50 - ((t * 30) % 50);
                  return <rect key={i} x={bx - 17} y={-17} width={34} height={34} rx={6} fill={i % 2 ? '#4A4A5E' : CYAN} stroke={OUT} strokeWidth={3} />;
                })}
                <line x1={-120} y1={0} x2={120} y2={0} stroke={CYAN} strokeWidth={3} opacity={0.5} />
              </g>
            </g>
            <circle r={112} fill="none" stroke="#C9D3E8" strokeWidth={18} />
            <circle r={112} fill="none" stroke={OUT} strokeWidth={6} />
            <path d="M-70 -60 A92 92 0 0 1 -10 -92" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
            <path d="M80 80 L150 150" stroke={OUT} strokeWidth={34} strokeLinecap="round" />
            <path d="M80 80 L150 150" stroke="#7A86B0" strokeWidth={20} strokeLinecap="round" />
          </g>
        )}
      </g>
      <NPill text="تشيناليسيس" x={1250} y={170} size={56} kind="cyan" id="c09s3-name" p={pp(t, T.chain - 0.1)} />
    </>
  );
};

// ─── S4 · 594.64 · «بين مليونين و300 ألف، و3 ملايين و700 ألف بيتكوين ضاعت للأبد» — a field of coins goes grey ──────
const COLS = 20, ROWS = 8, GX = 210, GY = 330, GW = 1500, GH = 600;
const COINS = Array.from({length: COLS * ROWS}, (_, i) => {
  const col = i % COLS, row = Math.floor(i / COLS);
  const x = GX + (col + 0.5) * (GW / COLS) + (row % 2 ? 12 : -12), y = GY + (row + 0.5) * (GH / ROWS);
  const lower = row >= ROWS / 2;
  // wave 1 fills the lower half (1.2 s), wave 2 the rest bottom-up (2.2 s)
  const at = lower ? T.w1 + ((ROWS - 1 - row) / 4) * 0.7 + rand(i * 3.3) * 0.5 : T.w2 + ((ROWS / 2 - 1 - row) / 4) * 1.4 + rand(i * 5.1) * 0.8;
  const d = Math.hypot((x - 960) / 760, (y - 630) / 320) / 1.42;
  return {x, y, at, greyAt: T.gone + 0.5 * clamp01(1 - d), rot: (rand(i * 1.7) - 0.5) * 30};
});
export const S4: React.FC<{t: number}> = ({t}) => {
  cueSfx('coins', 'c09s4-w1', t >= T.w1 && t < T.w1 + 0.3, 960, {at: T.w1, hit: 0.15});
  cueSfx('coins', 'c09s4-w2', t >= T.w2 && t < T.w2 + 0.3, 960, {at: T.w2, hit: 0.15});
  const through = clamp01((t - T.s4) / 0.4);
  const greyAll = pp(t, T.gone, 0.5);
  return (
    <>
      <NightSky t={t} id="c09s4-sky" />
      <Glow x={960} y={640} r={900} color={mixH('#FFB13D', '#55546A', greyAll)} o={0.35} id="s4f" />
      {COINS.map((c, i) => {
        if (t < c.at) return null;
        const q = popRef(pp(t, c.at, 0.3));
        const g = ease.out(clamp01((t - c.greyAt) / 0.25));
        return (
          <g key={i} transform={`translate(${c.x} ${c.y + Math.sin(t * 1.6 + i) * 2}) scale(${q.s})`} opacity={q.o}>
            <Art name="bitcoin-coin" h={68} ar={0.981} rot={c.rot} />
            {g > 0 && <circle r={33} fill="#3C3B4C" opacity={0.86 * g} />}
          </g>
        );
      })}
      {/* we came through the middle screen */}
      {through < 1 && (
        <g opacity={1 - through} transform={zoomAt(960, 540, 1 + 5 * ease.in(through))}>
          <DataScreen t={t} x={960} y={540} w={330 * 2.5} h={236 * 2.5} on={1} id="c09s4-scr" stand={false} />
        </g>
      )}
      <NPill text="بين مليونين و300 ألف" x={960} y={150} size={56} kind="white" id="c09s4-p1" p={pp(t, T.alf1 - 0.15)} />
      <NPill text="و3 ملايين و700 ألف" x={960} y={250} size={60} kind="gold" id="c09s4-p2" p={pp(t, T.alf2 - 0.15)} />
      <Stamp t={t} at={T.forever} text="ضاعت للأبد" x={960} y={630} size={120} />
    </>
  );
};

// ─── S5 · 600.82 · three causes: died with the keys · forgot the password · threw the device away ─────────────────
const TILES = [{x: 1545, at: T.s5, tone: GOLD}, {x: 960, at: T.forgot, tone: CYAN}, {x: 375, at: T.threw, tone: GREY}];
const Tile: React.FC<{t: number; x: number; at: number; tone: string; id: string; shake?: number; children?: React.ReactNode}> = ({t, x, at, tone, id, shake = 0, children}) => {
  cueSfx('popup', `c09s5-${id}`, t >= at && t < at + 0.3, x, {at, hit: 0.125});
  if (t < at) return null;
  const q = popRef(pp(t, at));
  return (
    <g transform={`translate(${x + shake} 440) scale(${q.s * 1.15})`} opacity={q.o}>
      <defs><linearGradient id={`c09s5-${id}-g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A2156" /><stop offset="1" stopColor="#0E0A26" /></linearGradient></defs>
      <rect x={-250} y={-250} width={500} height={500} rx={60} fill={tone} opacity={0.18} />
      <rect x={-230} y={-230} width={460} height={460} rx={48} fill={`url(#c09s5-${id}-g)`} stroke={OUT} strokeWidth={10} />
      <rect x={-216} y={-216} width={432} height={432} rx={38} fill="none" stroke={tone} strokeWidth={4} opacity={0.55} />
      <path d="M-180 -206 H120" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.18} />
      {children}
    </g>
  );
};
/** a lit candle: (0, 0) = base centre; flame 0..1 */
const Candle: React.FC<{t: number; flame: number; smoke: number}> = ({t, flame, smoke}) => (
  <g>
    <rect x={-26} y={-170} width={52} height={170} rx={10} fill="#F2E6CC" stroke={OUT} strokeWidth={7} />
    <path d="M-26 -150 q12 18 0 36" fill="#E6D6B2" />
    <line x1={0} y1={-170} x2={0} y2={-188} stroke={OUT} strokeWidth={5} />
    {flame > 0.01 && (
      <g transform={`translate(0 -190) scale(${flame * (1 + 0.06 * Math.sin(t * 19))} ${flame * (1 + 0.1 * Math.sin(t * 13))})`}>
        <circle r={70} fill="#FFB13D" opacity={0.25} />
        <path d="M0 -60 C24 -26 22 -4 0 4 C-22 -4 -24 -26 0 -60 Z" fill="#FFC928" stroke={OUT} strokeWidth={5} />
        <path d="M0 -30 C9 -14 8 -4 0 0 C-8 -4 -9 -14 0 -30 Z" fill="#FFF4C9" />
      </g>
    )}
    {smoke > 0 && smoke < 1 && [0, 1, 2].map((j) => (
      <circle key={j} cx={Math.sin(smoke * 6 + j) * 14} cy={-200 - smoke * 160 - j * 30} r={14 + smoke * 26 + j * 4} fill="#8A8DA6" opacity={0.5 * (1 - smoke)} />
    ))}
  </g>
);
export const S5: React.FC<{t: number}> = ({t}) => {
  // tile 1: the candle gutters and goes out, the key greys
  const flame = t < T.died ? 1 : t < T.keys ? 0.72 + 0.22 * Math.sin(t * 23) * Math.sin(t * 7) : 1 - ease.in(pp(t, T.keys, 0.2));
  const smoke = clamp01((t - T.keys) / 1.4);
  const keyGrey = pp(t, T.keys, 0.5);
  // tile 2: the password field
  const dots = [0, 1, 2, 3].filter((i) => t >= T.forgot + 0.3 + i * 0.22).length;
  const sh = t >= T.pass ? Math.sin((t - T.pass) * 60) * 16 * Math.exp(-(t - T.pass) * 7) : 0;
  const wrong = pp(t, T.pass, 0.2);
  // tile 3: the drive arcs into the bag
  const [dx0, dy0] = [-95, -70], [dx1, dy1] = [80, -40];
  const [ddx, ddy] = move(t, T.toss, [dx0, dy0], [dx1, dy1], 0.45, ease.inOut);
  const k = clamp01((ddx - dx0) / (dx1 - dx0));
  const inBag = pp(t, T.toss + 0.35, 0.12);
  const clap = t >= T.devices ? Math.sin(Math.PI * clamp01((t - T.devices) / 0.25)) : 0;
  cueSfx('swish', 'c09s5-toss', t >= T.toss && t < T.toss + 0.3, 420, {at: T.toss, hit: 0.2});
  return (
    <>
      <NightSky t={t} id="c09s5-sky" />
      <Glow x={960} y={500} r={1000} color="#6B3FD9" o={0.25} id="s5v" />
      <Tile t={t} {...TILES[0]} id="t1">
        <g style={{filter: `grayscale(${keyGrey}) brightness(${1 - 0.35 * keyGrey})`}}>
          <Glow x={-70} y={-10} r={190} color={GOLD} o={0.55 * (1 - keyGrey)} id="t1k" />
          <Art name="glowing-key" h={240} ar={0.973} x={-70} y={-10} rot={-22} />
        </g>
        <g transform="translate(110 150)"><Candle t={t} flame={flame} smoke={smoke} /></g>
      </Tile>
      <Tile t={t} {...TILES[1]} id="t2" shake={sh}>
        <Art name="chained-padlock" h={230} ar={0.979} y={-70} />
        <g transform="translate(0 135)">
          <rect x={-150} y={-42} width={300} height={84} rx={20} fill="#0A0820" stroke={wrong > 0 ? RED : CYAN} strokeWidth={6} />
          {Array.from({length: dots}, (_, i) => <circle key={i} cx={-81 + i * 54} cy={0} r={15} fill="#E6FBFF" />)}
          {t >= T.forgot + 0.3 && dots < 4 && Math.floor(t * 6) % 2 === 0 && <rect x={-90 + dots * 54} y={-24} width={6} height={48} fill={CYAN} />}
        </g>
        {wrong > 0 && <g transform={`translate(150 95) scale(${pressIn(wrong).s})`}><Mark kind="cross" x={0} y={0} r={46} /></g>}
      </Tile>
      <Tile t={t} {...TILES[2]} id="t3">
        <g transform={`translate(80 ${190}) scale(${1 + 0.1 * clap} ${1 - 0.12 * clap})`}>
          <Art name="trash-bag" h={250} ar={0.931} y={-125} />
        </g>
        {inBag < 1 && t >= T.threw && (
          <g transform={`translate(${ddx} ${ddy - 170 * Math.sin(Math.PI * k)}) rotate(${k * 200}) scale(${1 - 0.5 * k})`} opacity={1 - inBag}>
            <Art name="hard-drive-blank" h={130} ar={1.172} />
          </g>
        )}
      </Tile>
      <NPill text="ناس ماتوا" x={1545} y={800} size={50} kind="white" id="c09s5-l1a" p={pp(t, T.died - 0.1)} />
      <NPill text="ومحد يعرف مفاتيحهم" x={1545} y={880} size={50} kind="white" id="c09s5-l1b" p={pp(t, T.keys - 0.6)} />
      <NPill text="ناس نسوا كلمة السر" x={960} y={800} size={50} kind="white" id="c09s5-l2" p={pp(t, T.forgot + 0.25)} />
      <NPill text="ناس رموا أجهزتهم" x={375} y={800} size={50} kind="white" id="c09s5-l3" p={pp(t, T.toss)} />
    </>
  );
};

// ─── S6 · 606.28 · «يعني تقريبًا من 11 لين 18% من كل البيتكوين اللي ممكن ينوجد في العالم» — a grey slice ────────────
const COIN = {x: 1150, y: 520, h: 640};
const wedgeD = (cx: number, cy: number, r: number, frac: number) => {
  const a = Math.PI * 2 * frac;
  const x1 = cx + Math.sin(a) * r, y1 = cy - Math.cos(a) * r;
  return `M${cx} ${cy} L${cx} ${cy - r} A${r} ${r} 0 ${frac > 0.5 ? 1 : 0} 1 ${x1} ${y1} Z`;
};
const wedgeFrac = (t: number) => (t < T.p11 ? 0 : t < T.p18 ? 0.11 * ease.out(pp(t, T.p11, 0.3)) : 0.11 + 0.07 * ease.out(pp(t, T.p18, 0.5)));
const Wedge: React.FC<{t: number; cx: number; cy: number; r: number; frac: number; lift: number}> = ({t, cx, cy, r, frac, lift}) => {
  if (frac <= 0.001) return null;
  const mid = Math.PI * frac;
  const ox = Math.sin(mid) * lift, oy = -Math.cos(mid) * lift;
  return (
    <g transform={`translate(${ox} ${oy})`}>
      <path d={wedgeD(cx, cy, r, frac)} fill="#3A3948" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
      <path d={wedgeD(cx, cy, r * 0.82, frac)} fill="none" stroke="#56566A" strokeWidth={6} />
      {/* cracks */}
      <path d={`M${cx} ${cy - r * 0.2} l${r * 0.06} ${-r * 0.18} l${-r * 0.03} ${-r * 0.2} l${r * 0.05} ${-r * 0.2}`} fill="none" stroke="#1A1924" strokeWidth={5} strokeLinecap="round" opacity={0.8 + 0.2 * Math.sin(t)} />
    </g>
  );
};
export const S6: React.FC<{t: number}> = ({t}) => {
  const back = ease.inOut(pp(t, T.world, 0.8));
  const frac = wedgeFrac(t);
  const r = COIN.h * 0.47;
  const sweep = clamp01((t - T.all) / 0.7);
  cueSfx('sweep_down', 'c09s6-flare', t >= T.all && t < T.all + 0.3, COIN.x, {at: T.all, hit: 0.3});
  const [wx, wy] = [COIN.x + Math.sin(Math.PI * frac) * r * 0.6, COIN.y - Math.cos(Math.PI * frac) * r * 0.6];
  const line = pp(t, T.p18 + 0.15, 0.3);
  return (
    <>
      <NightSky t={t} id="c09s6-sky" />
      <Rays t={t} id="c09s6-rays" x={COIN.x} y={COIN.y} tone="gold" n={18} />
      <g transform={zoomAt(COIN.x, COIN.y, 1 - 0.1 * back)}>
        <HeroObject t={t} at={T.s6} draw={coinArt('₿')} ar={1} x={COIN.x} y={COIN.y} h={COIN.h} glow="#FFB13D" float={false} id="c09s6-coin" />
        {sweep > 0 && sweep < 1 && (
          <g>
            <defs><clipPath id="c09s6-cc"><circle cx={COIN.x} cy={COIN.y} r={r} /></clipPath></defs>
            <g clipPath="url(#c09s6-cc)">
              <rect x={COIN.x - r - 160 + (2 * r + 320) * ease.inOut(sweep)} y={COIN.y - r} width={140} height={2 * r} fill="#FFF6D0" opacity={0.6} transform={`rotate(18 ${COIN.x} ${COIN.y})`} />
            </g>
          </g>
        )}
        <Wedge t={t} cx={COIN.x} cy={COIN.y} r={r} frac={frac} lift={46 * back} />
        {line > 0 && <path d={`M${740} ${420} L${wx} ${wy}`} stroke="#FFFFFF" strokeWidth={5} strokeDasharray="12 9" strokeDashoffset={0} opacity={0.8 * line} />}
      </g>
      <NPill text="من 11 لين 18%" x={480} y={420} size={60} kind="white" id="c09s6-p" p={pp(t, T.p18 - 0.1)} />
      <NPill text="كل البيتكوين اللي ممكن ينوجد" x={480} y={560} size={48} kind="gold" id="c09s6-all" p={pp(t, T.all)} />
    </>
  );
};

// ─── S7 · 612.00 · «ومن ضمنها حوالي مليون بيتكوين يُعتقد إنها لمخترع بيتكوين نفسه» — the chunk drifts to its owner ──
export const S7: React.FC<{t: number}> = ({t}) => {
  const [cx0, cy0] = move(t, T.within, [600, 330], [860, 470], 0.7);
  const cx = t >= T.inventor ? moveTo(t, T.inventor, cx0, 1360, 0.9) : cx0;
  const born = pp(t, T.within - 0.05, 0.3);
  const lineP = ease.out(pp(t, T.believed, 0.5));
  cueSfx('swish', 'c09s7-chunk', t >= T.within && t < T.within + 0.3, 600, {at: T.within, hit: 0.2});
  cueSfx('whoosh', 'c09s7-slide', t >= T.inventor && t < T.inventor + 0.3, cx, {at: T.inventor, hit: 0.4});
  const x0 = cx + 260, x1 = 1700;
  return (
    <>
      <NightSky t={t} id="c09s7-sky" />
      {/* the inside of the grey slice: a huge dark sector */}
      <path d={wedgeD(-600, 1900, 2500, 0.11)} fill="#2C2B3A" opacity={0.85} />
      <path d={wedgeD(-600, 1900, 2500, 0.11)} fill="none" stroke="#56566A" strokeWidth={10} strokeDasharray="30 20" />
      {Array.from({length: 26}, (_, i) => (
        <g key={i} transform={`translate(${80 + rand(i * 3.1) * 640} ${120 + rand(i * 5.7) * 860}) rotate(${rand(i) * 60})`} opacity={0.55}>
          <Art name="bitcoin-coin" h={60 + rand(i * 2.2) * 40} ar={0.981} filter="grayscale(1) brightness(0.5)" />
        </g>
      ))}
      {lineP > 0 && x1 > x0 && (
        <g>
          <line x1={x0} y1={cy0} x2={lerp(x0, x1, lineP)} y2={cy0} stroke={CYAN} strokeWidth={7} strokeDasharray="20 14" strokeLinecap="round" />
          <g opacity={pp(t, T.believed + 0.35, 0.25)}><GlowText text="؟" x={1760} y={cy0} size={130} tone="cyan" id="c09s7-q" /></g>
        </g>
      )}
      {born > 0 && (
        <g transform={`translate(${cx} ${cy0 + Math.sin(t * 2) * 6}) scale(${popRef(born).s})`} opacity={popRef(born).o}>
          <Glow x={0} y={0} r={330} color="#8A8DA6" o={0.45} id="s7c" />
          <Art name="bitcoin-pile" h={360} ar={1.391} filter="grayscale(1) brightness(0.62) contrast(1.1)" />
        </g>
      )}
      <NPill text="حوالي مليون بيتكوين" x={cx} y={cy0 + 270} size={58} kind="white" id="c09s7-p" p={pp(t, T.million - 0.2)} />
    </>
  );
};

// ─── S8 · 616.60 · «ساتوشي ناكاموتو، الشخص اللي محد يعرف وجهه، واختفى من سنين» — the beam finds no face ─────────────
const SAT = {x: 1060, y: 990, s: 1.7};
const HEAD = {x: SAT.x, y: SAT.y - 330 * SAT.s};
const Room: React.FC = () => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#171236" />
    <rect x={0} y={840} width={1920} height={240} fill="#100C26" />
    <line x1={0} y1={840} x2={1920} y2={840} stroke="#2A2456" strokeWidth={6} />
    {Array.from({length: 9}, (_, i) => <line key={i} x1={i * 240} y1={0} x2={i * 240} y2={840} stroke="#1F1944" strokeWidth={4} />)}
  </g>
);
const CalPage: React.FC<{x: number; y: number; rot: number}> = ({x, y, rot}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-70} y={-80} width={140} height={160} rx={12} fill="#F4F1EA" stroke={OUT} strokeWidth={6} />
    <rect x={-70} y={-80} width={140} height={40} rx={12} fill={RED} stroke={OUT} strokeWidth={6} />
    <circle cx={-34} cy={-60} r={7} fill={OUT} /><circle cx={34} cy={-60} r={7} fill={OUT} />
    {[0, 1, 2].map((r) => <rect key={r} x={-50} y={-20 + r * 30} width={100} height={12} rx={6} fill="#D8D2C4" />)}
  </g>
);
export const S8: React.FC<{t: number}> = ({t}) => {
  const vu = ease.inOut(pp(t, T.vanish, 0.75));
  const yCut = lerp(1100, HEAD.y - 160, vu);
  const qmark = pp(t, T.face - 0.05, 0.165);
  return (
    <>
      <SearchBeam t={t} id="c09s8-beam" at={T.s8 + 0.1} src={{x: 2080, y: -220}} dark={0.95}
        path={[{at: T.s8, x: 1750, y: 520, r: 190}, {at: T.name - 0.1, x: SAT.x, y: 660, r: 340}, {at: T.nobody - 0.1, x: SAT.x, y: 660, r: 340}, {at: T.nobody + 0.4, x: HEAD.x, y: HEAD.y + 20, r: 250}]}
        find={{at: T.name, x: SAT.x + 40, y: HEAD.y - 40}}>
        <Room />
        <defs><clipPath id="c09s8-cut"><rect x={0} y={-200} width={1920} height={Math.max(0, yCut + 200)} /></clipPath></defs>
        <g clipPath="url(#c09s8-cut)">
          <StoryPerson x={SAT.x} y={SAT.y} s={SAT.s} t={t} id="c09s8-sat" role="hacker" hat="hood" rim={GREY} prop="none" pose="idle" />
          <GlowText text="؟" x={SAT.x} y={SAT.y - 175 * SAT.s} size={90} tone="grey" id="c09s8-chest" />
        </g>
        {/* he dissolves into falling grey dots, the hood last */}
        {t >= T.vanish && Array.from({length: 46}, (_, i) => {
          const ts = T.vanish + rand(i * 2.7) * 0.75;
          if (t < ts) return null;
          const e = t - ts;
          const y0 = lerp(1100, HEAD.y - 160, ease.inOut(clamp01((ts - T.vanish) / 0.75)));
          return <circle key={i} cx={SAT.x + (rand(i * 4.1) - 0.5) * 300 + (rand(i) - 0.5) * 60 * e} cy={y0 + 260 * e * e + 40 * e} r={7 + rand(i * 6) * 7} fill="#9A9CB4" opacity={1 - clamp01(e / 1.1)} />;
        })}
        {/* calendar pages flutter through the light: years go by */}
        {t >= T.years && Array.from({length: 6}, (_, i) => {
          const e = t - T.years - i * 0.12;
          if (e < 0) return null;
          const x = -200 + e * (900 + rand(i * 3) * 400), y = 380 + rand(i * 7) * 300 + Math.sin(e * 5 + i) * 40;
          return <CalPage key={i} x={x} y={y} rot={e * 160 * (i % 2 ? 1 : -1)} />;
        })}
      </SearchBeam>
      {qmark > 0 && t < T.vanish + 0.6 && (
        <g transform={`translate(${HEAD.x} ${HEAD.y + 10}) scale(${pressIn(qmark).s})`} opacity={pressIn(qmark).o * (1 - pp(t, T.vanish + 0.3, 0.3))}>
          <GlowText text="؟" x={0} y={0} size={160} tone="gold" id="c09s8-face" />
        </g>
      )}
      <NPill text="ساتوشي ناكاموتو" x={SAT.x} y={HEAD.y - 230} size={54} kind="white" id="c09s8-name" p={pp(t, T.name - 0.05) * (1 - pp(t, T.vanish + 0.5, 0.3))} />
    </>
  );
};

// ─── S9 · 621.00 · «ومحفظته ما تحركت… والشركة تحسبها ضايعة.» — the frozen wallet ───────────────────────────────────
const WAL = {x: 1000, y: 560, h: 400};
const Frost: React.FC<{k: number; w: number; h: number}> = ({k, w, h}) => {
  if (k <= 0) return null;
  const corners: [number, number, number][] = [[-w / 2, -h / 2, 45], [w / 2, -h / 2, 135], [w / 2, h / 2, 225], [-w / 2, h / 2, 315]];
  return (
    <g>
      {corners.map(([cx, cy, a], j) => (
        <g key={j} transform={`translate(${cx} ${cy}) rotate(${a})`}>
          {[0, 1, 2, 3, 4].map((b) => {
            const len = 60 + 140 * k * (0.6 + 0.4 * rand(b + j * 5));
            const ang = (b - 2) * 18;
            return (
              <g key={b} transform={`rotate(${ang})`}>
                <line x1={0} y1={0} x2={len} y2={0} stroke="#DDF8FF" strokeWidth={6} strokeLinecap="round" opacity={0.9} />
                <line x1={len * 0.5} y1={0} x2={len * 0.7} y2={-len * 0.18} stroke="#DDF8FF" strokeWidth={4} strokeLinecap="round" />
                <line x1={len * 0.5} y1={0} x2={len * 0.7} y2={len * 0.18} stroke="#DDF8FF" strokeWidth={4} strokeLinecap="round" />
              </g>
            );
          })}
          <circle r={50 * k} fill="#DDF8FF" opacity={0.35} />
        </g>
      ))}
    </g>
  );
};
const StopClock: React.FC<{t: number; x: number; y: number; r: number; stop: number; frost: number}> = ({t, x, y, r, stop, frost}) => {
  const tt = Math.min(t, stop);
  const jolt = t >= stop ? Math.sin((t - stop) * 40) * 6 * Math.exp(-(t - stop) * 8) : 0;
  const a = tt * 540 + jolt;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r + 14} fill={CYAN} opacity={0.18} />
      <circle r={r} fill="#E8EEF8" stroke={OUT} strokeWidth={9} />
      {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-r + 10} x2={0} y2={-r + (i % 3 ? 20 : 30)} stroke={OUT} strokeWidth={i % 3 ? 4 : 7} transform={`rotate(${i * 30})`} />)}
      <line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke={OUT} strokeWidth={9} strokeLinecap="round" transform={`rotate(${a / 12})`} />
      <line x1={0} y1={0} x2={0} y2={-r * 0.78} stroke={RED} strokeWidth={6} strokeLinecap="round" transform={`rotate(${a})`} />
      <circle r={9} fill={OUT} />
      <circle r={r} fill="#DDF8FF" opacity={0.35 * frost} />
    </g>
  );
};
export const S9: React.FC<{t: number}> = ({t}) => {
  const fk = ease.out(pp(t, T.frost, 0.8));
  const [sx, sy] = move(t, T.company, [2200, 250], [1600, 250], 0.55, ease.out);
  cueSfx('swoosh', 'c09s9-scr', t >= T.company && t < T.company + 0.3, 1600, {at: T.company, hit: 0.25});
  const walW = WAL.h * 0.955;
  return (
    <>
      <SearchBeam t={t} id="c09s9-beam" src={{x: 2080, y: -220}} dark={0.92} dust
        path={[{at: T.s9, x: WAL.x + 60, y: WAL.y + 20, r: 430}]}>
        <Room />
        <ellipse cx={WAL.x} cy={WAL.y + WAL.h / 2 + 10} rx={200} ry={26} fill="#000" opacity={0.45} />
        <Glow x={WAL.x} y={WAL.y} r={360} color={CYAN} o={0.5 + 0.2 * fk} id="s9w" />
        <g transform={`translate(${WAL.x} ${WAL.y + Math.sin(t * 1.5) * 5 * (1 - fk)})`}>
          <Art name="cold-wallet" h={WAL.h} ar={0.955} filter={`saturate(${1 - 0.55 * fk}) brightness(${1 + 0.15 * fk})`} />
          <Frost k={fk} w={walW * 0.82} h={WAL.h * 0.82} />
        </g>
        <StopClock t={t} x={1440} y={690} r={88} stop={T.stop} frost={fk} />
      </SearchBeam>
      {/* the company's screen points at it */}
      {t >= T.company && (
        <g>
          <line x1={sx - 160} y1={sy + 110} x2={WAL.x + 150} y2={WAL.y - 140} stroke={CYAN} strokeWidth={6} strokeDasharray="16 12" opacity={pp(t, T.company + 0.4, 0.3)} />
          <DataScreen t={t} x={sx} y={sy} w={300} h={190} on={1} id="c09s9-scr" stand={false} />
        </g>
      )}
      <LostTag t={t} id="c09s9-tag" x={520} y={520} s={0.7} at={T.lost - 0.35} swing={14} title={'بيتكوين\nضايعة'} titleSize={64}
        art={{src: EL('bitcoin-coin'), ar: 0.981, h: 170}}
        stamps={[{text: 'ضايعة', tone: 'red', at: T.lost}]} />
    </>
  );
};

// ─── S10 · 624.08 · «لو حسبناها بسعر اليوم، تطلع تقريبًا بين 180 و285 مليار دولار.» — the price ───────────────────
export const S10: React.FC<{t: number}> = ({t}) => {
  const burst = T.s10 + 0.42;
  const wq = 1 - pp(t, burst, 0.2);
  const thaw = 1 - pp(t, T.s10, 0.35);
  const shake = t < burst ? Math.sin(t * 70) * 6 * pp(t, T.s10 + 0.1, 0.2) : 0;
  return (
    <>
      <NightSky t={t} id="c09s10-sky" />
      <Rays t={t} id="c09s10-rays" x={600} y={540} tone="gold" />
      <Bokeh t={t} n={22} color="#FFC928" seed={9} />
      {wq > 0 && (
        <g transform={`translate(${600 + shake} 540) scale(${1 + 0.4 * (1 - wq)})`} opacity={wq}>
          <Art name="cold-wallet" h={320} ar={0.955} />
          <g opacity={thaw}><Frost k={1} w={250} h={260} /></g>
        </g>
      )}
      <RevealRing t={t} at={burst + 0.1} x={600} y={540} r={330} color="#FFB13D" />
      <HeroObject t={t} at={burst} src={EL('bitcoin-pile')} ar={1.391} x={600} y={540} h={440} glow="#FFB13D" enter="rise" id="c09s10-pile" />
      <NPill text="بسعر اليوم" x={600} y={850} size={50} kind="cyan" id="c09s10-today" p={pp(t, T.today - 0.1)} />
      <CountNumber t={t} at={T.n180} value="180" x={1330} y={300} size={150} tone="white" id="c09s10-180" />
      <CountNumber t={t} at={T.n285} value="285" x={1330} y={540} size={180} tone="gold" dur={1.38} id="c09s10-285" />
      <WordPop t={t} id="c09s10-wp" y={790} size={80} right={1330 + 380}
        words={[{w: 'بين', at: T.billion - 0.25}, {w: '180', at: T.billion - 0.18}, {w: 'و285', at: T.billion - 0.1}, {w: 'مليار', at: T.billion, tone: 'gold'}, {w: 'دولار', at: T.dollar}]} />
    </>
  );
};

// ─── S11 · 630.60 · «يعني أكبر من كنز سان هوزيه بأضعاف» — the new champion ─────────────────────────────────────────
const BT11 = slotsAt(T.bitcoin).get('bitcoin') as Slot;
const SJ11 = slotsAt(T.bitcoin).get('sanjose') as Slot;
export const S11: React.FC<{t: number}> = ({t}) => {
  const flash = t >= T.sanjose ? Math.exp(-(t - T.sanjose) / 0.18) : 0;
  cueSfx('ding', 'c09s11-sj', t >= T.sanjose && t < T.sanjose + 0.3, SJ11.x, {at: T.sanjose, hit: 0.03});
  return (
    <>
      <NightSky t={t} id="c09s11-sky" />
      <Board t={t} id="c09s11" zt={ZB + 0.04 * ease.inOut(pp(t, T.s11, 2.3))}>
        <SanJoseTag t={t} s={slotsAt(t).get('sanjose') as Slot} id="c09s11-sjtag" />
        {flash > 0.01 && (
          <rect x={SJ11.x - SJ11.w / 2 - 10} y={BASE - SJ11.h - 10} width={SJ11.w + 20} height={SJ11.h + 10} rx={14} fill="#FFFFFF" opacity={0.55 * flash} stroke="#FFFFFF" strokeWidth={10} />
        )}
        <LostTag t={t} id="c09s11-btag" x={BT11.x + 640} y={300} s={0.45} at={T.bitcoin + 0.15} swing={10} title={'بيتكوين\nضايعة'} titleSize={64}
          art={{src: EL('bitcoin-coin'), ar: 0.981, h: 170}} stamps={[{text: 'ضايعة', tone: 'red', at: T.lost}]}
          fly={{at: T.bitcoin + 0.5, x: BT11.x, y: BASE - BT11.h * 0.4, s: 0.3, dur: 0.6}} />
        <Times t={t} />
      </Board>
    </>
  );
};

/** the bitcoin tag as it hangs on its podium after S11 */
const BitcoinTag: React.FC<{t: number; s: Slot; id: string}> = ({t, s, id}) => (
  <LostTag t={t} id={id} x={s.x} y={BASE - s.h * 0.4} s={0.3} string={70} swing={4} title={'بيتكوين\nضايعة'} titleSize={64}
    art={{src: EL('bitcoin-coin'), ar: 0.981, h: 170}} stamps={[{text: 'ضايعة', tone: 'red', at: T.lost}]} />
);

// ─── S12 · 632.90 · «وما تحتاج غواصة، ولا خريطة، ولا محكمة. كل اللي تحتاجه… كم حرف ورقم. بس محد يعرفها.» ─────────────
const KIT = [
  {x: 1500, at: T.rov - 0.12, x2: T.rov + 0.34, el: 'rov'},
  {x: 960, at: T.map - 0.12, x2: T.map + 0.31, el: 'map'},
  {x: 420, at: T.court - 0.12, x2: T.court + 0.31, el: 'gavel'},
];
const KEY_CH = ['7', '3', '●', '9', '1', '●', '4', '8', '0', '●', '6', '2', '5', '●', '9', '1'];
/** the key capsule: types left → right, then every character FLIPS to ● (right → left ripple, glitch) and the glow dies */
const FlipKey: React.FC<{t: number; x: number; y: number; capAt: number; typeAt: number; speed: number; flipAt: number; greyAt: number; size?: number}> = ({
  t, x, y, capAt, typeAt, speed, flipAt, greyAt, size = 62,
}) => {
  if (t < capAt) return null;
  const n = KEY_CH.length, cw = size * 0.7;
  const W = n * cw + size * 1.3, Hh = size * 1.28 + size * 0.9;
  const q = popRef(pp(t, capAt));
  cueSfx('popup', 'c09s12-cap', t >= capAt && t < capAt + 0.3, x, {at: capAt, hit: 0.125});
  cueSfx('typing', 'c09s12-type', t >= typeAt && t < typeAt + n / speed, x, {at: typeAt, sustain: true, gain: 0.8});
  cueSfx('glitch', 'c09s12-flip', t >= flipAt && t < flipAt + 0.3, x, {at: flipAt, hit: 0.05});
  const gk = ease.inOut(pp(t, greyAt, 0.5));
  const shown = Math.min(n, Math.floor((t - typeAt) * speed) + (t >= typeAt ? 1 : 0));
  const done = pp(t, typeAt + n / speed, 0.4);
  const glitch = t >= flipAt && t < flipAt + 0.35;
  const ink = mixH('#E6FBFF', '#9A9AAE', gk), glowC = mixH(CYAN, '#4A4A5E', gk), rim = mixH('#9BEBFF', '#6A6A7E', gk);
  return (
    <g transform={`translate(${x} ${y}) scale(${q.s})`} opacity={q.o}>
      <defs>
        <linearGradient id="c09k-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mixH('#1E1848', '#26263A', gk)} /><stop offset="1" stopColor={mixH('#0A0720', '#111118', gk)} /></linearGradient>
        <filter id="c09k-gl" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation={size * 0.45} /></filter>
      </defs>
      <rect x={-W / 2} y={-Hh / 2} width={W} height={Hh} rx={Hh / 2} fill={glowC} opacity={(0.45 + 0.3 * done) * (1 - gk * 0.75)} filter="url(#c09k-gl)" />
      <rect x={-W / 2} y={-Hh / 2} width={W} height={Hh} rx={Hh / 2} fill="url(#c09k-b)" stroke={OUT} strokeWidth={size * 0.16} />
      <rect x={-W / 2 + size * 0.14} y={-Hh / 2 + size * 0.14} width={W - size * 0.28} height={Hh - size * 0.28} rx={Hh / 2 - size * 0.14} fill="none" stroke={rim} strokeWidth={size * 0.06} opacity={0.8} />
      <path d={`M${-W / 2 + size * 0.8} ${-Hh / 2 + size * 0.32} H${W / 2 - size * 1.6}`} stroke="#FFFFFF" strokeWidth={size * 0.07} strokeLinecap="round" opacity={0.3} />
      {KEY_CH.map((c, i) => {
        if (i >= shown) return null;
        const lx = -((n - 1) * cw) / 2 + i * cw;
        const pr = pressIn((t - (typeAt + i / speed)) / 0.12);
        // flip: the RIGHTMOST character first (Arabic reading order), 0.3 s ripple to the left
        const fAt = flipAt + 0.3 * ((n - 1 - i) / (n - 1));
        const fu = clamp01((t - fAt) / 0.14);
        const sx = Math.abs(Math.cos(Math.PI * fu));
        const dot = c === '●' || fu >= 0.5;
        const jx = glitch ? (rand(i * 3.3 + Math.floor(t * 30)) - 0.5) * 14 : 0;
        return (
          <g key={i} transform={`translate(${lx + jx} 0) scale(${pr.s * Math.max(0.05, sx)} ${pr.s})`} opacity={pr.o}>
            <circle r={size * 0.32} fill={glowC} opacity={0.35 * (1 - gk)} />
            {dot
              ? <circle r={size * 0.17} fill={ink} stroke={OUT} strokeWidth={size * 0.05} />
              : <text x={0} y={size * 0.04} fontSize={size} fontFamily={nightFont()} fontWeight={800} textAnchor="middle" dominantBaseline="central" fill={ink} stroke={OUT} strokeWidth={size * 0.1} strokeLinejoin="round" paintOrder="stroke">{c}</text>}
          </g>
        );
      })}
      {t >= typeAt && shown < n && Math.floor(t * 6) % 2 === 0 && <rect x={-((n - 1) * cw) / 2 + shown * cw - 3} y={-size * 0.42} width={6} height={size * 0.84} fill={rim} />}
      {t >= capAt && t < typeAt && Math.floor(t * 4) % 2 === 0 && <rect x={-((n - 1) * cw) / 2 - 3} y={-size * 0.42} width={6} height={size * 0.84} fill={rim} />}
    </g>
  );
};
export const S12: React.FC<{t: number}> = ({t}) => {
  const fall = T.need - 0.12;
  const shrink = ease.inOut(pp(t, fall, 0.6));
  const z = 1 + 0.3 * ease.inOut(pp(t, T.num, 0.7));
  const qp = pp(t, T.knows, 0.165);
  return (
    <>
      <NightSky t={t} id="c09s12-sky" />
      <g transform={zoomAt(960, 560, z)}>
        <GridFloor id="c09s12-floor" t={t} />
        <Glow x={960} y={540} r={lerp(1000, 420, shrink)} color={shrink > 0.5 ? CYAN : '#7A3FE0'} o={lerp(0.4, 0.3, shrink)} id="s12v" />
        {KIT.map((k, i) => {
          const fo = flyOut(t, fall + i * 0.06, 0, 1);
          if (fo.o <= 0 || t < k.at) return null;
          const xq = pp(t, k.x2, 0.165);
          return (
            <g key={i} transform={`translate(${fo.dx} ${fo.dy})`} opacity={fo.o}>
              {k.el === 'rov' && <HeroObject t={t} at={k.at} src={EL('deep-sea-rov')} ar={1.342} x={k.x} y={500} h={300} glow={CYAN} id="c09s12-rov" />}
              {k.el === 'map' && <HeroObject t={t} at={k.at} draw={(h) => <StoryPropIcon prop="map" s={h / 112} y={(46 * h) / 112} />} ar={1.32} x={k.x} y={500} h={280} glow={GOLD} id="c09s12-map" />}
              {k.el === 'gavel' && <HeroObject t={t} at={k.at} src={EL('judge-gavel')} ar={1.226} x={k.x} y={500} h={300} glow="#FFA53D" id="c09s12-gavel" />}
              {xq > 0 && (
                <g transform={`translate(${k.x} 500) scale(${pressIn(xq).s})`} opacity={pressIn(xq).o}>
                  <path d="M-150 -150 L150 150 M150 -150 L-150 150" stroke={OUT} strokeWidth={56} strokeLinecap="round" />
                  <path d="M-150 -150 L150 150 M150 -150 L-150 150" stroke={RED} strokeWidth={36} strokeLinecap="round" />
                </g>
              )}
            </g>
          );
        })}
        <FlipKey t={t} x={960} y={560} capAt={T.need + 0.1} typeAt={T.few} speed={19} flipAt={T.noOne} greyAt={T.knows} />
        {qp > 0 && (
          <g transform={`translate(960 330) scale(${pressIn(qp).s})`} opacity={pressIn(qp).o}>
            <GlowText text="؟" x={0} y={0} size={170} tone="gold" id="c09s12-q" />
          </g>
        )}
      </g>
    </>
  );
};

// ─── S13 · 639.76 · «وهنا ممكن تقول: خلاص، وصلنا. 285 مليار، ما في أغلى من كذا. بس أغلى شي ضاع…» ───────────────────
const BT13 = slotsAt(642).get('bitcoin') as Slot;
const MYS = (() => {
  const s = slotsAt(T.baghdad + 0.6).get('baghdad') as Slot;
  const oh = Math.min(230, 0.62 * MAXH + 40);
  return toScreen(T.whole, s.x, BASE - s.h * 0.55 - oh / 2, ZB + 0.04);
})();
export const S13: React.FC<{t: number}> = ({t}) => {
  const tilt = ease.inOut(pp(t, T.whole, 0.6));
  const glow = t >= T.n285b ? Math.sin(Math.PI * clamp01((t - T.n285b) / 0.8)) : 0;
  return (
    <>
      <NightSky t={t} id="c09s13-sky" />
      <g transform={camC(lerp(960, MYS[0], 0.35 * tilt), lerp(540, MYS[1] + 60, tilt), 1 + 0.1 * tilt)}>
        <Board t={t} id="c09s13" zt={ZB + 0.04 * ease.inOut(pp(t, T.s13, 8))}>
          <SanJoseTag t={t} s={slotsAt(t).get('sanjose') as Slot} id="c09s13-sjtag" />
          <BitcoinTag t={t} s={slotsAt(t).get('bitcoin') as Slot} id="c09s13-btag" />
          <Times t={t} />
          {glow > 0.01 && t < T.baghdad && <ellipse cx={BT13.x} cy={BASE - BT13.h / 2} rx={BT13.w * 0.9} ry={BT13.h * 0.8} fill={GOLD} opacity={0.22 * glow} />}
          {t < T.baghdad && <PillPulse t={t} at={T.n285b} id="c09s13-pulse" c={entry('bitcoin')} s={BT13} />}
        </Board>
      </g>
      <SayBubble t={t} at={T.done} id="c09s13-bub" x={340} y={500} tx={220} ty={640} size={64} out={T.but}
        lines={[[{w: 'خلاص،'}, {w: 'وصلنا!'}]]} />
      <WordPop t={t} id="c09s13-wp" y={930} size={88} right={1600} out={T.but + 0.05}
        words={[{w: 'ما', at: T.aghla - 0.3}, {w: 'في', at: T.aghla - 0.15}, {w: 'أغلى', at: T.aghla, tone: 'gold'}, {w: 'من', at: T.aghla + 0.3}, {w: 'كذا', at: T.aghla + 0.45}]} />
    </>
  );
};

// ─── S14 · 647.76 · «مو ذهب، ولا ألماس، ولا بيتكوين» ───────────────────────────────────────────────────────────────
const NOTS = [
  {x: 1500, at: T.s14 - 0.1, x2: T.gold, label: 'ذهب', art: 'gold-bars', ar: 1.445, h: 160, glow: GOLD},
  {x: 960, at: T.dia - 0.5, x2: T.dia, label: 'ألماس', art: 'yellow-diamond', ar: 1.245, h: 170, glow: '#FFE066'},
  {x: 420, at: T.btc - 0.55, x2: T.btc, label: 'بيتكوين', art: 'bitcoin-coin', ar: 0.981, h: 200, glow: '#FFB13D'},
];
export const S14: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="c09s14-sky" />
    <GridFloor id="c09s14-floor" t={t} />
    <g transform={`translate(960 190)`} opacity={0.3}>
      <Art name="closed-manuscript" h={200} ar={1.151} filter="brightness(0)" />
      <GlowText text="؟" x={0} y={0} size={110} tone="gold" id="c09s14-q" />
    </g>
    {NOTS.map((n, i) => {
      if (t < n.at) return null;
      const q = popRef(pp(t, n.at));
      const xq = pp(t, n.x2, 0.165);
      const dim = pp(t, n.x2, 0.4);
      cueSfx('popup', `c09s14-in${i}`, t >= n.at && t < n.at + 0.3, n.x, {at: n.at, hit: 0.125});
      return (
        <g key={i}>
          <g transform={`translate(${n.x} 500) scale(${q.s})`} opacity={q.o}>
            <circle r={176} fill={n.glow} opacity={0.2 * (1 - 0.6 * dim)} />
            <circle r={150} fill="#1A1440" stroke={OUT} strokeWidth={12} />
            <circle r={138} fill="none" stroke={mixH(n.glow, GREY, dim)} strokeWidth={6} />
            <g style={{filter: `grayscale(${0.8 * dim}) brightness(${1 - 0.35 * dim})`}}><Art name={n.art} h={n.h} ar={n.ar} y={Math.sin(t * 1.6 + i) * 5} /></g>
            {xq > 0 && (
              <g transform={`scale(${pressIn(xq).s})`} opacity={pressIn(xq).o}>
                <path d="M-100 -100 L100 100 M100 -100 L-100 100" stroke={OUT} strokeWidth={46} strokeLinecap="round" />
                <path d="M-100 -100 L100 100 M100 -100 L-100 100" stroke={RED} strokeWidth={28} strokeLinecap="round" />
              </g>
            )}
          </g>
          <NPill text={n.label} x={n.x} y={735} size={58} kind="white" id={`c09s14-l${i}`} p={pp(t, n.at + 0.1)} />
        </g>
      );
    })}
  </>
);

// ─── S15 · 650.70 · «وما ضاع في أمريكا ولا في أوروبا. ضاع قريب منا… في بغداد.» ──────────────────────────────────────
const REG: [[number, number], [number, number]] = [[-125, 0], [65, 62]];
const ALL = ['W. Sahara', 'United States of America', 'Canada', 'Greenland', 'Iceland', 'Norway', 'Sweden', 'Finland', 'Russia', 'Kazakhstan', 'Uzbekistan', 'Afghanistan', 'Pakistan',
  'Somalia', 'Kenya', 'Sudan', 'Chad', 'Haiti', 'Dominican Rep.', 'Bahamas', 'Mexico', 'Colombia', 'Panama', 'Costa Rica', 'Nicaragua', 'Honduras', 'El Salvador', 'Guatemala', 'Belize',
  'Venezuela', 'Guyana', 'Suriname', 'Puerto Rico', 'Jamaica', 'Cuba', 'Senegal', 'Mali', 'Mauritania', 'Benin', 'Niger', 'Nigeria', 'Cameroon', 'Togo', 'Ghana', "Côte d'Ivoire",
  'Guinea', 'Guinea-Bissau', 'Liberia', 'Sierra Leone', 'Burkina Faso', 'Central African Rep.', 'Eq. Guinea', 'Israel', 'Lebanon', 'Palestine', 'Gambia', 'Tunisia', 'Algeria', 'Jordan',
  'United Arab Emirates', 'Qatar', 'Kuwait', 'Iraq', 'Oman', 'Turkmenistan', 'Iran', 'Syria', 'Armenia', 'Turkey', 'Azerbaijan', 'Georgia', 'Eritrea', 'Yemen', 'Saudi Arabia',
  'N. Cyprus', 'Cyprus', 'Morocco', 'Egypt', 'Libya', 'Ethiopia', 'Djibouti', 'Somaliland', 'Uganda', 'S. Sudan', 'Trinidad and Tobago'];
const EUROPE = ['France', 'Germany', 'Spain', 'Portugal', 'Italy', 'United Kingdom', 'Ireland', 'Belgium', 'Netherlands', 'Luxembourg', 'Switzerland', 'Austria', 'Poland', 'Czechia',
  'Slovakia', 'Hungary', 'Slovenia', 'Croatia', 'Bosnia and Herz.', 'Serbia', 'Montenegro', 'Kosovo', 'Albania', 'Macedonia', 'Greece', 'Bulgaria', 'Romania', 'Moldova', 'Ukraine',
  'Belarus', 'Lithuania', 'Latvia', 'Estonia', 'Denmark'];
const NEAR = ['Saudi Arabia', 'Iraq', 'Kuwait', 'United Arab Emirates', 'Qatar', 'Oman', 'Yemen', 'Jordan', 'Syria'];
const PJ = nightProj(REG, 1920, 1080, 0, 0);
const BGD = PJ(44.4, 33.3);
/** glow k: 0 → lit (white) → power-down; returns {lit, dark} */
const powerDown = (t: number, at: number) => {
  const on = ease.out(pp(t, at - 0.1, 0.2));
  const off = t < at + 0.45 ? 0 : clamp01((t - at - 0.45) / 0.25);
  const flick = t >= at + 0.3 && t < at + 0.5 ? (Math.floor(t * 40) % 2 ? 0.3 : 1) : 1;
  return {lit: on * (1 - off) * flick, dark: off};
};
export const S15: React.FC<{t: number}> = ({t}) => {
  const fly = ease.inOut(pp(t, T.near, 1.0));
  const z = lerp(1, 2.3, fly);
  const cx = lerp(960, BGD[0] - 60, fly), cy = lerp(560, BGD[1] + 20, fly);
  const us = powerDown(t, T.usa), eu = powerDown(t, T.europe);
  const warm = ease.out(pp(t, T.minna, 0.4));
  const pin = pp(t, T.bag - 0.05, 0.3);
  const sx = 960 + z * (BGD[0] - cx), sy = 540 + z * (BGD[1] - cy);
  cueSfx('toggle', 'c09s15-usa', t >= T.usa + 0.45 && t < T.usa + 0.75, 400, {at: T.usa + 0.45, hit: 0.05});
  cueSfx('toggle', 'c09s15-eu', t >= T.europe + 0.45 && t < T.europe + 0.75, 1000, {at: T.europe + 0.45, hit: 0.05});
  const ring = (t - T.bag) % 1.2;
  return (
    <>
      <NightSky t={t} id="c09s15-sky" />
      <g transform={camC(cx, cy, z)}>
        <NightMap t={t} id="c09s15-map" mode="neon" neon="#3A6FD8" region={REG} min={3}
          areas={[{countries: ALL, fill: '#0A1238'}, {countries: EUROPE, fill: '#0A1238'}]} />
        <g opacity={us.lit}><NightMap t={t} id="c09s15-us" mode="neon" neon="#FFFFFF" region={REG} min={3} areas={[{countries: ['United States of America'], fill: '#5A6FA8'}]} /></g>
        <g opacity={0.7 * us.dark}><NightMap t={t} id="c09s15-usd" mode="neon" neon="#141A30" region={REG} min={3} areas={[{countries: ['United States of America'], fill: '#04060F'}]} /></g>
        <g opacity={eu.lit}><NightMap t={t} id="c09s15-eu" mode="neon" neon="#FFFFFF" region={REG} min={3} areas={[{countries: EUROPE, fill: '#5A6FA8'}]} /></g>
        <g opacity={0.7 * eu.dark}><NightMap t={t} id="c09s15-eud" mode="neon" neon="#141A30" region={REG} min={3} areas={[{countries: EUROPE, fill: '#04060F'}]} /></g>
        <g opacity={0.75 * warm}><NightMap t={t} id="c09s15-near" mode="neon" neon={GOLD} region={REG} min={3} areas={[{countries: NEAR, fill: '#5A4210'}]} /></g>
      </g>
      {pin > 0 && (
        <g>
          <ellipse cx={sx} cy={sy} rx={40 + 120 * ease.out(ring / 1.2)} ry={(40 + 120 * ease.out(ring / 1.2)) * 0.6} fill="none" stroke={GOLD} strokeWidth={6} opacity={0.8 * (1 - ring / 1.2)} />
          <Glow x={sx} y={sy} r={260} color={GOLD} o={0.5 * pin} id="s15b" />
          {(() => {
            const py = sy - 260 * (1 - ease.in(pin));
            return (
              <g transform={`translate(${sx} ${py})`}>
                <ellipse cx={0} cy={4} rx={30} ry={9} fill="#000" opacity={0.4} />
                <path d="M0 0 C-14 -30 -44 -52 -44 -86 A44 44 0 0 1 44 -86 C44 -52 14 -30 0 0 Z" fill={GOLD} stroke={OUT} strokeWidth={7} />
                <circle cx={0} cy={-86} r={16} fill="#7A4A00" />
              </g>
            );
          })()}
          <g transform={`translate(${sx} ${sy - 260 - 30 * ease.out(pp(t, T.bag + 0.1, 0.4))})`} opacity={pp(t, T.bag + 0.1, 0.3)}>
            <Art name="closed-manuscript" h={240} ar={1.151} filter="brightness(0)" />
            <GlowText text="؟" x={0} y={0} size={100} tone="gold" id="c09s15-q" />
          </g>
        </g>
      )}
      <NPill text="بغداد" x={sx + 230} y={sy - 40} size={60} kind="gold" id="c09s15-pill" p={pp(t, T.bag + 0.05)} />
      {t >= T.bag && Array.from({length: 6}, (_, j) => {
        const e = t - T.bag;
        if (e > 1.2) return null;
        const a = (j / 6) * Math.PI * 2, d = 200 * ease.out(clamp01(e / 0.6));
        return <Sparkle key={j} x={sx + Math.cos(a) * d} y={sy - 100 + Math.sin(a) * d} r={20 * (1 - e / 1.2)} o={1 - e / 1.2} color="#FFE7A0" />;
      })}
    </>
  );
};
