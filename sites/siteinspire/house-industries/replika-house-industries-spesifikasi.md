# Spesifikasi Replika 1:1 — Pebble Craft 73

- URL: https://pebblecraft73.example
- Jenis situs: Foundry tipografi + toko online (desain studio yang membuat font, menciptakan produk, menerima komisi)
- Tanggal observasi: Kamis, 26 November 2026 (observasi visual live desktop, sekitar 10:15–10:22 UTC)
- Sumber: `inspeksi-visual-batch30-2026-11-26.md` (section "Pebble Craft 73", baris 38–49)
- Catatan: nilai hex di bawah ini adalah perkiraan visual dari screenshot, bukan nilai dari stylesheet.

## §1 IDENTITAS

- Nama situs: Pebble Craft 73
- URL: https://pebblecraft73.example
- Jenis situs: Foundry tipografi + toko online. Situs ini menjual font (via Pebble Fonts), lisensi, dan barang fisik di Store.
- Judul halaman homepage: "Pebble Craft 73".
- TIDAK ada H1 di konten halaman homepage.
- TIDAK ada /pricing. https://pebblecraft73.example adalah 404. TIDAK ada nama plan, harga, toggle billing, free plan, atau trial di mana pun di situs utama.
- Bahasa situs: Inggris. Tidak ada mode gelap/terang yang teramati.
- Didirikan 1993 oleh "Ari Calder" dan "Reed Moray" (lihat §7.5).

## §2 PETA SITUS

Situs banyak halaman. Halaman utama yang ditiru: homepage + Store + About + FAQ + 4 halaman produk + 404 situs.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://pebblecraft73.example | — |
| Store | https://pebblecraft73.example | Menu overlay "STORE" |
| About | https://pebblecraft73.example | Menu overlay "ABOUT" (tujuan tercatat https://pebblecraft73.example versi live di https://pebblecraft73.example) |
| FAQ | https://pebblecraft73.example | Menu overlay "FAQ" |
| The Process is the Inspiration Book | https://pebblecraft73.example (halaman produk di bawah /hi/…) | Grid Store / tile homepage "THE PROCESS IS THE INSPIRATION" |
| Pebble Fonts Tee | https://pebblecraft73.example (halaman produk di bawah /hi/…) | Grid Store / tile homepage "PEBBLE FONTS TEE" |
| Glyph Collection Pillow | https://pebblecraft73.example (halaman produk di bawah /hi/…) | Grid Store / tile homepage "GLYPH COLLECTION PILLOW" |
| Pebble Craft 73 Lettering Manual | https://pebblecraft73.example | Grid Store |
| 404 situs | /pricing, /blog, /careers, /pebble-33, /pages/pebble-33, /pages/inquiries | URL langsung (semuanya 404, template sama) |
| Pebble Fonts (eksternal, ter-link) | https://pebblecraft73.example | Menu overlay "FONTS" — terblokir bot protection, tidak terverifikasi |
| Work / Journal / Events / About di pebblecraft73.example | https://pebblecraft73.example https://pebblecraft73.example https://pebblecraft73.example https://pebblecraft73.example | Menu overlay — terblokir bot protection, tidak terverifikasi |
| Contact | https://pebblecraft73.example → redirect ke https://pebblecraft73.example | Menu overlay "CONTACT" — terblokir bot protection, tidak ada field form kontak yang teramati |
| Account | https://pebblecraft73.example | Menu overlay "ACCOUNT" / link header "Account" — tidak dibuka, tidak sign-in |

- Halaman yang TIDAK ada di situs ini: /pricing, /blog, /careers, /pebble-33, /pages/pebble-33, /pages/inquiries — semuanya mengembalikan 404 situs.
- /news redirect ke https://pebblecraft73.example juga terblokir bot protection (Ray ID a60827931d915211).
- Halaman di balik sign-in ("Account" / "Cart" / checkout) tidak dibuka dan tidak direplikasi sebagai halaman.

## §3 PALET WARNA

