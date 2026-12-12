# Desa / Village Life — GitHub + Web Code & Model Search

Date: 2026-12-10. Research only — no scene code written.
Scope: Styx kit (Remotion + Three.js, headless Chromium `--gl=swangle`, software GL).
**WebGPU-only libraries are UNUSABLE here and are ruled out below.**
Status: **snippet-based, UNVERIFIED live** — nothing was downloaded, rendered or
licence-checked in full. "Unknown" means verify before use. Triangle counts /
file sizes are as stated on the source pages found, not measured by us.

## Top finds (use these first)

1. **PSX Kampung Malam — Indonesian village props (FREE, CC BY 4.0)** —
   https://wahyuunt97.itch.io/psx-kampung-malam
   The single most on-brief find: a real Indonesian kampung pack, not a generic
   medieval village. 11 models, 21,244 tris total, GLB + FBX, real-world scale,
   pivot on floor, one mesh + one material per model.
   - `Pos Ronda` — 4,868 tris, 3.4 × 2.9 × 3.1 m, night-watch hut on stilts,
     rusty zinc roof, bench, table and kentongan (exactly §5).
   - `Kentongan` — 1,366 tris, 0.9 m, hollow wooden slit drum.
   - `Gerobak Bakso` — 3,762 tris, street cart with glass display, pot, stool
     (street vendor life, §1/§6).
   - `Tiang Listrik` — 3,272 tris, 3.9 m, old wooden power pole + sagging cables.
   - `Sumur Timba` — 1,718 tris, stone well with roof/roller/rope/bucket.
   - Also: `Motor Bebek` (2,316 tris, 90s underbone motorbike), `Gentong`,
     `Kendi`, `Nisan Kayu/Batu`, `Keranda`.
   - Licence: CC BY 4.0, credit `"PSX Kampung Malam" by WAHYUUNT97 (CC BY 4.0)`;
     do not resell/re-upload the pack alone. Style caveat: PS1-style
     (128–512 px textures, 15-bit colour, nearest filtering) — reads as
     horror/retro at night; daytime kampung use needs a palette/texture check.
2. **Polyfork — free low-poly three.js catalogue (free GLB + ES module, R3F-ready)** —
   https://polyfork.dev (individual asset pages below)
   Every asset: real-world scale, origin on ground, flat-shaded vertex colours,
   no textures, `import { createAsset } from '…cdn/….mjs'` returns a ready
   `THREE.Group`, or plain GLB via `GLTFLoader`; R3F via `<primitive>`.
   Licence as stated on the pages: "Commercial use: games, apps, client work,
   anything, no attribution required. The mesh files are also CC BY 4.0"
   (verify the CC BY vs no-attribution wording before commercial use;
   do not resell the `.mjs` source or build a commercial asset generator).
   Best village picks: Market Stall 592 tris / 64 KB; Convenience Store
   920 tris / 102 KB (animated doors); Village Shopfront 2,208 tris / 248 KB;
   Toy Town School 2,707 tris / 306 KB; Street Lamp 378 tris (low-poly ed.);
   One-Room Schoolhouse 1,338 tris / 145 KB. HD editions are Pro/paid —
   use only the free low-poly editions.
3. **kayquer/kit-cidade-lowpoly — 207 free CC0 GLB city models (GitHub)** —
   https://github.com/kayquer/kit-cidade-lowpoly
   CC0 1.0, flat colours, no textures, max 1,500 tris per model. Houses
   (5 standards, some worn), shops, public services, modular roads/terrain
   tiles (2×2), street furniture, vehicles. `models/catalogo.json` lists
   every model with triangles/size/description; `src/cena_cidade.py` is a
   sample neighbourhood. Folder/file names are Portuguese
   (e.g. `residencial/casa_simples.glb` = small house) — the README catalog
   gives English names. Style is Brazilian city, not Indonesian kampung,
   so use for street layout / houses / roads, not as-is kampung houses.
4. **KayKit City Builder Bits 1.0 — 41 CC0 models, incl. street furniture (GitHub)** —
   https://github.com/KayKit-Game-Assets/KayKit-City-Builder-Bits-1.0
   CC0 1.0, FBX/glTF/OBJ, one shared gradient atlas texture (1024×1024,
   downsampleable). Per-model tris from the mirror listing:
   bench 44, streetlight 176, road straight 58, road corner 152,
   road junction 170, buildings 828–1,885, cars ~1,200 each, watertower 146.
   Tiny tris = ideal for background streets. Also relevant KayKit packs
   (same author, CC0, GitHub org `KayKit-Game-Assets`): Furniture Bits
   (interiors), Forest/Nature Pack (trees/rocks/fences). No mosque/school/
   market stall in this pack — it is streets + small buildings + cars.
