# Prompt Final — Beacon Labs 541 (#934, SiteInspire)

Replikakan situs Beacon Labs 541 (https://beaconlabs541.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab homepage: "Official Beacon Labs 541 Store UK".

## Halaman utama — FIRST PASS (dibangun)
- Header: banner atas "Black Friday: up to 50% off" + tautan "Shop now >>"; logo "Beacon Labs 541"; navigasi Men, Women, Accessories, Black Friday, Stores; Search, Login, Bag.
- H1 "Homepage" (structure-only — bukan teks terlihat). H2 structure-only tanpa teks (hero article). Lalu H2 "Shop Now", "New Arrivals", "Featured products", "Holiday Gift Guide", "Stocking Stuffer under £35", "Men's Jackets", "Women's New Arrivals", "Shop Now", "Nike", "Men's New Arrivals". TIDAK ADA H3.
- Hero: panel hitam "Unable to play media." + tautan "Shop Now"; kontrol "Unmute"/"Pause" dicatat; video tidak memutar secara terlihat.
- Produk first pass (lihat spesifikasi untuk daftar lengkap dan harga yang tercatat): Detroit Jacket (Winter) £185.00; Acrylic Watch Hat £23.50; Aviation Pants; L/S Blackletter T-Shirt £65.00; Beacon Labs 541 X Nike T-Shirt £45.00; Odin Parka; Chase Sweatpants; S/S L/S Blackletter Waffle T-Shirt; Beacon Labs 541 x Nike T-Shirt; Bassinet Jacket; Ornament; American Script Bandana; Cozy Neck Warmer; Beacon Labs 541 x L'INDELEBILE Tote Bag; Beacon Labs 541 x PONY Beanie; Beacon Labs 541 x BUMPER Mug; American Script Logo Cap. Kategori tile: Hoodies, Sweatshirts, T-Shirts, Pants, Blinkerfluid Jacket, Blinkerfluid Chore Coat, Blinkerfluid Vest, Blinkerfluid Bomber Jacket, Blinkerfluid Cargo Pants, Blinkerfluid Shorts. Copy pendek: "Shop the latest drop", "Shop Now", "See all".
- Video berlabel "man with brown winter jacket" di section "Men's Jackets" — panel.
- Footer: tautan (lihat spesifikasi); newsletter "Sign up for the latest news from Beacon Labs 541", field "Email", checkbox "Men’s"/"Women’s", tombol "Subscribe"; catatan privasi diringkas. TIDAK ADA kontak footer.
- Cookie dialog (panel, di setiap halaman, tidak didismiss): H2 "We respect your privacy" + teks diringkas (lihat spesifikasi) + tombol "More Information", "Necessary Only", "Accept All" + tautan "Privacy Policy", "Legal Notice".
- Location dialog (panel, di setiap halaman, kanan bawah): H2 "You’re on Beacon Labs 541 United Kingdom" + copy + pemilih lokasi "United States" terpilih + tombol "OK", "Close".
- TIDAK ADA testimoni.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: kelimanya template 404 live yang sama. H1 "Sorry, the page you were looking for doesn’t exist". Intro diringkas (lihat spesifikasi). H2 "Available now" + 4 H2 produk dengan harga: Detroit Jacket (Winter) £185.00, Acrylic Watch Hat £23.50, Beacon Labs 541 X Nike T-Shirt £45.00, L/S Blackletter T-Shirt £65.00. Header, banner Black Friday, dan footer sama seperti homepage.

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — video dan gambar sebagai panel berlabel; script eksternal saja.
- JANGAN pernah membuat <h1> di halaman yang tidak ada H1 live-nya — H1 per halaman: semua halaman 1.
- JANGAN invent testimoni, produk, harga, atau teks apa pun — hanya yang tercatat di observasi. Tidak ada testimoni di situs ini.
- Varian kunjungan kembali (return visit) TIDAK dibangun — hanya dicatat di spesifikasi §12 + laporan beda, menunggu Moy.
- TIDAK ADA token "USD" di HTML/CSS/JS.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabs541.example — dicek terminal 28 Nov 2026, homepage 4.570.232 byte, CSS 2 file, total 84.261 karakter.
- Font: fontMonumentGrotesk (+ Fallback).
- Warna token: #0000 (30×), #fff, #000, #f3f3f3.
- Durasi & easing: Tailwind duration-100/150/200/300; transition-duration .1s/.15s/.2s/.3s + var(--default-transition-duration); fade-in .2s ease-in-out forwards; blink 1.5s ease-in-out infinite; dot-flashing 1s ease-in-out infinite alternate; fade-in-overlay .2s ease-in-out forwards; fade-out-overlay .2s reverse; pop-in 1s linear(...); running-dot 1.8s linear infinite; slide-in-right .2s ease-in-out forwards; slide-out-right .2s reverse; swiper-preloader-spin 1s linear infinite; easing tersering ease (16×), linear (13×), ease-in-out (11×); position fixed 2×, sticky 1.
- Layout & mobile: breakpoint min-width 640px, 768px, 1024px, 1280px, 1536px.
- Raw HTML: 4 `<video>` (muted, loop, playsInline; satu berlabel "man with brown winter jacket"), 112 `<img>`, 1 `<h1>` ("Homepage"), 1 `<iframe>` (GTM noscript); literal "USD" 2× hanya di script/JSON config — bukan teks terlihat.
- Yang BELUM TERAMATI: tidak ada.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video hero gagal ("Unable to play media.", area hitam) | video hero gagal, "Unable to play media." | tidak tercatat | Terverifikasi |
| 2 | 1 video berlabel "man with brown winter jacket" | 1 video berlabel di Men's Jackets (teramati) | tidak tercatat | Terverifikasi |
| 3 | 0 video di halaman 404 (browser) | 0 video di halaman 404 (teramati) | tidak tercatat | Terverifikasi |
| 4 | 0 iframe di semua halaman (browser) | 0 iframe di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 5 | 4 <video> di HTML mentah | 4 <video> di HTML mentah | tidak tercatat | Terverifikasi |
| 6 | 112 <img> di HTML mentah | 112 <img> di HTML mentah | tidak tercatat | Terverifikasi |
| 7 | 1 <h1> di HTML mentah | 1 <h1> di HTML mentah | tidak tercatat | Terverifikasi |
| 8 | 1 <iframe> di HTML mentah | 1 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 9 | Animasi fade-in (CSS) | 0.2 detik (terukur di CSS) | ease-in-out (terukur di CSS) | Terverifikasi |
| 10 | Animasi swiper-preloader-spin (CSS) | 1 detik (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 8/20.
