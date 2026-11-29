// Custom shots for C04 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C04 · 179.30–264.00 · «عشر طبقات أمان» — the Antwerp diamond heist (2003) and the sandwich.
import React from 'react';
import {staticFile} from 'remotion';
import {clamp01, ease, lerp, noise1, pushT, rand} from '../../../kit/anim';
import {W, H} from '../../../kit/theme';
import {GlowText, GridFloor, NPill, NightSky, RevealRing, WordPop, YearBadge} from '../../../kit/night';
import {Bubble, CountNumber, HeroObject, Mark, Rays} from '../../../kit/night-fx';
import {RoomWorld, StoryPerson} from '../../../kit/night-worlds';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {MysteryTile} from '../../../kit/night-props';
import {CalendarCard, MarkPill} from '../../../kit/night-data';
import {Callout} from '../../../kit/night-story';
import {Magnifier} from '../../../kit/night-sci';
import {documentArt} from '../../../kit/night-objects';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {CaseFile, Robber, SecurityRings, TunnelSlice} from '../shared';
import {OUT, fadeOut, mixH, popAt} from '../shared/util';

const T = {
  open: 179.3,
  nafaq: 179.42,   // "النفق"
  thakia: 180.66,  // "فكرة ذكية"
  khutta: 181.66,  // "خطة"
  athka: 181.98,   // "أذكى"
  tahfur: 183.08,  // "ما تحفر"
  s2: 183.88,      // "تدخل من الباب" (HeroShot)
  antwerp: 188.31, // "Antwerp"
  belgium: 188.85, // "بلجيكا"
  almas: 192.16,   // "ألماس العالم"
  tilt: 192.98,    // "وتحت"
  markaz: 193.28,  // "مركز الألماس"
  khazna: 194.4,   // "فيها، خزنة"
  s4: 194.7,       // "خزنة محمية"
  ashr: 195.84,    // "بعشر طبقات أمان"
  cams: 197.24,    // "كاميرات"
  heat: 198.02,    // "حساسات حرارية"
  radar: 199.4,    // "رادار"
  lock: 200.16,    // "وقفل"
  mio: 201.18,     // "100 مليون احتمال"
  s5: 202.66,      // "100 مليون."
  count: 203.6,
  tajrib: 204.29,  // "لو تجرّب"
  thania: 205.34,  // "كل ثانية"
  tahtaj: 205.84,  // "تحتاج"
  thalath: 207.0,  // "ثلاث سنين"
  s6: 207.72,      // "بس رجل"
  rajul: 207.96,   // "رجل"
  itali: 208.4,    // "إيطالي"
  leo: 209.26,     // "ليوناردو"
  jarrab: 210.95,  // "ما جرّب"
  ihtimal: 211.8,  // "ولا احتمال"
  s7: 212.28,      // "استأجر"
  maktab: 212.94,  // "مكتب"
  sar: 214.4,      // "وصار"
  tujjar: 215.4,   // "التجار"
  sinin: 216.18,   // "سنين"
  yadrus: 217.0,   // "يدرس"
  s8: 217.74,      // "وفي ويكند"
  feb: 218.82,     // "فبراير"
  y2003: 219.3,    // "2003"
  fatahu: 219.66,  // "فتحوا"
  vault: 220.47,   // "الخزنة"
  diam: 221.16,    // "ألماس"
  gold: 221.88,    // "ذهب"
  jewel: 222.72,   // "مجوهرات"
  s11: 229.35,     // "القرن"
  umr: 230.28,     // "عمره"
  three: 230.68,   // "ثلاث سنين"
  bas: 231.24,     // "بس"
  s12: 231.56,     // "طيب"
  kaif: 231.9,     // "كيف"
  caught: 232.47,  // "انمسكوا"
  sariqa: 233.35,  // "بعد السرقة"
  gang: 234.68,    // "العصابة"
  dump: 236.0,     // "الأغراض"
  ghaba: 236.56,   // "غابة"
  s13: 236.92,     // "وصاحب"
  ard: 237.52,     // "الأرض"
  zbala: 238.32,   // "زبالة"
  zi3il: 239.5,    // "فزعل"
  call: 240.08,    // "واتصل"
  police: 240.86,  // "الشرطة"
  yishtiki: 241.24,// "يشتكي"
  s14: 241.68,     // "وبين الزبالة"
  papers: 242.68,  // "أوراق"
  receipts: 243.36,// "وإيصالات"
  hush: 243.8,
  sand: 244.44,    // "وساندويتش"
  salami: 245.3,   // "سلامي"
  half: 245.82,    // "نصّه مأكول"
  s15: 246.7,      // "والديين اي"
  dna: 247.34,     // "اي"
  tila: 248.56,    // "طلع"
  notar: 249.4,    // "بارتولو"
  s16: 250.16,     // "عشر طبقات أمان"
  qadirat: 251.64, // "ما قدرت"
  tuwqifu: 252.02, // "توقفه"
  sand2: 252.52,   // "وساندويتش"
  wahid: 253.16,   // "واحد"
  sijn: 254.12,    // "السجن"
  ashrS: 254.58,   // "عشر سنين"
  s17: 255.34,     // "والألماس؟"
  lilhin: 256.0,   // "للحين"
  raja3: 256.9,    // "ما رجع"
  asalan: 257.47,  // "أصلاً"
  aqal: 259.6,     // "أقل بكثير"
  twenty: 261.1,   // "20 مليون بس"
  s18: 262.12,     // "فمين"
  sadiq: 262.48,   // "الصادق؟"
  yadri: 263.82,   // "ما أحد يدري"
  end: 264.0,
};

// ── helpers ─────────────────────────────────────────────────────────────────────────────────────────────────────────
const EL = (n: string) => `ar-biggest-heists/el/${n}.png`;
const DISTRICT = 'ar-biggest-heists/bg/antwerp-district.jpg';
const VAULT = 'ar-biggest-heists/bg/antwerp-vault.jpg';
const CYAN = '#7FD8FF', GOLDG = '#FFC928', RED = '#FF5A6A';
const AR = {sandwich: 1.461, box: 1.181, diamonds: 1.437, key: 1.159, dial: 0.997, bars: 1.445, hat: 1.288};

/** a generated art image centred at (x, y), h tall */
const Art: React.FC<{name: string; x: number; y: number; h: number; ar: number; rot?: number; o?: number}> = ({name, x, y, h, ar, rot = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}>
    <image href={staticFile(EL(name))} x={(-h * ar) / 2} y={-h / 2} width={h * ar} height={h} />
  </g>
);

/** reference pop wrapper around (x, y) */
const Pop: React.FC<{t: number; at: number; x: number; y: number; children: React.ReactNode}> = ({t, at, x, y, children}) => {
  const q = popAt(t, at);
  if (q.o <= 0) return null;
  return <g transform={`translate(${x} ${y}) scale(${q.s})`} opacity={q.o}>{children}</g>;
};

/** things that leave: a short fade */
const Fade: React.FC<{t: number; out?: number; children: React.ReactNode}> = ({t, out, children}) => {
  const o = fadeOut(t, out);
  return o <= 0 ? null : <g opacity={o}>{children}</g>;
};

/** soft radial glow */
const Glow: React.FC<{x: number; y: number; r: number; color: string; o: number; id: string}> = ({x, y, r, color, o, id}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      <defs>
        <radialGradient id={`c04g-${id}`}>
          <stop offset="0" stopColor={color} stopOpacity={0.9} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r} fill={`url(#c04g-${id})`} />
    </g>
  );

type PV = {x: number; y: number; s: number};
/** the exact camera PlateWorld uses → map plate base coords (plate fitted to 1920×1080) to the screen */
const plateCam = (t: number, at: number, dur: number, from: PV, to: PV) => {
  const k = ease.inOut(clamp01((t - at) / dur));
  const s = lerp(from.s, to.s, k), fx = lerp(from.x, to.x, k), fy = lerp(from.y, to.y, k);
  const w = W * s, h = H * s;
  const left = Math.min(0, Math.max(W - w, W / 2 - fx * w)), top = Math.min(0, Math.max(H - h, H / 2 - fy * h));
  return {s, P: (x: number, y: number): [number, number] => [left + x * s, top + y * s], tr: `translate(${left} ${top}) scale(${s})`};
};

/** zoom transform around (cx, cy) */
const zoomT = (cx: number, cy: number, z: number) => `translate(${cx} ${cy}) scale(${z}) translate(${-cx} ${-cy})`;