5. **Patch.gg — Crowds and navigation (MIT code, CC0 art)** —
   https://patch.gg/patch/crowds
   Recast/Detour navmesh (via `recast-navigation-js` by Isaac Mason, MIT)
   + crowd system for three.js. Copy `src/navigation.js`, `src/crowd.js`,
   plus `src/walker.js` (rigged characters) or `src/figures.js` +
   `public/models/mannequin.glb` (instanced mannequins for big crowds).
   API: `initNavigation()`, `new Navigation([floorMesh, wallsMesh],
   {agentRadius, agentHeight, stepHeight})`,
   `new CrowdSystem(nav, {home, maxAgents: 200, speed: 3})`,
   `crowd.goTo(...)`, per-frame `nav.update()` + `crowd.update(dt)`;
   members expose `m.x/m.y/m.z, m.vx/m.vz, m.speed`.
   **Fit note for Styx/Remotion:** this is a live-loop crowd (frame `dt`),
   not a deterministic Remotion `frame → pose` function. Useful as the
   *technique reference* (navmesh + waypoints + instanced figures) for
   scripting passersby on fixed paths; do not drop the live loop in as-is.
   WebGL (not WebGPU) — compatible with the render path in principle.

## 1. Market (pasar)

- **Polyfork Market Stall (Medieval Village)** —
  https://polyfork.dev/asset/market-stall-94937d — 592 tris, 1 material,
  1.96 × 2.02 × 1.13 m, GLB 64 KB + `.mjs`. Wooden stall, striped awning,
  produce crates (detachable). Free low-poly ed.; HD ed. is Pro/paid.
  Same kit, second variant: **Market Stall (Three Kingdoms Settlements)** —
  https://polyfork.dev/asset/market-stall-9d0b29 — 2,638 tris, 1 material,
  4 × 3.96 × 4 m, GLB 294 KB, plank counter + low back shelf.
  **Mercado Stall** — https://polyfork.dev/asset/mercado-stall-6e6ba3?edition=hd
  — 800 tris, 2 × 2 m (page shown is the HD/Pro edition; check the free ed.).
- **3DAssets.dev — Market Seller (Pixel Modern Farm)** —
  https://3dassets.dev/assets/pixel-modern-farm-market-seller-16d01759 —
  CC0 1.0, 240 tris, 0.90 × 2.04 × 0.85 m, GLB
  `https://cdn.3dassets.dev/assets/29164/v1/model.glb`. Seller in apron
  holding a box of produce, posed to stand behind a stall. Static, no rig.
  Pixel-art 32 px textures. (Whole site is CC0; same CDN pattern works
  for other models — search it for stall/goods variants.)
