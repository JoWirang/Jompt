# Prompt Final — Meridian Studio 27 iOS Date & Time (batch 265, #1323, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudio27.example — dicek terminal 1 Des 2026, halaman Mobbin 546.059 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Meridian Studio 27 — tidak ada file CSS layar Meridian Studio 27 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), spin 5s linear infinite, shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, heading, baris profil, blok detail, paragraf, tombol "Cancel subscription", transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman abu-abu muda.
- Layar: latar putih; status bar "9:41" hitam; header chevron "<" + "Subscription details" (H1) di tengah; baris profil (foto lingkaran + "agnezmo\s subscription" + "Recurring monthly payment"); blok detail lima pasang label/nilai (Status "Free trial", Date subscribed "December 22, 2025", Renewal price "$9.99/month", Next payment due "January 5, 2026", Payment method "In-app purchase"); paragraf otorisasi Meta ("Payments Terms" tautan biru); tombol biru "Cancel subscription"; tautan biru "Visit help center"; ruang putih kosong besar di bawah. Tidak ada home indicator.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. "Subscription details" (H1).
3. "agnezmo\s subscription" / "Recurring monthly payment".
4. "Status" / "Free trial" / "Date subscribed" / "December 22, 2025" / "Renewal price" / "$9.99/month" / "Next payment due" / "January 5, 2026" / "Payment method" / "In-app purchase".
5. "You have authorized Meta to charge you on a recurring basis, and the terms of each payment are governed by our Payments Terms. You can cancel and modify your subscription up to 24 hours before the next payment date."
6. "Cancel subscription" / "Visit help center".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Foto profil dibangun sebagai panel warna CSS. Label Mobbin TIDAK dibangun sebagai konten layar. H1: "Subscription details". Pemisah pada nama akun dibangun dengan entitas HTML `&#92;` (BUKAN backslash literal). Tidak ada date-picker/kalender/jam — hanya tanggal sebagai teks.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Subscription details" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Baris profil "agnezmo\s subscription" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Blok detail 5 pasang label/nilai (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Paragraf otorisasi Meta (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Cancel subscription" / tautan "Visit help center" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Meridian Studio 27 iOS Date & Time Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Date & Time", "Canceling Subscription", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 546.059 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar.
