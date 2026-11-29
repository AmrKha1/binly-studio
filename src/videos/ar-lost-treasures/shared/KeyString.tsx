/**
 * KeyString — "it was information": a glowing dark glass capsule with a line of characters typing on one by one — digits
 * 0–9 and ● dots ONLY (never Latin letters), a deterministic pattern from `seed`. Each character presses in (pressIn) with
 * a blinking cursor ahead of it; long strings wrap into rows automatically. Then it can FLY (shrinks into a point — into a
 * rubbish bag), SHATTER (the characters burst out as dots that fall and fade) or go GREY (the glow dies: lost).
 * Origin: built for ar-lost-treasures (2026-11-29). Screen coordinates; (x, y) = the capsule's centre.
 *
 * Props: t · x, y · id · at (typing starts) · count (51) · seed (7) · size (60: character size, ≥ 56) · speed (32 chars/s)
 *   · rows? (auto: 1 row up to 24 characters, else 2–3) · tone 'cyan' | 'gold' · counter? {at?, text?} (a pill on the
 *   capsule's top corner, default text = count, default at = typing end) · label? {text, at, kind?} (a pill under it) ·
 *   fly? {at, x, y, s? (0.04), dur? (0.7)} · shatter? (time) · grey? (time) · out? (flyOut down).
 * Sounds: popup (capsule) · typing (sustained while typing) · pop (counter, via NPill) · whoosh (fly) · glitch (shatter) ·
 *   thump (grey, soft).
 */
import React from 'react';
import {clamp01, ease, flyOut, pressIn, rand} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {NPill, PillKind, Sparkle, nightFont} from '../../../kit/night';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {OUT, mixH, popAt, progOff} from './util';

export type KeyStringProps = {
  t: number; x: number; y: number; id: string; at: number; count?: number; seed?: number; size?: number; speed?: number;
  rows?: number; tone?: 'cyan' | 'gold'; counter?: {at?: number; text?: string};
  label?: {text: string; at: number; kind?: PillKind};
  fly?: {at: number; x: number; y: number; s?: number; dur?: number}; shatter?: number; grey?: number; out?: number;
};

/** the deterministic character pattern: true = ● dot, else a digit */
export const keyChars = (count: number, seed: number) =>
  Array.from({length: count}, (_, i) => (rand(seed * 100 + i * 7.3) < 0.27 ? '●' : String(Math.floor(rand(seed * 37 + i * 3.1) * 10))));

const TONES = {
  cyan: {ink: '#E6FBFF', glow: '#57D9FA', rim: '#9BEBFF'},
  gold: {ink: '#FFF4C9', glow: '#FCC018', rim: '#FFE08A'},
};

