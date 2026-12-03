/**
 * GlitchTag — the video's motif «مخي خربان؟»: a red tilted luggage tag with a torn "glitch" edge, a ⚠ badge and «خلل؟».
 * Entry = the reference pop + a 0.22 s RGB-split flicker (glitch buzz). `flipAt` flips it (scaleX through 0, 0.42 s) to
 * its TRUTH face: gold shield ✔ «يحميك» · green battery «يوفر طاقته» (mini: «يوفر») · green ✔ + any `truth` text.
 * Props: t · id · at (pops in) · x · y (centre) · s (1) · text ('خلل؟') · rot (−10°) · mini (36 px text instead of 64) ·
 *   flipAt? · truth? (truth-face text) · truthKind ('shield' | 'battery' | 'check', default check) · out? (flies down) ·
 *   pin? {x, y} (absolute point: a thin string from the tag's hole to it — the tag "hangs" there).
 * Sounds: glitch (entry) · swish + ding (flip). Origin: ar-weird-brain (2026-12-04). Screen coordinates.
 */
import React from 'react';
import {clamp01, flyOut, rand} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {Sparkle, nightFont, textWidth} from '../../../kit/night';
import {cueSfx} from '../../../kit/sfx';
import {OUT, popAt} from './util';

export type TruthKind = 'shield' | 'battery' | 'check';
export type GlitchTagProps = {
  t: number; id: string; at: number; x: number; y: number; s?: number; text?: string; rot?: number; mini?: boolean;
  flipAt?: number; truth?: string; truthKind?: TruthKind | string; out?: number; pin?: {x: number; y: number};
};

const FACE = {
  red: {a: '#FF5A6A', b: '#C8233A', ink: '#FFFFFF', glow: '#FF3B55'},
  shield: {a: '#FFDC6A', b: '#E8A21A', ink: '#3A2200', glow: '#FCC018'},
  battery: {a: '#4BEA9A', b: '#16A35E', ink: '#FFFFFF', glow: '#2BD17E'},
  check: {a: '#4BEA9A', b: '#16A35E', ink: '#FFFFFF', glow: '#2BD17E'},
};

/** tag geometry for a text at size fs: width, height, text centre, badge centre */
const geo = (text: string, fs: number) => {
  const pad = fs * 0.38, tw = textWidth(text, fs);
  const w = pad + tw + pad * 0.7 + fs + pad, h = fs * 1.62;
  return {w, h, tx: -w / 2 + pad + tw / 2, bx: w / 2 - pad - fs / 2};
};
const tagPath = (w: number, h: number) => {
  const L = -w / 2, R = w / 2, T = -h / 2, B = h / 2, j = h * 0.12;
  return `M${L - h * 0.34} 0 L${L} ${T} H${R} V${T + h * 0.22} H${R - j} V${T + h * 0.46} H${R + j * 0.7} V${T + h * 0.7} H${R} V${B} H${L} Z`;
};

