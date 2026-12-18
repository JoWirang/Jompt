# Spesifikasi — Bramble Labs 141 (#944, SiteInspire)

- Situs: Bramble Labs 141 — https://bramblelabs141.example
- Redirect: https://bramblelabs141.example → https://bramblelabs141.example /pricing, /about, /contact, /careers tanpa redirect; /blog redirect ke /blogs/features
- Judul tab: homepage "Style. Sneakers. Culture. Community. | BRMBL."; /pricing, /about, /careers "404 Not Found – BRMBL."; /blog "Features – BRMBL."; /contact "404 Not Found" (halaman error polos)
- H1 per halaman: homepage 1, /pricing 1, /about 1, /blog 1, /contact 0, /careers 1
- Video per halaman (browser): homepage ≥1 elemen video ("Unable to play media." [disabled]); /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Gambar per halaman (browser): homepage 0 pending dan 0 unavailable di tiap screenshot (decoded bervariasi 4–8 per viewport); /pricing, /about, /careers 3 decoded / 0 pending / 0 unavailable di tampilan atas; /blog 6 decoded / 0 pending / 0 unavailable; /contact 0 decoded

## Inspeksi terminal
Homepage curl 1.108.483 byte; CSS 2 file, total 250.781 karakter (theme.css 241.267 + fonts.css 9.513). Raw HTML: 4 `<video>`, 180 `<img>`, 1 `<h1>` (logo "BRMBL.", SVG), 0 `<iframe>`. Literal "USD" 42× — semuanya di market switcher ("USD $"), bukan teks utama. Font: a geometric sans (hosted font service). Transition tersering: transform .3s ease (18×), opacity .3s ease (16×), opacity .2s ease (12×), transform .2s ease (7×); easing tersering ease (170×), ease-in-out (3×), linear (3×). Animasi terukur: LoadingLogo 1s ease-in-out infinite; NudgeImage .9s ease 1s forwards; prd-countdown-tick .3s cubic-bezier(.22,1,.36,1); pswp-clockwise .6s linear infinite; skeleton-shimmer 1.2s infinite; slideIn .5s ease 0s forwards; tickerTrack linear infinite, durasi calc(1s*var(--Ticker_Speed)) — var --Ticker_Speed TIDAK diset di CSS/HTML yang dicek. Keyframes: DotFlash, LoadingLogo, NudgeImage, prd-countdown-tick, pswp-clockwise, skeleton-shimmer, slideIn, tickerTrack. Breakpoint: min-width 900.02px (158×), 768px (137×), 1200.02px (80×), 1440px (8×), max-width 767.98px (7×), 1600px (7×). Radius tersering 2px (29×), 4px (22×). Font-size tersering 14px dan 12px (31× masing-masing).

