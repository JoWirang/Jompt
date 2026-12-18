# Laporan Beda — Primer Lab Collective (gabungan No. 653)

Perbandingan antara situs asli (laporan inspeksi batch 91) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Primer Lab Collective", "Catalog", "Search for items", "Sign up \| Log in", "Sell now", "Help", "EN" | Dibangun apa adanya | Tidak |
| 2 | Homepage | Kategori | "Women", "Men", "Designer", "Kids", "Home", "Electronics", "Books & Media", "Hobbies & collectibles", "Sports" | Dibangun apa adanya | Tidak |
| 3 | Homepage | Hero | H1 "Give clothes a second life", "Start selling", "Learn how it works"; gambar hero besar masih loading/blank putih | Dibangun apa adanya; gambar hero diganti placeholder berlabel | Tidak — gambar masih loading (§12) |
| 4 | Homepage | Grid produk | 11 item dengan harga "$X.XX" dan "$X.XX incl." | Dibangun apa adanya, harga verbatim | Tidak |
| 5 | Homepage | Most popular categories | 11 tautan kategori "Women \| Tops & T-shirts" dst. | Dibangun apa adanya | Tidak |
| 6 | Homepage | Best selling brands | "Coach", "Nike", "Lululemon", "Apple", "Louis Vuitton", "Hollister", "Gildan", "Abercrombie & Fitch", "American Eagle", "Zara"; "See more" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Footer | Heading footer hanya terlihat di page view | TIDAK dibangun (§12 saja) | Tidak — teks hanya dari page view |
| 8 | Homepage | Dialog cookie | Dialog full-width bawah, halaman di atas di-dim; "Accept all" / "Choose essential" / "Manage cookies" tidak diklik | Tidak dibangun (§12 saja) | Tidak — banner cookie tidak pernah dibangun |
| 9 | Homepage | Hero image loading | Gambar hero masih loading pada screenshot pertama | Placeholder berlabel, bukan gambar asli | Tidak — §8A BELUM (loading, bukan gerak) |
| 10 | Homepage | Hover | Tidak diuji (situs di-skip di dialog cookie) | Tidak ada efek hover yang dibangun | Tidak — §8A BELUM, PENDING |
| 11 | Homepage | Halaman kedua | Tidak teramati | Tidak ada view kedua di build | Tidak — PENDING, menunggu keputusan Jo |

## Yang tidak bisa direplika (dan kenapa)

- §8A 0 baris Terverifikasi — semua baris BELUM, semua durasi "tidak tercatat": tidak ada nilai terminal yang masuk §8A (loader `2s linear infinite`, sheet/popover fade `.15s`–`.2s` semuanya terminal-only, bukan fill).
- Tidak ada stand-in untuk situs ini: build tidak memakai durasi/interval apa pun.
- Dialog cookie tidak dibangun — teksnya hanya di §12. Primer Lab Collective gabung grup cookie sebagai situs ke-11.
- Footer tidak dibangun — heading footer hanya dari page view (§12 saja).
- Hover dan halaman kedua tidak teramati (PENDING, menunggu keputusan Jo).
- Foto hero/produk asli tidak bisa dipakai — build memakai placeholder berlabel.
- Kontradiksi internal dicatat apa adanya (§11): curl parent mencatat "Give clothes a second life" 1× di HTML, inspeksi terminal menemukan 4× elemen `<h1>` dengan teks yang sama.
