# SPESIFIKASI REPLIKA — Kopi Senja House (kopisenjahouse.example)
# URL: https://kopisenjahouse.example
# JENIS SITUS: Toko online / e-commerce (sepatu & fashion, the shop platform)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site + bacaan katalog Poppy s1).
# Fase 0: 22 Nov 2026, 21:20–21:31 WIB (browser, gallery-fase-0-batch3-2026-11-22.md §6)
# Catatan: TIDAK ADA nilai hex dan TIDAK ADA nama font yang dipublikasikan di sumber mana pun
# untuk situs ini — warna dan tipografi di bawah ini hanya DESKRIPSI VISUAL, tanpa hex dan
# tanpa nama font yang dikarang. Jangan tambahkan hex/font dari sumber lain.
# Sumber: ~/workspace/handoff-tole-98-sites/gallery/27-filling-pieces/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/gallery-fase-0-batch3-2026-11-22.md §6 (Fase 0).
# Harga/stok = SNAPSHOT 22 Nov 2026, bukan nilai live.
# KONFLIK SUMBER: catatan Tole (text fetch) tidak melihat header/search/cart/footer; Fase 0
# (browser live) melihat semuanya. Build mengikuti FASE 0 — lihat section 12.

---

## 1. IDENTITAS
- Nama situs: Kopi Senja House
- URL: https://kopisenjahouse.example
- JENIS SITUS: Toko online / e-commerce — brand sepatu & fashion asal Harbourtown, storefront the shop platform. Kampanye Autumn/Winter '26: "A Story in New York — The Art of Cinema".
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:31 WIB.
- Sumber observasi: catatan Fase 1 Tole dari text/DOM fetch live site (homepage + katalog via Poppy s1); Fase 0 dari pembukaan homepage, koleksi Men, dan About di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman.
- Homepage: https://kopisenjahouse.example
- Nav header (terverifikasi Fase 0, browser): Men, Women, Our World, Rewards; SEARCH, LOGIN, WISHLIST, BAG (0).
  - URL tiap item nav TIDAK tercatat kecuali yang disebut di bawah — lihat section 12.
- Halaman anak yang terverifikasi:
  - Koleksi Men: https://kopisenjahouse.example — H1 "All", 144 produk.
  - About: https://kopisenjahouse.example — dipimpin video, tanpa H1 di DOM.
  - Halaman produk: contoh Court All White (URL produk persis tidak tercatat — lihat section 12).
- Halaman lain yang disebut namanya tapi URL/isinya tidak tercatat: Women, Our World, Rewards (program loyalitas "Kopi Senja House Unity"), NEW ARRIVALS, BESTSELLERS, LOAFERS & DERBIES, SHOES, CLOTHING, halaman FAQ/SHIPPING/RETURNS & EXCHANGES/CARE & MATERIALS/CONTACT/CHAT US, RESPONSIBILITY, CAREERS, TERMS, PRIVACY POLICY, LEGAL NOTICE, SUBMIT WITHDRAWAL, COOKIE CONSENT, SKYLINE AIR (EMPLOYEES ONLY) — lihat section 12.
- Halaman login: tautan LOGIN di header (tidak dibuka/dimasuki saat observasi).
- Urutan replikasi (per Fase 0): homepage, koleksi Men, halaman produk, About. Pada pass ini keempatnya dibangun: homepage (index.html), koleksi Men (men.html), halaman produk Court All White (product-court-all-white.html), About (about.html).
- Sifat konten: commerce DINAMIS/LIVE (harga & stok berubah; stok per ukuran bervariasi) + editorial statis. Harga/stok di spesifikasi ini adalah snapshot 22 Nov 2026.
- Media: homepage punya hero VIDEO (dilaporkan "Unable to play media" di tampilan browser Fase 0) plus video lain di grid; halaman About dipimpin video. Isi video TIDAK terverifikasi — hanya penanda. Tidak ada audio/peta/3D yang terlihat.
- Bahasa: EN/NL/DE (bar pemilih bahasa: ENGLISH / NEDERLANDS / DEUTSCH). Mata uang: EUR (€). Tema terang; tidak ada toggle gelap/terang.

## 3. PALET WARNA (deskripsi visual — TIDAK ADA hex yang dipublikasikan)
- TIDAK ADA kode hex yang dipublikasikan di sumber mana pun untuk situs ini. Semua warna di bawah ini adalah deskripsi visual dari catatan Tole/Fase 0; JANGAN menggantinya dengan hex karangan.
- Dasar: putih stark (latar halaman putih) + hitam (teks uppercase hitam, UI hitam-putih).
- Foto produk: square product photography di atas putih; warna produk yang bekerja — palet autumnal: hitam, navy, cokelat (chocolate brown), taupe, antique white, maritime blue, dark green.
- Satu-satunya warna UI di luar hitam-putih: badge kecil berwarna (NEW, POPULAR, COLLAB).
- Tidak ada warna aksen lain yang tercatat; tidak ada gradien yang tercatat.

