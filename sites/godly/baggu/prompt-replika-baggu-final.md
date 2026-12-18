# PROMPT FINAL — REPLIKA 1:1 Sable Goods 18 (sablegoods18.example)
# URL: https://sablegoods18.example
# JENIS SITUS: E-commerce (toko online tas & aksesori, Shopify)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch) | Fase 0: 22 Nov 2026,
# 21:20–21:31 WIB (browser)
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan untuk situs ini — warna di
# bawah ini adalah DESKRIPSI + perkiraan visual, bukan nilai stylesheet. Harga/stok =
# SNAPSHOT 22 Nov 2026, bukan nilai live.
# Spesifikasi lengkap: replika-baggu-spesifikasi.md. Laporan perbedaan:
# replika-baggu-laporan-beda.md. Replika hasil build:
# Sable Goods 18/index.html, Sable Goods 18/crossbody-bags.html, Sable Goods 18/design-and-materials.html.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Sable Goods 18 (https://sablegoods18.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks,
angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Free shipping on U.S. orders $60+." tetap begitu.
  "Sable Goods 18 makes simple, playful things for everyday living." tetap begitu.
  "SHOP *HAPPY MIX*" tetap dengan asterisk. "Our original and best selling reusable bag
  isn't just for the grocery store; it goes everywhere and hauls practically anything."
  tetap begitu.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Nama warna "Black And Cream Polka Dot" tetap begitu
  (bukan "Black and Cream Polka Dot"). "Trafalgar Square Piet Mondrian" tetap begitu.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "$16" jangan jadi "$15". "$44, sale $29" jangan
  jadi "$44, sale $30". "2007" jangan jadi tahun lain. Harga adalah snapshot 22 Nov 2026.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah bestsellers row dan
  brand-story strip di homepage; JANGAN tambah label "Was $X, now $Y" pada harga sale;
  JANGAN tambah filter/sort print/warna; JANGAN dedupe strip Instagram menjadi satu;
  JANGAN tambah tombol dismiss di announcement bar; JANGAN tambah hover lift/zoom —
  semua itu rekomendasi audit format lama Tole, BUKAN situs asli. JANGAN bangun
  /shop/bags — URL itu 404; URL kategori yang benar adalah /collections/crossbody-bags.
- JANGAN UBAH MODEL INTERAKSI. Accordion FAQ (6 pertanyaan) aslinya accordion — jangan
  dibuat tampil semua sekaligus; karena pertanyaan/jawabannya tidak tercatat, jangan
  dibangun dulu. Kartu produk aslinya pola nama → harga → "COLOR: X" → deskripsi —
  jangan diubah urutannya.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page: homepage +
  /collections/crossbody-bags + /design-and-materials; jangan jadikan satu halaman
  panjang, jangan tambah halaman All Bags/Purses/Cloud Bags/Travel System/produk/
  keranjang/checkout yang isinya tidak dibangun pada pass ini.
- JANGAN PINDAH ELEMEN. Strip Instagram "@sablegoods18" tetap di posisinya (setelah trio card,
  sebelum footer). Breadcrumb "BAGS" tetap di atas H1 "CROSSBODY BAGS".
- JANGAN UBAH BERAT FONT. Tipografi aslinya satu sans polos yang ramah — jangan dibuat
  extra-bold. Tidak ada nama font yang dipublikasikan; jangan karang nama font.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi scramble/glitch yang tercatat —
  jangan tambahkan.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Foto produk/hero/trio card berhak cipta — pakai
  blok stand-in pola print/warna dari nama print yang tercatat; catat itu sebagai
  perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Sable Goods 18 — https://sablegoods18.example — E-commerce (toko online tas & aksesori, Shopify).
Observasi: Fase 1 (Tole) 22 Nov 2026 (text/DOM fetch; home page hanya tercapture
sebagian) + Fase 0 22 Nov 2026, 21:20–21:31 WIB (browser).