- **Quaternius Medieval Village MegaKit / Fantasy Props MegaKit** — CC0,
  quaternius.com (via https://assethoard.com/free-game-assets/environments).
  Houses, market stalls and props; Fantasy Props MegaKit has
  `props/MarketStall.glb`, `props/Bench.glb`, `props/Shelf.glb`,
  `props/Well.glb`, plus animated villagers (`characters/VillagerMale.glb`,
  `characters/VillagerFemale.glb` — Idle/Walk/Run/Death) per the Camelot
  asset catalogue https://github.com/awest813/camelot/blob/HEAD/docs/asset-catalogue.md.
  Caveat: medieval European style; FBX in the packs, convert FBX→GLB
  (Blender / `fbx2gltf`) if needed. No direct GLB download link verified.
- **Kenney Fantasy Town Kit** — CC0, kenney.nl — market stalls, fountains,
  lanterns, carts, banners (cited in Cozy-Farm credits; no per-model
  tri counts found in this search).
- Gap: no free *Indonesian* pasar model found (no los/bedak/tenda pasar
  as a single GLB). The Polyfork stall + 3DAssets seller + code-built
  goods (vegetables/fruit as primitives) is the practical combination.

## 2. Shop / minimarket

- **Polyfork Convenience Store** —
  https://polyfork.dev/asset/convenience-store-c30e1d — 920 tris, 2 materials,
  8 × 3.42 × 4 m, GLB 102 KB. Single-storey corner store, flat parapet,
  coloured fascia band, glass front, animated doors (`door-l`, `door-r`).
  Closest free equivalent of a minimarket shell.
- **Polyfork Village Shopfront** —
  https://polyfork.dev/asset/village-shopfront-d3088e — 2,208 tris,
  2 materials, 4 × 3 × 4.39 m, GLB 248 KB. 4×4 m limewashed shop cell,
  stacks with the kit's Cube House Module; animated door; detachable
  planter/display/lantern. Good as a warung/toko kelontong front.
- **Polyfork Kafeneio (village coffee house)** —
  https://polyfork.dev/asset/kafeneio-25e357 — 1,920 tris, 8 × 3 × 4 m,
  GLB 218 KB. Usable as a warung kopi shell.
- **Vuena — Free Low Poly Supermarket & Simulator Props (24, CC0)** —
  https://vuena.itch.io/simulator-kits-sampler-free — 24 GLB+FBX props,
  44–6,340 tris each, 1 unit = 1 m, Khronos-validated. Store subset (6):
  wall shelf, cardboard carton, cereal box, soda can, shelf price tag,
  POS till with sliding drawer. Props only — no shop building; the full
  317-asset Store Kit is $19.99 (paid, not used here).
- **Mint — Low Poly Shop Building** — listed in
  https://mint.gg/free-3d-models/category/buildings (19,816 tris, 1.1 MB,
  CC0). Warning: Mint "low-poly" models run ~19k tris (see §8) — heavy
  for our style; prefer Polyfork/KayKit.
- Already owned (memory, not re-searched): the $100 3d-stickman skill has
  only a small roadside kiosk GLB — no full shop/toko. Macy shop was
  code-built in Styx.
- Gap: no free GLB found for a shop *interior* (shelves stocked with
  Indonesian goods), a shopkeeper character, or customers. Interiors =
  code-built shelves + Vuena props; people = Styx rig characters.

## 3. School (SD)

- **Polyfork Toy Town School** —
  https://polyfork.dev/asset/toy-town-school-fa7bb1 — 2,707 tris,
  1 material, 16.84 × 12.9 × 12.41 m, GLB 306 KB. Cheerful 2-storey
  primary school, butter-yellow walls, big multi-pane windows, central
  entrance under a round clock, bell-cote gable, red pitched roof.
  Best free school-building shell found.
- **Polyfork One-Room Schoolhouse** —
  https://polyfork.dev/asset/one-room-schoolhouse-107ec9 — 1,338 tris,
  6 × 8.11 × 8 m, GLB 145 KB. Whitewashed clapboard, gable, double door
  under entry hood. Smaller / more rural, but American frontier style.
- **Polyfork Teaching Board** —
  https://polyfork.dev/asset/teaching-board-7ba611 — 382 tris, 3 × 1.15 × 0.18 m,
  GLB 43 KB. Chalkboard / whiteboard / interactive panel variants (knob).
  Classroom prop.
- **Harning — Cartoon 3D School (114 props)** —
  https://harning.itch.io/cartoon-3d-school — red-brick main building with
  clock tower, sports hall, canteen, portable classroom, gate/fence,
  furnished classroom, playground, running track. GLB+FBX, Godot 4 demo.
  **Free tier is only 17 props ($0)**: portable classroom, fence panel,
  pupil desk+chair, chalkboard, globe, backpack/books, cones, gym mat,
  beanbag, microscope, easel, wall piece, climbing dome, paved court tile,
  field tile. Standard (60 props) $7.99, Mega (114) $12.99 — paid tiers
  noted, not free. Licence: commercial/non-commercial use, modify/combine,
  no reselling/redistributing the assets.
- **geneshokai — Night School Corridor (PSX kit, free)** —
  https://geneshokai.itch.io/night-school-corridor — 24 separate GLB parts
  (floors, walls, window-walls, sliding doors, shoe lockers, bulletin board,
  umbrella stand, drinking fountain, wall clock, desk, chair, blackboard,
  handrail) + assembled scene `Night_School_Entrance.glb` (8,828 tris).
  Licence: free for commercial/non-commercial games/apps/renders/videos;
  do NOT resell/redistribute/share/sublicense the raw or modified files.
  Japanese school, night/PSX style — useful for classroom *parts*, not an
  Indonesian SD look.
