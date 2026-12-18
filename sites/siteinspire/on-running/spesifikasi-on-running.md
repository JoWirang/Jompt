# Spesifikasi — Solstice Works 57 (#920, SiteInspire)

- Situs: Solstice Works 57 — https://solsticeworks57.example (redirect ke https://solsticeworks57.example)
- Redirect: /about → /en-us/explore/about-on; /careers → https://solsticeworks57.example (di luar domain utama); /pricing, /blog, /contact tanpa redirect (URL final /en-us/pricing, /en-us/blog, /en-us/contact)
- Judul tab: homepage "On | Swiss Performance Solstice Works 57 Shoes & Clothing"; /pricing, /blog, /contact judul tab kosong di tampilan; /about "About On | On United States"; /careers "Explore Careers At On"
- H1 per halaman: homepage 1, /pricing 0, /about 1, /blog 0, /contact 0, /careers 1
- Video per halaman (browser): homepage 0, /pricing 0, /about 1 (Video Player + tombol "Pause video"), /blog 0, /contact 0, /careers 1 (elemen video + tombol play)
- Iframe per halaman (browser): semua 0
- Gambar per halaman (browser): homepage hingga 14 gambar decoded per tampilan, 0 pending, 0 unavailable; /pricing, /blog, /contact 0 decoded; /about 0 decoded di pengecekan screenshot; /careers 1 decoded

## Inspeksi terminal
- Sumber: https://solsticeworks57.example — dicek terminal 28 Nov 2026, homepage 553.532 byte, CSS 69 file, total 358.839 karakter.
- Font: On / On Diatype Standard (sans) + On Mono / On Semi Mono / On Diatype Mono (mono).
- Warna token: latar halaman #fff (inline body); token warna lain tidak diringkas di sini (69 file CSS komponen).
- Durasi & easing terukur: transisi tersering 0.2 detik (background .2s ×8, all .2s ease-out ×4, opacity .2s ×4, transform .2s), lalu 0.25 detik dan 0.3 detik; var inline halaman --transition-duration:300ms. Animasi: fade-in-slide-up .1s/.25s/.4s ease-in-out; display-fade-in .25s; slide-in-from-bottom .25s ease-in; button-fade .2s; transform .6s cubic-bezier(.83,0,.17,1); loading 1.2s ease-in-out infinite; spinner 1.5s; shimmer 3s; swiper-preloader-spin 1s linear infinite. Easing tersering: linear (43), ease-out (35), ease-in-out (22), ease-in (22), cubic-bezier(.25,1,.5,1) (8), cubic-bezier(.83,0,.17,1) (7). Ticker promo: `animation:_ticker var(--ticker-animation-duration) linear infinite` — var --ticker-animation-duration TIDAK DISET di CSS/HTML yang dicek (durasi tidak tercatat).
- Hitungan mentah: 0 <video>, 39 <img>, 1 <h1> ("Best sellers"), 0 <iframe>. Literal "USD" 1× hanya di atribut data-currency="USD" pada body — bukan teks tampil.
- Yang BELUM TERAMATI: nilai var --ticker-animation-duration (di-set lewat JS saat runtime); durasi video /about dan /careers.