/** a small cut diamond (≈ r px), cyan */
const Gem: React.FC<{x: number; y: number; r: number; o?: number}> = ({x, y, r, o = 1}) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <path d={`M${-r} ${-r * 0.3} L${-r * 0.5} ${-r * 0.8} H${r * 0.5} L${r} ${-r * 0.3} L0 ${r} Z`} fill="#BFF3FF" stroke={OUT} strokeWidth={Math.max(2, r * 0.16)} strokeLinejoin="round" />
    <path d={`M${-r} ${-r * 0.3} H${r} M${-r * 0.5} ${-r * 0.8} L${-r * 0.2} ${-r * 0.3} L0 ${r} L${r * 0.2} ${-r * 0.3} L${r * 0.5} ${-r * 0.8}`} fill="none" stroke="#3FA9D6" strokeWidth={Math.max(1.5, r * 0.08)} />
    <path d={`M${-r * 0.45} ${-r * 0.65} L${-r * 0.15} ${-r * 0.4}`} stroke="#FFFFFF" strokeWidth={r * 0.14} strokeLinecap="round" />
  </g>
);

/** Notarbartolo — businessman, fedora, grey beard, briefcase, gold rim */
const Notar: React.FC<{t: number; x: number; y: number; s?: number; id: string; pose?: React.ComponentProps<typeof StoryPerson>['pose']; flip?: boolean; rim?: string; prop?: React.ComponentProps<typeof StoryPerson>['prop']}> = ({t, x, y, s = 1, id, pose = 'idle', flip, rim, prop = 'briefcase'}) => (
  <StoryPerson t={t} x={x} y={y} s={s} id={id} role="businessman" hat="fedora" beard="#B9BCC8" prop={prop} pose={pose} flip={flip} rim={rim ?? GOLDG} />
);

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S1 · 179.30 · "النفق فكرة ذكية. بس في خطة أذكى: إنك ما تحفر أبد."
export const S1: React.FC<{t: number}> = ({t}) => {
  const sink = ease.inOut(clamp01((t - T.athka + 0.1) / 0.5));
  const push = ease.in(clamp01((t - 183.45) / 0.45));
  return (
    <g transform={zoomT(960, 560, 1 + 0.9 * push)}>
      <NightSky t={t} id="c04s1" />
      <GridFloor id="c04s1f" t={t} />
      <g transform={`translate(0 ${70 * sink})`} opacity={1 - 0.6 * sink}>
        <TunnelSlice t={t} id="c04s1t" x={1200} y={400} w={1300} depth={380} s={0.78} mini workers={0} at={T.open - 0.4} />
      </g>
      <Fade t={t} out={T.athka - 0.1}>
        <NPill text="النفق" x={1200} y={170} size={56} kind="grey" id="c04s1n" p={(t - T.nafaq) / 0.3} />
      </Fade>
      <Fade t={t} out={T.athka - 0.1}>
        <MarkPill t={t} at={T.thakia} text="فكرة ذكية" x={1200} y={880} mark="check" size={54} id="c04s1k" />
      </Fade>
      <WordPop t={t} id="c04s1w" y={165} size={130} right={1780} words={[{w: 'خطة', at: T.khutta}, {w: 'أذكى', at: T.athka, tone: 'gold'}]} />
      <MysteryTile t={t} at={T.athka + 0.05} x={960} y={560} w={300} h={200} id="c04s1q" />
      <MarkPill t={t} at={T.tahfur} text="ما تحفر" x={1400} y={880} mark="cross" size={56} id="c04s1x" />
    </g>
  );
};

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S3 · 188.31 · "Antwerp، بلجيكا. المدينة اللي يمر فيها جزء ضخم من ألماس العالم. وتحت مركز الألماس فيها، خزنة…"
const S3FROM = {x: 0.62, y: 0.5, s: 1.14}, S3TO = {x: 0.6, y: 0.5, s: 1.2};
export const S3: React.FC<{t: number}> = ({t}) => {
  const cam = plateCam(t, T.antwerp, 6.4, S3FROM, S3TO);
  const tilt = moveTo(t, T.tilt, 0, -640, 0.9);
  const [bx] = cam.P(1360, 380); // the grey security building
  const [dx, dy] = cam.P(1300, 660); // its door
  const push = ease.in(clamp01((t - T.khazna) / 0.3));
  const VX = bx, VY = 1080 + 330; // underground vault (in the tilting group)
  cueSfx('whoosh', 'c04s3-tilt', t >= T.tilt && t < T.tilt + 0.3, 960, {at: T.tilt, hit: 0.4});
  // diamond stream from the street into the building
  const N = 14;
  const gems = Array.from({length: N}, (_, i) => {
    const a = T.almas - 0.15 + i * 0.09;
    if (t < a) return null;
    const u = moveTo(t, a, 0, 1, 1.15);
    const [sx, sy] = cam.P(260 + rand(i * 3.1) * 140, 1010 - rand(i * 1.7) * 40);
    const cx = (sx + dx) / 2, cy = Math.min(sy, dy) - 160 - rand(i) * 80;
    const px = (1 - u) * (1 - u) * sx + 2 * u * (1 - u) * cx + u * u * dx;
    const py = (1 - u) * (1 - u) * sy + 2 * u * (1 - u) * cy + u * u * dy;
    const o = u < 0.95 ? clamp01((t - a) / 0.12) : 1 - (u - 0.95) / 0.05;
    return <g key={i}><Glow x={px} y={py} r={40} color={CYAN} o={0.6 * o} id={`s3g${i}`} /><Gem x={px} y={py} r={20 + rand(i * 5) * 8} o={o} /></g>;
  });
  if (t >= T.almas - 0.15) cueSfx('sparkle', 'c04s3-gems', t < T.almas + 0.3, dx, {at: T.almas - 0.15, hit: 0.3});
  const outline = clamp01((t - T.tilt - 0.5) / 0.4);
  if (outline > 0) cueSfx('ping', 'c04s3-vault', t < T.tilt + 0.8, VX, {at: T.tilt + 0.5, hit: 0.1});
  return (
    <g transform={zoomT(VX, VY + tilt, 1 + 0.8 * push)}>
      <g transform={`translate(0 ${tilt})`}>
        <PlateWorld t={t} src={DISTRICT} id="c04s3" at={T.antwerp} dur={6.4} from={S3FROM} to={S3TO} look="natural" />
        <PlateFx t={t} kind="dust" density={0.5} seed={4} />
        {gems}
        <Glow x={dx} y={dy} r={150} color={CYAN} o={0.5 * clamp01((t - T.almas - 0.6) / 0.4)} id="s3door" />
        {/* the ground below the street */}
        <rect x={-40} y={1076} width={2000} height={30} fill="#3A3448" stroke={OUT} strokeWidth={6} />
        {['#4A3426', '#3E2B20', '#33231A', '#2A1C15'].map((c, k) => (
          <rect key={k} x={-40} y={1106 + k * 170} width={2000} height={172} fill={c} />
        ))}
        {Array.from({length: 18}, (_, i) => (
          <ellipse key={i} cx={60 + rand(i * 7.3) * 1800} cy={1140 + rand(i * 2.9 + 1) * 600} rx={12 + rand(i) * 14} ry={9 + rand(i + 4) * 8} fill="#6E5240" stroke={OUT} strokeWidth={3} opacity={0.8} />
        ))}
        {/* a shaft from the building down to the vault */}
        <rect x={VX - 40} y={1106} width={80} height={VY - 1106 - 150} fill="#1A1420" opacity={0.7 * outline} />
        {/* the glowing vault outline */}
        {outline > 0 && (
          <g opacity={outline}>
            <Glow x={VX} y={VY} r={360} color={CYAN} o={0.45} id="s3v" />
            <rect x={VX - 320} y={VY - 180} width={640} height={360} rx={18} fill="#0A1A2A" fillOpacity={0.6} stroke={CYAN} strokeWidth={9} strokeDasharray="34 16" />
            <circle cx={VX} cy={VY} r={120} fill="none" stroke={CYAN} strokeWidth={8} />
            <circle cx={VX} cy={VY} r={30} fill={CYAN} opacity={0.8} />
            {[0, 1, 2].map((i) => <line key={i} x1={VX} y1={VY} x2={VX} y2={VY - 105} transform={`rotate(${i * 120 + t * 20} ${VX} ${VY})`} stroke={CYAN} strokeWidth={8} strokeLinecap="round" />)}
          </g>
        )}
        <Fade t={t} out={T.khazna - 0.15}><NPill text="مركز الألماس" x={VX} y={1010} size={52} kind="cyan" id="c04s3m" p={(t - T.markaz) / 0.3} /></Fade>
      </g>
      <Fade t={t} out={T.tilt - 0.1}>
        <NPill text="أنتويرب" x={560} y={170} size={64} kind="white" id="c04s3a" p={(t - T.antwerp - 0.05) / 0.3} />
        <NPill text="بلجيكا" x={560} y={262} size={48} kind="grey" id="c04s3b" p={(t - T.belgium) / 0.3} />
      </Fade>
    </g>
  );
};

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S4 · 194.70 · "خزنة محمية بعشر طبقات أمان. كاميرات، حساسات حرارية، رادار، وقفل فيه 100 مليون احتمال."
const RX = 1010, RY = 545, RS = 0.92;
export const S4: React.FC<{t: number}> = ({t}) => {
  // camera: close on the door → pull back to fit all 10 rings → slight push to the dial
  const z1 = moveTo(t, T.s4 + 0.1, 2.1, 1, 1.9);
  const z = z1 * moveTo(t, T.mio - 0.3, 1, 1.32, 0.8);
  // the radar sweep runs round its ring (ring 4)
  const rr = (125 + (9 - 4) * 38) * RS;
  const sweep = t >= T.radar ? (t - T.radar) * 160 : 0;
  const so = clamp01((t - T.radar) / 0.3);
  return (
    <g>
      <PlateWorld t={t} src={VAULT} id="c04s4p" at={T.s4} dur={8} from={{x: 0.5, y: 0.5, s: 1.1}} to={{x: 0.52, y: 0.5, s: 1.18}} look="natural" />
      <rect x={0} y={0} width={W} height={H} fill="#070B22" opacity={0.58} />
      <PlateFx t={t} kind="dust" density={0.4} seed={9} />
      <g transform={zoomT(RX, RY, z)}>
        <SecurityRings t={t} x={RX} y={RY} s={RS} id="c04s4r" litAt={T.ashr} litGap={0.43}
          icons={[
            {ring: 1, icon: 'camera', at: T.cams, angle: -140, label: 'كاميرات'},
            {ring: 2, icon: 'heat', at: T.heat, angle: -22, label: 'حساسات حرارية'},
            {ring: 4, icon: 'radar', at: T.radar, angle: 180, label: 'رادار'},
          ]}
          dial={{at: T.lock, spinAt: T.lock + 0.25}} />
        {so > 0 && (
          <g transform={`translate(${RX} ${RY}) rotate(${180 + sweep})`} opacity={so}>
            <path d={`M0 0 L${rr + 20} 0 A${rr + 20} ${rr + 20} 0 0 0 ${Math.cos(-0.5) * (rr + 20)} ${Math.sin(-0.5) * (rr + 20)} Z`} fill="#3BE38A" opacity={0.18} />
            <line x1={rr - 22} y1={0} x2={rr + 22} y2={0} stroke="#B6FFD6" strokeWidth={8} strokeLinecap="round" />
          </g>
        )}
      </g>
      <Glow x={RX} y={RY} r={260} color={GOLDG} o={0.35 * clamp01((t - T.lock) / 0.3)} id="s4lock" />
      <NPill text="10 طبقات أمان" x={1620} y={130} size={60} kind="gold" id="c04s4c" p={(t - T.ashr) / 0.3} />
      <NPill text="100 مليون احتمال" x={RX} y={RY + 215} size={60} kind="gold" id="c04s4m" p={(t - T.mio) / 0.3} />
    </g>
  );
};

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S5 · 202.66 · "100 مليون. لو تجرّب احتمال كل ثانية، تحتاج أكثر من ثلاث سنين."
const DIAL = {x: 760, y: 520, h: 560};
const tries = [T.tajrib, T.tajrib + 1, T.tajrib + 2];
const dialRot = (t: number) => tries.reduce((r, a) => r + 14 * ease.out(clamp01((t - a) / 0.16)), 0);
export const S5: React.FC<{t: number}> = ({t}) => {
  tries.forEach((a, i) => cueSfx('tick', `c04s5-try${i}`, t >= a && t < a + 0.2, DIAL.x, {at: a, hit: 0.1}));
  const calIn = t >= T.tahtaj;
  return (
    <g transform={pushT(t, T.s5, DIAL.x, DIAL.y)}>
      <NightSky t={t} id="c04s5" />
      <GridFloor id="c04s5f" t={t} />
      <g opacity={0.25}>
        <SecurityRings t={t} x={DIAL.x} y={DIAL.y} s={1.25} lit={10} id="c04s5r" />
      </g>
      <Glow x={DIAL.x} y={DIAL.y} r={360} color={CYAN} o={0.45} id="s5d" />
      <Art name="combination-dial" x={DIAL.x} y={DIAL.y} h={DIAL.h} ar={AR.dial} rot={dialRot(t)} />
      {/* fixed gold indicator */}
      <path d={`M${DIAL.x} ${DIAL.y - DIAL.h / 2 + 8} l-26 -46 h52 Z`} fill="#FCC018" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      {tries.map((a, i) => {
        const o = t >= a + 0.12 ? Math.max(0, 1 - (t - a - 0.12) / 0.6) : 0;
        return o > 0 ? <g key={i} opacity={o}><Mark kind="cross" x={DIAL.x + 150} y={DIAL.y - 250} r={34} /></g> : null;
      })}
      <Fade t={t} out={T.tahtaj - 0.1}>
        <CountNumber t={t} at={T.s5} value="100 مليون" x={1390} y={330} size={170} dur={0.94} id="c04s5n" />
        <NPill text="احتمال كل ثانية" x={1390} y={520} size={56} kind="white" id="c04s5p" p={(t - T.thania) / 0.3} />
      </Fade>
      {calIn && <CalendarCard t={t} at={T.tahtaj} x={1390} y={420} from={0} to={3} dur={1.35} label="سنين" size={1.15} id="c04s5c" />}
      <NPill text="أكثر من ثلاث سنين" x={1390} y={700} size={60} kind="gold" id="c04s5g" p={(t - T.thalath) / 0.3} />
    </g>
  );
};

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S6 · 207.72 · "بس رجل إيطالي اسمه ليوناردو نوتار بارتولو ما جرّب ولا احتمال."
export const S6: React.FC<{t: number}> = ({t}) => {
  const [nx] = move(t, T.rajul, [2150, 0], [1320, 0], 1.1);
  const walking = t >= T.rajul && t < T.rajul + 1.05;
  const stop = T.jarrab;
  const rot = t < stop ? (t - T.s6) * 55 : (stop - T.s6) * 55;
  cueSfx('click', 'c04s6-stop', t >= stop && t < stop + 0.2, 620, {at: stop, hit: 0});
  cueSfx('footsteps', 'c04s6-walk', walking, nx, {at: T.rajul, gain: 0.6});
  return (
    <g>
      <NightSky t={t} id="c04s6" />
      <GridFloor id="c04s6f" t={t} />
      <g opacity={0.6}>
        <Glow x={620} y={470} r={330} color={CYAN} o={t < stop ? 0.5 : 0.25} id="s6d" />
        <Art name="combination-dial" x={620} y={470} h={500} ar={AR.dial} rot={rot} />
        <path d={`M620 ${470 - 242} l-24 -42 h48 Z`} fill="#FCC018" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      </g>
      <ellipse cx={nx} cy={1004} rx={150} ry={22} fill="#000" opacity={0.35} />
      <Notar t={t} x={nx} y={1000} s={1.35} id="c04s6n" pose={walking ? 'walk' : t >= stop ? 'idle' : 'talk'} flip={t < stop} />
      <NPill text="إيطالي" x={1320} y={330} size={52} kind="white" id="c04s6i" p={(t - T.itali) / 0.3} />
      <NPill text="ليوناردو نوتاربارتولو" x={1320} y={230} size={60} kind="gold" id="c04s6l" p={(t - T.leo) / 0.3} />
      <MarkPill t={t} at={T.ihtimal} text="ولا احتمال" x={640} y={860} mark="cross" size={56} id="c04s6x" />
    </g>
  );
};

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S7 · 212.28 · "استأجر مكتب داخل المبنى نفسه، وصار واحد من التجار، وقعد سنين يدرس المكان."
const WIN = {x: 1370, y: 95, w: 420, h: 465};
export const S7: React.FC<{t: number}> = ({t}) => {
  const turn = 90 * ease.inOut(clamp01((t - T.maktab) / 0.35));
  cueSfx('click', 'c04s7-key', t >= T.maktab + 0.3 && t < T.maktab + 0.5, 760, {at: T.maktab + 0.3, hit: 0});
  const keyOut = ease.in(clamp01((t - T.sar + 0.3) / 0.35));
  const [m1] = move(t, T.sar - 0.35, [-180, 0], [400, 0], 0.9);
  const [m2] = move(t, T.sar - 0.25, [-180, 0], [700, 0], 1.0);
  const mWalk = t >= T.sar - 0.35 && t < T.sar + 0.75;
  const blend = clamp01((t - T.tujjar) / 0.4);
  // day/night ×3 in the window
  const ph = t >= T.sinin && t < T.sinin + 1.2 ? Math.sin(((t - T.sinin) / 1.2) * Math.PI * 6) : -1;
  const night = t >= T.sinin + 1.2 ? 0 : clamp01(0.5 + ph * 0.5) * (t >= T.sinin ? 1 : 0);
  [0, 1, 2].forEach((i) => cueSfx('swish', `c04s7-day${i}`, t >= T.sinin + i * 0.4 && t < T.sinin + i * 0.4 + 0.2, 1580, {at: T.sinin + i * 0.4, hit: 0.1, gain: 0.6}));
  const clip = clamp01((t - T.yadrus) / 0.25);
  cueSfx('scribble', 'c04s7-draw', t >= T.yadrus + 0.15 && t < T.yadrus + 0.4, 1560, {at: T.yadrus + 0.15, hit: 0.1});
  return (
    <g transform={pushT(t, T.s7, 1100, 560)}>
      <RoomWorld t={t} id="c04s7r" />
      {/* window: tiny stepped gables against the sky + day/night flip */}
      <g>
        <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} rx={22} fill="#0C0A2A" opacity={0.85 * night} />
        {[0, 1, 2, 3].map((i) => {
          const gx = WIN.x + 30 + i * 96, gy = WIN.y + WIN.h - 20;
          return <path key={i} d={`M${gx} ${gy} V${gy - 120} h16 v-20 h16 v-20 h16 v-20 h16 v20 h16 v20 h16 v20 V${gy} Z`} fill={mixH('#6A3A3A', '#24203A', night)} stroke={OUT} strokeWidth={4} />;
        })}
      </g>
      {/* office door with a lock plate (left) */}
      <rect x={180} y={260} width={330} height={740} rx={10} fill="#5A3018" stroke={OUT} strokeWidth={8} />
      <rect x={210} y={290} width={270} height={300} rx={8} fill="#6A3A1E" stroke={OUT} strokeWidth={5} />
      {/* the key turning in a big brass lock (centre) */}
      {keyOut < 1 && (
        <g opacity={1 - keyOut} transform={`translate(0 ${-200 * keyOut})`}>
          <Pop t={t} at={T.s7 + 0.05} x={780} y={520}>
            <Glow x={0} y={0} r={260} color={GOLDG} o={0.5} id="s7k" />
            <circle r={150} fill="#C8962E" stroke={OUT} strokeWidth={9} />
            <circle r={150} fill="none" stroke="#FFE08A" strokeWidth={6} strokeDasharray="60 400" />
            <path d="M-18 -40 a18 18 0 1 1 36 0 l14 70 h-64 Z" fill="#2A1A10" stroke={OUT} strokeWidth={4} />
            <g transform={`rotate(${turn})`}>
              <Art name="office-key" x={150} y={-40} h={240} ar={AR.key} rot={-35} />
            </g>
          </Pop>
        </g>
      )}
      <Fade t={t} out={T.sar - 0.1}>
        <NPill text="مكتب داخل المبنى نفسه" x={850} y={170} size={58} kind="white" id="c04s7m" p={(t - T.maktab) / 0.3} />
      </Fade>
      {/* two merchants walk in */}
      {t >= T.sar - 0.35 && (
        <g>
          <StoryPerson t={t} x={m1} y={1000} s={1.2} id="c04s7a" role="businessman" pose={mWalk ? 'walk' : 'talk'} prop="briefcase" rim={CYAN} body="#2E3E66" />
          <StoryPerson t={t} x={m2} y={1000} s={1.25} id="c04s7b" role="businessman" pose={mWalk ? 'walk' : 'idle'} prop="document" rim={CYAN} body="#3A2E58" glasses />
        </g>
      )}
      <Notar t={t} x={1160} y={1000} s={1.3} id="c04s7n" rim={mixH(GOLDG, CYAN, blend)} pose={t >= T.yadrus ? 'hold' : 'idle'} prop={t >= T.yadrus ? 'clipboard' : 'briefcase'} />
      <Fade t={t} out={T.sinin - 0.1}>
        <NPill text="واحد من التجار" x={900} y={170} size={58} kind="white" id="c04s7t" p={(t - T.tujjar) / 0.3} />
      </Fade>
      <Fade t={t} out={T.yadrus - 0.05}>
        <NPill text="سنين" x={WIN.x + WIN.w / 2} y={WIN.y + WIN.h + 60} size={60} kind="white" id="c04s7s" p={(t - T.sinin) / 0.3} />
      </Fade>
      {/* the study card: the 10 rings draw themselves */}
      {clip > 0 && (
        <g transform={`translate(1560 640) rotate(4) scale(${0.6 + 0.4 * ease.out(clip)})`} opacity={clip}>
          <rect x={-170} y={-200} width={340} height={400} rx={18} fill="#EFE6CF" stroke={OUT} strokeWidth={7} />
          <rect x={-50} y={-218} width={100} height={36} rx={10} fill="#8A929E" stroke={OUT} strokeWidth={5} />
          {Array.from({length: 10}, (_, i) => {
            const r = 26 + i * 13;
            const len = 2 * Math.PI * r;
            const d = clamp01((t - T.yadrus - 0.15 - (9 - i) * 0.05) / 0.35);
            return <circle key={i} cx={0} cy={20} r={r} fill="none" stroke="#1E8FB8" strokeWidth={4} strokeDasharray={`${len * d} ${len}`} transform="rotate(-90 0 20)" />;
          })}
          <circle cx={0} cy={20} r={14} fill="#1A1430" />
        </g>
      )}
    </g>
  );
};

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S8 · 217.74 · "وفي ويكند من فبراير 2003، فتحوا الخزنة. ألماس، ذهب، مجوهرات."
const S8FROM = {x: 0.5, y: 0.5, s: 1.05}, S8TO = {x: 0.42, y: 0.52, s: 1.16};
export const S8: React.FC<{t: number}> = ({t}) => {
  const cam = plateCam(t, T.s8, 5.8, S8FROM, S8TO);
  // the back-wall box grid (plate base coords)
  const cols = 10, rows = 12, x0 = 550, y0 = 136, pw = 84.5, ph = 44.3;
  const boxes: React.ReactNode[] = [];
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      if (rand(c * 13.1 + r * 7.7) < 0.55) continue;
      const a = T.fatahu + (cols - 1 - c) * 0.07 + rand(c + r * 3) * 0.08;
      const k = ease.out(clamp01((t - a) / 0.25));
      if (k <= 0) continue;
      const bx = x0 + c * pw + 6, by = y0 + r * ph + 5, bw = pw - 12, bh = ph - 10;
      boxes.push(
        <g key={`${c}-${r}`}>
          <rect x={bx} y={by} width={bw} height={bh} fill="#1A1008" />
          <rect x={bx + 3} y={by + 3} width={bw - 6} height={bh - 6} fill="#FFC24A" opacity={0.35 * k} />
          <path d={`M${bx} ${by} L${bx - bw * 0.35 * k} ${by - 4 * k} V${by + bh + 4 * k} L${bx} ${by + bh} Z`} fill="#8FB4D0" stroke={OUT} strokeWidth={2.5} />
        </g>,
      );
    }
  }
  cueSfx('card', 'c04s8-wave', t >= T.fatahu && t < T.fatahu + 0.3, 1100, {at: T.fatahu, hit: 0.1});
  const flood = ease.out(clamp01((t - T.vault) / 0.6));
  const [r1] = move(t, T.vault - 0.2, [2200, 0], [1480, 0], 1.0);
  const [r2] = move(t, T.vault + 0.05, [2300, 0], [1740, 0], 1.0);
  const rw = t < T.vault + 1.05;
  const loot = [
    {at: T.diam, name: 'loose-diamonds', ar: AR.diamonds, x: 520, label: 'ألماس', glow: CYAN, h: 210},
    {at: T.gold, name: 'gold-bars', ar: AR.bars, x: 880, label: 'ذهب', glow: GOLDG, h: 210},
    {at: T.jewel, name: 'safe-deposit-box', ar: AR.box, x: 1210, label: 'مجوهرات', glow: GOLDG, h: 230},
  ];
  return (
    <g>
      <PlateWorld t={t} src={VAULT} id="c04s8p" at={T.s8} dur={5.8} from={S8FROM} to={S8TO} look="natural" />
      <g transform={cam.tr}>
        {boxes}
        {/* gold light floods out of the round door */}
        <Glow x={300} y={530} r={120 + 360 * flood} color="#FFC24A" o={0.75 * flood} id="s8door" />
      </g>
      <PlateFx t={t} kind="dust" density={0.6} seed={2} color="#FFE6A0" />
      {t >= T.vault - 0.2 && (
        <g>
          <Robber t={t} x={r1} y={1030} s={1.0} id="c04s8r1" pose={rw ? 'walk' : 'hold'} bag flip />
          <Robber t={t} x={r2} y={1040} s={1.05} id="c04s8r2" pose={rw ? 'walk' : 'point'} bag flip />
        </g>
      )}
      {loot.map((l, i) => (
        <g key={i}>
          <RevealRing t={t} at={l.at} x={l.x} y={600} r={170} boom={false} />
          <HeroObject t={t} at={l.at} src={EL(l.name)} ar={l.ar} x={l.x} y={600} h={l.h} glow={l.glow} sparkles={3} id={`c04s8l${i}`} />
          <NPill text={l.label} x={l.x} y={440} size={52} kind="white" id={`c04s8lp${i}`} p={(t - l.at - 0.08) / 0.3} />
        </g>
      ))}
      <YearBadge t={t} at={T.y2003 - 0.3} year={2003} from={2000} x={1640} y={250} label="فبراير" id="c04s8y" />
    </g>
  );
};

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S11 · 229.35 · "مع إن القرن كان عمره ثلاث سنين بس."
const cupcakeArt = (t: number) => (h: number) => {
  const k = h / 400;
  return (
    <g transform={`scale(${k})`}>
      {/* wrapper */}
      <path d="M-130 20 L-100 190 H100 L130 20 Z" fill="#E8577A" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
      {[-90, -45, 0, 45, 90].map((x) => <line key={x} x1={x * 1.18} y1={26} x2={x * 0.9} y2={186} stroke="#B83A5C" strokeWidth={7} />)}
      {/* frosting */}
      <path d="M-150 30 Q-170 -20 -120 -40 Q-130 -100 -60 -100 Q-40 -150 10 -130 Q70 -150 90 -95 Q160 -90 140 -30 Q175 0 150 30 Z" fill="#FFF0F5" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
      <path d="M-110 -40 Q-60 -70 -20 -60" fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" />
      {[[-80, -10, '#57D9FA'], [-20, -70, '#FCC018'], [60, -30, '#3BE38A'], [100, 10, '#E23A4E'], [10, 0, '#B68CFF']].map(([x, y, c], i) => (
        <rect key={i} x={x as number} y={y as number} width={22} height={9} rx={4} fill={c as string} transform={`rotate(${i * 40} ${x} ${y})`} />
      ))}
      {/* three candles */}
      {[-60, 0, 60].map((x, i) => {
        const f = 1 + 0.12 * Math.sin(t * 17 + i * 2) + 0.06 * noise1(t * 6 + i, 3);
        return (
          <g key={x} transform={`translate(${x} ${-110 - (i === 1 ? 20 : 0)})`}>
            <rect x={-11} y={-80} width={22} height={90} rx={6} fill={['#57D9FA', '#FCC018', '#3BE38A'][i]} stroke={OUT} strokeWidth={6} />
            <path d="M-11 -60 L11 -70 M-11 -30 L11 -40" stroke="#FFFFFF" strokeWidth={5} opacity={0.7} />
            <circle cy={-108} r={34} fill="#FFC24A" opacity={0.35} />
            <path d={`M0 -82 Q-16 ${-104 * f} 0 ${-136 * f} Q16 ${-104 * f} 0 -82 Z`} fill="#FFB020" stroke={OUT} strokeWidth={5} />
            <path d={`M0 -88 Q-6 ${-102 * f} 0 ${-116 * f} Q6 ${-102 * f} 0 -88 Z`} fill="#FFF3B0" />
          </g>
        );
      })}
    </g>
  );
};
export const S11: React.FC<{t: number}> = ({t}) => {
  // «سرقة القرن» (gold, from the board) shrinks down onto the cupcake like a party hat
  const k = ease.inOut(clamp01((t - T.s11) / 0.55));
  const ty = lerp(150, 185, k), ts = lerp(1, 0.66, k);
  const horn = ease.out(clamp01((t - T.bas) / 0.2));
  return (
    <g transform={pushT(t, T.s11, 960, 560)}>
      <Rays t={t} id="c04s11r" tone="gold" y={600} />
      <HeroObject t={t} at={T.s11} draw={cupcakeArt(t)} ar={0.8} x={960} y={640} h={600} glow={GOLDG} sparkles={4} id="c04s11c" />
      <g transform={`translate(960 ${ty}) scale(${ts})`}>
        <GlowText text="سرقة القرن" x={0} y={0} size={130} tone="gold" id="c04s11t" />
      </g>
      <NPill text="القرن عمره" x={1480} y={470} size={58} kind="white" id="c04s11u" p={(t - T.umr) / 0.3} />
      <NPill text="3 سنين بس" x={1480} y={600} size={66} kind="gold" id="c04s11y" p={(t - T.three) / 0.3} />
      {/* party horn toot */}
      {horn > 0 && (
        <g transform={`translate(1160 560) rotate(-20)`} opacity={1 - clamp01((t - T.bas - 0.5) / 0.3)}>
          <path d="M0 -14 L60 -22 V22 L0 14 Z" fill="#E23A4E" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
          <rect x={60} y={-12} width={150 * horn} height={24} rx={12} fill="#FCC018" stroke={OUT} strokeWidth={6} />
          {[0, 1, 2, 3, 4].map((i) => <Sparkle key={i} x={240 + 40 * Math.cos(i * 1.3)} y={-30 + 50 * Math.sin(i * 1.7)} r={10 * horn} />)}
        </g>
      )}
    </g>
  );
};
const Sparkle: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <path d={`M${x} ${y - r * 2} Q${x} ${y} ${x + r * 2} ${y} Q${x} ${y} ${x} ${y + r * 2} Q${x} ${y} ${x - r * 2} ${y} Q${x} ${y} ${x} ${y - r * 2} Z`} fill="#FFF3B0" />
);

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// the night forest (S12–S14)
const PINES: [number, number, number][][] = [
  Array.from({length: 11}, (_, i) => [i * 200 - 80 + rand(i * 2.3) * 80, 650 + rand(i) * 40, 300 + rand(i * 4.1) * 120] as [number, number, number]),
  Array.from({length: 8}, (_, i) => [i * 270 - 60 + rand(i * 5.3) * 90, 760 + rand(i + 2) * 40, 460 + rand(i * 3.9) * 140] as [number, number, number]),
  Array.from({length: 5}, (_, i) => [i * 470 - 100 + rand(i * 7.7) * 120, 900, 680 + rand(i * 1.9) * 160] as [number, number, number]),
];
const PCOL = ['#2E2862', '#3A3270', '#141030'];
const pine = (x: number, y: number, h: number, c: number) => {
  const w = h * 0.42;
  return (
    <g key={`${c}-${x}`}>
      <rect x={x - h * 0.03} y={y - h * 0.12} width={h * 0.06} height={h * 0.14} fill={PCOL[c]} />
      <path d={`M${x} ${y - h} L${x + w * 0.45} ${y - h * 0.62} H${x + w * 0.25} L${x + w * 0.75} ${y - h * 0.3} H${x + w * 0.45} L${x + w} ${y - h * 0.08} H${x - w} L${x - w * 0.45} ${y - h * 0.3} H${x - w * 0.75} L${x - w * 0.25} ${y - h * 0.62} H${x - w * 0.45} Z`}
        fill={PCOL[c]} stroke={c === 2 ? OUT : 'none'} strokeWidth={6} strokeLinejoin="round" />
    </g>
  );
};
const Forest: React.FC<{t: number; id: string; pan?: number}> = ({t, id, pan = 0}) => (
  <g>
    <NightSky t={t} id={id} horizonY={900} />
    <Glow x={380 + pan * 0.1} y={190} r={420} color="#BFC8FF" o={0.35} id={`${id}m2`} />
    <circle cx={380 + pan * 0.1} cy={190} r={95} fill="#FFF4D6" />
    <Glow x={380 + pan * 0.1} y={190} r={260} color="#FFF4D6" o={0.4} id={`${id}m`} />
    {PINES.map((layer, c) => (
      <g key={c} transform={`translate(${pan * (0.3 + c * 0.35)} 0)`}>{layer.map(([x, y, h]) => pine(x, y, h, c))}</g>
    ))}
    <rect x={-100} y={880} width={2120} height={300} fill="#151230" />
    <path d="M-100 890 Q400 860 960 885 T2020 880 V1100 H-100 Z" fill="#1C1838" />
    <ellipse cx={1040 + pan * 0.6} cy={985} rx={820} ry={110} fill="#8C8CD8" opacity={0.22} />
    <ellipse cx={1040 + pan * 0.6} cy={985} rx={520} ry={70} fill="#B8B8F0" opacity={0.18} />
    {/* moonbeam onto the clearing */}
    <path d={`M${330 + pan * 0.1} 190 L${1500 + pan * 0.6} 980 L${600 + pan * 0.6} 1000 Z`} fill="#C8CCFF" opacity={0.06} />
    {[0, 1, 2].map((i) => (
      <ellipse key={i} cx={((t * (18 + i * 8) + i * 700) % 2600) - 300} cy={860 + i * 40} rx={520} ry={46} fill="#B8B4E8" opacity={0.08} />
    ))}
  </g>
);

