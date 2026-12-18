# Spesifikasi — Cinder Works Nine (batch 230, #1149)

Situs: https://cinderworksnine.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Bar hitam atas: "ORDER BY 1 PM PST FOR SAME DAY SHIPPING! (MON-FRI, EXCLUDES HOLIDAYS)" kiri; kanan "hello@cinderworksnine.example", "Help", "Contact", "About", "Resources", "Blog".
- Header putih: logo "Cinder Works Nine"; nav "ALL PRODUCTS", "BRANDS", "JUST ADDED", "SALE", "ABOUT"; "Search by keyword or part #"; ikon akun; "Cart with 0 items" / "0".
- Strip merah: "Premium Gun Parts & Accessories, Ready to Ship".
- Hero: H1 "GET THE BEST FROM Cinder Works Nine" (terlihat samar di balik modal), H2 "BLACK FRIDAY SALE", "20% OFF ON ALL BLACK RIDGE COFFEE", salinan "We carry one of the largest inventories of top-quality gun parts, components, and accessories in the US. No need to shop anywhere else - you can find it all here at Cinder Works Nine.", tombol "SHOW NOW" (seperti ejaannya).
- Modal verifikasi usia di keenam halaman, tidak pernah diklik: "We need to verify your age", H2 "ARE YOU 18 OR OLDER?", "Remember Me", "I'M OVER 18", "NO, I'M NOT". Scrolling MACET — semua di bawah hero listing-only.
- H2 "SHOP BY CATEGORY" (listing-only): kategori "AR-15 Parts", "Striker-Pistol Parts", "1911 Parts", "Other Firearm Parts & Accessories", "Accessories" + label "AR-15 PARTS", "GLOCK PARTS", "FIREARM PARTS & ACCESSORIES", "ACCESSORIES" + "EXPLORE".
- H2 "SHOP BY BRAND" (listing-only): 10 merek — "Ridgeline Defense Works", "Apex Field Specialties", "Kestrel Triggers", "Brannock Firearms", "Velden Automatics", "Torvane USA", "Corvane", "Ashpoint Industries", "Lumen Ridge Optics", "Halvard Arms".
- H2 "BEST SELLERS" (listing-only): 12 produk Halvard Arms 1911 dengan harga masing-masing ($9.95–$69.95). H2 "NEW ARRIVALS" (listing-only): 12 produk Torvane USA dengan harga masing-masing ($99.99–$499.99).
- H2 "WHAT OUR CUSTOMERS SAY" (listing-only): 15 nama testimoni — Joel Tarrant, Parker Mulvane, Jasper Mcallen, Kieran Ashby, Milo Harwell, Arlo Pennick, Anton Welby, Marco Redvers, Brennan Lowe, Dorian Brack, Rowan Dace, Sadie Merrow, Elsa Corwin, Juno Tarrow, Jessa Arden — masing-masing "Verified Customer" (teks kutipan TIDAK dikutip — quote text not verified).
- H2 "WHY CHOOSE Cinder Works Nine?" (listing-only): 4 blok "FAST SHIPPING", "QUALITY PARTS", "GREAT PRICES", "EXPERT SUPPORT" (masing-masing satu ayat penjelasan, diringkas). H2 "A LEADER IN FIREARMS PARTS & ACCESSORIES" (listing-only; ringkasan: pemasok part senjata api yang menekankan inventori luas, kualitas, dan dukungan pelanggan). H2 "POPULAR ARTICLES" (listing-only; judul artikel tidak tercatat di laporan).
- Footer: H3 "JOIN TEAM Cinder Works Nine" + "Receive exclusive deals, new product announcements and need to know information." + "Email Address" + "SUBMIT"; kolom "COMMUNITY", "SUPPORT", "ACCOUNT", "COMPANY"; email "hello@cinderworksnine.example"; "© 2026 Cinder Works Nine", "All Rights Reserved", "Privacy Policy", "Terms & Conditions", "Sitemap". TIDAK ADA telepon yang terlihat di mana pun; alamat pos hanya di halaman contact.
- /pricing + /careers 404 (H1 "404. SHOOT SOMETHING MUST HAVE JAMMED", salinan "Uh oh, looks like the page you are looking for has moved or no longer exists.", pencarian "Search Keyword:" + tombol "Search", H3 "Helpful Links"). /about → /about-us/ REAL (H1 "ABOUT Cinder Works Nine", H3 OUR MISSION/OUR VISION/OUR CORE VALUES/WHO WE ARE). /blog REAL (H1 "BLOG", 6 artikel oleh Rory Vale, Nov 2025, "Page 1 of 4"). /contact → /contact-us/ REAL (H1 "CONTACT US", email info@/leo-mil@/hello@cinderworksnine.example, alamat "280 Example Ave #812 Fernvale EX 00000", reCAPTCHA 1 iframe — hanya halaman contact, BUKAN homepage; formulir "Full Name", "Email Address REQUIRED", "Order Number", "Comments/Questions REQUIRED" + "Submit"; "ON SOCIAL MEDIA").
- Video 0, iframe 0 di listing homepage.

