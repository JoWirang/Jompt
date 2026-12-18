# Spesifikasi Replika — Arunika House (#155, Batch 31, Proyek 2145 Template)

- **URL situs:** https://arunikahouse.example (redirect ke https://arunikahouse.example)
- **Jenis situs:** Toko online / e-commerce stationery (Shopify, harga dalam USD meski toko di London)
- **Tanggal observasi:** Kamis, 26 November 2026, sekitar 10:29–10:32 UTC (observasi visual live, desktop)
- **Tanggal penerapan:** Kamis, 26 November 2026
- **Sumber kebenaran visual:** `~/workspace/replika-website-270/inspeksi-visual-batch31-2026-11-26.md`, section #155 Arunika House
- **Catatan:** nilai hex adalah perkiraan visual, bukan nilai dari stylesheet.

## §1 IDENTITAS

- **Nama situs:** Arunika House
- **URL:** https://arunikahouse.example → https://arunikahouse.example
- **Jenis situs:** Toko online / e-commerce stationery — menjual desainnya sendiri, barang dari seluruh dunia, dan barang vintage (stationery dan benda kertas/kantor).
- **Judul halaman homepage:** "Arunika House"
- **Tanggal observasi:** Kamis, 26 November 2026, sekitar 10:29–10:32 UTC.

## §2 PETA SITUS

Situs BANYAK HALAMAN. Halaman utama untuk ditiru: homepage + New Arrivals + About Us + Blog + Contact + halaman 404 situs + halaman error polos.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://arunikahouse.example | URL langsung |
| New Arrivals | https://arunikahouse.example | Nav "NEW" (padanan; tidak diverifikasi terpisah bahwa nav NEW mengarah ke sini) |
| About Us | https://arunikahouse.example | Footer "About Us" |
| Blog | https://arunikahouse.example | Footer "Blog" / tile "BLOG" homepage |
| Contact | https://arunikahouse.example | Footer "Contact" |
| 404 situs | https://arunikahouse.example /about, /blog, /contact (URL pendek), /careers | URL pendek yang tidak ada |
| Error polos | https://arunikahouse.example (URL pendek, tanpa /pages/) | URL pendek /contact — halaman error polos TANPA header/footer situs |

Halaman di balik login: "Log in" dan "Cart" tidak dipakai saat observasi; isi akun dan checkout tidak terverifikasi.

## §3 PALET WARNA

Perkiraan visual dari screenshot (bukan nilai stylesheet):

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #000000 | Announcement bar (latar), teks utama, teks nav |
| Putih | #FFFFFF | Latar halaman, teks di announcement bar |
| Abu-abu muda (placeholder gambar) | #E5E5E5 (perkiraan) | Placeholder abu-abu polos gambar hero/tile saat loading |
| Abu-abu teks sekunder | #666666 (perkiraan) | Teks sekunder / harga (perkiraan) |

Tidak ada warna aksen mencolok yang teramati; situs didominasi hitam-putih.

## §4 TIPOGRAFI

- **Font display / logo:** logo adalah gambar teks "Arunika House /&/ Arunika House" (bukan teks HTML); jenis huruf pastinya tidak terverifikasi dari stylesheet.
- **Font isi:** sans-serif sederhana, berat regular (teramati); ukuran relatif kecil untuk nav dan footer.
- **Nav utama:** huruf kapital semua ("NEW", "2027", "CHRISTMAS", "NOTES", "WRITE", "ORGANISE", "MAIL", "GIVE", "READ", "EPHEMERA", "HOME").
- **Heading halaman:** "About Us", "Blog", "Contact" — huruf kapital di awal kata saja.
- **Alignment:** header dan nav rata tengah (teramati); teks isi rata kiri.

## §5 LAYOUT UMUM

