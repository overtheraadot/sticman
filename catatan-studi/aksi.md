# AKSI — Character Actions for Stickman Videos (research only)

Date: 2026-12-10. Research only — no scene code was written.
Context: Styx kit (Remotion + Three.js, headless Chromium `--gl=swangle`, software GL).
Styx rig already has: idle, walk, talk, push, point, cross, flex, shrug, slump,
bounce, cheer, tired, tiredWalk, wink, lookSide, think, present, proud, eureka,
pull, wave, throw, scoop, dig, plant, harvest, cook, cut, pour.
Characters are flat 2D cut-outs, NOT full 3D humans — so a find is useful only
if it gives (a) joint angles / foot-hand targets over frames, (b) a phase
formula for a cycle, or (c) a pose + timing that can be re-keyed onto the
Styx rig. A 3D humanoid clip is timing/pose reference only.

Status: NOTHING was verified live (no repo cloned, no code run). All findings
are snippet/search-based — mark: **unverified**. Licenses are noted only
where visible in the search/page result; "unknown" = verify before copying
any code.

No WebGPU-only library is relied on below. The useful finds are Canvas 2D /
SVG / GSAP / plain JS / Three.js (WebGL) logic — portable as *angles and
formulas*, not as a renderer. Spine/Rive/OpenBone WebGL runtimes are listed
only as ruled-out / caution, not as a drop-in.

---

## Top 5 most useful finds

