# drei (pmndrs/drei) — catatan belajar ISI KODE

Sumber: source code asli di GitHub `pmndrs/drei`, folder `src/core/` (dibaca 2026-12-11, file per file — bukan README).
Lisensi: **MIT** (gratis, boleh komersial). Catatan ini mencatat TEKNIK dalamnya, bukan copy-paste mentah.

## Peringatan umum buat render video kita (penting, berlaku ke hampir semua komponen)
- Hampir semua komponen drei bergerak pakai `useFrame` + jam berjalan (`state.clock.elapsedTime`) atau nambah dikit-dikit tiap frame (`rotation += delta * ...`). Artinya hasilnya tergantung riwayat frame sebelumnya.
- Video kita beda: semua dihitung dari **nomor frame `f`** (deterministik), stills dirender loncat ke frame mana aja, render bisa paralel. Kalau teknik drei dipakai, waktunya diganti `t = f / 30`, dan yang sifatnya "riwayat" (Trail) harus dihitung mundur dari rumus gerak bendanya.
- Beberapa komponen pakai `Math.random()` tanpa seed (Float, Sparkles) — hasil render bisa beda tiap jalan. Di library kita: ganti random tetap/seed.
- drei narik dependensi lain (`three-stdlib`, `meshline`). Pasang drei = pasang paket-paket itu juga. Ambil tekniknya ke library gerakan kita seringkali lebih ringan daripada pasang semuanya.

---

## 1. Cloud — `src/core/Cloud.tsx`
**Teknik inti:** Awan BUKAN benda 3D beneran. Satu awan = banyak bidang datar (plane) bergambar tekstur awan lembut, digambar sekaligus pakai satu `InstancedMesh` (1x gambar buat semua gumpalan). Tiap gumpalan selalu diputar menghadap kamera (billboard: rotasinya menyalin rotasi kamera, ditambah putaran pelan di sumbu pandang), jadi dari sudut mana pun kelihatan kayak gumpalan. Karena transparan, tiap frame gumpalan diurutkan dari yang jauh ke dekat (depth-sort) supaya tumpukannya nggak acak. Opacity tiap gumpalan beda-beda, dimasukkan lewat atribut khusus `cloudOpacity` yang disuntikkan ke shader material Lambert (`onBeforeCompile`).
**Rumus/angka penting:**
- Default: `segments=20` gumpalan per awan, `bounds=[5,1,1]` kotak sebaran, `volume=6`, `growth=4`, `fade=10`, batas total semua awan di satu `<Clouds>` = `limit=200` gumpalan.
- Sebaran `concentrate='inside'`: gumpalan di tengah besar, di tepi kecil — volume sebanding `1 - jarak ternormalisasi terjauh dari tengah`, minimum `smallestVolume=0.25`.
- Animasi: skala gumpalan berdenyut `volume + ((1+sin(t*density*speed))/2)*growth`; rotasi billboard nambah `delta * rotationFactor` (rotationFactor acak 0.2–0.5 × speed). Awan diam kalau `speed=0`.
- Fade dekat kamera: kalau jarak < fade, opacity dikali `dist/fade` — awan memudar pas kamera nembus, nggak motong kasar.
- Random-nya ber-seed: `sin(seed++)*10000` diambil pecahannya — awan yang sama konsisten tiap render. Ini pola seed murah yang bisa kita tiru.
**Yang bisa dipelajari buat library kita:** pola "banyak sprite billboard 1 instanced mesh + urut jauh-ke-dekat + opacity per instance" — itu resep umum buat asap besar, kabut, debu, gerombolan daun. Denyut skala sinus + fade jarak kamera juga kepake buat uap/asap kita biar nggak motong kasar pas kamera dekat. Seed random `sin(seed++)` kepake di mana-mana.
**Batas buat kita:** tekstur awan default diambil dari INTERNET (`rawcdn.githack.com/.../cloud.png`) — render offline/Zo bisa gagal; wajib pakai tekstur lokal kalau dipakai. Rotasi gumpalan nambah per frame (riwayat) — ganti rumus dari `f`. Gaya gambarnya awan foto lembut, belum tentu cocok sama kartun flat kita; teksturnya yang menentukan gaya.

