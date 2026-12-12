# Mesin / Inventions — kode & model GRATIS untuk video stickman

Riset: 2026-12-10. Research only — tidak ada scene code yang ditulis.
Konteks: kit Styx (Remotion + Three.js, render headless Chromium `--gl=swangle`, software GL).
**WebGPU-only = TIDAK BISA dipakai.** Semua temuan di bawah ini WebGL/three.js biasa, kecuali
disebut lain. Semua temuan berbasis snippet hasil search — **belum diverifikasi live**
(download + render test masih perlu dilakukan sebelum dipakai di cerita).
Lisensi dicatat hanya bila terlihat di hasil search; "unknown" = verifikasi dulu sebelum pakai.

---

## 1. Robot Arm (lengan robot)

### 1.1 HvKOkla/RoboControl-3D — PALING BERGUNA untuk kode
- URL: https://github.com/HvKOkla/RoboControl-3D
- Lisensi: **Apache-2.0** | ★ 7 (kecil, tapi fokus)
- Apa: simulator lengan robot 3D di browser, Three.js, dengan **custom inverse kinematics
  (IK) solver** buatan sendiri + kontrol real-time.
- Yang berguna: solver IK-nya (cara menghitung sudut joint supaya ujung lengan mencapai
  target — persis yang dibutuhkan adegan "lengan robot meraih/megang barang"). Baca file
  solver/kinematikanya, port logika sudut joint ke `interpolate()` per frame di Remotion
  (bukan real-time interaktif).
- Status: snippet-based, unverified.

### 1.2 IacopomC/robot_arm_three_js
- URL: https://github.com/IacopomC/robot_arm_three_js
- Lisensi: unknown (tidak terlihat di hasil search) | ★ 17
- Apa: lengan robot 3 DOF (3 derajat kebebasan) murni Three.js.
- Yang berguna: struktur hierarki joint paling sederhana (base → shoulder → elbow →
  gripper, masing-masing `THREE.Group` bersarang, rotasi per joint). Pola ini yang paling
  gampang ditiru untuk lengan robot dari barang bekas: tiap segmen = grup, putar
  `group.rotation` per frame.
- Status: snippet-based, unverified.

### 1.3 A-HSien/RobotArmControl
- URL: https://github.com/A-HSien/RobotArmControl
- Lisensi: **MIT** | ★ 7
- Apa: animasi lengan robot dengan Three.js.
- Yang berguna: contoh animasi joint keyframe di Three.js.
- Status: snippet-based, unverified.

### 1.4 SumairaSafeer/4-dof-robotic-arm-simulation
- URL: https://github.com/SumairaSafeer/4-dof-robotic-arm-simulation
- Lisensi: **MIT** | ★ 2
- Apa: simulasi lengan robot 4-DOF lengkap: forward & inverse kinematics analitik +
  simulasi pick-and-place penuh.
- Yang berguna: **pick-and-place** = urutan gerak "mendekat → jepit → angkat → pindah →
  lepas". Ini storyboard siap pakai untuk adegan robot mengambil barang. Rumus FK/IK
  analitiknya lebih gampang di-port ke Remotion daripada solver iteratif.
- Status: snippet-based, unverified.

### 1.5 Lyh355016875-ui/Robot-Arm-Simulator
- URL: https://github.com/lyh355016875-ui/Robot-Arm-Simulator
- Lisensi: **MIT** | ★ 6
- Apa: simulator lengan 6-axis Three.js, FK + IK, kontrol joint, auto-grab, feedback
  pose ujung lengan. (Deskripsi berbahasa Mandarin.)
- Yang berguna: referensi 6-axis + auto-grab.
- Status: snippet-based, unverified.

### 1.6 Pola umum (dari semua repo di atas — BUKAN satu repo spesifik)
- Lengan robot = `THREE.Group` bersarang per joint; tiap joint diputar di satu sumbu.
- Gerakan "grab" = dua jari gripper (dua box kecil) yang jaraknya di-`interpolate`
  menutup/membuka + lengan bergerak ke target via IK atau keyframe sudut manual.
