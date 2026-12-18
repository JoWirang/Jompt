# Laporan Beda — Quarry Ledger Works (gabungan No. 649)

Perbandingan antara situs asli (laporan inspeksi batch 90) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Sections muncul saat scroll | Muncul saat di-scroll; fade tidak dideskripsikan | Section tampil statis, tanpa animasi masuk | Tidak — §8A BELUM |
| 2 | Homepage | Hover "Produk" | Hanya underline biru; tidak ada dropdown terbuka | Hover hanya menampilkan underline biru; tidak ada dropdown | Tidak — §8A BELUM |
| 3 | Homepage | Hover "Unduh" | Tanpa perubahan warna/bentuk terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 4 | Homepage | Header + cookie strip fixed | Tetap terlihat saat scroll | Header sticky; strip cookie TIDAK dibangun (teks §12 saja) | Tidak — §8A BELUM; strip tidak pernah di build |
| 5 | Homepage | Hero image | Pending saat load pertama, ter-load penuh setelah reload | Placeholder berlabel; tampil langsung | Tidak — §8A BELUM (loading state) |
| 6 | Homepage | Hero | H1 "Baru! Aplikasi Quarry Ledger Works" / "Aplikasi ringan untuk transfer & bayar apa saja. Tanpa biaya admin dan langsung cair" / "Unduh" / "Scan QR untuk unduh aplikasi Quarry Ledger Works" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Navigasi | "Quarry Ledger Works" / "Produk ∨" / "Merchant ∨" / "Perusahaan ∨" / "Bantuan ∨" / "Unduh" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Layanan Kami | "Layanan Kami" / "Banyak pilihan layanan, bisa bayar ini itu" + 4 kartu "Transfer & bayar" + "Transaksi Aman, Praktis & Cepat" / "Gak perlu khawatir lagi..." | Dibangun apa adanya | Tidak |
| 9 | Homepage | Keamanan | "Perlindungan untuk setiap transaksi" / "Keamanan data & dana terjamin" / "Biometrik & OTP" / "Transaksi terenkripsi" / "Perlindungan data pribadi" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Promo | "Cari tau info terbarunya di sini" / "Dapatkan bonus 5% setiap kali top up lewat bank apa pun" / "Promo Quarry Ledger Works" | Dibangun apa adanya | Tidak |
| 11 | Homepage | Logo partner | Grid 21 logo: Alfamart, App Store, BCA, Bluebird, BNI, BRI, BSI, CIMB, CODASHOP, gojek, Google Play, Indomaret, Jago, mandiri, McDonald's, PLN, Telkomsel, TIRTA DHARMA, tokopedia, XL, XXI | Dibangun sebagai daftar/teks (21 nama) | Tidak — logo sebagai teks, bukan gambar |
| 12 | Homepage | Ajakan unduh | "Unduh aplikasi Quarry Ledger Works sekarang!" / "Tersedia di App Store dan Google Play." | Dibangun apa adanya | Tidak |
| 13 | Homepage | Footer | Kolom "Perusahaan" ("Tentang Quarry Ledger Works", "Karier", "Siaran Pers"), "Layanan & Produk", "Bantuan", "Tautan Terkait"; baris izin Bank Indonesia tertutup strip | Kolom dibangun; "Tentang Quarry Ledger Works" membuka view kedua; baris izin Bank Indonesia TIDAK dibangun (tertutup strip, §12) | Tidak — baris tertutup strip tidak dilengkapi (§12) |
| 14 | /tentang-gopay | Halaman kedua | "Quarry Ledger Works membuka akses layanan keuangan yang aman dan mudah untuk semua" / "Kontribusi kami untuk Indonesia" + foto pria berkaos putih "MENJADI PENGUSAHA KECIL" / "DENGAN HARAPAN BESAR" / "Quarry Ledger Works" | Dibangun sebagai view kedua di file yang sama; foto diganti placeholder berlabel dengan kutipan kaos verbatim | Tidak |
| 15 | Homepage | Cookie strip | Strip kecil di bawah: "Kami Menghargai Privasi Anda" ... "Kelola Cookie" / "Terima Semua Cookie" | TIDAK dibangun — teks hanya di §12 spec | Tidak — banner/cookie tidak pernah di build |

## Yang tidak bisa direplika (dan kenapa)

- §8A 0/5 — semua baris BELUM, "tidak tercatat": tidak ada fill terminal di batch ini (transisi umum `0.2s`/`0.25s`/`0.3s` dan spinner `spinning 3s` + `swiper-preloader-spin 1s` adalah kandidat/terminal-only, tidak dipetakan) — build tanpa animasi durasi apa pun; TIDAK ADA stand-in untuk situs ini.
- Strip cookie kecil di bawah — teks hanya di §12 spec, tidak dibangun; strip menutupi baris footer paling bawah ("Quarry Ledger Works Indonesia berizin dan diawasi oleh Bank Indonesia. Quarry Ledger Works Pinjam oleh PT Mapan Global Reksa dan Quarry Ledger Works Later oleh PT Multifinance Anak Bangsa berizin dan diawasi oleh" — terpotong, JANGAN dilengkapi) dan baris copyright di bawahnya tidak terbaca — keduanya tidak dibangun.
- Gambar hero ponsel dan foto halaman kedua asli tidak bisa dipakai — build memakai placeholder berlabel.
- Isi kolom footer "Layanan & Produk", "Bantuan", "Tautan Terkait" — hanya judul kolom yang terbaca di screenshot — item di dalamnya tidak dibangun.
- Beberapa gambar logo partner dilaporkan gagal decode pada satu tampilan scroll (meskipun terbaca di screenshot) — build memakai daftar teks 21 nama logo.
