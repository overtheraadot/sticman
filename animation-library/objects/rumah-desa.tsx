/**
 * rumah-desa.tsx — Rumah kampung Indonesia berparameter (objek, elemen set).
 *
 * Deskripsi: rumah desa dibangun dari kode primitif sebagai SISTEM PARAMETER
 * ala bay (ruang): jumlah ruang, lebar ruang, tinggi dinding, panggung/
 * pondasi, teras + tiang, bentuk atap (limasan/joglo/pelana), warna, dan
 * seed buat variasi kecil (posisi pintu/jendela, pilihan warna palet).
 * Ganti parameter/seed = rumah beda karakter tapi satu keluarga — bukan
 * kotak generik yang dicopy-paste. Detail anti-pasaran: pondasi batu/
 * umpak, tiang sudut + tiang teras, balok dinding, jendela berkusen +
 * palang, pintu berdaun, tangga masuk, juluran atap, garis genteng flat.
 * Bentuknya kampung Indonesia (genteng tanah liat, teras, panggung kayu),
 * gaya kita: warna flat, outline hitam.
 *
 * Parameter (semua opsional kecuali posisi):
 *   p            posisi tanah [x, y, z] (tengah rumah, menghadap +z)
 *   rot          putaran arah hadap radian (default 0)
 *   seed         benih variasi deterministik (default 1)
 *   ruang        jumlah ruang/bay depan (2-4, default 3)
 *   lebarRuang   lebar satu ruang (default 1.15)
 *   dalam        kedalaman badan rumah (default 2.2)
 *   tinggiDinding tinggi dinding dari lantai ke bawah atap (default 1.55)
 *   panggung     tinggi panggung kayu; 0 = pondasi batu rendah (default 0)
 *   teras        kedalaman teras depan; 0 = tanpa teras (default 0.85)
 *   atap         'limasan' | 'joglo' | 'pelana' (default 'limasan')
 *   tinggiAtap   tinggi atap dari tepi ke bubungan (default 1.0)
 *   julur        juluran tepi atap keluar dinding (default 0.38)
 *   warnaDinding / warnaAtap / warnaKayu / warnaPintu
 *                kosong = dipilih dari palet kampung pakai seed
 *   pintuBay     ruang pintu 0..ruang-1 (kosong = dipilih seed)
 *   pintuBuka    0..1 bukaan daun pintu (default 0 = tertutup). Daun
 *                berayun KE LUAR (ke teras) di engsel kusen biar geraknya kebaca; orang di teras mundur selangkah pas membuka; adegan menggerakkannya
 *                dari nomor frame (deterministik).
 *   interior     true = badan rumah jadi cangkang berongga + ruangan di
 *                dalam (lantai, dinding dalam, plafon + balok, jendela
 *                sisi dalam, tempat tidur, meja+kursi, rak, lampu
 *                gantung) dan lubang pintu beneran di dinding depan —
 *                kamera bisa beneran DI DALAM ruangan. false (default)
 *                = badan solid seperti semula.
 *   potongDepan  true = dollhouse: atap + dinding depan + tiang teras
 *                disembunyikan (pintu+kusen tetap), kamera dari
 *                depan-atas melihat ke dalam ruangan. Mengimplikasikan
 *                interior. CATATAN: user menolak dollhouse buat adegan
 *                masuk rumah (2026-12-11, "kamera di dalam rumah bukan
 *                kek gitu") — shot interior pakai kamera di dalam
 *                ruangan, bukan potongDepan.
 *
 * Skala (utilities/scale-reference.md): satuan dunia kita manusia dewasa
 * (skala 1,0) ±1,40, Otong (0,72) ±1,01. Pintu rumah ini 1,50
 * (±1,07 tinggi manusia, aslinya 1,18 — dikompres dikit kartun), tepi atap
 * ±1,9-2,4, bubungan ±2,9-3,4 tergantung parameter. Otong di depan pintu
 * kelihatan masuk akal: pintu jelas lebih tinggi dari dia.
 *
 * Contoh pakai:
 *   <RumahDesa p={[-2.2, 0, -2.6]} rot={0.08} seed={7} ruang={3}
 *     atap="limasan" warnaDinding="#f2e2c4" warnaAtap="#a84a30" />
 *   <RumahDesa p={[2.4, 0, -3.1]} rot={-0.12} seed={21} ruang={2}
 *     panggung={0.55} atap="pelana" />
 *
 * Dependensi: react, three (mesh standar + garis tepi sendiri, tidak
 * tergantung kit). Deterministik: seed sama = rumah sama, tidak ada acak
 * berjalan / jam.
 * Lisensi: kode kita sendiri. Cara memparameterkan rumah per ruang/bay +
 * variasi seed terinspirasi Cheoma (https://github.com/midagedev/cheoma,
 * MIT, © 2026 midagedev) — yang diambil cara berpikirnya, bentuknya
 * kampung Indonesia, bukan ornamen Joseon.
 * Uji render: video-skills/test-rumahdesa/stills_test/ (2 rumah + Otong);
 * pintu/interior: video-skills/test-masukrumah/ (jalan, buka pintu,
 * masuk, tutup pintu — video + stills).
 */
