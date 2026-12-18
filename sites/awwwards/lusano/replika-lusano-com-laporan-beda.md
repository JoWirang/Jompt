# Laporan Beda — Sable Goods (gabungan No. 1001)

Perbandingan antara situs asli (laporan inspeksi batch 161) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Sable Goods", "Home", jam "6:59" lalu "7:00", "7:01", "7:02", "Port Solano" | Dibangun apa adanya; jam live berjalan dengan interval terukur 5 detik (§8A r1) | Tidak |
| 2 | Homepage | Loading screen | "An architectural approach to design", "Port Solano", "(Loading)", "( 1 0 )" — muncul di setiap load dan reload | Dibangun apa adanya sebagai overlay awal, ditutup instan tanpa animasi (§8A r2 BELUM) | Tidak — §8A r2 BELUM |
| 3 | Homepage | Grid produk | Grid foto furnitur di latar pucat; produk yang sama berulang beberapa kali; tanpa headline, section, atau footer | Dibangun apa adanya; foto sebagai placeholder berlabel [GAMBAR ...]; scroll menggeser grid (scroll-driven, tanpa durasi) | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover produk | Hover pada kursi menampilkan label "GroveArmless Chaise" | Label muncul instan saat hover, tanpa gerak (§8A r4 BELUM) | Tidak — §8A r4 BELUM |
| 5 | Homepage | Bottom bar | "All / Sleep / Live / Eat / Work", "[ + \| - ]", "50%" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Hover filter "Live" | Tidak ada perubahan terlihat | Dibangun statis, tanpa perubahan | Tidak — §8A r5 BELUM |
| 7 | Products | Halaman kedua | "Products", "Filter +", "(w.) (r.)", "Feed \| Grid", "(34)" (terpotong di tepi atas), "All Products", daftar produk "(01)" sampai "(15)" | Dibangun sebagai view terpisah di file yang sama; "(34)" dibangun apa adanya | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto produk asli — dibangun sebagai placeholder berlabel [GAMBAR ...].
- Footer — tidak ada di homepage asli, tidak dibangun.
- Menu — klik tombol menu tidak membuka apa pun yang terlihat di screenshot, tidak dibangun.
- Jam live (§8A r1, Terverifikasi): refresh tiap 5 detik terukur dari inspeksi terminal; build memakai interval yang sama.
- Intro/loading (§8A r2, BELUM): bentuk membesar + grid muncul perlahan hanya tertangkap sebelum/sesudah — build menutup loading screen secara instan, tanpa animasi.
- Geser grid saat scroll (§8A r3, BELUM): scroll-driven — build menggeser grid mengikuti scroll, tanpa durasi terjadwal.
- Label hover produk (§8A r4, BELUM) dan hover filter "Live" (§8A r5, BELUM): tanpa gerak yang tertangkap — build menampilkan label secara instan / tanpa perubahan.
- Tidak ada teks cookie/privacy yang terlihat di screenshot Sable Goods mana pun.
- Tidak ada stand-in di build situs ini.
