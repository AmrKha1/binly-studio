// Custom shots for C04 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C04 · 198.44–282.74 · "غرفة كاملة اختفت" — the Amber Room: hidden under wallpaper, dismantled in 36 hours, shown as loot
// in Königsberg, burned in 1945 — maybe by the very army that spent decades searching for it.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, lerp, noise1, phaseOf, popRef, rand} from '../../../kit/anim';
import {GlowText, GridFloor, NPill, NightSky, nightFont, textWidth, RevealRing, Sparkle, WordPop, YearBadge} from '../../../kit/night';
import {Flash, HeroObject, Mark, Rays, Stamp, punchT} from '../../../kit/night-fx';
import {Route, StoryPerson} from '../../../kit/night-worlds';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {NGauge} from '../../../kit/night-data';
import {Callout, PaperStorm, StrikeSwap} from '../../../kit/night-story';
import {NightMap, nightProj} from '../../../kit/night-maps';
import {MassGrid} from '../../../kit/night-sci';
import {Contender, PodiumGame, boardCamT} from '../../../kit/night-game';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {LostTag, SearchBeam} from '../shared';
import {PalaceStaff} from '../shared/StoryCast';
import {INK, OUT, keyAt, mixH, popAt} from '../shared/util';
import board from '../../../../videos/ar-lost-treasures/board.json';

const T = {
  open: 198.44, //    "طيب، ألماسة"
  golf: 199.88, //    "كرة قولف"
  hide: 200.94, //    "تخبيها"
  bag: 201.46, //     "شنطة"
  how: 201.78, //     "بس كيف"
  room: 202.6, //     "غرفة"
  whole: 202.92, //   "كاملة"
  map: 203.34, //     "قرب"
  stp: 203.77, //     "سينت بيترسبورغ"
  russia: 205.12, //  "روسيا"
  palace: 205.93, //  "قصر"
  cath: 207.18, //    "كاثرين"
  plate: 207.66, //   "كان فيه غرفة"
  walls: 208.7, //    "جدرانها"
  amber: 209.86, //   "كهرمان"
  gold: 211.02, //    "ورق ذهب"
  people: 212.52, //  "لدرجة إن الناس"
  hero: 213.04, //    S4 template
  y1941: 215.08, //   "سنة 1941"
  army: 215.96, //    "الجيش الألماني"
  enter: 218.04, //   "يدخل روسيا"
  staff: 218.8, //    "والمسؤولين"
  s6: 220.1,
  hideIt: 220.5, //   "يخبونها"
  what: 221.08, //    "وش سووا؟"
  paste: 221.88, //   "لصقوا"
  p2: 222.4, //       "ورق"
  p3: 223.08, //      "عادي"
  p4: 223.54, //      "فوق"
  dull: 223.9, //     "الكهرمان"
  cover: 224.42, //   "يعني غطوا"
  wonder: 225.43, //  "أعجوبة"
  hush: 226.5, //     near-silence
  payoff: 226.98, //  "بورق جدران"
  jidran: 227.4, //   "جدران"
  s8: 227.96,
  fail: 228.84, //    "ما مشت"
  nazis: 229.26, //   "النازيين"
  rip: 230.08, //     "وصلوا"
  s9: 230.5,
  h36: 230.76, //     "36"
  hours: 231.2, //    "ساعة"
  pry: 232.38, //     "فكوا"
  bare: 233.2, //     "كاملة"
  crates: 234.44, //  "وحطوها"
  c27: 234.86, //     "27"
  ship: 235.66, //    "وشحنوها"
  route: 236.7, //    "لمدينة"
  german: 237.18, //  "ألمانية"
  kbg: 238.16, //     "كونكسبيرغ"
  castle: 238.9, //   "وهناك"
  rebuild: 239.18, // "ركبوها"
  show: 240.6, //     "وعرضوها"
  hall: 241.4, //     "قلعة المدينة"
  loot: 242.24, //    "كأنها غنيمة"
  y1945: 243.28, //   "بس سنة 1945"
  badge45: 243.88,
  bomb: 246.2, //     "تنقصف"
  burn: 247.48, //    "تحترق"
  redArmy: 248.62, // "الجيش الأحمر"
  since: 249.73, //   "ومن يومها"
  gone0: 250.32, //   "الغرفة"
  gone: 250.94, //    "اختفت"
  noPanel: 251.76, // "ولا لوح"
  noCrate: 252.67, // "ولا صندوق"
  noTrace: 253.71, // "ولا أثر"
  worth: 254.16, //   "قيمتها"
  est: 255.1, //      "التقديرات"
  w142: 256.08, //    "142"
  w500: 258.86, //    "500"
  board: 260.3,
  top: 260.45, //     amber takes the top podium
  mine: 261.92, //    "منجم"
  lake: 263.14, //    "تحت بحيرة"
  bunker: 264.08, //  "ملجأ سري"
  found: 265.12, //   "ما أحد لقاه"
  news: 265.74, //    "بس في تحقيق"
  slap: 266.05, //    "تحقيق"
  uk: 266.98, //      "بريطاني"
  y2004: 267.8, //    "2004"
  flip: 269.6, //     "يقلب القصة"
  twist: 270.74,
  destroy: 271.04, // "دمّر الغرفة"
  nazi2: 272.72, //   "مو النازيين"
  strike: 273.13,
  swap: 273.4, //     "الجيش الروسي نفسه"
  oops: 274.86, //    "بالغلط"
  liberate: 276.0, // "يحرر المدينة"
  search: 277.08, //  "يعني إذا صح"
  ru: 278.46, //      "روسيا"
  decades: 279.52, // "عشرات السنين"
  hunt: 280.6, //     "تدور على كنز"
  self: 281.58, //    "هي اللي حرقته"
  burned: 282.0, //   "حرقته"
  out: 282.5,
  end: 282.74,
};

const EL = (n: string) => `ar-lost-treasures/el/${n}.png`;
const BG = (n: string) => `ar-lost-treasures/bg/${n}.jpg`;
const AR = {diamond: 1.245, suitcase: 1.102, amber: 0.71, crate: 1.022};
const GOLD = '#FCC018', AMBER = '#FFA53D', RED = '#E23A4E', CYAN = '#57D9FA';

/** a cut-out art image centred at (x, y), h tall */
const Art: React.FC<{src: string; x: number; y: number; h: number; ar: number; o?: number; filter?: string}> = ({src, x, y, h, ar, o = 1, filter}) => {
  const w = h * ar;
  return (
    <foreignObject x={x - w / 2} y={y - h / 2} width={w} height={h} opacity={o}>
      <Img src={staticFile(src)} style={{width: w, height: h, filter}} />
    </foreignObject>
  );
};
const zoomT = (cx: number, cy: number, z: number) => `translate(${cx} ${cy}) scale(${z}) translate(${-cx} ${-cy})`;
/** a camera from eased keys: focus (x, y) brought to the frame centre at zoom z */
const camT = (t: number, k: {at: number; x: number; y: number; z: number}[]) => {
  const c = keyAt(t, k, ['x', 'y', 'z']);
  return `translate(960 540) scale(${c.z}) translate(${-c.x} ${-c.y})`;
};
const FadeOut: React.FC<{t: number; out?: number; d?: number; children?: React.ReactNode}> = ({t, out, d = 0.2, children}) => {
  const o = out === undefined ? 1 : 1 - clamp01((t - out) / d);
  return o <= 0 ? null : <g opacity={o}>{children}</g>;
};
/** the war's two sides — faceless, no symbols: German army = grey helmet + RED rim · Red Army = green helmet + CYAN rim */
type SoldierP = {t: number; id: string; x: number; y: number; s: number; flip?: boolean; pose?: React.ComponentProps<typeof StoryPerson>['pose']};
const German: React.FC<SoldierP> = (p) => <StoryPerson role="soldier" hatColor="#7A7F8A" body="#4A4E58" rim={RED} {...p} />;
const RedArmy: React.FC<SoldierP> = (p) => <StoryPerson role="soldier" hatColor="#4E6B3A" body="#55603C" rim={CYAN} {...p} />;
/** a gold map pin dropping onto (x, y) at `at` */
const Pin: React.FC<{t: number; at: number; x: number; y: number; id: string}> = ({t, at, x, y, id}) => {
  if (t < at) return null;
  const py = moveTo(t, at, y - 200, y, 0.35, ease.out);
  cueSfx('thump', `c04-pin-${id}`, t >= at + 0.3 && t < at + 0.6, x, {at: at + 0.3, hit: 0.02, gain: 0.8});
  return (
    <g transform={`translate(${x} ${py})`}>
      <ellipse cx={0} cy={4} rx={22} ry={7} fill="#000" opacity={0.35 * clamp01((t - at) / 0.35)} />
      <path d="M0 0 C-14 -34 -40 -50 -40 -78 A40 40 0 1 1 40 -78 C40 -50 14 -34 0 0 Z" fill={GOLD} stroke={OUT} strokeWidth={7} />
      <circle cx={0} cy={-80} r={15} fill={OUT} />
    </g>
  );
};

