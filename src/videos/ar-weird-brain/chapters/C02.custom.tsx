// Custom shots for C02 «تأثير الباب» (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning
// the shot's WORLD (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// One MIND world (MindWorld violet, id 'c02mind') runs S11–S18 so the match dissolves are seamless; the episode reel
// (MemoryReel, x 960 · y 500 · w 1100) is the same in S12–S15 so the camera simply travels over it.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, lerp, popRef, pressIn, rand} from '../../../kit/anim';
import {GlowText, GridFloor, NPill, NightSky, RevealRing, Sparkle, WordPop, textWidth} from '../../../kit/night';
import {Bubble, Flash, HeroObject, Mark, Rays} from '../../../kit/night-fx';
import {HoloRing, RoomWorld, ScienceWorld, StoryPerson} from '../../../kit/night-worlds';
import {MarkPill} from '../../../kit/night-data';
import {Spotlight} from '../../../kit/night-story';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {documentArt} from '../../../kit/night-objects';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {ArtIcon, BrainBoard, BrainBoardProps, GlitchTag, HeadPortal, MemoryReel, MindWorld, YouPerson, brainCamT, portalT, socketXY} from '../shared';
import {OUT, swingKick} from '../shared/util';
import board from '../../../../videos/ar-weird-brain/board.json';

// ── cue times (absolute, voice clock) ───────────────────────────────────────────────────────────────────────────
const T = {
  s1: 33.48,        // «تأثير الباب»
  bab: 34.34,       // «الباب»
  s2: 34.9,         // «قاعد في الصالة»
  stand: 35.9,      // «تقوم بكل ثقة»
  idea: 36.4,       // (the charger thought)
  walk: 37.2,       // «تمشي للمطبخ»
  enter: 38.3,      // «تدخل»
  s3: 39.26,        // «وتوقف»
  fridge: 39.95,    // «تطالع الثلاجة»
  drawer: 41.2,     // «تطالع الدرج»
  ceil: 42.3,       // «تطالع السقف»
  why: 43.45,       // «وش جيت أسوي هنا أصلاً؟»
  s4: 45.29,        // «ترجع للصالة»
  grumble: 45.95,   // «مقهور»
  sit: 46.45,       // «تجلس»
  tick: 47.2,       // «وبعد ثانيتين»
  aha: 48.2,        // «آآآه»
  charger: 48.95,   // «الشاحن»
  s5: 50.06,        // «العلماء هنا يقولون لك»
  blame: 51.6,      // «لا تلوم نفسك»
  s6: 52.8,         // «لوم الباب»
  creak: 53.5,
  s7: 53.96,        // «غابرييل رادفانسكي»
  name: 54.7,
  prof: 55.4,       // «بروفيسور علم نفس»
  uni: 56.65,       // «جامعة نوتردام»
  s8: 57.8,         // «سوى تجارب»
  walkers: 59.15,   // «ناس يمشون بين غرف»
  vr: 60.1,         // «مرة في واقع افتراضي»
  real: 61.85,      // «ومرة في غرف حقيقية»
  s9: 63.46,
  bell: 64.4,       // «فجأة»
  thing: 65.3,      // «الشي اللي معهم»
  s10: 65.96,       // «والنتيجة؟»
  door: 67.05,      // «اللي يعدّي من باب»
  more: 68.1,       // «ينسى أكثر»
  same: 69.5,       // «يمشي نفس المسافة»
  exact: 70.15,     // «بالضبط»
  room: 71.25,      // «داخل نفس الغرفة»
  s11: 72.54,       // «ليش؟»
  portal: 72.85,
  strip: 74.2,      // «ما يخزن يومك»
  long: 75.1,       // «كفيديو واحد طويل»
  snip: 76.45,      // «يقطّعه»
  s12: 76.54,
  epA: 76.9,        // «حلقات» (the picture is on as the strip piece lands; title pill 0.1 s earlier)
  clap: 78.05,      // «زي حلقات المسلسل»
  s13: 79.22,       // «والباب»
  glowDoor: 79.8,
  credits: 80.85,   // «شارة النهاية»
  through: 81.85,   // «أول ما تعدّي منه»
  shut: 83.4,       // «يقفل»
  s14: 83.94,
  archive: 85.25,   // «ويحطها في الأرشيف»
  slam: 85.95,      // «الأرشيف»
  epB: 86.4,        // «ويفتح حلقة جديدة»
  kitchen: 87.95,   // «اسمها المطبخ»
  s15: 89.08,       // «وفكرتك؟»
  saved: 89.9,      // «انحفظت»
  before: 90.8,     // «في الحلقة اللي قبل»
  s16: 91.74,       // «والأغرب من كذا»
  study: 93.0,      // «دراسة ثانية»
  imagine: 94.7,    // «مجرد إنك»
  s17: 95.52,       // «تتخيل نفسك»
  ghostDoor: 96.45, // «تمشي من باب»
  forget: 97.9,     // «يكفي يخليك تنسى»
  s18: 99.08,       // «حتى الأبواب»
  tiles: 99.9,      // «اللي في خيالك»
  wipe: 101.2,      // «تمسح ذاكرتك»
  s19: 102.44,      // «المرة الجاية»
  q: 103.55,        // «لما تنسى»
  tag: 105.1,       // «اعرف إن مخك»
  s20: 106.16,
  snap: 106.7,      // board item 1 (board.json)
  smug: 108.35,     // «بزيادة»
  next: 108.98,     // C03 «على طرف لساني»
};

// ── helpers ─────────────────────────────────────────────────────────────────────────────────────────────────────
const SLUG = 'ar-weird-brain';
const BG = (n: string) => `${SLUG}/bg/${n}.jpg`;
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const AMBER = '#FFB547';
const GOLD = '#FCC018';
const CYAN = '#57D9FA';
const p3 = (t: number, at: number) => (t - at) / 0.3;

