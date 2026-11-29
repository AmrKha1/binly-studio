/**
 * StoryCast — new StoryPerson types for ar-lost-treasures (night look, faceless, ONE identifying detail), drawn as thin
 * wrappers around kit StoryPerson (same geometry, same breathing so the overlay never slides).
 * - ApronPerson: any StoryPerson + a LEATHER APRON (bib, neck strap, waist ties, pocket) — the scrap-gold man (worker +
 *   cap), a craftsman (Fabergé: man + beret). Dials: apron colour, all StoryPerson props.
 * - TsarPerson: a 19th-century emperor = crown + big beard + dark military coat with a diagonal SASH + medals.
 *   Dials: sash colour, coat colour, beard colour, all StoryPerson props.
 * Origin: built for ar-lost-treasures C02 (2026-11-29) — candidates for kit StoryPerson (outfit 'apron', role 'tsar').
 * Props: as StoryPerson (x, y = feet, s, t, id, pose, flip, rim, hat, prop …) + apron? / sash? / coat?.
 * Best poses with the apron: idle · point · talk · shock · cheer · think · walk (the apron sits over the torso; 'hold'
 * hides the hands behind it).
 */
import React from 'react';
import {phaseOf} from '../../../kit/anim';
import {StoryPerson} from '../../../kit/night-worlds';
import {OUT} from './util';

type SPProps = React.ComponentProps<typeof StoryPerson>;

/** the same breathing / walking bob StoryPerson uses (so overlays stay glued) */
export const castBob = (t: number, id: string, pose?: string) => {
  const seed = phaseOf(id);
  const ph = t * 5.2 + seed;
  const bob = pose === 'walk' ? -(1 - Math.cos(2 * ph)) * 2.5 : 0;
  return Math.sin(t * 2 + seed) * 3 + bob;
};

export const ApronPerson: React.FC<SPProps & {apron?: string}> = ({apron = '#8A5530', ...p}) => {
  const t = p.t ?? 0;
  const b = castBob(t, p.id, p.pose);
  const s = p.s ?? 1;
  const Y = (v: number) => v + b;
  const dark = '#5E3518';
  return (
    <g>
      <StoryPerson {...p} />
      <g transform={`translate(${p.x} ${p.y}) scale(${(p.flip ? -1 : 1) * s} ${s})`}>
        {/* neck strap */}
        <path d={`M-30 ${Y(-206)} Q-40 ${Y(-250)} 0 ${Y(-252)} Q40 ${Y(-250)} 30 ${Y(-206)}`} fill="none" stroke={OUT} strokeWidth={14} strokeLinecap="round" />
        <path d={`M-30 ${Y(-206)} Q-40 ${Y(-250)} 0 ${Y(-252)} Q40 ${Y(-250)} 30 ${Y(-206)}`} fill="none" stroke={dark} strokeWidth={7} strokeLinecap="round" />
        {/* the apron: bib + skirt down to the knees */}
        <path d={`M-36 ${Y(-210)} H36 L40 ${Y(-140)} Q58 ${Y(-136)} 58 ${Y(-118)} L52 -40 Q0 -26 -52 -40 L-58 ${Y(-118)} Q-58 ${Y(-136)} -40 ${Y(-140)} Z`}
          fill={apron} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
        {/* waist tie */}
        <path d={`M-56 ${Y(-126)} Q0 ${Y(-116)} 56 ${Y(-126)}`} fill="none" stroke={dark} strokeWidth={6} />
        {/* pocket + rivets */}
        <rect x={-26} y={Y(-102)} width={52} height={36} rx={6} fill={dark} stroke={OUT} strokeWidth={4} />
        <circle cx={-28} cy={Y(-196)} r={5} fill="#E8B54A" stroke={OUT} strokeWidth={2} />
        <circle cx={28} cy={Y(-196)} r={5} fill="#E8B54A" stroke={OUT} strokeWidth={2} />
        {/* highlight stripe + a scorch mark (heat work) */}
        <rect x={-30} y={Y(-200)} width={12} height={70} rx={6} fill="#FFFFFF" opacity={0.18} />
        <ellipse cx={22} cy={Y(-60)} rx={14} ry={8} fill="#3A1E0C" opacity={0.5} />
      </g>
    </g>
  );
};