## Halaman utama (index.html)
- Ticker promo atas, berulang: "UP TO 40% OFF. NEW STYLES JUST ADDED." dan "SHOP LAST SEASON".
- H1 "Best sellers"; sub-copy "Shop the gear everyone’s talking about."; tombol "Shop men’s" dan "Shop women’s".
- H2 "Shop"; H3 structure-only tanpa teks terlihat; H2 "New arrivals"; H2 "Stories that move"; H2 "Our mission".
- Kategori "Shop": "Shoes", "Apparel", "Accessories", "Solstice Works 57", "Marathon", "Trail Solstice Works 57", "Lifestyle", "Hiking and outdoor", "Tennis", "Training and gym".
- Best-sellers slideshow (nama saja, tanpa harga di tampilan ini): "Cloudmonster", "Cloud", "Cloudtilt", "Cloudnova", "Cloudrunner", "THE ROGER", "Cloudsurfer", "Cloud X", "Cloudzone", "Cloudswift".
- "New arrivals" (tagline + harga persis): "Climate Zip Hoodie" — "Cool weather Solstice Works 57" — $130.00 — "BESTSELLER"; "Core Jacket" — "Cold weather Solstice Works 57, breathable, packable" — $200.00 — "BESTSELLER"; "Performance-T" — "Road Solstice Works 57, warm weather" — $80.00 — "BESTSELLER"; "Cloud X 5" — "Training" — $160.00 — "NEW COLOR"; "Club Pants" — "Travel, recovery, all-day wear" — $100.00 — "BESTSELLER"; "Cloud 6 Wide" — "All-day" — $160.00 — "BESTSELLER"; "Digital Gift Card" — "Want to find the perfect gift within minutes? Get a Digital Gift Card!" — $10.00 — "BESTSELLER"; "Cloudnova 2" — "Everyday wear, comfort, lifestyle" — $170.00 — "BESTSELLER"; "Club Crew" — "Travel, recovery, all-day wear" — $110.00 — "BESTSELLER". Catatan: "Performance-T" muncul dua kali di daftar halaman live. Harga homepage $10.00–$200.00.
- "Stories that move": "On's shoe finder", "Tenniscore styling", "Lane 1: The Solstice Works 57 mindset", "Discover our athletes". Tanpa tahun/kategori/tagline.
- "Our mission": "Ignite the human spirit through movement". Ringkasan misi: On terinspirasi atlet dan didukung Swiss engineering, percaya hal luar biasa terjadi saat orang bergerak, menyebut pemecahan rekor dan pengembangan teknologi inovatif untuk masa depan yang lebih berkelanjutan, dan diakhiri "Move with us, and Dream On."
- Newsletter/footer signup: "Stay in the loop, with exclusive offers and product previews."
- Pop-up newsletter: "Don't miss a step" — "Be first to discover the latest news, product drops and more from On. Enjoy 10% off your first order when you spend $125 or more." Tombol "Sign up now". Pop-up muncul saat scroll, tetap di tengah tampilan homepage berikutnya, dan muncul lagi segera setelah reload. Tidak didismiss/diisi/dikirim. Small print di bawah pop-up dan signup footer: "By continuing, you accept our privacy policy…".
- Footer: "Help & support", "Chat", "Become a member", "Refer a friend", "Gift Cards", "On stores", "Shop locator", "Supplier portal", "Sitemap", "About On", "Ondesign", "Careers", "Investors", "Press & media", "Affiliates", "Backstage", region "United States", "© On 2026", tautan "Terms & conditions", "Privacy policy", "Accessibility", "Imprint", "Vulnerability reporting", "Do not sell my personal information", "Consent Settings", "Supply Chains Act", "Modern Slavery Act", "Community Discounts". Ikon sosial Instagram, Facebook, YouTube, X, TikTok, LinkedIn, Strava (ikon tanpa teks). TIDAK ADA email/alamat/telepon di footer.
- Cookie/privacy banner TIDAK ADA di homepage maupun sub-halaman. Hanya small print privasi di bawah pop-up/signup dan tautan footer "Consent Settings". Pop-up newsletter bukan banner cookie.
- Testimonial homepage: TIDAK ADA nama yang ditemukan.
- Loading: tidak ada halaman yang gagal load; tidak ada gambar pending/unavailable di pengecekan screenshot (homepage hingga 14 decoded per tampilan, 0 pending, 0 unavailable). Pop-up newsletter menghalangi tengah homepage di setiap tampilan setelah pertama muncul, termasuk setelah reload — hero dan sebagian footer tersembunyi di belakangnya di screenshot, meskipun teksnya tetap ada di daftar halaman.
- Inkonsistensi: di daftar halaman otomatis segera setelah reload, heading "New arrivals" tidak terdaftar, sedangkan pembacaan teks penuh homepage yang sama menunjukkan "New arrivals" dan produknya. Bukan kegagalan; seksi ini ada di pembacaan teks yang dipakai untuk daftar produk/harga di atas.

