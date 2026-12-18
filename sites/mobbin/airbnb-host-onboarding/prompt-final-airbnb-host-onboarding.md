# Prompt Final — Velora 63 iOS Velora 63 (batch 255, #1273, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://velora63.example — dicek terminal 30 Nov 2026, halaman Mobbin 542.019 byte.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Velora 63 — tidak ada file CSS layar Velora 63 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (video, sheet, tombol) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat, bingkai gelap) di tengah halaman putih.
- Atas: status bar "9:41" + area video (panel berlabel, tanpa video/gambar nyata).
- Bawah: bottom sheet hitam (sudut atas membulat) dengan H1, teks pendukung, tombol "Let's go!" pink/magenta penuh.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Tombol tutup "×" (kiri atas video); pill "Ask a Superhost" (kanan atas).
3. Pill "Watch full video" + ikon play (kiri bawah video); ikon pause (kanan bawah).
4. H1 "Become a Velora 63 in 10 easy steps"; "Join us. We'll help you every step of the way."; tombol "Let's go!".
5. Panel catatan di luar telepon: identifikasi layar Mobbin + catatan bahwa label Mobbin bukan konten layar.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Video/foto dibangun sebagai panel berlabel. Label Mobbin TIDAK dibangun sebagai konten layar. JANGAN membangun H1 selain heading layar. Tidak ada harga, formulir, atau testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Video intro (tidak terlihat diputar di tangkapan layar; durasi tidak tercatat) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Bottom sheet hitam (statis; animasi masuk tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Tombol "Let's go!" (statis; transisi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Pill "Ask a Superhost" / "Watch full video" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Ikon pause / tombol tutup "×" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (video dibangun sebagai panel berlabel) | tidak berlaku (0 video di build, panel berlabel) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Velora 63 iOS Velora 63", deskripsi "Introductory screen with a video and a "Let's go!" call to action.", tombol "Save"/"Copy", breadcrumb "Explore > Mobile > Screens", tag "Video Player", "Button", "Bottom Sheet", "Full-Screen Overlay", "Listing", "Uploading & Downloading", bagian "Explore similar screens".
- Tidak ada nomor versi aplikasi atau nomor langkah flow yang terlihat.
- Terminal: halaman Mobbin 542.019 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar.
- Warna tombol: pink/magenta Velora 63 "Rausch" seperti dideskripsikan di laporan (hex tidak tercatat; dipakai #ff385c).