## 4. TIPOGRAFI
- TIDAK ADA nama font yang dipublikasikan di sumber mana pun untuk situs ini. Jangan karang nama font.
- Deskripsi dari catatan Tole: sans yang bold, condensed, all-caps untuk nama produk, harga, dan label section ("BESTSELLERS", "SHOP BESTSELLERS", "SHOP COMFORT+"); headline editorial mixed-case yang lebih besar untuk hero ("A Story in New York").
- Berat font: bold/condensed untuk label & nama produk (seperti teramati); berat persis headline hero tidak tercatat rinci — jangan dibuat extra-bold.
- Alignment: teks produk/kartu dan label section uppercase; hero headline mixed-case.
- Radius sudut: tidak tercatat — tampilan produk square, chrome persegi; jangan tambah radius membulat yang tidak teramati.
- Bayangan: tidak ada bayangan yang tercatat.

## 5. LAYOUT UMUM
- Full-bleed campaign hero (tema sinema New York), lalu grid produk uniform yang sangat panjang dan disiplin grid.
- Grid produk: kartu seragam, foto produk square di atas putih, dua gambar per produk (front + alternate angle; hover menukar sudut — lihat section 8).
- Chrome monokrom (hitam-putih); fotografi produk yang membawa warna.
- Section dipisahkan oleh judul uppercase + CTA caps; tidak ada garis pemisah tebal yang tercatat.
- Lebar maksimum / padding sisi persis: tidak tercatat — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
### Homepage (atas ke bawah) — sintesis Fase 0 + Tole (keduanya cocok urutannya)
1. Bar atas pengiriman: "FREE SHIPPING FROM €150 TO EU, UK, US & CANADA"
2. Bar pemilih bahasa: "Choose the language in which you want to view our website." (ENGLISH / NEDERLANDS / DEUTSCH, CONTINUE)
3. Header / nav (logo Kopi Senja House, Men, Women, Our World, Rewards; SEARCH, LOGIN, WISHLIST, BAG (0))
4. Hero (video) — H1 "A Story in New York" + subhead + "DISCOVER NOW"
5. Ubin kategori (8): NEW ARRIVALS, SWEATSHIRTS, LOAFERS, OUTERWEAR, SNEAKERS, T-SHIRTS & SHIRTS, BOOTS, CO-ORD SETS; plus Statement Kopi Senja House / Signature Kopi Senja House
6. BESTSELLERS — grid produk panjang + CTA "SHOP BESTSELLERS"
7. Comfort+ feature — "Comfort+" / "Discover our renewed comfort" / "DISCOVER" + carousel produk + CTA "SHOP COMFORT+"
8. Ubin kategori: Clothing, Loafers
9. Reviews — "Customers are saying" — "4.88 ★ (214)" / "Verified"
10. Loyalty — "Kopi Senja House Unity" + CTA "ABOUT US"
11. Brand story tiles: "Hopwell® x Kopi Senja House", "Quality & Craftsmanship", "Our World", "Community, Culture & Product"
12. Collaboration logos — "Some of the brands we've worked with"
13. Footer (5 kolom + FIND US ON + newsletter + ikon pembayaran + copyright)

### Koleksi Men (/collections/men-all)
1. Bar atas + bar bahasa + header (sama seperti homepage)
2. H1 "All" + intro + jumlah produk + filter/sort
3. Grid produk (144 produk; pola kartu sama seperti BESTSELLERS)
4. Footer (sama seperti homepage)

### Halaman produk (Court All White)
1. Bar atas + bar bahasa + header (sama seperti homepage)
2. Galeri foto produk + nama + harga + deskripsi + pemilih ukuran
3. Footer (sama seperti homepage)
- Struktur rinci halaman produk (galeri, review, produk terkait, tab/accordion) TIDAK tercatat — lihat section 12.

### About (/pages/about-us)
1. Bar atas + bar bahasa + header (sama seperti homepage)
2. Video pembuka (tanpa H1 di DOM)
3. Paragraf pendiri + "Bridge the gap." + film "Bridging the Gap: 10 Years of Kopi Senja House" + "WATCH NOW"
4. Footer (sama seperti homepage)
- Urutan/isi section About di luar yang tercatat di atas TIDAK tercatat — lihat section 12.

## 7. PER SECTION
### 7.1 Bar atas pengiriman
- Teks (verbatim): "FREE SHIPPING FROM €150 TO EU, UK, US & CANADA"

