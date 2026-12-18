# Laporan Beda — Arunika Works (replika vs situs asli)

- **URL:** https://arunikaworks.example
- **JENIS SITUS:** Toko parfum online (e-commerce parfum dan produk perawatan)
- **Tanggal observasi:** 27 Nov 2026, 12:16–12:26 UTC (15:16–15:26 Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 15 (laporan-inspeksi-batch-15-dps.md) — bagian Site 3 (No. 273) — + replika-dsanddurga-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Who What Why sebagai halaman kedua di file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, krem/beige, biru-abu pucat — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Foto hitam-putih asli lilin menyala dan botol parfum | Kotak placeholder berlabel "Foto hero: lilin menyala dan botol parfum (hitam-putih)" — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Seksi "SHOP THE ..." | Daftar produk/kategori yang sama diulang berkali-kali di page view (28 entri seksi, termasuk "SHOP THE SALE" dua kali) | Tiap seksi berbeda ditampilkan SATU kali; pola pengulangan dicatat di sini dan di spesifikasi §7.25 | Tidak perlu diperbaiki — pengulangan adalah artefak page view, bukan 28 seksi berbeda yang disengaja | Low |
| 4 | Homepage | Overlay | Dialog pengiriman "We don't ship to Saudi Arabia" dan pop-up email "Get 10% off your first order" muncul saat load/reload dan navigasi; ditutup dengan X | TIDAK direplika sebagai form aktif: tidak ada dialog pengiriman, tidak ada pop-up email, tidak ada field email yang mengumpulkan data; perilakunya hanya didokumentasikan di spesifikasi §12 | Tidak perlu diperbaiki — overlay sengaja tidak direplika sebagai form aktif | Low |
| 5 | Semua | Cookie banner | Banner hitam "WE RESPECT YOUR PRIVACY" di bawah, tanpa kontrol X; tetap terlihat sepanjang observasi | TIDAK ada cookie banner di build (teksnya hanya di spesifikasi §12, sesuai aturan) | Tidak perlu diperbaiki — banner tidak ditekan saat observasi dan tidak direplika | Low |
| 6 | Semua | Semua | Durasi / easing animasi persis | Tidak ada animasi di build — situs asli juga tidak menunjukkan animasi yang terverifikasi (0 Terverifikasi di §8A) | Tidak perlu diperbaiki — tidak ada gerakan yang terverifikasi untuk direplika | Low |
| 7 | Homepage | "SHOP BEST SELLERS" | Produk "dengan harga sale dan rating" | Harga sale ditampilkan ("Sale price $225"); nilai rating TIDAK ditampilkan karena tidak tercatat di laporan | Catat nilai rating dari situs asli bila tersedia | Low |
| 8 | Who What Why | Foto hero | Foto hitam-putih asli gunting besar (kiri) dan jam hitam ~12:00 "RADIO CONTROLLED" vertikal (kanan) | Kotak placeholder berlabel untuk kedua foto — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Low |
| 9 | Homepage | Product grid | Gambar produk asli (biru-abu pucat) | Kotak placeholder berlabel per produk — gambar asli tidak disalin | Ganti placeholder dengan gambar produk asli bila tersedia | Low |
| 10 | Homepage | Teaser "Welcome gift" | Teaser vertikal hitam di tepi kiri dengan kontrol "Close teaser" | Teaser ditampilkan sebagai strip vertikal statis dengan teks "Welcome gift" (kontrol close inert) | Tidak perlu diperbaiki — perilaku close tidak diuji saat observasi | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Announcement bar: "ORDERS $225+: FREE IDKW LAYERING KIT | ORDERS $300+:ADD A FREE BIG SUR VOTIVE" (tanpa spasi setelah titik dua pada "$300+:ADD").
- Header: logo "Arunika Works"; navigasi "BLACK FRIDAY", "PERFUME" [collapsed], "HOME" [collapsed], "BODY", "GIFTS AND SETS", "SCENT TYPE" [collapsed], "ABOUT"; kanan "Brooklyn NYC", ikon akun, ikon search, ikon bag.
- Hero: "BLACK FRIDAY IS HERE" / "THE BIGGEST SALE OF THE YEAR IS ON: UP TO 30% OFF SITEWIDE" / "11/24 - 11/30" (page list: "NOVEMBER 24 – NOVEMBER 30") / "Get a free I Don't Know What layering kit." / tombol "Shop Black Friday" / "Available on arunikaworks.example and in stores".
- "SHOP BEST SELLERS": STEPPED OUT ("A woody chypre of patchouli and amber, with a hint of vanilla."), DEEP DARK ("A rich, dark, and mysterious scent."), I DON'T KNOW WHAT ("A clean, fresh, and versatile scent.", "Sale price $225") — termasuk pengulangan nama seperti teramati.
- Semua seksi "SHOP BY ...": CATEGORY, SCENT TYPE, COLLECTION (15 nama), SIZE, PRICE, GENDER, OCCASION, SEASON, MOOD, INGREDIENT (12 bahan), BRAND (12 brand), RATING, AVAILABILITY, DISCOUNT, SHIPPING, RETURN, WARRANTY, GIFT, SALE.
- Product grid: 15 parfum, semua "Sale price $225" (I DON'T KNOW WHAT dua kali, varian "50 mL" dan "50mL+2 sizes"); "THE DISCOVERY SET — Sale price $240, Regular price $240".
- Semua seksi "SHOP THE ..." tercantum di spesifikasi §7.25 apa adanya; di build tiap seksi berbeda tampil satu kali.
- Footer newsletter: "Subscribe to receive a complimentary gift with your first order" + field "EMAIL" + "Subscribe"; footer Shop/About/Info/Legal/Stores lengkap; "Change country or currency SHIPPING TO: UNITED STATES"; "©2026 Arunika Works".
- Halaman kedua Who What Why: "We believe the power of scent is equal to that of sight and sound." + body terpotong + "Each ofourfumes is a rich narrative." + "Kavi and David" + "We create authentic studies" + "Made in New York" + "NYC is inourDNA." + "We started from scratch and did itourway." + "(More Sid than Sinatra)."
- Kontradiksi dicatat apa adanya di kedua sisi (lihat spesifikasi §12).