export const TsarPerson: React.FC<SPProps & {sash?: string; coat?: string}> = ({sash = '#3B7BD8', coat = '#22364E', ...p}) => {
  const t = p.t ?? 0;
  const b = castBob(t, p.id, p.pose);
  const s = p.s ?? 1;
  const Y = (v: number) => v + b;
  return (
    <g>
      <StoryPerson hat="crown" outfit="uniform" body={coat} beard="#6A4426" medals {...p} />
      <g transform={`translate(${p.x} ${p.y}) scale(${(p.flip ? -1 : 1) * s} ${s})`}>
        {/* the sash: shoulder → opposite hip */}
        <path d={`M30 ${Y(-252)} L62 ${Y(-238)} L-58 ${Y(-92)} L-80 ${Y(-112)} Z`} fill={sash} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
        <path d={`M40 ${Y(-244)} L-62 ${Y(-112)}`} stroke="#FFFFFF" strokeWidth={5} opacity={0.3} strokeLinecap="round" />
        {/* the star of the order at the hip knot */}
        <g transform={`translate(-66 ${Y(-102)})`}>
          <path d="M0 -20 L6 -6 L20 0 L6 6 L0 20 L-6 6 L-20 0 L-6 -6 Z" fill="#FCC018" stroke={OUT} strokeWidth={3} />
        </g>
      </g>
    </g>
  );
};

/**
 * PalaceStaff — a palace servant / museum keeper (built for ar-lost-treasures C04, the Amber Room 1941): a dark LIVERY
 * coat (suit cut) with GOLD EPAULETTES + gold buttons, and his work tool. Faceless, gold rim by default.
 * Props: as StoryPerson + tool ('brush' = a glue brush in the front hand · 'roll' = a cream wallpaper roll held across
 *   both hands (pose 'hold' by default) · 'none') · livery ('#2F5A4C') · trim ('#E8B54A').
 * Best poses: idle · hold (roll) · up (brush on the wall) · point · cheer (arms spread — hiding something) · walk · shock.
 * Candidate for kit StoryPerson (role 'servant': outfit 'livery').
 */
export const PalaceStaff: React.FC<SPProps & {tool?: 'brush' | 'roll' | 'none'; livery?: string; trim?: string}> = ({tool = 'none', livery = '#2F5A4C', trim = '#E8B54A', ...p}) => {
  const t = p.t ?? 0;
  const pose = p.pose ?? (tool === 'roll' ? 'hold' : 'idle');
  const b = castBob(t, p.id, pose);
  const s = p.s ?? 1;
  const Y = (v: number) => v + b;
  return (
    <g>
      <StoryPerson role="man" outfit="suit" body={livery} tieColor={trim} hair="short" hairColor="#D9D4CC" prop={tool === 'brush' ? 'brush' : 'none'} {...p} pose={pose} />
      <g transform={`translate(${p.x} ${p.y}) scale(${(p.flip ? -1 : 1) * s} ${s})`}>
        {/* gold epaulettes on both shoulders + a gold hem band */}
        {[-1, 1].map((k) => (
          <g key={k}>
            <rect x={k * 62 - 24} y={Y(-258)} width={48} height={20} rx={10} fill={trim} stroke={OUT} strokeWidth={5} />
            {[-14, -2, 10].map((dx) => <line key={dx} x1={k * 62 + dx} y1={Y(-238)} x2={k * 62 + dx} y2={Y(-226)} stroke={trim} strokeWidth={4} strokeLinecap="round" />)}
          </g>
        ))}
        {[-200, -168, -136, -104].map((yy) => <circle key={yy} cx={22} cy={Y(yy)} r={6} fill={trim} stroke={OUT} strokeWidth={2.5} />)}
        <path d={`M-74 ${Y(-96)} Q0 ${Y(-76)} 74 ${Y(-96)}`} fill="none" stroke={trim} strokeWidth={7} strokeLinecap="round" />
        {/* the wallpaper roll across both hands */}
        {tool === 'roll' && pose === 'hold' && (
          <g transform={`translate(0 ${Y(-150)})`}>
            <rect x={-104} y={-30} width={208} height={60} rx={14} fill="#EFE6D2" stroke={OUT} strokeWidth={7} />
            <path d="M-80 -12 q10 10 0 22 M-30 -12 q10 10 0 22 M20 -12 q10 10 0 22 M70 -12 q10 10 0 22" fill="none" stroke="#CFC0A0" strokeWidth={4} strokeLinecap="round" />
            <rect x={-96} y={-22} width={190} height={10} rx={5} fill="#FFFFFF" opacity={0.5} />
            <ellipse cx={104} cy={0} rx={14} ry={30} fill="#D9CCB0" stroke={OUT} strokeWidth={6} />
            <ellipse cx={104} cy={0} rx={5} ry={11} fill="#8C7A5A" />
            <circle cx={-112} cy={4} r={20} fill="#16121F" stroke={p.rim ?? '#FCC018'} strokeWidth={5} />
            <circle cx={116} cy={4} r={20} fill="#16121F" stroke={p.rim ?? '#FCC018'} strokeWidth={5} />
          </g>
        )}
      </g>
    </g>
  );
};

