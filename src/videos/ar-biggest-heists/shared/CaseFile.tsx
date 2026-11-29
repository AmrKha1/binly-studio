/**
 * CaseFile — the motif of ar-biggest-heists: every heist closes on its file. A manila night file folder: back flap with a
 * TAB (place · year, dark ink — on the right in Arabic), a white sheet peeking out, a paper clip, a photo slot with the
 * loot (Flow art `src` or a code `draw`, given the hero finish by HeroObject), typed lines (bars, never text), an optional
 * LootMeter strip at the bottom, an optional Stamp pressed on it, and `fly` — it shrinks and flies to its stair step.
 * Origin: built for ar-biggest-heists (2026-11-28). Night look: thick dark outline, manila gradients, a highlight stripe,
 * soft warm glow behind; reference pop / a slap / a slide in. Screen coordinates (inside <NightScreen>).
 *
 * Props: t · at · x, y (centre) · w (900) · h (620) · s (1) · rot (−3°) · id ·
 *   place · year? (both shown on the tab, passed in — never computed) ·
 *   art? {src? (e.g. 'ar-biggest-heists/el/cash-bales.png'), draw? (h) => node, ar (1), glow? ('#FFC928')} ·
 *   stamp? {text, tone 'red'|'green'|'gold' ('red'), at, dx?, dy?, size? (92)} ·
 *   meter? LootMeter props without t/x/y/id/w (see LootMeter.tsx) ·
 *   enter? 'pop' | 'slap' (drops + presses down) | 'slide' (from `from` offset [dx, dy], default [−900, 0]) ('slap') ·
 *   fly? {at, x, y, s (absolute end scale), dur? (0.8)} · out? (flies down) · dim? 0..1 (greys the file — "old case").
 * Sounds: card (lands) · stamp (kit Stamp) · whoosh (fly) · LootMeter's own.
 */
import React from 'react';
import {clamp01, ease, flyOut, lerp, pressIn} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {nightFont, symText, textWidth} from '../../../kit/night';
import {HeroObject, Stamp} from '../../../kit/night-fx';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {isAr} from '../../../kit/lang';
import {LootMeter, LootMeterProps} from './LootMeter';
import {INK, OUT, TONE, popAt, prog} from './util';

export type CaseFileProps = {
  t: number; at: number; x: number; y: number; w?: number; h?: number; s?: number; rot?: number; id: string;
  place: string; year?: string;
  art?: {src?: string; draw?: (h: number) => React.ReactNode; ar?: number; glow?: string};
  stamp?: {text: string; tone?: 'red' | 'green' | 'gold'; at: number; dx?: number; dy?: number; size?: number};
  meter?: Omit<LootMeterProps, 't' | 'x' | 'y' | 'id' | 'w'>;
  enter?: 'pop' | 'slap' | 'slide'; from?: [number, number];
  fly?: {at: number; x: number; y: number; s: number; dur?: number};
  out?: number; dim?: number;
};

