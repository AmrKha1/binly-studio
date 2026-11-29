// Custom shots for C03 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C03 · 109.30–179.30 · «محل عشب صناعي» — the Fortaleza tunnel (Brazil 2005).
import React from 'react';
import {staticFile} from 'remotion';
import {clamp01, ease, lerp, noise1, pushT, rand} from '../../../kit/anim';
import {W, H} from '../../../kit/theme';
import {GlowText, GridFloor, NPill, NightSky, RevealRing, WordPop, YearBadge, textWidth} from '../../../kit/night';
import {CountNumber, Flash, HeroObject, Rays} from '../../../kit/night-fx';
import {PaperMap, ScienceWorld, StoryPerson} from '../../../kit/night-worlds';
import {PlateFx, PlateWorld} from '../../../kit/night-places';
import {MarkPill} from '../../../kit/night-data';
import {Callout} from '../../../kit/night-story';
import {MassGrid, WeighScale} from '../../../kit/night-sci';
import {NightMap, nightProj} from '../../../kit/night-maps';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {CaseFile, TunnelSlice} from '../shared';
import {OUT, fadeOut, popAt} from '../shared/util';

const T = {
  door: 112.32,     // "لأن في ناس قرروا…"
  kasr: 114.22,     // "ما يكسرون باب"
  tilt: 115.46,     // "قرروا يحفرون"
  dig: 116.16,      // "يحفرون"
  brazil: 116.88,   // "البرازيل"
  year: 117.74,     // "سنة 2005"
  fort: 120.34,     // "فورتاليزا"
  open: 121.0,      // "ينفتح"
  jadeed: 121.96,   // "محل جديد"
  bank: 122.92,     // "البنك المركزي" (word 123.16)
  sharika: 124.06,  // "شركة تبيع"
  ushb: 125.02,     // "عشب صناعي"
  hadaiq: 126.36,   // "وتنسّق حدائق"
  lawha: 126.82,    // "لوحة على الباب"
  van: 128.06,      // "وسيارة عليها شعار"
  workers: 129.48,  // "وعمّال داخلين طالعين"
  day: 131.02,      // "طول اليوم"
  turab: 131.99,    // "ومعهم تراب"
  aadi: 132.6,      // "وعادي، شركة حدائق"
  akeed: 134.5,     // "أكيد عندها تراب"
  bas: 135.56,      // "بس التراب ما كان جاي…"
  hadiqa: 137.54,   // "من حديقة"
  crack: 137.98,    // "كان جاي من نفق"
  nafaq: 139.16,    // "نفق"
  months: 139.54,   // "ثلاث شهور وهم يحفرون"
  street: 141.46,   // "تحت الشارع"
  m78: 143.18,      // "طوله 78 متر"
  inside: 144.35,   // the slice opens onto the tunnel plate
  light: 144.97,    // "فيه إضاءة"
  ac: 145.93,       // "وفيه تكييف"
  comfy: 147.52,    // "أريح من بعض البيوت"
  weekend: 149.24,  // "وفي ويكند"
  burst: 150.54,    // "طلعوا من تحت الخزنة"
  took: 151.28,     // "وأخذوا"
  ya3ni: 155.4,     // "يعني"
  taqriban: 155.74, // "تقريباً"
  seventy: 156.38,  // "70"
  dollar: 157.38,   // "دولار"
  note: 157.78,     // "والفلوس كانت أوراق"
  fia: 159.3,       // "فئة 50"
  flip: 159.58,
  wazn: 159.82,     // "وزنها"
  ton: 161.26,      // "3 طن ونص"
  tonLand: 162.0,
  night: 162.24,    // "3 طن ونص فلوس طلعت"
  babMahal: 164.98, // "من باب محل عشب صناعي"
  nobody: 166.44,   // "وما أحد انتبه"
  nobodyPill: 167.2,
  monday0: 167.58,  // "البنك اكتشف"
  found: 168.32,    // "اكتشف"
  monday: 169.2,    // "يوم الاثنين"
  police: 169.94,   // "والشرطة بعدها"
  caught: 170.98,   // "مسكت"
  fifty: 172.1,     // "خمسين متهم"
  file: 172.94,     // "بس كم رجّعوا"
  stolen: 173.66,   // "رجّعوا"
  back20: 175.4,    // "20 مليون ريال"
  most: 176.88,     // "أغلب الثلاثة طن ونص"
};

// ── helpers ─────────────────────────────────────────────────────────────────────────────────────────────────────────
const EL = (n: string) => `ar-biggest-heists/el/${n}.png`;
const STREET = 'ar-biggest-heists/bg/fortaleza-street.jpg';
const TUNNEL = 'ar-biggest-heists/bg/fortaleza-tunnel.jpg';
const RED = '#FF5A6A', CYAN = '#7FD8FF';

/** a generated art image centred at (x, y), h tall */
const Art: React.FC<{name: string; x: number; y: number; h: number; ar: number; flip?: boolean; rot?: number; o?: number}> = ({name, x, y, h, ar, flip, rot = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -1 : 1} 1)`} opacity={o}>
    <image href={staticFile(EL(name))} x={(-h * ar) / 2} y={-h / 2} width={h * ar} height={h} />
  </g>
);

/** reference pop wrapper around (x, y) */
const Pop: React.FC<{t: number; at: number; x: number; y: number; children: React.ReactNode}> = ({t, at, x, y, children}) => {
  const q = popAt(t, at);
  if (q.o <= 0) return null;
  return <g transform={`translate(${x} ${y}) scale(${q.s})`} opacity={q.o}>{children}</g>;
};

type PV = {x: number; y: number; s: number};
/** the exact camera PlateWorld uses → map plate base coords (the plate fitted to 1920×1080) to the screen */
const plateCam = (t: number, at: number, dur: number, from: PV, to: PV) => {
  const k = ease.inOut(clamp01((t - at) / dur));
  const s = lerp(from.s, to.s, k), fx = lerp(from.x, to.x, k), fy = lerp(from.y, to.y, k);
  const w = W * s, h = H * s;
  const left = Math.min(0, Math.max(W - w, W / 2 - fx * w)), top = Math.min(0, Math.max(H - h, H / 2 - fy * h));
  return {s, P: (x: number, y: number): [number, number] => [left + x * s, top + y * s], tr: `translate(${left} ${top}) scale(${s})`};
};

/** soft radial glow */
const Glow: React.FC<{x: number; y: number; r: number; color: string; o: number; id: string}> = ({x, y, r, color, o, id}) => (
  <g opacity={o}>
    <defs>
      <radialGradient id={`c03g-${id}`}>
        <stop offset="0" stopColor={color} stopOpacity={0.9} />
        <stop offset="1" stopColor={color} stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={x} cy={y} r={r} fill={`url(#c03g-${id})`} />
  </g>
);

/** pills that leave: wrap in a fade */
const Fade: React.FC<{t: number; out?: number; children: React.ReactNode}> = ({t, out, children}) => {
  const o = fadeOut(t, out);
  return o <= 0 ? null : <g opacity={o}>{children}</g>;
};

const EARTH = ['#6A4630', '#5A3A28', '#4E3224', '#5E4030', '#43291E', '#3A2419'];

