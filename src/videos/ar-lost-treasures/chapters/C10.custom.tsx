// Custom shots for C10 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C10 · 654.68–713.22 · «النهر الأسود» — Baghdad's House of Wisdom gathers the world's knowledge, the Mongols come, the books
// go into the Tigris until the river runs black — and the searchlight that found every treasure finds nothing. TWIST: «؟».
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, lerp, noise1, popRef, pushT, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {GlowText, GridFloor, N, NightSky, NPill, Podium, nightFont, RevealRing, Sparkle, WordPop, textWidth} from '../../../kit/night';
import {Bubble, Flash, HeroObject, Rays} from '../../../kit/night-fx';
import {RoomWorld, StoryPerson, SunsetWorld, Route} from '../../../kit/night-worlds';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {WarWorld} from '../../../kit/night-data';
import {CloudWorld} from '../../../kit/night-props';
import {StoryTable} from '../../../kit/night-story';
import {NightMap, nightProj} from '../../../kit/night-maps';
import {Contender, PodiumGame, boardCamT} from '../../../kit/night-game';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {AbbasidCaliph, LostTag, MongolRider, Scholar, SearchBeam, bookArt} from '../shared';
import {OUT, keyAt, popAt, swingKick} from '../shared/util';
import board from '../../../../videos/ar-lost-treasures/board.json';

const SLUG = 'ar-lost-treasures';
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const BG = (n: string) => `${SLUG}/bg/${n}.jpg`;
const AR = {manuscript: 1.151, stack: 0.919, astrolabe: 0.781, pen: 1.321, lamp: 1.429, oldBook: 1.132};
const GOLD = '#FCC018', RED = '#E23A4E', CYAN = '#57D9FA';

const T = {
  open: 654.68,      // «قبل أكثر من 1200 سنة»
  k1200: 655.9,      // «1200»
  sana: 656.26,      // «سنة»
  harun: 656.96,     // «هارون»
  rashid: 657.25,    // «الرشيد»
  yajma: 658.36,     // «يجمع»
  kutub: 658.68,     // «كتب»
  ibnuh: 659.92,     // «ابنه»
  mamun: 660.28,     // «المأمون»
  kabbar: 660.78,    // «وكبّر المكان»
  bayt: 662.94,      // «بيت»
  hikma: 663.18,     // «الحكمة»
  s3: 663.74,        // «مكان تنجاب له كتب…»
  tanjab: 663.95,    // «تنجاب»
  yunan: 665.1,      // «اليونان»
  furs: 665.82,      // «والفرس»
  hind: 666.58,      // «والهند»
  suryan: 667.2,     // «والسريان»
  s4: 667.84,        // «وتنترجم»
  arabi: 668.96,     // «للعربي»
  ulama: 669.44,     // «والعلماء»
  yaqra: 670.18,     // «يقرونها»
  yaktub: 670.8,     // «ويكتبون عليها»
  yazid: 671.82,     // «ويزيدون»
  s5: 672.42,        // «يعني جزء كبير من علم العالم وقتها…»
  juz: 672.75,       // «جزء»
  ilm: 673.88,       // «علم»
  yatajamma: 675.41, // «يتجمع»
  fi: 675.96,        // «في»
  madina: 676.08,    // «مدينة»
  wahda: 676.48,     // «وحدة»
  s6: 676.86,        // «وبعدين…»
  war: 677.3,        // (the flash into the war)
  feb: 677.54,       // «فبراير»
  y1258: 678.62,     // «1258»
  baghdadPill: 679.2,
  s7: 679.92,        // «المغول»
  hulagu: 681.6,     // «هولاكو»
  rideIn: 682.7,     // «يدخلون بغداد»
  usbu: 683.16,      // «أسبوع كامل»
  qatl: 684.64,      // «القتل»
  nahb: 685.28,      // «والنهب»
  harq: 685.86,      // «والحرق»
  s8: 686.36,        // «وتنقل بعض الروايات التاريخية…»
  riwayat: 687.32,   // «الروايات»
  kutub2: 688.82,    // «الكتب»
  inramat: 689.36,   // «انرمت»
  dijla: 690.44,     // «دجلة»
  kammiyat: 690.82,  // «بكميات»
  leen: 691.74,      // «لين صار النهر»
  aswad: 693.2,      // «أسود»
  hibr: 693.88,      // «من الحبر»
  s9: 694.26,        // «وكم كانت قيمتها؟»
  qima: 695.08,      // «قيمتها»
  twist: 695.66,     // «ولا أحد»
  yujawib: 696.52,   // «يجاوب»
  s10: 697.74,       // «لأنك ما تقدر…»
  tahut: 698.04,     // «تحط»
  sir: 698.3,        // «سعر»
  kitab: 698.76,     // «كتاب»
  taarif: 699.61,    // «تعرف»
  maktub: 700.14,    // «مكتوب»
  fih: 700.44,       // «فيه»
  s11: 700.74,       // «والأغرب؟»
  diya: 701.8,       // «الضياع»
  kamil: 702.42,     // «كامل»
  muarrikh: 704.18,  // «المؤرخين»
  naqash: 705.08,    // «يتناقشون»
  s12: 705.72,       // «بيت الحكمة نفسه»
  hikma2: 706.11,    // «الحكمة»
  hal: 707.14,       // «هل كان فعلًا»
  hajm: 708.2,       // «بالحجم»
  natakhayal: 708.78, // «اللي نتخيله»
  dayya: 709.56,     // «ضيّعناه»
  innana: 710.82,    // «إننا…»
  s13: 711.2,        // «مو متأكدين»
  mutaakkid: 711.74, // «متأكدين»
  dayya2: 712.7,     // «ضيّعناه»
  end: 713.22,
};

// ── helpers ─────────────────────────────────────────────────────────────────────────────────────────────────────────
const pp = (t: number, a: number, d: number) => clamp01((t - a) / d);
/** camera: centre (cx, cy) at zoom z, clamped so the 1920×1080 world never shows an edge */
const camT = (cx: number, cy: number, z: number) => {
  const hx = 960 / z, hy = 540 / z;
  const x = Math.min(1920 - hx, Math.max(hx, cx)), y = Math.min(1080 - hy, Math.max(hy, cy));
  return `translate(960 540) scale(${z}) translate(${-x} ${-y})`;
};
/** WordPop right edge so the line is centred on x */
const wpRight = (words: string[], size: number, x = 960) => x + (words.reduce((a, w) => a + textWidth(w, size), 0) + size * 0.2 * (words.length - 1)) / 2;
/** a cut-out art image centred at (0, 0), h tall */
const Art: React.FC<{name: string; h: number; ar: number; shadow?: boolean}> = ({name, h, ar, shadow = true}) => {
  const w = h * ar;
  return (
    <foreignObject x={-w / 2} y={-h / 2} width={w} height={h}>
      <Img src={staticFile(EL(name))} style={{width: w, height: h, filter: shadow ? 'drop-shadow(0 6px 0 rgba(5,3,15,0.35))' : undefined}} />
    </foreignObject>
  );
};
/** the static house-of-wisdom / tigris plate (the camera moves the whole world group instead, so overlays stay glued) */
const Plate: React.FC<{t: number; name: string; id: string}> = ({t, name, id}) => (
  <PlateWorld t={t} src={BG(name)} id={id} look="natural" from={{x: 0.5, y: 0.5, s: 1}} to={{x: 0.5, y: 0.5, s: 1}} />
);
/** fade-out factor */
const outF = (t: number, at: number, d = 0.25) => 1 - clamp01((t - at) / d);
/** a warm lamp glow (screen-blend circle) */
const LampGlow: React.FC<{x: number; y: number; r: number; o: number; g: string}> = ({x, y, r, o, g}) => (o <= 0.01 ? null : <circle cx={x} cy={y} r={r} fill={`url(#${g})`} opacity={o} />);
const GlowDef: React.FC<{id: string; color?: string}> = ({id, color = '#FFC46B'}) => (
  <radialGradient id={id}>
    <stop offset="0" stopColor="#FFF4D6" stopOpacity={0.95} />
    <stop offset="0.25" stopColor={color} stopOpacity={0.6} />
    <stop offset="1" stopColor={color} stopOpacity={0} />
  </radialGradient>
);
// the hall's hanging lamps on bg/house-of-wisdom.jpg (world = screen at zoom 1)
const LAMPS: [number, number][] = [[554, 282], [766, 112], [744, 512], [960, 242], [1154, 140], [1384, 252], [1174, 512]];
// the left reading table + right reading desk on the plate
const TABLE_L = {x: 330, y: 842};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
/** the kit CalendarCard's look, with the number written plainly (1200, no thousands separator — as in the script) */
const YearsCard: React.FC<{t: number; at: number; land: number; to: number; x: number; y: number; size: number; label: string; id: string}> = ({t, at, land, to, x, y, size, label, id}) => {
  if (t < at) return null;
  cueSfx('thump', `${id}-in`, t >= at && t < at + 0.3, x, {at, hit: 0.125});
  const q = popRef(pp(t, at, 0.3));
  const v = Math.round(to * pp(t, at, land - at));
  const w = 300, h = 280, hh = 78;
  return (
    <g transform={`translate(${x} ${y}) scale(${q.sx * size} ${q.sy * size})`} opacity={q.o}>
      <rect x={-w / 2 + 6} y={-h / 2 + 10} width={w} height={h} rx={26} fill="#000000" opacity={0.35} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill="#FFFFFF" stroke={N.outline} strokeWidth={5} />
      <path d={`M${-w / 2} ${-h / 2 + hh} V${-h / 2 + 26} Q${-w / 2} ${-h / 2} ${-w / 2 + 26} ${-h / 2} H${w / 2 - 26} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 26} V${-h / 2 + hh} Z`} fill="#EF3B4E" stroke={N.outline} strokeWidth={5} />
      {[-w * 0.26, w * 0.26].map((rx) => <rect key={rx} x={rx - 8} y={-h / 2 - 20} width={16} height={38} rx={8} fill="#2A2A3E" stroke={N.outline} strokeWidth={3} />)}
      <text x={0} y={-h / 2 + hh / 2 + 4} fontSize={42} fontFamily={nightFont()} fontWeight={800} textAnchor="middle" dominantBaseline="central" fill="#FFFFFF">{label}</text>
      <text x={0} y={hh / 2 + 4} fontSize={104} fontFamily={nightFont()} fontWeight={800} textAnchor="middle" dominantBaseline="central" fill="#14141F">{String(v)}</text>
    </g>
  );
};

