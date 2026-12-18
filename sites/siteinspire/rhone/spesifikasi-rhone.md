# Spesifikasi — Cinder Works 96 (#917, SiteInspire)

- Situs: Cinder Works 96 — https://cinderworks96.example (redirect ke https://cinderworks96.example)
- Redirect: /pricing, /about, /blog, /contact, /careers masing-masing redirect ke URL trailing-slash (/pricing/ dst.)
- Judul tab: homepage "Welcome to Cinder Works 96® | Cinder Works 96"; semua sub-halaman "Performance apparel fit for progress.™ | Cinder Works 96"
- H1 per halaman: homepage 1, /pricing 1 (structure-only, tanpa teks), /about 1 (structure-only), /blog 1 (structure-only), /contact 1 (structure-only), /careers 1 (structure-only)
- Video per halaman (browser): semua 0
- Iframe per halaman (browser): semua 0
- Gambar per halaman (browser): homepage 0 pending, 0 unavailable di setiap langkah scroll (decoded bervariasi per viewport: 1, 5, 6, 11, 14); sub-halaman 0 gambar decoded

## Inspeksi terminal
Terminal DIBLOKIR: homepage curl gagal total (HTTP 000, 0 byte); retry mengembalikan halaman error Cloudflare (HTTP 403 Forbidden, 5.499 byte) — tanpa CSS eksternal. Tidak ada CSS yang dapat diunduh; tidak ada bypass. Semua nilai §8A di bawah berasal dari observasi browser ("(teramati)") atau "tidak tercatat". Hitungan <video>/<img>/<h1>/<iframe> mentah BELUM TERAMATI.

