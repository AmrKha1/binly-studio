// Custom shots for C03 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C03 · 113.32–198.44 · "حجر أصفر بفرنكين" — the Florentine diamond: sold as glass for two francs, "lost" for a century,
// found where it never left (a cardboard suitcase in a Canadian bank vault).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, lerp, noise1, popRef} from '../../../kit/anim';
import {GlowText, GridFloor, NPill, NightSky, RevealRing, Sparkle, WordPop, YearBadge, textWidth} from '../../../kit/night';
import {CountNumber, Flash, HeroObject, Mark, Rays, Bubble} from '../../../kit/night-fx';
import {PaperMap, Route, StoryPerson} from '../../../kit/night-worlds';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {CloudWorld} from '../../../kit/night-props';
import {CalendarCard, WarWorld} from '../../../kit/night-data';
import {Callout, Measure, Newspapers, PaperStorm, QuoteCard} from '../../../kit/night-story';
import {NightMap, nightProj} from '../../../kit/night-maps';
import {Contender, PodiumGame, boardCamT} from '../../../kit/night-game';
import {Stamp} from '../../../kit/night-fx';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {CardCase, EmpressZita, HabsburgEmperor, LostTag, SearchBeam} from '../shared';
import {OUT, popAt} from '../shared/util';

const T = {
  open: 113.32, //    "وهالشي"
  tagIn: 113.32, //   the egg's tag swings in
  back: 115.48, //    "ثروة" → restamp «رجعت ✔»
  mystery: 117.06, // "مو جديد أبد" → the diamond silhouette
  field: 118.1, //    "تقول قصة قديمة"
  old: 118.47, //     "قصة قديمة"
  centuries: 120.08, // "قبل قرون"
  battle: 120.91, //  "معركة بأوروبا"
  duke: 121.94, //    "انقتل دوق"
  finder: 122.8, //   "وجا واحد"
  walkIn: 123.12, //  "وجا واحد"
  soldier: 124.12, // "يقولون جندي"
  farmer: 125.34, //  "ويقولون فلاح"
  found: 125.8, //    "ولقى"
  stone: 126.9, //    "حجر أصفر"
  glass0: 127.72, //  "حسبه"
  glass: 128.26, //   "قزاز"
  sold: 128.68, //    "وباعه"
  francs: 129.38, //  "بفرنكين" (coin 1)
  coin2: 129.6, //    coin 2
  hero: 129.96, //    "هالقزاز" (S5 template)
  carat: 132.42, //   "137"
  caratW: 133.68, //  "قيراط"
  yellow: 134.62, //  "أصفر"
  size: 135.36, //    "وحجمها"
  golf: 137.06, //    "قد كرة القولف"
  map: 137.92, //     "ولفّت"
  tour: 138.58, //    "ولفّت"
  crowns: 139.42, //  "أقوى عائلات" — hop 1
  hop2: 140.0,
  hop3: 140.58,
  settle: 140.97, //  "استقرت"
  habsburg: 142.44, // "هابسبورغ"
  austria: 143.76, // "النمسا"
  palace: 144.44, //  "سنة 1918"
  y1918: 144.76, //   "1918"
  fall: 147.12, //    "تطيح"
  emperor: 147.54, // "والإمبراطور"
  swiss0: 148.56, //  "يطلع"
  swiss: 148.98, //   "لسويسرا"
  swissW: 149.56,
  jewels: 150.24, //  "مجوهرات العائلة"
  papers: 151.38, //  "وبعدها بكم سنة"
  paper1: 152.66, //  "الجرايد"
  paper2: 153.26, //  "تكتب"
  vanished: 154.74, // "اختفت"
  fog: 155.26, //     "100 سنة"
  whole: 156.68, //   "كاملة"
  people: 157.22, //  "والناس"
  theories: 158.18, // "نظريات"
  stolen: 158.78, //  "انسرقت"
  cut: 160.1, //      "انقصّت"
  sold3: 161.02, //   "انباعت قطع"
  nov0: 162.06, //    "لين"
  nov: 162.31, //     "نوفمبر"
  y2025: 163.04, //   "2025"
  press: 163.52, //   "أحفاد العائلة"
  heirs: 164.51,
  media: 165.68, //   "للإعلام"
  say: 166.72, //     "ترى الألماسة"
  never: 168.12, //   "ما ضاعت أصلًا"
  zita0: 168.46, //   "اللي صار"
  zita: 170.02, //    "زيتا"
  flee: 170.82, //    "هاربة"
  ww2: 172.14, //     "الحرب العالمية الثانية"
  case0: 173.42,
  drop: 173.73, //    "حطت الألماسة"
  rest: 175.12, //    "باقي المجوهرات"
  shut: 175.9, //     "شنطة"
  latch: 176.2, //    "كرتون"
  sea: 176.64, //     "وطلعت"
  usa: 177.5, //      "لأمريكا"
  canada: 178.8, //   "لكندا"
  bank: 179.24, //    "وهناك"
  clunk: 180.42, //   "خزنة بنك"
  family: 181.14, //  "والعائلة"
  hush: 181.86, //    "سكتت"
  quote0: 182.32,
  heir: 182.65, //    "وأحد الأحفاد"
  quote: 183.4, //    "اختصرها"
  few: 185.56, //     "اللي يعرفون"
  safe: 186.22, //    "زاد الأمان"
  vault: 187.28, //   "يعني" — lamp on
  sweep2: 189.26, //  "القرن العشرين"
  findIt: 189.78, //  "ما كانت ضايعة"
  secret: 191.58, //  "سر عائلي"
  payoff: 193.02, //  "شنطة كرتون"
  carton: 193.32, //  "كرتون"
  board: 194.2, //    "وكم قيمتها"
  today: 194.68, //   "اليوم؟"
  nobody: 195.04, //  "ولا أحد يعرف"
  family2: 195.94, // "لأن العائلة"
  noSell: 197.24, //  "ما راح نبيعها"
  end: 198.44,
};

const EL = (n: string) => `ar-lost-treasures/el/${n}.png`;
const BG = (n: string) => `ar-lost-treasures/bg/${n}.jpg`;
const AR = {diamond: 1.245, egg: 0.619, casket: 1.026, suitcase: 1.102, vault: 1.091, lamp: 1.429, padlock: 0.979};
const GOLD = '#FCC018', DGLOW = '#FFE066';

/** a cut-out art image centred at (x, y), h tall */
const Art: React.FC<{src: string; x: number; y: number; h: number; ar: number; filter?: string; o?: number}> = ({src, x, y, h, ar, filter, o = 1}) => {
  const w = h * ar;
  return (
    <foreignObject x={x - w / 2} y={y - h / 2} width={w} height={h} opacity={o}>
      <Img src={staticFile(src)} style={{width: w, height: h, filter}} />
    </foreignObject>
  );
};
/** zoom z around (cx, cy) */
const zoomT = (cx: number, cy: number, z: number) => `translate(${cx} ${cy}) scale(${z}) translate(${-cx} ${-cy})`;
const FadeOut: React.FC<{t: number; out?: number; children?: React.ReactNode}> = ({t, out, children}) => {
  const o = out === undefined ? 1 : 1 - clamp01((t - out) / 0.2);
  return o <= 0 ? null : <g opacity={o}>{children}</g>;
};

// ── THE BOARD (videos/ar-lost-treasures/board.json — only the two entries C03 touches; later ones arrive after 198 s) ──
const BOARD: Contender[] = [
  {id: 'egg', label: '33 مليون $', at: 41.28, src: EL('imperial-golden-egg'), ar: AR.egg, value: 33},
  {id: 'diamond', label: 'ولا أحد يعرف', at: 195.04, src: EL('yellow-diamond'), ar: AR.diamond, value: 90, mystery: 117.06},
];
// board-world layout (PodiumGame: x0 760, base 836, maxH 290): egg alone at x 760 (h 290); after the diamond's silhouette
// arrives the diamond is champion at 760 (h 290) and the egg steps aside to x ≈ 1046 (h ≈ 204).
const EGG_TAG0 = {x: 1016, y: 690}; // hanging beside the egg's podium (right side)
const EGG_TAG1 = {x: 1292, y: 742}; // after the egg steps aside

/** the egg's lost-property tag — clips to its podium, restamped «رجعت ✔»; follows the egg when it steps aside */
const EggTag: React.FC<{t: number}> = ({t}) => {
  const [dx, dy] = move(t, T.mystery, [0, 0], [EGG_TAG1.x - EGG_TAG0.x, EGG_TAG1.y - EGG_TAG0.y], 0.55);
  const sc = moveTo(t, T.mystery, 1, 0.82, 0.55);
  return (
    <g transform={`translate(${EGG_TAG0.x + dx} ${EGG_TAG0.y + dy}) scale(${sc}) translate(${-EGG_TAG0.x} ${-EGG_TAG0.y})`}>
      <LostTag t={t} id="c03-eggtag" x={1330} y={330} s={0.5} at={T.tagIn} title="بيضة ذهب" titleSize={64}
        art={{src: EL('imperial-golden-egg'), ar: AR.egg, h: 170}}
        stamps={[{text: 'ضايعة', tone: 'red', at: T.tagIn - 1.2}, {text: 'رجعت ✔', tone: 'green', at: T.back}]}
        fly={{at: T.tagIn + 0.04, x: EGG_TAG0.x, y: EGG_TAG0.y, s: 0.55, dur: 0.44}} />
    </g>
  );
};

// S1 · 113.32 · "وهالشي، إن أحد يمسك ثروة بيده ويحسبها رخيصة، مو جديد أبد."
export const S1: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="c03s1sky" />
    <g transform={boardCamT(t, {entries: BOARD})}>
      <GridFloor id="c03s1f" t={t} wide />
      <PodiumGame t={t} id="board" entries={BOARD} />
      <EggTag t={t} />
    </g>
  </>
);

