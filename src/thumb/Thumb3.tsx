// THE AZTIKA THUMBNAIL (owner 2026-11-29, references/thumbnails/README.md): three tall panels that climb in value,
// one giant illustrated icon per panel, one giant white word on top of each, the LAST panel a mystery (pixelated word
// over a dark, gold-glowing icon). Panels = Flow pictures (9:16, no text) with `full: true`; code draws only the words.
//   bash: node tools/still.mjs --comp Thumb3 --props "$(cat videos/<slug>/thumbnail.json)" --at 0 --scale 1.5 --out .cache/thumb
//   → 1920×1080 PNG → ffmpeg -q:v 2 → videos/<slug>/youtube/thumbnail-A.jpg (< 2 MB)
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {setLang} from '../kit/lang';
import {nightFont, textWidth} from '../kit/night';

export const TW = 1280, TH = 720;

export type ThumbPanel = {
  img: string; // path under public/: a cut-out PNG, or (full: true) a whole Flow panel picture
  full?: boolean; // the image IS the panel (Flow art, cover-fit); no drawn background / glow
  fx?: number; fy?: number; zoom?: number; // full: focus point (0..1) and zoom of the cover-fit picture
  word: string; // one word / number; currency signs drawn gold
  size?: number; // max word size (auto-fit to the panel)
  bg?: 'red' | 'blue' | 'gold' | 'teal' | 'purple' | 'green' | 'night'; // background family
  mystery?: boolean; // pixelate the word + dark gold-glow stage
  h?: number; // icon height as a share of the panel height (default 0.78)
  dx?: number; dy?: number; // icon nudge in px
  flip?: boolean;
};
export type ThumbProps = {panels: ThumbPanel[]; gap?: number; lang?: string};

const BG: Record<string, {a: string; b: string; ray: string; glow: string; stars?: boolean}> = {
  red: {a: '#E3263F', b: '#6E0716', ray: 'rgba(255,255,255,0.10)', glow: 'rgba(255,214,90,0.75)'},
  blue: {a: '#1E4FD8', b: '#050B2E', ray: 'rgba(120,200,255,0.10)', glow: 'rgba(90,190,255,0.85)', stars: true},
  teal: {a: '#14B8C8', b: '#05384A', ray: 'rgba(255,255,255,0.10)', glow: 'rgba(180,255,250,0.7)'},
  gold: {a: '#FFC233', b: '#8A4A00', ray: 'rgba(255,255,255,0.16)', glow: 'rgba(255,240,170,0.8)'},
  purple: {a: '#7B3BE0', b: '#1A0640', ray: 'rgba(255,255,255,0.10)', glow: 'rgba(230,180,255,0.75)', stars: true},
  green: {a: '#22B35A', b: '#063D1E', ray: 'rgba(255,255,255,0.10)', glow: 'rgba(200,255,150,0.7)'},
  night: {a: '#3A2A0C', b: '#050403', ray: 'rgba(255,200,80,0.06)', glow: 'rgba(255,190,60,0.85)'},
};

