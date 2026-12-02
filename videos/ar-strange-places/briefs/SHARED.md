# SHARED — the 6 new pieces of ar-strange-places (build first; every chapter imports them from '../shared')
Read first: briefs/COMMON.md, plan.md, docs/kit/night.md (MOTION + Pieces + Set 4 space + Set 11), and
references/universe-claude/MOTION.md §1–4. Night look, the reference's motion curves (popRef, pressIn, settleT, pushT,
flyOut, move/moveTo — never a raw linear position ramp), the hero finish on objects (glow halo from the shape, light sweep,
twinkles), thick dark outlines, flat fills + one highlight stripe. Sounds via cueSfx(kind, key, active, x, {at, hit}).
Every piece: plain props, deterministic (no Math.random — seeded), works at any t, `id` prefix for SVG defs, a header
comment with every prop. Flexible (props for colour / size / timing) so future videos can reuse them.
Test page: add a Gallery page "strange" (see how _TestSheet / the gallery pages of ar-lost-treasures do it) that shows each
piece in action; check with stills/sheets. Register each piece in docs/ASSETS.md (one line, mark (clean, night)).

## 1. GlobeBoard — THE SPINE (the most important piece; the video returns to it ~9 times)
A night Earth standing on the home stage (NightSky + GridFloor drawn by the caller; GlobeBoard draws the globe and
everything on it), like the reference's podium board but a GLOBE.
- Props: `t, id, x=960, y=500, r=330, stations: Station[], focus: [{at, id | lon/lat, zoom?}]` (the globe turns so that
  station faces the camera — eased, ≥ 0.9 s per turn, never a snap; between focus points a slow idle spin ≈ 2°/s),
  `mystery?: {lon, lat, at, revealAt?}` (a black «؟» pin with a violet glow in the empty ocean; hidden on the far side
  until the globe turns to it), `recapAt?` (the globe turns once slowly showing every pin lit + the whole route),
  `pullUp?: {at, dur}` (the camera rises: globe shrinks toward the bottom, stars rush — used for "seen from space").
