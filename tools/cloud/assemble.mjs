// Joins rendered chunks (lossless concat) and muxes the final audio:
//   voiceover (as prepared at ingest) + music stem (silent — no music) + SFX stem → MASTERED to the owner's delivery
//   spec (2026-11-08): −14 LUFS integrated, −1 dBTP true peak — two-pass EBU R128 loudnorm in LINEAR mode (one constant
//   gain for the whole mix, so the voice keeps its dynamics), aimed at −1.5 dBTP so the AAC encode lands ≤ −1 dBTP;
//   the final file is measured again → final/loudness.json (shown in the QA report).
// usage: node tools/cloud/assemble.mjs <slug> [from_s] [to_s]     (expects chunks/, stems/, in/)
import fs from 'node:fs';
import path from 'node:path';
const FF = process.env.FFMPEG ?? "ffmpeg";
const FP = process.env.FFPROBE ?? "ffprobe";
import {execFileSync, spawnSync} from 'node:child_process';
import {ytAudioArgs, ytContainerArgs, ytVideoArgs} from './youtube.mjs';

const [, , slug, fromS, toS] = process.argv;
const run = (args) => execFileSync(FF, ['-hide_banner', '-loglevel', 'error', '-y', ...args], {stdio: 'inherit'});
fs.mkdirSync('final', {recursive: true});
const chunks = fs.readdirSync('chunks').filter((f) => /^chunk-\d+\.mp4$/.test(f)).sort();
if (!chunks.length) throw new Error('no chunks');
fs.writeFileSync('final/list.txt', chunks.map((c) => `file '${path.resolve('chunks', c)}'`).join('\n'));
run(['-f', 'concat', '-safe', '0', '-i', 'final/list.txt', '-c', 'copy', 'final/video-only.mp4']);

const vo = path.join('in', fs.readdirSync('in').find((f) => f.startsWith('voiceover.')));
const from = fromS ? Number(fromS) : 0;
const range = [];
if (fromS) range.push('-ss', String(from));
if (toS) range.push('-to', String(Number(toS)));
// voiceover is only resampled/upmixed for the container; its samples are not processed (no gain, EQ, compression)
// EXCEPT the sensitive-word censor (owner 2026-12-02, tools/censor.mjs → videos/<slug>/censor-mute.json, times only): part of each listed
// word is muted with 8 ms ramps (5 ms gain steps); the voiceover file itself stays untouched
// inputs: 0 = voiceover, 1 = music stem, 2 = sfx stem
const cfile = path.join('videos', slug ?? '', 'censor-mute.json'); // times only (the words stay on the PC)
const wins = slug && fs.existsSync(cfile) ? JSON.parse(fs.readFileSync(cfile, 'utf8')).windows ?? [] : [];
const {muteExpr} = await import('../lib/censor.mjs');
const mute = muteExpr(wins, from);
if (wins.length) console.log(`censor: muting ${wins.length} window(s) in the voice`);
const filter = `[0:a]aresample=48000,aformat=channel_layouts=stereo${mute ? `,asetnsamples=n=240,volume='${mute}':eval=frame` : ''}[v];`
  + '[1:a]aresample=48000[m];[2:a]aresample=48000[s];[v][m][s]amix=inputs=3:normalize=0:duration=first[a]';
// 1) the mix (24-bit wav)
run([...range, '-i', vo, ...range, '-i', 'stems/music.wav', ...range, '-i', 'stems/sfx.wav',
  '-filter_complex', filter,
  '-map', '[a]', '-c:a', 'pcm_s24le', '-ar', '48000', 'final/mix.wav']);
// 2) measure (EBU R128) → 3) one linear gain to −14 LUFS with a true-peak ceiling
const I = -14, TP = -1.5, LRA = 20;
const measure = (file, extra = []) => {
  const r = spawnSync(FF, ['-hide_banner', '-nostats', '-i', file, ...extra, '-af', `loudnorm=I=${I}:TP=${TP}:LRA=${LRA}:print_format=json`, '-f', 'null', '-'], {encoding: 'utf8'});
  const m = (r.stderr || '').match(/\{[\s\S]*\}/);
  if (!m) throw new Error('loudness measurement failed: ' + (r.stderr || '').slice(-400));
  return JSON.parse(m[0]);
};
const m1 = measure('final/mix.wav');
run(['-i', 'final/mix.wav', '-af',
  `loudnorm=I=${I}:TP=${TP}:LRA=${LRA}:measured_I=${m1.input_i}:measured_TP=${m1.input_tp}:measured_LRA=${m1.input_lra}:measured_thresh=${m1.input_thresh}:offset=${m1.target_offset}:linear=true:print_format=summary,aresample=48000`,
  '-c:a', 'pcm_s24le', 'final/master.wav']);
// 4) the YOUTUBE MASTER (tools/cloud/youtube.mjs): one final encode from the near-lossless chunks to YouTube's upload
//    spec (H.264 High, BT.709 tagged, CFR 60, closed GOP 0.5 s, CRF 12 VBR + aq-mode 3, AAC-LC 384k 48 kHz, faststart).
//    res: 1440 (THE STANDARD, owner 2026-12-01) or 1080. Previews (scale < 1) stay 1080p with a fast preset.
const res = Number(process.argv[5] || process.env.YT_RES || 1440);
const preview = Number(process.env.SCALE || 1) < 1;
run(['-i', 'final/video-only.mp4', '-i', 'final/master.wav', '-map', '0:v', '-map', '1:a',
  ...ytVideoArgs({res: preview ? 1080 : res, fast: preview}), ...ytAudioArgs(),
  // the audio is padded with silence to the video's end: a video may run past the voice (the end screen, video.json
  // "endScreen") — -shortest then ends at the VIDEO's end instead of cutting the end screen off
  '-af', 'apad', '-shortest', ...ytContainerArgs(),
  '-metadata', `title=${slug}`, 'final/video.mp4']);
fs.rmSync('final/video-only.mp4', {force: true});
// 5) verify the delivered file
const m2 = measure('final/video.mp4', ['-vn']);
const loud = {target: {lufs: -14, true_peak_db: -1}, mix_before: {lufs: +m1.input_i, true_peak_db: +m1.input_tp}, final: {lufs: +m2.input_i, true_peak_db: +m2.input_tp, lra: +m2.input_lra}};
loud.ok = Math.abs(loud.final.lufs + 14) <= 0.5 && loud.final.true_peak_db <= -1.0;
fs.writeFileSync('final/loudness.json', JSON.stringify(loud, null, 1));
console.log(`master: ${loud.mix_before.lufs} LUFS → ${loud.final.lufs} LUFS, true peak ${loud.final.true_peak_db} dBTP ${loud.ok ? '✓' : '✗ (outside −14 LUFS ±0.5 / −1 dBTP)'}`);
fs.rmSync('final/mix.wav', {force: true});
console.log(`assembled final/video.mp4 from ${chunks.length} chunk(s)${fromS || toS ? ` (range ${fromS || 0}–${toS || 'end'} s)` : ''}`);
