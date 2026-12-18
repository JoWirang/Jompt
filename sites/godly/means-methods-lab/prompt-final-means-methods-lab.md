# PROMPT FINAL — means-methods-lab

Buat replika 1:1 situs means-methods-lab () berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Ticker Compare Desk berubah pasangan antar screenshot | Scroll | Ticker "THE COMPARE DESK TICKER" menampilkan pasangan perbandingan berbeda di posisi scroll berbeda — konsisten dengan ticker yang bergerak menyamping; pasangan yang terlihat antara lain "BEDROCK ROBOTICS VS TRIMBLE SITEWORKS" dan "TRIMBLE SITEWORKS VS DUSTY ROBOTICS" | ticker tk-run 80 detik linear infinite (terverifikasi di CSS) | Terverifikasi |
| 2 | Reload mempertahankan posisi scroll di area footer / Monthly Roundup | Load | Setelah reload, halaman tetap di area footer / Monthly Roundup, bukan kembali ke atas | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| 3 | Konten tidak berubah setelah reload | Load | Section, hitungan (347 / 16 / 1754 / 51 / 30), dan footer "REV: 2026-11-27" yang sama tampil setelah reload | Tidak ditiming | Terverifikasi |
| 4 | Kecepatan / timing ticker Compare Desk | Load | Ticker terlihat berubah antar screenshot, tetapi tidak ada timing atau durasi yang diukur | ticker tk-run 80 detik linear infinite (terverifikasi di CSS) | BELUM terverifikasi |
| 5 | Tombol "PAUSE THE COMPARE DESK TICKER" | Klik | Tombol pause ticker tidak diklik — perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Kontrol "SHOW EVERY ARTICLE 51" | Klik | Kontrol collapsed tidak diklik — daftar artikel lengkap tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Kontrol "SHOW ALL COMPARISONS 1754" | Klik | Kontrol collapsed tidak diklik — daftar perbandingan lengkap tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Kontrol "SHOW EVERY GUIDE 30" | Klik | Kontrol collapsed tidak diklik — daftar panduan lengkap tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Nav header, tombol hero, tautan footer | Klik | Semua nav link, tombol hero, dan tautan footer tidak diklik — tujuan dan perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Kontrol pencarian dan subscribe | Klik | Kontrol pencarian dan subscribe tidak diklik — perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada loader atau spinner yang terlihat saat load | 0 'loader' di HTML mentah | TIDAK ada |
| 12 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog atau pop-up yang terlihat | 0 'cookie' di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 7 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://syncharborplus.example — dicek terminal 27 Nov 2026, homepage 639.179 byte, CSS 2 file, total 117.200 karakter (b5f196b8051fa08f.css 107.264 + ea4d4ad1127d9e8f.css 9.936).
- Font: Barlow (sans), Barlow Condensed (display/H1), Caveat (hand), Roboto Mono (mono). File woff2 di /_next/static/media/.
- Warna token: graphite/fog (var --color-graphite / --color-fog), oranye #f15534, hijau #9fc3e0, #1f232633.
- Prompt box / elemen utama: form search `<form role="search" action="/search">` + form newsletter beehiiv. Header `<header class="relative z-40 bg-graphite text-fog">` — position:relative (BUKAN sticky/fixed). H1 `text-[clamp(2.3rem,9.4cqi,4.7rem)]` (36,8–75,2px), font Barlow Condensed.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Ticker Compare Desk | 80 detik | linear infinite | .tk-track animation tk-run 80s linear infinite (translate -50%) |
| Glint (kilau panel) | 2,2 detik (delay 0,4 detik) | ease-in-out (both) | animation glint 2.2s ease-in-out .4s both |
| Pen-draw (garis pensil) | 1 detik (delay 0,6 detik) | cubic-bezier(.5,.1,.3,1) (backwards) | animation pen-draw 1s cubic-bezier(.5,.1,.3,1) .6s backwards |
| Transisi default | 150ms | — | --default-transition-duration:.15s |
| Transisi umum | 0,1 / 0,12 / 0,15 detik | ease-out | transform .15s ease-out; transform .12s ease-out |
- Layout & mobile: container max-width 1240px; grid 1 kolom HP / md:2 / lg:3; breakpoint 40rem / 48rem / 64rem / 80rem / 96rem (+480px).
- Yang BELUM TERAMATI: glint dipakai elemen ::before (kilau) dan pen-draw pada garis pensil panel clipboard — keduanya tidak dipetakan ke §8A karena tidak ada baris §8A untuk elemen itu; 0 <video>, 0 'cookie', 0 'loader', 0 <dialog> di HTML mentah; tidak ada elemen sticky di HTML mentah (header relative); sub-page tidak diinspeksi terminal (hanya homepage).
