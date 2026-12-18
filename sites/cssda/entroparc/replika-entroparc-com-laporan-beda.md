# Laporan Beda — Forma Lab Craft (gabungan No. 632)

Perbandingan antara situs asli (laporan inspeksi batch 87) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Rotasi kata H1 | Kata terakhir H1 berotasi "possibility." → "probability." → "reality." (kata keempat "existence." ada di daftar JS situs) | Rotasi JS nyata 4 kata ("possibility." / "probability." / "reality." / "existence."), siklus 8 detik/kata (tahan 5,2 detik + morph debu kapur 2,8 detik) | Tidak — §8A Terverifikasi, nilai terukur dari JS situs (bukan CSS), bukan perkiraan pengamatan |
| 2 | Homepage | Efek starburst/warp klik "Work" | Terowongan starburst berisi streak berwarna menutupi hero; settle ≈10 detik ke section karya; streak + disc pucat tetap membingkai tepi kiri/kanan | Klik "Work" memicu overlay starburst/warp ≈10 detik lalu menampilkan section karya dengan bingkai streak + disc pucat di tepi kiri/kanan; "Pause objects" terbaca | Tidak — §8A Terverifikasi; "≈10 detik" adalah stand-in perkiraan pengamatan (§11) |
| 3 | Homepage | Hover "Work" | Tanpa perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 4 | Homepage | Hover "Race" | Kursor pointer, tanpa perubahan warna/bentuk | Tanpa perubahan saat hover; tombol tanpa aksi | Tidak — §8A BELUM |
| 5 | Homepage | Scroll reveal | Section tampil berurutan; fade tidak dideskripsikan | Section tampil berurutan saat scroll; tanpa fade | Tidak — §8A BELUM |
| 6 | Homepage | Header + kontrol kiri bawah | Tetap terlihat saat scroll (fixed) | Header dan kontrol kiri bawah fixed | Tidak — §8A BELUM |
| 7 | Homepage | Hero | "Where ideas collide into …" / "A small product studio by Meyr. Useful products, tools, and ideas made real." / "Explore the work" / "or" / "Race ↑"; bulan pucat, piramida dan jembatan bergaris pucat | Dibangun apa adanya; bulan + piramida/jembatan sebagai placeholder berlabel | Tidak — gambar asli tidak bisa dipakai |
| 8 | Homepage | Kontrol kiri bawah | "Dark" / "Colour on" / "Pause motion" | Dibangun apa adanya sebagai kontrol statis | Tidak — tidak diuji mengubah apa pun (§12) |
| 9 | Homepage | Section karya | "Ideas, given form." / "A few pieces, chosen with care." / LVL / Threom / "Work, in detail." | Dibangun apa adanya | Tidak |
| 10 | Homepage | Tentang + Notes + newsletter | "Forma Lab Craft is the name I make things under." / "I'm Meyr. …" / "Forma Lab Craft Notes" / "Notes by email" / "Enter your email" / "Subscribe" | Dibangun apa adanya; field email kosong, "Subscribe" tanpa aksi | Tidak — form tidak diisi (§12) |
| 11 | Homepage | Footer | Footer lengkap termasuk "hello@formalabcraft.example" / "CSS Design Awards · 2026" / "© 2026 Forma Lab Craft. All rights reserved." | Dibangun apa adanya; link footer data-dead | Tidak |
| 12 | Homepage | Logo | Logo kecil kiri atas di-flag unavailable (36 × 36 piksel), meskipun terlihat di screenshot | Placeholder berlabel | Tidak — gambar asli tidak bisa dipakai (§11) |

## Yang tidak bisa direplika (dan kenapa)

- Rotasi kata H1 (§8A baris 1, Terverifikasi): nilai TERUKUR dari JS situs (bukan CSS) — siklus 8 detik/kata (tahan 5,2 detik + morph debu kapur 2,8 detik; 5200 + 2800 = 8000 ms, dari chunk JS 6269d5a02f4a4825.js, diverifikasi parent) — dipakai langsung di build dengan JS nyata. Nilai terukur ini MENGGANTIKAN interval perkiraan yang disebut di laporan observasi. Kata keempat "existence." tidak tertangkap di screenshot, tetapi ada di daftar kata JS situs dan aria-label H1 — dibangun karena terukur dari kode situs.
- Efek starburst/warp (§8A baris 2, Terverifikasi): nilai "≈10 detik" untuk settle adalah STAND-IN — perkiraan dari pengamatan layar, bukan nilai CSS/JS situs — dinyatakan di §11 spec, prompt, dan laporan-beda ini; §8A baris 2 tetap "tidak tercatat". Setelah settle, frame streak + disc pucat di tepi kiri/kanan TETAP terlihat — dibangun apa adanya.
- Nilai terminal kandidat TIDAK dipakai di §8A: crossfade `.installation-sky-layer` `.75s` (bukan warp), transisi link/tombol `.15s`/`.16s`/`.3s`, `fade-in-up .5s`, race-wheel `55ms`/`.18s` — semuanya tidak dipetakan (lihat catatan pemetaan di section terminal prompt final).
- Hover "Work" dan "Race" (§8A baris 3–4, BELUM, "tidak tercatat"): tanpa perubahan terlihat — build tanpa perubahan hover.
- Scroll reveal (§8A baris 5, BELUM, "tidak tercatat"): fade tidak dideskripsikan — build tanpa fade.
- Header + kontrol fixed (§8A baris 6, BELUM, "tidak tercatat"): tanpa gerak yang dideskripsikan — build fixed tanpa animasi.
- "Race ↑" tidak diklik hasilnya — tombol tanpa aksi. Link "Explore the work", "Explore LVL ↗", "Explore Threom ↗", "Explore the portfolio →", "A little about me →", "Read the latest note →", dan link footer tidak diklik — navigasi data-dead.
- Email field + "Subscribe" tidak diisi — field kosong, tanpa aksi.
- Logo dan gambar footer asli tidak bisa dipakai — build memakai placeholder berlabel.
