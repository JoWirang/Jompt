# Spesifikasi — Northbound Craft (batch 240, #1198)

Situs: https://northboundcraft.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://northboundcraft.example → https://northboundcraft.example (hanya penambahan www) — judul "Shopify Checkout & Shipping Optimization | Northbound Craft".
- Tidak ada banner cookie, modal, pop-up, sign-in wall, atau bot check yang SEEN di screenshot di keenam halaman mana pun. Entri Cloudflare "Verifying..." dan "Verification failed" hanya-listing, bukan SEEN, dan tidak memblokir.
- Satu-satunya elemen seperti panel yang SEEN adalah tombol messenger Intercom kecil berwarna teal, fixed di kanan bawah di setiap halaman (dengan dot notifikasi merah di beberapa halaman); tombol itu tidak pernah dibuka dan tidak pernah menutupi konten utama.
- Bar navigasi atas TIDAK fixed: bar itu ikut ter-scroll setelah scroll pertama.
- H1: "Win every checkout" — SEEN.
- TIDAK ADA harga di homepage — tidak ada harga, mata uang, atau harga paket yang SEEN di screenshot mana pun atau di listing halaman.
- Footer: "Copyright © 2026 Northbound Craft", "Privacy Policy", "Terms of Service"; tidak ada alamat pos, nomor telepon, atau alamat email yang SEEN di footer. Email "hello@northboundcraft.example" SEEN hanya di jawaban FAQ tentang biaya, bukan di footer.
- 0 video, 1 iframe di listing homepage ("Open Intercom Messenger"); 0 video, 1 iframe di HTML mentah (Embedly/Vimeo).
- /pricing → /products/delivery-optimization; /about → homepage; /blog tanpa redirect; /contact 404; /careers → /jobs.

