/**
 * TunnelSlice — the Fortaleza tunnel as a cross-section (ar-biggest-heists C03, mini in C04): the street at the top (a
 * garden shop with an awning + turf rolls on the LEFT, a columned bank on the RIGHT with its steel vault box underground),
 * earth strata below, and the tunnel being DUG from the shop's shaft under the street to below the vault (`dig` 0..1 or
 * digAt/digDur): wooden props appear as the face passes, bulbs pop on one by one (`lightsAt`), a silver AC duct slides
 * along the ceiling with a cool cyan air flow (`acAt`), small faceless workers dig and carry dirt back to the shaft (a
 * dirt pile grows in the shop), a Measure under it (label prop, e.g. «78 متر»), and the vault floor opens (`breachAt`).
 * Origin: built for ar-biggest-heists (2026-11-28). Night look: thick dark outlines, flat strata + light shading, warm
 * bulbs, glow only on the bulbs / air / vault light. Screen coordinates; (x, y) = street level at the centre.
 *
 * Props: t · x (960) · y (street line) · w (1700) · depth (470: tunnel floor below the street) · s (1) · id · at? ·
 *   dig? (0..1, static) | digAt + digDur (5) · lightsAt? · acAt? · breachAt? · workers (3; 0 = none) ·
 *   measure? {label, at} · labels? [{text, at, dx, dy, kind?}] (NPills, local px; dy > 0 = below the street) · mini? (no
 *   workers/labels, lights + duct shown as done).
 * Sounds: thump (rises) · thump every ≈ 1.2 s while digging (quiet) · toggle (lights) · wind (the AC, 1.5 s) ·
 *   impact + rumble (breach) · Measure's own · pop (labels).
 */
import React from 'react';
import {clamp01, ease, noise1, rand} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {NPill, PillKind} from '../../../kit/night';
import {StoryPerson} from '../../../kit/night-worlds';
import {Measure} from '../../../kit/night-story';
import {cueSfx} from '../../../kit/sfx';
import {OUT, grow, popAt, progOff} from './util';

export type TunnelSliceProps = {
  t: number; x?: number; y: number; w?: number; depth?: number; s?: number; id: string; at?: number;
  dig?: number; digAt?: number; digDur?: number; lightsAt?: number; acAt?: number; breachAt?: number; workers?: number;
  measure?: {label: string; at: number}; labels?: {text: string; at: number; dx: number; dy: number; kind?: PillKind}[]; mini?: boolean;
};

const EARTH = ['#5A3A28', '#4A2F22', '#5E4030', '#3F281E', '#4E3426'];