// ── the battlefield (bg/battlefield-dusk.jpg) — S2 + S3 ─────────────────────────────────────────────────────────────────
const POLE = {x: 560, y: 938, len: 560};
/** a tall plain red-gold banner on a pole (no emblem); ang = tilt in degrees (0 upright, ≈ 82 lying in the mud) */
const Banner: React.FC<{t: number; ang: number; lie: number}> = ({t, ang, lie}) => {
  const wave = (k: number) => Math.sin(t * 3.1 + k) * 10 * (1 - lie);
  const cw = 190 * lerp(1, 0.36, lie); // cloth width shrinks as it lies flat (seen from a low angle)
  const top = -POLE.len;
  const cloth = `M-8 ${top + 30} L${-8 - cw} ${top + 30 + wave(0) * 0.3} L${-8 - cw + wave(1) * 0.4} ${top + 300} L${-8 - cw / 2} ${top + 250 + wave(2)} L-8 ${top + 300} Z`;
  return (
    <g transform={`translate(${POLE.x} ${POLE.y}) rotate(${ang})`}>
      <path d={cloth} fill="#C8283A" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M-14 ${top + 44} L${-2 - cw} ${top + 44}`} stroke={GOLD} strokeWidth={14 * lerp(1, 0.6, lie)} strokeLinecap="round" />
      <path d={`M${-8 - cw * 0.5} ${top + 60} V${top + 236}`} stroke={GOLD} strokeWidth={10 * lerp(1, 0.5, lie)} strokeLinecap="round" opacity={0.85} />
      <rect x={-9} y={top} width={18} height={POLE.len} rx={8} fill="#6A4424" stroke={OUT} strokeWidth={6} />
      <circle cx={0} cy={top - 6} r={16} fill={GOLD} stroke={OUT} strokeWidth={6} />
    </g>
  );
};
/** an empty knight's helmet (great helm) lying on its side; rot = roll angle */
const Helmet: React.FC<{x: number; y: number; rot: number; s?: number}> = ({x, y, rot, s = 1.35}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-56 40 V-14 Q-56 -62 0 -64 Q56 -62 56 -14 V40 Q0 54 -56 40 Z" fill="#A9B2C6" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-40 -40 Q-10 -56 22 -50" fill="none" stroke="#E6ECF8" strokeWidth={7} strokeLinecap="round" />
    <path d="M10 -60 V44" stroke="#7A8299" strokeWidth={6} />
    <rect x={-48} y={-12} width={96} height={13} rx={6} fill="#14101C" />
    <path d="M-30 14 h60 M-30 26 h60" stroke="#14101C" strokeWidth={5} strokeLinecap="round" strokeDasharray="5 9" />
    <path d="M-56 34 Q0 50 56 34" fill="none" stroke="#6E7690" strokeWidth={6} />
  </g>
);
const bannerAng = (t: number) => {
  if (t < T.duke - 0.05) return Math.sin(t * 1.3) * 1.6;
  const e = t - (T.duke - 0.05);
  if (e < 0.62) return 82 * ease.in(e / 0.62);
  const f = e - 0.62;
  return 82 - 6 * Math.exp(-6 * f) * Math.sin(16 * f);
};
const HELM_REST = {x: 836, y: 948};
const helmetPos = (t: number) => {
  const [hx] = move(t, T.duke + 0.18, [1080, 0], [HELM_REST.x, 0], 0.95, ease.out);
  return {x: hx, y: HELM_REST.y, rot: -((1080 - hx) / 58) * (180 / Math.PI)};
};
const FieldPlate: React.FC<{t: number}> = ({t}) => (
  <>
    <PlateWorld t={t} src={BG('battlefield-dusk')} id="c03field" look="natural" from={{x: 0.5, y: 0.5, s: 1}} to={{x: 0.5, y: 0.5, s: 1}} />
    <PlateFx t={t} kind="smoke" density={0.9} seed={3} />
  </>
);

// S2 · 118.10 · "تقول قصة قديمة إن قبل قرون، في معركة بأوروبا، انقتل دوق."
export const S2: React.FC<{t: number}> = ({t}) => {
  const z = lerp(1, 1.07, ease.inOut(clamp01((t - T.field) / 4.7)));
  const h = helmetPos(t);
  const lunge = ease.inOut(clamp01((t - (T.battle - 0.35)) / 0.35));
  const back = ease.out(clamp01((t - (T.battle + 0.25)) / 0.4));
  const kx = 18 * lunge - 10 * back;
  const ko = clamp01((t - (T.battle - 1.0)) / 0.4);
  const helmetOn = t >= T.duke + 0.18;
  cueSfx('sparkle', 'c03-clash1', t >= T.battle && t < T.battle + 0.3, 1260, {at: T.battle, hit: 0.03});
  cueSfx('thump', 'c03-helmet', t >= T.duke + 1.0 && t < T.duke + 1.3, HELM_REST.x, {at: T.duke + 1.0, gain: 0.8});
  return (
    <g>
      <g transform={zoomT(960, 600, z)}>
        <FieldPlate t={t} />
        {/* far knights clashing in the mist (silhouettes on the horizon) */}
        <g opacity={ko * 0.9}>
          <StoryPerson t={t} id="c03-kn1" role="knight" x={1212 + kx} y={468} s={0.21} pose={t > T.battle - 0.35 && t < T.battle + 0.4 ? 'point' : 'up'} body="#3A2C44" rim="#F0A060" />
          <StoryPerson t={t} id="c03-kn2" role="knight" x={1318 - kx} y={468} s={0.21} flip pose={t > T.battle - 0.2 && t < T.battle + 0.5 ? 'point' : 'up'} body="#2C2A40" rim="#F0A060" />
          <Sparkle x={1265} y={410} r={30 * popRef(clamp01((t - T.battle) / 0.3)).s * (1 - clamp01((t - T.battle - 0.3) / 0.3))} o={1} color="#FFF4C8" />
          <Sparkle x={1258} y={398} r={24 * popRef(clamp01((t - T.battle - 0.3) / 0.3)).s * (1 - clamp01((t - T.battle - 0.6) / 0.3))} o={1} color="#FFF4C8" />
        </g>
        {/* the duke's banner falls into the mud; his empty helmet rolls to rest beside it */}
        <Banner t={t} ang={bannerAng(t)} lie={ease.inOut(clamp01((t - T.duke) / 0.7))} />
        {helmetOn && <Helmet x={h.x} y={h.y} rot={h.rot} />}
      </g>
      <NPill text="قصة قديمة" x={1560} y={176} size={48} kind="grey" id="c03s2a" p={(t - T.old) / 0.3} />
      <NPill text="قبل قرون" x={1560} y={268} size={48} kind="white" id="c03s2b" p={(t - T.centuries) / 0.3} />
      <NPill text="دوق" x={HELM_REST.x + 10} y={828} size={52} kind="white" id="c03s2c" p={(t - T.duke - 0.35) / 0.3} />
    </g>
  );
};

// S3 · 122.80 · "وجا واحد، يقولون جندي ويقولون فلاح، ولقى معه حجر أصفر."
const STONE = {x: 968, y: 940};
export const S3: React.FC<{t: number}> = ({t}) => {
  const z = lerp(1.14, 1.22, ease.inOut(clamp01((t - T.finder) / 4.9)));
  const [wx] = move(t, T.walkIn - 0.1, [1760, 0], [1180, 0], 1.0);
  const walking = t < T.walkIn + 0.95;
  const split = ease.inOut(clamp01((t - T.soldier) / 0.45));
  const split2 = ease.inOut(clamp01((t - T.farmer) / 0.45));
  const merge = ease.inOut(clamp01((t - T.found) / 0.4));
  const sx = lerp(lerp(1180, 1010, split), 1150, merge);
  const fx = lerp(lerp(1180, 1350, split2), 1150, merge);
  const ghostO = 0.78 * (1 - merge);
  const baseO = (1 - split) + merge; // the plain figure: fades out on the split, back on the merge
  const bend = ease.inOut(clamp01((t - T.found - 0.15) / 0.5));
  const glint = clamp01((t - T.stone) / 0.3);
  cueSfx('swish', 'c03-split1', t >= T.soldier && t < T.soldier + 0.3, 1010, {at: T.soldier, hit: 0.15});
  cueSfx('swish', 'c03-split2', t >= T.farmer && t < T.farmer + 0.3, 1350, {at: T.farmer, hit: 0.15});
  cueSfx('swish', 'c03-merge', t >= T.found && t < T.found + 0.3, 1150, {at: T.found, hit: 0.3, gain: 0.8});
  cueSfx('sparkle', 'c03-stone', t >= T.stone && t < T.stone + 0.3, STONE.x, {at: T.stone, hit: 0.1});
  const S = 0.82, FY = 912;
  return (
    <g>
      <g transform={zoomT(860, 900, z)}>
        <FieldPlate t={t} />
        <Banner t={t} ang={82} lie={1} />
        <Helmet x={HELM_REST.x} y={HELM_REST.y} rot={helmetPos(T.duke + 3).rot} />
        {/* the yellow stone, half in the mud — it glints on «حجر أصفر» */}
        <g>
          <circle cx={STONE.x} cy={STONE.y - 6} r={70 * glint} fill="#FFE066" opacity={0.35 * glint} />
          <path d={`M${STONE.x - 26} ${STONE.y} Q${STONE.x - 24} ${STONE.y - 26} ${STONE.x} ${STONE.y - 28} Q${STONE.x + 26} ${STONE.y - 24} ${STONE.x + 26} ${STONE.y} Z`}
            fill={glint > 0 ? '#E8C34A' : '#A8925A'} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
          <path d={`M${STONE.x - 12} ${STONE.y - 16} l8 -6`} stroke="#FFF4C8" strokeWidth={5} strokeLinecap="round" opacity={0.4 + 0.6 * glint} />
          <ellipse cx={STONE.x} cy={STONE.y + 2} rx={40} ry={8} fill="#3A2A20" opacity={0.6} />
          {glint > 0 && <Sparkle x={STONE.x + 10} y={STONE.y - 30} r={26 * popRef(glint).s * (0.75 + 0.25 * Math.sin(t * 9))} o={1} color="#FFF4C8" />}
        </g>
        {/* the finder: walks in, splits into "a soldier?" / "a farmer?", merges and bends to the mud */}
        {baseO > 0.01 && t >= T.walkIn - 0.1 && (
          <g opacity={Math.min(1, baseO)} transform={`rotate(${-22 * bend} ${lerp(wx, 1150, merge)} ${FY})`}>
            <StoryPerson t={t} id="c03-finder" role="man" hair="short" hairColor="#3A2A22" body="#6B5038" x={lerp(wx, 1150, merge)} y={FY} s={S} flip pose={walking ? 'walk' : bend > 0.3 ? 'hold' : 'idle'} />
          </g>
        )}
        {split > 0 && ghostO > 0.01 && (
          <g opacity={ghostO * split}>
            <StoryPerson t={t} id="c03-soldier" role="soldier" hatColor="#9AA3B5" body="#6B4F3A" x={sx} y={FY} s={S} flip />
          </g>
        )}
        {split2 > 0 && ghostO > 0.01 && (
          <g opacity={ghostO * split2}>
            <StoryPerson t={t} id="c03-farmer" role="farmer" body="#4E6B3A" x={fx} y={FY} s={S} flip />
          </g>
        )}
      </g>
      {/* labels in screen space (they leave when the two merge) */}
      <FadeOut t={t} out={T.found}>
        <NPill text="جندي؟" x={860 + z * (1010 - 860)} y={900 + z * (FY - 330 * S - 170 - 900)} size={52} kind="white" id="c03s3s" p={(t - T.soldier - 0.1) / 0.3} />
        <NPill text="فلاح؟" x={860 + z * (1350 - 860)} y={900 + z * (FY - 330 * S - 170 - 900)} size={52} kind="white" id="c03s3f" p={(t - T.farmer - 0.1) / 0.3} />
        {t >= T.farmer && (
          <g transform={`translate(${860 + z * (1180 - 860)} ${900 + z * (FY - 270 - 900)}) scale(${popRef(clamp01((t - T.farmer - 0.2) / 0.3)).s})`}>
            <GlowText text="؟" x={0} y={0} size={120} tone="gold" id="c03s3q" />
          </g>
        )}
      </FadeOut>
      <NPill text="حجر أصفر" x={860 + z * (STONE.x - 860) - 120} y={900 + z * (STONE.y - 900) - 150} size={52} kind="gold" id="c03s3st" p={(t - T.stone - 0.05) / 0.3} />
    </g>
  );
};

// ── S4 ★ SIGNATURE · 127.72 · "حسبه قزاز… وباعه بفرنكين." ──────────────────────────────────────────────────────────
/** a stylised hand, palm UP (the finder's): dark cast skin, coloured rim; children sit in the palm (under the thumb) */
const HandUp: React.FC<{x: number; y: number; s?: number; rim: string; children?: React.ReactNode}> = ({x, y, s = 1, rim, children}) => {
  const P = (d: string, fill: string, w = 14) => (
    <>
      <path d={d} fill={fill} stroke={OUT} strokeWidth={w} strokeLinejoin="round" />
      <path d={d} fill="none" stroke={rim} strokeWidth={4.5} strokeLinejoin="round" opacity={0.95} />
    </>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* sleeve from the left */}
      <path d="M-460 -96 L-112 -74 Q-92 0 -112 76 L-460 110 Z" fill="#4A3424" stroke={OUT} strokeWidth={14} strokeLinejoin="round" />
      <path d="M-128 -74 Q-108 0 -128 76" fill="none" stroke="#A88660" strokeWidth={22} strokeLinecap="round" />
      {/* four fingers extended to the right, side by side (behind the palm) */}
      {[150, 176, 166, 136].map((len, i) => {
        const y0 = -44 + i * 29;
        return (
          <g key={i} transform={`rotate(${(i - 1.5) * 5} 60 ${y0})`}>
            {P(`M40 ${y0 - 15} H${60 + len} Q${76 + len} ${y0} ${60 + len} ${y0 + 15} H40 Z`, '#2A2236', 11)}
          </g>
        );
      })}
      {P('M-122 -8 Q-122 -64 -62 -68 L72 -62 Q112 -42 112 8 Q104 64 42 68 L-72 68 Q-120 52 -122 -8 Z', '#2A2236')}
      <ellipse cx={-4} cy={4} rx={82} ry={42} fill="#4A3E66" />
      <path d="M-60 30 Q-10 46 50 26" fill="none" stroke="#2A2236" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
      {children}
      {P('M-46 -62 Q-6 -128 70 -138 Q100 -140 94 -114 Q50 -100 22 -56 Z', '#2A2236', 12)}
    </g>
  );
};
/** the merchant's hand from the upper right, palm DOWN; c = 0 open … 1 a fist; children = what it holds (behind) */
const HandDown: React.FC<{x: number; y: number; s?: number; c: number; rim: string; children?: React.ReactNode}> = ({x, y, s = 1, c, rim, children}) => {
  const P = (d: string, fill: string, w = 14) => (
    <>
      <path d={d} fill={fill} stroke={OUT} strokeWidth={w} strokeLinejoin="round" />
      <path d={d} fill="none" stroke={rim} strokeWidth={4.5} strokeLinejoin="round" opacity={0.95} />
    </>
  );
  const L = lerp(128, 46, c);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {children}
      {/* velvet sleeve + gold cuff going up-right */}
      <path d="M40 -30 L330 -360 L500 -210 L176 82 Z" fill="#2E4A3A" stroke={OUT} strokeWidth={14} strokeLinejoin="round" />
      <path d="M48 -26 L178 74" stroke="#E8B64A" strokeWidth={20} strokeLinecap="round" />
      {/* fingers pointing down-left (they curl in as the fist closes) */}
      {[0, 1, 2, 3].map((i) => {
        const bx = -70 + i * 42, by = 52;
        return (
          <g key={i} transform={`rotate(${18 - i * 3} ${bx} ${by})`}>
            {P(`M${bx - 20} ${by} V${by + L - 20} Q${bx - 20} ${by + L} ${bx} ${by + L} Q${bx + 20} ${by + L} ${bx + 20} ${by + L - 20} V${by} Z`, '#24202E', 11)}
          </g>
        );
      })}
      {P('M-100 14 Q-104 -70 -22 -86 Q84 -92 104 -12 Q110 52 62 82 H-74 Q-104 62 -100 14 Z', '#24202E')}
      <path d="M-60 -40 Q0 -64 60 -40" fill="none" stroke="#3D3650" strokeWidth={10} strokeLinecap="round" />
      {c > 0.5 && <path d="M-80 66 Q-10 84 70 64" fill="none" stroke="#3D3650" strokeWidth={6} strokeLinecap="round" opacity={(c - 0.5) * 2} />}
      <g transform={`translate(${26 * c} ${-8 * c})`}>{P('M-92 4 Q-156 26 -166 90 Q-170 116 -144 114 Q-124 66 -80 50 Z', '#24202E', 11)}</g>
    </g>
  );
};
/** a small copper coin (franc), spin = 0..1 squash */
const Coin: React.FC<{x: number; y: number; r?: number; spin?: number}> = ({x, y, r = 36, spin = 0}) => {
  const sx = Math.max(0.25, Math.abs(Math.cos(spin * Math.PI)));
  return (
    <g transform={`translate(${x} ${y}) scale(${sx} 1)`}>
      <circle r={r} fill="#C87533" stroke={OUT} strokeWidth={7} />
      <circle r={r * 0.68} fill="none" stroke="#E8955A" strokeWidth={5} />
      <path d={`M${-r * 0.5} ${-r * 0.45} Q0 ${-r * 0.8} ${r * 0.5} ${-r * 0.45}`} fill="none" stroke="#FFD2A0" strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};
/** the fall of a coin released at `rel`, landing at `land` on (lx, ly): returns [x, y, spin, visibleBounce] */
const coinFall = (t: number, rel: number, land: number, from: [number, number], to: [number, number]) => {
  if (t < rel) return {x: from[0], y: from[1], spin: 0};
  if (t < land) {
    const u = (t - rel) / (land - rel);
    return {x: lerp(from[0], to[0], ease.out(u)), y: lerp(from[1], to[1], ease.in(u)), spin: u * 2.5};
  }
  const e = t - land;
  return {x: to[0], y: to[1] - 22 * Math.exp(-10 * e) * Math.abs(Math.sin(e * 18)), spin: 0};
};

export const S4: React.FC<{t: number}> = ({t}) => {
  const z = 1 + 0.12 * ease.inOut(clamp01((t - T.glass0) / 2.24)) + 0.05 * ease.out(clamp01((t - T.francs) / 0.14));
  // the finder's hand: rest → lifted to the lamp → lowered under the merchant
  const [h1x, h1y] = t < T.glass + 0.25
    ? move(t, T.glass0 - 0.05, [720, 960], [600, 700], 0.45)
    : move(t, T.glass + 0.25, [600, 700], [860, 880], 0.55);
  // the merchant's hand: enters from the top right, takes the stone, closes, rises away with the light in his fist
  const [m0x, m0y] = move(t, T.sold - 0.1, [1700, 20], [1080, 470], 0.55);
  const [mx, my] = t < T.coin2 + 0.12 ? [m0x, m0y] : move(t, T.coin2 + 0.12, [1080, 470], [1340, 380], 0.5);
  const c = ease.inOut(clamp01((t - (T.francs - 0.06)) / 0.16));
  // the stone: in the palm, then up into the merchant's hand
  const HS = 1.4, MS = 1.25;
  const inPalm: [number, number] = [h1x - 6 * HS, h1y - 30 * HS];
  const [sx, sy] = t < T.francs - 0.28 ? inPalm : move(t, T.francs - 0.28, [860 - 6 * HS, 880 - 30 * HS], [1080 - 15, 470 + 96 * MS], 0.26);
  const stoneHidden = t >= T.francs + 0.02;
  // coins: pinched at the merchant's fingertips, released to land on the payoff beats
  const tip: [number, number] = [m0x - 50, m0y + 200];
  const c1 = coinFall(t, T.francs - 0.2, T.francs, tip, [830, 850], );
  const c2 = coinFall(t, T.coin2 - 0.2, T.coin2, [tip[0] + 40, tip[1] + 6], [905, 856]);
  // the true glow bursting between the fingers
  const burst = ease.out(clamp01((t - T.francs) / 0.3));
  const lampFlick = 0.85 + 0.15 * noise1(t * 3, 4);
  cueSfx('swish', 'c03-lift', t >= T.glass0 && t < T.glass0 + 0.3, 640, {at: T.glass0, hit: 0.2, gain: 0.7});
  cueSfx('whoosh', 'c03-merchant', t >= T.sold - 0.1 && t < T.sold + 0.2, 1300, {at: T.sold - 0.1, hit: 0.3, gain: 0.7});
  cueSfx('sparkle', 'c03-burst', t >= T.francs && t < T.francs + 0.3, 1100, {at: T.francs, hit: 0.1});
  const stoneDull = 'saturate(0.4) brightness(0.85) contrast(0.9)';
  return (
    <g transform={zoomT(940, 640, z)}>
      {/* the dark tavern wall: planks, one warm lamp */}
      <defs>
        <radialGradient id="c03s4-lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFC870" stopOpacity="0.75" />
          <stop offset="0.4" stopColor="#E08A3A" stopOpacity="0.25" />
          <stop offset="1" stopColor="#E08A3A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="c03s4-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24142A" />
          <stop offset="1" stopColor="#3A2230" />
        </linearGradient>
        <radialGradient id="c03s4-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF4B0" stopOpacity="1" />
          <stop offset="0.35" stopColor={DGLOW} stopOpacity="0.6" />
          <stop offset="1" stopColor={DGLOW} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x={-200} y={-200} width={2400} height={1500} fill="url(#c03s4-wall)" />
      {[-60, 170, 400, 630, 860, 1090, 1320, 1550, 1780, 2010].map((px) => (
        <path key={px} d={`M${px} -200 V1000`} stroke="#160A1A" strokeWidth={7} opacity={0.7} />
      ))}
      <circle cx={330} cy={260} r={620 * lampFlick} fill="url(#c03s4-lamp)" />
      <path d="M330 -200 V168" stroke="#14101C" strokeWidth={8} />
      <Art src={EL('brass-oil-lamp')} x={330} y={230} h={150} ar={AR.lamp} />
      <path d={`M${330 - 10} 150 Q330 ${118 - 8 * lampFlick} ${330 + 10} 150 Z`} fill="#FFE29A" />
      {/* the merchant's table + his coin purse */}
      <rect x={-200} y={880} width={2400} height={400} fill="#5A3620" stroke={OUT} strokeWidth={10} />
      <path d="M-200 892 H2200" stroke="#8A5A34" strokeWidth={10} />
      {[960, 1010, 1040].map((gy, i) => <path key={i} d={`M${-100 + i * 200} ${gy} q400 -10 900 4`} stroke="#4A2A18" strokeWidth={5} fill="none" opacity={0.6} />)}
      <g transform="translate(1560 900)">
        <path d="M-90 0 Q-120 -90 -40 -130 L-20 -160 Q0 -150 20 -160 L40 -130 Q120 -90 90 0 Z" fill="#7A4A2A" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
        <path d="M-40 -132 Q0 -116 40 -132" fill="none" stroke="#E8B64A" strokeWidth={8} strokeLinecap="round" />
        <Coin x={-110} y={-14} r={30} />
        <Coin x={-60} y={-6} r={26} />
      </g>
      {/* the merchant's hand (cyan rim = the other side) — the stone vanishes into his fist */}
      {t >= T.sold - 0.1 && (
        <HandDown x={mx} y={my} s={MS} c={c} rim="#57D9FA">
          {burst > 0 && (
            <g>
              <circle cx={-10} cy={100} r={240 * burst} fill="url(#c03s4-glow)" opacity={0.9} />
              {[0, 1, 2, 3, 4, 5, 6].map((i) => {
                const a = -150 + i * 22 + Math.sin(t * 1.5 + i) * 4;
                const len = 300 * burst * (0.75 + 0.25 * Math.sin(t * 5 + i * 1.7));
                return (
                  <path key={i} transform={`translate(-10 100) rotate(${a})`} d={`M0 -9 L${len} -2 L${len} 2 L0 9 Z`} fill="#FFE98A" opacity={0.75} />
                );
              })}
            </g>
          )}
        </HandDown>
      )}
      {/* sparkles leaking from the fist */}
      {burst > 0 && [0, 1, 2, 3].map((i) => (
        <Sparkle key={i} x={mx - 40 + i * 34} y={my + 150 + (i % 2) * 30} r={(14 + 10 * Math.sin(t * 7 + i)) * burst} o={0.95} color="#FFF4C8" />
      ))}
      {/* the finder's palm (gold rim) with the dull stone, then the two coins */}
      <HandUp x={h1x} y={h1y} s={HS} rim="#FFC928">
        {!stoneHidden && t < T.francs - 0.28 && <Art src={EL('yellow-diamond')} x={-6} y={-34} h={130} ar={AR.diamond} filter={stoneDull} />}
      </HandUp>
      {!stoneHidden && t >= T.francs - 0.28 && <Art src={EL('yellow-diamond')} x={sx} y={sy} h={154} ar={AR.diamond} filter={stoneDull} />}
      {/* coins falling into the finder's palm */}
      {t >= T.sold && t < T.francs + 1.5 && <Coin x={c1.x} y={c1.y} r={48} spin={c1.spin} />}
      {t >= T.sold && t < T.francs + 1.5 && <Coin x={c2.x} y={c2.y} r={48} spin={c2.spin} />}
      {/* the dull glint at the lamp: nothing happens — «قزاز» */}
      <FadeOut t={t} out={T.sold + 0.1}>
        <NPill text="قزاز" x={inPalm[0] + 10} y={inPalm[1] - 140} size={56} kind="grey" id="c03s4g" p={(t - T.glass) / 0.3} />
      </FadeOut>
      <NPill text="فرنكين" x={620} y={700} size={60} kind="gold" id="c03s4f" p={(t - T.francs - 0.05) / 0.3} />
      <Flash t={t} at={T.francs} strength={0.25} color="#FFF1B0" />
    </g>
  );
};

// S6 · 132.42 · "137 قيراط، لونها أصفر، وحجمها تقريبًا قد كرة القولف."
const GolfBall: React.FC<{x: number; y: number; r: number; rot: number}> = ({x, y, r, rot}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={r + 6} rx={r * 0.9} ry={14} fill="#000000" opacity={0.3} />
    <circle r={r * 1.35} fill="#FFFFFF" opacity={0.12} />
    <g transform={`rotate(${rot})`}>
      <circle r={r} fill="#F4F6FA" stroke={OUT} strokeWidth={9} />
      {Array.from({length: 22}, (_, i) => {
        const a = i * 2.4, rr = r * 0.78 * Math.sqrt((i + 0.5) / 22);
        return <circle key={i} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr} r={r * 0.075} fill="#C9CEDC" />;
      })}
    </g>
    <path d={`M${-r * 0.55} ${-r * 0.45} Q${-r * 0.2} ${-r * 0.8} ${r * 0.25} ${-r * 0.72}`} fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" />
    <path d={`M${r * 0.2} ${r * 0.85} Q${r * 0.75} ${r * 0.6} ${r * 0.9} ${r * 0.1}`} fill="none" stroke="#B9BED0" strokeWidth={9} strokeLinecap="round" opacity={0.7} />
  </g>
);
export const S6: React.FC<{t: number}> = ({t}) => {
  const [dx, dy] = move(t, T.carat - 0.1, [960, 500], [1010, 540], 0.6);
  const dh = moveTo(t, T.carat - 0.1, 400, 330, 0.6);
  const R = 84;
  const [bx] = move(t, T.size - 0.05, [2080, 0], [1420, 0], 0.9, ease.out);
  const rot = -((2080 - bx) / R) * (180 / Math.PI);
  const by = dy + dh / 2 - R; // rests on the same floor line as the diamond's bottom
  cueSfx('swish', 'c03-ball', t >= T.size && t < T.size + 0.3, 1600, {at: T.size, hit: 0.3});
  cueSfx('thump', 'c03-ballstop', t >= T.size + 0.8 && t < T.size + 1.1, 1420, {at: T.size + 0.8, gain: 0.6});
  return (
    <g>
      <NightSky t={t} id="c03s6sky" />
      <Rays t={t} id="c03s6r" tone="gold" x={960} y={470} />
      <HeroObject t={t} src={EL('yellow-diamond')} ar={AR.diamond} glow={DGLOW} x={dx} y={dy} h={dh} id="c03s6d" sparkles={4} />
      {t >= T.size - 0.05 && <GolfBall x={bx} y={by} r={R} rot={rot} />}
      <CountNumber t={t} at={T.carat} value="137" x={1580} y={250} size={140} tone="gold" id="c03s6c" dur={1.2} />
      <NPill text="قيراط" x={1580} y={372} size={56} kind="white" id="c03s6k" p={(t - T.caratW) / 0.3} />
      <Callout t={t} at={T.yellow} x={dx - 60} y={dy - dh * 0.36} lx={1020} ly={190} text="لونها أصفر" kind="gold" size={52} id="c03s6y" />
      <Measure t={t} at={T.golf} x1={dx - (dh * AR.diamond) / 2} y1={dy + dh / 2 + 44} x2={1420 + R} y2={dy + dh / 2 + 44} label="قد كرة القولف" kind="white" size={52} off={-60} id="c03s6m" />
    </g>
  );
};

// ── S7 · 137.92 · "ولفّت على أقوى عائلات أوروبا، لين استقرت عند عائلة هابسبورغ اللي حكموا النمسا قرون." ─────────────
type Reg = [[number, number], [number, number]];
const EU_R: Reg = [[-10, 36], [25, 56]];
const EU = ['France', 'Spain', 'Portugal', 'Italy', 'Germany', 'Switzerland', 'Belgium', 'Netherlands', 'Luxembourg', 'Denmark', 'Poland', 'Czechia', 'Slovakia',
  'Hungary', 'Slovenia', 'Croatia', 'Bosnia and Herz.', 'Serbia', 'Montenegro', 'Albania', 'United Kingdom', 'Ireland', 'Romania', 'Macedonia', 'North Macedonia',
  'Greece', 'Bulgaria', 'Kosovo', 'Lithuania', 'Sweden', 'Belarus', 'Ukraine', 'Moldova', 'Tunisia', 'Algeria', 'Morocco', 'Austria', 'Russia', 'Latvia', 'Norway'];
/** a small gold crown (≈ 90 px wide) */
const Crown: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-46 22 L-50 -26 L-24 -2 L0 -36 L24 -2 L50 -26 L46 22 Z" fill={GOLD} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-48} y={18} width={96} height={16} rx={5} fill="#E0A410" stroke={OUT} strokeWidth={6} />
    {[-50, 0, 50].map((cx, i) => <circle key={i} cx={cx} cy={i === 1 ? -38 : -28} r={7} fill="#FFF4C8" stroke={OUT} strokeWidth={4} />)}
    <circle cx={0} cy={6} r={7} fill="#C8283A" stroke={OUT} strokeWidth={3} />
  </g>
);
export const S7: React.FC<{t: number}> = ({t}) => {
  const P = nightProj(EU_R, 1920, 1080, 0, 0);
  const flo = P(11.25, 43.77), esp = P(-3.7, 40.2), fra = P(2.4, 46.8), ger = P(10.2, 51.0), vie = P(15.2, 47.6);
  const stops: {at: number; p: [number, number]}[] = [
    {at: T.tour, p: flo as [number, number]}, {at: T.crowns, p: esp as [number, number]}, {at: T.hop2, p: fra as [number, number]},
    {at: T.hop3, p: ger as [number, number]}, {at: T.settle, p: vie as [number, number]},
  ];
  // the diamond hops crown to crown: each hop LANDS on its beat (eased; arc lift)
  let pos: [number, number] = stops[0].p, lift = 0;
  for (let i = 1; i < stops.length; i++) {
    const a = stops[i - 1].p, b = stops[i].p;
    const d = Math.max(0.4, Math.min(0.62, 0.2 + Math.hypot(b[0] - a[0], b[1] - a[1]) / 2000));
    const dep = stops[i].at - d;
    if (t >= dep) {
      pos = move(t, dep, a, b, d);
      const u = clamp01((t - dep) / d);
      lift = Math.sin(Math.PI * ease.inOut(u)) * 110;
    }
  }
  const crowns = [esp, fra, ger];
  const zt = ease.inOut(clamp01((t - T.settle - 0.2) / 2.6));
  const z = lerp(1, 1.18, zt);
  [1, 2, 3, 4].forEach((i) => cueSfx('tick', `c03-hop${i}`, t >= stops[i].at && t < stops[i].at + 0.25, stops[i].p[0], {at: stops[i].at, hit: 0}));
  crowns.forEach((cp, i) => cueSfx('pop', `c03-crown${i}`, t >= T.crowns - 0.5 + i * 0.1 && t < T.crowns - 0.2 + i * 0.1, cp[0], {at: T.crowns - 0.5 + i * 0.1, hit: 0.125, gain: 0.7}));
  const dp = popAt(t, T.tour);
  return (
    <g>
      <PaperMap t={t} id="c03s7p" />
      <g transform={zoomT(vie[0], vie[1], z)}>
        <NightMap t={t} id="c03s7m" region={EU_R} areas={[
          {countries: EU, fill: '#EFE4CC'},
          {countries: ['Austria'], fill: GOLD, at: T.settle + 0.05, spread: [15.2, 47.6], dur: 0.8, outline: '#FFF1B0'},
        ]} />
        {/* dotted hop arcs already flown */}
        {stops.slice(1).map((s, i) => {
          const a = stops[i].p, b = s.p;
          const o = clamp01((t - s.at + 0.1) / 0.3);
          if (o <= 0) return null;
          const mxp = (a[0] + b[0]) / 2, myp = (a[1] + b[1]) / 2 - 110;
          return <path key={i} d={`M${a[0]} ${a[1]} Q${mxp} ${myp - 110} ${b[0]} ${b[1]}`} fill="none" stroke="#C2272D" strokeWidth={7} strokeDasharray="2 16" strokeLinecap="round" opacity={o * 0.85} />;
        })}
        {crowns.map((cp, i) => {
          const q = popRef(clamp01((t - (T.crowns - 0.5 + i * 0.1)) / 0.3));
          return q.o > 0 ? <g key={i} opacity={q.o} transform={`translate(${cp[0]} ${cp[1] - 10}) scale(${q.s})`}><Crown x={0} y={0} s={0.9} /></g> : null;
        })}
        {dp.o > 0 && (
          <g transform={`translate(${pos[0]} ${pos[1] - 70 - lift}) scale(${dp.s})`} opacity={dp.o}>
            <circle r={70} fill={DGLOW} opacity={0.28} />
            <Art src={EL('yellow-diamond')} x={0} y={0} h={92} ar={AR.diamond} />
          </g>
        )}
        {t >= T.settle && <RevealRing t={t} at={T.settle} x={vie[0]} y={vie[1] - 60} r={150} boom={false} />}
      </g>
      <NPill text="عائلة هابسبورغ" x={vie[0]} y={vie[1] - 70 * z - 140} size={56} kind="gold" id="c03s7h" p={(t - T.habsburg) / 0.3} />
      <NPill text="النمسا" x={vie[0] + 10} y={vie[1] + 90} size={52} kind="white" id="c03s7a" p={(t - T.austria) / 0.3} />
    </g>
  );
};

// ── S8 · 144.44 · "سنة 1918 الإمبراطورية تطيح، والإمبراطور…" ───────────────────────────────────────────────────────────
const PBan = {x: 960, y: 372, w: 170, h: 210};
export const S8: React.FC<{t: number}> = ({t}) => {
  const z = lerp(1.04, 1.24, ease.inOut(clamp01((t - T.palace) / 4.1)));
  // the banner: tears from its left hook, swings on the right one, then drops away
  const e = t - T.fall;
  const swing = e < 0 ? Math.sin(t * 1.6) * 1.5 : e < 0.3 ? 48 * ease.in(e / 0.3) : 48 + 30 * clamp01((e - 0.3) / 0.6);
  const drop = e < 0.32 ? 0 : 520 * Math.pow(e - 0.32, 2) * 2.4;
  const banO = 1 - clamp01((e - 0.8) / 0.25);
  const dark = 0.4 * ease.inOut(clamp01((t - T.fall - 0.15) / 0.45));
  const [ex, ey] = move(t, T.emperor, [960, 716], [640, 800], 1.0);
  const es = moveTo(t, T.emperor, 0.6, 0.7, 1.0);
  const eo = clamp01((t - T.emperor) / 0.25);
  cueSfx('swish', 'c03-tear', t >= T.fall && t < T.fall + 0.3, 960, {at: T.fall, hit: 0.15});
  cueSfx('footsteps', 'c03-emp-steps', t >= T.emperor + 0.1 && t < T.emperor + 0.4, 800, {at: T.emperor + 0.1, gain: 0.5});
  return (
    <g>
      <g transform={zoomT(960, 640, z)}>
        <PlateWorld t={t} src={BG('habsburg-palace')} id="c03palace" look="natural" from={{x: 0.5, y: 0.5, s: 1}} to={{x: 0.5, y: 0.5, s: 1}} />
        {/* the lights go out */}
        <rect x={0} y={0} width={1920} height={1080} fill="#0A0622" opacity={dark} />
        {/* the imperial banner (plain black-gold, no emblem) over the gate */}
        {banO > 0 && (
          <g opacity={banO} transform={`translate(0 ${drop}) rotate(${swing} ${PBan.x + PBan.w / 2} ${PBan.y})`}>
            <rect x={PBan.x - PBan.w / 2 - 20} y={PBan.y - 12} width={PBan.w + 40} height={14} rx={6} fill="#C9A24A" stroke={OUT} strokeWidth={5} />
            <path d={`M${PBan.x - PBan.w / 2} ${PBan.y} H${PBan.x + PBan.w / 2} V${PBan.y + PBan.h} L${PBan.x} ${PBan.y + PBan.h - 40} L${PBan.x - PBan.w / 2} ${PBan.y + PBan.h} Z`} fill="#1A1620" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
            <path d={`M${PBan.x - PBan.w / 2 + 4} ${PBan.y + PBan.h * 0.48} H${PBan.x + PBan.w / 2 - 4} V${PBan.y + PBan.h - 4} L${PBan.x} ${PBan.y + PBan.h - 44} L${PBan.x - PBan.w / 2 + 4} ${PBan.y + PBan.h - 4} Z`} fill={GOLD} />
            <path d={`M${PBan.x - PBan.w / 2 + 16} ${PBan.y + 14} V${PBan.y + PBan.h - 30}`} stroke="#3A3446" strokeWidth={6} />
          </g>
        )}
        <PlateFx t={t} kind="snow" density={1} seed={5} />
        {/* the emperor walks out of the gate with the family's jewel casket */}
        {eo > 0 && (
          <g opacity={eo}>
            <HabsburgEmperor t={t} id="c03-emperor" x={ex} y={ey} s={es} flip pose="walk" />
            <Art src={EL('jewel-casket')} x={ex - 62 * es} y={ey - 200 * es} h={150 * es} ar={AR.casket} />
          </g>
        )}
      </g>
      <YearBadge t={t} at={T.y1918} year={1918} from={1860} x={1600} y={230} label="سنة" id="c03s8y" size={120} />
    </g>
  );
};

// ── S9 · 148.56 · "…يطلع لسويسرا ومعه مجوهرات العائلة." ─────────────────────────────────────────────────────────────
const AT_R: Reg = [[5, 44.6], [17.5, 50]];
export const S9: React.FC<{t: number}> = ({t}) => {
  const P = nightProj(AT_R, 1920, 1080, 0, 0);
  const [vx, vy] = P(16.2, 48.1), [bx, by] = P(8.2, 46.85);
  const cx = (vx + bx) / 2, cy = Math.min(vy, by) - 230;
  const u = ease.inOut(clamp01((t - T.swiss) / 1.15));
  const q = (k: number): [number, number] => [(1 - k) * (1 - k) * vx + 2 * (1 - k) * k * cx + k * k * bx, (1 - k) * (1 - k) * vy + 2 * (1 - k) * k * cy + k * k * by];
  const [kx, ky] = q(u);
  const ch = moveTo(t, T.jewels - 0.1, 110, 210, 0.35, ease.out);
  const cp = popAt(t, T.swiss0 + 0.1);
  cueSfx('whoosh', 'c03-route-ch', t >= T.swiss && t < T.swiss + 0.3, (vx + bx) / 2, {at: T.swiss, hit: 0.5, gain: 0.7});
  return (
    <g>
      <PaperMap t={t} id="c03s9p" />
      <NightMap t={t} id="c03s9m" region={AT_R} areas={[
        {countries: ['Germany', 'Italy', 'Czechia', 'Slovenia', 'Liechtenstein', 'Hungary', 'Slovakia', 'France', 'Croatia', 'Poland'], fill: '#EFE4CC'},
        {countries: ['Austria'], fill: GOLD, outline: '#14101C'},
        {countries: ['Switzerland'], fill: '#F8F3E8', at: T.swissW - 0.05},
      ]} />
      <Route d={`M${vx} ${vy} Q${cx} ${cy} ${bx} ${by}`} p={u} id="c03s9r" />
      {cp.o > 0 && (
        <g transform={`translate(${kx} ${ky - ch * 0.45}) scale(${cp.s})`} opacity={cp.o}>
          <circle r={ch * 0.75} fill="#FFC928" opacity={0.25 + 0.2 * clamp01((t - T.jewels) / 0.3)} />
          <Art src={EL('jewel-casket')} x={0} y={0} h={ch} ar={AR.casket} />
          {t >= T.jewels && [0, 1, 2].map((i) => <Sparkle key={i} x={-60 + i * 60} y={-ch * 0.45 - (i % 2) * 24} r={14 + 8 * Math.sin(t * 7 + i * 2)} o={1} color="#FFF4C8" />)}
        </g>
      )}
      {t >= T.jewels && <RevealRing t={t} at={T.jewels} x={bx} y={by - 90} r={170} boom={false} />}
      <NPill text="سويسرا" x={bx} y={by + 110} size={52} kind="white" id="c03s9s" p={(t - T.swissW) / 0.3} />
      <NPill text="مجوهرات العائلة" x={bx + 40} y={by - 300} size={52} kind="gold" id="c03s9j" p={(t - T.jewels - 0.05) / 0.3} />
    </g>
  );
};

// ── S10 · 151.38 · "وبعدها بكم سنة الجرايد تكتب: الألماسة اختفت." ─────────────────────────────────────────────────────
export const S10: React.FC<{t: number}> = ({t}) => (
  <g>
    <NightSky t={t} id="c03s10sky" />
    <PaperStorm t={t} n={30} seed={3} color="#6A6488" />
    <Newspapers t={t} id="c03s10n" x={960} y={500} papers={[
      {headline: 'أين الألماسة؟', at: T.paper1, node: <Art src={EL('yellow-diamond')} x={0} y={0} h={120} ar={AR.diamond} filter="grayscale(1)" />},
      {headline: 'لغز الألماسة', at: T.paper2},
    ]} />
    <g transform={zoomT(960, 560, 1.42)}>
      <Newspapers t={t} id="c03s10big" x={960} y={560} papers={[{headline: 'الألماسة اختفت', at: T.vanished, node: <GlowText text="؟" x={0} y={0} size={110} tone="red" id="c03s10q" />}]} />
    </g>
  </g>
);

// ── S11–S13 · the fog of a century ─────────────────────────────────────────────────────────────────────────────────
const CROWD = [
  {x: 330, role: 'man' as const, body: '#4A5A7A'}, {x: 560, role: 'woman' as const, body: '#7A4A6A'}, {x: 790, role: 'oldMan' as const, body: '#6A5A4A'},
  {x: 1020, role: 'journalist' as const, body: '#8A7A5A'}, {x: 1250, role: 'woman' as const, body: '#4A6A6A'}, {x: 1480, role: 'man' as const, body: '#6A4A3A'},
  {x: 1700, role: 'oldMan' as const, body: '#5A4A6A'},
];
const CrowdRow: React.FC<{t: number; at: number; bubblesAt?: number; bubblesOut?: number}> = ({t, at, bubblesAt, bubblesOut}) => (
  <g>
    {CROWD.map((p, i) => {
      const a = at + i * 0.06;
      if (t < a) return null;
      const [, dy] = move(t, a, [0, 280], [0, 0], 0.45, ease.out);
      cueSfx('pop', `c03-crowd${i}-${at}`, t >= a && t < a + 0.3, p.x, {at: a, hit: 0.2, gain: 0.5});
      return (
        <g key={i} transform={`translate(0 ${dy})`}>
          <StoryPerson t={t} id={`c03-crowd${i}`} role={p.role} body={p.body} x={p.x} y={1150} s={0.82} rim="#8A8DA6" prop="none" flip={i % 2 === 1} pose={i % 3 === 0 ? 'think' : 'idle'} />
        </g>
      );
    })}
    {bubblesAt !== undefined && [0, 1, 3, 4, 6].map((ci, k) => {
      const a = bubblesAt + k * 0.07;
      const q = popRef(clamp01((t - a) / 0.3));
      const out = bubblesOut !== undefined ? 1 - clamp01((t - bubblesOut) / 0.2) : 1;
      if (q.o <= 0 || out <= 0) return null;
      const x = CROWD[ci].x + 40, y = 712;
      cueSfx('pop', `c03-bub${k}`, t >= a && t < a + 0.3, x, {at: a, hit: 0.125, gain: 0.6});
      return (
        <g key={ci} opacity={q.o * out} transform={`translate(${x} ${y}) scale(${q.s})`}>
          <circle cx={-34} cy={92} r={12} fill="#F4F1EA" stroke={OUT} strokeWidth={5} />
          <circle cx={-18} cy={66} r={18} fill="#F4F1EA" stroke={OUT} strokeWidth={5} />
          <path d="M-70 10 Q-86 -40 -40 -52 Q-20 -92 26 -74 Q78 -78 76 -24 Q100 14 58 36 Q28 62 -12 44 Q-62 54 -70 10 Z" fill="#F4F1EA" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
          <text x={2} y={-8} fontSize={76} fontWeight={900} textAnchor="middle" dominantBaseline="central" fill="#E0A410" stroke={OUT} strokeWidth={4} paintOrder="stroke" fontFamily="Baloo Bhaijaan 2">؟</text>
        </g>
      );
    })}
  </g>
);

// S11 · 155.26 · "100 سنة كاملة والناس تألّف نظريات."
export const S11: React.FC<{t: number}> = ({t}) => (
  <g>
    <CloudWorld t={t} id="c03s11c" />
    <CalendarCard t={t} at={T.fog} x={960} y={330} from={1} to={100} dur={1.3} label="سنة" id="c03s11cal" />
    <NPill text="100 سنة كاملة" x={960} y={590} size={60} kind="gold" id="c03s11p" p={(t - T.whole) / 0.3} />
    <CrowdRow t={t} at={T.people} bubblesAt={T.theories} />
  </g>
);

/** the three theories (rows), with their strike-through at 2025 */
const THEORIES = [
  {text: 'انسرقت', at: T.stolen, icon: 'mask' as const},
  {text: 'انقصّت', at: T.cut, icon: 'scissors' as const},
  {text: 'انباعت قطع', at: T.sold3, icon: 'pieces' as const},
];
const RowIcon: React.FC<{kind: 'mask' | 'scissors' | 'pieces'}> = ({kind}) => {
  if (kind === 'mask') return (
    <g>
      <path d="M-34 -10 Q-34 -22 -18 -22 H18 Q34 -22 34 -10 V4 Q34 16 18 14 L6 8 H-6 L-18 14 Q-34 16 -34 4 Z" fill="#14101C" />
      <ellipse cx={-14} cy={-4} rx={8} ry={6} fill={GOLD} /><ellipse cx={14} cy={-4} rx={8} ry={6} fill={GOLD} />
    </g>
  );
  if (kind === 'scissors') return (
    <g stroke="#14101C" strokeWidth={6} fill="none" strokeLinecap="round">
      <circle cx={-18} cy={16} r={10} /><circle cx={18} cy={16} r={10} />
      <path d="M-11 8 L22 -28 M11 8 L-22 -28" />
    </g>
  );
  return (
    <g stroke="#14101C" strokeWidth={4} strokeLinejoin="round">
      <path d="M-30 -8 L-18 -24 L-6 -24 L-10 -8 Z" fill="#FFF1B0" />
      <path d="M-4 -26 L10 -26 L22 -10 L4 -10 Z" fill="#FFE066" />
      <path d="M-26 0 L-6 0 L-10 24 Z" fill="#FFE066" />
      <path d="M0 2 L24 2 L4 28 Z" fill="#FFF1B0" />
    </g>
  );
};
const ROW = {x: 1180, y0: 280, gap: 150, w: 760, h: 112};
const TheoryRows: React.FC<{t: number; strikeAt?: number}> = ({t, strikeAt}) => (
  <g>
    {THEORIES.map((r, i) => {
      if (t < r.at - 0.05) return null;
      const [ox] = move(t, r.at - 0.05, [140, 0], [0, 0], 0.4, ease.out);
      const o = clamp01((t - r.at + 0.05) / 0.2);
      const y = ROW.y0 + i * ROW.gap, L = ROW.x - ROW.w / 2, R = ROW.x + ROW.w / 2;
      cueSfx('swish', `c03-row${i}`, t >= r.at - 0.05 && t < r.at + 0.25, ROW.x, {at: r.at - 0.05, hit: 0.15, gain: 0.8});
      const sa = strikeAt !== undefined ? strikeAt + i * 0.1 : undefined;
      const sk = sa === undefined ? 0 : ease.out(clamp01((t - sa) / 0.16));
      if (sa !== undefined) cueSfx('thump', `c03-strike${i}`, t >= sa && t < sa + 0.25, ROW.x, {at: sa, hit: 0.1, gain: 0.8});
      return (
        <g key={i} opacity={o} transform={`translate(${ox} 0)`}>
          <rect x={L} y={y - ROW.h / 2} width={ROW.w} height={ROW.h} rx={ROW.h / 2} fill="#1B1440" stroke="#FFFFFF" strokeWidth={5} opacity={0.94} />
          <circle cx={L + 62} cy={y} r={42} fill={GOLD} stroke={OUT} strokeWidth={5} />
          <g transform={`translate(${L + 62} ${y})`}><RowIcon kind={r.icon} /></g>
          <GlowText text={r.text} x={R - 48} y={y + 2} size={64} tone={sk > 0.5 ? 'grey' : 'white'} id={`c03-row${i}t`} anchor="end" />
          <GlowText text="؟" x={L + 152} y={y + 2} size={72} tone="gold" id={`c03-row${i}q`} />
          {sk > 0 && <path d={`M${L + 20} ${y + 6} L${lerp(L + 20, R - 20, sk)} ${y - 4}`} stroke="#E23A4E" strokeWidth={16} strokeLinecap="round" />}
        </g>
      );
    })}
  </g>
);

// S12 · 158.78 · "انسرقت، انقصّت، انباعت قطع…"
export const S12: React.FC<{t: number}> = ({t}) => (
  <g>
    <CloudWorld t={t} id="c03s12c" />
    <CrowdRow t={t} at={T.people - 10} />
    <TheoryRows t={t} />
  </g>
);

// S13 · 162.06 · "لين نوفمبر 2025."
export const S13: React.FC<{t: number}> = ({t}) => {
  const [gx, gy] = move(t, T.nov0, [0, 0], [-560, -10], 0.55);
  const gs = moveTo(t, T.nov0, 1, 0.74, 0.55);
  return (
    <g>
      <CloudWorld t={t} id="c03s13c" />
      <g opacity={1 - clamp01((t - T.nov0) / 0.4) * 0.6}><CrowdRow t={t} at={T.people - 10} /></g>
      <g transform={`translate(${ROW.x + gx} ${ROW.y0 + ROW.gap + gy}) scale(${gs}) translate(${-ROW.x} ${-(ROW.y0 + ROW.gap)})`}>
        <TheoryRows t={t} strikeAt={T.y2025} />
      </g>
      <YearBadge t={t} at={T.nov} year={2025} from={1925} x={1440} y={470} label="نوفمبر" id="c03s13y" size={150} />
    </g>
  );
};

// ── S14 · 163.52 · "أحفاد العائلة يطلعون للإعلام ويقولون: ترى الألماسة ما ضاعت أصلًا." ─────────────────────────────────
const Photog: React.FC<{x: number; y: number; flip?: boolean}> = ({x, y, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    <path d="M-120 140 Q-120 30 0 30 Q120 30 120 140 Z" fill="#0C0A16" stroke="#2A2440" strokeWidth={5} />
    <circle cx={0} cy={-20} r={62} fill="#0C0A16" stroke="#2A2440" strokeWidth={5} />
    <rect x={30} y={-70} width={110} height={70} rx={10} fill="#16121F" stroke="#3A3456" strokeWidth={5} />
    <circle cx={90} cy={-35} r={22} fill="#0C0A16" stroke="#57D9FA" strokeWidth={4} opacity={0.8} />
    <rect x={44} y={-92} width={36} height={22} rx={4} fill="#16121F" stroke="#3A3456" strokeWidth={4} />
  </g>
);
const FLASHES = [{x: 300, y: 860, d: 0}, {x: 1640, y: 830, d: 0.14}, {x: 560, y: 900, d: 0.3}, {x: 1420, y: 900, d: 0.46}, {x: 220, y: 760, d: 0.62}, {x: 1740, y: 740, d: 0.85}];
export const S14: React.FC<{t: number}> = ({t}) => {
  const markQ = popRef(clamp01((t - T.never) / 0.3));
  return (
    <g>
      <defs>
        <linearGradient id="c03s14w" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#140C34" />
          <stop offset="1" stopColor="#22184A" />
        </linearGradient>
        <radialGradient id="c03s14f" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="0.3" stopColor="#FFFFFF" stopOpacity="0.5" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x={-100} y={-100} width={2120} height={1280} fill="url(#c03s14w)" />
      {/* the backdrop panel + two soft stage lights */}
      <rect x={560} y={150} width={940} height={560} rx={20} fill="#1E2A5A" stroke={GOLD} strokeWidth={8} />
      <rect x={590} y={180} width={880} height={500} rx={12} fill="none" stroke="#3A4A8A" strokeWidth={4} />
      <path d="M700 -20 L560 1000 H880 Z" fill="#FFF1CF" opacity={0.07} />
      <path d="M1360 -20 L1180 1000 H1500 Z" fill="#FFF1CF" opacity={0.07} />
      <rect x={-100} y={880} width={2120} height={300} fill="#120A2A" />
      {/* the two descendants (gold rims) behind the lectern */}
      <StoryPerson t={t} id="c03-heirM" role="man" outfit="suit" body="#23283E" tieColor="#C8283A" hair="short" hairColor="#3A2A22" x={940} y={1010} s={0.95} pose={t >= T.say ? 'talk' : 'idle'} />
      <StoryPerson t={t} id="c03-heirW" role="woman" outfit="suit" body="#4A3A5E" hair="bun" hairColor="#5A3A2A" x={1240} y={1000} s={0.9} flip />
      {/* lectern + three microphones */}
      <g>
        <path d="M800 790 H1080 L1050 1090 H830 Z" fill="#3A2A4E" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
        <rect x={780} y={770} width={320} height={34} rx={8} fill="#4E3A66" stroke={OUT} strokeWidth={8} />
        <circle cx={940} cy={900} r={36} fill={GOLD} stroke={OUT} strokeWidth={6} opacity={0.9} />
        {[[880, -24], [940, 0], [1000, 24]].map(([mx2, a], i) => (
          <g key={i} transform={`translate(${mx2} 776) rotate(${a})`}>
            <path d="M0 0 V-70" stroke="#14101C" strokeWidth={8} />
            <rect x={-13} y={-104} width={26} height={40} rx={13} fill="#2A2A38" stroke={OUT} strokeWidth={5} />
          </g>
        ))}
      </g>
      {/* the press: dark silhouettes in the foreground, flashes going off */}
      <Photog x={250} y={1010} />
      <Photog x={560} y={1060} />
      <Photog x={1410} y={1060} flip />
      <Photog x={1690} y={1010} flip />
      {FLASHES.map((f, i) => {
        const a = T.media + f.d;
        const e = t - a;
        cueSfx('shutter', `c03-flash${i}`, t >= a && t < a + 0.2, f.x, {at: a, hit: 0});
        if (e < 0 || e > 0.35) return null;
        const k = Math.exp(-e / 0.08);
        return (
          <g key={i}>
            <circle cx={f.x} cy={f.y - 80} r={260} fill="url(#c03s14f)" opacity={k} />
            <Sparkle x={f.x} y={f.y - 80} r={60 * k + 10} o={k} />
          </g>
        );
      })}
      <NPill text="أحفاد العائلة" x={1090} y={560} size={52} kind="white" id="c03s14p" p={(t - T.heirs) / 0.3} />
      <Bubble t={t} at={T.say} lines={['ترى الألماسة', 'ما ضاعت أصلًا']} x={500} y={360} tx={880} ty={690} size={64} />
      {markQ.o > 0 && <g transform={`translate(785 245) scale(${markQ.s})`} opacity={markQ.o}><Mark kind="check" x={0} y={0} r={44} /></g>}
    </g>
  );
};

// ── S15 · 168.46 · "اللي صار إن الإمبراطورة زيتا وهي هاربة من النازيين في الحرب العالمية الثانية" ─────────────────────
const Searchlight: React.FC<{x: number; y: number; ang: number; id: string}> = ({x, y, ang, id}) => (
  <g transform={`translate(${x} ${y}) rotate(${ang})`}>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="-1">
        <stop offset="0" stopColor="#FFF1CF" stopOpacity="0.35" />
        <stop offset="1" stopColor="#FFF1CF" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path d="M-10 0 L-110 -1300 L110 -1300 L10 0 Z" fill={`url(#${id})`} />
  </g>
);
export const S15: React.FC<{t: number}> = ({t}) => {
  const [zx] = move(t, T.zita0 + 0.1, [1640, 0], [560, 0], 4.75);
  const duck = Math.sin(Math.PI * clamp01((t - T.flee) / 0.9));
  const toward = ease.inOut(clamp01((t - T.flee + 0.2) / 0.6)) * (1 - ease.inOut(clamp01((t - T.flee - 1.2) / 0.8)));
  const zs = 1.4, ZY = 1075;
  const pz = lerp(1.04, 1.12, ease.inOut(clamp01((t - T.zita0) / 5)));
  const beams = [
    {x: 1260, a0: -28, sp: 0.6, ph: 0}, {x: 1560, a0: 18, sp: 0.5, ph: 2}, {x: 1820, a0: -8, sp: 0.7, ph: 4},
  ];
  return (
    <g>
      <g transform={zoomT(zx, 700, pz)}>
      <WarWorld t={t} id="c03s15w" embers={20} />
      {beams.map((b, i) => {
        const free = b.a0 + Math.sin(t * b.sp + b.ph) * 16;
        const aim = (Math.atan2(zx - b.x, 680 - 640) * 180) / Math.PI; // toward her (from the ridge)
        const a = lerp(free, Math.max(-62, Math.min(62, aim)), toward);
        return <Searchlight key={i} x={b.x} y={640} ang={a} id={`c03s15b${i}`} />;
      })}
      {/* the ridge with far soldiers (grey helmets, red rim, no symbols) */}
      <path d="M-100 700 Q300 610 700 660 Q1100 700 1400 640 Q1700 590 2020 650 V1180 H-100 Z" fill="#2A0A16" />
      {[1240, 1360, 1480, 1610, 1740].map((sx2, i) => (
        <StoryPerson key={i} t={t} id={`c03-sold${i}`} role="soldier" hatColor="#7A7F8A" body="#4A4E58" rim="#E23A4E" x={sx2} y={655 - (i % 2) * 8} s={0.3} flip={zx < sx2} />
      ))}
      <path d="M-100 900 Q600 860 1100 890 Q1600 920 2020 880 V1180 H-100 Z" fill="#1A0610" />
      </g>
      {/* Empress Zita hurries left with the casket; she ducks when the beams swing to her */}
      <g transform={`translate(${zx} ${ZY}) rotate(${-9 * duck}) scale(1 ${1 - 0.08 * duck}) translate(${-zx} ${-ZY})`}>
        <EmpressZita t={t} id="c03-zita" x={zx} y={ZY} s={zs} flip pose="walk" />
        <Art src={EL('jewel-casket')} x={zx - 80 * zs} y={ZY - 200 * zs} h={190} ar={AR.casket} />
      </g>
      <NPill text="الإمبراطورة زيتا" x={zx} y={ZY - 330 * zs - 175} size={52} kind="gold" id="c03s15z" p={(t - T.zita) / 0.3} />
      <NPill text="الحرب العالمية الثانية" x={1150} y={150} size={52} kind="red" id="c03s15w2" p={(t - T.ww2) / 0.3} />
    </g>
  );
};

// ── S16 · 173.42 · "حطت الألماسة مع باقي المجوهرات في شنطة كرتون." ─────────────────────────────────────────────────
const Necklace: React.FC = () => (
  <g>
    <path d="M-80 -30 Q0 60 80 -30" fill="none" stroke="#F4F1EA" strokeWidth={14} strokeDasharray="1 16" strokeLinecap="round" />
    <path d="M-80 -30 Q0 60 80 -30" fill="none" stroke={OUT} strokeWidth={3} opacity={0.3} />
    <path d="M0 22 L-18 44 L0 74 L18 44 Z" fill="#57D9FA" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
  </g>
);
const Brooch: React.FC = () => (
  <g>
    <circle r={34} fill={GOLD} stroke={OUT} strokeWidth={6} />
    {Array.from({length: 8}, (_, i) => <circle key={i} cx={Math.cos(i * 0.785) * 24} cy={Math.sin(i * 0.785) * 24} r={5} fill="#FFF4C8" />)}
    <circle r={14} fill="#C8283A" stroke={OUT} strokeWidth={4} />
  </g>
);
const Tiara: React.FC = () => (
  <g>
    <path d="M-90 20 Q0 -10 90 20 L84 -6 L56 -30 L34 -8 L0 -52 L-34 -8 L-56 -30 L-84 -6 Z" fill={GOLD} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    {[-56, 0, 56].map((x, i) => <circle key={i} cx={x} cy={i === 1 ? -46 : -24} r={8} fill="#F4F1EA" stroke={OUT} strokeWidth={3} />)}
    <circle cx={0} cy={-8} r={10} fill="#57D9FA" stroke={OUT} strokeWidth={3} />
  </g>
);
/** an item dropped into the open case: falls from above, lands on `land` with a tiny bounce (local coords) */
const dropY = (t: number, land: number, y: number) => {
  const d = 0.3;
  if (t < land - d) return null;
  if (t < land) return lerp(y - 560, y, ease.in((t - (land - d)) / d));
  const e = t - land;
  return y - 14 * Math.exp(-12 * e) * Math.abs(Math.sin(e * 20));
};
export const S16: React.FC<{t: number}> = ({t}) => {
  const flick = 0.86 + 0.14 * noise1(t * 4, 9);
  const open = 1 - ease.inOut(clamp01((t - T.shut) / 0.3));
  const latch = ease.out(clamp01((t - T.latch) / 0.1));
  const items = [
    {land: T.drop + 0.12, x: -40, y: -300, el: <Art src={EL('yellow-diamond')} x={0} y={0} h={150} ar={AR.diamond} />},
    {land: T.rest, x: 120, y: -296, el: <Necklace />},
    {land: T.rest + 0.15, x: -190, y: -290, el: <Brooch />},
    {land: T.rest + 0.3, x: 200, y: -300, el: <Tiara />},
  ];
  items.forEach((it, i) => cueSfx(i === 0 ? 'thump' : 'tick', `c03-in${i}`, t >= it.land && t < it.land + 0.25, 1060 + it.x, {at: it.land, hit: 0, gain: i === 0 ? 0.8 : 1}));
  cueSfx('swish', 'c03-lid', t >= T.shut && t < T.shut + 0.3, 1060, {at: T.shut, hit: 0.2});
  cueSfx('click', 'c03-latch', t >= T.latch && t < T.latch + 0.2, 1060, {at: T.latch, hit: 0.05});
  const z = lerp(1, 1.06, ease.inOut(clamp01((t - T.case0) / 3.2)));
  const gl = t >= T.drop + 0.12 ? clamp01((t - T.drop - 0.12) / 0.3) * open : 0;
  return (
    <g transform={zoomT(1000, 700, z)}>
      <defs>
        <radialGradient id="c03s16c" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFC870" stopOpacity="0.7" />
          <stop offset="0.45" stopColor="#E08A3A" stopOpacity="0.2" />
          <stop offset="1" stopColor="#E08A3A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x={-100} y={-100} width={2120} height={1280} fill="#1A0E1E" />
      <circle cx={420} cy={560} r={900 * flick} fill="url(#c03s16c)" />
      {/* table */}
      <rect x={-100} y={860} width={2120} height={320} fill="#4A2C1C" stroke={OUT} strokeWidth={10} />
      <path d="M-100 872 H2020" stroke="#7A4A2A" strokeWidth={10} />
      {/* candle */}
      <g transform="translate(420 870)">
        <ellipse cx={0} cy={4} rx={70} ry={14} fill="#000000" opacity={0.4} />
        <rect x={-30} y={-170} width={60} height={170} rx={10} fill="#F4E8CC" stroke={OUT} strokeWidth={8} />
        <path d="M-30 -160 Q-30 -130 -14 -126 Q-8 -150 -6 -168" fill="#E8D6B0" />
        <path d="M0 -170 V-186" stroke={OUT} strokeWidth={5} />
        <g transform={`translate(0 -188) scale(${0.9 + 0.12 * flick} ${0.85 + 0.25 * flick})`}>
          <path d="M0 -70 Q30 -20 18 4 Q0 18 -18 4 Q-30 -20 0 -70 Z" fill="#FFB347" stroke={OUT} strokeWidth={5} />
          <path d="M0 -40 Q12 -10 6 2 Q0 8 -6 2 Q-12 -10 0 -40 Z" fill="#FFF1B0" />
        </g>
      </g>
      <CardCase x={1060} y={930} s={0.86} open={open} latch={latch} glow={DGLOW} glowK={gl * 0.6} id="c03s16case"
        contents={
          <g>
            {items.map((it, i) => {
              const yy = dropY(t, it.land, it.y);
              return yy === null ? null : <g key={i} transform={`translate(${it.x} ${yy})`}>{it.el}</g>;
            })}
          </g>
        } />
      {t >= T.drop + 0.12 && t < T.shut && <Sparkle x={1030} y={640} r={22 + 10 * Math.sin(t * 8)} o={1} color="#FFF4C8" />}
      <NPill text="شنطة كرتون" x={1060} y={430} size={56} kind="gold" id="c03s16p" p={(t - T.latch) / 0.3} />
    </g>
  );
};

// ── S17 · 176.64 · "وطلعت فيها لأمريكا، وبعدها لكندا." ─────────────────────────────────────────────────────────────
const ATL_R: Reg = [[-100, 20], [20, 62]];
export const S17: React.FC<{t: number}> = ({t}) => {
  const P = nightProj(ATL_R, 1920, 1080, 0, 0);
  const [lx, ly] = P(-9.1, 38.7), [nx, ny] = P(-74, 40.7), [qx, qy] = P(-73.6, 45.5);
  const c1: [number, number] = [(lx + nx) / 2, Math.min(ly, ny) - 260];
  const u1 = ease.inOut(clamp01((t - T.sea - 0.2) / 0.95));
  const u2 = ease.inOut(clamp01((t - T.canada + 0.2) / 0.5));
  const bez = (a: [number, number], c: [number, number], b: [number, number], k: number): [number, number] => [
    (1 - k) * (1 - k) * a[0] + 2 * (1 - k) * k * c[0] + k * k * b[0], (1 - k) * (1 - k) * a[1] + 2 * (1 - k) * k * c[1] + k * k * b[1]];
  const c2: [number, number] = [nx + 60, (ny + qy) / 2];
  const pos = t < T.canada - 0.2 ? bez([lx, ly], c1, [nx, ny], u1) : bez([nx, ny], c2, [qx, qy], u2);
  const lift = moveTo(t, T.sea, 0, 34, 0.3, ease.out);
  const sp = popAt(t, T.sea - 0.1);
  const pinY = moveTo(t, T.canada, qy - 200, qy, 0.35, ease.out);
  cueSfx('whoosh', 'c03-atl', t >= T.sea + 0.2 && t < T.sea + 0.5, 960, {at: T.sea + 0.2, hit: 0.45, gain: 0.8});
  cueSfx('thump', 'c03-pin', t >= T.canada + 0.35 && t < T.canada + 0.6, qx, {at: T.canada + 0.35, hit: 0});
  return (
    <g>
      <NightSky t={t} id="c03s17sky" />
      <NightMap t={t} id="c03s17m" region={ATL_R} mode="neon" neon="#57D9FA" areas={[
        {countries: ['United States of America', 'Mexico', 'Cuba', 'Greenland', 'Iceland', 'United Kingdom', 'Ireland', 'France', 'Spain', 'Portugal', 'Morocco',
          'W. Sahara', 'Mauritania', 'Algeria', 'Germany', 'Italy', 'Belgium', 'Netherlands', 'Switzerland', 'Austria', 'Bahamas', 'Guatemala', 'Mali', 'Senegal'], fill: '#121A48'},
        {countries: ['Canada'], fill: '#121A48'},
        {countries: ['Canada'], fill: '#1E3A7A', at: T.canada, spread: [-73.6, 45.5], dur: 0.7},
      ]} />
      <Route d={`M${lx} ${ly} Q${c1[0]} ${c1[1]} ${nx} ${ny}`} p={u1} id="c03s17r1" color={GOLD} />
      <Route d={`M${nx} ${ny} Q${c2[0]} ${c2[1]} ${qx} ${qy}`} p={u2} id="c03s17r2" color={GOLD} />
      {t >= T.canada && (
        <g transform={`translate(${qx} ${pinY})`}>
          <path d="M0 0 C-14 -34 -40 -50 -40 -78 A40 40 0 1 1 40 -78 C40 -50 14 -34 0 0 Z" fill={GOLD} stroke={OUT} strokeWidth={7} />
          <circle cx={0} cy={-80} r={15} fill={OUT} />
        </g>
      )}
      {sp.o > 0 && (
        <g transform={`translate(${pos[0]} ${pos[1] - 60 - lift}) scale(${sp.s})`} opacity={sp.o}>
          <circle r={64} fill={GOLD} opacity={0.22} />
          <Art src={EL('cardboard-suitcase')} x={0} y={0} h={96} ar={AR.suitcase} />
        </g>
      )}
      <NPill text="أمريكا" x={nx + 30} y={ny + 100} size={52} kind="white" id="c03s17u" p={(t - T.usa) / 0.3} />
      <NPill text="كندا" x={qx - 10} y={qy - 230} size={52} kind="white" id="c03s17c" p={(t - T.canada - 0.1) / 0.3} />
    </g>
  );
};

// ── the bank vault (S18–S19) ─────────────────────────────────────────────────────────────────────────────────────────
const VAULT = {x: 1180, y: 520, r: 318};
const VDOOR_H = 620;
const BankHall: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="c03bank-w" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#141A34" />
        <stop offset="1" stopColor="#222B4E" />
      </linearGradient>
      <radialGradient id="c03bank-l" cx="0.5" cy="0" r="0.8">
        <stop offset="0" stopColor="#CFE2FF" stopOpacity="0.22" />
        <stop offset="1" stopColor="#CFE2FF" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect x={-100} y={-100} width={2120} height={1280} fill="url(#c03bank-w)" />
    {[300, 560, 1800].map((px) => <rect key={px} x={px - 4} y={-100} width={8} height={1000} fill="#0E1328" />)}
    {[140, 1780].map((px) => (
      <g key={px}>
        <rect x={px - 70} y={-100} width={140} height={1000} fill="#2B3558" stroke={OUT} strokeWidth={8} />
        <rect x={px - 46} y={-100} width={20} height={1000} fill="#3C4870" />
      </g>
    ))}
    <ellipse cx={VAULT.x} cy={0} rx={700} ry={700} fill="url(#c03bank-l)" />
    {/* the vault frame */}
    <circle cx={VAULT.x} cy={VAULT.y} r={VAULT.r + 46} fill="#3A4566" stroke={OUT} strokeWidth={12} />
    <circle cx={VAULT.x} cy={VAULT.y} r={VAULT.r + 22} fill="none" stroke="#56628A" strokeWidth={10} />
    <circle cx={VAULT.x} cy={VAULT.y} r={VAULT.r} fill="#04060E" stroke={OUT} strokeWidth={10} />
    {/* marble floor */}
    <rect x={-100} y={880} width={2120} height={300} fill="#1A2038" />
    <path d="M-100 884 H2020" stroke="#3C4870" strokeWidth={8} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${960 - 240 * (i - 2)} 884 L${960 - 700 * (i - 2)} 1180`} stroke="#252C4A" strokeWidth={5} />)}
    <ellipse cx={VAULT.x} cy={940} rx={380} ry={26} fill="#56628A" opacity={0.2 + 0.05 * Math.sin(t)} />
  </g>
);
/** the vault door art, swinging on its left hinge: k = 0 open (edge-on-ish) … 1 shut */
const VaultDoor: React.FC<{k: number; dim?: number}> = ({k, dim = 0}) => {
  const w = VDOOR_H * AR.vault;
  const left = VAULT.x - w / 2 - 20;
  const sx = lerp(0.16, 1, k);
  return (
    <g transform={`translate(${left} 0) scale(${sx} 1) translate(${-left} 0)`}>
      <Art src={EL('vault-door')} x={VAULT.x - 20} y={VAULT.y} h={VDOOR_H} ar={AR.vault} filter={dim > 0 ? `brightness(${1 - dim})` : undefined} />
    </g>
  );
};

// S18 · 179.24 · "وهناك انحطت في خزنة بنك… والعائلة سكتت."
export const S18: React.FC<{t: number}> = ({t}) => {
  const [cx, cy] = move(t, T.bank + 0.25, [1000, 900], [VAULT.x, 640], 0.55);
  const cs = moveTo(t, T.bank + 0.25, 1, 0.55, 0.55);
  const co = 1 - clamp01((t - T.bank - 0.75) / 0.25) * 0.6;
  const k = t < T.clunk - 0.42 ? 0 : ease.in(clamp01((t - (T.clunk - 0.42)) / 0.42));
  const shake = t >= T.clunk ? Math.exp(-(t - T.clunk) / 0.12) * Math.sin((t - T.clunk) * 70) * 7 : 0;
  const dim = 0.45 * ease.inOut(clamp01((t - T.family) / 0.7));
  const fam = [{x: 500, role: 'man' as const}, {x: 660, role: 'woman' as const}, {x: 820, role: 'man' as const, hair: 'bald' as const}];
  cueSfx('swish', 'c03-slide', t >= T.bank + 0.25 && t < T.bank + 0.5, 1100, {at: T.bank + 0.25, hit: 0.3});
  cueSfx('whoosh', 'c03-door', t >= T.clunk - 0.42 && t < T.clunk - 0.12, VAULT.x, {at: T.clunk - 0.42, hit: 0.35, gain: 0.7});
  return (
    <g transform={`translate(${shake} ${shake * 0.4})`}>
      <BankHall t={t} />
      {/* the suitcase slides into the dark vault */}
      <g opacity={co}>
        <Art src={EL('cardboard-suitcase')} x={cx} y={cy - 100 * cs} h={200 * cs} ar={AR.suitcase} />
      </g>
      <VaultDoor k={k} />
      {t >= T.clunk && <Sparkle x={VAULT.x + 260} y={VAULT.y - 40} r={30 * Math.exp(-(t - T.clunk) / 0.3)} o={1} color="#CFE2FF" />}
      {/* the family turns and walks away */}
      {fam.map((f, i) => {
        const go = t >= T.family + i * 0.12;
        const [fx] = move(t, T.family + i * 0.12, [f.x, 0], [f.x - 1000, 0], 1.6);
        return (
          <StoryPerson key={i} t={t} id={`c03-fam${i}`} role={f.role} hair={f.hair} outfit={i === 1 ? 'gown' : 'suit'} body={['#23283E', '#3A2E4E', '#2E3A2E'][i]} x={fx} y={1010} s={0.86} flip={go} pose={go ? 'walk' : 'idle'} />
        );
      })}
      <rect x={-100} y={-100} width={2120} height={1280} fill="#02030A" opacity={dim} />
    </g>
  );
};

// S19 · 182.32 · "وأحد الأحفاد اختصرها بفكرة بسيطة: كل ما قلّ اللي يعرفون، زاد الأمان."
export const S19: React.FC<{t: number}> = ({t}) => {
  const hq = popRef(clamp01((t - T.heir) / 0.3));
  const safe = ease.out(clamp01((t - T.safe) / 0.5));
  return (
    <g>
      <BankHall t={t} />
      <VaultDoor k={1} dim={0.25} />
      <rect x={-100} y={-100} width={2120} height={1280} fill="#02030A" opacity={0.38} />
      {/* the padlock glow swells on «زاد الأمان» */}
      <circle cx={1420} cy={770} r={170 * (0.6 + 0.6 * safe)} fill={GOLD} opacity={0.25 * safe} />
      <HeroObject t={t} at={T.safe} src={EL('chained-padlock')} ar={AR.padlock} glow="#FFC928" x={1420} y={770} h={190} enter="zoom" id="c03s19lock" sparkles={3} />
      {/* the descendant (gold rim) */}
      {hq.o > 0 && (
        <g opacity={hq.o} transform={`translate(380 1010) scale(${hq.s}) translate(-380 -1010)`}>
          <StoryPerson t={t} id="c03-heir" role="man" outfit="suit" body="#23283E" tieColor="#C8283A" hair="short" hairColor="#3A2A22" x={380} y={1010} s={1.0} pose={t >= T.quote ? 'talk' : 'idle'} />
        </g>
      )}
      <QuoteCard t={t} at={T.quote} x={1150} y={360} lines={['كل ما قلّ اللي يعرفون،', 'زاد الأمان.']} source="أحد الأحفاد" w={1200} size={70} id="c03s19q" />
      {/* six people who know → only two */}
      {Array.from({length: 6}, (_, i) => {
        const a = T.few - 0.5 + i * 0.05;
        const q = popRef(clamp01((t - a) / 0.3));
        const keep = i === 2 || i === 3;
        const fade = keep ? 1 : 1 - clamp01((t - T.few - 0.1 - i * 0.07) / 0.3);
        if (q.o <= 0 || fade <= 0) return null;
        const x = 640 + i * 112, y = 770;
        if (i === 0) cueSfx('pop', 'c03-dots', t >= a && t < a + 0.3, 900, {at: a, hit: 0.125, gain: 0.7});
        return (
          <g key={i} opacity={q.o * fade} transform={`translate(${x} ${y}) scale(${q.s * (keep ? 1 + 0.12 * clamp01((t - T.few - 0.4) / 0.3) : 1)})`}>
            <circle r={44} fill={GOLD} opacity={0.22} />
            <circle cx={0} cy={-18} r={16} fill={keep ? GOLD : '#F4F1EA'} stroke={OUT} strokeWidth={5} />
            <path d="M-24 28 Q-24 2 0 2 Q24 2 24 28 Z" fill={keep ? GOLD : '#F4F1EA'} stroke={OUT} strokeWidth={5} />
          </g>
        );
      })}
    </g>
  );
};

// ── S20 ★ SIGNATURE · 187.28 · "يعني أشهر ألماسة ضايعة في القرن العشرين… ما كانت ضايعة. كانت بس سر عائلي، حمايته شنطة كرتون." ──
const CASE20 = {x: 1000, y: 930, s: 0.72};
const VaultRoom: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-100} y={-100} width={2120} height={1280} fill="#1A2140" />
    {/* deposit-box wall */}
    <rect x={150} y={90} width={1620} height={640} fill="#2A3352" stroke={OUT} strokeWidth={10} />
    {Array.from({length: 5}, (_, r) => Array.from({length: 9}, (_, c) => {
      const x = 180 + c * 176, y = 116 + r * 120, wide = (r + c) % 4 === 0;
      return (
        <g key={`${r}-${c}`}>
          <rect x={x} y={y} width={160} height={104} rx={6} fill={wide ? '#4E5A80' : '#46527A'} stroke="#14101C" strokeWidth={5} />
          <rect x={x + 10} y={y + 10} width={140} height={8} rx={4} fill="#6A78A2" />
          <circle cx={x + 80} cy={y + 58} r={11} fill="#1A2140" stroke="#8A96C0" strokeWidth={4} />
          <rect x={x + 60} y={y + 80} width={40} height={10} rx={3} fill="#8A96C0" opacity={0.7} />
        </g>
      );
    }))}
    {/* floor */}
    <rect x={-100} y={730} width={2120} height={450} fill="#222A48" />
    <path d="M-100 734 H2020" stroke="#56628A" strokeWidth={8} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${960 + (i - 3) * 260} 734 L${960 + (i - 3) * 720} 1180`} stroke="#1A2038" strokeWidth={6} />)}
    {/* the light blade from the door gap (top right) */}
    <path d="M1890 -100 L1930 -100 L1420 1180 L1240 1180 Z" fill="#FFF1CF" opacity={0.06 + 0.02 * Math.sin(t * 0.7)} />
  </g>
);
export const S20: React.FC<{t: number}> = ({t}) => {
  const z = 1 + 0.08 * ease.inOut(clamp01((t - T.vault) / 2.5)) + 0.47 * ease.inOut(clamp01((t - T.findIt + 0.1) / 1.7));
  const open = ease.out(clamp01((t - T.payoff) / 0.4));
  const rise = ease.out(clamp01((t - T.payoff - 0.1) / 0.5));
  const flood = ease.out(clamp01((t - T.payoff) / 0.6));
  const wr = 960 + textWidth('شنطة كرتون', 130) / 2;
  cueSfx('click', 'c03-lidopen', t >= T.payoff && t < T.payoff + 0.2, CASE20.x, {at: T.payoff, hit: 0.03});
  return (
    <g>
      <g transform={zoomT(CASE20.x, 780, z)}>
        <SearchBeam t={t} id="c03s20beam" at={T.vault} src={{x: 2050, y: -140}} dark={0.55}
          path={[
            {at: T.vault, x: 1500, y: 260, r: 210},
            {at: T.vault + 0.9, x: 420, y: 300, r: 220},
            {at: T.sweep2 - 0.2, x: 1300, y: 560, r: 220},
            {at: T.sweep2 + 0.35, x: 420, y: 640, r: 230},
            {at: T.findIt, x: CASE20.x, y: 800, r: 280},
          ]}
          find={{at: T.findIt, x: CASE20.x, y: 780, r: 300}} reveal={T.payoff}>
          <VaultRoom t={t} />
          <CardCase x={CASE20.x} y={CASE20.y} s={CASE20.s} open={open} glow={DGLOW} glowK={flood} id="c03s20case"
            contents={rise > 0 ? (
              <g transform={`translate(0 ${lerp(-180, -470, rise)}) scale(${lerp(0.5, 1, rise)})`}>
                <Art src={EL('yellow-diamond')} x={0} y={0} h={260} ar={AR.diamond} />
              </g>
            ) : undefined} />
        </SearchBeam>
        {/* the gold light floods the vault */}
        {flood > 0 && (
          <g>
            <defs>
              <radialGradient id="c03s20fl" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" stopColor="#FFF4B0" stopOpacity="0.9" />
                <stop offset="0.3" stopColor={DGLOW} stopOpacity="0.45" />
                <stop offset="1" stopColor="#FFB347" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx={CASE20.x} cy={CASE20.y - 260} r={1500 * flood} fill="url(#c03s20fl)" opacity={0.85 - 0.35 * flood} style={{mixBlendMode: 'screen'}} />
            {/* the diamond itself, drawn over the light so it reads as the source */}
            <g transform={`translate(${CASE20.x} ${CASE20.y - CASE20.s * lerp(180, 470, rise)}) scale(${CASE20.s * lerp(0.5, 1, rise)})`}>
              <Art src={EL('yellow-diamond')} x={0} y={0} h={260} ar={AR.diamond} />
            </g>
            {[0, 1, 2, 3, 4].map((i) => (
              <Sparkle key={i} x={CASE20.x - 180 + i * 90} y={CASE20.y - 360 - (i % 2) * 70} r={(16 + 10 * Math.sin(t * 6 + i)) * flood} o={1} color="#FFF4C8" />
            ))}
          </g>
        )}
        <RevealRing t={t} at={T.payoff + 0.08} x={CASE20.x} y={CASE20.y - 280} r={320} tail />
      </g>
      {/* the steel shelf edge in the foreground (out of focus, dark) */}
      <path d="M-100 1030 L2020 1000 V1180 H-100 Z" fill="#0A0D1C" />
      <path d="M-100 1030 L2020 1000" stroke="#56628A" strokeWidth={6} opacity={0.6} />
      <FadeOut t={t} out={T.payoff - 0.1}>
        <NPill text="سر عائلي" x={CASE20.x} y={420} size={56} kind="gold" id="c03s20s" p={(t - T.secret) / 0.3} />
      </FadeOut>
      <WordPop t={t} id="c03s20w" y={170} size={130} right={wr} words={[{w: 'شنطة', at: T.payoff + 0.05}, {w: 'كرتون', at: T.carton, tone: 'gold'}]} />
      <Flash t={t} at={T.payoff} strength={0.3} />
    </g>
  );
};

