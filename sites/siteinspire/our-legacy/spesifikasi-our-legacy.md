# Spesifikasi — Kestrel Works 29 (#932, SiteInspire)

- Situs: Kestrel Works 29 — https://kestrelworks29.example
- Redirect: homepage https://kestrelworks29.example → https://kestrelworks29.example /pricing tanpa redirect (live 404); /about → https://kestrelworks29.example /blog tanpa redirect (live 404); /contact tanpa redirect (live); /careers tanpa redirect (live)
- Judul tab: homepage "Kestrel Works 29 - Official Online Shop"; /pricing dan /blog "Kestrel Works 29 - 404"; /about "Kestrel Works 29 - Info"; /contact "Kestrel Works 29 - Contact"; /careers "Kestrel Works 29 - Career entry"
- H1 per halaman: homepage 4, /pricing 1, /about 2, /blog 1, /contact 2, /careers 3
- Video per halaman (browser): semua halaman 0
- Iframe per halaman (browser): semua halaman 0
- Gambar per halaman (browser): homepage 2 decoded di atas, 3 lalu 2 saat scroll, 1 di footer, 0 pending, 0 unavailable; /pricing, /blog, /contact 0 gambar; /about dan /careers 2 decoded, 0 pending, 0 unavailable

## Inspeksi terminal
Homepage curl 62.668 byte; CSS 1 file, total 17.420 karakter (97e6b88f44ea8561.css). Raw HTML: 0 `<video>`, 5 `<img>`, 4 `<h1>` ("MENS", "WOMENS", "STORE", "WORK SHOP"), 1 `<iframe>` (GTM noscript, hidden, height/width 0), literal "USD" 0×. Font: Neue Haas Unica, Arial, sans-serif. Warna tersering: #fff, #ccc, #999, #555, #888, #121110, #000. TIDAK ADA aturan transition, animation, atau @kestrelworks29 di CSS yang dicek — tidak ada durasi/easing yang terukur di CSS. Position fixed 2×, sticky 0 di CSS. Breakpoint: max-width 500px, max-width 1279px, min-width 1280px.

## Halaman utama (index.html)
- Header: kontrol icon-only dengan label aksesibel "SKIP TO CONTENT", "Open main menu", "Toggle search", "Open market menu", "Open login dialog", "Open cart menu"; keranjang "0". Wordmark besar "Kestrel Works 29" di atas (teks visual/logo, bukan heading).
- Empat tile full-width, satu-satunya body copy homepage: H1 "MENS" / H2 "New Arrivals"; H1 "WOMENS" / H2 "New Arrivals"; H1 "STORE" / H2 "Locations"; H1 "WORK SHOP" / H2 "Sport Fall 26".
- TIDAK ADA paragraf, strapline, atau copy pengantar lain di homepage. TIDAK ADA nama produk atau harga di homepage.
- Footer: tautan "Contact", "Shipping & Return", "FAQ", "Careers", "Terms & Conditions", "Privacy Policy", "Cookie Policy", "Cookie Settings", tombol "Newsletter", di atas wordmark "Kestrel Works 29" yang sangat besar dan terpotong. TIDAK ADA kontak di footer (email, alamat pos, telepon).
- Cookie banner: teks persis "We use cookies to give you the best user experience. By using our website you agree to our terms." Tombol/tautan: "Cookie Settings", "ACCEPT", "Decline". Banner ada di homepage dan setiap sub-halaman, tidak didismiss; tetap menutupi strip bawah setiap halaman.
- Gerakan: tidak ada video autoplay, carousel, atau gerakan animasi yang teramati; durasi tidak diukur dari browser. Tile homepage dan bagian atas sub-halaman adalah foto diam; satu-satunya elemen tetap yang dicatat saat scroll adalah cookie banner yang tetap di bawah viewport.

