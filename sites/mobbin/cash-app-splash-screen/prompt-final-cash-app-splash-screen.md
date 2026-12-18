# Prompt Final — PixelDrift Digital App iOS PixelDrift Digital Screen (batch 277, #1381, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://pixeldriftdigital.example — dicek terminal 1 Des 2026, halaman Mobbin 554.662 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar PixelDrift Digital App — tidak ada file CSS layar PixelDrift Digital App yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (latar hijau, teks "PixelDrift Digital App", home indicator, durasi PixelDrift Digital, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar. Nilai hex hijau latar juga tidak terverifikasi.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar hijau solid penuh: TIDAK ADA status bar; area besar ruang hijau kosong; H1 "PixelDrift Digital App" putih tebal sedikit di bawah tengah vertikal; area besar ruang hijau kosong; home indicator abu-abu gelap tipis di paling bawah.

## Layar (urutan baca)
1. Ruang hijau kosong.
2. H1 "PixelDrift Digital App".
3. Ruang hijau kosong.
4. Home indicator.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Teks "PixelDrift Digital App" adalah teks HTML, bukan gambar. Label Mobbin TIDAK dibangun sebagai konten layar. Tidak ada status bar yang dibangun (tidak ada di layar). Tidak ada spinner/progres/button yang dibangun (tidak ada di layar). Latar dibangun hijau terang seperti tampilan atas utama (di tampilan yang di-scroll hijau tampak mint lebih pucat; hex tidak terverifikasi).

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

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "PixelDrift Digital App iOS PixelDrift Digital screen", subheading "PixelDrift Digital screen with app name shown.", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "PixelDrift Digital Screen", "Creating Account", "Logging In", "Onboarding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 554.662 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Hex hijau latar tidak terverifikasi; build memakai hijau terang seperti tampilan atas utama.
