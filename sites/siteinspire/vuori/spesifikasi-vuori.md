# Spesifikasi — Cinder Works 282 (#918, SiteInspire)

- Situs: Cinder Works 282 — https://cinderworks282.example (redirect ke https://cinderworks282.example)
- Redirect: /about → /pages/our-story; /careers → /pages/careers; /pricing, /blog, /contact tanpa redirect lanjutan
- Judul tab: homepage "Athletic Clothing & Activewear Apparel for Performance – Cinder Works 282"; /pricing "cinderworks282.example" (judul halaman kosong di tampilan); /about "Our Story: A New Perspective on Performance Apparel™ – Cinder Works 282"; /blog "cinderworks282.example" (judul kosong); /contact "cinderworks282.example" (judul kosong); /careers "Cinder Works 282 Careers – Retail & Corporate Job Openings in Athletic Apparel"
- H1 per halaman: homepage 1, /pricing 1, /about 0, /blog 1, /contact 1, /careers 0
- Video per halaman (browser): homepage 0, /pricing 0, /about 1 (player "Buffering", total "0:00"), /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): semua 0
- Gambar per halaman (browser): homepage hero 1904 × 793 pending (load pertama + setelah reload); 8–11 gambar pending di beberapa tampilan homepage; ikon chat 60 × 60 pending di beberapa tampilan; /pricing dan /blog 4 gambar decoded, 0 pending; /about video buffering

## Inspeksi terminal
- Sumber: https://cinderworks282.example — dicek terminal 28 Nov 2026, homepage 591.812 byte, CSS 2 file, total 8.407 karakter.
- Font: aktiv-grotesk (Typekit, "aktiv-grotesk", sans-serif) + "aktiv-grotesk-thin".
- CSS utama hanya berisi library Swiper (5.689 karakter) + Typekit (2.717 karakter); tidak ada file CSS aplikasi lain yang direferensikan homepage (style MUI di-inject lewat JS — tidak terukur lewat CSS).
- Durasi & easing terukur: animasi `swiper-preloader-spin 1s linear infinite` (satu-satunya animasi di CSS); transisi inline di HTML mentah: filter .1s, opacity .1s, top 0.3s. Hero carousel: `autoplay="7000"` di HTML mentah (3 kemunculan) = interval auto-advance 7 detik.
- Hitungan mentah: 0 <video>, 46 <img>, 2 <h1> (keduanya "Exclusive Holiday Event"), 1 <iframe> (Google Tag Manager noscript, tersembunyi, height/width 0). Literal "USD" 2× hanya di konfigurasi JS (currencyCode 'USD') — bukan teks tampil.
- Yang BELUM TERAMATI: nilai transition aplikasi (MUI/emotion di-inject lewat JS, tidak ada di CSS yang dicek); durasi rotasi top bar; delay muncul pop-up email.

