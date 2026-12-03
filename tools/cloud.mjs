// Cloud jobs on GitHub Actions (free, parallel). Run long ones in the background.
//   node tools/cloud.mjs push ["message"]                 commit + push the studio (code, plans, timing)
//   node tools/cloud.mjs analyze <slug> [--model small.en] transcribe + align → videos/<slug>/timing/
//   node tools/cloud.mjs render <slug> [--scale 0.5] [--from 120 --to 210] [--yt 1440]   (the 2560×1440 master, drawn at real 2K)
//        → videos/<slug>/qa/<label>/ (qa_report.md, sheet-NN.png) ONLY — the video stays in the cloud (owner 2026-12-03)
//   node tools/cloud.mjs fetch <slug> [--run id]          download the video of the last render → videos/<slug>/output/
//        ONLY for the version that will be uploaded (QA clean + owner OK) or a small preview the owner watches
//   node tools/cloud.mjs runs                             recent runs
import fs from 'node:fs';
import path from 'node:path';
import {ROOT, args} from './lib/render.mjs';
import {requireVoice} from './lib/vo-gate.mjs';
import {requireRenderGate} from './lib/render-gate-lock.mjs';
import {gh, git, sh} from './lib/sys.mjs';
import {dispatch, wait} from './lib/gha.mjs';

const a = args();
const [cmd, slug] = a._;
if ((cmd === 'analyze' || cmd === 'render') && slug) requireVoice(slug, 'cloud ' + cmd);
// RENDER GATE (owner 2026-11-11): no render — not even a preview — before tools/render-gate.mjs says GO for this exact video
if (cmd === 'render' && slug) requireRenderGate(ROOT, slug, 'cloud render');

export function push(message = 'studio update') {
  git('add', '-A');
  const status = git('status', '--porcelain');
  if (status) {
    git('commit', '-q', '-m', message);
    console.log(`committed: ${message}`);
  }
  const ahead = sh('git', ['rev-list', '--count', '@{u}..HEAD'], {allowFail: true});
  if (ahead === null || Number(ahead) > 0) {
    sh('git', ['push', '-q', '-u', 'origin', 'HEAD']);
    console.log('pushed');
  } else console.log('nothing to push');
}

async function analyze() {
  const vj = path.join(ROOT, 'videos', slug, 'video.json');
  const lang = a.lang ?? (fs.existsSync(vj) ? JSON.parse(fs.readFileSync(vj, 'utf8')).lang : undefined) ?? 'en';
  // Arabic: the multilingual large-v3 model (most accurate Arabic; slower on the cloud CPU, ~1-2x audio length)
  const model = a.model ?? (lang === 'ar' ? 'large-v3' : 'small.en');
  push(`timing: ${slug}`);
  // SEALED (owner 2026-11-11): the voice + script arrive encrypted, the timing leaves encrypted — nothing readable in
  // the public repo's runs; only the word TIMES (numbers) are committed (timing/times.json)
  const id = await dispatch('analyze.yml', {slug, model, lang, sealed: '1'});
  console.log(`analyze run ${id} started`);
  await wait(id, 'analyze');
  const dir = path.join(ROOT, 'videos', slug, 'timing');
  fs.rmSync(dir, {recursive: true, force: true});
  const tmp = path.join(ROOT, '.cache', `sealed-${slug}`);
  fs.rmSync(tmp, {recursive: true, force: true});
  gh('run', 'download', String(id), '-n', `${slug}-timing`, '-D', tmp);
  const key = process.env.REF_KEY ?? fs.readFileSync(path.join(ROOT, '.cache', 'ref', 'key.txt'), 'utf8').trim();
  const {decryptFile} = await import('./cloud/crypt.mjs');
  decryptFile(path.join(tmp, 'timing.enc'), path.join(tmp, 'timing.tgz'), key);
  // relative paths: Git's tar reads "D:" as a network host
  sh('tar', ['-xzf', path.relative(ROOT, path.join(tmp, 'timing.tgz')).split(path.sep).join('/'), '-C', path.relative(ROOT, path.join(ROOT, 'videos', slug)).split(path.sep).join('/')], {cwd: ROOT});
  fs.rmSync(tmp, {recursive: true, force: true});
  const {writeWordTimes} = await import('./lib/word-times.mjs');
  writeWordTimes(path.join(ROOT, 'videos', slug));
  const info = JSON.parse(fs.readFileSync(path.join(dir, 'info.json'), 'utf8'));
  console.log(`timing ready: ${info.words} words, ${info.paragraphs} paragraphs, script match ${(info.script_match_ratio * 100).toFixed(1)}%, duration ${info.duration}s`);
  if (info.spoken_not_in_script || info.script_words_not_spoken) console.log(`voiceover vs script: ${info.spoken_not_in_script ?? 0} spoken words not in the script (kept), ${info.script_words_not_spoken ?? 0} script words not spoken (dropped) — the transcript follows the VOICEOVER`);
  if (info.script_match_ratio < 0.9) console.log('WARNING: the script differs a lot from the voiceover — tell the user (wrong script file?). Timing still follows the voiceover.');
  console.log(`→ read videos/${slug}/timing/transcript.md`);
  push(`timing ready: ${slug}`);
}

