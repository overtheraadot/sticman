# ALAM — Nature & Weather: kode + model GLB gratis

Riset 2026-12-10. Hanya hasil yang benar-benar ditemukan (GitHub/web). Tidak ada kode yang diverifikasi live — semua temuan berbasis snippet/halaman sumber, tandai **unverified** sampai diuji di Styx. Render kita: Remotion + Three.js, headless Chromium `--gl=swangle` (software GL) → **WebGPU-only = TIDAK BISA dipakai** (ditandai ❌ di bawah). Lisensi: dicatat hanya bila terlihat di sumber; "unknown" = verifikasi dulu sebelum pakai.

---

## 1. Mendaki gunung (mountain climbing)

### 1a. Mixamo — animasi climbing gratis (royalty-free)
- **URL:** https://www.mixamo.com (butuh Adobe ID gratis)
- **Apa:** Library 2.000+ animasi mocap gratis, termasuk kategori **climbing** (dan stair climbing). Auto-rig karakter humanoid, export FBX (in-place / with skin / without skin, 24/30/60 fps).
- **Lisensi:** Gratis, royalty-free untuk personal + komersial (Adobe terms; sumber sekunder menyebut "no attribution required" — verifikasi di halaman Mixamo).
- **Yang berguna:** Cari clip "climbing" di library, preview di karakter, download FBX → convert ke GLB (Blender) → pakai `AnimationMixer` di Three.js. Catatan: Mixamo auto-rig jelek untuk proporsi non-standar (stickman kita kurus/bean-body) — kemungkinan perlu retarget manual / pose koreografi tangan. Alternatif murah: koreografi pose panjat di `rig.tsx` (tangan-ganti-gantian naik, kaki menapak) + karakter bergerak naik pelan di lereng — sudah terbukti untuk pour/dig.
- **Status:** snippet-based, unverified.

### 1b. Climbing Rope — model GLB gratis (Polyfork)
- **URL:** https://polyfork.dev/asset/climbing-rope-d383e1?edition=hd
- **Apa:** Tali panjat low-poly, siap pakai. GLB gratis (versi low-poly) + ES module drop-in (`createAsset()` → `THREE.Group`, R3F via `<primitive>`). Flat-shaded vertex colors, 1 material, 1 draw call, real-world scale, origin di tanah.
- **Lisensi:** Commercial use, no attribution required (per halaman Polyfork; mesh juga CC BY 4.0 untuk share/resell dengan kredit — baca halaman sebelum distribusi ulang).
- **Yang berguna:** Prop tali untuk adegan panjat; tali bisa digantung dari tebing ke karakter.
- **Status:** snippet-based, unverified.

### 1c. Mountain Rescuer — karakter pendaki rigged (1DesignTool)
- **URL:** https://1designtool.com/3d/models/mountain-rescuer
- **Apa:** Karakter pendaki low-poly (helm + headlamp, jaket merah, harness, crampon, tali gulung di tangan). 3.958 triangles, 19 meshes, rigged 25-bone Mixamo-compatible skeleton (T-pose), tanpa animation clip.
- **Lisensi:** Free commercial use, no sign-up (1DesignTool 3D library license; tidak boleh re-sell file mentah).
- **Yang berguna:** Referensi / karakter pendaki siap pakai; skeleton Mixamo-compatible → clip climbing Mixamo bisa di-retarget ke model ini (`SkeletonUtils.retargetClip`).
- **Status:** snippet-based, unverified.

