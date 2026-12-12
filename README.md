# sticman

Bekal kode + catatan belajar buat video stickman Otong & Pak RT (@sticmanter).
Diperbarui 2026-12-12 supaya repo mencerminkan keadaan sekarang, bukan cuma paket lama.

## Struktur

- `animation-library/` — **kode elemen hidup buatan kita sendiri**, satu elemen satu file,
  cerita tinggal import. Isi sekarang:
  - `objects/rumah-desa.tsx` — rumah kampung Indonesia berparameter + seed
    (ruang, panggung/pondasi, teras, atap limasan/joglo/pelana, pintu bisa dibuka,
    interior ruangan buat kamera di dalam).
  - `animals/chicken-run.tsx` — ayam berlari dari kode (kaki siklus lari, sayap
    mengepak, kepala maju-mundur), skala bener terhadap manusia.
  - `character-actions/jumping.tsx` + `squatting.tsx` — loncat dan jongkok
    (jongkok diturunkan dari fase jongkoknya loncat).
  - `characters/bree-agung.md` — karakter Bree (Muse) + Agung.
  - `utilities/scale-reference.md` — referensi ukuran benda vs tinggi manusia.
  - `animation-library-index.md` — index status jujur tiap elemen (ADA/DIBANGUN/BELUM).
  - `MASTER-SOURCE-LIBRARY.md` — panduan sumber belajar (dari user).
- `catatan-studi/` — **catatan belajar repo/teknik** buat masa depan: kamera,
  drei, Cheoma, Aventador configurator, ReachMora, ricks-clip, GitDiagram,
  plus kategori kendaraan/air/pertanian/bangunan/masak/alam/mesin/aksi/desa.
  Mulai dari `catatan-studi/INDEX.md`.
- `3d-stickman/` — paket lama (skill + animated-shorts-kit) seperti sebelumnya.

## Prinsip

- Panduan/repo itu guru, bukan cetakan: mekaniknya dipelajari, variasinya dibuat sendiri.
- Elemen harus hidup, kamera harus hidup dan ngikutin konteks adegan
  (di dalam rumah ya kamera di dalam; masak ya kamera dekat ke aksinya).
- Takaran video cerita: Cerita 50% · Penjelasan 30% · Alur 20%.
  Penjelasan ditunjukkan di benda yang kesorot, bukan cuma dibilangin.
- Kode inti disimpan terpisah dari file cerita; hapus cerita, bekalnya tetap ada.
- Gerakan deterministik per nomor frame (Remotion), acak wajib berbenih.

## Kredit sumber

- Styx (@styxscales) — Animated Shorts Kit, fondasi mesin. Kredit tetap.
- Cheoma (midagedev, MIT) — metode parameterisasi rumah; bentuk kampung Indonesia buatan kita.
- drei (pmndrs, MIT), ReachMora / aivxer / mromidev (MIT) — teknik dipelajari, dicatat di `catatan-studi/`.
- Ricks Clips — inspirasi gaya; repo ricks-clip (lenarddumalagan, tanpa lisensi)
  hanya dipelajari tekniknya, kodenya tidak disalin.
- GitDiagram (ahmedkhaleel2004, MIT) — alat peta repo.

Kode di `animation-library/` dan catatan di `catatan-studi/` adalah hasil belajar
dan buatan kita sendiri. File paket berbayar tidak ditambahkan ke update ini.
