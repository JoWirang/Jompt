# Spesifikasi — Samsøe Samsøe (velora493.example → velora493.example)

- Situs: https://velora493.example (redirect dari https://velora493.example)
- Batch: 191 (#952)
- Sumber: SiteInspire
- Observasi visual langsung oleh Agot via browser, 28 Nov 2026 (Environment 1)
- Inspeksi terminal: OK — lihat bagian Inspeksi Terminal di bawah

## H1 per halaman (teramati di browser)
- index.html: 1 — "Samsøe Samsøe"
- pricing.html: 1 — "THIS PAGE CANNOT BE FOUND"
- about.html: 1 — "THIS PAGE CANNOT BE FOUND"
- blog.html: 1 — "THIS PAGE CANNOT BE FOUND" (plus satu H2 KOSONG tanpa teks sebelum H1)
- contact.html: 1 — "THIS PAGE CANNOT BE FOUND" (plus satu H2 KOSONG tanpa teks sebelum H1)
- careers.html: 0 — heading "WORKING AT SAMSØE SAMSØE" levelnya tidak terverifikasi visual; dibangun sebagai H2 + panel catatan

## Video per halaman (teramati di browser)
- Semua halaman: 0 video.

## Iframe per halaman (teramati di browser)
- Semua halaman: 0 iframe.

## Gambar per halaman (teramati di browser)
- Homepage: 1 pending saat load pertama, lalu decoded setelah reload; 2 gambar sale pending saat scroll pertama.
- /pricing: 0 decoded, 1 pending (gambar latar 404 belum termuat; area abu-abu polos).
- /about: 1 decoded, 0 pending.
- /blog: 1 decoded, 0 pending.
- /contact: 1 decoded, 0 pending.
- /careers: 3 decoded, 0 pending.

## Inspeksi Terminal — Nilai CSS Terukur
- Homepage: 689.646 byte (curl, 1 percobaan).
- CSS: 8 file (semua Next.js `/_next/static/chunks/`), total 589.946 karakter.
- HTML mentah: 2 `<video>` (keduanya playsInline, autoPlay, loop, muted, preload="metadata"); 52 `<img>`; 1 `<h1>` (visuallyHidden "Samsøe Samsøe"); 1 `<iframe>` (GTM noscript `velora493.example`, tersembunyi 0×0).
- Literal "USD": 0×.
- Font: NHaasGrotesk (nhaasGrotesk).
- Variabel durasi: --transition-duration-short .2 detik; --transition-duration-medium .3 detik; --transition-duration-long .6 detik. (prefers-reduced-motion:reduce mengatur ketiganya menjadi .01ms.)
- Variabel easing: --easeOutQuart cubic-bezier(.165,.84,.44,1); --easeOutCubic cubic-bezier(.215,.61,.355,1); --easeInOutQuart cubic-bezier(.77,0,.175,1).
- Animasi terukur: Tooltip smooth .15 detik ease-in-out; NewsletterPopup fadeIn .2 detik ease-out; LoaderSplash fadeOut .5 detik dan .9 detik ease-in forwards; RevalidateButton spin 1 detik linear infinite; Accordion collapse/expand var(--transition-duration-medium) var(--easeOutQuart) = .3 detik cubic-bezier(.165,.84,.44,1); VideoPlayer fadeOut .2 detik (delay .5 detik) forwards.
- Keyframes: Accordion collapse/expand, LoaderSplash fadeOut, NewsletterPopup fadeIn, RevalidateButton spin, Tooltip smooth, VideoPlayer fadeOut.
- Transition tersering: opacity .1 detik (3×); opacity .3 detik (2×); opacity .1 detik ease-out; opacity .2 detik ease-in-out; transform .6 detik cubic-bezier(.87,0,.13,1); all .4 detik / .6 detik var(--easeOutQuart).
- Breakpoints: max-width 1024px (235×); min-width 1025px (70×); min-width 768px–max-width 1024px (53×); max-width 767px (10×); min-width 1800px (4×).

## Halaman utama
- Top bar: "FREE SHIPPING OVER 1200 DKK⎟ EXTENDED RETURNS UNTIL JANUARY 15" (diulang selebar halaman) dan "SAMSØE SØCIETY DAYS: 25% OFF SELECTED STYLES │ WOMEN │ MEN" (juga diulang selebar halaman). Keduanya tampak seperti ticker, tetapi tidak ada gerakan yang terkonfirmasi dari screenshot diam.
- Nav: WOMEN, MEN, SAMSØE SØCIETY DAYS, OUR SPACE, LOG IN, EN / DKK, Search. Wordmark tengah "SAMSØE SAMSØE".
- H1 "Samsøe Samsøe".
- Hero: foto pria berjas gelap di depan panel kayu; copy "25% OFF SELECTED STYLES", "SAMSØE SØCIETY DAYS", tombol "SHOP NOW".
- H2 (urutan halaman): "YOU CONTROL YOUR DATA" (panel cookie); "SAMSØE SØCIETY DAYS"; "LOYLE CARNER FOR SAMSØE SAMSØE"; "OUR GIFT GUIDE"; "WOMEN'S SALE"; "MEN'S SALE"; "SAMSØE SØCIETY DAYS" (kedua, carousel produk); "GIFTS FOR HER"; "GIFT'S FOR HIM" (dieja dengan apostrof seperti ditampilkan); "GIFTS"; "SOCIAL"; "ABOUT"; "HELP"; "NEWSLETTER".
- H3 hanya di panel cookie: "Necessary", "Functional", "Statistical", "Marketing", "Unclassified".
- Bagian unggulan: "LOYLE CARNER FOR SAMSØE SAMSØE" / "DISCOVER THE STORY"; "OUR GIFT GUIDE" / "SHOP GIFTS"; "WOMEN'S SALE" / "SHOP NOW"; "MEN'S SALE" / "SHOP NOW".
- Carousel "SAMSØE SØCIETY DAYS": Savince coat 16188 — Dark Grey Mel., -25%, was 4 600.00 now 3 450.00 DKK, SØCIETY DAYS; Saharper jeans 16145 — Black rinse, -25%, was 1 200.00 now 900.00 DKK, SØCIETY DAYS; Alma coat 14895 — Mole, MANTECO®, -25%, was 3 300.00 now 2 475.00 DKK, SØCIETY DAYS; Sarebecca jeans welt 16141 — Ink, WIDE LEG, -25%, was 1 300.00 now 975.00 DKK, SØCIETY DAYS; Sahannen coat 16269 — Lead Gray Mel., -25%, was 3 000.00 now 2 250.00 DKK, SØCIETY DAYS.
- Carousel "GIFTS": Sahero wallet 15944 — Black, 1 100.00 DKK; Sapia beanie 15727 — Egret, 400.00 DKK; Sahero multi charm 15944 — Black, 850.00 DKK; Sapia diamond scarf 15727 — Delicioso, 300.00 DKK; Samason cardholder 16290 — Black, UNISEX, 400.00 DKK; Sapaul beanie 15010 — Black, 100% MERINO WOOL, 450.00 DKK; Samason keyhanger 16290 — Black, UNISEX, 350.00 DKK.
- Semua harga dalam DKK. Top bar menyebut gratis ongkir di atas 1.200 DKK.
- Panel newsletter "NEWSLETTER SIGN-UP" di sisi kanan: teks "Sign up for our newsletter to be the first one to hear about our latest arrivals and to receive early access to Sale as well as 10% off your first purchase!"; opsi Women's Fashion, Men's Fashion, Both (Both terpilih); field FIRST NAME, LAST NAME, Select country, EMAIL, PHONE NUMBER; tombol SIGN UP dan CLOSE X. Baris persetujuan DIRINGKAS. Tidak ada yang diisi. Panel muncul berulang, membuat halaman di belakangnya blur/gelap dan mengunci scroll — footer TIDAK tercapai secara visual.
- Panel cookie "YOU CONTROL YOUR DATA": teks pendek dikutip persis ("We and our business partners use technologies, including cookies, to collect information about you for various purposes, including: Functional, Statistical, Marketing"); tombol ACCEPT ALL, DECLINE ALL, SAVE SETTINGS. Teks lengkap DIRINGKAS. Tidak ditutup/disetujui.
- Footer (dibaca dari daftar isi halaman, BUKAN screenshot): SOCIAL (Facebook, Instagram, LinkedIn, Pinterest, TikTok); ABOUT (Our Story, Samsøe Søciety, Digital Wallet, CSR – How We Care, Careers, Sales & Showroom, Press, Terms & Conditions, Privacy Policy, Cookie Policy); HELP (FAQs, Contact, Shipping & Delivery, Click & Collect, Returns & Exchanges, Store Finder, Size Guides); NEWSLETTER — "Sign up to our newsletter to receive 10% off on your first order."; "© 2026 Samsøe Samsøe". Tidak ada alamat email, alamat pos, atau nomor telepon di footer. Tidak ada testimoni. "Loyle Carner" adalah cerita unggulan, bukan testimoni.

## Sub-halaman
- /pricing, /about, /blog, /contact: 404 yang SAMA. H1 "THIS PAGE CANNOT BE FOUND", teks "404", tombol "BACK HOME", "WOMEN'S NEW ARRIVALS", "MEN'S NEW ARRIVALS". /pricing: gambar latar 404 pending (area abu-abu polos). /about: gambar hero 404 termuat (pria berjas gelap di depan panel kayu) + panel newsletter terlihat. /blog dan /contact: masing-masing ada H2 KOSONG tanpa teks sebelum H1 — dibangun sebagai elemen heading kosong + panel catatan, tanpa teks yang dikarang. Tidak ada konten pricing/about/blog/contact yang sesungguhnya.
- /careers: LIVE. Tab title "Working at Samsøe Samsøe | Samsøe Samsøe®". Heading "WORKING AT SAMSØE SAMSØE" di atas hero tiga gambar (sepatu tan di rak; tangga interior dan bangku; pintu gelap). Level heading tidak terverifikasi visual — dibangun sebagai H2 + panel catatan. Bagian: "Open Positions" (intro diringkas: perusahaan mengerjakan gaya Skandinavia kontemporer setiap hari dan mengajak pembaca menjelajahi posisi terbuka dan bergabung dalam perjalanan); "Life at Our Offices" (intro diringkas: tentang menyertai pertumbuhan internasional dan kehidupan di kantor dan showroom); "Life at Our Stores" (intro diringkas: tentang bekerja di salah satu dari lebih dari 40 toko ritel dan kehidupan di toko). Panel newsletter terlihat di sisi kanan.

## §8A — Durasi & Easing Animasi
| # | Elemen | Durasi | Easing | Status |
|---|--------|--------|--------|--------|
| 1 | Video (2 `<video>` di HTML mentah) | 2 `<video>` di HTML mentah, autoplay + loop + muted terukur | tidak tercatat | Terverifikasi |
| 2 | Gambar (52 `<img>` di HTML mentah) | 52 `<img>` di HTML mentah | tidak tercatat | Terverifikasi |
| 3 | H1 (1 `<h1>` di HTML mentah) | 1 `<h1>` di HTML mentah | tidak tercatat | Terverifikasi |
| 4 | Iframe (1 `<iframe>` di HTML mentah) | 1 `<iframe>` GTM noscript di HTML mentah | tidak tercatat | Terverifikasi |
| 5 | Panel newsletter "NEWSLETTER SIGN-UP", scroll terkunci | scroll terkunci oleh panel newsletter (teramati) | tidak tercatat | Terverifikasi |
| 6 | Hero image pending saat load pertama | hero pending saat load pertama, lalu decoded setelah reload (teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi NewsletterPopup fadeIn (CSS) | 0,2 detik (terukur di CSS) | ease-out (terukur di CSS) | Terverifikasi |
| 8 | Animasi LoaderSplash fadeOut (CSS) | 0,5 detik / 0,9 detik (terukur di CSS) | ease-in (terukur di CSS) | Terverifikasi |
| 9 | Transition tersering (CSS) | 0,1 detik (terukur di CSS, opacity, tersering) | tidak tercatat | Terverifikasi |
| 10 | Top bar berulang (ticker?) | tidak tercatat (gerakan tidak terkonfirmasi dari screenshot diam) | tidak tercatat | Terverifikasi |
§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 7/20.

## §12 Catatan lain
- Raw-vs-browser (menunggu Moy): 2 `<video>` di HTML mentah vs 0 di browser; 52 `<img>` mentah vs gambar yang terlihat di browser; 1 `<iframe>` mentah (GTM noscript) vs 0 di browser.
- Footer TIDAK pernah tercapai secara visual (panel newsletter mengunci scroll) — footer dibaca dari daftar isi halaman dan daftar footer yang sama di sub-halaman.
- /blog dan /contact: H2 kosong tanpa teks sebelum H1 — dibangun sebagai heading kosong + panel catatan.
- /careers: level heading "WORKING AT SAMSØE SAMSØE" tidak terverifikasi visual — dibangun sebagai H2 + panel catatan.
- Teks cookie lengkap dan baris persetujuan newsletter DIRINGKAS, bukan dikutip penuh.
- Tidak ada literal "USD" di situs (0× di HTML mentah).
