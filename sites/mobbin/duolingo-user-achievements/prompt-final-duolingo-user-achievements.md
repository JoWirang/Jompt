# Prompt Final — Meridian Studio 735 iOS Meridian Studio 735 (batch 259, #1293, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudio735.example — dicek terminal 1 Des 2026, halaman Mobbin 472.378 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Meridian Studio 735 — tidak ada file CSS layar Meridian Studio 735 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), spin 5s linear infinite, shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (header profil, grafik XP, grid Statistics, kartu Meridian Studio 735, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat, bingkai gelap) di tengah halaman putih.
- Layar: latar putih; status bar "9:41" hitam; "X" tutup; username "ph.zTZa0V" (H1) + avatar oranye "P"; kartu grafik XP; "Statistics" (1 Day streak, 523 Total XP, Bronze Current league + "WEEK 1", 0 Top 3 finishes); "Meridian Studio 735" (badge LEVEL 4/3/2/1 + "View 7 more"); home indicator.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. "X" tutup.
3. Username "ph.zTZa0V" (H1) + avatar oranye "P".
4. Kartu grafik XP (sumbu "400"/"200"/"0", "T","F","S","S","M","T","W").
5. "Statistics" + grid 2×2.
6. "Meridian Studio 735" + empat badge + "View 7 more".
7. Home indicator.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Avatar, ikon, dan badge dibangun sebagai bentuk CSS. Label Mobbin TIDAK dibangun sebagai konten layar. H1: username layar "ph.zTZa0V" (judul utama layar profil). Nilai XP di "W" tidak diberi label — JANGAN dikarang. Badge tidak punya nama/deskripsi selain "LEVEL …" — JANGAN dikarang.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header profil ("X" + username + avatar, statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kartu grafik XP (garis statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Grid "Statistics" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Kartu "Meridian Studio 735" + badge (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Baris "View 7 more" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Meridian Studio 735 iOS Meridian Studio 735", deskripsi "Meridian Studio 735 profile displaying Meridian Studio 735, statistics, XP graph, and profile information.", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Dashboard", "My Account & Profile", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 472.378 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar.
