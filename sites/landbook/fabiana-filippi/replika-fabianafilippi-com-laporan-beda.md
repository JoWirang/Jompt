# Laporan Beda — Rivulet Ceramics Press (gabungan No. 305)

Perbandingan antara situs asli (laporan inspeksi batch 21 + inspeksi terminal batch 21) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Bar pengumuman | Berputar: "ENJOY FREE STANDARD SHIPPING AND EXCHANGE" / "DISCOVER THE NEW COLLECTION" (bergaris bawah) | Berputar via JS tiap 5 detik antara kedua pesan; pesan kedua bergaris bawah | Tidak — interval adalah placeholder implementasi (durasi asli "tidak tercatat") |
| 2 | Homepage | Hero | Wanita bermantel funnel-neck cokelat-abu, dinding panel kayu cokelat karat, teks "SALE" / "Fall Winter 2026" | Panel cokelat karat dengan label placeholder + "SALE" / "Fall Winter 2026" | Tidak — foto asli tidak tersedia |
| 3 | Homepage | Carousel | SALE (1) / NEW IN (260) / GIFT GUIDE (64) / THREAD OF MASTERY (47), panah previous/next | Empat bagian statis dengan panah statis; produk contoh verbatim | Tidak — panah tidak diuji saat observasi |
| 4 | Homepage | Dress-finder widget | "FIND YOUR PERFECT DRESS IN SECONDS" / pertanyaan + 4 pilihan / "0%" / "SKIP →" | Sama, statis | Tidak — widget tidak dipakai saat observasi |
| 5 | Homepage | Newsletter pop-up | "Subscribe to our newsletter" / "Join the world of Rivulet Ceramics Press to receive 10% off your first order..." | Tidak direplika; teks hanya di §12 | Tidak — pop-up tidak pernah direplika |
| 6 | Homepage | Cookie dialog | Panel putih kiri bawah + tombol "ACCEPT ALL COOKIES" / "DECLINE ALL" / "COOKIE SETTINGS" | Tidak direplika; teks hanya di §12 | Tidak — cookie dialog tidak pernah direplika |
| 7 | Homepage | Tombol Chat | Tombol "Chat" kanan bawah | Tidak direplika | Tidak — chat widget hanya §12 |
| 8 | Homepage | Footer © line | "© 2026 Rivulet Ceramics Press S.p.A. con sede legale in Valle Serena (VS), via dei Tessitori n. 12, Zon..." (terpotong) | Sama, terpotong | Tidak — tidak dilengkapi |
| 9 | Brand | Paragraf asal | Paragraf panjang "THE ORIGINS OF AN ITALIAN EXCELLENCE" lengkap | Sama, lengkap | Tidak |
| 10 | Brand | Teks terpotong | "In the post-war period, in the valley, almost every family had someone who knew how to knit. That is th..." | Sama, terpotong | Tidak — tidak dilengkapi |

## Yang tidak bisa direplika (dan kenapa)

- Semua foto: diganti placeholder berlabel.
- Interval rotasi bar pengumuman di build (5 detik) adalah placeholder implementasi — durasi asli "tidak tercatat"; tidak ada durasi rotasi bar pengumuman yang spesifik di CSS terminal (hanya pola transisi umum .1s–.5s).
- Newsletter pop-up, cookie dialog, dan tombol Chat tidak direplika.
- Carousel ditampilkan statis — panah tidak diklik saat observasi, pergantian slide tidak terverifikasi.
