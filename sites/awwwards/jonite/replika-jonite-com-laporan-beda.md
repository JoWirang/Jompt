# Laporan Beda — Velora Two (gabungan No. 1006)

Perbandingan antara situs asli (laporan inspeksi batch 162) dan build replika di `index.html`. Situs PARTIAL (grup cookie #40 — header + hero tertangkap lewat overlay redup, scroll tidak bergerak, tanpa hover/halaman kedua). §8A 1/3.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Bar pengumuman award | "Lattice Breeze Blocks wins the Form Design Award 2026 and Vermilion Dot Award 2026", "EXPLORE LATTICE" | Dibangun apa adanya, bar hitam di atas | Tidak |
| 2 | Homepage | Header / navigasi | "Velora Two", "PRODUCTS", "SPECS", "CASE STUDIES", "ABOUT", "CONTACT", "SHOP" | Dibangun apa adanya; tautan tanpa aksi (data-dead) | Tidak — tujuan tautan BELUM TERAMATI |
| 3 | Homepage | Hero tagline | "Decorative stone grating for modern urban living." | Dibangun apa adanya | Tidak |
| 4 | Homepage | Jam United States | "UNITED STATES", "10 : 19 : 09", "+1 000 000 0000" | Dibangun hidup: tick tiap 1 detik, zona America/New_York | Tidak — §8A r1 Terverifikasi, durasi 1 detik (fill terminal) |
| 5 | Homepage | Jam Singapore | "PORT SELAT", "23 : 19 : 09", "+65 0000 0000" | Dibangun hidup: tick tiap 1 detik, zona UTC+8 | Tidak — §8A r1 Terverifikasi, durasi 1 detik (fill terminal) |
| 6 | Homepage | "EST. 1994" | "EST. 1994" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Tombol hero | "Our projects", "Shop", "Explore products" | Dibangun apa adanya, tanpa aksi | Tidak — tujuan BELUM TERAMATI |
| 8 | Homepage | Foto produk hero | Foto berwarna batu dan krem, terlihat redup di balik overlay | Placeholder berlabel, bukan gambar karangan | Tidak — foto asli tidak tertangkap bersih |
| 9 | Homepage | Hero reveal (§8A r2) | Area hero awalnya abu datar, lalu foto + baris hero terlihat tapi masih redup | Tidak dibangun sebagai animasi | Tidak — §8A r2 BELUM, durasi "tidak tercatat" |
| 10 | Homepage | Scroll (§8A r3) | Halaman tidak bergerak, hero yang sama tetap terlihat | Halaman build hanya berisi konten tertangkap (satu layar hero) | Tidak — §8A r3 BELUM |
| 11 | — | Panel cookie | "We value your privacy", "We use cookies and other technologies to personalize your experience, perform marketing, and collect analytics. Learn more in our Cookie Policy", "Accept", "Reject", "Preferences" | TIDAK dibangun (teks §12 saja) | Tidak — aturan keras: banner cookie tidak pernah di build |
| 12 | — | Section di bawah hero | Tidak tertangkap (scroll tidak bergerak) | Tidak dibangun, tidak dikarang | Tidak |
| 13 | — | Halaman kedua | Tidak dibuka | Tidak dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Section di bawah hero (§11): scroll tidak bergerak karena panel cookie menutupi halaman — tidak dibangun, tidak dikarang.
- Foto produk hero: hanya terlihat redup di balik overlay — build memakai placeholder berlabel, bukan gambar karangan.
- Hero reveal (§8A baris 2, BELUM): loading/dimmed state, bukan slide/fade yang tertangkap — tidak dibangun sebagai animasi; terminal: tidak ada durasi reveal hero yang terikat ke elemen hero.
- Scroll (§8A baris 3, BELUM): halaman asli tidak bergerak — build hanya satu layar hero.
- Hover: tidak dilakukan saat observasi (situs di-skip) — tidak ada efek hover yang direplika.
- Halaman kedua: tidak dibuka — navigasi dibangun data-dead.
- Panel cookie: TIDAK dibangun sesuai aturan keras; teksnya hanya di §12.
- Tidak ada stand-in berdurasi di build; durasi §8A baris 2 dan 3 "tidak tercatat".