## 2. Outlines — `src/core/Outlines.tsx`
**Teknik inti:** Garis tepi = "inverted hull": geometri benda yang sama digambar sekali lagi sebagai mesh kloningan, tapi cuma sisi BELAKANGNYA (`side: BackSide`) yang digambar warna hitam, dan tiap titiknya didorong keluar searah normal (arah tegak permukaan) pakai shader. Kloningan yang membengkak itu nongol sedikit di sekeliling benda aslinya — nongolnya itulah garis tepinya. Komponennya nempel sebagai anak mesh induk, menyalin geometrinya, dan mendukung mesh beranimasi tulang (skinned), instanced, dan morph target dengan berbagi skeleton/instanceMatrix yang sama.
**Rumus/angka penting:**
- Mode default (`screenspace=false`): dorongan dihitung di ruang layar — `offset = normalize(clipNormal.xy) * thickness / size * clipPosition.w * 2`. Karena dikali `w` (jarak perspektif), ketebalan di layar KONSTAN berapa pun jauhnya benda; `thickness` di mode ini praktis dalam piksel layar (default 0.05 — kecil banget, di praktiknya orang ngisi angka piksel, wajib tes still di 1080×1920).
- Mode `screenspace=true`: dorongan di ruang benda — `posisi + normal * thickness`, ketebalan dalam meter dunia, jadi makin jauh kamera makin tipis kelihatannya. (Nama prop-nya membingungkan, kebalik dari dugaan — ini kesimpulan dari kodenya.)
- `angle` default π: geometri dilewatkan `toCreasedNormals` supaya normal di sudut tajam "ditekuk" — outline nggak retak/bercelah di sudut kotak. `angle=0` = pakai geometri asli.
**Yang bisa dipelajari buat library kita:** ini teknik garis tepi hitam gaya kartun yang bener buat benda 3D kita (mobil, kapal, kompor, rumah) — bukan garis gambar 2D. Resepnya bisa ditulis sendiri di library: kloning mesh + BackSide + shader dorong normal. Mode ketebalan konstan di layar itu yang cocok buat video (garis nggak hilang pas kamera jauh).
**Batas buat kita:** tiap benda ber-outline = 2x gambar + 1 salinan geometri; benda kecil-kecil banyak (padi, kerumunan) jangan di-outline satu-satu, berat. Buat karakter 2D cut-out kita nggak kepake (outline bidang datar = kotak). Sudut sangat tajam/benda tipis bisa outline-nya bocor — tes still dulu.

## 3. Instances — `src/core/Instances.tsx`
**Teknik inti:** Satu `InstancedMesh` memegang SATU geometri + SATU material; tiap salinan cuma disimpan sebagai matriks posisi/rotasi/skala (16 angka) + warna (3 angka) di array datar. Di sisi React, tiap `<Instance>` adalah grup "virtual" kosong (nggak menggambar apa-apa) yang mendaftarkan diri (subscribe) ke induk lewat context. Tiap frame induk membaca posisi dunia tiap grup virtual, mengubahnya ke ruang induk (dikali invers matriks induk supaya nggak dobel transform), lalu menulisnya ke array matriks dan menandai buffer buat diunggah ulang ke GPU.
**Rumus/angka penting:**
- `limit` default 1000 salinan; array matriks `limit*16` float, warna `limit*3` float, `DynamicDrawUsage`.
- `count = min(limit, range, jumlah instance)` — yang digambar cuma sebanyak itu.
- Prop `frames`: update cuma jalan selama N frame pertama, sesudah itu BEKU — buat benda diam (pohon, padi, batu) update-nya berhenti total, hemat CPU.
- Warna per salinan bisa beda (`instanceColor`), bentuk/pose TIDAK bisa — semua salinan geometri sama persis.
**Yang bisa dipelajari buat library kita:** pola instancing ini obat dunia sepi: padi ribuan, pohon, kerumunan, hujan, bintang — 1x gambar. Tapi buat kita, bungkus React-nya (grup virtual + subscribe + baca matrixWorld tiap frame) itu beban CPU per frame sebanding jumlah salinan + unggah ulang seluruh buffer tiap frame. Di library kita lebih enak pakai `InstancedMesh` mentah: hitung matriks langsung dari rumus `f` (atau sekali saja buat yang diam), tanpa grup virtual. Ide `frames` (bekukan yang diam) wajib ditiru.
**Batas buat kita:** kerumunan orang hasil instancing = orang yang sama pose-nya semua (cuma warna/posisi beda) — buat latar jauh oke, buat dekat kelihatan kloningan. Update per frame O(n) di CPU; di render swangle kita CPU itu botol lehernya.

