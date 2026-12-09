// Small helpers shared by the ar-weird-brain pieces (night look). Not a component.
// artFile(name) = the Flow art if it is already in public/ (by name or path), else null → the piece draws its code fallback.
import {getStaticFiles, staticFile} from 'remotion';
import {clamp01, ease, lerp, popRef} from '../../../kit/anim';

export const SLUG = 'ar-weird-brain-v2';
/** the reference's outline colour (thick near-black outline on every object) */
export const OUT = '#14101C';
/** semantic tones of this video */
export const TONE = {red: '#E23A4E', green: '#2BD17E', gold: '#FCC018', cyan: '#57D9FA', violet: '#B27CFF', pink: '#FF6FB5', teal: '#17707A'} as const;

/** progress 0..1 of a window that starts at `at` and lasts `d` seconds (0 when `at` is undefined) */
export const progOff = (t: number, at: number | undefined, d: number) => (at === undefined ? 0 : clamp01((t - at) / d));

/** the reference pop (MOTION.md §1) for something that appears at `at` — {s, o}; 0 before `at`, 1 when `at` undefined */
export const popAt = (t: number, at: number | undefined) => {
  if (at === undefined) return {s: 1, o: 1};
  if (t < at) return {s: 0, o: 0};
  const q = popRef(clamp01((t - at) / 0.3));
  return {s: q.s, o: q.o};
};

/** mix two #rrggbb colours → #rrggbb */
export const mixH = (a: string, b: string, k: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16), q = Math.max(0, Math.min(1, k));
  const m = (s: number) => Math.round(((pa >> s) & 255) + (((pb >> s) & 255) - ((pa >> s) & 255)) * q);
  return '#' + ((m(16) << 16) | (m(8) << 8) | m(0)).toString(16).padStart(6, '0');
};

/** damped pendulum kick: an angle that swings `amp` degrees from `at` and dies away (0 before `at`) */
export const swingKick = (t: number, at: number | undefined, amp: number, freq = 5.2, damp = 1.9) => {
  if (at === undefined || t < at) return 0;
  const e = t - at;
  return amp * Math.exp(-damp * e) * Math.sin(freq * e);
};

/** eased value between keyframes [[time, value], …] (ease.inOut, held before/after) */
export const keyv = (t: number, k: [number, number][]) => {
  if (!k.length) return 0;
  if (t <= k[0][0]) return k[0][1];
  for (let i = 0; i < k.length - 1; i++) {
    const [a, va] = k[i], [b, vb] = k[i + 1];
    if (t < b) return lerp(va, vb, ease.inOut(clamp01((t - a) / Math.max(0.001, b - a))));
  }
  return k[k.length - 1][1];
};

/** the art name of a src: "ar-weird-brain/el/open-door.png" | "open-door" → "open-door" */
export const artName = (src: string) => src.replace(/^.*\//, '').replace(/\.(png|jpg|webp)$/i, '');
/** normalise a src to a public path: a bare name → ar-weird-brain/el/<name>.png */
export const artPath = (src: string) => (src.includes('/') ? src : `${SLUG}/el/${src}.png`);

let FILES: Set<string> | null = null;
const files = () => {
  if (!FILES) {
    try {
      FILES = new Set(getStaticFiles().map((f) => f.name.replace(/\\/g, '/')));
    } catch {
      FILES = new Set();
    }
  }
  return FILES;
};
/** the art file's URL if it exists in public/ (by name or path), else null (draw the code fallback) */
export const artFile = (src: string | undefined): string | null => {
  if (!src) return null;
  const p = artPath(src);
  return files().has(p) ? staticFile(p) : null;
};
