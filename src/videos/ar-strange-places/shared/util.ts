// Small helpers shared by the ar-strange-places pieces (copied from ar-lost-treasures) (night look). Not a component.
import {clamp01, ease, lerp, popRef} from '../../../kit/anim';

/** the reference's outline colour (thick near-black outline on every object) */
export const OUT = '#05030F';
/** dark ink for text printed on cardboard / paper */
export const INK = '#2A140A';

/** progress 0..1 of a window that starts at `at` and lasts `d` seconds (0 when `at` is undefined) */
export const progOff = (t: number, at: number | undefined, d: number) => (at === undefined ? 0 : clamp01((t - at) / d));

/** the reference pop (MOTION.md §1) for something that appears at `at` — {s, o}; 0 before `at`, 1 when `at` undefined */
export const popAt = (t: number, at: number | undefined) => {
  if (at === undefined) return {s: 1, o: 1};
  if (t < at) return {s: 0, o: 0};
  const q = popRef(clamp01((t - at) / 0.3));
  return {s: q.s, o: q.o};
};

/** the semantic tones of this video */
export const TONE = {red: '#E23A4E', green: '#2BD17E', gold: '#FCC018', cyan: '#57D9FA', grey: '#8A8DA6'} as const;
export type LTone = keyof typeof TONE;

/** mix two #rrggbb colours → #rrggbb (chainable) */
export const mixH = (a: string, b: string, k: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16), q = Math.max(0, Math.min(1, k));
  const m = (s: number) => Math.round(((pa >> s) & 255) + (((pb >> s) & 255) - ((pa >> s) & 255)) * q);
  return '#' + ((m(16) << 16) | (m(8) << 8) | m(0)).toString(16).padStart(6, '0');
};

/** keyframes [{at, …numbers}] → the values at t, eased in AND out between keys (never linear), held before/after */
export const keyAt = <K extends string>(t: number, keys: ({at: number} & Record<K, number>)[], fields: K[]): Record<K, number> => {
  const out = {} as Record<K, number>;
  if (!keys.length) { fields.forEach((f) => (out[f] = 0)); return out; }
  let i = 0;
  while (i < keys.length - 1 && t >= keys[i + 1].at) i++;
  const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)];
  const k = b === a || t <= a.at ? 0 : ease.inOut(clamp01((t - a.at) / Math.max(0.001, b.at - a.at)));
  fields.forEach((f) => (out[f] = lerp(a[f], b[f], k)));
  return out;
};

/** damped pendulum kick: an angle that swings `amp` degrees from `at` and dies away (0 before `at`) */
export const swingKick = (t: number, at: number | undefined, amp: number, freq = 5.2, damp = 1.9) => {
  if (at === undefined || t < at) return 0;
  const e = t - at;
  return amp * Math.exp(-damp * e) * Math.sin(freq * e);
};
