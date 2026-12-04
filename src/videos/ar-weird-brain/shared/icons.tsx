/**
 * BRAIN_ICONS — code-drawn fallbacks (night-object recipe: thick dark outline, flat fills, one highlight) for every
 * Flow object the ar-weird-brain pieces use, so nothing waits for the art. Each is `(s) => SVG` drawn inside a circle of
 * diameter s centred at 0,0. Keys = the art names (public/ar-weird-brain/el/<name>.png) + the board's code draws
 * ("bubble-sin", "moon", "heart"). <ArtIcon> shows the real art when its file exists, else the code draw.
 * Props ArtIcon: {name | src, s, x?, y?, glow?} (glow = a soft halo in that colour).
 * Origin: ar-weird-brain (2026-12-04).
 */
import React from 'react';
import {nightFont} from '../../../kit/night';
import {artFile, artName, OUT} from './util';

type Draw = (s: number) => React.ReactNode;
const sc = (s: number, el: React.ReactNode) => <g transform={`scale(${s / 150})`}>{el}</g>;
const hl = (d: string, w = 6) => <path d={d} fill="none" stroke="#FFFFFF" strokeWidth={w} strokeLinecap="round" opacity={0.55} />;

/** a glossy brain (scalloped outline, a fissure from the top, gyri), ≈ 310 × 240 at h = 240 — the board's code
 *  fallback for `glowing-brain` */
export const drawBrain = (h: number, c1 = '#F9B4E6', c2 = '#B45CE6', line = '#7A2CA4') => {
  const k = h / 240;
  // scalloped outline: 18 bumps around a squashed oval (flatter bottom)
  const N = 18, rx = 150, ry = 116;
  const pt = (a: number, m = 1): [number, number] => {
    const y = Math.sin(a) * ry * m;
    return [Math.cos(a) * rx * m, y > 0 ? y * 0.8 : y];
  };
  let d = '';
  for (let i = 0; i < N; i++) {
    const a0 = -Math.PI / 2 + (i / N) * Math.PI * 2, a1 = -Math.PI / 2 + ((i + 1) / N) * Math.PI * 2, am = (a0 + a1) / 2;
    const p0 = pt(a0), p1 = pt(a1), c = pt(am, 1.13);
    d += (i === 0 ? `M${p0[0].toFixed(1)} ${p0[1].toFixed(1)}` : '') + ` Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`;
  }
  d += ' Z';
  const gyri = [
    'M-118 -46 q14 -22 32 -8 t32 -8 t26 4', 'M-96 -88 q16 -16 32 -2 t34 -6', 'M-130 6 q16 -18 34 -4 t34 -6 t32 6',
    'M-104 56 q14 -14 30 -4 t32 -4', 'M-62 -14 q10 14 26 4', 'M-40 84 q12 -10 26 0',
  ];
  return (
    <g transform={`scale(${k})`}>
      <defs>
        <linearGradient id="wbBrainG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} /></linearGradient>
      </defs>
      <path d={d} fill="url(#wbBrainG)" stroke={OUT} strokeWidth={10} strokeLinejoin="round" />
      {[1, -1].map((sd) => (
        <g key={sd} transform={`scale(${sd} 1)`}>
          {gyri.map((g, i) => <path key={i} d={g} fill="none" stroke={line} strokeWidth={7} strokeLinecap="round" opacity={0.7} />)}
        </g>
      ))}
      <path d="M0 -128 Q-10 -96 2 -70 Q12 -44 -2 -18 Q-8 0 0 14" fill="none" stroke={OUT} strokeWidth={9} strokeLinecap="round" />
      <path d="M-116 -66 Q-96 -104 -46 -114" fill="none" stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" opacity={0.7} />
      <path d="M44 -110 Q76 -102 98 -84" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.45} />
    </g>
  );
};

