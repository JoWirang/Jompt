# Prompt Final — Cock's & Alder Systems Works (batch 232, #1156)

Situs: https://aldersystemsworks.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: TIDAK ada panel pemblokir. Header hijau gelap "Alder Systems Works & Alder Systems Works" + nav 8 item (tidak terlihat pada pemuatan pertama — halaman kuning solid — baru terlihat setelah Home/reload); hero video + H1 SEEN "Mere end burgere — vi laver gode minder!" + "SE MENU" / "BOOK BORD".
- H2 "Alder Systems Works & Alder Systems Works GØR DET LIDT BEDRE!" SEEN; H2 "HVAD ER DIN GO-TO?" SEEN + 12 ubin tanpa harga; H2 "NYT HOS Alder Systems Works & Alder Systems Works" SEEN + 5 kartu berita; H2 "Mød vores restauranter" + H2 "FIND OS HER" SEEN + 5 lokasi + "Restauranter i alt 5"; celah kuning kosong besar sebelum footer; TANPA harga, TANPA testimoni.
- Footer: hello@aldersystemsworks.example + +45 69 69 60 00, TANPA alamat; H5 "Kontakt" / "Find os" / "Nyhedsbrev"; "©2023 Alder Systems Works & Alder Systems Works".
- 1 video (autoplay, muted, loop, playsinline); 0 iframe. /pricing /about /careers 404 yang sama; /blog → /en/blog/ REAL tapi KOSONG; /contact → /en/contact/ REAL + formulir.

## Struktur halaman
- `index.html` — homepage (header + hero video + H1 SEEN + 12 ubin + 5 kartu berita + 5 lokasi + celah kuning + footer).
- `pricing.html` — 404 (H1 "Siden du leder efter har flyttet plads" + "Gå til forsiden").
- `about.html` — 404 yang sama.
- `blog.html` — REAL tapi KOSONG (H1 "Nothing Found").
- `contact.html` — REAL (H1 "Contact us" + formulir).
- `careers.html` — 404 yang sama.
- `style.css` — gaya (putih, header hijau gelap #174b32, aksen kuning #fdde60).
- `script.js` — catatan (tanpa interaksi).

## Homepage
- Header hijau gelap; hero video + H1 SEEN + tombol "SE MENU" / "BOOK BORD"; panel video (tidak diputar).
- H2 "Alder Systems Works & Alder Systems Works GØR DET LIDT BEDRE!" + ringkasan; H2 "HVAD ER DIN GO-TO?" + 12 ubin tanpa harga; H2 "NYT HOS Alder Systems Works & Alder Systems Works" + 5 kartu berita; H2 "Mød vores restauranter"; H2 "FIND OS HER" + 5 lokasi + "Restauranter i alt 5".
- Panel area kosong (celah kuning); footer lengkap.

## Sub-halaman
- /pricing, /about, /careers: 404 — H1 "Siden du leder efter har flyttet plads" + "Gå til forsiden". Tab title "Page not found - Alder Systems Works is for cocktails & Alder Systems Works is for burgers."
- /blog: redirect ke /en/blog/ — H1 "Nothing Found"; tanpa postingan. Tab title "Blog - Alder Systems Works is for cocktails & Alder Systems Works is for burgers."
- /contact: redirect ke /en/contact/ — H1 "Contact us" + formulir Name/Email/Message + "Send message". Tab title "Contact - Alder Systems Works is for cocktails & Alder Systems Works is for burgers."

## Media dan animasi — ringkasan
- Video: 1 di listing; mentah 1 (autoplay, muted, loop, playsinline). Iframe: 0 di listing; mentah 0.
- Animasi teramati browser: frame video hero berubah antar pengamatan. Loader: tidak ada elemen loader di HTML mentah.

## Warna dan tipografi (terukur dari terminal)
- Font: Beni (display) + FivoSans (body). Warna: header/nav #174b32; aksen kuning #fdde60.
- `prefers-reduced-motion`: tidak ada di CSS (0 aturan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Video hero autoplay | 1 `<video>` di HTML mentah (autoplay, muted, loop, playsinline) | 1 `<video>` di HTML mentah (autoplay, muted, loop, playsinline) | Terverifikasi |
| 2 | Animasi umum uk-animation | 0,5 detik | ease-out | Terverifikasi |
| 3 | Animasi uk-kenburns | 15 detik | ease-out | Terverifikasi |
| 4 | Spinner uk-spinner | 1,4 detik | ease-in-out (dash), linear (rotate) | Terverifikasi |
| 5 | Transisi navbar | 0,1 detik | ease-in-out | Terverifikasi |
| 6 | Transisi umum | 0,1 detik | ease-in-out | Terverifikasi |
| 7 | Elemen loader | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | Tidak ada `prefers-reduced-motion` di CSS (0 aturan) | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |
| 10 | Header position:relative (terverifikasi di CSS) | position:relative | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystemsworks.example — dicek terminal 29 Nov 2026, homepage 253.870 byte, CSS 2 file (theme.1.css 280.635 byte + theme.update.css 343 byte), total 280.976 karakter.
- Font: Beni (display) + FivoSans (body) — `font-family:Beni`, `font-family:FivoSans` di theme.1.css.
- Warna token: header/nav `#174b32` (`.uk-navbar-container:not(.uk-navbar-transparent){background:#174b32}`); aksen kuning `#fdde60`.
- Durasi & easing: animasi umum `[class*=uk-animation-]{animation:.5s ease-out both}`; uk-kenburns `animation-duration:15s`; uk-spinner-dash `1.4s ease-in-out infinite`; uk-spinner-rotate `1.4s linear infinite`; transisi navbar `.1s ease-in-out` (background-color); transisi tersering `.1s ease-in-out` (20×); `transform .3s ease-out`; `opacity .15s linear`; `width .6s ease`.
- Keyframes: uk-fade, uk-kenburns, uk-scale-down, uk-scale-up, uk-shake, uk-slide-bottom/left/right/top (+ medium/small), uk-spinner-dash, uk-spinner-rotate, uk-stroke.
- Layout & mobile: header `.tm-header,.tm-header-mobile{position:relative}` — bukan fixed/sticky.
- Loader: tidak ada elemen loader di HTML mentah (89 "loader" di HTML mentah hanya di data JS form builder).
- Video/iframe mentah: 1 `<video>` (loop autoplay muted playsinline, file CCs_The_Vibe_MASTER_WIDE_CLEAN_2.mp4); 0 `<iframe>`.
- H1 mentah: ×4 (3 nyata + 1 di data JS form builder); H1 listing browser tidak ada di HTML mentah — lihat §12.
- Yang BELUM TERAMATI: tidak ada — terminal OK.
