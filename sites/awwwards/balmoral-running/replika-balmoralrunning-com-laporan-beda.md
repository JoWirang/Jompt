# Laporan Beda — Kopi Senja Works (replika vs situs asli)

- **URL:** https://kopisenjaworks.example
- **JENIS SITUS:** Toko e-commerce (pakaian lari / sportswear)
- **Tanggal observasi:** 27 Nov 2026, 07:50–08:12 +03
- **Sumber:** laporan inspeksi DPS batch-05-dps-awwwards (laporan-inspeksi-batch-05-dps.md) + replika-balmoralrunning-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman About Us sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (krem gading, hitam, biru gelap — bukan kode hex terukur); font memakai keluarga generik sans-serif / serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero, kartu produk | Foto hero dan foto produk asli | Blok placeholder abu-abu pucat berlabel — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 3 | Homepage | Hero, kartu produk, header | Durasi / easing zoom-pan hero, reveal kartu, sembunyi/muncul header persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Load pertama | Modal negara/bahasa muncul (pre-selected "Solmare (USD)" / "English", tombol "Save preferences") | Modal tidak direplika sebagai elemen interaktif (dicatat sebagai perilaku; tidak ada elemen yang bisa di-accept/disimpan) | Putuskan apakah modal perlu direplika sebagai tampilan statis | Low |
| 5 | Homepage | Semua | Banner cookie di kanan bawah ("Manage preferences", "Decline", "Accept") | Banner tidak direplika (tidak ada tombol yang bisa diklik) | Putuskan apakah banner perlu direplika sebagai tampilan statis | Low |
| 6 | Homepage | Footer | Footer paling bawah ("Free shipping for purchases over $200", "Copyright © 2026 Kopi Senja Works", "CREDITS / MILLET3") | Tidak ada di build (hanya terlihat di teks halaman, tidak tercapai visual di screenshot) | Scroll sampai footer di situs asli dan tambahkan isinya | Medium |
| 7 | Homepage | NEW IN | Deskripsi produk panjang | Tidak ditampilkan (terpotong di ekstraksi, mis. "insulati…") | Kutip deskripsi lengkap dari situs asli | Low |
| 8 | Semua | Semua | Homepage + About Us sebagai halaman terpisah (URL berbeda) | Satu file index.html; About Us sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 9 | About Us | SELECT COUNTRY | Daftar negara lengkap | Hanya entri awal ("Afghanistan (USD)", "Åland Islands (USD)", "Albania (USD)") dan akhir ("Zimbabwe (USD)") + penanda "…" — tengah daftar tidak dikutip di laporan | Kutip daftar lengkap dari situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Announcement bar "30% OFF SITE WIDE – USE CODE: BLACKFRIDAY30" persis.
- Header "Kopi Senja Works" dengan "Collection", "Tops", "Bottoms", "Accessories", "The brand", "Search", "Login", "Cart" persis.
- Hero "BLACK FRIDAY", "30% OFF SITE WIDE", "USE CODE: BLACKFRIDAY30", "Black Friday" / "SHOP THE SALE" persis.
- "NEW IN" / "Winter 26" dan paragraf pengantar lengkap persis.
- 12 kartu produk dengan nama, warna, dan harga persis ("Ribbed Wool Blend Beanie — Black — USD $80", "Race Day — Off-White — USD $210.00 / From $260.00", dst.), titik warna + baris ukuran "XS S M L XL".
- Section "Shop by category", "Tops", "Bottoms", "Accessories", "About Us", "A commitment to performance, crafted in Northmere", "Kopi Senja Works is a Northmerian label crafting functional sportswear for the modern athlete.", "Discover more" / "The Brand" persis.
- Footer area "JOIN THE LIST" / "SUBSCRIBE TO OUR NEWSLETTER" persis.
- Halaman About Us: hero "About Us", "THE BRAND" + paragraf pendirian Northmere lengkap, footer links, "SELECT LANGUAGE / English / Français", "Copyright © 2026 Kopi Senja Works", "CREDITS / MILLET3" persis.
- Kontradiksi dicatat apa adanya di kedua sisi: "30% OFF SITE WIDE" vs potongan nyata ~19% dan 25%; merek Northmere vs modal pre-selected "Solmare (USD)".
- Animasi terverifikasi di build: foto hero zoom/pan pelan saat scroll, kartu produk + heading fade/slide masuk, header sembunyi saat scroll ke bawah dan muncul lagi saat scroll ke atas.
