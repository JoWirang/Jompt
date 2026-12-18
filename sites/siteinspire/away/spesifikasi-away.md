# Spesifikasi — Halcyon Co 96 (#912, SiteInspire)

- Situs: Halcyon Co 96 — https://halcyonco96.example
- Redirect: halcyonco96.example → halcyonco96.example; /blog → /blogs/the-away-pages/; /contact → /pages/contact; /careers → /pages/careers
- Judul tab: "Halcyon Co 96: Built for modern travel"
- H1 per halaman: homepage 1, /pricing 1, /about 1, /blog 1, /contact 1, /careers 1
- Video per halaman (browser): homepage 26 (1 hero + 1 packing-system + 24 carousel "Halcyon Co 96 in action", termasuk klon carousel), /pricing 0, /about 0, /blog 0, /contact 0, /careers 0 (di atas)
- Iframe per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 1 ("Formstack Form"), /careers 1 ("Ashby Job Board")
- Gambar per halaman (browser): homepage 1 gambar full-width (1.904 × 359 px) pending di hampir semua langkah scroll dan tidak pernah decode (pita putih kosong); gambar produk "Best of Sale" blank putih saat pending lalu load; beberapa ikon "Reasons to get Halcyon Co 96" pending lalu tampil; /pricing + /about 3 gambar kategori pending tinggi 0 px, tidak terlihat; /careers hero image load normal

## Inspeksi terminal
- Sumber: https://halcyonco96.example — dicek terminal 28 Nov 2026, homepage 1.314.324 byte, CSS 4 file, total 546.116 karakter.
- CSS: main.css (92.882 byte), bundle-homepage-homepage.css (230.140 byte), -global.css (153.443 byte), gp-global.css (69.647 byte).
- Font: var(--font-serif) / ui-serif Georgia; Graphik (var --Caption-Family); ui-sans-serif system-ui.
- Durasi & easing terukur di CSS: transition tersering "opacity var(--transition-fast)", "opacity .3s ease", "transform .2s ease", "transform .3s ease-out", "all .2s ease-in-out"; "transition-duration: .15s" (16x), ".2s", ".3s"; animasi: collage-fade-in-up 1.5s, cartDrawerAtcAnimSwipeIn .4s ease-out forwards, SwipeOut .2s ease-out, TwinkleStars 1s ease-in-out infinite, pulse 2s cubic-bezier(.4,0,.6,1) infinite, snowfall 4s linear forwards, spin 1s linear infinite, starBlink .5–.9s linear infinite, mobile-menu-v2-fade-up .3s ease-out both, empty-cart-widget .32–.35s cubic-bezier(.4,0,.2,1)/ease, gp-marquee-scroll var(--duration) linear. Easing tersering: ease (53x), cubic-bezier(.4,0,.2,1) (34x), ease-in-out (32x), ease-out (28x).
- Breakpoint: min-width 1024px (324x), 768px (137x), 1920px; prefers-reduced-motion: reduce ada (14 aturan).
- Hitungan mentah homepage: 4 <video>, 173 <img>, 1 <h1>, 0 <iframe>. Literal "USD" 11x di HTML mentah (hanya 1x di luar script/style: atribut data-currency="USD" pada elemen PayPal — bukan copy terlihat).
- Mentah-vs-browser (menunggu Moy): 4 <video> mentah vs 26 video browser (24 di antaranya klon carousel "Halcyon Co 96 in action"); 173 <img> mentah vs gambar browser (1 full-width pending tak pernah decode); 0 <iframe> mentah = 0 iframe homepage browser; 1 <h1> mentah = 1 H1 browser.

