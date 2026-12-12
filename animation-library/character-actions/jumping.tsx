/**
 * jumping.tsx — Aksi LONCAT (jump) karakter.
 *
 * Deskripsi: satu siklus loncat 48 frame: jongkok (lutut tekuk, pinggul turun,
 * tangan ayun belakang) -> dorong ke atas (kaki lurus, tangan ayun ke atas,
 * badan meregang) -> melayang (puncak di lf=24, kaki menekuk) -> jatuh ->
 * mendarat jongkok -> berdiri lagi. Deterministik dari nomor frame (lf).
 *
 * Parameter: tidak ada props khusus; pakai lewat staging:
 *   {who: 'otong', p: [0,0,0], act: 'jump', lf: f - startFrame, view: 'front'|'side'}
 * Tinggi puncak 0.34 satuan lokal (x skala karakter), siklus 48 frame @30fps.
 *
 * Dependensi: rig kit (Pose, Ctx, idle, cl, sm, lerp, TAU) — kode di bawah
 * PERSIS sama dengan yang terpasang di engine/chars/rig.tsx (helper `crouch`
 * + fungsi `jump`, terdaftar di ACTS sebagai `jump`). File ini catatan modul
 * library-nya; sumber jalan tetap rig, jangan edit salah satu saja.
 * Lisensi: kode kita sendiri. Uji render: video-skills/test-loncat/stills_test/
 * (b_loncat_jongkok, c_loncat_puncak, d_mendarat).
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
// LONCAT: siklus 48 frame dari lf (frame sejak aksi mulai), deterministik.
// 0-12 jongkok turun (tangan ayun belakang) -> 12-18 dorong ke atas (kaki
// lurus, tangan ayun ke atas, badan meregang) -> 18-30 melayang (parabola,
// puncak lf=24, kaki menekuk) -> 30-36 jatuh -> 36-44 mendarat jongkok ->
// 44-48 berdiri lagi.
function jump(c: Ctx): Pose {
  const p = idle(c), P = 48, lf = ((c.lf % P) + P) % P;
  let depth = 0, arm = 0, air = 0;
  if (lf < 12) { const u = sm(lf / 12); depth = u; arm = -u; }
  else if (lf < 18) { const u = sm((lf - 12) / 6); depth = 1 - u; arm = lerp(-1, 1, u); air = 0.45 * u; p.sq = 1 + 0.06 * u; }
  else if (lf < 36) { const u = (lf - 18) / 18; arm = lerp(1, 0.35, u);
    // tinggi: sambung dari dorongan (0.15) -> puncak lf=24 (0.34) -> tanah lf=36 (0), jatuh makin cepat
    const h = lf < 24 ? lerp(0.153, 0.34, sm((lf - 18) / 6)) : 0.34 * (1 - Math.pow((lf - 24) / 12, 1.6));
    if (c.view === 'side') { p.lL = [-0.55, 0.95, -0.4, 0]; p.lR = [-0.35, 0.8, -0.4, 0]; }
    else { p.lL = [0.16, 0, -0.45, 0.5]; p.lR = [0.16, 0, -0.45, 0.5]; }
    p.aL = [c.view === 'side' ? 2.35 : 2.6, 0.1, 0]; p.aR = [c.view === 'side' ? 2.35 : 2.6, 0.1, 0];
    p.hL = p.hR = 'open'; p.lean = c.view === 'side' ? 0.1 : 0; p.hd = -0.05; p.y = h; p.hat = 0.02 * (h / 0.34); return p; }
  else if (lf < 44) { const u = sm((lf - 36) / 8); depth = 0.88 * u; arm = 0.35 * (1 - u); p.sq = 1 - 0.05 * u; }
  else { const u = sm((lf - 44) / 4); depth = 0.88 * (1 - u); arm = 0; }
  crouch(p, c, depth, arm);
  p.y = 0.34 * air; p.hat = 0.025 * depth;
  return p;
}
