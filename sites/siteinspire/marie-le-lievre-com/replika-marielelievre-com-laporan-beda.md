# Laporan Beda — Lina Bergstrom Co (gabungan No. 1107)

Perbandingan antara situs asli (laporan inspeksi batch 182) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Layar putih kosong awal load (§8A r1) | Load 1 putih kosong beberapa detik, lalu halaman terlukis — loading/preloader | Halaman langsung tampil settle, tanpa keadaan kosong + §11 | Tidak — §8A r1 BELUM (preloader) |
| 2 | Homepage | Caption hover lukisan (§8A r2) | Caption "Stake Holder (Packed), 2025, Oil and acrylic on paper, 760 x 550 mm" tampil utuh dalam satu frame saat hover, hilang saat kursor menjauh — tidak bisa dibedakan dari instant swap | Caption yang sama tampil di bawah lukisan saat hover sebagai instant swap, hilang saat kursor menjauh + §11 | Tidak — §8A r2 BELUM |
| 3 | Homepage | Hover "Filter" (§8A r3) | Tidak ada perubahan; tidak ada menu yang terbuka | Tidak ada efek hover pada "Filter"; tidak ada menu yang dibangun + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Header sticky (§8A r4) | "Lina Bergstrom Co" dan "Filter" tetap di atas saat scroll | Header tetap di atas saat scroll + §11 | Tidak — §8A r4 BELUM (sticky) |
| 5 | /works/stake-holder-packed | Lightbox kosong (§8A r5) | Klik artwork mula-mula menampilkan lightbox putih kosong sebelum gambar muncul — loading | View artwork menampilkan karya langsung terlihat sebagai state akhir, tanpa keadaan kosong + §11 | Tidak — §8A r5 BELUM (loading) |
| 6 | Homepage | Teks body/caption blur | Teks body/caption tampil sebagai blok abu-abu blur di SEMUA screenshot homepage; hanya "Lina Bergstrom Co", "Filter", dan satu caption hover yang legibel | Teks blur diwakili blok abu-abu kosong tanpa teks; tidak ada teks yang dikutip/dikarang + §11 | Tidak — sesuai observasi |
| 7 | Homepage | Lukisan di grid | Lukisan berwarna lembut (kertas pucat, biru gelap, aksen pink); karya individual tidak terbaca dari screenshot | Placeholder lukisan warna lembut; hanya karya yang captionnya teramati yang menampilkan caption saat hover + §11 | Tidak — karya individual tidak teramati |
| 8 | /works/stake-holder-packed | Halaman artwork | Caption "Stake Holder (Packed), 2025, Oil and acrylic on paper, 760 x 550 mm" (kiri bawah); karya terlihat | View kedua dengan karya terlihat + caption yang sama + §11 | Tidak |
| 9 | Homepage | Cookie | Tidak ada cookie banner, strip, atau modal yang terlihat di screenshot mana pun | Tidak ada banner cookie yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Layar putih kosong awal load (§8A r1, BELUM): loading/preloader — dibangun halaman settle tanpa keadaan kosong + §11.
- Caption hover (§8A r2, BELUM): tampil utuh tanpa frame gerak — dibangun sebagai instant swap + §11.
- Hover "Filter" (§8A r3, BELUM): no change, menu tidak pernah terbuka — tidak ada menu yang dibangun + §11.
- Header sticky (§8A r4, BELUM): elemen sticky tanpa gerak — dibangun header tetap di atas saat scroll + §11.
- Lightbox putih kosong (§8A r5, BELUM): loading — dibangun karya langsung terlihat sebagai state akhir + §11.
- Teks body/caption blur: TIDAK dikutip dan TIDAK dikarang — dibangun sebagai blok abu-abu kosong tanpa teks + §11.
- Judul/caption karya lain: tidak teramati — tidak dibangun + §11.
- Tidak ada stand-in berangka di build ini; §8A tetap "tidak tercatat" di semua baris.
- Tidak ada cookie banner, strip, atau modal di situs ini.
