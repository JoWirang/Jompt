# Laporan Beda — Studio Vesper Collective (gabungan No. 1166)

Perbandingan antara situs asli (laporan inspeksi batch 194) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Wipe intro (§8A r1) | Bright yellow bands cover the screen, then clear to reveal the dark page | Dibangun: 6 bands kuning masuk scaleY 0,4 detik, delay 0,15 detik, stagger 0,08 detik, lalu wipe revealer 0,9 detik expo.inOut + §11 | Tidak — §8A r1 Terverifikasi |
| 2 | Homepage | Lingkaran putih kursor (§8A r2) | White circle follows the pointer; label "Visit" over projects, "switch" at top right; posisi berbeda dalam satu load | Dibangun: lingkaran putih 12 rem mengikuti pointer (rAF lerp 0,01), opacity 0,2 detik, label "Visit" di atas proyek dan "switch" di kanan atas, hover proyek scale 1,5 (0,4 detik expo.out) + §11 | Tidak — §8A r2 Terverifikasi |
| 3 | Homepage | Switch kanan atas (§8A r3) | Circle grows larger, with a soft glow | Dibangun: lingkaran putih kanan atas; hover membesar dengan glow kuning; klik mengganti tema gelap/terang + §11 | Tidak — §8A r3 BELUM; mekanisme hover terkonfirmasi terminal (nilai lengkap di section INSPEKSI TERMINAL prompt final) |
| 4 | Homepage | Hover nama proyek/pemberi kerja (§8A r4) | No photograph or panel reveal was caught in the screenshots; only the pointer position changed | Dibangun tanpa reveal foto/panel; hover hanya mengubah label lingkaran kursor menjadi "Visit" + §11 | Tidak — §8A r4 BELUM; hover-reveal gambar terminal-only TIDAK dipakai di build |
| 5 | Homepage | Scroll (§8A r5) | Lists were present after scrolling; no fade or slide was caught mid-transition | Dibangun satu kolom panjang dengan scroll normal + §11 | Tidak — §8A r5 BELUM; terminal tidak menemukan ScrollTrigger / scroll listener untuk reveal konten |
| 6 | Homepage | Nama raksasa + intro | "Studio Vesper Collective" (huruf outline raksasa), "Front-end Developer", "Hi, I'm Studio Vesper Collective, a front-end developer from Utrecht, the Netherlands. I love creating accessible, high-performing websites that spark joy for me and my clients. I have been in the industry for over a decade.", "Front-end Developer", "Based in Utrecht", "GitHub", "Contact? hello@studiovespercollective.example" | Dibangun verbatim + §11 | Tidak |
| 7 | Homepage | FREELANCE PROJECTS | 6 proyek: "Studio Vesper Collective ○ 2022", "Kaart 1672 ○ 2022", "Slangen + Koenis ○ 2021", "Witfilm ○ 2020", "Examenklas van 2020 ○ 2020", "Ik zie wat jij niet ziet ○ 2019" + detail masing-masing | Dibangun verbatim + §11; "Studio Vesper Collective" menaut ke https://studiovespercollective.example (teramati membuka tab baru), proyek lain data-dead | Tidak |
| 8 | Homepage | EMPLOYED | "Defigners ○ 2023 - now", "Zendesk ○ 2021 - 2023" + detail masing-masing | Dibangun verbatim + §11 | Tidak |
| 9 | Homepage | Fragmen terpotong | "groundbreaking features at Zendesk." — terlihat terpotong di tepi atas dalam satu tampilan scroll | Dibangun sebagai baris di bawah entri Zendesk + §11 | Tidak — penempatan pastinya tidak tercatat di laporan; dicatat di §12 spesifikasi |
| 10 | Homepage | RECOGNITION | "Awwwards ○ SOTD 3x", "FWA ○ FWA 1x", "CSSDA ○ WOTD 1x" | Dibangun verbatim + §11 | Tidak |
| 11 | Homepage | Footer | "Copyright © 2025 - Made with ♥ by Studio Vesper Collective", "© 2025 studiovespercollective.example" | Dibangun verbatim + §11 | Tidak |
| 12 | Homepage | Judul tab | "Welcome back." saat kembali ke tab, "See you soon." saat meninggalkan tab | TIDAK dibangun sebagai teks halaman + §11 | Tidak — judul TAB browser, bukan teks halaman |
| 13 | Halaman kedua | Studio Vesper Collective | Situs eksternal https://studiovespercollective.example ("Ontdek de beste documentaires en films", dst.; splash reload "Studio Vesper Collective" / "Documentaires voor fijnproevers") | TIDAK dibangun; teks didokumentasi di §7.6 spesifikasi + §11 | Tidak — situs eksternal, dokumentasi saja |

## Yang tidak bisa direplika (dan kenapa)

- Wipe intro (r1, Terverifikasi): bands kuning masuk scaleY 0,4 detik, delay 0,15 detik, power3.out, stagger 0,08 detik; wipe revealer 0,9 detik expo.inOut — dibangun + §11. Ini wipe intro, BUKAN loader.
- Lingkaran putih kursor (r2, Terverifikasi): follow rAF lerp 0,01; lingkaran 12 rem; opacity 0,2 detik; hover scale 1,5 (0,4 detik expo.out) — dibangun + §11.
- Switch membesar (r3, BELUM): hover membesar dengan glow — dibangun sebagai transisi hover terminal-only + §11; durasi "tidak tercatat" di §8A.
- Hover nama (r4, BELUM): tidak ada reveal foto/panel yang tertangkap — dibangun tanpa reveal + §11; hover-reveal gambar terminal-only tidak dipakai.
- Scroll (r5, BELUM): tanpa fade/slide yang tertangkap — halaman dibangun dengan scroll normal + §11.
- Judul tab "Welcome back." / "See you soon." — judul TAB browser, bukan teks halaman — TIDAK dibangun + §11.
- Halaman kedua Studio Vesper Collective — situs eksternal (studiovespercollective.example) — TIDAK dibangun; dokumentasi di §7.6 spesifikasi + §11. Tautan "Studio Vesper Collective" di daftar proyek menaut ke https://studiovespercollective.example sesuai observasi.
- Fragmen "groundbreaking features at Zendesk." — dibangun di bawah entri Zendesk; penempatan pastinya tidak tercatat (hanya terlihat terpotong di tepi atas saat scroll) + §11.
- Tidak ada foto yang terlihat di screenshot — halaman type-led; tidak ada foto yang dibangun + §11.
- Tujuan klik "GitHub" dan "Contact? hello@studiovespercollective.example": BELUM TERAMATI (tidak diklik) — dibangun data-dead / teks biasa + §11.
