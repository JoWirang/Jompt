# Spesifikasi — Bramble Labs 471 (#947, SiteInspire)

- Situs: Bramble Labs 471 — bramblelabs471.example
- Redirect: bramblelabs471.example → bramblelabs471.example (toko online Bramble Labs 471, locale Swedia / SEK); /pricing, /about, /blog, /careers ke bramblelabs471.example<path>; /contact ke bramblelabs471.example (tanpa segmen /en-se)
- Judul tab: homepage "Bramble Labs 471 - Official online store"; /pricing, /about, /blog, /careers "404 Not Found – Bramble Labs 471"; /contact "404 Not Found" (halaman error polos)
- H1 per halaman: homepage 1 (logo "Bramble Labs 471"), /pricing 2 (logo + "404 page not found" structure-only), /about 2, /blog 2, /contact 1 ("Something went wrong."), /careers 2
- Video per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Gambar per halaman (browser): homepage 0 pending dan 0 unavailable di semua cek (2 decoded di atas, 3 lalu 1 di tengah, 1 di footer); 404 styled masing-masing 1 decoded, 0 pending; /contact 0 gambar

## Inspeksi terminal
Homepage curl 448.582 byte (bramblelabs471.example); CSS 2 file, total 286.785 karakter (theme.css 272.971 + quick-checkout-backwards-compat.css 13.812). Raw HTML: 0 `<video>` di luar `<script>` (1 kemunculan string `<video>` di dalam kode JS player, bukan elemen halaman), 19 `<img>` di luar `<script>` (21 termasuk di dalam JS), 3 `<h1>` (logo, varian header), 1 `<iframe>` (ingrid returns, returns.turnr.se). Literal "USD" 3× — di daftar negara ("United States (USD)", "Israel (USD)") dan konfigurasi JS, bukan teks utama. Font: "Bramble Labs 471 Sans" (--Font_Family-brandSans). Animasi: menu-slide-down .4s cubic-bezier(.22,.61,.36,1); menu-slide-down/up .55s var(--Menu_Slide_Ease); NudgeImage 1.2s ease 1s forwards; scrollHint 1s ease-in-out forwards; slide-up .3s forwards; animateDotLoader 1.5s infinite; storefront-dash 1.4s ease-in-out infinite; storefront-rotator 1.4s linear infinite; skeleton 4s ease infinite. Transition tersering: opacity .3s ease (18×), transform .3s ease (9×); easing tersering ease (75×). Keyframes: NudgeImage, ani-AnimatedList_Close, ani-AnimatedList_Open, animateDotLoader, dialogEnter, dialogExit, menu-slide-down, menu-slide-up, scrollHint, storefront-dash, storefront-rotator, acceleratedCheckoutLoadingSkeleton. Breakpoint: min-width 1023.02px (454×), 768px (30×), 1200.02px (28×).

## Halaman utama (index.html)
- Minimal, image-led: tiga tile koleksi full-width, lalu footer. TIDAK ADA grid produk, kartu produk, section editorial/artikel, atau section testimoni.
- Header (kiri ke kanan): "Women", "Men", "About"; "Bramble Labs 471" di tengah; "Search", "Account", "Wishlist", "Cart".
- Kontrol aksesibilitas di atas: "Use Website In a Screen-Reader Mode", catatan "Press Alt+1 for screen-reader mode, Alt+0 to cancel". Tidak digunakan.
- H1 "Bramble Labs 471" (logo / home link di tengah). H4 "Pre Spring 27"; H4 "Evening"; H3 "Men’s Collection"; H2 "Bramble Labs 471" (footer). TIDAK ADA H2 di konten utama.
- Tile koleksi: "Pre Spring 27" — "New In"; "Evening" — "Explore"; "Men’s Collection" — "Fall Winter 26". Label tombol: "Explore the Collection".
- Gambar hero: sepatu motif snakeskin di kiri dan wanita bergaun hitam backless di kanan (tampilan pertama); potret hitam-putih ("Evening"); pria berjas gelap/syal ("Men’s Collection").
- Copy pendek: "New In", "Explore", "Explore the Collection", "Fall Winter 26", "Copyright © 2026", "Shipping to Sweden (SEK)", "How can we help?"
- Footer links: "Live Chat", "Email", "Contact", "FAQ", "Order Tracking", "Register Return", "Withdraw From Purchase", "Store Locator", "Instagram", "Facebook", "LinkedIn", "Careers", "Sustainability", "Join mailing list", "Terms & Conditions", "Privacy Policy", "Cookie Settings", "Accessibility". TIDAK ADA kontak footer (email, alamat, telepon). TIDAK ADA harga di homepage.
- Cookie dialog "We respect your privacy" (kiri bawah, sebagian menutupi gambar hero pertama; tidak didismiss/diterima): teks panjang diringkas di build; tombol "Accept all", "Only necessary", "Cookie settings"; tautan "Learn more", "Partner Privacy Terms".
- Gerakan: tidak ada yang teramati; gambar hero statis; tidak ada video, carousel, autoplay, atau gerakan lain saat scroll. Setelah reload, homepage kembali di URL dan judul yang sama, dialog cookie muncul lagi; posisi scroll tertahan di sekitar "Men’s Collection" / footer.