/** the reference pop around (x, y), with its sound; `out` shrinks it back (0.2 s) */
const Pop: React.FC<{t: number; at: number; x: number; y: number; k: string; sfx?: string | null; out?: number; children: React.ReactNode}> = ({t, at, x, y, k, sfx = 'pop', out, children}) => {
  if (t < at) return null;
  if (sfx) cueSfx(sfx, `c02-${k}`, t >= at && t < at + 0.3, x, {at, hit: 0.125});
  const q = popRef(p3(t, at));
  const o = out !== undefined ? 1 - clamp01((t - out) / 0.2) : 1;
  if (o <= 0) return null;
  const s = q.s * (out !== undefined ? lerp(1, 0.4, ease.in(clamp01((t - out) / 0.2))) : 1);
  return <g transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`} opacity={q.o * o}>{children}</g>;
};

/** a glowing «؟» */
const QMark: React.FC<{t: number; at: number; x: number; y: number; size?: number; tone?: 'gold' | 'grey' | 'white'; k: string; out?: number; sfx?: string | null}> = ({t, at, x, y, size = 110, tone = 'gold', k, out, sfx}) => (
  <Pop t={t} at={at} x={x} y={y} k={k} out={out} sfx={sfx}>
    <GlowText text="؟" x={x} y={y} size={size} tone={tone} id={`c02q-${k}`} />
  </Pop>
);

/** a plate view: (fx, fy) focus in 0..1 + scale; overlay transform maps the plate's own 1920×1080 frame to the screen */
type PV = {x: number; y: number; s: number};
type VK = [number, number, number, number, number?]; // at, fx, fy, s, dur
const viewAt = (t: number, K: VK[]): PV => {
  let c: PV = {x: K[0][1], y: K[0][2], s: K[0][3]};
  for (let i = 1; i < K.length; i++) {
    const [at, x, y, s, d = 0.8] = K[i];
    if (t < at) break;
    const k = ease.inOut(clamp01((t - at) / d));
    c = {x: lerp(c.x, x, k), y: lerp(c.y, y, k), s: lerp(c.s, s, k)};
  }
  return c;
};
const plateXf = (v: PV) => {
  const w = 1920 * v.s, h = 1080 * v.s;
  const left = Math.min(0, Math.max(1920 - w, 960 - v.x * w)), top = Math.min(0, Math.max(1080 - h, 540 - v.y * h));
  return {left, top, s: v.s, tf: `translate(${left.toFixed(1)} ${top.toFixed(1)}) scale(${v.s.toFixed(4)})`, pt: (x: number, y: number): [number, number] => [left + x * v.s, top + y * v.s]};
};
const Plate: React.FC<{t: number; id: string; name: string; v: PV}> = ({t, id, name, v}) => (
  <g>
    <PlateWorld t={t} src={BG(name)} id={id} at={0} dur={1} from={v} to={v} look="natural" />
    <PlateFx t={t} kind="dust" density={0.6} seed={3} />
  </g>
);
/** a plate as a plain SVG image (inside the episode screens — scaled + clipped by the reel) */
const PlateImg: React.FC<{name: string; dim?: boolean}> = ({name, dim}) => (
  <foreignObject x={0} y={0} width={1920} height={1080}>
    <Img src={staticFile(BG(name))} style={{width: 1920, height: 1080, objectFit: 'cover', display: 'block', filter: dim ? 'brightness(0.35) saturate(0.6)' : undefined}} />
  </foreignObject>
);

/** the charger thought bubble (cloud + two trailing dots toward the head at (hx, hy)) */
const ThoughtBubble: React.FC<{x: number; y: number; hx: number; hy: number; s?: number; icon?: boolean; glow?: number}> = ({x, y, hx, hy, s = 1, icon = true, glow = 0}) => (
  <g>
    {[0.35, 0.65].map((u, i) => (
      <circle key={i} cx={lerp(hx, x, u)} cy={lerp(hy, y + 70 * s, u)} r={(10 + 8 * i) * s} fill="#F6F1FF" stroke={OUT} strokeWidth={5} />
    ))}
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {glow > 0 && <circle r={120} fill={GOLD} opacity={0.35 * glow} />}
      <path d="M-92 30 Q-118 -14 -78 -42 Q-70 -92 -14 -86 Q20 -118 64 -84 Q118 -80 106 -26 Q128 22 84 46 Q56 84 4 70 Q-48 86 -92 30 Z" fill="#F6F1FF" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      {icon && <ArtIcon name="phone-charger" s={128} />}
    </g>
  </g>
);

/** a soap-bubble burst: ring + sparkles */
const Burst: React.FC<{t: number; at: number; x: number; y: number; r?: number; color?: string}> = ({t, at, x, y, r = 90, color = '#FFF4C8'}) => {
  const e = t - at;
  if (e < 0 || e > 0.6) return null;
  const k = ease.out(clamp01(e / 0.55));
  return (
    <g>
      <circle cx={x} cy={y} r={r * (0.8 + 0.7 * k)} fill="none" stroke={color} strokeWidth={9 * (1 - k) + 1} opacity={1 - k} />
      {Array.from({length: 8}, (_, i) => {
        const a = (i / 8) * Math.PI * 2 + 0.4;
        return <Sparkle key={i} x={x + Math.cos(a) * r * (0.8 + 1.1 * k)} y={y + Math.sin(a) * r * (0.8 + 1.1 * k)} r={15 * (1 - 0.6 * k)} o={1 - k} color={color} />;
      })}
    </g>
  );
};

/** a glowing outline drawn on around a thing (rect or ellipse), path length ≈ L */
const Outline: React.FC<{t: number; at: number; d: string; L: number; color?: string; out?: number}> = ({t, at, d, L, color = GOLD, out}) => {
  if (t < at) return null;
  const k = ease.out(clamp01((t - at) / 0.4));
  const o = out !== undefined ? 1 - clamp01((t - out) / 0.3) : 1;
  return (
    <g opacity={o}>
      <path d={d} fill="none" stroke={color} strokeWidth={26} opacity={0.3} strokeDasharray={`${L * k} ${L}`} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#FFF3C4" strokeWidth={8} strokeDasharray={`${L * k} ${L}`} strokeLinecap="round" />
    </g>
  );
};

const rrect = (x: number, y: number, w: number, h: number, r: number) => `M${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} H${x + r} Q${x} ${y + h} ${x} ${y + h - r} V${y + r} Q${x} ${y} ${x + r} ${y} Z`;

// ── the board ───────────────────────────────────────────────────────────────────────────────────────────────────
const ITEMS = board.items as unknown as BrainBoardProps['items'];
const boardP = (t: number, id: string, focus: BrainBoardProps['focus'], labels: BrainBoardProps['labels'] = 'focus'): BrainBoardProps => ({
  t, id, x: board.x, y: board.y, ghostAt: board.ghostAt, lockAt: board.lockAt, focus, labels,
  items: ITEMS.map((it) => (it.n === 1 ? {...it, from: {x: 1500, y: 1250}} : it)),
});

/** a small door outline (centre 0,0, ≈ 40 × 60) */
const DoorGlyph: React.FC<{color?: string; s?: number}> = ({color = AMBER, s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-22 32 V-14 Q-22 -34 0 -34 Q22 -34 22 -14 V32" fill="none" stroke={color} strokeWidth={6} strokeLinejoin="round" />
    <circle cx={12} cy={4} r={4} fill={color} />
  </g>
);

// S1 · 33.48 · «تأثير الباب» — the board on socket 1, the title pops
export const S1: React.FC<{t: number}> = ({t}) => {
  const P = boardP(t, 'c02b1', [{at: 0, n: 1, dur: 0.1}], 'none');
  const [sx, sy] = socketXY(1, P);
  const fl = t >= T.bab + 0.06 ? 0.55 + 0.45 * (rand(Math.floor(t * 20)) > 0.3 ? 1 : 0.2) * clamp01((t - T.bab) / 0.3) : 0;
  const w = textWidth('تأثير الباب', 124) + 36;
  return (
    <g>
      <g transform={brainCamT(t, P)}>
        <NightSky t={t} id="c02b1-sky" />
        <GridFloor id="c02b1-floor" t={t} wide />
        <BrainBoard {...P} />
        {fl > 0 && <g transform={`translate(${sx} ${sy})`} opacity={fl}><DoorGlyph /></g>}
      </g>
      <WordPop t={t} id="c02-title" y={945} size={124} right={1000 + w / 2} words={[{w: 'تأثير', at: T.s1 + 0.02}, {w: 'الباب', at: T.bab, tone: 'gold'}]} />
    </g>
  );
};

// living room plate coordinates (the plate's own 1920×1080 frame): sofa seat ≈ (1450, 720) · doorway (265–570, floor 748)
const SOFA = {x: 1450, y: 830, s: 1.1};
const DOOR = {x: 470, y: 748, s: 0.98};

// S2 · 34.90 · «قاعد في الصالة، تقوم بكل ثقة، تمشي للمطبخ، تدخل»
export const S2: React.FC<{t: number}> = ({t}) => {
  const v = viewAt(t, [[T.s2, 0.66, 0.56, 1.14], [T.walk, 0.3, 0.5, 1.16, 1.2], [T.enter, 0.22, 0.47, 1.32, 1.0]]);
  const X = plateXf(v);
  const standing = t >= T.stand;
  const [px, py] = standing ? move(t, T.walk, [1410, 842], [DOOR.x, DOOR.y], 1.1) : [SOFA.x, SOFA.y];
  const deep = moveTo(t, T.enter, 0, 1, 0.9);
  const s = standing ? moveTo(t, T.walk, 1.12, DOOR.s, 1.1) * (1 - 0.06 * deep) : SOFA.s;
  const proud = standing ? 1 + 0.05 * Math.sin(Math.PI * clamp01((t - T.stand) / 0.35)) : 1;
  const hx = px + 8, hy = py - 330 * s - (standing ? 0 : -60 * s);
  const bubOn = t >= T.idea && t < T.enter;
  return (
    <g>
      <Plate t={t} id="c02p2" name="living-room-door" v={v} />
      <g transform={X.tf}>
        <g transform={`translate(${px} ${py}) scale(1 ${proud}) translate(${-px} ${-py})`}>
          <YouPerson t={t} id="c02you2" x={px} y={py - 12 * deep} s={s} flip sit={standing ? undefined : 'none'} phoneHand={!standing} walk={t >= T.walk && t < T.enter + 0.9} pose={standing && t < T.walk ? 'cheer' : undefined} />
        </g>
        {standing && t < T.stand + 0.8 && <Sparkle x={px - 60 * s} y={py - 250 * s} r={26 * (1 - clamp01((t - T.stand - 0.4) / 0.4))} color="#FFF4C8" />}
        {bubOn && (
          <Pop t={t} at={T.idea} x={hx - 40} y={hy - 200} k="bub2">
            <ThoughtBubble x={hx - 40} y={hy - 200 + Math.sin(t * 3) * 6} hx={hx} hy={hy - 90} s={0.95} />
          </Pop>
        )}
        <Burst t={t} at={T.enter} x={hx - 40} y={hy - 200} r={95} />
      </g>
    </g>
  );
};

// kitchen plate coordinates: fridge (231–492, 113–1006) · right drawers (1528–1645, 616–886) · ceiling lamp (1010, 30)
const KIT = {x: 1060, y: 940, s: 1.15};
const FRIDGE = rrect(222, 104, 280, 912, 26);
const DRAWERS = rrect(1518, 606, 138, 290, 18);
const LAMP = 'M880 40 A130 52 0 1 0 1140 40 A130 52 0 1 0 880 40 Z';

// S3 · 39.26 · «وتوقف. تطالع الثلاجة. تطالع الدرج. تطالع السقف. وش جيت أسوي هنا أصلاً؟»
export const S3: React.FC<{t: number}> = ({t}) => {
  const v = viewAt(t, [[T.s3, 0.55, 0.62, 1.14], [T.fridge - 0.05, 0.22, 0.5, 1.22, 0.5], [T.drawer - 0.05, 0.78, 0.62, 1.22, 0.55], [T.ceil - 0.05, 0.52, 0.0, 1.3, 0.55], [T.why - 0.15, 0.6, 0.5, 1.12, 0.6]]);
  const X = plateXf(v);
  const looking = t < T.drawer ? (t >= T.fridge ? 'L' : 'F') : t < T.ceil ? 'R' : 'U';
  return (
    <g>
      <Plate t={t} id="c02p3" name="kitchen-inside" v={v} />
      <g transform={X.tf}>
        <Outline t={t} at={T.fridge} d={FRIDGE} L={2400} out={T.why} />
        <QMark t={t} at={T.fridge + 0.15} x={600} y={300} k="qf" out={T.why} />
        <Outline t={t} at={T.drawer} d={DRAWERS} L={900} out={T.why} />
        <QMark t={t} at={T.drawer + 0.15} x={1440} y={560} k="qd" out={T.why} />
        <Outline t={t} at={T.ceil} d={LAMP} L={600} out={T.why} />
        <QMark t={t} at={T.ceil + 0.15} x={1260} y={150} k="ql" out={T.why} />
        <YouPerson t={t} id="c02you3" x={KIT.x} y={KIT.y} s={KIT.s} flip={looking === 'L' || looking === 'F'}
          poses={[[T.s3 - 1, 'walk'], [T.s3 + 0.05, 'idle'], [T.ceil, 'up'], [T.why, 'think']]} />
        <Bubble t={t} at={T.why} lines={['وش جيت أسوي', 'هنا أصلاً؟']} x={1500} y={250} tx={1150} ty={430} size={64} />
      </g>
    </g>
  );
};

/** a small dark scribble cloud (grumble) */
const Grumble: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-80 20 Q-100 -20 -60 -36 Q-50 -76 0 -66 Q40 -90 72 -56 Q110 -50 96 -6 Q104 34 60 36 Q20 56 -24 40 Q-64 52 -80 20 Z" fill="#3A3050" stroke={OUT} strokeWidth={6} />
    <path d={`M-50 -10 ${Array.from({length: 7}, (_, i) => `L${-40 + i * 15} ${(i % 2 ? -26 : 4) + Math.sin(t * 18 + i) * 4}`).join(' ')}`} fill="none" stroke="#FF5A6A" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
  </g>
);

/** a round stopwatch, no digits; the hand jumps a step at each of `ticks` */
const Stopwatch: React.FC<{t: number; x: number; y: number; ticks: number[]}> = ({t, x, y, ticks}) => {
  const a = ticks.reduce((acc, tk) => acc + 30 * ease.outBack(clamp01((t - tk) / 0.12)), 0);
  ticks.forEach((tk, i) => cueSfx('tick', `c02-sw-${i}`, t >= tk && t < tk + 0.15, x, {at: tk, hit: 0.02}));
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-18} y={-128} width={36} height={30} rx={8} fill="#C9CEDF" stroke={OUT} strokeWidth={6} />
      <circle r={100} fill="#F4F6FF" stroke={OUT} strokeWidth={9} />
      <circle r={82} fill="none" stroke="#D6DAEA" strokeWidth={4} />
      {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-70} x2={0} y2={-80} stroke={OUT} strokeWidth={5} transform={`rotate(${i * 30})`} />)}
      <g transform={`rotate(${a})`}><path d="M0 12 L0 -66" stroke="#E23A4E" strokeWidth={8} strokeLinecap="round" /></g>
      <circle r={10} fill={OUT} />
    </g>
  );
};

// S4 · 45.29 · «ترجع للصالة مقهور، تجلس، وبعد ثانيتين: آآآه... الشاحن»
export const S4: React.FC<{t: number}> = ({t}) => {
  const v = viewAt(t, [[T.s4, 0.3, 0.5, 1.14], [T.s4 + 0.2, 0.66, 0.55, 1.16, 1.2], [T.aha, 0.7, 0.5, 1.24, 0.9]]);
  const X = plateXf(v);
  const sat = t >= T.sit;
  const [px, py] = sat ? [SOFA.x, SOFA.y] : move(t, T.s4, [DOOR.x, DOOR.y], [1420, 842], 1.1);
  const s = sat ? SOFA.s : moveTo(t, T.s4, DOOR.s, 1.12, 1.1);
  const drop = sat ? 1 - 0.06 * Math.sin(Math.PI * clamp01((t - T.sit) / 0.22)) : 1;
  const hy = sat ? py - 270 * s : py - 330 * s;
  const [hxS, hyS] = X.pt(px, hy);
  const rimFlash = Math.max(0, 1 - Math.abs(t - T.aha - 0.15) / 0.35);
  const hero = t >= T.charger;
  cueSfx('thump', 'c02-sofa', t >= T.sit && t < T.sit + 0.2, hxS, {at: T.sit, hit: 0.05});
  return (
    <g>
      <Plate t={t} id="c02p4" name="living-room-door" v={v} />
      <g transform={X.tf}>
        <g transform={`translate(${px} ${py}) scale(1 ${drop}) translate(${-px} ${-py})`}>
          <YouPerson t={t} id="c02you4" x={px} y={py} s={s} flip={sat} sit={sat ? 'none' : undefined} walk={!sat} facepalm={t >= T.charger + 0.25} />
        </g>
        {t >= T.grumble && t < T.aha && (
          <Pop t={t} at={T.grumble} x={px} y={hy - 150} k="grumble" out={T.aha - 0.2}>
            <Grumble t={t} x={px} y={hy - 150} />
          </Pop>
        )}
        {t >= T.tick && (
          <Pop t={t} at={T.tick - 0.15} x={1130} y={470} k="sw" out={T.charger}>
            <Stopwatch t={t} x={1130} y={470} ticks={[T.tick + 0.1, T.tick + 0.6]} />
          </Pop>
        )}
        {rimFlash > 0 && <circle cx={px} cy={hy} r={100 * s} fill="none" stroke={GOLD} strokeWidth={18} opacity={rimFlash} />}
        {t >= T.aha + 0.1 && t < T.charger + 0.1 && (
          <Pop t={t} at={T.aha + 0.1} x={px - 220} y={hy - 170} k="bub4" sfx="popup">
            <ThoughtBubble x={px - 220} y={hy - 170} hx={px - 50} hy={hy - 80} s={0.95} icon={t >= T.aha + 0.5} glow={clamp01((t - T.aha - 0.3) / 0.4)} />
          </Pop>
        )}
      </g>
      {hero && <g opacity={0.62 * ease.out(clamp01((t - T.charger) / 0.25))}><Rays t={t} id="c02r4" x={720} y={470} tone="gold" /></g>}
      <RevealRing t={t} at={T.charger} x={720} y={470} r={260} />
      <HeroObject t={t} at={T.charger} src={EL('phone-charger')} ar={1.236} x={720} y={470} h={400} glow={GOLD} enter="zoom" id="c02charger" />
      <NPill text="الشاحن" x={720} y={760} size={60} kind="gold" id="c02-pill-charger" p={p3(t, T.charger + 0.25)} />
      <Flash t={t} at={T.charger} strength={0.3} />
    </g>
  );
};

/** the scientist cast (faceless, labcoat, glasses, cyan rim) */
const Sci: React.FC<{t: number; id: string; x: number; y: number; s: number; flip?: boolean; pose?: 'idle' | 'point' | 'talk' | 'hold'; prop?: 'clipboard' | 'none'; hair?: 'short' | 'long' | 'bun' | 'bald'}> = ({t, id, x, y, s, flip, pose = 'idle', prop = 'none', hair}) => (
  <StoryPerson t={t} id={id} x={x} y={y} s={s} role="scientist" outfit="labcoat" glasses rim="#7FD8FF" flip={flip} pose={pose} prop={prop} hair={hair} />
);

// S5 · 50.06 · «العلماء هنا يقولون لك: لا تلوم نفسك»
export const S5: React.FC<{t: number}> = ({t}) => {
  const [, y] = move(t, T.s5 + 0.1, [1250, 1400], [1250, 900], 0.5, ease.out);
  return (
    <g>
      <ScienceWorld t={t} id="c02sci5" />
      <HoloRing x={1250} y={905} rx={330} t={t} />
      <g opacity={0.5}>
        <Sci t={t} id="c02s5a" x={930} y={770} s={0.72} flip />
        <Sci t={t} id="c02s5b" x={1560} y={760} s={0.7} flip hair="bun" />
        <Sci t={t} id="c02s5c" x={1760} y={790} s={0.74} flip />
      </g>
      <Sci t={t} id="c02s5" x={1250} y={y} s={1.08} flip pose={t >= T.blame ? 'talk' : 'idle'} />
      <Bubble t={t} at={T.blame} lines={['لا تلوم نفسك']} x={980} y={260} tx={1170} ty={420} size={68} />
    </g>
  );
};

// S6 · 52.80 · «لوم الباب» — the joke slam
export const S6: React.FC<{t: number}> = ({t}) => {
  const k = swingKick(t, T.creak, 14, 4, 2.2);
  const dh = 540, dw = dh * 0.679, dx = 960, dy = 590;
  const w = textWidth('لوم الباب', 140) + 30;
  cueSfx('thump', 'c02-door-slam', t >= T.s6 && t < T.s6 + 0.2, dx, {at: T.s6, hit: 0.03});
  return (
    <g>
      <NightSky t={t} id="c02sky6" />
      <Rays t={t} id="c02r6" x={dx} y={dy} tone="gold" />
      <GridFloor id="c02fl6" t={t} />
      <g transform={`translate(${dx - dw / 2} ${dy + dh / 2}) scale(${1 - Math.abs(k) * 0.006} 1) skewY(${-k * 0.25}) translate(${-(dx - dw / 2)} ${-(dy + dh / 2)})`}>
        <HeroObject t={t} at={T.s6} src={EL('open-door')} ar={0.679} x={dx} y={dy} h={dh} glow={AMBER} enter="drop" id="c02door6" />
      </g>
      <Sci t={t} id="c02s6" x={1560} y={930} s={0.85} flip pose="point" />
      <WordPop t={t} id="c02-blame" y={150} size={140} right={960 + w / 2} words={[{w: 'لوم', at: T.s6 + 0.05}, {w: 'الباب', at: T.s6 + 0.3, tone: 'gold'}]} />
      <Flash t={t} at={T.s6} strength={0.5} />
    </g>
  );
};

/** a domed university hall (no letters): gold dome, columns, warm windows */
const Hall: React.FC<{x: number; base: number; s?: number; t: number}> = ({x, base, s = 1, t}) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    <rect x={-380} y={-250} width={760} height={250} fill="#3A2C6E" stroke={OUT} strokeWidth={8} />
    <path d="M-410 -250 L0 -330 L410 -250 Z" fill="#4C3A8A" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-120} y={-420} width={240} height={110} fill="#4C3A8A" stroke={OUT} strokeWidth={8} />
    <path d="M-130 -420 Q-130 -560 0 -580 Q130 -560 130 -420 Z" fill={GOLD} stroke={OUT} strokeWidth={8} />
    <path d="M-80 -470 Q-70 -540 -10 -556" fill="none" stroke="#FFF3C4" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
    <line x1={0} y1={-580} x2={0} y2={-630} stroke={OUT} strokeWidth={8} />
    {[-300, -180, -60, 60, 180, 300].map((cx, i) => (
      <g key={cx}>
        <rect x={cx - 22} y={-230} width={44} height={210} fill="#E6DDF8" stroke={OUT} strokeWidth={6} />
        {i < 5 && <rect x={cx + 34} y={-200} width={52} height={80} rx={26} fill="#FFD27A" opacity={0.75 + 0.25 * Math.sin(t * 1.3 + i * 1.7)} stroke={OUT} strokeWidth={5} />}
      </g>
    ))}
  </g>
);

// S7 · 53.96 · «غابرييل رادفانسكي، بروفيسور علم نفس في جامعة نوتردام»
export const S7: React.FC<{t: number}> = ({t}) => {
  const [, y] = move(t, T.s7 - 0.05, [1150, 1450], [1150, 880], 0.55, ease.out);
  const hallUp = moveTo(t, T.uni - 0.1, 520, 0, 0.6, ease.out);
  return (
    <g>
      <NightSky t={t} id="c02sky7" />
      {t >= T.uni - 0.1 && <g opacity={ease.out(clamp01((t - T.uni + 0.1) / 0.3))}><Hall x={1540} base={836 + hallUp} s={0.78} t={t} /></g>}
      <GridFloor id="c02fl7" t={t} />
      <Spotlight x={1150} y={880} w={560} id="c02spot7" />
      <Sci t={t} id="c02rad" x={1150} y={y} s={1.17} flip pose="hold" prop="clipboard" />
      <NPill text="غابرييل رادفانسكي" x={620} y={420} size={60} kind="white" id="c02-name" p={p3(t, T.name)} />
      <NPill text="بروفيسور علم نفس" x={620} y={545} size={50} kind="cyan" id="c02-prof" p={p3(t, T.prof)} />
      <NPill text="جامعة نوتردام" x={620} y={660} size={50} kind="white" id="c02-uni" p={p3(t, T.uni)} />
    </g>
  );
};

// ── S8 floor plan: 4 rooms, doorways between them, walkers loop through
const ROOMS: [number, number][] = [[1260, 360], [660, 360], [660, 690], [1260, 690]];
const DOORS: [number, number][] = [[960, 360], [660, 525], [960, 690], [1260, 525]];
const loopPos = (u: number): [number, number] => {
  const seg = Math.floor(u) % 8, f = ease.inOut(u - Math.floor(u));
  const pts: [number, number][] = [ROOMS[0], DOORS[0], ROOMS[1], DOORS[1], ROOMS[2], DOORS[2], ROOMS[3], DOORS[3]];
  const a = pts[seg], b = pts[(seg + 1) % 8];
  return [lerp(a[0], b[0], f), lerp(a[1], b[1], f)];
};
const FloorPlan: React.FC<{t: number}> = ({t}) => {
  const walls = 'M360 200 H1560 V850 H360 Z';
  const wallK = ease.out(clamp01((t - T.s8 + 0.1) / 0.6));
  return (
    <g>
      <rect x={360} y={200} width={1200} height={650} rx={18} fill="#0E2E55" opacity={0.9} />
      <path d={walls} fill="none" stroke={CYAN} strokeWidth={22} opacity={0.25} />
      <path d={walls} fill="none" stroke={CYAN} strokeWidth={8} strokeDasharray={`${4200 * wallK} 4200`} />
      {/* inner walls with doorway gaps */}
      {[
        'M960 200 V300', 'M960 420 V630', 'M960 750 V850',
        'M360 525 H600', 'M720 525 H1200', 'M1320 525 H1560',
      ].map((d, i) => <path key={i} d={d} stroke={CYAN} strokeWidth={8} strokeDasharray="22 14" opacity={wallK} />)}
      {DOORS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={10} fill={AMBER} opacity={wallK * (0.6 + 0.4 * Math.sin(t * 4 + i))} />)}
      {t >= T.walkers - 0.2 && [0, 1, 2].map((i) => {
        const u = Math.max(0, (t - T.walkers) * 1.25) + i * 2.6;
        const o = ease.out(clamp01((t - T.walkers + 0.2) / 0.3));
        const [x, y] = loopPos(u);
        return (
          <g key={i} opacity={o}>
            {[1, 2, 3, 4].map((j) => { const [tx, ty] = loopPos(Math.max(0, u - j * 0.14)); return <circle key={j} cx={tx} cy={ty} r={7} fill={CYAN} opacity={0.5 - j * 0.1} />; })}
            <ellipse cx={x + 6} cy={y + 30} rx={26} ry={9} fill="#000" opacity={0.35} />
            <circle cx={x} cy={y} r={38} fill="#16121F" stroke="#7FD8FF" strokeWidth={10} />
          </g>
        );
      })}
    </g>
  );
};

/** one experiment room as a panel (centre 0,0; 760 × 600): `vr` = a glowing wireframe room, else a warm real room */
const RoomPanel: React.FC<{t: number; id: string; vr: boolean; at: number}> = ({t, id, vr, at}) => {
  const line = vr ? CYAN : OUT;
  const [wx] = move(t, at + 0.2, [230, 0], [-170, 0], 2.2);
  const s = 0.78;
  return (
    <g>
      <clipPath id={`${id}c`}><rect x={-380} y={-300} width={760} height={600} rx={28} /></clipPath>
      <g clipPath={`url(#${id}c)`}>
        <rect x={-380} y={-300} width={760} height={600} fill={vr ? '#061428' : '#5A3352'} />
        {!vr && <rect x={-380} y={-300} width={760} height={420} fill="#7A4566" />}
        <path d="M-380 300 L-250 110 H250 L380 300 Z" fill={vr ? '#071A33' : '#8A5A3A'} stroke={line} strokeWidth={vr ? 4 : 6} />
        {vr ? (
          <g stroke={CYAN} strokeWidth={3} opacity={0.75} fill="none">
            {[-200, -100, 0, 100, 200].map((x) => <line key={`v${x}`} x1={x} y1={-300} x2={x} y2={110} />)}
            {[-200, -100, 0].map((y) => <line key={`h${y}`} x1={-380} y1={y} x2={380} y2={y} />)}
            {[-0.6, -0.2, 0.2, 0.6].map((u) => <line key={`f${u}`} x1={u * 250} y1={110} x2={u * 380} y2={300} />)}
            {[170, 230].map((y) => <line key={`fh${y}`} x1={-380} y1={y} x2={380} y2={y} />)}
          </g>
        ) : (
          <g stroke={OUT} strokeWidth={3} opacity={0.4}>
            {[150, 200, 250].map((y) => <line key={y} x1={-380} y1={y} x2={380} y2={y} />)}
          </g>
        )}
        {/* the door on the back wall */}
        <rect x={-310} y={-150} width={130} height={260} rx={vr ? 4 : 10} fill={vr ? 'none' : '#6A3A22'} stroke={vr ? CYAN : OUT} strokeWidth={vr ? 6 : 7} />
        {!vr && <circle cx={-200} cy={-10} r={9} fill={GOLD} stroke={OUT} strokeWidth={4} />}
        {!vr && <circle cx={190} cy={-200} r={60} fill="#FFD27A" opacity={0.35} />}
        <StoryPerson t={t} id={`${id}p`} x={wx} y={250} s={s} role={vr ? 'man' : 'woman'} rim="#7FD8FF" pose="walk" flip />
        {vr && <image href={staticFile(EL('vr-headset'))} x={wx - 70 * s - 40} y={250 - 330 * s - 50} width={150} height={150 / 1.178} />}
      </g>
      <rect x={-380} y={-300} width={760} height={600} rx={28} fill="none" stroke={vr ? CYAN : GOLD} strokeWidth={8} />
    </g>
  );
};

