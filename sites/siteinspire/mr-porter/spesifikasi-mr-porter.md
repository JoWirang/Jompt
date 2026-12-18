# Spesifikasi — Beacon Labs 796 (#941, SiteInspire)

- Situs: Beacon Labs 796 — https://beaconlabs796.example
- Redirect: https://beaconlabs796.example → https://beaconlabs796.example /pricing, /about, /blog, /contact, /careers tanpa redirect tambahan (tetap di en-us)
- Judul tab: homepage "Beacon Labs 796 | The home of Luxury Fashion for the Modern Gentleman"; kelima sub-halaman "Not Found | Designer fashion for men | Beacon Labs 796"
- H1 per halaman: homepage 3, /pricing 1, /about 1, /blog 1, /contact 1, /careers 1
- Video per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): homepage 1 (chat launcher, di footer), /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Gambar per halaman (browser): homepage 0 decoded / 3 pending saat load pertama (lalu tampil setelah reload), /pricing 1 decoded / 2 pending saat capture pertama, /about, /blog, /contact, /careers masing-masing 4 decoded / 0 pending

## Inspeksi terminal
Terminal DIBLOKIR — curl homepage mengembalikan HTTP 403 "Access Denied" (Akamai) sebanyak 2× (percobaan pertama 370 byte, retry 370 byte). Tidak ada nilai CSS terukur; tidak ada hitungan HTML mentah. §8A memakai nilai browser "(teramati)" sesuai aturan Moy.

