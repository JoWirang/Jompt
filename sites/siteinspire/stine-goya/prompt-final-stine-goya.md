# Prompt Final — Bramble Labs 546 (#950, SiteInspire)

Replikakan situs Bramble Labs 546 (https://bramblelabs546.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab homepage: "Bramble Labs 546 | Officiel Webshop | Tøj & Accessories". Situs Denmark — copy apa adanya.

## Halaman utama
- Header: top bar "ENJOY 30% OFF SELECTED STYLES · DISCOUNT APPLIED AT CHECKOUT · SHOP NOW"; wordmark "Bramble Labs 546"; navigasi NYHEDER, TØJ, ACCESSORIES, KJOLER, THE FESTIVE EDIT, GIFT GUIDE, JOURNAL, "SHIPPING TO:"; panel catatan (country selector: screenshot "DENMARK" vs page data "AUSTRALIA" — mismatch, tidak diselesaikan).
- Hero: panel foto (wanita bergaun floral merah di depan dinding bata) + "SHOP PS27" + panel catatan (hero abu-abu polos saat load pertama, lalu termuat).
- Campaign tiles: "NYHEDER" — "SHOP PS27"; "KJOLER" — "SHOP KJOLER"; "AW26 CAMPAIGN" — "EXPLORE MORE"; "SS27 RUNWAY" — "EXPLORE MORE" (masing-masing panel foto).
- H2 "NYHEDER" + 6 produk dengan harga DKK ("Pyjama Shirt - Jade Green / Blush" DKK 2.299,00; "Puff Sleeve Peplum Top - Red Rose Relief" DKK 1.499,00, EXCLUSIVE; "Statement Asymmetric Top - Wallpaper" DKK 2.399,00; "Sleeveless Fitted Waist Top - Ruby Red" DKK 1.499,00; "Sheer Peplum Top - Flower Polka Dot" DKK 1.799,00; "Back Tie Blouse - Blush Roses On Indigo" DKK 1.999,00) + tautan "VIS ALLE".
- H2 "SHOP LOOKET" + 3 produk ("Sleeveless Fitted Waist Top - Ruby Red" DKK 1.499,00; "Elevated Pleat Pants - Ruby Red" DKK 1.999,00; "Boxy Jacket - Wallpaper" DKK 2.399,00).
- H2 "SHOP EFTER KATEGORI" + daftar kategori (KJOLER, BLUSER & SKJORTER, BUKSER, DENIM, NEDERDELE & SHORTS, TAILORING, STRIK, FRAKKER & JAKKER, 2XS - 3XL, EXCLUSIVES, Bramble Labs 546 X UMBRO, PRE-SPRING 2027, AUTUMN WINTER 2026, PRE-FALL 2026; HUER, TØRKLÆDER, STRØMPER, TASKER, HÅRACCESSORIES, GAVEKORT; ALLE KJOLER, MINI KJOLER, MIDI KJOLER, MAXI KJOLER) + panel catatan.
- "UDFORSK MERE" + 6 judul journal ("IN CONVERSATION: Bramble Labs 546 & SASKIA NEUMAN" … "PF26 ‘ARC OF MOTION’: BEHIND THE COLLECTION").
- Pop-up lokasi (panel): H2 "LOOKS LIKE YOU ARE IN UNITED STATES."; "VISIT OUR US STORE"; "STAY ON THIS STORE"; "OR CHOOSE ANOTHER STORE:"; panel catatan (hilang setelah reload).
- Pop-up sign-up (panel): "GET 30% OFF"; "ON SELECTED STYLES"; copy newsletter diringkas; panel catatan (hilang setelah reload).
- Dialog cookie (panel): H2 "YOU CONTROL YOUR DATA"; teks panjang persis; tautan "READ MORE ABOUT COOKIES"; tombol "DECLINE ALL", "ACCEPT ALL ›", "SHOW DETAILS"; toggle NECESSARY (checked, disabled), FUNCTIONAL, STATISTICAL, MARKETING; panel catatan (tetap setelah reload).
- Footer: newsletter "TILMELD DIG VORES NYHEDSBREV OG FÅ 10% RABAT PÅ DIN FØRSTE ORDRE SAMT ADGANG TIL EKSKLUSIVE MEDLEMSFORDELE."; field "EMAIL ADRESSE", tombol "SIGN UP", "I ACCEPT THE TERMS & CONDITIONS AND PRIVACY POLICY."; grup SUPPORT (E-GAVEKORT, LEVERING, RETUR, FORTRYDELSESRET, FAQ); LEGAL (VILKÅR OG BETINGELSER, PERSONDATAPOLITIK, COOKIES); Bramble Labs 546 (HOUSE OF Bramble Labs 546, OM Bramble Labs 546, BUTIKKER, KONTAKT, INSTAGRAM, FACEBOOK); "HOUSE OF Bramble Labs 546"; tombol "Åbn chat"; panel catatan (footer dari page data + halaman 404, bukan dicapai secara visual). TIDAK ADA testimoni atau kontak. 0 video, 0 iframe.

## Sub-halaman
- /pricing, /about, /blog, /careers: template 404 situs yang SAMA — H1 "404 PAGE NOT FOUND"; "THE PAGE YOU REQUESTED DOES NOT EXIST."; panel foto; header; area newsletter/footer oranye; dialog cookie.
- /contact: halaman error polos Denmark — "Der gik noget galt." (teks biasa, bukan heading); H3 "Hvad skete der?" + "404 Ikke fundet"; H3 "Hvad kan jeg gøre?" + tautan "Gå tilbage til den forrige side."; tanpa header/footer/cookie dialog + panel catatan.

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — video dan gambar sebagai panel berlabel; script eksternal saja.
- TIDAK ADA H1 di homepage dan /contact; SATU H1 di /pricing, /about, /blog, /careers. JANGAN membuat <h1> tambahan.
- JANGAN invent testimoni, produk, harga, atau teks apa pun — hanya yang tercatat di observasi. Harga dalam DKK ditulis apa adanya.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabs546.example — dicek terminal 28 Nov 2026, homepage 351.712 byte, CSS 3 file, total 394.045 karakter (main.css 379.886 + fonts.css 349 + accelerated-checkout-backwards-compat.css 13.812).
- Font: "Rise-Regular" (serif), "AkkuratMonoLL-Regular" (sans-serif/monospace).
- Warna token: tidak tercatat (tidak ada token warna situs yang diekstrak dari CSS yang dicek).
- Durasi & easing: rotating-circular-text 18s linear infinite (juga tertulis salah eja "rotating-ciruclar-text" 18s linear infinite di CSS); cta-mobile-total-2 4s infinite; cta-mobile-total-3 6s infinite; shopify-dash 1.4s ease-in-out infinite; shopify-rotator 1.4s linear infinite; skeleton 4s ease infinite; transition tersering background-color .4s cubic-bezier(.25,.46,.45,.94), color .4s cubic-bezier(.25,.46,.45,.94) (21×); easing tersering cubic-bezier(.165,.84,.44,1) (663×); keyframes acceleratedCheckoutLoadingSkeleton, cta-mobile-total-2, cta-mobile-total-3, hero-campaign-desk-slide-in, hero-countdown-text-slide-in, hero-v2-text-slide-in, image-animate-in, rotating-circular-text, shopify-dash, shopify-rotator, spin.
- Layout & mobile: breakpoint max-width 800px (108×), 990px (72×), 749px (35×).
- Raw HTML: 0 `<video>`, 45 `<img>`, 0 `<h1>`, 0 `<iframe>`; literal "USD" 5× di JSON/konfigurasi — bukan teks terlihat.
- Yang BELUM TERAMATI: token warna situs.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | tidak tercatat | Terverifikasi |
| 2 | 45 <img> di HTML mentah | 45 <img> di HTML mentah | tidak tercatat | Terverifikasi |
| 3 | 0 <h1> di HTML mentah | 0 <h1> di HTML mentah | tidak tercatat | Terverifikasi |
| 4 | 0 <iframe> di HTML mentah | 0 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 5 | Scroll terkunci oleh overlay (pop-up lokasi + pop-up 30% + dialog cookie) (teramati) | scroll terkunci oleh overlay (teramati) | tidak tercatat | Terverifikasi |
| 6 | Hero abu-abu polos saat load pertama, lalu render (teramati) | tidak tercatat (durasi load tidak diukur) | tidak tercatat | Terverifikasi |
| 7 | Animasi rotating-circular-text (CSS) | 18 detik (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 8 | Animasi cta-mobile-total-2 (CSS) | 4 detik (terukur di CSS) | tidak tercatat (easing tidak diset di shorthand) | Terverifikasi |
| 9 | Transition tersering background-color .4s cubic-bezier(.25,.46,.45,.94) (CSS) | 0,4 detik (terukur di CSS) | cubic-bezier(.25,.46,.45,.94) (terukur di CSS) | Terverifikasi |
| 10 | Pop-up lokasi + sign-up hilang setelah reload, dialog cookie tetap (teramati) | tidak tercatat (perubahan antar load, durasi tidak diukur) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 7/20.
