# PROMPT FINAL — Nori Pantry Plus

Buat replika 1:1 situs Nori Pantry Plus (https://noripantryplus.example → https://noripantryplus.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Video hero (hero-video) | Load | Video ada di hero dan presumably dimaksudkan bergerak, tetapi tidak ada gerakan antar frame yang bisa dikonfirmasi dari screenshot diam; frame hero yang terlihat tidak berubah antara load pertama dan reload | 1 elemen video-js di HTML mentah (loop, muted, playsinline); durasi tidak tercatat | BELUM terverifikasi |
| 2 | Sticky header + announcement bar | Scroll | Announcement bar dan header/nav tetap menempel di atas viewport saat konten di-scroll ke bawah | position:sticky (terverifikasi di CSS) | Terverifikasi |
| 3 | Cookie dialog muncul | Load | Dialog muncul segera saat load, tetap di tengah dengan halaman redup di belakangnya, sepanjang scroll dan setelah reload | tidak tercatat | Terverifikasi |
| 4 | Carousel produk (The Latest / Worth Unwrapping / Soft Signatures) | Klik | Carousel horizontal dengan tombol panah; tidak ada rotasi atau geser otomatis yang teramati — tidak bergerak sendiri selama observasi | tidak tercatat | BELUM terverifikasi |
| 5 | Fade-in / fade-out | Load | Fade masuk dan keluar dengan jeda (3s / 3,1s / 7,9s / 8s di CSS); tidak ada frame fade yang tertangkap di screenshot | 1s, cubic-bezier(.4,0,.6,1) | BELUM terverifikasi |
| 6 | Slide-in (slideIn) | Load | Geser masuk; tidak teramati di browser | 0,24s, cubic-bezier(.44,0,1,1) | BELUM terverifikasi |
| 7 | Flash (flash) | Load | Kilat singkat, 3 kali; tidak teramati di browser | 0,15s, ease-out, 3x | BELUM terverifikasi |
| 8 | Underline (underline) | Hover | Garis bawah muncul; hover tidak diuji di browser | 0,24s, cubic-bezier(.44,0,1,1) | BELUM terverifikasi |
| 9 | Loader / spinner | Load | Tidak ada spinner atau pesan loading yang terlihat di load mana pun | tidak ada spinner yang terlihat; 1 penyebutan "spinner" di HTML mentah | TIDAK ada |
| 10 | Transisi umum (hover/fokus) | Hover | Token transisi ada di CSS; hover tidak diuji di browser | 280ms (s) / 360ms (m/l/xl), ease-in-out | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 7 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://noripantryplus.example (region selector, 177.528 byte, CSS 3 file, 122.935 karakter) dan https://noripantryplus.example (halaman yang teramati di browser, 1.134.464 byte, CSS 7 file, total 157.788 karakter) — dicek terminal 28 Nov 2026.
- Font: BurberrySansSerif, BurberrySerif, BurberryStyreneB-Medium, Noto Serif JP / KR / SC Subset.
- Warna token: #171717, #005fcc, #ffffff, #000000, #666666, #f6f6f6, #b3b3b3, #dedede.
- Prompt box / elemen utama: tidak tercatat — tidak ada prompt box / form utama di homepage. Elemen utama: H1 titleS font-size 2rem (32px) / 2,4rem (38,4px) desktop, serif, line-height 2,4rem / 2,8rem, warna #fff di hero; header/nav sticky (position:sticky 6x, position:fixed 7x di CSS).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Fade-in / fade-out | 1s | cubic-bezier(.4,0,.6,1) | CSS |
  | Slide (keyframes slide) | 1s | cubic-bezier(.4,0,.6,1) | CSS |
  | Slide-in (slideIn) | 0,24s | cubic-bezier(.44,0,1,1) | CSS |
  | Flash (flash) | 0,15s | ease-out, 3x | CSS |
  | Underline (underline) | 0,24s | cubic-bezier(.44,0,1,1) | CSS |
  | Transisi umum | 280ms (s) / 360ms (m/l/xl) | ease-in-out | CSS |
- Layout & mobile: breakpoint min-width 1024 / 1366 / 1440 / 1920px, max-width 1023,98px; radius tersering 50%, lalu 24px, 27,5px, 10px; prefers-reduced-motion 1 aturan.
- Yang BELUM TERAMATI: durasi video hero (tidak ada di CSS); durasi masuk dialog cookie (tidak ada di CSS); teks "Your Cookie Preferences" tidak ada di HTML mentah noripantryplus.example (dialog dirender script consent); 1 penyebutan "spinner" di HTML mentah tanpa spinner yang terlihat; H1 kedua di HTML mentah noripantryplus.example adalah "Celebrate the Season in Nori Pantry Plus" (serta H1 lain "Classic Layers" dan "The Latest") — berbeda dari laporan observasi ("Celebrate the season with us"), menunggu verifikasi Moy; H1 sub-page 404 (hanya CSS homepage yang diambil); 1 elemen video-js di HTML mentah Nori Pantry Plus (loop, muted, playsinline) tetapi tidak bisa memutar media di browser observasi.

## GENERATION PROMPT

Bangun replika Nori Pantry Plus dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
