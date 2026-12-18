# Prompt Final — Kestrel Works 83 iOS Kestrel Works 83 (batch 283, #1412, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelworks83.example — dicek terminal 1 Des 2026, halaman Mobbin 488.163 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Kestrel Works 83 — tidak ada file CSS layar Kestrel Works 83 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spin 5s linear infinite, dot-loader-fade .75s infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: durasi/easing animasi layar (oval, banner, "×", wordmark) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- TIDAK ADA status bar (tidak ada waktu "9:41", tidak ada ikon); tanda "×" hitam kecil di kanan atas; oval vertikal hitam besar di tengah dengan garis luar ungu/magenta; banner ungu/magenta melintasi bagian atas oval dengan H1 "Move closer" (teks putih); dua tanda pill putih sangat samar di bawah oval (tanpa label); kata "Kestrel Works 83" hitam tebal di tengah di bawah oval; TIDAK ADA home indicator, TIDAK ADA tab bar.

## Layar (urutan baca)
1. "×" (kanan atas).
2. H1: "Move closer".
3. "Kestrel Works 83".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Oval dan banner dibangun sebagai bentuk CSS, bukan gambar. Label Mobbin TIDAK dibangun sebagai konten layar. "9:41" TIDAK dimasukkan ke build ini — waktu itu hanya muncul di thumbnail carousel, bukan di layar utama. Dua tanda pill samar dibangun sebagai bentuk samar tanpa label, BUKAN sebagai tombol. Maksud oval hitam TIDAK dijelaskan.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Tanda "×" kanan atas (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Oval hitam + banner "Move closer" / H1 (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Wordmark "Kestrel Works 83" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Dua tanda pill putih samar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Latar putih layar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tidak ada status bar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tidak ada home indicator / tab bar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Kestrel Works 83 iOS Kestrel Works 83 Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Kestrel Works 83", "Scanning".
- Terminal: halaman Mobbin 488.163 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Kartu carousel 13 (pliability) judulnya tidak terverifikasi; maksud oval hitam tidak bisa diverifikasi; dua tanda pill samar tidak teridentifikasi.
