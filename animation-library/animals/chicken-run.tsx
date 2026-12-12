/**
 * chicken-run.tsx — Ayam berlari (hewan, elemen hidup).
 *
 * Deskripsi: ayam kartun dibangun dari kode (badan telur, kepala + jengger +
 * paruh + gelambir, ekor tegak, sayap mengepak, dua kaki siklus lari cepat
 * bergantian dengan tekukan lutut, badan bobbing, kepala maju-mundur khas
 * ayam). Semua gerak fungsi deterministik nomor frame — frame sama = gambar
 * sama, tidak ada jam berjalan / acak.
 *
 * Parameter:
 *   f       nomor frame (wajib)
 *   p       posisi tanah [x, y, z] (kaki menyentuh y ini)
 *   heading arah hadap radian (0 = menghadap +x, positif berputar ke -z)
 *   speed   kecepatan lari m/detik — mengatur frekuensi langkah & kepak
 *   scale   skala keseluruhan (1 = ukuran kartun yang masih bener kelasnya:
 *           tinggi total ~0.35 m, ±0,35 tinggi Otong ~1,01 m — sampai
 *           betis/lutut bawah, jauh di bawah pinggang; ayam asli ±40 cm vs
 *           manusia ±170 cm = rasio 0,24, dinaikkan dikit dari 0,28 supaya
 *           kaki siklus larinya kebaca dari jarak adegan)
 *   color   warna badan (default putih krem)
 *
 * Contoh pakai:
 *   <RunningChicken f={f} p={[x, 0, z]} heading={-0.5} speed={3.2} />
 * Cerita yang menggerakkan posisinya per frame; modul ini yang menghidupkan
 * kaki/sayap/kepalanya. Kaki tidak tembus tanah: panjang kaki total = tinggi
 * pinggul, ayunan + tekukan lutut hanya mengangkat kaki dari tanah.
 *
 * Dependensi: react, three (mesh standar + outline inverted-hull sendiri,
 * tidak tergantung kit). Lisensi: kode kita sendiri.
 * Uji render: video-skills/test-ayam/stills_test/ (adegan Otong vs ayam).
 */
import React from 'react';

type V3 = [number, number, number];
const TAU = Math.PI * 2;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

/** bola flat + outline hitam (inverted hull), gaya kartun kita */
const Ball: React.FC<{p: V3; s: V3; color: string; r?: V3}> = ({p, s, color, r = [0, 0, 0]}) => (
  <group position={p} rotation={r}>
    <mesh scale={[s[0] * 1.07, s[1] * 1.07, s[2] * 1.07]}>
      <sphereGeometry args={[1, 20, 14]} />
      <meshBasicMaterial color="#14100e" side={1} />
    </mesh>
    <mesh scale={s} castShadow>
      <sphereGeometry args={[1, 20, 14]} />
      <meshStandardMaterial color={color} roughness={0.95} />
    </mesh>
  </group>
);
const Stick: React.FC<{p: V3; r?: V3; len: number; rad: number; color: string}> = ({p, r = [0, 0, 0], len, rad, color}) => (
  <mesh position={p} rotation={r} castShadow>
    <cylinderGeometry args={[rad, rad * 0.85, len, 8]} />
    <meshStandardMaterial color={color} roughness={0.9} />
  </mesh>
);

/** satu kaki ayam: paha + betis berlutut + jari kaki. ph = fase langkah. */
const Leg: React.FC<{z: number; ph: number}> = ({z, ph}) => {
  const swing = 0.95 * Math.sin(ph);                       // ayunan paha depan-belakang
  const knee = 0.25 + 1.15 * Math.pow(cl(Math.sin(ph + 0.9)), 1.5); // lutut menekuk saat kaki diangkat ke depan
  const ankle = -(swing + knee) * 0.55;                    // jari tetap relatif datar
  return (
    <group position={[0.03, 0.27, z]} rotation={[0, 0, swing]}>
      {/* kaki ditebalkan (rad naik) biar siklus lari kebaca dari jarak adegan;
          panjang sama, jadi tetap napak tanah */}
      <Stick p={[0, -0.065, 0]} len={0.13} rad={0.032} color="#d97a06" />
      <group position={[0, -0.13, 0]} rotation={[0, 0, knee]}>
        <Stick p={[0, -0.065, 0]} len={0.13} rad={0.026} color="#d97a06" />
        <group position={[0, -0.13, 0]} rotation={[0, 0, ankle]}>
          {[-0.55, 0, 0.55].map((a) => (
            <Stick key={a} p={[0.045 * Math.cos(a), -0.008, 0.045 * Math.sin(a)]}
              r={[0, -a, Math.PI / 2 - 0.12]} len={0.09} rad={0.017} color="#d97a06" />
          ))}
        </group>
      </group>
    </group>
  );
};