// ── S1 · 198.44 · "طيب، ألماسة بحجم كرة قولف تقدر تخبيها في شنطة. بس كيف تضيّع غرفة كاملة؟" ───────────────────────────
const GolfBall: React.FC<{r: number}> = ({r}) => (
  <g>
    <defs>
      <radialGradient id="c04golf" cx="0.36" cy="0.32" r="0.8">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="0.6" stopColor="#E6E8F2" />
        <stop offset="1" stopColor="#A8ABC4" />
      </radialGradient>
    </defs>
    <circle r={r * 1.3} fill="#FFFFFF" opacity={0.12} />
    <circle r={r} fill="url(#c04golf)" stroke={OUT} strokeWidth={9} />
    {Array.from({length: 26}, (_, i) => {
      const a = i * 2.399, d = Math.sqrt((i + 0.5) / 26) * r * 0.82;
      const x = Math.cos(a) * d, y = Math.sin(a) * d, k = 1 - (d / r) * 0.45;
      return <ellipse key={i} cx={x} cy={y} rx={r * 0.075 * k} ry={r * 0.068 * k} fill="#B9BCD2" opacity={0.85} />;
    })}
    <path d={`M${-r * 0.6} ${-r * 0.35} A${r * 0.7} ${r * 0.7} 0 0 1 ${-r * 0.1} ${-r * 0.72}`} fill="none" stroke="#FFFFFF" strokeWidth={r * 0.09} strokeLinecap="round" />
  </g>
);
// the huge "room" outline (screen space, ≈ 90 % of the frame): back wall, perspective edges, two tall windows, a chandelier
const ROOM_D = [
  'M60 40 L460 200 L1460 200 L1860 40', 'M60 1040 L460 812 L1460 812 L1860 1040', 'M460 200 V812 M1460 200 V812',
  `M525 680 V380 A75 75 0 0 1 675 380 V680 Z`, `M1245 680 V380 A75 75 0 0 1 1395 380 V680 Z`,
  'M960 200 V236 M890 236 H1030 M890 236 Q960 296 1030 236 M925 236 V270 M995 236 V270',
].join(' ');
const S1Z = {x: 960, y: 700};
export const S1: React.FC<{t: number}> = ({t}) => {
  const z = moveTo(t, T.how, 1, 0.75, 0.6);
  // the diamond hops into the suitcase
  const [dx, dy] = move(t, T.hide + 0.15, [1250, 500], [960, 560], 0.5);
  const dS = moveTo(t, T.hide + 0.15, 1, 0.25, 0.5);
  const dO = 1 - clamp01((t - T.hide - 0.5) / 0.15);
  // the golf ball pops in, then rolls away right
  const gq = popAt(t, T.golf);
  const [gx] = move(t, T.hide + 0.1, [1540, 0], [2300, 0], 0.7, ease.in);
  // the suitcase: pops, then bounces once on its latch
  const sq = popAt(t, T.hide);
  const bounce = t > T.bag ? -30 * Math.exp(-(t - T.bag) * 7) * Math.abs(Math.sin((t - T.bag) * 14)) : 0;
  const draw = ease.inOut(clamp01((t - T.room + 0.25) / 0.9));
  cueSfx('pop', 'c04-golf', t >= T.golf && t < T.golf + 0.3, 1540, {at: T.golf, hit: 0.125});
  cueSfx('whoosh', 'c04-pull', t >= T.how && t < T.how + 0.3, 960, {at: T.how, hit: 0.3, gain: 0.8});
  cueSfx('sparkle', 'c04-roomdraw', t >= T.room - 0.25 && t < T.room, 960, {at: T.room - 0.25, hit: 0.4, gain: 0.8});
  const zt = zoomT(S1Z.x, S1Z.y, z);
  return (
    <g>
      <NightSky t={t} id="c04s1sky" />
      <g transform={zt}>
        <GridFloor id="c04s1f" t={t} wide />
      </g>
      {/* the room outline draws itself around the suitcase */}
      {draw > 0 && (
        <g>
          <defs>
            <mask id="c04s1m" maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}>
              <path d={ROOM_D} fill="none" stroke="#FFF" strokeWidth={30} pathLength={1} strokeDasharray={`${draw} 1`} />
            </mask>
            <filter id="c04s1g" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={10} /></filter>
          </defs>
          <g mask="url(#c04s1m)">
            <path d={ROOM_D} fill="none" stroke={GOLD} strokeWidth={18} opacity={0.45} filter="url(#c04s1g)" />
            <path d={ROOM_D} fill="none" stroke={GOLD} strokeWidth={9} strokeDasharray="28 16" strokeLinecap="round" />
          </g>
        </g>
      )}
      <g transform={zt}>
        {/* the suitcase on the floor (≈ 330 px tall after the pull-back) */}
        {sq.o > 0 && (
          <g transform={`translate(960 ${720 + bounce}) scale(${sq.s})`} opacity={sq.o}>
            <ellipse cx={0} cy={215} rx={240} ry={28} fill="#000" opacity={0.35} />
            <circle r={300} fill="#FFB347" opacity={0.12} />
            <Art src={EL('cardboard-suitcase')} x={0} y={0} h={440} ar={AR.suitcase} />
          </g>
        )}
        {/* the diamond (hero) → hops in */}
        {dO > 0 && (
          <g transform={`translate(${dx - 1250} ${dy - 500})`} opacity={dO}>
            <g transform={zoomT(1250, 500, dS)}>
              <HeroObject t={t} at={T.open + 0.05} src={EL('yellow-diamond')} ar={AR.diamond} x={1250} y={500} h={240} glow="#FFE066" id="c04s1d" />
            </g>
          </g>
        )}
        {gq.o > 0 && gx < 2250 && (
          <g transform={`translate(${gx} 500) scale(${gq.s}) rotate(${(gx - 1540) * 0.4})`} opacity={gq.o}>
            <GolfBall r={120} />
          </g>
        )}
        <FadeOut t={t} out={T.hide + 0.3}>
          <NPill text="بحجم كرة قولف" x={1395} y={720} size={56} kind="white" id="c04s1p" p={(t - T.golf - 0.08) / 0.3} />
        </FadeOut>
      </g>
      {t >= T.room && (
        <g transform={`translate(960 400) scale(${popAt(t, T.room).s})`} opacity={popAt(t, T.room).o}>
          <GlowText text="؟" x={0} y={Math.sin(t * 2.4) * 6} size={200} tone="gold" id="c04s1q" />
        </g>
      )}
      <WordPop t={t} id="c04s1w" y={110} size={120} right={1420} words={[{w: 'غرفة', at: T.room}, {w: 'كاملة؟', at: T.whole, tone: 'gold'}]} />
    </g>
  );
};

// ── the neon map (S2 + S11) ───────────────────────────────────────────────────────────────────────────────────────────
const MAP_R: [[number, number], [number, number]] = [[6, 46], [44, 67]];
const MAP_C = ['Germany', 'Poland', 'Lithuania', 'Latvia', 'Estonia', 'Finland', 'Sweden', 'Norway', 'Denmark', 'Belarus', 'Ukraine', 'Czechia',
  'Slovakia', 'Austria', 'Hungary', 'Romania', 'Moldova', 'Netherlands', 'Belgium', 'Switzerland', 'France', 'Luxembourg', 'Slovenia', 'Italy', 'Croatia'];
const P = nightProj(MAP_R, 1920, 1080, 0, 0);
const STP = P(30.3, 59.9), KBG = P(20.5, 54.7);
const MapBase: React.FC<{t: number; id: string; russiaAt?: number}> = ({t, id, russiaAt}) => (
  <NightMap t={t} id={id} region={MAP_R} mode="neon" neon={CYAN} areas={[
    {countries: MAP_C, fill: '#121A48'},
    {countries: ['Russia'], fill: '#121A48'},
    ...(russiaAt !== undefined ? [{countries: ['Russia'], fill: '#1C5680', at: russiaAt, spread: [30.3, 59.9] as [number, number], dur: 0.9}] : []),
  ]} />
);
/** a small gold baroque palace (long front, central dome), h ≈ 110 */
const PalaceIcon: React.FC = () => (
  <g>
    <circle r={120} fill={GOLD} opacity={0.16} />
    <rect x={-120} y={-30} width={240} height={70} rx={4} fill="#F5C64A" stroke={OUT} strokeWidth={7} />
    <rect x={-40} y={-62} width={80} height={102} rx={4} fill="#FFD866" stroke={OUT} strokeWidth={7} />
    <path d="M-34 -62 Q0 -110 34 -62 Z" fill="#FFE08A" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <line x1={0} y1={-100} x2={0} y2={-118} stroke={OUT} strokeWidth={6} />
    <circle cx={0} cy={-122} r={7} fill={GOLD} stroke={OUT} strokeWidth={4} />
    {[-100, -76, 56, 80].map((x) => <rect key={x} x={x} y={-14} width={14} height={24} rx={6} fill="#3A2A6E" />)}
    <path d="M-12 40 V8 A12 12 0 0 1 12 8 V40 Z" fill="#3A2A6E" />
    <path d="M-110 -24 H110" stroke="#FFF3C0" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
  </g>
);
export const S2: React.FC<{t: number}> = ({t}) => {
  const z = moveTo(t, T.map, 1, 1.12, 4.3);
  const pq = popAt(t, T.palace);
  cueSfx('pop', 'c04-palace', t >= T.palace && t < T.palace + 0.3, STP[0], {at: T.palace, hit: 0.125});
  return (
    <g>
      <NightSky t={t} id="c04s2sky" />
      <g transform={zoomT(STP[0], STP[1], z)}>
        <MapBase t={t} id="c04s2m" russiaAt={T.russia} />
        <Pin t={t} at={T.stp} x={STP[0]} y={STP[1]} id="s2stp" />
        {pq.o > 0 && (
          <g transform={`translate(${STP[0] - 170} ${STP[1] - 10}) scale(${pq.s * 0.9})`} opacity={pq.o}>
            <PalaceIcon />
          </g>
        )}
        <NPill text="سانت بطرسبرغ" x={STP[0]} y={STP[1] - 150} size={48} kind="white" id="c04s2p1" p={(t - T.stp - 0.2) / 0.3} />
        <NPill text="روسيا" x={P(38, 56.5)[0]} y={P(38, 56.5)[1]} size={56} kind="white" id="c04s2p2" p={(t - T.russia - 0.3) / 0.3} />
        <NPill text="قصر كاترين" x={STP[0] - 170} y={STP[1] + 90} size={52} kind="gold" id="c04s2p3" p={(t - T.cath) / 0.3} />
      </g>
    </g>
  );
};

// ── the Amber Room plate (S3 · S5 · S6) ───────────────────────────────────────────────────────────────────────────────
const RoomPlate: React.FC<{t: number; id: string}> = ({t, id}) => (
  <PlateWorld t={t} src={BG('amber-room')} id={id} look="natural" from={{x: 0.5, y: 0.5, s: 1}} to={{x: 0.5, y: 0.5, s: 1}} />
);
// S3 · 207.66 · "كان فيه غرفة جدرانها كلها كهرمان، ووراه ورق ذهب، لدرجة إن الناس…"
export const S3: React.FC<{t: number}> = ({t}) => {
  const cam = camT(t, [{at: T.plate, x: 960, y: 540, z: 1.0}, {at: 211.8, x: 1000, y: 530, z: 1.06}, {at: T.hero + 0.2, x: 960, y: 560, z: 1.16}]);
  return (
    <g transform={cam}>
      <SearchBeam t={t} id="c04s3beam" at={T.plate + 0.04} dark={0.93}
        path={[{at: T.plate + 0.04, x: 760, y: 600, r: 240}, {at: T.walls, x: 1250, y: 430, r: 250}, {at: T.amber - 0.3, x: 1500, y: 470, r: 260}]}
        find={{at: T.amber, x: 1500, y: 470, color: '#FFE7A0'}} reveal={T.amber + 0.05}>
        <RoomPlate t={t} id="c04s3plate" />
        <PlateFx t={t} kind="dust" density={1} seed={4} />
        {/* chandeliers twinkle once the room blazes */}
        {t > T.amber && [[960, 170], [700, 360], [1220, 360], [960, 420]].map(([x, y], i) => (
          <Sparkle key={i} x={x} y={y} r={(16 + 10 * Math.sin(t * 5 + i * 2)) * clamp01((t - T.amber - 0.2 - i * 0.12) / 0.3)} o={0.9} color="#FFF4C8" />
        ))}
      </SearchBeam>
      <Callout t={t} at={T.amber + 0.1} x={1500} y={470} lx={1470} ly={250} text="كهرمان" kind="gold" size={52} id="c04s3c1" />
      <Callout t={t} at={T.gold} x={330} y={330} lx={600} ly={210} text="ورق ذهب" kind="white" size={52} id="c04s3c2" />
    </g>
  );
};

