// Custom shots for C11 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C11 · 713.22–764.94 · «الشي اللي ما يرجع» — the tags are re-read on the board → things that wait (the wreck) → the book
// nobody can find (the black Tigris) → ★ the key string drips into the river and one gold light rises: «دايم كان معلومة»
// → bitcoin has a price, Baghdad never will → AZTIKA from behind → the CTA (last shot, holds 5 s).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, lerp, noise1, phaseOf, popRef, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, GridFloor, NightSky, NPill, RevealRing, Sparkle, WordPop, textWidth} from '../../../kit/night';
import {Bokeh, Flash, HeroObject, NeonSign, Rays, Stamp} from '../../../kit/night-fx';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {MarkPill} from '../../../kit/night-data';
import {CtaBoard} from '../../../kit/night-cta';
import {Contender, PodiumGame} from '../../../kit/night-game';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {KeyString, LostTag} from '../shared';
import type {LostStamp} from '../shared';
import board from '../../../../videos/ar-lost-treasures/board.json';

const SLUG = 'ar-lost-treasures';
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const BG = (n: string) => `${SLUG}/bg/${n}.jpg`;
const AR = {gold: 1.445, diamond: 1.245, manuscript: 1.151, helmet: 0.856, gavel: 1.226, pile: 1.391, pen: 1.321};
const GOLD = '#FCC018', CYAN = '#57D9FA';

const T = {
  // S1 · recap on the board
  open: 713.22,     // «خلنا»
  narja: 713.63,    // «نرجع شوي»
  egg: 714.36,      // «بيضة قيمتها»
  n33: 715.38,      // «33 مليون…»
  eggBack: 716.54,  // «رجعت»
  diamond: 716.91,  // «ألماسة»
  n100: 718.48,     // «100 سنة…»
  diaBack: 719.14,  // «رجعت»
  // S2
  ship: 719.72,     // «سفينة فيها»
  n20: 720.84,      // «20 مليار…»
  found: 721.76,    // «لقيناها»
  // S3
  hatta: 722.58,    // «وحتى الحارد ديسك»
  howells: 724.0,   // «هاولز»
  maybe1: 724.42,   // «يمكن،»
  maybe2: 725.67,   // «بس يمكن،»
  day: 726.72,      // «يطلع يوم»
  // S4 · the wreck
  s4: 727.26,       // «لأن الذهب يصبر»
  gold: 727.51,     // «الذهب»
  patient1: 728.04, // «يصبر»
  dia: 728.42,      // «والألماس»
  patient2: 729.18, // «يصبر»
  iron: 729.68,     // «والحديد يقعد تحت البحر»
  n300: 731.38,     // «300 سنة»
  wait: 732.42,     // «وينتظر»
  down: 733.38,     // «أحد ينزل له»
  // S5 · the black Tigris
  s5: 733.88,       // «بس الكتاب اللي انمحى…»
  book: 734.22,     // «الكتاب»
  erased: 734.86,   // «انمحى»
  device: 735.53,   // «جهاز»
  finds: 736.08,    // «يلقاه»
  diver: 736.83,    // «غواص»
  toHim: 737.75,    // «ينزل له»
  court: 738.3,     // «محكمة»
  returns: 738.92,  // «ترجعه»
  // S6 · board, bitcoin
  s6: 739.4,        // «وإذا فكرت فيها»
  bitcoin: 740.8,   // «البيتكوين»
  hundreds: 742.2,  // «بمئات المليارات»
  // S7 · ★ thesis
  s7: 743.5,        // «وش هي أصلًا؟»
  info: 744.58,     // «معلومة»
  harf: 745.54,     // «كم حرف ورقم»
  forgot: 746.74,   // «ونسيناها»
  yani: 747.64,     // «يعني»
  aghla: 747.93,    // «أغلى»
  shay: 748.46, daa: 748.64, fi: 748.98, tarikh: 749.08,
  daym: 749.52,     // «دايم»
  kan: 749.93,      // «كان»
  info2: 750.32,    // «معلومة» — PAYOFF
  // S8 · the new rule
  s8: 750.96,       // «بس الفرق إن البيتكوين»
  btc2: 751.76,     // «البيتكوين»
  price: 753.24,    // «نعرف كم سعرها»
  baghdad: 753.68,  // «وبغداد ضيّعت»
  infos: 755.06,    // «معلومات…»
  put: 756.64,      // «يحط لها»
  si3r: 757.06,     // «سعر»
  // S9 · sign-off
  s9: 757.4,        // «وإلى هنا»
  ends: 758.2,      // «يخلص مقطعنا»
  // S10 · CTA
  s10: 759.38,      // «إذا عجبك المقطع»
  like: 761.28,     // «اللايك»
  sub: 761.76,      // «واشترك»
  bell: 762.4,      // «في القناة»
  salam: 764.0,     // «سلام»
};