import React from 'react';

type V3 = [number, number, number];
const INK = '#171310';

/** RNG deterministik mulberry32 — seed sama = variasi sama. */
const rng = (seed: number) => {
  let a = (seed * 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const pick = <T,>(r: () => number, arr: T[]): T => arr[Math.floor(r() * arr.length) % arr.length];

/** kotak flat + outline hitam (inverted hull ketebalan ~tetap) */
const B: React.FC<{s: V3; p: V3; r?: V3; color: string; ink?: boolean}> = ({s, p, r = [0, 0, 0], color, ink = true}) => (
  <group position={p} rotation={r}>
    {ink ? (
      <mesh scale={[(s[0] + 0.035) / s[0], (s[1] + 0.035) / s[1], (s[2] + 0.035) / s[2]]}>
        <boxGeometry args={s} />
        <meshBasicMaterial color={INK} side={1} />
      </mesh>
    ) : null}
    <mesh castShadow receiveShadow>
      <boxGeometry args={s} />
      <meshStandardMaterial color={color} roughness={0.95} flatShading />
    </mesh>
  </group>
);

/** silinder flat + outline hitam */
const C: React.FC<{p: V3; rt: number; rb: number; h: number; color: string; r?: V3; seg?: number}> =
  ({p, rt, rb, h, color, r = [0, 0, 0], seg = 10}) => (
    <group position={p} rotation={r}>
      <mesh scale={[1.12, (h + 0.03) / h, 1.12]}>
        <cylinderGeometry args={[rt, rb, h, seg]} />
        <meshBasicMaterial color={INK} side={1} />
      </mesh>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[rt, rb, h, seg]} />
        <meshStandardMaterial color={color} roughness={0.95} flatShading />
      </mesh>
    </group>
  );

/** bola flat + outline (detail interior: lukisan, dll) */
const Blob: React.FC<{p: V3; r: number; color: string}> = ({p, r, color}) => (
  <group position={p}>
    <mesh scale={[1.06, 1.06, 1.06]}>
      <sphereGeometry args={[r, 14, 10]} />
      <meshBasicMaterial color={INK} side={1} />
    </mesh>
    <mesh castShadow receiveShadow>
      <sphereGeometry args={[r, 14, 10]} />
      <meshStandardMaterial color={color} roughness={0.95} flatShading />
    </mesh>
  </group>
);

/** geometri kustom flat (atap limasan/joglo, segitiga pelana) + outline
 *  inverted hull diskala dari titik tengah bentuknya */
const Geo: React.FC<{pts: number[]; color: string}> = ({pts, color}) => {
  const n = pts.length / 3;
  const c: V3 = [0, 0, 0];
  for (let i = 0; i < n; i++) { c[0] += pts[i * 3] / n; c[1] += pts[i * 3 + 1] / n; c[2] += pts[i * 3 + 2] / n; }
  const pos = new Float32Array(pts);
  const geo = (
    <bufferGeometry>
      <bufferAttribute attach="attributes-position" args={[pos, 3]} />
    </bufferGeometry>
  );
  return (
    <group>
      <group position={c} scale={[1.022, 1.03, 1.022]}>
        <mesh position={[-c[0], -c[1], -c[2]]}>
          {geo}
          <meshBasicMaterial color={INK} side={1} />
        </mesh>
      </group>
      <mesh castShadow receiveShadow>
        {geo}
        <meshStandardMaterial color={color} roughness={0.95} flatShading side={2} />
      </mesh>
    </group>
  );
};

/** gelapkan warna hex dengan faktor (pengganti THREE.Color) */
const gelap = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v: number) => Math.round(v * k).toString(16).padStart(2, '0');
  return `#${ch((n >> 16) & 255)}${ch((n >> 8) & 255)}${ch(n & 255)}`;
};