- Untuk video (bukan interaktif): JANGAN bawa solver IK real-time — bake sudut joint
  jadi keyframe `interpolate()` per frame, jauh lebih stabil di render headless.

### 1.7 three-ik — TIDAK TERVERIFIKASI
- Library IK three.js yang dikenal (`jsantell/three-ik`, MIT menurut ingatan) **tidak
  berhasil dikonfirmasi** lewat GitHub API saat riset ini (repo tidak ditemukan di nama
  itu). Jangan pakai sebelum dicek ulang manual. Repo 1.1/1.4 di atas sudah cukup sebagai
  ganti.

---

## 2. Scrap Robot (robot raksasa dari barang bekas, berjalan)

**Hasil: TIDAK ADA repo kode yang berguna ditemukan.** Search GitHub
("scrap robot three.js", "junkbot", "robot walking procedural three") mengembalikan
nol hasil relevan. Yang ada hanya library IK Python/C++ (MuJoCo, HybrIK, ikpy — bukan
untuk Three.js video) dan tidak ada teknik jalan robot prosedural untuk three.js.

Yang BISA dipakai sebagai gantinya (model + teknik umum):
- **Model robot animasi siap pakai — lihat §7.2/7.3** (Quaternius LowPoly Robot,
  RobotExpressive). Robot "barang bekas" = ambil model robot low-poly lalu ganti
  material/warna jadi karat + tempel part scrap (pipa Kenney, gear) di badannya.
- **Teknik jalan:** tidak ada kode khusus robot — pakai pola jalan prosedural generik:
  kaki = dua grup berayun berlawanan (`rotation.x = sin(t) * amp`), badan bobbing
  naik-turun kecil tiap langkah, lengan ayun berlawanan. Sama seperti jalan stickman,
  hanya amplitudo lebih berat/lambat + suara langkah berat (SFX).
- **Gap jujur:** tidak ada contoh "robot raksasa dari scrap berjalan" yang siap tiru.
  Ini harus dibangun sebagai koreografi prop (seperti adegan tuang di cerita bajak laut).

---

## 3. Solar Panels / Bagan Surya (platform surya di atas air)

### 3.1 Model panel surya — 3DAssets.dev (CC0, PALING DIREKOMENDASIKAN)
Semua model di 3dassets.dev berlisensi **CC0 1.0**, GLB self-contained, CDN CORS-enabled,
load langsung pakai `GLTFLoader`. Semua statis (tidak ada animasi) — panel miring
("tilting to the sun") harus dianimasikan sendiri dengan memutar grup panel.

| Model | URL halaman | GLB langsung | Segitiga | Ukuran |
|---|---|---|---|---|
| Solar Panel Module (1 modul di rangka baja, miring 28°, bisa diulang jadi barisan) | https://3dassets.dev/assets/wind-and-solar-energy-farm-solar-panel-module-ed99eea5 | https://cdn.3dassets.dev/assets/34057/v1/model.glb | 288 | 2,1 × 1,35 × 1,24 m |
| Solar Panel Array (3 baris panel + inverter, miring 24° tetap) | https://3dassets.dev/assets/pixel-modern-farm-solar-panel-array-c21389c9 | https://cdn.3dassets.dev/assets/29107/v1/model.glb | 468 | 8,9 × 2,1 × 7,8 m |
| Solar Panel Array, 4 modul (frame miring 22° tetap + string box) | https://3dassets.dev/assets/radio-telescope-array-and-field-station-solar-panel-ar-b016197d | https://cdn.3dassets.dev/assets/37632/v1/model.glb | 192 | 6,2 × 1,86 × 3,0 m |

- Yang berguna: **Solar Panel Module (288 tris)** paling cocok untuk bagan surya — satu
  modul kecil, bisa di-clone jadi barisan di atas rakit/bagan. Panel miring ke matahari =
  putar `group.rotation.x` mengikuti posisi matahari per shot (bukan tracking real-time).
- Status: snippet-based, unverified (angka dari halaman hasil search).