- Layout lebar penuh dengan konten terpusat; tidak ada lebar maksimum yang terverifikasi.
- Announcement bar hitam di paling atas, satu baris teks.
- Header: tombol "Search" (kiri), logo di tengah, link "Log in" dan "Cart" (kanan).
- Nav utama satu baris di bawah header.
- Homepage: slideshow full-width, lalu tiga tile gambar berdampingan, lalu footer.
- Footer: empat kolom heading ("Information", "Newsletter", "Social", "Contact") lalu baris bawah copyright.
- Radius sudut: 0 (teramati — tampilan kotak, minimal). Bayangan: tidak teramati.

## §6 URUTAN SECTION PER HALAMAN

### Homepage (https://arunikahouse.example)
1. Announcement bar
2. Header (Search / logo / Log in / Cart)
3. Nav utama
4. Slideshow hero (2 slide, tanpa teks/tombol)
5. Tiga tile gambar: "VISIT US.", "BLOG", "INSTAGRAM"
6. Footer (Information / Newsletter / Social / Contact + baris bawah)

### New Arrivals (https://arunikahouse.example)
1. Announcement bar, header, nav (sama seperti homepage)
2. Judul koleksi + "146 products"
3. Bar filter/sort: "Filter: Availability", "Sort by: Featured"
4. Grid produk halaman 1 (24 produk)
5. Paginasi sampai "Page 7"
6. Footer

### About Us (https://arunikahouse.example)
1. Announcement bar, header, nav
2. Heading "About Us"
3. Teks ringkasan toko
4. Footer

### Blog (https://arunikahouse.example)
1. Announcement bar, header, nav
2. Heading "Blog"
3. Daftar 12 postingan (halaman 1)
4. Paginasi "Page 1", "Page 2", "Page 3", "…", "Page 30", "Next page"
5. Footer

### Contact (https://arunikahouse.example)
1. Announcement bar, header, nav
2. Heading "Contact"
3. Teks alamat, jam, telepon, email, tube terdekat
4. Footer

### 404 situs (mis. /pricing, /about, /blog, /careers)
1. Announcement bar, header, nav (header/footer situs tetap ada)
2. Teks "404", heading "Page not found", tombol "Continue shopping"
3. Footer

### Error polos (/contact URL pendek)
1. TIDAK ada header/footer situs
2. "Something went wrong.", heading "What happened?", "404 Not Found", heading "What can I do?", link "Return to the previous page."

## §7 PER SECTION

### §7.1 Announcement bar (semua halaman bermerek)
- Teks persis: "Est. 2009. Shipping worldwide or visit our Bloomsbury store"
- Latar hitam, teks putih, satu baris di paling atas.

### §7.2 Header (semua halaman bermerek)
Berurutan, kiri ke kanan:
- Tombol "Search" (ikon kaca pembesar) — membuka dialog (dialog TIDAK dibuka saat observasi).
- Logo "Arunika House" — gambar teks "Arunika House /&/ Arunika House".
- Link "Log in" — tidak dipakai saat observasi.
- Link "Cart" (ikon grid/keranjang) — tidak dipakai saat observasi.

### §7.3 Nav utama (semua halaman bermerek)
Berurutan: "NEW", "2027", "CHRISTMAS", "NOTES", "WRITE", "ORGANISE", "MAIL", "GIVE", "READ", "EPHEMERA", "HOME".
- "WRITE", "ORGANISE", "GIVE", dan "HOME" adalah tombol (dropdown tertutup, tidak dibuka saat observasi; isi submenu tidak terverifikasi).
- Item nav lainnya adalah link; tujuan masing-masing tidak diverifikasi satu per satu.

### §7.4 Hero homepage — slideshow
- H1 hero: TIDAK ada sebagai teks — H1-nya adalah gambar logo "Arunika House".
- Tidak ada headline, subtext, atau tombol hero.
- Hero adalah slideshow gambar saja: "Slideshow 1 of 2" / "Slideshow 2 of 2".
  - Slide 1: gunting, selotip, kertas grafik, pensil warna, dan paper clip.
  - Slide 2: piring-piring berisi penghapus, rautan pensil, dan pensil.
