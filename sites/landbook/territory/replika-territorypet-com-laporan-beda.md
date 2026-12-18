# Laporan Beda — Cairn Provisions Collective (replika vs situs asli)

- **URL:** https://cairnprovisionscollective.example
- **JENIS SITUS:** Toko online produk hewan peliharaan — Cairn Provisions Collective (pet toys, bedding, accessories)
- **Tanggal observasi:** 27 Nov 2026, 12:42–15:41 UTC (15:42–18:41 Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 17 (laporan-inspeksi-batch-17-dps.md) — bagian No. 281 — + replika-territorypet-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view About Us dalam file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Banner hero | Foto banner besar (gagal decode pada awalnya di browser observasi, akhirnya decode setelah scroll) | Panel placeholder berlabel; bukan foto asli | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Homepage | SHOP BY COLLECTION | Tiga tile dengan gambar (PLAY, SLEEP, FARM AND GARDEN) | Tiga tile dengan panel placeholder berlabel; bukan foto asli | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 3 | Homepage | Pop-up newsletter | Pop-up newsletter menutupi halaman pada load pertama ("Welcome To The Pack" dsb.), ditutup dengan X; tidak muncul lagi pada reload | Pop-up TIDAK direplika di build (teks hanya di §12 spesifikasi) | Tidak perlu diperbaiki — pop-up/overlay chrome tidak pernah direplika di build | Low |
| 4 | Homepage | Widget aksesibilitas | Widget aksesibilitas di kanan bawah ("Use Website In a Screen-Reader Mode", ikon orang biru) + catatan "Press Alt+1 for screen-reader mode, Alt+0 to cancel" | Widget TIDAK direplika di build (teks hanya di §12 spesifikasi) | Tidak perlu diperbaiki — widget chrome tidak pernah direplika di build | Low |
| 5 | Homepage | Pola latar | Latar putih dengan pola garis kontur/topografi abu-abu sangat pucat di seluruh latar | Latar putih dengan pola garis kontur tipis (CSS, pendekatan deskriptif) | Ukur pola persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Low |
| 6 | About Us | Paragraf lanjutan | Paragraf-paragraf lanjutan di bawah "ABOUT US" (awalannya terbaca, lalu terpotong di ekstraksi teks browser) | Paragraf ditampilkan terpotong di titik yang sama; lanjutannya tidak dilengkapi | Tidak perlu diperbaiki — teks terpotong tidak boleh dilengkapi | Low |
| 7 | Semua | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (cokelat kemerahan karat, putih, abu-abu gelap — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 8 | Semua | Semua gambar | Foto/gambar situs asli (banner hero, tile koleksi, foto anjing di About Us) | TANPA gambar asli sama sekali — build hanya teks, blok berwarna, dan panel placeholder berlabel | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 9 | Semua | Animasi | Tidak ada animasi yang terverifikasi (situs jujur statis: 0 Terverifikasi / 6 BELUM) | Build statis — tidak ada gerakan | Tidak perlu diperbaiki | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Bar atas shipping: "$5 Flat Rate Shipping on All Orders in the United States."
- Navigasi: "COLLECTIONS" "PLAY" "SLEEP" "BUNDLES" "LAST CHANCE ITEMS" "MY ACCOUNT" "TRACK MY ORDER" "MY CART" "Search".
- "Cairn Provisions Collective A BIG OPEN WORLD" + paragraf pengantar verbatim.
- "SHOP BY COLLECTION" — tiga tile "PLAY" "SLEEP" "FARM AND GARDEN".
- Footer "JOIN OUR PACK": "Sign up for 20% off your first order!" / "EMAIL" / "SUBSCRIBE" / "LET'S STAY CONNECTED:" / "ABOUT US" "CONTACT" "PRIVACY" "TERMS" "REFUNDS & RETURNS" / "© 2023 3TBRANDS. All Rights Reserved."
- Halaman kedua About Us: "FIND YOUR FUN," "FIND YOUR Cairn Provisions Collective" / "OUR MISSION" + paragraf verbatim / "OUR PROMISE" + paragraf verbatim.
- Tidak ada cookie banner, tidak ada login gate, tidak ada age gate — tidak ada yang ditambahkan di build.
- Hover navigasi "COLLECTIONS" dan hover tile koleksi tidak menimbulkan perubahan — di build keduanya statis.
