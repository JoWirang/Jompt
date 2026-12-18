# Laporan Beda — Type & Grid North (gabungan No. 572)

Perbandingan antara situs asli (laporan inspeksi batch 75) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — wordmark mengetik | Halaman putih kosong lalu wordmark mengetik huruf per huruf + garis kursor vertikal ("Love" → "LoveFro" → "Type & Grid North,"); identik di load ke-2 | Ketik JS nyata: huruf tampil mengikuti frames terukur [0, 230, 410, 610, 1270, 1490, 1660, 1900] ms setelah delay awal 2,5 detik; kursor berkedip 1 detik | Tidak — durasi terukur dipakai persis (§8A baris 1) |
| 2 | Homepage | Beruang hitam berjalan | Beruang hitam kecil berjalan kanan→kiri dengan kaki melangkah, lewat di atas wordmark (posisi berubah antar view: tepi kanan → ~85% → ~78% → ~66%) | Siluet beruang hitam (bentuk CSS, bukan gambar asli) berjalan kanan→kiri; mulai 3,5 detik setelah animasi koma; mengulang tiap 60 detik; kecepatan jalan stand-in (lihat bawah) | Tidak — delay mulai + pengulangan terukur dipakai persis; durasi penyeberangan "tidak tercatat" (§8A baris 2) |
| 3 | Homepage | Tombol info fade in | Tombol info fade in kanan-atas setelah mengetik selesai | Tombol muncul setelah ketik selesai (durasi fade stand-in — lihat bawah) | Tidak — gerakan Terverifikasi; durasi asli "tidak tercatat" |
| 4 | Panel info | Baris fade in | Baris fade in abu pucat→hitam, atas→bawah, saat dibuka | Baris muncul berurutan atas→bawah dengan fade (durasi stand-in — lihat bawah) | Tidak — gerakan Terverifikasi; durasi asli "tidak tercatat" |
| 5 | Homepage | Hover wordmark + tombol info | Di-hover 2×; tidak ada perubahan | Hover tidak mengubah apa pun | Tidak — gerakan tidak teramati (§8A BELUM TERAMATI) |
| 6 | Homepage | Scroll | Halaman tidak scroll; satu viewport | Satu viewport penuh; body tidak scroll | Tidak — tidak ada gerakan (§8A BELUM TERAMATI) |
| 7 | Homepage | Wordmark | Gambar wordmark "Type & Grid North," (dengan koma) | Dibangun sebagai teks "Type & Grid North," | Tidak — sesuai catatan drafting (§11) |
| 8 | Panel info | Tautan "Jony Ive" | "Jony Ive" miring, berupa tautan | Dibangun sebagai teks miring dengan tautan mati (data-dead) | Tidak — tautan tidak diikuti |
| 9 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gambar wordmark dan gambar beruang asli: aset gambar; wordmark dibangun sebagai teks, beruang sebagai siluet bentuk CSS hitam.
- Tidak ada halaman/konten lain di luar satu viewport dan panel info (§12).
- Durasi stand-in di build (BUKAN nilai terukur situs, diungkap di §11 spesifikasi): kecepatan beruang menyeberang layar 12 detik per lintasan; fade-in tombol info 0,5 detik; fade-in tiap baris panel info 0,4 detik berurutan. Nilai terukur yang dipakai persis: ketik ≈1,9 detik + delay awal 2,5 detik + kursor blink 1 detik; bearDelay 3,5 detik (comma3) + ulang tiap 60 detik. `bearDelay` adalah delay mulai jalan, BUKAN durasi penyeberangan. `info-button transition scale .2s` adalah scale, bukan fade; `a.nav-link transition color .5s` adalah warna link, bukan fade baris — keduanya tidak dipakai sebagai durasi build.
