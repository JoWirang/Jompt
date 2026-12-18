# Prompt Final — Arunika Nine Store iOS Help & Support (batch 277, #1382, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://arunikanine.example — dicek terminal 1 Des 2026, halaman Mobbin 529.258 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Arunika Nine Store — tidak ada file CSS layar Arunika Nine Store yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, heading, baris, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Status bar "9:41" di atas pita abu-abu muda; lembar putih: chevron kembali, H1 "Get Help", header bagian "Get help with a product you own.", baris "Arunika Nine Support" + panah "↗", header bagian "Get help buying or with an order.", baris "Call" + panah "↗", baris "Chat" + panah "↗", baris "View Orders" + chevron ">", pita abu-abu kosong di bawah. TIDAK ADA home indicator.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Chevron kembali "<".
3. H1 "Get Help".
4. Header bagian "Get help with a product you own."
5. Baris "Arunika Nine Support" / "Read helpful articles, contact an expert, or schedule repairs with Arunika Nine Support." / "↗".
6. Header bagian "Get help buying or with an order."
7. Baris "Call" / "Talk to an expert and get your questions answered." / "↗".
8. Baris "Chat" / "Text to get help directly from experts." / "↗".
9. Baris "View Orders" / "Access all your orders in the Account tab." / ">".
10. Pita abu-abu kosong.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Ikon baris dibangun sebagai panel CSS, bukan gambar. Label Mobbin TIDAK dibangun sebagai konten layar. Tidak ada home indicator yang dibangun (tidak ada di layar). Baris bawah dibangun hitam/abu-abu normal seperti tampilan atas utama (pucat saat scroll adalah efek fade viewport, bukan sumber).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading H1 "Get Help" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Header bagian (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Baris "Arunika Nine Support" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris "Call" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Baris "Chat" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Baris "View Orders" + pita abu-abu kosong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Arunika Nine Store iOS Help & Support Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Help & Support", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 529.258 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Baris bawah tampak pucat saat scroll (efek fade viewport); build memakai teks normal seperti tampilan atas utama.
