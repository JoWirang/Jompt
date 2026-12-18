# Laporan Beda — Cinder Works Plus & Cinder Works Plus (gabungan No. 591)

Perbandingan antara situs asli (laporan inspeksi batch 79) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — intro loader (dua anjing berhelm, angka kanan bawah berubah) lalu hero fade in, loader 10+ detik | Loader krem dengan dua anjing berhelm, angka kanan bawah berubah ("05" / "02" / "03"), 10+ detik, lalu hero fade in | Tidak direplika sebagai layar loading; halaman tampil langsung; tidak ada counter | Tidak — loading indicator (§8A BELUM); angka berbeda tiap load sehingga tidak ada angka settled yang bisa dibangun |
| 2 | Homepage | Koran hero miring/berputar lalu lurus (setelah reload) | Koran hero miring/berputar lalu lurus | Koran hero berputar dari miring ke lurus saat load (CSS animation, durasi stand-in — lihat bawah) | Tidak — gerakan Terverifikasi; durasi asli "tidak tercatat" |
| 3 | Homepage | Kotak teks chapter slide/fade in | Kotak teks chapter slide/fade in saat scroll | Kotak teks muncul saat masuk view (durasi stand-in — lihat bawah) | Tidak — gerakan Terverifikasi; durasi asli "tidak tercatat" |
| 4 | Homepage | Roket naik, terbang diagonal lalu horizontal, Bumi membesar | Roket naik, terbang diagonal lalu horizontal melintasi adegan angkasa gelap; Bumi membesar | Roket terbang diagonal lalu horizontal dan Bumi membesar saat adegan masuk view (durasi stand-in — lihat bawah) | Tidak — gerakan Terverifikasi; durasi asli "tidak tercatat" |
| 5 | Homepage | Anjing di portal Selection berputar/berubah posisi | Anjing berputar/berubah posisi mengelilingi portal lingkaran | Empat anjing placeholder berputar saat portal masuk view (durasi stand-in — lihat bawah) | Tidak — gerakan Terverifikasi; durasi asli "tidak tercatat" |
| 6 | Homepage | Kapsul + parasut turun di atas bukit hijau | Kapsul dengan parasut turun di atas bukit hijau | Kapsul turun saat adegan masuk view (durasi stand-in — lihat bawah) | Tidak — gerakan Terverifikasi; durasi asli "tidak tercatat" |
| 7 | Homepage | Daftar isi scroll-spy | Chapter yang sedang dilihat jadi hitam, lainnya abu | Scroll-spy JS: link chapter aktif hitam tebal, lainnya abu (ganti class langsung, tanpa durasi) | Tidak — gerakan Terverifikasi; durasi asli "tidak tercatat" |
| 8 | Homepage | Hover link daftar isi/headline | Tidak ada perubahan pada kedua pass | Tidak ada efek hover | Tidak — §8A BELUM, tampil statis |
| 9 | Homepage | Ilustrasi + foto-foto | Ilustrasi anjing, roket, Bumi, TV set, kapsul, koran | Placeholder berlabel "[GAMBAR] ..." | Tidak — gambar asli adalah aset gambar |
| 10 | Homepage | Baris "A Person Who Believes In Fairy Tales…" | Tidak pernah terlihat di screenshot | Tidak dibangun | Tidak — §12 |
| 11 | Homepage | Label filter TV (Brightness/Hue/Grayscale/Blur) | Tidak terlihat di screenshot | Tidak dibangun | Tidak — §12 |
| 12 | Homepage | Chapter "After the mission" (07) | Hanya ada di daftar isi; heading section + isi tidak teramati | Item daftar isi 07 dibangun sebagai tautan mati; tidak ada section 07 | Tidak — §12 |
| 13 | Homepage | Gambar gagal decode | Beberapa gambar gagal decode di view akhir | Semua gambar adalah placeholder berlabel | Tidak — dicatat §11 |
| 14 | Second view | Lompat in-page ke Chapter 02 | Klik "Selection 02" melompat ke Chapter 02 (portal gelap, empat anjing, teks pelatihan); URL tidak berubah | Klik item daftar isi menggulir ke chapter yang bersangkutan di file yang sama | Tidak — second view in-page |
| 15 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Ilustrasi dan foto asli: aset gambar; build memakai placeholder berlabel.
- Intro loader (dua anjing berhelm + angka berubah): keadaan loading tidak direplika (§8A BELUM); angka loader berbeda tiap load ("05" / "02" / "03") sehingga tidak ada angka settled yang bisa dibangun — bukan counter live.
- Baris "A Person Who Believes In Fairy Tales, Eventually Finds Themselves In One": tidak pernah terlihat di screenshot — tidak dikutip dan tidak dibangun (§12).
- Label filter TV (Brightness/Hue/Grayscale/Blur): tidak terlihat di screenshot — tidak dibangun (§12).
- Chapter "After the mission": heading section + isi tidak teramati — hanya item daftar isi yang dibangun sebagai tautan mati (§12).
- Beberapa gambar gagal decode di view akhir — dicatat di §11.
- Durasi stand-in di build (BUKAN nilai terukur situs, diungkap di §11 spesifikasi): koran hero lurus 1,2 detik, kotak teks chapter slide/fade in 0,6 detik, roket terbang 3 detik, anjing portal berputar 4 detik, kapsul turun 2,5 detik. Perubahan warna scroll-spy tanpa durasi (ganti class langsung).
- Inspeksi terminal: 0 nilai TERPETAKAN ke §8A (6 kandidat, 2 tidak terpetakan) — semua sel Durasi §8A tetap "tidak tercatat"; nilai CSS terukur hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