### 1. Stickman Kino — 58-pose rig, walk/run/jump/climb/fall/throw + 2-bone arm IK
- Repo: https://github.com/dsauce/stickman-kino
  (also seen as fork https://github.com/oxzoe/stickman-kino — same engine)
- License: **MIT** (shown on repo page; also DeepWiki: "distributed under
  the MIT License").
- What it is: agent-directed stickman films rendered as code, deterministic
  (one paused GSAP timeline, seeked frame-by-frame in headless Chrome —
  same determinism idea as Remotion).
- Useful files/functions:
  - `engine/sm-rig.js` — the whole rig. 58 poses stored as dictionaries of
    joint angles / segment offsets, relative to neutral `stand`.
    Joints: head rotation, torso tilt, `uaL/faL/uaR/faR` (upper/forearm),
    leg segments.
  - Motion cycles in `engine/sm-rig.js:46-120` — NOT raw keyframes; parametric
    sine/cosine oscillators keyed to timeline progress:
    - Walk: alternate leg swing + arm counter-swing + pelvis bob.
    - Run: higher stride frequency, more forward torso lean, higher knee lift.
    - Jump: root translated on a parabolic arc, pose `squat` → `jump` → `land`.
    - Climb: alternating vertical hand placements + foot stepping,
      restricted horizontal deviation.
  - Two-bone arm IK: `reach(x, y, t)`, `point(target, t)`, `tap(x, y, t)`.
  - `SM.poses` in `engine/sm-rig.js` is the extension point for a new pose
    (CONTRIBUTING.md); `SM.characters` holds 14 presets.
  - Docs: `docs/characters-and-poses.md`, `docs/engine-api.md`,
    `references/cookbook.md` (animator skill).
- Fit for Styx: BEST structural match. It is 2D Canvas/GSAP, not Three.js,
  so the code cannot be pasted into `rig.tsx` — but the pose-dictionary
  format and the cycle formulas (phase → sin/cos offsets) translate
  directly into Styx `ACTS` entries. This is the first place to look for
  run/jump/climb/fall pose numbers.
- Gap inside it: no swim, no carry-sack, no push-cart; README itself says
  "No two-figure interactions yet" (no handshake / carrying together).

### 2. ShengyuStudio — Two-Bone IK stick figure (run + jump + land, exact formulas)
- Article (real code from the game *Stickman vs Ink Beasts*):
  https://shengyugames.com/devlog/two-bone-ik-stick-figure-animation
  (published 2026-10-16, updated 2026-12-02; read in full 2026-12-10)
- License: **unknown** — no license visible on the article; the game code
  (`stickman.js`) is shown as excerpts, no repo URL was found in search.
  Verify before copying; treat as a *technique* reference.
- What it gives — the most copyable numbers in this whole search:
  - 2-bone IK solver, 6 lines (law of cosines), from `stickman.js`:
    `ik(r, tg, L1, L2, sign)` — clamp `d` to `[|L1-L2|, L1+L2]`, clamp the
    cosine to `[-1, 1]`, `ang = atan2(dy,dx) + sign*a`, return knee/elbow.
    Sign flips knee vs elbow (knees forward, elbows down/back).
  - Skeleton proportions: hip 31 above feet, thigh 16 + shin 16, shoulder
    17 up torso, neck 21, head r=8.6 centred 11 above neck, arms 13+13.
    Note: legs sum to 32 but hip is only 31 high — knees never lock.
  - Run cycle from ONE phase variable `P.ph`:
    `if (P.onGround) P.ph += dt * (4 + sp * .052); else P.ph += dt * 3;`
    Each foot: second foot half a cycle (`π`) behind. Foot target:
    `stride = 4 + 17*r, lift = 12*r` (`r` = speed fraction),
    `x = px + md*sin(ph)*stride + stance, y = py - max(0, cos(ph))*lift`.
    Hip bob: `-|sin(phase)| × 2.6` scaled by speed; idle = slow sine < 1.
    Off-hand swings opposite the legs on the same phase.
  - Air / jump: feet get FIXED targets under hip — tucked higher while
    rising (`tuck=1` when `vy<0`, else `0.5`), letting down while falling;
    dash spreads targets wide. Landing: 0.12 s timer, hip drops up to
    4.8 units while feet stay planted → IK bends knees, free squash.
    Torso lean: `clamp(P.vx/RUN, -1.6, 1.6) * .16`, dash lean `0.5`, hurt `-0.3`.
  - Attacks as short keyframe tracks: weapon angle `wa` + hand distance
    `hd` + hit window, sampled with smoothstep (`track(t, keys)`).
    Same pattern works for any prop-driven arm action (pour, pull rope).
- Fit for Styx: excellent. The "animate targets, not limbs" rule is exactly
  how Styx should add run/jump: two moving foot targets + IK (or, in Styx's
  FK rig, the equivalent foot-target → thigh/shin angles). The run/jump
  numbers above are the starting values to adapt, not gospel — Styx bone
  lengths differ.

### 3. animeStudio — MIT 2D/2.5D cartoon engine, Remotion-native, has laugh/cry/fall/carry
- Repo: https://github.com/denerFernandes/animeStudio
- License: **MIT** (14 stars, 10 forks, at 2026-12-10).
- Topics: `2d-animation, character-animation, inverse-kinematics,
  lip-sync, procedural-animation, remotion, svg, typescript`.
- What it is: deterministic 2D cartoon engine — SVG art bound to skeletons
  with IK, weighted secondary physics, squash & stretch, emotions, look-at,
  lip sync, clips. Renders to SVG and plugs straight into Remotion.
  Two styles: rigid cut-out parts (flat paper cut-out — closest to Styx's
  cut-out characters) and bending limbs.
- Useful files/functions (from README + commit diffs in search results):
  - `packages/kit/src/rig.ts` — `limbBones(o)`, `limbIk` (arm/leg chains,
    flat feet), `gait(g)` (walk/run cycles), `characterClips(o)`.
  - `characterClips(o)` — shared gesture clips, incl. the only ready-made
    laugh/cry clips found anywhere in this search:
    `idle, talk, wave, point, present, clap, cheer, dance, sing, think,
    shrug, laugh, cry, scared, jump, dribble, toss, teeter, pointUp, hold`
    (+ `flap` in a later commit).
  - `emotions(extra?)`, `blinkAndBreathe(period?)` — emotion pose control:
    `neutral, happy, joy, surprised, sad, smug, scared, angry`
    (+ `dead, determined, calm, excited` on human characters).
  - `packages/director/src/direct.ts` — director `ACTIONS` incl. `walk,
    run, fall, sit, lie, sleep, getUp, fly, carry, give, highFive, hug`.
    `carry` = piggyback: target climbs on carrier's back, arms around neck,
    legs held by carrier's hands. That is a *person* carry, not a sack —
    but it is the only carry choreography found with named steps.
  - `humanCharacter(look)` / `cartoonCharacter(look, …)` — personality
    walks `sneak, strut, tired, march, scaredRun`.
  - `FX_TYPES`: `surprise, exclaim, question, sweat, sparkle, dust,
    hearts, zzz, anger, impact, gloom, notes, stars, lightbulb, birds` —
    usable as tear/sweat/star props for cry/laugh/fall.
- Fit for Styx: closest Remotion fit in the list, and MIT. BUT it is a
  full SVG engine with its own skeleton — do not import it wholesale.
  Borrow: the clip *names + timing* for laugh/cry/fall, the emotion list,
  and the `gait()` idea. The actual angle values live in its `kit`
  package and were not extracted here (unverified — read `rig.ts` /
  `characterClips` before quoting numbers).

### 4. ShortsBlink — Remotion stickman, exact jump keyframes (stand/crouch/jump/land)
- Article: https://shortsblink.com/blog/stickman-video-with-code
  (Remotion 4.0.548, React 19, 1080×1920, 30 fps; code "type-checked and
  rendered" 2026-12-06 per the article; read in full 2026-12-10)
- License: **unknown** (article, not a repo; ShortsBlink also publishes a
  free `stickman-video SKILL.md` — licence of that skill not visible).
- What it gives — a complete, minimal Remotion `Stickman.tsx` that is the
  clearest template for adding a Styx action as keyframed angles:
  - `Pose = {armL, armR, foreL, foreR, legL, legR, shinL, shinR, hipY}`,
    0° = straight down, forearm angle added to upper-arm angle (FK).
  - `KEYS` at 30 fps (frames 0/20/30/45/60):
    - f0 stand: arms ±20, legs ±10, shins 0, hipY 0.
    - f20 crouch: arms ±40, fore ±60, legs ±35, shins ∓70, hipY +40.
    - f30 jump: arms ±145, fore ±10, legs ±5, shins 0, hipY −160.
    - f45 land: arms ±60, fore ±20, legs ±30, shins ∓50, hipY +30.
    - f60 stand again.
  - `poseAt(frame)` = `interpolate()` per joint with
    `Easing.inOut(Easing.cubic)`, clamp both ends; `limb()` = FK
    `start + (sin, cos) × len`.
  - Directing rules stated in the article: anticipation → action →
    follow-through (crouch 20f before jump); planted feet (recompute leg
    angles when pelvis moves); hold punchline pose 10–15f; silhouette test.
- Fit for Styx: directly translatable — Styx `ACTS` are the same shape
  (angles over frames via `interpolate()`). Use these numbers as the
  jump/crouch/land starting point and re-tune to Styx bone lengths.
  It covers ONLY jump; no run/climb/swim/laugh/cry.

### 5. stick-motion + Spielerando walk cycle — the foot-lock walk/run math
- stick-motion: https://github.com/cafermutluozkan/stick-motion
  - License: **unknown** (not visible in search results — verify).
  - `assets/starter.html` (single-file rig, GSAP from CDN), plus
    `references/rig-architecture.md`, `references/poses.md`,
    `references/anatomy.md`.
  - FK arms/head/torso, IK legs (`solveLegIK()` — law of cosines;
    `thighAngle = angleToFoot − kneeSign·B`). Poses specify legs as
    foot offsets from the ground line (`footLdx/footLdy/…`), fed through IK.
  - Deterministic foot-locked walk: `renderWalk()` / `gaitFoot()` — a
    closed-form function of time, planted foot provably does not slide.
    Hip translated by exactly ONE tween at constant speed; that speed must
    match `WALK.speed`. Pose library: `STAND, WAVE_UP, WAVE_DOWN, CROUCH,
    JUMP-PEAK` (small — run is a parameter change, not a new pose).
  - Proportions in `HEAD_R` units: torso 3.1, upper arm 1.55, forearm 1.4,
    thigh 1.9, shin 1.85, foot 0.85.
- Spielerando walk-cycle recipe: https://spielerando.com/en/recipes/walk-cycle
  - License: **unknown**; tested TypeScript, no dependencies (per page).
  - `walkPose(phase)` driven by DISTANCE moved, not clock — foot on ground
    stays put at any speed. Params: `stride` 16, `groundShare` 0.6,
    `stepHeight` 3, `bob` 1, `armSwing` 0.5 rad.
  - Key rule: `groundShare` > 0.5 = walk, < 0.5 = run. That one number
    turns the Styx walk into a run: shorten ground contact, raise
    `stepHeight`/`bob`, increase cadence.
  - Also ships a walk-check that names the frame where a foot slid.
- Fit for Styx: the run action should be built this way — walk cycle with
  `groundShare` dropped below 0.5 + lean + bigger lift — rather than as a
  pile of new keyframes. The foot-lock warning matters for Styx too:
  if the hip moves, recompute the legs or the feet skate.

---

## Per-action findings

### 1. Running — STRONG coverage
- ShengyuStudio (§2 above): full phase formula, stride/lift/bob/lean.
- Stickman Kino: run = walk with higher frequency + lean + knee lift.
- stick-motion / Spielerando: walk→run via `groundShare` < 0.5.
- animeStudio `gait(g)` + `scaredRun` personality walk.
- free_stick_man_video_skill (below): `assets/rig.js` walk/run.
- Flipbook Foundry (below): `run, jog, sprint` as separate glyph sets.
- Motion-design tokens (soilmass/motion-design-agent, via mulerun):
  walk 1.5 s slow / 1.0 s normal / 0.6 s fast / **run 0.4 s cycle**.
  Timing reference only, no angles.
- Recommended build: phase-driven run (Shengyu formula), ~0.4 s/cycle
  (~12f at 30 fps), torso lean forward, arms pumping opposite legs,
  airborne phase (both feet off ground briefly) — that airborne gap is
  what separates run from fast walk.

### 2. Jumping — STRONG coverage
- ShortsBlink (§4): exact 5-keyframe jump, frames 0/20/30/45/60.
- ShengyuStudio: tuck in air, land squash 0.12 s / hip −4.8, lean.
- Stickman Kino: parabolic root arc, `squat → jump → land`.
- SpriteRig-Engine (below): `jump` (crouch with 9-slice leg shortening)
  + `fall` + `land` as separate animations.
- stick-motion: `CROUCH` + `JUMP-PEAK` poses.
- animeStudio: `jump` clip; `hop` (squash & stretch) in Clayform docs.
- Recommended build: crouch (anticipation) → extend + hipY up on a
  parabola → tuck legs in air → land crouch → recover. Do NOT teleport
  the hip up without the crouch.

### 3. Climbing — WEAK. No limb angles found.
- Stickman Kino: climb cycle described only — "alternates vertical hand
  placements and foot stepping with restricted horizontal deviation"
  (`sm-rig.js:46-120`). No numbers in the snippets seen.
- Flipbook Foundry: `climb-up` action exists (glyph set, no angles).
- Roblox default Animate script (gist Sinxzy/3d562963abee0722993e2d46123b9e45):
  `climb` = asset id `507765644` only — a Roblox asset id, no angles,
  not usable.
- Super Mario Bros. Remastered wiki (JHDev2006): climb speeds only
  (`CLIMB_UP_SPEED 50 px/s`, `CLIMB_DOWN_SPEED 120 px/s`) — timing
  reference, no pose.
- Honest gap: nobody publishes a stickman ladder/tree climb as keyframed
  limb angles. Build it as choreography: body vertical on ladder, hands
  alternate gripping rungs above head, feet alternate on rungs, torso
  stays close to ladder, small hip sway side-to-side. Reuse Kino's
  description + arm-IK `reach()` to successive rung targets.

### 4. Swimming — WEAKEST. No stickman swim keyframes found.
- ONLY procedural swim code found:
  - Graphics Town (UW–Madison CS559 project, Three.js, primitives):
    https://drunkcaterpillar.github.io/graphics-town/
    License: **unknown**. Swimmer in `extras.js:432`, swim cycle in
    `07-08-parkobjects.js:1034`: "Shoulders windmill through a 2π-wrapped
    phase, opposite arms π apart; the elbow bends only through the
    underwater half of the stroke; knees follow |sin|, ankles lead by a
    quarter period." Body rolls and bobs, rides a Catmull-Rom spline.
    This is a 3D primitive-figure swimmer, not a stickman — but the phase
    rule is directly usable: arms = full circles, π apart; legs = flutter
    kick `|sin|`.
  - Clayform docs: https://clayform.sadelabs.site/docs/animation
    License: **unknown**. Roles table: in `swim`, `arm` paddles,
    `leg` tucks / does not step; clip types include a `swim` loop.
    No angles.
- Name-only references (no code): Ludo.ai animation presets —
  `Swim Forward` (front crawl, alternating arms + flutter kick, 3 s /
  1.3 s) and `Swim Idle / Tread Water` (sculling hands + cycling legs);
  Roblox Animate script `swim` / `swimidle` asset ids only.
- Honest gap: no stickman/2D-cut-out swim pose set exists in the sources
  found. Build as choreography: body horizontal, head above water line,
  arms windmilling (full 360° circles, opposite phase), legs flutter-kicking
  (small fast alternating bends), body bob/roll on the stroke phase, water
  line + splashes as props. Floating = same pose, slower phase, arms
  sculling small circles, legs gentle cycling.

### 5. Falling — MEDIUM (poses named, no angles)
- Flipbook Foundry: a whole pratfall set — `trip` (42 glyphs),
  `tumble, slip, stumble, faceplant, topple`, plus aerial `fall, land`.
  Glyphs are pose *reference* (what the silhouette looks like frame by
  frame), not angles — useful to copy the silhouette, not the code.
- Stickman Kino: `fall` is a named pose/cycle in the 58-pose rig.
- SpriteRig-Engine: `fall` animation exists alongside `jump`/`land`.
- animeStudio director: `fall` action; `hit` = thrown back spinning,
  lands on back, dizzy.
- platform-racer (below): `js/player.js` — jump/fall poses + squash &
  stretch + lean.
- Recommended build: trip = planted foot catches, body pitches forward,
  arms flail forward/up, then ground contact (faceplant = prone, arms out);
  tumble = rolling — rotate whole body + tuck. Falling (off something) =
  limbs splayed, then land crouch. The fall must read in silhouette.

### 6. Carrying heavy loads — NO direct code found (gap)
- Nothing found gives a sack/box-on-shoulder walk as keyframed angles.
- Nearest, all partial:
  - Flipbook Foundry: `carry, lift` actions exist (glyphs only).
  - animeStudio: `carry` = piggyback a person (see §3); `hold` clip.
  - Stickman Kino README: explicitly "no two-figure interactions yet …
    carrying things together" is on the roadmap.
  - Humanoid-robot research (COLA, DASH, Awesome-Humanoid lists) is
    reinforcement-learning whole-body control for real robots — NOT
    usable, listed only to say it was seen and ruled out.
- Recommended build (choreography, no source to copy): reuse Styx walk
  slowed ~50%, torso leaning forward (or back, if load is on the back),
  both arms up holding the load / one arm steadying it, knees bent deeper,
  shorter steps, occasional stagger + wipe-brow beat. Load = prop parented
  to shoulder/back, NOT part of the rig. Struggle reads from slow cadence
  + lean + bent knees, not from new limb math.

### 7. Pushing / pulling — NO direct stickman code found (gap; Styx already has both)
- Flipbook Foundry: `push, pull, drag` actions exist (glyphs only).
- Stickman Kino: `push` is a named pose/action (`push`/`climb`/`runTo`
  listed as effort gestures in the animator skill).
- Styx already has `push` and `pull` — the gap is only the *loaded*
  variants (cart / rope / dragging something heavy).
- Nearest usable numbers are from Unreal Engine, NOT stickman:
  UE5 push/pull tutorial (ai.locodev.dev/templates/push-and-pull-system):
  push speeds Light 190 / Normal 150 / Heavy 70 cm/s; pull 140 / 110 /
  50 cm/s; animation = a linked anim layer blended over normal pose by
  one weight (0 when holding nothing). Timing/feel reference only —
  UE5 Blueprints/C++ do not transfer.
- Cart-pulling deep-learning paper (Computer Animation and Virtual Worlds,
  2022, "Generation of cart-pulling animation…") — research, no code.
- Recommended build: reuse Styx `push`/`pull` + slow the walk, lean the
  torso INTO the push (or AWAY for a pull), arms locked straight to the
  cart/rope, feet taking short driving steps; rope = line prop from hands
  to load, kept taut. Heavy = slower + more lean + stagger steps.

### 8. Laughing — MEDIUM (clips named, no angles)
- animeStudio `characterClips`: `laugh` clip + `joy` emotion — the best
  lead; read `packages/kit/src/rig.ts` for its actual keys (unverified here).
- Flipbook Foundry: `laugh` emote (glyphs = silhouette reference).
- free_stick_man_video_skill: expressions incl. laugh in `GK.POSES`
  (pose names only in snippets seen).
- Roblox Animate script: `laugh` is a looping emote (asset id only).
- Motion-sticker ProSkills note (proskills.md): laugh peak = "light inhale,
  then smile/cheek peak, return" — a 4-beat (start/anticipation/peak/
  recovery) framing, not code.
- Recommended build: head thrown back, mouth open (face swap), torso
  shaking on a fast small sine (~6–8 Hz shake, small amplitude), one/both
  hands to belly, knees slightly bent, shoulders bouncing. The shake IS
  the action — a static laughing face without body shake reads as a smile.
  Add a real "hahaha" voice (per user laugh rule) — the sound sells it.

### 9. Crying — MEDIUM (clips named, no angles)
- animeStudio `characterClips`: `cry` clip + `sad` emotion; 3D gestures
  list also includes `cry`. Best lead, same caveat as laugh.
- Flipbook Foundry: `cry` emote (glyphs = silhouette reference).
- free_stick_man_video_skill: sad/cry faces in pose library (names only).
- Motion-sticker note: cry peak = "mouth pinched, ears droop, blink, one
  tear slides, recover" — tear as a prop, not a limb angle.
- Recommended build: head bowed, shoulders shaking on a slow sine,
  hands covering face / rubbing eyes, torso hunched (spine curl), tears =
  small blue droplet props falling from the eyes + a puddle gag if the
  story wants it. Shoulders shaking (not just a sad face) is what reads
  as crying vs. sad.

### 10. Other 2D stickman / cut-out rigs found (general reference)
- **free_stick_man_video_skill** — https://github.com/i-amraj/free_stick_man_video_skill
  License: **unknown** (not visible in snippets — verify).
  `skills/character-animation/SKILL.md` + `assets/rig.js` (`GK.createCharacter`,
  poses, IK, walk/run, talk/lip-sync, dance, expressions, hands, attach)
  + `assets/props.js` (~35 props + costumes) + `assets/demo.html` (12 s:
  walk-in, wave, talk, sit, dance). FK by rotation
  (`translate(joint) → rotate(angle)`, children inside parent group —
  same rule as Styx). Angle law: limbs hang +y, 0 = down, +90 = screen-left,
  −90 = screen-right, ±180 = up; elbow/knee relative to parent.
  Bone lengths: thigh 95 / shin 90 / foot 18, upper arm 62 / forearm 56,
  pelvis→sole 203; `GK.STRIDE` = 280 px/cycle. View rule: side view for
  walk/run/sit/kick/hop, front view for talk/point/wave/shrug. Poses
  (`GK.POSES`): `idle, relaxed, wave, pointR, pointL, pointUp, shrug, …`
  (full list not extracted — read `rig.js`). GSAP 3.12 is the only
  dependency. SVG-based, not Three.js — borrow pose numbers + angle law.
- **Stickman-animation-app (Stickmotion Studio)** —
  https://github.com/meghamsh738/Stickman-animation-app
  License: **unknown**. Single-page vanilla JS + Canvas 2D lab.
  `app.js`: 7 figure kits (`figurePresets`), motion library (walk, run,
  hero burst, stealth, …) procedurally solving joints with sinusoidal
  solvers; custom animator (48 frames, capture poses per joint, blend
  manual keyframes with template); PNG-sequence export. No per-action
  angles in snippets seen — read `app.js` motion solvers if needed.
- **platform-racer** — https://github.com/xfelinnee/platform-racer
  License: **unknown**. HTML5 Canvas platformer, vanilla JS.
  `js/player.js`: "bold stickman + skeletal animation + physics" —
  procedural skeletal run cycle, jump/fall poses, crouch/duck, fast-drop
  slam, squash & stretch, lean, glowing eye. Game code, not a video rig,
  but the run-cycle + squash code is the same family as Shengyu's.
- **SpriteRig-Engine** — https://github.com/Yahahahau/SpriteRig-Engine
  License: **unknown**. Plain HTML/CSS/JS (ES modules, no build).
  Sprite parts (head/body/arms/legs/eyes/mouth/eyebrows) on pivots in a
  parent/child hierarchy; keyframe (curve) tracks for x/y/rotation/scale
  + frame-by-frame sprite swaps; markers (e.g. `footstep`).
  Dummy character ships `idle, walk, jump (crouch + 9-slice leg
  shortening), fall, land`. Authoring via `tools/author_dummy_animations.mjs`
  through the engine API. Sprite-part rig, not a stickman line rig —
  useful for the *track* format (rotation keys + easing per part), not
  for limb angles.
- **stickman-engine (Python)** — https://github.com/miladshiri/stickman-engine
  License: **unknown**. Python engine (`stickman_engine.py`) + scene
  scripts + `MASTER_PROMPT.md`. API: `bob.pose(t, name, dur, ease, face)`,
  `bob.expression(t, face_name)`, `bob.walk_to(t, x, run=False)`,
  `bob.run_to(t, x)`, `bob.layer(kind, t0, t1)` (additive looping motion),
  `bob.hold(prop_name, …)`. Python, not JS — borrow the *API shape*
  (pose + additive layer + expression as separate channels), not code.
- **stickman-story (Remotion starter)** —
  https://github.com/ahmadaryanto/stickman-story
  License: **unknown**. Remotion + React + TypeScript + SVG. "Small set of
  reusable parts: a stickman, walking and sitting poses, a simple room, a
  camera, captions, three examples." Only walk + sit — too thin for new
  actions, but it proves the Remotion+SVG stickman shape.
- **doodle-anim** — https://github.com/feitangyuan/doodle-anim
  License: **MIT** (stated in README: "MIT License © 2026 feitangyuan").
  100% Canvas 2D + vanilla JS, zero assets, deterministic (seeded PRNG,
  `window.__seek(t)`). Action beats: `enter, walk, run, waitEmote, idle`;
  story presets `scare / chase / gather / meet / roster`. Hand-drawn
  doodle style, not Styx cut-out — borrow the deterministic-seek contract,
  not poses.
- **Flipbook Foundry** — https://flipbook-foundry.pages.dev/
  License: **unknown** (no licence visible on page). 93 actions, 2,614
  frames — but every frame is a GLYPH in a font, not code: playing an
  action = swapping glyphs 24×/s. Each frame carries planted-foot travel
  (no skating) + hand/foot/head anchors (for carrying / hand-meets).
  Action list (useful as a checklist, not as code):
  locomotion `walk, run, jog, sprint, sneak, tiptoe, march, skip,
  backpedal, skid-stop, start-run, shuffle-step, sneak-off`;
  aerial `hop, jump, leap, frontflip, backflip, fall, land`;
  pratfall `trip, tumble, slip, stumble, faceplant, topple`;
  transition `sit-down, stand-up, lie-down, get-up, crouch-down, rise,
  climb-up, hop-off, sit-on`; idle 14; gesture 13;
  emote `cheer, laugh, cry, panic, angry, dance, flex, shiver, victory,
  exhausted, huddle, cover, wobble, rub-hands`;
  interaction `push, pull, carry, lift, throw, catch, kick, punch,
  high-five, lean, knock, dig, scoop, toss-back, scoop-toss, drag, erase`.
  Do NOT try to import the font into Three.js — use it to check "does
  this action read in silhouette?" and to name the beats.
- **OpenBone** — https://github.com/UXCentury/open-bone
  License: **MIT**. Spine-style 2D skeletal animation + Rive-style state
  machines; runtimes for web (WebGL, Canvas, PixiJS, Phaser, Three.js…).
  NOT a source of ready action clips — it is an editor/runtime. Listed
  because it is MIT and has a Canvas (non-WebGL) runtime, so it is not
  automatically ruled out by the Swangle constraint the way a WebGPU-only
  tool would be. Still: adopting it would mean re-rigging Otong/Pak RT
  in its format. Do not adopt without a separate decision.
- **bungrahman/muse-video-skills** —
  https://github.com/bungrahman/muse-video-skills
  License: **unknown** (not visible in snippets). Muse skill pack incl.
  `skills/stickman_video/` (Canvas 2D line-art stickman, 2D camera) and
  `skills/hidup_video/` (living-world overlay). A skill/playbook, not a
  rig with action code — check it only if the Styx pipeline ever needs a
  second opinion on stickman staging.

---

## Ruled out / does NOT fit the 2D cut-out rig
- **Mixamo + three.js retargeting** (`SkeletonUtils.retargetClip`,
  `@three-ws/retarget` — https://nirholas.github.io/three-ws-retarget/,
  guide https://paprika3d.com/docs/guides/threejs-retarget-mixamo-animation).
  Mixamo clips are authored on a 52-joint 3D humanoid skeleton
  (`mixamorig:LeftArm` etc.). Retargeting needs bone-name canonicalisation
  + rest-pose correction (T-pose vs A-pose, per-bone rest offsets) + bone
  proportions. Otong/Pak RT have ~10 joints, flat cut-out parts, no
  clavicles/spine-chain/feet bones to map onto — coverage would fail the
  retargeter's own 50% minimum. Borrow ONLY the timing/pose idea
  (e.g. watch a Mixamo run clip, note when the knee peaks and how long
  the airborne phase is, then re-key it by hand). Mixamo clips are also
  Adobe-licensed assets, not MIT — do not redistribute.
- **Spine** (esotericsoftware/spine-runtimes): mature 2D skeletal tool,
  official Three.js runtime exists, but the editor is paid
  (Essential $69 / Professional $379 one-time, Nov 2026 prices) and
  runtimes require a Spine licence; no free ready-made run/swim/climb
  clips ship with it. Rive runtimes are MIT but Rive is a subscription
  editor and its strength is UI state machines, not character locomotion.
- **Humanoid-robot / RL papers** (COLA, DASH, Awesome-Humanoid lists):
  physics policies for real robots. No keyframes, no angles, no use.
- **UE5 push/pull, Roblox Animate script, Ludo.ai presets, OB:MP catalog**:
  either engine-locked (UE5/Roblox), asset-id-only (Roblox), or
  paid/generated previews with no code (Ludo/OB:MP). Timing/pose reference
  only.

---

## Honest gaps (say plainly)
1. **Swimming: no usable stickman code found at all.** Only the Graphics
   Town phase rule (arms windmill π apart, elbows bend underwater half,
   knees |sin|) + Clayform's "arms paddle" role. Everything else is a
   name or a paid preview. Swim must be choreographed from scratch.
2. **Carrying a heavy sack/box: no code found.** Only glyph names
   (Flipbook `carry/lift`) and a piggyback-person routine (animeStudio).
   Choreograph from Styx walk + lean + prop.
3. **Pushing a cart / pulling a rope / dragging: no stickman code found.**
   Only glyph names + Kino's `push` pose + UE5 speeds. Styx already has
   `push`/`pull` — the loaded variants are a choreography job (lean +
   slow walk + taut rope/cart prop), not a code import.
4. **Climbing: description only, no angles.** Kino's one-sentence cycle
   description is the entire published source. Choreograph with arm-IK
   rung targets.
5. **Laugh/cry: clips exist by name (animeStudio `laugh`/`cry`) but their
   angle values were NOT extracted in this search** — the next step is to
   read `packages/kit/src/rig.ts` `characterClips()` in animeStudio and
   `engine/sm-rig.js` `SM.poses` in Stickman Kino and copy the numbers
   (both MIT), re-tuned to Styx bone lengths.
6. **Licences: only 4 licences were actually seen** — MIT: Stickman Kino,
   animeStudio, doodle-anim, OpenBone. Everything else is "unknown" above
   and must be verified before any code is copied. The ShengyuStudio and
   ShortsBlink articles are the most useful technique sources and both
   are licence-unknown — use them as *technique* (formulas you re-derive),
   not as copy-paste, until verified.
7. **No repo in this search ships a ready "run + jump + climb + swim +
   fall + carry + push + laugh + cry" set for a Three.js cut-out rig.**
   The realistic build order is: (a) run + jump from Shengyu/ShortsBlink/
   Kino (numbers exist), (b) fall + laugh + cry from animeStudio/Kino
   (read the clip values), (c) climb/swim/carry/push-pull as choreography
   on top of the existing Styx walk/push/pull + props.

---

## Where to read next (in order)
1. `engine/sm-rig.js` in Stickman Kino — `SM.poses` + walk/run/jump/climb
   cycles (MIT, copyable numbers).
2. `packages/kit/src/rig.ts` in animeStudio — `gait()`,
   `characterClips()` (`laugh`, `cry`, `jump`, `fall`) (MIT).
3. ShengyuStudio article — re-derive the run/jump formulas for Styx bone
   lengths (technique, licence unknown).
4. ShortsBlink `Stickman.tsx` — jump keyframes as a Remotion pattern
   (technique, licence unknown).
5. `assets/starter.html` + `references/rig-architecture.md` in
   stick-motion — foot-lock walk math (licence unknown, verify first).
