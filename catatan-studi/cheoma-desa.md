# Cheoma (처마) — generator desa prosedural Joseon, dipelajari 2026-12-11

Sumber: https://github.com/midagedev/cheoma — dibaca dari kode sumbernya (clone dangkal,
±65 MB; `src/` 4,7 MB JS murni, `assets/` 23 MB isinya 6 mp3 musik/ambience).
Tidak dijalankan, tidak di-install (isi repo gagal cek risiko eksekusi; hanya dibaca sebagai teks).

## Repo ini sebenarnya apa

- Generator **prosedural** arsitektur + desa Korea era Joseon di three.js: hanok (rumah
  tradisional), istana, kuil gunung, rumah genteng (giwa) + rumah jerami (choga), plus
  terrain, dinding, sawah, hutan di sekitarnya. Tumbuh dari satu seed.
- Stack: three.js 0.185.1 (peer, dipin persis), ES module murni tanpa framework di `src/`,
  app Svelte 5 + Vite. **Nol dependensi runtime.** Lisensi kode **MIT** (© 2026 midagedev).
- Produk utamanya bukan demo: paket npm + CLI + **plan JSON deterministik** (seed sama →
  byte sama) berisi parcel, jalan, sawah, fitur. Ada ekspor glTF/GLB dan map-data
  (collider, metadata, grid ketinggian terrain) buat game engine.
- **Tidak ada model GLB sama sekali.** Semua bangunan dibangun dari kode primitif +
  geometri prosedural. Semua tekstur digambar di canvas saat runtime (`builder/palette.js`,
  21 fungsi pembuat tekstur canvas: genteng, pintu kisi, dinding tanah, jerami, batu kali,
  dancheong/polas warna). Satu-satunya aset biner = 6 mp3 di `assets/audio/`
  (lisensi audionya tidak terverifikasi dari yang dibaca — jangan dipakai).
- Skala kontinu: rumah tunggal → dusun → desa → kota → ibu kota berdinding, satu slider.
  Waktu/musim/cuaca, kamera drone satu-take, jalan kaki first-person, ayam + asap dapur
  buat ambience dekat.

## Mekanik inti bangunan (ini yang bikin nggak pasaran)

### 1. Rumah = parameter sistem bay (칸/kan), bukan satu kotak
`src/params.js` — preset per kelas bangunan (istana/kuil/choga/giwa) isinya angka arsitektur
asli dalam meter: jumlah bay depan/samping, lebar bay tengah > tengah-samping > ujung
(3,7 / 3,1 / 2,7 m), tinggi & radius tiang, entasis (tiang menggembung di bawah-tengah,
`LatheGeometry` profil di `builder/giwa.js:colGeom`), tiang sudut miring masuk + lebih
tinggi, tinggi podium/pondasi, juluran atap (eave overhang 1,55 m), kemiringan atap,
kelengkungan profil atap, angkat ujung atap (cornerLift), dst.
→ Rumah beda kelas = beda parameter, bukan beda model. Rumah kita sekarang: 1 kotak dinding
+ 2 kotak atap miring, tanpa parameter apa pun. Ini akar "pasaran"-nya.

### 2. Atap adalah permukaan melengkung hasil rumus, bukan dua bidang datar
`src/builder/roof.js` (873 baris):
- Profil atap = integral kurva kemiringan: curam di bubungan, melandai ke tepi
  (`makeRoofDropCurve`, slope(v) = s1+(s0−s1)(1−v)^q diintegralkan). Atap cekung khas Asia.
- Tepi atap naik di sudut (`cornerLift × |u|^1.7 × v²`) dan menjulur keluar di sudut
  (planCurve) — siluet atap hidup, tidak kaku.
- Permukaan dibangun sebagai grid BufferGeometry 48×22 dari fungsi titik (u,v) → (x,y,z),
  UV mengikuti meter dunia supaya tekstur genteng skalanya konsisten.
- Di bawah tepi atap ada kasau (rafters, `buildRafters`) berderet — detail yang kebaca
  dari bawah/samping. Bubungan + ornamen ujung (chwidu, extrude dari Shape 2D).
- Atap jerami (`buildThatchRoof`): permukaan membulat tebal + **pinggiran jerami berjumbai**
  dua lapis (potongan terang + ujung lepas menjuntai, jitter hash deterministik,
  vertexColor lebih terang) + tali pengikat melingkar (TubeGeometry) + jaring tali di atas
  permukaan. Jerami dibaca dari pinggirannya, bukan dari teksturnya saja.

### 3. Dinding dirakit per bay dengan peran per sisi
`src/builder/walls.js` + `builder/giwa.js:edgeRole`:
- Tiap sisi footprint diklasifikasi dari koordinat: sisi halaman = pintu lipat kisi,
  sisi belakang = dinding papan, sisi luar = dinding plester. Satu loop dinding melayani
  denah ㅡ (lurus), ㄱ (L), ㄷ (U) — bentuk denah beda, kode sama.
