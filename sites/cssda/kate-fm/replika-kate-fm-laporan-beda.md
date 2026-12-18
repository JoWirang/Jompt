# Laporan Beda — syncharbor22.example (gabungan No. 601)

Perbandingan antara situs asli (laporan inspeksi batch 81) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — layar hitam + garis titik | Layar hitam + garis titik tipis, lalu taman muncul | Taman tampil langsung (homepage dalam keadaan sudah dimuat); tanpa animasi loader | Tidak — §8A BELUM, "tidak tercatat" |
| 2 | Homepage | Scroll — panel taman mengecil | Panel taman berkabut di tengah mengecil selangkah demi selangkah; tidak ada footer (End); Home mengembalikan | Panel mengecil bertahap mengikuti scroll (JS scroll-linked, tanpa durasi); tanpa footer | Tidak — §8A Terverifikasi, "tidak tercatat" (r2 KANDIDAT terminal-only) |
| 3 | Homepage | Kabut melayang / wipe diagonal | Kabut melayang / wipe diagonal, tidak tertangkap dua state | Garis diagonal jernih digambar statis di atas panel taman; kabut sebagai lapisan statis | Tidak — §8A BELUM, "tidak tercatat" |
| 4 | Homepage | Hover dial → panel | Hover dial kontrol taman → panel gelap muncul, buka tanpa slide/fade | Panel gelap tampil/sembunyi instan saat hover dial (tanpa slide/fade) | Tidak — §8A BELUM |
| 5 | Homepage | Hover AMBIENCE OFF | Hover tanpa perubahan | Tombol "AMBIENCE OFF" statis, hover tanpa perubahan, tanpa suara | Tidak — §8A BELUM |
| 6 | Homepage | Hover Mist | Hover Mist → tidak ada perubahan lebih lanjut | Baris "MIST" di panel statis, hover tanpa perubahan | Tidak — §8A BELUM |
| 7 | Homepage | Nilai dial 49→75 | Dial terbaca "49" di load pertama, "75" kemudian | Dial menampilkan "75" (bacaan terakhir); nilai "49" dicatat di §11, tidak direkonsiliasi | Tidak — §8A BELUM; catat dua-duanya (§11) |
| 8 | Homepage | Kontrol taman | 4 kontrol bulat kanan atas: "FROSTING", "WIND", "SUN", "GARDEN" | Dibangun apa adanya sebagai 4 tombol bulat | Tidak |
| 9 | Homepage | Panel hover dial | Panel gelap: "MIST" 75, "WIND" 25, "SUN" OFF, "NOCTURNE" 95 (heading panel tidak terbaca) | Dibangun apa adanya; heading panel tidak dibangun | Tidak — heading tidak terbaca (§12) |
| 10 | Homepage | Taman tengah | Gambar taman berkabut; kata kursif tipis tampaknya "SyncHarbor 22"; kaca buram, bunga blur + tetesan di balik kabut, garis diagonal jernih | Placeholder berlabel taman berkabut (bunga blur + tetesan, garis diagonal jernih); kata kursif tidak dibangun sebagai teks pasti | Tidak — kata "SyncHarbor 22" tidak terbaca pasti (§12) |
| 11 | Homepage | Teks sudut | Teks sudut kiri atas + kanan bawah kecil/berbintik, tidak terbaca | Tidak dibangun | Tidak — tidak terbaca (§12) |
| 12 | Homepage | Footer | Tidak ada footer (End) | Tidak ada footer di build | Tidak — tidak ada di situs ini |
| 13 | Semua | Halaman kedua | Tidak ada halaman kedua internal; hanya X, Instagram, email eksternal | Tidak dibangun; tautan eksternal hanya didokumentasikan | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Loader (§8A baris 1, BELUM, "tidak tercatat"): layar hitam + garis titik tipis; build menampilkan taman dalam keadaan sudah dimuat.
- Scroll panel mengecil (§8A baris 2, Terverifikasi, "tidak tercatat"): tidak ada animation-timeline/scroll-timeline di CSS; penyusutan digerakkan JS; nilai terdekat (kartu kaca .26s/.17s, dk-in .38s) adalah animasi buka/tutup kartu, bukan shrink saat scroll — build memakai JS scroll-linked tanpa durasi.
- Kabut melayang / wipe diagonal (§8A baris 3, BELUM): tidak tertangkap dua state — garis diagonal digambar statis.
- Hover dial (§8A baris 4, BELUM): buka tanpa slide/fade — build tampil/sembunyi instan.
- Nilai dial 49 vs 75 (§8A baris 7, BELUM): konten beda antar load — build menampilkan 75 (bacaan terakhir), 49 dicatat §11.
- Heading panel, teks sudut, dan kata kursif tengah tidak terbaca — tidak dibangun.
- Tombol suara "AMBIENCE OFF" — suara tidak diaktifkan; build tanpa audio.
