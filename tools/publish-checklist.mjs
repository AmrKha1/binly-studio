// PUBLISH CHECKLIST (owner 2026-12-02): ONE file with everything to paste/set in YouTube Studio, in upload order, so
// nothing is forgotten — for the long video AND each hook Short. Run LAST (after upload-pack + seo-pack + the Shorts):
//   node tools/publish-checklist.mjs [--slug s] [--title "chosen title"]   → videos/<slug>/youtube/CHECKLIST.md
// Reads: video.json · youtube/seo.json (title/description/tags/hashtags) · youtube/sources.md (real sources replace the
// placeholders) · youtube/thumbnail*.jpg · youtube/captions.srt · output/*.mp4 · shorts/short-N.json.
// Every text it writes is checked against library/censor-words.json (violent words never reach the YouTube text).
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {ROOT, args} from './lib/render.mjs';
import {loadList, matchWord} from './lib/censor.mjs';

const a = args();
const slug = a.slug ?? fs.readFileSync(path.join(ROOT, 'src', 'active.ts'), 'utf8').match(/videos\/([^']+)'/)?.[1];
const vdir = path.join(ROOT, 'videos', slug), ydir = path.join(vdir, 'youtube');
const rd = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '');
const js = (f) => { try { return JSON.parse(rd(f)); } catch { return null; } };
const meta = js(path.join(vdir, 'video.json')) ?? {};
const AR = (meta.lang ?? 'en') === 'ar';
const seo = js(path.join(ydir, 'seo.json'));
if (!seo) { console.log('no youtube/seo.json yet — run node tools/upload-pack.mjs and node tools/seo-pack.mjs first'); process.exit(1); }
const list = loadList(ROOT);
const sens = (s) => [...new Set(String(s ?? '').split(/[\s،,.;:!?؟…"«»“”()\[\]\-–—/_#]+/).filter((w) => w && matchWord(w, list)))];
const warn = [];
const mb = (f) => fs.statSync(f).size / 1048576;
const probe = (f) => { const r = spawnSync(process.env.FFPROBE ?? 'ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,r_frame_rate', '-show_entries', 'format=duration', '-of', 'json', f], {encoding: 'utf8'}); try { const j = JSON.parse(r.stdout); return {w: j.streams[0].width, h: j.streams[0].height, fps: eval(j.streams[0].r_frame_rate), dur: +j.format.duration}; } catch { return null; } }; // eslint-disable-line no-eval
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;

// ---------- the long video's text
const title = a.title ?? seo.titles?.find((t) => t.recommended)?.title ?? seo.titles?.[0]?.title ?? meta.title ?? slug;
let description = seo.description ?? '';
const sources = rd(path.join(ydir, 'sources.md')).trim();
if (sources) description = description.replace(/(المصادر:|Sources:)\n(•[^\n]*\n?)+/, sources.endsWith('\n') ? sources : sources + '\n');
const tags = (seo.tags ?? []).filter((t) => !sens(t).length);
const hashtags = (seo.hashtags ?? []).filter((h) => !sens(h).length);
for (const [what, s] of [['title', title], ['description', description], ['tags', tags.join(', ')]]) { const w = sens(s); if (w.length) warn.push(`sensitive word in the ${what}: ${w.join(', ')} — change it before publishing`); }
if (/description-top\.md/.test(description)) warn.push('the description has no SEO opening yet — write youtube/description-top.md (2 paragraphs: main keyword first, name the places/people, never the narration) and run node tools/seo-pack.mjs again');
if (/\[(المصدر|Source) \d/.test(description)) warn.push('the description still has source PLACEHOLDERS — add youtube/sources.md (real links) and run again, or delete the lines');

// ---------- files
const out = path.join(vdir, 'output');
// the master: output/<slug>.mp4, or (renamed for the upload) the biggest .mp4 that is not a Short or a preview
const master = (() => {
  const std = path.join(out, `${slug}.mp4`);
  if (fs.existsSync(std) || !fs.existsSync(out)) return std;
  const c = fs.readdirSync(out).filter((f) => /\.mp4$/i.test(f) && !/-short-|-part-|preview/i.test(f)).map((f) => path.join(out, f)).sort((x, y) => fs.statSync(y).size - fs.statSync(x).size);
  return c[0] ?? std;
})();
const mInfo = fs.existsSync(master) ? probe(master) : null;
if (!mInfo) warn.push(`no final video at output/${slug}.mp4`);
else if (mInfo.h < 1440 || Math.round(mInfo.fps) !== 60) warn.push(`the master is ${mInfo.w}×${mInfo.h} @ ${Math.round(mInfo.fps)} fps — the standard is 2560×1440 60`);
const thumbs = fs.existsSync(ydir) ? fs.readdirSync(ydir).filter((f) => /^thumbnail.*\.(jpe?g|png)$/i.test(f)) : [];
if (!thumbs.length) warn.push('no thumbnail in youtube/ (thumbnail*.jpg) — make one (references/thumbnails/README.md)');
for (const t of thumbs) { const s = mb(path.join(ydir, t)); if (s > 2) warn.push(`${t} is ${s.toFixed(1)} MB — YouTube's limit is 2 MB`); }
const captions = fs.existsSync(path.join(ydir, 'captions.srt'));
if (!captions) warn.push('no youtube/captions.srt — run node tools/upload-pack.mjs');
const tail = +(meta.endScreen ?? meta.tail ?? 0);
// owner 2026-11-12: the video ends on the yellow CTA, 5 s after the last word (no long end screen) — YouTube's end-screen
// elements need at least 5 s, so only warn below that
if (tail < 5) warn.push(`only ${tail} s after the voice — YouTube's end-screen elements need at least 5 s (video.json "tail": 5)`);

// ---------- the Shorts
const shorts = [];
const sdir = path.join(vdir, 'shorts');
if (fs.existsSync(sdir)) for (const f of fs.readdirSync(sdir).filter((x) => /^short-\d+\.json$/.test(x)).sort()) {
  const id = f.match(/\d+/)[0];
  const p = js(path.join(sdir, f));
  const file = path.join(out, `${slug}-short-${id}.mp4`);
  let heard = (p.words ?? []).filter((w) => w.s >= p.from - 0.05 && w.s < (p.audioTo ?? p.to)); // words that START inside the Short
  if (p.audioTo) { const k = heard.reduce((j, w, i) => (/[.!؟?…]["”»']?$/.test(w.w) && w.e <= p.audioTo + 0.1 ? i : j), -1); if (k >= 0) heard = heard.slice(0, k + 1); } // same cut as the Short's subtitles
  const words = heard.map((w) => w.w);
  const sents = words.join(' ').split(/(?<=[.؟?!…])\s+/).filter(Boolean);
  // the story's first line + the Short's OWN open question (docs/SHORTS.md: the reason to tap through to the full video)
  const question = /[؟?]$/.test(sents[sents.length - 1] ?? '') ? sents[sents.length - 1] : (AR ? 'وش صار بعدها؟' : 'What happened next?');
  const first = `${sents.slice(0, 2).join(' ')} … ${question}`;
  // SEO TEXT PER SHORT (owner 2026-12-03, the same rule as the long video): the director writes youtube/short-N.json
  // {title, top, hashtags, tags} — title = the searched name of the story + the curiosity; top = paragraph 1 the
  // strongest SEO (place + country + what it is, the words people type), paragraph 2 the hook + the Short's open
  // question; never the narration, never the answer. Without the file the old narration-based text is used (warned).
  const own = js(path.join(ydir, `short-${id}.json`));
  const CTA = AR ? 'القصة كاملة في الفيديو الكامل على القناة 👆' : 'The full story is in the full video on the channel 👆';
  const chan = AR ? '#ازتيكا' : '#ODDESTORY';
  let sTitle, sDesc, sTagList = [];
  if (own?.top) {
    sTitle = (own.title ?? (p.title ?? []).join(' ')).replace(/\s+/g, ' ').trim();
    sDesc = `${own.top.trim()}\n${CTA}\n\n${['#shorts', ...(own.hashtags ?? []).slice(0, 3), chan].join(' ')}`;
    sTagList = own.tags ?? [];
    const w5 = (s) => s.replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    const said = new Set(); const sw = w5(words.join(' ')); for (let i = 0; i + 5 <= sw.length; i++) said.add(sw.slice(i, i + 5).join(' '));
    const tw = w5(own.top); for (let i = 0; i + 5 <= tw.length; i++) if (said.has(tw.slice(i, i + 5).join(' '))) { warn.push(`Short ${id}: the description copies the narration («${tw.slice(i, i + 5).join(' ')}») — write it in search words`); break; }
    if ([...sTitle].length > 100) warn.push(`Short ${id}: title over 100 characters`);
    if (sTagList.join(', ').length > 500) warn.push(`Short ${id}: tags over 500 characters`);
  } else {
    sTitle = `${(p.title ?? []).join(' ')}`.replace(/\s+/g, ' ').trim();
    const sTags = hashtags.filter((h) => !/ازتيكا|ODDESTORY/i.test(h)).slice(0, 2); // topic-level tags (a story name may belong to another Short)
    sDesc = `${first}\n${CTA}\n\n#shorts ${sTags.join(' ')} ${chan}`.trim();
    warn.push(`Short ${id}: no youtube/short-${id}.json — its text is the narration; write the SEO title/description/tags (same rule as the long video)`);
  }
  if (sens(sTitle + ' ' + sDesc + ' ' + sTagList.join(' ')).length) warn.push(`Short ${id}: sensitive word in its text (${sens(sTitle + ' ' + sDesc + ' ' + sTagList.join(' ')).join(', ')})`);
  shorts.push({id, file: fs.existsSync(file) ? path.relative(vdir, file) : null, info: fs.existsSync(file) ? probe(file) : null, title: sTitle, desc: sDesc, tags: sTagList, span: `${mmss(p.from)}–${mmss(p.to)}`});
  if (!fs.existsSync(file)) warn.push(`Short ${id} is not rendered yet (node tools/short.mjs render --id ${id})`);
}

// ---------- the checklist
const code = (s) => '```text\n' + s.trim() + '\n```';
const box = (s) => `- [ ] ${s}`;
const L = [];
L.push(`# Publish checklist — ${slug}`, '', `Made by \`node tools/publish-checklist.mjs\` on ${new Date().toISOString().slice(0, 10)}. Tick each box in YouTube Studio, top to bottom.`, '');
if (warn.length) L.push('## ⚠ Fix before publishing', ...warn.map((w) => `- ${w}`), '');
L.push('## 1 · Upload (keep it PRIVATE)');
L.push(box(`Upload \`output/${path.basename(master)}\`${mInfo ? ` (${mInfo.w}×${mInfo.h} ${Math.round(mInfo.fps)} fps, ${mmss(mInfo.dur)}, ${(mb(master) / 1024).toFixed(2)} GB)` : ''} — leave it **Private** until HD processing is done`));
L.push('', '## 2 · Details', box('**Title**'), code(title), box('**Description**'), code(description), box('**Thumbnail** — main: ' + (thumbs[0] ? `\`youtube/${thumbs[0]}\`` : '(none yet)') + (thumbs.length > 1 ? ` · also: ${thumbs.slice(1).map((t) => `\`${t}\``).join(', ')} → put one in **A/B Testing** (Test & compare)` : '')));
L.push(box('**Playlist** — add it to the playlist of its series (or make one: playlists autoplay the next video)'));
L.push(box('**Audience** — No, it is not made for kids'));
L.push('', '## 3 · Show more', box('**Altered or synthetic content** — "No" for our illustrated style. Say **Yes** only if a picture looks like a REAL photo/film of a real person, place or event (YouTube requires it then)'));
L.push(box(`**Tags** (${tags.join(', ').length} chars)`), code(tags.join(', ')));
L.push(box(`**Language** — ${AR ? 'Arabic' : 'English'} · **Caption certification** — none`));
L.push(box('**Category** — Education · **Type** — None · leave "Problems" empty'));
L.push(box('**Comments** — on, "Hold potentially inappropriate comments for review"'), box('**Remixing** — allow video and audio remixing'));
L.push('', '## 4 · Video elements');
L.push(box(captions ? `**Subtitles** — upload \`youtube/captions.srt\` as ${AR ? 'Arabic' : 'English'}` : '**Subtitles** — (no captions.srt yet)'));
L.push(box(`**End screen** — the last ${tail || '?'} s: Subscribe + "Best for viewer" video (+ a playlist when there is one)`));
L.push(box('**Cards** — when the story mentions a topic of another video of ours, add a card there'));
L.push('', '## 5 · Before it goes public', box('Open the video link (signed in) → ⚙ → Quality: **1440p60** must be in the list (HD processing done)'), box('Visibility → **Schedule** ≈ 9 PM Saudi time (Thu/Fri evening is the Gulf weekend) — or publish by hand then'));
L.push('', '## 6 · Right after it goes public', box('**Pinned comment**:'), code(AR ? 'أي قصة صدمتك أكثر؟ 👇' : 'Which story shocked you the most? 👇'), box('Reply to the first comments in the first hour'));
if (shorts.length) {
  L.push('', '## 7 · The Shorts (one per day or two, AFTER the long video)');
  for (const s of shorts) {
    L.push('', `### Short ${s.id} — ${s.span} of the long video`);
    L.push(box(s.file ? `Upload \`${s.file}\`${s.info ? ` (${s.info.w}×${s.info.h}, ${s.info.dur.toFixed(1)} s)` : ''}` : 'render it first'));
    L.push(box('**Title** (≤ 100 chars)'), code(s.title), box('**Description**'), code(s.desc));
    if (s.tags.length) L.push(box(`**Tags** (${s.tags.join(', ').length} chars)`), code(s.tags.join(', ')));
    L.push(box('**Related video** → the long video (this is what sends Short viewers to it)'), box('Schedule it 1–2 days after the previous one, evening Saudi time'));
  }
}
fs.mkdirSync(ydir, {recursive: true});
fs.writeFileSync(path.join(ydir, 'CHECKLIST.md'), L.join('\n') + '\n');
console.log(`publish checklist → videos/${slug}/youtube/CHECKLIST.md (${shorts.length} Short(s), ${thumbs.length} thumbnail(s))${warn.length ? `\n⚠ ${warn.length} thing(s) to fix:\n  ` + warn.join('\n  ') : ' · nothing to fix'}`);