/** the rubbish pile (centre-bottom at x, y), s scale */
const Pile: React.FC<{x: number; y: number; s?: number; k?: number}> = ({x, y, s = 1, k = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={260} ry={26} fill="#000" opacity={0.35} />
    <path d="M-200 0 Q-210 -110 -110 -120 Q-60 -190 20 -140 Q110 -170 150 -90 Q230 -80 210 0 Z" fill="#1E1E28" stroke={OUT} strokeWidth={8} />
    <path d="M-150 -90 Q-110 -110 -80 -100" fill="none" stroke="#4A4A5E" strokeWidth={8} strokeLinecap="round" />
    <path d="M30 -130 Q80 -140 110 -110" fill="none" stroke="#4A4A5E" strokeWidth={8} strokeLinecap="round" />
    <g opacity={k}>
      <rect x={-260} y={-40} width={90} height={60} rx={4} fill="#EDEAF5" stroke={OUT} strokeWidth={5} transform="rotate(-18 -215 -10)" />
      <rect x={170} y={-50} width={80} height={56} rx={4} fill="#E8E2CC" stroke={OUT} strokeWidth={5} transform="rotate(14 210 -22)" />
      <path d="M-60 -10 l22 -50 h30 l12 50 Z" fill="#E23A4E" stroke={OUT} strokeWidth={5} transform="rotate(70 -40 -30)" />
      <rect x={60} y={-30} width={70} height={34} rx={6} fill="#57D9FA" stroke={OUT} strokeWidth={5} transform="rotate(-10 95 -13)" />
    </g>
  </g>
);

const BinBag: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-60 0 Q-80 -80 -30 -110 L-14 -130 L0 -112 L14 -130 L30 -110 Q80 -80 60 0 Z" fill="#1E1E28" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-40 -70 Q-30 -95 -10 -100" fill="none" stroke="#4A4A5E" strokeWidth={7} strokeLinecap="round" />
  </g>
);

