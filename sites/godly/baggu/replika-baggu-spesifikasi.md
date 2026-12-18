# SPESIFIKASI REPLIKA — Sable Goods 18 (sablegoods18.example)
# URL: https://sablegoods18.example
# JENIS SITUS: E-commerce (toko online tas & aksesori, Shopify)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site, 09:57 UTC).
# Fase 0: 22 Nov 2026, 21:20–21:31 WIB (browser, godly-fase-0-batch3-2026-11-22.md §4).
# Catatan: TIDAK ADA nilai hex dan TIDAK ADA nama font yang dipublikasikan — warna dan
# tipografi di bawah ini hanya DESKRIPSI, bukan nilai stylesheet. Tidak ada hex yang
# ditambahkan; nilai warna di build adalah perkiraan visual dan dilabeli begitu.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/25-baggu/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/godly-fase-0-batch3-2026-11-22.md (Fase 0 §4).
# PENTING: entri galeri Godly mengkurasi Sable Goods 18 sebagai situs fashion; spesifikasi ini
# mengikuti LIVE SITE SAAT INI (22 Nov 2026).
# Harga/stok = SNAPSHOT 22 Nov 2026, bukan nilai live.

---

## 1. IDENTITAS
- Nama situs: Sable Goods 18
- URL: https://sablegoods18.example
- JENIS SITUS: E-commerce — toko online tas & aksesori (Shopify). Brand: Sable Goods 18, didirikan
  2007 di New York oleh Emily Sugihara bersama ibunya Joan Hall Sugihara dan Ellen
  Vanderlaan; dikenal lewat reusable bag ripstop-nylon (fakta merek dari Wikipedia
  dalam catatan Tole — BUKAN copy situs, lihat section 12).
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:31 WIB.
- Sumber observasi: catatan Fase 1 Tole dari text/DOM fetch live site — home page hanya
  TERCAPTURE SEBAGIAN (announcement bar, fragmen nav, dua baris trio card FA26, strip
  Instagram; sisa home page di bawah fold TIDAK terverifikasi) — ditambah observasi
  browser Fase 0 (header, mega-menu, hero, footer, halaman Design & Materials,
  koleksi Crossbody Bags). Halaman koleksi "All Bags", "Purses", "Cloud Bags" dan halaman
  Travel System tercatat lengkap lewat pencarian (nama, harga, warna, deskripsi).

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Homepage: https://sablegoods18.example
- Header (terverifikasi Fase 0, browser): SHOP (mega-menu), INFO (menu), search, CART (0);
  bar atas (announcement bar) berisi penawaran ongkir. Logo: wordmark "Sable Goods 18".
  - Mega-menu SHOP (terverifikasi Fase 0):
    - FEATURED: Studded Bags, 2025 Gift Guide, New Arrivals, Best Sellers, Last Chance,
      Sale, Tote Bags, Fanny Packs, Crossbody Bags
    - BAGS: ALL, Crossbody, Tote Bags, Shoulder Bags, Backpacks, Travel Bags, Fanny Packs,
      Pouches & Cases, Small Bags
    - ACCESSORIES (isi item TIDAK tercatat — hanya nama grup)
    - COLLABORATIONS: MoMA, Paws, Peanuts, Hello Kitty and Friends, The Met, Smiley®,
      Sable Goods 18 x Crayola, Sable Goods 18 x Miffy, Sable Goods 18 x Sesame Street, Sable Goods 18 x Aelfie,
      Sable Goods 18 x Sandy Liang, Sable Goods 18 x Collina Strada, Sable Goods 18 x Camp
    - HOME: Towels, Napkins, Tablecloths, Pouches & Cases, Reusable Bags, Laptop Sleeves,
      Sunglasses, Socks, Hats, Scarves, Candle, Stationery, Dog, Wallets, Key Chains,
      Wallpapers!
    - KIDS (isi item TIDAK tercatat — hanya nama grup)
    - GIFTS (isi item TIDAK tercatat — hanya nama grup)
  - Menu INFO (terverifikasi Fase 0):
    - ABOUT — "Sable Goods 18 makes simple, playful things for everyday living."
    - SUPPORT: General FAQ, Shipping, Returns
    - CONNECT: Contact, Careers, Stores
    - EVERYTHING ELSE: Design & Materials, Wallpapers!
    - Accordion FAQ (6 pertanyaan) — pertanyaan dan letak persisnya TIDAK tercatat
      (di menu INFO atau di halaman General FAQ) — lihat section 12.
- Footer (terverifikasi Fase 0): TANPA heading kolom — daftar tautan datar: Sale,
  Gift Cards, Account, Shipping, Returns, FAQ, Design and Materials, Accessibility,
  Policies, Code of Conduct, Do Not Sell or Share My Personal Information, Wallpapers,
  Stores, Wholesale, Contact: hello@sablegoods18.example; newsletter "SIGN UP FOR UPDATES" + SUBSCRIBE;
  strip Instagram "@sablegoods18".
- Halaman login/paywall: tautan "Account" di footer (tidak dipakai/dimasuki saat observasi).
  Keranjang/checkout tidak dibuka dan tidak diuji — tidak dibangun.
