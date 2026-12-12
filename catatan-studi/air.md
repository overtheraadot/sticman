# AIR — Water for Stickman Videos

Research only. No scene code written. Date: 2026-12-10.
Method: GitHub + web search, snippet-based findings. **Nothing was verified live
(downloaded, run, or rendered). Treat every entry below as UNVERIFIED until a
builder downloads it and tests it in the Styx kit.**
Render constraint: Styx = Remotion + Three.js, headless Chromium with
`--gl=swangle` (software GL). **WebGPU-only libraries are UNUSABLE here and are
listed under §10 as ruled out, not as recommendations.**
Licenses: noted only where visible in the search result. "Unknown" = verify
before use. Do NOT invent code — only the repos/models below were actually found.

---

## 1. River flow — animated flowing river / water current

### 1.1 three.js official `Water` (BEST BASELINE — MIT, WebGL)
- Repo: three.js (`mrdoob/three.js`), addon `examples/jsm/objects/Water.js`
- Import seen verbatim: `https://cdn.jsdelivr.net/npm/three@0.184.0/examples/jsm/objects/Water.js`
- Normal map seen verbatim: `https://cdn.jsdelivr.net/gh/mrdoob/three.js@r184/examples/textures/waternormals.jpg`
- What it does: flat reflective water plane; scrolling normal map bends the
  reflection, sun specular, `waterColor`, `distortionScale`, `fog`.
  Animate with `water.material.uniforms['time'].value += 1.0 / 60.0` per frame.
- Useful for: lake / still pond / slow river surface. It is a flat plane — it
  does NOT displace geometry, so a river needs a long thin plane + a flow
  direction faked by scrolling the normal map, or a custom vertex shader.
- License: MIT (three.js).
- Also in three.js: `Water2` / `Water2Mesh.js` (`three/addons/objects/Water2Mesh.js`,
  seen in a CodePen flood demo) — flow direction via `flowDirection: new THREE.Vector2(x, y)`,
  `color`, `scale`, two normal maps. WebGL version exists; the CodePen that
  demoed it used `three/webgpu`, so verify the WebGL `Water2` path before use.

### 1.2 boona13 / threejs-grass-water-shaders (MIT — BEST RIVER/POND FIT)
- URL: https://github.com/boona13/threejs-grass-water-shaders
- What it does: stylised animated grass + water shaders for Three.js,
  built for `three@^0.170`, WebGL2 (GLSL3 for grass; water shader is GLSL1).
- Useful files: `src/water/WaterPlane.ts` (drop-in stylised water surface),
  `src/water/WaterMask.ts` (`paintCircle` / `paintCapsule` — paint pond/river
  shapes into a float texture), `src/water/WaterNoiseLUT.ts` (procedural noise
  LUT, no asset needed), `src/water/waterShader.glsl.ts`.
  Demo renders both shaders on hilly terrain with a pond (`src/demo/main.ts`).
- Technique: 4-octave animated normals from a procedural noise LUT, each octave
  with its own scale/amplitude/rotation/flow direction; up to 32 expanding
  sine-envelope ripples, `water.spawnRipple(x, z, time)`, ~1.8 s fade;
  noise band on the mask edge for a soft shoreline.
  Example from README: `water.mask.paintCircle(0, 0, 12)` = pond;
  `water.mask.paintCapsule(0, -8, 14, -22, 1.6)` = river.
- License: MIT (README: "do whatever you want, attribution appreciated").
- Fit: very good for our cartoon style — stylised, cheap, pond + river in one
  plane, ripples callable from a splash event. Check GLSL version vs Swangle
  before adopting (water is GLSL1, grass is GLSL3).

### 1.3 nicksonthc / ghibli-threejs — realistic-water skill (MIT)
- URL: https://github.com/nicksonthc/ghibli-threejs
- What it does: 31 agent skills mined from one ~8,000-line three.js scene
  (r186, `WebGLRenderer` + EffectComposer), incl. a river with realistic water,
  waterfall, rain, night, koi, boat buoyancy + wake.
- Useful skills: `skills/threejs-webgl-realistic-water/` (depth-aware refraction,
  Beer–Lambert absorption), `skills/threejs-webgl-waterfall-effect/`,
  `skills/threejs-webgl-rain-effect/`, `skills/threejs-fish-school-boids/`.
- License: MIT.
- Caveat: realistic/photoreal-leaning, heavier than our cartoon look; take the
  technique (flow direction, depth colour, foam at shallows), not the whole scene.
  Already used once in this project for pirate rain (ghibli rain skill) — do not
  re-search it.

### 1.4 jasonkneen / tiny-world-builder — TinyShaderFX (license unknown)
- Skill page: https://skillmd.com/skills/jasonkneen/tinyworld-shader-fx
- What it does: procedural shader factories, no textures/render targets.
  `TinyShaderFX.makeWaterFlowMaterial(opts)` — flowing river/pond surface for
  flat planes; `makeWaterfallMaterial(opts)` — vertical falling-water curtain
  (UV.y = top→bottom); `makeFoamMaterial(opts)` — shoreline/splash/wake foam
  ribbon. Shared GLSL noise chunk `TinyShaderFX.GLSL_NOISE`
  (`fxHash`/`fxNoise`/`fxFbm`/`fxFresnel`/`fxPosterize`).
  Ocean water in `engine/landscape/water.js`: `flowDir` uniform, two layers
  flow along it and its perpendicular, `foamColor`/`foamAmount`.
