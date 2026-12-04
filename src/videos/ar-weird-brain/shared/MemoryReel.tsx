/**
 * MemoryReel — your memories as a TV series (C02 doorway episodes · C09 déjà vu replay · C10 the 2 AM documentary).
 * TV mode: glossy rounded EPISODE screens (gold rim, a title pill on top, a film strip running under them); `children` =
 * the scene playing inside (a full 1920×1080 scene, scaled + clipped into the screen). Each episode switches on at its
 * `at` (CRT line opens, click) and the reel SLIDES so the newest episode is centred (Arabic order: new episodes arrive on
 * the LEFT, the past slides away to the right; dir 1 flips it).
 * - creditsAt: END CREDITS roll over the current episode (it dims, white lines scroll up) + a pill «النهاية».
 * - archiveAt: the episode shrinks and flies into a drawer of the filing cabinet (art `filing-cabinet` or code), the
 *   drawer slams (thump); `archiveItem` (an art name, e.g. 'phone-charger') rides along and stays glowing inside.
 * - replayAt: the same episode plays twice side by side, the copy in blue double exposure, a ⟳ loop between (swish).
 * - glitchAt: a 0.4 s glitch on the current screen (colour slices, jitter, glitch buzz).
 * Projector mode (mode 'projector'): a dark home cinema — a beam from behind the viewer onto a big screen, seat backs in
 *   the foreground, a red pill (`badge`, default «وثائقي») on the screen; the latest episode plays on it.
 * Props: t · id · x (960) · y (480: screen centre) · w (1080: screen width; projector 1400) · episodes {title, at,
 *   children?}[] · creditsAt? · credits? (lines, default «بطولة: أنت» «إخراج: مخك») · archiveAt? · archiveItem? ·
 *   replayAt? · glitchAt? · mode ('tv' | 'projector') · badge? · dir (−1) · at? (the reel pops in) · out? (flies down).
 * Sounds: click (TV on) · whoosh (credits) · thump (drawer slam) · swish (loop) · glitch. Origin: ar-weird-brain (2026-12-04).
 */
import React from 'react';
import {clamp01, ease, flyOut, lerp, rand} from '../../../kit/anim';
import {lb, uid} from '../../../kit/stage';
import {NPill, Sparkle, nightFont} from '../../../kit/night';
import {cueSfx} from '../../../kit/sfx';
import {ArtIcon} from './icons';
import {OUT, artFile, popAt} from './util';

export type Episode = {title: string; at: number; children?: React.ReactNode};
export type MemoryReelProps = {
  t: number; id: string; x?: number; y?: number; w?: number; episodes: Episode[];
  creditsAt?: number; credits?: string[]; archiveAt?: number; archiveItem?: string; replayAt?: number; glitchAt?: number;
  mode?: 'tv' | 'projector'; badge?: string; dir?: number; at?: number; out?: number;
};

const GOLD = '#FCC018';

