# Laporan Beda — Terra & Clay Plus (replika vs situs asli)

- **URL:** https://terraclayplus.example
- **JENIS SITUS:** e-commerce peralatan dapur
- **Tanggal observasi:** 26 Nov 2026
- **Sumber:** laporan inspeksi batch-13-siteinspire (laporan-inspeksi-batch-13.md) + replika-greatjonesgoods-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman produk The Dutchess sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage, produk | Hero, kategori, produk, galeri | Foto asli (Dutch oven enamel hijau di atas kompor, dapur hangat, orang ber-apron hijau; foto produk; 10 thumbnail galeri) | Blok placeholder berwarna deskriptif tiap foto dengan label deskripsi — foto asli tidak disalin | Ganti placeholder dengan media asli bila tersedia | Medium |
| 2 | Homepage | Hero | Dua capture berbeda: page data "Meet the new Dutchess" vs screenshot "Make the kitchen the heart of the home." | Build menampilkan headline screenshot ("Make the kitchen the heart of the home." + label "The Dutchess" + tombol "Shop the Dutchess") dan mencatat KEDUA versi di catatan — tidak memilih salah satu | Tidak ada — kedua versi sudah dicatat apa adanya | — |
| 3 | Homepage | Announcement bar | Announcement bar berputar 2 pesan dengan interval asli | Interval rotasi placeholder (5 detik di build) — interval persis tidak tercatat di observasi | Ukur interval persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (bukan kode hex terukur); font memakai keluarga generik serif/sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 5 | Produk | Galeri | Galeri foto 10 thumbnail asli dengan panah + counter "1 of 10" | 10 kotak placeholder + counter "1 of 10" (panah tidak berfungsi — foto tidak tersedia) | Ganti placeholder dengan foto galeri asli bila tersedia | Low |
| 6 | Semua | Semua | Homepage + halaman produk sebagai halaman terpisah (URL berbeda) | Satu file index.html; halaman produk sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Announcement bar berputar 2 pesan: "End of Year Sale! Up to 75% off! (Final Sale and while supplies last.)" dan "Free shipping $100+, 30-day trial, free returns".
- Cookie banner verbatim ("We use cookies to improve your browsing experience. You can opt out of non-essential cookies by clicking the link below. For more information, please see our Privacy Policy.") — tombol "Decline", "Accept"; "Decline" diklik.
- Pop-up HANYA load 1: "Subscribe to save! Enjoy 15% off your first order when you sign up for our emails." / field "Email Address" / tombol "Sign Up" / "No Thanks" — ditutup; gambar pop-up membawa alt text "Get 10% OFF" (gambar bilang 10% sementara teks pop-up bilang 15% — KEDUA penulisan dicatat). Teaser "Get 15% off!" kanan bawah tetap ada + tombol "Close teaser".
- Header: nav kiri "New Arrivals", "Shop All +", "Sale"; tengah wordmark "Terra & Clay Plus" serif dekoratif besar; kanan ikon search, "Recipes +", "About", "Account", cart "Open Cart 0".
- Hero: DUA CAPTURE BERBEDA dicatat apa adanya — page data "Meet the new Dutchess" dan screenshot "Make the kitchen the heart of the home." dengan label "The Dutchess" + tombol "Shop the Dutchess". Foto hero: Dutch oven enamel hijau di atas kompor, dapur hangat, orang ber-apron hijau; latar krem hangat; headline serif gelap besar.
- "SHOP BY CATEGORY": ubin "Cookware", "Bakeware", "Sets", "Sale" (+ link "Shop All" di page data).
- Baris "Most Popular" dengan tab "Most Popular", "Cookware", "Bakeware", "Sets", "Sale" — HANYA tab "Most Popular" yang dibuka; 4 produk: "The Dutchess" — "Enameled Cast Iron Dutch Oven" — "Sale price $75" — "Original price $250" — "4.5 stars out of 5 stars (451 Reviews)" — "Add to Cart" — warna "Broccoli"; "Little Sheet" — "Bakeware" — "Sale price $28" — "Original price $40" — "4.6 stars out of 5 stars (225 Reviews)"; "Holy Sheet" — "Bakeware" — "Sale price $35" — "Original price $50" — "4.4 stars out of 5 stars (870 Reviews)"; "Hot Dish" — "Bakeware" — "Sale price $40" — "Original price $120" — "4.3 stars out of 5 stars (407 Reviews)".
- Strip di bawah produk: "Free shipping $100+, 30-day trial, free returns".
- Footer: "Serving up fresh news, recipes, exclusives, and more. Join our email list." / field "Enter your email" / tombol "Submit"; kolom link + sosial + legal dari laporan; baris bawah "Copyright 2026 Terra & Clay Plus".
- Halaman produk The Dutchess: badge "End of Year Sale: Up to 75% Off!", heading "The Dutchess", harga "$250" dicoret, harga sale "$75", rating "4.5 (451 Reviews)", "Free shipping on orders over $100", "30-day free trial, with free returns", "Color: Broccoli", 6 swatch warna "Broccoli", "Blueberry", "Pepper", "Taffy", "Mustard", "Salt" (bulat: hijau gelap, biru, hitam, pink, kuning mustard, putih), tombol "Add to Cart | $250 $75", teks merah miring "Final Sale", "or 4 interest-free payments of $18.75 with affirm. Learn more about Affirm", body verbatim, "Why It's Special" (termasuk typo "Choose betweensix matte colors to match your style." [sic]), "Details" (Materials: Cast iron, enameled; Weight (with lid): 15 lbs; Dimensions: 15.75" long, 9.75" wide, 6.75" tall; Volume: 6.75 quarts), seksi collapsed "Care & Cleaning", "What to Cook".
- "You may also like" (bundled, checkbox): "Double Dutch" — "Sale price $120" — "Original price $470" — "4.5 stars out of 5 stars (451 Reviews)"; "Dutch Baby" — "Sale price $55" — "Original price $220" — "4.5 stars out of 5 stars (451 Reviews)".
- "Customer Reviews": "4.5" / "4.5 out of 5" / "Based on 451 Reviews", tab "Customer Reviews" (terpilih) / "Questions", sort "Sort by — Highest Rating" (opsi: "Most Recent", "Oldest", "Photos & Videos", "Highest Rating", "Lowest Rating", "Most Helpful", "Least Helpful"), link "Write a Review", 5 review verbatim (cathy ×2 "love the pink color" / "very nice"; Amy "Super fast shipping"; Asata "Im obsessed definitely will be buying more" [sic, tanpa apostrof]; Lupo "Love it so much I'm getting my parents one for Christmas"), tombol "Show more".
- "See what's cooking": handle "@terraclayplus", "@terraclayplus", "@terraclayplus", "@terraclayplus", "@terraclayplus"; "You may also like" carousel 3 produk (Little Sheet $28/$40, Holy Sheet $35/$50, Hot Dish $40/$120); galeri foto 10 thumbnail + panah + counter "1 of 10".
- Tidak ada form yang diisi; tidak ada sign-in / login; tidak ada pembelian.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi seksi collapsed "Care & Cleaning" dan "What to Cook".
- Isi tab "Cookware" / "Bakeware" / "Sets" / "Sale" di baris Most Popular (tidak dibuka).
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Durasi / easing semua animasi: tidak tercatat.