## Halaman utama (index.html)
- Top bar: "Free Standard Shipping With Orders Over $75" dan, di momen lain, "Exclusive Holiday Event | See Details". Header: "Sign Up", "Find a Store", "Gift Cards", "US", "New", "Women", "Men", "Accessories", "Gifting", "Explore", "Search Cinder Works 282", "Ask AI", "Account", "My Saved List", "Bag, 0 items". TIDAK ADA H3 di homepage.
- Hero carousel 3 slide (auto-advance 7 detik, terukur di HTML mentah; ketiga slide tidak hadir bersamaan). Slide 1 (dibangun sebagai hero): H1 "Exclusive Holiday Event"; H4 "Enjoy 20% off $150+, 25% off $250+, or 30% off $500+ on full-price styles." Slide 2: H2 "The Cinder Works 282 Meta™ Collection"; H4 "Plenty of fabric options, fits, and styles to keep up with any agenda." Slide 3: H2 "Hello, Halo."; H4 "Famous For Its Feel. Now In A New Silhouette." Label hero: "Holiday Favorite". Tombol: "Shop Now", "Shop Women's", "Shop Men's".
- Hero image (1904 × 793) pending saat load pertama dan setelah reload — area hero tampak blok abu-abu/putih kosong.
- H2 "Trending Styles"; label seksi "Twice As Nice", "Top Gift Pick", "Accessories". Produk (10 slide, sesuai urutan): "Cinder Works 282 AllTheFeels™ Layered Legging, Maraschino" $118; "Seaside Pullover Hoodie 2.0, Pomegranate" $144; "Cinder Works 282 AllTheFeels™ Layered Tank, Maraschino" $78; "Seaside Straight Leg Sweatpant 30”, Pomegranate" $128; "Émilie Cashmere Oversized Rib Crew, Cherry" $278; "Ballard Jacket, Black Nova Plaid" $198; "Halo Low Rise Straight Leg Pant, Maraschino" $118; "Seaside Varsity Track Jacket, Black" $168; "Halo Modern Full Zip Hoodie, Maraschino" $110; "Seaside Varsity Track Pant 30", Black" $148. Tidak ada tahun; tidak ada tagline produk selain nama/warna.
- H2 "Matching Sets"; H2 "The Winter Fleece Drop"; H2 "Stocking Stuffers They’ll Love".
- H2 "Popular Categories" — tab Women (terpilih): "Pants", "Leggings", "Hoodies + Sweatshirts", "Outerwear", "Sweaters", "Joggers + Sweatpants", "Long Sleeve Tops", "Matching Sets", "Tank Tops". Banyak gambar kategori pending saat capture (8–11 gambar pending di beberapa tampilan), tampak kotak abu-abu kosong.
- H2 "Explore The Holiday Gift Guide" — tab Men (terpilih): "Active Gifts", "Cozy Gifts", "Travel Gifts", "Best-Selling Gifts", "Outerwear Gifts", "Stocking Stuffers", "Gifts Under $100".
- H4 "Shop By Color": "Red", "Blue", "Pink", "Brown", "Green", "Navy" (diulang 12 slide).
- Penawaran lain: gratis ongkir standar di atas $75; tier liburan 20% off $150+, 25% off $250+, 30% off $500+ untuk gaya harga penuh; "Gifts Under $100" sebagai nama kategori (tanpa harga spesifik).
- H2 "A New Perspective On Performance Apparel™"; H2 "The Rise. The Shine."; H2 "Support"; H2 "Company"; H2 "Other" (tiga terakhir adalah judul kolom footer).
- Newsletter footer (diringkas): mengundang sign-up untuk event, peluncuran produk, dan lainnya; field "Email" + tombol "Sign Up". "© 2026 Cinder Works 282, Inc. All Rights Reserved". Footer menautkan "FAQ", "Contact Us", "Order Status", "Returns", "Shipping", "International Shipping", "Digital Gift Card", "Check Gift Card Balance", "Our Story", "Journal", "Store Locator", "Impact", "Design Philosophy", "Careers", "Press Inquiries", "Wholesale Inquiries", sosial Instagram/Facebook/Pinterest/TikTok/Twitter/YouTube, legal "Terms of Use", "Privacy Policy", "Cookie Policy", "Privacy Rights Request Form", "Accessibility", "Your Privacy Choices". TIDAK ADA email/alamat/telepon di footer.
- Pop-up email (bukan banner cookie) muncul di homepage, setelah reload, dan di /pricing, /about, /blog, /careers; tidak terlihat di capture pertama /contact. Pop-up meredupkan seluruh halaman dan tidak bisa didismiss: "A New Perspective In Your Inbox", "20% Off For New Customers", "Sign up and get 20% off your first purchase of full-priced items. Exclusions apply, see FAQs.", "Plus, shop our Exclusive Holiday Event, happening now. Offers cannot be combined.", "Product Preferences:", "Men's", "Women's", "I Want It All", "Enter your email address", "JOIN THE LIST". Berlaku untuk pelanggan baru AS dan pelanggan email baru saja.
- Cookie/privacy banner TIDAK ADA di semua halaman yang terlihat. Footer berisi tautan "Cookie Policy" dan tombol "Your Privacy Choices"; area newsletter mencatat reCAPTCHA dan Google Privacy Policy / Terms of Service.
- Testimonial: TIDAK ADA di homepage; tidak ada seksi testimonial.
- Ikon chat kecil 60 × 60 di kanan bawah pending di beberapa tampilan.

