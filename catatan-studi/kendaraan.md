# Kendaraan — kode & model GLB gratis untuk video stickman

Riset: 2026-12-10. Hanya hasil yang benar-benar ditemukan lewat pencarian GitHub/web.
Semua temuan di bawah ini **belum diverifikasi live** (snippet-based) — cek lisensi & file
asli sebelum dipakai. Render kita: Remotion + Three.js via headless Chromium
`--gl=swangle` (software WebGL). **WebGPU-only = TIDAK BISA dipakai** di render kita.

---

## 1. Balap mobil (car race) — kode

### 1.1 DanieloM83/R3F-Car-Racing — PALING RELEVAN
- URL: https://github.com/DanieloM83/R3F-Car-Racing
- Apa: mini game balap mobil di **React Three Fiber + cannon.js**. Mobil dikendarai
  mengelilingi trek balap kecil, bisa nabrak objek & salto.
- Lisensi: tidak terlihat di snippet — **unknown, verifikasi dulu**.
- Berguna untuk kita:
  - `src/components/Car.jsx` — body mobil (roda, chassis, kontrol).
  - `src/components/Track.jsx` — collision trek.
  - `src/hooks/useWheels.jsx` — 4 roda di chassis (cannon.js RaycastVehicle).
  - `src/hooks/useControls.jsx` — kontrol via chassisApi/vehicleApi.
  - `public/models/` — ada file .glb di repo.
- Catatan: ini game interaktif (keyboard), bukan animasi terjadwal — tapi pola
  roda + chassis + treknya bisa diadaptasi ke takes.ts (ganti input keyboard
  dengan keyframe waktu).

### 1.2 pmndrs/ecctrl — kontrol kendaraan berbasis fisika (R3F + Rapier)
- URL: https://github.com/pmndrs/ecctrl
- Apa: toolkit controller untuk R3F + Rapier: karakter, **kendaraan torque-driven**,
  drone, custom gravity. Punya `EcctrlVehicle` + `ShapeCastWheel` (simulasi roda
  dengan kurva slip longitudinal/lateral yang bisa diedit) dan
  `EcctrlCameraControls` (camera follow).
- Lisensi: tidak terlihat di snippet — **unknown, verifikasi dulu** (pmndrs
  biasanya MIT, tapi jangan diasumsikan).
- Berguna untuk kita: pola wheel-slip & camera-follow; tapi ini **library fisika
  runtime** — berat untuk render terjadwal. Ambil idenya (roda = ShapeCast,
  kamera lerp ke target), bukan dependensinya.
- Peringatan: Rapier = WASM; di render headless kemungkinan jalan, tapi belum
  teruji di pipeline kita. Prefer pola murni Three.js (lihat 1.3/1.4).

### 1.3 marginsystems/rainline — drift arcade, MIT
- URL: https://github.com/marginsystems/rainline (juga di itch.io: https://marginsystems.itch.io/rainline)
- Apa: game drift arcade Three.js + TypeScript. Mobil coupe akhir 80-an drift di
  jalan raya pantai basah, dua terowongan, jembatan gantung, plus sirkuit malam.
  Ada mode "Beaver Run": Shiba Inu naik motor menendang lalu lintas.
- Lisensi: **MIT** (dinyatakan di halaman itch.io).
- Berguna untuk kita: logika drift/slide + scoring, jalan pantai + terowongan.
  (Repo baru, 27 Nov 2026 — cek struktur file langsung di GitHub sebelum pakai.)

### 1.4 nytmaer/Waveform_Touge — drift + 10 kamera sinematik, satu file HTML
- URL: https://github.com/nytmaer/Waveform_Touge
- Apa: mobil cel-shaded drift di jalan yang dibentuk dari audio. **Satu
  `index.html`, tanpa build step**, Three.js r128 dari CDN.
- Lisensi: tidak terlihat di snippet — **unknown**.
- Berguna untuk kita:
  - 10 sudut kamera + mode Cinematic yang cut antar-angle (chase, low rear,
    trackside, heli, low side, high, bumper, wheel, front, orbit) — pola
    kamera balap yang bisa ditiru di takes.ts.
  - Drift: counter-steer roda depan + asap ban cel-shaded saat slide.
- Catatan: Three.js r128 sudah sangat tua; ambil pola kameranya, bukan kodenya mentah.