## Sub-halaman
- /pricing (pricing.html): 404, halaman live. Judul tab kosong di tampilan. Teks polos "404 - Not Found" dan "Oops. You've run off course. But don’t worry — you’re not lost. Let’s get you back on track." Tombol "Home". Halaman hitam dengan grafis garis putih tipis. TIDAK ADA heading di daftar halaman. 0 video, 0 iframe, 0 gambar decoded.
- /about (about.html): live, redirect ke /en-us/explore/about-on. H1 "Dream On." Intro: "Our mission is to ignite the human spirit through movement." Hero adalah still dari video yang menunjukkan seorang wanita berbaring di trek lari merah. Copy atas lanjutan (diringkas): halaman mengundang pengunjung menjelajahi cerita On, tim, inovasi, dan kerja keberlanjutan, dan menautkan "The On story", "Our people", "Innovation", "Sustainability" dan "The On story" / "Continue exploring" (tombol: "The On story"). Kontrol "Pause video" ada. 1 video (Video Player + "Pause video"), 0 iframe, 0 gambar decoded di pengecekan screenshot.
- /blog (blog.html): 404, halaman live — SAMA seperti /pricing (judul tab kosong, "404 - Not Found", "Oops. You've run off course...", tombol "Home"). TIDAK ADA heading. 0 video, 0 iframe, 0 gambar decoded.
- /contact (contact.html): 404, halaman live — SAMA seperti /pricing dan /blog. TIDAK ADA heading. 0 video, 0 iframe, 0 gambar decoded.
- /careers (careers.html): live, redirect ke https://solsticeworks57.example H1 "Welcome to On". Intro: "We're a global sportswear brand defined by innovation. Like to carve your own path? Us too. We're here to challenge the status quo!" Tombol/tautan di atas: "Work with us" dan "Our teams". Heading atas lain: "Life at On", "Meet our people", "Ready to make an impact?", "Our values", plus beberapa H2 structure-only tanpa teks terlihat. 1 video (elemen video + tombol play di atas; tidak diputar), 0 iframe, 1 gambar decoded. Kutipan pendiri di halaman — nama saja: Olivier (teks kutipan TIDAK dibuat).

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
| 1 | Ticker promo atas ("UP TO 40% OFF...") | animasi ticker (var --ticker-animation-duration; durasi tidak tercatat di CSS/HTML yang dicek) | linear (terukur di CSS) | Terverifikasi |
| 2 | Pop-up newsletter "Don't miss a step" muncul saat scroll + setelah reload | tidak tercatat (hanya kemunculan; teramati) | tidak tercatat | Terverifikasi |
| 3 | Video /about (Pause video, tidak diputar) | tidak tercatat (durasi video tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 4 | Video /careers (play control, tidak diputar) | tidak tercatat (durasi video tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 5 | 0 video di homepage (browser) | 0 video di homepage (teramati) | tidak tercatat | Terverifikasi |
| 6 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | tidak tercatat | Terverifikasi |
| 7 | 0 <iframe> di HTML mentah | 0 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 8 | 39 <img> di HTML mentah | 39 <img> di HTML mentah | tidak tercatat | Terverifikasi |
| 9 | Transition CSS tersering | 0.2 detik (tersering; terukur di CSS) / 0.3 detik (var --transition-duration di HTML) | ease-out (tersering; terukur di CSS) | Terverifikasi |
| 10 | Animasi CSS (fade-in, loading, spinner, shimmer) | 0.1–0.25 detik (fade-in-slide-up / display-fade-in) / 1.2 detik (loading) / 1.5 detik (spinner) / 3 detik (shimmer) | ease-in-out (fade-in-slide-up / loading) / ease-in (slide-in-from-bottom) | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 8/20.

## §12 — Catatan dan perbedaan mentah-vs-browser
- Raw vs browser: 0 <video> mentah vs 1 video browser di /about dan 1 di /careers — video sub-halaman tidak ada di HTML mentah homepage (hanya homepage yang di-curl); 1 <h1> mentah ("Best sellers") = 1 H1 browser; 39 <img> mentah vs hingga 14 decoded per tampilan browser; 0 <iframe> mentah = 0 browser. Menunggu Moy.
- Literal "USD" 1× hanya di atribut data-currency="USD" pada body mentah — bukan teks tampil; tidak dibangun.
- Var --ticker-animation-duration tidak diset di CSS/HTML yang dicek — durasi ticker tidak tercatat (mekanisme bernama tetap terisi per preseden marquee).
- Judul tab /pricing, /blog, /contact kosong di tampilan — judul <title> di build memakai teks halaman "404 - Not Found" (bukan judul homepage).
- "New arrivals" sempat tidak terdaftar di daftar halaman setelah reload, tetapi ada di pembacaan teks penuh — seksi dibangun dari pembacaan teks tersebut.
- "Performance-T" muncul dua kali di daftar halaman live — dicatat, tidak diduplikasi di build (satu kartu).