Perkiraan visual dari screenshot (bukan nilai stylesheet):

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar utama halaman |
| Hitam / teks utama | #111111 | Teks utama, logo, judul, harga |
| Abu-abu gelap | #333333 | Teks sekunder |
| Abu-abu muda | #F5F5F5 | Latar blok foto pengganti / area netral |
| Abu-abu garis | #E5E5E5 | Garis pemisah, border |
| Tan / cokelat muda | #C9A27A | Grafik besar "Fonts!" di homepage |
| Hijau | #2E7D32 | Tanda "&" pada tile "MUNICIPAL" |
| Hitam tombol | #000000 | Tombol "SUBMIT", "NOTIFY ME", "ADD TO BAG" (teks putih di atas hitam — perkiraan visual) |

- Tidak ada warna aksen dominan lain yang teramati; situs didominasi hitam-putih dengan grafik tan dan aksen hijau pada tile "MUNICIPAL".
- Foto asli diganti blok berlabel CSS di replika (bukan foto asli).

## §4 TIPOGRAFI

- Font display / logo: huruf sans-serif tebal, "Pebble Craft 73", logo link di tengah header.
- Font isi: sans-serif bersih, berat regular untuk teks isi, bold (teramati) untuk judul tile dan heading section.
- Judul tile dan heading ("DESIGN & FONTS", "WHAT'S UP AT PEBBLE?", "WE'RE SORRY!"): huruf kapital semua, ukuran relatif besar, rata kiri (teramati).
- Harga produk: angka dengan simbol "$", format "$50.00", "$29.00", "$260.00", "$25.00". Mata uang hanya ditampilkan sebagai "$"; tidak ada kode mata uang yang dinyatakan.
- Tidak ada nama font yang terverifikasi dari stylesheet.
- Tidak ada font mono/label khusus yang teramati.

## §5 LAYOUT UMUM

- Full-width dengan container konten; header satu baris (tiga zona: kiri tombol "MENU", tengah logo, kanan Search / Account / Cart berupa ikon).
- Homepage berupa grid tile pembuka, lalu grafik besar, lalu tile-tile, lalu newsletter, lalu strip gambar.
- Grid Store: kartu-kartu berisi nama produk saja, tanpa harga (di grid).
- Section berurutan dari atas ke bawah, dipisah jarak vertikal; tidak ada garis pemisah tebal yang teramati.
- Radius sudut: 0 atau sangat kecil (teramati: tampilan kotak/minimal).
- Bayangan: tidak ada bayangan yang teramati pada kartu.
- TIDAK ada footer konvensional: tidak ada link footer, email, telepon, atau teks copyright yang ditampilkan di konten halaman.

## §6 URUTAN SECTION PER HALAMAN

### Homepage (https://pebblecraft73.example)
1. Header (tombol "MENU" kiri, logo "Pebble Craft 73" tengah, tombol "Search", link "Account", link "Cart" kanan — search/account/cart berupa ikon)
2. Tile pembuka: tile terbesar "DESIGN & FONTS", di samping tile "GLYPH COLLECTION PILLOW", "THE PROCESS IS THE INSPIRATION", dan "OBJECTS SHOP"
3. Grafik tan besar "Fonts!"
4. Tile "MUNICIPAL" (tanda "&" hijau), "PEBBLE FONTS TEE", dan "BROWSE FONTS"
5. Newsletter: heading "WHAT'S UP AT PEBBLE?" + form + teks "STAY UP TO DATE ON NEW RELEASES, PRODUCTS AND EVENTS"
6. Strip gambar "Pebble Craft 73 Factory"
7. Overlay MENU (dibuka dari tombol "MENU"): "WORK", "FONTS", "JOURNAL", "STORE", "PEBBLE 33", "INQUIRIES", "FAQ", "ABOUT", "EVENTS", "CONTACT", "ACCOUNT", plus ikon Twitter/Instagram/Facebook

### Store (https://pebblecraft73.example)
1. Header (sama)
2. Grid Store (nama produk saja, tanpa harga)
3. Overlay MENU (sama)

### About (https://pebblecraft73.example)
1. Header (sama)
2. Teks studio (lihat §7.5)
3. Panel video embedded berlabel (iframe yang tidak diputar — lihat §7.5)
4. Overlay MENU (sama)

