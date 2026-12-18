# Laporan Beda — Rivulet Ceramics Craft (replika vs situs asli)

- **URL:** https://rivuletceramicscraft.example
- **JENIS SITUS:** Toko online fashion — Rivulet Ceramics Craft
- **Tanggal observasi:** 27 Nov 2026, Env 1
- **Sumber:** laporan inspeksi DPS batch 21 (laporan-inspeksi-batch-21-dps.md) — bagian No. 301 — + replika-lfmarkey-com-spesifikasi.md + terminal-inspeksi-batch-21.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Womens New In dalam file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Dua foto: wanita bertopi biru dan rompi rajut blok warna; wanita bersetelan biru terang dengan sepatu merah di dapur | Dua panel placeholder berlabel; bukan foto asli | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Homepage | Hero / produk | Foto hero tampak buram lalu tajam saat kembali ke atas halaman (efek pemuatan) | Panel placeholder statis; efek buram-ke-tajam tidak direplika | Tidak perlu diperbaiki — efek pemuatan bukan animasi | Low |
| 3 | Homepage | Pop-up newsletter | Pop-up "Receive 10% off your first purchase, news, special sales and events." muncul saat scroll kembali ke atas | Pop-up TIDAK direplika di build (teks hanya di §12 spesifikasi) | Tidak perlu diperbaiki — pop-up tidak pernah direplika di build | Low |
| 4 | Homepage | Pemilih negara | Pemilih "SAUDI ARABIA" / "ENGLISH" / "Shop now" muncul saat muat ulang | Tidak direplika sebagai elemen aktif di build | Tidak perlu diperbaiki — pemilih negara hanya §12 | Low |
| 5 | New In | Produk | 50 produk; foto produk berubah dari foto model ke foto produk datar saat hover | Kartu produk dengan placeholder; ganti foto saat hover direplika sebagai perubahan keadaan seketika (bukan animasi) | Tidak perlu diperbaiki | Low |
| 6 | Semua | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (kuning mustard, krem, hitam — bukan kode hex terukur); font memakai keluarga generik sans-serif | Nilai terukur (hex, nama font) sudah dicatat di section INSPEKSI TERMINAL pada prompt final; build tetap deskriptif | Medium |
| 7 | Semua | Semua gambar | Foto/gambar situs asli (hero, produk, ubin Instagram) | TANPA gambar asli sama sekali — build hanya teks, blok berwarna, dan panel placeholder berlabel | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 8 | Semua | Animasi | 0 animasi terverifikasi (jujur statis) | Build statis tanpa gerakan | Tidak perlu diperbaiki | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Bar pengumuman: "PRICES NOW INCLUSIVE OF CUSTOMS CHARGES FOR OUR INTERNATIONAL CUSTOMERS".
- Header dua baris: kuning mustard "SHOP" / "ABOUT" / "STORE" / "WISHLIST" dan krem "CART" / "ACCOUNT" / "SAUDI ARABIA" / "SEARCH", dengan "L.F.Rivulet Ceramics Craft" di kanan atas.
- Menu kiri: "WOMENS –" / "VIEW ALL" / "NEW IN" / "CLOTHING +" / "ACCESSORIES +" / "SALE +" / "HOMEWARE" / "GIFT VOUCHER".
- "FOLLOW US ON INSTAGRAM" / "@rivuletceramicscraft".
- Footer: "Subscribe to our newsletter for our latest products, news, special sales and events." dengan checkbox "Womenswear" dan "Instore Events" serta kolom "Enter your email address"; "WE'D LOVE TO HEAR FROM YOU!" / "Please drop us an email to" / "hello@rivuletceramicscraft.example" / ". We aim to respond within 48 hours."
- Halaman kedua Womens New In: "SORT: FEATURED", "FILTER", 50 produk; "L.F.Rivulet Ceramics Craft SOLD OUT TOBIN VEST CHOC MUSTARD"; "L.F.Rivulet Ceramics Craft €268,95 DOMINIC BOILERSUIT DARK OLIVE"; "L.F.Rivulet Ceramics Craft €183,95 MASON TROUSER COBALT"; "€73,95 CHECK BEANIE BRICK"; "€305,95 DIXON KNIT JUMPER BRICK CHECK"; ukuran "4 / 6 / 8 / 10 / 12" atau "XS / S / M / L / XL".
- Hover pada "SHOP", "ABOUT", "NEW IN", "SALE" tidak menimbulkan perubahan — build statis.
- Tidak ada banner cookie yang muncul — tidak ada yang ditambahkan di build.
- Tidak ada animasi gerak — build statis.
