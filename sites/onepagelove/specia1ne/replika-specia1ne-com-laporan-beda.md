# Laporan Beda — Nolan Reyes East (gabungan No. 523)

Perbandingan antara situs asli (laporan inspeksi batch 65) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Judul hero terpotong | "An independent digital practice shaping product thinking, visual direction and technical execution i[truncated]" (kata terakhir terlihat "i") | Dibangun persis sampai "technical execution i", tidak dilengkapi | Tidak |
| 2 | Homepage | Jam live "02:11 LVIV" | Jam live, waktunya berubah antar tampilan | Jam live nyata (JS, zona waktu Lviv) berdetak tiap detik; menampilkan waktu Lviv saat ini, bukan angka beku "02:11" | Tidak — jam asli memang jam live |
| 3 | Homepage | Hover tombol "MENU" | Tidak ada perubahan yang terlihat | Tombol tanpa efek hover | Tidak |
| 4 | Homepage | Hover baris work | Judul putih terang/tebal, chip putih "01" muncul, meta + deskripsi + panah "↗" muncul (Koval SEO, CryptOwl) | Hover state CSS: chip, meta, deskripsi, panah muncul saat hover; §8A baris 2 tetap BELUM TERAMATI | Tidak |
| 5 | Homepage | Scroll reveal | Judul work dan item practice kosong lalu muncul pada scroll/reload berikutnya | Judul dibangun dalam keadaan terlihat; reveal memakai fade stand-in 0.6s | Tidak — durasi asli "tidak tercatat"; nilai build adalah stand-in yang diungkap |
| 6 | Homepage | "ACTIVE 01 / 05" | Terlihat saat hover | Ditampilkan di hover baris Koval SEO | Tidak |
| 7 | Koval SEO | Halaman kedua (eksternal) | kovalseo.com — "AN SEO CHECK / THAT READS YOUR SITE AND / finds what needs attention.", "KOVAL SEO", "Check my site", "We only read what's public." | TIDAK dibangun (situs eksternal); baris "Koval SEO" tidak menavigasi ke mana pun | Tidak — halaman eksternal didokumentasikan saja |
| 8 | Koval SEO | Form "Check my site" | Kolom URL "https://" / "your-site.com", tombol "Check my site" | Tidak ada di build (§7/§12 saja) | Tidak — halaman eksternal + form tidak diisi |
| 9 | Semua | Kontradiksi judul work | Judul "tidak terlihat pada scroll pertama" vs "terlihat setelah scroll/reload" | Judul dibangun terlihat; kontradiksi dicatat di §11/§12 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Halaman kedua Koval SEO (kovalseo.com) adalah situs eksternal — didokumentasikan di §7, tidak dibangun.
- Durasi scroll reveal: asli "tidak tercatat" (terminal diblokir HTTP 429) — build memakai fade stand-in 0.6s yang diungkap di sini, di §11 spesifikasi, dan di komentar CSS build; §8A tetap "tidak tercatat".
- Judul hero yang terpotong tidak dilengkapi; teks dibangun sampai "technical execution i" persis seperti yang terlihat.
- Jam live menampilkan waktu Lviv saat ini (JS nyata), bukan angka beku "02:11" dari screenshot observasi.
- Tidak ada banner cookie, pop-up, atau chat widget yang teramati di situs ini.
- Inspeksi terminal DIBLOKIR (HTTP 429, security check) — tidak ada nilai CSS terukur untuk situs ini.
