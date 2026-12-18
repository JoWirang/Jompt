# PROMPT FINAL — REPLIKA Stillwater Goods House

Bangun ulang website Stillwater Goods House (https://stillwatergoodshouse.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Harga sale + harga coret ditulis apa adanya ("$" saja — kode mata uang tiga huruf TIDAK boleh muncul di build). Jangan ubah angka/harga/tanggal. Jangan invent isi /collections/sale. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Jangan ubah model interaksi. Foto/gambar berhak cipta diganti placeholder yang paling mirip dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Stillwater Goods House

- URL: https://stillwatergoodshouse.example
- Jenis situs: toko online / e-commerce (fashion wanita — gaun sequin dan pesta, atasan, outerwear, sepatu, bridal)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Stillwater Goods House (RETROFÊTE)
- URL: https://stillwatergoodshouse.example
- Jenis situs: toko online / e-commerce (toko e-commerce fashion wanita yang menjual gaun sequin dan pesta, atasan, outerwear, sepatu, dan bridal)
- Tanggal observasi: 26 Nov 2026 — observasi visual live desktop oleh Agot sendiri via browser
- Judul halaman: "Black Friday Sale Is On | Stillwater Goods House"

## §2. PETA SITUS

Situs BANYAK HALAMAN: homepage + halaman produk + /pages/about-new + /pages/contact + /pages/careers + /blogs/editorial; halaman 404 bermerek untuk /pricing/, /about/, /blog/, /careers/; halaman 404 server polos untuk /contact/.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Thalia Dress | /products/thalia-dress-mtprd | Carousel "DRESSES ON SALE" |
| About | /pages/about-new | Footer "ABOUT" |
| Contact | /pages/contact | Footer "CONTACT" |
| Careers | /pages/careers | Footer "CAREERS" |
| Blog / Editorial | /blogs/editorial?view=welcome-to-the-party | Footer "BLOG: THE GUEST LIST" |
| Sale collection | /collections/sale | Header "BLACK FRIDAY SALE" (href terverifikasi; halaman tidak dibuka) |
| Pricing | /pricing | 404 bermerek ("404 Not Found – Stillwater Goods House", H1 "WE COULDN'T CONNECT THE DOTS", tombol "SHOP NEW ARRIVALS"); padanan live terdekat: konten sale homepage dan /collections/sale |
| About | /about | 404 bermerek yang sama |
| Blog | /blog | 404 bermerek yang sama |
| Contact | /contact | 404 server polos ("Something went wrong.", "What happened?", "404 Not Found", "What can I do?", "Return to the previous page."); padanan live: /pages/contact |
| Careers | /careers | 404 bermerek yang sama; padanan live: /pages/careers |

Catatan peta situs:

- Header/nav: "SEARCH", "WISHLIST 0", "Account", "CART"; "NEW", "SHOP", "DRESSES", "SHOES", "HOLIDAY COLLECTION", "BRIDAL", "BLACK FRIDAY SALE".
- Pemilih negara: "United States ($)" — di situs asli tertulis dengan kode mata uang tiga huruf setelah "$"; di replika ditulis "$" saja.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #0A0A0A | Latar hero sale, teks utama |
| Putih | #FFFFFF | Latar utama |
| Emas | #C9A227 | Aksen |
| Abu-abu | #6E6E6E | Teks sekunder |

## §4. TIPOGRAFI

- Font serif untuk judul besar (teramati).
- Font sans-serif untuk teks tubuh dan nav (teramati).
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Header: "SEARCH", "WISHLIST 0", "Account", "CART"; "NEW", "SHOP", "DRESSES", "SHOES", "HOLIDAY COLLECTION", "BRIDAL", "BLACK FRIDAY SALE".
- Hero: H1 "BLACK FRIDAY SALE"; subtext "Starting at 30% off"; tombol "SHOP NOW".
- Footer: "WELCOME TO THE PARTY", "Visit Our Store", "SoHo", "99 Spring St New York NY 10012"; "HELP" — "SHIPPING", "RETURNS", "CONTACT", "MY ACCOUNT", "FAQ", "SIZE GUIDE", "STORE LOCATOR", "GIFT CARD"; "COMPANY" — "AI STYLIST", "FALL WINTER 2026", "ABOUT", "CONTACT", "BOOK A STYLING APPOINTMENT", "BRIDAL SERVICES", "PRIVACY POLICY", "YOUR PRIVACY CHOICES", "TERMS & CONDITIONS", "CAREERS", "ACCESSIBILITY"; "SOCIAL" — "INSTAGRAM", "FACEBOOK", "TIKTOK", "PINTEREST", "YOUTUBE", "LOYALTY PROGRAM", "BLOG: THE GUEST LIST"; "Get the RETROFÊTE app"; pemilih negara "United States ($)".

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://stillwatergoodshouse.example):

1. Header — lihat §5.
2. Hero — H1 "BLACK FRIDAY SALE"; "Starting at 30% off"; tombol "SHOP NOW".
3. Pill kategori — "SHOP ALL SALE", "SALE DRESSES", "SALE TOPS", "SALE BOTTOMS", "SALE OUTERWEAR", "SALE ACCESSORIES".
4. Carousel "DRESSES ON SALE" — "Thalia Dress", "$448", "$648"; "Gilana Lace Dress", "$438", "$598"; "Orlina Dress", "$286", "$648"; "Fenella Dress", "$178", "$698"; "Regina Dress", "$142", "$595".
5. Tiga tile — "TOPS STARTING AT $100", "DRESSES STARTING AT $200", "OUTERWEAR STARTING AT $500", masing-masing "SHOP NOW".
6. Newsletter — "Subscribe to Our Newsletter" — tawaran diringkas sebagai diskon 10% pembelian pertama plus update new-arrival.
7. Footer — lihat §5.

Thalia Dress (/products/thalia-dress-mtprd): H1 "THALIA DRESS"; harga "$648"; merek "Retrofête"; "Buy now, pay later with", "Shop Pay", "Afterpay", "Klarna"; ukuran "XXS", "XS", "S", "M", "L", "XL", "XXL"; "Size Guide", "Find My Size", "ADD TO CART", "VIRTUALLY TRY IT ON", "FREE 2-DAY SHIPPING ON DOMESTIC ORDERS OVER $250" (di situs asli tertulis dengan kode mata uang tiga huruf setelah "$250"; di replika ditulis "$250" saja); "Color: Metallic Peridot", warna lain "Port", "Purple/Gold", "Honey Gold", "Sarcelle", "Black"; "Description" diringkas sebagai gaun halter-neck elegan dengan slit tinggi untuk pakaian formal/event; "95% Polyester, 5% Spandex", "Hand Wash Only", "Made in China", "Style No.R-SS25-11483-17"; "COMPLETE THE LOOK", "NAOMI SANDAL", "$398"; "Explore More", "SIMILAR STYLES".

About (/pages/about-new): H1 "ABOUT Stillwater Goods House"; subtext diringkas sebagai label New York yang memadukan vintage dan party glamour; heading "MEET THE FOUNDERS"; form newsletter saja, "Enter Your Email Address", "SUBSCRIBE".

Blog (/blogs/editorial?view=welcome-to-the-party): heading "THE GUEST LIST" (ditampilkan sebagai H2; tidak ada H1 yang tercantum); subtext diringkas sebagai panduan insider tren Retrofête dan destinasi night-out; artikel termasuk "BEST LITTLE BLACK DRESSES FOR HOLIDAY PARTIES & NEW YEAR'S EVE 2026 | RETROFÊTE"; form newsletter saja. Holiday Collection: "REGENT BLOUSE" "$428", "VELVET HOT PANT" "$398", "CORNELIA HEEL" "$498", "HASLI SILK CHIFFON TOP" "$478".

Contact (/pages/contact): H1 "CONTACT"; subtext "LIVE CHAT", "We are available to chat during our hours of operation!", "Let's Chat"; form "NAME *", "EMAIL *", "CHOOSE A REQUEST *", "Please select", "Customer Service", "Styling Request", "Wholesale Inquiry", "PR", "MESSAGE *", "SUBMIT"; "Hours of Operations", "Mon - Fri", "10:00AM - 5:00PM", "917-338-4790", "646-846-5481", "hello@stillwatergoodshouse.example".

Careers (/pages/careers): H1 "CAREERS"; H2 "JOIN THE TEAM AT Stillwater Goods House"; subtext diringkas sebagai budaya work-hard, play-hard yang mencari orang termotivasi di New York dan Los Angeles; "OPEN POSITIONS" termasuk "Art Director", "Digital Marketing Intern", "Social Media Intern", "Director, Product Development & Costing", "Senior Apparel Designer, Resort & Swim", "Technical Design Intern", "Technical Designer - Seroya", "eCommerce Internship", "Public Relations (PR) Internship", "Wholesale Showroom Internship", semuanya "Location:New York, New York"; tidak ada field form aplikasi yang terlihat di konten yang dilihat, hanya form newsletter.

Halaman 404 bermerek: H1 "WE COULDN'T CONNECT THE DOTS"; tombol "SHOP NEW ARRIVALS"; tidak ada teks 404 lain yang ditampilkan.
Halaman 404 server polos (/contact): "Something went wrong.", "What happened?", "404 Not Found", "What can I do?", "Return to the previous page."

## §7. PER SECTION

- Hero: H1 "BLACK FRIDAY SALE"; "Starting at 30% off"; tombol "SHOP NOW".
- Pill kategori: "SHOP ALL SALE", "SALE DRESSES", "SALE TOPS", "SALE BOTTOMS", "SALE OUTERWEAR", "SALE ACCESSORIES".
- Carousel "DRESSES ON SALE": "Thalia Dress" "$448" / "$648"; "Gilana Lace Dress" "$438" / "$598"; "Orlina Dress" "$286" / "$648"; "Fenella Dress" "$178" / "$698"; "Regina Dress" "$142" / "$595".
- Tiga tile: "TOPS STARTING AT $100", "DRESSES STARTING AT $200", "OUTERWEAR STARTING AT $500", masing-masing "SHOP NOW".
- Newsletter: "Subscribe to Our Newsletter"; diskon 10% pembelian pertama plus update new-arrival; "Enter Your Email Address", "* required field", "SUBSCRIBE".
- Harga: tidak ada plan atau tarif langganan yang terlihat. Angka uang yang terlihat, seperti ditampilkan ("$" saja): sale homepage — "Starting at 30% off", "Thalia Dress" "$448" / "$648", "Gilana Lace Dress" "$438" / "$598", "Orlina Dress" "$286" / "$648", "Fenella Dress" "$178" / "$698", "Regina Dress" "$142" / "$595", "TOPS STARTING AT $100", "DRESSES STARTING AT $200", "OUTERWEAR STARTING AT $500", newsletter "10% off your first purchase"; halaman produk — "Thalia Dress" "$648", "FREE 2-DAY SHIPPING ON DOMESTIC ORDERS OVER $250" (aslinya dengan kode mata uang tiga huruf setelah "$250"), "NAOMI SANDAL" "$398"; blog Holiday Collection — "REGENT BLOUSE" "$428", "VELVET HOT PANT" "$398", "CORNELIA HEEL" "$498", "HASLI SILK CHIFFON TOP" "$478". Pemilih mata uang menampilkan "United States ($)" (aslinya dengan kode mata uang tiga huruf). CATATAN: agen katalog toko membaca harga list yang sama (Thalia $648, Gilana $598, Orlina $286 dari $648, Fenella $178 dari $698, Regina $142 dari $595) — cocok dengan harga sale/list di halaman live; halaman live yang menang bila ada selisih.
- Loader: tidak ada loader atau preloader yang terlihat di load awal maupun di kedua reload homepage. Durasi: tidak tercatat.
- Video: tidak ada video, video embedded, autoplay, video player, atau durasi video yang terlihat di homepage, halaman 404, About, Contact, Careers, blog, atau halaman produk Thalia.
- Cookie banner / pop-up / modal / form: bar cookie terlihat di kiri bawah di setiap halaman, tidak diklik. Teks: "This website uses cookies to give you the best experience and for personalized advertising. By clicking accept, you consent to our use of cookies. We may also share information about your use of our site with our partners, including Google, for advertising and analytics purposes." Tombol: "Preferences", "Reject", "Accept"; link: "Privacy Policy". Tidak ada pop-up atau modal lain yang terlihat. Form yang terlihat, tidak ada yang diisi atau dikirim: newsletter — "Enter Your Email Address", "* required field", "SUBSCRIBE"; form kontak seperti tercantum di §6; pemilih ukuran dan warna produk; field pencarian "Search products".

## §8. KOMPONEN & INTERAKSI

- Carousel "DRESSES ON SALE" dengan "Previous slide" / "Next slide".
- Thumbnail dan galeri gambar produk dengan "Previous slide" / "Next slide".
- Slide gambar Careers.
- Carousel produk blog "Holiday Collection" dengan "Previous slide" / "Next slide".
- Bar cookie di kiri bawah di setiap halaman (tidak diklik).
- Pemilih ukuran dan warna produk (terlihat tetapi tidak diuji).
- Tidak ada autoplay, marquee, counter, efek typing, atau gerakan scroll-reveal yang berbeda yang teramati.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Carousel "DRESSES ON SALE" | Klik | Carousel "DRESSES ON SALE" dengan "Previous slide" / "Next slide" | tidak tercatat | V |
| 2 | Galeri gambar produk (thumbnail + "Previous slide" / "Next slide") | Klik | Thumbnail dan galeri gambar produk dengan "Previous slide" / "Next slide" | tidak tercatat | V |
| 3 | Slide gambar Careers | Page load | Slide gambar di halaman Careers | tidak tercatat | V |
| 4 | Carousel produk blog "Holiday Collection" | Klik | Carousel produk blog "Holiday Collection" dengan "Previous slide" / "Next slide" | tidak tercatat | V |
| 5 | Scroll halaman | Scroll | Halaman scrolling antar section | tidak tercatat | V |
| 6 | Koleksi /collections/sale | Klik | Halaman koleksi tidak dibuka/diuji | tidak tercatat | B |
| 7 | Tombol cookie "Preferences", "Reject", "Accept" | Klik | Tombol cookie tidak diklik/diuji | tidak tercatat | B |
| 8 | Pencarian | Klik | Pencarian tidak diuji | tidak tercatat | B |
| 9 | Wishlist, akun, keranjang, sign-in, checkout, pembelian | Klik | Wishlist, akun, keranjang, sign-in, checkout, dan pembelian tidak diuji | tidak tercatat | B |
| 10 | Pengiriman form newsletter | Klik | Form newsletter tidak diisi/dikirim | tidak tercatat | B |
| 11 | Pengiriman form kontak | Klik | Form kontak tidak diisi/dikirim | tidak tercatat | B |
| 12 | "SHOP NOW" dan link produk selain Thalia | Klik | Tombol dan link tidak diklik/diuji | tidak tercatat | B |
| 13 | Efek hover | Hover | Efek hover tidak terverifikasi | 300ms cubic-bezier(.42,0,.58,1) (transisi umum) | B |
| 14 | Timing scroll-reveal | Scroll | Timing scroll-reveal tidak terverifikasi | tidak tercatat | B |
| 15 | Autoplay carousel | Page load | Autoplay carousel tidak terverifikasi | tidak tercatat | B |
| 16 | Form aplikasi Careers | Klik | Form aplikasi Careers yang disebutkan di teks di bawah "OPEN POSITIONS" tidak diuji | tidak tercatat | B |
| 17 | Link footer selain About, Contact, Careers, Blog | Klik | Link footer lain tidak dibuka/diuji | tidak tercatat | B |
| 18 | Opsi pemilih negara/region | Klik | Opsi pemilih negara/region tidak diuji | tidak tercatat | B |
| 19 | Harga katalog untuk "Zoa Dress", "Katie Dress", "Vinicia Dress", "Julia Dress" | Page load | Harga katalog tidak terverifikasi secara visual | tidak tercatat | B |
| 20 | Pemilih ukuran dan warna produk | Klik | Pemilih ukuran dan warna terlihat tetapi tidak diuji | tidak tercatat | B |
| 21 | "VIRTUALLY TRY IT ON" | Klik | Fitur tidak diklik/diuji | tidak tercatat | B |
| 22 | "ADD TO CART" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 23 | Layout mobile | Resize | Layout tidak terverifikasi | tidak tercatat | B |
| 24 | Loader / preloader | Page load | TIDAK ADA loader atau preloader yang terlihat di load awal maupun di kedua reload homepage | tidak tercatat | X |
| 25 | Video | Page load | TIDAK ADA video, video embedded, autoplay, video player, atau durasi video yang terlihat di homepage, halaman 404, About, Contact, Careers, blog, atau halaman produk Thalia | tidak tercatat | X |
| 26 | Pop-up (selain bar cookie) | Page load | TIDAK ADA pop-up lain yang terlihat | tidak tercatat | X |
| 27 | Modal | Page load | TIDAK ADA modal yang terlihat | tidak tercatat | X |
| 28 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 29 | Counter animasi | Scroll | TIDAK ADA counter animasi yang terverifikasi | tidak tercatat | X |
| 30 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |

Documented: 5 movement(s). Not observed: 25 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://stillwatergoodshouse.example — dicek terminal 27 Nov 2026, homepage 831.695 byte, CSS 8 file, total 245.119 karakter (6 file tema Shopify 240.506 + typekit 1.931 + Karla Google Fonts 2.682). CSS aplikasi pihak ketiga (Swym wishlist, portable-wallets, Global-E) tidak dihitung.
- Font: operetta-18 (serif display), Karla (body), Silk (heading h1–h6), AktivGrotesk-Thin, DM Mono, Manrope. woff2: inter_n4/n6 (preload).
- Warna token: #000, #fff, #222, aksen pink #f4359f, merah sale #c40c21.
- Prompt box / elemen utama: H1 "BLACK FRIDAY SALE" — .heroNew__title, font Silk (aturan h1), 2em; spinner hero 1s linear infinite (heroNewSpin).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  |---|---|---|---|
  | Hover tautan/tombol (umum) | 300ms | cubic-bezier(.42,0,.58,1) | main.css (53×) |
  | Spinner hero (heroNewSpin) | 1s | linear infinite | Hero-New.css |
  | Menu mobile (.mobile__slider) | 100ms (masuk) / 1000ms (aktif) | ease-in-out (opacity) | main.css |
  | Lebar drawer/filter | 500ms | ease-in-out | main.css |
- Layout & mobile: container .main__container max-width 1240px; breakpoint max-width 1024/767/599px, min-width 768/1025/1320/1380px; radius tersering 50% lalu 8px; `prefers-reduced-motion`: tidak ada di CSS yang terambil.
- Yang BELUM TERAMATI: durasi slide carousel "DRESSES ON SALE", galeri produk, dan carousel blog (Swiper — durasi diatur JS, tidak ada di CSS; wrapper hanya transition-property:transform tanpa durasi); durasi autoplay carousel (tidak ada di CSS); durasi scroll-reveal (tidak ada aturan reveal terpetakan); durasi bar cookie (CSS ConsentMo tidak ada di homepage); video tidak ada — 0 elemen `<video>` asli di HTML mentah (satu-satunya kemunculan kata "video" ada di dalam kode JS carousel; konsisten dengan observasi).

## §9. ALUR

- Belanja sale: homepage → pill kategori / carousel "DRESSES ON SALE" → halaman produk (mis. Thalia Dress) → pilih ukuran/warna → "ADD TO CART" → checkout (tidak diuji).
- Menghubungi: footer "CONTACT" → /pages/contact → isi "NAME *", "EMAIL *", "CHOOSE A REQUEST *", "MESSAGE *" → "SUBMIT" (tidak diisi).
- Newsletter: "Enter Your Email Address" → "SUBSCRIBE" (tidak diisi).
- Melamar kerja: footer "CAREERS" → /pages/careers → "OPEN POSITIONS" (form aplikasi tidak terlihat).

## §10. RESPONSIF

- Hanya diamati di desktop. Layout mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada plan atau tarif langganan; tidak ada loader; tidak ada video; tidak ada pop-up (selain bar cookie) atau modal; tidak ada autoplay, marquee, counter, atau efek typing yang teramati.

## §12. YANG BELUM PASTI

- https://stillwatergoodshouse.example tombol cookie "Preferences", "Reject", "Accept"; pencarian, wishlist, akun, keranjang, sign-in, checkout, dan pembelian apa pun; pengiriman form newsletter atau kontak; "SHOP NOW" dan link produk selain Thalia; efek hover, timing scroll-reveal, dan autoplay carousel; form aplikasi Careers yang disebutkan di teksnya di bawah "OPEN POSITIONS"; link footer selain About, Contact, Careers, dan Blog; opsi pemilih negara/region; harga katalog agen Poppy untuk "Zoa Dress", "Katie Dress", "Vinicia Dress", dan "Julia Dress", yang tidak terverifikasi secara visual.
- CATATAN REPLIKA: ini situs sale Black Friday — harga sale + harga coret ditulis apa adanya ("$" saja, kode mata uang tiga huruf TIDAK ditulis di build — "OVER $250" ditulis "$250" saja dan pemilih negara ditulis "United States ($)" saja). /contact 404-nya halaman server polos (berbeda dari 404 bermerek) — replika keduanya. Halaman koleksi /collections/sale tidak dibuka — JANGAN invent isinya, catat belum terverifikasi. Tombol cookie di replika menutup bar — perilaku ini tidak terverifikasi di situs asli.
