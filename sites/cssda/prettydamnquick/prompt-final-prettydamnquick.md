# Prompt Final — Northbound Craft (batch 240, #1198)

Situs: https://northboundcraft.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://northboundcraft.example → https://northboundcraft.example (hanya penambahan www); judul "Shopify Checkout & Shipping Optimization | Northbound Craft".
- TIDAK ADA panel pemblokir (entri Cloudflare "Verifying..."/"Verification failed" hanya-listing, TIDAK terlihat, TIDAK masuk SPOT/ABSENT). Tombol Intercom teal fixed kanan bawah. Nav atas TIDAK fixed.
- H1 "Win every checkout" SEEN. TIDAK ADA harga di mana pun. Nama testimoni: Riad A., Evan F., Sandra S., Jade S., Amanda C. Footer: "Copyright © 2026 Northbound Craft", TIDAK ADA alamat/tel/email; email hello@northboundcraft.example SEEN hanya di jawaban FAQ tentang biaya, BUKAN di footer. 0 video, 1 iframe ("Open Intercom Messenger" di listing; Embedly/Vimeo di HTML mentah). Marquee logo berubah antar tampilan.
- /pricing → /products/delivery-optimization H1 "The Most Advanced OMS & Shipping Optimizer for High Volume Shopify Brands" SEEN + statistik "18% more deliveries on time", "30% reduction in shipping costs", "25% increase in repeat purchases", "Trusted by 2,000+ brands"; /about → homepage (tidak ada H1 About); /blog H1 "Check Out Our Latest Blog Posts" SEEN + unggulan "Is Shopify Checkout Really Locked? What Shopify Plus Brands Can Test", Jack Dutton, 19 August 2025; /contact 404 H1 "Page Not Found" SEEN + H2 "This is PrettyDamnEmbarrassing..."; /careers → /jobs H1 "Join Our Team" SEEN + H1 kedua "Open positions" listing-only + peran "Data Scientist, Tel Aviv, Israel", "Head of RevOps, Tel Aviv, Israel" listing-only.

