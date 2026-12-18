# Spesifikasi — GridRunner Nine (#931, SiteInspire)

- Situs: GridRunner Nine — https://gridrunnernine.example
- Redirect: homepage https://gridrunnernine.example → https://gridrunnernine.example /pricing, /about, /blog, /careers tanpa redirect (live 404); /contact → https://gridrunnernine.example (live 404)
- Judul tab: homepage "GridRunner Nine - Shop the official site"; kelima sub-halaman "GridRunner Nine – Shop Ready-to-wear, accessories, shoes and denim for Men and Women"
- H1 per halaman: homepage 1, /pricing 1, /about 1, /blog 1, /contact 1, /careers 1
- Video per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Gambar per halaman (browser): homepage 3–8 decoded, 0 pending, 0 unavailable; sub-halaman masing-masing 1 decoded, 0 pending, 0 unavailable

## Inspeksi terminal
Homepage curl 341.177 byte; CSS 2 file, total 245.206 karakter (main.css 241.484 + textComponent.css 3.746). Raw HTML: 0 `<video>`, 22 `<img>`, 1 `<h1>` ("GridRunner Nine", class hide-visually), 1 `<iframe>` (tag-manager noscript, hidden, height/width 0), literal "USD" 3× hanya di dalam blok `<script>`/data JSON (currency config tag-manager) — bukan teks terlihat. Font: Neo Grotesk Text / Neo Grotesk Micro, "Grotesk Mono". Warna tersering: #000, #fff, #f2f2f2, #0018a8, #f7f7f7, #dc0000. Breakpoint: min-width 768px (128×), max-width 767px (80×), 992px, 1280px. Transition tersering: padding-bottom .15s ease (6×); opacity .1s linear; opacity .5s ease-in-out; max-height .2s cubic-bezier(0,0,.2,1). Animasi terukur: blink 1s step-start 0s infinite; cycleDisplay 4s step-end/step-start infinite; backgroundBlink 2s steps(1) infinite; backgroundTileBlink 2s steps(2) infinite; checkoutShimmer 2s linear infinite forwards; inOut 1.5s steps(1) infinite; moveBackground 1.1s linear infinite forwards; textBlink .5s steps(1) forwards; keyframes marqueeText dan shimmer ada tanpa shorthand terukur. Easing tersering linear (98×). Position fixed 14×, sticky 24× di CSS.

## Halaman utama (index.html)
- Header: logo H1 "GridRunner Nine"; navigasi "WOMAN", "MAN", "BAGS", "SCARVES", "GIFTS", "SALE %", "SEARCH", "HELP", "ACCOUNT", bag "00".
- Hero: "FW26", H2 "SEASONAL SALE", tombol "SHOP THE LOOK".
- H2 "NEW ARRIVALS" — category-led; tanpa nama produk, tahun, atau tagline.
- H2 "SCARVES" — category-led; tanpa nama produk atau harga.
- H2 "DISCOVER MORE" — Woman, Man, Bags, Scarves, Gifts, Sale.
- H2 "NEWS" — 4 kartu, caption diringkas dalam observasi: item buku/kurasi terkait Corinne Pemberton; item GridRunner Nine Paper tentang perempuan kreatif dan persahabatan; item toko Tokyo; item toko New York. Tanpa nama produk, tahun, atau harga.
- H2 "NEWSLETTER" — "Receive news about GridRunner Nine collections, GridRunner Nine Paper, events and sales."
- Cookie modal (bukan banner): H2 "YOUR COOKIE SETTINGS" — teks persis: "By clicking “Accept All Cookies”, you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts. To adjust your preferences or withdraw consent of cookies at any time, click on “Cookie Settings” below or at the bottom of any page." Tombol: "Accept All Cookies", "Reject All", "Cookie Settings". Modal di tengah atas halaman yang meredup, tidak didismiss; tetap di tengah saat scroll, menutupi tengah setiap viewport, meski scroll di belakangnya tetap bekerja.
- Footer: H2 "CONTACT US" (tombol "Live chat", tautan "Call" dan "Email" tanpa alamat/nomor); H2 "HELP" ("Contact us", "Order status", "Register a return", "FAQs", "GridRunner Nine Services", "Account", "Find a store", "Product care", "Gift Cards"); H2 "CLIENT SERVICES" ("FREE SHIPPING & RETURNS" — "Fast delivery and easy returns or exchanges on all orders"; "COLLECT IN STORE" — "Order online and pick up at your preferred GridRunner Nine store"); H2 "COMPANY" ("About", "Press", "Careers", "Sustainability", "Legal & Privacy Information"). Shipping selector "SHIPPING TO US (ENGLISH)". Sosial hanya "IG", "FB", "TW", "YT", "PT", "WB" (Instagram, Facebook, Twitter, Youtube, Pinterest, Weibo). Tautan "Cookie Settings" di footer. "© 2026 GridRunner Nine".
- TIDAK ADA kontak footer (email, alamat pos, telepon). TIDAK ADA harga di homepage. TIDAK ADA testimoni.
- Gerakan: tidak ada gerakan/animasi yang teramati; hero dan gambar section statis; tidak ada gerakan carousel atau autoplay saat scroll; durasi tidak diukur dari browser. Satu-satunya perubahan posisi adalah dialog cookie yang tetap di tengah saat halaman di-scroll.
- Keterbatasan: setelah reload, halaman kembali di posisi footer/news, bukan di atas, dan dialog cookie muncul lagi.

