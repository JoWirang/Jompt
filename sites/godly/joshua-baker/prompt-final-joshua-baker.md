# PROMPT FINAL — Forma Studio Collective

Buat replika 1:1 situs Forma Studio Collective (https://formastudiocollective.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Testimonial berputar tanpa klik | Load | Testimonial yang tampil berubah antar screenshot tanpa klik, dari Simon Devane ke Jen Judd — testimonial berputar | Tidak ditiming | Terverifikasi |
| 2 | Enam case study unggulan terlihat di homepage | Scroll | Enam kartu case study ("The Dots", "Pay by Bank", "Not Optional", "Banked", "Pure Sports", "Dandara Living") masing-masing berlabel "View case study" terlihat di homepage | 6 <video> autoplay+muted+loop+playsInline; scale 600ms ease (hover 400ms, scale 1.06) | Terverifikasi |
| 3 | Heading statistik "140+ projects. 15+ sectors. Four continents." | Scroll | Heading statistik "140+ projects. 15+ sectors. Four continents." terlihat di homepage | Tidak ditiming | Terverifikasi |
| 4 | Delapan proyek tambahan + "View all projects" | Scroll | Delapan item proyek tambahan masing-masing berlabel "Read more", diikuti "View all projects", terlihat di homepage | Tidak ditiming | Terverifikasi |
| 5 | Grid logo klien terlihat di homepage | Scroll | Grid logo klien (wordmark/logo tiles) terlihat di homepage, beberapa nama muncul dua kali (gaya marquee) | block-enter .6s cubic-bezier(.16,1,.3,1) scroll-driven (animation-timeline:view()); caption .6s; item opacity/filter 1s | Terverifikasi |
| 6 | Footer lengkap terlihat di homepage | Scroll | Footer dengan "Based in London." / "Working worldwide.", tautan, tombol "Open command palette" dan "Theme: Dark. Switch to System", tautan "Page Not Found, a small game", "©2026 Forma Studio Collective", dan "Privacy" terlihat di homepage | Tidak ditiming | Terverifikasi |
| 7 | Tautan "View case study" | Klik | Tautan "View case study" tidak diklik — tujuan dan perilakunya tidak terverifikasi | video autoplay+muted+loop+playsInline; scale 600ms ease (hover 400ms, scale 1.06) | BELUM terverifikasi |
| 8 | Tautan "Read more" / "View all projects" | Klik | Tautan "Read more" dan "View all projects" tidak diklik — tujuan dan perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Tombol "Play Game" / "Copy email address" / "Open command palette" / "Theme: Dark. Switch to System" | Klik | Tombol-tombol tersebut tidak diklik — tujuan dan perilakunya tidak terverifikasi | command palette fade/in .12s ease-out, out .1s ease-in (dialog.palette) | BELUM terverifikasi |
| 10 | Kontrol testimonial "Show testimonial N of 6" | Klik | Kontrol testimonial tidak diklik — perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada loader yang terlihat | 0 'loader' di HTML mentah | TIDAK ada |
| 12 | Cookie dialog | Load | Tidak ada cookie dialog yang muncul di kunjungan ini | 0 'cookie' di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://formastudiocollective.example — dicek terminal 27 Nov 2026, homepage 129.531 byte, CSS 2 file Astro, total 91.934 karakter (cn.DRLH0SNf.css 90.460 + print.n58iUhtN.css 1.507).
- Font: Söhne (soehne-buch / soehne-kraftig, woff2 di /fonts/).
- Warna token: #000, #fff, aksen biru #002bff, #FBFBFB.
- Prompt box / elemen utama: tidak ada prompt box. Header `<header class="sticky top-0 z-50">` — sticky TERVERIFIKASI di HTML mentah. Page transition: `page-fade-in/out` .32s both; `hero-emerge` 1s cubic-bezier(.16,1,.3,1) pada [data-hero-container]; `block-enter` .6s cubic-bezier(.16,1,.3,1) scroll-driven (animation-timeline:view(), range entry 40%) pada [data-enter]; command palette `palette-fade/in` .12s ease-out, `palette-out` .1s ease-in; plane open .7s / close .5s cubic-bezier(.22,.61,.36,1) pada header/main/footer.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Transisi default | 150ms | — | --default-transition-duration:.15s |
| Page fade in/out | 0,32 detik | — (both) | page-fade-in/out .32s both |
| Hero emerge | 1 detik | cubic-bezier(.16,1,.3,1) | [data-hero-container] hero-emerge 1s |
| Reveal seksi (scroll) | 0,6 detik, scroll-driven | cubic-bezier(.16,1,.3,1) | [data-enter] block-enter .6s, animation-timeline:view() |
| Video kartu case study | scale 600ms (hover 400ms, scale 1.06) | cubic-bezier(.22,1,.36,1) | video class duration-[600ms] ease-[var(--timing-card-reveal)] |
| Logo grid caption/item | caption 0,6 detik; item 1 detik | cubic-bezier(.22,1,.36,1) / — | .logo-grid-caption .6s; .logo-grid-item opacity/filter 1s |
| Command palette | 0,12 detik masuk; 0,1 detik keluar | ease-out / ease-in | palette-fade/in .12s ease-out; palette-out .1s ease-in |
| Plane (palette buka/tutup) | 0,7 detik buka / 0,5 detik tutup | cubic-bezier(.22,.61,.36,1) | --plane-open .7s / --plane-close .5s |
| Ikon drift hero | 1,93 detik linear infinite | linear | icon-drift-in/out 1.93s ([data-drift]) |
| Braille spinner | 0,8 detik step-end infinite | step-end | .braille-spinner:after braille-spin .8s |
- Layout & mobile: breakpoint 30 / 40 / 48 / 64 / 80 / 96rem; prefers-reduced-motion 9 aturan; radius 2px / 9999px.
- Yang BELUM TERAMATI: 6 `<video>` autoplay+muted+loop+playsInline TERVERIFIKASI di HTML mentah (kartu case study: The Dots, Pay by Bank, Not Optional, Banked, Pure Sports, Dandara Living) + 3 `<video>` lain di skrip JS inline (user-driven players, `<video controls>`, bukan konten homepage); 1 `<h1>` ("Forma Studio Collective"); interval rotasi testimonial TIDAK ada di CSS/HTML mentah (digerakkan JS; tidak ada setInterval di HTML homepage); 0 'cookie' dan 0 'loader' di HTML mentah; statistik "140+ projects…" di homepage adalah teks statis (count-up hanya di /about, bukan homepage).
