# Kamera — cara kerja kit kita + aturan praktis + kesalahan yang pernah kejadian

Ditulis 2026-12-11 atas perintah user ("pelajari lagi bagian kamera" — Muse kurang
pinter bagian kamera: copy-paste, diam, komposisi longgar, dollhouse padahal
seharusnya kamera di dalam ruangan). Ini catatan belajar, bukan kode adegan.
Baca file ini SEBELUM menulis `takes.ts` cerita/test apa pun.

Sumber yang dibaca isinya:
- `src/engine/camera/takes_api.ts` (36 baris — tipe yang ditulis cerita)
- `src/engine/camera/camera.ts` (313 baris — solver-nya)
- Grammar F03 (Ricks Clips, diukur dari 3 video ±65 dtk) yang user setujui
  2026-12-08 ("pakai aja") — tercatat di `~/MEMORY.md`
- Audit kekurangan `~/workspace/video-skills/kekurangan-audit.md` §5 (CAM1–CAM5, CP-2)
- Catatan drei.md (Trail/Float), aventador-configurator.md (shot list sebagai data,
  batas sudut orbit)
- Kasus nyata: test_ayam (kamera telat), test_masukrumah (dollhouse ditolak user),
  podcast + test_mobil interior (komposisi longgar), horror (44% dead-on)

---

## 1. Cara kamera kit kita bekerja (dari kode)

### Prinsip: kamera TIDAK ditulis sebagai koordinat, tapi sebagai SUBJEK + UKURAN SHOT
Cerita menulis `takes.ts`: daftar `Take` (satu take = satu shot nyambung), tiap take
punya `keys: Setup[]`. Satu key = `K(at, sub, size, az, el, fov, opsi)`.

- `at` — detik nyata (absolut) key ini. Arti persisnya lihat §1.4, ini sumber
  kesalahan timing paling sering.
- `sub` — subjek yang dibingkai: nama karakter (`'otong'`), `'hand:otong'`
  (tangan kanan + keranjang), `'arms:otong'` (kepala + kotak gestur lengan),
  `'prop:nama'` (prop dari `PROPS`: `[pusat, radius | [setengahLebar,
  setengahTinggi, setengahDalam]]`), `'pos:x,y,z,r'` (titik literal),
  `'cart:N'`, `'car:N'`. Boleh gabungan: `['otong', 'prop:pintu']`.
- `size` — `ECU | CU | MCU | MS | FS | WS | EWS`. Ini yang menentukan subjek
  mengisi frame seberapa (angka persisnya §1.2).
- `az, el` — arah kamera dari subjek dalam derajat. `az 0` = kamera di +z
  menghadap −z (lurus dari depan, "dead-on"). `el` = ketinggian sudut kamera.
- `fov` — fov vertikal. Di takes kita biasanya 40–44.

Posisi kamera **diselesaikan (solve) tiap frame** oleh `solveFit()` di `camera.ts`:
titik-titik kunci subjek (kepala, dagu, pipi, kaki, tangan — dari forward kinematics
rig, fungsi `charPts()`) diproyeksikan, lalu jarak + offset kamera dicari iteratif
(14 iterasi) supaya kotak titik-titik itu pas masuk **rect NDC** ukuran shot-nya.
Gerakan kamera (push/arc/crane) menganimasikan parameter framing, bukan koordinat
mentah — jadi subjek tidak bisa hanyut keluar frame gara-gara gerakan.

**Konsekuensi penting:** solver tidak tahu dinding/lantai/props. Dia cuma tahu
subjek + rect + arah. Kamera hasil solve bisa berada di dalam dinding, di luar
rumah, atau menembus atap — tidak ada collision. Ini akar masalah dollhouse (§4.1).

### 1.2 Ukuran shot = rect NDC (subjek mengisi frame seberapa)
Dari `camera.ts` (`SINGLE`, `RECT_SINGLE_BIG`, `RECT_GROUP`), NDC −1..1:

| size | subjek tunggal | artinya |
|---|---|---|
| ECU | lebar kepala 1,0× lebar frame, puncak kepala y=0,95 | wajah memenuhi frame |
| CU | lebar kepala 0,8, puncak y=0,85 | close-up wajah |
| MCU | lebar kepala 0,6, puncak y=0,80 | kepala + bahu |
| MS | lebar kepala 0,46, puncak y=0,76 | pinggang ke atas |
| FS | rect x ±0,8, y −0,8..0,7 | badan penuh, masih rapat |
| WS | rect x ±0,5, y −0,62..0,1 | subjek separuh lebar frame — banyak ruang kosong |
| EWS | rect x ±0,3, y −0,5..−0,1 | subjek kecil di tengah dunia |

Grup (subjek >1 atau prop): rect mirip tapi sedikit lebih longgar
(MS grup x ±0,66; WS grup x ±0,48, y −0,6..0,3).

**Pelajaran komposisi:** WS/EWS itu *memang* menyisakan langit/tanah kosong —
itu definisinya. Komposisi longgar yang dikeluhkan user hampir selalu karena
size terlalu besar (WS padahal cukup FS/MS) atau kotak prop terlalu besar (§4.3),
bukan karena solver-nya rusak.

### 1.3 Gerakan bawaan — dan cara tidak sengaja mematikannya
Kalau opsi tidak ditulis, kamera **sudah bergerak sendiri**:
- **Push creep:** `push` default 1,05, diperkuat `CREEP = 2,5` di kode:
  skala subjek akhir = `1 + min(0,2, (push−1) × 2,5)`. Default = subjek membesar
  ±12,5% sepanjang key. Ini push-in pelan khas F03.
- **Arc drift:** kalau `arc` tidak ditulis dan bukan `pan`, az bergeser ±5°
  (`ARC_DRIFT`) sepanjang key, arahnya bergantian per key.
- **Settle:** tiap key membuka dengan push cepat kecil (`settle` default
  `[0,06, 0,45]` — mulai 6% lebih kecil, merapat dalam 0,45 dtk).