## Halaman utama (index.html)
- Ticker atas (berulang): "BLACK FRIDAY SALE UP TO 50% OFF", "NEW IN: YKC, PIQUANTE, BRMBL. X TRAIL WATCH", "FREE UK SHIPPING ON ORDERS OVER £150", "30% OFF SELECTED FULL-PRICE STYLES", "NEW IN SNEAKERS: ADLER, GRIPPA TOESPLIT, VELO".
- H1 "BLACK FRIDAY"; "LIMITED TIME", "UP TO 50% OFF", "Shop the sale".
- Hero: 1 elemen video "Unable to play media." [disabled]; kontrol "UNMUTE" dan "PLAY VIDEO"; area hero tampil sebagai blok biru gelap/hitam besar tanpa orang, produk, atau adegan di stills (bisa jadi frame video gelap, bukan kegagalan — tidak diputar untuk mengecek). Teks "LIMITED TIME" tampil blur / sebagian tertutup di satu screenshot.
- Menu: "BLACK FRIDAY", "MEN", "WOMEN", "LIFESTYLE", "BRMBL. LABEL", "BRANDS", "LAUNCHES"; header "Search", "Account", "Wishlist", "Cart", logo "BRMBL.".
- H2 "New Launches" — "Northstep U880v7 Sneaker - Made in USA", "Northstep Allerdale Sneaker", "Lindell Vintage Bramble Labs 141 1947 301 Jeans", "Air Volant 1 Retro Hi Sneaker", "Adler Bw Army Sneaker", "Velo Cushion Plus Sneaker". H2 "Latest Sneakers" — "Northstep 2010 Sneaker", "Northstep 1890A Sneaker", "Asaki Gel-City Sneaker", "Solmark X-Ridge Expedition Sneaker", "Velo Spring R4 Sneaker", "Velo Cushion Plus Sneaker". H2 "The gift edit" — "Plenty Clothes The Winona Dress", "Plenty Clothes The Uma Trousers", "Our Heirloom Check Grid Cloth Borrowed Shirt", "Common Works Twill Military Chino", "Maison Garçon Plus Dobby Cloth Asymetric Blazer" (ejaan "Asymetric" seperti ditampilkan). TIDAK ADA harga di tile produk mana pun.
- H2 "SHOP BY CATEGORY" — H3 "Shop New In", "Shop Sneakers", "Shop Bramble Labs 141", "Shop Lifestyle", "Shop BRMBL. Label", "Shop Sale".
- H2 "BRMBL. LABEL" — paragraf Shale Isle DIRINGKAS: Shale Isle sebagai fixture permanen dengan fokus lebih dekat musim ini pada eksperimen kain (halaman mengeja satu kata "seaon"). H2 "BRMBL. X TRAIL WATCH" — paragraf DIRINGKAS: bab terbaru kolaborasi berkelanjutan, disajikan sebagai dibuat untuk perjalanan ke depan.
- H2 "Features" — H3 "BRMBL. x YKC: Where British Heritage Meets the Everyday", "BRMBL. x Trail Watch: For The Journey Ahead", "BRMBL. x TRAIL WATCH", "BRMBL. X TRAIL WATCH 01 — BRMBL. EDITORIAL", "BRMBL. x FUMIO HIRATA", "BRMBL. x FUMIO HIRATA 02 — BRMBL. EDITORIAL", "BRMBL. x YKC: THE COLLECTION 03 — BRMBL. EDITORIAL".
- Tautan section: "SHOP THE COLLECTION", "SHOP THE LATEST", "Explore the collection", "View all".
- H2 "JOIN OUR COMMUNITY" — copy newsletter diawali "Subscribe for the latest in fashion, sport and culture, exclusive collaborations and perks, selected" (terpotong di tampilan halaman); field "EMAIL ADDRESS", tombol "SIGN UP".
- Footer: "ABOUT" (About Us, Careers, Stores), "CUSTOMER SERVICE" (Help, Shipping, Returns, Payments, Your Order), "CONTACT US" (Email us, Message us — tautan, tanpa alamat ditampilkan), sosial Instagram, Facebook, YouTube, TikTok, X; "Gift Cards", "App Store", "Play Store", "Terms & Conditions", "Cookie Settings", "Privacy Policy", "Other Policies", "United Kingdom GBP", "© Ashford and Pell Limited". TIDAK ADA kontak footer (email, alamat pos, telepon).
- Cookie banner (homepage, halaman 404 branded, dan blog; tidak terlihat di /contact polos), teks persis: "This website uses cookies to enhance user experience and to analyze performance and traffic on our website. We also share information about your use of our site with our social media, advertising and analytics partners." Tombol: "DO NOT SELL MY PERSONAL INFORMATION", "ACCEPT COOKIES", dan close "X". Tidak didismiss; menutupi baris legal bawah di screenshot.
- Gerakan: ticker promo atas bergerak/berulang terus, pesannya bergeser antar tampilan. Durasi tidak diukur (durasi ticker memakai var --Ticker_Speed yang tidak diset — lihat §8A). Tidak ada animasi lain yang dihitung waktunya; panah carousel terlihat tapi tidak dipakai.