- **Mint — Low Poly School Building** — listed in
  https://mint.gg/free-3d-models/category/buildings (19,948 tris, 1.8 MB,
  CC0). Same ~19k-tri weight warning as §2.
- Gap: **no flag ceremony (upacara bendera) code/model found** — no flagpole
  + lined-up students + teacher scene as a ready asset, and no Indonesian
  SD (single-storey, white walls, red roof tiles, flagpole in the yard)
  as a single GLB. Build it: Polyfork school or code-built SD shell +
  code-built flagpole (pole + waving flag via vertex sine / cloth-ish
  plane) + Styx characters in lines. Classroom interior = Harning free
  desk/chair/board + Polyfork teaching board.

## 4. Mosque / mushola / masjid

- **Innerscene — Small neighbourhood mosque (CC0)** —
  https://www.innerscene.com/tools/library/3d-parts/small-neighbourhood-mosque-single-dome-and-one-minaret-2e402221 —
  CC0, GLB. 12 × 12 m stone prayer hall, two tiers of arched windows,
  octagonal drum, 11.6 m lead dome (crown 15.8 m), front portico with
  three small domes on four marble columns, arched wooden door, one
  minaret ~30 m with a single balcony. Overall 15.7 × 17.7 × 30 m.
  **Best mushola/masjid fit found** (single dome + one minaret, village scale).
- **Innerscene — Mosque with dome and minarets (CC0)** —
  https://www.innerscene.com/tools/library/3d-parts/mosque-with-dome-and-minarets-73f6b573 —
  CC0, GLB. Ottoman-style single-dome mosque, 33.8 × 38.2 m, 54.7 m high.
  Too large/grand for a kampung mushola; use only for a big masjid shot.
- **Mint — Domed Stone Mosque** —
  https://mint.gg/free-3d-models/domed-stone-mosque — CC0, 19,040 tris,
  1 mesh, 1 material, 3 textures, GLB 2.9 MB, delivered bounds
  1.6 × 1.91 × 1.59 m (scale up; bounds ≠ real size). Realistic style.
  Also listed: "Low Poly Mosque" 19,122 tris / 1.5 MB in
  https://mint.gg/free-3d-models/category/buildings.
- **3DAssets.dev — Mosque Court and Madrasa Forecourt** —
  https://3dassets.dev/assets/desert-mosque-and-madrasa-courtyard-mosq-5c9d5866-starter-scene —
  CC0, 174k tris, 36.98 × 14.52 × 48 m, GLB
  `https://cdn.3dassets.dev/assets/38153/v1/model.glb`. Full courtyard
  complex (arcades, ablution fountain, benches, lamps, minaret). Far too
  heavy (174k tris) and desert style — listed only to rule it out.
- Gap: no small *langgar/mushola* (prayer house on stilts / tiny dome-less
  hall) as a free GLB. The paid Haunted Javanese Village pack (§5) has
  langgar prefabs but is $7. Practical route: Innerscene small mosque
  scaled down, or code-build a mushola (box hall + small dome from a
  sphere half + minaret cylinder) in the Styx set-code style.

## 5. Pos ronda (night watch post)

- **PSX Kampung Malam — Pos Ronda** — see Top find #1.
  https://wahyuunt97.itch.io/psx-kampung-malam — 4,868 tris,
  3.4 × 2.9 × 3.1 m, hut on stilts, zinc roof, bench, table, kentongan.
  CC BY 4.0. This is the find for §5; nothing else came close.
- **Sketchfab — Indonesian Village Security Post (Pos Ronda), by Dany Zaky** —
  via https://thespoollist.com/library/indonesian-village-security-post-pos-ronda-710dd2ee —
  free, **CC BY** (attribution required), hosted on Sketchfab. Realistic
  PBR: 4-sided Limasan roof, exposed rafters, terracotta tiles, hanging
  kentongan with striker, "POS RONDA RT 03 / RW 02" signage. No tri count
  or GLB size found in this search; Sketchfab download needs an account
  and the format/licence must be confirmed on the Sketchfab page itself.
  Realistic style will clash with the toon/stickman look — prefer the
  PSX Kampung Malam one.
