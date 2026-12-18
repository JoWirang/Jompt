# Laporan Beda — Klara Holm Studio (gabungan No. 369)

Perbandingan antara situs asli (laporan inspeksi batch 34 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Latar | Latar putih, teks hitam | Putih / hitam (named colour, tanpa kode hex) | Tidak |
| 2 | Homepage | Pil atas | "KLARA HOLM STUDIO", "SHOP", "PLAY", "ABOUT", "ES", "EN", keranjang "0"; pil putih bergaris hitam tipis | Sama, verbatim; pil putih dengan garis hitam tipis | Tidak |
| 3 | Homepage | Hover pil | Pil terisi hijau mint — perubahan state instan, tanpa slide/fade | Sama; pil terisi hijau mint saat hover, tanpa transisi | Tidak |
| 4 | Homepage | Area hero | Area putih kosong besar (sekitar setengah layar pertama); tidak ada gambar/ilustrasi yang render pada kedua muatan | Sama; area putih kosong, tanpa ilustrasi yang dikarang | Tidak |
| 5 | Homepage | Tautan "Prev" | Tautan "Prev" dengan gambar di atas area daftar | Teks "Prev" saja (data-dead); gambarnya tidak terlihat jelas, tidak direplika sebagai gambar | Tidak |
| 6 | Homepage | Daftar proyek | 26 baris verbatim (judul + pil klien); judul besar hitam terpotong vertikal oleh baris berikutnya (mis. "INDIE PLAY FFSTIVAI" untuk "INDIE PLAY FESTIVAL") | Sama, 26 baris verbatim; judul tampil terpotong vertikal oleh baris berikutnya (overflow tersembunyi) | Tidak |
| 7 | Homepage | Hover baris | Seluruh baris terisi warna instan (merah muda baris pertama, ungu baris kedua) | Sama; baris terisi merah muda / ungu / hijau saat hover, tanpa transisi dan tanpa pratinjau mengambang | Tidak |
| 8 | Homepage | Thumbnail | Thumbnail kecil dilaporkan sedang dimuat saat scrolling; tidak terlihat jelas | Tidak dibangun sebagai gambar | Tidak |
| 9 | Homepage | Footer | "KLARA HOLM STUDIO ILUSTRACIÓN © 2026" di kiri, "LEGAL \| COOKIES" di kanan | Sama, verbatim | Tidak |
| 10 | About | Teks | Intro, kontak, sosial, 2 paragraf, "Clientes" + 19 klien, verbatim; pil "ABOUT" terisi hijau mint (state aktif) | Sama, verbatim; pil "ABOUT" terisi hijau mint di tampilan About | Tidak |
| 11 | About | Ilustrasi | Dua ilustrasi kecil: tangan biru memegang bunga hijau dengan wajah di samping headline, makhluk merah muda membulat di kanan bawah | Placeholder abu-abu netral tanpa gambar | Tidak — ilustrasi asli tidak bisa dipakai di file mandiri |
| 12 | Semua | Cookie banner / pop-up | Tidak ada banner yang ditampilkan | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Ilustrasi hero tidak pernah render di browser — area hero dibiarkan kosong putih seperti terlihat; tidak dikarang ilustrasi apa pun.
- Dua ilustrasi kecil di About diganti placeholder abu-abu netral tanpa gambar.
- Thumbnail kecil di samping baris proyek tidak terlihat jelas saat observasi — tidak dibangun sebagai gambar.
- Transisi .3s/.4s/.7s/.2s dan `swiper-preloader-spin` 1s dari CSS tidak direplika sebagai gerakan — nilainya tidak dapat dipetakan pasti ke baris §8A; semua hover/scroll di build tampil instan/statis seperti teramati.
