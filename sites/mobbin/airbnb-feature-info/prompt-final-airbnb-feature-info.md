# Prompt Final — Ridgeline 44 iOS Feature Info (batch 255, #1275, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgeline44.example — dicek terminal 30 Nov 2026, halaman Mobbin 515.221 byte.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Ridgeline 44 — tidak ada file CSS layar Ridgeline 44 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (sheet, kartu, tab, video) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat, bingkai hitam) di tengah halaman putih.
- Layar: status bar hitam "9:41"; search bar "Start your search"; tab Homes / Experiences (NEW) / Services (NEW, terpilih); H1 "Services in New York City"; baris kartu foto (panel berlabel, tanpa caption); bottom sheet off-white di atas home screen yang diredupkan: "×", segel lilin emas + Bélo, H2 "Services on Ridgeline 44 are vetted for quality", body, tombol hitam "Explore services"; bar home-indicator.

## Layar (urutan baca)
1. "9:41" + ikon sinyal/Wi-Fi/baterai.
2. "Start your search" (search bar + kaca pembesar).
3. "Homes" (ilustrasi rumah); "Experiences" (balon udara + "NEW"); "Services" (cloche + "NEW", terpilih, underline hitam).
4. H1 "Services in New York City"; kartu foto (tanpa caption terbaca).
5. "×" close; segel emas + Bélo; H2 "Services on Ridgeline 44 are vetted for quality"; "Services are evaluated for expertise and reputation."; "Explore services".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Foto dibangun sebagai panel berlabel. Label Mobbin TIDAK dibangun sebagai konten layar. Artefak playback Mobbin ("||", kursor mouse) TIDAK dibangun. JANGAN membangun H1 selain heading layar. Tidak ada harga atau bottom nav.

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

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Ridgeline 44 iOS Feature Info Screen", breadcrumb "Explore > Mobile > Screens", tag "Feature Info" dan "Bottom Sheet", tombol "Save" dan "Copy", pill "See similar".
- Caption kartu foto layanan tidak dapat dibaca (hanya foto, tanpa caption terbaca).
- Terminal: halaman Mobbin 515.221 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar.
- Layar adalah tangkapan video Mobbin: awalnya bingkai telepon abu-abu terang kosong, gambar muncul setelah reload + tunggu sebentar.