**JEBAKAN TERBESAR KITA:** menulis `{push: 1.0}` mematikan push creep total.
Audit CP-2/CAM: cerita desa + ghee + labu SEMUA key-nya `{push: 1.0}`, az
−25..+15, tanpa move/arc/crane/dissolve — hasilnya kamera diam copy-paste.
Itu bukan engine-nya yang tidak bisa; brief/takes-nya yang mematikan gerakan
bawaannya. **Aturan: jangan tulis `push: 1.0` kecuali memang mau diam total
dan tahu alasannya.** Mau push lebih kuat: `push: 1.08`–`1.1` (≈ +20% mentok).
Mau pull-back (reveal): `push` di bawah 1, mis. `0,92`.

Opsi gerakan lain per key:
- `arc: derajat` — orbit mengelilingi subjek sepanjang key (ganti drift ±5°).
- `crane: derajat` — el naik/turun sepanjang key.
- `fov1` — fov akhir (dolly-zoom kalau digabung push berlawanan).
- `roll / roll1` — miring kamera (kapal goyang, guncangan). Hati-hati: roll
  kamera BUKAN pengganti benda bergerak (audit L5/PB-07: goyang kapal cuma dari
  roll kamera = kapal sebenarnya diam, user menolak pola ini).
- `sx, sy` — geser penempatan subjek di frame (NDC), buat komposisi asimetris /
  ruang gerak di depan arah jalan.
- `pan: true` — tripod diam: posisi kamera tetap di posisi awal key, cuma
  diarahkan ulang mengikuti subjek; fov menyesuaikan jarak.
- `ease: 'io' | 'lin' | 'out' | 'in'` — kurva gerakan dalam key.

### 1.4 Timing key: `at` BUKAN waktu tiba (kesalahan adegan ayam)
Di `camera.ts` (pembangunan `TK`): untuk key ke-j (j>0) dalam satu take,

```
ts (mulai gerak)  = at − lead        (lead default 0,15 dtk)
te (selesai gerak) = ts + dur        (dur default 0,8 dtk; whip 0,3 dtk)
```

Jadi `at` itu kira-kira waktu gerak **dimulai** (+lead), dan kamera **tiba** di
framing key itu pada `at − lead + dur`. Dengan default: tiba di `at + 0,65` dtk.
Di adegan ayam kamera telat mengikuti aksi karena `at` dikira waktu tiba —
Otong kepotong di tepi frame, ayam tidak kelihatan; keys dijadwal ulang baru bener.

**Aturan:** kalau kamera harus sudah tiba di framing baru pada waktu T
(mis. pas ayam masuk / pas pintu kebuka), tulis `at = T + lead − dur`.
Contoh `dur: 2,6, lead` default → `at = T − 2,45`. Gerak antar-key dalam take
memakai easing `'ref'` (puncak kecepatan ±42% perjalanan, sesuai ukuran F03).

### 1.5 Jenis perpindahan antar-key (`move`)
- `'arc'` (default) — orbit mengelilingi titik aim yang ikut berjalan; jarak
  diinterpolasi logaritmik (push/pull terasa rata).
- `'pullpush'` — seperti arc tapi jarak membengkak di tengah (`bump` default
  0,5 = +50% di tengah): kamera mundur dulu buat reveal lalu maju ke subjek
  baru. Ini pola F03 pindah subjek-ke-subjek: push/pull + arc, **tidak pernah cut**.
- `'dolly'` — posisi + aim bergerak bersamaan (kamera ikut berjalan menyamping/
  maju). Dipakai test_ayam + test_masukrumah buat mengikuti jalan.
- `'pan'` / `'whip'` — aim memimpin (selesai di 70% perjalanan), posisi
  menyusul belakangan. Whip = pan sangat cepat + motion blur (`blur` default 9)
  buat menyembunyikan edit di dalam take.

Batas take = **hard cut** (atau dissolve kalau cerita mengekspor `DISSOLVES`:
`{t, frames}` 3–6 frame = 0,1–0,2 dtk, jendela terpusat di batas shot).
`KICKS` = guncangan kecil pas hantaman, `FLASHES` = kilat cahaya 4 frame,
`WHIPS` = whip di batas cut. DOF blur latar otomatis per size (ECU 30px …
EWS 3px), bisa dioverride `dof`.

### 1.6 Penghalusan — sumber rasa "kamera telat"
- Subjek dihaluskan jendela ±`track`/2 frame (default `track: 10` → ±0,33 dtk,
  disampel tiap 2 frame, bobot segitiga) supaya kamera tidak ikut bobbing jalan.
  Efek samping: kamera mengikuti subjek bergerak dengan **lag ±0,2–0,3 dtk**.
- Posisi kamera sendiri dihaluskan ±`smooth` frame (default 5).
- Buat aksi cepat (ayam lari, jatuh, hantaman): kecilkan `track` (mis. 4) dan
  `smooth` (2–3), atau dahului dengan `lead` lebih besar / jadwalkan key lebih
  awal (§1.4). Buat dialog diam: default sudah enak.

### 1.7 Karakter 2D dan arah kamera
Karakter kita cut-out 2D, view diskrit `front | side | back` (tidak ada 3/4).
`viewOf()` memilih view dari kecepatan karakter relatif arah kamera:
komponen menyamping |vx| > 0,6 → `side`; menuju kamera → `front`; menjauh →
`back`. Badan selalu yaw menghadap kamera; `turn/look` cuma menggeser fitur wajah.
Konsekuensi buat kamera:
- az besar (kamera dari samping) + karakter jalan menyamping = view side, aksi
  tertentu (dorong, tuang, bawa) rapuh dari samping — staging harus disesuaikan.
- az 0 terus = dead-on monoton (horror 44% key az 0, audit CAM1). Variasikan az
  ±10–35° buat shot biasa; az ekstrem (±60–90°) hanya kalau view side memang
  diinginkan dan aksinya kebaca dari samping (ikan makan hama kebaca hanya profil).