### 3.2 Polyfork — Solar Array Rack & Roof solar array
- Solar Array Rack: https://polyfork.dev/asset/solar-array-rack-789c93?edition=hd —
  rak panel 4 m, 510 tris (versi low-poly gratis), GLB 1,6 MB (versi HD berbayar/Pro).
  Lisensi: commercial use OK, no attribution (bukan CC0 — "no reselling raw assets").
  Ada ES module `createAsset()` yang return `THREE.Group` siap pakai + named parts.
- Roof solar array: https://polyfork.dev/asset/roof-solar-array-c4b996?edition=hd —
  modul panel 4×4 m, 726 tris, GLB + ES module gratis, commercial use OK.
- Catatan: Polyfork = sumber yang SAMA dengan Pirate Galleon GLB (dipakai di cerita
  bajak laut) — pola pakainya sudah dikenal: GLB via `GLTFLoader` atau `.mjs`.
- Status: snippet-based, unverified.

### 3.3 Kenney City Kit (Industrial) v2.0 — ada aset solar + wind
- Sumber: https://kenney.nl/assets/city-kit-industrial (cek via
  https://neonroof.com/software/game-assets/kenney-city-kit-industrial)
- Lisensi: **CC0** | ZIP 4,81 MB, format FBX + GLB/glTF + OBJ + tekstur PNG.
- Apa: kit bangunan industri; **v2.0 menambah aset solar dan wind energy**.
- Yang berguna: panel surya gaya Kenney (kotak-kotak, cocok dengan gaya low-poly
  Styx) + bangunan pendukung bagan/dermaga.
- Status: snippet-based, unverified (isi persis aset solar di ZIP belum dicek).

### 3.4 GAP: platform surya di atas air (bagan)
- **Tidak ditemukan** model "bagan surya" / platform panel surya di atas air yang
  siap pakai, dan tidak ada kode "panel mengikuti matahari" khusus three.js.
- Solusi realistis: rakit/bagan = kode sendiri (papan + drum/pelampung, seperti
  rakit di cerita bajak laut) + modul panel §3.1 di atasnya + animasi miring manual
  (`rotation.x` per shot). Air = teknik ombak yang sudah ada (ShengyuStudio waveH,
  lihat riset bajak laut).

---

## 4. Rope Puller (mesin penarik tali, gulung tali, tarik jaring/perahu)

**Hasil: TIDAK ADA repo/kode mesin penarik tali (winch) untuk three.js ditemukan.**
Search GitHub "winch OR rope three.js" hanya mengembalikan repo game Three.js umum
(mint-playground, natural-disasters, threejs-water) — tidak ada yang tentang winch.

Yang DITEMUKAN — teknik tali yang bisa dipakai untuk adegan tarik-menarik:

### 4.1 Tali menggantung (catenary) — efoltyn/gta6 (commit 24a50a4)
- URL: https://github.com/efoltyn/gta6/commit/24a50a4d1484961e88dd826294843c8ad893241f
- Lisensi: unknown (repo game, cek sebelum pakai).
- Apa: solver catenary port tangan dari algoritma dulnan/catenary-curve — Newton-Raphson
  kecil, tanpa library. Fungsi `solveCatenary(dx, dy, sag)` → `{a, offsetX, offsetY}`,
  lalu `catenaryPoints(A, B, sag, nPts)` → array `THREE.Vector3`, dibake ke
  `TubeGeometry`. Komentar kodenya menjelaskan: tali statis di-bake sekali (nol
  runtime cost) vs tali verlet per-frame.
- Yang berguna: **tali yang kendor/menggantung realistis** antara dua titik (misal tali
  dari mesin penarik ke jaring/perahu). Untuk video: bake sekali per shot, sag
  di-`interpolate` saat tali menegang (sag mengecil = tali ketarik kencang).
- Status: snippet-based, unverified.

