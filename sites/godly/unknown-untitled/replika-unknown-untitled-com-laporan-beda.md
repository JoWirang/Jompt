# Laporan Beda — Mateo Cruz Plus, Mateo Cruz Plus (gabungan No. 340)

Perbandingan antara situs asli (laporan inspeksi batch 28 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Mateo Cruz Plus, Mateo Cruz Plus" / "About" / "<3" / "中文" kiri; "Website," + readout live "1904×998px" kanan | Sama; readout live via JS sungguhan (ukuran jendela saat ini, diperbarui saat resize) | Tidak |
| 2 | Homepage | Wordmark raksasa | "Mateo Cruz Plus, Mateo Cruz Plus" hitam tipis satu baris, tepi ke tepi, terpotong tepi viewport | Sama (satu baris, overflow tersembunyi) | Tidak |
| 3 | Homepage | Grid proyek | Grid dua kolom gambar proyek, halaman sangat panjang (258 gambar di struktur halaman); tile tanpa caption terlihat; banyak tile berupa blok pucat kosong sebelum gambarnya muncul | Grid dua kolom 14 tile placeholder berlabel (sesuai ~14 tautan proyek tanpa teks di grid utama); tanpa caption | Tidak — gambar asli tidak tersedia sebagai aset; jumlah tile mengikuti jumlah tautan proyek yang tercatat |
| 4 | Homepage | Judul tile | Judul besar muncul di atas tile yang sedang tampil: "Veltra, EV Charger", lalu "Veltra, Wind Turbines" setelah hover tile lain | Judul tampil di atas tile pertama ("Veltra, EV Charger"); hover tile kedua mengganti judul menjadi "Veltra, Wind Turbines" secara instan (tanpa fade/slide) | Tidak — hanya dua judul yang teramati; judul tile lain tidak dikarang |
| 5 | Homepage | Paragraf intro | "Mateo Cruz Plus, Mateo Cruz Plus materializes its creative vision through global design development, strategic consulting, and brand imagery. The design office delivers forward-thinking concepts driven by societal awareness. Its name reflects an approach that transcends individual expression, prioritizing purpose and meticulous execution." | Sama | Tidak |
| 6 | Homepage | Footer | "hello@mateocruzplus.example" / "14 rue des Tilleuls, F-00000 Lutecia, Gallora" / "Social: Social , Boardwell" | Sama | Tidak |
| 7 | About | Teks lengkap | Seluruh teks About verbatim (berdiri 2016 di Lutecia, Selected Clients, Services, Contacts, "Website designed by Studio Nomen" / "& coded by Silvan Jorel") | Sama, sebagai tampilan terpisah di file yang sama | Tidak |
| 8 | Semua | Gambar gagal termuat | Dua gambar besar (937×1171) dilaporkan tidak tersedia/gagal termuat pada satu tangkapan; load pertama putih kosong | Placeholder blok abu-abu pucat berlabel, bukan gambar | Tidak — kegagalan load seperti teramati |
| 9 | Semua | Nama file gambar | 258 nama file hanya di struktur halaman, bukan caption terlihat | Tidak ada di build (nama file ada di §12 spesifikasi sebagai bukti isi grid) | Tidak — bukan teks terlihat |
| 10 | Semua | Cookie banner / pop-up | Tidak ada yang teramati | Tidak ada di build | Tidak |
| 11 | Semua | Animasi | Tidak ada animasi terkonfirmasi (judul hanya ganti teks; gambar muncul progresif; scroll statis) | Build statis kecuali readout live (JS sungguhan) dan ganti judul instan | Tidak — §8A 0/4 |

## Yang tidak bisa direplika (dan kenapa)

- Foto/render/sketsa proyek: gambar asli tidak tersedia sebagai aset; build memakai placeholder blok abu-abu pucat berlabel.
- Caption tile: tile tidak punya caption terlihat di grid — build tidak memberi caption.
- Judul tile: hanya dua judul yang teramati ("Veltra, EV Charger", "Veltra, Wind Turbines"); judul untuk tile lain tidak dikarang — tile lain tidak menampilkan judul.
- Nilai durasi terminal (opacity .2s gambar grid, logo .6s, screensaver .4s) adalah loading fade / transisi elemen, bukan animasi §8A — tidak dipetakan ke baris §8A mana pun; `.01ms` hanya override reduced-motion, bukan durasi nyata.
- Readout viewport: nilai "1904×998px" di laporan adalah ukuran saat observasi; build menampilkan ukuran jendela saat ini via JS (seperti jam live), jadi angkanya berubah mengikuti jendela — sesuai sifat aslinya.
