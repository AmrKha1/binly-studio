/**
 * EarthSlice — the ground cut open (a cross-section card in the night look). A rounded card with a gold rim and a soft
 * glow: a dusk-violet sky band, the desert surface (dunes), 4 rock strata (warm browns/ochres, thick outlines, pebbles)
 * and optional story parts that animate on their times:
 *   water   {at, level?=0.7}            a cyan groundwater band deep in the rock (shimmer), grows out from the middle
 *   magma   {at, rise?=1, dur?=2.2}     a glowing magma body rising from the bottom toward the water (bubbles)
 *   blast   {at}                        magma meets water → the water flashes into STEAM (pale violet-grey puffs), a
 *                                       pressure ring, the surface blows open (rock chunks arc out) → a bowl crater
 *   crater  {at}                        the salt floor settles in the bowl (white, crystals twinkle)
 *   gas     {at}                        a dark gas pocket just under the surface
 *   collapse{at, rigX?=0.5}             the roof caves in under a small drilling derrick (it sinks), gas wisps rise
 *   fire    {at}                        flames burn in the collapse hole (Darvaza)
 *   sea     {at, level?=0.75, dur?=1.4} the sea floods in ABOVE the desert surface (blue, light rays, wave line)
 *   erode   {at, dur?=2.4}              the strata are bent up into a dome; erosion planes it flat → the layers show as
 *                                       concentric bands (the Eye of the Sahara in section)
 * Origin: built for ar-strange-places (2026-12-01). Screen coordinates (inside NightScreen).
 *
 * Props: t · id · x (960) · y (540) — card centre · w (1500) · h (760) · at? (card pops in) · out? (flies away) ·
 *   surface (0.34 — surface height as a fraction of h) · craterX (0.5) · craterR (0.16 of w) · the parts above ·
 *   children (drawn in SCREEN coordinates inside the card's clip, on top of the ground: a car, labels…).
 * Helper: sliceAnchors(props) → screen points {left, top, right, bottom, surfaceY, waterY, magmaTop, craterX, craterR,
 *   craterFloorY, seaY, rigX, cx} so callers can pin NPill/Callout labels right on the parts.
 * Sounds: pop (card) · water (groundwater) · rumble (magma) · boom + explosion + rumble (blast) · sparkle (salt) ·
 *   thump (gas) · rumble + fall (collapse) · fire (fire) · water + whoosh (sea) · sweep_down (erode).
 */
import React from 'react';
import {clamp01, ease, flyOut, lerp, popRef, rand} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {Sparkle} from '../../../kit/night';
import {cueSfx} from '../../../kit/sfx';
import {OUT, mixH} from './util';

export type EarthSliceProps = {
  t: number; id: string; x?: number; y?: number; w?: number; h?: number; at?: number; out?: number;
  surface?: number; craterX?: number; craterR?: number;
  water?: {at: number; level?: number}; magma?: {at: number; rise?: number; dur?: number};
  blast?: {at: number}; crater?: {at: number}; gas?: {at: number}; collapse?: {at: number; rigX?: number};
  fire?: {at: number}; sea?: {at: number; level?: number; dur?: number}; erode?: {at: number; dur?: number};
  children?: React.ReactNode;
};

const STRATA = ['#E2A45A', '#C27E40', '#9C5E30', '#74401F'];
const SAND = '#F0C47A';

/** key screen points of the slice (for labels) */
export const sliceAnchors = (P: Pick<EarthSliceProps, 'x' | 'y' | 'w' | 'h' | 'surface' | 'craterX' | 'craterR' | 'water' | 'magma' | 'sea' | 'collapse'>) => {
  const x = P.x ?? 960, y = P.y ?? 540, w = P.w ?? 1500, h = P.h ?? 760;
  const left = x - w / 2, top = y - h / 2;
  const sY = top + h * (P.surface ?? 0.34);
  const wl = P.water?.level ?? 0.7;
  return {
    left, top, right: left + w, bottom: top + h, cx: x,
    surfaceY: sY,
    waterY: top + h * wl,
    magmaTop: top + h * lerp(1.05, wl + 0.08, P.magma?.rise ?? 1),
    craterX: left + w * (P.craterX ?? 0.5),
    craterR: w * (P.craterR ?? 0.16),
    craterFloorY: sY + h * 0.13,
    seaY: top + h * (P.surface ?? 0.34) * (1 - (P.sea?.level ?? 0.75)),
    rigX: left + w * (P.collapse?.rigX ?? 0.5),
  };
};