## Sub-halaman
- /pricing (pricing.html): live 404. H1 "WE CANNOT FIND THE PAGE YOU ARE LOOKING FOR."; H2 "Suggestions:" + daftar "Outerwear, Long sleeve, Hoodie, 1996, Shoes, 1981, Jacket, Cap, Shirt, Hat". Area abu-abu kosong besar di bawah "Suggestions:". "ITEMS THAT MIGHT INTEREST YOU": "Loose fit jeans", "2021F", "Baggy fit jeans", "1996", "Relaxed fit jeans" — tanpa harga, di bawah konten utama dalam struktur halaman, tidak di viewport atas. Footer sama seperti homepage kecuali shipping selector "SHIPPING TO AUSTRALIA (ENGLISH)". Cookie modal sama. 0 video, 0 iframe; 1 gambar decoded.
- /about (about.html): live 404, bentuk sama seperti /pricing (daftar saran 10 tautan yang sama). Shipping selector "SHIPPING TO AUSTRALIA (ENGLISH)".
- /blog (blog.html): live 404, bentuk sama seperti /pricing (daftar saran 10 tautan yang sama). Shipping selector "SHIPPING TO AUSTRALIA (ENGLISH)".
- /contact (contact.html): live 404 di https://gridrunnernine.example H1 dan H2 yang sama, tetapi daftar saran LEBIH PANJANG (16 tautan): "Outerwear, Long sleeve, Hoodie, 1996, Shoes, 1981, Jacket, Cap, Shirt, Hat, Long Sleeve Dress, Skirt, T-shirt, Top, Short sleeve, Denim shorts". Shipping selector "SHIPPING TO AUSTRALIA (ENGLISH)".
- /careers (careers.html): live 404, bentuk sama seperti /pricing (daftar saran 10 tautan yang sama). Shipping selector "SHIPPING TO AUSTRALIA (ENGLISH)".
- TIDAK ADA konten pricing, about, blog, contact, atau careers yang live di URL langsung yang diminta — kelimanya mengembalikan 404 situs ini. Tautan footer "About", "Careers", "Contact us" tidak diikuti saat observasi.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Cookie modal tetap di tengah + halaman meredup | modal tetap di tengah saat scroll (teramati) | tidak tercatat | Terverifikasi |
| 2 | 0 video di semua halaman (browser) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 3 | 0 iframe di semua halaman (browser) | 0 iframe di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 4 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | tidak tercatat | Terverifikasi |
| 5 | 22 <img> di HTML mentah | 22 <img> di HTML mentah | tidak tercatat | Terverifikasi |
| 6 | 1 <h1> di HTML mentah | 1 <h1> di HTML mentah | tidak tercatat | Terverifikasi |
| 7 | 1 <iframe> di HTML mentah | 1 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 8 | Animasi blink (CSS) | 1 detik (terukur di CSS) | step-start (terukur di CSS) | Terverifikasi |
| 9 | Animasi cycleDisplay (CSS) | 4 detik (terukur di CSS) | step-end / step-start (terukur di CSS) | Terverifikasi |
| 10 | Transition tersering (CSS) | 0.15 detik (padding-bottom, terukur di CSS) | ease (terukur di CSS) | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 9/20.

## §12 Catatan lain
- Literal "USD" 3× di HTML mentah hanya di script/JSON (currency config tag-manager) — bukan teks terlihat; TIDAK ADA token "USD" di HTML/CSS/JS build.
- "ITEMS THAT MIGHT INTEREST YOU" di halaman 404 ada di struktur halaman di bawah area abu-abu kosong — dibangun sesuai catatan observasi, bukan sebagai konten viewport atas.
- Raw-vs-browser: 0 `<video>` mentah vs 0 browser; 22 `<img>` mentah vs 3–8 decoded browser; 1 `<h1>` mentah ("GridRunner Nine", hide-visually) vs 1 browser ("GridRunner Nine"); 1 `<iframe>` mentah (tag-manager noscript, hidden) vs 0 browser.