## Halaman utama (index.html)
- Top announcement bar (berputar): "Series 3 is 15% off for a (very) limited time." dan "Topside's biggest sale yet: 25% off. Shop now.*"
- Header nav: "SALE", "BEST SELLERS", "LUGGAGE", "BAGS", "ACCESSORIES", "NEW ARRIVALS", "Gifts", "Help", "Store", "NYC: Noho", Wishlist, Search, "Log in", "Cart 0 {{ count }} items".
- Hero: video panel (video full-width traveller dengan koper; progress 0:00/0:07); H1 "BIGGEST SALE OF THE YEAR"; "Up to 25% off everything*"; tombol "Shop luggage" dan "Shop the sale".
- H3 "Best of Sale" — "Shop up to 25% off everything"; "For the best of Halcyon Co 96 in the sale". Produk (semua "In Coast", badge "15% Off", harga asli lalu harga sale): "The Bigger Carry-On Flex" $275.00 $234.00; "The Bigger Carry-On" $325.00 $276.00; "The Large" $375.00 $319.00; "The Medium" $345.00 $293.00; "The Carry-On" $295.00 $251.00; "The Large Flex" $425.00 $361.00. "The Bigger Carry-On Flex" muncul lagi di klon carousel.
- H2 "Gifts for the journey" — "Our most giftable bags & accessories." Produk (semua "In Coast", "15% Off"): "The Everyday Backpack" $245.00 $208.00; "The Weekender" $245.00 $208.00; "The Tote" $245.00 $208.00; "The Large Duffle" $325.00 $276.00; "The Large Tote" $225.00 $191.00. Tanpa tahun/tagline.
- H2 "15% Off Series 3" — "Luggage, Bags & Accessories"; "Only at Halcyon Co 96"; tautan "Shop the Series 3 Sale". Seksi ini tidak menyebut produk/ harga individual.
- H2 "Maximum Packing Potential"; H2 "A system for the way you actually travel."; "A place for everything"; "Every inch designed with intention, so packing—and unpacking—is effortless."; "Made to fit your carry-on, made to last a lifetime." Packing system: "The Packing Cubes", "The Garment Bag", "The Packing Cubes Set", "The Compression Packing Cubes", "The Laundry Bag" (tanpa harga). Video panel packing-system (0:00/0:04).
- H2 "Halcyon Co 96 in action" — video panel carousel (24 video termasuk klon); "Follow us @halcyonco96 for travel inspiration, expert packing tips, and more." Handle: @halcyonco96, @halcyonco96, @halcyonco96, @halcyonco96, @halcyonco96, @halcyonco96, @halcyonco96, @halcyonco96, @halcyonco96, @halcyonco96, @halcyonco96, @halcyonco96, @halcyonco96, @halcyonco96, @halcyonco96, @halcyonco96, @halcyonco96, @halcyonco96, @halcyonco96, @halcyonco96, @halcyonco96, @halcyonco96, @halcyonco96.wanderful, @halcyonco96.
- H2 "Reasons to get Halcyon Co 96" — H3 (masing-masing muncul 2x di carousel): "Visit us IRL", "Free shipping", "Personalize", "Halcyon Co 96 Reclaimed", "LifetimeCare", "Engineered by experts". Dirangkum: kunjungan toko + bantuan ahli; gratis ongkir di atas $150 + gratis retur; personalisasi monogram; koper pre-owned lewat Halcyon Co 96 Reclaimed; garansi seumur hidup terbatas LifetimeCare; rekayasa/pengujian ahli, termasuk klaim drop-test koper dari 30 kaki.
- Press-quote carousel 3 slide — tidak ada nama orang/publikasi yang terlihat; teks kutipan TIDAK dibuat.
- H2 "Stay in the know" — diringkas (daftar untuk info pertama soal peluncuran, penawaran, inspirasi travel); small print merujuk Privacy Policy dan Terms, update akan dikirim, bisa unsubscribe kapan saja.
- Footer H2: "SHOP", "ABOUT", "GET HELP". "Visit us IRL:", "Your closest store:", "NYC: Noho", alamat "364 Lafayette St, New York, NY 10012", telepon "(646) 649-3191". Tautan: "Order tracking", "Make a return or exchange", "Make a claim", "All FAQs", "Contact us", "Privacy policy", "Terms of use"; sosial Facebook, Instagram, TikTok, YouTube. "© 2026,"; selector negara "United States". TIDAK ADA email di footer. Cookie/privacy banner TIDAK ADA.
- Catatan: gambar full-width 1.904 × 359 px pending di hampir semua langkah scroll dan tidak pernah decode — pita putih kosong di bawah seksi utama.

