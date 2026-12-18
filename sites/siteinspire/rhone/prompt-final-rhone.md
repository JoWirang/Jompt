# Prompt Final — Cinder Works 96 (#917, SiteInspire)

Replikakan situs Cinder Works 96 (https://cinderworks96.example → https://cinderworks96.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab homepage: "Welcome to Cinder Works 96® | Cinder Works 96".

## Halaman utama — VARIAN PERTAMA (yang dibangun)
- Top promo bar: "25% off Black Friday: New styles added" dan "Free U.S. shipping on $125+ & free returns". Header: "Black Friday", "New", "Men", "Women", "Gifts", "Take 25% off", "Help center", "Gift cards", "Find a store", "Resale", negara "United States".
- Hero: H1 "Black Friday, But Better."; "25% off"; "Shop women's" / "Shop men's"; "Our biggest sale of the year."; "Some exclusions apply."
- H2 "Trending Right Now"; H2 "Trending In Men's"; H2 "Trending In Women's"; H2 "New to sale" (dua kali); H2 "Best of Black Friday"; H2 "Holiday Shop" (dua kali); H2 "Best sellers"; H2 "Follow along"; H2 "The Commute Collection"; H3 "Our Best Selling Styles"; H3 "The Tech We Use"; seksi "What Makes Cinder Works 96 Different"; H2 "Come say hi"; heading footer "Customer support & services", "Returns", "Shipping", "Chat", "Contact us", "Support", "Community & Partners", "Company".
- Copy pendek: "Not quite right? Easy fix."; "Order today. On its way fast."; "Whatever it is, we're here."; "Daily: 9AM - 9PM ET"; "© Cinder Works 96 2026. All Rights Reserved".
- Produk carousel (tanpa tahun/tagline): Commuter Pants $128.00; Commuter Shirt $98.00; Commuter Short $98.00; Commuter Jogger $118.00; Commuter Slim Pant $128.00; Versatility Pant $98.00; Versatility Short $78.00; Reign Short $98.00; Reign Short Unlined 5" $88.00; Delta Pique Polo $88.00; Delta Pique Performance Polo $98.00; Element Tee $48.00; Swift Tee $48.00; Commuter Pants 5-Pocket $79.00 (was $148.00). "Up to 40% Off", badge "Black Friday". Carousel "1 / 12" pagination.
- Pop-up tengah: "Get 25% Off Your First Order", field email, tombol "Claim my offer" (tidak didismiss).
- Cookie banner (kiri bawah): heading "Your data. Your decision." (di bawah "Cookie consent"), teks persis seperti spesifikasi, tombol "Manage" dan "Okay", tutup "X", tautan "Privacy Policy" dan "Opt Out".
- Testimonial: TIDAK ADA nama yang terbaca — jangan buat testimonial.
- Footer: telepon "+1.877.959.5002"; "Daily: 9AM - 9PM ET"; "Live chat", "Submit a request", "Find a store", "Wholesale & green grass orders", "Corporate & group sales"; tautan "Instagram", "TikTok", "Facebook", "Privacy Notice", "Terms of use", "California Consumer Privacy Act (CCPA) Opt-Out Icon Your Privacy Choices"; field "Email*" + "Subscribe" + catatan "By submitting this form, you agree to receive marketing emails from Cinder Works 96."; "© Cinder Works 96 2026. All Rights Reserved". TIDAK ADA email/alamat di footer.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers (pricing.html dst.): SEMUA halaman putih kosong — hanya tautan "Go Home" di tengah + tanda "X" kecil; TIDAK ADA tulisan "404"; 1 H1 structure-only tanpa teks. Bangun apa adanya + panel catatan. 0 video, 0 iframe.

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — video dan gambar sebagai panel berlabel; script eksternal saja.
- JANGAN pernah membuat <h1> berteks di sub-halaman — H1 di sana structure-only tanpa teks.
- JANGAN invent testimoni, produk, harga, atau konten 404 apa pun — hanya yang tercatat di observasi. Varian kedua homepage TIDAK dibangun (dicatat di §12).
- TIDAK ADA token "USD" di HTML/CSS/JS.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Terminal DIBLOKIR: homepage curl gagal total (HTTP 000, 0 byte); retry mengembalikan halaman error Cloudflare (HTTP 403 Forbidden, 5.499 byte) — tanpa CSS eksternal. Tidak ada CSS yang dapat diunduh; tidak ada bypass.
- Hitungan <video>/<img>/<h1>/<iframe> mentah BELUM TERAMATI.
- Semua nilai §8A di bawah berasal dari observasi browser ("(teramati)") atau "tidak tercatat".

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
