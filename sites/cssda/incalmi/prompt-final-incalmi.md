# Prompt Final — Ridgeline 98 (batch 238, #1187)

Situs: https://ridgeline98.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://ridgeline98.example redirect ke https://ridgeline98.example — judul "Custom Lighting Design Production | Ridgeline 98".
- Banner cookie di SETIAP halaman: panel hitam, H2 "Informativa" SEEN (satu-satunya heading di listing — TIDAK ADA H1 di keenam halaman mana pun), tombol "Scopri di più", "Accetta", "cookie policy", "X" / "Chiudi questa informativa"; panel tetap menempel di tengah-atas saat scrolling, tidak pernah ditutup; isi badan DIRINGKAS.
- TIDAK ADA H1 — teks hero "OBJECTS OF CULTURE" adalah teks besar dalam article, SEEN, BUKAN H1. Header "Ridgeline 98", "MANIERA", "SHOP", "MENU" tetap di atas (position:fixed di CSS).
- Hero: pita kuning atas, gambar keramik beige kanan, gambar biru berbintik kiri, teks "OBJECTS OF CULTURE". Unggulan "MANIERA" (sistem modular), "OBJECTS", "CULTURES", TANPA harga. Berita "Nitto ATP Finals 2025, between game and magic", "Allegretto: an author's reinterpretation" (thumbnail hitam/pending). TIDAK ADA testimoni.
- Footer "Ridgeline 98 S.r.l", "Via Cirillo Monzani 13", "30175, Marghera Venezia", "Tel.", "+39 041 8230931", "+39 389 8539527", "Mail" + "hello@ridgeline98.example", "Copyright © 2022 Ridgeline 98 srl. All rights reserved.", "Confidentiality policies", "cookies", "ESG Certificate"; nav footer Objects/Projects/Culture/Manifesto/Company/Services/News/Contacts.
- Formulir kontak di kaki: "Contact", tab "PROFESSIONALS" (terpilih) / "PRIVATE", field Name*/Last name*/Mail*/Phone/Profession*/Company*/Nation*/City*/"Write your message here", checkbox "Drawings and data sheets", "Press kit and images", "3D models", "I agree to the processing of my data*", "I have read and accept the privacy policy*", tombol "Send request" (disabled di listing). 0 video, 0 iframe homepage.
- /pricing /about /blog /careers 404 — TANPA H1, H2 "Page Not Found" SEEN + "Go to home"; /contact TANPA H1, "CONTATTI" listing-only — "Indirizzo", "Recapiti", "Dati societari" "P.IVA 05018530272"; 1 iframe (embed Google Maps) di listing.