// the red war light behind the three central windows (plate coordinates)
const WINS = [[666, 776], [896, 1024], [1140, 1250]];
const winPath = (x0: number, x1: number) => `M${x0} 708 V${400 + (x1 - x0) / 2} A${(x1 - x0) / 2} ${(x1 - x0) / 2} 0 0 1 ${x1} ${400 + (x1 - x0) / 2} V708 Z`;
const WarWindows: React.FC<{t: number; p: number}> = ({t, p}) => {
  if (p <= 0) return null;
  return (
    <g>
      <defs>
        <clipPath id="c04win"><path d={WINS.map(([a, b]) => winPath(a, b)).join(' ')} /></clipPath>
        <linearGradient id="c04wsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3A0614" />
          <stop offset="0.7" stopColor="#B21E36" />
          <stop offset="1" stopColor="#FF5A4A" />
        </linearGradient>
        <filter id="c04wblur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={30} /></filter>
      </defs>
      <g clipPath="url(#c04win)" opacity={p}>
        <rect x={600} y={380} width={720} height={340} fill="url(#c04wsky)" />
        {/* sweeping searchlights */}
        {[0, 1, 2].map((i) => {
          const a = -30 + 40 * Math.sin(t * 0.9 + i * 2.1);
          return <path key={i} d="M0 0 L-26 -420 L26 -420 Z" transform={`translate(${720 + i * 240} 700) rotate(${a})`} fill="#FFD0C8" opacity={0.28} />;
        })}
        {/* the column marching left → right (silhouettes, no symbols) */}
        {Array.from({length: 9}, (_, i) => {
          const x = 600 + (((t - T.army) * 70 + i * 82) % 720);
          return <StoryPerson key={i} t={t} id={`c04-march${i}`} role="soldier" hatColor="#2A2630" body="#1A1424" rim="#FF6A6A" x={x} y={704} s={0.33} pose="walk" />;
        })}
        <rect x={600} y={680} width={720} height={40} fill="#14060C" />
      </g>
      {/* the red light spilling into the room */}
      <g style={{mixBlendMode: 'screen'}} opacity={p * 0.8}>
        {WINS.map(([a, b], i) => <ellipse key={i} cx={(a + b) / 2} cy={560} rx={(b - a) * 0.75} ry={200} fill="#FF3A3A" opacity={0.35} filter="url(#c04wblur)" />)}
        <ellipse cx={960} cy={860} rx={520} ry={110} fill="#FF3A3A" opacity={0.3} filter="url(#c04wblur)" />
      </g>
    </g>
  );
};
// S5 · 215.08 · "سنة 1941 الجيش الألماني يدخل روسيا، والمسؤولين عن القصر يحاولون يخبونها."
const STAFF5 = [
  {id: 'c04-st1', x: 600, tool: 'brush' as const, d: 0},
  {id: 'c04-st2', x: 830, tool: 'roll' as const, d: 0.12},
  {id: 'c04-st3', x: 1060, tool: 'none' as const, d: 0.24},
];
export const S5: React.FC<{t: number}> = ({t}) => {
  const drift = moveTo(t, T.y1941, 1010, 930, 5.2);
  const e = t - T.enter;
  const shake = e > 0 && e < 1.2 ? 7 * Math.exp(-e * 3.5) * Math.sin(e * 38) : 0;
  const red = ease.out(clamp01((t - T.army + 0.15) / 0.6));
  return (
    <g>
      <g transform={`translate(${shake} ${shake * 0.4}) ${camT(t, [{at: T.y1941, x: drift, y: 540, z: 1.08}])}`}>
        <RoomPlate t={t} id="c04s5plate" />
        <rect x={-1000} y={-400} width={4000} height={1880} fill="#0B0626" opacity={0.5} />
        <WarWindows t={t} p={red} />
        <PlateFx t={t} kind="dust" density={t > T.enter ? 2.2 : 1} seed={6} />
        {/* dust falling from the ceiling after the boom */}
        {e > 0 && e < 2.2 && Array.from({length: 26}, (_, i) => (
          <circle key={i} cx={200 + rand(i * 3.3) * 1500} cy={20 + (e * (220 + rand(i) * 200)) % 900} r={2 + rand(i * 7) * 3} fill="#F3E2C0" opacity={0.7 * (1 - e / 2.2)} />
        ))}
        {/* the palace staff hurry in from the left */}
        {STAFF5.map((s, i) => {
          const a = T.staff + s.d;
          if (t < a) return null;
          const [x] = move(t, a, [-160 - i * 60, 0], [s.x, 0], 1.0);
          const walking = t < a + 1.0;
          return <PalaceStaff key={s.id} t={t} id={s.id} x={x} y={1000} s={0.95} tool={s.tool}
            pose={walking ? 'walk' : s.tool === 'roll' ? 'hold' : i === 2 ? 'point' : 'idle'} flip={!walking && i === 0} />;
        })}
      </g>
      <YearBadge t={t} at={T.y1941 + 0.22} year={1941} from={1950} x={960} y={190} label="سنة" id="c04s5y" />
      <NPill text="الجيش الألماني" x={960} y={335} size={64} kind="red" id="c04s5p" p={(t - T.army - 0.1) / 0.3} />
    </g>
  );
};
// S6 · 220.10 · "يحاولون يخبونها. وش سووا؟"
export const S6: React.FC<{t: number}> = ({t}) => {
  const z = moveTo(t, T.s6, 1.5, 1.62, 1.8);
  const q = popAt(t, T.what);
  cueSfx('pop', 'c04-s6q', t >= T.what && t < T.what + 0.3, 960, {at: T.what, hit: 0.125});
  return (
    <g>
      <defs><filter id="c04s6b" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation={5} /></filter></defs>
      <g transform={`translate(960 540) scale(${z}) translate(-1420 -480)`} filter="url(#c04s6b)">
        <RoomPlate t={t} id="c04s6plate" />
      </g>
      <rect x={0} y={0} width={1920} height={1080} fill="#0B0626" opacity={0.25} />
      <PlateFx t={t} kind="dust" density={1.4} seed={8} />
      {[520, 960, 1400].map((x, i) => (
        <PalaceStaff key={i} t={t} id={`c04-s6st${i}`} x={x} y={1190} s={2.2} pose={t >= T.hideIt + i * 0.08 ? 'cheer' : 'idle'} />
      ))}
      {q.o > 0 && (
        <g transform={`translate(960 175) scale(${q.s})`} opacity={q.o}>
          <GlowText text="؟" x={0} y={Math.sin(t * 2.6) * 5} size={160} tone="gold" id="c04s6q" />
        </g>
      )}
    </g>
  );
};