## 4. Float — `src/core/Float.tsx`
**Teknik inti:** Benda melayang goyang murni pakai sinus/kosinus waktu, dibungkus grup luar (posisi dasar) + grup dalam yang digoyang. Nggak ada fisika.
**Rumus/angka penting:**
- `t = offset acak (0–10000) + elapsedTime`
- `rotation.x = cos(t/4 * speed)/8 * rotationIntensity` (maks ±0,125 rad ≈ 7°)
- `rotation.y = sin(t/4 * speed)/8 * rotationIntensity`
- `rotation.z = sin(t/4 * speed)/20 * rotationIntensity` (maks ≈ 3°)
- `y = sin(t/4 * speed)/10`, dipetakan dari [-0.1, 0.1] ke `floatingRange` (default [-0.1, 0.1] meter), dikali `floatIntensity`.
- Periode satu ayunan penuh = `8π/speed` detik ≈ 25 detik di speed 1 — LAMBAT banget; buat video pendek speed harus dinaikkan jauh.
**Yang bisa dipelajari buat library kita:** resep goyang melayang siap pakai buat papan nama, benda ajaib, perahu kecil di air tenang, balon. Tiga sumbu rotasi amplitudonya beda-beda (x/y besar, z kecil) — itu yang bikin goyangnya terasa alami, bukan robotik. Di library kita: `t = f/30`, offset acak diganti fase tetap per benda.
**Batas buat kita:** `position.y` ditimpa mutlak (bukan ditambah) — benda harus dibungkus grup luar buat posisi dasarnya, persis kayak drei. Offset `Math.random()` bikin render nggak konsisten antar jalan.

## 5. ContactShadows — `src/core/ContactShadows.tsx`
**Teknik inti:** Bayangan kontak PALSU tanpa lampu bayangan. Kamera ortografis ditaruh di bidang tanah menghadap ke atas; seluruh scene dirender ulang dari bawah ke gambar kecil (render target 512×512) dengan material kedalaman yang dimodifikasi: makin dekat benda ke tanah, makin gelap/pekat pikselnya (`alpha = 1 - fragCoordZ`, warna dikali `fragCoordZ * 2`). Gambar itu lalu di-blur horizontal + vertikal (dan sekali lagi lebih lembut kalau `smooth`), terus ditempel sebagai tekstur transparan di bidang tanah. Hasilnya: bercak bayangan lembut nempel di bawah benda, benda nggak kelihatan melayang. (Kode aslinya dari contoh mrdoob/three.js `webgl_shadow_contact`.)
**Rumus/angka penting:**
- Default: `scale=10` (bidang bayangan 10×10 m), `resolution=512`, `blur=1` (kekuatan blur `blur/256`, blur kedua `blur*0.4/256`), `far=10` (benda di atas 10 m nggak ninggalin bayangan), `opacity=1`.
- Prop `frames`: render bayangan cuma N frame pertama lalu beku — buat set diam.
**Yang bisa dipelajari buat library kita:** pelajarannya justru jalan pintasnya: efek "benda nempel tanah" 90%-nya bisa didapat dari bidang bercak gradasi radial (tekstur lingkaran memudar) di bawah karakter/benda, skalanya mengecil+memudar pas benda naik (loncat). Itu 1 bidang transparan, tanpa render ulang. Teknik render-dari-bawahnya sendiri berguna kalau suatu saat butuh bayangan bentuk asli benda (misal kapal di air).
**Batas buat kita:** BERAT buat render kita — scene digambar ulang utuh tiap frame + 2–4x blur, di CPU swangle itu kira-kira menggandakan waktu render. Bayangannya cuma di dalam kotak `scale` dan cuma "kontak" (nggak ada arah matahari, nggak memanjang sore hari). Material override bikin semua benda ikut tergambar termasuk yang transparan — hasil di scene kita harus dites still.

