# Prompt Final — Clearway Digital (batch 237, #1181)

Situs: https://clearwaydigital.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://clearwaydigital.example — tanpa redirect — judul "Clearway Digital".
- TIDAK ADA banner cookie/modal/bot check di keenam halaman; preloader hitam dengan persentase serif di setiap pemuatan, hilang sendiri setelah ~5–10 detik.
- TIDAK ADA H1 di KEENAM halaman (tidak ada elemen heading sama sekali di listing maupun HTML mentah).
- Header: nama script besar menyusut saat scroll + tombol "Menu" di kanan atas. Hero: tiga gambar (sepatu hak tinggi hitam/emas/merah + clutch emas; wanita berkemeja perak mengalir; wanita berkemeja berenda dengan bunga) + intro + tautan "Contact me for styling advice or to book your introductory consultation now." + elemen melingkar "Explore my services".
- TANPA produk/harga/testimoni di homepage. Footer: "Site by", "DashDigital ®", "Stylist & Fashion Consultant", "© Clearway Digital", "hello@clearwaydigital.example", "@clearwaydigital". 0 video, 0 iframe.
- /pricing /blog /careers menampilkan konten homepage; /about potret + "Born in Johannesburg and raised in London,"; /contact "Let's talk styling" + hello@clearwaydigital.example + +44 7810 885546 + "London, UK" + tarif listing-only di bawah viewport atas.

## Struktur halaman
- `index.html` — homepage (header + nama besar + tiga gambar hero + intro + "Explore my services" + footer; preloader hitam).
- `pricing.html` — konten homepage (judul "Clearway Digital"; tanpa H1).
- `about.html` — tanpa H1; potret + "Born in Johannesburg and raised in London," + ringkasan (Royal Ballet School, Condé Nast, Burberry, Harrods, Liberty).
- `blog.html` — konten homepage (judul "Clearway Digital"; tanpa H1).
- `contact.html` — tanpa H1; foto besar + overlay "Let's talk styling" + blok kontak + tarif (listing-only, bawah halaman).
- `careers.html` — konten homepage (judul "Clearway Digital"; tanpa H1).
- `style.css` — gaya (krem #faf3eb, hitam #000).
- `script.js` — catatan + preloader memudar setelah jeda.

## Homepage
- Header + nama besar + tiga panel gambar berlabel (tanpa elemen gambar) + intro + tautan kontak + elemen melingkar "Explore my services".
- Ringkasan: stylist/konsultan fashion London; styling, kurasi wardrobe, personal shopping.
- Preloader hitam (panel tetap, memudar setelah jeda) + panel catatan tentang ketiadaan H1 dan persentase preloader yang tidak pasti.
- Footer "Site by" + "DashDigital ®" + "© Clearway Digital" + email + "@clearwaydigital".

## Sub-halaman
- /pricing, /blog, /careers: konten homepage + panel catatan (menampilkan konten homepage, tanpa redirect/error).
- /about: potret berlabel + "Born in Johannesburg and raised in London," + ringkasan (Royal Ballet School, Condé Nast, Burberry, Harrods, Liberty).
- /contact: foto besar + overlay "Let's talk styling" + blok kontak + tarif di bawah (Day Rate from £650, Half Day Rate from £400, Digital Edit from £275, Post Consultation Styling Support from £125) + catatan listing-only.

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar: 39 `<img>` mentah; browser 13 terdekod, 0 pending.
- Animasi teramati browser: persentase preloader naik; nama besar menyusut + hero parallax saat scroll (Locomotive Scroll); elemen "Explore my services" melingkar/berputar.

## Warna dan tipografi (terukur dari terminal)
- Token: #faf3eb (krem), #000, #ede4e1, #fff. Font: "GT Walsheim", Ogg, "Helvetica Neue".

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Preloader hitam (persentase serif, hilang sendiri) | ~5–10 detik (teramati browser) | tidak tercatat | Belum terverifikasi |
| 2 | Preloader fade-out (opacity) | 1.5s (terukur di CSS) | cubic-bezier(.76,0,.24,1) | Terverifikasi |
| 3 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 4 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 5 | prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |
| 6 | Jumlah @clearwaydigital di CSS | Hanya 1 @clearwaydigital di CSS (spin) | Hanya 1 @clearwaydigital di CSS (spin) | Terverifikasi |
| 7 | Nav (Menu) tetap di atas | .nav-wrap position:fixed (terverifikasi di CSS) | tidak berlaku (tetap menempel) | Terverifikasi |
| 8 | Transisi umum di CSS | .1s / .2s / .3s / .4s / 375ms / 750ms (terukur di CSS) | ease-in-out | Terverifikasi |
| 9 | Nama besar menyusut + hero parallax saat scroll (Locomotive Scroll, JS-driven) | tidak tercatat (JS-driven) | tidak tercatat | Belum terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 15/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearwaydigital.example — dicek terminal 29 Nov 2026, homepage 182.236 byte, CSS inline 145.146 karakter dalam 3 blok `<style>` (Webflow, 0 href CSS eksternal); halaman contact 165.965 byte.
- Font: "GT Walsheim", Ogg, "Helvetica Neue", Helvetica, sans-serif.
- Warna token: #fff (17×), #faf3eb (krem, 15×), #000 (12×), #ede4e1 (7×), #ddd, #222, #c4c4c4.
- Durasi & easing: hanya 1 @clearwaydigital (spin — spinner lightbox Webflow, .8s linear infinite); transisi top .4s ease-in-out, opacity .2s, opacity 750ms cubic-bezier(.23,1,.32,1), opacity 375ms ease-in-out, opacity 1.5s cubic-bezier(.76,0,.24,1) (fade preloader), transform .3s, background-color .1s/color .1s, transform .3s,opacity .3s; easing tersering ease-in-out (6×); prefers-reduced-motion TIDAK ADA (0 aturan); .preloader position:fixed background #000; .nav-wrap position:fixed; .menu position:fixed; parallax Locomotive Scroll (JS-driven, durasi tidak tercatat).
- Layout & mobile: container memakai vw (margin 6vw); preloader-num font-size 6vw.
- Yang BELUM TERAMATI: H1 mentah ×0 (tidak ada elemen heading sama sekali); "Let's talk styling" tidak ada di HTML mentah; "Explore my services" tidak ada di HTML mentah; "£350" tidak ada di HTML mentah halaman contact (yang ada "Half Day Rate from £400"); persentase preloader persis tidak dapat dipastikan.