/**
 * MughalEmperor — a 17th-century Mughal emperor (built for ar-lost-treasures C06: Shah Jahan). Faceless, GOLD rim.
 * Identifying detail: a cream JEWELLED TURBAN with a gold brooch + ruby (sarpech) and a white feather plume, a LONG dark
 * beard down the chest, a pearl string, a gold waist sash (patka) over a long robe (jama).
 * Props: as StoryPerson (x, y = feet, s, t, id, pose, flip, prop …) + robe ('#9C2A44') · turban ('#F4E7C6') · beard
 *   ('#2E2638'). Best poses: idle · point (presents) · up (an idea) · walk · think · talk. Candidate kit role 'mughal'.
 */
export const MughalEmperor: React.FC<SPProps & {robe?: string; turban?: string}> = ({robe = '#9C2A44', turban = '#F4E7C6', beard = '#2E2638', ...p}) => {
  const t = p.t ?? 0;
  const b = castBob(t, p.id, p.pose);
  const s = p.s ?? 1;
  const r = 78, head = -330 + b;
  const H = (k: number) => head - r * k;
  return (
    <g>
      <StoryPerson role="sultan" hat="turban" hatColor={turban} outfit="robe" body={robe} beard={beard} {...p} />
      <g transform={`translate(${p.x} ${p.y}) scale(${(p.flip ? -1 : 1) * s} ${s})`}>
        {/* long beard down the chest */}
        <path d={`M${-r * 0.92} ${head + r * 0.15} Q${-r * 0.95} ${head + r * 1.6} ${-r * 0.1} ${head + r * 2.35} L0 ${head + r * 2.5} L${r * 0.1} ${head + r * 2.35} Q${r * 0.95} ${head + r * 1.6} ${r * 0.92} ${head + r * 0.15} Q0 ${head + r * 0.7} ${-r * 0.92} ${head + r * 0.15} Z`}
          fill={beard} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
        <path d={`M${-r * 0.5} ${head + r * 0.9} Q${-r * 0.45} ${head + r * 1.7} ${-r * 0.1} ${head + r * 2.1}`} fill="none" stroke="#FFFFFF" strokeWidth={5} opacity={0.18} strokeLinecap="round" />
        {/* pearl string across the chest (only where the beard leaves it visible) */}
        {Array.from({length: 11}, (_, i) => {
          const u = i / 10, x = -66 + 132 * u, y = -250 + b + 40 * Math.sin(Math.PI * u);
          return Math.abs(x) < r * 0.8 ? null : <circle key={i} cx={x} cy={y} r={7} fill="#FFF8EC" stroke={OUT} strokeWidth={2.5} />;
        })}
        {/* gold patka (waist sash) + its hanging end */}
        <path d={`M-74 ${-132 + b} Q0 ${-116 + b} 74 ${-132 + b} L74 ${-110 + b} Q0 ${-94 + b} -74 ${-110 + b} Z`} fill="#E8B54A" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        <path d={`M10 ${-104 + b} L4 ${-40 + b} L30 ${-40 + b} L34 ${-104 + b} Z`} fill="#E8B54A" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        {/* turban: pearl band + the sarpech (gold brooch + ruby) + a white feather plume */}
        {Array.from({length: 7}, (_, i) => <circle key={i} cx={-r * 0.75 + i * r * 0.25} cy={H(0.78) - Math.sin((i / 6) * Math.PI) * r * 0.12} r={5} fill="#FFF8EC" stroke={OUT} strokeWidth={2} />)}
        <path d={`M${r * 0.08} ${H(1.25)} Q${-r * 0.25} ${H(2.0)} ${r * 0.35} ${H(2.55)} Q${r * 0.55} ${H(1.9)} ${r * 0.3} ${H(1.25)} Z`} fill="#FFFFFF" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        <path d={`M${r * 0.2} ${H(1.3)} Q${r * 0.05} ${H(1.9)} ${r * 0.33} ${H(2.4)}`} fill="none" stroke="#C9C2D8" strokeWidth={3} />
        <ellipse cx={r * 0.18} cy={H(1.08)} rx={r * 0.24} ry={r * 0.3} fill="#FCC018" stroke={OUT} strokeWidth={5} />
        <ellipse cx={r * 0.18} cy={H(1.08)} rx={r * 0.12} ry={r * 0.15} fill="#D2363A" stroke={OUT} strokeWidth={3} />
        <circle cx={r * 0.13} cy={H(1.14)} r={r * 0.04} fill="#FFFFFF" />
      </g>
    </g>
  );
};

