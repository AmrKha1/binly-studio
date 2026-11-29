/**
 * LostTag — the video's motif: a big cardboard luggage tag hanging on its string (a lost-property tag). Cardboard brown
 * with a gradient, a bevel and a thick dark outline, a soft warm glow like the night objects, a reinforced hole with a
 * metal eyelet, a cream string that swings as a damped pendulum (kicked when it appears, on every stamp, when it lands).
 * Holds: an optional small art slot, the title line (dark ink, Arabic), a year pill and a STAMP slot whose text/tone can
 * change over time: each new stamp PRESSES in (kit Stamp: pressIn, the stamp sound) over the old one, which fades.
 * Origin: built for ar-lost-treasures (2026-11-29). Screen coordinates (inside NightScreen).
 *
 * Props: t · x, y (the tag's centre) · s (1 = 460×680 px) · id · at? (pops in, popRef) · title ('\n' = two lines) ·
 *   titleSize (64, never < 56; shrinks to fit) · year? (gold pill) · art? {src? (public path) | draw?(h), ar, h? (180)} ·
 *   stamps? [{text, tone: red|green|cyan|gold, at}] · string (170: string length above the tag, 0 = no string) ·
 *   swing (12°: the kick on entrance) · fly? {at, x, y, s, dur? (0.7)} (clips onto a podium: eased move + shrink + a
 *   landing swing) · out? (falls away, flyOut) · glow ('#FFB347').
 * Sounds: pop (appears) · stamp (each stamp, kit Stamp) · whoosh (fly) · thump (lands after fly).
 */
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, ease, flyOut} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {NPill, nightFont, symText, textWidth} from '../../../kit/night';
import {Stamp} from '../../../kit/night-fx';
import {move, moveTo} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {INK, LTone, OUT, TONE, popAt, swingKick} from './util';

export type LostStamp = {text: string; tone?: LTone; at: number};
export type LostTagProps = {
  t: number; x: number; y: number; s?: number; id: string; at?: number;
  title: string; titleSize?: number; year?: string;
  art?: {src?: string; draw?: (h: number) => React.ReactNode; ar: number; h?: number};
  stamps?: LostStamp[]; string?: number; swing?: number;
  fly?: {at: number; x: number; y: number; s: number; dur?: number}; out?: number; glow?: string;
};

const W = 460, H = 680, CH = 64; // tag size + chamfer

