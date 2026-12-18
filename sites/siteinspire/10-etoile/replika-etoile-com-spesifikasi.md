# SPESIFIKASI REPLIKA — Hearth & Mill House (10 Hearth & Mill House)
# URL: https://hearthmillhouse.example
# JENIS SITUS: E-commerce (toko online — aksesori kecantikan, penyimpanan makeup, tas dan cermin; toko StoreKit)
# Tanggal observasi: 22 Nov 2026 (live, desktop)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: siteinspire-research-2026-11-22.md (§10 Hearth & Mill House, observasi live 22 Nov 2026)
# dan siteinspire-fase-0-batch1-2026-11-22.md (§10 Hearth & Mill House, Fase 0).
# Harga, tanggal, dan countdown adalah SNAPSHOT 22 Nov 2026.

---

## 1. IDENTITAS
- Nama situs: Hearth & Mill House (wordmark "HEARTH & MILL")
- URL: https://hearthmillhouse.example
- JENIS SITUS: E-commerce — toko online aksesori kecantikan (penyimpanan makeup, tas dan cermin); toko StoreKit. Bukan company profile, bukan blog, bukan portofolio, bukan SaaS.
- SiteInspire: https://hearthmillhouse.example — published 12 November 2026. Categories: Luxury; Consumer; E-Commerce; Fashion. No credits were listed on the detail page. No award shown.
- Tanggal observasi: 22 Nov 2026 (live). Harga, tanggal, dan copy kampanye adalah snapshot tanggal itu dan akan berubah.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page).
- Halaman utama (ditiru dulu): Home — https://hearthmillhouse.example
- Halaman utama lain:
  - Shop — /collections/all (dicapai dari menu header "Shop")
  - Pro MUA — /pages/hearthmillpro (dicapai dari menu header "Pro MUA")
  - Our World / About Us — /pages/about-us (dicapai dari menu header "Our World")
  - Black Friday (promo musiman) — /pages/black-friday (dicapai dari menu header "Black Friday")
- Header juga memiliki Search, akun, dan cart.
- Halaman produk mengikuti pola biasa /products/<slug> dan halaman kategori /collections/<name> (pola disimpulkan dari /collections/all; URL produk individual TIDAK terverifikasi dari homepage).
- Hierarki: Home → Shop/Collections → Product; Home → Pro MUA / Our World / Black Friday.
- Urutan replikasi: Home + Shop (collections) + satu halaman produk.
- Akun/cart di balik sign-in/checkout hanya dalam pengertian toko biasa (tidak ada halaman khusus di balik login yang teramati; tidak ada akun yang dibuat, tidak ada pembelian, tidak ada form yang dikirim saat observasi).
- Sifat konten: DINAMIS — harga live, daftar produk, cart, dan pencarian. Ada dua video autoplay di editorial band (terobservasi live 23 Nov 2026, lihat §8A baris 16); tanpa audio, peta, atau 3D yang teramati di homepage; tautan sosial/Instagram di footer. Bahasa Inggris saja; tanpa toggle gelap/terang. Tema terang.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: putih ~#FFFFFF (perkiraan) — gambar produk kebanyakan case hitam di atas putih.
- Teks utama: hitam ~#1A1A1A (perkiraan).
- Tipe putih di atas imagery: putih ~#FFFFFF (perkiraan).
- Warm greys dan stone tones di fotografi: abu hangat ~#8A8378 dan stone ~#E8E4DE (perkiraan).
- Black leather di hero live: hitam ~#111111 (perkiraan).
- Tan cardboard di hero live: cokelat karton ~#C9A876 (perkiraan).
- Harga dicoret dalam sale (mis. $120 → $84) — harga lama tampil dengan coretan.
- TIDAK ADA hex atau nama font yang dipublikasikan — jangan karang hex/font; semua nilai di atas adalah perkiraan visual dari deskripsi warna di atas.

## 4. TIPOGRAFI
- Dua keluarga font:
  1. Display: serif gaya Didone high-contrast, besar — dipakai untuk wordmark "HEARTH & MILL" dan untuk heading seperti "A case for beauty." Berat tidak terverifikasi secara pasti; tampil besar dan high-contrast.
  2. Isi: sans kecil polos — dipakai untuk navigasi, harga, dan body.
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai serif Didone-like + sans polos yang mirip.
- Radius sudut, bayangan, dan garis pemisah: tidak tercatat di observasi — lihat section 12.

