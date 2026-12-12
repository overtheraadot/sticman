# GitHub / web code search — cooking/kitchen scene (Remotion + Three.js / R3F)

Research only — no code was written, nothing was downloaded, no repo was
opened. All entries come from web-search snippets (2026-12-10) plus two
GitHub API license checks (THREE.Fire = MIT, confirmed; VolumetricFire =
no license file found). License is listed only where the snippet showed it;
"unknown" means verify before use.

Project this serves: stickman cooking/kitchen videos (Otong masak, warung,
tungku, etc.). Built in the Styx kit (Remotion + Three.js, render via
headless Chromium with `--gl=swangle`, software GL). **WebGPU-only
libraries are UNUSABLE here — ruled out where spotted.**

## Top picks (most useful first)

### 1. Kenney Food Kit — the base kitchen/food library (CC0, 200 models, GLB)
- URL: https://kenney.nl/media/pages/assets/food-kit/83086fa91c-1719418518/kenney_food-kit.zip
  (pack page: kenney.nl — Food Kit; also mirrored on Poly Pizza, see §6)
- What it is: 200 stylized low-poly food + kitchen props in one pack:
  FBX, GLB/glTF, OBJ, PNG. Includes exactly what a cooking scene needs:
  `cooking-knife`, `cooking-knife-chopping`, `cutting-board`, `frying-pan`,
  `pan`, `pan-stew`, `pot-stew`, `bowl`, `bowl-soup`, `bowl-broth`,
  `cooking-spoon`, `cooking-spatula`, `cooking-fork`, `whisk`, `rolling-pin`,
  plus raw AND cooked states of ingredients (`bacon` / `bacon-raw`,
  `meat-raw` / `meat-cooked`, `egg` / `egg-cooked`), fruit/veg halves
  (`apple-half`, `onion-half` — perfect for a chopping beat: swap whole
  model for half models on the cut).
- License: **CC0** (public domain, no attribution).
- Size: whole zip 4.39 MiB; individual GLBs are tiny (e.g. `bacon-raw.glb`
  18 KB / 40 tris, `salad.glb` 24 KB / 170 tris, per the 3dmodelhub mirror).
- Caveat: NO stove/oven/fridge in this pack — those are in Kenney's
  Furniture Kit (names start with `kitchen`).
- Why #1: one CC0 pack covers pot, pan, knife, board, bowl, spoon and
  chopped-state food in a single consistent low-poly style that matches
  the stickman look.

### 2. KayKit Restaurant Bits — kitchen + restaurant, raw/cooked/chopped states (CC0, 140+ models)
- URL: https://kaylousberg.itch.io/restaurant-bits
- What it is: 140+ low-poly cooking/food/restaurant-interior models,
  textured with a single 1024×1024 gradient atlas (downsampleable to
  128×128). Explicitly: "multiple foods broken up by ingredient and in
  different states (raw/cooked/chopped etc.)". Formats .OBJ, .FBX, .GLTF
  (no .glb listed — convert glTF→GLB in Blender, or load the .gltf).
- License: **CC0**, no attribution required. Paid tiers add 75+ extra
  models ($7.95) and .blend sources ($11.95); the free 140+ are enough.
- Why it matters: the only free pack found that ships ingredients in
  chopped state — the missing piece for a cutting scene without modelling
  anything. Also the best source for a kitchen/restaurant interior set.

### 3. Polyfork — individual kitchen models, named parts, CC BY 4.0 meshes
- Site: https://polyfork.dev — free low-poly GLB + drop-in ES module
  (`import { createAsset } from 'https://polyfork.dev/cdn/<name>.mjs'`
  returns a ready `THREE.Group`; R3F takes it via `<primitive>`).
  Every model shares one vertex-colored material, no textures.
- License: commercial use OK, no attribution required; **mesh files are
  CC BY 4.0** (credit if resharing the meshes). HD editions are Pro —
  the low-poly ones are free.
