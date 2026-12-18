# Spesifikasi — PixelDrift Digital App iOS PixelDrift Digital Screen (batch 277, #1381, Mobbin)

- Mobbin: https://pixeldriftdigital.example
- Judul halaman Mobbin: "PixelDrift Digital App iOS PixelDrift Digital screen". Subheading Mobbin: "PixelDrift Digital screen with app name shown.". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi dengan sudut membulat, ditampilkan di tengah di latar halaman putih Mobbin. Seluruh layar ponsel hijau solid, atas ke bawah, tanpa gradien, pola, foto, atau ilustrasi. Teks "PixelDrift Digital App" adalah satu-satunya elemen fokus, di tengah secara horizontal, dengan sebagian besar layar dibiarkan sebagai ruang hijau kosong di atas dan di bawahnya. TIDAK ADA status bar sama sekali.

## §2 Header & footer
- Status bar: TIDAK ADA. Tidak ada waktu, tidak ada ikon sinyal, Wi-Fi, atau baterai, dan tidak ada notch atau Dynamic Island — hijau polos tanpa gangguan dari sudut atas membulat ke bawah, sebagaimana dikonfirmasi crop 2x dari atas ponsel.
- Tidak ada tab bar, navigation bar, tombol kembali, tombol apa pun, kolom pencarian, spinner loading atau indikator progres, ikon aplikasi, logo "$", tagline, headline, teks body, harga, persentase, tanggal, username, saldo, atau teks lain selain "PixelDrift Digital App".
- Home indicator: ADA. Bar horizontal abu-abu gelap tipis, di tengah, berada tepat di atas sudut bawah membulat ponsel. Dikonfirmasi dalam tampilan penuh yang di-scroll dan crop 2x dari bawah gambar ponsel.

## §3 Bagian layar
- Ruang hijau kosong atas (besar).
- Satu teks, di tengah secara horizontal dan diposisikan sedikit di bawah tengah vertikal ponsel, dalam huruf sans-serif putih tebal, bertuliskan persis "PixelDrift Digital App" (huruf "C" dan "A" kapital, sisanya huruf kecil).
- Ruang hijau kosong bawah (besar).
- Di paling bawah, home indicator.

## §4 Heading & teks (urutan baca, semua SEEN)
- H1: "PixelDrift Digital App" (satu-satunya teks di layar; tidak ada status bar, jadi tidak ada waktu "9:41").

## §5 Formulir
- Tidak ada formulir.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Latar hijau solid (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Ruang hijau kosong atas (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Teks H1 "PixelDrift Digital App" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Ruang hijau kosong bawah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tidak ada status bar di layar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tidak ada animasi PixelDrift Digital yang teramati (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (teks "PixelDrift Digital App" adalah teks HTML, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "PixelDrift Digital App iOS PixelDrift Digital screen", subheading "PixelDrift Digital screen with app name shown.", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "PixelDrift Digital Screen", "Creating Account", "Logging In", "Onboarding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (554.662 byte) — CSS-nya milik Mobbin, bukan layar PixelDrift Digital App, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Warna hijau latar: nilai hex persis TIDAK terverifikasi — gambar yang sama dirender hijau jenuh terang di screenshot pertama dan hijau mint yang lebih pucat di screenshot yang di-scroll belakangan. Build memakai hijau terang seperti tampilan atas utama; penyebab perbedaan tampilan tidak terverifikasi.
- Tidak adanya status bar dan konten lain adalah ketidakadaan di file sumber Mobbin itu sendiri, bukan potongan viewport: crop atas 2x menunjukkan hijau berjalan sampai tepi atas, dan crop bawah 2x plus tampilan penuh yang di-scroll menunjukkan hijau berjalan sampai tepi bawah selain bar home-indicator.
- Judul layar / label alt gambar untuk kartu carousel 3 (Liven) dan 4 (Afterpay) tidak bisa diverifikasi dari teks halaman yang bisa diakses; tidak dikarang.
- Perilaku persis pill mengambang "See similar" setelah scroll tidak terverifikasi (terlihat tumpang tindih dengan ponsel di viewport pertama, tidak terlihat di tampilan yang di-scroll belakangan).