- **Haunted Javanese Village — 225 Low-Poly Horror Assets (PAID $7)** —
  https://fadelpermanaa.itch.io/haunted-javanese-village — NOT free, listed
  for completeness: Joglo/Limasan houses, langgar, village hall, warung,
  **guard post (pos ronda)**, rice barn, gates, market stalls, wells;
  225 assets, .fbx + .glb, metric scale, parts separate (hide roof/open
  door). Licence: unlimited personal/commercial, modify freely, don't
  resell/redistribute the assets. Price $7.00. Horror-styled; only
  consider if the free PSX pack is insufficient.
- A GrabCAD STL "Pos Ronda/Gate House/Gazebo" exists
  (https://www.stlfinder.com/model/pos-ronda-gate-house-gazebo-4uSRzTy7/2941957)
  but is STL/3D-print format, licence "see original page" — not a GLB,
  not recommended.

## 6. Street (jalan desa)

- **kayquer/kit-cidade-lowpoly** — see Top find #3.
  https://github.com/kayquer/kit-cidade-lowpoly — modular road/terrain
  tiles (2×2), houses, street furniture, vehicles; `models/catalogo.json`
  for the full list; sample neighbourhood in `src/cena_cidade.py`.
- **KayKit City Builder Bits** — see Top find #4.
  https://github.com/KayKit-Game-Assets/KayKit-City-Builder-Bits-1.0 —
  road straight/corner/junction/T-split/crossing (58–172 tris each),
  streetlight (176 tris), bench (44 tris), buildings, cars.
- **Kenney City Kits (CC0)** — kenney.nl: City Kit (Suburban) — 40 modular
  suburban houses/fences/trees/driveways, v2.0;
  City Kit (Roads) — road segments, sidewalks, `light-square.glb`
  streetlight; City Kit (Commercial) — shops; City Kit (Industrial).
  GLB mirrors cited as https://github.com/Hidencod/tge-assets (unverified
  in this search — mirror contents not opened). Kenney assets are CC0,
  no attribution required. Style is suburban/Western, not kampung.
- **StarKnightt/ocean-drive (GitHub)** —
  https://github.com/StarKnightt/ocean-drive — three.js (MIT, three 0.186)
  open-world street sandbox: procedural street/buildings/signs, traffic
  simulation, Mixamo crowd on sidewalks, cars. ~22,400 lines across
  57 files in `src/`. Technique reference for street + traffic + crowd
  in one scene, not a drop-in village. Its fork
  **imsarah/HongKongThreejs** — https://github.com/imsarah/HongKongThreejs —
  same engine, Causeway Bay street: shops under canopies, neon signs,
  crowd on both sidewalks, `tools/crowd-spacing-test.mjs` /
  `tools/pedestrian-spacing-test.mjs` for crowd spacing checks.
  Both are city (not village) and heavy; take the *patterns* (procedural
  facades, sidewalk crowd lanes, traffic lanes), not the code verbatim.
- **Walkable City (MIT)** —
  https://thebaileyperspective.com/open-source/walkable-city/ — three.js
  r170, MIT code, CC0 textures. Procedural valley, 9 building styles,
  cobbled lane, town square with fountain, 2,600 instanced pines.
  Beta (`v0.9-beta` tag) is a single HTML file with 9 procedural building
  styles. Technique: one Blender Python script per building on a shared
  kit + baked lightmaps. Useful pattern for "one script per building"
  in our set-code workflow.
- **Hexkingdom (MIT)** — https://github.com/leks2000/hexkingdom —
  Three.js + vanilla ES modules, procedural everything as vertex-coloured
  merged geometry (one draw call per asset), villages grow into towns.
  Licence MIT. Hex-tile game, not a street scene — technique only.
- **Mirage engine (MIT, pre-alpha)** —
  https://github.com/paraldaMeta/mirage-engine — code-only three.js world
  engine (no model files): site plan + modules (`build`/`anchors`/
  `finalize`), courtyards/gardens/piers/mountain huts. Pre-alpha 0.1.0,
  APIs will change, desktop Chrome only tested. Technique reference only.
- Gap: no free *Indonesian* village-street scene (dirt/asphalt road,
  kampung houses with tile roofs, warung row) as one ready scene.
  Street = kit-cidade/KayKit road tiles + code-built kampung houses
  (tile roofs are the missing piece — no GLB found for a genteng roof).

## 7. Crowd / passersby (background life)

- **Patch.gg crowds** — see Top find #5. https://patch.gg/patch/crowds
  (MIT code / CC0 art; `src/navigation.js`, `src/crowd.js`,
  `src/walker.js` / `src/figures.js` + mannequin GLB.)