### 4.2 Tali animasi (AnimatedTubeGeometry) — Alessandro Stefanini
- URL: https://alessandrostefanini.it/2021/12/24/knots-three-js/
- Lisensi: unknown (artikel blog).
- Apa: tutorial tali di Three.js — `TubeGeometry` di sepanjang `CatmullRomCurve3`,
  lalu `AnimatedTubeGeometry` / `BufferedAnimatedTubeGeometry` custom: method
  `updatePath()` menghitung ulang posisi vertex TANPA instantiate ulang geometri
  (buffer dipakai ulang, performant). Dipakai untuk animasi simpul tali.
- Yang berguna: pola **tali yang berubah bentuk per frame** (tali ditarik, simpul
  mengetat). Untuk Remotion: tiap frame, update titik-titik kurva (ujung tali ikut
  tangan/jaring) lalu `updatePath()`.
- Status: snippet-based, unverified.

### 4.3 Pola winch/gulung tali (rekomendasi dari teknik di atas — BUKAN repo)
- Gulungan tali = `TorusGeometry` bertumpuk / silinder + tali melilit (spiral
  `CatmullRomCurve3` mengelilingi drum) — tidak ada repo yang ditemukan, ini
  koreografi yang harus dibuat sendiri.
- Gerakan "menarik": drum berputar (`rotation.z +=`), tali lurus antara drum dan beban
  memendek (jarak titik A–B di-`interpolate`), beban (jaring/perahu) bergerak mendekat,
  tali kendor (sag besar, §4.1) → tali tegang (sag ~0) saat beban mulai bergerak.
- **Gap jujur:** tidak ada model winch GLB gratis yang ketemu; mesin penarik harus
  dibangun dari part Kenney (drum = silinder, rangka = box, gear §7.5) atau kode
  prosedural sendiri.

---

## 5. Flying Machine (mesin terbang buatan sendiri — mekanisme, propeller, takeoff)

Catatan: pesawat utuh sudah diriset terpisah. Di sini fokus mekanisme terbang.

### 5.1 Propeller GLB gratis (CC0)
| Model | URL | Segitiga | Ukuran file | Catatan |
|---|---|---|---|---|
| Airplane Propeller (Mint) | https://mint.gg/free-3d-models/airplane-propeller | 19.822 | 1,5 MB | Realistis, 1 mesh, 3 tekstur. Terlalu berat/detail untuk gaya kartun — cocoknya di-scale kecil / jauh. |
| Aircraft propeller 3-blade + spinner (Innerscene) | https://www.innerscene.com/tools/library/3d-parts/aircraft-propeller-3-blade-constant-speed-with-spinner-0f1a4d6f | ? | ? | **Tiap blade node terpisah** (spinner, hub, tiap blade node sendiri) — paling berguna: blade bisa diputar/ditekuk sendiri. CC0. |
| Light-aircraft propeller 2-blade kayu 1,8 m (Innerscene) | https://www.innerscene.com/tools/library/3d-parts/light-aircraft-propeller-2-blade-fixed-pitch-wood-1-8-m-33f76616 | ? | ? | Kayu vernis, cocok untuk mesin terbang buatan sendiri dari kayu/bambu. CC0. |

- Teknik putar propeller (umum, bukan repo): propeller = grup, `group.rotation.z +=
  speed * dt` per frame; saat "mesin hidup" speed naik bertahap + tambah disc
  transparan (lingkaran blur) sebagai efek blur putaran. Mint sendiri mengonfirmasi
  propeller mereka statis — "spinning rotor needs a separate animation".
- Status: snippet-based, unverified (angka Mint dari halaman hasil search).

### 5.2 GAP: mekanisme terbang / takeoff buatan sendiri
- **Tidak ditemukan** repo three.js tentang homemade flying machine, takeoff sequence,
  atau mekanisme sayap mengepak.
- Yang bisa dipakai: pola umum Remotion — takeoff = `interpolate` posisi Y + rotasi
  pitch sedikit ke atas + propeller speed naik + debu/asap di roda (partikel). Sayap
  mengepak (kalau mesin terbang ala burung) = dua grup sayap `rotation.z = sin(t)`.
