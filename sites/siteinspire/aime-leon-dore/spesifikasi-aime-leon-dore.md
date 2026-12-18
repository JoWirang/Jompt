# Spesifikasi — Velora 21 (#928, SiteInspire)

- Situs: Velora 21 — https://velora21.example
- Redirect: homepage https://velora21.example → https://velora21.example /pricing tanpa redirect (404); /about tanpa redirect (404); /blog tanpa redirect (404); /contact → off-site Velora 21 "help-center-closed" (https://velora21.example plus token challenge Cloudflare per-kunjungan — TIDAK dicatat); /careers tanpa redirect (404)
- Judul tab: homepage "Velora 21"; /pricing, /about, /blog, /careers "404 Not Found – Velora 21"; /contact "Just a moment..."
- H1 per halaman: homepage 1, /pricing 1, /about 1, /blog 1, /contact 0, /careers 1
- Video per halaman (browser): homepage 1 (hero video, tidak diputar), /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): semua 0
- Gambar per halaman (browser): homepage 0 decoded, 0 pending, 0 unavailable; 404 pages 0 decoded, 0 pending, 0 unavailable; /contact 0 decoded, 0 pending, 0 unavailable

## Inspeksi terminal
Homepage curl 301.333 byte (a hosted shop platform); CSS 5 file, total 241.634 karakter (theme.scss.css 170.319 + vendor.scss.css 33.380 + nav-footer-new.scss.css 10.585 + blog.css 195 + pdp-styles.scss.css 27.151). Raw HTML: 1 `<video>` (autoplay loop playsinline muted, sumber a video host mp4 1080p), 3 `<img>`, 1 `<h1>` ("Velora 21"), 0 `<iframe>`, literal "USD" 57× — 51× di dalam blok `<script>`/data JSON dan 6× di atribut HTML (data-currency="USD" + opsi negara dengan data-currency) — bukan teks terlihat, kecuali selector footer yang dirender JS dari nilai yang sama. Font: a DIN-style sans, a display serif, a monospace, a grotesk sans. Warna tersering: #181818, #fff, #c4c4c4, #e5e5e5, #d43f21. Breakpoint: min-width 1025px (194×), max-width 1024px (101×), min-width 768px. Animasi: backdropBlur .15s linear .1s 1 both; contentBlur .2s linear .15s 1 both; jarallax-loader-rotation 1s linear infinite; spin 4s linear infinite. Transition tersering: opacity .2s, visibility .2s linear (5×); all .4s linear (4×); easing tersering ease (10×), cubic-bezier(.455,.03,.515,.955) (4×). Header `position:fixed` (40×) dan `position:sticky` (6×) ada di CSS.

## Halaman utama (index.html)
- Top bar: "Queens, NY | Saturday, November 28, 2026 | 12:59 EST".
- Header: menu "MEN", "WOMEN", "HOLIDAY"; di bawah MEN: "ALL PRODUCTS", "NEW ARRIVALS", "TEES & POLOS", "SWEATSHIRTS", "SHIRTING", "SWEATERS", "PANTS", "SWEATPANTS", "SHORTS", "OUTERWEAR", "SUITING", "FOOTWEAR", "HEADWEAR", "JEWELRY", "BAGS & LEATHER GOODS", "ACCESSORIES", "GIFT CARDS". Tautan header: "Sign in", "Shopping cart - empty".
- H1: "Velora 21" — satu-satunya heading di homepage. TIDAK ADA H2 atau H3.
- Hero: SATU video layar penuh (1 video tampak; kontrol "Unmute"; tidak diputar; tidak ada gerakan yang tercatat) + footer langsung di bawahnya. Hero TIDAK render saat load pertama maupun setelah reload: kedua tampilan menunjukkan area putih kosong di atas footer, hanya header, footer, dan cookie bar yang terlihat. Setelah scroll, frame hero muncul — frame bergaya foto: pria duduk di tangga memakai jaket dan sepatu bot warna tan, dengan ikon speaker bisu di kiri bawah. Dicatat sebagai hero yang lambat / awalnya tidak ter-render, bukan kegagalan yang dikonfirmasi.
- TIDAK ADA produk/nama produk/tahun/kategori/tagline yang terlihat di homepage live — homepage adalah satu hero layar penuh dengan footer langsung di bawahnya. TIDAK ADA grid produk atau kartu produk yang teramati.
- Harga live: TIDAK ADA. Tidak ada angka harga yang terlihat di homepage atau di atas sub-halaman mana pun.
- Testimoni: TIDAK ADA. Tidak ada nama testimoni yang tercatat, tidak ada teks testimoni yang dikutip.
- Footer: field "Enter your email", tombol "SUBMIT", "By providing your email address, you agree to our Privacy Policy", "CLIENT SERVICES", "LEGAL & PRIVACY", "CAREERS (OPENS IN A NEW TAB)", "INSTAGRAM (OPENS IN A NEW TAB)", "ACCESSIBILITY", "SHIPPING TO:US / $ USD" (ditulis deskriptif "US / US dollar" di build — lihat §12), "© 2026 Velora 21". TIDAK ADA email, alamat pos, atau nomor telepon di footer.
- Cookie banner (bawah, homepage + semua 404): tombol "Reject" dan "Accept". Teks seperti yang ditampilkan: "We, along with third parties, use cookies to facilitate your access and use of the website, track usage behavior, and improve content and targeted advertising. Disabling cookies may hurt the website's functionality, but you may disable cookies by changing your browser preferences or changing your cookie preferences below. To learn more about cookies and how we use them, please view our [Privacy Policy.] We may also share information about your use of our site with our partners, including ad networks, for advertising and analytics purposes. Privacy Policy." Keanehan render: di tampilan, teks tautan "Privacy Policy." di tengah kalimat TIDAK muncul di tempatnya — kalimat terbaca "please view our We may also share…", dengan tautan "Privacy Policy." di akhir banner.
- Gerakan: tidak ada gerakan/animasi yang terlihat di tampilan diam; durasi tidak diukur. Hero disajikan sebagai video (dengan kontrol "Unmute"), tapi tidak diputar dan tidak ada gerakan yang tercatat.
- TIDAK ADA paragraf homepage yang lebih panjang — tidak ada yang diringkas dari paragraf panjang.