/** one screen (centre 0,0) with its content: rim, clip, CRT switch-on, gloss */
const Screen: React.FC<{t: number; g: string; k: string; w: number; ep: Episode; dim?: number; tint?: string; glitch?: number}> = ({t, g, k, w, ep, dim = 0, tint, glitch = 0}) => {
  const hh = w * 0.5625, sc = w / 1920;
  const on = clamp01((t - ep.at) / 0.2);
  const cid = `${g}${k}`;
  const fr = Math.floor(t * 30);
  const jx = glitch ? (rand(fr * 7 + 1) - 0.5) * 30 * glitch : 0;
  return (
    <g transform={`translate(${jx} 0)`}>
      <rect x={-w / 2 - 22} y={-hh / 2 - 22} width={w + 44} height={hh + 44} rx={40} fill={GOLD} opacity={0.3} filter={`url(#${g}bl)`} />
      <rect x={-w / 2 - 12} y={-hh / 2 - 12} width={w + 24} height={hh + 24} rx={34} fill={GOLD} stroke={OUT} strokeWidth={8} />
      <clipPath id={cid}><rect x={-w / 2} y={-hh / 2} width={w} height={hh} rx={24} /></clipPath>
      <g clipPath={`url(#${cid})`}>
        <rect x={-w / 2} y={-hh / 2} width={w} height={hh} fill="#07041A" />
        {on > 0 && (
          <g transform={`scale(1 ${Math.max(0.02, ease.out(on))})`} opacity={on}>
            <g transform={`translate(${-w / 2} ${-hh / 2}) scale(${sc})`}>{ep.children}</g>
          </g>
        )}
        {on > 0 && on < 1 && <rect x={-w / 2} y={-6} width={w} height={12} fill="#FFFFFF" opacity={1 - on} />}
        {tint && <rect x={-w / 2} y={-hh / 2} width={w} height={hh} fill={tint} opacity={0.28} />}
        {dim > 0 && <rect x={-w / 2} y={-hh / 2} width={w} height={hh} fill="#05030F" opacity={dim} />}
        {glitch > 0 && Array.from({length: 7}, (_, i) => {
          const yy = -hh / 2 + rand(fr * 13 + i) * hh, hb = 8 + rand(fr * 17 + i) * 40;
          return <rect key={i} x={-w / 2 + (rand(fr + i * 3) - 0.5) * 80} y={yy} width={w} height={hb} fill={i % 2 ? '#3FE7FF' : '#FF2EC4'} opacity={0.35 * glitch} />;
        })}
        <path d={`M${-w / 2} ${-hh / 2} L${-w / 2 + w * 0.42} ${-hh / 2} L${-w / 2 + w * 0.18} ${hh / 2} L${-w / 2} ${hh / 2} Z`} fill="#FFFFFF" opacity={0.05} />
      </g>
      <rect x={-w / 2} y={-hh / 2} width={w} height={hh} rx={24} fill="none" stroke="#FFF1B8" strokeWidth={4} opacity={0.8} />
    </g>
  );
};