const Badge: React.FC<{kind: 'warn' | TruthKind; r: number; ink: string}> = ({kind, r, ink}) => {
  const k = r / 30;
  if (kind === 'warn') return (
    <g transform={`scale(${k})`}>
      <path d="M0 -26 L28 22 H-28 Z" fill="#FFE07A" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-3.5} y={-10} width={7} height={18} rx={3.5} fill={OUT} /><circle cx={0} cy={15} r={4} fill={OUT} />
    </g>
  );
  if (kind === 'shield') return (
    <g transform={`scale(${k})`}>
      <path d="M0 -28 L24 -19 V2 Q24 20 0 30 Q-24 20 -24 2 V-19 Z" fill="#FFF4C8" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-10 1 L-2 9 L12 -8" fill="none" stroke="#C88A06" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
  if (kind === 'battery') return (
    <g transform={`scale(${k})`}>
      <rect x={-26} y={-15} width={46} height={30} rx={6} fill="#FFFFFF" stroke={OUT} strokeWidth={5} />
      <rect x={20} y={-7} width={7} height={14} rx={2} fill="#FFFFFF" stroke={OUT} strokeWidth={4} />
      <path d="M0 -11 L-9 2 H-1 L-4 11 L7 -2 H-1 Z" fill="#16A35E" />
    </g>
  );
  return (
    <g transform={`scale(${k})`}>
      <circle r={24} fill="#FFFFFF" stroke={OUT} strokeWidth={5} />
      <path d="M-11 0 L-3 9 L12 -9" fill="none" stroke={ink === '#FFFFFF' ? '#16A35E' : ink} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

const Face: React.FC<{text: string; fs: number; f: typeof FACE.red; badge: 'warn' | TruthKind; g: string; key2: string}> = ({text, fs, f, badge, g, key2}) => {
  const {w, h, tx, bx} = geo(text, fs);
  const d = tagPath(w, h);
  return (
    <g>
      <defs>
        <linearGradient id={`${g}${key2}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={f.a} /><stop offset="1" stopColor={f.b} />
        </linearGradient>
      </defs>
      <path d={d} fill={f.glow} opacity={0.45} filter={`url(#${g}bl)`} />
      <path d={d} fill={`url(#${g}${key2})`} stroke={OUT} strokeWidth={fs * 0.11} strokeLinejoin="round" />
      <path d={`M${-w / 2 + 6} ${-h / 2 + fs * 0.16} H${w / 2 - fs * 0.3}`} stroke="#FFFFFF" strokeWidth={fs * 0.08} strokeLinecap="round" opacity={0.4} />
      <circle cx={-w / 2 - h * 0.06} cy={0} r={h * 0.1} fill="#1A1020" stroke={OUT} strokeWidth={3} />
      <text x={tx} y={fs * 0.06} fontSize={fs} fontWeight={800} fontFamily={nightFont()} textAnchor="middle" dominantBaseline="central" fill={f.ink} {...lb('text', g + key2, text)}>{text}</text>
      <g transform={`translate(${bx} 0)`}><Badge kind={badge} r={fs * 0.5} ink={f.ink} /></g>
    </g>
  );
};

export const GlitchTag: React.FC<GlitchTagProps> = ({t, id, at, x, y, s = 1, text = 'خلل؟', rot = -10, mini, flipAt, truth, truthKind = 'check', out, pin}) => {
  if (t < at) return null;
  const g = uid('wbgt', id);
  const fs = mini ? 36 : 64;
  const kind: TruthKind = truthKind === 'shield' || truthKind === 'battery' ? truthKind : 'check';
  const truthText = truth ?? (kind === 'shield' ? 'يحميك' : kind === 'battery' ? (mini ? 'يوفر' : 'يوفر طاقته') : 'طبيعي');
  cueSfx('glitch', `wbgt-${id}-${at}`, t < at + 0.25, x, {at, hit: 0.05});
  const q = popAt(t, at);
  const fo = flyOut(t, out, 0, 1);
  if (fo.o <= 0) return null;
  // flip
  let sx = 1, back = false, bump = 1;
  if (flipAt !== undefined && t >= flipAt) {
    cueSfx('swish', `wbgt-flip-${id}-${flipAt}`, t < flipAt + 0.25, x, {at: flipAt, hit: 0.1});
    cueSfx('ding', `wbgt-ding-${id}-${flipAt}`, t >= flipAt + 0.2 && t < flipAt + 0.45, x, {at: flipAt + 0.21, hit: 0.02});
    const u = clamp01((t - flipAt) / 0.42);
    sx = Math.max(0.02, Math.abs(Math.cos(Math.PI * u)));
    back = u >= 0.5;
    bump = 1 + 0.12 * Math.sin(Math.PI * u);
  }
  // glitch flicker on entry (deterministic per frame)
  const ge = t - at, fr = Math.floor(t * 60);
  const glitch = ge < 0.22 ? 1 - ge / 0.22 : 0;
  const jx = glitch ? (rand(fr * 3 + 1) - 0.5) * 22 * glitch : 0, jy = glitch ? (rand(fr * 5 + 2) - 0.5) * 8 * glitch : 0;
  const front = <Face text={text} fs={fs} f={FACE.red} badge="warn" g={g} key2="f" />;
  const backEl = <Face text={truthText} fs={fs} f={FACE[kind]} badge={kind} g={g} key2="b" />;
  const {w, h} = geo(back ? truthText : text, fs);
  // the hole in absolute coordinates (for the hanging string)
  const r = (rot * Math.PI) / 180, hx = (-w / 2 - h * 0.06) * s * sx, holeX = x + hx * Math.cos(r), holeY = y + hx * Math.sin(r);
  const sinceFlip = flipAt !== undefined ? t - flipAt - 0.4 : -1;
  return (
    <g opacity={q.o * fo.o} transform={`translate(${fo.dx} ${fo.dy})`}>
      <defs><filter id={`${g}bl`} x="-40%" y="-80%" width="180%" height="260%"><feGaussianBlur stdDeviation={fs * 0.22} /></filter></defs>
      {pin && <path d={`M${pin.x} ${pin.y} Q${(pin.x + holeX) / 2} ${Math.max(pin.y, holeY) + 14} ${holeX} ${holeY}`} fill="none" stroke="#F4F1EA" strokeWidth={3} opacity={0.85} />}
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * q.s * bump})`}>
        {glitch > 0 && (
          <g opacity={0.75 * glitch}>
            <path d={tagPath(w, h)} fill="#3FE7FF" transform={`translate(${jx + 9} ${jy})`} />
            <path d={tagPath(w, h)} fill="#FF2EC4" transform={`translate(${-jx - 9} ${-jy})`} />
          </g>
        )}
        <g transform={`translate(${jx * 0.4} 0) scale(${sx} 1)`}>{back ? backEl : front}</g>
        {back && sinceFlip > -0.2 && sinceFlip < 1.2 && [0, 1, 2, 3, 4].map((i) => {
          const a = (i / 5) * Math.PI * 2 + 0.4, d = 30 + 90 * clamp01(sinceFlip + 0.2);
          return <Sparkle key={i} x={Math.cos(a) * (w / 2 + d * 0.4)} y={Math.sin(a) * (h / 2 + d * 0.3)} r={fs * 0.28} o={1 - clamp01(sinceFlip / 1.2)} color="#FFF4C8" />;
        })}
      </g>
    </g>
  );
};
