# Laporan Beda — Loom & Field East (gabungan No. 303)

Perbandingan antara situs asli (laporan inspeksi batch 21 + inspeksi terminal batch 21) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | Dua foto (sarung tangan kulit hitam + tas bulan sabit) di bawah huruf "GIFTING SELECTION" | Placeholder berlabel "[Placeholder image: ...]" | Tidak — foto asli tidak tersedia |
| 2 | Homepage | Video "THE GRACE OF TIME" | Video full-width autoplay, kontrol Pause terlihat | Placeholder berlabel "[Video placeholder: THE GRACE OF TIME — New Collection]", tanpa pemutaran | Tidak — video asli tidak tersedia; tanpa pemutaran sesuai aturan |
| 3 | Homepage | Video kedua | "Unable to play media." di lingkungan observasi; penempatan di halaman tidak tercatat | Tidak ditempatkan sebagai placeholder (penempatan tidak tercatat) | Tidak — penempatan tidak teramati |
| 4 | Homepage | Dropdown ABOUT / SHOWS | Terbuka saat hover, panel frosted blur, hero tampak blur di baliknya | Direplika sebagai visual state saat hover (panel + blur), tanpa gerakan | Tidak — bukaan menu tanpa gerakan yang teramati |
| 5 | Homepage | Header menyusut | Wordmark penuh menjadi bulan sabit kecil saat scroll | Direplika sebagai state (class berubah saat scroll), tanpa transisi | Tidak — perubahan state tanpa gerakan yang teramati |
| 6 | Homepage | Top bar | "FREE SHIPPING TO SAUDI ARABIA ABOVE SAR1234 \| FREE RETURNS" (sesudah pilih negara) | Teks sesudah pilih negara | Tidak |
| 7 | Homepage | Produk | "MOON LASER LEATHER GLOVES 1,500 SR", "MESH FLOCK ECLIPS MINI BAG 1,950 SR", "MOON SILK SCARF 765 SR", "PLATFORM HIGH DERBY MOON ANKLE BOOTS 4,200 SR" | Sama, verbatim | Tidak |
| 8 | Homepage | "LONS SLEEVES" | Typo verbatim "MOON LASER DARK BLUE WASH DENIM LONS SLEEVES SHIRT" | Sama, verbatim | Tidak |
| 9 | Homepage | Cookie banner | Strip bawah dengan teks persetujuan + tombol "DO NOT SHARE MY PERSONAL INFORMATION" / "AGREE AND CLOSE" | Tidak direplika; teks hanya di §12 | Tidak — banner cookie tidak pernah direplika |
| 10 | Values | Diagram orbit | Diagram orbit bertitik dengan 12 label | Lingkaran garis putus-putus dengan 12 label | Tidak — diagram direplika sebagai susunan statis |
| 11 | Values | Teks terpotong | "Circularity, for us is the ability to recycle, and to "regenerate" materials that already exist, def..." | Sama, terpotong | Tidak — tidak dilengkapi |

## Yang tidak bisa direplika (dan kenapa)

- Semua foto dan video: diganti placeholder berlabel.
- Video kedua yang "Unable to play media.": penempatannya tidak tercatat di laporan, jadi tidak ditempatkan di build.
- Nilai token CSS (`--color-*`, `--font-*`, `--radius*`, `--header-transition*`) tidak ada definisinya di file CSS yang terunduh — hanya dicatat sebagai "tidak tercatat" di section INSPEKSI TERMINAL, tidak dipakai di build.
- Durasi animasi video autoplay tidak ada di CSS — §8A tetap "tidak tercatat".
