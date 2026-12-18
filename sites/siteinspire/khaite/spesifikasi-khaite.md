# Spesifikasi — Cinder Works 16 (#946, SiteInspire)

- Situs: Cinder Works 16 — https://cinderworks16.example
- Redirect: tidak ada; /pricing, /about, /blog, /contact, /careers tanpa redirect
- Judul tab: homepage "Cinder Works 16 | Womenswear and Leather Goods"; /pricing, /about, /blog, /careers "404 Not Found – Cinder Works 16"; /contact "404 Not Found" (halaman error polos)
- H1 per halaman: homepage 1 (wordmark/logo "Cinder Works 16"), /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Video per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): homepage 1 ("Sign Up via Text for Offers", sticky bar bawah), /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Gambar per halaman (browser): homepage 0 pending dan 0 unavailable di semua cek (0–3 decoded per viewport saat scroll); /contact 0 gambar

## Inspeksi terminal
Homepage curl 813.090 byte; CSS 17 file, total 64.961 karakter (file CSS tema Shopify). Raw HTML: 4 `<video>` (semuanya "Spring/Summer 2027 Runway", muted, loop, playsinline, preload="none", data-lazy-video), 68 `<img>`, 1 `<h1>` (logo SVG), 0 `<iframe>`. Literal "USD" 30× — semuanya di JSON/konfigurasi (data-currency="USD", Shopify.currency "USD"), bukan teks terlihat. Font: ITC Galliard, Fakt Pro. Animasi: opacity-appear .3s ease; loading-spinner .5s linear infinite; light .5s linear infinite; shopify-dash 1.4s ease-in-out infinite; shopify-rotator 1.4s linear infinite; skeleton 4s ease infinite. Transition tersering: .3s ease (10×); easing tersering ease (16×). Keyframes: acceleratedCheckoutLoadingSkeleton, item-slide, light, shopify-dash, shopify-rotator. Elemen snowfall-overlay ada di HTML (efek salju) + file css-holiday-effects.min.css; durasi animasi salju tidak tercatat di CSS yang dicek (di-render JS). Breakpoint: min-width 768px (27×), 992px (41×), 1200px (1×).

## Halaman utama (index.html)
- H1 "Cinder Works 16" = wordmark/logo link; tidak ada teks H1 lain. H2: "Cookie Notice" (dialog cookie), "SIGN UP TO BE NOTIFIED" (di dalam iframe sign-up di bawah halaman). H3: tidak ada.
- Announcement bar: "Complimentary shipping on all orders worldwide.*"
- Navigasi header: "Featured", "Shop", "Gifts", "Leather Goods", "Collections", "Sale", "Search", "Stores", "Wishlist", "Account", "Cart (0)".
- Label section (tautan/teks biasa, BUKAN heading, dalam urutan ini): "Gift Guide", "Objects of Desire", "Finishing Touches", "Resort 2027", "Handbags", "After Dark" — masing-masing dengan tautan "Shop".
- Hero: foto sandal flat pointed beige dengan pita velvet hitam di latar hitam; caption "Gift Guide" + "Shop".
- Gambar editorial lain (tanpa nama produk/harga/tagline): clutch berbulu cokelat berbingkai emas di atas salju di samping mawar kain merah besar di latar biru pucat; wanita berbusana Resort bermotif ringan; close-up kulit hitam; tote snakeskin dengan clasp emas di samping wanita memegang clutch bulu. Karena cookie notice menutupi tengah layar sepanjang observasi, tidak semua gambar dipetakan ke section dengan pasti.
- TIDAK ADA nama produk, tahun, kategori, tagline, atau harga di homepage. TIDAK ADA testimoni.
- Cookie modal "Cookie Notice" (H2): "By clicking “Accept All Cookies”, you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts." Tombol: "Cookies Settings", "Reject All", "Accept All Cookies", "×". Modal putih di tengah, ada sejak load pertama, tetap ada setelah reload, fixed saat scroll; tidak didismiss, sehingga menutupi tengah setiap halaman Cinder Works 16.
- Sticky bar iframe bawah ("Sign Up via Text for Offers"): H2 "SIGN UP TO BE NOTIFIED", field "Email Address", tombol "Sign Up".
- Footer sign-up: "Sign up for Cinder Works 16 updates", "Receive access to our latest collections and news." Field "Email address", tombol "Submit". Disclaimer diringkas (bukan dikutip penuh): memasukkan email berarti setuju Terms & Conditions dan Privacy Policy.
- Footer links: "About", "Contact Us", "Shipping & Returns", "FAQ", "Ship to: United States", "Privacy Policy", "Terms & Conditions", "Accessibility", "Careers", "Book An Appointment", "Accessibility Settings", "Cookies Settings", "© 2026 Cinder Works 16. All rights reserved." TIDAK ADA kontak footer (email, alamat, telepon).
- Gerakan: bintik salju jatuh / putih melayang terlihat di atas latar hero gelap dan gambar footer pohon pinus bersalju; posisinya berbeda antar screenshot. Durasi tidak diukur. Load pertama sempat hanya header + cookie notice di atas area abu-abu terang polos; hero lalu render.

