# Spesifikasi Replika 1:1 — Terra & Clay Two Terra & Clay Two — https://terraclaytwo.example

Gabungan No. 497 (DPS batch 60, SiteInspire). Diobservasi live 28 Nov 2026 ~02:28–02:35 Makkah. Homepage dimuat 2× (load awal + reload), di-scroll penuh atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (/collections/best-sellers). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie modal dan tidak ada age gate yang terlihat di screenshot.

## 1. Identitas

- Nama situs: Terra & Clay Two
- URL: https://terraclaytwo.example
- Jenis: situs e-commerce perawatan kulit, satu homepage + halaman kedua /collections/best-sellers.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Bar pengumuman hijau pucat; header krem; hero latar hitam dengan huruf kuning pucat/krem.
- Bentuk starburst kuning dengan teks "25% OFF EVERYTHING!".
- Panel promo hijau pucat; kartu produk di latar krem.
- Tanda "25% OFF EVERYTHING!" merah pada tiap kartu produk.
- Harga sale dengan harga reguler dicoret.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Bar pengumuman hijau pucat: "BLACK FRIDAY DEAL! FREE MICELLAR WITH ORDERS $95+ →".
- Header krem: "Terra & Clay Two Terra & Clay Two" di kiri; navigasi "SHOP SALE", "BEST SELLERS", "3-STEP SYSTEM", "BUNDLES & SETS", "SKIN QUIZ", "PRO TIPS"; "Search" dan "CART" di kanan.
- Hover navigasi 2×: pertama "BEST SELLERS" — tidak ada perubahan dropdown yang terlihat di screenshot akhir; kedua "SHOP SALE" — dropdown krem terbuka menampilkan "CLEANSE", "TREAT", "HYDRATE", "PROTECT", "BUNDLES & SETS", "SHOP ALL" dan kartu unggulan "THE 3 STEP SYSTEM FOR CLEAR SKIN — $106.50-$114.00" (reguler "$142.00-$152.00").

## 4. Hero

- Latar hitam, huruf kuning pucat/krem: "we ONLY DO THIS once A YEAR" dan, pada bentuk starburst kuning, "25% OFF EVERYTHING!", dengan foto produk, foto model, dan pil "SHOP SALE".

## 5. Isi homepage

### 5.1 Panel promo

- Panel hijau pucat "TODAY ONLY! WE'RE GIVING AWAY FREE STUFF" — "*with every order over $95, you'll get a FREE MICELLAR CLEANSING PADS jar while supplies last" dan "MICELLAR CLEANSING PADS".

### 5.2 "25% OFF: BEST SELLERS"

- "25% OFF: BEST SELLERS" dengan kartu-kartu berikut (harga sale Black Friday 25% OFF dari screenshot; harga reguler dicoret):
  - "MANDELIC CLEARING SERUM — Glass skin in a bottle. — $40.50-$69.00" (reguler "$54.00-$92.00")
  - "OMEGA RICH MOISTURIZER — $48.00" (reguler "$64.00")
  - "STUDIO-SMOOTH MICRODERMABRASION TREATMENT SCRUB — $33.00" (reguler "$44.00")
  - "SCREENTIME NON-COMEDOGENIC HYDRATING SUNSCREEN SPF30 — $28.50" (reguler "$38.00")
  - "MICELLAR CLEANSING PADS — $18.00" (reguler "$24.00")
  - "CLEAN CLEAN CLEANSER — $12.00-$25.50" (reguler "$16.00-$34.00")
  - "THE SYSTEM MINI KIT — $28.50" (reguler "$38.00")
- Tiap kartu ditandai "25% OFF EVERYTHING!" merah, dengan tombol "ADD TO CART" atau "CHOOSE OPTIONS" dan rating bintang di screenshot, contoh "(366)", "(634)" (rating tidak dilekatkan ke produk tertentu dalam laporan).

### 5.3 "MEET Terra & Clay Two"

- "MEET Terra & Clay Two" — "Terra & Clay Two knows good skin. As a licensed esthetician and New York's Acne Whisperer, she's transformed the skin of thousands." dan "Learn more about Terra & Clay Two".

### 5.4 Press dan Instagram

- Pita press dengan "InStyle", "New York" dan "VOGUE" yang sebagian terlihat.
- Grid Instagram "@terraclaytwo" — sebagian besar gambarnya masih memuat / tile krem kosong di screenshot (lihat bagian 12).

## 6. Footer

- Footer dengan "Explore", "Help", "Get on the list" dan "© 2026, Terra & Clay Two Terra & Clay Two".

## 7. Halaman kedua — /collections/best-sellers (https://terraclaytwo.example)

- "Home > Best Sellers", judul "Best Sellers", "7 Items", "FILTERS" di kiri untuk "ALL PRODUCTS ARE" (Non-Comedogenic, Fragrance-Free, Vegan, Derm-Tested), "PRODUCT TYPE", "BENEFITS" dan "FORMULATED FOR", dan harga sale yang sama seperti di atas, contoh "MANDELIC CLEARING SERUM — $40.50-$69.00" dan "OMEGA RICH MOISTURIZER — $48.00".

## 8. Animasi

