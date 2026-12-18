# Laporan Beda — Chronicle Nine Plus (gabungan No. 1063)

Perbandingan antara situs asli (laporan inspeksi batch 173) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Kiri atas | "Chronicle Nine Plus: 2021—2024" (biru, bergaris bawah) / "The studio is on hiatus." / "Thanks to our incredible clients & collaborators over the years. Explore our archive of work & visit our individual online spaces if you're interested in collaborating." | Dibangun apa adanya | Tidak |
| 2 | Homepage | Kanan atas | "János Spindler ↗" / "Todd Wilson ↗" / "Work Archive ↗" (foto potret bulat kecil di samping kedua nama) | Dibangun apa adanya; foto potret sebagai placeholder bulat berlabel [GAMBAR] | Tidak |
| 3 | Homepage | ".dok" raksasa | ".dok" sangat besar di kiri bawah, bagian bawah huruf-hurufnya berada di tepi bawah screenshot | Dibangun apa adanya: teks ".dok" sangat besar dengan bagian bawahnya terpotong di tepi bawah viewport; kata tidak dilengkapi | Tidak |
| 4 | Homepage | "IMPRINT" | "IMPRINT" di kanan bawah | Dibangun apa adanya | Tidak |
| 5 | Homepage | Scroll / gerakan masuk | Halaman satu layar tanpa scroll; dua screenshot dalam load yang sama identik; percobaan scroll tidak mengubah screenshot (§8A r1, r4 BELUM) | Dibangun sebagai satu viewport tanpa scroll, statis | Tidak — §8A r1, r4 BELUM |
| 6 | Homepage | Hover "Work Archive" | Tidak ada perubahan terlihat pada tombol (§8A r2 BELUM) | Dibangun statis, tanpa perubahan hover | Tidak — §8A r2 BELUM |
| 7 | Homepage | Hover pill "János Spindler" | Latar pill memutih saat hover — abu-abu pucat sebelum hover, putih sesudah hover (§8A r3 BELUM — hover colour swap tanpa gerak) | Dibangun sebagai perubahan warna latar instan saat hover, tanpa gerak | Tidak — §8A r3 BELUM |
| 8 | Work Archive | Halaman kedua | "Chronicle Nine Plus:" / "WORK ARCHIVE" / "WORK ARCHIVE" / "tines.dok" / "inne.dok" / "n26.dok" / "Work Archive — tines.dok" / "Work Archive — inne.dok" / "Work Archive — n26.dok" / "Work Archive — tines.dok" (berulang); dua gambar karya besar pertama berupa kartu putih kosong, hanya gambar ketiga "n26.dok" hijau yang sebagian terlihat di bawah; gambar masih loading saat capture | Dibangun sebagai view terpisah di file yang sama; dua kartu putih kosong + kartu hijau "n26.dok" yang sebagian terlihat di bawah, dibangun apa adanya | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto-foto potret bulat kecil di samping nama "János Spindler" dan "Todd Wilson" — dibangun sebagai placeholder bulat berlabel [GAMBAR].
- Gambar-gambar karya di halaman Work Archive — dua kartu putih kosong dan satu kartu hijau "n26.dok" sebagian terlihat, dibangun apa adanya sesuai capture (gambar masih loading saat observasi).
- Tidak ada teks cookie yang terlihat — tidak ada banner/panel cookie yang dibangun.
- Seluruh halaman (§8A r1, r4 BELUM): tidak ada gerakan masuk dan tidak bisa di-scroll — build statis, satu viewport.
- Tombol "Work Archive" (§8A r2 BELUM): tanpa perubahan terlihat saat hover — build statis.
- Pill "János Spindler" (§8A r3 BELUM): latar memutih saat hover — build memakai colour swap instan, tanpa gerak.
- Tidak ada stand-in di build situs ini. Semua baris §8A BELUM; tidak ada baris Terverifikasi.
