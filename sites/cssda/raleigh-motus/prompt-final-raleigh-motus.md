# Prompt Final — Cinder Works Systems (batch 240, #1200)

Situs: https://cinderworkssystems.example (redirect ke /en-int/). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Halaman produk: https://cinderworkssystems.example judul "Cinder Works Systems - Derailleur Gear Electric Bike".
- Modal "IMPORTANT NOTICE" di tengah fixed di halaman produk + 4 halaman 404 bermerek, tidak pernah ditutup, menutupi tengah setiap bagian termasuk footer; muncul lagi setelah reload. Flyout NEWSLETTER fixed kanan bawah setelah scroll/jeda. Header fixed/sticky.
- H1 "Cinder Works Systems - DERAILLEUR GEAR ELECTRIC BIKE" SEEN; H1 kedua "DESCRIPTION" SEEN; H1 "NEWSLETTER" di flyout SEEN.
- Harga "€2.599,00" ("Regular price", "Tax included."), SKU "SKU:RMET1460", semua varian "Variant sold out or unavailable", warna "Night Blue"/"Sparkling White", ukuran rangka S 46 cm / M 51 cm / L 57 cm / XS 41 cm. Footer: "Call us: 01271 500194" (listing-only di halaman produk, SEEN di halaman 404), "Message us: via our form", "Responses may take up to 3 working days", "© Accell Global B.V. - All Rights Reserved." 0 video, 0 iframe.
- /pricing /about /blog /careers 404 H1 "404 PAGE NOT FOUND" SEEN; /contact halaman error polos TIDAK ADA H1 (H3 "What happened?" + "404 Not Found", H3 "What can I do?", "Something went wrong."). Accordion SPECIFICATIONS tertutup, isinya TIDAK terlihat — JANGAN dikarang.

