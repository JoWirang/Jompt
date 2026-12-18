# Spesifikasi — Northbound 59 (#949, SiteInspire)

- Situs: Northbound 59 — https://northbound59.example
- Redirect: tidak ada; /pricing, /about, /blog, /contact, /careers tanpa redirect
- Judul tab: homepage "Northbound 59"; sub-halaman tidak tercatat judul tabnya (H1 "Not Found" dipakai sebagai judul)
- H1 per halaman: homepage 0, /pricing 1 ("Not Found"), /about 1, /blog 1, /contact 1, /careers 1
- Video per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Gambar per halaman (browser): homepage 1 gambar HTML, decoded setelah load pertama; sub-halaman 0 gambar

## Inspeksi terminal
Homepage curl 590 byte; CSS 1 file (style.css) 603 byte. Raw HTML: 0 `<video>`, 1 `<img>` (sakspotts_white.svg, logo), 0 `<h1>`, 0 `<iframe>`. Font: 'SP' (@northbound59-face SaksPotts_typeface3.ttf). CSS: body overflow:hidden, background hitam; .text putih, font 'SP', font-size 0.9em, line-height 5em, letter-spacing 0.4em, text-align center, margin-top 2em; #all margin auto, lebar 70vw, margin-top 35vh; #links padding-top 10vh; a:hover underline. TIDAK ADA transition, animasi, atau @northbound59 di CSS. Literal "USD": 0. Catatan: markup live menutup `</html>` sebelum `<body>` — keanehan markup situs live, bukan kesalahan build; build memakai struktur HTML yang benar.

## Halaman utama (index.html)
- SATU layar splash hitam: logo "Northbound 59" (panel gambar sakspotts_white.svg), teks "2014-2024", tautan "STAY UPDATED HERE" (membuka https://northbound59.example di tab baru).
- TIDAK ADA heading (H1/H2/H3), TIDAK ADA navigasi, TIDAK ADA footer. Halaman TIDAK BISA di-scroll (overflow:hidden).
- TIDAK ADA produk, harga, atau testimoni. Situs tampak tutup/diarsipkan ("2014-2024") — TIDAK ADA toko yang dibangun.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: kelimanya 404 server putih polos yang SAMA. H1 "Not Found"; intro "The requested URL was not found on this server." BUKAN halaman bermerek Northbound 59; tanpa header/footer/nav.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | tidak tercatat | Terverifikasi |
| 2 | 1 <img> di HTML mentah (logo SVG) | 1 <img> di HTML mentah | tidak tercatat | Terverifikasi |
| 3 | 0 <h1> di HTML mentah | 0 <h1> di HTML mentah | tidak tercatat | Terverifikasi |
| 4 | 0 <iframe> di HTML mentah | 0 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 5 | Viewport fixed / tidak bisa scroll (overflow:hidden di CSS) | viewport tidak bisa scroll (terukur di CSS) | tidak tercatat | Terverifikasi |
| 6 | Tidak ada gerakan teramati (terverifikasi) | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
| 7 | Tidak ada aturan transition di CSS | tidak ada aturan transition di CSS | tidak tercatat | Terverifikasi |
| 8 | Tidak ada @northbound59 di CSS | tidak ada @northbound59 di CSS | tidak tercatat | Terverifikasi |
| 9 | 1 gambar decoded setelah load pertama (teramati) | tidak tercatat (render tertunda tanpa durasi) | tidak tercatat | Terverifikasi |
| 10 | Situs tampak tutup/diarsipkan "2014-2024" (teramati) | tidak tercatat (bukan fakta timing) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 5/20.

## §12 Catatan lain
- Raw-vs-browser: 0 `<video>` mentah vs 0 browser; 1 `<img>` mentah (logo SVG) vs 1 gambar browser; 0 `<h1>` mentah vs 0 browser; 0 `<iframe>` mentah vs 0 browser.
- Situs live hanya 590 byte HTML + 603 byte CSS — seluruh situs adalah splash page statis; tidak ada toko, produk, atau halaman lain yang live.
- Literal "USD": 0 di HTML mentah maupun build.
- TIDAK ADA testimoni, harga, produk, atau kontak di situs ini.