### FAQ (https://pebblecraft73.example)
1. Header (sama)
2. Daftar FAQ yang teramati (lihat §7.6)
3. Overlay MENU (sama)

### Halaman produk (di bawah /hi/…)
1. Header (sama)
2. Media produk (carousel manual + label "CLICK TO ZOOM") + nama produk + harga + pemilih varian + "QTY" + "ADD TO BAG"
3. Poin-poin produk (lihat §7.7–§7.10)
4. Panel tersembunyi "ITEM ADDED TO BAG!" (ada di konten halaman tapi tidak terlihat dan tidak dipicu)
5. Overlay MENU (sama)

### 404 situs (/pricing, /blog, /careers, /pebble-33, /pages/pebble-33, /pages/inquiries)
1. Header (sama — sejauh teramati pada template 404)
2. H1 "WE'RE SORRY!" + teks "THE PAGE YOU ARE LOOKING FOR DOES NOT EXIST" + link "TAKE ME HOME" + logo "House" melingkar hitam
3. Judul browser: "The page you were looking for doesn't exist (404)"

## §7 PER SECTION

### 7.1 Header (semua halaman)
- Kiri: tombol "MENU".
- Tengah: logo link "Pebble Craft 73".
- Kanan, berurutan: tombol "Search", link "Account", link "Cart" (search/account/cart berupa ikon).
- TIDAK ada H1 di konten halaman homepage.
- Perilaku saat scroll: tidak tercatat.
- Halaman sign-in / "Account" / "Cart" / checkout tidak dibuka dan tidak direplikasi sebagai halaman.

### 7.2 Overlay MENU
- Dibuka dari tombol "MENU". Berurutan: "WORK", "FONTS", "JOURNAL", "STORE", "PEBBLE 33", "INQUIRIES", "FAQ", "ABOUT", "EVENTS", "CONTACT", "ACCOUNT", plus ikon Twitter/Instagram/Facebook.
- Tujuan menu yang diperiksa:
  - WORK — https://pebblecraft73.example (tidak terverifikasi — bot protection)
  - FONTS — https://pebblecraft73.example (tidak terverifikasi — bot protection)
  - JOURNAL — https://pebblecraft73.example (tidak terverifikasi — bot protection, Ray ID a60827ac495b5211)
  - STORE — https://pebblecraft73.example (live)
  - PEBBLE 33 — https://pebblecraft73.example (404 saat dibuka)
  - INQUIRIES — https://pebblecraft73.example (404)
  - FAQ — https://pebblecraft73.example (live)
  - ABOUT — https://pebblecraft73.example (tidak terverifikasi — bot protection; versi live https://pebblecraft73.example)
  - EVENTS — https://pebblecraft73.example (tidak terverifikasi — bot protection)
  - CONTACT — https://pebblecraft73.example (redirect ke https://pebblecraft73.example terblokir bot protection)
  - ACCOUNT — https://pebblecraft73.example (tidak dibuka, tidak sign-in)
- Ikon Twitter/Instagram/Facebook tidak diklik; tujuannya tidak terverifikasi.

### 7.3 Tile pembuka (homepage)
- Tile terbesar: "DESIGN & FONTS".
- Di sampingnya: "GLYPH COLLECTION PILLOW", "THE PROCESS IS THE INSPIRATION", dan "OBJECTS SHOP".
- Foto asli tiap tile diganti blok berlabel CSS di replika.

