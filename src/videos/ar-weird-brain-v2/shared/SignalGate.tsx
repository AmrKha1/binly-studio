/**
 * SignalGate — thousands of small signals vs the brain's gate (C05 phantom vibration · C06 Baader-Meinhof · C07 gaze).
 * A stream of tiny glowing signal CHIPS flows from the RIGHT toward a glowing gate in the middle (Arabic screen
 * direction), three kinds:
 *  · 'trash'  — most chips drop into a glowing bin under the gate (soft thud now and then);
 *  · 'filter' — a glowing mesh: chips bounce off; from openFor.at the chosen key passes through and lights GOLD (ding);
 *  · 'guard'  — a nervous faceless security guard (StoryPerson police) with a torch beam checks the stream; chips pass
 *    and fade; on each alarmAt a small chip stops at the gate as an ALARM: a red siren pops on the gate, red flashes,
 *    the guard points at it (error beep).
 * Props: t · id · x (960) · y (540: gate centre) · s (1) · kind · items: {key, color?, draw? (CHIP_ICONS / BRAIN_ICONS key
 *   or (s) => SVG), src? (art)}[] · rate (2.6 chips/s) · at (0: the stream is already full at `at`) · speed (420 px/s) ·
 *   lanes (300: the stream's height) · openFor? {key, at} · alarmAt? number[] · alarmKey? (the alarm chip's key; first
 *   item by default) · counter? {at, text} (a cyan pill above the gate) · seed (1) · out? (the stream stops).
 * Origin: ar-weird-brain (2026-12-04). Screen coordinates.
 */
import React from 'react';
import {clamp01, ease, lerp, rand} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {NPill, Sparkle} from '../../../kit/night';
import {StoryPerson} from '../../../kit/night-worlds';
import {cueSfx} from '../../../kit/sfx';
import {ArtIcon, BRAIN_ICONS} from './icons';
import {OUT, mixH} from './util';

