# Laporan Beda — Threadline 89 (gabungan No. 450)

Perbandingan antara situs asli (laporan inspeksi batch 50) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Rotating hero line | Baris pink berubah sendiri: "are global and equitable" → "ease administration"; interval tidak tercatat | Rotasi JS antar 2 baris teramati (interval placeholder implementasi) | Tidak — interval asli "tidak tercatat"; hanya 2 baris teramati yang dipakai |
| 2 | Homepage | Carousel auto-advance | Slide 1 → slide 2 terlihat pada tampilan berikutnya, dot kedua gelap; namun slider utama membawa `data-autoplay="false"` (terminal) | Carousel manual: tombol "←" "→" + dot mengganti slide 1↔2; tidak ada auto-advance | Tidak — kontradiksi dicatat dua arah di spec §11; interval tidak diklaim |
| 3 | Homepage | Scroll step highlight | Langkah 2 disorot pink saat scroll; langkah 1 dan 3 putih | Langkah 2 mendapat sorot pink saat bagian langkah masuk viewport (JS scroll) | Tidak — durasi asli "tidak tercatat" |
| 4 | Homepage | Hover "Talk with an expert" | Tidak ada perubahan yang tertangkap | Tidak ada perubahan hover | Tidak |
| 5 | Homepage | Cookie banner | Banner tetap di bawah, menutupi strip logo + baris bawah footer; teks + tombol "Accept" / "Decline" | Tidak ada di build (hanya di spec §12) | Tidak — banner tidak pernah direplika |
| 6 | Homepage | Strip logo | "northpeak" / "Harborview Business School" / "CRESTLINE" / "BANK OF MERIDIAN" / "Vantage Systems" / "bazaarly" (sebagian tertutup banner) | Keenam nama dibangun sebagai teks | Tidak |
| 7 | Homepage | Statistik | "87%" / "Annual utilization" / "+53%" / "Perceived value" / "98%" / "Member satisfaction"; label 2 angka lain tidak dikutip | Hanya 3 pasangan yang dikutip yang dibangun | Tidak — angka lain tidak dikutip |
| 8 | Homepage | Ilustrasi hero | Ilustrasi orang di luar ruangan (hiking, sepeda, lari, pantai) | Placeholder berlabel | Tidak — gambar asli tidak tersedia |
| 9 | Homepage | Kartu Resources | Kartu pucat kosong, gambar "8 pending"; judul/tanggal tidak dikutip | Placeholder pucat tanpa judul | Tidak — judul tidak dikutip |
| 10 | Homepage | Footer bottom line | Tertutup cookie banner, tidak dikutip | Tidak dibangun | Tidak — tidak dikutip |
| 11 | Customers | Hero biru + tablet | "Loved by companies that love their employees" ("love their employees" kuning); tablet gelap + video buram "Why do customers love Threadline 89?" | Dibangun sebagai view kedua; tablet sebagai placeholder berlabel + teks "Why do customers love Threadline 89?" | Tidak |
| 12 | Customers | Dinding logo + "Show more" | 26 logo + kontrol "Show more" | Dibangun lengkap | Tidak |
| 13 | Customers | Judul + studi kasus | 4 judul + 2 baris studi kasus terlihat di halaman; teks isi di bawah judul tidak dikutip | Judul + 2 baris studi kasus dibangun; teks isi tidak dibangun | Tidak |
| 14 | Semua | Header / bar pengumuman saat scroll | Tidak terlihat berubah saat scroll | Statis | Tidak |
| 15 | Semua | Loading screen, counter | Tidak ada yang terlihat | Tidak direplika | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Ilustrasi hero, foto tablet, dan gambar kartu Resources: diganti placeholder berlabel; tidak ada gambar asli di build.
- Cookie banner: tidak pernah direplika — teksnya hanya di spec §12; baris footer yang tertutup banner tidak dilengkapi.
- Baris rotator hero lain yang hanya ada di HTML mentah ("employees rave about" / "make every dollar count" / "adapt to every individual" / "help us live our best lives"): tidak terlihat di tangkapan layar — tidak dibangun.
- Interval rotasi hero line dan interval carousel: asli "tidak tercatat" — interval di build adalah placeholder implementasi; carousel dibangun manual karena slider utama membawa `data-autoplay="false"`.
- Dua angka statistik lain + nama perusahaan testimonial + judul/tanggal kartu Resources + teks isi halaman Customers: tidak dikutip dalam laporan — tidak dibangun.
