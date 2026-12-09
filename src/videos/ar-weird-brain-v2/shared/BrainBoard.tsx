/**
 * BrainBoard — THE SPINE of ar-weird-brain (the video returns to it ~12 times). A big glowing BRAIN floating over a
 * HoloRing on the home stage (art `glowing-brain` with the HeroObject finish; code fallback = a drawn two-lobed brain),
 * an ARC of 10 round SOCKETS around it (#1 at the RIGHT end → over the top → #10 at the LEFT end — Arabic order; dark
 * glass disc, gold rim, its number in a badge on the rim), thin glowing NERVE lines from each socket to the brain.
 * - ghostAt: sockets 1–9 pop in as dim «؟» discs right → left, 0.18 s apart (tick each) — the hook's road map.
 * - lockAt: socket #10 wears a gold PADLOCK with «؟» (low boom); unlockAt: the padlock bursts open (boom + shimmer).
 * - item.titleAt: the chapter's spoken title — the socket lights in its tone, «؟» glows, the name pill pops.
 * - item.at: the icon flies out of the brain along its nerve and SNAPS into the socket (pressIn, thump), ring pulse
 *   (sparkle), the nerve flashes. at = 0 → not placed yet (the socket stays a «؟» ghost).
 * - item.tagAt: a mini red «خلل؟» GlitchTag hangs on the socket; flipAt[n − 1] flips it to item.tag ('shield' | 'battery').
 * - recapAt: every socket pulses 1 → 10, 0.35 s apart; its name pops in ONE pill under the brain (no pile-up).
 * - stringsAt: THE TEASE — the gold `puppet-cross` slides down into the top of the frame, 4 gold strings drop onto the
 *   brain, the brain sways once like a marionette, glints run along the strings (swish).
 * Layout at the default camera (x 960, y 470, s 1): sockets inside x 262–1658, y 112–620; every pill above y 700 → the
 * bottom band (y > 880) stays free for the chapter-title WordPop and the corner x > 1600, y > 640 for AZTIKA smallRight.
 * Props (BrainBoardProps): t · id · x (960) · y (470: brain centre) · s (1) · h (400: brain height) · at? (board pops in)
 *   · items: BoardItem[] {n 1–10, name, titleAt?, at?, tagAt?, tag?, icon? {src | draw}, tone?, from? {x, y}} · lockAt? ·
 *   unlockAt? · ghostAt? · focus? BoardFocus[] {at, n | 'all', zoom? (1.45), dur? (1.1)} (none → automatic: each titleAt,
 *   unlock, recap, strings) · recapAt? · flipAt? number[] (index = n − 1) · stringsAt? · labels ('focus' | 'all' | 'none')
 *   · brainSrc ('glowing-brain') · brainAr (1.3) · glow ('#D46BFF'). Pass the board straight in: {...board} (board.json).
 * Helpers: brainCamT(t, P) (camera: eased travel + push toward the socket, idle push, pull back for recap/strings; never
 *   below 1× so the sky never shows its edge) · socketXY(n, P) · <BoardStage t id board={…} /> = NightSky + wide GridFloor
 *   + BrainBoard under brainCamT (one line per board visit; returns SVG for a custom shot / NightScreen).
 * Origin: ar-weird-brain (2026-12-04). Screen coordinates (inside NightScreen).
 */
import React from 'react';
import {clamp01, ease, lerp, pressIn} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {GridFloor, NPill, NightSky, Sparkle, nightFont, textWidth} from '../../../kit/night';
import {HeroObject} from '../../../kit/night-fx';
import {HoloRing} from '../../../kit/night-worlds';
import {cueSfx} from '../../../kit/sfx';
import {ArtIcon, IconSpec, drawBrain} from './icons';
import {GlitchTag} from './GlitchTag';
import {OUT, artFile, mixH, popAt, swingKick} from './util';

export type BoardItem = {n: number; name: string; titleAt?: number; at?: number; tagAt?: number; tag?: string; icon?: IconSpec; tone?: string; from?: {x: number; y: number}};
export type BoardFocus = {at: number; n: number | 'all'; zoom?: number; dur?: number};
export type BrainBoardProps = {
  t: number; id: string; x?: number; y?: number; s?: number; h?: number; at?: number;
  items: BoardItem[]; lockAt?: number; unlockAt?: number; ghostAt?: number; focus?: BoardFocus[];
  recapAt?: number; flipAt?: number[]; stringsAt?: number; labels?: 'focus' | 'all' | 'none';
  brainSrc?: string; brainAr?: number; glow?: string;
};