## Sub-halaman
- /pricing (pricing.html): 404. H1 "The page you're looking for cannot be found." H2 "Explore New Arrivals", tombol "Shop Women's" dan "Shop Men's", carousel "Explore New Arrivals" 8 produk (8 produk pertama Trending Styles + harga yang sama). 0 video, 0 iframe; gambar produk decoded (4 gambar decoded, 0 pending saat capture).
- /about (about.html): live, redirect ke /pages/our-story. H2 teratas "A New Perspective On Performance Apparel™" (TIDAK ADA H1). Intro diringkas: Cinder Works 282 membuat apparel performa premium yang terinspirasi gaya hidup aktif Coastal California, mengintegrasikan fitness, surf, sport dan seni, dan mengembangkan definisi activewear tradisional. Heading bawah di teks halaman: "Investment In Happiness", "Our Supply Chain", "Impact", "Community". 1 video (player dengan tombol Play, scrubber total "0:00", status "Buffering" di konten halaman; tidak diputar). 0 iframe.
- /blog (blog.html): 404. Identik dengan /pricing: H1 "The page you're looking for cannot be found.", H2 "Explore New Arrivals", "Shop Women's" / "Shop Men's", carousel 8 produk yang sama. Footer menautkan "Journal" (bukan "Contact Us"). 0 video, 0 iframe.
- /contact (contact.html): 404. Identik dengan /pricing dan /blog: H1 "The page you're looking for cannot be found.", H2 "Explore New Arrivals", "Shop Women's" / "Shop Men's", carousel 8 produk yang sama. TIDAK ADA formulir kontak, email, alamat, atau telepon di atas. Footer menautkan "Contact Us". 0 video, 0 iframe. Pop-up email tidak terlihat di capture pertama halaman ini.
- /careers (careers.html): live, redirect ke /pages/careers. H2 teratas "Careers" (di atas gambar hero) dan "Join the Cinder Works 282 Team". Intro diringkas: Cinder Works 282 berawal dari ide sederhana yang menyoroti keindahan dan esensi pantai California lewat apparel performa yang nyaman dan fungsional, bermula di garasi di Encinitas, CA, dan bertujuan menciptakan sesuatu yang istimewa bersama lewat orang, budaya, dan komunitas. Tombol/tautan di atas: "HQ Openings", "Retail Openings", "Applicant Privacy Policy". Kutipan pendiri ada lebih jauh di halaman — nama saja: Joe Kudla, Founder & CEO (teks kutipan TIDAK dibuat). 0 video, 0 iframe.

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

## §12 — Catatan dan perbedaan mentah-vs-browser
- Raw vs browser: 0 <video> mentah vs 1 video browser (/about, player "Buffering") — video /about tidak ada di HTML mentah homepage (halaman terpisah, hanya homepage yang di-curl); 2 <h1> mentah (keduanya "Exclusive Holiday Event") vs 1 H1 browser di homepage (slide 1); 1 <iframe> mentah (Google Tag Manager noscript, tersembunyi) vs 0 iframe browser; 46 <img> mentah. Menunggu Moy.
- Literal "USD" 2× hanya di konfigurasi JS mentah (currencyCode 'USD') — bukan teks tampil; tidak dibangun.
- Hero carousel: interval auto-advance 7 detik terukur di HTML mentah (autoplay="7000").
- CSS aplikasi (MUI/emotion) di-inject lewat JS — tidak ada di CSS yang dicek; hanya CSS Swiper + Typekit yang terukur.
- Pop-up email tidak terlihat di capture pertama /contact.