// S8 · 57.80 · «سوى تجارب على ناس يمشون بين غرف، مرة في واقع افتراضي ومرة في غرف حقيقية»
export const S8: React.FC<{t: number}> = ({t}) => {
  const out = t >= T.vr - 0.15 ? ease.in(clamp01((t - T.vr + 0.15) / 0.3)) : 0;
  return (
    <g>
      <NightSky t={t} id="c02sky8" />
      <GridFloor id="c02fl8" t={t} />
      {out < 1 && (
        <g opacity={1 - out} transform={`translate(960 525) scale(${1 - 0.25 * out}) translate(-960 -525)`}>
          <FloorPlan t={t} />
        </g>
      )}
      {/* Arabic order: the first world (virtual) on the RIGHT, the second (real) on the LEFT; a gold seam between */}
      {t >= T.vr - 0.1 && <line x1={960} y1={210} x2={960} y2={850} stroke={GOLD} strokeWidth={8} opacity={ease.out(clamp01((t - T.vr + 0.1) / 0.3))} />}
      <Pop t={t} at={T.vr} x={1400} y={520} k="vrpanel" sfx="swish"><g transform="translate(1400 520) scale(0.95)"><RoomPanel t={t} id="c02vr" vr at={T.vr} /></g></Pop>
      <Pop t={t} at={T.real} x={520} y={520} k="realpanel" sfx="swish"><g transform="translate(520 520) scale(0.95)"><RoomPanel t={t} id="c02real" vr={false} at={T.real} /></g></Pop>
      <NPill text="واقع افتراضي" x={1400} y={905} size={52} kind="cyan" id="c02-vr" p={p3(t, T.vr + 0.2)} />
      <NPill text="غرف حقيقية" x={520} y={905} size={52} kind="white" id="c02-real" p={p3(t, T.real + 0.2)} />
    </g>
  );
};