// ── S2 · 112.32 · "ما يكسرون باب… قرروا يحفرون" ─────────────────────────────────────────────────────────────────
export const S2: React.FC<{t: number}> = ({t}) => {
  const tilt = moveTo(t, T.tilt, 0, -820, 0.8);
  // the crowbar swings at the door and stops short (wind-up → swing → dead stop with a small recoil)
  const cbAng = t < T.kasr - 0.25 ? 30 : t < T.kasr + 0.05 ? lerp(30, -38, ease.in(clamp01((t - T.kasr + 0.25) / 0.3))) : -38 + 6 * Math.exp(-(t - T.kasr - 0.05) * 9) * Math.sin((t - T.kasr - 0.05) * 30);
  const cbIn = ease.out(clamp01((t - T.kasr + 0.6) / 0.35));
  const cbOut = ease.in(clamp01((t - T.tilt + 0.5) / 0.3));
  cueSfx('swish', 'c03-crowbar', t >= T.kasr - 0.25 && t < T.kasr, 1600, {at: T.kasr - 0.25, hit: 0.25});
  // the pickaxe: wind-up then a hard strike on «يحفرون»
  const pk = t < T.dig - 0.35 ? 0 : t < T.dig ? ease.out(clamp01((t - T.dig + 0.75) / 0.4)) : 1;
  const pAng = t < T.dig - 0.3 ? 28 : t < T.dig ? lerp(28, -51, ease.in(clamp01((t - T.dig + 0.3) / 0.3))) : -51 + 3 * Math.exp(-(t - T.dig) * 10);
  const hit = t - T.dig;
  const IX = 1180, IY = 1380; // impact point (world)
  return (
    <g transform={pushT(t, T.door, 1180, 540)}>
      <g transform={`translate(0 ${tilt})`}>
        <NightSky t={t} id="c03s2" />
        <GridFloor id="c03s2f" t={t} />
        {/* the ground below the floor: a slab, then earth strata */}
        <rect x={-40} y={1080} width={2000} height={34} fill="#2A1E3A" stroke={OUT} strokeWidth={6} />
        {EARTH.map((c, k) => {
          const yy = 1114 + k * 170;
          const pts = Array.from({length: 13}, (_, i) => `${i * 170 - 40} ${(yy + 14 * noise1(i * 0.9 + k * 3, 7)).toFixed(1)}`);
          return <path key={k} d={`M-40 2200 V${yy} L${pts.join(' L')} L2000 2200 Z`} fill={c} stroke={OUT} strokeWidth={3} strokeOpacity={0.5} />;
        })}
        {Array.from({length: 22}, (_, i) => (
          <ellipse key={i} cx={80 + rand(i * 7.1) * 1760} cy={1160 + rand(i * 3.3 + 1) * 820} rx={14 + rand(i) * 16} ry={10 + rand(i + 4) * 10} fill="#8A6A50" stroke={OUT} strokeWidth={3} opacity={0.85} />
        ))}
        {/* the vault door — the obvious way in */}
        <RevealRing t={t} at={T.door + 0.1} x={1180} y={500} r={300} boom={false} />
        <HeroObject t={t} at={T.door + 0.05} src={EL('vault-door')} ar={1.091} x={1180} y={500} h={560} glow="#9FE6FF" id="c03s2door" />
        {/* the crowbar */}
        {cbIn > 0 && cbOut < 1 && (
          <g transform={`translate(${1760 + 300 * cbOut} ${960 + 200 * cbOut}) rotate(${cbAng})`} opacity={cbIn * (1 - cbOut)}>
            <path d="M0 0 L0 -520 Q0 -600 -60 -610 Q-96 -612 -110 -580" fill="none" stroke={OUT} strokeWidth={34} strokeLinecap="round" />
            <path d="M0 0 L0 -520 Q0 -600 -60 -610 Q-96 -612 -110 -580" fill="none" stroke="#D2363A" strokeWidth={20} strokeLinecap="round" />
            <path d="M-6 -60 L-6 -500" stroke="#FF8A8A" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
          </g>
        )}
        <Fade t={t} out={T.tilt - 0.1}>
          <MarkPill t={t} at={T.kasr + 0.2} text="ما يكسرون باب" x={1230} y={150} size={52} id="c03s2m" />
        </Fade>
        {/* the pickaxe strikes the earth */}
        {pk > 0 && (
          <g transform={`translate(${IX + 250} ${IY + 260}) rotate(${pAng})`} opacity={pk}>
            <path d="M0 0 L0 -340" stroke={OUT} strokeWidth={30} strokeLinecap="round" />
            <path d="M0 0 L0 -340" stroke="#B07A44" strokeWidth={18} strokeLinecap="round" />
            <path d="M-150 -300 Q0 -390 150 -300 L130 -320 Q0 -372 -130 -320 Z" fill="#C9D0DE" stroke={OUT} strokeWidth={10} strokeLinejoin="round" />
            <rect x={-26} y={-370} width={52} height={60} rx={10} fill="#6E7890" stroke={OUT} strokeWidth={8} />
          </g>
        )}
        {hit >= 0 && (
          <g>
            <path d={`M${IX} ${IY} l-60 40 l-30 70 M${IX} ${IY} l70 30 l40 60 M${IX} ${IY} l-10 -60`} fill="none" stroke="#1A0E0A" strokeWidth={8} strokeLinecap="round" opacity={clamp01(hit / 0.1)} />
            {Array.from({length: 16}, (_, i) => {
              const a = -Math.PI / 2 + (rand(i * 3.7) - 0.5) * 2.6, v = 380 + rand(i * 5.1) * 420, u = Math.min(hit, 1.2);
              const px = IX + Math.cos(a) * v * u, py = IY + Math.sin(a) * v * u + 900 * u * u;
              return <circle key={i} cx={px} cy={py} r={8 + rand(i) * 14} fill={i % 3 ? '#7A5236' : '#A07450'} stroke={OUT} strokeWidth={3} opacity={1 - clamp01((hit - 0.6) / 0.6)} />;
            })}
          </g>
        )}
      </g>
    </g>
  );
};

// ── S3 · 116.88 · "البرازيل، سنة 2005 … فورتاليزا" ──────────────────────────────────────────────────────────────
const SA = ['Argentina', 'Chile', 'Peru', 'Bolivia', 'Paraguay', 'Uruguay', 'Colombia', 'Venezuela', 'Ecuador', 'Guyana', 'Suriname'];
export const S3: React.FC<{t: number}> = ({t}) => {
  const MX = 460, MY = 30, MW = 1000, MH = 1020;
  const proj = nightProj('south-america', MW, MH, MX, MY);
  const [bx, by] = proj(-52, -11);
  const [fx, fy] = proj(-38.54, -3.72);
  const z = moveTo(t, T.fort - 0.45, 1, 1.35, 0.9);
  const cx = moveTo(t, T.fort - 0.45, 960, fx - 120, 0.9), cy = moveTo(t, T.fort - 0.45, 540, fy + 140, 0.9);
  const pinY = moveTo(t, T.fort, fy - 220, fy, 0.35, ease.out);
  return (
    <g>
      <PaperMap t={t} id="c03s3p" />
      <g transform={`translate(960 540) scale(${z}) translate(${-cx} ${-cy})`}>
        <NightMap t={t} id="c03s3m" region="south-america" x={MX} y={MY} w={MW} h={MH} areas={[
          {countries: SA, fill: '#EFE4CC'},
          {countries: ['Brazil'], fill: '#EFE4CC'},
          {countries: ['Brazil'], fill: '#3FB55A', at: T.brazil - 0.05, spread: [-52, -11], dur: 0.9, outline: '#BFF5C8'},
        ]} />
        <Fade t={t} out={T.fort - 0.3}>
          <NPill text="البرازيل" x={bx} y={by} size={56} kind="white" id="c03s3b" p={(t - T.brazil - 0.2) / 0.3} />
        </Fade>
        {t >= T.fort && (
          <g>
            <RevealRing t={t} at={T.fort + 0.3} x={fx} y={fy} r={110} boom={false} />
            <g transform={`translate(${fx} ${pinY})`}>
              <path d="M0 0 C-14 -34 -40 -50 -40 -78 A40 40 0 1 1 40 -78 C40 -50 14 -34 0 0 Z" fill="#FCC018" stroke={OUT} strokeWidth={7} />
              <circle cx={0} cy={-80} r={15} fill={OUT} />
            </g>
            <NPill text="فورتاليزا" x={fx - 150} y={fy + 70} size={48} kind="white" id="c03s3f" p={(t - T.fort - 0.15) / 0.3} />
          </g>
        )}
      </g>
      <YearBadge t={t} at={T.year} year={2005} from={1983} x={1610} y={220} id="c03s3y" />
    </g>
  );
};

// ── the garden shop on the Fortaleza street plate (plate base coords: door x 433–549, y 470–823) ───────────────
const DOOR = {x: 491, l: 433, r: 549, top: 470, bot: 823};

