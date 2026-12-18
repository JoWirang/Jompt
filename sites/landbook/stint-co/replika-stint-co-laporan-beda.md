# Laporan Beda — OrbitDesk North (gabungan No. 1038)

Perbandingan antara situs asli (laporan inspeksi batch 168) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Gambar/video hero (§8A r1) | Tidak pernah tampil — hero tetap hitam di semua load, hanya garis lengkung tipis di bawah | Dibangun apa adanya: hero hitam + garis lengkung tipis + §11 | Tidak — §8A r1 BELUM |
| 2 | Homepage | Baris kartu pekerja (§8A r2) | Kartu berulang sepanjang baris; kemungkinan strip horizontal, gerak tidak tercatat | Dibangun sebagai 10 kartu statis berurutan, tanpa pengulangan tambahan + §11 | Tidak — §8A r2 BELUM |
| 3 | Homepage | Dropdown "Partners" (§8A r3) | Terbuka saat hover ("Overview", "Workforce") tanpa slide/fade yang teramati | Dibangun terbuka saat hover, tanpa animasi + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover "Orbiters" (§8A r4) | Link bergaris bawah, tanpa gerak | Dibangun bergaris bawah saat hover, tanpa gerak | Tidak — §8A r4 BELUM |
| 5 | Homepage | Transisi blur saat scroll (§8A r5) | Konten blur selama transisi scroll | Dibangun tanpa efek blur (state akhir) + §11 | Tidak — §8A r5 BELUM (scroll-driven) |
| 6 | Homepage | Panel cookie (§8A r6) | Panel kecil kanan-bawah tetap di tempat di semua screenshot | TIDAK dibangun; teksnya hanya di §12 + §11 | Tidak — §8A r6 BELUM (sticky/fixed), panel tidak pernah dibangun |
| 7 | Homepage | Teks terpotong di balik panel cookie | "Most software promises overnight transformation and fails. Our platform is built differently. It gives", "We have years of operational experience ru", "Developed from ongoing direct collabora", "With expertise driving the most intelligent and comprehensive forecas", "Our network of 'Orbiters', hyper-local flexible workers, are available for targeted 2-3 hour shifts,", "We believe the future of hospitality is a powerful partnership between human expertise, breakthrough" | Dibangun persis seperti tertangkap, tanpa dilengkapi + §11 | Tidak |
| 8 | Homepage | Teks terpotong di tepi screenshot | "From frontline teams to head office, we've worked alongside managers to gain a unique, on-the-ground", kartu pekerja paling kiri terpotong ("62 Shifts") | Dibangun persis seperti tertangkap, tanpa dilengkapi + §11 | Tidak |
| 9 | Homepage | Logo brand selanjutnya | Sebagian grid logo tersembunyi di balik panel cookie, tidak teramati | Tidak dibangun + §11 | Tidak — tidak teramati |
| 10 | /our-story | Halaman kedua Our story | "Our story", "Something needed to change.", paragraf-paragraf, caption "CELEBRATING BIG MILESTONES", "OrbitDesk North HQ CAMDEN"; beberapa gambar tidak tampil (persegi kosong) | Dibangun sebagai view kedua di file yang sama; gambar dibangun sebagai placeholder [GAMBAR] + §11 | Tidak |
| 11 | Homepage | Footer | "OrbitDesk North", kolom "For Partners", "For Orbiters", "Our Story", "Legal", "© 2026. OrbitDesk North Ltd. All Rights Reserved." (sebagian link kanan tersembunyi di balik panel cookie) | Dibangun dengan link-link yang teramati + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gambar/video hero (§8A r1, BELUM): tidak pernah tampil — dibangun hero hitam apa adanya + garis lengkung tipis.
- Baris kartu pekerja (§8A r2, BELUM): gerak marquee tidak tercatat — dibangun 10 kartu statis tanpa pengulangan.
- Dropdown Partners (§8A r3, BELUM): terbuka tanpa slide/fade — dibangun hover tanpa animasi.
- Hover Orbiters (§8A r4, BELUM): tanpa gerak — dibangun underline saat hover.
- Transisi blur saat scroll (§8A r5, BELUM): scroll-driven — dibangun tanpa efek blur.
- Panel cookie (§8A r6, BELUM): sticky/fixed — TIDAK dibangun; teksnya hanya di §12.
- Beberapa gambar halaman Our story tidak tampil: dibangun placeholder [GAMBAR] + §11.
- Tidak ada stand-in berangka di build ini; §8A tetap "tidak tercatat" di semua baris.
