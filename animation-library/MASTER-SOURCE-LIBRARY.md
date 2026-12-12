MASTER SOURCE LIBRARY — 3D ANIMATION & REMOTION

TUJUAN

Kumpulkan sumber kode, dokumentasi, contoh implementasi, dan repositori animasi untuk membangun video 2D/3D menggunakan Remotion, React, TypeScript, Three.js, dan React Three Fiber.

Semua sumber harus digunakan sebagai referensi teknis untuk mengembangkan Animation Code Library yang dapat digunakan ulang.

1. REMOTION — CORE VIDEO ENGINE

Dokumentasi:
https://www.remotion.dev/docs

API Reference:
https://www.remotion.dev/docs/api

Animation:
https://www.remotion.dev/docs/animating-properties

Spring Animation:
https://www.remotion.dev/docs/spring

Interpolation:
https://www.remotion.dev/docs/interpolate

Transitions:
https://www.remotion.dev/docs/transitions

Three.js Integration:
https://www.remotion.dev/docs/three

ThreeCanvas:
https://www.remotion.dev/docs/three-canvas

GitHub:
https://github.com/remotion-dev/remotion

2. THREE.JS — 3D ANIMATION ENGINE

Documentation:
https://threejs.org/docs/

Animation System:
https://threejs.org/manual/en/animation-system.html

Examples:
https://threejs.org/examples/

GitHub:
https://github.com/mrdoob/three.js

Pelajari:

- Object movement
- Object rotation
- Vehicle animation
- Wheel rotation
- Character animation
- Skeletal animation
- Camera movement
- Lighting
- Materials
- Particle effects
- 3D environment

3. REACT THREE FIBER

Documentation:
https://r3f.docs.pmnd.rs/

GitHub:
https://github.com/pmndrs/react-three-fiber

Examples:
https://github.com/pmndrs/react-three-fiber/tree/master/example

Pelajari:

- 3D scene construction
- Model positioning
- Character movement
- Object transformations
- Camera controls
- Animation integration

4. DREI — 3D HELPER LIBRARY

Documentation:
https://drei.docs.pmnd.rs/

GitHub:
https://github.com/pmndrs/drei

Pelajari:

- GLTF model loading
- Camera helpers
- Environment
- Shadows
- 3D text
- Model utilities
- Lighting helpers

5. GSAP — ADVANCED ANIMATION

Documentation:
https://gsap.com/docs/v3/

GitHub:
https://github.com/greensock/GSAP

Remotion Integration:
https://www.remotion.dev/docs/gsap

Pelajari:

- Timeline animation
- Camera movement
- Object movement
- Motion sequencing
- Easing
- Complex transitions

Pastikan integrasi GSAP mengikuti waktu frame Remotion agar hasil render deterministik.

6. ANIMATION LIBRARIES

Motion:
https://motion.dev/

GitHub:
https://github.com/motiondivision/motion

Anime.js:
https://animejs.com/documentation/

GitHub:
https://github.com/juliangarnier/anime

Lottie:
https://airbnb.io/lottie/

GitHub:
https://github.com/airbnb/lottie-web

Gunakan hanya jika kompatibel dengan sistem render Remotion.

7. CHARACTER ANIMATION & 3D MODELS

Mixamo:
https://www.mixamo.com/

Three.js GLTFLoader:
https://threejs.org/docs/#examples/en/loaders/GLTFLoader

Khronos glTF:
https://github.com/KhronosGroup/glTF

Pelajari dan kumpulkan referensi:

- Walking
- Running
- Jumping
- Idle
- Punching
- Kicking
- Falling
- Fighting
- Sitting
- Standing
- Character rigging
- Skeletal animation

Perhatikan lisensi aset dan animasi sebelum digunakan.

8. PARTICLE & VISUAL EFFECTS

Three.js Examples:
https://threejs.org/examples/

Pelajari:

- Smoke
- Fire
- Explosion
- Dust
- Rain
- Snow
- Sparks
- Water
- Wind
- Debris
- Collision effects

9. CAMERA & CINEMATOGRAPHY

Remotion:
https://www.remotion.dev/docs/

Three.js Camera:
https://threejs.org/docs/#api/en/cameras/Camera

GSAP:
https://gsap.com/docs/v3/

Pelajari:

- Camera tracking
- Follow camera
- Dolly movement
- Zoom in
- Zoom out
- Pan
- Tilt
- Orbit
- Close-up
- Wide shot
- Camera shake
- Scene transitions

10. KETENTUAN PENGEMBANGAN

Jangan hanya mengumpulkan tautan atau menyalin dokumentasi.

Pelajari sumbernya dan buat implementasi kode yang benar-benar bisa digunakan.

Buat struktur:

animation-library/
vehicles/
motorcycles/
characters/
character-actions/
camera/
environment/
particles/
visual-effects/
objects/
cinematography/
transitions/
utilities/
examples/
tests/

Setiap modul wajib mempunyai:

1. Nama animasi.
2. File kode TypeScript/TSX.
3. Deskripsi fungsi.
4. Parameter yang dapat diubah.
5. Contoh pemakaian.
6. Dokumentasi.
7. Pengujian render.
8. Informasi dependensi.
9. Lisensi sumber jika mengambil atau mengadaptasi kode pihak ketiga.

11. KOMPATIBILITAS REMOTION

WAJIB memperhatikan:

- Semua gerakan harus sinkron dengan useCurrentFrame().
- Gunakan interpolate() untuk perubahan nilai berdasarkan frame.
- Gunakan spring() untuk gerakan fisik.
- Untuk ThreeCanvas, animasi harus mengikuti sistem frame Remotion.
- Jangan menggunakan setTimeout() atau CSS animation sebagai penggerak animasi.
- Jangan menggunakan useFrame() untuk animasi frame-based biasa di dalam ThreeCanvas.
- Pastikan hasil render dapat diulang pada frame yang sama.
- Periksa versi dependensi sebelum mengintegrasikan kode.

12. HASIL AKHIR

Bangun sebuah Animation Code Library yang dapat dipanggil AI berdasarkan kebutuhan cerita.

Contoh kemampuan:

car.drive()
car.brake()
car.turn()
motorcycle.drive()
character.walk()
character.run()
character.jump()
character.punch()
camera.follow()
camera.zoom()
effects.smoke()
effects.explosion()
environment.rain()

Nama di atas merupakan target API yang harus diimplementasikan, bukan fungsi bawaan library.

AI harus mampu:

- Memilih modul yang sesuai dengan adegan.
- Menggabungkan beberapa modul.
- Mengatur durasi dan kecepatan.
- Mengubah arah gerakan.
- Mengatur posisi objek.
- Membuat gerakan baru berdasarkan referensi.
- Menguji hasil render.
- Memperbaiki kesalahan kode.

PRIORITAS UTAMA:
Hasilkan kode animasi yang berfungsi, bukan sekadar dokumentasi, daftar nama fungsi, atau contoh pseudocode.