/** a potted plant (base coords, feet at y) */
const Pot: React.FC<{x: number; y: number; s?: number; k?: number}> = ({x, y, s = 1, k = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 0, 1].map((i) => <ellipse key={i} cx={i * 18} cy={-70 - (i === 0 ? 14 : 0)} rx={20} ry={36} fill={k % 2 ? '#3FAE4A' : '#2E9A40'} stroke={OUT} strokeWidth={4} transform={`rotate(${i * 28} ${i * 18} -40)`} />)}
    <path d="M-30 -40 H30 L22 0 H-22 Z" fill="#D9743A" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-34} y={-46} width={68} height={12} rx={4} fill="#E8884A" stroke={OUT} strokeWidth={4} />
  </g>
);

// S4 · 121.00 · "ينفتح محل جديد قريب من فرع البنك المركزي. شركة تبيع عشب صناعي وتنسّق حدائق."
export const S4: React.FC<{t: number}> = ({t}) => {
  const cam = plateCam(t, T.open, 5.8, {x: 0.5, y: 0.5, s: 1.06}, {x: 0.42, y: 0.56, s: 1.17});
  const shut = ease.inOut(clamp01((t - T.open) / 0.7));
  cueSfx('swoosh', 'c03-shutter', t >= T.open && t < T.open + 0.3, 500, {at: T.open, hit: 0.3});
  const rollX = moveTo(t, T.sharika, DOOR.r + 20, 880, 0.8, ease.out);
  const rollP = clamp01((t - T.sharika) / 0.15);
  cueSfx('swish', 'c03-roll', t >= T.sharika && t < T.sharika + 0.3, 700, {at: T.sharika, hit: 0.2});
  const [jx, jy] = cam.P(DOOR.x, 410);
  const [sx, sy] = cam.P(470, 300);
  [0, 1, 2].forEach((i) => cueSfx('pop', `c03-pot${i}`, t >= T.hadaiq + i * 0.12 && t < T.hadaiq + i * 0.12 + 0.3, 1000, {at: T.hadaiq + i * 0.12, hit: 0.125}));
  const [bkx, bky] = cam.P(1560, 420);
  return (
    <g>
      <PlateWorld t={t} src={STREET} id="c03s4" at={T.open} dur={5.8} from={{x: 0.5, y: 0.5, s: 1.06}} to={{x: 0.42, y: 0.56, s: 1.17}} look="natural" />
      <g transform={cam.tr}>
        {/* the roller shutter rolls up */}
        {shut < 1 && (
          <g>
            <rect x={DOOR.l} y={DOOR.top} width={DOOR.r - DOOR.l} height={(DOOR.bot - DOOR.top) * (1 - shut)} fill="#9AA4B8" stroke={OUT} strokeWidth={4} />
            {Array.from({length: 14}, (_, i) => {
              const yy = DOOR.top + 12 + i * 25;
              return yy < DOOR.top + (DOOR.bot - DOOR.top) * (1 - shut) - 4 ? <line key={i} x1={DOOR.l + 4} x2={DOOR.r - 4} y1={yy} y2={yy} stroke="#6E7890" strokeWidth={4} /> : null;
            })}
          </g>
        )}
        <rect x={DOOR.l - 8} y={DOOR.top - 22} width={DOOR.r - DOOR.l + 16} height={24} rx={8} fill="#6E7890" stroke={OUT} strokeWidth={4} />
        {/* the turf unrolls out of the door */}
        {rollP > 0 && (
          <g opacity={rollP}>
            <rect x={DOOR.r - 10} y={838} width={Math.max(0, rollX - DOOR.r + 10)} height={34} rx={6} fill="#3FAE4A" stroke={OUT} strokeWidth={4} />
            {Array.from({length: Math.max(0, Math.floor((rollX - DOOR.r) / 16))}, (_, i) => <path key={i} d={`M${DOOR.r + i * 16} 840 l4 -9 l4 9`} fill="#2E9A40" stroke="#2E9A40" strokeWidth={2} />)}
            <Art name="artificial-grass-roll" x={rollX + 10} y={826} h={96} ar={1.082} rot={(rollX - DOOR.r) * 0.6} />
          </g>
        )}
        {/* new plants pop by the door */}
        {[[950, 868, 0], [1020, 884, 1], [1090, 900, 2]].map(([px, py, i]) => (
          <Pop key={i} t={t} at={T.hadaiq + i * 0.12} x={px} y={py}><Pot x={0} y={0} s={0.9} k={i} /></Pop>
        ))}
      </g>
      <PlateFx t={t} kind="dust" density={0.5} seed={3} />
      <Glow x={jx} y={jy} r={150} color="#FFE08A" o={0.6 * clamp01((t - T.jadeed) / 0.3) * fadeOut(t, T.sharika - 0.2)} id="s4j" />
      <Fade t={t} out={T.sharika - 0.1}>
        <NPill text="جديد" x={jx} y={jy} size={52} kind="gold" id="c03s4n" p={(t - T.jadeed) / 0.3} />
      </Fade>
      <Fade t={t} out={T.ushb - 0.1}>
        <Callout t={t} at={T.bank} x={bkx} y={bky} lx={bkx - 90} ly={170} text="البنك المركزي" kind="cyan" size={50} id="c03s4c" />
      </Fade>
      <NPill text="عشب صناعي" x={sx} y={sy} size={52} kind="white" id="c03s4u" p={(t - T.ushb) / 0.3} />
    </g>
  );
};

/** the leaf-logo van (base coords, wheels on y) */
const Van: React.FC<{x: number; y: number; t: number; roll: number; night?: boolean}> = ({x, y, roll}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={4} rx={200} ry={18} fill="#000" opacity={0.25} />
    <path d="M-190 -20 V-150 Q-190 -170 -170 -170 H60 L130 -100 H180 Q195 -100 195 -85 V-20 Z" fill="#F4F1E6" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <path d="M68 -160 L122 -104 H68 Z" fill="#8FD3F0" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-190} y={-60} width={385} height={18} fill="#2FA84F" stroke={OUT} strokeWidth={4} />
    {/* leaf logo */}
    <g transform="translate(-70 -112)">
      <circle r={34} fill="#FFFFFF" stroke="#2E5A2A" strokeWidth={5} />
      <path d="M-16 14 Q-18 -18 16 -20 Q18 12 -16 14 Z" fill="#3FAE4A" stroke="#1E4A1E" strokeWidth={4} />
      <path d="M-14 12 L10 -14" stroke="#1E4A1E" strokeWidth={3} />
    </g>
    {[-120, 120].map((wx) => (
      <g key={wx} transform={`translate(${wx} -18) rotate(${roll})`}>
        <circle r={32} fill="#24222E" stroke={OUT} strokeWidth={6} />
        <circle r={13} fill="#C9D0DE" />
        <line x1={-13} x2={13} y1={0} y2={0} stroke={OUT} strokeWidth={4} />
      </g>
    ))}
  </g>
);

