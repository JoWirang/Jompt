# Spesifikasi Replika 1:1 — Verdant Market West

- **URL:** https://verdantmarketwest.example
- **JENIS SITUS:** Toko online sepatu/sneaker Mesir — Verdant Market West
- **Tanggal observasi:** 27 Nov 2026, Env 1 (live browser, load 2×)
- **Sumber:** laporan inspeksi DPS batch 24 (laporan-inspeksi-batch-24-dps.md) — bagian No. 316 + data inspeksi terminal (terminal-inspeksi-batch-24.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja di spesifikasi ini; nilai terukur dari inspeksi terminal (nama font, token warna, durasi, easing) tercantum di section INSPEKSI TERMINAL pada prompt-replika-verdantmarketwest-final.md.

## 1. IDENTITAS

- Nama situs: Verdant Market West
- URL: https://verdantmarketwest.example
- Jenis situs: Toko online — sepatu/sneaker (Mesir, harga dalam EGP)
- Tanggal observasi: 27 Nov 2026
- Judul tab: tidak tercatat di laporan
- Load pertama: screenshot putih kosong; reload memuat normal.
- Tidak ada cookie banner. Tidak ada login gate dan tidak ada age gate.

## 2. PETA SITUS

- Homepage: https://verdantmarketwest.example
- Halaman kedua yang dibuka: BEST SELLERS → https://verdantmarketwest.example (data halaman ter-load penuh, tetapi screenshot tetap putih kosong — 0 gambar ter-decode — rendering visual TIDAK terverifikasi; isi halaman hanya di §12)
- Navigasi header: "BEST SELLERS" "MEN" "WOMEN" "KIDS" "BRANDS" "STRIDEX KIDS" "Verdant Market West" (merah)
- Logo header: "Verdant Market West" di tengah
- Tidak ada login gate dan tidak ada age gate. Tidak ada cookie banner.

## 3. PALET WARNA

- Latar halaman: putih
- Teks: hitam
- Bar atas: hitam, teks putih ("Buy now pay later")
- Strip marquee: merah terang, teks putih
- Hero: teks kecil merah ("BLACK Verdant Market West IS HERE"), judul hitam sangat besar; tombol "Shop Now" hitam
- "Verdant Market West" di nav: merah, dengan outline oval merah permanen
- Tile produk: abu-abu pucat
- Warna dideskripsikan dengan kata-kata saja; nilai token terukur ada di section INSPEKSI TERMINAL pada prompt final.

## 4. TIPOGRAFI

- Heading: sans tebal, huruf kapital, ukuran sangat besar (hero "Verdant Market West" / "UP TO 70% OFF")
- Body dan navigasi: sans polos, huruf kapital kecil
- Harga: sans polos, ukuran kecil
- Tidak ada nama font yang dipublikasikan di spesifikasi ini; nama font terukur ada di section INSPEKSI TERMINAL pada prompt final; di build pakai keluarga generik (sans-serif).

## 5. LAYOUT UMUM

- Bar atas hitam di paling atas
- Header putih: logo "Verdant Market West" di tengah, nav, ikon akun, search, "Open cart 0"
- Strip marquee merah di bawah header
- Hero: foto trainer putih + teks Verdant Market West + tombol "Shop Now"
- "SHOP BY BRAND" (lima merek)
- "SHOP BY SPORT" (lima kategori)
- "NEW ARRIVALS"
- "BEST SELLERS" (grid produk)
- "Our Story"
- Reviews
- Newsletter "JOIN THE Verdant Market West COLLECTIVE"
- Footer (kontak + kolom SHOP / COMPANY / LEGAL / SOCIAL)
- Satu kolom dengan section-section berurutan vertikal

## 6. URUTAN SECTION PER HALAMAN

### Homepage

1. Bar atas hitam — "Buy now pay later"
2. Header — "Verdant Market West" di tengah; nav "BEST SELLERS" "MEN" "WOMEN" "KIDS" "BRANDS" "STRIDEX KIDS" "Verdant Market West" (merah); akun, search, "Open cart 0"
3. Strip marquee merah — "BLACK Verdant Market West UP TO 70% OFF" berulang, diakhiri "TERMS AND CONDITIONS APPLY" (terpotong di tepi layar)
4. Hero — "BLACK Verdant Market West IS HERE" — "Verdant Market West" / "UP TO 70% OFF" — "Shop Now"
5. "SHOP BY BRAND" — "STRIDEX" "VAULTRA" "KORVA" "TRUE AXIS" "SKYLINE 23"
6. "SHOP BY SPORT" — "RUNNING" "LIFESTYLE" "BASKETBALL" "FOOTBALL" "SKATEBOARDING"
7. "NEW ARRIVALS"
8. "BEST SELLERS" — "Stridex Raptor Freestyle Football Boots" "Verdant Market West price" "EGP 4,559.00" "Regular price" "EGP 6,499.00[-30%]" — tombol "Choose options"
9. "Our Story" — "Verdant Market West started with one mission: give Egypt's sneaker community access to 100% authentic heat — no" (terpotong)
10. Reviews — "4.9★ — LOVED BY 10,000+ CUSTOMERS ACROSS EGYPT" — "AMAZING PRICE" / "KARIM"
11. Newsletter — "JOIN THE Verdant Market West COLLECTIVE" — "BECOME A MEMBER" — "Early access to drops. Exclusive deals. Sneaker culture content. Sign up free and unlock your discou" (terpotong)
12. Footer — "EMAIL" "hello@verdantmarketwest.example" — "CALL US" "+20 100 555 0199" — "TAX NUMBER" "123-456-789" — "SHOP" Men / Women / Kids / Verdant Market West — "COMPANY" About / FAQ / Contact Us — "LEGAL" Returns, Exchanges & Refunds / Shipping Policy / Terms & Conditions — "SOCIAL" Photo App / Social Feed / Clip App — "© 2026 Verdant Market West. All rights reserved."

### Halaman kedua — BEST SELLERS (https://verdantmarketwest.example)

- Dibuka dari nav "BEST SELLERS"; data halaman ter-load penuh tetapi screenshot tetap putih kosong (0 gambar ter-decode) — rendering visual TIDAK terverifikasi; isi halaman hanya di §12, TIDAK direplika di build.

## 7. PER SECTION

### 7.1 Bar atas

- Bar hitam, teks putih: "Buy now pay later"

### 7.2 Header / navigasi

- Logo "Verdant Market West" di tengah
- Nav: "BEST SELLERS" "MEN" "WOMEN" "KIDS" "BRANDS" "STRIDEX KIDS" "Verdant Market West" (merah)
- Kanan: akun, search, "Open cart 0"
- Hover pada "BEST SELLERS" (2×): underline muncul di bawah teks (terverifikasi sebagai hover state).
- "Verdant Market West": outline oval merah di sekitarnya bersifat permanen, bukan efek hover.

### 7.3 Strip marquee merah

- "BLACK Verdant Market West UP TO 70% OFF" berulang, diakhiri "TERMS AND CONDITIONS APPLY" (terpotong di tepi layar)
- Teks bergerak ke samping (terverifikasi: posisi teks berubah antar screenshot).

### 7.4 Hero

- "BLACK Verdant Market West IS HERE" (kecil, merah)
- "Verdant Market West" / "UP TO 70% OFF" (sangat besar, tebal, huruf kapital hitam)
- Foto trainer putih di latar
- Tombol hitam "Shop Now"
- Gambar hero tampil sebagai placeholder di build (bukan foto asli).

### 7.5 "SHOP BY BRAND"

- "STRIDEX" "VAULTRA" "KORVA" "TRUE AXIS" "SKYLINE 23"

### 7.6 "SHOP BY SPORT"

- "RUNNING" "LIFESTYLE" "BASKETBALL" "FOOTBALL" "SKATEBOARDING"

### 7.7 "NEW ARRIVALS"

- Judul section saja; nama dan harga produk tidak tercatat di laporan.

### 7.8 "BEST SELLERS"

- "Stridex Raptor Freestyle Football Boots"
- "Verdant Market West price" "EGP 4,559.00"
- "Regular price" "EGP 6,499.00[-30%]"
- Tombol "Choose options" (tidak ada perubahan terlihat saat di-hover, 2×)
- Nama dan harga produk lain tidak tercatat di laporan.

### 7.9 "Our Story"

- "Verdant Market West started with one mission: give Egypt's sneaker community access to 100% authentic heat — no" (terpotong di teks halaman — tidak dilengkapi)

### 7.10 Reviews

- "4.9★ — LOVED BY 10,000+ CUSTOMERS ACROSS EGYPT"
- "AMAZING PRICE" / "KARIM"

### 7.11 Newsletter

- "JOIN THE Verdant Market West COLLECTIVE"
- "BECOME A MEMBER"
- "Early access to drops. Exclusive deals. Sneaker culture content. Sign up free and unlock your discou" (terpotong di teks halaman — tidak dilengkapi)
- Section newsletter footer ini adalah bagian halaman asli (bukan pop-up) — dibangun di build.

### 7.12 Footer

- "EMAIL" "hello@verdantmarketwest.example"
- "CALL US" "+20 100 555 0199"
- "TAX NUMBER" "123-456-789"
- "SHOP" Men / Women / Kids / Verdant Market West
- "COMPANY" About / FAQ / Contact Us
- "LEGAL" Returns, Exchanges & Refunds / Shipping Policy / Terms & Conditions
- "SOCIAL" Photo App / Social Feed / Clip App
- "© 2026 Verdant Market West. All rights reserved."

### 7.13 Halaman kedua — BEST SELLERS

- Isi halaman hanya di §12 — rendering visual TIDAK terverifikasi.

## 8. KOMPONEN & INTERAKSI

- Strip marquee merah bergerak ke samping (terverifikasi: posisi teks berubah antar screenshot); di build marquee berjalan dengan pesan berulang; kecepatan marquee adalah placeholder implementasi (durasi asli "tidak tercatat" — tidak ada nilai marquee di CSS yang diunduh terminal).
- "BEST SELLERS" di nav mendapat underline saat di-hover (terverifikasi sebagai hover state — bukan animasi); di build underline muncul saat hover.
- Outline oval merah di sekitar "Verdant Market West" bersifat permanen, bukan efek hover.
- Kartu produk pertama / "Choose options" — tidak ada perubahan terlihat saat di-hover (2×).
- Gambar hero/produk: foto trainer putih di hero; di build berupa panel placeholder berlabel (bukan foto asli).
- Scroll naik-turun: tidak ada fade, slide, atau reveal yang terlihat; konten sudah ada saat section dicapai.
- Tidak ada durasi animasi yang terukur dari observasi visual; nilai CSS terukur ada di section INSPEKSI TERMINAL pada prompt final, tetapi tidak ada yang jelas milik animasi yang terverifikasi — semua sel durasi §8A "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Red marquee strip, text moving sideways, "BLACK Verdant Market West UP TO 70% OFF" repeated | On load, below header | Terverifikasi | tidak tercatat |
| 2 | Hero image / "Verdant Market West" "UP TO 70% OFF" | On load, hero | BELUM TERAMATI (foto dan teks statis; tidak ada gerakan) | tidak tercatat |
| 3 | Nav underline / "BEST SELLERS" | Hover, header | BELUM TERAMATI (underline muncul saat hover — hover state, tanpa gerakan) | tidak tercatat |
| 4 | Product image swap / first product card, "Choose options" | Hover, Best Sellers grid | BELUM TERAMATI (tidak ada perubahan terlihat) | tidak tercatat |
| 5 | Scroll reveal / product sections | Scroll, whole homepage | BELUM TERAMATI (section sudah ada saat dicapai; tidak ada fade/slide) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 4 animasi.

## 9. ALUR

Homepage → scroll ke bawah melalui hero, "SHOP BY BRAND", "SHOP BY SPORT", "NEW ARRIVALS", "BEST SELLERS", "Our Story", reviews, newsletter, footer → halaman kedua BEST SELLERS dari nav (isi hanya §12 — visual tidak terverifikasi).

## 10. RESPONSIF

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. YANG TIDAK ADA

- Tidak ada cookie banner.
- Tidak ada login gate dan tidak ada age gate.
- Tidak ada scroll fade/reveal.
- Tidak ada loading screen berteks atau counter.
- Tidak ada perubahan terlihat saat hover pada kartu produk / "Choose options".
- Tidak ada perilaku slide carousel yang terverifikasi (tidak ada carousel di halaman ini).

## 12. YANG BELUM PASTI

- Halaman kedua BEST SELLERS (hanya di §12, TIDAK direplika di build — rendering visual tidak terverifikasi): "341 PRODUCTS" — "SORT BY" — filter "AVAILABILITY" "PRICE" "PRODUCT TYPE" "BRAND" "SIZE" "GENDER" "COLOR" — pagination 1–11 — "COMPLETE YOUR LOOK" — contoh produk "Korva Class Graphic Hoodie" "Verdant Market West price" "EGP 3,709.00" "Regular price" "EGP 5,299.00[-30%]".
- Teks "Our Story" terpotong di teks halaman pada "— no" — tidak dilengkapi, jangan karang.
- Teks newsletter terpotong di teks halaman pada "unlock your discou" — tidak dilengkapi, jangan karang.
- Teks marquee terpotong di tepi layar pada "TERMS AND CONDITIONS APPLY" — tidak dilengkapi.
- Nama dan harga produk "NEW ARRIVALS" tidak tercatat di laporan — tidak dilengkapi, jangan karang.
- Nama dan harga produk "BEST SELLERS" selain contoh "Stridex Raptor Freestyle Football Boots" tidak tercatat di laporan — tidak dilengkapi, jangan karang.
- Load pertama homepage merender screenshot putih kosong; reload memuat normal — kondisi load di browser observasi, bukan cacat situs; di build semua gambar berupa panel placeholder berlabel.
- Judul tab browser tidak tercatat di laporan.
- Ukuran viewport desktop tidak tercatat di laporan.
