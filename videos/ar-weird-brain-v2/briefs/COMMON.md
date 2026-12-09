# COMMON — every planner/builder of ar-weird-brain-v2 reads this (Arabic · AZTIKA night look · 780.29 s voice + 12 s CTA tail)

- **WHAT v2 IS:** the same script as v1 (videos/ar-weird-brain), re-recorded, made THE VIDEO #1 WAY (owner 2026-12-10) — like
  ar-costly-mistakes: a painted background is only a short "where + when" SUPPORTER; BUILDING THE SCENE is the work
  (characters + hero objects acting it out, counts, compares, timelines, the board, reveals ≈ 97 % of the screen).
  v1 is a GOOD SOURCE of ideas and code (its chapters/*.custom.tsx helpers, signature ideas, fixes) — copy what serves,
  but every v1 shot that stood ON a painted plate must now be BUILT. The plan: videos/ar-weird-brain-v2/plan.md (+ v1's plan.md for the story).
- Spine = THE BRAIN BOARD (shared BrainBoard): every chapter ends with its icon snapping into its socket + a red «خلل؟»
  tag; socket 10 PADLOCKED «؟» from the hook, opened in C11; at the end every red tag flips to «يحميك» / «يوفر طاقته»;
  then gold puppet strings drop onto the brain (the next video's tease).
- Motifs: (1) INSIDE YOUR HEAD — OUTSIDE (YouPerson in a BUILT everyday place) → HeadPortal → INSIDE (MindWorld: the mechanism
  as a machine) → back out — but NOT the same order in every chapter (see SHAPES). (2) «مخي خربان؟» — GlitchTag → the
  brain's real reason. (3) MEMORY = a TV series (MemoryReel).
- Look/motion/sound = the reference «وش أغلى شيء في الكون؟» (docs/kit/night.md, references/universe-claude/RECIPE.md —
  read §3 hook, §4 chapter incl. "VARY THE CHAPTER SHAPE", §6 ending incl. "A SHORT ENDING" — MOTION.md, SOUND.md).
  Night kit only, never white mode. Arabic on screen only (digits fine, NO Latin letters — not even a sleeping "z").

## The new rules (owner 2026-12-10) — they are why v2 exists
1. **AT MOST 5 BACKGROUNDS, as 2–5 s openers** — only these plates exist (public/ar-weird-brain-v2/bg/):
   balcony-night (hook + C11 recall) · living-room-door (C02 open) · new-place (C09 open) · bedroom-2am (C10 open) ·
   bridge-night (C11 open). Shown with PlateWorld look="natural" + slow push + PlateFx + YearBadge/place pill, then the
   story moves into BUILT scenes. Use Remotion `<Img>` (HTML layer / foreignObject) for plates, never a plain SVG `<image>`.
2. **BUILT places** (kit: RoomWorld, LabWorld, NightCity, DayWorld, ClassroomFront, StoryTable, StoryCrowd, GridFloor stages,
   Rays, Spotlight…) + hero objects (HeroObject on rays/podium, objects placed in the room): kitchen (fridge), café
   (cafe-table-set, coffee-cup), supermarket (store-shelf rows, shopping-cart, ceiling-speaker), library/study (desk-lamp,
   book-stack), hospital (LabWorld), the street (NightCity + traffic-light + red-car), the mall (shopping-bags + StoryCrowd),
   classroom (ClassroomFront), the cashier (cash-register), the sleep lab (LabWorld + brain-scan-monitor), the highway
   (NightCity road + steering-wheel), the thinker's stool (wooden-stool). A built place is FULL: floor, back wall, 2–4 props,
   light pools — never a bare stage with one object.
3. **THE FIRST FRAME IS THE PROMISE, BIG** (C01): at 0.2 s the glowing brain fills the frame with a red glitch crack and
   «؟» marks — then the balcony plate on «وانت واقف فوق مكان عالي». Check `node tools/still.mjs --at 0.2`.
4. **SHAPES** (plan.md table): FULL · PUNCH (one idea, one image, one reveal, few steps) · QUIZ (AZTIKA asks the viewer,
   a 1–2 s beat to guess with a visible «؟» timer/choices, then the answer) · TRY-IT (the viewer does it with the video).
   Each brief states its shape and follows it — two neighbouring chapters must not look alike.
5. **Studies are little stories with people** (volunteers walking through doors, a scientist reacting, the result shown on
   someone) — never empty grids, bars or diagrams alone.
6. **The first element of every shot is visible within 0.3 s** — no empty stage after a dive, a cut or at a new sentence.
7. **THE ENDING IS SHORT** (C12): recap ≤ 6 s → the flip (big «خلل» struck, «يحميك / يوفر طاقته» 100–120 px) → the strings
   tease → the comment line (a big box, chips ≥ 90 px) → the CTA built custom: `<CtaBoard x={560}>` + AZTIKA in the LEFT half,
   the RIGHT HALF FREE (YouTube's end-screen video box + subscribe go there); it holds the 12 s tail.

## Unchanged rules
- Numbers EXACTLY as spoken; approximations keep their word («أكثر من 90%», «حوالي نص»); fractions as words when spoken
  as words («الثلث», «ثلثين», «نص»); ranges in words. A count may tick but never HOLD an unspoken value.
- Text sizes: free text ≥ 56 px, pills ≥ 34 px (names/labels ≥ 48), key line 120–150 px, ONE gold key word per headline.
  Nothing over the key object. Check a `--phone` sheet.
- AZTIKA on the board / reveals / reactions / jokes / quizzes; OFF in the mini-stories. On board visits he stands at
  **smallRight**, and is OFF while every socket matters (recap / flip); never over the brain or a socket.
- **SAFETY (YouTube-safe, owner rule):** the call of the void is about an URGE, never an act. Never show a person falling,
  jumping, leaning over or lying near an edge; the person always STEPS BACK. «نط» / «وش لو نطيت؟» only as a whispered red
  thought that the gold survival reflex answers. Nothing sad/dark; C11's ending warm; the advice line («يستاهل تكلّم فيه
  أحد تثق فيه أو مختص») = two people talking in a warm light. Baader-Meinhof only as a word in a newspaper letter.
- Never WRITE a sensitive word on screen (library/censor-words.json) — show the idea.
- Sound gains stay 1.0 in sfx/Cxx.json (only ambience — crowd, wind, drone — may be lower). Risers rare. Phone buzz = kind "buzz".
- Every absolute time in Cxx.custom.tsx lives in a `const T = {…}` table at the top. sfx/Cxx.json times are absolute.
  BrainBoard data: import videos/ar-weird-brain-v2/board.json (never copy it). Planners: report each socket's exact snap
  time — the director writes it into board.json.

## Names on screen (Arabic letters, exactly)
غابرييل رادفانسكي · جامعة نوتردام · واقع افتراضي · حالة طرف اللسان · زهايمر · دودة الأذن · صور موسيقية لا إرادية ·
فيل بيمان · جامعة ريدينغ · ميشيل دروين · مايكل روثبرغ · هلوسة لمسية · بادر-ماينهوف · تيري مولين · أرنولد زويكي ·
ستانفورد · وهم التكرار · انحياز التأكيد · جامعة سيدني · كامبريدج · التشبع الدلالي · ليون جاكوبوفيتس جيمس · كريس مولان ·
جامي فو · ديجافو · إيغ نوبل · آن كليري · الفص الصدغي · إيوس فان سومرين · نوم حركة العين السريعة · النورأدرينالين ·
نداء الفراغ · جامعة ولاية فلوريدا · جينيفر هيمز. (The new recording may phrase things differently — the VOICE wins.)

## Cast (faceless StoryPerson + shared YouPerson; one identifying detail + name pill when named)
YOU = YouPerson (teal hoodie, gold rim) in every mini-story · Friend (C03) man + ghutra · Cashier (C10) cap + vest · Teacher
(C10) woman + hijab + glasses · Scientists labcoat (+ glasses), women scientists with long hair/bun · volunteers StoryCrowd ·
the guard inside the brain (C05, SignalGate).

## Shared pieces (src/videos/ar-weird-brain-v2/shared/, import from '../shared'; props in each file header)
BrainBoard (+ BoardStage, brainCamT, socketXY) · YouPerson + HeadPortal · MindWorld + NeuronPath · SignalGate · GlitchTag ·
MemoryReel · BubbleSin. Gallery pages brain…brain4 show v1's copies (identical code).

## Art (public/ar-weird-brain-v2/el/<name>.png)
v1 objects: glowing-brain · open-door · phone-charger · filing-cabinet · vr-headset · film-clapper · alarm-clock ·
ceiling-speaker · chewing-gum · headphones · smartphone · red-car · siren-light · old-envelope · sunglasses · giant-eye ·
silver-spoon · karaoke-mic · washing-machine · steering-wheel · puppet-cross · retro-tv · golden-shield · green-battery ·
gold-coins · gold-trophy · golden-hourglass · money-pile. NEW (arriving from Flow — use the shot's fallback if missing):
fridge · cafe-table-set · coffee-cup · shopping-cart · store-shelf · desk-lamp · traffic-light · shopping-bags · book-stack ·
cash-register · brain-scan-monitor · wooden-stool.

## Known mistakes from v1 (they cost fix rounds)
Empty arrivals after dives · AZTIKA over the brain on board shots · a plain `<image>` plate rendering black · small
thesis/comment text in the ending · a thinker drawn lying flat near a railing · a Latin "z" · labels at the frame edge or
over heads · the same chapter shape ten times.
