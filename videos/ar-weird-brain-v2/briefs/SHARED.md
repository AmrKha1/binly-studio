# SHARED — the 6 new pieces of ar-weird-brain (build first; every chapter imports them from '../shared')
Read first: briefs/COMMON.md, plan.md, docs/kit/night.md (MOTION + Pieces + Set 3 StoryPerson + Set 9 science + Set 11),
references/universe-claude/MOTION.md §1–4. Night look, the reference's motion curves (popRef, pressIn, settleT, pushT,
flyOut, move/moveTo — never a raw linear position ramp), the hero finish on objects (glow halo from the shape, light sweep,
twinkles), thick dark outlines, flat fills + one highlight stripe. Sounds via cueSfx(kind, key, active, x, {at, hit}).
Every piece: plain props, deterministic (seeded, no Math.random), works at any t, `id` prefix for SVG defs, a header
comment with every prop. FLEXIBLE (props for colour / size / timing / content) so future videos reuse them.
Arabic text only (digits fine), free text ≥ 56 px, pills ≥ 48 px for names. Art: public/ar-weird-brain-v2/el/<name>.png
(ratios in public/ar-weird-brain-v2/art.json) — if a file is not there yet, draw a code fallback with the same props
(`src?` optional everywhere) so nothing waits for Flow.
Test page: a Gallery page "brain" (see how the gallery pages of ar-strange-places do it: "strange", "strange2") showing
each piece in action; check with stills/sheets. Register each piece in docs/ASSETS.md (one line, (clean, night)).

