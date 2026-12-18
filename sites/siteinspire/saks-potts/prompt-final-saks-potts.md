# Prompt Final — Northbound 59 (#949, SiteInspire)

Replikakan situs Northbound 59 (https://northbound59.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab homepage: "Northbound 59".

## Halaman utama
- SATU layar splash hitam: panel gambar logo "Northbound 59" (sakspotts_white.svg); teks "2014-2024"; tautan "STAY UPDATED HERE" (membuka https://northbound59.example di tab baru).
- TIDAK ADA heading, TIDAK ADA navigasi, TIDAK ADA footer. Halaman TIDAK BISA di-scroll (overflow hidden). Panel catatan (situs tampak tutup/diarsipkan, "2014-2024").

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: 404 server putih polos yang SAMA — H1 "Not Found"; "The requested URL was not found on this server."; panel catatan (bukan halaman bermerek Northbound 59). Tanpa header/footer/nav.

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — gambar sebagai panel berlabel; script eksternal saja.
- TIDAK ADA H1 di homepage; SATU H1 ("Not Found") di /pricing, /about, /blog, /contact, /careers. JANGAN membuat <h1> tambahan.
- JANGAN invent toko, produk, harga, testimoni, atau teks apa pun — hanya yang tercatat di observasi.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northbound59.example — dicek terminal 28 Nov 2026, homepage 590 byte, CSS 1 file (style.css) 603 byte.
- Font: 'SP' (@northbound59-face SaksPotts_typeface3.ttf).
- Warna token: background hitam (body), teks putih (.text).
- Durasi & easing: TIDAK ADA transition, animasi, atau @northbound59 di CSS; body overflow:hidden (viewport tidak bisa scroll); #all margin auto, lebar 70vw, margin-top 35vh; .text font-size 0.9em, line-height 5em, letter-spacing 0.4em, text-align center, margin-top 2em; #links padding-top 10vh; a:hover underline.
- Layout & mobile: tidak ada breakpoint di CSS yang dicek.
- Raw HTML: 0 `<video>`, 1 `<img>` (logo SVG), 0 `<h1>`, 0 `<iframe>`; literal "USD": 0.
- Yang BELUM TERAMATI: tidak ada — seluruh CSS situs hanya 603 byte dan sudah dicek penuh.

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