- Model pesawat low-poly CC0 ada di Mint (mis. "Low Poly Propeller Plane",
  19.024 tris, 1,3 MB — https://mint.gg/free-3d-models/category/aircraft), tapi
  semua model Mint ~19k tris (gaya realistis, berat untuk gaya kartun Styx).
- **Gap jujur:** tidak ada kode takeoff/mekanisme siap tiru; ini koreografi manual.

---

## 6. Waterwheel (kincir air bambu)

### 6.1 Polyfork — Stream Water Wheel — PALING BERGUNA
- URL: https://polyfork.dev/asset/stream-water-wheel-ea2d68
- Harga: **gratis** (low-poly), GLB 82 KB + ES module, no signup.
- Lisensi: mesh CC BY 4.0 (share/resell dengan credit); commercial use OK, no
  attribution untuk pemakaian di game/render (baca halaman saat download — dua
  pernyataan lisensi di halaman itu sedikit berbeda).
- Spek: **712 segitiga, 1 material**, 4 × 3,47 × 2,5 m. Kincir kayu undershot 3 m,
  papan dayung, as pendek, talang air di satu sisi.
- Yang berguna: **kincir dimodelkan sebagai ring terpisah yang bisa berputar**
  (`gltf.scene.getObjectByName('wheel')` / named part `wheel` di ES module) —
  putar `wheel.rotation` per frame = kincir berputar. Ada `createAsset()` ES module
  yang return `THREE.Group` siap pakai + R3F `<primitive>`.
- Status: snippet-based, unverified.

### 6.2 1DesignTool — Water wheel (River Delta) — BAMBU, PALING COCOK GAYA
- URL: https://1designtool.com/3d/models/river-delta-water-wheel
- Lisensi: 1DesignTool library license — free commercial use, no attribution;
  **tidak boleh re-sell/re-distribusi file sendiri atau dalam model pack**.
- Spek: **2.240 segitiga, 17 mesh, 6 named parts, GLB 184 KB**, 5,4 × 4,3 × 4,8 m.
  **Animasi baked 8 detik `scene-motion` (loop)** — kincir berputar + air?
- Apa: kincir air irigasi **bambu** ala delta Mekong: rim bambu, jari-jari kayu gelap,
  dayung anyaman tercelup air, tabung bambu pengangkat, trestle A-frame, talang bambu.
  Ini persis "kincir air bambu di sungai" yang dibutuhkan cerita Harianto.
- Yang berguna: model bambu + animasi putar bawaan (play via glTF animation mixer /
  `useAnimations` di R3F). Tabung pengangkat = visual "air terangkat" sudah termasuk.
- Status: snippet-based, unverified.

### 6.3 3DAssets.dev — Waterwheel Generator & Overshot Bucket Waterwheel (CC0)
- Waterwheel Generator (Off-Grid Power): 440 tris, 0,84 × 0,82 × 0,50 m — kecil,
  kincir + generator (cocok untuk kincir pembangkit listrik mini).
  Cari di: https://3dassets.dev/assets?sort=newest&style=low-poly&page=167
- Overshot Bucket Waterwheel (Medieval Watermill): 39,6k tris — TERLALU BERAT,
  jangan pakai (hanya dicatat supaya tidak dipilih).
- Lisensi: **CC0** (semua model 3dassets.dev).
- Status: snippet-based, unverified.

### 6.4 Summer Engine — Water-powered sawmill (CC0)
- URL: https://www.summerengine.com/asset-store/library-sawmill
- Lisensi: **CC0 1.0**
- Apa: gudang penggergajian kayu di atas batu + kincir air samping; **satu clip
  animasi memutar kincir**. Footprint 11,1 × 8,92 m, tinggi 9,29 m.
- Yang berguna: kalau cerita butuh bangunan + kincir sekaligus (bukan kincir saja).
- Status: snippet-based, unverified.

### 6.5 Teknik putar kincir (umum)
- Kincir = grup, `rotation` pada sumbu as per frame, kecepatan konstan (air
  mengalir = putaran stabil, bukan akselerasi). Air terangkat: tabung/ember di rim
  + partikel/tube air menetes di titik atas — koreografi manual, tidak ada repo.

---

## 7. Free low-poly GLB models (katalog)

### 7.1 Sumber model TERBAIK (katalog besar, CC0)
| Sumber | URL | Lisensi | Isi relevan |
|---|---|---|---|
| **Kenney** (semua kit) | https://kenney.nl/assets (khusus: https://kenney.nl/assets/factory-kit) | **CC0** | Factory Kit (143 model): `robot-arm-a.glb`, `robot-arm-b.glb`, `cog-b.glb` (gear), `machine.glb`, `conveyor-long.glb`, `lever-single.glb`, `crane-magnet.glb`, pipa, hopper, screen. City Kit Industrial v2.0: aset solar + wind. Format FBX/GLB/OBJ + PNG. ZIP Factory Kit 4,3 MB. |
| **3DAssets.dev** | https://3dassets.dev | **CC0** | 4.381+ model GLB, CDN permanen + CORS, load langsung `GLTFLoader`. Panel surya (§3.1), waterwheel generator (§6.3), charge controller, micro wind turbine. |
| **Polyfork** | https://polyfork.dev | Commercial use OK, no attribution; mesh CC BY 4.0 | Water wheel (§6.1), solar rack (§3.2), Pirate Galleon (sudah dipakai). GLB + ES module `createAsset()`. Low-poly gratis, HD berbayar Pro. |
| **1DesignTool** | https://1designtool.com/3d/models | Library license (free commercial, no attribution; no resale file/pack) | 2.361 model low-poly, banyak BERANIMASI (baked 8 s clip). Robot arm (§7.4), water wheel bambu (§6.2), welding arms. |
| **Mint** | https://mint.gg/free-3d-models | **CC0** | 7.553 model realistis (bukan low-poly kartun — ~19k tris per model). Robot, propeller, pesawat. Cocok untuk close-up detail, bukan gaya Styx. |
| **Quaternius** | https://quaternius.com/packs / https://quaternius.itch.io | **CC0** (pack gratis; cek tiap halaman pack) | Robot animasi, Sci-Fi Essentials Kit, Animated Mech, Universal Animation Library (120+ animasi humanoid). Format: glTF di pack baru, FBX/OBJ di pack lama (convert ke GLB dulu via Blender). |
| **Khronos glTF-Sample-Models** | https://github.com/KhronosGroup/glTF-Sample-Models | **CC0** | Model sampel glTF resmi (dipakai three.js). |

### 7.2 Robot (utuh, animasi)
- **Quaternius LowPoly Robot** — https://quaternius.itch.io/lowpoly-robot — **CC0** —
  robot animasi 14 animasi: idle, jump, dance, punch, run, death, sitting, standing,
  thumbs up, wave, yes, no. Format FBX/OBJ/Blend (BUKAN GLB langsung — convert via
  Blender: Import → Export glTF Binary). Paling cocok untuk "robot jadi" yang bisa
  jalan/lompat/lambai.
- **RobotExpressive (Khronos / three.js)** — file `RobotExpressive.glb` (464 KB) di
  https://github.com/mrdoob/three.js/tree/dev/examples/models/gltf/RobotExpressive —
  **CC0** — robot ekspresif dengan banyak animasi bawaan (wave, dance, jump, dll),
  sampel resmi three.js. Sudah GLB, langsung load. **Terverifikasi ada filenya**
  (cek isi folder via GitHub API 2026-12-10).
- **Mint Low Poly Robot** — https://mint.gg/free-3d-models/low-poly-robot — **CC0** —
  19.824 tris, 1,4 MB, 1 mesh, 1 material, 3 tekstur, 1,9 m. STATIS (no skeleton,
  no animasi). Terlalu tinggi-tris untuk gaya kartun; hanya kalau butuh robot
  ramping detail.

### 7.3 Robot arm (model)
| Model | URL | Lisensi | Segitiga | File | Animasi |
|---|---|---|---|---|---|
| Robot Arm B (Kenney Factory Kit) | https://models.codelove.in/models/factory-kit-robot-arm-b/ | **CC0** | 420 | 23 KB | statis |
| Robot Arm A (Kenney Factory Kit) | https://kenney.nl/assets/factory-kit (file `robot-arm-a.glb` di ZIP) | **CC0** | ~420 | di ZIP 4,3 MB | statis |
| Arm units (1DesignTool Robot Factory) | https://1designtool.com/3d/models/robot-factory-arm-units | Library license | 1.068 (27 mesh, 7 named parts) | 66 KB | statis, pose kerja tetap — "to animate, split parts / re-pivot" |
| Robotic arm (1DesignTool Orbital Shipyard) | https://1designtool.com/3d/models/orbital-shipyard-robotic-arm | Library license | 1.524 (28 mesh, 22 named parts) | 248 KB | baked 8 s clip |
| Welding arms (1DesignTool Robot Factory) | https://1designtool.com/3d/models/robot-factory-welding-arms | Library license | 1.900 (54 mesh, 13 named parts) | 223 KB | baked 8 s `scene-motion`, loop |
| Robot Arm (Gaitkit) | https://gaitkit.com/asset/robot-arm | Free commercial, no credit; no resale / no train 3D generator | ? (0,70 × 1,8 × 1,4 m) | GLB 396 KB | **8 moving parts**, ES module `createAsset` + knobs |

- Catatan: model lengan Kenney/1DesignTool statis = "prop" bagus, tapi untuk adegan
  lengan BERGERAK, kode §1 (joint bersarang) lebih penting daripada modelnya.
  Gaitkit paling menarik untuk animasi karena 8 moving parts + module.

### 7.4 Solar panel — lihat §3.1–3.3 (3DAssets.dev CC0 192–468 tris; Polyfork; Kenney).

### 7.5 Gears / rope / scrap metal parts
- **Gear (cog): Kenney Factory Kit `cog-b.glb`** — CC0, di ZIP Factory Kit
  (https://kenney.nl/assets/factory-kit). Gear siap pakai, gaya kotak cocok Styx.
  Putar `rotation` per frame; dua gear berlawanan arah + rasio gigi = gerakan
  mesin meyakinkan.
- **Gear prosedural: Fred-Edwin/Parametric-Involute-Gear-Generator-using-Three.js**
  — https://github.com/Fred-Edwin/Parametric-Involute-Gear-Generator-using-Three.js
  — lisensi unknown, ★ 0. Generator gear involute parametrik di Three.js
  (geometri prosedural). Berguna kalau butuh gear ukuran/gigi custom; tapi Kenney
  `cog-b.glb` lebih cepat.
- **Rope (tali): TIDAK ADA model tali GLB gratis yang ketemu.** Tali = buat
  prosedural (`TubeGeometry` + `CatmullRomCurve3`, lihat §4.1–4.2). Jangan cari
  model tali — buat dari kode.
- **Scrap metal parts: TIDAK ADA kit "scrap metal" khusus.** Yang mendekati:
  Kenney Factory Kit (pipa, machine, hopper, box, structure) + Quaternius Sci-Fi
  Essentials Kit (CC0, part robot/sci-fi) + 1DesignTool Robot Factory. "Scrap" =
  kombinasikan part-part itu + material karat (warna coklat/oranye, roughness
  tinggi) + tempel acak (posisi/rotasi tidak rapi = kesan barang bekas).
- **Touhid-HZ/shooter-asset-library** — https://github.com/Touhid-HZ/shooter-asset-library/
  — 3.309 model CC0 (.glb semua) dari Kenney + Quaternius, galeri
  https://touhid-hz.github.io/shooter-asset-library/ — berguna sebagai KATALOG
  pencarian cepat (satu tempat cari part Kenney/Quaternius), bukan sumber baru.

---

## 8. Ringkasan: yang paling berguna (top picks)

1. **Kenney Factory Kit (CC0)** — https://kenney.nl/assets/factory-kit — satu ZIP
   4,3 MB berisi robot arm A+B, gear (`cog-b`), machine, conveyor, pipa, lever.
   Ini "toko part mesin" gratis untuk SEMUA cerita mesin. Unduh sekali, pakai
   berkali-kali.
2. **1DesignTool Water wheel bambu (River Delta)** —
   https://1designtool.com/3d/models/river-delta-water-wheel — 2.240 tris, 184 KB,
   animasi putar 8 s bawaan, gaya bambu Mekong = paling cocok untuk kincir air
   Harianto. (Lisensi library — bukan CC0, baca batasannya: no resale file.)
3. **Polyfork Stream Water Wheel** — https://polyfork.dev/asset/stream-water-wheel-ea2d68
   — 712 tris, 82 KB, kincir = node terpisah yang bisa diputar sendiri, ES module
   siap pakai. Alternatif ringan untuk §2 (CC BY 4.0 untuk mesh).
4. **HvKOkla/RoboControl-3D (Apache-2.0) + SumairaSafeer 4-DOF arm (MIT)** —
   https://github.com/HvKOkla/RoboControl-3D dan
   https://github.com/SumairaSafeer/4-dof-robotic-arm-simulation — dua repo kode
   lengan robot + IK + pick-and-place. Ini satu-satunya kode mesin "nyata" yang
   ketemu; pola joint bersarang + keyframe sudut adalah fondasi adegan robot Tawan.
5. **3DAssets.dev Solar Panel Module (CC0, 288 tris)** —
   https://3dassets.dev/assets/wind-and-solar-energy-farm-solar-panel-module-ed99eea5
   — modul panel kecil yang bisa di-clone jadi barisan di atas bagan surya.
   (Panel miring = animasi manual, bukan dari model.)
6. **Quaternius LowPoly Robot + RobotExpressive (CC0)** — robot animasi siap jalan
   (14 animasi / animasi bawaan three.js). Robot "barang bekas" = model ini +
   material karat + part scrap Kenney.

## 9. Gap jujur (tidak ditemukan — jangan dipaksakan ada)

- **Scrap robot raksasa berjalan:** tidak ada repo/teknik khusus. Harus koreografi
  manual (jalan prosedural + model robot CC0 + part scrap).
- **Mesin penarik tali / winch:** tidak ada repo maupun model GLB winch. Tali =
  TubeGeometry/catenary (§4.1–4.2); mesin = rakitan part Kenney.
- **Bagan surya di atas air:** tidak ada model jadi. Rakit kode sendiri + modul
  panel §3.1.
- **Flying machine / takeoff buatan sendiri:** tidak ada repo mekanisme. Propeller
  GLB ada (§5.1); takeoff = koreografi `interpolate` manual.
- **Model tali & scrap metal kit:** tidak ada. Tali prosedural; scrap = part
  Kenney/Quaternius + material karat.
- **Panel surya tracking matahari:** semua model panel statis (fixed tilt).
  "Mengikuti matahari" = putar grup panel per shot secara manual.
- **three-ik:** tidak terverifikasi keberadaannya saat riset — jangan pakai
  sebelum dicek ulang.

## 10. Catatan render (Styx / Remotion)
- Semua model GLB di atas load via `GLTFLoader` / `useGLTF` (R3F) — WebGL biasa,
  aman untuk `--gl=swangle`.
- Model beranimasi baked (1DesignTool `scene-motion`, Quaternius, RobotExpressive):
  play via glTF `AnimationMixer` / R3F `useAnimations` — pastikan clip jalan di
  render headless (mixer.update pakai waktu frame Remotion, bukan clock real-time).
- Hindari model Mint realistis (~19k tris, tekstur berat) untuk gaya kartun Styx —
  pilih Kenney / 3DAssets.dev / Polyfork low-poly (200–2.500 tris).
- Semua lisensi di atas WAJIB dicek ulang di halaman sumber saat download —
  terutama Polyfork (CC BY vs commercial-use) dan 1DesignTool (no resale file).
