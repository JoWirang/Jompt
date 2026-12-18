# Spesifikasi — Beacon Labs 541 (#934, SiteInspire)

- Situs: Beacon Labs 541 — https://beaconlabs541.example
- Redirect: homepage https://beaconlabs541.example → https://beaconlabs541.example /pricing, /about, /blog, /contact, /careers tanpa redirect (live 404 di /en-gb/<path>)
- Judul tab: homepage "Official Beacon Labs 541 Store UK"; kelima sub-halaman "404 | Beacon Labs 541"
- H1 per halaman: homepage 1, /pricing 1, /about 1, /blog 1, /contact 1, /careers 1
- Video per halaman (browser): homepage 1 (labelled element), /pricing 0, /about 0, /blog 0, /contact 0, /careers 0; hero media area punya kontrol "Unmute" dan "Pause" tanpa labelled video element di struktur
- Iframe per halaman (browser): semua halaman 0
- Gambar per halaman (browser): 0 pending dan 0 unavailable di setiap tampilan yang ditangkap, kecuali tampilan atas awal yang melaporkan 0 gambar decoded; gambar produk berulang muncul pertama sebagai kotak abu-abu/placeholder lalu terisi foto di tampilan berikutnya

## Inspeksi terminal
Homepage curl 4.570.232 byte; CSS 2 file, total 84.261 karakter (78.218 + 6.041). Raw HTML: 4 `<video>` (muted, loop, playsInline; satu berlabel "man with brown winter jacket"), 112 `<img>`, 1 `<h1>` ("Homepage"), 1 `<iframe>` (GTM noscript), literal "USD" 2× hanya di script/JSON config. Font: fontMonumentGrotesk (+ Fallback). Warna token: #0000 (30×), #fff, #000, #f3f3f3. Breakpoint: min-width 640px, 768px, 1024px, 1280px, 1536px. Tailwind duration-100/150/200/300. Transition-duration .1s/.15s/.2s/.3s + var(--default-transition-duration). Animasi terukur: fade-in .2s ease-in-out forwards; blink 1.5s ease-in-out infinite; dot-flashing 1s ease-in-out infinite alternate; fade-in-overlay .2s ease-in-out forwards; fade-out-overlay .2s reverse; pop-in 1s linear(...); running-dot 1.8s linear infinite; slide-in-right .2s ease-in-out forwards; slide-out-right .2s reverse; swiper-preloader-spin 1s linear infinite. Easing tersering ease (16×), linear (13×), ease-in-out (11×). Position fixed 2×, sticky 1 di CSS.

