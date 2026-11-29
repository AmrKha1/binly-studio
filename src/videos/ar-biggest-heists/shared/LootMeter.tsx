/**
 * LootMeter — the motif strip «رجع؟» of ar-biggest-heists: how much of the loot ever came back.
 * A glossy glass tube: the GOLD "stolen" fill runs the whole length on its word, the GREEN "back" part fills from the start
 * edge (right in Arabic) on its word, the rest turns RED (or goes DARK) = "gone", with an optional pulsing mark («؟»).
 * `jitter` = the back fill can't settle (three ghost fills flicker — «الأرقام تختلف»), `broken` cracks the glass
 * («ما لها نسخة»). Origin: built for ar-biggest-heists (2026-11-28). Night look: thick dark outline, gradient fills,
 * a white highlight stripe on the glass, soft glow in the fill colour; reference pop for pills. Screen coordinates.
 *
 * Props: t · x, y (centre) · w (760) · h (70) · s (1) · id ·
 *   stolen {label, at, kind? (NPill kind, 'white')} — the gold fill + its pill above the bar ·
 *   back? {label?, frac (0..1, VISUAL share only — no number is drawn), at, kind? ('green')} — green fill + pill below ·
 *   gone? {label?, at, tone? 'red'|'dark' ('red'), mark? ('؟' — '' for none), kind?} — the rest + pill below ·
 *   jitter? {at, dur (2)} · broken? {at, label?} · out? (fades).
 * Sounds: swish (stolen fill) · ding (back fill) · thump (gone) · glitch (jitter) · glass (broken) · pop (pills, NPill).
 */
import React from 'react';
import {clamp01, ease, noise1, pressIn} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {GlowText, NPill, PillKind, textWidth} from '../../../kit/night';
import {cueSfx} from '../../../kit/sfx';
import {isAr} from '../../../kit/lang';
import {OUT, mixH, TONE, fadeOut, grow, progOff} from './util';

export type LootMeterProps = {
  t: number; x: number; y: number; w?: number; h?: number; s?: number; id: string;
  stolen: {label: string; at: number; kind?: PillKind};
  back?: {label?: string; frac: number; at: number; kind?: PillKind};
  gone?: {label?: string; at: number; tone?: 'red' | 'dark'; mark?: string; kind?: PillKind};
  jitter?: {at: number; dur?: number};
  broken?: {at: number; label?: string};
  out?: number;
};

const PILL = 64; // the CaseFile draws the meter scaled ~0.7× → ≈ 45 px on screen (phone floor)

