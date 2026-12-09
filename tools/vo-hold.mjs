// PUNCH HOLDS (owner 2026-12-10): "a short breath before punchlines". vo-prep trims every pause > 0.23 s to 0.19 s;
// that keeps the voice brisk, but a joke or a big reveal needs a beat of air before it. This runs AFTER vo-prep (and
// after the first timing, so the punch words are known): for each chosen punch word it finds the trimmed pause right
// before it and lengthens that pause to --len (default 0.5 s) with the voice's OWN room tone (looped, 10 ms crossfades)
// — no new audio, no digital silence. Only the listed pauses change; vo-check still FAILS any other pause > 0.23 s and
// checks every hold (marks.holds in <voiceover>.prep.json). At most 12 holds per video.
//   node tools/vo-hold.mjs videos/<slug>/voiceover.wav --at "52.88,188.22,485.48" [--len 0.5]
//     --at = the punch WORD start times in the current voiceover (node tools/cue.mjs "word"; cue times can run ~0.2 s
//            early, the search window allows for it). Then: re-run the timing (cloud.mjs analyze) — every later word moved.
// The original is kept as <voiceover>.nohold.wav. Runs vo-check and re-locks the voice gate on a pass.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {ROOT, args} from './lib/render.mjs';
import {readWav, framesDb} from './lib/audio.mjs';
import {approveVoice} from './lib/vo-gate.mjs';

const a = args();
const wav = a._[0];
const LEN = Number(a.len ?? 0.5);
const ats = String(a.at ?? '').split(',').map(Number).filter((t) => Number.isFinite(t) && t > 0).sort((p, q) => p - q);
if (!wav || !fs.existsSync(wav) || !ats.length) {
  console.log('usage: node tools/vo-hold.mjs <voiceover.wav> --at "t1,t2,…" [--len 0.5]   (punch word start times)');
  process.exit(1);
}
if (ats.length > 12) {
  console.log(`vo-hold: ${ats.length} holds — at most 12 (only the real punchlines; the voice stays brisk)`);
  process.exit(1);
}
const prepFile = wav.replace(/\.wav$/i, '') + '.prep.json';
if (!fs.existsSync(prepFile)) {
  console.log(`vo-hold: ${prepFile} missing — run tools/vo-prep.mjs first`);
  process.exit(1);
}
const prep = JSON.parse(fs.readFileSync(prepFile, 'utf8'));
if (prep.marks?.holds?.length) {
  console.log('vo-hold: this voiceover already has holds — start again from the .nohold.wav (copy it back over voiceover.wav and restore the prep.json)');
  process.exit(1);
}
const {x, sr} = readWav(wav);
const db = framesDb(x, sr, 0.01);
const thr = prep.silence_threshold_db ?? -50;
const joins = prep.marks?.joins ?? [];
const inJoin = (t) => joins.some((j) => t >= j.start - 0.05 && t <= j.end + 0.05);

// quiet runs (10 ms frames) of the whole voiceover
const runs = [];
for (let k = 0; k < db.length; ) {
  if (db[k] < thr) {
    let j = k;
    while (j < db.length && db[j] < thr) j++;
    runs.push({s: k / 100, e: j / 100, len: (j - k) / 100});
    k = j;
  } else k++;
}
// for each punch word: the pause right before it (window −0.8 s … +0.5 s around the given time)
const picks = [];
for (const t of ats) {
  const cand = runs.filter((r) => r.len >= 0.12 && r.e >= t - 0.8 && r.s <= t + 0.5 && !inJoin((r.s + r.e) / 2));
  if (!cand.length) {
    console.log(`  ! ${t.toFixed(2)} s: no pause before this word (the words run together) — skipped`);
    continue;
  }
  const best = cand.sort((p, q) => Math.abs(p.e - t) - Math.abs(q.e - t))[0];
  if (best.len >= LEN - 0.02) {
    console.log(`  · ${t.toFixed(2)} s: the pause is already ${best.len.toFixed(2)} s — nothing to add`);
    continue;
  }
  if (picks.some((p) => p.s === best.s)) continue;
  picks.push({...best, word: t});
}
picks.sort((p, q) => p.s - q.s);