- Halaman anak yang terverifikasi:
  - /collections/crossbody-bags — H1 "CROSSBODY BAGS", breadcrumb BAGS, tanpa paragraf intro.
  - /design-and-materials — H1 "DESIGN AND MATERIALS" + paragraf pertama (verbatim, §7.8).
  - Koleksi lain yang tercatat lewat pencarian Tole (nama/harga/warna/deskripsi tercatat,
    URL persis TIDAK tercatat): All Bags, Purses, Cloud Bags; halaman panduan Travel System.
  - CATATAN URL: URL tebakan /shop/bags mengembalikan 404 ("404 This page does not exist");
    URL kategori yang benar adalah /collections/crossbody-bags. JANGAN bangun /shop/bags.
- Urutan replikasi (per Fase 0): homepage, satu koleksi tas, Design & Materials.
  Pada pass ini yang dibangun: homepage (/), /collections/crossbody-bags,
  /design-and-materials. Koleksi All Bags / Purses / Cloud Bags dan halaman Travel System
  TIDAK dibangun pada pass ini (isinya tercatat di §7 sebagai catatan observasi).
- Sifat konten: editorial STATIS + commerce live (harga $16–$180, harga sale, swatch warna;
  harga/stok adalah snapshot 22 Nov 2026). Hero homepage adalah gambar dengan overlay
  "SHOP / STUDDED BAGS" (tanpa teks subhead). Tidak ada video/audio/peta/3D yang terlihat.
  Bahasa Inggris saja, mata uang USD $. Tema terang, tanpa toggle gelap/terang.
  Tidak ada testimonial/quote yang ditemukan.

## 3. PALET WARNA
- TIDAK ADA hex yang dipublikasikan dan TIDAK ADA analisis pihak ketiga yang melaporkan
  hex untuk situs ini. Semua di bawah ini adalah DESKRIPSI dari observasi, bukan nilai
  stylesheet. Jangan karang hex sebagai nilai merek.
- Latar: putih. Teks: gelap (hampir hitam). Bingkai situs putih bersih; warna datang dari
  produknya sendiri — "an explosion of print colour" (catatan Tole).
- Warna print/produk yang tercatat sebagai NAMA (bukan hex): Chartreuse, Pop Pink Happy,
  Black And Cream Polka Dot, Black And Cream Gingham, Leopard, Azalea Pink Tartan,
  Boxer Plaid, Chartreuse Paisley, Silver Metallic Polka Dot, Golden Pears, Winter Gourd,
  Dolphins, Dancing Star, Cherries, Strawberry Blossom, Lambs, Trafalgar Square
  Piet Mondrian, Market Plaid Blue, Abstract Floral, Washed Black Denim, Studs, Black,
  Brown, Mahogany, Dune, Navy And Cream Polka Dot.
