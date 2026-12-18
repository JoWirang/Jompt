# Laporan Beda — Terra & Clay West (replika vs situs asli)

- **URL:** https://terraclaywest.example
- **JENIS SITUS:** Toko online pakaian sepeda teknis — Terra & Clay West
- **Tanggal observasi:** 27 Nov 2026, Env 1
- **Sumber:** laporan inspeksi DPS batch 22 (laporan-inspeksi-batch-22-dps.md) — bagian No. 306 — + replika-pasnormalstudios-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view About dalam file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Ticker atas | Ticker hitam bergeser ke kiri antar load, tiga pesan berulang | Marquee berjalan dengan tiga pesan berulang; kecepatan marquee adalah placeholder implementasi (durasi asli "tidak tercatat") | Ukur kecepatan marquee persis bila tersedia; sampai saat itu biarkan placeholder | Low |
| 2 | Homepage | Hero / produk | Foto hero dan produk tampil sebagai placeholder abu-abu polos lalu termuat setelah jeda | Panel placeholder berlabel; bukan foto asli | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 3 | Homepage | Baris produk | Kontrol carousel "Previous" / "Next" (perilaku slide tidak terverifikasi — tidak diklik, halaman tertutup overlay cookie) | Tombol tampil tetapi inert | Uji perilaku slide pada situs asli bila overlay dapat dilewati tanpa menerima cookie; sampai saat itu biarkan inert | Low |
| 4 | Homepage | Best sellers | Section "Best sellers" dengan nama dan harga produk terpotong di teks halaman | Judul "Best sellers" + panel placeholder berlabel yang menyatakan nama dan harga terpotong (tidak dilengkapi) | Tidak perlu diperbaiki — teks terpotong tidak boleh dilengkapi | Low |
| 5 | Homepage | Section editorial | Judul "From Copenhagen, with love", "For Every Ride", dan tiga judul "New Stories" terpotong di teks halaman | Judul tampil terpotong di titik yang sama; lanjutannya tidak dilengkapi | Tidak perlu diperbaiki — teks terpotong tidak boleh dilengkapi | Low |
| 6 | Homepage | Cookie banner | Banner "Before browsing" terlihat sepanjang observasi, halaman redup abu-abu di belakangnya | Banner TIDAK direplika di build (teks hanya di §12 spesifikasi) | Tidak perlu diperbaiki — banner cookie tidak pernah direplika di build | Low |
| 7 | Homepage | Pop-up newsletter | Pop-up "Join the ride" muncul saat scroll kembali ke atas, ditutup dengan X | Pop-up TIDAK direplika di build (teks hanya di §12 spesifikasi) | Tidak perlu diperbaiki — pop-up tidak pernah direplika di build | Low |
| 8 | Homepage | Hover | Hover "Shop" dan kartu produk tidak dapat diverifikasi (target tertutup overlay cookie) | Navigasi dan kartu produk statis, tanpa efek hover | Tidak perlu diperbaiki — efek hover yang tidak terverifikasi tidak boleh dikarang | Low |
| 9 | Semua | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, abu-abu — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 10 | Semua | Semua gambar | Foto/gambar situs asli (hero, produk) | TANPA gambar asli sama sekali — build hanya teks, blok berwarna, dan panel placeholder berlabel | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 11 | Semua | Animasi | 1 animasi terverifikasi (ticker bergeser); 5 BELUM TERAMATI | Ticker berjalan sebagai marquee; sisanya statis tanpa gerakan | Tidak perlu diperbaiki | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Ticker atas: "Free shipping on orders above €200" — "Subscribe for 10% off" — "The best gifts for cyclists." + tautan "Shop now".
- Header: "Shop" "Gift Shop" "Stories" / "Search" "Account" "Cart"; logo bertumpuk "Terra & Clay West" / "INTERNATIONAL CYCLING CLUB".
- Baris navigasi kedua lengkap (40+ item, termasuk "T.K.O." "Mechanism" "Salomon" "PORTER" "Fizik").
- Hero: "New in" — "T.K.O. Terra & Clay West and Terra & Clay West, featuring the new Dark Cherry colourway." — "Shop the Collection".
- Baris produk utama: kelima produk T.K.O. dengan harga €320 / €280 / €260 / €320 / €210.
- Section editorial: "New for the season. Winter riding essentials, refined." — "SHOP WINTER RIDING"; "From the cold, into the warmth. Our new Winter Warmer guide is live." — "Read more".
- Footer "JOIN THE RIDE": "Sign up to enjoy 10% off your first order." / "SUBSCRIBE" / "SHIPPING TO: INTERNATIONAL (EUR)" / "© Terra & Clay West 2026".
- Halaman kedua About: kedua paragraf verbatim + fakta perusahaan ("CVR no.: 36440473", "Århusgade 126, DK-2150, Copenhagen, Denmark", "+45 3133 3338").
- Tidak ada login gate dan tidak ada age gate — tidak ada yang ditambahkan di build.
- Tidak ada scroll fade/reveal — build statis saat scroll.