## 5. LAYOUT UMUM
- Tema terang, image-led, full-bleed di hero (foto Black Friday full-bleed).
- Header: satu baris — wordmark kiri, menu tengah, pemilih region + Search + Cart kanan. Announcement bar tiga segmen di atas header.
- Product grid: empat produk dalam satu baris ("THE SIGNATURES"), dengan kontrol carousel Previous/Next.
- Footer: section accordion (Company / Help / Community) + blok newsletter "Keep In Touch" + pemilih Currency dan Language + baris copyright.
- Lebar maksimum, padding sisi, dan jarak antar-section: tidak tercatat di observasi — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Announcement bar (tiga segmen)
2. Header (+ mega-menu Shop)
3. Hero — foto Black Friday full-bleed + headline + tombol + dua kartu mengambang di kanan bawah
4. "THE SIGNATURES" — product grid 4 produk + kontrol carousel Previous/Next
5. Editorial — "A case for beauty." / "Accessories for your beauty routine." + "For the in-between things" + "The Brushes Collection"
6. Sale banner and kits — "Our only sale of the year…" + 2 kit + "For the Makeup Artist"
7. Footer — accordion Company / Help / Community + "Keep In Touch" + Currency / Language + copyright

Halaman Shop (/collections/all): urutan section di dalamnya TIDAK terobservasi — lihat section 12. Replika membangunnya dari data produk yang sama dengan homepage (lihat §7.8).
Halaman produk (/products/<slug>): urutan section di dalamnya TIDAK terobservasi — lihat section 12. Replika membangun satu halaman produk (Duo Vanity Case) dari data produk yang terobservasi di homepage (lihat §7.9).

## 7. PER SECTION
### 7.1 Announcement bar (tiga segmen)
- Segmen 1: "Our only sale of the year: 30% off sitewide. Shop now"
- Segmen 2 (countdown live): "Black Friday ends in: 8d 03h 58m 26s" — nilai "8d 03h 58m 26s" adalah nilai saat observasi 22 Nov 2026; countdown berdetak live. Di replika, countdown berjalan dari nilai snapshot itu.
- Segmen 3: "Coming soon: a new limited edition every day, 27–30 Nov."

### 7.2 Header
- Kiri: wordmark serif "HEARTH & MILL".
- Tengah, berurutan: "Shop" / "Pro MUA" / "Our World" / "Black Friday".
- Kanan: pemilih region "Aus & Other Regions", "Search", dan "Cart".
- Pemilih region — opsi: "Aus & Other Regions", "New Zealand", "United States & Canada", "United Kingdom".
- Menu Shop membuka mega-menu — isinya: "Vanity Cases", "Brushes", "Hearth & Mill House PRO", "Capsule Case" — dengan colour swatch.
- Tidak ada: jam live, tombol CTA lain di header, hamburger (tidak tercatat).

### 7.3 Hero
- Foto: foto Black Friday full-bleed — model berleather hitam berbaring di samping tumpukan kotak kardus bertape Hearth & Mill House (black leather dan tan cardboard).
- Headline: "Black Friday: 30% off sitewide."
- Tombol: "Shop The Sale".
- Dua kartu mengambang di kanan bawah:
  - Kartu 1: "30% OFF EVERYTHING" — "Duo Vanity Case" — "$120 $84" (harga $120 dicoret, $84 harga sale) — "Shop All"
  - Kartu 2: "COMING SOON" — "Drop 01" — "Live Fri 27 Nov" — "Get on the list"
- Tombol lain di hero: TIDAK ADA yang tercatat selain "Shop The Sale", "Shop All", dan "Get on the list".

### 7.4 "THE SIGNATURES" — product grid
- Judul section: "THE SIGNATURES".
- Empat produk, masing-masing dengan flag "Black Friday 30% OFF", jumlah warna, dan harga coret:
  1. "Duo Vanity Case" — $84 (was $120) — "Black" — "+13 Colours"
  2. "Vanity Case" — $70 (was $100) — "Black" — "+12 Colours"
  3. "Mini Vanity Case" — $63 (was $90) — "Black" — "Pre-Order" — "+12 Colours"
  4. "Oval Toiletry Case" — $84 (was $120) — "Black" — "+11 Colours"
- Kontrol carousel: "Previous" / "Next".
- Pola kartu: foto produk (case hitam di atas putih), flag sale, nama produk, harga sale + harga coret, warna, jumlah warna; satu produk juga berlabel "Pre-Order".
- Gambar tiap produk: case hitam di atas putih (deskripsi umum; isi foto tiap produk tidak didetailkan di observasi).