## Struktur halaman
- `index.html` — homepage (banner cookie + header tetap + hero + unggulan + berita + formulir kontak + footer; tanpa H1).
- `pricing.html` — 404 (H2 "Page Not Found" + "Go to home"; tanpa H1).
- `about.html` — 404 (layout yang sama; tanpa H1).
- `blog.html` — 404 (layout yang sama; tanpa H1).
- `contact.html` — tanpa H1; "CONTATTI" listing-only + tiga kolom kontak + panel peta berlabel.
- `careers.html` — 404 (layout yang sama; tanpa H1).
- `style.css` — gaya (hitam #000, putih #fff, oranye-merah #ff3300, abu-abu muda #f0f0f0).
- `script.js` — catatan + panel cookie dapat ditutup.

## Homepage
- Panel cookie hitam tetap di tengah-atas (H2 "Informativa" + ringkasan isi + tombol "Scopri di più"/"Accetta"/"cookie policy"/"X"/"Chiudi questa informativa") + header putih tetap + hero (pita kuning + dua gambar berlabel + teks "OBJECTS OF CULTURE") + ringkasan intro + "MANIERA"/"OBJECTS"/"CULTURES" + berita hitam + formulir kontak + panel catatan (tidak ada H1, tidak ada harga/testimoni).
- Ringkasan: Ridgeline 98 meneliti, mendesain, dan mengembangkan produk untuk nama-nama besar di bidang luxury, desain, dan arsitektur.

## Sub-halaman
- /pricing, /about, /blog, /careers: H2 "Page Not Found" + "Go to home" + panel catatan per halaman (404 dua kali, tanpa redirect).
- /contact: "CONTATTI" listing-only + kolom "Indirizzo" (Via Cirillo Monzani 13, 30175 Marghera Venezia), "Recapiti" (Tel. +39 041 8230931, +39 389 8539527, Mail hello@ridgeline98.example), "Dati societari" (P.IVA 05018530272) + panel peta berlabel + catatan (gambar kiri pending 952 px, 1 iframe listing).

## Media dan animasi — ringkasan
- Video: 0 di listing homepage; 0 mentah. Iframe: 0 di listing homepage; 0 mentah; 1 iframe (Google Maps) di listing /contact. Gambar: 36 `<img>` mentah; hero 3 terdekod, 4 pending di atas.
- Animasi teramati browser: tidak ada. Hanya pemuatan gambar progresif dan konten muncul saat scroll.

## Warna dan tipografi (terukur dari terminal)
- Token: hitam #000, putih #fff, oranye-merah #ff3300, abu-abu muda #f0f0f0. Font: Raisonnepro. Pita kuning hero #ffd800 (pendekatan visual — hex tidak ada di CSS/HTML mentah).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Banner cookie ("Informativa", tetap di tengah-atas saat scroll) | tidak tercatat (panel tetap menempel — teramati browser; TIDAK ada aturan position untuk panel cookie di CSS situs; widget iubenda, tidak ada di HTML mentah) | tidak tercatat | Belum terverifikasi |
| 2 | Header situs tetap di atas | position:fixed (terverifikasi di CSS: .header position:fixed, z-index 99) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | Gambar hero dimuat bertahap (pending → terlihat) | tidak tercatat (durasi pemuatan tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 4 | Konten muncul saat scroll | tidak tercatat (durasi kemunculan tidak terukur) | tidak tercatat | Belum terverifikasi |
| 5 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 6 | Spinner Webflow di CSS (animation .8s linear infinite spin) | 0.8 detik (terverifikasi di CSS) | linear | Terverifikasi |
| 7 | Transisi komponen Webflow di CSS (all .3s; background-color/color .1s) | .3 detik; .1 detik (terverifikasi di CSS) | ease (nilai default CSS) | Terverifikasi |
| 8 | prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |
| 9 | Halaman 404 "Page Not Found" (statis) | tidak tercatat (tidak ada gerakan teramati pada halaman 404) | tidak tercatat | Belum terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=6, B=4, X=0. Filled: 12/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgeline98.example — dicek terminal 29 Nov 2026, homepage 36.103 byte, CSS 1 file, total 263.429 karakter (Webflow shared, 1 href CSS).
- Font: Raisonnepro, Arial, Helvetica, sans-serif.
- Warna token: --black: black; --white: white; --orange-red: #ff3300; --grigio-chiaro: #f0f0f0; --grigio-medio: #f0f0f0.
- Durasi & easing: hanya 1 @ridgeline98 (spin — spinner lightbox Webflow, animation .8s linear infinite spin); transisi all .3s (.w-lightbox-control), background-color .1s/color .1s (.w-slider-dot); TIDAK ADA kata easing di CSS (transisi memakai nilai default CSS, ease); prefers-reduced-motion TIDAK ADA (0 aturan); .header position:fixed (z-index 99, inset 0% 0% auto); .banner-modal-container/.banner-wrapper position:fixed ada di CSS tetapi TIDAK dipakai di HTML homepage (0 kemunculan).
- Layout & mobile: header padding 30px 50px; .header_titolo max-width 500px, height 145px; .tabs-menu position:sticky, top:145px.
- Yang BELUM TERAMATI: banner cookie widget iubenda (script cdn.iubenda.com/cs/iubenda_cs.js), "Informativa" TIDAK ADA di HTML mentah; H1 mentah ×0; hex pita kuning hero tidak ada di CSS/HTML mentah yang diunduh; elemen "Verifying..." Cloudflare listing-only, TIDAK terlihat, BUKAN bot check terkonfirmasi.