- Station: `{id, lon, lat, name (Arabic), at (pin drop), icon?: {src, ar} | draw, rule?: {text, at}, routeFrom?: id}`.
  Pin drop at `at`: a glowing gold map pin drops in (pressIn) on the right spot of the sphere, a ring pulse on the ground,
  an ICON DISC (round dark disc, gold rim, the place's art inside, ~150 px) pops above it on a short stalk, the name NPill
  (≥ 48 px) under the disc. The gold ROUTE (dotted great-circle arc, glowing head) draws from `routeFrom` to this pin
  over 0.8 s before the drop. `rule`: a small cracked-tablet chip (RuleTablet `mini`) lands beside the disc with a clink.
  Pins/discs on the far side of the sphere fade out (back-face), near the limb they shrink — use a correct orthographic
  projection for the current rotation (lon0, lat0 tilt ≈ 15°).
- Use the kit `Earth` (kit/night-space: real continents, clouds, atmosphere) as the sphere if it can be rotated to a
  lon/lat (it has `lon`, `lat`, `spin`) — drive its rotation from your focus timeline so pins and continents stay locked.
  If Earth can't stay locked to your projection, draw continents yourself from kit/geo — they MUST match exactly.
- Camera: export `globeCamT(t, props)` for the caller (slow push + a small travel toward the focused pin, like boardCamT).
- Sounds: route draw (whoosh soft), pin drop (thump/boom), disc pop (pop), rule chip (thump), mystery pin (riser short + boom).
Test: 4 stations (Saudi 24.9°N 45.0°E · Turkmenistan 40.25°N 58.44°E · Tanzania −2.42°N 36.05°E · Yemen-Socotra 12.5°N
53.9°E) + the mystery pin at Point Nemo (−48.88° S, −123.39° W) + a recap + a pullUp.

## 2. RuleTablet — the motif "every place breaks a rule"
A big glowing STONE tablet (rounded-top slab, grey-violet stone with a gold rim line, thick outline, carved inner frame)
with a rule line (Arabic, ≥ 64 px, white) carved on it.
- Props: `t, id, x, y, w=820, h=360, text, truth?, at, crackAt?, flipAt?, flyTo?: {x, y, at, s}, mini?, tone`.
  Enter: rises + popRef with a stone thud. `crackAt`: cracks race across it (3 jagged lines drawn on over 0.35 s), gold
  light leaks through the cracks, 6–10 small stone chips fly out (seeded, gravity), a strong thump + Flash-friendly.
  `flipAt`: the slab turns over (scaleX through 0, eased) to its TRUTH side: gold rim brighter, `truth` text in GOLD,
  cracks stay faintly visible. `flyTo`: shrinks and flies (move(), eased) to a point (the globe pin). `mini`: the 90 px chip
  version used on the globe (cracked, no text).
- Sounds: thud on enter, crack (impact/glass-ish snap), chips (small ticks), flip (swish), fly (whoosh).

## 3. EarthSlice — the ground cut open (cross-section) — three stories use it
A wide cross-section card in the night look (rounded frame with gold rim, ~1500×760): sky band on top (dusk violet), the
desert surface line, rock strata below (3–4 bands of warm browns/ochres, thick outlines, a few pebbles), and optional parts:
- `water: {at, level}` — a groundwater band (cyan, gentle shimmer) deep in the rock.
- `magma: {at, rise}` — a hot magma body (orange-red, glowing, bubbling slowly) rising from the bottom toward the water.
- `blast: {at}` — the moment magma meets water: the water flashes into STEAM (pale violet-grey puffs, not pure white),
  a pressure ring, the surface blows open upward (rock chunks arc out), then `crater: {at}` — a round bowl is left in the
  surface with a white salt floor settling in (crystals twinkle). Boom + rumble.
- `gas: {at}` + `collapse: {at, rigX}` — a dark gas pocket under the surface; a small drilling derrick on top (draw or
  pass art) sinks as the roof caves in, gas wisps rise from the hole (for Darvaza).
- `sea: {at, level}` — a sea band floods in ABOVE the desert surface (blue, light rays, wave line) — "this desert was the
  sea floor" (for the whale valley); a small car can drive on the surface while the sea is above (pass children).
- `erode: {at}` — the top layers wear away in concentric bowls (dome → rings) — for the Eye of the Sahara.
- Labels are added by the caller (NPill/Callout) — expose `anchors` (exported function returning key points: waterY,
  magmaTop, craterX…) so labels sit right.

## 4. WhaleSkeleton — the walking whale
Code-drawn ancient whale (Basilosaurus-like, ~1300 px long side view): long skull with teeth, a long row of vertebrae,
ribs, front flippers, and TWO TINY HIND LEGS near the tail (thigh + shin + toes, ~60 px).
- Props: `t, id, x, y, s, at, legsAt?` (the tiny legs light up gold + a ring pulse + slight wiggle), `flesh?: {at, to}`
  (bones fade into the living animal: a sleek blue-grey body with a pale belly drawn over the same skeleton, swims with a
  gentle body wave), `fossil` (sand-buried look: bone colour ochre/cream, half covered by a sand line), `swim` (wave motion),
  `measure?: {at, label}` (a gold Measure line along its length with the label pill).

## 5. DragonTree — the tree that bleeds
Code-drawn dragon blood tree: a dense umbrella-shaped crown (dark green, many small leaf clusters on top, flat
underside), a thick trunk forking into many branches in a regular pattern, standing on a rock.
- Props: `t, id, x, y (base), h=700, at, grow?` (rises from the ground), `cutAt?` (a slash mark appears on the trunk with
  a knife-flash), `bleed?: {at, dur}` (dark red sap runs down from the cut in 2–3 glossy streams and drips, drops fall and
  splat on the rock), `sway` (crown breathes slowly), `fade?: {at}` (for "if the island disappeared": dissolves to a
  dashed outline).

## 6. NemoPoint — the loneliest point (hook + ending)
An endless deep-blue ocean seen from ABOVE (top-down), gentle wave pattern drifting, at its centre a tiny figure on a
small yellow life raft (the viewer; use the yellow-life-raft art if present at public/ar-strange-places/el/, else draw it),
a soft gold ring around him.
- Props: `t, id, x, y, scale (zoom of the ocean: 1 = we see ~600 km; the caller animates it), rings?: {at, to}` (distance
  rings expand from the point until three tiny specks of land appear at the edges — draw them as small islands),
  `distance?: {at, label}` (gold Measure line from the raft to the nearest island + pill), `depth?: {at, label}` (the view
  tilts to a side cut: a thin water column going down to a seabed with a depth line + pill), `up?: {at, label}` (a vertical
  gold line rising from the raft to the ISS high above + pill — shown NEXT TO the horizontal distance line so the viewer
  SEES that the up line is shorter), `iss?: {at, dur}` (the ISS — kit ISS or space-station art — glides across the top),
  `fall?: [{at, src|draw}]` (spacecraft streak down with a short orange re-entry flame and splash into the sea, then sink).
- Sounds: waves ambience is a story cue (caller); rings (soft ticks), lines (whoosh), ISS pass (shimmer), falls (whoosh + splash).

DONE WHEN: the Gallery "strange" page shows all six working; one still per piece at full size looks as rich as the
reference's board/diamond; report the props, any kit limits (e.g. Earth rotation), and the test stills' paths.
