# Prompt Final — Bramble Labs Two (batch 234, #1170)

Situs: https://bramblelabstwo.example (sub-halaman redirect ke /en/). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK via /en/; root / halaman challenge).

## Ringkasan
- Homepage: preloader coklat selebar layar + logo berlian putih di tengah, muncul di setiap pemuatan; pemuatan pertama tidak hilang dalam 10 detik + 8 scroll; setelah reload hilang dalam menunggu 10 detik. Modal cookie kotak putih tengah + overlay abu-abu seluruh halaman ("Accept", "Close", "Configure"), TIDAK ditutup, di setiap posisi scroll.
- TANPA sign-in wall, bot check, CAPTCHA. Header "Bramble Labs Two" + logo berlian; lencana "MICHELIN 2026" dan "RELAIS & CHÂTEAUX"; toolbar vertikal tetap kanan ("Book now" + restoran/spa/hadiah/penawaran); "EN" + ikon menu; "Swipe up" tengah bawah.
- H2 hero "Your rural sanctuary in the heart of the Mediterranean" SEEN; H1 "The place where time stops" SEEN (satu layar di bawah hero).
- 9 kamar TANPA harga (Superior, Deluxe, Duplex Deluxe, Gran Deluxe, Premium Deluxe, Junior Suite, Deluxe with Terrace, Junior Suite with Terrace, Villa Suites). Layanan: "3\65 Restaurant", "Bistro / Bar", "Wellness sanctuary", "Luxury cycling", "Golf", "Bikes", "Gym", "Yoga", "Tennis". TANPA testimoni.
- Footer: "+34 971 53 53 53"; "hello@bramblelabstwo.example"; "Crta. Palma - Pollença PM 220, Km 49'8 Pollença · Mallorca"; "© Bramble Labs Two 2026. All rights reserved."; 10 tautan; logo mitra "Mr & Mrs Smith", "Relais & Châteaux", "Michelin 2026", "Serra de Tramuntana"; "Programa Kit Digital".
- Video: 0 di listing; mentah 1 (home2026.mp4). Iframe: 0 di listing; mentah 1 (GTM noscript). Kelima sub-halaman redirect ke /en/ (homepage yang sama).

