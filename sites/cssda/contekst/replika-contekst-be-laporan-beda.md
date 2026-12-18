# Laporan Beda — Sora Takahashi (gabungan No. 1168)

Perbandingan antara situs asli (laporan inspeksi batch 194) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Jam Antwerp (§8A r1) | "ANTWERP 08:51" berubah menjadi "ANTWERP 08:52" dalam satu load | Dibangun: jam live, tick 1 detik, zona CET, format HH:MM + §11 | Tidak — §8A r1 Terverifikasi |
| 2 | Homepage | Foto tengah ganti saat scroll (§8A r2) | One interior photograph replaced another; pertama stone-walled room with a white chair, lalu pale wood and concrete ceiling corner | Dibangun: dua panel hitam berurutan, masing-masing satu foto persegi kecil di tengah sesuai urutan (placeholder [GAMBAR]) + §11 | Tidak — §8A r2 BELUM; pergantian dibangun instan saat scroll (toggle tampil, terminal-only) |
| 3 | Homepage | Label "CLICK TO BROWSE" (§8A r3) | Small pointer label seen near the pointer in different positions | Dibangun: label + dot mengikuti pointer, follow 500 ms; label fade 0,3 detik, delay 0,1 detik + §11 | Tidak — §8A r3 Terverifikasi (UPGRADE dari BELUM observasi; terminal membuktikan follow 500 ms + fade label) |
| 4 | Homepage | Hover nav (§8A r4) | No colour, underline or panel change was caught mid-transition in the screenshots | Dibangun tanpa efek hover pada nav + §11 | Tidak — §8A r4 BELUM; terminal: hover nav = opacity instan (durasi 0) |
| 5 | Homepage | Wordmark + nav + jam | "Sora Takahashi" (wordmark raksasa), "PROJECTS, OBJECTS, ABOUT, CONTACT", "ANTWERP 08:51" | Dibangun verbatim + §11 | Tidak |
| 6 | Homepage | Featured projects | "FEATURED PROJECTS", "[ ] SCHELDE", "[ ] WE BARGE", "[ ] ART HOME", "[ ] HOTEL PILAR", "[ ] BENOIT" | Dibangun verbatim + §11 | Tidak |
| 7 | Homepage | Pernyataan + ©2022 | "WE ARE Sora Takahashi. INTERIOR ARCHITECTS WITH AN EVER-CURIOUS MIND. WE DESIGN SPACES THAT LOOK EFFORTLESS, RELATE TO PEOPLE AND FLIRT WITH THE PAST.", "©2022" | Dibangun verbatim + §11 | Tidak |
| 8 | Homepage | Layar hitam | Halaman menjadi hitam dengan satu foto persegi kecil di tengah; tidak ada teks heading yang terbaca dalam kondisi hitam | Dibangun: panel hitam tanpa heading, hanya foto persegi kecil di tengah + §11 | Tidak |
| 9 | Homepage | Strip cookie | "× WE USE COOKIES TO ENSURE THE BEST WEB-EXPERIENCE." — strip kecil non-covering di paling atas | TIDAK dibangun; teks hanya di §12 spesifikasi + §11 | Tidak — strip cookie tidak dibangun |
| 10 | /projects | Daftar proyek | Daftar sangat pucat di latar pucat, persegi panjang abu gelap di kiri; terpotong di "STUDIO CLUSTER" | TIDAK dibangun; daftar lengkap yang teramati dikutip di §7.5 spesifikasi + §11 | Tidak — build hanya homepage (index.html); nav dibangun data-dead |

## Yang tidak bisa direplika (dan kenapa)

- Jam Antwerp (r1, Terverifikasi): tick 1 detik (setInterval 1000 ms), zona CET, format HH:MM — dibangun sebagai jam live + §11.
- Foto ganti saat scroll (r2, BELUM): dibangun dua panel hitam berurutan dengan foto sesuai urutan (foto 1 stone-walled room with a white chair; foto 2 pale wood and concrete ceiling corner) sebagai placeholder [GAMBAR] karena foto asli tidak tersedia + §11; durasi "tidak tercatat" di §8A; pergantian instan (toggle tampil, terminal-only).
- Label "CLICK TO BROWSE" (r3, Terverifikasi — UPGRADE): follow 500 ms; label fade 0,3 detik, delay 0,1 detik — dibangun + §11. Dot + label dibangun dengan mix-blend-mode difference agar terbaca di bagian putih maupun hitam; mekanisme pewarnaan asli di luar dot tidak tercatat rinci di observasi.
- Hover nav (r4, BELUM): tidak ada perubahan yang tertangkap — dibangun tanpa efek hover + §11; terminal: opacity instan (durasi 0).
- Strip cookie "× WE USE COOKIES TO ENSURE THE BEST WEB-EXPERIENCE." — TIDAK dibangun; teks hanya di §12 spesifikasi + §11.
- Halaman kedua /projects — daftar pucat terpotong di "STUDIO CLUSTER" — TIDAK dibangun; dikutip lengkap yang teramati di §7.5 spesifikasi + §11. Isi OBJECTS, ABOUT, CONTACT tidak dibuka dan tidak teramati.
- Foto-foto lain (delapan foto di terminal): hanya 2 foto yang teramati di screenshot; urutan foto lainnya tidak tercatat + §11.