// ── the wallpaper ON the Amber Room plate (S7 · S8 · S9) — plate coordinates (1920×1080 at scale 1) ─────────────────────
// four wall strips of the plate, left → right (left wall · back wall left · back wall right · right wall); windows stay clear
type Strip = {pts: [number, number][]; x0: number; x1: number; top: number; bot: number};
const STRIPS: Strip[] = [
  {pts: [[-140, 95], [600, 292], [600, 712], [-140, 730]], x0: -140, x1: 600, top: 95, bot: 730},
  {pts: [[600, 292], [960, 292], [960, 712], [600, 712]], x0: 600, x1: 960, top: 292, bot: 712},
  {pts: [[960, 292], [1320, 292], [1320, 712], [960, 712]], x0: 960, x1: 1320, top: 292, bot: 712},
  {pts: [[1320, 292], [2060, 85], [2060, 748], [1320, 720]], x0: 1320, x1: 2060, top: 85, bot: 748},
];
const polyD = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0]} ${p[1]}`).join(' L') + ' Z';
const archD = (x0: number, x1: number, spring: number, bot: number) => {
  const r = (x1 - x0) / 2;
  return `M${x0} ${bot} V${spring} A${r} ${r} 0 0 1 ${x1} ${spring} V${bot} Z`;
};
const WIN_D = [archD(667, 787, 465, 730), archD(900, 1020, 465, 730), archD(1140, 1260, 465, 730), archD(1620, 1710, 270, 780), archD(1732, 1838, 248, 780)].join(' ');
const CURL = {x: 1320, y: 720}; // the corner of the right-wall sheet that curls by itself
type PaperS = {cover: number[]; dull: number; curl?: number; rip?: {i: number; k: number}; brick?: number[]};
const ripLine = (s: Strip, k: number) => {
  const yl = lerp(s.top - 360, s.bot + 260, ease.out(k));
  return {yl, yr: yl - 320};
};
const PaperRoom: React.FC<{t: number; st: PaperS; id: string}> = ({t, st, id}) => {
  const dull = st.dull;
  const c = 270 * ease.out(st.curl ?? 0);
  const tri = `M${CURL.x} ${CURL.y - c} L${CURL.x + c} ${CURL.y} L${CURL.x} ${CURL.y} Z`;
  const rip = st.rip && st.rip.k > 0 ? {s: STRIPS[st.rip.i], ...ripLine(STRIPS[st.rip.i], st.rip.k)} : null;
  return (
    <g>
      <defs>
        <mask id={`${id}-win`} maskUnits="userSpaceOnUse" x={-400} y={-400} width={2800} height={1900}>
          <rect x={-400} y={-400} width={2800} height={1900} fill="#FFF" />
          <path d={WIN_D} fill="#000" />
        </mask>
        {STRIPS.map((s, i) => <clipPath key={i} id={`${id}-s${i}`}><path d={polyD(s.pts)} /></clipPath>)}
        {STRIPS.map((s, i) => (
          <clipPath key={`e${i}`} id={`${id}-e${i}`}><rect x={-400} y={-400} width={2800} height={Math.max(0, lerp(s.top, s.bot, st.cover[i] ?? 0) + 400)} /></clipPath>
        ))}
        <clipPath id={`${id}-nocurl`}><path clipRule="evenodd" d={`M-400 -400 H2400 V1500 H-400 Z ${tri}`} /></clipPath>
        <clipPath id={`${id}-tri`}><path d={tri} /></clipPath>
        {rip && <clipPath id={`${id}-below`}><path d={`M${rip.s.x0} ${rip.yl} L${rip.s.x1} ${rip.yr} L${rip.s.x1} 2000 L${rip.s.x0} 2000 Z`} /></clipPath>}
        {rip && <clipPath id={`${id}-above`}><path d={`M${rip.s.x0} ${rip.yl} L${rip.s.x1} ${rip.yr} L${rip.s.x1} -600 L${rip.s.x0} -600 Z`} /></clipPath>}
        <pattern id={`${id}-pp`} width={84} height={96} patternUnits="userSpaceOnUse">
          <path d="M42 18 q10 14 0 28 q-10 -14 0 -28 M30 32 q12 4 12 14 M54 32 q-12 4 -12 14 M0 66 q10 14 0 28 M84 66 q-10 14 0 28" fill="none" stroke="#D6C7A6" strokeWidth={3} />
        </pattern>
        <pattern id={`${id}-br`} width={90} height={44} patternUnits="userSpaceOnUse">
          <rect width={90} height={44} fill="#5A3E34" />
          <path d="M0 0 H90 M0 22 H90 M30 0 V22 M75 22 V44" stroke="#2E1E18" strokeWidth={5} />
        </pattern>
      </defs>
      {/* the plate: warm amber → flat dull beige as the paper goes up */}
      <g style={{filter: `saturate(${1 - 0.75 * dull}) brightness(${1 - 0.12 * dull})`}}>
        <RoomPlate t={t} id={`${id}-plate`} />
      </g>
      <rect x={-400} y={-400} width={2800} height={1900} fill="#CFC2A0" opacity={0.22 * dull} />
      {/* the glowing amber where the paper is gone again (curl / rip) */}
      {c > 1 && <g clipPath={`url(#${id}-tri)`}><RoomPlate t={t} id={`${id}-pc`} /></g>}
      {rip && <g clipPath={`url(#${id}-s${st.rip!.i})`}><g clipPath={`url(#${id}-above)`}><RoomPlate t={t} id={`${id}-pr`} /></g></g>}
      {/* bare brick where a panel was pried off */}
      {(st.brick ?? []).map((b, i) => b > 0 && (
        <g key={`b${i}`} mask={`url(#${id}-win)`} opacity={b}>
          <g clipPath={`url(#${id}-s${i})`}>
            <rect x={-400} y={-400} width={2800} height={1900} fill={`url(#${id}-br)`} />
            <path d={polyD(STRIPS[i].pts)} fill="none" stroke="#FFE7A0" strokeWidth={8} strokeDasharray="22 14" opacity={0.8} />
          </g>
        </g>
      ))}
      {/* the wallpaper sheets */}
      <g mask={`url(#${id}-win)`}>
        {STRIPS.map((s, i) => {
          const cov = st.cover[i] ?? 0;
          if (cov <= 0) return null;
          const paper = (
            <g clipPath={`url(#${id}-s${i})`}>
              <g clipPath={`url(#${id}-e${i})`}>
                <rect x={s.x0} y={s.top - 10} width={s.x1 - s.x0} height={s.bot - s.top + 20} fill="#EFE6D2" />
                <rect x={s.x0} y={s.top - 10} width={s.x1 - s.x0} height={s.bot - s.top + 20} fill={`url(#${id}-pp)`} />
                {Array.from({length: Math.ceil((s.x1 - s.x0) / 180)}, (_, k) => (
                  <line key={k} x1={s.x0 + k * 180} x2={s.x0 + k * 180} y1={s.top - 20} y2={s.bot + 20} stroke="#C9BB98" strokeWidth={3} />
                ))}
              </g>
            </g>
          );
          let el = paper;
          if (i === 3 && c > 1) el = <g clipPath={`url(#${id}-nocurl)`}>{el}</g>;
          if (rip && st.rip!.i === i) el = <g clipPath={`url(#${id}-below)`}>{el}</g>;
          return <g key={i}>{el}</g>;
        })}
      </g>
      {/* the roll at each sheet's bottom edge while it unrolls */}
      {STRIPS.map((s, i) => {
        const cov = st.cover[i] ?? 0;
        if (cov <= 0 || cov >= 1) return null;
        const y = lerp(s.top, s.bot, cov);
        const a = Math.max(s.x0, -20), b = Math.min(s.x1, 1940);
        return (
          <g key={`r${i}`}>
            <rect x={a - 6} y={y - 22} width={b - a + 12} height={44} rx={20} fill="#E6DCC4" stroke={OUT} strokeWidth={7} />
            <rect x={a + 8} y={y - 14} width={b - a - 16} height={9} rx={4} fill="#FFFFFF" opacity={0.55} />
            <ellipse cx={b + 6} cy={y} rx={11} ry={22} fill="#CFC2A2" stroke={OUT} strokeWidth={6} />
          </g>
        );
      })}
      {/* the torn edge */}
      {rip && st.rip!.k < 1 && <path d={`M${rip.s.x0} ${rip.yl} L${rip.s.x1} ${rip.yr}`} stroke="#FFFFFF" strokeWidth={8} strokeDasharray="10 7" opacity={0.85} clipPath={`url(#${id}-s${st.rip!.i})`} />}
      {/* the curled corner: the flap + amber light spilling out */}
      {c > 1 && (
        <g>
          <ellipse cx={CURL.x + c * 0.3} cy={CURL.y - c * 0.2} rx={c * 1.3} ry={c * 0.75} fill={AMBER} opacity={0.45 * (st.curl ?? 0)} style={{mixBlendMode: 'screen'}} />
          <path d={`M${CURL.x} ${CURL.y - c} L${CURL.x + c} ${CURL.y} L${CURL.x + c * 0.94} ${CURL.y - c * 0.94} Z`} fill="#D9CCB0" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
          <path d={`M${CURL.x + c * 0.12} ${CURL.y - c * 0.84} L${CURL.x + c * 0.84} ${CURL.y - c * 0.12}`} stroke="#FFFFFF" strokeWidth={6} opacity={0.5} strokeLinecap="round" />
          {[[0.2, 0.22, 28], [0.5, 0.12, 18], [0.12, 0.55, 16]].map(([a, b2, r], k) => (
            <Sparkle key={k} x={CURL.x + c * a} y={CURL.y - c * b2} r={(r + 6 * Math.sin(t * 7 + k * 2)) * clamp01((st.curl ?? 0) * 2 - k * 0.3)} o={1} color="#FFF4C8" />
          ))}
        </g>
      )}
    </g>
  );
};
const Ladder: React.FC<{x: number}> = ({x}) => (
  <g>
    {[-58, 58].map((dx) => <path key={dx} d={`M${x + dx * 1.25} 1030 L${x + dx * 0.8} 640`} stroke={OUT} strokeWidth={22} strokeLinecap="round" />)}
    {[-58, 58].map((dx) => <path key={`i${dx}`} d={`M${x + dx * 1.25} 1030 L${x + dx * 0.8} 640`} stroke="#9A6A3A" strokeWidth={12} strokeLinecap="round" />)}
    {[700, 790, 880, 970].map((y) => {
      const k = (1030 - y) / 390, w = lerp(72, 46, k);
      return <line key={y} x1={x - w} x2={x + w} y1={y} y2={y} stroke="#7A4A22" strokeWidth={12} strokeLinecap="round" />;
    })}
  </g>
);
const SHEET_T = [T.paste, T.p2, T.p3, T.p4];
const coverAt = (t: number) => SHEET_T.map((a) => moveTo(t, a - 0.12, 0, 1, 0.55));
// S7 · 221.88 · ★ "لصقوا ورق جدران عادي فوق الكهرمان. يعني غطوا أعجوبة الدنيا الثامنة… بورق جدران."
export const S7: React.FC<{t: number}> = ({t}) => {
  const cover = coverAt(t);
  const dull = ease.inOut(clamp01((t - T.paste) / (T.dull + 0.4 - T.paste)));
  const curl = clamp01((t - T.payoff - 0.15) / 0.6);
  const base = keyAt(t, [{at: T.paste, x: 1020, y: 540, z: 1.08}, {at: T.cover, x: 920, y: 540, z: 1.1}, {at: T.wonder, x: 950, y: 540, z: 1.08}], ['x', 'y', 'z']);
  const snap = moveTo(t, T.payoff, 0, 1, 0.25, ease.out);
  const cx = lerp(base.x, 1070, snap), cy = lerp(base.y, 580, snap), z = base.z + 0.1 * snap;
  const brushUp = Math.sin(t * 7) > -0.2;
  SHEET_T.forEach((a, i) => cueSfx('swish', `c04-roll${i}`, t >= a - 0.12 && t < a + 0.2, [300, 780, 1140, 1650][i], {at: a - 0.12, hit: 0.25, gain: 0.5}));
  return (
    <g>
      <g transform={`translate(960 540) scale(${z}) translate(${-cx} ${-cy})`}>
        <PaperRoom t={t} st={{cover, dull, curl}} id="c04s7r" />
        <PlateFx t={t} kind="dust" density={1} seed={21} />
        <Ladder x={780} />
        <PalaceStaff t={t} id="c04-s7a" x={780} y={880} s={0.82} tool="brush" pose={t < T.dull && brushUp ? 'up' : 'idle'} />
        <PalaceStaff t={t} id="c04-s7b" x={1180} y={1040} s={0.86} tool="roll" flip />
      </g>
      <WordPop t={t} id="c04s7w1" y={105} size={72} right={1330} out={T.payoff - 0.1}
        words={[{w: 'أعجوبة', at: T.wonder}, {w: 'الدنيا', at: T.wonder + 0.3}, {w: 'الثامنة', at: T.wonder + 0.62, tone: 'gold'}]} />
      <WordPop t={t} id="c04s7w2" y={115} size={140} right={1420}
        words={[{w: 'بورق', at: T.payoff}, {w: 'جدران', at: T.jidran, tone: 'gold'}]} />
    </g>
  );
};
// S8 · 227.96 · "وطبعًا الحيلة ما مشت. النازيين وصلوا،"
export const S8: React.FC<{t: number}> = ({t}) => {
  const rip = clamp01((t - T.rip - 0.05) / 0.45);
  return (
    <g>
      <g transform={`translate(960 540) scale(1.1) translate(-1010 -560)`}>
        <PaperRoom t={t} st={{cover: [1, 1, 1, 1], dull: 1, curl: 1, rip: {i: 3, k: rip}}} id="c04s8r" />
        {rip > 0 && <RevealRing t={t} at={T.rip + 0.2} x={1600} y={420} r={280} color={AMBER} boom={false} />}
        {[{x: 1520, d: 0}, {x: 1760, d: 0.15}].map((s, i) => {
          const a = T.nazis + s.d;
          if (t < a) return null;
          const [x] = move(t, a, [2160 + i * 80, 0], [s.x, 0], 0.9);
          const walking = t < a + 0.9;
          return <German key={i} t={t} id={`c04-s8g${i}`} x={x} y={1050} s={0.9} flip pose={walking ? 'walk' : i === 0 && t >= T.rip - 0.2 ? 'up' : 'idle'} />;
        })}
      </g>
      <Stamp t={t} at={T.fail} text="ما مشت" x={900} y={330} size={110} rot={-8} />
    </g>
  );
};
// S9 · 230.50 · "وفي 36 ساعة بس فكوا الغرفة كاملة،"
const Stopwatch: React.FC<{t: number; x: number; y: number; r: number}> = ({t, x, y, r}) => {
  const run = clamp01((t - T.h36) / (T.bare - T.h36));
  const turns = 9 * ease.inOut(run);
  const big = turns * 360, small = turns * 30;
  const q = popAt(t, T.s9 + 0.05);
  const stopped = t > T.bare;
  return (
    <g transform={`translate(${x} ${y}) scale(${q.s})`} opacity={q.o}>
      <circle r={r * 1.35} fill="#0B0626" opacity={0.35} />
      <rect x={-26} y={-r - 52} width={52} height={40} rx={8} fill="#F5C64A" stroke={OUT} strokeWidth={7} />
      <rect x={-46} y={-r - 70} width={92} height={24} rx={10} fill="#F5C64A" stroke={OUT} strokeWidth={7} />
      <circle r={r} fill="#F5C64A" stroke={OUT} strokeWidth={10} />
      <circle r={r * 0.84} fill="#1A1238" stroke={OUT} strokeWidth={6} />
      {Array.from({length: 12}, (_, i) => (
        <line key={i} x1={0} y1={-r * 0.78} x2={0} y2={-r * (i % 3 === 0 ? 0.6 : 0.68)} stroke={i % 3 === 0 ? GOLD : '#C9C2E8'} strokeWidth={i % 3 === 0 ? 9 : 5} strokeLinecap="round" transform={`rotate(${i * 30})`} />
      ))}
      <line x1={0} y1={0} x2={0} y2={-r * 0.45} stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" transform={`rotate(${small})`} />
      <line x1={0} y1={18} x2={0} y2={-r * 0.7} stroke={stopped ? GOLD : RED} strokeWidth={7} strokeLinecap="round" transform={`rotate(${big})`} />
      <circle r={13} fill={GOLD} stroke={OUT} strokeWidth={5} />
    </g>
  );
};
const PRY = [0, 1, 2, 3].map((i) => T.pry + i * 0.27);
const SRC = [[260, 430], [790, 380], [1130, 380], [1480, 470]];
const CRATE9 = [{x: 330, y: 900}, {x: 1600, y: 900}];
export const S9: React.FC<{t: number}> = ({t}) => {
  PRY.forEach((a, i) => cueSfx('whoosh', `c04-pryw${i}`, t >= a + 0.12 && t < a + 0.4, SRC[i][0], {at: a + 0.12, hit: 0.2, gain: 0.45}));
  const brick = PRY.map((a) => ease.out(clamp01((t - a - 0.05) / 0.25)));
  const cq = popAt(t, T.s9 + 0.15);
  return (
    <g>
      <g transform={`translate(960 540) scale(1.08) translate(-960 -560)`}>
        <PaperRoom t={t} st={{cover: [0, 0, 0, 0], dull: 0.35 * clamp01((t - T.pry) / 1), brick}} id="c04s9r" />
        {/* crates on the floor */}
        {CRATE9.map((c, i) => (
          <g key={i} transform={`translate(${c.x} ${c.y}) scale(${cq.s})`} opacity={cq.o}>
            <ellipse cx={0} cy={80} rx={100} ry={16} fill="#000" opacity={0.35} />
            <Art src={EL('wooden-crate')} x={0} y={0} h={170} ar={AR.crate} />
          </g>
        ))}
        {/* each amber panel lifts off the wall and drops into a crate */}
        {SRC.map(([sx, sy], i) => {
          const a = PRY[i];
          const crate = CRATE9[i < 2 ? 0 : 1];
          const hop = t < a ? 0 : -36 * ease.out(clamp01((t - a) / 0.12));
          const [px, py] = move(t, a + 0.12, [sx, sy], [crate.x, crate.y - 40], 0.55);
          const sc = moveTo(t, a + 0.12, 1, 0.4, 0.55);
          const o = 1 - clamp01((t - a - 0.62) / 0.12);
          if (o <= 0) return null;
          return (
            <g key={i} opacity={o} transform={`translate(${px} ${py + hop}) scale(${sc})`}>
              <ellipse rx={170} ry={210} fill={AMBER} opacity={0.3} />
              <Art src={EL('amber-panel')} x={0} y={0} h={300} ar={AR.amber} />
            </g>
          );
        })}
      </g>
      {[{x: 700, i: 0}, {x: 1240, i: 1}].map((s) => (
        <German key={s.i} t={t} id={`c04-s9g${s.i}`} x={s.x} y={1050} s={0.78} flip={s.i === 1}
          pose={t > T.pry - 0.3 && t < T.bare + 0.2 ? (Math.sin(t * 9 + s.i * 2) > 0 ? 'up' : 'hold') : 'idle'} />
      ))}
      <Stopwatch t={t} x={1640} y={300} r={140} />
      <NPill text="36 ساعة بس" x={1640} y={520} size={60} kind="gold" id="c04s9p" p={(t - T.hours) / 0.3} />
    </g>
  );
};