### 7.5 Editorial
- Blok 1: "A case for beauty." / "Accessories for your beauty routine." — teks isi: "Made for the ritual of getting ready. Cases, kits, and accessories for your routine, your kit, your…" (TEKS TERPOTONG di research — ditandai "…" — dibiarkan terpotong, jangan dilengkapi) — tautan/tombol: "Learn More".
- Blok 2: "For the in-between things" — tautan/tombol: "Shop Capsule Case".
- Blok 3: "The Brushes Collection" — tautan/tombol: "Shop Now".
- Foto editorial: tidak didetailkan di observasi selain catatan umum (fotografi warm greys/stone tones) — lihat section 12. Observasi live 23 Nov 2026: blok "For the in-between things" dan "The Brushes Collection" adalah dua video autoplay berdampingan, bukan foto still (lihat §8A baris 16).

### 7.6 Sale banner and kits
- Banner: "Our only sale of the year. 30% off sitewide, until 30 Nov."
- Kit 1: "Signature Artist Kit" — $129.50 (was $185) — "Noir" — "+4 Colours"
- Kit 2: "Everyday Artist Kit" — $140 (was $200) — "Black" — "Pre-Order" — "+1 Colour"
- Blok: "For the Makeup Artist" — tautan/tombol: "Shop Hearth & Mill House PRO".

### 7.7 Footer
- Section accordion:
  - "Company" — "About Us", "Account", "Contact", "E-Gift Card", "Reviews"
  - "Help" — "Shipping & Returns", "Make A Return", "Terms & Conditions", "Privacy Policy", "EU Right of Withdrawal", "Shop Hearth & Mill House US"
  - "Community" — "Instagram", "Facebook", "TikTok", "Pinterest", "Youtube"
- Newsletter: "Keep In Touch" — "Sign up to the HEARTH & MILL newsletter…" (teks terpotong di research — dibiarkan terpotong, jangan dilengkapi).
- Currency: "$ AUD".
- Language: "English".
- Baris bawah: "© 2026, Hearth & Mill House. All Rights Reserved" — "Privacy Policy", "Terms & Conditions".
- Footer adalah accordion (klik untuk buka, sisanya tersembunyi) — model interaksi ini dipertahankan di replika.

### 7.8 Halaman Shop — /collections/all
- Isi halaman Shop TIDAK terobservasi secara detail (hanya URL dan posisinya di peta situs yang tercatat). Replika membangun halaman Shop dari data produk yang terobservasi di homepage, tanpa mengarang produk baru:
  - Judul halaman memakai kata yang terobservasi: "Shop".
  - Produk yang ditampilkan adalah 6 produk yang datanya tercatat di §7.4 dan §7.6, dengan data yang sama persis (nama, harga sale, harga coret, warna, jumlah warna, label "Pre-Order" bila ada, flag "Black Friday 30% OFF" untuk 4 produk signatures):
    - Duo Vanity Case $84 (was $120), Black, +13 Colours
    - Vanity Case $70 (was $100), Black, +12 Colours
    - Mini Vanity Case $63 (was $90), Black, Pre-Order, +12 Colours
    - Oval Toiletry Case $84 (was $120), Black, +11 Colours
    - Signature Artist Kit $129.50 (was $185), Noir, +4 Colours
    - Everyday Artist Kit $140 (was $200), Black, Pre-Order, +1 Colour
  - Header, announcement bar, dan footer sama dengan homepage.
  - Filter/sort, jumlah kolom grid, dan teks pengantar halaman Shop TIDAK terobservasi — lihat section 12.

### 7.9 Halaman produk — Duo Vanity Case (/products/<slug>)
- URL produk individual TIDAK terverifikasi dari homepage; pola /products/<slug> disimpulkan dari pola StoreKit biasa. Replika memakai /products/duo-vanity-case sebagai slug halaman produk Duo Vanity Case.
- Data produk yang terobservasi (dari §7.4 dan kartu hero §7.3):
  - Nama: "Duo Vanity Case"
  - Harga: $84 (was $120) — harga $120 dicoret
  - Warna: "Black" — "+13 Colours"
  - Flag: "Black Friday 30% OFF"
- Galeri foto, varian, stok, deskripsi, review, dan produk terkait TIDAK terobservasi — lihat section 12. Replika menampilkan data di atas saja, tanpa mengarang deskripsi/stok/review.

