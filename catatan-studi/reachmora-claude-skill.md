# Studi dalam: folder Drive "Claude Skill" (ReachMora) — 2026-12-12

Sumber: folder Google Drive kiriman user (pemilik reachmora.info), diunduh 2026-12-12 ke
`~/workspace/drive-study/claude-skill-reachmora/`. Isi terverifikasi dari Drive connector:
- `2D-Animation/reachmora-2d-longform.zip` (451.558 byte) — 24 entri.
- `cartoon-short-kit.zip` (444.936 byte) — 19 entri.
- `SKILL.md` (14.934 byte) — skill `cartoon-audio-short`, 146 baris, dibaca utuh.

Catatan jujur: `reachmora-2d-longform.zip` isinya **identik** dengan yang sudah terpasang di
`~/workspace/custom-skills/reachmora-2d-longform/` (diff kosong). Jadi bukan versi baru —
yang baru dari pengiriman ini adalah konteksnya: tiga item ini satu paket dari ReachMora,
dan SKILL.md akar adalah pasangan cartoon-short-kit. Belum ada yang di-render/diuji jalan
dalam studi ini; semua di bawah dari membaca kode + panduan.

---

## 1. SKILL.md akar = `cartoon-audio-short` (panduan short vertikal)

Alur: ide → naskah → voiceover user → MP4 jadi. 1080×1920, 30fps, durasi persis sepanjang
voiceover. Karakter bean-head 2D (kartu canvas, outline plum) di dunia 3D berwarna, outline
tinta hitam, tekstur lukisan, DOF, kamera meluncur. Terbukti di contoh "The Soldier Who
Never Left" (19,7 dtk, 8 shot).

