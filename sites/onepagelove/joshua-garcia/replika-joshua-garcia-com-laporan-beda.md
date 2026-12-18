# Laporan Beda — Tomasz Novak Co (gabungan No. 543)

Perbandingan antara situs asli (laporan inspeksi batch 69) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Panel Information | Klik "Information" membuka panel teks di atas homepage; homepage di belakang blur dan memudar ke keadaan pucat; scrolling tidak menggerakkan isi panel | Dibangun sebagai overlay view (klik "Information" membuka panel, tombol "Close" menutupnya); homepage di belakang blur + memudar via filter; panel muncul/hilang instan tanpa transisi berdurasi | Tidak — §8A baris 1 BELUM TERAMATI, durasi "tidak tercatat"; nilai terminal (buka 700 ms, teks 900 ms, tutup 150 ms + 600 ms) hanya dicatat di §11 spesifikasi dan INSPEKSI TERMINAL, tidak dipakai di build |
| 2 | Homepage | Hover "Information" / gambar proyek | Tidak ada perubahan warna, ukuran, atau preview yang terlihat (hover 2×) | Tidak ada perubahan hover | Tidak |
| 3 | Homepage | Scroll | Tidak ada fade/slide terlihat saat konten memasuki tampilan; gambar langsung ada | Konten tampil langsung, tanpa efek scroll | Tidak |
| 4 | Homepage | Foto hero | Foto full-width termuat normal (kaki bercelana beige, sepatu kotak-kotak, televisi kecil, dua speaker kayu muda, pria ber-beanie merah di layar TV) | Placeholder berlabel "[Foto — ...]" dengan deskripsi isi foto | Tidak — foto asli tidak tersedia |
| 5 | Homepage | Foto proyek 1–5 | Kelima gambar termuat normal di observasi | 5 placeholder berlabel "[Foto — ...]" dengan deskripsi isi tiap foto; label "Case study" di sudut kiri bawah foto proyek 3 | Tidak — foto asli tidak tersedia |
| 6 | Homepage | Baris tahun/tag proyek 1 "Dub" | Di bawah tampilan yang tertangkap — tidak tercatat | Tidak ada di build | Tidak — tidak dikarang |
| 7 | Homepage | Baris tahun/tag proyek 2 "Still Night" | Di bawah tampilan yang tertangkap — tidak tercatat | Tidak ada di build | Tidak — tidak dikarang |
| 8 | Homepage | Footer | TIDAK ADA footer; halaman berakhir di bawah proyek terakhir | Tanpa footer | Tidak |
| 9 | Information | URL | Panel tercatat di https://tomasznovakco.example tetapi klik tidak memuat layout halaman terpisah | Overlay di halaman yang sama; tidak menavigasi ke /info | Tidak — sesuai observasi (overlay, bukan halaman terpisah) |
| 10 | Semua | Durasi animasi | Semua "tidak tercatat" | Semua gerakan tampil statis / instan | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero dan kelima foto proyek: termuat normal di observasi tetapi foto asli tidak tersedia; diganti placeholder berlabel dengan deskripsi isi foto.
- Baris tahun/tag proyek "Dub" dan "Still Night": berada di bawah tampilan yang tertangkap; tidak tercatat dan tidak dikarang.
- Durasi pembukaan/penutupan panel Information: nilai terukur dari komentar site.css (buka 700 ms, teks 900 ms, tutup 150 ms + 600 ms) dicatat di §11 spesifikasi dan INSPEKSI TERMINAL, tetapi §8A tetap BELUM TERAMATI ("tidak tercatat") sesuai brief — build membuka/menutup panel secara instan.
- Tidak ada footer di situs asli; build juga tanpa footer.
- Semua durasi animasi lain "tidak tercatat"; build tampil statis.