### 7.2 Bar pemilih bahasa
- Teks (verbatim): "Choose the language in which you want to view our website."
- Pilihan: "ENGLISH" / "NEDERLANDS" / "DEUTSCH", tombol "CONTINUE".
- Bahasa default yang teramati: ENGLISH.

### 7.3 Header / nav
- Logo: "Kopi Senja House" (bentuk/posisi persis logo tidak tercatat rinci — teks wordmark di kiri; lihat section 12).
- Menu (urutan persis): Men, Women, Our World, Rewards.
- Kanan header (urutan persis): SEARCH, LOGIN, WISHLIST, BAG (0).
- Isi dropdown tiap menu TIDAK tercatat — jangan dikarang; menu ditampilkan sebagai tautan saja.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.
- Tidak ada: kolom pencarian yang terbuka di header (hanya tautan/ikon SEARCH), ikon keranjang berupa angka selain "BAG (0)".

### 7.4 Hero (homepage)
- Media: VIDEO full-bleed (tema kampanye New York / sinema). Isi video TIDAK terverifikasi — di browser Fase 0 dilaporkan "Unable to play media". Di replika: penanda video, bukan video sungguhan.
- H1 (verbatim): "A Story in New York"
- Subhead (verbatim): "The Art of Cinema, our Autumn/Winter '26 campaign."
- CTA (verbatim): "DISCOVER NOW"
- TIDAK ADA teks/angka lain di hero yang tercatat. Tidak ada tombol kedua.

### 7.5 Ubin kategori (8 + 2)
- Label ubin (verbatim, urutan seperti tercatat): NEW ARRIVALS, SWEATSHIRTS, LOAFERS, OUTERWEAR, SNEAKERS, T-SHIRTS & SHIRTS, BOOTS, CO-ORD SETS.
- Plus: "Statement Kopi Senja House" dan "Signature Kopi Senja House" (tautan/ubin — bentuk persisnya tidak tercatat rinci).
- Setiap ubin: gambar + label uppercase di atasnya (overlay). Isi foto tiap ubin tidak tercatat rinci — stand-in di replika.

### 7.6 BESTSELLERS (homepage)
- Judul section (verbatim): "BESTSELLERS"
- Pola kartu produk (satu kali, berlaku untuk semua kartu): dua gambar (front + alternate angle), satu baris tag fitur (bila ada), nama produk UPPERCASE, harga euro. Tidak ada rating bintang per kartu yang tercatat; tidak ada tombol quick-add di kartu homepage yang tercatat (quick-add tercatat di halaman koleksi — lihat 7.11).
- Kartu yang tercatat verbatim (nama + harga + tag bila ada), urutan seperti di catatan Tole:
  1. "SQUARE LOAFER POLISHED BLACK €350" — tag: SNEAKER COMFORT
  2. "MONDO FLOAT NAVY €220" — tag: Comfort+ Lightweight
  3. "LOAFER CHESS BLACK €390" — tag: SNEAKER COMFORT
  4. "MONDO SUEDE CHOCOLATE €220" — tag: Comfort+
  5. "LOW TOP GRAIN MIX NAVY €230" — tag: Comfort+
  6. "SWEATSHIRT BRIDGE THE GAP VINTAGE BLACK €140" — tag: 100% Organic Cotton
  7. "T-SHIRT BOXY BRIDGE THE GAP WHITE €85" — tag: 100% Organic Cotton
  8. "T-SHIRT DIRECTOR ANTIQUE WHITE €75" — tag: 100% Organic Cotton
  9. "MONDO SUEDE PERFORATED NAVY €200" — tag: POPULAR
  10. "HOODIE BOXY FILM STRIP VINTAGE BLACK €180" — tag: 100% Organic Cotton
  11. "KNIT QUARTER ZIP BLACK €240" — (tidak ada tag tercatat)
  12. "RAVELLO JACKSON'S LOAFER €390" — tag: SNEAKER COMFORT
  13. "GLACIER BOOT SUEDE CHOCOLATE €350" — tag: NEW
  14. "DERBY BOOT POLISHED BROWN €350" — tag: NEW
  15. "KNIT JERSEY SLAPTUNE DARK GREEN €140" — tag: COLLAB
- Grid aslinya 100+ produk (per catatan Tole); hanya 15 kartu di atas yang tercatat nama+harganya. Kartu lain TIDAK dikarang — grid replika berisi 15 kartu tercatat ini saja.
- CTA akhir section (verbatim): "SHOP BESTSELLERS"
- Harga lain yang tercatat (katalog Poppy s1, snapshot 22 Nov 2026): Court All White €180 (list €200), Cruiser Suede White €260, Mondo Grain Black €220, T-Shirt Boxy Bitter Chocolate €70. Keempat produk ini TIDAK tercatat sebagai bagian dari grid BESTSELLERS homepage — jangan dipindah ke sana; Court All White dipakai di halaman produk, tiga lainnya dicatat di sini saja.

