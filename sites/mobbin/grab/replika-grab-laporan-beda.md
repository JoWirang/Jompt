# Laporan Beda — PulsePlay West (iOS Homepage)

- **URL Mobbin:** https://pulseplaywest.example (browser menormalisasi ke https://pulseplaywest.example)
- **JENIS:** Layar aplikasi iOS — Homepage
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-08-mobbin (laporan-inspeksi-batch-08.md)

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Layar aplikasi | Jam status bar | TIDAK TERBACA | Area waktu status bar dibiarkan kosong (tanpa angka jam) | Observasi ulang dengan crop yang lebih besar | Medium |
| 2 | Layar aplikasi | Label sel keempat baris 2 grid layanan | TIDAK TERBACA | Sel keempat ditampilkan sebagai ikon placeholder tanpa label | Observasi ulang dengan crop yang lebih besar | Medium |
| 3 | Layar aplikasi | Teks script kecil di gambar banner UOB | TIDAK TERBACA | Tidak ditranskrip; gambar diganti blok placeholder biru tanpa teks script | Observasi ulang dengan crop yang lebih besar | Low |
| 4 | Layar aplikasi | Posisi vertikal baris Balance terhadap kartu "For you" | TIDAK bisa dipastikan dari dua crop | Urutan di build mengikuti urutan yang tercatat di laporan (heading "For you", lalu baris Balance, "Apply now", gambar UOB + caption, lalu tab bar) — dicatat sebagai teramati, bukan diasumsikan | Observasi ulang satu crop penuh untuk memastikan urutan | Medium |
| 5 | Layar aplikasi | Ukuran frame & elemen | Tidak diukur di laporan | Frame memakai ukuran perkiraan (lebar 390, rasio 390/844, sudut membulat) | Ukur dari capture | Low |
| 6 | Layar aplikasi | Durasi transisi / gerakan carousel | Tidak tercatat (tag "Carousel" di Mobbin mengacu pada pola layar, bukan gerakan yang teramati) | Build memakai nilai placeholder; tidak ada gerakan carousel yang dibangun | Verifikasi durasi saat observasi lanjutan | Low |
| 7 | Layar aplikasi | Ikon layanan, ikon tab bar, foto promo UOB | Ikon dan foto asli | Blok/glyph placeholder berwarna deskriptif (kotak warna dengan simbol teks; blok biru dengan logo "UOB") | Pakai aset gambar asli bila tersedia | Low |
| 8 | Layar aplikasi | Halaman di balik shortcut, link, dan kartu | Tidak dibuka saat observasi | Semua diberi data-dead, tidak menavigasi | Observasi halaman tujuan lalu bangun | Medium |

## Yang sudah sama

- Header hijau pucat: sapaan "Good evening" (ikon kecil mirip matahari/bulan) + nama bold "Ming Ling".
- Field pencarian putih full-width dengan placeholder "Search for services, food, or places".
- Grid layanan baris 1: "Transport" (mobil hijau), "Hotel" (gedung ungu gelap), "Express" (paket oranye/merah), "Mart" (tas belanja hijau).
- Grid layanan baris 2: "Food" (mangkuk oranye/merah), "Restaurants" (garpu/piring hijau), "More" (tiga titik/grid abu-abu) + sel keempat tanpa label.
- Divider tipis, heading "For you" + chevron ">" + sub "Check out what's happening for you".
- Baris ringkasan: "Balance" / "S$ 0.00", "Ride to" / "Home", "Use Points" / "4,291".
- Link "Apply now" dengan panah "→".
- Kartu promo UOB: gambar (orang di atas pelampung unicorn pelangi di laut) dengan logo "UOB" di kanan atas + "Enjoy over 44,000 miles when you sign up" + "Sponsored by UOB PRVI Miles Card".
- Tab bar bawah lima item: "Home" (aktif, hijau), "Activity", "Finance" (titik status merah kecil di kanan atas ikon), "Messages", "Account" + home indicator hitam.
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja tidak direplika.

## Yang BELUM TERAMATI

- Semua animasi (§8A: 0 terverifikasi, 5 belum teramati) — ketuk field pencarian, shortcut layanan, heading "For you", link "Apply now", dan item tab bar; semua durasi "tidak tercatat"; gerakan carousel tidak teramati.
- Jam status bar, label sel keempat grid, dan teks script kecil di gambar banner UOB.
- Posisi vertikal persis baris Balance terhadap kartu "For you".
- Tujuan shortcut layanan, heading "For you", link "Apply now", kartu promo UOB, item ringkasan, dan item tab bar.
- Ukuran persis frame ponsel dan tiap elemen.
