# Kode Masa Depan — INDEX

**Date:** 2026-12-10. Research only — no scene code was written.
**Purpose:** all code/techniques for FUTURE stickman stories, searched NOW so the code is already there when a story is built. Stories differ and the future is unknown, so this covers many categories.
**Pipeline:** Styx kit (Remotion + Three.js, render via headless Chromium `--gl=swangle`, software GL). WebGPU-only libraries are UNUSABLE — they are ruled out in every file.
**Verification status:** all findings are snippet-based, NOT verified live (nothing downloaded, cloned, or render-tested). Licenses marked "unknown" must be verified on the repo/page before any code is copied or any model is used. Run the `glb_model_intake_check` skill on every GLB before placing it in a scene.

## New categories (searched 2026-12-10)

### 1. Kendaraan (Vehicles) — [kendaraan.md](sandbox://workspace/video-skills/kode-masa-depan/kendaraan.md)
Car race, motorbike, becak, truck, train, bicycle.
- **Kenney Car Kit + Train Kit (CC0)** — https://kenney.nl/assets/car-kit and https://kenney.nl/assets/train-kit — one source for cars, trucks, trains, rails; ~2k tris/model, cartoon style, wheels are separate named meshes.
- **DanieloM83/R3F-Car-Racing** — https://github.com/DanieloM83/R3F-Car-Racing — mini race game in R3F + cannon.js, closest match to our stack (license unknown — verify).
- **Pelican-ride-3D (two-bone IK pedalling)** — https://github.com/realsquall1980-art/pelican-ride-3d — one crank angle drives pedals + legs; the definitive pedalling pattern for bicycle AND becak (license unknown).
- **Gaps:** becak animation code = zero (only static models); no R3F/Three.js train repo (movement must be written from the CatmullRom spline pattern); no ready motorbike rider+lean repo; overtaking/drifting exist only as interactive-game patterns, not scheduled code.

### 2. Air (Water) — [air.md](sandbox://workspace/video-skills/kode-masa-depan/air.md)
River, waterfall, rain, flood, swimming, fishing, pond, well/pump, water uphill.
- **boona13/threejs-grass-water-shaders (MIT)** — https://github.com/boona13/threejs-grass-water-shaders — drop-in `WaterPlane.ts`, pond/river masks, ripple spawning; best river/pond fit.
- **nicksonthc/ghibli-threejs (MIT)** — https://github.com/nicksonthc/ghibli-threejs — one repo for water, waterfall (parabolic sheets, spray, rainbow), rain, fish-school boids.
- **souranyp-stack/koi-pond-garden (MIT)** — https://github.com/souranyp-stack/koi-pond-garden — best pond reference (koi, ripples, Gerstner waves, rock waterfall).
- **Gaps:** flood (no library — keyframe the water-plane Y up); swimming character (no three.js/R3F swim code); hydram pump (no code, tutorial, or GLB anywhere); water from a pipe / uphill (no ready code); fish jumping, cast net, perahu/sampan (none found).

### 3. Pertanian (Farming) — [pertanian.md](sandbox://workspace/video-skills/kode-masa-depan/pertanian.md)
Planting, harvesting, padi growth, animals, tractor, scarecrow.
- **Polyfork Cozy Farm kit** — https://polyfork.dev/kit/cozy-farm-cc979f — 60 parts, one palette: crops, cow/chicken/duck/goat, compact tractor, hoe, basket, scarecrow, tilled soil; crops rebuild via one growth knob (meshes CC BY 4.0).
- **1DesignTool Rice Terraces kit** — https://1designtool.com/3d/models/rice-terraces-rippling-water — the only Asia-paddy kit; `growthStageWater` 0–1 maps seedling → green rice → yellow straw → drained field.
- **Left It Running — Animated Farm Animals (CC0 starter)** — https://leftitrunning.itch.io/animated-farm-animals — free starter: cow/pig/chicken with Idle + Walk GLB; the only free + GLB + animated farm-animal source found.
- **Gaps:** no free hand-tractor (traktor tangan) model (only paid); no tilapia/nila model (use Kenney fish, recolour grey-silver); no dig/plant/harvest clips (state machine + model swap is the way); no soil-turning code.

