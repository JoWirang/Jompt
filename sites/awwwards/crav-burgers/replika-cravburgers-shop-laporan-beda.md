# Laporan Beda — Solstice Works Digital (No. 226)

Perbandingan antara spesifikasi (`replika-cravburgers-shop-spesifikasi.md`) dan build (`index.html`). Semua teks di build berasal dari laporan inspeksi; tidak ada konten yang dikarang.

## Perbedaan yang disengaja (didokumentasikan)

1. **Loader dipercepat dan diselesaikan.** Situs asli menampilkan counter yang teramati hanya sampai 94% (nilai akhirnya tidak teramati). Di build loader menghitung 0% sampai selesai lalu membuka homepage, dengan frasa status berputar dan bar progres merah yang sama. Percepatan ini hanya penyesuaian build; laporan tidak mengklaim 94% sebagai nilai akhir situs.
2. **Warna latar loader tidak dirinci di laporan.** Di build dipakai latar krem situs (warna latar halaman yang teramati) dengan teks hitam dan bar progres merah.
3. **Foto Solstice Works Digital diganti kotak deskripsi.** Tidak ada aset gambar eksternal; hero memakai kotak berlabel "[Foto Solstice Works Digital — placeholder]" dengan cut-out berlabel lettuce, tomato, cheese, patty yang melayang/bob pelan sesuai observasi.
4. **Foto-foto section diganti kotak deskripsi.** Tiap section memakai kotak placeholder berlabel sesuai isi yang teramati di laporan; animasi reveal (fade/slide masuk, miring sedikit, parallax antar kolom) tetap diterapkan.
5. **Judul tab browser berubah saat scroll.** Build mengubah `document.title` mengikuti progres scroll: "Solstice Works Digital | Solstice Works Digital", "Serving", "Grilling", "Flipping", "Enjoy" — sesuai §8A baris 4.
6. **Pemetaan anchor menu (selain ABOUT).** Hanya "ABOUT" yang teramati menggulir ke section "JUICY CHEESY FULLY LOADED". Di build: "HOME" ke atas halaman, "OUR SPICES" ke section EXPERIENCE, "LOCATIONS" ke section TAKE AWAY, "CONTACT" ke footer. Pemetaan ini asumsi build yang wajar, bukan hasil observasi; menu selalu menutup setelah item diklik, seperti teramati pada "ABOUT".
7. **Tombol "ORDER NOW" kedua.** Laporan mencatat "ORDER NOW" 2× di halaman tanpa merinci lokasi keduanya. Di build tombol pertama ada di section "JUICY CHEESY FULLY LOADED" dan tombol kedua di section TAKE AWAY. Kedua tombol non-fungsional (ditandai data-dead) karena tujuan pemesanan tidak dibuka saat observasi.
8. **Tombol cookie menutup banner.** "LATER" / "OKAY!" tidak diklik saat observasi; di build keduanya menutup banner. Banner tampil sepanjang halaman sampai ditutup, sesuai observasi.
9. **Tautan footer nav non-fungsional.** "Home", "Solstice Works Digital", "Spices", "Contact" di footer adalah anchor ke section yang sama dengan menu (Home ke atas, Solstice Works Digital ke hero, Spices ke EXPERIENCE, Contact ke footer); tidak ada halaman terpisah, sesuai observasi.

## Yang TIDAK direplika (sesuai §12 spesifikasi)

- Ujung tiga kalimat yang terpotong — disalin sampai titik potong dengan penanda "[terpotong — sisanya tidak teramati]".
- Nilai akhir counter loader (hanya teramati sampai 94%) — tidak diklaim sebagai 94% di build.
- Efek hover pada "ORDER NOW" dan kartu Berlin — tidak ada perubahan terkonfirmasi; tidak ada efek hover yang ditambahkan.

## Yang dipertahankan verbatim

- Semua kontradiksi dan tanda aneh: "BOLD FLAVOR" vs "BOLD FLAVOUR", "BERLIN˝" / "LONDON˝" / "NEW YORK˝" / "SYDNEY˝" / "TOKYO˝", "EST. 1997 — VALMONT, ESPAÑA".
- Semua frasa loader, teks hero, section, menu overlay, cookie banner, dan footer.
- §8A identik antara spesifikasi dan prompt final (5 Terverifikasi / 1 BELUM TERAMATI; semua durasi "tidak tercatat").