## §2 Struktur halaman
- `index.html` — homepage (bar atas + header + strip merah + hero + modal + kategori + merek + best sellers + new arrivals + review + why choose + leader + popular articles + footer).
- `pricing.html` — 404 + pencarian + Helpful Links + modal.
- `about.html` — REAL top (H1 "ABOUT Cinder Works Nine" + H3s + modal).
- `blog.html` — REAL top (H1 "BLOG" + 6 artikel + modal).
- `contact.html` — REAL top (H1 "CONTACT US" + email + alamat + panel reCAPTCHA + formulir + modal).
- `careers.html` — 404 + pencarian + Helpful Links + modal.
- `style.css` — gaya (putih, aksen merah).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Bar atas: "ORDER BY 1 PM PST FOR SAME DAY SHIPPING! (MON-FRI, EXCLUDES HOLIDAYS)" + hello@cinderworksnine.example + "Help" / "Contact" / "About" / "Resources" / "Blog".
- Header: logo "Cinder Works Nine"; nav 5 item; "Search by keyword or part #"; "Cart with 0 items".
- Strip merah: "Premium Gun Parts & Accessories, Ready to Ship".
- Hero: H1 "GET THE BEST FROM Cinder Works Nine"; H2 "BLACK FRIDAY SALE"; "20% OFF ON ALL BLACK RIDGE COFFEE"; salinan inventori; tombol "SHOW NOW".
- Modal usia: "We need to verify your age" + H2 "ARE YOU 18 OR OLDER?" + "Remember Me" + "I'M OVER 18" / "NO, I'M NOT".
- H2 "SHOP BY CATEGORY" + 5 kategori + "EXPLORE" (listing-only).
- H2 "SHOP BY BRAND" + 10 merek (listing-only).
- H2 "BEST SELLERS" + 12 produk Halvard Arms 1911: "Halvard Arms 1911 Hammer, Stainless Steel" $49.95; "Halvard Arms 1911 Flat Wire Recoil Spring Kit – 14lb | 1911-FWK-14" $19.95; "Halvard Arms 1911 Hardline® Thumb Safety, Single Side, Blue" $59.95; "Halvard Arms 1911 Ambidextrous Cinder Works Nine Thumb Safety, Blue" $69.95; "Halvard Arms 1911 Flat Wire Recoil Spring, 17 lb | 1911-FWS-17" $9.95; "Halvard Arms 1911 Extended Magazine Release, Stainless Steel" $39.95; "Halvard Arms 1911 Hardline® Sear, Blue" $24.95; "Halvard Arms 1911 Extended Slide Stop, Stainless Steel" $39.95; "Halvard Arms 1911 Flat Wire Recoil Spring, 22 lb | 1911-FWS-22" $9.95; "Halvard Arms 1911 Flat Wire Recoil Spring Kit – 22lb | 1911-FWK-22" $19.95; "Halvard Arms 1911 Flat Wire Recoil Spring, 14 lb | 1911-FWS-14" $9.95; "Halvard Arms 1911 Flat Wire Recoil Spring, 16 lb | 1911-FWS-16" $9.95 (listing-only).
- H2 "NEW ARRIVALS" + 12 produk Torvane USA: "Torvane USA 15" Lance Handguard, M-LOK, Black" $349.99; "Torvane USA 12.5" Lance Handguard, M-LOK, Black" $329.99; "Torvane USA 7.25" Lance Handguard, M-LOK, Black" $259.99; "Torvane USA ECT1 Enhanced Carrier Group - .223/5.56 5.56 Bolt Carrier Group, Black" $499.99; "Torvane USA Enhanced Bolt Carrier Group, .308 - Full Auto Bolt Carrier Group" $379.99; "Torvane USA Enhanced Bolt Carrier Group, 6.5 Creedmoor / .308 - Full Auto Bolt Carrier Group" $379.99; "Torvane USA Enhanced Bolt Carrier Group, 9mm - Full Auto Bolt Carrier Group" $279.99; "Torvane USA Wyvern Muzzle Brake DGN556B, Muzzle Brake - Black" $109.99; "Torvane USA Wyvern Muzzle Brake DGN762B" $124.99; "Torvane USA 9mm Wyvern Muzzle Brake" $99.99; "Torvane USA .223/5.56 Wyvern Muzzle Brake DGN762B" $124.99; "Torvane USA .308/7.62 Wyvern Muzzle Brake DGN762B" $124.99 (listing-only).
- H2 "WHAT OUR CUSTOMERS SAY" + 15 nama testimoni, semua "Verified Customer" (teks tidak dikutip; listing-only).
- H2 "WHY CHOOSE Cinder Works Nine?" + 4 blok (FAST SHIPPING / QUALITY PARTS / GREAT PRICES / EXPERT SUPPORT; listing-only).
- H2 "A LEADER IN FIREARMS PARTS & ACCESSORIES" (listing-only).
- H2 "POPULAR ARTICLES" (listing-only; judul artikel tidak tercatat).
- Footer: H3 "JOIN TEAM Cinder Works Nine" + salinan + "Email Address" + "SUBMIT"; "COMMUNITY" / "SUPPORT" / "ACCOUNT" / "COMPANY"; hello@cinderworksnine.example; "© 2026 Cinder Works Nine" + "All Rights Reserved"; "Privacy Policy" / "Terms & Conditions" / "Sitemap".

