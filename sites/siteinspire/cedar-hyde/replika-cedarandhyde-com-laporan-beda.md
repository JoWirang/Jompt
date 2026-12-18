# Laporan Beda — Kanso Objects Lab (replika vs situs asli)

- **URL:** https://kansoobjectslab.example
- **JENIS SITUS:** E-commerce retail kurasi
- **Tanggal observasi:** 26 Nov 2026
- **Sumber:** laporan inspeksi batch-14-siteinspire (laporan-inspeksi-batch-14.md) + replika-cedarandhyde-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman produk Column Candles sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage, produk | Hero, produk | Foto asli (tata meja hero, foto produk sweater / tableware / lilin — warm natural-light lifestyle) | Blok placeholder berwarna deskriptif tiap foto dengan label deskripsi — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 2 | Homepage | Hero | Slideshow hero 4 slide dengan isi dan timing asli | Hanya isi slide 1 yang tercapture ("Feeling thankful for the warm glow of family and friends" + "SET YOUR HOLIDAY TABLE"); tombol slide 2–4 hanya menandai BELUM TERAMATI (tidak mengganti headline) | Amati isi slide 2–4 dan timing slideshow dari situs asli dan tambahkan | Medium |
| 3 | Homepage | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 4 | Homepage | Carousel produk | Carousel produk dengan tombol "Next" (fungsinya tidak teramati) | Grid produk statis (tombol "Next" carousel tidak direplika karena fungsinya BELUM TERAMATI) | Klik tombol "Next" di situs asli, amati fungsinya, lalu samakan | Low |
| 5 | Homepage, produk | Keranjang | Alur "Quick add / ADD TO CART" dan CART 0 asli (tidak dipakai saat observasi) | Tombol "Quick add / ADD TO CART" ditampilkan tanpa fungsi keranjang (alurnya BELUM TERAMATI) | Amati alur keranjang dari situs asli dan samakan | Low |
| 6 | Semua | Semua | Homepage + halaman produk sebagai halaman terpisah (URL berbeda) | Satu file index.html; halaman produk Column Candles sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Homepage | Hero | Durasi / timing slideshow hero persis | Timing slideshow tidak teramati — tidak ada interval otomatis di build | Ukur timing slideshow dari situs asli bila memungkinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header: nav "WOMEN / HOME / DESIGNERS" (dropdown tertutup) + wordmark "Kanso Objects Lab & Kanso Objects Lab / Kanso Objects Lab" + "ACCOUNT / SEARCH / CART 0".
- Hero slide 1: "Feeling thankful for the warm glow of family and friends" + "SET YOUR HOLIDAY TABLE" (hero adalah slideshow — "Slide image" 4× di struktur halaman).
- Baris produk 1: "Medium Plato / Muskhane / $ 32.00" / "Pottery Vase Cover / Muskhane / $ 75.00" + link brand "MUSKHANE" / "SHOP SWEATERS".
- Baris sweater 14 produk lengkap dengan nama / brand / harga / label "New" (Bel Sweater in Apple Red $ 328.00 New, The Draped Turtleneck in Black $ 175.00 New, Lazlo Sweater in Ocean $ 324.00, Brisa Top in Ocean $ 286.00, Seamless Cashmere Parka Charcoal/Mocha/Light Gray $ 725.00, Low Gauge Pullover $ 450.00, Bel Sweater in Mud $ 328.00, Roll Vest $ 298.00, Preppie V-Neck Relaxed Long Sweater $ 560.00, Uprooted Crew Neck Relaxed Sweater $ 560.00, Used Ankle Cut 13.5 oz Selvedge Denim in Dark Vintage $ 640.00, Unisex 11 oz Selvedge Denim Chore Jacket $ 698.00) + link brand "CHIMALA" / "BACK IN STOCK / VIRGINIA SIN".
- Baris home 12 produk lengkap (Round Quadrille Placemat $ 35.00, Country Tea Towel $ 59.00, Doudou Tea Towel $ 59.00, Rivoli Napkin $ 52.00, Quadrille Placemat $ 35.00, Artisan Felt Placemat $ 15.00, Rythmo Napkin $ 35.00, Rythmo Tablecloth in Lin/Rouge From $ 350.00, Rythmo Tablecloth in Lin/Noir From $ 350.00, Two-Tone Pastille in Blush-Caramel From $ 18.00, Rivoli Tablecloth From $ 399.00, Phenix Tea Towel $ 45.00).
- Band "LOYALTY REWARDS / Earn points for every purchase and receive store credit, plus extra VIP perks. / LEARN MORE".
- Footer: "A Modern Day Kanso Objects Lab" + body verbatim + kolom Company (Visit Us / About Us / Journal) + Help (Customer Service / Loyalty Rewards / Returns Policy / Shipping / Gift Cards / Terms & Conditions / Your privacy choices) + sosial Instagram/Facebook/Pinterest/YouTube + "Follow on Shop"; TIDAK ADA baris copyright (tidak dikarang).
- Halaman produk Column Candles: "Greentree Home" / "Column Candles" / "Regular price / $ 38.00" / "Shipping calculated at checkout." / "Zero interest / 2 payments of $19.00 with shop" / 7 tombol warna "CREAM / ANTIQUE / BAMBOO / ESPRESSO / MOONDUST / BLUE SLATE / NATURAL" (CREAM terpilih) / kuantitas "− 1 +" / "ADD TO CART" / tab "DESCRIPTION / DETAILS" / deskripsi "Nine-inch Column Candles signify the strength and stability of loving relationships. These large, striking candles are hand-poured and completed in New York with 100% North American beeswax." / "Pairs well with / Small Spindle Candle Holder / $ 230.00" / "DESIGNER PROFILE / Greentree Home" (deskripsi TERPOTONG di "100% [beeswax candles") / "SHOP THE COLLECTION" / "RELATED ITEMS" (Tea Light Candles $ 32.00, Votive Candles $ 28.00, Cone Taper Candles $ 37.00, Everyday Taper Candles $ 18.00).
- Diskrepansi ketersediaan Column Candles dicatat KEDUA sumber (katalog: semua warna tersedia $38.00; halaman live: ketujuh warna "VARIANT SOLD OUT OR UNAVAILABLE") — tidak diselesaikan.
- Produk katalog-saja (Twist Taper $26.00, Square Taper $27.00, Tuscan Rosemary $68.00, Green Goddess $68.00, Tele Taper $26.00, Utility Vessel $175.00, Adriatic Muscatel Sage $68.00, No. 13 Nouvelle Vague $40.00) TIDAK ditambahkan ke replika homepage.
- Tidak ada yang dibeli; tidak ada yang ditambahkan ke cart.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi slide 2–4 hero slideshow (hanya slide 1 yang tercapture).
- Timing slideshow hero (4 slide).
- Deskripsi "DESIGNER PROFILE" Greentree Home setelah "100% [beeswax candles" (terpotong).
- Isi dropdown nav "WOMEN", "HOME", "DESIGNERS" (tidak dibuka).
- Alur carousel "Next", "Quick add / ADD TO CART", "ACCOUNT", "SEARCH", "LEARN MORE", "Follow on Shop", "Scroll to top", widget chat / loyalty (tidak diklik).
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Durasi / easing semua animasi: tidak tercatat.