- License: unknown — verify before use.

### 1.5 Other ocean/water shaders (heavier / older — for reference only)
- Nugget8 / Three.js-Ocean-Scene — MIT. https://github.com/Nugget8/Three.js-Ocean-Scene
  Lightweight procedural skybox + ocean for mobile. Ocean is a giant box centred
  on the camera, surface only 12 vertices / 12 triangles; waviness faked with
  2 scrolling normal maps (Blender ocean modifier). Cheap — good Swangle candidate
  for a sea horizon, overkill/complex for a river.
- achrefelouafi / OceanThreejs — MIT. https://github.com/achrefelouafi/OceanThreejs
  Ultra-realistic ocean, three.js r185 / WebGL2. Hybrid GPU FFT (Tessendorf) +
  multi-layer Gerstner swell, GGX BRDF, Jacobian foam, HDR reflections.
  Files: `src/Ocean/OceanRenderer.js`, `OceanSimulation.js`, `OceanMaterial.js`,
  `Shaders/water.vert.js` / `water.frag.js`, `Shaders/fftKernels.js`, `Foam.js`.
  Too heavy/photoreal for stickman video; note only as a Gerstner-wave reference.
- study-game-engines / three.js-ocean — MIT. https://github.com/study-game-engines/three.js-ocean
  Realistic water shader, `water-material.js`. Old (three.js r71 era) — outdated,
  do not use as-is.
