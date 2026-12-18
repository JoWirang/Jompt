# Spesifikasi — Beacon Labs Co (#921, SiteInspire)

- Situs: Beacon Labs Co — https://beaconlabsco.example
- Redirect: homepage https://beaconlabsco.example → https://beaconlabsco.example (United States / English); /pricing, /about, /blog, /contact → /us/en/... (404); /careers → /us/en/careers (live)
- Judul tab: homepage "Outdoor Clothing, Technical Outerwear, & Accessories | Beacon Labs Co United States"; /pricing, /about, /blog, /contact "Not Found"; /careers "Beacon Labs Co Careers | Join The Team | Beacon Labs Co United States"
- H1 per halaman: homepage 1, /pricing 1, /about 1, /blog 1, /contact 1, /careers 1
- Video per halaman (browser): semua 0
- Iframe per halaman (browser): semua 0
- Gambar per halaman (browser): homepage 2–5 decoded per viewport, 0 pending, 0 unavailable; 404 pages 0 decoded, 0 pending, 0 unavailable; /careers 1 decoded, 0 pending, 0 unavailable

## Inspeksi terminal
Homepage curl 490.735 byte (Next.js, `content-pages-app/_next/static/css/`); CSS 5 file, total 148.154 karakter (4 lokal + font host amb0fbb.css). Raw HTML: 0 `<video>`, 18 `<img>`, 1 `<h1>` ("Black Friday is here" — huruf kecil di mentah, dirender huruf besar oleh CSS `preserveCase_false` / text-transform), 0 `<iframe>`, literal "USD" 0×. Font: DIN-style sans / condensed sans / condensed sans (hosted), serif display, display grotesque sans. Warna tersering: #fff, #000, #e9e9e9, #1a1a1a. Breakpoint: min-width 576 / 768 / 992 / 1200 / 1440 px; container max-width tersering 1520px. Animasi terukur: Modal fadeIn 0.3 detik ease-out, Modal slideInFromRight 0.6 detik, Modal slideUp 0.3 detik, Spinner 0.6 detik linear infinite, swiper-preloader-spin 1 detik linear infinite, dua animasi 0.5 detik linear. Transition tersering: 0.2 detik (19×) dan 0.3 detik (15×) — background-size 0.3 detik, background-color 0.25 detik ease-in-out / 0.2 detik ease, opacity 0.3 detik ease / 0.2 detik. Header `position:fixed` ada di CSS (9 aturan).

## Halaman utama (index.html)
- H1: "BLACK FRIDAY IS HERE".
- Top banner: "Black Friday Sale: Up to 40% off | Free shipping". Navigasi: "Women", "Men", "Footwear", "Equipment", "Velora", "Discover", "Sale", "Search", "My Account", "Shopping Bag" (dengan "0").
- Hero: "Don't miss the drop. Shop up to 40% off.", "Get up to 40% off our bestselling gear.", tautan "Shop women's" dan "Shop men's". Returns: "Free returns" — pembelian dari 5 November dapat dikembalikan sampai 24 Januari 2027 (paragraf diringkas).
- H2 "BLACK FRIDAY FOOTWEAR" — "Lightweight, all terrain styles up to 40% off."
- H2 "SPEAK IN TURNS" — Switchback jacket; "The iconic Switchback jacket is back."
- H3 "The 2026 gift guide" — "Give them the gear you’d take into the mountains.", tautan "All gifts".
- H3 "Velora" (heading berisi logo Beacon Labs Co; teks wordmark yang terlihat "Velora") — "Constructed for the experience of winter.", tautan "Women's", "Men's", "Shop collection".
- H3 "The updated Cover Cardigan" — "Technical, durable fleece for layerable warmth on and off trail."
- H2 "BLACK FRIDAY SALE" (ReNEST Resale) — "Get an extra 20% off plus free shipping on RESALE."
- H2 "NEVER MISS A DROP" — "Get the Beacon Labs Co app and enable alerts for new product launches.", tautan "Download now".
- Footer newsletter: "GET YOUR WEEKLY DOSE OF ADVENTURE", "Receive updates on product drops, exclusive offers, events, and more - delivered right to your inbox", field email + tombol "SIGN ME UP" (disabled). Grup footer: "HELP" (Customer Support Centre, General FAQ, Contact Us, Shipping & Delivery), "MY ACCOUNT", "SHOP MORE", "ABOUT US". Sosial: Instagram, YouTube, Facebook, TikTok. Tautan: "Cookie Policy", "Privacy Policy", "Terms & Conditions", "Accessibility", "Sitemap"; "beaconlabsco.example", "beaconlabsco.example", "beaconlabsco.example", "beaconlabsco.example". "Beacon Labs Co - an Summit Group Brand". TIDAK ADA email/alamat/telepon di footer.
- Cookie banner TIDAK ADA di homepage, reload, atau sub-halaman. Footer berisi tombol "Your Privacy Choices" dan tautan "Cookie Policy" dan "Privacy Policy".
- Harga: TIDAK ADA harga produk / angka mata uang di homepage — hanya penawaran persentase ("Up to 40% off", "Get an extra 20% off plus free shipping on RESALE").
- Testimonial: TIDAK ADA.
- Gerakan: tidak ada gerakan video/carousel/animasi yang jelas teramati di tampilan diam; header/navigasi tetap terlihat di atas saat scroll.