/** a small closed gift-like box (centre 0,0, ≈ 150 wide); `see` 0..1 turns it see-through with a glowing cube inside */
const Box: React.FC<{t: number; see: number}> = ({t, see}) => (
  <g>
    <rect x={-80} y={-70} width={160} height={130} rx={12} fill="#C8894A" opacity={1 - 0.7 * see} stroke={OUT} strokeWidth={7} />
    <rect x={-88} y={-84} width={176} height={30} rx={8} fill="#E0A060" opacity={1 - 0.6 * see} stroke={OUT} strokeWidth={7} />
    {see > 0 && (
      <g opacity={see} transform={`translate(0 4) rotate(${Math.sin(t * 2) * 6})`}>
        <circle r={46} fill={CYAN} opacity={0.35} />
        <path d="M0 -32 L30 -16 L30 18 L0 34 L-30 18 L-30 -16 Z" fill="#7FE9FF" stroke={OUT} strokeWidth={5} />
        <path d="M0 -32 L30 -16 L0 0 L-30 -16 Z" fill="#CFF8FF" stroke={OUT} strokeWidth={4} />
        <line x1={0} y1={0} x2={0} y2={34} stroke={OUT} strokeWidth={4} />
      </g>
    )}
  </g>
);

/** a red quiz bell that rings (swings) from `at` */
const Bell: React.FC<{t: number; at: number; x: number; y: number}> = ({t, at, x, y}) => {
  const a = swingKick(t, at, 22, 6, 1.6);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <path d="M-70 40 Q-70 -60 0 -70 Q70 -60 70 40 L86 56 H-86 Z" fill="#E23A4E" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-40 -30 Q-30 -52 -6 -56" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
      <circle cx={0} cy={70} r={16} fill={GOLD} stroke={OUT} strokeWidth={6} />
      <circle cx={0} cy={-80} r={12} fill={GOLD} stroke={OUT} strokeWidth={6} />
      {t >= at && t < at + 0.8 && [-1, 1].map((sd) => (
        <path key={sd} d={`M${sd * 100} -40 Q${sd * 130} 0 ${sd * 100} 40`} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={1 - (t - at) / 0.8} />
      ))}
    </g>
  );
};

// S9 · 63.46 · «وكان يسألهم فجأة عن الشي اللي معهم»
export const S9: React.FC<{t: number}> = ({t}) => {
  const s = 1.7, fx = 980, fy = 1130;
  const hy = fy - 330 * s;
  const see = ease.out(clamp01((t - T.thing) / 0.35));
  const greyFl = t >= T.thing ? 0.45 + 0.55 * (rand(Math.floor(t * 14)) > 0.35 ? 1 : 0.25) : 0;
  return (
    <g>
      <RoomWorld t={t} id="c02room9" />
      {/* the doorway behind her */}
      <rect x={720} y={150} width={520} height={930} rx={16} fill="#FFE2A8" opacity={0.85} />
      <rect x={720} y={150} width={520} height={930} rx={16} fill="none" stroke="#6A3A22" strokeWidth={34} />
      <rect x={720} y={150} width={520} height={930} rx={16} fill="none" stroke={OUT} strokeWidth={8} />
      <StoryPerson t={t} id="c02vol9" x={fx} y={fy} s={s} role="woman" hair="long" rim="#7FD8FF" pose="hold" />
      <g transform={`translate(${fx} ${fy - 150 * s})`}><Box t={t} see={see} /></g>
      <Pop t={t} at={T.bell - 0.1} x={1470} y={330} k="bell" sfx={null}><Bell t={t} at={T.bell} x={1470} y={330} /></Pop>
      {t < T.thing + 0.1 && <QMark t={t} at={T.bell + 0.1} x={fx} y={hy - 230} size={170} k="q9" out={T.thing + 0.05} sfx={null} />}
      {t >= T.thing && <g opacity={greyFl}><GlowText text="؟" x={fx} y={hy - 230} size={170} tone="grey" id="c02q9g" /></g>}
    </g>
  );
};