## Sub-halaman
- /pricing (pricing.html): 404 live. H1 "Sorry, we traveled far and wide, but couldn't find the page you were looking for."; intro "Head back to our homepage, or shop by category below."; tautan kategori "Luggage", "Bags", "Accessories". 0 video, 0 iframe. 3 gambar kategori pending tinggi 0 px.
- /about (about.html): 404 live, IDENTIK dengan /pricing (H1, intro, tautan sama). 0 video, 0 iframe.
- /blog → /blogs/the-away-pages/ (blog.html): H1 "The Halcyon Co 96 Pages"; intro "Stories to inspire and empower your next journey." Artikel teratas: "The Best Cyber Monday Deals on Travel Gear (2026)", "Nov 11, 2026"; "Black Friday Travel Deals (2026): Luggage, Bags & Accessories", "Nov 11, 2026"; "The 22 Best Cyber Monday Luggage Deals (2026)", "Nov 11, 2026"; "A First Timer's Guide to Iceland: The Ultimate 5-Day Itinerary", "Nov 5, 2026". 0 video, 0 iframe.
- /contact → /pages/contact (contact.html): H1 "Contact Us"; intro "Looking for help? Let us know—we're here for you."; opsi "LIVE CHAT" dan "EMAIL US"; H2 "Get in touch"; H2 "Top FAQs". 0 video; 1 iframe ("Formstack Form", panel).
- /careers → /pages/careers (careers.html): eyebrow "Careers at Halcyon Co 96"; H1 "This must be the place"; tombol "OPEN POSITIONS". H2 "Belief" ("The more everyone travels the better we all become"); H2 "Purpose" ("Halcyon Co 96 exists to create a more open world by making travel easier"); H2 "Mission" ("Halcyon Co 96 transforms travel through products and stories that inspire people to get Halcyon Co 96 more"); H2 "Vision" ("Create the most valuable travel brand by becoming the go-to destination for all things travel"). 0 video di atas; 1 iframe ("Ashby Job Board", panel). Tidak ada harga di atas; angka gaji hanya di job board bawah, di luar pembacaan atas.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
| 1 | Top announcement bar (berputar 2 pesan) | tidak tercatat (interval rotasi tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 2 | Video hero (progress 0:00/0:07) | video hero 7 detik (teramati, progress 0:00/0:07) | tidak tercatat | Terverifikasi |
| 3 | Press-quote carousel (3 grup kutipan) | tidak tercatat (interval tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 4 | Carousel produk "Best of Sale" + "Gifts for the journey" | tidak tercatat (durasi tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 5 | Video packing-system (0:00/0:04) | video packing-system 4 detik (teramati, 0:00/0:04) | tidak tercatat | Terverifikasi |
| 6 | 4 <video> di HTML mentah vs 26 video browser | 4 <video> di HTML mentah | tidak tercatat | Terverifikasi |
| 7 | 1 gambar full-width (1.904 × 359) pending | 1 gambar (1.904×359) pending, tidak pernah decode (teramati) | tidak tercatat | Terverifikasi |
| 8 | 0 <iframe> di HTML mentah vs 0 iframe browser | 0 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 9 | 3 gambar kategori 404 pending (tinggi 0 px) | tidak tercatat (3 gambar kategori pending, teramati) | tidak tercatat | Terverifikasi |
| 10 | Transition CSS (tersering) | 0.2–0.3 detik (transition, terukur di CSS) | ease (terukur di CSS) | Terverifikasi |

## §12 Catatan / perbedaan mentah-vs-browser
- Mentah-vs-browser (menunggu Moy): 4 <video> mentah vs 26 video browser (24 di antaranya klon carousel "Halcyon Co 96 in action"); 173 <img> mentah vs gambar browser (1 full-width pending tak pernah decode); 0 <iframe> mentah = 0 iframe homepage browser; 1 <h1> mentah = 1 H1 browser.
- Harga memakai "$" saja tanpa kode mata uang; literal "USD" 11x di HTML mentah (hanya di script/JSON dan 1 atribut data-currency="USD" — bukan copy terlihat). Di build, harga ditulis "$" apa adanya; tidak ada token "USD" di build.
- "Cart 0 {{ count }} items" adalah teks template yang tampil di nav — dibangun apa adanya sesuai laporan.
- H3 "Visit us IRL" dst masing-masing muncul 2x di carousel — dibangun 1x dengan catatan.
- Press-quote carousel: tidak ada nama yang terlihat — tidak ada testimonial yang dibangun.
- Cookie/privacy banner TIDAK ADA di semua halaman.
- /pricing dan /about adalah 404 yang identik.

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 6/20.