### 1.5 ishwarbb/3D-Car-Racing-Game — balap + AI lawan + drift
- URL: https://github.com/ishwarbb/3D-Car-Racing-Game
- Apa: game balap Three.js (Webpack, custom physics engine): balapan lawan AI,
  manajemen bensin, drift (S+A / S+D), 3 lap, minimap, dual-view.
- Lisensi: tidak terlihat di snippet — **unknown**.
- Berguna untuk kita: pola **AI lawan mengikuti trek** (overtaking!) dan drift
  sederhana. Model mobil dari Sketchfab (cek lisensi per model).

### 1.6 Pola umum: trek spline + kamera follow (tanpa repo khusus)
- Teknik yang muncul di beberapa sumber (tutorial "Sunset Circuit", kart racing):
  - Trek = `THREE.CatmullRomCurve3` dari ~17 control point, loop tertutup,
    disample ~900 titik; geometri jalan dibuat dengan extrude ribbon
    (tangent + right vector per slice).
  - Fisika kart: velocity longitudinal sepanjang yaw; saat drift, tambah
    lateral slip velocity; lepas drift = turbo boost bertier.
  - AI lawan: sample lookahead point di spline, steer ke arahnya, atur
    throttle sebelum tikungan tajam (rubber-banding).
  - Kamera chase: lerp posisi + lookAt (~0.1 smoothing), lag sedikit saat
    belok; FOV melebar saat kecepatan naik (speed sensation).
  - Sumber tutorial: https://androidrich.com/games/guides/tutorials/how-to-make-sunset-circuit-3d-kart-racing
    (artikel tutorial, bukan repo — kode contoh di dalam artikel).
- Sensasi kecepatan tanpa fisika (paling cocok untuk video terjadwal kita):
  mobil diam di tempat + **background bergerak** (pohon/tiang/rumah lewat),
  roda spin `rotation.x += speed/radius * dt`, kamera FOV naik, debu/asap di
  roda belakang. Ini pola termurah & paling aman untuk Remotion.

### 1.7 Panduan bangun mobil R3F + Rapier (artikel, bukan repo)
- URL: https://www.avivashishta.com/blog/build-drivable-3d-car-game-react-three-fiber
- Apa: langkah demi langkah (8 prompt) membangun game mobil ala bruno-simon.com:
  truk low-poly (Rapier raycast vehicle, GLB `low-poly_truck_car_drifter.glb`),
  kamera follow lerp 0.1 dengan lag saat belok, gaya orbit-follow Bruno Simon.
- Berguna untuk kita: pola kamera follow + raycast vehicle; tapi ingat Rapier
  = WASM, belum teruji di render kita.

---

## 2. Motorbike — kode & model

