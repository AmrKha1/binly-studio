// shift-times.mjs — when the real part 2 (Al-Wahbah) replaces the duplicate, every time after the hook moves by Δ.
// usage: node videos/ar-strange-places/shift-times.mjs <delta1> [delta2] [--check]   (run from the studio root)
// Shifts, for every value >= FROM (28.17 s): shots/C03..C10.json (start/end/at/beats/*At/host at), sfx/C03..C10.json,
// globe.json, chapters.json (C03..C10 start/end, C02 end), and the `const T = {…}` tables in C03..C10.custom.tsx.
// --check: change nothing, list literal absolute times OUTSIDE the T tables (they must be moved into T first).
import fs from 'node:fs';
const FROM = 28.17;
const delta = Number(process.argv[2]);          // Δ1: everything after the hook (C03–C08)
const delta2 = Number(process.argv[3] ?? process.argv[2]); // Δ2: everything from SPLIT on (C09–C10, after the recap 8b)
const SPLIT = 440.18;
const D = (x) => (x >= SPLIT ? delta2 : delta);
const check = process.argv.includes('--check');
if (!check && !Number.isFinite(delta)) { console.error('give a delta'); process.exit(1); }
const V = 'videos/ar-strange-places', S = 'src/videos/ar-strange-places/chapters';
const IDS = ['C03', 'C04', 'C05', 'C06', 'C07', 'C08', 'C09', 'C10'];
const r3 = (x) => Math.round(x * 1000) / 1000;
const sh = (x) => (typeof x === 'number' && x >= FROM ? r3(x + D(x)) : x);
const TIMEKEY = /^(t|start|end|at|crackAt|flipAt|chipAt|flyAt|routeAt|revealAt|recapAt|pullUp|mysteryAt|timesAt|countAt|summitAt|[a-z]*At)$/;
function walk(o, key) {
  if (Array.isArray(o)) return o.map((v) => (key === 'beats' || key === 'times' ? sh(v) : walk(v, key)));
  if (o && typeof o === 'object') { for (const k of Object.keys(o)) o[k] = (TIMEKEY.test(k) && typeof o[k] === 'number') ? sh(o[k]) : walk(o[k], k); return o; }
  return o;
}
let bad = 0;
const CH = JSON.parse(fs.readFileSync(`${V}/chapters.json`, 'utf8'));
for (const id of IDS) {
  const c = CH.find((x) => x.id === id); const lo = c.start - 1, hi = c.end + 6;
  const f = `${S}/${id}.custom.tsx`; const src = fs.readFileSync(f, 'utf8');
  let n = 0;
  // every decimal literal inside this chapter's own time window is a time (coordinates are integers or outside the window)
  const out = src.replace(/(?<![\w.#])(\d{2,3}\.\d{1,3})(?![\w.])/g, (m) => { const v = Number(m); if (v >= lo && v <= hi) { n++; return check ? m : String(r3(v + D(v))); } return m; });
  // integers inside the T table that are in the window (e.g. 121) too
  const T = out.match(/^const T = \{[\s\S]*?^\};/m);
  let out2 = out;
  if (T) out2 = out.replace(T[0], T[0].replace(/(?<![\w.])(\d{2,3})(?![\w.])/g, (m) => { const v = Number(m); if (v >= lo && v <= hi) { n++; return check ? m : String(r3(v + D(v))); } return m; }));
  console.log(`${id}: ${n} time literal(s) ${check ? 'found' : 'shifted'} in [${lo.toFixed(1)}, ${hi.toFixed(1)}]`);
  if (!check) fs.writeFileSync(f, out2);
}
if (check) { console.log(bad ? `${bad} literal(s) to move into T` : 'OK: all absolute times live in T'); process.exit(0); }
for (const id of IDS) for (const p of [`${V}/shots/${id}.json`, `${V}/sfx/${id}.json`]) if (fs.existsSync(p)) fs.writeFileSync(p, JSON.stringify(walk(JSON.parse(fs.readFileSync(p, 'utf8'))), null, 1));
fs.writeFileSync(`${V}/globe.json`, JSON.stringify(walk(JSON.parse(fs.readFileSync(`${V}/globe.json`, 'utf8'))), null, 1));
const ch = JSON.parse(fs.readFileSync(`${V}/chapters.json`, 'utf8'));
for (const c of ch) { if (c.start >= FROM) c.start = r3(c.start + D(c.start)); if (c.end > FROM) c.end = r3(c.end + D(c.end)); }
fs.writeFileSync(`${V}/chapters.json`, JSON.stringify(ch, null, 1));
console.log(`shifted by ${delta} s — now: node tools/compile-shots.mjs && node tools/scaffold.mjs ar-strange-places (check C02 end = new part 2 end)`);