/** KolahShape — the tall black kolah (Nader Shah's hat) drawn alone: base centre at (0, 0), r = head radius (78 = StoryPerson) */
export const KolahShape: React.FC<{r?: number; color?: string; wrap?: string}> = ({r = 78, color = '#221A2C', wrap = '#C8963A'}) => (
  <g>
    <path d={`M${-r * 0.96} 0 L${-r * 0.74} ${-r * 1.9} Q${-r * 0.7} ${-r * 2.2} 0 ${-r * 2.24} Q${r * 0.7} ${-r * 2.2} ${r * 0.74} ${-r * 1.9} L${r * 0.96} 0 Z`}
      fill={color} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <path d={`M${-r * 0.5} ${-r * 0.7} L${-r * 0.42} ${-r * 1.85}`} stroke="#FFFFFF" strokeWidth={9} opacity={0.16} strokeLinecap="round" />
    {/* the wrapped shawl band */}
    <path d={`M${-r * 1.06} ${r * 0.08} Q0 ${r * 0.26} ${r * 1.06} ${r * 0.08} L${r * 0.96} ${-r * 0.56} Q0 ${-r * 0.4} ${-r * 0.96} ${-r * 0.56} Z`} fill={wrap} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    {[-0.6, -0.2, 0.2, 0.6].map((k) => <path key={k} d={`M${r * k - 10} ${r * 0.12} L${r * k + 12} ${-r * 0.46}`} stroke={OUT} strokeWidth={3} opacity={0.4} />)}
    {/* a red jewel + a short dark plume */}
    <circle cx={0} cy={-r * 0.24} r={r * 0.14} fill="#D2363A" stroke={OUT} strokeWidth={4} />
    <path d={`M${r * 0.1} ${-r * 2.18} Q${r * 0.5} ${-r * 2.7} ${r * 0.2} ${-r * 2.95} Q${r * 0.05} ${-r * 2.55} ${-r * 0.08} ${-r * 2.18} Z`} fill="#3A2E48" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
  </g>
);

/**
 * PersianShah — an 18th-century Persian (Afsharid) king or soldier (built for ar-lost-treasures C06: Nader Shah + his
 * soldiers). Faceless, RED rim. Identifying detail: the TALL BLACK KOLAH with a wrapped gold shawl band + a black beard;
 * a curved sabre in its scabbard at the hip.
 * Props: as StoryPerson + kolah (true; false = bare head, e.g. after the hat fell — draw KolahShape yourself) · sabre
 *   ('belt' | 'none') · robe ('#7E1F2A'). Soldiers: robe '#5A3A3A', smaller s. Candidate kit role 'shah'.
 */
export const PersianShah: React.FC<SPProps & {kolah?: boolean; sabre?: 'belt' | 'none'; robe?: string}> = ({kolah = true, sabre = 'belt', robe = '#7E1F2A', ...p}) => {
  const t = p.t ?? 0;
  const b = castBob(t, p.id, p.pose);
  const s = p.s ?? 1;
  const r = 78, head = -330 + b;
  const tr = `translate(${p.x} ${p.y}) scale(${(p.flip ? -1 : 1) * s} ${s})`;
  return (
    <g>
      {sabre === 'belt' && (
        <g transform={tr}>
          <path d={`M-58 ${-128 + b} Q-120 ${-60 + b} -168 ${-6 + b}`} fill="none" stroke={OUT} strokeWidth={26} strokeLinecap="round" />
          <path d={`M-58 ${-128 + b} Q-120 ${-60 + b} -168 ${-6 + b}`} fill="none" stroke="#3A2A20" strokeWidth={14} strokeLinecap="round" />
          <path d={`M-150 ${-26 + b} L-168 ${-6 + b}`} stroke="#E8B54A" strokeWidth={14} strokeLinecap="round" />
        </g>
      )}
      <StoryPerson role="sultan" hat="none" outfit="robe" body={robe} beard="#1E1822" rim="#E23A4E" {...p} />
      <g transform={tr}>
        <path d={`M-74 ${-126 + b} Q0 ${-112 + b} 74 ${-126 + b}`} fill="none" stroke={OUT} strokeWidth={16} strokeLinecap="round" />
        <path d={`M-74 ${-126 + b} Q0 ${-112 + b} 74 ${-126 + b}`} fill="none" stroke="#2A1A14" strokeWidth={8} strokeLinecap="round" />
        <rect x={-12} y={-130 + b} width={24} height={18} rx={4} fill="#E8B54A" stroke={OUT} strokeWidth={3} />
        {sabre === 'belt' && <path d={`M-46 ${-142 + b} L-70 ${-112 + b}`} stroke="#E8B54A" strokeWidth={12} strokeLinecap="round" />}
        {kolah && <g transform={`translate(0 ${head - r * 0.62})`}><KolahShape r={r} /></g>}
      </g>
    </g>
  );
};

/** MorionShape — a 16th-century Spanish/Portuguese steel MORION helmet drawn alone: a round dome with a tall crest comb
 *  and a boat-shaped brim curving up at both ends. (0, 0) = the head centre, r = head radius (78 = StoryPerson). */