- dgreenheck / threejs-water-shader — license unknown (DeepWiki page:
  https://deepwiki.com/dgreenheck/threejs-water-shader/1.1-system-architecture).
  `src/objects/Water.js` (vertex displacement + Fresnel) + `src/objects/Ground.js`
  (animated caustics), `src/main.js` orchestration, Vite + GLSL plugin.
  Caustics-on-pool-floor technique is the useful part for a pond.

---

## 2. Waterfall — falling water, foam/splash at the base

### 2.1 ghibli-threejs waterfall skill (MIT — BEST WATERFALL FIT)
- URL: https://github.com/nicksonthc/ghibli-threejs
  (skill page: https://www.skills.sh/nicksonthc/ghibli-threejs/threejs-webgl-waterfall-effect)
- What it does: waterfall that reads far and near — water tipping glassy over an
  overhanging lip, turning white/streaky as it accelerates, tearing into spray
  at a plunge basin; dark wet rock face behind; spray puffs with a 42° rainbow;
  ballistic droplets; rings + froth running across the pool; boulders at the foot.
- Technique: layered parabolic sheets (glassy at lip, aerated/streaky below,
  tearing into spray), side threads, wet ledged rock face, rising spray
  billboards, `ShaderMaterial` / patched `MeshStandardMaterial`, terrain height
  function + water SDF, water from `threejs-webgl-realistic-water`.
- License: MIT.

### 2.2 Unlit water shader with foam + waterfall particles (no license stated)
- Forum: https://discourse.threejs.org/t/unlit-water-shader-with-foam/11641
- What it does: unlit (NPR/cartoon-friendly) water shader that detects obstacles
  in the water and renders foam around them; supports perspective + orthographic
  cameras, fog, inline tonemapping; faster than the official realistic shaders.
  Same author added a waterfall: live demos linked from the thread, particle
  effect at the waterfall base using `THREE.InstancedMesh` + `MeshBasicMaterial`
  with a simple dissolve shader; foam spheres (`THREE.SphereBufferGeometry`).
  References the Unity waterfall tutorial series by Halisavakis
  (halisavakis.com — waterfall part 1 + 2).
- License: thread says "The code has no license so you can use it to whatever
  you like" — that is the author's claim in the forum, NOT a licence file.
  Treat as unknown; verify before use.
- Fit: the unlit/cartoon look matches our style better than photoreal water;
  the InstancedMesh foam-sphere splash is directly reusable for a waterfall base
  (and for any splash).

### 2.3 Leonxlnx / athenaion (license unknown)
- URL: https://github.com/Leonxlnx/athenaion
- What it does: massive ancient-Greek world built entirely in code with three.js,
  zero assets. "57 traced waterfalls with spray, mist and foam, plus a lagoon,
  a river with rapids and a sea with planar reflections." ~45k lines in 168 modules.
- Useful as: a reference for how to do many waterfalls procedurally (spray/mist/
  foam as separate passes). Too big to lift whole; find the waterfall module
  inside the repo first. License unknown — verify.

### 2.4 TinyShaderFX waterfall (see §1.4)
- `makeWaterfallMaterial(opts)` — vertical falling-water curtain, UV.y top→bottom.
  Simplest waterfall option if the ghibli one is too heavy. License unknown.

---

## 3. Rain — streaks, splashes, wet surfaces

### 3.1 ghibli-threejs rain skill (MIT — BEST RAIN FIT, WebGL)
- URL: https://github.com/nicksonthc/ghibli-threejs
  (skill page: https://www.skillsdirectory.com/skills/nicksonthc-threejs-webgl-rain-effect)
- What it does: clear / rain / thunderstorm driven by ONE eased wetness value
  (`WEATHER.rain`: clear 0, rain 0.7, storm 1). GPU rain streaks in a
  camera-following box slanted by wind, rain rings on the water, lightning
  (Poisson strikes, multi-pulse flashes, delayed Web Audio thunder), denser
  colder fog, slate/ink storm sky, wind gusts, wet (darker, glossier) materials.
  Stack: three.js `WebGLRenderer` (vanilla or R3F), `ShaderMaterial` /
  `onBeforeCompile` patches.
- Technique (from skill): one instanced quad (6 vertices), up to ~14,000 instances;
  box 26 × 14 × 26 m centred on camera; `p = cam + (fract(seed − t·speed/box) − .5)·box`,
  x/z drifted by wind; speed ~9.5 m/s ± 20%; streak axis = fall vector,
  length 0.32–0.54 m, width 1.2–2 cm; alpha fades under the water surface, at
  the box edge and near the lens. State pattern: base × factors, never multiply
  lights in place every frame (`weather-state.js` in `references/`).
- License: MIT. Already proven in this project (pirate storm rain).

### 3.2 myoshi2891 / ThreeJsProjects — RainEffect.tsx (R3F, license unknown)
- DeepWiki: https://deepwiki.com/myoshi2891/ThreeJsProjects/5.2-rain-effect-system
- What it does: R3F rain particle system. `Hope/src/components/three/RainEffect.tsx`
  renders a `THREE.Points` object; `Hope/src/scene/objects/Rain.ts`; performance
  adaptation in `Hope/src/utils/performance.ts` (`calculateRainCount()`).
- Technique: `BufferGeometry` with one position attribute, particles in a 60-unit
  cube; count 800 / 2000 / 4000 by device tier; procedural soft-circle texture
  from an HTML5 canvas (radial gradient); `PointsMaterial`; `useFrame` moves
  only the Y coordinate per particle and recycles it to the top; opacity fades
  with a scene state (`hopeFactor`).
- License: unknown — verify. Simplest R3F rain to copy if the ghibli GPU version
  is too much; note it is points (dots), not streaks, so it reads as drizzle
  unless streaks are added.

### 3.3 @daystruct/rain-atmosphere (MIT code, CC0 HDR)
- Page: https://www.daystruct.ai/capabilities/%40daystruct%2Frain-atmosphere
- What it does: one-draw-call rain streaks + bundled HDR environment lighting
  for R3F scenes. React 19, three.js 0.184, R3F 9. "MIT code; CC0 HDR environment."
- Caveat: a commercial reusable-source package (Daystruct); the page is a
  capability listing, not a GitHub repo — check what is actually free/downloadable
  before counting on it.

### 3.4 Ruled out for rain (WebGPU only — see §10)
- threejs-weathering (askalice): 24,000 rain streaks + 16,000 snowflakes, one
  instanced draw call each, splash rings on the ground, wet/puddle/drip states
  via `applyMaterialStatesTo()` — excellent on paper, but WebGPU. Do NOT use.
  Page: https://askalice.github.io/threejs-worldgen/weathering/
- ektogamat / threejs-conference: WebGPU + TSL collision rain (height texture,
  `createCollisionHeight.js` / `createCollisionRain.js`) — unusable here.

---

## 4. Flood — rising water, submerged ground

**Honest result: no ready-made flood library or repo was found.** What exists is
a technique, not a package:
- Animate the water plane's Y position upward over time (a "water level" slider).
  Seen in: Drain Nazaré V10 (https://codetap.org/project/drain-nazare-v10) —
  interactive water-level control smoothly lowers/raises the ocean plane to
  expose/submerge canyon terrain; translucent animated water surface. And
  metaverse-terrain `TerrainRegion.setWaterLevel()` / `setWaterEnabled()`
  (https://richardanaya.github.io/metaverse-terrain/) — but that library is
  WebGPU/TSL, so take only the idea.
- For our videos the flood is a choreographed prop, not a simulation: one water
  plane (from §1.1 or §1.2) whose `position.y` is keyframed upward in `takes.ts`,
  ground/props/characters keyframed to submerge progressively, splash rings
  spawned at the rising waterline (`spawnRipple`, §1.2), camera cutting to the
  waterline. No fluid sim needed.
- souranyp-stack / lost-at-sea — https://github.com/souranyp-stack/lost-at-sea
  (React + three.js WebGL2 + Rapier 2D + GSAP). A 404 page sunk in a tank of
  simulated water; drag/shake sloshes and splashes water over the headline;
  "AQUA flood" demo at `aqua.html`; code in `src/sank/` (`SankEngine.ts`,
  `SoftWater.ts`). Real 2D water sim in a tank — interesting reference for
  sloshing, but it is a tank demo, not a rising-flood scene, and the licence was
  not visible in the snippet (unknown — verify).

---

## 5. Swimming — character swimming, surface interaction, splashes

**Honest result: no three.js swimming-character code was found.** No repo in the
searches gives a swim cycle for a rigged character, and no R3F swim component
turned up. What was found is animation data, not scene code:
- Mixamo (Adobe) — https://www.mixamo.com/ — free with an Adobe ID, no Creative
  Cloud subscription required. Auto-rigger for bipedal humanoids + a 2,000+ clip
  motion-capture library including swim styles (freestyle, breaststroke,
  backstroke per forum reports). Export is FBX only (no GLB), royalty-free for
  personal/commercial/non-profit projects including films/games per Adobe's terms.
  Caveat for us: our stickman is a custom 2D cut-out rig (`rig.tsx`), NOT a
  Mixamo humanoid — Mixamo clips cannot be dropped onto Otong/Pak RT. Useful
  only as reference poses (what the arms/legs do in each stroke) for hand-keying
  a new `swim` action in `rig.tsx`, the same way `pour`/`dig` were added.
  Verify current Mixamo access terms before use (reports note access policy
  tightening; FBX-only export).
- 3DTexel "Swim Breaststroke Animation (Male/Female)" — Mixamo-skeleton GLB,
  5.0 s, in place. NOT free: 0.10 EUR per download + credits. Listed only to
  show the price of the shortcut; do not buy without an order.
  Pages: https://3dtexel.com/product/swim-neutral-breaststroke-male/ and
  https://3dtexel.com/product/swim-neutral-breaststroke-female/
- CMU Graphics Lab Motion Capture Database — mentioned in forum/mocap guides as
  a free source of swim mocap (BVH). No direct swim clip verified in this search;
  treat as a lead, not a find.
- Recommended approach (choreographed, like the pirate pour): new `swim` action
  in `rig.tsx` (arms sweeping in a freestyle/breaststroke sine, legs kicking,
  body horizontal, head above water), character positioned half-submerged at the
  water plane, forward motion by translating the character (not swimming in place),
  splash = expanding ripple rings (`spawnRipple`, §1.2) + white foam sprites at
  hands/feet + droplets (InstancedMesh spheres, §2.2). No sim required.

---

## 6. Fishing — rod casting, line, fish jumping, net

### 6.1 somphol / oceancraft-3d (license unknown — BEST FISHING LOOP)
- URL: https://github.com/somphol/oceancraft-3d
- What it does: self-contained 3D fishing game + boat-physics toy. Vanilla
  HTML/CSS/ES6 + three.js r128, no build step. Animated ocean (displacement-mapped
  plane 380×380, up to 112×112 segments, five sine/cosine wave components),
  boat buoyancy sampling wave height at four hull points (damped float, bow pitch,
  side roll, heading sway), hand-built boat (hull, deck, wheelhouse, mast, rod
  and reel, life ring, wake decal).
- Fishing loop (the useful part): hold to charge the cast → release to throw the
  bobber along a parabolic arc; splash particles + expanding ripples on landing;
  taut/bowed fishing line anchored to the rod tip; fish bite after a randomised
  wait; tension reeling minigame (needle in green zone, surges, line snap >100%
  tension, escape on slack); catch → logbook. Storm mode: rain, lightning,
  frenzied fish.
- License: unknown — verify before lifting code. r128 is old; take the loop
  design + the parabolic-cast / bobber / line-anchor technique, not the code verbatim.

### 6.2 daiyu3659 / fish (license unknown)
- Page: https://vibecruiser.com/v/daiyu3659--fish (repo: daiyu3659/fish on GitHub)
- What it does: browser 3D fishing game in a single HTML file, three.js r160,
  no build step, no backend. Hold to charge cast, release to throw (landing
  7–46 m by charge, camera follows the cast); bobber sinks on bite — reel in
  during the bite window; tension pointer (red = snap, yellow = escape); fish
  suddenly surge; 15 fish species (5 freshwater + 10 saltwater) with a collection
  log; procedural lakeshore + mountains, water ripples, bobber picture-in-picture,
  bird flocks, **jumping fish**, ripples + particles, Bloom + FXAA.
- License: unknown — verify. The jumping-fish + ripple + particle演出 is the
  part to study for "fish jumping out of the water".

### 6.3 paprika3d — "How to make a fishing game in three.js" (guide, not a repo)
- URL: https://paprika3d.com/docs/guides/make-a-fishing-game
- What it does: plain-words tutorial + one-file pasteable game. The core
  technique in one paragraph: water is ONE wave formula `height(x, z, t)`;
  every frame the water vertices move to it; the boat and the bobber ask the
  SAME formula for the height under them and sit there (boat also tilts with
  the wave slope). Cast = hold mouse/Space to charge a power bar, release and
  the bobber flies in an arc (farther on a full bar). Bite = random wait, then
  the bobber is pulled under for a short window; click in the window to catch.
- Useful because it is the smallest correct version of the whole fishing loop
  and it matches our "one wave formula" approach. No licence stated for the
  guide code — verify.

### 6.4 wass08 / under-the-sea (WebGPU — RULED OUT, reference only)
- README: https://raw.githubusercontent.com/wass08/under-the-sea/main/README.md
- What it does: night sea, 4,096 flying fish on GPGPU boids, fisherman on a
  bamboo raft under a paper lantern. "The fisherman casts a line: the splash
  scatters the school, calm returns, curious fish inspect the lure, one bites."
  Vite + TypeScript, three 0.186 WebGPU/TSL. The cast → splash-scatters-school →
  inspect → bite sequence is exactly the fishing beat we need — but it is
  WebGPU/TSL, so take only the sequence design, not the code.

### 6.5 Fishing line technique (general, from the finds above)
- Line = a line/curve from rod tip to bobber, re-drawn every frame
  (taut when reeling, bowed/sagging when slack — oceancraft-3d). In three.js
  that is a `THREE.Line` / `TubeGeometry` rebuilt from a quadratic Bézier each
  frame, or a `Line2` fat line. No dedicated "fishing line" library was found.
- Fish jumping = a fish mesh on a parabolic arc out of the water + splash
  particles + ripple ring on re-entry (daiyu3659/fish; oceancraft-3d splash).
  Choreograph it in `takes.ts` with `interpolate()` like the pirate pour, not a sim.

---

## 7. Pond — pond water, fish swimming underwater, ripples

### 7.1 souranyp-stack / koi-pond-garden (MIT — BEST POND)
- URL: https://github.com/souranyp-stack/koi-pond-garden
- What it does: ultra-realistic interactive Japanese koi pond garden, entire
  garden in ONE HTML file, no build step, no assets — every mesh/texture/sound
  generated procedurally in code. Three.js r160 (WebGL renderer).
- Features: 20 koi across 18 real varieties (Kohaku, Sanke, Showa, Ogon, Asagi,
  Tancho, Utsuri, butterfly long-fins, Gin Rin, Doitsu…), procedurally generated
  scales/patterns/fins; physically simulated water — live ripple simulation +
  Gerstner waves, real reflection + refraction passes, caustics, Beer–Lambert
  absorption; a full garden (arched bridge, pavilion, rock waterfall, sakura,
  bamboo grove, lotus, lilies, stone lanterns); pond life (frog that leaps on
  click, turtle, dragonflies); feed/stroke the koi (food pellets → fish crowd
  and jostle); cinematic film tour above AND below the water.
- License: MIT © 2026 Sourany Phomhome (per README).
- Fit: the most complete pond reference found. It is photoreal-leaning and a
  single huge file, so lift techniques (ripple sim, koi steering, caustics),
  not the file. Note: our kolam already has its own look/code and is PARKED —
  this is for FUTURE pond stories, not for rebuilding Kolam Bambu.

### 7.2 zz85 / random-sketches — "Koi" (license unknown, BEST FISH-SWIM TECHNIQUE)
- Blog: https://zz85.github.io/random-sketches/vibes/koi/BLOG.html
- What it does: koi pond seen from above, three styles (realistic / watercolour /
  ink) sharing the same fish + water sim. Plain ES modules, no build step.
- Fish technique (the useful part): each fish is a fixed mesh in rest pose bent
  in the VERTEX SHADER along a moving spine. Body = lofted tube, 52 rings ×
  24 points; spine = chain of 16 points, head leads, each later point follows
  at fixed spacing with bend limited to 0.2 rad; shader interpolates a
  Catmull-Rom curve through spine points, adds a travelling swimming wave
  `amp · env(s) · sin(phase − 5.4·s)` (head still, grows toward tail), fins lag
  behind (dorsal trails sway, tail trailing edge lags further, pectorals fold
  when gliding / spread to brake / inside-of-turn spreads further). Behaviour:
  wander, wall avoidance, separation, loose alignment; beat-and-glide rhythm
  (beat tail below 90% target speed, glide above 112%); tail frequency follows
  speed, amplitude follows thrust.
- Water: full-screen pass tracing each pixel through the moving surface, caustic
  pass, Beer–Lambert colour, photon-traced caustics, canopy reflections, sun glints.
- License: unknown — verify (zz85's sketches are usually MIT, but that was NOT
  visible in the snippet — do not assume).
- Fit: the spine-bend + beat-and-glide description is the clearest "how to make
  a fish swim believably" found. For our nila (grey-silver, not koi colours),
  reuse the spine/wave idea with a simpler fish mesh.

### 7.3 ghibli-threejs fish-school-boids skill (MIT)
- Skill page: https://www.skills.sh/nicksonthc/ghibli-threejs/threejs-fish-school-boids
- What it does: koi school with shader patterns, vertex swimming, calm boids.
  One neutral Blender mesh with animation weights in COLOR_0; per-fish variety
  patterns (kohaku, sanke, showa, ogon, tancho, asagi, kigoi, ghost) painted in
  the fragment shader; vertex-shader swimming with travelling tail wave, turn
  bend, flapping/tucking pectorals, fin flutter mirrored in the shadow depth
  material; calm boids traffic with patrol homes, look-ahead shallows + obstacle
  avoidance, clamped steering; fish rise to "kiss" the surface, spawning a
  ripple ring the water shader draws. Stack: `WebGLRenderer`,
  `MeshPhysicalMaterial` patched with `onBeforeCompile`, matching
  `MeshDepthMaterial` for shadows; mesh from headless Blender. Vanilla or R3F.
- License: MIT (via the ghibli repo).

### 7.4 SUDARSHANCHAUDHARI / ThreeJSASCIIKoiPond (license unknown, style mismatch)
- URL: https://github.com/SUDARSHANCHAUDHARI/ThreeJSASCIIKoiPond
- What it does: pond drawn in coloured ASCII letters, three.js. 12 koi in 5
  patterns; click drops 5 pellets with a ripple and koi turn/swim to eat them.
  A koi is a chain of dots: head leads with a slow sine wobble, body follows.
  Two-pass render (pond to off-screen target, then a letter-picking shader).
- Fit: ASCII style does NOT match our videos; useful only for the pellet →
  ripple → koi-steer-to-food behaviour, which is a 10-line steering rule.

### 7.5 Pond water surface
- Use §1.2 (WaterPlane + `paintCircle` pond + `spawnRipple`) as the first choice;
  §1.1 (official `Water`) as the simpler fallback. Underwater visibility: the
  koi-pond garden (§7.1) and zz85 (§7.2) both do a "camera below the surface"
  pass — our earlier underwater test (test_ikan) already proved camera-through-
  surface + gradient backdrop works; fish eating reads ONLY in profile, so keep
  that framing rule.

---

## 8. Well / pump — hydram pump, water from a pipe, water flowing uphill

**Honest result: NO hydram-pump code and NO hydram-pump GLB model were found.**
No repo, tutorial, or model in the searches is about a hydraulic ram pump
specifically. What was found is generic hand/electric pumps (models, §9) and
pipe-flow techniques (below). A hydram story will need a code-built pump
(cylinders + valves + pipes, like the Macy shop was code-built) plus a
choreographed water stream — do not expect a ready-made hydram asset.

### 8.1 Water flowing from a pipe (no ready repo — technique only)
- three.js forum, "How to create water falling out of pipe effect using shaders":
  https://discourse.threejs.org/t/how-to-create-water-falling-out-of-pipe-effect-using-shaders/81529
  A user asks for the same effect (water falling out of a pipe); the only answer
  in the snippet is a swirl-shader example (scrolling/rotating texture on a plane,
  `uTime`-driven swirl) — NOT a pipe-stream solution. No open-source pipe-flow
  example was linked. Treat as: no ready code found.
- three.js forum, "Liquids flowing throughout a pipe":
  https://discourse.threejs.org/t/liquids-flowing-throughout-a-pipe/64836
  Conclusion in the thread: three.js is a renderer, not a simulation library;
  suggested approach is particles + `useFrame()` with your own solver, or a
  scrolling texture on a plane with GLSL. No code found.
- codepawl / spume — https://github.com/codepawl/spume — GPU liquid solver
  (NVIDIA Warp): FLIP, whitewater, marching cubes, Blender add-on. Bakes jets,
  geysers and torrents into a MESH SEQUENCE loadable in Blender or three.js.
  Example in README: "A lateral torrent from a pipe (about 25 s at 0.15 m cells):
  `uv run spume --out out/outfall --inflow side --length 14 --width 6 --height 5
  --cell 0.15 --opening 1.2 --speed 7 --feed 3 --frames 60 --mesh-cell 0.2`".
  Requires an NVIDIA GPU + `uv` (Python 3.12). Licence not visible in snippet
  (unknown — verify). Fit: bake-only. It cannot run in our Swangle render, but
  a baked mesh sequence COULD in principle be played back — heavy, unproven for
  Remotion, and needs a GPU we do not have. Note as a lead, not a plan.
- Recommended approach (choreographed, like the pirate pour): a water stream is
  a curved tube/ribbon from the pipe mouth following a parabola (gravity) +
  scrolling foam texture + droplet particles (InstancedMesh, §2.2) + splash
  rings where it lands. "Water flowing uphill" = the same stream geometry, but
  the pipe runs uphill and the stream is INSIDE/ON the pipe (a scrolling
  texture inside a transparent pipe + droplets at the top outlet), with the
  pump's lever/valve animating — the story beat is the pump pushing it up, the
  visual is the pipe + the outlet stream, not a free uphill arc (water does not
  arc uphill on its own).

### 8.2 Pump models (see §9)
- Hand pumps, a windmill pump, and a 12-model pump pack were found (§9.4–9.6).
  None is a hydram pump. A hydram would be assembled from a hand-pump model +
  code-built pipes/valves, or built fully in code.

---

## 9. Free low-poly GLB models (water-related)

All models below are GLB loadable with `GLTFLoader` / R3F `<primitive>`.
"Triangles / size" only where the search result stated them — blank = not stated,
verify on download. Run every model through the GLB intake check skill before
placing it in a scene.

### 9.1 Boat
| Model | URL | Tris | Size | Licence |
|---|---|---|---|---|
| Small Fishing Boat (Polyfork) — 6 m open beach-launched fishing boat, high-bowed clinker hull, cuddy, tiller + outboard well, pot hauler, bilge-pump hose, pot buoys; animated parts: outboard, propeller, hauler | https://polyfork.dev/asset/small-fishing-boat-4ac0e3 — GLB: https://polyfork.dev/cdn/small-fishing-boat-4ac0e3.glb | 2,999 | 328 KB | CC BY 4.0 (mesh files; commercial use, no attribution required per page; do NOT resell the .mjs source or build a commercial asset generator from it) |

### 9.2 Fishing rod / fishing gear
| Model | URL | Tris | Size | Licence |
|---|---|---|---|---|
| Propped Fishing Rod (Polyfork) — 2.4 m rod, cork grip, small reel, butt on ground, middle in a forked stick, line + orange/cream float; animated: reel-crank; detachable: rod | https://polyfork.dev/asset/propped-fishing-rod-072978 — GLB: https://polyfork.dev/cdn/propped-fishing-rod-072978.glb | 788 | 90 KB | CC BY 4.0 (same Polyfork terms as above) |
| Fishing gear set (1DesignTool, Campground kit) — tackle box open on lures, blue rod + spinning reel in forked stick with bobber, bait bucket, 2 caught fish on grass; 11 named parts, 32 meshes | https://1designtool.com/3d/models/campground-fishing-gear | 1,956 | 166 KB | Free commercial use, no attribution; NO resale/redistribution of the file on its own or in a model pack |

### 9.3 Net
| Model | URL | Tris | Size | Licence |
|---|---|---|---|---|
| Fishing Net Heap (Polyfork) — Aegean fishing net heaped on quay stones | https://polyfork.dev/asset/fishing-net-heap-d0ce10 — GLB: https://polyfork.dev/cdn/fishing-net-heap-d0ce10.glb | 923 | not stated | CC BY 4.0 (Polyfork terms) |
| Ghost Net Drape (Polyfork) — lost fishing net 2 m across draped over reef, coarse open mesh, float line, torn hanging corner; animated: torn-flap | https://polyfork.dev/asset/ghost-net-drape-50890a — GLB: https://polyfork.dev/cdn/ghost-net-drape-50890a.glb | 788 | 128 KB | CC BY 4.0 (Polyfork terms) |

### 9.4 Pump
| Model | URL | Tris | Size | Licence |
|---|---|---|---|---|
| Hand Water Pump (Polyfork) — cast-iron hand pump ~1.2 m tall on 1×1 m square; named node: handle | https://polyfork.dev/asset/hand-water-pump-448037 | 626 | not stated | CC BY 4.0 (Polyfork terms) |
| Frontier hand water pump (3DAssets.dev, Frontier Post) — iron hand pump on stone base, angled lever, projecting spout; 1.01 × 1.69 × 0.93 m; static | https://3dassets.dev/assets/frontier-hand-water-pump — GLB: https://cdn.3dassets.dev/assets/242/v1/model.glb | not stated | not stated | CC0 1.0 |
| Windmill Water Pump (3DAssets.dev, Wild West Frontier Town) — 16-blade fan wheel, tail vane, braced 4-post tower 6.4 m high, pump rod to cast well head, timber trough; 2.23 × 8.76 × 3.38 m; animation: spin | https://3dassets.dev/assets/wild-west-frontier-town-windmill-water-pump-8d887250 — GLB: https://cdn.3dassets.dev/assets/30094/v1/model.glb | 1,300 | not stated | CC0 1.0 |
| Pump + compressor pack, 12 models (vinish.dev) — centrifugal water pump, cast-iron hand pump (pitcher pump on a well), submersible pump with hose, petrol transfer pump, vertical inline pump, booster skid, etc. | https://vinish.dev/free-3d-models/pumps-and-compressors | 1,786–18,298 per model | 50–647 KB per model | CC BY 4.0 |
| Electric Water Pump (aizity.com, "Water Pump" by OOtis_Pro on Sketchfab) — blue ribbed motor, orange fan cover, black housing, inlet/outlet ports; ~0.9 × 0.8 × 1.2 m | https://aizity.com/assets/free-3d-model-download/water-pump-3d-model | 150,430 polys | 6.6 MB GLB | CC BY 4.0 — TOO HEAVY for our low-poly scenes; listed only to rule it out |

### 9.5 Well
| Model | URL | Tris | Size | Licence |
|---|---|---|---|---|
| Village Well (Polyfork, Medieval Village Kit) — round stone well, wooden roof, crank + hanging bucket; animated: crank; detachable: bucket | https://polyfork.dev/asset/village-well-f8e361 — GLB: https://polyfork.dev/cdn/village-well-f8e361.glb | 788 | 86 KB | CC BY 4.0 (Polyfork terms) |
| Country Well (Polyfork, Chile: Fiestas Patrias) — farmyard well, pulley, round curb 1.4 m across, 0.8 m high, open shaft down to y=0; animated: pulley; detachable: bucket | https://polyfork.dev/asset/country-well-8feec8 — GLB: https://polyfork.dev/cdn/country-well-8feec8.glb | 864 | 94 KB | CC BY 4.0 (Polyfork terms) |

### 9.6 Bucket
| Model | URL | Tris | Size | Licence |
|---|---|---|---|---|
| Bait Bucket (3DAssets.dev, Quiet Lake Fishing) — open tapered bucket, thick rim, visible interior, arched handle; 0.421 × 0.56 × 0.412 m; static | https://3dassets.dev/assets/quiet-lake-fishing-bait-bucket-c5e88532 — GLB: https://cdn.3dassets.dev/assets/22410/v1/model.glb | 688 | not stated | CC0 1.0 |

### 9.7 Model gaps
- **Hydram pump: none found.** No GLB of a hydraulic ram pump on Polyfork,
  3DAssets, 1DesignTool, vinish.dev, or Sketchfab-via-aizity in these searches.
- **Fishing net that can be cast/thrown: none found.** Both nets above are
  static heaps/drapes. A cast net must be choreographed (a net mesh scaled/
  opened along a parabola in `takes.ts`) or code-built.
- **Wooden/bamboo boat (perahu, sampan): none found.** The only boat is the
  Polyfork fishing boat (Western clinker hull). A kampung perahu would need a
  code-built hull or a new model search.
- **Waterwheel / kincir air: none found in this search** (windmill pump found
  instead — different machine). Search again under "waterwheel" if a kincir
  story is ordered.

---

## 10. Ruled out — WebGPU-only (UNUSABLE in Swangle render)

Do not adopt these; listed so nobody re-finds them and wastes a build:
- **threejs-water** (askalice, Ocean + Rivers + lakes, 16 Gerstner waves,
  1 draw call sea) — https://askalice.github.io/threejs-worldgen/water/ —
  WebGPU (`WebGPURenderer`) only. The river-flow + foam + whitecaps design is
  good; the code is not usable here.
- **threejs-weathering** (askalice, rain/snow/lightning/wet materials) —
  https://askalice.github.io/threejs-worldgen/weathering/ — WebGPU only.
- **VoxelBoy / threejs-particle-fluids** (MIT) —
  https://github.com/VoxelBoy/threejs-particle-fluids — GPU particle fluids
  (liquids, soft bodies, cloth, smoke), presets incl. Water Drop splash,
  Dam Break flood, Buoyancy ducks. "Requires three.js r184 and a browser with
  WebGPU (no WebGL fallback)." MIT licence, but unusable in our render.
- **ektogamat / threejs-conference** — https://github.com/ektogamat/threejs-conference —
  WebGPU + TSL rainy alley, collision rain, wet ground. Unusable.
- **wass08 / under-the-sea** (§6.4) — three 0.186 WebGPU/TSL. Unusable.
- **metaverse-terrain** — https://richardanaya.github.io/metaverse-terrain/ —
  TSL, requires `WebGPURenderer`. Unusable (only its `setWaterLevel` idea transfers).
- **codepawl / spume** (§8.1) — needs an NVIDIA GPU + Warp; bake-only, not a
  runtime option for us.
- **MengTo water-crystal-skill-vfx** (SKILL.md MIT, via
  https://affpapa.org/en/nevibecode/skills/water-crystal-skill-vfx) — water orbs,
  beaded streams, splash crowns, caustics; requires WebGL2 + HalfFloat render
  targets + a baked 96³ noise texture. Not ruled out on WebGPU grounds, but
  heavy and unproven in Swangle — test before any use.

---

## 11. Honest gaps (nothing useful found)

1. **Flood** — no flood library/repo. Technique only: keyframe the water-plane Y.
2. **Swimming character** — no three.js/R3F swim code. Only Mixamo animation
   data (FBX, humanoid-only, cannot drop onto our stickman rig) as pose reference.
3. **Hydram pump** — no code, no tutorial, no GLB model anywhere in these searches.
4. **Water from a pipe / water uphill** — no ready code; two forum threads end
   with "no example found / build it yourself with particles or a scrolling texture".
5. **Fish jumping out of the water** — no standalone clip/code; only as a small
   moment inside two fishing games (§6.1, §6.2).
6. **Cast net / perahu / kincir air GLB** — none found (see §9.7).
7. **Rain splashes on the ground as individual rings** — only as part of the
   ghibli rain skill (rain rings on water) and threejs-weathering (WebGPU);
   no small standalone splash-ring snippet was found. The `spawnRipple` in §1.2
   covers the same visual for pond/river.

## 12. What to try first (when a water story is ordered)

1. **Pond/river surface: §1.2 boona13 WaterPlane (MIT)** — paint pond with
   `paintCircle`, river with `paintCapsule`, ripples with `spawnRipple`.
   Fallback: §1.1 official three.js `Water`.
2. **Rain/storm: §3.1 ghibli rain skill (MIT)** — already proven in the pirate
   scene; one wetness value drives streaks + rings + lightning + wet materials.
3. **Waterfall: §2.1 ghibli waterfall skill (MIT)** — parabolic sheets + spray
   billboards + plunge-basin rings. Simpler fallback: §2.2 unlit foam shader +
   InstancedMesh foam spheres (verify licence first).
4. **Fish underwater: §7.2 zz85 spine-bend technique + §7.3 ghibli boids skill
   (MIT)** — travelling tail wave, beat-and-glide, surface-kiss ripple rings.
   Fish mesh: simple lofted tube, nila grey-silver (NOT koi colours).
5. **Fishing loop: §6.1 oceancraft-3d loop design + §6.3 paprika3d one-wave-formula**
   — charge cast → parabolic bobber → splash + ripples → bite window → reel.
   Verify oceancraft licence before lifting code.
6. **Models to download first: Polyfork Small Fishing Boat (2,999 tris, 328 KB),
   Propped Fishing Rod (788 tris, 90 KB), Village Well (788 tris, 86 KB),
   3DAssets Bait Bucket (688 tris, CC0), 3DAssets Windmill Water Pump
   (1.3k tris, CC0, spin animation).** All via GLB intake check first.
7. **Swim / flood / hydram / pipe-flow: choreograph, don't simulate** — new
   `swim` action in `rig.tsx`, keyframed water-plane Y, parabolic stream tube +
   droplets, code-built hydram from pipes/valves. No sim library fits our render.
