// YouTube SEO pack for a finished video → videos/<slug>/youtube/seo.md (+ seo.json with the raw research)
//   node tools/seo-pack.mjs [--slug s] [--titles "t1|t2|…"] [--spoiler "word,word"] [--fresh] [--max-requests 90]
// Run it AFTER upload-pack (it reuses youtube/chapters.txt). Arabic video → everything Arabic; English → English.
//   1. keyword research from REAL search data: YouTube's public autocomplete (no key), seeds from the video's own
//      title / chapter titles / hook / transcript names + the alphabet trick on the 2 main seeds; ranked by how often
//      and how early each suggestion shows up (cached 7 days in .cache/seo/ — re-runs send no requests)
//   2. 5 title options (≤ 60 chars, counted) built ONLY from spoken phrases + researched keywords, checked: numbers
//      exactly as in the transcript, no twist/answer words, no Latin letters on the Arabic channel. --titles = check
//      your own titles with the same rules (they are listed first).
//   3. description: the 2 SEO opening paragraphs from youtube/description-top.md (written by the director: keyword first,
//      the places/people named, never the narration — checked) + chapters (youtube/chapters-seo.txt: searchable names),
//      SOURCES (youtube/sources.md), CTA, hashtags · 4. ~15 tags ≤ 500 chars · 5. exactly 5 hashtags (best 3 first)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {ROOT, args} from './lib/render.mjs';
import {loadList as censorLoad, matchWord as censorMatch} from './lib/censor.mjs';

