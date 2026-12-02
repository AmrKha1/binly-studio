// THE HOOK SHORT (owner 2026-11-12): ONE vertical Short per long video that makes viewers want the long one (the
// director recommends 1; if a second moment is truly as strong, he says so and the owner decides).
//   node tools/short.mjs make   [--slug s] --from 12.4 --to 51.0 --title "سطر أبيض|السطر الذهبي" [--id 1] [--freeze 3.5]
//   node tools/short.mjs preview [--slug s] [--id 1] [--at 2,10,20]     → .cache/short/ stills (local, no render)
//   (short JSON extras: holdAt = picture holds an earlier long-video time; audioTo = sound stops here, picture runs to `to`)
//   node tools/short.mjs render  [--slug s] [--id 1] [--master file.mp4]  → videos/<slug>/output/<slug>-short-<id>.mp4
// The Short = src/short/Short.tsx: the hook title pinned on top, the long video's moment (sharp) over the same moment
// blurred, word-by-word subtitles (the spoken word lights up gold), the red «الفيديو الكامل في القناة» pill pinned
// near the bottom; then the last frame FREEZES `freeze` s while the owner's outro voice (library/vo/short-outro.*)
// says the pill's words. Pick the moment: it hooks in its first 2 s, stands alone, and STOPS BEFORE THE ANSWER.
// Length follows the story (owner 2026-11-21): good context + a whole story matter more than a short clip.
// Privacy: the props (with the spoken words) live in videos/<slug>/shorts/ (git-ignored) and reach the cloud SEALED.
// The picture renders in the cloud (short.yml); the sound comes from the long video's own master (already mixed and
// −14 LUFS) + the outro voice, joined and mastered here. Publish the Short AFTER the long video and link it to it.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {ROOT, args} from './lib/render.mjs';
import {gh, sh} from './lib/sys.mjs';
import {dispatch, wait} from './lib/gha.mjs';
import {loadList as censorLoad, matchWord as censorMatch} from './lib/censor.mjs';

