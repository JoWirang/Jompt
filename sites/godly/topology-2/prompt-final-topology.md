# PROMPT FINAL — Dispatch Press Digital

Buat replika 1:1 situs Dispatch Press Digital (https://dispatchpressdigital.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Sticky header | Scroll | Header tetap menempel di atas viewport saat homepage di-scroll ke bawah; konten di-scroll di bawahnya | tidak tercatat | Terverifikasi |
| 2 | Foto hero muncul (decoded) | Load | Foto hero diambil sampelnya saat masih loading ("1 pending") lalu didekode; tidak ada fade atau slide yang tertangkap di screenshot | tidak tercatat | BELUM terverifikasi |
| 3 | Scroll-reveal (fade/slide) | Scroll | Tidak ada section yang tertangkap mid-animation di screenshot mana pun; setiap section sudah sepenuhnya di tempat saat di-scroll ke view | tidak tercatat | BELUM terverifikasi |
| 4 | Loader / spinner | Load | Tidak ada loader, spinner, atau teks "loading" yang terlihat di load mana pun | 0 elemen loader/spinner di HTML mentah | TIDAK ada |
| 5 | Cookie dialog / pop-up | Load | Tidak ada dialog cookie, banner, atau pop-up yang muncul di halaman mana pun | 0 elemen cookie/dialog di HTML mentah | TIDAK ada |
| 6 | Video | Load | Tidak ada elemen video, tombol play, autoplay, muted, atau loop yang terlihat di halaman mana pun | 0 <video> di HTML mentah | TIDAK ada |
| 7 | Transisi umum (hover/fokus) | Hover | Token transisi ada di CSS; hover tidak diuji di browser | 0,1s / 0,2s / 0,25s / 0,3s | BELUM terverifikasi |
| 8 | Spin (Webflow) | Load | Keyframe spin ada di CSS Webflow (shared); elemen pemakai dan apakah berputar di halaman ini tidak teridentifikasi | 0,8s, linear infinite | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 1 gerakan. Belum teramati: 4 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://dispatchpressdigital.example — dicek terminal 28 Nov 2026, homepage 13.852 byte, CSS 1 file (Webflow shared), total 143.363 karakter.
- Font: Larsseit, Cambon demi (Georgia, sans-serif), Apercu mono pro, Open Sans, Helvetica Neue.
- Warna token: --topo-gray #d7dcdd; --blue-on-light #007aff; --blue-on-dark #0a84ff; #e4ebf3, #e8eced, #f5f7fa, #0c0d0d, #1a1b1f, #3898ec.
- Prompt box / elemen utama: tidak tercatat — tidak ada prompt box / form utama di homepage (0 <form> di HTML mentah). Elemen utama: H1 class .text-topo-gray.margin-bottom-24 font-size 55px / line-height 72px desktop, 40px / 58px, 24px / 35px mobile.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Spin (Webflow) | 0,8s | linear infinite | CSS |
  | Transisi umum | 0,1s / 0,2s / 0,25s / 0,3s | tidak tercatat | CSS |
- Layout & mobile: breakpoint max-width 479 / 767 / 991px, min-width 1440px; radius tidak tercatat di file CSS yang terambil; prefers-reduced-motion 0 aturan.
- Yang BELUM TERAMATI: easing transisi umum (tidak ada kata easing di CSS yang terambil); aturan position:sticky/fixed header (0x di CSS shared — file CSS khusus situs tidak ada di HTML); H1 di laporan ("Our fitting technology helps people get the perfect glasses.") TIDAK ADA di HTML mentah — HTML mentah berisi H1 "Improve vision clarity. Sell higher-value lenses. Deliver store-quality outcomes online." dan tidak berisi konten section laporan (Solutions, testimonial, statistik 14,000+, LEARN MORE/BOOK A DEMO) — konten yang teramati kemungkinan dirender via JS; menunggu verifikasi Moy; 0 <video> / 0 cookie / 0 loader / 0 spinner / 0 dialog di HTML mentah.

## GENERATION PROMPT

Bangun replika Dispatch Press Digital dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
