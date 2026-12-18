# Spesifikasi — Halcyon Co 723 (Batch 195)

## Informasi situs
- Nomor: #975
- Situs: Halcyon Co 723 — halcyonco723.example → halcyonco723.example
- Sumber: SiteInspire
- Judul tab: "Extraordinary Objects | Halcyon Co 723 GB" di semua halaman.
- Lingkungan observasi: Environment 1.
- SEMUA URL redirect ke homepage yang sama; tidak ada halaman pricing/about/blog/contact/careers yang berbeda. Panel "Select your shipping destination" fixed di tengah SETIAP halaman; halaman di belakang heavily blurred — TIDAK ADA konten yang terlihat visual. TIDAK ADA cookie banner.

## Struktur halaman
- index.html / pricing.html / about.html / blog.html / contact.html / careers.html: semuanya menampilkan homepage yang sama (redirect). Panel H3 "Select your shipping destination" di tengah setiap halaman.
- Jumlah H1 per halaman: index 7, pricing 7, about 7, blog 7, contact 7, careers 7 (H1 kategori: Portable Lights, Pendant Lights, Wall & Surface Lights, Rugs, Table Lights, Glassware, Cushions; TANPA H1 hero).

## Isi (semua dari page listing saja — tidak pernah terlihat visual)
- Panel: H3 "Select your shipping destination", "Pricing, delivery options, and availability vary based on your selected destination.", "Select Region" — "United States", "Select Country" — "United States (USD)" (literal; di build ditulis deskriptif "United States (US dollar)"), tombol "Submit", tanpa tombol close.
- Banner atas (listing saja): "Save up to 50% on lighting, furniture, and accessories in our Black Friday Sale."
- Hero: 1 video player di listing, "Video Player is loading." lalu "Unable to play media." — dibangun sebagai panel berlabel. 0 iframe. 0 gambar HTML decoded/pending/unavailable di semua tampilan (cek hanya mencakup gambar HTML).
- Copy: EXTRAORDINARY OBJECTS, "Shop exclusive, award-winning creations by Halcyon Co 723.", EXTENDED COVERAGE ("Only at Halcyon Co 723. An extra 1-year* product warranty."), CONVENIENT DELIVERY ("Standard, express and white glove** delivery available."), QUICK & EASY RETURNS ("Not satisfied? Enjoy hassle-free returns within 14 days.").
- Label bagian (bukan heading): Trending & Bestsellers, 125+ New Arrivals, Community Gallery.
- H2 produk + harga £ persis (Black Friday): Knot Large Portable Light £425 → £297.50 "-30%" (White); Thaw Floor Light £1,910 → £764 "-60%" (Copper Polished Polycarbonate); Pebble Cushion £85 → £42.50 "-50%" (Blue Wool-Mix Boucle); Stamp Large Surface Light £510 → £306 "-40%" (Frosted Pressed Glass); Chime Portable Light V2 £210 → £126 "-40%" (High-Gloss Indigo); Thaw Medium Pendant £1,060 → £848 "-20%" (Cased Opalescent Glass); Glint Bead Pendant £315 → £252 "-20%" (Cased Opalescent Glass); Chime Portable Light V2 £210 → £168 "-20%" (High-Gloss Burgundy); Thaw Mini Pendant £750 → £600 "-20%" (Nickel Polished Polycarbonate); Knot Object £60 → £48 "-20%" (Hand Carved Forest Green Marble); Breeze Medium Candle £55 (tanpa diskon, 250g Ceramic Vessel); Forge Shoe Doorstop £125 → £100 "-20%" (Black Cast Iron).
- Dua entri "Chime Portable Light V2" adalah dua varian berbeda (Indigo dan Burgundy) dengan diskon berbeda.
- H2 lain: "Can we help?", "Join our community and enjoy 10% off your first Halcyon Co 723 order." ("By subscribing, you confirm you have read and understood our privacy policy.")
- "Community Gallery" adalah galeri foto komunitas, bukan testimoni. Tidak ada testimoni.
- Footer (listing saja): Contact Us, Visit Us, Store Locator, Delivery & Returns, Help Center & FAQs, Terms & Conditions, Privacy Policy; Instagram, YouTube, Pinterest, LinkedIn. "Halcyon Co 723 2026. All rights reserved." Tanpa email/alamat/telepon.

## §8A — Durasi dan easing animasi (10 baris; filled 9/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 1 video player di listing, 'Unable to play media.' (teramati) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (jumlah `<img>` mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (jumlah H1 mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (jumlah iframe mentah) | tidak tercatat | Terverifikasi |
| 5 | Panel shipping destination | tidak tercatat (panel fixed di tengah, halaman di belakang blur, teramati) | tidak tercatat | Terverifikasi |
| 6 | Marquee banner (CSS) | tidak tercatat (marquee linear infinite, durasi tidak tercatat di CSS/HTML, teramati) | linear (terukur di CSS) | Terverifikasi |
| 7 | Animasi shimmer + spin (CSS) | shimmer 1 detik linear infinite; spin 1 detik linear infinite (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 8 | Animasi fadeIn/fadeOut (CSS) | fadeIn/fadeOut 0,2 detik ease-in forwards (terukur di CSS) | ease-in (terukur di CSS) | Terverifikasi |
| 9 | Transition (CSS) | 0,15 detik / 0,2 detik (terukur di CSS, transition-duration tersering) | cubic-bezier(.4,0,.2,1) (terukur di CSS, tersering) | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 9/20.

## §12 — Catatan dan perbedaan
- Raw HTML vs browser (menunggu keputusan Moy): 0 `<video>` di HTML mentah (player adalah elemen kustom `<video-js>`, bukan tag `<video>`) vs 1 video player di listing browser ("Unable to play media."); 1 `<img>` mentah vs 0 gambar HTML decoded/pending/unavailable di semua tampilan browser; 7 `<h1>` mentah (kategori, sama dengan browser); 1 `<iframe>` mentah (tag manager noscript) vs 0 iframe di browser.
- Literal "USD" di situs live: "United States (USD)" di pemilih negara panel shipping destination + 1 kali di konfigurasi JSON. Di build ditulis deskriptif "United States (US dollar)"; literal dicatat di sini dan di laporan beda.
- Harga £ ditulis apa adanya di build.
- Marquee: animasi `marquee`/`marquee2` linear infinite di CSS, tetapi durasi tidak tercatat di CSS maupun HTML (tidak ada `animation-duration` di mana pun) — dicatat sebagai tidak tercatat, bukan ditebak.
- Semua produk/harga/footer hanya dari page listing; tidak ada konten yang terlihat visual karena panel shipping destination fixed di tengah dan halaman di belakang blur — dicatat di tiap bagian build.
- Tidak ada testimoni di situs ini; tidak ada panel testimoni yang dibangun.