- Tidak ada teks atau tombol yang melayang di atas slide mana pun.
- Gambar slideshow ter-link ke postingan blog https://arunikahouse.example (target di luar href tidak diverifikasi lebih lanjut).
- Slideshow berganti slide otomatis dan bersiklus/loop (lihat §8A).

### §7.5 Tiga tile gambar homepage
Berurutan, berdampingan:
1. "VISIT US." — foto interior toko. Tujuan link TIDAK diverifikasi terpisah.
2. "BLOG" — foto amplop. Ter-link ke https://arunikahouse.example
3. "INSTAGRAM" — foto tumpukan buku/kertas, dengan satu indikator titik di bawahnya. Ter-link ke https://arunikahouse.example
- Tidak ada grid produk, harga, statistik, atau section lain di homepage.

### §7.6 Footer (semua halaman bermerek)
Berurutan:
- Heading "Information" — link "Shipping", "Terms & Conditions", "About Us", "Blog", "Contact", "Cancel Contract".
- Heading "Newsletter" — teks "Sign up to our newsletter here. Thank you." ("here" ter-link ke https://arunikahouse.example).
- Heading "Social" — "Bluesky", "Instagram", "Twitter".
- Heading "Contact" — "12 Bury Place", "London", "WC1A 2JL", "020 72421421", "hello@arunikahouse.example".
- Baris bawah: "© 2026, Arunika House. All rights reserved." dan "Site by The Printer’s Son".

### §7.7 New Arrivals — daftar produk (halaman 1, 24 produk, sesuai urutan tampil)
- "146 products"
- "Filter: Availability"
- "Sort by: Featured"
- Opsi sort: "Featured", "Most relevant", "Best selling", "Alphabetically, A-Z", "Alphabetically, Z-A", "Price, low to high", "Price, high to low", "Date, old to new", "Date, new to old".
- Paginasi sampai "Page 7".
- Semua produk ditampilkan dengan label "Regular price".
- Harga persis seperti tertulis di situs (literal, dengan "USD"):

| # | Produk | Harga (literal di situs) | Status |
|---|---|---|---|
| 1 | Leather Eraser Clip | $21.00 USD | — |
| 2 | P&C Notebook | $14.00 USD | — |
| 3 | Toyo Pas Crayon Set(1970s) | $34.00 USD | Sold out |
| 4 | Helit Bakelite Desk Tidies (1930s) | From $19.00 USD | — |
| 5 | Reading Notebook | $36.00 USD | Sold out |
| 6 | Van Dyke Pencil Paper Bag (1950s) | $6.00 USD | — |
| 7 | Cuaderno LaPress | $43.00 USD | — |
| 8 | P&C Eraser Desk Brush | $24.00 USD | — |
| 9 | Osama ‘King’ Crayons (1960s) | $27.00 USD | — |
| 10 | Oxygen Atomic Model (1950s) | $261.00 USD | — |
| 11 | Uni Brushed Steel Tray | From $23.00 USD | — |
| 12 | Magic Pen Multipack | From $23.00 USD | — |
| 13 | Paper Trails: pre-war tourist maps from Japan | $30.00 USD | — |
| 14 | Greek Form Book | $11.00 USD | — |
| 15 | Alphabet Stencil Ruler (1963) | $11.00 USD | — |
| 16 | Cylinder Desk Calendar (1970s) | $81.00 USD | — |
| 17 | Oak Pen Tray | $61.00 USD | — |
| 18 | Bensia Non Sharpening Pencil (1970s) | $7.00 USD | Sold out |
| 19 | Phone Index (1980s) | $87.00 USD | — |
| 20 | Date Stamp | $27.00 USD | Sold out |
| 21 | Pencil Cap (1940s) | $9.00 USD | — |
| 22 | Geo Shapes Puzzle Board (1977) | $54.00 USD | Sold out |
| 23 | Clamp Tray | From $101.00 USD | — |
| 24 | Office Tangram (1980s) | $114.00 USD | Sold out |

- Harga ditampilkan dalam USD meski alamat toko di London.
- Tidak ada angka shipping, pajak, diskon, langganan, atau angka uang lain yang teramati.

### §7.8 About Us (/pages/about-us)
- Heading: "About Us"
- Ringkasan teks (kutipan verbatim yang tercatat):
  - P&C "opened its virtual doors in 2009, with our first shop following in 2012".
  - "In 2023 we upgraded & moved to our current site in Bloomsbury".
  - Toko menjual desainnya sendiri, barang dari seluruh dunia, dan barang vintage.
  - Toko menyimpan barang "from around 15-18 different countries, anything from a stamp or label up to a desk organiser".
  - Tujuannya "to spark a distant memory, make you smile or look at the most mundane in a new, and fonder, light."
- Teks lengkap halaman tidak tercatat verbatim; hanya ringkasan di atas yang terverifikasi.

### §7.9 Blog (/blogs/blog)
- Heading: "Blog"
- Halaman 1 menampilkan 12 postingan; paginasi "Page 1", "Page 2", "Page 3", "…", "Page 30", "Next page".
- Postingan terbaru (terverifikasi, berurutan):
  1. "Kawecglow." — "August 12, 2026"
  2. "Luck Book" — "August 11, 2026"
  3. "Eclipse Viewers (1932)" — "August 10, 2026"
  4. "Pixel Skylines" — "July 8, 2026"
  5. "London Centre for Book Arts" — "July 8, 2026"
  6. "Votre matérial de dessin." — "June 1, 2026"
- 6 postingan lain di halaman 1 TIDAK tercatat (judul/tanggal tidak terverifikasi).

### §7.10 Contact (/pages/contact)
- Heading: "Contact"
- Teks persis:
  - "Our shop can be found at:"
  - "12 Bury Place, London WC1A 2JL"
  - "Please note we will be closed October 24th, sorry for any inconvenience!"
  - "Otherwise, our regular hours are Monday to Saturday, 11–6pm."
  - "Call: 020 72421421"
  - "Email: hello@arunikahouse.example"
  - "The nearest tube stations are Tottenham Court Road and Holborn."
- TIDAK ada form kontak di halaman itu — tidak ada field form, jadi tidak ada label field yang bisa dikutip.

### §7.11 Halaman 404 situs (/pricing, /about, /blog, /careers — URL pendek)
- Judul browser: "404 Not Found – Arunika House"
- Teks "404", heading "Page not found", tombol "Continue shopping"
- Tanpa redirect; header/footer situs tetap tampil.
- Tidak ada nama plan, harga, billing toggle, free plan, atau trial di mana pun sejauh yang teramati — ini toko retail, bukan layanan berlangganan.

### §7.12 Halaman error polos (/contact URL pendek)
- Tanpa header/footer situs.
- Teks persis: "Something went wrong.", heading "What happened?", "404 Not Found", heading "What can I do?", link "Return to the previous page."

## §8 KOMPONEN & INTERAKSI

- **Slideshow hero:** berganti slide otomatis, bersiklus/loop (lihat §8A baris 1). Gambar slideshow ter-link ke postingan blog /blogs/blog/july-19th.
- **Tile homepage:** tiga tile gambar; BLOG dan INSTAGRAM ter-link (URL tercatat di §7.5); tujuan VISIT US. tidak diverifikasi.
- **Dropdown nav:** "WRITE", "ORGANISE", "GIVE", "HOME" adalah tombol dengan dropdown tertutup; tidak dibuka saat observasi.
- **Search:** tombol yang membuka dialog; dialog tidak dibuka saat observasi.
- **Sort/filter New Arrivals:** kontrol "Filter: Availability" dan "Sort by: Featured" tampil; opsi sort tercatat di §7.7; tidak ada opsi yang dipilih/diuji saat observasi.
- **Paginasi:** New Arrivals sampai "Page 7"; Blog "Page 1", "Page 2", "Page 3", "…", "Page 30", "Next page". Halaman 2–7 New Arrivals dan 2–30 Blog tidak dibuka.
- **Newsletter footer:** hanya link teks "here" ke Mailchimp eksternal (https://arunikahouse.example); tidak ada field email atau form sign-up di halaman situs itu sendiri.
- **Form:** tidak ada form di homepage, About, Blog, atau Contact.
- **Log in / Cart:** link tampil di header; tidak dipakai saat observasi.

## §8A TABEL ANIMASI / GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Slideshow hero homepage berganti slide | Otomatis saat halaman dimuat | Slide berganti sendiri dan bersiklus/loop: "Slideshow 1 of 2" pukul 10:29, "Slideshow 2 of 2" sekitar pukul 10:30, dan "Slideshow 1 of 2" lagi pukul 10:32 | 7 detik (interval auto-advance — data-speed="7" di HTML, data-autoplay="true") | V |
| 2 | Placeholder abu-abu polos pada gambar hero dan tile saat loading | Pemuatan halaman pertama | Gambar sempat menampilkan placeholder abu-abu polos saat loading (browser melaporkan 5 gambar pending, lalu semuanya ter-decode); ini image loading biasa, bukan preloader bermerek | 0.4s cubic-bezier(.25,.46,.45,.94) (fade-in gambar saat ter-decode, .media>img) | V |
| 3 | Dropdown nav "WRITE", "ORGANISE", "GIVE", "HOME" membuka submenu | Klik tombol nav | Dropdown tertutup saat observasi; tidak dibuka, jadi perilaku buka/tutup dan isi submenu tidak teramati | 0.2s ease (animateMenuOpen — submenu muncul, --duration-default) | B |
| 4 | Dialog Search terbuka | Klik tombol "Search" | Dialog tidak dibuka saat observasi; perilaku dan isi dialog tidak teramati | 0.2s ease (animateMenuOpen — dialog search muncul, --duration-default) | B |
| 5 | Efek hover (nav, tile, kartu produk) | Hover | Tidak diuji saat observasi | tidak tercatat | B |
| 6 | Auto-advance tile Instagram | — | Tidak ada; tile menampilkan satu indikator titik statis dan tidak ada auto-advance yang teramati | tidak tercatat | X |
| 7 | Marquee / ticker berjalan | — | Tidak ada marquee yang teramati di halaman mana pun | tidak tercatat | X |
| 8 | Animated counter / angka menghitung naik | — | Tidak ada animated counter yang teramati di halaman mana pun | tidak tercatat | X |
| 9 | Efek scroll-reveal | — | Tidak ada efek scroll-reveal yang teramati | tidak tercatat | X |
| 10 | Loader / preloader bermerek | — | Tidak ada loader; tidak ada loading screen, spinner, atau indikator progress yang muncul di halaman mana pun yang dikunjungi | tidak tercatat | X |

Ringkasan §8A: Total: 10 gerakan. Terverifikasi (V): 2 gerakan. Belum teramati (B): 3 gerakan. Tidak ada di situs (X): 5 gerakan.

Terdokumentasi: 2 gerakan. Belum teramati: 8 gerakan/elemen.

## §9 ALUR

1. **Kunjungan homepage:** announcement bar → header → nav → slideshow (otomatis, loop) → tiga tile → footer.
2. **Ke New Arrivals:** nav "NEW" (padanan) → judul koleksi "146 products" → filter/sort → grid 24 produk halaman 1 → paginasi sampai "Page 7".
3. **Ke About Us / Blog / Contact:** link footer → halaman masing-masing (lihat §7.8–§7.10).
4. **URL pendek yang tidak ada:** /pricing, /about, /blog, /careers → halaman 404 situs; /contact (URL pendek) → halaman error polos.
5. **Newsletter:** klik "here" di footer → halaman Mailchimp eksternal (https://arunikahouse.example); tidak ada form di situs.
6. **Tidak ada alur lain yang terverifikasi:** tidak ada sign-in, cart, checkout, pencarian, atau pengiriman form yang diuji.

## §10 RESPONSIF

- Observasi hanya viewport desktop.
- Layout/responsivitas mobile dan tablet BELUM terverifikasi — jangan ditebak; replika memakai CSS responsif generik (kolom menumpuk di layar sempit) sebagai pilihan replika, bukan sebagai fakta teramati.
- Perilaku header saat scroll tidak terverifikasi.

## §11 YANG TIDAK ADA

- Tidak ada loader / preloader bermerek.
- Tidak ada video: tidak ada elemen <video>, tombol play, autoplay, atau durasi video di homepage, New Arrivals, About, Blog, Contact, atau halaman 404.
- Tidak ada cookie banner, pop-up, atau modal yang muncul di halaman mana pun yang dikunjungi.
- Tidak ada form di homepage, About, Blog, atau Contact; tidak ada field email newsletter di situs (hanya link eksternal).
- Tidak ada grid produk, harga, statistik, atau section lain di homepage.
- Tidak ada headline, subtext, atau tombol hero (hero hanya slideshow gambar).
- Tidak ada halaman pricing/plan, billing toggle, free plan, atau trial (toko retail, bukan layanan berlangganan).
- Tidak ada padanan careers/jobs: tidak ada link "Careers"/"Jobs" di header atau footer, dan tidak ada daftar pekerjaan atau gaji.
- Tidak ada marquee, animated counter, atau efek scroll-reveal.
- Tidak ada angka shipping, pajak, diskon, langganan, atau angka uang lain selain harga produk New Arrivals halaman 1.

## §12 YANG BELUM PASTI

- Layout/responsivitas mobile dan tablet; sign-in ("Log in") dan halaman akun; cart dan checkout; dialog Search; submenu dropdown di bawah "WRITE", "ORGANISE", "GIVE", dan "HOME"; tujuan link tile "VISIT US."; halaman "VISIT US."/footer "Shipping", "Terms & Conditions", dan "Cancel Contract"; halaman produk individual beserta harga/ketersediaannya di luar listing New Arrivals; halaman 2–7 New Arrivals dan halaman 2–30 Blog; link newsletter eksternal (Mailchimp), Bluesky, Instagram, dan Twitter (tidak dibuka); target link slide pertama homepage di luar href-nya; perilaku apa pun di balik link, tombol, atau kontrol yang tidak diklik; dan apa pun yang membutuhkan sign-in, pembayaran, atau pengiriman form.
- Teks lengkap halaman About Us tidak tercatat verbatim — hanya ringkasan dan kutipan di §7.8 yang terverifikasi.
- 6 dari 12 postingan di halaman 1 Blog tidak tercatat (judul/tanggal).
- Interval pasti slideshow hero tidak diukur (hanya tiga titik waktu: 10:29, ~10:30, 10:32).
- Warna hex dan jenis font adalah perkiraan visual, bukan nilai dari stylesheet.
- Foto asli (slideshow, tile, produk) tidak dapat disalin; replika memakai blok berlabel CSS sebagai pengganti.

### Penanganan harga "USD" (kelas-Kontu)

- Semua harga di situs ditampilkan literal sebagai "$X.XX USD" (contoh: "Leather Eraser Clip — $21.00 USD", "Helit Bakelite Desk Tidies (1930s) — From $19.00 USD").
- Sesuai aturan proyek, build menulis "$X.XX" saja (contoh: "$21.00", "From $19.00") — kata "USD" sebagai kata berdiri sendiri TIDAK muncul di build.
- Literal "USD" di situs didokumentasikan di spesifikasi ini (§7.7 dan bagian ini) dan di laporan beda; build tidak mengarang harga dan tidak mengubah angka.
