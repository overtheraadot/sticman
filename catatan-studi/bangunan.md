# Bangunan / Konstruksi — Kode & Model untuk Video Stickman

> Riset 2026-12-10. Research only — tidak ada scene code yang ditulis.
> Semua temuan di bawah ini dari hasil pencarian GitHub/web (snippet-based, **belum diverifikasi live** — belum di-download, belum di-render, belum di-test di Styx/Remotion).
> Aturan render kita: headless Chromium `--gl=swangle` (software GL). **WebGPU-only = TIDAK BISA dipakai** — sudah ditandai di bawah.
> Lisensi: dicatat hanya yang terlihat di hasil pencarian. "Unknown" = wajib cek sebelum pakai.

---

## 1. Membangun rumah (dinding naik, atap, bata, semen, tahap konstruksi)

### 1a. threejs-architecture-effects — ⭐ PALING BERGUNA untuk adegan "rumah dibangun"
- **Repo:** https://github.com/lhlGitHub/threejs-architecture-effects
- **Lisensi:** MIT (terlihat di LICENSE, copyright 2026 Hailey)
- **Apa:** Agent skill yang membangun gedung 3D yang **merakit dirinya sendiri**: brick courses (lapisan bata), timber frame, layered eaves, material PBR prosedural, kamera close-up. Starter-nya menara jam (clock tower) Cina, tapi prinsipnya umum.
- **Teknik kunci (langsung bisa ditiru di Styx/Remotion):**
  - **Satu timeline 0–1** menggerakkan seluruh konstruksi: play, pause, scrub mundur, replay — cocok dipetakan ke `frame` Remotion (`progress = frame / durationInFrames`).
  - **Urutan assembly:** foundations → frame → masonry → decks → upper walls → brackets/eaves/tiles → ornament.
  - Setiap bagian punya `start`, `duration`, `travel` (posisi awal → posisi akhir); color & shadow shader berbagi satu nilai progress, jadi scrubbing deterministik.
  - Material prosedural (brick, wood, plaster, tile, stone, bronze) — tanpa model berbayar.
- **File yang berguna:** `SKILL.md` (prinsip konstruksi), `scripts/scaffold.mjs` (scaffold starter Vite + React + Three.js), `assets/starter/` (contoh menara jam yang jalan).
- **Caveat:** Starter butuh **WebGL2 browser** untuk dev interaktif — tapi output akhirnya geometry Three.js biasa (WebGL1/ WebGL2), bukan WebGPU, jadi **kompatibel dengan render swangle kita** selama tidak memakai fitur WebGL2-only. Video export TIDAK termasuk (interactive site, bukan video) — kita ambil tekniknya saja, render tetap lewat Remotion.
- **Catatan gaya:** Contohnya paviliun/pagoda Cina. Untuk rumah kampung, ganti assembly plan-nya (pondasi → tiang kayu → dinding bata → atap genteng) dengan geometri kita sendiri.

### 1b. MengTo/towers — teknik "rising cut plane" (paling simpel)
- **Repo:** https://github.com/MengTo/towers
- **Lisensi:** unknown (tidak terlihat di hasil pencarian — cek repo sebelum pakai)
- **Apa:** Menara (tenshu Jepang, pagoda Cina, prang Thai, dll) **membangun dirinya dari tanah dalam 4,4 detik**, satu file HTML, tanpa build step.
- **Teknik kunci:**
  - **Cut plane naik:** sebuah clipping plane menghadap ke bawah bergerak naik; semua yang di bawah plane = pekerjaan selesai. Ini trik paling murah untuk adegan "dinding naik lapis demi lapis".
  - Scaffolding (perancah) menunggu di atas garis build — visual yang bagus untuk cerita konstruksi.
  - Caption per tahap konstruksi (STONEWORK, TILED EAVES, dll) + persentase selesai di pojok.
- **Kenapa berguna:** Satu file HTML = mudah dibaca dan diadaptasi. Teknik clipping plane sama dengan yang dipakai skill Three.js Towers (lihat 1c).

### 1c. Three.js Towers (skillmd — gabrielmoreira) — teknik clipping plane + cap mesh
- **URL:** https://skillmd.com/skills/gabrielmoreira/threejs-towers
- **Lisensi:** unknown (skill page, bukan repo — cek sumbernya)
- **Teknik kunci (snippet dari skill):**
  ```js
  renderer.localClippingEnabled = true;
  const CLIP = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
  ['stone','plaster','tile','timber', ...].forEach(k => {
    MAT[k].clippingPlanes = [CLIP];
    MAT[k].clipShadows = true;
  });
  CLIP.constant = heightAt(t); // naik seiring waktu
  ```
  - **Cap mesh:** shell yang ter-clip itu hollow (berongga), jadi tambahkan mesh "tutup" di ketinggian plane, di-scale ke footprint bangunan — ini yang membuat potongan terlihat seperti lapisan bata padat, bukan cangkang kosong.
  - **Builder vocabulary:** fungsi kecil `face()`, `box()`, `prism()`, `sweepPlan()`, `lathe()` yang append ke shared vertex/normal/UV/index arrays, lalu merge per material (6 bangunan = 11–18 draw calls).
  - **Roof = fungsi posisi sepanjang eave:** 6 angka (`lift`, `tip`, `flare`, `pow`, `trunc`, `ridge`) menghasilkan semua bentuk atap Asia Timur — adaptasi: atap genteng kampung / atap limasan bisa didekati dengan fungsi yang sama.
- **Caveat:** Ini skill page, bukan repo kode jadi — snippet-nya yang berguna, bukan copy-paste utuh.