## Sub-halaman
- /pricing, /about, /blog, /careers: keempatnya 404 template Cinder Works 16 yang sama. TIDAK ADA H1 atau H3 di atas; satu-satunya H2 adalah "Cookie Notice" di dialog cookie. Copy utama, teks italic di tengah di atas foto full-bleed (wanita berjas kulit hitam memegang gladiol merah, rambut merah tertiup angin): "Apologies, the page you're looking for cannot be found." Di bawahnya tautan "Return to Home". Header dan footer Cinder Works 16 normal ada.
- /contact: 404 halaman error polos tanpa brand — tanpa header/footer/branding Cinder Works 16 dan tanpa cookie banner. Judul tab "404 Not Found". Teks: "Something went wrong.", lalu H3 "What happened?" dengan "404 Not Found", lalu H3 "What can I do?" dengan tautan "Return to the previous page." Segitiga peringatan kuning di kiri atas.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | 4 <video> di HTML mentah (Spring/Summer 2027 Runway, muted loop playsinline) | 4 <video> di HTML mentah, loop + muted terukur | tidak tercatat | Terverifikasi |
| 2 | 68 <img> di HTML mentah | 68 <img> di HTML mentah | tidak tercatat | Terverifikasi |
| 3 | 1 <h1> di HTML mentah (logo) | 1 <h1> di HTML mentah | tidak tercatat | Terverifikasi |
| 4 | 0 <iframe> di HTML mentah | 0 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 5 | Cookie modal fixed di tengah, ada sejak load pertama + setelah reload (teramati) | modal tetap di tengah saat scroll (teramati) | tidak tercatat | Terverifikasi |
| 6 | Bintik salju bergerak, posisi berbeda antar screenshot, durasi tidak diukur (teramati) | tidak tercatat (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 7 | Animasi opacity-appear (CSS) | 0,3 detik (terukur di CSS) | ease (terukur di CSS) | Terverifikasi |
| 8 | Animasi loading-spinner (CSS) | 0,5 detik (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 9 | Transition tersering (CSS) | 0,3 detik (terukur di CSS) | ease (terukur di CSS) | Terverifikasi |
| 10 | Hero abu-abu polos saat load pertama, lalu render (teramati) | tidak tercatat (durasi load tidak diukur) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 8/20.

## §12 Catatan lain
- Raw-vs-browser: 4 `<video>` mentah vs 0 browser (video lazy, tidak teramati di browser); 68 `<img>` mentah vs 0–3 decoded per viewport browser; 1 `<h1>` mentah (logo SVG) vs 1 H1 browser (wordmark); 0 `<iframe>` mentah vs 1 iframe browser (sign-up bar, di-render JS).
- Literal "USD" 30× di HTML mentah — semuanya di JSON/konfigurasi (data-currency, Shopify.currency), bukan teks terlihat; TIDAK ADA token "USD" di HTML/CSS/JS build.
- /blog 404: struktur halaman juga mencantumkan section "Suggested for you" di bawah pesan 404; sesuai instruksi top-only, section itu tidak di-scroll/dibaca, jadi produk dan harganya tidak dicatat dan tidak dibangun.
- Efek salju: elemen snowfall-overlay + css-holiday-effects.min.css; durasi animasi salju tidak tercatat di CSS yang dicek.
- TIDAK ADA testimoni, harga, atau kontak footer di situs ini.
