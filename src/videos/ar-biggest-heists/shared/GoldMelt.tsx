/**
 * GoldMelt — how numbered gold disappears (ar-biggest-heists C02): N gold bars WITH a serial strip (abstract «#» marks,
 * NEVER digits) drop into a glowing crucible on a brick furnace → the crucible glows and melts them (sparks) → it tilts and
 * POURS a molten stream into a mould tray → the moulds cool to gold → plain bars rise out, or `output: 'rings'` = wedding
 * rings + necklaces pop out over the tray. Also exports the draws `goldBarArt(serial, serialGlow)` (ar 2.2), `ringArt()`
 * (ar 1.1) and `necklaceArt()` (ar 1) for HeroObject / CaseFile art slots.
 * Origin: built for ar-biggest-heists (2026-11-28). Night look: thick dark outline, gold gradients, a highlight edge,
 * molten glow orange → gold, few cheap sparks. Screen coordinates; (x, y) = the floor line under the rig's centre.
 *
 * Props: t · x, y · s (1) · id · at? (rig pops in) · n (3 bars, ≤ 5) · dropAt? (bars arc into the crucible, 0.28 s apart) ·
 *   meltAt? · pourAt? · pourDur (1.6) · coolAt? (default pourAt + pourDur) · outAt? · output 'bars' | 'rings' ('bars') ·
 *   serialGlowAt? (the strips glow cyan — «أرقام») · fire (true: furnace mouth flickers).
 * Sounds: pop (rig) · thump (each bar drops in) · fire (melt, 1.4 s) · water (the pour hiss) · ding (each ring/bar out).
 */
import React from 'react';
import {clamp01, ease, rand} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {Sparkle} from '../../../kit/night';
import {move} from '../../../kit/night-scenes';
import {cueSfx} from '../../../kit/sfx';
import {OUT, mixH, popAt, progOff} from './util';

let gid = 0;
const nid = (p: string) => `${p}-${gid++}`;

/** the serial strip pattern: 1 = embossed dash, 0 = dot */
const SERIAL = [1, 0, 1, 1, 0, 1, 0, 1, 1];

