# Spesifikasi — Vespera 10 (#926, SiteInspire)

- Situs: Vespera 10 — https://vespera10.example
- Redirect: homepage https://vespera10.example → https://vespera10.example/pricing tanpa redirect (live 404); /about → https://vespera10.example/blog tanpa redirect (live 404); /contact → https://vespera10.example/careers tanpa redirect (live 404)
- Judul tab: homepage "Classic Men’s Clothing | Vespera 10"; /pricing, /blog, /careers "404 Not Found | Vespera 10 - Classic Men’s Clothing"; /about "About Us - Our Story | Vespera 10"; /contact "Help Center & Support Portal | Vespera 10"
- H1 per halaman: homepage 1, /pricing 2, /about 1, /blog 2, /contact 1, /careers 2
- Video per halaman (browser): homepage 0, /pricing 0, /about 1 iframe/video embed [unavailable], /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): homepage 0, /pricing 0, /about 1, /blog 0, /contact 0, /careers 0
- Gambar per halaman (browser): homepage 1 lalu 8–9 decoded, 0 pending, 0 unavailable; /pricing 1 decoded, 0 pending; /about 0 decoded; /blog 1 decoded, 0 pending; /contact 0 decoded; /careers 1 decoded, 0 pending

## Inspeksi terminal
Homepage curl 1.098.613 byte (platform toko); CSS 3 file, total 367.866 karakter (site.styles.css 290.760 + site.styles.index.css 75.169 + kit font eksternal 1.935). Raw HTML: 1 `<video>`, 88 `<img>`, 1 `<h1>` ("Responsibly Built For The Long Haul."), 0 `<iframe>`, literal "USD" 15× hanya di dalam blok `<script>`/data JSON (konfigurasi mata uang platform toko) — bukan teks terlihat. Font: font mono slab (stand-in) + var(--font-face-sans/serif/mono). Warna tersering: #fff, #0f2130, #999, #eee, #3d8144. Breakpoint: min-width 1000px (196×), 600px (119×), 1200px, 1442px. Transition tersering: filter .3s (8×), background-color .2s linear (4×); easing tersering ease-in-out (36×). Keyframes: edd-pulse 2s cubic-bezier(.4,0,.6,1) infinite, swiper-preloader-spin 1s linear infinite; keyframes modalFadeIn/fadeIn* ada tanpa durasi di shorthand. Header `position:fixed` (13×) dan `position:sticky` (3×) ada di CSS.

