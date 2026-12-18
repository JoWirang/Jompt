# Prompt Final — Solstice Works 23 iOS Solstice Works 23 & Solstice Works 23 (batch 275, #1371, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticeworks23.example — dicek terminal 1 Des 2026, halaman Mobbin 510.002 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Solstice Works 23 — tidak ada file CSS layar Solstice Works 23 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, panah kembali, H1, kolom input, tombol "Apply", bar saran keyboard, keyboard, home indicator, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: status bar putih "9:41" + ikon sinyal/Wi-Fi/baterai; panah kembali "←"; H1 "Add promo code"; label "Enter your code (optional)"; kolom input outline biru berisi "Solstice Works 23" + kursor; ruang putih kosong; tombol pill biru royal "Apply"; bar saran keyboard ""Solstice Works 23""; keyboard QWERTY penuh sebagai tombol span individu (baris 1 "Q W E R T Y U I O P", baris 2 "A S D F G H J K L", baris 3 shift + "Z X C V B N M" + delete, baris 4 "123" + emoji + "space" + "return", baris bawah globe + mikrofon); home indicator hitam di atas latar keyboard.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Panah kembali "←".
3. H1 "Add promo code".
4. Label "Enter your code (optional)" + input "Solstice Works 23".
5. Tombol "Apply".
6. Bar saran ""Solstice Works 23"" + keyboard QWERTY.
7. Home indicator.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Keyboard dibangun sebagai tombol `<span>` individu, bukan gambar. Label Mobbin TIDAK dibangun sebagai konten layar. "space", "return", dan "123" adalah label tombol, BUKAN durasi. TIDAK ADA tombol kedua selain "Apply".

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Panah kembali "←" + H1 "Add promo code" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Label "Enter your code (optional)" + kolom input "Solstice Works 23" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Tombol "Apply" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Bar saran keyboard ""Solstice Works 23"" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Keyboard QWERTY (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Baris bawah keyboard + home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Solstice Works 23 iOS Solstice Works 23 & Solstice Works 23 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Solstice Works 23 & Solstice Works 23", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 510.002 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Keyboard dibangun sebagai span individu; "space"/"return"/"123" adalah label tombol, bukan durasi.