export const EarthSlice: React.FC<EarthSliceProps> = (P) => {
  const {t, id, x = 960, y = 540, w = 1500, h = 760, at, out, surface = 0.34, water, magma, blast, crater, gas, collapse, fire, sea, erode, children} = P;
  if (at !== undefined && t < at) return null;
  const g = uid('eslice', id);
  const A = sliceAnchors(P);
  const L = A.left, T = A.top, sY = h * surface; // local: 0..w, 0..h
  const q = at !== undefined ? popRef(clamp01((t - at) / 0.3)) : {s: 1, o: 1};
  if (at !== undefined) cueSfx('pop', `es-in-${id}-${at}`, t < at + 0.3, x, {at, hit: 0.125});
  const fo = flyOut(t, out, 0, 1);
  const since = (a?: {at: number}) => (a && t >= a.at ? t - a.at : -1);

  // ---- parts' progress
  const eW = since(water), eM = since(magma), eB = since(blast), eC = since(crater), eG = since(gas), eK = since(collapse), eF = since(fire), eS = since(sea), eE = since(erode);
  const wl = (water?.level ?? 0.7) * h;
  const wP = eW >= 0 ? ease.out(clamp01(eW / 0.8)) : 0;
  const mTop = magma ? lerp(h + 40, wl + 0.08 * h, (magma.rise ?? 1) * ease.inOut(clamp01(eM / (magma.dur ?? 2.2)))) : h + 80;
  const bP = eB >= 0 ? clamp01(eB / 0.35) : 0;
  const cx = w * (P.craterX ?? 0.5), cR = w * (P.craterR ?? 0.16), cD = h * 0.13;
  const rigX = w * (collapse?.rigX ?? 0.5);
  const kP = eK >= 0 ? ease.in(clamp01(eK / 0.9)) : 0;
  const erP = eE >= 0 ? ease.inOut(clamp01(eE / (erode?.dur ?? 2.4))) : 0;
  const seaP = eS >= 0 ? ease.inOut(clamp01(eS / (sea?.dur ?? 1.4))) : 0;

  // sounds
  if (water) cueSfx('water', `es-w-${id}`, eW >= 0 && eW < 0.3, A.cx, {at: water.at, hit: 0.2, gain: 0.7});
  if (magma) cueSfx('rumble', `es-m-${id}`, eM >= 0 && eM < 0.3, A.cx, {at: magma.at, hit: 0.6, gain: 0.8});
  if (blast) {
    cueSfx('boom', `es-b-${id}`, eB >= 0 && eB < 0.3, A.craterX, {at: blast.at, hit: 0.05});
    cueSfx('explosion', `es-bx-${id}`, eB >= 0 && eB < 0.3, A.craterX, {at: blast.at, hit: 0.06, gain: 0.8});
  }
  if (crater) cueSfx('sparkle', `es-c-${id}`, eC >= 0 && eC < 0.3, A.craterX, {at: crater.at, hit: 0.3});
  if (gas) cueSfx('thump', `es-g-${id}`, eG >= 0 && eG < 0.3, A.rigX, {at: gas.at, hit: 0.1, gain: 0.7});
  if (collapse) {
    cueSfx('rumble', `es-k-${id}`, eK >= 0 && eK < 0.3, A.rigX, {at: collapse.at, hit: 0.4});
    cueSfx('fall', `es-kf-${id}`, eK >= 0 && eK < 0.3, A.rigX, {at: collapse.at, hit: 0.6, gain: 0.8});
  }
  if (fire) cueSfx('fire', `es-f-${id}`, eF >= 0 && eF < 0.3, A.rigX, {at: fire.at, hit: 0.2});
  if (sea) {
    cueSfx('whoosh', `es-s-${id}`, eS >= 0 && eS < 0.3, A.cx, {at: sea.at, hit: 0.5});
    cueSfx('water', `es-sw-${id}`, eS >= 0 && eS < 0.3, A.cx, {at: sea.at + 0.3, hit: 0.3});
  }
  if (erode) cueSfx('sweep_down', `es-e-${id}`, eE >= 0 && eE < 0.3, A.cx, {at: erode.at, hit: 0.8, gain: 0.8});

  // ---- the ground surface S(x) (local y): dunes · dome (erode) · crater bowl (blast) · collapse hole
  const domeA = erode ? h * 0.16 : 0, domeS = w * 0.2;
  const dome = (xx: number) => domeA * Math.exp(-(((xx - cx) / domeS) ** 2));
  const cutY = sY + 4; // erosion planes the dome down to the old surface
  const dunes = (xx: number) => Math.sin(xx / 95) * 7 + Math.sin(xx / 41 + 1.3) * 3;
  const bowlD = blast ? cD * ease.out(bP) : 0;
  const holeD = collapse ? h * 0.16 * kP : 0, holeR = w * 0.07;
  const S = (xx: number) => {
    let s = sY + dunes(xx) - dome(xx);
    if (erode) s = lerp(s, Math.max(s, cutY + dunes(xx) * 0.4), erP);
    const u = (xx - cx) / cR;
    if (bowlD > 0 && Math.abs(u) < 1) s = Math.max(s, sY + bowlD * Math.sqrt(1 - u * u));
    const v = (xx - rigX) / holeR;
    if (holeD > 0 && Math.abs(v) < 1) s = Math.max(s, sY + holeD * Math.pow(1 - v * v, 0.6));
    return s;
  };
  // strata boundaries (bent up by the dome)
  const bnd = (i: number, xx: number) => sY + 26 + i * (h - sY) * 0.21 + Math.sin(xx / (160 + i * 40) + i) * (8 + i * 3) - dome(xx) * (1 - i * 0.18);
  const NS = 90, xs = Array.from({length: NS + 1}, (_, i) => (i / NS) * w);
  const poly = (top: (xx: number) => number, bot: (xx: number) => number) =>
    'M' + xs.map((xx) => `${xx.toFixed(1)} ${top(xx).toFixed(1)}`).join(' L') + ' L' + [...xs].reverse().map((xx) => `${xx.toFixed(1)} ${bot(xx).toFixed(1)}`).join(' L') + ' Z';
  const line = (f: (xx: number) => number) => 'M' + xs.map((xx) => `${xx.toFixed(1)} ${f(xx).toFixed(1)}`).join(' L');

  // water band (local): flashes to steam in the middle after the blast
  const wGap = blast ? cR * 1.2 * ease.out(clamp01(eB / 0.5)) : 0;
  const wHalf = (w / 2) * wP;

  return (
    <g transform={`translate(${(x + fo.dx).toFixed(1)} ${(y + fo.dy).toFixed(1)}) scale(${q.s.toFixed(4)}) translate(${-x} ${-y})`} opacity={q.o * fo.o}>
      <defs>
        <clipPath id={g + 'k'}><rect x={L} y={T} width={w} height={h} rx={36} /></clipPath>
        <linearGradient id={g + 'sky'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1C1050" /><stop offset="0.7" stopColor="#5A2E86" /><stop offset="1" stopColor="#C2648E" />
        </linearGradient>
        <linearGradient id={g + 'sea'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3FA8E8" /><stop offset="1" stopColor="#0E3F8A" />
        </linearGradient>
        <radialGradient id={g + 'mag'} cx="0.5" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#FFE07A" /><stop offset="0.4" stopColor="#FF8A1C" /><stop offset="1" stopColor="#B8200E" />
        </radialGradient>
        <filter id={g + 'b'} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={18} /></filter>
        <filter id={g + 'b2'} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={6} /></filter>
      </defs>
      {/* card glow + frame */}
      <rect x={L - 10} y={T - 10} width={w + 20} height={h + 20} rx={44} fill="#FFC928" opacity={0.22} filter={`url(#${g}b)`} />
      <rect x={L} y={T} width={w} height={h} fill="none" stroke="none" {...lb('object', id)} />
      <g clipPath={`url(#${g}k)`}>
        <g transform={`translate(${L} ${T})`}>
          {/* sky */}
          <rect x={0} y={0} width={w} height={h} fill={`url(#${g}sky)`} />
          {Array.from({length: 22}, (_, i) => (
            <circle key={i} cx={rand(i * 3 + 1) * w} cy={rand(i * 5 + 2) * sY * 0.8} r={1.5 + rand(i) * 2} fill="#FFFFFF" opacity={0.3 + 0.5 * Math.max(0, Math.sin(t * 2 + i))} />
          ))}
          {/* the sea above the desert */}
          {sea && seaP > 0 && (() => {
            const top = lerp(sY + 10, sY * (1 - (sea.level ?? 0.75)), seaP);
            const wave = (xx: number) => top + Math.sin(xx / 60 + t * 2.2) * 6;
            return (
              <g>
                <path d={poly(wave, () => h)} fill={`url(#${g}sea)`} opacity={0.92} />
                {[0.2, 0.45, 0.7].map((k, i) => (
                  <path key={i} d={`M${w * k + Math.sin(t * 0.6 + i) * 30} ${top} L${w * k + 120 + Math.sin(t * 0.6 + i) * 30} ${top} L${w * k + 40} ${sY + 40} L${w * k - 60} ${sY + 40} Z`} fill="#FFFFFF" opacity={0.08} />
                ))}
                <path d={line(wave)} fill="none" stroke="#BFE8FF" strokeWidth={6} />
                <path d={line(wave)} fill="none" stroke={OUT} strokeWidth={3} transform="translate(0 6)" opacity={0.4} />
              </g>
            );
          })()}
          {/* strata (below the surface) */}
          {STRATA.map((c, i) => (
            <path key={i} d={poly((xx) => Math.max(i === 0 ? S(xx) : bnd(i - 1, xx), S(xx)), (xx) => (i === STRATA.length - 1 ? h + 10 : Math.max(bnd(i, xx), S(xx))))} fill={c} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
          ))}
          {/* top sand skin */}
          <path d={poly(S, (xx) => Math.max(S(xx), Math.min(bnd(0, xx) - 6, S(xx) + 22)))} fill={SAND} />
          {/* pebbles */}
          {Array.from({length: 30}, (_, i) => {
            const px = rand(i * 7 + 3) * w, py = sY + 50 + rand(i * 11 + 1) * (h - sY - 70);
            if (py < S(px) + 14) return null;
            return <ellipse key={i} cx={px} cy={py} rx={6 + rand(i) * 9} ry={4 + rand(i * 3) * 5} fill={mixH(STRATA[Math.min(3, Math.floor(((py - sY) / (h - sY)) * 4))], '#000000', 0.25)} stroke={OUT} strokeWidth={2.5} />;
          })}
          {/* groundwater */}
          {water && wP > 0 && (
            <g>
              {[[-1, 1], [1, 1]].map(([sgn], i) => {
                const x0 = cx + sgn * wGap, x1 = cx + sgn * Math.max(wGap, wHalf);
                if (Math.abs(x1 - x0) < 2) return null;
                const xa = Math.min(x0, x1), xb = Math.max(x0, x1);
                return (
                  <g key={i}>
                    <rect x={xa} y={wl - 26} width={xb - xa} height={52} rx={26} fill="#57D9FA" opacity={0.35} filter={`url(#${g}b2)`} />
                    <rect x={xa} y={wl - 22} width={xb - xa} height={44} rx={22} fill="#2FB6E8" stroke={OUT} strokeWidth={5} />
                    {Array.from({length: 8}, (_, j) => {
                      const sx2 = xa + ((j * 97 + t * 40) % Math.max(1, xb - xa));
                      return <path key={j} d={`M${sx2} ${wl - 6 + (j % 2) * 10} q14 -5 28 0`} stroke="#DFF8FF" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.8} />;
                    })}
                  </g>
                );
              })}
            </g>
          )}
          {/* magma */}
          {magma && eM >= 0 && (
            <g>
              <ellipse cx={cx} cy={mTop + 120} rx={w * 0.2} ry={150} fill="#FF6A1C" opacity={0.45} filter={`url(#${g}b)`} />
              <path d={`M${cx - w * 0.17} ${h + 20} C${cx - w * 0.16} ${mTop + 70} ${cx - w * 0.08} ${mTop} ${cx} ${mTop} C${cx + w * 0.08} ${mTop} ${cx + w * 0.16} ${mTop + 70} ${cx + w * 0.17} ${h + 20} Z`} fill={`url(#${g}mag)`} stroke={OUT} strokeWidth={6} />
              {Array.from({length: 6}, (_, i) => {
                const ph = (t * 0.6 + rand(i * 5)) % 1;
                const bx = cx + (rand(i * 9) - 0.5) * w * 0.18, by = lerp(h - 10, mTop + 40, ph);
                return <circle key={i} cx={bx} cy={by} r={6 + 10 * Math.sin(Math.PI * ph)} fill="#FFE07A" stroke="#B8200E" strokeWidth={2} opacity={0.85} />;
              })}
            </g>
          )}
          {/* gas pocket */}
          {gas && eG >= 0 && (
            <g opacity={ease.out(clamp01(eG / 0.6)) * (1 - kP * 0.6)}>
              <ellipse cx={rigX} cy={sY + h * 0.14} rx={w * 0.12} ry={h * 0.07} fill="#3A3448" stroke={OUT} strokeWidth={5} />
              {Array.from({length: 5}, (_, i) => (
                <path key={i} d={`M${rigX - w * 0.08 + i * w * 0.04} ${sY + h * 0.15 + Math.sin(t * 2 + i) * 6} q18 -10 36 0`} stroke="#9AE07A" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.6} />
              ))}
            </g>
          )}
          {/* collapse: gas wisps + the derrick sinking */}
          {collapse && (() => {
            const sink = kP * h * 0.2, rot = kP * 14;
            const ro = 1 - clamp01((eK - 0.7) / 0.5);
            return (
              <g>
                {eK >= 0.3 && Array.from({length: 7}, (_, i) => {
                  const ph = (t * 0.45 + i / 7) % 1;
                  return <path key={i} d={`M${rigX + (i - 3) * 14} ${sY - ph * 240} q${12 * Math.sin(i + t)} -24 0 -48`} stroke="#C9C2D8" strokeWidth={10 - ph * 6} strokeLinecap="round" fill="none" opacity={(1 - ph) * 0.5 * clamp01((eK - 0.3) / 0.6)} />;
                })}
                {ro > 0 && (
                  <g transform={`translate(${rigX} ${sY + sink}) rotate(${rot})`} opacity={ro}>
                    <path d="M-50 0 L-12 -190 L12 -190 L50 0" fill="none" stroke={OUT} strokeWidth={10} strokeLinejoin="round" />
                    <path d="M-50 0 L-12 -190 L12 -190 L50 0" fill="none" stroke="#D0D4E0" strokeWidth={5} strokeLinejoin="round" />
                    {[-40, -90, -140].map((yy) => <path key={yy} d={`M${-50 + (-yy / 190) * 38} ${yy} L${50 - (-yy / 190) * 38} ${yy}`} stroke={OUT} strokeWidth={5} />)}
                    <path d="M-40 -40 L30 -90 M40 -40 L-30 -90 M-28 -90 L20 -140" stroke="#D0D4E0" strokeWidth={3} />
                    <rect x={-18} y={-210} width={36} height={22} fill="#E8743A" stroke={OUT} strokeWidth={4} />
                    <rect x={-70} y={-10} width={140} height={14} rx={4} fill="#5A4A6A" stroke={OUT} strokeWidth={4} />
                  </g>
                )}
              </g>
            );
          })()}
          {/* fire in the hole */}
          {fire && eF >= 0 && (
            <g opacity={ease.out(clamp01(eF / 0.6))}>
              <ellipse cx={rigX} cy={sY + h * 0.08} rx={holeR * 1.2} ry={60} fill="#FF7A18" opacity={0.6} filter={`url(#${g}b)`} />
              {Array.from({length: 7}, (_, i) => {
                const fx = rigX + (i - 3) * holeR * 0.26, fh = 70 + 50 * (0.5 + 0.5 * Math.sin(t * 7 + i * 1.7));
                const by = sY + h * 0.12;
                return (
                  <g key={i}>
                    <path d={`M${fx - 22} ${by} Q${fx - 26} ${by - fh * 0.6} ${fx} ${by - fh} Q${fx + 26} ${by - fh * 0.6} ${fx + 22} ${by} Z`} fill="#FF6A1C" stroke={OUT} strokeWidth={4} />
                    <path d={`M${fx - 10} ${by} Q${fx - 12} ${by - fh * 0.35} ${fx} ${by - fh * 0.6} Q${fx + 12} ${by - fh * 0.35} ${fx + 10} ${by} Z`} fill="#FFD24A" />
                  </g>
                );
              })}
            </g>
          )}
          {/* the blast: pressure ring, steam puffs, flying chunks, flash */}
          {blast && eB >= 0 && eB < 3.2 && (
            <g>
              {eB < 0.8 && <ellipse cx={cx} cy={wl} rx={lerp(30, w * 0.45, ease.out(eB / 0.8))} ry={lerp(20, h * 0.3, ease.out(eB / 0.8))} fill="none" stroke="#FFFFFF" strokeWidth={10 * (1 - eB / 0.8)} opacity={1 - eB / 0.8} />}
              {Array.from({length: 14}, (_, i) => {
                const e = eB - i * 0.05;
                if (e <= 0) return null;
                const rise = ease.out(clamp01(e / 1.8));
                const px = cx + (rand(i * 7) - 0.5) * cR * 1.6 * (0.4 + rise), py = wl - rise * (wl + 60) * (0.5 + rand(i * 3) * 0.6);
                const rr = 30 + rise * (60 + rand(i * 5) * 50);
                return <circle key={i} cx={px} cy={py} r={rr} fill={i % 3 ? '#CFC6E6' : '#B3A8D2'} stroke={OUT} strokeWidth={4} opacity={0.9 * (1 - clamp01((e - 1.6) / 1.4))} />;
              })}
              {Array.from({length: 12}, (_, i) => {
                const e = eB;
                if (e > 2) return null;
                const vx = (rand(i * 11 + 4) - 0.5) * 1100, vy = -700 - rand(i * 13) * 600;
                const px = cx + (rand(i * 3) - 0.5) * cR + vx * e, py = sY + vy * e + 0.5 * 2200 * e * e;
                const sz = 12 + rand(i * 5) * 18;
                return <path key={i} d={`M${-sz} 0 L${-sz * 0.2} ${-sz} L${sz} ${-sz * 0.3} L${sz * 0.5} ${sz * 0.8} Z`} transform={`translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${(e * 500 + i * 40).toFixed(0)})`} fill={STRATA[i % 3]} stroke={OUT} strokeWidth={3} />;
              })}
              <rect x={0} y={0} width={w} height={h} fill="#FFFFFF" opacity={0.55 * Math.exp(-eB / 0.14)} />
            </g>
          )}
          {/* salt floor in the crater */}
          {crater && eC >= 0 && bowlD > 0 && (
            <g opacity={ease.out(clamp01(eC / 0.8))}>
              <path d={`M${cx - cR * 0.7} ${sY + bowlD * 0.72} Q${cx} ${sY + bowlD * 1.02} ${cx + cR * 0.7} ${sY + bowlD * 0.72} Q${cx} ${sY + bowlD * 0.84} ${cx - cR * 0.7} ${sY + bowlD * 0.72} Z`} fill="#FFFFFF" stroke={OUT} strokeWidth={4} />
              {Array.from({length: 6}, (_, i) => {
                const tw = Math.max(0, Math.sin(t * 2.6 + i * 1.9));
                return tw > 0.1 ? <Sparkle key={i} x={cx + (i - 2.5) * cR * 0.22} y={sY + bowlD * 0.8 - 6} r={8 + 10 * tw} o={tw} /> : null;
              })}
            </g>
          )}
          {/* surface line on top */}
          <path d={line(S)} fill="none" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
          <path d={line(S)} fill="none" stroke="#FFE1A8" strokeWidth={3} transform="translate(0 4)" opacity={0.6} />
        </g>
        {children}
      </g>
      {/* gold rim frame */}
      <rect x={L} y={T} width={w} height={h} rx={36} fill="none" stroke={OUT} strokeWidth={14} />
      <rect x={L} y={T} width={w} height={h} rx={36} fill="none" stroke="#FCC018" strokeWidth={6} />
    </g>
  );
};
