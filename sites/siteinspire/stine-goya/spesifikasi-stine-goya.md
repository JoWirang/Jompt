# Spesifikasi — Bramble Labs 546 (#950, SiteInspire)

- Situs: Bramble Labs 546 — https://bramblelabs546.example (situs Denmark, copy apa adanya)
- Redirect: tidak ada; /pricing, /about, /blog, /contact, /careers tanpa redirect
- Judul tab: homepage "Bramble Labs 546 | Officiel Webshop | Tøj & Accessories"; /pricing, /about, /blog, /contact, /careers "404 Ikke fundet"
- H1 per halaman: homepage 0, /pricing 1 ("404 PAGE NOT FOUND"), /about 1, /blog 1, /contact 0 ("Der gik noget galt." — level heading tidak dicatat eksplisit, dibangun sebagai teks biasa mengikuti perlakuan halaman error polos di batch ini seperti Khaite /contact), /careers 1
- Video per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0 (kontrol chat "Åbn chat" ada di footer, tetapi tidak ada iframe untuk itu di konten halaman)
- Gambar per halaman (browser): homepage 1 gambar pending saat scroll (390×500 px), lalu 2 decoded dan 0 pending di tampilan berikut; 404 site-template masing-masing 1 decoded; /contact 0 gambar

## Inspeksi terminal
Homepage curl 351.712 byte; CSS 3 file, total 394.045 karakter (main.css 379.886 + fonts.css 349 + accelerated-checkout-backwards-compat.css 13.812). Raw HTML: 0 `<video>`, 45 `<img>`, 0 `<h1>`, 0 `<iframe>`. Literal "USD" 5× — semuanya di JSON/konfigurasi (daftar mata uang, atribut data-currency selector negara), bukan teks terlihat. Font: "Rise-Regular" (serif), "AkkuratMonoLL-Regular" (sans-serif/monospace). Animasi: rotating-circular-text 18s linear infinite (juga tertulis salah eja "rotating-ciruclar-text" 18s linear infinite di CSS); cta-mobile-total-2 4s infinite; cta-mobile-total-3 6s infinite; shopify-dash 1.4s ease-in-out infinite; shopify-rotator 1.4s linear infinite; skeleton 4s ease infinite. Transition tersering: background-color .4s cubic-bezier(.25,.46,.45,.94), color .4s cubic-bezier(.25,.46,.45,.94) (21×); easing tersering cubic-bezier(.165,.84,.44,1) (663×). Keyframes: acceleratedCheckoutLoadingSkeleton, cta-mobile-total-2, cta-mobile-total-3, hero-campaign-desk-slide-in, hero-countdown-text-slide-in, hero-v2-text-slide-in, image-animate-in, rotating-circular-text, shopify-dash, shopify-rotator, spin. Breakpoint: max-width 800px (108×), 990px (72×), 749px (35×).

