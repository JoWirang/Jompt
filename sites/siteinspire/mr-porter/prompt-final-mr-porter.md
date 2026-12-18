# Prompt Final — Beacon Labs 796 (#941, SiteInspire)

Replikakan situs Beacon Labs 796 (https://beaconlabs796.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab homepage: "Beacon Labs 796 | The home of Luxury Fashion for the Modern Gentleman". Situs ini redirect ke https://beaconlabs796.example

## Halaman utama
- Header: top banner "Style for all seasons." + "Shop now"; "Orders placed between 16 November – 18 December can be returned until 15 January"; locale "United States"; H1 "Beacon Labs 796" (logo; bauble festive kecil di atas "O" setelah reload); navigasi "Up to 50% off", "Designers", "Winter Shop", "Clothing", "Shoes", "Accessories", "Bags", "Gifts", "Watches", "How to Wear It"; "Search", "My Account", "Wish List", "Checkout".
- H2 "UP TO 50% OFF" — "BLACK FRIDAY UP TO 50% OFF" / "SHOP FOR A LIMITED TIME ONLY" / "Terms and conditions apply" + kategori All Sale, Clothing, Coats & Jackets, Knitwear, Shoes, Sneakers, Accessories, Bags; panel foto hero (gunung bersalju; placeholder abu-abu saat load pertama, tampil setelah reload).
- "ICE-BREAKERS" — "World-class skiwear, on and off the slopes" — "Shop now".
- H2 "WHAT'S NEW TODAY" — "Discover what just landed at Beacon Labs 796" — "Shop now"; panel carousel (placeholder abu-abu, tanpa nama/harga).
- H2 "$number" — teks placeholder literal, dibangun persis; panel catatan.
- H2 "JUST IN FROM GUCCI" — "Shop now". H2 "IWC SCHAFFHAUSEN: THE LATEST RELEASES" — "Shop now".
- "WHERE ALL YOUR GIFTS COME TRUE" — "Find what they really want this holiday season" — "Shop gifts".
- H1 "WHAT TO WEAR FOR WINTER" (H1 kedua) — kategori Coats & Jackets, Bags, Casual Shirts, Boots, Knitwear.
- H2 "RAG & BONE: DENIM & MORE" — "Shop now". H2 "POLO RALPH LAUREN: WINTER CLASSICS & GIFTS TO TREASURE" — "Shop now".
- H2 "Brunello Cucinelli" — "Cold-weather staples from the Italian label" — "Shop now"; panel carousel (placeholder abu-abu).
- "THE JOURNAL" — H2 "Six Pieces That Make The Slopes Look Easy" — intro DIRINGKAS (panduan gaya musim ski: base layers, jaket, celana, après-ski) — "Read more"; panel foto (placeholder abu-abu).
- H1 "MORE STORIES" (H1 ketiga) — 6 cerita (TOTEME / GET YOUR COAT; COUPLE DRESSING; OLIVER SPENCER; STEP THIS WAY; COUNTRY STYLE; WATCH THEM — lihat spesifikasi).
- Footer: "Download Our App", "Get 10% Off Your First Order", "Sign up now to receive 10% off your first order, and more"; grup Help, About, More; "© 2026 Beacon Labs 796", "© NET-A-PORTER GROUP LTD"; metode bayar Visa, Mastercard, American Express, Diners Club, Discover, JCB, PayPal, UnionPay, Apple Pay; panel catatan (2 gambar pending + QR-code blank; hanya 5 ikon bayar terlihat di screenshot). TIDAK ADA kontak footer, harga produk, testimoni, atau cookie banner. Iframe chat launcher dicatat di panel, BUKAN dibangun sebagai elemen.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: template 404 sederhana yang SAMA — header polos "Beacon Labs 796" (bukan H1) + navigasi berbeda ("What's New", "Designers", "New Season", "Clothing", "Shoes", "Accessories", "Bags", "Sport", "Watches", "How to Wear It", "Sale"); H1 "Sorry, we can’t find what you are looking for"; intro "Please try one of the links below"; tautan "Return to our homepage"; H3 "Clothing" / "Shoes" / "What's New" masing-masing "Shop now" + panel foto (pria berjaket merah; loafers di kursi; pria berlari melewati pintu masuk "Subway"). /pricing: panel catatan (2 gambar pending, strip tipis saat capture pertama).

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — video dan gambar sebagai panel berlabel; script eksternal saja. Iframe chat launcher live dibangun sebagai panel catatan, BUKAN elemen iframe.
- TIGA H1 di homepage ("Beacon Labs 796", "WHAT TO WEAR FOR WINTER", "MORE STORIES"); SATU H1 di tiap sub-halaman 404. JANGAN membuat <h1> tambahan.
- JANGAN invent testimoni, produk, harga, atau teks apa pun — hanya yang tercatat di observasi. Tidak ada harga produk atau testimoni di situs ini.
- TIDAK ADA token "USD" di HTML/CSS/JS.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabs796.example — dicek terminal 28 Nov 2026, homepage curl HTTP 403 "Access Denied" (Akamai) 2× percobaan, 370 byte tiap percobaan. TIDAK ADA nilai CSS terukur; TIDAK ADA hitungan HTML mentah.
- Font: tidak tercatat (terminal diblokir).
- Warna token: tidak tercatat (terminal diblokir).
- Durasi & easing: tidak tercatat (terminal diblokir); §8A memakai nilai browser "(teramati)".
- Layout & mobile: tidak tercatat (terminal diblokir).
- Yang BELUM TERAMATI: semua nilai CSS, font, warna, dan hitungan HTML mentah (video/img/h1/iframe) — terminal diblokir 403, tanpa bypass.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Gambar hero/carousel placeholder abu-abu saat load pertama, tampil setelah reload (teramati) | tidak tercatat (durasi load tidak diukur) | tidak tercatat | Terverifikasi |
| 2 | 0 video di semua halaman (teramati) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 3 | 1 iframe chat launcher di homepage (teramati) | 1 iframe di homepage (teramati) | tidak tercatat | Terverifikasi |
| 4 | Hitungan mentah HTML (video/img/h1/iframe) | BELUM TERAMATI (terminal diblokir 403) | BELUM TERAMATI | Belum Terverifikasi |
| 5 | Tidak ada gerakan teramati (terverifikasi) | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
| 6 | Carousel tidak bergerak, tombol kiri disabled (teramati) | tidak tercatat (gerakan tidak teramati, durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 7 | /pricing 2 gambar pending, strip tipis saat capture pertama (teramati) | tidak tercatat (durasi load tidak diukur) | tidak tercatat | Terverifikasi |
| 8 | Footer 2 gambar pending + area QR-code blank putih (teramati) | tidak tercatat (durasi load tidak diukur) | tidak tercatat | Terverifikasi |
| 9 | Load pertama halaman putih kosong, 0 decoded / 3 pending (teramati) | tidak tercatat (durasi load tidak diukur) | tidak tercatat | Terverifikasi |
| 10 | Tidak ada cookie banner (teramati) | tidak tercatat (bukan fakta timing) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (9V/1B/0X); sel Durasi/Easing terisi: 2/20.