const a = args();
const cmd = a._[0];
const slug = a.slug ?? fs.readFileSync(path.join(ROOT, 'src', 'active.ts'), 'utf8').match(/videos\/([^']+)'/)?.[1];
const id = String(a.id ?? '1');
const vdir = path.join(ROOT, 'videos', slug);
const sfile = path.join(vdir, 'shorts', `short-${id}.json`);
const FF = process.env.FFMPEG ?? 'ffmpeg';
const ff = (args_) => { const r = spawnSync(FF, ['-hide_banner', '-loglevel', 'error', '-y', ...args_], {encoding: 'utf8', maxBuffer: 1 << 26}); if (r.status !== 0) throw new Error(`ffmpeg failed: ${r.stderr}`); return r; };

if (cmd === 'make') {
  const from = +a.from, to = +a.to;
  if (!(to > from)) { console.log('usage: make --from <s> --to <s> --title "white line|gold line"'); process.exit(1); }
  const title = String(a.title ?? '').split('|').map((x) => x.trim());
  if (title.length !== 2 || !title[0] || !title[1]) { console.log('--title needs two lines: "white line|gold line"'); process.exit(1); }
  // names the speech recogniser wrote in Latin ("Antwerp،") → their Arabic spelling (youtube/seo.json names: from → word)
  const nameMap = (() => { try { return Object.fromEntries((JSON.parse(fs.readFileSync(path.join(vdir, 'youtube', 'seo.json'), 'utf8')).names ?? []).filter((n) => n.from && n.word).map((n) => [n.from.toLowerCase(), n.word])); } catch { return {}; } })();
  const arName = (w) => w.replace(/[A-Za-z][A-Za-z'’-]*/g, (m) => nameMap[m.toLowerCase()] ?? m);
  const words = JSON.parse(fs.readFileSync(path.join(vdir, 'timing', 'words.json'), 'utf8')).filter((w) => w.e > from && w.s < to).map((w) => ({w: arName(censorMatch(w.w, censorLoad(ROOT))?.masked ?? w.w), s: w.s, e: w.e})); // sensitive words masked (tools/censor.mjs), Latin names → Arabic
  fs.mkdirSync(path.dirname(sfile), {recursive: true});
  // the freeze (owner 2026-11-30): the outro voice starts 0.5 s into it, and the picture HOLDS 3 full seconds after the
  // voice ends (time for the viewer to act) → freeze = 0.5 + outro length + 3.0 (round up to the frame)
  const outroFile = ['wav', 'mp3', 'm4a', 'flac'].map((e) => path.join(ROOT, 'library', 'vo', `short-outro.${e}`)).find((f) => fs.existsSync(f));
  const outroLen = outroFile ? Number(spawnSync(process.env.FFPROBE ?? 'ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', outroFile], {encoding: 'utf8'}).stdout.trim()) || 0 : 0;
  const freeze = a.freeze !== undefined ? +a.freeze : Math.ceil((0.5 + outroLen + 3.0) * 60) / 60;
  // --audioTo s: the sound stops there (in the silence after the last sentence) while the picture runs on to `to`
  // --holdAt s: the picture holds this earlier moment through the end (e.g. before a chapter wipe)
  fs.writeFileSync(sfile, JSON.stringify({from, to, title, words, freeze: +freeze.toFixed(3), ...(a.audioTo ? {audioTo: +a.audioTo} : {}), ...(a.holdAt ? {holdAt: +a.holdAt} : {})}, null, 1));
  console.log(`short ${id}: ${from}–${to} s (${(to - from).toFixed(1)} s + ${freeze.toFixed(2)} s freeze: 0.5 s + outro ${outroLen.toFixed(2)} s + 3 s hold) · ${words.length} words · videos/${slug}/shorts/short-${id}.json`);
} else if (cmd === 'check') {
  // THE SHORTS CHECK (owner 2026-12-02, docs/SHORTS.md): every Short of the video against the rules that make it hook,
  // hold and send viewers to the full video. Prints OK / WARN per rule; the director fixes WARNs (or decides with reason).
  const all = JSON.parse(fs.readFileSync(path.join(vdir, 'timing', 'words.json'), 'utf8'));
  const ends = (w) => /[.؟?!…]["”»']?$/.test(w ?? '');
  const meta = JSON.parse(fs.readFileSync(path.join(vdir, 'video.json'), 'utf8'));
  const seo = (() => { try { return JSON.parse(fs.readFileSync(path.join(vdir, 'youtube', 'seo.json'), 'utf8')); } catch { return {}; } })();
  const names = (seo.names ?? []).map((n) => n.word).filter(Boolean);
  const MONTHS = /يناير|فبراير|مارس|أبريل|ابريل|مايو|يونيو|يوليو|أغسطس|اغسطس|سبتمبر|أكتوبر|اكتوبر|نوفمبر|ديسمبر|January|February|March|April|May|June|July|August|September|October|November|December/;
  const hookEnd = (() => { try { const ch = JSON.parse(fs.readFileSync(path.join(vdir, 'chapters.json'), 'utf8')); return (ch.chapters ?? ch)[0]?.end ?? 40; } catch { return 40; } })();
  // the long video's hook: its words + the script's opening (the speech recogniser can drop the first seconds)
  const scriptHead = (() => { try { const s = fs.readFileSync(path.join(vdir, 'script.txt'), 'utf8'); return s.slice(0, Math.max(400, all.filter((w) => w.s < hookEnd).map((w) => w.w).join(' ').length)); } catch { return ''; } })();
  const hookText = all.filter((w) => w.s < hookEnd).map((w) => w.w).join(' ') + ' ' + scriptHead;
  const stemOf = (w) => w.replace(/[^\p{L}\p{N}]/gu, '').replace(/^(و|ف)?(ال)?/, '');
  const freq = new Map();
  for (const w of all) { const k = stemOf(w.w); freq.set(k, (freq.get(k) ?? 0) + 1); }
  const files = fs.readdirSync(path.dirname(sfile)).filter((f) => /^short-\d+\.json$/.test(f)).sort();
  if (!files.length) { console.log('no Shorts yet (node tools/short.mjs make …)'); process.exit(0); }
  const spans = [];
  let warns = 0;
  for (const f of files) {
    const p = JSON.parse(fs.readFileSync(path.join(path.dirname(sfile), f), 'utf8'));
    const out = [];
    const ok = (s) => out.push(`  OK    ${s}`);
    const wn = (s) => { out.push(`  WARN  ${s}`); warns++; };
    // the Short's OWN words (names in Arabic, sensitive words masked) that start inside it and are heard
    const inside = (p.words ?? []).filter((w) => w.s >= p.from - 0.05 && w.e <= (p.audioTo ?? p.to) + 0.05);
    const before = all.filter((w) => w.s < p.from - 0.05).pop(); // the last word that STARTS before the cut
    const text = inside.map((w) => w.w).join(' ');
    const sents = text.split(/(?<=[.؟?!…])\s+/).filter(Boolean);
    const dur = (p.audioTo ?? p.to) - p.from;
    // 1 the cut
    if (!before || ends(before.w)) ok('starts on a new sentence'); else wn(`starts mid-sentence (after «${before.w}») — move "from" to the start of a sentence`);
    const latin = (p.words ?? []).map((w) => w.w).filter((w) => /[A-Za-z]/.test(w));
    if (meta.lang === 'ar' && latin.length) wn(`Latin letters in the subtitles (${latin.join(', ')}) — an Arabic Short shows Arabic only: fix the word in the Short's json`);
    if (ends(inside[inside.length - 1]?.w)) ok('ends on a full sentence'); else wn(`ends mid-sentence («${inside[inside.length - 1]?.w}») — end on a sentence (or set audioTo)`);
    if (dur >= 20 && dur <= 65) ok(`length ${dur.toFixed(1)} s (+ freeze)`); else wn(`length ${dur.toFixed(1)} s — aim for 20–65 s: a whole story, nothing more`);
    // 2 the first seconds: place + time (owner rule 2026-11-29) and the promise on top
    const first = sents.slice(0, 2).join(' ');
    const where = names.some((n) => first.includes(n)) || /،/.test(sents[0] ?? '');
    const when = /\b(1[0-9]{3}|20[0-9]{2})\b/.test(first) || MONTHS.test(first);
    if (where && when) ok(`opens with place + time: «${sents[0]}»`);
    else if (where || when) ok(`opens with ${where ? 'the place' : 'the time'}: «${sents[0]}» (place AND time is stronger)`);
    else wn(`the first sentence has no place/time: «${sents[0]}» — start where the story starts («بوسطن، 1990…»)`);
    const [t1 = '', t2 = ''] = p.title ?? [];
    if ([...t1].length <= 26 && [...t2].length <= 26 && t1 && t2) ok(`title on top: «${t1}» / «${t2}»`); else wn(`title lines should be 2 × ≤ 26 chars (now «${t1}» / «${t2}»)`);
    // 3 the end: stop BEFORE the answer
    const last = sents[sents.length - 1] ?? '';
    if (/[؟?]$/.test(last)) ok(`ends on a question: «${last}»`);
    else out.push(`  LOOK  ends on: «${last}» — is the answer still unknown here? (the reason to watch the full video)`);
    if (p.holdAt || p.audioTo) ok(`freeze frame chosen${p.holdAt ? ` (holdAt ${p.holdAt})` : ''}${p.audioTo ? ` (audioTo ${p.audioTo})` : ''}`);
    else out.push('  LOOK  freeze frame = the last frame — check it in preview (not a wipe/transition; holdAt/audioTo if needed)');
    // 4 the link to the full video: the long video's hook should tease this story (YouTube: pay the Short's hook off early)
    // story-specific WORD PAIRS shared with the hook ("بخط اليد", "ساندويتش سلامي"): a pair with at least one word that is
    // rare in the whole video (≤ 8 times — "أكبر/سرقة/تاريخ" are everywhere)
    const toks = (s) => s.split(/\s+/).map(stemOf).filter(Boolean);
    const hookPairs = new Set(toks(hookText).map((x, i, arr) => (i ? `${arr[i - 1]} ${x}` : '')).filter(Boolean));
    const tt = toks(text);
    const rare = (x, n) => x.length >= 4 && (freq.get(x) ?? 0) <= n;
    const teased = [...new Set(tt.map((x, i) => (i ? `${tt[i - 1]} ${x}` : '')).filter((pr) => pr && hookPairs.has(pr) && pr.split(' ').every((x) => x.length >= 3) && pr.split(' ').some((x) => rare(x, 6))))];
    // + a rare single word (a name, an object) that the hook also says
    const hookToks = new Set(toks(hookText));
    for (const k of new Set(tt)) if (k.length >= 5 && rare(k, 4) && hookToks.has(k)) teased.push(k);
    if (teased.length) ok(`the long video's hook teases it («${teased.slice(0, 3).join('»، «')}»)`);
    else out.push('  LOOK  the long video\'s hook does not mention this story — a Short viewer who taps "Related video" waits until it comes');
    for (const s of spans) if (p.from < s.to && s.from < p.to) wn(`overlaps ${s.f} — every Short is a DIFFERENT story`);
    spans.push({f, from: p.from, to: p.to});
    console.log(`${f.replace('.json', '')}  ${p.from}–${p.to} s`);
    out.forEach((l) => console.log(l));
  }
  console.log(warns ? `\n${warns} WARN(s) — fix them, or keep with a reason` : '\nall Shorts pass the checks (LOOK lines = your judgment)');
} else if (cmd === 'preview') {
  const at = String(a.at ?? '1,6,12').split(',');
  const r = spawnSync(process.execPath, [path.join(ROOT, 'tools', 'still.mjs'), '--comp', 'Short', '--props', fs.readFileSync(sfile, 'utf8'), '--at', at.join(','), '--scale', '0.5', '--out', path.join(ROOT, '.cache', 'short')], {stdio: 'inherit'});
  process.exit(r.status ?? 0);
} else if (cmd === 'render') {
  const p = JSON.parse(fs.readFileSync(sfile, 'utf8'));
  // the long video's master (mixed + mastered): --master, else the newest render in videos/<slug>/output/
  const outDir = path.join(vdir, 'output');
  const master = a.master ?? fs.readdirSync(outDir).filter((f) => f.endsWith('.mp4') && !f.includes('short')).map((f) => path.join(outDir, f)).sort((x, y) => fs.statSync(y).mtimeMs - fs.statSync(x).mtimeMs)[0];
  if (!master) { console.log('STOP: no rendered long video in videos/<slug>/output/ — the Short takes its sound from it'); process.exit(1); }
  // 1) the props go to the cloud SEALED (release vo-<slug>, asset short-<id>.enc)
  const {sealKey} = await import('./lib/seal-upload.mjs');
  const {encryptFile} = await import('./cloud/crypt.mjs');
  const tmp = path.join(ROOT, '.cache', `short-${slug}-${id}`);
  fs.mkdirSync(tmp, {recursive: true});
  const enc = path.join(tmp, `short-${id}.enc`);
  encryptFile(sfile, enc, sealKey());
  const tag = `vo-${slug}`;
  const existed = sh('gh', ['release', 'view', tag], {allowFail: true}) !== null;
  if (existed) gh('release', 'upload', tag, enc, '--clobber');
  else gh('release', 'create', tag, enc, '--title', `Short props: ${slug} (sealed)`, '--notes', 'Sealed (AES-256-GCM): opened only inside the cloud job. Deleted after the render.');
  // 2) the cloud renders the picture (the Short composition must be pushed)
  spawnSync(process.execPath, [path.join(ROOT, 'tools', 'cloud.mjs'), 'push', `short: ${slug} ${id}`], {stdio: 'inherit'});
  let ok = false;
  try {
    const run = await dispatch('short.yml', {slug, id});
    console.log(`short run ${run} started`);
    await wait(run, 'short');
    gh('run', 'download', String(run), '-n', `short-${slug}-${id}`, '-D', tmp);
    ok = true;
  } finally {
    // the sealed props never stay online
    if (existed) sh('gh', ['release', 'delete-asset', tag, `short-${id}.enc`, '--yes'], {allowFail: true});
    else sh('gh', ['release', 'delete', tag, '--yes', '--cleanup-tag'], {allowFail: true});
    fs.rmSync(enc, {force: true});
  }
  if (!ok) process.exit(1);
  // 3) the sound: the long master's moment + the outro voice over the freeze, mastered to −14 LUFS
  const dur = p.to - p.from, freeze = p.freeze ?? 3.5;
  // the outro voice starts 0.5 s INTO the freeze (owner 2026-11-12: "so the viewer is not rushed" — the picture stops,
  // a breath, then the call); the pill swells at the same moment (src/short/Short.tsx OUTRO_DELAY)
  const delay = p.outroDelay ?? 0.5;
  const outro = ['wav', 'mp3', 'm4a', 'flac'].map((e) => path.join(ROOT, 'library', 'vo', `short-outro.${e}`)).find((f) => fs.existsSync(f));
  if (!outro) console.log('  NOTE: no library/vo/short-outro.* yet — the freeze is silent until the owner\'s «الفيديو الكامل في القناة» voice is added');
  const mix = path.join(tmp, 'mix.wav');
  const inputs = ['-ss', String(p.from), '-t', String(dur), '-i', master, ...(outro ? ['-i', outro] : [])];
  // audioTo (owner 2026-11-29, Louvre Short): the master's sound stops (fast fade) at this long-video time while the
  // PICTURE runs on to `to` — so the Short can end on the next shot (crown close-up) without the next sentence's voice
  const aDur = p.audioTo ? Math.min(dur, p.audioTo - p.from) : dur;
  const cut = aDur < dur ? `atrim=0:${aDur},afade=t=out:st=${Math.max(0, aDur - 0.06)}:d=0.06,` : '';
  const filter = outro
    ? `[0:a]aresample=48000,aformat=channel_layouts=stereo,${cut}apad=whole_dur=${dur}[m];[1:a]aresample=48000,aformat=channel_layouts=stereo,adelay=${Math.round(delay * 1000)}:all=1,apad=whole_dur=${freeze},atrim=0:${freeze}[o];[m][o]concat=n=2:v=0:a=1[a]`
    : `[0:a]aresample=48000,aformat=channel_layouts=stereo,${cut}apad=whole_dur=${dur + freeze}[a]`;
  ff([...inputs, '-filter_complex', filter, '-map', '[a]', '-c:a', 'pcm_s24le', mix]);
  const m1 = spawnSync(FF, ['-hide_banner', '-nostats', '-i', mix, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=20:print_format=json', '-f', 'null', '-'], {encoding: 'utf8'}).stderr.match(/\{[\s\S]*\}/);
  const L = JSON.parse(m1[0]);
  const out = path.join(outDir, `${slug}-short-${id}.mp4`);
  ff(['-i', path.join(tmp, 'short.mp4'), '-i', mix, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
    '-af', `loudnorm=I=-14:TP=-1.5:LRA=20:measured_I=${L.input_i}:measured_TP=${L.input_tp}:measured_LRA=${L.input_lra}:measured_thresh=${L.input_thresh}:offset=${L.target_offset}:linear=true,aresample=48000`,
    '-c:a', 'aac', '-b:a', '384k', '-ar', '48000', '-shortest', '-movflags', '+faststart', out]);
  const check = spawnSync(FF, ['-hide_banner', '-nostats', '-i', out, '-vn', '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], {encoding: 'utf8'}).stderr.match(/\{[\s\S]*\}/);
  const C = JSON.parse(check[0]);
  fs.rmSync(tmp, {recursive: true, force: true});
  console.log(`SHORT READY: ${path.relative(ROOT, out)} · ${(dur + freeze).toFixed(1)} s · ${C.input_i} LUFS / ${C.input_tp} dBTP`);
  console.log('  publish AFTER the long video; in YouTube Studio link it to the long video ("Related video")');
} else {
  console.log('usage: node tools/short.mjs make|preview|render [--slug s] [--id 1] …  (see the top of this file)');
  process.exit(1);
}