export const TunnelSlice: React.FC<TunnelSliceProps> = ({
  t, x = 960, y, w = 1700, depth = 470, s = 1, id, at, dig, digAt, digDur = 5, lightsAt, acAt, breachAt, workers = 3, measure, labels = [], mini = false,
}) => {
  if (at !== undefined && t < at) return null;
  const g = uid('tunnel', id);
  const q = popAt(t, at);
  if (at !== undefined) cueSfx('thump', `tn-${id}-${at}`, t >= at && t < at + 0.3, x, {at, hit: 0.2});
  const dg = dig ?? (digAt === undefined ? (mini ? 1 : 0) : ease.inOut(clamp01((t - digAt) / digDur)));
  if (digAt !== undefined) for (let k = 0; k * 1.2 < digDur; k++) { const a = digAt + k * 1.2; cueSfx('thump', `tn-${id}-dig${k}-${digAt}`, t >= a && t < a + 0.2, x, {at: a, hit: 0.04, gain: 0.55}); }
  if (lightsAt !== undefined) cueSfx('toggle', `tn-${id}-lt-${lightsAt}`, t >= lightsAt && t < lightsAt + 0.3, x, {at: lightsAt, hit: 0.03});
  if (acAt !== undefined) cueSfx('wind', `tn-${id}-ac-${acAt}`, t >= acAt + 0.4 && t < acAt + 0.7, x, {at: acAt + 0.4, hit: 0.3, gain: 0.6});
  if (breachAt !== undefined) {
    cueSfx('impact', `tn-${id}-br-${breachAt}`, t >= breachAt && t < breachAt + 0.3, x + w * 0.3 * s, {at: breachAt, hit: 0.05});
    cueSfx('rumble', `tn-${id}-rb-${breachAt}`, t >= breachAt + 0.05 && t < breachAt + 0.35, x + w * 0.3 * s, {at: breachAt + 0.05, hit: 0.2, gain: 0.6});
  }

  // geometry (local: street y = 0, down = +)
  const L = -w / 2, R = w / 2;
  const shopX = L + 260, bankX = R - 300; // building centres
  const shaftX = shopX + 70; // shaft under the shop
  const TH = 170; // tunnel height
  const tFloor = depth, tTop = depth - TH;
  const vaultW = 300, vaultH = 190, vaultTop = 70, vaultBot = vaultTop + vaultH; // vault box under the bank
  const endX = bankX; // the tunnel ends under the vault, then rises to it
  const shaftLen = tFloor - 40, runLen = endX - shaftX, riseLen = tTop - vaultBot;
  const total = shaftLen + runLen + riseLen;
  const done = dg * total;
  const shaftDone = Math.min(shaftLen, done), runDone = Math.max(0, Math.min(runLen, done - shaftLen)), riseDone = Math.max(0, done - shaftLen - runLen);
  const face = shaftX + runDone; // digging face x
  const lightsP = mini ? 1 : lightsAt === undefined ? 0 : 1;
  const acP = mini ? 1 : grow(t, acAt, 0.8);
  const brP = progOff(t, breachAt, 0.4);
  const bottom = depth + 160;

  // earth bands
  const bands = EARTH.map((c, k) => {
    const yy = 40 + ((bottom - 40) * k) / EARTH.length;
    const pts = Array.from({length: 21}, (_, i) => `${(L + (w * i) / 20).toFixed(0)} ${(yy + 10 * noise1(i * 0.8 + k * 4, 5)).toFixed(1)}`);
    return <path key={k} d={`M${L} ${bottom} V${yy} L${pts.join(' L')} L${R} ${bottom} Z`} fill={c} stroke={OUT} strokeWidth={2} strokeOpacity={0.4} />;
  });
  const stones = Array.from({length: 26}, (_, i) => {
    const sx = L + 30 + rand(i * 7 + 2) * (w - 60), sy = 70 + rand(i * 11 + 5) * (bottom - 90);
    if (sy > tTop - 30 && sy < tFloor + 30 && sx > shaftX - 40 && sx < endX + 60) return null;
    const r = 8 + rand(i * 3) * 12;
    return <ellipse key={i} cx={sx} cy={sy} rx={r * 1.4} ry={r} fill="#7A5A44" stroke={OUT} strokeWidth={3} opacity={0.8} />;
  });
  // props (wooden frames) every 110 px along the run
  const posts: React.ReactNode[] = [];
  for (let px = shaftX + 90; px < shaftX + runDone - 20; px += 110) {
    posts.push(
      <g key={px}>
        <rect x={px - 9} y={tTop} width={18} height={TH} fill="#9A6A3A" stroke={OUT} strokeWidth={4} />
        <rect x={px - 40} y={tTop - 4} width={80} height={18} rx={3} fill="#B07A44" stroke={OUT} strokeWidth={4} />
      </g>,
    );
  }
  // bulbs every 120 px
  const bulbs: React.ReactNode[] = [];
  let bi = 0;
  for (let bx = shaftX + 60; bx < shaftX + runDone - 10; bx += 120, bi++) {
    const on = mini ? 1 : lightsAt === undefined ? 0 : clamp01((t - lightsAt - bi * 0.07) / 0.12);
    const fl = 0.9 + 0.1 * Math.sin(t * 9 + bi);
    bulbs.push(
      <g key={bx}>
        {on > 0 && <circle cx={bx} cy={tTop + 40} r={70} fill="#FFD27A" opacity={0.22 * on * fl} />}
        <line x1={bx} y1={tTop + 16} x2={bx} y2={tTop + 30} stroke={OUT} strokeWidth={3} />
        <circle cx={bx} cy={tTop + 40} r={11} fill={on > 0 ? '#FFF1B8' : '#6A6458'} stroke={OUT} strokeWidth={3} />
      </g>,
    );
  }
  // AC duct along the ceiling, from the shaft
  const ductLen = Math.max(0, runDone - 30) * acP;
  const airOn = acAt === undefined ? (mini ? 1 : 0) : clamp01((t - acAt - 0.6) / 0.3);
  // dirt pile in the shop
  const pile = Math.min(1, dg * 1.15);

  // workers
  const nW = mini ? 0 : Math.max(0, Math.min(3, workers));
  const men: React.ReactNode[] = [];
  if (nW > 0 && runDone > 60) {
    men.push(<StoryPerson key="dig" x={Math.max(shaftX + 60, face - 46)} y={tFloor - 6} s={0.36} t={t} role="worker" hat="cap" pose={dg < 1 ? 'up' : 'idle'} prop="pickaxe" id={`${id}-w0`} />);
    for (let k = 1; k < nW; k++) {
      const a = shaftX + 60, b = Math.max(a + 10, face - 140);
      const ph = t * (0.55 + k * 0.08) + k * 2.3;
      const u = 0.5 - 0.5 * Math.cos(ph);
      const goingBack = Math.sin(ph) < 0;
      const wx = b + (a - b) * u;
      men.push(<StoryPerson key={k} x={wx} y={tFloor - 6} s={0.34} t={t} role="worker" hat="cap" outfit="overalls" pose="walk" prop={goingBack ? 'none' : 'none'} flip={goingBack} id={`${id}-w${k}`} />);
      // the dirt sack on his shoulder while he walks back to the shaft
      if (!goingBack) men.push(<ellipse key={`s${k}`} cx={wx} cy={tFloor - 6 - 120} rx={26} ry={20} fill="#7A5236" stroke={OUT} strokeWidth={4} />);
    }
  }

  return (
    <g transform={`translate(${x} ${y}) scale(${s * q.s})`} opacity={q.o} {...lb('object', id)}>
      <defs>
        <linearGradient id={`${g}-st`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A3850" /><stop offset="1" stopColor="#24223A" /></linearGradient>
        <linearGradient id={`${g}-bk`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#E8E2D2" /><stop offset="1" stopColor="#A9A28E" /></linearGradient>
        <linearGradient id={`${g}-vt`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#C9D0DE" /><stop offset="1" stopColor="#6E7890" /></linearGradient>
        <linearGradient id={`${g}-du`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2F5FA" /><stop offset="1" stopColor="#9AA4B8" /></linearGradient>
        <radialGradient id={`${g}-gl`}><stop offset="0" stopColor="#FFD45A" stopOpacity={0.8} /><stop offset="1" stopColor="#FFD45A" stopOpacity={0} /></radialGradient>
        <clipPath id={`${g}-e`}><rect x={L} y={40} width={w} height={bottom - 40} rx={18} /></clipPath>
      </defs>
      {/* ── underground ── */}
      <g clipPath={`url(#${g}-e)`}>
        {bands}
        {stones}
        {/* the vault box */}
        <rect x={bankX - vaultW / 2} y={vaultTop} width={vaultW} height={vaultH} rx={10} fill={`url(#${g}-vt)`} stroke={OUT} strokeWidth={7} />
        <circle cx={bankX} cy={vaultTop + vaultH / 2} r={62} fill="#8E98AE" stroke={OUT} strokeWidth={6} />
        <circle cx={bankX} cy={vaultTop + vaultH / 2} r={20} fill="#5A6278" stroke={OUT} strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={bankX} y1={vaultTop + vaultH / 2} x2={bankX + Math.cos((i * Math.PI) / 2 + 0.4) * 50} y2={vaultTop + vaultH / 2 + Math.sin((i * Math.PI) / 2 + 0.4) * 50} stroke={OUT} strokeWidth={8} strokeLinecap="round" />)}
        {/* the dug shaft + run + rise */}
        {shaftDone > 0 && <rect x={shaftX - 60} y={40} width={120} height={shaftDone} fill="#170E0C" stroke={OUT} strokeWidth={5} />}
        {runDone > 0 && <rect x={shaftX - 60} y={tTop} width={runDone + 60} height={TH} rx={14} fill="#1E1210" stroke={OUT} strokeWidth={6} />}
        {riseDone > 0 && <rect x={endX - 60} y={tTop - riseDone} width={120} height={riseDone + 10} fill="#1E1210" stroke={OUT} strokeWidth={5} />}
        {runDone > 0 && <rect x={shaftX - 60} y={tFloor - 22} width={runDone + 60} height={22} fill="#C9A06A" opacity={0.85} />}
        {runDone > 0 && <rect x={shaftX - 60} y={tFloor - 22} width={runDone + 60} height={4} fill={OUT} opacity={0.7} />}
        {/* warm light in the tunnel */}
        {lightsP > 0 && runDone > 0 && <rect x={shaftX - 60} y={tTop} width={runDone + 60} height={TH} rx={14} fill="#FFC46A" opacity={0.12 * (mini ? 1 : clamp01((t - (lightsAt ?? 0)) / 0.6))} />}
        {posts}
        {/* the AC duct + cool air */}
        {ductLen > 0 && (
          <g>
            <rect x={shaftX - 40} y={tTop + 6} width={ductLen + 40} height={26} rx={13} fill={`url(#${g}-du)`} stroke={OUT} strokeWidth={4} />
            {Array.from({length: Math.floor(ductLen / 60)}, (_, i) => <line key={i} x1={shaftX + i * 60} x2={shaftX + i * 60} y1={tTop + 8} y2={tTop + 30} stroke="#6E7890" strokeWidth={3} />)}
            {airOn > 0 && Array.from({length: 8}, (_, i) => {
              const per = 2.2;
              const ph = ((t * 0.9 + i / 8) % 1 + 1) % 1;
              const ax = shaftX + 20 + ph * Math.max(0, ductLen - 40);
              const ay = tTop + 50 + 12 * Math.sin(ph * 12 + i);
              return <path key={i} d={`M${ax - 26} ${ay} q13 -10 26 0 t26 0`} fill="none" stroke="#9FF0FF" strokeWidth={5} strokeLinecap="round" opacity={airOn * (0.85 - 0.5 * Math.abs(ph - 0.5)) * (per > 0 ? 1 : 0)} />;
            })}
          </g>
        )}
        {bulbs}
        {men}
        {/* breach: the vault floor opens, gold light pours down */}
        {brP > 0 && (
          <g>
            <ellipse cx={endX} cy={vaultBot} rx={70 * ease.out(brP)} ry={22 * ease.out(brP)} fill="#0A0608" stroke={OUT} strokeWidth={5} />
            <path d={`M${endX - 60} ${vaultBot} L${endX - 120} ${tFloor} H${endX + 120} L${endX + 60} ${vaultBot} Z`} fill="#FFD45A" opacity={0.28 * brP} />
            <circle cx={endX} cy={vaultBot + 40} r={140} fill={`url(#${g}-gl)`} opacity={brP} />
            {Array.from({length: 9}, (_, i) => {
              const u = clamp01((t - breachAt! - rand(i) * 0.2) / 0.7);
              return <rect key={i} x={endX - 50 + rand(i * 5) * 100} y={vaultBot + u * (tFloor - vaultBot - 30)} width={12 + rand(i * 3) * 10} height={10} rx={2} fill="#B9C0CC" stroke={OUT} strokeWidth={2} opacity={1 - u * 0.3} transform={`rotate(${u * 200 * (i % 2 ? 1 : -1)} ${endX - 50 + rand(i * 5) * 100} ${vaultBot + u * (tFloor - vaultBot - 30)})`} />;
            })}
          </g>
        )}
      </g>
      <rect x={L} y={40} width={w} height={bottom - 40} rx={18} fill="none" stroke={OUT} strokeWidth={8} />
      {/* ── street level ── */}
      <rect x={L} y={0} width={w} height={44} fill={`url(#${g}-st)`} stroke={OUT} strokeWidth={6} />
      {Array.from({length: Math.floor(w / 140)}, (_, i) => <rect key={i} x={L + 50 + i * 140} y={19} width={70} height={7} rx={3} fill="#E8E4D0" opacity={0.75} />)}
      {/* the garden shop */}
      <g>
        <rect x={shopX - 210} y={-250} width={420} height={250} fill="#5E8A4A" stroke={OUT} strokeWidth={7} />
        <rect x={shopX - 190} y={-150} width={170} height={150} fill="#1E2A1A" stroke={OUT} strokeWidth={5} />
        <rect x={shopX + 20} y={-170} width={170} height={110} fill="#FFE3A0" opacity={0.9} stroke={OUT} strokeWidth={5} />
        {/* striped awning */}
        {Array.from({length: 8}, (_, i) => <path key={i} d={`M${shopX - 230 + i * 57.5} -250 H${shopX - 230 + (i + 1) * 57.5} L${shopX - 230 + (i + 1) * 57.5} -200 Q${shopX - 230 + (i + 0.5) * 57.5} -186 ${shopX - 230 + i * 57.5} -200 Z`} fill={i % 2 ? '#FFFFFF' : '#2FA84F'} stroke={OUT} strokeWidth={4} />)}
        <rect x={shopX - 220} y={-286} width={440} height={40} rx={8} fill="#2E5A2A" stroke={OUT} strokeWidth={6} />
        {/* turf rolls */}
        {[0, 1, 2, 3, 4].map((i) => {
          const rx0 = shopX - 180 + (i % 3) * 64 + (i > 2 ? 32 : 0), ry0 = i > 2 ? -62 : -26;
          return (
            <g key={i}>
              <rect x={rx0 - 30} y={ry0 - 24} width={60} height={48} rx={24} fill="#3FAE4A" stroke={OUT} strokeWidth={4} />
              <circle cx={rx0 + 22} cy={ry0} r={20} fill="#7A5236" stroke={OUT} strokeWidth={4} />
              <circle cx={rx0 + 22} cy={ry0} r={9} fill="none" stroke="#3FAE4A" strokeWidth={4} />
            </g>
          );
        })}
        {/* dirt pile hidden in the back room */}
        {pile > 0 && <path d={`M${shopX + 30} 0 Q${shopX + 110} ${-150 * pile} ${shopX + 190} 0 Z`} fill="#7A5236" stroke={OUT} strokeWidth={5} />}
        {shaftDone > 0 && <rect x={shaftX - 60} y={-8} width={120} height={14} fill="#170E0C" stroke={OUT} strokeWidth={4} />}
      </g>
      {/* the bank */}
      <g>
        <rect x={bankX - 260} y={-300} width={520} height={300} fill={`url(#${g}-bk)`} stroke={OUT} strokeWidth={7} />
        <path d={`M${bankX - 290} -300 L${bankX} -400 L${bankX + 290} -300 Z`} fill="#D8D0BC" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
        <circle cx={bankX} cy={-338} r={22} fill="#FCC018" stroke={OUT} strokeWidth={5} />
        <rect x={bankX - 280} y={-310} width={560} height={22} fill="#C9C0AA" stroke={OUT} strokeWidth={5} />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={bankX - 230 + i * 108} y={-286} width={36} height={262} fill="#F2EEE2" stroke={OUT} strokeWidth={5} />)}
        <rect x={bankX - 50} y={-150} width={100} height={150} rx={8} fill="#3A3428" stroke={OUT} strokeWidth={5} />
        <rect x={bankX - 280} y={-24} width={560} height={24} fill="#B9B09A" stroke={OUT} strokeWidth={5} />
        <rect x={bankX - 240} y={-282} width={14} height={240} rx={7} fill="#FFFFFF" opacity={0.4} />
      </g>
      {measure && <Measure t={t} at={measure.at} x1={shaftX} y1={tFloor + 70} x2={endX} y2={tFloor + 70} label={measure.label} size={52} id={`${id}-ms`} />}
      {!mini && labels.map((l, i) => (t >= l.at ? <NPill key={i} text={l.text} x={l.dx} y={l.dy} size={48} kind={l.kind ?? 'white'} id={`${id}-l${i}`} p={(t - l.at) / 0.3} /> : null))}
    </g>
  );
};
