# Spesifikasi — Clearway Group (batch 231, #1154)

Situs: https://clearwaygroup.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 — TERMINAL DIBLOKIR (Cloudflare).

## §1 Ringkasan
- Homepage: bar atas tipis gelap: "0800 622 6030", "Contact Us", tautan hitung mundur "60% off Exclusives available for 15h 58m 42s", "£ GBP". Header putih: logo "Clearway Group"; nav "Black Friday", "Footwear", "Clothing", "Accessories", "Gift Guide"; tautan "View Wishlist", "Account", "Cart"; tombol "Search".
- Foto hero gelap selebar penuh seorang pria berjas, dengan heading dan tombol putih "Shop Now". H1 "BLACK FRIDAY" SEEN + H2 "20% OFF EVERYTHING" SEEN + H2 "60% off Exclusives - Today Only" SEEN. Hitung mundur berdetak (15h 58m 42s → 15h 55m 02s dalam ~3 menit; interval tidak terukur).
- TIDAK ada banner cookie. Prompt notifikasi "Never miss out 🛍️" ("Let us remind you of our Black Friday deals and any orders you place.", tombol "Later" dan "Allow") muncul setelah PageDown pertama, menutupi sebagian nav, bertahan sampai Home, hilang setelah reload (tidak ditutup). Chip "Daily Exclusives" + "X" kiri bawah menetap.
- 8 ubin kategori tanpa harga ("Footwear", "Clothing", "Boots", "Gifting", "Outerwear", "Trainers", "Knitwear", "Shoes"); 3 produk Exclusive "Torre Chocolate"/"Torre Navy"/"Torre Sand" £249 £99; blok layanan diringkas (pengiriman gratis UK/US/EU/Kanada/Australia dengan belanja minimum; new arrivals sebagai Koleksi Autumn/Winter '26; pengembalian gratis, Rest of World £15).
- TANPA testimoni. Footer TANPA email/telepon/alamat (telepon 0800 622 6030 hanya di bar atas); H3 "Keep In Touch" + "Subscribe to our newsletter to keep in touch" + kolom "Email Address" + tombol "signup for emails"; ikon pembayaran (Amazon Pay, American Express, Apple Pay, Clearpay, Google Pay, Klarna, Maestro, Mastercard, PayPal, Shopify Pay, Visa); sosial "Facebook - Clearway Group", "Instagram - @clearwaygroup", "Youtube - https://clearwaygroup.example"; grup "Help" ("FAQ's", "Contact", "Size Guide", "Care Guide"), "Services" ("Delivery / Shipping", "Returns & Refunds"), "Explore" ("About us", "Stories", "Press contacts", "Community"); "© 2026 Clearway Group. All Rights Reserved." + "Privacy Policy", "Cookie Policy", "Terms & Conditions".
- 0 video, 0 iframe di homepage. Tidak ada gerakan lain.
- /pricing + /about 404; /blog → /pages/sweeney-stories-collaborations REAL; /contact → /pages/get-in-touch REAL; /careers → /pages/careers REAL.

## §2 Struktur halaman
- `index.html` — homepage (bar atas + header + hero Black Friday + panel prompt notifikasi + panel chip + 8 ubin kategori + 3 produk Exclusive + blok layanan + footer; H1 SEEN).
- `pricing.html` — 404 (H1 "404 Page Not Found" + H2 "Whoops." + "Back to Homepage").
- `about.html` — 404 yang sama.
- `blog.html` — REAL top (H1 "Our Brand Stories & Collaborations" + panel catatan redirect ke /pages/sweeney-stories-collaborations + 4 kartu cerita).
- `contact.html` — REAL top (H1 "Get In Touch" + panel catatan redirect ke /pages/get-in-touch + H2 "Contact Us" + telepon/email/jam + formulir).
- `careers.html` — REAL top (H1 "Careers & Jobs" + panel catatan redirect ke /pages/careers + H3 "We are not currently hiring for any positions" + ringkasan + tombol).
- `style.css` — gaya (putih, bar atas gelap).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Bar atas: "0800 622 6030" + "Contact Us" + "£ GBP"; hitung mundur "60% off Exclusives available for 15h 58m 42s".
- Header: logo "Clearway Group"; nav Black Friday/Footwear/Clothing/Accessories/Gift Guide; "View Wishlist", "Account", "Cart"; tombol "Search".
- Hero: panel foto gelap selebar penuh seorang pria berjas; H1 "BLACK FRIDAY" SEEN; H2 "20% OFF EVERYTHING" SEEN; H2 "60% off Exclusives - Today Only" SEEN; ringkasan (harga berakhir segera; setiap pembelian membawa hadiah eksklusif); tombol "Shop Now".
- Prompt notifikasi (panel catatan): "Never miss out 🛍️" — muncul setelah PageDown pertama, menutupi sebagian nav, bertahan sampai Home, hilang setelah reload.
- Chip "Daily Exclusives" + "X" kiri bawah (panel catatan).
- 8 ubin kategori tanpa harga (Footwear, Clothing, Boots, Gifting, Outerwear, Trainers, Knitwear, Shoes).
- 3 produk Exclusive (H3 nama + £249 £99 masing-masing).
- Blok layanan: H3 "Free Shipping" + ringkasan; H3 "New Arrivals" + ringkasan; H3 "Free Returns" + ringkasan.
- Footer: H3 "Keep In Touch" + "Subscribe to our newsletter to keep in touch" + kolom "Email Address" + "signup for emails"; ikon pembayaran (Amazon Pay, American Express, Apple Pay, Clearpay, Google Pay, Klarna, Maestro, Mastercard, PayPal, Shopify Pay, Visa); sosial; H3 "Help" ("FAQ's", "Contact", "Size Guide", "Care Guide"); H3 "Services" ("Delivery / Shipping", "Returns & Refunds"); H3 "Explore" ("About us", "Stories", "Press contacts", "Community"); "© 2026 Clearway Group. All Rights Reserved." + "Privacy Policy", "Cookie Policy", "Terms & Conditions"; TANPA email/telepon/alamat.

## §4 Sub-halaman
- /pricing: 404 — H1 "404 Page Not Found"; H2 "Whoops."; tombol "Back to Homepage". Tab title "404 Not Found – Clearway Group".
- /about: 404 yang sama. Tab title "404 Not Found – Clearway Group".
- /blog: redirect ke /pages/sweeney-stories-collaborations — H1 "Our Brand Stories & Collaborations" SEEN; sub-copy "Get to know more about the history of the Clearway Group brand, our seasonal lookbooks, and our design collaborations."; 4 kartu cerita ("Meet our founders - 'Our Story'", "Read about the history of Clearway Group & the importance of the shoemaking craft", "Meet John, our lead shoemaker in Italy", "Discover our 'Inspiring Britain' campaign"). Tab title "Clearway Group Stories & Collaborations | Clearway Group".
- /contact: redirect ke /pages/get-in-touch — H1 "Get In Touch" SEEN; sub-copy "Need help? Get in touch with the team"; H2 "Contact Us"; telepon "+0800 622 6030"; email hello@clearwaygroup.example; jam "9am - 5.30pm Monday to Friday, excluding Bank Holidays"; formulir Name/Email/Phone/Message; TANPA alamat pos di atas. Tab title "Get In Touch – Clearway Group".
- /careers: redirect ke /pages/careers — H1 "Careers & Jobs" SEEN; H3 "We are not currently hiring for any positions" SEEN; ringkasan (merek didirikan di Inggris pada 1989, telah membuat sepatu selama lebih dari 30 tahun, berbasis di kantor pusat di Kentish Town, London); tombol "View Current Openings". Tab title "Careers | Clearway Group".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; mentah BELUM TERAMATI (terminal diblokir). Iframe: 0 di listing; mentah BELUM TERAMATI.
- Animasi teramati browser: hitung mundur berdetak (interval tidak terukur); prompt notifikasi muncul (durasi tidak tercatat); chip menetap. Tidak ada gerakan lain.
- Loader: tidak teramati di browser; mentah BELUM TERAMATI (terminal diblokir).

## §6 Warna dan tipografi (terukur dari terminal)
- TERMINAL DIBLOKIR (Cloudflare) — font dan warna token BELUM TERAMATI. Warna observasi browser: bar atas gelap, header putih.
- `prefers-reduced-motion`: BELUM TERAMATI (terminal diblokir).

## §7 Animasi — ringkasan
- Keyframes: BELUM TERAMATI (terminal diblokir).
- Durasi terukur: tidak ada — interval hitung mundur tidak terukur; kemunculan prompt tidak terukur.
- Transisi: BELUM TERAMATI (terminal diblokir).
- Loader: BELUM TERAMATI (terminal diblokir).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Hitung mundur bar atas | tidak tercatat (interval tidak terukur) | tidak tercatat (interval tidak terukur) | Terverifikasi |
| 2 | Prompt notifikasi "Never miss out" muncul | tidak tercatat (durasi kemunculan tidak tercatat) | tidak tercatat (durasi kemunculan tidak tercatat) | Terverifikasi |
| 3 | 0 `<video>` di listing browser | 0 `<video>` di listing browser | 0 `<video>` di listing browser | Terverifikasi |
| 4 | 0 `<iframe>` di listing browser | 0 `<iframe>` di listing browser | 0 `<iframe>` di listing browser | Terverifikasi |
| 5 | H1 "BLACK FRIDAY" SEEN | H1 SEEN | H1 SEEN | Terverifikasi |
| 6 | Chip "Daily Exclusives" + "X" menetap | tidak tercatat (elemen menetap, tanpa durasi) | tidak tercatat (elemen menetap, tanpa durasi) | Terverifikasi |
| 7 | Elemen loader | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 8 | `prefers-reduced-motion` di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 9 | Posisi header di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 10 | Transisi di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |

§8A counts: V=6, B=4, X=0. Filled: 2/20.

## §9 Media
- Video: 0 di listing; mentah BELUM TERAMATI. Iframe: 0 di listing; mentah BELUM TERAMATI. Gambar mentah: BELUM TERAMATI.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage; tidak ada nama testimoni.

## §11 Harga
- 3 produk Exclusive: Torre Chocolate £249 £99; Torre Navy £249 £99; Torre Sand £249 £99.
- "£ GBP" di bar atas; pengiriman Rest of World £15 (dalam blok layanan yang diringkas).

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** TERMINAL DIBLOKIR — homepage mentah adalah halaman tantangan Cloudflare ("Verifying your connection...", H1 "Your connection needs to be verified before you can proceed"). BUKAN konten situs. Nilai CSS, H1 mentah, video/iframe mentah BELUM TERAMATI; jangan dipakai.
- **Raw vs browser — video/iframe:** tidak dapat dibandingkan (terminal diblokir).
- **Tab title:** homepage "Clearway Group | Men's Footwear & Clothing"; /pricing, /about "404 Not Found – Clearway Group"; /blog "Clearway Group Stories & Collaborations | Clearway Group"; /contact "Get In Touch – Clearway Group"; /careers "Careers | Clearway Group".
- **Redirect:** /blog → /pages/sweeney-stories-collaborations; /contact → /pages/get-in-touch; /careers → /pages/careers.
- **§8A counts:** V=6, B=4, X=0. Filled: 2/20.
