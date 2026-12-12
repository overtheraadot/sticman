# ricks-clip (lenarddumalagan) — studi dalam 2026-12-12

Sumber: https://github.com/lenarddumalagan/ricks-clip (dilihat juga diagramnya di https://gitdiagram.com/lenarddumalagan/ricks-clip).
Lisensi: TIDAK ada file LICENSE di repo — anggap hak cipta pemilik; ambil teknik/pelajaran, jangan salin kode/karakter/cerita. Ini BUKAN repo resmi Ricks Clips; ini skill buatan lenarddumalagan yang mendekati genre-nya (kepala putih bulat, kaki lidi).

## Isi sebenarnya
Satu skill Claude (`.claude/skills/stick-figure-shorts/`) + satu film contoh jadi (`films/asking-for-help/`, versi 9:16 1080×1920, ada narration.wav + transcript + cues).
- `SKILL.md` (111 baris): pipeline cerita → suara → timing kata → shot dalam kode → sound design → render → QA. Aturan dari feedback pembuatnya 2026-10-29.
- `references/`: visual-grammar (115), story (56), pipeline (73), sound (83).
- `assets/template/`: contoh "Three Doors" (Monty Hall, 33,6 dtk 16:9) — `kit.tsx` 212 baris (helper + Figure + Face + Shots + Captions + Soundtrack), `Film.tsx` 570 baris. Contoh kedua "Lost Phone" 59 dtk thriller.
- `scripts/`: tts.py (ElevenLabs + alignment), transcribe.py (faster-whisper), cues.py (transcript → words.ts), new_film.sh, stills.sh, render.sh, make_ambience.sh.
- Dunia 2560×1440 di-render scale 0,75; SVG + React di Remotion, BUKAN 3D. Karakter digambar kode semua, tidak ada AI image.

## Mekanik dalam
- **Karakter `Figure` (kit.tsx)**: kepala lingkaran putih r62, outline tinta 7px, mata titik, alis pembawa mood (6 mood: neutral/worried/sly/happy/surprised/sad — alis + mulut dari tabel angka), anggota badan garis tinta tunggal 9px dua ruas (limb: bahu→siku 52%, siku→tangan 48%, sudut + bend siku), tangan mitten putih, sepatu sneaker gemuk. Satu warna kostum di torso = identitas karakter. Jalan: bob |sin|·6, langkah sin·34, angkat kaki max(0,sin)·14, ayun lengan berlawanan. Kedip `blinkAt(f, seed)`: siklus 104 frame, kedip 4 frame, fase dari seed.
- **Kamera `Shots`**: daftar shot {from,to,z0,z1,fx,fy,render}; zoom eased 1,00→1,04–1,14 mengelilingi titik fokus (fx,fy). Cut tiap 2,5–4 dtk; rotasi wide→insert→medium→close-up→fakta diperagakan→payoff wide→close-up pertanyaan. Dua gaya gerak: frames-only (tableau ditahan + hidup kecil + drift handheld + shake benturan + dip hitam 2 frame sebelum reveal) dan full animation (jalan/menoleh/meraih/flinch).
- **Cahaya**: set gelap desaturasi + SATU cahaya termotivasi per shot (kerucut lampu/spotlight/layar HP/lampu mobil, blend screen) + warna kostum satu-satunya warna jenuh. Udara selalu bergerak: hujan 2–3 lapis, debu, confetti. Vignette tiap shot.
- **Aturan teks (paling keras)**: satu-satunya teks selalu tampil = subtitle polos satu baris putih, tanpa karaoke. DILARANG: fact card, tipografi layar penuh, chip, stamp, meter, label melayang, title card. Teks dalam adegan hanya pelengkap premium: satu potong pendek di prop/set, tepat di katanya (tanda pintu, label harga, layar HP asli). Fakta DIPERAGAKAN karakter/prop/cahaya/kamera — penonton paham tanpa suara. (Beda dari ReachMora yang pakai counter/stamp/label — dua mazhab penjelasan.)
- **Cerita**: hook orang kedua waktu sekarang + taruhan konkret di baris 1 → problem → twist fakta asli → payoff diperagakan → pertanyaan penutup ATAU turn, jangan dua-duanya. 30 dtk ≈ 55–95 kata, kalimat 3–9 kata, jeda ditulis "...". Formula premis siap isi (nemu dompet, 60 detik udara, tawaran uang, semua orang kira… ternyata). Aturan fakta: sumber primer dulu, angka persis, sebut apa yang diukur, bulatkan jujur, sitasi di BRIEF.md bukan di layar.
- **Timing kata**: frame film = 15 + round(detik×30); tiap shot mulai di kata kuncinya atau 2–4 frame sebelumnya supaya aksi mendarat bersama kata. Caption chunk dari cues.py.
- **Suara**: narasi loudnorm −16 LUFS, musik 0,2 di bawah suara (0,34 sesudah), ambience 0,5–0,7, SFX 0,25–0,6 di beat gambarnya, hit hanya di jeda suara. Library SFX/musik ElevenLabs + ambience gratis dari script.
- **QA checklist** lengkap di SKILL.md §7 (cerita/fakta, teks, timing, look, suara, file) + contact sheet dilihat frame demi frame.

## Yang bisa digabung ke bekal kita
1. **Fakta diperagakan, bukan kartu** — sejalan aturan user: penjelasan di benda/aksi yang kesorot. Pola §6 visual-grammar buat beat penjelasan tanpa Otong ngomong.
2. **Satu cahaya termotivasi + satu warna jenuh** buat adegan malam/horror — murah, terbaca.
3. **Kedip/idle ber-seed + alis mood dari tabel** — hidup kecil deterministik per frame, pola sama dengan rig kita.
4. **Shot rotation + push eased mengelilingi titik fokus** — versi SVG dari creep kamera; titik fokus (fx,fy) = kamera dekat ke aksi.
5. **Formula hook orang kedua + taruhan konkret baris 1 + twist fakta + pertanyaan/turn** — takaran Cerita/Penjelasan/Alur bentuk urutan, mirip ReachMora tapi tanpa counter.
6. **Render lewat entry per proyek** (satu proyek rusak tidak merusak bundle utama) + QA checklist tertulis sebelum kirim.

## Batasan / jujur
- 2D SVG datar, bukan dunia 3D kita; set gelap satu cahaya tidak cocok buat kampung siang kita — ambil buat malam saja.
- Suara bergantung ElevenLabs (berbayar); kita pakai TTS Muse.
- Belum dijalankan/di-render oleh kita — pelajaran dari membaca kode + panduan, belum bukti jalan.
- Tanpa lisensi: jangan salin kit.tsx/Film.tsx; tulis ulang tekniknya di kode kita, kredit lenarddumalagan di catatan.
