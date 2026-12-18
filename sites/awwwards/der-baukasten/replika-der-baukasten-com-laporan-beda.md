# Laporan Beda — GridRunner (gabungan No. 1012)

Perbandingan antara situs asli (laporan inspeksi batch 163) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Assembly 3D | Potongan 3D tersebar lalu tersusun menjadi hewan mengikuti scroll, lalu tersebar lagi | Potongan ditampilkan dalam keadaan tersusun (hewan jadi) sebagai placeholder berwarna berlabel; tanpa animasi rakitan mengikuti scroll | Tidak — §8A r1 BELUM (scroll-driven) |
| 2 | Homepage | State 3D hero antar load | Load 1 rooster kecil tersusun setelah menunggu; load 2 potongan besar meledak | Dipakai state load 1 (rooster tersusun) | Tidak — §8A r2 BELUM |
| 3 | Homepage | Hover "Contact Us" | Tidak ada perubahan terlihat | Dibangun sebagai teks tanpa perubahan hover; klik tidak navigasi ke mana pun | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover "↓ Download 3D Model" (stork) | Tombol berubah dari outline putih menjadi isi terang solid | Dibangun dengan perubahan warna hover (outline → isi terang) | Tidak — §8A r4 BELUM (perubahan warna saja) |
| 5 | Homepage | Loading state | Layar hitam hanya logo kecil warna-warni di tengah, lalu hero muncul setelah menunggu sekitar lima detik | Tidak dibangun (transient) | Tidak — §8A r5 BELUM |
| 6 | Homepage | Panel hewan | Tiga panel: rooster biru terang, stork oranye-merah, horse kuning pucat, masing-masing dengan nama Cyrillic + pengucapan + cerita + tombol download | Dibangun apa adanya dengan teks verbatim | Tidak |
| 7 | Homepage | Footer | "GridRunner" / "Crafted with ❤️ by tubik" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Halaman kedua | Tidak ada — single page | Tidak ada yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Model 3D asli (§8A baris 1–2, BELUM): model Three.js tidak bisa di-embed — build memakai placeholder potongan berwarna berlabel dalam keadaan tersusun. Nilai terminal (transform/opacity 0,55 detik `cubic-bezier(.25,1,.5,1)`) tetap terminal-only di section INSPEKSI TERMINAL, bukan fill §8A.
- Loading state (§8A baris 5, BELUM): loading indicator transient — tidak dibangun.
- File download "Download 3D Model": tautan hanya di-hover, tidak diklik — build memakai tombol tanpa unduhan (data-dead).
- Tidak ada stand-in untuk situs ini (0 Terverifikasi; semua baris §8A BELUM, semua durasi "tidak tercatat").