- Dinding per bay: plester bawah + balok tengah kayu + jendela kisi atas (fraksi tinggi
  parameter), panel pintu 2–4 daun tergantung lebar bay, panel mundur sedikit dari muka
  tiang. Detail bukaan (kusen, engsel/hardware) dari assembler terpisah
  (`opening-details.js`), diplan dulu (`opening-detail-plan.js`) baru dibangun.
- Dinding rumah jerami naik mengikuti kurva bawah atap — tidak ada celah "topi melayang"
  antara dinding dan atap.

### 4. Variasi rumah dari seed, bukan copy-paste
- RNG deterministik mulberry32 (`src/rng.js`, 20 baris): seed sama → bangunan sama persis.
  Hash string buat seed per bagian.
- `village/house-diversity.js`: bentuk denah (lurus/L/U), jumlah bay, sayap tambahan dipilih
  dari skor rumah tangga (rank, kekayaan, luas tanah, tier permukiman) + seed — rumah besar
  langka di desa, ekor distribusi muncul di kota. Denah yang tidak muat di tanahnya
  diturunkan kelasnya oleh solver fit, bukan dipaksa.
- Warna per rumah lewat `instanceColor`, bukan material baru (nol draw call tambahan).

### 5. Desa direncanakan dulu sebagai data, baru dibangun
`src/village/plan.js` (1.092 baris) + `parcels.js` + `roads.js` + `site.js`:
- Prinsip tata letak 배산임수: gunung di belakang, air di depan. Terrain, sungai berkelok
  (meander sinus), sawah terasering, hutan — semua dari seed.
- Jalan hierarkis: jalan besar 17,5 m / sedang 5 / kecil 3,4 / gang 2,4 m, jalurnya
  **organik melengkung** (`organicPath`: garis A→B + gelombang sinus berkomponen),
  bercabang, dipangkas saat menabrak jalan lain/poligon.
- Parcel (tanah rumah): bentuk tidak persegi sempurna (variasi seed), dinding tanah liat
  keliling, gang antar-rumah, jarak mundur dari jalan, cek bayangan matahari antar-rumah
  (`parcelSunBlocked` — rumah tidak boleh menaungi halaman tetangga), orientasi menghadap
  jalan/halaman.
- Populate terpisah dari plan: plan = JSON murni (bisa di Node/worker), geometri dibangun
  dari plan. Hutan 14–40 ribu pohon dihitung di Web Worker, hasilnya matriks InstancedMesh.

### 6. "Hidup" itu lapisan tersendiri: yard life + props + ambience
- `village/yard-layout.js` (828) + `yard-life-plan.js`: halaman tiap rumah diisi kehidupan
  sesuai musim — persiapan benih musim semi (mangkuk air, keranjang benih), panen musim
  gugur (bangku perontok, ikatan jerami, tumpukan sekam), bahan bakar musim dingin
  (tumpukan kayu bakar 8–14 batang). Isi halaman bercerita musim + pekerjaan.
- `src/props/` — properti desa dari primitif kode, tiap satu fungsi `buildX({seed, scale})`:
  tumpukan jerami miring berikat tali, lesung + alu bersandar, jige (gendongan kayu A),
  pagar ranting anyam (tiang + 2 palang + ranting tegak rapat berjitter), **kandang ayam**
  berkaki dengan jeruji depan + atap jerami, sumur, gentong fermentasi (jangdokdae),
  batu pijakan, dinding batu susun, patung penjaga desa, tiang sotdae. Semua jitter kecil
  dari seed: miring sedikit, tinggi tidak rata — ketidaksempurnaan yang disengaja.
- Ambience (`src/env/`): asap cerobong dapur (sprite billboard naik, drift angin, kuat di
  fajar/senja = jam masak, warna ikut waktu; deterministik hash, tanpa Math.random),
  ayam berkeliaran (`animals.js`), critters, rumput bergoyang, kelopak beterbangan,
  embun/motes, lampion bergoyang, cahaya jendela malam, kabut tepi, bayangan awan berjalan.
- Pencahayaan: rim light Fresnel diinjeksi ke material (bukan post pass) — outline cahaya
  hanya muncul saat matahari benar-benar di belakang subjek. Satu rantai post:
  render → grade/rim → bokeh → bloom → flare → outline → output (ACES sekali di akhir).
  Lampu dari pool tetap (nambah PointLight = recompile semua material).

## Yang bisa digabungkan ke perdesaan kita (urut nilai)

1. **Rumah berparameter ala bay** — ganti `VillageHouse` kotak kita jadi komponen
   `RumahDesa({seed, lebar, dalam, tinggiDinding, julurAtap, warnaDinding, warnaAtap, ...})`
   dari primitif Toon3D: pondasi rendah, tiang sudut + tiang teras, dinding dengan balok
   tengah, jendela berkusen + kisi, pintu berdaun, teras depan. Parameter dari seed →
   tiap rumah beda tapi satu keluarga. Ini obat langsung "pasaran".