## 1. BrainBoard — THE SPINE (the video returns to it ~12 times)
The home stage (caller draws NightSky + GridFloor `wide`): a big glowing BRAIN floating over a HoloRing above the floor
(centre x≈960, y≈470, h≈420; art `glowing-brain` with HeroObject-style finish, violet/pink glow; code fallback = a drawn
brain: two lobes, gyri lines, glossy highlight). Around it an ARC of 10 round SOCKETS (a wide horseshoe from the lower
right, over the top, to the lower left — Arabic order: #1 at the RIGHT end, #10 at the LEFT end; each socket ~120 px:
dark glass disc, gold rim, its number 1–10 small at the rim). Thin glowing "nerve" lines link each socket to the brain.
- Props: `t, id, x, y, s, items: Item[], lockAt?` (the #10 socket wears a gold PADLOCK with «؟» from the hook),
  `unlockAt?` (the padlock bursts open — C11), `ghostAt?` (sockets 1–9 pop in as dim «؟» discs one by one, right → left,
  0.18 s apart, tick each — the hook's road map), `focus?: [{at, n | 'all', zoom?}]` (export `brainCamT(t, props)` for the
  caller: eased travel + push toward the socket being filled, slow idle push otherwise; recap pulls back), `recapAt?`
  (every socket pulses in order 1→10 with its pill, 0.35 s apart), `flipAt?: number[]` (THE TWIST: each item's red tag
  flips, one by one, at the given times), `stringsAt?` (THE TEASE: gold puppet strings drop from above the frame onto the
  brain — the `puppet-cross` art slides down into the top of frame, the brain sways once like a marionette; coins glint).
- Item: `{n (1–10), at (arrival), icon: {src, ar} | draw, name (Arabic pill text), tone (rim colour), tagAt?, tag?:
  'shield'|'battery'}` — arrival: the icon flies in from the brain (or from screen-off `from: {x, y}`) and SNAPS into its
  socket (pressIn), the socket lights in `tone`, a ring pulse, the nerve line to the brain flashes, the name NPill
  (≥ 48 px) pops under the socket. `tagAt`: a small red tilted «خلل؟» GlitchTag (piece 5, `mini`) hangs on the socket.
  On `flipAt` each tag flips to its truth: `shield` = a gold shield ✔ «يحميك» · `battery` = a green battery «يوفر».
- Sounds: socket snap (thump), ring (sparkle), pill (pop), padlock (boom low), unlock (boom + shimmer), strings (swish).
Test: 4 items + lock + ghost sockets + a recap + 3 flips + strings.

## 2. YouPerson + HeadPortal — "you" in every mini-story, and the dive INTO your head
- `YouPerson` = a StoryPerson wrapper with ONE fixed look for the whole video: man, short hair, hoodie (deep teal),
  white shoes, GOLD rim — the viewer «أنت». All StoryPerson props pass through (pose, poses, flip, prop, walk). Add
  what the kit lacks for this video, as wrapper props: `sit` (sitting on a chair/sofa edge, legs bent — no clipped legs),
  `lie` (lying in bed under a blanket, head on a pillow, `toss` 0→1 turns him over), `glance` (head turns over the
  shoulder), `facepalm` (hand to the head), `chew` (jaw bobs), `phoneHand` (a phone in hand, glowing).
- `HeadPortal` `{t, at, dur=0.9, x, y, r, children}` — the signature transition: the dark round head's rim glows, the
  camera pushes INTO the head; the head circle becomes a round window that grows to fill the screen (eased), revealing
  `children` (the MindWorld) inside it; reversed with `reverse` (the mind shrinks back into the head). Sound: soft
  riser-whoosh + a deep "whum". Export `portalT(t, …)` so the caller can sync its camera.

## 3. MindWorld + NeuronPath — the world INSIDE your head (every chapter visits it)
- `MindWorld {t, id, tone: violet|teal|red|blue|gold, floor?}` — deep space-like inner world: a dark violet/teal gradient,
  a soft glowing web of NEURONS in 2–3 parallax layers (cell bodies = glowing dots with thin branching dendrites), tiny
  sparks travelling along the threads, bokeh; optional glowing floor line. Tone per chapter (see COMMON). Busy enough to
  feel alive, calm enough that a centred mechanism reads.
- `NeuronPath {t, at, d | points, dur, color, width, weak?: 0..1, fail?: at, pulses?: n}` — a glowing nerve signal
  travelling along a path (bright head + trail); `weak` fades it as it repeats (semantic satiation); `fail` breaks it
  mid-way (a gap flickers — tip of the tongue). Sound: soft zap per pulse (gain ≤ 1).

## 4. SignalGate — thousands of small signals vs the brain's gate (C05 phantom vibration · C06 Baader-Meinhof · C07 gaze)
A stream of tiny glowing signal chips (icons/dots: thread rub, muscle twitch, itch, cars of many colours, faces…) flowing
from the RIGHT toward a gate in the middle; kinds: `trash` (most chips drop into a glowing bin under the gate), `filter`
(a glowing mesh: chips bounce off; when `openFor` is set, the chosen kind passes through and lights gold), `guard` (a
nervous faceless security guard StoryPerson police role at the gate; on `alarmAt` a small chip is announced as an ALARM:
red siren light, red flashes, the guard points). Props: `{t, id, x, y, kind, items: {draw|src, color, key}[], rate,
openFor?: {key, at}, alarmAt?: number[], counter?: {at, text}}`. Sounds: soft ticks (sparse), bin thud, alarm beep, ding
on a pass.

## 5. GlitchTag — the motif «مخي خربان؟»
A red tilted tag/label with a ⚠ glitch edge (RGB split flicker for 0.2 s on entry) carrying «خلل؟» (or any text); `flipAt`
flips it (scaleX through 0) to its truth face: gold shield ✔ «يحميك» or green battery «يوفر طاقته» or any `truth` text
with a green ✔. Props `{t, at, x, y, s, text='خلل؟', flipAt?, truth?, truthKind: shield|battery|check, mini?}`.
Sounds: glitch buzz (short) on entry, swish + ding on the flip. Used in each chapter's punchline («مخك مو خربان…»,
«مو عطل») and in the ending on the BrainBoard.

## 6. MemoryReel — your memories as a TV series (C02 doorway episodes · C09 déjà vu replay · C10 the 2 AM documentary)
A glowing night TV/film device that plays EPISODES: `{t, id, x, y, w, episodes: [{title, at, children}], creditsAt?,
archiveAt?, replayAt?, glitchAt?}`.
- Episodes are glossy rounded screens (gold rim) with a title pill on top («الصالة», «المطبخ»); `children` = the scene
  playing inside (clipped). A film-strip edge runs under them; the camera slides from episode to episode.
- `creditsAt`: END CREDITS roll over the current episode — white lines scroll up + a pill «النهاية» — the door's role.
- `archiveAt`: the finished episode shrinks and flies into a drawer of the `filing-cabinet` art (drawer slams, thump);
  an item placed in it (e.g. the `phone-charger`) stays locked inside, glowing.
- `replayAt`: the same episode plays twice side by side with a ⟳ loop icon (déjà vu «عشت هاللحظة قبل»).
- `projector` mode (C10): a dark home cinema — a beam from behind the viewer onto a big screen with a red «وثائقي»
  pill; the embarrassing memory plays on it.
Sounds: TV on (click + hum), credits (soft whoosh), drawer slam (thump), loop (swish).
