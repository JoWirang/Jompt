# Laporan Beda — Craft Cohort One (gabungan No. 449)

Perbandingan antara situs asli (laporan inspeksi batch 50) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load fade/brighten | Halaman mulai sangat gelap/redup lalu mencerah ke kontras penuh; terlihat identik pada kedua load; durasi tidak tercatat | Fade-in JS dari opacity 0 ke penuh (durasi placeholder implementasi) | Tidak — durasi asli "tidak tercatat" |
| 2 | Homepage | Batu nisan "2015 - 2022" | Gambar garis kuning batu nisan retak | SVG garis sederhana batu nisan + teks "2015 - 2022" | Tidak — gambar asli tidak tersedia |
| 3 | Homepage | Pensil | Gambar garis hitam pensil besar | SVG garis sederhana pensil | Tidak — gambar asli tidak tersedia |
| 4 | Homepage | "← Studio" | Tautan; tidak ada halaman tujuan yang terdokumentasi | Tidak mengarah ke halaman mana pun (klik tidak berpindah) | Tidak — tidak ada tujuan yang teramati |
| 5 | Homepage | "School →" | Tautan ke situs terpisah craftcohortone.example (tab baru) | Membuka view kedua School di dalam build | Tidak — view kedua dicatat sebagai situs terpisah (domain berbeda) di spec §7 |
| 6 | Homepage | Hover Studio / School | Tidak ada perubahan yang terlihat | Tidak ada perubahan hover | Tidak |
| 7 | School | Foto ruang kelas | Foto berwarna besar | Placeholder berlabel | Tidak — foto asli tidak tersedia |
| 8 | School | Teks terpotong | Beberapa kalimat terpotong di tepi tangkapan layar | Ditulis apa adanya seperti terlihat, tidak dilengkapi | Tidak |
| 9 | School | Blok footer/kontak | Tidak tertangkap dalam tangkapan layar | Tidak dibangun | Tidak — tidak dikutip |
| 10 | School | Latar belakang halaman | Tidak dideskripsikan dalam laporan | Putih (latar netral) | Tidak — dicatat di spec §11 |
| 11 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |
| 12 | Semua | Scroll / carousel / gerakan lain | Tidak ada; halaman tidak bisa di-scroll | Tidak ada | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gambar garis batu nisan dan pensil: digambar ulang sebagai SVG garis sederhana; bukan gambar asli.
- Foto ruang kelas halaman School: diganti placeholder berlabel; tidak ada foto asli di build.
- Blok footer/kontak halaman School: tidak tertangkap dalam tangkapan layar — tidak dikutip dan tidak dibangun.
- Durasi load fade/brighten: asli "tidak tercatat" — durasi di build adalah placeholder implementasi.
- Belah "← Studio": tidak ada halaman tujuan yang terdokumentasi — di build tidak mengarah ke mana pun.