## 8. KOMPONEN & INTERAKSI
- Announcement bar: tiga segmen; segmen countdown BERDETAK LIVE dari nilai snapshot "8d 03h 58m 26s" (22 Nov 2026).
- Shop mega-menu: menu "Shop" membuka mega-menu berisi "Vanity Cases", "Brushes", "Hearth & Mill House PRO", "Capsule Case" dengan colour swatch.
- Pemilih region: dropdown dengan 4 opsi ("Aus & Other Regions", "New Zealand", "United States & Canada", "United Kingdom").
- Kartu hero mengambang: dua kartu di kanan bawah hero ("30% OFF EVERYTHING" dan "COMING SOON").
- Tombol "Get on the list": membuka dialog (isi dialog tidak tercatat — lihat section 12).
- Product grid "THE SIGNATURES": carousel dengan kontrol "Previous" / "Next".
- Kartu produk: menampilkan jumlah warna ("+13 Colours", "+12 Colours", "+11 Colours", "+4 Colours", "+1 Colour") dan label "Pre-Order" bila ada.
- Footer accordion: section Company / Help / Community adalah accordion (klik untuk buka, sisanya tersembunyi).
- Newsletter signup di footer ("Keep In Touch" — "Sign up to the HEARTH & MILL newsletter…").
- Currency selector ("$ AUD") dan Language selector ("English") di footer.
- Search dan Cart di header (isi/perilaku pencarian dan keranjang tidak terobservasi — lihat section 12).
- State komponen: loading state, empty state, error state, hover state — tidak terverifikasi sistematis di observasi.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 10 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Countdown Black Friday berdetak live | waktu | Countdown "Black Friday ends in: 7d 14h 11m 25s" (nilai saat observasi 23 Nov 2026; snapshot lama 22 Nov: "8d 03h 58m 26s") berdetak live; hanya digit detik (lalu menit) yang berubah, di tempat, tanpa slide/fade | 1 detik per tick / tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 2 | Shop mega-menu mengembang | klik | Menu "Shop" membuka mega-menu berisi "Vanity Cases", "Brushes", "Hearth & Mill House PRO", "Capsule Case" dengan colour swatch; panel terkonfirmasi ada di DOM (observasi live 23 Nov 2026), gerakan buka/tutup tidak diukur frame-by-frame | tidak tercatat | Terverifikasi (sumber: riset) |
| 3 | Carousel "THE SIGNATURES" berganti produk | klik | Grid 4 produk bergeser via kontrol "Previous" / "Next" (klaim riset 22 Nov); klik "Next" pada observasi live 23 Nov 2026 gagal (stale element reference setelah hover menggambar ulang kartu) dan tidak di-retry, jadi gerakan slide belum terverifikasi | tidak tercatat | TIDAK terverifikasi di observasi |
| 4 | Footer accordion buka-tutup | klik | Section Company / Help / Community adalah accordion (klik untuk buka, sisanya tersembunyi) | tidak tercatat | Terverifikasi (sumber: riset) |
| 5 | Dialog "Get on the list" terbuka | klik | Tombol "Get on the list" membuka dialog; isi dialog tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset) |
| 6 | Pemilih region dropdown | klik | Dropdown dengan 4 opsi ("Aus & Other Regions", "New Zealand", "United States & Canada", "United Kingdom") | tidak tercatat | Terverifikasi (sumber: riset) |
| 7 | Pemilih Currency dan Language | klik | Currency "$ AUD" dan Language "English" di footer | tidak tercatat | Terverifikasi (sumber: riset) |
| 8 | Isi dialog "Get on the list" | klik | Field/isi lain dialog selain teks kartu yang terobservasi tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Get on the list", catat isi dialog |
| 9 | Perilaku Search dan isi Cart | klik | Perilaku pencarian dan isi keranjang tidak terobservasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: lakukan pencarian dan buka cart, catat perilakunya |
| 10 | Detail colour swatch mega-menu | klik | Detail warna/nama swatch di mega-menu Shop tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka mega-menu Shop, catat tiap swatch |
| 11 | Durasi dan easing transisi carousel signatures | klik | Durasi/easing pergantian produk tidak tercatat; klik "Next" 23 Nov 2026 gagal (stale element), tidak di-retry | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik Previous/Next, ukur durasi transisi dan tentukan slide atau crossfade |
| 12 | Hover reveal pada kartu produk | hover | Hover pada gambar produk (dites: Duo Vanity Case): bar putih "Add to Cart" slide/muncul menutupi bawah gambar; panah "‹" / "›" muncul di tepi kiri/kanan; thin progress bar muncul di bawah gambar dengan segmen hitam terisi | <~1 detik / tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 13 | Animasi transisi accordion footer | klik | Durasi/easing buka-tutup accordion tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka-tutup accordion footer, ukur durasinya |
| 14 | Label tombol/placeholder form newsletter | klik | Label tombol/placeholder form "Keep In Touch" tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: periksa form newsletter footer, catat label dan placeholder |
| 15 | Animasi entrance/scroll section lain | scroll | Scroll pelan 23 Nov 2026: section ("THE SIGNATURES", "A case for beauty.", baris produk) sudah sepenuhnya tertata dan terbaca di tiap screenshot setelah scroll; tidak ada fade/slide-in yang tertangkap di tengah jalan | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dari atas ke bawah frame-by-frame, catat gerakan tiap section |
| 16 | Dua video autoplay berdampingan ("For the in-between things" / "The Brushes Collection") | load / masuk viewport | Kiri: tangan membuka/menutup vanity case burgundy, refleksi cermin bergerak; kanan: wajah wanita, lalu extreme close-up ujung brush berlapis bubuk merah — pergantian scene penuh, bukan slow zoom; loop kontinu | Loop kontinu; 42,75% pixel berubah dalam 2,44 detik / tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 17 | Hero image statis | load | Satu foto still besar wanita berbaju putih; tidak ada gerakan, tidak ada Ken Burns zoom yang teramati | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 18 | Announcement bar statis | load | Tiga pesan ditampilkan berdampingan secara statis ("Our only sale of the year…", countdown, "Coming soon: a new limited edition every day, 27–30 Nov.") — tidak ada rotasi/marquee yang teramati | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
## 9. ALUR (jika ada)
- Navigasi: klik menu header → halaman terkait (Shop → /collections/all; Pro MUA → /pages/hearthmillpro; Our World → /pages/about-us; Black Friday → /pages/black-friday). Klik logo "HEARTH & MILL" → homepage.
- Alur belanja: Search, akun, dan cart ada di header; langkah-langkah keranjang/checkout TIDAK terobservasi (tidak ada akun yang dibuat, tidak ada pembelian, tidak ada form yang dikirim saat observasi). Alur checkout tidak direplikasi isinya.
- Alur newsletter: signup di footer ("Keep In Touch"); field dan pesan sukses/error TIDAK terobservasi.
- Alur "Get on the list": tombol membuka dialog; isi dialog TIDAK terobservasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (ukuran viewport tidak tercatat di research). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. Replika memakai fallback responsif dasar dan menandainya sebagai asumsi di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada loader/preloader yang tercatat di observasi.
- Tidak ada popup, modal (selain dialog "Get on the list"), atau banner persetujuan cookie yang tercatat.
- Tidak ada audio, peta, 3D, atau embed yang teramati di homepage. ADA dua video autoplay di editorial band (terobservasi live 23 Nov 2026, lihat §8A baris 16).
- Tidak ada pengalih bahasa lain selain "English" di footer; tidak ada toggle gelap/terang.
- Tidak ada testimoni, rating, atau review yang tercatat di homepage.
- Tidak ada pagination atau "load more" yang tercatat di homepage (hanya kontrol carousel Previous/Next di "THE SIGNATURES").
- Tidak ada form kontak yang tercatat di homepage (hanya newsletter signup di footer).
- Yang TIDAK ADA di atas tetap tidak dibuat di replika.