2. **Atap melengkung + pinggiran** — permukaan atap dari fungsi (u,v) grid seperti roof.js
   versi sederhana (cekung dikit + ujung naik dikit), genteng = garis-garis di tekstur
   canvas / garis InkLines, bubungan silinder, kasau di bawah juluran atap. Buat atap
   jerami/ijuk: pinggiran berjumbai dua lapis + tali pengikat — siluetnya langsung desa.
3. **Detail khas kampung sebagai props seed** — pola `buildX({seed, scale})` persis semangat
   library kita: kandang ayam, jemuran, tumpukan kayu bakar, lesung, sumur + timba,
   gentong/tempayan, pagar bambu anyam (ranting tegak berjitter), batu pijakan, gerobak,
   tumpukan jerami. Satu file per elemen di animation-library/objects, jitter dari seed
   deterministik (hash frame/seed, bukan Math.random).
4. **Halaman bercerita (yard life)** — rumah jangan berdiri di rumput kosong: halaman tanah
   dipadatkan, jalan setapak batu, kebun kecil, kayu bakar, jemuran, kandang — dipilih dari
   seed + musim/cerita. Ini yang bikin "desa hidup" vs "rumah di lapangan".
5. **Tata letak organik** — jalan melengkung (bukan lurus penggaris), rumah tidak segaris
   rapi: jarak mundur beda-beda, rotasi kecil beda-beda, ukuran/warna beda dari seed,
   gang sempit antar-rumah, pagar + gerbang kecil. Prinsip gunung-belakang air-depan bisa
   jadi komposisi latar: bukit di belakang, sungai/sawah di depan.
6. **Asap dapur + ambience deterministik** — pola smoke.js: partikel sebagai fungsi murni
   dari waktu (hash + fase), kuat di jam masak. Di kita: fungsi nomor frame f, sama persis
   pola Steam yang sudah ada — tinggal anchor di cerobong/atap dapur + drift angin.
7. **Plan dulu, bangun kemudian** — buat adegan desa: tulis data tata letak (posisi rumah,
   jalan, pohon, props) sebagai array/JSON dari seed, set.tsx tinggal membaca. Ganti seed =
   desa lain tanpa nulis ulang kode. Deterministik penuh, cocok render frame.
8. **Variasi warna nol biaya** — warna dinding/atap per rumah dari palet kampung dipilih
   seed; di kita cukup prop warna per komponen (sudah begitu), yang ditambah: palet
   terkurasi + aturan konsistensi (kusen ikut warna pintu, dsb — pola spion aventador).

## Yang tidak cocok / batasan + cara ngakalinnya

- **Gaya painterly semi-realistis + post berat** (bokeh, bloom, ACES, rim Fresnel, DoF):
  bertabrakan gaya flat outline hitam kita dan berat di render CPU. Ambil siluet + detail
  strukturnya, buang shader-nya. Kesan sore cukup warna langit + cahaya hangat engine kita.
- **Skala raksasa** (ibu kota, 40 ribu pohon, worker, LOD, instancing): kita adegan 1 jalan
  desa, bukan kota. Ambil prinsip instancing buat pohon/pagar berulang kalau perlu, bukan
  sistemnya.
- **Arsitektur Joseon spesifik** (dancheong, bracket set, kisi hanji): jangan ditiru
  bentuknya — rumah kita harus kampung Indonesia (genteng tanah liat, dinding papan/
  anyaman bambu, teras + jemuran, atap pelana/joglo sederhana). Yang diambil: cara
  memparameterkan dan merakit per bay, bukan ornamen Koreanya.
- **Clock-based ambience** (update(dt), tween, damping): semua gerakan lingkungan mereka
  fungsi waktu berjalan. Di kita ditulis ulang fungsi nomor frame — pola hash+fase mereka
  justru gampang dikonversi karena deterministik.
- **Tekstur canvas detail** (genteng, tanah, jerami): di gaya flat kita tekstur realistis
  akan tabrakan. Versi kita: garis pola sederhana (garis genteng, garis papan, anyaman)
  warna flat + outline.
- Lisensi: kode MIT — pola boleh dipelajari/diadaptasi dengan atribusi. Audio mp3 jangan
  dipakai (lisensi tidak terverifikasi). Referensi historis mereka sebagian berlisensi
  terbatas (docs/credits.md) — itu urusan riset mereka, bukan aset yang kita ambil.
- Jujur: repo tidak dijalankan (gagal cek risiko eksekusi + aturan tidak install);
  mekanik dari baca kode sumber + README + docs. Isi plan JSON dan hasil visual tidak
  diverifikasi langsung. File yang dibaca dalam: params.js, builder/giwa.js, roof.js,
  walls.js, palette.js (daftar fungsi), props/choga.js + daftar props, village/plan,
  parcels, roads, house-diversity, yard-life-plan, env/smoke, animals, trees, rng.js,
  README, LICENSE, credits.md (kepala).
