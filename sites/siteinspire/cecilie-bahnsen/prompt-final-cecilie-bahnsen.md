# Prompt Final — Lumen Craft 424 (lumencraft424.example)

Replika 1:1 situs Lumen Craft 424 (https://lumencraft424.example), berdasarkan observasi visual langsung Agot via browser, 28 Nov 2026. Build = load PERTAMA homepage. Varian load ulang dicatat di spesifikasi §12 + laporan beda saja, menunggu Moy.

## Halaman utama
- Top banner: "Join the Lumen Craft 424 Loyalty Program" / "Sign up"; "Taxes & Duties included" / "More Details"; "Complimentary shipping on orders $1.750 and more".
- Nav: Shop, Highlights, About, Visit Us, Account, Wishlist, Search, Cart.
- H1: "Lumen Craft 424 | Luxury Couture & Ready-to-Wear Dresses - Lumen Craft 424 operates at the intersection of couture craftsmanship and everyday wearability, creating sculptural dresses and ethereal silhouettes that are both timeless and contemporary."
- Hero: "Pre-Spring 2027", "Discover New Arrivals", "Shop Now", H3 "Explore the collection".
- H2 "Fall Winter 2026", H3 "Explore the collection"; H2 "The Bridal Edit", H3 "Explore the collection"; H2 "New Arrivals"; H2 "Visit the boutique"; H2 "Made-to-order"; H2 "Customer Care"; H2 "Lumen Craft 424"; H2 "Follow".
- 8 produk New Arrivals dengan harga EUR: CBBALA | SKIRT LIQUID MYRTIA BLACK €950.00; CBGUS | SKIRT LIQUID MYRTIA BLACK €1,090.00; CBCLEOPATRA | DRESS LIQUID MYRTIA BLACK €1,150.00; CBFILLO | TOP PRETTY BOW KNIT BLACK €720.00; CBFOSIA | SKIRT LIQUID MYRTIA BLACK €950.00; CBFREYA | TOP PRETTY BOW KNIT BLACK €690.00; CBCATE | DRESS FELICIA EMBROIDERY WHITE €1,850.00; CBFLORIA | DRESS PLUMERIA PETIT BLUSH PINK €1,250.00.
- Boutique: "Bredgade 32, 1260 København K, Denmark"; Mon–Fri 10:00–18:00, Sat 11:00–17:00, Sun Closed.
- Paragraf Fall Winter 2026, The Bridal Edit, Visit the boutique, Made-to-order DIRINGKAS (bukan dikutip penuh).
- Cookie dialog "Cookie Information" di tengah, H2 "You control your data", tombol DECLINE ALL / ACCEPT ALL / Show details, toggle Strictly necessary / Functional / Statistical / Marketing (semua off), "powered by: Cookie Information". Dialog tidak pernah ditutup, mengunci scroll. Teks isi dialog DIRINGKAS.
- Footer: newsletter "Subscribe to our weekly journal. Be the first to access new collections and special offers, get inspiration and explore the Lumen Craft 424 universe further."; "When submitting your email, your agree to our Privacy Policy" [sic]; currency selector: Denmark (DKK), United States (US dollar — deskriptif), Japan (JPY), South Korea (KRW), United Kingdom (GBP), Rest of World (EUR); "Translation missing: en.general.skip_to_content" dibangun apa adanya + panel catatan; "Lumen Craft 424 2026 ©"; Cart "Cart 0", "No items were found in the cart", "Subtotal $0".
- Tidak ada alamat email, alamat jalan, atau nomor telepon di footer. Tidak ada testimoni.

## Sub-halaman
- /pricing, /about, /blog, /careers: template 404 Shopify yang SAMA. H1 "404 Page not found", copy "This page could have moved, or might no longer exist. Discover our New Arrivals or explore the Full Collection". Baris "Best Selling Products" dengan 8 nama yang sama, harga PERSIS seperti diekstrak: CBBALA €kr.1.200; CBGUS €kr.1.350; CBCLEOPATRA €kr.1.450; CBFILLO €kr.900; CBFOSIA €kr.1.200; CBFREYA €kr.900; CBCATE €kr.2.350; CBFLORIA €kr.1.550 — dengan panel catatan tentang anomali format €/kr.
- /contact: 404 polos tanpa merek. H3 "Something went wrong.", H3 "What happened?", "404 Not Found", H3 "What can I do?", link "Return to previous page". TANPA H1.
- Tidak ada konten pricing/about/blog/careers yang sesungguhnya di URL mana pun.

## Aturan build
- Semua teks hanya dari laporan observasi; jangan tambah teks sendiri. Jangan bangun H1 di halaman tanpa H1 live. Kutipan verbatim hanya untuk string pendek (heading, tombol, harga, statistik, nama); paragraf panjang DIRINGKAS. Tidak ada testimoni di batch ini. 0 &lt;video&gt;, 0 &lt;img&gt;, 0 inline &lt;script&gt; (eksternal src= saja); video = panel berlabel. Marker CSS "b191-base" 1× di style.css. Literal "USD" ditulis deskriptif "US dollar" di build. Tidak ada preview gambar.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- **DIBLOKIR.** curl terhadap homepage mengembalikan halaman tantangan Cloudflare ("Verifying your connection...") — 7.745 byte, 0 CSS href, 1 H1 halaman tantangan yang BUKAN konten situs. Retry 1: hasil sama. STOP sesuai panduan; tidak ada bypass.
- Jumlah mentah (video/img/h1/iframe di HTML mentah), nama font, durasi/easing transisi dan animasi CSS: **BELUM TERAMATI**.
- §8A di bawah memakai nilai "(teramati)" dari observasi browser di mana ada; sel tanpa observasi ditulis "tidak tercatat"/BELUM TERAMATI (aturan Moy 28 Nov 2026 00:15 WIB).

## §8A — Durasi & Easing Animasi
| # | Elemen | Durasi | Easing | Status |
|---|--------|--------|--------|--------|
| 1 | Video (0 video di semua halaman) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 2 | Gambar (1 gambar decoded di homepage) | 1 gambar decoded di homepage (teramati) | tidak tercatat | Terverifikasi |
| 3 | H1 (1 H1 di homepage) | 1 H1 di homepage (teramati) | tidak tercatat | Terverifikasi |
| 4 | Iframe (0 iframe di semua halaman) | 0 iframe di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 5 | Dialog cookie "Cookie Information" di tengah, scroll terkunci | scroll terkunci oleh dialog cookie (teramati) | tidak tercatat | Terverifikasi |
| 6 | Gerakan di homepage | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
| 7 | Animasi di CSS | BELUM TERAMATI (terminal diblokir Cloudflare) | tidak tercatat | BELUM |
| 8 | Transition di CSS | BELUM TERAMATI (terminal diblokir Cloudflare) | tidak tercatat | BELUM |
| 9 | Homepage berubah antar load (H1 berbeda, grid New Arrivals hilang) | tidak tercatat (perubahan antar load, durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 10 | 1 gambar pending di /pricing saat sampling | 1 gambar pending sekali, lalu decoded (teramati) | tidak tercatat | Terverifikasi |
§8A counts: 10 baris (8V/2B/0X); sel Durasi/Easing terisi: 3/20.
