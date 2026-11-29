/**
 * SecurityRings — the Antwerp vault as a fortress (ar-biggest-heists C04): a steel vault door at the centre inside N (10)
 * concentric glowing rings that light one by one (outer → inner), each ring a slowly turning dashed band; small icon
 * badges ride on some rings (camera · heat (thermometer) · radar (sweeping) · lock · seismic · laser) with an optional
 * label pill; `passed` turns the rings green softly from the outside in (he walked through without breaking them),
 * `grey` dims them all («10 طبقات ما وقفته»), `flare` makes them flash brighter once. The centre can become a ComboDial.
 * Also exports **ComboDial**: a big steel combination dial (ticks, no digits) that spins like a combination
 * (right → left → right) on `spinAt`, with an optional label pill.
 * Origin: built for ar-biggest-heists (2026-11-28). Night look: thick dark outlines, steel gradients, cyan glow bands,
 * the reference pop for badges. Screen coordinates; (x, y) = the centre.
 *
 * SecurityRings props: t · x, y · s (1) · id · at? · n (10) · r0 (125: inner ring radius) · gap (38) ·
 *   lit? (static count) | litAt + litGap (0.43 s, outer → inner) | ringAts? (one time per ring, outer first) ·
 *   icons? [{ring (0 = outer), icon, at, angle? (deg), label?}] · counter? {text, at, dy?} (NPill under the rings) ·
 *   passed? {at, dur (1.6)} · grey? {at} · flare? {at, color?} · dial? {at, spinAt?, turns?} (the centre turns into a
 *   ComboDial) · center? (a node replacing the door).
 * Sounds: blip (each ring lights) · ping (each icon) · confirm (passed) · popdown (grey) · clunk = thump (dial appears) ·
 *   ComboDial: tick at each turn end + click.
 */
import React from 'react';
import {clamp01, ease} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {NPill} from '../../../kit/night';
import {cueSfx} from '../../../kit/sfx';
import {OUT, mixH, popAt, progOff} from './util';

export type RingIcon = 'camera' | 'heat' | 'radar' | 'lock' | 'seismic' | 'laser';

const CY = '#57D9FA', GREEN = '#3BE38A', GREY = '#5D6078';

/** a small badge icon (≈ 60 px, centred) */
const badge = (k: RingIcon, t: number) => {
  switch (k) {
    case 'camera':
      return (
        <g>
          <rect x={-26} y={-14} width={40} height={26} rx={6} fill="#E8ECF5" stroke={OUT} strokeWidth={4} />
          <path d="M14 -6 L28 -14 V14 L14 6 Z" fill="#B9C0CC" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          <circle cx={-6} cy={-1} r={7} fill="#1A2440" stroke={OUT} strokeWidth={3} />
          <circle cx={-20} cy={-8} r={3} fill="#FF2E4D" opacity={0.6 + 0.4 * Math.sin(t * 6)} />
          <rect x={-8} y={12} width={6} height={12} fill="#9AA4B8" stroke={OUT} strokeWidth={3} />
        </g>
      );
    case 'heat':
      return (
        <g>
          <rect x={-8} y={-28} width={16} height={40} rx={8} fill="#F2F5FA" stroke={OUT} strokeWidth={4} />
          <circle cx={0} cy={16} r={13} fill="#FF5A3A" stroke={OUT} strokeWidth={4} />
          <rect x={-3} y={-8} width={6} height={22} fill="#FF5A3A" />
          {[-18, -10, -2].map((yy) => <line key={yy} x1={10} x2={18} y1={yy} y2={yy} stroke={OUT} strokeWidth={3} />)}
        </g>
      );
    case 'radar': {
      const a = t * 3;
      return (
        <g>
          <circle r={26} fill="#0E2A2E" stroke={OUT} strokeWidth={4} />
          <circle r={16} fill="none" stroke="#3BE38A" strokeWidth={2} opacity={0.6} />
          <path d={`M0 0 L${Math.cos(a) * 24} ${Math.sin(a) * 24} A24 24 0 0 0 ${Math.cos(a - 0.9) * 24} ${Math.sin(a - 0.9) * 24} Z`} fill="#3BE38A" opacity={0.5} />
          <line x1={0} y1={0} x2={Math.cos(a) * 24} y2={Math.sin(a) * 24} stroke="#B6FFD6" strokeWidth={3} />
        </g>
      );
    }
    case 'lock':
      return (
        <g>
          <path d="M-13 -6 V-14 Q-13 -28 0 -28 Q13 -28 13 -14 V-6" fill="none" stroke={OUT} strokeWidth={11} />
          <path d="M-13 -6 V-14 Q-13 -28 0 -28 Q13 -28 13 -14 V-6" fill="none" stroke="#C9D0DE" strokeWidth={6} />
          <rect x={-20} y={-8} width={40} height={32} rx={6} fill="#FCC018" stroke={OUT} strokeWidth={4} />
          <circle cx={0} cy={6} r={5} fill={OUT} />
        </g>
      );
    case 'seismic':
      return <path d="M-26 0 H-14 L-8 -18 L0 18 L8 -12 L13 0 H26" fill="none" stroke="#FFD45A" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />;
    default:
      return (
        <g>
          <circle cx={-18} cy={0} r={7} fill="#FF2E4D" stroke={OUT} strokeWidth={3} />
          <line x1={-12} y1={0} x2={24} y2={0} stroke="#FF5A6A" strokeWidth={5} opacity={0.7 + 0.3 * Math.sin(t * 8)} />
        </g>
      );
  }
};