// ─── small helpers ───────────────────────────────────────────────────────────────────────────────────────────────────
const pp = (t: number, a: number, d: number) => clamp01((t - a) / d);
/** fades 1 → 0 from `a` over d */
const outF = (t: number, a: number, d = 0.3) => 1 - ease.inOut(pp(t, a, d));
type Cam = {fx: number; fy: number; z: number};
const camStr = (c: Cam) => `translate(960 540) scale(${c.z}) translate(${-c.fx} ${-c.fy})`;
const toScr = (c: Cam, wx: number, wy: number): [number, number] => [960 + c.z * (wx - c.fx), 540 + c.z * (wy - c.fy)];
/** keyframed camera, eased in and out between keys, held before/after */
const camKeys = (t: number, keys: ({at: number} & Cam)[]): Cam => {
  let i = 0;
  while (i < keys.length - 1 && t >= keys[i + 1].at) i++;
  const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)];
  const k = b === a || t <= a.at ? 0 : ease.inOut(clamp01((t - a.at) / Math.max(0.001, b.at - a.at)));
  return {fx: lerp(a.fx, b.fx, k), fy: lerp(a.fy, b.fy, k), z: lerp(a.z, b.z, k)};
};
/** right edge for a centred Arabic WordPop line */
const wpRight = (ws: string[], size: number) => 960 + (ws.reduce((s, w) => s + textWidth(w, size), 0) + size * 0.2 * (ws.length - 1)) / 2;
/** a cut-out PNG centred at (x, y), h tall */
const Art: React.FC<{src: string; x: number; y: number; h: number; ar: number; filter?: string; o?: number}> = ({src, x, y, h, ar, filter, o = 1}) => {
  const w = h * ar;
  return (
    <foreignObject x={x - w / 2 - 20} y={y - h / 2 - 20} width={w + 40} height={h + 40} opacity={o}>
      <Img src={staticFile(src)} style={{position: 'absolute', left: 20, top: 20, width: w, height: h, filter}} />
    </foreignObject>
  );
};
/** soft radial glow (screen blend) */
const Glow: React.FC<{id: string; x: number; y: number; r: number; color: string; o: number; ry?: number}> = ({id, x, y, r, color, o, ry}) => {
  if (o <= 0.005) return null;
  const g = uid('c11gl', id);
  return (
    <g style={{mixBlendMode: 'screen'}}>
      <defs>
        <radialGradient id={g}>
          <stop offset="0" stopColor={color} stopOpacity={0.9} />
          <stop offset="0.45" stopColor={color} stopOpacity={0.35} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${g})`} opacity={o} />
    </g>
  );
};

// ─── the board (videos/ar-lost-treasures/board.json — never copied by hand) ─────────────────────────────────────────
const BOARD = (board.entries as unknown as (Contender & {twist?: boolean})[]).map((e) => (e.twist ? {...e, color: 'gold' as const} : e));
const BP = {entries: BOARD as Contender[], recapAt: board.recapAt};
const BASE = 836;
type Slot = {x: number; h: number; w: number; rank: number};
/** the recap row exactly as PodiumGame lays it out (x0 − 120, maxH × 0.95, every contender visible) */
const RECAP: Map<string, Slot> = (() => {
  const x0 = 640, maxH = 290 * 0.95, right = 1920 - 60;
  const sorted = [...BOARD].sort((a, b) => b.value - a.value);
  const vmax = sorted[0].value, n = sorted.length;
  let k = 1;
  for (let tries = 0; tries < 8; tries++) {
    let x = x0, ok = true;
    for (let r = 0; r < n; r++) {
      const h = Math.max(16, maxH * k * Math.pow(sorted[r].value / vmax, 0.35));
      const w = (0.42 * maxH + 0.38 * h) * Math.sqrt(k);
      if (r > 0) x += w / 2;
      if (x + w / 2 > right) ok = false;
      x += w / 2 + 70 * k;
    }
    if (ok) break;
    k *= 0.88;
  }
  const m = new Map<string, Slot>();
  let x = x0;
  sorted.forEach((c, r) => {
    const h = Math.max(16, maxH * k * Math.pow(c.value / vmax, 0.35));
    const w = (0.42 * maxH + 0.38 * h) * Math.sqrt(k);
    if (r > 0) x += w / 2;
    m.set(c.id, {x, h, w, rank: r});
    x += w / 2 + 70 * k;
  });
  return m;
})();
const slot = (id: string) => RECAP.get(id) as Slot;
const entry = (id: string) => BOARD.find((c) => c.id === id) as Contender;
const objH = (s: Slot) => Math.max(40, Math.min(230, 38 + 0.62 * s.h));
const objY = (s: Slot) => BASE - s.h - objH(s) / 2 - 12;
const pillY = (s: Slot) => BASE - s.h - objH(s) - 52 - (s.rank % 2 === 1 ? 96 : 0);

/** the board world (floor + recap row) — draw inside a camera transform */
const BoardWorld: React.FC<{t: number; id: string; children?: React.ReactNode; under?: React.ReactNode}> = ({t, id, children, under}) => (
  <g>
    <GridFloor id={`${id}-floor`} t={t} wide />
    {under}
    <PodiumGame t={t} id="board" {...BP} />
    {children}
  </g>
);

// every contender's lost tag, as each chapter left it
type TagDef = {id: string; title: string; year?: string; stamps: LostStamp[]};
const TAGS: TagDef[] = [
  {id: 'egg', title: 'بيضة فابرجيه', stamps: [{text: 'ضايعة', tone: 'red', at: 0}, {text: 'رجعت ✔', tone: 'green', at: T.eggBack}]},
  {id: 'diamond', title: 'الألماسة الفلورنسية', stamps: [{text: 'ضايعة', tone: 'red', at: 0}, {text: 'رجعت ✔', tone: 'green', at: T.diaBack}]},
  {id: 'amber', title: 'الغرفة الكهرمانية', stamps: [{text: 'ضايعة', tone: 'red', at: 0}]},
  {id: 'howells', title: 'جيمس هاولز', year: '2013', stamps: [{text: 'ضايع', tone: 'red', at: 0}, {text: 'يمكن', tone: 'gold', at: T.maybe1}]},
  {id: 'throne', title: 'عرش الطاووس', stamps: [{text: 'ضاع ✖', tone: 'red', at: 0}]},
  {id: 'flor', title: 'فلور دي لا مار', stamps: [{text: 'ضايعة', tone: 'red', at: 0}]},
  {id: 'sanjose', title: 'سان خوسيه', year: '1708', stamps: [{text: 'ضايعة', tone: 'red', at: 0}, {text: 'لقيناها', tone: 'cyan', at: T.found}]},
  {id: 'bitcoin', title: 'بيتكوين\nضايعة', stamps: [{text: 'ضايعة', tone: 'red', at: 0}]},
];
const tagArt = (id: string, h = 170) => {
  const c = entry(id);
  return {src: c.src as string, ar: c.ar ?? 1, h};
};
const SMALL = 0.12; // a hanging tag's scale on the board
const smallTagPos = (id: string): [number, number] => {
  const s = slot(id);
  return [s.x + s.w * 0.3, BASE + 26];
};
/** re-read windows: the tag swings forward at `in`, back at `out` */
const RE: Record<string, {in: number; out: number}> = {
  egg: {in: T.egg + 0.05, out: T.diamond},
  diamond: {in: T.diamond + 0.25, out: T.ship},
  sanjose: {in: T.ship + 0.25, out: T.hatta},
  howells: {in: T.howells - 0.1, out: 999},
};
const FRONT: [number, number] = [1430, 450];
const FRONT_S = 0.68;
const fwdK = (t: number, id: string) => {
  const r = RE[id];
  if (!r) return 0;
  return ease.inOut(pp(t, r.in, 0.6)) * (1 - ease.inOut(pp(t, r.out, 0.5)));
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S1–S3 · 713.22–727.26 · «خلنا نرجع شوي… بيضة… رجعت… ألماسة… رجعت… سفينة… لقيناها… وحتى الحارد ديسك حق هاولز يمكن»
// one continuous board (S2/S3 join on a cut = invisible); the camera glides from podium to podium
const egg = slot('egg'), dia = slot('diamond'), sj = slot('sanjose'), hw = slot('howells'), bg = slot('baghdad');
// the whole row stays in frame (every price pill inside the safe area); the camera only leans toward the called podium
const focusCam = (s: Slot): Cam => ({fx: 1170 + (s.x - 1170) * 0.06, fy: 590, z: 1.04});
const RECAP_CAM = [
  {at: T.open, fx: 1150, fy: 560, z: 1.08},
  {at: T.open + 0.9, fx: 1170, fy: 580, z: 1.0},
  {at: T.egg, fx: 1170, fy: 580, z: 1.0},
  {at: T.egg + 0.7, ...focusCam(egg)},
  {at: T.diamond, ...focusCam(egg)},
  {at: T.diamond + 0.7, ...focusCam(dia)},
  {at: T.ship, ...focusCam(dia)},
  {at: T.ship + 0.7, ...focusCam(sj)},
  {at: T.hatta, ...focusCam(sj)},
  {at: T.hatta + 0.8, ...focusCam(hw)},
];
const recapCam = (t: number): Cam => {
  const c = camKeys(t, RECAP_CAM);
  return {...c, z: c.z * (1 + 0.004 * Math.max(0, t - T.open))};
};
const CUR = (t: number) => (t < T.egg ? null : t < T.diamond ? 'egg' : t < T.ship ? 'diamond' : t < T.hatta ? 'sanjose' : 'howells');

const RecapBoard: React.FC<{t: number}> = ({t}) => {
  const c = recapCam(t);
  const g = uid('c11rb', 'g');
  const small = 1 - ease.inOut(pp(t, T.open + 0.55, 0.4)) ; // 1 → 0: the hanging tags fade in after the row settles
  const cur = CUR(t);
  const curS = cur ? slot(cur) : null;
  // from the first read on, the board beyond the focused podium stays dark (no half-cut pills at the frame edges)
  const scrim = ease.inOut(pp(t, T.egg, 0.5)) * 0.6;
  const [hx, hy] = curS ? toScr(c, curS.x, objY(curS)) : [960, 540];
  // the light pool follows the called podium (eased from the previous one)
  const FOC: [number, string][] = [[T.egg, 'egg'], [T.diamond, 'diamond'], [T.ship, 'sanjose'], [T.hatta, 'howells']];
  let fi = 0;
  while (fi < FOC.length - 1 && t >= FOC[fi + 1][0]) fi++;
  const pa = toScr(c, slot(FOC[Math.max(0, fi - 1)][1]).x, objY(slot(FOC[Math.max(0, fi - 1)][1])));
  const pb = toScr(c, slot(FOC[fi][1]).x, objY(slot(FOC[fi][1])));
  const fk = fi === 0 ? 1 : ease.inOut(pp(t, FOC[fi][0], 0.6));
  const holeX = lerp(pa[0], pb[0], fk), holeY = lerp(pa[1], pb[1], fk);
  // the called podium lights up (tick) — a warm pool under its object
  const light = cur ? ease.out(pp(t, RE[cur].in - 0.05, 0.4)) * (1 - ease.inOut(pp(t, RE[cur].out, 0.4))) : 0;
  if (cur) cueSfx('tick', `c11-light-${cur}`, t >= RE[cur].in && t < RE[cur].in + 0.3, hx, {at: RE[cur].in, gain: 0.7});
  return (
    <>
      <NightSky t={t} id="c11s1-sky" />
      <g transform={camStr(c)}>
        <BoardWorld t={t} id="c11s1" under={curS && <Glow id="c11s1-pool" x={curS.x} y={objY(curS)} r={120} color="#FFE7A0" o={0.8 * light} />}>
          {/* every podium's small hanging tag */}
          <g opacity={1 - small}>
            {TAGS.map((d) => {
              if (fwdK(t, d.id) > 0.001) return null;
              const [x, y] = smallTagPos(d.id);
              return <LostTag key={d.id} t={t} id={`c11-st-${d.id}`} x={x} y={y} s={SMALL} string={260} swing={3} title={d.title} titleSize={64}
                year={d.year} art={tagArt(d.id)} stamps={d.stamps.filter((s) => s.at <= t)} />;
            })}
          </g>
          {/* C10's tag flies in from the top and clips onto the gold podium */}
          <LostTag t={t} id="c11-bgtag" x={bg.x + bg.w * 0.12} y={BASE - 1300} s={0.2} string={180} swing={6} title="بيت الحكمة" titleSize={64} year="1258"
            art={tagArt('baghdad')} stamps={[{text: '؟', tone: 'gold', at: 0}]}
            fly={{at: T.open, x: bg.x + bg.w * 0.12, y: BASE - bg.h * 0.45, s: 0.2, dur: 0.75}} />
        </BoardWorld>
      </g>
      {/* spotlight: the rest of the board dims while a tag is read */}
      {scrim > 0.005 && (
        <g>
          <defs>
            <radialGradient id={`${g}sp`} cx={holeX} cy={holeY} r={300} gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#05030F" stopOpacity={0} />
              <stop offset="0.38" stopColor="#05030F" stopOpacity={0} />
              <stop offset="0.8" stopColor="#05030F" stopOpacity={1} />
            </radialGradient>
          </defs>
          <rect x={-20} y={-20} width={1960} height={1120} fill={`url(#${g}sp)`} opacity={scrim} />
        </g>
      )}
      {/* the called tag swings forward, big */}
      {TAGS.filter((d) => RE[d.id]).map((d) => {
        const k = fwdK(t, d.id);
        if (k <= 0.001) return null;
        const [wx, wy] = smallTagPos(d.id);
        const [sx, sy] = toScr(c, wx, wy);
        const x = lerp(sx, FRONT[0], k), y = lerp(sy, FRONT[1], k), s = lerp(SMALL * c.z, FRONT_S, k);
        return <LostTag key={d.id} t={t} id={`c11-ft-${d.id}`} x={x} y={y} s={s} string={170} swing={10} title={d.title} titleSize={64}
          year={d.year} art={tagArt(d.id)} stamps={d.stamps} />;
      })}
      {/* the question under the row */}
      <g opacity={outF(t, T.egg + 0.2, 0.4)}>
        <WordPop t={t} id="c11s1-q" y={975} size={80} right={wpRight(['وش', 'أغلى', 'شي', 'ضاع؟'], 80)}
          words={[{w: 'وش', at: T.narja}, {w: 'أغلى', at: T.narja + 0.12, tone: 'gold'}, {w: 'شي', at: T.narja + 0.24}, {w: 'ضاع؟', at: T.narja + 0.36}]} />
      </g>
      {/* what was said about each one */}
      <ReadPill t={t} text="بيضة قيمتها 33 مليون" at={T.n33 - 0.1} out={T.diamond} id="c11-p-egg" />
      <ReadPill t={t} text="ألماسة غابت 100 سنة" at={T.n100 - 0.1} out={T.ship} id="c11-p-dia" />
      <ReadPill t={t} text="سفينة فيها 20 مليار" at={T.n20 - 0.1} out={T.hatta} id="c11-p-sj" />
      {/* sonar ping on «لقيناها» */}
      {t >= T.found && t < T.found + 1.2 && [0, 0.3].map((d, i) => {
        const u = pp(t, T.found + d, 0.9);
        return u > 0 && u < 1 ? <circle key={i} cx={FRONT[0]} cy={FRONT[1] + 80} r={120 + 330 * ease.out(u)} fill="none" stroke={CYAN} strokeWidth={8} opacity={0.8 * (1 - u)} /> : null;
      })}
      {/* «بس يمكن» — a second, softer gold stamp under Howells' tag */}
      <Stamp t={t} at={T.maybe2 - 0.05} text="بس يمكن" x={1010} y={240} size={72} rot={-6} color={GOLD} />
      {/* «يطلع يوم» — a glint on the hard drive */}
      {t >= T.day - 0.1 && (() => {
        const u = pp(t, T.day - 0.1, 1.2);
        const k = Math.sin(Math.PI * Math.min(1, u * 1.4));
        cueSfx('sparkle', 'c11-glint', t >= T.day - 0.1 && t < T.day + 0.2, FRONT[0], {at: T.day - 0.1, hit: 0.2, gain: 0.8});
        return <Sparkle x={FRONT[0] + 70} y={FRONT[1] - 150} r={10 + 34 * k} o={k} />;
      })()}
    </>
  );
};
const ReadPill: React.FC<{t: number; text: string; at: number; out: number; id: string}> = ({t, text, at, out, id}) => {
  if (t < at || t > out + 0.4) return null;
  return (
    <g opacity={outF(t, out - 0.05, 0.3)}>
      <NPill text={text} x={1010} y={230 + Math.sin(t * 1.6) * 4} size={52} kind="white" id={id} p={(t - at) / 0.3} />
    </g>
  );
};
export const S1: React.FC<{t: number}> = ({t}) => <RecapBoard t={t} />;
export const S2: React.FC<{t: number}> = ({t}) => <RecapBoard t={t} />;
export const S3: React.FC<{t: number}> = ({t}) => <RecapBoard t={t} />;

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S4 · 727.26 · «لأن الذهب يصبر. والألماس يصبر. والحديد يقعد تحت البحر 300 سنة، وينتظر أحد ينزل له.»
// the wreck (C08's plate): three things rest calmly on the sand, each glows on its word; a beam comes down and finds them
const W4 = {
  gold: {x: 1140, y: 690, h: 150},
  dia: {x: 760, y: 660, h: 150},
  iron: {x: 1500, y: 820},
};
export const S4: React.FC<{t: number}> = ({t}) => {
  const k = ease.inOut(pp(t, T.s4, 6.8));
  const cam = `translate(960 540) scale(${1.04 + 0.02 * k}) translate(${-960 - 30 * k} -540)`;
  const gG = ease.inOut(pp(t, T.gold - 0.1, 0.8)), gD = ease.inOut(pp(t, T.dia - 0.1, 0.8)), gI = ease.inOut(pp(t, T.iron - 0.1, 0.9));
  const sand = pp(t, T.wait - 0.1, 1.6);
  const beam = ease.out(pp(t, T.down - 0.2, 0.45));
  cueSfx('water', 'c11s4-amb', true, 960, {sustain: true, gain: 0.3});
  const glints = [{at: T.down + 0.12, ...W4.dia}, {at: T.down + 0.24, ...W4.gold}, {at: T.down + 0.36, x: W4.iron.x, y: W4.iron.y - 40}];
  return (
    <>
      <g transform={cam}>
        <PlateWorld t={t} src={BG('deep-sea-wreck')} id="c11s4pl" look="natural" from={{x: 0.5, y: 0.5, s: 1}} to={{x: 0.5, y: 0.5, s: 1}} />
        {/* the iron: the wreck's cannon lights up calmly */}
        <Glow id="c11s4-ig" x={W4.iron.x} y={W4.iron.y - 20} r={260} ry={150} color="#FFC928" o={0.75 * gI * (0.85 + 0.15 * Math.sin(t * 1.8))} />
        {/* soft shadows + glows + the objects resting on the sand */}
        {([['gold', gG, AR.gold, 'gold-bars', '#FFC928'], ['dia', gD, AR.diamond, 'yellow-diamond', '#FFE066']] as const).map(([key, gv, ar, name, col]) => {
          const p = W4[key];
          return (
            <g key={key}>
              <ellipse cx={p.x} cy={p.y + p.h * 0.45} rx={p.h * ar * 0.5} ry={22} fill="#05030F" opacity={0.45} />
              <Glow id={`c11s4-${key}`} x={p.x} y={p.y} r={p.h * 1.3} color={col} o={0.85 * gv * (0.85 + 0.15 * Math.sin(t * 2 + p.x))} />
              <Art src={EL(name)} x={p.x} y={p.y} h={p.h} ar={ar} filter={`brightness(${0.62 + 0.38 * gv}) drop-shadow(0 0 ${6 + 10 * gv}px rgba(255,214,90,${0.25 + 0.4 * gv}))`} />
            </g>
          );
        })}
        {/* sand settling slowly on everything («وينتظر») */}
        {sand > 0 && Array.from({length: 46}, (_, i) => {
          const x0 = 560 + rand(i * 3.7) * 1100, d = 0.6 + rand(i * 1.9) * 0.9;
          const e = (t - T.wait - rand(i * 5.1) * 1.2) / (2.2 * d);
          if (e <= 0 || e >= 1) return null;
          return <circle key={i} cx={x0 + 20 * Math.sin(e * 6 + i)} cy={420 + 360 * ease.inOut(e)} r={2.5 + 2.5 * rand(i)} fill="#D9C9A0" opacity={0.75 * Math.sin(Math.PI * e)} />;
        })}
        <PlateFx t={t} kind="dust" density={0.8} color="#CFE8FF" seed={11} />
        {/* bubbles rising */}
        {Array.from({length: 14}, (_, i) => {
          const per = 4 + rand(i * 2.3) * 3, ph = ((t - T.s4 + rand(i * 7.1) * per) % per) / per;
          const x = 200 + rand(i * 4.4) * 1550 + 14 * Math.sin(t * 2 + i);
          return <circle key={i} cx={x} cy={1000 - ph * 1050} r={5 + 6 * rand(i * 9.1)} fill="none" stroke="#CFE8FF" strokeWidth={3} opacity={0.5 * Math.sin(Math.PI * ph)} />;
        })}
        {/* the beam comes down through the water and finds them */}
        {beam > 0 && (
          <g style={{mixBlendMode: 'screen'}} opacity={beam}>
            <path d={`M900 -260 L1020 -260 L${1180 + 560} ${600 + 160 * beam} L${1120 - 640} ${600 + 160 * beam} Z`} fill="#FFF1CF" opacity={0.16} />
            <ellipse cx={1120} cy={730} rx={620 * beam} ry={150 * beam} fill="#FFF1CF" opacity={0.14} />
          </g>
        )}
        {glints.map((gl, i) => {
          const u = pp(t, gl.at, 0.7);
          if (u <= 0 || u >= 1) return null;
          const s = Math.sin(Math.PI * u);
          return <Sparkle key={i} x={gl.x + 30} y={gl.y - 40} r={14 + 40 * s} o={s} />;
        })}
      </g>
      {/* what each one does */}
      <Pill4 t={t} text="يصبر" x={W4.gold.x} y={W4.gold.y - 130} at={T.patient1 - 0.08} id="c11s4-p1" />
      <Pill4 t={t} text="يصبر" x={W4.dia.x} y={W4.dia.y - 130} at={T.patient2 - 0.08} id="c11s4-p2" />
      <Pill4 t={t} text="300 سنة" x={W4.iron.x - 20} y={W4.iron.y - 190} at={T.n300 - 0.08} id="c11s4-p3" kind="gold" />
    </>
  );
};
const Pill4: React.FC<{t: number; text: string; x: number; y: number; at: number; id: string; kind?: 'gold' | 'white'}> = ({t, text, x, y, at, id, kind = 'white'}) => (
  <NPill text={text} x={x} y={y + Math.sin(t * 1.5 + phaseOf(id)) * 4} size={54} kind={kind} id={id} p={(t - at) / 0.3} />
);

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S5 · 733.88 · «بس الكتاب اللي انمحى… ما في جهاز يلقاه، ولا غواص ينزل له، ولا محكمة ترجعه.» — the black Tigris
const BK = {x: 880, y: 800};
const Tigris: React.FC<{t: number; id: string; dim: number}> = ({t, id, dim}) => (
  <g>
    <PlateWorld t={t} src={BG('tigris-1258')} id={id} look="natural" from={{x: 0.5, y: 0.5, s: 1}} to={{x: 0.5, y: 0.5, s: 1}} />
    <rect x={-40} y={-40} width={2000} height={1160} fill="#07041A" opacity={dim} />
    {/* moon shimmer on the black water, drifting with the current */}
    {Array.from({length: 16}, (_, i) => {
      const y = 620 + 400 * rand(i * 3.1), len = 30 + 70 * rand(i * 7.7);
      const x = ((rand(i * 5.3) * 1300 + t * 18) % 1300) + 260;
      return <path key={i} d={`M${x} ${y} h${len}`} stroke="#8FA6D6" strokeWidth={3} strokeLinecap="round" opacity={0.12 + 0.14 * Math.max(0, Math.sin(t * 2 + i))} />;
    })}
    <PlateFx t={t} kind="embers" density={0.5} seed={13} />
  </g>
);
const Ripples: React.FC<{t: number; at: number; x: number; y: number; color?: string; n?: number; size?: number}> = ({t, at, x, y, color = '#8FA6D6', n = 3, size = 1}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const u = pp(t, at + i * 0.22, 1.3);
      if (u <= 0 || u >= 1) return null;
      return <ellipse key={i} cx={x} cy={y} rx={(60 + 260 * ease.out(u)) * size} ry={(16 + 70 * ease.out(u)) * size} fill="none" stroke={color} strokeWidth={5} opacity={0.7 * (1 - u)} />;
    })}
  </g>
);
export const S5: React.FC<{t: number}> = ({t}) => {
  cueSfx('water', 'c11s5-amb', true, 900, {sustain: true, gain: 0.3});
  // the book floats, then sinks and turns to ink
  const q = popRef(pp(t, T.book - 0.1, 0.3));
  const sink = ease.inOut(pp(t, T.erased - 0.05, 1.0));
  const bookY = BK.y - 40 + 90 * sink + Math.sin(t * 1.8) * 6 * (1 - sink);
  // the beam sweeps the black water — nothing
  const beamOn = ease.out(pp(t, T.device - 0.15, 0.3)) * outF(t, T.finds + 0.25, 0.35);
  const [bx] = move(t, T.device - 0.1, [420, 0], [1420, 0], 0.85);
  // the diver's helmet drops in and comes back up empty
  const [, hy1] = move(t, T.diver - 0.15, [0, -260], [0, 770], 0.5, ease.in);
  const [, hy2] = move(t, T.diver + 0.55, [0, 0], [0, -1100], 0.75, ease.in);
  const hy = hy1 + hy2;
  const under = t > T.diver + 0.35 && t < T.diver + 0.75 ? 1 : 0;
  // the gavel slams over the water
  const gq = popRef(pp(t, T.court - 0.12, 0.3));
  const gRot = moveTo(t, T.court - 0.02, -42, 8, 0.25, ease.in);
  const slam = T.court + 0.23;
  cueSfx('swish', 'c11s5-sweep', t >= T.device && t < T.device + 0.3, 960, {at: T.device, gain: 0.6});
  return (
    <>
      <Tigris t={t} id="c11s5pl" dim={0.38} />
      {/* the book */}
      {t >= T.book - 0.1 && sink < 1 && (
        <g transform={`translate(${BK.x} ${bookY}) scale(${q.s})`} opacity={q.o * (1 - ease.in(pp(t, T.erased + 0.35, 0.7)))}>
          <g transform={`rotate(${-6 + 4 * Math.sin(t * 1.3)})`}>
            <Art src={EL('closed-manuscript')} x={0} y={0} h={300} ar={AR.manuscript} filter={`brightness(${1 - 0.85 * sink}) saturate(${1 - sink})`} />
          </g>
        </g>
      )}
      {/* ink bloom where it went down */}
      {t >= T.erased && Array.from({length: 7}, (_, i) => {
        const e = t - T.erased - 0.1 - i * 0.06;
        if (e <= 0) return null;
        const gr = ease.out(clamp01(e / 3));
        const cx = BK.x + (rand(i * 3.3) - 0.5) * 300 * gr + 20 * e, cy = BK.y + 40 + (rand(i * 7.1) - 0.5) * 60 * gr;
        return <ellipse key={i} cx={cx} cy={cy} rx={(60 + 120 * rand(i)) * (0.3 + gr)} ry={(22 + 40 * rand(i)) * (0.3 + gr)} fill="#000000" opacity={0.75 * clamp01(e / 0.5)} />;
      })}
      <Ripples t={t} at={T.erased + 0.1} x={BK.x} y={BK.y + 50} />
      {/* 1 · the device: a searchlight sweeps, finds nothing */}
      {beamOn > 0 && (
        <g style={{mixBlendMode: 'screen'}} opacity={beamOn}>
          <path d={`M-120 -200 L40 -220 L${bx + 170} ${820} L${bx - 170} ${820} Z`} fill="#FFF1CF" opacity={0.14} />
          <ellipse cx={bx} cy={820} rx={180} ry={60} fill="#FFF1CF" opacity={0.22} />
        </g>
      )}
      {/* 2 · the diver */}
      {t >= T.diver - 0.15 && t < T.diver + 1.4 && (
        <g transform={`translate(1060 ${hy})`} opacity={1 - 0.45 * under}>
          <Art src={EL('brass-diving-helmet')} x={0} y={0} h={210} ar={AR.helmet} />
        </g>
      )}
      <Ripples t={t} at={T.diver + 0.3} x={1060} y={850} />
      {t >= T.diver + 0.35 && t < T.diver + 1.3 && Array.from({length: 8}, (_, i) => {
        const e = pp(t, T.diver + 0.35 + i * 0.07, 0.6);
        return e > 0 && e < 1 ? <circle key={i} cx={1040 + 50 * rand(i * 3)} cy={850 - 160 * e} r={6 + 6 * rand(i)} fill="none" stroke="#CFE8FF" strokeWidth={3} opacity={1 - e} /> : null;
      })}
      {/* 3 · the court's gavel slams over the water — nothing comes up */}
      {t >= T.court - 0.12 && (
        <g transform={`translate(760 ${640}) scale(${gq.s})`} opacity={gq.o * outF(t, T.returns + 0.2, 0.3)}>
          <g transform={`rotate(${gRot} 120 60)`}>
            <Art src={EL('judge-gavel')} x={0} y={0} h={200} ar={AR.gavel} />
          </g>
        </g>
      )}
      <Ripples t={t} at={slam} x={760} y={800} n={4} size={1.2} />
      {/* the three ✖ */}
      <MarkPill t={t} at={T.finds - 0.05} text="ما في جهاز يلقاه" x={1450} y={260} id="c11s5-m1" size={50} />
      <MarkPill t={t} at={T.toHim - 0.05} text="ولا غواص ينزل له" x={1450} y={370} id="c11s5-m2" size={50} />
      <MarkPill t={t} at={T.returns - 0.05} text="ولا محكمة ترجعه" x={1450} y={480} id="c11s5-m3" size={50} />
    </>
  );
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S6 · 739.40 · «وإذا فكرت فيها، حتى البيتكوين اللي ضاعت بمئات المليارات…» — back on the board, the bitcoin podium
const btc = slot('bitcoin');
export const S6: React.FC<{t: number}> = ({t}) => {
  const z = lerp(1.45, 1.6, ease.inOut(pp(t, T.s6, T.s7 - T.s6)));
  const c: Cam = {fx: lerp(735, 720, ease.inOut(pp(t, T.s6, 4))), fy: objY(btc) + 10, z};
  const lit = ease.out(pp(t, T.bitcoin - 0.1, 0.5));
  const [sx, sy] = toScr(c, btc.x, objY(btc));
  cueSfx('tick', 'c11s6-lit', t >= T.bitcoin - 0.1 && t < T.bitcoin + 0.2, sx, {at: T.bitcoin - 0.1, gain: 0.8});
  return (
    <>
      <NightSky t={t} id="c11s6-sky" />
      <g transform={camStr(c)}>
        <BoardWorld t={t} id="c11s6" under={<Glow id="c11s6-pool" x={btc.x} y={objY(btc)} r={150} color="#FFB13D" o={0.85 * lit} />}>
          {TAGS.map((d) => {
            const [x, y] = smallTagPos(d.id);
            return <LostTag key={d.id} t={t} id={`c11s6-st-${d.id}`} x={x} y={y} s={SMALL} string={260} swing={3} title={d.title} titleSize={64}
              year={d.year} art={tagArt(d.id)} stamps={d.stamps} />;
          })}
        </BoardWorld>
      </g>
      {lit > 0 && [0, 1, 2, 3].map((k) => (
        <Sparkle key={k} x={sx + Math.cos(k * 1.6 + t) * 150} y={sy + Math.sin(k * 1.6 + t) * 90} r={(8 + 6 * Math.sin(t * 3 + k)) * lit} o={0.9 * lit} />
      ))}
      <NPill text="بمئات المليارات" x={1480} y={sy + 20 + Math.sin(t * 1.5) * 4} size={60} kind="gold" id="c11s6-p" p={(t - T.hundreds + 0.08) / 0.3} />
    </>
  );
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S7 · 743.50 · ★ «وش هي أصلًا؟ معلومة. كم حرف ورقم، ونسيناها. يعني أغلى شي ضاع في التاريخ… دايم كان معلومة.»
// one tall world: the violet stage on top (y −1080…0), the black Tigris below (0…1080); the camera tilts down with the drops
const KS = {x: 960, y: 430 - 1080, count: 24};
const KCW = 60 * 0.66;
const keyX = (i: number) => KS.x - ((KS.count - 1) * KCW) / 2 + i * KCW;
const LIGHT = {x: 960, y: 800};
export const S7: React.FC<{t: number}> = ({t}) => {
  const tilt = ease.inOut(pp(t, T.yani, 1.0));
  const push = ease.inOut(pp(t, T.yani + 1.0, T.s8 - T.yani - 1.0));
  const cam: Cam = {fx: 960, fy: lerp(-540, lerp(540, 600, push), tilt), z: 1 + 0.1 * push};
  const pileGone = ease.inOut(pp(t, T.s7 + 0.05, 0.6));
  const dotsOut = ease.inOut(pp(t, T.harf - 0.3, 0.3));
  const lightP = pp(t, T.info2 - 0.12, 0.6);
  const [, ly] = move(t, T.info2 - 0.12, [0, LIGHT.y + 30], [0, LIGHT.y - 110], 0.7, ease.out);
  cueSfx('swish', 'c11s7-gather', t >= T.s7 + 0.1 && t < T.s7 + 0.4, 960, {at: T.s7 + 0.1, gain: 0.6});
  cueSfx('water', 'c11s7-amb', t >= T.yani, 960, {sustain: true, gain: 0.25});
  return (
    <>
      <g transform={camStr(cam)}>
        {/* ── the violet stage ── */}
        <g transform="translate(0 -1080)">
          <NightSky t={t} id="c11s7-sky" />
          <Rays t={t} id="c11s7-r" x={960} y={500} tone="violet" spin={3} />
        </g>
        {pileGone < 1 && (
          <g opacity={1 - pileGone}>
            <HeroObject t={t} at={T.s7 - 1} src={EL('bitcoin-pile')} x={960} y={600 - 1080} h={380} ar={AR.pile} glow="#FFB13D" float={false} id="c11s7-pile" />
          </g>
        )}
        {/* the coins dissolve into cyan dots that gather into the key */}
        {t >= T.s7 && dotsOut < 1 && Array.from({length: 40}, (_, i) => {
          const from: [number, number] = [960 + (rand(i * 3.3) - 0.5) * 460, 600 - 1080 + (rand(i * 7.7) - 0.5) * 260];
          const to: [number, number] = [keyX(i % KS.count), KS.y + (rand(i * 2.1) - 0.5) * 30];
          const at = T.s7 + 0.1 + rand(i * 5.5) * 0.5;
          const [x, y] = move(t, at, from, to, 1.1);
          const o = pp(t, T.s7 + 0.05, 0.3) * (1 - dotsOut);
          return (
            <g key={i} opacity={o}>
              <circle cx={x} cy={y} r={16} fill={CYAN} opacity={0.3} />
              <circle cx={x} cy={y} r={7} fill="#E6FBFF" />
            </g>
          );
        })}
        <KeyString t={t} x={KS.x} y={KS.y} id="c11s7-key" at={T.harf} count={KS.count} seed={11} tone="cyan" grey={T.forgot} />
        <WordPop t={t} id="c11s7-w0" y={190 - 1080} size={140} right={wpRight(['معلومة'], 140)} words={[{w: 'معلومة', at: T.info, tone: 'gold'}]} />
        {/* ── the black Tigris ── */}
        <Tigris t={t} id="c11s7pl" dim={0.62} />
        {/* the grey characters drip like ink, all the way down into the river */}
        {Array.from({length: 12}, (_, i) => {
          const at = T.forgot + 0.15 + rand(i * 4.1) * 0.6;
          if (t < at) return null;
          const x0 = keyX(1 + i * 2), y0 = KS.y + 45;
          const tx = LIGHT.x + (rand(i * 9.3) - 0.5) * 220;
          const dur = 1.9 + rand(i * 2.7) * 0.4;
          const [x, y] = move(t, at, [x0, y0], [tx, LIGHT.y], dur, ease.in);
          const land = at + dur;
          const stretch = 1 + 0.8 * pp(t, at, 0.5);
          return (
            <g key={i}>
              {t < land && (
                <g transform={`translate(${x} ${y}) scale(1 ${stretch})`}>
                  <path d="M0 -26 C10 -8 16 2 16 10 A16 16 0 0 1 -16 10 C-16 2 -10 -8 0 -26 Z" fill="#4A4A5E" stroke="#05030F" strokeWidth={5} />
                </g>
              )}
              <Ripples t={t} at={land} x={tx} y={LIGHT.y} n={1} size={0.4} color="#6A6A8E" />
            </g>
          );
        })}
        {/* PAYOFF: one gold light rises out of the black water */}
        {lightP > 0 && (
          <g>
            <Glow id="c11s7-l1" x={LIGHT.x} y={ly} r={300} color="#FFC928" o={0.9 * ease.out(lightP)} />
            <Glow id="c11s7-l2" x={LIGHT.x} y={LIGHT.y + 30} r={420} ry={90} color="#FFC928" o={0.6 * ease.out(lightP)} />
            <circle cx={LIGHT.x} cy={ly} r={26 * popRef(lightP).s} fill="#FFF6D8" />
            <circle cx={LIGHT.x} cy={ly} r={44 * popRef(lightP).s} fill="none" stroke="#FFE08A" strokeWidth={6} opacity={0.6} />
            {[0, 1, 2, 3, 4, 5].map((k) => (
              <Sparkle key={k} x={LIGHT.x + Math.cos(k * 1.05 + t * 0.6) * 130} y={ly + Math.sin(k * 1.05 + t * 0.6) * 80} r={(7 + 6 * Math.sin(t * 3 + k)) * lightP} o={0.9 * lightP} />
            ))}
            {/* its reflection on the water */}
            <path d={`M${LIGHT.x} ${LIGHT.y + 20} v${120 * lightP}`} stroke="#FFC928" strokeWidth={14} strokeLinecap="round" opacity={0.35} strokeDasharray="18 14" strokeDashoffset={-t * 30} />
          </g>
        )}
        <RevealRing t={t} at={T.info2} x={LIGHT.x} y={LIGHT.y - 110} r={260} tail />
      </g>
      <WordPop t={t} id="c11s7-w1" y={165} size={100} right={wpRight(['أغلى', 'شي', 'ضاع', 'في', 'التاريخ'], 100)}
        words={[{w: 'أغلى', at: T.aghla}, {w: 'شي', at: T.shay}, {w: 'ضاع', at: T.daa}, {w: 'في', at: T.fi}, {w: 'التاريخ', at: T.tarikh}]} />
      <WordPop t={t} id="c11s7-w2" y={300} size={120} right={wpRight(['دايم', 'كان', 'معلومة'], 120)}
        words={[{w: 'دايم', at: T.daym}, {w: 'كان', at: T.kan}, {w: 'معلومة', at: T.info2, tone: 'gold'}]} />
      <Flash t={t} at={T.info2} strength={0.3} color="#FFE9A8" />
    </>
  );
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S8 + S9 · 750.96 · «بس الفرق إن البيتكوين نعرف كم سعرها. وبغداد ضيّعت معلومات… ما أحد قدر يحط لها سعر.»
// · 757.40 «وإلى هنا يخلص مقطعنا.» — one continuous board (S9 joins on a cut): the light lands in the gold podium, bitcoin
// gets its ✔, the camera rises to the «؟» that no pen can price, then the board dims around it while AZTIKA looks up
const FINAL_CAM = [
  {at: T.s8, fx: 720, fy: 640, z: 1.5},
  {at: T.baghdad, fx: 725, fy: 630, z: 1.56},
  {at: T.baghdad + 0.8, fx: bg.x + 20, fy: 500, z: 1.5},
  {at: T.s9, fx: bg.x + 30, fy: 500, z: 1.55},
  {at: T.s10, fx: bg.x, fy: 520, z: 1.45},
];
const PAGES = 6;
const FinalBoard: React.FC<{t: number}> = ({t}) => {
  const c = camKeys(t, FINAL_CAM);
  const g = uid('c11fb', 'g');
  const [bx, by] = toScr(c, bg.x, objY(bg));
  const [ptx, pty] = toScr(c, btc.x, objY(btc));
  const [gpx, gpy] = toScr(c, bg.x, pillY(bg));
  // the light carried from S7 flies up into the gold podium
  const [lx, lyy] = move(t, T.s8 - 0.05, [960, 690], [bx, by], 0.7);
  const lightIn = pp(t, T.s8 - 0.05, 0.75);
  const goldGlow = ease.out(pp(t, T.s8 + 0.6, 0.6));
  const btcLit = ease.out(pp(t, T.btc2 - 0.1, 0.4)) * outF(t, T.baghdad + 0.3, 0.5);
  const pulse = pp(t, T.btc2 - 0.05, 0.8);
  const orbit = ease.out(pp(t, T.infos - 0.1, 0.5));
  const dim = ease.inOut(pp(t, T.s9 - 0.1, 0.8)) * 0.55 + ease.inOut(pp(t, T.ends - 0.1, 0.6)) * 0.3;
  // the pen
  const penIn = popRef(pp(t, T.put - 0.35, 0.3));
  const [pnx, pny] = move(t, T.put - 0.35, [gpx + 330, gpy - 60], [gpx + 150, gpy - 20], 0.45);
  const penOut = outF(t, T.si3r + 0.5, 0.35);
  const run = pp(t, T.put + 0.05, 1.1);
  cueSfx('sparkle', 'c11s8-pages', t >= T.infos - 0.1 && t < T.infos + 0.2, 960, {at: T.infos - 0.1, gain: 0.7});
  cueSfx('whoosh', 'c11s8-carry', t >= T.s8 - 0.05 && t < T.s8 + 0.25, 960, {at: T.s8 - 0.05, hit: 0.35, gain: 0.7});
  cueSfx('tick', 'c11s8-btc', t >= T.btc2 - 0.1 && t < T.btc2 + 0.2, ptx, {at: T.btc2 - 0.1});
  return (
    <>
      <NightSky t={t} id="c11s8-sky" />
      <g transform={camStr(c)}>
        <BoardWorld t={t} id="c11s8" under={<>
          <Glow id="c11s8-gold" x={bg.x} y={objY(bg)} r={230} color="#FFC928" o={0.9 * goldGlow * (0.9 + 0.1 * Math.sin(t * 2))} />
          <Glow id="c11s8-btc" x={btc.x} y={objY(btc)} r={140} color="#FFB13D" o={0.85 * btcLit} />
        </>}>
          {TAGS.map((d) => {
            const [x, y] = smallTagPos(d.id);
            return <LostTag key={d.id} t={t} id={`c11s8-st-${d.id}`} x={x} y={y} s={SMALL} string={260} swing={3} title={d.title} titleSize={64}
              year={d.year} art={tagArt(d.id)} stamps={d.stamps} />;
          })}
          <LostTag t={t} id="c11s8-bgtag" x={bg.x + bg.w * 0.12} y={BASE - bg.h * 0.45} s={0.2} string={180} swing={4} title="بيت الحكمة" titleSize={64} year="1258"
            art={tagArt('baghdad')} stamps={[{text: '؟', tone: 'gold', at: 0}]} />
        </BoardWorld>
      </g>
      {/* glowing pages orbit the gold podium («معلومات») */}
      {orbit > 0 && Array.from({length: PAGES}, (_, i) => {
        const a = (i / PAGES) * Math.PI * 2 + t * 0.9;
        const px = bx + Math.cos(a) * 230 * orbit, py = by + Math.sin(a) * 95 * orbit - 10;
        const front = Math.sin(a) > 0;
        return (
          <g key={i} transform={`translate(${px} ${py}) rotate(${Math.cos(a) * 18}) scale(${(front ? 1 : 0.8) * orbit})`} opacity={front ? 1 : 0.6}>
            <rect x={-22} y={-28} width={44} height={56} rx={5} fill="#FFF4D6" stroke="#05030F" strokeWidth={5} />
            <path d="M-12 -12 H12 M-12 0 H12 M-12 12 H4" stroke="#C9A24A" strokeWidth={4} strokeLinecap="round" />
          </g>
        );
      })}
      {/* bitcoin: we know its price — its pill flashes gold, a ✔ under the podium */}
      {pulse > 0 && pulse < 1 && (
        <g opacity={Math.sin(Math.PI * pulse)}>
          <circle cx={ptx} cy={pty} r={110 + 160 * ease.out(pulse)} fill="none" stroke={GOLD} strokeWidth={8} opacity={1 - pulse} />
        </g>
      )}
      <g opacity={outF(t, T.baghdad - 0.25, 0.3)}>
        <MarkPill t={t} at={T.price - 0.05} text="نعرف كم سعرها" x={ptx + 410} y={pty + 20} mark="check" id="c11s8-ok" size={54} />
      </g>
      {/* the reed pen tries to write a price — the ink runs off */}
      {t >= T.put - 0.35 && penOut > 0 && (
        <g opacity={penIn.o * penOut}>
          {run > 0 && [-60, -20, 25, 70].map((dx, i) => {
            const len = (60 + 70 * rand(i * 3.3)) * ease.in(run);
            return (
              <g key={i} opacity={1 - clamp01((run - 0.8) / 0.2) * 0.5}>
                <path d={`M${gpx + dx} ${gpy + 30} V${gpy + 30 + len}`} stroke="#1A0A10" strokeWidth={10} strokeLinecap="round" />
                <circle cx={gpx + dx} cy={gpy + 36 + len} r={9} fill="#1A0A10" />
              </g>
            );
          })}
          <g transform={`translate(${pnx} ${pny}) scale(${penIn.s}) rotate(${-8 + 6 * Math.sin(t * 7) * pp(t, T.put - 0.05, 0.2) * outF(t, T.si3r, 0.2)})`}>
            <Art src={EL('reed-pen-inkwell')} x={0} y={0} h={150} ar={AR.pen} />
          </g>
        </g>
      )}
      {/* the «؟» stays — and glows */}
      {t >= T.si3r - 0.1 && (
        <g>
          <circle cx={gpx} cy={gpy} r={90 + 30 * Math.sin(t * 2)} fill="none" stroke={GOLD} strokeWidth={6} opacity={0.5 * pp(t, T.si3r - 0.1, 0.4)} />
        </g>
      )}
      <WordPop t={t} id="c11s8-w" y={140} size={90} right={wpRight(['ما', 'أحد', 'قدر', 'يحط', 'لها', 'سعر'], 90)} out={T.s9 + 0.9}
        words={[{w: 'ما', at: T.si3r - 0.5}, {w: 'أحد', at: T.si3r - 0.4}, {w: 'قدر', at: T.si3r - 0.3}, {w: 'يحط', at: T.si3r - 0.2}, {w: 'لها', at: T.si3r - 0.1}, {w: 'سعر', at: T.si3r, tone: 'gold'}]} />
      {/* S9: the board dims around the gold podium (Rays dark + Bokeh); only its «؟» glows */}
      {dim > 0 && (
        <g>
          <defs>
            <radialGradient id={`${g}d`} cx={bx} cy={by - 60} r={520} gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#05030F" stopOpacity={0} />
              <stop offset="0.42" stopColor="#05030F" stopOpacity={0.15} />
              <stop offset="1" stopColor="#05030F" stopOpacity={1} />
            </radialGradient>
          </defs>
                    <rect x={-20} y={-20} width={1960} height={1120} fill={`url(#${g}d)`} opacity={dim} />
          <g opacity={dim / 0.85}><Bokeh t={t} n={18} seed={5} /></g>
          <g opacity={ease.inOut(pp(t, T.ends - 0.1, 0.5))}>
            <NPill text="؟" x={gpx} y={gpy} size={46 * c.z} kind="gold" id="c11s9-q" p={1} />
          </g>
        </g>
      )}
      {/* the light from S7 */}
      {lightIn < 1 && (
        <g opacity={1 - ease.in(clamp01((lightIn - 0.85) / 0.15))}>
          <Glow id="c11s8-carry" x={lx} y={lyy} r={140} color="#FFC928" o={0.9} />
          <circle cx={lx} cy={lyy} r={22} fill="#FFF6D8" />
        </g>
      )}
      <RevealRing t={t} at={T.s8 + 0.62} x={bx} y={by} r={220} boom={false} />
    </>
  );
};
export const S8: React.FC<{t: number}> = ({t}) => <FinalBoard t={t} />;
export const S9: React.FC<{t: number}> = ({t}) => <FinalBoard t={t} />;

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S10 · 759.38 · «إذا عجبك المقطع اضغط زر اللايك واشترك في القناة، وأشوفك في الفيديو الجاي. سلام.» — the CTA (last shot)
export const S10: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="c11s10-sky" />
    <GridFloor id="c11s10-f" t={t} />
    <CtaBoard t={t} at={759.5} like={T.like} sub={T.sub} bell={T.bell} id="c11s10-cta" />
    <NeonSign t={t} at={T.salam - 0.1} x={1420} y={190} text="سلام" size={170} id="c11s10-neon" />
    {/* never a frozen frame in the 5 s hold: a few slow motes */}
    {Array.from({length: 10}, (_, i) => (
      <Sparkle key={i} x={200 + rand(i * 3.1) * 1520} y={120 + rand(i * 5.7) * 600 + 20 * noise1(t * 0.3, i)} r={5 + 5 * Math.max(0, Math.sin(t * 1.3 + i * 1.7))} o={0.5 * Math.max(0, Math.sin(t * 1.3 + i * 1.7))} />
    ))}
  </>
);