export const RunningChicken: React.FC<{
  f: number; p: V3; heading?: number; speed?: number; scale?: number; color?: string;
}> = ({f, p, heading = 0, speed = 3, scale = 1, color = '#f7f1e3'}) => {
  // frekuensi langkah naik dengan kecepatan: ~3.2 langkah/detik per kaki di 3 m/s
  const ph = TAU * (1.6 + speed * 0.85) * (f / 30);
  const bob = 0.028 * Math.abs(Math.sin(ph));              // badan memantul tiap langkah
  const pitch = -0.10 + 0.05 * Math.sin(2 * ph);           // badan condong ke depan, berdenyut
  const flap = 0.85 * Math.sin(ph * 1.0 + 0.6);           // kepak sayap seirama langkah
  const headThrust = 0.045 * Math.sin(2 * ph + 1.2);       // kepala maju-mundur khas ayam
  const tailWag = 0.18 * Math.sin(2 * ph + 2.0);
  // Geometri lokal tingginya ~0,78 m (terlalu besar: sepinggang Otong).
  // BASE menormalisasi scale=1 ke ayam ~0,35 m (±0,35 tinggi Otong; dulu
  // 0,36 -> 0,28 m ukuran asli tapi kaki kekecilan, kurang kebaca — user
  // minta dinaikkan dikit, tetap betis/lutut bawah, bukan balik sepinggang).
  // Grup berporos di tanah (y=0), jadi kaki tetap napak di skala berapa pun.
  const BASE = 0.45;
  return (
    <group position={p} rotation={[0, heading, 0]} scale={scale * BASE}>
      {/* bayangan kontak */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, 0]} scale={[0.34, 0.2, 1]}>
        <circleGeometry args={[1, 24]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.22} depthWrite={false} />
      </mesh>
      <Leg z={0.085} ph={ph} />
      <Leg z={-0.085} ph={ph + Math.PI} />
      {/* badan + ekor + sayap + kepala ikut bobbing/pitch dari pinggul */}
      <group position={[0, 0.27 + bob, 0]} rotation={[0, 0, pitch]}>
        <Ball p={[0, 0.10, 0]} s={[0.30, 0.235, 0.21]} color={color} />
        <Ball p={[0.17, 0.05, 0]} s={[0.17, 0.17, 0.155]} color={color} />{/* dada */}
        {/* ekor tegak tiga helai */}
        {[-0.35, 0, 0.35].map((a, i) => (
          <group key={i} position={[-0.24, 0.20, a * 0.16]} rotation={[a * 0.7, 0, 0.85 + tailWag * (i === 1 ? 1 : 0.6)]}>
            <mesh position={[0, 0.13, 0]} scale={[0.055, 0.17, 0.028]} castShadow>
              <sphereGeometry args={[1, 12, 10]} />
              <meshStandardMaterial color={i === 1 ? '#2e6f6a' : '#3d8a80'} roughness={0.9} />
            </mesh>
          </group>
        ))}
        {/* sayap mengepak di kedua sisi */}
        {[1, -1].map((sd) => (
          <group key={sd} position={[-0.02, 0.16, sd * 0.17]} rotation={[sd * (0.25 + flap), 0, 0.25]}>
            <mesh position={[-0.06, -0.05, sd * 0.07]} scale={[0.20, 0.13, 0.035]} castShadow>
              <sphereGeometry args={[1, 16, 12]} />
              <meshStandardMaterial color="#efe3cb" roughness={0.95} />
            </mesh>
          </group>
        ))}
        {/* leher + kepala maju-mundur */}
        <group position={[0.24 + headThrust, 0.22, 0]}>
          <Stick p={[0.01, 0.02, 0]} r={[0, 0, -0.5]} len={0.17} rad={0.055} color={color} />
          <Ball p={[0.09, 0.13, 0]} s={[0.105, 0.10, 0.09]} color={color} />
          {/* jengger */}
          {[0.03, 0.09, 0.15].map((x, i) => (
            <Ball key={i} p={[x, 0.235 - Math.abs(i - 1) * 0.018, 0]} s={[0.038, 0.05, 0.02]} color="#d8402e" />
          ))}
          {/* paruh */}
          <mesh position={[0.215, 0.115, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
            <coneGeometry args={[0.038, 0.11, 10]} />
            <meshStandardMaterial color="#f2a007" roughness={0.85} />
          </mesh>
          {/* gelambir */}
          <Ball p={[0.145, 0.035, 0]} s={[0.032, 0.05, 0.022]} color="#d8402e" />
          {/* mata panik dua sisi */}
          {[1, -1].map((sd) => (
            <group key={sd} position={[0.115, 0.155, sd * 0.082]}>
              <mesh scale={[0.030, 0.034, 0.014]}>
                <sphereGeometry args={[1, 12, 10]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
              <mesh position={[0.012, 0, sd * 0.010]} scale={[0.013, 0.015, 0.008]}>
                <sphereGeometry args={[1, 10, 8]} />
                <meshBasicMaterial color="#14100e" />
              </mesh>
            </group>
          ))}
        </group>
      </group>
    </group>
  );
};