## 12. YANG BELUM PASTI
- KONFLIK CAPTURE vs LIVE (dicatat, keduanya didokumentasikan; spesifikasi dan build mengikuti situs LIVE): SiteInspire capture menunjukkan editorial "Get out of town" (model berjas memegang vanity case cokelat di lanskap berumput, dengan strip thumbnail di kanan). Situs live 22 Nov 2026 justru menampilkan hero kampanye Black Friday (model berleather hitam berbaring di samping tumpukan kotak kardus bertape Hearth & Mill House). Kampanye sudah berubah antara capture dan kunjungan. Versi capture TIDAK digabung ke build.
- Teks editorial terpotong: "Made for the ritual of getting ready. Cases, kits, and accessories for your routine, your kit, your…" — akhir kalimat tidak tercatat; dibiarkan terpotong.
- Teks newsletter terpotong: "Sign up to the HEARTH & MILL newsletter…" — kelanjutannya tidak tercatat; dibiarkan terpotong.
- Isi dialog "Get on the list": tidak tercatat — replika membuka dialog yang hanya menampilkan teks kartu yang sudah terobservasi ("COMING SOON", "Drop 01", "Live Fri 27 Nov", "Get on the list") dan tombol tutup; field/isi lain tidak dikarang.
- Isi dan layout halaman Shop (/collections/all): tidak terobservasi detail — replika hanya memakai 6 produk dengan data yang sudah terobservasi; filter/sort, jumlah kolom, dan teks pengantar halaman tidak terverifikasi.
- Isi halaman produk: galeri foto, varian, stok, deskripsi, review, produk terkait tidak terobservasi; URL produk individual tidak terverifikasi dari homepage (pola /products/<slug> disimpulkan). Label tombol beli di halaman produk tidak terobservasi — replika memakai tombol "Add to Cart" sebagai affordance standar toko dan menandainya sebagai teks yang belum terverifikasi di laporan.
- Isi halaman Pro MUA (/pages/hearthmillpro), Our World / About Us (/pages/about-us), dan Black Friday (/pages/black-friday): hanya URL dan posisinya di menu yang tercatat; isi halaman-halaman itu tidak terobservasi dan TIDAK dibangun di pass ini (hanya ditautkan dari menu).
- Isi mega-menu Shop selain 4 grup ("Vanity Cases", "Brushes", "Hearth & Mill House PRO", "Capsule Case") dan colour swatch: detail warna/nama swatch tidak tercatat.
- Foto editorial (§7.5) dan foto tiap produk: hanya deskripsi umum yang tercatat (case hitam di atas putih; warm greys/stone tones) — gunakan mockup atau gambar generated sebagai pengganti foto.
- Hex dan nama font: tidak dipublikasikan — semua hex di section 3 adalah perkiraan visual; nama font tidak dikarang.
- Warna, berat font, radius sudut, bayangan, garis pemisah, lebar maksimum, padding sisi, jarak antar-section: tidak tercatat di observasi — replika memakai nilai yang paling dekat dengan deskripsi dan menandainya di laporan.
- Perilaku Search dan isi Cart: tidak terobservasi (tidak ada pencarian yang dilakukan, tidak ada item yang ditambahkan ke cart saat observasi).
- Label tombol/placeholder form newsletter: tidak tercatat (hanya teks "Sign up to the HEARTH & MILL newsletter…" yang tercatat).
- Layout tablet/mobile: belum terverifikasi.
- Countdown: nilai snapshot "8d 03h 58m 26s" per 22 Nov 2026 — di replika berjalan dari nilai itu; nilai live saat ini akan berbeda karena kampanye sudah lewat.
- Harga dan tanggal adalah snapshot 22 Nov 2026 (sale Black Friday 30% off sitewide, sampai 30 Nov; limited edition setiap hari 27–30 Nov) — akan berubah setelah kampanye berakhir.
- KOREKSI JENIS SITUS (observasi live batch 4, 23 Nov 2026): Hearth & Mill House BUKAN studio kreatif — ini toko StoreKit aksesoris kecantikan ("Born in Melbourne. Now in New York"), sedang Black Friday sale 30% off sitewide sampai 30 Nov. Spesifikasi ini sudah menyatakan jenis E-commerce / toko StoreKit sejak observasi 22 Nov; label "studio kreatif" dalam brief adalah salah dan tidak dipakai.
- KONFLIK VIDEO (observasi live batch 4, 23 Nov 2026): klaim lama "tanpa video di homepage" (§2, §11) DIBANTAH — dua video autoplay berdampingan teramati di editorial band "A case for beauty." ("For the in-between things" / "The Brushes Collection", §8A baris 16). §2, §7.5, dan §11 diperbarui 23 Nov 2026.
- KONFLIK CAROUSEL (observasi live batch 4, 23 Nov 2026): klaim lama "grid 4 produk bergeser via Previous/Next" (§8A baris 3) TIDAK terverifikasi di observasi — klik "Next" gagal (stale element reference setelah hover menggambar ulang kartu) dan tidak di-retry; gerakan slide dan tipenya (slide vs crossfade) belum terverifikasi.
- KONFIRMASI LAIN (observasi live batch 4, 23 Nov 2026): countdown berdetak 1 detik per tick, digit berubah di tempat tanpa slide/fade (§8A baris 1); hover kartu produk menampilkan bar "Add to Cart", panah "‹" / "›", dan thin progress bar (§8A baris 12); hero adalah foto still tanpa gerakan (§8A baris 17); announcement bar statis tanpa rotasi/marquee (§8A baris 18); mega-menu Shop terkonfirmasi ada di DOM, gerakan buka/tutupnya tidak diukur (§8A baris 2).