## 6. Sparkles — `src/core/Sparkles.tsx`
**Teknik inti:** Partikel titik (`THREE.Points`, 1x gambar buat semua) + shader sendiri. Posisi awal acak di dalam kotak `scale`; tiap partikel punya atribut sendiri: ukuran, kecepatan, opacity, warna, dan "noise" 3 angka. Geraknya dihitung DI GPU di vertex shader: tiap titik digeser sinus/kosinus waktu — goyang di tempat, nggak jatuh, nggak naik, nggak lahir/mati. Bentuk kilainya digambar di fragment shader: kecerahan `0.05/jarakKeTengah - 0.1`, jadi titik terang di tengah memudar ke tepi (glow bulat tanpa tekstur).
**Rumus/angka penting:**
- Default `count=100`, `speed=1`, `opacity=1`, `scale=1`, ukuran acak 0–1.
- Geseran per sumbu: `sin/cos(time*speed + x*noise*100) * 0.2` meter.
- Ukuran titik di layar: `size * 25 * pixelRatio / jarakKamera` — makin jauh makin kecil.
- CPU cuma ngirim satu angka `time` per frame; sisanya GPU.
**Yang bisa dipelajari buat library kita:** resep partikel GPU murah buat debu beterbangan, kunang-kunang, bintang, serbuk ajaib, percikan. Pola "atribut per partikel + gerak sinus di shader + glow radial tanpa tekstur" bisa ditulis sendiri. Catatan jujur dari kodenya: opacity/ukuran TIDAK berdenyut — kilainya nggak berkelip, cuma bergoyang; kalau mau berkelip beneran, tambah `sin(time*speed+phase)` ke opacity di shader kita.
**Batas buat kita:** titik `gl_PointSize` ada batas ukuran maksimum hardware dan bentuknya kotak yang dipotong glow — buat kilau besar/dekat kamera jelek. Posisi acak tanpa seed (render beda tiap jalan). Di swangle (CPU) shader tetap jalan tapi jangan ribuan partikel besar.

## 7. Trail — `src/core/Trail.tsx`
**Teknik inti:** Jejak gerak = riwayat posisi benda. Posisi target dicatat ke array datar (buffer) tiap `interval` frame: array digeser kiri 3 angka (buang titik tertua), posisi terbaru ditulis di ujung. Array titik itu tiap frame diubah jadi pita segitiga menghadap kamera oleh library `meshline` (`MeshLineGeometry.setPoints`), lebar pita bisa menipis ke ekor lewat fungsi `attenuation`.
**Rumus/angka penting:**
- Default: `width=0.2` (lebar material `0.1*width`), `length=1` → buffer `length*10` titik (10 titik), `decay=1` (berapa titik digeser per pencatatan), `stride=0` (jarak minimum antar titik), `interval=1`.
- Geser buffer itu O(n) copy tiap pencatatan — murah buat 10–100 titik.
**Yang bisa dipelajari buat library kita:** konsepnya yang penting, bukan kodenya: jejak = daftar posisi lampau yang digambar jadi pita menipis. Buat kita (peluru slow-mo, ayunan pedang, komet) jejaknya JANGAN pakai riwayat — hitung mundur dari rumus gerak: titik ke-i = posisi benda di frame `f-i`. Deterministik, still di frame berapa pun langsung bener, render paralel aman. Pita menghadap kamera + menipis ke ekor itu yang ditiru.
**Batas buat kita:** versi drei-nya nggak cocok sama cara render kita — still loncat ke frame 500 jejaknya kosong/salah karena riwayatnya nggak ada; render paralel tiap worker mulai dari nol. Butuh dependensi `meshline`. Lebar pita dalam satuan dunia (`sizeAttenuation=1`).