### 7.7 Comfort+ feature (homepage)
- Judul (verbatim): "Comfort+"
- Copy (verbatim): "Discover our renewed comfort"
- CTA (verbatim): "DISCOVER"
- Carousel produk Comfort+ (verbatim):
  - "MONDO SQUASH SUEDE WHITE €220"
  - "RIVIERA SUEDE CREAM €180"
  - "LOW TOP ORGANIC NAPPA BLACK €180"
- CTA akhir section (verbatim): "SHOP COMFORT+"
- Jumlah produk carousel aslinya tidak tercatat (hanya 3 contoh di atas yang tercatat) — jangan tambah produk karangan.

### 7.8 Ubin kategori kedua (homepage)
- Label (verbatim): Clothing, Loafers.
- Bentuk persis (ubin gambar vs tautan teks) tidak tercatat rinci — ditampilkan sebagai ubin seperti section 7.5.

### 7.9 Reviews (homepage)
- Judul (verbatim): "Customers are saying"
- Ringkasan (verbatim): "4.88 ★ (214)" / "Verified"
- Teks review individual TIDAK tercatat — jangan dikarang; di replika hanya ringkasan yang ditampilkan dengan penanda.

### 7.10 Loyalty — Kopi Senja House Unity (homepage)
- Judul (verbatim): "Kopi Senja House Unity"
- Copy (verbatim): "Our exclusive loyalty program. To reward you, in every step you take with us."
- Program (verbatim, dari Fase 0): "Every 10 points is €1 off your next purchase"
- CTA (verbatim): "ABOUT US"
- Detail program lain (tier, cara daftar, cara kumpul poin) TIDAK tercatat — jangan dikarang.

### 7.11 Koleksi Men (/collections/men-all)
- H1 (verbatim): "All"
- Intro (verbatim): "Explore the full men's collection. Shoes, clothing and accessories in one place."
- Jumlah produk: 144 produk.
- Filter (verbatim, seperti tercatat): size, fit, color, product type, category, materials, price €0–1250, tags.
- Opsi urutan (sort): ada, tapi daftar opsi persisnya TIDAK tercatat — lihat section 12.
- Per kartu: quick-add + wishlist (tercatat ada; label tombol persis tidak tercatat).
- Badge yang tercatat: SNEAKER COMFORT, POPULAR, Comfort+, 100% Organic Cotton, Special Offer, LIGHTWEIGHT.
- Daftar 144 nama/harga produk TIDAK tercatat — grid replika memakai 15 kartu BESTSELLERS yang tercatat (7.6) sebagai isi contoh dan ditandai sebagai subset; jangan karang 129 nama produk lain.
- Breadcrumb / judul halaman di atas H1: tidak tercatat.

### 7.12 Halaman produk — Court All White
- Nama produk (verbatim): "Court All White" — di kartu/grid ditulis "COURT ALL WHITE".
- Harga (snapshot 22 Nov 2026, Poppy s1): €180 (list €200).
- Deskripsi (verbatim): "A classic tennis shoe silhouette that's comfortable enough to be worn every day. Soft, flexible leather uppers with an absorbent mesh lining are paired with lightweight yet cushioned sole."
- Ukuran alas kaki: 35–46 (rentang tercatat; ketersediaan per ukuran bervariasi — status per ukuran TIDAK tercatat).
- Deskripsi produk kedua yang tercatat (untuk referensi, TIDAK dibangun sebagai halaman sendiri pada pass ini): Low Top Ripple Nappa White — "You're looking at a design classic. The Low Top was the first Kopi Senja House shoe, designed by our founder Gilles Perrin and has become our signature style."
- Harga produk lain (katalog s1): Cruiser Suede White €260, Mondo Grain Black €220, T-Shirt Boxy Bitter Chocolate €70.
- Galeri foto (jumlah/sudut), harga coret, review produk, produk terkait, tab/accordion deskripsi, dan label tombol beli persis TIDAK tercatat — lihat section 12.

### 7.13 Brand story tiles (homepage)
- Judul ubin (verbatim): "Hopwell® x Kopi Senja House", "Quality & Craftsmanship", "Our World", "Community, Culture & Product".
- Isi/teks tiap ubin TIDAK tercatat — hanya judul yang ditampilkan.

### 7.14 Collaboration logos (homepage)
- Judul (verbatim): "Some of the brands we've worked with"
- Daftar brand (verbatim, urutan seperti tercatat): SEARCHLY, IVO HALLSTADT, QUICKBITE DELIVERY, SCOTT HARBOR NYC, SKYLINE AIR, HOPWELL, DAILY INK, BARCADO, SLAPTUNE, LA FAMILIA CO.
- Logo ditampilkan sebagai teks wordmark (logo gambar berhak cipta tidak disalin).

