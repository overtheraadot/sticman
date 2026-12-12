# Aventador 3D Configurator — catatan belajar (2026-12-11)

Repo: https://github.com/moizahmad418/aventador-3d-configurator
Dibaca dari kode sumber asli (clone dangkal, 7 file JS di `src/app/`), bukan cuma README.

## Fakta repo

- **Stack:** Three.js murni (v0.132.2, versi 2021), BUKAN React/R3F. UI pakai jQuery, bundler webpack, animasi kamera pakai Tween.js. Semua kode app cuma ±1.100 baris di 7 file: `app.js`, `baseEngine.js`, `cameraController.js`, `sceneManager.js`, `interface.js`, `utilities.js`, `config.js`.
- **Asal-usul:** kode aslinya proyek "automotive-configurator" oleh RendercodeNinja / Sethu Raj (header tiap file + package.json nunjuk repo itu). Repo moizahmad418 ini salinan/fork-nya buat portofolio.
- **Lisensi kode:** MIT.
- **Model:** Lamborghini Aventador GLB 13 MB, diunduh dari tf3dm.com lalu dioptimasi di Blender (kata README). **Lisensi modelnya TIDAK jelas** — tf3dm bukan sumber CC0, dan merek Lamborghini-nya sendiri berhak cipta. Model ini TIDAK boleh dipakai di video kita. File Blender sumbernya ikut disertakan (`src/blender-source/`, ada tekstur atlas + tekstur lampu rem/sein/mundur yang ternyata tidak dipakai kodenya).
- **Aset lain:** panggung/stage GLB 1,2 MB (lantai aspal + latar), environment EXR 1,6 MB (`royal_esplanade_1k.exr`, HDRI buat pantulan cat), musik latar MP3.
- **Tidak ada:** pintu kebuka, lampu nyala/mati, roda muter, mobil jalan. Mobilnya diam total — yang bergerak cuma kamera. Tidak ada AnimationMixer sama sekali di kode.

## Mekanik inti (cara kerjanya di kode mereka)

### 1. Konfigurasi digerakkan data (`meta.json` + `sceneManager.js`)
Ini ide paling rapi di repo ini. Semua pilihan konfigurasi didefinisikan di satu file JSON:
tiap kategori (warna bodi, warna spion, desain velg, warna velg, warna kaliper) punya
daftar pilihan + `target` = **nama material** di dalam model (`Mt_Body`, `Mt_AlloyWheels`,
`Mt_BrakeCaliper`, dst) + indeks default.

Ganti warna = `model.traverse()` keliling semua mesh, kalau `obj.material.name === target`,
ganti `obj.material.color`. Ganti desain velg = dua set velg sudah ada di dalam GLB
(`Obj_Rim_T0A` dan `Obj_Rim_T0B`), yang tidak dipilih di-`visible = false`.
Jadi "ganti part" bukan load model baru — semua varian sudah ditanam di model, tinggal
tampil/sembunyi. UI-nya (`interface.js`) dibangun otomatis dari meta.json yang sama:
tambah warna baru cukup edit JSON, tombol swatch muncul sendiri.

Detail kecil yang pinter: kalau warna bodi diganti dan spion belum pernah diwarnai manual,
spion ikut warna bodi (logika di `interface.js`). Warna web di-convert
`convertSRGBToLinear()` biar tidak pucat di renderer sRGB.

### 2. Cat metalik realistis = environment + tone mapping (`baseEngine.js`)
Kilap catnya bukan dari lampunya doang, tapi tiga lapis:
- **HDRI environment:** file EXR dimuat, diolah PMREMGenerator jadi envMap, dipasang ke
  `scene.environment` → semua material PBR memantulkan lingkungan itu. Ini yang bikin
  bodi mobil kelihatan seperti cat beneran.
- **Dua RectAreaLight** besar (12×6, intensitas 8) kiri-kanan atas — lampu studio
  berbentuk bidang, pantulannya di bodi membentuk garis highlight panjang khas foto mobil.
- **ACESFilmicToneMapping + sRGBEncoding** — filmic look, highlight tidak meledak putih.
- Fog hitam 30–100 buat melembutkan tepi lantai panggung biar menyatu ke latar hitam.

### 3. Kamera dua mode (`cameraController.js`)
- **Mode sinematik:** 9 shot kamera yang sudah dikoreografi (titik awal, titik akhir,
  rotasi tetap, durasi 5–12 detik per shot), dirantai pakai Tween.js `chain()`.
  Kamera meluncur pelan dari satu sudut ke sudut lain — total ±66 detik — lalu
  otomatis pindah ke mode orbit. Rotasinya tetap per shot (tidak lookAt), jadi
  framing-nya hasil koreografi manual, bukan hitungan.
- **Mode orbit:** OrbitControls dengan batas ketat: pan mati, zoom 16–32,
  sudut vertikal dibatasi (tidak bisa lihat dari bawah tanah / tepat dari atas),
  damping halus, autoRotate sangat pelan (0,05). Batas-batas ini yang bikin
  pengguna tidak pernah dapat sudut jelek.
