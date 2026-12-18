# Laporan Beda — OrbitQuest East (gabungan No. 408)

Perbandingan antara situs asli (laporan inspeksi batch 42 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Splash loading | Layar putih polos + logo oval hijau di tengah, lalu homepage tampil; terulang saat reload | Sama: overlay putih + oval hijau, dihapus saat halaman selesai dimuat (tanpa durasi transisi yang dikarang) | Tidak |
| 2 | Homepage | Hero video | Video layar penuh memutar otomatis (gambar berubah antar tampilan: foto kantor, adegan karakter); kontrol "volume_off"; logo melingkar di tengah; pill nav mengambang | Blok banner statis (frame diam) dengan bentuk sofa oranye + tanaman hijau sebagai placeholder, logo melingkar di tengah, kontrol "volume_off", pill nav mengambang | Tidak — lihat "Yang tidak bisa direplika" |
| 3 | Homepage | Pill nav | "About Us", "Our Voices", "Our Games", "Join Us", "Latest News", "Contact Us"; hover: sedikit terangkat + bayangan lebih kuat; "Our Games" biru saat aktif | Sama, verbatim; hover terangkat + bayangan lebih kuat secara instan (tanpa transisi berdurasi); "Our Games" biru saat tampilan Our Games aktif | Tidak |
| 4 | Homepage | Judul + daftar game | "PLAYFUL EXPERIENCES THAT INSPIRE POSITIVE CHANGE" + 6 game (MONUMENT VALLEY 3, MONUMENT VALLEY 2, MONUMENT VALLEY, ASSEMBLE WITH CARE, ALBA: A WILDLIFE ADVENTURE, DESTA: THE MEMORIES BETWEEN) + deskripsi terpotong + "More" / "arrow_forward_ios" | Sama, verbatim; deskripsi hanya potongan terlihat + penanda [terpotong]; tombol "More" + "arrow_forward_ios" | Tidak |
| 5 | Homepage | Dua gambar berdampingan | Interior gaya Monument Valley + adegan karakter animasi | Dua blok placeholder netral (tanpa foto asli) | Tidak — lihat "Yang tidak bisa direplika" |
| 6 | Homepage | LATEST NEWS | Tiga judul verbatim (NETFLIX GAMES / MV3, MV3 STEAM, TRILOGY); tanggal + isi artikel tidak terbaca | Tiga judul verbatim; tanpa tanggal/isi (tidak teramati, tidak dikarang) | Tidak |
| 7 | Homepage | JOIN US | "JOIN US", "See Our Vacancies", "OUR OPEN ROLES", "VIEW ROLE"; judul peran tidak terbaca | Sama, verbatim; satu baris "Open roles" + tombol "VIEW ROLE" tanpa judul peran yang dikarang | Tidak |
| 8 | Homepage | Paragraf JOIN US | Dilaporkan terlihat di laporan observasi, tetapi TIDAK ADA di homepage HTML maupun page-data JSON Gatsby | TIDAK dibangun (hanya §12, "reported but not found in the live homepage — not built") | Tidak — pengecualian terverifikasi |
| 9 | Homepage | OUR VOICES | "OUR VOICES", "Meet the team"; nama/peran tidak terbaca | Sama, verbatim; tiga kartu orang placeholder kosong tanpa nama/peran yang dikarang | Tidak |
| 10 | Homepage | Footer | "Playful experiences that inspire positive change", "© 2024 OrbitQuest East All rights reserved.", "Privacy Policy", "twitter", "instagram", "facebook", "tiktok", "discord", "By" | Sama, verbatim, termasuk "By" apa adanya | Tidak |
| 11 | Homepage | Cookie bar | Bar hitam: "By tapping \"Accept\", you agree to our use of cookies. You can change your mind at any time in your browser settings." + "Accept" / "Decline" | TIDAK dibangun (hanya §12) | Tidak — banner tidak pernah direplika |
| 12 | Our Games | Banner + judul | Banner video dua orang di sofa oranye; judul besar "Our Games" di bawah banner; nav "Our Games" biru | Banner statis (sofa oranye placeholder), judul "Our Games", pill "Our Games" biru saat aktif | Tidak — lihat "Yang tidak bisa direplika" |
| 13 | Our Games | Enam kartu game | Judul huruf biasa (Monument Valley 3, Monument Valley, Monument Valley 2, Assemble With Care, Alba: A Wildlife Adventure, Desta: The Memories Between) + deskripsi terpotong + "More arrow_forward_ios" | Sama, verbatim, urutan sama; deskripsi hanya potongan terlihat + penanda [terpotong] | Tidak |
| 14 | Our Games | Join the Community | "Join the Community", "Join the OrbitQuest East community today to meet with awesome like-minded friends, discover our latest new" [terpotong], tautan "Join the Community open_in_new" | Sama, verbatim; teks hanya potongan terlihat + penanda [terpotong] | Tidak |
| 15 | Our Games | Footer | Sama seperti homepage + bar cookie | Sama seperti homepage; bar cookie TIDAK dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Video hero (homepage + halaman Our Games): video asli memutar dan gambarnya berubah antar tampilan, tetapi tidak ada aset video yang bisa disematkan di file mandiri. Build memakai blok banner statis (frame diam); §8A #2 tetap "tidak tercatat".
- Foto asli (hero, gambar game, dua gambar berdampingan, kartu berita, foto tim OUR VOICES) tidak bisa dipakai di file mandiri — build memakai blok placeholder netral; semua teks memakai verbatim laporan.
- Splash loading: indikator loading, bukan animasi. Build menghapus overlay saat halaman selesai dimuat tanpa durasi transisi yang dikarang; §8A #1 tetap "tidak tercatat". Nilai terminal 1000ms (brandLoader) hanya tercatat di section INSPEKSI TERMINAL sebagai nilai terminal-only, TIDAK dipetakan ke §8A.
- Hover pill: perubahan keadaan tanpa gerakan terukur. Build memakai perubahan instan (tanpa transisi berdurasi); §8A #3 tetap "tidak tercatat". Nilai terminal 500ms (shadowIn/shadowOut pada .brand-button:hover) hanya tercatat di section INSPEKSI TERMINAL sebagai nilai terminal-only, TIDAK dipetakan ke §8A.
- Banner cookie tidak pernah direplika di build (teks hanya §12).
- Paragraf JOIN US tidak dibangun: terverifikasi ABSEN dari homepage HTML dan page-data JSON Gatsby — dicatat §12 sebagai "reported but not found in the live homepage — not built".
- Tanggal + isi kartu LATEST NEWS, judul peran terbuka, dan nama/peran OUR VOICES tidak dikarang; deskripsi game yang terpotong tidak dilengkapi.
- H1 di homepage HTML menurut terminal adalah "Latest Stories" (judul section berita), sementara tampilan browser membaca section itu "LATEST NEWS" — build memakai "LATEST NEWS" sesuai observasi tampilan; keduanya dicatat di §12.