- Cerita musiman FA26: "STUDDED BAGS" dan "METALLICS".
- Nilai warna di build (CSS): putih (#ffffff) dan teks gelap (#111111) — keduanya
  PERKIRAAN VISUAL dari deskripsi "white background, dark text", bukan nilai stylesheet.
  Warna blok stand-in produk adalah perkiraan visual dari nama print-nya, dilabeli
  sebagai stand-in di laporan verifikasi.

## 4. TIPOGRAFI
- TIDAK ADA nama font yang dipublikasikan. Tipografi yang teramati (deskripsi Tole):
  satu sans yang ramah, polos, terasa sedikit membulat; label kecil huruf kapital untuk
  call to action ("SHOP METALLICS", "SHOP *HAPPY MIX*"); nama produk dalam title case;
  harga dalam sans yang sama. Nada kasual dan langsung, dengan asterisk dan kapitalisasi
  yang playful di copy kampanye ("*HAPPY MIX*").
- Berat font: TIDAK tercatat rinci — jangan ditebak sebagai bold/extra-bold; tampilkan
  dengan berat reguler/medium yang teramati (sans polos).
- Huruf kapital semua dipakai untuk: label CTA, H1 halaman anak ("CROSSBODY BAGS",
  "DESIGN AND MATERIALS"), label section Travel System ("5 EXTERIOR POCKETS",
  "INTERIOR ORGANIZATION", "FOR YOUR ESSENTIALS", "TECH ACCESSORIES", "Sable Goods 18 EXCLUSIVE").
- Tidak ada nama font lain yang ditambahkan; build memakai tumpukan system sans.

## 5. LAYOUT UMUM
- Full-width dengan konten yang rapi; bingkai putih, antarmuka mundur supaya produk
  yang bicara. Kartu produk konsisten: foto di atas, lalu nama → harga → "COLOR: X" →
  deskripsi satu baris (pola ini tercatat di semua koleksi).
- Trio card FA26: tiga kolom per baris, dua baris (METALLICS, *HAPPY MIX*).
- Grid produk koleksi: pola kartu berulang (nama, harga, warna, deskripsi); jumlah kolom
  TIDAK tercatat — lihat section 12.
- Radius sudut, bayangan, garis pemisah: TIDAK tercatat rinci — jangan dikarang;
  build memakai tampilan datar minimal (tanpa bayangan berat, tanpa radius besar).
- Footer: daftar tautan datar TANPA heading kolom (berbeda dengan footer berkoloom pada
  umumnya — ini ciri khas yang terverifikasi).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; urutan relatif hero vs trio card
adalah sintesis (lihat section 12):
1. Announcement bar (penawaran ongkir, dua kalimat)
2. Header / nav (wordmark "Sable Goods 18", SHOP, INFO, search, CART (0))
3. Hero — gambar dengan overlay "SHOP / STUDDED BAGS" (tanpa subhead)
4. FA26 trio cards baris 1 — METALLICS (3 kartu, CTA "SHOP METALLICS")
5. FA26 trio cards baris 2 — *HAPPY MIX* (3 kartu, CTA "SHOP *HAPPY MIX*")
6. Instagram strip — "@sablegoods18 Sable Goods 18 FOLLOW" (tercatat 4× — lihat section 12)
7. Footer — newsletter "SIGN UP FOR UPDATES" + SUBSCRIBE, daftar tautan datar,
   Contact: hello@sablegoods18.example

Halaman /collections/crossbody-bags:
1. Announcement bar + header (sama seperti homepage)
2. Breadcrumb: BAGS
3. H1: "CROSSBODY BAGS" (tanpa paragraf intro)
4. Grid produk (daftar produk koleksi ini TIDAK tercatat — lihat section 12)
5. Footer (sama seperti homepage)

Halaman /design-and-materials:
1. Announcement bar + header (sama seperti homepage)
2. H1: "DESIGN AND MATERIALS"
3. Paragraf pertama (verbatim, §7.8)
4. Section: DESIGN — Minimal Waste Design, Designing For Longevity,
   As Few Materials as Possible (isi TIDAK tercatat)
5. Section: MATERIALS — Recycled Nylon, Denim and Recycled Canvas, A Note on Percentages,
   Recycled Mesh & Polyfill, Packaging Materials, Shipping Materials, Bio Dry Packets
   (isi TIDAK tercatat)
6. Section: RECYCLED LEATHER (isi TIDAK tercatat)
7. Section: PRODUCTION & PRODUCT LIFECYCLE (isi TIDAK tercatat)
8. Section: QUESTIONS OR FEEDBACK? (isi TIDAK tercatat)
9. Footer (sama seperti homepage)

Halaman lain (TIDAK dibangun pada pass ini — isi tercatat di §7 sebagai observasi):
- Koleksi All Bags, Purses, Cloud Bags (nama/harga/warna/deskripsi tercatat)
- Travel System (panduan bergambar, isi section tercatat)

## 7. PER SECTION
### 7.1 Announcement bar
- Dua kalimat (verbatim, dari text fetch Tole):
  - "Free shipping on U.S. orders $60+."
  - "Free international shipping to select countries starting at $150+"
- KONFLIK KECIL: Fase 0 menulis keduanya tanpa titik akhir ("Free shipping on U.S.
  orders $60+ / Free international shipping to select countries starting at $150+").
  Build mengikuti Tole (dengan titik, dari text/DOM fetch) — lihat section 12.

### 7.2 Header / nav
- Kiri: wordmark "Sable Goods 18".
- Menu: "SHOP" (mega-menu, isi §2), "INFO" (menu, isi §2). Ikon/pencarian: search.
  Kanan: "CART (0)".
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.
- Tidak ada: kolom pencarian yang terbuka, ikon akun di header, pengalih bahasa,
  toggle gelap/terang, tombol CTA di header.
- Perilaku mega-menu: dropdown saat hover/klik — perilaku persisnya (hover vs klik)
  TIDAK tercatat rinci; di replika dibuka saat hover (perilaku mega-menu standar),
  dicatat sebagai pendekatan di laporan verifikasi.

### 7.3 Hero (homepage)
- Gambar hero (isi foto TIDAK tercatat rinci — hanya diketahui ada gambar) dengan overlay:
  - Label kecil: "SHOP"
  - Teks besar: "STUDDED BAGS"
  - TANPA teks subhead.
- TIDAK ADA tombol selain teks overlay itu sendiri; tidak ada subhead, statistik, atau
  timer di hero.
- Foto hero berhak cipta — di replika diganti stand-in (blok warna/print) dan dicatat
  sebagai perbedaan di laporan verifikasi.

### 7.4 FA26 trio cards — baris 1 (METALLICS)
- Tiga kartu, masing-masing dengan CTA "SHOP METALLICS".
- Label kartu SEPERTI TERCAPTURE di text fetch Tole (kemungkinan alt text gambar,
  BUKAN copy yang terlihat — lihat section 12):
  - Kartu 1: "FA26 downpage trio card 1 1/3"
  - Kartu 2: "Sable Goods 18 2/3"
  - Kartu 3: "Sable Goods 18 3/3"
- Posisi CTA terhadap gambar (di atas gambar / di bawah gambar) TIDAK tercatat.

### 7.5 FA26 trio cards — baris 2 (*HAPPY MIX*)
- Tiga kartu, masing-masing dengan CTA "SHOP *HAPPY MIX*" (asterisk dipertahankan verbatim).
- Label kartu seperti tercapture di text fetch Tole:
  - Kartu 1: "FA26 downpage trio card 1 Go Pouch Set 1/3"
  - Kartu 2: "Sable Goods 18 Standard Sable Goods 18 2/3"
  - Kartu 3: "Sable Goods 18 3D Zip Set 3/3"
- Posisi CTA terhadap gambar TIDAK tercatat.

### 7.6 Instagram strip (homepage)
- Teks (verbatim, dari text fetch Tole): "@sablegoods18 Sable Goods 18 FOLLOW" — tercapture EMPAT KALI
  berturut-turut, menaut ke instagram.com.
- Fase 0 mencatat strip Instagram "@sablegoods18" (tanpa menyebut pengulangan). Build mengikuti
  Tole (4×) karena itu yang tercapture; kemungkinan ini artefak rendering text fetch —
  lihat section 12. JANGAN dideduplikasi menjadi satu (itu "perbaikan" audit format lama,
  dilarang Moy — tiru apa yang tercapture).
- Di footer, Fase 0 juga mencatat strip Instagram "@sablegoods18" — kemungkinan strip yang sama
  dengan §7.6 (bukan strip kedua) — lihat section 12.

### 7.7 Footer
- TANPA heading kolom — daftar tautan datar, dalam urutan tercantum Fase 0:
  Sale, Gift Cards, Account, Shipping, Returns, FAQ, Design and Materials,
  Accessibility, Policies, Code of Conduct, Do Not Sell or Share My Personal Information,
  Wallpapers, Stores, Wholesale, Contact: hello@sablegoods18.example
- Newsletter: heading "SIGN UP FOR UPDATES", field email, tombol "SUBSCRIBE".
  Placeholder field email TIDAK tercatat — jangan dikarang (lihat section 12).
- Baris copyright / tahun TIDAK tercatat — jangan dibuat (lihat section 12).
- URL tiap tautan footer TIDAK tercatat (kecuali Design and Materials →
  /design-and-materials, yang terverifikasi sebagai halaman anak).

### 7.8 Halaman /design-and-materials
- H1 (verbatim): "DESIGN AND MATERIALS"
- Paragraf pertama (verbatim, dari Fase 0):
  "Sable Goods 18 began in 2007 making durable reusable shopping bags. With limited resources in our
  early years, we focused on minimizing waste in our production practices. Today, we continue
  to design for minimal material waste while working with our manufacturers to develop
  products using more recycled materials, and maintaining the quality, function, and value
  our customers expect."
- Section dan sub-section yang tercatat (nama saja — ISI TIDAK TERCATAT, jangan dikarang):
  - DESIGN: Minimal Waste Design, Designing For Longevity, As Few Materials as Possible
  - MATERIALS: Recycled Nylon, Denim and Recycled Canvas, A Note on Percentages,
    Recycled Mesh & Polyfill, Packaging Materials, Shipping Materials, Bio Dry Packets
  - RECYCLED LEATHER
  - PRODUCTION & PRODUCT LIFECYCLE
  - QUESTIONS OR FEEDBACK?

### 7.9 Halaman /collections/crossbody-bags
- Breadcrumb (verbatim): "BAGS"
- H1 (verbatim): "CROSSBODY BAGS"
- TANPA paragraf intro.
- Daftar produk koleksi ini TIDAK TERCATAT di kedua sumber. Di build, grid memakai
  produk dari listing "All Bags" yang tercatat Tole (11 produk, §7.10) sebagai isi
  sementara, dengan penanda eksplisit bahwa keanggotaan produk di koleksi Crossbody Bags
  BELUM TERVERIFIKASI — lihat section 12 dan laporan verifikasi.
- Filter/sort/pagination di halaman koleksi ini TIDAK tercatat — jangan ditambahkan
  (filter print adalah "perbaikan" audit format lama, dilarang Moy).

### 7.10 Koleksi "All Bags" (tercatat Tole, 22 Nov 2026 — TIDAK dibangun sebagai halaman
### sendiri pada pass ini; dipakai sebagai isi grid sementara di §7.9)
Pola kartu: nama produk → harga → "COLOR: X" → deskripsi (bila ada). Semua verbatim:
1. "Medium Nylon Crescent Bag — $56 — COLOR: Black And Cream Polka Dot"
2. "Nylon Bowler Bag — $54 — COLOR: Black And Cream Polka Dot — A bowler bag designed to be
   accessorized. Four charm loops and a clip ring let you accessorize from every angle.
   A wide interior includes a convenient zip pocket and room to carry more than the
   essentials."
3. "Nylon Loaf Bag — $54 — COLOR: Black And Cream Polka Dot — Inspired by the shape of a
   loaf of bread, a clean and simple bag for everyday. Fit your wallet, phone, keys, and a
   water bottle—all secured with a zip closure."
4. "Standard Sable Goods 18 — $16 — COLOR: Chartreuse Paisley — Our original and best selling
   reusable bag isn't just for the grocery store; it goes everywhere and hauls practically
   anything."
5. "Baby Sable Goods 18 — $14 — COLOR: Pop Pink Happy — A smaller version of our original reusable
   shopping bag. Perfect for your lunch, a six pack, extra shoes, or a trip to the corner
   store."
6. "Big Sable Goods 18 — $22 — COLOR: Silver Metallic Polka Dot"
7. "Cloud Carry-On — $96 — COLOR: Market Plaid Blue"
8. "Zip Duck Bag — $46 — COLOR: Trafalgar Square Piet Mondrian — An updated version of our
   Duck Bag, now with a zip top closure to keep your belongings nice and secure."
9. "Everyday Cloud Bag — $68 — COLOR: Black And Cream Polka Dot — An everyday-sized version
   of our Small Cloud Carry-On with all the lightweight functionality of the original."
10. "Nylon Pochette — $44, sale $29 — COLOR: Abstract Floral — A sleek, compact bag featuring
    built-in card slots for organization, metal charm, and adjustable strap."
11. "Nylon Drawstring Bag — $48 — COLOR: Leopard — For special occasions of all kinds. Our
    Drawstring Bag fits exactly what you need without looking overstuffed thanks to a
    cinch-top design."
- Harga sale tercatat sebagai dua angka ("$44, sale $29") — di situs tampil sebagai dua
  angka tanpa label "sale" yang terlihat ("$44 $29"). Build menampilkan harga asli
  dicoret + harga sale, TANPA label "Was … now …" (label itu "perbaikan" audit format
  lama, dilarang Moy).

### 7.11 Koleksi "Purses" (tercatat Tole, 22 Nov 2026 — TIDAK dibangun pada pass ini)
Seleksi, verbatim:
1. "Small Nylon Bowler Bag — $46 — COLOR: Chartreuse — A smaller version of our Nylon
   Bowler Bag, featuring four charm loops and a swivel clasp for accessorizing."
2. "Small Denim Bowler Bag — $50 — COLOR: Washed Black Denim"
3. "Denim Bowler Bag — $58 — COLOR: Washed Black Denim"
4. "Medium Nylon Bowler Bag — $64 — COLOR: Black And Cream Polka Dot"
5. "Mini Nylon Shoulder Bag — $48"
6. "Nylon Shoulder Bag — $62 — COLOR: Studs"
7. "Small Nylon Meringue Bag — $50 — COLOR: Black And Cream Gingham — A compact version of
   our Meringue Bag. Designed to hold its shape and your things with a structured
   twist-top strap."
8. "Nylon Meringue Bag — $60"
9. "Pleated Sable Goods 18 — $32 — COLOR: Azalea Pink Tartan — A special, pleated version of our
   classic Baby Sable Goods 18 shape that can be worn as a dressier, fashion forward catch-all bag."
10. "Cargo Shoulder Bag — $64, sale $28 — COLOR: Boxer Plaid — A baguette style purse with
    two external flap pockets for easy access to your essentials."
11. "Bear Sable Goods 18 — $64, sale $30 — COLOR: Black — Your emotional support Bear Bag. A removable
    strap lets you wear this teddy-shaped style as a crossbody."
12. "Recycled Leather Pochette — $90 — COLOR: Brown — Made from recycled leather, our sleek
    Pochette features built-in card slots for organization, a metal smiley face charm, and
    an adjustable strap."
13. "Small Recycled Leather Bowler Bag — $160, sale $80 — COLOR: Mahogany"
14. "Small Recycled Leather Flat Crescent — $98, sale $75 — COLOR: Dune — The Small Recycled
    Leather Flat Crescent Bag brings the functionality of our best-selling shape into a
    compact, refined silhouette."
15. "Medium Recycled Leather Flat Crescent — $138, sale $90 — COLOR: Black — The Medium
    Recycled Leather Flat Crescent Bag refines our best-selling shape to give you a sleeker,
    more polished option."

### 7.12 Koleksi "Cloud Bags" (tercatat Tole, 22 Nov 2026 — TIDAK dibangun pada pass ini)
Seleksi, verbatim:
1. "Cloud Bag — $62 — COLOR: Navy And Cream Polka Dot"
2. "Small Cloud Carry-On — $78 — COLOR: Black And Cream Polka Dot"
3. "Cloud Carry-On — $96 — COLOR: Market Plaid Blue — Our Cloud Carry-On is the bag to help
   you float away for a weekend… and maybe then some."

### 7.13 Halaman Travel System (tercatat Tole, 22 Nov 2026 — TIDAK dibangun pada pass ini)
Panduan bergaya ilustrasi dengan section produk. Semua copy section, verbatim:
- "Small Cloud Carry-On — For a weekend away, or the optimized personal item. It fits under
  an airplane seat or on top of your roller bag."
- "Cloud Carry-On — For a 4-5 day trip, or as your main carry-on bag. It fits into the
  overhead compartment or over your rolling bag handle. Folds into its interior pocket,
  making it the perfect extra bag to bring souvenirs back from your destination."
- "5 EXTERIOR POCKETS"
- "INTERIOR ORGANIZATION — PACKING CUBE SET: Designed for smaller items like socks and
  t-shirts. Medium size fits up to three pairs of jeans."
- "LARGE PACKING CUBE SET: Designed to fit bulkier items. Large pouch fits two complete
  sweat suits."
- "3D ZIP SET: For shoes & accessories. Attached loops allow pouch to be hung on a door for
  easy access."
- "FOR YOUR ESSENTIALS — SMALL COSMETICS CASE: For your everyday makeup routine. /
  LARGE COSMETICS CASE: Fits your skincare routine and your makeup. / DOPP KIT: Optimized
  for travel. Multiple interior pockets and a large main compartment hold your toothbrush,
  hair essentials and skincare."
- "In-flight organization — GO POUCH SET: For cords and essentials. Expand to hold your
  essentials and lay flat when not in use. / FLAT POUCH SET: Easy access to important
  items. Use the small for your hand cream, lip gloss and sanitizer."
- "TECH ACCESSORIES — PUFFY LAPTOP SLEEVE / PUFFY TABLET SLEEVE: Put your kindle or iPad in
  this case & slide it into the exterior pocket of your Cloud Carry-On for easy access. /
  PUFFY EARBUD CASE: Headphones are an essential for travel. Attach this pouch to your
  keychain so you never lose them again."
- Cross-sell (verbatim): "We recommend combining with: Packing Cube Set, Go Pouch Set,
  Dopp Kit or Cosmetic Case, Puffy Laptop Sleeve."
- Label: "Sable Goods 18 EXCLUSIVE"
- Judul halaman seperti tercatat Tole: "Sable Goods 18 | Travel System" (judul ini dari generation
  prompt format lama Tole — statusnya sebagai H1 live TIDAK terverifikasi; lihat section 12).

## 8. KOMPONEN & INTERAKSI
- Announcement bar: statis, dua kalimat ongkir. Tidak ada tombol dismiss yang terverifikasi
  (tombol dismiss adalah "perbaikan"/tambahan format lama — JANGAN dibuat).
- Mega-menu SHOP: dropdown dengan 7 grup (FEATURED, BAGS, ACCESSORIES, COLLABORATIONS,
  HOME, KIDS, GIFTS). Perilaku buka (hover vs klik) tidak tercatat rinci — build memakai
  hover (standar mega-menu).
- Menu INFO: dropdown dengan grup ABOUT (blurb), SUPPORT, CONNECT, EVERYTHING ELSE.
- Accordion FAQ (6 pertanyaan): model interaksi accordion tercatat di Fase 0, tapi
  pertanyaan, jawaban, dan letak persisnya TIDAK tercatat — tidak dibangun pada pass ini.
- Hero overlay "SHOP / STUDDED BAGS": teks di atas gambar; tanpa subhead; tanpa tombol
  tambahan.
- Trio cards: gambar + CTA "SHOP METALLICS" / "SHOP *HAPPY MIX*" (posisi CTA terhadap
  gambar tidak tercatat — build menaruh CTA di bawah gambar, dicatat sebagai pendekatan).
- Kartu produk: pola nama → harga → "COLOR: X" → deskripsi; harga sale dua angka
  (asli dicoret + sale), tanpa label "sale"/"Was … now …" yang terlihat.
- Instagram strip: "@sablegoods18 Sable Goods 18 FOLLOW" (4× seperti tercapture) menaut ke instagram.com.
- Newsletter footer: field email + tombol "SUBSCRIBE" (perilaku submit TIDAK terverifikasi;
  di replika form tidak mengirim ke mana pun).
- Cart: "CART (0)" statis; halaman keranjang/checkout tidak terverifikasi dan tidak dibangun.
- Search: ikon/pencarian di header; fungsi pencarian TIDAK terverifikasi — di replika
  hanya ikon, tanpa fungsi pencarian yang dibangun.
- Animasi: TIDAK ada animasi yang tercatat (tidak ada scramble/glitch, odometer, carousel,

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 8 gerakan. Belum teramati: 10 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hover lift kartu produk | hover | Kartu produk terangkat lembut saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Pemilihan swatch warna update gambar + label "COLOR:" | klik | Pilih swatch warna memperbarui gambar produk dan label "COLOR:" | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Print filter animasikan reflow grid | klik | Filter print menganimasikan penataan ulang grid | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Trio cards zoom gambar lembut saat hover | hover | Kartu trio membesarkan gambar dengan lembut saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Announcement bar dismissible | klik | Bar pengumuman bisa ditutup | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Accordion FAQ (6 pertanyaan) buka/tutup | klik | Klik pertanyaan membuka/menutup jawaban; pertanyaan, jawaban, dan letak persis tidak tercatat | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 7 | Mega-menu SHOP buka | klik | Klik "SHOP" membuka menu putih full-width di atas halaman; halaman di belakang dimmed abu; tekan Escape menutupnya dan mengembalikan halaman | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 8 | Efek scramble/glitch | auto | Tidak ada scramble/glitch yang tercatat | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 9 | Elemen video/audio/peta/3D | auto | Tidak ada video/audio/peta/3D; tidak ada elemen video atau canvas di halaman | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 10 | Toggle gelap/terang | klik | Tidak ada toggle gelap/terang; tema terang | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 11 | Loader/preloader | load | Tidak diketahui apakah ada loader saat halaman dimuat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama |
| 12 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header |
| 13 | Nama swatch warna saat hover | hover | Nama swatch diduga hanya terlihat saat hover; tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover swatch warna, catat apakah namanya muncul |
| 14 | Announcement bar rotator | auto | Banner satu baris paling atas menukar pesan: "Free shipping on U.S. orders $60+." → "Free international shipping to select countries starting at $150+"; hanya strip 30 px atas yang berubah dalam 4 detik (257/6.400 pixel yang di-sample di sana; 0 perubahan di tempat lain) | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 15 | Hero "Next slide" | klik | Klik "Next slide" di hero tidak menghasilkan perubahan terlihat: hero tetap pada gambar split "STUDDED BAGS" yang sama (model kiri, close-up tas studded kanan) di tampilan langsung setelah klik; jangan simpulkan hero tidak punya slide | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Next slide" berulang / amati apakah hero punya slide lain dan mengapa klik di sini tidak menghasilkan perubahan |
| 16 | Product-card hover swap + tombol "ADD TO CART" | hover | Hover produk (mis. Standard Sable Goods 18 – Pop Pink Happy) menukar gambar kartu ke foto kedua (model memegang tas pink smiley) dan tombol pill "ADD TO CART" muncul di atas bawah gambar | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 17 | Instagram strip marquee "FOLLOW Sable Goods 18 @sablegoods18" | auto | Teks "FOLLOW Sable Goods 18 @sablegoods18" dan gambar berulang tiga kali sebaris, konsisten dengan marquee looping, tapi gerakan horizontal tidak terkonfirmasi dalam window berwaktu | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati strip dalam window berwaktu lebih lama dan konfirmasi gerakan horizontal marquee |
| 18 | Scroll / lazy loading placeholder abu | scroll | Gambar produk di bawah fold ter-load sebagai placeholder abu dulu, lalu resolve jadi foto; tidak ada fade/slide-in reveal yang tertangkap (loading, bukan reveal yang didesain) | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |

  scroll-pinned). Hover lift pada kartu dan zoom pada trio card adalah TAMBAHAN dari
  generation prompt format lama Tole — JANGAN dibangun (tidak terobservasi).
- State komponen: empty/loading/error/hover sistematis TIDAK tercatat. Filter/sort/search,
  pagination/load more/infinite scroll — TIDAK tercatat di halaman yang direplikasi.
## 9. ALUR (jika ada)
- Alur belanja yang teramati: announcement bar → hero/trio card kampanye → browsing
  koleksi per kategori (Bags, Purses, Cloud Bags, Travel) → halaman produk → keranjang.
  Halaman produk, keranjang, dan checkout TIDAK terverifikasi dan TIDAK dibangun pada
  pass ini — alur berhenti di halaman koleksi.
- Alur Travel System (panduan): baca panduan per jenis trip → rekomendasi kombinasi
  produk ("We recommend combining with: …") → ke produk terkait. Halaman ini tidak
  dibangun pada pass ini.
- Tidak ada form yang dikirim dan tidak ada transaksi yang dilakukan saat observasi.
- Newsletter: field email + SUBSCRIBE (pesan sukses/error TIDAK tercatat).

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile
  BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Elemen paling berisiko di layar sempit (per catatan Tole, belum terverifikasi): trio card
  tiga kolom dan panduan Travel System yang panjang.

## 11. YANG TIDAK ADA
- TIDAK ADA tombol CTA di hero selain teks overlay "SHOP / STUDDED BAGS"; tidak ada
  subhead, statistik, atau timer di hero.
- TIDAK ADA baris bestsellers dan TIDAK ADA strip cerita merek di homepage seperti yang
  tercapture (homepage yang terverifikasi hanya: announcement bar, header, hero, dua
  baris trio card, strip Instagram, footer). Rekomendasi audit format lama Tole untuk
  MENAMBAH bestsellers row dan brand-story strip SENGAJA tidak diterapkan — aturan Moy:
  tiru situs apa adanya, jangan tambah.
- TIDAK ADA filter/sort print/warna di grid koleksi (rekomendasi audit format lama —
  sengaja tidak diterapkan).
- TIDAK ADA label "Was $X, now $Y" pada harga sale (rekomendasi audit format lama —
  sengaja tidak diterapkan; situs menampilkan dua angka).
- TIDAK ADA heading kolom di footer (footer berupa daftar datar).
- TIDAK ADA video, audio, peta, penampil 3D, atau embed di halaman yang direplikasi
  (terkonfirmasi Fase 0).
- TIDAK ADA pengalih bahasa; TIDAK ADA toggle gelap/terang (terkonfirmasi Fase 0).
- TIDAK ADA popup, modal, atau banner cookie yang teramati selama kunjungan.
- TIDAK ADA testimonial/quote (terkonfirmasi Fase 0).
- TIDAK ADA tombol dismiss di announcement bar (tidak terverifikasi).
- TIDAK ADA halaman /shop/bags — URL itu 404; URL kategori yang benar
  /collections/crossbody-bags.
- Keranjang/checkout dan halaman produk TIDAK dibangun (tidak terverifikasi).
- Halaman login ("Account") TIDAK dibangun (tidak dimasuki saat observasi).

## 12. YANG BELUM PASTI
- KONFLIK §8A REVISI 23 NOV 2026 (observasi live batch 5, 23 Nov 2026):
  - Mega-menu SHOP: pendekatan lama di §8/§8A (buka saat hover) TIDAK terverifikasi — live dibuka dengan KLIK "SHOP", halaman di belakang dimmed abu, dan ditutup dengan Escape. Perilaku hover vs klik kini tercatat sebagai klik.
  - Announcement bar: klaim lama "statis" dan "dismissible" TIDAK terverifikasi — live bar berputar otomatis menukar dua kalimat ongkir ("Free shipping on U.S. orders $60+." → "Free international shipping to select countries starting at $150+"); interval rotasi tidak diukur; tidak ada tombol dismiss yang teramati.
  - Hover kartu produk: klaim lama "hover lift" TIDAK terverifikasi — perilaku hover live yang teramati adalah swap gambar kartu ke foto kedua + munculnya tombol pill "ADD TO CART" (§8A baris 16), bukan lift.
  - Trio cards zoom saat hover, pemilihan swatch warna, dan print filter reflow grid: tetap TIDAK terverifikasi setelah observasi live 23 Nov 2026 — ketiganya klaim generation prompt lama, bukan fakta teramati.
  - Hero "Next slide": kontrol ini tidak ada di spesifikasi lama; klik live 23 Nov 2026 tidak menghasilkan perubahan terlihat — status BELUM TERAMATI, jangan simpulkan hero tidak punya slide.
  - Instagram strip: live teramati berulang TIGA kali sebaris ("FOLLOW Sable Goods 18 @sablegoods18"), bukan empat kali seperti tercapture Tole; gerakan marquee horizontal belum terkonfirmasi — status BELUM TERAMATI.
  - Tidak ada video/canvas di halaman terkonfirmasi live 23 Nov 2026; gambar di bawah fold memakai placeholder abu saat lazy loading (bukan reveal yang didesain).
- KONFLIK ANNOUNCEMENT BAR: Tole (text fetch) mencatat titik akhir pada kedua kalimat
  ("Free shipping on U.S. orders $60+." / "…starting at $150+"); Fase 0 menulis tanpa
  titik. Build mengikuti Tole. Perlu cek ulang live.
- Label trio card ("FA26 downpage trio card 1 1/3", "Sable Goods 18 2/3", "Sable Goods 18 3/3", "FA26
  downpage trio card 1 Go Pouch Set 1/3", "Sable Goods 18 Standard Sable Goods 18 2/3", "Sable Goods 18 3D Zip Set
  3/3"): seperti tercapture di text fetch — kemungkinan besar alt text / label gambar,
  BUKAN copy yang terlihat di halaman. Di build dipakai sebagai alt text gambar stand-in,
  bukan teks terlihat. Perlu verifikasi visual apakah label ini tampil di halaman.
- Posisi CTA trio card terhadap gambar (di atas/di bawah gambar) TIDAK tercatat; build
  menaruh CTA di bawah gambar sebagai pendekatan.
- Urutan relatif hero vs trio card di homepage adalah SINTESIS: Tole tidak menangkap isi
  gambar hero (hanya fragmen "SHOP" dan "STUDDED BAGS"); Fase 0 mengonfirmasi hero
  bergambar dengan overlay itu. Penempatan hero sebelum trio card mengikuti urutan
  halaman yang wajar, belum terverifikasi persis.
- Instagram strip: Tole mencatat "@sablegoods18 Sable Goods 18 FOLLOW" 4× berturut-turut; Fase 0 hanya
  mencatat strip "@sablegoods18". Empat pengulangan itu bisa jadi artefak text fetch. Build
  mengikuti Tole (4×). Fase 0 juga mencatat strip Instagram di area footer — kemungkinan
  strip yang sama dengan §7.6, bukan strip kedua; belum terverifikasi.
- Sisa homepage di bawah fold (bestsellers, story, sustainability, footer lengkap)
  TIDAK tercapture di text fetch Tole — "tidak ada" di §11 hanya berarti "tidak
  terverifikasi ada", kecuali yang dikonfirmasi Fase 0 (footer, tanpa testimonial).
  Perlu observasi ulang homepage lengkap (scroll sampai bawah) untuk memastikan tidak ada
  section lain di antara trio card, strip Instagram, dan footer.
- Daftar produk koleksi /collections/crossbody-bags TIDAK tercatat di kedua sumber.
  Grid di build memakai 11 produk listing "All Bags" Tole sebagai isi sementara dengan
  penanda — keanggotaan produk di koleksi Crossbody Bags BELUM TERVERIFIKASI.
- Jumlah kolom grid produk koleksi TIDAK tercatat.
- Isi body tiap sub-section halaman Design & Materials TIDAK tercatat (hanya nama
  section/sub-section dan paragraf pertama).
- Accordion FAQ (6 pertanyaan): pertanyaan, jawaban, dan letak persis (menu INFO vs
  halaman General FAQ) TIDAK tercatat. Tidak dibangun pada pass ini.
- Isi item grup mega-menu SHOP: ACCESSORIES, KIDS, GIFTS — TIDAK tercatat (hanya nama grup).
- URL tiap item mega-menu dan tiap tautan footer TIDAK tercatat (kecuali Design &
  Materials → /design-and-materials dan Crossbody Bags → /collections/crossbody-bags).
- Placeholder field email newsletter, pesan sukses/error newsletter — TIDAK tercatat.
- Baris copyright / tahun footer — TIDAK tercatat; tidak dibangun.
- Perilaku header saat scroll (fixed? menyusut? hilang?) — TIDAK tercatat.
- Perilaku buka mega-menu/menu INFO (hover vs klik) — TIDAK tercatat rinci.
- Judul halaman (title tag) tiap halaman — TIDAK tercatat.
- Judul "Sable Goods 18 | Travel System" — dari generation prompt format lama Tole; statusnya
  sebagai H1 live TIDAK terverifikasi.
- Fakta merek dari Wikipedia dalam catatan Tole (didirikan 2007; tas asli $8; setara tiga
  kantong plastik; 40% recycled ripstop nylon; tahan 50 pounds/23 kg; kolaborasi Collina
  Strada, Sandy Liang, Julia Heuer, Molly Goddard, Sanrio, Disney, Major League Baseball;
  lini recycled-leather musim semi 2025): BUKAN copy situs — JANGAN dipakai sebagai teks
  halaman. Tidak dibangun.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada;
  jangan asumsikan.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login ("Account"), keranjang, checkout, halaman produk: isi tidak
  teramati, tidak dibangun.
- Konten dinamis: harga/stok adalah snapshot observasi 22 Nov 2026, bukan live.
- Foto/gambar berhak cipta: foto produk, foto hero, dan foto trio card tidak bisa disalin
  mentah — replika memakai blok stand-in berwarna/print dari nama print yang tercatat,
  dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Semua warna dan font: TIDAK ADA hex atau nama font yang dipublikasikan; nilai di build
  adalah deskripsi + perkiraan visual, bukan nilai stylesheet.