- Models found (all snippet-verified):
  - **Camp Dutch Oven** — https://polyfork.dev/asset/camp-dutch-oven-843dda —
    cast-iron pot, 0.32 m, lid is its own lift-off piece, 705 tris, GLB 77 KB.
    GLB: https://polyfork.dev/cdn/camp-dutch-oven-843dda.glb
  - **Cazuela Pot** — https://polyfork.dev/asset/cazuela-pot-79f0ee —
    40 cm stock pot WITH SOUP VISIBLE (broth, corn, potato, pumpkin, beef
    rib), lid on/off, 755 tris, GLB 82 KB. Best ready-made "pot of soup".
  - **Campfire Cook Tripod** — https://polyfork.dev/asset/campfire-cook-tripod-d95a1e —
    1.3 m tripod over a fire pit with hanging cauldron pot; the **pot is a
    named animated part** (swings on its pivot), 470 tris, GLB 52 KB.
    Closest thing to a traditional firewood cooking setup.
  - **Deck-Safe Clay Cooking Hearth** — https://polyfork.dev/asset/deck-safe-clay-cooking-c8345b —
    1×1 m raised clay-lined hearth, ash drawer, fuel opening, hotplate;
    **cold / flame / embers states**, detachable hotplate + pot rest,
    839 tris, GLB 98 KB. Closest to an Indonesian tungku (clay stove).
  - **Hob** — https://polyfork.dev/asset/hob-01fe88 — 0.6 m cooktop,
    622 tris, GLB 72 KB; knobs are named animated parts.
  - **Campfire** — https://polyfork.dev/asset/campfire-4390aa — beach
    campfire, stones + crossed logs + faceted flame, 614 tris (low-poly
    free; HD is Pro). Flame is detachable.
  - **Stone-Ring Campfire** — https://polyfork.dev/asset/stone-ring-campfire-8a0c6f —
    1.5 m stone ring, fire knob 0–1 (0 = cold ash, 0.3 = glowing embers),
    741 tris.
- Why: the only source found with a pot you can open, a pot that swings,
  and a clay hearth with flame states — all with named parts for animation.

### 4. mattatz/THREE.Fire — volumetric fire shader (MIT, confirmed via GitHub API)
- URL: https://github.com/mattatz/THREE.Fire
- License: **MIT** (LICENSE file, copyright 2015 mattatz — verified
  through the GitHub API, not just a snippet).
- What it is: ray-marched procedural volumetric fire as a `THREE.Mesh`
  (`BoxGeometry`, noise + fire texture). Usage from the README:
  `var fire = new THREE.Fire(tex); scene.add(fire);` then
  `fire.update(performance.now() / 1000)` per frame. Based on the paper
  "Real-Time procedural volumetric fire" (Alfred et al.).
- Files: `Fire.js`, `FireShader.js`, `Fire.png` (texture).
- Fit for us: **GLSL / WebGL — usable under Swangle** (not WebGPU).
  Caveats: old three.js API (pre-module era) — needs porting to current
  three/R3F; needs its `Fire.png` texture; a full volumetric box may be
  heavy in software GL — use small, and only one fire at a time.