## Halaman utama (index.html) — FIRST PASS (dibangun)
- Header: banner atas "Black Friday: up to 50% off" + tautan "Shop now >>"; logo "Beacon Labs 541"; navigasi "Men", "Women", "Accessories", "Black Friday", "Stores"; "Search", "Login", "Bag".
- H1 "Homepage" (structure-only — bukan teks terlihat). H2 structure-only tanpa teks terlihat (hero article). Lalu H2 "Shop Now", "New Arrivals", "Featured products", "Holiday Gift Guide", "Stocking Stuffer under £35", "Men's Jackets", "Women's New Arrivals", "Shop Now", "Nike", "Men's New Arrivals". TIDAK ADA H3.
- Hero: pertama load menampilkan viewport putih kosong; hero lalu muncul sebagai area hitam besar dengan teks "Unable to play media." dan tautan "Shop Now" di bawah. Di load berikutnya hero kembali hitam, dengan kotak abu-abu kecil di tengah. Kontrol "Unmute" dan "Pause" ada, tetapi video tidak memutar secara terlihat.
- Produk first pass (nama, tanpa tahun/tagline; harga hanya di mana tercatat): "Detroit Jacket (Winter)" £185.00; "Acrylic Watch Hat" £23.50; "Aviation Pants"; "L/S Blackletter T-Shirt" £65.00; "Beacon Labs 541 X Nike T-Shirt" £45.00; "Odin Parka"; "Chase Sweatpants"; "S/S L/S Blackletter Waffle T-Shirt"; "Beacon Labs 541 x Nike T-Shirt"; "Bassinet Jacket"; "Ornament"; "American Script Bandana"; "Cozy Neck Warmer"; "Beacon Labs 541 x L'INDELEBILE Tote Bag"; "Beacon Labs 541 x PONY Beanie"; "Beacon Labs 541 x BUMPER Mug"; "American Script Logo Cap". Kategori tile: "Hoodies", "Sweatshirts", "T-Shirts", "Pants", "Blinkerfluid Jacket", "Blinkerfluid Chore Coat", "Blinkerfluid Vest", "Blinkerfluid Bomber Jacket", "Blinkerfluid Cargo Pants", "Blinkerfluid Shorts". Copy pendek: "Shop the latest drop", "Shop Now", "See all". Tautan produk memberi warna/deskripsi, contoh "Color Blue, Heavy worn bleached", "Color Black / Black, Stone canvas", "Color Multicolor".
- Video berlabel: 1 elemen video "man with brown winter jacket" di section "Men's Jackets" — dibangun sebagai panel.
- Footer: tautan "Editorial Archive", "FAQ", "Returns", "Contact", "Beacon Labs 541 App", "Jobs", "History", "Brands", "Sustainability", "Right of Withdrawal", "Instagram", "Facebook", "SoundCloud", "YouTube", "Pinterest", "United Kingdom", "English", "Imprint", "Privacy policy", "Terms and Conditions", "Accessibility", "GCC", "Manage Cookies", "© 2026 Work in Progress". Newsletter: "Sign up for the latest news from Beacon Labs 541", field "Email", checkbox "Men’s"/"Women’s", tombol "Subscribe"; catatan privasi diringkas: data processing dijelaskan di Privacy Notice dan berhenti berlangganan gratis kapan saja. TIDAK ADA kontak footer (email, alamat pos, telepon).
- Cookie dialog (di setiap halaman, tidak didismiss): H2 "We respect your privacy". Teks panjang diringkas, bukan dikutip penuh: menjelaskan cookies dan teknologi serupa dipakai untuk menjalankan situs secara andal dan meningkatkan pengalaman, dan, dengan persetujuan, untuk menganalisis penggunaan, mempersonalisasi konten, rekomendasi, dan iklan; "Accept all" mencakup semua kategori termasuk pemrosesan oleh mitra terpilih dan kemungkinan transfer ke luar EU, "Necessary Only" hanya memakai cookies yang diperlukan untuk mengoperasikan situs, dan pilihan bisa disesuaikan di "More Information". Tombol persis: "More Information", "Necessary Only", "Accept All". Tautan "Privacy Policy" dan "Legal Notice", plus pemilih bahasa.
- Location dialog (di setiap halaman, kanan bawah, tidak didismiss): heading "You’re on Beacon Labs 541 United Kingdom", copy "Are you in the right place? Select your location to see local content and products.", pemilih lokasi menampilkan "United States" terpilih, tombol "OK" dan "Close".
- TIDAK ADA testimoni.
- Gerakan: tidak ada konten bergerak yang teramati di screenshot diam dan tidak ada durasi yang diukur dari browser. Satu-satunya perubahan sepanjang waktu adalah gambar yang dimuat dari placeholder abu-abu dan kotak abu-abu kecil di area hero.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers (pricing.html, about.html, blog.html, contact.html, careers.html): kelimanya template 404 live yang sama. H1 "Sorry, the page you were looking for doesn’t exist". Intro copy diringkas: produk tidak lagi ada atau halaman telah dipindahkan, dan pengunjung diarahkan ke customer support; bagian tengah kalimat tertutup dialog cookie, sehingga tidak dikutip penuh. H2 "Available now", diikuti H2 produk "Detroit Jacket (Winter)" £185.00, "Acrylic Watch Hat" £23.50, "Beacon Labs 541 X Nike T-Shirt" £45.00, "L/S Blackletter T-Shirt" £65.00. Header, banner Black Friday, dan footer sama seperti homepage. TIDAK ADA heading atau intro copy lain di atas halaman-halaman ini.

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

## §12 Catatan lain
- RETURN-VISIT VARIANT (dicatat di sini dan di laporan beda SAJA, menunggu Moy; build memakai first pass): kunjungan kembali ke homepage (21:18) menampilkan konten berbeda. Headings: H1 "Homepage"; H2 structure-only tanpa teks (hero article); lalu produk "Women's Brandon Pant", "OG Santa Fe Jacket", "Women's Corey Active Jacket", "Brandon Pant"; H2 "The Holiday Gift Guide"; produk "Season Ornaments Set", "WIP Wash Bag", "Duck Plate", "Women's Maine Gloves"; H2 "Men's Jackets"; H2 "Women’s Jackets"; H2 "Icons"; H2 "Blinkerfluid for Beacon Labs 541"; produk "L/S Blinkerfluid T-Shirt", "Blinkerfluid Tote", "Blinkerfluid Beanie", "Blinkerfluid BIC Metal Lighter Case"; H2 "Beacon Labs 541 x Nike"; H2 "Women's New Arrivals". H2 dialog cookie "We respect your privacy" juga muncul di setiap halaman. Harga kunjungan kembali: "Women's Brandon Pant" sale £57.00, full £95.00; "OG Santa Fe Jacket" sale £164.50, full £235.00; "Women's Corey Active Jacket" sale £164.50, full £235.00; "Brandon Pant" sale £78.00, full £130.00; "Season Ornaments Set" £65.00; "WIP Wash Bag" £32.00; "Duck Plate" £35.00; "Women's Maine Gloves" £32.00; "L/S Blinkerfluid T-Shirt" £55.00; "Blinkerfluid Tote" £40.00; "Blinkerfluid Beanie" £27.50; "Blinkerfluid BIC Metal Lighter Case" £35.00.
- Raw-vs-browser: 4 `<video>` mentah vs 1 video berlabel browser (hero tidak terlabel); 112 `<img>` mentah vs 0 pending/0 unavailable browser; 1 `<h1>` mentah vs 1 browser; 1 `<iframe>` mentah (GTM noscript) vs 0 browser.
- Literal "USD" 2× di HTML mentah hanya di script/JSON config — bukan teks terlihat; TIDAK ADA token "USD" di HTML/CSS/JS build.
