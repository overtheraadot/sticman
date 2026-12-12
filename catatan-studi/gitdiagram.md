# GitDiagram (ahmedkhaleel2004) — studi dalam 2026-12-12

Sumber: https://github.com/ahmedkhaleel2004/gitdiagram · situs https://gitdiagram.com
Lisensi: MIT, © 2024 Ahmed Khaleel. Alat mengubah repo GitHub (publik/privat) jadi diagram arsitektur interaktif + penjelasan, atau video narasi ±1 menit. Trik URL: ganti `hub` jadi `diagram` di URL repo.

## Cara kerja dalamnya
- Stack: TypeScript, Next.js-style `src/` (features/, server/, lib/, hooks/), worker Cloudflare terpisah di `workers/` (state, render, presence, errors, admin), wrangler config, vitest. 32 MB repo, banyak test.
- `src/server/generate/`: inti pembuatan diagram — prompt ke model AI (OpenAI, keluarga model default tercatat di model-config; output terstruktur zod), lalu `mermaid.ts` + `mermaid-validator.ts` mengubah keluaran model jadi diagram Mermaid yang valid, ada cost-estimate + generation-policy + cancellation. Jadi diagram digambar AI dari pohon file + README + file sumber, BUKAN analisis statis murni — bisa meleset, halaman ricks-clip sendiri menulis catatan akurasi (bagian yang tidak terlihat dihilangkan, bukan dikarang).
- `src/server/diagram-layout/`: tata letak diagram dihitung (compute.ts) + disimpan (store.ts).
- `src/server/explainer/`: video penjelasan narasi dari repo (fitur baru, pembuatan video early access; nonton yang sudah ada bisa, unduh MP4 landscape/vertikal dengan caption).
- `src/server/mcp/`: server MCP jarak jauh di https://gitdiagram.com/mcp tanpa kunci — agen AI bisa membaca penjelasan arsitektur, komponen, koneksi, sumber Mermaid repo publik, mencari diagram tersimpan, mengambil video penjelasan. Ada juga versi Markdown tiap diagram: `gitdiagram.com/owner/repo.md`.
- Ekspor PNG / salin sumber Mermaid; repo privat pakai token GitHub.

## Gunanya buat kita
1. **Peta awal sebelum bedah repo kiriman user**: buka gitdiagram.com/owner/repo → komponen + koneksi + file kunci dalam semenit, baru baca kode dalamnya sendiri. Diagramnya peta, bukan pengganti membaca kode (aturan user tetap: pelajari dalamnya, catat).
2. **Versi .md / MCP** bisa dibaca agen langsung tanpa browser — cocok buat studi repo berikutnya.
3. Video penjelasan repo ±1 menit bisa jadi contoh format tutorial: apa gunanya → bagian-bagiannya nyambung bagaimana → satu keputusan di dalamnya.

## Batasan / jujur
- Diagram hasil AI: hubungan bisa hilang/meleset (terbukti di halaman ricks-clip: skill + script tidak diekspos, hubungannya dihilangkan). Verifikasi selalu ke kode asli.
- Belum kita jalankan sendiri (tidak clone-jalankan situsnya, tidak pakai MCP-nya) — ini dari membaca repo + membuka satu halaman diagram.
- Fitur video pembuatan masih early access; jangan janjikan ke user bisa bikin video repo sekarang.
