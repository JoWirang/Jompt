# Laporan Beda — Cedar & Linen House (gabungan No. 504)

Perbandingan antara situs asli (laporan inspeksi batch 61) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hover nama proyek — foto tengah berganti | Foto berganti ke foto château saat hover "Solenne Winter in Provence" | Placeholder foto berganti instan saat hover (château untuk "Solenne Winter in Provence", deskripsi generik untuk nama lain), tanpa transisi | Tidak — gerakan tidak terverifikasi; §8A BELUM, durasi "tidak tercatat"; nilai terminal (fade 200 ms + transform 800 ms) terminal-only, tidak dipakai |
| 2 | Homepage | Scroll daftar proyek + foto berubah | Nama bergulir, foto berubah mengikuti item | Daftar statis yang bisa di-scroll; foto tidak berubah saat scroll (hanya saat hover) | Tidak — gerakan tidak terverifikasi; §8A BELUM |
| 3 | Homepage | Load wordmark raksasa "Cedar & Linen House" | Wordmark muncul di halaman putih polos | Wordmark tampil langsung, tanpa animasi load | Tidak — gerakan tidak terverifikasi; §8A BELUM; nilai terminal 800 ms terminal-only, tidak dipakai |
| 4 | Homepage | Hover OVERVIEW / ABOUT | Tanpa perubahan terlihat | Tanpa perubahan | Tidak — sesuai observasi |
| 5 | Homepage | Nama proyek tertutup foto di tengah | Bagian tengah huruf tidak terlihat di screenshot | Ditampilkan dengan "…" menandai bagian yang tertutup; label "[terpotong]" tidak muncul di build | Tidak — huruf yang tertutup tidak teramati; tidak dilengkapi |
| 6 | Homepage | Nama lengkap dari pass ulangan | "Solenne Winter in Provence", "Other Folio x Maren Valois" lengkap di pass kedua | Dipakai lengkap | Tidak — sesuai catatan drafting laporan |
| 7 | Homepage | Foto-foto proyek | Foto asli (sampul majalah, model berbulu merah, tiga orang di rumput, château) | Placeholder berlabel + deskripsi kata-kata; foto model berbulu merah dan tiga orang di rumput tidak dideskripsikan per proyek karena perlekatan foto–proyek tidak teramati | Tidak — foto asli tidak tersedia; perlekatan tidak teramati |
| 8 | Homepage | Daftar berulang/loop | Scroll kembali ke nama yang sama; tidak ada footer yang tercapai | Lima nama pertama diulang sekali di akhir daftar; tidak ada footer | Tidak — sesuai observasi |
| 9 | Homepage | Header | Tidak ada nav bar di screenshot atas; logo + OVERVIEW/ABOUT muncul setelah scroll | Header ditampilkan menetap di semua tampilan | Tidak — isi header sama; perbedaan hanya kapan muncul |
| 10 | /about | Teks About | Teks penuh verbatim (lihat spec §7) | Teks penuh verbatim | Tidak |
| 11 | /about | Kolom BRANDS / COLLABORATORS | Kolom panjang; hanya entri awal teramati, sisanya berlanjut ke bawah halaman | Hanya entri awal yang teramati | Tidak — sisa entri tidak teramati |
| 12 | Semua | Cookie modal / age gate | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto proyek asli: diganti placeholder berlabel; foto asli tidak tersedia.
- Perlekatan foto–proyek (foto mana untuk proyek mana, selain château untuk "Solenne Winter in Provence" saat hover): tidak teramati; hover nama lain menampilkan placeholder generik.
- Huruf nama proyek yang tertutup foto tengah: tidak teramati; ditandai "…" tanpa dilengkapi.
- Sisa entri BRANDS (setelah "Cap 70420") dan COLLABORATORS (setelah "David De Quiroga [set designer]"): tidak teramati.
- Footer homepage: tidak tercapai di observasi; tidak ada di build.
- Durasi animasi: asli "tidak tercatat" (§8A 0/4); build tanpa transisi. Nilai terminal (hover foto fade 200 ms + transform 800 ms, scroll daftar 800 ms, wordmark load 800 ms) terminal-only dan tidak dipakai di build.
