# Prompt Final — Solstice Works 21 (#948, SiteInspire)

Replikakan situs Solstice Works 21 (https://solsticeworks21.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab homepage: "Solstice Works 21 | Women's Premium Essentials".

## Halaman utama
- Header: announcement bar "Black Friday Event: Up to 30% off almost everything."; navigasi Shop, Bags, Small Leather Goods, Build Your System, New Arrivals, Gift Guide, Black Friday, Search, Stores, My Account, Saved, Bag (0); logo "Solstice Works 21"; H1 structure-only "Solstice Works 21 | Women's Premium Essentials" (visually-hidden) + panel catatan.
- Hero: panel foto banner Black Friday ("BLACK FRIDAY IS HERE", "BESTSELLERS GOING FAST", "UP TO 30% OFF ALMOST EVERYTHING", "SHOP NOW →") dan panel foto gift guide (alt: "Holiday gift guide banner that reads 'Fewer, Solstice Works 21 gifts under $500'."); teks biasa "Fewer, Solstice Works 21".
- Tile kategori: H3 "Bags", H3 "Small Leather Goods", H3 "Accessories", H3 "New Arrivals" (masing-masing panel foto); H2 "New Structured Totes" (panel foto, alt sama), H2 "Cherry Capsule" (panel foto, alt sama).
- Pop-up sign-up (panel): "SHOP UP TO 30% OFF ALMOST EVERYTHING"; "Black Friday Event"; "Don't miss out, sign up for updates. Plus, get 15% off your first $150+ full-price purchase."; field "Email Address"; tombol "NEXT STEP"; "Close dialog"; panel catatan (muncul di setiap halaman, tidak didismiss, blokir scroll).
- Footer: "Join us in living fewer, better. Every day."; "By signing up, you agree to Solstice Works 21’s" + tautan "Privacy Policy", "Terms of Service"; H2 "CONTACT US" (telepon "+1 (844) 326-6005", "Mon-Fri 9am-3pm PT", tautan "Email Us" — hanya teks tautan, TIDAK ADA alamat email); H2 "CUSTOMERS" (Start a Return, Return Policy, FAQ, Catalogs and Mailers, Do Not Sell My Info); H2 "COMPANY" (About Group Gifting, Refer A Friend, About Us, For Women, By Women, Our Leather, Sustainability, Revive: Shop Preloved, Careers, Privacy Policy, Terms, Accessibility); selector "United States (US dollar)"; "© Solstice Works 21"; panel catatan (footer dibaca dari struktur halaman, bukan dicapai secara visual). TIDAK ADA harga produk atau testimoni. 0 video, 0 iframe.

## Sub-halaman
- /pricing: 404 bermerek — intro "That page doesn't exist, but we found something better."; H3 "Bags", "Small Leather Goods", "New Arrivals", "Gifting"; H2 "Find Your Work Bag", "Organization Capsule"; footer H2 "CONTACT US", "CUSTOMERS", "COMPANY"; pop-up sign-up.
- /about: redirect ke homepage — reproduksi homepage + panel catatan redirect.
- /blog: halaman catatan off-site (solsticeworks21.example) — header "Solstice Works 21", navigasi "Collection Launches", "Sustainability", "Shop solsticeworks21.example"; TIDAK ADA H1; teks pembuka diringkas; 10 judul artikel H2 pertama sesuai urutan ("Introducing the Ecuador Hat" … "Why Greenwashing is a Problem").
- /contact: halaman error polos — "Something went wrong." (teks biasa, bukan heading); H3 "What happened?" + "404 Not Found"; H3 "What can I do?" + tautan "Return to the previous page."; tanpa header/footer.
- /careers: LIVE di /pages/careers — H1 "Careers"; panel foto kantor (alt: "Modern office with a desk, chairs, couch, and a large wall art."); panel iframe "Greenhouse Job Board"; "Create a Job Alert" + panel catatan (hanya sebagian terlihat); pop-up sign-up.

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — video dan gambar sebagai panel berlabel; script eksternal saja.
- SATU H1 di homepage (structure-only), SATU H1 di /about (homepage), SATU H1 di /careers ("Careers"); TIDAK ADA H1 di /pricing, /blog, dan /contact. JANGAN membuat <h1> tambahan.
- JANGAN invent testimoni, produk, harga, atau teks apa pun — hanya yang tercatat di observasi. TIDAK ADA harga produk di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticeworks21.example — dicek terminal 28 Nov 2026, homepage 363.028 byte, CSS utama theme.css 240.571 karakter (5 file yang dicek total 250.578 karakter; situs memakai 23 file CSS).
- Font: StyreneA-Regular-Web, StyreneA-Light-Web, Panama Monospace.
- Warna token: tidak tercatat (tidak ada token warna situs yang diekstrak dari CSS yang dicek).
- Durasi & easing: variantSelectorInfoOpening .3s ease-in-out forwards / Closing .15s ease-in-out forwards; shopTheLookDotKeyframe 1.4s ease-in-out infinite; bouncingSpinnerAnimation 1.4s infinite ease-in-out both; buttonFromLeftToRight/RightToLeft/TopToBottom .5s ease-in-out forwards; cartEmptyOpening .8s cubic-bezier(.215,.61,.355,1); lazyLoader 3s infinite; lds-ellipsis1/2/3 .6s infinite; loading-dots 1s steps(4,end) infinite; testimonialOpening .4s cubic-bezier(.25,.46,.45,.94) .8s forwards; testimonialClosing .4s cubic-bezier(.55,.055,.675,.19) forwards; transition tersering opacity .3s ease-in-out (7×); easing tersering ease-in-out (111×); keyframes bouncingSpinnerAnimation, buttonFromLeftToRight, buttonFromRightToLeft, buttonFromTopToBottom, cartEmptyOpening, lazyLoader, lds-ellipsis1, lds-ellipsis2, lds-ellipsis3, loading-dots, shareItemAnimation, shopTheLookDotKeyframe, testimonialClosing, testimonialOpening, variantSelectorInfoClosingAnimation, variantSelectorInfoOpeningAnimation.
- Layout & mobile: breakpoint min-width 641px (66×), 1008px (34×), 1140px (29×).
- Raw HTML: 0 `<video>`, 22 `<img>`, 1 `<h1>` (visually-hidden), 0 `<iframe>`; literal "USD" 65× di JSON/konfigurasi — bukan teks utama.
- Yang BELUM TERAMATI: token warna situs.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | tidak tercatat | Terverifikasi |
| 2 | 22 <img> di HTML mentah | 22 <img> di HTML mentah | tidak tercatat | Terverifikasi |
| 3 | 1 <h1> di HTML mentah (structure-only) | 1 <h1> di HTML mentah | tidak tercatat | Terverifikasi |
| 4 | 0 <iframe> di HTML mentah | 0 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 5 | Pop-up sign-up di setiap halaman, scroll terkunci (teramati) | scroll terkunci oleh pop-up (teramati) | tidak tercatat | Terverifikasi |
| 6 | Pop-up muncul setelah load / scroll pertama (teramati) | tidak tercatat (kemunculan saja, durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 7 | Animasi testimonialOpening (CSS) | 0,4 detik (terukur di CSS) | cubic-bezier(.25,.46,.45,.94) (terukur di CSS) | Terverifikasi |
| 8 | Animasi lazyLoader (CSS) | 3 detik (terukur di CSS) | tidak tercatat (easing tidak diset di shorthand) | Terverifikasi |
| 9 | Transition tersering opacity .3s ease-in-out (CSS) | 0,3 detik (terukur di CSS) | ease-in-out (terukur di CSS) | Terverifikasi |
| 10 | Footer tidak tercapai secara visual karena pop-up (teramati) | tidak tercatat (bukan fakta timing) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 7/20.