export const MorionShape: React.FC<{r?: number; steel?: string}> = ({r = 78, steel = '#B9C0D0'}) => {
  const dk = '#7E869A', hi = '#EEF1F8';
  return (
    <g>
      {/* crest comb */}
      <path d={`M${-r * 0.55} ${-r * 0.95} Q${-r * 0.45} ${-r * 1.78} 0 ${-r * 1.86} Q${r * 0.45} ${-r * 1.78} ${r * 0.55} ${-r * 0.95} Z`} fill={steel} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      <path d={`M${-r * 0.28} ${-r * 1.2} Q${-r * 0.2} ${-r * 1.62} ${r * 0.05} ${-r * 1.68}`} fill="none" stroke={hi} strokeWidth={6} strokeLinecap="round" />
      {/* dome */}
      <path d={`M${-r * 0.92} ${-r * 0.42} Q${-r * 0.95} ${-r * 1.28} 0 ${-r * 1.3} Q${r * 0.95} ${-r * 1.28} ${r * 0.92} ${-r * 0.42} Z`} fill={steel} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      <path d={`M${r * 0.2} ${-r * 0.5} Q${r * 0.85} ${-r * 0.6} ${r * 0.8} ${-r * 0.45}`} fill="none" stroke={dk} strokeWidth={8} strokeLinecap="round" opacity={0.7} />
      <path d={`M${-r * 0.6} ${-r * 0.7} Q${-r * 0.55} ${-r * 1.05} ${-r * 0.2} ${-r * 1.15}`} fill="none" stroke={hi} strokeWidth={7} strokeLinecap="round" />
      {/* boat brim: low in the middle, both ends sweeping up */}
      <path d={`M${-r * 1.42} ${-r * 0.95} Q${-r * 1.2} ${-r * 0.36} 0 ${-r * 0.3} Q${r * 1.2} ${-r * 0.36} ${r * 1.42} ${-r * 0.95} Q${r * 1.1} ${-r * 0.58} 0 ${-r * 0.52} Q${-r * 1.1} ${-r * 0.58} ${-r * 1.42} ${-r * 0.95} Z`}
        fill={steel} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      <path d={`M${-r * 1.05} ${-r * 0.6} Q0 ${-r * 0.4} ${r * 1.05} ${-r * 0.6}`} fill="none" stroke={hi} strokeWidth={4} strokeLinecap="round" opacity={0.8} />
      {[-0.55, 0, 0.55].map((k) => <circle key={k} cx={r * k} cy={-r * 0.5} r={r * 0.06} fill="#E8B54A" stroke={OUT} strokeWidth={3} />)}
    </g>
  );
};

/**
 * Albuquerque — a 16th-century Portuguese captain / conquistador (built for ar-lost-treasures C07: Afonso de Albuquerque).
 * Faceless, RED rim. Identifying details: a steel MORION helmet + a LONG WHITE BEARD (to the chest) + a dark cape.
 * Props: as StoryPerson (x, y = feet, s, t, id, pose, flip, prop 'sword' …) + silhouette? (true = a solid black shape with
 *   a thin warm outline — the "mystery captain") · cape ('#2A2238') · helmet (true) · beardColor ('#EEEAF2').
 * SILENT. Candidate kit role 'conquistador' (hat 'morion').
 */
export const Albuquerque: React.FC<SPProps & {silhouette?: boolean; cape?: string; helmet?: boolean; beardColor?: string}> = ({
  silhouette = false, cape = '#2A2238', helmet = true, beardColor = '#EEEAF2', ...p
}) => {
  const t = p.t ?? 0;
  const b = castBob(t, p.id, p.pose);
  const s = p.s ?? 1;
  const r = 78, head = -330 + b;
  const tr = `translate(${p.x} ${p.y}) scale(${(p.flip ? -1 : 1) * s} ${s})`;
  const fid = `albq-sil-${p.id}`;
  const body = (
    <g>
      {/* cape behind the body */}
      <g transform={tr}>
        <path d={`M-74 ${-222 + b} Q-118 ${-120 + b} -112 ${-18 + b} L-20 ${-30 + b} L-20 ${-214 + b} Z`} fill={cape} stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
        <path d={`M74 ${-222 + b} Q104 ${-140 + b} 96 ${-60 + b} L40 ${-70 + b} Z`} fill={cape} stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
      </g>
      <StoryPerson outfit="armor" body="#5A2230" hat="none" beard={beardColor} rim="#E23A4E" {...p} />
      <g transform={tr}>
        {/* the long pointed beard down the chest */}
        <path d={`M${-r * 0.62} ${head + r * 0.95} Q${-r * 0.5} ${head + r * 2.05} 0 ${head + r * 2.35} Q${r * 0.5} ${head + r * 2.05} ${r * 0.62} ${head + r * 0.95} Z`}
          fill={beardColor} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
        <path d={`M${-r * 0.15} ${head + r * 1.2} Q${-r * 0.1} ${head + r * 1.8} 0 ${head + r * 2.1}`} fill="none" stroke="#C9C4D6" strokeWidth={5} strokeLinecap="round" />
        {helmet && <g transform={`translate(0 ${head})`}><MorionShape r={r} /></g>}
      </g>
    </g>
  );
  if (!silhouette) return body;
  return (
    <g>
      <defs>
        <filter id={fid} x="-30%" y="-30%" width="160%" height="160%">
          <feColorMatrix type="matrix" values="0 0 0 0 0.03  0 0 0 0 0.02  0 0 0 0 0.07  0 0 0 1 0" result="blk" />
          <feMorphology in="SourceAlpha" operator="dilate" radius={4} result="fat" />
          <feFlood floodColor="#FF9A3D" floodOpacity={0.85} />
          <feComposite in2="fat" operator="in" result="rim" />
          <feMerge><feMergeNode in="rim" /><feMergeNode in="blk" /></feMerge>
        </filter>
      </defs>
      <g filter={`url(#${fid})`}>{body}</g>
    </g>
  );
};

