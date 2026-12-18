# Laporan Beda — Northbound 87 (gabungan No. 1023)

Perbandingan antara situs asli (laporan inspeksi batch 165) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Country notice (§8A r1) | Kartu putih kiri-bawah muncul setelah scroll pertama, menutupi sebagian section Women/Men; ditutup via kontrolnya sendiri, tidak muncul lagi di load 2 maupun reload akhir | TIDAK dibangun (halaman ditampilkan tanpa notice, sesuai state menetap); teks notice hanya dicatat di §12 spec/prompt + §11 | Tidak — notice BUKAN cookie dan sudah ditutup; §8A r1 BELUM |
| 2 | Homepage | Foto hero (§8A r2) | Foto jendela kereta (wanita dengan jendela biru gelap), statis di load 1, load 2, dan reload akhir | Dibangun sebagai blok placeholder berlabel (foto jendela kereta, biru gelap) + §11 | Tidak — §8A r2 BELUM (foto statis) |
| 3 | Homepage | Hover (§8A r3) | Hover "Women" dan "Discover the Northbound 87 System": tidak ada perubahan terlihat | Dibangun tanpa efek hover | Tidak — §8A r3 BELUM (hover tanpa gerak) |
| 4 | Homepage | Header | "Women", "Men", "N O R T H" (huruf berjarak, tengah) | Dibangun apa adanya | Tidak |
| 5 | Homepage | Split Women/Men | "Women", "Men" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Section tengah | "Built to last. Made to Fade." + paragraf + "Discover the Northbound 87 System" | Dibangun apa adanya; "Discover the Northbound 87 System" membuka view kedua + §11 | Tidak |
| 7 | Homepage | Footer | Pernyataan material, "Craftsmanship & Materials", "Featured in" + daftar penghargaan/media, pernyataan merek dagang, tautan sosial, kolom tautan footer, "English", "(EUR €)" | Dibangun apa adanya; satu nama penghargaan yang terpotong di tepi kanan tidak dibangun + §11 | Tidak |
| 8 | /pages/about-us | Halaman kedua The Northbound 87 System | "The Northbound 87 System" + paragraf perjalanan + "01" / "Wear" + deskripsi | Dibangun sebagai view kedua di file yang sama (hanya bagian teramati) + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Country notice (§8A r1, BELUM): kemunculan saja tanpa gerak tertangkap; notice ditutup via kontrolnya sendiri dan tidak muncul lagi — TIDAK dibangun; teksnya hanya di §12 spec/prompt.
- Foto hero (§8A r2, BELUM): foto statis — diganti blok placeholder berlabel + §11.
- Hover (§8A r3, BELUM): tanpa gerak — dibangun tanpa efek hover.
- Satu nama penghargaan footer terpotong di tepi kanan — tidak dilengkapi, tidak dibangun + §11.
- Inspeksi terminal situs ini DIBLOKIR (403, halaman verifikasi koneksi/bot-check) — tidak ada nilai CSS terukur; §8A tetap 0/3 tanpa fill.
- Tidak ada stand-in berangka di build ini; §8A tetap "tidak tercatat" di semua baris.
- Tidak ada cookie banner, strip, atau modal di situs ini.
