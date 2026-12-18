# Spesifikasi — Vespera One (batch 233, #1163)

Situs: https://vesperaone.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: TIDAK ada panel pemblokir. Bar pengumuman hijau gelap di atas ("Free Singapore delivery on orders over S$80" + "Shop now") — teksnya berputar antar tampilan (3 teks). Header sticky (teramati browser) + logo "Vespera One" + nav "Shop", "Christmas Collection", "Corporate Gifting", "Our Story", "Contact Us" + "Search", "Log in", "Open cart". Tombol hijau "Contact Us" mengambang di kanan bawah.
- Hero: H1 SEEN "Caffeine-Free Herbal Teas for Every Moment" + tombol "SHOP ALL TEAS" dan "TAKE THE QUIZ" + gambar hero secangkir teh di kanan.
- H2 "Best Selling Tea" SEEN + 4 produk S$39.00 (S$55.00 juga ditampilkan); H2 "Vespera One's Bundles" SEEN + 4 bundel; H2 "Why Choose Vespera One?" SEEN; H2 "Why Herbal Tea?" SEEN (tabel perbandingan); H2 "What Our Customers Are Saying" SEEN + 9 nama saja; H2 "Explore Our Blog" SEEN + 2 postingan; H2 "Vespera One's Gift Sets" SEEN + 4 set; H2 "Vespera One's Teapots & Teaware" SEEN + 4 teko.
- Footer: area newsletter "JOIN THE Vespera One COMMUNITY"; H4 "SHOP" / "HELP" / "VISIT & CONTACT"; email hello@vesperaone.example; alamat Singapura; TANPA nomor telepon; "© 2026 Vespera One. All rights reserved."; metode pembayaran American Express, Apple Pay, Google Pay, Mastercard, Shop Pay, Union Pay, Visa.
- 0 video di listing; 0 iframe di listing. Tidak ada kegagalan pemuatan di homepage.
- /pricing /about /blog /careers = halaman 404 bergaya situs yang sama, TANPA H1 (H2 "Sip, Stir, Sparkle" + resep); /contact = halaman error polos, TANPA H1 ("Something went wrong." / "404 Not Found").