// S10 · 234.44 · "وحطوها في 27 صندوق، وشحنوها"
export const S10: React.FC<{t: number}> = ({t}) => {
  const [sx] = move(t, T.ship, [0, 0], [1700, 0], 0.75, ease.in);
  return (
    <g>
      <NightSky t={t} id="c04s10sky" />
      <GridFloor id="c04s10f" t={t} wide />
      <g transform={`translate(${sx} 0)`}>
        <MassGrid t={t} at={T.crates} x={960} y={580} w={1300} h={420} cols={9} rows={3} dur={0.42}
          node={() => <Art src={EL('wooden-crate')} x={0} y={0} h={120} ar={AR.crate} />} />
        <NPill text="27 صندوق" x={960} y={280} size={64} kind="gold" id="c04s10p" p={(t - T.c27) / 0.3} />
      </g>
    </g>
  );
};

// S11 · 236.70 · "لمدينة ألمانية اسمها كونكسبيرغ"
export const S11: React.FC<{t: number}> = ({t}) => {
  const c: [number, number] = [(STP[0] + KBG[0]) / 2, Math.min(STP[1], KBG[1]) - 180];
  const u = ease.inOut(clamp01((t - T.route) / 1.5));
  const bx = (1 - u) * (1 - u) * STP[0] + 2 * (1 - u) * u * c[0] + u * u * KBG[0];
  const by = (1 - u) * (1 - u) * STP[1] + 2 * (1 - u) * u * c[1] + u * u * KBG[1];
  const cq = popAt(t, T.route);
  const co = 1 - clamp01((t - T.kbg - 0.1) / 0.25);
  const z = moveTo(t, T.route, 1.1, 1.18, 2.2);
  cueSfx('whoosh', 'c04-route', t >= T.route && t < T.route + 0.3, 960, {at: T.route, hit: 0.7, gain: 0.7});
  return (
    <g>
      <NightSky t={t} id="c04s11sky" />
      <g transform={zoomT((STP[0] + KBG[0]) / 2, (STP[1] + KBG[1]) / 2, z)}>
        <MapBase t={t} id="c04s11m" />
        <Pin t={t} at={T.map - 5} x={STP[0]} y={STP[1]} id="s11stp" />
        <Route d={`M${STP[0]} ${STP[1]} Q${c[0]} ${c[1]} ${KBG[0]} ${KBG[1]}`} p={u} id="c04s11r" color={RED} />
        <Pin t={t} at={T.kbg} x={KBG[0]} y={KBG[1]} id="s11kbg" />
        {cq.o > 0 && co > 0 && (
          <g transform={`translate(${bx} ${by - 50}) scale(${cq.s})`} opacity={cq.o * co}>
            <circle r={52} fill={GOLD} opacity={0.2} />
            <Art src={EL('wooden-crate')} x={0} y={0} h={72} ar={AR.crate} />
          </g>
        )}
        <NPill text="مدينة ألمانية" x={KBG[0]} y={KBG[1] + 80} size={48} kind="white" id="c04s11p1" p={(t - T.german) / 0.3} />
        <NPill text="كونيغسبرغ" x={KBG[0]} y={KBG[1] - 150} size={52} kind="gold" id="c04s11p2" p={(t - T.kbg - 0.25) / 0.3} />
      </g>
    </g>
  );
};