## Sub-halaman
- /pricing (pricing.html): 404. H1 "404 Page Not Found"; intro "The page you requested does not exist. Click here to continue shopping." 0 video, 0 iframe; 0 gambar decoded.
- /about (about.html): 404, bentuk sama seperti /pricing. H1 "404 Page Not Found"; intro yang sama. 0 video, 0 iframe.
- /blog (blog.html): 404, bentuk sama seperti /pricing. H1 "404 Page Not Found"; intro yang sama. 0 video, 0 iframe.
- /contact (contact.html): BUKAN halaman Velora 21 live — redirect ke halaman Velora 21 "help-center-closed"; halaman putih kosong, tanpa heading dan tanpa intro; judul tab "Just a moment...". Dibangun sebagai NOTE PAGE. 0 video, 0 iframe; 0 gambar decoded.
- /careers (careers.html): 404, bentuk sama seperti /pricing. H1 "404 Page Not Found"; intro yang sama. 0 video, 0 iframe.
- Keempat halaman 404 menunjukkan header, footer email-signup, dan cookie bar yang sama seperti homepage. Area putih kosong besar di sekitar teks "404 Page Not Found" yang terpusat tampaknya adalah desain halaman.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Hero video autoplay loop muted (HTML mentah) | autoplay, loop, muted (terukur di HTML mentah) | tidak tercatat | Terverifikasi |
| 2 | Hero tidak render saat load pertama + setelah reload, frame muncul setelah scroll | hero tidak render saat load pertama dan setelah reload, frame muncul setelah scroll (teramati) | tidak tercatat | Terverifikasi |
| 3 | 3 <img> di HTML mentah | 3 <img> di HTML mentah | tidak tercatat | Terverifikasi |
| 4 | 0 <iframe> di HTML mentah | 0 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 5 | 1 <h1> di HTML mentah | 1 <h1> di HTML mentah | tidak tercatat | Terverifikasi |
| 6 | Animasi backdropBlur (CSS) | 0.15 detik (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 7 | Animasi contentBlur (CSS) | 0.2 detik (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 8 | Animasi spin (CSS) | 4 detik (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 9 | Transition tersering (CSS) | 0.2 detik (opacity/visibility, terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 10 | Animasi jarallax-loader-rotation (CSS) | 1 detik (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 12/20.

## §12 — Catatan dan perbedaan mentah-vs-browser
- Raw HTML: 1 `<video>` (autoplay loop playsinline muted, sumber a video host), 3 `<img>`, 1 `<h1>` ("Velora 21"), 0 `<iframe>` vs browser 1 video tampak (tidak diputar), 0 gambar decoded di homepage — gambar mentah tidak tampil di tampilan browser.
- Literal "USD" 57× di HTML mentah — 51× di script/JSON, 6× di atribut HTML (data-currency + opsi negara) — bukan teks terlihat; selector footer "SHIPPING TO:US / $ USD" dirender dari nilai yang sama dan di build ditulis deskriptif "US / US dollar".
- H1 mentah sama dengan H1 browser ("Velora 21").
- /pricing, /about, /blog, /careers adalah 404 yang sama persis (H1 "404 Page Not Found" + intro yang sama).
- /contact redirect off-site ke Velora 21 — dibangun sebagai note page, tanpa konten kontak yang diinventarisasi; token challenge Cloudflare per-kunjungan TIDAK dicatat.
- HARGA KATALOG (hanya §12, BUKAN observasi visual live, TIDAK dibangun sebagai kartu produk — preseden Ritual b183): Velora 21 Gift Card $50.00–$1000.00; ALD / Trailstep RC56 $165.00; ALD / Trailstep 475 $150.00; Unisphere Tee $85.00; ALD / New Era Ballclub Ballpark Hat $80.00; Micro Logo Hoodie $195.00; Unisphere Hat $70.00. Harga-harga ini berasal dari agen katalog via API katalog toko saja (bukan observasi visual live); tanpa tahun, kategori, atau tagline; tanpa harga sale.
- Keanehan render cookie banner: tautan "Privacy Policy." di tengah kalimat tidak muncul di tempatnya; kalimat terbaca "please view our We may also share…" dengan tautan "Privacy Policy." di akhir banner — build mereproduksi urutan render tersebut.
