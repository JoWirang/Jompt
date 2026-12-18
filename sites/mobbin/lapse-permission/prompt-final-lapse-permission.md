# Prompt Final — Alder Systems 644 iOS Alder Systems 644 (batch 270, #1350, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystems644.example — dicek terminal 1 Des 2026, halaman Mobbin 525.818 byte, CSS 5 file, total 216.117 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Alder Systems 644 — tidak ada file CSS layar Alder Systems 644 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, foto latar, pill, heading sheet, baris izin, footer, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: foto latar full-bleed (anjing cokelat-putih + stroberi merah di dahi, panel warna CSS) ~55% atas; status bar "9:41" di atas foto; "Help" kanan atas; pill "Taken on Alder Systems 644" di bawah foto; bottom sheet abu-abu sangat gelap ~45% bawah dengan heading kuning/emas "Review these permissions to get started" (H1), baris Camera + Contacts (masing-masing pill "Select"), pill "Why do you need this", footer "Flash photography, discretion advised", home indicator.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. "Help".
3. "Taken on Alder Systems 644".
4. "Review these permissions to get started" (H1).
5. "Camera" / "To capture your memories" / "Select".
6. "Contacts" / "So you can share snaps with friends" / "Select" / "Why do you need this".
7. "Flash photography, discretion advised".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Foto dibangun sebagai panel warna CSS. Label Mobbin TIDAK dibangun sebagai konten layar. H1: "Review these permissions to get started". Warna dibangun dari file sumber yang jelas (720×1680), bukan versi pudar di halaman Mobbin. Strip footer/watermark file Mobbin ("Alder Systems 644" + "curated by Mobbin") TIDAK dibangun. TIDAK ADA tombol "Continue"/"Allow"/"Deny"/"Next"/"Get started", navigation/tab bar bawah, panah kembali, tombol tutup (×), atau baris izin selain Camera dan Contacts.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" di atas foto (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Foto latar anjing + stroberi (statis, panel warna CSS) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Pill "Taken on Alder Systems 644" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Heading sheet "Review these permissions to get started" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris izin Camera + Contacts (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Baris footer "Flash photography, discretion advised" + home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Alder Systems 644 iOS Alder Systems 644 Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", tag "Alder Systems 644", "Photo", "Onboarding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 525.818 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Foto dibangun dari file sumber yang jelas; strip watermark Mobbin tidak dibangun; glyph ikon footer dibangun generik.