Aturan dalamnya yang penting buat kita:
- **Suara tidak pernah diedit/di-retime.** Gambar yang mengikuti suara; reaksi visual mendarat
  0–3 frame SEBELUM katanya. (Kita: narasi TTS kita buat sendiri, tapi prinsip "reaksi
  mendahului kata" berlaku sama.)
- **Level audio terkunci angka:** musik + SFX di 50% level suara (−6 dB gated RMS), puncak SFX
  dibatasi, tanpa ducking/kompresi yang mengubah rasio, satu gain linear + peak limiter.
  (Beda dengan aturan kita: kita cuma narasi + SFX sesuai layar, tanpa musik. Kalau suatu
  saat pakai musik, angka ini bekalnya.)
- **Ide:** 10 ide, tiap ide judul 5–8 kata + hook paradoks + twist + kenapa enak dianimasikan
  + status fakta (terdokumentasi/sengketa/legenda). Verifikasi fakta sebelum menawarkan.
- **Naskah:** ±3,7 kata/detik; hook kalimat pertama tanpa setup → setting 1–2 baris →
  eskalasi 2–4 beat makin besar (orang lain meragukan/mengejek) → pivot "But when…" →
  twist pendek ironis di kata terakhir. Kalimat 8–15 kata, angka ditulis kata.
  Ini nyambung takaran user Cerita 50 / Penjelasan 30 / Alur 20: hook+eskalasi+twist =
  cerita, pivot = penjelasan, urutan beat = alur.
- **Shot plan sebelum kode** (PLAN.md): satu baris per shot — frame, kata, setting, cahaya,
  gerak kamera, karakter/pose/ekspresi, efek, cue SFX. Frame 0 sudah gambar hook. Satu shot
  per frasa. Variasi ukuran: hook MCU → wide reveal → two-shot → insert close-up benda kunci
  → reaction close-up → gerak lingkungan buat payoff. Cahaya buat beat (siang normal, golden
  kemunduran/drama, biru malam penjelasan), lompat waktu = flash putih 6 frame, twist =
  musik berhenti + hit rendah + push-in roll.
- **Kamera/motion:** `camFromKeys` smootherstep glide 18–45 frame, easeOut buat reveal/whip,
  path Catmull-Rom buat gerak melengkung. **Setiap hold tetap creep; tidak ada yang diam
  4+ frame.** Roll 3–5° drama, flip-shake 7 frame saat benturan. Kontinuitas: gerak nyambung
  (pull back dari close-up ke wide, rack focus, crane, push ke benda); hard cut cuma lompat
  tempat/waktu + flash. Karakter tidak pernah freeze: idle, blink, head bob di kata bertekanan.
  Aksi: anticipation → overshoot `back` → settle `spring`. Jalan: kaki menanam, bob 3–7%.
  DOF di close-up/medium, fokus di mata; wide tajam; rack ±14 frame.
- **Jebakan framing vertikal** dihitung: setengah lebar horizontal = d·tan(hfov/2); di 4 m
  fov 40 cuma ±0,8 m — karakter disusun dalam kedalaman, bukan menyamping. Pagar/tiang
  melintasi wajah, jalur kamera menembus rumah/atap/semak, props depan <2 m, hero tertutup
  pilar, teks cermin. Ini pelengkap catatan kamera kita (kamera.md).
- **QA akhir:** freeze/black detect (beku ≥0,4 dtk atau frame hitam = perbaiki), loudness
  −14 LUFS, contact sheet QA dilihat sebelum kirim.

### Ketidakcocokan SKILL.md ↔ cartoon-short-kit.zip (temuan penting)
- SKILL.md bilang kit ada di `kit/` di dalam folder skill, three.js + `toon.ts` vendored,
  dan mix pakai `mix.py`. Zip yang dikirim **tidak punya `mix.py`** dan tidak vendored:
  `tools/setup.sh` mengunduh three.js r160 (npm/git) dan clone `toon.ts` dari
  github.com/mromidev/claude-animated-shorts saat setup. Jadi zip ini versi lebih lama/
  lebih ramping dari yang dideskripsikan SKILL.md — jangan klaim "tanpa network".
- Contoh `example/soldier/audio.py` mencampur dengan ducking (`music * duck * 1.4`),
  bertentangan dengan aturan SKILL.md sendiri (tanpa ducking, musik tepat 50%).
  Artinya aturan level itu pelajaran dari contohnya, bukan yang contohnya lakukan.

## 2. cartoon-short-kit.zip (mesin short-nya)

Struktur: `engine/` (main.js 429 baris, paint.js 154, roman.js 260, motion.js 49,
index.html), `example/soldier/` (story.js, audio.py, stills.jpg), `tools/` (setup.sh,
timing.py, render.mjs, sheet.py, finish.sh). Tanpa Remotion, tanpa GPU: three.js di
Chromium headless, CPU WebGL ±3–10 dtk/frame.

Mekanik dalamnya:
- **Semua fungsi murni nomor frame.** `story.js` mengekspor SHOTS, `shotAt`, `camAt`,
  `dofAt`, LIGHTS, `worldAt(f)`, `actorsAt(f,T)`, `fxAt(f,T)`. Sama prinsipnya dengan
  frame-deterministik kita — bekal ini menguatkan, bukan mengganti.
- **Karakter = kartu canvas** 1200×2000, asal di telapak kaki, billboard yaw saja, blob
  kontak + bayangan alpha-test, tidak pernah di-ink pass dunia. `romanFront` menggambar di
  kanvas desain 600×1000, sol y=975, kartu 2,25 m. Outfit sebagai data (OUTFITS), pose
  lengan bernama (hang/spear/point/up/wave/hip/belly/temple/lift/reach/cheek/shield/cross/
  thumb), ekspresi dari FACE toon.ts + snore/stubborn/squint. Kunci kartu dibulatkan `q()`
  supaya canvas hanya digambar ulang saat pose berubah terlihat — hemat render.
  Bagian terlepas (helm diangkat) = kartu sendiri disejajarkan `headCenter(seed)`.
- **Dunia primitif + tekstur lukisan canvas** (`paint.js`): planks, beam, rotten, stone,
  mossy, grass, dirt, plaster, roof, marble, banner, teks ukiran — semua flat dengan
  jahitan gelap, seed RNG sendiri (LCG). `tbox` menjaga kerapatan texel konstan.
  Latar: bukit bola setengah terkubur, gunung kerucut + salju, pohon cypress/pine,
  rumah jauh, awan billboard lukisan. Set piece runtuh/jatuh/pintu = grup pivot digerakkan
  progres 0..1 eased + stagger.
- **Ink pass normal+depth:** dunia → material normal/depth, kartu → mask alpha-test
  (rgb 0, a=depth), blob/awan/langit disembunyikan, air normal datar; fog+shadow mati
  selama pass. Ink hanya sisi dekat lompatan kedalaman; crease dari dot normal; tetangga
  kartu dilewati; ink memudar 140–520 m. DOF 48 tap dengan uji CoC per sampel.
  Ini saudara dekat InkPass kita (yang kemarin bug ghost-rectangle LineSegments2) —
  bedanya di sini kartu dikecualikan lewat mask, bukan klasifikasi objek.
- **motion.js** (49 baris, padat): smootherstep, easeOut/In, `back` overshoot, `anticip`
  wind-up, `spring` settle; spline Catmull-Rom centripetal; `camFromKeys` dengan creep
  push-in saat hold + kicks benturan 7 frame; `idle(f,seed)` bob/tilt/headTilt sinus;
  `blinkAt` kelopak 4 frame tiap 0,5–2,3 dtk; `walk` fase langkah + jarak tanam.
  Semua deterministik per seed — persis pola yang bisa digabung ke library kita
  (camera creep, idle, blink) tanpa clock.
- **timing.py:** whisper word timestamps kalau ada; kalau tidak, frasa naskah (potong di
  tanda baca) disejajarkan ke segmen bicara deteksi senyap pakai DP yang mencocokkan
  suku kata ke durasi + penalti akhir kalimat di tengah segmen. Kata dalam frasa disebar
  per suku kata. Alternatif bekal kalau alignment whisper kita bermasalah.
- **audio.py contoh:** musik march sintetis (kick/snare, bass petik, brass pad) berhenti di
  twist lalu drone rendah; SFX per event frame/30. Tapi mix-nya ducking (lihat di atas).

## 3. reachmora-2d-longform.zip (long-form 16:9, skia-python)

Sudah terpasang identik; studi ini membaca dalamnya lagi sebagai satu paket:
- **Kita tidak menulis kode gambar; kita menulis `story.json`** (cast + shots per rentang
  kalimat `s`, cue `at` = kata/frasa dari kalimat shot itu sendiri). Engine menyelaraskan
  ke voiceover kata demi kata (sherpa-onnx + Parakeet TDT 0,6B, unduh ±460 MB saat setup;
  fallback deteksi jeda = cue lebih longgar) lalu render.
- **Shot kinds** (engine/shots.py): wide, dialogue, walk, closeup, skyline, crowd, table
  (dokumen dari atas meja meluncur masuk — koran/surat/kontrak/struk/foto/uang/HP, tangan
  lengan baju mendorong), map (rute titik-titik + kendaraan), chart, counter, icon, list,
  versus, title (kartu hitam tulisan tangan diketik; senyap = kartu bab). Shot tanpa `s` =
  senyap, menyisipkan jeda, suara digeser tidak dipotong.
- **Penjelasan ditunjukkan, bukan diomongkan:** tiap angka besar wajib counter/chart/label
  + perbandingan sehari-hari; label pop-in 1–4 kata maks 3 per shot; stamp karet slam +
  shake; tag tempat/waktu; lower third nama pertama muncul; bubble pikiran; polaroid
  penutup (flash, freeze miring, ring merah, caption payoff). Ini persis pelajaran user:
  penjelasan di bendanya (dokumen di meja dari atas = saudara "isi buku dari atas").
- **Pacing long-form:** shot 3–8 dtk; tidak lebih 2 kind sama berturut; rotasi world shot
  ↔ grafik; reaction closeup sesudah klaim besar; re-hook tiap 60–90 dtk; kartu bab tiap
  2–3 menit. Struktur naskah per durasi (3/5/10/15 mnt, ±150 kata/mnt), cold open tengah
  aksi buat 10 mnt, reversal ±menit 6, callback penutup.
- **Karakter puppet** (engine/kit.py, adaptasi skill aivxer): kepala bulat, satu outline
  tinta tebal #18161B 6px, flat + satu bayangan keras, pose snap overshoot, idle-bob +
  blink + squash di cut otomatis, beats ganti pose/emosi di cue kata (2–3 per shot biar
  hidup), talk mulut mengikuti voiceover, enter/exit/walk. Emosi 16, pose 17.
- **Cahaya malam:** multiply darkness + kolam cahaya dilubangi (night()), bloom seperempat
  resolusi, grade numpy. Aturan performa CPU skia: gradien/blend/blur full-frame lambat —
  yang statis masuk cache per shot di `prepare()`, efek full-frame di numpy, per frame
  hanya vektor + blit sejajar sumbu.
- **Render:** paralel semua core kecuali satu, resume dari cache per shot, ubah satu shot
  hanya shot itu render ulang; 1080p ±3–4 menit render per menit video di 8 core.
  Musik orisinal sintetis per mood (mystery/upbeat/dramatic/calm/tense), aransemen berubah
  tiap 8 bar, ducking di bawah bicara, master −14 s.d. −15 LUFS, musik terbaca −18 s.d.
  −21 dB terhadap suara saat bicara.
- Contoh `examples/marshmallow/` (2:20, 31 shot) memakai semua kind kecuali map; ada
  catatan faktanya (replikasi 2018 efek lebih kecil) — contoh kejujuran fakta.

## Yang bisa digabung ke bekal kita (belum dibangun, jangan klaim bisa)
1. **Kamera:** creep saat hold + kicks benturan + spline via-point (motion.js) → modul
   camera library kita; rumus jebakan framing vertikal → pelengkap kamera.md.
2. **Karakter hidup murah:** idle/blink/head-bob deterministik per seed + kunci kartu
   dibulatkan `q()` (gambar ulang hanya saat berubah) → pola hemat render.
3. **Penjelasan di benda:** shot `table` dokumen dari atas + label/stamp/counter →
   bahasa visual penjelasan tutorial/buku kita; tiap angka di layar + perbandingan.
4. **Naskah:** hook paradoks, eskalasi diejek, pivot mekanisme, twist kata terakhir;
   reaksi 0–3 frame sebelum kata; re-hook 60–90 dtk buat video panjang.
5. **Audio:** angka level terkunci (−6 dB musik/SFX dari suara; long-form −18..−21 dB
   musik saat bicara) + QA freeze/black/loudness sebelum kirim.
6. **Timing cadangan:** DP frasa↔segmen senyap per suku kata kalau ASR tidak ada.
7. **Tekstur lukisan canvas ber-seed** (paint.js) buat permukaan benda kita yang masih
   flat polos (dinding papan belum ada garis papan — planks painter menjawab itu).

## Batasan / belum terbukti
- Tidak ada yang dijalankan/di-render dalam studi ini. Kecepatan CPU, hasil visual,
  dan kecocokan gaya dengan stickman kita belum terbukti.
- cartoon-short-kit butuh unduhan saat setup (three.js, toon.ts, Playwright) — bukan
  paket tertutup; `mix.py` yang dijanjikan SKILL.md tidak ada di zip.
- reachmora long-form butuh model ASR ±460 MB + skia-python; gaya puppet-nya beda dari
  Otong/Pak RT — ambil mekaniknya (story.json, cue kata, shot penjelasan), bukan bentuknya.
- Kredit/lisensi: ReachMora (workflow, engine story.json, shot library, sets, props,
  alignment, musik, mix — "Keep this credit when sharing the skill"); kit.py puppet/
  night-lighting/grade adaptasi skill "Claude 2D Animation Long Form" aivxer;
  cartoon-short-kit dibangun di atas mromidev/claude-animated-shorts (MIT: toon.ts, nilai
  look, aturan keterbacaan); font Caveat Brush + Kalam OFL, Permanent Marker Apache 2.0;
  sherpa-onnx Apache 2.0, model Parakeet CC-BY-4.0; skia-python BSD.