// ── Königsberg castle hall (S12 · S14) ─────────────────────────────────────────────────────────────────────────────────
const CX = [800, 1090, 1380, 1670]; // panel centres on the castle wall
const CY = 450, CH = 400, CW = CH * AR.amber;
const CastleHall: React.FC<{t: number; dark?: number}> = ({t, dark = 0}) => (
  <g>
    <defs>
      <linearGradient id="c04ch-w" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3A3A52" />
        <stop offset="1" stopColor="#24243A" />
      </linearGradient>
      <linearGradient id="c04ch-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0B0A2A" />
        <stop offset="1" stopColor="#2A2060" />
      </linearGradient>
      <radialGradient id="c04ch-t">
        <stop offset="0" stopColor="#FFB347" stopOpacity={0.55} />
        <stop offset="1" stopColor="#FFB347" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={-1000} y={-400} width={4000} height={1880} fill="url(#c04ch-w)" />
    {/* stone blocks */}
    {Array.from({length: 18}, (_, r) => (
      <g key={r}>
        <line x1={-200} x2={2120} y1={r * 46} y2={r * 46} stroke="#191928" strokeWidth={5} opacity={0.8} />
        {Array.from({length: 22}, (_, c) => {
          const x = -200 + (c + (r % 2) * 0.5) * 110;
          return <line key={c} x1={x} x2={x} y1={r * 46} y2={r * 46 + 46} stroke="#191928" strokeWidth={5} opacity={0.8} />;
        })}
      </g>
    ))}
    {/* the tall arched window with the night sky */}
    <path d="M200 700 V260 A130 130 0 0 1 460 260 V700 Z" fill="url(#c04ch-sky)" stroke={OUT} strokeWidth={10} />
    {[[260, 180], [380, 230], [300, 330], [420, 420]].map(([x, y], i) => <Sparkle key={i} x={x} y={y} r={7 + 3 * Math.sin(t * 3 + i)} o={0.8} color="#FFFFFF" />)}
    <path d="M330 130 V700 M200 420 H460" stroke={OUT} strokeWidth={10} />
    <path d="M188 700 H472" stroke="#4A4A66" strokeWidth={20} />
    {/* two plain dark-red banners */}
    {[560, 1840].map((x, i) => (
      <path key={x} d={`M${x - 50} 160 H${x + 50} V${500 + 6 * Math.sin(t * 1.4 + i)} L${x} ${470 + 6 * Math.sin(t * 1.4 + i)} L${x - 50} ${500 + 6 * Math.sin(t * 1.4 + i)} Z`} fill="#6E1A26" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    ))}
    {/* torches (flicker) */}
    {[560, 1840].map((x, i) => {
      const fl = 0.85 + 0.15 * noise1(t * 6, i + 3);
      return (
        <g key={`t${x}`} transform={`translate(${x} 600)`}>
          <circle r={230 * fl} fill="url(#c04ch-t)" opacity={1 - dark * 0.8} />
          <path d="M-14 0 L14 0 L8 70 H-8 Z" fill="#5A3A22" stroke={OUT} strokeWidth={6} />
          {dark < 0.9 && <path d={`M0 ${-70 * fl} Q26 -24 12 0 H-12 Q-26 -24 0 ${-70 * fl} Z`} fill="#FFB347" stroke={OUT} strokeWidth={5} />}
          {dark < 0.9 && <path d={`M0 ${-40 * fl} Q12 -14 5 0 H-5 Q-12 -14 0 ${-40 * fl} Z`} fill="#FFF0B0" />}
        </g>
      );
    })}
    {/* stone floor */}
    <rect x={-200} y={760} width={2320} height={600} fill="#1C1C2C" />
    <line x1={-200} x2={2120} y1={760} y2={760} stroke="#4A4A66" strokeWidth={8} />
  </g>
);
// S12 · 238.90 · "وهناك ركبوها من جديد، وعرضوها في قلعة المدينة كأنها غنيمة."
export const S12: React.FC<{t: number}> = ({t}) => {
  const rope = moveTo(t, T.show, 260, 0, 0.5, ease.out);
  const pl = popAt(t, T.loot - 0.1);
  const swing = t > T.loot ? 7 * Math.exp(-(t - T.loot) * 2.2) * Math.sin((t - T.loot) * 7) : 0;
  return (
    <g>
      <CastleHall t={t} />
      {CX.map((x, i) => {
        const a = T.rebuild + i * 0.22;
        if (t < a) return null;
        const [px, py] = move(t, a, [-300, CY - 80], [x, CY], 0.45, ease.out);
        cueSfx('thump', `c04-lock${i}`, t >= a + 0.42 && t < a + 0.7, x, {at: a + 0.42, hit: 0.02, gain: 0.7});
        const landed = clamp01((t - a - 0.42) / 0.4);
        return (
          <g key={i}>
            <ellipse cx={x} cy={CY} rx={CW * 0.95} ry={CH * 0.7} fill={AMBER} opacity={0.35 * landed} />
            <Art src={EL('amber-panel')} x={px} y={py} h={CH} ar={AR.amber} />
          </g>
        );
      })}
      {/* the trophy plaque */}
      {pl.o > 0 && (
        <g transform={`translate(1235 700) rotate(${swing}) scale(${pl.s})`} opacity={pl.o}>
          <line x1={-90} y1={-40} x2={-130} y2={-8} stroke={OUT} strokeWidth={5} />
          <line x1={90} y1={-40} x2={130} y2={-8} stroke={OUT} strokeWidth={5} />
          <rect x={-150} y={-8} width={300} height={56} rx={10} fill="#E0A83A" stroke={OUT} strokeWidth={7} />
          <rect x={-136} y={4} width={272} height={32} rx={6} fill="none" stroke="#FFE7A0" strokeWidth={4} />
        </g>
      )}
      {/* the velvet rope on brass posts */}
      <g transform={`translate(0 ${rope})`}>
        {[650, 1235, 1820].map((x) => (
          <g key={x}>
            <rect x={x - 10} y={860} width={20} height={150} rx={6} fill="#C9962E" stroke={OUT} strokeWidth={6} />
            <circle cx={x} cy={856} r={18} fill="#F5C64A" stroke={OUT} strokeWidth={6} />
          </g>
        ))}
        <path d="M650 872 Q942 950 1235 872 Q1528 950 1820 872" fill="none" stroke={OUT} strokeWidth={20} />
        <path d="M650 872 Q942 950 1235 872 Q1528 950 1820 872" fill="none" stroke="#B21E36" strokeWidth={11} />
      </g>
      {/* soldiers stroll in and admire the loot */}
      {[0, 1, 2].map((i) => {
        const a = T.show + i * 0.2;
        if (t < a) return null;
        const [x] = move(t, a, [-140 - i * 90, 0], [210 + i * 160, 0], 1.1);
        const walking = t < a + 1.1;
        return <German key={i} t={t} id={`c04-s12g${i}`} x={x} y={1050} s={0.8} pose={walking ? 'walk' : i === 2 && t > T.loot ? 'point' : 'idle'} />;
      })}
      <NPill text="قلعة المدينة" x={1235} y={110} size={52} kind="white" id="c04s12p1" p={(t - T.hall) / 0.3} />
      <NPill text="كأنها غنيمة" x={1235} y={800} size={56} kind="red" id="c04s12p2" p={(t - T.loot) / 0.3} />
    </g>
  );
};

// ── the burning castle plate (S13 · S18) ───────────────────────────────────────────────────────────────────────────────
const BurnPlate: React.FC<{t: number; id: string; surge: number; dark?: number}> = ({t, id, surge, dark = 0}) => (
  <g>
    <PlateWorld t={t} src={BG('konigsberg-burning')} id={id} look="natural" from={{x: 0.5, y: 0.5, s: 1}} to={{x: 0.5, y: 0.5, s: 1}} />
    {dark > 0 && <rect x={-1000} y={-400} width={4000} height={1880} fill="#06030F" opacity={dark} />}
    <defs><filter id={`${id}-fb`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={34} /></filter></defs>
    {surge > 0 && (
      <g style={{mixBlendMode: 'screen'}} opacity={surge}>
        {[[860, 360], [1080, 330], [1270, 250], [1500, 410]].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y + 10 * Math.sin(t * 5 + i)} rx={150 + 30 * Math.sin(t * 7 + i)} ry={120} fill="#FF7A2A" opacity={0.55} filter={`url(#${id}-fb)`} />
        ))}
      </g>
    )}
  </g>
);
const Blast: React.FC<{t: number; at: number; x: number; y: number}> = ({t, at, x, y}) => {
  const e = t - at;
  if (e < 0 || e > 0.9) return null;
  const k = ease.out(clamp01(e / 0.35)), o = 1 - clamp01((e - 0.25) / 0.6);
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={40 + 150 * k} fill="#FFB347" opacity={0.45} />
      <circle cx={x} cy={y} r={20 + 80 * k} fill="#FFF0B0" opacity={0.8} />
      <circle cx={x} cy={y} r={60 + 200 * k} fill="none" stroke="#FFE7A0" strokeWidth={8 * (1 - k)} />
    </g>
  );
};
// S13 · 243.28 · "بس سنة 1945 المدينة تنقصف، والقلعة تحترق، والجيش الأحمر يدخل."
export const S13: React.FC<{t: number}> = ({t}) => {
  const z = moveTo(t, T.y1945, 1.0, 1.1, 6.4);
  const surge = ease.out(clamp01((t - T.burn + 0.1) / 0.6)) * (0.8 + 0.2 * Math.sin(t * 4));
  return (
    <g>
      <g transform={zoomT(1200, 420, z)}>
        <BurnPlate t={t} id="c04s13p" surge={0.25 + 0.75 * surge} />
        <PlateFx t={t} kind="smoke" density={1} seed={11} />
        <PlateFx t={t} kind="embers" density={t > T.burn ? 2.2 : 1} seed={12} />
        {[[260, 560], [560, 520], [900, 600]].map(([x, y], i) => <Blast key={i} t={t} at={T.bomb + i * 0.3} x={x} y={y} />)}
        {Array.from({length: 6}, (_, i) => {
          const a = T.redArmy + i * 0.1;
          if (t < a - 0.01) return null;
          const [x, y] = move(t, a, [2000 + i * 70, 1300], [1240 + i * 120, 1060 + (i % 2) * 22], 1.0, ease.out);
          const [x2] = move(t, a + 1.0, [x, 0], [x - 60, 0], 1.0);
          return <RedArmy key={i} t={t} id={`c04-s13r${i}`} x={t > a + 1 ? x2 : x} y={y} s={0.78} flip pose="walk" />;
        })}
      </g>
      {[0, 1, 2].map((i) => <Flash key={i} t={t} at={T.bomb + i * 0.3} strength={0.35} color="#FFE2B0" />)}
      <YearBadge t={t} at={T.badge45} year={1945} from={1941} x={380} y={250} label="سنة" id="c04s13y" />
      <NPill text="الجيش الأحمر" x={1500} y={600} size={52} kind="cyan" id="c04s13p" p={(t - T.redArmy - 0.4) / 0.3} />
    </g>
  );
};

// S14 · 249.73 · "ومن يومها… الغرفة اختفت. ولا لوح، ولا صندوق، ولا أثر."
const BootPrint: React.FC = () => (
  <g fill="#C9C2E8" opacity={0.7}>
    <path d="M-30 -70 Q-38 -10 -18 30 Q0 46 14 30 Q30 -10 22 -70 Q0 -96 -30 -70 Z" />
    <path d="M-16 50 Q-20 80 0 88 Q20 80 16 50 Z" />
  </g>
);
const GHOSTS = [
  {at: T.noPanel, x: 1440, label: 'ولا لوح', node: <Art src={EL('amber-panel')} x={0} y={0} h={200} ar={AR.amber} o={0.45} />},
  {at: T.noCrate, x: 960, label: 'ولا صندوق', node: <Art src={EL('wooden-crate')} x={0} y={0} h={150} ar={AR.crate} o={0.45} />},
  {at: T.noTrace, x: 480, label: 'ولا أثر', node: <BootPrint />},
];
export const S14: React.FC<{t: number}> = ({t}) => {
  const gy = 640;
  GHOSTS.forEach((g, i) => cueSfx('thump', `c04-x${i}`, t >= g.at + 0.05 && t < g.at + 0.35, g.x, {at: g.at + 0.05, hit: 0.1, gain: 0.8}));
  return (
    <g>
      <SearchBeam t={t} id="c04s14beam" at={T.since + 0.03} dark={0.95} src={{x: 2080, y: -220}}
        path={[{at: T.since + 0.03, x: 1500, y: 450, r: 230}, {at: T.gone - 0.1, x: 900, y: 450, r: 230}, {at: T.noPanel - 0.35, x: 1440, y: gy, r: 200},
          {at: T.noCrate - 0.3, x: 960, y: gy, r: 200}, {at: T.noTrace - 0.3, x: 480, y: gy, r: 200}]}
        find={GHOSTS.map((g) => ({at: g.at, x: g.x, y: gy, r: 190, color: '#E0DAFF'}))}>
        <CastleHall t={t} dark={1} />
        {CX.map((x) => <rect key={x} x={x - CW / 2} y={CY - CH / 2} width={CW} height={CH} rx={14} fill="none" stroke="#C9C2E8" strokeWidth={6} strokeDasharray="20 14" opacity={0.7} />)}
        {GHOSTS.map((g, i) => {
          const q = popAt(t, g.at - 0.1);
          return (
            <g key={i} transform={`translate(${g.x} ${gy}) scale(${q.s})`} opacity={q.o}>
              <circle r={140} fill="#1E1840" stroke="#7B6BD6" strokeWidth={7} />
              <g transform="scale(0.9)">{g.node}</g>
            </g>
          );
        })}
        <PlateFx t={t} kind="smoke" density={0.8} seed={14} />
      </SearchBeam>
      {GHOSTS.map((g, i) => (
        <g key={i}>
          {t >= g.at + 0.05 && (
            <g transform={`translate(${g.x + 100} ${gy - 100}) scale(${popRef(clamp01((t - g.at - 0.05) / 0.25)).s})`}>
              <Mark kind="cross" x={0} y={0} r={36} />
            </g>
          )}
          <NPill text={g.label} x={g.x} y={gy + 195} size={52} kind="white" id={`c04s14l${i}`} p={(t - g.at) / 0.3} />
        </g>
      ))}
      <WordPop t={t} id="c04s14w" y={150} size={120} right={1480} words={[{w: 'الغرفة', at: T.gone0}, {w: 'اختفت', at: T.gone, tone: 'red'}]} />
    </g>
  );
};