- Saat load: hero muncul di latar hitam; tanpa fade yang teramati.
- Saat scroll: kartu best-seller dan bagian-bagian berikutnya muncul saat masuk viewport (reveal).
- Hover navigasi: dropdown "SHOP SALE" terbuka (tanpa slide/fade teramati); hover "BEST SELLERS" tidak menunjukkan perubahan dropdown.
- Pop-up email muncul saat scroll: "BETTER SKIN FOR LESS: BLACK FRIDAY IS HERE!" dengan kolom email dan "SUBMIT" — ditutup dengan X tanpa mengisi; pop-up hanya §12 (lihat bagian 12).
- Reload kedua menampilkan hero dan bar pengumuman yang sama.
- Tidak ada durasi animasi lain yang terukur dari observasi browser.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Hero appears on load | Load, hero | BELUM TERAMATI (muncul tanpa fade teramati) | tidak tercatat |
| 2 | Scroll reveal best-seller cards + later sections | Scroll, homepage | Terverifikasi | 0.6s, cubic-bezier(0, 0, .3, 1), stagger 75ms (sumber: INSPEKSI TERMINAL) |
| 3 | Nav dropdown (SHOP SALE) opening | Hover, header nav | BELUM TERAMATI (dropdown terbuka tanpa slide/fade teramati) | tidak tercatat |
| 4 | Email pop-up appearing on scroll | Scroll, homepage | BELUM TERAMATI (pop-up overlay; hanya §12) | tidak tercatat |

Terverifikasi: 1 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage: bar pengumuman "BLACK FRIDAY DEAL! FREE MICELLAR WITH ORDERS $95+ →" — header "Terra & Clay Two Terra & Clay Two" — hero "we ONLY DO THIS once A YEAR" / "25% OFF EVERYTHING!" — panel "TODAY ONLY! WE'RE GIVING AWAY FREE STUFF" — "25% OFF: BEST SELLERS" (7 kartu) — "MEET Terra & Clay Two" — pita press — grid Instagram "@terraclaytwo" — footer ("Explore", "Help", "Get on the list", "© 2026, Terra & Clay Two Terra & Clay Two"). Halaman kedua /collections/best-sellers: "Home > Best Sellers" — "Best Sellers" / "7 Items" — "FILTERS" — harga sale yang sama.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Harga di build adalah harga SALE Black Friday 25% OFF dari screenshot. Harga katalog reguler dari agen Poppy / API (The System Mini Kit $38.00, Acne Essentials $78.00, Mandelic Clearing Serum $54.00–$92.00, Double Cleanse Bundle $70.00, The 3 Step System for Clear Skin $142.00–$152.00, Temp Check Hot & Cold Therapy Mask Duo $90.00, Nice Ice Toner Pods $15.00–$48.00, Screentime Sunscreen SPF30 $38.00, Fridge to Terra & Clay Two Blemish Defense Mist $38.00) adalah data API / page data — hanya §12, bukan build.
- Foto produk, foto model, dan foto "MEET Terra & Clay Two" diganti placeholder berlabel (bukan foto asli).
- Bentuk starburst kuning digambar sebagai bentuk dekoratif (bukan aset asli).
- Rating bintang contoh "(366)", "(634)" tidak dilekatkan ke produk tertentu; rating tidak dibangun per produk.
- Jenis tombol per produk ("ADD TO CART" vs "CHOOSE OPTIONS") tidak dilekatkan satu per satu dalam laporan; di build, produk berharga rentang memakai "CHOOSE OPTIONS" dan produk harga tunggal memakai "ADD TO CART".
- Dropdown nav "SHOP SALE" di build muncul instan saat hover (tanpa animasi), sesuai pengamatan bahwa dropdown terbuka tanpa slide/fade teramati; durasi 0.2s dari terminal tidak dipakai karena gerakannya tidak terverifikasi.
- Reveal saat scroll di build memakai nilai terukur terminal: slideIn/fadeIn 0.6s, cubic-bezier(0, 0, .3, 1), stagger 75ms per urutan.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Pop-up email: "BETTER SKIN FOR LESS: BLACK FRIDAY IS HERE!" dengan kolom email dan "SUBMIT" — muncul saat scroll, ditutup dengan X tanpa mengisi; tidak ada di build.
- Harga katalog dari agen Poppy (API, bukan screenshot): The System Mini Kit $38.00, Acne Essentials $78.00, Mandelic Clearing Serum $54.00–$92.00, Double Cleanse Bundle $70.00, The 3 Step System for Clear Skin $142.00–$152.00, Temp Check Hot & Cold Therapy Mask Duo $90.00, Nice Ice Toner Pods $15.00–$48.00, Screentime Sunscreen SPF30 $38.00, Fridge to Terra & Clay Two Blemish Defense Mist $38.00 — semuanya USD dan in stock; itu harga reguler, sedangkan harga di screenshot adalah harga sale 25% OFF.
- Sebagian besar gambar grid Instagram masih memuat / tile krem kosong di screenshot (satu tile abu-abu dengan ikon Instagram terlihat); teks kutipan press tidak penuh.
- Detail potret "MEET Terra & Clay Two" tertutup pop-up di satu tampilan.
- Tidak ada cookie modal dan tidak ada age gate yang terlihat di screenshot.
