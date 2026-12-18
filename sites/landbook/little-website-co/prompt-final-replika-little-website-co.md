Bangun ulang Kern & Measure Collective agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header fixed di bawah viewport | Load / Scroll | TIDAK ADA header atas. Header situs menempel di bawah viewport dan tetap terlihat setiap saat, di atas halaman maupun selama scroll: "Kern & Measure Collective" kiri bawah dan "Menu" kanan bawah; tidak bergerak, tidak hilang, tidak berubah tampilan saat scroll | Tidak ditiming | Terverifikasi |
| 2 | Video hero abstrak merah gelap bergerak | Otomatis | Video abstrak merah gelap full-screen di hero; citranya tampak berbeda antar screenshot yang diambil di momen berbeda — video BERPUTAR; durasi TIDAK terukur | 0 <video> di HTML mentah; tombol 'Pause video' ada; script Halftone dimuat (visual hero kemungkinan canvas/WebGL via JS) | Terverifikasi |
| 3 | Hover outline merah pada kartu Recent work | Hover | Kartu tengah ("A specialist agency, repositioned") menampilkan outline/border merah di satu screenshot saat kursor di atasnya; hover TIDAK diuji sengaja — hanya keadaan yang terlihat | outline (border 1px var(--accent)) opacity .3s ease; gambar scale 1.04, transform 1.2s cubic-bezier(.2,.6,.2,1) | Terverifikasi |
| 4 | Foto Nicola dan Sunny tidak ter-render di /about | Load | Area foto Nicola ("All things content") dan Sunny ("Dog things") tetap berupa persegi kosong abu-abu gelap/hampir hitam di screenshot bahkan setelah scroll ke bawah; apakah loading gagal atau citra sangat gelap TIDAK bisa diverifikasi | Tidak ditiming | Terverifikasi |
| 5 | Carousel Testimonials (Page 1 of 2) | Klik / Swipe | Carousel swipe horizontal dengan instruksi "Swipe, or use the arrow keys, to move between slides." dan tombol "Page 1 of 2" / "Page 2 of 2"; halaman 2 TIDAK diklik — teks lengkap kartu keempat (Dominic Scott) TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Carousel Recent work (swipe) | Klik / Swipe | Daftar case study horizontal dengan instruksi swipe yang sama; TIDAK ADA sliding yang dilakukan | Tidak ditiming | BELUM terverifikasi |
| 7 | Dialog "Menu" terbuka | Klik | Tombol "Menu" di header bawah tampil collapsed (dialog popup di struktur halaman); TIDAK diklik — isi dialog TIDAK terverifikasi | clip-path .5s cubic-bezier(.65,0,.35,1) delay .275s (dialog Menu, PageLayout.css) | BELUM terverifikasi |
| 8 | Loader sebelum first paint | Load | TIDAK ADA loader yang teramati di homepage maupun kelima path; apakah loader sempat berkedip sebelum screenshot pertama TIDAK bisa diverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Dialog cookie / banner persetujuan | Load | Tidak ada loader dan tidak ada dialog cookie yang teramati di homepage maupun kelima path; TIDAK ADA teks banner cookie yang bisa dikutip | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 4 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kernmeasurecollective.example — dicek terminal 27 Nov 2026, homepage 85.933 byte, CSS 2 file (PageLayout.css 12.967 karakter + Section.css 15.894 karakter = 28.861 karakter) + 3 blok <style> inline (4.378 karakter), total 33.239 karakter.
- Font: Geist (base, --font-base) + Saans (heading, --font-heading); woff2 GeistVariable, SaansMedium.
- Warna token: #111, #fff, #f3f3f3, aksen merah #f9290e.
- Prompt box / elemen utama: tidak ada form prompt; header bawah .site-header (fixed, bottom:0).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Dialog Menu | clip-path .5s, delay .275s | cubic-bezier(.65,0,.35,1) | PageLayout.css, --nav-wipe .5s, --nav-item-gap .275s |
  | Hover kartu Recent work (outline) | outline opacity .3s | ease | Section.css, .case-study-card:after (border 1px var(--accent)) |
  | Hover kartu Recent work (gambar) | transform 1.2s, filter .3s (scale 1.04 + grayscale) | cubic-bezier(.2,.6,.2,1) / ease | Section.css, .case-study-card__image |
  | Hover/tombol umum | background-color .3s, color .3s, opacity .3s | ease | PageLayout.css + Section.css |
  | View transition Astro | animation:none!important | — | PageLayout.css, ::view-transition-* |
- Layout & mobile: H1 clamp(2.8rem, 4.5cqi, 4.5rem) ≈ 44,8–72px Saans, opacity:0 (di-reveal JS); header bawah position:fixed;bottom:0, tanpa transisi; breakpoint 700/1000px; prefers-reduced-motion ada.
- Yang BELUM TERAMATI: durasi carousel Testimonials / Recent work (scroll-snap, tanpa durasi); durasi foto Nicola/Sunny (masalah render, bukan animasi); durasi loader (tidak ada aturan loader di CSS). 0 <video> di HTML mentah; tombol "Pause video" ada; script Halftone dimuat (visual hero kemungkinan canvas/WebGL via JS; 0 <canvas> di HTML mentah).