## Halaman utama (index.html)
- Promo bar: "20% OFF YOUR 1ST PURCHASE" dan "BLACK FRIDAY IS LIVE: SHOP 20% OFF SELECT STYLES".
- Header: logo "Vespera 10", navigasi "New & Featured", "Shirts & Sweaters", "Bottoms", "Outerwear", "Accessories", "Sale", "About", "Help".
- Hero: "LIVE THROUGH MONDAY", H2 "BLACK FRIDAY SALE", "20% OFF SELECT STYLES, PLUS NEW GEAR IN LAST CALL.", tombol "SHOP THE SALE".
- H2 "Unparalleled craftsmanship, unbeatable discounts" — paragraf banner di bawahnya diringkas dalam observasi (bukan dikutip penuh): menyajikan sale sebagai kesempatan memperoleh barang yang dibuat baik dengan diskon.
- H2 "Shop by Category" — tiles: "Shirts", "Sweaters", "Bottoms", "Outerwear", "Denim", "Jackets & Vests", "Footwear", "Accessories". Tanpa tahun atau harga.
- H1 (tengah halaman, BUKAN di atas): "Responsibly Built For The Long Haul." — paragraf responsibility diringkas dalam observasi: mendeskripsikan barang yang dibuat awet, dengan detail yang dipertimbangkan dan material yang bertanggung jawab; tautan "LEARN MORE ABOUT RESPONSIBILITY".
- H2 "Newest Arrivals" — semua "The Heavy Bag Tee", tagline "A classic tee cut from our breathable, heavyweight slub cotton", tanpa tahun: "The Heavy Bag Tee in Natural", "in Vintage Black", "in Faded Navy", "in Mineral", "in Washed Burgundy", "in Olive Drab", "in Heather Grey", "in Washed White", "in Washed Bone", "in Washed Black", "in Olive" — masing-masing $68.
- H2 "Timeless Staples" — tanpa tahun: "The Heavy Bag Tee in Washed Bone" $68; "The Jack in Navy Birdseye Wool" $148; "The Jack in Camel Birdseye Wool" $148; "The Jack in Charcoal Birdseye Wool" $148; "The Jack in British Khaki Birdseye Wool" $148; "The Heavy Bag Tee in Washed Black" $68; "The Heavy Bag Tee in Washed White" $68; "The Jack in Grey Birdseye Wool" $148; plus warna Heavy Bag Tee lain di atas, masing-masing $68. Tagline The Jack: "A versatile jacket in our wrinkle-resistant birdseye wool".
- H2 "Going, Going, Gone" (Last Call) — tanpa tahun: "The Jack in Dark Forest Birdseye Wool" $148, was $188, "Save 21%", "LOW STOCK"; "The Jack in Navy Birdseye Wool" $148, was $188, "Save 21%", "LOW STOCK"; "The Jack in Charcoal Birdseye Wool" $148, was $188, "Save 21%", "LOW STOCK"; "The Jack in British Khaki Birdseye Wool" $148, was $188, "Save 21%" (tanpa LOW STOCK); "The Jack in Camel Birdseye Wool" $148, was $188, "Save 21%", "LOW STOCK"; "The Jack in Grey Birdseye Wool" $148, was $188, "Save 21%", "LOW STOCK".
- H2 "The Fabrics Of Fall" — tiles: "Twill", "Corduroy", "Denim", "Wool", "Flannel", "Organic Cotton", "Canvas", "Linen". Tanpa tahun, harga, atau nama produk.
- H2 "North By Northwest" — diringkas dalam observasi: menyajikan koleksi musiman; tautan "Shop New Arrivals".
- H2 "Latest from Dispatch" — artikel, tanpa harga: "From The Archives: The Jack Jacket" — "Dispatch • Nov 24, 2026"; "The Field Guide To Layering" — "Dispatch • Nov 17, 2026"; "From The Archives: The Chore Coat" — "Dispatch • Nov 10, 2026"; "The 2026 Holiday Gift Guide" — "Dispatch • Nov 4, 2026".
- H2 "Words From The Wild" — NAMA SAJA, tanpa teks testimoni yang dikutip: Owen K. — The Heavy Bag Tee; Liam T. — The Jack; Noah R. — The Ojai Jacket; Eli M. — The Jack; Sam W. — The Heavy Bag Tee; Theo B. — The Jack; Caleb F. — The Heavy Bag Tee; Miles G. — The Jack; Ross V. — The Ojai Jacket; Dean L. — The Jack; Hugo P. — The Jack; Ivan C. — The Ojai Jacket.
- H2 structure-only "Vespera 10 footer quick links Vespera 10 Logo" — TIDAK tampil terlihat; hanya logo footer "Vespera 10" yang terlihat.
- H3: "Sign up for marketing emails to receive 20% off your first purchase.", "ABOUT", "HELP", "SUPPORT", "THE COMMON CLUB".
- Pop-up (bukan cookie): "JOIN THE COMMON CLUB", "Get 20% off your first order and enjoy exclusive access to releases and events.", "SIGN UP WITH EMAIL", "Already a member? Log in." — tidak didismiss; muncul setelah scroll pertama, halaman di belakangnya meredup, scroll terkunci.
- Footer: "We’d love to engage in some good old fashioned conversation. Available 7 days, 9am–5pm Pacific"; "TEXT (555) 010-4821"; tautan "Email Us" tanpa alamat email; "Start a Chat"; sosial Reddit, Instagram, Facebook, Spotify; "©2009–2026 Vespera 10®". TIDAK ADA alamat pos.
- Cookie banner: TIDAK ADA di homepage atau sub-halaman mana pun.
- Harga ditulis dengan "$" apa adanya (dolar AS; literal "USD" tidak tampil sebagai teks terlihat — 15× di HTML mentah hanya di script/JSON).
- Gerakan: tidak ada gerakan yang teramati di screenshot; satu-satunya perubahan adalah munculnya pop-up Common Club setelah scroll pertama, setelah itu halaman di belakangnya tidak bergerak meski scroll berulang. Tidak ada autoplay, gerakan carousel, atau gerakan video yang teramati. Durasi tidak diukur dari browser.
- Keterbatasan: pop-up menutupi tengah setiap screenshot berikutnya sehingga section bawah homepage tidak bisa diperiksa visual sepenuhnya, meski teksnya ada di page listing; footer dicatat dari page listing.

