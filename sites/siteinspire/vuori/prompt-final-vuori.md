# Prompt Final — Cinder Works 282 (#918, SiteInspire)

Replikakan situs Cinder Works 282 (https://cinderworks282.example → https://cinderworks282.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab homepage: "Athletic Clothing & Activewear Apparel for Performance – Cinder Works 282".

## Halaman utama
- Top bar: "Free Standard Shipping With Orders Over $75" dan, di momen lain, "Exclusive Holiday Event | See Details". Header: "Sign Up", "Find a Store", "Gift Cards", "US", "New", "Women", "Men", "Accessories", "Gifting", "Explore", "Search Cinder Works 282", "Ask AI", "Account", "My Saved List", "Bag, 0 items". TIDAK ADA H3 di homepage.
- Hero carousel 3 slide (auto-advance 7 detik, terukur). Slide 1 (dibangun sebagai hero): H1 "Exclusive Holiday Event"; H4 "Enjoy 20% off $150+, 25% off $250+, or 30% off $500+ on full-price styles." Slide 2: H2 "The Cinder Works 282 Meta™ Collection"; H4 "Plenty of fabric options, fits, and styles to keep up with any agenda." Slide 3: H2 "Hello, Halo."; H4 "Famous For Its Feel. Now In A New Silhouette." Label "Holiday Favorite". Tombol "Shop Now", "Shop Women's", "Shop Men's".
- Hero image (1904 × 793) pending — panel catatan blok abu-abu kosong.
- H2 "Trending Styles"; label "Twice As Nice", "Top Gift Pick", "Accessories". 10 produk + harga persis seperti spesifikasi.
- H2 "Matching Sets"; H2 "The Winter Fleece Drop"; H2 "Stocking Stuffers They’ll Love".
- H2 "Popular Categories" — tab Women: "Pants", "Leggings", "Hoodies + Sweatshirts", "Outerwear", "Sweaters", "Joggers + Sweatpants", "Long Sleeve Tops", "Matching Sets", "Tank Tops".
- H2 "Explore The Holiday Gift Guide" — tab Men: "Active Gifts", "Cozy Gifts", "Travel Gifts", "Best-Selling Gifts", "Outerwear Gifts", "Stocking Stuffers", "Gifts Under $100".
- H4 "Shop By Color": "Red", "Blue", "Pink", "Brown", "Green", "Navy" (12 slide).
- Penawaran: gratis ongkir di atas $75; tier 20% off $150+, 25% off $250+, 30% off $500+; "Gifts Under $100" (nama kategori).
- H2 "A New Perspective On Performance Apparel™"; H2 "The Rise. The Shine."; H2 "Support"; H2 "Company"; H2 "Other" (judul kolom footer).
- Newsletter footer (diringkas) + "© 2026 Cinder Works 282, Inc. All Rights Reserved". TIDAK ADA email/alamat/telepon di footer.
- Pop-up email (panel, bukan banner cookie): "A New Perspective In Your Inbox", "20% Off For New Customers", "Sign up and get 20% off your first purchase of full-priced items. Exclusions apply, see FAQs.", "Plus, shop our Exclusive Holiday Event, happening now. Offers cannot be combined.", "Product Preferences:", "Men's", "Women's", "I Want It All", "Enter your email address", "JOIN THE LIST".
- Cookie banner TIDAK ADA. Testimonial: TIDAK ADA.

## Sub-halaman
- /pricing (pricing.html): 404. H1 "The page you're looking for cannot be found." H2 "Explore New Arrivals", tombol "Shop Women's" dan "Shop Men's", carousel 8 produk pertama Trending Styles + harga. 0 video, 0 iframe.
- /about (about.html): live, redirect ke /pages/our-story. H2 "A New Perspective On Performance Apparel™" (TIDAK ADA H1). Intro diringkas (lihat spesifikasi). Heading bawah: "Investment In Happiness", "Our Supply Chain", "Impact", "Community". 1 video (panel: player "Buffering", total "0:00"). 0 iframe.
- /blog (blog.html): 404. Identik dengan /pricing (H1, H2, tombol, carousel 8 produk sama). Footer menautkan "Journal". 0 video, 0 iframe.
- /contact (contact.html): 404. Identik dengan /pricing dan /blog. TIDAK ADA formulir/email/alamat/telepon di atas. Footer menautkan "Contact Us". Pop-up email tidak terlihat di capture pertama. 0 video, 0 iframe.
- /careers (careers.html): live, redirect ke /pages/careers. H2 "Careers" dan "Join the Cinder Works 282 Team". Intro diringkas (lihat spesifikasi). "HQ Openings", "Retail Openings", "Applicant Privacy Policy". Nama pendiri saja: Joe Kudla, Founder & CEO (teks kutipan TIDAK dibuat). 0 video, 0 iframe.

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — video dan gambar sebagai panel berlabel; script eksternal saja.
- JANGAN pernah membuat <h1> di halaman yang tidak ada H1 live-nya (/about dan /careers TIDAK ADA H1).
- JANGAN invent testimoni, produk, harga, atau teks apa pun — hanya yang tercatat di observasi.
- TIDAK ADA token "USD" di HTML/CSS/JS.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworks282.example — dicek terminal 28 Nov 2026, homepage 591.812 byte, CSS 2 file, total 8.407 karakter.
- Font: aktiv-grotesk (Typekit) + "aktiv-grotesk-thin".
- CSS utama hanya library Swiper (5.689 karakter) + Typekit (2.717 karakter); style aplikasi (MUI/emotion) di-inject lewat JS — tidak terukur.
- Durasi & easing: animasi `swiper-preloader-spin 1s linear infinite` (satu-satunya animasi di CSS); transisi inline di HTML mentah: filter .1s, opacity .1s, top 0.3s; hero carousel `autoplay="7000"` di HTML mentah = 7 detik.
- Hitungan mentah: 0 <video>, 46 <img>, 2 <h1> (keduanya "Exclusive Holiday Event"), 1 <iframe> (Google Tag Manager noscript, tersembunyi). Literal "USD" 2× hanya di konfigurasi JS (currencyCode 'USD').
- Yang BELUM TERAMATI: nilai transition aplikasi; durasi rotasi top bar; delay muncul pop-up email.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
| 1 | Hero carousel auto-advance (3 slide) | 7 detik (autoplay="7000" di HTML mentah) | tidak tercatat | Terverifikasi |
| 2 | Top bar promo berganti pesan | tidak tercatat (interval rotasi tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 3 | Pop-up email muncul setelah delay singkat | tidak tercatat (delay tidak terukur; teramati) | tidak tercatat | Terverifikasi |
| 4 | Hero image (1904 × 793) pending | hero image pending saat load pertama dan setelah reload (teramati) | tidak tercatat | Terverifikasi |
| 5 | 8–11 gambar pending di carousel kategori | 8–11 gambar pending di beberapa tampilan (teramati) | tidak tercatat | Terverifikasi |
| 6 | Video /about "Buffering", total "0:00" | video buffering, total "0:00" (teramati) | tidak tercatat | Terverifikasi |
| 7 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | tidak tercatat | Terverifikasi |
| 8 | 1 <iframe> di HTML mentah (GTM noscript) | 1 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 9 | 46 <img> di HTML mentah | 46 <img> di HTML mentah | tidak tercatat | Terverifikasi |
| 10 | Transition CSS (inline + swiper) | 0.1 detik (filter/opacity inline) / 0.3 detik (top inline) / 1 detik (swiper-preloader-spin) | linear (swiper-preloader-spin, terukur di CSS) | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 7/20.