// S12 · 231.56 · "طيب، كيف انمسكوا؟ بعد السرقة، واحد من العصابة راح يتخلص من الأغراض في غابة."
const PILE = {x: 1020, y: 1005, s: 2.0};
const RS12 = 1.25; // the Robber: medium shot (≈ 525 px)
export const S12: React.FC<{t: number}> = ({t}) => {
  // he is dragging three bin bags through the clearing from the first frame, slowly (heavy), then dumps them
  const [wx] = move(t, T.s12 - 0.6, [1880, 0], [1360, 0], 3.6);
  const [ox] = move(t, T.ghaba + 0.15, [1360, 0], [2300, 0], 0.9);
  const x = t < T.ghaba + 0.15 ? wx : ox;
  const walking = t < T.s12 + 3.0 || t >= T.ghaba + 0.15;
  const bagK = ease.in(clamp01((t - T.dump + 0.25) / 0.35));
  const thrown = t >= T.dump + 0.1;
  cueSfx('swish', 'c04s12-drag', t >= T.s12 && t < T.s12 + 0.3, x, {at: T.s12, hit: 0.1, gain: 0.6});
  cueSfx('thump', 'c04s12-dump', t >= T.dump + 0.1 && t < T.dump + 0.3, PILE.x, {at: T.dump + 0.1, hit: 0});
  const drag = Math.sin(t * 5.2) * 4;
  const bags: [number, number, number, number][] = [
    // start (relative to him), end on the pile, scale, end rot
    [150, 0, 1.55, -25], [300, 0, 1.4, 20], [-90, -230, 1.3, 40],
  ];
  return (
    <g transform={pushT(t, T.s12, 1100, 700)}>
      <Forest t={t} id="c04s12" />
      {thrown && (
        <Pop t={t} at={T.dump + 0.1} x={PILE.x} y={PILE.y}>
          <Pile x={0} y={0} s={PILE.s} />
        </Pop>
      )}
      {thrown && t < T.dump + 0.9 && Array.from({length: 10}, (_, i) => {
        const u = ease.out(clamp01((t - T.dump - 0.1) / 0.7));
        const a = -Math.PI / 2 + (rand(i * 3.3) - 0.5) * 2.4;
        return <rect key={i} x={PILE.x + Math.cos(a) * 380 * u} y={PILE.y - 120 + Math.sin(a) * 260 * u + 300 * u * u} width={34} height={24} rx={4}
          fill={['#EDEAF5', '#E23A4E', '#57D9FA', '#E8E2CC'][i % 4]} stroke={OUT} strokeWidth={4} opacity={1 - u * 0.6} transform={`rotate(${i * 37 + u * 200} ${PILE.x} ${PILE.y})`} />;
      })}
      {x < 2250 && (
        <g>
          {bagK < 1 && bags.map(([dx, dy, bs, br], i) => (
            <BinBag key={i} x={lerp(x + dx, PILE.x - 150 + i * 150, bagK)} y={lerp(1000 + dy + (i < 2 ? drag : 0), PILE.y - 60 - (i === 2 ? 80 : 0), bagK)} s={bs} rot={lerp(i < 2 ? -12 : 0, br, bagK)} />
          ))}
          <Robber t={t} x={x} y={1010} s={RS12} id="c04s12r" pose={walking ? 'walk' : t >= T.dump - 0.3 ? 'point' : 'hold'} flip={t < T.ghaba + 0.15} />
        </g>
      )}
      <WordPop t={t} id="c04s12w" y={190} size={130} right={1760} out={T.sariqa} words={[{w: 'كيف', at: T.kaif}, {w: 'انمسكوا؟', at: T.caught, tone: 'gold'}]} />
      <NPill text="العصابة" x={x} y={1010 - RS12 * 420 - 80} size={52} kind="red" id="c04s12e" p={(t - T.gang) / 0.3} />
      <NPill text="غابة" x={560} y={420} size={60} kind="white" id="c04s12g" p={(t - T.ghaba) / 0.3} />
    </g>
  );
};

