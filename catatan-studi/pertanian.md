# Pertanian — kode & model untuk video stickman

> Riset: 2026-12-10. Research only — tidak ada scene code yang ditulis di sini.
> Status semua temuan: **snippet-based, UNVERIFIED** (belum di-download / belum dites live di render Styx).
> Render target: Styx kit (Remotion + Three.js, headless Chromium `--gl=swangle`, software GL).
> Aturan: library **WebGPU-only TIDAK BISA** dipakai — tidak ada temuan WebGPU-only di bawah ini, semua yang
> dicatat adalah WebGL/three.js/GLB biasa. Lisensi dicatat hanya bila terlihat di hasil pencarian;
> "unknown" = verifikasi sebelum pakai. Jangan jual-ulang file mentah sebagai pack sendiri
> (Polyfork/1DesignTool melarang redistribusi file sebagai pack; CC0 bebas).
> Sudah ada dari kerja sebelumnya (jangan cari ulang): padi muda/tua GLB via PolyGen (converted 2026-12-10,
> belum dites di scene). Temuan padi di bawah ini pelengkap/alternatif.

---

## Ringkasan cepat — 5 temuan paling berguna

1. **Polyfork Cozy Farm kit (60 parts, satu palet & skala)** — https://polyfork.dev/kit/cozy-farm-cc979f
   Satu kit berisi hampir semua yang dibutuhkan: Corn Crop, Wheat Crop, Staked Tomato, Pumpkin,
   Strawberry, Turnip, Cow, Chicken, Duck, Goat, Compact Tractor, Garden Hoe, Basket of Produce,
   Scarecrow, Tilled Soil Tile, Dirt Tile, Farmer. Tiap part: GLB + drop-in ES module
   `createAsset(props)` + R3F `<primitive>`. Pola kuncinya: **growth knob** — crop di-rebuild dari
   seeded mound → sprout → tanaman penuh lewat satu parameter (contoh: Corn Crop, Staked Tomato Crop).
   Lisensi: commercial use tanpa atribusi; file mesh CC BY 4.0 (share/resell pakai credit);
   dilarang jual-ulang source `.mjs` dan dilarang bikin commercial asset generator darinya.
2. **1DesignTool Rice Terraces kit (padi sawah, gaya low-poly)** —
   https://1designtool.com/3d/models/rice-terraces-rippling-water (contoh; cari "Rice Terraces" di situsnya)
   Satu-satunya kit yang benar-benar bertema **sawah/padi Asia**: Rippling Water (animated 6 s, 2.778 tri,
   250 KB), Terrace Tiles in Curves (5.848 tri, 421 KB), Seedling Trays (2.760 tri, 270 KB),
   Scarecrows (1.284 tri, 109 KB — topi kerucut, paling cocok untuk sawah), Shelter (1.648 tri, 178 KB).
   Knob `growthStageWater` 0–1: <0,3 bibit hijau muda di air → 0,3–0,72 padi hijau → ≥0,72 padi kuning
   jerami → ≥0,85 sawah dikeringkan. Lisensi: free commercial, tanpa atribusi; dilarang re-sell /
   re-distribute file sendiri atau di dalam model pack.