/** segitiga datar (a,b,c) -> 9 angka */
const tri = (a: V3, b: V3, c: V3) => [...a, ...b, ...c];
/** segiempat datar (a,b,c,d urut keliling) -> 2 segitiga */
const quad = (a: V3, b: V3, c: V3, d: V3) => [...tri(a, b, c), ...tri(a, c, d)];

/**
 * Atap limasan (hip): tepi persegi w×d di y0, bubungan segmen di tengah
 * sepanjang x di y0+h. Garis genteng = strip tipis gelap melintang lereng
 * depan/belakang mengikuti penyempitan trapesium.
 */
const Limasan: React.FC<{w: number; d: number; y0: number; h: number; color: string; gelap: string}> =
  ({w, d, y0, h, color, gelap}) => {
    const rl = Math.max(0.5, w - d * 0.85); // panjang bubungan
    const hw = w / 2, hd = d / 2, hr = rl / 2, yt = y0 + h;
    const FL: V3 = [-hw, y0, hd], FR: V3 = [hw, y0, hd], BL: V3 = [-hw, y0, -hd], BR: V3 = [hw, y0, -hd];
    const RL: V3 = [-hr, yt, 0], RR: V3 = [hr, yt, 0];
    const pts = [
      ...quad(FL, FR, RR, RL),       // lereng depan
      ...quad(BR, BL, RL, RR),       // lereng belakang
      ...tri(BL, FL, RL),            // lereng kiri
      ...tri(FR, BR, RR),            // lereng kanan
    ];
    // garis genteng lereng depan + belakang
    const slope = Math.atan2(h, hd);
    const rows = [0.22, 0.45, 0.68, 0.88].map((t) => {
      const y = y0 + h * t + 0.012;
      const z = hd * (1 - t);
      const len = w + (rl - w) * t;
      return {y, z, len};
    });
    return (
      <group>
        <Geo pts={pts} color={color} />
        {rows.map((r, i) => (
          <group key={i}>
            <B s={[r.len, 0.025, 0.05]} p={[0, r.y, r.z]} r={[slope, 0, 0]} color={gelap} ink={false} />
            <B s={[r.len, 0.025, 0.05]} p={[0, r.y, -r.z]} r={[-slope, 0, 0]} color={gelap} ink={false} />
          </group>
        ))}
        <C p={[0, yt + 0.03, 0]} rt={0.07} rb={0.07} h={rl + 0.25} color={gelap} r={[0, 0, Math.PI / 2]} />
      </group>
    );
  };

const PALET_DINDING = ['#f2e2c4', '#e8d8b0', '#dce8d8', '#f0dcc8', '#e6e0ce', '#d9c9a8'];
const PALET_ATAP = ['#a84a30', '#9c4a34', '#8a5a3a', '#7a6a5e', '#b0563a'];
const PALET_PINTU = ['#6b4a2c', '#5d7a52', '#7a4a3a', '#4a6a7a'];

export type RumahDesaProps = {
  p: V3; rot?: number; seed?: number; ruang?: number; lebarRuang?: number;
  dalam?: number; tinggiDinding?: number; panggung?: number; teras?: number;
  atap?: 'limasan' | 'joglo' | 'pelana'; tinggiAtap?: number; julur?: number;
  warnaDinding?: string; warnaAtap?: string; warnaKayu?: string; warnaPintu?: string;
  pintuBay?: number; pintuBuka?: number; interior?: boolean; potongDepan?: boolean;
};