### 1d. ch-bas/threejs-sims-house-builder — builder rumah lengkap (referensi, BUKAN untuk adegan konstruksi)
- **Repo:** https://github.com/ch-bas/threejs-sims-house-builder
- **Lisensi:** MIT · 133 stars · TypeScript + Next.js 15 + raw Three.js
- **Apa:** House builder ala The Sims di browser: dinding, lantai, tangga, atap (flat/gable/hipped + dormers), 181 furniture, mode walkthrough first-person.
- **Berguna untuk:** referensi cara membangun dinding dengan bukaan pintu/jendela yang benar (doors/windows cut through walls), atap gable/hip, dan pola lantai/dinding prosedural. **Bukan** untuk animasi konstruksi — ini editor interaktif, bukan timeline build.
- **File yang berguna:** cari kode wall/roof builder di repo (belum dibuka — nama file exact belum diverifikasi).

### 1e. LiaTemplates/three.js — deskripsi bangunan satu baris
- **Repo:** https://github.com/LiaTemplates/three.js
- **Lisensi:** unknown
- **Apa:** Template LiaScript: `house floors=2 roof=hip` menghasilkan rumah lengkap (dinding per lantai, jendela, pintu, atap gable/hip/pyramid/shed/flat/dome). `wall from=... to=...` dengan pintu/jendela sebagai bukaan nyata.
- **Berguna untuk:** ide DSL sederhana "rumah dari parameter" — tapi ini template edukasi LiaScript, bukan library yang bisa diimpor ke Remotion. Ambil idenya saja (house = fungsi dari w/d/floors/roof).

### 1f. Patch — Destruction physics (⚠️ WEBGPU-ONLY — TIDAK BISA DIPAKAI)
- **URL:** https://patch.gg/patch/destruction
- **Kenapa dicatat:** Bangunan dari ratusan kotak (brick wall, timber barn, chimney) yang di-weld dan bisa runtuh piece-by-piece — konsep "bata demi bata" yang menarik.
- **Kenapa ditolak:** Fisika `three-avbd` jalan di **WebGPU compute shaders** (`WebGPURenderer`, `three/webgpu`). Render kita swangle = WebGL saja. **Rule out.** Ide "bangunan = banyak kotak kecil" tetap bisa ditiru tanpa fisika (animasi manual per bata).

### 1g. dpappo/workbench — panduan build 3D langkah-demi-langkah (referensi struktur adegan)
- **Repo:** https://github.com/dpappo/workbench (URL di hasil pencarian: `github.com/dpappo/workbench`)
- **Lisensi:** unknown
- **Apa:** Panduan interaktif 3D membangun workbench garasi: 26 langkah, dari prep/potong sampai sekrup terakhir. Satu file HTML + three.js, tanpa build step.
- **Berguna untuk:** pola "26 langkah, tiap langkah = 1 adegan + daftar tools/fasteners" — struktur yang sama bisa dipakai untuk adegan "Otong bangun rumah, langkah 1..N". Bukan kode konstruksi rumah, tapi pola penceritaan build-step yang sudah terbukti.

---

## 2. Jembatan (bambu/kayu, menyeberang sungai)

### 2a. Monkey Bridge — 1DesignTool (River Delta kit) ⭐
- **URL:** https://1designtool.com/3d/models/river-delta-monkey-bridge
- **Lisensi:** 1DesignTool 3D library license — gratis untuk komersial, tanpa atribusi; **dilarang jual/redistribusi file-nya sendiri atau di dalam model pack**.
- **Spesifikasi:** 3.648 triangles · 10 meshes · 6 named parts · 266 KB GLB · 2,0 × 3,5 × 8,1 m · statis (tanpa animasi).
- **Apa:** Jembatan monyet (cầu khỉ) Mekong: dua tiang bambu melengkung di atas kanal, trestle X bambu bersilangan, satu handrail bambu, diagonal braces, ikatan tali biru. Modular 8 m, snap di grid 1 m; `archRise` mengatur kelengkungan, `handrails` 1 atau 2.
- **Named parts:** Monkey bridge, Crossed bamboo trestles, Bamboo walkway poles, Bamboo handrail, Diagonal braces, Sky-blue cord lashings.
- **Kenapa pas:** Ini LITERALLY jembatan bambu Asia Tenggara — paling dekat dengan setting kampung kita. Cocok untuk adegan "Otong bangun jembatan bambu menyeberang sungai".

### 2b. Bamboo Pile Bridge & Arched Bamboo Footbridge — Unreal Marketplace (FAB)
- **URL:** https://forums.unrealengine.com/t/abhijeet-dengale-bamboo-pile-bridge/2848225
- **URL:** https://forums.unrealengine.com/t/rohit-datir-arched-bamboo-footbridge/2860905
- **Lisensi:** unknown (produk FAB/Unreal Marketplace — cek lisensi & harga di halaman produk; kemungkinan berbayar)
- **Spesifikasi:** GLB, satu merged mesh, **40.000 triangles**, tekstur PBR 2048×2048. Tanpa rig/animasi.
- **Catatan:** Triangle count 40k terlalu berat untuk gaya low-poly kita dan kemungkinan berbayar — kalah dari Monkey Bridge (3,6k tris, gratis). Dicatat saja sebagai alternatif.

### 2c. Bridge (Mini Forest) — models.codelove.in (CC0)
- **URL:** https://models.codelove.in/models/mini-forest-bridge/
- **Lisensi:** CC0 1.0
- **Spesifikasi:** 372 triangles · 592 vertices · 14 KB GLB · 1,04 × 0,47 × 0,80 m · 1 tekstur · statis. Model 1 dari 22 koleksi Mini Forest.
- **Catatan:** Jembatan kayu mini yang sangat kecil/sederhana — lebih cocok sebagai prop latar kecil, bukan jembatan utama yang dibangun Otong. Tapi CC0 + 14 KB = hampir gratis secara biaya render.

### 2d. Teknik menyeberang (tidak ada kode khusus yang ditemukan)
- Tidak ditemukan repo/teknik khusus "karakter menyeberang jembatan" untuk three.js/R3F. Yang ada: model jembatannya (di atas). Adegan menyeberang = karakter walk di atas deck jembatan (posisi y mengikuti lengkung `archRise`) — koreografi manual di `takes.ts`, bukan library.