// S5 · 126.82 · "لوحة على الباب، وسيارة عليها شعار، وعمّال داخلين طالعين طول اليوم…"
export const S5: React.FC<{t: number}> = ({t}) => {
  const from = {x: 0.3, y: 0.62, s: 1.34}, to = {x: 0.34, y: 0.62, s: 1.44};
  const cam = plateCam(t, T.lawha, 5, from, to);
  const sw = t < T.lawha + 0.05 ? 0 : 14 * Math.exp(-(t - T.lawha) * 1.6) * Math.cos((t - T.lawha) * 7);
  const [vx] = move(t, T.van - 0.1, [1900, 0], [1030, 0], 1.0, ease.out);
  cueSfx('whoosh', 'c03-van', t >= T.van && t < T.van + 0.3, 1400, {at: T.van, hit: 0.5});
  const shadow = moveTo(t, T.day, -700, 2300, 1.6);
  const dusk = clamp01((t - T.day) / 0.7);
  [0, 1, 2].forEach((i) => cueSfx('pop', `c03-wk${i}`, t >= T.workers + i * 0.14 && t < T.workers + i * 0.14 + 0.3, 800, {at: T.workers + i * 0.14, hit: 0.125}));
  return (
    <g>
      <PlateWorld t={t} src={STREET} id="c03s5" at={T.lawha} dur={5} from={from} to={to} look="natural" />
      <g transform={cam.tr}>
        {/* the shop sign swings in above the door */}
        <Pop t={t} at={T.lawha + 0.05} x={DOOR.x} y={392}>
          <g transform={`rotate(${sw})`}>
            <line x1={-50} y1={-34} x2={-50} y2={0} stroke={OUT} strokeWidth={5} />
            <line x1={50} y1={-34} x2={50} y2={0} stroke={OUT} strokeWidth={5} />
            <rect x={-80} y={0} width={160} height={70} rx={12} fill="#2E7A3A" stroke={OUT} strokeWidth={6} />
            <path d="M-26 52 Q-30 6 28 12 Q30 50 -26 52 Z" fill="#7CE07C" stroke={OUT} strokeWidth={4} />
            <path d="M-22 48 L18 18" stroke={OUT} strokeWidth={3} />
          </g>
        </Pop>
        {/* the workers come and go (door ↔ van) */}
        {[0, 1, 2].map((i) => {
          const at = T.workers + i * 0.14;
          if (t < at) return null;
          const ph = (t - at) * 0.9 + i * 2.1;
          const u = 0.5 - 0.5 * Math.cos(ph);
          const out = Math.sin(ph) > 0;
          const wx = lerp(DOOR.x + 40, 860, u), wy = lerp(842, 980, u);
          const q = popAt(t, at);
          return (
            <g key={i} transform={`translate(${wx} ${wy}) scale(${q.s}) translate(${-wx} ${-wy})`} opacity={q.o}>
              <StoryPerson x={wx} y={wy} s={0.5} t={t} role="worker" hat="cap" outfit="overalls" pose="walk" flip={!out} id={`c03s5w${i}`} />
              {out && <ellipse cx={wx} cy={wy - 175} rx={30} ry={22} fill="#7A5236" stroke={OUT} strokeWidth={4} />}
            </g>
          );
        })}
        {t >= T.van - 0.1 && <Van x={vx} y={1000} t={t} roll={-(vx - 1030) * 0.35} />}
        {/* time passes: a long shadow sweeps across the street */}
        {t >= T.day && <path d={`M${shadow} 0 L${shadow + 380} 0 L${shadow - 120} 1080 L${shadow - 500} 1080 Z`} fill="#2A1840" opacity={0.18} />}
      </g>
      <rect x={0} y={0} width={W} height={H} fill="#FF8A3D" opacity={0.12 * dusk} />
      <PlateFx t={t} kind="dust" density={0.5} seed={5} />
    </g>
  );
};

// S6 · 131.76 · "ومعهم تراب. وعادي، شركة حدائق، أكيد عندها تراب."
const S6CAM = {from: {x: 0.25, y: 0.72, s: 2.0}, to: {x: 0.24, y: 0.73, s: 2.1}};
const barrowAt = (t: number) => move(t, T.bas - 3.7, [DOOR.x + 40, 888], [330, 905], 1.0);
export const S6: React.FC<{t: number}> = ({t}) => {
  const cam = plateCam(t, T.bas - 3.8, 3.8, S6CAM.from, S6CAM.to);
  const [bx, by] = barrowAt(t);
  cueSfx('swish', 'c03-barrow', t >= T.turab - 0.2 && t < T.turab + 0.1, 800, {at: T.turab - 0.2, hit: 0.3});
  const [tx, ty] = cam.P(bx, by - 120);
  // the passer-by: walks in, shrugs, nods, walks back out
  const [px] = move(t, T.turab - 0.4, [-160, 0], [360, 0], 0.9, ease.out);
  const leave = moveTo(t, T.akeed + 0.45, 0, -620, 0.9, ease.in);
  const pose = t < T.aadi - 0.1 ? 'walk' : t < T.aadi + 1.0 ? 'up' : t < T.akeed + 0.45 ? 'idle' : 'walk';
  const nod = t > T.akeed && t < T.akeed + 0.5 ? Math.sin((t - T.akeed) * Math.PI * 4) * 8 : 0;
  return (
    <g>
      <PlateWorld t={t} src={STREET} id="c03s6" at={T.bas - 3.8} dur={3.8} from={S6CAM.from} to={S6CAM.to} look="natural" />
      <g transform={cam.tr}>
        <ellipse cx={bx} cy={by + 70} rx={110} ry={14} fill="#000" opacity={0.25} />
        <Art name="dirt-wheelbarrow" x={bx} y={by} h={150} ar={1.202} />
        <StoryPerson x={bx + 120} y={by + 76} s={0.5} t={t} role="worker" hat="cap" outfit="overalls" pose="walk" flip id="c03s6w" />
      </g>
      <g transform={`translate(${px + leave} ${nod})`}>
        <StoryPerson x={0} y={1100} s={1.0} t={t} role="man" rim={CYAN} pose={pose} flip={t > T.akeed + 0.45} id="c03s6p" />
      </g>
      <Fade t={t} out={T.akeed - 0.15}>
        <NPill text="تراب" x={tx} y={ty} size={56} kind="white" id="c03s6t" p={(t - T.turab) / 0.3} />
      </Fade>
      <MarkPill t={t} at={T.akeed} text="أكيد عندها تراب" x={1000} y={150} mark="check" size={52} id="c03s6m" />
    </g>
  );
};

// S7 · 135.56 · "بس التراب ما كان جاي من حديقة. كان جاي من نفق."
export const S7: React.FC<{t: number}> = ({t}) => {
  const from = {x: 0.24, y: 0.73, s: 2.1}, to = {x: 0.25, y: 0.76, s: 2.5};
  const cam = plateCam(t, T.bas, 3.9, from, to);
  const [bx, by] = barrowAt(t);
  const HX = DOOR.x, HY = 842; // the hole on the threshold
  const cr = clamp01((t - T.crack) / 0.45);
  const hole = ease.out(clamp01((t - T.crack - 0.25) / 0.55));
  cueSfx('rumble', 'c03-crack', t >= T.crack && t < T.crack + 0.3, 600, {at: T.crack, hit: 0.2});
  const shk = t > T.crack && t < T.crack + 0.8 ? (1 - (t - T.crack) / 0.8) * 7 : 0;
  const sink = moveTo(t, T.nafaq + 0.05, 0, 1, 0.5, ease.in);
  return (
    <g transform={`translate(${noise1(t * 30, 3) * shk} ${noise1(t * 30, 9) * shk})`}>
      <g transform={`translate(960 ${540 - 160 * sink}) scale(${1 + 0.35 * sink}) translate(-960 -540)`}>
        <PlateWorld t={t} src={STREET} id="c03s7" at={T.bas} dur={3.9} from={from} to={to} look="natural" />
        <g transform={cam.tr}>
          {/* the dirt trail leads back inside */}
          {Array.from({length: 9}, (_, i) => {
            const u = i / 8;
            const at = T.bas + 0.15 + i * 0.1;
            const q = popAt(t, at);
            return q.o > 0 ? <ellipse key={i} cx={lerp(bx + 40, HX, u)} cy={lerp(by + 68, HY - 6, u) + (i % 2 ? 5 : -5)} rx={10 * q.s} ry={6 * q.s} fill="#6A4630" stroke={OUT} strokeWidth={2} /> : null;
          })}
          <ellipse cx={bx} cy={by + 70} rx={110} ry={14} fill="#000" opacity={0.25} />
          <Art name="dirt-wheelbarrow" x={bx} y={by} h={150} ar={1.202} />
          {/* the floor cracks open */}
          {cr > 0 && [[-70, -6, -40, 10], [64, 4, 30, -8], [-30, 14, -90, 22], [40, -10, 92, -16]].map(([dx, dy, ex, ey], i) => (
            <path key={i} d={`M${HX} ${HY} L${HX + dx * 0.6} ${HY + dy} L${HX + dx + ex * 0.2} ${HY + ey}`} fill="none" stroke="#1A0E0A" strokeWidth={5} strokeLinecap="round" strokeDasharray={200} strokeDashoffset={200 * (1 - cr)} />
          ))}
          {hole > 0 && (
            <g>
              <ellipse cx={HX} cy={HY} rx={78 * hole} ry={22 * hole} fill="#6A4630" stroke={OUT} strokeWidth={4} />
              <ellipse cx={HX} cy={HY + 2} rx={64 * hole} ry={16 * hole} fill="#0A0608" />
            </g>
          )}
        </g>
        <rect x={0} y={0} width={W} height={H} fill="#05010F" opacity={0.45 * sink} />
      </g>
      <Fade t={t} out={T.crack + 0.6}>
        <MarkPill t={t} at={T.hadiqa} text="حديقة" x={1060} y={160} size={56} id="c03s7m" />
      </Fade>
      <WordPop t={t} id="c03s7w" y={300} size={150} right={960 + textWidth('نفق', 150) / 2} words={[{w: 'نفق', at: T.nafaq, tone: 'red', enter: 'pop'}]} />
    </g>
  );
};

