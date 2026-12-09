# YouTube colour, dark content, banding, chroma (research, 2026-12-09)
Status key: [OFFICIAL] = YouTube/Google/Netflix page; [COMMUNITY] = forum/blog, not authoritative; [UNVERIFIED] = nothing found.

## 1. Colour standard (SDR)
- [OFFICIAL] SDR uploads: BT.709 for transfer (TRC), primaries and matrix (H.273 value 1 each). https://support.google.com/youtube/answer/1722171
- [OFFICIAL] YouTube "converts full color range to limited color range" - so full range is accepted but re-mapped; deliver limited (tv) yourself. Same URL.
- [OFFICIAL] Missing tags are guessed: unspecified TRC -> assumes BT.709 TRC; unknown/unspecified matrix and primaries -> assumes BT.709. If only one of primaries/matrix is given, it overrides the unspecified one. Same URL.
- [OFFICIAL] Other colour spaces are converted to BT.709 by mapping pixel values; BT.601 and BT.709 TRC are treated as identical. RGB matrix is "not recommended". Same URL.
- [OFFICIAL] Chroma 4:2:0 is listed in the H.264 upload settings; no 10-bit SDR recommendation is given (10-bit only appears for HDR: VP9 Profile 2 / AV1 / HEVC, https://support.google.com/youtube/answer/7126552).
- Wrong range, what goes wrong [COMMUNITY]: limited video shown as full -> washed-out, grey blacks; full video read as limited -> crushed shadows. Kodi wiki: limited TV content lives in 16-235. https://kodi.wiki/view/Video_levels_and_color_space ; VideoHelp thread: YouTube reads the range flag and clamps a full-flagged file to legal range. https://forum.videohelp.com/showthread.php?p=2543414
- Verify: ffprobe -show_streams (color_range=tv, color_space/primaries/transfer=bt709, pix_fmt=yuv420p); upload privately, play on phone + PC, compare a test frame with a pure black and a 16/16/16 patch. [my suggestion, not from a source]

## 2. Dark content on phones
- [UNVERIFIED] I found NO official YouTube/Google minimum average luminance or minimum background brightness for phones. Do not quote a number as official.
- [COMMUNITY] Dark videos suffer most in compression: smooth near-black areas get few bits, so blocks/bands appear. https://www.neoteo.com/en/why-do-dark-videos-look-so-bad (general article, no numbers).
- [OFFICIAL standard fact] Limited range black = code 16 (video levels 16-235). Content below 16 is clipped by the range.
- Design inference (mine, unproven): keep the darkest background above about code 20-24 (not 16) and put important content on areas clearly brighter than the stage; test on a phone at ~30% brightness.

## 3. Banding
- Cause: [COMMUNITY] banding is a compression artefact in large smooth low-gradient regions, seen with VP9 at low/medium bitrates. https://www.forasoft.com/learn/video-quality/articles-vqm/banding-gradient-steps ; https://cloudinary.com/glossary/color-banding
- Grain/noise as dither: [COMMUNITY] sources recommend ~1-2% noise to break up 8-bit gradients (https://borisfx.com/blog/learn-how-to-handle-banding-in-video/); caveat: "don't dither right before a lossy encode and expect it to survive" - YouTube's re-encode can smooth weak grain away. Grain also costs bitrate.
- [OFFICIAL, Netflix research] Netflix's CAMBI banding detector (open-source in libvmaf); 10-bit does not fully remove banding; dither/film-grain makes banding harder to detect and debanding harder to apply. https://arxiv.org/pdf/2102.00079 ; https://norkin.org/pdf/DCC_2025_Banding_preventions_for_AVM.pdf
- [OFFICIAL] YouTube converts non-HDR wide-gamut (BT.2020) to 8-bit BT.709 "to avoid banding" - i.e. 8-bit is the SDR delivery depth. https://support.google.com/youtube/answer/1722171
- [UNVERIFIED] No official YouTube/Google statement that 10-bit SDR upload or added grain reduces banding. Only a user claim: https://forum.shotcut.org/t/native-8-bit-vs-linear-10-bit-cpu-processing-comparison-video/51270
- [UNVERIFIED] No official "typical grain strength"; the 1-2% figure above is community only. Test with a private upload.
- Safe practice: render gradients with dither/noise baked in (Remotion: SVG feTurbulence or a tiny noise overlay) at ~1-2% amplitude, avoid long, very dark, very smooth ramps.

## 4. Chroma subsampling (4:2:0)
- Mechanism [COMMUNITY]: colour has half resolution each way; saturated red text on dark seeps 1-2 px, edges look soft/fringed; text on flat colour is the worst case. https://www.rtings.com/tv/learn/chroma-subsampling ; https://www.forasoft.com/learn/video-quality/articles-vqm/color-artifacts-bleeding-subsampling
- Re-encoding 4:2:0 -> 4:2:0 keeps the loss; H.264 "lossless" still applies 4:2:0. https://projects.blender.org/blender/blender/issues/61569
- [UNVERIFIED] No measured data on how visible it is after YouTube's 1440p/1080p ladder. YouTube's upload page lists 4:2:0 only, so a 4:4:4 upload gains little and risks playback (do not use).
- Fixes (general practice, my inference): white or light text on coloured pills (luma carries the edge); avoid pure red/magenta thin text; strokes >= 2-3 px at 1080p-equivalent (>= 4 px at 1440p); keep a luminance difference between text and pill, not hue only.

## 5. Other
- Upload resolution/codec: [OFFICIAL] recommended SDR bitrates: 1440p 16 Mbps (24/25/30 fps), 24 Mbps (48-60 fps); 1080p 8 / 12 Mbps. https://support.google.com/youtube/answer/1722171 (the page shows these numbers when fetched; a search snippet showed other values, so re-check the live page).
- [COMMUNITY, disputed] Uploading 1440p/2160p makes YouTube serve VP9 (1080p-and-below H.264/AVC tracks are common), and 1080p gets a fraction of 1440p's bitrate; some say 1440p renditions can take days or never appear. https://obsproject.com/forum/threads/youtube-choosing-its-own-encoders-how-to-get-the-best-quality-1080p.154105 ; https://forums.tomshardware.com/threads/youtube-video-quality-bad-after-upload.3658171/post-22038094 . No current official confirmation.
- Gamma [COMMUNITY]: web/YouTube playback often behaves like ~2.2; a 2.4-graded file can look brighter/washed. Wolfcrow: neither YouTube nor Vimeo specifies it. https://wolfcrow.com/the-best-settings-in-davinci-resolve-to-upload-your-film-to-youtube-or-vimeo/ ; Mac-specific gamma claims are disputed. For code-rendered sRGB art tagged BT.709, expect slightly lifted shadows vs a 2.4 TV.
- Sharpening, saturation limits for YouTube: [UNVERIFIED] no official numbers found. Avoid sharpening halos (they cost bits and ring after re-encode).

## What this means for a dark 2D animation channel
1. Keep the file exactly: yuv420p, limited (tv) range, color_primaries/transfer/matrix = bt709 (all three tags written), 2560x1440 60 fps. Tags missing = YouTube assumes BT.709 anyway, but tag them.
2. Convert from the browser's sRGB render to BT.709 limited with a known matrix (ffmpeg scale=out_range=tv:out_color_matrix=bt709) and verify with ffprobe; wrong range is the main cause of grey or crushed blacks.
3. Lift the darkest stage colour off pure black/near-black (suggest >= ~RGB 20-25 per channel) and judge on a phone at low brightness; no official minimum exists.
4. Bake 1-2% dither/noise into big gradients and glows (community figure); do not rely on 10-bit SDR (no official support, YouTube SDR is 8-bit).
5. Put text on pills as light-on-colour, avoid thin saturated red text; thicker strokes.
6. Keep 1440p (YouTube's 16/24 Mbps recommendation; likely VP9/AV1 path, unconfirmed officially); sharpen lightly or not at all.
7. Do a private test upload of a 20 s dark-gradient + red-text clip, view on phone, compare, then fix numbers above with real results.

## Our own measurements (2026-12-10) — the verdict: keep the current settings
Measured on the final masters (one frame every 8 s, 16–235 scale) and on YouTube-like re-encodes made locally
(VP9 1080p 3 Mb/s, VP9 720p 1.8 Mb/s, H.264 1080p 4.5 Mb/s):
| video | mean brightness | darkest 10 % | brightest 10 % | saturation | frames darker than 40 |
|---|---|---|---|---|---|
| reference «وش أغلى شيء في الكون؟» | 62.9 | 33.5 | 111.3 | 18.2 | 19 % |
| ar-costly-mistakes (video #1) | 65.8 | 37.6 | 115.3 | 22.6 | 3 % |
| ar-weird-brain (video #5) | 70.3 | 37.3 | 117.8 | 22.2 | 2 % |
- Colour tags: all BT.709 / limited (tv) range = YouTube's official recommendation. Bitrate 25.8 Mb/s ≥ YouTube's 24 Mb/s for 1440p60.
- Brightness: our videos are already slightly BRIGHTER than the reference and rarely very dark → no brightening needed.
- Banding: the darkest scene (C10 bedroom 2 AM) and the board's purple glow, darks magnified 3–5×, show no stripes after the
  VP9 re-encode; light grain (noise 3) made no visible difference → no grain, no 10-bit needed (the painted art has texture).
- Red/gold text: white text on a red/gold pill with a thick dark outline stays crisp at 1080p and readable at 720p →
  keep the rule "key text white or gold, heavy, outlined; colour carried by pills, never thin coloured text".
- Optional final proof: one private test upload, compared on a phone at low brightness.