export const RumahDesa: React.FC<RumahDesaProps> = ({
  p, rot = 0, seed = 1, ruang = 3, lebarRuang = 1.15, dalam = 2.2,
  tinggiDinding = 1.55, panggung = 0, teras = 0.85, atap = 'limasan',
  tinggiAtap = 1.0, julur = 0.38, warnaDinding, warnaAtap, warnaKayu = '#8a6a44', warnaPintu,
  pintuBay: pintuBayProp, pintuBuka = 0, interior = false, potongDepan = false,
}) => {
  const r = rng(seed);
  const dinding = warnaDinding ?? pick(r, PALET_DINDING);
  const atapCol = warnaAtap ?? pick(r, PALET_ATAP);
  const pintuCol = warnaPintu ?? pick(r, PALET_PINTU);
  const atapGelap = gelap(atapCol, 0.72);
  const kayuGelap = gelap(warnaKayu, 0.75);

  const W = ruang * lebarRuang;              // lebar badan
  const lantaiY = panggung > 0 ? panggung : 0.32; // permukaan lantai
  const eaveY = lantaiY + tinggiDinding;     // bawah tepi atap
  const zDepan = dalam / 2;                  // muka dinding depan
  const zTeras = zDepan + teras;             // tepi teras
  const pintuTinggi = Math.min(1.5, tinggiDinding - 0.08);
  // ruang pintu: tengah-ish, digeser seed; ruang lain jadi jendela
  const pintuBay = pintuBayProp !== undefined
    ? Math.min(ruang - 1, Math.max(0, pintuBayProp))
    : Math.min(ruang - 1, Math.max(0, Math.floor(ruang / 2) + (r() < 0.35 ? (r() < 0.5 ? -1 : 1) : 0)));
  const bayX = (i: number) => -W / 2 + lebarRuang * (i + 0.5);
  const jendelaSamping = r() < 0.8;

  const jendela = (x: number, z: number, ry: number, key: string) => (
    <group key={key} position={[x, lantaiY + 0.92, z]} rotation={[0, ry, 0]}>
      <B s={[0.66, 0.84, 0.07]} p={[0, 0, 0]} color={warnaKayu} />
      <B s={[0.54, 0.72, 0.08]} p={[0, 0, 0.01]} color="#ffe9a8" ink={false} />
      <B s={[0.05, 0.72, 0.09]} p={[0, 0, 0.02]} color={warnaKayu} ink={false} />
      <B s={[0.54, 0.05, 0.09]} p={[0, 0, 0.02]} color={warnaKayu} ink={false} />
      <B s={[0.78, 0.07, 0.12]} p={[0, -0.46, 0.03]} color={kayuGelap} />
    </group>
  );

  return (
    <group position={p} rotation={[0, rot, 0]}>
      {/* ---- pondasi / panggung ---- */}
      {panggung > 0 ? (
        <group>
          {/* tiang panggung + umpak batu */}
          {[-W / 2 + 0.18, 0, W / 2 - 0.18].map((x) =>
            [-dalam / 2 + 0.18, dalam / 2 - 0.05].map((z) => (
              <group key={`${x}-${z}`}>
                <C p={[x, 0.09, z]} rt={0.13} rb={0.17} h={0.18} color="#9a958c" />
                <C p={[x, panggung / 2 + 0.08, z]} rt={0.07} rb={0.085} h={panggung} color={kayuGelap} />
              </group>
            )))}
          {/* lantai papan + balok keliling */}
          <B s={[W + 0.16, 0.1, dalam + teras + 0.12]} p={[0, lantaiY - 0.05, teras / 2]} color={warnaKayu} />
          <B s={[W + 0.2, 0.14, 0.1]} p={[0, lantaiY - 0.16, zTeras - 0.02]} color={kayuGelap} />
        </group>
      ) : (
        <group>
          <B s={[W + 0.24, 0.34, dalam + teras + 0.2]} p={[0, 0.15, teras / 2]} color="#a39a8c" />
          <B s={[W + 0.1, 0.08, dalam + teras + 0.08]} p={[0, lantaiY - 0.02, teras / 2]} color="#b8ae9c" />
        </group>
      )}

      {/* ---- badan dinding ---- */}
      {interior || potongDepan ? (
        <group>
          {/* cangkang berongga: lantai, dinding samping/belakang, dinding
              depan bersegmen dengan lubang pintu beneran */}
          <B s={[W, 0.06, dalam]} p={[0, lantaiY - 0.03, 0]} color="#b08954" ink={false} />
          <B s={[1.15, 0.025, 1.5]} p={[bayX(pintuBay), lantaiY + 0.012, 0.05]} color="#a84a3a" ink={false} />
          {[-1, 1].map((s) => (
            <B key={s} s={[0.12, tinggiDinding, dalam]} p={[s * (W / 2 - 0.06), lantaiY + tinggiDinding / 2, 0]} color={dinding} />
          ))}
          <B s={[W, tinggiDinding, 0.12]} p={[0, lantaiY + tinggiDinding / 2, -(dalam / 2 - 0.06)]} color="#f2e4c8" />
          {!potongDepan ? (
            <group>
              {/* segmen kiri/kanan lubang pintu + ambang atas */}
              {(() => {
                const hx = bayX(pintuBay), hw = 0.36;
                const lw = (hx - hw) - (-W / 2), rw = (W / 2) - (hx + hw);
                return (
                  <group>
                    {lw > 0.02 ? <B s={[lw, tinggiDinding, 0.12]} p={[-W / 2 + lw / 2, lantaiY + tinggiDinding / 2, zDepan - 0.06]} color={dinding} /> : null}
                    {rw > 0.02 ? <B s={[rw, tinggiDinding, 0.12]} p={[W / 2 - rw / 2, lantaiY + tinggiDinding / 2, zDepan - 0.06]} color={dinding} /> : null}
                    <B s={[hw * 2, tinggiDinding - pintuTinggi, 0.12]}
                      p={[hx, lantaiY + pintuTinggi + (tinggiDinding - pintuTinggi) / 2, zDepan - 0.06]} color={dinding} />
                  </group>
                );
              })()}
            </group>
          ) : null}
          {/* ---- isi ruangan: tempat tidur, meja+kursi, rak, lampu ---- */}
          <group position={[-W / 2 + 0.62, lantaiY, -0.28]}>
            <B s={[1.05, 0.16, 1.55]} p={[0, 0.14, 0]} color={kayuGelap} />
            <B s={[0.98, 0.13, 1.46]} p={[0, 0.28, 0]} color="#f4ead2" />
            <B s={[0.98, 0.07, 0.95]} p={[0, 0.33, 0.24]} color="#4a7a8a" />
            <B s={[0.55, 0.11, 0.34]} p={[0, 0.38, -0.52]} color="#ffffff" />
            <B s={[1.05, 0.55, 0.08]} p={[0, 0.34, -0.78]} color={kayuGelap} />
          </group>
          <group position={[W / 2 - 0.58, lantaiY, -0.05]}>
            <B s={[0.95, 0.06, 0.68]} p={[0, 0.52, 0]} color={warnaKayu} />
            {[[-0.4, -0.27], [0.4, -0.27], [-0.4, 0.27], [0.4, 0.27]].map(([dx, dz], i) => (
              <B key={i} s={[0.07, 0.52, 0.07]} p={[dx, 0.26, dz]} color={kayuGelap} />
            ))}
            <C p={[-0.22, 0.62, 0.05]} rt={0.07} rb={0.09} h={0.14} color="#c96a3a" />
            <B s={[0.3, 0.05, 0.22]} p={[0.2, 0.58, -0.08]} color="#5d7a52" />
            {[[-0.62, 0], [0.62, 0]].map(([dx], i) => (
              <group key={i} position={[dx, 0, 0]}>
                <B s={[0.34, 0.05, 0.34]} p={[0, 0.3, 0]} color={warnaKayu} />
                {[[-0.13, -0.13], [0.13, -0.13], [-0.13, 0.13], [0.13, 0.13]].map(([lx, lz], j) => (
                  <B key={j} s={[0.05, 0.3, 0.05]} p={[lx, 0.15, lz]} color={kayuGelap} />
                ))}
              </group>
            ))}
          </group>
          <group position={[W / 2 - 0.75, lantaiY + 0.95, -(dalam / 2 - 0.16)]}>
            <B s={[1.05, 0.05, 0.2]} p={[0, 0, 0]} color={warnaKayu} />
            {[[-0.36, '#c96a3a'], [-0.14, '#4a7a8a'], [0.1, '#e8c832'], [0.34, '#a84a3a']].map(([dx, c], i) => (
              <C key={i} p={[dx as number, 0.11, 0]} rt={0.055} rb={0.065} h={0.17} color={c as string} />
            ))}
          </group>
          <group position={[-W / 2 + 0.75, lantaiY + 1.08, -(dalam / 2 - 0.13)]}>
            <B s={[0.52, 0.4, 0.04]} p={[0, 0, 0]} color={kayuGelap} />
            <B s={[0.44, 0.32, 0.045]} p={[0, 0, 0.005]} color="#bcd8e8" ink={false} />
            <Blob p={[-0.1, -0.05, 0.03]} r={0.11} color="#5da34c" />
            <Blob p={[0.13, 0.08, 0.03]} r={0.07} color="#f2c94c" />
          </group>
          <group position={[bayX(pintuBay) + 0.55, 0, -0.15]}>
            <C p={[0, eaveY - 0.16, 0]} rt={0.015} rb={0.015} h={0.32} color="#3a2c1c" />
            <C p={[0, eaveY - 0.38, 0]} rt={0.06} rb={0.13} h={0.14} color="#e8a83a" />
          </group>
          {/* ---- sisi dalam buat kamera DI DALAM ruangan: plafon + balok,
               jendela berkusen di muka dalam dinding depan/samping,
               balok atas dinding depan. Tanpa ini interior kelihatan
               cangkang kosong / langit bocor di sambungan atap. ---- */}
          {!potongDepan ? (
            <group>
              <B s={[W, 0.06, dalam]} p={[0, eaveY + 0.03, 0]} color="#f6ecd8" ink={false} />
              {[-0.7, 0, 0.7].map((z) => (
                <B key={z} s={[W, 0.09, 0.09]} p={[0, eaveY - 0.045, z]} color={kayuGelap} ink={false} />
              ))}
              <B s={[W, 0.1, 0.06]} p={[0, eaveY - 0.14, zDepan - 0.15]} color={warnaKayu} ink={false} />
              {Array.from({length: ruang}, (_, i) => i).filter((i) => i !== pintuBay).map((i) => (
                <group key={'winIn' + i} position={[bayX(i), lantaiY + 0.92, zDepan - 0.15]}>
                  <B s={[0.66, 0.84, 0.05]} p={[0, 0, 0]} color={warnaKayu} />
                  <B s={[0.54, 0.72, 0.055]} p={[0, 0, -0.005]} color="#ffe9a8" ink={false} />
                  <B s={[0.05, 0.72, 0.06]} p={[0, 0, -0.01]} color={warnaKayu} ink={false} />
                  <B s={[0.54, 0.05, 0.06]} p={[0, 0, -0.01]} color={warnaKayu} ink={false} />
                  <B s={[0.78, 0.07, 0.1]} p={[0, -0.46, -0.02]} color={kayuGelap} />
                </group>
              ))}
              {jendelaSamping ? [-1, 1].map((s) => (
                <group key={'sideIn' + s} position={[s * (W / 2 - 0.15), lantaiY + 0.92, -0.25]}>
                  <B s={[0.05, 0.84, 0.66]} p={[0, 0, 0]} color={warnaKayu} />
                  <B s={[0.055, 0.72, 0.54]} p={[-s * 0.005, 0, 0]} color="#ffe9a8" ink={false} />
                  <B s={[0.06, 0.72, 0.05]} p={[-s * 0.01, 0, 0]} color={warnaKayu} ink={false} />
                  <B s={[0.06, 0.05, 0.54]} p={[-s * 0.01, 0, 0]} color={warnaKayu} ink={false} />
                </group>
              )) : null}
            </group>
          ) : null}
        </group>
      ) : (
        <B s={[W, tinggiDinding, dalam]} p={[0, lantaiY + tinggiDinding / 2, 0]} color={dinding} />
      )}
      {/* balok dinding depan: bawah, tengah, atas (peran per sisi ala bay) */}
      {!potongDepan ? [0.1, tinggiDinding * 0.52, tinggiDinding - 0.07].map((dy, i) => {
        // balok bawah/tengah dipotong di lubang pintu (jangan melintang
        // di ambang — orang lewat harus bersih); balok atas utuh
        if (dy > pintuTinggi) {
          return <B key={i} s={[W + 0.06, 0.11, 0.07]} p={[0, lantaiY + dy, zDepan + 0.02]} color={warnaKayu} />;
        }
        const hx = bayX(pintuBay), hw = 0.47;
        const lw = (hx - hw) - (-W / 2 - 0.03), rw = (W / 2 + 0.03) - (hx + hw);
        return (
          <group key={i}>
            {lw > 0.02 ? <B s={[lw, 0.11, 0.07]} p={[-W / 2 - 0.03 + lw / 2, lantaiY + dy, zDepan + 0.02]} color={warnaKayu} /> : null}
            {rw > 0.02 ? <B s={[rw, 0.11, 0.07]} p={[W / 2 + 0.03 - rw / 2, lantaiY + dy, zDepan + 0.02]} color={warnaKayu} /> : null}
          </group>
        );
      }) : null}
      {/* tiang sudut + tiang pembagi ruang di muka depan */}
      {!potongDepan ? Array.from({length: ruang + 1}, (_, i) => -W / 2 + i * lebarRuang).map((x, i) => (
        <B key={i} s={[0.13, tinggiDinding, 0.13]} p={[x, lantaiY + tinggiDinding / 2, zDepan + 0.02]} color={kayuGelap} />
      )) : null}
      {/* balok + tiang sudut sisi samping */}
      {[-1, 1].map((s) => (
        <group key={s}>
          <B s={[0.07, 0.11, dalam + 0.06]} p={[s * (W / 2 + 0.02), lantaiY + tinggiDinding - 0.07, 0]} color={warnaKayu} />
          <B s={[0.13, tinggiDinding, 0.13]} p={[s * (W / 2 + 0.01), lantaiY + tinggiDinding / 2, -dalam / 2 + 0.02]} color={kayuGelap} />
          {jendelaSamping ? jendela(s * (W / 2 + 0.03), -0.25, s * Math.PI / 2, `side${s}`) : null}
        </group>
      ))}

      {/* ---- pintu berdaun (berengsel, ayun ke dalam) + jendela depan ---- */}
      {Array.from({length: ruang}, (_, i) => i).map((i) =>
        i === pintuBay ? (
          <group key={i} position={[bayX(i), lantaiY, zDepan + 0.03]}>
            {/* kusen: dua tiang samping + ambang atas (lubang di tengah) */}
            <B s={[0.09, pintuTinggi + 0.1, 0.1]} p={[-0.405, (pintuTinggi + 0.1) / 2, 0]} color={warnaKayu} />
            <B s={[0.09, pintuTinggi + 0.1, 0.1]} p={[0.405, (pintuTinggi + 0.1) / 2, 0]} color={warnaKayu} />
            <B s={[0.9, 0.1, 0.1]} p={[0, pintuTinggi + 0.05, 0]} color={warnaKayu} />
            {/* daun kiri: engsel di x=-0.36, ayun ke luar (+z, ke teras) */}
            <group position={[-0.36, 0, 0]} rotation={[0, -Math.min(1, Math.max(0, pintuBuka)) * 1.75, 0]}>
              <B s={[0.34, pintuTinggi, 0.07]} p={[0.17, pintuTinggi / 2, 0]} color={pintuCol} />
              <B s={[0.34, 0.08, 0.085]} p={[0.17, pintuTinggi * 0.62, 0]} color={kayuGelap} ink={false} />
              <B s={[0.34, 0.08, 0.085]} p={[0.17, pintuTinggi * 0.2, 0]} color={kayuGelap} ink={false} />
              <C p={[0.3, pintuTinggi * 0.5, 0.06]} rt={0.035} rb={0.035} h={0.05} color="#3a2c1c" r={[Math.PI / 2, 0, 0]} />
              <C p={[0.3, pintuTinggi * 0.5, -0.06]} rt={0.035} rb={0.035} h={0.05} color="#3a2c1c" r={[Math.PI / 2, 0, 0]} />
            </group>
            {/* daun kanan: engsel di x=+0.36 */}
            <group position={[0.36, 0, 0]} rotation={[0, Math.min(1, Math.max(0, pintuBuka)) * 1.75, 0]}>
              <B s={[0.34, pintuTinggi, 0.07]} p={[-0.17, pintuTinggi / 2, 0]} color={pintuCol} />
              <B s={[0.34, 0.08, 0.085]} p={[-0.17, pintuTinggi * 0.62, 0]} color={kayuGelap} ink={false} />
              <B s={[0.34, 0.08, 0.085]} p={[-0.17, pintuTinggi * 0.2, 0]} color={kayuGelap} ink={false} />
              <C p={[-0.3, pintuTinggi * 0.5, 0.06]} rt={0.035} rb={0.035} h={0.05} color="#3a2c1c" r={[Math.PI / 2, 0, 0]} />
              <C p={[-0.3, pintuTinggi * 0.5, -0.06]} rt={0.035} rb={0.035} h={0.05} color="#3a2c1c" r={[Math.PI / 2, 0, 0]} />
            </group>
          </group>
        ) : potongDepan ? null : (
          jendela(bayX(i), zDepan + 0.03, 0, `win${i}`)
        ))}

      {/* ---- teras: tiang + pagar rendah samping ---- */}
      {teras > 0 && !potongDepan ? (
        <group>
          {[-W / 2 + 0.16, W / 2 - 0.16].map((x) => (
            <group key={x}>
              <C p={[x, lantaiY + 0.07, zTeras - 0.14]} rt={0.11} rb={0.14} h={0.14} color="#9a958c" />
              <C p={[x, (lantaiY + eaveY) / 2 + 0.05, zTeras - 0.14]} rt={0.065} rb={0.08}
                h={tinggiDinding - 0.02} color={kayuGelap} />
            </group>
          ))}
          <B s={[W - 0.1, 0.12, 0.1]} p={[0, eaveY - 0.1, zTeras - 0.14]} color={warnaKayu} />
        </group>
      ) : null}

      {/* ---- tangga masuk di depan pintu ---- */}
      {[0, 1, 2].map((i) => {
        const top = lantaiY - i * (lantaiY / 3);
        if (top <= 0.04) return null;
        return (
          <B key={i} s={[0.95 - i * 0.06, 0.09, 0.3]}
            p={[bayX(pintuBay), top - 0.045, zTeras + 0.16 + i * 0.26]} color={i === 0 ? warnaKayu : '#a39a8c'} />
        );
      })}

      {/* ---- atap (disembunyikan di shot dollhouse) ---- */}
      {potongDepan ? null : atap === 'limasan' ? (
        <group position={[0, 0, teras / 2]}>
          <Limasan w={W + julur * 2} d={dalam + teras + julur * 1.6} y0={eaveY}
            h={tinggiAtap} color={atapCol} gelap={atapGelap} />
        </group>
      ) : atap === 'joglo' ? (
        <group>
          {/* joglo: atap bawah lebar landai + band + atap atas curam */}
          <group position={[0, 0, teras / 2]}>
            <Limasan w={W + julur * 2.2} d={dalam + teras + julur * 1.8} y0={eaveY}
              h={tinggiAtap * 0.42} color={atapCol} gelap={atapGelap} />
          </group>
          <B s={[W * 0.52, 0.34, dalam * 0.55]} p={[0, eaveY + tinggiAtap * 0.42 + 0.14, -teras * 0.18]} color={dinding} />
          <group position={[0, 0, -teras * 0.18]}>
            <Limasan w={W * 0.62} d={dalam * 0.66} y0={eaveY + tinggiAtap * 0.42 + 0.3}
              h={tinggiAtap * 0.72} color={atapCol} gelap={atapGelap} />
          </group>
        </group>
      ) : (
        <group>
          {/* pelana: dua lereng + segitiga dinding ujung */}
          {[-1, 1].map((s) => {
            const hd = (dalam + teras) / 2 + julur * 0.8;
            const slope = Math.atan2(tinggiAtap, hd);
            const len = Math.hypot(hd, tinggiAtap) + 0.08;
            return (
              <group key={s}>
                <B s={[W + julur * 1.6, 0.09, len]}
                  p={[0, eaveY + tinggiAtap / 2, teras / 2 + s * hd / 2]}
                  r={[s * slope, 0, 0]} color={atapCol} />
                {[0.3, 0.55, 0.8].map((t, i) => (
                  <B key={i} s={[W + julur * 1.6, 0.03, 0.06]}
                    p={[0, eaveY + tinggiAtap * t + 0.05, teras / 2 + s * hd * (1 - t)]}
                    r={[s * slope, 0, 0]} color={atapGelap} ink={false} />
                ))}
              </group>
            );
          })}
          {[-1, 1].map((s) => (
            <Geo key={s} color={dinding} pts={tri(
              [s * W / 2, eaveY, -dalam / 2], [s * W / 2, eaveY, zTeras], [s * W / 2, eaveY + tinggiAtap, teras / 2])} />
          ))}
          <C p={[0, eaveY + tinggiAtap + 0.04, teras / 2]} rt={0.07} rb={0.07}
            h={W + julur * 1.7} color={atapGelap} r={[0, 0, Math.PI / 2]} />
        </group>
      )}
    </group>
  );
};
