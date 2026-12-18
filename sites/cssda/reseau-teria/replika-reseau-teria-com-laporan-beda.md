# Laporan Beda — Velora Systems (gabungan No. 933)

Perbandingan antara situs asli (laporan inspeksi batch 147) dan build replika di `index.html`. Situs FULL, §8A 2/7.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Velora Systems" oranye huruf kecil, "CONTACT", "MENU", "FR", "Scroll to explore" | Dibangun apa adanya; hover "CONTACT"/"MENU" tanpa perubahan gerak | Tidak — §8A r3/r4 BELUM |
| 2 | Homepage | Hero scene 3D | Scene tiga dimensi oranye (model kota + pin oranye besar) berubah antar screenshot 3 detik tanpa scroll | Aproksimasi CSS: blok-blok oranye + pin oranye besar di atas latar oranye; durasi "tidak tercatat" | Tidak — §8A r1 Terverifikasi tanpa fill (Spline eksternal), dicatat di §11 |
| 3 | Homepage | Headline scrolling | "The reference for centimetric geolocation in real time" sangat besar putih, posisi horizontal berbeda antar screenshot; terpotong di tepi | Dibangun sebagai marquee ASLI: 100 detik per putaran, linear, infinite; fragmen terpotong dipertahankan | Tidak — §8A r2 Terverifikasi, fill terminal |
| 4 | Homepage | Section intro | "connected, innovative, committed.", "01 WHO WE ARE", "02 OUR PRODUCTS", "03 OUR COMMITMENT", "04 NEWS" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Section produk | Carousel "1/3", "2/3", tanpa perubahan otomatis; teks kartu produk TIDAK tertangkap | Dibangun STATIS dengan heading teramati saja ("02 OUR PRODUCTS", "1/3") tanpa teks kartu | Tidak — §8A r5 BELUM; teks kartu tidak dikarang, dicatat di §11 |
| 6 | Homepage | Section committed | "committed", "35 SUPPORT PROVIDED (SINCE 2021)", "35" di dalam cincin oranye, di atas foto bawah air | Dibangun apa adanya; foto bawah air sebagai placeholder [GAMBAR] + label | Tidak |
| 7 | Homepage | Section news | Oranye: "newspaper", "Mont Blanc 2026: 4,807.47 m", "Arcouzan 2026: the glacier is holding firm", "ALL ARTICLES"; carousel "1/8" tanpa perubahan otomatis | Dibangun apa adanya, STATIS | Tidak — §8A r6 BELUM |
| 8 | Homepage | Footer | Hitam: "Velora Systems", "NEWSLETTER", "Adresse e-mail", "Velora Systems, the only GNSS network manage…", "France", "Certified ISO 9001 - 14001", "DNV" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Dialog cookie | Kecil kanan-bawah, bahasa Prancis, fixed saat scroll | TIDAK dibangun — teks hanya di §12 | Tidak — §8A r7 BELUM |
| 10 | Homepage | Hero kosong load 2 | Hero putih-kosong di capture pertama load 2, scene oranye muncul setelah beberapa detik | TIDAK direplika — build menampilkan scene oranye langsung | Tidak — dicatat di §11 |
| 11 | Contact | Halaman kedua | "Contact us + Contact us + Contact", "Scroll to explore", latar hero sama, dialog cookie sama | Dibangun sebagai view; dialog cookie tetap tidak dibangun | Tidak |
| 12 | — | Redirect | https://velorasystems.example redirect ke /en/home/ | Dicatat di §11; build memakai /en/home/ sebagai alamat homepage | Tidak |
| 13 | — | Durasi | §8A r1 Terverifikasi tanpa fill; r2 Terverifikasi dengan fill 100 detik; sisanya "tidak tercatat" | Marquee 100 detik linear infinite; scene 3D tanpa durasi; tidak ada animasi berdurasi lain | Tidak — tanpa stand-in berdurasi |

## Yang tidak bisa direplika (dan kenapa)

- Scene 3D hero asli adalah Spline eksternal (`prod.spline.design/.../scene.splinecode`) — build memakai aproksimasi CSS statis (blok + pin oranye), tanpa durasi.
- Teks kartu produk section "02 OUR PRODUCTS": tidak tertangkap di screenshot — tidak dibangun dan tidak dikarang.
- Foto bawah air section committed: placeholder [GAMBAR] + label (satu file, tanpa aset eksternal).
- Dialog cookie Prancis: teks hanya di §12, tidak dibangun (aturan keras: cookie banner tidak pernah dibangun).
- Hero putih-kosong di awal capture load 2: keadaan loading sesaat, bukan bagian desain; build menampilkan scene langsung.
- Carousel produk dan news: autoplay Swiper nonaktif di kode asli; build statis.
