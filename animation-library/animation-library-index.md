# Animation Library — Index

Panduan resmi: `MASTER-SOURCE-LIBRARY.md` (dari user, 2026-12-11). Baca itu dulu.
Satu elemen = satu file `.tsx` di folder kategorinya. Cerita tinggal import dari sini.
Kode elemen TIDAK dicampur ke file cerita.

## Standar tiap modul (dari panduan)
1. Nama animasi. 2. File kode TS/TSX. 3. Deskripsi fungsi. 4. Parameter yang dapat diubah.
5. Contoh pemakaian. 6. Dokumentasi. 7. Pengujian render. 8. Dependensi.
9. Lisensi sumber kalau mengadaptasi kode pihak ketiga.

## Aturan frame (dari panduan)
- Semua gerakan sinkron nomor frame (`useCurrentFrame()` / prop `f`). `interpolate()` buat nilai per frame, `spring()` buat gerak fisik.
- DILARANG: `setTimeout`, CSS animation, `useFrame` buat animasi frame-based di ThreeCanvas.
- Render harus deterministik: frame yang sama = gambar yang sama. Acak wajib berbenih (seed).

## Target API (yang harus diimplementasikan, bukan bawaan library)
`car.drive()` `car.brake()` `car.turn()` `motorcycle.drive()`
`character.walk()` `character.run()` `character.jump()` `character.punch()`
`camera.follow()` `camera.zoom()` `effects.smoke()` `effects.explosion()` `environment.rain()`

Status jujur: **ADA** = kode beneran sudah ada (lokasi dicatat), **DIBANGUN** = lagi dibuat, **BELUM** = belum ada.

## vehicles/
- `car-drive.tsx` — **ADA** (sekarang: `MovingCar` di kit `src/engine/motion/motion.tsx`, CARA MOBIL JALAN). Maju per frame, roda muter sebanding kecepatan, bodi goyang, asap knalpot.
- `wheel-rotation.tsx` — **ADA** di dalam kode mobil (sudut roda = −jarak/radius); dipisah pas migrasi.
- `vehicle-braking.tsx` — **DIBANGUN** (lampu rem, hidung nunduk, melambat + sopir di dalam).

## motorcycles/
- `motorcycle-drive.tsx` — **BELUM**. Pola sama kayak mobil, ganti bentuk + pengendara.

## characters/ + character-actions/
- `characters/bree-agung.md` — **ADA** (2026-12-11): karakter Bree (Muse: bean teal, antena bola lampu, emblem inti dada, scale 0,85) + Agung (user/guru: bean dewasa, rambut hitam, kaos navy) sebagai entri cast rig (`who: 'bree' | 'agung'` di charparts lite + full, antena di headTex, emblem di bodyTex shirt). Uji render: video `19_gurudanmurid` + stills `video-skills/guru-dan-murid/stills/`.
- `walking.tsx` — **ADA** (aksi `walk` di rig kit).
- `running.tsx` — **BELUM** (yang ada `tiredWalk`). `fighting.tsx` — **BELUM**.
- `character-actions/jumping.tsx` — **ADA** (aksi `jump` di rig kit lite, siklus 48 frame: jongkok -> dorong -> melayang -> mendarat jongkok -> berdiri; modul = kode persis sama + dokumentasi). Uji render: `video-skills/test-loncat/stills_test/` b/c/d + f/g side.
- `character-actions/squatting.tsx` — **ADA** (aksi `squat` di rig kit lite; fase jongkok dari loncat ditahan, helper `crouch` yang sama). Uji render: `a_jongkok_ditahan` + `e_jongkok_side`.
- Aksi rig yang sudah ada: idle/walk/talk/push/point/cross/flex/shrug/slump/bounce/cheer/tired/tiredWalk/wink/lookSide/think/present/proud/eureka/pull/wave + throw/scoop/dig/plant/harvest/cook/cut/pour + jump/squat (2026-12-11, lite saja; chars_full belum).
- Reaksi berantai terkejut->menghindar->oleng->jatuh — **ADA di level adegan** (`src/videos/test_ayam/set.tsx`, fungsi `otongAt`): gabungan aksi rig (walk/cheer/wave) + transformasi badan poros kaki (lompat mundur, ayunan oleng membesar, rotasi jatuh mempercepat, pantulan rebah) + debu/bulu. Belum jadi modul file sendiri; pola ini yang dipakai kalau cerita butuh reaksi serupa.