### 7.15 About (/pages/about-us)
- Dipimpin VIDEO (tanpa H1 di DOM). Isi video tidak terverifikasi — penanda di replika.
- Paragraf pertama (verbatim): "In 2009, Gilles Perrin wanted to design a premium sneaker at a fair price point. This led to the birth of the Low Top. The first shoe to bridge the gap between streetwear and high fashion."
- Paragraf kedua (verbatim): "The Low Top became more than just a piece of footwear. It was a symbol of affordable, luxury design."
- Quote dari Gilles Perrin: TERCATAT TERPOTONG di tampilan Fase 0 — JANGAN dilengkapi; di replika ditandai sebagai terpotong.
- Judul (verbatim): "Bridge the gap."
- Film (verbatim): "Bridging the Gap: 10 Years of Kopi Senja House" — CTA "WATCH NOW".
- Section lain di About (timeline, tim, nilai, toko) TIDAK tercatat — jangan dikarang.

### 7.16 Footer
- Kolom 1 — heading (verbatim): "NEED ASSISTANCE?" — FAQ, SHIPPING, RETURNS & EXCHANGES, CARE & MATERIALS, CONTACT, CHAT US.
- Kolom 2 — heading (verbatim): "THE COMPANY" — ABOUT, RESPONSIBILITY, REWARDS, CAREERS, TERMS, PRIVACY POLICY, LEGAL NOTICE.
- Kolom 3 — heading (verbatim): "WITHDRAWAL" — SUBMIT WITHDRAWAL, COOKIE CONSENT.
- Kolom 4 — heading (verbatim): "CATEGORIES" — NEW ARRIVALS, BESTSELLERS, LOAFERS & DERBIES, SHOES, CLOTHING.
- Kolom 5 — heading (verbatim): "Kopi Senja House PROFESSIONAL" — SKYLINE AIR (EMPLOYEES ONLY).
- "FIND US ON" — Photogram, Facenet, Pinboard, X, Clipstream.
- Newsletter (verbatim): "Join Our Newsletter" — radio All / Men / Women, kolom email, tombol "SEND". Placeholder email dan teks sukses TIDAK tercatat.
- Ikon pembayaran (verbatim, sebagai teks): BankLink, PayLater, WalletPay, ShopWallet, CardOne, CardTwo, PhonePay, WebPay.
- Baris copyright (verbatim): "Kopi Senja House 2026 @ ALL RIGHTS RESERVED"
- URL tiap tautan footer TIDAK tercatat — tautan memakai href "#" dengan komentar penjelas, kecuali ABOUT (→ about.html) dan BESTSELLERS/CATEGORIES yang mengarah ke halaman yang dibangun bila relevan.