/** a gold ingot seen from the front and a little above (centred, h tall, ≈ 2.2 h wide); serial = abstract «#» strip */
export const goldBarArt = (serial = true, serialGlow = 0) => (h: number) => {
  const g = nid('gbar');
  const W = h * 2.2;
  const front = `M${-0.42 * W} ${-0.02 * h} H${0.42 * W} L${0.5 * W} ${0.5 * h} H${-0.5 * W} Z`;
  const top = `M${-0.36 * W} ${-0.5 * h} H${0.36 * W} L${0.42 * W} ${-0.02 * h} H${-0.42 * W} Z`;
  const sw = Math.max(3, h * 0.045);
  return (
    <g>
      <defs>
        <linearGradient id={`${g}-f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFD860" /><stop offset="0.5" stopColor="#E9A90C" /><stop offset="1" stopColor="#A86F05" /></linearGradient>
        <linearGradient id={`${g}-t`} x1="0" y1="0" x2="1" y2="0.4"><stop offset="0" stopColor="#FFF4C2" /><stop offset="0.5" stopColor="#FFDB6E" /><stop offset="1" stopColor="#F0B526" /></linearGradient>
      </defs>
      <path d={front} fill={`url(#${g}-f)`} stroke={OUT} strokeWidth={sw} strokeLinejoin="round" />
      <path d={top} fill={`url(#${g}-t)`} stroke={OUT} strokeWidth={sw} strokeLinejoin="round" />
      <path d={`M${-0.33 * W} ${-0.42 * h} H${0.2 * W}`} stroke="#FFFFFF" strokeWidth={sw * 0.9} strokeLinecap="round" opacity={0.75} />
      <path d={`M${-0.4 * W} ${0.1 * h} L${-0.46 * W} ${0.42 * h}`} stroke="#FFF1B8" strokeWidth={sw * 0.8} strokeLinecap="round" opacity={0.6} />
      {serial && (
        <g transform={`translate(0 ${-0.26 * h})`}>
          {serialGlow > 0 && <rect x={-0.27 * W} y={-0.13 * h} width={0.54 * W} height={0.26 * h} rx={0.06 * h} fill="#7FE6FF" opacity={0.45 * serialGlow} />}
          {/* an engraved panel stamped into the metal: a row of embossed dashes + dots (never glyphs) */}
          <rect x={-0.24 * W} y={-0.1 * h} width={0.48 * W} height={0.2 * h} rx={0.05 * h} fill={mixH('#D39A12', '#7FD8F0', serialGlow * 0.6)} stroke={mixH('#8A5A06', '#2A7A9A', serialGlow)} strokeWidth={sw * 0.5} />
          <rect x={-0.235 * W} y={-0.095 * h} width={0.47 * W} height={0.05 * h} rx={0.02 * h} fill="#8A5A06" opacity={0.35} />
          {SERIAL.map((k, i) => {
            const cx = -0.2 * W + (i * 0.4 * W) / (SERIAL.length - 1), m = 0.05 * h;
            const ink = mixH('#7A4A04', '#0E4E6A', serialGlow), hi = mixH('#FFF1B8', '#E8FCFF', serialGlow);
            const shape = (dy: number, fill: string) => (k ? <rect x={cx - m * 0.9} y={-m * 0.38 + dy} width={m * 1.8} height={m * 0.76} rx={m * 0.38} fill={fill} /> : <circle cx={cx} cy={dy} r={m * 0.46} fill={fill} />);
            return <g key={i}>{shape(m * 0.22, hi)}{shape(0, ink)}</g>;
          })}
        </g>
      )}
    </g>
  );
};

/** a plain gold wedding ring at a slight angle (centred, h tall, ar ≈ 1.1) */
export const ringArt = () => (h: number) => {
  const g = nid('gring');
  const rx = h * 0.5, ry = h * 0.4, bw = h * 0.16;
  return (
    <g>
      <defs><linearGradient id={`${g}-r`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF1B8" /><stop offset="0.45" stopColor="#FFC928" /><stop offset="1" stopColor="#A86F05" /></linearGradient></defs>
      <ellipse cx={0} cy={h * 0.04} rx={rx} ry={ry} fill="none" stroke={OUT} strokeWidth={bw + h * 0.07} />
      <ellipse cx={0} cy={h * 0.04} rx={rx} ry={ry} fill="none" stroke="#A86F05" strokeWidth={bw} />
      <ellipse cx={0} cy={-h * 0.02} rx={rx} ry={ry} fill="none" stroke={OUT} strokeWidth={bw + h * 0.05} />
      <ellipse cx={0} cy={-h * 0.02} rx={rx} ry={ry} fill="none" stroke={`url(#${g}-r)`} strokeWidth={bw} />
      <path d={`M${-rx * 0.8} ${-ry * 0.62} Q${-rx * 0.2} ${-ry * 1.08} ${rx * 0.4} ${-ry * 0.95}`} fill="none" stroke="#FFFFFF" strokeWidth={h * 0.045} strokeLinecap="round" opacity={0.85} />
    </g>
  );
};

/** a gold necklace: a chain hanging in a U with a teardrop pendant (centred, h tall, ar ≈ 1) */
export const necklaceArt = () => (h: number) => {
  const n = 15;
  const pts = Array.from({length: n}, (_, i) => {
    const a = Math.PI * (i / (n - 1));
    return [-Math.cos(a) * h * 0.42, -h * 0.42 + Math.sin(a) * h * 0.62] as [number, number];
  });
  return (
    <g>
      {pts.map(([px, py], i) => <circle key={i} cx={px} cy={py} r={h * 0.045} fill="#FFD45A" stroke={OUT} strokeWidth={h * 0.02} />)}
      <path d={`M0 ${h * 0.2} Q${h * 0.14} ${h * 0.36} 0 ${h * 0.5} Q${-h * 0.14} ${h * 0.36} 0 ${h * 0.2} Z`} fill="#FFC928" stroke={OUT} strokeWidth={h * 0.03} strokeLinejoin="round" />
      <circle cx={0} cy={h * 0.38} r={h * 0.05} fill="#E23A4E" stroke={OUT} strokeWidth={h * 0.015} />
      <circle cx={-h * 0.03} cy={h * 0.3} r={h * 0.02} fill="#FFFFFF" opacity={0.8} />
    </g>
  );
};

export type GoldMeltProps = {
  t: number; x: number; y: number; s?: number; id: string; at?: number; n?: number;
  dropAt?: number; meltAt?: number; pourAt?: number; pourDur?: number; coolAt?: number; outAt?: number;
  output?: 'bars' | 'rings'; serialGlowAt?: number; fire?: boolean;
};

// geometry (local, floor y = 0)
const CX = -150, RIM = -400, BOT = -190, TOPW = 330, BOTW = 230; // crucible
const PIV: [number, number] = [CX + TOPW / 2, RIM]; // pour lip (right rim)
const TRAY = {x0: 120, x1: 640, y0: -78, y1: 0};

export const GoldMelt: React.FC<GoldMeltProps> = ({
  t, x, y, s = 1, id, at, n: n0 = 3, dropAt, meltAt, pourAt, pourDur = 1.6, coolAt, outAt, output = 'bars', serialGlowAt, fire = true,
}) => {
  if (at !== undefined && t < at) return null;
  const n = Math.max(1, Math.min(5, n0));
  const g = uid('gmelt', id);
  const q = popAt(t, at);
  if (at !== undefined) cueSfx('pop', `gm-${id}-${at}`, t >= at && t < at + 0.3, x, {at, hit: 0.125});
  if (dropAt !== undefined) for (let i = 0; i < n; i++) { const a = dropAt + i * 0.28; cueSfx('thump', `gm-${id}-d${i}-${a}`, t >= a + 0.62 && t < a + 0.9, x + CX * s, {at: a + 0.62, hit: 0.05, gain: 0.8}); }
  if (meltAt !== undefined) cueSfx('fire', `gm-${id}-melt-${meltAt}`, t >= meltAt && t < meltAt + 0.3, x + CX * s, {at: meltAt, hit: 0.3, gain: 0.7, sustain: true});
  if (pourAt !== undefined) cueSfx('water', `gm-${id}-pour-${pourAt}`, t >= pourAt + 0.5 && t < pourAt + 0.8, x + 300 * s, {at: pourAt + 0.5, hit: 0.2, gain: 0.6});

  const meltP = progOff(t, meltAt, 1.2);
  const tiltP = pourAt === undefined ? 0 : ease.inOut(clamp01((t - pourAt) / 0.7)) * (1 - ease.inOut(clamp01((t - pourAt - pourDur - 0.2) / 0.6)));
  const tilt = 48 * tiltP;
  const streamOn = pourAt === undefined ? 0 : clamp01((t - pourAt - 0.45) / 0.25) * (1 - clamp01((t - pourAt - pourDur) / 0.25));
  const fillP = pourAt === undefined ? 0 : ease.inOut(clamp01((t - pourAt - 0.6) / (pourDur - 0.3)));
  const cAt = coolAt ?? (pourAt !== undefined ? pourAt + pourDur : undefined);
  const coolP = progOff(t, cAt, 0.8);
  const heat = clamp01(meltP * (1 - coolP * 0.0)) * (pourAt === undefined ? 1 : 1 - 0.6 * clamp01((t - pourAt - pourDur) / 0.8));
  const molten = mixH('#FF7A1A', '#FFD45A', 0.35);
  const sg = serialGlowAt === undefined ? 0 : ease.out(clamp01((t - serialGlowAt) / 0.4));

  // bars: rest on a table on the left, arc up and drop into the crucible
  const BW = 150, BH = BW / 2.2;
  const bars = Array.from({length: n}, (_, i) => {
    const sx = -760 + i * 0 + (i - (n - 1) / 2) * 34, sy = -250 - i * (BH * 0.78); // a stack
    const a = dropAt === undefined ? undefined : dropAt + i * 0.28;
    if (a !== undefined && t > a + 0.9) return null;
    let bx = sx, by = sy, rot = 0, o = 1;
    if (a !== undefined && t >= a) {
      if (t < a + 0.45) [bx, by] = move(t, a, [sx, sy], [CX, RIM - 150], 0.45);
      else { bx = CX; by = RIM - 150 + 220 * ease.in(clamp01((t - a - 0.45) / 0.3)); }
      rot = 18 * ease.inOut(clamp01((t - a) / 0.6));
      o = 1 - clamp01((t - a - 0.68) / 0.15);
    }
    return <g key={i} transform={`translate(${bx} ${by}) rotate(${rot})`} opacity={o}>{goldBarArt(true, sg)(BH)}</g>;
  });

  // crucible paths (local to its own group, which tilts around PIV)
  const body = `M${CX - TOPW / 2} ${RIM} Q${CX - TOPW / 2 + 6} ${BOT + 30} ${CX - BOTW / 2} ${BOT} H${CX + BOTW / 2} Q${CX + TOPW / 2 - 6} ${BOT + 30} ${CX + TOPW / 2} ${RIM} Z`;
  const hot = mixH('#3A3550', '#E2502A', heat * 0.75);
  // stream: from the lip down to the tray centre
  const tx = (TRAY.x0 + TRAY.x1) / 2, ty = TRAY.y0 + 10;
  const stream = `M${PIV[0] + 6} ${PIV[1] + 4} Q${PIV[0] + 170} ${PIV[1] - 10} ${tx} ${ty}`;
  const cav = n;
  const cw = (TRAY.x1 - TRAY.x0 - 40) / cav;
  const outs = outAt === undefined ? [] : Array.from({length: output === 'rings' ? 5 : cav}, (_, i) => i);
  outs.forEach((i) => { const a = outAt! + i * 0.14; cueSfx('ding', `gm-${id}-o${i}-${a}`, t >= a && t < a + 0.3, x + (TRAY.x0 + 40 + i * cw) * s, {at: a, hit: 0.125, gain: 0.7}); });

  return (
    <g transform={`translate(${x} ${y}) scale(${s * q.s})`} opacity={q.o} {...lb('object', id)}>
      <defs>
        <radialGradient id={`${g}-h`}><stop offset="0" stopColor="#FFB13A" stopOpacity={0.7} /><stop offset="0.5" stopColor="#FF6A1A" stopOpacity={0.25} /><stop offset="1" stopColor="#FF6A1A" stopOpacity={0} /></radialGradient>
        <linearGradient id={`${g}-c`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={mixH(hot, '#FFFFFF', 0.12)} /><stop offset="0.6" stopColor={hot} /><stop offset="1" stopColor={mixH(hot, '#000000', 0.4)} /></linearGradient>
        <linearGradient id={`${g}-br`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6A3A3A" /><stop offset="1" stopColor="#3A1E26" /></linearGradient>
        <linearGradient id={`${g}-m`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF1B8" /><stop offset="0.4" stopColor="#FFB020" /><stop offset="1" stopColor="#E2502A" /></linearGradient>
        <linearGradient id={`${g}-tr`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A5A72" /><stop offset="1" stopColor="#2E2E42" /></linearGradient>
      </defs>
      {/* heat glow */}
      <ellipse cx={CX} cy={RIM + 60} rx={420} ry={340} fill={`url(#${g}-h)`} opacity={0.25 + 0.75 * heat} />
      {/* the bar table */}
      <rect x={-900} y={-250 + BH * 0.5} width={300} height={26} rx={8} fill="#4A3A5E" stroke={OUT} strokeWidth={6} />
      <rect x={-880} y={-250 + BH * 0.5 + 26} width={22} height={250 - BH * 0.5 - 26} fill="#3A2E4C" stroke={OUT} strokeWidth={5} />
      <rect x={-642} y={-250 + BH * 0.5 + 26} width={22} height={250 - BH * 0.5 - 26} fill="#3A2E4C" stroke={OUT} strokeWidth={5} />
      {/* furnace */}
      <path d={`M${CX - 220} 0 V${BOT + 10} Q${CX - 220} ${BOT - 10} ${CX - 200} ${BOT - 10} H${CX + 200} Q${CX + 220} ${BOT - 10} ${CX + 220} ${BOT + 10} V0 Z`} fill={`url(#${g}-br)`} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      {[0, 1, 2].map((r) => <line key={r} x1={CX - 214} x2={CX + 214} y1={BOT + 50 + r * 46} y2={BOT + 50 + r * 46} stroke={OUT} strokeWidth={4} opacity={0.5} />)}
      {[0, 1, 2, 3].map((r) => Array.from({length: 4}, (_, c) => <line key={`${r}-${c}`} x1={CX - 160 + c * 110 + (r % 2) * 55} x2={CX - 160 + c * 110 + (r % 2) * 55} y1={BOT + 4 + r * 46} y2={BOT + 50 + r * 46} stroke={OUT} strokeWidth={4} opacity={0.4} />))}
      {/* furnace mouth (fire) */}
      <path d={`M${CX - 90} -20 V${BOT + 80} Q${CX} ${BOT + 30} ${CX + 90} ${BOT + 80} V-20 Z`} fill="#140A10" stroke={OUT} strokeWidth={6} />
      {fire && [0, 1, 2, 3, 4].map((i) => {
        const fh = 50 + 30 * (0.5 + 0.5 * Math.sin(t * (7 + i) + i * 1.7)) + 40 * heat;
        const fx = CX - 60 + i * 30;
        return <path key={i} d={`M${fx - 18} -24 Q${fx - 14} ${-24 - fh * 0.6} ${fx} ${-24 - fh} Q${fx + 14} ${-24 - fh * 0.6} ${fx + 18} -24 Z`} fill={i % 2 ? '#FFB020' : '#FF6A1A'} opacity={0.9} />;
      })}
      {/* crucible back (interior) */}
      <g transform={`rotate(${tilt} ${PIV[0]} ${PIV[1]})`}>
        <ellipse cx={CX} cy={RIM} rx={TOPW / 2} ry={38} fill="#120A18" stroke={OUT} strokeWidth={7} />
        {meltP > 0 && <ellipse cx={CX} cy={RIM + 8} rx={(TOPW / 2 - 18) * (0.6 + 0.4 * meltP)} ry={26 * (0.6 + 0.4 * meltP)} fill={`url(#${g}-m)`} opacity={meltP * (1 - fillP * 0.7)} />}
      </g>
      {bars}
      {/* crucible front */}
      <g transform={`rotate(${tilt} ${PIV[0]} ${PIV[1]})`}>
        <path d={body} fill={`url(#${g}-c)`} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
        <path d={`M${CX - TOPW / 2 + 30} ${RIM + 30} Q${CX - TOPW / 2 + 36} ${BOT + 40} ${CX - BOTW / 2 + 22} ${BOT + 16}`} fill="none" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" opacity={0.35} />
        <path d={`M${CX - TOPW / 2} ${RIM} A${TOPW / 2} 38 0 0 0 ${CX + TOPW / 2} ${RIM}`} fill="none" stroke={mixH('#8A8AA6', '#FFB13A', heat)} strokeWidth={12} />
        <path d={`M${CX - TOPW / 2} ${RIM} A${TOPW / 2} 38 0 0 0 ${CX + TOPW / 2} ${RIM}`} fill="none" stroke={OUT} strokeWidth={4} />
        <path d={`M${PIV[0] - 4} ${RIM - 6} L${PIV[0] + 26} ${RIM - 2} L${PIV[0] + 2} ${RIM + 16} Z`} fill={hot} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      </g>
      {/* the stream */}
      {streamOn > 0 && (
        <g opacity={streamOn}>
          <path d={stream} fill="none" stroke="#FF9A1A" strokeWidth={46} strokeLinecap="round" opacity={0.3} />
          <path d={stream} fill="none" stroke={OUT} strokeWidth={30} strokeLinecap="round" />
          <path d={stream} fill="none" stroke={`url(#${g}-m)`} strokeWidth={22} strokeLinecap="round" strokeDasharray="60 0" />
          <path d={stream} fill="none" stroke="#FFF4C2" strokeWidth={7} strokeLinecap="round" strokeDasharray="40 50" strokeDashoffset={-t * 420} opacity={0.85} />
        </g>
      )}
      {/* mould tray */}
      <rect x={TRAY.x0 - 30} y={TRAY.y1 - 6} width={TRAY.x1 - TRAY.x0 + 60} height={12} rx={6} fill="#000" opacity={0.35} />
      <rect x={TRAY.x0} y={TRAY.y0} width={TRAY.x1 - TRAY.x0} height={TRAY.y1 - TRAY.y0} rx={12} fill={`url(#${g}-tr)`} stroke={OUT} strokeWidth={7} />
      {Array.from({length: cav}, (_, i) => {
        const x0 = TRAY.x0 + 20 + i * cw + 8, w0 = cw - 16;
        const lvl = fillP * 40;
        const c = mixH('#FF7A1A', '#FFC928', coolP);
        return (
          <g key={i}>
            <path d={`M${x0} ${TRAY.y0 + 14} H${x0 + w0} L${x0 + w0 - 12} ${TRAY.y0 + 58} H${x0 + 12} Z`} fill="#12101C" stroke={OUT} strokeWidth={4} />
            {lvl > 0 && <path d={`M${x0 + 12 * (1 - lvl / 44)} ${TRAY.y0 + 58 - lvl} H${x0 + w0 - 12 * (1 - lvl / 44)} L${x0 + w0 - 12} ${TRAY.y0 + 58} H${x0 + 12} Z`} fill={c} />}
            {lvl > 0 && <rect x={x0 + 10} y={TRAY.y0 + 58 - lvl + 3} width={w0 * 0.5} height={6} rx={3} fill="#FFFFFF" opacity={0.45} />}
          </g>
        );
      })}
      {/* sparks */}
      {meltP > 0 && Array.from({length: 12}, (_, i) => {
        const per = 1.1 + rand(i * 3) * 0.6;
        const ph = ((t + rand(i * 7) * per) % per) / per;
        const sx = CX + (rand(i * 11) - 0.5) * 220 + (rand(i * 13) - 0.5) * 120 * ph;
        const sy = RIM - 10 - ph * (160 + rand(i * 5) * 140);
        return <circle key={i} cx={sx} cy={sy} r={5 + 3 * (1 - ph)} fill={i % 3 ? '#FFC24A' : '#FFF1B8'} opacity={heat * (1 - ph)} />;
      })}
      {/* output */}
      {outAt !== undefined && outs.map((i) => {
        const a = outAt + i * 0.14;
        if (t < a) return null;
        const pq = popAt(t, a);
        if (output === 'bars') {
          const bx = TRAY.x0 + 20 + i * cw + cw / 2;
          const [, by] = move(t, a, [bx, TRAY.y0 + 30], [bx, TRAY.y0 - 70 - (i % 2) * 20], 0.5, ease.out);
          return <g key={i} transform={`translate(${bx} ${by}) scale(${pq.s})`} opacity={pq.o}>{goldBarArt(false)(Math.min(70, (cw - 10) / 2.2))}</g>;
        }
        const ox = TRAY.x0 + 30 + (i * (TRAY.x1 - TRAY.x0 - 60)) / 4;
        const [, oy] = move(t, a, [ox, TRAY.y0], [ox, TRAY.y0 - 150 - (i % 2 ? 80 : 0)], 0.5, ease.out);
        const art = i % 2 ? necklaceArt()(120) : ringArt()(96);
        return (
          <g key={i} transform={`translate(${ox} ${oy}) scale(${pq.s})`} opacity={pq.o}>
            <circle r={78} fill="#FFC928" opacity={0.18} />
            {art}
            <Sparkle x={44} y={-40} r={12 + 6 * Math.max(0, Math.sin(t * 3 + i))} o={0.9} color="#FFF4C2" />
          </g>
        );
      })}
    </g>
  );
};