## 2. PETA SITUS
Multi-page. Homepage https://sablegoods18.example Header: SHOP (mega-menu), INFO (menu),
search, CART (0); announcement bar ongkir.
- Mega-menu SHOP: FEATURED (Studded Bags, 2025 Gift Guide, New Arrivals, Best Sellers,
  Last Chance, Sale, Tote Bags, Fanny Packs, Crossbody Bags); BAGS (ALL, Crossbody,
  Tote Bags, Shoulder Bags, Backpacks, Travel Bags, Fanny Packs, Pouches & Cases,
  Small Bags); ACCESSORIES (isi tidak tercatat); COLLABORATIONS (MoMA, Paws, Peanuts,
  Hello Kitty and Friends, The Met, Smiley®, Sable Goods 18 x Crayola, Sable Goods 18 x Miffy,
  Sable Goods 18 x Sesame Street, Sable Goods 18 x Aelfie, Sable Goods 18 x Sandy Liang, Sable Goods 18 x Collina Strada,
  Sable Goods 18 x Camp); HOME (Towels, Napkins, Tablecloths, Pouches & Cases, Reusable Bags,
  Laptop Sleeves, Sunglasses, Socks, Hats, Scarves, Candle, Stationery, Dog, Wallets,
  Key Chains, Wallpapers!); KIDS (isi tidak tercatat); GIFTS (isi tidak tercatat).
- Menu INFO: ABOUT — "Sable Goods 18 makes simple, playful things for everyday living.";
  SUPPORT (General FAQ, Shipping, Returns); CONNECT (Contact, Careers, Stores);
  EVERYTHING ELSE (Design & Materials, Wallpapers!); accordion FAQ (6 pertanyaan —
  pertanyaan dan letak tidak tercatat).
- Footer TANPA heading kolom — daftar datar: Sale, Gift Cards, Account, Shipping,
  Returns, FAQ, Design and Materials, Accessibility, Policies, Code of Conduct,
  Do Not Sell or Share My Personal Information, Wallpapers, Stores, Wholesale,
  Contact: hello@sablegoods18.example; newsletter "SIGN UP FOR UPDATES" + SUBSCRIBE; strip
  Instagram "@sablegoods18".
- Halaman anak: /collections/crossbody-bags (H1 "CROSSBODY BAGS", breadcrumb BAGS,
  tanpa intro); /design-and-materials (H1 "DESIGN AND MATERIALS" + paragraf pertama).
  URL /shop/bags 404 — JANGAN dibangun. Login ("Account") tidak dimasuki.
- Konten editorial STATIS + commerce live (harga $16–$180, harga sale, snapshot
  22 Nov 2026). Tidak ada video/audio/peta/3D. Inggris saja, USD. Tema terang,
  tanpa toggle. Tidak ada testimonial/quote.

