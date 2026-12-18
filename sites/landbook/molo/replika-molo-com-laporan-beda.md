# Laporan Beda — Sable Goods Systems (replika vs situs asli)

- **URL:** https://sablegoodssystems.example (dialihkan ke https://sablegoodssystems.example)
- **JENIS SITUS:** Toko online pakaian anak — Sable Goods Systems
- **Tanggal observasi:** 27 Nov 2026, Env 1
- **Sumber:** laporan inspeksi DPS batch 21 (laporan-inspeksi-batch-21-dps.md) — bagian No. 302 — + replika-molo-com-spesifikasi.md + terminal-inspeksi-batch-21.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Skiwear Guide dalam file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Ticker atas | Ticker hitam bergeser ke kiri terus-menerus, pesan "Extra 25% off all discounted items* with code BLACKWEEK25" | Marquee berjalan dengan pesan berulang; kecepatan marquee adalah placeholder implementasi (durasi asli "tidak tercatat") | Ukur kecepatan ticker persis bila tersedia; sampai saat itu biarkan placeholder | Low |
| 2 | Homepage | Hero | Foto hitam-putih lebar: anak-anak melompat sambil memegang papan putih besar "Black Week" / "Sable Goods Systems" | Panel placeholder berlabel; bukan foto asli | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 3 | Homepage | Carousel hero | 5 slide, penghitung "1 / 5", tombol "Previous Slide" / "Next Slide" (perilaku slide belum teramati — klik tertutup overlay cookie) | Tombol tampil tetapi inert; penghitung "1 / 5" statis | Uji perilaku slide pada situs asli bila overlay dapat dilewati tanpa menerima cookie; sampai saat itu biarkan inert | Low |
| 4 | Homepage | Navigasi header | Menu hover TEEN / JUNIOR / ABOUT (belum teramati — hover tertutup overlay cookie) | Navigasi statis, tanpa menu hover | Tidak perlu diperbaiki — efek hover yang tidak terverifikasi tidak boleh dikarang | Low |
| 5 | Homepage | Bagian di bawah hero | Bagian SKIWEAR GUIDE / NEW ARRIVALS / BOYS CLOTHING / FLECE JACKETS / SNOWSUITS / GIRLS CLOTHING / JEANS GUIDE / OUTERWEAR didokumentasi dari konten halaman (scroll visual terblokir panel cookie) | Bagian tampil dengan teks verbatim dari konten halaman | Tidak perlu diperbaiki — teks berasal dari konten halaman yang tercatat | Low |
| 6 | Homepage | Carousel produk | Kontrol PREVIOUS / NEXT di bagian-bagian homepage (perilaku belum teramati) | Kontrol tidak ditampilkan sebagai carousel aktif; produk tampil sebagai grid statis | Uji perilaku carousel bila tersedia; sampai saat itu biarkan statis | Low |
| 7 | Homepage | Banner cookie | Banner "YOU CONTROL YOUR DATA" terlihat sepanjang observasi | Banner TIDAK direplika di build (teks hanya di §12 spesifikasi) | Tidak perlu diperbaiki — banner cookie tidak pernah direplika di build | Low |
| 8 | Homepage | Pemberitahuan sambutan | Pemberitahuan "WELCOME!" / "We noticed you may be in Saudi Arabia..." muncul saat scroll | Pemberitahuan TIDAK direplika di build (teks hanya di §12 spesifikasi) | Tidak perlu diperbaiki — pemberitahuan hanya §12 | Low |
| 9 | Semua | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, abu-abu pucat — bukan kode hex terukur); font memakai keluarga generik sans-serif | Nilai terukur (hex, nama font) sudah dicatat di section INSPEKSI TERMINAL pada prompt final; build tetap deskriptif | Medium |
| 10 | Semua | Semua gambar | Foto/gambar situs asli (hero, produk) | TANPA gambar asli sama sekali — build hanya teks, blok berwarna, dan panel placeholder berlabel | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 11 | Semua | Animasi | 1 animasi terverifikasi (ticker bergeser); 5 BELUM TERAMATI | Ticker berjalan sebagai marquee; sisanya statis tanpa gerakan | Tidak perlu diperbaiki | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Ticker atas: "Extra 25% off all discounted items* with code BLACKWEEK25".
- Header: "TEEN" / "JUNIOR" / "BABY & TODDLER" / "ABOUT"; "LOGIN" / "Search" / "Favourites 00" / "Cart 00".
- Hero: "SAVE UP TO 50% + 25% EXTRA*" / "EXPLORE THE FULL SELECTION NOW »"; penghitung "1 / 5" dengan "Previous Slide" / "Next Slide".
- Bagian: "SKIWEAR GUIDE" / "LEARN MORE"; "NEW ARRIVALS: CLOTHING" / "EXPLORE NOW"; "BOYS CLOTHING" / "SHOP NOW"; "FLECE JACKETS" / "SHOP NOW"; "SNOWSUITS FOR WINTER" / "SEE THE FULL SELECTION"; "GIRLS CLOTHING" / "SHOP NOW"; "JEANS GUIDE" / "EXPLORE NOW"; "OUTERWEAR: GIRLS" / "OUTERWEAR: BOYS".
- Produk: "HANSINE PRO SKI JACKET FROM €376.00"; "JUMP PRO SKI PANTS FROM €278.00"; "HUX SNOWSUIT FROM €411.00"; "KEILO WOOL BEANIE €62.00"; "RIHANNA WOOL T-SHIRT FROM 93.00€83.70".
- Footer: "HELP" / "TERMS AND CONDITIONS" / "PRIVACY POLICY" / "FAQ" / "CONTACT" / "CHRISTMAS SHOPPING" / "RIGHT OF WITHDRAWAL" / "EU LEGAL GUARANTEE NOTICE" / "COOKIE SETTINGS"; "ABOUT" / "OUR STORY" / "RESPONSIBILITY" / "STORE FINDER" / "ONLINE PARTNERS"; "FOLLOW US" / "INSTAGRAM"; "JOIN OUR NEWSLETTER AND ENJOY 10% OFF YOUR FIRST ORDER*. STAY UPDATED ON COLLECTION LAUNCHES, LATEST" (terpotong); "EN / EUR"; "© Sable Goods Systems 2026".
- Halaman kedua Skiwear Guide: "READY FOR THE SLOPES?" / "LEARN MORE ABOUT THE TECHNICAL FEATURES"; "EXCEPTIONALLY WATERPROOF" / "HIGHLY BREATHABLE" / "MAXIMUM WARMTH" / "OUTSTANDING DURABILITY"; "SKI JACKETS" / "SKI PANTS" / "BASE & MID-LAYERS" / "SKI ACCESSORIES"; "SUSPENSKI €32.00"; "ALPINE SKI JACKET FROM €340.00".
- Foto hero yang buram lalu tajam adalah efek pemuatan — build memakai placeholder statis.
- Tidak ada login gate — tidak ada yang ditambahkan di build.