// deterministic pseudo-random (no Math.random — check.mjs)
const rnd = (i: number, s: number) => {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const Word: React.FC<{text: string; w: number; size: number; mystery?: boolean; id: string}> = ({text, w, size, mystery, id}) => {
  const fit = Math.min(size, (w * 0.93 * size) / Math.max(1, textWidth(text, size)));
  const parts = text.split(/([$£€])/);
  const style: React.CSSProperties = {
    position: 'absolute', left: 0, top: 18, width: w, textAlign: 'center', direction: 'rtl', whiteSpace: 'nowrap',
    fontFamily: nightFont(), fontWeight: 900, fontSize: fit, lineHeight: 1.15, color: mystery ? '#E9E4DA' : '#FFFFFF',
    // phone-first (owner 2026-11-29): thick dark outline + a deep hard drop + a soft dark halo so the word pops on any panel
    WebkitTextStroke: `${Math.round(fit * 0.15)}px #0B0A12`, paintOrder: 'stroke fill',
    textShadow: `0 ${Math.round(fit * 0.1)}px 0 #0B0A12, 0 ${Math.round(fit * 0.13)}px 0 #0B0A12, 0 ${Math.round(fit * 0.16)}px ${Math.round(fit * 0.22)}px rgba(0,0,0,0.75), 0 0 ${Math.round(fit * 0.3)}px rgba(0,0,0,0.6)`,
    filter: mystery ? `url(#px-${id})` : undefined, zIndex: 3,
  };
  return (
    <>
      {mystery && (
        <svg width={0} height={0} style={{position: 'absolute'}}>
          <filter id={`px-${id}`} x="0" y="0">
            <feFlood x="7" y="7" height="2" width="2" />
            <feComposite width="16" height="16" />
            <feTile result="a" />
            <feComposite in="SourceGraphic" in2="a" operator="in" />
            <feMorphology operator="dilate" radius="8" />
          </filter>
        </svg>
      )}
      <div style={style}>
        {parts.map((p, i) => (/[$£€]/.test(p) ? <span key={i} style={{color: '#FFC233', fontFamily: 'Arial Black, Arial, sans-serif'}}>{p}</span> : <span key={i}>{p}</span>))}
      </div>
    </>
  );
};

const Panel: React.FC<{p: ThumbPanel; x: number; w: number; i: number}> = ({p, x, w, i}) => {
  const c = BG[p.bg ?? (p.mystery ? 'night' : 'red')];
  const ih = TH * (p.h ?? 0.78);
  const cx = w / 2;
  const cy = TH * 0.6;
  if (p.full) {
    return (
      <div style={{position: 'absolute', left: x, top: 0, width: w, height: TH, overflow: 'hidden', background: '#000'}}>
        <Img src={staticFile(p.img)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover',
          objectPosition: `${(p.fx ?? 0.5) * 100}% ${(p.fy ?? 0.5) * 100}%`, transform: `scale(${p.zoom ?? 1})`,
          transformOrigin: `${(p.fx ?? 0.5) * 100}% ${(p.fy ?? 0.5) * 100}%`, filter: p.mystery ? 'brightness(0.92)' : 'saturate(1.08) contrast(1.04)'}} />
        <div style={{position: 'absolute', left: 0, top: 0, width: w, height: TH * 0.3, background: 'linear-gradient(rgba(0,0,0,0.35), transparent)'}} />
          <Word text={p.word} w={w} size={p.size ?? 132} mystery={p.mystery} id={String(i)} />
      </div>
    );
  }
  return (
    <div style={{position: 'absolute', left: x, top: 0, width: w, height: TH, overflow: 'hidden', background: `radial-gradient(circle at 50% 58%, ${c.a} 0%, ${c.b} 78%)`}}>
      {/* rays */}
      <div style={{position: 'absolute', left: cx - 900, top: cy - 900, width: 1800, height: 1800,
        background: `repeating-conic-gradient(from 0deg at 50% 50%, ${c.ray} 0deg 7deg, transparent 7deg 18deg)`}} />
      {/* stars / gold dust */}
      {(c.stars || p.mystery) && Array.from({length: 46}, (_, k) => {
        const r = 1 + rnd(k, i + 3) * (p.mystery ? 4.5 : 2.6);
        return <div key={k} style={{position: 'absolute', left: rnd(k, i + 1) * w, top: rnd(k, i + 2) * TH, width: r * 2, height: r * 2, borderRadius: '50%',
          background: p.mystery ? `rgba(255,${180 + Math.round(rnd(k, 9) * 60)},80,${0.35 + rnd(k, 7) * 0.6})` : `rgba(255,255,255,${0.4 + rnd(k, 7) * 0.6})`,
          boxShadow: p.mystery ? '0 0 8px rgba(255,190,60,0.9)' : '0 0 5px rgba(255,255,255,0.8)'}} />;
      })}
      {/* glow behind the icon */}
      <div style={{position: 'absolute', left: cx - w * 0.75, top: cy - w * 0.75, width: w * 1.5, height: w * 1.5, borderRadius: '50%',
        background: `radial-gradient(circle, ${c.glow} 0%, transparent 62%)`}} />
      <Img src={staticFile(p.img)} style={{position: 'absolute', left: cx + (p.dx ?? 0), top: cy + (p.dy ?? 0), height: ih, transform: `translate(-50%,-50%)${p.flip ? ' scaleX(-1)' : ''}`,
        filter: p.mystery
          ? 'brightness(0.55) saturate(0.8) drop-shadow(0 0 3px rgba(255,200,80,1)) drop-shadow(0 0 22px rgba(255,170,40,0.9))'
          : 'drop-shadow(0 18px 22px rgba(0,0,0,0.55)) saturate(1.15) contrast(1.05)'}} />
      {/* bottom vignette so the panel edges stay dark */}
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,0.45) 100%)'}} />
      <Word text={p.word} w={w} size={p.size ?? 132} mystery={p.mystery} id={String(i)} />
    </div>
  );
};

export const Thumb3: React.FC<ThumbProps> = ({panels, gap = 10, lang = 'ar'}) => {
  setLang(lang);
  const n = panels.length;
  const w = (TW - gap * (n - 1)) / n;
  return (
    <AbsoluteFill style={{background: '#FFFFFF'}}>
      {panels.map((p, i) => <Panel key={i} p={p} i={i} x={i * (w + gap)} w={w} />)}
    </AbsoluteFill>
  );
};