export const LootMeter: React.FC<LootMeterProps> = ({t, x, y, w = 760, h = 70, s = 1, id, stolen, back, gone, jitter, broken, out}) => {
  if (t < stolen.at - 0.05) return null;
  const g = uid('lmeter', id);
  const rtl = isAr();
  const dir = rtl ? -1 : 1; // fills run from the start edge
  const x0 = -dir * (w / 2); // start edge (local)
  cueSfx('swish', `lm-${id}-st-${stolen.at}`, t >= stolen.at && t < stolen.at + 0.3, x, {at: stolen.at, hit: 0.3, gain: 0.8});
  if (back) cueSfx('ding', `lm-${id}-bk-${back.at}`, t >= back.at && t < back.at + 0.3, x, {at: back.at, hit: 0.4});
  if (gone) cueSfx('thump', `lm-${id}-gn-${gone.at}`, t >= gone.at && t < gone.at + 0.3, x, {at: gone.at, hit: 0.2});
  if (jitter) cueSfx('glitch', `lm-${id}-jt-${jitter.at}`, t >= jitter.at && t < jitter.at + 0.3, x, {at: jitter.at, hit: 0.05, gain: 0.7});
  if (broken) cueSfx('glass', `lm-${id}-br-${broken.at}`, t >= broken.at && t < broken.at + 0.3, x, {at: broken.at, hit: 0.05});

  const fo = fadeOut(t, out);
  const appear = clamp01((t - stolen.at + 0.05) / 0.2);
  const stP = ease.inOut(clamp01((t - stolen.at) / 0.75));
  // back fill (with jitter: wanders while the numbers disagree, then settles on frac)
  let bf = back ? back.frac * grow(t, back.at, 0.6) : 0;
  const jDur = jitter?.dur ?? 2;
  const jOn = jitter ? progOff(t, jitter.at, jDur) : 0;
  const jAmp = jitter && t >= jitter.at ? Math.sin(Math.PI * jOn) : 0;
  if (jAmp > 0) bf = clamp01(bf + 0.22 * jAmp * noise1(t * 6, 7));
  const goneP = gone ? grow(t, gone.at, 0.45) : 0;
  const goneC = gone?.tone === 'dark' ? '#1B1830' : TONE.red;
  // the gold fill → gone colour on the part that never came back
  const restC = mixH('#FCC018', goneC, goneP);
  const r = h / 2;
  const tube = `M${-w / 2 + r} ${-r} H${w / 2 - r} A${r} ${r} 0 0 1 ${w / 2 - r} ${r} H${-w / 2 + r} A${r} ${r} 0 0 1 ${-w / 2 + r} ${-r} Z`;
  const ix = (f: number) => x0 + dir * w * f; // local x at a share f from the start edge
  const span = (f0: number, f1: number) => ({x: Math.min(ix(f0), ix(f1)), w: Math.abs(ix(f1) - ix(f0))});
  const stS = span(0, stP), bkS = span(0, bf), rest = span(bf, stP);
  const pillX = (f0: number, f1: number, text: string) => {
    const cx = (ix(f0) + ix(f1)) / 2, half = textWidth(text, PILL) / 2 + PILL * 0.6;
    return Math.max(-w / 2 + half - 40, Math.min(w / 2 - half + 40, cx));
  };
  const bkX = back?.label ? pillX(0, Math.max(bf, 0.02), back.label) : 0;
  const gnX = gone?.label ? pillX(Math.max(0.5, bf), 1, gone.label) : 0;
  const goneDy = back?.label && gone?.label && Math.abs(bkX - gnX) < (textWidth(gone.label, PILL) + textWidth(back.label, PILL)) / 2 + 70 ? 74 : 0;
  // crack
  const brP = broken ? progOff(t, broken.at, 0.18) : 0;
  const crackX = ix(Math.max(0.55, bf + (1 - bf) * 0.5));
  const cracks = [[-1, -1.2], [1.1, -0.9], [0.4, 1.3], [-1.3, 0.7], [1.6, 0.3], [-0.5, -1.6]];

  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={fo * appear} {...lb('object', id)}>
      <defs>
        <clipPath id={`${g}-c`}><path d={tube} /></clipPath>
        <linearGradient id={`${g}-gl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity={0.45} /><stop offset="0.45" stopColor="#FFFFFF" stopOpacity={0.05} /><stop offset="1" stopColor="#000000" stopOpacity={0.3} /></linearGradient>
        <filter id={`${g}-b`} x="-30%" y="-150%" width="160%" height="400%"><feGaussianBlur stdDeviation={16} /></filter>
      </defs>
      {/* glow in the fills' colours */}
      <rect x={stS.x} y={-r} width={stS.w} height={h} rx={r} fill={restC} opacity={0.35} filter={`url(#${g}-b)`} />
      {bf > 0 && <rect x={bkS.x} y={-r} width={bkS.w} height={h} rx={r} fill={TONE.green} opacity={0.45} filter={`url(#${g}-b)`} />}
      <path d={tube} transform="translate(8 10)" fill="#000" opacity={0.45} />
      <path d={tube} fill="#0D0A1E" />
      <g clipPath={`url(#${g}-c)`}>
        <rect x={stS.x} y={-r} width={stS.w} height={h} fill={restC} />
        {jAmp > 0 && [0.35, 0.6, 0.8].map((f, i) => {
          const gs = span(0, clamp01(f + 0.15 * noise1(t * 9 + i * 3, 11 + i)));
          return <rect key={i} x={gs.x} y={-r} width={gs.w} height={h} fill={TONE.green} opacity={0.25 * jAmp} />;
        })}
        {bf > 0 && <rect x={bkS.x} y={-r} width={bkS.w} height={h} fill={TONE.green} />}
        {bf > 0 && bf < 0.995 && <line x1={ix(bf)} x2={ix(bf)} y1={-r} y2={r} stroke={OUT} strokeWidth={6} />}
        {/* diagonal ribs on the gone part once it turns */}
        {goneP > 0 && Array.from({length: Math.ceil(rest.w / 38) + 2}, (_, i) => (
          <line key={i} x1={rest.x + i * 38 - 20} y1={r} x2={rest.x + i * 38 + 20} y2={-r} stroke="#000" strokeWidth={10} opacity={0.16 * goneP} />
        ))}
        <rect x={-w / 2} y={-r} width={w} height={h} fill={`url(#${g}-gl)`} />
        <rect x={-w / 2 + r * 0.7} y={-r + 10} width={w - r * 1.4} height={9} rx={4.5} fill="#FFFFFF" opacity={0.55} />
      </g>
      <path d={tube} fill="none" stroke={OUT} strokeWidth={7} />
      {/* the crack */}
      {brP > 0 && (
        <g transform={`translate(${crackX} 0)`}>
          {cracks.map(([cx, cy], i) => {
            const L = (0.5 + 0.5 * pressIn(brP).o) * brP;
            const ex = cx * h * 0.9 * L, ey = Math.max(-r + 4, Math.min(r - 4, cy * r * 0.9 * L));
            return <path key={i} d={`M0 0 L${ex * 0.5 + (i % 2 ? 6 : -6)} ${ey * 0.5} L${ex} ${ey}`} fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={0.92} />;
          })}
          <circle r={9 * brP} fill="#FFFFFF" />
        </g>
      )}
      {/* gone mark */}
      {gone && goneP > 0 && (gone.mark ?? '؟') !== '' && (
        <g opacity={goneP * (0.8 + 0.2 * Math.sin(t * 4))}>
          <GlowText text={gone.mark ?? '؟'} x={(ix(bf) + ix(1)) / 2} y={2} size={64} tone={gone.tone === 'dark' ? 'grey' : 'white'} id={`${id}-mk`} />
        </g>
      )}
      {/* pills */}
      <NPill text={stolen.label} x={pillX(0, broken ? 0.5 : 1, stolen.label)} y={-r - PILL * 0.75 - 22} size={PILL} kind={stolen.kind ?? 'white'} id={`${id}-st`} p={(t - stolen.at - 0.15) / 0.3} />
      {back?.label && <NPill text={back.label} x={pillX(0, Math.max(bf, 0.02), back.label)} y={r + PILL * 0.75 + 22} size={PILL} kind={back.kind ?? 'green'} id={`${id}-bk`} p={(t - back.at - 0.2) / 0.3} />}
      {gone?.label && <NPill text={gone.label} x={pillX(Math.max(0.5, bf), 1, gone.label)} y={r + PILL * 0.75 + 22 + goneDy} size={PILL} kind={gone.kind ?? (gone.tone === 'dark' ? 'grey' : 'red')} id={`${id}-gn`} p={(t - gone.at - 0.1) / 0.3} />}
      {broken?.label && <NPill text={broken.label} x={pillX(0.55, 1, broken.label)} y={-r - PILL * 0.75 - 22} size={PILL} kind="red" id={`${id}-brl`} p={(t - broken.at - 0.15) / 0.3} />}
    </g>
  );
};

