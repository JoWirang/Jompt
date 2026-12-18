# Prompt Final — Meridian Studio Plus (batch 237, #1183)

Situs: https://meridianstudioplus.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://meridianstudioplus.example — tanpa redirect — judul "Meridian Studio Plus | Award-Winning Interior Design & Interior Architecture".
- TIDAK ADA panel pemblokir; splash loading singkat di setiap pemuatan (latar pucat, monogram emas "OS", hilang sendiri ~5 detik). Header tetap terlihat saat scrolling.
- H1 "Award-winning design. Exquisite interiors." SEEN. Layanan (4, tanpa harga); portofolio (7 proyek, tanpa harga); 9 NAMA testimoni saja; footer "01704790330", "hello@meridianstudioplus.example", "Lancashire, Cheshire & London", "©OJAS Limited2026. A company registered in England and Wales. Company no. 09858579".
- 0 video di listing (1 video mentah — logo-video.mp4, paused); 0 iframe.
- /pricing + /careers H1 kosong + area putih kosong, judul tab "Page not found"; /about H1 "About Meridian Studio Plus"; /blog H1 "Blog" (Archive June 2020/July 2013, Categories "No categories"); /contact H1 "Request a consultation" (tanpa formulir di tampilan atas).

## Struktur halaman
- `index.html` — homepage (header + hero + H1 + intro + portofolio + layanan + testimoni nama saja + "Get In Touch" + footer; splash loading).
- `pricing.html` — H1 kosong + area putih kosong; judul tab "Page not found | Meridian Studio Plus".
- `about.html` — H1 "About Meridian Studio Plus" + ringkasan.
- `blog.html` — H1 "Blog" + "Latest Articles" + Archive + Categories.
- `contact.html` — H1 "Request a consultation" + ringkasan + catatan (tanpa formulir di atas).
- `careers.html` — H1 kosong + area putih kosong; judul tab "Page not found | Meridian Studio Plus".
- `style.css` — gaya (putih, emas #d6a243).
- `script.js` — catatan + splash bergeser ke atas setelah jeda.

## Homepage
- Header (monogram emas + nav + "Request a consultation") + panel video logo berlabel + hero berlabel + H1 + ringkasan + "Discover Our Portfolio" + H2 "Meridian Studio Plus" + H2 "Discover Our Portfolio" + 7 proyek + H2 "Services" + 4 H3 + H2 "Client Testimonials" + 9 nama + panel catatan quote-not-verified + H2 "Get In Touch" + panel catatan karusel.
- Footer H4 "Get in touch"/"Legal"/"About"/"Services" + detail kontak.

## Sub-halaman
- /pricing, /careers: H1 kosong + area putih kosong + panel catatan; judul tab "Page not found | Meridian Studio Plus".
- /about: H1 "About Meridian Studio Plus" + ringkasan (desainer interior terkemuka Inggris; layanan bespoke).
- /blog: H1 "Blog" + ringkasan + "Latest Articles" + Archive (June 2020, July 2013) + Categories ("No categories").
- /contact: H1 "Request a consultation" + ringkasan + catatan tanpa formulir di atas.

## Media dan animasi — ringkasan
- Video: 0 di listing; 1 mentah (logo-video.mp4, paused). Iframe: 0 di listing; 0 mentah. Gambar: 14 `<img>` mentah.
- Animasi teramati browser: karusel hero + testimoni berganti tanpa klik (interval tidak terukur); splash hilang sendiri ~5 detik.

## Warna dan tipografi (terukur dari terminal)
- Token: #fff, #000, #d8d8d8, #d6a243 (emas), #2f3336, #fafafa. Font: "proxima-nova", "utopia-std-display".

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Splash loading (monogram OS, hilang sendiri ~5 detik) | ~5 detik (teramati browser) | tidak tercatat | Belum terverifikasi |
| 2 | Splash exit (transform) | .8s / 1s (terukur di CSS) | cubic-bezier(.77,0,.175,1) | Terverifikasi |
| 3 | Logo monogram pulse (logo--pulse) | 2s infinite (terukur di CSS) | ease (default CSS) | Terverifikasi |
| 4 | Header tetap terlihat saat scrolling | tidak tercatat (tanpa aturan position di CSS; .site-header position:relative) | tidak tercatat | Belum terverifikasi |
| 5 | Karusel hero + testimoni berganti tanpa klik | tidak tercatat (interval tidak terukur) | tidak tercatat | Belum terverifikasi |
| 6 | 1 `<video>` di HTML mentah (logo-video.mp4, autoplay="false", muted, paused) | 1 `<video>` di HTML mentah | 1 `<video>` di HTML mentah | Terverifikasi |
| 7 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 8 | prefers-reduced-motion di CSS | ADA (7 aturan) di CSS | ADA (7 aturan) di CSS | Terverifikasi |
| 9 | Transisi umum di CSS | .2s / .3s / .65s (terukur di CSS) | cubic-bezier(.25,.8,.25,1) | Terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 13/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudioplus.example — dicek terminal 29 Nov 2026, homepage 76.738 byte, CSS 6 file, total 439.735 karakter (main.css 316.655, block-library 116.345, typekit 4.824, wp-pagenavi 1.406, simple-load-more 432, glow-worker 156).
- Font: "proxima-nova", sans-serif; "utopia-std-display", serif.
- Warna token: #fff (79×), #000 (32×), #d8d8d8 (19×), #d6a243 (emas, 14×), #2f3336 (12×), #fafafa (10×).
- Durasi & easing: 8 @meridianstudioplus (lightbox-zoom-in, lightbox-zoom-out, logo--pulse, overlay-menu__fade-in-animation, show-content-image, swiper-preloader-spin, turn-off-visibility, turn-on-visibility); logo--pulse 2s infinite (0% opacity .25, 50% opacity 1, to opacity .25); overlay-menu fade-in .1s ease-out; show-content-image .4s; lightbox-zoom-in .4s; swiper-preloader-spin 1s linear infinite; turn-on/off-visibility .25s/.35s/.4s; splash transition transform .8s cubic-bezier(.77,0,.175,1) (--on-load 1s; .hidden translateY(-100%)); splash img transition all .2s cubic-bezier(.25,.8,.25,1), delay .25s; transisi tersering .2s (62×, cubic-bezier(.25,.8,.25,1) 56×); prefers-reduced-motion ADA (7 aturan); .site-header position:relative — TIDAK ADA aturan fixed/sticky untuk header.
- Layout & mobile: .site-header__container max-width 1412px.
- Yang BELUM TERAMATI: interval karusel hero/testimoni tidak terukur; header tetap terlihat di browser tanpa aturan position di CSS.