## Struktur halaman
- `index.html` — homepage (preloader + header + toolbar + hero H2 + "Swipe up" + panel video + H1 + intro + Sleep + dining + wellness + What's on + footer; modal cookie).
- `pricing.html` — redirect ke /en/ (konten homepage yang sama + panel catatan redirect).
- `about.html` — redirect ke /en/ (sama).
- `blog.html` — redirect ke /en/ (sama).
- `contact.html` — redirect ke /en/ (sama).
- `careers.html` — redirect ke /en/ (sama).
- `style.css` — gaya (krem #F9F2EA, coklat #554640, hijau #467C45; font Montserrat + Soleil + NewYork).
- `script.js` — menyembunyikan preloader saat halaman selesai dimuat + catatan.

## Homepage
- Preloader coklat + logo berlian (lambat hilang); modal cookie tengah + overlay abu-abu (tidak ditutup); header Bramble Labs Two + lencana MICHELIN 2026 / RELAIS & CHÂTEAUX + EN/menu; toolbar kanan tetap; hero foto kolam + H2 + "Swipe up" + panel video (home2026.mp4).
- H1 "The place where time stops" + ringkasan (5-star Relais & Châteaux, Serra de Tramuntana, 32 hektar, 2 km dari Pollença, biara abad ke-18) + "Our farm" / "Our environment".
- H3 "Sleep in Bramble Labs Two... Enjoy the silence" + 9 kamar tanpa harga; H3 "3\65 Restaurant" + H6 "Mallorcan gastronomic experience"; H3 "Bistro / Bar" + H6 "Mediterranean flavor"; H3 "Wellness sanctuary"; H3 "Luxury cycling"; H3 "Be active"; H4 "Golf", "Bikes", "Gym", "Yoga", "Tennis"; H3 "What's on"; footer lengkap.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: redirect ke https://bramblelabstwo.example — konten homepage yang sama + panel catatan redirect. Tab title sama: "Bramble Labs Two Luxury Hotel & Spa ***** - Official Website".

## Media dan animasi — ringkasan
- Video: 0 di listing; mentah 1 (home2026.mp4, loop muted playsinline, autoplay inview). Iframe: 0 di listing; mentah 1 (GTM noscript tersembunyi).
- Animasi teramati browser: overlay preloader saja; tidak ada video/karusel/gerakan lain; "Swipe up" di bawah hero. Loader: preloader (lihat §7).

## Warna dan tipografi (terukur dari terminal)
- Font: "Montserrat" + "soleil" + 'NewYork' (Typekit).
- Warna: `#554640` (55×); `#fff`; `#467C45`; `#1b1f28`; `#F9F2EA`; `#A39685`.
- `prefers-reduced-motion`: tidak ada di CSS (0 aturan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Logo preloader (heartbeat) | 1,5 detik | ease-out | Terverifikasi |
| 2 | Panah "Swipe up" (scroll-to) | 2 detik | ease (default CSS) | Terverifikasi |
| 3 | Transisi gambar gastro | 2 detik / 20 detik (hover) | ease-in-out | Terverifikasi |
| 4 | Transisi umum | 0,2 detik / 0,35 detik | ease-in-out | Terverifikasi |
| 5 | Video hero mentah (1 video, loop muted playsinline, autoplay inview) | 1 `<video>` di HTML mentah (loop, muted, playsinline, autoplay inview) | 1 `<video>` di HTML mentah (loop, muted, playsinline, autoplay inview) | Terverifikasi |
| 6 | 1 `<iframe>` di HTML mentah (GTM noscript tersembunyi) | 1 `<iframe>` di HTML mentah (GTM noscript tersembunyi) | 1 `<iframe>` di HTML mentah (GTM noscript tersembunyi) | Terverifikasi |
| 7 | H1 scrollspy (delay 300 ms) | delay 300 ms (uk-scrollspy, terukur di HTML mentah) | tidak tercatat | Terverifikasi |
| 8 | Preloader position:fixed (background #554640, terverifikasi di CSS) | position:fixed | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 9 | Cookie overlay position:fixed (terverifikasi di CSS) | position:fixed | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | Tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 17/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabstwo.example — dicek terminal 29 Nov 2026, homepage /en/ 86.727 byte, CSS 5 file (staycreative.css 61.090 byte; uikit.min.css 12.107; sweetalert2.min.css 12.145; daterangepicker.css 7.659; typekit rpy8gre.css 3.291), total 96.293 karakter. Root / mengembalikan halaman challenge "One moment, please..." (12.157 byte, spinner 1s ease-out, reload otomatis 5 detik) — bukan CSS situs.
- Font: "Montserrat", sans-serif + "soleil", sans-serif + 'NewYork', serif.
- Warna token: `#554640` (55×); `#fff` (51×); `#467C45` (16×); `#1b1f28`; `#F9F2EA`; `#A39685`.
- Durasi & easing: preloader `heartbeat 1.5s ease-out infinite`; panah `scroll-to infinite 2s`; transisi `.20s` / `.35s` / `2s` / `20s` ease-in-out; easing tersering ease-in-out (56×); H1 `uk-scrollspy delay:300`.
- Keyframes: heartbeat, scroll-to, spin.
- Layout & mobile: `.preloader{position:fixed;z-index:1111;width:100vw;height:100vh;opacity:1;background:#554640}`; `#cookieMessageWrapper{position:fixed;...;height:100%;background:rgba(38,38,38,0.6)}`; `#cookieMessage{max-width:400px;background-color:white}`; H1 mentah "The place where time stops" ×1; 1 video, 1 iframe, 56 img mentah.
- Yang BELUM TERAMATI: waktu persis preloader hilang (hanya batas 10 detik teramati browser); durasi animasi UIKit scrollspy (hanya delay 300 ms terukur).