## Struktur halaman
- `index.html` — halaman produk (header sticky + breadcrumb + galeri 1/8 + H1 + harga + pemilih varian + "DESCRIPTION" + "KEY FEATURES" + "SPECIFICATIONS" + footer + modal + flyout).
- `pricing.html` — 404 bermerek (H1 "404 PAGE NOT FOUND" SEEN + "Continue shopping" + Newsletter + Contact Form + footer + header + modal).
- `about.html` — 404 bermerek (sama seperti /pricing).
- `blog.html` — 404 bermerek (sama seperti /pricing; catatan: Newsletter tidak ada di listing retry).
- `contact.html` — error polos (TIDAK ADA H1; H3 "What happened?" + "404 Not Found", H3 "What can I do?" + "Return to the previous page.", "Something went wrong.").
- `careers.html` — 404 bermerek (sama seperti /pricing).
- `style.css` — gaya (abu #f3f3f3 / #d1d4d2, krem #f9f6f1; Apercu Mono Pro + Albertus Nova).
- `script.js` — catatan + modal dan flyout tidak ditutup.

## Homepage / halaman produk
- Header sticky (Cinder Works Systems + SMART BIKES NEW / ELECTRIC BIKES / KIDS BIKES / FIND A STORE / RETRO Cinder Works Systems + Search + International (EUR €)) + breadcrumb (Home / Electric Bikes / Cinder Works Systems - Derailleur Gear Electric Bike) + panel galeri berlabel (sepeda biru gelap besar, galeri “1 / 8”, 8 thumbnail; Bosch Performance Line) + H1 "Cinder Works Systems - DERAILLEUR GEAR ELECTRIC BIKE" + "Regular price €2.599,00" + "Tax included." + "SKU:RMET1460" + "Wheel size 28" + Frame Kind "LOW" + Frame Sizes S 46 cm / M 51 cm / L 57 cm / XS 41 cm (masing-masing "Variant sold out or unavailable") + Colours "Night Blue" (tercentang) / "Sparkling White" + H1 "DESCRIPTION" + ringkasan (Bosch Performance Line 75Nm, baterai 500Wh; rangka lebih ringan, rapi, ramping; mudguard penuh, lampu terintegrasi, rak) + H2 "KEY FEATURES" + H3 "BOSCH PERFORMANCE LINE MOTOR" + "UPGRADED FRAME" + "FULLY EQUIPPED – MUDGUARDS, RACK, LIGHTS" + H2 "SPECIFICATIONS" + 7 accordion tertutup (E-SYSTEM, FRAME, DRIVE, SUSPENSION, COMPONENTS, WHEELSET, DOCUMENTS — isi tidak terlihat) + footer (COUNTRY/REGION + COMPANY / SUPPORT / INFORMATION / TOP CATEGORIES / TOP RANGES; "Contact Form", "Message us: via our form", "Responses may take up to 3 working days", "Call us: 01271 500194", "Monday - Friday"; "Follow us on" Facebook, X (Twitter), Instagram, YouTube; "© Accell Global B.V. - All Rights Reserved.") + modal "IMPORTANT NOTICE" + flyout "NEWSLETTER".
- Ringkasan: Cinder Works Systems derailleur memberi perpindahan gigi yang tajam dan percaya diri, ditenagai motor Bosch Performance Line, siap dikendarai.

## Sub-halaman
- /pricing /about /blog /careers: H1 "404 PAGE NOT FOUND" SEEN + ringkasan + "Continue shopping" + panel catatan + footer + modal + flyout.
- /contact: TIDAK ADA H1; "Something went wrong." + H3 "What happened?" + "404 Not Found" + H3 "What can I do?" + "Return to the previous page." + panel catatan.

## Media dan animasi — ringkasan
- Video: 0. Iframe: 0. Gambar: 65 `<img>` mentah.
- Animasi teramati: tidak ada autoplay, gerakan karusel, atau animasi lain yang teramati. Satu-satunya perubahan: gambar selesai dimuat dan flyout newsletter muncul setelah scrolling / jeda.

## Warna dan tipografi (terukur dari terminal)
- Token: abu #f3f3f3 / #d1d4d2, krem #f9f6f1, hijau #0d8756, merah #c4301c. Font: "Apercu Mono Pro", Courier New (body) + "Albertus Nova", Courier New (judul).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header tetap di atas (position:sticky) | position:sticky, inset-block-start:0 (terverifikasi di CSS; sticky-header data-sticky-type="always") | tidak berlaku (header tetap, tanpa gerakan animasi) | Terverifikasi |
| 2 | Modal "IMPORTANT NOTICE" di tengah fixed, tidak pernah ditutup | tidak tercatat (teks modal tidak ada di HTML mentah; tidak ada aturan position untuk modal ini yang terverifikasi di CSS situs) | tidak tercatat | Belum terverifikasi |
| 3 | Flyout NEWSLETTER fixed kanan bawah | tidak tercatat (flyout tidak ada di HTML mentah; tidak ada aturan position untuk flyout yang terverifikasi di CSS situs) | tidak tercatat | Belum terverifikasi |
| 4 | 0 `<video>` di HTML mentah | tidak tercatat (hitungan video bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 5 | Konten memudar/masuk (fade-in-up, zoom-fade) | 0,2 detik (fade-in-up var(--duration-default): 200ms, terverifikasi di CSS) | ease | Terverifikasi |
| 6 | Transisi umum (tersering di CSS) | 0,2 detik / 0,3 detik (transition: .2s/.3s all, terverifikasi di CSS) | ease (default CSS, tanpa timing-function di shorthand) | Terverifikasi |
| 7 | Accordion SPECIFICATIONS tertutup | tidak tercatat (isi tidak terlihat; durasi buka/tutup tidak terukur) | tidak tercatat | Belum terverifikasi |
| 8 | prefers-reduced-motion di CSS | ADA (4 penyebutan di CSS) | tidak berlaku (animasi hanya saat motion diizinkan) | Terverifikasi |
| 9 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | Indikator loading Shopify (shopify-dash / shopify-rotator / spin) | 1,4 detik / 1 detik (terverifikasi di CSS) | ease-in-out / linear | Terverifikasi |

§8A counts: V=6, B=4, X=0. Filled: 12/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworkssystems.example — dicek terminal 29 Nov 2026, homepage 522.347 byte, CSS 12 file, total 254.224 karakter (Shopify: theme 153.049 + ed-custom 36.275 + section-main-product 18.462 + vendor 11.823 + compat 13.812 + 7 file komponen).
- Font: "Apercu Mono Pro", Courier New (body/navigasi) + "Albertus Nova", Courier New (judul).
- Warna token: abu #f3f3f3, abu #d1d4d2, krem #f9f6f1, hijau #0d8756, merah #c4301c, kuning #cea100, abu teks #888c8d / #727272 / #626667.
- Elemen utama: H1 mentah ×3 ("Cinder Works Systems - Derailleur Gear Electric Bike" ×2 + "Description" dengan motion-element fade-up); video mentah 0; iframe mentah 0; img mentah 65; `<header … is="sticky-header" data-sticky-type="always">` + `.header-sticky{z-index:30;position:sticky;inset-block-start:0}`; `h1.product__title{font-size:3.2rem}`.
- Durasi & easing: --duration-default 200ms; --animation-default .5s cubic-bezier(.3,1,.3,1); --animation-fast .3s cubic-bezier(.7,0,.3,1); fade-in-up var(--duration-default) ease; inventory-pulse 2s linear infinite; move-up-down var(--mover-duration, 2s/3s) linear infinite alternate; lineDraw 1.3s cubic-bezier(.65,0,.35,1); dash 1.4s ease-in-out infinite; spin 1s linear infinite; text-underlined .6s; twinkle 2s infinite; waveDraw 2s ease-in-out forwards; shopify-dash 1.4s ease-in-out infinite; shopify-rotator 1.4s linear infinite; transisi .2s/.3s all (tersering), .54s transform/opacity cubic-bezier(.4,0,.2,1), .85s cubic-bezier(.4,0,.2,1), .8s cubic-bezier(.7,0,.2,1).
- Layout & mobile: breakpoint (max-width:767.98px) 74×, (min-width:768px) 41×, (min-width:1024px) 22×, (min-width:1280px) 10×, (min-width:1536px) 7×; prefers-reduced-motion ADA (4 penyebutan).
- Yang BELUM TERAMATI: modal "IMPORTANT NOTICE", flyout "NEWSLETTER", SKU, dan harga tidak ada di HTML mentah (di-render JS/aplikasi); durasi buka/tutup accordion tidak terukur; tidak ada aturan position untuk modal/flyout yang terverifikasi di CSS situs.

## GENERATION PROMPT
Bangun replika statis Cinder Works Systems dari prompt-final ini: 6 halaman HTML + style.css + script.js sesuai struktur di atas. Tulis semua copy dari teks di atas. Jangan mengarang teks testimoni — situs ini TIDAK ADA testimoni. Jangan mengarang isi accordion SPECIFICATIONS — bangun label accordion tertutup saja. JANGAN membangun `<h1>` di /contact (tidak ada H1 live). Modal dan flyout sebagai panel yang tidak pernah ditutup; tombolnya tidak melakukan apa pun. Marker "b240-base" tepat 1× di style.css. Tanpa `<img>`, tanpa `<video>`, tanpa inline `<script>`.