// ── S21 · 193.70 · "وكم قيمتها اليوم؟ ولا أحد يعرف. لأن العائلة تقول: ما راح نبيعها." ───────────────────────────────────
export const S21: React.FC<{t: number}> = ({t}) => {
  // the board camera as it stood when the silhouette arrived (no 77 s of accumulated push — keeps the pills in frame)
  const tc = T.mystery + 0.7 + Math.max(0, t - T.board);
  const q = popRef(clamp01((t - T.today) / 0.3));
  const qo = 1 - clamp01((t - T.nobody - 0.1) / 0.2);
  // the diamond's tag drops in from ABOVE the frame straight onto its podium face (never crossing the egg's podium/pill)
  const tu = ease.inOut(clamp01((t - (T.family2 - 0.3)) / 0.6));
  const tagP: [number, number] = [lerp(560, 760, ease.out(tu)), lerp(-260, 700, tu)];
  return (
    <>
      <NightSky t={t} id="c03s21sky" />
      <g transform={boardCamT(tc, {entries: BOARD})}>
        <GridFloor id="c03s21f" t={t} wide />
        <PodiumGame t={t} id="board" entries={BOARD} />
        <EggTag t={t} />
        {q.o > 0 && qo > 0 && (
          <g opacity={q.o * qo} transform={`translate(760 ${300 + Math.sin(t * 3) * 6}) scale(${q.s})`}>
            <GlowText text="؟" x={0} y={0} size={140} tone="gold" id="c03s21q" />
          </g>
        )}
        <g transform={`translate(${tagP[0]} ${tagP[1]})`}>
          <LostTag t={t} id="c03-diatag" x={0} y={0} s={0.4} at={T.family2 - 0.3} title="ألماسة" titleSize={64}
            art={{src: EL('yellow-diamond'), ar: AR.diamond, h: 150}}
            stamps={[{text: 'رجعت ✔', tone: 'green', at: T.family2 + 0.4}]} string={120} />
        </g>
        <Stamp t={t} at={T.noSell} text="ما راح نبيعها" x={1560} y={470} size={60} rot={-8} color="#E23A4E" />
      </g>
    </>
  );
};