### 4. Bangunan (Building/Construction) — [bangunan.md](sandbox://workspace/video-skills/kode-masa-depan/bangunan.md)
House, bridge, windmill, tools, bamboo work, road roller.
- **threejs-architecture-effects (MIT)** — https://github.com/lhlGitHub/threejs-architecture-effects — a whole building self-assembles on one seekable 0–1 timeline (foundations → frame → masonry → roof); maps directly onto Remotion frames.
- **Rising cut-plane technique (MengTo/towers)** — https://github.com/MengTo/towers — one clipping plane rises, everything below is finished work; cheapest "walls going up" trick (license unknown).
- **Polyfork Construction Site kit (meshes CC BY 4.0)** — https://polyfork.dev — Tandem Road Roller (drums rotate — walas Sariman), Windmill Pump (rigged — Kamkwamba), Bamboo Stalk (base atom for bamboo construction).
- **Gaps:** no hammering/sawing/nailing animation anywhere (add new rig actions, tool as hand prop); no windmill-from-scrap steps; no free bamboo-raft model; no Indonesian kampung house model (code-built per KODE SET RULE).

### 5. Masak (Cooking/Kitchen) — [masak.md](sandbox://workspace/video-skills/kode-masa-depan/masak.md)
Fire, pot, cutting, stirring, steam, frying, market stall.
- **Kenney Food Kit (CC0, 200 models, GLB)** — https://kenney.nl/media/pages/assets/food-kit/83086fa91c-1719418518/kenney_food-kit.zip — pot-stew, frying pan, knife + chopping model, bowls, spoon; raw/cooked/whole/half ingredient pairs make a chopping beat work as a model swap.
- **Polyfork kitchen models (meshes CC BY 4.0)** — https://polyfork.dev — Camp Dutch Oven (lid lifts), Cazuela Pot (soup visible), Campfire Cook Tripod (pot swings on a named pivot), Clay Cooking Hearth (cold/flame/embers — closest thing to a tungku).
- **mattatz/THREE.Fire (MIT)** — https://github.com/mattatz/THREE.Fire — ray-marched volumetric fire; GLSL/WebGL so it should run under Swangle (old API, needs porting).
- **Gaps:** no chopping/stirring/frying/boiling code (choreography: rig action + prop via `interpolate()` + state swap); no tungku model, no warung-makan model, no Indonesian food models in any free pack.

### 6. Alam (Nature/Weather) — [alam.md](sandbox://workspace/video-skills/kode-masa-depan/alam.md)
Mountain climbing, forest fire, trees swaying, wind, clouds, lightning, snow.
- **drei `<Clouds>` / `<Cloud>` (MIT)** — https://drei.docs.pmnd.rs/staging/cloud — particle clouds in one instanced draw call, already in our R3F stack; drift + dark storm clouds.
- **threejs-weather skill, MengTo/Skills (MIT)** — https://github.com/MengTo/Skills — rain, storm, snow, lightning in plain WebGL; snow-accumulation pattern (`snowPack` whitening ground over time).
- **Kenney Nature Kit (CC0)** — https://kenney.nl/assets/nature-kit — 329 low-poly models: trees, cliffs, rocks, grass, rivers; median ~166 tris/tree.
- **Gaps:** no ready-made stickman climbing animation (Mixamo clips need retargeting); no lightweight forest-fire sim (per-tree flame + smoke, ignited one by one); no free cloud GLB (use code); no standout mountain GLB.

### 7. Mesin (Machines/Inventions) — [mesin.md](sandbox://workspace/video-skills/kode-masa-depan/mesin.md)
Robot arm, scrap robot, solar panels, rope puller, flying machine, waterwheel.
- **Kenney Factory Kit (CC0)** — https://kenney.nl/assets/factory-kit — 143 models in one ZIP: robot arms (420 tris), gears, machines, conveyors, pipes, levers.
- **1DesignTool River Delta Water Wheel** — https://1designtool.com/3d/models/river-delta-water-wheel — 2,240 tris, bamboo Mekong-style wheel with a baked 8 s looping spin; best fit for the Harianto waterwheel story.
- **RoboControl-3D (Apache-2.0)** — https://github.com/HvKOkla/RoboControl-3D — Three.js arm with a custom IK solver; pattern for Remotion is nested joint Groups + baked keyframe angles, not live IK.
- **Gaps:** scrap robot walking, winch/rope-puller machine, solar platform on water, homemade flying machine/takeoff — no repos or ready GLBs for any of these; no free rope or scrap-metal GLB models (rope must be procedural).

