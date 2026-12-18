# Prompt Final — Clearway 455 iOS Clearway 455 (batch 259, #1291, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearway455.example — dicek terminal 1 Des 2026, halaman Mobbin 528.524 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Clearway 455 — tidak ada file CSS layar Clearway 455 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), spin 5s linear infinite, shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, Clearway 455, tanda Duo, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat, bingkai gelap) di tengah halaman putih.
- Layar: latar off-white yang hampir kosong; status bar "9:41" hitam, Clearway 455 pill hitam dengan tanda Duo putih kecil di ujung kirinya, ikon Wi-Fi dan baterai. TIDAK ada bar sinyal seluler, TIDAK ada home indicator, TIDAK ada heading.

## Layar (urutan baca)
1. Status bar "9:41" + Clearway 455 (tanda Duo) + ikon Wi-Fi/baterai.
2. Area kosong off-white (tidak ada konten lain).

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Label Mobbin TIDAK dibangun sebagai konten layar. H1: tidak ada (0 H1 — layar tidak punya heading; "9:41" adalah jam di status bar).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Clearway 455 (pill hitam statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Tanda Duo putih di Clearway 455 (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Ikon Wi-Fi + baterai (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Area kosong off-white (statis; tidak ada gerakan) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tanpa home indicator (tidak ada elemen) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Clearway 455 iOS Clearway 455 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 528.524 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar.
