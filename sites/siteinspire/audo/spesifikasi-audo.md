# Spesifikasi — Meridian Studio 705 (meridianstudio705.example)

- Situs: https://meridianstudio705.example (tanpa redirect)
- Batch: 193 (#965)
- Sumber: SiteInspire
- Observasi visual langsung oleh Agot via browser, 28 Nov 2026 (Environment 1)
- Inspeksi terminal: OK — lihat bagian Inspeksi Terminal di bawah

## H1 per halaman (teramati di browser)
- index.html: 1 — "Black Friday Sale"
- pricing.html: 1 — "Page not found"
- about.html: 1 — "Page not found"
- blog.html: 1 — "Page not found"
- contact.html: 0 — TANPA H1; heading teratas H2 "Contact Information"
- careers.html: 1 — "Page not found"

## Video per halaman (teramati di browser)
- Semua halaman: 0 video.

## Iframe per halaman (teramati di browser)
- Semua halaman: 0 iframe.

## Gambar per halaman (teramati di browser)
- Homepage: cek gambar di screenshot 1 decoded, 0 pending, 0 tidak tersedia. Tidak ada kegagalan load gambar yang dilaporkan. Hero di balik panel sangat gelap, tanpa produk yang terlihat jelas; sisa halaman diredupkan panel, bukan putih kosong.
- /pricing, /about, /blog, /careers: 2 decoded, 0 pending, 0 tidak tersedia di setiap screenshot. /contact: 1 decoded, 0 pending, 0 tidak tersedia.

## Inspeksi Terminal — Nilai CSS Terukur
- Sumber: https://meridianstudio705.example — dicek terminal 28 Nov 2026, homepage 633.329 byte, CSS 42 file (base.css 58.037, theme-styles 68.140, novicell_header 18.850, novicell_swiffy-slider 15.711, novicell_cart-drawer-new 12.478, section-footer 9.978, novicell_search-drawer 9.616, novicell_row-of-elements 7.967, novicell_component-menu-drawer 6.684, component-cart-drawer 6.467, dan 32 file komponen lainnya), total 288.043 karakter.
- Jumlah mentah: 0 `<video>`, 49 `<img>`, 1 `<h1>` ("Black Friday" — teks H1 mentah hanya "Black Friday", sedangkan H1 browser "Black Friday Sale"; build mengikuti browser), 0 `<iframe>`.
- Literal "USD" 4× di HTML mentah: 2× di JSON ("currency_code": "USD") dan 2× di opsi pemilih mata uang (value="USD") — bukan teks terlihat; lihat §12.
- Font: font body/heading via var(--font-body-family) / var(--font-heading-family); sistem sans-serif (ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto).
- Durasi & easing (terukur di CSS): textAnimateIn 0,6 detik (delay 0,3 detik) forwards; textAnimateOut 0,6 detik forwards; tw-bounce 1 detik infinite; shopify-dash 1,4 detik ease-in-out infinite; shopify-rotator / rotator 1,4 detik linear infinite; acceleratedCheckoutLoadingSkeleton var(--shopify-accelerated-checkout-skeleton-animation-duration, 4 detik); animateLocalization / animateMenuOpen var(--duration-default) ease; var --duration-short 0,1 detik, --duration-default 0,2 detik, --duration-long 0,5 detik; transition tersering box-shadow var(--duration-short) ease (8×), lalu text-decoration-thickness var(--duration-short) ease (3×); easing tersering ease (55×), lalu ease-in-out (10×) dan cubic-bezier(.4,0,.2,1) (9×).
- Layout & mobile: breakpoint min-width 750px / 990px; max-width 749px / 989px; prefers-reduced-motion ada.
- §8A memakai nilai "(teramati)" dari observasi browser di mana ada; sel tanpa observasi ditulis "tidak tercatat"/BELUM TERAMATI (aturan Moy 28 Nov 2026 00:15 WIB).

## Halaman utama — PANEL COOKIE MEMBLOKIR SEMUA SCROLL VISUAL
- Panel cookie Cookiebot memblokir scroll dan pembacaan visual di SETIAP halaman. Panel di tengah, halaman di belakangnya diredupkan, dan empat percobaan scroll 0,7 layar di homepage membuat screenshot tidak berubah. Panel yang sama muncul lagi setelah reload dan di setiap sub-halaman. Panel tidak ditutup. Semua yang di bawah/di belakang panel dalam laporan ini diambil dari daftar isi halaman (page listing), bukan diverifikasi secara visual, dan dilabeli "listing-only" di bawah. Tidak ada banner lain yang menghalangi; dialog "Currency selector" ada di daftar isi di semua halaman ("Select your currency" + "ACCEPT"), tetapi tidak terlihat di screenshot.
- Tab title: "Meridian Studio 705 Copenhagen".
- Header (terlihat, diredupkan di balik panel cookie): announcement bar + atas hero gelap. Copy header persis: "Black Friday | Save up to 50% until 30 November", "Extended Holiday returns - Read More", "Free shipping above €150*". Navigasi: "FURNITURE", "LIGHTING", "ACCESSORIES", "INSPIRATION", "Meridian Studio 705 HOUSE", "Black Friday Sale", "SEARCH", "DE/EUR", "FAVOURITES", "CART", plus "Private | Professionals".
- H1 "Black Friday Sale" (listing-only di bawah panel). H2 "Save up to 50%*"; H3 "Meridian Studio 705 House | Copenhagen"; H2 "Featured Categories"; H2 "Meridian Studio 705 Copenhagen"; H2 "The Collection"; H2 "The World of Meridian Studio 705"; H2 "Featured Products"; H2 "The Meridian Studio 705 Story"; H2 "Meridian Studio 705 House"; H2 "The Meridian Studio 705 Journal"; H2 "Discover Meridian Studio 705 Copenhagen"; H2 "Your Meridian Studio 705 Awaits"; H2 footer "Company", "Customer Service", "Professionals", "Newsletter". Tidak ada heading kosong di daftar isi.
- Copy pendek (listing-only): "EXPLORE", "Explore The Meridian Studio 705 House", "Get inspired", "All Products", "Explore Our Story", "All Stories", "Share your space with Meridian Studio 705." Paragraf panjang DIRINGKAS: intro sale (sale berlaku untuk furniture, lighting, accessories); bagian Meridian Studio 705 Copenhagen (brand sebagai Danish design house, ajakan menjelajah koleksi); "The World of Meridian Studio 705" (tautan ke Journal, Meridian Studio 705 House, Our Story, Sustainability, Store locator); "The Meridian Studio 705 Story" (produk dibuat tahan lama dan diwariskan); newsletter ("Stay connected to receive updates, learn about special events, & new product launches from Meridian Studio 705 Copenhagen").
- Produk unggulan (listing-only): "Mauro Dining Chair" dan "Conrad Lounge Table" di bawah "Featured Products". TIDAK ADA harga untuk keduanya di daftar isi. Harga lain (listing-only): hanya "Save up to 50%*" dan "Free shipping above €150*".
- Cookie panel (terlihat di setiap halaman): heading "This website uses cookies"; body persis seperti di build; tab "Consent" (terpilih), "Details", "About"; tombol "Customize" dan "Allow all cookies"; header "Meridian Studio 705" dan "Cookiebot by Usercentrics".
- Footer (listing-only, berulang di semua halaman): "Meridian Studio 705 A/S, Aarhusgade 130, Floor 1, 2150 Nordhavn, Denmark", "CVR: 15214236," dan "hello@meridianstudio705.example". Tidak ada nomor telepon di daftar isi footer homepage. Tautan footer: About Meridian Studio 705 Copenhagen, Career, Contact, Cookie Policy, Accessibility Statement, Our Responsibility, Declaration, Food Administration Report, Whistleblower Platform, Store Locator, Visit us, Shipping Policy, Return Policy, Terms and Conditions, Care Instructions, Privacy Policy, Extended Warranty, B2B Online Portal, Image Bank, Upholstery Program, Press Kit, Revit & pCon Planner, 2D, 3D & Revit Files; sosial Facebook, Instagram, Pinterest.
- Tidak ada testimoni. Tidak ada gerakan/animasi yang teramati; tidak ada durasi yang diukur. Announcement bar mendaftar tiga pesan berputar di daftar isi, tetapi tidak ada rotasi yang terlihat secara visual.

## Sub-halaman
- /pricing, /about, /blog, /careers: template 404 yang SAMA. Heading: H4 "WOOPS..." (dengan elipsis), H1 "Page not found", lalu H2 footer "Company", "Customer Service", "Professionals", "Newsletter". Tidak ada heading kosong. Copy persis: "The page you requested could not be found." dan "Go to homepage". Tidak ada harga, produk atau testimoni. Video/iframe 0.
- /contact: redirect ke https://meridianstudio705.example Tab title: "Contact Meridian Studio 705 Copenhagen | Meridian Studio 705". Terlihat diredupkan di balik panel cookie: "Contact Information", "Please find your dedicated contact listed below.", "General Contact", "Sales Support & Webshop", "Meridian Studio 705 House & Boutique Hotel", "Design", dan heading "A&D & Contract Sales" dan "Wholesale" di kaki tampilan atas. Heading (atas saja, daftar isi): H2 "Contact Information"; lalu tiga H2 berulang "Collapsible content" — heading structure-only/placeholder di daftar isi, bukan judul bagian yang terlihat; judul bagian yang terlihat adalah H3 "General Contact", H3 "A&D & Contract Sales" dan H3 "Wholesale". Di bawah General Contact: H4 "Sales Support & Webshop", H4 "Meridian Studio 705 House & Boutique Hotel", H4 "Press", H4 "Design", H4 "Marketing", H4 "Accounting". TANPA H1 di halaman ini. Kontak di atas (listing-only, sebagian terlihat redup di screenshot): General inquiries hello@meridianstudio705.example; B2B sales hello@meridianstudio705.example; Webshop hello@meridianstudio705.example; telepon +45 48 40 61 00; Meridian Studio 705 House hello@meridianstudio705.example; Boutique Hotel hello@meridianstudio705.example; telepon +45 31 26 30 80; Press EU & Rest of World hello@meridianstudio705.example, US hello@meridianstudio705.example; Design Proposals hello@meridianstudio705.example; Marketing hello@meridianstudio705.example; Accounting hello@meridianstudio705.example. Tidak ada harga atau testimoni di atas halaman ini.

## §8A — Durasi & Easing Animasi
| # | Elemen | Durasi | Easing | Status |
|---|--------|--------|--------|--------|
| 1 | Video (0 video di semua halaman) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 2 | Gambar (49 `<img>` di HTML mentah) | 49 `<img>` di HTML mentah | tidak tercatat | Terverifikasi |
| 3 | H1 (1 `<h1>` di HTML mentah) | 1 `<h1>` di HTML mentah | tidak tercatat | Terverifikasi |
| 4 | Iframe (0 `<iframe>` di HTML mentah) | 0 `<iframe>` di HTML mentah | tidak tercatat | Terverifikasi |
| 5 | Panel cookie Cookiebot — scroll terkunci | panel cookie fixed di tengah, scroll terkunci di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 6 | Hero gelap di balik panel cookie | hero gelap di balik panel, tanpa produk yang terlihat jelas (teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi textAnimateIn (CSS) | 0,6 detik, delay 0,3 detik (terukur di CSS) | tidak tercatat | Terverifikasi |
| 8 | Animasi tw-bounce (CSS) | 1 detik infinite (terukur di CSS) | tidak tercatat | Terverifikasi |
| 9 | Transition tersering (CSS) | 0,1 detik (terukur di CSS, var --duration-short, tersering) | ease (terukur di CSS, tersering) | Terverifikasi |
| 10 | Gerakan di homepage | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 7/20.

## §12 Catatan lain
- Raw-vs-browser (menunggu Moy): 0 `<video>` mentah vs 0 browser; 49 `<img>` mentah vs 1 decoded di browser; 1 `<h1>` mentah ("Black Friday") vs 1 browser ("Black Friday Sale" — build mengikuti browser); 0 `<iframe>` mentah vs 0 browser.
- Literal "USD" 4× di HTML mentah: 2× di JSON ("currency_code": "USD") dan 2× di opsi pemilih mata uang (value="USD") — bukan teks terlihat; dialog "Currency selector" dibangun + panel catatan.
- Panel cookie memblokir semua scroll visual di setiap halaman — semua konten di bawah/di belakang panel adalah listing-only, dicatat sebagai batasan observasi di setiap bagian yang terdampak.
- "DE/EUR" di header BUKAN kasus kode mata uang — dibangun apa adanya.