// the YouTube upload size: Arabic (AZTIKA) = 1440p by default (owner 2026-11-11: YouTube gives 1440p uploads its better
// codec + bitrate, so the deep gradients and glows stay clean even for 1080p viewers). Since 2026-12-02 the frames are
// DRAWN at real 2560×1440 (REAL_2K below) — nothing is stretched. --yt 1080 = a smaller 1080p file (drawn at 1080p).
const ytDefault = () => '1440'; // owner 2026-12-01: every video is delivered 2560×1440 60 fps CRF 12 (the ar-costly-mistakes delivery settings — drawn at real 2K now; --yt 1080 = smaller file)
// REAL 2K (owner 2026-12-02, TRIAL on the next video → owner decides to keep it): the final render DRAWS every frame at
// 2560×1440 (the 1920×1080 design × 4/3 — same layout, more pixels; code-drawn text/lines get real extra detail), so the
// 1440p master is no longer a stretched 1080p. Previews (--scale 0.5) are unchanged; a stretched 1080p master is no longer possible (lock below).
const REAL_2K = '1.3333333333333333';
async function render() {
  let scale = a.scale !== undefined ? String(a.scale) : (String(a.yt ?? ytDefault()) === '1440' ? REAL_2K : '1');
  // NO-STRETCH LOCK (owner 2026-12-02: "no stretched, no fake — real 2K"): a 1440p master is NEVER a stretched 1080p
  // render; any final scale other than 4/3 is drawn at real 2K instead. Previews (scale < 1) stay small and fast.
  if (String(a.yt ?? ytDefault()) === '1440' && Number(scale) >= 1 && Math.abs(Number(scale) - 4 / 3) > 1e-6) {
    console.log(`scale ${scale} would make a STRETCHED 1440p master — drawing it at real 2K instead (scale 4/3 → 2560×1440)`);
    scale = REAL_2K;
  }
  const from = a.from !== undefined ? String(a.from) : '';
  const to = a.to !== undefined ? String(a.to) : '';
  push(`render: ${slug}${from || to ? ` ${from}-${to}` : ''} scale ${scale}`);
  const id = await dispatch('render.yml', {slug, scale, from_s: from, to_s: to, chunk_s: a.chunk ?? '75', youtube: String(a.yt ?? ytDefault())});
  console.log(`render run ${id} started (https://github.com/${gh('repo', 'view', '--json', 'nameWithOwner', '-q', '.nameWithOwner')}/actions/runs/${id})`);
  await wait(id, 'render');
  const outDir = path.join(ROOT, 'videos', slug, 'output');
  fs.mkdirSync(outDir, {recursive: true});
  const prev = Number(scale) < 1; // only a smaller-than-1080p render is a preview (real 2K = 4/3 is the final)
  const base = from || to ? `${slug}-part-${from || 0}-${to || 'end'}${prev ? '-preview' : ''}` : `${slug}${prev ? '-preview' : ''}`;
  // QA FIRST, VIDEO ONLY WHEN FINAL (owner 2026-12-03: "only download the final final version that is uploaded to
  // YouTube — don't waste the internet quota on a version we are not going to use"). The render downloads ONLY the
  // small QA report (a few MB); the video stays in the cloud until `node tools/cloud.mjs fetch <slug>` — run that only
  // for the version that will be uploaded (QA clean, owner OK) or a small preview the owner will watch.
  const qaDir = path.join(ROOT, 'videos', slug, 'qa', base);
  dl(id, `${slug}-qa`, qaDir);
  fs.writeFileSync(path.join(outDir, '.last-render.json'), JSON.stringify({run: id, base, scale, from, to, at: new Date().toISOString()}, null, 1));
  const report = fs.readFileSync(path.join(qaDir, 'qa_report.md'), 'utf8');
  const mb = artifactMB(id, `${slug}-video`);
  console.log(`\nQA:    ${path.relative(ROOT, qaDir)}/ (qa_report.md, sheet-NN.png)\nVIDEO: still in the cloud (run ${id}${mb ? `, ${mb} MB` : ''}) — NOT downloaded.\n       Fix anything the QA finds first; when THIS is the version to keep: node tools/cloud.mjs fetch ${slug}\n\n${report}`);
}