/**
 * AbbasidCaliph — an Abbasid caliph of Baghdad (built for ar-lost-treasures C10: Harun al-Rashid, al-Ma'mun). Faceless,
 * gold rim. Identifying detail: the TALL BLACK Abbasid turban (a dark qalansuwa wrapped in a black turban, a gold band +
 * a small gold crescent pin) and a black robe with a gold-embroidered border down the front; a beard (long or short).
 * Props: as StoryPerson + robe ('#17131F') · trim ('#E8B54A') · beardLen ('long' | 'short'). Candidate kit role 'caliph'.
 */
export const AbbasidCaliph: React.FC<SPProps & {robe?: string; trim?: string; beardLen?: 'long' | 'short'}> = ({
  robe = '#17131F', trim = '#E8B54A', beardLen = 'long', beard = '#2A2230', ...p
}) => {
  const t = p.t ?? 0;
  const b = castBob(t, p.id, p.pose);
  const s = p.s ?? 1;
  const r = 78, head = -330 + b;
  const H = (k: number) => head - r * k;
  return (
    <g>
      <StoryPerson role="sultan" hat="none" outfit="robe" body={robe} beard={beard} {...p} />
      <g transform={`translate(${p.x} ${p.y}) scale(${(p.flip ? -1 : 1) * s} ${s})`}>
        {/* gold border down the robe's front + collar */}
        <path d={`M-26 ${-214 + b} L-14 ${-30} M26 ${-214 + b} L14 ${-30}`} stroke={OUT} strokeWidth={14} strokeLinecap="round" />
        <path d={`M-26 ${-214 + b} L-14 ${-30} M26 ${-214 + b} L14 ${-30}`} stroke={trim} strokeWidth={7} strokeLinecap="round" />
        <path d={`M-40 ${-216 + b} Q0 ${-188 + b} 40 ${-216 + b}`} fill="none" stroke={trim} strokeWidth={7} strokeLinecap="round" />
        {/* beard */}
        {beardLen === 'long' ? (
          <path d={`M${-r * 0.9} ${head + r * 0.2} Q${-r * 0.9} ${head + r * 1.5} ${-r * 0.1} ${head + r * 2.05} L0 ${head + r * 2.2} L${r * 0.1} ${head + r * 2.05} Q${r * 0.9} ${head + r * 1.5} ${r * 0.9} ${head + r * 0.2} Q0 ${head + r * 0.75} ${-r * 0.9} ${head + r * 0.2} Z`}
            fill={beard} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
        ) : (
          <path d={`M${-r * 0.86} ${head + r * 0.25} Q${-r * 0.8} ${head + r * 1.15} 0 ${head + r * 1.3} Q${r * 0.8} ${head + r * 1.15} ${r * 0.86} ${head + r * 0.25} Q0 ${head + r * 0.7} ${-r * 0.86} ${head + r * 0.25} Z`}
            fill={beard} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
        )}
        {/* the tall black qalansuwa inside the turban */}
        <path d={`M${-r * 0.62} ${H(1.0)} Q${-r * 0.6} ${H(2.35)} 0 ${H(2.45)} Q${r * 0.6} ${H(2.35)} ${r * 0.62} ${H(1.0)} Z`} fill="#0E0B14" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
        <path d={`M${-r * 0.3} ${H(1.3)} Q${-r * 0.3} ${H(2.0)} ${-r * 0.05} ${H(2.25)}`} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.14} strokeLinecap="round" />
        {/* the black wrapped turban around it */}
        <path d={`M${-r * 1.05} ${H(0.35)} Q${-r * 1.2} ${H(1.4)} 0 ${H(1.35)} Q${r * 1.2} ${H(1.4)} ${r * 1.05} ${H(0.35)} Q0 ${H(0.72)} ${-r * 1.05} ${H(0.35)} Z`} fill="#1E1A26" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
        <path d={`M${-r * 0.95} ${H(0.75)} Q0 ${H(1.2)} ${r * 0.95} ${H(0.75)}`} fill="none" stroke="#3A3446" strokeWidth={6} />
        <path d={`M${-r * 0.98} ${H(0.55)} Q0 ${H(0.95)} ${r * 0.98} ${H(0.55)}`} fill="none" stroke={trim} strokeWidth={6} />
        {/* a small gold crescent pin */}
        <path d={`M${r * 0.22} ${H(1.25)} a${r * 0.2} ${r * 0.2} 0 1 0 ${r * 0.2} ${r * 0.3} a${r * 0.15} ${r * 0.15} 0 1 1 ${-r * 0.2} ${-r * 0.3} Z`} fill={trim} stroke={OUT} strokeWidth={3} />
      </g>
    </g>
  );
};