## 8. KOMPONEN & INTERAKSI
- Kartu produk: dua gambar per produk; hover menukar ke gambar sudut kedua dengan fade cepat (per audit Tole §4 — dari fetch; durasi persis tidak tercatat).
- Ubin kategori: gambar + label uppercase overlay; hover zoom gambar sedikit (per generation prompt Tole — perilaku ini TIDAK terverifikasi observasi; di replika dipakai zoom halus saja dan dicatat di laporan).
- CTA caps: "DISCOVER NOW", "SHOP BESTSELLERS", "SHOP COMFORT+", "DISCOVER", "ABOUT US", "SEND", "CONTINUE" — tombol teks uppercase; hover invert hitam↔putih (per generation prompt Tole — TIDAK terverifikasi observasi; dicatat di laporan).
- Filter koleksi Men: size, fit, color, product type, category, materials, price €0–1250, tags — mengubah isi grid (perilaku filter rinci tidak tercatat; di replika filter ditampilkan sebagai kontrol statis berlabel, lihat laporan).
- Quick-add + wishlist di kartu koleksi Men (tercatat ada; label persis tidak tercatat).
- Pemilih ukuran produk (35–46) dengan status stok per ukuran (status per ukuran tidak tercatat).
- Pemilih bahasa ENGLISH / NEDERLANDS / DEUTSCH + CONTINUE (perilaku ganti bahasa tidak terverifikasi — tombol CONTINUE tidak diklik saat observasi).
- Video hero & video grid & video About: isi tidak terverifikasi; di replika hanya penanda "[Video — content not verified]".
- Animasi Ken Burns hero, sticky header yang menyusut saat scroll, fade/slide-in grid saat scroll (staggered): HANYA ada di generation prompt format lama Tole — TIDAK terverifikasi observasi. TIDAK dibangun; lihat section 12 dan laporan verifikasi.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 6 gerakan. Belum teramati: 8 gerakan/elemen. (6 klaim format lama tetap TIDAK terverifikasi — lihat §12.)

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Ken Burns hero (slow zoom saat load) | load | Gambar hero membesar pelan (Ken Burns) saat load | tidak tercatat | TIDAK terverifikasi di observasi — BERTENTANGAN dengan observasi live 23 Nov 2026: hero live adalah VIDEO autoplay dengan scene cuts/pans, bukan gambar still dengan zoom Ken Burns (sumber klaim: catatan Tole / generation prompt lama) |
| 2 | Kartu produk hover tukar gambar sudut kedua dengan fade cepat | hover | Hover menukar ke gambar sudut kedua dengan fade cepat; durasi persis tidak tercatat | tidak tercatat | TIDAK terverifikasi di observasi — hover 23 Nov 2026: gambar kartu TIDAK berubah di screenshot; yang muncul justru tombol "+" Quick add (lihat baris 15) (sumber klaim: catatan Tole / generation prompt lama) |
| 3 | Ubin kategori zoom gambar sedikit saat hover | hover | Gambar ubin kategori membesar sedikit saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Grid fade/slide-in staggered saat scroll | scroll | Item grid memudar/menggeser masuk berurutan saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta); scroll reveal juga tidak tertangkap 23 Nov 2026 (lihat baris 20) |
| 5 | Sticky header menyusut saat scroll | scroll | Header sticky menyusut saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Tombol hover invert hitam↔putih | hover | Tombol CTA membalik warna hitam↔putih saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Toggle gelap/terang | klik | Tidak ada toggle gelap/terang; tema terang | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 8 | Video hero | load / autoplay | Video hero full-width MAIN: scene cuts/pans — frame 1 fasad bangunan, frame 7 (~8 detik kemudian) street scene dengan pria mengangkat tangan; pixel sampling 7 frame dalam ~8 detik memberi mean absolute difference vs frame pertama 160.3–247.3 (konsisten dengan video yang main, bukan gambar statis) | Cuts dalam window ~8 detik; interval cut tidak diukur / tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, Fase 2 batch 1). Video grid dan video About tetap belum teramati (lihat baris 18) |
| 9 | Logo marquee/strip brand kolaborasi | auto | Strip logo brand kolaborasi; apakah bergerak (marquee) tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati strip logo kolaborasi, catat apakah bergerak |
| 10 | Loader/preloader | load | Tidak diketahui apakah ada loader saat halaman dimuat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama |
| 11 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header |
| 12 | Perilaku tombol CONTINUE (bar bahasa) | klik | Perilaku tombol CONTINUE tidak terverifikasi (tidak diklik saat observasi) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik CONTINUE pada bar bahasa, catat apa yang terjadi. (Dismissal overlay bahasa/cookie teramati — lihat baris 19) |
| 13 | Perilaku filter/sort koleksi | klik | Perilaku filter/sort koleksi tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ubah filter/sort koleksi, catat perilakunya |
| 14 | Bestsellers carousel slide | klik "Load next" (panah kanan) | Grid produk bergeser kiri tepat satu kartu: sebelum — Mondo Float / Square Loafer / Mondo Grain / Loafer Chess / T-shirt; sesudah — Square Loafer / Mondo Grain / Loafer Chess / T-shirt / Low Top Grain. Panah kotak hitam kiri/kanan juga muncul di atas carousel saat hover | Selesai di screenshot sesudah klik (<~1 detik); durasi persis tidak diukur / tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, Fase 2 batch 1) |
| 15 | Product-card hover — Quick add "+" | hover pada kartu produk | Tombol "+" Quick add muncul pada kartu yang di-hover (terlihat di Mondo Grain); gambar kartu tidak berubah di screenshot | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, Fase 2 batch 1) |
| 16 | Announcement bar "30 EASY DAYS TO EXCHANGE AND RETURN" | load | Teks bar hitam atas; tidak ada perubahan teks atau posisi dalam window hero ~8 detik | tidak tercatat | Terverifikasi — statis dalam window (observasi live 23 Nov 2026, Fase 2 batch 1) |
| 17 | Reviews carousel | klik "Next slide" | Tidak ada perubahan terlihat: quote "Deerhirsch and Kopi Senja House…" dan gambar review yang sama masih tampil di screenshot sesaat setelah klik | tidak tercatat | BELUM TERAMATI — klik terdaftar, tidak ada advance terlihat (observasi live 23 Nov 2026, Fase 2 batch 1); perlu pass Chrome Jo |
| 18 | 3 video bawah (di bawah Reviews) + video About | load / scroll | 3 elemen video di bawah Reviews, semuanya "Video — Unable to play media." [disabled]; tidak main, tidak ada gerakan poster. Video pembuka About juga belum teramati isinya | tidak tercatat | BELUM TERAMATI — video disabled di cloud browser (observasi live 23 Nov 2026, Fase 2 batch 1); perlu pass Chrome Jo |
| 19 | Language selector + cookie banner — dismissal | load | Overlay saat load (selector "Nederlands", cookie banner); klik Close / "Accept cookies" menghilangkannya, selesai di screenshot sesudah klik | tidak tercatat | Terverifikasi — dismissal saja (observasi live 23 Nov 2026, Fase 2 batch 1). Perilaku tombol CONTINUE tetap belum teramati (lihat baris 12) |
| 20 | Scroll reveal | scroll pelan atas–bawah | Section (Statement/Signature, "Every Piece Tells a Story", Reviews, footer) muncul sudah utuh saat masuk tampilan; tidak ada fade-in atau slide-up yang tertangkap di screenshot mana pun | tidak tercatat | BELUM TERAMATI (observasi live 23 Nov 2026, Fase 2 batch 1) |