const openDoor: Draw = (s) => sc(s, (
  <g>
    <rect x={-40} y={-64} width={80} height={128} rx={6} fill="#FFD27A" stroke={OUT} strokeWidth={7} />
    <rect x={-40} y={-64} width={80} height={128} rx={6} fill="#FFF1C2" opacity={0.6} />
    <path d="M-40 -64 L-6 -52 L-6 74 L-40 64 Z" fill="#B8743A" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <circle cx={-14} cy={6} r={5} fill="#FFE07A" stroke={OUT} strokeWidth={3} />
    <path d="M-30 -48 L-30 40" stroke="#FFFFFF" strokeWidth={5} opacity={0.35} strokeLinecap="round" />
    <path d="M-6 66 L60 80 L40 64 Z" fill="#FFE7A0" opacity={0.6} />
  </g>
));
const bubbleSin: Draw = (s) => sc(s, (
  <g>
    <path d="M-62 -48 Q-62 -66 -44 -66 H44 Q62 -66 62 -48 V20 Q62 38 44 38 H-6 L-34 62 L-28 38 H-44 Q-62 38 -62 20 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <text x={14} y={-14} fontSize={62} fontWeight={800} fontFamily={nightFont()} textAnchor="middle" dominantBaseline="central" fill="#0E8C7A">س</text>
    {[-40, -26, -12].map((xx) => <circle key={xx} cx={xx} cy={-4} r={5} fill="#0E8C7A" />)}
  </g>
));
const headphones: Draw = (s) => sc(s, (
  <g>
    <path d="M-50 20 V-6 A50 50 0 0 1 50 -6 V20" fill="none" stroke={OUT} strokeWidth={20} strokeLinecap="round" />
    <path d="M-50 20 V-6 A50 50 0 0 1 50 -6 V20" fill="none" stroke="#FF6FB5" strokeWidth={10} strokeLinecap="round" />
    {[-1, 1].map((sd) => <rect key={sd} x={sd * 50 - 18} y={2} width={36} height={52} rx={14} fill="#FF6FB5" stroke={OUT} strokeWidth={7} />)}
    {hl('M-58 14 V34', 5)}
    <path d="M-6 -30 V8 M-6 -30 L12 -36 V0" fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={-12} cy={10} r={8} fill="#FFFFFF" /><circle cx={6} cy={2} r={8} fill="#FFFFFF" />
  </g>
));
const smartphone: Draw = (s) => sc(s, (
  <g>
    {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 48} -26 Q${sd * 60} 0 ${sd * 48} 26 M${sd * 60} -40 Q${sd * 76} 0 ${sd * 60} 40`} fill="none" stroke="#5AA8FF" strokeWidth={6} strokeLinecap="round" />)}
    <rect x={-30} y={-58} width={60} height={116} rx={12} fill="#1A1F3A" stroke={OUT} strokeWidth={7} />
    <rect x={-22} y={-46} width={44} height={88} rx={6} fill="#5AA8FF" />
    <rect x={-22} y={-46} width={44} height={88} rx={6} fill="#BFE6FF" opacity={0.35} />
    <rect x={-14} y={-34} width={28} height={10} rx={5} fill="#FFFFFF" opacity={0.8} />
    {hl('M-16 -10 L-4 -26', 5)}
  </g>
));
const redCar: Draw = (s) => sc(s, (
  <g>
    <path d="M-66 20 V0 Q-64 -10 -50 -12 L-30 -38 Q-26 -44 -16 -44 H24 Q34 -44 40 -36 L56 -12 Q68 -10 68 4 V20 Z" fill="#FF4A3E" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-24 -14 L-12 -34 H4 V-14 Z M12 -14 V-34 H24 L38 -14 Z" fill="#BFE6FF" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    {[-38, 40].map((xx) => <g key={xx}><circle cx={xx} cy={22} r={16} fill="#1A1626" stroke={OUT} strokeWidth={5} /><circle cx={xx} cy={22} r={6} fill="#C9CEDA" /></g>)}
    <rect x={54} y={-4} width={12} height={8} rx={3} fill="#FFE07A" />
    {hl('M-52 -2 H40', 5)}
  </g>
));
const giantEye: Draw = (s) => sc(s, (
  <g>
    <path d="M-68 0 Q0 -66 68 0 Q0 66 -68 0 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <circle r={30} fill="#9B5CFF" stroke={OUT} strokeWidth={5} />
    <circle r={14} fill="#120A24" />
    <circle cx={-9} cy={-10} r={7} fill="#FFFFFF" />
    <path d="M-50 -22 Q-30 -40 -6 -44" fill="none" stroke={OUT} strokeWidth={5} strokeLinecap="round" opacity={0.5} />
  </g>
));
const silverSpoon: Draw = (s) => sc(s, (
  <g transform="rotate(-35)">
    <rect x={-8} y={-6} width={16} height={74} rx={8} fill="#C9D3E6" stroke={OUT} strokeWidth={6} />
    <ellipse cx={0} cy={-34} rx={26} ry={36} fill="#DCE6F5" stroke={OUT} strokeWidth={7} />
    <ellipse cx={0} cy={-34} rx={16} ry={24} fill="#AEBBD3" />
    {hl('M-10 -54 Q-14 -40 -10 -24', 5)}
  </g>
));
const hourglass: Draw = (s) => sc(s, (
  <g>
    <path d="M-34 -50 H34 Q34 -14 6 0 Q34 14 34 50 H-34 Q-34 14 -6 0 Q-34 -14 -34 -50 Z" fill="#DDF3FF" stroke={OUT} strokeWidth={6} strokeLinejoin="round" opacity={0.95} />
    <path d="M-22 -30 H22 Q18 -14 2 -4 H-2 Q-18 -14 -22 -30 Z M-26 48 Q-20 24 0 18 Q20 24 26 48 Z" fill="#FFC928" />
    <line x1={0} y1={-4} x2={0} y2={20} stroke="#FFC928" strokeWidth={4} />
    {[-1, 1].map((sd) => <rect key={sd} x={-46} y={sd * 54 - 8} width={92} height={16} rx={6} fill="#E8A21A" stroke={OUT} strokeWidth={6} />)}
    {hl('M-24 -40 Q-26 -26 -16 -18', 5)}
  </g>
));
const moon: Draw = (s) => sc(s, (
  <g>
    <path d="M14 -60 A62 62 0 1 0 50 34 A48 48 0 1 1 14 -60 Z" fill="#FFE9A8" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <circle cx={-26} cy={10} r={7} fill="#E8C97A" /><circle cx={-6} cy={36} r={5} fill="#E8C97A" />
    {[[40, -40, 10], [58, -6, 7]].map(([x, y, r], i) => (
      <path key={i} d={`M${x} ${y - r} Q${x + r * 0.22} ${y - r * 0.22} ${x + r} ${y} Q${x + r * 0.22} ${y + r * 0.22} ${x} ${y + r} Q${x - r * 0.22} ${y + r * 0.22} ${x - r} ${y} Q${x - r * 0.22} ${y - r * 0.22} ${x} ${y - r}Z`} fill="#FFFFFF" />
    ))}
    {hl('M-40 -30 Q-30 -48 -10 -54', 6)}
  </g>
));
const heart: Draw = (s) => sc(s, (
  <g>
    <path d="M0 56 C-30 32 -64 8 -64 -22 C-64 -46 -44 -60 -26 -60 C-12 -60 -4 -52 0 -42 C4 -52 12 -60 26 -60 C44 -60 64 -46 64 -22 C64 8 30 32 0 56 Z" fill="#FF4E6A" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    {hl('M-44 -26 Q-42 -46 -24 -48', 7)}
  </g>
));
const shield: Draw = (s) => sc(s, (
  <g>
    <path d="M0 -64 L52 -44 V2 Q52 44 0 66 Q-52 44 -52 2 V-44 Z" fill="#FCC018" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <path d="M0 -50 L40 -34 V2 Q40 34 0 52 Z" fill="#E09A0A" opacity={0.6} />
    <path d="M-22 2 L-6 18 L24 -16" fill="none" stroke="#FFFFFF" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
    {hl('M-38 -30 V0', 6)}
  </g>
));
const battery: Draw = (s) => sc(s, (
  <g>
    <rect x={-56} y={-32} width={104} height={64} rx={12} fill="#1E2A22" stroke={OUT} strokeWidth={7} />
    <rect x={48} y={-14} width={12} height={28} rx={4} fill="#2BD17E" stroke={OUT} strokeWidth={5} />
    <rect x={-46} y={-22} width={84} height={44} rx={6} fill="#2BD17E" />
    <path d="M2 -18 L-14 4 H0 L-6 20 L14 -4 H0 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
    {hl('M-40 -14 H-10', 5)}
  </g>
));
const puppetCross: Draw = (s) => sc(s, (
  <g>
    <rect x={-70} y={-9} width={140} height={18} rx={9} fill="#E8A21A" stroke={OUT} strokeWidth={6} />
    <rect x={-9} y={-56} width={18} height={112} rx={9} fill="#FCC018" stroke={OUT} strokeWidth={6} />
    {[[-62, 0], [62, 0], [0, -48], [0, 48]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#FFF4C8" stroke={OUT} strokeWidth={3} />)}
    {hl('M-56 -3 H-20', 4)}
  </g>
));
const filingCabinet: Draw = (s) => sc(s, (
  <g>
    <rect x={-46} y={-66} width={92} height={132} rx={8} fill="#5E6A8A" stroke={OUT} strokeWidth={7} />
    {[-40, 0, 40].map((yy) => (
      <g key={yy}>
        <rect x={-38} y={yy - 18} width={76} height={36} rx={5} fill="#7C89AC" stroke={OUT} strokeWidth={5} />
        <rect x={-14} y={yy - 4} width={28} height={8} rx={4} fill="#DCE3F2" stroke={OUT} strokeWidth={3} />
      </g>
    ))}
    {hl('M-36 -58 H20', 5)}
  </g>
));
const sirenLight: Draw = (s) => sc(s, (
  <g>
    <rect x={-44} y={30} width={88} height={22} rx={6} fill="#2A2438" stroke={OUT} strokeWidth={6} />
    <path d="M-34 32 V-6 A34 34 0 0 1 34 -6 V32 Z" fill="#FF3B3B" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    {hl('M-20 -10 Q-18 -26 -4 -30', 7)}
  </g>
));
const phoneCharger: Draw = (s) => sc(s, (
  <g>
    <path d="M-10 30 Q-40 60 -60 40" fill="none" stroke={OUT} strokeWidth={14} strokeLinecap="round" />
    <path d="M-10 30 Q-40 60 -60 40" fill="none" stroke="#F4F1EA" strokeWidth={6} strokeLinecap="round" />
    <rect x={-26} y={-34} width={52} height={64} rx={10} fill="#F4F1EA" stroke={OUT} strokeWidth={7} />
    {[-12, 12].map((xx) => <rect key={xx} x={xx - 4} y={-58} width={8} height={26} rx={2} fill="#C9CEDA" stroke={OUT} strokeWidth={4} />)}
    <path d="M2 -16 L-8 0 H2 L-2 14 L10 -4 H0 Z" fill="#2BD17E" />
  </g>
));
const question: Draw = (s) => sc(s, (
  <text x={0} y={4} fontSize={110} fontWeight={800} fontFamily={nightFont()} textAnchor="middle" dominantBaseline="central" fill="#FFFFFF">؟</text>
));

export const BRAIN_ICONS: Record<string, Draw> = {
  'open-door': openDoor, 'bubble-sin': bubbleSin, headphones, smartphone, 'red-car': redCar, 'giant-eye': giantEye,
  'silver-spoon': silverSpoon, 'golden-hourglass': hourglass, moon, heart, 'golden-shield': shield, 'green-battery': battery,
  'puppet-cross': puppetCross, 'filing-cabinet': filingCabinet, 'siren-light': sirenLight, 'phone-charger': phoneCharger,
  'glowing-brain': (s) => drawBrain(s * 0.78), question,
};

/** the tip-of-the-tongue speech bubble («س…») as a hero object: {x, y, s (diameter, e.g. 420), glow?} — the Flow-free
 *  hero for C03; wrap it in HeroObject (draw={(h) => <BubbleSin s={h} />}) for the full hero finish. */
export const BubbleSin: React.FC<{x?: number; y?: number; s: number}> = ({x = 0, y = 0, s}) => <g transform={`translate(${x} ${y})`}>{bubbleSin(s)}</g>;

/** icon spec of the board (board.json): {src} (path or bare art name) | {draw} (a BRAIN_ICONS key or a function) */
export type IconSpec = {src?: string; ar?: number; draw?: string | Draw};

/** the art when its file exists, else the code draw (by `draw` key, or the art's name). Centred at x,y, diameter s. */
export const ArtIcon: React.FC<{icon?: IconSpec; name?: string; s: number; x?: number; y?: number}> = ({icon, name, s, x = 0, y = 0}) => {
  const spec: IconSpec = icon ?? {src: name};
  const file = artFile(spec.src);
  let el: React.ReactNode = null;
  if (file) el = <image href={file} x={-s / 2} y={-s / 2} width={s} height={s} preserveAspectRatio="xMidYMid meet" />;
  else if (typeof spec.draw === 'function') el = spec.draw(s);
  else {
    const key = typeof spec.draw === 'string' ? spec.draw : spec.src ? artName(spec.src) : name ?? 'question';
    el = (BRAIN_ICONS[key] ?? question)(s);
  }
  return <g transform={`translate(${x} ${y})`}>{el}</g>;
};
