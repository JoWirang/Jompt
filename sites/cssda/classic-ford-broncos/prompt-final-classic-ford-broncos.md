# Prompt Final — Northbound Studio (batch 240, #1199)

Situs: https://northboundstudio.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://northboundstudio.example → https://northboundstudio.example (redirect ke www); judul "Custom Vintage 1966-1977 Bronco Restorations for sale – Northbound Studio (CFB)".
- Modal pop-up newsletter di pemuatan pertama ("Sign up to receive our newsletter."), modal formulir lead BERBEDA setelah reload saat scroll pertama ("Interested in a Northbound Studio Bronco?") — keduanya di tengah, tidak pernah ditutup, scrolling MACET, footer tidak pernah tercapai, homepage di bawah hero HANYA listing-only. Header fixed/sticky.
- H1 "Northbound Studio (CFB)" listing-only, TIDAK terlihat. Produk listing-only dengan harga: "1967 Biscuit" $259k, "1973 St Tropez" $249k, "1969 The Gulch" $239k, "1974 Marlin" $299k, "1966 Alpenglow" $249k, "1972 Malibu Sunset" $249k, "The EV" $389k; item CFB Shop "COMING SOON" tanpa harga. TIDAK ADA testimoni. Footer (dari halaman 404/kontak): "Built for a Life, Well-Driven", "Designed & Crafted in Powell, Ohio", "© 2026 Northbound Studio (CFB)", TIDAK ADA tel/email/alamat. 0 video, 0 iframe di listing; 2 video mentah.
- /pricing /about /blog /careers 404 H1 "Page not found" SEEN + "Discover something new" dengan produk $0.00 sale/regular hanya-listing; /contact → /pages/contact H1 "Contact" SEEN + field formulir Name/Email/Phone/Comment.

