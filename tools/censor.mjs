// SENSITIVE-WORD CENSOR (owner 2026-12-02): finds the listed words (library/censor-words.json) in the voice and in the
// on-screen text, and writes videos/<slug>/censor.json — the final cloud mix MUTES part of each spoken word (the
// voiceover file stays untouched), captions.srt + the Short's subtitles show the masked spelling (يق**).
//   node tools/censor.mjs [--slug s]                 scan + write censor.json (run after timing, before the render gate)
//   node tools/censor.mjs --skip 412,1033            keep these spoken words (word index from the report) un-muted
//   node tools/censor.mjs --add 312.5-312.9          mute an extra window (seconds) the list did not catch
//   node tools/censor.mjs --test "يقتل وقتلوه القتل" just show what the list matches
import fs from 'node:fs';
import path from 'node:path';
import {ROOT, args} from './lib/render.mjs';
import {loadList, matchWord, windows} from './lib/censor.mjs';

const a = args();
const list = loadList(ROOT);
if (a.test) {
  for (const w of String(a.test).split(/\s+/)) { const m = matchWord(w, list); console.log(`${w} → ${m ? `${m.masked}  (${m.name}, mute ${(m.from * 100) | 0}–${(m.to * 100) | 0} % of the word)` : '—'}`); }
  process.exit(0);
}
const slug = a.slug ?? fs.readFileSync(path.join(ROOT, 'src', 'active.ts'), 'utf8').match(/videos\/([^']+)'/)?.[1];
const vdir = path.join(ROOT, 'videos', slug);
const wfile = path.join(vdir, 'timing', 'words.json');
if (!fs.existsSync(wfile)) { console.log(`no timing yet (${wfile}) — run the cloud timing first`); process.exit(1); }
const out = path.join(vdir, 'censor.json');
const prev = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : {};
const skip = [...new Set([...(prev.skip ?? []), ...String(a.skip ?? '').split(',').filter(Boolean).map(Number)])];
const add = [...(prev.add ?? []), ...String(a.add ?? '').split(',').filter(Boolean).map((r) => { const [s, e] = r.split('-').map(Number); return {s, e}; })];
const words = JSON.parse(fs.readFileSync(wfile, 'utf8'));
const items = windows(words, list, skip);

// on-screen text: listed words inside the chapter code (Arabic/English string literals) → must be replaced on screen
const screen = [];
const sdir = path.join(ROOT, 'src', 'videos', slug);
const walk = (d) => fs.existsSync(d) && fs.readdirSync(d, {withFileTypes: true}).forEach((f) => {
  const p = path.join(d, f.name);
  if (f.isDirectory()) return walk(p);
  if (!/\.(tsx?|json)$/.test(f.name) || f.name.startsWith('_')) return;
  fs.readFileSync(p, 'utf8').split('\n').forEach((line, i) => {
    for (const s of line.match(/['"«`]([^'"»`]*[؀-ۿ][^'"»`]*)['"»`]/g) ?? []) {
      for (const w of s.slice(1, -1).split(/\s+/)) { const m = matchWord(w, list); if (m) screen.push(`${path.relative(ROOT, p)}:${i + 1}  «${w}» (${m.name})`); }
    }
  });
});
walk(sdir);

// the cloud gets ONLY the times (privacy: spoken words never leave this PC — like timing/words.json)
fs.writeFileSync(path.join(vdir, 'censor-mute.json'), JSON.stringify({about: 'tools/censor.mjs → mute windows (s) for the final mix', windows: [...items, ...add].map((w) => ({s: w.s, e: w.e}))}, null, 1));
fs.writeFileSync(out, JSON.stringify({about: 'tools/censor.mjs — mute windows applied by the final mix (assemble.mjs); edit skip/add, then re-run', mode: list.mode, skip, add, items, screen}, null, 1));
const all = [...items, ...add];
console.log(`censor: ${items.length} spoken word(s) muted${add.length ? ` + ${add.length} added window(s)` : ''}${skip.length ? ` · ${skip.length} skipped` : ''} → videos/${slug}/censor.json (+ censor-mute.json: times only, for the cloud)`);
for (const it of items) console.log(`  #${it.i}  ${it.s.toFixed(2)}–${it.e.toFixed(2)} s  «${it.w}» → «${it.masked}»  (${it.name})`);
if (screen.length) { console.log(`ON SCREEN (${screen.length}) — replace these words in the picture:`); screen.forEach((x) => console.log('  ' + x)); }
if (!all.length && !screen.length) console.log('  nothing sensitive found');