export const CaseFile: React.FC<CaseFileProps> = ({
  t, at, x, y, w = 900, h = 620, s: s0 = 1, rot = -3, id, place, year, art, stamp, meter, enter = 'slap', from = [-900, 0], fly, out, dim = 0,
}) => {
  if (t < at) return null;
  const g = uid('cfile', id);
  const rtl = isAr();
  cueSfx('card', `cfile-${id}-${at}`, t >= at && t < at + 0.3, x, {at, hit: enter === 'slap' ? 0.16 : 0.125});
  if (fly) cueSfx('whoosh', `cfile-${id}-fly-${fly.at}`, t >= fly.at && t < fly.at + 0.4, fly.x, {at: fly.at, hit: 0.3, gain: 0.8});

  // entrance
  let es = 1, eo = 1, ex = 0, ey = 0;
  if (enter === 'pop') {
    const q = popAt(t, at);
    es = q.s; eo = q.o;
  } else if (enter === 'slap') {
    const u = prog(t, at, 0.2);
    const pr = pressIn(u);
    es = pr.s; eo = pr.o;
    ey = -60 * (1 - ease.out(u));
  } else {
    const [dx, dy] = move(t, at, from, [0, 0], 0.55, ease.out);
    ex = dx; ey = dy; eo = clamp01((t - at) / 0.12);
  }
  const fd = fly?.dur ?? 0.8;
  const [px, py] = fly ? move(t, fly.at, [x, y], [fly.x, fly.y], fd) : [x, y];
  const fs = fly ? moveTo(t, fly.at, s0, fly.s, fd) : s0;
  const fr = fly ? lerp(rot, 0, ease.inOut(prog(t, fly.at, fd))) : rot;
  const fo = flyOut(t, out, 0, 1);

  // geometry (local, centre 0,0)
  const L = -w / 2, R = w / 2, T = -h / 2, B = h / 2;
  const tabText = year ? `${place} · ${year}` : place;
  const tabSize = 50;
  const tabW = Math.min(w * 0.78, textWidth(tabText, tabSize) + 90), tabH = 84;
  const tabX = rtl ? R - 40 - tabW : L + 40;
  const back = `M${L + 22} ${T} H${tabX - 6} Q${tabX + 4} ${T} ${tabX + 14} ${T - tabH + 22} Q${tabX + 20} ${T - tabH} ${tabX + 44} ${T - tabH} H${tabX + tabW - 44} Q${tabX + tabW - 20} ${T - tabH} ${tabX + tabW - 14} ${T - tabH + 22} Q${tabX + tabW - 4} ${T} ${tabX + tabW + 6} ${T} H${R - 22} Q${R} ${T} ${R} ${T + 22} V${B - 22} Q${R} ${B} ${R - 22} ${B} H${L + 22} Q${L} ${B} ${L} ${B - 22} V${T + 22} Q${L} ${T} ${L + 22} ${T} Z`;
  const fT = T + 46; // front flap top
  const front = `M${L + 18} ${fT} H${R - 18} Q${R + 4} ${fT} ${R + 4} ${fT + 22} V${B - 18} Q${R + 4} ${B + 4} ${R - 18} ${B + 4} H${L + 18} Q${L - 4} ${B + 4} ${L - 4} ${B - 18} V${fT + 22} Q${L - 4} ${fT} ${L + 18} ${fT} Z`;
  // photo slot (left in Arabic: text lines sit on the right, read first)
  const ph = meter ? h * 0.46 : h * 0.66, pw = Math.min(w * 0.44, ph * 1.12);
  const phX = rtl ? L + 56 : R - 56 - pw, phY = fT + 44;
  const linesX0 = rtl ? phX + pw + 50 : L + 56, linesX1 = rtl ? R - 56 : phX - 50;
  const meterY = B - 120;
  const glowC = stamp ? TONE[stamp.tone ?? 'red'] : '#FFC46A';
  const txt = (str: string, xx: number, yy: number, size: number) => (
    <text x={xx} y={yy} fontSize={size} fontFamily={nightFont()} fontWeight={800} textAnchor="middle" dominantBaseline="central" fill={INK}>{symText(str)}</text>
  );

  return (
    <g transform={`translate(${px + fo.dx + ex} ${py + fo.dy + ey}) rotate(${fr}) scale(${fs * es})`} opacity={eo * fo.o} {...lb('object', id)}>
      <defs>
        <linearGradient id={`${g}-bk`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E7B96A" /><stop offset="1" stopColor="#B9822F" /></linearGradient>
        <linearGradient id={`${g}-fr`} x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#FFE2A6" /><stop offset="0.55" stopColor="#F2C579" /><stop offset="1" stopColor="#D9A04E" /></linearGradient>
        <linearGradient id={`${g}-ph`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1C1446" /><stop offset="1" stopColor="#0B0726" /></linearGradient>
        <radialGradient id={`${g}-pg`} cx="0.5" cy="0.55" r="0.6"><stop offset="0" stopColor="#FFC928" stopOpacity={0.35} /><stop offset="1" stopColor="#FFC928" stopOpacity={0} /></radialGradient>
        <filter id={`${g}-b`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={30} /></filter>
        <clipPath id={`${g}-pc`}><rect x={phX} y={phY} width={pw} height={ph} rx={10} /></clipPath>
      </defs>
      {/* warm glow + drop shadow */}
      <path d={back} fill={glowC} opacity={0.22} filter={`url(#${g}-b)`} />
      <path d={front} transform="translate(16 20)" fill="#000" opacity={0.42} />
      {/* back flap + tab */}
      <path d={back} fill={`url(#${g}-bk)`} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      {txt(tabText, tabX + tabW / 2, T - tabH / 2 + 4, tabSize)}
      {/* the sheet peeking out */}
      <rect x={L + 60} y={T + 16} width={w - 140} height={80} rx={6} fill="#FBF7EE" stroke={OUT} strokeWidth={5} transform={`rotate(${rtl ? 1.5 : -1.5})`} />
      {/* front flap */}
      <path d={front} fill={`url(#${g}-fr)`} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      <rect x={rtl ? R - 34 : L + 18} y={fT + 30} width={14} height={h - 110} rx={7} fill="#FFFFFF" opacity={0.45} />
      {/* typed lines (bars, no text) */}
      {[0, 1, 2, 3, 4].slice(0, meter ? 4 : 5).map((i) => {
        const lw = (linesX1 - linesX0) * [1, 0.82, 0.92, 0.6, 0.75][i];
        const lx = rtl ? linesX1 - lw : linesX0;
        return <rect key={i} x={lx} y={phY + 20 + i * 54} width={lw} height={18} rx={9} fill={INK} opacity={0.22} />;
      })}
      {/* photo slot */}
      <rect x={phX - 14} y={phY - 14} width={pw + 28} height={ph + 28} rx={14} fill="#FBF7EE" stroke={OUT} strokeWidth={6} transform={`rotate(${rtl ? -2 : 2} ${phX + pw / 2} ${phY + ph / 2})`} />
      <g transform={`rotate(${rtl ? -2 : 2} ${phX + pw / 2} ${phY + ph / 2})`}>
        <rect x={phX} y={phY} width={pw} height={ph} rx={10} fill={`url(#${g}-ph)`} stroke={OUT} strokeWidth={4} />
        <g clipPath={`url(#${g}-pc)`}>
          <rect x={phX} y={phY} width={pw} height={ph} fill={`url(#${g}-pg)`} />
          {art && (art.src || art.draw) && (
            <HeroObject t={t} at={at + 0.12} src={art.src} draw={art.draw} ar={art.ar ?? 1} x={phX + pw / 2} y={phY + ph / 2 + 6}
              h={Math.min(ph * 0.78, (pw * 0.82) / (art.ar ?? 1))} glow={art.glow ?? '#FFC928'} float={false} sparkles={2} id={`${id}-art`} />
          )}
        </g>
      </g>
      {/* paper clip over the photo's corner */}
      <g transform={`translate(${rtl ? phX + pw - 30 : phX + 30} ${phY - 34}) rotate(${rtl ? 8 : -8})`}>
        <path d="M-12 70 V-4 Q-12 -22 4 -22 Q20 -22 20 -4 V56 Q20 66 10 66 Q0 66 0 56 V4" fill="none" stroke={OUT} strokeWidth={12} strokeLinecap="round" />
        <path d="M-12 70 V-4 Q-12 -22 4 -22 Q20 -22 20 -4 V56 Q20 66 10 66 Q0 66 0 56 V4" fill="none" stroke="#D8DEEA" strokeWidth={6} strokeLinecap="round" />
      </g>
      {meter && <LootMeter t={t} {...meter} x={0} y={meterY} w={w - 130} id={`${id}-m`} />}
      {dim > 0 && <path d={back} fill="#0B0726" opacity={0.45 * dim} />}
      {stamp && (
        <Stamp t={t} at={stamp.at} text={stamp.text} x={stamp.dx ?? (rtl ? w * 0.2 : -w * 0.2)} y={stamp.dy ?? (meter ? -h * 0.2 : h * 0.16)} size={stamp.size ?? 92} rot={-9} color={TONE[stamp.tone ?? 'red']} />
      )}
    </g>
  );
};