/** Download one artifact of a run, retrying through network drops (a failed try restarts from zero — so retry, don't loop forever). */
function dl(id, name, dir, tries = 6) {
  for (let i = 1; ; i++) {
    fs.rmSync(dir, {recursive: true, force: true});
    try { gh('run', 'download', String(id), '-n', name, '-D', dir); return; }
    catch (e) { if (i >= tries) throw e; console.log(`[network] download of ${name} failed (try ${i}/${tries}) — retrying in 20 s`); sh('node', ['-e', 'setTimeout(()=>{},20000)']); }
  }
}
/** Size of a run's artifact in MB (null when GitHub can't be asked). */
function artifactMB(id, name) {
  const r = sh('gh', ['api', `repos/{owner}/{repo}/actions/runs/${id}/artifacts`, '-q', `.artifacts[] | select(.name=="${name}") | .size_in_bytes`], {allowFail: true});
  return r ? Math.round(Number(r) / 1048576) : null;
}

// fetch: download the video of the last render (or --run <id>) — ONLY the version that will be uploaded / watched.
// It REPLACES the file of the same name (an older version of it is obsolete — never keep v2/v3 copies on disk).
async function fetchVideo() {
  const outDir = path.join(ROOT, 'videos', slug, 'output');
  const lastFile = path.join(outDir, '.last-render.json');
  const last = fs.existsSync(lastFile) ? JSON.parse(fs.readFileSync(lastFile, 'utf8')) : {};
  const id = a.run ?? last.run;
  if (!id) { console.log('no render to fetch — run node tools/cloud.mjs render <slug> first (or pass --run <id>)'); process.exit(1); }
  const base = a.run && String(a.run) !== String(last.run) ? `${slug}-run-${id}` : last.base;
  const mb = artifactMB(id, `${slug}-video`);
  console.log(`downloading the video of run ${id}${mb ? ` (${mb} MB)` : ''} → videos/${slug}/output/${base}.mp4`);
  const tmp = path.join(ROOT, '.cache', `dl-${id}`);
  dl(id, `${slug}-video`, tmp);
  fs.mkdirSync(outDir, {recursive: true});
  const dest = path.join(outDir, `${base}.mp4`);
  fs.rmSync(dest, {force: true});
  fs.renameSync(path.join(tmp, 'video.mp4'), dest);
  fs.rmSync(tmp, {recursive: true, force: true});
  console.log(`VIDEO: videos/${slug}/output/${base}.mp4`);
}

if (cmd === 'push') push(slug ?? a.m ?? 'studio update');
else if (cmd === 'analyze' && slug) await analyze();
else if (cmd === 'render' && slug) await render();
else if (cmd === 'fetch' && slug) await fetchVideo();
else if (cmd === 'runs') console.log(gh('run', 'list', '--limit', '10'));
else console.log('usage: node tools/cloud.mjs push|analyze <slug>|render <slug> [--scale 0.5] [--from s --to s]|fetch <slug> [--run id]|runs');
