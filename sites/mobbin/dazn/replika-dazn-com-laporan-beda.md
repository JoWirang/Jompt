# Laporan Beda — VoxelForge House (gabungan No. 692)

Perbandingan antara situs asli (laporan inspeksi batch 99) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Logo "VoxelForge House" kiri atas, "Explore" dan "Log in" kanan atas | Dibangun apa adanya | Tidak |
| 2 | Homepage | Hero | "NFL GAME PASS" / "7 days of touchdowns for" / "{price}" / "Blitz this Black Friday offer and catch a huge week of NFL action." | Dibangun apa adanya, termasuk teks literal "{price}" | Tidak |
| 3 | Homepage | Panah karusel | Panah kiri/kanan terlihat di tepi halaman | Dibangun apa adanya, statis (tidak ada pergantian slide) | Tidak — §8A r2 BELUM |
| 4 | Homepage | Muat halaman (§8A r1) | Halaman hitam kosong, lalu hero muncul setelah reload + tunggu 5 detik | Build langsung menampilkan hero (tanpa fase hitam kosong); loading bukan gerak | Tidak — §8A r1 BELUM |

## Yang tidak bisa direplika (dan kenapa)

- PARTIAL (grup cookie #16): banner cookie abu-abu gelap full-width menutupi bawah hero (~1/5 tinggi layar); observasi berhenti — tidak ada scroll penuh, tidak ada hover, tidak ada halaman kedua. Semua itu TERTUNDA menunggu keputusan Jo; build hanya memakai yang tertangkap di atas.
- "{price}" — teks literal "{price}" TERTULIS di layar tempat harga seharusnya tampil (placeholder harga gagal render). Build menampilkan "{price}" apa adanya; ini BUKAN harga asli (§11 spec).
- Redirect geo: halaman ter-render di https://voxelforgehouse.example — dicatat di §11 spec; build tidak mereplika redirect.
- Teks banner cookie ("Your privacy on VoxelForge House" / "You can accept all cookies or manage your cookie preferences…" / "Accept" / "Essential cookies only" / "Manage preferences" / "List of Partners (vendors)") — TIDAK dibangun; banner cookie/privacy tidak pernah direplika di build; teksnya di §12 spec.
- Isi hero di balik banner cookie (bawah hero) — tidak terlihat, tidak dibangun.
- Scroll penuh di bawah hero — tidak teramati, tidak dibangun.
- Hover — tidak teramati, tidak dibangun.
- Halaman kedua — tidak dibuka, tidak dibangun.
- Karusel (§8A r2, BELUM): tidak ada pergantian slide yang tertangkap — panah dibangun statis, tanpa fungsi geser.
- Tidak ada stand-in di build situs ini.