- Ekspresi wajah kebaca paling baik az kecil + size CU/MCU. Aksi badan kebaca
  di FS/MS. Jangan paksa satu shot melakukan dua-duanya.

---

## 2. Grammar F03 yang user setujui (2026-12-08, "pakai aja")

Diukur dari 3 video Ricks Clips ±65 dtk:
- ±1 hard cut per video; sisanya **dissolve 0,1–0,2 dtk** di pergantian
  lokasi/waktu.
- Rata-rata shot 4,2 dtk.
- Kamera bergerak **77% waktu**; tidak pernah diam total (hold ±0,4 dtk pun
  dengan creep).
- Push-in default 53%, pull-back 22% (reveal, sering whip), tilt/crane 13%,
  pan/arc 12%.
- Gerakan baru tiap ±2,2 dtk, median durasi gerak 1,3 dtk.
- **Gerakan mendarat PAS di kata narasi** yang disebut (bukan sebelum/sesudah).
- Pindah subjek-ke-subjek = push/pull + arc, **tidak pernah cut**.
- Easing: ramp ±0,3 dtk, puncak ±40%, settle pelan; tidak linear, tidak stop keras.

Ditambah aturan user lain yang menyentuh kamera:
- Kamera mengikuti siapa/apa yang sedang dinarasikan; potong ke benda yang
  dibicarakan (ikan, padi, air, hama, panen) — video jangan kebanyakan Otong.
- Aksi ditunjukkan **sedang berlangsung**, bukan hasil akhirnya; zoom-in ke
  detail yang disebut narasi (ikan makan hama → kamera masuk ke air).
- Cut antar sudut: close-up vs wide bergantian; hook 3 detik pertama visualnya
  harus menghentikan scroll.
- Subtitle tetap; judul/nomor/timestamp adegan tidak pernah di layar.

Engine sudah mendukung semua ini (audit CAM3). Yang kurang selama ini
**pemakaiannya di takes**, bukan kemampuannya.

---

## 3. Aturan praktis per situasi

### 3.1 Kamera di dalam ruangan (pelajaran dollhouse, 2026-12-11)
User menolak dollhouse (dinding depan + atap dibuka, ruangan kelihatan dari
luar-atas, Otong hilang di balik pintu ketutup). **Seharusnya kamera di dalam
rumah.** Aturannya:
- Dinding + atap **utuh**. Langit/halaman hanya kelihatan lewat jendela/pintu
  yang memang terbuka. Kalau langit kelihatan bebas, itu bukan di dalam ruangan.
- Kamera di sudut ruangan, menghadap pintu + isi ruangan: subjek gabungan
  `['otong', 'prop:pintu']` atau prop ruangan yang kotaknya **seukuran area
  aksi**, bukan seukuran rumah. Size FS/MS, az dari arah sudut ruangan
  (biasanya berlawanan diagonal dari pintu), el rendah (5–12°) — el tinggi
  dari atas = rasa dollhouse/denah.
- **Cek posisi kamera hasil solve benar-benar di dalam ruangan.** Solver tidak
  tahu dinding (§1): kotak subjek besar + size WS = kamera mundur menembus
  dinding belakang. Obatnya: kotak prop lebih kecil, size lebih rapat (MS/FS),
  fov lebih lebar (44–50) supaya jarak solve lebih pendek. Verifikasi di still:
  tepi frame harus dinding/lantai/langit-langit ruangan, bukan halaman.
- Karakter harus tetap kelihatan sampai frame terakhir shot. Setelah nutup
  pintu, dia jalan masuk ruangan menghadap kamera — jangan biarkan dia
  berhenti di balik daun pintu. Urutan baca: masuk → berbalik → tutup pintu →
  jalan ke dalam ruangan → berhenti kelihatan.
- Cahaya interior: lampu ruangan menyala, jendela jadi sumber terang; jangan
  pakai look eksterior siang bolong di dalam.
- Dollhouse hanya boleh kalau user memang minta gaya itu. Default = kamera
  di dalam.

### 3.2 Mengikuti karakter jalan / aksi bergerak
- Satu take nyambung, keys berurutan, `move: 'dolly'` mengikuti arah jalan;
  subjek `prop:` titik-titik lintasan atau karakter langsung.
- Jadwalkan key pakai rumus §1.4: kamera tiba **sebelum** aksi penting terjadi,
  bukan bersamaan. Beri ruang di depan arah gerak subjek pakai `sx` (subjek
  digeser ke belakang arah jalannya) supaya dia jalan *masuk* ke frame, bukan
  menabrak tepi frame.
- Aksi cepat: `track` kecil (4), `smooth` 2–3 (§1.6). Aksi sebab-akibat
  berantai (ayam: jalan → kaget → menghindar → oleng → jatuh): kamera mengikuti
  **titik aksi**, pindah subjek pakai arc/pullpush, jangan cut di tengah rantai.
- Karakter harus benar-benar pindah tempat di dunia; kamera mengikuti
  perpindahan itu. Kamera bergerak + karakter diam di tempat ≠ karakter berjalan.

### 3.3 Buka–tutup pintu (dan benda bergerak lain)
- Shot luar: dolly mengikuti sampai teras, push-in pas tangan ke gagang/pintu
  mulai kebuka — gerakan kamera mendarat di momen pintu bergerak.
- Subjek gabungan karakter + pintu (`['otong', 'prop:pintu']`) supaya dua-duanya
  tetap dalam frame selama daun pintu berayun; kotak prop pintu harus mencakup
  ayunan daunnya, bukan cuma kusennya.
- Masuk ruangan = pergantian lokasi: dissolve 0,1–0,2 dtk di momen melewati
  ambang pintu (F03), atau satu take dolly menembus pintu kalau staging
  memungkinkan tanpa menembus dinding. Default aman: dissolve di ambang.
- Shot dalam: §3.1. Pintu ketutup harus kelihatan dari dalam, lalu karakter
  masuk ruangan dan tetap kelihatan.

