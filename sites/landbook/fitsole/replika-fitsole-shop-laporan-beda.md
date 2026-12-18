# Laporan Beda — Verdant Market West (replika vs situs asli)

- **URL:** https://verdantmarketwest.example
- **JENIS SITUS:** Toko online sepatu/sneaker Mesir — Verdant Market West
- **Tanggal observasi:** 27 Nov 2026, Env 1
- **Sumber:** laporan inspeksi DPS batch 24 (laporan-inspeksi-batch-24-dps.md) — bagian No. 316 — + replika-verdantmarketwest-spesifikasi.md + data inspeksi terminal (terminal-inspeksi-batch-24.md)
- **Build yang dibandingkan:** index.html (satu file; homepage saja — halaman kedua TIDAK dibangun karena rendering visual tidak terverifikasi)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Marquee merah | Teks "BLACK Verdant Market West UP TO 70% OFF" bergerak ke samping | Marquee berjalan dengan pesan berulang; kecepatan marquee adalah placeholder implementasi (durasi asli "tidak tercatat" — tidak ada nilai marquee di CSS yang diunduh terminal) | Ukur kecepatan marquee persis bila tersedia; sampai saat itu biarkan placeholder | Low |
| 2 | Homepage | Hero / produk | Foto trainer putih di hero | Panel placeholder berlabel; bukan foto asli | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 3 | Homepage | Halaman kedua BEST SELLERS | Halaman "341 PRODUCTS" dengan filter, pagination 1–11, contoh "Korva Class Graphic Hoodie" "EGP 3,709.00" | TIDAK direplika di build — data halaman ter-load tetapi screenshot tetap putih kosong (0 gambar ter-decode), rendering visual TIDAK terverifikasi; isi hanya di §12 spesifikasi | Verifikasi visual halaman ini bila tersedia; sampai saat itu biarkan tidak dibangun | Low |
| 4 | Homepage | Our Story | Teks terpotong di teks halaman pada "— no" | Teks tampil terpotong di titik yang sama | Tidak perlu diperbaiki — teks terpotong tidak boleh dilengkapi | Low |
| 5 | Homepage | Newsletter | Teks terpotong di teks halaman pada "unlock your discou" | Teks tampil terpotong di titik yang sama | Tidak perlu diperbaiki — teks terpotong tidak boleh dilengkapi | Low |
| 6 | Homepage | Marquee | Teks terpotong di tepi layar pada "TERMS AND CONDITIONS APPLY" | Teks tampil terpotong di titik yang sama | Tidak perlu diperbaiki — teks terpotong tidak boleh dilengkapi | Low |
| 7 | Homepage | NEW ARRIVALS | Nama dan harga produk tidak tercatat di laporan | Hanya judul section | Tidak perlu diperbaiki — tidak boleh dikarang | Low |
| 8 | Homepage | BEST SELLERS | Nama dan harga produk selain contoh "Stridex Raptor Freestyle Football Boots" tidak tercatat di laporan | Hanya produk contoh yang tercatat | Tidak perlu diperbaiki — tidak boleh dikarang | Low |
| 9 | Semua | Warna dan font | Nilai persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, merah — bukan kode hex); font memakai keluarga generik sans-serif; nilai terukur ada di section INSPEKSI TERMINAL pada prompt final | Tidak perlu diperbaiki di build — build tetap tanpa hex/nama font | Medium |
| 10 | Semua | Semua gambar | Foto/gambar situs asli (hero, produk) | TANPA gambar asli sama sekali — build hanya teks, blok berwarna, dan panel placeholder berlabel | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 11 | Semua | Animasi | 1 animasi terverifikasi (marquee merah); 4 BELUM TERAMATI | Marquee berjalan; sisanya statis tanpa gerakan | Tidak perlu diperbaiki | Low |
| 12 | Homepage | Hover | Underline "BEST SELLERS" muncul saat hover (hover state, bukan animasi) | Underline muncul saat hover (CSS :hover, tanpa gerakan) | Tidak perlu diperbaiki — sudah sama | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Bar atas hitam: "Buy now pay later".
- Header: logo "Verdant Market West" di tengah; nav "BEST SELLERS" "MEN" "WOMEN" "KIDS" "BRANDS" "STRIDEX KIDS" "Verdant Market West" (merah, outline oval permanen); "Open cart 0".
- Strip marquee merah: "BLACK Verdant Market West UP TO 70% OFF" berulang, diakhiri "TERMS AND CONDITIONS APPLY".
- Hero: "BLACK Verdant Market West IS HERE" — "Verdant Market West" / "UP TO 70% OFF" — "Shop Now".
- "SHOP BY BRAND": "STRIDEX" "VAULTRA" "KORVA" "TRUE AXIS" "SKYLINE 23".
- "SHOP BY SPORT": "RUNNING" "LIFESTYLE" "BASKETBALL" "FOOTBALL" "SKATEBOARDING".
- "BEST SELLERS": produk contoh "Stridex Raptor Freestyle Football Boots" "Verdant Market West price" "EGP 4,559.00" "Regular price" "EGP 6,499.00[-30%]" + tombol "Choose options".
- "Our Story": teks terpotong verbatim sampai "— no".
- Reviews: "4.9★ — LOVED BY 10,000+ CUSTOMERS ACROSS EGYPT" — "AMAZING PRICE" / "KARIM".
- Newsletter: "JOIN THE Verdant Market West COLLECTIVE" — "BECOME A MEMBER" — teks terpotong verbatim sampai "unlock your discou".
- Footer: "EMAIL" "hello@verdantmarketwest.example" / "CALL US" "+20 100 555 0199" / "TAX NUMBER" "123-456-789" / kolom SHOP, COMPANY, LEGAL, SOCIAL / "© 2026 Verdant Market West. All rights reserved."
- Tidak ada cookie banner — tidak ada yang ditambahkan di build.
- Tidak ada login gate dan tidak ada age gate — tidak ada yang ditambahkan di build.
- Tidak ada scroll fade/reveal — build statis saat scroll.