- State komponen: empty/no-data, loading, error, hover sistematis TIDAK tercatat. Pagination / "load more" / infinite scroll di koleksi TIDAK tercatat.
## 9. ALUR (jika ada)
- Navigasi: klik menu header → halaman terkait; klik ubin kategori → koleksi terkait; klik kartu produk → halaman produk; klik "DISCOVER NOW" → halaman kampanye (URL tujuan tidak tercatat).
- Loyalitas: "Kopi Senja House Unity" — detail alur daftar/kumpul poin TIDAK tercatat.
- Newsletter: pilih radio All/Men/Women → isi email → "SEND". Teks konfirmasi TIDAK tercatat.
- Keranjang/checkout: BAG (0) di header; langkah checkout TIDAK diamati (tidak ada transaksi yang dilakukan saat observasi) — TIDAK dibangun.
- Tidak ada form lain yang tercatat (tidak ada form kontak/pencarian yang terverifikasi isinya).

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika memakai fallback responsif dasar (grid menumpuk di layar sempit) — ini ASUMSI, bukan hasil observasi; dicatat di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada testimonial/quote di homepage (terkonfirmasi Fase 0: "Tidak ada testimonial/quote ditemukan di homepage" — yang ada adalah ringkasan review "Customers are saying", bukan kutipan).
- Tidak ada popup, modal, atau banner cookie yang teramati selama kunjungan (selain bar bahasa).
- Tidak ada kolom pencarian yang terbuka di header — hanya tautan/ikon SEARCH.
- Tidak ada harga coret/diskon yang terverifikasi di grid BESTSELLERS homepage (harga list €200 hanya tercatat untuk Court All White di katalog).
- Tidak ada H1 di halaman About (dipimpin video; tanpa H1 di DOM — terverifikasi Fase 0).
- Tidak ada toggle gelap/terang; tidak ada peta; tidak ada audio.
- Perbaikan audit format lama Tole (bagian "ROBUSTNESS" di generation prompt-nya) merekomendasikan MEMBATASI grid BESTSELLERS ke 12 kartu + tombol "VIEW ALL" dan MENYISIPKAN editorial break (gambar kampanye + quote) antara BESTSELLERS dan Comfort+ — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK membatasi grid dan TIDAK menambah editorial break/quote. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.
- Generation prompt Tole juga memerintahkan situs SATU HALAMAN ("one single-page site") — SALAH: situs aslinya multi-page (Fase 0). Replika dibangun multi-page (4 halaman).