### 3.4 Close-up vs wide
- CU/MCU: ekspresi, dialog penting, reaksi (kaget, ketawa), detail benda kecil.
- MS: aksi badan bagian atas, dua orang ngobrol (podcast: MS dua subjek).
- FS: aksi badan penuh, jalan, jatuh, jongkok/loncat — kaki harus kelihatan.
- WS: establishing lokasi baru, reveal skala (desa dari bukit, kapal + ombak).
  Sekali di awal lokasi, lalu masuk lebih rapat. WS berulang = komposisi longgar.
- EWS: hampir tidak pernah; hanya skala ekstrem yang memang ceritanya.
- Pola sehat per lokasi: WS/FS establishing singkat → MS aksi → CU reaksi/detail
  → pull-back reveal kalau ada yang berubah. Ukuran berubah mengikuti narasi,
  bukan tetap MS sepanjang video (audit: MS mendominasi, FS cuma 2/52 di horror).

### 3.5 Potong vs dissolve vs gerak nyambung
- **Gerak nyambung (satu take, keys + move):** pindah subjek dalam lokasi sama,
  mengikuti aksi berantai, reveal dengan pullpush. Ini default F03.
- **Dissolve 3–6 frame:** ganti lokasi, lompat waktu, masuk/keluar ruangan.
- **Hard cut:** ±1 per video — hantaman, punchline, jumpscare, ganti dunia
  total. Cut di tengah aksi sebab-akibat merusak kesinambungan gerakan.
- Whip: menyembunyikan edit sambil tetap terasa satu gerakan (reveal cepat).

### 3.6 Komposisi rapat
- Subjek utama mengisi frame sesuai size-nya (§1.2). Kalau still terasa
  "kecil di tengah langit/tanah", size-nya kegedean atau kotak prop-nya
  kegedean — rapatkan, jangan tambah props buat mengisi.
- Langit kosong di atas kepala > ±1/4 tinggi frame pada shot aksi = terlalu
  longgar / el terlalu rendah menghadap ke atas. Tanah kosong di bawah kaki
  > ±1/4 frame = el terlalu tinggi atau sy perlu digeser.
- Kepala tidak boleh kepotong tepi frame kecuali ECU yang memang disengaja
  (`ecu: true`). Warning EDGE di gates = cacat framing beneran, bukan "soft"
  (audit CAM4/CAM5: wajah kepotong lolos sebagai warning di video horror final).
- Dua subjek ngobrol: dua-duanya masuk rect grup, jangan satu kepotong di tepi
  (podcast S02 + interior mobil: orang kepotong tepi frame, meja/kursi makan
  40% frame bawah — kamera terlalu jauh + subjek terlalu menyebar; rapatkan
  size dan dekatkan staging, bukan lebarkan frame).
- Benda di antara kamera dan subjek (tali, pagar, rail kapal) jangan sampai
  melintasi wajah — cek di still, geser az/staging (kasus rail pirate S19,
  gulungan tali jadi drum kuning raksasa JL-03).

### 3.7 Shot list sebagai data (pelajaran Aventador)
Koreografi kamera ditulis sebagai data yang bisa dibaca ulang: tiap key ada
`why`-nya (kenapa shot ini, kenapa gerak sekarang). Batas sudut ala orbit
Aventador diterjemahkan jadi aturan staging kita: az/el di luar rentang aman
(az ±40°, el 0–20° buat shot biasa) harus punya alasan tertulis di `why`.
Shot keliling objek diam (mobil/motor baru dipamerkan): keys arc berurutan
mengelilingi subjek prop, size MS→CU detail — objeknya bintang, kamera yang
bergerak, ditulis fungsi frame seperti biasa.

---

## 4. Kesalahan kamera yang pernah kejadian + cara hindarinya

1. **Dollhouse padahal seharusnya kamera di dalam ruangan** (test_masukrumah,
   ditolak user 2026-12-11). Sebab: ambil jalan pintas riset enterable-house
   tanpa cek rasa "di dalam". Hindari: §3.1 — dinding utuh, kamera sudut
   ruangan, karakter kelihatan sampai akhir.
2. **`{push: 1.0}` di semua key = kamera diam copy-paste** (desa, ghee, labu;
   audit CP-2). Sebab: mematikan push creep bawaan tanpa sadar. Hindari:
   jangan tulis push kalau tidak perlu; variasikan az/size/move per key;
   takes cerita baru ditulis dari kebutuhan adegan, bukan salinan cerita lama.
3. **Komposisi longgar** (podcast karpet merah kosong 25–30% frame bawah,
   interior mobil kursi makan 40% frame + orang kepotong tepi, ayam langit/
   rumput berlebihan). Sebab: size WS/kotak prop kegedean, staging menyebar.
   Hindari: §3.6 — rapatkan size, kecilkan kotak prop, dekatkan staging,
   cek still pertama sebelum render set penuh.
4. **Kamera telat mengikuti aksi** (test_ayam render pertama: Otong kepotong
   tepi, ayam tidak kelihatan). Sebab: `at` dikira waktu tiba + lag smoothing.
   Hindari: rumus §1.4 + `track`/`smooth` kecil buat aksi cepat.
5. **Dead-on az 0 monoton** (horror 23/52 key). Hindari: az bervariasi
   ±10–35°, size bervariasi, ECU/FS dipakai sesuai fungsi (§3.4).
6. **Wajah kepotong tepi frame lolos sebagai warning** (horror final, pirate
   S16). Hindari: EDGE warning diperlakukan cacat; perbaiki framing, jangan
   waive. Simpan log gates biar klaim PASS bisa dicek (CAM5).
7. **Roll kamera menggantikan benda bergerak** (kapal pirate). Hindari:
   bendanya yang bergerak (motion library), kamera hanya mengikuti/menekankan.
8. **Kamera diam di shot dialog panjang** — hold pun harus creep + arc drift
   bawaan; kalau memang diam total, itu keputusan tertulis, bukan kelalaian.