export const MemoryReel: React.FC<MemoryReelProps> = (P) => {
  const {t, id, x = 960, y = 480, episodes, creditsAt, credits = ['بطولة: أنت', 'إخراج: مخك'], archiveAt, archiveItem, replayAt, glitchAt, mode = 'tv', badge = 'وثائقي', dir = -1, at, out} = P;
  if (at !== undefined && t < at) return null;
  const g = uid('wbreel', id);
  if (at !== undefined) cueSfx('pop', `wbreel-in-${id}`, t < at + 0.2, x, {at, hit: 0.125});
  const q = popAt(t, at);
  const fo = flyOut(t, out, 0, 1);
  if (fo.o <= 0 || !episodes.length) return null;
  const eps = [...episodes].sort((a, b) => a.at - b.at);
  let cur = 0;
  eps.forEach((e, i) => { if (t >= e.at) cur = i; });
  eps.forEach((e, i) => cueSfx('click', `wbreel-${id}-on-${i}`, t >= e.at && t < e.at + 0.2, x, {at: e.at, hit: 0.02}));
  const glitch = glitchAt !== undefined && t >= glitchAt && t < glitchAt + 0.4 ? 1 - (t - glitchAt) / 0.4 : 0;
  if (glitchAt !== undefined) cueSfx('glitch', `wbreel-${id}-gl`, t >= glitchAt && t < glitchAt + 0.2, x, {at: glitchAt, hit: 0.03});
  const defs = (
    <defs>
      <filter id={`${g}bl`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={18} /></filter>
      <linearGradient id={`${g}beam`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#FFF6D8" stopOpacity={0.5} /><stop offset="1" stopColor="#FFF6D8" stopOpacity={0.08} /></linearGradient>
    </defs>
  );

  // ── PROJECTOR (the 2 AM documentary)
  if (mode === 'projector') {
    const w = P.w ?? 1400, hh = w * 0.5625;
    const ep = eps[cur];
    return (
      <g opacity={q.o * fo.o} transform={`translate(${fo.dx} ${fo.dy})`}>
        {defs}
        <rect x={-300} y={-200} width={2520} height={1480} fill="#06040F" />
        <rect x={-300} y={y + hh / 2 + 40} width={2520} height={900} fill="#0C0820" />
        <path d={`M${x - 120} 1200 L${x - w / 2} ${y + hh / 2} L${x + w / 2} ${y + hh / 2} L${x + 120} 1200 Z`} fill={`url(#${g}beam)`} opacity={0.35} />
        <path d={`M${x - 90} 1200 L${x - w / 2} ${y - hh / 2} L${x + w / 2} ${y - hh / 2} L${x + 90} 1200 Z`} fill={`url(#${g}beam)`} opacity={0.5} />
        {Array.from({length: 18}, (_, i) => {
          const u = (rand(i * 3) + t * 0.03 * (0.5 + rand(i))) % 1, side = rand(i * 7) - 0.5;
          const yy = lerp(1150, y, u), half = lerp(100, w / 2, u);
          return <circle key={i} cx={x + side * half * 1.6} cy={yy + Math.sin(t + i) * 8} r={2 + rand(i * 5) * 3} fill="#FFF6D8" opacity={0.35 * Math.sin(Math.PI * u)} />;
        })}
        <g transform={`translate(${x} ${y}) scale(${q.s})`}>
          <Screen t={t} g={g} k="pj" w={w} ep={ep} glitch={glitch} />
        </g>
        <NPill text={badge} x={x - w / 2 + 120} y={y - hh / 2 - 6} size={52} kind="red" id={`${id}-badge`} p={(t - (at ?? eps[0].at)) / 0.3} />
        {[0, 1].map((row) => (
          <g key={row}>
            {Array.from({length: 9}, (_, i) => {
              const sx = 120 + i * 220 + row * 110, sy = 1000 + row * 70;
              return <path key={i} d={`M${sx - 90} ${sy + 120} V${sy - 30} Q${sx - 90} ${sy - 80} ${sx - 40} ${sy - 80} H${sx + 40} Q${sx + 90} ${sy - 80} ${sx + 90} ${sy - 30} V${sy + 120} Z`} fill={row ? '#120C26' : '#1A1236'} stroke={OUT} strokeWidth={6} />;
            })}
          </g>
        ))}
      </g>
    );
  }

  // ── TV reel
  const w = P.w ?? 1080, hh = w * 0.5625, step = w + 150;
  let off = 0;
  eps.forEach((e, i) => { if (i > 0) off += ease.inOut(clamp01((t - (e.at - 0.15)) / 0.7)); });
  const screens: React.ReactNode[] = [];
  const arch = archiveAt !== undefined ? t - archiveAt : -1;
  const archIdx = archiveAt !== undefined ? eps.reduce((k, e, i) => (archiveAt >= e.at ? i : k), 0) : -1;
  const credIdx = creditsAt !== undefined ? eps.reduce((k, e, i) => (creditsAt >= e.at ? i : k), 0) : -1;
  const repIdx = replayAt !== undefined ? eps.reduce((k, e, i) => (replayAt >= e.at ? i : k), 0) : -1;
  const cabX = x + 640, cabY = y + 190, cabH = 470;
  eps.forEach((ep, i) => {
    if (t < ep.at - 0.75) return;
    let ex = x + dir * (i - off) * step, ey = y, es = 1, eo = clamp01((t - ep.at + 0.75) / 0.3);
    if (Math.abs(ex - x) > step * 1.6) return;
    if (i === archIdx && arch >= 0) {
      const k1 = ease.inOut(clamp01(arch / 0.4)), k2 = ease.in(clamp01((arch - 0.45) / 0.5));
      es = lerp(1, 0.45, k1) * lerp(1, 0.12, k2);
      ex = lerp(lerp(ex, x - 120, k1), cabX, k2);
      ey = lerp(lerp(ey, y - 60, k1), cabY - cabH * 0.28, k2);
      if (arch > 0.97) return;
    }
    const isCur = i === cur;
    const credits0 = i === credIdx && creditsAt !== undefined && t >= creditsAt ? t - creditsAt : -1;
    const rep = i === repIdx && replayAt !== undefined && t >= replayAt ? ease.inOut(clamp01((t - replayAt) / 0.6)) : 0;
    const copy = (dx: number, sc: number, tint: string | undefined, key: string) => (
      <g key={key} transform={`translate(${ex + dx} ${ey}) scale(${es * sc * (isCur ? q.s : 1)})`} opacity={eo * (isCur ? 1 : 0.55)} {...lb('object', `${id}-ep${i}${key}`)}>
        <Screen t={t} g={g} k={`${i}${key}`} w={w} ep={ep} dim={credits0 >= 0 ? 0.68 * clamp01(credits0 / 0.4) : 0} tint={tint} glitch={isCur ? glitch : 0} />
        {credits0 >= 0 && (
          <g clipPath={`url(#${g}${i}${key})`}>
            {credits.map((line, li) => {
              const yy = hh / 2 + 70 - (credits0 * 260) + li * 110;
              return <text key={li} x={0} y={yy} fontSize={58} fontWeight={800} fontFamily={nightFont()} textAnchor="middle" dominantBaseline="central" fill="#FFFFFF" opacity={0.95}>{line}</text>;
            })}
          </g>
        )}
        <NPill text={ep.title} x={0} y={-hh / 2 - 12} size={52} kind={isCur ? 'gold' : 'white'} id={`${id}-t${i}${key}`} p={(t - ep.at + 0.1) / 0.3} />
        {credits0 >= 1.5 && <NPill text="النهاية" x={0} y={0} size={72} kind="white" id={`${id}-end${i}`} p={(credits0 - 1.5) / 0.3} />}
      </g>
    );
    if (rep > 0) {
      const ra = replayAt as number;
      cueSfx('swish', `wbreel-${id}-loop`, Math.abs(t - ra - 0.1) <= 0.1, x, {at: replayAt, hit: 0.1});
      const shift = (w * 0.31 + 30) * rep, scl = lerp(1, 0.58, rep);
      screens.push(copy(shift, scl, undefined, 'a'));
      screens.push(copy(-shift, scl, '#3D7BFF', 'b'));
      const lr = 70 * rep, rot = (t - (replayAt as number)) * 140;
      screens.push(
        <g key="loop" transform={`translate(${ex} ${ey}) rotate(${rot})`} opacity={rep}>
          <circle r={lr + 24} fill="#3D7BFF" opacity={0.3} filter={`url(#${g}bl)`} />
          {[0, 180].map((a) => (
            <g key={a} transform={`rotate(${a})`}>
              <path d={`M${lr} 0 A${lr} ${lr} 0 0 1 ${-lr * 0.7} ${lr * 0.7}`} fill="none" stroke={OUT} strokeWidth={22} strokeLinecap="round" />
              <path d={`M${lr} 0 A${lr} ${lr} 0 0 1 ${-lr * 0.7} ${lr * 0.7}`} fill="none" stroke="#FFFFFF" strokeWidth={11} strokeLinecap="round" />
              <path d={`M${-lr * 0.7 - 22} ${lr * 0.7 - 4} L${-lr * 0.7 + 6} ${lr * 0.7 + 22} L${-lr * 0.7 + 10} ${lr * 0.7 - 16} Z`} fill="#FFFFFF" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            </g>
          ))}
        </g>,
      );
    } else screens.push(copy(0, 1, undefined, 'a'));
    if (credits0 >= 0) cueSfx('whoosh', `wbreel-${id}-cred-${i}`, credits0 < 0.25, x, {at: creditsAt, hit: 0.15});
  });

  // film strip under the screens
  const sy = y + hh / 2 + 70;
  const holeOff = ((-dir * off * step) % 64 + 64) % 64;
  const strip = (
    <g opacity={0.95}>
      <rect x={-300} y={sy - 30} width={2520} height={60} fill="#120C26" stroke={OUT} strokeWidth={6} />
      {Array.from({length: 44}, (_, i) => <rect key={i} x={-300 + i * 64 + holeOff} y={sy - 12} width={32} height={24} rx={5} fill="#3A2A6A" />)}
      <line x1={-300} y1={sy - 30} x2={2220} y2={sy - 30} stroke={GOLD} strokeWidth={3} opacity={0.5} />
    </g>
  );

  // the filing cabinet (archive)
  let cabinet: React.ReactNode = null;
  if (archiveAt !== undefined && arch > -0.45 && arch < 2.7) {
    const rise = ease.out(clamp01((arch + 0.45) / 0.45)) * (1 - ease.in(clamp01((arch - 2.2) / 0.45)));
    const open = clamp01((arch - 0.25) / 0.2) * (1 - clamp01((arch - 0.98) / 0.1));
    const slam = arch >= 1.05 ? Math.exp(-(arch - 1.05) * 9) * Math.sin((arch - 1.05) * 40) : 0;
    cueSfx('thump', `wbreel-${id}-slam`, arch >= 1.05 && arch < 1.25, cabX, {at: archiveAt + 1.05, hit: 0.02});
    const cw = cabH * 0.62, top = cabY - cabH / 2;
    const file = artFile('filing-cabinet');
    const locked = arch >= 1.05;
    cabinet = (
      <g transform={`translate(0 ${(1 - rise) * 600}) translate(${cabX} ${cabY}) scale(${1 + slam * 0.03}) translate(${-cabX} ${-cabY})`}>
        <ellipse cx={cabX} cy={cabY + cabH / 2 + 6} rx={cw * 0.6} ry={18} fill="#000" opacity={0.35} />
        {file ? (
          <image href={file} x={cabX - cabH / 2} y={top} width={cabH} height={cabH} preserveAspectRatio="xMidYMid meet" />
        ) : (
          <g>
            <rect x={cabX - cw / 2} y={top} width={cw} height={cabH} rx={16} fill="#5E6A8A" stroke={OUT} strokeWidth={9} />
            {[0, 1, 2].map((k) => {
              const dy = top + 22 + k * (cabH - 44) / 3, dh = (cabH - 44) / 3 - 14;
              const pull = k === 0 ? open * 70 : 0;
              return (
                <g key={k} transform={`translate(${-pull * 0.4} ${-pull * 0.15}) `}>
                  {k === 0 && pull > 2 && <rect x={cabX - cw / 2 + 20} y={dy - pull * 0.3} width={cw - 40} height={pull * 0.4 + 8} fill="#1A1630" stroke={OUT} strokeWidth={5} />}
                  <rect x={cabX - cw / 2 + 18} y={dy} width={cw - 36} height={dh} rx={10} fill="#7C89AC" stroke={OUT} strokeWidth={7} />
                  <rect x={cabX - 40} y={dy + dh / 2 - 9} width={80} height={18} rx={9} fill="#DCE3F2" stroke={OUT} strokeWidth={4} />
                </g>
              );
            })}
            <path d={`M${cabX - cw / 2 + 16} ${top + 12} H${cabX + cw / 2 - 60}`} stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.35} />
          </g>
        )}
        {locked && archiveItem && (
          <g transform={`translate(${cabX + cw * 0.28} ${top + 60})`}>
            <circle r={44} fill="#2BD17E" opacity={0.35 + 0.15 * Math.sin(t * 3)} filter={`url(#${g}bl)`} />
            <circle r={36} fill="#120C26" stroke={GOLD} strokeWidth={5} />
            <ArtIcon name={archiveItem} s={56} />
          </g>
        )}
        {locked && arch < 1.8 && [0, 1, 2, 3, 4].map((k) => {
          const a = -Math.PI * (0.1 + 0.2 * k), dd = 40 + 160 * clamp01(arch - 1.05);
          return <Sparkle key={k} x={cabX + Math.cos(a) * dd} y={top + 40 + Math.sin(a) * dd * 0.6} r={14} o={1 - clamp01((arch - 1.05) / 0.75)} color="#FFF4C8" />;
        })}
      </g>
    );
  }
  // the archived item rides on the shrinking episode
  let rider: React.ReactNode = null;
  if (archiveItem && archiveAt !== undefined && arch >= 0 && arch < 0.97) {
    const k1 = ease.inOut(clamp01(arch / 0.4)), k2 = ease.in(clamp01((arch - 0.45) / 0.5));
    const rx = lerp(lerp(x + w * 0.4, x + 60, k1), cabX, k2), ry = lerp(lerp(y + hh * 0.3, y + 40, k1), cabY - cabH * 0.28, k2);
    rider = (
      <g transform={`translate(${rx} ${ry}) scale(${lerp(1, 0.3, k2)})`} opacity={clamp01(arch / 0.2)}>
        <circle r={70} fill="#2BD17E" opacity={0.3} filter={`url(#${g}bl)`} />
        <ArtIcon name={archiveItem} s={140} />
      </g>
    );
  }

  return (
    <g opacity={q.o * fo.o} transform={`translate(${fo.dx} ${fo.dy})`}>
      {defs}
      {strip}
      {screens}
      {rider}
      {cabinet}
    </g>
  );
};