### 7.4 Grafik "Fonts!" + tile-tile (homepage)
- Grafik tan besar: "Fonts!".
- Tile-tile berurutan: "MUNICIPAL" (tanda "&" hijau), "PEBBLE FONTS TEE", dan "BROWSE FONTS".
- "BROWSE FONTS" mengarah ke Pebble Fonts (https://pebblecraft73.example) — terblokir bot protection, tidak terverifikasi.

### 7.5 About (https://pebblecraft73.example) — LIVE
- Teks: "Pebble Craft 73 is a design studio that makes fonts, creates products, takes commissions and welcomes collaborations."
- Didirikan 1993 oleh "Ari Calder" dan "Reed Moray".
- Klien termasuk "Jem Kittredge", "Shore Shack", "Maison Verlaine", "The Metro Weekly", "Jon Merrow", "Mujo", "Brickly", "Dreamcastle Studios" dan "Hearth Ceramics".
- Karya di koleksi a national design museum dan a museum of American industry.
- Halaman About berisi iframe video embedded yang tidak diputar dan hanya menampilkan "Sorry" / "Because of its privacy settings, this video cannot be played here." — tidak ada tombol play, judul, atau durasi yang terlihat. Di replika dipakai panel berlabel, BUKAN elemen video.

### 7.6 FAQ (https://pebblecraft73.example) — LIVE
- Di bawah "HOW MUCH DO YOUR FONTS COST?": "Our pricing varies by collection. The best way to get basic and extended pricing is to click the ‘Buying Options’ button at the top of each font collection’s page."
- Lisensi yang dicantumkan: "Traditional desktop license", "Webfont license" (dijual per domain), dan "Mobile App License" ("contact us for mobile app pricing").
- Nonprofit mendapat "preferred rates".
- Detail kontak dari FAQ: "Pebble Craft 73@pebblecraft73.example" dan telepon "000-000-0000"; "Pebble Craft 73@pebblecraft73.example" untuk penggantian Lettering Manual.
- Konten FAQ di luar yang di-scroll tidak terverifikasi.

### 7.7 Newsletter (homepage)
- Heading: "WHAT'S UP AT PEBBLE?"
- Field, berurutan: "First Name", "Last Name", "Enter Your Email!", "ZIP Code" (wajib), dropdown "Title" diawali "I’m a…" dengan opsi "Art Director", "Brand Enthusiast", "Event Attendee", "Freelancer", "Graphic Designer", "IT Professional", "Member of the Press".
- Tombol: "SUBMIT".
- Teks: "STAY UP TO DATE ON NEW RELEASES, PRODUCTS AND EVENTS".
- Form tidak diisi dan tidak dikirim saat observasi.

### 7.8 Strip "Pebble Craft 73 Factory" (homepage)
- Halaman berakhir dengan strip gambar "Pebble Craft 73 Factory".
- Foto asli diganti blok berlabel CSS di replika.
- TIDAK ada footer konvensional setelah strip ini: tidak ada link footer, email, telepon, atau teks copyright yang ditampilkan di konten halaman.

### 7.9 Store (https://pebblecraft73.example)
- Grid Store hanya menampilkan nama, tanpa harga, termasuk:
  - "THE PROCESS IS THE INSPIRATION BOOK", "TILDE STOCKING", "GLYPH COLLECTION PILLOW", "TUGGLE ORNAMENTS", "MUNICIPAL CANVAS MONOPRINTS", "Pebble Craft 73 LETTERING MANUAL", "PEBBLE WORKS LOGO TOTE", "PEBBLE WORKS LOGO TEE", "MARLO NEVILLE SANTA PRINT", "PEBBLE FONTS TOTE", "HOT ROD RAT T-SHIRT BLACK", "AMPERSAND PRINTS", "PEBBLE FONTS TEE", "ENSOR ARROW PRINT", "ANATOMY OF LETTERFORMS PRINT", "VELO SOCKS", serta handuk/tray flour-sack.
- Tidak ada harga, diskon, harga plan, atau angka uang lain yang teramati di grid Store.
- Tidak ada elemen video yang terlihat di grid Store.

### 7.10 Halaman produk — THE PROCESS IS THE INSPIRATION BOOK — $50.00
- Harga: "$50.00".
- Warna: "BLACK", "BURGUNDY", "WHITE", "CHARCOAL", "DARK RED".
- "EMAIL ME WHEN THIS ITEM IS BACK IN STOCK." dengan field "EMAIL" dan tombol "NOTIFY ME" (tidak diisi).
- Poin: "FOREWORD BY JULES ARDEN", "LIMITED-EDITION COVER COLORS", "400 PAGES", "FOUR DIFFERENT PAPER STOCKS", "METALLIC INKS & SPOT VARNISHES", "8.5″ × 10″ (216 × 254 MM)", "LIKE, 4 POUNDS OR SO (2 KILOS)".
- "ALSO FROM:" "RIVERMART", "BARLOW BARNES & NOBLE NOEL", "INDIESHELF", "PAGEWELLS" (link retailer tidak diklik).

### 7.11 Halaman produk — PEBBLE FONTS TEE — $29.00
- Harga: "$29.00".
- Ukuran: "SM", "MD", "LG", "XL", "XXL".
- "QTY" 1, "ADD TO BAG" (tidak dipakai).
- "100% COTTON T-SHIRT", "UNISEX".

### 7.12 Halaman produk — GLYPH COLLECTION PILLOW — $260.00
- Harga: "$260.00".
- Pola: "TILDE PATTERN (MOSS)", "PARENTHESES PATTERN (PAPAYA)", "I PATTERN (FOREST)", "POUND PATTERN (BLUSH)".
- "PRODUCED IN HARBOR TOWN, LAKESHIRE", "PROCESSING TIME COULD TAKE UP TO 7-10 DAYS", "INCLUDES REMOVABLE PILLOW INSERT", "MEASURES 15″ × 15″ × 5″".

### 7.13 Halaman produk — Pebble Craft 73 LETTERING MANUAL — $25.00
- Harga: "$25.00".
- Poin: "SIGNED BY KIT", "WRITTEN BY KIT BARLOW", "FOREWORD BY JEM KITTREDGE", "PREFACE BY ARI CALDER", "208 PAGES", "LAVISHLY ILLUSTRATED", "FULL-COLOR PRINTING WITH METALLIC AND SPOT INKS", "RIDICULOUS COVER EMBOSSING", "8.5″ × 11″ (216 × 280 MM)", "ENDORSED BY BARNABY KOTE".
- "ALSO AVAILABLE FROM:" "RIVERMART", "BARLOW BARNES & NOBLE NOEL", "INDIESHELF", "BOOKS GALORE", "DEPOT BOOKSELLERS", "PAGEWELL’S", "BULLSEYE MART" (link retailer tidak diklik).
- Halaman ini memiliki kontrol bergaya video: tombol play di tengah (▶ dalam persegi hitam) di atas gambar buku; kontrol itu ada tapi tidak diputar, jadi autoplay dan durasi tidak teramati dan tidak dinyatakan di halaman. Di replika dipakai panel berlabel, BUKAN elemen video.

### 7.14 Halaman 404 situs
- Semua 404 memakai template yang sama — judul browser "The page you were looking for doesn't exist (404)", H1 "WE'RE SORRY!", teks "THE PAGE YOU ARE LOOKING FOR DOES NOT EXIST", link "TAKE ME HOME", di bawah logo "House" melingkar hitam.
- 404 ini terlihat di /pricing, /blog, /careers, /pebble-33, /pages/pebble-33, dan /pages/inquiries.

### 7.15 Harga / mata uang (ringkasan)
- "$50.00" (The Process is the Inspiration Book); "$29.00" (Pebble Fonts Tee); "$260.00" (Glyph Collection Pillow); "$25.00" (Pebble Craft 73 Lettering Manual).
- Mata uang hanya ditampilkan sebagai "$"; tidak ada kode mata uang yang dinyatakan.
- TIDAK ada harga, diskon, harga plan, atau angka uang lain yang teramati di homepage, About, FAQ, atau grid Store. Telepon "000-000-0000" bukan harga.

## §8 KOMPONEN & INTERAKSI

- Tombol "MENU" membuka overlay MENU (lihat §7.2); animasi buka/tutup overlay tidak teramati.
- Carousel produk memiliki panah manual "◀" / "▶" ("Product media carousel left arrow" / "right arrow") dan label "CLICK TO ZOOM", tapi auto-advance tidak teramati dan panah tidak diklik.
- Panel tersembunyi "ITEM ADDED TO BAG!" dengan "KEEP SHOPPING" / "VIEW BAG" ada di konten halaman produk tapi tidak terlihat dan tidak dipicu — didokumentasikan sebagai hidden, jangan tampilkan sebagai panel aktif.
- Kontrol "ADD TO BAG", carousel, zoom, dan "SUBMIT"/"NOTIFY ME" TIDAK diklik/diisi.
- Tombol "Search", link "Account", link "Cart", dan ikon sosial/retailer TIDAK diklik.
- Tidak ada cookie banner, pop-up, atau teks/tombol modal yang terlihat di halaman domain utama mana pun yang teramati, dan tidak ada tombol cookie/consent yang diklik.
- Tidak ada loader/preloader yang teramati.
- Tidak ada elemen video yang terlihat di homepage atau grid Store.
- Form yang ada (tidak ada yang diisi): newsletter homepage; form back-in-stock halaman buku (field "EMAIL", tombol "NOTIFY ME"); halaman produk — pemilih ukuran/warna/pola, "QTY" 1 dan "ADD TO BAG".

## §8A TABEL ANIMASI / GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader / preloader saat halaman dimuat | Load halaman | Tidak ada layar loading, spinner, atau teks loading yang teramati; halaman langsung menampilkan konten | tidak tercatat | X |
| 2 | Carousel / pergantian gambar hero homepage | Otomatis / waktu | Homepage berupa grid tile statis; tidak ada pergantian slide hero yang teramati | tidak tercatat | X |
| 3 | Reveal grafik "Fonts!" saat scroll | Scroll | Grafik statis di setiap screenshot; tidak ada efek reveal saat scroll yang teramati | tidak tercatat | B |
| 4 | Reveal tile homepage saat scroll | Scroll | Tile-tile statis di setiap screenshot; tidak ada efek reveal saat scroll yang teramati | tidak tercatat | B |
| 5 | Auto-advance carousel produk | Otomatis / waktu | Carousel produk hanya memiliki panah manual; auto-advance tidak teramati | tidak tercatat | X |
| 6 | Carousel produk maju dengan panah "◀" / "▶" | Klik | Panah manual ada ("Product media carousel left arrow" / "right arrow"); panah tidak diklik, jadi perpindahan slide tidak teramati | tidak tercatat | B |
| 7 | Zoom media produk ("CLICK TO ZOOM") | Klik | Label "CLICK TO ZOOM" ada; zoom tidak diklik, jadi perilaku zoom tidak teramati | tidak tercatat | B |
| 8 | Overlay MENU membuka / menutup | Klik | Tombol "MENU" dan overlay ada; animasi buka/tutup overlay tidak teramati | tidak tercatat | B |
| 9 | Animasi hover link overlay MENU | Hover | Tidak ada animasi hover yang teramati | 150ms (transition umum tautan .15s, CSS) | B |
| 10 | Animasi hover tile homepage | Hover | Tidak ada animasi hover yang teramati | 150ms (transition umum tautan .15s, CSS) | B |
| 11 | Animasi hover kartu grid Store | Hover | Tidak ada animasi hover yang teramati | 150ms (transition umum tautan .15s, CSS) | B |
| 12 | Header sticky / menyusut saat scroll | Scroll | Perilaku header saat scroll tidak teramati | tidak tercatat | B |
| 13 | Pengiriman form newsletter ("SUBMIT") | Klik / submit | Form ada; "SUBMIT" tidak diklik/diisi, jadi perilaku setelah submit tidak teramati | tidak tercatat | B |
| 14 | Pengiriman form back-in-stock ("NOTIFY ME") | Klik / submit | Form ada (field "EMAIL"); "NOTIFY ME" tidak diklik/diisi, jadi perilaku setelah submit tidak teramati | tidak tercatat | B |
| 15 | Panel "ITEM ADDED TO BAG!" muncul setelah "ADD TO BAG" | Klik | Panel ada di konten halaman tapi tersembunyi dan tidak dipicu; kemunculannya tidak teramati | tidak tercatat | B |
| 16 | Video autoplay (iframe video About) | Otomatis | Iframe video About tidak diputar dan hanya menampilkan "Sorry" / "Because of its privacy settings, this video cannot be played here."; tidak ada autoplay | tidak tercatat | X |
| 17 | Kontrol play bergaya video (Lettering Manual) | Klik | Tombol play di tengah (▶ dalam persegi hitam) ada di atas gambar buku; kontrol tidak diputar, jadi perilaku play, autoplay, dan durasi tidak teramati | tidak tercatat | B |
| 18 | Marquee / ticker berjalan | Otomatis | Tidak ada marquee atau ticker yang teramati di halaman mana pun | tidak tercatat | X |
| 19 | Animated counter / angka menghitung naik | Scroll | Tidak ada angka counter atau statistik beranimasi yang teramati | tidak tercatat | X |
| 20 | Overlay pencarian (tombol "Search") | Klik | Tombol "Search" ada (ikon); overlay/perilaku pencarian tidak teramati karena tidak diklik | tidak tercatat | B |

Terdokumentasi: 0 gerakan. Belum teramati: 20 gerakan/elemen.

## §9 ALUR

- Tidak ada alur form/keranjang/checkout yang teramati (tidak ada yang diisi, dibeli, atau dikirim).
- Alur yang teramati hanya navigasi baca: homepage → Store / About / FAQ / halaman produk (link), dan URL langsung → halaman 404 situs.
- Alur newsletter ("SUBMIT"), back-in-stock ("NOTIFY ME"), "ADD TO BAG", pencarian, "Account", dan cart/checkout: tidak terverifikasi.
- Alur kontak: tidak ada field form kontak yang teramati — /contact redirect ke https://pebblecraft73.example dan terblokir bot protection (Ray ID a60823aacffb5211, a60825384a8a5211, a60826094bc25211, a608265afc895211). Kontak yang terverifikasi hanya via FAQ: "Pebble Craft 73@pebblecraft73.example" dan telepon "000-000-0000", serta "Pebble Craft 73@pebblecraft73.example" untuk penggantian Lettering Manual.

## §10 RESPONSIF

- Observasi hanya di viewport desktop (live browser desktop). Layout mobile/tablet TIDAK terverifikasi — jangan ditebak.
- Replika memakai layout responsif generik (grid menyempit di layar kecil) sebagai pendekatan praktis; perilaku responsif asli tidak tercatat.

## §11 YANG TIDAK ADA

- Tidak ada /pricing, nama plan, harga plan, toggle billing, free plan, atau trial.
- Tidak ada H1 di konten halaman homepage.
- Tidak ada footer konvensional: tidak ada link footer, email, telepon, atau teks copyright yang ditampilkan di konten halaman.
- Tidak ada cookie banner, pop-up, atau modal.
- Tidak ada loader/preloader.
- Tidak ada elemen video di homepage atau grid Store.
- Tidak ada carousel auto-advance, marquee, animated counter, atau gerakan scroll-reveal yang teramati.
- Tidak ada form kontak (tidak ada field form kontak yang teramati).
- Tidak ada halaman /blog, /careers, /pebble-33, /pages/pebble-33, /pages/inquiries sebagai halaman konten (semuanya 404).
- Tidak ada harga di grid Store (hanya nama produk).
- Tidak ada nama font, harga font, atau harga lisensi yang terverifikasi (Pebble Fonts terblokir bot protection).
- Tidak ada gerakan yang terverifikasi sama sekali (lihat §8A: V = 0).

## §12 YANG BELUM PASTI

- Layout mobile/tablet.
- Halaman sign-in / "Account" / "Cart" / checkout (tidak dibuka, tidak dipakai).
- Link Search dan sosial/retailer (tidak diklik).
- Kontrol "ADD TO BAG", carousel, zoom, dan "SUBMIT"/"NOTIFY ME" (tidak diklik/diisi).
- Nama font, harga font, dan harga lisensi di https://pebblecraft73.example (bot protection Turnstile terblokir — tiga percobaan checkbox plus reload oleh agen bot-challenge, Ray ID a60827523e9dfbd0 sampai a6082b359e6dfbd0, semuanya kembali ke checkbox baru yang belum dicentang, tidak ada katalog yang tercapai).
- Form Contact dan halaman Work, Journal, Events, dan About di pebblecraft73.example (blokir bot protection yang sama).
- Halaman apa pun di balik link menu 404 PEBBLE 33 dan INQUIRIES.
- Konten apa pun di bawah section About/FAQ yang terlihat di luar yang di-scroll.
- Warna hex dan nama font adalah perkiraan visual, bukan nilai dari stylesheet.
- Perilaku header saat scroll; animasi buka/tutup overlay MENU; perilaku hover (lihat §8A).