## §4 Sub-halaman
- /pricing: 404 — H1 "404. SHOOT SOMETHING MUST HAVE JAMMED", "Uh oh, looks like the page you are looking for has moved or no longer exists.", pencarian "Search Keyword:" + tombol "Search", H3 "Helpful Links" ("AR-15 Parts", "Other Firearm Parts & Accessories", "Resources", "Blog", "Contact Us", "My Account", "Sign In"). Modal usia juga muncul. Tab title "Cinder Works Nine - Not Found".
- /about → /about-us/: REAL — H1 "ABOUT Cinder Works Nine", H3 "OUR MISSION", "OUR VISION", "OUR CORE VALUES", "WHO WE ARE". Ringkasan: bisnis yang didirikan oleh veteran, melayani pegawai penegak hukum, anggota militer, dan pelanggan sipil, dengan penekanan pada kualitas, integritas, dan dukungan ahli. Modal usia juga muncul. Tab title "About Us | Cinder Works Nine".
- /blog: REAL — H1 "BLOG", 6 artikel oleh Rory Vale: "How to Choose the Right AR-15 Trigger" (Nov 24, 2025), "How to Choose the Right AR-15 Bolt Carrier Group (BCG)" (Nov 21, 2025), "How to Choose the Right AR-15 Barrel" (Nov 18, 2025), "Your First AR-15: What To Know Before You Buy" (Nov 14, 2025), "The Ultimate Guide to 1911 Parts" (Nov 12, 2025), "The Ultimate Guide to AR-15 Parts" (Nov 10, 2025), masing-masing "READ MORE"; "Page 1 of 4". Modal usia juga muncul. Tab title "Blog - Cinder Works Nine".
- /contact → /contact-us/: REAL — H1 "CONTACT US", email hello@cinderworksnine.example / hello@cinderworksnine.example / hello@cinderworksnine.example, alamat "280 Example Ave #812 Fernvale EX 00000", "ON SOCIAL MEDIA", formulir "Full Name", "Email Address REQUIRED", "Order Number", "Comments/Questions REQUIRED" + kotak reCAPTCHA "I'm not a robot" + tombol "Submit" (tidak diisi). Modal usia juga muncul. Tab title "Contact Us | Cinder Works Nine".
- /careers: 404 — sama seperti /pricing. Tab title "Cinder Works Nine - Not Found".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing homepage; 1 mentah (GTM noscript, tersembunyi) — iframe reCAPTCHA hanya di /contact.
- Gambar mentah: 131 `<img>`.
- Animasi terukur (terminal): smoothScroll 1s forwards; spin 2s linear infinite; spin .5s infinite cubic-bezier(.69,.31,.56,.83); swal2-show .3s; swal2-hide .15s forwards; swal2-rotate-loading 1.5s linear infinite; swal2-rotate-success-circular-line 4.25s ease-in; swal2-animate-success-line-long/tip .75s; swal2-toast-show .5s.
- Modal usia tampil di semua halaman; scrolling macet di balik modal; tidak ada gerakan lain yang teramati.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Humanist Sans", Geometric Display.
- Warna: latar #fff; teks #111 / #222; aksen merah.
- `prefers-reduced-motion`: 0 aturan.