/** a gold cube icon (the thing you carry) */
const Cube: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r={40} fill={CYAN} opacity={0.3} />
    <path d="M0 -26 L24 -13 L24 15 L0 28 L-24 15 L-24 -13 Z" fill="#7FE9FF" stroke={OUT} strokeWidth={5} />
    <path d="M0 -26 L24 -13 L0 0 L-24 -13 Z" fill="#CFF8FF" stroke={OUT} strokeWidth={4} />
  </g>
);

// S10 · 65.96 · «والنتيجة؟ اللي يعدّي من باب ينسى أكثر من اللي يمشي نفس المسافة بالضبط داخل نفس الغرفة»
export const S10: React.FC<{t: number}> = ({t}) => {
  const L = {x0: 540, x1: 1700, top: 410, bot: 760, h: 220};
  const grow = ease.out(clamp01((t - T.s10 - 0.35) / 0.5));
  const lane = (cy: number, door: boolean) => {
    const w = (L.x1 - L.x0) * grow, x = (L.x0 + L.x1) / 2 - w / 2;
    return (
      <g>
        <rect x={x} y={cy - L.h / 2} width={w} height={L.h} rx={22} fill={door ? '#2A1A5A' : '#3A2050'} stroke={door ? '#8A7CFF' : AMBER} strokeWidth={6} />
        {door && grow > 0.6 && <rect x={x} y={cy - L.h / 2} width={w / 2} height={L.h} rx={22} fill="#3A2A72" opacity={0.7} />}
      </g>
    );
  };
  const doorX = 1100;
  const [ax] = move(t, T.door - 0.6, [1620, 0], [580, 0], 1.2);
  const [bx] = move(t, T.same - 0.3, [1620, 0], [580, 0], 1.8);
  const lost = t >= T.door + 0.1 ? 1 - clamp01((t - T.door - 0.1) / 0.3) : 1;
  const lostFl = lost < 1 && lost > 0 ? (rand(Math.floor(t * 30)) > 0.4 ? 1 : 0.2) : 1;
  const redH = 260 * ease.out(clamp01((t - T.more) / 0.5)), grnH = 70 * ease.out(clamp01((t - T.room) / 0.5));
  const meas = ease.out(clamp01((t - T.exact) / 0.4));
  cueSfx('rise', 'c02-redbar', t >= T.more && t < T.more + 0.3, 260, {at: T.more, hit: 0.3});
  cueSfx('rise', 'c02-grnbar', t >= T.room && t < T.room + 0.3, 260, {at: T.room, hit: 0.3});
  return (
    <g>
      <NightSky t={t} id="c02sky10" />
      <QMark t={t} at={T.s10 - 0.05} x={1120} y={585} size={160} k="q10" out={T.s10 + 0.5} />
      {lane(L.top, true)}
      {lane(L.bot, false)}
      {grow > 0.6 && (
        <g transform={`translate(${doorX} ${L.top})`} opacity={clamp01((grow - 0.6) / 0.3)}>
          <rect x={-70} y={-190} width={140} height={300} rx={14} fill="#FFE2A8" opacity={0.6} />
          <rect x={-70} y={-190} width={140} height={300} rx={14} fill="none" stroke="#8A5A3A" strokeWidth={18} />
          <rect x={-70} y={-190} width={140} height={300} rx={14} fill="none" stroke={OUT} strokeWidth={5} />
        </g>
      )}
      {t >= T.door - 0.6 && (
        <g>
          <StoryPerson t={t} id="c02l1" x={ax} y={L.top + 100} s={0.6} role="man" rim="#7FD8FF" pose={t < T.door + 0.95 ? 'walk' : 'think'} flip />
          {lost > 0 && <Cube x={ax} y={L.top - 175} s={0.9} o={lost * lostFl} />}
          {t >= T.door + 0.4 && <GlowText text="؟" x={ax} y={L.top - 178} size={70} tone="grey" id="c02l1q" />}
        </g>
      )}
      {t >= T.same - 0.3 && (
        <g>
          <StoryPerson t={t} id="c02l2" x={bx} y={L.bot + 100} s={0.6} role="man" rim="#7FD8FF" pose={t < T.same + 1.5 ? 'walk' : 'idle'} flip />
          <Cube x={bx} y={L.bot - 175} s={0.9} />
        </g>
      )}
      {/* the bars: how much they forget */}
      {redH > 0 && <rect x={250} y={L.top + 115 - redH} width={100} height={redH} rx={10} fill="#E23A4E" stroke={OUT} strokeWidth={6} />}
      <NPill text="ينسى أكثر" x={340} y={L.top + 115 - 260 - 62} size={52} kind="red" id="c02-more" p={p3(t, T.more + 0.15)} />
      {grnH > 0 && <rect x={250} y={L.bot + 115 - grnH} width={100} height={grnH} rx={10} fill="#2BD17E" stroke={OUT} strokeWidth={6} />}
      {t >= T.room + 0.3 && <Pop t={t} at={T.room + 0.3} x={300} y={L.bot - 20} k="okmark" sfx="ding"><Mark kind="check" x={300} y={L.bot - 20} r={34} /></Pop>}
      {/* equal distance */}
      {meas > 0 && [L.top, L.bot].map((cy) => {
        const y = cy + L.h / 2 + 26, half = (L.x1 - L.x0) / 2 * meas, mx = (L.x0 + L.x1) / 2;
        return (
          <g key={cy}>
            <line x1={mx - half} y1={y} x2={mx + half} y2={y} stroke={GOLD} strokeWidth={7} />
            {[mx - half, mx + half].map((x) => <line key={x} x1={x} y1={y - 18} x2={x} y2={y + 18} stroke={GOLD} strokeWidth={7} />)}
          </g>
        );
      })}
      {t >= T.exact + 0.2 && <Pop t={t} at={T.exact + 0.2} x={1120} y={585} k="eq" sfx="ding"><GlowText text="=" x={1120} y={585} size={130} tone="gold" id="c02eq" /></Pop>}
    </g>
  );
};

// ── the MIND (S11–S18): one violet world
const Mind: React.FC<{t: number}> = ({t}) => <MindWorld t={t} id="c02mind" tone="violet" />;

/** tiny moment icons for film frames (centre 0,0, ≈ 90) */
const Moment: React.FC<{k: number}> = ({k}) => {
  const m = k % 4;
  if (m === 0) return <g><rect x={-48} y={-10} width={96} height={34} rx={10} fill="#1B7F8C" stroke={OUT} strokeWidth={5} /><rect x={-48} y={-36} width={28} height={50} rx={8} fill="#1B7F8C" stroke={OUT} strokeWidth={5} /></g>;
  if (m === 1) return <g><DoorGlyph s={1.5} /></g>;
  if (m === 2) return <g><rect x={-26} y={-44} width={52} height={88} rx={8} fill="#C9CEDF" stroke={OUT} strokeWidth={5} /><line x1={-26} y1={-6} x2={26} y2={-6} stroke={OUT} strokeWidth={4} /></g>;
  return <ArtIcon name="phone-charger" s={90} />;
};

/** the long film strip of your day (y = centre); `reveal` 0..1 unrolls it right → left; `cut` splits it */
const DayStrip: React.FC<{t: number; y: number; reveal: number; id: string}> = ({t, y, reveal, id}) => {
  const fw = 230, n = 10, x0 = -140;
  const w = 2200 * reveal;
  return (
    <g>
      <clipPath id={`${id}c`}><rect x={2060 - w} y={y - 130} width={w} height={260} /></clipPath>
      <g clipPath={`url(#${id}c)`}>
        <rect x={-200} y={y - 110} width={2320} height={220} fill="#120C26" stroke={OUT} strokeWidth={6} />
        {Array.from({length: 36}, (_, i) => <g key={i}><rect x={-190 + i * 64} y={y - 100} width={30} height={18} rx={4} fill="#3A2A6A" /><rect x={-190 + i * 64} y={y + 82} width={30} height={18} rx={4} fill="#3A2A6A" /></g>)}
        {Array.from({length: n}, (_, i) => (
          <g key={i} transform={`translate(${x0 + i * fw + fw / 2 + Math.sin(t * 0.6) * 4} ${y})`}>
            <rect x={-fw / 2 + 12} y={-66} width={fw - 24} height={132} rx={10} fill="#2A1E52" stroke={GOLD} strokeWidth={5} />
            <Moment k={i} />
          </g>
        ))}
      </g>
    </g>
  );
};

// kitchen close framing used by S11 and S19 (the portal sits on his head)
const V11: PV = {x: 0.45, y: 0.42, s: 1.35};
const YOU11 = {x: 1000, y: 980, s: 1.3};
const head11 = () => plateXf(V11).pt(YOU11.x, YOU11.y - 330 * YOU11.s);
const PORT_R = 78 * YOU11.s * V11.s;

const KitchenClose: React.FC<{t: number; id: string; pose: 'think' | 'idle'; glance?: number}> = ({t, id, pose, glance}) => {
  const X = plateXf(V11);
  return (
    <g>
      <Plate t={t} id={`${id}pl`} name="kitchen-inside" v={V11} />
      <g transform={X.tf}>
        <YouPerson t={t} id={`${id}you`} x={YOU11.x} y={YOU11.y} s={YOU11.s} pose={pose} glance={glance} />
      </g>
    </g>
  );
};

// S11 · 72.54 · «ليش؟ لأن مخك ما يخزن يومك كفيديو واحد طويل»
export const S11: React.FC<{t: number}> = ({t}) => {
  const [hx, hy] = head11();
  const A = {at: T.portal, dur: 0.9, x: hx, y: hy, r: PORT_R};
  const reveal = ease.inOut(clamp01((t - T.strip) / 0.8));
  cueSfx('swish', 'c02-strip', t >= T.strip && t < T.strip + 0.3, 960, {at: T.strip, hit: 0.3});
  const mind = (
    <g>
      <Mind t={t} />
      {reveal > 0 && <g transform="translate(960 540) scale(1.35) translate(-960 -540)"><DayStrip t={t} y={540} reveal={reveal} id="c02strip11" /></g>}
      <MarkPill t={t} at={T.long} text="فيديو واحد طويل" x={960} y={845} mark="cross" size={72} id="c02-long" />
    </g>
  );
  return (
    <g>
      <g transform={portalT(t, A)}>
        <KitchenClose t={t} id="c02k11" pose="think" />
        <QMark t={t} at={T.s11 + 0.06} x={hx + 170} y={hy - 150} size={120} k="q11" />
      </g>
      <HeadPortal t={t} id="c02portal" {...A}>{mind}</HeadPortal>
    </g>
  );
};