## Struktur halaman
- `index.html` — homepage (header ungu gelap + hero mock-up checkout + H1 "Win every checkout" + "Book a demo" + "See PDQ in 58s" + strip logo pelanggan + H2-H2 + layanan + testimoni + FAQ + CTA footer + footer + tombol Intercom).
- `pricing.html` — /products/delivery-optimization (H1 SEEN + 4 statistik).
- `about.html` — redirect ke homepage (H1 "Win every checkout" + panel catatan).
- `blog.html` — /blog (H1 "Check Out Our Latest Blog Posts" SEEN + unggulan + Jack Dutton + 19 August 2025).
- `contact.html` — 404 (H1 "Page Not Found" SEEN + H2 "This is PrettyDamnEmbarrassing..." + "Back to home").
- `careers.html` — /jobs (H1 "Join Our Team" SEEN + H1 kedua "Open positions" listing-only + 2 peran listing-only).
- `style.css` — gaya (ungu gelap #231434, ungu #884dff, kuning #fcbf19; Clash Display + Greycliff CF + Inter).
- `script.js` — catatan + tombol Intercom tidak dibuka.

## Homepage
- Header ungu gelap membulat (logo "Northbound Craft" + Products / Solutions / Resources / Partners + "Log in" + "See it in action →") + hero (panel mock-up checkout berlabel + H1 "Win every checkout" + ringkasan + "Book a demo" + "See PDQ in 58s" + panel video berlabel) + strip logo pelanggan (Jones Road, True Classic, Levain, Rylee + Cru, tonies, LoveShackFancy, Wild, r.e.m.beauty, Eddie Bauer, Madhappy, David's, jeni's, TUSHY, BILLABONG) + H2 "Show every customer their optimal checkout to maximize your profits" + "Meet the brands that chose PDQ" + "Why leading brands love PDQ" + "How it works" + "Set your rules. Let PDQ do the rest." + 7 layanan + H3-H3 + "The best checkout optimization solution, period" + "Checkout optimization built for every brand and every platform" + "Start optimizing your checkout" + "The PDQ App Store" + "Why leading brands choose PDQ" (nama testimoni saja + panel catatan "quote text not verified") + "FAQs" (7 pertanyaan) + panel catatan hello@northboundcraft.example + "Ready to see PDQ in action?" + footer (Products, Verticals, More stuff, Learn, Partners; "Copyright © 2026 Northbound Craft") + tombol Intercom fixed kanan bawah.
- Ringkasan: PDQ menyajikan dirinya sebagai pengoptimal checkout dan pengiriman AI untuk merek Shopify.

## Sub-halaman
- /pricing: H1 SEEN + ringkasan + 4 statistik + catatan (tidak ada harga; /pricing redirect).
- /about: H1 "Win every checkout" + panel catatan (tidak ada halaman About).
- /blog: H1 SEEN + ringkasan + H2 unggulan + Jack Dutton + 19 August 2025 + panel catatan (4 gambar pending).
- /contact: H1 "Page Not Found" SEEN + H2 "This is PrettyDamnEmbarrassing..." + "Back to home" + panel catatan.
- /careers: H1 "Join Our Team" SEEN + ringkasan ($270B, 30–50% abandon, Autonomous Checkout AI, 250+ merek) + "See Open Positions" + H1 "Open positions" + 2 peran + panel catatan.

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah — video "See PDQ in 58s" (Vimeo, via iframe Embedly) dibangun sebagai panel berlabel. Iframe: 1 di listing ("Open Intercom Messenger"); 1 mentah (Embedly/Vimeo). Gambar: 182 `<img>` mentah.
- Animasi teramati browser: strip logo pelanggan berubah antar tampilan (marquee bergerak). Tidak ada animasi lain yang diukur.

## Warna dan tipografi (terukur dari terminal)
- Token: ungu gelap #231434, ungu #884dff / #6033fa, kuning #fcbf19 / #ffd84e, lavender #e3e1fa / #f1f0fe. Font: Clash Display + Greycliff CF + Inter.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northboundcraft.example — dicek terminal 29 Nov 2026, homepage 170.772 byte, CSS 2 file, total 648.962 karakter (Splide core 2.054 + Webflow pdq-staging.shared 646.918).
- Font: Clash Display (judul) + Greycliff CF / Fontspring demo greycliffcf (teks) + Inter.
- Warna token: ungu gelap #231434 (82×), ungu #884dff (35×), ungu #6033fa, kuning #fcbf19 / #ffd84e, lavender #e3e1fa / #f1f0fe, tinta #3e3d67.
- Elemen utama: H1 mentah ×1 (`<h1 class="d3"><strong>Win every checkout</strong></h1>`); video mentah 0; iframe mentah ×1 (Embedly/Vimeo, video 1044910962); img mentah 182; nav `.navbar_v2 w-nav` + `.navbar_v2{…position:fixed;inset:1.6rem 0% auto}` di CSS; tidak ada elemen `<header>` di HTML mentah; `.brands-logos-strip.marquee` + owl-carousel; "See PDQ in 58s" ada di HTML mentah.
- Durasi & easing: splide-loading 1s linear infinite; spin .8s linear infinite; transisi all .2s / .3s / .4s / .6s, opacity .2s / .3s / .4s / .525s, transform .2s; ease hanya 3× di CSS.
- Layout & mobile: breakpoint (max-width:991px), (max-width:767px), (max-width:479px), (min-width:1280px), (min-width:1440px), (min-width:1920px); radius tersering 1.6rem (navbar), 1rem.
- Yang BELUM TERAMATI: prefers-reduced-motion TIDAK ADA di CSS; tidak ada durasi marquee di CSS; nama testimoni tidak ada di HTML mentah (di-render JS); iframe Intercom tidak ada di HTML mentah (di-inject via JS).

## GENERATION PROMPT
Bangun replika statis Northbound Craft dari prompt-final ini: 6 halaman HTML + style.css + script.js sesuai struktur di atas. Tulis semua copy dari teks di atas. Jangan mengarang teks testimoni — bangun panel catatan "quote text not verified" dengan nama saja. Video sebagai panel berlabel, bukan elemen `<video>` atau `<iframe>`. Nav atas TIDAK fixed. Marker "b240-base" tepat 1× di style.css. Tanpa `<img>`, tanpa `<video>`, tanpa inline `<script>`.
