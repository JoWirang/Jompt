# Spesifikasi — Clearway East (batch 230, #1148)

Situs: https://clearwayeast.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Bar pengumuman biru: "Black Friday Deals On Now! 10% off all boats and accessories purchased Now through December 2nd!" + "| Free Shipping to Lower 48 States".
- Header putih: logo "Clearway East"; nav "Our Boats", "Parts & Accessories", "Deals", "Uses & Activities", "Resources", "Contact Us"; "Search", "Log in", "Cart".
- Hero: foto luas perahu tiup di laut; tombol biru "Shop All Boats"; lalu salinan perkenalan perusahaan (ringkasan: perusahaan milik dan dioperasikan di AS, berbasis di the Mid-Atlantic, dijalankan oleh para penggemar berperahu, pengiriman dari gudang Harborview, dukungan pelanggan yang berpengetahuan dan responsif). Tidak ada H1 di dalam gambar hero itu sendiri.
- H1 "Clearway East: The Ultimate Portable Watercraft" SEEN; H2 "One Boat. Endless Adventures." SEEN (ringkasan: satu perahu dapat dipakai untuk berbagai kegiatan di air) + 6 H3 uses: "Boat Tender / Dinghy", "Fishing", "Family Fun", "Sailing", "Hunting", "Exploration".
- H2 "Find Your Perfect Clearway East" SEEN + 6 kartu: CW260X $2,299.00, CW300X $2,499.00, CW340X $2,799.00, CW380X $2,999.00, CW420X $3,299.00, CW460X $3,599.00 (harga hanya screenshot, tidak ada di teks listing); tombol "Shop Now".
- H2 "One Boat. Your Power. Complete Package." SEEN (ringkasan: perahu ditambah motor sebagai paket lengkap) + tombol "Explore Boat + Motor Packages".
- H2 "Awards & Recognition" SEEN — penghargaan sebagai panel logo/gambar, teks tidak terbaca saat observasi.
- H2 "Why Buy Direct from Clearway East?" SEEN + H3 "Fast & Free Shipping" (teks "Free shipping to the lower 48 US states.") + H3 "Direct from Clearway East" (ringkasan: keuntungan membeli langsung, termasuk pengiriman dan dukungan langsung dari Clearway East).
- Testimoni: nama saja Jonas R. Vale (teks kutipan TIDAK dikutip — quote text not verified). Tidak ada heading bagian testimoni yang terdaftar di laporan.
- Footer: H2 "Sign up for our newsletter!" (di footer) + "Email" + tombol "Subscribe" + "Follow on Shop" + Facebook/Instagram/YouTube; H2 "Country/region" + "US dollar $ | United States" + "Payment methods"; "© 2026, Clearway East"; "Powered by Storefront". Baris kontak tepat di atas footer: "For sales inquiries, give us a call at 555-010-0148 or email us at hello@clearwayeast.example." Footer sendiri TANPA email/telepon/alamat.
- /pricing /about /careers 404 toko (teks "404", H1 "Page not found", "Continue shopping"). /blog → /blogs/news REAL (H1 "News", artikel pertama "Comparing Clearway East and Keelstone", AUGUST 5, 2026). /contact 404 BERBEDA — halaman error polos tanpa header/footer ("Something went wrong.", H3 "What happened?", "404 Not Found", H3 "What can I do?", "Return to the previous page."; TANPA H1).
- Video 0, iframe 0 di listing homepage. Hero kosong saat pemuatan pertama, muncul setelah reload; kartu produk/testimoni berupa kotak kosong, 3 pending, 1 logo header gagal decode; media hero berubah antar pengamatan (SUV di pantai → dua orang di perahu tiup).

