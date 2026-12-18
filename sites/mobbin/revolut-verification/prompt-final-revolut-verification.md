# Prompt Final — Northbound 19 iOS Northbound 19 (batch 275, #1375, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northbound19.example — dicek terminal 1 Des 2026, halaman Mobbin 518.766 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Northbound 19 — tidak ada file CSS layar Northbound 19 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, header, oval putus-putus, kartu "Too dark", home indicator, transisi antar layar, dan perubahan latar hitam-ke-abu-abu) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: latar hitam solid; status bar putih "9:41" + ikon sinyal/Wi-Fi/baterai putih; header "←" putih + H1 "Take a quick photo" + "?" dalam lingkaran putih kecil; oval putus-putus vertikal besar KOSONG; kartu gelap tembus pandang "Too dark" + "Find a bright spot and avoid shadows" / "on your face"; ruang hitam polos; home indicator putih tipis.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Header "←" + H1 "Take a quick photo" + "?".
3. Oval putus-putus kosong.
4. Kartu "Too dark".
5. Home indicator.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Oval dan kartu dibangun sebagai panel warna CSS. Latar dibangun hitam solid (rendering load pertama); ketidakpastian hitam-vs-abu-abu dicatat di §12. Oval KOSONG — tidak ada wajah/foto/pratinjau/teks di dalamnya. Panah mouse-pointer TIDAK dibangun (kursor browser). Label Mobbin TIDAK dibangun sebagai konten layar.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header "←" + H1 "Take a quick photo" + "?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Oval putus-putus kosong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kartu "Too dark" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Teks kartu "Find a bright spot and avoid shadows on your face" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Ruang hitam kosong di bawah kartu (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Northbound 19 iOS Northbound 19", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Northbound 19", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 518.766 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Latar hitam-vs-abu-abu tidak diputuskan; oval kosong; mouse-pointer tidak dibangun.