- **Ocean Drive / HongKongThreejs Mixamo crowd** — see §6.
  Mixamo characters (Josh, Shannon, Suzie, Martha) walking/jogging/
  skating sidewalks, sitting at cafés/benches. Mixamo models are free
  for use via Adobe Mixamo (account + licence terms on mixamo.com —
  not verified here). The *pattern* (a handful of walk-cycle characters
  looped along sidewalk lanes, opposite directions, spacing tests) is
  directly reusable with our own Styx stickmen: reuse the existing
  `walk` act, offset phase per passerby, loop along a straight path,
  despawn/respawn at the ends. That is cheaper and more on-style than
  importing Mixamo humans.
- **ANIMA (anima3d)** — https://pariharshyamu.github.io/anima/ —
  `createHumanoid({seed})` (rigged/skinned/outfitted person from one
  integer), `Locomotion` (idle/walk/run synthesised from gait params,
  blended by speed, foot IK), `bakeVAT` + `Crowd` (skinned animation
  baked to textures; "sixty seeded villagers walk a road in three draw
  calls", no skeletons/mixers per character). Zero dependencies beyond
  three.js, deterministic/seeded. Licence: **unknown** (not visible on
  the landing page found) — verify before use. WebGL three.js (not
  WebGPU) per its docs. Promising for background villagers, but
  unproven in Remotion/headless render — treat as research, not a
  drop-in.
- **threejs-worldgen `threejs-crowd` / `threejs-character`** —
  https://raw.githubusercontent.com/AskAlice/threejs-worldgen/main/CHARACTERS.md —
  clip-based agents, ORCA avoidance, LOD tiers, baked-animation instancing,
  Mixamo/VRM/Unreal bone-map retargeting. **RULED OUT for our render:**
  the worldgen character system is built for **three.js WebGPU** and
  streamed over worldgen terrain. Do not use.
- **threejs-city** — https://askalice.github.io/threejs-worldgen/city/ —
  procedural settlements (`City.create()`, `<City />` in R3F), roads,
  blocks, lots, 6 architectures, village→metropolis size classes.
  **RULED OUT:** header lists **WebGPU · three.js · React Three Fiber**.
  Do not use in the `--gl=swangle` render.
- **InstancedMesh crowd pattern (generic, from search results)** — the
  widely-copied snippet: one `InstancedMesh` body geometry + `Object3D`
  dummy per person, random position/rotation/colour via `setColorAt`,
  1 draw call for 100s of people. Good for *distant* background figures;
  for our videos the Styx stickman rig (same walk act, phase-offset,
  varied shirt colours/speeds) already gives this without new code.
- Gap: no ready-made "Indonesian villagers walking/cycling past" clip
  set found. Cycling passerby = Styx walk-act character + bicycle GLB
  (§8) moved along the road; no pedalling rig exists in our kit.

## 8. Free low-poly GLB models — quick table

| Model | Source | Tris | Size | Licence |
|---|---|---|---|---|
| Market Stall (Medieval) | polyfork.dev/asset/market-stall-94937d | 592 | 64 KB GLB | Commercial OK, no attrib. req.; mesh also CC BY 4.0 (verify) |
| Market Stall (Three Kingdoms) | polyfork.dev/asset/market-stall-9d0b29 | 2,638 | 294 KB | same as above |
| Market Seller | 3dassets.dev (CDN GLB, §1) | 240 | — | CC0 1.0 |
| Convenience Store | polyfork.dev/asset/convenience-store-c30e1d | 920 | 102 KB | same as Polyfork above |
| Village Shopfront | polyfork.dev/asset/village-shopfront-d3088e | 2,208 | 248 KB | same as Polyfork above |
| Toy Town School | polyfork.dev/asset/toy-town-school-fa7bb1 | 2,707 | 306 KB | same as Polyfork above |
| One-Room Schoolhouse | polyfork.dev/asset/one-room-schoolhouse-107ec9 | 1,338 | 145 KB | same as Polyfork above |
| Teaching Board | polyfork.dev/asset/teaching-board-7ba611 | 382 | 43 KB | same as Polyfork above |
| Small neighbourhood mosque | innerscene.com (§4) | — | — | CC0 1.0 |
| Domed Stone Mosque | mint.gg/free-3d-models/domed-stone-mosque | 19,040 | 2.9 MB | CC0 1.0 |
| Low Poly Mosque (Mint) | mint.gg/category/buildings | 19,122 | 1.5 MB | CC0 1.0 |
| Pos Ronda | PSX Kampung Malam (itch.io) | 4,868 | — (pack) | CC BY 4.0 |
| Kentongan | PSX Kampung Malam | 1,366 | — (pack) | CC BY 4.0 |
| Gerobak Bakso | PSX Kampung Malam | 3,762 | — (pack) | CC BY 4.0 |
| Street Lamp (Polyfork, low-poly ed.) | polyfork.dev/asset/street-lamp-29f365 | 378 | — | Commercial OK (see Polyfork note) |
| Street Lamp (Innerscene, Low-poly City) | innerscene.com/tools/library/3d-parts/low-poly-city-street-lamp-f1b98623 | — | 11 KB GLB | CC0 1.0 |
| Street Lamp (Mint, Low Poly) | mint.gg/free-3d-models/low-poly-street-lamp | 19,064 | 1.2 MB | CC0 1.0 |
| Street Lamp (kernelCAD) | kernelcad.com/catalog/city-street/street-lamp/ | 120 | — | CC0 1.0 |
| Bench (KayKit City Builder Bits) | github.com/KayKit-Game-Assets/KayKit-City-Builder-Bits-1.0 | 44 | — (pack 930 KB) | CC0 1.0 |
| Streetlight (KayKit) | same | 176 | — | CC0 1.0 |
| House (kit-cidade, max per model) | github.com/kayquer/kit-cidade-lowpoly | ≤1,500 | — | CC0 1.0 |
| Bicycle (1DesignTool, Campground) | 1designtool.com/3d/models/campground-bicycle | 3,560 | 383 KB | Free commercial, no attrib.; no resell/redistribute file alone |
| Cargo bike (1DesignTool) | 1designtool.com/3d/models/bicycle-city-cargo-bike | 2,484 | 259 KB | same as above; baked 6.0 s animation |
| Bicycle (RenderAHouse) | renderahouse.com/blog/free-bike-3d-model | 4,148 | 103.1 KB GLB | Free commercial, no attrib.; no resell/redistribute as pack |
| Low Poly Bicycle (Mint) | mint.gg/free-3d-models/collection/bicycles | 19,756 | 1.6 MB | CC0 1.0 |
| Bicycle Touring pack (23 assets) | kerriganthelady.itch.io/bicycle-touring-repair | — | — | CC0 1.0 |
| Supermarket props ×24 (shelf, POS till…) | vuena.itch.io/simulator-kits-sampler-free | 44–6,340 ea. | — | CC0 1.0 |
| Street Props ×18 (lamps, benches, bins, bike rack…) | mehpoly.itch.io/city-street-props-free-3d-godot | 11,994 total | — | Free commercial, no credit; don't resell/re-upload |

Notes on the table:
- **Mint weight warning:** Mint's "Low Poly" models are ~19k tris each
  (mosque 19,040; street lamp 19,064; bicycle 19,756) with 1–3 MB GLBs.
  That is ~30–50× heavier than the equivalent Polyfork/KayKit model.
  Prefer Polyfork / KayKit / Innerscene / kernelCAD for background props.
- **kernelCAD Street lamp** — https://kernelcad.com/catalog/city-street/street-lamp/ —
  120 tris, CC0, height 4/5/6 m knob, single/double arm, free GLB. Smallest
  lamp found; parametric (knobs) — good template for code-built lamps.
- **Meh.poly Street Props** — https://mehpoly.itch.io/city-street-props-free-3d-godot —
  18 free props (lamps, benches, hydrant, signs, bins, dumpster, bike rack,
  bus stop sign…), one 256×256 palette texture, 11,994 tris total.
  Licence: free commercial/non-commercial, no credit; don't resell/re-upload.
- **3DAssets.dev / Mint / Innerscene / 1DesignTool** are model *libraries*,
  not repos: search each site for the exact item (school, mosque, bench…)
  rather than assuming a whole category exists. All three state CC0 for
  the models cited; re-check the licence on the individual model page
  before use.
- **Polyfork R3F pattern** (from their pages): `createAsset()` returns a
  `THREE.Group` synchronously — wrap with `useMemo(() => createAsset(props),
  […])` and render `<primitive object={obj} />`; no `useGLTF`/`<Suspense>`
  needed for the `.mjs` route. GLB route is standard `GLTFLoader`.
  `mergeAssets` from `https://polyfork.dev/cdn/merge.mjs` merges a static
  set into one draw call.

## Honest gaps (nothing useful found — do not force these)

1. **No Indonesian-specific set as one ready pack** (kampung houses with
   genteng tile roofs, los pasar, warung row, SD with flagpole yard).
   Only PSX Kampung Malam (§5) and the paid Haunted Javanese Village
   pack are Indonesian at all; both are horror/night-styled.
2. **No flag ceremony (upacara bendera)** — no flagpole + student lines +
   teacher scene, code or model. Must be choreographed from Styx
   characters + a code-built flagpole/flag.
3. **No mushola/langgar as a free GLB** — only full mosques (Innerscene,
   Mint) or paid langgar prefabs. Small prayer house = scale down the
   Innerscene small mosque or code-build it.
4. **No school classroom interior as a free Indonesian set** — only
   Harning's free 17 props, geneshokai's Japanese PSX corridor parts,
   and Polyfork's teaching board. Desks/chairs/board exist; the room
   itself must be code-built (dollhouse approach from the earlier
   enterable-house search).
5. **No shopkeeper / vendor / customer characters** — only the static
   3DAssets Market Seller and Quaternius villagers (Idle/Walk/Run).
   People in shops/markets = Styx rig characters in place.
6. **No cycling animation** — bicycles exist as static/animated GLBs
   (1DesignTool cargo bike has a baked 6 s animation; wheels are not
   separately rigged in most), but no pedalling-rider clip was found.
   A cyclist = Styx character posed on a bike GLB, moved along the road.
7. **No ready "village street" scene** — road tiles + houses + lamps
   exist separately (KayKit / kit-cidade / Kenney); assembling a kampung
   street is integration work, not a download.
8. **Crowd code is live-loop, not Remotion-deterministic** — Patch.gg,
   Ocean Drive, ANIMA all assume a per-frame `dt` loop. For video, the
   crowd must be re-expressed as `frame → position/pose` (fixed paths,
   phase offsets), using the Styx `walk` act. ANIMA's licence is also
   unverified, and threejs-city / threejs-worldgen crowd are WebGPU
   and ruled out.

## Ruled out (WebGPU — unusable in `--gl=swangle` render)

- `threejs-city` (askalice.github.io/threejs-worldgen/city/) — WebGPU.
- `threejs-worldgen` character/crowd system (`CHARACTERS.md`) — WebGPU.
- Anything else labelled WebGPU in its docs — check the header/docs
  before adopting any worldgen/city library.

## Sources consulted (search only, 2026-12-10)

- polyfork.dev asset pages (market stall ×2, mercado stall, convenience
  store, village shopfront, kafeneio, toy town school, one-room
  schoolhouse, teaching board, street lamp, village hall)
- github.com/kayquer/kit-cidade-lowpoly
- github.com/KayKit-Game-Assets/KayKit-City-Builder-Bits-1.0
- wahyuunt97.itch.io/psx-kampung-malam (page opened and read)
- innerscene.com (small neighbourhood mosque; mosque with dome/minarets;
  low-poly city street lamp)
- mint.gg (buildings, street props, bicycles, domed stone mosque,
  low-poly street lamp)
- 3dassets.dev (market seller; mosque court)
- patch.gg/patch/crowds
- github.com/StarKnightt/ocean-drive, github.com/imsarah/HongKongThreejs
- thebaileyperspective.com/open-source/walkable-city/
- github.com/leks2000/hexkingdom, github.com/paraldaMeta/mirage-engine
- pariharshyamu.github.io/anima/
- vuena.itch.io/simulator-kits-sampler-free,
  mehpoly.itch.io/city-street-props-free-3d-godot,
  harning.itch.io/cartoon-3d-school,
  geneshokai.itch.io/night-school-corridor,
  fadelpermanaa.itch.io/haunted-javanese-village (paid, $7),
  thespoollist.com (Sketchfab Pos Ronda, CC BY),
  1designtool.com (campground bicycle; cargo bike),
  renderahouse.com/blog/free-bike-3d-model,
  kerriganthelady.itch.io/bicycle-touring-repair,
  kernelcad.com/catalog/city-street/street-lamp/,
  assethoard.com (Quaternius packs index),
  github.com/awest813/camelot (Quaternius catalogue),
  kenney.nl City/Fantasy Town kits (via credits pages; per-model
  tri counts not found)