## §2 Struktur halaman
- `index.html` — homepage (bar pengumuman + header + hero + H1 + uses + produk + paket + awards + direct + testimoni nama + newsletter + footer).
- `pricing.html` — 404 toko.
- `about.html` — 404 toko.
- `blog.html` — REAL top (H1 "News" + 6 artikel).
- `contact.html` — 404 berbeda (halaman error polos, TANPA H1).
- `careers.html` — 404 toko.
- `style.css` — gaya (putih, aksen biru).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Bar pengumuman: "Black Friday Deals On Now! 10% off all boats and accessories purchased Now through December 2nd!" + "| Free Shipping to Lower 48 States".
- Header: logo "Clearway East"; nav 6 item; "Search" / "Log in" / "Cart".
- Hero: panel foto; tombol "Shop All Boats"; salinan perkenalan (ringkasan).
- H1 "Clearway East: The Ultimate Portable Watercraft"; H2 "One Boat. Endless Adventures." + 6 H3 uses ("Boat Tender / Dinghy", "Fishing", "Family Fun", "Sailing", "Hunting", "Exploration").
- H2 "Find Your Perfect Clearway East" + 6 kartu (CW260X $2,299.00; CW300X $2,499.00; CW340X $2,799.00; CW380X $2,999.00; CW420X $3,299.00; CW460X $3,599.00) + "Shop Now".
- H2 "One Boat. Your Power. Complete Package." + "Explore Boat + Motor Packages".
- H2 "Awards & Recognition" (panel logo, teks tidak terbaca).
- H2 "Why Buy Direct from Clearway East?" + H3 "Fast & Free Shipping" + H3 "Direct from Clearway East".
- Testimoni: nama saja "Jonas R. Vale" (teks tidak dikutip; tanpa heading bagian).
- Footer: H2 "Sign up for our newsletter!" + "Email" + "Subscribe" + "Follow on Shop" + sosial; H2 "Country/region" + "US dollar $ | United States" + "Payment methods"; "© 2026, Clearway East"; "Powered by Storefront". Kontak di atas footer: telepon 555-010-0148 + email hello@clearwayeast.example.

## §4 Sub-halaman
- /pricing: 404 toko — teks "404", H1 "Page not found", "Continue shopping", dengan header dan footer situs yang sama. Tab title "404 Not Found – Clearway East".
- /about: 404 toko — sama seperti /pricing. Tab title "404 Not Found – Clearway East".
- /blog → /blogs/news/: REAL — H1 "News", artikel pertama "Comparing Clearway East and Keelstone" (AUGUST 5, 2026, "Everything You Need to Know Before You Buy") + "Why Catamaran Dinghies Outperform Flat Bottom a..." + "Ontario’s Top Boat Fishing Destinations" + "Choosing the Right Inflatable Boat: A Complete Guide" + "5 Reasons to Buy a Rigid Inflatable Boat Over a Fiberglass Boat" + "Boating In Canada: Best Lakes & Waterways You Can Boat On In A Weekend". Tab title "Clearway East Blog | Boating, Dinghies, and More".
- /contact: 404 BERBEDA — halaman error polos, tanpa header/footer: teks "Something went wrong.", H3 "What happened?", "404 Not Found", H3 "What can I do?", tautan "Return to the previous page." TANPA H1. Tab title "404 Not Found".
- /careers: 404 toko — sama seperti /pricing. Tab title "404 Not Found – Clearway East".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 1 mentah (page-builder, CDN toko mp4, autoplay loop muted playsinline lazy). Iframe: 0 di listing; 0 mentah. Gambar mentah: 7 `<img>`.
- Animasi terukur (terminal): animateAmbient 30s linear infinite; animateMenuOpen 200ms ease; animateLocalization 200ms ease; animateMobileDrawer 500ms ease; dash 1.4s ease-in-out infinite; oke-spin 1s linear infinite; rotator 1.4s linear infinite; store-dash 1.4s ease-in-out infinite; store-rotator 1.4s linear infinite; skeleton 4s ease infinite; spinner 0.7s linear infinite.
- Pemuatan tidak konsisten: hero kosong saat load pertama lalu muncul setelah reload; kartu produk/testimoni berupa kotak kosong; 3 pending; 1 logo header gagal decode; media hero berubah antar pengamatan (SUV di pantai → dua orang di perahu tiup).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: sans humanis (dari HTML); juga Helvetica, Arial.
- Token: --duration-short 100ms; --duration-default 200ms; --duration-long 500ms; --duration-extended 3s; --duration-fade 600ms; --duration-easing-circ .3s; --duration-easing-ease-out .4s; --duration-nav 200ms; --duration-banner .3s.
- `prefers-reduced-motion`: ADA (5 aturan).

