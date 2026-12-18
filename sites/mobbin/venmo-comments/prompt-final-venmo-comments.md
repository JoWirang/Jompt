# Prompt Final — Velora 643 iOS Velora 643 (batch 277, #1384, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://velora643.example — dicek terminal 1 Des 2026, halaman Mobbin 489.567 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Velora 643 — tidak ada file CSS layar Velora 643 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, entri pembayaran, entri komentar, kolom "Add a comment", transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Status bar "9:41"; chevron kembali "‹"; entri pembayaran (avatar biru "A" + siluet abu-abu, "You paid" + bar redaksi + "for Here's your 10 cents" + "June 21, 2026 · 10:05 PM"); entri komentar (avatar biru "A", "You" / "Hope you enjoyed it!" / "6s"); ruang putih kosong besar; kolom pill "Add a comment". TIDAK ADA H1. TIDAK ADA home indicator.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Chevron kembali "‹".
3. Entri pembayaran: "You paid" + bar redaksi abu-abu.
4. "for Here's your 10 cents".
5. "June 21, 2026 · 10:05 PM".
6. Entri komentar: "You" / "Hope you enjoyed it!" / "6s".
7. Ruang putih kosong.
8. Kolom "Add a comment".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Avatar dibangun sebagai panel CSS, bukan gambar. Label Mobbin TIDAK dibangun sebagai konten layar. TIDAK ADA `<h1>` yang dibangun (layar tidak punya heading). Nama penerima TIDAK ditebak — dibangun sebagai bar redaksi abu-abu. Tidak ada tombol kirim yang dibangun (tidak ada di layar). Tidak ada home indicator yang dibangun (tidak ada di layar).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Entri pembayaran "You paid" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Entri komentar "Hope you enjoyed it!" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Ruang putih kosong tengah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Kolom "Add a comment" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Avatar "A" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tidak ada heading di layar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Velora 643 iOS Velora 643 Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", tag "Velora 643", "Date & Time", "Avatar", "Commenting & Replying", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 489.567 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Nama penerima di-redaksi di sumber (bar abu-abu, tidak ditebak); layar tidak punya H1.