---

## 3. Kincir angin (windmill, bilah berputar, bangun dari barang bekas)

### 3a. Windmill Pump — Polyfork (Frontier Town kit) ⭐
- **URL:** https://polyfork.dev/asset/windmill-pump-2993a4
- **Lisensi:** Komersial OK, tanpa atribusi; mesh juga CC BY 4.0 (share/resell dengan credit). Dilarang jual ulang source `.mjs` dan dilarang bikin commercial asset generator darinya.
- **Spesifikasi:** 710 triangles · 1 material · 2,63 × 7,26 × 3,45 m · GLB 85 KB + drop-in ES module.
- **Apa:** Kincir pompa air di menara baja/kayu 4 kaki, tinggi 6 m ke hub, kipas 12/18/24 bilah datar (knob `vane`).
- **Rigged parts (berputar di porosnya):** `head`, `wheel`, `tail` — wheel = kipas yang berputar. Ini yang kita butuhkan untuk "bilah berputar".
- **R3F:** `createAsset()` mengembalikan `THREE.Group` siap pakai via `<primitive>` — contoh kode R3F lengkap ada di halaman asset. GLB juga bisa di-load via `GLTFLoader` biasa.
- **Kenapa pas:** Kincir pompa air dari besi tua = paling dekat dengan cerita William Kamkwamba (kincir dari barang bekas). Ringan (710 tris, 85 KB).

### 3b. Spinning Wind Mills — 1DesignTool (Cloud Kingdom kit)
- **URL:** http://1designtool.com/3d/models/cloud-kingdom-spinning-wind-mills
- **Lisensi:** 1DesignTool license — gratis komersial, tanpa atribusi; dilarang jual/redistribusi file sendiri atau dalam pack.
- **Spesifikasi:** 1.948 triangles · 23 meshes · 18 named parts · 195 KB GLB · ~13 × 16 × 9,1 m.
- **Apa:** Kincir menara putih (tower windmill) dengan 4 layar lattice warna peach + fantail kecil. **Animasi baked 8 detik (loop seamless, clip `scene-motion`):** rotor layar berputar 2x per loop di poros yang miring 8°, fantail berputar 4x, cap bergoyang ±4°.
- **Kenapa berguna:** Animasi putaran SUDAH di-bake di GLB — tinggal play via `AnimationMixer`. Tapi gaya "cloud kingdom" (bata putih + onion cap biru) kurang kampung; lebih cocok sebagai referensi teknik animasi rotor.

### 3c. Turning Blades (Wind Turbine) — 1DesignTool (Wind and Solar Farm kit)
- **URL:** https://1designtool.com/3d/models/wind-and-solar-farm-turning-blades
- **Lisensi:** 1DesignTool license (sama seperti 3b).
- **Spesifikasi:** 1.252 triangles · 26 meshes · 9 named parts · 129 KB GLB · 46 × 81 × 13 m · animasi baked 6 detik (`scene-motion`).
- **Apa:** Turbin angin modern 3 bilah, menara putih. Rotor berputar searah jarum jam, anemometer berputar.
- **Catatan:** Ini turbin angin MODERN (bukan kincir tradisional). Hanya berguna kalau cerita butuh turbin modern / PLTB. Untuk cerita Kamkwamba, pilih 3a.

### 3d. Wind Turbine (Pixel Modern Farm) — 3DAssets.dev (CC0)
- **URL:** https://3dassets.dev/assets/pixel-modern-farm-wind-turbine-68e5cf84
- **Direct GLB:** https://cdn.3dassets.dev/assets/29108/v1/model.glb
- **Lisensi:** CC0 1.0 Universal
- **Spesifikasi:** 232 triangles · animasi `spin` · 15,05 × 23,35 × 4,20 m · pivot rotor di (0, 14.75, 1.35).
- **Catatan:** Turbin modern pixel-art, 232 tris saja — paling ringan. Tapi gaya pixel + turbin modern, bukan kincir kampung. Alternatif kalau butuh turbin modern yang super ringan.

### 3e. "Bangun kincir dari barang bekas" — TIDAK DITEMUKAN
- Tidak ada repo/kode khusus "build a windmill from scrap" (tahap: kumpulkan besi tua → rakit menara → pasang bilah → kincir berputar). Yang ada hanya model kincir jadi (di atas). Tahap pembangunan = koreografi manual: tunjukkan parts (bilah, menara, dinamo bekas) terpisah, lalu satukan satu per satu mengikuti pola timeline 0–1 dari 1a.

---

## 4. Perkakas (palu, gergaji, paku, kapak) + animasi memalu/menggergaji

### 4a. Mint — 139 model perkakas (CC0) ⭐ untuk model palu/gergaji/kapak
- **URL katalog:** https://mint.gg/free-3d-models/category/tools
- **Lisensi:** CC0 1.0 Universal (semua model)
- **Isi:** 139 model — claw hammer, hand saw, axe, dll. GLB (+ FBX/OBJ/STL/USDZ). Gratis, tanpa akun.
- **Peringatan triangle count:** Mayoritas model REALISTIS ~19.000 triangles & 1,2–2 MB (contoh: Claw Hammer 19.878 tris / 1,4 MB; Hand Saw 19.906 tris / 2 MB; Cartoon Hammer 19.634 tris / 1,2 MB). **Terlalu berat** untuk gaya low-poly kita — tapi ada pengecualian low-poly:
  - **Low-Poly Camp Axe — 236 triangles · 16 KB** ⭐
  - **Battered Sledgehammer — 2.596 tris · 285 KB**
  - **Cross-Pein Hammer — 2.124 tris · 246 KB**
  - **Rustic Wood Axe — 2.218 tris · 400 KB**
  - **Rusty Axe — 3.348 tris · 394 KB**
  - **Machete — 3.032 tris · 683 KB**
  - **Circular Saw Blade — 128 tris · 12 KB** (hanya blade, bukan gergaji utuh)
  - **Low Poly Hammer — 18.802 tris · 1,2 MB** (nama "low poly" tapi tetap berat — jangan terkecoh namanya)