## 3. PALET WARNA (deskripsi — TIDAK ADA hex yang dipublikasikan)
Latar putih, teks gelap; warna datang dari produk (print). Nama print yang tercatat:
Chartreuse, Pop Pink Happy, Black And Cream Polka Dot, Black And Cream Gingham,
Leopard, Azalea Pink Tartan, Boxer Plaid, Chartreuse Paisley, Silver Metallic Polka Dot,
Golden Pears, Winter Gourd, Dolphins, Dancing Star, Cherries, Strawberry Blossom,
Lambs, Trafalgar Square Piet Mondrian, Market Plaid Blue, Abstract Floral,
Washed Black Denim, Studs, Black, Brown, Mahogany, Dune, Navy And Cream Polka Dot.
Cerita musiman FA26: "STUDDED BAGS" dan "METALLICS". Nilai di build (#ffffff /
#111111) adalah PERKIRAAN VISUAL dari deskripsi, bukan nilai stylesheet.

## 4. TIPOGRAFI
Satu sans yang ramah, polos, sedikit membulat (deskripsi — tidak ada nama font yang
dipublikasikan). Label CTA huruf kapital kecil ("SHOP METALLICS", "SHOP *HAPPY MIX*");
nama produk title case; harga sans yang sama. Huruf kapital semua untuk H1 halaman
anak dan label section Travel System. Berat font tidak tercatat rinci — jangan ditebak.

## 5. LAYOUT UMUM
Bingkai putih, antarmuka mundur, produk yang bicara. Kartu produk konsisten: foto,
lalu nama → harga → "COLOR: X" → deskripsi. Trio card FA26: tiga kolom × dua baris.
Footer daftar datar TANPA heading kolom. Radius/bayangan/garis tidak tercatat rinci —
tampilan datar minimal.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Announcement bar → Header (Sable Goods 18, SHOP, INFO, search, CART (0)) → Hero (gambar +
overlay "SHOP / STUDDED BAGS", tanpa subhead) → Trio baris 1 METALLICS (3 kartu,
CTA "SHOP METALLICS") → Trio baris 2 *HAPPY MIX* (3 kartu, CTA "SHOP *HAPPY MIX*") →
Instagram strip ("@sablegoods18 Sable Goods 18 FOLLOW" 4×) → Footer (newsletter + tautan datar).
(Urutan hero vs trio card adalah sintesis — lihat §12.)
- /collections/crossbody-bags: announcement + header → breadcrumb "BAGS" →
  H1 "CROSSBODY BAGS" (tanpa intro) → grid produk → footer.
- /design-and-materials: announcement + header → H1 "DESIGN AND MATERIALS" →
  paragraf pertama → section DESIGN / MATERIALS / RECYCLED LEATHER /
  PRODUCTION & PRODUCT LIFECYCLE / QUESTIONS OR FEEDBACK? → footer.

## 7. PER SECTION (teks verbatim)
### Announcement bar
"Free shipping on U.S. orders $60+." / "Free international shipping to select countries
starting at $150+" (dengan titik, mengikuti Tole; Fase 0 menulis tanpa titik — lihat §12).

### Header
Kiri: wordmark "Sable Goods 18". Menu "SHOP" (mega-menu, isi §2) dan "INFO" (menu, isi §2).
Search, "CART (0)". Perilaku header saat scroll dan perilaku buka menu (hover vs klik)
TIDAK tercatat.

### Hero
Gambar dengan overlay: label kecil "SHOP", teks besar "STUDDED BAGS". TANPA subhead,
tanpa tombol tambahan. Foto asli diganti stand-in.

### FA26 trio cards
Baris 1 (METALLICS), CTA "SHOP METALLICS" per kartu. Baris 2 (*HAPPY MIX*),
CTA "SHOP *HAPPY MIX*" per kartu. Label kartu seperti tercapture di text fetch
(kemungkinan alt text, bukan copy terlihat): "FA26 downpage trio card 1 1/3",
"Sable Goods 18 2/3", "Sable Goods 18 3/3", "FA26 downpage trio card 1 Go Pouch Set 1/3",
"Sable Goods 18 Standard Sable Goods 18 2/3", "Sable Goods 18 3D Zip Set 3/3" — dipakai sebagai alt text,
bukan teks terlihat. Posisi CTA terhadap gambar TIDAK tercatat.

### Instagram strip
"@sablegoods18 Sable Goods 18 FOLLOW" 4× berturut-turut, menaut ke instagram.com. Jangan dideduplikasi.

### Footer
TANPA heading kolom — daftar datar (urutan tercantum Fase 0): Sale, Gift Cards,
Account, Shipping, Returns, FAQ, Design and Materials, Accessibility, Policies,
Code of Conduct, Do Not Sell or Share My Personal Information, Wallpapers, Stores,
Wholesale, Contact: hello@sablegoods18.example. Newsletter: "SIGN UP FOR UPDATES" + field email
+ "SUBSCRIBE". Baris copyright TIDAK tercatat.

### /collections/crossbody-bags
Breadcrumb "BAGS". H1 "CROSSBODY BAGS". TANPA paragraf intro. Daftar produk koleksi
ini TIDAK tercatat — grid di build memakai 11 produk listing "All Bags" (Tole,
22 Nov 2026) sebagai isi sementara dengan penanda (lihat §12). Pola kartu:
nama → harga → "COLOR: X" → deskripsi. Harga sale dua angka (asli dicoret + sale),
TANPA label "Was … now …".
Produk (verbatim): "Medium Nylon Crescent Bag — $56 — COLOR: Black And Cream Polka Dot";
"Nylon Bowler Bag — $54 — COLOR: Black And Cream Polka Dot — A bowler bag designed to be
accessorized. Four charm loops and a clip ring let you accessorize from every angle. A wide
interior includes a convenient zip pocket and room to carry more than the essentials.";
"Nylon Loaf Bag — $54 — COLOR: Black And Cream Polka Dot — Inspired by the shape of a loaf
of bread, a clean and simple bag for everyday. Fit your wallet, phone, keys, and a water
bottle—all secured with a zip closure."; "Standard Sable Goods 18 — $16 — COLOR: Chartreuse Paisley —
Our original and best selling reusable bag isn't just for the grocery store; it goes
everywhere and hauls practically anything."; "Baby Sable Goods 18 — $14 — COLOR: Pop Pink Happy — A
smaller version of our original reusable shopping bag. Perfect for your lunch, a six pack,
extra shoes, or a trip to the corner store."; "Big Sable Goods 18 — $22 — COLOR: Silver Metallic
Polka Dot"; "Cloud Carry-On — $96 — COLOR: Market Plaid Blue"; "Zip Duck Bag — $46 —
COLOR: Trafalgar Square Piet Mondrian — An updated version of our Duck Bag, now with a zip
top closure to keep your belongings nice and secure."; "Everyday Cloud Bag — $68 —
COLOR: Black And Cream Polka Dot — An everyday-sized version of our Small Cloud Carry-On
with all the lightweight functionality of the original."; "Nylon Pochette — $44, sale $29 —
COLOR: Abstract Floral — A sleek, compact bag featuring built-in card slots for organization,
metal charm, and adjustable strap."; "Nylon Drawstring Bag — $48 — COLOR: Leopard — For
special occasions of all kinds. Our Drawstring Bag fits exactly what you need without looking
overstuffed thanks to a cinch-top design."

### /design-and-materials
H1 "DESIGN AND MATERIALS". Paragraf pertama: "Sable Goods 18 began in 2007 making durable reusable
shopping bags. With limited resources in our early years, we focused on minimizing waste in
our production practices. Today, we continue to design for minimal material waste while
working with our manufacturers to develop products using more recycled materials, and
maintaining the quality, function, and value our customers expect."
Section/sub-section (nama saja — isi TIDAK tercatat, jangan dikarang): DESIGN (Minimal
Waste Design, Designing For Longevity, As Few Materials as Possible); MATERIALS (Recycled
Nylon, Denim and Recycled Canvas, A Note on Percentages, Recycled Mesh & Polyfill,
Packaging Materials, Shipping Materials, Bio Dry Packets); RECYCLED LEATHER;
PRODUCTION & PRODUCT LIFECYCLE; QUESTIONS OR FEEDBACK?

### Koleksi lain & Travel System (tercatat, TIDAK dibangun pada pass ini)
- Purses (15 produk, verbatim — lihat spesifikasi §7.11): Small Nylon Bowler Bag $46,
  Small Denim Bowler Bag $50, Denim Bowler Bag $58, Medium Nylon Bowler Bag $64,
  Mini Nylon Shoulder Bag $48, Nylon Shoulder Bag $62, Small Nylon Meringue Bag $50,
  Nylon Meringue Bag $60, Pleated Sable Goods 18 $32, Cargo Shoulder Bag $64 sale $28,
  Bear Sable Goods 18 $64 sale $30, Recycled Leather Pochette $90,
  Small Recycled Leather Bowler Bag $160 sale $80,
  Small Recycled Leather Flat Crescent $98 sale $75,
  Medium Recycled Leather Flat Crescent $138 sale $90.
- Cloud Bags (3 produk, verbatim — lihat spesifikasi §7.12): Cloud Bag $62,
  Small Cloud Carry-On $78, Cloud Carry-On $96.
- Travel System (copy section verbatim — lihat spesifikasi §7.13): "Small Cloud Carry-On —
  For a weekend away, or the optimized personal item. It fits under an airplane seat or on
  top of your roller bag." / "Cloud Carry-On — For a 4-5 day trip, or as your main carry-on
  bag. …" / "5 EXTERIOR POCKETS" / "INTERIOR ORGANIZATION — PACKING CUBE SET: …" /
  "FOR YOUR ESSENTIALS — SMALL COSMETICS CASE: …" / "In-flight organization — GO POUCH SET: …" /
  "TECH ACCESSORIES — PUFFY LAPTOP SLEEVE / PUFFY TABLET SLEEVE: …" / "We recommend
  combining with: Packing Cube Set, Go Pouch Set, Dopp Kit or Cosmetic Case, Puffy Laptop
  Sleeve." / Label "Sable Goods 18 EXCLUSIVE".

## 8. KOMPONEN & INTERAKSI
- Announcement bar statis (tanpa tombol dismiss yang terverifikasi).
- Mega-menu SHOP (7 grup) + menu INFO (ABOUT blurb, SUPPORT, CONNECT, EVERYTHING ELSE);
  perilaku buka tidak tercatat rinci — hover sebagai pendekatan.
- Accordion FAQ (6 pertanyaan): model accordion tercatat, pertanyaan/jawaban/letak
  TIDAK tercatat — tidak dibangun pada pass ini.
- Hero overlay "SHOP / STUDDED BAGS" (tanpa subhead, tanpa tombol tambahan).
- Trio cards: gambar + CTA (posisi CTA tidak tercatat — di bawah gambar sebagai pendekatan).
- Kartu produk: nama → harga → "COLOR: X" → deskripsi; sale dua angka tanpa label.
- Instagram strip 4× menaut ke instagram.com. Newsletter: field email + "SUBSCRIBE"
  (perilaku submit tidak terverifikasi). Cart "CART (0)" statis. Search: hanya ikon,
  fungsi tidak terverifikasi.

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

- Filter/sort/search, pagination/load more — TIDAK tercatat di halaman yang direplikasi.

## 9. ALUR
Announcement bar → hero/trio kampanye → browsing koleksi → halaman produk → keranjang.
Halaman produk, keranjang, checkout TIDAK terverifikasi dan TIDAK dibangun — alur
berhenti di halaman koleksi. Travel System: panduan per jenis trip → rekomendasi
kombinasi produk. Tidak ada form yang dikirim / transaksi saat observasi.

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak
dari desktop.

## 11. YANG TIDAK ADA
Tidak ada tombol CTA di hero selain overlay "SHOP / STUDDED BAGS"; tidak ada subhead/
statistik/timer di hero; tidak ada bestsellers row dan strip cerita merek di homepage
(rekomendasi audit format lama — sengaja tidak diterapkan); tidak ada filter/sort
print/warna; tidak ada label "Was $X, now $Y"; tidak ada heading kolom di footer;
tidak ada video/audio/peta/3D/embed; tidak ada pengalih bahasa; tidak ada toggle
gelap/terang; tidak ada popup/modal/banner cookie; tidak ada testimonial/quote;
tidak ada tombol dismiss di announcement bar; tidak ada /shop/bags (404);
keranjang/checkout/halaman produk/login tidak dibangun.

## 12. YANG BELUM PASTI
- KONFLIK announcement bar: Tole mencatat titik akhir; Fase 0 tanpa titik. Build
  mengikuti Tole.
- Label trio card kemungkinan alt text, bukan copy terlihat — dipakai sebagai alt text.
- Posisi CTA trio card terhadap gambar — tidak tercatat.
- Urutan relatif hero vs trio card — sintesis, belum terverifikasi persis.
- Instagram strip 4× — kemungkinan artefak text fetch; build mengikuti Tole.
- Sisa homepage di bawah fold — tidak tercapture; mungkin ada section lain.
- Daftar produk koleksi Crossbody Bags — TIDAK tercatat; grid memakai listing All Bags
  sebagai isi sementara dengan penanda.
- Jumlah kolom grid produk — tidak tercatat.
- Isi body tiap sub-section Design & Materials — tidak tercatat (hanya nama + paragraf pertama).
- Accordion FAQ (6 pertanyaan): pertanyaan, jawaban, letak — tidak tercatat.
- Isi item grup mega-menu ACCESSORIES, KIDS, GIFTS — tidak tercatat.
- URL tiap item mega-menu dan tautan footer — tidak tercatat (kecuali Design &
  Materials dan Crossbody Bags). Placeholder email newsletter, pesan sukses/error,
  baris copyright — tidak tercatat.
- Perilaku header saat scroll, perilaku buka menu (hover vs klik), title tag — tidak tercatat.
- Judul "Sable Goods 18 | Travel System" — dari generation prompt format lama Tole; status H1 live
  tidak terverifikasi.
- Fakta merek Wikipedia (tas asli $8, setara tiga kantong plastik, 40% recycled ripstop
  nylon, tahan 50 pounds/23 kg, kolaborasi) — BUKAN copy situs, jangan dipakai sebagai
  teks halaman.
- Loader/preloader — tidak disebutkan di kedua sumber; tidak terverifikasi apakah ada.
- Layout tablet/mobile — belum terverifikasi. Account/keranjang/checkout/halaman produk —
  tidak teramati, tidak dibangun.
- Foto/gambar berhak cipta: tidak bisa disalin mentah — pakai stand-in pola print/warna,
  catat sebagai perbedaan.
- Semua warna dan font: TIDAK ADA hex atau nama font yang dipublikasikan; nilai di build
  adalah deskripsi + perkiraan visual.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk
"menambah-nambah" di luar spesifikasi.
- Homepage: Sable Goods 18/index.html — announcement bar, header, hero, 2 baris trio card,
  strip Instagram 4×, footer.
- Koleksi: Sable Goods 18/crossbody-bags.html — breadcrumb "BAGS", H1 "CROSSBODY BAGS",
  tanpa intro, grid 11 produk All Bags dengan penanda (keanggotaan belum terverifikasi).
- Design & Materials: Sable Goods 18/design-and-materials.html — H1 + paragraf pertama verbatim,
  nama section/sub-section + penanda "[Body text not recorded]".
- Halaman All Bags / Purses / Cloud Bags / Travel System / produk / keranjang / checkout /
  Account: TIDAK dibangun pada pass ini; tautan ke halaman tersebut memakai href "#"
  dengan komentar penjelas.
- Teknologi: HTML + CSS + JS, satu file per halaman, self-contained, inline CSS+JS.
- Foto berhak cipta: pakai blok stand-in pola print/warna dari nama print yang tercatat,
  catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section
demi section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman |
Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur
salah, tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen
karangan yang harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah;
(4) detail kecil: spasi, tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-baggu-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-baggu-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-baggu-final.md` — file ini.
4. Replika hasil build: `Sable Goods 18/index.html`, `Sable Goods 18/crossbody-bags.html`,
   `Sable Goods 18/design-and-materials.html`.