- Related, NOT verified: **yomotsu/VolumetricFire**
  (https://github.com/yomotsu/VolumetricFire) — same paper, `VolumetricFire.js`
  UMD module, and its `examples/example2.html` is a full fireplace scene
  WITH a smoke particle system (see §5). **License: UNKNOWN** — the GitHub
  API license endpoint returns 404 (no license file in the repo). Verify
  before use. Also **housz/ThreeVolumetricFire**
  (https://github.com/housz/ThreeVolumetricFire) — modern port of yomotsu's
  with spline-deformable fire shape; license unknown.

### 5. Steam / smoke — two cheap, Swangle-safe techniques
- **Plume (Alexander Smith)** — https://www.alexandersmith.dev/lab/plume —
  steam off a coffee mug done with **ONE plane, no particle pool**:
  `PlaneGeometry(1, 1, 12, 48)`, vertex shader folds/twists it
  (Perlin twist + wind weighted by height² so the base stays on the cup),
  fragment shader scrolls one noise channel downward and thresholds it
  with `smoothstep(0.4, 1.0, smoke)` for the alpha. File:
  `src/components/scene/shaders/smoke.ts` (`SMOKE_VERTEX`,
  `SMOKE_FRAGMENT`). License: unknown (blog post, no repo link shown).
  Best steam technique found: 1 draw call, no per-frame CPU work.
- **Shane Brumback — Three.js Smoke Effect** —
  https://www.shanebrumback.com/articles/threejs-smoke-effect.html —
  beginner version: pool of `THREE.Sprite`s with a procedural puff
  texture (radial gradient on a 64×64 canvas, no image file),
  `createSmokePlume(scene, origin, count = 24)`; each puff rises, grows
  (`scale 0.8 + t * 3.5`), drifts with wind, fades `sin(t * π) * 0.45`.
  Tuning note in the article: darker color = smoke, lighter = steam.
  Uses only `Sprite` / `CanvasTexture` / `InstancedMesh` /
  `ShaderMaterial`, works from r128 up. License: unknown (article code).
- The yomotsu `example2.html` smoke system (see §4) is the third option:
  `THREE.Points`, 32 particles, custom vertex/fragment shaders with a
  `cubicOut` easing and a `shift` timing attribute, `smoke.png` sprite.

## 1. Fire (code)
- mattatz/THREE.Fire — see §4 (MIT, GLSL, Swangle-safe, needs porting).
- yomotsu/VolumetricFire + housz/ThreeVolumetricFire — see §4 (license
  unknown, verify first).
- **Ruled out: patch.gg "Fire"** (https://patch.gg/patch/fire) — real
  volumetric flames in shader math with campfire/torch/brazier types and
  wind/intensity/smoke/embers controls, BUT it takes over the whole frame
  (`new FireLayer(renderer)`, `layer.render(scene, camera)` replaces
  `renderer.render`, WebGL2) — does not fit the Styx/Remotion render
  pipeline. Do not use.
- **Ruled out: three.js forum "Three.Fire — GLSL to TSL" migration**
  (https://discourse.threejs.org/t/help-wanted-three-fire-glsl-to-tsl/86088)
  — the whole point of that thread is moving fire to TSL/WebGPU. WebGPU
  is unusable in our render.
- Cheapest fallback if shaders prove too heavy in Swangle: the Polyfork
  campfire models (§3) have faceted flame meshes built in — a static flame
  mesh + a flickering point light + scale pulsing via `interpolate()` is
  the cartoon-safe version (same choreographed-prop approach as the pirate
  pour).

## 2. Pot (boiling, steam)
- Models: Kenney `pot-stew` / `pan-stew` (§1), Polyfork Cazuela Pot with
  visible soup + lid on/off and Camp Dutch Oven with lift-off lid (§3),
  Poly Pizza "Cooking Pot" by Quaternius (CC0,
  https://poly.pizza/m/lMEdEOMg9L) and "Pot" by Zsky (CC BY,
  https://poly.pizza/m/09ljy2aKyP).
- Boiling surface: **no dedicated boiling-pot code found.** Closest
  reusable pieces:
  - **Montek — chai cup liquid shader in R3F**
    (https://www.montek.dev/post/real-time-fluid-shaders-in-react-three-fiber-a-deep-dive-into-chai-cup-liquid):
    custom GLSL liquid in `liquidRefractionMaterial.js` — surface tilts,
    wobbles and ripples as the cup moves; uniforms driven from React.
    Same trick works for a soup surface (wobble + ripple, no real fluid
    sim). License unknown (blog).
  - **three.js forum — "How to create bubble effect"**
    (https://discourse.threejs.org/t/how-to-create-bubble-effect/68003):
    bubbles as small planes with a flat texture, or `MeshPhysicalMaterial`
    with iridescence/dispersion for soapy bubbles; particle-system option
    via quarks.art. No ready-made boiling code, but the consensus technique
    is: rising bubble sprites/points over the liquid disc + the Plume
    steam plane (§5) above the pot.
  - **ghibli-threejs water skills** (MIT,
    https://github.com/nicksonthc/ghibli-threejs — already known from the
    pirate search): `threejs-webgl-underwater-effect` includes bubbles;
    its realistic-water shader is overkill for a pot but the bubble part
    is reusable.

## 3. Cutting / chopping
- **No ready-made chopping-animation code found** in three.js/R3F.
  Technique is choreographed, like the pirate pour: rig arm does the
  chop (the Styx rig already has a `cut` action, 26f, added 2026-12-08),
  knife prop moves up/down via `interpolate()`, and the ingredient swaps
  state on the cut beat.
- What makes the swap possible:
  - Kenney Food Kit (§1): `cooking-knife-chopping` model + whole/half
    pairs (`apple`/`apple-half`, `onion-half`, `mushroom-half`) + raw vs
    cooked states.
  - KayKit Restaurant Bits (§2): foods in raw/cooked/**chopped** states.
  - **Pocket Diorama — Low Poly Kitchen Kit** (PAID $17.99, but the
    **free sampler has 24 models**):
    https://pocketdiorama.itch.io/low-poly-kitchen-kit — 34 ingredients in
    cooking stages (raw, chopped/sliced, cooked, burnt) and, uniquely,
    **rigged staff/guests with 17 animations including Chop and Stir**.
    The sampler includes a rigged chef + customer with all 17 animations.
    License (sampler): use in personal/commercial projects, don't resell
    the files. This is the ONLY pre-made Chop/Stir animation clip found
    anywhere in this search. Paid kit; sampler is free.

## 4. Stirring
- **No dedicated stirring code found.** Same situation as chopping:
  choreograph it — spoon prop in a circle via `interpolate()` (circular
  path = sin/cos of frame), rig arm follows, soup surface wobbles
  (Montek liquid shader, §2).
- Only pre-made Stir clip: Pocket Diorama sampler (§3 above).
- Models: Kenney `cooking-spoon`, `cooking-spatula`, `ladle` (also in the
  Hot Pot pack below); Poly Pizza "Cooking Spatula" by Kenney (CC0,
  https://poly.pizza/m/VMluJiBnkx).

## 5. Steam / smoke
- See §5 (top picks): Plume single-plane shader (best) and Brumback
  sprite-pool plume (simplest); yomotsu example2 smoke points (third).
- All three are WebGL/GLSL, no WebGPU, and cheap enough for Swangle.
- Note: steam and smoke are the same technique with different color/
  opacity — Brumback's article says so explicitly.

## 6. Frying
- **No dedicated frying code found** (no oil-sizzle/bubble code, no
  frying-pan animation). Technique: reuse the boiling approach at small
  scale — bubble sprites on the oil surface + steam plane + a spatula
  flip via `interpolate()` (rotate the food item 180° on a beat, same as
  the pirate pour's prop choreography).
- Models: Kenney `frying-pan` (§1); Poly Pizza "Pan" by Quaternius (CC0,
  https://poly.pizza/m/f9my9iJZMv) and "Frying Pan" by Pichuliru (CC0,
  https://poly.pizza/m/u1SOUzLBQc); Cozy Kitchen Bits (§8) has a
  `FryingPan`; Mint.gg has a "Low Poly Frying Pan" (CC0, 19,480 tris —
  heavy, see §8 caveat).

## 7. Market stall / warung makan
- **1DesignTool — Night Market stall frames** —
  https://1designtool.com/3d/models/night-market-stall-frames — low-poly
  night-market food stall frame: dark-wood posts, gable roof, warm-red
  serving counter with steel top, back shelf of steamers/pots/bowls,
  red header sign with noodle-bowl emblem, string lights. **2,720 tris,
  161 KB GLB**, 2.6 × 2.9 × 1.9 m, 31 meshes / 7 named parts (animatable
  individually). Free commercial use, no attribution (1DesignTool library
  license; don't resell the file alone). Closest to an Asian food stall.
- **3DAssets.dev — Market Stall Frame Bare** (CC0) —
  https://3dassets.dev/assets/street-food-market-and-food-trucks-market-stall-frame--b7c13845 —
  3 m gazebo frame only (legs, eaves, rafters), **252 tris**, direct GLB:
  https://cdn.3dassets.dev/assets/34286/v1/model.glb — dress it yourself
  with counter/awning/signage. Same site's **Market vegetable stall**
  (CC0, 66.2k tris, 2.3 MB — too heavy for our style, but a reference for
  how a stocked stall is laid out):
  https://3dassets.dev/assets/fresh-produce-and-groceries-market-vegetable-stall-fdf54b43
- **Left It Running — Winter Village & Christmas Market Kit** (CC0) —
  https://leftitrunning.itch.io/winter-village-christmas-market-kit —
  31 models, 9,178 tris total, one 64×64 texture, GLB/FBX/OBJ/.blend:
  Gift Stall, **Food Stall**, mulled-drink pot over a fire, firewood pile,
  apple crate. Winter/Christmas themed — the stall shape is reusable, the
  snow/Christmas dressing is not.
- **Avramania — Food & Market** —
  https://avramania.itch.io/food-market — 84 models, **22 free (CC0)**:
  bread, meat, fish, veg, fruit, tableware (plate, bowl, serving jug,
  knife, fork, spoon), market fittings (butcher's rack, price board,
  scales, produce crate, spice sack). One 256×256 palette, flat shaded.
  Good for stocking a stall counter.
- No warung-makan-Indonesia-specific model found; the night-market stall
  (§7, first entry) is the closest base — recolour + a warung sign.

## 8. Free low-poly GLB models (catalogue)
| Model | Source | License | Tris / size |
|---|---|---|---|
| Food Kit (200: pot, pan, knife, board, bowl, spoon, spatula, whisk, raw/cooked food) | Kenney — §1 | CC0 | zip 4.39 MB; per-model ~18–24 KB, 40–170 tris |
| Restaurant Bits (140+: kitchen, food raw/cooked/chopped) | KayKit — §2 | CC0 | .GLTF/.FBX/.OBJ (no .glb listed) |
| Camp Dutch Oven (lid lifts off) | Polyfork — §3 | CC BY 4.0 (mesh) | 705 tris, 77 KB |
| Cazuela Pot (soup visible, lid on/off) | Polyfork — §3 | CC BY 4.0 (mesh) | 755 tris, 82 KB |
| Campfire Cook Tripod (pot swings) | Polyfork — §3 | CC BY 4.0 (mesh) | 470 tris, 52 KB |
| Clay Cooking Hearth (cold/flame/embers) | Polyfork — §3 | CC BY 4.0 (mesh) | 839 tris, 98 KB |
| Hob (cooktop, animated knobs) | Polyfork — §3 | CC BY 4.0 (mesh) | 622 tris, 72 KB |
| Campfire / Stone-Ring Campfire | Polyfork — §3 | CC BY 4.0 (mesh) | 614 / 741 tris |
| Cooking Pot / Pan / Stove / Sauce Pan | Poly Pizza bundles — §6 | CC0 (per model) | per-model pages; GLB/FBX download |
| Cozy Kitchen Bits (17: CookingPot, FryingPan, Kettle, CuttingBoard, Bowl, Spatula…) | https://munchkin-jonesy.itch.io/cozy-kitchen-bits | free commercial, no resell; credit appreciated | ~189 tris/model, 3,210 total; GLB/FBX/OBJ + 64×64 palette |
| Hot Pot & Shabu Shabu (32: donabe pot, shabu pot, portable gas stove, ladle, skimmer, tongs, food plates) | https://reodesuxz.itch.io/low-poly-hot-pot-shabu-shabu-pack-free-3d-assets | free commercial, no attribution, no resell | 15,874 tris total; GLB/FBX/OBJ/.blend |
| Cozy Campsite free sample (20: lit campfire, cooking pot, kettle, firewood bundle) | https://pricedproper.itch.io/cozy-campsite-free-sample | free commercial, no resell | GLB/FBX/OBJ, one 256×128 palette + glow map |
| Firewood bundle (bob + spin anim clips) | 3DAssets.dev — https://3dassets.dev/assets/pickups-and-collectibles-wood-bundle-d9f3119b | CC0 | 1.1k tris; GLB https://cdn.3dassets.dev/assets/19910/v1/model.glb |
| Campfire (burning/embers states, 338 tris) | kernelCAD — https://kernelcad.com/catalog/props/campfire/ | CC0 | 338 tris, ~1.0 × 0.7 × 1.0 m |
| Night Market stall frames | 1DesignTool — §7 | free commercial, no attribution | 2,720 tris, 161 KB |
| Market Stall Frame Bare | 3DAssets.dev — §7 | CC0 | 252 tris |
| Food Stall + mulled-drink pot + firewood (in 31-model kit) | Left It Running — §7 | CC0 | kit 9,178 tris total |
| Food & Market (22 free: knife/fork/spoon/bowl/plate, market fittings) | Avramania — §7 | CC0 | one 256×256 palette |
| Kitchen (121 models, mostly realistic) | Mint.gg — https://mint.gg/free-3d-models/category/kitchen | CC0 | median 19,400 tris / 1.2 MB — mostly TOO HEAVY; exceptions: Brass Cooking Pot 3,760 tris / 236 KB, Lidded Ceramic Pot 3,592 tris / 298 KB, Pizza Cutter 96 tris / 19 KB |
| Ultimate Food Pack (103 food models) | Quaternius — https://quaternius.com/packs/ultimatefood.html | CC0 | FBX/OBJ/Blend only — NO GLB, needs Blender export |
| Cooking Assets bundle (stove, Dutch oven, wok, knives, ladle, rice cooker…) | Poly Pizza — https://poly.pizza/bundle/Cooking-Assets-FKGoA2lmGL (by MilkAndBanana) | CC0 | per-model GLB/FBX |

### Poly Pizza individual models worth bookmarking (all snippet-verified)
- "Cooking Pot" by Quaternius, CC0 — https://poly.pizza/m/lMEdEOMg9L
- "Pan" by Quaternius, CC0 — https://poly.pizza/m/f9my9iJZMv
- "Pot" by Zsky, CC BY — https://poly.pizza/m/09ljy2aKyP
- "Sauce Pan" by Zsky, CC BY — https://poly.pizza/m/O6BkM3HLTr
- "Stove" by MilkAndBanana, CC0 — https://poly.pizza/m/c4V1vLlgpE
- "Pot of Stew" by Kay Lousberg, CC0 — https://poly.pizza/m/zXG0jZ4QiC
- "Stew Bowl" by Kay Lousberg, CC0 — https://poly.pizza/m/C00LVDQkXt
- "Cooking Spatula" by Kenney, CC0 — https://poly.pizza/m/VMluJiBnkx
- Kenney Food Kit bundle on Poly Pizza — https://poly.pizza/bundle/Food-Kit-vOc58LJ0ge

## Honest gaps (nothing useful found — say so plainly)
1. **Chopping animation code: NONE.** No three.js/R3F chopping code exists
   in the open. Only the Pocket Diorama sampler's Chop clip (§3) and the
   state-swap models (Kenney halves, KayKit chopped states). Plan: rig
   `cut` action + knife prop + ingredient swap on the beat.
2. **Stirring code: NONE.** Same — only the Pocket Diorama Stir clip.
   Plan: spoon prop on a circular `interpolate()` path + soup wobble.
3. **Frying code: NONE.** No oil/sizzle/fry-specific code or model with
   frying animation. Plan: reuse boiling bubbles + steam at small scale.
4. **Boiling-pot code: NONE as a unit.** Only pieces: liquid-wobble shader
   (Montek), bubble forum thread, Plume steam. A "pot boiling" still needs
   to be assembled from those three pieces — nobody published one.
5. **Tungku (Indonesian clay wood-stove): NO exact model.** Closest is
   Polyfork's Clay Cooking Hearth (Western-looking, cold/flame/embers
   states) and the campfire tripod. A real tungku will likely be
   code-built (like the Macy shop) or modelled in Blender.
6. **Warung makan: NO Indonesia-specific model.** Night-market stall is
   the closest base; needs recolour + warung signage.
7. **Indonesian food models: NONE found.** No nasi goreng, rendang, soto,
   bakso, tempe, sambal models in any free pack searched. Kenney/Quaternius
   food is Western (burger, pizza, bacon). Food-on-plate will need
   code-built or re-skinned generic bowls (KayKit/Kenney `bowl-soup` +
   coloured contents disc).
8. **Fire shader weight in Swangle is unverified.** THREE.Fire and the
   Plume steam shader are GLSL/WebGL so they *should* run under
   `--gl=swangle`, but nobody in these sources rendered them in headless
   Chromium software GL, and THREE.Fire is old-API. Test on one still
   before committing a scene to it; the safe fallback is a faceted flame
   mesh + flickering light (Polyfork campfire).
9. **Licenses to verify before use:** yomotsu/VolumetricFire (no license
   file), housz/ThreeVolumetricFire (not shown), Plume + Brumback + Montek
   articles (blog code, no license stated), Polyfork meshes (CC BY 4.0 —
   credit if resharing meshes), itch.io packs (free-commercial but
   no-resell terms differ per pack).