### 8. Aksi (Character Actions) — [aksi.md](sandbox://workspace/video-skills/kode-masa-depan/aksi.md)
Running, jumping, climbing, swimming, falling, carrying, pushing/pulling, laughing, crying.
- **Stickman Kino — dsauce/stickman-kino (MIT)** — https://github.com/dsauce/stickman-kino — 58 poses as joint-angle dictionaries, parametric walk/run/jump/climb cycles (sine/cosine phase), 2-bone arm IK; best structural match for Styx (Canvas/GSAP, not Three.js — formulas translate, code does not paste in).
- **ShengyuStudio — Two-Bone IK stick figure** — https://shengyugames.com/devlog/two-bone-ik-stick-figure-animation — 6-line law-of-cosines `ik()` solver, run from a single phase variable, landing squash; most copyable numbers found (license unknown).
- **animeStudio — denerFernandes/animeStudio (MIT)** — https://github.com/denerFernandes/animeStudio — Remotion-native 2D/SVG cut-out engine; the only ready `laugh` and `cry` clips found anywhere, plus `fall`, `jump`, emotions, director `carry`.
- **Gaps:** swimming (no usable stickman code at all); carrying heavy loads (none); pushing cart / pulling rope / dragging (none); climbing (description only, no angles); Mixamo/3D humanoid retargeting does NOT fit the ~10-joint flat cut-out rig.

### 9. Desa (Village Life) — [desa.md](sandbox://workspace/video-skills/kode-masa-depan/desa.md)
Market, shop/minimarket, school, mosque, pos ronda, street, crowd/passersby.
- **PSX Kampung Malam (CC BY 4.0)** — https://wahyuunt97.itch.io/psx-kampung-malam — the only genuinely Indonesian pack found: Pos Ronda, Kentongan, Gerobak Bakso, Sumur Timba, Motor Bebek (PS1/horror-night style — needs a daytime palette check).
- **Polyfork free catalogue** — https://polyfork.dev — Market Stall (592 tris), Convenience Store (920 tris, animated doors), Village Shopfront, Toy Town School, One-Room Schoolhouse, Street Lamp (meshes CC BY 4.0).
- **Patch.gg — Crowds (MIT code / CC0 art)** — https://patch.gg/patch/crowds — Recast/Detour navmesh + crowd/walker code; technique reference for passersby (must be re-expressed as fixed paths with phase offsets for Remotion).
- **Gaps:** no Indonesian kampung set as one ready pack; no flag ceremony (upacara bendera) code/model; no free mushola/langgar GLB; no shopkeeper/vendor/customer characters; crowd libraries are live-loop, not Remotion-deterministic.

## Previously searched (do NOT redo)