// ── S8 ★ · 139.54 · "ثلاث شهور وهم يحفرون تحت الشارع. نفق طوله 78 متر، فيه إضاءة، وفيه تكييف. يعني النفق أريح من بعض البيوت." ──
const TS = {x: 960, y: 440, s: 0.94};
const BULBS: [number, number][] = [[1310, 8], [1210, 77], [1115, 143], [1024, 191], [926, 230], [848, 254], [778, 263]];
export const S8: React.FC<{t: number}> = ({t}) => {
  // camera: the wide cross-section → pushes into the tunnel → the inside (the painted tunnel plate)
  const z = moveTo(t, T.months, 1, 1.08, 4.0) * moveTo(t, 143.75, 1, 2.7, 0.75, ease.in);
  const [fx, fy] = move(t, 143.75, [960, 540], [TS.x + 15 * TS.s, TS.y + 385 * TS.s], 0.75);
  const inO = ease.out(clamp01((t - T.inside) / 0.35));
  const settle = 1 + 0.22 * (1 - ease.out(clamp01((t - T.inside) / 0.55)));
  const pc = {from: {x: 0.5, y: 0.5, s: 1.04}, to: {x: 0.5, y: 0.53, s: 1.15}};
  const cam = plateCam(t, T.inside, 4.6, pc.from, pc.to);
  const dark = 0.84 * (1 - ease.inOut(clamp01((t - T.light) / 0.8)));
  const cool = clamp01((t - T.ac - 0.3) / 0.5);
  const lean = ease.inOut(clamp01((t - T.comfy + 0.25) / 0.6));
  cueSfx('toggle', 'c03-ac', t >= T.ac && t < T.ac + 0.3, 1500, {at: T.ac, hit: 0.03});
  // calendar pages tear: three months
  const pages = [139.75, 140.35, 140.95];
  pages.forEach((pa, i) => cueSfx('page', `c03-page${i}`, t >= pa && t < pa + 0.3, 905, {at: pa, hit: 0.1}));
  const streetGlow = clamp01((t - T.street) / 0.3) * fadeOut(t, 143.6, 0.3);
  return (
    <g>
      {/* the cross-section */}
      {inO < 1 && (
        <g transform={`translate(960 540) scale(${z}) translate(${-fx} ${-fy})`}>
          <NightSky t={t} id="c03s8s" />
          <rect x={TS.x - 850 * TS.s} y={TS.y - 8} width={1700 * TS.s} height={60} rx={10} fill="#FFD45A" opacity={0.45 * streetGlow} style={{filter: 'blur(14px)'}} />
          <TunnelSlice t={t} id="c03s8t" x={TS.x} y={TS.y} s={TS.s} digAt={T.months} digDur={2.3} measure={{label: '78 متر', at: T.m78}} />
          <rect x={TS.x - 850 * TS.s} y={TS.y} width={1700 * TS.s} height={42} fill="#FFE08A" opacity={0.3 * streetGlow} />
        </g>
      )}
      {/* the pills on the wide shot */}
      {t < 143.8 && (
        <g>
          <Fade t={t} out={T.street - 0.15}>
            <Pop t={t} at={T.months + 0.05} x={905} y={290}>
              <rect x={-58} y={-56} width={116} height={112} rx={14} fill="#FBF7EE" stroke={OUT} strokeWidth={6} />
              <rect x={-58} y={-56} width={116} height={34} rx={12} fill="#E23A4E" stroke={OUT} strokeWidth={6} />
              {pages.map((pa, i) => {
                const u = clamp01((t - pa) / 0.4);
                if (t < pa || u >= 1) return null;
                return <rect key={i} x={-52} y={-20 + 300 * u * u} width={104} height={70} rx={8} fill="#FFFFFF" stroke={OUT} strokeWidth={4} opacity={1 - u} transform={`rotate(${40 * u} 0 ${-20 + 300 * u * u})`} />;
              })}
            </Pop>
            <NPill text="ثلاث شهور" x={905} y={150} size={52} kind="white" id="c03s8m" p={(t - T.months - 0.1) / 0.3} />
          </Fade>
          <Fade t={t} out={143.6}>
            <NPill text="تحت الشارع" x={905} y={360} size={52} kind="white" id="c03s8st" p={(t - T.street) / 0.3} />
          </Fade>
        </g>
      )}
      {/* inside: the tunnel plate, dark until the bulbs come on */}
      {inO > 0 && (
        <g opacity={inO} transform={`translate(960 600) scale(${settle}) translate(-960 -600)`}>
          <PlateWorld t={t} src={TUNNEL} id="c03s8p" at={T.inside} dur={4.6} from={pc.from} to={pc.to} look="natural" />
          <rect x={0} y={0} width={W} height={H} fill="#05010F" opacity={dark} />
          {BULBS.map(([bx, by], i) => {
            const at = T.light + i * 0.11;
            cueSfx('click', `c03-bulb${i}`, t >= at && t < at + 0.3, 900 + i * 60, {at, hit: 0.02});
            if (t < at) return null;
            const [sx, sy] = cam.P(bx, by);
            const k = clamp01((t - at) / 0.12);
            return <Glow key={i} x={sx} y={sy} r={(150 + 60 * (1 - k)) * cam.s} color="#FFD27A" o={k * (0.85 + 0.15 * Math.sin(t * 7 + i))} id={`b${i}`} />;
          })}
          {/* the AC: cool air puffs out of the duct */}
          {cool > 0 && (
            <g>
              <rect x={0} y={0} width={W} height={H} fill="#6FD8FF" opacity={0.08 * cool} />
              {Array.from({length: 10}, (_, i) => {
                const ph = ((t * 0.7 + i / 10) % 1 + 1) % 1;
                const [ax, ay] = cam.P(lerp(1700, 1060, (i % 5) / 4) - ph * 260, lerp(300, 540, (i % 5) / 4) + 40 + ph * 220);
                return <path key={i} d={`M${ax - 40} ${ay} q20 -16 40 0 t40 0 t40 0`} fill="none" stroke="#BFF6FF" strokeWidth={7} strokeLinecap="round" opacity={cool * Math.sin(ph * Math.PI) * 0.9} />;
              })}
            </g>
          )}
          {/* a worker leans back in the cool air */}
          <g transform={`rotate(${-13 * lean} 560 1060)`}>
            <StoryPerson x={560} y={1060} s={1.05} t={t} role="worker" hat="cap" outfit="overalls" pose={lean > 0.3 ? 'up' : 'idle'} prop={lean > 0.3 ? 'none' : 'pickaxe'} id="c03s8w" />
          </g>
          {lean > 0 && Array.from({length: 4}, (_, i) => {
            const ph = ((t * 0.8 + i / 4) % 1 + 1) % 1;
            return <path key={i} d={`M${360 + i * 110} ${620 - ph * 80} q18 -12 36 0 t36 0`} fill="none" stroke="#BFF6FF" strokeWidth={6} strokeLinecap="round" opacity={lean * Math.sin(ph * Math.PI)} />;
          })}
        </g>
      )}
      <MarkPill t={t} at={T.comfy} text="أريح من بعض البيوت" x={1130} y={160} mark="check" size={56} id="c03s8ok" />
    </g>
  );
};

