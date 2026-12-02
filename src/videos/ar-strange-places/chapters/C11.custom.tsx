// Custom shots for C11 (builder-owned, AZTIKA). Each: export const S<n>: React.FC<{t: number}> returning the shot's WORLD
// (SVG, no <Stage>/<NightScreen> — the chapter provides them; NightShots joins, drifts and pins the host).
// C11 · وين وصلنا؟ — THE RECAP. C08's globe steps back and rises away → its 7 rule chips fall to the floor and grow into
// a ROW of dark cracked tablets (route order RIGHT → LEFT) → the camera trucks along the row: each tablet LIGHTS on its
// phrase (gold cracks, gold truth line, its icon pops to colour) with its place's own little effect → wide: every crack
// blazes «كسر» → dim → pan left: the 8th giant DARK tablet rises, drinks the row's light, a black «؟» → «أكبر» boom →
// the «؟» flies up, the globe comes back down = C09 S1 (same globe, same floor).
// ONE WORLD + ONE CAMERA: every shot renders <Recap t/>; the shots only mark the beats (joins are cuts between
// identical frames, so the camera's eased whips/pans carry the motion).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, lerp, popRef, rand} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {W, H} from '../../../kit/theme';
import {GlowText, GridFloor, N, NightSky, RevealRing, Sparkle, WordPop, nightFont, textWidth} from '../../../kit/night';
import {Flash, Mark} from '../../../kit/night-fx';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {GlobeBoard, GlobeBoardProps, GlobeStation, RuleTablet, globeCamT, globePinXY, tabletPath} from '../shared';
import {OUT, keyAt, mixH} from '../shared/util';
import GLOBE from '../../../../videos/ar-strange-places/globe.json';
import ARTJ from '../../../../public/ar-strange-places/art.json';

// ---------------------------------------------------------------- times (ALL absolute — the director shifts them by Δ)
const T = {
  s1: 485.49, back: 485.8, chips: 486.85, land: 487.3, truck: 487.8, //   «طيب، خلنا نرجع خطوة ونشوف وين وصلنا»
  s2: 488.42, l0: 488.9, water: 490.55, //                                «بدينا بحفرة في الصحراء فتحتها المويه»
  s3: 491.06, l1: 491.7, out: 492.7, //                                  «بعدها نار المفروض تِطْفى بعد أسابيع»
  s4: 494.02, roar: 494.6, n50: 495.25, //                               «وصار لها أكثر من 50 سنة»
  s5: 496.3, l2: 496.92, danger: 497.55, young: 499.15, //               «بعدها بحيرة أخطر شي فيها هو اللي يحمي صغارها»
  s6: 499.98, l3: 500.6, unique: 501.95, //                              «بعدها جزيرة فيها حياة ما لها مثيل»
  s7: 502.88, l4: 503.38, dead: 504.1, //                                «ومكان فيه مويه بدون حياة»
  s8: 504.94, l5: 505.12, legs: 505.62, //                               «وحيتان برِجُول في نُص الصحراء»
  s9: 507.14, l6: 507.22, space: 508.68, //                              «وعين ما تشوفها إلا من الفضاء»
  s10: 509.36, kul: 509.36, makan: 509.63, kasar: 510.2, qaeda: 510.6, // «كل مكان كسر قاعِدة»
  s11: 511.18, big: 511.18, bigLand: 511.85, yaksar: 512.4, hush: 512.9, akbar: 513.25, fly: 514.05, end: 514.83, // «بس آخر مكان، يكسر شي أكبر من كل هذا»
  // the globes this chapter joins: C08 S12's (focus on the Eye) and C09 S1's (the silent recap turn)
  c8focus: 479.84, c8cam: 479.89, c8prev: 373.56, c9recap: 514.95, c9spin: 516.22,
};
const LIT = [T.l0, T.l1, T.l2, T.l3, T.l4, T.l5, T.l6];

const SLUG = 'ar-strange-places';
const EL = (n: string) => `${SLUG}/el/${n}.png`;
const ARD = ARTJ as Record<string, {ar: number}>;
const arOf = (n: string) => ARD[n]?.ar ?? 1.3;
const GOLD = '#FCC018', VIOLET = '#9B5CFF', CYAN = '#57D9FA', RED = '#E23A4E';
type P2 = [number, number];
const pmod = (v: number, m: number) => ((v % m) + m) % m;

// ---------------------------------------------------------------- the row (world coordinates)
type GStation = (typeof GLOBE.stations)[number] & {chipAt?: number; at: number | null};
const ROUTE = ['wahbah', 'darvaza', 'natron', 'socotra', 'dallol', 'hitan', 'richat'];
const stOf = (id: string) => GLOBE.stations.find((s) => s.id === id) as GStation;
/** truth lines (globe.json rule.truth, split for the tablet) + the place's colour */
const ROW = ROUTE.map((id) => {
  const s = stOf(id);
  const split: Record<string, string[]> = {
    wahbah: ['اللي فتحها…', 'المويه'], darvaza: ['أكثر من', '50 سنة'], natron: ['أأْمَن مكان', 'لصغارها'],
    socotra: ['ما لها', 'نسخة ثانية'], dallol: ['ما فيها', 'شي حي'], hitan: ['كانت', 'قاع بحر'], richat: ['من الفضاء', 'أوضح'],
  };
  const tint: Record<string, string> = {wahbah: CYAN, darvaza: '#FF7A1A', natron: RED, socotra: '#4FD08A', dallol: '#C8E83A', hitan: '#3A8BFF', richat: GOLD};
  return {id, truth: s.rule.truth, lines: split[id], icon: s.icon, tint: tint[id]};
});
const TW = 600, TH = 360, TY = 500, FY = 700; // tablet size · tablet centre y · floor (base line) y
const XS = (i: number) => 1760 + (3 - i) * 700; // wahbah (0) rightmost … richat (6) leftmost
const BW = 480, BH = 620; // the 8th, giant tablet (screen size at the wide framing; it stands IN FRONT of the row)
const ZW = 0.33; // the wide framing's zoom (tablets ≈ 216 px, the row spans ≈ 1730 px)
const DISC_Y = -TH / 2 - 30, DISC_R = 100;