- Transisi antar mode ditutup layar fade hitam 900ms (`app.js` skipIntro) — trik
  sederhana biar lompatan kamera tidak kelihatan.

### 4. Bayangan bakar (baked shadow)
Di bawah mobil bukan bayangan real-time: ada bidang `Mt_Shadow_Plane` dengan tekstur
bayangan hasil render Blender, diganti materialnya jadi MeshBasicMaterial transparan.
Murah, selalu lembut, tidak berubah walau lampu berubah. Cocok karena mobilnya diam.

### 5. Alur app (`app.js`)
LoadingManager → preloader → tombol start → sinematik + musik fade-in → selesai/skip →
fade hitam → mode orbit + panel konfigurasi muncul. State-nya sederhana: callback
`setOnEntityColor` / `setOnEntityVisible` dari UI ke SceneManager.

## Yang bisa diambil buat kita (digabung ke sistem kita)

1. **Pola meta.json → target nama material.** `MovingCar` kita sekarang warna bodi sudah
   jadi prop. Pola ini bisa memperluas: satu objek konfigurasi per kendaraan
   (warna bodi, warna velg, warna jok, varian bak/pickup/sedan tampil-sembunyi)
   yang dibaca komponen — cerita tinggal pilih konfigurasi, tidak utak-atik kode mobil.
   Varian part tampil/sembunyi juga pola yang sama dengan velg mereka: tanam dua
   varian di komponen, pilih satu. Ini persis semangat library kita.
2. **Koreografi shot kamera sebagai data.** Daftar shot mereka (titik awal/akhir +
   rotasi + durasi) itu pada dasarnya shot list. Versi kita: shot list per adegan
   dengan posisi kamera awal/akhir + frame mulai/selesai, diinterpolasi dari nomor
   frame. Berguna buat adegan "pamer objek" (mobil baru Pak RT, motor baru) —
   kamera meluncur mengelilingi objek diam, objeknya yang jadi bintang.
   Orbit mengelilingi objek = posisi kamera di lingkaran: sudut = f × kecepatan,
   x/z dari sin/cos, selalu lookAt objek. Deterministik penuh.
3. **Batas sudut kamera.** Pelajaran framing: batasi sudut vertikal dan jarak
   supaya tidak pernah dapat sudut jelek. Buat kita ini aturan staging kamera,
   bukan kode orbit.
4. **Fade hitam buat nutup lompatan kamera** — kita sudah punya dissolve antar shot;
   ini pengingat trik yang sama.
5. **Bayangan bakar** — kita sudah pakai blob shadow; pola mereka mengkonfirmasi
   itu pilihan yang benar buat objek diam/bergerak pelan. (drei ContactShadows
   kemarin juga kesimpulan sama.)
6. **Spion ikut warna bodi** — detail konsistensi kecil: bagian yang warnanya
   "mengikuti" bodi jangan sampai ketinggalan pas warna diganti. Berlaku juga
   buat bemper/atap mobil kita kalau nanti bisa ganti warna per cerita.

## Yang TIDAK cocok buat kita + cara ngakalinnya

- **Model realistis 13 MB + tekstur atlas:** gaya kita flat + outline, render CPU
  lokal ±1 menit/still. Model seberat ini tidak masuk. Lagipula lisensi modelnya
  tidak jelas + merek Lamborghini. Ambil polanya, bukan modelnya.
- **HDRI EXR + RectAreaLight + PBR metalik:** cat metalik realistis bertabrakan
  dengan gaya flat kita. Kalau suatu hari butuh "mobil mengkilap" versi kartun:
  cukup highlight putih bentuk bidang panjang di bodi (garis kilap) yang bergerak
  sedikit mengikuti kamera — kesan metalik tanpa PBR. Environment map lokal juga
  berat buat render CPU.
- **Clock-based semua:** Tween.js, OrbitControls damping, setInterval fade,
  requestAnimationFrame — tidak ada yang deterministik. Semua teknik kamera di
  atas harus ditulis ulang sebagai fungsi nomor frame (interpolate/spring),
  sesuai aturan library. Tween rantai mereka = di kita: segmen waktu per shot
  di timeline.
- **Three versi lama (0.132):** API-nya sudah berubah banyak (`outputEncoding`,
  `sRGBEncoding` sudah diganti di versi baru). Kode mereka tidak bisa ditempel
  mentah ke kit kita — memang tidak perlu, yang diambil mekaniknya.
- **jQuery UI:** tidak relevan, UI kita tidak ada; konfigurasi kita dari script cerita.

## Jujur, batasan catatan ini

- Repo tidak dijalankan (tidak install/build) — mekanik dibaca dari kode sumber.
  Klaim visual (kilap cat, bayangan) dari membaca kode + screenshot repo, bukan
  hasil render sendiri.
- Isi GLB tidak dibongkar; nama material/objek diketahui dari meta.json + kode
  yang mencarinya. Ada tidaknya animasi tertanam di GLB tidak terverifikasi —
  yang pasti kodenya tidak pernah memutar animasi apa pun.
- Tekstur lampu (rem/sein/mundur) ada di folder Blender tapi tidak dirujuk kode
  mana pun — sisa dari proses optimasi model, bukan fitur.