## Sub-halaman
- /pricing (pricing.html): 404 live. H1: "404". H2: "Oops, we can't find the page you're looking for." Tautan: "Visit Our Home Page" dan "Need Help? Contact Us". 0 video, 0 iframe, 0 gambar decoded.
- /about (about.html): 404 live, SAMA seperti /pricing, /blog, /contact. H1: "404". H2: "Oops, we can't find the page you're looking for." 0 video, 0 iframe.
- /blog (blog.html): 404 live, SAMA seperti /pricing, /about, /contact. H1: "404". H2: "Oops, we can't find the page you're looking for." 0 video, 0 iframe.
- /contact (contact.html): 404 live, SAMA seperti /pricing, /about, /blog. H1: "404". H2: "Oops, we can't find the page you're looking for." 0 video, 0 iframe.
- /careers (careers.html): live. H1: "BEACON LABS CO CAREERS". H2 di bawah hero: "Be a part of this". Intro diringkas: komunitas problem-solvers, "Leave It Better", menghormati alam luar. Tautan: "Explore All Careers", "Explore Careers In Retail", "Explore Careers In Corporate", "Explore Careers In Distribution". Hero: area hero besar awalnya putih kosong saat load pertama (hanya header dan "BEACON LABS CO CAREERS" terlihat); saat dilihat lagi beberapa saat kemudian foto hero (orang-orang di ruang rapat dengan laptop) sudah termuat dan tampil normal. Tidak ada kegagalan persisten. 0 video, 0 iframe, 1 gambar decoded.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Header tetap terlihat saat scroll | header position:fixed (terverifikasi di CSS) | tidak tercatat | Terverifikasi |
| 2 | Hero Black Friday (foto diam, tanpa gerakan) | tidak tercatat (tidak ada gerakan teramati) | tidak tercatat | Terverifikasi |
| 3 | 0 video di homepage (browser) | 0 video di homepage (teramati) | tidak tercatat | Terverifikasi |
| 4 | 0 iframe di semua halaman (browser) | 0 iframe di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 5 | Hero /careers putih kosong saat load pertama, foto termuat kemudian | tidak tercatat (render tertunda tanpa durasi terukur; teramati) | tidak tercatat | Terverifikasi |
| 6 | Animasi modal fadeIn (CSS) | 0.3 detik (terukur di CSS) | ease-out (terukur di CSS) | Terverifikasi |
| 7 | Spinner loading (CSS) | 0.6 detik linear infinite (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 8 | Swiper preloader spin (CSS) | 1 detik linear infinite (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 9 | Transition tersering (CSS) | 0.2 detik (terukur di CSS) | ease (terukur di CSS) | Terverifikasi |
| 10 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 11/20.

## §12 — Catatan dan perbedaan mentah-vs-browser
- H1 mentah "Black Friday is here" (huruf kecil) vs browser "BLACK FRIDAY IS HERE" — CSS `preserveCase_false` / text-transform membuat huruf besar; build mengikuti browser.
- Raw HTML: 0 `<video>`, 18 `<img>`, 1 `<h1>`, 0 `<iframe>` — browser: 0 video, 0 iframe, homepage 2–5 gambar decoded per viewport.
- /pricing, /about, /blog, /contact semuanya 404 dengan template yang sama.
- Hero /careers putih kosong saat load pertama lalu foto termuat — bukan kegagalan persisten.
- Tidak ada harga produk di homepage — hanya persentase diskon.