## animals/
- `animals/chicken-run.tsx` — **ADA** (ayam berlari dari kode: kaki siklus lari berlutut bergantian, sayap mengepak, kepala maju-mundur, badan bobbing; deterministik per frame, kaki tidak tembus tanah). Skala default (2026-12-11, dinaikkan atas koreksi user): tinggi ~0,35 m = ±0,35 tinggi Otong (di adegan test_ayam scale 0,92 → ±0,32× Otong, sampai betis/lutut bawah); ayam asli rasio 0,24 manusia (lihat `utilities/scale-reference.md`), ukuran asli 0,28× bikin kaki kekecilan/kurang kebaca, jadi dinaikkan dikit + kaki ditebalkan — tetap jauh di bawah pinggang (sebelumnya pernah kegedean 0,71× sepinggang). Bulu beterbangan di adegan ikut proporsional (±0,10 m). Uji render: `video-skills/test-ayam/stills_test/` f0066/f0088 (lama, kegedean) + `ayam_ukuran_bener.png`/`ayam_samping_otong.png` (0,26×) + `ayam_naik_kaki_kelihatan.png`/`ayam_naik_samping_otong.png` (baru, kaki kebaca).

## camera/
- `cameraSway` — **ADA** di motion.tsx. Follow/zoom/pan/tilt/orbit — **BELUM** jadi modul; tata bahasa F03 ada di catatan.

## environment/
- Ombak (`waveH`, `Sea`), gelombang raksasa, hujan, awan — **ADA** di motion.tsx.

## particles/ + visual-effects/ + effects/
- Uap (`Steam`), gelembung sup, minyak menyebar, buih — **ADA** di motion.tsx.
- Api, ledakan, debu, salju, percikan — **BELUM**.

## objects/
- Bendera (`Flag`), layar (`Sail`) — **ADA** di motion.tsx.
- `objects/rumah-desa.tsx` — **ADA** (2026-12-11, penerapan pelajaran Cheoma): komponen `RumahDesa` rumah kampung Indonesia berparameter + seed — ruang/bay 2-4, lebar ruang, dalam, tinggi dinding, panggung kayu+umpak atau pondasi batu, teras+tiang, atap limasan/joglo/pelana versi flat + garis genteng, warna dinding/atap/kayu/pintu (kosong = palet kampung dari seed), seed mengatur ruang pintu/jendela samping/pilihan warna. Detail: balok dinding, tiang sudut/pembagi ruang, jendela berkusen+palang, pintu berdaun, tangga masuk, juluran atap. Skala: pintu 1,50 (±1,07 tinggi manusia dunia kita, Otong 1,01 — pintu jelas lebih tinggi dari Otong). Mandiri (react saja, outline inverted-hull sendiri, tidak import three/kit). Cara memparameterkan terinspirasi Cheoma (MIT, midagedev), bentuk kampung Indonesia. Uji render: adegan `src/videos/test_rumahdesa/`, stills `video-skills/test-rumahdesa/stills_test/utama_2rumah_otong.png` (limasan 3 ruang vs pelana 2 ruang panggung + Otong) + `dekat_rumah_kiri.png` (detail teras/kusen/genteng). 2026-12-11 ditambah: `pintuBuka` 0..1 (daun pintu berengsel ayun ke luar ke teras, digerakkan adegan dari nomor frame), `pintuBay` override, `interior` (cangkang berongga + lubang pintu beneran + ruangan berisi tempat tidur/meja+kursi/rak/lampu gantung + plafon/balok + jendela sisi dalam + gagang pintu dalam, kamera bisa beneran di dalam ruangan), `potongDepan` (dollhouse: atap+dinding depan disembunyikan — DITOLAK user 2026-12-11 buat adegan masuk rumah, shot interior pakai kamera di dalam ruangan). Uji: adegan `src/videos/test_masukrumah/` (jalan -> buka pintu -> masuk -> kamera di dalam ruangan: berbalik, tutup pintu dari dalam, jalan masuk ruangan, tetap kelihatan), bukti still `video-skills/test-masukrumah/stills_test/f0236_dalam_baru.png` (kode diperbaiki 2026-12-11, video lama belum dirender ulang atas perintah user). Belum: tekstur papan/anyaman, varian joglo belum di-render uji.

## cinematography/ + transitions/ + utilities/ + examples/ + tests/
- **BELUM** ada file kode. Uji render tiap modul dicatat di sini pas modulnya dibuat.

## Catatan migrasi
Kode lama masih ngumpul di `motion.tsx` (19 bagian CARA). Migrasi elemen per elemen ke struktur ini;
tidak ada yang dihapus sebelum penggantinya jadi + terbukti jalan. Sumber belajar per modul: lihat panduan
(Remotion, Three.js, R3F, drei, GSAP, Mixamo, dll) — dipelajari isinya lalu DIGABUNG jadi kode kita,
bukan disalin mentah, bukan cuma dikumpulin tautannya.