/**
 * Scholar — a scholar / translator of the House of Wisdom (C10): oldMan + a WHITE turban + long white beard + a sand robe;
 * optional prop (e.g. 'book'). Faceless, gold rim. Props: as StoryPerson + robe ('#7A5A3A') · turban ('#F4F0E6').
 */
export const Scholar: React.FC<SPProps & {robe?: string; turban?: string}> = ({robe = '#7A5A3A', turban = '#F4F0E6', ...p}) => (
  <StoryPerson role="oldMan" hat="turban" hatColor={turban} outfit="robe" body={robe} beard="#EEEAF2" prop="none" {...p} />
);

/** FurHatShape — a Mongol fur-trimmed hat: a pointed felt crown over a thick fur brim; plume = the leader's tall plume.
 *  (0, 0) = the head centre, r = head radius (78 = StoryPerson). */
export const FurHatShape: React.FC<{r?: number; felt?: string; fur?: string; plume?: boolean}> = ({r = 78, felt = '#6B1E22', fur = '#5A4030', plume = false}) => (
  <g>
    {plume && <path d={`M${-r * 0.05} ${-r * 1.9} Q${-r * 0.7} ${-r * 3.0} ${-r * 0.2} ${-r * 3.6} Q${r * 0.1} ${-r * 2.8} ${r * 0.18} ${-r * 1.9} Z`} fill="#E23A4E" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />}
    <path d={`M${-r * 0.78} ${-r * 0.6} Q${-r * 0.5} ${-r * 1.7} 0 ${-r * (plume ? 2.1 : 1.85)} Q${r * 0.5} ${-r * 1.7} ${r * 0.78} ${-r * 0.6} Z`} fill={felt} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <path d={`M${-r * 1.08} ${-r * 0.3} Q${-r * 1.15} ${-r * 0.95} 0 ${-r * 0.92} Q${r * 1.15} ${-r * 0.95} ${r * 1.08} ${-r * 0.3} Q0 ${-r * 0.02} ${-r * 1.08} ${-r * 0.3} Z`} fill={fur} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    {[-0.7, -0.35, 0, 0.35, 0.7].map((k) => <path key={k} d={`M${r * k} ${-r * 0.35} l${r * 0.08} ${-r * 0.4}`} stroke="#3A2A1E" strokeWidth={4} strokeLinecap="round" />)}
    <circle cx={0} cy={-r * 1.2} r={r * 0.12} fill="#E8B54A" stroke={OUT} strokeWidth={3} />
  </g>
);

/**
 * HorseShape — a flat night-look horse in side view, facing LEFT, galloping (legs cycle from `gait` 0..1 phase; gait
 * undefined = standing). (0, 0) = the ground under its belly; about 400 px long, 330 px tall at s 1. color = coat.
 */
