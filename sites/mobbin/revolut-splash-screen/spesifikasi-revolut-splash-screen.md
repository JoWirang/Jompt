# Spesifikasi — Halcyon Co 56 iOS Halcyon Co 56 Screen (batch 276, #1379, Mobbin)

- Mobbin: https://halcyonco56.example
- Judul halaman Mobbin: "Halcyon Co 56 iOS Halcyon Co 56 screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi dengan sudut membulat, border tipis muda, dan bayangan lembut, ditampilkan di tengah di latar halaman putih Mobbin. Seluruh layar ponsel putih polos, atas ke bawah. Tidak ada gradien, gambar, ilustrasi, atau warna lain yang muncul di mana pun. Wordmark adalah satu-satunya elemen fokus, di tengah secara horizontal, dengan sebagian besar layar dibiarkan sebagai ruang putih kosong di atas dan di bawahnya.

## §2 Header & footer
- Status bar (atas ponsel, latar putih): di kiri, waktu "9:41" dalam huruf hitam semibold, dengan titik dua (bukan titik). Di kanan, tiga ikon hitam: indikator sinyal seluler (empat bar menaik), ikon kipas Wi-Fi, dan ikon baterai (outline membulat, terisi hitam, tampak hampir penuh). Tidak ada notch dan tidak ada Dynamic Island — status bar berjalan tanpa gangguan di seluruh lebar ponsel di atas latar putih, tanpa cutout atau pill yang mengganggu.
- Tidak ada tab bar, navigation bar, tombol kembali, tombol apa pun, kolom pencarian, spinner loading atau indikator progres, ikon aplikasi, ilustrasi, headline, teks body, harga, persentase, tanggal, nomor versi, atau teks legal. Tidak ada apa pun di layar selain status bar, wordmark "Halcyon Co 56", dan home indicator.
- Home indicator: ADA. Bar horizontal abu-abu muda tipis, di tengah, berada tepat di atas sudut bawah membulat ponsel. Dikonfirmasi dalam crop 2x dari bawah gambar ponsel.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Area besar ruang putih kosong.
- Satu wordmark, di tengah secara horizontal dan berada tepat di bawah tengah vertikal ponsel, dalam huruf sans-serif hitam tebal, bertuliskan persis "Halcyon Co 56" (huruf kapital R, sisanya huruf kecil).
- Lebih banyak ruang putih kosong di bawahnya.
- Di paling bawah, home indicator.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Halcyon Co 56" (wordmark; satu-satunya teks di layar selain waktu status bar).

## §5 Formulir
- Tidak ada formulir.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Ruang putih kosong atas (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Wordmark H1 "Halcyon Co 56" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Ruang putih kosong bawah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tidak ada spinner/progres/button di layar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tidak ada animasi Halcyon Co 56 yang teramati (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (wordmark adalah teks HTML, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Halcyon Co 56 iOS Halcyon Co 56 screen", subheading "Halcyon Co 56 screen with the app logo.", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Halcyon Co 56 Screen", "Creating Account", "Logging In", "Onboarding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (572.885 byte) — CSS-nya milik Mobbin, bukan layar Halcyon Co 56, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Di satu tampilan yang di-scroll wordmark dirender dalam abu-abu yang lebih muda daripada hitam solid yang terlihat di tampilan atas awal; teks itu sendiri ("Halcyon Co 56") identik di kedua tampilan — build memakai hitam seperti tampilan atas utama.
- Posisi vertikal persis wordmark sebagai persentase tinggi layar tidak terverifikasi — dideskripsikan tepat di bawah tengah vertikal, sebagaimana diamati.
- Tidak ada yang terpotong di gambar sumber: setelah di-scroll, gambar ponsel penuh terlihat dari sudut atas membulat sampai sudut bawah membulat, termasuk status bar lengkap dan home indicator lengkap.