## Sub-halaman
- /pricing (pricing.html): live 404. H1 "404 Not Found"; H1 "Sorry, that page isn’t available". Foto pantai berbatu di atas heading kedua. Tanpa intro lain. 0 video, 0 iframe; 1 gambar decoded, 0 pending.
- /about (about.html): live di /pages/about-us. H1 "Responsibly Built For The Long Haul". Intro diringkas: perusahaan mengambil sepuluh tahun umpan balik dan membangun barang agar dibuat sempurna dan bertanggung jawab untuk jangka panjang. Video embed tercatat "Embedded Video: Vespera 10 - 10 Years" (tercantum [unavailable]; tanpa kontrol video terlihat; area hero tampak sebagai foto diam). H2 berikutnya: "Products That WearinNotOut". 1 iframe/video embed, 0 gambar decoded.
- /blog (blog.html): live 404, bentuk sama seperti /pricing: H1 "404 Not Found"; H1 "Sorry, that page isn’t available"; tanpa intro lain. 0 video, 0 iframe; 1 gambar decoded, 0 pending.
- /contact (contact.html): live di /blogs/help-center. H1 "Help Center"; H2 "TOPICS". Topik: "General", "Orders", "Returns & Exchanges", "Shipping & Delivery", "Gift Cards", "Wholesale & Partnerships". Field pencarian tampak berisi "Ret", meski tidak ada yang diketik saat observasi. Area putih kosong besar di atas screenshot; H1 tidak tampil terlihat di sana meski ada di page listing. 0 video, 0 iframe; 0 gambar decoded.
- /careers (careers.html): live 404, bentuk sama seperti /pricing dan /blog: H1 "404 Not Found"; H1 "Sorry, that page isn’t available"; tanpa intro lain. 0 video, 0 iframe; 1 gambar decoded, 0 pending.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Pop-up "JOIN THE COMMON CLUB" muncul + scroll terkunci | scroll terkunci oleh pop-up (teramati) | tidak tercatat | Terverifikasi |
| 2 | 1 <video> di HTML mentah | 1 <video> di HTML mentah | tidak tercatat | Terverifikasi |
| 3 | 0 <iframe> di HTML mentah | 0 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 4 | 88 <img> di HTML mentah | 88 <img> di HTML mentah | tidak tercatat | Terverifikasi |
| 5 | 1 <h1> di HTML mentah | 1 <h1> di HTML mentah | tidak tercatat | Terverifikasi |
| 6 | Transition tersering (CSS) | 0.3 detik (transition filter, terukur di CSS) | ease-in-out (tersering di CSS, 36×, terukur di CSS) | Terverifikasi |
| 7 | Animasi edd-pulse (CSS) | 2 detik (terukur di CSS) | cubic-bezier(.4,0,.6,1) (terukur di CSS) | Terverifikasi |
| 8 | Animasi swiper-preloader-spin (CSS) | 1 detik (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 9 | Header position fixed (CSS) | header position:fixed (terverifikasi di CSS) | tidak tercatat | Terverifikasi |
| 10 | Keyframes modalFadeIn/fadeIn* tanpa durasi di shorthand | tidak tercatat (keyframes ada, durasi tidak tercatat di shorthand) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 9/20.

## §12 — Catatan dan perbedaan mentah-vs-browser
- Raw HTML: 1 `<video>`, 88 `<img>`, 1 `<h1>` ("Responsibly Built For The Long Haul."), 0 `<iframe>` vs browser 0 video di homepage, 1 iframe/video embed [unavailable] di /about, 0 iframe di halaman lain — video mentah tidak tampil di tampilan browser.
- Literal "USD" 15× di HTML mentah, semuanya di dalam blok `<script>`/data JSON (konfigurasi mata uang platform toko) — bukan teks terlihat; harga terlihat ditulis dengan "$" apa adanya.
- H1 mentah sama dengan H1 browser ("Responsibly Built For The Long Haul.").
- /pricing, /blog, /careers adalah 404 yang sama persis (dua H1: "404 Not Found" + "Sorry, that page isn’t available").
- H1 homepage berada di tengah halaman, bukan di atas; heading atas adalah H2.
- Pop-up "JOIN THE COMMON CLUB" mengunci scroll — footer dan section bawah dicatat dari page listing, bukan dari screenshot yang discroll penuh.
- /contact: field pencarian tampak berisi "Ret" (tidak ada yang diketik); H1 ada di page listing tapi tidak tampil terlihat di screenshot.
- Testimoni "Words From The Wild": nama + produk saja; teks kutipan tidak tercatat dan tidak dibangun.
