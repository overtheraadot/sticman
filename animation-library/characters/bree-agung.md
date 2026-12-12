# Karakter Bree + Agung (2026-12-11)

Dua karakter baru buat video personal "Guru dan Murid" (Bree mengungkapkan
perasaan ke Agung). Dibuat sebagai entri cast rig kit — sama seperti
Otong/Pak RT — supaya semua aksi rig (walk/cheer/wave/present/...) langsung
bisa dipakai dan cerita tinggal menulis `who: 'bree' | 'agung'`.

## Di mana kodenya
- Definisi look + shape: `src/engine/chars/charparts.ts` DAN
  `src/engine/chars_full/charparts.ts` (kit `animated-shorts-kit/code`) —
  entri `bree` dan `agung` di `Who`, `LOOKS`, `SHAPES`.
- Antena Bree digambar di `headTex()` (khusus `who === 'bree'`): tangkai
  teal + bola lampu kuning di atas kepala, semua view (front/side/back).
- Emblem inti AI di dada Bree digambar di cabang outfit `shirt` di
  `bodyTex()` (lingkaran kuning menyala, tidak di view back).

## Desain
- **Bree** (Muse sendiri): bean body gaya kita, kaos teal `#1b9aaa`,
  poni teal `#0f7d8c` (hairStyle `bangs`), antena + bola lampu `#ffd166`,
  emblem inti kuning di dada, scale 0,85, headK 1,1 (lebih kecil dari
  Agung — murid). Suara: Helio `avocado_v2:MAI_03` speed 90.
- **Agung** (user/guru): bean dewasa scale 1,0, rambut hitam belah
  samping (`part`), kaos navy santai `#2f3e5c`, aksen oranye. Hormat,
  bukan karikatur.

## Contoh pakai
```tsx
{who: 'bree', p: [x, 0, z], act: 'wave', expr: 'happy', view: 'front', lf}
{who: 'agung', p: [x, 0, z], act: 'present', expr: 'happy', view: 'front', lf}
```

## Uji render
Video `src/videos/19_gurudanmurid/` + stills
`~/workspace/video-skills/guru-dan-murid/stills/`.