## 8. QuadraticBezierLine — `src/core/QuadraticBezierLine.tsx` (+ `Line.tsx`)
**Teknik inti:** Garis lengkung dari 3 titik: awal `start`, akhir `end`, dan titik kendali `mid` yang menarik lengkungannya. Pakai kurva Bezier kuadratik three.js (`QuadraticBezierCurve3`), diambil `segments=20` potong → 21 titik. Titik-titik itu digambar oleh komponen `Line` sebagai "fat line" (`Line2`/`LineMaterial` dari three-stdlib): pita segitiga di ruang layar, jadi garis punya ketebalan piksel beneran (garis WebGL biasa ketebalannya mentok 1px). Ada `setPoints()` imperatif buat update titik tiap frame tanpa render ulang React.
**Rumus/angka penting:**
- Titik di kurva: `B(t) = (1-t)²·start + 2(1-t)t·mid + t²·end`, t dari 0 ke 1.
- Kalau `mid` nggak diisi: titik kendali = `(end.x, start.y, end.z)` — lengkungannya berbentuk L (datar dulu baru turun/naik).
- Tali melorot (sag): `mid` = titik tengah awal-akhir diturunkan sejauh sag di y — lengkungan Bezier-nya otomatis mirip tali beneran.
- `lineWidth` dalam piksel layar, butuh uniform `resolution` ukuran layar; `computeLineDistances()` buat garis putus-putus (dashed).
**Yang bisa dipelajari buat library kita:** ini resep tali melengkung kita: rigging kapal, jemuran, kabel lampu podcast, tali layangan, jembatan gantung. Animasinya: goyangkan `mid` pakai sinus `f` (tali berayun), update titiknya. Kalau butuh tali 3D yang kena cahaya/punya ketebalan dunia, titik Bezier yang sama bisa dipakai buat menyusun silinder kecil bersambung — kurvanya yang dipelajari, gambarnya bisa cara kita.
**Batas buat kita:** fat line itu pita datar menghadap kamera, warna flat tanpa shading — dari samping tetap kelihatan garis (bagus buat kartun, jelek kalau mau realistis). Ketebalan piksel konstan: kamera jauh garis tetap tebal. 20 segmen cukup buat tali pendek; tali panjang melengkung besar butuh segmen lebih.

---

## Kesimpulan belajar
- Yang paling bernilai buat library gerakan kita: **Outlines** (garis tepi kartun benda 3D), **Instances** (dunia hidup: padi/pohon/kerumunan — pakai InstancedMesh mentah + bekukan yang diam), **QuadraticBezierLine** (tali melengkung), **Cloud** (pola billboard instanced + seed random + fade jarak), **Sparkles** (partikel GPU murah), **Float** (resep goyang 3 sumbu).
- **ContactShadows** tekniknya berat buat render CPU kita; ambil jalan pintas bercak gradasi di bawah benda.
- **Trail** konsepnya diambil, caranya diganti hitung mundur dari rumus gerak (deterministik per frame).
- Semua teknik di atas kalau masuk library kita wajib diubah: waktu dari nomor frame `f`, random ber-seed, tanpa aset internet.
