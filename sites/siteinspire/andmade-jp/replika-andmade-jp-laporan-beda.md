# Laporan Beda — Broadsheet Co (gabungan No. 1119)

Perbandingan antara situs asli (laporan inspeksi batch 184) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load blank → konten penuh (§8A r1) | Load 1 blank putih di screenshot pertama, konten penuh setelah 8 detik; preloader/fade-in, tanpa frame antara | Konten langsung tampil settle, tanpa animasi intro/preloader + §11 | Tidak — §8A r1 BELUM (preloader) |
| 2 | Homepage | Hover "About" (§8A r2) | Tidak ada perubahan terlihat antara sebelum dan saat hover | Hover sebagai instant swap tanpa gerak + §11 | Tidak — §8A r2 BELUM |
| 3 | Homepage | Hover "Colors of Sound" (§8A r3) | Tidak ada perubahan terlihat; teks tetap underlined | Hover sebagai instant swap tanpa gerak; teks tetap underlined + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Gambar proyek saat scroll (§8A r4) | Gambar besar menutupi tengah daftar hanya saat scroll melewati baris CORELOVIA, hilang lagi di bawah | Blok gambar besar statis di atas baris CORELOVIA + §11 | Tidak — §8A r4 BELUM (scroll-linked) |
| 5 | Homepage | Scroll (§8A r5) | Konten bergerak naik mengikuti scroll | Konten bergerak mengikuti scroll biasa + §11 | Tidak — §8A r5 BELUM (scroll-linked) |
| 6 | Homepage | "FORGE Inc." | Tertulis "Coporate site" (sic) di screenshot | Dibangun persis "Coporate site", tanpa diperbaiki + §11 | Tidak — typo asli verbatim |
| 7 | Homepage | "No music playing." | Hanya label teks abu-abu di kanan atas | Label teks saja; tidak ada audio yang dibangun + §11 | Tidak — program melarang elemen audio |
| 8 | Homepage | Teks terpotong | "Meikosha next to yo...", "Branding, Identity, Graph...", "Art Direction, Design, Int...", "CORELOVIA" sebagian terpotong di tepi | Dibangun persis seperti tertangkap, tanpa dilengkapi + §11 | Tidak |
| 9 | Homepage | Reload pertama | Hasil reload pertama sempat tidak mengembalikan gambar screenshot; konten dikonfirmasi pada observasi baru | Tidak ada perbedaan build; dicatat di §11 | Tidak |
| 10 | /about/ | Bagian bawah About | Tidak terlihat di screenshot yang tertangkap | Dibangun hanya yang teramati + §11 | Tidak |
| 11 | Homepage | Cookie | Tidak ada cookie banner, strip, atau modal yang terlihat di screenshot mana pun | Tidak ada banner cookie yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Blank putih 8 detik sebelum konten (§8A r1, BELUM): preloader/fade-in — dibangun konten settle tanpa animasi intro + §11. Terminal-only: fade+naik 0,5 detik (sebagian 0,7 detik), staggered 0–750 ms — nilai ini TIDAK masuk §8A, baris tetap BELUM.
- Hover "About" dan "Colors of Sound" (§8A r2–r3, BELUM): tidak ada perubahan terlihat — dibangun instant swap tanpa gerak + §11. Terminal-only: kandidat opacity 0,15 detik dan underline-sweep 0,7 detik — TIDAK masuk §8A.
- Gambar proyek saat scroll (§8A r4, BELUM): scroll-linked — dibangun blok gambar statis di atas baris CORELOVIA + §11.
- "No music playing." hanya label teks — tidak ada audio yang dibangun; program melarang elemen audio + §11.
- "Coporate site" (sic) dibangun persis seperti di screenshot, tanpa diperbaiki + §11.
- Teks terpotong dibangun persis seperti tertangkap, tanpa dilengkapi + §11.
- Bagian bawah About tidak tertangkap — dibangun hanya yang teramati + §11.
- Tidak ada stand-in berangka di build ini; §8A tetap "tidak tercatat" di semua baris.
- Tidak ada cookie banner, strip, atau modal di situs ini.