## §2 Struktur halaman
- `index.html` — homepage (header ungu gelap + hero mock-up checkout + H1 "Win every checkout" + "Book a demo" + "See PDQ in 58s" + strip logo pelanggan + H2-H2 + layanan + testimoni + FAQ + CTA footer + footer + tombol Intercom).
- `pricing.html` — /products/delivery-optimization (H1 "The Most Advanced OMS & Shipping Optimizer for High Volume Shopify Brands" SEEN + 4 statistik).
- `about.html` — redirect ke homepage (tidak ada H1 About; H1 homepage "Win every checkout").
- `blog.html` — /blog (H1 "Check Out Our Latest Blog Posts" SEEN + unggulan "Is Shopify Checkout Really Locked? What Shopify Plus Brands Can Test", Jack Dutton, 19 August 2025).
- `contact.html` — halaman 404 (H1 "Page Not Found" SEEN + H2 "This is PrettyDamnEmbarrassing. Seems our developers forgot to set up a certain URL here." + "Back to home").
- `careers.html` — /jobs (H1 "Join Our Team" SEEN + H1 kedua "Open positions" listing-only + 2 peran listing-only).
- `style.css` — gaya (ungu gelap #231434, ungu #884dff, kuning #fcbf19; Clash Display + Greycliff CF + Inter; token terukur dari terminal).
- `script.js` — catatan + tombol Intercom tidak dibuka.

## §3 Homepage
- Atas (SEEN): bar header ungu gelap membulat dengan logo "Northbound Craft", menu Products, Solutions, Resources, Partners, ikon hati ungu, "Log in", dan tombol kuning "See it in action →"; di bawahnya gambar mock-up checkout besar di kiri dan, di kanan, H1, sub-copy, tombol "Book a demo", dan tautan "See PDQ in 58s", diikuti strip logo pelanggan.
- H1 teks persis, SEEN: "Win every checkout".
- Sub-copy (diringkas): PDQ menyajikan dirinya sebagai pengoptimal checkout dan pengiriman AI untuk merek Shopify, mengklaim menampilkan opsi checkout dan pengiriman terbaik untuk setiap pembeli guna menaikkan konversi dan profit, dengan penawaran demo.
- H2 dalam urutan halaman (semua SEEN): "Show every customer their optimal checkout to maximize your profits"; "Meet the brands that chose PDQ"; "Why leading brands love PDQ"; "How it works"; "Set your rules. Let PDQ do the rest."; "The best checkout optimization solution, period"; "Checkout optimization built for every brand and every platform"; "Start optimizing your checkout"; "The PDQ App Store"; "Why leading brands choose PDQ"; "FAQs"; "Ready to see PDQ in action?".
- H3 dalam urutan (semua SEEN): "Checkout Optimization", "Delivery Optimization", "Tracking Page", "Checkout Pulse" / "Checkout Pulse App", "Segment shoppers and serve up the perfect checkout", "Test, learn, and win with A/B testing", "Use our rules-based engine to set it and forget it", "Cut checkout friction, boost conversions", "Grow average order value", "Increase repeat purchases", "Checkout Extensions", "Post Purchase Ads", "Revenue Recovery Audit", "See PDQ in 58s", "How brands boost revenue with PDQ", "See how the best do it", "Get up and running in days, not months", "Unlock your data, prove ROI", "White-glove service, built around you", "Shopify Checkout Benchmarks", "Case studies", "Our blog", "Carriers", dan pertanyaan FAQ termasuk "What does PDQ cost?", "Which plans support checkout extensibility?", "How long does it take to get up and running with PDQ?", "Does PDQ work with my 3PL?", "Which Shopify plans does PDQ support?", "Can PDQ help increase my AOV?", "How does PDQ's post-purchase advertising work?".
- Layanan: Checkout Optimization; Delivery Optimization; Tracking Page; Checkout Extensions; Post Purchase Ads; Checkout Pulse App; Revenue Recovery Audit.
- Strip logo pelanggan berubah antar tampilan — logo merek yang berbeda terlihat di atas, setelah Home, dan setelah reload (misalnya Jones Road / True Classic / Levain / Rylee + Cru dulu, lalu tonies / LoveShackFancy / Rylee + Cru / Wild / r.e.m.beauty / Eddie Bauer, lalu Madhappy / Levain / David's / jeni's / TUSHY / BILLABONG setelah reload) — mengindikasikan marquee bergerak.
- Footer: "Copyright © 2026 Northbound Craft", "Privacy Policy", "Terms of Service", judul footer "Products", "Verticals", "More stuff", "Learn", "Partners", formulir email dengan placeholder "Enter your email".

## §4 Sub-halaman
- /pricing (redirect ke /products/delivery-optimization): H1 SEEN: "The Most Advanced OMS & Shipping Optimizer for High Volume Shopify Brands". Salinan atas (diringkas): manajer pengiriman bertenaga AI PDQ mengubah pesanan baru menjadi pengiriman tepat waktu, baik dipenuhi in-house maupun lewat 3PL. Fakta kunci SEEN: "18% more deliveries on time", "30% reduction in shipping costs", "25% increase in repeat purchases", "Trusted by 2,000+ brands". Tidak ada harga yang ditampilkan di atas. Judul "Delivery Optimization & OMS for Shopify | PDQ".
- /about (redirect ke homepage): tidak ada H1 About. H1 SEEN: "Win every checkout" — H1 homepage. Tidak ada salinan About atau fakta perusahaan yang teramati. Judul "Shopify Checkout & Shipping Optimization | Northbound Craft".
- /blog: H1 SEEN: "Check Out Our Latest Blog Posts". Judul unggulan (level 2), SEEN: "Is Shopify Checkout Really Locked? What Shopify Plus Brands Can Test"; penulis Jack Dutton; tanggal di listing 19 August 2025. Empat gambar dilaporkan pending saat disampel, meskipun gambar unggulan terlihat. Judul "PDQ Blog: Checkout & Delivery Optimization Insights".
- /contact (404): H1 SEEN: "Page Not Found". H2 SEEN: "This is PrettyDamnEmbarrassing. Seems our developers forgot to set up a certain URL here." Tidak ada formulir kontak, alamat, telepon, atau email; hanya tautan "Back to home". Judul "Not Found".
- /careers (redirect ke /jobs): H1 SEEN: "Join Our Team". Salinan atas (diringkas): PDQ membantu merek e-commerce memenangkan satu checkout demi satu checkout dengan pengalaman seperti Amazon; PDQ mengatakan sedang memecahkan masalah $270B di mana 30–50% pelanggan meninggalkan checkout, memakai Autonomous Checkout berbasis AI, dan dipercaya 250+ merek yang tumbuh cepat. Tombol "See Open Positions" SEEN. H1 kedua, "Open positions", dan dua peran — "Data Scientist, Tel Aviv, Israel" dan "Head of RevOps, Tel Aviv, Israel" — listing-only. Judul "Open Positions at PDQ".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 1 di listing ("Open Intercom Messenger"); 1 di HTML mentah (Embedly/Vimeo, video 1044910962 — "See PDQ in 58s"). Gambar: 182 `<img>` di HTML mentah; browser: 0 pending dan 0 tidak tersedia di tampilan yang disampel (23 terdekod di atas pada awalnya, 22 setelah reload).
- Animasi teramati browser: strip logo pelanggan berubah antar tampilan (marquee bergerak). Tidak ada animasi lain yang diukur.
- Kegagalan: tidak ada bagian kosong atau gambar gagal yang SEEN di homepage. Di /blog, empat gambar masih pending saat disampel.
- Varian setelah reload: URL, judul, H1, header, dan layout identik; satu-satunya perubahan yang SEEN adalah segmen marquee logo dan hitungan gambar terdekod berubah dari 23 menjadi 22.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: ungu gelap #231434 (82× di CSS); ungu #884dff (35×); ungu #6033fa; kuning #fcbf19 (14×) / #ffd84e; lavender #e3e1fa / #f1f0fe; tinta #3e3d67.
- Font: Clash Display (judul) + Greycliff CF / Fontspring demo greycliffcf (teks) + Inter.

## §7 Animasi — ringkasan
- Keyframes di CSS (2): spin, splide-loading.
- Durasi terukur: splide-loading 1s linear infinite; spin .8s linear infinite.
- Transisi terukur: all .2s / .3s / .4s / .6s; opacity .2s / .3s / .4s / .525s; transform .2s; color/background-color .2s; ease hanya 3× di CSS (sebagian besar shorthand tanpa timing-function).
- Marquee: `.brands-logos-strip.marquee` + owl-carousel (di-render JS); tidak ada durasi marquee di CSS.
- prefers-reduced-motion: TIDAK ADA (0 penyebutan di CSS).
- CSS situs memuat `.navbar_v2{…position:fixed;inset:1.6rem 0% auto}` — tetapi browser mengamati bar navigasi ikut ter-scroll (konflik, lihat §12).
- Tombol Intercom: widget di-inject via JS; tidak ada elemen Intercom di HTML mentah.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Bar navigasi atas ikut ter-scroll | tidak tercatat (konflik: .navbar_v2 position:fixed di CSS, tetapi browser mengamati bar ikut ter-scroll) | tidak tercatat | Belum terverifikasi |
| 2 | Marquee logo pelanggan berubah antar tampilan | tidak tercatat (owl-carousel, di-render JS; tidak ada durasi marquee di CSS) | tidak tercatat | Belum terverifikasi |
| 3 | Loader Splide (splide-loading) | 1 detik (splide-loading 1s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 4 | Spinner Splide (spin) | 0,8 detik (spin .8s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 5 | Transisi umum (tersering di CSS) | 0,3 detik (transition: all .3s, terverifikasi di CSS) | ease (default CSS, tanpa timing-function di shorthand) | Terverifikasi |
| 6 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan prefers-reduced-motion di CSS) | tidak berlaku | Terverifikasi |
| 7 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 8 | Video "See PDQ in 58s" (Vimeo, via iframe Embedly) | 58 detik (tautan "See PDQ in 58s", terverifikasi di HTML mentah) | tidak berlaku (durasi video) | Terverifikasi |
| 9 | 0 `<video>` di HTML mentah | tidak tercatat (hitungan video bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | Tombol Intercom tetap kanan bawah | tidak tercatat (widget Intercom di-inject via JS; tidak ada aturan position untuk tombol di CSS situs) | tidak tercatat | Belum terverifikasi |

§8A counts: V=6, B=4, X=0. Filled: 12/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 1 di listing ("Open Intercom Messenger"); 1 di HTML mentah (Embedly/Vimeo, video 1044910962). Gambar: 182 `<img>` di HTML mentah.
- Tautan "See PDQ in 58s" mengisyaratkan video terbuka di lightbox, tetapi tidak ada elemen video di listing.

## §10 Testimoni
- Nama testimoni saja (teks kutipan tidak dikutip): Riad A.; Evan F.; Sandra S.; Jade S.; Amanda C.

## §11 Harga
- TIDAK ADA harga di mana pun di homepage atau di atas sub-halaman; tidak ada harga, mata uang, atau harga paket yang SEEN di screenshot mana pun atau di listing halaman. Tidak ada literal "USD" di situs ini.

## §12 Perbedaan dan catatan
- H1 mentah ×1: `<h1 class="d3"><strong>Win every checkout</strong></h1>` — sama dengan observasi browser.
- Raw vs browser — iframe: 1 `<iframe>` di listing browser berjudul "Open Intercom Messenger" vs 1 `<iframe>` di HTML mentah berupa Embedly/Vimeo (video 1044910962, "See PDQ in 58s"); iframe Intercom di-inject via JS. Build menampilkan video sebagai panel berlabel dan tombol Intercom sebagai tombol fixed, tanpa elemen `<iframe>`.
- Raw vs browser — nav: CSS situs memuat `.navbar_v2{position:fixed}` tetapi browser mengamati bar navigasi ikut ter-scroll; build mengikuti observasi browser (nav tidak fixed), konflik dicatat di sini menunggu Moy.
- Raw vs browser — nama testimoni (Riad A., Evan F., Sandra S., Jade S., Amanda C.) SEEN di browser tetapi tidak ada di HTML mentah (di-render JS); nama-nama tetap dibangun mengikuti observasi browser.
- Entri Cloudflare "Verifying..." / "Verification failed" hanya-listing, TIDAK terlihat, TIDAK masuk SPOT/ABSENT.
- Tidak ada literal "USD" di situs ini.
