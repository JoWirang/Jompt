# Laporan Beda — PixelDrift Group (iOS Signup)

- **URL Mobbin:** https://pixeldriftgroup.example
- **JENIS:** Layar aplikasi iOS — signup, membuat akun baru (email, password, mobile number)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-06-mobbin (laporan-inspeksi-batch-06.md)

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Layar aplikasi | Field "Mobile number" — bendera AS | Bendera kecil Amerika Serikat di kiri dalam field | Blok placeholder bergaris (merah-putih dengan kotak biru) | Ganti placeholder dengan gambar bendera | Low |
| 2 | Layar aplikasi | Bar kekuatan password | Bar hijau terang sekitar sembilan persepuluh lebar field | Bar hijau terang dengan lebar perkiraan ~90% | Ukur lebar bar dari capture | Low |
| 3 | Layar aplikasi | Ukuran frame & elemen | Tidak diukur di laporan | Frame memakai ukuran perkiraan (lebar 390, rasio 390/844, sudut membulat) | Ukur dari capture | Low |
| 4 | Layar aplikasi | Durasi transisi | Tidak tercatat | Build memakai nilai placeholder | Verifikasi durasi saat observasi lanjutan | Low |
| 5 | Layar aplikasi | Tujuan tombol "Continue" dan kontrol lain | Tidak terlihat di capture (tidak diklik) | Semua diberi data-dead, tidak menavigasi | Observasi alur lanjutan lalu bangun | Medium |

## Yang sudah sama

- Status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai.
- Panah kembali "←" di kiri atas, tanpa judul header di sampingnya.
- Heading "Create a new account" bold hitam rata kiri.
- Field "Email address" ("hello@pixeldriftgroup.example") putih dengan border abu-abu muda.
- Field "Password" terlihat kosong (tanpa titik atau karakter), dengan ikon mata di kanan dalam field.
- Bar kekuatan password hijau terang di bawah field password dengan kata "Great" abu-abu kecil di kanannya — keanehan field kosong + bar hampir penuh direplika apa adanya, tanpa titik password.
- Field "Mobile number" ("+1 (650) 213-7552") dengan bendera kecil Amerika Serikat dan chevron bawah di kiri dalam field.
- Gap kosong putih besar (sekitar 40% tinggi layar) antara field mobile number dan tombol.
- Tombol pill lebar penuh hijau terang "Continue" putih di paling bawah.
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja tidak direplika; tombol bundar putih melayang Mobbin yang sempat menutupi kata "Continue" juga tidak direplika.

## Yang BELUM TERAMATI

- Semua animasi (§8A: 0 terverifikasi, 5 belum teramati) — bar kekuatan password saat mengetik, umpan balik ketuk tombol "Continue", toggle tampil/sembunyi password, umpan balik ketuk panah kembali, perubahan state selector negara; semua durasi "tidak tercatat".
- Isi field password yang sebenarnya (field terlihat kosong tetapi bar kekuatan hampir penuh).
- Tujuan panah kembali, ikon mata, selector negara, dan tombol "Continue".
- Perilaku bar kekuatan password saat mengetik.
- Ukuran persis frame ponsel dan tiap elemen; lebar persis bar kekuatan password.