## §2 Struktur halaman
- `index.html` — homepage (bar pengumuman + header + hero H1 SEEN + best seller + bundel + why choose + why herbal + ulasan 9 nama + blog + gift set + teko + footer; TANPA telepon).
- `pricing.html` — 404 bergaya situs (H2 "Sip, Stir, Sparkle" + resep; TANPA H1).
- `about.html` — 404 yang sama.
- `blog.html` — 404 yang sama.
- `contact.html` — halaman error polos ("Something went wrong." + "404 Not Found" + H3 "What happened?" / "What can I do?" + "Return to previous page"; TANPA H1, tanpa header/footer situs).
- `careers.html` — 404 yang sama dengan /pricing.
- `style.css` — gaya (putih, hijau gelap #2f4a3a).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Bar pengumuman hijau gelap: "Free Singapore delivery on orders over S$80" + "Shop now" (teks pertama); teks berputar antar tampilan: "First order? Get 10% off when you join the Vespera One community", "Digest Ease is a Great Taste award winner". Interval rotasi tidak terukur.
- Header: logo "Vespera One"; nav Shop, Christmas Collection, Corporate Gifting, Our Story, Contact Us; "Search", "Log in", "Open cart". Header teramati sticky saat scroll; CSS mentah menyatakan `.header-wrapper{position:relative}` — lihat §12.
- Tombol "Contact Us" hijau mengambang di kanan bawah (tetap).
- Hero: H1 "Caffeine-Free Herbal Teas for Every Moment" SEEN + ringkasan (teh bebas kafein, herbal utuh, berakar pada Pengobatan Tradisional Tiongkok, tanpa gula tambahan — mendukung tidur, pencernaan, ketenangan, ritual sehari-hari) + "SHOP ALL TEAS" / "TAKE THE QUIZ" + gambar hero secangkir teh.
- Strip marquee "As seen on" (dari HTML mentah — tidak disebut di laporan browser): logo pers (CNA, Lianhe Zaobao), kecepatan 26 detik.
- H2 "Best Selling Tea" SEEN + 4 produk, semua "S$39.00" (dengan "S$55.00" juga ditampilkan): "Berry Calm", "Quiet Bliss", "Silent Night", "Digest Ease".
- H2 "Vespera One's Bundles" SEEN: "Vespera One Gift Box - The 4-in-1 Sampler" $49.00; "Vespera One's Complete Collection" $199.00 / $249.00; "Vespera One Duo - Pick Any Two" $69.00 / $78.00; "Vespera One Trio - Pick Any Three" $99.00 / $117.00.
- Strip marquee "The Vespera One promise" (dari HTML mentah): "100% caffeine-free", "Whole herbs you can see", "No flavourings, no sugar", "Plastic-free sugarcane mesh", "Blended in Singapore" — kecepatan 30 detik.
- H2 "Why Choose Vespera One?" SEEN + ringkasan (bebas kafein, herbal utuh, tanpa gula tambahan, penghargaan Great Taste, batch kecil, merek Singapura).
- H2 "Why Herbal Tea?" SEEN + tabel perbandingan (diringkas).
- H2 "What Our Customers Are Saying" SEEN + 9 NAMA saja: Cherie M., Gail K., Jaclyn L., Jessica T., Yishan W., Vanessa T., Amanda T., Cherie L., Sarah F. — teks kutipan TIDAK terverifikasi (panel catatan).
- H2 "Explore Our Blog" SEEN + postingan "Vespera One is now available at TANGS!" dan "Discover Singapore's Best Herbal Tea for Deep, Restful Sleep".
- H2 "Vespera One's Gift Sets" SEEN: "Vespera One's 4-in-1 Sampler Set" S$49.00; "Vespera One's Complete Collection Set" S$199.00 / $249.00; "Vespera One's Classic Teapot Set" S$39.00; "Vespera One's Modern Teapot Set" S$59.00.
- H2 "Vespera One's Teapots & Teaware" SEEN: "Vespera One's Classic Teapot Set" $39.00; "Vespera One's Modern Teapot Set" $59.00; "Vespera One's Glass Teapot Set" $109.00; "Vespera One's Porcelain Teapot Set" $119.00.
- Footer: newsletter "JOIN THE Vespera One COMMUNITY"; H4 "SHOP" / "HELP" / "VISIT & CONTACT"; email "hello@vesperaone.example"; alamat "24 Sin Ming Lane, Midview City #03-93", "Singapore 573907", "Mon–Fri, 10am–5pm", "Self-collection", "Also at" "TANGS Plaza (Orchard) · TANGS VivoCity"; TANPA nomor telepon; "© 2026 Vespera One. All rights reserved."; pembayaran American Express, Apple Pay, Google Pay, Mastercard, Shop Pay, Union Pay, Visa.

## §4 Sub-halaman
- /pricing: 404 bergaya situs — TANPA H1; H2 "Sip, Stir, Sparkle" SEEN + salinan diringkas (cara menyegarkan menyeruput, mengaduk, menikmati campuran Vespera One setiap hari) + resep pertama "Oat-milk Whip - Enjoy it with any blend!" + "Digest Ease - FestiveEdition", "Quiet Bliss - Coconut Refresher", "Golden Shield - Fresh Reset" di bawah; area gambar resep besar hanya placeholder abu-abu dengan ikon gambar generik. Tidak ada kata "404" yang terlihat di viewport atas. Tab title "404 Not Found – Vespera One".
- /about: 404 yang sama. Tab title sama.
- /blog: 404 yang sama. Tab title sama.
- /contact: halaman error polos — TANPA H1, tanpa header/footer situs; teks "Something went wrong." dan "404 Not Found", H3 "What happened?" dan "What can I do?", tautan "Return to previous page". Tanpa detail kontak. Tab title "404 Not Found".
- /careers: 404 yang sama dengan /pricing. Tab title "404 Not Found – Vespera One".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; mentah 0. Iframe: 0 di listing; mentah 0.
- Animasi teramati browser: teks bar pengumuman berubah antar tampilan (rotasi, interval tidak terukur); tidak ada gerakan lain di screenshot diam; tidak ada video yang diputar.
- Loader: tidak ada elemen loader di HTML mentah (pencarian "loader" hanya di CSS — spinner checkout/preloading).
- Varian setelah reload: bagian atas identik — H1, pengumuman pertama, produk/harga pertama sama; hanya jumlah gambar terdekod berbeda (15 sebelum reload, 16 sesudah).
- Home bekerja (kembali ke atas, H1 terlihat lagi).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Nunito Sans" (body) — `font-family:"Nunito Sans", "Helvetica", Arial, sans-serif` di tt-base.css; "Inter" di beberapa aturan.
- Warna token: hijau gelap `#2f4a3a` (latar strip promise, dari HTML mentah `style="background: #2f4a3a"`).
- `prefers-reduced-motion`: ADA (5 aturan).

## §7 Animasi — ringkasan
- Keyframes: acceleratedCheckoutLoadingSkeleton, animateAmbient (30 detik), animateHeaderLocalization, animateMenuOpen, animateOverlayOpen, appear-down, appear-up, beat (.6 detik), bounce, fade-in, fade-out, loading, preloading (1,5 detik), shine, shopify-dash (1,4 detik), shopify-rotator (1,4 detik), tt-scroll, zoom-fade, zoom-fade-small.
- Marquee: `.tt-marquee__track{animation:tt-scroll var(--tt-speed,26s) linear infinite}` — strip "As seen on" `--tt-speed: 26s`, strip "The Vespera One promise" `--tt-speed: 30s` (dari HTML mentah).
- Durasi variabel: `--duration-short: .1s`; `--duration-default: .25s`; `--duration-long: .5s`; `--duration-animate: 1s`.
- Animasi umum: `animation:fade-in var(--duration-default) ease`; `animation:zoom-fade var(--duration-animate) ease forwards`; `animation:preloading 1.5s infinite ease`; spinner `1.4s ease-in-out infinite shopify-dash` + `1.4s linear infinite shopify-rotator`; `animation:jdgm-spin 0.8s infinite linear`; `animation:beat .6s infinite ease`; `animation:animateAmbient 30s linear infinite`.
- Header: `.header-wrapper{display:block;position:relative;z-index:20;transition:box-shadow var(--duration-default) ease}` — position:relative di CSS (browser teramati sticky — lihat §12).
- Loader: tidak ada elemen loader di HTML mentah.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Marquee tt-scroll (press 26 detik / promise 30 detik) | 26 detik (press) / 30 detik (promise) | linear | Terverifikasi |
| 2 | Animasi fade-in umum | 0,25 detik | ease | Terverifikasi |
| 3 | Animasi zoom-fade | 1 detik | ease | Terverifikasi |
| 4 | Spinner Shopify (dash/rotator) | 1,4 detik | ease-in-out (dash), linear (rotate) | Terverifikasi |
| 5 | Preloading | 1,5 detik | ease | Terverifikasi |
| 6 | Rotasi pengumuman | tidak tercatat (interval tidak terukur, teramati browser) | tidak tercatat | Belum terverifikasi |
| 7 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | Header position:relative (terverifikasi di CSS) | position:relative | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | prefers-reduced-motion ADA (5 aturan) | ADA (5 aturan) | ADA (5 aturan) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di listing; mentah 0. Iframe: 0 di listing; mentah 0. Gambar mentah: tidak dihitung.

## §10 Testimoni
- 9 nama testimoni saja: Cherie M., Gail K., Jaclyn L., Jessica T., Yishan W., Vanessa T., Amanda T., Cherie L., Sarah F. Teks kutipan TIDAK dikutip dan TIDAK terverifikasi — dibangun sebagai panel catatan "quote text not verified".

## §11 Harga
- Best seller semua S$39.00 (S$55.00 juga ditampilkan). Bundel $49.00 / $199.00–$249.00 / $69.00–$78.00 / $99.00–$117.00. Gift set S$49.00 / S$199.00–$249.00 / S$39.00 / S$59.00. Teko $39.00 / $59.00 / $109.00 / $119.00. Simbol "$" dan "S$" ditulis apa adanya.

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage mentah 236.303 byte; H1 mentah ×1 — "Caffeine-Free Herbal Teas for Every Moment", sama dengan H1 listing browser. CSS 10 file, total 274.613 karakter (base.css 53.669 byte, tt-base.css 59.271 byte, shopify_v2.css 77.033 byte).
- **Raw vs browser — video/iframe:** video 0 = 0; iframe 0 = 0.
- **Konflik header:** browser teramati header sticky saat scroll; CSS mentah menyatakan `.header-wrapper{position:relative}` dan tidak ada aturan `position:sticky` untuk header di 10 file CSS yang diunduh (hanya 3 aturan sticky: .tt-filters, .tt-gallery--sticky, .tt-help__nav). Kemungkinan sticky diterapkan lewat JS. §8A baris 9 memakai nilai CSS (position:relative); build memakai sticky seperti teramati browser.
- **Strip marquee dari HTML mentah:** strip "As seen on" (press, 26 detik) dan "The Vespera One promise" (30 detik) ada di HTML mentah tetapi tidak disebut di laporan browser — dibangun dari HTML mentah dengan kecepatan inline `--tt-speed` masing-masing.
- **Varian:** bagian atas setelah reload identik; hanya jumlah gambar terdekod berbeda (15 vs 16).
- **Tab title:** homepage "Herbal Tea Shop | Vespera One"; /pricing, /about, /blog, /careers "404 Not Found – Vespera One"; /contact "404 Not Found".
- **Redirect:** homepage → /en-us.
- **§8A counts:** V=9, B=1, X=0. Filled: 16/20.