## §7 Animasi — ringkasan
- Keyframes: animateAmbient, animateMenuOpen, animateLocalization, animateMobileDrawer, dash, oke-spin, rotator, store-dash, store-rotator, skeleton, spinner.
- Durasi terukur: animateAmbient 30s; animateMenuOpen 200ms; animateLocalization 200ms; animateMobileDrawer 500ms; dash 1.4s; oke-spin 1s; rotator 1.4s; store-dash 1.4s; store-rotator 1.4s; skeleton 4s; spinner 0.7s.
- Transisi: transform/opacity 150ms ease; .35s; var(--duration-*) ease.
- Loader: elemen `.oke-loader` ADA di HTML mentah (durasi tidak tercatat).
- `prefers-reduced-motion`: ADA (5 aturan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi animateAmbient | 30 detik | linear | Terverifikasi |
| 2 | Animasi animateMenuOpen | 0,2 detik | ease | Terverifikasi |
| 3 | Animasi dash | 1,4 detik | ease-in-out | Terverifikasi |
| 4 | Animasi oke-spin | 1 detik | linear | Terverifikasi |
| 5 | Transisi transform/opacity | 0,15 detik | ease | Terverifikasi |
| 6 | Transisi lain | 0,35 detik | ease (default CSS) | Terverifikasi |
| 7 | Elemen loader .oke-loader ADA di HTML mentah | tidak tercatat | tidak tercatat | Terverifikasi |
| 8 | 1 `<video>` di HTML mentah (autoplay loop muted) | 1 `<video>` di HTML mentah (autoplay loop muted) | 1 `<video>` di HTML mentah (autoplay loop muted) | Terverifikasi |
| 9 | ADA `prefers-reduced-motion` di CSS (5 aturan) | ADA (5 aturan) | ADA (5 aturan) | Terverifikasi |
| 10 | Header position:sticky (terverifikasi di CSS) | Header position:sticky (terverifikasi di CSS) | tidak berlaku | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di listing; 1 mentah (page-builder, CDN toko mp4, autoplay loop muted playsinline lazy). Iframe: 0 di listing; 0 mentah. Gambar mentah: 7 `<img>`.

## §10 Testimoni
- Satu nama testimoni: Jonas R. Vale. Teks kutipan TIDAK dikutip — quote text not verified. Tidak ada heading bagian testimoni yang terdaftar di laporan.

## §11 Harga
- 6 model perahu: CW260X $2,299.00; CW300X $2,499.00; CW340X $2,799.00; CW380X $2,999.00; CW420X $3,299.00; CW460X $3,599.00 (harga hanya screenshot, tidak ada di teks listing).
- Bar pengumuman: "10% off all boats and accessories purchased Now through December 2nd!" + "Free Shipping to Lower 48 States".
- Footer: "US dollar $ | United States" (ditulis deskriptif "US dollar" per aturan Jo; literal 'USD' dicatat di sini).

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage 347.496 byte; H1 ×2 (alt gambar logo "Clearway East" + `<b>Clearway East: The Ultimate Portable Watercraft</b>` — cocok dengan listing); H2 ×8; 1 `<video>` mentah (page-builder, CDN toko mp4, autoplay loop muted playsinline lazy) vs 0 di listing; 0 `<iframe>`; 7 `<img>`; title mentah "Clearway East | Inflatable Catamaran & Portable Boat" (BERBEDA dari tab title browser "Clearway East | Premium Inflatable Catamaran Boats & Dinghies" — build memakai tab title browser). CSS 25 file (178.604 karakter).
- **Media hero berubah antar pengamatan:** SUV di pantai → dua orang di perahu tiup. Build memakai adegan perahu (keadaan akhir yang teramati); varian SUV dicatat di sini.
- **Harga hanya screenshot:** $2,299–$3,599 tidak ada di teks listing.
- **Tab title:** homepage "Clearway East | Premium Inflatable Catamaran Boats & Dinghies"; /pricing, /about, /careers "404 Not Found – Clearway East"; /blog "Clearway East Blog | Boating, Dinghies, and More"; /contact "404 Not Found".
- **Redirect:** homepage ke www; /blog → /blogs/news/.
- **§8A counts:** V=10, B=0, X=0. Filled: 18/20.