### 2.1 Kode: tidak ada repo motor R3F yang kuat ditemukan
- Yang ada:
  - **JeremyCHEN2001/kamenrider_ride** (https://github.com/JeremyCHEN2001/kamenrider_ride):
    game naik motor Three.js, satu `game.js`, model prosedural, 4 preset kamera
    (chase/samping/rider/sinemik, tombol C), cruise 110 km/h, FOV melebar saat
    boost. Lisensi: **MIT** (untuk kode & docs di luar vendor/Three.js dan
    aset Kamen Rider — karakter/nama Kamen Rider milik pemegang hak, JANGAN
    dipakai). Berguna: pola kamera motor + FOV speed.
  - **Imirushik/sunbreak-downhill-3D-game** (https://github.com/Imirushik/sunbreak-downhill-3D-game):
    game balap BMX downhill Three.js, 4 rider, fisika sepeda (suspensi 2 roda,
    grip, lean, preload, hop, trik). File kunci: `src/physics.ts` (suspensi,
    grip, trik), `src/rider.ts` (sepeda prosedural, rig rider, two-bone IK,
    pose trik). Semua mesh/texture/suara dibuat di kode. Lisensi: tidak
    terlihat — **unknown**. Berguna: **lean ke tikungan** + animasi rider
    prosedural (tangan/kaki nempel ke setang/pedal via IK).
- **Gap jujur:** tidak ditemukan repo motor (motorcycle) dengan rider + lean
  yang siap pakai untuk R3F. Pola lean paling gampang: `group.rotation.z =
  -steer * k` (miring ke arah belok) + rider ikut miring; roda spin seperti mobil.

### 2.2 Model GLB motor (gratis)
| Model | Sumber | Tris / ukuran | Lisensi |
|---|---|---|---|
| Low Poly Motorcycle | https://mint.gg/free-3d-models/low-poly-motorcycle | 18.778 tris, 1,3 MB, 0,93×1,15×1,89 m | **CC0** |
| Motorcycle And Sidecar | https://polyfork.dev/asset/motorcycle-and-sidecar-7d39b8?edition=hd | 2.396 tris, ~2,2 m | gratis (Polyfork; edisi HD Pro, low-poly gratis — cek lisensi di halaman) |
| Superbike | https://3dassets.dev/assets/motorcycle-racing-and-street-bikes-superbike-d02e949c | 5,2k tris, 0,76×1,22×2,17 m; animasi: wheel-roll, steer, side-stand-up; node roda/handlebar bernama | **CC0** |
| Motorbike (police touring, animasi 4 dtk) | https://1designtool.com/3d/models/police-station-motorbike | 3.012 tris, 275 KB, 0,9×1,4×2,3 m | gratis komersial, no attribution (lisensi 1DesignTool; tidak boleh dijual/didistribusi ulang file-nya) |
| Sport motorcycle / Dirt motorcycle / Urban scooter / Moped | https://www.innerscene.com/tools/library/3d-parts?format=glb&tag=textured&tag=vehicles&page=20 | bervariasi, skala meter nyata | **CC0** |
- **Paling cocok untuk kita: Superbike 3dassets.dev** — 5,2k tris, CC0, roda &
  setang sudah punya named pivot + klip animasi wheel-roll/steer (cek apakah
  klipnya jalan di GLTFLoader kita). Alternatif gaya kartun: Polyfork sidecar
  (2,4k tris) atau Mint low-poly.

---

## 3. Becak / pedicab — model saja, TIDAK ADA kode

- **Tidak ditemukan** repo/kode animasi becak (mengayuh, roda 3, penumpang).
  Ini gap nyata — becak harus dibangun sebagai choreographed prop (seperti
  adegan tuang di kapal bajak laut) atau model statis + roda berputar.
- Model yang ditemukan:
  | Model | Sumber | Tris / ukuran | Lisensi |
  |---|---|---|---|
  | Indonesian Becak Cycle Rickshaw (AryPadli) | https://aizity.com/assets/free-3d-model-download/cycle-rickshaw-3d-model | **125.366 tris**, GLB 20 MB, ~1,3×1,7×2,5 m | **CC BY 4.0** (atribusi ke AryPadli wajib) |
  | Indonesian Becak Rickshaw | https://mint.gg/free-3d-models/category/cars (cari "Indonesian Becak Rickshaw") | 18.668 tris, 2,8 MB | **CC0** |
  | Cycle Rickshaw Pedicab | https://mint.gg/free-3d-models/category/trains-transit | 18.860 tris, 2,3 MB | **CC0** |
  | Bangladeshi Cycle Rickshaw | https://mint.gg/free-3d-models/category/cars | 18.830 tris, 3,7 MB | **CC0** |
- **Paling cocok: versi Mint CC0 (~18,7k tris)** — jauh lebih ringan dari
  AryPadli (125k tris, 20 MB — terlalu berat untuk render software GL).
  Catatan: model-model Mint ini statis (tanpa animasi); kayuhan harus dibuat
  sendiri (kaki pengayuh = rig stickman kita + pedal berputar) atau
  roda 3 berputar saja.
- Alternatif murah: becak dibangun dari kode (rangka sepeda + kursi + kanopi)
  mengikuti pola sepeda prosedural di §6.2 — belum ada yang menulisnya.

---

## 4. Truk / pickup — model & kode

### 4.1 Kode
- Tidak ada repo khusus truk; pakai pola mobil §1 (chassis + 4 roda + follow
  camera). Untuk **loading** (muat barang): tidak ditemukan kode khusus —
  choreographed prop (kotak naik ke bak via interpolate, seperti adegan tuang).
- Artikel §1.7 memakai **truk low-poly sebagai kendaraan utama** (Rapier
  raycast vehicle + GLB truk) — pola yang sama berlaku untuk pickup.

### 4.2 Model GLB (gratis)
| Model | Sumber | Tris / ukuran | Lisensi |
|---|---|---|---|
| Kenney Car Kit — `truck.glb` + 50 model (sedan, van, truk, ambulance, dll) | https://kenney.nl/assets/car-kit | ~2.082 tris per model, zip 4,8 MB, 5 mesh (body + 4 roda bernama terpisah), 1 texture colormap 512² | **CC0** |
| Quaternius Truck / Pickup | https://quaternius.com/packs/ultimatevehicles.html & https://quaternius.com/packs/cars.html | `truck_l200.glb` 3.232 tris, 4 mesh (body + 3 grup roda), material body terpisah (`White`) — gampang ganti warna cat | **CC0** |
| Pickup Truck (Voxel City) | https://3dassets.dev/assets/voxel-city-districts-pickup-truck-803c2045 | **168 tris**, 2,32×2,05×5,35 m, animasi wheel-roll | **CC0** |
| Battered Survival Pickup | https://3dassets.dev/assets/fps-survival-forest-outpost-pickup-battered-0972afc5 | 2,51×2,97×5,12 m, pintu bisa buka + 4 roda berputar | **CC0** |
| Blue Pickup Truck / Compact Pickup Truck | https://mint.gg/free-3d-models/blue-pickup-truck | ~19k tris, 1,9 MB, statis | **CC0** |
| Kenney Toy Car Kit — truk mainan | https://kenney.nl/assets (cari "Toy Car Kit") | ~1,9k tris per model | **CC0** |
- **Paling cocok: Kenney `truck.glb`** — roda sudah mesh terpisah bernama
  (tinggal `rotation.x +=`), gaya kartun cocok dengan stickman, CC0, ringan.
  Quaternius lebih bagus kalau mau ganti warna body (material body sendiri).

---

## 5. Kereta (train) — model & pola gerakan

### 5.1 Kode: tidak ada repo kereta R3F yang ditemukan
- **Gap jujur:** pencarian "three.js train along rails spline" tidak
  menghasilkan repo kereta yang berguna. Yang ada hanya pola umum spline
  (lihat bawah) — kereta = aplikasi langsung dari pola itu.
- Pola yang bisa dipakai (dari tutorial & skill scroll-driven-3d-motion):
  - Rel = `THREE.CatmullRomCurve3(points, closed, 'centripetal')`.
  - Gerbong = `curve.getPointAt(u)` untuk posisi + `curve.getTangentAt(u)`
    untuk orientasi (`lookAt(pos + tangent)`); `u` maju dengan
    `u += speed * dt / curve.getLength()` (arc-length → kecepatan konstan).
  - Gerbong ikut: gerbong ke-n di `u - n * spacing`.
  - Roda kereta: putaran `rotation.x` seperti mobil; tidak perlu fisika.
  - Referensi pola: https://github.com/r4ck/mikrob/blob/HEAD/seed-skills/scroll-driven-3d-motion/SKILL.md
    (bagian camera path di CatmullRomCurve3).

### 5.2 Model GLB (gratis)
| Model | Sumber | Isi / ukuran | Lisensi |
|---|---|---|---|
| Kenney Train Kit — 103 model | https://kenney.nl/assets/train-kit | kereta, trem, gerbong, lokomotif uap, rel (lurus, tikungan, dll), zip 5,02 MB, GLB/FBX/OBJ | **CC0** |
| Mint — Trains & Transit (107 model) | https://mint.gg/free-3d-models/category/trains-transit | lokomotif, gerbong, trem; statis | **CC0** |
- **Paling cocok: Kenney Train Kit** — satu paket lengkap kereta + rel yang
  gayanya sama dengan Car Kit, CC0. Relnya bisa langsung dipakai sebagai trek.

---

## 6. Sepeda (bicycle) — kode & model

### 6.1 Kode — INI BAGIAN TERBAIK DARI RISET INI
- **realsquall1980-art/pelican-ride-3d** — https://github.com/realsquall1980-art/pelican-ride-3d
  (demo: https://vibecruiser.com/v/realsquall1980-art--pelican-ride-3d)
  - Apa: burung pelikan naik sepeda cruiser di jalan pantai, **semua prosedural
    Three.js, satu file HTML, tanpa model impor**.
  - Teknik kunci (terdokumentasi + terverifikasi numerik di artikel):
    - **Satu sudut crank mengatur semuanya**: crank berputar sesuai kecepatan;
      kedua pedal dibaca dari world matrix crank; tiap kaki menyelesaikan
      **two-bone IK** (paha 0,52 m / betis 0,50 m) ke pedalnya; tapak kaki
      diletakkan di permukaan atas pedal (gap terukur 0,0398 unit = kontak).
    - Roda: `rotasi roda = jarak tempuh / radius roda` (0,34 m); crank ikut
      roda lewat rasio gigi **44/18 ≈ 2,4444** (chainring 44 gigi, cog 18).
    - Rute tertutup ~796 m, kecepatan 0–36 km/h.
  - Lisensi: tidak terlihat di snippet — **unknown, cek repo**.
  - Berguna untuk kita: **ini pola kayuh yang persis kita butuhkan** — untuk
    sepeda, dan bisa dipakai ulang untuk **becak** (pengayuh di belakang) dan
    motor (kaki di footpeg, tanpa kayuh). Artikel analisis:
    https://aipoch.com/open-science/use-cases/pelican-on-a-bicycle-do-its-feet-stay-on-the-pedals
- **JabezETH/bole-road** — https://github.com/JabezETH/bole-road
  (artikel: https://medium.com/@jabezkassa2022/im-rebuilding-bole-road-in-3d-one-delivery-at-a-time-84d96d823d31)
  - Apa: game kurir sepeda di Addis Ababa, plain JS + three.js r147, tanpa
    framework. `rider.glb` (0,9 MB) dimodelkan di Blender, dipecah jadi
    **11 part bernama** untuk animasi: `Wheel_F`, `Wheel_R`, `Crank`,
    `Upper` (torso), `Thigh`/`Shin`/`Foot` tiap kaki.
  - Teknik: roda spin sesuai kecepatan; crank berputar sesuai kecepatan kayuh;
    kaki ikut pedal via **two-bone IK** (trigonometri dari panjang paha &
    betis); saat sprint, torso condong ke depan & sepeda bergoyang kiri-kanan.
  - Lisensi: tidak terlihat — **unknown**.
  - Berguna untuk kita: pola **GLB bernama per-part + IK kaki** — cara paling
    praktis kalau kita pakai model GLB sepeda (bukan prosedural).
- **Artikel: "Building a Bicycle in Three.js: Geometry Before Meshes"**
  (https://dev.to/wormholeportal/building-a-bicycle-in-threejs-geometry-before-meshes-3797)
  - Apa: membangun sepeda **sepenuhnya dari kode** (frame, rim, spoke, rantai,
    kabel rem = geometri Three.js, tanpa model impor). Prinsip: hitung titik
    dulu (rear axle = datum, wheelbase, chainstay, bottom-bracket drop, head
    angle & rake), baru gambar. Helper `tubeBetween(a, b, r)`; 5 assembly
    (frame, wheel, drivetrain, cockpit, cables) semua membaca satu objek
    params `P`. Spoke via `InstancedMesh`.
  - Berguna untuk kita: kalau mau sepeda/becak **gaya kartun yang cocok dengan
    stickman** (bukan GLB realistis), ini resepnya. Kode lengkap ada di repo
    "Makone" yang dirujuk artikel (cek link di artikel).
- **threejs-vehicles — DITOLAK (WebGPU)**
  - https://askalice.github.io/threejs-worldgen/vehicles/ — 14 tipe kendaraan
    prosedural (mobil, pickup, truk, traktor, **sepeda**, kereta, dll), roda
    spin & steer, sepeda & speedboat lean ke tikungan, armada jalan di road
    network, kereta di rel. Kedengarannya sempurna — **TAPI halaman depannya
    menyatakan "WebGPU"**. Render kita software WebGL (swangle), jadi
    **TIDAK BISA dipakai**. Dicatat di sini supaya tidak dicari ulang.

### 6.2 Model GLB sepeda (gratis)
| Model | Sumber | Tris / ukuran | Lisensi |
|---|---|---|---|
| Bicycle (Pixel Modern City Street) | https://3dassets.dev/assets/pixel-modern-city-street-bicycle-ecfb4c16 | **224 tris**, 0,5×1,03×1,78 m, node roda depan/belakang bernama (pivot di (0, 0,34, ±0,55) m), animasi roll | **CC0** |
| Low Poly Bicycle | https://mint.gg/free-3d-models/category/cars (cari "Low Poly Bicycle") | 19.756 tris, 1,6 MB | **CC0** |
| Beach Cruiser Bicycle | https://mint.gg/free-3d-models/category/cars | 18.742 tris, 2,5 MB | **CC0** |
| Bicycle (Poly by Google, via Poly Pizza) | https://poly.pizza (cari "Bicycle") | low-poly | **CC BY 3.0** (atribusi) |
| Rusty Bicycle / Yellow Bicycle / Old Bike | https://0xr.space (cari di kategori Vehicles) | bervariasi | **CC0** (beberapa dari Kenney) |
- **Paling cocok: 3dassets.dev Bicycle (224 tris, CC0)** — super ringan,
  node roda sudah bernama & beranimasi roll. Kekurangan: setang & pedal statis
  ("handlebars and pedals are fixed") — kayuhan harus ditambah sendiri
  (kaki stickman + crank prosedural, pola §6.1).

---

## 7. Sumber model GLB gratis — ringkasan & perbandingan

| Sumber | URL | Lisensi | Format | Kekuatan untuk kita |
|---|---|---|---|---|
| **Kenney** (Car Kit, Racing Kit, Train Kit, Toy Car Kit) | https://kenney.nl/assets/car-kit, https://kenney.nl/assets/racing-kit, https://kenney.nl/assets/train-kit | **CC0** | GLB/FBX/OBJ + 1 colormap PNG | **PILIHAN UTAMA.** Gaya kartun konsisten, roda mesh terpisah bernama, ringan (~2k tris), zip kecil. Satu paket = mobil+truk+kereta+rel. |
| **Quaternius** (Cars, Ultimate Vehicles) | https://quaternius.com/packs/cars.html, https://quaternius.com/packs/ultimatevehicles.html | **CC0** | GLB (via Poly Pizza), FBX/OBJ/Blend | Body material terpisah → gampang ganti warna cat. ~0,4–3,2k tris. |
| **Poly Pizza** | https://poly.pizza (API: https://poly.pizza/docs/api/v1.1) | Per model **CC0 atau CC-BY** | GLB (via API), OBJ/glTF | 10.700+ model, pencarian tercepat untuk satu objek spesifik (sepeda, skuter, becak...). Butuh API key gratis untuk GLB. |
| **Polyfork** | https://polyfork.dev | Gratis (cek per aset; HD = Pro) | GLB + modul three.js `.mjs` (return THREE.Group dengan named parts!) | Modul `.mjs` siap pakai di three.js; vertex-colored, tanpa texture. Motor+sidecar 2.396 tris gratis. |
| **3dassets.dev** | https://3dassets.dev | **CC0** (semua model) | GLB, CDN permanen CORS-enabled | Model kecil + **named pivot & klip animasi** (wheel-roll, steer). Pickup 168 tris, sepeda 224 tris, superbike 5,2k tris. |
| **Mint** | https://mint.gg/free-3d-models/category/cars, https://mint.gg/free-3d-models/category/trains-transit | **CC0** | GLB (+FBX/OBJ/STL/USDZ) | 659 model mobil + 107 kereta; satu-satunya sumber **becak CC0 ringan** (~18,7k tris). Tapi mayoritas ~19k tris & statis (agak berat & gaya realistis, kurang cocok dengan stickman). |
| **Sketchfab** (filter Downloadable + CC0/CC-BY) | https://sketchfab.com/tags/low-poly-car | Per model | GLB/glTF | Pilihan terluas; wajib cek lisensi per model. Asal model becak AryPadli (CC BY 4.0). |
| **Touhid-HZ/shooter-asset-library** (mirror Kenney+Quaternius) | https://github.com/Touhid-HZ/shooter-asset-library/ | **CC0** | GLB, 3.309 model, 480 kendaraan | Galeri + viewer online; berguna untuk browsing cepat sebelum download dari sumber asli. |
| **codepawl/asset-gate** (MCP server) | https://github.com/codepawl/asset-gate | — (tool, bukan aset) | — | MCP untuk cari aset gratis (Kenney 4.451 GLB, Quaternius 797 GLB di HuggingFace dataset). Mungkin berguna nanti; bukan prioritas. |
| **1DesignTool** | https://1designtool.com/3d/models/police-station-motorbike | Gratis komersial, no attribution; **tidak boleh jual/distribusi ulang file** | GLB (kadang beranimasi) | Model bagus + beranimasi, tapi lisensi membatasi redistribusi. |
| **Innerscene** | https://www.innerscene.com/tools/library/3d-parts?format=glb&tag=textured&tag=vehicles | **CC0** | GLB | 530 part kendaraan; motor sport/dirt, skuter, moped — gaya realistis. |

### Catatan penting soal Kenney
- Kenney GLB menyimpan warna di **texture terpisah** (`Textures/colormap.png`)
  di samping model — jangan lupa ikutkan saat load, atau warna hilang.
- Model Kenney: origin di tengah, duduk di tanah (ground y=0), skala meter.
- Roda Kenney adalah mesh terpisah bernama (`wheel` dsb) — tinggal putar
  `rotation.x`. Ini yang membuat Kenney paling siap pakai untuk video terjadwal.

---

## 8. Top 5 paling berguna (ringkas)

1. **Kenney Car Kit + Train Kit (CC0)** — https://kenney.nl/assets/car-kit,
   https://kenney.nl/assets/train-kit. Satu sumber untuk mobil, truk, kereta,
   rel. Roda terpisah, ~2k tris, gaya kartun cocok stickman.
2. **R3F-Car-Racing (DanieloM83)** — https://github.com/DanieloM83/R3F-Car-Racing.
   Pola mobil R3F + roda + trek yang paling dekat dengan stack kita
   (lisensi belum terlihat — verifikasi).
3. **Pelican-ride-3d (two-bone IK kayuh)** — https://github.com/realsquall1980-art/pelican-ride-3d.
   Pola kayuh definitif: 1 sudut crank → pedal → IK kaki; rasio gigi 44/18.
   Berlaku untuk sepeda DAN becak.
4. **3dassets.dev (CC0, named pivots + klip animasi)** — https://3dassets.dev.
   Superbike 5,2k tris (wheel-roll/steer), sepeda 224 tris, pickup 168 tris.
5. **Bole Road (rider.glb 11 part + IK)** — https://github.com/JabezETH/bole-road.
   Pola praktis: GLB dipecah per-part bernama, kaki IK ke pedal, torso condong
   saat sprint.

---

## 9. Gap jujur (tidak ditemukan — jangan dipaksakan)

1. **Becak: tidak ada kode animasi sama sekali.** Hanya model statis (Mint CC0
   ~18,7k tris paling ringan; AryPadli CC BY 125k tris terlalu berat).
   Solusi: choreographed prop — roda 3 berputar + kaki pengayuh stickman
   pakai pola IK §6.1, atau bangun becak dari kode mengikuti resep sepeda §6.1.
2. **Kereta: tidak ada repo kereta R3F/Three.js yang ditemukan.** Hanya pola
   spline generik (CatmullRomCurve3 + getPointAt arc-length). Modelnya ada
   (Kenney Train Kit), gerakannya harus ditulis sendiri — tapi polanya
   sederhana (posisi + tangent per gerbong).
3. **Motor: tidak ada repo motor + rider + lean yang siap pakai.** Hanya
   Kamen Rider (MIT, tapi aset karakter berhak cipta) dan pola lean BMX
   (Sunbreak, lisensi unknown). Solusi: lean manual
   (`rotation.z = -steer * k`) + model Superbike 3dassets.dev.
4. **Overtaking & drifting sebagai kode terjadwal: tidak ada.** Semua repo
   drift/balap adalah game interaktif (input keyboard). Untuk video, yang
   bisa dipakai adalah polanya (spline lookahead AI, lateral slip, FOV
   melebar, background bergerak) — diterjemahkan ke keyframe waktu di
   takes.ts, bukan dijalankan sebagai game.
5. **Truk loading (muat barang): tidak ada kode.** Choreographed prop.
6. **threejs-vehicles: DITOLAK** — WebGPU-only, tidak jalan di render
   swangle kita. Jangan buang waktu ke sana.
7. **Lisensi "unknown" di banyak repo** (R3F-Car-Racing, ecctrl, Sunbreak,
   Bole Road, Pelican, Waveform Touge): wajib buka repo & cek file LICENSE
   sebelum memakai kodenya. Yang pasti aman: Rainline (MIT), Kamen Rider
   kode (MIT), semua model Kenney/Quaternius/3dassets.dev/Mint (CC0).