type Draw = (s: number) => React.ReactNode;
const sc = (s: number, el: React.ReactNode) => <g transform={`scale(${s / 150})`}>{el}</g>;
/** tiny chip glyphs (drawn white on the chip): thread · twitch · itch · face · note · dot · buzz */
export const CHIP_ICONS: Record<string, Draw> = {
  thread: (s) => sc(s, <path d="M-56 10 Q-28 -30 0 10 T56 10" fill="none" stroke="#FFFFFF" strokeWidth={16} strokeLinecap="round" />),
  twitch: (s) => sc(s, <path d="M-56 0 L-30 0 L-14 -36 L8 36 L24 0 L56 0" fill="none" stroke="#FFFFFF" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />),
  itch: (s) => sc(s, <path d="M-40 -30 L-10 30 M0 -36 L22 30 M30 -30 L50 20" fill="none" stroke="#FFFFFF" strokeWidth={15} strokeLinecap="round" />),
  face: (s) => sc(s, <g><circle r={44} fill="none" stroke="#FFFFFF" strokeWidth={13} /><circle cx={-16} cy={-8} r={8} fill="#FFFFFF" /><circle cx={16} cy={-8} r={8} fill="#FFFFFF" /></g>),
  note: (s) => sc(s, <g><path d="M-6 30 V-44 L36 -54 V18" fill="none" stroke="#FFFFFF" strokeWidth={13} strokeLinejoin="round" /><circle cx={-20} cy={32} r={16} fill="#FFFFFF" /><circle cx={22} cy={20} r={16} fill="#FFFFFF" /></g>),
  buzz: (s) => sc(s, <g><rect x={-22} y={-40} width={44} height={80} rx={10} fill="none" stroke="#FFFFFF" strokeWidth={12} /><path d="M-44 -20 Q-54 0 -44 20 M44 -20 Q54 0 44 20" fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" /></g>),
  dot: (s) => sc(s, <circle r={22} fill="#FFFFFF" />),
};

export type GateItem = {key: string; color?: string; draw?: string | Draw; src?: string};
export type SignalGateProps = {
  t: number; id: string; x?: number; y?: number; s?: number; kind: 'trash' | 'filter' | 'guard'; items: GateItem[];
  rate?: number; at?: number; speed?: number; lanes?: number; openFor?: {key: string; at: number}; alarmAt?: number[];
  alarmKey?: string; counter?: {at: number; text: string}; seed?: number; out?: number;
};

const Chip: React.FC<{it: GateItem; r: number; lit?: number; alarm?: number; g: string}> = ({it, r, lit = 0, alarm = 0, g}) => {
  const col = alarm > 0 ? '#FF3B3B' : lit > 0 ? mixH(it.color ?? '#57D9FA', '#FCC018', lit) : it.color ?? '#57D9FA';
  const dr = it.draw;
  let icon: React.ReactNode = null;
  if (it.src) icon = <ArtIcon icon={{src: it.src}} s={r * 1.5} />;
  else if (typeof dr === 'function') icon = dr(r * 1.25);
  else if (dr && CHIP_ICONS[dr]) icon = CHIP_ICONS[dr](r * 1.25);
  else if (dr && BRAIN_ICONS[dr]) icon = <ArtIcon icon={{draw: dr}} s={r * 1.6} />;
  else icon = CHIP_ICONS.dot(r * 1.25);
  return (
    <g>
      <circle r={r * (1.9 + lit * 0.8 + alarm)} fill={col} opacity={0.32 + 0.2 * Math.max(lit, alarm)} filter={`url(#${g}bl)`} />
      <circle r={r} fill={mixH(col, '#0A0620', 0.55)} stroke={col} strokeWidth={r * 0.16} />
      <circle r={r + r * 0.1} fill="none" stroke={OUT} strokeWidth={r * 0.08} opacity={0.6} />
      {icon}
    </g>
  );
};

export const SignalGate: React.FC<SignalGateProps> = (P) => {
  const {t, id, x = 960, y = 540, s = 1, kind, items, rate = 2.6, at = 0, speed = 420, lanes = 300, openFor, alarmAt = [], alarmKey, counter, seed = 1, out} = P;
  const g = uid('wbgate', id);
  if (!items.length) return null;
  const dist = 1000 * s, T = dist / speed, r = 28 * s;
  const laneY = kind === 'guard' ? y - 90 * s : y;
  const gw = 150 * s, gh = 420 * s;
  const chips: React.ReactNode[] = [];
  const first = Math.floor((t - at - T - 1.4) * rate) - 1, last = Math.floor((t - at + T) * rate);
  const stopT = out ?? 1e9;
  for (let i = Math.max(first, Math.floor(-T * rate) - 2); i <= last; i++) {
    const ts = at - T + i / rate; // spawn time (the stream is already full at `at`)
    if (t < ts || ts > stopT) continue;
    const it = items[Math.floor(rand(seed * 31 + i * 3) * items.length) % items.length];
    const ly = laneY + (rand(seed * 17 + i * 5) - 0.5) * lanes * s;
    const e = t - ts;
    const cx0 = x + dist - speed * e, cy0 = ly + Math.sin(e * 2.2 + i) * 10 * s;
    const passes = openFor && it.key === openFor.key && ts + T >= openFor.at;
    if (e < T) {
      chips.push(<g key={i} transform={`translate(${cx0.toFixed(1)} ${cy0.toFixed(1)})`} opacity={clamp01(e / 0.3)}><Chip it={it} r={r} g={g} /></g>);
      continue;
    }
    const a = e - T; // after reaching the gate
    if (i % 4 === 0) cueSfx('tick', `wbgate-${id}-tick-${i}`, a < 0.15, x, {at: ts + T, hit: 0.02, gain: 0.6});
    if (passes || kind === 'guard') {
      const lit = passes ? clamp01(a / 0.2) : 0;
      if (passes && i % 3 === 0) cueSfx('ding', `wbgate-${id}-pass-${i}`, a < 0.2, x, {at: ts + T, hit: 0.02});
      const px = x - speed * a, o = passes ? 1 - clamp01((a - 1.2) / 0.4) : 1 - clamp01(a / 0.5);
      if (o <= 0) continue;
      chips.push(
        <g key={i} transform={`translate(${px.toFixed(1)} ${cy0.toFixed(1)}) scale(${passes ? 1 + 0.25 * lit : 1 - 0.4 * clamp01(a / 0.5)})`} opacity={o}>
          <Chip it={it} r={r} lit={lit} g={g} />
          {passes && <Sparkle x={0} y={-r * 1.4} r={r * 0.6} o={Math.sin(Math.min(Math.PI, a * 5))} color="#FFF4C8" />}
        </g>,
      );
    } else if (kind === 'trash') {
      const k = clamp01(a / 0.55);
      if (k >= 1) continue;
      if (i % 5 === 0) cueSfx('thump', `wbgate-${id}-bin-${i}`, a > 0.45 && a < 0.6, x, {at: ts + T + 0.5, hit: 0.02, gain: 0.7});
      const px = lerp(x + 20 * s, x, k), py = lerp(cy0, y + 250 * s, ease.in(k));
      chips.push(<g key={i} transform={`translate(${px.toFixed(1)} ${py.toFixed(1)}) scale(${1 - 0.5 * k})`} opacity={1 - clamp01((k - 0.75) / 0.25)}><Chip it={it} r={r} g={g} /></g>);
    } else {
      const k = clamp01(a / 0.8);
      if (k >= 1) continue;
      const px = x + gw * 0.5 + 260 * s * ease.out(k), py = cy0 + (rand(i) - 0.5) * 160 * s * ease.out(k);
      chips.push(<g key={i} transform={`translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${k * 90})`} opacity={1 - k}><Chip it={it} r={r} g={g} /></g>);
    }
  }

  // alarms
  const aItem = items.find((q) => q.key === alarmKey) ?? items[0];
  let alarmNow = 0, alarmEl: React.ReactNode = null;
  alarmAt.forEach((aa, k) => {
    const e = t - (aa - T);
    if (e < 0) return;
    cueSfx('error', `wbgate-${id}-alarm-${k}`, t >= aa && t < aa + 0.25, x, {at: aa, hit: 0.03});
    const arrive = Math.min(e, T);
    const cx = x + gw * 0.5 + r * 1.6 + (dist - speed * arrive);
    const hold = t - aa;
    const o = hold > 2.2 ? 1 - clamp01((hold - 2.2) / 0.4) : 1;
    if (o <= 0) return;
    if (hold >= 0 && hold < 2.4) alarmNow = Math.max(alarmNow, hold < 2 ? 1 : 1 - (hold - 2) / 0.4);
    const pulse = hold >= 0 ? 0.5 + 0.5 * Math.sin(hold * 12) : 0;
    alarmEl = (
      <g key={'al' + k} transform={`translate(${cx.toFixed(1)} ${laneY}) scale(${hold >= 0 ? 1.15 + 0.1 * pulse : 0.8})`} opacity={o}>
        <Chip it={aItem} r={r * 0.8} alarm={hold >= 0 ? pulse : 0} g={g} />
      </g>
    );
  });

  // gate
  const gx = x, top = y - gh / 2, bot = y + gh / 2;
  const gateCol = alarmNow > 0 ? mixH('#57D9FA', '#FF3B3B', alarmNow) : kind === 'trash' ? '#B27CFF' : '#57D9FA';
  const pillar = (px: number) => (
    <g>
      <rect x={px - 16 * s} y={top} width={32 * s} height={gh} rx={14 * s} fill="#1A1240" stroke={OUT} strokeWidth={6 * s} />
      <rect x={px - 6 * s} y={top + 20 * s} width={12 * s} height={gh - 40 * s} rx={6 * s} fill={gateCol} />
    </g>
  );
  const sirenOn = alarmNow > 0;
  return (
    <g>
      <defs>
        <filter id={`${g}bl`} x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation={9 * s} /></filter>
        <filter id={`${g}bl2`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={26 * s} /></filter>
      </defs>
      {/* the brain-side glow (left of the gate) */}
      <ellipse cx={gx - 420 * s} cy={y} rx={360 * s} ry={300 * s} fill={kind === 'trash' ? '#B27CFF' : '#57D9FA'} opacity={0.12} filter={`url(#${g}bl2)`} />
      {kind === 'trash' && (
        <g>
          <ellipse cx={gx} cy={y + 262 * s} rx={130 * s} ry={30 * s} fill="#B27CFF" opacity={0.45} filter={`url(#${g}bl)`} />
          <path d={`M${gx - 110 * s} ${y + 230 * s} L${gx - 86 * s} ${y + 360 * s} H${gx + 86 * s} L${gx + 110 * s} ${y + 230 * s} Z`} fill="#2A1A5A" stroke={OUT} strokeWidth={7 * s} strokeLinejoin="round" />
          <ellipse cx={gx} cy={y + 230 * s} rx={110 * s} ry={22 * s} fill="#0E0828" stroke="#B27CFF" strokeWidth={5 * s} />
          {[-50, 0, 50].map((dx) => <line key={dx} x1={gx + dx * s} y1={y + 262 * s} x2={gx + dx * 0.85 * s} y2={y + 340 * s} stroke="#B27CFF" strokeWidth={5 * s} opacity={0.6} />)}
        </g>
      )}
      <rect x={gx - gw / 2} y={top} width={gw} height={gh} fill={gateCol} opacity={0.12 + 0.12 * alarmNow} filter={`url(#${g}bl2)`} />
      {kind === 'filter' && (
        <g opacity={0.8}>
          {Array.from({length: 9}, (_, i) => <line key={'h' + i} x1={gx - gw / 2} y1={top + (i + 1) * gh / 10} x2={gx + gw / 2} y2={top + (i + 1) * gh / 10} stroke={gateCol} strokeWidth={3 * s} />)}
          {[-0.25, 0, 0.25].map((f) => <line key={f} x1={gx + f * gw} y1={top} x2={gx + f * gw} y2={bot} stroke={gateCol} strokeWidth={3 * s} />)}
          {openFor && t >= openFor.at && (
            <rect x={gx - gw / 2} y={laneY - lanes * s * 0.6} width={gw} height={lanes * s * 1.2} fill="#FCC018" opacity={0.18 * clamp01((t - openFor.at) / 0.3)} />
          )}
        </g>
      )}
      {pillar(gx - gw / 2)}
      {pillar(gx + gw / 2)}
      <path d={`M${gx - gw / 2 - 20 * s} ${top + 6 * s} Q${gx} ${top - 70 * s} ${gx + gw / 2 + 20 * s} ${top + 6 * s}`} fill="none" stroke={OUT} strokeWidth={26 * s} strokeLinecap="round" />
      <path d={`M${gx - gw / 2 - 20 * s} ${top + 6 * s} Q${gx} ${top - 70 * s} ${gx + gw / 2 + 20 * s} ${top + 6 * s}`} fill="none" stroke={gateCol} strokeWidth={12 * s} strokeLinecap="round" />
      {chips}
      {alarmEl}
      {kind === 'guard' && (() => {
        const pointing = alarmNow > 0.3;
        const gx2 = gx + 210 * s + Math.sin(t * 19) * 2 * s, fy = y + 330 * s;
        const sweep = Math.sin(t * 1.3) * 10;
        return (
          <g>
            <path d={`M${gx2 + 40 * s} ${fy - 220 * s} L${gx2 + 520 * s} ${laneY - 170 * s + sweep * 8} L${gx2 + 520 * s} ${laneY + 90 * s + sweep * 8} Z`} fill="#FFF4C8" opacity={pointing ? 0.05 : 0.12} />
            <StoryPerson x={gx2} y={fy} s={0.72 * s} role="police" pose={pointing ? 'point' : 'think'} flip t={t} id={`${id}-guard`} rim="#7FD8FF" />
          </g>
        );
      })()}
      {sirenOn && (
        <g transform={`translate(${gx} ${top - 70 * s})`}>
          {[0, 1].map((k) => {
            const a = t * 360 * 1.6 + k * 180;
            return <path key={k} d={`M0 0 L${520 * s} ${-90 * s} L${520 * s} ${90 * s} Z`} fill="#FF3B3B" opacity={0.22 * alarmNow} transform={`rotate(${a})`} />;
          })}
          <g transform={`scale(${Math.min(1, alarmNow * 1.4)})`}><ArtIcon name="siren-light" s={120 * s} y={-30 * s} /></g>
        </g>
      )}
      {sirenOn && <rect x={-300} y={-200} width={2520} height={1480} fill="#FF2030" opacity={0.1 * alarmNow * (0.5 + 0.5 * Math.sin(t * 12))} />}
      {counter && t >= counter.at && <NPill text={counter.text} x={gx} y={top - 150 * s} size={52} kind="cyan" id={`${id}-count`} p={(t - counter.at) / 0.3} />}
    </g>
  );
};