export const KeyString: React.FC<KeyStringProps> = ({
  t, x, y, id, at, count = 51, seed = 7, size: size0 = 60, speed = 32, rows: rows0, tone = 'cyan', counter, label, fly, shatter, grey, out,
}) => {
  if (t < at - 0.25) return null;
  const size = Math.max(56, size0);
  const g = uid('kstr', id);
  const chars = keyChars(count, seed);
  const rows = rows0 ?? (count <= 24 ? 1 : count <= 56 ? 2 : 3);
  const per = Math.ceil(count / rows);
  const cw = size * 0.66, lh = size * 1.28;
  const innerW = per * cw, innerH = rows * lh;
  const W = innerW + size * 1.3, Hh = innerH + size * 0.9;
  const typeEnd = at + count / speed;
  const T = TONES[tone];

  // capsule pops in just before typing
  const q = popAt(t, at - 0.25);
  cueSfx('popup', `kstr-${id}-cap-${at}`, t >= at - 0.25 && t < at + 0.05, x, {at: at - 0.25, hit: 0.125});
  cueSfx('typing', `kstr-${id}-type-${at}`, t >= at && t < typeEnd, x, {at, sustain: true, gain: 0.8});

  // states
  const greyK = grey === undefined ? 0 : ease.inOut(clamp01((t - grey) / 0.6));
  if (grey !== undefined) cueSfx('thump', `kstr-${id}-grey-${grey}`, t >= grey && t < grey + 0.3, x, {at: grey, hit: 0.05, gain: 0.6});
  const sh = shatter === undefined ? -1 : t - shatter;
  if (shatter !== undefined) cueSfx('glitch', `kstr-${id}-sh-${shatter}`, t >= shatter && t < shatter + 0.3, x, {at: shatter, hit: 0.04});
  const fd = fly ? Math.max(fly.dur ?? 0.7, 0.5) : 0;
  let cx = x, cy = y, sc = 1;
  if (fly && t >= fly.at) {
    [cx, cy] = move(t, fly.at, [x, y], [fly.x, fly.y], fd, ease.inOut);
    sc = moveTo(t, fly.at, 1, fly.s ?? 0.04, fd, ease.in);
  }
  if (fly) cueSfx('whoosh', `kstr-${id}-fly-${fly.at}`, t >= fly.at && t < fly.at + 0.3, x, {at: fly.at, hit: fd * 0.5});
  const flyGone = fly ? clamp01((t - fly.at - fd + 0.12) / 0.15) : 0; // the point blinks out on arrival
  const fo = flyOut(t, out, 0, 1);
  if (fo.o <= 0 || flyGone >= 1) return null;

  const ink = mixH(T.ink, '#9A9AAE', greyK), glowC = mixH(T.glow, '#4A4A5E', greyK), rimC = mixH(T.rim, '#6A6A7E', greyK);
  const capO = sh < 0 ? 1 : 1 - clamp01((sh - 0.15) / 0.35);
  const capS = sh < 0 ? 1 : 1 + 0.08 * Math.sin(Math.min(sh, 0.15) * 40) - 0.3 * ease.in(clamp01((sh - 0.15) / 0.35));

  // characters
  const shown = Math.min(count, Math.floor((t - at) * speed) + (t >= at ? 1 : 0));
  const charEls = chars.map((c, i) => {
    if (i >= shown) return null;
    const r = Math.floor(i / per), col = i % per;
    const inRow = r === rows - 1 ? count - per * (rows - 1) : per;
    // Arabic reads right→left, but a key string is a code: it types left → right like the reference's numbers
    const lx = -((inRow - 1) * cw) / 2 + col * cw, ly = -((rows - 1) * lh) / 2 + r * lh;
    const pr = pressIn((t - (at + i / speed)) / 0.12);
    let ox = 0, oy = 0, o = 1, rot = 0, dotR = 0;
    if (sh >= 0) {
      const a = rand(i * 5.3 + seed) * Math.PI * 2, v = 380 + 520 * rand(i * 2.1 + 9);
      const e = sh;
      ox = Math.cos(a) * v * e; oy = Math.sin(a) * v * e * 0.7 + 900 * e * e;
      rot = (rand(i * 4.4) - 0.5) * 720 * e;
      o = 1 - clamp01((e - 0.6) / 0.7);
      dotR = clamp01(e / 0.18); // a digit turns into a dot as it flies
    }
    if (o <= 0) return null;
    const isDot = c === '●';
    return (
      <g key={i} transform={`translate(${lx + ox} ${ly + oy}) rotate(${rot}) scale(${pr.s})`} opacity={pr.o * o}>
        {isDot || dotR > 0.5
          ? <circle cx={0} cy={0} r={size * (isDot ? 0.17 : 0.12 + 0.05 * dotR)} fill={ink} stroke={OUT} strokeWidth={size * 0.05} />
          : <text x={0} y={size * 0.04} fontSize={size} fontFamily={nightFont()} fontWeight={800} textAnchor="middle" dominantBaseline="central"
              fill={ink} stroke={OUT} strokeWidth={size * 0.1} strokeLinejoin="round" paintOrder="stroke">{c}</text>}
      </g>
    );
  });

  // cursor: blinks at the next slot while typing
  let cursor: React.ReactNode = null;
  if (t >= at && shown < count && sh < 0) {
    const i = shown, r = Math.floor(i / per), col = i % per;
    const inRow = r === rows - 1 ? count - per * (rows - 1) : per;
    const lx = -((inRow - 1) * cw) / 2 + col * cw, ly = -((rows - 1) * lh) / 2 + r * lh;
    cursor = <rect x={lx - size * 0.05} y={ly - size * 0.42} width={size * 0.1} height={size * 0.84} rx={size * 0.04} fill={T.rim} opacity={(Math.floor(t * 6) % 2) ? 0.9 : 0.35} />;
  }

  const glowPulse = progOff(t, typeEnd, 0.4); // the whole capsule glows up once the key is complete
  return (
    <g transform={`translate(${cx + fo.dx} ${cy + fo.dy}) scale(${sc * q.s})`} opacity={q.o * fo.o * (1 - flyGone)} {...lb('object', id)}>
      <defs>
        <linearGradient id={`${g}-b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mixH('#1E1848', '#26263A', greyK)} />
          <stop offset="1" stopColor={mixH('#0A0720', '#111118', greyK)} />
        </linearGradient>
        <filter id={`${g}-gl`} x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation={size * 0.45} /></filter>
        <filter id={`${g}-tg`} x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation={size * 0.12} /></filter>
      </defs>
      <g opacity={capO} transform={`scale(${capS})`}>
        <rect x={-W / 2} y={-Hh / 2} width={W} height={Hh} rx={Math.min(Hh / 2, size * 0.9)} fill={glowC} opacity={(0.45 + 0.25 * glowPulse) * (1 - greyK * 0.7)} filter={`url(#${g}-gl)`} />
        <rect x={-W / 2} y={-Hh / 2} width={W} height={Hh} rx={Math.min(Hh / 2, size * 0.9)} fill={`url(#${g}-b)`} stroke={OUT} strokeWidth={size * 0.16} />
        <rect x={-W / 2 + size * 0.14} y={-Hh / 2 + size * 0.14} width={W - size * 0.28} height={Hh - size * 0.28} rx={Math.min(Hh / 2, size * 0.9) - size * 0.14} fill="none" stroke={rimC} strokeWidth={size * 0.06} opacity={0.8} />
        <path d={`M${-W / 2 + size * 0.7} ${-Hh / 2 + size * 0.32} H${W / 2 - size * 1.6}`} stroke="#FFFFFF" strokeWidth={size * 0.07} strokeLinecap="round" opacity={0.35} />
      </g>
      {/* soft glow under the characters */}
      {sh < 0 && <g filter={`url(#${g}-tg)`} opacity={0.65 * (1 - greyK)}>
        {chars.slice(0, shown).map((c, i) => {
          const r = Math.floor(i / per), col = i % per;
          const inRow = r === rows - 1 ? count - per * (rows - 1) : per;
          const lx = -((inRow - 1) * cw) / 2 + col * cw, ly = -((rows - 1) * lh) / 2 + r * lh;
          return <circle key={i} cx={lx} cy={ly} r={size * (c === '●' ? 0.22 : 0.32)} fill={glowC} />;
        })}
      </g>}
      {charEls}
      {cursor}
      {sh >= 0 && sh < 0.5 && Array.from({length: 8}, (_, j) => {
        const a = (j / 8) * Math.PI * 2, d = W * 0.2 + W * 0.4 * ease.out(sh / 0.5);
        return <Sparkle key={j} x={Math.cos(a) * d} y={Math.sin(a) * d * 0.4} r={16 * (1 - sh / 0.5)} o={1 - sh / 0.5} color={T.rim} />;
      })}
      {counter && sh < 0 && (
        <NPill text={counter.text ?? String(count)} x={W / 2 - size * 0.4} y={-Hh / 2 - size * 0.15} size={48} kind={tone === 'gold' ? 'gold' : 'cyan'} id={`${id}-cnt`}
          p={(t - (counter.at ?? typeEnd)) / 0.3} />
      )}
      {label && <NPill text={label.text} x={0} y={Hh / 2 + size * 0.85} size={48} kind={label.kind ?? 'white'} id={`${id}-lbl`} p={(t - label.at) / 0.3} />}
    </g>
  );
};