// ---------------------------------------------------------------- the camera: world (fx, fy) at the screen centre, zoom z
type Cam = {at: number; fx: number; fy: number; z: number};
const close = (at: number, i: number, z = 1, sx = 1000, sy = 500): Cam => ({at, fx: XS(i) - (sx - 960) / z, fy: TY - (sy - 540) / z, z});
const wide = (at: number, z = ZW, sy = 660, sx = 1075): Cam => ({at, fx: XS(3) - (sx - 960) / z, fy: TY - (sy - 540) / z, z});
const WIDE0 = wide(0);
/** the big tablet's anchor (world) = screen (1150, 540) at the wide framing; the «؟» sits on its face */
const BIGW: P2 = [WIDE0.fx + 190 / ZW, WIDE0.fy];
const QW: P2 = [BIGW[0], BIGW[1] - 70 / ZW];
const PUSH = (at: number): Cam => ({at, fx: QW[0] - 190 / 0.45, fy: QW[1] - (470 - 540) / 0.45, z: 0.45});
/** the last frame: floor horizon at 836 = C09 S1's floor (the camera tilts up a little) */
const ENDCAM = (at: number): Cam => ({at, fx: WIDE0.fx, fy: FY - 296 / ZW, z: ZW});
const CAM: Cam[] = [
  wide(T.s1), wide(T.truck),
  close(T.truck + 1.0, 0), close(T.s3, 0, 1.03),
  close(T.s3 + 0.56, 1), close(T.s4 - 0.002, 1, 1.03),
  close(T.s4, 1, 1.3, 1000, 520), close(T.s5, 1, 1.36, 1000, 520),
  close(T.s5 + 0.6, 2), close(T.s6, 2, 1.04),
  close(T.s6 + 0.57, 3, 1.1), close(T.s7, 3, 1.14),
  close(T.s7 + 0.57, 4), close(T.s8, 4, 1.03),
  close(T.s8 + 0.5, 5), close(T.s9, 5, 1.03),
  close(T.s9 + 0.56, 6), close(T.space, 6, 1.02), close(T.space + 0.55, 6, 0.95, 1000, 640), close(T.s10 - 0.002, 6, 0.96, 1000, 640),
  wide(T.s10, 0.32), wide(T.s11, ZW), wide(T.akbar, 0.335), PUSH(T.akbar + 0.6), PUSH(T.fly), ENDCAM(T.fly + 0.7),
];
const camAtT = (t: number) => keyAt(t, CAM, ['fx', 'fy', 'z']);
const camStr = (c: {fx: number; fy: number; z: number}) => `translate(960 540) scale(${c.z.toFixed(4)}) translate(${(-c.fx).toFixed(1)} ${(-c.fy).toFixed(1)})`;
const toScr = (c: {fx: number; fy: number; z: number}, p: P2): P2 => [960 + c.z * (p[0] - c.fx), 540 + c.z * (p[1] - c.fy)];
const FX_END = ENDCAM(0).fx;