// S13 · 236.92 · "وصاحب الأرض لقى زبالة مرمية عنده، فزعل، واتصل على الشرطة يشتكي."
const PoliceLights: React.FC<{t: number; at: number; o?: number}> = ({t, at, o = 1}) => {
  if (t < at) return null;
  const k = clamp01((t - at) / 0.3) * o;
  const a = 0.5 + 0.5 * Math.sin((t - at) * 14);
  return (
    <g style={{mixBlendMode: 'screen'}}>
      <Glow x={-80} y={420} r={720} color="#FF3A4E" o={0.55 * k * a} id="pl-r" />
      <Glow x={2000} y={420} r={720} color="#3A7BFF" o={0.55 * k * (1 - a)} id="pl-b" />
    </g>
  );
};
const FS = 1.5; // the farmer: big (≈ 630 px)
export const S13: React.FC<{t: number}> = ({t}) => {
  const pan = moveTo(t, T.s13, 0, 90, 4.6);
  const [fx] = move(t, T.ard - 0.3, [-260, 0], [470, 0], 1.0);
  const walking = t >= T.ard - 0.3 && t < T.ard + 0.7;
  const pose = walking ? 'walk' : t >= T.call ? 'hold' : t >= T.zbala ? 'shock' : 'idle';
  const angry = clamp01((t - T.zi3il) / 0.2);
  cueSfx('ping', 'c04s13-phone', t >= T.call && t < T.call + 0.2, 560, {at: T.call, hit: 0.05});
  const hx = fx, hy = 1010 - FS * 420;
  cueSfx('scratch', 'c04s13-angry', t >= T.zi3il && t < T.zi3il + 0.2, hx, {at: T.zi3il, hit: 0.05});
  return (
    <g>
      <g transform={`translate(${pan} 0)`}>
        <Forest t={t} id="c04s13" pan={pan * 0.2} />
        <Pile x={PILE.x + 80} y={PILE.y} s={PILE.s} />
      </g>
      <PoliceLights t={t} at={T.yishtiki} />
      {t >= T.ard - 0.3 && (
        <StoryPerson t={t} x={fx} y={1010} s={FS} id="c04s13f" role="farmer" hat="straw" rim={CYAN} pose={pose} prop={t >= T.call ? 'phone' : 'pitchfork'} />
      )}
      <Bubble t={t} at={T.zbala + 0.1} lines={['زبالة؟!']} x={840} y={300} tx={hx + 90} ty={hy + 60} size={84} out={T.call - 0.15} />
      {angry > 0 && (
        <g opacity={angry} transform={`translate(${hx - 110} ${hy - 20})`}>
          {[-40, 0, 40].map((a, i) => (
            <line key={i} x1={0} y1={0} x2={0} y2={-50} transform={`rotate(${a}) translate(0 -30)`} stroke="#E23A4E" strokeWidth={12} strokeLinecap="round" />
          ))}
          <g opacity={1 - clamp01((t - T.zi3il - 0.4) / 0.6)} transform={`translate(70 ${-60 - 40 * ease.out(clamp01((t - T.zi3il) / 0.9))})`}>
            <circle r={24} fill="#C9CED6" /><circle cx={26} cy={-10} r={20} fill="#C9CED6" /><circle cx={-22} cy={-8} r={18} fill="#C9CED6" />
          </g>
        </g>
      )}
      <Pop t={t} at={T.police} x={860} y={440}>
        <Glow x={0} y={0} r={190} color={CYAN} o={0.5} id="s13h" />
        <Art name="police-hat" x={0} y={0} h={200} ar={AR.hat} />
      </Pop>
      <NPill text="اتصل على الشرطة" x={1180} y={280} size={60} kind="white" id="c04s13p" p={(t - T.police - 0.1) / 0.3} />
    </g>
  );
};

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S14 · 241.68 · ★ "وبين الزبالة: أوراق، وإيصالات… وساندويتش سلامي نصّه مأكول."
const SW = {x: 960, y: 520, h: 380};
const BITE = {u: 0.2, v: 0.55}; // the bite in the art (fraction of its box)
const biteXY = (x: number, y: number, h: number): [number, number] => [x - (h * AR.sandwich) / 2 + BITE.u * h * AR.sandwich, y - h / 2 + BITE.v * h];
const receiptArt = (h: number) => {
  const k = h / 300;
  return (
    <g transform={`scale(${k}) rotate(6)`}>
      <path d="M-70 -150 H70 V120 l-14 14 l-14 -14 l-14 14 l-14 -14 l-14 14 l-14 -14 l-14 14 l-14 -14 l-14 14 l-14 -14 Z" fill="#FAF7EE" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      {[-110, -80, -50, -20, 10, 40].map((y, i) => <rect key={y} x={-48} y={y} width={i % 2 ? 70 : 96} height={10} rx={5} fill="#9A98A8" />)}
      <rect x={-48} y={80} width={96} height={14} rx={6} fill="#1A1430" />
    </g>
  );
};
export const S14: React.FC<{t: number}> = ({t}) => {
  const hush = clamp01((t - T.hush) / 0.2) * (1 - clamp01((t - T.sand) / 0.15));
  const rise = moveTo(t, T.sand, 880, SW.y, 0.55, ease.out);
  const [bx, by] = biteXY(SW.x, rise, SW.h);
  // camera: slow push from the pile to the bite (ends tight on the bite)
  const z = moveTo(t, T.sand + 0.3, 1, 1.75, 1.9);
  const cx = moveTo(t, T.sand + 0.3, 960, bx, 1.9), cy = moveTo(t, T.sand + 0.3, 600, by, 1.9);
  const cam = `translate(960 540) scale(${z}) translate(${-cx} ${-cy})`;
  const S = (x: number, y: number): [number, number] => [960 + (x - cx) * z, 540 + (y - cy) * z];
  // flashlight beam: sweeps the pile, then narrows onto the sandwich
  const sweepA = t < T.sand ? -8 + 14 * Math.sin((t - T.s14) * 1.6) : moveTo(t, T.sand, -8 + 14 * Math.sin((T.sand - T.s14) * 1.6), 0, 0.4);
  const bw = t < T.sand ? 260 : moveTo(t, T.sand, 260, 170, 0.5);
  const [b1x, b1y] = S(bx, by);
  const [px, py] = S(560, 520);
  const [rx2, ry2] = S(1360, 520);
  return (
    <g>
      <g transform={cam}>
        <Forest t={t} id="c04s14" pan={-260} />
        <PoliceLights t={t} at={T.s14 - 1} o={0.6} />
        {/* the beam */}
        <g transform={`rotate(${sweepA} 1700 -200)`} opacity={0.9 - 0.6 * hush}>
          <defs>
            <linearGradient id="c04s14b" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.05} />
              <stop offset="1" stopColor="#FFFFFF" stopOpacity={0.4} />
            </linearGradient>
          </defs>
          <path d={`M1680 -200 L1720 -200 L${960 + bw} 1000 L${960 - bw} 1000 Z`} fill="url(#c04s14b)" />
          <ellipse cx={960} cy={940} rx={bw + 40} ry={60} fill="#FFFFFF" opacity={0.18} />
        </g>
        <Pile x={960} y={1000} s={1.5} />
        {/* evidence lifts out of the pile */}
        <HeroObject t={t} at={T.papers} draw={documentArt()} ar={0.74} x={560} y={540} h={280} glow="#FFFFFF" enter="rise" sparkles={2} id="c04s14d" />
        <HeroObject t={t} at={T.receipts} draw={receiptArt} ar={0.5} x={1360} y={540} h={290} glow="#FFFFFF" enter="rise" sparkles={2} id="c04s14e" />
        {/* the sandwich rises into the beam */}
        <RevealRing t={t} at={T.sand + 0.1} x={SW.x} y={SW.y} r={300} tail />
        <HeroObject t={t} at={T.sand} src={EL('bitten-sandwich')} ar={AR.sandwich} x={SW.x} y={rise} h={SW.h} glow={GOLDG} enter="rise" sparkles={6} id="c04s14s" />
      </g>
      {/* near-silence: everything dims */}
      <rect x={0} y={0} width={W} height={H} fill="#05030F" opacity={0.45 * hush} />
      <Fade t={t} out={T.sand - 0.05}>
        <NPill text="أوراق" x={px} y={py - 210} size={56} kind="white" id="c04s14pa" p={(t - T.papers - 0.1) / 0.3} />
        <NPill text="إيصالات" x={rx2} y={ry2 - 210} size={56} kind="white" id="c04s14pb" p={(t - T.receipts - 0.1) / 0.3} />
      </Fade>
      <NPill text="ساندويتش سلامي" x={960} y={150} size={64} kind="white" id="c04s14n" p={(t - T.salami) / 0.3} />
      <Callout t={t} at={T.half} x={b1x} y={b1y} lx={Math.min(1500, b1x + 520)} ly={Math.max(300, b1y - 230)} text="نصّه مأكول" kind="gold" size={60} id="c04s14c" />
    </g>
  );
};

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S15 · 246.70 · "والديين اي اللي على الساندويتش طلع لنوتار بارتولو"
const MG = {x: 600, y: 650, r: 240};
export const S15: React.FC<{t: number}> = ({t}) => {
  const up = ease.out(clamp01((t - T.s15 - 0.1) / 0.7));
  const hx = MG.x, top = MG.y - MG.r - 20, H0 = 210;
  const stretch = ease.inOut(clamp01((t - T.tila) / 0.5));
  const CARD = {x: 1420, y: 500};
  const slam = clamp01((t - T.tila - 0.25) / 0.2);
  cueSfx('whoosh', 'c04s15-line', t >= T.tila && t < T.tila + 0.3, 1100, {at: T.tila, hit: 0.25});
  cueSfx('impact', 'c04s15-card', t >= T.tila + 0.25 && t < T.tila + 0.45, CARD.x, {at: T.tila + 0.25, hit: 0.18, gain: 0.8});
  const hel = (ph: number) => {
    const pts: string[] = [];
    const n = 40;
    for (let i = 0; i <= n; i++) {
      const u = i / n;
      if (u > up) break;
      const yy = top - u * H0;
      const xx = hx + Math.sin(u * Math.PI * 4 + ph + t * 3) * 46;
      pts.push(`${i ? 'L' : 'M'}${xx.toFixed(1)} ${yy.toFixed(1)}`);
    }
    return pts.join(' ');
  };
  // line from helix top to the card
  const lx = lerp(hx, CARD.x - 220, stretch);
  cueSfx('ding', 'c04s15-ding', t >= T.notar + 0.1 && t < T.notar + 0.3, CARD.x, {at: T.notar + 0.1, hit: 0.1});
  return (
    <g transform={pushT(t, T.s15, 960, 540)}>
      <Forest t={t} id="c04s15" pan={-260} />
      <rect x={0} y={0} width={W} height={H} fill="#05030F" opacity={0.35} />
      <Magnifier t={t} x={MG.x} y={MG.y} r={MG.r} angle={50} id="c04s15m">
        <g transform="scale(1)">
          <image href={staticFile(EL('bitten-sandwich'))} x={-180} y={-280} width={900 * AR.sandwich * 0.62} height={900 * 0.62} />
        </g>
      </Magnifier>
      {up > 0 && (
        <g>
          <path d={hel(0)} fill="none" stroke={CYAN} strokeWidth={22} opacity={0.35} strokeLinecap="round" />
          <path d={hel(0)} fill="none" stroke="#BFF3FF" strokeWidth={9} strokeLinecap="round" />
          <path d={hel(Math.PI)} fill="none" stroke="#57D9FA" strokeWidth={9} strokeLinecap="round" />
        </g>
      )}
      {stretch > 0 && (
        <g>
          <path d={`M${hx} ${top - H0} Q${(hx + lx) / 2} ${top - H0 - 120} ${lx} ${CARD.y - 120}`} fill="none" stroke={CYAN} strokeWidth={20} opacity={0.3} strokeLinecap="round" />
          <path d={`M${hx} ${top - H0} Q${(hx + lx) / 2} ${top - H0 - 120} ${lx} ${CARD.y - 120}`} fill="none" stroke="#BFF3FF" strokeWidth={7} strokeLinecap="round" />
        </g>
      )}
      <NPill text="دي إن إيه" x={hx + 300} y={top - 150} size={56} kind="cyan" id="c04s15p" p={(t - T.dna) / 0.3} />
      {slam > 0 && (
        <g transform={`translate(${CARD.x} ${CARD.y}) scale(${lerp(1.5, 1, ease.out(slam))})`} opacity={slam}>
          <Glow x={0} y={0} r={330} color={GOLDG} o={0.45} id="s15c" />
          <rect x={-200} y={-250} width={400} height={500} rx={28} fill="#14102E" stroke={GOLDG} strokeWidth={10} />
          <defs><clipPath id="c04s15clip"><rect x={-190} y={-240} width={380} height={480} rx={22} /></clipPath></defs>
          <g clipPath="url(#c04s15clip)">
            <Notar t={t} x={0} y={330} s={1.25} id="c04s15n" />
          </g>
        </g>
      )}
      <NPill text="نوتاربارتولو" x={CARD.x} y={CARD.y + 320} size={60} kind="gold" id="c04s15g" p={(t - T.notar) / 0.3} />
      {t >= T.notar + 0.1 && (
        <Pop t={t} at={T.notar + 0.1} x={CARD.x + 190} y={CARD.y - 240}><Mark kind="check" x={0} y={0} r={46} /></Pop>
      )}
    </g>
  );
};

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S16 · 250.16 · "عشر طبقات أمان ما قدرت توقفه. وساندويتش واحد ودّاه السجن عشر سنين."
export const S16: React.FC<{t: number}> = ({t}) => {
  const big = ease.out(clamp01((t - T.sand2) / 0.35));
  const sh = lerp(220, 340, big);
  cueSfx('pop', 'c04s16-big', t >= T.sand2 && t < T.sand2 + 0.3, 540, {at: T.sand2, hit: 0.12});
  const bars = moveTo(t, T.sijn - 0.15, -700, 0, 0.32, ease.in);
  cueSfx('impact', 'c04s16-bars', t >= T.sijn + 0.15 && t < T.sijn + 0.35, 560, {at: T.sijn + 0.15, hit: 0});
  return (
    <g transform={pushT(t, T.s16, 960, 540)}>
      <NightSky t={t} id="c04s16" />
      <GridFloor id="c04s16f" t={t} />
      <SecurityRings t={t} x={1380} y={500} s={0.72} id="c04s16r" lit={10} flare={{at: T.s16}} grey={{at: T.qadirat}}
        counter={{text: '10 طبقات أمان', at: T.s16 + 0.1, dy: -560}} />
      <MarkPill t={t} at={T.tuwqifu} text="ما قدرت توقفه" x={1380} y={900} mark="cross" size={56} id="c04s16x" />
      <Glow x={540} y={380} r={sh * 1.1} color={GOLDG} o={0.3 + 0.4 * big} id="s16s" />
      <HeroObject t={t} at={T.s16 - 0.3} src={EL('bitten-sandwich')} ar={AR.sandwich} x={540} y={380} h={sh} glow={GOLDG} sparkles={big > 0 ? 5 : 2} id="c04s16s" />
      <NPill text="ساندويتش واحد" x={540} y={140} size={60} kind="gold" id="c04s16g" p={(t - T.wahid) / 0.3} />
      {/* small Notarbartolo, then the prison bars */}
      <Notar t={t} x={540} y={985} s={0.95} id="c04s16n" pose={t >= T.sijn + 0.2 ? 'shock' : 'idle'} />
      {t >= T.sijn - 0.15 && (
        <g transform={`translate(0 ${bars})`}>
          <rect x={360} y={590} width={360} height={24} rx={8} fill="#6E7890" stroke={OUT} strokeWidth={6} />
          {Array.from({length: 6}, (_, i) => (
            <rect key={i} x={378 + i * 62} y={600} width={18} height={400} rx={8} fill="#A9B2C6" stroke={OUT} strokeWidth={6} />
          ))}
          <rect x={360} y={985} width={360} height={22} rx={8} fill="#6E7890" stroke={OUT} strokeWidth={6} />
        </g>
      )}
      <NPill text="10 سنين سجن" x={880} y={680} size={58} kind="red" id="c04s16j" p={(t - T.ashrS) / 0.3} />
    </g>
  );
};

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S17 · 255.34 · "والألماس؟ للحين ما رجع. وهو أصلاً يقول إن القيمة الحقيقية أقل بكثير، حوالي 20 مليون بس."
const FILE = {x: 1060, y: 470};
const fileProps = {
  place: 'أنتويرب', year: '2003',
  art: {src: EL('loose-diamonds'), ar: AR.diamonds, glow: CYAN},
  stamp: {text: 'انمسكوا', tone: 'green' as const, at: T.s17 + 0.3},
  meter: {stolen: {label: 'أكثر من 100 مليون', at: T.lilhin}, gone: {label: 'ما رجع', at: T.raja3, tone: 'red' as const, mark: ''}},
};
export const S17: React.FC<{t: number}> = ({t}) => {
  const wob = t >= T.aqal ? 4 * Math.exp(-(t - T.aqal) * 2.2) * Math.sin((t - T.aqal) * 16) : 0;
  cueSfx('tease', 'c04s17-doubt', t >= T.aqal && t < T.aqal + 0.2, FILE.x, {at: T.aqal, hit: 0.1});
  const [nx] = move(t, T.asalan - 0.05, [2150, 0], [1660, 0], 0.7, ease.out);
  return (
    <g transform={pushT(t, T.s17, FILE.x, FILE.y)}>
      <NightSky t={t} id="c04s17" />
      <GridFloor id="c04s17f" t={t} />
      <CaseFile t={t} at={T.s17} x={FILE.x} y={FILE.y} w={820} h={580} rot={-3 + wob} id="c04s17cf" {...fileProps} />
      {t >= T.asalan - 0.05 && <Notar t={t} x={nx} y={1000} s={1.2} id="c04s17n" pose={t >= T.twenty ? 'talk' : 'idle'} flip />}
      <Bubble t={t} at={T.twenty} lines={['حوالي 20 مليون بس']} x={1420} y={260} tx={1620} ty={460} size={60} />
    </g>
  );
};

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S18 · 262.12 · "فمين الصادق؟ ما أحد يدري."
export const S18: React.FC<{t: number}> = ({t}) => {
  const dim = clamp01((t - T.yadri) / 0.3);
  const qy = moveTo(t, T.sadiq - 0.1, -150, 400, 0.4, ease.in);
  cueSfx('thump', 'c04s18-q', t >= T.sadiq + 0.25 && t < T.sadiq + 0.45, 960, {at: T.sadiq + 0.25, hit: 0});
  return (
    <g transform={pushT(t, T.s18, 960, 460)}>
      <NightSky t={t} id="c04s18" />
      <GridFloor id="c04s18f" t={t} />
      <CaseFile t={t} at={T.s17} x={960} y={760} w={880} h={600} s={0.42} rot={-3} id="c04s18cf" {...fileProps} fly={{at: T.end - 0.1, x: -300, y: -260, s: 0.15, dur: 0.5}} />
      <g opacity={1 - 0.45 * dim}>
        <NPill text="أكثر من 100 مليون" x={1420} y={400} size={64} kind={dim > 0.5 ? 'grey' : 'gold'} id="c04s18a" p={(t - T.s18) / 0.3} />
        <NPill text="20 مليون" x={560} y={400} size={64} kind="grey" id="c04s18b" p={(t - T.s18 - 0.12) / 0.3} />
      </g>
      {t >= T.sadiq - 0.1 && <GlowText text="؟" x={960} y={qy} size={220} tone="gold" id="c04s18q" />}
    </g>
  );
};
