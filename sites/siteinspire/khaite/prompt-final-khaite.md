# Prompt Final — Cinder Works 16 (#946, SiteInspire)

Replikakan situs Cinder Works 16 (https://cinderworks16.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab homepage: "Cinder Works 16 | Womenswear and Leather Goods".

## Halaman utama
- Header: announcement bar "Complimentary shipping on all orders worldwide.*"; H1 "Cinder Works 16" (wordmark/logo link); navigasi Featured, Shop, Gifts, Leather Goods, Collections, Sale, Search, Stores, Wishlist, Account, Cart (0).
- Hero: panel foto (sandal flat pointed beige dengan pita velvet hitam di latar hitam) + caption "Gift Guide" + tautan "Shop"; panel catatan (bintik salju bergerak, durasi tidak diukur).
- Label section (teks biasa, BUKAN heading, urutan ini): "Objects of Desire" (panel foto clutch berbulu cokelat berbingkai emas di atas salju di samping mawar kain merah besar di latar biru pucat), "Finishing Touches", "Resort 2027" (panel foto wanita berbusana Resort bermotif ringan), "Handbags" (panel foto close-up kulit hitam), "After Dark" (panel foto tote snakeskin dengan clasp emas di samping wanita memegang clutch bulu) — masing-masing dengan tautan "Shop".
- Cookie modal (panel): H2 "Cookie Notice" — "By clicking “Accept All Cookies”, you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts."; tombol "Cookies Settings", "Reject All", "Accept All Cookies", "×"; panel catatan (modal putih di tengah, ada sejak load pertama dan setelah reload, fixed saat scroll, tidak didismiss).
- Sticky bar iframe (panel): H2 "SIGN UP TO BE NOTIFIED"; field "Email Address"; tombol "Sign Up"; panel catatan (iframe "Sign Up via Text for Offers").
- Footer: "Sign up for Cinder Works 16 updates", "Receive access to our latest collections and news."; field "Email address", tombol "Submit"; disclaimer diringkas di panel catatan; links About, Contact Us, Shipping & Returns, FAQ, Ship to: United States, Privacy Policy, Terms & Conditions, Accessibility, Careers, Book An Appointment, Accessibility Settings, Cookies Settings; "© 2026 Cinder Works 16. All rights reserved." TIDAK ADA kontak footer, produk bernama, harga, atau testimoni. 0 video browser, 1 iframe (sign-up bar).

## Sub-halaman
- /pricing, /about, /blog, /careers: template 404 Cinder Works 16 yang SAMA — TIDAK ADA H1; panel foto (wanita berjas kulit hitam memegang gladiol merah, rambut merah tertiup angin); teks italic di tengah "Apologies, the page you're looking for cannot be found."; tautan "Return to Home"; header/footer Cinder Works 16; cookie modal "Cookie Notice". /blog: panel catatan (section "Suggested for you" di bawah tidak dibaca dan tidak dibangun).
- /contact: halaman error polos yang berbeda — "Something went wrong."; H3 "What happened?" + "404 Not Found"; H3 "What can I do?" + tautan "Return to the previous page."; segitiga peringatan kuning; tanpa header/footer Cinder Works 16 dan tanpa cookie banner.

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — video dan gambar sebagai panel berlabel; script eksternal saja.
- SATU H1 di homepage ("Cinder Works 16" wordmark); TIDAK ADA H1 di /pricing, /about, /blog, /contact, /careers. JANGAN membuat <h1> tambahan. Label section homepage adalah teks biasa, BUKAN heading.
- JANGAN invent testimoni, produk, harga, atau teks apa pun — hanya yang tercatat di observasi. TIDAK ADA harga di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworks16.example — dicek terminal 28 Nov 2026, homepage 813.090 byte, CSS 17 file, total 64.961 karakter (file CSS tema Shopify).
- Font: ITC Galliard, Fakt Pro.
- Warna token: tidak tercatat (tidak ada token warna situs yang diekstrak dari CSS yang dicek).
- Durasi & easing: opacity-appear .3s ease; loading-spinner .5s linear infinite; light .5s linear infinite; shopify-dash 1.4s ease-in-out infinite; shopify-rotator 1.4s linear infinite; skeleton 4s ease infinite; transition tersering .3s ease (10×); easing tersering ease (16×); keyframes acceleratedCheckoutLoadingSkeleton, item-slide, light, shopify-dash, shopify-rotator.
- Layout & mobile: breakpoint min-width 768px (27×), 992px (41×), 1200px (1×).
- Raw HTML: 4 `<video>` (Spring/Summer 2027 Runway, muted loop playsinline), 68 `<img>`, 1 `<h1>` (logo SVG), 0 `<iframe>`; literal "USD" 30× di JSON/konfigurasi — bukan teks terlihat.
- Yang BELUM TERAMATI: durasi animasi salju (elemen snowfall-overlay ada; durasi tidak tercatat di CSS yang dicek); token warna situs.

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