## Sub-halaman
- /pricing (pricing.html): live 404. H1 "404"; H2 "Page not found"; tautan "Return to homepage". Tanpa intro, produk, atau harga.
- /about (about.html): live di /info. H1 "INFO", lalu H1 "EXPLORE MORE". Intro empat paragraf diringkas dalam observasi (bukan dikutip penuh): menyajikan Kestrel Works 29 sebagai merek fashion independen berbasis di Stockholm, didirikan tahun 2005 oleh tiga pendiri; fokus pada kain custom, craftsmanship, wearability, dan detail kecil, serta ready-to-wear pria dan wanita, sepatu, dan aksesori; menempatkannya di antara yang familiar dan yang tidak biasa, dengan penekanan pada ekspresi halus dan umur panjang. Di kaki tampilan atas, di bawah "EXPLORE MORE": "ARCADE T-SHIRT" — 300 US dollar (situs menampilkan literal "USD"; lihat §12).
- /blog (blog.html): live 404, bentuk sama seperti /pricing: H1 "404"; H2 "Page not found"; tautan "Return to homepage". Tanpa intro, produk, atau harga.
- /contact (contact.html): live. H1 "CONTACT", lalu H1 "EXPLORE MORE". Copy persis: "Web Shop" — hello@kestrelworks29.example; "Web Return Address" — "FAO Kestrel Works 29 c/o Korallen AB Ålandsgatan 10 50441 Borås Sweden"; "Register a return here"; "Headoffice" — "Kestrel Works 29 Östermalmsgatan 26A 114 26 Stockholm Sweden"; "Press" — hello@kestrelworks29.example; tautan "Kestrel Works 29 Tokyo". TIDAK ADA nomor telepon. Di kaki tampilan atas, di bawah "EXPLORE MORE": "CYPHER LOAFER" — 550 US dollar (situs menampilkan literal "USD"; lihat §12).
- /careers (careers.html): live. H1 "OPEN ROLES" (ditampilkan dua kali, sekali per lokasi), H2 "Stockholm", H2 "London", lalu H1 "EXPLORE MORE". Peran persis: Stockholm — "Sales Advisor", "Merchandiser", "Digital Designer", "Retail Planning Analyst", "Operations Manager", "Customer Service"; London — "Sales Advisor", "Merchandiser", "Press & Communications Assistant", "E-Commerce Merchandiser", "Sales Advisor (Outlet)", "Area Manager (Outlet)", "Customer Service", "Sales Advisor (Outlet)". TIDAK ADA paragraf intro di atas. Di kaki tampilan atas, di bawah "EXPLORE MORE": "MARY JANE SLIP IN" — 590 US dollar (situs menampilkan literal "USD"; lihat §12).

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Cookie banner tetap di bawah viewport saat scroll | cookie banner tetap di bawah viewport (teramati) | tidak tercatat | Terverifikasi |
| 2 | 0 video di semua halaman (browser) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 3 | 0 iframe di semua halaman (browser) | 0 iframe di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 4 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | tidak tercatat | Terverifikasi |
| 5 | 5 <img> di HTML mentah | 5 <img> di HTML mentah | tidak tercatat | Terverifikasi |
| 6 | 4 <h1> di HTML mentah | 4 <h1> di HTML mentah | tidak tercatat | Terverifikasi |
| 7 | 1 <iframe> di HTML mentah | 1 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 8 | Tanpa aturan transition di CSS | tanpa aturan transition di CSS | tidak tercatat | Terverifikasi |
| 9 | Tanpa @kestrelworks29 di CSS | tidak ada @kestrelworks29 di CSS | tidak tercatat | Terverifikasi |
| 10 | Tidak ada gerakan/animasi teramati | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 6/20.

## §12 Catatan lain
- Harga "EXPLORE MORE" ditampilkan situs dengan literal "USD" ("300 USD", "550 USD", "590 USD") — per keputusan Jo, build menulisnya deskriptif sebagai "US dollar"; literal dicatat di sini dan di laporan beda saja. TIDAK ADA token "USD" di HTML/CSS/JS build.
- Raw-vs-browser: 0 `<video>` mentah vs 0 browser; 5 `<img>` mentah vs 2 decoded browser di atas; 4 `<h1>` mentah vs 4 browser; 1 `<iframe>` mentah (GTM noscript, hidden) vs 0 browser.