export const HorseShape: React.FC<{gait?: number; color?: string; mane?: string; rim?: string}> = ({gait, color = '#3A2A2E', mane = '#120C10', rim}) => {
  const ph = gait === undefined ? 0 : gait * Math.PI * 2;
  const run = gait === undefined ? 0 : 1;
  const far = '#22181C';
  // a leg = a thick tapered thigh + a slimmer cannon + a hoof; a = swing (deg, 0 = straight down, + = toward the tail),
  // k = knee/hock bend (deg). Flat filled shapes (no thin strokes) so it reads at phone size.
  const leg = (hx: number, hy: number, a: number, k: number, col: string, key: string) => {
    const L1 = 70, L2 = 74;
    const a1 = (a * Math.PI) / 180, a2 = a1 + (k * Math.PI) / 180;
    const kx = hx + Math.sin(a1) * L1, ky = hy + Math.cos(a1) * L1;
    const fx = kx + Math.sin(a2) * L2, fy = ky + Math.cos(a2) * L2;
    const seg = (x0: number, y0: number, x1: number, y1: number, w0: number, w1: number) => {
      const dx = x1 - x0, dy = y1 - y0, d = Math.max(1, Math.hypot(dx, dy)), nx = -dy / d, ny = dx / d;
      return `M${x0 + nx * w0} ${y0 + ny * w0} L${x1 + nx * w1} ${y1 + ny * w1} L${x1 - nx * w1} ${y1 - ny * w1} L${x0 - nx * w0} ${y0 - ny * w0} Z`;
    };
    return (
      <g key={key} stroke={OUT} strokeWidth={6} strokeLinejoin="round">
        <path d={seg(hx, hy, kx, ky, 22, 11)} fill={col} />
        <path d={seg(kx, ky, fx, fy, 10, 8)} fill={col} />
        <circle cx={kx} cy={ky} r={11} fill={col} />
        <path d={`M${fx - 12} ${fy - 4} L${fx + 12} ${fy - 4} L${fx + 14} ${fy + 12} L${fx - 14} ${fy + 12} Z`} fill="#0C080A" />
      </g>
    );
  };
  // the flying gallop: front legs reach forward (toward -x), hind legs reach back, swinging together
  const s1 = run * 14 * Math.sin(ph), s2 = run * 14 * Math.sin(ph + 0.6);
  const bob = run * Math.sin(ph * 2) * 5;
  return (
    <g transform={`translate(0 ${bob - 6})`}>
      {leg(-70, -158, run ? -32 + s1 : 0, run ? 40 : 0, far, 'ff')}
      {leg(80, -158, run ? 30 - s2 : 0, run ? -38 : 0, far, 'fh')}
      <path d={`M128 -196 Q196 ${-176 + run * 10 * Math.sin(ph)} 186 -108 Q156 -150 120 -170 Z`} fill={mane} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      <path d="M-120 -200 Q-150 -260 -168 -300 L-200 -312 Q-236 -300 -246 -270 L-228 -250 L-178 -248 Q-150 -205 -120 -150 Q-40 -124 70 -136 Q146 -138 146 -186 Q142 -232 80 -236 Q-40 -240 -120 -200 Z"
        fill={color} stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
      <path d="M-100 -206 Q-30 -228 70 -224" fill="none" stroke="#FFFFFF" strokeWidth={8} opacity={0.12} strokeLinecap="round" />
      {rim && <path d="M-120 -150 Q-40 -124 70 -136 Q146 -138 146 -186" fill="none" stroke={rim} strokeWidth={6} opacity={0.95} />}
      <path d="M-168 -302 Q-150 -256 -116 -214 L-102 -228 Q-128 -262 -148 -312 Z" fill={mane} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-186 -306 L-180 -334 L-168 -306 Z" fill={color} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={-214} cy={-292} r={5} fill="#0C080A" />
      <path d="M-228 -258 L-176 -292" stroke="#C2272D" strokeWidth={5} />
      <path d="M-40 -232 Q0 -242 40 -234 L36 -170 Q0 -160 -36 -172 Z" fill="#7A1A22" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      {leg(-92, -158, run ? -40 + s2 : 0, run ? 46 : 0, color, 'nf')}
      {leg(96, -158, run ? 38 - s1 : 0, run ? -44 : 0, color, 'nh')}
    </g>
  );
};

/**
 * MongolRider — a Mongol horseman (C10, Baghdad 1258): a dark galloping HorseShape (facing left) with a faceless rider
 * (dark coat, the FUR HAT) — RED rim. `leader` = taller hat with a red plume. Ground at (x, y), s = scale (s 1 ≈ 400 px
 * long). still (true = standing, reins in) · flip (faces right). No weapon raised, no gore. SILENT (the scene cues the gallop).
 */
export const MongolRider: React.FC<{t: number; x: number; y: number; s?: number; id: string; leader?: boolean; still?: boolean; flip?: boolean; rim?: string; coat?: string}> = ({
  t, x, y, s = 1, id, leader = false, still = false, flip = false, rim = '#E23A4E', coat = '#3A2228',
}) => {
  const gait = still ? undefined : (t * 2.6 + (id.length % 5) * 0.21) % 1;
  const bob = still ? 0 : Math.sin(((t * 2.6) % 1) * Math.PI * 4) * 6;
  const cid = `mrider-${id}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <defs>
        <clipPath id={cid}><rect x={-220} y={-700} width={440} height={580} /></clipPath>
      </defs>
      <HorseShape gait={gait} rim={rim} />
      {/* the rider: a StoryPerson cut at the hips (local y -120), sitting on the saddle */}
      <g transform={`translate(-6 ${-232 + bob}) scale(0.8) translate(0 120)`}>
        <g clipPath={`url(#${cid})`}>
          <StoryPerson x={0} y={0} s={1} t={t} id={`${id}-p`} role="soldier" hat="none" outfit="robe" body={coat} rim={rim} pose={leader && still ? 'point' : 'idle'} flip />
        </g>
        <path d="M-12 -130 Q-34 -70 -18 -20" fill="none" stroke={OUT} strokeWidth={30} strokeLinecap="round" />
        <path d="M-12 -130 Q-34 -70 -18 -20" fill="none" stroke={coat} strokeWidth={18} strokeLinecap="round" />
        <g transform={`translate(0 ${-330 + Math.sin(t * 2 + 1) * 3})`}><FurHatShape plume={leader} /></g>
      </g>
    </g>
  );
};