// S1 · 654.68 · «قبل أكثر من 1200 سنة» — TIME JUMP: the calendar tears back 1200 years over a domed town at dusk
export const S1: React.FC<{t: number}> = ({t}) => (
  <>
    <SunsetWorld t={t} id="c10s1" skyline="town" sunX={1380} sunY={560} />
    <YearsCard t={t} at={T.open + 0.04} land={T.k1200} to={1200} x={960} y={500} label="قبل أكثر من" size={1.55} id="c10cal" />
    <NPill text="سنة" x={960} y={790} size={56} kind="green" id="c10s1-sana" p={(t - T.sana + 0.08) / 0.3} />
  </>
);

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S2 · 656.96 · «هارون الرشيد بدأ يجمع كتب… ابنه المأمون، وكبّر المكان، وصار اسمه بيت الحكمة»
const BOOKS_IN = [0, 1, 2].map((i) => ({land: T.kutub + i * 0.24, tone: i}));
export const S2: React.FC<{t: number}> = ({t}) => {
  const g = uid('c10s2', 'g');
  const cam = keyAt(t, [
    {at: T.harun, cx: 960, cy: 540, z: 1.0},
    {at: T.kabbar, cx: 930, cy: 520, z: 1.12},
    {at: T.kabbar + 1.3, cx: 960, cy: 540, z: 1.0},
  ], ['cx', 'cy', 'z']);
  const light = ease.inOut(pp(t, T.kabbar, 1.8)); // the hall lights up
  // Harun walks in from the left
  const [hx] = move(t, T.harun - 0.05, [-180, 0], [640, 0], 1.0);
  const hWalk = t < T.harun + 0.95;
  const hPose = hWalk ? 'walk' : t < T.yajma - 0.05 ? 'idle' : t < T.ibnuh ? 'up' : 'talk';
  // al-Ma'mun steps in from the right
  const [mx] = move(t, T.ibnuh - 0.4, [2050, 0], [1300, 0], 0.75);
  const mWalk = t < T.ibnuh + 0.35;
  LAMPS.forEach(([x], i) => i % 2 === 0 && cueSfx('chime', `c10s2-lamp-${i}`, t >= T.kabbar + i * 0.2 && t < T.kabbar + i * 0.2 + 0.3, x, {at: T.kabbar + i * 0.2, gain: 0.5}));
  return (
    <>
      <defs><GlowDef id={g} /></defs>
      <g transform={camT(cam.cx, cam.cy, cam.z)}>
        <Plate t={t} name="house-of-wisdom" id="c10s2p" />
        {/* the hall before it grows: dimmer; the lamps light up one by one on «وكبّر» */}
        <rect x={0} y={0} width={1920} height={1080} fill="#140A1E" opacity={0.42 * (1 - light)} />
        <g style={{mixBlendMode: 'screen'}}>
          {LAMPS.map(([x, y], i) => {
            const on = popRef(pp(t, T.kabbar + i * 0.2, 0.3));
            const base = i === 3 ? 0.45 : 0.2;
            const o = Math.max(base * (1 - light * 0.2), on.o * 0.9) * (0.92 + 0.08 * Math.sin(t * 7 + i * 2));
            return <LampGlow key={i} x={x} y={y} r={(i === 3 ? 150 : 115) * Math.max(0.6, on.s)} o={o} g={g} />;
          })}
        </g>
        <PlateFx t={t} kind="dust" density={0.8} color="#FFD98A" seed={3} />
        {/* books fly in from the right and stack on the left reading table */}
        {BOOKS_IN.map((b, i) => {
          const a = b.land - 0.62;
          if (t < a) return null;
          const k = ease.inOut(pp(t, a, 0.62));
          const p0: [number, number] = [2050, 360 - i * 30], p2: [number, number] = [TABLE_L.x + 40, TABLE_L.y - 52 - i * 46];
          const c: [number, number] = [1150, 120];
          const x = (1 - k) * (1 - k) * p0[0] + 2 * (1 - k) * k * c[0] + k * k * p2[0];
          const y = (1 - k) * (1 - k) * p0[1] + 2 * (1 - k) * k * c[1] + k * k * p2[1];
          const rot = (1 - k) * (-40 + i * 25) + (i - 1) * 4;
          cueSfx('thump', `c10s2-book-${i}`, t >= b.land && t < b.land + 0.3, x, {at: b.land, hit: 0.02, gain: 0.7});
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
              <Art name="old-book" h={78} ar={AR.oldBook} />
            </g>
          );
        })}
        <AbbasidCaliph x={hx} y={1015} s={1.02} t={t} id="c10-harun" pose={hPose} rim={GOLD} />
        {t >= T.ibnuh - 0.42 && <AbbasidCaliph x={mx} y={1020} s={0.98} t={t} id="c10-mamun" pose={mWalk ? 'walk' : 'talk'} flip beardLen="short" robe="#1C1726" rim={GOLD} />}
      </g>
      {/* name pills (screen space, follow the people) */}
      {(() => {
        const sx = (wx: number) => 960 + (wx - (Math.min(1920 - 960 / cam.z, Math.max(960 / cam.z, cam.cx)))) * cam.z;
        const sy = (wy: number) => 540 + (wy - (Math.min(1080 - 540 / cam.z, Math.max(540 / cam.z, cam.cy)))) * cam.z;
        return (
          <>
            <NPill text="هارون الرشيد" x={sx(hx)} y={sy(440)} size={52} kind="gold" id="c10s2-harun" p={(t - T.rashid + 0.1) / 0.3} />
            <NPill text="المأمون" x={sx(mx)} y={sy(450)} size={52} kind="gold" id="c10s2-mamun" p={(t - T.mamun + 0.1) / 0.3} />
          </>
        );
      })()}
      <WordPop t={t} id="c10s2-bayt" y={170} size={130} right={wpRight(['بيت', 'الحكمة'], 130)}
        words={[{w: 'بيت', at: T.bayt - 0.05}, {w: 'الحكمة', at: T.hikma - 0.05, tone: 'gold'}]} />
    </>
  );
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S3 · 663.74 · «مكان تنجاب له كتب اليونان والفرس والهند والسريان»
const R3: [[number, number], [number, number]] = [[15, 5], [85, 45]];
const P3 = nightProj(R3, 1920, 1080, 0, 0);
const MAP3 = ['Greece', 'Turkey', 'Bulgaria', 'Albania', 'Macedonia', 'Serbia', 'Romania', 'Cyprus', 'N. Cyprus', 'Syria', 'Lebanon', 'Israel', 'Palestine', 'Jordan', 'Iran', 'Kuwait', 'Saudi Arabia', 'Qatar', 'United Arab Emirates', 'Oman', 'Yemen', 'Egypt', 'Libya', 'Sudan', 'Eritrea', 'Ethiopia', 'Djibouti', 'Somalia', 'Somaliland', 'Afghanistan', 'Pakistan', 'India', 'Nepal', 'Bhutan', 'Bangladesh', 'China', 'Turkmenistan', 'Uzbekistan', 'Tajikistan', 'Kyrgyzstan', 'Kazakhstan', 'Georgia', 'Armenia', 'Azerbaijan', 'Ukraine', 'Moldova', 'Italy', 'Bosnia and Herz.', 'Montenegro', 'Kosovo', 'Croatia', 'Hungary', 'Tunisia', 'Chad', 'Mongolia', 'Russia'];
const SAND = '#D9BC88', SAND_DIM = '#A99272';
const SOURCES = [
  {at: T.yunan, lonlat: [22.6, 38.6] as [number, number], name: 'اليونان', lift: 150, pill: [0, -78]},
  {at: T.furs, lonlat: [57, 31.5] as [number, number], name: 'الفرس', lift: -130, pill: [0, 86]},
  {at: T.hind, lonlat: [77.5, 22] as [number, number], name: 'الهند', lift: 200, pill: [0, -78]},
  {at: T.suryan, lonlat: [37.2, 37.4] as [number, number], name: 'السريان', lift: 90, pill: [-30, -84]},
];
const BAGHDAD3 = P3(44.4, 33.3);
const qbez = (a: [number, number], c: [number, number], b: [number, number], k: number): [number, number] => [
  (1 - k) * (1 - k) * a[0] + 2 * (1 - k) * k * c[0] + k * k * b[0], (1 - k) * (1 - k) * a[1] + 2 * (1 - k) * k * c[1] + k * k * b[1],
];
const SeaBg: React.FC<{id: string}> = ({id}) => {
  const g = uid('c10sea', id);
  return (
    <g>
      <defs>
        <linearGradient id={`${g}l`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1C4A66" /><stop offset="1" stopColor="#0E2A44" /></linearGradient>
        <radialGradient id={`${g}v`} cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#05010F" stopOpacity={0.5} /></radialGradient>
      </defs>
      <rect x={-500} y={-500} width={2920} height={2080} fill={`url(#${g}l)`} />
    </g>
  );
};
export const S3: React.FC<{t: number}> = ({t}) => {
  const g = uid('c10s3', 'g');
  const [bx, by] = BAGHDAD3;
  const z = moveTo(t, T.tanjab, 1, 1.07, 1.3);
  const cx = moveTo(t, T.tanjab, 960, 930, 1.3);
  const landed = SOURCES.filter((s) => t >= s.at + 0.72).length;
  const glowR = 60 + 26 * landed;
  return (
    <>
      <defs><GlowDef id={g} color="#FFC928" /></defs>
      <g transform={camT(cx, 540, z)}>
        <SeaBg id="c10s3" />
        <NightMap t={t} id="c10s3m" region={R3} mode="paper" min={3} areas={[
          {countries: MAP3, fill: SAND_DIM},
          {countries: ['Iraq'], fill: SAND},
        ]} />
        {/* Baghdad: a gold pin that glows brighter with every book that arrives */}
        <g style={{mixBlendMode: 'screen'}}>
          <circle cx={bx} cy={by} r={glowR * 2.2} fill={`url(#${g})`} opacity={0.55 + 0.1 * landed} />
        </g>
        {SOURCES.map((s, i) => {
          const a = P3(s.lonlat[0], s.lonlat[1]);
          const c: [number, number] = [(a[0] + bx) / 2, Math.min(a[1], by) - s.lift];
          const d = `M${a[0]} ${a[1]} Q${c[0]} ${c[1]} ${bx} ${by}`;
          const rp = ease.inOut(pp(t, s.at - 0.18, 0.5));
          const fk = ease.inOut(pp(t, s.at, 0.72));
          const [px, py] = qbez(a, c, [bx, by], fk);
          const arrived = t >= s.at + 0.72;
          const shrink = arrived ? 1 - ease.in(pp(t, s.at + 0.72, 0.25)) : 1;
          cueSfx('whoosh', `c10s3-w-${i}`, t >= s.at && t < s.at + 0.3, a[0], {at: s.at, hit: 0.3, gain: 0.8});
          // ring pulse at Baghdad on landing
          const re = t - (s.at + 0.72);
          return (
            <g key={i}>
              <Route d={d} p={rp} id={`c10s3-r${i}`} color="#FFD25A" />
              {t >= s.at - 0.18 && <circle cx={a[0]} cy={a[1]} r={14} fill="#FFD25A" stroke={OUT} strokeWidth={5} opacity={rp > 0 ? 1 : 0} />}
              {t >= s.at - 0.05 && shrink > 0.01 && (
                <g transform={`translate(${px} ${py}) rotate(${(1 - fk) * (i % 2 ? 18 : -18)}) scale(${shrink * (0.9 + 0.1 * popRef(pp(t, s.at - 0.05, 0.3)).s)})`}>
                  <Art name="old-book" h={96} ar={AR.oldBook} />
                </g>
              )}
              {re > 0 && re < 0.6 && <circle cx={bx} cy={by} r={40 + 120 * ease.out(re / 0.6)} fill="none" stroke="#FFE7A0" strokeWidth={8 * (1 - re / 0.6)} opacity={1 - re / 0.6} />}
              <NPill text={s.name} x={a[0] + s.pill[0]} y={a[1] + s.pill[1]} size={52} kind="white" id={`c10s3-p${i}`} p={(t - s.at + 0.12) / 0.3} />
            </g>
          );
        })}
        <circle cx={bx} cy={by} r={26} fill={GOLD} stroke={OUT} strokeWidth={7} />
        <circle cx={bx - 7} cy={by - 8} r={7} fill="#FFF6C8" />
        <Sparkle x={bx + 34} y={by - 30} r={10 + 4 * landed + 4 * Math.sin(t * 3)} o={0.8} />
        <NPill text="بغداد" x={bx} y={by + 70} size={48} kind="gold" id="c10s3-bag" p={(t - T.s3 - 0.1) / 0.3} />
      </g>
    </>
  );
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S4 · 667.84 · «وتنترجم للعربي، والعلماء يقرونها ويكتبون عليها ويزيدون» — CLOSE on the right reading desk
const BOOK4 = {x: 1615, y: 858}; // the open book overlay on the right desk (world)
/** a page of flowing ABSTRACT gold lines (never letters), filling right → left; p 0..1 */
const GoldLines: React.FC<{x: number; y: number; w: number; rows: number; gap: number; p: number; seed: number; skew?: number}> = ({x, y, w, rows, gap, p, seed, skew = 0}) => (
  <g>
    {Array.from({length: rows}, (_, r) => {
      const u = clamp01(p * rows - r);
      if (u <= 0) return null;
      const yy = y + r * gap, len = w * (0.75 + 0.25 * rand(seed + r));
      const x1 = x + w / 2, x0 = x1 - len;
      // a wavy line with small loops (calligraphy-like rhythm, no letters)
      let d = `M${x1} ${yy + skew * r}`;
      const n = 6;
      for (let k = 1; k <= n; k++) {
        const xa = x1 - (len * (k - 0.5)) / n, xb = x1 - (len * k) / n;
        d += ` Q${xa} ${yy + skew * r + (k % 2 ? -7 : 6) * (0.6 + rand(seed + r * 7 + k))} ${xb} ${yy + skew * r}`;
      }
      return <path key={r} d={d} fill="none" stroke="#E9A90C" strokeWidth={4.5} strokeLinecap="round" pathLength={1} strokeDasharray={`${ease.out(u)} 1`} />;
    })}
    {x !== undefined && null}
  </g>
);
export const S4: React.FC<{t: number}> = ({t}) => {
  const g = uid('c10s4', 'g');
  const cam = keyAt(t, [{at: T.s4, cx: 1415, cy: 790, z: 1.9}, {at: T.end, cx: 1300, cy: 790, z: 1.9}], ['cx', 'cy', 'z']);
  const [s1x] = move(t, T.ulama - 0.25, [900, 0], [1235, 0], 0.8);
  const [s2x] = move(t, T.ulama - 0.1, [800, 0], [1120, 0], 0.85);
  const scholarsIn = t >= T.ulama - 0.25;
  const pageR = pp(t, T.arabi - 0.1, 0.9), pageL = pp(t, T.yaktub - 0.1, 0.9);
  const openLight = ease.out(pp(t, T.yaqra - 0.05, 0.5));
  // the stack beside the desk grows on «ويزيدون»
  const extra = [0, 1].map((i) => ({at: T.yazid + i * 0.18}));
  cueSfx('scribble', 'c10s4-q1', t >= T.arabi - 0.1 && t < T.arabi + 0.2, 1500, {at: T.arabi - 0.1, gain: 0.7});
  return (
    <>
      <defs><GlowDef id={g} /></defs>
      <g transform={camT(cam.cx, cam.cy, cam.z)}>
        <Plate t={t} name="house-of-wisdom" id="c10s4p" />
        <g style={{mixBlendMode: 'screen'}}>
          <LampGlow x={1384} y={252} r={120} o={0.5} g={g} />
          <LampGlow x={1174} y={512} r={100} o={0.45} g={g} />
          <LampGlow x={BOOK4.x} y={BOOK4.y - 10} r={150} o={0.25 + 0.25 * pageR} g={g} />
        </g>
        <PlateFx t={t} kind="dust" density={0.6} color="#FFD98A" seed={7} />
        {/* the open manuscript on the desk: two cream pages, gold abstract lines appear right → left */}
        <g transform={`translate(${BOOK4.x} ${BOOK4.y})`}>
          <path d="M-128 -30 Q-64 -44 0 -32 L0 30 Q-64 18 -132 30 Z" fill="#F3E6C8" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          <path d="M128 -30 Q64 -44 0 -32 L0 30 Q64 18 132 30 Z" fill="#FBF1DA" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          <path d="M0 -32 V30" stroke="#B89C6A" strokeWidth={3} />
          <GoldLines x={66} y={-18} w={100} rows={4} gap={12} p={pageR} seed={11} skew={0.5} />
          <GoldLines x={-66} y={-18} w={100} rows={4} gap={12} p={pageL} seed={23} skew={0.5} />
        </g>
        {/* reed pen + inkwell on the desk */}
        <g transform={`translate(1500 ${900}) rotate(${-6 + 3 * Math.sin(t * 1.3)})`}><Art name="reed-pen-inkwell" h={70} ar={AR.pen} /></g>
        {/* book stack beside the desk + two more books dropping on top */}
        <g transform="translate(1790 1000)"><Art name="book-stack-ancient" h={150} ar={AR.stack} /></g>
        {extra.map((e, i) => {
          if (t < e.at - 0.35) return null;
          const yTop = 920 - i * 30;
          const [, y] = move(t, e.at - 0.35, [0, 680], [0, yTop], 0.35, ease.in);
          cueSfx('thump', `c10s4-stack-${i}`, t >= e.at && t < e.at + 0.3, 1790, {at: e.at, hit: 0.02, gain: 0.8});
          return <g key={i} transform={`translate(${1790 + (i ? 6 : -4)} ${y}) rotate(${90 + (i ? -3 : 4)})`}>{bookArt(i + 1)(70)}</g>;
        })}
        {/* the astrolabe pops on the shelf behind */}
        {t >= T.yazid + 0.25 && (() => {
          const q = popRef(pp(t, T.yazid + 0.25, 0.3));
          cueSfx('sparkle', 'c10s4-astro', t >= T.yazid + 0.25 && t < T.yazid + 0.55, 1720, {at: T.yazid + 0.25, hit: 0.125});
          return (
            <g transform={`translate(1700 ${742 + 5 * Math.sin(t * 1.5)}) scale(${q.s})`} opacity={q.o}>
              <circle r={70} fill="#FFC928" opacity={0.18} />
              <Art name="brass-astrolabe" h={110} ar={AR.astrolabe} />
              <Sparkle x={44} y={-40} r={9 + 4 * Math.sin(t * 4)} o={0.9} />
            </g>
          );
        })()}
        {/* the scholars arrive (one holds a book: light rises from its pages on «يقرونها») */}
        {scholarsIn && <Scholar x={s2x} y={1072} s={0.6} t={t} id="c10s4-sc2" pose={t < T.ulama + 0.75 ? 'walk' : 'think'} turban="#EDE6D6" robe="#5E4A6E" rim={GOLD} />}
        {scholarsIn && (
          <g>
            <Scholar x={s1x} y={1076} s={0.62} t={t} id="c10s4-sc1" pose={t < T.ulama + 0.6 ? 'walk' : 'hold'} prop="book" rim={GOLD} />
            {openLight > 0 && (
              <g style={{mixBlendMode: 'screen'}}>
                <LampGlow x={s1x + 26} y={1076 - 0.62 * 150} r={90 * openLight} o={0.9 * openLight} g={g} />
                {[0, 1, 2, 3].map((k) => {
                  const e = ((t - T.yaqra) * 0.7 + k * 0.25) % 1;
                  return <Sparkle key={k} x={s1x + 26 + 20 * Math.sin(k * 2 + t)} y={1076 - 0.62 * 150 - 160 * e} r={6 * (1 - e)} o={openLight * (1 - e)} color="#FFE7A0" />;
                })}
              </g>
            )}
          </g>
        )}
        {/* the translator at the desk (pen in hand) */}
        <Scholar x={1395} y={1078} s={0.64} t={t} id="c10s4-tr" pose={t < T.arabi - 0.1 ? 'idle' : 'talk'} turban="#FFFFFF" robe="#3E5A7A" rim={GOLD} />
      </g>
    </>
  );
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S5 · 672.42 · «جزء كبير من علم العالم وقتها… كان يتجمع في مدينة وحدة» — the Round City drinks the world's knowledge
const R5: [[number, number], [number, number]] = [[-20, 2], [108, 62]];
const P5 = nightProj(R5, 1920, 1080, 0, 0);
const OLD = [...MAP3, 'France', 'Spain', 'Portugal', 'Germany', 'Poland', 'Belarus', 'Austria', 'Switzerland', 'Czechia', 'Slovakia', 'Belgium', 'Netherlands', 'Denmark', 'United Kingdom', 'Ireland', 'Norway', 'Sweden', 'Finland', 'Lithuania', 'Latvia', 'Estonia', 'Slovenia', 'Algeria', 'Morocco', 'W. Sahara', 'Mauritania', 'Mali', 'Niger', 'Nigeria', 'Thailand', 'Vietnam', 'Laos', 'Cambodia', 'Myanmar', 'Sri Lanka', 'Iraq', 'Senegal', 'Burkina Faso', 'Cameroon', 'Central African Rep.', 'S. Sudan', 'Kenya', 'Uganda', 'North Korea', 'South Korea', 'Japan'];
const BAG5 = P5(44.4, 33.3);
const THREADS = Array.from({length: 16}, (_, i) => {
  const a = (i / 16) * Math.PI * 2 + rand(i * 3.3) * 0.3;
  const R = 1250 + 250 * rand(i * 7.1);
  const s: [number, number] = [BAG5[0] + Math.cos(a) * R, BAG5[1] + Math.sin(a) * R * 0.7];
  const c: [number, number] = [BAG5[0] + Math.cos(a + 0.5) * R * 0.45, BAG5[1] + Math.sin(a + 0.5) * R * 0.32];
  return {s, c, d: `M${s[0]} ${s[1]} Q${c[0]} ${c[1]} ${BAG5[0]} ${BAG5[1]}`, delay: rand(i * 5.7) * 0.5};
});
/** the Round City of Baghdad from above: moat, double wall, four gates, roads, the green dome; glow 0..1 */
const RoundCity: React.FC<{x: number; y: number; r: number; glow: number}> = ({x, y, r, glow}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r * 1.08} fill="#2A5E8A" stroke={OUT} strokeWidth={8} />
    <circle r={r} fill="#C9A15E" stroke={OUT} strokeWidth={8} />
    <circle r={r} fill="none" stroke="#FFD25A" strokeWidth={10} opacity={0.5 + 0.5 * glow} />
    <circle r={r * 0.78} fill="#D9B676" stroke={OUT} strokeWidth={6} />
    <circle r={r * 0.78} fill="none" stroke="#FFE38A" strokeWidth={6} opacity={0.4 + 0.6 * glow} />
    {/* rings of houses (dots) */}
    {Array.from({length: 28}, (_, i) => {
      const a = (i / 28) * Math.PI * 2;
      return <rect key={i} x={Math.cos(a) * r * 0.89 - 6} y={Math.sin(a) * r * 0.89 - 6} width={12} height={12} rx={2} fill="#8A6438" transform={`rotate(${(a * 180) / Math.PI} ${Math.cos(a) * r * 0.89} ${Math.sin(a) * r * 0.89})`} />;
    })}
    {/* four roads from the diagonal gates to the centre */}
    {[45, 135, 225, 315].map((deg) => {
      const a = (deg * Math.PI) / 180;
      return (
        <g key={deg}>
          <path d={`M${Math.cos(a) * r * 0.26} ${Math.sin(a) * r * 0.26} L${Math.cos(a) * r * 1.02} ${Math.sin(a) * r * 1.02}`} stroke={OUT} strokeWidth={16} strokeLinecap="round" />
          <path d={`M${Math.cos(a) * r * 0.26} ${Math.sin(a) * r * 0.26} L${Math.cos(a) * r * 1.02} ${Math.sin(a) * r * 1.02}`} stroke="#F3E2B4" strokeWidth={8} strokeLinecap="round" />
          <circle cx={Math.cos(a) * r * 1.02} cy={Math.sin(a) * r * 1.02} r={r * 0.11} fill="#E8B54A" stroke={OUT} strokeWidth={5} />
        </g>
      );
    })}
    <circle r={r * 0.36} fill="#3E7A4E" stroke={OUT} strokeWidth={6} />
    <circle r={r * 0.2} fill="#5FB07A" stroke={OUT} strokeWidth={5} />
    <circle cx={-r * 0.06} cy={-r * 0.07} r={r * 0.07} fill="#BDEBC9" />
  </g>
);
const S5World: React.FC<{t: number; flicker?: number}> = ({t, flicker = 1}) => {
  const g = uid('c10s5', 'g');
  const [bx, by] = BAG5;
  const z = lerp(1.0, 1.12, ease.inOut(pp(t, T.s5, 4.6)));
  const thick = ease.inOut(pp(t, T.ilm - 0.1, 0.8));
  const bright = 0.35 + 0.3 * ease.out(pp(t, T.yatajamma, 0.6)) + 0.35 * ease.out(pp(t, T.madina - 0.08, 0.4));
  const blaze = ease.out(pp(t, T.madina - 0.08, 0.5));
  const gl = bright * flicker;
  return (
    <>
      <defs>
        <GlowDef id={g} color="#FFC928" />
        <radialGradient id={`${g}ray`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform={`translate(${bx} ${by}) scale(1100)`}>
          <stop offset="0" stopColor="#FFE38A" stopOpacity={0.55} />
          <stop offset="1" stopColor="#FFC928" stopOpacity={0} />
        </radialGradient>
      </defs>
      <g transform={`translate(960 600) scale(${z}) translate(${-bx} ${-by})`}>
        <rect x={bx - 2400} y={by - 1600} width={4800} height={3200} fill="#070A1C" />
        <NightMap t={t} id="c10s5m" region={R5} mode="neon" neon="#2E3F86" min={3} areas={[{countries: OLD, fill: '#0E1430'}]} />
        {/* the threads of light (flowing inward), thickening into streams of pages */}
        {THREADS.map((th, i) => {
          const dp = ease.inOut(pp(t, T.juz - 0.1 + th.delay, 0.9));
          if (dp <= 0) return null;
          const w = 3 + 7 * thick;
          return (
            <g key={i} opacity={flicker}>
              <path d={th.d} fill="none" stroke="#FFC928" strokeWidth={w * 3} opacity={0.12} pathLength={1} strokeDasharray={`${dp} 1`} strokeDashoffset={-(1 - dp)} strokeLinecap="round" />
              <path d={th.d} fill="none" stroke="#FFE38A" strokeWidth={w} opacity={0.75} pathLength={1} strokeDasharray={`${dp} 1`} strokeDashoffset={-(1 - dp)} strokeLinecap="round" />
              {/* pages riding the stream */}
              {thick > 0.05 && [0, 1, 2].map((k) => {
                const u = (t * 0.45 + k / 3 + th.delay) % 1;
                const [px, py] = qbez(th.s, th.c, BAG5, u);
                if (u > 0.93) return null;
                return <rect key={k} x={-11} y={-14} width={22} height={28} rx={3} fill="#FBF1DA" stroke={OUT} strokeWidth={3} opacity={thick * (1 - u * 0.4)} transform={`translate(${px} ${py}) rotate(${(i * 37 + t * 90 * (k % 2 ? 1 : -1)) % 360})`} />;
              })}
            </g>
          );
        })}
        {/* the blaze: gold rays from the city */}
        {blaze > 0 && (
          <g opacity={blaze * flicker} style={{mixBlendMode: 'screen'}}>
            {Array.from({length: 18}, (_, i) => {
              const a = (i / 18) * Math.PI * 2 + t * 0.12;
              const w = 0.07;
              return <path key={i} d={`M${bx} ${by} L${bx + Math.cos(a - w) * 1500} ${by + Math.sin(a - w) * 1500} L${bx + Math.cos(a + w) * 1500} ${by + Math.sin(a + w) * 1500} Z`} fill={`url(#${g}ray)`} />;
            })}
          </g>
        )}
        <g style={{mixBlendMode: 'screen'}}>
          <circle cx={bx} cy={by} r={180 + 260 * gl} fill={`url(#${g})`} opacity={0.4 + 0.6 * gl} />
        </g>
        <RoundCity x={bx} y={by} r={118} glow={gl} />
        {t >= T.madina - 0.08 && <RevealRing t={t} at={T.madina - 0.08} x={bx} y={by} r={260} />}
        {[0, 1, 2, 3].map((k) => <Sparkle key={k} x={bx + Math.cos(k * 1.7 + t * 0.6) * 170} y={by + Math.sin(k * 1.7 + t * 0.6) * 130} r={(8 + 6 * Math.sin(t * 3 + k)) * gl} o={0.8 * gl} />)}
      </g>
      <WordPop t={t} id="c10s5-wp" y={150} size={110} right={wpRight(['في', 'مدينة', 'وحدة'], 110)}
        words={[{w: 'في', at: T.fi - 0.05}, {w: 'مدينة', at: T.madina - 0.05}, {w: 'وحدة', at: T.wahda - 0.05, tone: 'gold'}]} />
    </>
  );
};
export const S5: React.FC<{t: number}> = ({t}) => {
  // the threads' soft hum while the knowledge flows in
  cueSfx('low_drone', 'c10s5-hum', t >= T.juz && t < T.juz + 0.3, 960, {at: T.juz, gain: 0.5});
  return <S5World t={t} />;
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S6 · 676.86 · «وبعدين… فبراير سنة 1258» — the city's light flickers twice → flash → the red war sky, the year lands
const FLICK = (e: number) => (e < 0.07 ? 0.25 : e < 0.14 ? 1 : e < 0.22 ? 0.15 : e < 0.3 ? 0.85 : 1 - ease.in(clamp01((e - 0.3) / 0.14)) * 0.9);
const YearTile: React.FC<{t: number; at: number; land: number; from: number; to: number; x: number; y: number; size: number; id: string}> = ({t, at, land, from, to, x, y, size, id}) => {
  if (t < at) return null;
  const q = popRef(pp(t, at, 0.3));
  const k = ease.in(pp(t, at + 0.05, land - at - 0.05));
  const shown = Math.round(from + (to - from) * k);
  cueSfx('pop', `${id}-pop`, t >= at && t < at + 0.3, x, {at, hit: 0.125});
  const w = textWidth(String(to), size) + size * 0.8, h = size * 1.4;
  const lk = t >= land ? popRef(pp(t, land, 0.3)).s : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${q.sx * lk} ${q.sy * lk})`} opacity={q.o}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={size * 0.22} fill={N.badge} stroke={N.gold} strokeWidth={size * 0.045} />
      <GlowText text={String(shown)} x={0} y={size * 0.04} size={size} tone={t >= land ? 'gold' : 'white'} id={`${id}-n`} outline={0.5} />
    </g>
  );
};
export const S6: React.FC<{t: number}> = ({t}) => {
  if (t < T.war) {
    const f = FLICK(t - T.s6);
    return (
      <g transform={pushT(t, T.s5)}>
        <S5World t={t} flicker={f} />
        <rect x={-200} y={-200} width={2320} height={1480} fill="#03020A" opacity={(1 - f) * 0.55} />
      </g>
    );
  }
  return (
    <>
      <g transform={pushT(t, T.war, 960, 470, 0.006)}>
        <WarWorld t={t} id="c10s6w" embers={34} />
      </g>
      <NPill text="فبراير" x={960} y={300} size={60} kind="white" id="c10s6-feb" p={(t - T.feb + 0.1) / 0.3} />
      <YearTile t={t} at={T.feb + 0.12} land={T.y1258} from={1240} to={1258} x={960} y={500} size={170} id="c10s6-yr" />
      <NPill text="بغداد" x={960} y={700} size={60} kind="red" id="c10s6-bag" p={(t - T.baghdadPill) / 0.3} />
      <Flash t={t} at={T.war} strength={0.55} />
    </>
  );
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S7 · 679.92 · «المغول بقيادة هولاكو يدخلون بغداد. أسبوع كامل من القتل والنهب والحرق» — the hall at night-red
const ARCH = 'M812 700 V300 Q818 150 960 96 Q1102 150 1108 300 V700 Z'; // the central arch opening (world)
const RIDERS = [0, 1, 2, 3].map((i) => ({at: T.s7 - 0.1 + i * 0.42, y: 690 + (i % 2) * 8, s: 0.6 - (i % 2) * 0.05}));
export const S7: React.FC<{t: number}> = ({t}) => {
  const g = uid('c10s7', 'g');
  const cam = keyAt(t, [{at: T.s7, cx: 960, cy: 540, z: 1.0}, {at: T.usbu, cx: 945, cy: 505, z: 1.12}, {at: T.end, cx: 930, cy: 500, z: 1.18}], ['cx', 'cy', 'z']);
  // lamps die: left ones on «القتل», the rest on «والحرق»
  const lampOn = (i: number) => {
    const left = i <= 2;
    const at = left ? T.qatl + i * 0.12 : T.harq + (i - 3) * 0.1;
    return 1 - ease.in(pp(t, at, 0.3));
  };
  const dark = 0.25 + 0.2 * ease.inOut(pp(t, T.qatl, 0.6)) + 0.25 * ease.inOut(pp(t, T.harq, 0.6));
  const fire = ease.out(pp(t, T.harq - 0.1, 0.8));
  // the leader reins in at the arch centre on «هولاكو», then they ride in toward us on «بغداد»
  const [lx] = move(t, T.hulagu - 0.85, [1260, 0], [960, 0], 0.8);
  const ride = ease.inOut(pp(t, T.rideIn - 0.1, 2.0));
  const leaderStill = t >= T.hulagu - 0.05 && t < T.rideIn - 0.05;
  const lp = (t - T.hulagu + 0.05) / 0.3;
  cueSfx('whoosh', 'c10s7-ride', t >= T.rideIn && t < T.rideIn + 0.3, 960, {at: T.rideIn, hit: 0.5});
  cueSfx('swish', 'c10s7-puff1', t >= T.qatl && t < T.qatl + 0.3, 600, {at: T.qatl, gain: 0.6});
  return (
    <>
      <defs>
        <GlowDef id={g} />
        <linearGradient id={`${g}sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A0508" /><stop offset="0.6" stopColor="#8A1A18" /><stop offset="1" stopColor="#C2401A" /></linearGradient>
        <clipPath id={`${g}arch`}><path d={ARCH} /></clipPath>
        <radialGradient id={`${g}fire`} cx="0.5" cy="1" r="0.8"><stop offset="0" stopColor="#FF6A2A" stopOpacity={0.75} /><stop offset="1" stopColor="#7A1418" stopOpacity={0} /></radialGradient>
      </defs>
      <g transform={camT(cam.cx, cam.cy, cam.z)}>
        <Plate t={t} name="house-of-wisdom" id="c10s7p" />
        {/* night-red: the courtyard sky through the arch turns blood red; the hall darkens */}
        <path d={ARCH} fill={`url(#${g}sky)`} opacity={0.62} />
        <rect x={0} y={0} width={1920} height={1080} fill="#2A0610" opacity={dark} />
        {/* the riders gallop across the courtyard behind the arch (right → left) */}
        <g clipPath={`url(#${g}arch)`}>
          {RIDERS.map((r, i) => {
            if (i === 0) return null;
            const [x] = move(t, r.at, [1260, 0], [640, 0], 1.25);
            if (t < r.at) return null;
            return <MongolRider key={i} t={t} x={x} y={r.y} s={r.s} id={`c10s7-r${i}`} />;
          })}
          {t < T.rideIn - 0.05 && <MongolRider t={t} x={lx} y={698} s={0.64} id="c10s7-lead" leader still={leaderStill} />}
        </g>
        {/* lamps (glows) that die one by one, with a soft puff of smoke */}
        <g style={{mixBlendMode: 'screen'}}>
          {LAMPS.map(([x, y], i) => <LampGlow key={i} x={x} y={y} r={110} o={0.55 * lampOn(i) * (0.9 + 0.1 * Math.sin(t * 9 + i))} g={g} />)}
        </g>
        {LAMPS.map(([x, y], i) => {
          const at = i <= 2 ? T.qatl + i * 0.12 : T.harq + (i - 3) * 0.1;
          const e = t - at;
          if (e < 0 || e > 1.4) return null;
          return [0, 1, 2].map((k) => <circle key={`${i}-${k}`} cx={x + (k - 1) * 14 + 10 * e} cy={y - 30 - 70 * e - k * 10} r={8 + 16 * e} fill="#6A5A66" opacity={0.3 * (1 - e / 1.4)} />);
        })}
        {/* «والنهب»: books slide off the shelf left of the arch into the dark */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const at = T.nahb - 0.05 + i * 0.07;
          if (t < at) return null;
          const e = t - at;
          const x = 520 + i * 18 + 60 * e, y = 430 + (i % 3) * 80 + 600 * e * e;
          const o = 1 - clamp01((e - 0.5) / 0.4);
          return o > 0 ? <g key={i} transform={`translate(${x} ${y}) rotate(${e * 240 * (i % 2 ? 1 : -1)})`} opacity={o}>{bookArt(i)(48)}</g> : null;
        })}
        {/* «والحرق»: red glow + embers rise from below */}
        {fire > 0 && <rect x={0} y={300} width={1920} height={780} fill={`url(#${g}fire)`} opacity={fire} />}
        {fire > 0 && <g opacity={fire}><PlateFx t={t} kind="embers" density={1.3} seed={9} /></g>}
        <PlateFx t={t} kind="smoke" density={0.7} seed={4} />
      </g>
      {/* the riders coming through the arch toward us (unclipped, in front) */}
      {ride > 0 && ride < 1 && [{dx: 0, s: 1, id: 'lead', leader: true}, {dx: -260, s: 0.85, id: 'a', leader: false}, {dx: 250, s: 0.8, id: 'b', leader: false}].map((r, i) => {
        const k = ride;
        const sc = (0.64 + 0.8 * k) * r.s;
        const x = 960 + r.dx * (0.35 + 1.2 * k);
        const y = 700 + 330 * k;
        const o = (i === 0 ? 1 : clamp01(k / 0.12)) * (1 - clamp01((k - 0.88) / 0.12));
        return <g key={r.id} opacity={o}><MongolRider t={t} x={x} y={y} s={sc} id={`c10s7-in-${r.id}`} leader={r.leader} /></g>;
      })}
      {/* «هولاكو» (red) over the leader, «أسبوع كامل» top right */}
      {t < T.rideIn + 0.1 && (() => {
        const hx = 960 + (lx - Math.min(1920 - 960 / cam.z, Math.max(960 / cam.z, cam.cx))) * cam.z;
        const hy = 540 + (330 - Math.min(1080 - 540 / cam.z, Math.max(540 / cam.z, cam.cy))) * cam.z;
        return <g opacity={outF(t, T.rideIn - 0.1, 0.2)}><NPill text="هولاكو" x={hx} y={hy} size={56} kind="red" id="c10s7-hul" p={lp} /></g>;
      })()}
      <NPill text="أسبوع كامل" x={1500} y={170} size={56} kind="white" id="c10s7-week" p={(t - T.usbu + 0.08) / 0.3} />
    </>
  );
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S8 · 686.36 · ★ THE RIVER OF INK — «…إن الكتب انرمت في نهر دجلة بكميات، لين صار النهر أسود من الحبر»
// the river on bg/tigris-1258.jpg (world coords): it winds from under the city walls down to the front-left
const RIVER = 'M-20 712 L200 690 L600 610 L740 530 L860 478 L1180 470 L1400 490 L1600 570 L1700 690 L1660 790 L1400 890 L960 990 L760 1100 L-20 1100 Z';
type Bk = {at: number; x: number; y: number; from: -1 | 1; tone: number};
const BOOKS8: Bk[] = (() => {
  const L: Bk[] = [
    {at: T.kutub2, x: 430, y: 800, from: -1, tone: 0},
    {at: T.kutub2 + 0.22, x: 1290, y: 600, from: 1, tone: 1},
  ];
  [[620, 900], [1000, 760], [300, 960], [1450, 690]].forEach(([x, y], i) => L.push({at: T.inramat + i * 0.14, x, y, from: x < 900 ? -1 : 1, tone: i + 2}));
  // the RAIN: from both banks
  for (let i = 0; i < 18; i++) {
    const u = rand(i * 4.3 + 1), v = rand(i * 9.7 + 3);
    const y = 560 + 460 * v;
    // keep inside the river: x range depends on y (roughly)
    const xMin = y < 620 ? 900 : y < 760 ? 650 : 60, xMax = y < 620 ? 1500 : y < 860 ? 1560 : 1150;
    const x = xMin + (xMax - xMin) * u;
    L.push({at: T.kammiyat + i * 0.07 + 0.03 * rand(i), x, y, from: x < 900 ? -1 : 1, tone: i % 4});
  }
  return L;
})();
const BEAM_STOP = {x: 860, y: 800};
const sz8 = (y: number) => 0.32 + 0.5 * clamp01((y - 470) / 600);
export const S8: React.FC<{t: number}> = ({t}) => {
  const g = uid('c10s8', 'g');
  const k8 = ease.inOut(pp(t, T.s8, 694.26 - T.s8));
  const camS = camT(lerp(960, 900, k8), lerp(540, 610, k8), lerp(1.0, 1.15, k8));
  const blackK = ease.inOut(pp(t, T.leen - 0.1, T.aswad - T.leen + 0.2));
  const front = lerp(-500, 2300, blackK);
  const darkBeam = 0.38 * ease.inOut(pp(t, T.leen - 0.15, 0.5));
  cueSfx('water', 'c10s8-amb', true, 900, {sustain: true, gain: 0.35});
  BOOKS8.forEach((b, i) => cueSfx('splash', `c10s8-sp-${i}`, t >= b.at && t < b.at + 0.3, b.x, {at: b.at, hit: 0.03, gain: i < 6 ? 1 : 0.7}));
  const FALL = 0.8;

  const scene = (
    <g>
      <Plate t={t} name="tigris-1258" id="c10s8p" />
      <PlateFx t={t} kind="smoke" density={0.8} seed={5} />
      <g clipPath={`url(#${g}riv)`}>
        {/* the moonlit water (blue-brown) laid over the painted black river — the ink takes it back */}
        <path d={RIVER} fill={`url(#${g}wat)`} opacity={0.86} />
        {/* moon shimmer + fire reflections drifting with the current */}
        {Array.from({length: 26}, (_, i) => {
          const y = 500 + 560 * rand(i * 3.1), len = 40 + 90 * rand(i * 7.7);
          const x = ((rand(i * 5.3) * 1900 + t * 22) % 1900) - 40;
          return <path key={i} d={`M${x} ${y} h${len}`} stroke="#CFE2F7" strokeWidth={4} strokeLinecap="round" opacity={0.25 + 0.3 * Math.max(0, Math.sin(t * 2 + i))} />;
        })}
        {[[160, 760], [620, 650], [1090, 520], [1310, 530], [1640, 700]].map(([x, y], i) => (
          <g key={i} opacity={0.55 + 0.25 * Math.sin(t * 6 + i * 2)}>
            {[0, 1, 2, 3].map((k) => <path key={k} d={`M${x - 30 + k * 18 + 6 * noise1(t * 2 + k, i)} ${y + k * 22} h${46 - k * 8}`} stroke="#FF9A3D" strokeWidth={6} strokeLinecap="round" />)}
          </g>
        ))}
        {/* ink clouds blooming from every sunk book, drifting downstream */}
        <g filter={`url(#${g}blur)`}>
          {BOOKS8.map((b, bi) => {
            const e = t - b.at - 0.2;
            if (e <= 0) return null;
            const gr = ease.out(clamp01(e / 3.5)), sz = sz8(b.y);
            return (
              <g key={bi}>
                {Array.from({length: 6}, (_, j) => {
                  const r0 = rand(bi * 31 + j * 7.7), r1 = rand(bi * 13 + j * 3.3);
                  const cx = b.x + (r0 - 0.4) * 300 * gr * sz + 30 * e - 20 * e * (b.y > 800 ? 1 : 0);
                  const cy = b.y + 14 + (r1 - 0.4) * 80 * gr * sz + 8 * noise1(t * 0.3 + j, bi);
                  const rx = (50 + 120 * r1) * (0.3 + gr) * sz * 1.6;
                  return <ellipse key={j} cx={cx} cy={cy} rx={rx} ry={rx * 0.38} fill="#0B0A1C" opacity={clamp01(e / 0.8) * (0.4 + 0.25 * r0)} />;
                })}
              </g>
            );
          })}
        </g>
        {/* the whole river turns to ink: a soft front sweeping downstream */}
        {blackK > 0 && <rect x={-400} y={300} width={2800} height={900} fill="#04030A" opacity={0.97} mask={`url(#${g}front)`} />}
        {/* black water still moves (dull streaks, no glint) */}
        {blackK > 0.2 && Array.from({length: 10}, (_, i) => {
          const y = 520 + 540 * rand(i * 8.3), len = 120 + 160 * rand(i * 5.1);
          const x = ((rand(i * 2.7) * 1900 + t * 30) % 1900) - 60;
          return <path key={i} d={`M${x} ${y} q${len / 2} -5 ${len} 0`} fill="none" stroke="#1E2440" strokeWidth={5} strokeLinecap="round" opacity={0.6 * blackK} />;
        })}
      </g>
      {/* splashes: ripple rings + dark droplets */}
      {BOOKS8.map((b, bi) => {
        const e = t - b.at;
        if (e < 0 || e > 1.8) return null;
        const sz = sz8(b.y);
        return (
          <g key={bi}>
            {[0, 0.4].map((d, k) => {
              const u = clamp01((e - d) / 1.2);
              if (u <= 0 || u >= 1) return null;
              return <ellipse key={k} cx={b.x} cy={b.y + 6} rx={(30 + 190 * ease.out(u)) * sz} ry={(8 + 40 * ease.out(u)) * sz} fill="none" stroke={blackK > 0.6 ? '#4A5478' : '#BFD6EE'} strokeWidth={4.5 * (1 - u)} opacity={0.65 * (1 - u)} />;
            })}
            {e < 0.55 && Array.from({length: 6}, (_, j) => {
              const a = Math.PI * (0.15 + 0.7 * rand(j + bi * 7)), v = 200 + 160 * rand(j * 3 + bi);
              const dx = Math.cos(a) * v * e * (j % 2 ? 1 : -1) * sz, dy = (-Math.sin(a) * v * e + 800 * e * e) * sz;
              return <circle key={j} cx={b.x + dx} cy={b.y + dy} r={(8 + 5 * rand(j)) * sz} fill="#5A7EA6" stroke={OUT} strokeWidth={2.5} opacity={1 - e / 0.55} />;
            })}
          </g>
        );
      })}
      {/* the books: thrown from the banks in an arc, they hit the water and sink (clipped at the surface — nothing drawn under it) */}
      {BOOKS8.map((b, bi) => {
        const e = t - b.at;
        if (e < -FALL || e > 1.4) return null;
        const sz = sz8(b.y), h = 150 * sz;
        let x: number, y: number, rot: number;
        if (e < 0) {
          const u = (e + FALL) / FALL;
          const x0 = b.x - b.from * 420 * sz - b.from * 120, y0 = b.y - 560 * sz - 120;
          x = x0 + (b.x - x0) * ease.out(u);
          y = y0 + (b.y - y0) * ease.in(u) - 160 * sz * Math.sin(Math.PI * u);
          rot = b.from * (-30 + 150 * ease.inOut(u));
        } else {
          x = b.x + 10 * e;
          y = b.y + h * 0.9 * ease.out(clamp01(e / 1.1));
          rot = b.from * 120 + 8 * Math.sin(e * 2);
        }
        return (
          <g key={bi} clipPath={`url(#${g}above-${bi})`}>
            <g transform={`translate(${x} ${y}) rotate(${rot})`}>{bookArt(b.tone)(h)}</g>
          </g>
        );
      })}
    </g>
  );

  return (
    <>
      <defs>
        <clipPath id={`${g}riv`}><path d={RIVER} /></clipPath>
        <linearGradient id={`${g}wat`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#3A5E86" />
          <stop offset="0.5" stopColor="#2C4A6A" />
          <stop offset="1" stopColor="#3A3A4E" />
        </linearGradient>
        <filter id={`${g}blur`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={26} /></filter>
        <filter id={`${g}fb`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={90} /></filter>
        <mask id={`${g}front`} maskUnits="userSpaceOnUse" x={-600} y={0} width={3200} height={1400}>
          <rect x={-600} y={0} width={front + 600} height={1400} fill="#FFFFFF" filter={`url(#${g}fb)`} />
        </mask>
        {BOOKS8.map((b, bi) => (
          <clipPath key={bi} id={`${g}above-${bi}`}><rect x={b.x - 600} y={b.y - 1400} width={1200} height={1400 + 4} /></clipPath>
        ))}
      </defs>
      <g transform={camS}>
        {t < T.leen - 0.2 ? scene : (
          <SearchBeam t={t} id="c10s8-beam" at={T.leen} dark={darkBeam} src={{x: -160, y: -200}} off={694.14}
            path={[
              {at: T.leen, x: 380, y: 930, r: 175},
              {at: T.leen + 0.6, x: 1160, y: 640, r: 160},
              {at: T.aswad - 0.25, x: 640, y: 960, r: 175},
              {at: T.aswad + 0.35, x: BEAM_STOP.x, y: BEAM_STOP.y, r: 185},
            ]}>
            {scene}
          </SearchBeam>
        )}
      </g>
      {/* the certainty note + the river's name */}
      <g opacity={outF(t, T.kammiyat + 0.1)}>
        <NPill text="تنقل بعض الروايات التاريخية" x={960} y={128} size={48} kind="white" id="c10s8-riw" p={(t - T.riwayat + 0.08) / 0.3} />
      </g>
      <g opacity={outF(t, T.aswad - 0.3)}>
        <NPill text="نهر دجلة" x={1180} y={470} size={56} kind="white" id="c10s8-dij" p={(t - T.dijla + 0.08) / 0.3} />
      </g>
    </>
  );
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S9 · 694.26 · «وكم كانت قيمتها؟ ولا أحد يقدر يجاوب» — TWIST: the «؟» takes the board, its podium rises GOLD above all
const BOARD = (board.entries as unknown as (Contender & {twist?: boolean})[]).map((e) => (e.twist ? {...e, color: 'gold' as const} : e));
export const S9: React.FC<{t: number}> = ({t}) => {
  const g = uid('c10s9', 'g');
  // low angle push into the silhouette, then ease back on «يجاوب» to show it towering
  const z = t < T.twist - 0.05 ? lerp(1.04, 1.1, ease.inOut(pp(t, T.s9, T.twist - T.s9))) : moveTo(t, T.twist - 0.05, 1.1, 0.84, 0.7);
  const qGlow = popRef(pp(t, T.qima - 0.05, 0.3));
  const gold = ease.out(pp(t, T.twist, 0.6));
  return (
    <>
      <defs><GlowDef id={g} color="#FFC928" /></defs>
      <NightSky t={t} id="c10s9sky" />
      <g transform={`translate(${70 * ease.inOut(pp(t, T.twist - 0.3, 0.8))} 0) translate(760 836) scale(${z}) translate(-760 -836)`}>
        <g transform={boardCamT(t, {entries: BOARD})}>
          {gold > 0 && <g style={{mixBlendMode: 'screen'}}><circle cx={760} cy={470} r={420 + 120 * gold} fill={`url(#${g})`} opacity={0.75 * gold} /></g>}
          <GridFloor id="c10s9f" t={t} wide />
          <PodiumGame t={t} id="board" entries={BOARD} />
          {/* «قيمتها؟» — the hovering black manuscript's «؟» glows */}
          {t >= T.qima - 0.05 && t < T.twist + 0.35 && (
            <g transform={`translate(760 ${560 + Math.sin(t * 2) * 8}) scale(${qGlow.s})`} opacity={qGlow.o * outF(t, T.twist + 0.1, 0.25)}>
              <GlowText text="؟" x={0} y={0} size={150} tone="gold" id="c10s9-q" />
            </g>
          )}
          {t >= T.twist && (() => {
            // the twist podium, drawn over the board: clearly the tallest (≈ 2× bitcoin's), gold, the real book on it + a big «؟»
            const gr = ease.out(pp(t, T.twist, 0.55));
            const H9 = 370, top = 836 - H9 * gr;
            const bq = popRef(pp(t, T.twist + 0.15, 0.3));
            return (
              <g>
                <Podium x={715} base={836} w={330} h={Math.max(1, H9 * gr)} id="c10s9-gp" color="gold" />
                <g transform={`translate(700 ${top - 80 + 4 * Math.sin(t * 1.4)}) scale(${bq.s})`} opacity={bq.o}>
                  <circle r={150} fill={`url(#${g})`} opacity={0.8} />
                  <Art name="closed-manuscript" h={155} ar={AR.manuscript} />
                </g>
                <RevealRing t={t} at={T.twist + 0.1} x={700} y={top - 80} r={300} boom={false} tail />
                <NPill text="؟" x={700} y={top - 215} size={96} kind="gold" id="c10s9-qp" p={(t - T.twist - 0.35) / 0.3} />
              </g>
            );
          })()}
          {gold > 0 && [0, 1, 2, 3, 4].map((k) => <Sparkle key={k} x={760 + Math.cos(k * 1.3 + t * 0.5) * 200} y={430 + Math.sin(k * 1.3 + t * 0.5) * 150} r={(9 + 6 * Math.sin(t * 3 + k)) * gold} o={0.9 * gold} />)}
        </g>
      </g>
      <Flash t={t} at={T.twist} strength={0.6} />
    </>
  );
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S10 · 697.74 · «لأنك ما تقدر تحط سعر على كتاب… ما تعرف وش مكتوب فيه» — the price tag that stays empty
const BOOKX = 1150, BOOKY = 540;
export const S10: React.FC<{t: number}> = ({t}) => {
  const g = uid('c10s10', 'g');
  const glow = ease.out(pp(t, T.kitab - 0.05, 0.5));
  const crack = ease.out(pp(t, T.taarif - 0.05, 0.6));
  // the tag swings in on its string, tied to the book's top-right corner
  const tagIn = t >= T.tahut - 0.1;
  const tq = popRef(pp(t, T.tahut - 0.1, 0.3));
  const ang = 14 + swingKick(t, T.tahut - 0.1, 22, 4.6, 1.6) + 2 * Math.sin(t * 1.3);
  const pivot = {x: 1395, y: 330};
  const spin = t >= T.sir && t < T.sir + 0.5;
  const qm = popRef(pp(t, T.fih - 0.05, 0.3));
  // the reed pen writes a gold line on the cover; the ink RUNS off in drips
  const penK = ease.inOut(pp(t, T.maktub - 0.1, 0.4));
  const run = pp(t, T.maktub + 0.28, 0.6);
  [0, 1, 2].forEach((k) => cueSfx('tick', `c10s10-tick-${k}`, t >= T.sir + k * 0.13 && t < T.sir + k * 0.13 + 0.2, 1560, {at: T.sir + k * 0.13, gain: 0.7}));
  return (
    <>
      <defs><GlowDef id={g} color="#FFC928" /></defs>
      <Rays t={t} id="c10s10r" x={BOOKX} y={BOOKY} tone="gold" spin={3} />
      <NightSky t={t} id="c10s10sky" />
      {glow > 0 && <g style={{mixBlendMode: 'screen'}}><circle cx={BOOKX} cy={BOOKY} r={440} fill={`url(#${g})`} opacity={0.55 * glow} /></g>}
      {/* the book opens a crack: warm light spills from its page edge */}
      {crack > 0 && (
        <g style={{mixBlendMode: 'screen'}} opacity={crack}>
          <path d={`M${BOOKX + 250} ${BOOKY - 190} L${BOOKX + 720} ${BOOKY - 420} L${BOOKX + 760} ${BOOKY + 260} L${BOOKX + 250} ${BOOKY + 200} Z`} fill="#FFE7A0" opacity={0.22} />
          <path d={`M${BOOKX + 250} ${BOOKY - 190} L${BOOKX + 250} ${BOOKY + 200}`} stroke="#FFF4D6" strokeWidth={10} opacity={0.9} />
        </g>
      )}
      <HeroObject t={t} at={T.s10 - 0.05} src={EL('closed-manuscript')} ar={AR.manuscript} x={BOOKX} y={BOOKY} h={460} glow="#FFC928" enter="pop" id="c10s10-book" />
      {/* gold line written by the reed pen across the cover, then running off in drips */}
      {penK > 0 && (
        <g>
          <path d={`M${BOOKX + 150} ${BOOKY + 40} q-40 -14 -80 0 t-80 0 t-80 0 t-80 0`} fill="none" stroke={GOLD} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`${penK} 1`} opacity={1 - clamp01((run - 0.3) / 0.6)} />
          {run > 0 && [0, 1, 2, 3, 4].map((k) => {
            const x = BOOKX + 130 - k * 64, len = (60 + 90 * rand(k * 3.7)) * ease.in(run);
            return (
              <g key={k} opacity={1 - clamp01((run - 0.6) / 0.4)}>
                <path d={`M${x} ${BOOKY + 44} V${BOOKY + 44 + len}`} stroke={GOLD} strokeWidth={7} strokeLinecap="round" />
                <circle cx={x} cy={BOOKY + 50 + len} r={9} fill={GOLD} stroke={OUT} strokeWidth={2} />
              </g>
            );
          })}
          {penK < 1 && (
            <g transform={`translate(${BOOKX + 150 - 320 * penK} ${BOOKY + 30}) rotate(-35)`}>
              <path d="M0 0 L-12 -150 L12 -150 Z" fill="#C8963A" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
              <path d="M0 0 L-5 -30 L5 -30 Z" fill="#2A140A" />
            </g>
          )}
        </g>
      )}
      {/* the empty price tag on its string */}
      {tagIn && (
        <g transform={`rotate(${ang} ${pivot.x} ${pivot.y})`} opacity={tq.o}>
          <path d={`M${pivot.x} ${pivot.y} L${pivot.x} ${pivot.y + 150}`} stroke={OUT} strokeWidth={10} strokeLinecap="round" />
          <path d={`M${pivot.x} ${pivot.y} L${pivot.x} ${pivot.y + 150}`} stroke="#EADFC4" strokeWidth={5} strokeLinecap="round" />
          <g transform={`translate(${pivot.x} ${pivot.y + 290}) scale(${tq.s})`}>
            <path d="M-110 -120 L-60 -150 H60 L110 -120 V150 Q110 170 90 170 H-90 Q-110 170 -110 150 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={10} strokeLinejoin="round" />
            <circle cx={0} cy={-112} r={14} fill="#1A1238" stroke={OUT} strokeWidth={4} />
            {/* the slots where a price would go: they try to spin, then stay empty */}
            {[-62, 0, 62].map((sx, i) => (
              <g key={i}>
                <rect x={sx - 26} y={-34} width={52} height={76} rx={10} fill="#EDEAF4" stroke="#B8B4CC" strokeWidth={4} />
                {spin && [0, 1, 2].map((k) => {
                  const off = ((t * 900 + k * 40 + i * 23) % 120) - 50;
                  return <rect key={k} x={sx - 16} y={-4 + off} width={32} height={10} rx={5} fill="#9A96B2" opacity={0.6} />;
                })}
              </g>
            ))}
            {t >= T.fih - 0.05 && (
              <g transform={`translate(0 ${10}) scale(${qm.s})`} opacity={qm.o}>
                <rect x={-104} y={-60} width={208} height={120} fill="#FFFFFF" />
                <GlowText text="؟" x={0} y={0} size={130} tone="gold" id="c10s10-q" />
              </g>
            )}
          </g>
        </g>
      )}
    </>
  );
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S11 · 700.74 · «والأغرب؟ إن الضياع كان كامل، لدرجة إن بعض المؤرخين اليوم يتناقشون»
export const S11: React.FC<{t: number}> = ({t}) => {
  const gone = pp(t, T.diya - 0.05, T.kamil - T.diya + 0.5);
  const [mx] = move(t, T.kamil + 0.15, [-220, 0], [600, 0], 1.0);
  const [wx] = move(t, T.s11 + 0.15, [2140, 0], [1330, 0], 1.0);
  const mWalking = t < T.kamil + 1.1, wWalking = t < T.s11 + 1.1;
  cueSfx('footsteps', 'c10s11-steps', t >= T.kamil + 0.15 && t < T.kamil + 1.1, 400, {at: T.kamil + 0.15, gain: 0.6});
  return (
    <>
      <RoomWorld t={t} id="c10s11room" winX={1360} winY={95} />
      <rect x={0} y={0} width={1920} height={1080} fill="#1B2A5A" opacity={0.38} />
      <StoryTable x={960} y={770} w={560}>
        {/* the outline of the lost books: dashes vanish one by one on «الضياع… كامل» */}
        <g transform="translate(960 770)">
          {Array.from({length: 22}, (_, i) => {
            const per = 2 * (300 + 150);
            const u = (i / 22) * per;
            const seg = (a: number) => (a < 300 ? [-150 + a, -150] : a < 450 ? [150, -150 + (a - 300)] : a < 750 ? [150 - (a - 450), 0] : [-150, -(a - 750)]);
            const [x0, y0] = seg(u), [x1, y1] = seg(u + per / 44);
            const vanish = clamp01((gone - rand(i * 3.1) * 0.7) / 0.3);
            return <path key={i} d={`M${x0} ${y0 - 12} L${x1} ${y1 - 12}`} stroke="#57D9FA" strokeWidth={8} strokeLinecap="round" opacity={(1 - vanish) * 0.9} />;
          })}
          <g opacity={1 - clamp01(gone * 1.5)}><GlowText text="؟" x={0} y={-85} size={70} tone="cyan" id="c10s11-qq" /></g>
        </g>
      </StoryTable>
      {t >= T.kamil + 0.1 && <StoryPerson x={mx} y={1010} s={1.08} t={t} id="c10s11-man" role="man" outfit="suit" glasses prop="book" rim={CYAN} pose={mWalking ? 'walk' : t < T.naqash ? 'talk' : 'think'} />}
      {t >= T.s11 + 0.1 && <StoryPerson x={wx} y={1010} s={1.04} t={t} id="c10s11-woman" role="woman" hat="hijab" hatColor="#3A6E8A" body="#5A4A7A" prop="book" rim={CYAN} flip pose={wWalking ? 'walk' : t < T.naqash ? 'think' : 'talk'} />}
      <Bubble t={t} at={T.naqash - 0.05} lines={['؟']} x={780} y={330} tx={660} ty={560} size={74} />
      <Bubble t={t} at={T.naqash + 0.1} lines={['؟']} x={1150} y={290} tx={1270} ty={560} size={120} />
      <WordPop t={t} id="c10s11-wp" y={140} size={90} right={wpRight(['والأغرب؟'], 90)} words={[{w: 'والأغرب؟', at: T.s11, tone: 'gold'}]} out={T.muarrikh - 0.3} />
    </>
  );
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S12 · 705.72 · «بيت الحكمة نفسه، هل كان فعلًا بالحجم اللي نتخيله؟ يعني ضيّعناه لدرجة إننا…»
const HALL = [
  'M-450 240 H450', 'M-450 240 V-40 H450 V240',
  ...[-2, -1, 1, 2].map((i) => `M${i * 170 - 55} 240 V60 Q${i * 170 - 55} -5 ${i * 170} -25 Q${i * 170 + 55} -5 ${i * 170 + 55} 60 V240`),
  'M-75 240 V20 Q-75 -80 0 -110 Q75 -80 75 20 V240',
  'M-200 -40 Q-200 -290 0 -320 Q200 -290 200 -40', 'M0 -320 V-385', 'M-14 -398 a16 16 0 1 0 28 0',
  'M-440 -40 V-250 H-390 V-40', 'M-450 -250 L-415 -300 L-380 -250', 'M390 -40 V-250 H440 V-40', 'M380 -250 L415 -300 L450 -250',
];
export const S12: React.FC<{t: number}> = ({t}) => {
  const g = uid('c10s12', 'g');
  const draw = ease.inOut(pp(t, T.s12 - 0.05, 0.85));
  // the size question: grows, shrinks, then wavers between the two
  let s = 1;
  if (t >= T.hajm - 0.1) s = moveTo(t, T.hajm - 0.1, 1, 1.3, 0.45);
  if (t >= T.natakhayal - 0.1) s = moveTo(t, T.natakhayal - 0.1, 1.3, 0.62, 0.5);
  if (t >= T.natakhayal + 0.45) s = 0.62 + (1.12 - 0.62) * (0.5 - 0.5 * Math.cos((t - T.natakhayal - 0.45) * 3.2));
  // dissolve from the edges into the fog
  const dis = ease.inOut(pp(t, T.dayya - 0.05, T.innana - T.dayya + 0.1));
  const keepR = lerp(1400, 150, dis);
  const fade = 1 - 0.55 * ease.inOut(pp(t, T.innana, 0.4));
  cueSfx('swish', 'c12-draw', t >= T.s12 && t < T.s12 + 0.3, 960, {at: T.s12, gain: 0.6});
  return (
    <>
      <defs>
        <radialGradient id={`${g}k`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF" />
          <stop offset="0.7" stopColor="#FFF" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <mask id={`${g}m`} maskUnits="userSpaceOnUse" x={-200} y={-200} width={2320} height={1480}>
          <circle cx={960} cy={420} r={keepR} fill={`url(#${g}k)`} />
        </mask>
        <mask id={`${g}d`} maskUnits="userSpaceOnUse" x={-1200} y={-1200} width={2400} height={2400}>
          {HALL.map((d, i) => <path key={i} d={d} fill="none" stroke="#FFF" strokeWidth={30} pathLength={1} strokeDasharray={`${draw} 1`} strokeLinecap="round" />)}
        </mask>
      </defs>
      <CloudWorld t={t} id="c10s12c" />
      <g mask={`url(#${g}m)`} opacity={fade}>
        <g transform={`translate(960 ${560 + 8 * Math.sin(t * 1.4)}) scale(${s})`}>
          <g mask={`url(#${g}d)`}>
            {HALL.map((d, i) => <path key={`g${i}`} d={d} fill="none" stroke="#FFC928" strokeWidth={22} opacity={0.25} strokeLinecap="round" />)}
            {HALL.map((d, i) => <path key={i} d={d} fill="none" stroke="#FFD25A" strokeWidth={9} strokeDasharray="26 18" strokeDashoffset={-t * 20} strokeLinecap="round" />)}
          </g>
        </g>
      </g>
      {/* fog drifting over as it dissolves */}
      {dis > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#B9B6D6" opacity={0.18 * dis} />}
      <g opacity={outF(t, T.dayya - 0.1, 0.3)}>
        <NPill text="بيت الحكمة" x={960} y={905} size={56} kind="gold" id="c10s12-p" p={(t - T.hikma2 + 0.08) / 0.3} />
      </g>
      {t >= T.hal - 0.05 && (() => {
        const q = popRef(pp(t, T.hal - 0.05, 0.3));
        return (
          <g transform={`translate(1560 ${360 + 10 * Math.sin(t * 2)}) scale(${q.s})`} opacity={q.o * outF(t, T.innana + 0.2, 0.4)}>
            <GlowText text="؟" x={0} y={0} size={170} tone="gold" id="c10s12-q" />
          </g>
        );
      })()}
    </>
  );
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S13 · 711.20 · «مو متأكدين وش اللي ضيّعناه» — the tag that can't be stamped: the ink runs, only a gold «؟» is left
const TAG = {x: 960, y: 590, s: 0.82, id: 'c10-howtag', str: 150};
export const S13: React.FC<{t: number}> = ({t}) => {
  const at = T.s13 - 0.02, stampAt = T.mutaakkid - 0.05;
  // the same swing LostTag uses, so the overlay stays glued to the tag
  const q = popAt(t, at);
  const ang = 0.9 * Math.sin(t * 1.15 + TAG.id.length) + swingKick(t, at, 12) + swingKick(t, stampAt + 0.1, 4.5, 6);
  const top = -340 - TAG.str;
  const run = pp(t, stampAt + 0.22, 0.9);
  const cover = ease.inOut(pp(t, stampAt + 0.45, 0.5));
  const qm = popRef(pp(t, T.dayya2 - 0.05, 0.3));
  // flies up toward the board (C11 enters on it)
  const flyAt = 712.98;
  const [, fy] = move(t, flyAt, [0, 0], [0, -1250], 0.75, ease.in);
  cueSfx('whoosh', 'c10s13-fly', t >= flyAt && t < flyAt + 0.3, 960, {at: flyAt, hit: 0.4});
  cueSfx('drip', 'c10s13-drip', t >= stampAt + 0.25 && t < stampAt + 0.55, 960, {at: stampAt + 0.25, gain: 0.8});
  return (
    <>
      <Rays t={t} id="c10s13r" x={960} y={560} tone="dark" spin={3} />
      <g transform={`translate(0 ${fy})`}>
        <LostTag t={t} id={TAG.id} x={TAG.x} y={TAG.y} s={TAG.s} at={at} title="بيت الحكمة" titleSize={64} year="1258"
          art={{src: EL('closed-manuscript'), ar: AR.manuscript, h: 170}} stamps={[{text: 'ضايع', tone: 'red', at: stampAt}]} string={TAG.str} />
        {/* overlay in the tag's own frame: the stamp's ink runs down and dissolves; a gold «؟» is left in the slot */}
        {t >= stampAt && (
          <g transform={`translate(${TAG.x} ${TAG.y}) scale(${TAG.s * q.s})`}>
            <g transform={`rotate(${ang} 0 ${top})`}>
              {cover > 0 && <rect x={-178} y={178} width={356} height={124} rx={10} fill="#F3E6C8" opacity={cover} />}
              {run > 0 && [-120, -70, -20, 30, 80, 125].map((x, i) => {
                const len = (90 + 140 * rand(i * 3.3)) * ease.in(run);
                const o = 1 - clamp01((run - 0.75) / 0.25) * 0.6;
                return (
                  <g key={i} opacity={o * (1 - cover * 0.5)}>
                    <path d={`M${x} ${215 + 10 * rand(i)} V${215 + len}`} stroke="#1A0A10" strokeWidth={12} strokeLinecap="round" />
                    <circle cx={x} cy={222 + len} r={11} fill="#1A0A10" />
                  </g>
                );
              })}
              {t >= T.dayya2 - 0.05 && (
                <g transform={`translate(0 240) scale(${qm.s})`} opacity={qm.o}>
                  <GlowText text="؟" x={0} y={0} size={130} tone="gold" id="c10s13-q" />
                </g>
              )}
            </g>
          </g>
        )}
      </g>
    </>
  );
};
