# Laporan Beda — Velora Lab (gabungan No. 1171)

Perbandingan antara situs asli (laporan inspeksi batch 195) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Lingkaran "Что внутри" (§8A r1) | Mengikuti pointer; berada di atas "Дерзкая вишня", lalu "Mandarink", lalu "Арбузный фреш" dalam tiga screenshot dalam satu load | Lingkaran mengikuti pointer di atas kartu rasa; 48 px → 81,6 px saat teks tampil; follow 0,7 detik expo.out, transisi transform 0,3 detik + §11 | Tidak — §8A r1 Terverifikasi, durasi terukur terminal |
| 2 | Homepage | Headline raksasa merah (§8A r2) | Fragmen berbeda ("ТОТ САМ", "САМЫЙ В", "ВКУС") terlihat di posisi scroll berbeda; frasa penuh tak pernah terbaca utuh | Fragmen "ТОТ САМ" / "САМЫЙ В" / "ВКУС" dibangun statis apa adanya, tanpa dilengkapi + §11 | Tidak — §8A r2 BELUM (scroll-driven) |
| 3 | Homepage | Hero text muncul (§8A r3) | Headline tidak ada di screenshot sesaat setelah reload, ada di observasi berikutnya | Hero dibangun settle tanpa animasi muncul + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover nav (§8A r4) | Tidak ada perubahan terlihat di screenshot | Tautan nav statis, tanpa perubahan hover + §11 | Tidak — §8A r4 BELUM |
| 5 | Homepage | Area video (§8A r5) | Menampilkan "Unable to play media."; tidak pernah terlihat berjalan | Area video dibangun sebagai teramati (tidak jalan) dengan teks "Unable to play media." + §11 | Tidak — §8A r5 BELUM |
| 6 | Homepage | Gambar belum termuat | Pada dua load pertama banyak gambar belum termuat; area besar hanya blok warna ungu dan biru gelap kosong | Placeholder [GAMBAR] dibangun apa adanya + §11 | Tidak — perilaku asli |
| 7 | Homepage | Halaman kedua | Anchor #rec448096711 pada halaman yang sama (bagian "Velora Lab COLA") | Anchor #rec448096711 di section cola; tidak dibangun halaman terpisah + §11 | Tidak — anchor halaman yang sama |
| 8 | Homepage | Ilustrasi kaset | Ilustrasi kaset di bawah pada view anchor | Placeholder [GAMBAR] ilustrasi kaset dibangun di section cola + §11 | Tidak |
| 9 | Homepage | Cookie | Tidak ada cookie strip/banner/modal yang terlihat | Tidak ada banner cookie yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Frasa raksasa merah (§8A r2, BELUM): frasa penuh tak pernah terbaca utuh — dibangun fragmen "ТОТ САМ" / "САМЫЙ В" / "ВКУС" apa adanya, tanpa dilengkapi + §11. Terminal-only: sbs scroll-driven mx -2368 px (di 1500), rotasi -37 → -180 → -540, scale 5 → 4 → 3 → 2 — di adalah jarak scroll, bukan durasi; tidak masuk §8A.
- Hero text muncul (§8A r3, BELUM): dibangun hero settle tanpa animasi muncul + §11. Terminal-only: an_6 1 detik + delay 0,5/0,7/0,9/1,1 detik — nilai terminal, tidak masuk §8A.
- Hover nav (§8A r4, BELUM): tidak ada perubahan terlihat — dibangun tautan nav statis + §11. Terminal: tidak ada aturan hover link nav di kode.
- Area video (§8A r5, BELUM): "Unable to play media.", tak pernah jalan — dibangun area video sebagai teramati (tidak jalan) + §11. Terminal: 2 tag video autoplay/loop ada di kode, tapi kegagalan putar adalah kegagalan file, bukan animasi terukur.
- Gambar belum termuat pada dua load pertama — dibangun placeholder [GAMBAR] apa adanya + §11.
- Halaman kedua adalah anchor #rec448096711 pada halaman yang sama — didokumentasikan di §9, tidak dibangun halaman terpisah + §11.
- Tidak ada stand-in berangka lain di build ini; §8A hanya r1 yang terisi durasi (terukur terminal), baris lain "tidak tercatat".
- Tidak ada cookie banner, strip, atau modal di situs ini.