// ── the episode reel (S12–S15)
const REEL = {x: 960, y: 500, w: 1100};
const HH = REEL.w * 0.5625;
/** «الصالة» episode content (its own 1920×1080 frame) */
const EpisodeHall: React.FC<{t: number}> = ({t}) => {
  const standing = t >= T.s13 + 0.2;
  const [px, py] = standing ? move(t, T.glowDoor - 0.1, [1410, 842], [DOOR.x, DOOR.y], 2.0) : [SOFA.x, SOFA.y];
  const s = standing ? moveTo(t, T.glowDoor - 0.1, 1.12, DOOR.s, 2.0) : SOFA.s;
  const gone = clamp01((t - T.through) / 0.45);
  const glow = ease.out(clamp01((t - T.glowDoor) / 0.4));
  const cred = t >= T.credits ? t - T.credits : -1;
  // TV shut: picture collapses to a line, then a dot
  const sy = 1 - ease.in(clamp01((t - T.shut) / 0.12)) * 0.994;
  const sx = 1 - ease.in(clamp01((t - T.shut - 0.12) / 0.18)) * 0.99;
  const white = clamp01((t - T.shut) / 0.1);
  const dot = t >= T.shut + 0.3 ? 1 - clamp01((t - T.shut - 0.35) / 0.4) : 1;
  const credY = cred >= 0 ? moveTo(t, T.credits, 1180, 330, 1.5, ease.out) - 40 * ease.inOut(clamp01((t - T.credits - 1.5) / 1.6)) : 1180;
  const bubbleHead: [number, number] = [px, py - 330 * s];
  const bubX = Math.max(px, DOOR.x + 120) - 40;
  if (t >= T.shut + 0.3) {
    return (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#020108" />
        <g opacity={ease.out(clamp01((t - T.shut - 0.3) / 0.25))}><PlateImg name="living-room-door" dim /></g>
        <circle cx={960} cy={540} r={18 * dot} fill="#FFFFFF" opacity={dot} />
        <circle cx={960} cy={540} r={60 * dot} fill="#BFD8FF" opacity={0.3 * dot} />
      </g>
    );
  }
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#020108" />
      <g transform={`translate(960 540) scale(${sx} ${sy}) translate(-960 -540)`}>
        <PlateImg name="living-room-door" />
        {glow > 0 && (
          <g opacity={glow}>
            <path d="M265 748 V330 Q265 170 418 170 Q570 170 570 330 V748 Z" fill="#FFD27A" opacity={0.55 + 0.1 * Math.sin(t * 5)} />
            <path d="M265 748 V330 Q265 170 418 170 Q570 170 570 330 V748" fill="none" stroke="#FFF3C4" strokeWidth={14} />
          </g>
        )}
        {cred >= 0 && <rect x={0} y={0} width={1920} height={1080} fill="#05030F" opacity={0.62 * clamp01(cred / 0.4)} />}
        {cred >= 0 && (
          <g transform={`translate(0 ${credY})`}>
            {[[-150, 520], [-260, 380]].map(([yy, w], i) => <rect key={i} x={1140 - w / 2} y={yy - 14} width={w} height={28} rx={14} fill="#FFFFFF" opacity={0.45} />)}
            <GlowText text="بطولة: أنت" x={1140} y={0} size={96} tone="white" id="c02cred" />
            {[[130, 460], [210, 300]].map(([yy, w], i) => <rect key={i} x={1140 - w / 2} y={yy - 14} width={w} height={28} rx={14} fill="#FFFFFF" opacity={0.45} />)}
          </g>
        )}
        <g opacity={1 - gone}>
          <YouPerson t={t} id="c02youEpA" x={px} y={py} s={s * (1 - 0.12 * gone)} flip sit={standing ? undefined : 'none'} walk={standing && t < T.through + 0.4} />
        </g>
        {t >= T.s13 + 0.4 && (
          <Pop t={t} at={T.s13 + 0.4} x={bubX} y={bubbleHead[1] - 190} k="bubA" sfx={null}>
            <ThoughtBubble x={t < T.through ? bubX : DOOR.x + 80} y={bubbleHead[1] - 190} hx={bubbleHead[0]} hy={bubbleHead[1] - 90} s={1.0} />
          </Pop>
        )}
        {cred >= 0.9 && <NPill text="النهاية" x={1140} y={720} size={84} kind="gold" id="c02-end" p={(cred - 1.15) / 0.3} />}
        {white > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#E8F0FF" opacity={white * 0.85} />}
      </g>
    </g>
  );
};
/** «المطبخ» episode content */
const EpisodeKitchen: React.FC<{t: number}> = ({t}) => (
  <g>
    <PlateImg name="kitchen-inside" />
    <YouPerson t={t} id="c02youEpB" x={1000} y={980} s={1.3} pose={t >= T.s15 - 0.1 ? 'shock' : 'think'} />
    <QMark t={t} at={T.s15 - 0.08} x={1000} y={330} size={190} k="qEpB" />
  </g>
);

/** the archive cabinet (code-drawn so its top drawer can open, slam, crack and lock): centre x, floor y, height h */
const CAB = {x: 1800, y: 900, h: 560};
const Cabinet: React.FC<{t: number; id: string; open: number; shake?: number; crack?: number; chain?: number; label?: number}> = ({t, id, open, shake = 0, crack = 0, chain = 0, label = 0}) => {
  const {x, y, h} = CAB, w = h * 0.6, top = y - h, dh = (h - 60) / 3;
  const dz = 46; // side depth
  const drawer = (k: number) => {
    const dy = top + 30 + k * dh;
    const pull = k === 0 ? open : 0;
    const ox = -pull * 26, oy = pull * 34, sc = 1 + pull * 0.08;
    return (
      <g key={k}>
        {k === 0 && (pull > 0.02 || crack > 0) && (
          <g>
            <rect x={x - w / 2 + 22} y={dy + 4 - Math.max(pull * 60, crack * 14)} width={w - 44} height={Math.max(pull * 60, crack * 14) + 8} fill="#1A1630" stroke={OUT} strokeWidth={5} />
            {crack > 0 && <rect x={x - w / 2 + 24} y={dy - crack * 14 + 2} width={w - 48} height={crack * 14} fill={GOLD} opacity={0.55 + 0.35 * Math.sin(t * 6)} />}
          </g>
        )}
        <g transform={`translate(${x + ox} ${dy + dh / 2 + oy}) scale(${sc}) translate(${-x} ${-(dy + dh / 2)})`}>
          <rect x={x - w / 2 + 18} y={dy} width={w - 36} height={dh - 12} rx={12} fill="#8A97B8" stroke={OUT} strokeWidth={7} />
          <path d={`M${x - w / 2 + 34} ${dy + 14} H${x + w / 2 - 70}`} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.35} />
          <rect x={x - 46} y={dy + dh * 0.22} width={92} height={42} rx={6} fill={k === 0 && label > 0 ? '#FFE07A' : '#DCE3F2'} stroke={OUT} strokeWidth={5} />
          <rect x={x - 60} y={dy + dh * 0.58} width={120} height={20} rx={10} fill="#DCE3F2" stroke={OUT} strokeWidth={5} />
        </g>
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) rotate(${shake * 2}) translate(${-x} ${-y})`}>
      <ellipse cx={x} cy={y + 8} rx={w * 0.7} ry={20} fill="#000" opacity={0.4} />
      <path d={`M${x - w / 2} ${top} L${x - w / 2 - dz} ${top + 30} V${y - 10} L${x - w / 2} ${y} Z`} fill="#4E5A78" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M${x - w / 2} ${top} L${x - w / 2 - dz} ${top + 30} H${x + w / 2 - dz} L${x + w / 2} ${top} Z`} fill="#A9B5D3" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <rect x={x - w / 2} y={top} width={w} height={h} rx={14} fill="#6C7898" stroke={OUT} strokeWidth={9} />
      {[2, 1, 0].map(drawer)}
      {chain > 0 && (
        <g opacity={chain}>
          {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={x - w / 2 + 40 + i * ((w - 80) / 6)} cy={top + 30 + dh * 0.8} rx={22} ry={13} fill="none" stroke={GOLD} strokeWidth={8} />)}
          <g transform={`translate(${x + 4} ${top + 30 + dh * 0.8 + 28})`}>
            <path d="M-18 -6 V-22 A18 18 0 0 1 18 -22 V-6" fill="none" stroke={OUT} strokeWidth={14} />
            <path d="M-18 -6 V-22 A18 18 0 0 1 18 -22 V-6" fill="none" stroke="#E8C25A" strokeWidth={7} />
            <rect x={-30} y={-10} width={60} height={46} rx={10} fill={GOLD} stroke={OUT} strokeWidth={6} />
          </g>
        </g>
      )}
      <g {...{'data-id': id}} />
    </g>
  );
};

/** the reel: «الصالة» (A, archived into the cabinet) + «المطبخ» (B, which also carries the film strip) */
const Reels: React.FC<{t: number}> = ({t}) => {
  const ar = t - T.archive;
  const k1 = ease.inOut(clamp01(ar / 0.35)), k2 = ease.in(clamp01((ar - 0.3) / 0.4));
  const drawerY = CAB.y - CAB.h + 30 + (CAB.h - 60) / 6;
  const ax = lerp(lerp(REEL.x, REEL.x + 120, k1), CAB.x, k2), ay = lerp(lerp(REEL.y, REEL.y - 40, k1), drawerY - 30, k2);
  const as = lerp(1, 0.42, k1) * lerp(1, 0.12, k2);
  const showA = ar < 0.72;
  const episodesB = [{title: 'المطبخ', at: T.epB, children: <EpisodeKitchen t={t} />}];
  return (
    <g>
      <MemoryReel t={t} id="c02reelB" x={REEL.x} y={REEL.y} w={REEL.w} episodes={episodesB} />
      {showA && (
        <g transform={`translate(${ax} ${ay}) scale(${as}) translate(${-REEL.x} ${-REEL.y})`}>
          <clipPath id="c02reelAc"><rect x={-200} y={-200} width={2400} height={REEL.y + HH / 2 + 236} /></clipPath>
          <g clipPath="url(#c02reelAc)">
            <MemoryReel t={t} id="c02reelA" x={REEL.x} y={REEL.y} w={REEL.w} episodes={[{title: 'الصالة', at: T.epA, children: <EpisodeHall t={t} />}]} />
          </g>
          {t >= T.s14 + 0.25 && (
            <Pop t={t} at={T.s14 + 0.25} x={REEL.x + HH * 0.85} y={REEL.y - HH * 0.32} k="rider" sfx="popup">
              <ThoughtBubble x={REEL.x + HH * 0.85} y={REEL.y - HH * 0.32} hx={REEL.x + HH * 0.55} hy={REEL.y - HH * 0.05} s={1.25} glow={0.6 + 0.3 * Math.sin(t * 4)} />
            </Pop>
          )}
        </g>
      )}
    </g>
  );
};

