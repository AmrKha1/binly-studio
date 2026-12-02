// SENSITIVE-WORD CENSOR (owner 2026-12-02) — shared by tools/censor.mjs, tools/cloud/assemble.mjs, upload-pack, short.
// The word list lives in library/censor-words.json. A spoken word that matches gets a MUTE WINDOW (part of the word,
// mode "part": from the root's 2nd letter to its end → يقتل is heard «يق…»; or the whole word) and a MASKED spelling
// (the muted letters → *) for captions and the Short's subtitles. The voiceover file is never changed: only the final
// mix applies the windows (assemble.mjs reads videos/<slug>/censor.json).
import fs from 'node:fs';
import path from 'node:path';

export const loadList = (root) => JSON.parse(fs.readFileSync(path.join(root, 'library', 'censor-words.json'), 'utf8'));

// normalise one Arabic/English word for matching; returns the normalised string + a map normalised index → original index
export const normalise = (w) => {
  let out = '';
  const map = [];
  for (let i = 0; i < w.length; i++) {
    let c = w[i];
    if (/[ً-ْٰـ]/.test(c)) continue; // diacritics + tatweel
    if (/[أإآٱ]/.test(c)) c = 'ا';
    else if (c === 'ة') c = 'ه';
    else if (c === 'ى') c = 'ي';
    else c = c.toLowerCase();
    if (!/[\p{L}]/u.test(c)) continue; // punctuation, digits
    out += c;
    map.push(i);
  }
  return {n: out, map};
};

// prefix variants: as is, then without و/ف, then ب/ل/ك/س, then ال (each combination) → [stripped, prefixLen]
const variants = (n) => {
  const v = [[n, 0]];
  const steps = [/^[وف]/, /^[بلكس]/, /^ال/];
  let cur = [[n, 0]];
  for (const re of steps) {
    const next = [];
    for (const [s, k] of cur) {
      const m = s.match(re);
      if (m && s.length - m[0].length >= 2) next.push([s.slice(m[0].length), k + m[0].length]);
    }
    for (const x of next) v.push(x);
    cur = cur.concat(next);
  }
  return v;
};

/** match one spoken word → null or {name, from, to (letter fractions 0..1 of the word to mute), masked} */
export const matchWord = (word, list) => {
  const {n, map} = normalise(word);
  if (n.length < 2) return null;
  for (const entry of list.words) {
    const re = new RegExp(entry.re, 'du');
    for (const [s, k] of variants(n)) {
      const m = re.exec(s);
      if (!m) continue;
      const g = m.indices[m.length - 1]; // the root group = the last group
      const rootStart = k + g[0], rootEnd = k + g[1]; // in normalised letters
      const mode = entry.mode ?? list.mode ?? 'part';
      const a = mode === 'whole' ? 0 : Math.min(rootStart + 1, rootEnd - 1);
      const b = mode === 'whole' ? n.length : rootEnd;
      // masked spelling: the original word with the muted letters (and their diacritics) replaced by *
      const oa = map[a], ob = b < map.length ? map[b] : word.length;
      const masked = word.slice(0, oa) + '*'.repeat(Math.max(1, b - a)) + word.slice(ob);
      return {name: entry.name, from: a / n.length, to: b / n.length, masked};
    }
  }
  return null;
};

/** the mute windows (seconds) for a list of timed words [{w,s,e}] */
export const windows = (words, list, skip = []) => {
  const pad = list.pad ?? 0.03;
  const out = [];
  words.forEach((w, i) => {
    if (skip.includes(i) || skip.includes(w.w)) return;
    const m = matchWord(w.w, list);
    if (!m) return;
    const d = w.e - w.s;
    out.push({i, w: w.w, name: m.name, masked: m.masked, s: +(w.s + d * m.from - pad).toFixed(3), e: +(w.s + d * m.to + pad).toFixed(3)});
  });
  return out;
};

/** masked text: every listed word in a caption line → its masked spelling */
export const maskText = (text, list) => text.split(/(\s+)/).map((t) => (/\s/.test(t) ? t : matchWord(t, list)?.masked ?? t)).join('');

/** ffmpeg volume expression muting the windows (8 ms ramps), times shifted by -offset; '' when none */
export const muteExpr = (wins, offset = 0, ramp = 0.008) => {
  const parts = wins.map((w) => `clip(max((${(w.s - offset).toFixed(3)}-t)/${ramp},(t-${(w.e - offset).toFixed(3)})/${ramp}),0,1)`);
  return parts.length ? parts.join('*') : '';
};
