# Laporan Beda — Sightline Nine (gabungan No. 495, DPS #295)

Perbandingan antara situs asli (laporan inspeksi batch 59) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Semua | Edisi | Daftar tugas menyebut Sightline Nine 2024; situs live adalah Sightline Nine 2027 ("Disseny Hub Sightline Nine", "May 6–8, 2027", "Sightline Nine 2027 Lineup") | Draft mengikuti edisi 2027 seperti teramati | Tidak — ketidakcocokan dicatat dua arah di §1 spec dan di sini; tidak ada konten 2024 yang teramati |
| 2 | Homepage | Navigasi blok warna | Lineup/About merah-oranye, Schedule/More from Sightline Nine pink dan hijau, News/Community cokelat dan biru pucat, Get Tickets hitam + panah putih | Blok warna yang sama dengan nama dan warna kata-kata yang sama | Tidak |
| 3 | Homepage | Hover nav | Tidak ada perubahan terlihat | Tidak ada perubahan hover | Tidak |
| 4 | Homepage | Hero video | Video kolase diputar (Disseny Hub, menara, langit oranye-cokelat; load kedua kerumunan + overlay warna terbalik + "NXT") | Placeholder video berlabel statis + teks "Disseny Hub Sightline Nine" dan "May 6–8, 2027" | Tidak — tanpa aset video; pemutaran tidak direplika sebagai gerakan |
| 5 | Homepage | Featured artists | Daftar [01]–[23], 22 nama dikutip | 22 nama yang sama + baris [23] tanpa nama | Tidak — nama [23] tidak dikutip, tidak dikarang |
| 6 | Homepage | About Sightline Nine | Blok oranye + copy lengkap | Sama | Tidak |
| 7 | Homepage | Footer | Hanya baris "Stay close to the pulse of creativity. Fresh drops, bold ideas, zero noise:" teramati; area form tidak teramati | Baris yang sama; tanpa form | Tidak — form tidak teramati |
| 8 | Homepage | Cookie banner | Strip bawah: "We use cookies to offer you the best experience..." + "Settings" / "Accept" | Tidak dibangun | Tidak — banner cookie tidak pernah direplika (§12 saja) |
| 9 | Lineup | Halaman Lineup | "Sightline Nine 2027 Lineup" abu-abu besar, "Filter by" / "Search" / "Locations" / "Field" / "Clear all", tabel [01]–[12], watermark "Sightline Nine" | Sama; hanya baris [01], [02], [05] yang dikutip lengkap yang ditampilkan + watermark "Sightline Nine" | Tidak — isi [03], [04], [06]–[12] tidak dikutip, tidak dikarang |
| 10 | Lineup | Baris di bawah [12] | Terpotong, tidak dikutip | Tidak dibangun | Tidak — tidak teramati |
| 11 | Semua | Animasi | 1 Terverifikasi / 2 (hero video plays, tidak tercatat; hover nav BELUM) | Build statis kecuali placeholder video | Tidak — video tanpa aset tidak bisa diputar; hover statis sesuai observasi |

## Yang tidak bisa direplika (dan kenapa)

- Video hero: diganti placeholder berlabel statis; tidak ada aset video, dan pemutaran video tidak bisa direplika sebagai gerakan tanpa video.
- Nama artis [23] pada Featured artists: tidak dikutip dalam laporan — baris ditampilkan tanpa nama, tidak dikarang.
- Isi baris Lineup [03], [04], [06]–[12]: terlihat tetapi tidak dikutip — tidak ditampilkan, tidak dikarang.
- Baris Lineup di bawah [12] dan area form footer: terpotong / tidak teramati — tidak dibangun.
- Banner cookie: teks hanya di §12 spesifikasi, tidak pernah dibangun.
- Durasi hover nav .2s–.4s: terukur di terminal tetapi tanpa perubahan terlihat di browser — tidak dipakai di §8A maupun build.
