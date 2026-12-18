# Laporan Beda — Tessa Mercer North (gabungan No. 1066)

Perbandingan antara situs asli (laporan inspeksi batch 174) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Bar nama proyek muncul saat load (§8A r1) | Layar abu-abu kosong, lalu semua bar nama tampil (tanpa mid-transition tertangkap) | Dibangun sebagai daftar statis; tanpa animasi muncul + §11 | Tidak — BELUM |
| 2 | Homepage | Hover "RKTIC" (§8A r2) | Label berubah menjadi bar lebar "Exploring human resilience in extreme conditions" | Dibangun: hover mengganti label dengan bar deskripsi (swap statis, tanpa gerak) + §11 | Tidak — BELUM, hover content swap |
| 3 | Homepage | Hover tombol "Info" (§8A r3) | Tidak ada perubahan terlihat | Tanpa efek hover di build + §11 | Tidak — BELUM |
| 4 | Homepage | Scroll daftar (§8A r4) | Tidak ada perubahan terlihat; halaman tidak bergerak ke konten baru | Dibangun sebagai konten statis; tanpa animasi scroll + §11 | Tidak — BELUM |
| 5 | Homepage | Visual proyek saat hover (§8A r5) | Tidak ada gambar atau video yang muncul | Tidak ada gambar/video di homepage build + §11 | Tidak — BELUM |
| 6 | Homepage | Gambar/video proyek | TIDAK ada gambar atau video proyek di screenshot mana pun; latar abu-abu gelap polos di balik bar nama | Dibangun apa adanya — latar abu-abu gelap polos, tanpa gambar/video + §11 | Tidak |
| 7 | Homepage | Footer | Scroll tidak menemukan footer atau section lanjutan | TIDAK dibangun + §11 | Tidak |
| 8 | Homepage | Daftar proyek | "In Another World", "RKTIC", "Hannan Hussain", "GLOBAL FANDOM", "See You Later", "Oliver Millar", "Spatial Intelligens", "Waterworks", "Eric McNeal", "GREATEST", "Arturistic", "sub", "UNVEIL", "Micaiah Carter", "Audemars Piguet", "adidas Originals", "Kohler x SR_A" | Dibangun apa adanya, tiga kolom longgar; tanda bintang di ujung kanan bar "RKTIC", "Hannan Hussain", "Spatial Intelligens", "sub", "UNVEIL" | Tidak |
| 9 | RKTIC | Halaman kedua | "RKTIC • TRANSUIT •", "EXTREME NORMALS.", "HOW GLACIERS CAN BE BUILT BY HAND.", lokasi "YOSEMITE [US]", "YELLOWSTONE [US]", "ANTARCTICA [AE]", "NORTH SEA [DE]", "Antarctica", foto gunung bernuansa pucat di panel pucat besar | Dibangun sebagai view terpisah di file yang sama; foto gunung sebagai placeholder "[GAMBAR] Foto gunung" + §11 | Tidak |
| 10 | RKTIC | Daftar proyek bawah | "Hannan Hussain", "GLOBAL FANDOM", "See You Later", "Oliver Millar", "Spatial Intelligens", "Eric McNeal", "Waterworks", "GREATEST" | Dibangun apa adanya | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gambar/video proyek di homepage (§8A r5, BELUM): tidak ada yang terlihat di screenshot mana pun — tidak dibangun; homepage dibangun apa adanya dengan latar abu-abu gelap polos.
- Footer homepage: tidak teramati saat scroll — tidak dibangun.
- Foto gunung halaman RKTIC: dibangun sebagai placeholder gambar, bukan foto asli.
- Semua animasi (§8A r1–r5): BELUM — tidak ada animasi di build; hover "RKTIC" hanya swap statis dua state.
- Tidak ada stand-in berangka di build ini.