9. **Subjek salah**: kamera nempel Otong padahal narasi tentang ikannya/
   bendanya. Hindari: subjek key = yang disebut narasi saat itu; prop close-up
   (`prop:`) dipakai beneran, bukan `PROPS {}` kosong (audit GH-4/LK-3).

---

## 5. Checklist kamera sebelum render stills/video

Takes (`takes.ts`):
- [ ] Tiap key punya `why` — alasan shot + gerakan ini, mendarat di kata/aksi apa.
- [ ] Tidak ada `{push: 1.0}` tanpa alasan tertulis. Kamera bergerak ≥77% waktu.
- [ ] az bervariasi (bukan az 0 semua, bukan rentang copy-paste cerita lama);
      size bervariasi sesuai fungsi (establishing → aksi → reaksi/detail).
- [ ] Timing key dihitung pakai rumus tiba `at − lead + dur`; kamera tiba
      sebelum aksi penting, gerakan mendarat pas di kata narasi.
- [ ] Pindah subjek dalam lokasi = arc/pullpush/dolly, bukan cut. Dissolve
      3–6f hanya di ganti lokasi/waktu. Hard cut ±1 per video.
- [ ] Subjek key = yang dinarasikan saat itu (benda/ikan/prop ikut dibingkai).
- [ ] Aksi cepat: `track`/`smooth` dikecilkan; ruang gerak di depan subjek (`sx`).

Framing (cek di still pertama + contact sheet):
- [ ] Subjek mengisi frame sesuai size; langit/tanah kosong tidak berlebihan.
- [ ] Kepala/wajah tidak kepotong tepi frame; tidak ada benda melintasi wajah.
- [ ] Shot dalam ruangan: dinding utuh, kamera di dalam, langit hanya lewat
      jendela/pintu terbuka, karakter kelihatan sampai frame terakhir.
- [ ] Posisi kamera hasil solve tidak menembus dinding/atap/lantai.
- [ ] View karakter (front/side/back) sesuai maksud; ekspresi kebaca di CU/MCU,
      kaki/aksi badan kebaca di FS.
- [ ] Hook 3 detik pertama: visual menghentikan scroll, bukan establishing datar.
- [ ] Warning EDGE gates = diperbaiki, bukan di-waive; log gates disimpan.

---

## 6. Yang masih belum paham / belum terbukti (jujur)

- Belum ada modul kamera di animation-library (`camera/` masih kosong di index);
  follow/zoom/pan/tilt/orbit sebagai modul siap pakai belum dibangun — yang ada
  baru engine takes ini + camera sway di motion.tsx. Catatan ini belum jadi kode.
- Perilaku near-plane/clipping kamera terhadap dinding dekat belum dibaca di
  `Video.tsx`/render — aturan interior §3.1 berdasarkan solver + still, belum
  uji render interior beneran (perbaikan test_masukrumah sedang jalan saat
  catatan ini ditulis; hasilnya yang membuktikan).
- Angka rect size di §1.2 dari kode; rasa "rapat" di layar HP user tetap harus
  dibuktikan per adegan dengan still pertama, bukan dipercaya dari tabel.
- Grammar F03 diukur dari video orang lain; penerapannya ke cerita kita baru
  terbukti sebagian (horror, mina padi) dan audit bilang masih kurang dipakai.

---

## 7. Pendalaman tata letak per situasi (2026-12-11, perintah user: "perdalam soal kamera")

User: semua kode lain sudah bagus, jangan diotak-atik; yang kurang cuma tata
letak kamera. Bagian ini angka konkretnya, dihitung dari `camera.ts` +
takes nyata kita (test_masukrumah, podcast, test_ayam). Bukan aturan baru
yang mengganti §1–§6 — ini pendalaman angkanya.

### 7.0 Rumus jarak kamera (buat memperkirakan sebelum render)
Solver menaruh kamera sejauh yang dibutuhkan supaya kotak subjek pas di rect.
Perkiraan jarak ke subjek:

```
d ≈ setengahTinggiKotak / (tan(fov/2) × setengahTinggiRect)
    (bandingkan juga arah lebar: setengahLebarKotak / (tan(fov/2) × 0,5625 × setengahLebarRect);
     solver mengambil yang lebih besar)
```

Contoh nyata:
- Otong FS fov 44: kotak badan ±1,0 m (setengah 0,5), rect FS y −0,8..0,7
  (setengah 0,75) → d ≈ 0,5 / (0,404 × 0,75) ≈ **1,65 m**. Kamera FS itu dekat.
- MS tunggal: yang diukur lebar kepala 0,46× lebar frame. Kepala Otong
  ±0,42 m → d ≈ 0,21 / (0,404 × 0,5625 × 0,46) ≈ **2,0 m**.
- CU: lebar kepala 0,8 → d ≈ **1,15 m**. ECU: 1,0 → d ≈ **0,92 m**.
- WS: rect y −0,62..0,1 (setengah 0,36) → d ≈ 0,5 / (0,404 × 0,36) ≈ **3,4 m**,
  dan puncak kotak subjek cuma sampai y=0,1 → **45% frame di atas subjek kosong**
  (langit). Itu definisi WS, bukan cacat — cacatnya kalau WS dipakai buat aksi.

Fov mengubah jarak, bukan ukuran subjek di frame (subjek tetap pas rect):
fov besar (60–70) = kamera lebih dekat, perspektif lebih lebar, latar lebih
kelihatan menyebar; fov kecil (35–40) = kamera lebih jauh, latar lebih rata/
terkompresi. **Di ruangan sempit fov besar itu alat supaya kamera muat di
dalam ruangan** — tapi efek sampingnya subjek terasa besar/dekat dan benda
foreground (tepi tempat tidur, meja) membengkak. Itu yang kejadian di still
test_masukrumah terakhir: fov 70 + kotak prop `dalam` kecil
([0,5 × 0,62 × 0,55]) + FS → d ≈ 1,6 m, Otong memenuhi frame, cahaya oranye.
Obatnya bukan fov dikecilkan membabi buta (kamera mundur menembus dinding),
tapi: kotak prop diperbesar seukuran area aksi ruangan (mis. setengah
[0,9 × 0,8 × 0,8]) supaya solver mundur sejauh ruangan mengizinkan, size
tetap FS, fov 55–60 sebagai kompromi. Angka ini perkiraan rumus, wajib
dibuktikan still pertama.