- **Pirate ship / ocean / storm / pour** — [github-code-search.md](sandbox://workspace/video-skills/sup-kapal-bajak-laut/github-code-search.md) — ShengyuStudio `waveH` ocean + ship motion; Polyfork Pirate Galleon GLB (CC BY); ghibli-threejs rain/storm. No ready-made pirate-ship scene; pour stays a choreographed prop.
- **Airplane** — [github-code-search.md](sandbox://workspace/video-skills/pesawat-haerul/github-code-search.md) — Polyfork scrap-built aeroplane; Codrops "The Aviator"; drei Cloud/Sky.
- **Enterable house** — [github-code-search.md](sandbox://workspace/video-skills/rumah-dimasukin/github-code-search.md) — harip/3dhome X-Ray back-wall clipping; walls-with-openings helper; recommended approach for our pipeline is DOLLHOUSE (exterior set + interior set with front wall/roof removed, cut on the doorway beat), not free-roam 3D.
- **Battle royale game (PUBG-like)** — [github-code-search.md](sandbox://workspace/games/pubg-battle-royale/github-code-search.md) — Kong Royale (MIT, best base, solo vs 49 bots, no server); zonefall; skyfall. Game NOT ordered — research only.

## Honest gaps across all categories

These have NO useful ready-made code or model found anywhere in the searches — they must be choreographed/built in Styx code when a story needs them:
- Becak animation; train movement code; motorbike rider lean.
- Hydram pump (no code/tutorial/GLB); water uphill / water from a pipe; flood library; swimming character code.
- Hand-tractor (traktor tangan) model; tilapia/nila model; dig/plant/harvest animation clips.
- Hammering/sawing/nailing animation; windmill-from-scrap steps; bamboo raft model; kampung house model.
- Chopping/stirring/frying/boiling code; tungku model; warung-makan model; Indonesian food models.
- Stickman climbing animation; lightweight forest-fire sim; cloud GLB; mountain GLB.
- Scrap robot walking; winch/rope-puller machine; solar platform on water; flying machine takeoff.
- Swimming; carrying heavy loads; pushing cart / pulling rope code.
- Kampung set as one pack; flag ceremony; mushola GLB; vendor/customer characters.

## Shared rules for using this library

1. Search-first: when a future story needs one of these, read the category file FIRST, then build on what it points to. Do not have the builder invent code from knowledge alone.
2. Verify before use: every "unknown" license on the repo/page; every GLB through the `glb_model_intake_check` skill; test-render 1 still before committing.
3. WebGPU-only is unusable in our `--gl=swangle` render — the ruled-out lists in each file exist so nobody re-finds them.
4. Technique, not copy-paste: re-implement the technique in our own Styx scene code (frame number drives everything); do not copy-paste repos wholesale.
5. If no fitting code exists for a story beat, say so plainly and build the choreographed-prop version (stream via `interpolate()`, growing disc, ripples, model swaps, take cuts).


## Studi repo dalam (dibaca kode sumbernya, bukan README)

Aturan user 2026-12-11: yang dipelajari DICATET, bukan cuma dipelajari — besok lupa. Tiap repo yang dipelajari masuk daftar ini + file catatannya sendiri.

### drei (pmndrs) — [drei.md](sandbox://workspace/video-skills/kode-masa-depan/drei.md) — 2026-12-11
Sumber: https://github.com/pmndrs/drei (MIT). 8 komponen dibaca sumbernya: Cloud (instanced billboard), Outlines (inverted hull), Instances, Float (sinus murni), ContactShadows, Sparkles, Trail (riwayat posisi — di kita turunkan dari rumus gerak), QuadraticBezierLine (tali melorot). Peringatan: banyak yang clock-based + Math.random — konversi ke nomor frame + seed.

### Aventador 3D Configurator — [aventador-configurator.md](sandbox://workspace/video-skills/kode-masa-depan/aventador-configurator.md) — 2026-12-11
Sumber: https://github.com/moizahmad418/aventador-3d-configurator (kode MIT; model Lamborghini lisensi tidak jelas — JANGAN pakai modelnya, ambil polanya). Pelajaran: konfigurasi digerakkan data (meta.json → target nama material; ganti warna/velg tampil-sembunyi; spion ikut warna bodi), cat metalik dari pantulan lingkungan, kamera sinematik 9 shot + orbit berbatas. Buat kita: pola konfigurasi kendaraan + shot keliling objek, ditulis ulang fungsi frame.

### Cheoma (desa Korea prosedural) — [cheoma-desa.md](sandbox://workspace/video-skills/kode-masa-depan/cheoma-desa.md) — 2026-12-11
Sumber: https://github.com/midagedev/cheoma (MIT). Nol model GLB — semua kode primitif + prosedural. Pelajaran anti-pasaran: rumah = sistem parameter bay (jumlah/lebar ruang, tiang, juluran + kelengkungan atap), atap melengkung dari rumus + pinggiran jerami berjumbai, dinding per bay peran per sisi, variasi seed, desa direncanakan sebagai data (jalan melengkung organik), hidup = lapisan props + asap dapur. Buat kita: komponen RumahDesa berparameter + seed, props kampung per elemen, tata letak organik. Bentuk ornamen Joseon jangan ditiru — cara memparameterkan/merakitnya yang diambil.

### Kamera kit kita sendiri — [kamera.md](sandbox://workspace/video-skills/kode-masa-depan/kamera.md) — 2026-12-11
Bukan repo luar: mempelajari kamera kita sendiri atas perintah user ("kurang pinter bagian kamera"). Dibaca: `engine/camera/takes_api.ts` + `camera.ts` (solver subjek+ukuran shot, rect NDC per size, push creep bawaan yang mati kalau `{push: 1.0}` — akar kamera diam copy-paste, timing key `at − lead + dur` = waktu tiba bukan `at`, move arc/pullpush/dolly/pan/whip, lag smoothing track/smooth), grammar F03 yang user setujui 2026-12-08, audit CAM1–CAM5/CP-2, kasus dollhouse ditolak user. Isi: aturan per situasi (kamera di dalam ruangan dinding utuh, ikuti aksi, buka-tutup pintu, CU vs wide, cut/dissolve/gerak nyambung, komposisi rapat), 9 kesalahan nyata + cara hindari, checklist kamera sebelum render. **Diperdalam 2026-12-11 malam** (§7–§11, user: kode lain sudah bagus jangan diotak-atik, yang kurang cuma tata letak kamera): rumus jarak kamera dari solver + angka per situasi (ruangan sempit fov 55–70 + kotak prop area aksi biar karakter nggak kegedean, halaman, jalan desa + ruang gerak sx, podcast dua orang, aksi cepat, close-up benda dinarasikan, reveal pull-back, pindah luar→dalam dissolve di ambang pintu), tabel margin komposisi 9:16 per size, tabel gerak kapan dipakai, pola umum kesalahan tata letak + cek denah sebelum render, checklist tata letak final. Baca SEBELUM menulis takes.ts apa pun.

### Folder Drive "Claude Skill" ReachMora — [reachmora-claude-skill.md](sandbox://workspace/video-skills/kode-masa-depan/reachmora-claude-skill.md) — 2026-12-12
Sumber: folder Drive kiriman user (pemilik reachmora.info), diunduh ke `~/workspace/drive-study/claude-skill-reachmora/`. Tiga item satu paket: SKILL.md akar (`cartoon-audio-short`, panduan short vertikal: ide→naskah→voiceover→MP4, reaksi 0–3 frame sebelum kata, level audio terkunci −6 dB, shot plan sebelum kode, jebakan framing vertikal terhitung), `cartoon-short-kit.zip` (mesin three.js Chromium tanpa Remotion: kartu canvas bean-head di dunia 3D ink, motion.js creep kamera/idle/blink deterministik, tekstur lukisan canvas ber-seed, timing DP frasa↔senyap; CATATAN: zip tidak punya `mix.py` dan setup mengunduh three.js+toon.ts — beda dari janji SKILL.md; contoh audio.py ducking, bertentangan aturan SKILL-nya sendiri), `reachmora-2d-longform.zip` (identik dengan yang sudah terpasang: story.json + cue kata, shot penjelasan table/counter/chart/stamp/label, pacing re-hook 60–90 dtk, render cache per shot). Pelajaran gabung: creep+kicks kamera, idle/blink murah, penjelasan di benda dari atas, hook paradoks→pivot→twist, QA freeze/black. Kredit ReachMora + aivxer + mromidev (MIT) dicatat di file studi. Belum ada yang di-render/diuji jalan.

### ricks-clip (lenarddumalagan) — [ricks-clip-lenard.md](sandbox://workspace/video-skills/kode-masa-depan/ricks-clip-lenard.md) — 2026-12-12
Sumber: https://github.com/lenarddumalagan/ricks-clip (TANPA lisensi — ambil teknik, jangan salin kode/karakter; BUKAN resmi Ricks Clips). Skill stick-figure-shorts: SVG+React di Remotion, karakter kepala putih outline tinta 7px, kaki lidi dua ruas, alis mood dari tabel, kedip ber-seed; kamera shot {z0→z1 push eased keliling titik fokus}, cut 2,5–4 dtk, rotasi wide→insert→medium→CU→fakta diperagakan→payoff; satu cahaya termotivasi + satu warna kostum jenuh; ATURAN TEKS KERAS: cuma subtitle polos, dilarang fact card/stamp/label — fakta diperagakan karakter/prop (mazhab berlawanan ReachMora). Cerita hook orang kedua + taruhan konkret + twist fakta + pertanyaan/turn; timing frame=15+detik×30, aksi mendarat di kata. Buat kita: fakta diperagakan di benda, cahaya malam satu sumber, shot rotation, QA checklist. Belum dijalankan.

### GitDiagram (ahmedkhaleel2004) — [gitdiagram.md](sandbox://workspace/video-skills/kode-masa-depan/gitdiagram.md) — 2026-12-12
Sumber: https://github.com/ahmedkhaleel2004/gitdiagram (MIT). Alat repo→diagram arsitektur: model AI membaca pohon file+README+sumber, keluaran divalidasi jadi Mermaid, layout dihitung server; ada video penjelasan ±1 menit (bikin baru early access), versi .md tiap diagram, MCP publik https://gitdiagram.com/mcp tanpa kunci. Buat kita: peta awal sebelum bedah repo kiriman user (diagram ≠ pengganti baca kode; hubungan bisa hilang/meleset — verifikasi ke sumber). Belum dijalankan sendiri.