## Struktur halaman
- `index.html` — homepage (header sticky + hero foto Bronco + H1 listing-only + 2 modal + "Life, Well-Driven" + "Buy Now" + "Build Your Bronco" + "400+ Builds" + "CFB Days" + "The EV" + "CFB Shop" + "About CFB" + footer).
- `pricing.html` — 404 (H1 "Page not found" SEEN + "Discover something new" + 4 produk $0.00).
- `about.html` — 404 (sama seperti /pricing).
- `blog.html` — 404 (sama seperti /pricing).
- `contact.html` — /pages/contact (H1 "Contact" SEEN + formulir + footer dengan kolom BUILDS, ABOUT, SHOP, LEGAL).
- `careers.html` — 404 (sama seperti /pricing).
- `style.css` — gaya (tinta #121212, peach #e49070; Nunito Sans + Frank Ruhl Libre).
- `script.js` — catatan + modal sengaja tidak ditutup.

## Homepage
- Header sticky (BUY NOW / BUILD YOURS / ARCHIVE / DAYS / MORE + logo CFB + CALL CFB / SEARCH / CART) + hero (panel foto berlabel: Bronco biru muda + papan selancar, tepi laut) + H1 listing-only (visually-hidden) + panel video berlabel (2 video mentah) + modal newsletter ("Sign up to receive our newsletter." / "Receive exclusive deals, promotions, and more, when you sign up for our email list." / "Your Email" / "Sign up" / "No, thanks") + modal lead form ("Interested in a Northbound Studio Bronco?" / "Let's make your dream a reality." + field First Name / Last Name / Phone Number / Email / "When are you looking to build a Bronco?" / Message / checkbox persetujuan / "SUBMIT") + "Life, Well-Driven" + "Buy Now" (6 produk + harga) + "Build Your Bronco" + "400+ Builds" + "CFB Days" + "The EV" $389k + "CFB Shop" (9 item COMING SOON) + "Regularly Imitated, Never Duplicated" + "About CFB" + "Life, Well-Driven" (kedua) + footer ("Built for a Life, Well-Driven", "Designed & Crafted in Powell, Ohio", "© 2026 Northbound Studio (CFB)").
- Ringkasan: Bronco asli 1966–1977 sebagai kendaraan untuk hidup yang dijalani dengan baik; Bronco siap pakai, Bronco Builder kustom, 400+ build, "CFB Days", Bronco listrik, toko merchandise, About mengutip JFK.

## Sub-halaman
- /pricing /about /blog /careers: H1 "Page not found" SEEN + "The link may be incorrect, or the page has been removed." + "CONTINUE SHOPPING" + "Discover something new" (CFB Hoodie Bone; Alabama Hills Limited Edition Print; CFB + LL Bean Boat and Tote; CFB + Vice Golfball Black — masing-masing $0.00 sale / $0.00 regular, listing-only) + panel catatan.
- /contact: H1 "Contact" SEEN + "Have a question about our builds, or want to start your own? Fill out the form below and we'll be in touch soon!" + field Name/Email/Phone/Comment + "SUBMIT" + footer dengan kolom BUILDS, ABOUT, SHOP, LEGAL.

## Media dan animasi — ringkasan
- Video: 0 di listing; 2 mentah (hero desktop + mobile, playsinline muted loop, preload none) — dibangun sebagai panel berlabel. Iframe: 0. Gambar: 28 `<img>` mentah.
- Animasi teramati: tidak ada. Foto hero dan kedua pop-up statis. Tidak ada autoplay, gerakan, atau animasi yang teramati.

## Warna dan tipografi (terukur dari terminal)
- Token: tinta #121212, peach #e49070, abu #e5e5e5 / #dbdbdb. Font: "Nunito Sans", sans-serif (body) + "Frank Ruhl Libre" (judul).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header tetap di atas (position:sticky) | position:sticky, top:-1px (terverifikasi di CSS; header-component sticky="scroll-up") | tidak berlaku (header tetap, tanpa gerakan animasi) | Terverifikasi |
| 2 | Modal pop-up di tengah + scrolling terkunci (tidak pernah ditutup) | modal tampil terus-menerus + scrolling terkunci (teramati browser) | tidak berlaku (modal tetap, tanpa gerakan animasi) | Terverifikasi |
| 3 | 2 `<video>` hero di HTML mentah (desktop + mobile, playsinline muted loop, preload none) | video muted loop (terverifikasi di HTML mentah) | tidak berlaku (video diputar otomatis) | Terverifikasi |
| 4 | Konten memudar/masuk (fadeIn, fadeSlideIn) | 0,4 detik / 0,3 detik (terverifikasi di CSS) | cubic-bezier(0.16,1,0.3,1) (var(--animation-timing-fade-in), terverifikasi di CSS) | Terverifikasi |
| 5 | Transisi umum (tersering di CSS) | 0,2 detik (background .2s ease-in-out, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 6 | Marquee (marquee-motion) | tidak tercatat (var(--marquee-speed) tidak terdefinisi di CSS; tidak ada marquee teramati di browser) | tidak tercatat | Belum terverifikasi |
| 7 | prefers-reduced-motion di CSS | ADA (22 penyebutan di CSS) | tidak berlaku (animasi hanya saat motion diizinkan) | Terverifikasi |
| 8 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 9 | 0 `<iframe>` di HTML mentah | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | Indikator loading Shopify (shopify-dash / shopify-rotator) | 1,4 detik (terverifikasi di CSS) | ease-in-out / linear | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 16/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northboundstudio.example — dicek terminal 29 Nov 2026, homepage 421.893 byte, CSS 4 file, total 496.511 karakter (Shopify: base 81.019 + overflow-list 1.132 + styles 400.544 + compat 13.812).
- Font: "Nunito Sans", sans-serif (body/accent) + "Frank Ruhl Libre" (judul).
- Warna token: tinta #121212, peach #e49070, abu #e5e5e5 / #dbdbdb / #d9d9d9, biru Shopify #1990c6.
- Elemen utama: H1 mentah ×1 (`<h1 class="visually-hidden">Northbound Studio (CFB)</h1>`); video mentah ×2 (hero desktop + mobile, playsinline muted loop, preload none, poster); iframe mentah 0; img mentah 28; `<header-component sticky="scroll-up">` + `.header-section{position:relative}` + `.header-section:has(>#header-component[sticky=scroll-up][data-sticky-state=active]){position:sticky;top:-1px}`.
- Durasi & easing: --animation-speed .24s; --animation-speed-medium 0.15s; --animation-speed-fast 0.0625s; --hover-transition-duration .25s; fadeIn .4s var(--animation-timing-fade-in) both; fadeSlideIn .3s var(--animation-timing-fade-in) both; fade-out .08s linear forwards; modalSlideInTop/OutTop var(--animation-speed); shopify-dash 1.4s ease-in-out infinite; shopify-rotator 1.4s linear infinite; scrollStart/scrollEnd 1s linear both; --animation-easing ease-in-out; --animation-timing-fade-in cubic-bezier(0.16,1,0.3,1).
- Layout & mobile: breakpoint (min-width:750px) 214×, (max-width:749px) 141×, (min-width:990px) 13×; prefers-reduced-motion ADA (22 penyebutan).
- Yang BELUM TERAMATI: teks kedua modal tidak ada di HTML mentah (di-inject via JS/aplikasi); harga produk tidak ada di HTML mentah (di-render JS); var(--marquee-speed) tidak terdefinisi di CSS; durasi kemunculan modal tidak terukur.

## GENERATION PROMPT
Bangun replika statis Northbound Studio dari prompt-final ini: 6 halaman HTML + style.css + script.js sesuai struktur di atas. Tulis semua copy dari teks di atas. Jangan mengarang teks testimoni — situs ini TIDAK ADA testimoni. JANGAN membangun `<h1>` visual selain H1 "Northbound Studio (CFB)" listing-only (visually-hidden) di homepage. Modal sebagai panel di tengah yang tidak pernah ditutup; tombol modal tidak melakukan apa pun. Video sebagai panel berlabel, bukan elemen `<video>`. Marker "b240-base" tepat 1× di style.css. Tanpa `<img>`, tanpa `<video>`, tanpa inline `<script>`.
