# Laporan Beda — Clearway 96 Clearway 96 (gabungan No. 571)

Perbandingan antara situs asli (laporan inspeksi batch 75) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — preloader logo api + angka naik ("999°F" / "1000") | Halaman gelap navy kosong lalu preloader logo api + angka naik; indikator loading | Tidak direplika sebagai layar loading; halaman tampil langsung | Tidak — indikator loading, bukan gerakan terverifikasi (§8A BELUM TERAMATI) |
| 2 | Homepage | Marquee "BUY NOW" atas | Bergulir horizontal kontinu | Bergulir horizontal kontinu (CSS animation, durasi stand-in — lihat bawah) | Tidak — gerakan Terverifikasi; durasi asli "tidak tercatat" |
| 3 | Homepage | Badge melingkar hero | Berputar pelan di sekitar api hero | Berputar pelan (CSS animation, durasi stand-in — lihat bawah) | Tidak — gerakan Terverifikasi; durasi asli "tidak tercatat" |
| 4 | Homepage | Hover botol/logo hero | Disc kecil "BUY NOW" muncul di kursor + mengikuti mouse | Disc "BUY NOW" muncul di kursor dan mengikuti mouse (JS mousemove) | Tidak — gerakan Terverifikasi; durasi kemunculan "tidak tercatat" |
| 5 | Homepage | Scroll — botol + kata raksasa | Botol bergerak/membesar antar section; kata raksasa slide in | Botol membesar/bergerak mengikuti posisi scroll (JS); kata raksasa muncul saat masuk view (durasi stand-in — lihat bawah) | Tidak — gerakan Terverifikasi; durasi asli "tidak tercatat" |
| 6 | Homepage | Klik buy block — cart overlay | Cart overlay terbuka dengan dua botol (dialog, tanpa gerakan teramati) | Overlay terbuka sebagai view kedua; tanpa animasi durasi | Tidak — pembukaan overlay bukan gerakan terverifikasi (§8A BELUM TERAMATI) |
| 7 | Homepage | Botol + foto-foto | Foto botol dan foto asli situs | Placeholder berlabel "[Foto] Botol ..." / "[GAMBAR] ..." | Tidak — foto asli adalah aset gambar |
| 8 | Homepage | Guyana | Paragraf "THE COUNTRY YOU PROBABLY THOUGHT WAS IN AFRICA, GUYANA IS THE ONLY ENGLISH SPEAKING COUNTRY IN SOUTH […]" terpotong di layar | Hanya heading "A TASTE OF GUYANA" dan "WTF IS GUYANA" yang dibangun; paragraf terpotong tidak dibangun | Tidak — teks terpotong, dicatat §12 |
| 9 | Homepage | Harga | "ONLY 18$ A PACK OF 2 WITH FREE SHIPPING ANYWHERE IN THE U.S."; cart "$18.00" + "FREE" shipping | Dibangun verbatim | Tidak |
| 10 | Homepage | Label botol | "Clearway 96 Clearway 96", "5 FL OZ", "148 ML", "BLAZING BLASIAN Clearway 96" | Dibangun verbatim pada placeholder botol | Tidak |
| 11 | Cart overlay | CHECK OUT | Tautan ke https://clearway96.example — menampilkan "Something went wrong" / toko unavailable | Tautan mati (data-dead); halaman storefront eksternal TIDAK dibangun | Tidak — halaman eksternal hanya didokumentasikan (§9) |
| 12 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto botol dan foto-foto asli: aset gambar; build memakai placeholder berlabel.
- Paragraf Guyana terpotong di layar: tidak dikutip lengkap dan tidak dibangun (§12).
- Halaman storefront eksternal (clearway96.example) yang menampilkan "Something went wrong" / toko unavailable: didokumentasikan di §9, TIDAK dibangun.
- Preloader logo api + angka naik: keadaan loading tidak direplika (§8A BELUM TERAMATI).
- NOL animasi CSS di situs ini (semua gerak Webflow IX2 + Lottie); tidak ada nilai durasi CSS yang dipetakan ke §8A — hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
- Durasi stand-in di build (BUKAN nilai terukur situs, diungkap di §11 spesifikasi): marquee "BUY NOW" 20 detik per putaran, badge melingkar 24 detik per putaran, kata raksasa slide-in 0,6 detik, botol membesar mengikuti scroll tanpa durasi tetap (posisi mengikuti scroll). Lottie api 4 detik vs `data-duration="6"` adalah konflik yang dicatat apa adanya, bukan dipakai sebagai durasi build; Lottie kursor 2 detik adalah durasi loop, bukan durasi kemunculan disc.
