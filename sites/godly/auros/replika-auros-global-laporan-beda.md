# Laporan Beda — Quarry Ledger (gabungan No. 377)

Perbandingan antara situs asli (laporan inspeksi batch 36 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Bar teal gelap: "Quarry Ledger", "PROPRIETARY TRADING", "LIQUIDITY SOLUTIONS", "INSIGHTS", "CAREERS", "OUR TEAM", tombol "PARTNER WITH US" (pill pucat mint → pink/lilac) | Sama, verbatim; tombol gradasi mint ke pink/lilac | Tidak |
| 2 | Homepage | Dropdown | Hover "LIQUIDITY SOLUTIONS": dropdown "OTC", "STRATEGIC MARKET MAKING", "VENTURES", "DEFI", "ENGINEERING" muncul instan, tanpa gerakan | Sama, verbatim; dropdown muncul instan saat hover (tanpa transisi) | Tidak — kemunculan instan, bukan animasi |
| 3 | Homepage | Hover PARTNER WITH US | Hover 2×: tidak ada perubahan terlihat | Tidak ada efek hover di build | Tidak |
| 4 | Homepage | Hero | "Making Digital Markets Liquid" + subheading + "UNLOCK LIQUIDITY"; area video TIDAK memutar ("Unable to play media"), hero menampilkan gradien teal gelap statis | Sama, verbatim; area hero berupa gradien teal gelap statis, tanpa video | Tidak |
| 5 | Homepage | Trusted by | "Trusted by the best in the business" + logo PYTH, TOKEN2049, AETHIR, GTE, KRAKEN, BINANCE, COINBASE, BYBIT, BITSTAMP, CRYPTO.COM; tidak ada gerakan terverifikasi | Sama, verbatim; baris logo STATIS (bukan marquee) | Tidak — tidak ada loop yang diklaim |
| 6 | Homepage | Headline zoom | "We Drive Liquidity" membesar mengisi layar saat scroll ke bawah, mengecil saat scroll ke atas (scroll-linked zoom); durasi tidak tercatat | Sama — JS scroll listener, ukuran mengikuti posisi scroll, tanpa durasi | Tidak |
| 7 | Homepage | Solutions | "Our solutions" + tiga kartu OTC / Strategic Market Making / Ventures + "LEARN MORE" | Sama, verbatim | Tidak |
| 8 | Homepage | Partner grid | "Partnering with the best in the business" + 14 nama partner (TOKEN2049 s.d. GTE) | Sama, verbatim, grid dua kolom | Tidak |
| 9 | Homepage | Statistik | "$2.5bn+", "$1.7tn", "80+", "8,000+" + tombol "01 / 03"; tidak ada animasi angka teramati | Sama, verbatim; angka STATIS, tombol "01 / 03" statis | Tidak — jangan bangun counter beranimasi |
| 10 | Homepage | Insights | Tiga kartu artikel + "SEE ALL INSIGHTS"; excerpt ke-2 dan ke-3 [cut off] | Sama, verbatim; excerpt [cut off] tidak dilengkapi | Tidak |
| 11 | Homepage | Careers + CTA | "Explore opportunities at Quarry Ledger" + "JOIN US TODAY"; "Making digital markets liquid" + "Connect with our team" + "GET IN TOUCH" | Sama, verbatim | Tidak |
| 12 | Homepage | Footer | "Quarry Ledger", "PROPRIETARY TRADING", "LIQUIDITY SOLUTIONS", "CAREERS", "BRAND ASSETS", "PRIVACY POLICY", LinkedIn + X (ikon saja), "©2026 Quarry Ledger" / "BUILT BY OTHERLIFE" | Sama, verbatim; sosial ditulis "LinkedIn" dan "X" (tanpa ikon) | Tidak |
| 13 | Insights | Daftar artikel | 35 artikel, judul + excerpt + tanggal; banyak excerpt [cut off]; dua thumbnail gagal load/pending; halaman statis, tanpa animasi | Sama, verbatim, 35 entri; excerpt [cut off] tidak dilengkapi; tanpa thumbnail | Tidak — gambar asli tidak bisa dipakai di file mandiri |
| 14 | Semua | Fade/slide scroll | Heading section, kartu, statistik fade/slide masuk viewport; durasi tidak tercatat | Dibangun scroll-linked via JS (opacity/posisi mengikuti posisi elemen terhadap viewport, tanpa durasi berwaktu) | Tidak — tidak ada durasi yang dikarang |
| 15 | Semua | Reload | Reload mempertahankan posisi scroll (kembali ke tengah halaman di headline "We Drive Liquidity") | Tidak direplika (perilaku browser) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Hero video: tidak memutar di browser observasi ("Unable to play media") — build memakai gradien statis, tanpa elemen video/audio.
- Thumbnail artikel Insights: dua dilaporkan gagal load/pending — build tanpa thumbnail.
- Excerpt artikel yang [cut off]: BELUM TERAMATI, tidak dilengkapi.
- Animasi counter angka ("01 / 03"): tidak ada animasi angka teramati — angka dibangun statis.
- Marquee logo partner: tidak ada gerakan terverifikasi — baris logo dibangun statis; keyframes `scroll` 10s di CSS tidak dipakai elemen homepage mana pun (lihat section INSPEKSI TERMINAL di prompt final).
- Kandidat durasi CSS dropdown 200ms (§8A #3) dan tombol gradient 600ms/200ms (§8A #4) TIDAK dimasukkan ke durasi §8A karena observasi mencatat kemunculan instan / tidak ada perubahan terlihat; semua durasi §8A tetap "tidak tercatat".
- Reload mempertahankan posisi scroll adalah perilaku browser, bukan konten — tidak direplika.