Batas keras solver: jarak kamera minimum 0,25 m dari titik subjek terdekat
(`d = max(d, 0,25 − zmin)`). Dinding/benda di antara kamera dan subjek yang
lebih dekat dari itu akan kepotong near-plane / menutupi frame.

### 7.1 Di dalam ruangan sempit
- Sudut kamera: diagonal berlawanan dari pintu, supaya satu frame memuat
  pintu + karakter + isi ruangan. Di test_masukrumah az 221→215 (kamera di
  −x,−z dari subjek, sudut belakang-kiri di atas tempat tidur), el 9.
  az itu arah kamera DARI subjek: az 0 = kamera di +z (depan), az 180 =
  kamera di −z (belakang subjek), az 90 = kamera di +x. Buat ruangan,
  az dipilih dari denah: kamera di sudut yang kosong, menghadap diagonal.
- el rendah 5–12°. el >20° di ruangan = rasa denah/dollhouse dari atas.
- fov 55–70 (ruangan sempit memang butuh lebar), kotak prop = area aksi,
  size FS (badan penuh + ruangan kebaca) atau MS kalau dialog. Jangan WS:
  solver mundur menembus dinding.
- Cek sebelum render: hitung d pakai rumus §7.0, pastikan posisi kamera
  (subjek + arah az/el sejauh d) masih di dalam denah ruangan. Ini cek
  kertas 1 menit yang mencegah rumah bolong.
- Foreground ruangan (tepi kasur/meja) boleh masuk frame bawah sebagai
  kedalaman, maksimal ±15% tinggi frame. Lebih dari itu = kamera terlalu
  dekat ke perabot, geser az/kotak prop.
- Karakter berhenti di akhir shot menghadap kamera, tidak di balik pintu,
  tidak kepotong tepi. Meja/rak/lampu yang di luar frame itu wajar —
  ruangan kebaca dari dinding + jendela + pintu + 1–2 perabot, bukan semua
  isi rumah harus masuk frame.

### 7.2 Di luar rumah / halaman
- Establishing: FS atau WS singkat (1–2 dtk) dengan rumah + karakter dalam
  satu kotak prop, az 20–35° (rumah kebaca 3/4, bukan datar dead-on),
  el 8–14°. Lalu masuk rapat ke aksi (MS/FS subjek karakter).
- Karakter jalan di halaman menuju rumah: dolly mengikuti (§7.3), rumah
  jadi latar yang membesar — push-in alami dari perpindahan karakter,
  ditambah push creep bawaan. Jangan `{push: 1.0}` (test_masukrumah shot
  luar masih menulis itu di 2 key pertama — contoh yang jangan ditiru;
  geraknya tertolong dolly, tapi creep-nya mati).
- Langit di atas atap maksimal ±20% frame pada shot aksi. Lebih = el
  terlalu rendah / size kegedean.

### 7.3 Jalan desa mengikuti karakter jalan
- Satu take, `move: 'dolly'`, keys di titik-titik lintasan (prop jalan →
  prop tujuan), dur = waktu jalan sebenarnya. Kamera tiba di framing tujuan
  pakai rumus `at = T + lead − dur` (§1.4).
- Ruang gerak: subjek digeser berlawanan arah jalan pakai `sx`. Rect digeser
  +sx = subjek tampil di kanan tengah; jadi karakter jalan ke kanan layar →
  `sx: -0,15` (subjek kiri-tengah, ruang kosong di depannya). Jalan ke kiri
  → `sx: +0,15`. Tanpa ini karakter menabrak tepi frame (kasus ayam).
- az 15–30° dari arah jalan: wajah + badan + tujuan jalan kebaca. az 0
  lurus dari depan = jalan di tempat terasa diam; az 90 samping penuh =
  view side, wajah hilang.
- `track` default 10 (±0,33 dtk) enak buat jalan santai (bobbing tidak
  ikut). Jalan cepat/lari: `track: 4–6`, `smooth: 3`.
- Latar desa harus lewat (rumah, pagar, pohon bergeser relatif) — itu bukti
  karakter pindah tempat. Kalau latar tidak bergeser, yang bergerak cuma
  kamera, bukan karakternya.

### 7.4 Dua karakter ngobrol (podcast / dialog)
- Subjek grup `['otong', 'pakrt']`, size MS grup: rect x ±0,66, y −0,6..0,74
  → dua orang mengisi 66% lebar frame, margin bawah 20% (meja/karpet).
  Podcast kemarin longgar karena staging menyebar + size terlalu besar:
  karpet kosong 25–30% frame bawah. Obat: dekatkan staging (jarak antar
  karakter ≤ ±1,2 m buat MS grup), size MS bukan WS, `sy: +0,1` kalau
  margin bawah kebanyakan (rect naik = subjek tampil lebih ke atas,
  tanah/meja di bawah berkurang)... cek arah sy di still: rect digeser +sy
  berarti kotak subjek ditempatkan lebih tinggi di frame.
- az kecil 0–15° buat dialog (wajah + ekspresi + mic kebaca), el 5–10°
  sejajar mata duduk. Potong ke CU/MCU satu orang pas dia bicara penting/
  reaksi, balik ke MS dua orang buat konteks. Jangan MS dua orang terus
  sepanjang video.
- Kepala dua-duanya utuh di frame, tidak ada yang kepotong tepi (kasus
  podcast S02 + interior mobil). Kalau kepotong: staging terlalu lebar
  buat size-nya — rapatkan staging dulu, baru longgarkan size.
- Meja di foreground maksimal ±20% frame bawah; lebih = kamera terlalu
  jauh/rendah.