// S15 · 254.16 · "قيمتها حسب التقديرات من 142 مليون لين أكثر من 500 مليون دولار."
export const S15: React.FC<{t: number}> = ({t}) => {
  const gq = popAt(t, T.est - 0.1);
  return (
    <g>
      <NightSky t={t} id="c04s15sky" />
      <Rays t={t} id="c04s15r" x={800} y={480} tone="orange" n={18} spin={3} />
      <RevealRing t={t} at={T.worth + 0.1} x={800} y={480} r={300} color={AMBER} />
      <HeroObject t={t} at={T.worth + 0.08} src={EL('amber-panel')} ar={AR.amber} x={800} y={480} h={430} glow={AMBER} id="c04s15h" />
      {gq.o > 0 && (
        <g transform={`translate(1620 500) scale(${gq.s * 1.26}) translate(-1620 -500)`} opacity={gq.o}>
          <NGauge t={t} x={1620} y={500} h={470} side="left" title="التقديرات" id="c04s15g"
            ticks={[{at: T.w142, level: 0.28, label: '142 مليون $', kind: 'white'}, {at: T.w500, level: 0.92, label: 'أكثر من 500 مليون $', kind: 'gold'}]} />
        </g>
      )}
      <WordPop t={t} id="c04s15w" y={955} size={60} right={1840} words={[
        {w: 'من', at: 255.82}, {w: '142', at: T.w142}, {w: 'مليون', at: 257.16}, {w: 'لين', at: 257.68}, {w: 'أكثر', at: 258.28},
        {w: 'من', at: 258.68}, {w: '500', at: T.w500, tone: 'gold'}, {w: 'مليون', at: 259.16}, {w: 'دولار', at: 259.94}]} />
    </g>
  );
};

// ── S16 · 260.30 · BOARD ROUND: "والنظريات وصلت إنها في منجم، أو تحت بحيرة، أو في ملجأ سري ما أحد لقاه." ───────────────
const BOARD = (board.entries as unknown as Contender[]).filter((e) => (e.mystery ?? e.at) < T.end + 1);
const IconMine: React.FC = () => (
  <g>
    <path d="M-62 40 V-6 A62 62 0 0 1 62 -6 V40 Z" fill="#0A0814" stroke="#9A6A3A" strokeWidth={12} />
    <path d="M-40 -40 L40 30 M40 -40 L-40 30" stroke={OUT} strokeWidth={14} strokeLinecap="round" />
    <path d="M-40 -40 L40 30" stroke="#B08A5A" strokeWidth={7} strokeLinecap="round" />
    <path d="M-58 -30 Q-44 -56 -18 -52" fill="none" stroke="#C9C2E8" strokeWidth={9} strokeLinecap="round" />
  </g>
);
const IconLake: React.FC<{t: number}> = ({t}) => (
  <g>
    {[-30, 0, 30].map((y, i) => (
      <path key={y} d={`M-70 ${y} q17.5 ${-14 + 4 * Math.sin(t * 3 + i)} 35 0 t35 0 t35 0 t35 0`} fill="none" stroke={i === 1 ? '#57D9FA' : '#3B82F6'} strokeWidth={10} strokeLinecap="round" />
    ))}
  </g>
);
const IconBunker: React.FC = () => (
  <g>
    <circle r={58} fill="#8A8DA6" stroke={OUT} strokeWidth={8} />
    <circle r={40} fill="#5A5E78" stroke={OUT} strokeWidth={5} />
    {[0, 60, 120].map((a) => <line key={a} x1={-34} x2={34} y1={0} y2={0} stroke="#C9C2E8" strokeWidth={7} transform={`rotate(${a})`} strokeLinecap="round" />)}
    <circle r={10} fill="#C9C2E8" stroke={OUT} strokeWidth={4} />
  </g>
);
const TheoryTile: React.FC<{t: number; at: number; x: number; y: number; label: string; id: string; out: number; children?: React.ReactNode}> = ({t, at, x, y, label, id, out, children}) => {
  if (t < at) return null;
  const q = popAt(t, at);
  const fo = 1 - clamp01((t - out) / 0.25);
  if (fo <= 0) return null;
  cueSfx('thump', `c04-tile-${id}`, t >= at && t < at + 0.3, x, {at, hit: 0.125});
  return (
    <g opacity={q.o * fo}>
      <g transform={`translate(${x} ${y + 4 * Math.sin(t * 2 + phaseOf(id))}) scale(${q.s})`}>
        <rect x={-115} y={-75} width={230} height={150} rx={22} fill="#1A1238" stroke={OUT} strokeWidth={8} />
        <rect x={-115} y={-75} width={230} height={150} rx={22} fill="none" stroke="#7B6BD6" strokeWidth={4} opacity={0.8} />
        {children}
        <GlowText text="؟" x={86} y={-48} size={56} tone="gold" id={`${id}-q`} />
      </g>
      <NPill text={label} x={x} y={y + 120} size={52} kind="white" id={`${id}-p`} p={(t - at - 0.1) / 0.3} />
    </g>
  );
};
export const S16: React.FC<{t: number}> = ({t}) => (
  <>
    <NightSky t={t} id="c04s16sky" />
    <g transform={boardCamT(t, {entries: BOARD})}>
      <GridFloor id="c04s16f" t={t} wide />
      <PodiumGame t={t} id="board" entries={BOARD} />
    </g>
    <TheoryTile t={t} at={T.mine} x={1720} y={180} label="منجم" id="c04s16a" out={T.found - 0.15}><IconMine /></TheoryTile>
    <TheoryTile t={t} at={T.lake} x={1720} y={430} label="تحت بحيرة" id="c04s16b" out={T.found - 0.1}><IconLake t={t} /></TheoryTile>
    <TheoryTile t={t} at={T.bunker} x={1720} y={680} label="ملجأ سري" id="c04s16c" out={T.found - 0.05}><IconBunker /></TheoryTile>
    <LostTag t={t} id="c04-ambertag" x={1250} y={330} s={0.5} at={T.found} title="الغرفة الكهرمانية" titleSize={60} year="1941"
      art={{src: EL('amber-panel'), ar: AR.amber, h: 170}} stamps={[{text: 'ضايعة', tone: 'red', at: T.found + 0.05}]}
      fly={{at: T.found + 0.28, x: 900, y: 690, s: 0.32, dur: 0.45}} string={110} />
  </>
);

// S17 · 265.74 · "بس في تحقيق صحفي بريطاني سنة 2004 طلع باستنتاج يقلب القصة كلها"
const PaperFace: React.FC<{w: number; h: number; back?: boolean}> = ({w, h, back}) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="#F3EBD8" stroke={OUT} strokeWidth={8} />
    <rect x={-w / 2 + 30} y={-h / 2 + 28} width={w - 60} height={50} rx={6} fill="#2A2238" />
    <line x1={-w / 2 + 30} x2={w / 2 - 30} y1={-h / 2 + 96} y2={-h / 2 + 96} stroke="#2A2238" strokeWidth={4} />
    {back ? (
      <g>
        <text x={0} y={-h / 2 + 190} fontSize={88} fontWeight={900} textAnchor="middle" fill={RED} fontFamily={nightFont()}>مين دمّر</text>
        <text x={0} y={-h / 2 + 300} fontSize={88} fontWeight={900} textAnchor="middle" fill={RED} fontFamily={nightFont()}>الغرفة؟</text>
        <rect x={-w / 2 + 40} y={-h / 2 + 350} width={w - 80} height={190} rx={8} fill="#2A1A2E" stroke={OUT} strokeWidth={5} />
        <path d={`M${-w / 2 + 60} ${-h / 2 + 540} L-120 ${-h / 2 + 440} L-60 ${-h / 2 + 470} L0 ${-h / 2 + 400} L70 ${-h / 2 + 460} L130 ${-h / 2 + 430} L${w / 2 - 60} ${-h / 2 + 540} Z`} fill="#4A2A30" />
        <ellipse cx={0} cy={-h / 2 + 420} rx={120} ry={60} fill="#FF7A2A" opacity={0.6} />
      </g>
    ) : (
      <g>
        <text x={0} y={-h / 2 + 190} fontSize={80} fontWeight={900} textAnchor="middle" fill={INK} fontFamily={nightFont()}>تحقيق صحفي</text>
        <rect x={-w / 2 + 40} y={-h / 2 + 240} width={210} height={290} rx={8} fill="#3A2A1A" stroke={OUT} strokeWidth={5} />
        <foreignObject x={-w / 2 + 75} y={-h / 2 + 265} width={140} height={240}>
          <Img src={staticFile(EL('amber-panel'))} style={{width: 140, height: 197, marginTop: 20}} />
        </foreignObject>
      </g>
    )}
    {Array.from({length: back ? 3 : 6}, (_, i) => (
      <rect key={i} x={back ? -w / 2 + 40 : -w / 2 + 280} y={(back ? -h / 2 + 570 : -h / 2 + 250) + i * 46} width={back ? w - 80 : w - 320} height={16} rx={8} fill="#BDB3A0" />
    ))}
  </g>
);
export const S17: React.FC<{t: number}> = ({t}) => {
  const pq = popAt(t, T.slap);
  const rot = moveTo(t, T.slap, -10, -3, 0.35, ease.out);
  const fl = clamp01((t - T.flip) / 0.5);
  const ang = 180 * ease.inOut(fl);
  const sx = Math.cos((ang * Math.PI) / 180);
  const lamp = 0.85 + 0.15 * noise1(t * 2, 5);
  return (
    <g>
      <defs>
        <linearGradient id="c04nr-w" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#140E30" />
          <stop offset="1" stopColor="#2A1F52" />
        </linearGradient>
        <radialGradient id="c04nr-l" cx="0.5" cy="0" r="1">
          <stop offset="0" stopColor="#FFE2A0" stopOpacity={0.45} />
          <stop offset="1" stopColor="#FFE2A0" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-100} y={-100} width={2120} height={1280} fill="url(#c04nr-w)" />
      {/* window blinds */}
      <g opacity={0.5}>
        <rect x={120} y={120} width={520} height={420} rx={8} fill="#1E1A48" stroke="#0A0820" strokeWidth={8} />
        {Array.from({length: 9}, (_, i) => <rect key={i} x={130} y={140 + i * 44} width={500} height={22} fill="#3A3470" />)}
      </g>
      <PaperStorm t={t} n={12} seed={4} />
      {/* the journalist behind his desk, the lamp */}
      <path d="M760 520 L560 860 L980 860 Z" fill="url(#c04nr-l)" opacity={lamp} />
      <StoryPerson t={t} id="c04-journo" role="journalist" glasses prop="document" x={520} y={1060} s={1.15} pose={t >= T.uk ? 'point' : 'idle'} />
      <rect x={160} y={860} width={760} height={260} rx={10} fill="#4A2E22" stroke={OUT} strokeWidth={8} />
      <rect x={160} y={860} width={760} height={22} fill="#6A4430" stroke={OUT} strokeWidth={6} />
      <g transform="translate(780 860)">
        <path d="M-40 0 H40 L24 -18 H-24 Z" fill="#2E2A40" stroke={OUT} strokeWidth={6} />
        <path d="M0 -18 L-30 -110" stroke={OUT} strokeWidth={10} strokeLinecap="round" />
        <path d="M-80 -120 L10 -160 L28 -110 Z" fill="#3A8A5A" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      </g>
      <NPill text="بريطانيا" x={520} y={520} size={52} kind="white" id="c04s17p" p={(t - T.uk) / 0.3} />
      {/* the front page slaps in, then flips over */}
      {pq.o > 0 && (
        <g transform={`translate(1270 560) rotate(${rot}) scale(${pq.s * Math.max(0.02, Math.abs(sx))} ${pq.s})`} opacity={pq.o}>
          <PaperFace w={580} h={700} back={sx < 0} />
        </g>
      )}
      <YearBadge t={t} at={T.y2004} year={2004} from={1945} x={1700} y={170} size={90} id="c04s17y" />
    </g>
  );
};