/** the camera over the reel world */
const reelCam = (t: number, K: [number, number, number, number, number?][]) => {
  let c = {x: K[0][1], y: K[0][2], z: K[0][3]};
  for (let i = 1; i < K.length; i++) {
    const [at, x, y, z, d = 0.8] = K[i];
    if (t < at) break;
    const k = ease.inOut(clamp01((t - at) / d));
    c = {x: lerp(c.x, x, k), y: lerp(c.y, y, k), z: lerp(c.z, z, k)};
  }
  return `translate(960 540) scale(${c.z.toFixed(4)}) translate(${(-c.x).toFixed(1)} ${(-c.y).toFixed(1)})`;
};

/** scissors flash at a cut */
const Snip: React.FC<{t: number; at: number; x: number; y: number}> = ({t, at, x, y}) => {
  const e = t - at;
  cueSfx('click', `c02-snip-${at}`, e >= 0 && e < 0.15, x, {at, hit: 0.02});
  if (e < 0 || e > 0.45) return null;
  const k = ease.out(clamp01(e / 0.3));
  return (
    <g opacity={1 - clamp01((e - 0.2) / 0.25)}>
      <line x1={x - 40} y1={y - 160 * k} x2={x + 40} y2={y + 160 * k} stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" />
      <Sparkle x={x} y={y} r={60 * (1 - k * 0.5)} color="#FFF4C8" />
    </g>
  );
};

/** the clapperboard: pops in, claps (the top arm snaps down) */
const Clapper: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => {
  const c = t >= T.clap ? pressIn((t - T.clap) / 0.165) : {s: 1, o: 1};
  const tilt = t < T.clap ? -10 * ease.out(clamp01((t - T.clap + 0.5) / 0.3)) : -10 * (1 - ease.out(clamp01((t - T.clap) / 0.08)));
  return (
    <g transform={`translate(${x} ${y}) scale(${c.s}) rotate(${tilt}) translate(${-x} ${-y})`}>
      <HeroObject t={t} at={T.clap - 0.45} src={EL('film-clapper')} ar={0.823} x={x} y={y} h={230} glow="#FFFFFF" enter="pop" id="c02clap" sparkles={3} />
    </g>
  );
};

// S12 · 76.54 · «يقطّعه حلقات، زي حلقات المسلسل»
export const S12: React.FC<{t: number}> = ({t}) => {
  const cut = clamp01((t - T.snip - 0.3) / 0.01);
  const fly = ease.in(clamp01((t - T.snip - 0.35) / 0.3));
  const grow = ease.inOut(clamp01((t - T.snip - 0.3) / 0.45));
  return (
    <g>
      <Mind t={t} />
      <g transform={reelCam(t, [[T.s12, 960, 540, 1], [T.s12 + 0.6, 960, 520, 0.96, 1.0]])}>
        {/* the long strip, cut in three: the sides fly away, the middle grows into the first episode */}
        {fly < 1 && (
          <g transform="translate(960 540) scale(1.35) translate(-960 -540)">
            <clipPath id="c02cutL"><rect x={-300} y={0} width={960} height={1080} /></clipPath>
            <clipPath id="c02cutR"><rect x={1260} y={0} width={1000} height={1080} /></clipPath>
            <g clipPath="url(#c02cutL)" transform={`translate(${-900 * fly} ${cut * 0})`} opacity={1 - fly}><DayStrip t={t} y={540} reveal={1} id="c02strip12a" /></g>
            <g clipPath="url(#c02cutR)" transform={`translate(${900 * fly} 0)`} opacity={1 - fly}><DayStrip t={t} y={540} reveal={1} id="c02strip12b" /></g>
          </g>
        )}
        {grow < 1 && (
          <g opacity={1 - clamp01((grow - 0.6) / 0.4)} transform={`translate(${REEL.x} ${lerp(540, REEL.y, grow)}) scale(${lerp(1.35, REEL.w / 600, grow)} ${lerp(1.35, HH / 220, grow)}) translate(-960 -540)`}>
            <clipPath id="c02cutM"><rect x={660} y={0} width={600} height={1080} /></clipPath>
            <g clipPath="url(#c02cutM)"><DayStrip t={t} y={540} reveal={1} id="c02strip12c" /></g>
          </g>
        )}
        <Reels t={t} />
        <Clapper t={t} x={1640} y={250} />
      </g>
      <Snip t={t} at={T.snip} x={555} y={540} />
      <Snip t={t} at={T.snip + 0.22} x={1365} y={540} />
    </g>
  );
};

// S13 · 79.22 · ★ «والباب بالنسبة لمخك هو شارة النهاية. أول ما تعدّي منه، مخك يقفل الحلقة القديمة»
export const S13: React.FC<{t: number}> = ({t}) => (
  <g>
    <Mind t={t} />
    <g transform={reelCam(t, [[T.s13, 960, 520, 0.96], [T.s13 + 0.05, 960, 490, 1.27, 1.3]])}>
      <Reels t={t} />
    </g>
  </g>
);

// S14 · 83.94 · «ويحطها في الأرشيف، ويفتح حلقة جديدة اسمها المطبخ»
export const S14: React.FC<{t: number}> = ({t}) => {
  const rise = ease.out(clamp01((t - T.s14 - 0.3) / 0.5));
  const open = ease.out(clamp01((t - T.archive + 0.4) / 0.3)) * (1 - ease.in(clamp01((t - T.slam + 0.08) / 0.08)));
  const shake = t >= T.slam ? Math.exp(-(t - T.slam) * 9) * Math.sin((t - T.slam) * 42) : 0;
  const crack = t >= T.slam + 0.1 ? 1 : 0;
  cueSfx('thump', 'c02-slam', t >= T.slam && t < T.slam + 0.2, 1600, {at: T.slam, hit: 0.02});
  const ring = t >= T.kitchen && t < T.kitchen + 0.7;
  if (ring) cueSfx('sparkle', 'c02-kitchen', t < T.kitchen + 0.2, 900, {at: T.kitchen, hit: 0.1});
  return (
    <g>
      <Mind t={t} />
      <g transform={reelCam(t, [[T.s14, 960, 490, 1.27], [T.s14 + 0.05, 1240, 560, 0.86, 1.0], [T.epB - 0.1, 1120, 540, 0.92, 1.2]])}>
        <g transform={`translate(0 ${(1 - rise) * 800})`}>
          <Cabinet t={t} id="c02cab" open={open} shake={shake} crack={crack} />
        </g>
        <Reels t={t} />
        <NPill text="الأرشيف" x={CAB.x - 20} y={CAB.y - CAB.h - 70} size={60} kind="white" id="c02-archive" p={p3(t, T.slam + 0.1)} />
        <Burst t={t} at={T.kitchen} x={REEL.x} y={REEL.y - HH / 2 - 12} r={130} color="#FFE07A" />
      </g>
    </g>
  );
};

// S15 · 89.08 · «وفكرتك؟ انحفظت في الحلقة اللي قبل»
export const S15: React.FC<{t: number}> = ({t}) => {
  const crack = 1 + 2.2 * ease.out(clamp01((t - T.saved - 0.2) / 0.4));
  const chain = ease.out(clamp01((t - T.saved - 0.45) / 0.3));
  const label = t >= T.before ? 1 : 0;
  const dy = CAB.y - CAB.h + 30;
  cueSfx('click', 'c02-drawer-crack', t >= T.saved + 0.2 && t < T.saved + 0.35, 1700, {at: T.saved + 0.2, hit: 0.1});
  return (
    <g>
      <Mind t={t} />
      <g transform={reelCam(t, [[T.s15, 1000, 520, 1.05], [T.saved - 0.1, 1640, 520, 1.38, 0.8]])}>
        <Cabinet t={t} id="c02cab" open={0} crack={crack} chain={chain} label={label} />
        {crack > 1.2 && (
          <g transform={`translate(${CAB.x - 60} ${dy - 30 * (crack - 1) / 2.2 - 6})`} opacity={clamp01((crack - 1.2) / 0.6)}>
            <circle r={60} fill="#2BD17E" opacity={0.3} />
            <ArtIcon name="phone-charger" s={96} />
          </g>
        )}
        <Reels t={t} />
        <NPill text="الصالة" x={CAB.x} y={dy + 52} size={52} kind="gold" id="c02-drawer-label" p={p3(t, T.before)} />
      </g>
    </g>
  );
};

/** a gold key icon (centre 0,0, ≈ 110 wide) */
const Key: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <circle r={58} fill={GOLD} opacity={0.3} />
    <circle cx={-24} cy={0} r={24} fill={GOLD} stroke={OUT} strokeWidth={6} />
    <circle cx={-24} cy={0} r={9} fill="#3A2200" />
    <path d="M0 -8 H52 V8 H44 V22 H32 V8 H0 Z" fill={GOLD} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
  </g>
);

/** dust: a key (or anything) dissolving into gold specks from `at` */
const Dust: React.FC<{t: number; at: number; x: number; y: number}> = ({t, at, x, y}) => {
  const e = t - at;
  if (e < 0 || e > 1.1) return null;
  return (
    <g>
      {Array.from({length: 22}, (_, i) => {
        const a = rand(i * 3.1) * Math.PI * 2, sp = 60 + rand(i * 7.7) * 150, k = ease.out(clamp01(e / 1.0));
        return <circle key={i} cx={x + Math.cos(a) * sp * k} cy={y + Math.sin(a) * sp * k - 60 * k} r={4 + rand(i) * 6} fill={GOLD} opacity={1 - k} />;
      })}
    </g>
  );
};

const SIT16 = {x: 1300, y: 920, s: 1.1};
const head16: [number, number] = [SIT16.x, SIT16.y - 270 * SIT16.s];