export const LostTag: React.FC<LostTagProps> = ({
  t, x, y, s = 1, id, at, title, titleSize = 64, year, art, stamps = [], string: strLen = 170, swing = 12, fly, out, glow = '#FFB347',
}) => {
  if (at !== undefined && t < at) return null;
  const g = uid('ltag', id);
  const q = popAt(t, at);
  if (at !== undefined) cueSfx('pop', `ltag-${id}-${at}`, t >= at && t < at + 0.3, x, {at, hit: 0.125});

  // fly to a podium: eased move + shrink; lands with a swing
  const fd = fly ? Math.max(fly.dur ?? 0.7, 0.45) : 0;
  let cx = x, cy = y, sc = s;
  if (fly && t >= fly.at) {
    [cx, cy] = move(t, fly.at, [x, y], [fly.x, fly.y], fd);
    sc = moveTo(t, fly.at, s, fly.s, fd);
  }
  if (fly) {
    cueSfx('whoosh', `ltag-${id}-fly-${fly.at}`, t >= fly.at && t < fly.at + 0.3, x, {at: fly.at, hit: fd * 0.45});
    cueSfx('thump', `ltag-${id}-land-${fly.at}`, t >= fly.at + fd && t < fly.at + fd + 0.3, fly.x, {at: fly.at + fd, hit: 0.02, gain: 0.8});
  }
  const fo = flyOut(t, out, 0, 1);
  if (fo.o <= 0) return null;

  // the swing: entrance kick + every stamp + landing, plus a breath of idle sway
  let ang = 0.9 * Math.sin(t * 1.15 + id.length);
  ang += swingKick(t, at, swing);
  stamps.forEach((st) => (ang += swingKick(t, st.at + 0.1, 4.5, 6)));
  if (fly) ang += swingKick(t, fly.at + fd, 9, 6.5, 2.4) - 10 * Math.sin(Math.PI * clamp01((t - fly.at) / fd)) * (t >= fly.at ? 1 : 0);

  // the pivot = the top of the string; the tag hangs below it
  const top = -H / 2 - strLen; // local y of the pivot (tag centre = 0,0)
  const tagBody = `M${-W / 2 + CH} ${-H / 2} H${W / 2 - CH} L${W / 2} ${-H / 2 + CH} V${H / 2 - 18} Q${W / 2} ${H / 2} ${W / 2 - 18} ${H / 2} H${-W / 2 + 18} Q${-W / 2} ${H / 2} ${-W / 2} ${H / 2 - 18} V${-H / 2 + CH} Z`;
  const holeY = -H / 2 + 72;

  // layout inside the tag
  const hasArt = !!art;
  const artH = art?.h ?? 180;
  const artY = holeY + 60 + artH / 2;
  const lines = title.split('\n');
  const titleTop = hasArt ? artY + artH / 2 + 20 : -120;
  const maxW = W * 0.84;
  const fit = Math.max(...lines.map((l) => textWidth(l, titleSize)));
  const tSize = Math.max(56, Math.min(titleSize, titleSize * (maxW / Math.max(1, fit))));
  const lineH = tSize * 1.32; // 1.12 let two Arabic lines touch (render gate TEXT ON TEXT)
  const yearY = titleTop + lines.length * lineH + 44;
  const stampY = H / 2 - 100;

  // the visible stamps: the newest pressed one stays; an older one fades as the next presses in
  const sorted = [...stamps].sort((a, b) => a.at - b.at);
  const stampEls = sorted.map((st, i) => {
    if (t < st.at) return null;
    const next = sorted[i + 1];
    const fade = next && t >= next.at ? 1 - clamp01((t - next.at - 0.05) / 0.3) : 1;
    if (fade <= 0) return null;
    return (
      <g key={`${st.text}-${st.at}`} opacity={fade} transform={`translate(${-cx} 0)`}>
        <Stamp t={t} at={st.at} text={st.text} x={cx} y={stampY} size={70} rot={-9 + (i % 2) * 4} color={TONE[st.tone ?? 'red']} />
      </g>
    );
  });

  const artEl = art && (art.draw
    ? <g transform={`translate(0 ${artY})`}>{art.draw(artH)}</g>
    : art.src
      ? (
        <foreignObject x={(-artH * art.ar) / 2} y={artY - artH / 2} width={artH * art.ar} height={artH}>
          <Img src={staticFile(art.src)} style={{width: artH * art.ar, height: artH, filter: 'drop-shadow(0 4px 0 rgba(5,3,15,0.35))'}} />
        </foreignObject>
      )
      : null);

  return (
    <g transform={`translate(${cx + fo.dx} ${cy + fo.dy}) scale(${sc * q.s})`} opacity={q.o * fo.o} {...lb('object', id)}>
      <defs>
        <linearGradient id={`${g}-c`} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#E2A868" />
          <stop offset="0.45" stopColor="#C98B4E" />
          <stop offset="1" stopColor="#9C6131" />
        </linearGradient>
        <radialGradient id={`${g}-e`} cx="0.5" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#F4F1FF" />
          <stop offset="0.55" stopColor="#B9B6CC" />
          <stop offset="1" stopColor="#6E6A88" />
        </radialGradient>
        <filter id={`${g}-gl`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation={26} />
        </filter>
        <clipPath id={`${g}-clip`}><path d={tagBody} /></clipPath>
      </defs>
      <g transform={`rotate(${ang} 0 ${top})`}>
        {/* the string: pivot knot → eyelet (behind the tag), then the loop over the front */}
        {strLen > 0 && (
          <>
            <path d={`M0 ${top} Q${-10} ${(top + holeY) / 2} ${-8} ${holeY - 6}`} fill="none" stroke={OUT} strokeWidth={13} strokeLinecap="round" />
            <path d={`M0 ${top} Q${-10} ${(top + holeY) / 2} ${-8} ${holeY - 6}`} fill="none" stroke="#EADFC4" strokeWidth={6} strokeLinecap="round" />
            <path d={`M0 ${top} Q${12} ${(top + holeY) / 2} ${10} ${holeY - 6}`} fill="none" stroke={OUT} strokeWidth={13} strokeLinecap="round" />
            <path d={`M0 ${top} Q${12} ${(top + holeY) / 2} ${10} ${holeY - 6}`} fill="none" stroke="#D9CBA8" strokeWidth={6} strokeLinecap="round" />
            <circle cx={0} cy={top} r={11} fill="#EADFC4" stroke={OUT} strokeWidth={5} />
          </>
        )}
        {/* warm glow behind the tag (the night objects' halo) */}
        <path d={tagBody} fill={glow} opacity={0.42} filter={`url(#${g}-gl)`} />
        {/* the tag: outline, cardboard, bevel */}
        <path d={tagBody} fill={`url(#${g}-c)`} stroke={OUT} strokeWidth={11} strokeLinejoin="round" />
        <g clipPath={`url(#${g}-clip)`}>
          {/* bevel: a lit top/left edge, a shaded right/bottom band */}
          <path d={`M${W / 2 - 22} ${-H / 2 + CH} V${H / 2} H${-W / 2} V${H / 2 - 22} H${W / 2 - 22} Z`} fill="#6E3F1C" opacity={0.28} />
          <path d={`M${-W / 2 + 16} ${H / 2 - 30} V${-H / 2 + CH + 4} L${-W / 2 + CH + 4} ${-H / 2 + 16} H${W / 2 - CH - 10}`} fill="none" stroke="#FFD9A6" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={0.75} />
          {/* cardboard fibres: a few faint streaks */}
          {[-150, -40, 90, 210].map((yy, i) => (
            <path key={i} d={`M${-W / 2 + 30} ${yy} q${W * 0.3} ${-8 + i * 4} ${W * 0.62} ${3}`} fill="none" stroke="#8A5226" strokeWidth={3} opacity={0.18} />
          ))}
          {/* a printed border line (the tag's frame) */}
          <path d={`M${-W / 2 + 34} ${-H / 2 + CH + 14} L${-W / 2 + CH + 14} ${-H / 2 + 34} H${W / 2 - CH - 14} L${W / 2 - 34} ${-H / 2 + CH + 14} V${H / 2 - 34} H${-W / 2 + 34} Z`} fill="none" stroke="#7A4520" strokeWidth={4} strokeDasharray="14 9" opacity={0.55} />
        </g>
        {/* reinforcement patch + metal eyelet */}
        <circle cx={0} cy={holeY} r={46} fill="#D9A46A" stroke="#7A4520" strokeWidth={4} />
        <circle cx={0} cy={holeY} r={31} fill={`url(#${g}-e)`} stroke={OUT} strokeWidth={6} />
        <circle cx={0} cy={holeY} r={15} fill="#140A06" stroke={OUT} strokeWidth={3} />
        <path d={`M-22 ${holeY - 14} A26 26 0 0 1 8 ${holeY - 26}`} fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.85} />
        {/* the string loop over the front of the eyelet */}
        {strLen > 0 && (
          <path d={`M-8 ${holeY - 6} Q-30 ${holeY + 30} 0 ${holeY + 26} Q26 ${holeY + 22} 10 ${holeY - 6}`} fill="none" stroke="#EADFC4" strokeWidth={6} strokeLinecap="round" />
        )}
        {artEl}
        {/* the title (dark ink, printed) */}
        {lines.map((l, i) => (
          <text key={i} x={0} y={titleTop + lineH * (i + 0.5)} fontSize={tSize} fontFamily={nightFont()} fontWeight={800} textAnchor="middle"
            dominantBaseline="central" fill={INK} stroke="#F2C48C" strokeWidth={tSize * 0.06} paintOrder="stroke" {...lb('text', `${id}-title-${i}`, l)}>
            {symText(l)}
          </text>
        ))}
        {year && <NPill text={year} x={0} y={yearY} size={48} kind="gold" id={`${id}-year`} />}
        {stamps.length > 0 && (
          <g>
            {/* the stamp slot: a pasted cream label so red / green ink reads on the cardboard */}
            <rect x={-W / 2 + 40} y={stampY - 74} width={W - 80} height={148} rx={14} fill="#F3E6C8" stroke="#7A4520" strokeWidth={5} />
            <rect x={-W / 2 + 52} y={stampY - 62} width={W - 104} height={124} rx={10} fill="none" stroke="#C9A878" strokeWidth={3} strokeDasharray="10 7" />
          </g>
        )}
        {stampEls}
      </g>
    </g>
  );
};