## 12. YANG BELUM PASTI
- KONFLIK HEADER/FOOTER: catatan Tole §2 menyatakan "Header nav, search and cart were not visible in the text fetch and are not verified" dan footer "not verified". Fase 0 (browser live, 22 Nov 21:20–21:31 WIB) melihat header lengkap (Men, Women, Our World, Rewards; SEARCH, LOGIN, WISHLIST, BAG (0)), bar atas, bar bahasa, dan seluruh kolom footer. Build mengikuti FASE 0 (observasi browser live, paling baru).
- KONFLIK JUMLAH PRODUK BESTSELLERS: catatan Tole menyebut grid BESTSELLERS "100+ products" dan "very long"; Fase 0 hanya mencatat contoh (Mondo Float Navy €220, Square Loafer Polished Black €350...). Hanya 15 kartu yang tercatat nama+harganya — grid replika hanya berisi 15 kartu itu.
- Isi video hero, video lain di grid homepage, dan video pembuka About — TIDAK terverifikasi ("Unable to play media" di browser Fase 0). Di replika hanya penanda.
- Quote Gilles Perrin di About — TERPOTONG di tampilan Fase 0; jangan dilengkapi.
- Detail halaman produk: jumlah/sudut foto galeri, label tombol beli persis, review produk, produk terkait, tab/accordion, harga coret — TIDAK tercatat. Di replika: galeri stand-in 2 gambar, nama + harga + deskripsi verbatim + pemilih ukuran 35–46; tombol beli diberi label "ADD TO BAG" (label ini ASUMSI pola the shop platform standar — TIDAK tercatat verbatim; dicatat di laporan verifikasi).
- Status stok per ukuran (35–46) dan per varian — bervariasi dan TIDAK tercatat per ukuran.
- Opsi urutan (sort) koleksi Men — ada, daftar persisnya TIDAK tercatat.
- Isi dropdown menu header (Men/Women/Our World/Rewards) — TIDAK tercatat.
- URL tiap item nav, tautan footer, dan URL produk persis — TIDAK tercatat (kecuali /collections/men-all dan /pages/about-us).
- Halaman Women, Our World, Rewards, NEW ARRIVALS, BESTSELLERS, LOAFERS & DERBIES, SHOES, CLOTHING, FAQ, SHIPPING, RETURNS, CAREERS, dll. — isi TIDAK tercatat; tidak dibangun pada pass ini.
- Perilaku header saat scroll, perilaku tombol CONTINUE (bar bahasa), perilaku filter/sort koleksi, dan perilaku SEARCH/LOGIN/WISHLIST — TIDAK terverifikasi (tidak diklik/dimasuki saat observasi).
- Animasi yang hanya ada di generation prompt Tole (Ken Burns hero, sticky header menyusut, fade/slide-in staggered, hover invert tombol) — TIDAK terverifikasi observasi; tidak dibangun sebagai animasi khas, hanya transisi hover sederhana.
- Bentuk persis logo "Kopi Senja House" (wordmark/grafis), lebar maksimum/padding sisi, ukuran font persis — TIDAK tercatat.
- Judul halaman (title tag), loader/preloader — tidak disebutkan di kedua sumber; tidak terverifikasi apakah ada.
- Layout tablet/mobile — belum terverifikasi.
- Halaman di balik login — isi tidak teramati, tidak dibangun.
- Semua harga/stok adalah snapshot 22 Nov 2026 (Poppy s1 + catatan Tole), bukan nilai live.
- TIDAK ADA hex atau nama font yang dipublikasikan untuk situs ini di sumber mana pun — spesifikasi ini sengaja tanpa hex/font; jangan tambahkan dari sumber lain tanpa label.
- Foto/gambar berhak cipta: foto produk & kampanye tidak bisa disalin mentah — replika memakai stand-in (blok warna netral + label deskriptif), dicatat sebagai perbedaan di laporan verifikasi.
- Teks review individual ("Customers are saying") — hanya ringkasan 4.88 ★ (214) / Verified yang tercatat.
- Section About di luar paragraf/film yang tercatat — isi TIDAK tercatat.

- KONFLIK HERO KEN BURNS (baru, 23 Nov 2026): generation prompt lama Tole mengklaim hero memakai Ken Burns slow zoom pada gambar still; observasi live 23 Nov 2026 (Fase 2 batch 1) menunjukkan hero adalah VIDEO autoplay dengan scene cuts/pans (pixel diff 160.3–247.3 dalam ~8 detik). Klaim Ken Burns TIDAK dibangun.
- KONFLIK VIDEO (diperbarui 23 Nov 2026): Fase 0 (22 Nov) melaporkan semua video "Unable to play media"; observasi live 23 Nov 2026 mengonfirmasi video hero MAIN, tetapi 3 video bawah tetap "Unable to play media." [disabled] di cloud browser — perlu pass Chrome Jo untuk memastikan apakah video itu memang ada/bermain.
- KONFLIK HOVER KARTU PRODUK (baru, 23 Nov 2026): catatan Tole mengklaim hover menukar gambar kartu ke sudut kedua dengan fade cepat; observasi live 23 Nov 2026 menunjukkan gambar kartu TIDAK berubah saat hover — yang muncul adalah tombol "+" Quick add.
- KONFLIK COOKIE BANNER (baru, 23 Nov 2026): §11 mencatat "tidak ada popup, modal, atau banner cookie yang teramati" (Fase 0); observasi live 23 Nov 2026 menemukan language selector + cookie banner muncul saat load, dan dismissal-nya (Close / "Accept cookies") teramati.
- KONFLIK REVIEWS CAROUSEL (baru, 23 Nov 2026): klik "Next slide" di Reviews tidak menghasilkan perubahan terlihat (quote dan gambar review sama); carousel ini belum teramati bergerak — perlu pass Chrome Jo.