### 7.5 Aksi cepat (ayam menyeberang, jatuh, kejar)
- Kamera mengikuti TITIK AKSI, bukan satu karakter: keys berpindah subjek
  (otong jalan → titik ayam masuk → otong oleng/jatuh) dengan
  `move: 'arc'`/`'dolly'`, tanpa cut di tengah rantai sebab-akibat.
- Jadwalkan tiba SEBELUM aksi: ayam masuk frame pada T → key framing titik
  itu tiba di T − 0,3 dtk. Pakai rumus §1.4, jangan kira-kira.
- `track: 4`, `smooth: 2–3` (lag smoothing §1.6 dipotong). `dur` antar-key
  pendek 0,6–1,2 dtk mengikuti tempo aksi; whip hanya buat lompatan subjek
  yang jauh.
- Size FS (kaki + badan + tanah kebaca buat jatuh/oleng). CU di tengah aksi
  cepat = aksi hilang dari frame.
- Kick kecil (`KICKS`) pas hantaman/jatuh, bukan guncangan terus-menerus.
- Ruang gerak `sx` mengikuti arah lari/jatuh subjek.

### 7.6 Close-up benda yang dinarasikan (ikan makan hama, tangan masak)
- Subjek `prop:benda` dengan kotak prop SEUKURAN BENDA + sedikit ruang,
  size CU/MS grup (rect grup CU x ±0,86). Kotak prop kegedean = benda kecil
  di frame (kesalahan komposisi longgar versi benda).
- Push-in ke benda pas kata narasinya disebut; tahan 1–2 dtk; pullpush
  balik ke karakter buat reaksi. Ini pola F03 pindah subjek tanpa cut.
- Aksi benda harus kebaca dari sudutnya: ikan makan hama kebaca hanya
  profil (az samping, el rendah sejajar permukaan air / masuk ke air).
  Tangan masak: `hand:otong` atau `arms:otong` MCU, az 20–30°.
- DOF bawaan CU 28px blur latar — benda menonjol, latar tetap kebaca
  konteksnya. Jangan override dof 0 kecuali latar memang harus tajam.

### 7.7 Reveal pull-back
- `push` di bawah 1 (0,9–0,94) dalam satu key, atau `move: 'pullpush'`
  (mundur +50% di tengah, `bump` bisa diatur 0,3–0,7) buat pindah subjek
  sambil membuka konteks.
- Reveal dipakai pas ada yang BERUBAH: hasil kerja kelihatan, desa dari
  bukit, kapal + ombak raksasa, ruangan setelah pintu kebuka. Pull-back
  tanpa perubahan = komposisi melonggar percuma.
- Whip + pull-back = reveal cepat khas F03 (22% shot mereka).
- Setelah reveal, masuk lagi rapat ke subjek berikutnya — jangan betah di WS.

### 7.8 Pindah scene luar → dalam (dan sebaliknya)
- Potong/dissolve di MOMEN MELEWATI AMBANG: karakter di kusen pintu,
  pintu sedang berayun, badan setengah masuk. Di frame itu dissolve
  5 frame (0,17 dtk) menyembunyikan pergantian kamera luar→dalam.
  Test_masukrumah: dissolve t=5,9333, 5 frame, pas Otong masuk — pola benar.
- Jangan potong sebelum karakter sampai pintu (penonton belum tahu dia
  masuk mana) dan jangan sesudah dia jauh di dalam (kamera luar kehilangan
  dia di balik dinding).
- Shot dalam membuka dengan karakter baru masuk dari pintu (pintu masih
  terbuka, halaman cuma kelihatan lewat lubang pintu), lalu dia berbalik
  nutup pintu. Urutan ini yang membuat penonton paham "sekarang di dalam".
- Arah gerak konsisten: masuk dari kiri frame luar → muncul dari sisi yang
  masuk akal di frame dalam; jangan teleportasi arah berlawanan tanpa sebab.
- Satu take dolly menembus pintu hanya kalau denah + solver terbukti tidak
  menembus dinding di still uji. Default aman tetap dissolve di ambang.

---

## 8. Komposisi 9:16 — angka patokan

NDC y: 1 = atas frame, −1 = bawah. Margin = (1 − y)/2 dari tinggi frame.

| size | puncak subjek | margin atas (langit/kepala) | margin bawah |
|---|---|---|---|
| ECU | y 0,95 | 2,5% | — (wajah memenuhi) |
| CU | y 0,85 | 7,5% | — |
| MCU | y 0,80 | 10% | — |
| MS tunggal | y 0,76 | 12% | — |
| MS grup | y 0,74 | 13% | 20% (y −0,6) |
| FS | y 0,7 | 15% | 10% (kaki y −0,8) |
| WS | y 0,1 | 45% | 19% (y −0,62) |
| EWS | y −0,1 | 55% | 25% |

Aturan baca still:
- Shot aksi/dialog: margin atas >20% = terlalu longgar atau el salah.
  Langit kosong bukan komposisi, itu ruang terbuang — kecuali establishing
  WS yang memang menunjukkan tempat.
- Tanah/karpet/meja kosong di bawah >25% pada shot aksi = longgar
  (podcast 25–30%, interior mobil 40% — dua-duanya dikeluhkan).
  Perbaiki: size lebih rapat, `sy` digeser, staging didekatkan.
- Subjek tunggal MS/CU: kepala di sepertiga atas frame, mata kira-kira
  y 0,45–0,6. Kepala di tengah frame dengan langit separuh = size salah.
- Subjek tidak harus selalu tengah: `sx` ±0,1–0,2 buat ruang gerak /
  ruang pandang (karakter melihat ke arah ruang kosong). Tengah terus +
  az 0 terus = monoton dead-on.
- Tepi frame: kepala/tangan subjek utama tidak kepotong kecuali ECU
  disengaja. Benda foreground kepotong tepi itu wajar (kedalaman);
  wajah kepotong itu cacat.
- Garis horizon/lantai ruangan jangan membelah kepala subjek; geser el
  ±3–5° atau sy sedikit.

---

## 9. Gerak kamera — kapan pakai apa

