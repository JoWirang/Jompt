# Laporan Beda — Rivulet Ceramics East (gabungan No. 394)

Perbandingan antara situs asli (laporan inspeksi batch 39 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Nav | "Platform", "Payments", "Orchestration", "CaaS", "Pricing", "Get in touch", "Book a call"; hover tanpa perubahan | Sama, verbatim; tautan data-dead; tanpa efek hover | Tidak |
| 2 | Homepage | Hero | Dua kartu produk (Chair $375.00, Backpack $120.00), headline "The new frontier of digital commerce", ilustrasi kaktus, strip logo pembayaran | Sama, verbatim; kartu produk sebagai kotak placeholder berlabel (tanpa foto); strip logo sebagai teks | Tidak — foto asli tidak bisa dipakai di file mandiri |
| 3 | Homepage | Panel fitur | "Checkout your way.", "Scale without limits.", "Grow revenue with insights.", "Protect revenue from any threat.", "Earn more from every sale." + angka (7.35%, 12.65%, 937, 65.43% CVR, 1,432) | Sama, verbatim | Tidak |
| 4 | Homepage | Routing strip | "Send volume. We can handle it.", "Strata 45% Whirl 30% Aldyn 18% NXI 7%", "400+ payment methods" | Sama, verbatim | Tidak |
| 5 | Homepage | Smart routing | "Sneakers $160.00 32 mins ago Trail A Trail B Rule B Rule A", "Smart routing", kalimat "Using the right payment service provider…" [cut off] | Sama, verbatim; kalimat terpotong ditampilkan terpotong persis | Tidak — tidak dilengkapi |
| 6 | Homepage | Orchestration | "Checkout as aService.", "Cactus Shirt Mastergrid $40.00 London, UK Approved", "Fallback", "Rerouted" | Sama, verbatim, termasuk typo "aService." | Tidak |
| 7 | Homepage | Pricing | Growth "$149"/"$199" "per store/month, billed annually", "Annual -25%", "Monthly", "1% fee per transaction"; Enterprise "Custom" | Sama, verbatim, sebagai section di homepage yang sama (anchor) | Tidak |
| 8 | Homepage | FAQ | Enam pertanyaan; TIDAK diklik, jawaban tidak teramati | Enam pertanyaan TERTUTUP tanpa jawaban | Tidak — jawaban tidak dikarang |
| 9 | Homepage | Getting started | "Sync.", tiga langkah dengan deskripsi terpotong [cut off] | Sama, verbatim; deskripsi terpotong ditampilkan terpotong persis | Tidak — tidak dilengkapi |
| 10 | Homepage | Panel email | Panel biru besar dengan kolom "Email" dan "Contact Sales" | Sama, verbatim; kolom input tidak berfungsi | Tidak |
| 11 | Footer | Kolom + tautan | Product/Learn/Company/Socials; "About" kembali ke atas homepage | Sama, verbatim; "About" kembali ke atas halaman | Tidak — tidak ada halaman About terpisah |
| 12 | Homepage | Load/scroll/hover | Semua sudah di tempat; scroll instan tanpa fade/parallax; logo/kartu statis bermenit-menit | Statis; tanpa fade/parallax/loop | Tidak |
| 13 | Semua | Cookie banner | Banner muncul (dan muncul kembali saat reload), dibiarkan tak tersentuh | TIDAK ada di build | Tidak — banner cookie tidak pernah direplika; teksnya hanya di §12 spesifikasi |

## Yang tidak bisa direplika (dan kenapa)

- Foto produk (kursi krem, ransel cokelat, dan produk lain): gambar asli tidak bisa dipakai di file mandiri — build memakai kotak placeholder netral berlabel nama + harga.
- Jawaban FAQ tidak teramati karena FAQ tidak diklik — FAQ dibangun tertutup, jawabannya tidak dikarang.
- Kalimat-kalimat yang terpotong [cut off] ("Women’s Hoo…", "Using the right payment service provider at the right time increases your approval percentages and e", "Create your account and safely connect your current payment processing accounts or apply for new mer", "Design and build your cart and checkout flows to match your brand. Add optimizers to increase your A", "Easily route payments based on individual customers to increase approvals. Split volume between proc") tidak dilengkapi — BELUM TERAMATI.
- Banner cookie TIDAK direplika di build — teks persisnya hanya ada di §12 spesifikasi.
- Pricing hanya anchor #pricing-mobile di homepage (bukan halaman terpisah); tautan About footer kembali ke atas homepage — tidak ada halaman About terpisah.
- Inspeksi terminal: situs memakai Plaincanvas — seluruh CSS inline dan animasi digerakkan JS; satu-satunya durasi CSS (transisi warna 150ms) tidak dapat dipasangkan ke animasi §8A mana pun, sehingga semua durasi §8A tetap "tidak tercatat" (0/5) dan build statis.
