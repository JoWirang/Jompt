# Prompt Final — Halcyon Co 56 iOS Halcyon Co 56 Screen (batch 276, #1379, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyonco56.example — dicek terminal 1 Des 2026, halaman Mobbin 572.885 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Halcyon Co 56 — tidak ada file CSS layar Halcyon Co 56 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, wordmark, home indicator, durasi Halcyon Co 56, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar putih polos: status bar hitam "9:41" + ikon sinyal/Wi-Fi/baterai; area besar ruang putih kosong; wordmark H1 "Halcyon Co 56" hitam tebal tepat di bawah tengah vertikal; area besar ruang putih kosong; home indicator abu-abu muda tipis di paling bawah.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Ruang putih kosong.
3. H1 "Halcyon Co 56".
4. Ruang putih kosong.
5. Home indicator.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Wordmark adalah teks HTML, bukan gambar. Label Mobbin TIDAK dibangun sebagai konten layar. Tidak ada spinner/progres/button yang dibangun (tidak ada di layar). Wordmark dibangun hitam seperti tampilan atas utama (di satu tampilan yang di-scroll tampak abu-abu lebih muda).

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

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Halcyon Co 56 iOS Halcyon Co 56 screen", subheading "Halcyon Co 56 screen with the app logo.", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Halcyon Co 56 Screen", "Creating Account", "Logging In", "Onboarding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 572.885 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Wordmark tampak abu-abu lebih muda di satu tampilan yang di-scroll; build memakai hitam seperti tampilan atas utama.