// build the new voiceover: insert (LEN − len) of the pause's own room tone at its centre
const xf = Math.round(0.01 * sr);
const pieces = [];
const holds = [];
let from = 0, added = 0;
for (const p of picks) {
  const c = Math.round(((p.s + p.e) / 2) * sr);
  const extra = Math.round((LEN - p.len) * sr);
  const srcHalf = Math.max(xf * 2, Math.min(Math.round(0.05 * sr), Math.floor((p.e - p.s) * sr / 2) - xf));
  const src = x.subarray(c - srcHalf, c + srcHalf); // pure room tone from the middle of the pause
  const fill = new Float32Array(extra + 2 * xf);
  let o = 0;
  while (o < fill.length) {
    const n = Math.min(src.length, fill.length - o);
    for (let j = 0; j < n; j++) {
      const w = o > 0 && j < xf ? j / xf : 1;
      fill[o + j] = src[j] * w + (o > 0 && j < xf ? fill[o + j] * (1 - w) : 0);
    }
    o += Math.max(1, n - xf);
  }
  // crossfade the fill into the voiceover at the centre (10 ms each side)
  const before = x.subarray(from, c);
  const head = new Float32Array(before.length);
  head.set(before);
  for (let j = 0; j < xf && j < head.length; j++) {
    const w = j / xf; // last xf samples of `before` fade out under the fill's first xf
    head[head.length - xf + j] = before[before.length - xf + j] * (1 - w) + fill[j] * w;
  }
  pieces.push(head, fill.subarray(xf, fill.length - xf));
  const tailStart = c;
  const nextFirst = new Float32Array(xf);
  for (let j = 0; j < xf; j++) {
    const w = j / xf;
    nextFirst[j] = fill[fill.length - xf + j] * (1 - w) + x[tailStart + j] * w;
  }
  pieces.push(nextFirst);
  from = tailStart + xf;
  const at = p.s + added / sr; // the held pause starts where the original pause started (shifted by earlier holds)
  holds.push({word: +(p.word + added / sr + extra / sr).toFixed(3), start: +at.toFixed(3), end: +(at + LEN).toFixed(3), len: LEN, was: p.len, insertAt: +(c / sr).toFixed(3), added: +(extra / sr).toFixed(3)});
  added += extra;
}
pieces.push(x.subarray(from));
const total = pieces.reduce((n, q) => n + q.length, 0);
const out = new Float32Array(total);
let o2 = 0;
for (const q of pieces) out.set(q, o2), (o2 += q.length);

// write 48 kHz mono 24-bit (like vo-prep), keep the original
const writeWav = (file, y) => {
  const n = y.length, data = Buffer.alloc(n * 3);
  for (let i = 0; i < n; i++) {
    const v = Math.max(-0.999, Math.min(0.999, y[i]));
    const s = Math.round(v * 8388607);
    data[i * 3] = s & 255, data[i * 3 + 1] = (s >> 8) & 255, data[i * 3 + 2] = (s >> 16) & 255;
  }
  const h = Buffer.alloc(44);
  h.write('RIFF', 0), h.writeUInt32LE(36 + data.length, 4), h.write('WAVE', 8), h.write('fmt ', 12), h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20), h.writeUInt16LE(1, 22), h.writeUInt32LE(sr, 24), h.writeUInt32LE(sr * 3, 28), h.writeUInt16LE(3, 32), h.writeUInt16LE(24, 34);
  h.write('data', 36), h.writeUInt32LE(data.length, 40);
  fs.writeFileSync(file, Buffer.concat([h, data]));
};
const backup = wav.replace(/\.wav$/i, '') + '.nohold.wav';
fs.copyFileSync(wav, backup);
fs.copyFileSync(prepFile, prepFile.replace(/\.json$/, '.nohold.json'));
writeWav(wav, out);

// shift every mark after each insertion point, record the holds
const shift = (t) => t + picks.reduce((n, p, i) => n + (t > (p.s + p.e) / 2 ? holds[i].added : 0), 0);
const m = prep.marks;
m.parts = m.parts.map((p) => ({...p, start: +shift(p.start).toFixed(3), end: +shift(p.end).toFixed(3)}));
m.joins = m.joins.map((j) => ({...j, start: +shift(j.start).toFixed(3), end: +shift(j.end).toFixed(3)}));
m.cuts = m.cuts.map((c) => +shift(c).toFixed(3));
m.holds = holds.map(({word, start, end, len, was}) => ({word, start, end, len, was}));
prep.holds_s = LEN;
prep.hold_rule = `owner 2026-12-10: ≤ 12 punch pauses held at ${LEN} s (tools/vo-hold.mjs)`;
prep.seconds_after = +(total / sr).toFixed(2);
fs.writeFileSync(prepFile, JSON.stringify(prep, null, 1));
console.log(`vo-hold: ${holds.length} punch pause(s) held at ${LEN} s (+${(added / sr).toFixed(2)} s) → ${wav}`);
for (const h of holds) console.log(`  ${h.start.toFixed(2)}–${h.end.toFixed(2)} s (was ${h.was.toFixed(2)} s) before the word at ≈ ${h.word.toFixed(2)} s`);
console.log(`  original kept: ${backup}`);

// check it with the voice gate and re-lock on a pass
const r = spawnSync(process.execPath, [path.join(ROOT, 'tools', 'vo-check.mjs'), wav], {stdio: 'inherit'});
if (r.status === 1) {
  console.log('\nvo-hold: the voice check FAILED — the voiceover is NOT locked. Restore the .nohold files to undo.');
  process.exit(1);
}
const stamp = approveVoice(wav, 'vo-hold (punch holds) after vo-check');
console.log(`\nVOICE GATE: re-locked (${stamp.verdict}). NEXT: node tools/cloud.mjs analyze <slug> — the timing must be measured again.`);
