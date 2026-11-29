/**
 * CardCase — the battered CARDBOARD SUITCASE of the Florentine-diamond story, drawn in code so its LID OPENS / CLOSES
 * (the art cardboard-suitcase.png is closed only). Seen front-on from slightly above: brown cardboard body with a lit
 * top edge, two darker straps, metal corner caps, two latches, a leather handle; open = the lid stands up behind (pale
 * lining) and the dark inside shows whatever `contents` you pass (drawn behind the front face, so things sit IN it).
 * Origin: built for ar-lost-treasures (2026-11-29). Screen coordinates; (x, y) = the bottom centre of the case.
 *
 * Props: x, y · s (1 = 560 px wide, ≈ 330 px tall closed) · open (0 closed … 1 open; animate it with an ease — the lid
 *   swings through edge-on in the middle) · contents? (node, local coords: the opening's centre = (0, −300), sits behind
 *   the front face) · glow? (a colour: light pours out of the opening, 0..1 with `glowK`) · latch? (0..1 latches snapped
 *   shut — a small press) · id.
 * SILENT: the caller cues the sounds (thump on a drop, click on the latch, swish on the lid).
 */
import React from 'react';
import {clamp01, ease, lerp} from '../../../kit/anim';
import {uid} from '../../../kit/stage';
import {OUT, mixH} from './util';

const W = 560, BH = 260, TOP = -BH; // body front: y TOP..0
const C1 = '#C98B4E', C2 = '#9C6131', STRAP = '#7A4520', CAP = '#B9B6CC';