// S18 · 270.74 · "إن اللي دمّر الغرفة غالبًا مو النازيين… الجيش الروسي نفسه، بالغلط، وهو يحرر المدينة."
export const S18: React.FC<{t: number}> = ({t}) => {
  const z = moveTo(t, T.twist, 1.04, 1.14, 6.3);
  const flare = Math.exp(-Math.max(0, t - T.destroy) * 1.2) * (t > T.destroy ? 1 : 0);
  const gun = Math.exp(-Math.max(0, t - T.liberate - 0.3) * 1.5) * (t > T.liberate + 0.3 ? 1 : 0);
  const e = t - T.liberate - 0.25;
  return (
    <g>
      <g transform={zoomT(1200, 420, z)}>
        <BurnPlate t={t} id="c04s18p" surge={0.35 + 0.5 * flare + 0.6 * gun} dark={0.4} />
        <PlateFx t={t} kind="smoke" density={1.2} seed={18} />
        <PlateFx t={t} kind="embers" density={1.4 + gun} seed={19} />
        {Array.from({length: 5}, (_, i) => {
          const a = T.liberate - 0.25 + i * 0.1;
          if (t < a) return null;
          const [x, y] = move(t, a, [2050 + i * 60, 1300], [1300 + i * 130, 1050 + (i % 2) * 20], 0.9, ease.out);
          return <RedArmy key={i} t={t} id={`c04-s18r${i}`} x={x} y={y} s={0.78} flip pose={t > a + 0.9 ? 'point' : 'walk'} />;
        })}
        {/* a field-gun shot toward the castle */}
        {e > 0 && e < 0.6 && (
          <g opacity={1 - e / 0.6}>
            <line x1={1450} y1={820} x2={lerp(1450, 1230, ease.out(clamp01(e / 0.2)))} y2={lerp(820, 380, ease.out(clamp01(e / 0.2)))} stroke="#FFF0B0" strokeWidth={8} strokeLinecap="round" />
            <circle cx={1450} cy={820} r={50 * (1 - e)} fill="#FFE2A0" />
          </g>
        )}
        <Blast t={t} at={T.liberate + 0.45} x={1230} y={380} />
      </g>
      <Flash t={t} at={T.liberate + 0.45} strength={0.3} color="#FFE2B0" />
      <StrikeSwap t={t} at={T.nazi2} strikeAt={T.strike} swapAt={T.swap} from="النازيين" to="الجيش الروسي نفسه" x={1060} y={250} size={80} id="c04s18s" />
      <NPill text="بالغلط" x={1060} y={620} size={56} kind="white" id="c04s18p2" p={(t - T.oops) / 0.3} />
    </g>
  );
};

// S19 · 277.08 · "يعني إذا صح هالكلام، روسيا قعدت عشرات السنين تدور على كنز… هي اللي حرقته."
const MAN = {x: 640, y: 900, s: 1.1};
const HL19 = textWidth('هي', 130) + textWidth('اللي', 130) + textWidth('حرقته', 130) + 2 * 130 * 0.2;
const TORCH = {x: MAN.x + 220 * MAN.s, y: MAN.y - 220 * MAN.s};
const GhostIcons: React.FC<{t: number}> = ({t}) => (
  <g fill="none" stroke="#C9C2E8" strokeWidth={6} strokeDasharray="14 10" opacity={0.75}>
    <g transform="translate(1150 820)"><path d="M-70 50 V0 A70 70 0 0 1 70 0 V50 Z" /><path d="M-40 -30 L40 40 M40 -30 L-40 40" /></g>
    <g transform="translate(1460 850)">{[-24, 0, 24].map((y) => <path key={y} d={`M-80 ${y} q20 -16 40 0 t40 0 t40 0 t40 0`} />)}</g>
    <g transform="translate(1740 820)"><circle r={64} /><circle r={30} /></g>
  </g>
);
export const S19: React.FC<{t: number}> = ({t}) => {
  const fo = (dx: number, dy: number) => {
    const u = clamp01((t - T.out) / 0.22), k = u * u * u;
    return {tr: `translate(${dx * 1100 * k} ${dy * 900 * k})`, o: 1 - clamp01((u - 0.7) / 0.3)};
  };
  const f1 = fo(-1, 0.3);
  const shocked = t >= T.self + 0.3;
  return (
    <g>
      <g transform={f1.tr} opacity={f1.o}>
        <SearchBeam t={t} id="c04s19beam" at={T.search + 0.05} dark={0.9} src={TORCH}
          path={[{at: T.search + 0.05, x: 1000, y: 900, r: 170}, {at: 278.3, x: 1150, y: 850, r: 180}, {at: 279.3, x: 1460, y: 860, r: 180},
            {at: 280.3, x: 1740, y: 840, r: 180}, {at: 280.85, x: 1300, y: 880, r: 170}, {at: 281.25, x: 1700, y: 860, r: 170}, {at: T.self, x: MAN.x + 100, y: 930, r: 190}]}>
          <rect x={-100} y={-100} width={2120} height={1280} fill="#120C2A" />
          <NightSky t={t} id="c04s19sky" stars={40} />
          <rect x={-100} y={880} width={2120} height={400} fill="#1C1630" />
          <GhostIcons t={t} />
          {/* the ash heap at his own boots: grey ash, a dying ember, one charred amber shard */}
          <g transform={`translate(${MAN.x + 120} 922) scale(1.5)`}>
            <path d="M-110 20 Q-70 -36 -10 -40 Q50 -44 110 20 Z" fill="#4A4552" stroke={OUT} strokeWidth={7} />
            <path d="M-40 -6 L-10 -40 L18 -12 L-6 4 Z" fill="#B0541A" stroke={OUT} strokeWidth={5} />
            <path d="M-30 -10 L-12 -32" stroke="#FFB347" strokeWidth={4} opacity={0.8} />
            <circle cx={50} cy={-4} r={9 + 3 * Math.sin(t * 6)} fill="#FF7A2A" />
            <circle cx={50} cy={-4} r={20} fill="#FF7A2A" opacity={0.25 + 0.1 * Math.sin(t * 6)} />
          </g>
        </SearchBeam>
        {/* calendar pages blow across: decades pass (blank pages) */}
        {t > T.decades && t < T.self + 0.4 && Array.from({length: 7}, (_, i) => {
          const e = t - T.decades - i * 0.16;
          if (e < 0) return null;
          const x = -160 + e * 760, y = 230 + i * 48 + 30 * Math.sin(e * 3 + i);
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${e * 160 + i * 40})`} opacity={1 - clamp01((t - T.self) / 0.4)}>
              <rect x={-46} y={-56} width={92} height={112} rx={8} fill="#F3EBD8" stroke={OUT} strokeWidth={5} />
              <rect x={-46} y={-56} width={92} height={28} rx={8} fill={RED} stroke={OUT} strokeWidth={5} />
            </g>
          );
        })}
        {/* the searcher (green helmet, cyan rim) + his torch */}
        <RedArmy t={t} id="c04-s19man" x={MAN.x} y={MAN.y} s={MAN.s} pose="point" />
        <g transform={`translate(${TORCH.x} ${TORCH.y}) rotate(${20})`}>
          <rect x={-8} y={-16} width={70} height={32} rx={8} fill="#5A5E78" stroke={OUT} strokeWidth={6} />
          <rect x={52} y={-22} width={22} height={44} rx={6} fill="#C9C2E8" stroke={OUT} strokeWidth={6} />
          <circle cx={78} cy={0} r={12} fill="#FFF1CF" opacity={0.9} />
        </g>
        {shocked && (
          <g transform={`translate(${MAN.x - 10} ${MAN.y - 520}) scale(${popRef(clamp01((t - T.self - 0.3) / 0.3)).s})`}>
            <GlowText text="!" x={0} y={0} size={110} tone="red" id="c04s19ex" />
          </g>
        )}
        <NPill text="روسيا" x={MAN.x} y={MAN.y - 560} size={52} kind="white" id="c04s19p1" p={(t - T.ru) / 0.3 * (t < T.self + 0.2 ? 1 : 0)} />
        <FadeOut t={t} out={T.self - 0.2}>
          <NPill text="عشرات السنين" x={1200} y={140} size={52} kind="white" id="c04s19p2" p={(t - T.decades) / 0.3} />
        </FadeOut>
      </g>
      <g transform={punchT(t, T.end, 960, 200, 0.3, 0.12)}>
        <WordPop t={t} id="c04s19w" y={200} size={130} right={960 + HL19 / 2}
          words={[{w: 'هي', at: T.self}, {w: 'اللي', at: T.self + 0.2}, {w: 'حرقته', at: T.burned, tone: 'red'}]} />
      </g>
    </g>
  );
};
