# Laporan Beda — Loom & Field Plus (gabungan No. 746)

Perbandingan antara situs asli (laporan inspeksi batch 110) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Announcement bar | "BLACK FRIDAY STARTS NOW \| 20% Off Sitewide, Applied At Checkout" di bar hitam | Dibangun apa adanya | Tidak |
| 2 | Homepage | Header | Wordmark "Loom & Field Plus" hitam di header putih; navigasi "Holiday Shop" / "Shop" / "Subscription" / "Corporate Gifting" / "Sale" / "Early Black Friday" | Dibangun apa adanya | Tidak |
| 3 | Homepage | Hero | Foto burgundy gelap kotak advent wine terbuka, teks putih di kiri: "12 Nights of Wine" / "ENJOY 20% OFF SITEWIDE" / "Shop Holiday" / "20% OFF Everything" / "12 NIGHTS OF WINE" / "THE wine experience of the holiday season is back, and they're going fast!" / "The world's first wine advent and annual sell-out sensation, 12 Nights of Wine™ is here and you won't want to miss this year's Velvet and Vine collections. These sell out every year for a reason!" | Dibangun apa adanya; foto diganti placeholder berlabel "[GAMBAR — kotak advent wine terbuka]" | Tidak |
| 4 | Homepage | Hero slideshow | Hanya 1 slide, autoplay mati, tidak ada gerak | Statis, tanpa autoplay — sesuai aslinya | Tidak — §8A BELUM, "tidak tercatat" |
| 5 | Homepage | Dialog cookie | Dialog kiri bawah: "This website uses cookies…" + "Accept all" / "Decline all" / "SHOW DETAILS" | TIDAK dibangun (dialog cookie tidak pernah di build); teks hanya di §12 spec | Tidak — aturan keras |
| 6 | Homepage | Hover | Tidak dites (observasi berhenti di dialog cookie) | Tanpa perubahan saat hover | Tidak — menunggu keputusan Jo |
| 7 | Homepage | Bagian di bawah hero | Tidak teramati (observasi berhenti di dialog cookie) | Tidak dibangun | Tidak — menunggu keputusan Jo |
| 8 | Halaman kedua | — | Tidak dibuka (observasi berhenti di dialog cookie) | Tidak ada view kedua | Tidak — menunggu keputusan Jo |

## Yang tidak bisa direplika (dan kenapa)

- Dialog cookie — tidak diklik dan tidak dibangun (dialog cookie tidak pernah di build); teksnya hanya dicatat di §12 spec.
- Hover dan halaman kedua — tidak teramati karena observasi berhenti di dialog cookie (PARTIAL, grup cookie #20); tertunda menunggu keputusan Jo.
- Bagian halaman di bawah hero — tidak teramati; tidak dibangun.
- §8A 0/1, BELUM, durasi "tidak tercatat" — tidak ada stand-in durasi pada situs ini.