| gerak | cara nulis | kapan | jangan |
|---|---|---|---|
| Push creep bawaan | tidak tulis apa-apa (push 1,05 → +12,5%) | semua shot biasa, dialog, hold | dimatikan pakai `push: 1.0` |
| Push-in kuat | `push: 1.08–1.1` (+20% mentok) | kata penting, reaksi, benda dinarasikan, pintu kebuka | tiap shot (jadi monoton juga) |
| Pull-back | `push: 0.9–0.94` | reveal hasil/skala/konteks | tanpa perubahan yang di-reveal |
| Arc | `arc: 10–25` (drift bawaan ±5°) | keliling subjek/objek, pindah sudut halus, shot pamer benda | arc besar + aksi cepat (penonton pusing, aksi hilang) |
| Crane/tilt | `crane: ±8–15` | naik reveal desa/bukit, turun ke detail tanah/air | el akhir >25° buat shot biasa (rasa denah) |
| Pan tripod | `pan: true` | subjek lewat di depan kamera diam (orang lewat di jalan desa) | mengikuti aksi utama (kamera terasa tertinggal) |
| Dolly ikut | `move: 'dolly'` antar-key | karakter jalan/lari, masuk ruangan menyusuri | subjek diam (tidak ada yang diikuti) |
| Pullpush | `move: 'pullpush'`, bump 0,3–0,7 | pindah subjek + buka konteks | subjek berdekatan (cukup arc) |
| Whip | `move: 'whip'` / WHIPS | lompat subjek jauh, reveal cepat, sembunyi edit | di tengah rantai sebab-akibat |
| Kick | `KICKS {t,a,z}` | hantaman, jatuh, pintu dibanting | guncangan dekorasi |
| Roll | `roll/roll1` kecil | kapal goyang, oleng | pengganti benda bergerak |

Tempo (F03): gerak baru tiap ±2,2 dtk, durasi gerak median 1,3 dtk
(`dur` antar-key 0,8–2,6 sesuai jarak pindah), kamera bergerak 77% waktu.
Gerakan mendarat PAS di kata narasi: hitung `at` dari waktu kata itu
dikurangi sisa perjalanan (§1.4) — push-in mencapai framing rapatnya pas
kata disebut, bukan 1 detik sesudahnya. Kamera telat = penonton melihat
aksi sudah lewat; kamera terlalu awal = gerak tanpa sebab. Dua-duanya
terasa "salah tempat" walau framing akhirnya benar.

---

## 10. Pola umum kesalahan tata letak + cara cek sebelum render

Pola umumnya satu: **framing ditulis dari kebiasaan/template, bukan dari
denah + aksi adegan itu.** Turunannya:
1. Kamera di sisi dinding yang salah (di luar pas karakter di dalam,
   dollhouse) — sebab: az/jarak tidak dicek terhadap denah ruangan.
   Cek: rumus §7.0 + posisi kamera di denah, sebelum render.
2. Subjek kecil di tengah ruang kosong — sebab: size WS/kotak prop kegedean.
   Cek: margin atas/bawah still pertama lawan tabel §8.
3. Subjek kepotong tepi / menabrak tepi — sebab: tidak ada ruang gerak
   `sx`, staging lebih lebar dari rect size-nya, kamera tiba telat.
   Cek: still di frame aksi tercepat, bukan cuma frame diam.
4. Kamera diam — sebab: `push: 1.0` + az/size copy-paste. Cek: grep takes
   buat `push: 1.0`, bandingkan az/size antar-key.
5. Subjek salah — kamera nempel karakter padahal narasi soal benda.
   Cek: tiap key `why`-nya menyebut kata narasi/aksi apa.
6. Foreground makan frame (meja, kursi, rail, tali) — sebab: kamera
   terlalu dekat ke perabot / az menembus benda. Cek: still pertama,
   foreground >20% frame bawah atau melintasi wajah = geser az/staging.
7. Interior kegedean/oranye — sebab: fov 70 + kotak prop kecil + look
   interior jenuh. Cek: still interior pertama; perbesar kotak prop,
   fov 55–60, cahaya ruangan jangan lebih jenuh dari eksteriornya.

Cek termurah yang paling sering dilewatkan: **1 still per shot di frame
aksi terpentingnya, dilihat sebelum render set penuh** (aturan user
2026-12-10). Semua kesalahan di atas kelihatan di still itu.

---

## 11. Checklist tata letak kamera final (sebelum stills dirender)

Denah & posisi:
- [ ] Posisi kamera hasil perkiraan (§7.0) ada di sisi yang benar:
      di dalam ruangan buat shot dalam, di luar buat shot luar,
      tidak menembus dinding/atap/perabot.
- [ ] az dipilih dari denah/arah aksi (bukan az 0 kebiasaan), el 5–15°
      shot biasa, fov sesuai ruang (44 luar, 55–70 dalam sempit).

Framing:
- [ ] Size sesuai fungsi (establishing WS singkat → FS aksi → MS/CU
      reaksi/detail); margin atas ≤20% shot aksi, bawah ≤25%.
- [ ] Kotak prop seukuran benda/area aksi, bukan seukuran lokasi.
- [ ] Kepala/wajah utuh, foreground ≤20% dan tidak melintasi wajah,
      ruang gerak `sx` di depan arah jalan/aksi.

Gerak & timing:
- [ ] Tidak ada `push: 1.0` tanpa alasan; gerak baru ±tiap 2,2 dtk,
      mendarat pas di kata/aksi narasi (rumus `at − lead + dur`).
- [ ] Pindah subjek = arc/pullpush/dolly; dissolve 3–6f hanya di ambang
      lokasi/waktu; hard cut ±1 per video.
- [ ] Aksi cepat: `track`/`smooth` kecil, kamera tiba sebelum aksi.

Bukti:
- [ ] 1 still per shot di frame aksi terpenting sudah dilihat dan lolos
      tabel §8 sebelum render set penuh/video.
- [ ] Tiap key ada `why`-nya; warning EDGE diperbaiki, bukan di-waive.