## Halaman utama (index.html)
- TIDAK ADA H1 dan TIDAK ADA H3; H2: "YOU CONTROL YOUR DATA" (dialog cookie), "LOOKS LIKE YOU ARE IN UNITED STATES." (pop-up lokasi), "NYHEDER", "SHOP LOOKET", "SHOP EFTER KATEGORI". TIDAK ADA heading structure-only tanpa teks terlihat.
- Top bar: "ENJOY 30% OFF SELECTED STYLES", "DISCOUNT APPLIED AT CHECKOUT", "SHOP NOW". Wordmark header "Bramble Labs 546". Navigasi: "NYHEDER", "TØJ", "ACCESSORIES", "KJOLER", "THE FESTIVE EDIT", "GIFT GUIDE", "JOURNAL", plus "SHIPPING TO:" dengan country selector.
- Country-selector mismatch: screenshot header menunjukkan "DENMARK", sedangkan page data mencantumkan "AUSTRALIA" sebagai yang dipilih — dicatat keduanya, TIDAK diselesaikan dengan tebakan.
- Hero: foto full-width wanita bergaun floral merah di depan dinding bata, dengan "SHOP PS27" di tepi bawah. Saat load pertama area hero abu-abu polos, lalu foto hero termuat di tampilan berikutnya.
- Copy pendek: "ENJOY 30% OFF SELECTED STYLES"; "DISCOUNT APPLIED AT CHECKOUT"; "SHOP PS27"; "SHOP KJOLER"; "EXPLORE MORE"; "SHOP EFTER KATEGORI"; "VIS ALLE"; "UDFORSK MERE"; "TILMELD DIG VORES NYHEDSBREV OG FÅ 10% RABAT PÅ DIN FØRSTE ORDRE SAMT ADGANG TIL EKSKLUSIVE MEDLEMSFORDELE."
- Campaign tiles: "NYHEDER" — "SHOP PS27"; "KJOLER" — "SHOP KJOLER"; "AW26 CAMPAIGN" — "EXPLORE MORE"; "SS27 RUNWAY" — "EXPLORE MORE".
- 6 produk di bawah "NYHEDER": "Pyjama Shirt - Jade Green / Blush" DKK 2.299,00; "Puff Sleeve Peplum Top - Red Rose Relief" DKK 1.499,00 (label "EXCLUSIVE"); "Statement Asymmetric Top - Wallpaper" DKK 2.399,00; "Sleeveless Fitted Waist Top - Ruby Red" DKK 1.499,00; "Sheer Peplum Top - Flower Polka Dot" DKK 1.799,00; "Back Tie Blouse - Blush Roses On Indigo" DKK 1.999,00.
- 3 produk di bawah "SHOP LOOKET" (pertama diulang dari atas): "Sleeveless Fitted Waist Top - Ruby Red" DKK 1.499,00; "Elevated Pleat Pants - Ruby Red" DKK 1.999,00; "Boxy Jacket - Wallpaper" DKK 2.399,00. Total 9 harga produk, semua dalam DKK. TIDAK ADA harga sale/diskon pada produk; penawaran 30% hanya di top bar.
- Kategori "SHOP EFTER KATEGORI": "KJOLER", "BLUSER & SKJORTER", "BUKSER", "DENIM", "NEDERDELE & SHORTS", "TAILORING", "STRIK", "FRAKKER & JAKKER", "2XS - 3XL", "EXCLUSIVES", "Bramble Labs 546 X UMBRO", "PRE-SPRING 2027", "AUTUMN WINTER 2026", "PRE-FALL 2026"; aksesori: "HUER", "TØRKLÆDER", "STRØMPER", "TASKER", "HÅRACCESSORIES", "GAVEKORT"; gaun: "ALLE KJOLER", "MINI KJOLER", "MIDI KJOLER", "MAXI KJOLER". Label "SHOP EFTER KATEGORI" juga muncul sebagai teks biasa di blok kategori.
- Journal "UDFORSK MERE": "IN CONVERSATION: Bramble Labs 546 & SASKIA NEUMAN", "IN CONVERSATION: Bramble Labs 546 & PETRA KLEIS", "IN CONVERSATION: Bramble Labs 546 & ELVIRA LIND", "SS27 ‘BEFORE’: RUNWAY LOOKS", "AW26 ‘HERE YOU ARE’: CAMPAIGN", "PF26 ‘ARC OF MOTION’: BEHIND THE COLLECTION".
- TIDAK ADA testimoni.
- Cookie dialog (H2 "YOU CONTROL YOUR DATA"): teks panjang persis seperti tercatat; tautan "READ MORE ABOUT COOKIES"; tombol "DECLINE ALL", "ACCEPT ALL ›", "SHOW DETAILS"; toggle "NECESSARY" (checked, disabled), "FUNCTIONAL", "STATISTICAL", "MARKETING".
- Pop-up lokasi: "LOOKS LIKE YOU ARE IN UNITED STATES.", "VISIT OUR US STORE", "STAY ON THIS STORE", "OR CHOOSE ANOTHER STORE:".
- Pop-up sign-up: "GET 30% OFF", "ON SELECTED STYLES", copy newsletter diringkas (30% off pesanan pertama, member benefits eksklusif, akses awal ke sale).
- Setelah reload: kedua pop-up hilang, dialog cookie tetap. Scrolling TIDAK menggerakkan viewport terlihat (6 kali percobaan scroll ~0,7 layar) — overlay menutupi sebagian besar halaman; footer tidak bisa dicapai secara visual di homepage.
- Footer (dari page data + area footer di halaman 404): newsletter sign-up ("EMAIL ADRESSE", "SIGN UP", "I ACCEPT THE TERMS & CONDITIONS AND PRIVACY POLICY."); grup "SUPPORT" ("E-GAVEKORT", "LEVERING", "RETUR", "FORTRYDELSESRET", "FAQ"); "LEGAL" ("VILKÅR OG BETINGELSER", "PERSONDATAPOLITIK", "COOKIES"); "Bramble Labs 546" ("HOUSE OF Bramble Labs 546", "OM Bramble Labs 546", "BUTIKKER", "KONTAKT", "INSTAGRAM", "FACEBOOK"); baris "HOUSE OF Bramble Labs 546"; tombol chat "Åbn chat" (collapsed). TIDAK ADA alamat email, alamat pos, atau nomor telepon.

## Sub-halaman
- /pricing, /about, /blog, /careers: keempatnya 404 template situs yang sama. H1 "404 PAGE NOT FOUND"; intro "THE PAGE YOU REQUESTED DOES NOT EXIST."; header situs, area newsletter/footer oranye, dan dialog cookie ada.
- /contact: halaman error polos berbahasa Denmark yang berbeda, tanpa header/footer/cookie dialog. "Der gik noget galt."; "Hvad skete der?"; "404 Ikke fundet"; "Hvad kan jeg gøre?"; "Gå tilbage til den forrige side."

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

## §12 Catatan lain
- Raw-vs-browser: 0 `<video>` mentah vs 0 browser; 45 `<img>` mentah vs 1–2 decoded per viewport; 0 `<h1>` mentah vs 0 H1 browser; 0 `<iframe>` mentah vs 0 browser.
- Literal "USD" 5× di HTML mentah — semuanya di JSON/konfigurasi; TIDAK ADA token "USD" di HTML/CSS/JS build. Harga produk dalam DKK ditulis apa adanya.
- Country-selector mismatch (screenshot "DENMARK" vs page data "AUSTRALIA") — dicatat keduanya, tidak diselesaikan.
- Keterbatasan observasi: scrolling diblokir overlay yang tidak didismiss — footer homepage berasal dari page data + footer halaman 404, bukan dicapai secara visual.
- TIDAK ADA testimoni, harga sale, atau kontak footer di situs ini.