## Halaman utama (index.html)
- Top banner: "Style for all seasons." + "Shop now"; "Orders placed between 16 November – 18 December can be returned until 15 January". Locale "United States". Header: "Search", "My Account", "Wish List", "Checkout". Navigasi: "Up to 50% off", "Designers", "Winter Shop", "Clothing", "Shoes", "Accessories", "Bags", "Gifts", "Watches", "How to Wear It". Logo membawa bauble festive kecil di atas huruf "O" setelah reload.
- H1 "Beacon Labs 796" (logo/heading); H2 "UP TO 50% OFF"; H2 "WHAT'S NEW TODAY"; H2 "$number" (teks placeholder literal — tidak ada angka terlihat di screenshot); H2 "JUST IN FROM GUCCI"; H2 "IWC SCHAFFHAUSEN: THE LATEST RELEASES"; H1 "WHAT TO WEAR FOR WINTER" (H1 kedua); H2 "RAG & BONE: DENIM & MORE"; H2 "POLO RALPH LAUREN: WINTER CLASSICS & GIFTS TO TREASURE"; H2 "Brunello Cucinelli"; H2 "Six Pieces That Make The Slopes Look Easy"; H1 "MORE STORIES" (H1 ketiga). TIDAK ADA H3 di homepage.
- Blok "BLACK FRIDAY UP TO 50% OFF" / "SHOP FOR A LIMITED TIME ONLY" / "Terms and conditions apply" + tautan kategori "All Sale", "Clothing", "Coats & Jackets", "Knitwear", "Shoes", "Sneakers", "Accessories", "Bags".
- "ICE-BREAKERS" — "World-class skiwear, on and off the slopes" — "Shop now".
- "WHAT'S NEW TODAY" — "Discover what just landed at Beacon Labs 796" — "Shop now"; tile carousel tampil sebagai placeholder abu-abu tanpa nama/harga saat load pertama.
- "JUST IN FROM GUCCI" — "Shop now". "IWC SCHAFFHAUSEN: THE LATEST RELEASES" — "Shop now".
- "WHERE ALL YOUR GIFTS COME TRUE" — "Find what they really want this holiday season" — "Shop gifts".
- "WHAT TO WEAR FOR WINTER" — kategori "Coats & Jackets", "Bags", "Casual Shirts", "Boots", "Knitwear".
- "RAG & BONE: DENIM & MORE" — "Shop now". "POLO RALPH LAUREN: WINTER CLASSICS & GIFTS TO TREASURE" — "Shop now".
- "Brunello Cucinelli" — "Cold-weather staples from the Italian label" — "Shop now"; carousel tampil sebagai placeholder abu-abu saat load pertama.
- "THE JOURNAL" — "Six Pieces That Make The Slopes Look Easy" — intro DIRINGKAS: panduan gaya musim ski (base layers, jaket, celana, après-ski) — "Read more"; gambar Journal tampil sebagai placeholder abu-abu saat load pertama.
- "MORE STORIES": "TOTEME" / "GET YOUR COAT" — "What you need to know about winter's big investment"; "COUPLE DRESSING" — "How to close the swag gap this cuffing season"; "OLIVER SPENCER" — "The designer invites us into his London studio"; "STEP THIS WAY" — "The shoes that fashion folk are wearing right now"; "COUNTRY STYLE" — "What to wear for a weekend out of town"; "WATCH THEM" — "How to buy a timepiece as a gift".
- TIDAK ADA harga persis di homepage. TIDAK ADA testimoni. TIDAK ADA cookie banner.
- Footer: "Download Our App", "Get 10% Off Your First Order", "Sign up now to receive 10% off your first order, and more"; grup Help, About, More (lihat index.html); "© 2026 Beacon Labs 796" dan "© NET-A-PORTER GROUP LTD"; metode bayar "Visa", "Mastercard", "American Express", "Diners Club", "Discover", "JCB", "PayPal", "UnionPay", "Apple Pay". TIDAK ADA kontak footer (email, alamat pos, telepon). Di footer, 2 gambar pending dan area QR-code aplikasi blank putih; di baris pembayaran hanya ikon Visa, Mastercard, American Express, Diners Club dan Discover terlihat di screenshot, meski JCB, PayPal, UnionPay dan Apple Pay juga tercantum di teks halaman.
- Gambar: load pertama membuka halaman putih kosong, lalu 0 decoded / 3 pending; sebagian besar gambar besar tetap placeholder abu-abu saat scroll pertama (hero, carousel "WHAT'S NEW TODAY" / "Brunello Cucinelli", gambar Journal), sehingga nama dan harga produk tidak terlihat di screenshot itu meski teks section ada. Setelah satu reload, bagian atas tampil: 1 decoded langsung, lalu 3 decoded saat dicek ulang — banner Black Friday gelap dan hero gunung bersalju terlihat.
- Gerakan: tidak ada autoplay, gerakan carousel, atau gerakan lain saat scroll; tombol kiri carousel tampil disabled. Durasi tidak diukur.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: kelimanya template 404 sederhana yang SAMA — header polos "Beacon Labs 796", navigasi berbeda ("What's New", "Designers", "New Season", "Clothing", "Shoes", "Accessories", "Bags", "Sport", "Watches", "How to Wear It", "Sale"), tanpa promo banner, search, akun, atau kontrol locale di atas. H1 "Sorry, we can’t find what you are looking for"; intro "Please try one of the links below"; tautan "Return to our homepage". H3 "Clothing", H3 "Shoes", H3 "What's New", masing-masing dengan "Shop now"; ketiga gambar kategori: pria berjaket merah (Clothing), sepasang loafers di kursi (Shoes), pria berlari melewati pintu masuk "Subway" (What's New). TIDAK ADA konten pricing/about/blog/contact/careers di URL mana pun. /pricing saat capture pertama: 1 decoded / 2 pending; dua gambar kategorinya tampil hanya sebagai strip tipis dengan area putih besar di bawah (lazy loading belum selesai saat itu).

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

## §12 Catatan lain
- Terminal diblokir (Akamai 403, 2× percobaan) — tidak ada nilai CSS terukur dan tidak ada hitungan HTML mentah; §8A memakai nilai browser "(teramati)".
- H2 "$number" adalah teks placeholder literal di halaman live — dibangun persis seperti terlihat.
- Ikon pembayaran di footer: hanya 5 dari 9 yang terlihat di screenshot (lihat catatan di atas); kesembilan nama tetap tercantum sebagai teks.
- TIDAK ADA harga produk, testimoni, atau kontak footer di situs ini.
