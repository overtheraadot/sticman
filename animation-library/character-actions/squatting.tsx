/**
 * squatting.tsx — Aksi JONGKOK (squat) karakter.
 *
 * Deskripsi: fase jongkok dari loncat, DITAHAN. Masuk 12 frame (lutut tekuk
 * dalam, pinggul turun rendah, badan condong, tangan seimbang: front ke
 * samping, side ke depan), lalu ditahan dengan napas/goyang halus selama
 * aksi berjalan — bukan cuma lewat seperti fase loncat.
 *
 * Parameter: tidak ada props khusus; pakai lewat staging:
 *   {who: 'otong', p: [0,0,0], act: 'squat', lf: f - startFrame, view: 'front'|'side'}
 * Kedalaman tahan 0.97 (dari depth jongkok loncat 1.0) +- napas 0.03.
 *
 * Dependensi: rig kit (Pose, Ctx, idle, cl, sm, lerp, TAU) — kode di bawah
 * PERSIS sama dengan yang terpasang di engine/chars/rig.tsx (helper `crouch`
 * yang sama dengan jumping.tsx + fungsi `squat`, terdaftar di ACTS sebagai
 * `squat`). Diturunkan dari kode loncat, bukan template terpisah.
 * Lisensi: kode kita sendiri. Uji render: video-skills/test-loncat/stills_test/
 * (a_jongkok_ditahan).
 */
// === LIBRARY: jumping + squatting (character-actions) ===
// JONGKOK adalah fase di dalam LONCAT: loncat = jongkok -> dorong ke atas ->
// melayang -> mendarat jongkok -> berdiri. Jadi satu helper `crouch` dipakai
// tiga kali: awal loncat, mendarat, dan aksi squat (fase yang sama, DITAHAN).
// Mekanik kaki (dari sit/dig/scoop): front view lutut tekuk = `lift` (paha
// foreshorten, lutut maju offset Z sqrt(1-(1-lift)^2)*SK.T, shin tetap vertikal);
// hip turun otomatis karena drop() mengecil, kaki tetap di tanah (p.y=0).
// Side view: paha miring ke depan (sudut negatif), lutut menekuk shin ke
// belakang; drop() sama besarnya dengan front di depth penuh (~0.25 lokal).
// `depth` 0=berdiri 1=jongkok dalam. `arm` -1=ayun belakang, 0=seimbang
// (front: tangan ke samping; side: tangan ke depan), 1=ayun ke atas.
function crouch(p: Pose, c: Ctx, depth: number, arm: number): Pose {
  const d = cl(depth);
  if (c.view === 'side') {
    const leg: Leg = [lerp(0.03, -1.2, d), lerp(0, 1.75, d), 0, 0];
    p.lL = leg; p.lR = [leg[0] + 0.05 * d, leg[1] - 0.06 * d, 0, 0];
    p.lean = 0.3 * d; p.hd = -0.08 * d;
    const sh = arm < 0 ? lerp(1.25, -0.7, -arm) : lerp(1.25, 2.35, arm);
    p.aL = [sh, 0.12, 0]; p.aR = [sh, 0.12, 0];
  } else {
    const lift = 0.88 * d, splay = 0.04 + 0.38 * d;
    p.lL = [splay, 0, 0, lift]; p.lR = [splay, 0, 0, lift];
    p.lean = 0.05 * d; p.hd = 0.1 * d; p.lookY = -0.012 * d;
    const sh = arm < 0 ? lerp(0.78, 0.05, -arm) : lerp(0.78, 2.6, arm);
    p.aL = [sh, lerp(0.15, 0.05, Math.abs(arm)), 0]; p.aR = [sh, lerp(0.15, 0.05, Math.abs(arm)), 0];
  }
  p.tsy = 1 - 0.09 * d; p.sq = 1 - 0.07 * d; p.hL = p.hR = 'open';
  return p;
}
// JONGKOK: fase jongkok dari loncat, DITAHAN. Masuk 12 frame, lalu tahan
// dengan napas/goyang halus (bukan beku) selama aksi berjalan.
function squat(c: Ctx): Pose {
  const p = idle(c), enter = sm(c.lf / 12);
  const hold = enter * (0.97 + 0.03 * Math.sin((TAU * c.t) / 2.6 + c.s));
  crouch(p, c, hold, 0);
  p.tilt = 0.015 * Math.sin((TAU * c.t) / 3.1 + c.s) * enter;
  p.hd += 0.02 * Math.sin((TAU * c.t) / 4.3 + c.s) * enter;
  return p;
}