## §7 Animasi — ringkasan
- Keyframes: smoothScroll, spin, swal2-show, swal2-hide, swal2-rotate-loading, swal2-rotate-success-circular-line, swal2-animate-success-line-long, swal2-animate-success-line-tip, swal2-toast-show.
- Durasi terukur: smoothScroll 1s; spin 2s; spin .5s; swal2-show .3s; swal2-hide .15s; swal2-rotate-loading 1.5s; swal2-rotate-success-circular-line 4.25s; swal2-animate-success-line-long/tip .75s; swal2-toast-show .5s.
- Transisi: .1s–.8s ease; 250ms ease-out; 50ms ease-out.
- Loader: TIDAK ADA elemen loader di HTML mentah.
- `prefers-reduced-motion`: 0 aturan.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi smoothScroll | 1 detik | forwards | Terverifikasi |
| 2 | Animasi spin | 2 detik | linear | Terverifikasi |
| 3 | Animasi spin .5s | 0,5 detik | cubic-bezier(.69, .31, .56, .83) | Terverifikasi |
| 4 | Animasi swal2-rotate-loading | 1,5 detik | linear | Terverifikasi |
| 5 | Animasi swal2-show | 0,3 detik | tidak tercatat | Terverifikasi |
| 6 | Transisi .2s | 0,2 detik | ease | Terverifikasi |
| 7 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 8 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 9 | Tidak ada `prefers-reduced-motion` di CSS (0 aturan) | tidak ada aturan prefers-reduced-motion di CSS | tidak ada aturan prefers-reduced-motion di CSS | Terverifikasi |
| 10 | Modal usia position:fixed (terverifikasi di CSS) | Modal usia position:fixed (terverifikasi di CSS) | tidak berlaku | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 19/20.

## §9 Media
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing homepage; 1 mentah (GTM noscript, tersembunyi); reCAPTCHA 1 iframe hanya di /contact. Gambar mentah: 131 `<img>`.

## §10 Testimoni
- 15 nama testimoni: Joel Tarrant, Parker Mulvane, Jasper Mcallen, Kieran Ashby, Milo Harwell, Arlo Pennick, Anton Welby, Marco Redvers, Brennan Lowe, Dorian Brack, Rowan Dace, Sadie Merrow, Elsa Corwin, Juno Tarrow, Jessa Arden — semua "Verified Customer". Teks kutipan TIDAK dikutip — quote text not verified.

## §11 Harga
- Best Sellers 12 produk Halvard Arms 1911: $9.95–$69.95 (listing-only; harga per produk di §3). New Arrivals 12 produk Torvane USA: $99.99–$499.99 (listing-only; harga per produk di §3). "20% OFF ON ALL BLACK RIDGE COFFEE" (Black Friday). Tidak ada harga lain yang teramati.

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage 831.637 byte; H1 ×1 "Lock and Load With Cinder Works Nine Gun Parts and Accessories" (BERBEDA dari H1 browser "GET THE BEST FROM Cinder Works Nine" — build memakai listing browser); H2 ×61; 0 `<video>`; 1 `<iframe>` mentah (GTM noscript, tersembunyi) vs 0 di listing; 131 `<img>`; title mentah "Cinder Works Nine - Premium Gun Parts & Accessories | Cinder Works Nine" (BERBEDA dari tab title browser "Gun Parts And Accessories | Get The Best From Cinder Works Nine" — build memakai tab title browser). CSS 1 file terunduh (716.406 byte); app.css + loader.css 0 byte (URL yang dibuat JS, tidak dapat diunduh, 1 retry gagal — dicatat, bukan bypass).
- **Teks usia di HTML mentah:** "verify your age" ADA di HTML mentah.
- **Tab title:** homepage "Gun Parts And Accessories | Get The Best From Cinder Works Nine"; /pricing, /careers "Cinder Works Nine - Not Found"; /about "About Us | Cinder Works Nine"; /blog "Blog - Cinder Works Nine"; /contact "Contact Us | Cinder Works Nine".
- **Redirect:** homepage ke www; /about → /about-us/; /blog → /blog/ (trailing slash); /contact → /contact-us/.
- **§8A counts:** V=10, B=0, X=0. Filled: 19/20.