### 1d. Kontroler karakter di lereng (bukan animasi panjat, tapi perlu)
- **pmndrs/BVHEcctrl** — https://github.com/pmndrs/BVHEcctrl — character controller R3F tanpa physics engine, BVH collision, `maxSlope` (radian) untuk lereng yang bisa didaki, floating capsule. Lisensi: unknown (cek repo).
- **@react-three/rapier** — kinematic character controller dengan slope limit (lihat https://paprika3d.com/docs/guides/threejs-third-person-character-controller). Rapier = WASM, berat untuk render Styx — hanya bila benar-benar butuh fisika; untuk video, gerakan koreografi (posisi di-`interpolate()`) lebih murah dan sudah jadi pola kita.
- **Status:** snippet-based, unverified.

**Gap jujur:** Tidak ditemukan repo open-source "karakter memanjat tebing curam dengan tali" yang siap pakai di Three.js/R3F. Yang ada: clip mocap Mixamo (perlu retarget ke stickman) + model tali + karakter pendaki. Panjat tebing realistis = koreografi tangan (ganti-gantian meraih ke atas) + badan naik pelan di sepanjang lereng + tali sebagai prop.

---

## 2. Kebakaran hutan (forest fire)

### 2a. WS4 Fire Scene viewer — kebakaran hutan 3D lengkap (UBC FRESH)
- **URL:** https://ubc-fresh.github.io/ws4/reference/fire-scene.html (viewer + docs; repo induk UBC-FRESH WS4)
- **Apa:** Viewer Three.js standalone untuk simulasi kebakaran hutan: instanced trees dengan state live → burning → scorched → torched → consumed (mahkota menyusut/menghitam, pohon jadi arang), flame particles prosedural (noise/temperature shader, additive blending), smoke particles (curl wander + buoyancy), embers di garis api, heat-haze pass, bloom opsional, fire light, bekas bakaran di tanah. Timeline play/pause/scrub + ignition schedule per pohon.
- **Lisensi:** unknown (cek repo WS4).
- **Yang berguna:** Ini satu-satunya temuan yang benar-benar "api menyebar lewat hutan" — pola state per-pohon + flame/smoke particle + pohon menyusut saat terbakar bisa diadaptasi ke skala kecil (mis. 10–20 pohon, api menyebar satu-per-satu sesuai narasi). Viewer-nya standalone HTML + Three.js CDN → kodenya bisa dibaca langsung.
- **Status:** snippet-based, unverified.

### 2b. Fire & Smoke Skill VFX (MengTo/skills)
- **URL:** https://skillvault.md/mengto/skills/fire-smoke-skill-vfx (skill; sumber: `mengto/skills`)
- **Apa:** Skill Three.js r170, WebGL2, GLSL `ShaderMaterial`: ray-marched flame volumes (temperature ramp putih → kuning → oranye → merah), dinding api dari lidah-lidah api terpisah, asap charcoal (premultiplied, hanya diterangi api), embers/sparks di curl field, heat haze (refraksi), firelight yang menerangi dunia, modul reusable + demo 5-beat. Lantai demo = Poly Haven "Burned Ground 01" (CC0).
- **Lisensi:** Skill MengTo — lisensi tidak terlihat di snippet (cek repo `MengTo/Skills`); aset lantai CC0.
- **Yang berguna:** Teknik api paling detail yang ditemukan; flame shader + smoke + ember bisa dipakai untuk satu pohon / satu titik api. Berat (ray-march + HalfFloat render targets) — untuk Styx render, pakai versi ringannya: flame = sprite/cone beranimasi + smoke = Points + PointLight oranye, bukan full ray-march.
- **Status:** snippet-based, unverified.

### 2c. ❌ three-plume — JANGAN (WebGPU-only)
- **URL:** https://libraries.io/npm/three-plume
- **Apa:** Sistem partikel GPU-first (TSL compute shaders) untuk fire/smoke/dll, preset "Cinematic fire plume".
- **Kenapa ditolak:** "expects a WebGPU-capable renderer" — tidak jalan di `--gl=swangle` software GL kita. Dicatat supaya tidak dicoba lagi.
- **Lisensi:** unknown.

**Gap jujur:** Tidak ada repo "forest fire" Three.js yang ringan + siap copas untuk Remotion. Pola yang realistis untuk kita: api = flame shader sederhana per pohon (atau cone/sprite animasi) + smoke Points + pohon berubah warna coklat → hitam + menyusut, api "menyebar" = nyalakan pohon satu-per-satu mengikuti beat narasi (bukan simulasi fisika api sungguhan).

---

## 3. Pohon bergoyang (trees swaying)

### 3a. l-system-threejs — pohon prosedural + wind shader (R3F!) ⭐
- **URL:** https://github.com/tigerabrodi/l-system-threejs
- **Apa:** Generator pohon prosedural berbasis L-system, React + TypeScript + Three.js + **React Three Fiber**. 5 preset (Oak, Pine, Willow, Bush, Simple), customisasi real-time, dan **Wind Animation — vertex shader-based wind untuk branch + daun**. File kunci: `src/scene/wind.ts` (wind shader system), `src/tree/branchGeometry.ts`, `src/tree/leafGeometry.ts` (instanced leaf), `src/tree/materials.ts`.
- **Lisensi:** unknown (cek repo).
- **Yang berguna:** Paling cocok dengan stack kita (R3F). `wind.ts` + pola vertex-shader sway bisa diadaptasi ke pohon GLB kita (atau pohon prosedural L-system untuk hutan). Willow preset = pohon menjuntai, bagus untuk adegan angin kencang.
- **Status:** snippet-based, unverified.

### 3b. WhimsicalGatherer — VegetationMaterial wind shader (snippet lengkap)
- **URL:** https://deepwiki.com/xianfei/WhimsicalGatherer/5.4-vegetation-system (DeepWiki; repo: `xianfei/WhimsicalGatherer`)
- **Apa:** Sistem vegetasi prosedural Three.js; file `src/graphics/materials/VegetationMaterial.js` berisi shader material dengan wind: `windOffset = sin(time * windSpeed + worldPos.x * 0.1 + worldPos.z * 0.05) * windStrength * heightFactor`, `heightFactor = worldPos.y / 2.0` (bagian atas goyang lebih besar). Parameter terlihat: direction (1.0, 0.5), strength 0.1, speed 2.0. Plus subsurface scattering daun.
- **Lisensi:** unknown (cek repo).
- **Yang berguna:** Rumus wind displacement-nya sudah lengkap di snippet — bisa langsung dipakai sebagai `onBeforeCompile` di material pohon GLB kita. Ini pola paling murah: satu uniform `uTime`, tanpa skeleton.
- **Status:** snippet-based, unverified.

### 3c. room-at-dawn — wind bertingkat (crown → limb → branch → leaf)
- **URL:** https://github.com/Leonxlnx/room-at-dawn
- **Apa:** Scene kamar fotoreal prosedural Three.js; pohon di luar jendela tumbuh dari branching skeleton (~118k leaf cards); **wind di vertex shader: crown lean → limb → branch → leaf flutter di bawah travelling gust field**, murni fungsi waktu (bisa di-sample per frame offline — cocok untuk render Remotion!).
- **Lisensi:** unknown (cek repo).
- **Yang berguna:** Ide gust field yang berjalan (bukan sinus seragam) + "pure function of time" = deterministik per frame, ideal untuk render video. Ambil idenya, bukan kodenya (repo ini fotoreal, berat).
- **Status:** snippet-based, unverified.

### 3d. FoliMesh — panduan hutan + wind via onBeforeCompile
- **URL:** https://folimesh.com/blog/threejs-forest-performance
- **Apa:** Panduan performa hutan Three.js (LOD, InstancedMesh/BatchedMesh, alphaTest daun, shadow). Bagian wind: kalau model menyimpan wind weights per vertex (mis. di UV1 GLB), tambahkan gerakan ke standard material via `material.onBeforeCompile` — snippet dimulai di halaman (`geometry.setAttribute('wind', geometry.getAttribute('uv1'))` + `shader.uniforms.uTime`).
- **Lisensi:** artikel (bukan kode berlisensi; teknik umum).
- **Yang berguna:** Cara menambah sway ke GLB pohon yang sudah ada tanpa ganti material — relevan langsung dengan pohon Kenney/Quaternius kita.
- **Status:** snippet-based, unverified.

**Teknik termurah untuk Styx (dari semua di atas):** `onBeforeCompile` + `uTime` + displacement sinus berbobot tinggi (`y`-based) pada material daun/mahkota. Tanpa skeleton, tanpa library baru. Untuk pohon tunggal yang jadi fokus kamera, rotasi kecil seluruh mahkota (`rotation.z = sin(t)*0.02`) + sway daun sudah cukup di gaya kartun kita.

---

## 4. Angin (wind — daun/rumput beterbangan, kincir berputar)

### 4a. threejs-grass-water-shaders — rumput tertiup angin (WebGL2, GLSL) ⭐
- **URL:** https://github.com/boona13/threejs-grass-water-shaders
- **Apa:** Shader rumput + air bergaya Tiny-Glade untuk Three.js (`three@^0.170`, WebGL2/GLSL3 — BUKAN WebGPU, jadi bisa di software GL). File: `grass/GrassField.ts` (drop-in InstancedMesh bilah rumput), `grass/grassShader.glsl.ts`, `grass/windNoise.glsl.ts`. Fitur: **wind = Wang-hash bilinear lattice noise (`time * windSpeed`) + oktaf kedua `gustStrength` untuk rustle**, blade bend per-tuft, push field (rumput terdorong saat karakter lewat), slope cull. Demo: terrain berbukit + kolam, orbit + klik air untuk ripple.
- **Lisensi:** unknown (cek repo; commit awal "open-source grass and water shaders").
- **Yang berguna:** `GrassField` + `windNoise.glsl` = rumput/daun tertiup angin yang sudah jadi, plus pola gust noise yang bisa dipakai ulang untuk daun beterbangan (particles yang hanyut mengikuti arah angin + noise). Water shader-nya bonus untuk adegan sungai/kolam.
- **Status:** snippet-based, unverified.

### 4b. GameCrew — Instanced wind foliage + gust
- **URL:** https://gamecrew.ai/techniques/three/instanced-foliage-springs
- **Apa:** Pola terverifikasi-kompilasi: `THREE.InstancedMesh` + GPU vertex wind (satu `uTime` + `uPlayerPos`), 3.000 bilah rumput/kristal dalam 1 draw call, gust berbobot `h^2` (ujung lebih goyang), plus pooled burst particles & springs. Kode: `Assets/Game/foliage-and-feel.ts` (`createWindMeadow`).
- **Lisensi:** unknown (konten GameCrew; cek halaman).
- **Yang berguna:** Pola instancing + gust; snippet kodenya cukup lengkap di halaman untuk ditiru.
- **Status:** snippet-based, unverified.

### 4c. Kincir berputar dari angin — model GLB + teknik
- **Teknik:** Putaran kincir = `rotor.rotation.z += windSpeed * dt` (atau `interpolate()` di Remotion) — tidak butuh library; kecepatan putar = visualisasi kecepatan angin. Kuncinya: rotor harus grup terpisah dengan pivot di sumbu as (model di bawah sudah begitu).
- **Ridge Windmill (Polyfork)** — https://polyfork.dev/asset/ridge-windmill-ef5153 — kincir batu putih, 1.886 tris, GLB 267 KB, animated parts: **cap, rotor** (pivot di axle). Commercial use, no attribution (mesh CC BY 4.0 untuk share/resell). ES module `ridge-windmill-ef5153.mjs` + `userData.tick(seconds)` untuk self-animation, R3F via `<primitive>`.
- **Windmill Pump (Polyfork)** — https://polyfork.dev/asset/windmill-pump-2993a4 — kincir pompa air menara baja, 710 tris, GLB 85 KB, animated parts: **head, wheel, tail**; knob `vane={12|18|24}`. Lisensi sama seperti di atas.
- **Wind Turbine, Pixel Modern Farm (3DAssets.dev)** — https://3dassets.dev/assets/pixel-modern-farm-wind-turbine-68e5cf84 — turbin angin 3 bilah, **232 tris**, GLB (cdn.3dassets.dev/assets/29108/v1/model.glb), animasi clip `spin` (pakai `AnimationMixer`), **CC0 1.0**.
- **Turning blades (1DesignTool)** — https://1designtool.com/3d/models/wind-and-solar-farm-turning-blades — turbin angin low-poly, 1.252 tris, GLB 129 KB, clip `scene-motion` 6 detik (rotor 1 putaran/loop, `windSpeed` mengatur 3–17 rpm), free commercial use no attribution.
- **Catatan:** Kincir angin tradisional (William Kamkwamba — cerita windmill kita yang APPROVED) paling dekat dengan **Windmill Pump** (kipas multi-bilah) atau **Ridge Windmill** (bangunan batu). Pilih sesuai cerita.
- **Status:** semua snippet-based, unverified.

### 4d. ❌ card-grass — JANGAN (WebGPU-only)
- **URL:** https://mcpfield.com/en/skills/card-grass (repo: `wolffe/three.js-skills`)
- **Apa:** Rumput kartu instanced + wind sway + winter snow. **Target: Three.js 0.187.0, `three/webgpu` + TSL, WebGPU only, no WebGL fallback.** Tidak bisa di `--gl=swangle`. Dicatat supaya tidak dicoba lagi.

**Daun beterbangan:** tidak ada library khusus yang ditemukan; pola standar = `THREE.Points`/instanced plane kecil dengan velocity = arah angin + sinus/gust noise (pakai `windNoise` dari 4a atau rumus sinus dari 3b) + rotasi acak. Murah dan cukup untuk gaya kartun.

---

## 5. Awan (clouds)

### 5a. drei `<Clouds>` / `<Cloud>` — PALING MUDAH, sudah di stack R3F ⭐
- **URL docs:** https://drei.docs.pmnd.rs/staging/cloud (repo: `pmndrs/drei`)
- **Apa:** Cloud berbasis partikel; `<Clouds>` menggabungkan semua awan jadi **satu instanced draw call**. Props: `seed`, `segments` (default 20), `bounds` (default `[5,1,1]`), `volume` (default 6), `color`, `fade`, `speed`, `opacity`, `texture` (default di-host di rawcdn.githack), `distribute` (custom distribusi). Contoh: `<Clouds material={THREE.MeshLambertMaterial}><Cloud segments={40} bounds={[10,2,2]} volume={10} color="orange" /></Clouds>`. `speed` = kecepatan drift awan.
- **Lisensi:** MIT (drei).
- **Yang berguna:** Ini jawaban default untuk awan di Styx — tanpa shader custom, tanpa aset. Awan bergerak = animasi `position.x` grup awan + `speed` internal. Untuk badai: `color="#8A8A8A"`, `opacity={0.8}` (contoh di tutorial Codrops di bawah).
- **Catatan:** drei versi baru butuh React 19 + Fiber 9 (cek versi Styx kita sebelum install; kalau tidak cocok, tiru tekniknya: billboard sprite + noise texture, lihat 5c).
- **Status:** snippet-based, unverified (tapi drei adalah library mapan).

### 5b. Tutorial Codrops — cuaca lengkap dengan drei Clouds + badai
- **URL:** https://tympanus.net/codrops/2025/09/18/creating-an-immersive-3d-weather-visualization-with-react-three-fiber/
- **Apa:** Visualisasi cuaca 3D R3F + drei: matahari/bulan, `<DreiClouds>` + `<Cloud>` (awan badai gelap terpisah dari awan biasa), partikel hujan/salju, logika siang/malam, efek petir. Contoh komponen `Storm` dengan `cloudsRef` + `speed={0.2}`.
- **Lisensi:** artikel/tutorial (kode contoh bebas dipakai; cek lisensi repo demo bila ada).
- **Yang berguna:** Template satu file cuaca (awan + hujan + badai) yang strukturnya bisa ditiru mentah-mentah untuk adegan badai kita.
- **Status:** snippet-based, unverified.

### 5c. Codrops — awan prosedural dari Sprite + custom shader
- **URL:** https://tympanus.net/codrops/2020/01/28/how-to-create-procedural-clouds-using-three-js-sprites/
- **Apa:** Awan dari `SpriteMaterial` yang di-extend + shader cloud (fragment/vertex shader sendiri), tanpa aset gambar. Sprite selalu menghadap kamera → volume palsu yang murah. Cocok bila drei tidak bisa dipakai.
- **Lisensi:** artikel/tutorial.
- **Yang berguna:** Fallback ringan bila `<Clouds>` bermasalah di versi Fiber kita; shader cloud-nya bisa dipakai untuk awan yang melayang pelan (geser `position.x` + wrap).
- **Status:** snippet-based, unverified.

### 5d. ghibli-threejs — langit + awan gaya Ghibli (SUDAH DIPAKAI untuk hujan) ⭐
- **URL:** https://github.com/nicksonthc/ghibli-threejs (skill: `threejs-ghibli-sky-clouds`; lihat juga https://www.skillsdirectory.com/skills/nicksonthc-threejs-ghibli-sky-clouds)
- **Apa:** Sky dome ShaderMaterial (gradien zenith → horizon, haze, sun halo) + awan cumulus dari **instanced icosphere puffs** (~150 puffs, per-instance `aPos/aCenter/aDrift`), three-tone toon shading, torn limbs dari 3D fbm, drift pelan + wrap. Sudah teruji di three r186, vanilla atau R3F. Repo ini juga berisi skill hujan/badai yang sudah kita pakai di pirate scene.
- **Lisensi:** unknown (cek repo).
- **Yang berguna:** Awan paling "kartun/Ghibli" dan paling cocok dengan gaya video kita; drift + wrap sudah built-in. Pakai ini untuk langit siang cerah; pakai drei Clouds untuk awan badai gelap.
- **Status:** repo sudah dikenal dari riset pirate 2026-12-10; snippet-based, unverified di scene kita.

### 5e. @takram/three-clouds — volumetric, TAPI BERAT
- **URL:** https://www.npmjs.com/package/@takram/three-clouds (repo: `takram-design-engineering/three-geospatial`)
- **Apa:** Volumetric clouds geospatial (ray-marched, Beer shadow maps, light shafts, temporal upscaling), R3F via `<Clouds>` + `<CloudLayer>` di dalam `EffectComposer`.
- **Lisensi:** unknown (cek repo).
- **Kenapa TIDAK prioritas:** Volumetric + postprocessing = berat untuk software GL render; "Volumetric clouds are not a lightweight effect" (dokumen mereka sendiri). Hanya bila suatu hari render pindah ke GPU. Dicatat sebagai opsi masa depan, bukan untuk sekarang.
- **Status:** snippet-based, unverified.

**Gap:** Model GLB awan low-poly gratis tidak ditemukan secara spesifik — tapi awan memang lebih baik dibuat dari kode (drei/ghibli/sprite) daripada model statis.

---

## 6. Petir (lightning)

### 6a. three.js `LightningStrike` + `LightningStorm` — addon resmi (versi lama) ⭐
- **URL demo/code:** https://github.com/mrdoob/three.js/blob/r152/examples/webgl_lightningstrike.html (contoh dihapus dari three.js sejak **r153**); fork yang masih hidup: https://github.com/yomboprime/lightning_strike_demo ; alternatif npm: **three-stdlib** masih mengekspor `LightningStrike`.
- **Apa:** `LightningStrike` geometry (midpoint-displacement fractal bolt, `rayParameters`: `sourceOffset`, `destOffset`, `radius0/1`, `minRadius`, `maxIterations`, `isEternal`, `timeScale`, `propagationTimeFactor`, `vanishingTimeFactor`) + `LightningStorm` (manajemen banyak strike + flash light). Contoh resmi punya 3 scene: cones, plasma ball, storm.
- **Lisensi:** MIT (three.js).
- **Yang berguna:** Satu-satunya implementasi petir "resmi" three.js. Karena contoh dihapus di r153+, ambil file `LightningStrike.js` + `LightningStorm.js` dari tag r152 (atau three-stdlib) dan vendorkan ke proyek. Petir + `PointLight` flash biru-putih + langit gelap = badai jadi. Cocok untuk Remotion karena deterministik per frame (seeded random).
- **Status:** snippet-based, unverified; perlu cek kompatibilitas dengan versi three Styx.

### 6b. procedural-weather-threejs — sistem cuaca lengkap (rain/snow/lightning/fog)
- **URL:** https://github.com/CK42BB/procedural-weather-threejs
- **Apa:** Skill Claude Code untuk sistem cuaca Three.js: GPU precipitation (rain/snow/hail), volumetric fog, **lightning = branching bolts recursive midpoint displacement + glow layer + PointLight flash**, dust/sandstorm, aurora, rainbow, **weather state machine 12 states** (clear → storm) dengan transisi halus. File: `SKILL.md`, `references/weather-shaders.md` (GLSL + WGSL), `references/weather-types.md`. Bagian WebGPU compute **dengan WebGL2 fallback** — bagian GLSL/WebGL2-nya yang relevan untuk kita.
- **Lisensi:** unknown (cek repo).
- **Yang berguna:** `LightningSystem` class-nya (snippet di llm.txt: `generateBolt(start, end, generations=5, jitter=15)` rekursif + `_createBoltMesh`) + state machine cuaca (storm: `lightning: 0.8, skyDarkness: 0.85, windMultiplier: 2.5`) — pola state machine ini bagus untuk transisi cerah → badai dalam satu video. **Hindari bagian WebGPU compute-nya.**
- **Status:** snippet-based, unverified.

### 6c. threejs-weather skill (MengTo/Skills) — petir + guntur terjadwal ⭐
- **URL:** https://github.com/MengTo/Skills (`--skill threejs-weather`); ringkasan: https://affpapa.org/en/nevibecode/skills/threejs-weather
- **Apa:** Skill MIT (2.300 installs): rain di dalam frustum kamera, storm = rain yang dimiringkan + dipercepat + fog + gelap, **lightning di `THREE.DirectionalLight` sendiri dengan fading pulses, thunder di-delay sesuai jarak**, snow + blizzard cycle + akumulasi salju di tanah, wet ground + puddle + splash. Peringatan penting: update `attr.array` pada `Float32BufferAttribute` (bukan referensi lama).
- **Lisensi:** MIT.
- **Yang berguna:** Panduan paling praktis untuk badai lengkap di WebGL biasa; pola "petir = directional light pulse + guntur delay by distance" sangat murah untuk Styx (tanpa geometry petir pun sudah terasa, apalagi ditambah bolt dari 6a).
- **Status:** snippet-based, unverified.

### 6d. GameCrew — storm lightning volumetrik (lanjutan, berat)
- **URL:** https://gamecrew.ai/techniques/three/volumetric-storm-lightning
- **Apa:** Fractal branching bolt sebagai screen-facing strips (MaxEquation blending), cloud veiling per-vertex, 3 arketipe flash (in-cloud 65%, cloud-to-ground 20%, crawler 15%), dual line-segment lights, thunder delay `0.8 + dist*0.012` detik.
- **Lisensi:** unknown.
- **Yang berguna:** Referensi kualitas; terlalu berat untuk render software GL kita — ambil idenya (multi-stroke flicker, flash archetypes) bukan kodenya.
- **Status:** snippet-based, unverified.

---

## 7. Salju (snow)

### 7a. threejs-weather skill — salju + blizzard + akumulasi ⭐ (lihat 6c)
- **URL:** https://github.com/MengTo/Skills (`--skill threejs-weather`)
- **Apa (bagian salju):** Snow lewat blizzard cycle (calm → build → blow → ease, durasi `[12, 6, 15, 8]` detik); **falling snow dan settled snow = dua variabel terpisah** — `snowPack += (target - snowPack) * (target > snowPack ? dt/24 : dt/13)`; tanah/batu/rumput memutih bertahap via shader mix: `gBase = mix(gBase, vec3(0.60,0.65,0.72), uSnow*0.86)`, `gTip = mix(gTip, vec3(0.90,0.94,1.00), uSnow)`. Re-light hanya saat nilai berubah > 0.006.
- **Lisensi:** MIT.
- **Yang berguna:** Satu-satunya sumber yang menjelaskan akumulasi salju dengan benar (bukan cuma partikel jatuh). Pola `snowPack` + mix warna = salju menumpuk di tanah/pohon selama adegan.
- **Status:** snippet-based, unverified.

### 7b. three.js Particles example — snowfall 9.000 partikel (kode lengkap, bisa copas)
- **URL:** https://www.jingweizhi.com/en/examples/three/three-particles.html (mirror dari contoh resmi three.js; three 0.160.0)
- **Apa:** 9.000 snow particles (`THREE.Points` + `PointsMaterial`, sprite radial-gradient dari canvas, tanpa aset gambar), jatuh dalam box 9×14×9, recycle ke atas, sway sideways `sin(t*0.9 + drift)`, posisi di-update per frame (`needsUpdate`).
- **Lisensi:** MIT (contoh three.js).
- **Yang berguna:** Kode snowfall paling sederhana yang bisa langsung dipakai; untuk Styx, ganti update-per-frame JS dengan posisi sebagai fungsi `frame` (deterministik) atau shader-based (lihat 7c).
- **Status:** snippet-based, unverified.

### 7c. procedural-weather — SnowSystem shader-based (lihat 6b)
- **URL:** https://github.com/CK42BB/procedural-weather-threejs
- **Apa:** `SnowSystem` class: `THREE.Points`, count default 20.000, `spawnRadius` 50, per-particle flutter + tumble, partikel besar/jatuh lambat/lebih kena angin; vertex shader `SNOW_VERT` + fragment `SNOW_FRAG` di `references/weather-shaders.md`; animasi partikel di vertex shader via `time` + `mod()` wrapping (tanpa update CPU per frame — lebih murah + deterministik).
- **Lisensi:** unknown.
- **Yang berguna:** Versi shader-based (tanpa JS per-frame) lebih cocok untuk Remotion daripada 7b.
- **Status:** snippet-based, unverified.

### 7d. Chiro Visuals — real-time snowfall + accumulation shader (open-source)
- **URL:** https://80.lv/articles/artist-shares-real-time-snowfall-system-built-with-three-js-webgl (artikel; repo GitHub ditaut dari thread kreator — cari "Chiro Visuals snowfall" di GitHub)
- **Apa:** GPU-instanced flakes (soft round shape, jatuh pelan), ice-crystal sparkles, lake system, dan **snow accumulation shader = FBM noise mask in world space** yang menentukan di mana salju mengendap di aspal; bisa import model dan kontrol interaksi salju dengan model itu.
- **Lisensi:** unknown (disebut open-source di artikel; cek repo).
- **Yang berguna:** Teknik akumulasi berbasis FBM world-space — alternatif dari mix-warna 7a, lebih natural untuk tanah tidak rata.
- **Status:** snippet-based, unverified; URL repo langsung TIDAK ditemukan di hasil pencarian (hanya artikel 80.lv) — perlu dicari lagi bila mau dipakai.

**Salju di pohon/tanah:** tidak ada model "pohon bersalju" gratis spesifik yang ditemukan; cara termurah = ambil pohon Kenney/Quaternius (bagian 8) + material putih di mahkota (atau `snowPack` mix dari 7a). Atau pakai winter pack di 8d yang sudah berisi snowy pines.

---

## 8. Model GLB gratis (low-poly)

### 8a. Kenney Nature Kit — SUMBER UTAMA (CC0) ⭐
- **URL:** https://kenney.nl/assets/nature-kit (juga via https://www.tyrbo.ai/free-game-assets/kenney-nature-kit — per-piece GLB download)
- **Apa:** **329 model low-poly** outdoor: pohon (oak, pine, palm, detailed, tall, thin, fat, cone, blocks — plus varian dark/fall), semak, rumput, bunga, batu, tebing (cliff_large_rock, cliff_top_rock, cliff_half_rock, cliff_blockSlope_rock, cliff_cornerLarge_rock, cliff_diagonal_rock, cliff_steps_rock, rock_tallA/B/H, stone_tallA/B), jalan, sungai, pagar, jembatan, tenda, campfire, tanaman. Tiap model GLB sendiri, flat colors, tanpa tekstur.
- **Lisensi:** **CC0 1.0** (public domain, tanpa atribusi, komersial OK).
- **Ukuran:** Median file ~7 KB; pohon median **166 triangles**, tinggi median 1,33 m (skala miniatur — **kalikan ~5x** supaya sejajar karakter/rumah kita). Contoh terukur: Tree Pine Round E = **198 tris, 688 vertices, 15,3 KB, 0,53×1,25×0,53 m** (https://flockbay.com/assets/tree-pine-round-e/).
- **Yang berguna:** Satu pack mencakup hampir semua kebutuhan alam (pohon, pinus, tebing/gunung kecil, batu). Model tebing/cliff = bahan gunung/bukit (susun bertingkat untuk gunung besar). Varian "fall" (daun oranye) berguna untuk musim gugur; varian "dark" untuk malam/badai.
- **Status:** snippet-based, unverified (tapi Kenney CC0 adalah sumber mapan; sudah dipakai banyak proyek).

### 8b. Quaternius Stylized Nature MegaKit via Poly Pizza (CC0) ⭐
- **URL bundle:** https://poly.pizza/bundle/Stylized-Nature-MegaKit-T34GZFA0fm ; pembuat: https://quaternius.com/packs/stylizednaturemegakit.html
- **Apa:** MegaKit alam Quaternius: `tree_broad_01/02/03`, `pine_01/02/03`, `twisted_tree_01`, `bush_01`, `bush_flowers_01`, `grass_01`, `rock_medium_01`, `mushroom_01`, `plant_01`, dll. Pohon Quaternius ~3.600 tris (jauh lebih detail dari Kenney ~166 tris), tinggi 7–10 m (skala realistis).
- **Lisensi:** **CC0 1.0**.
- **Yang berguna:** Pohon hero yang lebih bagus dari Kenney untuk close-up; pine untuk hutan pinus/salju.
- **Model satuan (Poly Pizza, CC0, dari proyek lain yang mencatatnya):**
  - Bamboo (Quaternius): https://poly.pizza/m/xBPj13w3JQ dan https://poly.pizza/m/FUgtfvqgMx
  - Pine Trees (Quaternius): https://poly.pizza/m/oYtDty0fR6
  - Twisted Tree, Dead tree (Kay Lousberg): https://poly.pizza/m/68VK0NzgEZ
  - **Catatan:** Poly Pizza campur CC0 + CC-BY per model — selalu cek halaman model sebelum pakai.
- **Status:** snippet-based, unverified.

### 8c. Polyfork — model satuan siap R3F (gratis, no-attribution)
- **URL katalog:** https://polyfork.dev (contoh: Pine Tree https://polyfork.dev/asset/pine-tree-3ea075)
- **Apa:** Model low-poly satuan dengan GLB + ES module drop-in (`createAsset()`), vertex colors, 1 material. Sudah terbukti dipakai di riset pirate (Polyfork Galleon).
  - **Pine Tree:** 70 tris, 1 material, 1,4×2,24×1,37 m, **GLB 9 KB** — https://polyfork.dev/cdn/pine-tree-3ea075.glb
  - **Climbing Rope:** lihat 1b. **Ridge Windmill / Windmill Pump:** lihat 4c.
- **Lisensi:** Commercial use, no attribution required (mesh juga CC BY 4.0 untuk share/resell dengan kredit).
- **Status:** snippet-based, unverified.

### 8d. Winter pack — snowy pines + snowman (gratis)
- **Free Low Poly Winter Pack (itch.io, Midnight Misfit Studio)** — https://midnight-misfit-studio.itch.io/free-low-poly-winter-props — **24 props salju**: snowy pines, **snowman bersyal merah**, sled kayu, lantern post, birdhouse, tumpukan salju, snow ground tiles. GLB + FBX + Blender + Unity prefabs (dengan Snowfall effect). Lisensi: gratis untuk personal/educational/commercial finished works, no credit; jangan re-sell sebagai source assets. (Rilis 2026-12-05.)
- **Tiny Sampler (itch.io, The Crypt Studios)** — https://semajh.itch.io/tiny-sampler — 12 model gratis (GLB + FBX, 1 mesh + palette texture): pine dari Tiny Woods, **snowman dari Tiny Winter**, campfire, dll. Lisensi: personal + commercial OK; jangan re-sell/share file modelnya.
- **Low Poly Winter Town sample (itch.io)** — disebut di https://itch.io/devlog/1839343/29-free-low-poly-samples-sorted-by-the-kind-of-game-youre-making.amp — berisi snowman, snowy pine, lamp post, gifts, candy cane. Gratis, FBX + GLB, skala meter.
- **Status:** semua snippet-based, unverified.

### 8e. Gunung (mountain) — model spesifik
- **Kenney cliffs (8a)** = bahan gunung paling praktis: susun `cliff_large_rock` + `rock_tallA/B/H` bertingkat + salju putih di puncak (material/vertex color) → gunung low-poly. CC0.
- **"Low Poly Mountain Free" (Sketchfab, Poly Craftsman) — CC BY 4.0:** dipakai sebagai distant peaks di game Powderline (lihat https://powderlinegame.com/credits.html). Cari di Sketchfab dengan filter Downloadable + CC-BY. Perlu atribusi ke Poly Craftsman.
- **Hill terraces (1DesignTool)** — https://1designtool.com/3d/models/greek-acropolis-hill-terraces — bukit bertingkat + tangga zig-zag + pohon zaitun, 4.904 tris, GLB 361 KB, 42×12×39 m, free commercial use. Bukan gunung liar, tapi berguna sebagai bukit berteras (sawah terasering!).
- **Mint — Fold Mountain / Mountain Valley (CC0):** https://mint.gg/free-3d-models/category/rocks-nature — "Fold Mountain Model" 19.578 tris, 1,2 MB; "Mountain Valley Landscape" 18.778 tris, 1,7 MB. **Terlalu berat** (19k tris untuk satu prop) dibanding Kenney (~166 tris) — hanya bila butuh hero mountain close-up.
- **Status:** snippet-based, unverified.

### 8f. Awan (cloud) — model GLB
- **Tidak ditemukan** model GLB awan low-poly gratis yang spesifik. Awan sebaiknya dari kode (drei Clouds / ghibli icosphere / sprite shader — bagian 5), bukan model statis. Jangan buang waktu mencari lagi kecuali ada kebutuhan khusus.

### 8g. Sumber model lain (daftar cepat)
- **Poly Pizza** — https://poly.pizza — 10.000+ model low-poly, per-model CC0 atau CC-BY, download GLB + API publik. Selalu cek lisensi per model.
- **Sketchfab** — filter Downloadable + license CC0/CC-BY (hindari `nc`/`nd`/Standard/Editorial).
- **KayKit** — https://kaylousberg.itch.io — pack CC0 (forest nature, dll), pay-what-you-want ($0 valid).
- **Gobkit** — 79 model CC0 (38 karakter rigged + 41 nature props), GLB polos (lihat https://www.designblocs.com/resources/free-glb-models).
- **3DAssets.dev** — model CC0 satuan (contoh turbin angin 4c): https://3dassets.dev
- **1DesignTool library** — model low-poly gratis, free commercial use, no sign-up: https://1designtool.com (contoh: hill terraces, mountain rescuer, turning blades).

---

## Ringkasan prioritas (apa yang dipakai duluan)

| # | Temuan | Untuk | Kenapa prioritas |
|---|--------|-------|------------------|
| 1 | drei `<Clouds>` (MIT) | Awan apa saja | Sudah R3F, 1 draw call, `speed` = drift; tanpa aset/shader baru |
| 2 | ghibli-threejs sky+clouds (repo sudah dikenal) | Langit + awan Ghibli | Paling cocok gaya kartun kita; drift+wrap built-in; hujan sudah teruji |
| 3 | threejs-weather skill (MIT) | Hujan/badai/salju/petir | Satu skill untuk semua cuaca WebGL; pola blizzard + snowPack + petir-light |
| 4 | Kenney Nature Kit (CC0) | Pohon, pinus, tebing/gunung, batu | 329 model, 7 KB median, tanpa atribusi; satu pack untuk semua set alam |
| 5 | l-system-threejs wind.ts (R3F) + rumus wind WhimsicalGatherer | Pohon bergoyang | Wind shader siap pakai di stack kita; rumus sinus-nya bisa langsung ditempel via `onBeforeCompile` |
| 6 | three.js `LightningStrike` r152 (MIT, vendorkan) | Petir | Satu-satunya petir resmi three.js; deterministik per frame |
| 7 | threejs-grass-water-shaders (WebGL2) | Rumput/daun tertiup angin | Gust noise + InstancedMesh, bukan WebGPU |
| 8 | Quaternius MegaKit via Poly Pizza (CC0) | Pohon hero, bambu, pinus | Lebih detail dari Kenney untuk close-up; bambu CC0 langsung ada link-nya |
| 9 | Mixamo climbing clips (gratis) | Animasi panjat | Satu-satunya sumber clip panjat gratis; perlu retarget ke stickman |
| 10 | WS4 fire viewer + Fire/Smoke skill | Kebakaran hutan | Satu-satunya referensi api-menyebar-lewat-hutan; adaptasi skala kecil |

## Gap jujur (tidak ditemukan — jangan dipaksakan)
1. **Animasi panjat tebing siap pakai untuk stickman** — tidak ada. Jalan keluar: clip Mixamo + retarget, atau koreografi pose tangan di `rig.tsx` (pola yang sudah terbukti untuk pour/dig).
2. **Simulasi kebakaran hutan ringan siap copas** — tidak ada. Jalan keluar: api per-pohon (flame shader/sprite + smoke Points) + pohon berubah warna/menyusut, dinyalakan satu-per-satu mengikuti narasi.
3. **Model GLB awan low-poly** — tidak ditemukan; awan dari kode saja.
4. **Model GLB gunung low-poly ringan yang spesifik** — tidak ada yang menonjol; rakit dari cliff Kenney (CC0) atau pakai "Low Poly Mountain Free" CC-BY dari Sketchfab.
5. **Repo salju yang sudah jadi untuk Remotion/Styx** — tidak ada; pola snowPack + Points shader dari skill di atas yang harus dirakit sendiri.
6. **Daun beterbangan sebagai library** — tidak ada; pola Points + wind noise (bagian 4) yang harus dirakit sendiri.

## Aturan render (pengingat)
- WebGPU-only = TIDAK BISA (three-plume, card-grass, bagian WebGPU compute procedural-weather). Selalu pilih jalur WebGL2/GLSL.
- Semua temuan di atas **unverified** (snippet-based) — uji satu adegan kecil dulu sebelum dipakai di cerita penuh.
- Lisensi "unknown" = baca halaman repo/model sebelum dipakai di video yang dipublikasikan.
