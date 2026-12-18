# SPESIFIKASI REPLIKA — Kopi Senja 14

- URL: https://kopisenja14.example (termbuat sebagai https://kopisenja14.example)
- JENIS SITUS: Toko online / e-commerce (menswear premium Inggris)
- Tanggal observasi: 27 Nov 2026 (09:29–09:36 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Kopi Senja 14
- URL: https://kopisenja14.example — redirect ke https://kopisenja14.example (www + trailing slash)
- Judul tab homepage: "Kopi Senja 14™ Official Site | Premium British Menswear"
- Bahasa / locale: Inggris, "EN", dengan "UK (£)" dan bendera Union Jack di header dan footer.
- Jenis: e-commerce menswear premium Inggris (mens, kids, sportswear).

## §2. PETA SITUS

- Banyak halaman.
- / (homepage) — termuat.
- /pricing — REDIRECT ke homepage (tidak ada halaman pricing, tidak ada 404).
- /about — REDIRECT ke homepage (tidak ada halaman about, tidak ada 404).
- /blog — REDIRECT ke https://kopisenja14.example (halaman News asli, H1 "News").
- /contact — 404 polos ("Something went wrong." / "404 Not Found"), tanpa header/footer — terverifikasi di retry Environment 2.
- /careers — REDIRECT ke homepage (tidak ada halaman careers, tidak ada 404) — terverifikasi di retry Environment 2.
- TIDAK ADA halaman 404 bermerek yang terlihat untuk path mana pun.

## §3. DESAIN GLOBAL

- Latar: putih (#FFFFFF); hero hitam (#111111 perkiraan) dengan garis kontur putih tipis.
- Teks: hitam untuk isi; putih di atas hero hitam.
- Font: sans-serif grotesque; huruf kapital untuk heading section dan tombol.
- Layout: container lebar; grid produk.
- Semua harga dalam £ APA ADANYA (tidak dikonversi). Tidak ada mata uang lain yang tampil.

## §4. HEADER / NAVIGASI

- Pre-header banner (rotasi, 3 slide, panah "Previous slide" / "Next slide"): slide yang tampil berubah antar load — "Black Friday - NOW LIVE" (1 of 3), "The Gift Guide" (2 of 3), "Free Returns & Exchanges" (3 of 3).
- Header utama, latar putih: wordmark "Kopi Senja 14" di kiri; tautan tengah "BLACK FRIDAY", "MENS", "KIDS"; kanan kotak pencarian "What are you looking for?", "UK (£)" dengan Union Jack, "EN", dan ikon akun, live-chat, dan keranjang.
- Perilaku saat scroll: header tetap terlihat di atas viewport setelah scroll ke Daily Deals — tampak sticky / fixed. Tidak hilang, mengecil, atau berubah warna di screenshot yang terlihat.

## §5. HOMEPAGE — HERO

- TIDAK ADA heading level 1 (H1) di struktur halaman homepage; heading pertama adalah level 2.
- Teks tautan hero: "Kopi Senja 14 Black Friday 2026 - Now Live".
- Teks besar hero di screenshot: "BLACK FRIDAY" dan (sebagian tertutup dialog cookie) "40% OFF".
- TIDAK ADA subheading hero yang terbaca — baris di bawah "40% OFF" tertutup dialog cookie.
- Tombol, berurutan: "SHOP ALL", "SHOP MENS", "SHOP BIG & TALL", "SHOP KIDSWEAR", "SHOP SPORTS".
- Visual: latar hitam lebar penuh dengan garis kontur / topografi putih tipis. TIDAK ADA foto model atau produk di hero itu sendiri.

## §6. HOMEPAGE — URUTAN SECTION

1. Pre-header banner (rotasi, di atas).
2. Header (di atas).
3. Hero — "BLACK FRIDAY" / "40% OFF" (di atas).
4. "Daily Black Friday Deals - Just for you." (H2) — "A selection of our favourite products that have been discounted, curated daily. Find your perfect style at a great price." Tautan: "SHOP BLACK FRIDAY MULTIPACKS". Baris produk (carousel, "Previous slide" disabled, "Next slide" tersedia): "Cotton T-Shirt 3-Pack" ×3, lalu "Kids Cotton T-Shirt 3-Pack". Harga keempat item TIDAK terlihat.
5. Gift Guide banner — "UNWRAP THE EAGLE" / "Discover gifts worth unwrapping." Tombol: "EXPLORE NOW".
6. "Something worth unwrapping." (H2) — "Make their Christmas. Discover gifts they'll appreciate long after the festive season." Tautan: "SHOP ALL GIFTS". Tile kategori: "Underwear & Socks", "Winter Accessories", "Multipacks", "Knitwear". Tidak ada harga.
7. Winter Pending banner / area video — "WINTER PENDING" / "Cold weather. Considered." Tombol: "SHOP NOW". Elemen video tampil "Video — Unable to play media.", disabled; TIDAK ADA video bergerak yang teramati.
8. "MADE FOR THE COLD." (H2) — "Discover winter-ready outerwear, with considered designs offering warmth and protection when tempera…" [terpotong di page text]. Sembilan produk dengan warna dan harga (lihat §7).
9. "LOUNGEWEAR" (H2) dengan "SHOP NOW", lalu "KIDSWEAR" (H2) dengan "SHOP NOW" — ada di struktur halaman; gambar / copy di bawah heading TIDAK pernah masuk viewport karena scroll macet (lihat §12).
10. Newsletter / sign-up — "Get 10% off your first order" (H2) — "Sign up for member-only offers, early access and rewards." Field email "Email address" dan tombol "Sign Up"; "By signing up you confirm you have read and agree to our" + "Privacy Policy".
11. Footer (lihat §9).

## §7. HOMEPAGE — DETAIL SECTION

- Dialog cookie (muncul di tengah viewport di homepage dan setiap path yang termuat; TIDAK diklik):
  - Heading: "Your Privacy"
  - "The Kopi Senja 14 website uses cookies to help improve your browsing experience, personalise content and analyse site usage. We may also share information about how you use our site with advertising partners for marketing purposes. You can manage your options by selecting ‘Cookie Settings’ below."
  - Tautan: "Read out full cookie policy here" [sic — "Read out", bukan "Read our"]
  - Tombol: "Allow All", "Accept only necessary", "Adjust my preferences"
  - Dialog TIDAK menutupi seluruh viewport: header, tepi hero, dan halaman di bawahnya tetap terlihat di sekelilingnya. Dialog menutupi tengah hero, termasuk sebagian baris "40% OFF".
- Pop-up Black Friday (load pertama saja, TIDAK diklik):
  - "BLACK FRIDAY IS HERE!"
  - "UP TO 40% OFF EVERYTHING*"
  - "Shop now to save big on selected styles. Sign up to unlock 10% off your first order.*"
  - Field email "Enter your email address", tombol "CLAIM MY DISCOUNT", "No thanks, I don't like discounts", catatan "*Terms apply", dan kontrol tutup (X).
  - Teaser diagonal "BLACK FRIDAY?" tersisa di kiri bawah setelah pop-up tidak lagi tampil.
- MADE FOR THE COLD. (harga £ APA ADANYA):
  - Translucent Puffer Jacket — Putty — £195.00
  - Fleece Lined Softshell Jacket — Jet Black — £130.00
  - Hooded Quilted Jacket — Dark Navy — £135.00, dengan £81.00 juga tampil (harga sale di sampingnya)
  - Padded Fishtail Parka — Dark Navy — £180.00
  - Translucent Puffer Gilet — Putty — £145.00
  - Padded Water Resistant Jacket — Dark Navy — £115.00
  - Hybrid Puffer Windbreaker Jacket — Jet Black — £90.00
  - Hooded Quilted Jacket — Jet Black — £135.00, dengan £81.00 juga tampil
  - Hybrid Puffer Windbreaker Jacket — Dark Navy — £90.00
- TIDAK ADA harga lain yang terlihat di homepage. Khususnya TIDAK ADA harga untuk Cotton T-Shirt 3-Pack, Kids Cotton T-Shirt 3-Pack, atau kategori hadiah.
- Statistik: TIDAK ADA. Tidak ada statistik, jumlah, persentase (selain promo "40% OFF" dan "Get 10% off your first order"), tahun berdiri, atau jumlah pelanggan.

## §8. SUBPAGE

### /pricing — redirect ke homepage

- https://kopisenja14.example — REDIRECT ke https://kopisenja14.example judul dan konten homepage yang sama. TIDAK ADA 404, halaman pricing, atau H1 pricing.

### /about — redirect ke homepage

- https://kopisenja14.example — REDIRECT ke https://kopisenja14.example judul dan konten homepage yang sama. TIDAK ADA 404, halaman about, atau H1 about.

### /blog — redirect ke /blogs/news (halaman News asli)

- https://kopisenja14.example — REDIRECT ke https://kopisenja14.example judul "News – Kopi Senja 14". H1: "News".
- Filter: "ALL", "ABOUT US", "COLLABORATIONS", "FOOTBALL", "GOLF", "OUR COLLECTION", "WEAR IT YOUR WAY".
- Artikel halaman 1 (12 tampil): "Rio Ferdinand Foundation" (FOOTBALL, JULY 22, 2026), "James Maddison Invitational" (GOLF, JULY 22, 2026), "Heat Reactive Shell Jacket" (OUR COLLECTION, APRIL 30, 2026), "There’s Always Next Weekend" (GOLF, APRIL 29, 2026), "Curated By Wavey Garms" (COLLABORATIONS, APRIL 16, 2026), "Legacy SS26" (OUR COLLECTION, MARCH 4, 2026), "Kits For Clubs 26" (FOOTBALL, MARCH 2, 2026), "ReFramed Collection SS26" (OUR COLLECTION, FEBRUARY 24, 2026), "Kopi Senja 14 x Harry Hall" (GOLF, FEBRUARY 9, 2026), "Kopi Senja 14 x FWA" (FOOTBALL, JANUARY 12, 2026), "Kopi Senja 14 X Fly Nowhere" (COLLABORATIONS, NOVEMBER 19, 2025), "LEVELS" (COLLABORATIONS, OCTOBER 8, 2025).
- Pagination: "Page 1", "Page 2", "Page 3", "Page 4", "Next page". TIDAK ADA 404.

### /contact — 404 polos

- https://kopisenja14.example — final URL https://kopisenja14.example judul tab "404 Not Found" — 404, halaman error polos tanpa merek di latar putih, TIDAK ADA header, navigasi, footer, dialog cookie, atau pop-up. Ikon segitiga peringatan kuning di samping teks "Something went wrong."
- Isi persis: "Something went wrong." / Heading (level 3): "What happened?" / "404 Not Found" / Heading (level 3): "What can I do?" / Satu bullet / tautan: "Return to the previous page." (tidak diklik).
- TIDAK ADA H1. TIDAK ADA email, telepon, alamat, form, atau info kontak apa pun.

### /careers — redirect ke homepage

- https://kopisenja14.example — REDIRECT ke https://kopisenja14.example — TIDAK ADA halaman careers terpisah, TIDAK ADA 404, TIDAK ADA H1 careers atau daftar lowongan.

## §9. FOOTER (dari page text; TIDAK pernah masuk viewport saat observasi)

- Blok newsletter seperti §6 butir 10, plus tautan sosial: "Facebook", "Instagram", "YouTube", "TikTok".
- Navigasi footer, tiga grup:
  - "BRAND": "History", "Kits For Clubs", "News", "Our Stores"
  - "CLIENT SERVICES": "Loyalty Members", "Track My Order", "Return / Exchange My Order", "Size Guides", "FAQ's", "Student Discount", "Disability Discount", "Contact Us"
  - "PRIVACY & SECURITY": "Privacy Policy", "Cookies", "Terms & Conditions", "Promotions", "Modern Slavery Act", "Third Party Providers", "Use Of AI"
- Metode pembayaran: "American Express", "Apple Pay", "Google Pay", "Mastercard", "PayPal", "Visa", "Klarna", "Clearpay", "Revolut".
- Copyright: "© 2026 Kopi Senja 14. All rights reserved."
- TIDAK ADA alamat email, nomor telepon, atau alamat pos di footer. Kontrol negara / bahasa berulang di footer: "UK (£) — Change country from United Kingdom" dan "Change language from EN".

## §10. KOMPONEN & INTERAKSI

- Pre-header banner: rotasi 3 slide (slide berbeda di tiap load / view); durasi TIDAK terukur.
- Header: sticky / fixed, putih, tidak berubah saat scroll.
- Dialog cookie tengah + pop-up Black Friday: muncul saat load; TIDAK diklik; TIDAK ADA tombol yang ditekan.
- Scroll: halaman sempat scroll dari hero ke "Daily Black Friday Deals", lalu MACET (12+ scroll kecil dan tombol End tidak menggerakkan viewport; Home kembali ke atas). Penyebab TIDAK terbukti — hanya teramati saat dialog cookie dan teaser "BLACK FRIDAY?" masih di layar.
- Video "WINTER PENDING": tampil "Unable to play media.", disabled — dibangun sebagai panel berlabel, BUKAN tag video.
- Carousel Daily Deals: prev disabled / next tersedia — TIDAK diklik.
- Loader: TIDAK ADA.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Pre-header banner rotasi 3 slide | Otomatis | Slide berbeda tampil di tiap load / view ("Black Friday - NOW LIVE", "The Gift Guide", "Free Returns & Exchanges"); durasi tidak terukur | Tidak ditiming | Terverifikasi |
| 2 | Header sticky | Scroll | Header tetap terlihat di atas setelah scroll ke Daily Deals; tidak hilang / mengecil / berubah warna di screenshot yang terlihat | Tidak ditiming | Terverifikasi |
| 3 | Dialog cookie "Your Privacy" | Load | Dialog muncul di tengah viewport di homepage dan setiap path yang termuat; muncul lagi setelah reload; TIDAK diklik | Tidak ditiming | Terverifikasi |
| 4 | Pop-up Black Friday | Load | Pop-up muncul di load pertama ("BLACK FRIDAY IS HERE!" / "UP TO 40% OFF EVERYTHING*"); TIDAK muncul lagi setelah reload; teaser "BLACK FRIDAY?" tersisa di kiri bawah | Tidak ditiming | Terverifikasi |
| 5 | Scroll macet setelah Daily Deals | Scroll | Setelah hero sampai "Daily Black Friday Deals", 12+ scroll kecil dan tombol End TIDAK menggerakkan viewport; tombol Home kembali ke atas; penyebab TIDAK terbukti | Tidak ditiming | Terverifikasi |
| 6 | Teaser "BLACK FRIDAY?" kiri bawah | Load | Teaser diagonal tetap di kiri bawah setelah pop-up tidak lagi tampil | Tidak ditiming | Terverifikasi |
| 7 | Carousel Daily Deals (prev / next) | Klik | Carousel produk dengan "Previous slide" disabled dan "Next slide" tersedia; TIDAK diklik; harga 4 item TIDAK terlihat | Tidak ditiming | BELUM terverifikasi |
| 8 | Loader | Load | Tidak ada loader atau teks loading yang terlihat | Tidak ada | TIDAK ada |
| 9 | Video "WINTER PENDING" autoplay | Otomatis | Elemen video tampil "Video — Unable to play media.", disabled; TIDAK ADA video bergerak yang teramati | 2 <video> di HTML mentah (hero-banner__video, loop + muted + playsinline, tanpa autoplay; src di data-src) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 1 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §11. ALUR

- Homepage: tombol SHOP ALL / SHOP MENS / SHOP BIG & TALL / SHOP KIDSWEAR / SHOP SPORTS, "EXPLORE NOW", "SHOP ALL GIFTS", "SHOP NOW", carousel prev / next, form newsletter — TIDAK ADA yang diklik / diisi.
- Pop-up Black Friday: "CLAIM MY DISCOUNT" / "No thanks, I don't like discounts" / X — TIDAK diklik.
- Dialog cookie: "Allow All" / "Accept only necessary" / "Adjust my preferences" — TIDAK diklik.
- Blog: filter dan pagination — TIDAK diklik.
- TIDAK ADA sign-in atau transaksi.

## §12. YANG BELUM PASTI

- Scroll MACET setelah "Daily Black Friday Deals": seksi "LOUNGEWEAR", "KIDSWEAR", dan footer sebagai hasil render di bawah halaman TIDAK PERNAH masuk viewport — isinya di atas diambil dari struktur / teks halaman, bukan dari screenshot bagian itu. Penyebab macet TIDAK terbukti (hanya teramati saat dialog cookie dan teaser "BLACK FRIDAY?" masih di layar).
- Harga "Cotton T-Shirt 3-Pack" (×3) dan "Kids Cotton T-Shirt 3-Pack" — TIDAK ADA harga di page text maupun screenshot.
- Baris hero di bawah "40% OFF" tertutup dialog cookie; apakah hero punya H1 dalam desain visual — TIDAK ADA H1 di struktur halaman yang ditampilkan.
- Apakah video "WINTER PENDING" pernah diputar, dan timing / durasi animasi apa pun — TIDAK terukur.
- Copy terpotong: kalimat pengantar "MADE FOR THE COLD." dan kalimat "Daily Black Friday Deals" yang terpotong di page text.
- Browser tool melaporkan 7 gambar tidak tersedia di halaman /blogs/news, padahal gambar artikel terlihat di screenshot — perbedaan ini dicatat, tidak diselesaikan.
- Tampilan mobile / tablet TIDAK terverifikasi.
