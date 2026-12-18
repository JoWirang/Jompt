# Laporan Beda — SmörgåCinder Press 57 (gabungan No. 493, DPS #293)

Perbandingan antara situs asli (laporan inspeksi batch 59) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load fade slide | Area gambar hitam sesaat, lalu slide muncul/fade masuk | Slide pertama ("AJAX") fade masuk 0.15s ease-in-out saat load | Tidak — durasi terverifikasi + terukur terminal (.15s) |
| 2 | Homepage | Hover ganti slide | Hover nama proyek mengganti slide utama | Hover nama proyek di strip bawah mengganti slide dengan fade 0.15s ease-in-out | Tidak |
| 3 | Homepage | Slide "AJAX" | Slide abu-abu kehijauan, huruf putih sangat besar "AJAX", patung batu abu-abu pria berjanggut berhelm | Placeholder berlabel dengan huruf "AJAX" besar di atas latar abu-abu kehijauan | Tidak — foto asli tidak tersedia |
| 4 | Homepage | Slide "The Canton Cutler" | Celemek kulit cokelat + pisau, buku terbuka foto hitam-putih mengasah pisau, "The Canton Cutler" gothic putih, "BLADE RUNNER" oranye-merah | Placeholder berlabel + teks "The Canton Cutler" dan "BLADE RUNNER" oranye-merah | Tidak — foto asli tidak tersedia |
| 5 | Homepage | Slide "Coaltown Coffee" | Kotak hitam, angka besar "3", huruf timbul "COALTOWN" (load kedua) | Placeholder berlabel + teks "3" dan "COALTOWN" | Tidak — foto asli tidak tersedia |
| 6 | Homepage | Slide 11 proyek lain | Detail slide belum teramati | Placeholder berlabel nama proyek saja | Tidak — detail belum teramati, tidak dikarang |
| 7 | Homepage | Strip proyek bawah | 14 entri + 1 entri terakhir terpotong | 14 entri yang sama, tanpa entri terpotong | Tidak — entri terpotong tidak dikutip di laporan |
| 8 | Homepage | Carousel / autoplay | Slide berbeda tiap load; interval autoplay 3 detik/slide terukur di terminal | Tanpa timer autoplay — ganti slide hanya lewat hover | Tidak — pergantian otomatis bukan gerakan terverifikasi (§8A BELUM, "tidak tercatat") |
| 9 | Grid view | Klik "AFC AJAX" → grid thumbnail | Grid thumbnail abu-abu, tanpa transisi teramati | Tampilan grid langsung (tanpa transisi); thumbnail berupa placeholder berlabel | Tidak — pop-in .5s terminal-only, gerakan tidak terverifikasi |
| 10 | Semua | Panel Info | Teks panel tidak terlihat | "Info" tampil sebagai teks nav tanpa panel | Tidak — isi panel tidak diketahui |
| 11 | Semua | Animasi | 2 Terverifikasi / 4 | Load fade + hover ganti slide dengan fade 0.15s; carousel dan klik grid statis | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto slide dan thumbnail: diganti placeholder berlabel; foto asli tidak tersedia.
- Detail slide 11 proyek selain AJAX, The Canton Cutler, dan Coaltown Coffee: belum teramati — tidak dikarang.
- Interval autoplay 3 detik/slide: terukur di terminal (data-slide-duration="3") tetapi pergantian otomatisnya bukan gerakan terverifikasi — tidak ada timer otomatis di build; pergantian lewat hover.
- Pop-in thumbnail grid 0.5 detik: terukur di terminal tetapi tanpa transisi teramati di browser — grid tampil langsung tanpa animasi.
- Teks panel Info dan entri strip terakhir yang terpotong: tidak diketahui / tidak dikutip — tidak dilengkapi.
