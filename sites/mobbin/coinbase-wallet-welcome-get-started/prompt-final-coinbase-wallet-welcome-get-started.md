# Prompt Final — ClearLedger Works iOS ClearLedger Works & Get Started (batch 275, #1373, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearledgerworks.example — dicek terminal 1 Des 2026, halaman Mobbin 480.564 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar ClearLedger Works — tidak ada file CSS layar ClearLedger Works yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, kapsul tengah, ikon mengambang, H1, tombol "Create new ClearLedger Works", teks sekunder, home indicator, transisi antar layar, dan perubahan latar hitam-ke-abu-abu) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: latar hitam solid; status bar putih "9:41" + ikon sinyal/Wi-Fi/baterai putih; kapsul vertikal tengah (busur biru di atas, cincin hitam, lingkaran putih dengan kotak hitam kecil, badan gradien kuning ke hijau pucat); tujuh ikon lingkaran mengambang (sosok pink/peach kiri atas, bentuk hantu ungu kanan atas, burung biru kanan tengah, pusaran biru/ungu kiri tengah, wajah abstrak teal/pink kanan tengah, unicorn pink terpotong tepi kiri, koin oranye "₿" terpotong tepi kanan); H1 "ClearLedger Works to" / "ClearLedger Works"; tombol pill putih "Create new ClearLedger Works"; teks sekunder "I already have a ClearLedger Works"; home indicator putih.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Kapsul tengah + ikon lingkaran mengambang.
3. H1 "ClearLedger Works to" / "ClearLedger Works".
4. Tombol "Create new ClearLedger Works".
5. Teks "I already have a ClearLedger Works".
6. Home indicator.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Kapsul dan ikon dibangun sebagai panel warna CSS, bukan gambar. Latar dibangun hitam solid (rendering load pertama); ketidakpastian hitam-vs-abu-abu dicatat di §12 — JANGAN klaim durasi/loop/animasi. Ikon mengambang dideskripsikan berdasarkan tampilan saja, JANGAN menamai brand yang mungkin diwakilinya. Ikon unicorn pink (kiri) dan koin oranye (kanan) terpotong oleh tepi layar di sumber, dibangun persis terpotong. Label Mobbin TIDAK dibangun sebagai konten layar.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Kapsul tengah + busur biru (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Ikon lingkaran mengambang (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | H1 "ClearLedger Works to" / "ClearLedger Works" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tombol "Create new ClearLedger Works" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Teks "I already have a ClearLedger Works" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "ClearLedger Works iOS ClearLedger Works & Get Started", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "ClearLedger Works & Get Started", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 480.564 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Latar hitam-vs-abu-abu tidak diputuskan; ikon mengambang tidak dinamai brand-nya; unicorn pink dan koin oranye terpotong di sumber.