const RAD = Math.PI / 180;
const GOLD = '#FCC018';
const ARC = {rx: 698, ry: 378, dy: 70, a0: 4, a1: 176, r: 58};
const live = (v: number | undefined) => (v !== undefined && v > 0 ? v : undefined);

/** the 10 socket angles, spaced by EQUAL arc length along the ellipse (even gaps at the sides and the top) */
const PHI: number[] = (() => {
  const M = 600, cum = [0];
  const at = (i: number) => (ARC.a0 + ((ARC.a1 - ARC.a0) * i) / M) * RAD;
  for (let i = 1; i <= M; i++) cum.push(cum[i - 1] + Math.hypot(ARC.rx * (Math.cos(at(i)) - Math.cos(at(i - 1))), ARC.ry * (Math.sin(at(i)) - Math.sin(at(i - 1)))));
  return Array.from({length: 10}, (_, n) => {
    const L = (cum[M] * n) / 9;
    let i = 0;
    while (i < M && cum[i + 1] < L) i++;
    return at(i);
  });
})();
/** a socket's centre (board coordinates, without the camera) */
export const socketXY = (n: number, P: {x?: number; y?: number; s?: number}): [number, number] => {
  const x = P.x ?? 960, y = P.y ?? 470, s = P.s ?? 1;
  const phi = PHI[Math.max(0, Math.min(9, n - 1))];
  return [x + s * ARC.rx * Math.cos(phi), y + s * (ARC.dy - ARC.ry * Math.sin(phi))];
};
const ghostT = (n: number, P: BrainBoardProps) => {
  const g = live(P.ghostAt);
  const gt = g !== undefined ? g + (n - 1) * 0.18 : P.at ?? -1e9;
  return n === 10 && live(P.lockAt) !== undefined ? Math.min(P.lockAt as number, gt) : gt;
};

type FocusT = {at: number; n: number | 'all'; zoom: number; dur: number};
const focusList = (P: BrainBoardProps): FocusT[] => {
  const f: BoardFocus[] = P.focus ?? [
    ...P.items.filter((it) => live(it.titleAt) !== undefined).map((it) => ({at: (it.titleAt as number) - 0.2, n: it.n})),
    ...(live(P.unlockAt) !== undefined ? [{at: (P.unlockAt as number) - 0.3, n: 10}] : []),
    ...(live(P.recapAt) !== undefined ? [{at: (P.recapAt as number) - 0.3, n: 'all' as const}] : []),
    ...(live(P.stringsAt) !== undefined ? [{at: (P.stringsAt as number) - 0.2, n: 'all' as const}] : []),
  ];
  return f.map((q) => ({at: q.at, n: q.n, zoom: q.zoom ?? (q.n === 'all' ? 1 : 1.45), dur: q.dur ?? 1.1})).sort((a, b) => a.at - b.at);
};

/** the board camera — use as <g transform={brainCamT(t, P)}> around the floor + board */
export const brainCamT = (t: number, P: BrainBoardProps) => {
  const x = P.x ?? 960, y = P.y ?? 470;
  const target = (f: FocusT): [number, number, number] => {
    if (f.n === 'all') return [960, 540, f.zoom];
    const [sx, sy] = socketXY(f.n, P);
    return [lerp(sx, x, 0.3), lerp(sy + 50, y, 0.3), f.zoom];
  };
  let cur: [number, number, number] = [960, 540, 1], last = -1e9;
  for (const f of focusList(P)) {
    if (t < f.at) break;
    const to = target(f), k = ease.inOut(clamp01((t - f.at) / f.dur));
    const from = cur;
    cur = [lerp(from[0], to[0], k), lerp(from[1], to[1], k), lerp(from[2], to[2], k)];
    last = f.at;
  }
  let [cx, cy, z] = cur;
  z *= 1 + Math.min(0.07, 0.0035 * Math.max(0, t - Math.max(last, P.at ?? -1e9, t - 40)));
  z = Math.max(1, z);
  cx = Math.max(960 / z, Math.min(1920 - 960 / z, cx));
  cy = Math.max(540 / z, Math.min(1080 - 540 / z, cy));
  return `translate(960 540) scale(${z.toFixed(4)}) translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})`;
};