export const CardCase: React.FC<{
  x: number; y: number; s?: number; open?: number; contents?: React.ReactNode; glow?: string; glowK?: number; latch?: number; id: string;
}> = ({x, y, s = 1, open = 0, contents, glow = '#FFE066', glowK = 0, latch = 1, id}) => {
  const g = uid('ccase', id);
  const o = clamp01(open);
  // the lid: back hinge at y = TOP - 70 (the far top edge). open → its free edge stands up (y = TOP - 70 - 300);
  // closed → it lies over the opening and its front edge meets the body (y = TOP - 26: a lid band on the front).
  const hingeY = TOP - 70;
  const closedEdge = TOP - 10;
  const upEdge = hingeY - 290;
  // 0..0.5 of the closing motion: the inner side shrinks to edge-on; 0.5..1: the outer side unfolds down over the top
  const u = 1 - o; // closing progress
  const inner = u < 0.5;
  const k = inner ? ease.in(u / 0.5) : ease.out((u - 0.5) / 0.5);
  const edgeY = inner ? lerp(upEdge, hingeY, k) : lerp(hingeY, closedEdge, k);
  const lidL = -W / 2 + 6, lidR = W / 2 - 6;
  const sq = (a: number) => a; // keep shapes straight
  const lidPath = `M${lidL} ${hingeY} L${lidR} ${hingeY} L${lidR + sq(inner ? -8 : 0)} ${edgeY} L${lidL + sq(inner ? 8 : 0)} ${edgeY} Z`;
  const showOpening = o > 0.02;
  const lp = clamp01(latch);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <linearGradient id={`${g}-b`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#E2A868" />
          <stop offset="0.5" stopColor={C1} />
          <stop offset="1" stopColor={C2} />
        </linearGradient>
        <radialGradient id={`${g}-in`} cx="0.5" cy="0.6" r="0.7">
          <stop offset="0" stopColor="#3A2214" />
          <stop offset="1" stopColor="#140A06" />
        </radialGradient>
        <radialGradient id={`${g}-gl`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={glow} stopOpacity="0.95" />
          <stop offset="0.45" stopColor={glow} stopOpacity="0.35" />
          <stop offset="1" stopColor={glow} stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${g}-open`}>
          <rect x={-W / 2 - 400} y={-1400} width={W + 800} height={1400 + TOP + 4} />
        </clipPath>
      </defs>
      {/* soft floor shadow */}
      <ellipse cx={0} cy={6} rx={W * 0.56} ry={26} fill="#000000" opacity={0.35} />
      {/* light pouring out of the opening (behind the lid's free edge, above the case) */}
      {glowK > 0 && showOpening && (
        <ellipse cx={0} cy={TOP - 200} rx={W * 0.95 * (0.7 + 0.3 * glowK)} ry={420 * (0.6 + 0.4 * glowK)} fill={`url(#${g}-gl)`} opacity={glowK} />
      )}
      {/* the lid while it is open / passing edge-on: drawn BEHIND the opening */}
      {inner && (
        <g>
          <path d={lidPath} fill="#E9D6B0" stroke={OUT} strokeWidth={10} strokeLinejoin="round" />
          {/* lining stripes */}
          {[0.25, 0.5, 0.75].map((f) => (
            <path key={f} d={`M${lerp(lidL, lidR, f)} ${hingeY - 6} L${lerp(lidL, lidR, f)} ${edgeY + 8}`} stroke="#CBB088" strokeWidth={6} opacity={Math.abs(edgeY - hingeY) > 30 ? 0.8 : 0} />
          ))}
          <path d={`M${lidL + 14} ${edgeY + 6} H${lidR - 14}`} stroke="#B07A4A" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
        </g>
      )}
      {/* the opening (top face, seen from above): dark inside + the contents + a cardboard rim */}
      {showOpening ? (
        <g>
          <path d={`M${-W / 2} ${TOP} L${-W / 2 + 18} ${hingeY} H${W / 2 - 18} L${W / 2} ${TOP} Z`} fill={`url(#${g}-in)`} stroke={OUT} strokeWidth={10} strokeLinejoin="round" />
          {glowK > 0 && <path d={`M${-W / 2 + 20} ${TOP - 6} L${-W / 2 + 34} ${hingeY + 8} H${W / 2 - 34} L${W / 2 - 20} ${TOP - 6} Z`} fill={glow} opacity={0.75 * glowK} />}
          {contents && <g clipPath={`url(#${g}-open)`}>{contents}</g>}
        </g>
      ) : (
        <path d={`M${-W / 2} ${TOP} L${-W / 2 + 18} ${hingeY} H${W / 2 - 18} L${W / 2} ${TOP} Z`} fill={mixH(C1, '#FFFFFF', 0.12)} stroke={OUT} strokeWidth={10} strokeLinejoin="round" />
      )}
      {/* the lid closing over the top (outer side) */}
      {!inner && (
        <g>
          <path d={`M${-W / 2} ${TOP} L${-W / 2 + 18} ${hingeY} H${W / 2 - 18} L${W / 2} ${TOP} Z`} fill={mixH(C1, '#FFFFFF', 0.18)} stroke={OUT} strokeWidth={10} strokeLinejoin="round" opacity={k} />
          <path d={`M${-W / 2 + 60} ${hingeY + 14} H${W / 2 - 60}`} stroke="#F1C590" strokeWidth={7} strokeLinecap="round" opacity={0.8 * k} />
        </g>
      )}
      {/* the body front */}
      <rect x={-W / 2} y={TOP} width={W} height={BH} rx={22} fill={`url(#${g}-b)`} stroke={OUT} strokeWidth={11} />
      {/* a worn top band (the lid's front edge when closed) */}
      <path d={`M${-W / 2 + 6} ${TOP + 54} H${W / 2 - 6}`} stroke={STRAP} strokeWidth={6} opacity={0.75} />
      <path d={`M${-W / 2 + 26} ${TOP + 14} H${W / 2 - 26}`} stroke="#F1C590" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
      {/* scuffs */}
      <path d={`M${-150} ${-70} q30 -12 60 4 M${120} ${-150} q24 8 44 -6 M${-40} ${-30} q18 -6 30 2`} fill="none" stroke="#7A4520" strokeWidth={4} opacity={0.35} strokeLinecap="round" />
      {/* straps */}
      {[-140, 140].map((sx) => (
        <g key={sx}>
          <rect x={sx - 22} y={TOP - 2} width={44} height={BH + 2} fill={STRAP} stroke={OUT} strokeWidth={6} />
          {[TOP + 30, -40].map((ry) => <circle key={ry} cx={sx} cy={ry} r={6} fill="#D9CBA8" stroke={OUT} strokeWidth={3} />)}
        </g>
      ))}
      {/* corner caps */}
      {[[-1, TOP], [1, TOP], [-1, 0], [1, 0]].map(([sx, cy], i) => (
        <path key={i} d={`M${sx * (W / 2 + 4)} ${cy + (cy === 0 ? -58 : 58)} V${cy === 0 ? -14 : TOP + 14} Q${sx * (W / 2 + 4)} ${cy + (cy === 0 ? 4 : -4)} ${sx * (W / 2 - 14)} ${cy + (cy === 0 ? 4 : -4)} H${sx * (W / 2 - 58)}`}
          fill="none" stroke={CAP} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {/* latches (they press down when locked) */}
      {[-60, 60].map((lx) => (
        <g key={lx} transform={`translate(${lx} ${TOP + 8 + 6 * lp})`}>
          <rect x={-24} y={-16} width={48} height={36} rx={6} fill={CAP} stroke={OUT} strokeWidth={6} />
          <rect x={-10} y={-4} width={20} height={10} rx={3} fill="#6E6A88" />
        </g>
      ))}
      {/* the handle (on the front top, folded down when the lid is open) */}
      {!showOpening && (
        <path d={`M-70 ${TOP - 4} Q-70 ${TOP - 64} 0 ${TOP - 64} Q70 ${TOP - 64} 70 ${TOP - 4}`} fill="none" stroke={OUT} strokeWidth={30} strokeLinecap="round" />
      )}
      {!showOpening && (
        <path d={`M-70 ${TOP - 4} Q-70 ${TOP - 64} 0 ${TOP - 64} Q70 ${TOP - 64} 70 ${TOP - 4}`} fill="none" stroke="#6A3A1C" strokeWidth={17} strokeLinecap="round" />
      )}
    </g>
  );
};
