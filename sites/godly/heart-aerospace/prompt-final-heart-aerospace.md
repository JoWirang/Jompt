# PROMPT FINAL — Solstice Works One

Buat replika 1:1 situs Solstice Works One (https://solsticeworksone.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Gambar ES-36 berubah antar tampilan saat scroll (top-down, front, side, ambient flight) | Scroll | Saat scroll, gambar ES-36 berubah antara tampilan top-down, front, side, dan ambient flight; heading "ES-36" yang sangat besar terlihat | pergantian gambar ES-36 digerakkan JS; tidak ada aturan animasi/transisi untuk elemen gambar di CSS | Terverifikasi |
| 2 | Gambar pending saat scroll, lalu decoded | Load | Beberapa screenshot melaporkan gambar HTML pending saat sampling, termasuk gambar besar ES-36 dan logo investor; di tampilan berikutnya gambar sudah ter-decode | tidak ada animasi pemuatan gambar di CSS (loading digerakkan browser, tanpa durasi di CSS) | Terverifikasi |
| 3 | Dialog cookie tetap di tengah viewport saat scroll dan setelah reload | Load | Dialog Cookiebot tetap menempel di tengah viewport di setiap posisi scroll homepage dan setelah reload | dialog Cookiebot diinjeksikan JS (consent.cookiebot.com); tidak ada aturan dialog cookie di CSS situs | Terverifikasi |
| 4 | Reload mengembalikan posisi scroll di bagian bawah halaman | Load | Setelah reload, halaman kembali di bagian bawah (strategic investors dan footer terlihat), bukan di atas | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| 5 | Tombol "PLAY VIDEO" / "Play video" | Klik | Tombol video hero dan figure tidak diklik — videonya tidak terverifikasi | video hero muted+loop+playsInline TANPA autoplay (data-autoplay="false"); video footer autoplay+loop+muted+playsInline | BELUM terverifikasi |
| 6 | Kontrol "Read article" / "Watch video" / "Read bio" di /about | Klik | Kontrol artikel, video, dan bio eksekutif/dewan di /about tidak diklik — tujuannya tidak terverifikasi | bio tim team-bio-fade-in 0,2 detik ease-out | BELUM terverifikasi |
| 7 | Tautan "Show on map" di /contact | Klik | Tautan "Show on map" tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Tautan "send us an introduction" / "Email us" di /careers | Klik | Tautan pengiriman perkenalan dan email di /careers tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Tab filter "All" di /careers | Klik | Filter hanya menampilkan tab "All" (terpilih) — tab lain tidak terlihat dan tidak diklik | Tidak ditiming | BELUM terverifikasi |
| 10 | Tautan header (Our mission, X1, ES-36, Newsroom, Media bank) | Klik | Tautan navigasi header tidak diklik — tujuannya tidak terverifikasi | header fixed 80px; transisi header 0,15–0,2 detik ease; menu mobile header-mobile-in 0,2 detik ease | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada teks loader atau spinner yang terlihat di kunjungan ini | route loader ADA di CSS (bar 3px fixed top; fade 0,3 detik ease delay 0,1 detik; bar width 0,15 detik ease / 0,3 detik cubic-bezier(.4,0,.2,1)) | TIDAK ada |
| 12 | Pop-up selain dialog cookie | Load | Tidak ada pop-up lain yang terlihat di kunjungan ini | 0 elemen pop-up lain di HTML mentah (hanya dialog Cookiebot yang diinjeksikan JS) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 6 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticeworksone.example — dicek terminal 27 Nov 2026, homepage 81.712 byte, CSS 5 file, total 178.175 karakter.
- Font: Inter (body, system-ui, sans-serif) + nhgDisplay / nhgText (Neue Haas Grotesk); file woff2 di /_next/static/media/ (0b5f9538b909e1c9-s.woff2, 6c1612000e31122d-s.woff2, a29e76ae72b7ef94-s.woff2, d528f7d053baae24-s.woff2, e98cbe42fe4b2a5e-s.woff2).
- Warna token: #ffffff (14x), #001489 (biru gelap, 7x), #000000 (7x), #0a0c0f (5x), #444a55, #f5f5f5, #f7f8fa, #3a8fbd.
- Prompt box / elemen utama: tidak ada prompt box. Header position:fixed, tinggi 80px, container max 1440px. H1 .hero-video__heading: clamp(40px, 9vw, 132px), line-height 1, weight 700, max-width 14ch.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
| Transisi umum | 0,15 / 0,16 / 0,18 / 0,2 / 0,24 / 0,3 detik | ease (74x) | CSS |
| Route loader (bar atas 3px) | fade 0,3 detik (delay 0,1 detik); bar width 0,15 detik / 0,3 detik saat loading | ease / cubic-bezier(.4,0,.2,1) | CSS: route-loader-fade .3s ease .1s forwards; .route-loader__bar transition width .15s ease / .3s cubic-bezier(.4,0,.2,1) |
| Menu mobile header | 0,2 detik | ease | CSS: header-mobile-in .2s ease |
| Lightbox (jt) fade-in | 0,16 detik | ease | CSS: jt-fade-in .16s ease (.jt__lightbox) |
| Bio tim fade-in | 0,2 detik | ease-out | CSS: team-bio-fade-in .2s ease-out |
| Video hero | muted+loop+playsInline, TANPA autoplay (data-autoplay="false") | — | HTML mentah |
| Video footer | autoplay+loop+muted+playsInline | — | HTML mentah (src "2026-11-16 WEBSITE FOOTER V1.mp4") |
- Layout & mobile: breakpoint max-width 1024 / 768 / 425 / 1280 / 375 / 430 / 1440 / 320 px; H1 clamp(40px, 9vw, 132px); header fixed 80px; radius tersering 50% (8x), lalu 4px (6x); prefers-reduced-motion: reduce ada (20 aturan).
- Yang BELUM TERAMATI: dialog cookie Cookiebot diinjeksikan JS (consent.cookiebot.com, data-cbid a4b02222-…); tidak ada aturan dialog cookie di CSS situs; pergantian gambar ES-36 saat scroll digerakkan JS — tidak ada aturan animasi/transisi untuk elemen gambar di CSS; tidak ada nilai durasi untuk tab filter "All" di /careers, tautan "Show on map", dan tautan email /careers di CSS.