3. **Kenney kits (CC0, GLB)** — https://kenney.nl/assets/nature-kit , https://kenney.nl/assets/cube-pets ,
   https://kenney.nl/assets/car-kit
   Nature Kit: crops + growth stages, pohon, pagar, dll. Cube Pets: chicken, cow, pig, sheep,
   goat (rusa di-recolour) — statis, tanpa rig. Car Kit: tractor (2.044 tri, ~31 KB versi recompressed).
   Semua CC0, tanpa atribusi. GLB mirror: https://github.com/Hidencod/tge-assets
   (mirror komunitas — verifikasi isi sebelum pakai). Bukti pemakaian: Cozy-Farm repo
   (https://github.com/jla92-bit/cozy-farm/blob/HEAD/CREDITS.md) memakai ketiganya.
4. **Left It Running — Low-Poly Animated Farm Animals (CC0, GLB)** —
   https://leftitrunning.itch.io/animated-farm-animals
   8 hewan (cow, pig, sheep, goat, horse, dog, chicken, duck), masing-masing 7 klip:
   Idle, Walk, Run, Eat, Call, Hit, Death (Eat burung = peck; Call = moo/baa/cluck/quack).
   **Free starter: Cow, Pig, Chicken — Idle + Walk, GLB + FBX.** Full pack $5,95.
   Ini satu-satunya sumber **gratis + GLB + beranimasi** untuk hewan ternak yang ketemu.
   Alternatif: Quaternius Farm Animal Pack (CC0, 7 hewan beranimasi — TAPI hanya FBX/OBJ/Blend,
   **tanpa glTF**, harus dikonversi via Blender dulu).
5. **Paprika3D — "How to make a farming game in three.js: plant, water and harvest"** —
   https://paprika3d.com/docs/guides/make-a-farming-game
   Satu-satunya tutorial yang benar-benar memodelkan **loop tanam → tumbuh → panen sebagai data**:
   tiap tile = record {tilled, crop stage (none/seed/sprout/young/ripe), watered}; satu fungsi
   me-render ulang tile dari record (warna tanah, bibit, tanaman sesuai ukuran, buah saat matang);
   tanaman naik satu stage tiap "hari" bila disiram. Pola ini langsung bisa dipakai untuk
   adegan menanam/memanen di Styx: state per petak + swap model per stage, bukan animasi organik.

---

## 1. Menanam (planting): gali lubang, taruh bibit, tutup tanah

**Tidak ada repo/code yang ditemukan** yang menganimasikan urutan gali-lubang → taruh bibit → tutup
tanah sebagai satu klip siap pakai. Yang ada adalah potongan-potongannya:

| Temuan | URL | Isi / teknik yang berguna |
|---|---|---|
| Paprika3D farming game | https://paprika3d.com/docs/guides/make-a-farming-game | Plot-as-data (lihat ringkasan #5). Satu file HTML three.js, 4×4 plot. Klik: till → plant → water → harvest. Teknik: `drawTile(record)` — ganti model/warna tanah per stage. Cocok untuk logika adegan, bukan gerakan tangan. |
| Grid-Farmer | https://github.com/maiyali/grid-farmer/blob/HEAD/README.md | React + Three.js (WebGL), grid 4×4, tanam turnip/pumpkin, siram tanah kering, panen saat matang. Lisensi: unknown (cek repo). Berguna sebagai referensi struktur state React + Three.js, bukan animasi gali. |
| Mint — Four Fields | https://github.com/mintdotgg/mint-playground (cari "Four Fields" di README) | React + Three.js arcade: panen corn, potato, tomato, strawberry di 4 plot berwaktu. Lisensi: unknown (cek repo). Berguna: pola plot berwaktu + swap crop matang. |
| Crew & Crop | https://github.com/kangkungmozzarella/crew-and-crop | Prototype farming game Three.js (model 3D original, bukan GLB curian). Dale harvests rice, Hank plants (ganti tunggul). Crops matang 60 detik simulasi; hari 4 menit. **Catatan: README bilang 3D view requires WebGL2** — SwANGLE umumnya mendukung WebGL2, tapi ini belum diverifikasi di render kita; ambil pola datanya (crop cells + timers + save format), bukan renderer-nya mentah-mentah. Lisensi: unknown (cek repo). |
| Polyfork growth knob | https://polyfork.dev/asset/corn-crop-b71f2f , https://polyfork.dev/asset/staked-tomato-crop-588b3d | `createAsset({ growth: 0..1 })` me-rebuild tanaman dari sown mound → sprout → tanaman penuh. Ini cara paling murah untuk "tanaman tumbuh" di video: render beberapa frame dengan nilai growth berbeda (tumbuh = time-lapse), tanpa morph/skinning. |
| 1DesignTool growthStageWater | https://1designtool.com/3d/models/rice-terraces-rippling-water | Knob 0–1 untuk padi (lihat ringkasan #2). Sama: ganti warna/tinggi padi per stage. |
| Seed Drill Trailer (3DAssets, CC0) | https://3dassets.dev/assets/pixel-modern-farm-seed-drill-trailer-d9d799fa | Trailed seed drill, hopper + coulter tines + drawbar; klip `roll`; GLB via `https://cdn.3dassets.dev/assets/29112/v1/model.glb`. Untuk adegan "mesin menanam", bukan tangan. Gaya pixel (tekstur 32 px) — mungkin bentrok gaya dengan Polyfork/Kenney. |

**Teknik yang bisa dipakai (gabungan, bukan satu repo):**
- Gerakan tangan sudah ada di rig kita: aksi `dig` (24f) + `plant` (40f) ditambahkan ke `rig.tsx`
  2026-12-08 (Lite tier) — pakai itu untuk Otong, bukan cari klip baru.
- Lubang + bibit + tutup tanah = **choreographed prop** (seperti pour di cerita bajak laut):
  lubang = gundukan tanah kecil (Polyfork Tilled Soil Tile / Dirt Tile, atau mound dari Corn Crop
  stage 0 "sown mound"); bibit = Seedling Trays / seedling tuft (1DesignTool); tanah menutup =
  swap mound kecil → mound rata di frame berikutnya + tangan `plant`.
- Tidak ada "soil particle" / tanah beterbangan yang ditemukan sebagai code gratis — jangan dipaksakan.

## 2. Memanen (harvesting): potong/petik, kumpul ke keranjang

**Tidak ada klip animasi "memotong padi" siap pakai yang ditemukan.** Yang ada:

| Temuan | URL | Isi / teknik yang berguna |
|---|---|---|
| Paprika3D / Grid-Farmer / Four Fields / Crew & Crop | (URL di §1) | Semua memodelkan panen sebagai **event/state** (klik tile matang → crop hilang → inventory +1), bukan gerakan memotong. Ambil pola state-nya. |
| Polyfork Basket of Produce | https://polyfork.dev/asset/basket-of-produce-7420cf | Keranjang anyam 0,5 m + **fill knob: empty → overflowing**. 766 tri, GLB 101 KB, `https://polyfork.dev/cdn/basket-of-produce-7420cf.glb`. Ini cara termurah menunjukkan "hasil panen terkumpul": naikkan fill per potong. Detachable: produce. |
| Polyfork Wheat Crop / Corn Crop | https://polyfork.dev/kit/cozy-farm-cc979f (daftar kit) | Wheat 672 tri; Corn 690 tri, GLB 76 KB, growth knob. Panen = swap tanaman matang → tunggul/sisa batang (pakai growth rendah / mound) + keranjang fill naik. |
| HeyHeyThere — Low Poly Farm | https://heyheythere.itch.io/low-poly-farm | 121 props; 8 crops × 4 growth stages (carrot, potato, beet, wheat, cabbage, sunflower, corn, pumpkin); game 14 hari (till → sow → water → harvest; crop tumbuh hanya di malam habis disiram). **Free demo (CC BY): 20 props** — pumpkin & carrot semua stage, tilled + watered plot, rail fence, hay, shipping bin, hoe, watering can, autumn oak. Full $6,79 (Godot/Unity/FBX/GLB/Blender). 10 tools termasuk sickle & shovel (status free/paid per tool tidak terverifikasi — cek halaman). |
| Tanda-an-village PLAN.md | https://github.com/rithvik1709/tanda-an-village/blob/HEAD/PLAN.md | Rencana (bukan code jadi): "Crops: jowar, onion, sugarcane, 4 growth stages, instanced, swaying"; "Crop rendering: cross-plane sprites with 4 growth stages"; harvest ripe → inventory. Berguna sebagai pola desain, bukan code. Lisensi: unknown. |

**Teknik yang bisa dipakai:** aksi `cut` (26f) + `harvest` (36f) sudah ada di `rig.tsx` (2026-12-08).
Panen padi = Otong `cut` + sabit (prop, lihat §7 — belum ada yang ideal) + swap padi kuning →
tunggul + Basket fill knob naik. Potong per rumpun, bukan sekaligus satu sawah.

## 3. Sawah / padi tumbuh (hijau muda → kuning matang)

| Temuan | URL | Spesifikasi |
|---|---|---|
| Polyfork — Rice Paddy Field Tile | https://polyfork.dev/asset/terraced-rice-paddy-tile-abc89a | 695 tri, 1 material, 4×4×0,12 m, GLB 106 KB, `https://polyfork.dev/cdn/terraced-rice-paddy-tile-abc89a.glb`. Tile 4 m yang bisa disambung jadi sawah/terasering. Kit: Three Kingdoms Settlements. Lisensi: commercial tanpa atribusi; mesh CC BY 4.0. |
| 1DesignTool — Rippling Water (Rice Terraces) | https://1designtool.com/3d/models/rice-terraces-rippling-water | 2.778 tri, 21 mesh, 5,7×0,82×4,6 m, GLB 250 KB, **animasi baked 6 detik** (tetesan dari pipa bambu → ripple; baris bibit sway ±0,07 rad). growthStageWater 0–1 (bibit hijau muda → hijau → jerami). Lisensi: 1DesignTool library (free commercial, no attribution, no resale/pack). |
| 1DesignTool — Terrace Tiles in Curves | https://1designtool.com/3d/models/rice-terraces-terrace-tiles-in-curves | 5.848 tri, 8 mesh, 4×1,2×4 m, GLB 421 KB, statis. growthStageWater: <0,3 bibit jarang; 0,3–0,72 padi hijau; ≥0,72 jerami; ≥0,85 sawah kering (air hilang). |
| 1DesignTool — Seedling Trays | https://1designtool.com/3d/models/rice-terraces-seedling-trays | 2.760 tri, 10 mesh, 1,5×0,67×0,75 m, GLB 270 KB. Bench pembibitan: 4 tray bibit di trough air. Untuk adegan semai sebelum tanam. |
| 1DesignTool — Shelter | https://1designtool.com/3d/models/rice-terraces-shelter | 1.648 tri, 22 mesh, 4×3,7×3,8 m, GLB 178 KB. Gubuk tepi sawah + ikatan padi kering di jemuran (jumlah ikatan ikut growthStageWater: 2 → 4 → 6). |
| 3DLabTools — Rice Plant (Oryza sativa) | https://3dlabtools.com/resources/rice-plant-oryza-sativa-traditional-asian-paddy-crop-realistic-3d-model-59e39495-993f-45e2-b18f-cba1836a3537 | **JANGAN PAKAI: 113.714 tri, 9,71 MB, realistis.** CC-BY 4.0. Dicatat sebagai contoh yang harus dihindari (terlalu berat + gaya realistis). |
| Myrlin — Rice paddy plant | https://forge.myrlin.io/archive/rice-paddy-plant-ffba8183 | Model blok Minecraft/Blockbench, 37 parts, GLB tersedia — TAPI download butuh paid plan. Bukan gratis. Dicatat supaya tidak dikejar. |
| 3DRise — Crops | https://3drise.ai/objects/vegetation/crops | 23 jenis crop (tomato, corn, wheat, vineyard, lavender…), Growth 0–1 (seedling → full), Ripeness (hijau → matang), Wind (flutter/sway/speed/direction). **Code/API hanya di paid plan** — tidak bisa dipakai gratis. Dicatat sebagai pola parameter, bukan sumber code. |
| al-ro — Grass / instancing | https://al-ro.github.io/projects/grass/ | Teknik (bukan model padi): 100.000 quad via `THREE.InstancedBufferGeometry`; vertex shader: 2 sine wave → rotasi tiap blade di pangkalnya = angin. Ini teknik untuk **padi bergoyang** massal: satu geometry bibit di-instance ratusan kali + sway di shader/`useFrame`. WebGL biasa, bukan WebGPU. Lisensi: unknown (cek repo al-ro). |

**Teknik tumbuh (gabungan):** time-lapse = render stills berurutan dengan growth knob 0 → 0,3 → 0,7 → 1
(Polyfork/1DesignTool) + warna hijau `#5db15d`/`#3a883a` → jerami `#d7c375`. Untuk sawah luas,
tile Polyfork 4×4 disambung; untuk close-up, Rippling Water + sway ±0,07 rad.

## 4. Hewan: sapi, ayam, kambing, bebek, ikan (nila)

| Hewan | Sumber terbaik | URL | Spesifikasi / catatan |
|---|---|---|---|
| Sapi, ayam, kambing, bebek | Left It Running (free starter) | https://leftitrunning.itch.io/animated-farm-animals | **Cow, Pig, Chicken gratis (Idle + Walk, GLB+FBX).** Goat & Duck hanya di full $5,95. 7 klip tiap hewan (Idle/Walk/Run/Eat/Call/Hit/Death). CC0. Chunky toy style — cocok dengan stickman. |
| Sapi, ayam, kambing, bebek | Polyfork Cozy Farm | https://polyfork.dev/kit/cozy-farm-cc979f | Cow, Chicken, Duck, Goat, Farm Dog, Pig ada di daftar 60 parts. **Statis** (tidak ada klip animasi disebut); tri count per hewan belum ketemu — buka halaman tiap asset untuk angka. Lisensi: commercial tanpa atribusi; mesh CC BY 4.0. |
| Sapi, ayam, kambing | Quaternius Farm Animal Pack | https://quaternius.com/packs/farmanimalpack.html — **URL ini TIDAK muncul di hasil search; jangan pakai mentah. Sumber terverifikasi dari search: https://tmhsdigital.github.io/Free-Game-Dev-Assets/entry/quaternius-farm-animal-pack/** | 7 hewan, tiap hewan animation set sendiri. **FBX/OBJ/Blend saja, tanpa glTF** — konversi Blender → GLB dulu. CC0. |
| Sapi, ayam, kambing, bebek | Vuena Blocky Farm Animals | https://vuena.itch.io/blocky-farm-animals | 12 hewan + 4 bayi, 13 animasi tiap hewan, 1.696–3.380 tri. **Free CC0 sample: cow, pig, chicken + 4 props, semua 13 klip.** Full $6,29. Satu material + palet 256 px. |
| Sapi, ayam, kambing, bebek | Mint.gg farm animals | https://mint.gg/free-3d-models/category/farm-animals | 130 model, CC0. Hati-hati: mayoritas **realistis ~19.366 tri, 1,3–1,8 MB** (terlalu berat). Yang low-poly: Low-Poly Brown Cow 2.450 tri/140 KB, Low-Poly Farm Bull 2.418 tri/138 KB, Low Poly Chicken 18.770 tri (berat!), Low-Poly Farm Pig 562 tri/50 KB. Pilih hanya yang tri kecil; cek halaman tiap model. Statis, unrigged. |
| Sapi, ayam, kambing, bebek | Kenney Cube Pets | https://kenney.nl/assets/cube-pets | Chicken, cow, pig, sheep, goat (rusa recolour) — CC0, GLB. **Statis.** Gaya kotak-kotak, mungkin terlalu "kubus" untuk dunia Styx. |
| Bebek | Gobkit Free Animal Pack | https://gobkit.com/freebies/animal/Duck.glb (via https://github.com/pjc0210/studygotchi/blob/HEAD/assets/creatures/cc0/LEDGER.md) | Duck.glb 103.516 byte, CC0, rigged, satu baked clip 24 fps di-slice: idle 0–29, attack 30–59, dead 60–89, walk 90–119. Teknik slice: `THREE.AnimationUtils.subclip(gltf.animations[0], name, from, to+1, 24)`; clone pakai `SkeletonUtils.clone`. Model menghadap +Z. |
| Ikan (umum) | Kenney Cube Pets — Animal Fish | https://models.codelove.in/models/cube-pets-animal-fish/ | 422 tri, 36 KB, CC0, **statis**, 1,88×1,63×1,26 m (skala aneh — cek/resize). |
| Ikan (umum) | Kenney Survival Kit — Fish | https://models.codelove.in/models/survival-kit-fish/ | 233 tri, 14 KB, CC0, statis, 0,20×0,11×0,07 m. Paling ringan; bentuk ikan generik. |
| Ikan (umum) | Quaternius Animated Fish Pack | (katalog: https://github.com/tmhsdigital/free-game-dev-assets/blob/HEAD/catalog/characters/README.md) | CC0, beranimasi. Format kemungkinan FBX (seperti pack Quaternius lain) — verifikasi sebelum pakai. |
| Ikan (umum) | Polyy.AI 3D Fish Pack | https://polyyai.itch.io/3d-fish-pack | 25 ikan, GLB + PBR; versi low-poly 2.200–7.700 tri. CC0, jangan re-sell mentah. Isi: clownfish, koi, bass, trout, salmon, catfish… **tidak ada tilapia/nila.** |
| Ikan (umum) | Mint sea life | https://mint.gg/free-3d-models/style/low-poly/sea-life | 5 model, CC0, statis, **18.676–19.146 tri tiap model — terlalu berat.** Hindari. |

**GAP — tilapia/nila:** tidak ada model "tilapia" / "nila" gratis yang ketemu di pencarian ini.
Yang ada hanya ikan generik. Opsi: (a) pakai Survival Kit Fish (233 tri) + warna abu-abu perak
(nila = grey-silver, sesuai keputusan 2026-12-09) + animasi renang manual (sine sway ekor via
rotasi node / `useFrame`); (b) minta buatkan via PolyGen seperti padi (sudah terbukti jalurnya);
(c) ambil dari Polyy Fish Pack (catfish/bass paling mirip bentuk nila) lalu recolour.
**Animasi hewan (teknik):** klip GLB dimainkan via `AnimationMixer` + `clipAction` (standar three.js);
untuk hewan statis (Kenney/Polyfork/Mint): jalan = geser posisi + bobbing badan + putar kaki (tidak ada
kaki) — atau gerakkan seluruh body dengan sine kecil; makan/patuk = rotasi kepala/body ke bawah
(`Eat` di Left It Running sudah jadi klip — pakai itu bila memungkinkan); berenang = sine pada
rotasi Y + ekor (prop ekor terpisah) + posisi mengikuti jalur.

## 5. Membajak / traktor

| Temuan | URL | Spesifikasi / catatan |
|---|---|---|
| Polyfork — Compact Tractor (Cozy Farm) | https://polyfork.dev/kit/cozy-farm-cc979f | Ada di daftar 60 parts Cozy Farm. Tri count / animasi **belum ketemu** — buka halaman asset-nya. Gaya flat-shaded, satu palet dengan kit. Lisensi: commercial tanpa atribusi; mesh CC BY 4.0. |
| 3DAssets — Modern Tractor (Pixel Modern Farm) | https://3dassets.dev/assets/pixel-modern-farm-modern-tractor-530ac005 | **588 tri**, 2,39×3,29×4,58 m, klip `open`/`close`/`roll`, GLB `https://cdn.3dassets.dev/assets/29109/v1/model.glb`. CC0. Traktor modern berkabin kaca — bukan traktor tangan kampung; gaya pixel 32 px. |
| Kenney — Tractor (Car Kit) | https://kenney.nl/assets/car-kit | 2.044 tri, ~31 KB (versi recompressed, sumber: https://vibegamer.io/assets/cc0-3d-models). CC0, GLB. Traktor sederhana, gaya Kenney — paling netral untuk dunia stickman. |
| Mint — Low Poly Tractor | https://mint.gg/free-3d-models/low-poly-tractor | 19.290 tri, 1,4 MB, CC0, statis. **Terlalu berat** untuk satu prop; hindari kecuali di-downscale/dicukur. |
| Polyfork — Drum-wheel Harvester | https://polyfork.dev/asset/drum-wheel-harvester-0408c0 | 2.790 tri, GLB 303 KB, 4,26×5,3×6,12 m; parts beranimasi: 8 roda + `reel` (intake bergigi di depan). Lisensi: commercial tanpa atribusi; mesh CC BY 4.0. **Gaya steampunk/sky-town — tidak cocok kampung**; dicatat hanya untuk mekanisme reel-nya. |
| Polyfork — Multi-legged Tiller | https://polyfork.dev/asset/multi-legged-tiller-24ca96 | 2.546 tri, GLB 280 KB; 8 kaki + rake belakang. Fantasi (mesin kumbang) — bukan traktor; jangan pakai bentuknya, tapi pola "rake di belakang yang menyisir tanah" bisa ditiru. |
| 3DAssets — Lawn Tractor + trailer | https://3dassets.dev/assets/lawn-mowing-simulator-kit-lawn-tractor-with-trailer-d1009754 | 2,1k tri, klip `steer`/`blade-spin`/`wheel-roll`, CC0. Traktor rumput — bukan bajak. |
| HeyHeyThere — Low Poly Farm | https://heyheythere.itch.io/low-poly-farm | Ada tractor di daftar 121 props (full $6,79; status free demo tidak terverifikasi). |

**GAP — traktor tangan (hand tractor / power tiller / traktor tangan sawah):**
tidak ada model GRATIS yang ketemu. Yang ada hanya berbayar: CGTrader "POWER TILLER TRACTOR
HAND AGRICULTURAL MACHINE PLOW PLOUGH MOUNT" dan "HAND WALKING TRACTOR DIESEL CAGE WHEEL
TILLER RICE PADDY FIELD" (SURF3D) — harga tidak tampil di snippet, model sejenisnya $25,50–$33
(lihat https://www.cgtrader.com/3d-models/vehicle/industrial-vehicle/red-diesel-engine-hand-walking-tractor-power-tiller-machine-farm — $26).
Opsi: (a) rakit dari code — badan mesin kotak + 2 roda sangkar (cage wheel dari torus/cylinder
berjeruji) + stang + rotary tiller di belakang; (b) pakai Compact Tractor Polyfork/Kenney lalu
kecilkan + tambah stang (tetap terlihat seperti traktor duduk, bukan jalan-kaki — jujur saja ini
kompromi); (c) PolyGen (jalur yang sudah dipakai untuk padi).
**Membajak / tanah terbalik (teknik, belum ada code siap pakai):** tidak ada code "soil turning"
gratis yang ketemu. Teknik yang masuk akal: tanah di belakang traktor di-swap dari Grass/Dirt Tile
→ Tilled Soil Tile (Polyfork, ada di Cozy Farm) per segmen yang dilewati + gundukan tanah
(mound) muncul di belakang rotary; alur (furrow) = baris box gelap sejajar. Semua choreographed
swap, bukan simulasi tanah.

## 6. Orang-orangan sawah (scarecrow)

| Temuan | URL | Spesifikasi |
|---|---|---|
| Polyfork — Scarecrow (Cozy Farm) | https://polyfork.dev/asset/scarecrow-334079 | **697 tri, 1 material, 1,36×1,9×0,58 m, GLB 76 KB**, `https://polyfork.dev/cdn/scarecrow-334079.glb`. Baju kotak-kotak, topi jerami floppy, lengan terentang, detachable: hat. Lisensi: commercial tanpa atribusi; mesh CC BY 4.0. |
| 1DesignTool — Scarecrows (Rice Terraces) | https://1designtool.com/3d/models/rice-terraces-scarecrows | **1.284 tri, 21 mesh, 1,5×2,1×0,66 m, GLB 109 KB, statis.** Kemeja indigo + kepala karung + **topi kerucut jerami lebar** + gundukan tanah di kaki. Paling cocok untuk sawah Indonesia. Lisensi: 1DesignTool (free commercial, no attribution, no resale/pack). |
| 3DAssets — Scarecrow (Pixel Modern Farm) | https://3dassets.dev/assets/pixel-modern-farm-scarecrow-1e599889 | **132 tri**, 1,5×2,59×0,5 m, statis, GLB `https://cdn.3dassets.dev/assets/29152/v1/model.glb`. CC0. Paling ringan; gaya pixel. |
| Polyfork — Salvage Scarecrow | https://polyfork.dev/asset/salvage-scarecrow-eec74d | 706 tri, GLB 78 KB. Badan drum minyak + kepala ember + goggle pilot — gaya Sky Town, **tidak cocok sawah**. Jangan pakai. |
| Polyfork — Halloween Yard Scarecrow | https://polyfork.dev/asset/halloween-yard-scarecrow-cb0ffb | 909 tri, GLB 116 KB. Wajah jack-o'-lantern — tidak cocok. Jangan pakai. |
| HeyHeyThere — Low Poly Farm | https://heyheythere.itch.io/low-poly-farm | Scarecrow ada di daftar 121 props (full $6,79). |

Rekomendasi: **1DesignTool Scarecrows** untuk sawah (topi kerucut), Polyfork Scarecrow sebagai
cadangan gaya barat. Keduanya statis — gerakan (mis. lengan goyang kena angin) = rotasi lengan/
badan dengan sine kecil di `useFrame`, atau biarkan diam (orang-orangan memang diam).

## 7. Model GLB low-poly gratis — tabel ringkas

Harga: semua $0 kecuali dicatat. "Tri" = triangles. "—" = tidak ketemu di snippet (buka halaman asset).

| Model | Sumber | Tri | Ukuran file | Lisensi | URL |
|---|---|---|---|---|---|
| Rice Paddy Field Tile | Polyfork | 695 | 106 KB | Commercial no-attrib; mesh CC BY 4.0 | https://polyfork.dev/asset/terraced-rice-paddy-tile-abc89a |
| Rippling Water (sawah + bibit, anim 6 s) | 1DesignTool | 2.778 | 250 KB | 1DesignTool free commercial | https://1designtool.com/3d/models/rice-terraces-rippling-water |
| Terrace Tiles in Curves | 1DesignTool | 5.848 | 421 KB | 1DesignTool free commercial | https://1designtool.com/3d/models/rice-terraces-terrace-tiles-in-curves |
| Seedling Trays | 1DesignTool | 2.760 | 270 KB | 1DesignTool free commercial | https://1designtool.com/3d/models/rice-terraces-seedling-trays |
| Shelter (gubuk + jemuran padi) | 1DesignTool | 1.648 | 178 KB | 1DesignTool free commercial | https://1designtool.com/3d/models/rice-terraces-shelter |
| Scarecrows (topi kerucut) | 1DesignTool | 1.284 | 109 KB | 1DesignTool free commercial | https://1designtool.com/3d/models/rice-terraces-scarecrows |
| Scarecrow | Polyfork | 697 | 76 KB | Commercial no-attrib; mesh CC BY 4.0 | https://polyfork.dev/asset/scarecrow-334079 |
| Scarecrow (pixel) | 3DAssets | 132 | — | CC0 | https://3dassets.dev/assets/pixel-modern-farm-scarecrow-1e599889 |
| Corn Crop (growth knob) | Polyfork | 690 | 76 KB | Commercial no-attrib; mesh CC BY 4.0 | https://polyfork.dev/asset/corn-crop-b71f2f |
| Wheat Crop | Polyfork | 672 | — | Commercial no-attrib; mesh CC BY 4.0 | https://polyfork.dev/kit/cozy-farm-cc979f (daftar kit; halaman asset sendiri belum dibuka) |
| Staked Tomato Crop (growth knob) | Polyfork | 789 | 93 KB | Commercial no-attrib; mesh CC BY 4.0 | https://polyfork.dev/asset/staked-tomato-crop-588b3d |
| Pumpkin Crop | Polyfork | 552 | — | Commercial no-attrib; mesh CC BY 4.0 | https://polyfork.dev/kit/cozy-farm-cc979f |
| Strawberry Crop | Polyfork | 619 | — | Commercial no-attrib; mesh CC BY 4.0 | https://polyfork.dev/kit/cozy-farm-cc979f |
| Basket of Produce (fill knob) | Polyfork | 766 | 101 KB | Commercial no-attrib; mesh CC BY 4.0 | https://polyfork.dev/asset/basket-of-produce-7420cf |
| Garden Hoe | Polyfork | 358 | 39 KB | Commercial no-attrib; mesh CC BY 4.0 | https://polyfork.dev/asset/garden-hoe-3974ad |
| Cow / Chicken / Duck / Goat | Polyfork Cozy Farm | — | — | Commercial no-attrib; mesh CC BY 4.0 | https://polyfork.dev/kit/cozy-farm-cc979f |
| Cow / Pig / Chicken (Idle+Walk, free) | Left It Running | — | — | CC0 | https://leftitrunning.itch.io/animated-farm-animals |
| Cow / Pig / Chicken (+4 props, 13 klip, free sample) | Vuena Blocky | 1.696–3.380 | — | CC0 (sample) | https://vuena.itch.io/blocky-farm-animals |
| Farm animals (7 hewan, FBX saja) | Quaternius | — | — | CC0 | https://tmhsdigital.github.io/Free-Game-Dev-Assets/entry/quaternius-farm-animal-pack/ |
| Low-Poly Brown Cow | Mint.gg | 2.450 | 140 KB | CC0 | https://mint.gg/free-3d-models/category/farm-animals |
| Low-Poly Farm Bull | Mint.gg | 2.418 | 138 KB | CC0 | https://mint.gg/free-3d-models/category/farm-animals |
| Low-Poly Farm Pig | Mint.gg | 562 | 50 KB | CC0 | https://mint.gg/free-3d-models/category/farm-animals |
| Duck (rigged, klip slice) | Gobkit | — | ~103 KB | CC0 | https://gobkit.com/freebies/animal/Duck.glb |
| Fish (Survival Kit) | Kenney via Codelove | 233 | 14 KB | CC0 | https://models.codelove.in/models/survival-kit-fish/ |
| Animal Fish (Cube Pets) | Kenney via Codelove | 422 | 36 KB | CC0 | https://models.codelove.in/models/cube-pets-animal-fish/ |
| Fish Pack (25 ikan, low-poly) | Polyy.AI | 2.200–7.700 | — | CC0 | https://polyyai.itch.io/3d-fish-pack |
| Modern Tractor (klip roll) | 3DAssets | 588 | — | CC0 | https://3dassets.dev/assets/pixel-modern-farm-modern-tractor-530ac005 |
| Tractor | Kenney Car Kit | 2.044 | ~31 KB | CC0 | https://kenney.nl/assets/car-kit |
| Low Poly Tractor | Mint.gg | 19.290 | 1,4 MB | CC0 | https://mint.gg/free-3d-models/low-poly-tractor |
| Seed Drill Trailer (klip roll) | 3DAssets | — | — | CC0 | https://3dassets.dev/assets/pixel-modern-farm-seed-drill-trailer-d9d799fa |
| Hand Sickle (realistis, berat) | Mint.gg | 19.408 | 1,8 MB | CC0 | https://mint.gg/free-3d-models/hand-sickle |
| Drum-wheel Harvester | Polyfork | 2.790 | 303 KB | Commercial no-attrib; mesh CC BY 4.0 | https://polyfork.dev/asset/drum-wheel-harvester-0408c0 |
| Rice Plant (realistis — HINDARI) | 3DLabTools | 113.714 | 9,71 MB | CC-BY 4.0 | https://3dlabtools.com/resources/rice-plant-oryza-sativa-traditional-asian-paddy-crop-realistic-3d-model-59e39495-993f-45e2-b18f-cba1836a3537 |

**Sabit (sickle) — belum ada yang ideal:** Mint Hand Sickle CC0 tapi realistis 19.408 tri /
1,8 MB (terlalu berat untuk prop tangan stickman). Avramania Props, Tools & Fencing
(https://avramania.itch.io/props-tools-fencing) berisi sickle + scythe + hoe low-poly satu palet,
tapi sickle tidak ada di daftar 20 free (CC0) — full pack berbayar, harga tidak tampil di snippet.
HeyHeyThere Low Poly Farm juga mencantumkan sickle di 10 tools (status free tidak terverifikasi).
Opsi paling realistis: bikin sabit dari code (bilah = torus sebagian / curved plane + gagang
cylinder) — bentuknya sederhana, tidak perlu GLB.

**Perpustakaan model umum (untuk pencarian lanjutan):**
- Polyfork — https://polyfork.dev (3.642 model, GLB + ES module, API/CLI/MCP, tanpa key; lisensi per model: CC BY 4.0 atau lisensi sendiri no-credit; cek tiap halaman)
- 1DesignTool — model 3D gratis, lisensi library sendiri (free commercial, no attribution, no resale/pack)
- 3DAssets.dev — semua CC0, CDN GLB permanen + CORS, snippet three.js/R3F per asset, MCP server tersedia
- Mint.gg — 8.500+ model CC0, GLB + CSV file-facts; mayoritas realistis ~19k tri, filter ke low-poly
- Poly Pizza — https://poly.pizza — 10.700+ model low-poly, per model CC0 atau CC-BY (cek tiap halaman); ada bundle Quaternius Farm Animal Pack
- Kenney — https://kenney.nl/assets — 50 pack CC0 (GLB/FBX/OBJ)
- Quaternius — https://quaternius.com — ~84 pack CC0 (FBX/OBJ/Blend, sebagian glTF; tanpa GLB di pack hewan)
- Gobkit — https://gobkit.com — free animal packs CC0, GLB langsung
- Codepawl asset-gate — https://github.com/codepawl/asset-gate — MCP server untuk cari aset gratis (GLB, lisensi, ukuran) — untuk agen, bukan untuk video langsung
- Sozai Search MCP — https://github.com/kanaworksai-hue/sozai-search-mcp — indeks ~39.000 aset gratis (Kenney, Quaternius, KayKit…)

## 8. Yang TIDAK bisa / TIDAK ketemu (jujur)

1. **Tidak ada klip animasi menanam/memanen/membajak siap pakai (gratis, GLB/R3F).**
   Semua game farming yang ketemu (Paprika3D, Grid-Farmer, Four Fields, Crew & Crop) memodelkan
   farming sebagai **state machine + swap model**, bukan gerakan. Gerakan tangan harus dari rig
   kita (`dig`/`plant`/`cut`/`harvest` sudah ada) + choreographed prop.
2. **Tidak ada model traktor tangan gratis.** Hanya CGTrader berbayar ($25,50–$33). Harus rakit
   dari code atau via PolyGen.
3. **Tidak ada model tilapia/nila.** Hanya ikan generik. Lihat opsi di §4.
4. **Tidak ada sabit low-poly gratis yang terverifikasi.** Mint punya tapi realistis + berat.
5. **Tidak ada code "soil turning" / tanah terbalik.** Teknik swap tile (§5) adalah usulan, bukan temuan.
6. **CropForge** (https://pypi.org/project/cropforge/) — simulasi pertanian Python (persamaan tanaman,
   WebGL dashboard, export GLB) — **bukan** teknik render untuk Styx; dicatat supaya tidak dikira
   solusi. Lisensi: unknown.
7. **3DRise Crops** — parameter Growth/Ripeness/Wind-nya bagus sebagai pola, tapi code-nya berbayar.
8. **Rice Plant realistis 113k tri** dan **Mint realistic animals ~19k tri** — ditemukan tapi harus
   dihindari (berat + gaya bentrok dengan stickman low-poly).
9. **WebGPU:** tidak ada temuan yang WebGPU-only; semua di atas WebGL/three.js standar dan
   (secara teori) jalan di SwANGLE. Tetap: belum ada yang dites render di mesin kita.
10. **Lisensi "unknown":** Grid-Farmer, Crew & Crop, Four Fields (mint-playground), Tanda-an-village,
    al-ro grass, CropForge — cek LICENSE di repo masing-masing sebelum pakai code-nya.

## 9. Saran pemakaian untuk cerita pertanian (berdasarkan temuan)

- **Sawah:** tile Polyfork 4×4 (dasar) + Rippling Water 1DesignTool (close-up berair + bibit goyang)
  + Terrace Tiles (terasering). Tumbuh = growth knob time-lapse hijau → kuning.
- **Tanam padi:** Otong `dig` + `plant` + Seedling Trays (bibit) + mound swap. Jangan cari klip gali.
- **Panen padi:** Otong `cut` + sabit code-built + swap padi kuning → tunggul + Basket fill naik.
- **Hewan:** Left It Running free starter (Cow/Pig/Chicken, Idle+Walk) untuk yang bergerak;
  Polyfork Cozy Farm untuk yang diam di kandang; bebek dari Gobkit (klip slice).
- **Ikan nila:** Survival Kit Fish + warna abu-abu perak + sine sway; atau PolyGen seperti padi.
- **Traktor:** Kenney Tractor (paling netral) untuk traktor duduk; traktor tangan harus dirakit code/PolyGen.
- **Orang-orangan:** 1DesignTool Scarecrows (topi kerucut) — pas untuk sawah.
- **Angin/padi goyang massal:** pola al-ro InstancedBufferGeometry + sine di vertex shader
  (atau `useFrame` rotasi per instance untuk jumlah kecil).