const a = args();
const active = fs.readFileSync(path.join(ROOT, 'src', 'active.ts'), 'utf8').match(/videos\/([^']+)'/)?.[1];
const slug = a.slug ?? active;
const vdir = path.join(ROOT, 'videos', slug);
if (!slug || !fs.existsSync(path.join(vdir, 'video.json'))) {
  console.error(`seo-pack: no video "${slug}" (videos/<slug>/video.json)`);
  process.exit(1);
}
const read = (f) => (fs.existsSync(path.join(vdir, f)) ? fs.readFileSync(path.join(vdir, f), 'utf8') : '');
const meta = JSON.parse(read('video.json'));
const chapters = JSON.parse(read('chapters.json') || '[]');
const plan = read('plan.md');
const script = read('script.txt');
const transcriptMd = read(path.join('timing', 'transcript.md'));
if (!transcriptMd) {
  console.error('seo-pack: timing/transcript.md missing — run the timing step first');
  process.exit(1);
}
const AR = meta.lang === 'ar';
const HL = AR ? 'ar' : 'en';
const TITLE = (meta.title ?? slug).trim();
const outDir = path.join(vdir, 'youtube');
fs.mkdirSync(outDir, {recursive: true});

// ---------------------------------------------------------------- text helpers
const LATIN = /[A-Za-z]/;
const len = (s) => [...s].length;
const norm = (s) =>
  AR
    ? s.replace(/[ً-ْٰـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
    : s.toLowerCase();
// how people TYPE a search: no tashkeel, no hamza on alef (keep ة ى — that is how they search)
const typed = (s) => (AR ? s.replace(/[ً-ْٰـ]/g, '').replace(/[أإآٱ]/g, 'ا') : s.toLowerCase()).replace(/[؟?!.،,«»"]/g, '').replace(/\s+/g, ' ').trim();
const STOP_AR = new Set(
  ('من في على عن الى إلى لين لا ما مو لم لن هذا هذي هذه هذولا ذا ذي هاذا اللي الي التي الذي كان كانت كانوا يكون تكون صار صارت بس عشان علشان كل بعد قبل ' +
    'حتى ان إن أن انه إنه انها إنها هو هي هم احنا انت أنت وش ليش كيف يعني طيب الحين اليوم سنه حوالي واحد وحده شي شيء اكثر ' +
    'او أو ثم لو اذا إذا بين عند عنده عندهم معه معهم فيه فيها فيهم منه منها منهم له لها لهم ولا وما ومو مع يا قد كذا كده هنا هناك ' +
    'اول أول ثاني نفس غير بعض جدا مره بعدها قبلها لان لأن يقال ممكن لازم اصلا أصلا بالضبط تقريبا يوم ايام سنين الا إلا ليه وين ' +
    'مليون مليار الف ألف تريليون دولار مثل زي يقول قال قالوا يبي تبي نبي بنطلع نوصل نبدا نبدأ اكيد قناه القناه درجه سلم ناس شخص').split(/\s+/).map(norm),
);
const STOP_EN = new Set(
  ('the a an of in on at to for from by with and or but is are was were be been it its this that these those he she they we you i ' +
    'his her their our your my me him them as so if then than there here what which who whom how why when where all any some ' +
    'one two not no do did does had has have just only very more most also into out up down about over after before again ' +
    'million billion thousand year years').split(/\s+/),
);
const STOP = AR ? STOP_AR : STOP_EN;
// SENSITIVE WORDS (owner 2026-12-02, library/censor-words.json — the same list the voice censor mutes): never in a
// title, tag, hashtag or description line. (سرقة-type words are NOT on the list: they stay allowed.)
const censorList = censorLoad(ROOT);
const sensitive = (s) => String(s ?? '').split(/[\s،,.;:!?؟…"«»“”()\[\]\-–—/_#]+/).filter((w) => w && censorMatch(w, censorList));
const words = (s) => s.split(/[\s،,.;:!?؟…"«»“”()\[\]\-–—/]+/).filter(Boolean);
// light stem: Arabic clitics (و ب ل ف ك + ال), English plural s
const stem = (w) => {
  let x = norm(w).replace(/[^\p{L}\p{N}]/gu, '');
  if (AR) {
    x = x.replace(/^(وال|بال|فال|كال|لل|ال)/, '');
    if (x.length > 4) x = x.replace(/^[وفب](?=..)/, '');
    if (x.length > 4) x = x.replace(/(ات|ها|هم)$/, '');
  } else if (x.length > 4) x = x.replace(/s$/, '');
  return x;
};
const content = (s) => words(s).filter((w) => stem(w).length >= 3 && !STOP.has(norm(w)) && !STOP.has(stem(w)));
const sentences = (s) =>
  s
    .replace(/\r/g, '')
    .split(/(?<=[.!?؟…])\s+|\n+/)
    .map((x) => x.trim())
    .filter(Boolean);

// ---------------------------------------------------------------- transcript by chapter
const tLines = [...transcriptMd.matchAll(/^\[(\d+):(\d+(?:\.\d+)?)–[^\]]+\]\s+P\d+\s+(.+)$/gm)].map((m) => ({t: +m[1] * 60 + +m[2], text: m[3].trim()}));
const fullText = tLines.map((l) => l.text).join(' ');
const chapterOf = (t) => {
  let c = chapters[0];
  for (const ch of chapters) if (t + 0.5 >= ch.start) c = ch;
  return c?.id ?? 'C01';
};
const byChapter = {};
for (const l of tLines) (byChapter[chapterOf(l.t)] ??= []).push(l.text);
const hookId = chapters.find((c) => c.ref === 'H')?.id ?? chapters[0]?.id;
const endIds = new Set(chapters.filter((c) => c.ref === 'E').map((c) => c.id));

// spoiler chapters = the ones the plan ties to the twist / summit / climax (+ --spoiler words)
// (only the chapter id written right before the word, or in brackets right after it)
const spoilerIds = new Set();
const addIds = (txt) => {
  for (const m of txt.matchAll(/C(\d\d)(?:\s*[–/-]\s*C?(\d\d))?/g)) {
    const from = +m[1], to = m[2] ? +m[2] : from;
    for (let i = from; i <= to; i++) spoilerIds.add(`C${String(i).padStart(2, '0')}`);
  }
};
for (const m of plan.matchAll(/twist|summit|climax|reveal/gi)) {
  const before = plan.slice(Math.max(0, m.index - 100), m.index).split('\n').pop();
  const ids = [...before.matchAll(/C\d\d(?:\s*[–/-]\s*C?\d\d)?/g)];
  if (ids.length) addIds(ids[ids.length - 1][0]);
  const after = plan.slice(m.index, m.index + 25).split('\n')[0].match(/\(\s*C\d\d[^)]*\)/);
  if (after) addIds(after[0]);
}
spoilerIds.delete(hookId);
if (!spoilerIds.size) {
  const last = [...chapters].reverse().find((c) => !endIds.has(c.id) && c.id !== hookId);
  if (last) spoilerIds.add(last.id);
}
const stemSet = (texts) => new Set(texts.flatMap((t) => content(t).map(stem)));
const safeStems = stemSet(chapters.filter((c) => !spoilerIds.has(c.id)).flatMap((c) => byChapter[c.id] ?? []));
const spoilerStems = new Set([...stemSet([...spoilerIds].flatMap((id) => byChapter[id] ?? []))].filter((s) => !safeStems.has(s)));
for (const w of [].concat(a.spoiler ?? []).flatMap((x) => String(x).split(','))) if (w.trim()) spoilerStems.add(stem(w.trim()));
// + word PAIRS only the ending says ("المتحف العراقي": museum and Iraq each appear earlier, together only in the twist)
const pairs = (t) => {
  const c = content(t).map(stem);
  return c.slice(1).map((x, i) => `${c[i]} ${x}`);
};
const safePairs = new Set(chapters.filter((c) => !spoilerIds.has(c.id)).flatMap((c) => (byChapter[c.id] ?? []).flatMap(pairs)));
const spoilerPairs = new Set([...spoilerIds].flatMap((id) => (byChapter[id] ?? []).flatMap(pairs)).filter((p) => !safePairs.has(p)));
const spoils = (s) => [...content(s).map(stem).filter((x) => spoilerStems.has(x)), ...pairs(s).filter((p) => spoilerPairs.has(p))];

// numbers exactly as spoken: every number in our text must be in the transcript, with the same magnitude word after it
const MAG = AR ? /^(مليون|مليار|ألف|الف|آلاف|تريليون|طن|سنة|سنه|دقيقة|دقايق|ساعة|%)/ : /^(million|billion|thousand|trillion|years?|minutes?|hours?|tons?|%)/i;
const numIssues = (s) => {
  const bad = [];
  for (const m of s.matchAll(/(\d[\d,.]*)\s*(\S+)?/g)) {
    const num = m[1].replace(/[.,]$/, '');
    const unit = m[2] && MAG.test(m[2]) ? m[2].match(MAG)[0] : '';
    const re = new RegExp(`(^|[^\\d])${num.replace(/[.,]/g, '[.,]')}${unit ? `\\s*${unit}` : ''}(?!\\d)`);
    if (!re.test(fullText)) bad.push(`${num}${unit ? ' ' + unit : ''}`);
  }
  return bad;
};

// surface forms: the spelling we SHOW (hamza etc.) = the most common spelling in title + script + transcript
const surface = new Map();
for (const w of words(`${TITLE} ${TITLE} ${script} ${fullText}`)) {
  const k = norm(w);
  const m = surface.get(k) ?? new Map();
  m.set(w, (m.get(w) ?? 0) + 1);
  surface.set(k, m);
}
const pretty = (phrase) =>
  !AR ? phrase :
  phrase
    .split(/\s+/)
    .map((w) => {
      const m = surface.get(norm(w));
      return m ? [...m.entries()].sort((x, y) => y[1] - x[1])[0][0] : w;
    })
    .join(' ');

// ---------------------------------------------------------------- seeds
const hookText = (byChapter[hookId] ?? []).join(' ');
const scriptLines = script.replace(/\r/g, '').split('\n').map((l) => l.trim()).filter((l) => l && l !== TITLE);
const scriptParas = script.replace(/\r/g, '').split(/\n\s*\n/).map((p) => p.split('\n').filter((l) => l.trim() && l.trim() !== TITLE).join(' ').trim()).filter(Boolean);
// the hook part of the script: paragraphs until their text stops matching the hook chapter's transcript
const hookStems = stemSet([hookText]);
// (the first paragraph always counts: its opening words can fall before the first timed transcript line)
const hookParas = [];
for (const [i, p] of scriptParas.slice(0, 4).entries()) {
  const c = content(p).map(stem);
  if (i && (!c.length || c.filter((x) => hookStems.has(x)).length / c.length < 0.5)) break;
  hookParas.push(p);
}
const hookSentences = sentences(hookParas.join('\n')).filter((s) => !(AR && LATIN.test(s)));

const titleWords = content(TITLE);
// the topic word: the transcript's most common content word that shares 3 letters with a title word (سرقة, غلطة …)
const freq = new Map();
for (const w of content(fullText)) freq.set(stem(w), (freq.get(stem(w)) ?? 0) + 1);
const tri = (x) => new Set([...Array(Math.max(0, x.length - 2))].map((_, i) => x.slice(i, i + 3)));
const topicStem =
  [...freq.entries()]
    .filter(([s]) => titleWords.some((t) => [...tri(stem(t))].some((g) => tri(s).has(g))))
    .sort((x, y) => y[1] - x[1])[0]?.[0] ?? stem(titleWords[0] ?? TITLE);
const surfaceOfStem = (st) => {
  const c = new Map();
  for (const w of words(fullText)) if (stem(w) === st) c.set(w.replace(/^و(?=ال)/, ''), (c.get(w) ?? 0) + 1);
  return [...c.entries()].sort((x, y) => y[1] - x[1])[0]?.[0] ?? st;
};
const topicWord = surfaceOfStem(topicStem).replace(/^ال/, '');

// story names: content words that repeat but stay inside 1–2 chapters (places, people, objects of one story)
const where = new Map();
for (const [id, ls] of Object.entries(byChapter)) if (!endIds.has(id)) for (const w of content(ls.join(' '))) {
  const s = stem(w);
  if (s.length < 4 || s === topicStem) continue;
  const m = where.get(s) ?? new Map();
  m.set(id, (m.get(id) ?? 0) + 1);
  where.set(s, m);
}
// 1) Arabic video: the script writes names in Latin (London, Heathrow…) and the transcript in Arabic (لندن، هيثرو) —
//    find the Arabic spelling between the same neighbour words. 2) English video: Capitalised words mid-sentence.
const clean = (s) => norm(s).replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
const cleanT = clean(fullText);
const found = new Map(); // name → latin
if (AR) {
  for (const line of scriptLines) {
    const ws = clean(line).split(' ');
    for (let i = 0; i < ws.length; i++) {
      if (!LATIN.test(ws[i]) || (i && LATIN.test(ws[i - 1]))) continue;
      let j = i;
      while (j + 1 < ws.length && LATIN.test(ws[j + 1])) j++;
      const pre = ws.slice(Math.max(0, i - 2), i).filter((w) => !LATIN.test(w));
      const post = ws[j + 1] && !LATIN.test(ws[j + 1]) ? ws[j + 1] : '';
      if (!pre.length && !post) continue;
      const esc = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(`${pre.length ? `(?:^| )${pre.map(esc).join(' ')} ` : '(?:^| )'}((?:[^ ]+ ){0,${j - i}}[^ ]+)${post ? ` ${esc(post)}(?= |$)` : '(?= |$)'}`);
      const m = cleanT.match(re);
      if (m && !LATIN.test(m[1]) && !/\d/.test(m[1]) && !STOP.has(m[1])) found.set(m[1], ws.slice(i, j + 1).join(' '));
    }
  }
} else {
  for (const s of sentences(fullText)) for (const m of s.split(' ').slice(1).join(' ').matchAll(/\b([A-Z][a-z]+(?:\s[A-Z][a-z]+)*)\b/g)) if (!STOP.has(m[1].toLowerCase())) found.set(m[1].toLowerCase(), m[1]);
}
const countIn = (n) => (cleanT.match(new RegExp(`(^| )${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?= |$)`, 'g')) ?? []).length;
const names = [...found.entries()]
  .map(([n, latin]) => ({word: pretty(n), latin, s: stem(n.split(' ').pop()), total: countIn(n)}))
  .filter((n) => n.s !== topicStem && !titleWords.some((t) => stem(t) === n.s));
// fill (Arabic-only scripts): content words that repeat but stay inside ONE story chapter
const freqNames = [...where.entries()]
  .map(([s, m]) => ({s, total: [...m.values()].reduce((x, y) => x + y, 0), chapters: m.size}))
  .filter((n) => n.total >= 3 && n.chapters === 1 && !/\d/.test(n.s) && !titleWords.some((t) => stem(t) === n.s))
  .sort((x, y) => y.total - x.total);
for (const n of freqNames) if (names.length < 8 && !names.some((x) => x.s === n.s)) names.push({...n, word: surfaceOfStem(n.s)});
names.splice(10);
for (const n of names) n.spoiler = content(n.word).some((w) => spoilerStems.has(stem(w)));

const shortTitle = !AR ? TITLE.replace(/[?!.]+$/, '') : titleWords.length > 2 ? words(TITLE).slice(0, 2).join(' ') : TITLE;
const mainSeeds = [...new Set([typed(TITLE), typed(shortTitle), typed(`${words(TITLE)[0]} ${topicWord}`)])].filter((q) => q.split(' ').length >= 2);
const seeds = [
  ...mainSeeds.map((q) => ({q, kind: 'main', w: 1})),
  ...chapters.filter((c) => c.ref !== 'E').map((c) => ({q: typed(c.title ?? ''), kind: 'chapter', w: 0.8})),
  ...names.map((n) => ({q: typed(`${topicWord} ${n.word}`), kind: 'name', w: 0.8, name: n.word, alt: typed(n.word)})),
].filter((s) => s.q && !(AR && LATIN.test(s.q)));
const ALPHA = AR ? 'ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي'.split(' ') : 'abcdefghijklmnopqrstuvwxyz'.split('');
// the alphabet trick on the 2 SHORTEST main seeds (a long seed + a letter returns nothing)
for (const q of [...mainSeeds].sort((x, y) => x.length - y.length).slice(0, 2)) for (const L of ALPHA) seeds.push({q: `${q} ${L}`, kind: 'alphabet', w: 0.6});

// ---------------------------------------------------------------- autocomplete (polite, cached)
const cacheDir = path.join(ROOT, '.cache', 'seo');
fs.mkdirSync(cacheDir, {recursive: true});
const maxReq = +(a['max-requests'] ?? 90);
let sent = 0, cached = 0, failed = 0;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function suggest(q) {
  const f = path.join(cacheDir, crypto.createHash('sha1').update(`${HL}|${q}`).digest('hex') + '.json');
  if (!a.fresh && fs.existsSync(f) && Date.now() - fs.statSync(f).mtimeMs < 7 * 864e5) {
    cached++;
    return JSON.parse(fs.readFileSync(f, 'utf8'));
  }
  if (sent >= maxReq) return null;
  if (sent) await sleep(350);
  sent++;
  const url = `https://suggestqueries.google.com/complete/search?client=firefox&ds=yt&hl=${HL}&ie=utf-8&oe=utf-8&q=${encodeURIComponent(q)}`;
  try {
    const r = await fetch(url, {headers: {'User-Agent': 'Mozilla/5.0 (compatible; seo-pack)'}, signal: AbortSignal.timeout(10000)});
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const cs = r.headers.get('content-type')?.match(/charset=([\w-]+)/i)?.[1] ?? 'utf-8';
    const list = JSON.parse(new TextDecoder(cs).decode(await r.arrayBuffer()))[1] ?? [];
    fs.writeFileSync(f, JSON.stringify(list));
    return list;
  } catch (e) {
    failed++;
    if (failed === 1) console.warn(`autocomplete: ${e.message} (continuing; cached/empty results used)`);
    return null;
  }
}

const vocab = new Set([...stemSet([fullText, TITLE, ...chapters.map((c) => c.title ?? '')])]);
const kw = new Map(); // norm phrase → {phrase, score, hits, seeds:Set, best}
const raw = [];
for (const s of seeds) {
  let list = await suggest(s.q), w = s.w, q = s.q;
  if (list && !list.length && s.alt) [list, w, q] = [await suggest(s.alt), 0.4, s.alt]; // the bare name: weaker signal
  raw.push({seed: q, kind: s.kind, suggestions: list ?? []});
  (list ?? []).forEach((phrase, p) => {
    const k = norm(phrase).replace(/\s+/g, ' ').trim();
    const e = kw.get(k) ?? {phrase, score: 0, hits: 0, seeds: new Set(), best: 99};
    e.score += w * (10 - Math.min(p, 9)) / 10;
    e.hits++;
    e.seeds.add(s.kind);
    e.best = Math.min(e.best, p);
    kw.set(k, e);
  });
}
const titleStems = new Set([...titleWords.map(stem), topicStem]);
const keywords = [...kw.values()]
  .map((e) => {
    const toks = content(e.phrase).map(stem);
    const repeated = new Set(toks).size < toks.length; // "ياهو ياهو" = a song, not our story
    const known = toks.filter((x) => vocab.has(x)).length;
    const core = toks.some((x) => titleStems.has(x)) && known / toks.length >= 0.8; // about THIS video's topic ("احلى غلطه بحياتي" is not)
    const rel = repeated || !toks.length ? 0 : core ? Math.max(0.6, known / toks.length) : toks.length > 1 ? ((known - 1) / (toks.length - 1)) * 0.9 : 0.5;
    const latin = LATIN.test(e.phrase);
    return {phrase: e.phrase, score: +(e.score * (0.3 + 0.7 * rel) * (AR && latin ? 0.3 : 1) * (core ? 1.5 : 1)).toFixed(2), hits: e.hits, best: e.best, relevance: +rel.toFixed(2), core, from: [...e.seeds], latin, spoiler: spoils(e.phrase).length > 0};
  })
  .sort((x, y) => y.score - x.score);
const usable = keywords.filter((k) => !(AR && k.latin) && k.relevance >= 0.5);

// ---------------------------------------------------------------- titles
const fem = AR && /[ةه]$/.test(topicWord);
const cutClause = (s, max) => {
  // longest prefix that ends at a clause break and fits
  const parts = s.replace(/[.!؟?]+$/, '').split(/(?<=[،,])\s*/);
  let out = '';
  for (const p of parts) {
    const next = out ? `${out} ${p}` : p;
    if (len(next.replace(/[،,]$/, '')) > max) break;
    out = next;
  }
  return out.replace(/[،,]\s*$/, '');
};
const FILLER = AR
  ? /^(لو قلت لك إن في|لو قلت لك إن|وإن في|إن في|وإن|إن|والغريب إن|والغريب|والأغرب إن|والأغرب|وبالأخير بنوصل ل|وبالأخير|بالأخير|واليوم بنطلع|اليوم بنطلع)\s*/
  : /^(and |but |so |today we|what if i told you that |if i told you that |the strange thing is that |at the end )\s*/i;
const standalone = new Map();
for (const w of words(`${script} ${fullText}`)) standalone.set(w, (standalone.get(w) ?? 0) + 1);
const strip = (s) => {
  let x = s.trim(), y;
  while ((y = x.replace(FILLER, '')) !== x) x = y;
  // a leading و ("and") goes only when the word without it is a real word of this video (never واحد → احد)
  if (AR) {
    const [w0, ...rest] = x.split(' ');
    const bare = w0?.slice(1);
    if (w0?.startsWith('و') && !STOP.has(norm(w0)) && bare && (bare.startsWith('ال') || (standalone.get(bare) ?? 0) >= 1)) x = [bare, ...rest].join(' ');
  }
  return x;
};
// teasers: short noun phrases that open the hook's clauses
const teasers = [];
for (const s of hookSentences) for (const c of s.split(/[،,]|(?<=\S)\s+و(?=إن)/)) {
  const ws = words(strip(c));
  if (ws.length < 2 || STOP.has(norm(ws[0])) || content(ws.slice(0, 3).join(' ')).length < 2) continue;
  let t = ws.slice(0, 3);
  // never end on a preposition or on a word that opens one ("بحجم", "بخط")
  while (t.length > 2 && (STOP.has(norm(t[t.length - 1])) || (AR && /^[بلك]/.test(t[t.length - 1])))) t.pop();
  const p = t.join(' ');
  if (!spoils(p).length && !numIssues(p).length && !teasers.includes(p)) teasers.push(p);
}
// the hook's own tease of the ending ("…ما تنحسب بالدولار", "أغلى وحدة فيهم سعرها أصغر رقم")
const twistTease = hookSentences
  .filter((s) => (AR ? /بالأخير|الأخيرة|والغريب|والأغرب|أغلى وحدة|أكبر وحدة/ : /in the end|the last one|strangest|the biggest one/i).test(s))
  .map((s) => strip(s).replace(/[.!؟?…]+$/, ''))
  .map((s) => {
    const ws = words(s);
    return ws.slice(0, Math.min(ws.length, 6)).join(' ');
  })
  .filter((s) => !spoils(s).length)[0];
const ladder = hookSentences.find((s) => (AR ? /درجة|سلّم|سلم/ : /step by step|ladder|staircase/i).test(s));
// the first story chapter's biggest spoken value (the bottom step of the ladder)
const firstStory = chapters.find((c) => c.id !== hookId && !endIds.has(c.id));
const values = [...((byChapter[firstStory?.id] ?? []).join(' ').matchAll(AR ? /(\d[\d,.]*)\s+(مليون|مليار|ألف|تريليون)/g : /(\d[\d,.]*)\s+(million|billion|thousand|trillion)/gi))];
const mag = {ألف: 1e3, مليون: 1e6, مليار: 1e9, تريليون: 1e12, thousand: 1e3, million: 1e6, billion: 1e9, trillion: 1e12};
const v1 = values.sort((x, y) => +y[1].replace(/,/g, '') * mag[y[2].toLowerCase()] - +x[1].replace(/,/g, '') * mag[x[2].toLowerCase()])[0];
const sup = usable.filter((k) => k.core).map((k) => pretty(k.phrase)).find((p) => len(p) <= 32 && (AR ? /^(أكبر|أغلى|أخطر|أغرب|أقوى|أكثر|أسوأ|أعظم)\s/ : /^(biggest|most|worst|greatest|largest|strangest)\s/i).test(p)) ?? TITLE;

const cand = [];
const add = (kind, t) => t && cand.push({kind, title: t.replace(/\s+/g, ' ').trim()});
if (AR) {
  add('twist-promise', `${TITLE}… ${fem ? 'والأخيرة ما تتوقعها' : 'والأخير ما تتوقعه'}`);
  if (twistTease) add('hook-tease', `${TITLE}… ${twistTease}`);
  if (v1) add('ladder-number', `${TITLE}: من ${v1[1]} ${v1[2]} لين…؟`);
  const and = (t) => (t.startsWith('و') && !STOP.has(norm(t.split(' ')[0])) && !(standalone.get(t.split(' ')[0].slice(1)) >= 1) ? t : `و${t}`);
  if (teasers[0] && teasers[1]) for (const T of [TITLE, shortTitle]) add('teasers', `${teasers[0]} ${and(teasers[1])}… ${T}`);
  if (teasers[0] && /^(أ|ا)/.test(sup)) add('teaser-question', `وش ${sup}؟ ${teasers[0]}…`);
  if (ladder) add('ladder', cutClause(strip(ladder), 60));
  if (/^(أ|ا)/.test(sup)) add('question', `وش ${sup}؟`);
} else {
  add('twist-promise', `${TITLE}… and the Last One You Won't Expect`);
  if (twistTease) add('hook-tease', `${TITLE}: ${twistTease}`);
  if (v1) add('ladder-number', `${TITLE}: From ${v1[1]} ${v1[2]} to…?`);
  if (teasers[0] && teasers[1]) for (const T of [TITLE, shortTitle]) add('teasers', `${teasers[0]}, ${teasers[1]}… ${T}`);
  if (teasers[0] && sup !== TITLE) add('teaser-question', `What Is the ${sup.replace(/^the /i, '')}? ${teasers[0]}…`);
  if (ladder) add('ladder', cutClause(strip(ladder), 60));
  if (sup !== TITLE) add('question', `What Is the ${sup.replace(/^the /i, '')}?`);
}
const topKw = usable.slice(0, 5).map((k) => content(k.phrase).map(stem));
const checkTitle = (t) => {
  const issues = [];
  const n = len(t);
  if (n > 60) issues.push(`${n} chars > 60`);
  if (AR && LATIN.test(t)) issues.push('Latin letters');
  const sw = sensitive(t);
  if (sw.length) issues.push(`sensitive word: ${sw.join(', ')}`);
  const bad = numIssues(t);
  if (bad.length) issues.push(`number not spoken: ${bad.join(', ')}`);
  const sp = spoils(t);
  if (sp.length) issues.push(`gives away the ending: ${sp.join(', ')}`);
  const first = content(t).slice(0, 4).map(stem);
  const kwNear = topKw.some((k) => k.length && k.filter((x) => first.includes(x)).length >= Math.min(2, k.length)) || first.some((x) => x === topicStem);
  let score = (kwNear ? 3 : 0) + (/[…؟?]/.test(t) ? 2 : 0) + (n >= 35 && n <= 60 ? 2 : n >= 25 ? 1 : 0);
  return {title: t, chars: n, keywordNearStart: kwNear, issues, score: issues.length ? -1 : score};
};
const own = [].concat(a.titles ?? []).flatMap((x) => String(x).split('|')).map((t) => t.trim()).filter(Boolean);
const checked = [...own.map((t) => ({...checkTitle(t), kind: 'yours'})), ...cand.map((c) => ({...checkTitle(c.title), kind: c.kind}))];
const titles = [];
for (const c of checked) {
  if (titles.length >= 5) break;
  if (c.kind !== 'yours' && (c.issues.length || titles.some((x) => x.kind === c.kind || norm(x.title) === norm(c.title)))) continue;
  titles.push(c);
}
if (titles.length < 5 && !titles.some((x) => x.title === TITLE)) titles.push({...checkTitle(TITLE), kind: 'video title'});
const pool = own.length ? titles.filter((t) => t.kind === 'yours' && !t.issues.length) : titles.filter((t) => !t.issues.length);
const rec = [...(pool.length ? pool : titles)].sort((x, y) => y.score - x.score)[0];
if (rec) rec.recommended = true;

// ---------------------------------------------------------------- hashtags (exactly 5, best 3 first) + tags
const tagify = (p) => '#' + pretty(p).replace(/[^\p{L}\p{N}\s]/gu, '').trim().replace(/\s+/g, '_');
const hs = [];
const pushH = (p) => {
  if (!p) return;
  const h = tagify(p);
  if (sensitive(p).length || len(h) < 3 || len(h) > 30 || (AR && LATIN.test(h)) || spoils(p).length || hs.some((x) => norm(x) === norm(h))) return;
  hs.push(h);
};
pushH(usable.find((k) => k.core && words(k.phrase).length <= 3 && !k.spoiler)?.phrase ?? shortTitle);
pushH(topicWord);
// the story name people search most: its best on-topic suggestion ("سرقة اللوفر" beats a bare "باريس")
const nameKw = (n) => keywords.filter((k) => k.relevance >= 0.6 && !k.spoiler && words(k.phrase).length <= 4 && content(k.phrase).map(stem).includes(n.s));
const nameScore = (n) => (nameKw(n).length ? Math.max(...nameKw(n).map((k) => k.score)) + 0.1 * (n.total ?? 0) : 0); // + how often the video says it
const topName = [...names].filter((n) => !n.spoiler && nameScore(n) > 0).sort((x, y) => nameScore(y) - nameScore(x))[0];
pushH(topName && (nameKw(topName).find((k) => k.core && words(k.phrase).length <= 3)?.phrase ?? topName.word));
if (AR) pushH(shortTitle);
pushH(TITLE);
for (const k of usable) if (hs.length < 4 && k.core && words(k.phrase).length <= 3 && !k.spoiler) pushH(k.phrase);
for (const n of names) if (hs.length < 4 && !n.spoiler) pushH(n.word);
const channelTag = AR ? '#ازتيكا' : '#ODDESTORY';
hs.splice(4);
hs.push(channelTag);
const tagCost = (t) => len(t) + (/\s/.test(t) ? 2 : 0); // YouTube counts the quotes around a tag with spaces
const tags = [];
let tagChars = 0;
const pushT = (t) => {
  if (!t) return;
  t = t.replace(/[<>,]/g, '').trim();
  if (!t || sensitive(t).length || len(t) > 100 || /^[\d\s]+$/.test(t) || (AR && LATIN.test(t)) || tags.some((x) => x === t)) return;
  const cost = tagCost(t) + (tags.length ? 1 : 0);
  if (tagChars + cost > 500 || tags.length >= 15) return;
  tags.push(t);
  tagChars += cost;
};
pushT(TITLE);
const coreKw = usable.filter((k) => k.core && !names.some((n) => content(k.phrase).map(stem).includes(n.s)));
for (const k of coreKw.slice(0, 4)) pushT(k.phrase); // the topic as people TYPE it (no hamza etc.)
for (const k of coreKw.slice(0, 2)) pushT(pretty(k.phrase)); // + the written spelling
const ranked = [...names].sort((x, y) => nameScore(y) - nameScore(x));
for (const n of ranked) pushT(nameKw(n)[0]?.phrase); // each story as people search it ("سرقة اللوفر")
for (const n of ranked) if (nameScore(n) > 0) pushT(n.word); // + the bare name in its Arabic spelling
pushT(topicWord);
for (const k of usable) if (k.relevance >= 0.6 && !k.spoiler) pushT(k.phrase);
const researchTags = tags.length;
// thin search data (a topic few people type yet): fill from the video's OWN words — names, the short title, chapter titles
if (tags.length < 12) {
  pushT(shortTitle);
  for (const n of names) if (!n.spoiler) pushT(n.word);
  for (const c of chapters) if (c.id !== hookId && !endIds.has(c.id) && !spoilerIds.has(c.id)) pushT((c.title ?? '').replace(/[؟?]/g, ''));
} // fewer tags beat off-topic ones
// DIRECTOR'S PICK (2026-12-03): autocomplete can drag in off-topic phrases (a game, a film) — the director reviews the
// list once and writes youtube/tags.txt (one per line or comma-separated) / youtube/hashtags.txt; re-runs keep them.
for (const [f, arr, push] of [['tags.txt', tags, pushT], ['hashtags.txt', hs, null]]) {
  const own = read(path.join('youtube', f)).split(/[\n,]+/).map((x) => x.trim()).filter(Boolean);
  if (!own.length) continue;
  arr.length = 0;
  if (push) { tagChars = 0; own.forEach(push); } else own.slice(0, 5).forEach((h) => arr.push(h.startsWith('#') ? h : '#' + h.replace(/\s+/g, '_')));
}

// ---------------------------------------------------------------- description
// THE OPENING = SEO, NEVER THE NARRATION (owner 2026-12-03: "don't repeat what is in the video, specially in the first
// 2 paragraphs — they must be high SEO for search and for YouTube to understand what the video is about").
// The director writes youtube/description-top.md (2 short paragraphs, ~300–600 chars): paragraph 1 = ALWAYS the
// strongest SEO (owner 2026-12-03): the main searched keyword first + the topic + what the viewer learns, in search words;
// paragraph 2 NAMES the subjects (places + countries / people / events). No twist answer, never the narration. Checked below:
// keyword in the first line, no copied narration, the names present, no spoilers / sensitive / Latin / unspoken numbers.
const okLine = (s) => !sensitive(s).length && !(AR && LATIN.test(s)) && !spoils(s).length && !numIssues(s).length;
const topText = read(path.join('youtube', 'description-top.md')).trim();
const PLACEHOLDER = AR ? '[اكتب أول فقرتين للبحث في youtube/description-top.md — مو كلام الفيديو]' : '[write the 2 SEO opening paragraphs in youtube/description-top.md — not the narration]';
const top = topText || PLACEHOLDER;
const topLines = top.split('\n').filter((l) => l.trim());
const line1 = topLines[0] ?? '';
const line2Short = topLines[1] ?? '';
// copied narration: any 5 words in a row that also stand in the transcript or the script
const normW = (s) => s.replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
const spokenGrams = new Set();
for (const src of [tLines.map((l) => l.text).join(' '), script]) { const w = normW(src); for (let i = 0; i + 5 <= w.length; i++) spokenGrams.add(w.slice(i, i + 5).join(' ')); }
const copiedFrom = (s) => { const w = normW(s); for (let i = 0; i + 5 <= w.length; i++) { const g = w.slice(i, i + 5).join(' '); if (spokenGrams.has(g)) return g; } return null; };
let chapterLines = read(path.join('youtube', 'chapters-seo.txt')).trim().split('\n').filter(Boolean);
if (chapterLines.length < 3) chapterLines = read(path.join('youtube', 'chapters.txt')).trim().split('\n').filter(Boolean);
if (!chapterLines.length) {
  const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const marks = [];
  for (const c of chapters) {
    if (!marks.length) marks.push({t: 0, title: c.title ?? c.id});
    else if (c.start - marks[marks.length - 1].t >= 10 && meta.duration - c.start >= 10) marks.push({t: c.start, title: c.title ?? c.id});
  }
  chapterLines = marks.length >= 3 ? marks.map((m) => `${mmss(m.t)} ${m.title}`) : [];
}
const L = AR
  ? {chapters: 'الفصول:', sources: 'المصادر:', src: (i) => `• [المصدر ${i}: اسم المصدر — الرابط]`, cta: 'إذا عجبك المقطع اضغط زر اللايك واشترك في القناة 🔔'}
  : {chapters: 'Chapters:', sources: 'Sources:', src: (i) => `• [Source ${i}: name — link]`, cta: 'If you enjoyed it, like and subscribe 🔔'};
const description = [top, '', ...(chapterLines.length ? [L.chapters, ...chapterLines, ''] : []), L.sources, L.src(1), L.src(2), L.src(3), '', L.cta, '', hs.slice(0, 3).join(' ')].join('\n');
const descIssues = [];
if (!topText) descIssues.push('no youtube/description-top.md — write the 2 SEO opening paragraphs (keyword first, name the places/people, never the narration)');
else {
  const cp = copiedFrom(top);
  if (cp) descIssues.push(`the opening copies the narration («${cp}…») — rewrite it in search words`);
  const kw = usable[0]?.phrase ?? TITLE;
  const first = normW(line1).join(' ');
  if (!normW(kw).every((w) => first.includes(w.slice(0, Math.max(3, w.length - 2))))) descIssues.push(`the first line should contain the main searched keyword «${kw}»`);
  const nm = names.filter((n) => !n.spoiler).map((n) => n.word);
  const missing = nm.filter((w) => !normW(top).join(' ').includes(normW(w).join(' ')));
  if (nm.length && missing.length > nm.length / 2) descIssues.push(`the opening names too few of the video's subjects (missing: ${missing.slice(0, 6).join('، ')})`);
  for (const l of topLines) if (!okLine(l)) { const why = [...sensitive(l).map((w) => `sensitive word ${w}`), ...spoils(l).map((w) => `gives away the ending: ${w}`), ...(AR && LATIN.test(l) ? ['Latin letters'] : []), ...numIssues(l).map((n) => `number not spoken: ${n}`)]; descIssues.push(`opening line «${l.slice(0, 40)}…»: ${why.join('; ')}`); }
}
for (const c of chapterLines) if (!read(path.join('youtube', 'chapters-seo.txt')).trim()) { descIssues.push('chapters use the video\'s own titles — write youtube/chapters-seo.txt with SEARCHABLE names (place + country / person / event)'); break; }
for (const c of chapterLines) { const sw = sensitive(c); if (sw.length) descIssues.push(`chapter line has a sensitive word (${sw.join(', ')}): «${c}» — rename that chapter`); }
if (AR && LATIN.test(description.replace(/https?:\/\/\S+/g, ''))) descIssues.push('Latin letters outside source links');
const dn = numIssues(description.split(L.chapters)[0]);
if (dn.length) descIssues.push(`number not spoken: ${dn.join(', ')}`);
if (len(description) > 5000) descIssues.push(`${len(description)} chars > 5000`);

// ---------------------------------------------------------------- write
const res = {
  slug,
  lang: meta.lang ?? 'en',
  made: new Date().toISOString(),
  requests: {sent, cached, failed},
  topicWord,
  spoiler: {chapters: [...spoilerIds], words: [...spoilerStems].slice(0, 60)},
  names: names.map((n) => ({word: n.word, from: n.latin ?? null, count: n.total, spoiler: n.spoiler})),
  titles,
  descriptionFirstLines: [line1, line2Short],
  description,
  descriptionIssues: descIssues,
  tags,
  tagsChars: tagChars,
  hashtags: hs,
  keywords: keywords.slice(0, 80),
  raw,
};
fs.writeFileSync(path.join(outDir, 'seo.json'), JSON.stringify(res, null, 1));
const md = [
  `# SEO pack: ${TITLE}`,
  '',
  `Made by \`node tools/seo-pack.mjs\` from YouTube autocomplete (${sent} requests, ${cached} cached${failed ? `, ${failed} failed` : ''}) and this video's own transcript. Nothing here is invented: titles and description lines are built from spoken phrases + searched keywords. Edit freely; re-check your own titles with \`--titles "a|b"\`.`,
  '',
  '## Titles (≤ 60 characters)',
  '',
  ...(titles.length < 5 ? [`Only ${titles.length} built title(s) passed the checks for this video. Write your own and check them: \`node tools/seo-pack.mjs --slug ${slug} --titles "a|b|c"\``, ''] : []),
  ...titles.map((t, i) => `${i + 1}. ${t.recommended ? '**' : ''}${t.title}${t.recommended ? '** ← recommended' : ''} · ${t.chars} chars${t.keywordNearStart ? ' · keyword at the start' : ''}${t.issues.length ? ` · ⚠ ${t.issues.join('; ')}` : ''}`),
  '',
  '## Description (paste into YouTube)',
  '',
  'The first 2 lines are what search and the "show more" preview read. Fill the SOURCES lines yourself (never invented).',
  ...(descIssues.length ? ['', `⚠ ${descIssues.join('; ')}`] : []),
  '',
  '```text',
  description,
  '```',
  '',
  `## Tags (${tags.length} tags, ${tagChars}/500 characters${researchTags < tags.length ? ` · ${researchTags} from search data, ${tags.length - researchTags} from the video's own words (thin search data)` : ""})`,
  '',
  '```text',
  tags.join(', '),
  '```',
  '',
  '## Hashtags (5 — the first 3 show above the title, they are already at the end of the description)',
  '',
  hs.join(' '),
  '',
  '## Keyword research (top 25 of seo.json)',
  '',
  '| # | search phrase | score | seen | best position |',
  '|---|---|---|---|---|',
  ...keywords.slice(0, 25).map((k, i) => `| ${i + 1} | ${k.phrase}${k.spoiler ? ' (ending)' : ''}${k.relevance < 0.5 ? ' (off-topic)' : ''} | ${k.score} | ${k.hits} | ${k.best + 1} |`),
  '',
  `Kept out of titles/hashtags/description (they give away the ending, chapters ${[...spoilerIds].join(', ')}): ${[...spoilerStems].slice(0, 15).join('، ') || '—'}`,
  '',
].join('\n');
fs.writeFileSync(path.join(outDir, 'seo.md'), md);

console.log(`seo pack → videos/${slug}/youtube/seo.md (+ seo.json): ${keywords.length} keywords from ${raw.length} searches (${sent} sent, ${cached} cached${failed ? `, ${failed} failed` : ''})`);
console.log(`titles: ${titles.length} (recommended: ${rec?.title ?? '—'})${titles.some((t) => t.issues.length) ? ' · ⚠ some titles have issues' : ''}`);
console.log(`tags: ${tags.length} (${tagChars}/500 chars) · hashtags: ${hs.join(' ')}${descIssues.length ? ` · ⚠ description: ${descIssues.join('; ')}` : ''}`);