// ---------------------------------------------------------------- the floor (screen space, perspective stays put; it scrolls with the camera)
const RowFloor: React.FC<{t: number; yh: number; off: number; flash?: number}> = ({t, yh, off, flash = 0}) => {
  const g = uid('c11flr', 'f');
  const vx = W / 2, vy = yh - 260, kk = (yh - vy) / (H + 40 - vy);
  const rows = Array.from({length: 9}, (_, i) => yh + Math.pow((i + 1 + ((t * 0.6) % 1)) / 9, 2.1) * (H - yh + 40));
  const vert = Array.from({length: 60}, (_, i) => -2600 + off + i * 120);
  return (
    <g>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2C1460" />
          <stop offset="0.35" stopColor={N.floor} />
          <stop offset="1" stopColor={N.floorDeep} />
        </linearGradient>
        <linearGradient id={g + 'f'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={flash > 0.02 ? mixH(N.grid, '#E6CCFF', flash) : N.grid} stopOpacity={0.55 + 0.4 * flash} />
          <stop offset="1" stopColor={N.grid} stopOpacity={0.12 + 0.3 * flash} />
        </linearGradient>
        <filter id={g + 'b'} x="-10%" y="-400%" width="120%" height="900%"><feGaussianBlur stdDeviation="9" /></filter>
      </defs>
      <rect x={-40} y={yh} width={W + 80} height={H - yh + 60} fill={`url(#${g})`} />
      {flash > 0.02 && <rect x={-40} y={yh} width={W + 80} height={H - yh + 60} fill={VIOLET} opacity={0.35 * flash} />}
      <g stroke={`url(#${g}f)`} strokeWidth={1.6 + 1.4 * flash}>
        {vert.map((bx, i) => <line key={i} x1={vx + (bx - vx) * kk} y1={yh} x2={bx} y2={H + 40} />)}
        {rows.map((ry, i) => <line key={'r' + i} x1={-40} y1={ry} x2={W + 40} y2={ry} opacity={0.3 + 0.7 * ((ry - yh) / (H - yh))} />)}
      </g>
      <rect x={-40} y={yh - 70} width={W + 80} height={90} fill={N.horizon} opacity={0.28 + 0.3 * flash} filter={`url(#${g}b)`} />
      <rect x={-40} y={yh - 22} width={W + 80} height={44} fill="#A06BFF" opacity={0.45} filter={`url(#${g}b)`} />
      <rect x={-40} y={yh - 2} width={W + 80} height={4} fill="#B98BFF" />
    </g>
  );
};

// ---------------------------------------------------------------- small local pieces
/** a generated image centred at 0,0 (h tall) — `dark` 0..1 turns it into a silhouette */
const Pic: React.FC<{name: string; h: number; dark?: number; o?: number; glow?: string; clipR?: number}> = ({name, h, dark = 0, o = 1, glow, clipR}) => {
  if (o <= 0.01) return null;
  const ar = arOf(name), w = h * ar;
  const f = [`brightness(${lerp(1, 0.14, dark).toFixed(3)}) saturate(${lerp(1, 0, dark).toFixed(3)})`, glow ? `drop-shadow(0 0 10px ${glow})` : ''].filter(Boolean).join(' ');
  if (clipR) {
    // a round icon disc: the art fills the circle (cover)
    const s = clipR * 2, iw = Math.max(s, s * ar) * 1.05, ih = iw / ar;
    return (
      <foreignObject x={-clipR} y={-clipR} width={s} height={s} opacity={o}>
        <div style={{width: s, height: s, borderRadius: '50%', overflow: 'hidden', position: 'relative'}}>
          <Img src={staticFile(EL(name))} style={{position: 'absolute', left: (s - iw) / 2, top: (s - ih) / 2, width: iw, height: ih, filter: f}} />
        </div>
      </foreignObject>
    );
  }
  return (
    <foreignObject x={-w / 2 - 30} y={-h / 2 - 30} width={w + 60} height={h + 60} opacity={o}>
      <div style={{position: 'relative', width: w + 60, height: h + 60}}>
        <Img src={staticFile(EL(name))} style={{position: 'absolute', left: 30, top: 30, width: w, height: h, filter: f}} />
      </div>
    </foreignObject>
  );
};

/** soft radial light */
const Glow: React.FC<{x: number; y: number; rx: number; ry?: number; color: string; o?: number; id: string}> = ({x, y, rx, ry, color, o = 1, id}) => {
  if (o <= 0.01) return null;
  const g = uid('c11glow', id);
  return (
    <g opacity={Math.min(1, o)}>
      <defs>
        <radialGradient id={g}>
          <stop offset="0" stopColor={color} stopOpacity={0.85} />
          <stop offset="0.45" stopColor={color} stopOpacity={0.35} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={x} cy={y} rx={rx} ry={ry ?? rx} fill={`url(#${g})`} />
    </g>
  );
};

/** the same 3 crack lines as on the other tablets (seeded per tablet) */
const crackPaths = (w: number, h: number, seed: number) =>
  [0, 1, 2].map((k) => {
    const pts: P2[] = [];
    let x = (rand(seed * 17 + k * 5) - 0.5) * w * 0.4 + (k - 1) * w * 0.28, y = -h * 0.42;
    pts.push([x, y]);
    for (let i = 1; i <= 6; i++) {
      x += (rand(seed * 31 + k * 13 + i) - 0.5) * w * 0.14;
      y += (h * 0.86) / 6;
      pts.push([Math.max(-w * 0.44, Math.min(w * 0.44, x)), y]);
    }
    return {d: 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L'), pts};
  });

/** a flame tongue (base at 0,0, height h) */
const tongue = (h: number, w: number, lean: number) =>
  `M${-w / 2} 0 C${-w / 2} ${-h * 0.45} ${lean - w * 0.25} ${-h * 0.7} ${lean} ${-h} C${lean + w * 0.3} ${-h * 0.62} ${w / 2} ${-h * 0.4} ${w / 2} 0 Z`;

// ---------------------------------------------------------------- one recap tablet (local coords: centre 0,0)
type TabState = {lit: number; blaze: number; dim: number; textO: number; z: number; tag: boolean};
const RecapTablet: React.FC<{t: number; i: number; s: TabState}> = ({t, i, s}) => {
  const r = ROW[i];
  const g = uid('c11tab', r.id);
  const L = s.lit * (1 - 0.55 * s.dim);
  const cks = crackPaths(TW, TH, i + 3);
  const lightAt = LIT[i];
  // the tablet bumps a little when it lights; the disc pops
  const bump = t >= lightAt ? 1 + 0.05 * Math.sin(Math.PI * clamp01((t - lightAt) / 0.35)) : 1;
  const dq = t >= lightAt ? popRef(clamp01((t - lightAt) / 0.3)) : {s: 1, o: 1};
  const discS = t >= lightAt ? Math.max(0.85, dq.s) : 1;
  const face0 = '#A39BBE', face1 = '#5F5880';
  const darkK = 1 - L;
  const crackGlow = clamp01(L * (0.75 + 0.6 * s.blaze));
  // place tint over the stone (its own beat)
  let tintO = 0, tint = r.tint;
  if (r.id === 'natron') {
    const red = t >= T.l2 ? 0.28 + (t >= T.danger ? 0.22 * Math.abs(Math.sin((t - T.danger) * 5.5)) * (1 - clamp01((t - T.young) / 0.4)) : 0) : 0;
    const k = clamp01((t - T.young) / 0.5);
    tint = mixH(RED, GOLD, ease.inOut(k));
    tintO = lerp(red, 0.24, ease.inOut(k)) * s.lit;
  } else if (t >= lightAt) {
    tintO = (0.3 * Math.exp(-(t - lightAt) / 1.2) + 0.1) * s.lit;
  }
  tintO *= 1 - s.dim;
  // the truth text: grey (dark) → gold (lit); per-line heartbeat
  const beatLine = r.id === 'wahbah' ? 1 : r.id === 'darvaza' ? 1 : r.id === 'socotra' ? 1 : -1;
  const beatAt = r.id === 'wahbah' ? T.water : r.id === 'darvaza' ? T.n50 : T.unique;
  const hb = (k: number) => (k === beatLine && t >= beatAt ? 1 + 0.18 * Math.sin(Math.PI * clamp01((t - beatAt) / 0.22)) + 0.1 * Math.sin(Math.PI * clamp01((t - beatAt - 0.24) / 0.22)) : 1);
  const lines = r.lines.length === 2 && r.lines.join(' ') === r.truth ? r.lines : r.lines; // (always the truth, split)
  const ts = 72, gap = 84;
  const ty0 = 52 - ((lines.length - 1) * gap) / 2;
  return (
    <g transform={`scale(${bump.toFixed(4)})`}>
      <defs>
        <linearGradient id={g + 'f'} x1="0" y1="0" x2="0.25" y2="1">
          <stop offset="0" stopColor={mixH(face0, '#2E2847', darkK * 0.55)} />
          <stop offset="1" stopColor={mixH(face1, '#1E1A30', darkK * 0.55)} />
        </linearGradient>
        <filter id={g + 'b'} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation={26} /></filter>
        <filter id={g + 'c'} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={7} /></filter>
        <clipPath id={g + 'k'}><path d={tabletPath(TW, TH)} /></clipPath>
      </defs>
      <rect x={-TW / 2} y={-TH / 2 - 130} width={TW} height={TH + 130} fill="none" {...(s.tag ? lb('object', `c11-tab-${r.id}`) : {})} />
      {/* glow behind */}
      <path d={tabletPath(TW * 1.05, TH * 1.07)} fill={GOLD} opacity={0.12 + 0.5 * L + 0.25 * s.blaze} filter={`url(#${g}b)`} />
      {/* slab edge + face */}
      <path d={tabletPath(TW, TH)} transform="translate(0 16)" fill="#3A3352" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
      <path d={tabletPath(TW, TH)} fill={`url(#${g}f)`} stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
      <g clipPath={`url(#${g}k)`}>
        <path d={`M${-TW * 0.62} ${-TH * 0.1} L${-TW * 0.3} ${-TH * 0.62} L${-TW * 0.2} ${-TH * 0.62} L${-TW * 0.52} ${-TH * 0.1} Z`} fill="#FFFFFF" opacity={0.08 + 0.06 * L} />
        {Array.from({length: 22}, (_, k) => (
          <circle key={k} cx={(rand(k * 3 + i) - 0.5) * TW * 0.9} cy={(rand(k * 7 + 2 + i) - 0.5) * TH * 0.85} r={2 + rand(k * 5) * 4} fill="#3E3858" opacity={0.45} />
        ))}
        {/* the place's light on the stone (+ a moving caustic shimmer) */}
        {tintO > 0.01 && (
          <g>
            <rect x={-TW / 2} y={-TH / 2 - 10} width={TW} height={TH + 20} fill={tint} opacity={tintO} />
            {Array.from({length: 5}, (_, k) => {
              const yy = -TH / 2 + ((k * 90 + (t - lightAt) * 70) % (TH + 60)) - 30;
              return <path key={k} d={`M${-TW / 2} ${yy} Q${-TW / 4} ${yy - 18} 0 ${yy} T${TW / 2} ${yy}`} fill="none" stroke={mixH(tint, '#FFFFFF', 0.5)} strokeWidth={6} opacity={tintO * 0.9} />;
            })}
          </g>
        )}
      </g>
      {/* rim + carved frame */}
      <path d={tabletPath(TW, TH, 18)} fill="none" stroke={mixH('#6E6688', GOLD, L)} strokeWidth={5 + 2 * L} opacity={0.55 + 0.4 * L} />
      <path d={tabletPath(TW, TH, 40)} fill="none" stroke="#4A4366" strokeWidth={5} opacity={0.8} />
      {/* cracks: always there (dark), the gold light comes on */}
      <g clipPath={`url(#${g}k)`}>
        {cks.map((c, k) => (
          <g key={k}>
            {crackGlow > 0.01 && <path d={c.d} fill="none" stroke={GOLD} strokeWidth={26 + 14 * s.blaze} opacity={0.6 * crackGlow} filter={`url(#${g}c)`} />}
            <path d={c.d} fill="none" stroke={OUT} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />
            <path d={c.d} fill="none" stroke={mixH('#4A4366', '#FFF1B8', crackGlow)} strokeWidth={3 + 1.5 * s.blaze} strokeLinejoin="round" strokeLinecap="round" opacity={0.5 + 0.5 * crackGlow} />
          </g>
        ))}
      </g>
      {/* the truth line (close framings) — or two carved bars (wide framings, where words could not be read) */}
      {s.textO > 0.01 && (
        <g opacity={s.textO}>
          {lines.map((ln, k) => {
            const y = ty0 + k * gap, sc = hb(k);
            return (
              <g key={k} transform={`translate(0 ${y}) scale(${sc.toFixed(4)}) translate(0 ${-y})`}>
                {L < 0.99 && <g opacity={1 - L}><GlowText text={ln} x={0} y={y} size={ts} tone="grey" glow={0.3} id={`c11-${r.id}-g${k}`} /></g>}
                {L > 0.01 && <g opacity={L}><GlowText text={ln} x={0} y={y} size={ts} tone="gold" glow={1 + 0.6 * s.blaze} id={`c11-${r.id}-t${k}`} /></g>}
              </g>
            );
          })}
        </g>
      )}
      {s.textO < 0.99 && (
        <g opacity={1 - s.textO}>
          {lines.map((_, k) => {
            const y = ty0 + k * gap, bw = k === 0 ? 380 : 300;
            return <rect key={k} x={-bw / 2} y={y - 22} width={bw} height={44} rx={22} fill={mixH('#4A4366', GOLD, L)} stroke={OUT} strokeWidth={6} opacity={0.75 + 0.25 * L} />;
          })}
        </g>
      )}
      {/* the icon disc on the arch: a silhouette while dark, pops to colour when lit */}
      <g transform={`translate(0 ${DISC_Y}) scale(${discS.toFixed(4)})`}>
        <circle r={DISC_R + 22} fill={GOLD} opacity={0.35 * L} filter={`url(#${g}b)`} />
        <circle r={DISC_R + 6} fill="#120A2E" stroke={OUT} strokeWidth={10} />
        <Pic name={r.icon} h={DISC_R * 2} dark={darkK} clipR={DISC_R - 2} />
        <circle r={DISC_R} fill="none" stroke={mixH('#5A5478', GOLD, L)} strokeWidth={8} />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- per-place effects (tablet-local coords)
const Spray: React.FC<{t: number}> = ({t}) => {
  const e = t - T.water;
  if (e < 0 || e > 1.6) return null;
  const cks = crackPaths(TW, TH, 3);
  return (
    <g>
      {Array.from({length: 18}, (_, k) => {
        const p = cks[k % 3].pts[1 + (k % 5)];
        const d = e - 0.04 * (k % 4);
        if (d <= 0) return null;
        const vx = (rand(k * 3.1) - 0.5) * 700, vy = -420 - rand(k * 7.7) * 380;
        const x = p[0] + vx * d, y = p[1] + vy * d + 0.5 * 1900 * d * d;
        return <ellipse key={k} cx={x} cy={y} rx={9} ry={13} fill={CYAN} stroke={OUT} strokeWidth={3} opacity={clamp01(1.5 - d)} />;
      })}
    </g>
  );
};

/** darvaza: flame tongues around the tablet; size follows the story (blaze → dwindle → roar) */
const fireSize = (t: number) => {
  if (t < T.l1) return 0;
  const a = ease.out(clamp01((t - T.l1) / 0.3));
  const dwindle = lerp(1, 0.14, ease.inOut(clamp01((t - T.out) / 0.6)));
  const roar = lerp(1, 1.5 / 0.14, ease.out(clamp01((t - T.roar) / 0.35)));
  return a * dwindle * (t >= T.roar ? roar : 1);
};
const Flames: React.FC<{t: number}> = ({t}) => {
  const f = fireSize(t);
  if (f <= 0.01) return null;
  const spots: [number, number, number][] = [[-310, 190, -8], [-318, 80, -12], [-305, -40, -18], [310, 190, 8], [318, 80, 12], [305, -40, 18], [-160, 196, 0], [160, 196, 0], [0, 198, 0]];
  return (
    <g>
      <Glow x={0} y={120} rx={420 * Math.min(1.3, f)} ry={220 * Math.min(1.3, f)} color="#FF7A1A" o={0.55 * Math.min(1, f)} id="c11fire" />
      {spots.map(([x, y, lean], k) => {
        const fl = 1 + 0.18 * Math.sin(t * 13 + k * 1.7) + 0.1 * Math.sin(t * 21 + k);
        const h = (k >= 6 ? 120 : 150) * f * fl, w = (k >= 6 ? 70 : 60) * Math.min(1.25, 0.5 + f * 0.6);
        return (
          <g key={k} transform={`translate(${x} ${y + 10})`}>
            <path d={tongue(h, w, lean * f)} fill="#FF5A1A" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <path d={tongue(h * 0.62, w * 0.55, lean * f * 0.6)} fill="#FFC928" />
          </g>
        );
      })}
    </g>
  );
};
const Embers: React.FC<{t: number}> = ({t}) => {
  const e = t - T.n50;
  if (e < 0 || e > 2.4) return null;
  return (
    <g>
      {Array.from({length: 16}, (_, k) => {
        const d = e - 0.07 * k;
        if (d <= 0) return null;
        const x = (rand(k * 5.3) - 0.5) * 640 + Math.sin(d * 4 + k) * 20, y = 160 - 520 * ease.out(clamp01(d / 1.6));
        return <Sparkle key={k} x={x} y={y} r={10 + rand(k) * 8} o={clamp01(1.6 - d)} color={k % 2 ? '#FFC928' : '#FF7A1A'} />;
      })}
    </g>
  );
};

const Nest: React.FC<{t: number}> = ({t}) => {
  const q = t >= T.young ? popRef(clamp01((t - T.young) / 0.3)) : {s: 0, o: 0};
  if (q.o <= 0) return null;
  cueSfx('pop', 'c11-nest', t < T.young + 0.3, 1400, {at: T.young, hit: 0.1});
  return (
    <g transform={`translate(-400 ${FY - TY - 96}) scale(${q.s.toFixed(4)})`} opacity={q.o} {...lb('object', 'c11-nest')}>
      <ellipse cx={0} cy={108} rx={140} ry={18} fill="#000" opacity={0.35} />
      <Glow x={0} y={10} rx={150} color={GOLD} o={0.5} id="c11nest" />
      <Pic name="flamingo-chick-nest" h={230} />
    </g>
  );
};

const GhostTree: React.FC<{t: number}> = ({t}) => {
  const e = t - T.unique;
  if (e < 0 || e > 1.4) return null;
  const inK = ease.out(clamp01(e / 0.3)), outK = ease.inOut(clamp01((e - 0.6) / 0.5));
  const mq = e >= 0.3 ? popRef(clamp01((e - 0.3) / 0.3)) : {s: 0, o: 0};
  return (
    <g transform={`translate(330 ${DISC_Y - 30})`}>
      <g opacity={0.55 * inK * (1 - outK)} transform={`translate(0 ${-30 * outK}) scale(${(0.8 + 0.2 * inK).toFixed(3)})`}>
        <Pic name="dragon-blood-tree" h={190} dark={0.55} />
      </g>
      {mq.o > 0 && <g opacity={mq.o * (1 - clamp01((e - 1.0) / 0.3))} transform={`scale(${mq.s.toFixed(4)})`}><Mark kind="cross" x={0} y={0} r={44} /></g>}
    </g>
  );
};

const Bubbles: React.FC<{t: number}> = ({t}) => {
  const e = t - T.l4;
  if (e < 0 || e > 1.9) return null;
  const cks = crackPaths(TW, TH, 7);
  return (
    <g>
      {Array.from({length: 14}, (_, k) => {
        const d = e - 0.11 * k;
        if (d <= 0 || d > 0.9) return null;
        const p = cks[k % 3].pts[2 + (k % 4)];
        const y = p[1] - 160 * ease.out(clamp01(d / 0.9)), r = 8 + 10 * ease.out(clamp01(d / 0.5));
        return <circle key={k} cx={p[0] + Math.sin(d * 9 + k) * 8} cy={y} r={r} fill="#E8FF7A" fillOpacity={0.35} stroke="#C8E83A" strokeWidth={4} opacity={1 - clamp01((d - 0.65) / 0.25)} />;
      })}
    </g>
  );
};

/** dallol: a little sprout at the tablet's foot that withers (C06 callback) */
const Sprout: React.FC<{t: number}> = ({t}) => {
  const a = t >= T.l4 ? popRef(clamp01((t - T.l4 - 0.15) / 0.3)) : {s: 0, o: 0};
  if (a.o <= 0) return null;
  const w = ease.inOut(clamp01((t - T.dead) / 0.6));
  const col = mixH('#3FD07A', '#8A8DA6', w), droop = 70 * w;
  return (
    <g transform={`translate(-380 ${FY - TY + 6}) scale(${(a.s * 2).toFixed(3)})`} opacity={a.o}>
      <ellipse cx={0} cy={4} rx={46} ry={10} fill="#000" opacity={0.35} />
      <path d={`M0 0 Q${6 + 20 * w} -40 ${4 + 30 * w} ${-70 + 26 * w}`} fill="none" stroke={OUT} strokeWidth={13} strokeLinecap="round" />
      <path d={`M0 0 Q${6 + 20 * w} -40 ${4 + 30 * w} ${-70 + 26 * w}`} fill="none" stroke={col} strokeWidth={7} strokeLinecap="round" />
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${4 + 28 * w} ${-62 + 24 * w}) rotate(${sd * (40 + droop) + 20 * w})`}>
          <path d={`M0 0 Q${sd * 24} -22 ${sd * 46} -8 Q${sd * 24} 8 0 0 Z`} fill={col} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        </g>
      ))}
    </g>
  );
};

/** hitan: the ancient whale swims over the arch; tiny gold legs flick out */
const Whale: React.FC<{t: number}> = ({t}) => {
  if (t < T.l5) return null;
  const [x, y] = move(t, T.l5, [480, DISC_Y - 60], [-430, DISC_Y - 40], 2.1);
  const o = clamp01((t - T.l5) / 0.2) * (1 - clamp01((t - T.l5 - 1.9) / 0.2));
  if (o <= 0.01) return null;
  const legK = t >= T.legs ? ease.out(clamp01((t - T.legs) / 0.25)) : 0;
  const bob = Math.sin((t - T.l5) * 4) * 6;
  return (
    <g transform={`translate(${x.toFixed(1)} ${(y + bob).toFixed(1)})`} opacity={o}>
      {legK > 0 && (
        <g stroke={GOLD} strokeWidth={7} strokeLinecap="round">
          <line x1={18} y1={58} x2={18 + 10 * legK} y2={58 + 34 * legK} />
          <line x1={62} y1={56} x2={70 + 6 * legK} y2={56 + 32 * legK} />
        </g>
      )}
      <Pic name="ancient-whale" h={190} />
    </g>
  );
};

/** richat: the eye's rings open */
const EyeRings: React.FC<{t: number}> = ({t}) => {
  const e = t - T.space;
  if (e < 0) return null;
  return (
    <g transform={`translate(0 ${DISC_Y})`}>
      {[0, 1, 2].map((k) => {
        const p = ease.out(clamp01((e - 0.1 * k) / 0.7));
        if (p <= 0) return null;
        const o = 0.9 * (1 - clamp01((e - 0.9 - 0.1 * k) / 1.2));
        return <circle key={k} r={DISC_R + 20 + p * (50 + 45 * k)} fill="none" stroke={GOLD} strokeWidth={7 - k} opacity={o} />;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- the globes this chapter steps back from / returns to
const ART = (n: string) => ({src: EL(n), ar: arOf(n)});
const stationsAt = (chipsOff: boolean): GlobeStation[] =>
  GLOBE.stations.filter((s) => s.id !== 'nemo' || !chipsOff).map((s0) => {
    const s = s0 as GStation;
    if (s.id === 'wahbah') return {id: s.id, lon: s.lon, lat: s.lat, name: s.name, at: 0, icon: ART(s.icon), rule: {at: 0}};
    return {id: s.id, lon: s.lon, lat: s.lat, name: s.name, at: s.at as number, icon: ART(s.icon), rule: {at: (s.chipAt as number) ?? 9999}, routeFrom: s.routeFrom, glow: s.id === 'nemo' ? GOLD : undefined};
  });
// C08 S12's globe (the Eye in focus) — the chips leave it one by one
const ST8 = stationsAt(true);
const GP8 = (t: number): Omit<GlobeBoardProps, 't'> => ({
  id: 'c8-globe', x: 1120, y: 500, r: 330, labels: 'focus', camStart: T.c8cam,
  stations: ST8.map((s) => {
    const k = ROUTE.indexOf(s.id);
    return k >= 0 && t >= T.chips + 0.08 * k ? {...s, rule: {at: 99999}} : s;
  }),
  mystery: {lon: GLOBE.mystery.lon, lat: GLOBE.mystery.lat, at: GLOBE.mystery.at},
  focus: [{at: T.c8prev, id: 'hitan', dur: 0.9}, {at: T.c8focus, id: 'richat', dur: 1.0}],
});
// C09 S1's globe (exactly its props) — it comes back down into place at the end
const GP9: Omit<GlobeBoardProps, 't'> = {
  id: 'c9-globe', x: 1060, y: 500, r: 330, stations: stationsAt(false), labels: 'focus', camStart: T.end,
  mystery: {lon: GLOBE.mystery.lon, lat: GLOBE.mystery.lat, at: GLOBE.mystery.at, revealAt: stOf('nemo').at as number},
  recapAt: T.c9recap, recapDur: 8, idle: 1, tilt: 20, startLon: 35 + 1 * T.c9recap,
  focus: [{at: T.c9spin, id: 'nemo', dur: 0.95}],
};
const camParts = (t: number, P: Omit<GlobeBoardProps, 't'>) => {
  const m = /scale\(([-\d.]+)\) translate\(([-\d.]+) ([-\d.]+)\)/.exec(globeCamT(t, {t, ...P}));
  return m ? {z: +m[1], tx: +m[2], ty: +m[3]} : {z: 1, tx: 0, ty: 0};
};
/** the step back: the C08 globe rises + shrinks toward the top of the frame */
const backK = (t: number) => moveTo(t, T.back, 0, 1, 0.9);
const GT = {x: 960, y: 262, s: 0.64}; // where the stepped-back globe waits (≈ 520 px wide) while the row lands under it
const globeT = (k: number) => {
  const [cx, cy] = [lerp(1120, GT.x, k), lerp(500, GT.y, k)], s = lerp(1, GT.s, k);
  return `translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${s.toFixed(4)}) translate(-1120 -500)`;
};
const OldGlobe: React.FC<{t: number}> = ({t}) => {
  const k = backK(t), P = GP8(t);
  return (
    <g transform={globeT(k)} opacity={lerp(1, 0.85, k) * (1 - ease.inOut(clamp01((t - T.truck) / 0.5)))}>
      <g transform={globeCamT(t, {t, ...P})}>
        <g opacity={1 - k}><GridFloor id="c11-oldfloor" t={t} wide /></g>
        <GlobeBoard t={t} {...P} />
      </g>
    </g>
  );
};
/** where chip k starts: its pin on the stepped-back globe (screen) */
const chipStart = (k: number): P2 => {
  const at = T.chips + 0.08 * k, P = GP8(at - 0.01);
  const p = globePinXY(at, {t: at, ...P}, ROUTE[k]) ?? [1120, 500];
  const c = camParts(at, P), kk = backK(at);
  const wx = 960 + c.z * (p[0] + c.tx), wy = 540 + c.z * (p[1] + c.ty);
  const s = lerp(1, GT.s, kk), cx = lerp(1120, GT.x, kk), cy = lerp(500, GT.y, kk);
  return [cx + s * (wx - 1120), cy + s * (wy - 500) - 30];
};

// ---------------------------------------------------------------- THE RECAP (one world, every shot)
const WP = ['كل', 'مكان', 'كسر', 'قاعِدة'];
const wpW = () => WP.reduce((a, w, i) => a + textWidth(w, 130) + (i < WP.length - 1 ? Math.max(26, 0.085 * (textWidth(w, 130) + textWidth(WP[i + 1], 130))) : 0), 0);
let WP_W = 0;
const landAt = (k: number) => T.land + 0.08 * k;
/** S10–S11: the 7 tablets stand as an AMPHITHEATRE ARC (screen space): centre (socotra) biggest + lowest, outer ones
 *  smaller + higher, slightly overlapping — wahbah rightmost … richat leftmost (route order right → left) */
const ARC = {cx: 1040, sc: [0.5, 0.44, 0.38, 0.32], dx: [0, 270, 495, 690], y: [600, 545, 480, 405]};
const arcSlot = (k: number) => {
  const d = Math.abs(k - 3), sg = k < 3 ? 1 : -1;
  return {x: ARC.cx + sg * ARC.dx[d], y: ARC.y[d], s: ARC.sc[d], d};
};
const arcBase = (k: number): P2 => { const a = arcSlot(k); return [a.x, a.y + a.s * (TH / 2 + 16)]; };
const Recap: React.FC<{t: number}> = ({t}) => {
  if (!WP_W) WP_W = wpW();
  const c = camAtT(t);
  const [bigX, bigY] = toScr(c, BIGW), bigF = c.z / ZW;
  const bigRise = t >= T.big ? moveTo(t, T.big, 430, 0, T.bigLand - T.big, ease.out) : 430;
  cueSfx('thump', 'c11-big-land', t >= T.bigLand && t < T.bigLand + 0.2, 1150, {at: T.bigLand, hit: 0.02});
  const kk = 260 / (H + 40 - (540 + c.z * (FY - c.fy) - 260));
  const yh = 540 + c.z * (FY - c.fy);
  const off = 40 + pmod(-(c.fx - FX_END) * c.z / kk, 120);
  const textO = clamp01((c.z - 0.6) / 0.25);
  const dim = moveTo(t, T.s11, 0, 1, 0.6);
  const blaze = t >= T.kasar ? 0.45 + 0.55 * Math.exp(-(t - T.kasar) / 0.5) : 0;
  const hush = t >= T.fly ? moveTo(t, T.fly + 0.05, 0, 1, 0.55) : 0; // the row + the big tablet leave at the end
  const floorFlash = t >= T.akbar ? Math.exp(-(t - T.akbar) / 0.35) : 0;
  const rowO = (1 - hush) * (t < T.land ? 0 : 1);
  const arcOn = t >= T.s10;

  // the route (screen space, along the bases)
  const ry = 540 + c.z * (FY + 14 - c.fy);
  const rx0 = toScr(c, [XS(0) + 420, 0])[0], rx1 = toScr(c, [XS(6) - 360, 0])[0];
  const routeIn = t >= T.land ? ease.inOut(clamp01((t - T.land - 0.3) / 0.6)) : 0;
  const dash = Math.max(10, 26 * c.z), sw = Math.max(4, 9 * c.z);

  // S10: a light runs the route right → left, a tick on every base
  let runner: React.ReactNode = null;
  const re = t - T.kul;
  if (re >= 0 && re < 1.0) {
    const u = 6 * ease.inOut(clamp01(re / 0.8)), i0 = Math.min(5, Math.floor(u));
    const pa = arcBase(i0), pb = arcBase(i0 + 1), sx = lerp(pa[0], pb[0], u - i0), sy = lerp(pa[1], pb[1], u - i0);
    runner = <g opacity={1 - clamp01((re - 0.8) / 0.2)}><Glow x={sx} y={sy} rx={90} ry={40} color="#FFE07A" id="c11run" /><Sparkle x={sx} y={sy} r={26} color="#FFFFFF" /></g>;
  }
  ROUTE.forEach((_, k) => {
    const at = T.kul + 0.8 * ease.inOut(k / 6) * 0.98;
    cueSfx('tick', `c11-run-${k}`, t >= at && t < at + 0.15, arcSlot(k).x, {at, hit: 0.02, gain: 0.6});
  });

  // S11: gold streaks flow from the row along the floor into the big tablet's base
  const streaks: React.ReactNode[] = [];
  if (t >= T.yaksar && t < T.akbar + 0.2) {
    for (let k = 0; k < 7; k++) {
      const d = (t - T.yaksar - 0.1 * k) / 0.6;
      if (d <= 0 || d >= 1) continue;
      const a = arcBase(k), b: P2 = [bigX, bigY + (BH / 2) * bigF];
      const e = ease.inOut(d), mx = lerp(a[0], b[0], 0.5), my = Math.max(a[1], b[1]) + 60;
      const sx = (1 - e) * (1 - e) * a[0] + 2 * (1 - e) * e * mx + e * e * b[0], sy = (1 - e) * (1 - e) * a[1] + 2 * (1 - e) * e * my + e * e * b[1];
      streaks.push(<g key={k} opacity={Math.sin(Math.PI * d)}><Glow x={sx} y={sy} rx={70} ry={26} color={GOLD} id={`c11st${k}`} /><Sparkle x={sx} y={sy} r={18} color="#FFE9A8" /></g>);
    }
  }

  // S1: the chips fall from the globe and land as the row
  const chips: React.ReactNode[] = [];
  ROUTE.forEach((_, k) => {
    const at = T.chips + 0.08 * k, la = landAt(k);
    cueSfx('tick', `c11-chip-${k}`, t >= at && t < at + 0.15, 1300, {at, hit: 0.02, gain: 0.6});
    cueSfx('thump', `c11-land-${k}`, t >= la && t < la + 0.2, toScr(c, [XS(k), 0])[0], {at: la, hit: 0.02, gain: 0.7});
    if (t < at || t >= la + 0.05) return;
    const from = chipStart(k), to = toScr(c, [XS(k), TY]);
    const [x, y] = move(t, at, from, to, la - at, ease.in);
    chips.push(
      <g key={k}>
        <Sparkle x={x} y={y - 40} r={22} color="#FFE07A" />
        <RuleTablet t={t} id={`c11-chip-${k}`} mini x={x} y={y} w={64} h={72} seed={k + 3} />
      </g>,
    );
  });

  // the 8th tablet: rises on «مكان», «؟» on «يكسر», violet pulse on «أكبر», the «؟» flies up on «كل هذا»
  const qIn = t >= T.yaksar ? ease.out(clamp01((t - T.yaksar) / 0.45)) : 0;
  const pulse = t >= T.akbar ? Math.exp(-(t - T.akbar) / 0.4) : 0;
  const qFly = t >= T.fly;
  const qsc = (cc: {z: number}) => cc.z / ZW;
  const [qx, qy] = qFly ? move(t, T.fly, toScr(camAtT(T.fly), QW), [1060, 150], 0.6, ease.inOut) : toScr(c, QW);
  const qs = qFly ? moveTo(t, T.fly, qsc(camAtT(T.fly)), 0.22, 0.6) : qsc(c);
  const qo = qFly ? 1 - clamp01((t - T.fly - 0.4) / 0.2) : qIn;
  if (qFly) cueSfx('whoosh', 'c11-qfly', t < T.fly + 0.3, 1060, {at: T.fly, hit: 0.2});

  // the globe comes back down into C09's place
  const gDown = t >= T.fly + 0.1 ? moveTo(t, T.fly + 0.1, -1100, 0, 0.68) : -1100;

  return (
    <g>
      <NightSky t={t} id="c11sky" />
      {/* the C08 globe steps back and stays faint up high (S1) */}
      {t < T.s2 && <OldGlobe t={t} />}
      <g opacity={t < T.land ? backK(t) : 1}><RowFloor t={t} yh={yh} off={off} flash={floorFlash} /></g>
      {/* the route */}
      {routeIn > 0 && rowO > 0 && t < T.s10 && (
        <g opacity={rowO * (1 - 0.4 * dim)}>
          <line x1={rx0} y1={ry} x2={lerp(rx0, rx1, routeIn)} y2={ry} stroke={OUT} strokeWidth={sw + 6} strokeLinecap="round" strokeDasharray={`${dash} ${dash * 0.8}`} />
          <line x1={rx0} y1={ry} x2={lerp(rx0, rx1, routeIn)} y2={ry} stroke={GOLD} strokeWidth={sw} strokeLinecap="round" strokeDasharray={`${dash} ${dash * 0.8}`} />
        </g>
      )}
      {/* the route along the arc's bases (S10–S11) */}
      {t >= T.s10 && rowO > 0 && (
        <g opacity={rowO * (1 - 0.4 * dim)}>
          <polyline points={ROUTE.map((_, k) => arcBase(k).join(',')).join(' ')} fill="none" stroke={OUT} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="22 18" />
          <polyline points={ROUTE.map((_, k) => arcBase(k).join(',')).join(' ')} fill="none" stroke={GOLD} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="22 18" />
        </g>
      )}
      {runner}
      {/* the row (world) */}
      <g transform={arcOn ? '' : camStr(c)}>
        <g opacity={rowO} transform={`translate(0 ${(140 * ease.in(hush)).toFixed(1)})`}>
          {(arcOn ? [0, 6, 1, 5, 2, 4, 3] : [0, 1, 2, 3, 4, 5, 6]).map((k) => {
            const id = ROUTE[k];
            if (t < landAt(k)) return null;
            const q = popRef(clamp01((t - landAt(k)) / 0.3));
            const lit = t >= LIT[k] ? ease.out(clamp01((t - LIT[k]) / 0.35)) : 0;
            const near = arcOn || Math.abs(XS(k) - c.fx) < 1500 / c.z;
            if (!near) return null;
            const sl = arcSlot(k);
            const tr = arcOn ? `translate(${sl.x} ${sl.y}) scale(${sl.s})` : `translate(${XS(k)} ${TY}) translate(0 ${TH / 2}) scale(${q.sx.toFixed(4)} ${q.sy.toFixed(4)}) translate(0 ${-TH / 2})`;
            return (
              <g key={id} transform={tr} opacity={q.o * (1 - 0.45 * dim)}>
                {arcOn && <ellipse cx={0} cy={TH / 2 + 22} rx={TW * 0.55} ry={34} fill="#05030F" opacity={0.45} />}
                {id === 'darvaza' && <Flames t={t} />}
                <RecapTablet t={t} i={k} s={{lit, blaze, dim, textO, z: c.z, tag: arcOn || Math.abs(toScr(c, [XS(k), 0])[0] - 960) + (TW * c.z) / 2 < 950}} />
                {id === 'wahbah' && <Spray t={t} />}
                {id === 'darvaza' && <Embers t={t} />}
                {id === 'natron' && <Nest t={t} />}
                {id === 'socotra' && <GhostTree t={t} />}
                {id === 'dallol' && <Bubbles t={t} />}
                {id === 'dallol' && <Sprout t={t} />}
                {id === 'hitan' && <Whale t={t} />}
                {id === 'richat' && <EyeRings t={t} />}
                {t < T.s10 && <RevealRing t={t} at={LIT[k]} x={0} y={DISC_Y} r={170} boom={false} />}
                {id === 'hitan' && <RevealRing t={t} at={T.legs} x={-40} y={DISC_Y - 10} r={90} boom={false} />}
                {/* S10: chips burst from every crack on «كسر» */}
                {t >= T.kasar && t < T.kasar + 1.2 && Array.from({length: 6}, (_, j) => {
                  const e = t - T.kasar;
                  const vx = (rand(k * 11 + j * 3) - 0.5) * 900, vy = -500 - rand(k * 5 + j) * 500;
                  const x = vx * e, y = -40 + vy * e + 0.5 * 2600 * e * e;
                  return <path key={j} d="M-16 -6 L4 -16 L16 2 L-2 14 Z" transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(e * 500 + j * 60).toFixed(0)})`} fill="#A39BBE" stroke={OUT} strokeWidth={4} opacity={clamp01(1.4 - e * 1.4)} />;
                })}
              </g>
            );
          })}
        </g>
      </g>
      {/* the 8th, giant DARK tablet (no text, violet rim, uncracked) — in front of the dimmed row, centre-right */}
      <g opacity={1 - hush} transform={`translate(0 ${(140 * ease.in(hush)).toFixed(1)})`}>
          {t >= T.big - 0.01 && (
            <g>
              <Glow x={bigX} y={bigY + bigRise} rx={BW * 0.95 * bigF} ry={BH * 0.7 * bigF} color={VIOLET} o={0.35 + 0.65 * pulse + 0.25 * qIn} id="c11big" />
              <RuleTablet t={t} id="c11-big" x={bigX} y={bigY + bigRise} w={BW * bigF} h={BH * bigF} stone="dark" glow={VIOLET} at={T.big} seed={9} />
              {/* floor dust as it rises */}
              {t < T.big + 1 && Array.from({length: 10}, (_, j) => {
                const e = t - T.big, sd = j % 2 ? 1 : -1;
                const x = bigX + sd * (BW / 2 - 20 + 260 * ease.out(clamp01(e / 0.8)) * (0.5 + rand(j) * 0.6)) * bigF, y = bigY + (BH / 2 + 10) * bigF - 50 * Math.sin(Math.PI * clamp01(e / 0.9)) * rand(j * 3);
                return <circle key={j} cx={x} cy={y} r={14 + rand(j * 7) * 14} fill="#6E6888" opacity={0.6 * (1 - clamp01(e / 1))} />;
              })}
            </g>
          )}
      </g>
      {/* the black «؟» (screen space so it can fly off the tablet) */}
      {qo > 0.01 && t >= T.yaksar && (
        <g transform={`translate(${qx.toFixed(1)} ${qy.toFixed(1)}) scale(${(qs * (1 + 0.12 * pulse)).toFixed(4)})`} opacity={qo}>
          <Glow x={0} y={0} rx={230} color={VIOLET} o={0.6 + 0.4 * pulse} id="c11q" />
          <text x={0} y={105} textAnchor="middle" fontFamily={nightFont()} fontWeight={800} fontSize={320} fill="#0B0618" stroke="#C9A2FF" strokeWidth={8} paintOrder="stroke" {...lb('text', 'c11-q', '؟')}>؟</text>
        </g>
      )}
      {/* the globe returns (C09 S1's globe, exactly) */}
      {gDown > -1099 && (
        <g transform={`translate(0 ${gDown.toFixed(1)})`}>
          <g transform={globeCamT(t, {t, ...GP9})}>
            <GlobeBoard t={t} {...GP9} />
          </g>
        </g>
      )}
      {/* S1 chips in flight */}
      {chips}
      {/* S10: «كل مكان كسر قاعِدة» */}
      {t >= T.kul && t < T.s11 + 0.3 && (
        <WordPop t={t} id="c11-words" y={200} size={130} right={960 + WP_W / 2} out={T.s11}
          words={[{w: 'كل', at: T.kul}, {w: 'مكان', at: T.makan}, {w: 'كسر', at: T.kasar, tone: 'gold'}, {w: 'قاعِدة', at: T.qaeda}]} />
      )}
      <Flash t={t} at={T.kasar} strength={0.3} />
      <Flash t={t} at={T.akbar} strength={0.22} color="#B98BFF" />
    </g>
  );
};

export const S1: React.FC<{t: number}> = ({t}) => <Recap t={t} />;
export const S2: React.FC<{t: number}> = ({t}) => <Recap t={t} />;
export const S3: React.FC<{t: number}> = ({t}) => <Recap t={t} />;
export const S4: React.FC<{t: number}> = ({t}) => <Recap t={t} />;
export const S5: React.FC<{t: number}> = ({t}) => <Recap t={t} />;
export const S6: React.FC<{t: number}> = ({t}) => <Recap t={t} />;
export const S7: React.FC<{t: number}> = ({t}) => <Recap t={t} />;
export const S8: React.FC<{t: number}> = ({t}) => <Recap t={t} />;
export const S9: React.FC<{t: number}> = ({t}) => <Recap t={t} />;
export const S10: React.FC<{t: number}> = ({t}) => <Recap t={t} />;
export const S11: React.FC<{t: number}> = ({t}) => <Recap t={t} />;