// S16 · 91.74 · «والأغرب من كذا: دراسة ثانية لقت إن مجرد إنك…»
const Study: React.FC<{t: number; docOut?: number}> = ({t, docOut}) => {
  const sitIn = ease.out(clamp01((t - T.imagine + 0.2) / 0.4));
  const line = ease.out(clamp01((t - T.imagine - 0.3) / 0.6));
  const [hx, hy] = head16;
  return (
    <g>
      <ScienceWorld t={t} id="c02sci16" />
      <HoloRing x={SIT16.x} y={SIT16.y + 5} rx={300} t={t} />
      {(docOut === undefined || t < docOut + 0.3) && (
        <g opacity={docOut !== undefined ? 1 - clamp01((t - docOut) / 0.25) : 1} transform={`translate(${docOut !== undefined ? -700 * ease.in(clamp01((t - docOut) / 0.3)) : 0} 0)`}>
          <RevealRing t={t} at={T.s16 + 0.04} x={560} y={470} r={220} boom={false} />
          <HeroObject t={t} at={T.s16 + 0.04} draw={documentArt()} ar={0.74} x={560} y={470} h={340} glow="#FFFFFF" enter="pop" id="c02doc" />
          <NPill text="دراسة ثانية" x={560} y={720} size={52} kind="white" id="c02-study" p={p3(t, T.study + 0.15)} />
        </g>
      )}
      {sitIn > 0 && (
        <g opacity={sitIn} transform={`translate(0 ${(1 - sitIn) * 60})`}>
          <YouPerson t={t} id="c02you16" x={SIT16.x} y={SIT16.y} s={SIT16.s} sit="chair" flip />
        </g>
      )}
      {line > 0 && (
        <path d={`M${hx - 40} ${hy - 110} Q${hx - 160} ${hy - 260} ${hx - 330} ${hy - 300}`} fill="none" stroke={GOLD} strokeWidth={10} strokeLinecap="round" strokeDasharray={`2 26`} opacity={line} />
      )}
    </g>
  );
};
export const S16: React.FC<{t: number}> = ({t}) => (
  <g>
    <Study t={t} />
    {t >= T.imagine + 0.4 && (
      <Pop t={t} at={T.imagine + 0.4} x={head16[0]} y={head16[1] - 170} k="key16" sfx="sparkle">
        <g transform={`translate(${head16[0]} ${head16[1] - 170 + Math.sin(t * 2.4) * 6})`}><Key /></g>
      </Pop>
    )}
  </g>
);

/** the imagination cloud with the ghost you walking through a dashed door */
const Imagination: React.FC<{t: number}> = ({t}) => {
  const bloom = ease.out(clamp01((t - T.s17 + 0.1) / 0.45));
  const cx = 720, cy = 400;
  const [gx] = move(t, T.ghostDoor - 0.5, [960, 0], [560, 0], 1.0);
  const gone = clamp01((t - T.ghostDoor - 0.55) / 0.4);
  const doorIn = ease.out(clamp01((t - T.ghostDoor) / 0.3));
  if (bloom <= 0) return null;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${popRef(bloom).s}) translate(${-cx} ${-cy})`} opacity={bloom}>
      <path d="M260 560 Q170 470 260 380 Q230 240 380 220 Q450 120 600 160 Q720 80 860 150 Q1010 130 1060 260 Q1180 320 1120 450 Q1150 580 1000 600 Q900 680 760 620 Q620 690 500 620 Q330 660 260 560 Z"
        fill="#2A1A5A" stroke={GOLD} strokeWidth={10} strokeLinejoin="round" />
      <path d="M260 560 Q170 470 260 380 Q230 240 380 220 Q450 120 600 160 Q720 80 860 150 Q1010 130 1060 260 Q1180 320 1120 450 Q1150 580 1000 600 Q900 680 760 620 Q620 690 500 620 Q330 660 260 560 Z"
        fill="none" stroke={GOLD} strokeWidth={30} opacity={0.2} />
      {doorIn > 0 && (
        <g opacity={doorIn}>
          <rect x={470} y={300} width={150} height={270} rx={12} fill="#FFFFFF" opacity={0.12} />
          <rect x={470} y={300} width={150} height={270} rx={12} fill="none" stroke="#FFFFFF" strokeWidth={8} strokeDasharray="22 14" />
        </g>
      )}
      <g opacity={0.82 * (1 - gone)}>
        <YouPerson t={t} id="c02ghost" x={gx} y={575} s={0.62} flip walk={t >= T.ghostDoor - 0.5 && t < T.ghostDoor + 0.6} rim="#FFFFFF" body="#7A8AD8" />
      </g>
    </g>
  );
};

// S17 · 95.52 · «تتخيل نفسك تمشي من باب يكفي يخليك تنسى أكثر»
export const S17: React.FC<{t: number}> = ({t}) => {
  const [hx, hy] = head16;
  const keyGone = t >= T.forget;
  cueSfx('swish', 'c02-poof', keyGone && t < T.forget + 0.2, hx, {at: T.forget, hit: 0.05});
  return (
    <g>
      <Study t={t} docOut={T.s17 - 0.3} />
      <Imagination t={t} />
      {!keyGone && <g transform={`translate(${hx} ${hy - 170 + Math.sin(t * 2.4) * 6})`}><Key /></g>}
      <Dust t={t} at={T.forget} x={hx} y={hy - 170} />
      <NPill text="تنسى أكثر" x={hx} y={hy - 200} size={56} kind="red" id="c02-forget" p={p3(t, T.forget + 0.4)} />
    </g>
  );
};

/** a dashed imaginary door (centre x, bottom y) swinging open by `sw` 0..1 */
const DashDoor: React.FC<{x: number; y: number; sw: number; t: number; i: number}> = ({x, y, sw, t, i}) => {
  const w = 170, h = 300, b = Math.sin(t * 1.3 + i * 2) * 10;
  return (
    <g transform={`translate(0 ${b})`}>
      <rect x={x - w / 2} y={y - h} width={w} height={h} rx={14} fill="#FFFFFF" opacity={0.08 + 0.25 * sw} />
      <rect x={x - w / 2} y={y - h} width={w} height={h} rx={14} fill="none" stroke="#FFFFFF" strokeWidth={8} strokeDasharray="24 14" opacity={0.85} />
      <g transform={`translate(${x - w / 2} 0) scale(${1 - 0.75 * sw} 1) translate(${-(x - w / 2)} 0)`}>
        <rect x={x - w / 2 + 10} y={y - h + 10} width={w - 20} height={h - 20} rx={10} fill="#3A2A7A" stroke="#C9B8FF" strokeWidth={5} strokeDasharray="14 10" opacity={0.9} />
      </g>
    </g>
  );
};

// S18 · 99.08 · «يعني حتى الأبواب اللي في خيالك تمسح ذاكرتك»
export const S18: React.FC<{t: number}> = ({t}) => {
  const XS = [1240, 860, 480]; // right → left (Arabic order)
  const wipeAt = (i: number) => T.wipe + i * 0.25;
  return (
    <g>
      <Mind t={t} />
      <g transform="translate(860 560) scale(1.18) translate(-860 -560)">
      {XS.map((x, i) => {
        const at = T.s18 + 0.1 + i * 0.12;
        const sw = ease.out(clamp01((t - wipeAt(i)) / 0.25)) * (1 - ease.inOut(clamp01((t - wipeAt(i) - 0.6) / 0.5)));
        return <Pop key={x} t={t} at={at} x={x} y={430} k={`dd${i}`} sfx={i === 0 ? 'popup' : null}><DashDoor x={x} y={580} sw={sw} t={t} i={i} /></Pop>;
      })}
      {XS.map((x, i) => {
        const at = T.tiles + i * 0.12;
        const wk = ease.inOut(clamp01((t - wipeAt(i) - 0.05) / 0.3));
        cueSfx('whoosh', `c02-gust-${i}`, t >= wipeAt(i) && t < wipeAt(i) + 0.2, x, {at: wipeAt(i), hit: 0.12});
        const gust = t >= wipeAt(i) && t < wipeAt(i) + 0.5 ? 1 - (t - wipeAt(i)) / 0.5 : 0;
        return (
          <g key={`t${x}`}>
            {gust > 0 && [0, 1, 2].map((j) => <path key={j} d={`M${x - 70 + j * 60} 520 Q${x - 40 + j * 60} ${640 + 40 * (1 - gust)} ${x - 80 + j * 60} 720`} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={gust * 0.8} />)}
            <Pop t={t} at={at} x={x} y={790} k={`tile${i}`} sfx={i === 0 ? 'pop' : null}>
              <g transform={`translate(${x} 790)`}>
                <rect x={-110} y={-80} width={220} height={160} rx={18} fill="#2A1E52" stroke={GOLD} strokeWidth={7} />
                <clipPath id={`c02tile${i}`}><rect x={-110 + 220 * wk} y={-80} width={220} height={160} /></clipPath>
                <g clipPath={`url(#c02tile${i})`}>
                  {i === 0 ? <Key s={0.9} /> : i === 1 ? <ArtIcon name="phone-charger" s={120} /> : (
                    <g><circle cx={-32} r={24} fill="none" stroke="#DCE3F2" strokeWidth={8} /><circle cx={32} r={24} fill="none" stroke="#DCE3F2" strokeWidth={8} /><path d="M-8 0 H8" stroke="#DCE3F2" strokeWidth={8} /></g>
                  )}
                </g>
                {wk > 0 && wk < 1 && <line x1={-110 + 220 * wk} y1={-80} x2={-110 + 220 * wk} y2={80} stroke="#FFFFFF" strokeWidth={10} />}
              </g>
            </Pop>
          </g>
        );
      })}
      </g>
    </g>
  );
};

// S19 · 102.44 · «المرة الجاية لما تنسى ليش دخلت المطبخ، اعرف إن مخك مو خربان»
export const S19: React.FC<{t: number}> = ({t}) => {
  const [hx, hy] = head11();
  const A = {at: T.s19, dur: 0.9, x: hx, y: hy, r: PORT_R, reverse: true};
  const glance = ease.inOut(clamp01((t - T.tag - 0.15) / 0.3));
  return (
    <g>
      <g transform={portalT(t, A)}>
        <KitchenClose t={t} id="c02k19" pose="idle" glance={glance} />
        <QMark t={t} at={T.q} x={hx - 190} y={hy - 170} size={120} k="q19" out={T.tag - 0.2} />
      </g>
      <HeadPortal t={t} id="c02portalOut" {...A}><Mind t={t} /></HeadPortal>
      <GlitchTag t={t} id="c02tag19" at={T.tag} x={hx + 250} y={hy - 150} s={1.3} rot={-12} pin={{x: hx + 60, y: hy - 90}} />
    </g>
  );
};

// S20 · 106.16 · «مخك بس منظم بزيادة» — the door snaps into socket 1, the red tag hangs, the brain glows smugly
export const S20: React.FC<{t: number}> = ({t}) => {
  const P = boardP(t, 'c02b20', undefined);
  const smug = t >= T.smug ? Math.sin(Math.PI * clamp01((t - T.smug) / 0.9)) : 0;
  return (
    <g transform={brainCamT(t, P)}>
      <NightSky t={t} id="c02b20-sky" />
      <GridFloor id="c02b20-floor" t={t} wide />
      {smug > 0 && <ellipse cx={board.x} cy={board.y} rx={330} ry={260} fill={AMBER} opacity={0.3 * smug} />}
      <BrainBoard {...P} />
      {smug > 0 && [0, 1, 2, 3].map((i) => <Sparkle key={i} x={board.x + Math.cos(i * 1.7) * 230} y={board.y - 60 + Math.sin(i * 2.3) * 150} r={20 * smug} o={smug} color="#FFF4C8" />)}
    </g>
  );
};
