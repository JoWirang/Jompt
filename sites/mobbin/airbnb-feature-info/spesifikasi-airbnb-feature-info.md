# Spesifikasi — Ridgeline 44 iOS Feature Info (batch 255, #1275, Mobbin)

- Mobbin: https://ridgeline44.example → https://ridgeline44.example
- Judul halaman Mobbin: "Ridgeline 44 iOS Feature Info Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Atas: status bar iPhone hitam dengan "9:41" di kiri dan ikon sinyal seluler, Wi-Fi, baterai di kanan. Di bawahnya search bar abu-abu terang "Start your search" membentang hampir selebar layar.
- Di bawah search bar: tiga tab kategori — "Homes", "Experiences", "Services" — sebaris, dengan "Services" terpilih.
- Di bawah tab: heading "Services in New York City" dan baris horizontal kartu foto persegi panjang membulat, sebagian terpotong di tepi kanan dan sebagian tertutup bottom sheet.
- Setengah bawah: bottom sheet besar dengan sudut atas membulat, di atas home screen yang diredupkan/dibuat keabuan di belakangnya. Di kanan atas sheet ada kontrol tutup "×" kecil. Di tengah sheet ada emblem segel lilin emas berisi simbol Ridgeline 44 "Bélo", diikuti heading, satu kalimat body, dan tombol hitam lebar penuh "Explore services" di dekat bawah.
- Paling bawah: bar indikator home iPhone hitam yang pendek, di tengah.

## §2 Header & footer
- Tidak ada header/footer aplikasi di layar ini (bottom nav tertutup sheet).

## §3 Hero & bagian layar
- Warna dominan hitam (bezel telepon, status bar, tombol, garis bawah tab terpilih), putih dan abu-abu terang (latar yang diredupkan, search bar, sheet), dan emas (emblem segel lilin).
- Sheet off-white / abu-abu hangat sangat pucat, teks heading hitam tebal, teks body hitam lebih kecil, tombol hitam solid dengan teks putih.
- Home screen latar dicuci abu-abu terang di belakang sheet, foto-fotonya redup. Kartu foto fotografis: satu menampilkan orang memegang kamera, satu lagi tangan di atas pakaian, satu lagi tangan memberi pijatan.
- Segel: segel lilin emas mengkilap bergaya emboss dengan simbol Ridgeline 44 di tengahnya. Gaya keseluruhan bersih dan minimal; sudut membulat pada search bar, kartu foto, sheet, dan tombol.

## §4 Heading & teks (urutan baca, semua SEEN)
- "9:41" — waktu status bar, kiri atas.
- "Start your search" — search bar membulat, ikon kaca pembesar.
- "Homes" — tab pertama, ilustrasi rumah kecil di atasnya.
- "Experiences" — tab kedua, ilustrasi balon udara panas + badge kecil "NEW".
- "Services" — tab ketiga, ilustrasi cloche/bel + badge kecil "NEW"; TERPILIH, garis bawah hitam.
- H1 "Services in New York City" — heading di bawah tab kategori.
- H2 "Services on Ridgeline 44 are vetted for quality" — heading di bottom sheet.
- "Services are evaluated for expertise and reputation." — teks body di bottom sheet.
- "Explore services" — label tombol hitam di bawah sheet.
- Tidak ada teks terbaca lain di layar. Kartu foto layanan hanya menampilkan foto, tanpa caption yang terbaca. Tidak ada navigasi/tab bar bawah (tertutup sheet).

## §5 Formulir
- Search bar "Start your search" (tidak diisi). Tidak ada formulir lain.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Bottom sheet (muncul di atas home screen; animasi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Kartu foto horizontal (baris bisa di-scroll; durasi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Tab "Services" terpilih (underline hitam, statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Search bar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Emblem segel emas (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Explore services" (statis; transisi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Video Mobbin (layar muncul setelah reload + tunggu sebentar; durasi tidak tercatat) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0 `<video>` di build (layar adalah tangkapan video Mobbin; tidak ada video yang dibangun). Iframe: 0. Gambar: 0 `<img>` (kartu foto dibangun sebagai panel berlabel + gradien).
- Tanda pause putih "||" di tepi tengah-atas sheet dan kursor mouse di atas "Experiences" adalah artefak playback Mobbin, BUKAN konten layar — tidak dibangun.

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Ridgeline 44 iOS Feature Info Screen", breadcrumb "Explore > Mobile > Screens", tag "Feature Info" dan "Bottom Sheet", tombol "Save" dan "Copy", pill "See similar".
- Caption kartu foto layanan tidak dapat dibaca karena kartu hanya menampilkan foto tanpa caption yang terbaca.
- Terminal: halaman Mobbin terdownload (515.221 byte) — CSS-nya milik Mobbin, bukan layar Ridgeline 44, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Layar disajikan di Mobbin sebagai tangkapan video: pertama muncul sebagai bingkai telepon abu-abu terang kosong, gambar muncul setelah reload + tunggu sebentar.