- **Rekomendasi:** Ambil yang < 3.500 tris saja (camp axe, sledgehammer, cross-pein, rustic axe). Palu/gergaji low-poly yang benar-benar ringan TIDAK ada di katalog ini — lihat 4b/4c.

### 4b. Avramania — Props, Tools & Fencing pack (CC0, free edition)
- **URL:** https://avramania.itch.io/props-tools-fencing
- **Lisensi:** Free edition 20 model = **CC0** (tanpa credit).
- **Isi free (20 model):** barrel, basket, crate, sack, pot, rope coil, cart wheel, wheelbarrow, **axe, hammer, shovel**, bench, signpost, water trough, feed trough, wood fence bay, stone wall bay, grave marker, headstone.
- **Format:** GLB + FBX. Satu material + satu texture palette 256×256 untuk semua model (draw call rendah). Full pack 88 model (15 hand tools: axe, hatchet, hammer, mallet, chisel, saw, tongs, pickaxe, shovel, hoe, rake, pitchfork, scythe, sickle, whetstone) — harga full pack tidak terlihat di snippet, cek halaman.
- **Kenapa berguna:** Palu + kapak + gergaji dalam SATU gaya low-poly + SATU palette — konsisten dengan set lain dari Avramania. Free edition sudah termasuk palu & kapak.

### 4c. KayKit — RPG Tools Bits (CC0) + animasi perkakas ⭐ untuk animasi
- **URL:** https://kaylousberg.itch.io/rpg-tools-bits
- **Lisensi:** CC0 (gratis personal & komersial, tanpa atribusi; dilarang jual ulang copy mentah / klaim sebagai milik sendiri).
- **Isi:** 45+ model low-poly (pickaxe, hammer, axe, wrenches, mallet, anvil, lantern, handtools, scissors, blueprints, dll). Format OBJ/FBX/GLTF, satu gradient atlas texture 1024×1024 (bisa downscale ke 128×128).
- **Yang paling penting:** "The KayKit Character Animations have been updated to include **28 new tool animations**" — ini satu-satunya temuan animasi karakter memakai perkakas (memalu, dll). Format animasi KayKit = untuk karakter game (FBX/GLTF rig) — **belum diverifikasi** apakah bisa dipetakan ke rig stickman Styx kita (kemungkinan besar TIDAK langsung; rig berbeda). Dicatat sebagai referensi gerakan, bukan plug-and-play.
- **Catatan:** Model KayKit bergaya RPG/fantasy — palu/kapaknya mungkin terlihat seperti senjata game, bukan perkakas kampung. Cek visual dulu.

### 4d. Hammer — 3DAssets.dev (CC0, super ringan)
- **URL:** https://3dassets.dev/assets/wipe-day-survival-island-hammer-bd648943
- **Direct GLB:** https://cdn.3dassets.dev/assets/27491/v1/model.glb
- **Lisensi:** CC0 1.0 Universal
- **Spesifikasi:** **88 triangles** · 0,44 × 0,08 × 0,10 m · statis (tanpa rig/animasi).
- **Apa:** Palu low-poly: gagang kayu + kepala baja + claw, tergeletak datar.
- **Kenapa berguna:** 88 tris = praktis gratis. Palu paling ringan yang ditemukan. Cocok sebagai prop di tangan Otong.

### 4e. PSX Axe — Dimon Wolf (CC0)
- **URL:** https://dimon-wolf.itch.io/psx-axe
- **Lisensi:** CC0
- **Format:** FBX + GLB, tekstur 128×128 + 1K. Zip 1,1 MB.
- **Apa:** Kapak low-poly gaya PS1/retro. Alternatif kapak kalau gaya Avramania/KayKit tidak cocok.

