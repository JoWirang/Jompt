# Laporan Beda — Klara Holm One (gabungan No. 1108)

Perbandingan antara situs asli (laporan inspeksi batch 182) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Tirai intro hitam (§8A r1) | Tirai hitam terangkat sangat lambat (~1 menit dari hitam penuh sampai terungkap penuh di load 1) — intro/preloader | TIDAK dibangun sebagai animasi; homepage langsung tampil settle (latar putih, tiga foto, "17" / "L'Enclume") + §11 | Tidak — §8A r1 BELUM (preloader) |
| 2 | Homepage | Galeri saat scroll (§8A r2) | Foto bergeser dengan parallax dan counter/nama proyek berganti saat scroll maju — scroll-linked | Tiga foto ditampilkan statis dalam urutan scroll normal; counter "17" dan "L'Enclume" tampil sebagai state akhir + §11 | Tidak — §8A r2 BELUM |
| 3 | Homepage | Hover foto proyek tengah (§8A r3) | Tidak ada perubahan yang terlihat | Tidak ada efek hover pada foto + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover "L'Enclume" (§8A r4) | Warna berubah dari hitam menjadi emas/oker; tampil utuh dalam satu frame — tidak bisa dibedakan dari instant swap | Warna berubah hitam menjadi emas/oker saat hover sebagai instant swap + §11 | Tidak — §8A r4 BELUM |
| 5 | L'Enclume (eksternal) | Video hero (§8A r5) | Frame video berbeda hanya antar load (sekelompok chef vs close-up chef); tidak ada perubahan dalam satu load | Video tidak dibangun; halaman kedua eksternal hanya didokumentasikan di §9 + §11 | Tidak — §8A r5 BELUM |
| 6 | Homepage | Nama proyek yang legibel | Hanya proyek "17 / L'Enclume" yang legibel; nama proyek lain tidak pernah muncul di screenshot | Hanya "17 / L'Enclume" yang ditampilkan; nama proyek lain tidak dikarang + §11 | Tidak — sesuai observasi |
| 7 | Homepage | Tautan proyek | EKSTERNAL: klik "L'Enclume" membuka https://klaraholmone.example di tab baru, bukan halaman klaraholmone.example | "L'Enclume" adalah tautan eksternal ke https://klaraholmone.example (tab baru); TIDAK dibangun sebagai view internal + §11 | Tidak — sesuai situs asli |
| 8 | L'Enclume (eksternal) | Panel cookie | Panel kecil kiri bawah di situs eksternal L'Enclume, tidak menutupi halaman; tidak ada yang diklik | TIDAK dibangun; teksnya hanya dicatat di §12 | Tidak — panel milik situs eksternal, §12 saja |
| 9 | Homepage | Foto ketiga galeri | Tidak dideskripsikan di observasi (hanya adegan jalan dan amplop abu-abu dengan segel lilin tembaga dan batu abu-abu yang dideskripsikan) | Placeholder foto tanpa deskripsi tambahan + §11 | Tidak — tidak teramati |
| 10 | Homepage | Cookie di klaraholmone.example | Tidak ada teks cookie/privacy di klaraholmone.example sendiri di screenshot mana pun | Tidak ada banner cookie yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Tirai intro hitam (§8A r1, BELUM): preloader ~1 menit — TIDAK dibangun sebagai animasi; dibangun homepage settle + §11.
- Galeri parallax saat scroll (§8A r2, BELUM): scroll-linked — dibangun tiga foto statis dalam urutan scroll normal + §11.
- Hover foto proyek tengah (§8A r3, BELUM): no change — dibangun tanpa efek hover pada foto + §11.
- Hover "L'Enclume" (§8A r4, BELUM): instant swap warna — dibangun perubahan warna hitam menjadi emas/oker saat hover, tanpa gerak + §11.
- Video hero L'Enclume (§8A r5, BELUM): frame berbeda antar load — tidak dibangun; halaman kedua eksternal hanya didokumentasikan + §11.
- Halaman kedua eksternal L'Enclume: situs domain lain — TIDAK dibangun sebagai view internal + §11.
- Panel cookie situs eksternal L'Enclume: §12 saja, TIDAK PERNAH dibangun.
- Nama proyek lain di homepage: tidak pernah teramati — tidak dibangun + §11.
- Tidak ada stand-in berangka di build ini; §8A tetap "tidak tercatat" di semua baris.
- Tidak ada banner cookie/privacy di klaraholmone.example sendiri.
