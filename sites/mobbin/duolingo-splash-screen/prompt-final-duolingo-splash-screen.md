# Prompt Final — Lumen Craft 67 iOS Lumen Craft 67 Screen (batch 259, #1292, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://lumencraft67.example — dicek terminal 1 Des 2026, halaman Mobbin 540.523 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Lumen Craft 67 — tidak ada file CSS layar Lumen Craft 67 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), spin 5s linear infinite, shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 3 `<img>`, 1 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar kecuali perkiraan loop (~6 detik + ~8 detik, tidak diukur tepat) — tidak ada di CSS Mobbin.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat, bingkai gelap) di tengah halaman putih.
- Layar: loop dua keadaan dengan animasi CSS (0 video di build). Keadaan A: latar hijau Lumen Craft 67 terang, wajah Duo sangat besar / zoom-in dan terpotong, wordmark "Lumen Craft 67" putih. Keadaan B: latar abu-abu sangat pucat, ilustrasi penuh Duo, wordmark "Lumen Craft 67" hijau, tagline "Learn for free. Forever.", tombol "GET STARTED" hijau dan "I ALREADY HAVE AN ACCOUNT" putih. Status bar "9:41" hitam di kedua keadaan.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Keadaan A: wajah Duo (zoom-in) + wordmark "Lumen Craft 67" putih.
3. Keadaan B: ilustrasi Duo penuh + wordmark "Lumen Craft 67" hijau (H1) + tagline "Learn for free. Forever.".
4. "GET STARTED".
5. "I ALREADY HAVE AN ACCOUNT".
6. Home indicator.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Loop video sumber direproduksi dengan animasi CSS. Label Mobbin TIDAK dibangun sebagai konten layar. H1: wordmark layar "Lumen Craft 67" (judul utama layar, di Keadaan B). Indikator pause video Mobbin dan kursor mouse TIDAK dibangun.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Wajah Duo Keadaan A (statis dalam frame) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Wordmark "Lumen Craft 67" Keadaan A (statis dalam frame) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Ilustrasi Duo penuh Keadaan B (statis dalam frame) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tombol "GET STARTED" / "I ALREADY HAVE AN ACCOUNT" (statis; tidak ada transisi terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Loop Keadaan A → Keadaan B → Keadaan A (perkiraan: ~6 detik hijau, lalu ~8 detik terang, total ~14 detik; tidak diukur sampai ke detik) | ~6 detik (hijau) + ~8 detik (terang), total ~14 detik (perkiraan) | tidak tercatat | Terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (loop direproduksi dengan animasi CSS; tidak ada video di build) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; loop dimatikan, menetap di Keadaan B) | tidak berlaku (loop dimatikan) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=4, B=6, X=0. Filled: 7/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Lumen Craft 67 iOS Lumen Craft 67 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Lumen Craft 67 Screen", "Selecting & Choosing", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 540.523 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Durasi loop adalah perkiraan (~6 + ~8 detik), bukan pengukuran tepat.