## Sub-halaman
- /pricing, /about, /careers: ketiganya 404 branded dengan bentuk yang SAMA. H1 "404", H2 "SORRY, THIS PAGE COULD NOT BE FOUND", intro "It looks like this page you’re looking for might have been removed, changed or is temporarily unavailable.", tombol/tautan "GO TO HOMEPAGE", lalu H2 "NEED SOME INSPIRATION?" dengan tautan gambar "Men's", "Women's", "Lifestyle". Cookie banner ada.
- /blog: live, redirect ke /blogs/features. H1 "FEATURES". Artikel teratas: "BRMBL. x YKC: Where British Heritage Meets the Everyday", "BRMBL. x Trail Watch: For The Journey Ahead", "BRMBL. x Fumio Hirata", "BRMBL. x TRAIL WATCH 01 — BRMBL. EDITORIAL", "BRMBL. x FUMIO HIRATA 02 — BRMBL. EDITORIAL", "BRMBL. x YKC: THE COLLECTION 03 — BRMBL. EDITORIAL". Tidak ada paragraf intro terpisah di atas. Cookie banner ada.
- /contact: 404 polos/tanpa brand, berbeda dari 404 lainnya: tanpa header, menu, atau footer BRMBL.; H3 "What happened?", H3 "What can I do?", teks "Something went wrong." dan "404 Not Found", tautan "Return to previous page". Tidak ada cookie banner.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Ticker promo atas bergerak terus (teramati) + tickerTrack linear infinite (CSS) | tidak tercatat (var --Ticker_Speed tidak diset di CSS/HTML yang dicek) | linear (terukur di CSS) | Terverifikasi |
| 2 | 4 <video> di HTML mentah (hero 2 + CTA 2, autoplay loop muted) | 4 <video> di HTML mentah, autoplay terukur | tidak tercatat | Terverifikasi |
| 3 | Video hero "Unable to play media." [disabled] (teramati) | video tidak bisa diputar (teramati) | tidak tercatat | Terverifikasi |
| 4 | 180 <img> di HTML mentah | 180 <img> di HTML mentah | tidak tercatat | Terverifikasi |
| 5 | 1 <h1> di HTML mentah (logo "BRMBL.") | 1 <h1> di HTML mentah | tidak tercatat | Terverifikasi |
| 6 | 0 <iframe> di HTML mentah | 0 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 7 | Animasi LoadingLogo (CSS) | 1 detik (terukur di CSS) | ease-in-out (terukur di CSS) | Terverifikasi |
| 8 | Animasi skeleton-shimmer (CSS) | 1,2 detik (terukur di CSS) | tidak tercatat | Terverifikasi |
| 9 | Transition tersering (CSS) | 0,3 detik (terukur di CSS) | ease (terukur di CSS) | Terverifikasi |
| 10 | Animasi slideIn (CSS) | 0,5 detik (terukur di CSS) | ease (terukur di CSS) | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 11/20.

## §12 Catatan lain
- Raw-vs-browser: 4 `<video>` mentah (hero desktop+mobile dan CTA carousel desktop+mobile, semuanya autoplay loop muted playsinline) vs ≥1 elemen video browser ("Unable to play media." [disabled]); 180 `<img>` mentah vs 4–8 decoded per viewport browser; 1 `<h1>` mentah (logo "BRMBL.", SVG) vs H1 browser "BLACK FRIDAY"; 0 `<iframe>` mentah vs 0 browser.
- Harga katalog £0.00 dari agen katalog BUKAN harga jual nyata — TIDAK ADA harga di mana pun di build; tile produk hanya nama, tanpa angka harga.
- Literal "USD" 42× di HTML mentah — semuanya di market switcher ("USD $"), bukan teks utama; TIDAK ADA token "USD" di HTML/CSS/JS build. Footer live menampilkan "United Kingdom GBP" (ditulis apa adanya).
- Animasi lain yang terukur di CSS (tidak masuk §8A): NudgeImage .9s ease 1s forwards; prd-countdown-tick .3s cubic-bezier(.22,1,.36,1); pswp-clockwise .6s linear infinite.
- TIDAK ADA harga produk, testimoni, atau kontak footer di situs ini.