// ── the vault (S9 night · S14 Monday) ─────────────────────────────────────────────────────────────────────────────
const HOLE = {x: 1000, y: 890};
const VaultRoom: React.FC<{t: number; id: string; open: number; morning?: boolean}> = ({t, id, open, morning}) => (
  <g>
    <defs>
      <linearGradient id={`c03v-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={morning ? '#5A6684' : '#38415E'} /><stop offset="1" stopColor={morning ? '#3A4462' : '#232A44'} /></linearGradient>
      <linearGradient id={`c03vf-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4A5170" /><stop offset="1" stopColor="#2A2F48" /></linearGradient>
    </defs>
    <rect x={0} y={0} width={W} height={760} fill={`url(#c03v-${id})`} />
    {/* walls of steel deposit boxes */}
    {Array.from({length: 6}, (_, r) => Array.from({length: 14}, (_, c) => {
      const x = 40 + c * 132, y = 60 + r * 108;
      return (
        <g key={`${r}-${c}`}>
          <rect x={x} y={y} width={120} height={96} rx={6} fill={(r + c) % 3 ? '#8E98AE' : '#7A849C'} stroke={OUT} strokeWidth={4} />
          <rect x={x + 10} y={y + 8} width={100} height={8} rx={4} fill="#FFFFFF" opacity={0.3} />
          <circle cx={x + 60} cy={y + 54} r={9} fill="#C9A24A" stroke={OUT} strokeWidth={3} />
        </g>
      );
    }))}
    <rect x={0} y={740} width={W} height={24} fill="#1A1E30" />
    {/* the tiled floor */}
    <rect x={0} y={760} width={W} height={320} fill={`url(#c03vf-${id})`} />
    {Array.from({length: 13}, (_, i) => <line key={i} x1={960 + (i - 6) * 170} y1={760} x2={960 + (i - 6) * 420} y2={1080} stroke={OUT} strokeWidth={3} opacity={0.5} />)}
    {[800, 860, 940, 1040].map((y) => <line key={y} x1={0} x2={W} y1={y} y2={y} stroke={OUT} strokeWidth={3} opacity={0.5} />)}
    {open > 0 && (
      <g>
        <ellipse cx={HOLE.x} cy={HOLE.y} rx={200 * open} ry={62 * open} fill="#5A3A28" stroke={OUT} strokeWidth={6} />
        <ellipse cx={HOLE.x} cy={HOLE.y + 4} rx={172 * open} ry={48 * open} fill="#07040A" />
        {[[-210, 20, 30], [190, -10, -20], [-120, 60, 50], [140, 56, -40]].map(([dx, dy, r], i) => (
          <rect key={i} x={HOLE.x + dx * open - 30} y={HOLE.y + dy * open - 14} width={60} height={28} rx={4} fill="#4A5170" stroke={OUT} strokeWidth={4} transform={`rotate(${r} ${HOLE.x + dx * open} ${HOLE.y + dy * open})`} opacity={open} />
        ))}
      </g>
    )}
    <Glow x={960} y={300} r={700} color={morning ? '#FFE8B0' : '#9FB4FF'} o={morning ? 0.2 : 0.12} id={`amb-${id}`} />
  </g>
);

// S9 · 148.96 · "وفي ويكند، طلعوا من تحت الخزنة، وأخذوا…"
export const S9: React.FC<{t: number}> = ({t}) => {
  const b = t - T.burst;
  const open = ease.out(clamp01(b / 0.35));
  cueSfx('rumble', 'c03-s9rum', t >= T.burst - 0.4 && t < T.burst - 0.1, 1000, {at: T.burst - 0.4, hit: 0.3});
  const rise = moveTo(t, T.burst + 0.15, 0, 1, 0.45, ease.out);
  return (
    <g transform={pushT(t, 148.96, HOLE.x, 700)}>
      <VaultRoom t={t} id="s9" open={open} />
      <Art name="safe-deposit-box" x={1560} y={560} h={300} ar={1.181} />
      {/* the cash bales waiting on the floor, then slide into the hole */}
      {[[430, 800], [680, 830], [1470, 820]].map(([x0, y0], i) => {
        const at = T.took + i * 0.2;
        const [x, y] = move(t, at, [x0, y0], [HOLE.x, HOLE.y + 10], 0.5, ease.in);
        const k = ease.in(clamp01((t - at) / 0.5));
        cueSfx('swoosh', `c03-bale${i}`, t >= at && t < at + 0.3, x0, {at, hit: 0.35});
        return k < 1 ? <Art key={i} name="cash-bales" x={x} y={y - 120 * (1 - k)} h={260 * (1 - 0.7 * k)} ar={0.92} o={1 - clamp01((k - 0.8) / 0.2)} /> : null;
      })}
      {/* a digger rises out of the hole with a torch */}
      {rise > 0 && (
        <g>
          <defs><clipPath id="c03s9c"><rect x={0} y={0} width={W} height={HOLE.y + 8} /></clipPath></defs>
          <path d={`M${HOLE.x + 40} ${HOLE.y - 150 * rise} L${HOLE.x - 260 + 40 * Math.sin(t * 1.3)} 0 L${HOLE.x + 260 + 40 * Math.sin(t * 1.3)} 0 Z`} fill="#FFE8A0" opacity={0.22 * rise} />
          <g clipPath="url(#c03s9c)">
            <StoryPerson x={HOLE.x} y={HOLE.y + 260 - 200 * rise} s={0.7} t={t} role="worker" hat="cap" outfit="overalls" pose="up" id="c03s9w" />
          </g>
        </g>
      )}
      {/* tiles burst up */}
      {b >= 0 && b < 1.4 && Array.from({length: 12}, (_, i) => {
        const a = -Math.PI / 2 + (rand(i * 2.3) - 0.5) * 2.2, v = 600 + rand(i * 4.1) * 500;
        const px = HOLE.x + Math.cos(a) * v * b, py = HOLE.y + Math.sin(a) * v * b + 1300 * b * b;
        return <rect key={i} x={px - 34} y={py - 16} width={68} height={32} rx={4} fill="#4A5170" stroke={OUT} strokeWidth={4} transform={`rotate(${b * 400 * (i % 2 ? 1 : -1)} ${px} ${py})`} opacity={1 - clamp01((b - 1) / 0.4)} />;
      })}
      <NPill text="ويكند" x={960} y={120} size={52} kind="grey" id="c03s9n" p={(t - T.weekend) / 0.3} />
    </g>
  );
};

// S11 · 155.40 · "يعني تقريباً 70 مليون دولار"
export const S11: React.FC<{t: number}> = ({t}) => {
  const k = ease.inOut(clamp01((t - T.ya3ni) / 0.4));
  const [vx, vy] = move(t, T.ya3ni, [960, 790], [1250, 210], 0.4);
  const line = 'تقريباً 70 مليون دولار';
  cueSfx('pop', 'c03-approx', t >= T.taqriban && t < T.taqriban + 0.3, 1250, {at: T.taqriban, hit: 0.125});
  return (
    <g>
      <NightSky t={t} id="c03s11" />
      <Rays t={t} id="c03s11r" tone="gold" x={1250} y={560} />
      <GridFloor id="c03s11f" t={t} />
      {/* «164 مليون» from the hero shot shrinks into a pill */}
      {k < 1 && (
        <g transform={`translate(${vx} ${vy}) scale(${lerp(1, 0.4, k)})`} opacity={1 - clamp01((k - 0.75) / 0.25)}>
          <GlowText text="164 مليون" x={0} y={0} size={150} tone="white" id="c03s11v" />
        </g>
      )}
      <NPill text="164 مليون ريال" x={1250} y={210} size={52} kind="white" id="c03s11p" p={(t - T.ya3ni - 0.3) / 0.3} />
      <Pop t={t} at={T.taqriban} x={1250} y={370}>
        <GlowText text="≈" x={0} y={0} size={130} tone="white" id="c03s11a" />
      </Pop>
      <CountNumber t={t} at={T.seventy - 0.1} value="70 مليون $" x={1250} y={590} size={150} dur={1.1} id="c03s11c" />
      <WordPop t={t} id="c03s11w" y={850} size={76} right={1250 + textWidth(line, 76) / 2 + 20}
        words={[{w: 'تقريباً', at: T.taqriban}, {w: '70', at: T.seventy}, {w: 'مليون', at: 156.8}, {w: 'دولار', at: T.dollar}]} />
    </g>
  );
};

// S12 · 157.78 · "والفلوس كانت أوراق فئة 50، وزنها حوالي 3 طن ونص."
const Note50: React.FC<{w: number; back?: boolean}> = ({w, back}) => {
  const h = w * 0.48;
  return (
    <g>
      <rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} rx={w * 0.04} fill="#000" opacity={0.3} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.04} fill={back ? '#C9844A' : '#D99A55'} stroke={OUT} strokeWidth={w * 0.012} />
      <rect x={-w / 2 + w * 0.05} y={-h / 2 + h * 0.1} width={w * 0.9} height={h * 0.8} rx={w * 0.03} fill="none" stroke="#FBE3B8" strokeWidth={w * 0.008} />
      <circle cx={back ? w * 0.2 : -w * 0.2} cy={0} r={h * 0.3} fill="#F2C88E" stroke="#7A4A20" strokeWidth={w * 0.008} />
      <path d={`M${back ? w * 0.2 : -w * 0.2} ${h * 0.18} q${-h * 0.2} ${-h * 0.25} 0 ${-h * 0.4} q${h * 0.2} ${h * 0.15} 0 ${h * 0.4} Z`} fill="#B07A44" stroke="#7A4A20" strokeWidth={w * 0.006} />
      <text x={back ? -w * 0.22 : w * 0.24} y={h * 0.02} fontSize={h * 0.5} fontWeight={900} textAnchor="middle" dominantBaseline="central" fill="#5A2E10" style={{fontFamily: 'Poppins, sans-serif'}}>50</text>
      <rect x={-w / 2 + w * 0.06} y={-h / 2 + h * 0.06} width={w * 0.5} height={h * 0.05} rx={h * 0.025} fill="#FFFFFF" opacity={0.35} />
    </g>
  );
};
export const S12: React.FC<{t: number}> = ({t}) => {
  // the one note: floats in, flips on «فئة 50», then shrinks into the pile
  const fl = clamp01((t - T.flip) / 0.35);
  const sx = Math.cos(Math.PI * ease.inOut(fl));
  cueSfx('swish', 'c03-flip', t >= T.flip && t < T.flip + 0.3, 960, {at: T.flip, hit: 0.15});
  const [nx, ny] = move(t, T.wazn, [960, 300], [960, 395], 0.45, ease.in);
  const ns = moveTo(t, T.wazn, 1, 0.08, 0.45, ease.in);
  const nq = popAt(t, T.note + 0.05);
  const COLS = 20, ROWS = 10;
  cueSfx('swish', 'c03-note', t >= T.note && t < T.note + 0.3, 960, {at: T.note + 0.05, hit: 0.125});
  const n = 1 + Math.round(2 * ease.out(clamp01((t - T.ton) / 0.6)));
  const press = t > T.ton ? 10 * Math.exp(-(t - T.ton) * 5) * Math.sin((t - T.ton) * 18) : 0;
  return (
    <g transform={pushT(t, T.note, 960, 600)}>
      <ScienceWorld t={t} id="c03s12" />
      <g transform={`translate(0 ${press})`}>
        <WeighScale t={t} at={T.note} x={960} y={930} w={1000} value={t < T.ton ? '' : String(n)} count={false} />
        <MassGrid t={t} at={T.note + 0.15} x={960} y={548} w={1000} h={340} cols={COLS} rows={ROWS} dur={3.6} node={(i) => {
          const r = Math.floor(i / COLS), c = i % COLS;
          if (Math.abs(c + 0.5 - COLS / 2) / (COLS / 2) > (r + 1.2) / ROWS) return null;
          return (
            <g transform={`rotate(${(rand(i) - 0.5) * 16})`}>
              <rect x={-24} y={-13} width={48} height={26} rx={4} fill={i % 3 ? '#D99A55' : '#C9844A'} stroke={OUT} strokeWidth={3} />
              <circle cx={-8} cy={0} r={6} fill="#F2C88E" />
            </g>
          );
        }} />
      </g>
      {ns > 0.09 && (
        <g transform={`translate(${nx} ${ny + Math.sin(t * 1.6) * 8 * (1 - fl)}) scale(${ns * nq.s * Math.max(0.04, Math.abs(sx))} ${ns * nq.s}) rotate(${-4})`} opacity={nq.o}>
          <Note50 w={620} back={sx < 0} />
        </g>
      )}
      <Fade t={t} out={T.ton - 0.15}>
        <NPill text="فئة 50" x={960} y={96} size={56} kind="white" id="c03s12f" p={(t - T.fia) / 0.3} />
      </Fade>
      <NPill text="3 طن ونص" x={960} y={100} size={64} kind="gold" id="c03s12t" p={(t - T.ton) / 0.3} />
    </g>
  );
};