/** a steel vault door (centred, radius r) */
export const vaultDoorArt = (r: number, spin = 0) => {
  const g = `vdoor-${Math.round(r)}`;
  return (
    <g>
      <defs>
        <radialGradient id={`${g}-s`} cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#F2F5FA" /><stop offset="0.55" stopColor="#A9B2C6" /><stop offset="1" stopColor="#5E6880" /></radialGradient>
      </defs>
      <circle r={r} fill="#3A4258" stroke={OUT} strokeWidth={8} />
      <circle r={r * 0.88} fill={`url(#${g}-s)`} stroke={OUT} strokeWidth={6} />
      {Array.from({length: 12}, (_, i) => <circle key={i} cx={Math.cos((i * Math.PI) / 6) * r * 0.94} cy={Math.sin((i * Math.PI) / 6) * r * 0.94} r={r * 0.035} fill="#C9D0DE" stroke={OUT} strokeWidth={2} />)}
      <g transform={`rotate(${spin})`}>
        {[0, 1, 2].map((i) => <line key={i} x1={0} y1={0} x2={0} y2={-r * 0.62} transform={`rotate(${i * 120})`} stroke={OUT} strokeWidth={r * 0.13} strokeLinecap="round" />)}
        {[0, 1, 2].map((i) => <line key={i} x1={0} y1={0} x2={0} y2={-r * 0.62} transform={`rotate(${i * 120})`} stroke="#DDE3EE" strokeWidth={r * 0.07} strokeLinecap="round" />)}
        {[0, 1, 2].map((i) => <circle key={i} cx={0} cy={-r * 0.62} r={r * 0.08} transform={`rotate(${i * 120})`} fill="#FCC018" stroke={OUT} strokeWidth={3} />)}
      </g>
      <circle r={r * 0.2} fill="#8E98AE" stroke={OUT} strokeWidth={5} />
      <path d={`M${-r * 0.6} ${-r * 0.5} A${r * 0.78} ${r * 0.78} 0 0 1 ${r * 0.2} ${-r * 0.76}`} fill="none" stroke="#FFFFFF" strokeWidth={r * 0.05} strokeLinecap="round" opacity={0.7} />
    </g>
  );
};

