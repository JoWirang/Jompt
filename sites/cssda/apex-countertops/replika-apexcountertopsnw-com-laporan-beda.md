# Laporan Beda — Lumen Craft Plus (gabungan No. 932)

Perbandingan antara situs asli (laporan inspeksi batch 147) dan build replika di `index.html`. Situs FULL, §8A 0/5.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Lumen Craft Plus", "About", "Process", "Remnants", "Stock Quartz", "More", "Measuring Guide", "Request Information"; TIDAK sticky, scrolls away | Dibangun sebagai header NORMAL (bukan fixed/sticky) | Tidak |
| 2 | Homepage | Hero | Foto berlabel "Modern", "Compact", "Natural", "Minimalism" + heading "Lumen Craft Plus is here to provide peak quality and design work that fits your personality and aspirations" | Dibangun apa adanya; foto sebagai placeholder [GAMBAR] + label | Tidak — §8A r1 BELUM |
| 3 | Homepage | Grid foto | Foto berlabel "Unique", "Functional", "Spacious", "Bright", "Updated", "Simple", "Dark", "Cozy" | Dibangun apa adanya, STATIS; foto sebagai placeholder [GAMBAR] + label | Tidak — §8A r2 BELUM, scroll-driven |
| 4 | Homepage | Band gelap | "Transform your space with our comprehensive range of products for Lumen Craft Plus, Backsplashes, Outdoor Kitchens, Fireplaces, Shower Walls, Tub Decks and more" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Section peta | Peta + kartu info "Lumen Craft Plus", "Directions", alamat, telepon, email, "8AM–4PM", "Proudly serving Oregon & Washington", "Open Tuesday–Friday"; kartu sempat putih-kosong lalu terisi | Peta sebagai placeholder [PETA] + label; kartu info dibangun TERISI penuh | Tidak — kosong-lalu-terisi = loading, §8A r5 BELUM, dicatat di §11 |
| 6 | Homepage | Footer | "Lumen Craft Plus", "About Us", "Process", "Remnants", "Stock Quartz", "Gallery", "Care", "Materials", "Edge Profiles", "FAQ", "Call us (555)010-0142", alamat, email, "© 2023 Lumen Craft Plus", "OR CCB# 000000 \| WA# LUMENCC000XX" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Hover "About" | Tanpa perubahan terlihat | Tanpa perubahan gerak | Tidak — §8A r3 BELUM |
| 8 | Homepage | Hover "Request Information" | Tanpa perubahan terlihat | Tanpa perubahan gerak | Tidak — §8A r4 BELUM |
| 9 | About | Halaman kedua | "About Lumen Craft Plus", "Something you should know about Lumen Craft Plus…", "We're dedicated to providing exceptional countertop solutions…", "Our mission is to build a better customer experience…", "We believe in the importance of supporting one another…" | Dibangun sebagai view | Tidak |
| 10 | — | Cookie/privasi | Tidak ada banner/strip/modal cookie terlihat; tidak ada link privasi terlihat | Tidak dibangun apa-apa | Tidak |
| 11 | — | Durasi | Semua Durasi §8A "tidak tercatat" | Tidak ada animasi berdurasi di build | Tidak — tanpa stand-in berdurasi |

## Yang tidak bisa direplika (dan kenapa)

- Foto-foto hero dan grid: placeholder [GAMBAR] + label (satu file, tanpa aset eksternal).
- Peta: placeholder [PETA] + label (satu file, tanpa aset eksternal).
- Kartu info peta yang sempat putih-kosong: keadaan kosong adalah loading, bukan bagian desain; build menampilkan kartu terisi penuh.
- Header sticky: header asli TIDAK sticky, jadi build memakai header normal.
- Animate.css dimuat situs asli tapi tidak dipakai di homepage — tidak ada animasi library yang dibangun.
