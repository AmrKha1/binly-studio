// Small helpers shared by the ar-biggest-heists pieces (night look). Not a component.
import {clamp01, ease, popRef} from '../../../kit/anim';

/** the reference's outline colour (thick near-black outline on every object) */
export const OUT = '#05030F';
/** dark ink for text printed on paper / brass */
export const INK = '#1A1430';

/** progress 0..1 of a window that starts at `at` and lasts `d` seconds (1 when `at` is undefined) */
export const prog = (t: number, at: number | undefined, d: number) => (at === undefined ? 1 : clamp01((t - at) / d));
/** like prog but 0 when `at` is undefined (a stage that never happens) */
export const progOff = (t: number, at: number | undefined, d: number) => (at === undefined ? 0 : clamp01((t - at) / d));

/** the reference pop (MOTION.md §1) for something that appears at `at` — {s, o}; 0 before `at` */
export const popAt = (t: number, at: number | undefined) => {
  if (at === undefined) return {s: 1, o: 1};
  if (t < at) return {s: 0, o: 0};
  const q = popRef(clamp01((t - at) / 0.3));
  return {s: q.s, o: q.o};
};

/** growth (bars, fills, ladders) — ease.out over d s, no bounce */
export const grow = (t: number, at: number | undefined, d = 0.5) => ease.out(prog(t, at, d));

/** smooth in-out progress (0 when `at` undefined) */
export const smoothOn = (t: number, at: number | undefined, d: number) => ease.inOut(progOff(t, at, d));

/** a gentle fade-out at `out` (0.2 s) — 1 before */
export const fadeOut = (t: number, out?: number, d = 0.2) => (out === undefined ? 1 : 1 - clamp01((t - out) / d));

/** the semantic tones of this video */
export const TONE = {red: '#E23A4E', green: '#2BD17E', gold: '#FCC018', cyan: '#57D9FA', grey: '#8A8DA6'} as const;
export type HTone = keyof typeof TONE;

/** mix two #rrggbb colours → #rrggbb (chainable, unlike kit mixHex which returns rgb()) */
export const mixH = (a: string, b: string, k: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16), q = Math.max(0, Math.min(1, k));
  const m = (s: number) => Math.round(((pa >> s) & 255) + (((pb >> s) & 255) - ((pa >> s) & 255)) * q);
  return '#' + ((m(16) << 16) | (m(8) << 8) | m(0)).toString(16).padStart(6, '0');
};
