# Spesifikasi — Solstice Works 21 (#948, SiteInspire)

- Situs: Solstice Works 21 — https://solsticeworks21.example
- Redirect: tidak ada (homepage); /about → homepage (https://solsticeworks21.example); /blog → off-site https://solsticeworks21.example /careers → https://solsticeworks21.example /pricing dan /contact tanpa redirect
- Judul tab: homepage "Solstice Works 21 | Women's Premium Essentials"; /pricing "404 Not Found – Solstice Works 21"; /about "Solstice Works 21 | Women's Premium Essentials"; /blog "Solstice Works 21 Fewer Solstice Works 21 - Fewer, Solstice Works 21 celebrates a style of life valuing a simpler, smarter way."; /contact "404 Not Found" (halaman error polos); /careers "Careers – Solstice Works 21"
- H1 per halaman: homepage 1 (structure-only "Solstice Works 21 | Women's Premium Essentials"), /pricing 0, /about 1 (homepage), /blog 0, /contact 0, /careers 1 ("Careers")
- Video per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 1 ("Greenhouse Job Board")
- Gambar per halaman (browser): homepage 3 decoded + 6 pending saat sampling pertama, lalu 10 decoded, 0 pending, 0 unavailable setelah scroll/reload; /pricing 9 decoded, 0 pending; /blog 13 decoded, 0 pending; /careers 4 decoded, 0 pending; /contact 0 gambar

## Inspeksi terminal
Homepage curl 363.028 byte; CSS utama theme.css 240.571 karakter (5 file yang dicek total 250.578 karakter; situs memakai 23 file CSS). Raw HTML: 0 `<video>`, 22 `<img>`, 1 `<h1>` (visually-hidden "Solstice Works 21 | Women's Premium Essentials"), 0 `<iframe>`. Literal "USD" 65× — semuanya di JSON/konfigurasi (data-currency, shop_currency, currencyCode), bukan teks utama. Font: StyreneA-Regular-Web, StyreneA-Light-Web, Panama Monospace. Animasi: variantSelectorInfoOpening .3s ease-in-out forwards / Closing .15s ease-in-out forwards; shopTheLookDotKeyframe 1.4s ease-in-out infinite; bouncingSpinnerAnimation 1.4s infinite ease-in-out both; buttonFromLeftToRight/RightToLeft/TopToBottom .5s ease-in-out forwards; cartEmptyOpening .8s cubic-bezier(.215,.61,.355,1); lazyLoader 3s infinite; lds-ellipsis1/2/3 .6s infinite; loading-dots 1s steps(4,end) infinite; testimonialOpening .4s cubic-bezier(.25,.46,.45,.94) .8s forwards; testimonialClosing .4s cubic-bezier(.55,.055,.675,.19) forwards. Transition tersering: opacity .3s ease-in-out (7×), transform .2s ease-in-out (6×), all .3s ease-in-out (6×); easing tersering ease-in-out (111×). Keyframes: bouncingSpinnerAnimation, buttonFromLeftToRight, buttonFromRightToLeft, buttonFromTopToBottom, cartEmptyOpening, lazyLoader, lds-ellipsis1, lds-ellipsis2, lds-ellipsis3, loading-dots, shareItemAnimation, shopTheLookDotKeyframe, testimonialClosing, testimonialOpening, variantSelectorInfoClosingAnimation, variantSelectorInfoOpeningAnimation. Breakpoint: min-width 641px (66×), 1008px (34×), 1140px (29×).

## Halaman utama (index.html)
- H1 structure-only "Solstice Works 21 | Women's Premium Essentials" (visually-hidden); header terlihat menampilkan logo "Solstice Works 21". H3: "Bags", "Small Leather Goods", "Accessories", "New Arrivals". H2: "New Structured Totes", "Cherry Capsule", "CONTACT US", "CUSTOMERS", "COMPANY". "Fewer, Solstice Works 21" adalah teks biasa, bukan heading. Dua tautan hero tidak punya teks heading di struktur halaman.
- Announcement bar: "Black Friday Event: Up to 30% off almost everything."
- Navigasi utama: "Shop", "Bags", "Small Leather Goods", "Build Your System", "New Arrivals", "Gift Guide", "Black Friday", "Search", "Stores", "My Account", "Saved", tas "0".
- Hero: panel foto banner Black Friday ("BLACK FRIDAY IS HERE", "BESTSELLERS GOING FAST", "UP TO 30% OFF ALMOST EVERYTHING", "SHOP NOW →") dan banner gift guide (alt: "Holiday gift guide banner that reads 'Fewer, Solstice Works 21 gifts under $500'.").
- Tile kategori: "Bags", "Small Leather Goods", "Accessories", "New Arrivals" (masing-masing dengan gambar). Koleksi: "New Structured Totes" (alt gambar sama), "Cherry Capsule" (alt gambar sama).
- Footer sign-up: "Join us in living fewer, better. Every day." dan "By signing up, you agree to Solstice Works 21’s" + tautan "Privacy Policy", "Terms of Service".
- TIDAK ADA nama produk individu, tahun, atau tagline produk. TIDAK ADA harga produk — hanya angka promo "Up to 30% off almost everything" dan 15% off pembelian pertama "$150+" di pop-up. TIDAK ADA testimoni.
- Pop-up sign-up ("POPUP Form") di SETIAP halaman Solstice Works 21, menutupi tengah dan meredupkan latar: panel kiri "SHOP UP TO 30% OFF ALMOST EVERYTHING"; panel kanan "Black Friday Event" / "Don't miss out, sign up for updates. Plus, get 15% off your first $150+ full-price purchase."; field "Email Address"; tombol "NEXT STEP"; kontrol "Close dialog". Tidak didismiss; halaman di belakangnya tidak bisa di-scroll melewati baris kategori. Setelah reload, pop-up muncul lagi dan blokir yang sama terulang.
- TIDAK ADA cookie/privacy banner di homepage maupun sub-halaman.
- Footer kontak: telepon "+1 (844) 326-6005"; jam "Mon-Fri 9am-3pm PT"; "Email Us" hanya teks tautan (TIDAK ADA alamat email tampil sebagai teks); TIDAK ADA alamat jalan/kode pos. Tautan footer lain: "Start a Return", "Return Policy", "FAQ", "Catalogs and Mailers", "Do Not Sell My Info", "About Group Gifting", "Refer A Friend", "About Us", "For Women, By Women", "Our Leather", "Sustainability", "Revive: Shop Preloved", "Careers", "Privacy Policy", "Terms", "Accessibility", "© Solstice Works 21"; selector negara/wilayah "UNITED STATES (USD $)" → dibangun deskriptif "United States (US dollar)".
- Keterbatasan observasi: footer dibaca dari struktur halaman, BUKAN dicapai secara visual — pop-up yang tidak didismiss memblokir scroll. Dicatat di sini dan di build.

## Sub-halaman
- /pricing: 404 bermerek Solstice Works 21. Intro "That page doesn't exist, but we found something better." H3 "Bags", "Small Leather Goods", "New Arrivals", "Gifting"; H2 "Find Your Work Bag", "Organization Capsule"; H2 footer "CONTACT US", "CUSTOMERS", "COMPANY".
- /about: redirect ke homepage — dibangun sebagai homepage + panel catatan redirect.
- /blog: redirect OFF-SITE ke solsticeworks21.example — dibangun sebagai halaman catatan: header "Solstice Works 21", navigasi "Collection Launches", "Sustainability", "Shop solsticeworks21.example"; TIDAK ADA H1; 10 judul artikel H2 pertama sesuai urutan; teks pembuka diringkas ("Fewer, Solstice Works 21" sebagai cara hidup yang lebih sederhana dan cerdas; waktu adalah kemewahan baru).
- /contact: 404 polos tanpa merek — "Something went wrong."; H3 "What happened?"; "404 Not Found"; H3 "What can I do?"; tautan "Return to the previous page." Tanpa header/footer Solstice Works 21, gambar, video, atau iframe.
- /careers: LIVE di /pages/careers. H1 "Careers"; gambar kantor dengan alt "Modern office with a desk, chairs, couch, and a large wall art."; iframe "Greenhouse Job Board"; area "Create a Job Alert" hanya sebagian terlihat di tepi bawah viewport. TIDAK ADA paragraf pengantar di atas.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | tidak tercatat | Terverifikasi |
| 2 | 22 <img> di HTML mentah | 22 <img> di HTML mentah | tidak tercatat | Terverifikasi |
| 3 | 1 <h1> di HTML mentah (structure-only) | 1 <h1> di HTML mentah | tidak tercatat | Terverifikasi |
| 4 | 0 <iframe> di HTML mentah | 0 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 5 | Pop-up sign-up di setiap halaman, scroll terkunci (teramati) | scroll terkunci oleh pop-up (teramati) | tidak tercatat | Terverifikasi |
| 6 | Pop-up muncul setelah load / scroll pertama (teramati) | tidak tercatat (kemunculan saja, durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 7 | Animasi testimonialOpening (CSS) | 0,4 detik (terukur di CSS) | cubic-bezier(.25,.46,.45,.94) (terukur di CSS) | Terverifikasi |
| 8 | Animasi lazyLoader (CSS) | 3 detik (terukur di CSS) | tidak tercatat (easing tidak diset di shorthand) | Terverifikasi |
| 9 | Transition tersering opacity .3s ease-in-out (CSS) | 0,3 detik (terukur di CSS) | ease-in-out (terukur di CSS) | Terverifikasi |
| 10 | Footer tidak tercapai secara visual karena pop-up (teramati) | tidak tercatat (bukan fakta timing) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 7/20.

## §12 Catatan lain
- Raw-vs-browser: 0 `<video>` mentah vs 0 browser; 22 `<img>` mentah vs 3 decoded + 6 pending saat sampling pertama, lalu 10 decoded 0 pending; 1 `<h1>` mentah (visually-hidden) vs 1 H1 browser (structure-only); 0 `<iframe>` mentah vs 0 browser di homepage (1 iframe "Greenhouse Job Board" hanya di /careers).
- Literal "USD" 65× di HTML mentah — semuanya di JSON/konfigurasi; TIDAK ADA token "USD" di HTML/CSS/JS build. Selector footer live "UNITED STATES (USD $)" dibangun deskriptif "United States (US dollar)".
- TIDAK ADA harga produk, testimoni, atau alamat email/pos di situs ini. "Email Us" hanya teks tautan.
- Pop-up muncul di setiap halaman dan tidak pernah didismiss — footer dibaca dari struktur halaman, bukan dicapai secara visual.