## Halaman utama (index.html) — VARIAN PERTAMA (yang dibangun)
- Top promo bar: "25% off Black Friday: New styles added" dan "Free U.S. shipping on $125+ & free returns". Header: "Black Friday", "New", "Men", "Women", "Gifts", "Take 25% off", "Help center", "Gift cards", "Find a store", "Resale", negara "United States".
- Hero: H1 "Black Friday, But Better."; "25% off"; "Shop women's" / "Shop men's"; "Our biggest sale of the year."; "Some exclusions apply."
- H2 "Trending Right Now"; H2 "Trending In Men's"; H2 "Trending In Women's"; H2 "New to sale" (dua kali); H2 "Best of Black Friday"; H2 "Holiday Shop" (dua kali); H2 "Best sellers"; H2 "Follow along"; H2 "The Commute Collection"; H3 "Our Best Selling Styles"; H3 "The Tech We Use"; lalu seksi "What Makes Cinder Works 96 Different"; H2 "Come say hi"; heading footer "Customer support & services", "Returns", "Shipping", "Chat", "Contact us", "Support", "Community & Partners", "Company".
- Copy pendek: "Not quite right? Easy fix."; "Order today. On its way fast."; "Whatever it is, we're here."; "Daily: 9AM - 9PM ET"; "© Cinder Works 96 2026. All Rights Reserved".
- Produk carousel (tanpa tahun/tagline per produk): Commuter Pants $128.00; Commuter Shirt $98.00; Commuter Short $98.00; Commuter Jogger $118.00; Commuter Slim Pant $128.00; Versatility Pant $98.00; Versatility Short $78.00; Reign Short $98.00; Reign Short Unlined 5" $88.00; Delta Pique Polo $88.00; Delta Pique Performance Polo $98.00; Element Tee $48.00; Swift Tee $48.00; Commuter Pants 5-Pocket $79.00 (was $148.00). Sale: "Up to 40% Off" dan badge "Black Friday". Carousel "1 / 12" pagination.
- Pop-up tengah saat load pertama: "Get 25% Off Your First Order", field email, tombol "Claim my offer" — menghalangi tengah halaman sepanjang scroll; tidak didismiss; setelah reload tidak muncul lagi di posisi scroll yang dipulihkan, dan tidak muncul saat kunjungan balik.
- Cookie banner (homepage, tidak didismiss; kiri bawah sepanjang scroll pertama): heading "Your data. Your decision." (di bawah "Cookie consent"). Teks persis: "We and third parties use cookies, pixels, and similar technologies to collect personal identifiers (e.g., IP addresses, device IDs) and network activity information (including clicks and screen recordings). These technologies enable site functionality, fraud prevention, analytics, personalization, and targeted advertising. Some of this activity may constitute a “sale” or “share” under U.S. state privacy laws. To opt out, click the “Opt Out” link below. Your opt-out applies across devices we can associate with you; otherwise, opt out separately on each device and browser. For retention periods and more information, see our Privacy Policy. You may Opt Out of targeted advertising and data selling." Tombol "Manage" dan "Okay", tombol tutup "X", tautan "Privacy Policy" dan "Opt Out".
- Testimonial: area "What Makes Cinder Works 96 Different" ada, tetapi TIDAK ADA nama testimonial yang terbaca (tengah terhalang pop-up, teks kecil). Tidak ada nama dan tidak ada teks testimonial yang dibangun.
- Footer: TIDAK ADA email dan TIDAK ADA alamat pos. Telepon "+1.877.959.5002". "Daily: 9AM - 9PM ET", "Live chat", "Submit a request", "Find a store", "Wholesale & green grass orders", "Corporate & group sales". Tautan: "Instagram", "TikTok", "Facebook", "Privacy Notice", "Terms of use", "California Consumer Privacy Act (CCPA) Opt-Out Icon Your Privacy Choices", "© Cinder Works 96 2026. All Rights Reserved". Field langganan email "Email*" + tombol "Subscribe", catatan "By submitting this form, you agree to receive marketing emails from Cinder Works 96."

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers (pricing.html dst.): SEMUA berperilaku identik — halaman putih kosong tanpa konten live. Satu-satunya teks terlihat adalah tautan "Go Home" di tengah, dengan beberapa tanda "X" / gambar rusak kecil di dekat atas. TIDAK ADA tulisan "404". Masing-masing 1 H1 structure-only tanpa teks terlihat, tanpa heading berteks, tanpa intro copy. TIDAK ADA banner cookie di halaman-halaman ini. Dicatat sebagai hasil blank/unrendered, bukan halaman yang bekerja. 0 video, 0 iframe, 0 gambar decoded.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
| 1 | Pop-up "Get 25% Off Your First Order" di tengah sepanjang scroll | tidak tercatat (hanya kehadiran pop-up; teramati) | tidak tercatat | Terverifikasi |
| 2 | Banner cookie "Your data. Your decision." kiri bawah sepanjang scroll | tidak tercatat (hanya kehadiran banner; teramati) | tidak tercatat | Terverifikasi |
| 3 | Carousel produk "1 / 12" pagination | tidak tercatat (interval auto-advance tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 4 | 0 video di homepage (browser) | 0 video di homepage (teramati) | tidak tercatat | Terverifikasi |
| 5 | 0 iframe di semua halaman (browser) | 0 iframe di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 6 | 5 sub-halaman putih kosong (hanya "Go Home") | halaman putih kosong, hanya "Go Home" terlihat (teramati) | tidak tercatat | Terverifikasi |
| 7 | Gambar homepage decode bertahap (0 pending) | tidak tercatat (loading progresif tanpa durasi; teramati) | tidak tercatat | Terverifikasi |
| 8 | Konten homepage berubah antar kunjungan (varian 2) | tidak tercatat (perubahan konten tanpa durasi; teramati) | tidak tercatat | Terverifikasi |
| 9 | Top promo bar 2 pesan | tidak tercatat (interval rotasi tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 10 | Transition CSS | tidak tercatat (terminal diblokir) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 2/20.

## §12 — Catatan dan perbedaan mentah-vs-browser
- Terminal DIBLOKIR (HTTP 000, lalu Cloudflare 403 pada retry) — hitungan <video>/<img>/<h1>/<iframe> mentah BELUM TERAMATI, menunggu Moy bila observasi terminal berhasil di lain waktu; tidak ada bypass.
- VARIAN KEDUA homepage (kunjungan balik setelah sub-halaman — TIDAK dibangun, dicatat di sini): H1 "Black Friday", H2 "Our biggest sale of the year", "25% off", "Shop women's" / "Shop men's". Carousel: DreamGlow® Trouser — Dark Espresso, $138 → $103 (25% off), 4.9 (371); Reign Tee — True Navy, $68 → $51 (25% off), 4.8 (1834); Commuter® Pro Pant - Slim — True Navy, $148 → $111 (25% off), 4.6 (210); Commuter® Shirt - Slim — Black Sharkstooth, $138 → $103 (25% off), 4.9 (117); Commuter® Pro Pant - Athletic — Black, $148 → $111 (25% off), 4.6 (210); Reign Tee — Black, $68 → $51 (25% off), 4.8 (1830); Commuter® 1/4 Zip Sweater — True Navy, $128 → $96 (25% off), 4.8 (813); Landmark 1/4 Zip — Sleet Gray, $148 → $111 (25% off), 4.8 (17). Label seksi: "Trending Black Friday styles", "Men's new to sale", "Women's new to sale", "Best of Black Friday", "The holiday shop: 25% off gifts", "Best sellers on sale". Varian ini TIDAK ADA seksi "Trending Right Now", "Commute Collection", "Follow along", atau "What Makes Cinder Works 96 Different". Build memakai varian pertama (preseden Giant Ant / North Kingdom).
- Kelima sub-halaman blank putih — dibangun apa adanya (hanya "Go Home" + panel catatan); tidak ada konten 404 yang dikarang.
- Testimonial: tidak ada nama yang terbaca — tidak ada testimonial yang dibangun.