/** the nerve from the brain edge to a socket: quadratic curve points */
const nerve = (n: number, P: BrainBoardProps) => {
  const x = P.x ?? 960, y = P.y ?? 470, s = P.s ?? 1, h = (P.h ?? 400) * s, w = h * 1.3;
  const [sx, sy] = socketXY(n, P);
  const a = Math.atan2(sy - y, sx - x);
  const ex = x + Math.cos(a) * w * 0.4, ey = y + Math.sin(a) * h * 0.4;
  const mx = (sx + ex) / 2, my = (sy + ey) / 2 - 40 * s;
  const at = (u: number): [number, number] => [(1 - u) * (1 - u) * ex + 2 * u * (1 - u) * mx + u * u * sx, (1 - u) * (1 - u) * ey + 2 * u * (1 - u) * my + u * u * sy];
  return {d: `M${ex.toFixed(1)} ${ey.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${sx.toFixed(1)} ${sy.toFixed(1)}`, at, ex, ey};
};

/** the gold padlock with «؟» (centre 0,0, ≈ 96 wide); `open` 0..1 lifts + swings the shackle */
const Padlock: React.FC<{open: number; g: string}> = ({open, g}) => (
  <g>
    <defs>
      <linearGradient id={`${g}pl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE07A" /><stop offset="1" stopColor="#D9920E" /></linearGradient>
    </defs>
    <g transform={`translate(30 ${-14 - 26 * open}) rotate(${-38 * open}) translate(-30 0)`}>
      <path d="M-30 -10 V-34 A30 30 0 0 1 30 -34 V-10" fill="none" stroke={OUT} strokeWidth={22} strokeLinecap="round" />
      <path d="M-30 -10 V-34 A30 30 0 0 1 30 -34 V-10" fill="none" stroke="#E8C25A" strokeWidth={11} strokeLinecap="round" />
    </g>
    <rect x={-48} y={-22} width={96} height={78} rx={16} fill={`url(#${g}pl)`} stroke={OUT} strokeWidth={7} />
    <path d="M-36 -10 H20" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.55} />
    <text x={0} y={20} fontSize={58} fontWeight={800} fontFamily={nightFont()} textAnchor="middle" dominantBaseline="central" fill="#3A2200">؟</text>
  </g>
);

const Burst: React.FC<{t: number; at: number; color: string; r: number; n?: number}> = ({t, at, color, r, n = 7}) => {
  const e = t - at;
  if (e < 0 || e > 0.8) return null;
  const k = ease.out(clamp01(e / 0.7));
  return (
    <g>
      <circle r={r * (1 + 0.9 * k)} fill="none" stroke={color} strokeWidth={10 * (1 - k) + 2} opacity={1 - k} />
      {Array.from({length: n}, (_, i) => {
        const a = (i / n) * Math.PI * 2 + 0.3;
        return <Sparkle key={i} x={Math.cos(a) * r * (1 + 1.1 * k)} y={Math.sin(a) * r * (1 + 1.1 * k)} r={16 * (1 - k * 0.6)} o={1 - k} color="#FFF4C8" />;
      })}
    </g>
  );
};

export const BrainBoard: React.FC<BrainBoardProps> = (P) => {
  const {t, id, x = 960, y = 470, s = 1, h: h0 = 400, at, items, recapAt, flipAt = [], labels = 'focus', brainSrc = 'glowing-brain', brainAr = 1.3, glow = '#D46BFF'} = P;
  if (at !== undefined && t < at) return null;
  const g = uid('wbb', id);
  const h = h0 * s, R = ARC.r * s;
  const lockAt = live(P.lockAt), unlockAt = live(P.unlockAt), stringsAt = live(P.stringsAt), recap = live(recapAt);
  const byN = new Map(items.map((it) => [it.n, it]));
  const bq = popAt(t, at);

  // ── the brain's float + marionette sway (strings)
  const fl = Math.sin(t * 1.3) * 8 * s;
  const strT = stringsAt !== undefined ? t - stringsAt : -1;
  const sway = stringsAt !== undefined ? swingKick(t, stringsAt + 1.25, 7, 4.2, 1.1) + (strT > 1.25 ? Math.sin((t - stringsAt - 1.25) * 1.6) * 1.2 * clamp01(strT - 2.5) : 0) : 0;
  const pivotY = y - h * 0.5 - 190 * s;
  const brainFile = artFile(brainSrc);
  const brainDraw = (hh: number) => (brainFile ? <image href={brainFile} x={(-hh * brainAr) / 2} y={-hh / 2} width={hh * brainAr} height={hh} preserveAspectRatio="xMidYMid meet" /> : drawBrain(hh));

  // ── current focus item for the name pill ('focus' labels)
  const shown = items
    .map((it) => ({it, from: live(it.titleAt) ?? live(it.at)}))
    .filter((q) => q.from !== undefined && t >= (q.from as number))
    .sort((a, b) => (a.from as number) - (b.from as number));
  const focusN = shown.length ? shown[shown.length - 1].it.n : -1;
  const inRecap = recap !== undefined && t >= recap - 0.2 && t < recap + 10 * 0.35 + 1.4;

  // ── sockets
  const sockets: React.ReactNode[] = [];
  const nerves: React.ReactNode[] = [];
  const flyers: React.ReactNode[] = [];
  const tags: React.ReactNode[] = [];
  const pills: React.ReactNode[] = [];
  for (let n = 1; n <= 10; n++) {
    const it = byN.get(n);
    const vAt = ghostT(n, P);
    if (t < vAt) continue;
    const [sx, sy] = socketXY(n, P);
    if (live(P.ghostAt) !== undefined && n < 10) cueSfx('tick', `wbb-ghost-${id}-${n}`, t < vAt + 0.2, sx, {at: vAt, hit: 0.12});
    const q = popAt(t, vAt);
    const tone = it?.tone ?? GOLD;
    const titled = it && live(it.titleAt) !== undefined && t >= (it.titleAt as number);
    const iat = it ? live(it.at) : undefined;
    const placed = iat !== undefined && t >= iat;
    const lit = placed || titled || (n === 10 && unlockAt !== undefined && t >= unlockAt);
    const rT = recap !== undefined ? recap + (n - 1) * 0.35 : undefined;
    const rp = rT !== undefined && t >= rT && t < rT + 0.45 ? Math.sin(Math.PI * clamp01((t - rT) / 0.45)) : 0;
    if (rT !== undefined) cueSfx('pop', `wbb-recap-${id}-${n}`, t >= rT && t < rT + 0.2, sx, {at: rT, hit: 0.1});
    const flash = iat !== undefined ? Math.max(0, 1 - Math.abs(t - iat + 0.1) / 0.6) : 0;

    // nerve line
    const nv = nerve(n, P);
    nerves.push(
      <g key={'n' + n} opacity={q.o}>
        <path d={nv.d} fill="none" stroke={lit ? tone : '#7A5AD8'} strokeWidth={(lit ? 10 : 6) * s} opacity={lit ? 0.25 + 0.5 * Math.max(flash, rp) : 0.12} filter={`url(#${g}bl)`} />
        <path d={nv.d} fill="none" stroke={lit ? mixH(tone, '#FFFFFF', 0.35 + 0.5 * Math.max(flash, rp)) : '#8B74D8'} strokeWidth={(lit ? 4 : 2.5) * s} opacity={lit ? 0.85 : 0.35} strokeDasharray={lit ? undefined : `${8 * s} ${10 * s}`} />
        {placed && (() => {
          // a calm spark travelling socket → brain every ~2.6 s (the frame stays alive)
          const ph = ((t + n * 0.71) % 2.6) / 1.1;
          if (ph > 1) return null;
          const [px, py] = nv.at(1 - ease.inOut(ph));
          return <circle cx={px} cy={py} r={6 * s} fill="#FFFFFF" opacity={Math.sin(Math.PI * ph) * 0.9} />;
        })()}
      </g>,
    );

    // the flying icon (brain → socket) during the 0.55 s before `at`
    if (it && iat !== undefined && t >= iat - 0.55 && t < iat) {
      const k = ease.inOut(clamp01((t - (iat - 0.55)) / 0.55));
      let px: number, py: number;
      if (it.from) { px = lerp(it.from.x, sx, k); py = lerp(it.from.y, sy, k) - Math.sin(Math.PI * k) * 60 * s; }
      else [px, py] = nv.at(k);
      flyers.push(
        <g key={'f' + n} transform={`translate(${px} ${py}) scale(${lerp(0.45, 1.1, k)})`}>
          <circle r={R} fill={tone} opacity={0.35} filter={`url(#${g}bl)`} />
          <ArtIcon icon={it.icon} s={R * 1.55} />
        </g>,
      );
    }
    if (iat !== undefined) cueSfx('thump', `wbb-snap-${id}-${n}`, t >= iat && t < iat + 0.2, sx, {at: iat, hit: 0.03});
    if (iat !== undefined) cueSfx('sparkle', `wbb-ring-${id}-${n}`, t >= iat + 0.05 && t < iat + 0.3, sx, {at: iat + 0.06, hit: 0.1});

    const press = placed ? pressIn((t - (iat as number)) / 0.165) : {s: 1, o: 1};
    const lockOn = n === 10 && lockAt !== undefined && t >= lockAt && (unlockAt === undefined || t < unlockAt + 0.6);
    const sc = q.s * (1 + 0.16 * rp);
    sockets.push(
      <g key={'s' + n} transform={`translate(${sx} ${sy}) scale(${sc})`} opacity={q.o} {...lb('object', `${id}-sock${n}`)}>
        <circle r={R * 1.35} fill={lit ? tone : '#6A4AD8'} opacity={lit ? 0.38 + 0.4 * Math.max(flash, rp) : 0.14} filter={`url(#${g}bl)`} />
        <circle r={R + 6 * s} fill={lit ? GOLD : '#8A6A1A'} stroke={OUT} strokeWidth={6 * s} />
        <circle r={R - 2 * s} fill={`url(#${g}glass)`} />
        {lit && <circle r={R - 2 * s} fill={tone} opacity={placed ? 0.22 : 0.16} />}
        {placed ? (
          <g transform={`scale(${press.s})`} opacity={press.o}><ArtIcon icon={it?.icon} s={R * 1.55} /></g>
        ) : (
          !lockOn && <text x={0} y={4 * s} fontSize={70 * s} fontWeight={800} fontFamily={nightFont()} textAnchor="middle" dominantBaseline="central" fill={lit ? mixH(tone, '#FFFFFF', 0.4) : '#B9A8F0'} opacity={lit ? 1 : 0.5}>؟</text>
        )}
        <path d={`M${-R * 0.66} ${-R * 0.5} A${R * 0.85} ${R * 0.85} 0 0 1 ${-R * 0.1} ${-R * 0.82}`} fill="none" stroke="#FFFFFF" strokeWidth={5 * s} strokeLinecap="round" opacity={0.5} />
        {iat !== undefined && <Burst t={t} at={iat} color={tone} r={R} />}
        {it && live(it.titleAt) !== undefined && <Burst t={t} at={it.titleAt as number} color={tone} r={R} n={5} />}
        {rp > 0 && <circle r={R * (1.1 + 0.5 * (1 - rp))} fill="none" stroke={tone} strokeWidth={6 * s} opacity={rp} />}
      </g>,
    );
    // the number badge on the outer rim
    {
      const phi = PHI[n - 1];
      const bx = sx + Math.cos(phi) * R * 0.95, by = sy - Math.sin(phi) * R * 0.95 + 0.0;
      sockets.push(
        <g key={'b' + n} transform={`translate(${bx} ${by}) scale(${q.s})`} opacity={q.o}>
          <circle r={27 * s} fill="#1A1240" stroke={lit ? GOLD : '#8A6A1A'} strokeWidth={5 * s} />
          <text x={0} y={2 * s} fontSize={36 * s} fontWeight={800} fontFamily={nightFont()} textAnchor="middle" dominantBaseline="central" fill="#FFFFFF">{n}</text>
        </g>,
      );
    }
    // padlock (#10)
    if (lockOn) {
      const la = lockAt as number;
      cueSfx('boom', `wbb-lock-${id}`, Math.abs(t - la - 0.1) <= 0.1, sx, {at: la, hit: 0.05});
      const pin = pressIn((t - (lockAt as number)) / 0.165);
      const swing = swingKick(t, (lockAt as number) + 0.12, 9, 6, 2.2);
      let open = 0, drop = 0, lo = 1;
      if (unlockAt !== undefined && t >= unlockAt) {
        cueSfx('boom', `wbb-unlock-${id}`, t < unlockAt + 0.2, sx, {at: unlockAt, hit: 0.05});
        cueSfx('sparkle', `wbb-unlock2-${id}`, t >= unlockAt + 0.05 && t < unlockAt + 0.3, sx, {at: unlockAt + 0.08, hit: 0.1});
        const e = t - unlockAt;
        open = ease.out(clamp01(e / 0.16));
        drop = Math.pow(clamp01((e - 0.18) / 0.42), 2) * 260 * s;
        lo = 1 - clamp01((e - 0.35) / 0.25);
      }
      sockets.push(
        <g key="lock" transform={`translate(${sx} ${sy + 6 * s + drop}) rotate(${swing + open * -10}) scale(${s * pin.s})`} opacity={pin.o * lo}>
          <Padlock open={open} g={g} />
        </g>,
      );
    }
    if (n === 10 && unlockAt !== undefined) sockets.push(<g key="ub" transform={`translate(${sx} ${sy})`}><Burst t={t} at={unlockAt} color={GOLD} r={R * 1.2} n={9} /></g>);

    // red tag hanging on the socket
    if (it && live(it.tagAt) !== undefined) {
      const ang = Math.atan2(sy - (y + ARC.dy * s), sx - x);
      const side = Math.cos(ang) >= 0 ? 1 : -1;
      tags.push(
        <GlitchTag key={'t' + n} t={t} id={`${id}-tag${n}`} at={it.tagAt as number} mini x={sx + side * R * 0.2} y={sy + R * 1.05} rot={side * -8}
          flipAt={live(flipAt[n - 1])} truthKind={it.tag ?? 'check'} pin={{x: sx, y: sy + R * 0.7}} />,
      );
    }
    // name pill
    if (it && labels !== 'none' && !inRecap && (recap === undefined || t < recap)) {
      const from = live(it.titleAt) ?? iat;
      if (from !== undefined && t >= from && (labels === 'all' || n === focusN)) {
        const hasTag = live(it.tagAt) !== undefined && t >= (it.tagAt as number);
        const phi = PHI[n - 1], sideways = Math.abs(Math.cos(phi)) > 0.55;
        const pw = textWidth(it.name, 48 * s) + 64 * s, side = Math.cos(phi) >= 0 ? 1 : -1;
        const px = sideways ? sx - side * (R + 26 * s + pw / 2) : sx, py = sideways ? sy : sy + R + (hasTag ? 104 : 46) * s;
        pills.push(<NPill key={'p' + n} text={it.name} x={px} y={py} size={48 * s} kind="gold" id={`${id}-pill${n}`} p={(t - from) / 0.3} />);
      }
    }
  }
  // recap: one pill under the brain carries the name of the socket that pulses
  if (inRecap && recap !== undefined) {
    const k = Math.min(9, Math.max(0, Math.floor((t - recap) / 0.35)));
    const it = byN.get(k + 1);
    if (it && t >= recap) pills.push(<NPill key={'rp' + k} text={it.name} x={x} y={y + h * 0.5 + 64 * s} size={52 * s} kind="gold" id={`${id}-recap${k}`} p={(t - (recap + k * 0.35)) / 0.3} />);
  }

  // ── strings (the tease)
  let strings: React.ReactNode = null;
  if (stringsAt !== undefined && strT >= 0) {
    cueSfx('swish', `wbb-strings-${id}`, strT < 0.25, x, {at: stringsAt, hit: 0.3});
    cueSfx('whoosh', `wbb-strings2-${id}`, strT >= 0.7 && strT < 0.95, x, {at: stringsAt + 0.72, hit: 0.2});
    const cy = lerp(-260 * s, y - h * 0.5 - 205 * s, ease.out(clamp01(strT / 0.8)));
    const crossW = 300 * s;
    const ends: [number, number][] = [[-0.42 * crossW, 0], [0.42 * crossW, 0], [0, -0.32 * crossW], [0, 0.32 * crossW]];
    const att: [number, number][] = [[-h * 0.48, -h * 0.18], [h * 0.48, -h * 0.18], [-h * 0.16, -h * 0.42], [h * 0.16, -h * 0.42]];
    const crossRot = -sway * 0.6;
    const pd = clamp01((strT - 0.7) / 0.5);
    const rot = (px: number, py: number, deg: number, ox: number, oy: number): [number, number] => {
      const a = deg * RAD, dx = px - ox, dy = py - oy;
      return [ox + dx * Math.cos(a) - dy * Math.sin(a), oy + dx * Math.sin(a) + dy * Math.cos(a)];
    };
    const crossFile = artFile('puppet-cross');
    strings = (
      <g>
        {ends.map((e, i) => {
          const [ax, ay] = rot(x + e[0], cy + e[1], crossRot, x, cy);
          const [bx, by] = rot(x + att[i][0], y + fl + att[i][1], sway, x, pivotY);
          const ex = lerp(ax, bx, ease.out(pd)), ey = lerp(ay, by, ease.out(pd));
          const gl = ((t * 0.6 + i * 0.27) % 1);
          return (
            <g key={i}>
              <line x1={ax} y1={ay} x2={ex} y2={ey} stroke="#FFD75A" strokeWidth={10 * s} opacity={0.25} filter={`url(#${g}bl)`} />
              <line x1={ax} y1={ay} x2={ex} y2={ey} stroke="#FFE7A0" strokeWidth={3.5 * s} />
              {pd >= 1 && <Sparkle x={lerp(ax, bx, gl)} y={lerp(ay, by, gl)} r={12 * s} o={Math.sin(Math.PI * gl)} color="#FFF4C8" />}
            </g>
          );
        })}
        <g transform={`translate(${x} ${cy}) rotate(${crossRot})`}>
          <circle r={crossW * 0.45} fill={GOLD} opacity={0.22} filter={`url(#${g}bl)`} />
          {crossFile ? <image href={crossFile} x={-crossW / 2} y={-crossW / 2} width={crossW} height={crossW} preserveAspectRatio="xMidYMid meet" /> : <ArtIcon name="puppet-cross" s={crossW} />}
          {[0, 1, 2, 3].map((i) => {
            const tw = Math.max(0, Math.sin(t * 2.4 + i * 1.9));
            return tw > 0.1 ? <Sparkle key={i} x={ends[i][0]} y={ends[i][1]} r={8 + 16 * tw} o={tw} color="#FFFFFF" /> : null;
          })}
        </g>
      </g>
    );
  }

  return (
    <g opacity={bq.o}>
      <defs>
        <filter id={`${g}bl`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={10 * s} /></filter>
        <radialGradient id={`${g}glass`} cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#3A2A7A" /><stop offset="1" stopColor="#0E0828" />
        </radialGradient>
        <radialGradient id={`${g}aura`}>
          <stop offset="0" stopColor={glow} stopOpacity={0.5} /><stop offset="1" stopColor={glow} stopOpacity={0} />
        </radialGradient>
      </defs>
      <g transform={`translate(${x} ${y}) scale(${bq.s}) translate(${-x} ${-y})`}>
        <HoloRing x={x} y={y + h * 0.5 + 70 * s} rx={300 * s} t={t} />
        <ellipse cx={x} cy={y} rx={h * 1.05} ry={h * 0.78} fill={`url(#${g}aura)`} />
        {nerves}
        <g transform={`rotate(${sway} ${x} ${pivotY})`}>
          <HeroObject t={t} at={-10} draw={brainDraw} x={x} y={y + fl} h={h} ar={brainAr} glow={glow} float={false} sparkles={5} id={`${id}-brain`} />
        </g>
        {strings}
        {sockets}
        {tags}
        {flyers}
        {pills}
      </g>
    </g>
  );
};

/** one-line board visit for a custom shot: the night sky + wide floor + the board, all under the board camera */
export const BoardStage: React.FC<{t: number; id: string; board: Omit<BrainBoardProps, 't' | 'id'>; cam?: boolean; children?: React.ReactNode}> = ({t, id, board, cam = true, children}) => {
  const P = {...board, t, id} as BrainBoardProps;
  return (
    <g>
      <g transform={cam ? brainCamT(t, P) : undefined}>
        <NightSky t={t} id={`${id}-sky`} />
        <GridFloor id={`${id}-floor`} t={t} wide />
        <BrainBoard {...P} />
      </g>
      {children}
    </g>
  );
};
