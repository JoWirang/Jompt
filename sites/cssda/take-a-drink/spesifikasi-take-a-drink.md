# Spesifikasi — Linden Kitchen (batch 233, #1164)

Situs: https://lindenkitchen.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: dialog cookie hijau gelap "Manage Consent" tetap di bawah di keenam halaman ("Accept" / "Deny" / "View preferences" + "Cookie Policy" + ×), TIDAK pernah ditutup, menutupi ~150 px bawah (baris copyright/pembayaran footer, bawah area 404, bawah bagian atas sub-halaman).
- Atas: banner bunga/dedaunan dengan botol menggantung; logo hijau "Linden Kitchen"; kotak pencarian "Search product..."; ikon akun/wishlist/keranjang (keranjang "0"); menu "SHOP CATEGORIES", "NEW ARRIVALS", "SHOP", "PAGES", "POSTS", "MORE"; "Free Delivery: For orders over £150".
- Hero: latar video (1 region video di listing) — frame berubah antar pengamatan (kosong/putih → adegan Brennan's → "Ashford Walker Black Label Game Night Limited Edition"). H1 "Linden Kitchen" SEEN (teks logo).
- H3 "New Arrivals" / "Rare & Limited" / "Japanese Selection" / "Cocktail Essentials" / "Luxury Gifts" SEEN; H2 "KUMOYAMA MIZUNARA 18 YO" SEEN; slideshow origin-story bernomor "01"–"04" (slide 02 terlihat saat scroll).
- Produk "Rare & Limited": "Kumoyama Mizunara 18 Year Old 2017 Edition" £11,999.95; "Hanaoto x Kasane Limited Edition 2026" £149.95; "The House of Sakurado Japanese Craft Spirit Gift Set 3x200ml" £39.65; "Kumoyama Disteller's Reserve" £80.49 [ejaan seperti di halaman]; "Hanaoto Japanese Harmony Blended" £91.00.
- TANPA testimoni. Footer TANPA email/telepon/alamat (hanya jam + mitra pengiriman + grup tautan + "Copyright © 2011 Lantern Hill Trading Limited. All Rights Reserved.").
- 1 video di listing (hero); 0 iframe di listing (homepage). Pada pemuatan pertama hero putih kosong besar + 5 gambar produk pending (keterlambatan pemuatan, bukan kegagalan permanen — 0 tidak tersedia).
- /pricing /careers = 404 (H1 "404", H2 "PAGE NOT BE FOUND" [sic]); /about redirect ke /about-us/ REAL (DUA H1); /blog redirect ke /blog/ REAL (H1 "Blog"); /contact redirect ke /contact/ REAL (TANPA H1, H3 "Contact Us" + email/telepon/alamat).

## §2 Struktur halaman
- `index.html` — homepage (dialog cookie + header + hero video + H1 SEEN + kategori + Rare & Limited + origin-story + blog + newsletter + footer; TANPA testimoni; TANPA kontak di footer).
- `pricing.html` — 404 (H1 "404" + H2 "PAGE NOT BE FOUND" + permintaan maaf + "Search..." + "BACK TO HOME PAGE").
- `about.html` — REAL, redirect ke /about-us/ (DUA H1: "About Us" + "Linden Kitchen .COM").
- `blog.html` — REAL, redirect ke /blog/ (H1 "Blog" + breadcrumb + artikel atas).
- `contact.html` — REAL, redirect ke /contact/ (TANPA H1; H3 "Contact Us" + H4 Address/Email/Opening Time/Hotline + email/telepon/alamat + peta + formulir "Send Message").
- `careers.html` — 404 yang sama dengan /pricing.
- `style.css` — gaya (putih, hijau gelap #1f4630).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Dialog cookie: hijau gelap, selebar penuh, tetap di bawah; "Manage Consent"; tombol "Accept" / "Deny" / "View preferences"; tautan "Cookie Policy"; kontrol tutup (×). TIDAK ditutup.
- Header: banner bunga/dedaunan + botol menggantung; logo hijau "Linden Kitchen"; "Search product..."; ikon akun/wishlist/keranjang ("0"); menu SHOP CATEGORIES, NEW ARRIVALS, SHOP, PAGES, POSTS, MORE; "Free Delivery: For orders over £150". "Login / Register" hanya tautan, bukan dinding.
- Hero: panel latar video; H1 "Linden Kitchen" SEEN (teks logo); frame video berubah antar pengamatan (kosong → Brennan's → Ashford Walker Black Label Game Night Limited Edition).
- H2 "My Account" — listing-only (tidak terlihat di viewport).
- H3 "New Arrivals" SEEN; H3 "Rare & Limited" SEEN; H3 "Japanese Selection" SEEN; H3 "Cocktail Essentials" SEEN; H3 "Luxury Gifts" SEEN.
- H2 "KUMOYAMA MIZUNARA 18 YO" SEEN + produk "Kumoyama Mizunara 18 Year Old 2017 Edition" £11,999.95.
- Produk: "Hanaoto x Kasane Limited Edition 2026" £149.95; "The House of Sakurado Japanese Craft Spirit Gift Set 3x200ml" £39.65; "Kumoyama Disteller's Reserve" £80.49; "Hanaoto Japanese Harmony Blended" £91.00.
- Origin-story (slideshow "01"–"04", slide 02 terlihat): H2 "Nebel Gin Yellow" listing-only (slide 01); H2 "Extra Aged Elegance" SEEN (slide 02, "GRAN SOLAR COLLECTION"); H2 "Octave Reserve" listing-only (slide 03); H2 "Kurahana 23" listing-only (slide 04). Slide menampilkan tautan "Discover", tanpa harga di listing.
- H3 "Chêne Clair Aubert 2017 Red Wine" SEEN; H3 "Hanaoto x Kasane Limited Edition 2026" SEEN; H3 "The Glenmarrow Red Collection 73 Year Old" SEEN; H3 "The Complete Beginner's Guide To Whisky" listing-only; H3 "The Complete Beginner's Guide to Wine" listing-only; H3 "The Complete Beginner's Guide to Cognac" listing-only.
- H3 "Become A Linden Kitchen Family Member" SEEN + ringkasan (newsletter — bergabung dengan "Linden Kitchen Family" untuk penawaran).
- Footer: H5 "OPENING TIME" ("Mon - Fri:" "9AM - 5PM", "Sat - Sun:" "9AM-4PM"); "Delivery Partners" — "Crown Post" & "SwiftParcel"; H5 "INFORMATION" / "MY ACCOUNT" / "CUSTOMER SERVICE"; "Copyright © 2011 Lantern Hill Trading Limited. All Rights Reserved." TANPA email/telepon/alamat di footer.
- Panel video: hero video background (tidak diputar) — frame berubah antar pengamatan.
- Panel area kosong: hero putih kosong besar + 5 gambar produk pending pada pemuatan pertama (keterlambatan pemuatan; 0 tidak tersedia; setelah scroll/Home gambar terdekod).

## §4 Sub-halaman
- /pricing: 404 — H1 "404", H2 "PAGE NOT BE FOUND" [sic]; salinan diringkas (permintaan maaf — halaman tidak ada / dihapus / namanya berubah / sementara tidak tersedia) + kotak "Search..." + "BACK TO HOME PAGE". Tab title "Page not found – Linden Kitchen".
- /about: redirect ke /about-us/ — H1 "About Us" SEEN + H1 kedua "Linden Kitchen .COM" SEEN; salinan diringkas (sambutan Lantern Hill Trading Ltd — toko anggur dan spirits premium, jajaran terkurasi, beragam, autentik, rilisan baru yang dicari); heading bawah (sebagian tertutup banner cookie) merujuk pada bisnis yang didirikan 2011 oleh Elan Kerrow di London. Tab title "About Us | Linden Kitchen".
- /blog: redirect ke /blog/ — H1 "Blog" SEEN + breadcrumb "Home" / "Blog"; artikel atas "Chêne Clair Aubert 2017 Red Wine", "By Linden Kitchen", "Date November 23, 2026", "Category: Wine"; salinan diringkas (panduan membeli — botol premium untuk acara istimewa, bar rumah, atau hadiah). Tab title "Blog | Linden Kitchen".
- /contact: redirect ke /contact/ — TANPA H1; H3 "Contact Us" SEEN + H4 "Address" / "Email" / "Opening Time" / "Hotline"; email "hello@lindenkitchen.example"; telepon "Hotline: +44 (0) 800 555 01 23"; alamat "12 Alder Row", "AB1 2CD Easthollow", "United Kingdom"; jam "Open:8:00AM – Close:18:00PM", "Saturday – Sunday: Close" — BERBEDA dari jam footer homepage (9AM–5PM / 9AM–4PM), dipertahankan keduanya seperti teramati; peta dengan pin "Linden Kitchen" (1 iframe, ditandai tidak tersedia di listing); formulir "Send Message" (nama, email, subjek, pesan — tidak diisi). Tab title "Contact | Linden Kitchen".
- /careers: 404 yang sama dengan /pricing. Tab title sama.

## §5 Media dan animasi — ringkasan
- Video: 1 region di listing (hero, latar video); mentah 3 (`lk-signature-video`: slider1 slide-a.mp4, slider2 slide-b.mp4, slider4 slide-d.mp4 — semua autoplay muted loop playsinline). Slide 03 (Octave Reserve) tanpa video mentah.
- Iframe: 0 di listing (homepage); mentah 1 (tag manager noscript tersembunyi, display:none — bukan konten). Halaman /contact: 1 iframe (peta, ditandai tidak tersedia di listing).
- Animasi teramati browser: frame latar video hero berubah antar pengamatan; slideshow origin-story bernomor "01"–"04" (slide 02 terlihat saat scroll). Durasi video/slideshow tidak dapat ditentukan dari observasi statis.
- Loader: tidak ada elemen loader di HTML mentah (pencarian "loader" hanya di CSS plugin — spinner toko/load7).
- Varian setelah reload: layout atas, menu, banner cookie, judul identik; frame hero berubah ke gambar Ashford Walker Game Night; semua gambar atas terdekod.
- Home bekerja (kembali ke atas).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: Rounded Sans — `font-family: 'Rounded Sans', sans-serif`.
- Warna token: hijau gelap `#1f4630` (teks/aksen origin-story); hijau terang `#79a206` (outline fokus); header `#ffffff` / teks `#222222` (`.header-container`).
- `prefers-reduced-motion`: ADA (15 aturan).

## §7 Animasi — ringkasan
- Keyframes: AutoRun (1500 ms), bounce, bounceIn/Out (+ varian), countdowntiming, fadeIn/Out (+ varian), flash, flip, headShake, heartBeat, hoverCircle (2 detik), load7 (1,8 detik), mc_slideIn/mc_slideOut (0,5 detik), progress-bar-stripes (1–2 detik), rotate (2 detik), spin (1–2 detik), lk-origin-enter (0,74 detik), lk-origin-landscape (1,35 detik), lkLiquidSpin (0,7 detik), wpb_appear/wpb_btt/wpb_ltr/wpb_rtl/wpb_ttb (0,7 detik).
- Origin-story: `animation:lk-origin-enter .74s cubic-bezier(.22,.7,.18,1) both`; `animation:lk-origin-landscape 1.35s cubic-bezier(.2,.78,.16,1) both`.
- Slideshow: `animation: AutoRun 1500ms ease-in-out infinite`.
- Spinner: `animation:load7 1.8s ease-in-out infinite`; `animation:spin 1s ease-in-out infinite`; `animation:spin 2s linear infinite`.
- Liquid: `animation:lkLiquidSpin .7s linear infinite`.
- WPB appear: `animation:wpb_appear .7s cubic-bezier(.175,.885,.32,1.275) 1` (+ btt/ltr/rtl/ttb).
- Transisi tersering: 300 ms (45×); easing tersering ease-in-out (100×).
- Cookie banner: `.cmplz-cookiebanner{position:fixed;...}` (terverifikasi di CSS plugin consent); `.cmplz-manage-consent` z-index 9998.
- Header: `.header-container{background-color:#ffffff;color:#222222;position:relative;z-index:9991}`; sticky header `.header-sticky.ontop` (tampil saat scroll, `background:rgba(255,255,255,0.9)` + bayangan) — aturan posisi dasar tidak ditemukan di CSS yang diunduh.
- Loader: tidak ada elemen loader di HTML mentah.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Video hero (3 mentah, autoplay muted loop) | 3 `<video>` di HTML mentah (autoplay, muted, loop, playsinline) | 3 `<video>` di HTML mentah (autoplay, muted, loop, playsinline) | Terverifikasi |
| 2 | Origin-story enter | 0,74 detik | cubic-bezier(.22,.7,.18,1) | Terverifikasi |
| 3 | Origin-story landscape | 1,35 detik | cubic-bezier(.2,.78,.16,1) | Terverifikasi |
| 4 | Slideshow AutoRun | 1500 ms | ease-in-out | Terverifikasi |
| 5 | Spinner load7 | 1,8 detik | ease-in-out | Terverifikasi |
| 6 | WPB appear | 0,7 detik | cubic-bezier(.175,.885,.32,1.275) | Terverifikasi |
| 7 | Transisi umum | 300 ms (tersering) | ease-in-out (tersering) | Terverifikasi |
| 8 | 1 `<iframe>` di HTML mentah | 1 `<iframe>` di HTML mentah | 1 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | Cookie banner position:fixed (terverifikasi di CSS) | position:fixed | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | prefers-reduced-motion ADA (15 aturan) | ADA (15 aturan) | ADA (15 aturan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## §9 Media
- Video: 1 di listing; mentah 3 (autoplay, muted, loop, playsinline). Iframe: 0 di listing (homepage); mentah 1 (tag manager noscript tersembunyi). Gambar mentah: tidak dihitung.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage; tidak ada nama testimoni.

## §11 Harga
- Harga dalam £ ditulis apa adanya: Kumoyama Mizunara 18 YO £11,999.95; Hanaoto x Kasane £149.95; Sakurado Gift Set £39.65; Kumoyama Disteller's Reserve £80.49; Hanaoto Harmony £91.00. Slide origin-story tanpa harga di listing.

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage mentah 546.703 byte; H1 mentah ×1 — "Linden Kitchen", sama dengan H1 listing browser. CSS 16 file yang diunduh, total 1.258.121 karakter (theme4.css 304.025 byte, js_composer.min.css 466.281 byte, bootstrap.min.css 140.421 byte yang terbesar; opt_css.css 0 byte — gagal terdownload).
- **Raw vs browser — video/iframe:** video mentah 3 vs listing 1 — 3 video `lk-signature-video` di HTML mentah (slider1 Nebel Gin Yellow, slider2 Gran Solar, slider4 Kurahana 23); listing browser hanya 1 region video (hero); slide 03 (Octave Reserve) tanpa video mentah. Iframe mentah 1 vs listing 0 — iframe mentah adalah tag manager noscript tersembunyi (`display:none`), bukan konten; iframe peta di /contact terpisah.
- **Varian:** frame hero berubah antar pengamatan (kosong → Brennan's → Ashford Walker Game Night); gambar produk pending pada pemuatan pertama lalu terdekod.
- **Konflik jam:** jam di /contact (8:00–18:00, Sab–Min tutup) BERBEDA dari jam footer homepage (9AM–5PM / 9AM–4PM) — keduanya dipertahankan seperti teramati.
- **Tab title:** homepage "Linden Kitchen | JUST A CLICK AWAY"; /pricing, /careers "Page not found – Linden Kitchen"; /about "About Us | Linden Kitchen"; /blog "Blog | Linden Kitchen"; /contact "Contact | Linden Kitchen".
- **Redirect:** /about → /about-us/; /blog → /blog/; /contact → /contact/.
- **§8A counts:** V=10, B=0, X=0. Filled: 18/20.