### 4f. Animasi memalu/menggergaji — TIDAK ADA yang plug-and-play
- **Hasil jujur:** Tidak ditemukan repo three.js/R3F dengan animasi "hammering" atau "sawing" siap pakai untuk karakter stickman.
- Yang ada: (a) 28 tool animations KayKit (4c, rig game — belum tentu cocok), (b) skill `3d-construction-sequence` di dalam koleksi `isoqovrozimurod/animatsiya-skills` (https://github.com/isoqovrozimurod/animatsiya-skills — 128 skill, termasuk `threejs-animation`, `threejs-react-three-fiber`, `3d-construction-sequence`; isi skill-nya belum dibuka, lisensi unknown).
- **Jalur realistis untuk kita:** animasi memalu/menggergaji tetap dibuat manual sebagai action baru di `rig.tsx` (seperti 8 action yang sudah ditambah 2026-12-08: throw/scoop/dig/plant/harvest/cook/cut/pour) — gerakan lengan naik-turun + palu/gergaji sebagai prop yang menempel di tangan. Tidak ada library yang menghemat kerja ini.

---

## 5. Kerja bambu (potong bambu, tiang bambu, konstruksi bambu, rakit bambu)

### 5a. Bamboo Stalk — Polyfork (Medieval Japan kit) ⭐
- **URL:** https://polyfork.dev/asset/bamboo-stalk-e4d362
- **Direct GLB:** https://polyfork.dev/cdn/bamboo-stalk-e4d362.glb
- **Lisensi:** Komersial OK tanpa atribusi; mesh juga CC BY 4.0.
- **Spesifikasi:** 434 triangles · 1 material · 1,09 × 3,01 × 1,28 m · GLB 53 KB + ES module.
- **Apa:** Satu batang bambu utuh (culm) dengan node/sendi terlihat + sedikit daun di sepertiga atas. Scatter atom — bisa di-clone puluhan kali untuk rumpun bambu.
- **Kenapa pas:** Batang bambu tunggal = bahan dasar untuk adegan potong bambu, tiang bambu, dan konstruksi bambu (tinggal susun batangnya horizontal/vertikal).

### 5b. Bamboo Grove Clump — Polyfork
- **URL:** https://polyfork.dev/asset/bamboo-grove-clump-7c747d?edition=hd
- **Spesifikasi:** 833 triangles (deskripsi halaman). Rigged parts: `culm-top-01` … `culm-top-12` (ujung tiap batang bisa digerakkan — mis. bergoyang kena angin).
- **Lisensi:** sama seperti Polyfork lain (komersial OK; mesh CC BY 4.0).
- **Catatan:** Rumpun bambu utuh untuk latar. Perhatian: URL di atas edisi HD (Pro) — edisi low-poly gratis ada di halaman yang sama, cek link download gratisnya sebelum pakai.

### 5c. Crops Bamboo Stage B — models.codelove.in (CC0)
- **URL:** https://models.codelove.in/models/nature-kit-crops-bamboo-stage-b/
- **Lisensi:** CC0 1.0
- **Spesifikasi:** 564 triangles · 996 vertices · 11 KB GLB · 0,34 × 0,89 × 0,31 m · 1 flat-colour material, tanpa tekstur · statis. Model 88 dari 329 koleksi Nature Kit.
- **Catatan:** Bambu muda/pendek (stage B = tahap tumbuh). Kecil (0,89 m) — untuk bambu muda di sawah/kebun, bukan tiang konstruksi.

### 5d. Raft (log raft) — 1DesignTool (Cave System kit)
- **URL:** https://1designtool.com/3d/models/cave-system-raft
- **Lisensi:** 1DesignTool license (gratis komersial, tanpa atribusi; dilarang jual/redistribusi file).
- **Spesifikasi:** 2.310 triangles · 25 meshes · 7 named parts · 261 KB GLB · 3,1 × 2,3 × 5,7 m · animasi baked 6 detik (`scene-motion`).
- **Apa:** Rakit 7 batang kayu di atas 3 cross battens + tiang + lentera + peti + dayung kemudi panjang.
- **Catatan:** Ini rakit KAYU (log raft), bukan bambu — dan gaya "cave system" (lentera kristal, dll). Struktur "batang diikat + cross battens" sama dengan rakit bambu; bisa jadi referensi bentuk, atau ganti material batang jadi bambu. **Rakit bambu murni (bamboo raft) tidak ditemukan sebagai model gratis** — yang ada: Bamboo Raft di Japanese Village Assets (5e, berbayar €2,50/pack) dan di Beach/Island pack maki66 (free teaser termasuk "basic raft" — 5f).

### 5e. Japanese Village Assets — Forgerealm (BERBAYAR, dicatat sebagai opsi)
- **URL:** https://forgerealm.itch.io/japanese-village-assets
- **Harga:** €2,50 (pack 30 model). Lisensi: komersial OK di game/proyek interaktif, boleh modifikasi, dilarang redistribusi/jual ulang sebagai pack.
- **Isi relevan:** Bamboo Fence, Bamboo Water Spout, **Bamboo Raft**, Garden Bridge, Roof Tile Stack, dll. Format FBX/OBJ/GLB + source Blender.
- **Catatan:** Satu-satunya "Bamboo Raft" bernama eksplisit yang ditemukan — tapi berbayar dan gaya Jepang. Bukan prioritas (kita FREE only).

### 5f. Beach/Island Asset Pack — maki66 (free teaser)
- **URL:** https://maki66.itch.io/3d-low-poly-beachisland-asset-pack
- **Harga:** Free teaser ~35 aset; full pack $5.
- **Isi free teaser:** palms, **bamboo**, rocks, barrel, crate, **basic raft, dock**, boat. Full pack: multiple bamboo clusters, modular docks, wooden bridges, raft, boat with sail.
- **Format:** GLB + FBX, satu shared 256×256 gradient atlas (CC0).
- **Lisensi:** tidak terlihat jelas di snippet — cek halaman sebelum pakai.
- **Catatan:** Free teaser sudah termasuk bambu + rakit dasar — layak dicek.

### 5g. Meshy — 473+ model bambu (CC0, AI-generated)
- **URL:** https://www.meshy.ai/tags/bamboo
- **Lisensi:** CC0 (community models).
- **Catatan:** Banyak pilihan, tapi AI-generated, skala tidak real-world (~1–2 unit), triangle count cenderung tinggi, dan kualitas/gaya tidak konsisten. Hanya sebagai cadangan kalau Polyfork/codelove tidak cukup. (Sesuai memori: Meshy textured download butuh langganan — verifikasi sebelum mengandalkan.)

### 5h. Teknik "potong bambu" — TIDAK ADA kode khusus
- Tidak ditemukan repo/teknik "cutting bamboo" untuk three.js. Adegan potong = koreografi manual: bambu utuh → (kapak/gergaji bergerak + SFX) → dua potong bambu (swap model di frame tertentu) + potongan jatuh. Sama seperti teknik "pour" di cerita bajak laut: choreographed prop, bukan simulasi.

---

## 6. Road roller / walas (mesin pemadat jalan)

### 6a. Tandem Road Roller — Polyfork (Construction Site kit) ⭐
- **URL:** https://polyfork.dev/asset/tandem-road-roller-f7d8f3
- **Direct GLB:** https://polyfork.dev/cdn/tandem-road-roller-f7d8f3.glb
- **Lisensi:** Komersial OK tanpa atribusi; mesh juga CC BY 4.0.
- **Spesifikasi:** 2.426 triangles · 1 material · 2,45 × 3,1 × 3,87 m · GLB 263 KB + ES module.
- **Apa:** Tandem vibrating road roller, drum halus diameter 1,3 m (depan+belakang), warna kuning, canopy ROPS.
- **Rigged parts (berputar di porosnya):** `drum-fl`, `drum-fr`, `wheel-rl`, `wheel-rr`, `steer-hitch`, `platform` — drum depan/belakang berputar = animasi "walas menggilas jalan" tinggal putar drum + gerakkan mesin maju.
- **Kenapa pas:** Ini walas beneran (tandem roller), ringan, satu material, ada ES module R3F-ready. Paling cocok untuk cerita walas Sariman.

### 6b. Road Roller — 1DesignTool (Highway and Roadworks kit)
- **URL:** https://1designtool.com/3d/models/highway-and-roadworks-road-roller
- **Lisensi:** 1DesignTool license (gratis komersial, tanpa atribusi; dilarang jual/redistribusi file).
- **Spesifikasi:** 2.168 triangles · 36 meshes · 10 named parts · 268 KB GLB · 1,9 × 3,3 × 4,9 m · animasi baked 6 detik (`scene-motion`).
- **Apa:** Articulated tandem asphalt roller oranye, dua drum baja, tangki air, canopy + beacon amber.
- **Catatan:** Alternatif 6a yang setara (sedikit lebih ringan, 2.168 vs 2.426 tris) + animasi baked. Kekurangan: 36 materials (vs 1 material di Polyfork) = lebih banyak draw calls.

### 6c. Road Roller — vinish.dev (Construction pack, CC BY)
- **URL:** https://vinish.dev/free-3d-models/construction
- **Lisensi:** CC BY 4.0 (wajib credit, mis. di deskripsi video).
- **Spesifikasi:** Pack 15 model (excavator, bulldozer, wheel loader, dump truck, concrete mixer truck, tower crane, forklift, **road roller**, cement mixer, skip, site fence, scaffold tower, portable toilet, steel beams, hard hat). 372–30.318 tris per model, 45–868 KB, GLB/glTF/OBJ/STL, tanpa login.
- **Apa:** Tandem asphalt roller, dua drum baja, tangki air, spray bars, canopy. Clip animasi **`Roll`** (kedua drum berputar). Node terpisah: `Drum_F`, `Drum`, dll.
- **Bonus pack:** Satu pack ini juga menutup kebutuhan lain — scaffold tower, cement mixer (clip `Mix` + `Tip`), tower crane (clip `Work`), excavator (clip `Dig`), bulldozer (clip `Push`). **Satu sumber untuk hampir semua mesin konstruksi.**
- **Catatan:** Triangle count road roller-nya tidak terlihat di snippet (rentang pack 372–30.318) — cek halaman model sebelum pakai. Lisensi CC BY = butuh credit (beda dengan CC0/Polyfork yang tanpa atribusi).

### 6d. Road Roller — Mint (CC0, REALISTIS — terlalu berat)
- **URL:** https://mint.gg/free-3d-models/road-roller
- **Lisensi:** CC0 1.0
- **Spesifikasi:** 19.250 triangles · 1 mesh · 1 material · 3 tekstur · 2,1 MB GLB · gaya realistis.
- **Catatan:** Realistis + 19k tris + 2,1 MB — tidak cocok untuk gaya low-poly kita. Hanya dicatat untuk kelengkapan.

---

## 7. Model GLB low-poly gratis — tabel ringkas

| Model | Sumber | URL | Lisensi | Triangles | Ukuran file | Animasi / rig |
|---|---|---|---|---|---|---|
| Windmill Pump (kincir pompa) | Polyfork | https://polyfork.dev/asset/windmill-pump-2993a4 | Komersial OK; mesh CC BY 4.0 | 710 | 85 KB | head, wheel, tail berputar |
| Spinning Wind Mills (kincir menara) | 1DesignTool | http://1designtool.com/3d/models/cloud-kingdom-spinning-wind-mills | 1DesignTool license | 1.948 | 195 KB | scene-motion 8s (rotor+fantail) |
| Wind Turbine (modern) | 3DAssets.dev | https://3dassets.dev/assets/pixel-modern-farm-wind-turbine-68e5cf84 | CC0 | 232 | — | spin |
| Timber House Small (rumah kayu) | 3DAssets.dev | https://3dassets.dev/assets/medieval-mmo-starter-realm-timber-house-small-25223f49 | CC0 | ~2.600 | — | open/close (pintu) |
| Cube House Module | Polyfork | https://polyfork.dev/asset/cube-house-module-a9b8e8 | Komersial OK; mesh CC BY 4.0 | 1.328 | 153 KB | pintu + shutters |
| Crossing Keeper's Cottage | Polyfork | https://polyfork.dev/asset/crossing-keeper-s-cottage-de49a4?edition=hd | Komersial OK | 2.065 | — | — |
| Monkey Bridge (jembatan bambu) | 1DesignTool | https://1designtool.com/3d/models/river-delta-monkey-bridge | 1DesignTool license | 3.648 | 266 KB | statis |
| Bridge (Mini Forest) | models.codelove.in | https://models.codelove.in/models/mini-forest-bridge/ | CC0 | 372 | 14 KB | statis |
| Bamboo Stalk | Polyfork | https://polyfork.dev/asset/bamboo-stalk-e4d362 | Komersial OK; mesh CC BY 4.0 | 434 | 53 KB | statis |
| Bamboo Grove Clump | Polyfork | https://polyfork.dev/asset/bamboo-grove-clump-7c747d?edition=hd | Komersial OK; mesh CC BY 4.0 | 833 | — | culm-top-01..12 |
| Crops Bamboo Stage B | models.codelove.in | https://models.codelove.in/models/nature-kit-crops-bamboo-stage-b/ | CC0 | 564 | 11 KB | statis |
| Raft (log raft) | 1DesignTool | https://1designtool.com/3d/models/cave-system-raft | 1DesignTool license | 2.310 | 261 KB | scene-motion 6s |
| Hammer (88 tris!) | 3DAssets.dev | https://3dassets.dev/assets/wipe-day-survival-island-hammer-bd648943 | CC0 | 88 | — | statis |
| Low-Poly Camp Axe | Mint | https://mint.gg/free-3d-models/category/tools | CC0 | 236 | 16 KB | statis |
| Cross-Pein Hammer | Mint | https://mint.gg/free-3d-models/category/tools | CC0 | 2.124 | 246 KB | statis |
| Battered Sledgehammer | Mint | https://mint.gg/free-3d-models/category/tools | CC0 | 2.596 | 285 KB | statis |
| Rustic Wood Axe | Mint | https://mint.gg/free-3d-models/category/tools | CC0 | 2.218 | 400 KB | statis |
| Tandem Road Roller | Polyfork | https://polyfork.dev/asset/tandem-road-roller-f7d8f3 | Komersial OK; mesh CC BY 4.0 | 2.426 | 263 KB | drum-fl/fr, wheel-rl/rr, steer-hitch |
| Road Roller | 1DesignTool | https://1designtool.com/3d/models/highway-and-roadworks-road-roller | 1DesignTool license | 2.168 | 268 KB | scene-motion 6s |
| Road Roller (+14 mesin lain) | vinish.dev | https://vinish.dev/free-3d-models/construction | CC BY 4.0 | 372–30.318 | 45–868 KB | Roll (+Dig/Push/Mix/Tip/Work/Lift) |
| Cement Bag | Poly Haven via Mixos | https://www.mixos.io/free-models/props/cement_bag | CC0 | 844 | 1,4 MB | statis |
| Cement Bag (realistis) | Mint | https://mint.gg/free-3d-models/cement-bag | CC0 | 18.886 | 1,4 MB | statis |
| Facing Brick Pack (bata di palet) | 3DAssets.dev | https://3dassets.dev/assets?page=627 | CC0 | ~3.100 | — | statis |
| Concrete Block Pack | 3DAssets.dev | https://3dassets.dev/assets?page=627 | CC0 | — | — | statis |
| Roof Tile Pack | 3DAssets.dev | https://3dassets.dev/assets?page=627 | CC0 | — | — | statis |
| Plaster Bag Half Pallet | 3DAssets.dev | https://3dassets.dev/assets?page=627 | CC0 | — | — | statis |
| Scaffold Bay | Polyfork | https://polyfork.dev/asset/scaffold-bay-4e051b?edition=hd | Komersial OK | 1.692 | 4,5 MB (HD) | detachable materials |
| Scaffold Camera Platform | Polyfork | https://polyfork.dev/asset/scaffold-camera-platform-b6702c | Komersial OK; mesh CC BY 4.0 | 1.608 | 203 KB | — |
| Scaffold Material Stack | Polyfork | https://polyfork.dev/asset/scaffold-material-stack-836dd2 | Komersial OK; mesh CC BY 4.0 | 782 | 88 KB | — |
| Tower Crane Mast | Polyfork | https://polyfork.dev/asset/tower-crane-mast-1784a3 | Komersial OK; mesh CC BY 4.0 | 1.242 | 133 KB | — |
| Construction props (15 aset: cement bag stack, ladder, sawhorse, scaffold, dll) | Cenji (itch.io) | https://cenjiyt.itch.io/low-poly-urban-street-props-mega-pack-120-free-assets | Cenji Asset License (personal+komersial OK) | 103.748 total utk 120 aset | — | statis |
| KayKit Tools (45+ perkakas) | KayKit (itch.io) | https://kaylousberg.itch.io/rpg-tools-bits | CC0 | — | — | +28 tool animations (karakter) |

**Catatan tabel:**
- "—" = tidak terlihat di hasil pencarian, cek halaman asset.
- **Saw (gergaji) low-poly ringan: TIDAK DITEMUKAN.** Yang ada: Hand Saw Mint 19.906 tris (realistis, berat), Coping Saw 19.138, Hacksaw 19.946, Circular Saw 18.568 — semua ~19k tris. Gergaji harus dibuat sendiri dari box/cylinder (gagang + blade bergerigi) atau pakai Circular Saw Blade Mint (128 tris, 12 KB — hanya blade).
- **Ladder (tangga) standalone: TIDAK DITEMUKAN sebagai model sendiri.** Yang ada: tangga sebagai bagian dari Scaffold Camera Platform Polyfork (ladder up one bay), Tower Crane Mast (internal ladder), dan Folded/Stepladder di pack Cenji (15 construction assets). Kalau butuh tangga lepas, buat dari 2 tiang + anak tangga (box) — trivial.
- **Paku (nails): TIDAK DITEMUKAN sebagai model.** Terlalu kecil untuk jadi model sendiri — buat dari cylinder kecil, atau jangan dimodelkan (tunjukkan palu memukul + SFX saja).
- **Bata lepas (single brick): TIDAK DITEMUKAN sebagai model sendiri.** Yang ada: Facing Brick Pack (3DAssets, bata di palet, ~3,1k tris), Concrete Block Pack, brick stacks di pack Talegates (berbayar, Unreal). Bata lepas = box dengan warna bata — trivial, tidak butuh model.
- **Cement Bag Poly Haven (844 tris, 1,4 MB):** tris kecil tapi file 1,4 MB karena tekstur PBR embedded — berat file, bukan berat geometri. Versi Mint 18.886 tris juga 1,4 MB. Untuk gaya low-poly kita, karung semen lebih baik dibuat dari box/lathe sederhana dengan warna abu-abu, bukan model realistis bertekstur.

---

## 8. Sumber katalog (tempat cari lagi nanti)

| Katalog | URL | Lisensi umum | Catatan |
|---|---|---|---|
| Polyfork | https://polyfork.dev | Komersial OK, tanpa atribusi; mesh CC BY 4.0 | **Sumber utama.** Kit "Construction Site" (62 parts) + "Frontier Town" + "Medieval Japan". GLB + ES module R3F-ready, 1 material, vertex colors (tanpa tekstur = ringan di swangle). API: `https://polyfork.dev/api/assets/<slug>`, CDN: `https://polyfork.dev/cdn/<slug>.glb`. Hati-hati: beberapa halaman default menampilkan edisi HD (Pro) — pastikan ambil edisi low-poly gratis. |
| 1DesignTool | https://1designtool.com/3d/models | 1DesignTool license (gratis komersial, tanpa atribusi; dilarang jual/redistribusi file) | Model animasi baked (scene-motion clips). Banyak kit tematik (River Delta, Highway and Roadworks, Cloud Kingdom). |
| 3DAssets.dev | https://3dassets.dev | **CC0 semua** | 22.849+ model GLB. CDN permanen `https://cdn.3dassets.dev/assets/<id>/v1/model.glb`, CORS-enabled. Koleksi "Hardware Store and DIY Warehouse" = gudang material bangunan (brick pack, block pack, roof tile pack, plaster bag). |
| Mint | https://mint.gg/free-3d-models | **CC0 semua** | Katalog besar (tools, construction, dll) tapi mayoritas REALISTIS ~19k tris — filter yang < 3.500 tris saja. Ada CSV per kategori untuk bandingkan tris/size. |
| models.codelove.in | https://models.codelove.in | CC0 | Nature Kit (329 model) + Mini Forest (22 model). Kecil & ringan (11–14 KB). |
| vinish.dev | https://vinish.dev/free-3d-models/construction | CC BY 4.0 (wajib credit) | 15 mesin konstruksi + clip animasi (Roll/Dig/Push/Mix/Tip/Work/Lift). |
| Avramania (itch.io) | https://avramania.itch.io/props-tools-fencing | Free edition CC0 | Tools + fencing satu palette. |
| KayKit (itch.io) | https://kaylousberg.itch.io/rpg-tools-bits | CC0 | Tools + 28 tool animations (karakter). |
| Cenji (itch.io) | https://cenjiyt.itch.io/low-poly-urban-street-props-mega-pack-120-free-assets | Cenji Asset License | 120 props, 15 construction assets (cement bag stack, ladder, sawhorse, scaffold...). |
| rock-lab (GitHub) | https://github.com/smithmw7/rock-lab | unknown (cek repo) | Procedural asset studio: 84 objek termasuk tools & modular architecture; composite tools (hammer heads, hatchet); wood grain; spline paths dengan bricks/cobbles/planks. Bukan konstruksi, tapi teknik proseduralnya relevan. |

---

## 9. Gaps — yang JUJUR tidak ditemukan (jangan dipaksakan)

1. **Animasi memalu / menggergaji / memaku siap pakai untuk three.js/R3F** — tidak ada. Satu-satunya jejak: 28 tool animations KayKit (rig karakter game, belum tentu cocok dengan rig Styx) dan skill `3d-construction-sequence` (isi belum dibuka). Jalur kita: tambah action baru di `rig.tsx` (seperti 8 action 2026-12-08) + prop palu/gergaji di tangan.
2. **"Bangun kincir dari barang bekas" (tahap-demi-tahap)** — tidak ada repo khusus. Model kincir jadi ada (3a–3d); tahap perakitan = koreografi manual dengan timeline 0–1 (teknik 1a).
3. **Rakit bambu murni (bamboo raft) gratis** — tidak ditemukan. Yang ada rakit kayu (5d) dan rakit bambu berbayar (5e, €2,50). Solusi: rakit dari batang Bamboo Stalk (5a) yang disusun + diikat (cylinder + torus/ikatan tali), atau pakai log raft 1DesignTool dengan material diganti.
4. **Gergaji low-poly ringan, tangga lepas, paku, bata lepas** — tidak ada sebagai model standalone. Semua ini trivial geometry (box/cylinder) — buat sendiri di kode set, jangan buang waktu mencari.
5. **Jembatan bambu yang "dibangun" (animasi konstruksi jembatan)** — hanya model jadi (Monkey Bridge). Tahap pembangunan = tampilkan tiang → pasang deck → pasang handrail satu per satu (timeline 0–1).
6. **Kincir air (waterwheel) / pompa hydram** — tidak dicari dalam tugas ini (masuk kategori air, bukan bangunan). Kalau butuh nanti, cari terpisah.
7. **Rumah kampung Indonesia spesifik (rumah panggung, rumah joglo, atap limasan)** — tidak ditemukan. Model rumah yang ada bergaya medieval/barat (Timber House Small, Cube House) atau generik. Rumah kampung tetap harus code-built di Styx (sesuai KODE SET RULE: tiap cerita kode set baru).
8. **Verifikasi live: BELUM ADA.** Semua angka (triangles, KB, lisensi) dari snippet hasil pencarian. Sebelum dipakai di produksi: download GLB → cek di `glb_model_intake_check` skill → test render 1 still di Styx → cek lisensi di halaman asset.

---

## 10. Rekomendasi pemakaian per cerita (yang sudah menunggu)

- **Kincir angin William Kamkwamba (APPROVED, stills 12/12 sudah ada):** Windmill Pump Polyfork (3a) untuk kincir jadi; tahap "dari barang bekas" pakai timeline 0–1 (1a) — tunjukkan dinamo sepeda bekas, bilah dari drum bekas, menara dari tiang kayu.
- **Walas Sariman (menunggu approval):** Tandem Road Roller Polyfork (6a) — drum berputar + gerak maju; atau vinish.dev (6c) kalau butuh satu pack mesin lengkap (tapi ingat CC BY = wajib credit).
- **Jembatan bambu (ide masa depan):** Monkey Bridge 1DesignTool (2a) — paling autentik; bangun bertahap: tiang → deck → handrail.
- **Bangun rumah (ide masa depan):** Teknik clipping-plane + cap mesh (1b/1c) + timeline 0–1 (1a) di atas geometri rumah code-built sendiri. Model Timber House Small (CC0) hanya sebagai referensi bentuk, bukan dipakai langsung (gaya medieval).
- **Kolam bambu / kerja bambu:** Bamboo Stalk Polyfork (5a) sebagai bahan dasar segala konstruksi bambu; potong bambu = swap model + SFX (5h).