export const ComboDial: React.FC<{
  t: number; x: number; y: number; r?: number; at?: number; spinAt?: number; turns?: number; dur?: number;
  label?: {text: string; at: number; dy?: number}; glow?: string; dim?: number; id: string;
}> = ({t, x, y, r = 200, at, spinAt, turns = 1.5, dur = 2.4, label, glow = CY, dim = 0, id}) => {
  if (at !== undefined && t < at) return null;
  const g = uid('cdial', id);
  const q = popAt(t, at);
  if (at !== undefined) cueSfx('thump', `cd-${id}-${at}`, t >= at && t < at + 0.3, x, {at, hit: 0.125});
  // combination: right 1 turn, left 0.6, right 0.35 (scaled by turns) + a slow idle drift after
  const segs = [1, -0.6, 0.35];
  let rot = 0;
  if (spinAt !== undefined) {
    let a = spinAt;
    segs.forEach((k, i) => {
      const d = (dur * Math.abs(k)) / 1.95;
      rot += 360 * turns * k * ease.inOut(clamp01((t - a) / d));
      cueSfx('tick', `cd-${id}-s${i}-${spinAt}`, t >= a + d && t < a + d + 0.2, x, {at: a + d, hit: 0, gain: 0.8});
      a += d;
    });
    cueSfx('click', `cd-${id}-done-${spinAt}`, t >= a && t < a + 0.2, x, {at: a, hit: 0, gain: 0.7});
    rot += Math.max(0, t - a) * 8;
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${q.s})`} opacity={q.o * (1 - 0.55 * dim)} {...lb('object', id)}>
      <defs>
        <radialGradient id={`${g}-k`} cx="0.35" cy="0.3" r="0.85"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.5" stopColor="#B9C2D3" /><stop offset="1" stopColor="#55607A" /></radialGradient>
        <radialGradient id={`${g}-b`} cx="0.5" cy="0.5" r="0.5"><stop offset="0.7" stopColor="#2A3048" /><stop offset="1" stopColor="#141828" /></radialGradient>
        <filter id={`${g}-gl`} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation={24} /></filter>
      </defs>
      <circle r={r * 1.05} fill={glow} opacity={0.35} filter={`url(#${g}-gl)`} />
      <circle r={r} fill={`url(#${g}-b)`} stroke={OUT} strokeWidth={9} />
      <g transform={`rotate(${rot})`}>
        {Array.from({length: 60}, (_, i) => {
          const big = i % 5 === 0;
          return <line key={i} x1={0} y1={-r * 0.92} x2={0} y2={-r * (big ? 0.76 : 0.83)} transform={`rotate(${i * 6})`} stroke={big ? '#FFFFFF' : '#B9C2D3'} strokeWidth={big ? 7 : 4} strokeLinecap="round" />;
        })}
        <circle r={r * 0.68} fill={`url(#${g}-k)`} stroke={OUT} strokeWidth={7} />
        {Array.from({length: 24}, (_, i) => <line key={i} x1={0} y1={-r * 0.68} x2={0} y2={-r * 0.6} transform={`rotate(${i * 15})`} stroke="#55607A" strokeWidth={5} />)}
        <circle r={r * 0.4} fill="#C9D0DE" stroke={OUT} strokeWidth={5} />
        <rect x={-r * 0.07} y={-r * 0.38} width={r * 0.14} height={r * 0.3} rx={r * 0.05} fill="#FCC018" stroke={OUT} strokeWidth={4} />
      </g>
      {/* fixed indicator */}
      <path d={`M0 ${-r * 0.93} L${-r * 0.09} ${-r * 1.12} H${r * 0.09} Z`} fill="#FCC018" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M${-r * 0.62} ${-r * 0.5} A${r * 0.8} ${r * 0.8} 0 0 1 ${r * 0.1} ${-r * 0.8}`} fill="none" stroke="#FFFFFF" strokeWidth={r * 0.04} strokeLinecap="round" opacity={0.6} />
      {label && <NPill text={label.text} x={0} y={label.dy ?? r + 70} size={52} kind="gold" id={`${id}-lb`} p={(t - label.at) / 0.3} />}
    </g>
  );
};

export type SecurityRingsProps = {
  t: number; x: number; y: number; s?: number; id: string; at?: number; n?: number; r0?: number; gap?: number;
  lit?: number; litAt?: number; litGap?: number; ringAts?: number[];
  icons?: {ring: number; icon: RingIcon; at: number; angle?: number; label?: string}[];
  counter?: {text: string; at: number; dy?: number};
  passed?: {at: number; dur?: number}; grey?: {at: number}; flare?: {at: number; color?: string};
  dial?: {at: number; spinAt?: number; turns?: number}; center?: React.ReactNode;
};

export const SecurityRings: React.FC<SecurityRingsProps> = ({
  t, x, y, s = 1, id, at, n = 10, r0 = 125, gap = 38, lit, litAt, litGap = 0.43, ringAts, icons = [], counter, passed, grey, flare, dial, center,
}) => {
  if (at !== undefined && t < at) return null;
  const g = uid('srings', id);
  const q = popAt(t, at);
  // ring i: 0 = outer
  const ringT = (i: number): number | undefined => (ringAts ? ringAts[i] : litAt !== undefined ? litAt + i * litGap : undefined);
  const litOf = (i: number) => {
    if (lit !== undefined) return i < lit ? 1 : 0;
    const a = ringT(i);
    return a === undefined ? (at !== undefined ? 1 : 1) : clamp01((t - a) / 0.18);
  };
  for (let i = 0; i < n; i++) { const a = ringT(i); if (a !== undefined) cueSfx('blip', `sr-${id}-r${i}-${a}`, t >= a && t < a + 0.2, x, {at: a, hit: 0.03, gain: 0.7}); }
  icons.forEach((ic, k) => cueSfx('ping', `sr-${id}-i${k}-${ic.at}`, t >= ic.at && t < ic.at + 0.3, x, {at: ic.at, hit: 0.1, gain: 0.8}));
  if (passed) cueSfx('confirm', `sr-${id}-ps-${passed.at}`, t >= passed.at && t < passed.at + 0.3, x, {at: passed.at, hit: 0.2, gain: 0.7});
  if (grey) cueSfx('popdown', `sr-${id}-gr-${grey.at}`, t >= grey.at && t < grey.at + 0.3, x, {at: grey.at, hit: 0.1});
  const greyP = grey ? ease.inOut(progOff(t, grey.at, 0.6)) : 0;
  const flareP = flare && t >= flare.at ? Math.max(0, 1 - (t - flare.at) / 0.7) : 0;
  const pDur = passed?.dur ?? 1.6;
  const dialP = dial ? clamp01((t - dial.at) / 0.3) : 0;
  const rOut = r0 + (n - 1) * gap;

  return (
    <g transform={`translate(${x} ${y}) scale(${s * q.s})`} opacity={q.o} {...lb('object', id)}>
      <defs>
        <filter id={`${g}-b`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={9} /></filter>
        <radialGradient id={`${g}-c`}><stop offset="0" stopColor={CY} stopOpacity={0.25} /><stop offset="1" stopColor={CY} stopOpacity={0} /></radialGradient>
      </defs>
      <circle r={rOut + 60} fill={`url(#${g}-c)`} opacity={0.6 * (1 - greyP)} />
      {Array.from({length: n}, (_, k) => {
        const i = n - 1 - k; // draw inner first so outer badges sit on top
        const r = r0 + (n - 1 - i) * gap; // i = 0 → outer radius
        const lp = litOf(i);
        const gp = passed ? ease.inOut(clamp01((t - passed.at - (i / Math.max(1, n - 1)) * pDur * 0.7) / 0.35)) : 0;
        let c = mixH(CY, GREEN, gp);
        c = mixH(c, GREY, greyP);
        const swell = lp > 0 && lp < 1 ? 1 + 0.6 * Math.sin(Math.PI * lp) : 1;
        const dash = 2 * Math.PI * r / (10 + (i % 3) * 4);
        const rot = (i % 2 ? 1 : -1) * t * (6 + i);
        return (
          <g key={i}>
            <circle r={r} fill="none" stroke="#2A2F4A" strokeWidth={5} opacity={0.7} />
            {lp > 0 && (
              <g opacity={lp}>
                <circle r={r} fill="none" stroke={c} strokeWidth={14 * swell} opacity={(0.35 + 0.4 * flareP) * (1 - greyP * 0.6)} filter={`url(#${g}-b)`} />
                <circle r={r} fill="none" stroke={c} strokeWidth={(7 + 3 * flareP) * swell} strokeDasharray={`${dash * 0.7} ${dash * 0.3}`} transform={`rotate(${rot})`} strokeLinecap="round" opacity={1 - greyP * 0.5} />
              </g>
            )}
          </g>
        );
      })}
      {/* centre */}
      <g opacity={1 - dialP}>{center ?? vaultDoorArt(r0 * 0.78, t * 4)}</g>
      {dial && <ComboDial t={t} at={dial.at} x={0} y={0} r={r0 * 0.82} spinAt={dial.spinAt} turns={dial.turns} dim={greyP} id={`${id}-dial`} />}
      {/* badges */}
      {icons.map((ic, k) => {
        if (t < ic.at) return null;
        const r = r0 + (n - 1 - ic.ring) * gap;
        const a = ((ic.angle ?? -60 + k * 70) * Math.PI) / 180;
        const bx = Math.cos(a) * r, by = Math.sin(a) * r;
        const bq = popAt(t, ic.at);
        return (
          <g key={k} transform={`translate(${bx} ${by})`}>
            <g transform={`scale(${bq.s})`} opacity={bq.o * (1 - greyP * 0.5)}>
              <circle r={42} fill="#12162A" stroke={mixH(CY, GREY, greyP)} strokeWidth={6} />
              {badge(ic.icon, t)}
            </g>
            {ic.label && <NPill text={ic.label} x={0} y={by < 0 ? -84 : 84} size={48} kind="cyan" id={`${id}-il${k}`} p={(t - ic.at - 0.1) / 0.3} />}
          </g>
        );
      })}
      {counter && <NPill text={counter.text} x={0} y={counter.dy ?? rOut + 70} size={56} kind={greyP > 0.5 ? 'grey' : 'cyan'} id={`${id}-ct`} p={(t - counter.at) / 0.3} />}
    </g>
  );
};