/** a wheelbarrow of cash hidden under turf (base coords, wheel on y) */
const TurfBarrow: React.FC<{x: number; y: number; roll: number; k?: number}> = ({x, y, roll, k = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <ellipse cx={0} cy={6} rx={110} ry={12} fill="#000" opacity={0.3} />
    <path d="M-120 -96 L-190 -150" stroke={OUT} strokeWidth={16} strokeLinecap="round" />
    <path d="M-120 -96 L-190 -150" stroke="#8A5A34" strokeWidth={8} strokeLinecap="round" />
    <path d="M-110 -110 H100 L70 -40 H-80 Z" fill="#C2272D" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    {/* cash peeking out under the turf */}
    <rect x={-70} y={-140} width={46} height={24} rx={3} fill="#D99A55" stroke={OUT} strokeWidth={3} transform="rotate(-12 -47 -128)" />
    <rect x={30} y={-138} width={46} height={24} rx={3} fill="#C9844A" stroke={OUT} strokeWidth={3} transform="rotate(14 53 -126)" />
    <path d="M-118 -106 Q-110 -160 0 -162 Q110 -160 110 -106 Z" fill="#3FAE4A" stroke={OUT} strokeWidth={6} />
    {Array.from({length: 8}, (_, i) => <path key={i} d={`M${-92 + i * 26} -150 l5 -12 l5 12`} fill="#2E9A40" stroke="#1E6A2A" strokeWidth={2} />)}
    <path d="M60 -40 L80 0" stroke={OUT} strokeWidth={8} />
    <g transform={`translate(80 -22) rotate(${roll})`}>
      <circle r={26} fill="#24222E" stroke={OUT} strokeWidth={6} />
      <line x1={-20} x2={20} y1={0} y2={0} stroke="#C9D0DE" strokeWidth={4} />
    </g>
  </g>
);

// S13 · 162.24 · "3 طن ونص فلوس طلعت من باب محل عشب صناعي… وما أحد انتبه."
export const S13: React.FC<{t: number}> = ({t}) => {
  const from = {x: 0.42, y: 0.7, s: 1.5}, to = {x: 0.52, y: 0.68, s: 1.5};
  const cam = plateCam(t, T.night, 2.6, from, to);
  const doorGlow = clamp01((t - T.babMahal) / 0.3);
  const [dx, dy] = cam.P(DOOR.x, 600);
  const [gx, gy] = cam.P(1470, 560);
  const [lx, ly] = cam.P(1149, 205);
  return (
    <g>
      <PlateWorld t={t} src={STREET} id="c03s13" at={T.night} dur={2.6} from={from} to={to} look="night" grade={0.3} />
      <rect x={0} y={0} width={W} height={H} fill="#3A2A6A" opacity={0.12} />
      <Glow x={lx} y={ly} r={260} color="#FFD27A" o={0.55} id="lamp" />
      <g transform={cam.tr}>
        {/* the doorway: warm light from inside */}
        <rect x={DOOR.l} y={DOOR.top} width={DOOR.r - DOOR.l} height={DOOR.bot - DOOR.top} fill="#FFC46A" opacity={0.25 + 0.35 * doorGlow} />
        {/* barrows of cash under turf roll out, one after another */}
        {[0, 1, 2].map((i) => {
          const at = T.night + 0.1 + i * 1.15;
          if (t < at) return null;
          const [x, y] = move(t, at, [DOOR.x + 40, 880], [[1440, 1000], [1060, 990], [680, 980]][i] as [number, number], 1.7, ease.inOut);
          cueSfx('swish', `c03-tb${i}`, t >= at + 0.3 && t < at + 0.6, 900, {at: at + 0.3, hit: 0.3});
          return (
            <g key={i} opacity={clamp01((t - at) / 0.25)}>
              <StoryPerson x={x - 180} y={y + 4} s={0.75} t={t} role="worker" hat="cap" outfit="overalls" pose={t < at + 1.6 ? "walk" : "idle"} id={`c03s13w${i}`} />
              <TurfBarrow x={x} y={y} k={1.05} roll={(x - DOOR.x) * 0.8} />
            </g>
          );
        })}
        {/* the bank guard dozes by the door across the street */}
        <g transform={`rotate(${-6 + Math.sin(t * 1.4) * 1.5} 1470 790)`}>
          <StoryPerson x={1470} y={790} s={0.6} t={t} role="police" rim={CYAN} pose="idle" flip id="c03s13g" />
        </g>
        {t >= T.nobody && Array.from({length: 3}, (_, i) => {
          const ph = (((t - T.nobody) * 0.7 + i / 3) % 1 + 1) % 1;
          return <circle key={i} cx={1500 + ph * 60 + i * 6} cy={560 - ph * 130} r={8 + ph * 14} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={Math.sin(ph * Math.PI)} />;
        })}
      </g>
      <Glow x={gx} y={gy + 120} r={220} color={CYAN} o={0.35 * clamp01((t - T.nobody) / 0.4)} id="guard" />
      <Fade t={t} out={T.nobody - 0.1}>
        <Callout t={t} at={T.babMahal} x={Math.max(110, dx)} y={dy} lx={Math.max(560, dx + 260)} ly={170} text="محل عشب صناعي" kind="white" size={50} id="c03s13c" />
      </Fade>
      <NPill text="ما أحد انتبه" x={Math.min(1640, gx - 40)} y={170} size={52} kind="grey" id="c03s13n" p={(t - T.nobodyPill) / 0.3} />
    </g>
  );
};

// S14 · 167.58 · "البنك اكتشف السرقة يوم الاثنين."
export const S14: React.FC<{t: number}> = ({t}) => {
  const [bx] = move(t, T.monday0, [120, 0], [640, 0], 0.7, ease.out);
  const shock = t >= T.found;
  const alarm = clamp01((t - T.found) / 0.2);
  const ang = (t - T.found) * 260;
  return (
    <g transform={pushT(t, T.monday0, HOLE.x, 760)}>
      <VaultRoom t={t} id="s14" open={1} morning />
      {/* the vault door stands open on the left, morning light pours in */}
      <path d="M0 140 L260 220 L260 1080 L0 1080 Z" fill="#FFE8B0" opacity={0.18} />
      <Art name="vault-door" x={120} y={520} h={540} ar={1.091} />
      {/* the siren */}
      <g transform="translate(1660 120)">
        {alarm > 0 && [0, 180].map((o) => (
          <path key={o} d="M0 0 L900 -160 L900 160 Z" fill="#FF3B4A" opacity={0.22 * alarm} transform={`rotate(${ang + o})`} />
        ))}
        <rect x={-60} y={10} width={120} height={30} rx={8} fill="#3A3428" stroke={OUT} strokeWidth={6} />
        <path d="M-50 12 Q-50 -60 0 -62 Q50 -60 50 12 Z" fill={alarm > 0 && Math.sin(t * 16) > 0 ? '#FF5A6A' : '#B0283A'} stroke={OUT} strokeWidth={6} />
        <rect x={-28} y={-44} width={14} height={40} rx={7} fill="#FFFFFF" opacity={0.5} />
      </g>
      <rect x={0} y={0} width={W} height={H} fill="#FF2A3A" opacity={alarm * (0.06 + 0.06 * Math.sin(t * 9))} />
      <StoryPerson x={bx} y={1060} s={0.95} t={t} role="banker" rim={CYAN} pose={shock ? 'shock' : 'walk'} id="c03s14b" />
      <NPill text="يوم الاثنين" x={1200} y={170} size={56} kind="white" id="c03s14n" p={(t - T.monday) / 0.3} />
    </g>
  );
};

// S15 · 169.94 · "والشرطة بعدها مسكت أكثر من خمسين متهم."
const SUSPECT_BODY = ['#5A5F7A', '#7A3F48', '#3F5A7A', '#6A5A3A', '#4A4A5A', '#7A4A6A', '#3A6A5A'];
export const S15: React.FC<{t: number}> = ({t}) => {
  cueSfx('pop', 'c03-suspects', t >= T.caught && t < T.caught + 0.3, 960, {at: T.caught, hit: 0.125});
  const rows = [{n: 9, y: 690, s: 0.46, x0: 470, x1: 1450}, {n: 7, y: 840, s: 0.56, x0: 560, x1: 1360}];
  return (
    <g transform={pushT(t, T.police, 960, 560)}>
      <rect x={0} y={0} width={W} height={H} fill="#141C46" />
      <rect x={300} y={160} width={1320} height={760} fill="#1C2A5E" stroke={OUT} strokeWidth={8} />
      {Array.from({length: 11}, (_, i) => <line key={i} x1={300} x2={1620} y1={220 + i * 64} y2={220 + i * 64} stroke="#BFD0FF" strokeWidth={i % 2 ? 2 : 5} opacity={i % 2 ? 0.25 : 0.5} />)}
      <Glow x={960} y={300} r={620} color="#9FB4FF" o={0.18} id="lineup" />
      {rows.map((r, ri) => Array.from({length: r.n}, (_, i) => {
        const x = lerp(r.x0, r.x1, i / (r.n - 1));
        const at = T.caught + ri * 0.12 + Math.abs(i - (r.n - 1) / 2) * 0.06;
        const q = popAt(t, at);
        if (q.o <= 0) return null;
        return (
          <g key={`${ri}-${i}`} transform={`translate(${x} ${r.y}) scale(${q.s}) translate(${-x} ${-r.y})`} opacity={q.o}>
            <StoryPerson x={x} y={r.y} s={r.s} t={t} role="man" rim={RED} body={SUSPECT_BODY[(i + ri * 3) % SUSPECT_BODY.length]} hat={(i + ri) % 4 === 0 ? 'cap' : (i + ri) % 5 === 2 ? 'hood' : 'none'} id={`c03s15s${ri}-${i}`} />
          </g>
        );
      }))}
      <StoryPerson x={300} y={1100} s={1.05} t={t} role="police" rim={CYAN} pose="hold" id="c03s15p1" />
      <StoryPerson x={1620} y={1100} s={1.05} t={t} role="police" rim={CYAN} pose="point" flip id="c03s15p2" />
      <NPill text="أكثر من خمسين متهم" x={960} y={95} size={52} kind="red" id="c03s15n" p={(t - T.fifty) / 0.3} />
      <Flash t={t} at={T.fifty} strength={0.3} />
      <Flash t={t} at={T.fifty + 0.4} strength={0.22} />
    </g>
  );
};

// S16 · 172.94 · "بس كم رجّعوا من الفلوس؟ حوالي 20 مليون ريال بس. أغلب الثلاثة طن ونص…"
export const S16: React.FC<{t: number}> = ({t}) => (
  <g>
    <NightSky t={t} id="c03s16" />
    <Rays t={t} id="c03s16r" tone="dark" x={960} y={540} />
    <g transform={pushT(t, T.file, 960, 600)}>
      <CaseFile t={t} at={T.file} x={960} y={575} w={1180} h={780} id="c03s16f" place="فورتاليزا" year="2005"
        art={{src: EL('cash-bales'), ar: 0.92, glow: '#9FE6FF'}}
        meter={{stolen: {label: '164 مليون', at: T.stolen, kind: 'white'}, back: {label: '20 مليون ريال', frac: 0.12, at: T.back20, kind: 'green'}, gone: {at: T.most, tone: 'dark', mark: '؟'}}} />
    </g>
  </g>
);