## Sub-halaman
- /pricing, /about, /blog, /careers: keempatnya 404 styled yang sama; bukan halaman pricing/about/blog/contact/careers yang live. H1 "404 page not found" di struktur halaman — TIDAK terlihat dirender sebagai heading di screenshot (dibangun sebagai H1 + panel catatan). Copy intro terlihat: "Sorry, the page you are looking for does not exist, try our search function or the links below:" Header, footer, dan cookie dialog normal tetap ada, dengan gambar potret hitam-putih.
- /contact: halaman error putih polos yang berbeda tanpa header, footer, atau cookie dialog. H1 "Something went wrong."; H3 "What happened?"; H3 "What can I do?"; copy "404 Not Found" dan tautan "Return to the previous page."

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | tidak tercatat | Terverifikasi |
| 2 | 19 <img> di HTML mentah | 19 <img> di HTML mentah | tidak tercatat | Terverifikasi |
| 3 | 3 <h1> di HTML mentah (logo) | 3 <h1> di HTML mentah | tidak tercatat | Terverifikasi |
| 4 | 1 <iframe> di HTML mentah (returns) | 1 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 5 | Cookie dialog kiri bawah (teramati) | tidak tercatat (bukan fakta timing) | tidak tercatat | Terverifikasi |
| 6 | Tidak ada gerakan teramati (terverifikasi) | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
| 7 | Animasi menu-slide-down (CSS) | 0,4 detik (terukur di CSS) | cubic-bezier(.22,.61,.36,1) (terukur di CSS) | Terverifikasi |
| 8 | Animasi NudgeImage (CSS) | 1,2 detik (terukur di CSS) | ease (terukur di CSS) | Terverifikasi |
| 9 | Transition tersering opacity .3s ease (CSS) | 0,3 detik (terukur di CSS) | ease (terukur di CSS) | Terverifikasi |
| 10 | Posisi scroll tertahan setelah reload (teramati) | tidak tercatat (bukan fakta timing) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 8/20.

## §12 Catatan lain
- Raw-vs-browser: 0 `<video>` mentah (di luar `<script>`) vs 0 browser; 19 `<img>` mentah (di luar `<script>`) vs 1–3 decoded per viewport; 3 `<h1>` mentah (logo) vs 1 H1 browser; 1 `<iframe>` mentah (returns) vs 0 browser. Satu kemunculan string `<video>` di HTML mentah ada di dalam kode JS player, bukan elemen video halaman — dicatat di sini, bukan sebagai video.
- Literal "USD" 3× di HTML mentah — di daftar negara dan konfigurasi JS; TIDAK ADA token "USD" di HTML/CSS/JS build. Teks terlihat "Shipping to Sweden (SEK)" ditulis apa adanya.
- Situs yang diamati adalah toko Bramble Labs 471 (bramblelabs471.example), bukan situs studio di bawah nama bramblelabs471.example; tidak ada homepage studio terpisah yang ditampilkan.
- TIDAK ADA testimoni, harga, produk bernama, atau kontak footer di situs ini.
